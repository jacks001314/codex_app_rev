/*!
 * re2js
 * RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
 *
 * @version v0.4.3
 * @author Alexey Vasiliev
 * @homepage https://github.com/le0pard/re2js#readme
 * @repository github:le0pard/re2js
 * @license MIT
 */
export const __rspack_esm_ids = [517752]
export const __webpack_modules__ = {
  SRfY(e, t) {
    t.A = {
      bubble: "bubble-vBnidZ",
      bubbleWithReaction: "bubbleWithReaction-OytMbJ",
      leadingBubble: "leadingBubble-cWMRcI",
      compactMessageReaction: "compactMessageReaction-eDrjpw",
      compactMessageBubble: "compactMessageBubble-Th2OJ3",
      otherUserMessage: "otherUserMessage-ybPhKI",
      accentedBubble: "accentedBubble-gDhvQY",
      compactMessageContainer: "compactMessageContainer-yKAwtr",
      temporaryBubble: "temporaryBubble-aTxSAp",
      temporaryOutline: "temporaryOutline-bbkcxS",
    }
  },
  MEN6(e, t) {
    t.A = {
      StickyActionBar: "StickyActionBar-RZfVQh",
      stickyActionBar: "StickyActionBar-RZfVQh",
      CodeSurface: "CodeSurface-UAMd1A",
      codeSurface: "CodeSurface-UAMd1A",
      WithPreview: "WithPreview-LsgDtz",
      withPreview: "WithPreview-LsgDtz",
      FloatingActionBar: "FloatingActionBar-N62vMF",
      floatingActionBar: "FloatingActionBar-N62vMF",
      PreviewHidden: "PreviewHidden-rvND7_",
      previewHidden: "PreviewHidden-rvND7_",
      FloatingControls: "FloatingControls-z00cNh",
      floatingControls: "FloatingControls-z00cNh",
      Source: "Source-kILllF",
      source: "Source-kILllF",
      Root: "Root-iW7ipz",
      root: "Root-iW7ipz",
      ActionBar: "ActionBar-KWWAct",
      actionBar: "ActionBar-KWWAct",
    }
  },
  bAkm(e, t) {
    t.A = {
      surface: "surface-vnRtN8",
      layout: "layout-SPws7D",
      panel: "panel-QzYtQL",
      promo: "promo-ZZY4bw",
      footer: "footer-YovHA7",
      actions: "actions-tJI2Rc",
      navigationButton: "navigationButton-k8hBgA",
      confirmationOverlay: "confirmationOverlay-AtrGj_",
      checkmark: "checkmark-KkLRsa",
      overlay: "overlay-DFoe5b",
      appear: "appear-DswWdy",
      disappear: "disappear-UlTZqY",
      "checkmark-enter": "checkmark-enter-HryWXR",
      checkmarkEnter: "checkmark-enter-HryWXR",
      progress: "progress-eztx8O",
      agentResult: "agentResult-haFGWN",
    }
  },
  yDjk(e, t, s) {
    var i = s("AApV"),
      n = s("FXRT"),
      a = s("LOmI"),
      r = ["axis"],
      l = (0, i.forwardRef)((e, t) =>
        i.createElement(a.P, {
          chartName: "AreaChart",
          defaultTooltipEventType: "axis",
          validateTooltipEventTypes: r,
          tooltipPayloadSearcher: n.uN,
          categoricalChartProps: e,
          ref: t,
        }),
      )
    s.d(t, {}, { Q: l })
  },
  ul3u(e, t, s) {
    e.exports = s.p + "assets/cc53ded3a818.svg"
  },
  Xxo9(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("AApV"),
      r = s("VWJe")
    s.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            s,
            a,
            l,
            o,
            c,
            u,
            d = (0, n.c)(33),
            {
              exposure: f,
              state: h,
              period: p,
              startDate: g,
              endDate: m,
              mentions: _,
              websiteClicks: b,
              profileViews: x,
            } = e,
            y = "ready" === h || "partial" === h,
            v = "insufficient" === h || "forbidden" === h ? void 0 : f.topics,
            w = !y && null != v,
            A = v && v.covered === v.days ? "available" : "partial",
            j = null == v ? "unavailable" : "partial",
            S = null == v ? "unavailable" : "partial",
            C = null == v ? "error" : "partial"
          d[0] !== A || d[1] !== j || d[2] !== S || d[3] !== C
            ? ((t = {
                ready: A,
                partial: "partial",
                insufficient: "insufficient_data",
                unavailable: j,
                unsupported: S,
                forbidden: "unavailable",
                error: C,
              }),
              (d[0] = A),
              (d[1] = j),
              (d[2] = S),
              (d[3] = C),
              (d[4] = t))
            : (t = d[4])
          let E = t[h],
            k = w ? f.topicPeriod : p
          ;(d[5] !== g || d[6] !== v || d[7] !== w
            ? ((s = w ? new Date(v.start).toISOString().slice(0, 10) : g),
              (d[5] = g),
              (d[6] = v),
              (d[7] = w),
              (d[8] = s))
            : (s = d[8]),
            d[9] !== m || d[10] !== v || d[11] !== w
              ? ((a = w ? new Date(v.last).toISOString().slice(0, 10) : m),
                (d[9] = m),
                (d[10] = v),
                (d[11] = w),
                (d[12] = a))
              : (a = d[12]),
            d[13] !== _ || d[14] !== y
              ? ((l = y ? (0, r.wW)(_) : void 0), (d[13] = _), (d[14] = y), (d[15] = l))
              : (l = d[15]),
            d[16] !== y || d[17] !== b
              ? ((o = y ? (0, r.wW)(b) : void 0), (d[16] = y), (d[17] = b), (d[18] = o))
              : (o = d[18]),
            d[19] !== x || d[20] !== y
              ? ((c = y ? (0, r.wW)(x) : void 0), (d[19] = x), (d[20] = y), (d[21] = c))
              : (c = d[21]))
          let N = v?.count
          return (
            d[22] !== f.refreshKey ||
            d[23] !== f.topicPeriod ||
            d[24] !== l ||
            d[25] !== o ||
            d[26] !== c ||
            d[27] !== N ||
            d[28] !== E ||
            d[29] !== k ||
            d[30] !== s ||
            d[31] !== a
              ? ((u = (0, i.jsx)(r.t2, {
                  reportType: "brand",
                  reportStatus: E,
                  reportingWindowDays: k,
                  reportStartDate: s,
                  reportEndDate: a,
                  mentionsBucket: l,
                  websiteClicksBucket: o,
                  profileViewsBucket: c,
                  discoveryTopicsCount: N,
                  refreshKey: f.refreshKey,
                  periodKey: f.topicPeriod,
                })),
                (d[22] = f.refreshKey),
                (d[23] = f.topicPeriod),
                (d[24] = l),
                (d[25] = o),
                (d[26] = c),
                (d[27] = N),
                (d[28] = E),
                (d[29] = k),
                (d[30] = s),
                (d[31] = a),
                (d[32] = u))
              : (u = d[32]),
            u
          )
        },
        y: function (e) {
          let t,
            s,
            i = (0, n.c)(3),
            { onTopicsReady: r } = e
          return (
            i[0] !== r
              ? ((t = () => r?.(!1)), (s = [r]), (i[0] = r), (i[1] = t), (i[2] = s))
              : ((t = i[1]), (s = i[2])),
            (0, a.useEffect)(t, s),
            null
          )
        },
      },
    )
  },
  zRZS(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("AApV"),
      r = s("VsZQ"),
      l = s("lF64"),
      o = s("udvD"),
      c = s("AJ5E"),
      u = s("KEqH"),
      d = s("FSR8"),
      f = s("yDjk"),
      h = s("dpwz")
    let p = { month: "short", day: "numeric", timeZone: "UTC" }
    function g(e) {
      let { date: t } = e
      return { date: t }
    }
    function m(e) {
      return e.date
    }
    s.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            s,
            l,
            _,
            b,
            x,
            y,
            v,
            w,
            A,
            j,
            S,
            C,
            E,
            k,
            N,
            I,
            P,
            M,
            T,
            O,
            R,
            D = (0, n.c)(52),
            { points: L, values: F, dataKey: U, label: B, empty: q, tooltip: H, revealClass: Y } = e,
            G = void 0 !== q && q,
            z = (0, r.A)(),
            W = (0, a.useId)()
          if (D[0] !== L) {
            let e
            ;(D[2] !== L.length
              ? ((e = (e, t) =>
                  [0, Math.round((L.length - 1) / 3), Math.round((2 * (L.length - 1)) / 3), L.length - 1].includes(t)),
                (D[2] = L.length),
                (D[3] = e))
              : (e = D[3]),
              (_ = L.filter(e).map(m)),
              (D[0] = L),
              (D[1] = _))
          } else _ = D[1]
          let $ = _
          ;(D[4] !== G || D[5] !== F ? ((b = G ? [] : F), (D[4] = G), (D[5] = F), (D[6] = b)) : (b = D[6]),
            D[7] !== b
              ? ((t = Math.max(1, b.reduce((e, t) => Math.max(e, t ?? 0), 0) / 4)),
                (s = 10 ** Math.floor(Math.log10(t))),
                (x = [
                  0,
                  (l = [1, 2, 2.5, 5, 10].map((e) => e * s).find((e) => Number.isInteger(e) && e >= t) ?? 10 * s),
                  2 * l,
                  3 * l,
                  4 * l,
                ]),
                (D[7] = b),
                (D[8] = x))
              : (x = D[8]))
          let V = x,
            K = G ? "opacity-25" : void 0,
            Q = !G
          ;(D[9] !== G || D[10] !== L
            ? ((y = G ? L.map(g) : [...L]), (D[9] = G), (D[10] = L), (D[11] = y))
            : (y = D[11]),
            D[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((v = { top: 32, right: 0, left: 0, bottom: 0 }), (D[12] = v))
              : (v = D[12]),
            D[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((A = (0, i.jsx)("stop", { offset: "0", stopColor: "var(--chatgpt-blue-400)", stopOpacity: 0.15 })),
                (w = (0, i.jsx)("stop", { offset: "1", stopColor: "var(--chatgpt-blue-400)", stopOpacity: 0 })),
                (D[13] = w),
                (D[14] = A))
              : ((w = D[13]), (A = D[14])),
            D[15] !== W
              ? ((j = (0, i.jsx)("defs", {
                  children: (0, i.jsxs)("linearGradient", {
                    id: W,
                    x1: "0",
                    x2: "0",
                    y1: "0",
                    y2: "1",
                    children: [A, w],
                  }),
                })),
                (D[15] = W),
                (D[16] = j))
              : (j = D[16]),
            D[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((S = (0, i.jsx)(o.d, { stroke: "var(--color-border-subtle)", vertical: !1 })), (D[17] = S))
              : (S = D[17]),
            D[18] === Symbol.for("react.memo_cache_sentinel")
              ? ((C = { className: "text-xs", fill: "var(--color-text-tertiary)" }), (D[18] = C))
              : (C = D[18]),
            D[19] !== z ? ((E = (e) => z.formatDate(`${e}T00:00:00Z`, p)), (D[19] = z), (D[20] = E)) : (E = D[20]),
            D[21] !== $ || D[22] !== E
              ? ((k = (0, i.jsx)(c.W, {
                  dataKey: "date",
                  axisLine: !1,
                  tickLine: !1,
                  ticks: $,
                  interval: "preserveStartEnd",
                  minTickGap: 24,
                  tickMargin: 16,
                  height: 40,
                  tick: C,
                  tickFormatter: E,
                })),
                (D[21] = $),
                (D[22] = E),
                (D[23] = k))
              : (k = D[23]),
            D[24] !== V[4] ? ((N = [0, V[4]]), (D[24] = V[4]), (D[25] = N)) : (N = D[25]),
            D[26] === Symbol.for("react.memo_cache_sentinel")
              ? ((I = { className: "text-xs", fill: "var(--color-text-tertiary)" }), (D[26] = I))
              : (I = D[26]),
            D[27] !== z
              ? ((P = (e) => z.formatNumber(e, { notation: "compact", maximumFractionDigits: 1 })),
                (D[27] = z),
                (D[28] = P))
              : (P = D[28]),
            D[29] !== V || D[30] !== G || D[31] !== N || D[32] !== P
              ? ((M = (0, i.jsx)(u.h, {
                  hide: G,
                  orientation: "right",
                  axisLine: !1,
                  tickLine: !1,
                  tickMargin: 10,
                  width: 44,
                  allowDecimals: !1,
                  domain: N,
                  ticks: V,
                  tick: I,
                  tickFormatter: P,
                })),
                (D[29] = V),
                (D[30] = G),
                (D[31] = N),
                (D[32] = P),
                (D[33] = M))
              : (M = D[33]))
          let X = !G && H
          return (
            D[34] !== U || D[35] !== G || D[36] !== W || D[37] !== B || D[38] !== Y
              ? ((T =
                  !G &&
                  (0, i.jsx)(d.Gk, {
                    className: Y,
                    type: "linear",
                    dataKey: U,
                    name: B,
                    stroke: "var(--chatgpt-blue-400)",
                    strokeWidth: 2,
                    fill: `url(#${W})`,
                    fillOpacity: 1,
                    dot: !1,
                    activeDot: { r: 4, stroke: "var(--color-surface)", strokeWidth: 2 },
                    connectNulls: !1,
                    isAnimationActive: !1,
                  })),
                (D[34] = U),
                (D[35] = G),
                (D[36] = W),
                (D[37] = B),
                (D[38] = Y),
                (D[39] = T))
              : (T = D[39]),
            D[40] !== U ||
            D[41] !== j ||
            D[42] !== k ||
            D[43] !== M ||
            D[44] !== X ||
            D[45] !== T ||
            D[46] !== Q ||
            D[47] !== y
              ? ((O = (0, i.jsxs)(f.Q, { accessibilityLayer: Q, data: y, margin: v, children: [j, S, k, M, X, T] }, U)),
                (D[40] = U),
                (D[41] = j),
                (D[42] = k),
                (D[43] = M),
                (D[44] = X),
                (D[45] = T),
                (D[46] = Q),
                (D[47] = y),
                (D[48] = O))
              : (O = D[48]),
            D[49] !== O || D[50] !== K
              ? ((R = (0, i.jsx)(h.u, {
                  className: K,
                  width: "100%",
                  height: "100%",
                  minWidth: 1,
                  minHeight: 1,
                  children: O,
                })),
                (D[49] = O),
                (D[50] = K),
                (D[51] = R))
              : (R = D[51]),
            R
          )
        },
        y: function (e) {
          let t,
            s,
            a,
            o = (0, n.c)(6),
            { points: c, renderContent: u } = e,
            d = (0, r.A)()
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = { y: 0 }),
                (s = { stroke: "var(--chatgpt-blue-400)", strokeOpacity: 0.5, strokeDasharray: "4 4" }),
                (o[0] = t),
                (o[1] = s))
              : ((t = o[0]), (s = o[1])),
            o[2] !== d || o[3] !== c || o[4] !== u
              ? ((a = (0, i.jsx)(l.m, {
                  isAnimationActive: !1,
                  position: t,
                  cursor: s,
                  content: (e) => {
                    let { active: t, label: s } = e,
                      n = t ? c.find((e) => e.date === s) : void 0
                    if (!n) return null
                    let a = d.formatDate(`${n.date}T00:00:00Z`, p)
                    return (0, i.jsx)("div", {
                      role: "status",
                      className:
                        "rounded-xl bg-surface-elevated-secondary px-3 py-2 text-sm text-default shadow-lg ring-1 ring-border select-none",
                      children: u(n, a),
                    })
                  },
                })),
                (o[2] = d),
                (o[3] = c),
                (o[4] = u),
                (o[5] = a))
              : (a = o[5]),
            a
          )
        },
      },
    )
  },
  SkmG(e, t, s) {
    var i = s("ASxG")
    let n = i.rej({
      currency: i.YjP().regex(/^[A-Z]{3}$/),
      credit_amount: i
        .YjP()
        .max(32)
        .regex(/^[0-9]+([.][0-9]+)?$/)
        .refine((e) => Number(e) > 0),
      expires_after_days: i.aig().int().positive(),
    })
    s.d(t, {}, { y: n })
  },
  B3ke(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("Uokk")
    s.d(
      t,
      {},
      {
        m: function (e) {
          let t = (0, n.c)(6),
            { speaker: s, finalResponse: r } = e
          switch (s) {
            case "user": {
              let e, s
              return (
                t[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, i.jsx)("span", {
                      className: "print:group-data-[print-formatting]/conversation-print:sr-only",
                      children: (0, i.jsx)(a.A, {
                        id: "codex.conversation.roleHeading.user",
                        defaultMessage: "You said:",
                      }),
                    })),
                    (t[0] = e))
                  : (e = t[0]),
                t[1] === Symbol.for("react.memo_cache_sentinel")
                  ? ((s = (0, i.jsxs)("h4", {
                      className:
                        "sr-only m-0 select-none print:not-sr-only print:mt-4 print:mb-2 print:text-xs print:leading-normal print:font-bold print:group-data-[print-formatting]/conversation-print:mt-6 print:group-data-[print-formatting]/conversation-print:font-normal print:group-data-[print-formatting]/conversation-print:text-secondary",
                      "data-conversation-role": "user",
                      children: [
                        e,
                        (0, i.jsx)("span", {
                          className: "hidden print:group-data-[print-formatting]/conversation-print:inline",
                          "aria-hidden": "true",
                          children: (0, i.jsx)(a.A, {
                            id: "codex.conversation.roleHeading.printUser",
                            defaultMessage: "You",
                          }),
                        }),
                      ],
                    })),
                    (t[1] = s))
                  : (s = t[1]),
                s
              )
            }
            case "assistant": {
              let e,
                s,
                n,
                l = r ? "" : void 0
              return (
                t[2] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, i.jsx)("span", {
                      className: "print:group-data-[print-formatting]/conversation-print:sr-only",
                      children: (0, i.jsx)(a.A, {
                        id: "codex.conversation.roleHeading.assistant",
                        defaultMessage: "ChatGPT said:",
                      }),
                    })),
                    (t[2] = e))
                  : (e = t[2]),
                t[3] === Symbol.for("react.memo_cache_sentinel")
                  ? ((s = (0, i.jsx)("span", {
                      className: "hidden print:group-data-[print-formatting]/conversation-print:inline",
                      "aria-hidden": "true",
                      children: (0, i.jsx)(a.A, {
                        id: "codex.conversation.roleHeading.printAssistant",
                        defaultMessage: "ChatGPT",
                      }),
                    })),
                    (t[3] = s))
                  : (s = t[3]),
                t[4] !== l
                  ? ((n = (0, i.jsxs)("h4", {
                      className:
                        "sr-only m-0 select-none print:not-sr-only print:mt-4 print:mb-2 print:text-xs print:leading-normal print:font-bold print:group-data-[print-formatting]/conversation-print:mt-6 print:group-data-[print-formatting]/conversation-print:font-normal print:group-data-[print-formatting]/conversation-print:text-secondary",
                      "data-conversation-role": "assistant",
                      "data-final-response": l,
                      tabIndex: -1,
                      children: [e, s],
                    })),
                    (t[4] = l),
                    (t[5] = n))
                  : (n = t[5]),
                n
              )
            }
          }
        },
      },
    )
  },
  vHM0(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("on57"),
      r = s("sUWK"),
      l = s("SRfY")
    function o(e) {
      let t,
        s,
        o,
        c,
        u = (0, n.c)(20),
        {
          ref: d,
          accentColor: f,
          alignment: h,
          children: p,
          hasPrompt: g,
          isAeonFormatted: m,
          isFromOtherUser: _,
          isTemporaryChat: b,
        } = e,
        x = void 0 === g || g,
        y = void 0 !== m && m,
        v = void 0 !== b && b,
        w = (0, r.tE)()?.Layout ?? "div"
      u[0] !== f ? ((t = { "--user-message-accent-color": f }), (u[0] = f), (u[1] = t)) : (t = u[1])
      let A = t,
        j = x || void 0,
        S = "start" === (void 0 === h ? "end" : h) && l.A.leadingBubble,
        C = y && l.A.compactMessageBubble,
        E = void 0 !== _ && _ && l.A.otherUserMessage,
        k = null != f && l.A.accentedBubble,
        N = y ? "py-2" : "py-2.5",
        I = v ? l.A.temporaryBubble : "rounded-2xl",
        P = !x && "leading-none"
      return (
        u[2] !== E || u[3] !== k || u[4] !== N || u[5] !== I || u[6] !== P || u[7] !== S || u[8] !== C
          ? ((s = (0, a.A)(
              "bg-user-message text-user-message min-w-0 max-w-(--user-chat-width) overflow-hidden break-words px-(--thread-content-margin) [&_.contain-inline-size]:[contain:initial]",
              l.A.bubble,
              S,
              C,
              E,
              k,
              N,
              I,
              P,
              "relative text-start",
            )),
            (u[2] = E),
            (u[3] = k),
            (u[4] = N),
            (u[5] = I),
            (u[6] = P),
            (u[7] = S),
            (u[8] = C),
            (u[9] = s))
          : (s = u[9]),
        u[10] !== v
          ? ((o = v
              ? (0, i.jsx)("svg", {
                  "aria-hidden": "true",
                  className: (0, a.A)("pointer-events-none absolute inset-0 h-full w-full", l.A.temporaryOutline),
                  focusable: "false",
                  children: (0, i.jsx)("rect", {
                    x: "0.5",
                    y: "0.5",
                    width: "calc(100% - 1px)",
                    height: "calc(100% - 1px)",
                    fill: "none",
                    stroke: "currentColor",
                    strokeOpacity: "0.4",
                    strokeWidth: "1",
                    strokeDasharray: "8 8",
                    vectorEffect: "non-scaling-stroke",
                  }),
                })
              : null),
            (u[10] = v),
            (u[11] = o))
          : (o = u[11]),
        u[12] !== w || u[13] !== p || u[14] !== d || u[15] !== A || u[16] !== s || u[17] !== o || u[18] !== j
          ? ((c = (0, i.jsxs)(w, {
              ref: d,
              "data-user-message-bubble": !0,
              "data-user-message-has-prompt": j,
              className: s,
              style: A,
              children: [o, p],
            })),
            (u[12] = w),
            (u[13] = p),
            (u[14] = d),
            (u[15] = A),
            (u[16] = s),
            (u[17] = o),
            (u[18] = j),
            (u[19] = c))
          : (c = u[19]),
        c
      )
    }
    s.d(
      t,
      {},
      {
        Z: o,
        a: function (e) {
          let t,
            s,
            a = (0, n.c)(8),
            { bubbleRef: r, children: l, imageSettings: c, isTemporaryChat: u, ref: d } = e
          return (
            a[0] !== r || a[1] !== l || a[2] !== u
              ? ((t = (0, i.jsx)(o, { ref: r, isTemporaryChat: u, children: l })),
                (a[0] = r),
                (a[1] = l),
                (a[2] = u),
                (a[3] = t))
              : (t = a[3]),
            a[4] !== c || a[5] !== d || a[6] !== t
              ? ((s = (0, i.jsxs)("div", {
                  ref: d,
                  className: "flex w-full flex-col items-end gap-2",
                  children: [c, t],
                })),
                (a[4] = c),
                (a[5] = d),
                (a[6] = t),
                (a[7] = s))
              : (s = a[7]),
            s
          )
        },
      },
    )
  },
  p8tu(e, t, s) {
    s.d(t, { N: () => S })
    var i = s("alUj"),
      n = s("niyd"),
      a = s("JyQW"),
      r = s("on57"),
      l = s("AApV"),
      o = s("VsZQ"),
      c = s("CRwS"),
      u = s("bVeK"),
      d = (e) =>
        (0, i.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 20,
          height: 20,
          fill: "currentColor",
          viewBox: "0 0 20 20",
          ...e,
          children: (0, i.jsx)("path", {
            d: "M10.33 12.668c.367 0 .665.298.665.665l.002 3.333a.665.665 0 0 1-1.33.001l-.002-3.334c0-.367.298-.665.665-.665Zm3.364-5.639a.665.665 0 0 1 .94 0l2.5 2.5c.26.26.26.682 0 .942l-2.5 2.5a.666.666 0 0 1-.94-.942l1.365-1.364H3.33a.665.665 0 1 1 0-1.33h11.728l-1.365-1.364a.666.666 0 0 1 0-.942ZM10.33 2.668c.367 0 .665.298.665.665l.002 3.333a.665.665 0 0 1-1.33.001l-.002-3.334c0-.367.298-.665.665-.665Z",
          }),
        }),
      f = (e) =>
        (0, i.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 20,
          height: 20,
          fill: "currentColor",
          viewBox: "0 0 20 20",
          ...e,
          children: (0, i.jsx)("path", {
            d: "M15.672 2.668c.367 0 .665.298.665.665l-.002 13.333a.665.665 0 0 1-1.33 0l.002-13.333c0-.367.298-.665.665-.665ZM9.586 6.002a3.582 3.582 0 0 1 0 7.163H5.777l.949.948a.665.665 0 1 1-.94.94l-2.084-2.082a.667.667 0 0 1 0-.94l2.083-2.085a.666.666 0 0 1 .94.942l-.947.947h3.808a2.251 2.251 0 0 0 0-4.503H4.169a.666.666 0 0 1 0-1.33h5.417Z",
          }),
        }),
      h = s("sMz9"),
      p = s("a6Zv"),
      g = s("ygO2"),
      m = s("uuN8"),
      _ = s("Rv71"),
      b = s("Uokk"),
      x = s("MM0V"),
      y = s("rVvC")
    function v(e) {
      let t,
        s,
        a,
        r,
        l,
        o = (0, n.c)(11),
        { source: c, errorFallback: u } = e
      o[0] !== c
        ? ((t = (s = c.trim()).startsWith("\\[") || s.startsWith("\\(") ? (0, _.J)(s) : void 0),
          (o[0] = c),
          (o[1] = t),
          (o[2] = s))
        : ((t = o[1]), (s = o[2]))
      let d = t,
        f = d?.raw === s && "string" == typeof d.text ? d.text : c
      return (
        o[3] !== f || o[4] !== c
          ? ((a = { type: "math", raw: c, text: f, display: !0 }), (o[3] = f), (o[4] = c), (o[5] = a))
          : (a = o[5]),
        o[6] !== u
          ? ((r =
              u ??
              (0, i.jsx)(x.l, {
                density: "compact",
                type: "error",
                role: "alert",
                content: (0, i.jsx)(b.A, {
                  id: "pageCodeBlock.latexPreviewFailed",
                  defaultMessage: "LaTeX is invalid",
                }),
              })),
            (o[6] = u),
            (o[7] = r))
          : (r = o[7]),
        o[8] !== a || o[9] !== r
          ? ((l = (0, i.jsx)(y.mJ, { token: a, errorFallback: r })), (o[8] = a), (o[9] = r), (o[10] = l))
          : (l = o[10]),
        l
      )
    }
    var w = s("e9z9"),
      A = s("sxZX"),
      j = s("MEN6")
    function S(e) {
      var t, s, _
      let b,
        x,
        y,
        S,
        k,
        N,
        I,
        P,
        M,
        T,
        O,
        R,
        D,
        L = (0, n.c)(83),
        {
          ref: F,
          source: U,
          sourceRef: B,
          title: q,
          content: H,
          clipboardContent: Y,
          language: G,
          allowPreview: z,
          codeCopyText: W,
          actionButtons: $,
          trailingActionButtons: V,
          alternateContent: K,
          previewContent: Q,
          isShowingPreview: X,
          preview: Z,
          shouldWrapCode: J,
          onToggleWrapCode: ee,
          wrapCodeDisabled: et,
          showCopyButton: es,
          copyButtonText: ei,
          onCopyCode: en,
          className: ea,
          style: er,
          sourceClassName: el,
          removeTopBorderRadius: eo,
          showActionBar: ec,
          showStickyRightContent: eu,
          stickyHeader: ed,
          variant: ef,
        } = e,
        eh = void 0 !== z && z,
        ep = void 0 !== X && X,
        eg = void 0 !== J && J,
        em = void 0 !== et && et,
        e_ = void 0 === es || es,
        eb = void 0 === ec || ec,
        ex = void 0 === eu || eu,
        ey = void 0 !== ed && ed,
        ev = void 0 === ef ? "default" : ef,
        ew = (0, p.Y)(),
        eA = (0, o.A)(),
        [ej, eS] = (0, l.useState)(!1)
      L[0] !== eh || L[1] !== H || L[2] !== G
        ? ((x =
            eh &&
            null != G &&
            "latex" === (0, c.dc)(G) &&
            H.trim().length > 0 &&
            !/\\(?:documentclass\b|begin\s*\{document\})/.test(H)),
          (L[0] = eh),
          (L[1] = H),
          (L[2] = G),
          (L[3] = x))
        : (x = L[3])
      let eC = x
      L[4] !== Z ? ((y = Z ?? {}), (L[4] = Z), (L[5] = y)) : (y = L[5])
      let { sourceVisible: eE, setSourceVisible: ek, source: eN } = y,
        eI = eE ?? ej,
        eP = eC && !eI,
        eM = ek ?? eS,
        eT = w._4[ev],
        eO = "default" === ev,
        eR = eO && !eP
      L[6] !== eg || L[7] !== eb || L[8] !== el || L[9] !== ev
        ? ((S = (0, w.tL)(eg, ev, eb, el)), (L[6] = eg), (L[7] = eb), (L[8] = el), (L[9] = ev), (L[10] = S))
        : (S = L[10])
      let eD = S,
        eL = Y ?? H
      L[11] !== eA || L[12] !== eg ? ((k = (0, w.CV)(eA, eg)), (L[11] = eA), (L[12] = eg), (L[13] = k)) : (k = L[13])
      let eF = k
      L[14] !== eC || L[15] !== eO || L[16] !== eg
        ? ((t = eO),
          (s = eC),
          (b = (_ = eg) ? u.RM5 : u.hBl),
          (N = s
            ? {
                onMouseDown: C,
                icon: (0, i.jsx)(b, {}),
                color: "ghost",
                size: "composerSm",
                copyVariant: "codeBlock",
                uniform: !0,
              }
            : t
              ? (_ ? u.u2L : u.kin,
                {
                  icon: (0, i.jsxs)(i.Fragment, {
                    children: [null, (0, i.jsx)(i.Fragment, { children: (0, i.jsx)(b, {}) })],
                  }),
                  onMouseDown: void 0,
                  color: "ghostActive",
                  size: "imageToolbar",
                  copyVariant: "toolbar",
                  uniform: !0,
                })
              : {
                  onMouseDown: void 0,
                  icon: (0, i.jsx)(_ ? f : d, { className: "icon-2xs" }),
                  color: "ghost",
                  size: "icon",
                  copyVariant: "default",
                  uniform: !1,
                }),
          (L[14] = eC),
          (L[15] = eO),
          (L[16] = eg),
          (L[17] = N))
        : (N = L[17])
      let eU = N
      L[18] !== ei || L[19] !== eA ? ((I = ei ?? (0, w.lq)(eA)), (L[18] = ei), (L[19] = eA), (L[20] = I)) : (I = L[20])
      let eB = I
      L[21] !== eL || L[22] !== en
        ? ((P = (e) => {
            let t = (0, h.lW)(eL, e)
            return (en?.(), t)
          }),
          (L[21] = eL),
          (L[22] = en),
          (L[23] = P))
        : (P = L[23])
      let eq = P,
        eH = eC ? eI : void 0,
        eY = W ?? (eC ? H : void 0),
        eG = ew ? "dark" : "light"
      return (
        L[24] !== ea || L[25] !== eP || L[26] !== ew || L[27] !== ep || L[28] !== ev
          ? ((M = (0, w.h5)(ew, ea, { variant: ev, floating: eP, isShowingPreview: ep })),
            (L[24] = ea),
            (L[25] = eP),
            (L[26] = ew),
            (L[27] = ep),
            (L[28] = ev),
            (L[29] = M))
          : (M = L[29]),
        L[30] !== $ ||
        L[31] !== eU ||
        L[32] !== eB ||
        L[33] !== eP ||
        L[34] !== eq ||
        L[35] !== eC ||
        L[36] !== eO ||
        L[37] !== ep ||
        L[38] !== ee ||
        L[39] !== eo ||
        L[40] !== eM ||
        L[41] !== eg ||
        L[42] !== eb ||
        L[43] !== e_ ||
        L[44] !== eR ||
        L[45] !== ex ||
        L[46] !== eI ||
        L[47] !== ey ||
        L[48] !== q ||
        L[49] !== V ||
        L[50] !== ev ||
        L[51] !== eF ||
        L[52] !== em
          ? ((T =
              eb &&
              (0, i.jsxs)(E, {
                compact: eC,
                floating: eP,
                removeTopBorderRadius: eo,
                sticky: ey && !ep && !eP,
                variant: ev,
                children: [
                  eR && null != q ? (0, i.jsx)(u.u1Q, { "data-code-block-controls": eC ? "" : void 0 }) : null,
                  (0, i.jsx)("div", {
                    className: (0, r.A)(
                      "min-w-0 truncate",
                      eC ? "shrink-0" : "flex-1",
                      (eP || "preview" === ev) && "flex h-token-button-composer-sm items-center",
                    ),
                    children: q,
                  }),
                  (0, i.jsx)("div", {
                    className: (0, r.A)(
                      "ms-auto flex items-center",
                      eC && "shrink-0",
                      eU.uniform ? "min-w-0 max-w-full" : "shrink-0",
                    ),
                    children:
                      ex &&
                      (0, i.jsxs)("div", {
                        "data-code-block-controls": !0,
                        role: "presentation",
                        className: (0, r.A)(
                          "flex min-w-0 items-center gap-px print:hidden",
                          eP && j.A.FloatingControls,
                          eO && "flex-wrap justify-end",
                          !eP &&
                            "preview" === ev &&
                            "opacity-0 group-hover/code-snippet:opacity-100 group-focus-within/code-snippet:opacity-100",
                        ),
                        onMouseDown: eU.onMouseDown,
                        children: [
                          eC && (0, i.jsx)(A.f, { iconOnly: !0, sourceVisible: eI, onToggle: () => eM(!eI) }),
                          eO ? null : $,
                          null != ee &&
                            (0, i.jsx)(a.m, {
                              content: eF,
                              children: (0, i.jsx)(g.$, {
                                "aria-label": eF,
                                "aria-pressed": eg,
                                disabled: em,
                                color: eU.color,
                                size: eU.size,
                                uniform: eU.uniform,
                                className: !eP && eg ? "hover:text-default" : void 0,
                                onClick: ee,
                                children: eU.icon,
                              }),
                            }),
                          eO ? $ : null,
                          e_ &&
                            (0, i.jsx)(m.i, {
                              variant: eU.copyVariant,
                              ariaLabel: eB,
                              iconClassName: "icon-xs",
                              iconOnly: !0,
                              buttonText: eB,
                              onCopy: eq,
                            }),
                          V,
                        ],
                      }),
                  }),
                ],
              })),
            (L[30] = $),
            (L[31] = eU),
            (L[32] = eB),
            (L[33] = eP),
            (L[34] = eq),
            (L[35] = eC),
            (L[36] = eO),
            (L[37] = ep),
            (L[38] = ee),
            (L[39] = eo),
            (L[40] = eM),
            (L[41] = eg),
            (L[42] = eb),
            (L[43] = e_),
            (L[44] = eR),
            (L[45] = ex),
            (L[46] = eI),
            (L[47] = ey),
            (L[48] = q),
            (L[49] = V),
            (L[50] = ev),
            (L[51] = eF),
            (L[52] = em),
            (L[53] = T))
          : (T = L[53]),
        L[54] !== K ||
        L[55] !== eT ||
        L[56] !== eP ||
        L[57] !== ep ||
        L[58] !== Q ||
        L[59] !== U ||
        L[60] !== eD ||
        L[61] !== B
          ? ((O =
              ep && null != Q
                ? null
                : (K ??
                  (0, i.jsx)("div", {
                    ref: B,
                    "data-code-block-source": !0,
                    hidden: eP,
                    inert: eP,
                    className: eD,
                    tabIndex: eT.tabIndex,
                    dir: "ltr",
                    children: U,
                  }))),
            (L[54] = K),
            (L[55] = eT),
            (L[56] = eP),
            (L[57] = ep),
            (L[58] = Q),
            (L[59] = U),
            (L[60] = eD),
            (L[61] = B),
            (L[62] = O))
          : (O = L[62]),
        L[63] !== eT ||
        L[64] !== H ||
        L[65] !== eN ||
        L[66] !== eC ||
        L[67] !== Z ||
        L[68] !== U ||
        L[69] !== eD ||
        L[70] !== eI
          ? ((R =
              eC &&
              (0, i.jsx)("div", {
                "data-code-block-preview": !0,
                "data-markdown-copy": eI ? "exclude" : "contents",
                contentEditable: !1,
                className: eI ? j.A.PreviewHidden : void 0,
                inert: eI,
                children: (0, i.jsx)(v, {
                  source: eN ?? H,
                  errorFallback:
                    null == Z && null != U
                      ? (0, i.jsx)("div", {
                          className: eD,
                          "data-code-block-source": !0,
                          "data-markdown-copy": "code-block",
                          tabIndex: eT.tabIndex,
                          dir: "ltr",
                          children: U,
                        })
                      : void 0,
                }),
              })),
            (L[63] = eT),
            (L[64] = H),
            (L[65] = eN),
            (L[66] = eC),
            (L[67] = Z),
            (L[68] = U),
            (L[69] = eD),
            (L[70] = eI),
            (L[71] = R))
          : (R = L[71]),
        L[72] !== Q ||
        L[73] !== F ||
        L[74] !== er ||
        L[75] !== eH ||
        L[76] !== eY ||
        L[77] !== eG ||
        L[78] !== M ||
        L[79] !== T ||
        L[80] !== O ||
        L[81] !== R
          ? ((D = (0, i.jsxs)("div", {
              ref: F,
              style: er,
              "data-code-block": !0,
              "data-source-visible": eH,
              "data-markdown-copy": "code-block",
              "data-markdown-copy-text": eY,
              "data-theme": eG,
              className: M,
              children: [T, O, R, Q],
            })),
            (L[72] = Q),
            (L[73] = F),
            (L[74] = er),
            (L[75] = eH),
            (L[76] = eY),
            (L[77] = eG),
            (L[78] = M),
            (L[79] = T),
            (L[80] = O),
            (L[81] = R),
            (L[82] = D))
          : (D = L[82]),
        D
      )
    }
    function C(e) {
      e.target instanceof Node && e.currentTarget.contains(e.target) && e.preventDefault()
    }
    function E(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d = (0, n.c)(16)
      d[0] !== e
        ? (({ compact: t, floating: s, removeTopBorderRadius: r, sticky: l, variant: o, ...a } = e),
          (d[0] = e),
          (d[1] = t),
          (d[2] = s),
          (d[3] = a),
          (d[4] = r),
          (d[5] = l),
          (d[6] = o))
        : ((t = d[1]), (s = d[2]), (a = d[3]), (r = d[4]), (l = d[5]), (o = d[6]))
      let f = void 0 !== r && r,
        h = void 0 !== l && l
      return (
        d[7] !== t || d[8] !== s || d[9] !== f || d[10] !== h || d[11] !== o
          ? ((c = (0, w.N4)({ variant: o, compact: t, floating: s, sticky: h, removeTopBorderRadius: f })),
            (d[7] = t),
            (d[8] = s),
            (d[9] = f),
            (d[10] = h),
            (d[11] = o),
            (d[12] = c))
          : (c = d[12]),
        d[13] !== a || d[14] !== c
          ? ((u = (0, i.jsx)("div", { "data-markdown-copy": "exclude", contentEditable: !1, className: c, ...a })),
            (d[13] = a),
            (d[14] = c),
            (d[15] = u))
          : (u = d[15]),
        u
      )
    }
  },
  e9z9(e, t, s) {
    s.d(t, {
      _4: () => l,
      N4: () => u,
      h5: () => c,
      rq: () => h,
      tL: () => o,
      lq: () => f,
      yM: () => m,
      XT: () => g,
      a$: () => p,
      CV: () => d,
    })
    var i = s("on57"),
      n = s("sMz9"),
      a = s("MEN6")
    let r = "w-full min-w-0 contain-inline-size",
      l = {
        default: {
          width: r,
          surface: "overflow-clip rounded-(--radius-3xl-base) border border-subtle text-default",
          source: "px-4 pt-0 pb-3 md:px-5",
          tabIndex: void 0,
        },
        hover: { width: "w-auto overflow-visible bg-transparent", surface: "", source: "p-0", tabIndex: void 0 },
        preview: {
          width: r,
          surface: "overflow-clip group/code-snippet rounded-lg border border-default bg-surface text-default",
          source: "max-h-[calc(15lh+var(--spacing)*4)] p-2",
          tabIndex: 0,
        },
      }
    function o(e, t = "default", s = !0, n) {
      return (0, i.A)(
        "text-size-chat overflow-auto outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        a.A.Source,
        e ? "wrap-anywhere whitespace-pre-wrap" : "whitespace-pre",
        "default" !== t || s ? l[t].source : "p-4 md:px-5",
        n,
      )
    }
    function c(e, t, { variant: s = "default", floating: n, isShowingPreview: r } = {}) {
      return (0, i.A)(
        "relative",
        a.A.Root,
        l[s].width,
        n ? a.A.WithPreview : l[s].surface,
        !n && "default" === s && (r ? "bg-transparent" : a.A.CodeSurface),
        e ? "dark" : "light",
        t,
      )
    }
    function u({ variant: e = "default", compact: t, floating: s, sticky: n, removeTopBorderRadius: r }) {
      let l = "px-2 py-1 text-codex-description"
      return (
        s
          ? (l = a.A.FloatingActionBar)
          : "default" === e && (l = "min-h-12 py-1.5 ps-4 pe-1.5 font-medium text-default md:ps-5"),
        (0, i.A)(
          "flex items-center font-sans text-sm select-none",
          t ? "flex-wrap gap-1" : "default" === e && "gap-2",
          a.A.ActionBar,
          l,
          { "sticky z-10": n, "border-b border-default": n && "default" !== e },
          n && a.A.StickyActionBar,
          !s && !r && "default" !== e && "rounded-t-lg",
        )
      )
    }
    function d(e, t) {
      return t
        ? e.formatMessage({ id: "codeSnippet.wrap.disable", defaultMessage: "Disable word wrap" })
        : e.formatMessage({ id: "codeSnippet.wrap.enable", defaultMessage: "Enable word wrap" })
    }
    function f(e) {
      return e.formatMessage({ id: "copyButton.copyCode", defaultMessage: "Copy code" })
    }
    function h(e, t = "default", s) {
      return (0, i.A)(
        e ? "whitespace-pre-wrap!" : "whitespace-pre!",
        "default" === t && "block text-size-code",
        "default" === t && "CodeContent-ybJ8Tl",
        "hover" === t && "text-xs",
        s,
      )
    }
    function p(e, t) {
      if ("u" < typeof IntersectionObserver) {
        let e = setTimeout(t, 0)
        return () => clearTimeout(e)
      }
      let s = new IntersectionObserver(
        (e) => {
          e.some((e) => e.isIntersecting) && (t(), s.disconnect())
        },
        { rootMargin: "600px 0px" },
      )
      return (s.observe(e), () => s.disconnect())
    }
    function g(e) {
      return /^(plaintext|text|txt)$/i.test(e?.trim() ?? "")
    }
    function m(e) {
      if (e.defaultPrevented) return
      ;(e.preventDefault(), e.stopPropagation())
      let t = e.currentTarget.ownerDocument.getSelection()?.toString()
      t && (0, n.lW)(t, { target: e.currentTarget })
    }
  },
  sxZX(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("JyQW"),
      r = s("Uokk"),
      l = s("ygO2"),
      o = s("bVeK")
    function c(e) {
      return e.preventDefault()
    }
    s.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            s,
            u,
            d,
            f,
            h = (0, n.c)(19),
            { sourceVisible: p, onToggle: g, previewLabel: m, iconOnly: _ } = e,
            b = void 0 !== _ && _
          h[0] !== m || h[1] !== p
            ? ((t = p
                ? (m ?? (0, i.jsx)(r.A, { id: "pageCodeBlock.showPreview", defaultMessage: "Show preview" }))
                : (0, i.jsx)(r.A, { id: "pageCodeBlock.showSource", defaultMessage: "Show source" })),
              (h[0] = m),
              (h[1] = p),
              (h[2] = t))
            : (t = h[2])
          let x = t,
            y = b ? void 0 : "target-overflows",
            v = !b
          h[3] !== b || h[4] !== p
            ? ((s = b && (p ? (0, i.jsx)(o.X9D, {}) : (0, i.jsx)(o.rOw, {}))), (h[3] = b), (h[4] = p), (h[5] = s))
            : (s = h[5])
          let w = b ? "sr-only" : "truncate"
          return (
            h[6] !== x || h[7] !== w
              ? ((u = (0, i.jsx)("span", { className: w, "data-tooltip-enablement-target": !0, children: x })),
                (h[6] = x),
                (h[7] = w),
                (h[8] = u))
              : (u = h[8]),
            h[9] !== b || h[10] !== g || h[11] !== v || h[12] !== s || h[13] !== u
              ? ((d = (0, i.jsxs)(l.$, {
                  allowShrink: v,
                  uniform: b,
                  color: "ghost",
                  size: "composerSm",
                  onMouseDown: c,
                  onClick: g,
                  children: [s, u],
                })),
                (h[9] = b),
                (h[10] = g),
                (h[11] = v),
                (h[12] = s),
                (h[13] = u),
                (h[14] = d))
              : (d = h[14]),
            h[15] !== x || h[16] !== y || h[17] !== d
              ? ((f = (0, i.jsx)(a.m, { enabledWhen: y, content: x, children: d })),
                (h[15] = x),
                (h[16] = y),
                (h[17] = d),
                (h[18] = f))
              : (f = h[18]),
            f
          )
        },
      },
    )
  },
  KV8i(e, t, s) {
    s.d(
      t,
      {},
      {
        Q: function (e, t) {
          return "svg" === t || (("xml" === t || "html" === t) && /^\s*<svg/.test(e))
        },
      },
    )
  },
  jHDJ(e, t, s) {
    let i
    s.d(t, { CodeSnippet: () => N })
    var n = s("alUj"),
      a = s("niyd"),
      r = s("AApV"),
      l = s("VsZQ"),
      o = s("NycP"),
      c = s("p8tu"),
      u = s("e9z9"),
      d = s("KV8i"),
      f = s("VpTR"),
      h = s("rBG6"),
      p = s("Eq25")
    let g = new f.q({ max: 100, maxSize: 4194304, maxEntrySize: 1048576 }),
      m = new Set(),
      _ = null,
      b = !1,
      x = null,
      y = null,
      v = (0, p.x)(() =>
        s
          .e(983645)
          .then(() => s("cVab"))
          .catch(
            (e) => (
              (0, h.dk)(e instanceof Error ? e : Error("Failed to load code highlighting", { cause: e }), {
                tags: { operation: "code-snippet-highlighter-load" },
              }),
              null
            ),
          ),
      )
    function w() {
      if (null != x) return
      let e = m.values().next().value
      if (null == e) {
        null != _ &&
          (y = setTimeout(() => {
            ;(A(), (y = null))
          }, 3e4))
        return
      }
      ;(m.delete(e), (x = e))
      let t = null == e.cacheKey ? void 0 : g.get(e.cacheKey)
      if (null != t) return void queueMicrotask(() => C(t, !0))
      if (!b && null == _)
        try {
          ;(((_ = new Worker(
            new URL(s.p + s.u(692864), s.b),
            Object.assign({}, { type: "module" }, { type: "module" }),
          )).onmessage = (e) => {
            null == e.data ? (j(), null != x && S(x)) : C(e.data)
          }),
            (_.onerror = (e) => {
              ;(e.preventDefault(), j(), null != x && S(x))
            }))
        } catch {
          j()
        }
      null == _ ? S(e) : _.postMessage(e.args)
    }
    function A() {
      for (let [e, t] of (null != _ && ((_.onmessage = null), (_.onerror = null), _.terminate(), (_ = null)),
      g.entries()))
        (t.transient || E(e, t) > 262144) && g.delete(e)
      for (; g.calculatedSize > 262144;) g.pop()
    }
    function j() {
      ;(A(), (b = !0))
    }
    function S(e) {
      v()
        .then(async (t) => {
          C(null != e.onResult && null != t ? await t.highlightCode(...e.args) : null)
        })
        .catch(() => {
          ;((0, h.dk)(Error("Code highlighting failed"), { tags: { operation: "code-snippet-highlighter" } }), C(null))
        })
    }
    function C(e, t = !1) {
      var s, n
      let a,
        r = x
      x = null
      let l = r?.cacheKey
      ;(null != r && (r.cacheKey = void 0),
        null != e &&
          (null != l &&
            (t ||
              (a = E((s = l), (n = e))) > g.maxEntrySize ||
              g.set(structuredClone(s), null == _ ? structuredClone(n) : n, { size: a }),
            clearTimeout(i),
            (i = setTimeout(() => g.clear(), 3e5))),
          r?.onResult?.(e)),
        w())
    }
    function E(e, t) {
      return 2 * (e.length + t.code.length + t.html.length + (t.language?.length ?? 0)) + 128
    }
    let k = r.memo(function (e) {
      let t,
        s = (0, a.c)(2),
        { html: i } = e
      return (
        s[0] !== i
          ? ((t = (0, n.jsx)("span", { dangerouslySetInnerHTML: { __html: i } })), (s[0] = i), (s[1] = t))
          : (t = s[1]),
        t
      )
    })
    function N(e) {
      var t
      let s,
        i,
        f,
        h,
        p,
        _,
        b,
        x,
        v,
        A,
        j,
        S,
        C,
        E,
        N,
        I,
        P,
        M,
        T,
        O,
        R,
        D,
        L,
        F,
        U,
        B,
        q,
        H,
        Y,
        G,
        z,
        W,
        $ = (0, a.c)(73)
      $[0] !== e
        ? (({
            ref: D,
            wrapperClassName: R,
            alternateContent: h,
            previewContent: S,
            isShowingPreview: C,
            isStreaming: E,
            renderHighlightAsBlock: N,
            codeClassName: b,
            clipboardContent: p,
            codeCopyText: v,
            language: j,
            renderSvgAsImage: I,
            content: A,
            shouldWrapCode: P,
            codeContainerClassName: x,
            title: O,
            deferEnhancementsUntilVisible: M,
            variant: T,
            ..._
          } = e),
          ($[0] = e),
          ($[1] = h),
          ($[2] = p),
          ($[3] = _),
          ($[4] = b),
          ($[5] = x),
          ($[6] = v),
          ($[7] = A),
          ($[8] = j),
          ($[9] = S),
          ($[10] = C),
          ($[11] = E),
          ($[12] = N),
          ($[13] = I),
          ($[14] = P),
          ($[15] = M),
          ($[16] = T),
          ($[17] = O),
          ($[18] = R),
          ($[19] = D))
        : ((h = $[1]),
          (p = $[2]),
          (_ = $[3]),
          (b = $[4]),
          (x = $[5]),
          (v = $[6]),
          (A = $[7]),
          (j = $[8]),
          (S = $[9]),
          (C = $[10]),
          (E = $[11]),
          (N = $[12]),
          (I = $[13]),
          (P = $[14]),
          (M = $[15]),
          (T = $[16]),
          (O = $[17]),
          (R = $[18]),
          (D = $[19]))
      let V = void 0 !== C && C,
        K = void 0 !== E && E,
        Q = void 0 !== N && N,
        X = void 0 === I || I,
        Z = void 0 !== P && P,
        J = void 0 !== M && M,
        ee = void 0 === T ? "default" : T
      $[20] !== j ? ((L = (0, u.XT)(j)), ($[20] = j), ($[21] = L)) : (L = $[21])
      let et = L,
        es = (0, r.useRef)(null),
        ei = (function (e, t) {
          let s,
            i,
            n = (0, a.c)(4),
            [l, o] = (0, r.useState)(!1),
            c = !t || l
          return (
            n[0] !== c || n[1] !== e
              ? ((s = () => {
                  if (c) return
                  let t = e.current
                  if (null != t) return (0, u.a$)(t, () => o(!0))
                }),
                (i = [c, e]),
                (n[0] = c),
                (n[1] = e),
                (n[2] = s),
                (n[3] = i))
              : ((s = n[2]), (i = n[3])),
            (0, r.useEffect)(s, i),
            c
          )
        })(es, J && !et),
        en = (0, l.A)(),
        [ea, er] = (0, r.useState)(null)
      $[22] !== A || $[23] !== K || $[24] !== j
        ? ((F = {
            disposed: !1,
            latestContent: A,
            latestLanguage: j,
            latestIsStreaming: K,
            lastStartedAtMs: null,
            timeoutHandle: null,
            cancelHighlight: null,
          }),
          ($[22] = A),
          ($[23] = K),
          ($[24] = j),
          ($[25] = F))
        : (F = $[25])
      let el = (0, r.useRef)(F)
      $[26] !== A || $[27] !== j || $[28] !== X
        ? ((U = X && (0, d.Q)(A, j)), ($[26] = A), ($[27] = j), ($[28] = X), ($[29] = U))
        : (U = $[29])
      let eo = U,
        ec = ei && null == h && !(V && null != S) && !eo && !et
      ;($[30] !== A || $[31] !== K || $[32] !== j || $[33] !== ec
        ? ((B = () => {
            let e = el.current
            if (((e.latestContent = A), (e.latestLanguage = j), (e.latestIsStreaming = K), !ec)) {
              ;(e.cancelHighlight?.(),
                (e.cancelHighlight = null),
                null != e.timeoutHandle && (clearTimeout(e.timeoutHandle), (e.timeoutHandle = null)))
              return
            }
            if (null != e.timeoutHandle) return
            let t = performance.now(),
              s = Math.max(0, 120 - (null == e.lastStartedAtMs ? 120 : t - e.lastStartedAtMs)),
              i = () => {
                if (((e.timeoutHandle = null), e.disposed)) return
                let t = e.latestContent,
                  s = e.latestLanguage,
                  i = e.latestIsStreaming
                ;((e.lastStartedAtMs = performance.now()),
                  e.cancelHighlight?.(),
                  (e.cancelHighlight = (function (e, t, { cache: s }) {
                    null != y && (clearTimeout(y), (y = null))
                    let i = e[1]?.trim().toLowerCase() ?? "",
                      n = s && 4 * e[0].length <= g.maxEntrySize ? `${i.length}:${i}${e[0]}` : void 0,
                      a = { args: e, cacheKey: n, onResult: t }
                    return (
                      m.add(a),
                      w(),
                      () => {
                        ;(m.delete(a), (a.onResult = null))
                      }
                    )
                  })([t, s], er, { cache: !i })))
              }
            0 === s ? i() : (e.timeoutHandle = setTimeout(i, s))
          }),
          (q = [A, j, K, ec]),
          ($[30] = A),
          ($[31] = K),
          ($[32] = j),
          ($[33] = ec),
          ($[34] = B),
          ($[35] = q))
        : ((B = $[34]), (q = $[35])),
        (0, r.useEffect)(B, q),
        (t = el),
        (f = (0, a.c)(3))[0] !== t
          ? ((s = () => {
              let e = t.current
              return (
                (e.disposed = !1),
                () => {
                  ;((e.disposed = !0),
                    e.cancelHighlight?.(),
                    (e.cancelHighlight = null),
                    null != e.timeoutHandle && (clearTimeout(e.timeoutHandle), (e.timeoutHandle = null)))
                }
              )
            }),
            (i = [t]),
            (f[0] = t),
            (f[1] = s),
            (f[2] = i))
          : ((s = f[1]), (i = f[2])),
        (0, r.useEffect)(s, i),
        $[36] !== A || $[37] !== ea || $[38] !== et
          ? ((H = !et && null != ea && A.startsWith(ea.code) ? ea : null),
            ($[36] = A),
            ($[37] = ea),
            ($[38] = et),
            ($[39] = H))
          : (H = $[39]))
      let eu = H
      if ($[40] !== A || $[41] !== en || $[42] !== Q || $[43] !== eu || $[44] !== eo) {
        let e,
          t = Q && null != eu ? [eu.html] : eu?.html.split("\n")
        $[46] !== A || $[47] !== eu
          ? ((e = null != eu ? A.slice(eu.code.length) : A), ($[46] = A), ($[47] = eu), ($[48] = e))
          : (e = $[48])
        let s = e
        ;((Y = eo
          ? (0, n.jsx)(o.t, {
              className: "max-h-96 w-full",
              alt: en.formatMessage({
                id: "codex.codeSnippet.svgImageAlt",
                defaultMessage: "Image generated by the assistant",
              }),
              svgString: A,
            })
          : null != t
            ? (0, n.jsxs)("span", {
                children: [
                  t.map((e, s) =>
                    (0, n.jsxs)(
                      r.Fragment,
                      { children: [(0, n.jsx)(k, { html: e }), s < t.length - 1 ? "\n" : null] },
                      s,
                    ),
                  ),
                  s ? (0, n.jsx)("span", { children: s }) : null,
                ],
              })
            : (0, n.jsx)("span", { children: A })),
          ($[40] = A),
          ($[41] = en),
          ($[42] = Q),
          ($[43] = eu),
          ($[44] = eo),
          ($[45] = Y))
      } else Y = $[45]
      let ed = Y,
        ef = O ?? j,
        eh = v ?? (eo ? A : void 0)
      return (
        $[49] !== b || $[50] !== Z || $[51] !== ee
          ? ((G = (0, u.rq)(Z, ee, b)), ($[49] = b), ($[50] = Z), ($[51] = ee), ($[52] = G))
          : (G = $[52]),
        $[53] !== ed || $[54] !== j || $[55] !== G
          ? ((z = (0, n.jsx)("code", { "data-language": j, className: G, onCopy: u.yM, children: ed })),
            ($[53] = ed),
            ($[54] = j),
            ($[55] = G),
            ($[56] = z))
          : (z = $[56]),
        $[57] !== h ||
        $[58] !== p ||
        $[59] !== _ ||
        $[60] !== x ||
        $[61] !== A ||
        $[62] !== V ||
        $[63] !== j ||
        $[64] !== S ||
        $[65] !== Z ||
        $[66] !== ef ||
        $[67] !== eh ||
        $[68] !== z ||
        $[69] !== ee ||
        $[70] !== R ||
        $[71] !== D
          ? ((W = (0, n.jsx)(c.N, {
              ref: D,
              className: R,
              ..._,
              sourceRef: es,
              title: ef,
              content: A,
              clipboardContent: p,
              language: j,
              codeCopyText: eh,
              shouldWrapCode: Z,
              alternateContent: h,
              previewContent: S,
              isShowingPreview: V,
              sourceClassName: x,
              variant: ee,
              source: z,
            })),
            ($[57] = h),
            ($[58] = p),
            ($[59] = _),
            ($[60] = x),
            ($[61] = A),
            ($[62] = V),
            ($[63] = j),
            ($[64] = S),
            ($[65] = Z),
            ($[66] = ef),
            ($[67] = eh),
            ($[68] = z),
            ($[69] = ee),
            ($[70] = R),
            ($[71] = D),
            ($[72] = W))
          : (W = $[72]),
        W
      )
    }
  },
  QJBO(e, t, s) {
    var i = s("fo2r"),
      n = s("meUz"),
      a = s("ASxG"),
      r = s("Kwur"),
      l = s("OWtl"),
      o = s("eShZ"),
      c = s("W7Gu"),
      u = s("UbDh")
    let d = "business-profiles:connect-operations:v1",
      f = a.Ikc({
        accountId: a.YjP(),
        userId: a.YjP(),
        profileId: a.YjP(),
        adAccountId: a.YjP(),
        requestId: a.uRe(),
        attemptId: a.uRe(),
        startedAt: a.aig().optional(),
        canDismiss: a.euz(!0).optional(),
        adsManagerFlowId: a
          .uRe()
          .optional()
          .catch(void 0),
        addAdAccountAdmins: a.euz(!0).optional(),
        agentFollowup: a.YjP().max(128).optional(),
        agentCopyToken: a.YjP().max(128).optional(),
        agentOverride: a.euz([!0, "keep_existing_agent"]).optional(),
        phased: a.euz(!0).optional(),
        phase: a.k5n(["submitting", "polling", "retry_start", "retry_connection", "retry_direct"]),
      })
    function h() {
      return a.YOg(f).parse(JSON.parse(sessionStorage.getItem(d) ?? "[]"))
    }
    function p(e) {
      return JSON.stringify([
        e.accountId,
        e.userId,
        e.profileId,
        e.adAccountId,
        e.attemptId,
        e.phased,
        e.addAdAccountAdmins,
        ...(e.agentOverride ? [e.agentOverride] : []),
        ...(e.agentFollowup ? [e.agentFollowup] : []),
      ])
    }
    function g() {
      try {
        let e = h(),
          t = (function () {
            try {
              return a
                .g1P(
                  a.YjP(),
                  a
                    .PVZ([a.uRe(), a.gZm()])
                    .optional()
                    .catch(void 0),
                )
                .safeParse(window.history.state?.[d]).data
            } catch {
              return
            }
          })()
        return e.map((e) => {
          let s = t?.[p(e)]
          return {
            ...e,
            requestId: s?.[0] === e.requestId ? s[1] : e.requestId,
            phase: "submitting" === e.phase ? "polling" : e.phase,
          }
        })
      } catch {
        return []
      }
    }
    let m = (0, i.vP)(l.u, g, { getServerSnapshot: () => [] })
    class _ extends Error {}
    function b(e, t, s) {
      let i = !0
      try {
        sessionStorage.setItem(d, JSON.stringify(t))
      } catch {
        if (s && !g().some((e) => p(e) === p(s) && e.requestId === s.requestId))
          throw new _("Could not save the connection request")
        i = !1
      }
      return (e.set(m, t), i)
    }
    function x(e, t) {
      b(
        e,
        e.get(m).filter((e) => e.attemptId !== t.attemptId),
      )
    }
    function y(e) {
      return {
        additionalHeaders: { "ChatGPT-Account-ID": e.accountId, [n.zBc]: e.accountId, "x-openai-use-sheep": "1" },
        expectedIdentity: { accountId: e.accountId, userId: e.userId },
        expectedResourceId: e.adAccountId,
        expectedErrorStatuses: [401, 403, 404, 409, 422, 503],
        retry: "never",
      }
    }
    function v(e, t, s) {
      if (
        (t.operation_id !== e.requestId &&
          !(
            "start" === s &&
            e.phased &&
            !e.agentOverride &&
            (w(t.status) || "connected" === t.status) &&
            a.gZm().safeParse(t.operation_id).success
          )) ||
        t.business_profile_id !== e.profileId ||
        t.ad_account_id !== e.adAccountId
      )
        throw Error("The connection status does not match the requested operation.")
    }
    function w(e) {
      return "running" === e || "queued" === e
    }
    function A(e) {
      return e instanceof o.FetchError && (0 === e.status || e.status >= 500)
    }
    async function j(e, t) {
      let s = await r.Request.safeGet(
        "/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts/connect-operations/{operation_id}",
        {
          ...y(e),
          cache: "no-store",
          parameters: {
            path: { business_profile_id: e.profileId, operation_id: e.requestId },
            query: { ad_account_id: e.adAccountId },
          },
          signal: t,
        },
      )
      return (v(e, s, "status"), s)
    }
    let S = (0, i.vU)(
      l.u,
      (e) => ({
        queryKey: ["business-profile-connect-status", e.accountId, e.userId, e.profileId, e.adAccountId, e.requestId],
        queryFn: ({ signal: t }) => j(e, t),
        ...c.I,
        staleTime: (e) => (null == e.state.data || w(e.state.data.status) ? 0 : 1 / 0),
        refetchInterval: ({ state: { data: e, error: t } }) =>
          null != t ? !!(A(t) || o.FetchError.hasStatus(t, 404)) && 15e3 : !!(null != e && w(e.status)) && 3e3,
        refetchIntervalInBackground: !1,
        retry: (e, t) => e < 2 && A(t),
        gcTime: 0,
      }),
      { excludeFieldsFromKey: ["canDismiss"] },
    )
    function C(e, t, s) {
      let i = "profile_roster" === s && "failed" === t.status && "conflict" === t.reason
      if (
        t.business_profile_id !== e.profileId ||
        t.ad_account_id !== e.adAccountId ||
        ("connected" !== t.status && !i) ||
        !t.operation_id ||
        null == t.profile_roster_status ||
        null == t.ad_account_admins_status
      )
        throw Error("The enrollment status does not match the connected account.")
    }
    let E = (0, i.vU)(l.u, (e) => ({
      queryKey: k(e),
      queryFn: async ({ signal: t }) => {
        try {
          let s = await r.Request.safeGet(
            "/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts/{ad_account_id}/connect-enrollment",
            {
              ...y(e),
              cache: "no-store",
              parameters: { path: { business_profile_id: e.profileId, ad_account_id: e.adAccountId } },
              signal: t,
            },
          )
          return (C(e, s), s)
        } catch (e) {
          if (o.FetchError.hasStatus(e, 404)) return null
          throw e
        }
      },
      ...c.I,
      gcTime: 0,
      staleTime: 0,
      refetchInterval: (e) => {
        let t = e.state.data
        if (null != e.state.error || null == t) return !1
        let s = t.profile_roster_status,
          i = t.ad_account_admins_status
        return (
          ("pending" === t.campaign_updates_status ||
            "pending" === s ||
            "running" === s ||
            "running" === i ||
            ("pending" === i && ("succeeded" === s || "skipped" === s))) &&
          3e3
        )
      },
      refetchIntervalInBackground: !1,
      retry: !1,
    }))
    function k(e) {
      return ["business-profile-connect-enrollment", e.accountId, e.userId, e.profileId, e.adAccountId]
    }
    s.d(
      t,
      {},
      {
        HE: function (e, t) {
          return (
            (!e.get(u.RX).some((e) => (0, u.Kk)(e.authority, t) && e.adAccountId === t.adAccountId) ||
              !!(0, u.pW)(e, t, t.adAccountId, t)) &&
            (x(e, t), !0)
          )
        },
        JA: async function (e, t, s, i) {
          let n = await r.Request.safePost(
            "/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts/{ad_account_id}/connect-enrollment/retry",
            {
              ...y(e),
              parameters: { path: { business_profile_id: e.profileId, ad_account_id: e.adAccountId } },
              requestBody: { operation_id: t, step: s, retry_token: i },
            },
          )
          if ((C(e, n, s), n.operation_id !== t))
            throw Error("The enrollment retry does not match the requested operation.")
          return n
        },
        JQ: m,
        Ov: x,
        TQ: async function (e, t) {
          let s = await r.Request.safePost(
            "/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts/connect-operations",
            {
              ...y(t),
              parameters: { path: { business_profile_id: t.profileId } },
              requestBody: {
                ad_account_id: t.adAccountId,
                request_id: t.requestId,
                ...(!0 === t.phased ? { phased: !0 } : {}),
                ...(t.agentOverride && { agent_override: t.agentOverride }),
                ...(t.agentFollowup && { agent_followup: t.agentFollowup }),
                ...(!0 === t.addAdAccountAdmins ? { add_ad_account_admins: !0 } : {}),
              },
            },
          )
          if ((v(t, s, "start"), s.operation_id !== t.requestId)) {
            let i = e.get(m),
              n = i.find(
                (e) =>
                  (0, u.Kk)(e, t) &&
                  e.adAccountId === t.adAccountId &&
                  e.attemptId === t.attemptId &&
                  e.requestId === t.requestId &&
                  "retry_connection" !== e.phase,
              )
            if (null != n) {
              let t = i.map((e) => (e === n ? { ...e, requestId: s.operation_id, phase: "polling" } : e))
              b(e, t) ||
                (function (e) {
                  try {
                    let t = new Map(e.map((e) => [p(e), e.requestId])),
                      s = {}
                    for (let e of h()) {
                      let i = p(e),
                        n = t.get(i)
                      null != n && n !== e.requestId && (s[i] = [e.requestId, n])
                    }
                    let i = a.g1P(a.YjP(), a.L5J()).parse(window.history.state ?? {})
                    window.history.replaceState({ ...i, [d]: s }, "")
                  } catch {}
                })(t)
            }
          }
          return s
        },
        VI: function (e, t) {
          let s = e.get(m),
            i = s.find(
              (e) =>
                !e.canDismiss &&
                "retry_connection" !== e.phase &&
                e.attemptId === t.attemptId &&
                e.requestId === t.requestId &&
                e.adAccountId === t.adAccountId &&
                (0, u.Kk)(e, t),
            )
          null != i &&
            b(
              e,
              s.map((e) => (e === i ? { ...e, canDismiss: !0 } : e)),
            )
        },
        W6: async function (e, t, s) {
          let i = { ...e, requestId: t.operation_id },
            n = AbortSignal.timeout(45e3),
            a = s ? AbortSignal.any([s, n]) : n,
            r = t
          for (; w(r.status);)
            (a.throwIfAborted(),
              await new Promise((e, t) => {
                function s() {
                  ;(clearTimeout(i), t(a.reason instanceof Error ? a.reason : Error("Connection check cancelled")))
                }
                let i = setTimeout(() => {
                  ;(a.removeEventListener("abort", s), e())
                }, 1500)
                a.addEventListener("abort", s, { once: !0 })
              }),
              (r = await j(i, a)))
          return r
        },
        cM: function (e, t, s) {
          b(
            e,
            e.get(m).map((e) => (e.attemptId === t.attemptId ? { ...e, phase: s } : e)),
          )
        },
        gp: k,
        nu: E,
        pK: S,
        u8: _,
        wJ: function (e, t, s, i, n, a, r, l, o, c) {
          let d = e.get(m),
            f = d.find((e) => (0, u.Kk)(e, t) && e.adAccountId === s),
            h = !a && null != o,
            p =
              null != f &&
              "retry_connection" !== f.phase &&
              ("retry_direct" === f.phase) === h &&
              f.agentCopyToken === c &&
              f.agentOverride === l &&
              f.agentFollowup === o &&
              (!(h || l) || f.addAdAccountAdmins === n)
          if (!p && !a && !h) return (null != f && x(e, f), null)
          let g = {
            ...t,
            adAccountId: s,
            attemptId: i,
            startedAt: p ? f.startedAt : Date.now(),
            canDismiss: p ? f.canDismiss : void 0,
            adsManagerFlowId: p ? f.adsManagerFlowId : r,
            addAdAccountAdmins: p ? f.addAdAccountAdmins : n,
            agentOverride: l,
            agentFollowup: o,
            agentCopyToken: c,
            phased: p ? f.phased : a || void 0,
            requestId: p ? f.requestId : i,
            phase: h ? "retry_direct" : "submitting",
          }
          return (b(e, [...d.filter((e) => e !== f), g], g), g)
        },
      },
    )
  },
  FIwH(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("Uokk"),
      r = s("H5Qk"),
      l = s("MM0V"),
      o = s("bVeK")
    let c = (0, r.YK)({
      readTenantAuthenticationError: {
        id: "businessProfiles.adAccounts.readTenantAuthenticationError",
        defaultMessage:
          "Sign in again using a method approved by your organization to see ad accounts. If you still can\u2019t see them, contact your organization admin.",
      },
      readSessionAuthenticationError: {
        id: "businessProfiles.adAccounts.readSessionAuthenticationError",
        defaultMessage: "Sign in again to see ad accounts",
      },
      signInFailed: {
        id: "businessProfiles.adAccounts.signInFailed",
        defaultMessage: "Sign-in could not be completed. Try again or contact your organization admin.",
      },
      sessionAuthenticationError: {
        id: "businessProfiles.adAccounts.sessionAuthenticationError",
        defaultMessage: "Your session needs authentication. Sign in again to continue.",
      },
      tenantAuthenticationError: {
        id: "businessProfiles.adAccounts.tenantAuthenticationError",
        defaultMessage:
          "Please sign in again using a method approved by your organization. If you still can\u2019t connect, contact your organization admin.",
      },
    })
    s.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            s,
            r,
            u,
            d = (0, n.c)(17),
            { ref: f, reason: h, signInFailed: p, reading: g, variant: m } = e,
            _ = void 0 === m ? "text" : m
          if ("banner" === _ && p) {
            let e
            ;(d[0] !== h
              ? ((e =
                  "tenant_policy" === h
                    ? (0, i.jsx)(a.A, {
                        id: "businessProfiles.adAccounts.connect.signInFailed.tenantPolicy",
                        defaultMessage:
                          "We couldn\u2019t sign you in. Try again using a method approved by your organization.",
                      })
                    : (0, i.jsx)(a.A, {
                        id: "businessProfiles.adAccounts.connect.signInFailed.session",
                        defaultMessage: "We couldn\u2019t sign you in. Please try again.",
                      })),
                (d[0] = h),
                (d[1] = e))
              : (e = d[1]),
              (t = e))
          } else if (void 0 !== g && g) {
            let e
            ;(d[2] !== h
              ? ((e =
                  "tenant_policy" === h
                    ? (0, i.jsx)(a.A, { ...c.readTenantAuthenticationError })
                    : (0, i.jsx)(a.A, { ...c.readSessionAuthenticationError })),
                (d[2] = h),
                (d[3] = e))
              : (e = d[3]),
              (t = e))
          } else {
            let e
            ;(d[4] !== h
              ? ((e =
                  "tenant_policy" === h
                    ? (0, i.jsx)(a.A, { ...c.tenantAuthenticationError })
                    : (0, i.jsx)(a.A, { ...c.sessionAuthenticationError })),
                (d[4] = h),
                (d[5] = e))
              : (e = d[5]),
              (t = e))
          }
          if ("banner" === _) {
            let e, s
            return (
              d[6] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(o.zOs, {})), (d[6] = e)) : (e = d[6]),
              d[7] !== t
                ? ((s = (0, i.jsx)(l.l, {
                    type: "error",
                    role: "alert",
                    variant: "callout",
                    layout: "verticalIcon",
                    icon: e,
                    content: t,
                  })),
                  (d[7] = t),
                  (d[8] = s))
                : (s = d[8]),
              s
            )
          }
          return (
            d[9] !== t
              ? ((s = (0, i.jsx)("p", { role: "alert", className: "text-sm leading-5 text-danger", children: t })),
                (d[9] = t),
                (d[10] = s))
              : (s = d[10]),
            d[11] !== p
              ? ((r = p
                  ? (0, i.jsx)("p", {
                      role: "alert",
                      className: "text-sm leading-5 text-danger",
                      children: (0, i.jsx)(a.A, { ...c.signInFailed }),
                    })
                  : null),
                (d[11] = p),
                (d[12] = r))
              : (r = d[12]),
            d[13] !== f || d[14] !== s || d[15] !== r
              ? ((u = (0, i.jsxs)("div", { ref: f, className: "flex flex-col gap-3", children: [s, r] })),
                (d[13] = f),
                (d[14] = s),
                (d[15] = r),
                (d[16] = u))
              : (u = d[16]),
            u
          )
        },
      },
    )
  },
  Padx(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("fo2r"),
      r = s("AApV"),
      l = s("Uokk"),
      o = s("DcH0"),
      c = s("SGsN"),
      u = s("OWtl")
    function d(e) {
      return (0, i.jsxs)(
        "div",
        {
          "aria-hidden": !0,
          className: "flex flex-col gap-2",
          children: [
            (0, i.jsx)(o._, { variant: "prominent", className: `h-4 rounded-md ${e}` }),
            (0, i.jsx)(o._, { variant: "prominent", className: "h-11 w-full rounded-xl" }),
          ],
        },
        e,
      )
    }
    s.d(
      t,
      {},
      {
        Y: function () {
          let e,
            t = (0, n.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsxs)("div", {
                  role: "status",
                  "aria-busy": "true",
                  className: "flex w-full flex-col gap-4",
                  children: [
                    (0, i.jsx)("span", {
                      className: "sr-only",
                      children: (0, i.jsx)(l.A, {
                        id: "businessProfiles.adsUpsell.loadingBillingFields",
                        defaultMessage: "Loading billing fields\u2026",
                      }),
                    }),
                    ["w-20", "w-32", "w-24"].map(d),
                  ],
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
        q: function (e) {
          let t,
            s,
            i = (0, n.c)(4),
            { message: l } = e,
            o = (0, a.gh)(u.u),
            d = (0, r.useRef)(void 0)
          return (
            i[0] !== l || i[1] !== o
              ? ((t = () => {
                  d.current !== l &&
                    ((d.current = l),
                    o
                      .get(c.Id)
                      .danger(l, {
                        position: "top-center",
                        errorAnalytics: { toastId: "business-hub-ads-billing-error" },
                      }))
                }),
                (s = [o, l]),
                (i[0] = l),
                (i[1] = o),
                (i[2] = t),
                (i[3] = s))
              : ((t = i[2]), (s = i[3])),
            (0, r.useEffect)(t, s),
            null
          )
        },
      },
    )
  },
  zkS8(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("bVeK")
    s.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            s,
            r,
            l = (0, n.c)(6),
            o = `h-9.5 w-full cursor-interaction appearance-none rounded-lg border border-default bg-surface ps-3 pe-10 text-sm leading-5 tracking-[-0.1px] focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:cursor-not-allowed ${"" === e.value ? "text-tertiary" : "text-default"}`
          return (
            l[0] !== e || l[1] !== o
              ? ((t = (0, i.jsx)("select", { ...e, className: o })), (l[0] = e), (l[1] = o), (l[2] = t))
              : (t = l[2]),
            l[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, i.jsx)(a.Hsq, {
                  "aria-hidden": !0,
                  className: "pointer-events-none absolute end-3 top-1/2 size-5 -translate-y-1/2 text-secondary",
                })),
                (l[3] = s))
              : (s = l[3]),
            l[4] !== t
              ? ((r = (0, i.jsxs)("span", { className: "relative block min-w-0", children: [t, s] })),
                (l[4] = t),
                (l[5] = r))
              : (r = l[5]),
            r
          )
        },
      },
    )
  },
  zHOG(e, t, s) {
    var i = s("ASxG")
    let n = i.Ikc({
      title: i.YjP().min(1),
      body: i.YjP().min(1),
      image_url: i.YjP().nullable(),
      advertiser_logo_url: i.YjP().nullish(),
      preview_only_logo_url: i.YjP().nullish(),
      preview_website_url: i.YjP().nullish(),
      destination_url: i.YjP().nullish(),
      creative_revision: i
        .YjP()
        .regex(/^[a-f0-9]{64}$/)
        .nullish(),
    })
    s.d(
      t,
      {},
      {
        d: n,
        j: function (e) {
          let t = URL.parse(e ?? "")
          return t && ("https:" === t.protocol || t.origin === globalThis.location?.origin) ? t.href : void 0
        },
      },
    )
  },
  u6Nb(e, t, s) {
    var i = s("ASxG")
    i.Ikc({
      entryPoint: i.k5n(["business_hub_insights", "business_hub_promote_agent"]),
      journeyId: i.uRe(),
      attemptId: i.uRe(),
      launchId: i.uRe(),
      submitted: i.zMY().optional(),
      campaignId: i.YjP().optional(),
    })
  },
  VyY1(e, t, s) {
    s("fDDa")
    var i = s("ASxG"),
      n = s("SkmG"),
      a = s("zHOG")
    s("u6Nb")
    let r = i.Ikc({ currency: i.YjP(), spend_amount: i.YjP(), credit_amount: i.YjP() })
    i.Ikc({
      suggested_website_preview: a.d.nullish(),
      can_start_signup: i.zMY().nullish(),
      signup_budget_minimums_micros: i.g1P(i.YjP(), i.g1P(i.YjP(), i.aig().int().positive())).nullish(),
      agent_credits: i.YOg(n.y).optional(),
      us_signup_offer: r.nullish(),
      zero_decimal_currency_codes: i.YOg(i.YjP().regex(/^[A-Z]{3}$/)).nullish(),
      countries: i.YOg(
        i.Ikc({ country_code: i.YjP(), country_label: i.YjP(), allowed_currency_codes: i.YOg(i.YjP()) }),
      ),
    })
    let l = r.extend({
        ad_account_id: i.YjP().min(1),
        qualification_window_end: i.YjP().nullish(),
        qualification_pending_air: i.zMY().nullish(),
      }),
      o = i.Ikc({
        ad_account_id: i.YjP().min(1),
        access_status: i.k5n(["ready", "activating"]),
        applied_promotion: l.nullish(),
        reserved_promotion: l.nullish(),
      }),
      c = i.Ikc({
        prefer_agent_credit: i.zMY().optional(),
        advertiser_name: i.YjP(),
        country: i.YjP(),
        currency: i.YjP(),
        timezone: i.YjP(),
        favicon_file_id: i.YjP().min(1).max(255).optional(),
        creative_revision: i
          .YjP()
          .regex(/^[a-f0-9]{64}$/)
          .optional(),
      })
    ;(i.Ikc({
      token: i.YjP().regex(/^(?:hub2_)?[a-f0-9]{64}$/),
      details: c,
      credit: n.y.optional(),
      account: o.optional(),
    }),
      i.Ikc({ code: i.euz("ads_account_creation_not_started") }))
    class u extends Error {
      response
      constructor(e) {
        ;(super("Business Hub ad setup request failed"), (this.response = e))
      }
    }
    let d = i.Ikc({
        creative_enhancement: i.zMY().optional(),
        ad_account_id: i.YjP().min(1),
        campaign_id: i.YjP().min(1),
        ad_id: i.YjP().min(1),
      }),
      f = i.Ikc({
        onboarding_image_file_id: i.YjP().min(1).max(255).optional(),
        save_id: i.gZm(),
        creative_revision: i.YjP().regex(/^[a-f0-9]{64}$/),
        advertiser_name: i.YjP(),
        headline: i.YjP(),
        description: i.YjP(),
        daily_budget_micros: i.aig().int().positive(),
        currency: i.YjP().regex(/^[A-Z]{3}$/),
        publish: i.zMY(),
        draft: d.optional(),
      }),
      h = i.YjP().regex(/^([A-Z]{2}|ALL_COUNTRIES)$/),
      p = f.extend({
        destination_url: i.YjP(),
        objective: i.ZmZ().optional(),
        business_agent_id: i.ZmZ().optional(),
        creative_enhancement: i.zMY().optional(),
      }),
      g = f.extend({
        claim_agent_credit: n.y.optional(),
        targeting_country: h.optional(),
        objective: i.euz("clicks"),
        business_agent_id: i.YjP().min(1).max(256).optional(),
        destination_url: i.YjP().min(1),
        creative_enhancement: i.zMY().optional(),
        publish: i.euz(!0),
      })
    ;(i.KCZ([p, g]),
      i.Ikc({
        status: i.k5n(["checking_billing", "checking_link", "publishing", "submitted"]),
        ad_account_id: i.YjP(),
        campaign_id: i.YjP().nullish(),
        ad_id: i.YjP().nullish(),
        launch_reference: i.YjP().regex(/^business-hub-ads-launch-[0-9a-f]{64}$/),
      }))
    let m = i.Ikc({
      minimum_daily_budget_micros: i
        .aig()
        .int()
        .positive()
        .nullish()
        .transform((e) => e ?? void 0),
      ad_account_id: i.YjP().min(1),
      billing_setup_status: i.k5n(["complete", "required", "unknown"]),
      setup_eligible: i.zMY(),
      ineligibility_reason: i.YjP().nullish(),
    })
    m.extend({
      agent_credit: n.y.nullish(),
      targeting_country: h,
      advertiser_name: i.YjP().min(1),
      currency: i.YjP().regex(/^[A-Z]{3}$/),
      billing_country_code: i.YjP().min(2),
    })
    let _ = m.extend({
      can_manage_billing: i.euz(!0),
      stripe_processor_entity: i.k5n(["openai_llc", "openai_ie"]),
      stripe_environment: i.k5n(["production", "test"]),
      advertiser_management_type: i.YjP().nullable(),
      invoice_delivery_email: i.YjP().nullable(),
      billing_country_code: i.YjP(),
      country_policies: i.YOg(
        i.Ikc({
          country_code: i.YjP(),
          tax_ids_enabled: i.zMY(),
          max_tax_ids: i.aig().int(),
          tax_id_types: i.YOg(
            i.Ikc({
              type: i.YjP(),
              country: i.YjP(),
              country_label: i.YjP(),
              description: i.YjP(),
              placeholder: i.YjP().nullable(),
              supported: i.zMY(),
            }),
          ),
        }),
      ),
      features: i.Ikc({ save_cards_through_auth_hold: i.zMY() }),
    })
    s.d(
      t,
      {},
      {
        I6: function (e, t) {
          return JSON.stringify([e, "agent-clicks", t])
        },
        KU: function (e, t, s, i) {
          let n = new URL(
              "/manage/campaigns",
              "chatgpt-staging.com" === t || t.endsWith(".chatgpt-staging.com")
                ? "https://ads.openai-staging.com"
                : "https://ads.openai.com",
            ),
            a = /^dev-ephemeral-pr([1-9][0-9]*)\.chatgpt-staging\.com$/.exec(t)
          return (
            a && (n.hostname = `tapestry-dev-ephemeral-pr${a[1]}.gateway.unified-1s.internal.api.openai.org`),
            n.searchParams.set("act", e),
            s && n.searchParams.set("campaignIds", s),
            i && n.searchParams.set("hubLaunch", i),
            n.href
          )
        },
        OD: m,
        OE: async function (e, t, s = {}) {
          let i = await fetch(e, {
            method: null == s.body ? "GET" : "POST",
            headers: {
              ...(null != s.body && { "Content-Type": "application/json" }),
              ...(null != s.accountId && { "OpenAI-Ad-Account": s.accountId }),
            },
            body: null == s.body ? void 0 : JSON.stringify(s.body),
            signal: s.signal,
            redirect: "error",
          })
          if (!i.ok) throw new u(i)
          return t.parse(await i.json())
        },
        Xr: u,
        tk: _,
      },
    )
  },
  hmoe(e, t, s) {
    var i = s("alUj"),
      n = s("niyd")
    s.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            s,
            a,
            r,
            l,
            o,
            c,
            u = (0, n.c)(18),
            { icon: d, title: f, content: h, customCtas: p, trailingAction: g } = e
          return (
            u[0] !== f
              ? ((t = (0, i.jsx)("h3", { className: "font-medium", children: f })), (u[0] = f), (u[1] = t))
              : (t = u[1]),
            u[2] !== h
              ? ((s = (0, i.jsx)("div", { className: "text-secondary", children: h })), (u[2] = h), (u[3] = s))
              : (s = u[3]),
            u[4] !== t || u[5] !== s
              ? ((a = (0, i.jsxs)("div", { className: "flex min-w-0 flex-col gap-0.5", children: [t, s] })),
                (u[4] = t),
                (u[5] = s),
                (u[6] = a))
              : (a = u[6]),
            u[7] !== p || u[8] !== a
              ? ((r = (0, i.jsxs)("div", {
                  className:
                    "flex min-w-0 flex-1 flex-col items-start gap-2 md:flex-row md:items-center md:justify-between md:gap-4",
                  children: [a, p],
                })),
                (u[7] = p),
                (u[8] = a),
                (u[9] = r))
              : (r = u[9]),
            u[10] !== d || u[11] !== r
              ? ((l = (0, i.jsxs)("div", { className: "flex min-w-0 flex-1 gap-3 md:items-center", children: [d, r] })),
                (u[10] = d),
                (u[11] = r),
                (u[12] = l))
              : (l = u[12]),
            u[13] !== g
              ? ((o = (0, i.jsx)("div", { className: "shrink-0 self-center", children: g })), (u[13] = g), (u[14] = o))
              : (o = u[14]),
            u[15] !== l || u[16] !== o
              ? ((c = (0, i.jsxs)("aside", {
                  className:
                    "relative isolate flex w-full items-start gap-4 rounded-3xl border border-default bg-transparent p-4 text-sm leading-5 tracking-[-0.15px] text-default md:min-h-[94px] md:items-center",
                  children: [l, o],
                })),
                (u[15] = l),
                (u[16] = o),
                (u[17] = c))
              : (c = u[17]),
            c
          )
        },
      },
    )
  },
  P5wX(e, t, s) {
    let i = (0, s("H5Qk").YK)({
      deadline: { id: "businessProfiles.claimAgent.deadline", defaultMessage: "Scheduled to publish on {date}." },
      countdown: {
        id: "businessProfiles.claimAgent.launchCountdown",
        defaultMessage: "Your agent goes live automatically {time}",
      },
      guidance: {
        id: "businessProfiles.claimAgent.reviewBeforeLaunch",
        defaultMessage: "Review what customers will see and test your agent in ChatGPT.",
      },
      editWarning: {
        id: "businessProfiles.claimAgent.scheduleEditWarning",
        defaultMessage: "Saving these edits will turn off automatic publishing.",
      },
      cancelLaunch: { id: "businessProfiles.claimAgent.cancelLaunch", defaultMessage: "Cancel launch" },
      private: {
        id: "businessProfiles.claimAgent.keepPrivateSuccess",
        defaultMessage: "Your agent will stay private until you publish it.",
      },
      cancelFailed: {
        id: "businessProfiles.claimAgent.keepPrivateFailed",
        defaultMessage: "We couldn\u2019t cancel automatic publishing. Try again.",
      },
    })
    s.d(
      t,
      {},
      {
        E: function (e, t) {
          return e.formatMessage(i.deadline, {
            date: e.formatDate(t, {
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
              timeZoneName: "short",
            }),
          })
        },
        Y: i,
      },
    )
  },
  Sq3r(e, t, s) {
    var i = s("v2mk")
    let n = ["entity_shown", "profile_open", "website_click"]
    function a(e, t) {
      let s = t.toISOString().slice(0, 10)
      return { start_date: new Date(Date.parse(`${s}T00:00:00Z`) - 864e5 * e).toISOString().slice(0, 10), end_date: s }
    }
    function r(e) {
      return (Date.parse(e.end_date) - Date.parse(e.start_date)) / 864e5
    }
    function l(e) {
      return a(r(e), new Date(e.start_date)).start_date
    }
    function o(e, t) {
      return 0 === e.length || e.some((e) => null == e.values[t]) ? null : e.reduce((e, s) => e + (s.values[t] ?? 0), 0)
    }
    function c(e) {
      return {
        entity_shown: e("entity_shown"),
        profile_open: e("profile_open"),
        website_click: e("website_click"),
        call_click: e("call_click"),
      }
    }
    function u(e, t = 0) {
      return new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate() + t)).toISOString().slice(0, 10)
    }
    s.d(
      t,
      {},
      {
        EH: ["entity_shown", "profile_open", "website_click", "call_click"],
        IC: l,
        Jv: o,
        Mn: n,
        UT: function (e, t, s) {
          if (s)
            return c((s) => {
              let i = o(t.slice(-7), s),
                n = o(t.slice(-14, -7), s)
              if (
                t.length < 14 ||
                null == i ||
                null == n ||
                ("non_local" === e.analytics_scope &&
                  (0 === n || t.slice(-14).some((e) => e.statuses?.[s] !== "complete")))
              )
                return null
              let a = i - n
              return 0 === n ? { delta: a, percentChange: 0 === i ? 0 : null } : { delta: a, percentChange: a / n }
            })
          let i = l(e)
          return c((s) => {
            let n = e.summary.find((e) => e.metric === s)
            if ("non_local" === e.analytics_scope)
              return n?.status !== "complete" ||
                "complete" !== n.previous_status ||
                null == n.event_count ||
                null == n.previous_event_count ||
                0 === n.previous_event_count ||
                null == n.percent_change
                ? null
                : { delta: n.event_count - n.previous_event_count, percentChange: n.percent_change / 100 }
            if (
              null == o(t, s) ||
              null == e.metadata.available_start_date ||
              e.metadata.available_start_date > i ||
              null == e.metadata.available_end_date_exclusive ||
              e.metadata.available_end_date_exclusive < e.end_date ||
              e.metadata.missing_dates.length > 0 ||
              e.metadata.previous_missing_dates.length > 0 ||
              n?.unavailable_reason != null ||
              n?.event_count == null ||
              null == n.previous_event_count
            )
              return null
            let a = n.event_count - n.previous_event_count
            return 0 === n.previous_event_count
              ? { delta: a, percentChange: 0 === n.event_count ? 0 : null }
              : { delta: a, percentChange: a / n.previous_event_count }
          })
        },
        gu: function (e, t) {
          if (null == e || e.length < t) return null
          let s = e.slice(-t)
          if (s.some((e) => null != e.statuses && "complete" !== e.statuses.entity_shown)) return null
          let i = o(s, "entity_shown")
          return null == i ? null : i >= 15
        },
        i2: a,
        iI: "2026-10-12",
        kq: function ([e, t]) {
          return { start_date: u(e), end_date: u(t, 1) }
        },
        oZ: function (e, t = !1) {
          let s = new Map(e.timeseries.map((e) => [e.date, e])),
            a = new Set(e.metadata.missing_dates),
            r = [],
            l = Date.parse(`${e.end_date}T00:00:00Z`)
          for (let t = Date.parse(`${e.start_date}T00:00:00Z`); t < l; t += 864e5) {
            let n = new Date(t).toISOString().slice(0, 10),
              l = "non_local" !== e.analytics_scope && a.has(n) ? void 0 : s.get(n),
              o = c((t) => {
                let s = l?.metrics.find((e) => e.metric === t)
                return "non_local" === e.analytics_scope
                  ? (0, i.E)(s?.status, "complete", "observed")
                    ? (s.event_count ?? null)
                    : null
                  : s?.unavailable_reason == null
                    ? (s?.event_count ?? null)
                    : null
              })
            r.push({
              date: n,
              values: o,
              statuses:
                "non_local" === e.analytics_scope
                  ? c((e) => l?.metrics.find((t) => t.metric === e)?.status ?? "unavailable")
                  : void 0,
            })
          }
          return t || "non_local" === e.analytics_scope
            ? r
            : r.slice(0, r.findLastIndex((e) => n.some((t) => null != e.values[t])) + 1)
        },
        u0: function (e, t) {
          if (null == t || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return null
          let s = Date.parse(`${t}T00:00:00Z`)
          return !Number.isFinite(s) || new Date(s).toISOString().slice(0, 10) !== t || t >= e.end_date
            ? null
            : {
                start_date: new Date(s - (Date.parse(e.end_date) - Date.parse(e.start_date)))
                  .toISOString()
                  .slice(0, 10),
                end_date: t,
              }
        },
        zK: r,
      },
    )
  },
  zWXr(e, t, s) {
    function i(e) {
      if (null == e) return 0 / 0
      let t = Date.parse(`${e}T00:00:00Z`)
      return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === e ? t : 0 / 0
    }
    function n(e) {
      let t = i(e.metadata.effective_start_date),
        s = i(e.metadata.effective_end_date_exclusive),
        n = (i(e.end_date) - i(e.start_date)) / 864e5,
        a = e.metadata.covered_dates
      return !Number.isInteger(n) ||
        n < 1 ||
        n > 90 ||
        s - t != 864e5 * n ||
        s > i(e.end_date) ||
        !a?.length ||
        a.length > n ||
        new Set(a).size !== a.length ||
        !a.every((e) => {
          let n = i(e)
          return t <= n && n < s
        })
        ? null
        : { start: t, last: s - 864e5, covered: a.length, days: n }
    }
    function a(e, t, s, i, n) {
      return { id: e, label: t, mentions: s, share: s / n, change: null == i || 0 === i ? null : (s - i) / i }
    }
    s.d(
      t,
      {},
      {
        C: n,
        b: function (e, t = n(e)) {
          if (null == t) return null
          if ("insufficient_data" === e.status) return []
          let s = e.matched_mention_count
          if ("available" !== e.status || null == s) return null
          if (s < 15) return []
          let i = t.covered === t.days && null != e.previous_matched_mention_count,
            r = e.topics.map((e) =>
              a(
                e.semantic_cluster_id,
                e.semantic_cluster_label,
                e.mention_count,
                i ? e.previous_mention_count : null,
                s,
              ),
            ),
            l = e.other_mention_count,
            o = i ? e.previous_other_mention_count : null
          return (null != l && (l > 0 || (null != o && o > 0)) && r.push(a(null, null, l, o, s)), r)
        },
      },
    )
  },
  JL7F(e, t, s) {
    s.d(t, { BusinessInsightsMetrics: () => N, k: () => O })
    var i = s("alUj"),
      n = s("niyd"),
      a = s("Xxo9"),
      r = s("zRZS"),
      l = s("JyQW"),
      o = s("xvF4")
    let c = (0, o.a)({
        name: "arrow-down-right-md-light-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 4.141235, y: 4.141113, width: 7.052979, height: 7.050293 },
          visualBounds: { x: 4.141235, y: 4.141113, width: 7.052979, height: 7.050293 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 4.141235, y: 4.141113, width: 7.052979, height: 7.050293 },
          center: { x: 7.667725, y: 7.66626 },
          insets: { top: 4.141113, right: 4.805786, bottom: 4.808594, left: 4.141235 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.667725, y: 7.66626 }, foreground: { x: 7.667725, y: 7.66626 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M4.3 4.3c0.2-0.2125 0.5375-0.2125 0.7375 0l5.1 5.1v-3.4c0-0.2875 0.2375-0.525 0.5375-0.525 0.2875 0 0.525 0.2375 0.525 0.525v4.1625c0 0.575-0.4625 1.025-1.025 1.025h-4.175c-0.2875 0-0.525-0.225-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h3.4l-5.1-5.1c-0.2125-0.2-0.2125-0.5375 0-0.7375z" fill="currentColor"/>',
        ],
      }),
      u = (0, o.a)({
        name: "chevron-down-md-regular-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 4.124512, y: 7.458008, width: 11.750732, height: 6.577637 },
          visualBounds: { x: 4.124512, y: 7.458008, width: 11.750732, height: 6.577637 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 4.124512, y: 7.458008, width: 11.750732, height: 6.577637 },
          center: { x: 9.999878, y: 10.746827 },
          insets: { top: 7.458008, right: 4.124756, bottom: 5.964355, left: 4.124512 },
          anchors: {
            frame: { x: 10, y: 10 },
            ink: { x: 9.999878, y: 10.746827 },
            foreground: { x: 9.999878, y: 10.746827 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M14.375 7.71875c0.34375-0.34375 0.90625-0.34375 1.25 0 0.32813 0.34375 0.32813 0.89063 0 1.23438l-4.71875 4.70312c-0.5 0.5-1.3125 0.5-1.8125 0l-4.71875-4.70312c-0.32812-0.34375-0.32812-0.89063 0-1.23438 0.34375-0.34375 0.90625-0.34375 1.25 0l4.375 4.375 4.375-4.375z" fill="currentColor"/>',
        ],
      })
    var d = s("NlFW"),
      f = s("on57"),
      h = s("fo2r"),
      p = s("AApV"),
      g = s("VsZQ"),
      m = s("Uokk"),
      _ = s("H5Qk"),
      b = s("suO1"),
      x = s("ygO2"),
      y = s("MrQ5"),
      v = s("HOLv"),
      w = s("bVeK"),
      A = s("T1PX"),
      j = s("ZEx5"),
      S = s("OMIV"),
      C = s("v2mk"),
      E = s("GTUZ"),
      k = s("Sq3r")
    function N(e) {
      var t, s, o
      let c,
        _,
        w,
        N,
        R,
        D,
        L,
        F,
        U,
        B,
        q,
        H,
        Y = (0, n.c)(45),
        {
          exposure: G,
          customRange: z,
          isEcommerce: W,
          points: $,
          changes: V,
          scope: K,
          summary: Q,
          period: X,
          state: Z,
          selectedMetric: J,
          onMetricChange: ee,
          onRetry: et,
          websiteAccessStatus: es,
        } = e,
        ei = void 0 !== z && z,
        en = (0, g.A)(),
        ea = (0, A.I)(),
        er = (0, p.useId)(),
        el = (0, p.useId)(),
        eo = (0, h._U)(!!(void 0 !== W && W) && S.JW, "800601524")
      Y[0] !== eo ? ((c = (e) => !eo || "profile_open" !== e), (Y[0] = eo), (Y[1] = c)) : (c = Y[1])
      let ec = k.Mn.filter(c),
        [eu, ed] = (0, p.useState)("entity_shown"),
        ef = J ?? eu,
        eh = ec.includes(ef) ? ef : "entity_shown"
      Y[2] !== ee
        ? ((_ = (e) => {
            ;(ed(e), ee?.(e))
          }),
          (Y[2] = ee),
          (Y[3] = _))
        : (_ = Y[3])
      let ep = _,
        eg = "non_local" === K
      Y[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((w = {
            entity_shown: T.mentionsDefinition,
            profile_open: T.profileViewsDefinition,
            website_click: T.websiteClicksDefinition,
          }),
          (Y[4] = w))
        : (w = Y[4])
      let em = w,
        e_ = {
          entity_shown: T.mentionsHelpLabel,
          profile_open: T.profileViewsHelpLabel,
          website_click: T.websiteClicksHelpLabel,
        }
      Y[5] !== Z ? ((N = (0, C.E)(Z, "empty", "insufficient")), (Y[5] = Z), (Y[6] = N)) : (N = Y[6])
      let eb = N
      Y[7] !== eb || Y[8] !== eg || Y[9] !== $ || Y[10] !== Q
        ? ((R = (e) => {
            if (eb) return null
            if (!eg) return null == $ ? null : (0, k.Jv)($, e)
            let t = Q?.find((t) => t.metric === e)
            return (0, C.E)(t?.status, "complete", "observed") ? (t.event_count ?? null) : null
          }),
          (Y[7] = eb),
          (Y[8] = eg),
          (Y[9] = $),
          (Y[10] = Q),
          (Y[11] = R))
        : (R = Y[11])
      let ex = R,
        ey = null != $ && $.length > 0
      Y[12] !== $ || Y[13] !== eh
        ? ((D = $?.findLast((e) => null != e.values[eh])?.date), (Y[12] = $), (Y[13] = eh), (Y[14] = D))
        : (D = Y[14])
      let ev = D
      if ("loading" === Z) {
        let e, t, s, n
        return (
          Y[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)("span", {
                role: "status",
                className: "sr-only",
                children: (0, i.jsx)(m.A, { ...T.loading }),
              })),
              (e = (0, i.jsx)(E.X1, {})),
              (Y[15] = e),
              (Y[16] = t))
            : ((e = Y[15]), (t = Y[16])),
          Y[17] !== es
            ? ((s =
                null != es
                  ? (0, i.jsx)(j.t, { variant: "outlinedLarge", dividers: !1, children: es }, "website-access")
                  : null),
              (Y[17] = es),
              (Y[18] = s))
            : (s = Y[18]),
          Y[19] !== s
            ? ((n = (0, i.jsxs)("section", {
                "aria-busy": "true",
                className: "flex min-w-0 flex-col gap-6",
                children: [t, e, s],
              })),
              (Y[19] = s),
              (Y[20] = n))
            : (n = Y[20]),
          n
        )
      }
      ;(Y[21] !== G || Y[22] !== eo || Y[23] !== $ || Y[24] !== Z || Y[25] !== ex
        ? ((L =
            G &&
            "empty" !== Z &&
            (0, i.jsx)(a.K, {
              exposure: G,
              state: Z,
              period: G.period,
              ...((t = $),
              (s = ex),
              (o = eo),
              t?.length
                ? {
                    startDate: t[0]?.date,
                    endDate: t.at(-1)?.date,
                    mentions: s("entity_shown"),
                    websiteClicks: s("website_click"),
                    profileViews: o ? null : s("profile_open"),
                  }
                : {}),
            })),
          (Y[21] = G),
          (Y[22] = eo),
          (Y[23] = $),
          (Y[24] = Z),
          (Y[25] = ex),
          (Y[26] = L))
        : (L = Y[26]),
        Y[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = (0, i.jsx)(m.A, { id: "businessProfiles.insights.performance", defaultMessage: "Performance" })),
            (Y[27] = F))
          : (F = Y[27]),
        Y[28] !== er
          ? ((U = (0, i.jsx)("h2", { id: er, className: "sr-only", children: F })), (Y[28] = er), (Y[29] = U))
          : (U = Y[29]),
        Y[30] !== eb || Y[31] !== eg || Y[32] !== et || Y[33] !== Z
          ? ((B =
              "ready" === Z || eb || (eg && "partial" === Z)
                ? null
                : (0, i.jsx)(j.t, {
                    variant: "outlinedLarge",
                    dividers: !1,
                    children: (0, i.jsxs)("div", {
                      className: "flex flex-wrap items-center justify-between gap-4 p-6 text-sm",
                      role: "error" === Z ? "alert" : "status",
                      children: [
                        (0, i.jsx)("div", {
                          className: "flex items-center gap-2",
                          children: (0, i.jsx)(m.A, { ...T[Z] }),
                        }),
                        null != et && ["error", "partial", "unavailable", "unsupported"].includes(Z)
                          ? (0, i.jsx)(x.$, {
                              size: "dialogAction",
                              color: "secondary",
                              onClick: et,
                              children: (0, i.jsx)(m.A, {
                                id: "businessProfiles.insights.retry",
                                defaultMessage: "Try again",
                              }),
                            })
                          : null,
                      ],
                    }),
                  })),
            (Y[30] = eb),
            (Y[31] = eg),
            (Y[32] = et),
            (Y[33] = Z),
            (Y[34] = B))
          : (B = Y[34]))
      let ew = ey
          ? (0, i.jsx)(j.t, {
              variant: "outlinedLarge",
              dividers: !1,
              children: (0, i.jsx)("div", {
                className: "grid auto-cols-fr grid-flow-col divide-x divide-border",
                children: ec.map((e) => {
                  let t = `${er}-${e}`,
                    s = eb ? null : V?.[e],
                    n = ei && eg && !eb ? Q?.find((t) => t.metric === e) : void 0,
                    a =
                      n?.status === "observed" &&
                      null != n.covered_days &&
                      null != n.total_days &&
                      n.covered_days < n.total_days,
                    r = null != s ? `${t}-change` : void 0
                  return (
                    a && (r = `${t}-coverage`),
                    (0, i.jsxs)(
                      "div",
                      {
                        className: "relative flex min-w-0",
                        children: [
                          (0, i.jsx)(x.$, {
                            className: "absolute inset-0 h-full w-full rounded-none",
                            color: "ghost",
                            size: "inline",
                            focusRing: "inset",
                            allowShrink: !0,
                            "aria-labelledby": `${t}-label ${t}-value`,
                            "aria-describedby": r,
                            "aria-pressed": eh === e,
                            "aria-controls": el,
                            onClick: () => ep(e),
                          }),
                          (0, i.jsxs)("div", {
                            className:
                              "pointer-events-none relative flex w-full min-w-0 flex-col items-start gap-1.5 px-3 py-4 text-start @[32rem]/performance:px-6 @[32rem]/performance:py-5",
                            children: [
                              (0, i.jsxs)("div", {
                                className:
                                  "flex min-h-12 max-w-full items-center gap-1 text-secondary @[32rem]/performance:min-h-5",
                                children: [
                                  (0, i.jsx)("span", {
                                    id: `${t}-label`,
                                    className:
                                      "min-w-0 text-[12px]/4 tracking-[-0.15px] wrap-anywhere select-none @[32rem]/performance:text-[14px]/5",
                                    children: (0, i.jsx)(m.A, { ...T[e] }),
                                  }),
                                  (0, i.jsx)(l.m, {
                                    preventDismissOnFastClick: !0,
                                    contentClassName: "text-start text-[13px] font-medium tracking-[-0.08px] text-wrap",
                                    content: (0, i.jsx)(m.A, { ...em[e] }),
                                    children: (0, i.jsx)(x.$, {
                                      className: "pointer-events-auto shrink-0",
                                      type: "button",
                                      color: "ghostTertiary",
                                      size: "inline",
                                      "aria-label": en.formatMessage(e_[e]),
                                      children: (0, i.jsx)(v.I, {
                                        asset: d.q,
                                        className: "shrink-0 text-(--app-color-icon-tertiary)",
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              (0, i.jsx)("span", {
                                id: `${t}-value`,
                                className:
                                  "max-w-full text-[20px]/[26px] font-semibold wrap-anywhere tabular-nums @[32rem]/performance:text-[24px]/7",
                                children: (0, i.jsx)(M, { value: ex(e) }),
                              }),
                              a &&
                                (0, i.jsx)("span", {
                                  id: `${t}-coverage`,
                                  className: "text-xs text-secondary",
                                  children: (0, i.jsx)(m.A, {
                                    id: "businessProfiles.insights.partialMetricCoverage",
                                    defaultMessage: "Data for {covered} of {total} days",
                                    values: { covered: n.covered_days, total: n.total_days },
                                  }),
                                }),
                              null != s &&
                                (0, i.jsx)("span", {
                                  id: `${t}-change`,
                                  className: "text-[14px]/5",
                                  children: (0, i.jsx)(I, { value: s, period: X, compact: !0 }),
                                }),
                            ],
                          }),
                        ],
                      },
                      e,
                    )
                  )
                }),
              }),
            })
          : null,
        eA = ey
          ? (0, i.jsx)(i.Fragment, {
              children: (0, i.jsx)(j.t, {
                variant: "outlinedLarge",
                dividers: !1,
                children: (0, i.jsxs)("div", {
                  className: "flex flex-col p-6",
                  children: [
                    (0, i.jsxs)("div", {
                      className: "flex items-start justify-between gap-4",
                      children: [
                        (0, i.jsxs)("div", {
                          className: "flex min-w-0 flex-col select-none",
                          children: [
                            (0, i.jsx)("h3", {
                              className: "text-[20px]/[26px] font-medium @[32rem]/performance:text-card-title",
                              children: (0, i.jsx)(y.Ab, {
                                contentWidth: "panel",
                                triggerButton: (0, i.jsxs)(x.$, {
                                  className: "-my-1 -ms-2.5 min-h-[34px] px-2.5 @[32rem]/performance:min-h-9",
                                  color: "ghostActive",
                                  size: "inline",
                                  children: [
                                    (0, i.jsx)(m.A, { ...T[eh] }),
                                    (0, i.jsx)(v.I, { asset: u, className: "shrink-0 text-tertiary" }),
                                  ],
                                }),
                                children: (0, i.jsx)(y.ms.RadioGroup, {
                                  value: eh,
                                  children: ec.map((e) =>
                                    (0, i.jsx)(
                                      y.ms.RadioItem,
                                      { value: e, onSelect: () => ep(e), children: (0, i.jsx)(m.A, { ...T[e] }) },
                                      e,
                                    ),
                                  ),
                                }),
                              }),
                            }),
                            eb &&
                              (0, i.jsx)("p", {
                                className: "text-sm text-secondary",
                                children: (0, i.jsx)(M, { value: null }),
                              }),
                            !eb &&
                              eg &&
                              null != ev &&
                              (0, i.jsx)("p", {
                                className: "text-sm text-secondary",
                                children: (0, i.jsx)(m.A, {
                                  id: "businessProfiles.insights.dataThrough",
                                  defaultMessage: "Data through {date} (UTC)",
                                  values: {
                                    date: en.formatDate(`${ev}T00:00:00Z`, {
                                      month: "short",
                                      day: "numeric",
                                      timeZone: "UTC",
                                    }),
                                  },
                                }),
                              }),
                            eb || V?.[eh] == null
                              ? null
                              : (0, i.jsx)("p", {
                                  className: "text-[14px]/5 text-secondary",
                                  children: (0, i.jsx)(I, { value: V[eh], period: X, customRange: ei }),
                                }),
                          ],
                        }),
                        (0, i.jsx)("span", {
                          className:
                            "min-w-0 text-end text-[20px]/[26px] font-medium wrap-anywhere tabular-nums select-text @[32rem]/performance:text-card-title",
                          children: (0, i.jsx)(M, { value: ex(eh) }),
                        }),
                      ],
                    }),
                    (0, i.jsxs)("figure", {
                      id: el,
                      children: [
                        (0, i.jsxs)("figcaption", {
                          className: "sr-only",
                          children: [
                            eo &&
                              (0, i.jsx)(m.A, {
                                id: "businessProfiles.insights.ecommerceChartDescription",
                                defaultMessage:
                                  "Daily mentions and website clicks in UTC. Unknown counts appear as gaps.",
                              }),
                            !eo &&
                              eg &&
                              (0, i.jsx)(m.A, {
                                id: "businessProfiles.insights.nonlocalChartDescription",
                                defaultMessage:
                                  "Daily mentions and website clicks in UTC. Unknown counts appear as gaps. Profile views are unsupported",
                              }),
                            !eo &&
                              !eg &&
                              (0, i.jsx)(m.A, {
                                id: "businessProfiles.insights.dailyChartDescription",
                                defaultMessage:
                                  "Daily recorded events in UTC. Profile views count opens of this profile in ChatGPT. Website clicks count clicks on the business website link. Missing days appear as gaps.",
                              }),
                          ],
                        }),
                        (0, i.jsxs)("div", {
                          className:
                            "relative h-[271px] w-full [&_.recharts-surface_g[tabindex='-1']:focus:not(:focus-visible)]:outline-none [&_.recharts-surface:focus:not(:focus-visible)]:outline-none",
                          children: [
                            (0, i.jsx)(r.v, {
                              points: $,
                              values: $.map((e) => e.values[eh] ?? null),
                              dataKey: `values.${eh}`,
                              label: en.formatMessage(T[eh]),
                              empty: eb,
                              revealClass: (0, f.A)(!ea && "reveal-vbrybL"),
                              tooltip: (0, i.jsxs)(i.Fragment, {
                                children: [
                                  (0, i.jsx)(r.y, {
                                    points: $,
                                    renderContent: (e, t) => (0, i.jsx)(P, { date: t, point: e, metric: eh }),
                                  }),
                                  (eg || ei) &&
                                    $.map((e, t) => {
                                      let s = e.values[eh]
                                      return null == s || $[t - 1]?.values[eh] != null || $[t + 1]?.values[eh] != null
                                        ? null
                                        : (0, i.jsx)(
                                            b.r,
                                            {
                                              x: e.date,
                                              y: s,
                                              r: 4,
                                              fill: "var(--chatgpt-blue-400)",
                                              stroke: "var(--color-surface)",
                                              strokeWidth: 2,
                                            },
                                            e.date,
                                          )
                                    }),
                                ],
                              }),
                            }),
                            eb &&
                              (0, i.jsx)("div", {
                                className: "pointer-events-none absolute inset-0 flex items-center justify-center",
                                children:
                                  "insufficient" === Z
                                    ? (0, i.jsx)("p", {
                                        className: "max-w-md px-4 text-center text-sm @[32rem]/performance:px-6",
                                        role: "status",
                                        children: (0, i.jsx)(m.A, {
                                          id: "businessProfiles.insights.insufficientMentions.description",
                                          defaultMessage:
                                            "See how often your business comes up in ChatGPT. Once there are enough mentions, you\u2019ll see trends here.",
                                        }),
                                      })
                                    : (0, i.jsx)(O, {}),
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            })
          : null
      return (
        Y[35] !== es
          ? ((q =
              null != es
                ? (0, i.jsx)(j.t, { variant: "outlinedLarge", dividers: !1, children: es }, "website-access")
                : null),
            (Y[35] = es),
            (Y[36] = q))
          : (q = Y[36]),
        Y[37] !== L || Y[38] !== U || Y[39] !== B || Y[40] !== ew || Y[41] !== eA || Y[42] !== q || Y[43] !== er
          ? ((H = (0, i.jsxs)("section", {
              "aria-labelledby": er,
              className: "@container/performance flex min-w-0 flex-col gap-6",
              children: [L, U, B, ew, eA, q],
            })),
            (Y[37] = L),
            (Y[38] = U),
            (Y[39] = B),
            (Y[40] = ew),
            (Y[41] = eA),
            (Y[42] = q),
            (Y[43] = er),
            (Y[44] = H))
          : (H = Y[44]),
        H
      )
    }
    function I(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        u,
        d,
        h,
        p,
        _,
        b,
        x = (0, n.c)(42),
        { value: y, period: A, compact: j, customRange: S } = e,
        C = void 0 !== S && S,
        E = (0, g.A)()
      x[0] !== E || x[1] !== y.delta
        ? ((t = E.formatNumber(y.delta)), (x[0] = E), (x[1] = y.delta), (x[2] = t))
        : (t = x[2])
      let k = t
      x[3] !== E || x[4] !== y.percentChange
        ? ((s = E.formatNumber(Math.abs(y.percentChange ?? 0), { style: "percent", maximumFractionDigits: 2 })),
          (x[3] = E),
          (x[4] = y.percentChange),
          (x[5] = s))
        : (s = x[5])
      let N = s,
        I = "unchanged"
      ;(y.delta > 0 ? (I = "increase") : y.delta < 0 && (I = "decrease"),
        x[6] !== N || x[7] !== y.percentChange
          ? ((a =
              null == y.percentChange
                ? (0, i.jsx)(m.A, { id: "businessProfiles.insights.newMetricActivity", defaultMessage: "New" })
                : N),
            (x[6] = N),
            (x[7] = y.percentChange),
            (x[8] = a))
          : (a = x[8]))
      let P = a
      ;(x[9] !== y.delta
        ? ((o = (0, f.A)({ "text-green": y.delta > 0, "text-orange": y.delta < 0, "text-secondary": 0 === y.delta })),
          (r = "trend"),
          (l = (0, f.A)("inline-flex items-center align-top font-medium", o)),
          (x[9] = y.delta),
          (x[10] = r),
          (x[11] = l),
          (x[12] = o))
        : ((r = x[10]), (l = x[11]), (o = x[12])),
        x[13] !== y.delta
          ? ((u = y.delta > 0 ? (0, i.jsx)(w.$XR, {}) : null), (x[13] = y.delta), (x[14] = u))
          : (u = x[14]),
        x[15] !== y.delta
          ? ((d = y.delta < 0 ? (0, i.jsx)(v.I, { asset: c }) : null), (x[15] = y.delta), (x[16] = d))
          : (d = x[16]),
        x[17] !== r || x[18] !== l || x[19] !== u || x[20] !== d || x[21] !== P
          ? ((h = (0, i.jsxs)("span", { className: l, children: [u, d, P] }, r)),
            (x[17] = r),
            (x[18] = l),
            (x[19] = u),
            (x[20] = d),
            (x[21] = P),
            (x[22] = h))
          : (h = x[22]))
      let M = h,
        T = M
      if (!(void 0 !== j && j)) {
        let e, t
        x[23] !== o
          ? ((e = (e) => (0, i.jsx)("span", { className: o, children: e }, "change")), (x[23] = o), (x[24] = e))
          : (e = x[24])
        let s = e
        ;(x[25] !== k || x[26] !== C || x[27] !== A || x[28] !== s || x[29] !== M
          ? ((t = C
              ? (0, i.jsx)(m.A, {
                  id: "businessProfiles.insights.customChartPeriodChange",
                  defaultMessage: "<change>{count} ({trend})</change>",
                  values: { count: k, trend: M, change: s },
                })
              : (0, i.jsx)(m.A, {
                  id: "businessProfiles.insights.chartPeriodChange",
                  defaultMessage: "<change>{count} ({trend})</change> \xb7 Last {days} days",
                  values: { count: k, trend: M, days: A, change: s },
                })),
            (x[25] = k),
            (x[26] = C),
            (x[27] = A),
            (x[28] = s),
            (x[29] = M),
            (x[30] = t))
          : (t = x[30]),
          (T = t))
      }
      return (
        x[31] !== I || x[32] !== N || x[33] !== A || x[34] !== y.delta || x[35] !== y.percentChange
          ? ((p = (0, i.jsx)("span", {
              className: "sr-only",
              children:
                null == y.percentChange
                  ? (0, i.jsx)(m.A, {
                      id: "businessProfiles.insights.newActivityComparisonAnnouncement",
                      defaultMessage:
                        "Increased by {count, number} from zero vs. previous {days, plural, one {# day} other {# days}}",
                      values: { count: y.delta, days: A },
                    })
                  : (0, i.jsx)(m.A, {
                      id: "businessProfiles.insights.metricComparisonAnnouncement",
                      defaultMessage:
                        "{direction, select, increase {Increased by {count, number} ({percent})} decrease {Decreased by {count, number} ({percent})} other {No change}} vs. previous {days, plural, one {# day} other {# days}}",
                      values: { direction: I, count: Math.abs(y.delta), percent: N, days: A },
                    }),
            })),
            (x[31] = I),
            (x[32] = N),
            (x[33] = A),
            (x[34] = y.delta),
            (x[35] = y.percentChange),
            (x[36] = p))
          : (p = x[36]),
        x[37] !== T
          ? ((_ = (0, i.jsx)("span", { "aria-hidden": "true", children: T })), (x[37] = T), (x[38] = _))
          : (_ = x[38]),
        x[39] !== p || x[40] !== _
          ? ((b = (0, i.jsxs)(i.Fragment, { children: [p, _] })), (x[39] = p), (x[40] = _), (x[41] = b))
          : (b = x[41]),
        b
      )
    }
    function P(e) {
      let t,
        s = (0, n.c)(4),
        { date: a, point: r, metric: l } = e
      return (
        s[0] !== a || s[1] !== l || s[2] !== r.values
          ? ((t = (0, i.jsx)(i.Fragment, {
              children:
                null == r.values[l]
                  ? (0, i.jsx)(m.A, {
                      id: "businessProfiles.insights.unavailableTooltip",
                      defaultMessage: "{date} \xb7 Unavailable",
                      values: { date: a },
                    })
                  : (0, i.jsx)(m.A, {
                      ...{
                        entity_shown: T.mentionsTooltip,
                        profile_open: T.profileViewsTooltip,
                        website_click: T.websiteClicksTooltip,
                      }[l],
                      values: { date: a, count: r.values[l] },
                    }),
            })),
            (s[0] = a),
            (s[1] = l),
            (s[2] = r.values),
            (s[3] = t))
          : (t = s[3]),
        t
      )
    }
    function M(e) {
      let t,
        s = (0, n.c)(2),
        { value: a } = e
      return (
        s[0] !== a
          ? ((t =
              null == a
                ? (0, i.jsxs)("span", {
                    children: [
                      (0, i.jsx)("span", {
                        "aria-hidden": "true",
                        children: (0, i.jsx)(m.A, {
                          id: "businessProfiles.insights.unavailableDash",
                          defaultMessage: "\u2014",
                        }),
                      }),
                      (0, i.jsx)("span", {
                        className: "sr-only",
                        children: (0, i.jsx)(m.A, { ...T.unavailableValue }),
                      }),
                    ],
                  })
                : (0, i.jsx)(_.Gr, { value: a })),
            (s[0] = a),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    let T = (0, _.YK)({
      mentionsDefinition: {
        id: "businessProfiles.insights.metricHelp.mentions.description",
        defaultMessage: "Number of times your business appeared in ChatGPT responses, including citations.",
      },
      profileViewsDefinition: {
        id: "businessProfiles.insights.metricHelp.profileViews.description",
        defaultMessage: "Number of times people opened your business profile in ChatGPT.",
      },
      websiteClicksDefinition: {
        id: "businessProfiles.insights.metricHelp.websiteClicks.description",
        defaultMessage:
          "Number of recorded clicks on links to your website in ChatGPT. Clicks don\u2019t confirm website visits or conversions.",
      },
      mentionsHelpLabel: {
        id: "businessProfiles.insights.metricHelp.mentions.label",
        defaultMessage: "About mentions",
      },
      profileViewsHelpLabel: {
        id: "businessProfiles.insights.metricHelp.profileViews.label",
        defaultMessage: "About profile views",
      },
      websiteClicksHelpLabel: {
        id: "businessProfiles.insights.metricHelp.websiteClicks.label",
        defaultMessage: "About website clicks",
      },
      entity_shown: { id: "businessProfiles.insights.mentions", defaultMessage: "Mentions" },
      mentionsTooltip: {
        id: "businessProfiles.insights.mentionsTooltip",
        defaultMessage: "{date} \xb7 {count, plural, one {# mention} other {# mentions}}",
      },
      profile_open: { id: "businessProfiles.insights.profileViews", defaultMessage: "Profile views" },
      website_click: { id: "businessProfiles.insights.websiteClicks", defaultMessage: "Website clicks" },
      profileViewsTooltip: {
        id: "businessProfiles.insights.profileViewsTooltip",
        defaultMessage: "{date} \xb7 {count, plural, one {# profile view} other {# profile views}}",
      },
      websiteClicksTooltip: {
        id: "businessProfiles.insights.websiteClicksTooltip",
        defaultMessage: "{date} \xb7 {count, plural, one {# website click} other {# website clicks}}",
      },
      loading: { id: "businessProfiles.insights.loading", defaultMessage: "Loading insights\u2026" },
      partial: {
        id: "businessProfiles.insights.partial",
        defaultMessage:
          "Some data is still unavailable. Incomplete totals are hidden, and missing days appear as gaps.",
      },
      unavailable: {
        id: "businessProfiles.insights.unavailable",
        defaultMessage: "Data isn\u2019t available for these dates yet",
      },
      unsupported: {
        id: "businessProfiles.insights.unsupported",
        defaultMessage: "Insights aren\u2019t available for this business yet",
      },
      forbidden: {
        id: "businessProfiles.insights.forbidden",
        defaultMessage: "Insights aren\u2019t available to this account",
      },
      error: { id: "businessProfiles.insights.error", defaultMessage: "Couldn\u2019t load insights" },
      unavailableValue: { id: "businessProfiles.insights.unavailableValue", defaultMessage: "Unavailable" },
    })
    function O() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)("p", {
              className: "max-w-[25rem] px-4 text-center text-sm",
              role: "status",
              children: (0, i.jsx)(m.A, {
                id: "businessProfiles.pendingOverview.emptyInsights",
                defaultMessage:
                  "No data is available for this timeframe. Try a different timeframe or check back later.",
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
  },
  mVBX(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      a = s("Uokk"),
      r = s("hmoe"),
      l = s("ul3u")
    s.d(
      t,
      {},
      {
        m: function () {
          let e,
            t = (0, n.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(r.W, {
                  icon: (0, i.jsx)("img", {
                    src: l,
                    alt: "",
                    width: 28,
                    height: 28,
                    className: "shrink-0 self-center",
                  }),
                  title: (0, i.jsx)(a.A, {
                    id: "businessProfiles.statusBanner.approvedPrivateTitle",
                    defaultMessage: "Your verification is still under review",
                  }),
                  content: (0, i.jsx)(a.A, {
                    id: "businessProfiles.statusBanner.privateReviewDescription",
                    defaultMessage:
                      "Your business isn\u2019t visible to customers yet. We\u2019ll let you know when the review is complete.",
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
  msRV(e, t, s) {
    var i = s("zoXj"),
      n = s("meUz"),
      a = s("ASxG"),
      r = s("Kwur"),
      l = s("v2mk"),
      o = s("eShZ"),
      c = s("W7Gu")
    let u = a.YjP().min(1).max(256).regex(/^\S+$/u),
      d = "/chat/frontend/v1/business-profiles/{business_profile_id}/feed-shares",
      f = a.Ikc({
        has_linked_account: a.zMY().optional(),
        feeds: a.YOg(
          a.Ikc({
            feed_id: a.YjP().min(1),
            display_name: a.YjP().nullish(),
            ad_account_id: a.YjP().min(1),
            ad_account_name: a.YjP().nullish(),
            business_profile_id: a.YjP().min(1),
            connection_revision: u,
            source_revision: u,
            share_revision: u.nullish(),
            already_shared: a.zMY(),
            eligible: a.zMY(),
            destination_ready: a.zMY().nullish(),
            supported_countries: a.YOg(a.YjP()).nullish(),
            supported_currencies: a.YOg(a.YjP()).nullish(),
          }),
        ),
      }),
      h = a.Ikc({
        results: a.YOg(a.Ikc({ feed_id: a.YjP().min(1), status: a.k5n(["shared", "removed", "unavailable"]) })),
      })
    class p extends Error {
      confirmedFeedIds
      constructor(e, t) {
        ;(super("Feed sharing was not fully confirmed.", { cause: e }), (this.confirmedFeedIds = t))
      }
    }
    function g(e) {
      return (
        e instanceof o.FetchError &&
        ("network" === e.errorKind || (0, l.E)(e.status, 408, 429) || (e.status >= 500 && e.status < 600))
      )
    }
    function m({ accountId: e, profileId: t, userId: s }) {
      return {
        additionalHeaders: { "ChatGPT-Account-ID": e, [n.zBc]: e, "x-openai-use-sheep": "1" },
        parameters: { path: { business_profile_id: t } },
        expectedIdentity: { accountId: e, userId: s },
        expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429, 503],
        retry: !1,
      }
    }
    s.d(
      t,
      {},
      {
        IB: async function (e, t) {
          let s = t.feed_ids,
            i = new Set(s),
            n = t.expected_source_revisions ?? {}
          if (
            !(0, l.E)(t.action, "share", "remove") ||
            0 === t.ad_account_id.length ||
            !u.safeParse(t.expected_connection_revision).success ||
            0 === s.length ||
            s.some((e) => 0 === e.length) ||
            i.size !== s.length ||
            ("remove" === t.action &&
              (1 !== s.length ||
                null != t.expected_source_revisions ||
                !u.safeParse(t.expected_share_revision).success))
          )
            throw Error("Refresh the feed-sharing connection before making changes.")
          if (
            "share" === t.action &&
            (null != t.expected_share_revision ||
              Object.keys(n).length !== s.length ||
              s.some((e) => !Object.hasOwn(n, e) || !u.safeParse(n[e]).success))
          )
            throw Error("Review the selected feeds before sharing.")
          let a = "share" === t.action ? "shared" : "removed",
            o = []
          try {
            for (let i = 0; i < s.length; i += 100) {
              let l = s.slice(i, i + 100),
                c = new Set(l),
                { results: u } = h.parse(
                  await r.Request.safeRequest("post", d, {
                    ...m(e),
                    requestBody:
                      "share" === t.action
                        ? {
                            ...t,
                            feed_ids: l,
                            expected_source_revisions: Object.fromEntries(Object.entries(n).filter(([e]) => c.has(e))),
                          }
                        : t,
                  }),
                )
              if (
                u.length !== l.length ||
                u.some(({ feed_id: e, status: t }) => !c.delete(e) || (t !== a && "unavailable" !== t))
              )
                throw Error("Invalid feed-sharing acknowledgement.")
              for (let { feed_id: e, status: t } of u) t === a && o.push(e)
            }
          } catch (e) {
            throw new p(e, o)
          }
          return { confirmedFeedIds: o, unavailableCount: s.length - o.length }
        },
        Lv: p,
        Zr: g,
        uS: function (e, t, s) {
          if (null == e) return e
          let i = new Set(s)
          return {
            ...e,
            has_linked_account: e.has_linked_account ?? e.feeds.length > 0,
            feeds: e.feeds.flatMap((e) =>
              e.ad_account_id === t.ad_account_id &&
              e.connection_revision === t.expected_connection_revision &&
              i.has(e.feed_id)
                ? "remove" === t.action
                  ? e.share_revision === t.expected_share_revision
                    ? []
                    : [e]
                  : e.already_shared || e.source_revision !== t.expected_source_revisions?.[e.feed_id]
                    ? [e]
                    : [{ ...e, already_shared: !0, share_revision: null, destination_ready: null }]
                : [e],
            ),
          }
        },
        zl: function (e) {
          let { accountId: t, profileId: s, userId: n } = e
          return (0, i.j)({
            queryKey: ["business-profiles", t, s, "feed-shares", n],
            queryFn: async ({ client: t, queryKey: i, signal: n }) => {
              try {
                let t = f.parse(await r.Request.safeRequest("get", d, { ...m(e), cache: "no-store", signal: n }))
                if ((n.throwIfAborted(), !1 === t.has_linked_account && t.feeds.length > 0))
                  throw Error("Feed sharing returned inconsistent results")
                let i = new Map()
                for (let e of t.feeds) {
                  let t = i.get(e.ad_account_id)
                  if (e.business_profile_id !== s || (null != t && t !== e.connection_revision))
                    throw Error("Feed sharing returned inconsistent results")
                  i.set(e.ad_account_id, e.connection_revision)
                }
                return t
              } catch (e) {
                throw (
                  n.throwIfAborted(),
                  g(e) ||
                    t
                      .getQueryCache()
                      .find({ queryKey: i, exact: !0 })
                      ?.setState({ data: void 0, dataUpdatedAt: 0 }),
                  e
                )
              }
            },
            ...c.I,
            refetchOnMount: "always",
            staleTime: 0,
            gcTime: 0,
            retry: !1,
          })
        },
      },
    )
  },
  LEwB(e, t, s) {
    s.d(t, { K: () => v, H: () => y })
    var i = s("alUj"),
      n = s("niyd")
    let a = (0, s("xvF4").a)({
      name: "arrow-up-right-md-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 4.964355, y: 5.791504, width: 9.251221, height: 9.246582 },
        visualBounds: { x: 4.964355, y: 5.791504, width: 9.251221, height: 9.246582 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.964355, y: 5.791504, width: 9.251221, height: 9.246582 },
        center: { x: 9.589966, y: 10.414795 },
        insets: { top: 5.791504, right: 5.784424, bottom: 4.961914, left: 4.964355 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.589966, y: 10.414795 },
          foreground: { x: 9.589966, y: 10.414795 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.34375 5.79688c0.03125 0 0.0625 0.01562 0.09375 0.01562 0.1875 0.03125 0.35938 0.10938 0.5 0.25 0.125 0.125 0.20313 0.26563 0.23438 0.42188 0.01562 0.0625 0.03125 0.125 0.03125 0.1875l0.01562 0.09375v5.79687c0 0.48438-0.39062 0.875-0.875 0.875-0.48437 0-0.875-0.39062-0.875-0.875v-3.78125l-6.01562 6c-0.34375 0.34375-0.89063 0.34375-1.23438 0-0.34375-0.34375-0.34375-0.89062 0-1.23437l6-6h-3.76562c-0.48438 0-0.875-0.39063-0.875-0.875 0-0.48438 0.39062-0.875 0.875-0.875l5.78125 0 0.10937 0z" fill="currentColor"/>',
      ],
    })
    var r = s("AApV"),
      l = s("H5Qk"),
      o = s("Uokk"),
      c = s("ny3N"),
      u = s("h6fL"),
      d = s("Kwur"),
      f = s("fUne"),
      h = s("HOLv"),
      p = s("eShZ"),
      g = s("ty20"),
      m = s("AE0M"),
      _ = s.p + "assets/404893f8eae1.svg"
    let b = "/chat/frontend/v1/business-profiles/cloudflare",
      x = (0, l.YK)({
        error: {
          id: "businessProfiles.cloudflare.retry",
          defaultMessage: "Cloudflare setup didn\u2019t finish. Try again or add the TXT record manually.",
        },
        checkAccount: {
          id: "businessProfiles.cloudflare.checkAccount",
          defaultMessage:
            "This domain uses Cloudflare DNS. Sign in to the Cloudflare account that manages it and grant access to the domain.",
        },
        manualDns: {
          id: "businessProfiles.cloudflare.manualDns",
          defaultMessage:
            "Go back and choose \u201CAdd a DNS record\u201D, then add the TXT record at your primary DNS provider.",
        },
        zoneUnknown: {
          id: "businessProfiles.cloudflare.zoneUnknown",
          defaultMessage:
            "Cloudflare couldn\u2019t find this domain. Check which account manages its DNS, or go back and choose \u201CAdd a DNS record\u201D.",
        },
      })
    function y() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "businessProfiles.website.providers.verify",
              defaultMessage: "Verify website",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function v(e) {
      let t,
        s,
        a,
        r,
        l,
        c,
        d,
        h,
        p,
        g,
        _ = (0, n.c)(30),
        {
          resolveTarget: b,
          disabled: x,
          actions: y,
          feedback: v,
          headingRef: A,
          scopeKey: j,
          currentChallengeId: S,
          dialogTitle: C,
        } = e,
        E = void 0 !== C && C,
        { accountId: k, userId: N } = (0, u.As)(),
        I = E ? "h1" : "h2"
      ;(_[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, i.jsx)(o.A, {
            id: "businessProfiles.website.providers.title",
            defaultMessage: "Connect with domain provider",
          })),
          (_[0] = t))
        : (t = _[0]),
        _[1] !== I || _[2] !== A
          ? ((s = (0, i.jsx)(I, {
              ref: A,
              tabIndex: -1,
              className: "text-heading-lg font-normal outline-none lg:text-heading-app",
              children: t,
            })),
            (_[1] = I),
            (_[2] = A),
            (_[3] = s))
          : (s = _[3]))
      let P = s
      return (
        _[4] !== E || _[5] !== P
          ? ((a = E ? (0, i.jsx)(f.L3, { asChild: !0, children: P }) : P), (_[4] = E), (_[5] = P), (_[6] = a))
          : (a = _[6]),
        _[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsxs)("ol", {
              className: "list-outside list-decimal space-y-2 ps-5 text-sm leading-5 text-secondary",
              children: [
                (0, i.jsx)("li", {
                  children: (0, i.jsx)(o.A, {
                    id: "businessProfiles.website.providers.approve",
                    defaultMessage: "Sign in to your domain provider to approve website verification.",
                  }),
                }),
                (0, i.jsx)("li", {
                  children: (0, i.jsx)(o.A, {
                    id: "businessProfiles.website.providers.confirm",
                    defaultMessage: "Select Verify website to confirm approval worked.",
                  }),
                }),
              ],
            })),
            (_[7] = r))
          : (r = _[7]),
        _[8] !== k || _[9] !== j || _[10] !== N
          ? ((l = JSON.stringify([j, k, N])), (_[8] = k), (_[9] = j), (_[10] = N), (_[11] = l))
          : (l = _[11]),
        _[12] !== k || _[13] !== N
          ? ((c = k && N ? { accountId: k, userId: N } : void 0), (_[12] = k), (_[13] = N), (_[14] = c))
          : (c = _[14]),
        _[15] !== x ? ((d = x || !(0, m.w)()), (_[15] = x), (_[16] = d)) : (d = _[16]),
        _[17] !== S || _[18] !== b || _[19] !== l || _[20] !== c || _[21] !== d
          ? ((h = (0, i.jsx)(w, { currentChallengeId: S, identity: c, disabled: d, resolveTarget: b }, l)),
            (_[17] = S),
            (_[18] = b),
            (_[19] = l),
            (_[20] = c),
            (_[21] = d),
            (_[22] = h))
          : (h = _[22]),
        _[23] !== y
          ? ((p = (0, i.jsx)("div", { className: "flex flex-wrap items-center gap-2", children: y })),
            (_[23] = y),
            (_[24] = p))
          : (p = _[24]),
        _[25] !== v || _[26] !== p || _[27] !== a || _[28] !== h
          ? ((g = (0, i.jsxs)("div", {
              className: "mx-auto flex w-full max-w-125 flex-col gap-6",
              children: [a, r, h, v, p],
            })),
            (_[25] = v),
            (_[26] = p),
            (_[27] = a),
            (_[28] = h),
            (_[29] = g))
          : (g = _[29]),
        g
      )
    }
    function w(e) {
      let t,
        s,
        l,
        u,
        f,
        m,
        y,
        v,
        w = (0, n.c)(22),
        { identity: A, disabled: j, resolveTarget: S, currentChallengeId: C } = e,
        [E, k] = (0, r.useState)("idle"),
        [N, I] = (0, r.useState)(),
        P = (0, r.useRef)(null)
      ;(w[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => {
            ;(P.current?.abort(), (P.current = null))
          }),
          (s = []),
          (w[0] = t),
          (w[1] = s))
        : ((t = w[0]), (s = w[1])),
        (0, r.useEffect)(t, s),
        w[2] !== j || w[3] !== A || w[4] !== S
          ? ((l = async function () {
              let e
              if (P.current || !A || j) return
              let t = (0, c.pU)("popup")
              if (!t) return void k("error")
              t.opener = null
              let s = new AbortController()
              ;((P.current = s), k("waiting"), s.signal.addEventListener("abort", () => t.close(), { once: !0 }))
              let i = "error"
              try {
                let n = await S()
                ;(s.signal.throwIfAborted(),
                  n &&
                    ((e = n.challenge_id),
                    await (async function (e, { accountId: t, userId: s }, i, n) {
                      let a,
                        r = {
                          additionalHeaders: { "ChatGPT-Account-ID": t, "x-openai-use-sheep": "1" },
                          expectedIdentity: { accountId: t, userId: s },
                          signal: n.signal,
                        },
                        l = window.setTimeout(() => n.abort(), 6e5)
                      try {
                        let t = await d.Request.safeRequest("post", b, {
                            ...r,
                            requestBody: { ...e, action: "start" },
                          }),
                          s = new URL(t.authorization_url ?? ""),
                          l = t.state
                        if (
                          !l ||
                          "https://dash.cloudflare.com" !== s.origin ||
                          "/oauth2/auth" !== s.pathname ||
                          s.searchParams.get("redirect_uri") !==
                            window.location.origin + "/oauth/cloudflare/callback" ||
                          s.searchParams.get("state") !== l
                        )
                          throw Error("Invalid Cloudflare authorization response")
                        let o = new BroadcastChannel("business-profile-cloudflare:" + l)
                        a = o
                        let c = await new Promise((e, t) => {
                          ;(n.signal.throwIfAborted(),
                            n.signal.addEventListener("abort", () => t(Error()), { once: !0 }),
                            (o.onmessage = (s) => {
                              let i = s.data
                              "object" == typeof i &&
                              null != i &&
                              "code" in i &&
                              "string" == typeof i.code &&
                              i.code.length > 0 &&
                              i.code.length <= 4096
                                ? e(i.code)
                                : t(Error("Cloudflare authorization did not return a code"))
                            }),
                            i.location.replace(s.href))
                        })
                        await d.Request.safeRequest("post", b, {
                          ...r,
                          requestBody: { ...e, action: "publish", state: l, code: c },
                        })
                      } finally {
                        ;(a?.close(), window.clearTimeout(l))
                      }
                    })(n, A, t, s),
                    (i = "added")))
              } catch (e) {
                i = (function (e) {
                  if (!p.FetchError.hasStatus(e, 409)) return "error"
                  switch (e.errorCode) {
                    case "business_profile_cloudflare_check_account":
                      return "checkAccount"
                    case "business_profile_cloudflare_manual_dns":
                      return "manualDns"
                    case "business_profile_cloudflare_zone_unknown":
                      return "zoneUnknown"
                    default:
                      return "error"
                  }
                })(e)
              }
              ;(t.close(), P.current === s && ((P.current = null), I(e), k(s.signal.aborted ? "error" : i)))
            }),
            (w[2] = j),
            (w[3] = A),
            (w[4] = S),
            (w[5] = l))
          : (l = w[5]))
      let M = l
      return (
        w[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, i.jsx)("img", { src: _, alt: "", className: "h-[25px] w-6 shrink-0" })), (w[6] = u))
          : (u = w[6]),
        w[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, i.jsx)("span", {
              className: "flex-1 text-base",
              translate: "no",
              children: (0, i.jsx)(o.A, {
                id: "businessProfiles.website.providers.cloudflare",
                defaultMessage: "Cloudflare",
              }),
            })),
            (w[7] = f))
          : (f = w[7]),
        w[8] !== N || w[9] !== M || w[10] !== C || w[11] !== j || w[12] !== A || w[13] !== E
          ? ((m = (0, i.jsxs)("div", {
              className: "flex w-full items-center gap-2 rounded-2xl border border-default px-4 py-4",
              children: [
                u,
                f,
                "added" === E && N === C
                  ? (0, i.jsx)("span", {
                      role: "status",
                      className: "text-sm text-secondary",
                      children: (0, i.jsx)(o.A, {
                        id: "businessProfiles.website.providers.added",
                        defaultMessage: "Record added",
                      }),
                    })
                  : (0, i.jsxs)(g.d, {
                      type: "button",
                      color: "outlineGhost",
                      radius: "full",
                      disabled: !A || j || "waiting" === E,
                      onClick: () => void M(),
                      children: [
                        (0, i.jsx)(o.A, { id: "businessProfiles.website.providers.signIn", defaultMessage: "Sign in" }),
                        (0, i.jsx)(h.I, { asset: a, "aria-hidden": "true" }),
                      ],
                    }),
              ],
            })),
            (w[8] = N),
            (w[9] = M),
            (w[10] = C),
            (w[11] = j),
            (w[12] = A),
            (w[13] = E),
            (w[14] = m))
          : (m = w[14]),
        w[15] !== N || w[16] !== C || w[17] !== E
          ? ((y =
              "idle" !== E &&
              "waiting" !== E &&
              "added" !== E &&
              ("error" === E || N === C) &&
              (0, i.jsx)("p", { role: "status", children: (0, i.jsx)(o.A, { ...x[E] }) })),
            (w[15] = N),
            (w[16] = C),
            (w[17] = E),
            (w[18] = y))
          : (y = w[18]),
        w[19] !== m || w[20] !== y
          ? ((v = (0, i.jsxs)("div", { className: "flex flex-col items-start gap-2", children: [m, y] })),
            (w[19] = m),
            (w[20] = y),
            (w[21] = v))
          : (v = w[21]),
        v
      )
    }
  },
  B5UP(e, t, s) {
    s.d(t, { m: () => x })
    var i = s("alUj"),
      n = s("niyd"),
      a = s("VsZQ"),
      r = s("Uokk"),
      l = s("RZi8"),
      o = s("ZEx5"),
      c = s("JyQW"),
      u = s("AApV"),
      d = s("uuN8"),
      f = s("bVeK"),
      h = s("nzx4"),
      p = s("AWNZ"),
      g = s("sMz9"),
      m = s("ty20")
    function _(e) {
      let t,
        s,
        r,
        l,
        o,
        _,
        x,
        y,
        v,
        w = (0, n.c)(23),
        { label: A, value: j, help: S, copyLabel: C } = e,
        E = (0, a.A)(),
        k = (0, u.useId)()
      w[0] !== S || w[1] !== k || w[2] !== A
        ? ((t =
            null == S
              ? A
              : (0, i.jsxs)("span", {
                  className: "flex items-center gap-1",
                  children: [
                    A,
                    (0, i.jsxs)(h.AM, {
                      children: [
                        (0, i.jsx)(h.Wv, {
                          asChild: !0,
                          children: (0, i.jsx)(c.m, {
                            content: (0, i.jsx)("div", {
                              className: "text-start text-sm leading-5 font-normal",
                              children: S.content,
                            }),
                            children: (0, i.jsx)(m.d, {
                              "aria-label": S.label,
                              color: "ghostTertiary",
                              size: "inline",
                              children: (0, i.jsx)(f.ehD, {}),
                            }),
                          }),
                        }),
                        (0, i.jsx)(h.hl, {
                          "aria-label": S.label,
                          "aria-describedby": k,
                          size: "large",
                          variant: "menu",
                          children: (0, i.jsx)("div", { id: k, className: "text-sm select-text", children: S.content }),
                        }),
                      ],
                    }),
                  ],
                })),
          (w[0] = S),
          (w[1] = k),
          (w[2] = A),
          (w[3] = t))
        : (t = w[3])
      let N = t
      return (
        w[4] !== N
          ? ((s = (0, i.jsx)("dt", { className: "text-xs leading-4 text-secondary", children: N })),
            (w[4] = N),
            (w[5] = s))
          : (s = w[5]),
        w[6] !== j
          ? ((r = (0, i.jsx)("dd", {
              className: "text-base leading-6.5 break-all text-default select-text",
              children: j,
            })),
            (w[6] = j),
            (w[7] = r))
          : (r = w[7]),
        w[8] !== s || w[9] !== r
          ? ((l = (0, i.jsxs)("dl", { children: [s, r] })), (w[8] = s), (w[9] = r), (w[10] = l))
          : (l = w[10]),
        w[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = { copy: (0, i.jsx)(f.Gn, {}), copied: (0, i.jsx)(f.jFs, {}) }), (w[11] = o))
          : (o = w[11]),
        w[12] !== C || w[13] !== E
          ? ((_ =
              C ??
              E.formatMessage({
                id: "businessProfiles.verification.copyDns",
                defaultMessage: "Copy DNS record detail",
              })),
            (w[12] = C),
            (w[13] = E),
            (w[14] = _))
          : (_ = w[14]),
        w[15] !== j ? ((x = (e) => (0, g.lW)(j, e)), (w[15] = j), (w[16] = x)) : (x = w[16]),
        w[17] !== _ || w[18] !== x
          ? ((y = (0, i.jsx)(d.i, {
              renderButton: b,
              iconOnly: !0,
              variant: "codeBlock",
              icons: o,
              ariaLabel: _,
              onCopy: x,
            })),
            (w[17] = _),
            (w[18] = x),
            (w[19] = y))
          : (y = w[19]),
        w[20] !== l || w[21] !== y
          ? ((v = (0, i.jsx)(p.ic, {
              variant: "featured",
              labelWeight: "normal",
              controlSizing: "content",
              label: l,
              control: y,
            })),
            (w[20] = l),
            (w[21] = y),
            (w[22] = v))
          : (v = w[22]),
        v
      )
    }
    function b(e) {
      return (0, i.jsx)(m.d, { ...e, color: "ghost", size: "composerSm", uniform: !0, loading: !0 === e["aria-busy"] })
    }
    function x(e) {
      let t,
        s,
        c,
        u = (0, n.c)(12),
        { recordType: d, recordName: f, recordValue: h, variant: p, nameHelp: g, valueHelp: m } = e,
        b = void 0 === d ? "TXT" : d,
        x = void 0 === p ? "challenge" : p,
        y = (0, a.A)()
      if (u[0] !== f || u[1] !== x) {
        let e = f.replace(/\.$/, ""),
          s = "challenge" === x ? (0, l.FB)(e, { allowPrivateDomains: !0 }) : null
        ;((t = null == s ? f : e.slice(0, -s.length).replace(/\.$/, "") || "@"), (u[0] = f), (u[1] = x), (u[2] = t))
      } else t = u[2]
      let v = t
      return (
        u[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)(r.A, { id: "businessProfiles.verification.dnsType", defaultMessage: "Type" })), (u[3] = s))
          : (s = u[3]),
        u[4] !== v || u[5] !== y || u[6] !== g || u[7] !== b || u[8] !== h || u[9] !== m || u[10] !== x
          ? ((c = (0, i.jsx)(o.t, {
              variant: "form",
              children: [
                { key: "type", value: b, help: void 0, label: s },
                {
                  key: "name",
                  value: v,
                  help: g,
                  label: (0, i.jsx)(r.A, {
                    id: "businessProfiles.verification.dnsHost",
                    defaultMessage: "Name or host",
                  }),
                },
                {
                  key: "value",
                  value: h,
                  help: m,
                  label: (0, i.jsx)(r.A, {
                    id: "businessProfiles.verification.dnsValue",
                    defaultMessage: "Value or content",
                  }),
                },
              ].map((e) => {
                let { key: t, value: s, help: n, label: a } = e
                return (0, i.jsx)(
                  _,
                  {
                    label: a,
                    value: s,
                    help: n,
                    copyLabel:
                      "manager" === x
                        ? void 0
                        : y.formatMessage(
                            {
                              id: "businessProfiles.verification.dns.copy",
                              defaultMessage:
                                "{field, select, type {Copy DNS record type} name {Copy DNS record name} other {Copy DNS record value}}",
                            },
                            { field: t },
                          ),
                  },
                  t,
                )
              }),
            })),
            (u[4] = v),
            (u[5] = y),
            (u[6] = g),
            (u[7] = b),
            (u[8] = h),
            (u[9] = m),
            (u[10] = x),
            (u[11] = c))
          : (c = u[11]),
        c
      )
    }
  },
  sZYA(e, t, s) {
    s.d(t, { BusinessProfileManagerView: () => ri })
    var i = s("alUj"),
      n = s("niyd"),
      a = s("RqCy"),
      r = s("VWJe")
    class l {
      static FOLD_CASE = 1
      static LITERAL = 2
      static CLASS_NL = 4
      static DOT_NL = 8
      static ONE_LINE = 16
      static NON_GREEDY = 32
      static PERL_X = 64
      static UNICODE_GROUPS = 128
      static WAS_DOLLAR = 256
      static MATCH_NL = l.CLASS_NL | l.DOT_NL
      static PERL = l.CLASS_NL | l.ONE_LINE | l.PERL_X | l.UNICODE_GROUPS
      static POSIX = 0
      static UNANCHORED = 0
      static ANCHOR_START = 1
      static ANCHOR_BOTH = 2
    }
    class o {
      static CODES = new Map([
        ["\x07", 7],
        ["\b", 8],
        ["	", 9],
        ["\n", 10],
        ["\v", 11],
        ["\f", 12],
        ["\r", 13],
        [" ", 32],
        ['"', 34],
        ["$", 36],
        ["&", 38],
        ["(", 40],
        [")", 41],
        ["*", 42],
        ["+", 43],
        ["-", 45],
        [".", 46],
        ["0", 48],
        ["1", 49],
        ["2", 50],
        ["3", 51],
        ["4", 52],
        ["5", 53],
        ["6", 54],
        ["7", 55],
        ["8", 56],
        ["9", 57],
        [":", 58],
        ["<", 60],
        [">", 62],
        ["?", 63],
        ["A", 65],
        ["B", 66],
        ["C", 67],
        ["F", 70],
        ["P", 80],
        ["Q", 81],
        ["U", 85],
        ["Z", 90],
        ["[", 91],
        ["\\", 92],
        ["]", 93],
        ["^", 94],
        ["_", 95],
        ["a", 97],
        ["b", 98],
        ["f", 102],
        ["i", 105],
        ["m", 109],
        ["n", 110],
        ["r", 114],
        ["s", 115],
        ["t", 116],
        ["v", 118],
        ["x", 120],
        ["z", 122],
        ["{", 123],
        ["|", 124],
        ["}", 125],
      ])
      static toUpperCase(e) {
        let t = String.fromCodePoint(e).toUpperCase()
        if (t.length > 1) return e
        let s = String.fromCodePoint(t.codePointAt(0)).toLowerCase()
        return s.length > 1 || s.codePointAt(0) !== e ? e : t.codePointAt(0)
      }
      static toLowerCase(e) {
        let t = String.fromCodePoint(e).toLowerCase()
        if (t.length > 1) return e
        let s = String.fromCodePoint(t.codePointAt(0)).toUpperCase()
        return s.length > 1 || s.codePointAt(0) !== e ? e : t.codePointAt(0)
      }
    }
    class c {
      static CASE_ORBIT = new Map([
        [75, 107],
        [107, 8490],
        [8490, 75],
        [83, 115],
        [115, 383],
        [383, 83],
        [181, 924],
        [924, 956],
        [956, 181],
        [197, 229],
        [229, 8491],
        [8491, 197],
        [452, 453],
        [453, 454],
        [454, 452],
        [455, 456],
        [456, 457],
        [457, 455],
        [458, 459],
        [459, 460],
        [460, 458],
        [497, 498],
        [498, 499],
        [499, 497],
        [837, 921],
        [921, 953],
        [953, 8126],
        [8126, 837],
        [914, 946],
        [946, 976],
        [976, 914],
        [917, 949],
        [949, 1013],
        [1013, 917],
        [920, 952],
        [952, 977],
        [977, 1012],
        [1012, 920],
        [922, 954],
        [954, 1008],
        [1008, 922],
        [928, 960],
        [960, 982],
        [982, 928],
        [929, 961],
        [961, 1009],
        [1009, 929],
        [931, 962],
        [962, 963],
        [963, 931],
        [934, 966],
        [966, 981],
        [981, 934],
        [937, 969],
        [969, 8486],
        [8486, 937],
        [1042, 1074],
        [1074, 7296],
        [7296, 1042],
        [1044, 1076],
        [1076, 7297],
        [7297, 1044],
        [1054, 1086],
        [1086, 7298],
        [7298, 1054],
        [1057, 1089],
        [1089, 7299],
        [7299, 1057],
        [1058, 1090],
        [1090, 7300],
        [7300, 7301],
        [7301, 1058],
        [1066, 1098],
        [1098, 7302],
        [7302, 1066],
        [1122, 1123],
        [1123, 7303],
        [7303, 1122],
        [7304, 42570],
        [42570, 42571],
        [42571, 7304],
        [7776, 7777],
        [7777, 7835],
        [7835, 7776],
        [223, 7838],
        [7838, 223],
        [8064, 8072],
        [8072, 8064],
        [8065, 8073],
        [8073, 8065],
        [8066, 8074],
        [8074, 8066],
        [8067, 8075],
        [8075, 8067],
        [8068, 8076],
        [8076, 8068],
        [8069, 8077],
        [8077, 8069],
        [8070, 8078],
        [8078, 8070],
        [8071, 8079],
        [8079, 8071],
        [8080, 8088],
        [8088, 8080],
        [8081, 8089],
        [8089, 8081],
        [8082, 8090],
        [8090, 8082],
        [8083, 8091],
        [8091, 8083],
        [8084, 8092],
        [8092, 8084],
        [8085, 8093],
        [8093, 8085],
        [8086, 8094],
        [8094, 8086],
        [8087, 8095],
        [8095, 8087],
        [8096, 8104],
        [8104, 8096],
        [8097, 8105],
        [8105, 8097],
        [8098, 8106],
        [8106, 8098],
        [8099, 8107],
        [8107, 8099],
        [8100, 8108],
        [8108, 8100],
        [8101, 8109],
        [8109, 8101],
        [8102, 8110],
        [8110, 8102],
        [8103, 8111],
        [8111, 8103],
        [8115, 8124],
        [8124, 8115],
        [8131, 8140],
        [8140, 8131],
        [912, 8147],
        [8147, 912],
        [944, 8163],
        [8163, 944],
        [8179, 8188],
        [8188, 8179],
        [64261, 64262],
        [64262, 64261],
        [66560, 66600],
        [66600, 66560],
        [66561, 66601],
        [66601, 66561],
        [66562, 66602],
        [66602, 66562],
        [66563, 66603],
        [66603, 66563],
        [66564, 66604],
        [66604, 66564],
        [66565, 66605],
        [66605, 66565],
        [66566, 66606],
        [66606, 66566],
        [66567, 66607],
        [66607, 66567],
        [66568, 66608],
        [66608, 66568],
        [66569, 66609],
        [66609, 66569],
        [66570, 66610],
        [66610, 66570],
        [66571, 66611],
        [66611, 66571],
        [66572, 66612],
        [66612, 66572],
        [66573, 66613],
        [66613, 66573],
        [66574, 66614],
        [66614, 66574],
        [66575, 66615],
        [66615, 66575],
        [66576, 66616],
        [66616, 66576],
        [66577, 66617],
        [66617, 66577],
        [66578, 66618],
        [66618, 66578],
        [66579, 66619],
        [66619, 66579],
        [66580, 66620],
        [66620, 66580],
        [66581, 66621],
        [66621, 66581],
        [66582, 66622],
        [66622, 66582],
        [66583, 66623],
        [66623, 66583],
        [66584, 66624],
        [66624, 66584],
        [66585, 66625],
        [66625, 66585],
        [66586, 66626],
        [66626, 66586],
        [66587, 66627],
        [66627, 66587],
        [66588, 66628],
        [66628, 66588],
        [66589, 66629],
        [66629, 66589],
        [66590, 66630],
        [66630, 66590],
        [66591, 66631],
        [66631, 66591],
        [66592, 66632],
        [66632, 66592],
        [66593, 66633],
        [66633, 66593],
        [66594, 66634],
        [66634, 66594],
        [66595, 66635],
        [66635, 66595],
        [66596, 66636],
        [66636, 66596],
        [66597, 66637],
        [66637, 66597],
        [66598, 66638],
        [66638, 66598],
        [66599, 66639],
        [66639, 66599],
        [66736, 66776],
        [66776, 66736],
        [66737, 66777],
        [66777, 66737],
        [66738, 66778],
        [66778, 66738],
        [66739, 66779],
        [66779, 66739],
        [66740, 66780],
        [66780, 66740],
        [66741, 66781],
        [66781, 66741],
        [66742, 66782],
        [66782, 66742],
        [66743, 66783],
        [66783, 66743],
        [66744, 66784],
        [66784, 66744],
        [66745, 66785],
        [66785, 66745],
        [66746, 66786],
        [66786, 66746],
        [66747, 66787],
        [66787, 66747],
        [66748, 66788],
        [66788, 66748],
        [66749, 66789],
        [66789, 66749],
        [66750, 66790],
        [66790, 66750],
        [66751, 66791],
        [66791, 66751],
        [66752, 66792],
        [66792, 66752],
        [66753, 66793],
        [66793, 66753],
        [66754, 66794],
        [66794, 66754],
        [66755, 66795],
        [66795, 66755],
        [66756, 66796],
        [66796, 66756],
        [66757, 66797],
        [66797, 66757],
        [66758, 66798],
        [66798, 66758],
        [66759, 66799],
        [66799, 66759],
        [66760, 66800],
        [66800, 66760],
        [66761, 66801],
        [66801, 66761],
        [66762, 66802],
        [66802, 66762],
        [66763, 66803],
        [66803, 66763],
        [66764, 66804],
        [66804, 66764],
        [66765, 66805],
        [66805, 66765],
        [66766, 66806],
        [66806, 66766],
        [66767, 66807],
        [66807, 66767],
        [66768, 66808],
        [66808, 66768],
        [66769, 66809],
        [66809, 66769],
        [66770, 66810],
        [66810, 66770],
        [66771, 66811],
        [66811, 66771],
        [66928, 66967],
        [66967, 66928],
        [66929, 66968],
        [66968, 66929],
        [66930, 66969],
        [66969, 66930],
        [66931, 66970],
        [66970, 66931],
        [66932, 66971],
        [66971, 66932],
        [66933, 66972],
        [66972, 66933],
        [66934, 66973],
        [66973, 66934],
        [66935, 66974],
        [66974, 66935],
        [66936, 66975],
        [66975, 66936],
        [66937, 66976],
        [66976, 66937],
        [66938, 66977],
        [66977, 66938],
        [66940, 66979],
        [66979, 66940],
        [66941, 66980],
        [66980, 66941],
        [66942, 66981],
        [66981, 66942],
        [66943, 66982],
        [66982, 66943],
        [66944, 66983],
        [66983, 66944],
        [66945, 66984],
        [66984, 66945],
        [66946, 66985],
        [66985, 66946],
        [66947, 66986],
        [66986, 66947],
        [66948, 66987],
        [66987, 66948],
        [66949, 66988],
        [66988, 66949],
        [66950, 66989],
        [66989, 66950],
        [66951, 66990],
        [66990, 66951],
        [66952, 66991],
        [66991, 66952],
        [66953, 66992],
        [66992, 66953],
        [66954, 66993],
        [66993, 66954],
        [66956, 66995],
        [66995, 66956],
        [66957, 66996],
        [66996, 66957],
        [66958, 66997],
        [66997, 66958],
        [66959, 66998],
        [66998, 66959],
        [66960, 66999],
        [66999, 66960],
        [66961, 67e3],
        [67e3, 66961],
        [66962, 67001],
        [67001, 66962],
        [66964, 67003],
        [67003, 66964],
        [66965, 67004],
        [67004, 66965],
        [68736, 68800],
        [68800, 68736],
        [68737, 68801],
        [68801, 68737],
        [68738, 68802],
        [68802, 68738],
        [68739, 68803],
        [68803, 68739],
        [68740, 68804],
        [68804, 68740],
        [68741, 68805],
        [68805, 68741],
        [68742, 68806],
        [68806, 68742],
        [68743, 68807],
        [68807, 68743],
        [68744, 68808],
        [68808, 68744],
        [68745, 68809],
        [68809, 68745],
        [68746, 68810],
        [68810, 68746],
        [68747, 68811],
        [68811, 68747],
        [68748, 68812],
        [68812, 68748],
        [68749, 68813],
        [68813, 68749],
        [68750, 68814],
        [68814, 68750],
        [68751, 68815],
        [68815, 68751],
        [68752, 68816],
        [68816, 68752],
        [68753, 68817],
        [68817, 68753],
        [68754, 68818],
        [68818, 68754],
        [68755, 68819],
        [68819, 68755],
        [68756, 68820],
        [68820, 68756],
        [68757, 68821],
        [68821, 68757],
        [68758, 68822],
        [68822, 68758],
        [68759, 68823],
        [68823, 68759],
        [68760, 68824],
        [68824, 68760],
        [68761, 68825],
        [68825, 68761],
        [68762, 68826],
        [68826, 68762],
        [68763, 68827],
        [68827, 68763],
        [68764, 68828],
        [68828, 68764],
        [68765, 68829],
        [68829, 68765],
        [68766, 68830],
        [68830, 68766],
        [68767, 68831],
        [68831, 68767],
        [68768, 68832],
        [68832, 68768],
        [68769, 68833],
        [68833, 68769],
        [68770, 68834],
        [68834, 68770],
        [68771, 68835],
        [68835, 68771],
        [68772, 68836],
        [68836, 68772],
        [68773, 68837],
        [68837, 68773],
        [68774, 68838],
        [68838, 68774],
        [68775, 68839],
        [68839, 68775],
        [68776, 68840],
        [68840, 68776],
        [68777, 68841],
        [68841, 68777],
        [68778, 68842],
        [68842, 68778],
        [68779, 68843],
        [68843, 68779],
        [68780, 68844],
        [68844, 68780],
        [68781, 68845],
        [68845, 68781],
        [68782, 68846],
        [68846, 68782],
        [68783, 68847],
        [68847, 68783],
        [68784, 68848],
        [68848, 68784],
        [68785, 68849],
        [68849, 68785],
        [68786, 68850],
        [68850, 68786],
        [71840, 71872],
        [71872, 71840],
        [71841, 71873],
        [71873, 71841],
        [71842, 71874],
        [71874, 71842],
        [71843, 71875],
        [71875, 71843],
        [71844, 71876],
        [71876, 71844],
        [71845, 71877],
        [71877, 71845],
        [71846, 71878],
        [71878, 71846],
        [71847, 71879],
        [71879, 71847],
        [71848, 71880],
        [71880, 71848],
        [71849, 71881],
        [71881, 71849],
        [71850, 71882],
        [71882, 71850],
        [71851, 71883],
        [71883, 71851],
        [71852, 71884],
        [71884, 71852],
        [71853, 71885],
        [71885, 71853],
        [71854, 71886],
        [71886, 71854],
        [71855, 71887],
        [71887, 71855],
        [71856, 71888],
        [71888, 71856],
        [71857, 71889],
        [71889, 71857],
        [71858, 71890],
        [71890, 71858],
        [71859, 71891],
        [71891, 71859],
        [71860, 71892],
        [71892, 71860],
        [71861, 71893],
        [71893, 71861],
        [71862, 71894],
        [71894, 71862],
        [71863, 71895],
        [71895, 71863],
        [71864, 71896],
        [71896, 71864],
        [71865, 71897],
        [71897, 71865],
        [71866, 71898],
        [71898, 71866],
        [71867, 71899],
        [71899, 71867],
        [71868, 71900],
        [71900, 71868],
        [71869, 71901],
        [71901, 71869],
        [71870, 71902],
        [71902, 71870],
        [71871, 71903],
        [71903, 71871],
        [93760, 93792],
        [93792, 93760],
        [93761, 93793],
        [93793, 93761],
        [93762, 93794],
        [93794, 93762],
        [93763, 93795],
        [93795, 93763],
        [93764, 93796],
        [93796, 93764],
        [93765, 93797],
        [93797, 93765],
        [93766, 93798],
        [93798, 93766],
        [93767, 93799],
        [93799, 93767],
        [93768, 93800],
        [93800, 93768],
        [93769, 93801],
        [93801, 93769],
        [93770, 93802],
        [93802, 93770],
        [93771, 93803],
        [93803, 93771],
        [93772, 93804],
        [93804, 93772],
        [93773, 93805],
        [93805, 93773],
        [93774, 93806],
        [93806, 93774],
        [93775, 93807],
        [93807, 93775],
        [93776, 93808],
        [93808, 93776],
        [93777, 93809],
        [93809, 93777],
        [93778, 93810],
        [93810, 93778],
        [93779, 93811],
        [93811, 93779],
        [93780, 93812],
        [93812, 93780],
        [93781, 93813],
        [93813, 93781],
        [93782, 93814],
        [93814, 93782],
        [93783, 93815],
        [93815, 93783],
        [93784, 93816],
        [93816, 93784],
        [93785, 93817],
        [93817, 93785],
        [93786, 93818],
        [93818, 93786],
        [93787, 93819],
        [93819, 93787],
        [93788, 93820],
        [93820, 93788],
        [93789, 93821],
        [93821, 93789],
        [93790, 93822],
        [93822, 93790],
        [93791, 93823],
        [93823, 93791],
        [125184, 125218],
        [125218, 125184],
        [125185, 125219],
        [125219, 125185],
        [125186, 125220],
        [125220, 125186],
        [125187, 125221],
        [125221, 125187],
        [125188, 125222],
        [125222, 125188],
        [125189, 125223],
        [125223, 125189],
        [125190, 125224],
        [125224, 125190],
        [125191, 125225],
        [125225, 125191],
        [125192, 125226],
        [125226, 125192],
        [125193, 125227],
        [125227, 125193],
        [125194, 125228],
        [125228, 125194],
        [125195, 125229],
        [125229, 125195],
        [125196, 125230],
        [125230, 125196],
        [125197, 125231],
        [125231, 125197],
        [125198, 125232],
        [125232, 125198],
        [125199, 125233],
        [125233, 125199],
        [125200, 125234],
        [125234, 125200],
        [125201, 125235],
        [125235, 125201],
        [125202, 125236],
        [125236, 125202],
        [125203, 125237],
        [125237, 125203],
        [125204, 125238],
        [125238, 125204],
        [125205, 125239],
        [125239, 125205],
        [125206, 125240],
        [125240, 125206],
        [125207, 125241],
        [125241, 125207],
        [125208, 125242],
        [125242, 125208],
        [125209, 125243],
        [125243, 125209],
        [125210, 125244],
        [125244, 125210],
        [125211, 125245],
        [125245, 125211],
        [125212, 125246],
        [125246, 125212],
        [125213, 125247],
        [125247, 125213],
        [125214, 125248],
        [125248, 125214],
        [125215, 125249],
        [125249, 125215],
        [125216, 125250],
        [125250, 125216],
        [125217, 125251],
        [125251, 125217],
      ])
      static C = [
        [0, 31, 1],
        [127, 159, 1],
        [173, 888, 715],
        [889, 896, 7],
        [897, 899, 1],
        [907, 909, 2],
        [930, 1328, 398],
        [1367, 1368, 1],
        [1419, 1420, 1],
        [1424, 1480, 56],
        [1481, 1487, 1],
        [1515, 1518, 1],
        [1525, 1541, 1],
        [1564, 1757, 193],
        [1806, 1807, 1],
        [1867, 1868, 1],
        [1970, 1983, 1],
        [2043, 2044, 1],
        [2094, 2095, 1],
        [2111, 2140, 29],
        [2141, 2143, 2],
        [2155, 2159, 1],
        [2191, 2199, 1],
        [2274, 2436, 162],
        [2445, 2446, 1],
        [2449, 2450, 1],
        [2473, 2481, 8],
        [2483, 2485, 1],
        [2490, 2491, 1],
        [2501, 2502, 1],
        [2505, 2506, 1],
        [2511, 2518, 1],
        [2520, 2523, 1],
        [2526, 2532, 6],
        [2533, 2559, 26],
        [2560, 2564, 4],
        [2571, 2574, 1],
        [2577, 2578, 1],
        [2601, 2609, 8],
        [2612, 2618, 3],
        [2619, 2621, 2],
        [2627, 2630, 1],
        [2633, 2634, 1],
        [2638, 2640, 1],
        [2642, 2648, 1],
        [2653, 2655, 2],
        [2656, 2661, 1],
        [2679, 2688, 1],
        [2692, 2702, 10],
        [2706, 2729, 23],
        [2737, 2740, 3],
        [2746, 2747, 1],
        [2758, 2766, 4],
        [2767, 2769, 2],
        [2770, 2783, 1],
        [2788, 2789, 1],
        [2802, 2808, 1],
        [2816, 2820, 4],
        [2829, 2830, 1],
        [2833, 2834, 1],
        [2857, 2865, 8],
        [2868, 2874, 6],
        [2875, 2885, 10],
        [2886, 2889, 3],
        [2890, 2894, 4],
        [2895, 2900, 1],
        [2904, 2907, 1],
        [2910, 2916, 6],
        [2917, 2936, 19],
        [2937, 2945, 1],
        [2948, 2955, 7],
        [2956, 2957, 1],
        [2961, 2966, 5],
        [2967, 2968, 1],
        [2971, 2973, 2],
        [2976, 2978, 1],
        [2981, 2983, 1],
        [2987, 2989, 1],
        [3002, 3005, 1],
        [3011, 3013, 1],
        [3017, 3022, 5],
        [3023, 3025, 2],
        [3026, 3030, 1],
        [3032, 3045, 1],
        [3067, 3071, 1],
        [3085, 3089, 4],
        [3113, 3130, 17],
        [3131, 3141, 10],
        [3145, 3150, 5],
        [3151, 3156, 1],
        [3159, 3163, 4],
        [3164, 3166, 2],
        [3167, 3172, 5],
        [3173, 3184, 11],
        [3185, 3190, 1],
        [3213, 3217, 4],
        [3241, 3252, 11],
        [3258, 3259, 1],
        [3269, 3273, 4],
        [3278, 3284, 1],
        [3287, 3292, 1],
        [3295, 3300, 5],
        [3301, 3312, 11],
        [3316, 3327, 1],
        [3341, 3345, 4],
        [3397, 3401, 4],
        [3408, 3411, 1],
        [3428, 3429, 1],
        [3456, 3460, 4],
        [3479, 3481, 1],
        [3506, 3516, 10],
        [3518, 3519, 1],
        [3527, 3529, 1],
        [3531, 3534, 1],
        [3541, 3543, 2],
        [3552, 3557, 1],
        [3568, 3569, 1],
        [3573, 3584, 1],
        [3643, 3646, 1],
        [3676, 3712, 1],
        [3715, 3717, 2],
        [3723, 3748, 25],
        [3750, 3774, 24],
        [3775, 3781, 6],
        [3783, 3791, 8],
        [3802, 3803, 1],
        [3808, 3839, 1],
        [3912, 3949, 37],
        [3950, 3952, 1],
        [3992, 4029, 37],
        [4045, 4059, 14],
        [4060, 4095, 1],
        [4294, 4296, 2],
        [4297, 4300, 1],
        [4302, 4303, 1],
        [4681, 4686, 5],
        [4687, 4695, 8],
        [4697, 4702, 5],
        [4703, 4745, 42],
        [4750, 4751, 1],
        [4785, 4790, 5],
        [4791, 4799, 8],
        [4801, 4806, 5],
        [4807, 4823, 16],
        [4881, 4886, 5],
        [4887, 4955, 68],
        [4956, 4989, 33],
        [4990, 4991, 1],
        [5018, 5023, 1],
        [5110, 5111, 1],
        [5118, 5119, 1],
        [5789, 5791, 1],
        [5881, 5887, 1],
        [5910, 5918, 1],
        [5943, 5951, 1],
        [5972, 5983, 1],
        [5997, 6001, 4],
        [6004, 6015, 1],
        [6110, 6111, 1],
        [6122, 6127, 1],
        [6138, 6143, 1],
        [6158, 6170, 12],
        [6171, 6175, 1],
        [6265, 6271, 1],
        [6315, 6319, 1],
        [6390, 6399, 1],
        [6431, 6444, 13],
        [6445, 6447, 1],
        [6460, 6463, 1],
        [6465, 6467, 1],
        [6510, 6511, 1],
        [6517, 6527, 1],
        [6572, 6575, 1],
        [6602, 6607, 1],
        [6619, 6621, 1],
        [6684, 6685, 1],
        [6751, 6781, 30],
        [6782, 6794, 12],
        [6795, 6799, 1],
        [6810, 6815, 1],
        [6830, 6831, 1],
        [6863, 6911, 1],
        [6989, 6991, 1],
        [7039, 7156, 117],
        [7157, 7163, 1],
        [7224, 7226, 1],
        [7242, 7244, 1],
        [7305, 7311, 1],
        [7355, 7356, 1],
        [7368, 7375, 1],
        [7419, 7423, 1],
        [7958, 7959, 1],
        [7966, 7967, 1],
        [8006, 8007, 1],
        [8014, 8015, 1],
        [8024, 8030, 2],
        [8062, 8063, 1],
        [8117, 8133, 16],
        [8148, 8149, 1],
        [8156, 8176, 20],
        [8177, 8181, 4],
        [8191, 8203, 12],
        [8204, 8207, 1],
        [8234, 8238, 1],
        [8288, 8303, 1],
        [8306, 8307, 1],
        [8335, 8349, 14],
        [8350, 8351, 1],
        [8385, 8399, 1],
        [8433, 8447, 1],
        [8588, 8591, 1],
        [9255, 9279, 1],
        [9291, 9311, 1],
        [11124, 11125, 1],
        [11158, 11508, 350],
        [11509, 11512, 1],
        [11558, 11560, 2],
        [11561, 11564, 1],
        [11566, 11567, 1],
        [11624, 11630, 1],
        [11633, 11646, 1],
        [11671, 11679, 1],
        [11687, 11743, 8],
        [11870, 11903, 1],
        [11930, 12020, 90],
        [12021, 12031, 1],
        [12246, 12271, 1],
        [12352, 12439, 87],
        [12440, 12544, 104],
        [12545, 12548, 1],
        [12592, 12687, 95],
        [12772, 12782, 1],
        [12831, 42125, 29294],
        [42126, 42127, 1],
        [42183, 42191, 1],
        [42540, 42559, 1],
        [42744, 42751, 1],
        [42955, 42959, 1],
        [42962, 42964, 2],
        [42970, 42993, 1],
        [43053, 43055, 1],
        [43066, 43071, 1],
        [43128, 43135, 1],
        [43206, 43213, 1],
        [43226, 43231, 1],
        [43348, 43358, 1],
        [43389, 43391, 1],
        [43470, 43482, 12],
        [43483, 43485, 1],
        [43519, 43575, 56],
        [43576, 43583, 1],
        [43598, 43599, 1],
        [43610, 43611, 1],
        [43715, 43738, 1],
        [43767, 43776, 1],
        [43783, 43784, 1],
        [43791, 43792, 1],
        [43799, 43807, 1],
        [43815, 43823, 8],
        [43884, 43887, 1],
        [44014, 44015, 1],
        [44026, 44031, 1],
        [55204, 55215, 1],
        [55239, 55242, 1],
        [55292, 63743, 1],
        [64110, 64111, 1],
        [64218, 64255, 1],
        [64263, 64274, 1],
        [64280, 64284, 1],
        [64311, 64317, 6],
        [64319, 64325, 3],
        [64451, 64466, 1],
        [64912, 64913, 1],
        [64968, 64974, 1],
        [64976, 65007, 1],
        [65050, 65055, 1],
        [65107, 65127, 20],
        [65132, 65135, 1],
        [65141, 65277, 136],
        [65278, 65280, 1],
        [65471, 65473, 1],
        [65480, 65481, 1],
        [65488, 65489, 1],
        [65496, 65497, 1],
        [65501, 65503, 1],
        [65511, 65519, 8],
        [65520, 65531, 1],
        [65534, 65535, 1],
        [65548, 65575, 27],
        [65595, 65598, 3],
        [65614, 65615, 1],
        [65630, 65663, 1],
        [65787, 65791, 1],
        [65795, 65798, 1],
        [65844, 65846, 1],
        [65935, 65949, 14],
        [65950, 65951, 1],
        [65953, 65999, 1],
        [66046, 66175, 1],
        [66205, 66207, 1],
        [66257, 66271, 1],
        [66300, 66303, 1],
        [66340, 66348, 1],
        [66379, 66383, 1],
        [66427, 66431, 1],
        [66462, 66500, 38],
        [66501, 66503, 1],
        [66518, 66559, 1],
        [66718, 66719, 1],
        [66730, 66735, 1],
        [66772, 66775, 1],
        [66812, 66815, 1],
        [66856, 66863, 1],
        [66916, 66926, 1],
        [66939, 66955, 16],
        [66963, 66966, 3],
        [66978, 66994, 16],
        [67002, 67005, 3],
        [67006, 67071, 1],
        [67383, 67391, 1],
        [67414, 67423, 1],
        [67432, 67455, 1],
        [67462, 67505, 43],
        [67515, 67583, 1],
        [67590, 67591, 1],
        [67593, 67638, 45],
        [67641, 67643, 1],
        [67645, 67646, 1],
        [67670, 67743, 73],
        [67744, 67750, 1],
        [67760, 67807, 1],
        [67827, 67830, 3],
        [67831, 67834, 1],
        [67868, 67870, 1],
        [67898, 67902, 1],
        [67904, 67967, 1],
        [68024, 68027, 1],
        [68048, 68049, 1],
        [68100, 68103, 3],
        [68104, 68107, 1],
        [68116, 68120, 4],
        [68150, 68151, 1],
        [68155, 68158, 1],
        [68169, 68175, 1],
        [68185, 68191, 1],
        [68256, 68287, 1],
        [68327, 68330, 1],
        [68343, 68351, 1],
        [68406, 68408, 1],
        [68438, 68439, 1],
        [68467, 68471, 1],
        [68498, 68504, 1],
        [68509, 68520, 1],
        [68528, 68607, 1],
        [68681, 68735, 1],
        [68787, 68799, 1],
        [68851, 68857, 1],
        [68904, 68911, 1],
        [68922, 69215, 1],
        [69247, 69290, 43],
        [69294, 69295, 1],
        [69298, 69372, 1],
        [69416, 69423, 1],
        [69466, 69487, 1],
        [69514, 69551, 1],
        [69580, 69599, 1],
        [69623, 69631, 1],
        [69710, 69713, 1],
        [69750, 69758, 1],
        [69821, 69827, 6],
        [69828, 69839, 1],
        [69865, 69871, 1],
        [69882, 69887, 1],
        [69941, 69960, 19],
        [69961, 69967, 1],
        [70007, 70015, 1],
        [70112, 70133, 21],
        [70134, 70143, 1],
        [70162, 70210, 48],
        [70211, 70271, 1],
        [70279, 70281, 2],
        [70286, 70302, 16],
        [70314, 70319, 1],
        [70379, 70383, 1],
        [70394, 70399, 1],
        [70404, 70413, 9],
        [70414, 70417, 3],
        [70418, 70441, 23],
        [70449, 70452, 3],
        [70458, 70469, 11],
        [70470, 70473, 3],
        [70474, 70478, 4],
        [70479, 70481, 2],
        [70482, 70486, 1],
        [70488, 70492, 1],
        [70500, 70501, 1],
        [70509, 70511, 1],
        [70517, 70655, 1],
        [70748, 70754, 6],
        [70755, 70783, 1],
        [70856, 70863, 1],
        [70874, 71039, 1],
        [71094, 71095, 1],
        [71134, 71167, 1],
        [71237, 71247, 1],
        [71258, 71263, 1],
        [71277, 71295, 1],
        [71354, 71359, 1],
        [71370, 71423, 1],
        [71451, 71452, 1],
        [71468, 71471, 1],
        [71495, 71679, 1],
        [71740, 71839, 1],
        [71923, 71934, 1],
        [71943, 71944, 1],
        [71946, 71947, 1],
        [71956, 71959, 3],
        [71990, 71993, 3],
        [71994, 72007, 13],
        [72008, 72015, 1],
        [72026, 72095, 1],
        [72104, 72105, 1],
        [72152, 72153, 1],
        [72165, 72191, 1],
        [72264, 72271, 1],
        [72355, 72367, 1],
        [72441, 72447, 1],
        [72458, 72703, 1],
        [72713, 72759, 46],
        [72774, 72783, 1],
        [72813, 72815, 1],
        [72848, 72849, 1],
        [72872, 72887, 15],
        [72888, 72959, 1],
        [72967, 72970, 3],
        [73015, 73017, 1],
        [73019, 73022, 3],
        [73032, 73039, 1],
        [73050, 73055, 1],
        [73062, 73065, 3],
        [73103, 73106, 3],
        [73113, 73119, 1],
        [73130, 73439, 1],
        [73465, 73471, 1],
        [73489, 73531, 42],
        [73532, 73533, 1],
        [73562, 73647, 1],
        [73649, 73663, 1],
        [73714, 73726, 1],
        [74650, 74751, 1],
        [74863, 74869, 6],
        [74870, 74879, 1],
        [75076, 77711, 1],
        [77811, 77823, 1],
        [78896, 78911, 1],
        [78934, 82943, 1],
        [83527, 92159, 1],
        [92729, 92735, 1],
        [92767, 92778, 11],
        [92779, 92781, 1],
        [92863, 92874, 11],
        [92875, 92879, 1],
        [92910, 92911, 1],
        [92918, 92927, 1],
        [92998, 93007, 1],
        [93018, 93026, 8],
        [93048, 93052, 1],
        [93072, 93759, 1],
        [93851, 93951, 1],
        [94027, 94030, 1],
        [94088, 94094, 1],
        [94112, 94175, 1],
        [94181, 94191, 1],
        [94194, 94207, 1],
        [100344, 100351, 1],
        [101590, 101631, 1],
        [101641, 110575, 1],
        [110580, 110588, 8],
        [110591, 110883, 292],
        [110884, 110897, 1],
        [110899, 110927, 1],
        [110931, 110932, 1],
        [110934, 110947, 1],
        [110952, 110959, 1],
        [111356, 113663, 1],
        [113771, 113775, 1],
        [113789, 113791, 1],
        [113801, 113807, 1],
        [113818, 113819, 1],
        [113824, 118527, 1],
        [118574, 118575, 1],
        [118599, 118607, 1],
        [118724, 118783, 1],
        [119030, 119039, 1],
        [119079, 119080, 1],
        [119155, 119162, 1],
        [119275, 119295, 1],
        [119366, 119487, 1],
        [119508, 119519, 1],
        [119540, 119551, 1],
        [119639, 119647, 1],
        [119673, 119807, 1],
        [119893, 119965, 72],
        [119968, 119969, 1],
        [119971, 119972, 1],
        [119975, 119976, 1],
        [119981, 119994, 13],
        [119996, 120004, 8],
        [120070, 120075, 5],
        [120076, 120085, 9],
        [120093, 120122, 29],
        [120127, 120133, 6],
        [120135, 120137, 1],
        [120145, 120486, 341],
        [120487, 120780, 293],
        [120781, 121484, 703],
        [121485, 121498, 1],
        [121504, 121520, 16],
        [121521, 122623, 1],
        [122655, 122660, 1],
        [122667, 122879, 1],
        [122887, 122905, 18],
        [122906, 122914, 8],
        [122917, 122923, 6],
        [122924, 122927, 1],
        [122990, 123022, 1],
        [123024, 123135, 1],
        [123181, 123183, 1],
        [123198, 123199, 1],
        [123210, 123213, 1],
        [123216, 123535, 1],
        [123567, 123583, 1],
        [123642, 123646, 1],
        [123648, 124111, 1],
        [124154, 124895, 1],
        [124903, 124908, 5],
        [124911, 124927, 16],
        [125125, 125126, 1],
        [125143, 125183, 1],
        [125260, 125263, 1],
        [125274, 125277, 1],
        [125280, 126064, 1],
        [126133, 126208, 1],
        [126270, 126463, 1],
        [126468, 126496, 28],
        [126499, 126501, 2],
        [126502, 126504, 2],
        [126515, 126520, 5],
        [126522, 126524, 2],
        [126525, 126529, 1],
        [126531, 126534, 1],
        [126536, 126540, 2],
        [126544, 126547, 3],
        [126549, 126550, 1],
        [126552, 126560, 2],
        [126563, 126565, 2],
        [126566, 126571, 5],
        [126579, 126589, 5],
        [126591, 126602, 11],
        [126620, 126624, 1],
        [126628, 126634, 6],
        [126652, 126703, 1],
        [126706, 126975, 1],
        [127020, 127023, 1],
        [127124, 127135, 1],
        [127151, 127152, 1],
        [127168, 127184, 16],
        [127222, 127231, 1],
        [127406, 127461, 1],
        [127491, 127503, 1],
        [127548, 127551, 1],
        [127561, 127567, 1],
        [127570, 127583, 1],
        [127590, 127743, 1],
        [128728, 128731, 1],
        [128749, 128751, 1],
        [128765, 128767, 1],
        [128887, 128890, 1],
        [128986, 128991, 1],
        [129004, 129007, 1],
        [129009, 129023, 1],
        [129036, 129039, 1],
        [129096, 129103, 1],
        [129114, 129119, 1],
        [129160, 129167, 1],
        [129198, 129199, 1],
        [129202, 129279, 1],
        [129620, 129631, 1],
        [129646, 129647, 1],
        [129661, 129663, 1],
        [129673, 129679, 1],
        [129726, 129734, 8],
        [129735, 129741, 1],
        [129756, 129759, 1],
        [129769, 129775, 1],
        [129785, 129791, 1],
        [129939, 129995, 56],
        [129996, 130031, 1],
        [130042, 131071, 1],
        [173792, 173823, 1],
        [177978, 177983, 1],
        [178206, 178207, 1],
        [183970, 183983, 1],
        [191457, 191471, 1],
        [192094, 194559, 1],
        [195102, 196607, 1],
        [201547, 201551, 1],
        [205744, 917759, 1],
        [918e3, 1114111, 1],
      ]
      static Cc = [
        [0, 31, 1],
        [127, 159, 1],
      ]
      static Cf = [
        [173, 1536, 1363],
        [1537, 1541, 1],
        [1564, 1757, 193],
        [1807, 2192, 385],
        [2193, 2274, 81],
        [6158, 8203, 2045],
        [8204, 8207, 1],
        [8234, 8238, 1],
        [8288, 8292, 1],
        [8294, 8303, 1],
        [65279, 65529, 250],
        [65530, 65531, 1],
        [69821, 69837, 16],
        [78896, 78911, 1],
        [113824, 113827, 1],
        [119155, 119162, 1],
        [917505, 917536, 31],
        [917537, 917631, 1],
      ]
      static Co = [
        [57344, 63743, 1],
        [983040, 1048573, 1],
        [1048576, 1114109, 1],
      ]
      static Cs = [[55296, 57343, 1]]
      static L = [
        [65, 90, 1],
        [97, 122, 1],
        [170, 181, 11],
        [186, 192, 6],
        [193, 214, 1],
        [216, 246, 1],
        [248, 705, 1],
        [710, 721, 1],
        [736, 740, 1],
        [748, 750, 2],
        [880, 884, 1],
        [886, 887, 1],
        [890, 893, 1],
        [895, 902, 7],
        [904, 906, 1],
        [908, 910, 2],
        [911, 929, 1],
        [931, 1013, 1],
        [1015, 1153, 1],
        [1162, 1327, 1],
        [1329, 1366, 1],
        [1369, 1376, 7],
        [1377, 1416, 1],
        [1488, 1514, 1],
        [1519, 1522, 1],
        [1568, 1610, 1],
        [1646, 1647, 1],
        [1649, 1747, 1],
        [1749, 1765, 16],
        [1766, 1774, 8],
        [1775, 1786, 11],
        [1787, 1788, 1],
        [1791, 1808, 17],
        [1810, 1839, 1],
        [1869, 1957, 1],
        [1969, 1994, 25],
        [1995, 2026, 1],
        [2036, 2037, 1],
        [2042, 2048, 6],
        [2049, 2069, 1],
        [2074, 2084, 10],
        [2088, 2112, 24],
        [2113, 2136, 1],
        [2144, 2154, 1],
        [2160, 2183, 1],
        [2185, 2190, 1],
        [2208, 2249, 1],
        [2308, 2361, 1],
        [2365, 2384, 19],
        [2392, 2401, 1],
        [2417, 2432, 1],
        [2437, 2444, 1],
        [2447, 2448, 1],
        [2451, 2472, 1],
        [2474, 2480, 1],
        [2482, 2486, 4],
        [2487, 2489, 1],
        [2493, 2510, 17],
        [2524, 2525, 1],
        [2527, 2529, 1],
        [2544, 2545, 1],
        [2556, 2565, 9],
        [2566, 2570, 1],
        [2575, 2576, 1],
        [2579, 2600, 1],
        [2602, 2608, 1],
        [2610, 2611, 1],
        [2613, 2614, 1],
        [2616, 2617, 1],
        [2649, 2652, 1],
        [2654, 2674, 20],
        [2675, 2676, 1],
        [2693, 2701, 1],
        [2703, 2705, 1],
        [2707, 2728, 1],
        [2730, 2736, 1],
        [2738, 2739, 1],
        [2741, 2745, 1],
        [2749, 2768, 19],
        [2784, 2785, 1],
        [2809, 2821, 12],
        [2822, 2828, 1],
        [2831, 2832, 1],
        [2835, 2856, 1],
        [2858, 2864, 1],
        [2866, 2867, 1],
        [2869, 2873, 1],
        [2877, 2908, 31],
        [2909, 2911, 2],
        [2912, 2913, 1],
        [2929, 2947, 18],
        [2949, 2954, 1],
        [2958, 2960, 1],
        [2962, 2965, 1],
        [2969, 2970, 1],
        [2972, 2974, 2],
        [2975, 2979, 4],
        [2980, 2984, 4],
        [2985, 2986, 1],
        [2990, 3001, 1],
        [3024, 3077, 53],
        [3078, 3084, 1],
        [3086, 3088, 1],
        [3090, 3112, 1],
        [3114, 3129, 1],
        [3133, 3160, 27],
        [3161, 3162, 1],
        [3165, 3168, 3],
        [3169, 3200, 31],
        [3205, 3212, 1],
        [3214, 3216, 1],
        [3218, 3240, 1],
        [3242, 3251, 1],
        [3253, 3257, 1],
        [3261, 3293, 32],
        [3294, 3296, 2],
        [3297, 3313, 16],
        [3314, 3332, 18],
        [3333, 3340, 1],
        [3342, 3344, 1],
        [3346, 3386, 1],
        [3389, 3406, 17],
        [3412, 3414, 1],
        [3423, 3425, 1],
        [3450, 3455, 1],
        [3461, 3478, 1],
        [3482, 3505, 1],
        [3507, 3515, 1],
        [3517, 3520, 3],
        [3521, 3526, 1],
        [3585, 3632, 1],
        [3634, 3635, 1],
        [3648, 3654, 1],
        [3713, 3714, 1],
        [3716, 3718, 2],
        [3719, 3722, 1],
        [3724, 3747, 1],
        [3749, 3751, 2],
        [3752, 3760, 1],
        [3762, 3763, 1],
        [3773, 3776, 3],
        [3777, 3780, 1],
        [3782, 3804, 22],
        [3805, 3807, 1],
        [3840, 3904, 64],
        [3905, 3911, 1],
        [3913, 3948, 1],
        [3976, 3980, 1],
        [4096, 4138, 1],
        [4159, 4176, 17],
        [4177, 4181, 1],
        [4186, 4189, 1],
        [4193, 4197, 4],
        [4198, 4206, 8],
        [4207, 4208, 1],
        [4213, 4225, 1],
        [4238, 4256, 18],
        [4257, 4293, 1],
        [4295, 4301, 6],
        [4304, 4346, 1],
        [4348, 4680, 1],
        [4682, 4685, 1],
        [4688, 4694, 1],
        [4696, 4698, 2],
        [4699, 4701, 1],
        [4704, 4744, 1],
        [4746, 4749, 1],
        [4752, 4784, 1],
        [4786, 4789, 1],
        [4792, 4798, 1],
        [4800, 4802, 2],
        [4803, 4805, 1],
        [4808, 4822, 1],
        [4824, 4880, 1],
        [4882, 4885, 1],
        [4888, 4954, 1],
        [4992, 5007, 1],
        [5024, 5109, 1],
        [5112, 5117, 1],
        [5121, 5740, 1],
        [5743, 5759, 1],
        [5761, 5786, 1],
        [5792, 5866, 1],
        [5873, 5880, 1],
        [5888, 5905, 1],
        [5919, 5937, 1],
        [5952, 5969, 1],
        [5984, 5996, 1],
        [5998, 6e3, 1],
        [6016, 6067, 1],
        [6103, 6108, 5],
        [6176, 6264, 1],
        [6272, 6276, 1],
        [6279, 6312, 1],
        [6314, 6320, 6],
        [6321, 6389, 1],
        [6400, 6430, 1],
        [6480, 6509, 1],
        [6512, 6516, 1],
        [6528, 6571, 1],
        [6576, 6601, 1],
        [6656, 6678, 1],
        [6688, 6740, 1],
        [6823, 6917, 94],
        [6918, 6963, 1],
        [6981, 6988, 1],
        [7043, 7072, 1],
        [7086, 7087, 1],
        [7098, 7141, 1],
        [7168, 7203, 1],
        [7245, 7247, 1],
        [7258, 7293, 1],
        [7296, 7304, 1],
        [7312, 7354, 1],
        [7357, 7359, 1],
        [7401, 7404, 1],
        [7406, 7411, 1],
        [7413, 7414, 1],
        [7418, 7424, 6],
        [7425, 7615, 1],
        [7680, 7957, 1],
        [7960, 7965, 1],
        [7968, 8005, 1],
        [8008, 8013, 1],
        [8016, 8023, 1],
        [8025, 8031, 2],
        [8032, 8061, 1],
        [8064, 8116, 1],
        [8118, 8124, 1],
        [8126, 8130, 4],
        [8131, 8132, 1],
        [8134, 8140, 1],
        [8144, 8147, 1],
        [8150, 8155, 1],
        [8160, 8172, 1],
        [8178, 8180, 1],
        [8182, 8188, 1],
        [8305, 8319, 14],
        [8336, 8348, 1],
        [8450, 8455, 5],
        [8458, 8467, 1],
        [8469, 8473, 4],
        [8474, 8477, 1],
        [8484, 8490, 2],
        [8491, 8493, 1],
        [8495, 8505, 1],
        [8508, 8511, 1],
        [8517, 8521, 1],
        [8526, 8579, 53],
        [8580, 11264, 2684],
        [11265, 11492, 1],
        [11499, 11502, 1],
        [11506, 11507, 1],
        [11520, 11557, 1],
        [11559, 11565, 6],
        [11568, 11623, 1],
        [11631, 11648, 17],
        [11649, 11670, 1],
        [11680, 11686, 1],
        [11688, 11694, 1],
        [11696, 11702, 1],
        [11704, 11710, 1],
        [11712, 11718, 1],
        [11720, 11726, 1],
        [11728, 11734, 1],
        [11736, 11742, 1],
        [11823, 12293, 470],
        [12294, 12337, 43],
        [12338, 12341, 1],
        [12347, 12348, 1],
        [12353, 12438, 1],
        [12445, 12447, 1],
        [12449, 12538, 1],
        [12540, 12543, 1],
        [12549, 12591, 1],
        [12593, 12686, 1],
        [12704, 12735, 1],
        [12784, 12799, 1],
        [13312, 19903, 1],
        [19968, 42124, 1],
        [42192, 42237, 1],
        [42240, 42508, 1],
        [42512, 42527, 1],
        [42538, 42539, 1],
        [42560, 42606, 1],
        [42623, 42653, 1],
        [42656, 42725, 1],
        [42775, 42783, 1],
        [42786, 42888, 1],
        [42891, 42954, 1],
        [42960, 42961, 1],
        [42963, 42965, 2],
        [42966, 42969, 1],
        [42994, 43009, 1],
        [43011, 43013, 1],
        [43015, 43018, 1],
        [43020, 43042, 1],
        [43072, 43123, 1],
        [43138, 43187, 1],
        [43250, 43255, 1],
        [43259, 43261, 2],
        [43262, 43274, 12],
        [43275, 43301, 1],
        [43312, 43334, 1],
        [43360, 43388, 1],
        [43396, 43442, 1],
        [43471, 43488, 17],
        [43489, 43492, 1],
        [43494, 43503, 1],
        [43514, 43518, 1],
        [43520, 43560, 1],
        [43584, 43586, 1],
        [43588, 43595, 1],
        [43616, 43638, 1],
        [43642, 43646, 4],
        [43647, 43695, 1],
        [43697, 43701, 4],
        [43702, 43705, 3],
        [43706, 43709, 1],
        [43712, 43714, 2],
        [43739, 43741, 1],
        [43744, 43754, 1],
        [43762, 43764, 1],
        [43777, 43782, 1],
        [43785, 43790, 1],
        [43793, 43798, 1],
        [43808, 43814, 1],
        [43816, 43822, 1],
        [43824, 43866, 1],
        [43868, 43881, 1],
        [43888, 44002, 1],
        [44032, 55203, 1],
        [55216, 55238, 1],
        [55243, 55291, 1],
        [63744, 64109, 1],
        [64112, 64217, 1],
        [64256, 64262, 1],
        [64275, 64279, 1],
        [64285, 64287, 2],
        [64288, 64296, 1],
        [64298, 64310, 1],
        [64312, 64316, 1],
        [64318, 64320, 2],
        [64321, 64323, 2],
        [64324, 64326, 2],
        [64327, 64433, 1],
        [64467, 64829, 1],
        [64848, 64911, 1],
        [64914, 64967, 1],
        [65008, 65019, 1],
        [65136, 65140, 1],
        [65142, 65276, 1],
        [65313, 65338, 1],
        [65345, 65370, 1],
        [65382, 65470, 1],
        [65474, 65479, 1],
        [65482, 65487, 1],
        [65490, 65495, 1],
        [65498, 65500, 1],
        [65536, 65547, 1],
        [65549, 65574, 1],
        [65576, 65594, 1],
        [65596, 65597, 1],
        [65599, 65613, 1],
        [65616, 65629, 1],
        [65664, 65786, 1],
        [66176, 66204, 1],
        [66208, 66256, 1],
        [66304, 66335, 1],
        [66349, 66368, 1],
        [66370, 66377, 1],
        [66384, 66421, 1],
        [66432, 66461, 1],
        [66464, 66499, 1],
        [66504, 66511, 1],
        [66560, 66717, 1],
        [66736, 66771, 1],
        [66776, 66811, 1],
        [66816, 66855, 1],
        [66864, 66915, 1],
        [66928, 66938, 1],
        [66940, 66954, 1],
        [66956, 66962, 1],
        [66964, 66965, 1],
        [66967, 66977, 1],
        [66979, 66993, 1],
        [66995, 67001, 1],
        [67003, 67004, 1],
        [67072, 67382, 1],
        [67392, 67413, 1],
        [67424, 67431, 1],
        [67456, 67461, 1],
        [67463, 67504, 1],
        [67506, 67514, 1],
        [67584, 67589, 1],
        [67592, 67594, 2],
        [67595, 67637, 1],
        [67639, 67640, 1],
        [67644, 67647, 3],
        [67648, 67669, 1],
        [67680, 67702, 1],
        [67712, 67742, 1],
        [67808, 67826, 1],
        [67828, 67829, 1],
        [67840, 67861, 1],
        [67872, 67897, 1],
        [67968, 68023, 1],
        [68030, 68031, 1],
        [68096, 68112, 16],
        [68113, 68115, 1],
        [68117, 68119, 1],
        [68121, 68149, 1],
        [68192, 68220, 1],
        [68224, 68252, 1],
        [68288, 68295, 1],
        [68297, 68324, 1],
        [68352, 68405, 1],
        [68416, 68437, 1],
        [68448, 68466, 1],
        [68480, 68497, 1],
        [68608, 68680, 1],
        [68736, 68786, 1],
        [68800, 68850, 1],
        [68864, 68899, 1],
        [69248, 69289, 1],
        [69296, 69297, 1],
        [69376, 69404, 1],
        [69415, 69424, 9],
        [69425, 69445, 1],
        [69488, 69505, 1],
        [69552, 69572, 1],
        [69600, 69622, 1],
        [69635, 69687, 1],
        [69745, 69746, 1],
        [69749, 69763, 14],
        [69764, 69807, 1],
        [69840, 69864, 1],
        [69891, 69926, 1],
        [69956, 69959, 3],
        [69968, 70002, 1],
        [70006, 70019, 13],
        [70020, 70066, 1],
        [70081, 70084, 1],
        [70106, 70108, 2],
        [70144, 70161, 1],
        [70163, 70187, 1],
        [70207, 70208, 1],
        [70272, 70278, 1],
        [70280, 70282, 2],
        [70283, 70285, 1],
        [70287, 70301, 1],
        [70303, 70312, 1],
        [70320, 70366, 1],
        [70405, 70412, 1],
        [70415, 70416, 1],
        [70419, 70440, 1],
        [70442, 70448, 1],
        [70450, 70451, 1],
        [70453, 70457, 1],
        [70461, 70480, 19],
        [70493, 70497, 1],
        [70656, 70708, 1],
        [70727, 70730, 1],
        [70751, 70753, 1],
        [70784, 70831, 1],
        [70852, 70853, 1],
        [70855, 71040, 185],
        [71041, 71086, 1],
        [71128, 71131, 1],
        [71168, 71215, 1],
        [71236, 71296, 60],
        [71297, 71338, 1],
        [71352, 71424, 72],
        [71425, 71450, 1],
        [71488, 71494, 1],
        [71680, 71723, 1],
        [71840, 71903, 1],
        [71935, 71942, 1],
        [71945, 71948, 3],
        [71949, 71955, 1],
        [71957, 71958, 1],
        [71960, 71983, 1],
        [71999, 72001, 2],
        [72096, 72103, 1],
        [72106, 72144, 1],
        [72161, 72163, 2],
        [72192, 72203, 11],
        [72204, 72242, 1],
        [72250, 72272, 22],
        [72284, 72329, 1],
        [72349, 72368, 19],
        [72369, 72440, 1],
        [72704, 72712, 1],
        [72714, 72750, 1],
        [72768, 72818, 50],
        [72819, 72847, 1],
        [72960, 72966, 1],
        [72968, 72969, 1],
        [72971, 73008, 1],
        [73030, 73056, 26],
        [73057, 73061, 1],
        [73063, 73064, 1],
        [73066, 73097, 1],
        [73112, 73440, 328],
        [73441, 73458, 1],
        [73474, 73476, 2],
        [73477, 73488, 1],
        [73490, 73523, 1],
        [73648, 73728, 80],
        [73729, 74649, 1],
        [74880, 75075, 1],
        [77712, 77808, 1],
        [77824, 78895, 1],
        [78913, 78918, 1],
        [82944, 83526, 1],
        [92160, 92728, 1],
        [92736, 92766, 1],
        [92784, 92862, 1],
        [92880, 92909, 1],
        [92928, 92975, 1],
        [92992, 92995, 1],
        [93027, 93047, 1],
        [93053, 93071, 1],
        [93760, 93823, 1],
        [93952, 94026, 1],
        [94032, 94099, 67],
        [94100, 94111, 1],
        [94176, 94177, 1],
        [94179, 94208, 29],
        [94209, 100343, 1],
        [100352, 101589, 1],
        [101632, 101640, 1],
        [110576, 110579, 1],
        [110581, 110587, 1],
        [110589, 110590, 1],
        [110592, 110882, 1],
        [110898, 110928, 30],
        [110929, 110930, 1],
        [110933, 110948, 15],
        [110949, 110951, 1],
        [110960, 111355, 1],
        [113664, 113770, 1],
        [113776, 113788, 1],
        [113792, 113800, 1],
        [113808, 113817, 1],
        [119808, 119892, 1],
        [119894, 119964, 1],
        [119966, 119967, 1],
        [119970, 119973, 3],
        [119974, 119977, 3],
        [119978, 119980, 1],
        [119982, 119993, 1],
        [119995, 119997, 2],
        [119998, 120003, 1],
        [120005, 120069, 1],
        [120071, 120074, 1],
        [120077, 120084, 1],
        [120086, 120092, 1],
        [120094, 120121, 1],
        [120123, 120126, 1],
        [120128, 120132, 1],
        [120134, 120138, 4],
        [120139, 120144, 1],
        [120146, 120485, 1],
        [120488, 120512, 1],
        [120514, 120538, 1],
        [120540, 120570, 1],
        [120572, 120596, 1],
        [120598, 120628, 1],
        [120630, 120654, 1],
        [120656, 120686, 1],
        [120688, 120712, 1],
        [120714, 120744, 1],
        [120746, 120770, 1],
        [120772, 120779, 1],
        [122624, 122654, 1],
        [122661, 122666, 1],
        [122928, 122989, 1],
        [123136, 123180, 1],
        [123191, 123197, 1],
        [123214, 123536, 322],
        [123537, 123565, 1],
        [123584, 123627, 1],
        [124112, 124139, 1],
        [124896, 124902, 1],
        [124904, 124907, 1],
        [124909, 124910, 1],
        [124912, 124926, 1],
        [124928, 125124, 1],
        [125184, 125251, 1],
        [125259, 126464, 1205],
        [126465, 126467, 1],
        [126469, 126495, 1],
        [126497, 126498, 1],
        [126500, 126503, 3],
        [126505, 126514, 1],
        [126516, 126519, 1],
        [126521, 126523, 2],
        [126530, 126535, 5],
        [126537, 126541, 2],
        [126542, 126543, 1],
        [126545, 126546, 1],
        [126548, 126551, 3],
        [126553, 126561, 2],
        [126562, 126564, 2],
        [126567, 126570, 1],
        [126572, 126578, 1],
        [126580, 126583, 1],
        [126585, 126588, 1],
        [126590, 126592, 2],
        [126593, 126601, 1],
        [126603, 126619, 1],
        [126625, 126627, 1],
        [126629, 126633, 1],
        [126635, 126651, 1],
        [131072, 173791, 1],
        [173824, 177977, 1],
        [177984, 178205, 1],
        [178208, 183969, 1],
        [183984, 191456, 1],
        [191472, 192093, 1],
        [194560, 195101, 1],
        [196608, 201546, 1],
        [201552, 205743, 1],
      ]
      static foldL = [[837, 837, 1]]
      static Ll = [
        [97, 122, 1],
        [181, 223, 42],
        [224, 246, 1],
        [248, 255, 1],
        [257, 311, 2],
        [312, 328, 2],
        [329, 375, 2],
        [378, 382, 2],
        [383, 384, 1],
        [387, 389, 2],
        [392, 396, 4],
        [397, 402, 5],
        [405, 409, 4],
        [410, 411, 1],
        [414, 417, 3],
        [419, 421, 2],
        [424, 426, 2],
        [427, 429, 2],
        [432, 436, 4],
        [438, 441, 3],
        [442, 445, 3],
        [446, 447, 1],
        [454, 460, 3],
        [462, 476, 2],
        [477, 495, 2],
        [496, 499, 3],
        [501, 505, 4],
        [507, 563, 2],
        [564, 569, 1],
        [572, 575, 3],
        [576, 578, 2],
        [583, 591, 2],
        [592, 659, 1],
        [661, 687, 1],
        [881, 883, 2],
        [887, 891, 4],
        [892, 893, 1],
        [912, 940, 28],
        [941, 974, 1],
        [976, 977, 1],
        [981, 983, 1],
        [985, 1007, 2],
        [1008, 1011, 1],
        [1013, 1019, 3],
        [1020, 1072, 52],
        [1073, 1119, 1],
        [1121, 1153, 2],
        [1163, 1215, 2],
        [1218, 1230, 2],
        [1231, 1327, 2],
        [1376, 1416, 1],
        [4304, 4346, 1],
        [4349, 4351, 1],
        [5112, 5117, 1],
        [7296, 7304, 1],
        [7424, 7467, 1],
        [7531, 7543, 1],
        [7545, 7578, 1],
        [7681, 7829, 2],
        [7830, 7837, 1],
        [7839, 7935, 2],
        [7936, 7943, 1],
        [7952, 7957, 1],
        [7968, 7975, 1],
        [7984, 7991, 1],
        [8e3, 8005, 1],
        [8016, 8023, 1],
        [8032, 8039, 1],
        [8048, 8061, 1],
        [8064, 8071, 1],
        [8080, 8087, 1],
        [8096, 8103, 1],
        [8112, 8116, 1],
        [8118, 8119, 1],
        [8126, 8130, 4],
        [8131, 8132, 1],
        [8134, 8135, 1],
        [8144, 8147, 1],
        [8150, 8151, 1],
        [8160, 8167, 1],
        [8178, 8180, 1],
        [8182, 8183, 1],
        [8458, 8462, 4],
        [8463, 8467, 4],
        [8495, 8505, 5],
        [8508, 8509, 1],
        [8518, 8521, 1],
        [8526, 8580, 54],
        [11312, 11359, 1],
        [11361, 11365, 4],
        [11366, 11372, 2],
        [11377, 11379, 2],
        [11380, 11382, 2],
        [11383, 11387, 1],
        [11393, 11491, 2],
        [11492, 11500, 8],
        [11502, 11507, 5],
        [11520, 11557, 1],
        [11559, 11565, 6],
        [42561, 42605, 2],
        [42625, 42651, 2],
        [42787, 42799, 2],
        [42800, 42801, 1],
        [42803, 42865, 2],
        [42866, 42872, 1],
        [42874, 42876, 2],
        [42879, 42887, 2],
        [42892, 42894, 2],
        [42897, 42899, 2],
        [42900, 42901, 1],
        [42903, 42921, 2],
        [42927, 42933, 6],
        [42935, 42947, 2],
        [42952, 42954, 2],
        [42961, 42969, 2],
        [42998, 43002, 4],
        [43824, 43866, 1],
        [43872, 43880, 1],
        [43888, 43967, 1],
        [64256, 64262, 1],
        [64275, 64279, 1],
        [65345, 65370, 1],
        [66600, 66639, 1],
        [66776, 66811, 1],
        [66967, 66977, 1],
        [66979, 66993, 1],
        [66995, 67001, 1],
        [67003, 67004, 1],
        [68800, 68850, 1],
        [71872, 71903, 1],
        [93792, 93823, 1],
        [119834, 119859, 1],
        [119886, 119892, 1],
        [119894, 119911, 1],
        [119938, 119963, 1],
        [119990, 119993, 1],
        [119995, 119997, 2],
        [119998, 120003, 1],
        [120005, 120015, 1],
        [120042, 120067, 1],
        [120094, 120119, 1],
        [120146, 120171, 1],
        [120198, 120223, 1],
        [120250, 120275, 1],
        [120302, 120327, 1],
        [120354, 120379, 1],
        [120406, 120431, 1],
        [120458, 120485, 1],
        [120514, 120538, 1],
        [120540, 120545, 1],
        [120572, 120596, 1],
        [120598, 120603, 1],
        [120630, 120654, 1],
        [120656, 120661, 1],
        [120688, 120712, 1],
        [120714, 120719, 1],
        [120746, 120770, 1],
        [120772, 120777, 1],
        [120779, 122624, 1845],
        [122625, 122633, 1],
        [122635, 122654, 1],
        [122661, 122666, 1],
        [125218, 125251, 1],
      ]
      static foldLl = [
        [65, 90, 1],
        [192, 214, 1],
        [216, 222, 1],
        [256, 302, 2],
        [306, 310, 2],
        [313, 327, 2],
        [330, 376, 2],
        [377, 381, 2],
        [385, 386, 1],
        [388, 390, 2],
        [391, 393, 2],
        [394, 395, 1],
        [398, 401, 1],
        [403, 404, 1],
        [406, 408, 1],
        [412, 413, 1],
        [415, 416, 1],
        [418, 422, 2],
        [423, 425, 2],
        [428, 430, 2],
        [431, 433, 2],
        [434, 435, 1],
        [437, 439, 2],
        [440, 444, 4],
        [452, 453, 1],
        [455, 456, 1],
        [458, 459, 1],
        [461, 475, 2],
        [478, 494, 2],
        [497, 498, 1],
        [500, 502, 2],
        [503, 504, 1],
        [506, 562, 2],
        [570, 571, 1],
        [573, 574, 1],
        [577, 579, 2],
        [580, 582, 1],
        [584, 590, 2],
        [837, 880, 43],
        [882, 886, 4],
        [895, 902, 7],
        [904, 906, 1],
        [908, 910, 2],
        [911, 913, 2],
        [914, 929, 1],
        [931, 939, 1],
        [975, 984, 9],
        [986, 1006, 2],
        [1012, 1015, 3],
        [1017, 1018, 1],
        [1021, 1071, 1],
        [1120, 1152, 2],
        [1162, 1216, 2],
        [1217, 1229, 2],
        [1232, 1326, 2],
        [1329, 1366, 1],
        [4256, 4293, 1],
        [4295, 4301, 6],
        [5024, 5109, 1],
        [7312, 7354, 1],
        [7357, 7359, 1],
        [7680, 7828, 2],
        [7838, 7934, 2],
        [7944, 7951, 1],
        [7960, 7965, 1],
        [7976, 7983, 1],
        [7992, 7999, 1],
        [8008, 8013, 1],
        [8025, 8031, 2],
        [8040, 8047, 1],
        [8072, 8079, 1],
        [8088, 8095, 1],
        [8104, 8111, 1],
        [8120, 8124, 1],
        [8136, 8140, 1],
        [8152, 8155, 1],
        [8168, 8172, 1],
        [8184, 8188, 1],
        [8486, 8490, 4],
        [8491, 8498, 7],
        [8579, 11264, 2685],
        [11265, 11311, 1],
        [11360, 11362, 2],
        [11363, 11364, 1],
        [11367, 11373, 2],
        [11374, 11376, 1],
        [11378, 11381, 3],
        [11390, 11392, 1],
        [11394, 11490, 2],
        [11499, 11501, 2],
        [11506, 42560, 31054],
        [42562, 42604, 2],
        [42624, 42650, 2],
        [42786, 42798, 2],
        [42802, 42862, 2],
        [42873, 42877, 2],
        [42878, 42886, 2],
        [42891, 42893, 2],
        [42896, 42898, 2],
        [42902, 42922, 2],
        [42923, 42926, 1],
        [42928, 42932, 1],
        [42934, 42948, 2],
        [42949, 42951, 1],
        [42953, 42960, 7],
        [42966, 42968, 2],
        [42997, 65313, 22316],
        [65314, 65338, 1],
        [66560, 66599, 1],
        [66736, 66771, 1],
        [66928, 66938, 1],
        [66940, 66954, 1],
        [66956, 66962, 1],
        [66964, 66965, 1],
        [68736, 68786, 1],
        [71840, 71871, 1],
        [93760, 93791, 1],
        [125184, 125217, 1],
      ]
      static Lm = [
        [688, 705, 1],
        [710, 721, 1],
        [736, 740, 1],
        [748, 750, 2],
        [884, 890, 6],
        [1369, 1600, 231],
        [1765, 1766, 1],
        [2036, 2037, 1],
        [2042, 2074, 32],
        [2084, 2088, 4],
        [2249, 2417, 168],
        [3654, 3782, 128],
        [4348, 6103, 1755],
        [6211, 6823, 612],
        [7288, 7293, 1],
        [7468, 7530, 1],
        [7544, 7579, 35],
        [7580, 7615, 1],
        [8305, 8319, 14],
        [8336, 8348, 1],
        [11388, 11389, 1],
        [11631, 11823, 192],
        [12293, 12337, 44],
        [12338, 12341, 1],
        [12347, 12445, 98],
        [12446, 12540, 94],
        [12541, 12542, 1],
        [40981, 42232, 1251],
        [42233, 42237, 1],
        [42508, 42623, 115],
        [42652, 42653, 1],
        [42775, 42783, 1],
        [42864, 42888, 24],
        [42994, 42996, 1],
        [43e3, 43001, 1],
        [43471, 43494, 23],
        [43632, 43741, 109],
        [43763, 43764, 1],
        [43868, 43871, 1],
        [43881, 65392, 21511],
        [65438, 65439, 1],
        [67456, 67461, 1],
        [67463, 67504, 1],
        [67506, 67514, 1],
        [92992, 92995, 1],
        [94099, 94111, 1],
        [94176, 94177, 1],
        [94179, 110576, 16397],
        [110577, 110579, 1],
        [110581, 110587, 1],
        [110589, 110590, 1],
        [122928, 122989, 1],
        [123191, 123197, 1],
        [124139, 125259, 1120],
      ]
      static Lo = [
        [170, 186, 16],
        [443, 448, 5],
        [449, 451, 1],
        [660, 1488, 828],
        [1489, 1514, 1],
        [1519, 1522, 1],
        [1568, 1599, 1],
        [1601, 1610, 1],
        [1646, 1647, 1],
        [1649, 1747, 1],
        [1749, 1774, 25],
        [1775, 1786, 11],
        [1787, 1788, 1],
        [1791, 1808, 17],
        [1810, 1839, 1],
        [1869, 1957, 1],
        [1969, 1994, 25],
        [1995, 2026, 1],
        [2048, 2069, 1],
        [2112, 2136, 1],
        [2144, 2154, 1],
        [2160, 2183, 1],
        [2185, 2190, 1],
        [2208, 2248, 1],
        [2308, 2361, 1],
        [2365, 2384, 19],
        [2392, 2401, 1],
        [2418, 2432, 1],
        [2437, 2444, 1],
        [2447, 2448, 1],
        [2451, 2472, 1],
        [2474, 2480, 1],
        [2482, 2486, 4],
        [2487, 2489, 1],
        [2493, 2510, 17],
        [2524, 2525, 1],
        [2527, 2529, 1],
        [2544, 2545, 1],
        [2556, 2565, 9],
        [2566, 2570, 1],
        [2575, 2576, 1],
        [2579, 2600, 1],
        [2602, 2608, 1],
        [2610, 2611, 1],
        [2613, 2614, 1],
        [2616, 2617, 1],
        [2649, 2652, 1],
        [2654, 2674, 20],
        [2675, 2676, 1],
        [2693, 2701, 1],
        [2703, 2705, 1],
        [2707, 2728, 1],
        [2730, 2736, 1],
        [2738, 2739, 1],
        [2741, 2745, 1],
        [2749, 2768, 19],
        [2784, 2785, 1],
        [2809, 2821, 12],
        [2822, 2828, 1],
        [2831, 2832, 1],
        [2835, 2856, 1],
        [2858, 2864, 1],
        [2866, 2867, 1],
        [2869, 2873, 1],
        [2877, 2908, 31],
        [2909, 2911, 2],
        [2912, 2913, 1],
        [2929, 2947, 18],
        [2949, 2954, 1],
        [2958, 2960, 1],
        [2962, 2965, 1],
        [2969, 2970, 1],
        [2972, 2974, 2],
        [2975, 2979, 4],
        [2980, 2984, 4],
        [2985, 2986, 1],
        [2990, 3001, 1],
        [3024, 3077, 53],
        [3078, 3084, 1],
        [3086, 3088, 1],
        [3090, 3112, 1],
        [3114, 3129, 1],
        [3133, 3160, 27],
        [3161, 3162, 1],
        [3165, 3168, 3],
        [3169, 3200, 31],
        [3205, 3212, 1],
        [3214, 3216, 1],
        [3218, 3240, 1],
        [3242, 3251, 1],
        [3253, 3257, 1],
        [3261, 3293, 32],
        [3294, 3296, 2],
        [3297, 3313, 16],
        [3314, 3332, 18],
        [3333, 3340, 1],
        [3342, 3344, 1],
        [3346, 3386, 1],
        [3389, 3406, 17],
        [3412, 3414, 1],
        [3423, 3425, 1],
        [3450, 3455, 1],
        [3461, 3478, 1],
        [3482, 3505, 1],
        [3507, 3515, 1],
        [3517, 3520, 3],
        [3521, 3526, 1],
        [3585, 3632, 1],
        [3634, 3635, 1],
        [3648, 3653, 1],
        [3713, 3714, 1],
        [3716, 3718, 2],
        [3719, 3722, 1],
        [3724, 3747, 1],
        [3749, 3751, 2],
        [3752, 3760, 1],
        [3762, 3763, 1],
        [3773, 3776, 3],
        [3777, 3780, 1],
        [3804, 3807, 1],
        [3840, 3904, 64],
        [3905, 3911, 1],
        [3913, 3948, 1],
        [3976, 3980, 1],
        [4096, 4138, 1],
        [4159, 4176, 17],
        [4177, 4181, 1],
        [4186, 4189, 1],
        [4193, 4197, 4],
        [4198, 4206, 8],
        [4207, 4208, 1],
        [4213, 4225, 1],
        [4238, 4352, 114],
        [4353, 4680, 1],
        [4682, 4685, 1],
        [4688, 4694, 1],
        [4696, 4698, 2],
        [4699, 4701, 1],
        [4704, 4744, 1],
        [4746, 4749, 1],
        [4752, 4784, 1],
        [4786, 4789, 1],
        [4792, 4798, 1],
        [4800, 4802, 2],
        [4803, 4805, 1],
        [4808, 4822, 1],
        [4824, 4880, 1],
        [4882, 4885, 1],
        [4888, 4954, 1],
        [4992, 5007, 1],
        [5121, 5740, 1],
        [5743, 5759, 1],
        [5761, 5786, 1],
        [5792, 5866, 1],
        [5873, 5880, 1],
        [5888, 5905, 1],
        [5919, 5937, 1],
        [5952, 5969, 1],
        [5984, 5996, 1],
        [5998, 6e3, 1],
        [6016, 6067, 1],
        [6108, 6176, 68],
        [6177, 6210, 1],
        [6212, 6264, 1],
        [6272, 6276, 1],
        [6279, 6312, 1],
        [6314, 6320, 6],
        [6321, 6389, 1],
        [6400, 6430, 1],
        [6480, 6509, 1],
        [6512, 6516, 1],
        [6528, 6571, 1],
        [6576, 6601, 1],
        [6656, 6678, 1],
        [6688, 6740, 1],
        [6917, 6963, 1],
        [6981, 6988, 1],
        [7043, 7072, 1],
        [7086, 7087, 1],
        [7098, 7141, 1],
        [7168, 7203, 1],
        [7245, 7247, 1],
        [7258, 7287, 1],
        [7401, 7404, 1],
        [7406, 7411, 1],
        [7413, 7414, 1],
        [7418, 8501, 1083],
        [8502, 8504, 1],
        [11568, 11623, 1],
        [11648, 11670, 1],
        [11680, 11686, 1],
        [11688, 11694, 1],
        [11696, 11702, 1],
        [11704, 11710, 1],
        [11712, 11718, 1],
        [11720, 11726, 1],
        [11728, 11734, 1],
        [11736, 11742, 1],
        [12294, 12348, 54],
        [12353, 12438, 1],
        [12447, 12449, 2],
        [12450, 12538, 1],
        [12543, 12549, 6],
        [12550, 12591, 1],
        [12593, 12686, 1],
        [12704, 12735, 1],
        [12784, 12799, 1],
        [13312, 19903, 1],
        [19968, 40980, 1],
        [40982, 42124, 1],
        [42192, 42231, 1],
        [42240, 42507, 1],
        [42512, 42527, 1],
        [42538, 42539, 1],
        [42606, 42656, 50],
        [42657, 42725, 1],
        [42895, 42999, 104],
        [43003, 43009, 1],
        [43011, 43013, 1],
        [43015, 43018, 1],
        [43020, 43042, 1],
        [43072, 43123, 1],
        [43138, 43187, 1],
        [43250, 43255, 1],
        [43259, 43261, 2],
        [43262, 43274, 12],
        [43275, 43301, 1],
        [43312, 43334, 1],
        [43360, 43388, 1],
        [43396, 43442, 1],
        [43488, 43492, 1],
        [43495, 43503, 1],
        [43514, 43518, 1],
        [43520, 43560, 1],
        [43584, 43586, 1],
        [43588, 43595, 1],
        [43616, 43631, 1],
        [43633, 43638, 1],
        [43642, 43646, 4],
        [43647, 43695, 1],
        [43697, 43701, 4],
        [43702, 43705, 3],
        [43706, 43709, 1],
        [43712, 43714, 2],
        [43739, 43740, 1],
        [43744, 43754, 1],
        [43762, 43777, 15],
        [43778, 43782, 1],
        [43785, 43790, 1],
        [43793, 43798, 1],
        [43808, 43814, 1],
        [43816, 43822, 1],
        [43968, 44002, 1],
        [44032, 55203, 1],
        [55216, 55238, 1],
        [55243, 55291, 1],
        [63744, 64109, 1],
        [64112, 64217, 1],
        [64285, 64287, 2],
        [64288, 64296, 1],
        [64298, 64310, 1],
        [64312, 64316, 1],
        [64318, 64320, 2],
        [64321, 64323, 2],
        [64324, 64326, 2],
        [64327, 64433, 1],
        [64467, 64829, 1],
        [64848, 64911, 1],
        [64914, 64967, 1],
        [65008, 65019, 1],
        [65136, 65140, 1],
        [65142, 65276, 1],
        [65382, 65391, 1],
        [65393, 65437, 1],
        [65440, 65470, 1],
        [65474, 65479, 1],
        [65482, 65487, 1],
        [65490, 65495, 1],
        [65498, 65500, 1],
        [65536, 65547, 1],
        [65549, 65574, 1],
        [65576, 65594, 1],
        [65596, 65597, 1],
        [65599, 65613, 1],
        [65616, 65629, 1],
        [65664, 65786, 1],
        [66176, 66204, 1],
        [66208, 66256, 1],
        [66304, 66335, 1],
        [66349, 66368, 1],
        [66370, 66377, 1],
        [66384, 66421, 1],
        [66432, 66461, 1],
        [66464, 66499, 1],
        [66504, 66511, 1],
        [66640, 66717, 1],
        [66816, 66855, 1],
        [66864, 66915, 1],
        [67072, 67382, 1],
        [67392, 67413, 1],
        [67424, 67431, 1],
        [67584, 67589, 1],
        [67592, 67594, 2],
        [67595, 67637, 1],
        [67639, 67640, 1],
        [67644, 67647, 3],
        [67648, 67669, 1],
        [67680, 67702, 1],
        [67712, 67742, 1],
        [67808, 67826, 1],
        [67828, 67829, 1],
        [67840, 67861, 1],
        [67872, 67897, 1],
        [67968, 68023, 1],
        [68030, 68031, 1],
        [68096, 68112, 16],
        [68113, 68115, 1],
        [68117, 68119, 1],
        [68121, 68149, 1],
        [68192, 68220, 1],
        [68224, 68252, 1],
        [68288, 68295, 1],
        [68297, 68324, 1],
        [68352, 68405, 1],
        [68416, 68437, 1],
        [68448, 68466, 1],
        [68480, 68497, 1],
        [68608, 68680, 1],
        [68864, 68899, 1],
        [69248, 69289, 1],
        [69296, 69297, 1],
        [69376, 69404, 1],
        [69415, 69424, 9],
        [69425, 69445, 1],
        [69488, 69505, 1],
        [69552, 69572, 1],
        [69600, 69622, 1],
        [69635, 69687, 1],
        [69745, 69746, 1],
        [69749, 69763, 14],
        [69764, 69807, 1],
        [69840, 69864, 1],
        [69891, 69926, 1],
        [69956, 69959, 3],
        [69968, 70002, 1],
        [70006, 70019, 13],
        [70020, 70066, 1],
        [70081, 70084, 1],
        [70106, 70108, 2],
        [70144, 70161, 1],
        [70163, 70187, 1],
        [70207, 70208, 1],
        [70272, 70278, 1],
        [70280, 70282, 2],
        [70283, 70285, 1],
        [70287, 70301, 1],
        [70303, 70312, 1],
        [70320, 70366, 1],
        [70405, 70412, 1],
        [70415, 70416, 1],
        [70419, 70440, 1],
        [70442, 70448, 1],
        [70450, 70451, 1],
        [70453, 70457, 1],
        [70461, 70480, 19],
        [70493, 70497, 1],
        [70656, 70708, 1],
        [70727, 70730, 1],
        [70751, 70753, 1],
        [70784, 70831, 1],
        [70852, 70853, 1],
        [70855, 71040, 185],
        [71041, 71086, 1],
        [71128, 71131, 1],
        [71168, 71215, 1],
        [71236, 71296, 60],
        [71297, 71338, 1],
        [71352, 71424, 72],
        [71425, 71450, 1],
        [71488, 71494, 1],
        [71680, 71723, 1],
        [71935, 71942, 1],
        [71945, 71948, 3],
        [71949, 71955, 1],
        [71957, 71958, 1],
        [71960, 71983, 1],
        [71999, 72001, 2],
        [72096, 72103, 1],
        [72106, 72144, 1],
        [72161, 72163, 2],
        [72192, 72203, 11],
        [72204, 72242, 1],
        [72250, 72272, 22],
        [72284, 72329, 1],
        [72349, 72368, 19],
        [72369, 72440, 1],
        [72704, 72712, 1],
        [72714, 72750, 1],
        [72768, 72818, 50],
        [72819, 72847, 1],
        [72960, 72966, 1],
        [72968, 72969, 1],
        [72971, 73008, 1],
        [73030, 73056, 26],
        [73057, 73061, 1],
        [73063, 73064, 1],
        [73066, 73097, 1],
        [73112, 73440, 328],
        [73441, 73458, 1],
        [73474, 73476, 2],
        [73477, 73488, 1],
        [73490, 73523, 1],
        [73648, 73728, 80],
        [73729, 74649, 1],
        [74880, 75075, 1],
        [77712, 77808, 1],
        [77824, 78895, 1],
        [78913, 78918, 1],
        [82944, 83526, 1],
        [92160, 92728, 1],
        [92736, 92766, 1],
        [92784, 92862, 1],
        [92880, 92909, 1],
        [92928, 92975, 1],
        [93027, 93047, 1],
        [93053, 93071, 1],
        [93952, 94026, 1],
        [94032, 94208, 176],
        [94209, 100343, 1],
        [100352, 101589, 1],
        [101632, 101640, 1],
        [110592, 110882, 1],
        [110898, 110928, 30],
        [110929, 110930, 1],
        [110933, 110948, 15],
        [110949, 110951, 1],
        [110960, 111355, 1],
        [113664, 113770, 1],
        [113776, 113788, 1],
        [113792, 113800, 1],
        [113808, 113817, 1],
        [122634, 123136, 502],
        [123137, 123180, 1],
        [123214, 123536, 322],
        [123537, 123565, 1],
        [123584, 123627, 1],
        [124112, 124138, 1],
        [124896, 124902, 1],
        [124904, 124907, 1],
        [124909, 124910, 1],
        [124912, 124926, 1],
        [124928, 125124, 1],
        [126464, 126467, 1],
        [126469, 126495, 1],
        [126497, 126498, 1],
        [126500, 126503, 3],
        [126505, 126514, 1],
        [126516, 126519, 1],
        [126521, 126523, 2],
        [126530, 126535, 5],
        [126537, 126541, 2],
        [126542, 126543, 1],
        [126545, 126546, 1],
        [126548, 126551, 3],
        [126553, 126561, 2],
        [126562, 126564, 2],
        [126567, 126570, 1],
        [126572, 126578, 1],
        [126580, 126583, 1],
        [126585, 126588, 1],
        [126590, 126592, 2],
        [126593, 126601, 1],
        [126603, 126619, 1],
        [126625, 126627, 1],
        [126629, 126633, 1],
        [126635, 126651, 1],
        [131072, 173791, 1],
        [173824, 177977, 1],
        [177984, 178205, 1],
        [178208, 183969, 1],
        [183984, 191456, 1],
        [191472, 192093, 1],
        [194560, 195101, 1],
        [196608, 201546, 1],
        [201552, 205743, 1],
      ]
      static Lt = [
        [453, 459, 3],
        [498, 8072, 7574],
        [8073, 8079, 1],
        [8088, 8095, 1],
        [8104, 8111, 1],
        [8124, 8140, 16],
        [8188, 8188, 1],
      ]
      static foldLt = [
        [452, 454, 2],
        [455, 457, 2],
        [458, 460, 2],
        [497, 499, 2],
        [8064, 8071, 1],
        [8080, 8087, 1],
        [8096, 8103, 1],
        [8115, 8131, 16],
        [8179, 8179, 1],
      ]
      static Lu = [
        [65, 90, 1],
        [192, 214, 1],
        [216, 222, 1],
        [256, 310, 2],
        [313, 327, 2],
        [330, 376, 2],
        [377, 381, 2],
        [385, 386, 1],
        [388, 390, 2],
        [391, 393, 2],
        [394, 395, 1],
        [398, 401, 1],
        [403, 404, 1],
        [406, 408, 1],
        [412, 413, 1],
        [415, 416, 1],
        [418, 422, 2],
        [423, 425, 2],
        [428, 430, 2],
        [431, 433, 2],
        [434, 435, 1],
        [437, 439, 2],
        [440, 444, 4],
        [452, 461, 3],
        [463, 475, 2],
        [478, 494, 2],
        [497, 500, 3],
        [502, 504, 1],
        [506, 562, 2],
        [570, 571, 1],
        [573, 574, 1],
        [577, 579, 2],
        [580, 582, 1],
        [584, 590, 2],
        [880, 882, 2],
        [886, 895, 9],
        [902, 904, 2],
        [905, 906, 1],
        [908, 910, 2],
        [911, 913, 2],
        [914, 929, 1],
        [931, 939, 1],
        [975, 978, 3],
        [979, 980, 1],
        [984, 1006, 2],
        [1012, 1015, 3],
        [1017, 1018, 1],
        [1021, 1071, 1],
        [1120, 1152, 2],
        [1162, 1216, 2],
        [1217, 1229, 2],
        [1232, 1326, 2],
        [1329, 1366, 1],
        [4256, 4293, 1],
        [4295, 4301, 6],
        [5024, 5109, 1],
        [7312, 7354, 1],
        [7357, 7359, 1],
        [7680, 7828, 2],
        [7838, 7934, 2],
        [7944, 7951, 1],
        [7960, 7965, 1],
        [7976, 7983, 1],
        [7992, 7999, 1],
        [8008, 8013, 1],
        [8025, 8031, 2],
        [8040, 8047, 1],
        [8120, 8123, 1],
        [8136, 8139, 1],
        [8152, 8155, 1],
        [8168, 8172, 1],
        [8184, 8187, 1],
        [8450, 8455, 5],
        [8459, 8461, 1],
        [8464, 8466, 1],
        [8469, 8473, 4],
        [8474, 8477, 1],
        [8484, 8490, 2],
        [8491, 8493, 1],
        [8496, 8499, 1],
        [8510, 8511, 1],
        [8517, 8579, 62],
        [11264, 11311, 1],
        [11360, 11362, 2],
        [11363, 11364, 1],
        [11367, 11373, 2],
        [11374, 11376, 1],
        [11378, 11381, 3],
        [11390, 11392, 1],
        [11394, 11490, 2],
        [11499, 11501, 2],
        [11506, 42560, 31054],
        [42562, 42604, 2],
        [42624, 42650, 2],
        [42786, 42798, 2],
        [42802, 42862, 2],
        [42873, 42877, 2],
        [42878, 42886, 2],
        [42891, 42893, 2],
        [42896, 42898, 2],
        [42902, 42922, 2],
        [42923, 42926, 1],
        [42928, 42932, 1],
        [42934, 42948, 2],
        [42949, 42951, 1],
        [42953, 42960, 7],
        [42966, 42968, 2],
        [42997, 65313, 22316],
        [65314, 65338, 1],
        [66560, 66599, 1],
        [66736, 66771, 1],
        [66928, 66938, 1],
        [66940, 66954, 1],
        [66956, 66962, 1],
        [66964, 66965, 1],
        [68736, 68786, 1],
        [71840, 71871, 1],
        [93760, 93791, 1],
        [119808, 119833, 1],
        [119860, 119885, 1],
        [119912, 119937, 1],
        [119964, 119966, 2],
        [119967, 119973, 3],
        [119974, 119977, 3],
        [119978, 119980, 1],
        [119982, 119989, 1],
        [120016, 120041, 1],
        [120068, 120069, 1],
        [120071, 120074, 1],
        [120077, 120084, 1],
        [120086, 120092, 1],
        [120120, 120121, 1],
        [120123, 120126, 1],
        [120128, 120132, 1],
        [120134, 120138, 4],
        [120139, 120144, 1],
        [120172, 120197, 1],
        [120224, 120249, 1],
        [120276, 120301, 1],
        [120328, 120353, 1],
        [120380, 120405, 1],
        [120432, 120457, 1],
        [120488, 120512, 1],
        [120546, 120570, 1],
        [120604, 120628, 1],
        [120662, 120686, 1],
        [120720, 120744, 1],
        [120778, 125184, 4406],
        [125185, 125217, 1],
      ]
      static Upper = this.Lu
      static foldLu = [
        [97, 122, 1],
        [181, 223, 42],
        [224, 246, 1],
        [248, 255, 1],
        [257, 303, 2],
        [307, 311, 2],
        [314, 328, 2],
        [331, 375, 2],
        [378, 382, 2],
        [383, 384, 1],
        [387, 389, 2],
        [392, 396, 4],
        [402, 405, 3],
        [409, 410, 1],
        [414, 417, 3],
        [419, 421, 2],
        [424, 429, 5],
        [432, 436, 4],
        [438, 441, 3],
        [445, 447, 2],
        [453, 454, 1],
        [456, 457, 1],
        [459, 460, 1],
        [462, 476, 2],
        [477, 495, 2],
        [498, 499, 1],
        [501, 505, 4],
        [507, 543, 2],
        [547, 563, 2],
        [572, 575, 3],
        [576, 578, 2],
        [583, 591, 2],
        [592, 596, 1],
        [598, 599, 1],
        [601, 603, 2],
        [604, 608, 4],
        [609, 613, 2],
        [614, 616, 2],
        [617, 620, 1],
        [623, 625, 2],
        [626, 629, 3],
        [637, 640, 3],
        [642, 643, 1],
        [647, 652, 1],
        [658, 669, 11],
        [670, 837, 167],
        [881, 883, 2],
        [887, 891, 4],
        [892, 893, 1],
        [940, 943, 1],
        [945, 974, 1],
        [976, 977, 1],
        [981, 983, 1],
        [985, 1007, 2],
        [1008, 1011, 1],
        [1013, 1019, 3],
        [1072, 1119, 1],
        [1121, 1153, 2],
        [1163, 1215, 2],
        [1218, 1230, 2],
        [1231, 1327, 2],
        [1377, 1414, 1],
        [4304, 4346, 1],
        [4349, 4351, 1],
        [5112, 5117, 1],
        [7296, 7304, 1],
        [7545, 7549, 4],
        [7566, 7681, 115],
        [7683, 7829, 2],
        [7835, 7841, 6],
        [7843, 7935, 2],
        [7936, 7943, 1],
        [7952, 7957, 1],
        [7968, 7975, 1],
        [7984, 7991, 1],
        [8e3, 8005, 1],
        [8017, 8023, 2],
        [8032, 8039, 1],
        [8048, 8061, 1],
        [8112, 8113, 1],
        [8126, 8144, 18],
        [8145, 8160, 15],
        [8161, 8165, 4],
        [8526, 8580, 54],
        [11312, 11359, 1],
        [11361, 11365, 4],
        [11366, 11372, 2],
        [11379, 11382, 3],
        [11393, 11491, 2],
        [11500, 11502, 2],
        [11507, 11520, 13],
        [11521, 11557, 1],
        [11559, 11565, 6],
        [42561, 42605, 2],
        [42625, 42651, 2],
        [42787, 42799, 2],
        [42803, 42863, 2],
        [42874, 42876, 2],
        [42879, 42887, 2],
        [42892, 42897, 5],
        [42899, 42900, 1],
        [42903, 42921, 2],
        [42933, 42947, 2],
        [42952, 42954, 2],
        [42961, 42967, 6],
        [42969, 42998, 29],
        [43859, 43888, 29],
        [43889, 43967, 1],
        [65345, 65370, 1],
        [66600, 66639, 1],
        [66776, 66811, 1],
        [66967, 66977, 1],
        [66979, 66993, 1],
        [66995, 67001, 1],
        [67003, 67004, 1],
        [68800, 68850, 1],
        [71872, 71903, 1],
        [93792, 93823, 1],
        [125218, 125251, 1],
      ]
      static M = [
        [768, 879, 1],
        [1155, 1161, 1],
        [1425, 1469, 1],
        [1471, 1473, 2],
        [1474, 1476, 2],
        [1477, 1479, 2],
        [1552, 1562, 1],
        [1611, 1631, 1],
        [1648, 1750, 102],
        [1751, 1756, 1],
        [1759, 1764, 1],
        [1767, 1768, 1],
        [1770, 1773, 1],
        [1809, 1840, 31],
        [1841, 1866, 1],
        [1958, 1968, 1],
        [2027, 2035, 1],
        [2045, 2070, 25],
        [2071, 2073, 1],
        [2075, 2083, 1],
        [2085, 2087, 1],
        [2089, 2093, 1],
        [2137, 2139, 1],
        [2200, 2207, 1],
        [2250, 2273, 1],
        [2275, 2307, 1],
        [2362, 2364, 1],
        [2366, 2383, 1],
        [2385, 2391, 1],
        [2402, 2403, 1],
        [2433, 2435, 1],
        [2492, 2494, 2],
        [2495, 2500, 1],
        [2503, 2504, 1],
        [2507, 2509, 1],
        [2519, 2530, 11],
        [2531, 2558, 27],
        [2561, 2563, 1],
        [2620, 2622, 2],
        [2623, 2626, 1],
        [2631, 2632, 1],
        [2635, 2637, 1],
        [2641, 2672, 31],
        [2673, 2677, 4],
        [2689, 2691, 1],
        [2748, 2750, 2],
        [2751, 2757, 1],
        [2759, 2761, 1],
        [2763, 2765, 1],
        [2786, 2787, 1],
        [2810, 2815, 1],
        [2817, 2819, 1],
        [2876, 2878, 2],
        [2879, 2884, 1],
        [2887, 2888, 1],
        [2891, 2893, 1],
        [2901, 2903, 1],
        [2914, 2915, 1],
        [2946, 3006, 60],
        [3007, 3010, 1],
        [3014, 3016, 1],
        [3018, 3021, 1],
        [3031, 3072, 41],
        [3073, 3076, 1],
        [3132, 3134, 2],
        [3135, 3140, 1],
        [3142, 3144, 1],
        [3146, 3149, 1],
        [3157, 3158, 1],
        [3170, 3171, 1],
        [3201, 3203, 1],
        [3260, 3262, 2],
        [3263, 3268, 1],
        [3270, 3272, 1],
        [3274, 3277, 1],
        [3285, 3286, 1],
        [3298, 3299, 1],
        [3315, 3328, 13],
        [3329, 3331, 1],
        [3387, 3388, 1],
        [3390, 3396, 1],
        [3398, 3400, 1],
        [3402, 3405, 1],
        [3415, 3426, 11],
        [3427, 3457, 30],
        [3458, 3459, 1],
        [3530, 3535, 5],
        [3536, 3540, 1],
        [3542, 3544, 2],
        [3545, 3551, 1],
        [3570, 3571, 1],
        [3633, 3636, 3],
        [3637, 3642, 1],
        [3655, 3662, 1],
        [3761, 3764, 3],
        [3765, 3772, 1],
        [3784, 3790, 1],
        [3864, 3865, 1],
        [3893, 3897, 2],
        [3902, 3903, 1],
        [3953, 3972, 1],
        [3974, 3975, 1],
        [3981, 3991, 1],
        [3993, 4028, 1],
        [4038, 4139, 101],
        [4140, 4158, 1],
        [4182, 4185, 1],
        [4190, 4192, 1],
        [4194, 4196, 1],
        [4199, 4205, 1],
        [4209, 4212, 1],
        [4226, 4237, 1],
        [4239, 4250, 11],
        [4251, 4253, 1],
        [4957, 4959, 1],
        [5906, 5909, 1],
        [5938, 5940, 1],
        [5970, 5971, 1],
        [6002, 6003, 1],
        [6068, 6099, 1],
        [6109, 6155, 46],
        [6156, 6157, 1],
        [6159, 6277, 118],
        [6278, 6313, 35],
        [6432, 6443, 1],
        [6448, 6459, 1],
        [6679, 6683, 1],
        [6741, 6750, 1],
        [6752, 6780, 1],
        [6783, 6832, 49],
        [6833, 6862, 1],
        [6912, 6916, 1],
        [6964, 6980, 1],
        [7019, 7027, 1],
        [7040, 7042, 1],
        [7073, 7085, 1],
        [7142, 7155, 1],
        [7204, 7223, 1],
        [7376, 7378, 1],
        [7380, 7400, 1],
        [7405, 7412, 7],
        [7415, 7417, 1],
        [7616, 7679, 1],
        [8400, 8432, 1],
        [11503, 11505, 1],
        [11647, 11744, 97],
        [11745, 11775, 1],
        [12330, 12335, 1],
        [12441, 12442, 1],
        [42607, 42610, 1],
        [42612, 42621, 1],
        [42654, 42655, 1],
        [42736, 42737, 1],
        [43010, 43014, 4],
        [43019, 43043, 24],
        [43044, 43047, 1],
        [43052, 43136, 84],
        [43137, 43188, 51],
        [43189, 43205, 1],
        [43232, 43249, 1],
        [43263, 43302, 39],
        [43303, 43309, 1],
        [43335, 43347, 1],
        [43392, 43395, 1],
        [43443, 43456, 1],
        [43493, 43561, 68],
        [43562, 43574, 1],
        [43587, 43596, 9],
        [43597, 43643, 46],
        [43644, 43645, 1],
        [43696, 43698, 2],
        [43699, 43700, 1],
        [43703, 43704, 1],
        [43710, 43711, 1],
        [43713, 43755, 42],
        [43756, 43759, 1],
        [43765, 43766, 1],
        [44003, 44010, 1],
        [44012, 44013, 1],
        [64286, 65024, 738],
        [65025, 65039, 1],
        [65056, 65071, 1],
        [66045, 66272, 227],
        [66422, 66426, 1],
        [68097, 68099, 1],
        [68101, 68102, 1],
        [68108, 68111, 1],
        [68152, 68154, 1],
        [68159, 68325, 166],
        [68326, 68900, 574],
        [68901, 68903, 1],
        [69291, 69292, 1],
        [69373, 69375, 1],
        [69446, 69456, 1],
        [69506, 69509, 1],
        [69632, 69634, 1],
        [69688, 69702, 1],
        [69744, 69747, 3],
        [69748, 69759, 11],
        [69760, 69762, 1],
        [69808, 69818, 1],
        [69826, 69888, 62],
        [69889, 69890, 1],
        [69927, 69940, 1],
        [69957, 69958, 1],
        [70003, 70016, 13],
        [70017, 70018, 1],
        [70067, 70080, 1],
        [70089, 70092, 1],
        [70094, 70095, 1],
        [70188, 70199, 1],
        [70206, 70209, 3],
        [70367, 70378, 1],
        [70400, 70403, 1],
        [70459, 70460, 1],
        [70462, 70468, 1],
        [70471, 70472, 1],
        [70475, 70477, 1],
        [70487, 70498, 11],
        [70499, 70502, 3],
        [70503, 70508, 1],
        [70512, 70516, 1],
        [70709, 70726, 1],
        [70750, 70832, 82],
        [70833, 70851, 1],
        [71087, 71093, 1],
        [71096, 71104, 1],
        [71132, 71133, 1],
        [71216, 71232, 1],
        [71339, 71351, 1],
        [71453, 71467, 1],
        [71724, 71738, 1],
        [71984, 71989, 1],
        [71991, 71992, 1],
        [71995, 71998, 1],
        [72e3, 72002, 2],
        [72003, 72145, 142],
        [72146, 72151, 1],
        [72154, 72160, 1],
        [72164, 72193, 29],
        [72194, 72202, 1],
        [72243, 72249, 1],
        [72251, 72254, 1],
        [72263, 72273, 10],
        [72274, 72283, 1],
        [72330, 72345, 1],
        [72751, 72758, 1],
        [72760, 72767, 1],
        [72850, 72871, 1],
        [72873, 72886, 1],
        [73009, 73014, 1],
        [73018, 73020, 2],
        [73021, 73023, 2],
        [73024, 73029, 1],
        [73031, 73098, 67],
        [73099, 73102, 1],
        [73104, 73105, 1],
        [73107, 73111, 1],
        [73459, 73462, 1],
        [73472, 73473, 1],
        [73475, 73524, 49],
        [73525, 73530, 1],
        [73534, 73538, 1],
        [78912, 78919, 7],
        [78920, 78933, 1],
        [92912, 92916, 1],
        [92976, 92982, 1],
        [94031, 94033, 2],
        [94034, 94087, 1],
        [94095, 94098, 1],
        [94180, 94192, 12],
        [94193, 113821, 19628],
        [113822, 118528, 4706],
        [118529, 118573, 1],
        [118576, 118598, 1],
        [119141, 119145, 1],
        [119149, 119154, 1],
        [119163, 119170, 1],
        [119173, 119179, 1],
        [119210, 119213, 1],
        [119362, 119364, 1],
        [121344, 121398, 1],
        [121403, 121452, 1],
        [121461, 121476, 15],
        [121499, 121503, 1],
        [121505, 121519, 1],
        [122880, 122886, 1],
        [122888, 122904, 1],
        [122907, 122913, 1],
        [122915, 122916, 1],
        [122918, 122922, 1],
        [123023, 123184, 161],
        [123185, 123190, 1],
        [123566, 123628, 62],
        [123629, 123631, 1],
        [124140, 124143, 1],
        [125136, 125142, 1],
        [125252, 125258, 1],
        [917760, 917999, 1],
      ]
      static foldM = [
        [921, 953, 32],
        [8126, 8126, 1],
      ]
      static Mc = [
        [2307, 2363, 56],
        [2366, 2368, 1],
        [2377, 2380, 1],
        [2382, 2383, 1],
        [2434, 2435, 1],
        [2494, 2496, 1],
        [2503, 2504, 1],
        [2507, 2508, 1],
        [2519, 2563, 44],
        [2622, 2624, 1],
        [2691, 2750, 59],
        [2751, 2752, 1],
        [2761, 2763, 2],
        [2764, 2818, 54],
        [2819, 2878, 59],
        [2880, 2887, 7],
        [2888, 2891, 3],
        [2892, 2903, 11],
        [3006, 3007, 1],
        [3009, 3010, 1],
        [3014, 3016, 1],
        [3018, 3020, 1],
        [3031, 3073, 42],
        [3074, 3075, 1],
        [3137, 3140, 1],
        [3202, 3203, 1],
        [3262, 3264, 2],
        [3265, 3268, 1],
        [3271, 3272, 1],
        [3274, 3275, 1],
        [3285, 3286, 1],
        [3315, 3330, 15],
        [3331, 3390, 59],
        [3391, 3392, 1],
        [3398, 3400, 1],
        [3402, 3404, 1],
        [3415, 3458, 43],
        [3459, 3535, 76],
        [3536, 3537, 1],
        [3544, 3551, 1],
        [3570, 3571, 1],
        [3902, 3903, 1],
        [3967, 4139, 172],
        [4140, 4145, 5],
        [4152, 4155, 3],
        [4156, 4182, 26],
        [4183, 4194, 11],
        [4195, 4196, 1],
        [4199, 4205, 1],
        [4227, 4228, 1],
        [4231, 4236, 1],
        [4239, 4250, 11],
        [4251, 4252, 1],
        [5909, 5940, 31],
        [6070, 6078, 8],
        [6079, 6085, 1],
        [6087, 6088, 1],
        [6435, 6438, 1],
        [6441, 6443, 1],
        [6448, 6449, 1],
        [6451, 6456, 1],
        [6681, 6682, 1],
        [6741, 6743, 2],
        [6753, 6755, 2],
        [6756, 6765, 9],
        [6766, 6770, 1],
        [6916, 6965, 49],
        [6971, 6973, 2],
        [6974, 6977, 1],
        [6979, 6980, 1],
        [7042, 7073, 31],
        [7078, 7079, 1],
        [7082, 7143, 61],
        [7146, 7148, 1],
        [7150, 7154, 4],
        [7155, 7204, 49],
        [7205, 7211, 1],
        [7220, 7221, 1],
        [7393, 7415, 22],
        [12334, 12335, 1],
        [43043, 43044, 1],
        [43047, 43136, 89],
        [43137, 43188, 51],
        [43189, 43203, 1],
        [43346, 43347, 1],
        [43395, 43444, 49],
        [43445, 43450, 5],
        [43451, 43454, 3],
        [43455, 43456, 1],
        [43567, 43568, 1],
        [43571, 43572, 1],
        [43597, 43643, 46],
        [43645, 43755, 110],
        [43758, 43759, 1],
        [43765, 44003, 238],
        [44004, 44006, 2],
        [44007, 44009, 2],
        [44010, 44012, 2],
        [69632, 69634, 2],
        [69762, 69808, 46],
        [69809, 69810, 1],
        [69815, 69816, 1],
        [69932, 69957, 25],
        [69958, 70018, 60],
        [70067, 70069, 1],
        [70079, 70080, 1],
        [70094, 70188, 94],
        [70189, 70190, 1],
        [70194, 70195, 1],
        [70197, 70368, 171],
        [70369, 70370, 1],
        [70402, 70403, 1],
        [70462, 70463, 1],
        [70465, 70468, 1],
        [70471, 70472, 1],
        [70475, 70477, 1],
        [70487, 70498, 11],
        [70499, 70709, 210],
        [70710, 70711, 1],
        [70720, 70721, 1],
        [70725, 70832, 107],
        [70833, 70834, 1],
        [70841, 70843, 2],
        [70844, 70846, 1],
        [70849, 71087, 238],
        [71088, 71089, 1],
        [71096, 71099, 1],
        [71102, 71216, 114],
        [71217, 71218, 1],
        [71227, 71228, 1],
        [71230, 71340, 110],
        [71342, 71343, 1],
        [71350, 71456, 106],
        [71457, 71462, 5],
        [71724, 71726, 1],
        [71736, 71984, 248],
        [71985, 71989, 1],
        [71991, 71992, 1],
        [71997, 72e3, 3],
        [72002, 72145, 143],
        [72146, 72147, 1],
        [72156, 72159, 1],
        [72164, 72249, 85],
        [72279, 72280, 1],
        [72343, 72751, 408],
        [72766, 72873, 107],
        [72881, 72884, 3],
        [73098, 73102, 1],
        [73107, 73108, 1],
        [73110, 73461, 351],
        [73462, 73475, 13],
        [73524, 73525, 1],
        [73534, 73535, 1],
        [73537, 94033, 20496],
        [94034, 94087, 1],
        [94192, 94193, 1],
        [119141, 119142, 1],
        [119149, 119154, 1],
      ]
      static Me = [
        [1160, 1161, 1],
        [6846, 8413, 1567],
        [8414, 8416, 1],
        [8418, 8420, 1],
        [42608, 42610, 1],
      ]
      static Mn = [
        [768, 879, 1],
        [1155, 1159, 1],
        [1425, 1469, 1],
        [1471, 1473, 2],
        [1474, 1476, 2],
        [1477, 1479, 2],
        [1552, 1562, 1],
        [1611, 1631, 1],
        [1648, 1750, 102],
        [1751, 1756, 1],
        [1759, 1764, 1],
        [1767, 1768, 1],
        [1770, 1773, 1],
        [1809, 1840, 31],
        [1841, 1866, 1],
        [1958, 1968, 1],
        [2027, 2035, 1],
        [2045, 2070, 25],
        [2071, 2073, 1],
        [2075, 2083, 1],
        [2085, 2087, 1],
        [2089, 2093, 1],
        [2137, 2139, 1],
        [2200, 2207, 1],
        [2250, 2273, 1],
        [2275, 2306, 1],
        [2362, 2364, 2],
        [2369, 2376, 1],
        [2381, 2385, 4],
        [2386, 2391, 1],
        [2402, 2403, 1],
        [2433, 2492, 59],
        [2497, 2500, 1],
        [2509, 2530, 21],
        [2531, 2558, 27],
        [2561, 2562, 1],
        [2620, 2625, 5],
        [2626, 2631, 5],
        [2632, 2635, 3],
        [2636, 2637, 1],
        [2641, 2672, 31],
        [2673, 2677, 4],
        [2689, 2690, 1],
        [2748, 2753, 5],
        [2754, 2757, 1],
        [2759, 2760, 1],
        [2765, 2786, 21],
        [2787, 2810, 23],
        [2811, 2815, 1],
        [2817, 2876, 59],
        [2879, 2881, 2],
        [2882, 2884, 1],
        [2893, 2901, 8],
        [2902, 2914, 12],
        [2915, 2946, 31],
        [3008, 3021, 13],
        [3072, 3076, 4],
        [3132, 3134, 2],
        [3135, 3136, 1],
        [3142, 3144, 1],
        [3146, 3149, 1],
        [3157, 3158, 1],
        [3170, 3171, 1],
        [3201, 3260, 59],
        [3263, 3270, 7],
        [3276, 3277, 1],
        [3298, 3299, 1],
        [3328, 3329, 1],
        [3387, 3388, 1],
        [3393, 3396, 1],
        [3405, 3426, 21],
        [3427, 3457, 30],
        [3530, 3538, 8],
        [3539, 3540, 1],
        [3542, 3633, 91],
        [3636, 3642, 1],
        [3655, 3662, 1],
        [3761, 3764, 3],
        [3765, 3772, 1],
        [3784, 3790, 1],
        [3864, 3865, 1],
        [3893, 3897, 2],
        [3953, 3966, 1],
        [3968, 3972, 1],
        [3974, 3975, 1],
        [3981, 3991, 1],
        [3993, 4028, 1],
        [4038, 4141, 103],
        [4142, 4144, 1],
        [4146, 4151, 1],
        [4153, 4154, 1],
        [4157, 4158, 1],
        [4184, 4185, 1],
        [4190, 4192, 1],
        [4209, 4212, 1],
        [4226, 4229, 3],
        [4230, 4237, 7],
        [4253, 4957, 704],
        [4958, 4959, 1],
        [5906, 5908, 1],
        [5938, 5939, 1],
        [5970, 5971, 1],
        [6002, 6003, 1],
        [6068, 6069, 1],
        [6071, 6077, 1],
        [6086, 6089, 3],
        [6090, 6099, 1],
        [6109, 6155, 46],
        [6156, 6157, 1],
        [6159, 6277, 118],
        [6278, 6313, 35],
        [6432, 6434, 1],
        [6439, 6440, 1],
        [6450, 6457, 7],
        [6458, 6459, 1],
        [6679, 6680, 1],
        [6683, 6742, 59],
        [6744, 6750, 1],
        [6752, 6754, 2],
        [6757, 6764, 1],
        [6771, 6780, 1],
        [6783, 6832, 49],
        [6833, 6845, 1],
        [6847, 6862, 1],
        [6912, 6915, 1],
        [6964, 6966, 2],
        [6967, 6970, 1],
        [6972, 6978, 6],
        [7019, 7027, 1],
        [7040, 7041, 1],
        [7074, 7077, 1],
        [7080, 7081, 1],
        [7083, 7085, 1],
        [7142, 7144, 2],
        [7145, 7149, 4],
        [7151, 7153, 1],
        [7212, 7219, 1],
        [7222, 7223, 1],
        [7376, 7378, 1],
        [7380, 7392, 1],
        [7394, 7400, 1],
        [7405, 7412, 7],
        [7416, 7417, 1],
        [7616, 7679, 1],
        [8400, 8412, 1],
        [8417, 8421, 4],
        [8422, 8432, 1],
        [11503, 11505, 1],
        [11647, 11744, 97],
        [11745, 11775, 1],
        [12330, 12333, 1],
        [12441, 12442, 1],
        [42607, 42612, 5],
        [42613, 42621, 1],
        [42654, 42655, 1],
        [42736, 42737, 1],
        [43010, 43014, 4],
        [43019, 43045, 26],
        [43046, 43052, 6],
        [43204, 43205, 1],
        [43232, 43249, 1],
        [43263, 43302, 39],
        [43303, 43309, 1],
        [43335, 43345, 1],
        [43392, 43394, 1],
        [43443, 43446, 3],
        [43447, 43449, 1],
        [43452, 43453, 1],
        [43493, 43561, 68],
        [43562, 43566, 1],
        [43569, 43570, 1],
        [43573, 43574, 1],
        [43587, 43596, 9],
        [43644, 43696, 52],
        [43698, 43700, 1],
        [43703, 43704, 1],
        [43710, 43711, 1],
        [43713, 43756, 43],
        [43757, 43766, 9],
        [44005, 44008, 3],
        [44013, 64286, 20273],
        [65024, 65039, 1],
        [65056, 65071, 1],
        [66045, 66272, 227],
        [66422, 66426, 1],
        [68097, 68099, 1],
        [68101, 68102, 1],
        [68108, 68111, 1],
        [68152, 68154, 1],
        [68159, 68325, 166],
        [68326, 68900, 574],
        [68901, 68903, 1],
        [69291, 69292, 1],
        [69373, 69375, 1],
        [69446, 69456, 1],
        [69506, 69509, 1],
        [69633, 69688, 55],
        [69689, 69702, 1],
        [69744, 69747, 3],
        [69748, 69759, 11],
        [69760, 69761, 1],
        [69811, 69814, 1],
        [69817, 69818, 1],
        [69826, 69888, 62],
        [69889, 69890, 1],
        [69927, 69931, 1],
        [69933, 69940, 1],
        [70003, 70016, 13],
        [70017, 70070, 53],
        [70071, 70078, 1],
        [70089, 70092, 1],
        [70095, 70191, 96],
        [70192, 70193, 1],
        [70196, 70198, 2],
        [70199, 70206, 7],
        [70209, 70367, 158],
        [70371, 70378, 1],
        [70400, 70401, 1],
        [70459, 70460, 1],
        [70464, 70502, 38],
        [70503, 70508, 1],
        [70512, 70516, 1],
        [70712, 70719, 1],
        [70722, 70724, 1],
        [70726, 70750, 24],
        [70835, 70840, 1],
        [70842, 70847, 5],
        [70848, 70850, 2],
        [70851, 71090, 239],
        [71091, 71093, 1],
        [71100, 71101, 1],
        [71103, 71104, 1],
        [71132, 71133, 1],
        [71219, 71226, 1],
        [71229, 71231, 2],
        [71232, 71339, 107],
        [71341, 71344, 3],
        [71345, 71349, 1],
        [71351, 71453, 102],
        [71454, 71455, 1],
        [71458, 71461, 1],
        [71463, 71467, 1],
        [71727, 71735, 1],
        [71737, 71738, 1],
        [71995, 71996, 1],
        [71998, 72003, 5],
        [72148, 72151, 1],
        [72154, 72155, 1],
        [72160, 72193, 33],
        [72194, 72202, 1],
        [72243, 72248, 1],
        [72251, 72254, 1],
        [72263, 72273, 10],
        [72274, 72278, 1],
        [72281, 72283, 1],
        [72330, 72342, 1],
        [72344, 72345, 1],
        [72752, 72758, 1],
        [72760, 72765, 1],
        [72767, 72850, 83],
        [72851, 72871, 1],
        [72874, 72880, 1],
        [72882, 72883, 1],
        [72885, 72886, 1],
        [73009, 73014, 1],
        [73018, 73020, 2],
        [73021, 73023, 2],
        [73024, 73029, 1],
        [73031, 73104, 73],
        [73105, 73109, 4],
        [73111, 73459, 348],
        [73460, 73472, 12],
        [73473, 73526, 53],
        [73527, 73530, 1],
        [73536, 73538, 2],
        [78912, 78919, 7],
        [78920, 78933, 1],
        [92912, 92916, 1],
        [92976, 92982, 1],
        [94031, 94095, 64],
        [94096, 94098, 1],
        [94180, 113821, 19641],
        [113822, 118528, 4706],
        [118529, 118573, 1],
        [118576, 118598, 1],
        [119143, 119145, 1],
        [119163, 119170, 1],
        [119173, 119179, 1],
        [119210, 119213, 1],
        [119362, 119364, 1],
        [121344, 121398, 1],
        [121403, 121452, 1],
        [121461, 121476, 15],
        [121499, 121503, 1],
        [121505, 121519, 1],
        [122880, 122886, 1],
        [122888, 122904, 1],
        [122907, 122913, 1],
        [122915, 122916, 1],
        [122918, 122922, 1],
        [123023, 123184, 161],
        [123185, 123190, 1],
        [123566, 123628, 62],
        [123629, 123631, 1],
        [124140, 124143, 1],
        [125136, 125142, 1],
        [125252, 125258, 1],
        [917760, 917999, 1],
      ]
      static foldMn = [
        [921, 953, 32],
        [8126, 8126, 1],
      ]
      static N = [
        [48, 57, 1],
        [178, 179, 1],
        [185, 188, 3],
        [189, 190, 1],
        [1632, 1641, 1],
        [1776, 1785, 1],
        [1984, 1993, 1],
        [2406, 2415, 1],
        [2534, 2543, 1],
        [2548, 2553, 1],
        [2662, 2671, 1],
        [2790, 2799, 1],
        [2918, 2927, 1],
        [2930, 2935, 1],
        [3046, 3058, 1],
        [3174, 3183, 1],
        [3192, 3198, 1],
        [3302, 3311, 1],
        [3416, 3422, 1],
        [3430, 3448, 1],
        [3558, 3567, 1],
        [3664, 3673, 1],
        [3792, 3801, 1],
        [3872, 3891, 1],
        [4160, 4169, 1],
        [4240, 4249, 1],
        [4969, 4988, 1],
        [5870, 5872, 1],
        [6112, 6121, 1],
        [6128, 6137, 1],
        [6160, 6169, 1],
        [6470, 6479, 1],
        [6608, 6618, 1],
        [6784, 6793, 1],
        [6800, 6809, 1],
        [6992, 7001, 1],
        [7088, 7097, 1],
        [7232, 7241, 1],
        [7248, 7257, 1],
        [8304, 8308, 4],
        [8309, 8313, 1],
        [8320, 8329, 1],
        [8528, 8578, 1],
        [8581, 8585, 1],
        [9312, 9371, 1],
        [9450, 9471, 1],
        [10102, 10131, 1],
        [11517, 12295, 778],
        [12321, 12329, 1],
        [12344, 12346, 1],
        [12690, 12693, 1],
        [12832, 12841, 1],
        [12872, 12879, 1],
        [12881, 12895, 1],
        [12928, 12937, 1],
        [12977, 12991, 1],
        [42528, 42537, 1],
        [42726, 42735, 1],
        [43056, 43061, 1],
        [43216, 43225, 1],
        [43264, 43273, 1],
        [43472, 43481, 1],
        [43504, 43513, 1],
        [43600, 43609, 1],
        [44016, 44025, 1],
        [65296, 65305, 1],
        [65799, 65843, 1],
        [65856, 65912, 1],
        [65930, 65931, 1],
        [66273, 66299, 1],
        [66336, 66339, 1],
        [66369, 66378, 9],
        [66513, 66517, 1],
        [66720, 66729, 1],
        [67672, 67679, 1],
        [67705, 67711, 1],
        [67751, 67759, 1],
        [67835, 67839, 1],
        [67862, 67867, 1],
        [68028, 68029, 1],
        [68032, 68047, 1],
        [68050, 68095, 1],
        [68160, 68168, 1],
        [68221, 68222, 1],
        [68253, 68255, 1],
        [68331, 68335, 1],
        [68440, 68447, 1],
        [68472, 68479, 1],
        [68521, 68527, 1],
        [68858, 68863, 1],
        [68912, 68921, 1],
        [69216, 69246, 1],
        [69405, 69414, 1],
        [69457, 69460, 1],
        [69573, 69579, 1],
        [69714, 69743, 1],
        [69872, 69881, 1],
        [69942, 69951, 1],
        [70096, 70105, 1],
        [70113, 70132, 1],
        [70384, 70393, 1],
        [70736, 70745, 1],
        [70864, 70873, 1],
        [71248, 71257, 1],
        [71360, 71369, 1],
        [71472, 71483, 1],
        [71904, 71922, 1],
        [72016, 72025, 1],
        [72784, 72812, 1],
        [73040, 73049, 1],
        [73120, 73129, 1],
        [73552, 73561, 1],
        [73664, 73684, 1],
        [74752, 74862, 1],
        [92768, 92777, 1],
        [92864, 92873, 1],
        [93008, 93017, 1],
        [93019, 93025, 1],
        [93824, 93846, 1],
        [119488, 119507, 1],
        [119520, 119539, 1],
        [119648, 119672, 1],
        [120782, 120831, 1],
        [123200, 123209, 1],
        [123632, 123641, 1],
        [124144, 124153, 1],
        [125127, 125135, 1],
        [125264, 125273, 1],
        [126065, 126123, 1],
        [126125, 126127, 1],
        [126129, 126132, 1],
        [126209, 126253, 1],
        [126255, 126269, 1],
        [127232, 127244, 1],
        [130032, 130041, 1],
      ]
      static Nd = [
        [48, 57, 1],
        [1632, 1641, 1],
        [1776, 1785, 1],
        [1984, 1993, 1],
        [2406, 2415, 1],
        [2534, 2543, 1],
        [2662, 2671, 1],
        [2790, 2799, 1],
        [2918, 2927, 1],
        [3046, 3055, 1],
        [3174, 3183, 1],
        [3302, 3311, 1],
        [3430, 3439, 1],
        [3558, 3567, 1],
        [3664, 3673, 1],
        [3792, 3801, 1],
        [3872, 3881, 1],
        [4160, 4169, 1],
        [4240, 4249, 1],
        [6112, 6121, 1],
        [6160, 6169, 1],
        [6470, 6479, 1],
        [6608, 6617, 1],
        [6784, 6793, 1],
        [6800, 6809, 1],
        [6992, 7001, 1],
        [7088, 7097, 1],
        [7232, 7241, 1],
        [7248, 7257, 1],
        [42528, 42537, 1],
        [43216, 43225, 1],
        [43264, 43273, 1],
        [43472, 43481, 1],
        [43504, 43513, 1],
        [43600, 43609, 1],
        [44016, 44025, 1],
        [65296, 65305, 1],
        [66720, 66729, 1],
        [68912, 68921, 1],
        [69734, 69743, 1],
        [69872, 69881, 1],
        [69942, 69951, 1],
        [70096, 70105, 1],
        [70384, 70393, 1],
        [70736, 70745, 1],
        [70864, 70873, 1],
        [71248, 71257, 1],
        [71360, 71369, 1],
        [71472, 71481, 1],
        [71904, 71913, 1],
        [72016, 72025, 1],
        [72784, 72793, 1],
        [73040, 73049, 1],
        [73120, 73129, 1],
        [73552, 73561, 1],
        [92768, 92777, 1],
        [92864, 92873, 1],
        [93008, 93017, 1],
        [120782, 120831, 1],
        [123200, 123209, 1],
        [123632, 123641, 1],
        [124144, 124153, 1],
        [125264, 125273, 1],
        [130032, 130041, 1],
      ]
      static Nl = [
        [5870, 5872, 1],
        [8544, 8578, 1],
        [8581, 8584, 1],
        [12295, 12321, 26],
        [12322, 12329, 1],
        [12344, 12346, 1],
        [42726, 42735, 1],
        [65856, 65908, 1],
        [66369, 66378, 9],
        [66513, 66517, 1],
        [74752, 74862, 1],
      ]
      static No = [
        [178, 179, 1],
        [185, 188, 3],
        [189, 190, 1],
        [2548, 2553, 1],
        [2930, 2935, 1],
        [3056, 3058, 1],
        [3192, 3198, 1],
        [3416, 3422, 1],
        [3440, 3448, 1],
        [3882, 3891, 1],
        [4969, 4988, 1],
        [6128, 6137, 1],
        [6618, 8304, 1686],
        [8308, 8313, 1],
        [8320, 8329, 1],
        [8528, 8543, 1],
        [8585, 9312, 727],
        [9313, 9371, 1],
        [9450, 9471, 1],
        [10102, 10131, 1],
        [11517, 12690, 1173],
        [12691, 12693, 1],
        [12832, 12841, 1],
        [12872, 12879, 1],
        [12881, 12895, 1],
        [12928, 12937, 1],
        [12977, 12991, 1],
        [43056, 43061, 1],
        [65799, 65843, 1],
        [65909, 65912, 1],
        [65930, 65931, 1],
        [66273, 66299, 1],
        [66336, 66339, 1],
        [67672, 67679, 1],
        [67705, 67711, 1],
        [67751, 67759, 1],
        [67835, 67839, 1],
        [67862, 67867, 1],
        [68028, 68029, 1],
        [68032, 68047, 1],
        [68050, 68095, 1],
        [68160, 68168, 1],
        [68221, 68222, 1],
        [68253, 68255, 1],
        [68331, 68335, 1],
        [68440, 68447, 1],
        [68472, 68479, 1],
        [68521, 68527, 1],
        [68858, 68863, 1],
        [69216, 69246, 1],
        [69405, 69414, 1],
        [69457, 69460, 1],
        [69573, 69579, 1],
        [69714, 69733, 1],
        [70113, 70132, 1],
        [71482, 71483, 1],
        [71914, 71922, 1],
        [72794, 72812, 1],
        [73664, 73684, 1],
        [93019, 93025, 1],
        [93824, 93846, 1],
        [119488, 119507, 1],
        [119520, 119539, 1],
        [119648, 119672, 1],
        [125127, 125135, 1],
        [126065, 126123, 1],
        [126125, 126127, 1],
        [126129, 126132, 1],
        [126209, 126253, 1],
        [126255, 126269, 1],
        [127232, 127244, 1],
      ]
      static P = [
        [33, 35, 1],
        [37, 42, 1],
        [44, 47, 1],
        [58, 59, 1],
        [63, 64, 1],
        [91, 93, 1],
        [95, 123, 28],
        [125, 161, 36],
        [167, 171, 4],
        [182, 183, 1],
        [187, 191, 4],
        [894, 903, 9],
        [1370, 1375, 1],
        [1417, 1418, 1],
        [1470, 1472, 2],
        [1475, 1478, 3],
        [1523, 1524, 1],
        [1545, 1546, 1],
        [1548, 1549, 1],
        [1563, 1565, 2],
        [1566, 1567, 1],
        [1642, 1645, 1],
        [1748, 1792, 44],
        [1793, 1805, 1],
        [2039, 2041, 1],
        [2096, 2110, 1],
        [2142, 2404, 262],
        [2405, 2416, 11],
        [2557, 2678, 121],
        [2800, 3191, 391],
        [3204, 3572, 368],
        [3663, 3674, 11],
        [3675, 3844, 169],
        [3845, 3858, 1],
        [3860, 3898, 38],
        [3899, 3901, 1],
        [3973, 4048, 75],
        [4049, 4052, 1],
        [4057, 4058, 1],
        [4170, 4175, 1],
        [4347, 4960, 613],
        [4961, 4968, 1],
        [5120, 5742, 622],
        [5787, 5788, 1],
        [5867, 5869, 1],
        [5941, 5942, 1],
        [6100, 6102, 1],
        [6104, 6106, 1],
        [6144, 6154, 1],
        [6468, 6469, 1],
        [6686, 6687, 1],
        [6816, 6822, 1],
        [6824, 6829, 1],
        [7002, 7008, 1],
        [7037, 7038, 1],
        [7164, 7167, 1],
        [7227, 7231, 1],
        [7294, 7295, 1],
        [7360, 7367, 1],
        [7379, 8208, 829],
        [8209, 8231, 1],
        [8240, 8259, 1],
        [8261, 8273, 1],
        [8275, 8286, 1],
        [8317, 8318, 1],
        [8333, 8334, 1],
        [8968, 8971, 1],
        [9001, 9002, 1],
        [10088, 10101, 1],
        [10181, 10182, 1],
        [10214, 10223, 1],
        [10627, 10648, 1],
        [10712, 10715, 1],
        [10748, 10749, 1],
        [11513, 11516, 1],
        [11518, 11519, 1],
        [11632, 11776, 144],
        [11777, 11822, 1],
        [11824, 11855, 1],
        [11858, 11869, 1],
        [12289, 12291, 1],
        [12296, 12305, 1],
        [12308, 12319, 1],
        [12336, 12349, 13],
        [12448, 12539, 91],
        [42238, 42239, 1],
        [42509, 42511, 1],
        [42611, 42622, 11],
        [42738, 42743, 1],
        [43124, 43127, 1],
        [43214, 43215, 1],
        [43256, 43258, 1],
        [43260, 43310, 50],
        [43311, 43359, 48],
        [43457, 43469, 1],
        [43486, 43487, 1],
        [43612, 43615, 1],
        [43742, 43743, 1],
        [43760, 43761, 1],
        [44011, 64830, 20819],
        [64831, 65040, 209],
        [65041, 65049, 1],
        [65072, 65106, 1],
        [65108, 65121, 1],
        [65123, 65128, 5],
        [65130, 65131, 1],
        [65281, 65283, 1],
        [65285, 65290, 1],
        [65292, 65295, 1],
        [65306, 65307, 1],
        [65311, 65312, 1],
        [65339, 65341, 1],
        [65343, 65371, 28],
        [65373, 65375, 2],
        [65376, 65381, 1],
        [65792, 65794, 1],
        [66463, 66512, 49],
        [66927, 67671, 744],
        [67871, 67903, 32],
        [68176, 68184, 1],
        [68223, 68336, 113],
        [68337, 68342, 1],
        [68409, 68415, 1],
        [68505, 68508, 1],
        [69293, 69461, 168],
        [69462, 69465, 1],
        [69510, 69513, 1],
        [69703, 69709, 1],
        [69819, 69820, 1],
        [69822, 69825, 1],
        [69952, 69955, 1],
        [70004, 70005, 1],
        [70085, 70088, 1],
        [70093, 70107, 14],
        [70109, 70111, 1],
        [70200, 70205, 1],
        [70313, 70731, 418],
        [70732, 70735, 1],
        [70746, 70747, 1],
        [70749, 70854, 105],
        [71105, 71127, 1],
        [71233, 71235, 1],
        [71264, 71276, 1],
        [71353, 71484, 131],
        [71485, 71486, 1],
        [71739, 72004, 265],
        [72005, 72006, 1],
        [72162, 72255, 93],
        [72256, 72262, 1],
        [72346, 72348, 1],
        [72350, 72354, 1],
        [72448, 72457, 1],
        [72769, 72773, 1],
        [72816, 72817, 1],
        [73463, 73464, 1],
        [73539, 73551, 1],
        [73727, 74864, 1137],
        [74865, 74868, 1],
        [77809, 77810, 1],
        [92782, 92783, 1],
        [92917, 92983, 66],
        [92984, 92987, 1],
        [92996, 93847, 851],
        [93848, 93850, 1],
        [94178, 113823, 19645],
        [121479, 121483, 1],
        [125278, 125279, 1],
      ]
      static Pc = [
        [95, 8255, 8160],
        [8256, 8276, 20],
        [65075, 65076, 1],
        [65101, 65103, 1],
        [65343, 65343, 1],
      ]
      static Pd = [
        [45, 1418, 1373],
        [1470, 5120, 3650],
        [6150, 8208, 2058],
        [8209, 8213, 1],
        [11799, 11802, 3],
        [11834, 11835, 1],
        [11840, 11869, 29],
        [12316, 12336, 20],
        [12448, 65073, 52625],
        [65074, 65112, 38],
        [65123, 65293, 170],
        [69293, 69293, 1],
      ]
      static Pe = [
        [41, 93, 52],
        [125, 3899, 3774],
        [3901, 5788, 1887],
        [8262, 8318, 56],
        [8334, 8969, 635],
        [8971, 9002, 31],
        [10089, 10101, 2],
        [10182, 10215, 33],
        [10217, 10223, 2],
        [10628, 10648, 2],
        [10713, 10715, 2],
        [10749, 11811, 1062],
        [11813, 11817, 2],
        [11862, 11868, 2],
        [12297, 12305, 2],
        [12309, 12315, 2],
        [12318, 12319, 1],
        [64830, 65048, 218],
        [65078, 65092, 2],
        [65096, 65114, 18],
        [65116, 65118, 2],
        [65289, 65341, 52],
        [65373, 65379, 3],
      ]
      static Pf = [
        [187, 8217, 8030],
        [8221, 8250, 29],
        [11779, 11781, 2],
        [11786, 11789, 3],
        [11805, 11809, 4],
      ]
      static Pi = [
        [171, 8216, 8045],
        [8219, 8220, 1],
        [8223, 8249, 26],
        [11778, 11780, 2],
        [11785, 11788, 3],
        [11804, 11808, 4],
      ]
      static Po = [
        [33, 35, 1],
        [37, 39, 1],
        [42, 46, 2],
        [47, 58, 11],
        [59, 63, 4],
        [64, 92, 28],
        [161, 167, 6],
        [182, 183, 1],
        [191, 894, 703],
        [903, 1370, 467],
        [1371, 1375, 1],
        [1417, 1472, 55],
        [1475, 1478, 3],
        [1523, 1524, 1],
        [1545, 1546, 1],
        [1548, 1549, 1],
        [1563, 1565, 2],
        [1566, 1567, 1],
        [1642, 1645, 1],
        [1748, 1792, 44],
        [1793, 1805, 1],
        [2039, 2041, 1],
        [2096, 2110, 1],
        [2142, 2404, 262],
        [2405, 2416, 11],
        [2557, 2678, 121],
        [2800, 3191, 391],
        [3204, 3572, 368],
        [3663, 3674, 11],
        [3675, 3844, 169],
        [3845, 3858, 1],
        [3860, 3973, 113],
        [4048, 4052, 1],
        [4057, 4058, 1],
        [4170, 4175, 1],
        [4347, 4960, 613],
        [4961, 4968, 1],
        [5742, 5867, 125],
        [5868, 5869, 1],
        [5941, 5942, 1],
        [6100, 6102, 1],
        [6104, 6106, 1],
        [6144, 6149, 1],
        [6151, 6154, 1],
        [6468, 6469, 1],
        [6686, 6687, 1],
        [6816, 6822, 1],
        [6824, 6829, 1],
        [7002, 7008, 1],
        [7037, 7038, 1],
        [7164, 7167, 1],
        [7227, 7231, 1],
        [7294, 7295, 1],
        [7360, 7367, 1],
        [7379, 8214, 835],
        [8215, 8224, 9],
        [8225, 8231, 1],
        [8240, 8248, 1],
        [8251, 8254, 1],
        [8257, 8259, 1],
        [8263, 8273, 1],
        [8275, 8277, 2],
        [8278, 8286, 1],
        [11513, 11516, 1],
        [11518, 11519, 1],
        [11632, 11776, 144],
        [11777, 11782, 5],
        [11783, 11784, 1],
        [11787, 11790, 3],
        [11791, 11798, 1],
        [11800, 11801, 1],
        [11803, 11806, 3],
        [11807, 11818, 11],
        [11819, 11822, 1],
        [11824, 11833, 1],
        [11836, 11839, 1],
        [11841, 11843, 2],
        [11844, 11855, 1],
        [11858, 11860, 1],
        [12289, 12291, 1],
        [12349, 12539, 190],
        [42238, 42239, 1],
        [42509, 42511, 1],
        [42611, 42622, 11],
        [42738, 42743, 1],
        [43124, 43127, 1],
        [43214, 43215, 1],
        [43256, 43258, 1],
        [43260, 43310, 50],
        [43311, 43359, 48],
        [43457, 43469, 1],
        [43486, 43487, 1],
        [43612, 43615, 1],
        [43742, 43743, 1],
        [43760, 43761, 1],
        [44011, 65040, 21029],
        [65041, 65046, 1],
        [65049, 65072, 23],
        [65093, 65094, 1],
        [65097, 65100, 1],
        [65104, 65106, 1],
        [65108, 65111, 1],
        [65119, 65121, 1],
        [65128, 65130, 2],
        [65131, 65281, 150],
        [65282, 65283, 1],
        [65285, 65287, 1],
        [65290, 65294, 2],
        [65295, 65306, 11],
        [65307, 65311, 4],
        [65312, 65340, 28],
        [65377, 65380, 3],
        [65381, 65792, 411],
        [65793, 65794, 1],
        [66463, 66512, 49],
        [66927, 67671, 744],
        [67871, 67903, 32],
        [68176, 68184, 1],
        [68223, 68336, 113],
        [68337, 68342, 1],
        [68409, 68415, 1],
        [68505, 68508, 1],
        [69461, 69465, 1],
        [69510, 69513, 1],
        [69703, 69709, 1],
        [69819, 69820, 1],
        [69822, 69825, 1],
        [69952, 69955, 1],
        [70004, 70005, 1],
        [70085, 70088, 1],
        [70093, 70107, 14],
        [70109, 70111, 1],
        [70200, 70205, 1],
        [70313, 70731, 418],
        [70732, 70735, 1],
        [70746, 70747, 1],
        [70749, 70854, 105],
        [71105, 71127, 1],
        [71233, 71235, 1],
        [71264, 71276, 1],
        [71353, 71484, 131],
        [71485, 71486, 1],
        [71739, 72004, 265],
        [72005, 72006, 1],
        [72162, 72255, 93],
        [72256, 72262, 1],
        [72346, 72348, 1],
        [72350, 72354, 1],
        [72448, 72457, 1],
        [72769, 72773, 1],
        [72816, 72817, 1],
        [73463, 73464, 1],
        [73539, 73551, 1],
        [73727, 74864, 1137],
        [74865, 74868, 1],
        [77809, 77810, 1],
        [92782, 92783, 1],
        [92917, 92983, 66],
        [92984, 92987, 1],
        [92996, 93847, 851],
        [93848, 93850, 1],
        [94178, 113823, 19645],
        [121479, 121483, 1],
        [125278, 125279, 1],
      ]
      static Ps = [
        [40, 91, 51],
        [123, 3898, 3775],
        [3900, 5787, 1887],
        [8218, 8222, 4],
        [8261, 8317, 56],
        [8333, 8968, 635],
        [8970, 9001, 31],
        [10088, 10100, 2],
        [10181, 10214, 33],
        [10216, 10222, 2],
        [10627, 10647, 2],
        [10712, 10714, 2],
        [10748, 11810, 1062],
        [11812, 11816, 2],
        [11842, 11861, 19],
        [11863, 11867, 2],
        [12296, 12304, 2],
        [12308, 12314, 2],
        [12317, 64831, 52514],
        [65047, 65077, 30],
        [65079, 65091, 2],
        [65095, 65113, 18],
        [65115, 65117, 2],
        [65288, 65339, 51],
        [65371, 65375, 4],
        [65378, 65378, 1],
      ]
      static S = [
        [36, 43, 7],
        [60, 62, 1],
        [94, 96, 2],
        [124, 126, 2],
        [162, 166, 1],
        [168, 169, 1],
        [172, 174, 2],
        [175, 177, 1],
        [180, 184, 4],
        [215, 247, 32],
        [706, 709, 1],
        [722, 735, 1],
        [741, 747, 1],
        [749, 751, 2],
        [752, 767, 1],
        [885, 900, 15],
        [901, 1014, 113],
        [1154, 1421, 267],
        [1422, 1423, 1],
        [1542, 1544, 1],
        [1547, 1550, 3],
        [1551, 1758, 207],
        [1769, 1789, 20],
        [1790, 2038, 248],
        [2046, 2047, 1],
        [2184, 2546, 362],
        [2547, 2554, 7],
        [2555, 2801, 246],
        [2928, 3059, 131],
        [3060, 3066, 1],
        [3199, 3407, 208],
        [3449, 3647, 198],
        [3841, 3843, 1],
        [3859, 3861, 2],
        [3862, 3863, 1],
        [3866, 3871, 1],
        [3892, 3896, 2],
        [4030, 4037, 1],
        [4039, 4044, 1],
        [4046, 4047, 1],
        [4053, 4056, 1],
        [4254, 4255, 1],
        [5008, 5017, 1],
        [5741, 6107, 366],
        [6464, 6622, 158],
        [6623, 6655, 1],
        [7009, 7018, 1],
        [7028, 7036, 1],
        [8125, 8127, 2],
        [8128, 8129, 1],
        [8141, 8143, 1],
        [8157, 8159, 1],
        [8173, 8175, 1],
        [8189, 8190, 1],
        [8260, 8274, 14],
        [8314, 8316, 1],
        [8330, 8332, 1],
        [8352, 8384, 1],
        [8448, 8449, 1],
        [8451, 8454, 1],
        [8456, 8457, 1],
        [8468, 8470, 2],
        [8471, 8472, 1],
        [8478, 8483, 1],
        [8485, 8489, 2],
        [8494, 8506, 12],
        [8507, 8512, 5],
        [8513, 8516, 1],
        [8522, 8525, 1],
        [8527, 8586, 59],
        [8587, 8592, 5],
        [8593, 8967, 1],
        [8972, 9e3, 1],
        [9003, 9254, 1],
        [9280, 9290, 1],
        [9372, 9449, 1],
        [9472, 10087, 1],
        [10132, 10180, 1],
        [10183, 10213, 1],
        [10224, 10626, 1],
        [10649, 10711, 1],
        [10716, 10747, 1],
        [10750, 11123, 1],
        [11126, 11157, 1],
        [11159, 11263, 1],
        [11493, 11498, 1],
        [11856, 11857, 1],
        [11904, 11929, 1],
        [11931, 12019, 1],
        [12032, 12245, 1],
        [12272, 12287, 1],
        [12292, 12306, 14],
        [12307, 12320, 13],
        [12342, 12343, 1],
        [12350, 12351, 1],
        [12443, 12444, 1],
        [12688, 12689, 1],
        [12694, 12703, 1],
        [12736, 12771, 1],
        [12783, 12800, 17],
        [12801, 12830, 1],
        [12842, 12871, 1],
        [12880, 12896, 16],
        [12897, 12927, 1],
        [12938, 12976, 1],
        [12992, 13311, 1],
        [19904, 19967, 1],
        [42128, 42182, 1],
        [42752, 42774, 1],
        [42784, 42785, 1],
        [42889, 42890, 1],
        [43048, 43051, 1],
        [43062, 43065, 1],
        [43639, 43641, 1],
        [43867, 43882, 15],
        [43883, 64297, 20414],
        [64434, 64450, 1],
        [64832, 64847, 1],
        [64975, 65020, 45],
        [65021, 65023, 1],
        [65122, 65124, 2],
        [65125, 65126, 1],
        [65129, 65284, 155],
        [65291, 65308, 17],
        [65309, 65310, 1],
        [65342, 65344, 2],
        [65372, 65374, 2],
        [65504, 65510, 1],
        [65512, 65518, 1],
        [65532, 65533, 1],
        [65847, 65855, 1],
        [65913, 65929, 1],
        [65932, 65934, 1],
        [65936, 65948, 1],
        [65952, 66e3, 48],
        [66001, 66044, 1],
        [67703, 67704, 1],
        [68296, 71487, 3191],
        [73685, 73713, 1],
        [92988, 92991, 1],
        [92997, 113820, 20823],
        [118608, 118723, 1],
        [118784, 119029, 1],
        [119040, 119078, 1],
        [119081, 119140, 1],
        [119146, 119148, 1],
        [119171, 119172, 1],
        [119180, 119209, 1],
        [119214, 119274, 1],
        [119296, 119361, 1],
        [119365, 119552, 187],
        [119553, 119638, 1],
        [120513, 120539, 26],
        [120571, 120597, 26],
        [120629, 120655, 26],
        [120687, 120713, 26],
        [120745, 120771, 26],
        [120832, 121343, 1],
        [121399, 121402, 1],
        [121453, 121460, 1],
        [121462, 121475, 1],
        [121477, 121478, 1],
        [123215, 123647, 432],
        [126124, 126128, 4],
        [126254, 126704, 450],
        [126705, 126976, 271],
        [126977, 127019, 1],
        [127024, 127123, 1],
        [127136, 127150, 1],
        [127153, 127167, 1],
        [127169, 127183, 1],
        [127185, 127221, 1],
        [127245, 127405, 1],
        [127462, 127490, 1],
        [127504, 127547, 1],
        [127552, 127560, 1],
        [127568, 127569, 1],
        [127584, 127589, 1],
        [127744, 128727, 1],
        [128732, 128748, 1],
        [128752, 128764, 1],
        [128768, 128886, 1],
        [128891, 128985, 1],
        [128992, 129003, 1],
        [129008, 129024, 16],
        [129025, 129035, 1],
        [129040, 129095, 1],
        [129104, 129113, 1],
        [129120, 129159, 1],
        [129168, 129197, 1],
        [129200, 129201, 1],
        [129280, 129619, 1],
        [129632, 129645, 1],
        [129648, 129660, 1],
        [129664, 129672, 1],
        [129680, 129725, 1],
        [129727, 129733, 1],
        [129742, 129755, 1],
        [129760, 129768, 1],
        [129776, 129784, 1],
        [129792, 129938, 1],
        [129940, 129994, 1],
      ]
      static Sc = [
        [36, 162, 126],
        [163, 165, 1],
        [1423, 1547, 124],
        [2046, 2047, 1],
        [2546, 2547, 1],
        [2555, 2801, 246],
        [3065, 3647, 582],
        [6107, 8352, 2245],
        [8353, 8384, 1],
        [43064, 65020, 21956],
        [65129, 65284, 155],
        [65504, 65505, 1],
        [65509, 65510, 1],
        [73693, 73696, 1],
        [123647, 126128, 2481],
      ]
      static Sk = [
        [94, 96, 2],
        [168, 175, 7],
        [180, 184, 4],
        [706, 709, 1],
        [722, 735, 1],
        [741, 747, 1],
        [749, 751, 2],
        [752, 767, 1],
        [885, 900, 15],
        [901, 2184, 1283],
        [8125, 8127, 2],
        [8128, 8129, 1],
        [8141, 8143, 1],
        [8157, 8159, 1],
        [8173, 8175, 1],
        [8189, 8190, 1],
        [12443, 12444, 1],
        [42752, 42774, 1],
        [42784, 42785, 1],
        [42889, 42890, 1],
        [43867, 43882, 15],
        [43883, 64434, 20551],
        [64435, 64450, 1],
        [65342, 65344, 2],
        [65507, 127995, 62488],
        [127996, 127999, 1],
      ]
      static Sm = [
        [43, 60, 17],
        [61, 62, 1],
        [124, 126, 2],
        [172, 177, 5],
        [215, 247, 32],
        [1014, 1542, 528],
        [1543, 1544, 1],
        [8260, 8274, 14],
        [8314, 8316, 1],
        [8330, 8332, 1],
        [8472, 8512, 40],
        [8513, 8516, 1],
        [8523, 8592, 69],
        [8593, 8596, 1],
        [8602, 8603, 1],
        [8608, 8614, 3],
        [8622, 8654, 32],
        [8655, 8658, 3],
        [8660, 8692, 32],
        [8693, 8959, 1],
        [8992, 8993, 1],
        [9084, 9115, 31],
        [9116, 9139, 1],
        [9180, 9185, 1],
        [9655, 9665, 10],
        [9720, 9727, 1],
        [9839, 10176, 337],
        [10177, 10180, 1],
        [10183, 10213, 1],
        [10224, 10239, 1],
        [10496, 10626, 1],
        [10649, 10711, 1],
        [10716, 10747, 1],
        [10750, 11007, 1],
        [11056, 11076, 1],
        [11079, 11084, 1],
        [64297, 65122, 825],
        [65124, 65126, 1],
        [65291, 65308, 17],
        [65309, 65310, 1],
        [65372, 65374, 2],
        [65506, 65513, 7],
        [65514, 65516, 1],
        [120513, 120539, 26],
        [120571, 120597, 26],
        [120629, 120655, 26],
        [120687, 120713, 26],
        [120745, 120771, 26],
        [126704, 126705, 1],
      ]
      static So = [
        [166, 169, 3],
        [174, 176, 2],
        [1154, 1421, 267],
        [1422, 1550, 128],
        [1551, 1758, 207],
        [1769, 1789, 20],
        [1790, 2038, 248],
        [2554, 2928, 374],
        [3059, 3064, 1],
        [3066, 3199, 133],
        [3407, 3449, 42],
        [3841, 3843, 1],
        [3859, 3861, 2],
        [3862, 3863, 1],
        [3866, 3871, 1],
        [3892, 3896, 2],
        [4030, 4037, 1],
        [4039, 4044, 1],
        [4046, 4047, 1],
        [4053, 4056, 1],
        [4254, 4255, 1],
        [5008, 5017, 1],
        [5741, 6464, 723],
        [6622, 6655, 1],
        [7009, 7018, 1],
        [7028, 7036, 1],
        [8448, 8449, 1],
        [8451, 8454, 1],
        [8456, 8457, 1],
        [8468, 8470, 2],
        [8471, 8478, 7],
        [8479, 8483, 1],
        [8485, 8489, 2],
        [8494, 8506, 12],
        [8507, 8522, 15],
        [8524, 8525, 1],
        [8527, 8586, 59],
        [8587, 8597, 10],
        [8598, 8601, 1],
        [8604, 8607, 1],
        [8609, 8610, 1],
        [8612, 8613, 1],
        [8615, 8621, 1],
        [8623, 8653, 1],
        [8656, 8657, 1],
        [8659, 8661, 2],
        [8662, 8691, 1],
        [8960, 8967, 1],
        [8972, 8991, 1],
        [8994, 9e3, 1],
        [9003, 9083, 1],
        [9085, 9114, 1],
        [9140, 9179, 1],
        [9186, 9254, 1],
        [9280, 9290, 1],
        [9372, 9449, 1],
        [9472, 9654, 1],
        [9656, 9664, 1],
        [9666, 9719, 1],
        [9728, 9838, 1],
        [9840, 10087, 1],
        [10132, 10175, 1],
        [10240, 10495, 1],
        [11008, 11055, 1],
        [11077, 11078, 1],
        [11085, 11123, 1],
        [11126, 11157, 1],
        [11159, 11263, 1],
        [11493, 11498, 1],
        [11856, 11857, 1],
        [11904, 11929, 1],
        [11931, 12019, 1],
        [12032, 12245, 1],
        [12272, 12287, 1],
        [12292, 12306, 14],
        [12307, 12320, 13],
        [12342, 12343, 1],
        [12350, 12351, 1],
        [12688, 12689, 1],
        [12694, 12703, 1],
        [12736, 12771, 1],
        [12783, 12800, 17],
        [12801, 12830, 1],
        [12842, 12871, 1],
        [12880, 12896, 16],
        [12897, 12927, 1],
        [12938, 12976, 1],
        [12992, 13311, 1],
        [19904, 19967, 1],
        [42128, 42182, 1],
        [43048, 43051, 1],
        [43062, 43063, 1],
        [43065, 43639, 574],
        [43640, 43641, 1],
        [64832, 64847, 1],
        [64975, 65021, 46],
        [65022, 65023, 1],
        [65508, 65512, 4],
        [65517, 65518, 1],
        [65532, 65533, 1],
        [65847, 65855, 1],
        [65913, 65929, 1],
        [65932, 65934, 1],
        [65936, 65948, 1],
        [65952, 66e3, 48],
        [66001, 66044, 1],
        [67703, 67704, 1],
        [68296, 71487, 3191],
        [73685, 73692, 1],
        [73697, 73713, 1],
        [92988, 92991, 1],
        [92997, 113820, 20823],
        [118608, 118723, 1],
        [118784, 119029, 1],
        [119040, 119078, 1],
        [119081, 119140, 1],
        [119146, 119148, 1],
        [119171, 119172, 1],
        [119180, 119209, 1],
        [119214, 119274, 1],
        [119296, 119361, 1],
        [119365, 119552, 187],
        [119553, 119638, 1],
        [120832, 121343, 1],
        [121399, 121402, 1],
        [121453, 121460, 1],
        [121462, 121475, 1],
        [121477, 121478, 1],
        [123215, 126124, 2909],
        [126254, 126976, 722],
        [126977, 127019, 1],
        [127024, 127123, 1],
        [127136, 127150, 1],
        [127153, 127167, 1],
        [127169, 127183, 1],
        [127185, 127221, 1],
        [127245, 127405, 1],
        [127462, 127490, 1],
        [127504, 127547, 1],
        [127552, 127560, 1],
        [127568, 127569, 1],
        [127584, 127589, 1],
        [127744, 127994, 1],
        [128e3, 128727, 1],
        [128732, 128748, 1],
        [128752, 128764, 1],
        [128768, 128886, 1],
        [128891, 128985, 1],
        [128992, 129003, 1],
        [129008, 129024, 16],
        [129025, 129035, 1],
        [129040, 129095, 1],
        [129104, 129113, 1],
        [129120, 129159, 1],
        [129168, 129197, 1],
        [129200, 129201, 1],
        [129280, 129619, 1],
        [129632, 129645, 1],
        [129648, 129660, 1],
        [129664, 129672, 1],
        [129680, 129725, 1],
        [129727, 129733, 1],
        [129742, 129755, 1],
        [129760, 129768, 1],
        [129776, 129784, 1],
        [129792, 129938, 1],
        [129940, 129994, 1],
      ]
      static Z = [
        [32, 160, 128],
        [5760, 8192, 2432],
        [8193, 8202, 1],
        [8232, 8233, 1],
        [8239, 8287, 48],
        [12288, 12288, 1],
      ]
      static Zl = [[8232, 8232, 1]]
      static Zp = [[8233, 8233, 1]]
      static Zs = [
        [32, 160, 128],
        [5760, 8192, 2432],
        [8193, 8202, 1],
        [8239, 8287, 48],
        [12288, 12288, 1],
      ]
      static Adlam = [
        [125184, 125259, 1],
        [125264, 125273, 1],
        [125278, 125279, 1],
      ]
      static Ahom = [
        [71424, 71450, 1],
        [71453, 71467, 1],
        [71472, 71494, 1],
      ]
      static Anatolian_Hieroglyphs = [[82944, 83526, 1]]
      static Arabic = [
        [1536, 1540, 1],
        [1542, 1547, 1],
        [1549, 1562, 1],
        [1564, 1566, 1],
        [1568, 1599, 1],
        [1601, 1610, 1],
        [1622, 1647, 1],
        [1649, 1756, 1],
        [1758, 1791, 1],
        [1872, 1919, 1],
        [2160, 2190, 1],
        [2192, 2193, 1],
        [2200, 2273, 1],
        [2275, 2303, 1],
        [64336, 64450, 1],
        [64467, 64829, 1],
        [64832, 64911, 1],
        [64914, 64967, 1],
        [64975, 65008, 33],
        [65009, 65023, 1],
        [65136, 65140, 1],
        [65142, 65276, 1],
        [69216, 69246, 1],
        [69373, 69375, 1],
        [126464, 126467, 1],
        [126469, 126495, 1],
        [126497, 126498, 1],
        [126500, 126503, 3],
        [126505, 126514, 1],
        [126516, 126519, 1],
        [126521, 126523, 2],
        [126530, 126535, 5],
        [126537, 126541, 2],
        [126542, 126543, 1],
        [126545, 126546, 1],
        [126548, 126551, 3],
        [126553, 126561, 2],
        [126562, 126564, 2],
        [126567, 126570, 1],
        [126572, 126578, 1],
        [126580, 126583, 1],
        [126585, 126588, 1],
        [126590, 126592, 2],
        [126593, 126601, 1],
        [126603, 126619, 1],
        [126625, 126627, 1],
        [126629, 126633, 1],
        [126635, 126651, 1],
        [126704, 126705, 1],
      ]
      static Armenian = [
        [1329, 1366, 1],
        [1369, 1418, 1],
        [1421, 1423, 1],
        [64275, 64279, 1],
      ]
      static Avestan = [
        [68352, 68405, 1],
        [68409, 68415, 1],
      ]
      static Balinese = [
        [6912, 6988, 1],
        [6992, 7038, 1],
      ]
      static Bamum = [
        [42656, 42743, 1],
        [92160, 92728, 1],
      ]
      static Bassa_Vah = [
        [92880, 92909, 1],
        [92912, 92917, 1],
      ]
      static Batak = [
        [7104, 7155, 1],
        [7164, 7167, 1],
      ]
      static Bengali = [
        [2432, 2435, 1],
        [2437, 2444, 1],
        [2447, 2448, 1],
        [2451, 2472, 1],
        [2474, 2480, 1],
        [2482, 2486, 4],
        [2487, 2489, 1],
        [2492, 2500, 1],
        [2503, 2504, 1],
        [2507, 2510, 1],
        [2519, 2524, 5],
        [2525, 2527, 2],
        [2528, 2531, 1],
        [2534, 2558, 1],
      ]
      static Bhaiksuki = [
        [72704, 72712, 1],
        [72714, 72758, 1],
        [72760, 72773, 1],
        [72784, 72812, 1],
      ]
      static Bopomofo = [
        [746, 747, 1],
        [12549, 12591, 1],
        [12704, 12735, 1],
      ]
      static Brahmi = [
        [69632, 69709, 1],
        [69714, 69749, 1],
        [69759, 69759, 1],
      ]
      static Braille = [[10240, 10495, 1]]
      static Buginese = [
        [6656, 6683, 1],
        [6686, 6687, 1],
      ]
      static Buhid = [[5952, 5971, 1]]
      static Canadian_Aboriginal = [
        [5120, 5759, 1],
        [6320, 6389, 1],
        [72368, 72383, 1],
      ]
      static Carian = [[66208, 66256, 1]]
      static Caucasian_Albanian = [
        [66864, 66915, 1],
        [66927, 66927, 1],
      ]
      static Chakma = [
        [69888, 69940, 1],
        [69942, 69959, 1],
      ]
      static Cham = [
        [43520, 43574, 1],
        [43584, 43597, 1],
        [43600, 43609, 1],
        [43612, 43615, 1],
      ]
      static Cherokee = [
        [5024, 5109, 1],
        [5112, 5117, 1],
        [43888, 43967, 1],
      ]
      static Chorasmian = [[69552, 69579, 1]]
      static Common = [
        [0, 64, 1],
        [91, 96, 1],
        [123, 169, 1],
        [171, 185, 1],
        [187, 191, 1],
        [215, 247, 32],
        [697, 735, 1],
        [741, 745, 1],
        [748, 767, 1],
        [884, 894, 10],
        [901, 903, 2],
        [1541, 1548, 7],
        [1563, 1567, 4],
        [1600, 1757, 157],
        [2274, 2404, 130],
        [2405, 3647, 1242],
        [4053, 4056, 1],
        [4347, 5867, 1520],
        [5868, 5869, 1],
        [5941, 5942, 1],
        [6146, 6147, 1],
        [6149, 7379, 1230],
        [7393, 7401, 8],
        [7402, 7404, 1],
        [7406, 7411, 1],
        [7413, 7415, 1],
        [7418, 8192, 774],
        [8193, 8203, 1],
        [8206, 8292, 1],
        [8294, 8304, 1],
        [8308, 8318, 1],
        [8320, 8334, 1],
        [8352, 8384, 1],
        [8448, 8485, 1],
        [8487, 8489, 1],
        [8492, 8497, 1],
        [8499, 8525, 1],
        [8527, 8543, 1],
        [8585, 8587, 1],
        [8592, 9254, 1],
        [9280, 9290, 1],
        [9312, 10239, 1],
        [10496, 11123, 1],
        [11126, 11157, 1],
        [11159, 11263, 1],
        [11776, 11869, 1],
        [12272, 12292, 1],
        [12294, 12296, 2],
        [12297, 12320, 1],
        [12336, 12343, 1],
        [12348, 12351, 1],
        [12443, 12444, 1],
        [12448, 12539, 91],
        [12540, 12688, 148],
        [12689, 12703, 1],
        [12736, 12771, 1],
        [12783, 12832, 49],
        [12833, 12895, 1],
        [12927, 13007, 1],
        [13055, 13144, 89],
        [13145, 13311, 1],
        [19904, 19967, 1],
        [42752, 42785, 1],
        [42888, 42890, 1],
        [43056, 43065, 1],
        [43310, 43471, 161],
        [43867, 43882, 15],
        [43883, 64830, 20947],
        [64831, 65040, 209],
        [65041, 65049, 1],
        [65072, 65106, 1],
        [65108, 65126, 1],
        [65128, 65131, 1],
        [65279, 65281, 2],
        [65282, 65312, 1],
        [65339, 65344, 1],
        [65371, 65381, 1],
        [65392, 65438, 46],
        [65439, 65504, 65],
        [65505, 65510, 1],
        [65512, 65518, 1],
        [65529, 65533, 1],
        [65792, 65794, 1],
        [65799, 65843, 1],
        [65847, 65855, 1],
        [65936, 65948, 1],
        [66e3, 66044, 1],
        [66273, 66299, 1],
        [113824, 113827, 1],
        [118608, 118723, 1],
        [118784, 119029, 1],
        [119040, 119078, 1],
        [119081, 119142, 1],
        [119146, 119162, 1],
        [119171, 119172, 1],
        [119180, 119209, 1],
        [119214, 119274, 1],
        [119488, 119507, 1],
        [119520, 119539, 1],
        [119552, 119638, 1],
        [119648, 119672, 1],
        [119808, 119892, 1],
        [119894, 119964, 1],
        [119966, 119967, 1],
        [119970, 119973, 3],
        [119974, 119977, 3],
        [119978, 119980, 1],
        [119982, 119993, 1],
        [119995, 119997, 2],
        [119998, 120003, 1],
        [120005, 120069, 1],
        [120071, 120074, 1],
        [120077, 120084, 1],
        [120086, 120092, 1],
        [120094, 120121, 1],
        [120123, 120126, 1],
        [120128, 120132, 1],
        [120134, 120138, 4],
        [120139, 120144, 1],
        [120146, 120485, 1],
        [120488, 120779, 1],
        [120782, 120831, 1],
        [126065, 126132, 1],
        [126209, 126269, 1],
        [126976, 127019, 1],
        [127024, 127123, 1],
        [127136, 127150, 1],
        [127153, 127167, 1],
        [127169, 127183, 1],
        [127185, 127221, 1],
        [127232, 127405, 1],
        [127462, 127487, 1],
        [127489, 127490, 1],
        [127504, 127547, 1],
        [127552, 127560, 1],
        [127568, 127569, 1],
        [127584, 127589, 1],
        [127744, 128727, 1],
        [128732, 128748, 1],
        [128752, 128764, 1],
        [128768, 128886, 1],
        [128891, 128985, 1],
        [128992, 129003, 1],
        [129008, 129024, 16],
        [129025, 129035, 1],
        [129040, 129095, 1],
        [129104, 129113, 1],
        [129120, 129159, 1],
        [129168, 129197, 1],
        [129200, 129201, 1],
        [129280, 129619, 1],
        [129632, 129645, 1],
        [129648, 129660, 1],
        [129664, 129672, 1],
        [129680, 129725, 1],
        [129727, 129733, 1],
        [129742, 129755, 1],
        [129760, 129768, 1],
        [129776, 129784, 1],
        [129792, 129938, 1],
        [129940, 129994, 1],
        [130032, 130041, 1],
        [917505, 917536, 31],
        [917537, 917631, 1],
      ]
      static foldCommon = [[924, 956, 32]]
      static Coptic = [
        [994, 1007, 1],
        [11392, 11507, 1],
        [11513, 11519, 1],
      ]
      static Cuneiform = [
        [73728, 74649, 1],
        [74752, 74862, 1],
        [74864, 74868, 1],
        [74880, 75075, 1],
      ]
      static Cypriot = [
        [67584, 67589, 1],
        [67592, 67594, 2],
        [67595, 67637, 1],
        [67639, 67640, 1],
        [67644, 67647, 3],
      ]
      static Cypro_Minoan = [[77712, 77810, 1]]
      static Cyrillic = [
        [1024, 1156, 1],
        [1159, 1327, 1],
        [7296, 7304, 1],
        [7467, 7544, 77],
        [11744, 11775, 1],
        [42560, 42655, 1],
        [65070, 65071, 1],
        [122928, 122989, 1],
        [123023, 123023, 1],
      ]
      static Deseret = [[66560, 66639, 1]]
      static Devanagari = [
        [2304, 2384, 1],
        [2389, 2403, 1],
        [2406, 2431, 1],
        [43232, 43263, 1],
        [72448, 72457, 1],
      ]
      static Dives_Akuru = [
        [71936, 71942, 1],
        [71945, 71948, 3],
        [71949, 71955, 1],
        [71957, 71958, 1],
        [71960, 71989, 1],
        [71991, 71992, 1],
        [71995, 72006, 1],
        [72016, 72025, 1],
      ]
      static Dogra = [[71680, 71739, 1]]
      static Duployan = [
        [113664, 113770, 1],
        [113776, 113788, 1],
        [113792, 113800, 1],
        [113808, 113817, 1],
        [113820, 113823, 1],
      ]
      static Egyptian_Hieroglyphs = [[77824, 78933, 1]]
      static Elbasan = [[66816, 66855, 1]]
      static Elymaic = [[69600, 69622, 1]]
      static Ethiopic = [
        [4608, 4680, 1],
        [4682, 4685, 1],
        [4688, 4694, 1],
        [4696, 4698, 2],
        [4699, 4701, 1],
        [4704, 4744, 1],
        [4746, 4749, 1],
        [4752, 4784, 1],
        [4786, 4789, 1],
        [4792, 4798, 1],
        [4800, 4802, 2],
        [4803, 4805, 1],
        [4808, 4822, 1],
        [4824, 4880, 1],
        [4882, 4885, 1],
        [4888, 4954, 1],
        [4957, 4988, 1],
        [4992, 5017, 1],
        [11648, 11670, 1],
        [11680, 11686, 1],
        [11688, 11694, 1],
        [11696, 11702, 1],
        [11704, 11710, 1],
        [11712, 11718, 1],
        [11720, 11726, 1],
        [11728, 11734, 1],
        [11736, 11742, 1],
        [43777, 43782, 1],
        [43785, 43790, 1],
        [43793, 43798, 1],
        [43808, 43814, 1],
        [43816, 43822, 1],
        [124896, 124902, 1],
        [124904, 124907, 1],
        [124909, 124910, 1],
        [124912, 124926, 1],
      ]
      static Georgian = [
        [4256, 4293, 1],
        [4295, 4301, 6],
        [4304, 4346, 1],
        [4348, 4351, 1],
        [7312, 7354, 1],
        [7357, 7359, 1],
        [11520, 11557, 1],
        [11559, 11565, 6],
      ]
      static Glagolitic = [
        [11264, 11359, 1],
        [122880, 122886, 1],
        [122888, 122904, 1],
        [122907, 122913, 1],
        [122915, 122916, 1],
        [122918, 122922, 1],
      ]
      static Gothic = [[66352, 66378, 1]]
      static Grantha = [
        [70400, 70403, 1],
        [70405, 70412, 1],
        [70415, 70416, 1],
        [70419, 70440, 1],
        [70442, 70448, 1],
        [70450, 70451, 1],
        [70453, 70457, 1],
        [70460, 70468, 1],
        [70471, 70472, 1],
        [70475, 70477, 1],
        [70480, 70487, 7],
        [70493, 70499, 1],
        [70502, 70508, 1],
        [70512, 70516, 1],
      ]
      static Greek = [
        [880, 883, 1],
        [885, 887, 1],
        [890, 893, 1],
        [895, 900, 5],
        [902, 904, 2],
        [905, 906, 1],
        [908, 910, 2],
        [911, 929, 1],
        [931, 993, 1],
        [1008, 1023, 1],
        [7462, 7466, 1],
        [7517, 7521, 1],
        [7526, 7530, 1],
        [7615, 7936, 321],
        [7937, 7957, 1],
        [7960, 7965, 1],
        [7968, 8005, 1],
        [8008, 8013, 1],
        [8016, 8023, 1],
        [8025, 8031, 2],
        [8032, 8061, 1],
        [8064, 8116, 1],
        [8118, 8132, 1],
        [8134, 8147, 1],
        [8150, 8155, 1],
        [8157, 8175, 1],
        [8178, 8180, 1],
        [8182, 8190, 1],
        [8486, 43877, 35391],
        [65856, 65934, 1],
        [65952, 119296, 53344],
        [119297, 119365, 1],
      ]
      static foldGreek = [[181, 837, 656]]
      static Gujarati = [
        [2689, 2691, 1],
        [2693, 2701, 1],
        [2703, 2705, 1],
        [2707, 2728, 1],
        [2730, 2736, 1],
        [2738, 2739, 1],
        [2741, 2745, 1],
        [2748, 2757, 1],
        [2759, 2761, 1],
        [2763, 2765, 1],
        [2768, 2784, 16],
        [2785, 2787, 1],
        [2790, 2801, 1],
        [2809, 2815, 1],
      ]
      static Gunjala_Gondi = [
        [73056, 73061, 1],
        [73063, 73064, 1],
        [73066, 73102, 1],
        [73104, 73105, 1],
        [73107, 73112, 1],
        [73120, 73129, 1],
      ]
      static Gurmukhi = [
        [2561, 2563, 1],
        [2565, 2570, 1],
        [2575, 2576, 1],
        [2579, 2600, 1],
        [2602, 2608, 1],
        [2610, 2611, 1],
        [2613, 2614, 1],
        [2616, 2617, 1],
        [2620, 2622, 2],
        [2623, 2626, 1],
        [2631, 2632, 1],
        [2635, 2637, 1],
        [2641, 2649, 8],
        [2650, 2652, 1],
        [2654, 2662, 8],
        [2663, 2678, 1],
      ]
      static Han = [
        [11904, 11929, 1],
        [11931, 12019, 1],
        [12032, 12245, 1],
        [12293, 12295, 2],
        [12321, 12329, 1],
        [12344, 12347, 1],
        [13312, 19903, 1],
        [19968, 40959, 1],
        [63744, 64109, 1],
        [64112, 64217, 1],
        [94178, 94179, 1],
        [94192, 94193, 1],
        [131072, 173791, 1],
        [173824, 177977, 1],
        [177984, 178205, 1],
        [178208, 183969, 1],
        [183984, 191456, 1],
        [191472, 192093, 1],
        [194560, 195101, 1],
        [196608, 201546, 1],
        [201552, 205743, 1],
      ]
      static Hangul = [
        [4352, 4607, 1],
        [12334, 12335, 1],
        [12593, 12686, 1],
        [12800, 12830, 1],
        [12896, 12926, 1],
        [43360, 43388, 1],
        [44032, 55203, 1],
        [55216, 55238, 1],
        [55243, 55291, 1],
        [65440, 65470, 1],
        [65474, 65479, 1],
        [65482, 65487, 1],
        [65490, 65495, 1],
        [65498, 65500, 1],
      ]
      static Hanifi_Rohingya = [
        [68864, 68903, 1],
        [68912, 68921, 1],
      ]
      static Hanunoo = [[5920, 5940, 1]]
      static Hatran = [
        [67808, 67826, 1],
        [67828, 67829, 1],
        [67835, 67839, 1],
      ]
      static Hebrew = [
        [1425, 1479, 1],
        [1488, 1514, 1],
        [1519, 1524, 1],
        [64285, 64310, 1],
        [64312, 64316, 1],
        [64318, 64320, 2],
        [64321, 64323, 2],
        [64324, 64326, 2],
        [64327, 64335, 1],
      ]
      static Hiragana = [
        [12353, 12438, 1],
        [12445, 12447, 1],
        [110593, 110879, 1],
        [110898, 110928, 30],
        [110929, 110930, 1],
        [127488, 127488, 1],
      ]
      static Imperial_Aramaic = [
        [67648, 67669, 1],
        [67671, 67679, 1],
      ]
      static Inherited = [
        [768, 879, 1],
        [1157, 1158, 1],
        [1611, 1621, 1],
        [1648, 2385, 737],
        [2386, 2388, 1],
        [6832, 6862, 1],
        [7376, 7378, 1],
        [7380, 7392, 1],
        [7394, 7400, 1],
        [7405, 7412, 7],
        [7416, 7417, 1],
        [7616, 7679, 1],
        [8204, 8205, 1],
        [8400, 8432, 1],
        [12330, 12333, 1],
        [12441, 12442, 1],
        [65024, 65039, 1],
        [65056, 65069, 1],
        [66045, 66272, 227],
        [70459, 118528, 48069],
        [118529, 118573, 1],
        [118576, 118598, 1],
        [119143, 119145, 1],
        [119163, 119170, 1],
        [119173, 119179, 1],
        [119210, 119213, 1],
        [917760, 917999, 1],
      ]
      static foldInherited = [
        [921, 953, 32],
        [8126, 8126, 1],
      ]
      static Inscriptional_Pahlavi = [
        [68448, 68466, 1],
        [68472, 68479, 1],
      ]
      static Inscriptional_Parthian = [
        [68416, 68437, 1],
        [68440, 68447, 1],
      ]
      static Javanese = [
        [43392, 43469, 1],
        [43472, 43481, 1],
        [43486, 43487, 1],
      ]
      static Kaithi = [
        [69760, 69826, 1],
        [69837, 69837, 1],
      ]
      static Kannada = [
        [3200, 3212, 1],
        [3214, 3216, 1],
        [3218, 3240, 1],
        [3242, 3251, 1],
        [3253, 3257, 1],
        [3260, 3268, 1],
        [3270, 3272, 1],
        [3274, 3277, 1],
        [3285, 3286, 1],
        [3293, 3294, 1],
        [3296, 3299, 1],
        [3302, 3311, 1],
        [3313, 3315, 1],
      ]
      static Katakana = [
        [12449, 12538, 1],
        [12541, 12543, 1],
        [12784, 12799, 1],
        [13008, 13054, 1],
        [13056, 13143, 1],
        [65382, 65391, 1],
        [65393, 65437, 1],
        [110576, 110579, 1],
        [110581, 110587, 1],
        [110589, 110590, 1],
        [110592, 110880, 288],
        [110881, 110882, 1],
        [110933, 110948, 15],
        [110949, 110951, 1],
      ]
      static Kawi = [
        [73472, 73488, 1],
        [73490, 73530, 1],
        [73534, 73561, 1],
      ]
      static Kayah_Li = [
        [43264, 43309, 1],
        [43311, 43311, 1],
      ]
      static Kharoshthi = [
        [68096, 68099, 1],
        [68101, 68102, 1],
        [68108, 68115, 1],
        [68117, 68119, 1],
        [68121, 68149, 1],
        [68152, 68154, 1],
        [68159, 68168, 1],
        [68176, 68184, 1],
      ]
      static Khitan_Small_Script = [
        [94180, 101120, 6940],
        [101121, 101589, 1],
      ]
      static Khmer = [
        [6016, 6109, 1],
        [6112, 6121, 1],
        [6128, 6137, 1],
        [6624, 6655, 1],
      ]
      static Khojki = [
        [70144, 70161, 1],
        [70163, 70209, 1],
      ]
      static Khudawadi = [
        [70320, 70378, 1],
        [70384, 70393, 1],
      ]
      static Lao = [
        [3713, 3714, 1],
        [3716, 3718, 2],
        [3719, 3722, 1],
        [3724, 3747, 1],
        [3749, 3751, 2],
        [3752, 3773, 1],
        [3776, 3780, 1],
        [3782, 3784, 2],
        [3785, 3790, 1],
        [3792, 3801, 1],
        [3804, 3807, 1],
      ]
      static Latin = [
        [65, 90, 1],
        [97, 122, 1],
        [170, 186, 16],
        [192, 214, 1],
        [216, 246, 1],
        [248, 696, 1],
        [736, 740, 1],
        [7424, 7461, 1],
        [7468, 7516, 1],
        [7522, 7525, 1],
        [7531, 7543, 1],
        [7545, 7614, 1],
        [7680, 7935, 1],
        [8305, 8319, 14],
        [8336, 8348, 1],
        [8490, 8491, 1],
        [8498, 8526, 28],
        [8544, 8584, 1],
        [11360, 11391, 1],
        [42786, 42887, 1],
        [42891, 42954, 1],
        [42960, 42961, 1],
        [42963, 42965, 2],
        [42966, 42969, 1],
        [42994, 43007, 1],
        [43824, 43866, 1],
        [43868, 43876, 1],
        [43878, 43881, 1],
        [64256, 64262, 1],
        [65313, 65338, 1],
        [65345, 65370, 1],
        [67456, 67461, 1],
        [67463, 67504, 1],
        [67506, 67514, 1],
        [122624, 122654, 1],
        [122661, 122666, 1],
      ]
      static Lepcha = [
        [7168, 7223, 1],
        [7227, 7241, 1],
        [7245, 7247, 1],
      ]
      static Limbu = [
        [6400, 6430, 1],
        [6432, 6443, 1],
        [6448, 6459, 1],
        [6464, 6468, 4],
        [6469, 6479, 1],
      ]
      static Linear_A = [
        [67072, 67382, 1],
        [67392, 67413, 1],
        [67424, 67431, 1],
      ]
      static Linear_B = [
        [65536, 65547, 1],
        [65549, 65574, 1],
        [65576, 65594, 1],
        [65596, 65597, 1],
        [65599, 65613, 1],
        [65616, 65629, 1],
        [65664, 65786, 1],
      ]
      static Lisu = [
        [42192, 42239, 1],
        [73648, 73648, 1],
      ]
      static Lycian = [[66176, 66204, 1]]
      static Lydian = [
        [67872, 67897, 1],
        [67903, 67903, 1],
      ]
      static Mahajani = [[69968, 70006, 1]]
      static Makasar = [[73440, 73464, 1]]
      static Malayalam = [
        [3328, 3340, 1],
        [3342, 3344, 1],
        [3346, 3396, 1],
        [3398, 3400, 1],
        [3402, 3407, 1],
        [3412, 3427, 1],
        [3430, 3455, 1],
      ]
      static Mandaic = [
        [2112, 2139, 1],
        [2142, 2142, 1],
      ]
      static Manichaean = [
        [68288, 68326, 1],
        [68331, 68342, 1],
      ]
      static Marchen = [
        [72816, 72847, 1],
        [72850, 72871, 1],
        [72873, 72886, 1],
      ]
      static Masaram_Gondi = [
        [72960, 72966, 1],
        [72968, 72969, 1],
        [72971, 73014, 1],
        [73018, 73020, 2],
        [73021, 73023, 2],
        [73024, 73031, 1],
        [73040, 73049, 1],
      ]
      static Medefaidrin = [[93760, 93850, 1]]
      static Meetei_Mayek = [
        [43744, 43766, 1],
        [43968, 44013, 1],
        [44016, 44025, 1],
      ]
      static Mende_Kikakui = [
        [124928, 125124, 1],
        [125127, 125142, 1],
      ]
      static Meroitic_Cursive = [
        [68e3, 68023, 1],
        [68028, 68047, 1],
        [68050, 68095, 1],
      ]
      static Meroitic_Hieroglyphs = [[67968, 67999, 1]]
      static Miao = [
        [93952, 94026, 1],
        [94031, 94087, 1],
        [94095, 94111, 1],
      ]
      static Modi = [
        [71168, 71236, 1],
        [71248, 71257, 1],
      ]
      static Mongolian = [
        [6144, 6145, 1],
        [6148, 6150, 2],
        [6151, 6169, 1],
        [6176, 6264, 1],
        [6272, 6314, 1],
        [71264, 71276, 1],
      ]
      static Mro = [
        [92736, 92766, 1],
        [92768, 92777, 1],
        [92782, 92783, 1],
      ]
      static Multani = [
        [70272, 70278, 1],
        [70280, 70282, 2],
        [70283, 70285, 1],
        [70287, 70301, 1],
        [70303, 70313, 1],
      ]
      static Myanmar = [
        [4096, 4255, 1],
        [43488, 43518, 1],
        [43616, 43647, 1],
      ]
      static Nabataean = [
        [67712, 67742, 1],
        [67751, 67759, 1],
      ]
      static Nag_Mundari = [[124112, 124153, 1]]
      static Nandinagari = [
        [72096, 72103, 1],
        [72106, 72151, 1],
        [72154, 72164, 1],
      ]
      static New_Tai_Lue = [
        [6528, 6571, 1],
        [6576, 6601, 1],
        [6608, 6618, 1],
        [6622, 6623, 1],
      ]
      static Newa = [
        [70656, 70747, 1],
        [70749, 70753, 1],
      ]
      static Nko = [
        [1984, 2042, 1],
        [2045, 2047, 1],
      ]
      static Nushu = [
        [94177, 110960, 16783],
        [110961, 111355, 1],
      ]
      static Nyiakeng_Puachue_Hmong = [
        [123136, 123180, 1],
        [123184, 123197, 1],
        [123200, 123209, 1],
        [123214, 123215, 1],
      ]
      static Ogham = [[5760, 5788, 1]]
      static Ol_Chiki = [[7248, 7295, 1]]
      static Old_Hungarian = [
        [68736, 68786, 1],
        [68800, 68850, 1],
        [68858, 68863, 1],
      ]
      static Old_Italic = [
        [66304, 66339, 1],
        [66349, 66351, 1],
      ]
      static Old_North_Arabian = [[68224, 68255, 1]]
      static Old_Permic = [[66384, 66426, 1]]
      static Old_Persian = [
        [66464, 66499, 1],
        [66504, 66517, 1],
      ]
      static Old_Sogdian = [[69376, 69415, 1]]
      static Old_South_Arabian = [[68192, 68223, 1]]
      static Old_Turkic = [[68608, 68680, 1]]
      static Old_Uyghur = [[69488, 69513, 1]]
      static Oriya = [
        [2817, 2819, 1],
        [2821, 2828, 1],
        [2831, 2832, 1],
        [2835, 2856, 1],
        [2858, 2864, 1],
        [2866, 2867, 1],
        [2869, 2873, 1],
        [2876, 2884, 1],
        [2887, 2888, 1],
        [2891, 2893, 1],
        [2901, 2903, 1],
        [2908, 2909, 1],
        [2911, 2915, 1],
        [2918, 2935, 1],
      ]
      static Osage = [
        [66736, 66771, 1],
        [66776, 66811, 1],
      ]
      static Osmanya = [
        [66688, 66717, 1],
        [66720, 66729, 1],
      ]
      static Pahawh_Hmong = [
        [92928, 92997, 1],
        [93008, 93017, 1],
        [93019, 93025, 1],
        [93027, 93047, 1],
        [93053, 93071, 1],
      ]
      static Palmyrene = [[67680, 67711, 1]]
      static Pau_Cin_Hau = [[72384, 72440, 1]]
      static Phags_Pa = [[43072, 43127, 1]]
      static Phoenician = [
        [67840, 67867, 1],
        [67871, 67871, 1],
      ]
      static Psalter_Pahlavi = [
        [68480, 68497, 1],
        [68505, 68508, 1],
        [68521, 68527, 1],
      ]
      static Rejang = [
        [43312, 43347, 1],
        [43359, 43359, 1],
      ]
      static Runic = [
        [5792, 5866, 1],
        [5870, 5880, 1],
      ]
      static Samaritan = [
        [2048, 2093, 1],
        [2096, 2110, 1],
      ]
      static Saurashtra = [
        [43136, 43205, 1],
        [43214, 43225, 1],
      ]
      static Sharada = [[70016, 70111, 1]]
      static Shavian = [[66640, 66687, 1]]
      static Siddham = [
        [71040, 71093, 1],
        [71096, 71133, 1],
      ]
      static SignWriting = [
        [120832, 121483, 1],
        [121499, 121503, 1],
        [121505, 121519, 1],
      ]
      static Sinhala = [
        [3457, 3459, 1],
        [3461, 3478, 1],
        [3482, 3505, 1],
        [3507, 3515, 1],
        [3517, 3520, 3],
        [3521, 3526, 1],
        [3530, 3535, 5],
        [3536, 3540, 1],
        [3542, 3544, 2],
        [3545, 3551, 1],
        [3558, 3567, 1],
        [3570, 3572, 1],
        [70113, 70132, 1],
      ]
      static Sogdian = [[69424, 69465, 1]]
      static Sora_Sompeng = [
        [69840, 69864, 1],
        [69872, 69881, 1],
      ]
      static Soyombo = [[72272, 72354, 1]]
      static Sundanese = [
        [7040, 7103, 1],
        [7360, 7367, 1],
      ]
      static Syloti_Nagri = [[43008, 43052, 1]]
      static Syriac = [
        [1792, 1805, 1],
        [1807, 1866, 1],
        [1869, 1871, 1],
        [2144, 2154, 1],
      ]
      static Tagalog = [
        [5888, 5909, 1],
        [5919, 5919, 1],
      ]
      static Tagbanwa = [
        [5984, 5996, 1],
        [5998, 6e3, 1],
        [6002, 6003, 1],
      ]
      static Tai_Le = [
        [6480, 6509, 1],
        [6512, 6516, 1],
      ]
      static Tai_Tham = [
        [6688, 6750, 1],
        [6752, 6780, 1],
        [6783, 6793, 1],
        [6800, 6809, 1],
        [6816, 6829, 1],
      ]
      static Tai_Viet = [
        [43648, 43714, 1],
        [43739, 43743, 1],
      ]
      static Takri = [
        [71296, 71353, 1],
        [71360, 71369, 1],
      ]
      static Tamil = [
        [2946, 2947, 1],
        [2949, 2954, 1],
        [2958, 2960, 1],
        [2962, 2965, 1],
        [2969, 2970, 1],
        [2972, 2974, 2],
        [2975, 2979, 4],
        [2980, 2984, 4],
        [2985, 2986, 1],
        [2990, 3001, 1],
        [3006, 3010, 1],
        [3014, 3016, 1],
        [3018, 3021, 1],
        [3024, 3031, 7],
        [3046, 3066, 1],
        [73664, 73713, 1],
        [73727, 73727, 1],
      ]
      static Tangsa = [
        [92784, 92862, 1],
        [92864, 92873, 1],
      ]
      static Tangut = [
        [94176, 94208, 32],
        [94209, 100343, 1],
        [100352, 101119, 1],
        [101632, 101640, 1],
      ]
      static Telugu = [
        [3072, 3084, 1],
        [3086, 3088, 1],
        [3090, 3112, 1],
        [3114, 3129, 1],
        [3132, 3140, 1],
        [3142, 3144, 1],
        [3146, 3149, 1],
        [3157, 3158, 1],
        [3160, 3162, 1],
        [3165, 3168, 3],
        [3169, 3171, 1],
        [3174, 3183, 1],
        [3191, 3199, 1],
      ]
      static Thaana = [[1920, 1969, 1]]
      static Thai = [
        [3585, 3642, 1],
        [3648, 3675, 1],
      ]
      static Tibetan = [
        [3840, 3911, 1],
        [3913, 3948, 1],
        [3953, 3991, 1],
        [3993, 4028, 1],
        [4030, 4044, 1],
        [4046, 4052, 1],
        [4057, 4058, 1],
      ]
      static Tifinagh = [
        [11568, 11623, 1],
        [11631, 11632, 1],
        [11647, 11647, 1],
      ]
      static Tirhuta = [
        [70784, 70855, 1],
        [70864, 70873, 1],
      ]
      static Toto = [[123536, 123566, 1]]
      static Ugaritic = [
        [66432, 66461, 1],
        [66463, 66463, 1],
      ]
      static Vai = [[42240, 42539, 1]]
      static Vithkuqi = [
        [66928, 66938, 1],
        [66940, 66954, 1],
        [66956, 66962, 1],
        [66964, 66965, 1],
        [66967, 66977, 1],
        [66979, 66993, 1],
        [66995, 67001, 1],
        [67003, 67004, 1],
      ]
      static Wancho = [
        [123584, 123641, 1],
        [123647, 123647, 1],
      ]
      static Warang_Citi = [
        [71840, 71922, 1],
        [71935, 71935, 1],
      ]
      static Yezidi = [
        [69248, 69289, 1],
        [69291, 69293, 1],
        [69296, 69297, 1],
      ]
      static Yi = [
        [40960, 42124, 1],
        [42128, 42182, 1],
      ]
      static Zanabazar_Square = [[72192, 72263, 1]]
      static CATEGORIES = new Map([
        ["C", c.C],
        ["Cc", c.Cc],
        ["Cf", c.Cf],
        ["Co", c.Co],
        ["Cs", c.Cs],
        ["L", c.L],
        ["Ll", c.Ll],
        ["Lm", c.Lm],
        ["Lo", c.Lo],
        ["Lt", c.Lt],
        ["Lu", c.Lu],
        ["M", c.M],
        ["Mc", c.Mc],
        ["Me", c.Me],
        ["Mn", c.Mn],
        ["N", c.N],
        ["Nd", c.Nd],
        ["Nl", c.Nl],
        ["No", c.No],
        ["P", c.P],
        ["Pc", c.Pc],
        ["Pd", c.Pd],
        ["Pe", c.Pe],
        ["Pf", c.Pf],
        ["Pi", c.Pi],
        ["Po", c.Po],
        ["Ps", c.Ps],
        ["S", c.S],
        ["Sc", c.Sc],
        ["Sk", c.Sk],
        ["Sm", c.Sm],
        ["So", c.So],
        ["Z", c.Z],
        ["Zl", c.Zl],
        ["Zp", c.Zp],
        ["Zs", c.Zs],
      ])
      static SCRIPTS = new Map([
        ["Adlam", c.Adlam],
        ["Ahom", c.Ahom],
        ["Anatolian_Hieroglyphs", c.Anatolian_Hieroglyphs],
        ["Arabic", c.Arabic],
        ["Armenian", c.Armenian],
        ["Avestan", c.Avestan],
        ["Balinese", c.Balinese],
        ["Bamum", c.Bamum],
        ["Bassa_Vah", c.Bassa_Vah],
        ["Batak", c.Batak],
        ["Bengali", c.Bengali],
        ["Bhaiksuki", c.Bhaiksuki],
        ["Bopomofo", c.Bopomofo],
        ["Brahmi", c.Brahmi],
        ["Braille", c.Braille],
        ["Buginese", c.Buginese],
        ["Buhid", c.Buhid],
        ["Canadian_Aboriginal", c.Canadian_Aboriginal],
        ["Carian", c.Carian],
        ["Caucasian_Albanian", c.Caucasian_Albanian],
        ["Chakma", c.Chakma],
        ["Cham", c.Cham],
        ["Cherokee", c.Cherokee],
        ["Chorasmian", c.Chorasmian],
        ["Common", c.Common],
        ["Coptic", c.Coptic],
        ["Cuneiform", c.Cuneiform],
        ["Cypriot", c.Cypriot],
        ["Cypro_Minoan", c.Cypro_Minoan],
        ["Cyrillic", c.Cyrillic],
        ["Deseret", c.Deseret],
        ["Devanagari", c.Devanagari],
        ["Dives_Akuru", c.Dives_Akuru],
        ["Dogra", c.Dogra],
        ["Duployan", c.Duployan],
        ["Egyptian_Hieroglyphs", c.Egyptian_Hieroglyphs],
        ["Elbasan", c.Elbasan],
        ["Elymaic", c.Elymaic],
        ["Ethiopic", c.Ethiopic],
        ["Georgian", c.Georgian],
        ["Glagolitic", c.Glagolitic],
        ["Gothic", c.Gothic],
        ["Grantha", c.Grantha],
        ["Greek", c.Greek],
        ["Gujarati", c.Gujarati],
        ["Gunjala_Gondi", c.Gunjala_Gondi],
        ["Gurmukhi", c.Gurmukhi],
        ["Han", c.Han],
        ["Hangul", c.Hangul],
        ["Hanifi_Rohingya", c.Hanifi_Rohingya],
        ["Hanunoo", c.Hanunoo],
        ["Hatran", c.Hatran],
        ["Hebrew", c.Hebrew],
        ["Hiragana", c.Hiragana],
        ["Imperial_Aramaic", c.Imperial_Aramaic],
        ["Inherited", c.Inherited],
        ["Inscriptional_Pahlavi", c.Inscriptional_Pahlavi],
        ["Inscriptional_Parthian", c.Inscriptional_Parthian],
        ["Javanese", c.Javanese],
        ["Kaithi", c.Kaithi],
        ["Kannada", c.Kannada],
        ["Katakana", c.Katakana],
        ["Kawi", c.Kawi],
        ["Kayah_Li", c.Kayah_Li],
        ["Kharoshthi", c.Kharoshthi],
        ["Khitan_Small_Script", c.Khitan_Small_Script],
        ["Khmer", c.Khmer],
        ["Khojki", c.Khojki],
        ["Khudawadi", c.Khudawadi],
        ["Lao", c.Lao],
        ["Latin", c.Latin],
        ["Lepcha", c.Lepcha],
        ["Limbu", c.Limbu],
        ["Linear_A", c.Linear_A],
        ["Linear_B", c.Linear_B],
        ["Lisu", c.Lisu],
        ["Lycian", c.Lycian],
        ["Lydian", c.Lydian],
        ["Mahajani", c.Mahajani],
        ["Makasar", c.Makasar],
        ["Malayalam", c.Malayalam],
        ["Mandaic", c.Mandaic],
        ["Manichaean", c.Manichaean],
        ["Marchen", c.Marchen],
        ["Masaram_Gondi", c.Masaram_Gondi],
        ["Medefaidrin", c.Medefaidrin],
        ["Meetei_Mayek", c.Meetei_Mayek],
        ["Mende_Kikakui", c.Mende_Kikakui],
        ["Meroitic_Cursive", c.Meroitic_Cursive],
        ["Meroitic_Hieroglyphs", c.Meroitic_Hieroglyphs],
        ["Miao", c.Miao],
        ["Modi", c.Modi],
        ["Mongolian", c.Mongolian],
        ["Mro", c.Mro],
        ["Multani", c.Multani],
        ["Myanmar", c.Myanmar],
        ["Nabataean", c.Nabataean],
        ["Nag_Mundari", c.Nag_Mundari],
        ["Nandinagari", c.Nandinagari],
        ["New_Tai_Lue", c.New_Tai_Lue],
        ["Newa", c.Newa],
        ["Nko", c.Nko],
        ["Nushu", c.Nushu],
        ["Nyiakeng_Puachue_Hmong", c.Nyiakeng_Puachue_Hmong],
        ["Ogham", c.Ogham],
        ["Ol_Chiki", c.Ol_Chiki],
        ["Old_Hungarian", c.Old_Hungarian],
        ["Old_Italic", c.Old_Italic],
        ["Old_North_Arabian", c.Old_North_Arabian],
        ["Old_Permic", c.Old_Permic],
        ["Old_Persian", c.Old_Persian],
        ["Old_Sogdian", c.Old_Sogdian],
        ["Old_South_Arabian", c.Old_South_Arabian],
        ["Old_Turkic", c.Old_Turkic],
        ["Old_Uyghur", c.Old_Uyghur],
        ["Oriya", c.Oriya],
        ["Osage", c.Osage],
        ["Osmanya", c.Osmanya],
        ["Pahawh_Hmong", c.Pahawh_Hmong],
        ["Palmyrene", c.Palmyrene],
        ["Pau_Cin_Hau", c.Pau_Cin_Hau],
        ["Phags_Pa", c.Phags_Pa],
        ["Phoenician", c.Phoenician],
        ["Psalter_Pahlavi", c.Psalter_Pahlavi],
        ["Rejang", c.Rejang],
        ["Runic", c.Runic],
        ["Samaritan", c.Samaritan],
        ["Saurashtra", c.Saurashtra],
        ["Sharada", c.Sharada],
        ["Shavian", c.Shavian],
        ["Siddham", c.Siddham],
        ["SignWriting", c.SignWriting],
        ["Sinhala", c.Sinhala],
        ["Sogdian", c.Sogdian],
        ["Sora_Sompeng", c.Sora_Sompeng],
        ["Soyombo", c.Soyombo],
        ["Sundanese", c.Sundanese],
        ["Syloti_Nagri", c.Syloti_Nagri],
        ["Syriac", c.Syriac],
        ["Tagalog", c.Tagalog],
        ["Tagbanwa", c.Tagbanwa],
        ["Tai_Le", c.Tai_Le],
        ["Tai_Tham", c.Tai_Tham],
        ["Tai_Viet", c.Tai_Viet],
        ["Takri", c.Takri],
        ["Tamil", c.Tamil],
        ["Tangsa", c.Tangsa],
        ["Tangut", c.Tangut],
        ["Telugu", c.Telugu],
        ["Thaana", c.Thaana],
        ["Thai", c.Thai],
        ["Tibetan", c.Tibetan],
        ["Tifinagh", c.Tifinagh],
        ["Tirhuta", c.Tirhuta],
        ["Toto", c.Toto],
        ["Ugaritic", c.Ugaritic],
        ["Vai", c.Vai],
        ["Vithkuqi", c.Vithkuqi],
        ["Wancho", c.Wancho],
        ["Warang_Citi", c.Warang_Citi],
        ["Yezidi", c.Yezidi],
        ["Yi", c.Yi],
        ["Zanabazar_Square", c.Zanabazar_Square],
      ])
      static FOLD_CATEGORIES = new Map([
        ["L", c.foldL],
        ["Ll", c.foldLl],
        ["Lt", c.foldLt],
        ["Lu", c.foldLu],
        ["M", c.foldM],
        ["Mn", c.foldMn],
      ])
      static FOLD_SCRIPT = new Map([
        ["Common", c.foldCommon],
        ["Greek", c.foldGreek],
        ["Inherited", c.foldInherited],
      ])
    }
    class u {
      static MAX_RUNE = 1114111
      static MAX_ASCII = 127
      static MAX_LATIN1 = 255
      static MAX_BMP = 65535
      static MIN_FOLD = 65
      static MAX_FOLD = 125251
      static is32(e, t) {
        let s = 0,
          i = e.length
        for (; s < i;) {
          let n = s + Math.floor((i - s) / 2),
            a = e[n]
          if (a[0] <= t && t <= a[1]) return (t - a[0]) % a[2] == 0
          t < a[0] ? (i = n) : (s = n + 1)
        }
        return !1
      }
      static is(e, t) {
        if (t <= this.MAX_LATIN1) {
          for (let s of e)
            if (!(t > s[1])) {
              if (t < s[0]) return !1
              return (t - s[0]) % s[2] == 0
            }
          return !1
        }
        return e.length > 0 && t >= e[0][0] && this.is32(e, t)
      }
      static isUpper(e) {
        if (e <= this.MAX_LATIN1) {
          let t = String.fromCodePoint(e)
          return t.toUpperCase() === t && t.toLowerCase() !== t
        }
        return this.is(c.Upper, e)
      }
      static isPrint(e) {
        return e <= this.MAX_LATIN1
          ? (e >= 32 && e < 127) || (e >= 161 && 173 !== e)
          : this.is(c.L, e) || this.is(c.M, e) || this.is(c.N, e) || this.is(c.P, e) || this.is(c.S, e)
      }
      static simpleFold(e) {
        if (c.CASE_ORBIT.has(e)) return c.CASE_ORBIT.get(e)
        let t = o.toLowerCase(e)
        return t !== e ? t : o.toUpperCase(e)
      }
      static equalsIgnoreCase(e, t) {
        if (e < 0 || t < 0 || e === t) return !0
        if (e <= this.MAX_ASCII && t <= this.MAX_ASCII)
          return (
            o.CODES.get("A") <= e && e <= o.CODES.get("Z") && (e |= 32),
            o.CODES.get("A") <= t && t <= o.CODES.get("Z") && (t |= 32),
            e === t
          )
        for (let s = this.simpleFold(e); s !== e; s = this.simpleFold(s)) if (s === t) return !0
        return !1
      }
    }
    class d {
      static METACHARACTERS = "\\.+*?()|[]{}^$"
      static EMPTY_BEGIN_LINE = 1
      static EMPTY_END_LINE = 2
      static EMPTY_BEGIN_TEXT = 4
      static EMPTY_END_TEXT = 8
      static EMPTY_WORD_BOUNDARY = 16
      static EMPTY_NO_WORD_BOUNDARY = 32
      static EMPTY_ALL = -1
      static emptyInts() {
        return []
      }
      static isalnum(e) {
        return (
          (o.CODES.get("0") <= e && e <= o.CODES.get("9")) ||
          (o.CODES.get("a") <= e && e <= o.CODES.get("z")) ||
          (o.CODES.get("A") <= e && e <= o.CODES.get("Z"))
        )
      }
      static unhex(e) {
        return o.CODES.get("0") <= e && e <= o.CODES.get("9")
          ? e - o.CODES.get("0")
          : o.CODES.get("a") <= e && e <= o.CODES.get("f")
            ? e - o.CODES.get("a") + 10
            : o.CODES.get("A") <= e && e <= o.CODES.get("F")
              ? e - o.CODES.get("A") + 10
              : -1
      }
      static escapeRune(e) {
        let t = ""
        if (u.isPrint(e))
          (this.METACHARACTERS.indexOf(String.fromCodePoint(e)) >= 0 && (t += "\\"), (t += String.fromCodePoint(e)))
        else
          switch (e) {
            case o.CODES.get('"'):
              t += '\\"'
              break
            case o.CODES.get("\\"):
              t += "\\\\"
              break
            case o.CODES.get("	"):
              t += "\\t"
              break
            case o.CODES.get("\n"):
              t += "\\n"
              break
            case o.CODES.get("\r"):
              t += "\\r"
              break
            case o.CODES.get("\b"):
              t += "\\b"
              break
            case o.CODES.get("\f"):
              t += "\\f"
              break
            default: {
              let s = e.toString(16)
              e < 256 ? ((t += "\\x"), 1 === s.length && (t += "0"), (t += s)) : (t += `\\x{${s}}`)
            }
          }
        return t
      }
      static stringToRunes(e) {
        return String(e)
          .split("")
          .map((e) => e.codePointAt(0))
      }
      static runeToString(e) {
        return String.fromCodePoint(e)
      }
      static isWordRune(e) {
        return (
          (o.CODES.get("a") <= e && e <= o.CODES.get("z")) ||
          (o.CODES.get("A") <= e && e <= o.CODES.get("Z")) ||
          (o.CODES.get("0") <= e && e <= o.CODES.get("9")) ||
          e === o.CODES.get("_")
        )
      }
      static emptyOpContext(e, t) {
        let s = 0
        return (
          e < 0 && (s |= this.EMPTY_BEGIN_TEXT | this.EMPTY_BEGIN_LINE),
          e === o.CODES.get("\n") && (s |= this.EMPTY_BEGIN_LINE),
          t < 0 && (s |= this.EMPTY_END_TEXT | this.EMPTY_END_LINE),
          t === o.CODES.get("\n") && (s |= this.EMPTY_END_LINE),
          this.isWordRune(e) !== this.isWordRune(t)
            ? (s |= this.EMPTY_WORD_BOUNDARY)
            : (s |= this.EMPTY_NO_WORD_BOUNDARY),
          s
        )
      }
      static quoteMeta(e) {
        return e
          .split("")
          .map((e) => (this.METACHARACTERS.indexOf(e) >= 0 ? `\\${e}` : e))
          .join("")
      }
      static charCount(e) {
        return e > u.MAX_BMP ? 2 : 1
      }
      static stringToUtf8ByteArray(e) {
        if (globalThis.TextEncoder) return Array.from(new TextEncoder().encode(e))
        {
          let t = [],
            s = 0
          for (let i = 0; i < e.length; i++) {
            let n = e.charCodeAt(i)
            n < 128
              ? (t[s++] = n)
              : (n < 2048
                  ? (t[s++] = (n >> 6) | 192)
                  : ((64512 & n) == 55296 && i + 1 < e.length && (64512 & e.charCodeAt(i + 1)) == 56320
                      ? ((n = 65536 + ((1023 & n) << 10) + (1023 & e.charCodeAt(++i))),
                        (t[s++] = (n >> 18) | 240),
                        (t[s++] = ((n >> 12) & 63) | 128))
                      : (t[s++] = (n >> 12) | 224),
                    (t[s++] = ((n >> 6) & 63) | 128)),
                (t[s++] = (63 & n) | 128))
          }
          return t
        }
      }
      static utf8ByteArrayToString(e) {
        if (globalThis.TextDecoder) return new TextDecoder("utf-8").decode(new Uint8Array(e))
        {
          let t = [],
            s = 0,
            i = 0
          for (; s < e.length;) {
            let n = e[s++]
            if (n < 128) t[i++] = String.fromCharCode(n)
            else if (n > 191 && n < 224) {
              let a = e[s++]
              t[i++] = String.fromCharCode(((31 & n) << 6) | (63 & a))
            } else if (n > 239 && n < 365) {
              let a = (((7 & n) << 18) | ((63 & e[s++]) << 12) | ((63 & e[s++]) << 6) | (63 & e[s++])) - 65536
              ;((t[i++] = String.fromCharCode(55296 + (a >> 10))), (t[i++] = String.fromCharCode(56320 + (1023 & a))))
            } else {
              let a = e[s++],
                r = e[s++]
              t[i++] = String.fromCharCode(((15 & n) << 12) | ((63 & a) << 6) | (63 & r))
            }
          }
          return t.join("")
        }
      }
    }
    let f = (e = [], t = 0) => {
      let s = {}
      for (let i = 0; i < e.length; i++) {
        let n = e[i],
          a = t + i
        ;((s[n] = a), (s[a] = n))
      }
      return Object.freeze(s)
    }
    class h {
      static Encoding = f(["UTF_16", "UTF_8"])
      getEncoding() {
        throw Error("not implemented")
      }
      isUTF8Encoding() {
        return this.getEncoding() === h.Encoding.UTF_8
      }
      isUTF16Encoding() {
        return this.getEncoding() === h.Encoding.UTF_16
      }
    }
    class p extends h {
      constructor(e = null) {
        ;(super(), (this.bytes = e))
      }
      getEncoding() {
        return h.Encoding.UTF_8
      }
      asCharSequence() {
        return d.utf8ByteArrayToString(this.bytes)
      }
      asBytes() {
        return this.bytes
      }
      length() {
        return this.bytes.length
      }
    }
    class g extends h {
      constructor(e = null) {
        ;(super(), (this.charSequence = e))
      }
      getEncoding() {
        return h.Encoding.UTF_16
      }
      asCharSequence() {
        return this.charSequence
      }
      asBytes() {
        return this.charSequence
          .toString()
          .split("")
          .map((e) => e.codePointAt(0))
      }
      length() {
        return this.charSequence.length
      }
    }
    class m {
      static utf16(e) {
        return new g(e)
      }
      static utf8(e) {
        return new p(Array.isArray(e) ? e : d.stringToUtf8ByteArray(e))
      }
    }
    class _ extends Error {
      constructor(e) {
        ;(super(e), (this.name = "RE2JSException"))
      }
    }
    class b extends _ {
      constructor(e, t = null) {
        let s = `error parsing regexp: ${e}`
        ;(t && (s += `: \`${t}\``),
          super(s),
          (this.name = "RE2JSSyntaxException"),
          (this.message = s),
          (this.error = e),
          (this.input = t))
      }
      getDescription() {
        return this.error
      }
      getPattern() {
        return this.input
      }
    }
    class x extends _ {
      constructor(e) {
        ;(super(e), (this.name = "RE2JSCompileException"))
      }
    }
    class y extends _ {
      constructor(e) {
        ;(super(e), (this.name = "RE2JSGroupException"))
      }
    }
    class v extends _ {
      constructor(e) {
        ;(super(e), (this.name = "RE2JSFlagsException"))
      }
    }
    class w {
      static quoteReplacement(e) {
        return 0 > e.indexOf("\\") && 0 > e.indexOf("$")
          ? e
          : e
              .split("")
              .map((e) => {
                let t = e.codePointAt(0)
                return t === o.CODES["\\"] || t === o.CODES.$ ? `\\${e}` : e
              })
              .join("")
      }
      constructor(e, t) {
        if (null === e) throw Error("pattern is null")
        this.patternInput = e
        let s = this.patternInput.re2()
        ;((this.patternGroupCount = s.numberOfCapturingGroups()),
          (this.groups = []),
          (this.namedGroups = s.namedGroups),
          t instanceof h
            ? this.resetMatcherInput(t)
            : Array.isArray(t)
              ? this.resetMatcherInput(m.utf8(t))
              : this.resetMatcherInput(m.utf16(t)))
      }
      pattern() {
        return this.patternInput
      }
      reset() {
        return (
          (this.matcherInputLength = this.matcherInput.length()),
          (this.appendPos = 0),
          (this.hasMatch = !1),
          (this.hasGroups = !1),
          (this.anchorFlag = 0),
          this
        )
      }
      resetMatcherInput(e) {
        if (null === e) throw Error("input is null")
        return ((this.matcherInput = e), this.reset(), this)
      }
      start(e = 0) {
        if ("string" == typeof e) {
          let t = this.namedGroups[e]
          if (!Number.isFinite(t)) throw new y(`group '${e}' not found`)
          e = t
        }
        return (this.loadGroup(e), this.groups[2 * e])
      }
      end(e = 0) {
        if ("string" == typeof e) {
          let t = this.namedGroups[e]
          if (!Number.isFinite(t)) throw new y(`group '${e}' not found`)
          e = t
        }
        return (this.loadGroup(e), this.groups[2 * e + 1])
      }
      group(e = 0) {
        if ("string" == typeof e) {
          let t = this.namedGroups[e]
          if (!Number.isFinite(t)) throw new y(`group '${e}' not found`)
          e = t
        }
        let t = this.start(e),
          s = this.end(e)
        return t < 0 && s < 0 ? null : this.substring(t, s)
      }
      groupCount() {
        return this.patternGroupCount
      }
      loadGroup(e) {
        if (e < 0 || e > this.patternGroupCount) throw new y(`Group index out of bounds: ${e}`)
        if (!this.hasMatch) throw new y("perhaps no match attempted")
        if (0 === e || this.hasGroups) return
        let t = this.groups[1] + 1
        t > this.matcherInputLength && (t = this.matcherInputLength)
        let s = this.patternInput
          .re2()
          .matchMachineInput(this.matcherInput, this.groups[0], t, this.anchorFlag, 1 + this.patternGroupCount)
        if (!s[0]) throw new y("inconsistency in matching group data")
        ;((this.groups = s[1]), (this.hasGroups = !0))
      }
      matches() {
        return this.genMatch(0, l.ANCHOR_BOTH)
      }
      lookingAt() {
        return this.genMatch(0, l.ANCHOR_START)
      }
      find(e = null) {
        if (null !== e) {
          if (e < 0 || e > this.matcherInputLength) throw new y(`start index out of bounds: ${e}`)
          return (this.reset(), this.genMatch(e, 0))
        }
        return (
          (e = 0),
          this.hasMatch && ((e = this.groups[1]), this.groups[0] === this.groups[1] && e++),
          this.genMatch(e, l.UNANCHORED)
        )
      }
      genMatch(e, t) {
        let s = this.patternInput.re2().matchMachineInput(this.matcherInput, e, this.matcherInputLength, t, 1)
        return !!s[0] && ((this.groups = s[1]), (this.hasMatch = !0), (this.hasGroups = !1), (this.anchorFlag = t), !0)
      }
      substring(e, t) {
        return this.matcherInput.isUTF8Encoding()
          ? d.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e, t))
          : this.matcherInput.asCharSequence().substring(e, t).toString()
      }
      inputLength() {
        return this.matcherInputLength
      }
      appendReplacement(e, t = !1) {
        let s = "",
          i = this.start(),
          n = this.end()
        return (
          this.appendPos < i && (s += this.substring(this.appendPos, i)),
          (this.appendPos = n),
          (s += t ? this.appendReplacementInternalPerl(e) : this.appendReplacementInternal(e))
        )
      }
      appendReplacementInternal(e) {
        let t = "",
          s = 0,
          i = e.length
        for (let n = 0; n < i - 1; n++) {
          if (e.codePointAt(n) === o.CODES.get("\\")) {
            ;(s < n && (t += e.substring(s, n)), (s = ++n))
            continue
          }
          if (e.codePointAt(n) === o.CODES.get("$")) {
            let a = e.codePointAt(n + 1)
            if (o.CODES.get("0") <= a && a <= o.CODES.get("9")) {
              let r = a - o.CODES.get("0")
              for (
                s < n && (t += e.substring(s, n)), n += 2;
                n < i &&
                !(
                  (a = e.codePointAt(n)) < o.CODES.get("0") ||
                  a > o.CODES.get("9") ||
                  10 * r + a - o.CODES.get("0") > this.patternGroupCount
                );
                n++
              )
                r = 10 * r + a - o.CODES.get("0")
              if (r > this.patternGroupCount) throw new y(`n > number of groups: ${r}`)
              let l = this.group(r)
              ;(null !== l && (t += l), (s = n), n--)
              continue
            }
            if (a === o.CODES.get("{")) {
              s < n && (t += e.substring(s, n))
              let i = ++n + 1
              for (; i < e.length && e.codePointAt(i) !== o.CODES.get("}") && e.codePointAt(i) !== o.CODES.get(" ");)
                i++
              if (i === e.length || e.codePointAt(i) !== o.CODES.get("}"))
                throw new y("named capture group is missing trailing '}'")
              let a = e.substring(n + 1, i)
              ;((t += this.group(a)), (s = i + 1))
            }
          }
        }
        return (s < i && (t += e.substring(s, i)), t)
      }
      appendReplacementInternalPerl(e) {
        let t = "",
          s = 0,
          i = e.length
        for (let n = 0; n < i - 1; n++)
          if (e.codePointAt(n) === o.CODES.get("$")) {
            let a = e.codePointAt(n + 1)
            if (o.CODES.get("$") === a) {
              ;(s < n && (t += e.substring(s, n)), (t += "$"), (s = ++n + 1))
              continue
            }
            if (o.CODES.get("&") === a) {
              s < n && (t += e.substring(s, n))
              let i = this.group(0)
              ;(null !== i ? (t += i) : (t += "$&"), (s = ++n + 1))
              continue
            }
            if (o.CODES.get("1") <= a && a <= o.CODES.get("9")) {
              let r = a - o.CODES.get("0")
              for (
                s < n && (t += e.substring(s, n)), n += 2;
                n < i &&
                !(
                  (a = e.codePointAt(n)) < o.CODES.get("0") ||
                  a > o.CODES.get("9") ||
                  10 * r + a - o.CODES.get("0") > this.patternGroupCount
                );
                n++
              )
                r = 10 * r + a - o.CODES.get("0")
              if (r > this.patternGroupCount) {
                ;((t += `$${r}`), (s = n), n--)
                continue
              }
              let l = this.group(r)
              ;(null !== l && (t += l), (s = n), n--)
              continue
            } else if (a === o.CODES.get("<")) {
              s < n && (t += e.substring(s, n))
              let i = ++n + 1
              for (; i < e.length && e.codePointAt(i) !== o.CODES.get(">") && e.codePointAt(i) !== o.CODES.get(" ");)
                i++
              if (i === e.length || e.codePointAt(i) !== o.CODES.get(">")) {
                ;((t += e.substring(n - 1, i + 1)), (s = i + 1))
                continue
              }
              let a = e.substring(n + 1, i)
              ;(Object.prototype.hasOwnProperty.call(this.namedGroups, a) ? (t += this.group(a)) : (t += `$<${a}>`),
                (s = i + 1))
            }
          }
        return (s < i && (t += e.substring(s, i)), t)
      }
      appendTail() {
        return this.substring(this.appendPos, this.matcherInputLength)
      }
      replaceAll(e, t = !1) {
        return this.replace(e, !0, t)
      }
      replaceFirst(e, t = !1) {
        return this.replace(e, !1, t)
      }
      replace(e, t = !0, s = !1) {
        let i = ""
        for (this.reset(); this.find() && ((i += this.appendReplacement(e, s)), t););
        return i + this.appendTail()
      }
    }
    class A {
      static EOF() {
        return -8
      }
      canCheckPrefix() {
        return !0
      }
      endPos() {
        return this.end
      }
    }
    class j extends A {
      constructor(e, t = 0, s = e.length) {
        ;(super(), (this.bytes = e), (this.start = t), (this.end = s))
      }
      step(e) {
        if ((e += this.start) >= this.end) return A.EOF()
        let t = 255 & this.bytes[e++]
        return (128 & t) == 0
          ? (t << 3) | 1
          : (224 & t) == 192
            ? ((t &= 31), e >= this.end)
              ? A.EOF()
              : ((t = (t << 6) | (63 & this.bytes[e++])) << 3) | 2
            : (240 & t) == 224
              ? ((t &= 15), e + 1 >= this.end)
                ? A.EOF()
                : ((t = ((t = (t << 6) | (63 & this.bytes[e++])) << 6) | (63 & this.bytes[e++])) << 3) | 3
              : ((t &= 7), e + 2 >= this.end)
                ? A.EOF()
                : ((t =
                    ((t = ((t = (t << 6) | (63 & this.bytes[e++])) << 6) | (63 & this.bytes[e++])) << 6) |
                    (63 & this.bytes[e++])) <<
                    3) |
                  4
      }
      index(e, t) {
        t += this.start
        let s = this.indexOf(this.bytes, e.prefixUTF8, t)
        return s < 0 ? s : s - t
      }
      context(e) {
        e += this.start
        let t = -1
        if (e > this.start && e <= this.end) {
          let s = e - 1
          if ((t = this.bytes[s--]) >= 128) {
            let i = e - 4
            for (i < this.start && (i = this.start); s >= i && (192 & this.bytes[s]) == 128;) s--
            ;(s < this.start && (s = this.start), (t = this.step(s) >> 3))
          }
        }
        let s = e < this.end ? this.step(e) >> 3 : -1
        return d.emptyOpContext(t, s)
      }
      indexOf(e, t, s = 0) {
        let i = t.length
        if (0 === i) return -1
        let n = e.length
        for (let a = s; a <= n - i; a++) for (let s = 0; s < i && e[a + s] === t[s]; s++) if (s === i - 1) return a
        return -1
      }
    }
    class S extends A {
      constructor(e, t = 0, s = e.length) {
        ;(super(), (this.charSequence = e), (this.start = t), (this.end = s))
      }
      step(e) {
        if (!((e += this.start) < this.end)) return A.EOF()
        {
          let t = this.charSequence.codePointAt(e)
          return (t << 3) | d.charCount(t)
        }
      }
      index(e, t) {
        t += this.start
        let s = this.charSequence.indexOf(e.prefix, t)
        return s < 0 ? s : s - t
      }
      context(e) {
        let t = (e += this.start) > 0 && e <= this.charSequence.length ? this.charSequence.codePointAt(e - 1) : -1,
          s = e < this.charSequence.length ? this.charSequence.codePointAt(e) : -1
        return d.emptyOpContext(t, s)
      }
    }
    class C {
      static fromUTF8(e, t = 0, s = e.length) {
        return new j(e, t, s)
      }
      static fromUTF16(e, t = 0, s = e.length) {
        return new S(e, t, s)
      }
    }
    class E {
      static Op = f([
        "NO_MATCH",
        "EMPTY_MATCH",
        "LITERAL",
        "CHAR_CLASS",
        "ANY_CHAR_NOT_NL",
        "ANY_CHAR",
        "BEGIN_LINE",
        "END_LINE",
        "BEGIN_TEXT",
        "END_TEXT",
        "WORD_BOUNDARY",
        "NO_WORD_BOUNDARY",
        "CAPTURE",
        "STAR",
        "PLUS",
        "QUEST",
        "REPEAT",
        "CONCAT",
        "ALTERNATE",
        "LEFT_PAREN",
        "VERTICAL_BAR",
      ])
      static isPseudoOp(e) {
        return e >= E.Op.LEFT_PAREN
      }
      static emptySubs() {
        return []
      }
      static quoteIfHyphen(e) {
        return e === o.CODES.get("-") ? "\\" : ""
      }
      static fromRegexp(e) {
        let t = new E(e.op)
        return (
          (t.flags = e.flags),
          (t.subs = e.subs),
          (t.runes = e.runes),
          (t.cap = e.cap),
          (t.min = e.min),
          (t.max = e.max),
          (t.name = e.name),
          (t.namedGroups = e.namedGroups),
          t
        )
      }
      constructor(e) {
        ;((this.op = e),
          (this.flags = 0),
          (this.subs = E.emptySubs()),
          (this.runes = null),
          (this.min = 0),
          (this.max = 0),
          (this.cap = 0),
          (this.name = null),
          (this.namedGroups = {}))
      }
      reinit() {
        ;((this.flags = 0),
          (this.subs = E.emptySubs()),
          (this.runes = null),
          (this.cap = 0),
          (this.min = 0),
          (this.max = 0),
          (this.name = null),
          (this.namedGroups = {}))
      }
      toString() {
        return this.appendTo()
      }
      appendTo() {
        let e = ""
        switch (this.op) {
          case E.Op.NO_MATCH:
            e += "[^\\x00-\\x{10FFFF}]"
            break
          case E.Op.EMPTY_MATCH:
            e += "(?:)"
            break
          case E.Op.STAR:
          case E.Op.PLUS:
          case E.Op.QUEST:
          case E.Op.REPEAT: {
            let t = this.subs[0]
            switch (
              (t.op > E.Op.CAPTURE || (t.op === E.Op.LITERAL && t.runes.length > 1)
                ? (e += `(?:${t.appendTo()})`)
                : (e += t.appendTo()),
              this.op)
            ) {
              case E.Op.STAR:
                e += "*"
                break
              case E.Op.PLUS:
                e += "+"
                break
              case E.Op.QUEST:
                e += "?"
                break
              case E.Op.REPEAT:
                ;((e += `{${this.min}`),
                  this.min !== this.max && ((e += ","), this.max >= 0 && (e += this.max)),
                  (e += "}"))
            }
            ;(this.flags & l.NON_GREEDY) != 0 && (e += "?")
            break
          }
          case E.Op.CONCAT:
            for (let t of this.subs) t.op === E.Op.ALTERNATE ? (e += `(?:${t.appendTo()})`) : (e += t.appendTo())
            break
          case E.Op.ALTERNATE: {
            let t = ""
            for (let s of this.subs) ((e += t), (t = "|"), (e += s.appendTo()))
            break
          }
          case E.Op.LITERAL:
            for (let t of ((this.flags & l.FOLD_CASE) != 0 && (e += "(?i:"), this.runes)) e += d.escapeRune(t)
            ;(this.flags & l.FOLD_CASE) != 0 && (e += ")")
            break
          case E.Op.ANY_CHAR_NOT_NL:
            e += "(?-s:.)"
            break
          case E.Op.ANY_CHAR:
            e += "(?s:.)"
            break
          case E.Op.CAPTURE:
            ;(null === this.name || 0 === this.name.length ? (e += "(") : (e += `(?P<${this.name}>`),
              this.subs[0].op !== E.Op.EMPTY_MATCH && (e += this.subs[0].appendTo()),
              (e += ")"))
            break
          case E.Op.BEGIN_TEXT:
            e += "\\A"
            break
          case E.Op.END_TEXT:
            ;(this.flags & l.WAS_DOLLAR) != 0 ? (e += "(?-m:$)") : (e += "\\z")
            break
          case E.Op.BEGIN_LINE:
            e += "^"
            break
          case E.Op.END_LINE:
            e += "$"
            break
          case E.Op.WORD_BOUNDARY:
            e += "\\b"
            break
          case E.Op.NO_WORD_BOUNDARY:
            e += "\\B"
            break
          case E.Op.CHAR_CLASS:
            if (this.runes.length % 2 != 0) {
              e += "[invalid char class]"
              break
            }
            if (((e += "["), 0 === this.runes.length)) e += "^\\x00-\\x{10FFFF}"
            else if (0 === this.runes[0] && this.runes[this.runes.length - 1] === u.MAX_RUNE) {
              e += "^"
              for (let t = 1; t < this.runes.length - 1; t += 2) {
                let s = this.runes[t] + 1,
                  i = this.runes[t + 1] - 1
                ;((e += E.quoteIfHyphen(s)),
                  (e += d.escapeRune(s)),
                  s !== i && ((e += "-"), (e += E.quoteIfHyphen(i)), (e += d.escapeRune(i))))
              }
            } else
              for (let t = 0; t < this.runes.length; t += 2) {
                let s = this.runes[t],
                  i = this.runes[t + 1]
                ;((e += E.quoteIfHyphen(s)),
                  (e += d.escapeRune(s)),
                  s !== i && ((e += "-"), (e += E.quoteIfHyphen(i)), (e += d.escapeRune(i))))
              }
            e += "]"
            break
          default:
            e += this.op
        }
        return e
      }
      maxCap() {
        let e = 0
        if ((this.op === E.Op.CAPTURE && (e = this.cap), null !== this.subs))
          for (let t of this.subs) {
            let s = t.maxCap()
            e < s && (e = s)
          }
        return e
      }
      equals(e) {
        if (!(null !== e && e instanceof E) || this.op !== e.op) return !1
        switch (this.op) {
          case E.Op.END_TEXT:
            if ((this.flags & l.WAS_DOLLAR) != (e.flags & l.WAS_DOLLAR)) return !1
            break
          case E.Op.LITERAL:
          case E.Op.CHAR_CLASS:
            if (null === this.runes && null === e.runes) break
            if (null === this.runes || null === e.runes || this.runes.length !== e.runes.length) return !1
            for (let t = 0; t < this.runes.length; t++) if (this.runes[t] !== e.runes[t]) return !1
            break
          case E.Op.ALTERNATE:
          case E.Op.CONCAT:
            if (this.subs.length !== e.subs.length) return !1
            for (let t = 0; t < this.subs.length; ++t) if (!this.subs[t].equals(e.subs[t])) return !1
            break
          case E.Op.STAR:
          case E.Op.PLUS:
          case E.Op.QUEST:
            if ((this.flags & l.NON_GREEDY) != (e.flags & l.NON_GREEDY) || !this.subs[0].equals(e.subs[0])) return !1
            break
          case E.Op.REPEAT:
            if (
              (this.flags & l.NON_GREEDY) != (e.flags & l.NON_GREEDY) ||
              this.min !== e.min ||
              this.max !== e.max ||
              !this.subs[0].equals(e.subs[0])
            )
              return !1
            break
          case E.Op.CAPTURE:
            if (
              this.cap !== e.cap ||
              (null === this.name ? null !== e.name : this.name !== e.name) ||
              !this.subs[0].equals(e.subs[0])
            )
              return !1
        }
        return !0
      }
    }
    class k {
      static ALT = 1
      static ALT_MATCH = 2
      static CAPTURE = 3
      static EMPTY_WIDTH = 4
      static FAIL = 5
      static MATCH = 6
      static NOP = 7
      static RUNE = 8
      static RUNE1 = 9
      static RUNE_ANY = 10
      static RUNE_ANY_NOT_NL = 11
      static isRuneOp(e) {
        return k.RUNE <= e && e <= k.RUNE_ANY_NOT_NL
      }
      static escapeRunes(e) {
        let t = '"'
        for (let s of e) t += d.escapeRune(s)
        return t + '"'
      }
      constructor(e) {
        ;((this.op = e), (this.out = 0), (this.arg = 0), (this.runes = null))
      }
      matchRune(e) {
        if (1 === this.runes.length) {
          let t = this.runes[0]
          return (this.arg & l.FOLD_CASE) != 0 ? u.equalsIgnoreCase(t, e) : e === t
        }
        for (let t = 0; t < this.runes.length && t <= 8; t += 2) {
          if (e < this.runes[t]) return !1
          if (e <= this.runes[t + 1]) return !0
        }
        let t = 0,
          s = (this.runes.length / 2) | 0
        for (; t < s;) {
          let i = t + (((s - t) / 2) | 0)
          if (this.runes[2 * i] <= e) {
            if (e <= this.runes[2 * i + 1]) return !0
            t = i + 1
          } else s = i
        }
        return !1
      }
      toString() {
        switch (this.op) {
          case k.ALT:
            return `alt -> ${this.out}, ${this.arg}`
          case k.ALT_MATCH:
            return `altmatch -> ${this.out}, ${this.arg}`
          case k.CAPTURE:
            return `cap ${this.arg} -> ${this.out}`
          case k.EMPTY_WIDTH:
            return `empty ${this.arg} -> ${this.out}`
          case k.MATCH:
            return "match"
          case k.FAIL:
            return "fail"
          case k.NOP:
            return `nop -> ${this.out}`
          case k.RUNE:
            if (null === this.runes) return "rune <null>"
            return [
              "rune ",
              k.escapeRunes(this.runes),
              (this.arg & l.FOLD_CASE) != 0 ? "/i" : "",
              " -> ",
              this.out,
            ].join("")
          case k.RUNE1:
            return `rune1 ${k.escapeRunes(this.runes)} -> ${this.out}`
          case k.RUNE_ANY:
            return `any -> ${this.out}`
          case k.RUNE_ANY_NOT_NL:
            return `anynotnl -> ${this.out}`
          default:
            throw Error("unhandled case in Inst.toString")
        }
      }
    }
    class N {
      constructor() {
        ;((this.inst = []), (this.start = 0), (this.numCap = 2))
      }
      getInst(e) {
        return this.inst[e]
      }
      numInst() {
        return this.inst.length
      }
      addInst(e) {
        this.inst.push(new k(e))
      }
      skipNop(e) {
        let t = this.inst[e]
        for (; t.op === k.NOP || t.op === k.CAPTURE;) e = (t = this.inst[e]).out
        return t
      }
      prefix() {
        let e = "",
          t = this.skipNop(this.start)
        if (!k.isRuneOp(t.op) || 1 !== t.runes.length) return [t.op === k.MATCH, e]
        for (; k.isRuneOp(t.op) && 1 === t.runes.length && (t.arg & l.FOLD_CASE) == 0;)
          ((e += String.fromCodePoint(t.runes[0])), (t = this.skipNop(t.out)))
        return [t.op === k.MATCH, e]
      }
      startCond() {
        let e = 0,
          t = this.start
        e: for (;;) {
          let s = this.inst[t]
          switch (s.op) {
            case k.EMPTY_WIDTH:
              e |= s.arg
              break
            case k.FAIL:
              return -1
            case k.CAPTURE:
            case k.NOP:
              break
            default:
              break e
          }
          t = s.out
        }
        return e
      }
      next(e) {
        let t = this.inst[e >> 1]
        return (1 & e) == 0 ? t.out : t.arg
      }
      patch(e, t) {
        for (; 0 !== e;) {
          let s = this.inst[e >> 1]
          ;(1 & e) == 0 ? ((e = s.out), (s.out = t)) : ((e = s.arg), (s.arg = t))
        }
      }
      append(e, t) {
        if (0 === e) return t
        if (0 === t) return e
        let s = e
        for (;;) {
          let e = this.next(s)
          if (0 === e) break
          s = e
        }
        let i = this.inst[s >> 1]
        return ((1 & s) == 0 ? (i.out = t) : (i.arg = t), e)
      }
      toString() {
        let e = ""
        for (let t = 0; t < this.inst.length; t++) {
          let s = e.length
          ;((e += t),
            t === this.start && (e += "*"),
            (e += "        ".substring(e.length - s)),
            (e += this.inst[t]),
            (e += "\n"))
        }
        return e
      }
    }
    class I {
      constructor(e = 0, t = 0, s = !1) {
        ;((this.i = e), (this.out = t), (this.nullable = s))
      }
    }
    class P {
      static ANY_RUNE_NOT_NL() {
        return [0, o.CODES.get("\n") - 1, o.CODES.get("\n") + 1, u.MAX_RUNE]
      }
      static ANY_RUNE() {
        return [0, u.MAX_RUNE]
      }
      static compileRegexp(e) {
        let t = new P(),
          s = t.compile(e)
        return (t.prog.patch(s.out, t.newInst(k.MATCH).i), (t.prog.start = s.i), t.prog)
      }
      constructor() {
        ;((this.prog = new N()), this.newInst(k.FAIL))
      }
      newInst(e) {
        return (this.prog.addInst(e), new I(this.prog.numInst() - 1, 0, !0))
      }
      nop() {
        let e = this.newInst(k.NOP)
        return ((e.out = e.i << 1), e)
      }
      fail() {
        return new I()
      }
      cap(e) {
        let t = this.newInst(k.CAPTURE)
        return (
          (t.out = t.i << 1),
          (this.prog.getInst(t.i).arg = e),
          this.prog.numCap < e + 1 && (this.prog.numCap = e + 1),
          t
        )
      }
      cat(e, t) {
        return 0 === e.i || 0 === t.i
          ? this.fail()
          : (this.prog.patch(e.out, t.i), new I(e.i, t.out, e.nullable && t.nullable))
      }
      alt(e, t) {
        if (0 === e.i) return t
        if (0 === t.i) return e
        let s = this.newInst(k.ALT),
          i = this.prog.getInst(s.i)
        return (
          (i.out = e.i),
          (i.arg = t.i),
          (s.out = this.prog.append(e.out, t.out)),
          (s.nullable = e.nullable || t.nullable),
          s
        )
      }
      loop(e, t) {
        let s = this.newInst(k.ALT),
          i = this.prog.getInst(s.i)
        return (
          t ? ((i.arg = e.i), (s.out = s.i << 1)) : ((i.out = e.i), (s.out = (s.i << 1) | 1)),
          this.prog.patch(e.out, s.i),
          s
        )
      }
      quest(e, t) {
        let s = this.newInst(k.ALT),
          i = this.prog.getInst(s.i)
        return (
          t ? ((i.arg = e.i), (s.out = s.i << 1)) : ((i.out = e.i), (s.out = (s.i << 1) | 1)),
          (s.out = this.prog.append(s.out, e.out)),
          s
        )
      }
      star(e, t) {
        return e.nullable ? this.quest(this.plus(e, t), t) : this.loop(e, t)
      }
      plus(e, t) {
        return new I(e.i, this.loop(e, t).out, e.nullable)
      }
      empty(e) {
        let t = this.newInst(k.EMPTY_WIDTH)
        return ((this.prog.getInst(t.i).arg = e), (t.out = t.i << 1), t)
      }
      rune(e, t) {
        let s = this.newInst(k.RUNE)
        s.nullable = !1
        let i = this.prog.getInst(s.i)
        return (
          (i.runes = e),
          (t &= l.FOLD_CASE),
          (1 !== e.length || u.simpleFold(e[0]) === e[0]) && (t &= ~l.FOLD_CASE),
          (i.arg = t),
          (s.out = s.i << 1),
          ((t & l.FOLD_CASE) == 0 && 1 === e.length) || (2 === e.length && e[0] === e[1])
            ? (i.op = k.RUNE1)
            : 2 === e.length && 0 === e[0] && e[1] === u.MAX_RUNE
              ? (i.op = k.RUNE_ANY)
              : 4 === e.length &&
                0 === e[0] &&
                e[1] === o.CODES.get("\n") - 1 &&
                e[2] === o.CODES.get("\n") + 1 &&
                e[3] === u.MAX_RUNE &&
                (i.op = k.RUNE_ANY_NOT_NL),
          s
        )
      }
      compile(e) {
        switch (e.op) {
          case E.Op.NO_MATCH:
            return this.fail()
          case E.Op.EMPTY_MATCH:
            return this.nop()
          case E.Op.LITERAL:
            if (0 === e.runes.length) return this.nop()
            {
              let t = null
              for (let s of e.runes) {
                let i = this.rune([s], e.flags)
                t = null === t ? i : this.cat(t, i)
              }
              return t
            }
          case E.Op.CHAR_CLASS:
            return this.rune(e.runes, e.flags)
          case E.Op.ANY_CHAR_NOT_NL:
            return this.rune(P.ANY_RUNE_NOT_NL(), 0)
          case E.Op.ANY_CHAR:
            return this.rune(P.ANY_RUNE(), 0)
          case E.Op.BEGIN_LINE:
            return this.empty(d.EMPTY_BEGIN_LINE)
          case E.Op.END_LINE:
            return this.empty(d.EMPTY_END_LINE)
          case E.Op.BEGIN_TEXT:
            return this.empty(d.EMPTY_BEGIN_TEXT)
          case E.Op.END_TEXT:
            return this.empty(d.EMPTY_END_TEXT)
          case E.Op.WORD_BOUNDARY:
            return this.empty(d.EMPTY_WORD_BOUNDARY)
          case E.Op.NO_WORD_BOUNDARY:
            return this.empty(d.EMPTY_NO_WORD_BOUNDARY)
          case E.Op.CAPTURE: {
            let t = this.cap(e.cap << 1),
              s = this.compile(e.subs[0]),
              i = this.cap((e.cap << 1) | 1)
            return this.cat(this.cat(t, s), i)
          }
          case E.Op.STAR:
            return this.star(this.compile(e.subs[0]), (e.flags & l.NON_GREEDY) != 0)
          case E.Op.PLUS:
            return this.plus(this.compile(e.subs[0]), (e.flags & l.NON_GREEDY) != 0)
          case E.Op.QUEST:
            return this.quest(this.compile(e.subs[0]), (e.flags & l.NON_GREEDY) != 0)
          case E.Op.CONCAT:
            if (0 === e.subs.length) return this.nop()
            {
              let t = null
              for (let s of e.subs) {
                let e = this.compile(s)
                t = null === t ? e : this.cat(t, e)
              }
              return t
            }
          case E.Op.ALTERNATE:
            if (0 === e.subs.length) return this.nop()
            {
              let t = null
              for (let s of e.subs) {
                let e = this.compile(s)
                t = null === t ? e : this.alt(t, e)
              }
              return t
            }
          default:
            throw new x("regexp: unhandled case in compile")
        }
      }
    }
    class M {
      static simplify(e) {
        if (null === e) return null
        switch (e.op) {
          case E.Op.CAPTURE:
          case E.Op.CONCAT:
          case E.Op.ALTERNATE: {
            let t = e
            for (let s = 0; s < e.subs.length; s++) {
              let i = e.subs[s],
                n = M.simplify(i)
              ;(t === e && n !== i && (((t = E.fromRegexp(e)).runes = null), (t.subs = e.subs.slice(0, e.subs.length))),
                t !== e && (t.subs[s] = n))
            }
            return t
          }
          case E.Op.STAR:
          case E.Op.PLUS:
          case E.Op.QUEST: {
            let t = M.simplify(e.subs[0])
            return M.simplify1(e.op, e.flags, t, e)
          }
          case E.Op.REPEAT: {
            if (0 === e.min && 0 === e.max) return new E(E.Op.EMPTY_MATCH)
            let t = M.simplify(e.subs[0])
            if (-1 === e.max) {
              if (0 === e.min) return M.simplify1(E.Op.STAR, e.flags, t, null)
              if (1 === e.min) return M.simplify1(E.Op.PLUS, e.flags, t, null)
              let s = new E(E.Op.CONCAT),
                i = []
              for (let s = 0; s < e.min - 1; s++) i.push(t)
              return (i.push(M.simplify1(E.Op.PLUS, e.flags, t, null)), (s.subs = i.slice(0)), s)
            }
            if (1 === e.min && 1 === e.max) return t
            let s = null
            if (e.min > 0) {
              s = []
              for (let i = 0; i < e.min; i++) s.push(t)
            }
            if (e.max > e.min) {
              let i = M.simplify1(E.Op.QUEST, e.flags, t, null)
              for (let s = e.min + 1; s < e.max; s++) {
                let s = new E(E.Op.CONCAT)
                ;((s.subs = [t, i]), (i = M.simplify1(E.Op.QUEST, e.flags, s, null)))
              }
              if (null === s) return i
              s.push(i)
            }
            if (null !== s) {
              let e = new E(E.Op.CONCAT)
              return ((e.subs = s.slice(0)), e)
            }
            return new E(E.Op.NO_MATCH)
          }
        }
        return e
      }
      static simplify1(e, t, s, i) {
        return s.op === E.Op.EMPTY_MATCH || (e === s.op && (t & l.NON_GREEDY) == (s.flags & l.NON_GREEDY))
          ? s
          : ((null !== i && i.op === e && (i.flags & l.NON_GREEDY) == (t & l.NON_GREEDY) && s === i.subs[0]) ||
              (((i = new E(e)).flags = t), (i.subs = [s])),
            i)
      }
    }
    class T {
      constructor(e, t) {
        ;((this.sign = e), (this.cls = t))
      }
    }
    let O = [48, 57],
      R = [9, 10, 12, 13, 32, 32],
      D = [48, 57, 65, 90, 95, 95, 97, 122],
      L = new Map([
        ["\\d", new T(1, O)],
        ["\\D", new T(-1, O)],
        ["\\s", new T(1, R)],
        ["\\S", new T(-1, R)],
        ["\\w", new T(1, D)],
        ["\\W", new T(-1, D)],
      ]),
      F = [48, 57, 65, 90, 97, 122],
      U = [65, 90, 97, 122],
      B = [0, 127],
      q = [9, 9, 32, 32],
      H = [0, 31, 127, 127],
      Y = [48, 57],
      G = [33, 126],
      z = [97, 122],
      W = [32, 126],
      $ = [33, 47, 58, 64, 91, 96, 123, 126],
      V = [9, 13, 32, 32],
      K = [65, 90],
      Q = [48, 57, 65, 90, 95, 95, 97, 122],
      X = [48, 57, 65, 70, 97, 102],
      Z = new Map([
        ["[:alnum:]", new T(1, F)],
        ["[:^alnum:]", new T(-1, F)],
        ["[:alpha:]", new T(1, U)],
        ["[:^alpha:]", new T(-1, U)],
        ["[:ascii:]", new T(1, B)],
        ["[:^ascii:]", new T(-1, B)],
        ["[:blank:]", new T(1, q)],
        ["[:^blank:]", new T(-1, q)],
        ["[:cntrl:]", new T(1, H)],
        ["[:^cntrl:]", new T(-1, H)],
        ["[:digit:]", new T(1, Y)],
        ["[:^digit:]", new T(-1, Y)],
        ["[:graph:]", new T(1, G)],
        ["[:^graph:]", new T(-1, G)],
        ["[:lower:]", new T(1, z)],
        ["[:^lower:]", new T(-1, z)],
        ["[:print:]", new T(1, W)],
        ["[:^print:]", new T(-1, W)],
        ["[:punct:]", new T(1, $)],
        ["[:^punct:]", new T(-1, $)],
        ["[:space:]", new T(1, V)],
        ["[:^space:]", new T(-1, V)],
        ["[:upper:]", new T(1, K)],
        ["[:^upper:]", new T(-1, K)],
        ["[:word:]", new T(1, Q)],
        ["[:^word:]", new T(-1, Q)],
        ["[:xdigit:]", new T(1, X)],
        ["[:^xdigit:]", new T(-1, X)],
      ])
    class J {
      static charClassToString(e, t) {
        let s = "["
        for (let i = 0; i < t; i += 2) {
          i > 0 && (s += " ")
          let t = e[i],
            n = e[i + 1]
          t === n ? (s += `0x${t.toString(16)}`) : (s += `0x${t.toString(16)}-0x${n.toString(16)}`)
        }
        return s + "]"
      }
      static cmp(e, t, s, i) {
        let n = e[t] - s
        return 0 !== n ? n : i - e[t + 1]
      }
      static qsortIntPair(e, t, s) {
        let i = ((t + s) / 2) & -2,
          n = e[i],
          a = e[i + 1],
          r = t,
          l = s
        for (; r <= l;) {
          for (; r < s && 0 > J.cmp(e, r, n, a);) r += 2
          for (; l > t && J.cmp(e, l, n, a) > 0;) l -= 2
          if (r <= l) {
            if (r !== l) {
              let t = e[r]
              ;((e[r] = e[l]), (e[l] = t), (t = e[r + 1]), (e[r + 1] = e[l + 1]), (e[l + 1] = t))
            }
            ;((r += 2), (l -= 2))
          }
        }
        ;(t < l && J.qsortIntPair(e, t, l), r < s && J.qsortIntPair(e, r, s))
      }
      constructor(e = d.emptyInts()) {
        ;((this.r = e), (this.len = e.length))
      }
      toArray() {
        return this.len === this.r.length ? this.r : this.r.slice(0, this.len)
      }
      cleanClass() {
        if (this.len < 4) return this
        J.qsortIntPair(this.r, 0, this.len - 2)
        let e = 2
        for (let t = 2; t < this.len; t += 2) {
          let s = this.r[t],
            i = this.r[t + 1]
          if (s <= this.r[e - 1] + 1) {
            i > this.r[e - 1] && (this.r[e - 1] = i)
            continue
          }
          ;((this.r[e] = s), (this.r[e + 1] = i), (e += 2))
        }
        return ((this.len = e), this)
      }
      appendLiteral(e, t) {
        return (t & l.FOLD_CASE) != 0 ? this.appendFoldedRange(e, e) : this.appendRange(e, e)
      }
      appendRange(e, t) {
        if (this.len > 0) {
          for (let s = 2; s <= 4; s += 2)
            if (this.len >= s) {
              let i = this.r[this.len - s],
                n = this.r[this.len - s + 1]
              if (e <= n + 1 && i <= t + 1)
                return (e < i && (this.r[this.len - s] = e), t > n && (this.r[this.len - s + 1] = t), this)
            }
        }
        return ((this.r[this.len++] = e), (this.r[this.len++] = t), this)
      }
      appendFoldedRange(e, t) {
        if ((e <= u.MIN_FOLD && t >= u.MAX_FOLD) || t < u.MIN_FOLD || e > u.MAX_FOLD) return this.appendRange(e, t)
        ;(e < u.MIN_FOLD && (this.appendRange(e, u.MIN_FOLD - 1), (e = u.MIN_FOLD)),
          t > u.MAX_FOLD && (this.appendRange(u.MAX_FOLD + 1, t), (t = u.MAX_FOLD)))
        for (let s = e; s <= t; s++) {
          this.appendRange(s, s)
          for (let e = u.simpleFold(s); e !== s; e = u.simpleFold(e)) this.appendRange(e, e)
        }
        return this
      }
      appendClass(e) {
        for (let t = 0; t < e.length; t += 2) this.appendRange(e[t], e[t + 1])
        return this
      }
      appendFoldedClass(e) {
        for (let t = 0; t < e.length; t += 2) this.appendFoldedRange(e[t], e[t + 1])
        return this
      }
      appendNegatedClass(e) {
        let t = 0
        for (let s = 0; s < e.length; s += 2) {
          let i = e[s],
            n = e[s + 1]
          ;(t <= i - 1 && this.appendRange(t, i - 1), (t = n + 1))
        }
        return (t <= u.MAX_RUNE && this.appendRange(t, u.MAX_RUNE), this)
      }
      appendTable(e) {
        for (let t of e) {
          let e = t[0],
            s = t[1],
            i = t[2]
          if (1 === i) {
            this.appendRange(e, s)
            continue
          }
          for (let t = e; t <= s; t += i) this.appendRange(t, t)
        }
        return this
      }
      appendNegatedTable(e) {
        let t = 0
        for (let s of e) {
          let e = s[0],
            i = s[1],
            n = s[2]
          if (1 === n) {
            ;(t <= e - 1 && this.appendRange(t, e - 1), (t = i + 1))
            continue
          }
          for (let s = e; s <= i; s += n) (t <= s - 1 && this.appendRange(t, s - 1), (t = s + 1))
        }
        return (t <= u.MAX_RUNE && this.appendRange(t, u.MAX_RUNE), this)
      }
      appendTableWithSign(e, t) {
        return t < 0 ? this.appendNegatedTable(e) : this.appendTable(e)
      }
      negateClass() {
        let e = 0,
          t = 0
        for (let s = 0; s < this.len; s += 2) {
          let i = this.r[s],
            n = this.r[s + 1]
          ;(e <= i - 1 && ((this.r[t] = e), (this.r[t + 1] = i - 1), (t += 2)), (e = n + 1))
        }
        return ((this.len = t), e <= u.MAX_RUNE && ((this.r[this.len++] = e), (this.r[this.len++] = u.MAX_RUNE)), this)
      }
      appendClassWithSign(e, t) {
        return t < 0 ? this.appendNegatedClass(e) : this.appendClass(e)
      }
      appendGroup(e, t) {
        let s = e.cls
        return (t && (s = new J().appendFoldedClass(s).cleanClass().toArray()), this.appendClassWithSign(s, e.sign))
      }
      toString() {
        return J.charClassToString(this.r, this.len)
      }
    }
    class ee {
      static of(e, t) {
        return new ee(e, t)
      }
      constructor(e, t) {
        ;((this.first = e), (this.second = t))
      }
    }
    class et {
      constructor(e) {
        ;((this.str = e), (this.position = 0))
      }
      pos() {
        return this.position
      }
      rewindTo(e) {
        this.position = e
      }
      more() {
        return this.position < this.str.length
      }
      peek() {
        return this.str.codePointAt(this.position)
      }
      skip(e) {
        this.position += e
      }
      skipString(e) {
        this.position += e.length
      }
      pop() {
        let e = this.str.codePointAt(this.position)
        return ((this.position += d.charCount(e)), e)
      }
      lookingAt(e) {
        return this.rest().startsWith(e)
      }
      rest() {
        return this.str.substring(this.position)
      }
      from(e) {
        return this.str.substring(e, this.position)
      }
      toString() {
        return this.rest()
      }
    }
    class es {
      static ERR_INTERNAL_ERROR = "regexp/syntax: internal error"
      static ERR_INVALID_CHAR_RANGE = "invalid character class range"
      static ERR_INVALID_ESCAPE = "invalid escape sequence"
      static ERR_INVALID_NAMED_CAPTURE = "invalid named capture"
      static ERR_INVALID_PERL_OP = "invalid or unsupported Perl syntax"
      static ERR_INVALID_REPEAT_OP = "invalid nested repetition operator"
      static ERR_INVALID_REPEAT_SIZE = "invalid repeat count"
      static ERR_MISSING_BRACKET = "missing closing ]"
      static ERR_MISSING_PAREN = "missing closing )"
      static ERR_MISSING_REPEAT_ARGUMENT = "missing argument to repetition operator"
      static ERR_TRAILING_BACKSLASH = "trailing backslash at end of expression"
      static ERR_DUPLICATE_NAMED_CAPTURE = "duplicate capture group name"
      static ANY_TABLE() {
        return [[0, u.MAX_RUNE, 1]]
      }
      static unicodeTable(e) {
        return "Any" === e
          ? ee.of(es.ANY_TABLE(), es.ANY_TABLE())
          : c.CATEGORIES.has(e)
            ? ee.of(c.CATEGORIES.get(e), c.FOLD_CATEGORIES.get(e))
            : c.SCRIPTS.has(e)
              ? ee.of(c.SCRIPTS.get(e), c.FOLD_SCRIPT.get(e))
              : null
      }
      static minFoldRune(e) {
        if (e < u.MIN_FOLD || e > u.MAX_FOLD) return e
        let t = e,
          s = e
        for (e = u.simpleFold(e); e !== s; e = u.simpleFold(e)) t > e && (t = e)
        return t
      }
      static leadingRegexp(e) {
        if (e.op === E.Op.EMPTY_MATCH) return null
        if (e.op === E.Op.CONCAT && e.subs.length > 0) {
          let t = e.subs[0]
          return t.op === E.Op.EMPTY_MATCH ? null : t
        }
        return e
      }
      static literalRegexp(e, t) {
        let s = new E(E.Op.LITERAL)
        return ((s.flags = t), (s.runes = d.stringToRunes(e)), s)
      }
      static parse(e, t) {
        return new es(e, t).parseInternal()
      }
      static parseRepeat(e) {
        let t,
          s = e.pos()
        if (!e.more() || !e.lookingAt("{")) return -1
        e.skip(1)
        let i = es.parseInt(e)
        if (-1 === i || !e.more()) return -1
        if (e.lookingAt(",")) {
          if ((e.skip(1), !e.more())) return -1
          if (e.lookingAt("}")) t = -1
          else if (-1 === (t = es.parseInt(e))) return -1
        } else t = i
        if (!e.more() || !e.lookingAt("}")) return -1
        if ((e.skip(1), i < 0 || i > 1e3 || -2 === t || t > 1e3 || (t >= 0 && i > t)))
          throw new b(es.ERR_INVALID_REPEAT_SIZE, e.from(s))
        return (i << 16) | (t & u.MAX_BMP)
      }
      static isValidCaptureName(e) {
        if (0 === e.length) return !1
        for (let t = 0; t < e.length; t++) {
          let s = e.codePointAt(t)
          if (s !== o.CODES.get("_") && !d.isalnum(s)) return !1
        }
        return !0
      }
      static parseInt(e) {
        let t = e.pos()
        for (; e.more() && e.peek() >= o.CODES.get("0") && e.peek() <= o.CODES.get("9");) e.skip(1)
        let s = e.from(t)
        return 0 === s.length || (s.length > 1 && s.codePointAt(0) === o.CODES.get("0"))
          ? -1
          : s.length > 8
            ? -2
            : parseFloat(s, 10)
      }
      static isCharClass(e) {
        return (
          (e.op === E.Op.LITERAL && 1 === e.runes.length) ||
          e.op === E.Op.CHAR_CLASS ||
          e.op === E.Op.ANY_CHAR_NOT_NL ||
          e.op === E.Op.ANY_CHAR
        )
      }
      static matchRune(e, t) {
        switch (e.op) {
          case E.Op.LITERAL:
            return 1 === e.runes.length && e.runes[0] === t
          case E.Op.CHAR_CLASS:
            for (let s = 0; s < e.runes.length; s += 2) if (e.runes[s] <= t && t <= e.runes[s + 1]) return !0
            break
          case E.Op.ANY_CHAR_NOT_NL:
            return t !== o.CODES.get("\n")
          case E.Op.ANY_CHAR:
            return !0
        }
        return !1
      }
      static mergeCharClass(e, t) {
        switch (e.op) {
          case E.Op.ANY_CHAR:
            break
          case E.Op.ANY_CHAR_NOT_NL:
            es.matchRune(t, o.CODES.get("\n")) && (e.op = E.Op.ANY_CHAR)
            break
          case E.Op.CHAR_CLASS:
            t.op === E.Op.LITERAL
              ? (e.runes = new J(e.runes).appendLiteral(t.runes[0], t.flags).toArray())
              : (e.runes = new J(e.runes).appendClass(t.runes).toArray())
            break
          case E.Op.LITERAL:
            if (t.runes[0] === e.runes[0] && t.flags === e.flags) break
            ;((e.op = E.Op.CHAR_CLASS),
              (e.runes = new J().appendLiteral(e.runes[0], e.flags).appendLiteral(t.runes[0], t.flags).toArray()))
        }
      }
      static parseEscape(e) {
        let t = e.pos()
        if ((e.skip(1), !e.more())) throw new b(es.ERR_TRAILING_BACKSLASH)
        let s = e.pop()
        t: switch (s) {
          case o.CODES.get("1"):
          case o.CODES.get("2"):
          case o.CODES.get("3"):
          case o.CODES.get("4"):
          case o.CODES.get("5"):
          case o.CODES.get("6"):
          case o.CODES.get("7"):
            if (!e.more() || e.peek() < o.CODES.get("0") || e.peek() > o.CODES.get("7")) break
          case o.CODES.get("0"): {
            let t = s - o.CODES.get("0")
            for (let s = 1; s < 3 && !(!e.more() || e.peek() < o.CODES.get("0") || e.peek() > o.CODES.get("7")); s++)
              ((t = 8 * t + e.peek() - o.CODES.get("0")), e.skip(1))
            return t
          }
          case o.CODES.get("x"): {
            if (!e.more()) break
            if ((s = e.pop()) === o.CODES.get("{")) {
              let t = 0,
                i = 0
              for (;;) {
                if (!e.more()) break t
                if ((s = e.pop()) === o.CODES.get("}")) break
                let n = d.unhex(s)
                if (n < 0 || (i = 16 * i + n) > u.MAX_RUNE) break t
                t++
              }
              if (0 === t) break
              return i
            }
            let t = d.unhex(s)
            if (!e.more()) break
            s = e.pop()
            let i = d.unhex(s)
            if (t < 0 || i < 0) break
            return 16 * t + i
          }
          case o.CODES.get("a"):
            return o.CODES.get("\x07")
          case o.CODES.get("f"):
            return o.CODES.get("\f")
          case o.CODES.get("n"):
            return o.CODES.get("\n")
          case o.CODES.get("r"):
            return o.CODES.get("\r")
          case o.CODES.get("t"):
            return o.CODES.get("	")
          case o.CODES.get("v"):
            return o.CODES.get("\v")
          default:
            if (!d.isalnum(s)) return s
        }
        throw new b(es.ERR_INVALID_ESCAPE, e.from(t))
      }
      static parseClassChar(e, t) {
        if (!e.more()) throw new b(es.ERR_MISSING_BRACKET, e.from(t))
        return e.lookingAt("\\") ? es.parseEscape(e) : e.pop()
      }
      static concatRunes(e, t) {
        return [...e, ...t]
      }
      constructor(e, t = 0) {
        ;((this.wholeRegexp = e),
          (this.flags = t),
          (this.numCap = 0),
          (this.namedGroups = {}),
          (this.stack = []),
          (this.free = null))
      }
      newRegexp(e) {
        let t = this.free
        return (
          null !== t && null !== t.subs && t.subs.length > 0
            ? ((this.free = t.subs[0]), t.reinit(), (t.op = e))
            : (t = new E(e)),
          t
        )
      }
      reuse(e) {
        ;(null !== e.subs && e.subs.length > 0 && (e.subs[0] = this.free), (this.free = e))
      }
      pop() {
        return this.stack.pop()
      }
      popToPseudo() {
        let e = this.stack.length,
          t = e
        for (; t > 0 && !E.isPseudoOp(this.stack[t - 1].op);) t--
        let s = this.stack.slice(t, e)
        return ((this.stack = this.stack.slice(0, t)), s)
      }
      push(e) {
        if (e.op === E.Op.CHAR_CLASS && 2 === e.runes.length && e.runes[0] === e.runes[1]) {
          if (this.maybeConcat(e.runes[0], this.flags & ~l.FOLD_CASE)) return null
          ;((e.op = E.Op.LITERAL), (e.runes = [e.runes[0]]), (e.flags = this.flags & ~l.FOLD_CASE))
        } else if (
          (e.op === E.Op.CHAR_CLASS &&
            4 === e.runes.length &&
            e.runes[0] === e.runes[1] &&
            e.runes[2] === e.runes[3] &&
            u.simpleFold(e.runes[0]) === e.runes[2] &&
            u.simpleFold(e.runes[2]) === e.runes[0]) ||
          (e.op === E.Op.CHAR_CLASS &&
            2 === e.runes.length &&
            e.runes[0] + 1 === e.runes[1] &&
            u.simpleFold(e.runes[0]) === e.runes[1] &&
            u.simpleFold(e.runes[1]) === e.runes[0])
        ) {
          if (this.maybeConcat(e.runes[0], this.flags | l.FOLD_CASE)) return null
          ;((e.op = E.Op.LITERAL), (e.runes = [e.runes[0]]), (e.flags = this.flags | l.FOLD_CASE))
        } else this.maybeConcat(-1, 0)
        return (this.stack.push(e), e)
      }
      maybeConcat(e, t) {
        let s = this.stack.length
        if (s < 2) return !1
        let i = this.stack[s - 1],
          n = this.stack[s - 2]
        return (
          i.op === E.Op.LITERAL &&
          n.op === E.Op.LITERAL &&
          (i.flags & l.FOLD_CASE) == (n.flags & l.FOLD_CASE) &&
          (((n.runes = es.concatRunes(n.runes, i.runes)), e >= 0)
            ? ((i.runes = [e]), (i.flags = t), !0)
            : (this.pop(), this.reuse(i), !1))
        )
      }
      newLiteral(e, t) {
        let s = this.newRegexp(E.Op.LITERAL)
        return ((s.flags = t), (t & l.FOLD_CASE) != 0 && (e = es.minFoldRune(e)), (s.runes = [e]), s)
      }
      literal(e) {
        this.push(this.newLiteral(e, this.flags))
      }
      op(e) {
        let t = this.newRegexp(e)
        return ((t.flags = this.flags), this.push(t))
      }
      repeat(e, t, s, i, n, a) {
        let r = this.flags
        if ((r & l.PERL_X) != 0 && (n.more() && n.lookingAt("?") && (n.skip(1), (r ^= l.NON_GREEDY)), -1 !== a))
          throw new b(es.ERR_INVALID_REPEAT_OP, n.from(a))
        let o = this.stack.length
        if (0 === o) throw new b(es.ERR_MISSING_REPEAT_ARGUMENT, n.from(i))
        let c = this.stack[o - 1]
        if (E.isPseudoOp(c.op)) throw new b(es.ERR_MISSING_REPEAT_ARGUMENT, n.from(i))
        let u = this.newRegexp(e)
        ;((u.min = t), (u.max = s), (u.flags = r), (u.subs = [c]), (this.stack[o - 1] = u))
      }
      concat() {
        this.maybeConcat(-1, 0)
        let e = this.popToPseudo()
        return 0 === e.length ? this.push(this.newRegexp(E.Op.EMPTY_MATCH)) : this.push(this.collapse(e, E.Op.CONCAT))
      }
      alternate() {
        let e = this.popToPseudo()
        return (e.length > 0 && this.cleanAlt(e[e.length - 1]), 0 === e.length)
          ? this.push(this.newRegexp(E.Op.NO_MATCH))
          : this.push(this.collapse(e, E.Op.ALTERNATE))
      }
      cleanAlt(e) {
        e.op === E.Op.CHAR_CLASS &&
          ((e.runes = new J(e.runes).cleanClass().toArray()),
          2 === e.runes.length && 0 === e.runes[0] && e.runes[1] === u.MAX_RUNE
            ? ((e.runes = null), (e.op = E.Op.ANY_CHAR))
            : 4 === e.runes.length &&
              0 === e.runes[0] &&
              e.runes[1] === o.CODES.get("\n") - 1 &&
              e.runes[2] === o.CODES.get("\n") + 1 &&
              e.runes[3] === u.MAX_RUNE &&
              ((e.runes = null), (e.op = E.Op.ANY_CHAR_NOT_NL)))
      }
      collapse(e, t) {
        if (1 === e.length) return e[0]
        let s = 0
        for (let i of e) s += i.op === t ? i.subs.length : 1
        let i = Array(s).fill(null),
          n = 0
        for (let s of e)
          s.op === t ? (i.splice(n, s.subs.length, ...s.subs), (n += s.subs.length), this.reuse(s)) : (i[n++] = s)
        let a = this.newRegexp(t)
        if (((a.subs = i), t === E.Op.ALTERNATE && ((a.subs = this.factor(a.subs)), 1 === a.subs.length))) {
          let e = a
          ;((a = a.subs[0]), this.reuse(e))
        }
        return a
      }
      factor(e) {
        if (e.length < 2) return e
        let t = 0,
          s = e.length,
          i = 0,
          n = null,
          a = 0,
          r = 0,
          o = 0
        for (let c = 0; c <= s; c++) {
          let u = null,
            d = 0,
            f = 0
          if (c < s) {
            let s = e[t + c]
            if (
              (s.op === E.Op.CONCAT && s.subs.length > 0 && (s = s.subs[0]),
              s.op === E.Op.LITERAL && ((u = s.runes), (d = s.runes.length), (f = s.flags & l.FOLD_CASE)),
              f === r)
            ) {
              let e = 0
              for (; e < a && e < d && n[e] === u[e];) e++
              if (e > 0) {
                a = e
                continue
              }
            }
          }
          if (c === o);
          else if (c === o + 1) e[i++] = e[t + o]
          else {
            let s = this.newRegexp(E.Op.LITERAL)
            ;((s.flags = r), (s.runes = n.slice(0, a)))
            for (let s = o; s < c; s++) e[t + s] = this.removeLeadingString(e[t + s], a)
            let l = this.collapse(e.slice(t + o, t + c), E.Op.ALTERNATE),
              u = this.newRegexp(E.Op.CONCAT)
            ;((u.subs = [s, l]), (e[i++] = u))
          }
          ;((o = c), (n = u), (a = d), (r = f))
        }
        ;((s = i), (t = 0), (o = 0), (i = 0))
        let c = null
        for (let n = 0; n <= s; n++) {
          let a = null
          if (!(
            n < s &&
            ((a = es.leadingRegexp(e[t + n])),
            null !== c &&
              c.equals(a) &&
              (es.isCharClass(c) || (c.op === E.Op.REPEAT && c.min === c.max && es.isCharClass(c.subs[0]))))
          )) {
            if (n === o);
            else if (n === o + 1) e[i++] = e[t + o]
            else {
              let s = c
              for (let s = o; s < n; s++) {
                let i = s !== o
                e[t + s] = this.removeLeadingRegexp(e[t + s], i)
              }
              let a = this.collapse(e.slice(t + o, t + n), E.Op.ALTERNATE),
                r = this.newRegexp(E.Op.CONCAT)
              ;((r.subs = [s, a]), (e[i++] = r))
            }
            ;((o = n), (c = a))
          }
        }
        ;((s = i), (t = 0), (o = 0), (i = 0))
        for (let n = 0; n <= s; n++)
          if (!(n < s && es.isCharClass(e[t + n]))) {
            if (n === o);
            else if (n === o + 1) e[i++] = e[t + o]
            else {
              let s = o
              for (let i = o + 1; i < n; i++) {
                let n = e[t + s],
                  a = e[t + i]
                ;(n.op < a.op ||
                  (n.op === a.op &&
                    (null !== n.runes ? n.runes.length : 0) < (null !== a.runes ? a.runes.length : 0))) &&
                  (s = i)
              }
              let a = e[t + o]
              ;((e[t + o] = e[t + s]), (e[t + s] = a))
              for (let s = o + 1; s < n; s++) (es.mergeCharClass(e[t + o], e[t + s]), this.reuse(e[t + s]))
              ;(this.cleanAlt(e[t + o]), (e[i++] = e[t + o]))
            }
            ;(n < s && (e[i++] = e[t + n]), (o = n + 1))
          }
        ;((s = i), (t = 0), (o = 0), (i = 0))
        for (let n = 0; n < s; ++n)
          (n + 1 < s && e[t + n].op === E.Op.EMPTY_MATCH && e[t + n + 1].op === E.Op.EMPTY_MATCH) || (e[i++] = e[t + n])
        return ((s = i), (t = 0), e.slice(t, s))
      }
      removeLeadingString(e, t) {
        if (e.op === E.Op.CONCAT && e.subs.length > 0) {
          let s = this.removeLeadingString(e.subs[0], t)
          if (((e.subs[0] = s), s.op === E.Op.EMPTY_MATCH))
            switch ((this.reuse(s), e.subs.length)) {
              case 0:
              case 1:
                ;((e.op = E.Op.EMPTY_MATCH), (e.subs = null))
                break
              case 2: {
                let t = e
                ;((e = e.subs[1]), this.reuse(t))
                break
              }
              default:
                e.subs = e.subs.slice(1, e.subs.length)
            }
          return e
        }
        return (
          e.op === E.Op.LITERAL &&
            ((e.runes = e.runes.slice(t, e.runes.length)), 0 === e.runes.length && (e.op = E.Op.EMPTY_MATCH)),
          e
        )
      }
      removeLeadingRegexp(e, t) {
        if (e.op === E.Op.CONCAT && e.subs.length > 0) {
          switch ((t && this.reuse(e.subs[0]), (e.subs = e.subs.slice(1, e.subs.length)), e.subs.length)) {
            case 0:
              ;((e.op = E.Op.EMPTY_MATCH), (e.subs = E.emptySubs()))
              break
            case 1: {
              let t = e
              ;((e = e.subs[0]), this.reuse(t))
            }
          }
          return e
        }
        return (t && this.reuse(e), this.newRegexp(E.Op.EMPTY_MATCH))
      }
      parseInternal() {
        if ((this.flags & l.LITERAL) != 0) return es.literalRegexp(this.wholeRegexp, this.flags)
        let e = -1,
          t = -1,
          s = -1,
          i = new et(this.wholeRegexp)
        for (; i.more();) {
          let n = -1
          t: switch (i.peek()) {
            case o.CODES.get("("):
              if ((this.flags & l.PERL_X) != 0 && i.lookingAt("(?")) {
                this.parsePerlFlags(i)
                break
              }
              ;((this.op(E.Op.LEFT_PAREN).cap = ++this.numCap), i.skip(1))
              break
            case o.CODES.get("|"):
              ;(this.parseVerticalBar(), i.skip(1))
              break
            case o.CODES.get(")"):
              ;(this.parseRightParen(), i.skip(1))
              break
            case o.CODES.get("^"):
              ;((this.flags & l.ONE_LINE) != 0 ? this.op(E.Op.BEGIN_TEXT) : this.op(E.Op.BEGIN_LINE), i.skip(1))
              break
            case o.CODES.get("$"):
              ;((this.flags & l.ONE_LINE) != 0
                ? (this.op(E.Op.END_TEXT).flags |= l.WAS_DOLLAR)
                : this.op(E.Op.END_LINE),
                i.skip(1))
              break
            case o.CODES.get("."):
              ;((this.flags & l.DOT_NL) != 0 ? this.op(E.Op.ANY_CHAR) : this.op(E.Op.ANY_CHAR_NOT_NL), i.skip(1))
              break
            case o.CODES.get("["):
              this.parseClass(i)
              break
            case o.CODES.get("*"):
            case o.CODES.get("+"):
            case o.CODES.get("?"): {
              n = i.pos()
              let a = null
              switch (i.pop()) {
                case o.CODES.get("*"):
                  a = E.Op.STAR
                  break
                case o.CODES.get("+"):
                  a = E.Op.PLUS
                  break
                case o.CODES.get("?"):
                  a = E.Op.QUEST
              }
              this.repeat(a, t, s, n, i, e)
              break
            }
            case o.CODES.get("{"): {
              n = i.pos()
              let a = es.parseRepeat(i)
              if (a < 0) {
                ;(i.rewindTo(n), this.literal(i.pop()))
                break
              }
              ;((t = a >> 16), (s = ((a & u.MAX_BMP) << 16) >> 16), this.repeat(E.Op.REPEAT, t, s, n, i, e))
              break
            }
            case o.CODES.get("\\"): {
              let e = i.pos()
              if ((i.skip(1), (this.flags & l.PERL_X) != 0 && i.more()))
                switch (i.pop()) {
                  case o.CODES.get("A"):
                    this.op(E.Op.BEGIN_TEXT)
                    break t
                  case o.CODES.get("b"):
                    this.op(E.Op.WORD_BOUNDARY)
                    break t
                  case o.CODES.get("B"):
                    this.op(E.Op.NO_WORD_BOUNDARY)
                    break t
                  case o.CODES.get("C"):
                    throw new b(es.ERR_INVALID_ESCAPE, "\\C")
                  case o.CODES.get("Q"): {
                    let e = i.rest(),
                      t = e.indexOf("\\E")
                    ;(t >= 0 && (e = e.substring(0, t)), i.skipString(e), i.skipString("\\E"))
                    let s = 0
                    for (; s < e.length;) {
                      let t = e.codePointAt(s)
                      ;(this.literal(t), (s += d.charCount(t)))
                    }
                    break t
                  }
                  case o.CODES.get("z"):
                    this.op(E.Op.END_TEXT)
                    break t
                  default:
                    i.rewindTo(e)
                }
              let t = this.newRegexp(E.Op.CHAR_CLASS)
              if (((t.flags = this.flags), i.lookingAt("\\p") || i.lookingAt("\\P"))) {
                let e = new J()
                if (this.parseUnicodeClass(i, e)) {
                  ;((t.runes = e.toArray()), this.push(t))
                  break
                }
              }
              let s = new J()
              if (this.parsePerlClassEscape(i, s)) {
                ;((t.runes = s.toArray()), this.push(t))
                break
              }
              ;(i.rewindTo(e), this.reuse(t), this.literal(es.parseEscape(i)))
              break
            }
            default:
              this.literal(i.pop())
          }
          e = n
        }
        if ((this.concat(), this.swapVerticalBar() && this.pop(), this.alternate(), 1 !== this.stack.length))
          throw new b(es.ERR_MISSING_PAREN, this.wholeRegexp)
        return ((this.stack[0].namedGroups = this.namedGroups), this.stack[0])
      }
      parsePerlFlags(e) {
        let t = e.pos(),
          s = e.rest()
        if (s.startsWith("(?P<") || s.startsWith("(?<")) {
          let t = "P" === s.charAt(2) ? 4 : 3,
            i = s.indexOf(">")
          if (i < 0) throw new b(es.ERR_INVALID_NAMED_CAPTURE, s)
          let n = s.substring(t, i)
          if ((e.skipString(n), e.skip(t + 1), !es.isValidCaptureName(n)))
            throw new b(es.ERR_INVALID_NAMED_CAPTURE, s.substring(0, i + 1))
          let a = this.op(E.Op.LEFT_PAREN)
          if (((a.cap = ++this.numCap), this.namedGroups[n])) throw new b(es.ERR_DUPLICATE_NAMED_CAPTURE, n)
          ;((this.namedGroups[n] = this.numCap), (a.name = n))
          return
        }
        e.skip(2)
        let i = this.flags,
          n = 1,
          a = !1
        e: for (; e.more();) {
          let t = e.pop()
          switch (t) {
            case o.CODES.get("i"):
              ;((i |= l.FOLD_CASE), (a = !0))
              break
            case o.CODES.get("m"):
              ;((i &= ~l.ONE_LINE), (a = !0))
              break
            case o.CODES.get("s"):
              ;((i |= l.DOT_NL), (a = !0))
              break
            case o.CODES.get("U"):
              ;((i |= l.NON_GREEDY), (a = !0))
              break
            case o.CODES.get("-"):
              if (n < 0) break e
              ;((n = -1), (i = ~i), (a = !1))
              break
            case o.CODES.get(":"):
            case o.CODES.get(")"):
              if (n < 0) {
                if (!a) break e
                i = ~i
              }
              ;(t === o.CODES.get(":") && this.op(E.Op.LEFT_PAREN), (this.flags = i))
              return
            default:
              break e
          }
        }
        throw new b(es.ERR_INVALID_PERL_OP, e.from(t))
      }
      parseVerticalBar() {
        ;(this.concat(), this.swapVerticalBar() || this.op(E.Op.VERTICAL_BAR))
      }
      swapVerticalBar() {
        let e = this.stack.length
        if (
          e >= 3 &&
          this.stack[e - 2].op === E.Op.VERTICAL_BAR &&
          es.isCharClass(this.stack[e - 1]) &&
          es.isCharClass(this.stack[e - 3])
        ) {
          let t = this.stack[e - 1],
            s = this.stack[e - 3]
          if (t.op > s.op) {
            let i = s
            ;((s = t), (t = i), (this.stack[e - 3] = s))
          }
          return (es.mergeCharClass(s, t), this.reuse(t), this.pop(), !0)
        }
        if (e >= 2) {
          let t = this.stack[e - 1],
            s = this.stack[e - 2]
          if (s.op === E.Op.VERTICAL_BAR)
            return (e >= 3 && this.cleanAlt(this.stack[e - 3]), (this.stack[e - 2] = t), (this.stack[e - 1] = s), !0)
        }
        return !1
      }
      parseRightParen() {
        if ((this.concat(), this.swapVerticalBar() && this.pop(), this.alternate(), this.stack.length < 2))
          throw new b(es.ERR_INTERNAL_ERROR, "stack underflow")
        let e = this.pop(),
          t = this.pop()
        if (t.op !== E.Op.LEFT_PAREN) throw new b(es.ERR_MISSING_PAREN, this.wholeRegexp)
        ;((this.flags = t.flags), 0 === t.cap ? this.push(e) : ((t.op = E.Op.CAPTURE), (t.subs = [e]), this.push(t)))
      }
      parsePerlClassEscape(e, t) {
        let s = e.pos()
        if ((this.flags & l.PERL_X) == 0 || !e.more() || e.pop() !== o.CODES.get("\\") || !e.more()) return !1
        e.pop()
        let i = e.from(s),
          n = L.has(i) ? L.get(i) : null
        return null !== n && (t.appendGroup(n, (this.flags & l.FOLD_CASE) != 0), !0)
      }
      parseNamedClass(e, t) {
        let s = e.rest(),
          i = s.indexOf(":]")
        if (i < 0) return !1
        let n = s.substring(0, i + 2)
        e.skipString(n)
        let a = Z.has(n) ? Z.get(n) : null
        if (null === a) throw new b(es.ERR_INVALID_CHAR_RANGE, n)
        return (t.appendGroup(a, (this.flags & l.FOLD_CASE) != 0), !0)
      }
      parseUnicodeClass(e, t) {
        let s,
          i = e.pos()
        if ((this.flags & l.UNICODE_GROUPS) == 0 || (!e.lookingAt("\\p") && !e.lookingAt("\\P"))) return !1
        e.skip(1)
        let n = 1,
          a = e.pop()
        if ((a === o.CODES.get("P") && (n = -1), !e.more()))
          throw (e.rewindTo(i), new b(es.ERR_INVALID_CHAR_RANGE, e.rest()))
        if ((a = e.pop()) !== o.CODES.get("{")) s = d.runeToString(a)
        else {
          let t = e.rest(),
            n = t.indexOf("}")
          if (n < 0) throw (e.rewindTo(i), new b(es.ERR_INVALID_CHAR_RANGE, e.rest()))
          ;((s = t.substring(0, n)), e.skipString(s), e.skip(1))
        }
        0 !== s.length && s.codePointAt(0) === o.CODES.get("^") && ((n = 0 - n), (s = s.substring(1)))
        let r = es.unicodeTable(s)
        if (null === r) throw new b(es.ERR_INVALID_CHAR_RANGE, e.from(i))
        let c = r.first,
          u = r.second
        if ((this.flags & l.FOLD_CASE) == 0 || null === u) t.appendTableWithSign(c, n)
        else {
          let e = new J().appendTable(c).appendTable(u).cleanClass().toArray()
          t.appendClassWithSign(e, n)
        }
        return !0
      }
      parseClass(e) {
        let t = e.pos()
        e.skip(1)
        let s = this.newRegexp(E.Op.CHAR_CLASS)
        s.flags = this.flags
        let i = new J(),
          n = 1
        e.more() &&
          e.lookingAt("^") &&
          ((n = -1), e.skip(1), (this.flags & l.CLASS_NL) == 0 && i.appendRange(o.CODES.get("\n"), o.CODES.get("\n")))
        let a = !0
        for (; !e.more() || e.peek() !== o.CODES.get("]") || a;) {
          if (e.more() && e.lookingAt("-") && (this.flags & l.PERL_X) == 0 && !a) {
            let s = e.rest()
            if ("-" === s || !s.startsWith("-]")) throw (e.rewindTo(t), new b(es.ERR_INVALID_CHAR_RANGE, e.rest()))
          }
          a = !1
          let s = e.pos()
          if (e.lookingAt("[:")) {
            if (this.parseNamedClass(e, i)) continue
            e.rewindTo(s)
          }
          if (this.parseUnicodeClass(e, i) || this.parsePerlClassEscape(e, i)) continue
          e.rewindTo(s)
          let n = es.parseClassChar(e, t),
            r = n
          if (e.more() && e.lookingAt("-")) {
            if ((e.skip(1), e.more() && e.lookingAt("]"))) e.skip(-1)
            else if ((r = es.parseClassChar(e, t)) < n) throw new b(es.ERR_INVALID_CHAR_RANGE, e.from(s))
          }
          ;(this.flags & l.FOLD_CASE) == 0 ? i.appendRange(n, r) : i.appendFoldedRange(n, r)
        }
        ;(e.skip(1), i.cleanClass(), n < 0 && i.negateClass(), (s.runes = i.toArray()), this.push(s))
      }
    }
    class ei {
      constructor() {
        ;((this.inst = null), (this.cap = []))
      }
    }
    class en {
      constructor() {
        ;((this.sparse = []), (this.densePcs = []), (this.denseThreads = []), (this.size = 0))
      }
      contains(e) {
        let t = this.sparse[e]
        return t < this.size && this.densePcs[t] === e
      }
      isEmpty() {
        return 0 === this.size
      }
      add(e) {
        let t = this.size++
        return ((this.sparse[e] = t), (this.denseThreads[t] = null), (this.densePcs[t] = e), t)
      }
      clear() {
        ;((this.sparse = []), (this.densePcs = []), (this.denseThreads = []), (this.size = 0))
      }
      toString() {
        let e = "{"
        for (let t = 0; t < this.size; t++) (0 !== t && (e += ", "), (e += this.densePcs[t]))
        return e + "}"
      }
    }
    class ea {
      static fromRE2(e) {
        let t = new ea()
        return (
          (t.prog = e.prog),
          (t.re2 = e),
          (t.q0 = new en(t.prog.numInst())),
          (t.q1 = new en(t.prog.numInst())),
          (t.pool = []),
          (t.poolSize = 0),
          (t.matched = !1),
          (t.matchcap = Array(t.prog.numCap < 2 ? 2 : t.prog.numCap).fill(0)),
          (t.ncap = 0),
          t
        )
      }
      static fromMachine(e) {
        let t = new ea()
        return (
          (t.re2 = e.re2),
          (t.prog = e.prog),
          (t.q0 = e.q0),
          (t.q1 = e.q1),
          (t.pool = e.pool),
          (t.poolSize = e.poolSize),
          (t.matched = e.matched),
          (t.matchcap = e.matchcap),
          (t.ncap = e.ncap),
          t
        )
      }
      init(e) {
        ;((this.ncap = e), e > this.matchcap.length ? this.initNewCap(e) : this.resetCap(e))
      }
      resetCap(e) {
        for (let t = 0; t < this.poolSize; t++) this.pool[t].cap = Array(e).fill(0)
      }
      initNewCap(e) {
        for (let t = 0; t < this.poolSize; t++) this.pool[t].cap = Array(e).fill(0)
        this.matchcap = Array(e).fill(0)
      }
      submatches() {
        return 0 === this.ncap ? d.emptyInts() : this.matchcap.slice(0, this.ncap)
      }
      alloc(e) {
        let t
        return (this.poolSize > 0 ? (this.poolSize--, (t = this.pool[this.poolSize])) : (t = new ei()), (t.inst = e), t)
      }
      freeQueue(e, t = 0) {
        let s = e.size - t,
          i = this.poolSize + s
        this.pool.length < i && (this.pool = this.pool.slice(0, Math.max(2 * this.pool.length, i)))
        for (let s = t; s < e.size; s++) {
          let t = e.denseThreads[s]
          null !== t && ((this.pool[this.poolSize] = t), this.poolSize++)
        }
        e.clear()
      }
      freeThread(e) {
        ;(this.pool.length <= this.poolSize && (this.pool = this.pool.slice(0, 2 * this.pool.length)),
          (this.pool[this.poolSize] = e),
          this.poolSize++)
      }
      match(e, t, s) {
        let i,
          n = this.re2.cond
        if (n === d.EMPTY_ALL || ((s === l.ANCHOR_START || s === l.ANCHOR_BOTH) && 0 !== t)) return !1
        ;((this.matched = !1), (this.matchcap = Array(this.prog.numCap).fill(-1)))
        let a = this.q0,
          r = this.q1,
          o = e.step(t),
          c = o >> 3,
          u = 7 & o,
          f = -1,
          h = 0
        for (
          o !== A.EOF() && ((f = (o = e.step(t + u)) >> 3), (h = 7 & o)),
            i = 0 === t ? d.emptyOpContext(-1, c) : e.context(t);
          ;
        ) {
          if (a.isEmpty()) {
            if (((n & d.EMPTY_BEGIN_TEXT) != 0 && 0 !== t) || this.matched) break
            if (0 !== this.re2.prefix.length && f !== this.re2.prefixRune && e.canCheckPrefix()) {
              let s = e.index(this.re2, t)
              if (s < 0) break
              ;((t += s), (c = (o = e.step(t)) >> 3), (u = 7 & o), (f = (o = e.step(t + u)) >> 3), (h = 7 & o))
            }
          }
          this.matched ||
            (0 !== t && s !== l.UNANCHORED) ||
            (this.ncap > 0 && (this.matchcap[0] = t), this.add(a, this.prog.start, t, this.matchcap, i, null))
          let p = t + u
          if (
            ((i = e.context(p)),
            this.step(a, r, t, p, c, i, s, t === e.endPos()),
            0 === u || (0 === this.ncap && this.matched))
          )
            break
          ;((t += u), (c = f), (u = h), -1 !== c && ((f = (o = e.step(t + u)) >> 3), (h = 7 & o)))
          let g = a
          ;((a = r), (r = g))
        }
        return (this.freeQueue(r), this.matched)
      }
      step(e, t, s, i, n, a, r, c) {
        let u = this.re2.longest
        for (let d = 0; d < e.size; d++) {
          let f = e.denseThreads[d]
          if (null === f) continue
          if (u && this.matched && this.ncap > 0 && this.matchcap[0] < f.cap[0]) {
            this.freeThread(f)
            continue
          }
          let h = f.inst,
            p = !1
          switch (h.op) {
            case k.MATCH:
              if (r === l.ANCHOR_BOTH && !c) break
              ;(this.ncap > 0 &&
                (!u || !this.matched || this.matchcap[1] < s) &&
                ((f.cap[1] = s), (this.matchcap = f.cap.slice(0, this.ncap))),
                u || this.freeQueue(e, d + 1),
                (this.matched = !0))
              break
            case k.RUNE:
              p = h.matchRune(n)
              break
            case k.RUNE1:
              p = n === h.runes[0]
              break
            case k.RUNE_ANY:
              p = !0
              break
            case k.RUNE_ANY_NOT_NL:
              p = n !== o.CODES.get("\n")
              break
            default:
              throw Error("bad inst")
          }
          ;(p && (f = this.add(t, h.out, i, f.cap, a, f)),
            null !== f && (this.freeThread(f), (e.denseThreads[d] = null)))
        }
        e.clear()
      }
      add(e, t, s, i, n, a) {
        if (0 === t || e.contains(t)) return a
        let r = e.add(t),
          l = this.prog.inst[t]
        switch (l.op) {
          case k.FAIL:
            break
          case k.ALT:
          case k.ALT_MATCH:
            ;((a = this.add(e, l.out, s, i, n, a)), (a = this.add(e, l.arg, s, i, n, a)))
            break
          case k.EMPTY_WIDTH:
            ;(l.arg & ~n) == 0 && (a = this.add(e, l.out, s, i, n, a))
            break
          case k.NOP:
            a = this.add(e, l.out, s, i, n, a)
            break
          case k.CAPTURE:
            if (l.arg < this.ncap) {
              let t = i[l.arg]
              ;((i[l.arg] = s), this.add(e, l.out, s, i, n, null), (i[l.arg] = t))
            } else a = this.add(e, l.out, s, i, n, a)
            break
          case k.MATCH:
          case k.RUNE:
          case k.RUNE1:
          case k.RUNE_ANY:
          case k.RUNE_ANY_NOT_NL:
            ;(null === a ? (a = this.alloc(l)) : (a.inst = l),
              this.ncap > 0 && a.cap !== i && (a.cap = i.slice(0, this.ncap)),
              (e.denseThreads[r] = a),
              (a = null))
            break
          default:
            throw Error("unhandled")
        }
        return a
      }
    }
    class er {
      constructor(e) {
        this.value = e
      }
      get() {
        return this.value
      }
      set(e) {
        this.value = e
      }
      compareAndSet(e, t) {
        return this.value === e && ((this.value = t), !0)
      }
    }
    class el {
      static initTest(e) {
        let t = el.compile(e),
          s = new el(t.expr, t.prog, t.numSubexp, t.longest)
        return (
          (s.cond = t.cond),
          (s.prefix = t.prefix),
          (s.prefixUTF8 = t.prefixUTF8),
          (s.prefixComplete = t.prefixComplete),
          (s.prefixRune = t.prefixRune),
          s
        )
      }
      static compile(e) {
        return el.compileImpl(e, l.PERL, !1)
      }
      static compilePOSIX(e) {
        return el.compileImpl(e, l.POSIX, !0)
      }
      static compileImpl(e, t, s) {
        let i = es.parse(e, t),
          n = i.maxCap()
        i = M.simplify(i)
        let a = P.compileRegexp(i),
          r = new el(e, a, n, s),
          [l, o] = a.prefix()
        return (
          (r.prefixComplete = l),
          (r.prefix = o),
          (r.prefixUTF8 = d.stringToUtf8ByteArray(r.prefix)),
          r.prefix.length > 0 && (r.prefixRune = r.prefix.codePointAt(0)),
          (r.namedGroups = i.namedGroups),
          r
        )
      }
      static match(e, t) {
        return el.compile(e).match(t)
      }
      constructor(e, t, s = 0, i = 0) {
        ;((this.expr = e),
          (this.prog = t),
          (this.numSubexp = s),
          (this.longest = i),
          (this.cond = t.startCond()),
          (this.prefix = null),
          (this.prefixUTF8 = null),
          (this.prefixComplete = !1),
          (this.prefixRune = 0),
          (this.pooled = new er()))
      }
      numberOfCapturingGroups() {
        return this.numSubexp
      }
      get() {
        let e
        do e = this.pooled.get()
        while (e && !this.pooled.compareAndSet(e, e.next))
        return e
      }
      reset() {
        this.pooled.set(null)
      }
      put(e, t) {
        let s = this.pooled.get()
        do ((s = this.pooled.get()), !t && s && ((e = ea.fromMachine(e)), (t = !0)), e.next !== s && (e.next = s))
        while (!this.pooled.compareAndSet(s, e))
      }
      toString() {
        return this.expr
      }
      doExecute(e, t, s, i) {
        let n = this.get(),
          a = !1
        ;(n ? null !== n.next && ((n = ea.fromMachine(n)), (a = !0)) : ((n = ea.fromRE2(this)), (a = !0)), n.init(i))
        let r = n.match(e, t, s) ? n.submatches() : null
        return (this.put(n, a), r)
      }
      match(e) {
        return null !== this.doExecute(C.fromUTF16(e), 0, l.UNANCHORED, 0)
      }
      matchWithGroup(e, t, s, i, n) {
        return (e instanceof h || (e = m.utf16(e)), this.matchMachineInput(e, t, s, i, n))
      }
      matchMachineInput(e, t, s, i, n) {
        if (t > s) return [!1, null]
        let a = e.isUTF16Encoding() ? C.fromUTF16(e.asCharSequence(), 0, s) : C.fromUTF8(e.asBytes(), 0, s),
          r = this.doExecute(a, t, i, 2 * n)
        return null === r ? [!1, null] : [!0, r]
      }
      matchUTF8(e) {
        return null !== this.doExecute(C.fromUTF8(e), 0, l.UNANCHORED, 0)
      }
      replaceAll(e, t) {
        return this.replaceAllFunc(e, () => t, 2 * e.length + 1)
      }
      replaceFirst(e, t) {
        return this.replaceAllFunc(e, () => t, 1)
      }
      replaceAllFunc(e, t, s) {
        let i = 0,
          n = 0,
          a = "",
          r = C.fromUTF16(e),
          o = 0
        for (; n <= e.length;) {
          let c = this.doExecute(r, n, l.UNANCHORED, 2)
          if (null === c || 0 === c.length) break
          ;((a += e.substring(i, c[0])),
            (c[1] > i || 0 === c[0]) && ((a += t(e.substring(c[0], c[1]))), o++),
            (i = c[1]))
          let u = 7 & r.step(n)
          if ((n + u > c[1] ? (n += u) : n + 1 > c[1] ? n++ : (n = c[1]), o >= s)) break
        }
        return a + e.substring(i)
      }
      pad(e) {
        if (null === e) return null
        let t = (1 + this.numSubexp) * 2
        if (e.length < t) {
          let s = Array(t).fill(-1)
          for (let t = 0; t < e.length; t++) s[t] = e[t]
          e = s
        }
        return e
      }
      allMatches(e, t, s = (e) => e) {
        let i = [],
          n = e.endPos()
        t < 0 && (t = n + 1)
        let a = 0,
          r = 0,
          o = -1
        for (; r < t && a <= n;) {
          let t = this.doExecute(e, a, l.UNANCHORED, this.prog.numCap)
          if (null === t || 0 === t.length) break
          let c = !0
          if (t[1] === a) {
            t[0] === o && (c = !1)
            let s = e.step(a)
            s < 0 ? (a = n + 1) : (a += 7 & s)
          } else a = t[1]
          ;((o = t[1]), c && (i.push(s(this.pad(t))), r++))
        }
        return i
      }
      findUTF8(e) {
        let t = this.doExecute(C.fromUTF8(e), 0, l.UNANCHORED, 2)
        return null === t ? null : e.slice(t[0], t[1])
      }
      findUTF8Index(e) {
        let t = this.doExecute(C.fromUTF8(e), 0, l.UNANCHORED, 2)
        return null === t ? null : t.slice(0, 2)
      }
      find(e) {
        let t = this.doExecute(C.fromUTF16(e), 0, l.UNANCHORED, 2)
        return null === t ? "" : e.substring(t[0], t[1])
      }
      findIndex(e) {
        return this.doExecute(C.fromUTF16(e), 0, l.UNANCHORED, 2)
      }
      findUTF8Submatch(e) {
        let t = this.doExecute(C.fromUTF8(e), 0, l.UNANCHORED, this.prog.numCap)
        if (null === t) return null
        let s = Array(1 + this.numSubexp).fill(null)
        for (let i = 0; i < s.length; i++) 2 * i < t.length && t[2 * i] >= 0 && (s[i] = e.slice(t[2 * i], t[2 * i + 1]))
        return s
      }
      findUTF8SubmatchIndex(e) {
        return this.pad(this.doExecute(C.fromUTF8(e), 0, l.UNANCHORED, this.prog.numCap))
      }
      findSubmatch(e) {
        let t = this.doExecute(C.fromUTF16(e), 0, l.UNANCHORED, this.prog.numCap)
        if (null === t) return null
        let s = Array(1 + this.numSubexp).fill(null)
        for (let i = 0; i < s.length; i++)
          2 * i < t.length && t[2 * i] >= 0 && (s[i] = e.substring(t[2 * i], t[2 * i + 1]))
        return s
      }
      findSubmatchIndex(e) {
        return this.pad(this.doExecute(C.fromUTF16(e), 0, l.UNANCHORED, this.prog.numCap))
      }
      findAllUTF8(e, t) {
        let s = this.allMatches(C.fromUTF8(e), t, (t) => e.slice(t[0], t[1]))
        return 0 === s.length ? null : s
      }
      findAllUTF8Index(e, t) {
        let s = this.allMatches(C.fromUTF8(e), t, (e) => e.slice(0, 2))
        return 0 === s.length ? null : s
      }
      findAll(e, t) {
        let s = this.allMatches(C.fromUTF16(e), t, (t) => e.substring(t[0], t[1]))
        return 0 === s.length ? null : s
      }
      findAllIndex(e, t) {
        let s = this.allMatches(C.fromUTF16(e), t, (e) => e.slice(0, 2))
        return 0 === s.length ? null : s
      }
      findAllUTF8Submatch(e, t) {
        let s = this.allMatches(C.fromUTF8(e), t, (t) => {
          let s = Array((t.length / 2) | 0).fill(null)
          for (let i = 0; i < s.length; i++) t[2 * i] >= 0 && (s[i] = e.slice(t[2 * i], t[2 * i + 1]))
          return s
        })
        return 0 === s.length ? null : s
      }
      findAllUTF8SubmatchIndex(e, t) {
        let s = this.allMatches(C.fromUTF8(e), t)
        return 0 === s.length ? null : s
      }
      findAllSubmatch(e, t) {
        let s = this.allMatches(C.fromUTF16(e), t, (t) => {
          let s = Array((t.length / 2) | 0).fill(null)
          for (let i = 0; i < s.length; i++) t[2 * i] >= 0 && (s[i] = e.substring(t[2 * i], t[2 * i + 1]))
          return s
        })
        return 0 === s.length ? null : s
      }
      findAllSubmatchIndex(e, t) {
        let s = this.allMatches(C.fromUTF16(e), t)
        return 0 === s.length ? null : s
      }
    }
    class eo {
      static CASE_INSENSITIVE = 1
      static DOTALL = 2
      static MULTILINE = 4
      static DISABLE_UNICODE_GROUPS = 8
      static LONGEST_MATCH = 16
      static quote(e) {
        return d.quoteMeta(e)
      }
      static compile(e, t = 0) {
        let s = e
        if (
          ((t & eo.CASE_INSENSITIVE) != 0 && (s = `(?i)${s}`),
          (t & eo.DOTALL) != 0 && (s = `(?s)${s}`),
          (t & eo.MULTILINE) != 0 && (s = `(?m)${s}`),
          (t & ~(eo.MULTILINE | eo.DOTALL | eo.CASE_INSENSITIVE | eo.DISABLE_UNICODE_GROUPS | eo.LONGEST_MATCH)) != 0)
        )
          throw new v(
            "Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH",
          )
        let i = l.PERL
        ;(t & eo.DISABLE_UNICODE_GROUPS) != 0 && (i &= ~l.UNICODE_GROUPS)
        let n = new eo(e, t)
        return ((n.re2Input = el.compileImpl(s, i, (t & eo.LONGEST_MATCH) != 0)), n)
      }
      static matches(e, t) {
        return eo.compile(e).matcher(t).matches()
      }
      static initTest(e, t, s) {
        if (null == e) throw Error("pattern is null")
        if (null == s) throw Error("re2 is null")
        let i = new eo(e, t)
        return ((i.re2Input = s), i)
      }
      constructor(e, t) {
        ;((this.patternInput = e), (this.flagsInput = t))
      }
      reset() {
        this.re2Input.reset()
      }
      flags() {
        return this.flagsInput
      }
      pattern() {
        return this.patternInput
      }
      re2() {
        return this.re2Input
      }
      matches(e) {
        return this.matcher(e).matches()
      }
      matcher(e) {
        return (Array.isArray(e) && (e = m.utf8(e)), new w(this, e))
      }
      split(e, t = 0) {
        let s = this.matcher(e),
          i = [],
          n = 0,
          a = 0
        for (; s.find();) {
          if (0 === a && 0 === s.end()) {
            a = s.end()
            continue
          }
          if (t > 0 && i.length === t - 1) break
          if (a === s.start()) {
            if (0 === t) {
              ;((n += 1), (a = s.end()))
              continue
            }
          } else for (; n > 0;) (i.push(""), (n -= 1))
          ;(i.push(s.substring(a, s.start())), (a = s.end()))
        }
        if (0 === t && a !== s.inputLength()) {
          for (; n > 0;) (i.push(""), (n -= 1))
          i.push(s.substring(a, s.inputLength()))
        }
        return ((0 !== t || 0 === i.length) && i.push(s.substring(a, s.inputLength())), i)
      }
      toString() {
        return this.patternInput
      }
      groupCount() {
        return this.re2Input.numberOfCapturingGroups()
      }
      namedGroups() {
        return this.re2Input.namedGroups
      }
      equals(e) {
        return (
          this === e ||
          (null !== e &&
            this.constructor === e.constructor &&
            this.flagsInput === e.flagsInput &&
            this.patternInput === e.patternInput)
        )
      }
    }
    function ec(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u = (0, n.c)(19),
        { announcement: d, icon: f, renderLink: h } = e
      return (
        u[0] !== f
          ? ((t = (0, i.jsx)("span", { className: "icon-FhJw8Q", "aria-hidden": "true", children: f })),
            (u[0] = f),
            (u[1] = t))
          : (t = u[1]),
        u[2] !== d.title
          ? ((s = (0, i.jsx)("p", { className: "title-UX3WVg", children: d.title })), (u[2] = d.title), (u[3] = s))
          : (s = u[3]),
        u[4] !== d.subtitle
          ? ((a = (0, i.jsx)("p", { children: d.subtitle })), (u[4] = d.subtitle), (u[5] = a))
          : (a = u[5]),
        u[6] !== s || u[7] !== a
          ? ((r = (0, i.jsxs)("div", { children: [s, a] })), (u[6] = s), (u[7] = a), (u[8] = r))
          : (r = u[8]),
        u[9] !== t || u[10] !== r
          ? ((l = (0, i.jsxs)("div", { className: "message-EpoFzQ", children: [t, r] })),
            (u[9] = t),
            (u[10] = r),
            (u[11] = l))
          : (l = u[11]),
        u[12] !== d.cta || u[13] !== h
          ? ((o = d.cta && (0, i.jsx)("div", { className: "action-o7GNoz", children: h(d.cta) })),
            (u[12] = d.cta),
            (u[13] = h),
            (u[14] = o))
          : (o = u[14]),
        u[15] !== d.title || u[16] !== l || u[17] !== o
          ? ((c = (0, i.jsxs)("aside", { className: "banner-oTEvWu", "aria-label": d.title, children: [l, o] })),
            (u[15] = d.title),
            (u[16] = l),
            (u[17] = o),
            (u[18] = c))
          : (c = u[18]),
        c
      )
    }
    var eu = s("pMWZ"),
      ed = s("xvF4")
    let ef = (0, ed.a)({
      name: "square-and-pencil-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.291748, y: 2.189209, width: 15.515869, height: 15.519287 },
        visualBounds: { x: 2.291748, y: 2.189209, width: 15.515869, height: 15.519287 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.291748, y: 2.189209, width: 15.515869, height: 15.519287 },
        center: { x: 10.049683, y: 9.948853 },
        insets: { top: 2.189209, right: 2.192383, bottom: 2.291504, left: 2.291748 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.049683, y: 9.948853 },
          foreground: { x: 10.049683, y: 9.948853 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.17188 2.29688c0.48437 0 0.875 0.39062 0.875 0.875 0 0.48437-0.39063 0.875-0.875 0.875h-2.34375c-0.98438 0-1.78125 0.79687-1.78125 1.78125v8.34375c0 0.98437 0.79687 1.78125 1.78125 1.78125h8.34375c0.98437 0 1.78125-0.79688 1.78125-1.78125v-2.34375c0-0.48438 0.39062-0.875 0.875-0.875 0.48437 0 0.875 0.39062 0.875 0.875v2.34375c0 1.95312-1.57813 3.53125-3.53125 3.53125h-8.34375c-1.95313 0-3.53125-1.57813-3.53125-3.53125v-8.34375c0-1.95313 1.57812-3.53125 3.53125-3.53125h2.34375z" fill="currentColor"/> <path d="M13.28125 2.95313c1.04688-1.03125 2.71875-1.01563 3.75 0.01562 1.03125 1.03125 1.03125 2.71875 0 3.75l-5.15625 5.20313c-0.45312 0.46875-1.03125 0.78125-1.65625 0.92187l-2.39062 0.51563c-0.71875 0.15625-1.375-0.48438-1.21875-1.21875l0.53125-2.375c0.14062-0.64063 0.45312-1.21875 0.92187-1.67188l5.21875-5.14062zM15.79688 4.20313c-0.35938-0.34375-0.9375-0.35938-1.29688 0l-5.21875 5.14062c-0.21875 0.21875-0.375 0.5-0.4375 0.79688l-0.28125 1.26562 1.28125-0.28125c0.29688-0.0625 0.57813-0.21875 0.78125-0.4375l5.17188-5.20312c0.34375-0.34375 0.34375-0.92188 0-1.28125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var eh = s("V6y6"),
      ep = s("Qj3r"),
      eg = s("N1y6"),
      em = s("on57"),
      e_ = s("fo2r"),
      eb = s("PGrW"),
      ex = s("AApV"),
      ey = s("Uokk"),
      ev = s("VsZQ"),
      ew = s("H5Qk"),
      eA = s("To5n"),
      ej = s("gBBO"),
      eS = s("h6fL"),
      eC = s("MM0V"),
      eE = s("ygO2"),
      ek = s("ZtSy"),
      eN = s("HOLv"),
      eI = s("bVeK"),
      eP = s("Bbed"),
      eM = s("RNul"),
      eT = s("BrP7"),
      eO = s("SGsN"),
      eR = s("ibLK"),
      eD = s("OWtl"),
      eL = s("OMIV"),
      eF = s("v2mk"),
      eU = s("rvFo"),
      eB = s("bIvi"),
      eq = s("iC84"),
      eH = s("i4z1"),
      eY = s("C1dV"),
      eG = s("Kwur"),
      ez = s("eShZ")
    function eW({ accountId: e, userId: t, profileId: s }) {
      return "business-profiles:agent-creation-prompt:v1:" + JSON.stringify([e, t, s])
    }
    var e$ = s("TjJt"),
      eV = s("fUne"),
      eK = s("hZax"),
      eQ = s("bOSa"),
      eX = s("JYBD"),
      eZ = s("VNnP"),
      eJ = s("QJBO"),
      e1 = s("FQ6U"),
      e2 = s("UbDh"),
      e0 = s("FIwH")
    let e6 = (0, eP._)(() =>
      s
        .e(727146)
        .then(() => s("efon"))
        .then((e) => e.BusinessProfileAdAccountsDialog),
    )
    function e3(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c = (0, n.c)(31),
        { manager: u, authority: d, activeDialog: f, onConnected: h } = e,
        p = (0, e_.gh)(eD.u),
        g = (0, e_.Ul)(e2.cX),
        [m] = (0, eA.ok)(),
        [_, b] = (0, ex.useState)()
      c[0] !== d.userId ? ((t = () => (0, e$.ni)(d.userId)), (c[0] = d.userId), (c[1] = t)) : (t = c[1])
      let [x] = (0, ex.useState)(t),
        y = (0, ex.useSyncExternalStore)(e$.nX, x.getSnapshot, e$.Pe)
      c[2] !== d || c[3] !== y || c[4] !== m
        ? ((a =
            null == (s = (0, e$.N5)(d.userId, d.profileId, (0, e$.dk)(m), y)) ||
            (m.has("flow_id") && null == (0, e$.dk)(m))
              ? null
              : e7(d, s, m.has("flow_id"))),
          (c[2] = d),
          (c[3] = y),
          (c[4] = m),
          (c[5] = s),
          (c[6] = a))
        : ((s = c[5]), (a = c[6]))
      let v = a,
        w = !0 === u.capabilities.can_manage_ad_accounts
      ;(c[7] !== f || c[8] !== d || c[9] !== w || c[10] !== v || c[11] !== g || c[12] !== p
        ? ((r = () => {
            !w && null != g && (0, e2.Kk)(g.authority, d)
              ? (0, e2.oC)(p)
              : g?.owner != null && (null != f || g.owner !== v) && (0, e2.oC)(p, g.owner)
          }),
          (l = [f, d, w, v, g, p]),
          (c[7] = f),
          (c[8] = d),
          (c[9] = w),
          (c[10] = v),
          (c[11] = g),
          (c[12] = p),
          (c[13] = r),
          (c[14] = l))
        : ((r = c[13]), (l = c[14])),
        (0, ex.useEffect)(r, l))
      let A = null != s && null != v && s.flowId !== _
      if ("other" === f || (null == f && !A)) return null
      if (!w) {
        let e, t, n, a
        return (
          c[15] !== f || c[16] !== s || c[17] !== p || c[18] !== A
            ? ((e = (e) => {
                e || (A && b(s.flowId), "ad-accounts" === f && (0, e2.D$)(p))
              }),
              (c[15] = f),
              (c[16] = s),
              (c[17] = p),
              (c[18] = A),
              (c[19] = e))
            : (e = c[19]),
          c[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(eV.L3, {
                variant: "promotional",
                className: "text-heading-lg font-semibold",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.adAccounts.unavailable.title",
                  defaultMessage: "Ad account connection is currently unavailable",
                }),
              })),
              (c[20] = t))
            : (t = c[20]),
          c[21] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, i.jsxs)("div", {
                className: "flex flex-col gap-3 p-6 pt-14 text-center sm:p-10",
                children: [
                  t,
                  (0, i.jsx)(eV.rr, {
                    className: "text-onboarding-body text-secondary",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.adAccounts.unavailable.description",
                      defaultMessage: "Please try again later.",
                    }),
                  }),
                ],
              })),
              (c[21] = n))
            : (n = c[21]),
          c[22] !== e
            ? ((a = (0, i.jsx)(eV.lG, {
                open: !0,
                variant: "centeredText",
                size: "feature",
                onOpenChange: e,
                children: n,
              })),
              (c[22] = e),
              (c[23] = a))
            : (a = c[23]),
          a
        )
      }
      return (
        c[24] !== f || c[25] !== d || c[26] !== s || c[27] !== u || c[28] !== h || c[29] !== m
          ? ((o =
              null != f || null == s
                ? null
                : (0, i.jsx)(
                    e4,
                    { manager: u, authority: d, handoff: s, hasExplicitFlow: m.has("flow_id"), onConnected: h },
                    `${d.accountId}:${d.userId}:${d.profileId}:${s.flowId}`,
                  )),
            (c[24] = f),
            (c[25] = d),
            (c[26] = s),
            (c[27] = u),
            (c[28] = h),
            (c[29] = m),
            (c[30] = o))
          : (o = c[30]),
        o
      )
    }
    function e7(e, t, s) {
      return JSON.stringify([e.accountId, e.userId, e.profileId, t.flowId, t.adAccountId, t.createdAt, s])
    }
    function e4(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _ = (0, n.c)(97),
        { manager: b, authority: x, handoff: y, hasExplicitFlow: v, onConnected: w } = e,
        A = (0, e_.gh)(eD.u),
        j = (0, eS.As)(),
        S = (0, e_.Ul)(e2.cX),
        C = (0, eA.$P)("/auth/login")
      _[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = eQ.oD), (_[0] = t)) : (t = _[0])
      let E = (0, eK.Zj)(t)
      _[1] !== x || _[2] !== y.flowId || _[3] !== E
        ? ((s = { authority: x, separateConnectionRecovery: E, handoffFlowId: y.flowId }),
          (_[1] = x),
          (_[2] = y.flowId),
          (_[3] = E),
          (_[4] = s))
        : (s = _[4])
      let { data: k, error: N, refetch: I } = (0, e_._U)(e1.fI, s)
      ;(_[5] !== x || _[6] !== y.flowId || _[7] !== E
        ? ((a = { authority: x, separateConnectionRecovery: E, handoffFlowId: y.flowId }),
          (_[5] = x),
          (_[6] = y.flowId),
          (_[7] = E),
          (_[8] = a))
        : (a = _[8]),
        _[9] !== E ? ((r = { enabled: E }), (_[9] = E), (_[10] = r)) : (r = _[10]))
      let P = (0, e_._U)(e1.c6, a, r),
        M = (0, e_.Ul)(e2.RX)
      if (_[11] !== M || _[12] !== x || _[13] !== y.adAccountId) {
        let e
        ;(_[15] !== x || _[16] !== y.adAccountId
          ? ((e = (e) => (0, e2.Kk)(e.authority, x) && e.adAccountId === y.adAccountId && "submitted" === e.submission),
            (_[15] = x),
            (_[16] = y.adAccountId),
            (_[17] = e))
          : (e = _[17]),
          (l = M.find(e)),
          (_[11] = M),
          (_[12] = x),
          (_[13] = y.adAccountId),
          (_[14] = l))
      } else l = _[14]
      let T = l
      _[18] !== x ||
      _[19] !== k ||
      _[20] !== y.adAccountId ||
      _[21] !== P.data ||
      _[22] !== E ||
      _[23] !== T?.addAdAccountAdmins
        ? ((o = T?.addAdAccountAdmins === !0 && (0, e1.MQ)(E ? P.data : k, x, y.adAccountId)),
          (_[18] = x),
          (_[19] = k),
          (_[20] = y.adAccountId),
          (_[21] = P.data),
          (_[22] = E),
          (_[23] = T?.addAdAccountAdmins),
          (_[24] = o))
        : (o = _[24])
      let O = o,
        R = null == N && k?.business_profile_id === x.profileId,
        D = (0, e_.Ul)(eJ.JQ)
      _[25] !== x || _[26] !== y.adAccountId || _[27] !== P.data || _[28] !== P.error
        ? ((c =
            null == P.error &&
            P.data?.business_profile_id === x.profileId &&
            !P.data.accounts.some((e) => e.id === y.adAccountId)),
          (_[25] = x),
          (_[26] = y.adAccountId),
          (_[27] = P.data),
          (_[28] = P.error),
          (_[29] = c))
        : (c = _[29])
      let L = c
      _[30] !== x ||
      _[31] !== k ||
      _[32] !== O ||
      _[33] !== y.adAccountId ||
      _[34] !== D ||
      _[35] !== R ||
      _[36] !== L ||
      _[37] !== E ||
      _[38] !== T
        ? ((u =
            R &&
            !D.some((e) => (0, e2.Kk)(e, x) && e.adAccountId === y.adAccountId) &&
            (null == T || O) &&
            (!E || L) &&
            k.accounts.some((e) => e.id === y.adAccountId && !(0, e1.kT)(e))),
          (_[30] = x),
          (_[31] = k),
          (_[32] = O),
          (_[33] = y.adAccountId),
          (_[34] = D),
          (_[35] = R),
          (_[36] = L),
          (_[37] = E),
          (_[38] = T),
          (_[39] = u))
        : (u = _[39])
      let F = u,
        U = [(0, eX.Qw)(k, x, y.adAccountId), E ? (0, eX.Qw)(P.data, x, y.adAccountId) : void 0].every(e5),
        B = (0, ex.useRef)(!1)
      ;(_[40] !== x || _[41] !== U || _[42] !== F || _[43] !== O || _[44] !== y || _[45] !== A || _[46] !== T
        ? ((f = () => {
            F &&
              (U &&
                !B.current &&
                ((B.current = !0),
                (0, eZ.DN)(
                  A,
                  x,
                  y,
                  "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_RESULT",
                  "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_ALREADY_CONNECTED",
                )),
              O && null != T && (0, e2.pW)(A, x, y.adAccountId, T),
              (0, e$.xr)(y, "completed"))
          }),
          (d = [x, F, U, O, y, A, T]),
          (_[40] = x),
          (_[41] = U),
          (_[42] = F),
          (_[43] = O),
          (_[44] = y),
          (_[45] = A),
          (_[46] = T),
          (_[47] = d),
          (_[48] = f))
        : ((d = _[47]), (f = _[48])),
        (0, ex.useEffect)(f, d),
        _[49] !== x || _[50] !== y || _[51] !== A
          ? ((h = () => {
              ;((0, eZ.DN)(
                A,
                x,
                y,
                "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_RESULT",
                "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_DISMISSED",
              ),
                (0, e$.xr)(y, "dismissed"))
            }),
            (_[49] = x),
            (_[50] = y),
            (_[51] = A),
            (_[52] = h))
          : (h = _[52]))
      let q = h
      _[53] !== N ? ((p = (0, e2.Di)(N)), (_[53] = N), (_[54] = p)) : (p = _[54])
      let H = p
      if (null != H) {
        let e,
          t,
          s,
          n,
          a,
          r,
          l,
          o = S?.status === "error"
        return (
          _[55] !== H || _[56] !== o
            ? ((e = (0, i.jsx)(e0.d, { reason: H, signInFailed: o, reading: !0 })),
              (_[55] = H),
              (_[56] = o),
              (_[57] = e))
            : (e = _[57]),
          _[58] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(ey.A, {
                id: "businessProfiles.adAccounts.signInAgain",
                defaultMessage: "Sign in again",
              })),
              (_[58] = t))
            : (t = _[58]),
          _[59] !== j || _[60] !== x || _[61] !== S?.status
            ? ((s = S?.status === "signing-in" || j.isLoading || !(0, ej.s)(j, x)),
              (_[59] = j),
              (_[60] = x),
              (_[61] = S?.status),
              (_[62] = s))
            : (s = _[62]),
          _[63] !== x || _[64] !== y || _[65] !== v || _[66] !== C || _[67] !== H || _[68] !== A
            ? ((n = () =>
                void (0, e2.F0)(A, x, H, C, {
                  owner: e7(x, y, v),
                  isCurrent: () => {
                    let e = new URLSearchParams(window.location.search),
                      t = (0, e$.dk)(e)
                    if (null != A.get(e2.Vq) || e.has("flow_id") !== v || (e.has("flow_id") && null == t)) return !1
                    let s = (0, e$.N5)(x.userId, x.profileId, t)
                    return null != s && s.createdAt === y.createdAt && e7(x, s, v) === e7(x, y, v)
                  },
                  subscribe: e$.nX,
                })),
              (_[63] = x),
              (_[64] = y),
              (_[65] = v),
              (_[66] = C),
              (_[67] = H),
              (_[68] = A),
              (_[69] = n))
            : (n = _[69]),
          _[70] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, i.jsx)(ey.A, { id: "businessProfiles.adAccounts.handoffDismiss", defaultMessage: "Dismiss" })),
              (_[70] = a))
            : (a = _[70]),
          _[71] !== q || _[72] !== A
            ? ((r = () => {
                ;((0, e2.D$)(A), q())
              }),
              (_[71] = q),
              (_[72] = A),
              (_[73] = r))
            : (r = _[73]),
          _[74] !== e || _[75] !== s || _[76] !== n || _[77] !== r
            ? ((l = (0, i.jsx)(eC.l, {
                type: "warning",
                role: "alert",
                density: "compact",
                content: e,
                primaryCtaText: t,
                isPrimaryCtaDisabled: s,
                onPrimaryCtaClick: n,
                secondaryCtaText: a,
                onSecondaryCtaClick: r,
              })),
              (_[74] = e),
              (_[75] = s),
              (_[76] = n),
              (_[77] = r),
              (_[78] = l))
            : (l = _[78]),
          l
        )
      }
      if (null != N || (null != k && k.business_profile_id !== x.profileId)) {
        let e, t, s, n, a
        return (
          _[79] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.adAccounts.handoffReadError",
                defaultMessage: "Couldn\u2019t check your ad account connection",
              })),
              (t = (0, i.jsx)(ey.A, { id: "businessProfiles.adAccounts.handoffRetry", defaultMessage: "Try again" })),
              (_[79] = e),
              (_[80] = t))
            : ((e = _[79]), (t = _[80])),
          _[81] !== I ? ((s = () => void I()), (_[81] = I), (_[82] = s)) : (s = _[82]),
          _[83] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, i.jsx)(ey.A, { id: "businessProfiles.adAccounts.handoffDismiss", defaultMessage: "Dismiss" })),
              (_[83] = n))
            : (n = _[83]),
          _[84] !== q || _[85] !== s
            ? ((a = (0, i.jsx)(eC.l, {
                type: "warning",
                role: "alert",
                density: "compact",
                content: e,
                primaryCtaText: t,
                onPrimaryCtaClick: s,
                secondaryCtaText: n,
                onSecondaryCtaClick: q,
              })),
              (_[84] = q),
              (_[85] = s),
              (_[86] = a))
            : (a = _[86]),
          a
        )
      }
      return !R || F
        ? null
        : (_[87] !== x.profileId || _[88] !== y || _[89] !== w
            ? ((g = (e) => {
                e.businessProfileId === x.profileId &&
                  (w(e), (0, e$.xr)(y, e.adAccountId === y.adAccountId ? "completed" : "dismissed"))
              }),
              (_[87] = x.profileId),
              (_[88] = y),
              (_[89] = w),
              (_[90] = g))
            : (g = _[90]),
          _[91] !== x || _[92] !== q || _[93] !== y || _[94] !== b || _[95] !== g
            ? ((m = (0, i.jsx)(e6, {
                manager: b,
                authority: x,
                initialView: "connect",
                preferredAdAccountId: y.adAccountId,
                handoff: y,
                onClose: q,
                onConnected: g,
              })),
              (_[91] = x),
              (_[92] = q),
              (_[93] = y),
              (_[94] = b),
              (_[95] = g),
              (_[96] = m))
            : (m = _[96]),
          m)
    }
    function e5(e) {
      return null == e || "connected" === e.state
    }
    var e8 = s("kvmP"),
      e9 = s("TjQQ"),
      te = s("meUz"),
      tt = s("Ot7V"),
      ts = s("aXWg"),
      ti = s("hmoe")
    s("VMws")
    var tn = s("KQ1R"),
      ta = s("W7Gu"),
      tr = s("ASxG"),
      tl = s("yGJW")
    s("u6Nb")
    var to = s("VyY1")
    let tc = tr.uRe()
    ;(tr.Ikc({ revision: tr.YjP(), attemptId: tc }), s("bAkm"))
    var tu = s("T1PX")
    ;(s.p, s("fDDa"), s.p, s.p, s.p, s.p, s.p, s.p)
    var td = s("zHOG"),
      tf = s("Padx")
    ;(s("zkS8"), s("zLIa"))
    var th = s("F0xz"),
      tp = s("nBtg")
    function tg(e) {
      let t,
        s,
        a,
        r,
        l,
        o = (0, n.c)(10),
        { onBack: c } = e,
        u = (0, ev.A)()
      return (
        o[0] !== u
          ? ((t = u.formatMessage({
              id: "businessProfiles.adsUpsell.billingUnavailable",
              defaultMessage: "We couldn\u2019t verify billing setup.",
            })),
            (o[0] = u),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== t ? ((s = (0, i.jsx)(tf.q, { message: t })), (o[2] = t), (o[3] = s)) : (s = o[3]),
        o[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, i.jsx)(ey.A, { id: "businessProfiles.adsUpsell.creativeReviewBack", defaultMessage: "Back" })),
            (o[4] = a))
          : (a = o[4]),
        o[5] !== c
          ? ((r = (0, i.jsx)(eE.$, { color: "outlineGhost", size: "dialogAction", onClick: c, children: a })),
            (o[5] = c),
            (o[6] = r))
          : (r = o[6]),
        o[7] !== s || o[8] !== r
          ? ((l = (0, i.jsxs)("div", { className: "flex flex-col items-start gap-4", children: [s, r] })),
            (o[7] = s),
            (o[8] = r),
            (o[9] = l))
          : (l = o[9]),
        l
      )
    }
    ;(s("SkmG"),
      tr.Ikc({
        revision: tr.YjP(),
        step: tr.k5n(["creative", "account"]),
        title: tr.YjP(),
        body: tr.YjP(),
        destination: tr.YjP().nullish(),
        advertiserName: tr.YjP(),
        dailyBudget: tr.YjP(),
        country: tr.YjP(),
        currency: tr.YjP(),
        timeZone: tr.YjP(),
        enhancement: tr.zMY(),
      }),
      tr.Ikc({ file_id: tr.YjP().min(1).max(255) }),
      (0, eP._)(
        () =>
          s
            .e(577537)
            .then(() => s("KDID"))
            .then((e) => e.BusinessProfileAdsBillingStep),
        { fallback: (0, i.jsx)(tf.Y, {}), errorFallback: ({ onBack: e }) => (0, i.jsx)(tg, { onBack: e }) },
      ),
      ey.A,
      ey.A,
      ey.A,
      ey.A,
      ey.A,
      ey.A,
      ey.A,
      ey.A,
      ey.A,
      ey.A,
      ey.A)
    var tm = s("BOYr")
    let t_ = tr.Ikc({ creative: td.d, hasArtwork: tr.zMY().optional() })
    function tb(e) {
      let t = URL.parse(e ?? "")
      return t && (0, tm.B)(t) ? t.href : null
    }
    var tx = s.p + "assets/965923e6dc13.svg"
    function ty(e) {
      var t, s
      let a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w = (0, n.c)(36),
        {
          agentPromotion: A,
          businessVerified: j,
          loadPromotionAccounts: S,
          profileId: C,
          profileWebsite: E,
          businessName: k,
          profileLogo: N,
          profileAddress: I,
          linkedAdAccountId: P,
          setupScope: M,
          connectAdAccount: T,
        } = e,
        O = !0 === (0, e_._U)(null, eq.VV),
        [R, D] = (0, ex.useState)(null),
        L = O && null == R && j
      ;((t = O ? j : null),
        (o = (0, n.c)(4)),
        (c = A?.autoOpen === !0 && null != t && (!t || !A.disabled)),
        (u = A?.onAutoOpenHandled),
        (d = (0, ex.useRef)(!1)),
        o[0] !== u || o[1] !== c
          ? ((r = () => {
              c ? d.current || ((d.current = !0), u?.()) : (d.current = !1)
            }),
            (l = [c, u]),
            (o[0] = u),
            (o[1] = c),
            (o[2] = r),
            (o[3] = l))
          : ((r = o[2]), (l = o[3])),
        (0, ex.useEffect)(r, l))
      let { fetchedAgentId: F, checkingAgent: U } =
        ((s = !0 === L && !A),
        (m = (0, n.c)(11)),
        (_ = (0, e9.n)(C)),
        (b = s && null != _),
        m[0] !== M ? ((f = ["business-hub-ads-agent", M]), (m[0] = M), (m[1] = f)) : (f = m[1]),
        m[2] !== _
          ? ((h = async (e) => {
              let { signal: t } = e
              if (!_) return null
              let s = await _.load(t)
              return s.published && s.canEdit && !s.isSuspended ? (s.businessAgentId ?? null) : null
            }),
            (m[2] = _),
            (m[3] = h))
          : (h = m[3]),
        m[4] !== b || m[5] !== f || m[6] !== h
          ? ((p = { ...ta.I, queryKey: f, enabled: b, staleTime: 0, refetchOnMount: "always", queryFn: h }),
            (m[4] = b),
            (m[5] = f),
            (m[6] = h),
            (m[7] = p))
          : (p = m[7]),
        (x = (0, ep.I)(p)),
        (y = b && x.isFetchedAfterMount && x.isSuccess ? x.data : void 0),
        (v = b && !x.isFetchedAfterMount),
        m[8] !== y || m[9] !== v
          ? ((g = { fetchedAgentId: y, checkingAgent: v }), (m[8] = y), (m[9] = v), (m[10] = g))
          : (g = m[10]),
        g)
      if (A && !L) {
        let e, t
        return (
          w[0] !== A ? ((e = A.renderToolbar()), (w[0] = A), (w[1] = e)) : (e = w[1]),
          w[2] !== e ? ((t = (0, i.jsx)(i.Fragment, { children: e })), (w[2] = e), (w[3] = t)) : (t = w[3]),
          t
        )
      }
      let B = A?.businessAgentId ?? F ?? void 0
      w[4] !== B || w[5] !== M || w[6] !== R
        ? ((a = B ? (0, to.I6)(M, B) : (R ?? M)), (w[4] = B), (w[5] = M), (w[6] = R), (w[7] = a))
        : (a = w[7])
      {
        let e
        return (w[8] !== C ? ((e = (0, i.jsx)(tv, { profileId: C })), (w[8] = C), (w[9] = e)) : (e = w[9]), e)
      }
    }
    function tv(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g = (0, n.c)(20),
        { profileId: m } = e
      g[0] !== m
        ? ((t = new URL((0, eH.Ds)(m), te.WaA)).searchParams.set("reviewAd", "1"), (g[0] = m), (g[1] = t))
        : (t = g[1])
      let _ = t.href,
        b = (0, ev.A)(),
        [x, y] = (0, ex.useState)(!1),
        v = (function (e, t) {
          let s,
            i,
            a,
            r = (0, n.c)(12),
            { accountId: l, userId: o } = (0, eS.As)(),
            c = (0, e_.Ul)(ts.s)
          r[0] !== l || r[1] !== e || r[2] !== o
            ? ((s = ["business-hub-ads-upsell-placement", l, o, e]), (r[0] = l), (r[1] = e), (r[2] = o), (r[3] = s))
            : (s = r[3])
          let u = t && c && null != l && null != o
          return (
            r[4] !== l || r[5] !== e || r[6] !== o
              ? ((i = async (t) => {
                  let { signal: s } = t
                  return (
                    null != l &&
                    null != o &&
                    !0 ===
                      (
                        await (0, tn.v)(
                          e,
                          {
                            mode: "owner",
                            accountId: l,
                            userId: o,
                            cache: "no-store",
                            query: { projection: "preview", log_ads_upsell_exposure: !0 },
                          },
                          s,
                        )
                      ).ads_upsell_enabled
                  )
                }),
                (r[4] = l),
                (r[5] = e),
                (r[6] = o),
                (r[7] = i))
              : (i = r[7]),
            r[8] !== s || r[9] !== u || r[10] !== i
              ? ((a = { ...ta.I, queryKey: s, enabled: u, retry: !1, staleTime: eU.D.ONE_MINUTE, queryFn: i }),
                (r[8] = s),
                (r[9] = u),
                (r[10] = i),
                (r[11] = a))
              : (a = r[11]),
            !0 === (0, ep.I)(a).data
          )
        })(m, !x)
      return x || !v
        ? null
        : (g[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, i.jsx)("img", { className: "size-7 shrink-0", src: tx, alt: "", width: 28, height: 28 })),
              (a = (0, i.jsx)(ey.A, {
                id: "businessProfiles.adsUpsell.title",
                defaultMessage: "Advertise on ChatGPT",
              })),
              (r = (0, i.jsx)(ey.A, {
                id: "businessProfiles.adsUpsell.description",
                defaultMessage: "Promote your business as people explore their options",
              })),
              (g[2] = s),
              (g[3] = a),
              (g[4] = r))
            : ((s = g[2]), (a = g[3]), (r = g[4])),
          g[5] !== _
            ? ((l = (e) => {
                ;(0, tt.PQ)({
                  event: e,
                  href: _,
                  disposition: "new-tab",
                  initiator: "open_in_browser_bridge",
                  openAsWebsite: !0,
                })
              }),
              (g[5] = _),
              (g[6] = l))
            : (l = g[6]),
          g[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = (0, i.jsx)(ey.A, {
                id: "businessProfiles.adsUpsell.openBusinessHub",
                defaultMessage: "Open Business Hub",
              })),
              (g[7] = o))
            : (o = g[7]),
          g[8] !== _ || g[9] !== l
            ? ((c = (0, i.jsx)(eE.z, {
                className: "max-w-full shrink-0 font-normal stretchedAction-tN3O9b",
                color: "outlineGhost",
                size: "dialogAction",
                href: _,
                target: "_blank",
                rel: "noopener noreferrer",
                onClick: l,
                children: o,
              })),
              (g[8] = _),
              (g[9] = l),
              (g[10] = c))
            : (c = g[10]),
          g[11] !== b
            ? ((u = b.formatMessage({ id: "businessProfiles.adsUpsell.dismiss", defaultMessage: "Dismiss banner" })),
              (g[11] = b),
              (g[12] = u))
            : (u = g[12]),
          g[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = () => y(!0)), (f = (0, i.jsx)(eI.pgK, {})), (g[13] = d), (g[14] = f))
            : ((d = g[13]), (f = g[14])),
          g[15] !== u
            ? ((h = (0, i.jsx)(eE.$, {
                className: "relative z-10",
                "aria-label": u,
                color: "ghost",
                size: "iconCircle",
                onClick: d,
                children: f,
              })),
              (g[15] = u),
              (g[16] = h))
            : (h = g[16]),
          g[17] !== h || g[18] !== c
            ? ((p = (0, i.jsx)(ti.W, { icon: s, title: a, content: r, customCtas: c, trailingAction: h })),
              (g[17] = h),
              (g[18] = c),
              (g[19] = p))
            : (p = g[19]),
          p)
    }
    ;(0, e_.vU)(eD.u, ({ base: e, setupScope: t, profileWebsite: s }) =>
      (function (e, t, s) {
        let i = tb(s)
        function n(e) {
          return null == e.preview_website_url || (null != i && tb(e.preview_website_url) === i)
        }
        let a = `${e}/ads-creative`,
          r = `business-hub:last-ad-offer:${t}`,
          l = `${a}?scope=${encodeURIComponent(t)}`,
          o = "business-hub-ad-artwork"
        async function c(e) {
          try {
            let t = await caches.match(l, { cacheName: o })
            return t?.headers.get("ETag") === e ? await t.blob() : null
          } catch {
            return null
          }
        }
        function u(e) {
          try {
            e
              ? sessionStorage.setItem(
                  r,
                  JSON.stringify({
                    creative: { ...e.creative, image_url: null },
                    hasArtwork: null != e.creative.image_url,
                  }),
                )
              : (sessionStorage.removeItem(r),
                globalThis.caches
                  ?.open(o)
                  .then((e) => e.delete(l))
                  .catch(() => {}))
          } catch {}
          return e
        }
        return {
          ...ta.I,
          queryKey: ["business-hub-ads-offer", t, e, i],
          retry: 1,
          refetchOnWindowFocus: !0,
          refetchOnMount: "always",
          initialData: () => {
            try {
              let e = t_.safeParse(JSON.parse(sessionStorage.getItem(r) ?? "null"))
              if (!e.success || !n(e.data.creative)) return
              let t = e.data.creative.creative_revision,
                s = e.data.hasArtwork ?? !0,
                i = s && t ? c(t) : void 0
              return { ...e.data, hasArtwork: s, artwork: i }
            } catch {
              return
            }
          },
          queryFn: async ({ signal: e }) => {
            let t = new AbortController(),
              s = setTimeout(() => t.abort(), 3e3),
              i = AbortSignal.any([e, t.signal])
            try {
              let t = await fetch(a, { signal: i, redirect: "error", cache: "no-cache" })
              if (200 !== t.status) {
                if ([401, 403, 404].includes(t.status)) return u(null)
                throw new to.Xr(t)
              }
              let s = td.d.parse(await t.json())
              if ((i.throwIfAborted(), !n(s))) return u(null)
              let d = s.creative_revision,
                f = (0, td.j)(s.image_url),
                h = { creative: s }
              if ((u(h), !f || !d)) return h
              return {
                ...h,
                artwork: (async function (e, t, s) {
                  let i = await c(t)
                  if (i) return i
                  try {
                    let i = await fetch(e, {
                      credentials: "omit",
                      signal: AbortSignal.any([s, AbortSignal.timeout(1e4)]),
                    })
                    if (
                      !i.ok ||
                      !/^image\/(?:jpeg|png|gif|webp|avif)$/i.test(i.headers.get("Content-Type")?.split(";")[0] ?? "")
                    )
                      return null
                    let n = await i.blob()
                    try {
                      let e = await caches.open(o),
                        i = JSON.parse(sessionStorage.getItem(r) ?? "null")
                      s.aborted ||
                        i?.creative?.creative_revision !== t ||
                        (await e.put(l, new Response(n, { headers: { ETag: t } })))
                    } catch {}
                    return n
                  } catch {
                    return null
                  }
                })(f, d, e),
              }
            } finally {
              clearTimeout(s)
            }
          },
        }
      })(e, t, s),
    )
    var tw = s("j5tO"),
      tA = s("fNqR"),
      tj = s("etIn"),
      tS = s("oIjr"),
      tC = s("C7pe"),
      tE = s("JyQW")
    let tk = (0, ed.a)({
      name: "chat-bubble-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2, y: 2.5, width: 20, height: 19 },
        visualBounds: { x: 2, y: 2.5, width: 20, height: 19 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2, y: 2.5, width: 20, height: 19 },
        center: { x: 12, y: 12 },
        insets: { top: 2.5, right: 2, bottom: 2.5, left: 2 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M20.00625 12c0-4.0875-3.525-7.5-8.00625-7.5-4.48125 0-8.00625 3.4125-8.00625 7.5 0 1.63125 0.65625 2.71875 1.51875 4.425 0.13125 0.24375 0.16875 0.525 0.1125 0.80625l-0.31875 1.44375 1.575-0.4125 0.1125-0.01875c0.20625-0.0375 0.4125-0.01875 0.61875 0.05625l0.09375 0.0375 0.54375 0.24375c1.25625 0.5625 2.4375 0.91875 3.75 0.91875 4.48125 0 8.00625-3.4125 8.00625-7.5zM21.99375 12c0 5.30625-4.51875 9.50625-9.99375 9.50625-1.8375 0-3.39375-0.54375-4.89375-1.2375l-2.56875 0.65625c-0.8625 0.225-1.66875-0.54375-1.48125-1.40625l0.54375-2.4375c-0.75-1.48125-1.59375-2.98125-1.59375-5.08125 0-5.30625 4.51875-9.50625 9.99375-9.50625 5.475 0 9.99375 4.2 9.99375 9.50625z" fill="currentColor"/>',
      ],
    })
    var tN = s("NX0E"),
      tI = s("LrxE")
    let tP = (0, ed.a)({
      name: "link-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.308105, y: 2.308105, width: 19.383636, height: 19.383789 },
        visualBounds: { x: 2.308105, y: 2.308105, width: 19.383636, height: 19.383789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.308105, y: 2.308105, width: 19.383636, height: 19.383789 },
        center: { x: 11.999923, y: 12 },
        insets: { top: 2.308105, right: 2.308259, bottom: 2.308106, left: 2.308105 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 11.999923, y: 12 }, foreground: { x: 11.999923, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M5.5125 9.15c0.375-0.39375 1.0125-0.39375 1.40625 0 0.39375 0.39375 0.39375 1.0125 0 1.40625l-1.35 1.36875c-1.6875 1.66875-1.725 4.425 0.16875 6.3375 1.9125 1.89375 4.66875 1.85625 6.3375 0.16875l1.36875-1.35c0.39375-0.39375 1.0125-0.39375 1.40625 0 0.39375 0.39375 0.39375 1.03125 0 1.40625l-1.35 1.36875c-2.5125 2.49375-6.54375 2.45625-9.16875-0.1875-2.64375-2.625-2.68125-6.65625-0.1875-9.16875l1.36875-1.35z" fill="currentColor"/> <path d="M14.2875 8.2875c0.39375-0.39375 1.03125-0.39375 1.425 0 0.39375 0.39375 0.39375 1.03125 0 1.425l-6 6c-0.39375 0.39375-1.03125 0.39375-1.425 0-0.39375-0.39375-0.39375-1.03125 0-1.425l6-6z" fill="currentColor"/> <path d="M10.5 4.14375c2.5125-2.49375 6.54375-2.45625 9.16875 0.1875 2.64375 2.625 2.68125 6.65625 0.1875 9.16875l-1.36875 1.35c-0.375 0.39375-1.0125 0.39375-1.40625 0-0.39375-0.39375-0.39375-1.0125 0-1.40625l1.35-1.36875c1.6875-1.66875 1.725-4.425-0.16875-6.3375-1.9125-1.89375-4.66875-1.85625-6.3375-0.16875l-1.36875 1.35c-0.39375 0.39375-1.0125 0.39375-1.40625 0-0.39375-0.39375-0.39375-1.03125 0-1.40625l1.35-1.36875z" fill="currentColor"/>',
      ],
    })
    var tM = s("FMe2"),
      tT = s("v1Sj"),
      tO = s("mUDD"),
      tR = s.p + "assets/agent-ready-mascot.d67e2fc5c8.png",
      tD = s("wBBm"),
      tL = s("HwNs")
    function tF(e) {
      return JSON.stringify([e.business_profile_id, e.ownership_generation, e.creation_generation])
    }
    function tU(e) {
      return (
        !0 === e.invited ||
        ["queued", "preparing"].includes(e.phase) ||
        ("failed" === e.phase && (0, eF.E)(e.failure, "authorization", "admission"))
      )
    }
    function tB(e, t) {
      if (!e || !t) return t
      let s = e.run,
        i = t.run
      if (s.business_profile_id !== i.business_profile_id) return t
      let n = [s.ownership_generation, s.creation_generation, s.attempt, e.revision],
        a = [i.ownership_generation, i.creation_generation, i.attempt, t.revision]
      for (let s = 0; s < n.length; s++) if (n[s] !== a[s]) return n[s] > a[s] ? e : t
      return t
    }
    function tq(e) {
      let t = e.state.data
      return null == t || "failed" === t.phase || !0 === t.invited
        ? "always"
        : "ready" === t.phase && (!t.reviewed || !!t.publish_at) && "always"
    }
    function tH(e) {
      return tY(e) || ez.FetchError.hasStatus(e, 429)
    }
    function tY(e) {
      return (
        e instanceof ez.FetchError &&
        ((null == e.responseStatus && "network" === e.errorKind) || 408 === e.status || e.status >= 500)
      )
    }
    var tG = s("P5wX"),
      tz = s("vjY3")
    let tW = (0, ew.YK)({
      building: { id: "businessProfiles.claimAgent.building", defaultMessage: "Building your {name} agent\u2026" },
      buildingTip: {
        id: "businessProfiles.claimAgent.buildingTip",
        defaultMessage: "Your agent is being built for you now.",
      },
      publishLabel: { id: "businessProfiles.claimAgent.automaticPublishing", defaultMessage: "Publish automatically" },
      publishDetail: {
        id: "businessProfiles.claimAgent.reviewPeriod",
        defaultMessage:
          "If eligible, your agent goes live {days, plural, one {# day} other {# days}} after it\u2019s ready. We\u2019ll confirm the date here.",
      },
      saveFailed: {
        id: "businessProfiles.claimAgent.couldNotSave",
        defaultMessage: "Couldn\u2019t save that change. Try again.",
      },
      publishFailed: {
        id: "businessProfiles.claimAgent.publishNeedsAttention",
        defaultMessage:
          "We couldn\u2019t publish your agent automatically. Review it and publish when you\u2019re ready.",
      },
      readyTip: {
        id: "businessProfiles.claimAgent.readyTip",
        defaultMessage: "Your agent is ready for you to review.",
      },
      websiteReviewed: { id: "businessProfiles.claimAgent.websiteReviewed", defaultMessage: "Website pages reviewed" },
      feedConnected: { id: "businessProfiles.claimAgent.feedConnected", defaultMessage: "Product feed connected" },
      waiting: { id: "businessProfiles.claimAgent.waiting", defaultMessage: "Starting preparation\u2026" },
      checkingIndustry: {
        id: "businessProfiles.claimAgent.checkingIndustry",
        defaultMessage: "Checking whether your business can use an agent\u2026",
      },
      instructions: {
        id: "businessProfiles.claimAgent.instructions",
        defaultMessage: "Preparing agent instructions\u2026",
      },
      failed: { id: "businessProfiles.claimAgent.failed", defaultMessage: "We couldn\u2019t prepare your agent" },
      resume: { id: "businessProfiles.claimAgent.resume", defaultMessage: "Continue setup" },
      resumeDetail: {
        id: "businessProfiles.claimAgent.resumeDetail",
        defaultMessage: "Your business is claimed. Continue setup to finish your private agent draft.",
      },
      failedDetail: {
        id: "businessProfiles.claimAgent.failedDetail",
        defaultMessage: "Your business is claimed. Try preparing your agent again.",
      },
      retry: { id: "businessProfiles.claimAgent.retry", defaultMessage: "Try again" },
      contactSupport: { id: "businessProfiles.claimAgent.contactSupport", defaultMessage: "Contact support" },
      back: { id: "businessProfiles.claimAgent.back", defaultMessage: "Back to Overview" },
      readyTitle: { id: "businessProfiles.claimAgent.readyTitle", defaultMessage: "Your agent is ready to review" },
      readyDetail: {
        id: "businessProfiles.claimAgent.readyDetail",
        defaultMessage:
          "Check your agent\u2019s business info and instructions, and test how it responds before publishing.",
      },
      review: { id: "businessProfiles.claimAgent.review", defaultMessage: "Review your agent" },
      close: { id: "businessProfiles.claimAgent.close", defaultMessage: "Close" },
      questions: { id: "businessProfiles.claimAgent.questions", defaultMessage: "Answer customer questions" },
      questionsDetail: {
        id: "businessProfiles.claimAgent.questionsDetail",
        defaultMessage: "Let your agent respond using business info and guidelines you control.",
      },
      decisions: { id: "businessProfiles.claimAgent.decisions", defaultMessage: "Help customers make decisions" },
      decisionsDetail: {
        id: "businessProfiles.claimAgent.decisionsDetail",
        defaultMessage: "Help people explore what you offer and find what fits their needs.",
      },
      action: { id: "businessProfiles.claimAgent.action", defaultMessage: "Turn interest into action" },
      actionDetail: {
        id: "businessProfiles.claimAgent.actionDetail",
        defaultMessage: "Guide customers to your website when they\u2019re ready to take the next step.",
      },
    })
    function t$(e) {
      let t,
        s,
        a,
        r,
        l,
        o = (0, n.c)(12),
        { status: c } = e,
        u = (0, ev.A)()
      if (!c) return null
      o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = ["queued", "preparing"]), (o[0] = t)) : (t = o[0])
      let d = t.includes(c.phase)
      if (!d && ("ready" !== c.phase || c.reviewed)) return null
      o[1] !== u || o[2] !== d
        ? ((s = u.formatMessage(d ? tW.buildingTip : tW.readyTip)), (o[1] = u), (o[2] = d), (o[3] = s))
        : (s = o[3])
      let f = s
      return (
        o[4] !== d
          ? ((a = d
              ? (0, i.jsx)(eM.y, { className: "size-3.5" })
              : (0, i.jsx)("span", { className: "size-2 rounded-full bg-info-solid" })),
            (o[4] = d),
            (o[5] = a))
          : (a = o[5]),
        o[6] !== f || o[7] !== a
          ? ((r = (0, i.jsx)("span", {
              "aria-label": f,
              className: "inline-flex size-5 shrink-0 items-center justify-center",
              children: a,
            })),
            (o[6] = f),
            (o[7] = a),
            (o[8] = r))
          : (r = o[8]),
        o[9] !== f || o[10] !== r
          ? ((l = (0, i.jsx)(tE.m, { content: f, children: r })), (o[9] = f), (o[10] = r), (o[11] = l))
          : (l = o[11]),
        l
      )
    }
    function tV(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x = (0, n.c)(66),
        { name: y, website: v, progress: w, onBack: A } = e,
        j = (0, ev.A)(),
        S = w.query.data
      if (!S) return null
      let { control: C } = w,
        E = C.isError && C.variables?.action === "retry" ? C.variables.run : null
      x[0] !== E || x[1] !== S.run
        ? ((t = null != E && tF(E) === tF(S.run) && (S.run.attempt === E.attempt || S.run.attempt === E.attempt + 1)),
          (x[0] = E),
          (x[1] = S.run),
          (x[2] = t))
        : (t = x[2])
      let k = t
      x[3] !== C.isIdle || x[4] !== C.isPending || x[5] !== S
        ? ((s = "failed" === S.phase && tU(S) && (C.isIdle || C.isPending)),
          (x[3] = C.isIdle),
          (x[4] = C.isPending),
          (x[5] = S),
          (x[6] = s))
        : (s = x[6])
      let N = s,
        I = S.invited || "queued" === S.phase,
        P = ("failed" === S.phase && !N) || (I && k),
        M = P && "authorization" === S.failure,
        T = tW.instructions
      ;(P
        ? (T = M ? tW.resumeDetail : tW.failedDetail)
        : S.checking_industry
          ? (T = tW.checkingIndustry)
          : (I || N) && (T = tW.waiting),
        x[7] !== v ? ((a = URL.parse(v ?? "")), (x[7] = v), (x[8] = a)) : (a = x[8]))
      let O = a
      ;(x[9] !== P || x[10] !== j || x[11] !== A
        ? ((r =
            !P &&
            (0, i.jsx)(eE.$, {
              color: "ghost",
              size: "iconCircleLg",
              className: "absolute start-3 top-3",
              "aria-label": j.formatMessage(tW.back),
              title: j.formatMessage(tW.back),
              onClick: A,
              children: (0, i.jsx)(eN.I, { asset: tT.J }),
            })),
          (x[9] = P),
          (x[10] = j),
          (x[11] = A),
          (x[12] = r))
        : (r = x[12]),
        x[13] !== P || x[14] !== O
          ? ((l =
              !P &&
              O &&
              ["https:", "http:"].includes(O.protocol) &&
              (0, i.jsxs)("div", {
                className:
                  "mb-4 inline-flex max-w-full items-center gap-1.5 rounded-full border border-default bg-surface-card px-2 py-1 text-xs",
                children: [
                  (0, i.jsx)(eN.I, { asset: tI.b, className: "size-4 shrink-0 text-accent" }),
                  (0, i.jsx)("span", { className: "truncate", children: O.origin }),
                ],
              })),
            (x[13] = P),
            (x[14] = O),
            (x[15] = l))
          : (l = x[15]))
      let R = P ? "text-heading-lg font-semibold" : "text-lg font-normal"
      return (
        x[16] !== P || x[17] !== j || x[18] !== y
          ? ((o = P ? j.formatMessage(tW.failed) : j.formatMessage(tW.building, { name: y })),
            (x[16] = P),
            (x[17] = j),
            (x[18] = y),
            (x[19] = o))
          : (o = x[19]),
        x[20] !== R || x[21] !== o
          ? ((c = (0, i.jsx)("h1", { className: R, children: o })), (x[20] = R), (x[21] = o), (x[22] = c))
          : (c = x[22]),
        x[23] !== P || x[24] !== j || x[25] !== S.product_feed_connected || x[26] !== S.website_reviewed
          ? ((u =
              !P &&
              (S.website_reviewed || S.product_feed_connected) &&
              (0, i.jsxs)("ul", {
                className: "flex flex-col items-center gap-2 text-sm text-secondary",
                children: [
                  S.website_reviewed &&
                    (0, i.jsxs)("li", {
                      className: "flex items-center gap-2",
                      children: [(0, i.jsx)(eN.I, { asset: tN.g }), j.formatMessage(tW.websiteReviewed)],
                    }),
                  S.product_feed_connected &&
                    (0, i.jsxs)("li", {
                      className: "flex items-center gap-2",
                      children: [(0, i.jsx)(eN.I, { asset: tN.g }), j.formatMessage(tW.feedConnected)],
                    }),
                ],
              })),
            (x[23] = P),
            (x[24] = j),
            (x[25] = S.product_feed_connected),
            (x[26] = S.website_reviewed),
            (x[27] = u))
          : (u = x[27]),
        x[28] !== P ? ((d = !P && (0, i.jsx)(eM.y, { className: "size-4" })), (x[28] = P), (x[29] = d)) : (d = x[29]),
        x[30] !== T || x[31] !== j ? ((f = j.formatMessage(T)), (x[30] = T), (x[31] = j), (x[32] = f)) : (f = x[32]),
        x[33] !== d || x[34] !== f
          ? ((h = (0, i.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [d, f] })),
            (x[33] = d),
            (x[34] = f),
            (x[35] = h))
          : (h = x[35]),
        x[36] !== P || x[37] !== j || x[38] !== M || x[39] !== A || x[40] !== w.control || x[41] !== S.run
          ? ((p =
              P &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsxs)("div", {
                    className: "flex flex-wrap items-center justify-center gap-2",
                    children: [
                      (0, i.jsx)(eE.$, { color: "outlineGhost", onClick: A, children: j.formatMessage(tW.back) }),
                      (0, i.jsx)(eE.$, {
                        color: "primary",
                        disabled: w.control.isPending,
                        onClick: () => w.control.mutate({ run: S.run, action: "retry" }),
                        children: j.formatMessage(M ? tW.resume : tW.retry),
                      }),
                    ],
                  }),
                  (0, i.jsx)(ek.G, {
                    appearance: "primary",
                    href: "https://help.openai.com/",
                    initiator: "external_link",
                    openTarget: "external-browser",
                    children: j.formatMessage(tW.contactSupport),
                  }),
                ],
              })),
            (x[36] = P),
            (x[37] = j),
            (x[38] = M),
            (x[39] = A),
            (x[40] = w.control),
            (x[41] = S.run),
            (x[42] = p))
          : (p = x[42]),
        x[43] !== h || x[44] !== p || x[45] !== l || x[46] !== c || x[47] !== u
          ? ((g = (0, i.jsxs)("div", {
              className: "row-start-2 flex max-w-lg flex-col items-center gap-2.5",
              role: "status",
              "aria-live": "polite",
              children: [l, c, u, h, p],
            })),
            (x[43] = h),
            (x[44] = p),
            (x[45] = l),
            (x[46] = c),
            (x[47] = u),
            (x[48] = g))
          : (g = x[48]),
        x[49] !== P ||
        x[50] !== j ||
        x[51] !== w.control ||
        x[52] !== S.auto_publish ||
        x[53] !== S.preference_revision ||
        x[54] !== S.review_days ||
        x[55] !== S.run
          ? ((m =
              !P &&
              null != S.review_days &&
              (0, i.jsxs)("div", {
                className:
                  "row-start-3 mt-6 mb-2 flex w-full max-w-sm items-center justify-between gap-4 self-end rounded-3xl border border-default bg-surface-card px-5 py-4 text-start shadow-sm",
                children: [
                  (0, i.jsxs)("div", {
                    children: [
                      (0, i.jsx)("div", {
                        className: "text-sm font-medium",
                        children: j.formatMessage(tW.publishLabel),
                      }),
                      (0, i.jsx)("div", {
                        className: "text-xs text-secondary",
                        children: S.auto_publish
                          ? j.formatMessage(tW.publishDetail, { days: S.review_days })
                          : j.formatMessage(tG.Y.private),
                      }),
                    ],
                  }),
                  (0, i.jsx)(th.l, {
                    ariaLabel: j.formatMessage(tW.publishLabel),
                    checked: !0 === S.auto_publish,
                    disabled: w.control.isPending,
                    onChange: (e) =>
                      w.control.mutate({
                        run: S.run,
                        action: e ? "enable_publish" : "disable_publish",
                        preference_revision: S.preference_revision,
                      }),
                  }),
                ],
              })),
            (x[49] = P),
            (x[50] = j),
            (x[51] = w.control),
            (x[52] = S.auto_publish),
            (x[53] = S.preference_revision),
            (x[54] = S.review_days),
            (x[55] = S.run),
            (x[56] = m))
          : (m = x[56]),
        x[57] !== C.isError || x[58] !== j || x[59] !== E
          ? ((_ =
              C.isError &&
              null == E &&
              (0, i.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: j.formatMessage(tW.saveFailed),
              })),
            (x[57] = C.isError),
            (x[58] = j),
            (x[59] = E),
            (x[60] = _))
          : (_ = x[60]),
        x[61] !== g || x[62] !== m || x[63] !== _ || x[64] !== r
          ? ((b = (0, i.jsxs)("section", {
              className:
                "relative grid min-h-80 min-w-0 flex-1 grid-rows-[1fr_auto_1fr] justify-items-center overflow-y-auto bg-surface px-5 py-6 text-center",
              children: [r, g, m, _],
            })),
            (x[61] = g),
            (x[62] = m),
            (x[63] = _),
            (x[64] = r),
            (x[65] = b))
          : (b = x[65]),
        b
      )
    }
    function tK(e) {
      let t,
        s,
        a,
        r,
        l,
        o = (0, n.c)(39),
        { name: c, website: u, progress: d, loading: f, onBack: h, children: p } = e,
        g = d.query.data,
        m = (0, ev.A)()
      if (!d.supported) {
        let e, t
        return (
          o[0] !== p ? ((e = p()), (o[0] = p), (o[1] = e)) : (e = o[1]),
          o[2] !== e ? ((t = (0, i.jsx)(i.Fragment, { children: e })), (o[2] = e), (o[3] = t)) : (t = o[3]),
          t
        )
      }
      if (d.query.isError && !g) {
        let e,
          t,
          s = d.query.error
        if (tH(s)) {
          let e, t, s, n
          return (
            o[4] !== m
              ? ((e = m.formatMessage({
                  id: "businessProfiles.claimAgent.scheduleUnavailable",
                  defaultMessage:
                    "We couldn\u2019t check if this agent is scheduled to publish. Reload to check again.",
                })),
                (o[4] = m),
                (o[5] = e))
              : (e = o[5]),
            o[6] !== e
              ? ((t = (0, i.jsx)("p", { role: "status", className: "px-5 pt-3 text-sm text-secondary", children: e })),
                (o[6] = e),
                (o[7] = t))
              : (t = o[7]),
            o[8] !== p ? ((s = p()), (o[8] = p), (o[9] = s)) : (s = o[9]),
            o[10] !== t || o[11] !== s
              ? ((n = (0, i.jsxs)(i.Fragment, { children: [t, s] })), (o[10] = t), (o[11] = s), (o[12] = n))
              : (n = o[12]),
            n
          )
        }
        return (
          o[13] !== d.query ? ((e = () => void d.query.refetch()), (o[13] = d.query), (o[14] = e)) : (e = o[14]),
          o[15] !== s || o[16] !== e
            ? ((t = (0, i.jsx)(tz.iM, { error: s, onRetry: e })), (o[15] = s), (o[16] = e), (o[17] = t))
            : (t = o[17]),
          t
        )
      }
      if (d.query.isPending) {
        let e
        return (
          o[18] !== f ? ((e = (0, i.jsx)(i.Fragment, { children: f })), (o[18] = f), (o[19] = e)) : (e = o[19]),
          e
        )
      }
      if (g && (tU(g) || g.checking_industry)) {
        let e
        return (
          o[20] !== c || o[21] !== h || o[22] !== d || o[23] !== u
            ? ((e = (0, i.jsx)(tV, { name: c, website: u, progress: d, onBack: h })),
              (o[20] = c),
              (o[21] = h),
              (o[22] = d),
              (o[23] = u),
              (o[24] = e))
            : (e = o[24]),
          e
        )
      }
      return (
        o[25] !== m || o[26] !== g?.failure
          ? ((t =
              g?.failure === "publication" &&
              (0, i.jsx)("p", {
                role: "status",
                className: "px-5 pt-3 text-sm text-secondary",
                children: m.formatMessage(tW.publishFailed),
              })),
            (o[25] = m),
            (o[26] = g?.failure),
            (o[27] = t))
          : (t = o[27]),
        o[28] !== d.control
          ? ((s = (e) => d.control.mutate({ run: e, action: "review" })), (o[28] = d.control), (o[29] = s))
          : (s = o[29]),
        o[30] !== d || o[31] !== s
          ? ((a = (0, i.jsx)(tQ, { active: !0, progress: d, onViewed: s })), (o[30] = d), (o[31] = s), (o[32] = a))
          : (a = o[32]),
        o[33] !== p || o[34] !== a ? ((r = p(a)), (o[33] = p), (o[34] = a), (o[35] = r)) : (r = o[35]),
        o[36] !== t || o[37] !== r
          ? ((l = (0, i.jsxs)(i.Fragment, { children: [t, r] })), (o[36] = t), (o[37] = r), (o[38] = l))
          : (l = o[38]),
        l
      )
    }
    function tQ(e) {
      var t
      let s,
        a,
        r,
        l,
        o = (0, n.c)(9)
      o[0] !== e
        ? (({ active: a, progress: r, ...s } = e), (o[0] = e), (o[1] = s), (o[2] = a), (o[3] = r))
        : ((s = o[1]), (a = o[2]), (r = o[3]))
      let c = r.query.data
      if (!a || !c || c.reviewed || ("ready" !== c.phase && !("published" === c.phase && s.onViewed))) return null
      let u = ((t = c.run), `${tF(t)}:${t.attempt}:` + c.phase)
      return (
        o[4] !== s || o[5] !== r || o[6] !== c || o[7] !== u
          ? ((l = (0, i.jsx)(tX, { status: c, progress: r, ...s }, u)),
            (o[4] = s),
            (o[5] = r),
            (o[6] = c),
            (o[7] = u),
            (o[8] = l))
          : (l = o[8]),
        l
      )
    }
    function tX(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w = (0, n.c)(51),
        { status: A, progress: j, onReview: S, onViewed: C } = e,
        E = (0, ev.A)(),
        [k, N] = (0, ex.useState)(null),
        I = (0, ex.useRef)(null),
        { mutateAsync: P } = j.control,
        { run: M, phase: T, notice_taken: O } = A
      if (
        (w[0] !== P || w[1] !== C || w[2] !== k || w[3] !== T || w[4] !== M || w[5] !== O
          ? ((t = () => {
              if (null != k) return
              I.current ||
                (I.current =
                  O || "published" === T ? Promise.resolve(!1) : P({ run: M, action: "take_notice" }).then(tJ, tZ))
              let e = !0
              return (
                I.current.then((t) => {
                  if (e) {
                    if (null == t && !C) {
                      I.current = null
                      return
                    }
                    ;(N(!0 === t), t || C?.(M))
                  }
                }),
                () => {
                  e = !1
                }
              )
            }),
            (s = [P, C, k, T, M, O]),
            (w[0] = P),
            (w[1] = C),
            (w[2] = k),
            (w[3] = T),
            (w[4] = M),
            (w[5] = O),
            (w[6] = t),
            (w[7] = s))
          : ((t = w[6]), (s = w[7])),
        (0, ex.useEffect)(t, s),
        !k)
      )
        return null
      w[8] !== C || w[9] !== M
        ? ((a = () => {
            ;(N(!1), C?.(M))
          }),
          (w[8] = C),
          (w[9] = M),
          (w[10] = a))
        : (a = w[10])
      let R = a
      return (
        w[11] !== R
          ? ((r = (e) => {
              e || R()
            }),
            (w[11] = R),
            (w[12] = r))
          : (r = w[12]),
        w[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, i.jsxs)("div", {
              "aria-hidden": "true",
              className: "relative isolate h-44 shrink-0 overflow-hidden",
              children: [
                (0, i.jsx)("div", {
                  className:
                    "absolute inset-0 bg-[linear-gradient(110deg,#409ed6,#88aff4)] [mask-image:linear-gradient(to_bottom,black_18%,transparent_100%)]",
                }),
                (0, i.jsx)("img", {
                  src: tR,
                  alt: "",
                  className:
                    "relative size-full object-contain mix-blend-multiply dark:[mask-image:radial-gradient(ellipse_15%_43%_at_50%_59%,black_66%,transparent_100%)] dark:mix-blend-normal",
                }),
              ],
            })),
            (w[13] = l))
          : (l = w[13]),
        w[14] !== E ? ((o = E.formatMessage(tW.close)), (w[14] = E), (w[15] = o)) : (o = w[15]),
        w[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, i.jsx)(eN.I, { asset: tT.J })), (w[16] = c))
          : (c = w[16]),
        w[17] !== R || w[18] !== o
          ? ((u = (0, i.jsx)(eE.$, {
              "aria-label": o,
              className: "absolute end-5 top-5 bg-white/30 text-white backdrop-blur-sm hover:bg-white/40",
              color: "ghost",
              size: "iconCircleLg",
              radius: "full",
              onClick: R,
              children: c,
            })),
            (w[17] = R),
            (w[18] = o),
            (w[19] = u))
          : (u = w[19]),
        w[20] !== E ? ((d = E.formatMessage(tW.readyTitle)), (w[20] = E), (w[21] = d)) : (d = w[21]),
        w[22] !== d
          ? ((f = (0, i.jsx)(eV.L3, { className: "text-heading-lg font-semibold", children: d })),
            (w[22] = d),
            (w[23] = f))
          : (f = w[23]),
        w[24] !== E || w[25] !== A.failure || w[26] !== A.publish_at
          ? ((h = A.publish_at
              ? (0, tG.E)(E, A.publish_at)
              : E.formatMessage("publication" === A.failure ? tW.publishFailed : tW.readyDetail)),
            (w[24] = E),
            (w[25] = A.failure),
            (w[26] = A.publish_at),
            (w[27] = h))
          : (h = w[27]),
        w[28] !== h
          ? ((p = (0, i.jsx)(eV.rr, { className: "text-base text-balance text-secondary", children: h })),
            (w[28] = h),
            (w[29] = p))
          : (p = w[29]),
        w[30] !== E
          ? ((g = (0, i.jsx)("ul", {
              className: "flex flex-col gap-3 text-start",
              children: [
                { icon: tk, color: "text-chart-purple", title: tW.questions, detail: tW.questionsDetail },
                { icon: tM.T, color: "text-chart-blue", title: tW.decisions, detail: tW.decisionsDetail },
                {
                  icon: tP,
                  color: "text-[var(--color-text-chat-accent-cyan)]",
                  title: tW.action,
                  detail: tW.actionDetail,
                },
              ].map((e) =>
                (0, i.jsxs)(
                  "li",
                  {
                    className: "flex items-center gap-4 rounded-xl border border-default p-4",
                    children: [
                      (0, i.jsx)(eN.I, { asset: e.icon, className: e.color + " size-6 shrink-0" }),
                      (0, i.jsxs)("div", {
                        children: [
                          (0, i.jsx)("p", { className: "font-semibold", children: E.formatMessage(e.title) }),
                          (0, i.jsx)("p", { className: "text-sm text-secondary", children: E.formatMessage(e.detail) }),
                        ],
                      }),
                    ],
                  },
                  e.title.id,
                ),
              ),
            })),
            (w[30] = E),
            (w[31] = g))
          : (g = w[31]),
        w[32] !== R || w[33] !== S
          ? ((m = () => {
              ;(R(), S?.())
            }),
            (w[32] = R),
            (w[33] = S),
            (w[34] = m))
          : (m = w[34]),
        w[35] !== E ? ((_ = E.formatMessage(tW.review)), (w[35] = E), (w[36] = _)) : (_ = w[36]),
        w[37] !== m || w[38] !== _
          ? ((b = (0, i.jsx)(eE.$, { color: "primary", size: "formAction", radius: "full", onClick: m, children: _ })),
            (w[37] = m),
            (w[38] = _),
            (w[39] = b))
          : (b = w[39]),
        w[40] !== f || w[41] !== p || w[42] !== g || w[43] !== b
          ? ((x = (0, i.jsxs)("div", {
              className: "flex flex-col items-stretch gap-5 px-6 pb-8 text-center sm:px-8",
              children: [f, p, g, b],
            })),
            (w[40] = f),
            (w[41] = p),
            (w[42] = g),
            (w[43] = b),
            (w[44] = x))
          : (x = w[44]),
        w[45] !== x || w[46] !== u
          ? ((y = (0, i.jsxs)(tO.R4, {
              variant: "chatgpt",
              className: "relative w-full max-w-[520px] overflow-y-auto rounded-3xl bg-surface-card p-0",
              children: [l, u, x],
            })),
            (w[45] = x),
            (w[46] = u),
            (w[47] = y))
          : (y = w[47]),
        w[48] !== y || w[49] !== r
          ? ((v = (0, i.jsx)(eV.lG, { open: !0, showDialogClose: !1, onOpenChange: r, children: y })),
            (w[48] = y),
            (w[49] = r),
            (w[50] = v))
          : (v = w[50]),
        v
      )
    }
    function tZ() {
      return null
    }
    function tJ(e) {
      return e.changed ?? !1
    }
    let t1 = ({ accountId: e, profileId: t, flowId: s, checkKey: i, request: n, signal: a }) =>
      eG.Request.safePost(
        "/chat/frontend/v1/business-profiles/{business_profile_id}/manager/verification-flows/{flow_id}/checks/{check_key}/challenge",
        {
          additionalHeaders: { "ChatGPT-Account-ID": e, "x-openai-use-sheep": "1" },
          parameters: {
            query: { consistency: "relaxed-v1", projection: "field" },
            path: { business_profile_id: t, flow_id: s, check_key: i },
          },
          requestBody: n,
          signal: a,
          expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 426, 429],
        },
      )
    var t2 = s("naYv"),
      t0 = s("HqVX"),
      t6 = s("rxm1"),
      t3 = s("N7IZ"),
      t7 = s("MnTr"),
      t4 = s("Xxo9"),
      t5 = s("tnGT"),
      t8 = s("WHI8"),
      t9 = s("zoXj"),
      se = s("GECF"),
      st = s("Oklx"),
      ss = s("GTUZ")
    let si = (0, ed.a)({
      name: "arrow-rotate-counterclockwise-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.833252, y: 1.833496, width: 16.333008, height: 16.333008 },
        visualBounds: { x: 1.833252, y: 1.833496, width: 16.333008, height: 16.333008 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.833252, y: 1.833496, width: 16.333008, height: 16.333008 },
        center: { x: 9.999756, y: 10 },
        insets: { top: 1.833496, right: 1.83374, bottom: 1.833496, left: 1.833252 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 9.999756, y: 10 }, foreground: { x: 9.999756, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 1.82813c4.51563 0 8.17188 3.65625 8.17188 8.17187 0 4.51563-3.65625 8.17188-8.17188 8.17188-3.89062 0-7.14062-2.71875-7.96875-6.35938-0.10937-0.46875 0.1875-0.9375 0.67188-1.04687 0.46875-0.10938 0.9375 0.1875 1.04687 0.65625 0.64063 2.85937 3.20313 5 6.25 5 3.54688 0 6.42188-2.875 6.42188-6.42188 0-3.54687-2.875-6.42187-6.42188-6.42187-2.32812 0-4.375 1.25-5.5 3.10937h1.45313c0.48437 0 0.875 0.40625 0.875 0.875 0 0.48438-0.39063 0.875-0.875 0.875h-3.25c-0.48438 0-0.875-0.39062-0.875-0.875v-3.64062c0-0.48438 0.39062-0.875 0.875-0.875 0.48437 0 0.875 0.39062 0.875 0.875v1.03125c1.5-1.90625 3.8125-3.125 6.42187-3.125z" fill="currentColor"/>',
      ],
    })
    var sn = s("ty20"),
      sa = s("Gnfq")
    function sr(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d = (0, n.c)(27),
        { manager: f, adminView: h } = e,
        { accountId: p } = (0, eS.As)(),
        g = f.fields
      if (d[0] !== p || d[1] !== h || d[2] !== f.fields || d[3] !== f.profile) {
        r = Symbol.for("react.early_return_sentinel")
        s: {
          if (((l = g.find(sl)), null != h)) {
            let e,
              t = `${h.accountId}:${h.userId}:${f.profile.business_profile_id}`
            ;(d[9] !== h || d[10] !== f.profile.business_profile_id || d[11] !== t
              ? ((e = (0, i.jsx)("div", {
                  className: "@container/website",
                  children: (0, i.jsx)(so, { adminView: h, profileId: f.profile.business_profile_id }, t),
                })),
                (d[9] = h),
                (d[10] = f.profile.business_profile_id),
                (d[11] = t),
                (d[12] = e))
              : (e = d[12]),
              (r = e))
            break s
          }
          if (null == p || "owner" !== f.profile.relationship || !f.profile.can_manage) {
            r = null
            break s
          }
          ;((a = "@container/website"),
            (t = sc),
            (s = JSON.stringify([p, f.profile.business_profile_id, l?.revision, l?.preview_value])))
        }
        ;((d[0] = p),
          (d[1] = h),
          (d[2] = f.fields),
          (d[3] = f.profile),
          (d[4] = t),
          (d[5] = s),
          (d[6] = a),
          (d[7] = r),
          (d[8] = l))
      } else ((t = d[4]), (s = d[5]), (a = d[6]), (r = d[7]), (l = d[8]))
      if (r !== Symbol.for("react.early_return_sentinel")) return r
      d[13] !== f.capabilities || d[14] !== l?.can_edit
        ? ((o = l?.can_edit === !0 && f.capabilities.editable_sections.includes("contact")),
          (d[13] = f.capabilities),
          (d[14] = l?.can_edit),
          (d[15] = o))
        : (o = d[15])
      let m = l?.revision,
        _ = l?.preview_value
      return (
        d[16] !== t ||
        d[17] !== p ||
        d[18] !== f.profile.business_profile_id ||
        d[19] !== s ||
        d[20] !== o ||
        d[21] !== m ||
        d[22] !== _
          ? ((c = (0, i.jsx)(
              t,
              {
                accountId: p,
                canEditWebsite: o,
                profileId: f.profile.business_profile_id,
                websiteRevision: m,
                websiteValue: _,
              },
              s,
            )),
            (d[16] = t),
            (d[17] = p),
            (d[18] = f.profile.business_profile_id),
            (d[19] = s),
            (d[20] = o),
            (d[21] = m),
            (d[22] = _),
            (d[23] = c))
          : (c = d[23]),
        d[24] !== a || d[25] !== c
          ? ((u = (0, i.jsx)("div", { className: a, children: c })), (d[24] = a), (d[25] = c), (d[26] = u))
          : (u = d[26]),
        u
      )
    }
    function sl(e) {
      return "website" === e.field_key
    }
    function so(e) {
      let t,
        s,
        a,
        r = (0, n.c)(12),
        { adminView: l, profileId: o } = e
      r[0] !== l || r[1] !== o ? ((t = su(l.accountId, o, l)), (r[0] = l), (r[1] = o), (r[2] = t)) : (t = r[2])
      let { data: c, dataUpdatedAt: u, error: d, isFetching: f, refetch: h } = (0, ep.I)(t)
      return (
        r[3] !== h ? ((s = () => h()), (r[3] = h), (r[4] = s)) : (s = r[4]),
        r[5] !== c || r[6] !== u || r[7] !== d || r[8] !== f || r[9] !== o || r[10] !== s
          ? ((a = (0, i.jsx)(sd, { profileId: o, data: c, dataUpdatedAt: u, error: d, isFetching: f, onRead: s })),
            (r[5] = c),
            (r[6] = u),
            (r[7] = d),
            (r[8] = f),
            (r[9] = o),
            (r[10] = s),
            (r[11] = a))
          : (a = r[11]),
        a
      )
    }
    function sc(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h = (0, n.c)(41),
        { accountId: p, canEditWebsite: g, profileId: m, websiteRevision: _, websiteValue: b } = e,
        x = (0, eh.jE)(),
        y = (0, e_._U)(eL.JW, "2778625748"),
        v = (0, e_._U)(eL.dx, "2778625748")
      h[0] !== p || h[1] !== m || h[2] !== _ || h[3] !== b
        ? ((t = su(p, m, void 0, _, b)), (h[0] = p), (h[1] = m), (h[2] = _), (h[3] = b), (h[4] = t))
        : (t = h[4])
      let w = t,
        A = w.queryKey
      h[5] !== p ? ((s = { "ChatGPT-Account-ID": p, "x-openai-use-sheep": "1" }), (h[5] = p), (h[6] = s)) : (s = h[6])
      let j = s
      h[7] !== m ? ((a = { path: { business_profile_id: m } }), (h[7] = m), (h[8] = a)) : (a = h[8])
      let S = a,
        { data: C, dataUpdatedAt: E, error: k, isFetching: N, refetch: I } = (0, ep.I)(w)
      ;(h[9] !== j || h[10] !== S
        ? ((r = () =>
            eG.Request.safePost("/chat/frontend/v1/business-profiles/{business_profile_id}/website-crawl/recrawl", {
              additionalHeaders: j,
              parameters: S,
              requestBody: {},
              retry: "never",
              expectedErrorStatuses: [401, 403, 404, 409, 429],
            })),
          (h[9] = j),
          (h[10] = S),
          (h[11] = r))
        : (r = h[11]),
        h[12] !== x || h[13] !== A
          ? ((l = (e) => {
              ;(null != e.next_allowed_at &&
                x.setQueryData(A, (t) =>
                  null == t || t.website_url !== e.website_url
                    ? t
                    : { ...t, can_request_recrawl: !1, next_allowed_at: e.next_allowed_at },
                ),
                x.invalidateQueries({ queryKey: A }))
            }),
            (h[12] = x),
            (h[13] = A),
            (h[14] = l))
          : (l = h[14]),
        h[15] !== r || h[16] !== l
          ? ((o = { mutationFn: r, onSuccess: l, retry: !1, gcTime: 0 }), (h[15] = r), (h[16] = l), (h[17] = o))
          : (o = h[17]))
      let { data: P, error: M, isPending: T, mutate: O, reset: R } = (0, tD.n)(o)
      h[18] !== m || h[19] !== I || h[20] !== M || h[21] !== R
        ? ((c = () =>
            I().then((e) => {
              e.isSuccess && e.data.business_profile_id === m && ez.FetchError.hasStatus(M, 401, 403, 404) && R()
            })),
          (h[18] = m),
          (h[19] = I),
          (h[20] = M),
          (h[21] = R),
          (h[22] = c))
        : (c = h[22])
      let D = c
      return (
        h[23] !== O ? ((u = () => O()), (h[23] = O), (h[24] = u)) : (u = h[24]),
        h[25] !== g || h[26] !== T || h[27] !== y || h[28] !== v || h[29] !== P || h[30] !== M
          ? ((d = {
              canEditWebsite: g,
              recrawl: P,
              error: M,
              isPending: T,
              ownerWritesEnabled: y,
              ownerWritesLoading: v,
            }),
            (h[25] = g),
            (h[26] = T),
            (h[27] = y),
            (h[28] = v),
            (h[29] = P),
            (h[30] = M),
            (h[31] = d))
          : (d = h[31]),
        h[32] !== D ||
        h[33] !== C ||
        h[34] !== E ||
        h[35] !== k ||
        h[36] !== N ||
        h[37] !== m ||
        h[38] !== u ||
        h[39] !== d
          ? ((f = (0, i.jsx)(sd, {
              profileId: m,
              data: C,
              dataUpdatedAt: E,
              error: k,
              isFetching: N,
              onRead: D,
              onRequest: u,
              owner: d,
            })),
            (h[32] = D),
            (h[33] = C),
            (h[34] = E),
            (h[35] = k),
            (h[36] = N),
            (h[37] = m),
            (h[38] = u),
            (h[39] = d),
            (h[40] = f))
          : (f = h[40]),
        f
      )
    }
    function su(e, t, s, i, n) {
      return (0, t9.j)({
        queryKey:
          null == s ? ["business-profiles", e, t, "website-crawl", i, n] : [...(0, eY.L)(s, t), "website-crawl"],
        queryFn: async ({ signal: i }) => {
          let n = await eG.Request.safeGet("/chat/frontend/v1/business-profiles/{business_profile_id}/website-crawl", {
            additionalHeaders: {
              "ChatGPT-Account-ID": e,
              "x-openai-use-sheep": "1",
              ...(null == s ? {} : { [te.zBc]: e }),
            },
            parameters: { path: { business_profile_id: t }, ...(null == s ? {} : { query: (0, eY.C0)(s) }) },
            expectedIdentity: s,
            expectedErrorStatuses: [401, 403, 404],
            signal: i,
          })
          return (i.throwIfAborted(), n)
        },
        ...ta.I,
        staleTime: 3e5,
        gcTime: 9e5,
        retry: !1,
      })
    }
    function sd(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w,
        A,
        j,
        S,
        C,
        E,
        k,
        N,
        I = (0, n.c)(89),
        { profileId: P, data: M, dataUpdatedAt: T, error: O, isFetching: R, onRead: D, onRequest: L, owner: F } = e,
        [U, B] = (0, ex.useState)(null)
      I[0] !== F ? ((t = F ?? {}), (I[0] = F), (I[1] = t)) : (t = I[1])
      let { recrawl: q, error: H, isPending: Y, ownerWritesEnabled: G, ownerWritesLoading: z, canEditWebsite: W } = t,
        $ = void 0 !== Y && Y,
        V = void 0 !== G && G && !(void 0 !== z && z)
      I[2] !== O || I[3] !== H ? ((s = [O, H].some(sf)), (I[2] = O), (I[3] = H), (I[4] = s)) : (s = I[4])
      let K = s,
        Q = K || null != O,
        X = Q || M?.business_profile_id !== P ? void 0 : M,
        Z = K || null == M || q?.website_url !== M.website_url ? void 0 : q
      I[5] !== X ? ((a = X ?? {}), (I[5] = X), (I[6] = a)) : (a = I[6])
      let {
          status: J,
          reason: ee,
          website_url: et,
          can_request_recrawl: es,
          last_crawled_at: ei,
          next_allowed_at: en,
        } = a,
        ea = "crawled" === J && null != ei && Number.isFinite(Date.parse(ei)),
        er = "not_crawled" === J && "fetch_failed" === ee,
        el = Q || "unavailable" === J,
        eo = Date.parse(Z?.next_allowed_at ?? ""),
        ec = !0 === es && ("not_crawled" === J || "unavailable" === J) && (!Number.isFinite(eo) || T >= eo),
        eu = "loading"
      Z?.outcome !== "requested" || ec || (ea && null != Z.requested_at && Date.parse(ei) >= Date.parse(Z.requested_at))
        ? ea
          ? (eu = "success")
          : er
            ? (eu = "failed")
            : "robots_blocked" === ee
              ? (eu = "blocked")
              : "not_crawled" === J
                ? (eu = null == ee ? "no_data" : "not_crawled")
                : "no_website" === J
                  ? (eu = "no_website")
                  : (el || null != X) && (eu = "unavailable")
        : (eu = "requested")
      let ed = "blocked" === eu || "unavailable" === eu
      I[7] !== K || I[8] !== es || I[9] !== V || I[10] !== ed || I[11] !== eu || I[12] !== et
        ? ((r = !K && V && null != et && (["failed", "not_crawled", "no_data"].includes(eu) || (ed && !0 === es))),
          (I[7] = K),
          (I[8] = es),
          (I[9] = V),
          (I[10] = ed),
          (I[11] = eu),
          (I[12] = et),
          (I[13] = r))
        : (r = I[13])
      let ef = r,
        eh = !ef && (ed || el),
        ep = R || $
      ;(I[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = (0, i.jsx)(ey.A, {
            id: "businessProfiles.websiteCrawl.websiteAccessTooltip",
            defaultMessage: "Whether ChatGPT has been able to read info from your website.",
          })),
          (I[14] = l))
        : (l = I[14]),
        I[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsx)("h3", {
              children: (0, i.jsx)(tE.m, {
                preventDismissOnFastClick: !0,
                content: l,
                children: (0, i.jsx)(tE.m.TriggerDecorator, {
                  unstyled: !0,
                  children: (0, i.jsx)("span", {
                    className: "text-card-title select-none",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.webAccessStatus",
                      defaultMessage: "Website access",
                    }),
                  }),
                }),
              }),
            })),
            (I[15] = o))
          : (o = I[15]),
        I[16] !== eu || I[17] !== et
          ? ((c =
              null != et || "no_website" === eu
                ? (0, i.jsx)("div", {
                    className: "text-sm break-words text-tertiary select-text",
                    "aria-hidden": "no_website" === eu,
                    children:
                      et ??
                      (0, i.jsx)(ey.A, {
                        id: "businessProfiles.websiteCrawl.noWebsitePlaceholder",
                        defaultMessage: "-",
                      }),
                  })
                : null),
            (I[16] = eu),
            (I[17] = et),
            (I[18] = c))
          : (c = I[18]),
        I[19] !== c
          ? ((u = (0, i.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col", children: [o, c] })),
            (I[19] = c),
            (I[20] = u))
          : (u = I[20]))
      let eg = "no_website" === eu
      return (
        I[21] !== eg
          ? ((d = (0, em.A)("flex min-w-0 flex-col @3xl/website:items-end @3xl/website:text-end", { "sr-only": eg })),
            (I[21] = eg),
            (I[22] = d))
          : (d = I[22]),
        I[23] !== eu
          ? ((f =
              "loading" !== eu && "no_website" !== eu
                ? (0, i.jsx)("span", {
                    "aria-hidden": "true",
                    className: (0, em.A)("block size-2 shrink-0 rounded-full bg-current", {
                      "text-green": "success" === eu,
                      "text-danger": "failed" === eu || "blocked" === eu,
                      "text-tertiary": !["success", "failed", "blocked"].includes(eu),
                    }),
                  })
                : null),
            (I[23] = eu),
            (I[24] = f))
          : (f = I[24]),
        I[25] !== eu
          ? ((h = (0, i.jsx)("span", {
              className: "text-base/relaxed font-normal select-none",
              role: "status",
              children:
                "no_data" === eu
                  ? (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.noCrawlData",
                      defaultMessage: "No crawl data available",
                    })
                  : (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.websiteAccessState",
                      defaultMessage:
                        "{state, select, success {Access confirmed} failed {Couldn\u2019t read website} blocked {Access blocked} not_crawled {Not read yet} no_website {No website} requested {Check requested} loading {Checking\u2026} other {Status unavailable}}",
                      values: { state: eu },
                    }),
            })),
            (I[25] = eu),
            (I[26] = h))
          : (h = I[26]),
        I[27] !== f || I[28] !== h
          ? ((p = (0, i.jsxs)("div", { className: "flex items-center gap-2", children: [f, h] })),
            (I[27] = f),
            (I[28] = h),
            (I[29] = p))
          : (p = I[29]),
        I[30] !== ei || I[31] !== eu
          ? ((g =
              "success" === eu && null != ei
                ? (0, i.jsx)("div", {
                    className: "text-xs text-tertiary select-none",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.lastCrawled",
                      defaultMessage: "Last updated {at, date, medium} at {at, time, short}",
                      values: { at: new Date(ei) },
                    }),
                  })
                : null),
            (I[30] = ei),
            (I[31] = eu),
            (I[32] = g))
          : (g = I[32]),
        I[33] !== eu
          ? ((m =
              "failed" === eu || "blocked" === eu || "unavailable" === eu
                ? (0, i.jsx)("div", {
                    className: "text-xs text-tertiary select-none",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.websiteAccessDescription",
                      defaultMessage:
                        "{state, select, failed {ChatGPT didn\u2019t receive any info from your website.} blocked {Your website\u2019s settings prevent ChatGPT from reading its info.} unavailable {We couldn\u2019t check your website\u2019s access status.} other {}}",
                      values: { state: eu },
                    }),
                  })
                : null),
            (I[33] = eu),
            (I[34] = m))
          : (m = I[34]),
        I[35] !== V || I[36] !== en || I[37] !== eu
          ? ((_ =
              V && "success" !== eu && null != en
                ? (0, i.jsx)("div", {
                    className: "text-xs text-tertiary select-none",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.nextAllowed",
                      defaultMessage: "You can request another check after {at, date, medium} at {at, time, short}.",
                      values: { at: new Date(en) },
                    }),
                  })
                : null),
            (I[35] = V),
            (I[36] = en),
            (I[37] = eu),
            (I[38] = _))
          : (_ = I[38]),
        I[39] !== d || I[40] !== p || I[41] !== g || I[42] !== m || I[43] !== _
          ? ((b = (0, i.jsxs)("div", { className: d, children: [p, g, m, _] })),
            (I[39] = d),
            (I[40] = p),
            (I[41] = g),
            (I[42] = m),
            (I[43] = _),
            (I[44] = b))
          : (b = I[44]),
        I[45] !== K || I[46] !== W || I[47] !== V || I[48] !== P || I[49] !== eu
          ? ((x =
              !K && V && W && "no_website" === eu
                ? (0, i.jsx)(eE.z, {
                    color: "outlineGhost",
                    size: "beaconAction",
                    radius: "full",
                    to: (0, sa.Ds)(P, "edit/contact"),
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.addWebsite",
                      defaultMessage: "Add website",
                    }),
                  })
                : null),
            (I[45] = K),
            (I[46] = W),
            (I[47] = V),
            (I[48] = P),
            (I[49] = eu),
            (I[50] = x))
          : (x = I[50]),
        I[51] !== es || I[52] !== $ || I[53] !== ed || I[54] !== ep || I[55] !== L || I[56] !== ef || I[57] !== eu
          ? ((y =
              ef || $
                ? (0, i.jsxs)(sn.d, {
                    color: "outlineGhost",
                    size: "dialogAction",
                    radius: "full",
                    disabled: !0 !== es || ep,
                    loading: $,
                    onClick: L,
                    children: [
                      "failed" === eu || ed ? (0, i.jsx)(eN.I, { asset: si }) : null,
                      (0, i.jsx)(ey.A, {
                        id: "businessProfiles.websiteCrawl.websiteAccessRequest",
                        defaultMessage:
                          "{pending, select, true {Requesting\u2026} other {{state, select, failed {Try again} blocked {Try again} unavailable {Try again} not_crawled {Check website} other {Check again}}}}",
                        values: { pending: "false", state: "no_data" === eu ? "not_crawled" : eu },
                      }),
                    ],
                  })
                : null),
            (I[51] = es),
            (I[52] = $),
            (I[53] = ed),
            (I[54] = ep),
            (I[55] = L),
            (I[56] = ef),
            (I[57] = eu),
            (I[58] = y))
          : (y = I[58]),
        I[59] !== ep || I[60] !== eh || I[61] !== D || I[62] !== U || I[63] !== H
          ? ((v =
              null != U || null != H || eh
                ? (0, i.jsxs)(sn.d, {
                    color: "outlineGhost",
                    size: "dialogAction",
                    radius: "full",
                    disabled: ep,
                    loading: null != U,
                    onClick: () => {
                      ;(B(eh ? "retry" : "check"), D().finally(() => B(null)))
                    },
                    children: [
                      (0, i.jsx)(eN.I, { asset: si }),
                      (0, i.jsx)(ey.A, {
                        id: "businessProfiles.websiteCrawl.checkStatus",
                        defaultMessage: "{unavailable, select, true {Try again} other {Check status}}",
                        values: { unavailable: String(null != U ? "retry" === U : eh) },
                      }),
                    ],
                  })
                : null),
            (I[59] = ep),
            (I[60] = eh),
            (I[61] = D),
            (I[62] = U),
            (I[63] = H),
            (I[64] = v))
          : (v = I[64]),
        I[65] !== x || I[66] !== y || I[67] !== v
          ? ((w = (0, i.jsxs)("div", {
              className: "flex shrink-0 flex-wrap items-center gap-2 empty:hidden",
              children: [x, y, v],
            })),
            (I[65] = x),
            (I[66] = y),
            (I[67] = v),
            (I[68] = w))
          : (w = I[68]),
        I[69] !== b || I[70] !== w
          ? ((A = (0, i.jsxs)("div", {
              className: "flex min-w-0 flex-col gap-4 @3xl/website:flex-row @3xl/website:items-center",
              children: [b, w],
            })),
            (I[69] = b),
            (I[70] = w),
            (I[71] = A))
          : (A = I[71]),
        I[72] !== u || I[73] !== A
          ? ((j = (0, i.jsxs)("div", {
              className:
                "flex flex-col gap-4 @3xl/website:flex-row @3xl/website:items-center @3xl/website:justify-between",
              children: [u, A],
            })),
            (I[72] = u),
            (I[73] = A),
            (I[74] = j))
          : (j = I[74]),
        I[75] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, i.jsx)("span", {
              className: "sr-only",
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.websiteCrawl.scope",
                defaultMessage:
                  "This status reflects the saved website URL. A re-crawl also visits eligible linked pages.",
              }),
            })),
            (I[75] = S))
          : (S = I[75]),
        I[76] !== ee || I[77] !== eu
          ? ((C =
              "requested" !== eu && "failed" !== eu && "blocked" !== eu && null != ee && "unknown" !== ee
                ? (0, i.jsx)("div", {
                    className: "text-xs text-secondary select-none",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.reason",
                      defaultMessage:
                        "{reason, select, robots_blocked {The website currently blocks our Search crawler in robots.txt} robots_unreachable {We couldn\u2019t reach the website\u2019s robots.txt} fetch_failed {The latest website fetch did not return content} other {}}",
                      values: { reason: ee },
                    }),
                  })
                : null),
            (I[76] = ee),
            (I[77] = eu),
            (I[78] = C))
          : (C = I[78]),
        I[79] !== Z
          ? ((E =
              null != Z && "requested" !== Z.outcome
                ? (0, i.jsxs)("div", {
                    role: "status",
                    className: "text-xs text-secondary select-none",
                    children: [
                      (0, i.jsx)(ey.A, {
                        id: "businessProfiles.websiteCrawl.requestOutcome",
                        defaultMessage:
                          "{outcome, select, requested {Crawl requested. Updated pages may take time to appear in ChatGPT} already_fresh {The website was crawled recently} blocked {The crawl request was blocked} busy {The crawler is busy. Try again later} cooldown {A crawl was requested recently} other {}}",
                        values: { outcome: Z.outcome },
                      }),
                      null != Z.reason && "blocked" === Z.outcome
                        ? (0, i.jsx)("p", {
                            children: (0, i.jsx)(ey.A, {
                              id: "businessProfiles.websiteCrawl.requestReason",
                              defaultMessage:
                                "{reason, select, robots_blocked {The website blocks our Search crawler in robots.txt} policy_blocked {The website is not eligible for this crawl request} other {}}",
                              values: { reason: Z.reason },
                            }),
                          })
                        : null,
                    ],
                  })
                : null),
            (I[79] = Z),
            (I[80] = E))
          : (E = I[80]),
        I[81] !== K || I[82] !== H
          ? ((k =
              null == H || K
                ? null
                : (0, i.jsx)("span", {
                    role: "alert",
                    className: "text-xs text-secondary select-none",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.websiteCrawl.requestError",
                      defaultMessage: "Couldn\u2019t confirm your crawl request. Check the status before trying again",
                    }),
                  })),
            (I[81] = K),
            (I[82] = H),
            (I[83] = k))
          : (k = I[83]),
        I[84] !== j || I[85] !== C || I[86] !== E || I[87] !== k
          ? ((N = (0, i.jsxs)("div", { className: "flex min-w-0 flex-col gap-2 p-6", children: [j, S, C, E, k] })),
            (I[84] = j),
            (I[85] = C),
            (I[86] = E),
            (I[87] = k),
            (I[88] = N))
          : (N = I[88]),
        N
      )
    }
    function sf(e) {
      return ez.FetchError.hasStatus(e, 401, 403, 404)
    }
    var sh = s("Sq3r"),
      sp = s("zWXr")
    function sg(e) {
      let t,
        s = (0, n.c)(2),
        { response: a } = e,
        { analytics_scope: r, identity: l } = a
      return "non_local" !== r || null == l || "resolved" === l.resolution_status
        ? null
        : (s[0] !== l.resolution_status
            ? ((t = (0, i.jsx)("p", {
                className: "text-sm text-secondary",
                role: "status",
                children:
                  "ambiguous" === l.resolution_status
                    ? (0, i.jsx)(ey.A, {
                        id: "businessProfiles.insights.websiteIdentityAmbiguous",
                        defaultMessage:
                          "Your business website identity needs to be resolved before insights are available",
                      })
                    : (0, i.jsx)(ey.A, {
                        id: "businessProfiles.insights.websiteIdentityMissing",
                        defaultMessage:
                          "A confirmed business website is needed before insights are available. After verification, try again.",
                      }),
              })),
              (s[0] = l.resolution_status),
              (s[1] = t))
            : (t = s[1]),
          t)
    }
    var sm = s("TakC"),
      s_ = s("Y8kU"),
      sb = s("v5bt"),
      sx = s("SEkw"),
      sy = s("AD0O"),
      sv = s("VmcH"),
      sw = s("IvW5"),
      sA = s("TE73"),
      sj = s("BNR2"),
      sS = s("VEOA"),
      sC = s("jROI"),
      sE = s("y1Va"),
      sk = s("McuO"),
      sN = s("HDKf"),
      sI = "Week-mqJ4YF",
      sP = "Day-t08pk_"
    let sM = (0, ex.createContext)(null),
      sT = () => {
        let e = (0, ex.use)(sM)
        if (!e) throw Error("DateRange components must be wrapped in <DateRangePicker />")
        return e
      },
      sO = () => {
        let {
            value: e,
            min: t,
            max: s,
            initialCalendarDate: n,
            locale: a,
            weekdayLabels: r,
            maxRangeDays: l,
            singleClickRangeSelection: o,
            onChangeRef: c,
          } = sT(),
          u = (0, sw.d)("sm"),
          d = (0, ex.useRef)(null),
          [f, h] = (0, ex.useState)(null),
          [p, g] = (0, ex.useState)(0),
          [m, _] = (0, ex.useState)(0),
          [b, x] = (0, ex.useState)(() => {
            let t = e?.[0] ?? n ?? sy.A.now()
            return u ? sL(t, s) : t
          }),
          y = u ? b.plus({ months: 1 }).startOf("month") : b.startOf("month"),
          v = !t || (0, sb.Y8)(t, b.startOf("month")),
          w = !s || (0, sb.Y8)(y.endOf("month"), s),
          A = (e) => {
            if (o) {
              ;(c.current([e, e]), h(null))
              return
            }
            if (!f) return void h([e, e])
            let [t] = f
            ;(0, sb.Y8)(e, t) ? h([e, e]) : (c.current([t, e]), h(null))
          },
          j = (e) => {
            f &&
              h((t) => {
                if (!t) return t
                let [s] = t
                return (0, sb.Y8)(e, s) ? [s, s] : [s, e]
              })
          },
          S = f || e
        return (
          (0, ex.useEffect)(() => {
            if (!e) return
            h(null)
            let t = sv.A.fromDateTimes(b.startOf("month"), y.endOf("month"))
            t.contains(e[0]) || t.contains(e[1]) || (h(null), g(0), x(u ? sL(e[0], s) : e[0]), _((e) => e + 1))
          }, [e]),
          (0, ex.useEffect)(() => {
            ;(0, sA.yQ)(() => {
              let e = d.current
              if (!e) return
              let t = -1 / 0
              ;(e.querySelectorAll("[data-calendar]")?.forEach((e) => {
                let s = e.clientHeight
                !e.closest("[data-exiting") && s > t && (t = s)
              }),
                (e.style.height = `${t}px`),
                e.style.transition ||
                  (0, sA.yQ)(() => {
                    e.style.transition = "height 0.25s var(--cubic-move)"
                  }))
            })
          }, [b]),
          (0, i.jsx)(
            "div",
            {
              className: "CalendarWrapper-LBkgw6",
              children: (0, i.jsxs)("div", {
                ref: d,
                className: "CalendarContainer-mmM5sV",
                onMouseLeave: () => {
                  f &&
                    h((e) => {
                      if (!e) return e
                      let [t] = e
                      return [t, t]
                    })
                },
                children: [
                  (0, i.jsx)("div", {
                    className: "Previous-Jo4nmh",
                    children: (0, i.jsx)(sj.$, {
                      variant: "ghost",
                      color: "secondary",
                      size: "sm",
                      gutterSize: "2xs",
                      iconSize: "sm",
                      onClick: () => {
                        ;(g((e) => e - 1), x((e) => e.minus({ months: 1 })))
                      },
                      disabled: !v,
                      children: (0, i.jsx)(sE.default, {}),
                    }),
                  }),
                  (0, i.jsx)("div", {
                    className: "Next-lMOwqn",
                    children: (0, i.jsx)(sj.$, {
                      variant: "ghost",
                      color: "secondary",
                      size: "sm",
                      gutterSize: "2xs",
                      iconSize: "sm",
                      onClick: () => {
                        ;(g((e) => e + 1), x((e) => e.plus({ months: 1 })))
                      },
                      disabled: !w,
                      children: (0, i.jsx)(sk.default, {}),
                    }),
                  }),
                  (0, i.jsx)("div", {
                    className: "CalendarRange-Q8BmwB",
                    style: { transform: `translate(${-1 * p * 242}px, 0)` },
                    children: (0, i.jsxs)(sN.F, {
                      enterDuration: 400,
                      exitDuration: 400,
                      children: [
                        (0, i.jsx)(
                          sR,
                          {
                            stepPosition: p,
                            date: b,
                            selectedDates: S,
                            min: t,
                            max: s,
                            locale: a,
                            weekdayLabels: r,
                            selectionStart: f?.[0],
                            maxRangeDays: l,
                            isSelecting: !!f,
                            onDateSelect: A,
                            onDateMouseEnter: j,
                          },
                          b.toLocaleString({ month: "long", year: "numeric" }),
                        ),
                        u &&
                          (0, i.jsx)(
                            sR,
                            {
                              stepPosition: p + 1,
                              date: y,
                              selectedDates: S,
                              min: t,
                              max: s,
                              locale: a,
                              weekdayLabels: r,
                              selectionStart: f?.[0],
                              maxRangeDays: l,
                              isSelecting: !!f,
                              onDateSelect: A,
                              onDateMouseEnter: j,
                            },
                            y.toLocaleString({ month: "long", year: "numeric" }),
                          ),
                      ],
                    }),
                  }),
                ],
              }),
            },
            `stable-view-${m}`,
          )
        )
      },
      sR = (e) => {
        let t,
          s,
          a,
          r,
          l,
          o,
          c,
          u = (0, n.c)(47),
          {
            date: d,
            selectedDates: f,
            min: h,
            max: p,
            locale: g,
            weekdayLabels: m,
            selectionStart: _,
            maxRangeDays: b,
            isSelecting: x,
            onDateSelect: y,
            onDateMouseEnter: v,
            stepPosition: w,
          } = e,
          [A] = (0, ex.useState)(w)
        if (u[0] !== d || u[1] !== p || u[2] !== h) {
          let e,
            i = d.startOf("month")
          u[7] !== d ? ((e = d.endOf("month")), (u[7] = d), (u[8] = e)) : (e = u[8])
          let n = e,
            l = Array(i.weekday % 7).fill(null),
            o = (0, sb.Ri)(i),
            c = [...l, ...o]
          ;((t = sv.A.fromDateTimes(h || i, p || n)),
            (s = i),
            (a = n),
            (r = (0, sb.B4)(c, 7)),
            (u[0] = d),
            (u[1] = p),
            (u[2] = h),
            (u[3] = t),
            (u[4] = s),
            (u[5] = a),
            (u[6] = r))
        } else ((t = u[3]), (s = u[4]), (a = u[5]), (r = u[6]))
        u[9] !== t || u[10] !== s || u[11] !== a || u[12] !== r
          ? ((l = { startOfMonth: s, endOfMonth: a, weeks: r, enabledInterval: t }),
            (u[9] = t),
            (u[10] = s),
            (u[11] = a),
            (u[12] = r),
            (u[13] = l))
          : (l = u[13])
        let { startOfMonth: j, weeks: S, enabledInterval: C } = l
        u[14] !== f ? ((o = f || []), (u[14] = f), (u[15] = o)) : (o = u[15])
        let [E, k] = o
        if (
          u[16] !== C ||
          u[17] !== x ||
          u[18] !== g ||
          u[19] !== b ||
          u[20] !== v ||
          u[21] !== y ||
          u[22] !== A ||
          u[23] !== k ||
          u[24] !== E ||
          u[25] !== _ ||
          u[26] !== j ||
          u[27] !== m ||
          u[28] !== S
        ) {
          let e,
            t,
            s,
            n,
            a,
            r,
            l,
            o = _ && null != b ? _.plus({ days: b - 1 }) : void 0
          s: {
            let t
            if (!E || !k) {
              e = null
              break s
            }
            ;(u[30] !== k || u[31] !== E
              ? ((t = sv.A.fromDateTimes(E.startOf("day"), k.endOf("day"))), (u[30] = k), (u[31] = E), (u[32] = t))
              : (t = u[32]),
              (e = t))
          }
          let d = e,
            f = 242 * A
          ;(u[33] !== f ? ((t = { left: f }), (u[33] = f), (u[34] = t)) : (t = u[34]),
            u[35] !== g || u[36] !== j ? ((s = (0, sS.Az)(j, g)), (u[35] = g), (u[36] = j), (u[37] = s)) : (s = u[37]),
            u[38] !== s
              ? ((n = (0, i.jsx)("p", { className: "MonthLabel-xfHxk6", children: s })), (u[38] = s), (u[39] = n))
              : (n = u[39]),
            u[40] !== g || u[41] !== m
              ? ((a = m ?? (0, sS._F)(g)), (u[40] = g), (u[41] = m), (u[42] = a))
              : (a = u[42]),
            u[43] !== a ? ((r = a.map(sF)), (u[43] = a), (u[44] = r)) : (r = u[44]),
            u[45] !== r
              ? ((l = (0, i.jsx)("div", { className: sI, children: r })), (u[45] = r), (u[46] = l))
              : (l = u[46]),
            (c = (0, i.jsxs)("div", {
              className: "Calendar-vRTVK2",
              style: t,
              "data-calendar": !0,
              children: [
                n,
                l,
                S.map((e, t) =>
                  (0, i.jsx)(
                    "div",
                    {
                      className: sI,
                      children: e.map((e, s) => {
                        if (!e) return (0, i.jsx)("div", { className: sP }, `${t}-${s}`)
                        let n = C.contains(e) && !(x && o && (0, sb.dS)(e, o)),
                          a = n && E && (0, sb.ro)(e, E),
                          r = n && k && (0, sb.ro)(e, k),
                          l = E && k && !(0, sb.ro)(E, k) && d?.contains(e),
                          c = (0, sb.cK)(e),
                          u = 1 === e.day && 7 !== e.weekday && l && !a,
                          f = e.day === e.daysInMonth && 6 !== e.weekday && l && !r
                        return (0, i.jsx)(
                          "div",
                          {
                            className: sP,
                            "data-is-start": a ? "" : void 0,
                            "data-is-end": r ? "" : void 0,
                            "data-is-in-range": l ? "" : void 0,
                            "data-is-first-range-trail": u ? "" : void 0,
                            "data-is-last-range-trail": f ? "" : void 0,
                            children: (0, i.jsxs)("button", {
                              className: "InteractiveDay-zOYvGr",
                              disabled: !n,
                              onClick: () => e && y?.(e),
                              onMouseEnter: () => e && v?.(e),
                              children: [e.day, c && (0, i.jsx)("span", { className: "TodayDot-nAT4zB" })],
                            }),
                          },
                          s,
                        )
                      }),
                    },
                    t,
                  ),
                ),
              ],
            })),
            (u[16] = C),
            (u[17] = x),
            (u[18] = g),
            (u[19] = b),
            (u[20] = v),
            (u[21] = y),
            (u[22] = A),
            (u[23] = k),
            (u[24] = E),
            (u[25] = _),
            (u[26] = j),
            (u[27] = m),
            (u[28] = S),
            (u[29] = c))
        } else c = u[29]
        return c
      },
      sD = (e) => {
        let t,
          s,
          a = (0, n.c)(6),
          { shortcuts: r } = e,
          l = (0, sw.d)("md"),
          { value: o, onChangeRef: c } = sT()
        return l && r?.length
          ? (a[0] !== c || a[1] !== r || a[2] !== o
              ? ((t = r.map((e) => {
                  let { label: t, getDateRange: s } = e,
                    n = s(),
                    [a, r] = n,
                    l = !!o && (0, sb.ro)(o[0], a) && (0, sb.ro)(o[1], r)
                  return (0, i.jsxs)(
                    sj.$,
                    {
                      className: "mb-1",
                      variant: "ghost",
                      color: "primary",
                      size: "md",
                      iconSize: "sm",
                      block: !0,
                      selected: l,
                      onClick: () => c.current(n, e),
                      children: [
                        (0, i.jsx)("span", { className: "ButtonText-e74xcf", children: t }),
                        l && (0, i.jsx)(sC.default, {}),
                      ],
                    },
                    t,
                  )
                })),
                (a[0] = c),
                (a[1] = r),
                (a[2] = o),
                (a[3] = t))
              : (t = a[3]),
            a[4] !== t
              ? ((s = (0, i.jsx)("div", { className: "Shortcuts-oGn6gm", children: t })), (a[4] = t), (a[5] = s))
              : (s = a[5]),
            s)
          : null
      },
      sL = (e, t) => (t ? ((0, sb.Y8)(e.endOf("month"), t) ? e : e.minus({ months: 1 })) : e)
    function sF(e) {
      return (0, i.jsx)("div", { className: "DayLabel-bMMqTR", children: e }, e)
    }
    var sU = s("vIcT"),
      sB = s("m4Ec"),
      sq = {
        StepperControl: "StepperControl-cwd9ph",
        stepperControl: "StepperControl-cwd9ph",
        StepperPrevious: "StepperPrevious-ESrSWC",
        stepperPrevious: "StepperPrevious-ESrSWC",
        StepperNext: "StepperNext-i4DPXE",
        stepperNext: "StepperNext-i4DPXE",
        RangeText: "RangeText-t9tWKJ",
        rangeText: "RangeText-t9tWKJ",
        RangeTextSeparator: "RangeTextSeparator-KpKXke",
        rangeTextSeparator: "RangeTextSeparator-KpKXke",
      }
    let sH = (e) => {
        let t,
          s,
          a,
          r,
          l,
          o = (0, n.c)(26),
          {
            value: c,
            min: u,
            max: d,
            disabled: f,
            variant: h,
            pill: p,
            disablePressable: g,
            size: m,
            block: _,
            triggerStepperUnit: b,
            triggerClassName: x,
            clearable: y,
            dropdownIconType: v,
            triggerShowIcon: w,
            onChangeRef: A,
          } = sT()
        o[0] !== d || o[1] !== u || o[2] !== b || o[3] !== c
          ? ((t = sz(c, b, { min: u, max: d })), (o[0] = d), (o[1] = u), (o[2] = b), (o[3] = c), (o[4] = t))
          : (t = o[4])
        let j = t
        o[5] !== A
          ? ((s = () => {
              A.current(null)
            }),
            (o[5] = A),
            (o[6] = s))
          : (s = o[6])
        let S = s,
          C = j && sq.StepperControl
        o[7] !== C || o[8] !== x ? ((a = (0, em.A)(C, x)), (o[7] = C), (o[8] = x), (o[9] = a)) : (a = o[9])
        let E = !!c,
          k = w && !j ? sU.default : void 0,
          N = j ? "none" : v,
          I = y && !j ? S : void 0
        return (
          o[10] !== j ? ((r = j ? (0, i.jsx)(sY, {}) : (0, i.jsx)(sG, {})), (o[10] = j), (o[11] = r)) : (r = o[11]),
          o[12] !== _ ||
          o[13] !== g ||
          o[14] !== f ||
          o[15] !== p ||
          o[16] !== e ||
          o[17] !== m ||
          o[18] !== a ||
          o[19] !== E ||
          o[20] !== k ||
          o[21] !== N ||
          o[22] !== I ||
          o[23] !== r ||
          o[24] !== h
            ? ((l = (0, i.jsx)(sB.Y, {
                className: a,
                selected: E,
                variant: h,
                pill: p,
                disablePressable: g,
                block: _,
                size: m,
                disabled: f,
                StartIcon: k,
                dropdownIconType: N,
                onClearClick: I,
                ...e,
                children: r,
              })),
              (o[12] = _),
              (o[13] = g),
              (o[14] = f),
              (o[15] = p),
              (o[16] = e),
              (o[17] = m),
              (o[18] = a),
              (o[19] = E),
              (o[20] = k),
              (o[21] = N),
              (o[22] = I),
              (o[23] = r),
              (o[24] = h),
              (o[25] = l))
            : (l = o[25]),
          l
        )
      },
      sY = () => {
        let e,
          t,
          s,
          a,
          r,
          l,
          o,
          c,
          u,
          d,
          f,
          h,
          p = (0, n.c)(34),
          { value: g, min: m, max: _, locale: b, disabled: x, onChangeRef: y } = sT()
        if (!g) return null
        let [v, w] = g
        p[0] !== m || p[1] !== v
          ? ((e = !m || (0, sb.Y8)(m, v.startOf("month"))), (p[0] = m), (p[1] = v), (p[2] = e))
          : (e = p[2])
        let A = e
        p[3] !== w || p[4] !== _
          ? ((t = !_ || (0, sb.Y8)(w.endOf("month"), _)), (p[3] = w), (p[4] = _), (p[5] = t))
          : (t = p[5])
        let j = t,
          S = x || !A
        ;(p[6] !== _ || p[7] !== m || p[8] !== y || p[9] !== v
          ? ((s = (e) => {
              ;(e.stopPropagation(), y.current((0, sb.N9)(v.minus({ months: 1 }), { min: m, max: _ })))
            }),
            (p[6] = _),
            (p[7] = m),
            (p[8] = y),
            (p[9] = v),
            (p[10] = s))
          : (s = p[10]),
          p[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, i.jsx)(sE.default, {})), (p[11] = a))
            : (a = p[11]),
          p[12] !== S || p[13] !== s
            ? ((r = (0, i.jsx)(sj.$, {
                className: sq.StepperPrevious,
                color: "secondary",
                variant: "ghost",
                disabled: S,
                size: "3xs",
                uniform: !0,
                pill: !0,
                onPointerDown: s,
                children: a,
              })),
              (p[12] = S),
              (p[13] = s),
              (p[14] = r))
            : (r = p[14]),
          p[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, em.A)(sq.TriggerText, "min-w-[120px] text-center")), (p[15] = l))
            : (l = p[15]),
          p[16] !== b || p[17] !== v ? ((o = (0, sS.Az)(v, b)), (p[16] = b), (p[17] = v), (p[18] = o)) : (o = p[18]),
          p[19] !== o
            ? ((c = (0, i.jsx)("span", { className: l, children: o })), (p[19] = o), (p[20] = c))
            : (c = p[20]))
        let C = x || !j
        return (
          p[21] !== _ || p[22] !== m || p[23] !== y || p[24] !== v
            ? ((u = (e) => {
                ;(e.stopPropagation(), y.current((0, sb.N9)(v.plus({ months: 1 }), { min: m, max: _ })))
              }),
              (p[21] = _),
              (p[22] = m),
              (p[23] = y),
              (p[24] = v),
              (p[25] = u))
            : (u = p[25]),
          p[26] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, i.jsx)(sk.default, {})), (p[26] = d))
            : (d = p[26]),
          p[27] !== u || p[28] !== C
            ? ((f = (0, i.jsx)(sj.$, {
                className: sq.StepperNext,
                color: "secondary",
                variant: "ghost",
                disabled: C,
                size: "3xs",
                uniform: !0,
                pill: !0,
                onPointerDown: u,
                children: d,
              })),
              (p[27] = u),
              (p[28] = C),
              (p[29] = f))
            : (f = p[29]),
          p[30] !== f || p[31] !== r || p[32] !== c
            ? ((h = (0, i.jsxs)("span", { className: "flex", children: [r, " ", c, f] })),
              (p[30] = f),
              (p[31] = r),
              (p[32] = c),
              (p[33] = h))
            : (h = p[33]),
          h
        )
      },
      sG = () => {
        let e,
          t,
          s,
          a,
          r,
          l,
          o,
          c,
          u = (0, n.c)(30),
          { placeholder: d, value: f, locale: h, triggerDateFormat: p, shortcuts: g } = sT()
        s: {
          let t
          if (!f || !g?.length) {
            e = void 0
            break s
          }
          if (u[0] !== g || u[1] !== f) {
            let e
            ;(u[3] !== f
              ? ((e = (e) => {
                  let [t, s] = e.getDateRange()
                  return (0, sb.ro)(t, f[0]) && (0, sb.ro)(s, f[1])
                }),
                (u[3] = f),
                (u[4] = e))
              : (e = u[4]),
              (t = g.find(e)),
              (u[0] = g),
              (u[1] = f),
              (u[2] = t))
          } else t = u[2]
          e = t
        }
        let m = e
        u[5] !== h || u[6] !== p || u[7] !== f
          ? ((t = f ? (0, sS.ne)(f[0], p, h) : void 0), (u[5] = h), (u[6] = p), (u[7] = f), (u[8] = t))
          : (t = u[8])
        let _ = t
        u[9] !== h || u[10] !== p || u[11] !== f
          ? ((s = f ? (0, sS.ne)(f[1], p, h) : void 0), (u[9] = h), (u[10] = p), (u[11] = f), (u[12] = s))
          : (s = u[12])
        let b = s
        ;(u[13] === Symbol.for("react.memo_cache_sentinel") ? ((a = /[Hhms]/), (u[13] = a)) : (a = u[13]),
          u[14] !== p ? ((r = a.test(p.replace(/'(?:[^']|'')*'/g, ""))), (u[14] = p), (u[15] = r)) : (r = u[15]))
        let x = r
        u[16] !== b || u[17] !== _ || u[18] !== x || u[19] !== f
          ? ((l = f && (0, sb.ro)(f[0], f[1]) && _ === b && (!x || f[0].toMillis() === f[1].toMillis())),
            (u[16] = b),
            (u[17] = _),
            (u[18] = x),
            (u[19] = f),
            (u[20] = l))
          : (l = u[20])
        let y = l
        return (
          u[21] !== m || u[22] !== y || u[23] !== b || u[24] !== _ || u[25] !== d || u[26] !== f
            ? ((o = m
                ? (0, i.jsx)("span", { className: "inline-block", children: m.label })
                : y
                  ? (0, i.jsx)("span", { className: "inline-block tabular-nums", children: _ })
                  : f
                    ? (0, i.jsxs)("span", {
                        className: "inline-block tabular-nums",
                        children: [_, (0, i.jsx)("span", { className: sq.RangeTextSeparator, children: "-" }), b],
                      })
                    : d),
              (u[21] = m),
              (u[22] = y),
              (u[23] = b),
              (u[24] = _),
              (u[25] = d),
              (u[26] = f),
              (u[27] = o))
            : (o = u[27]),
          u[28] !== o ? ((c = (0, i.jsx)(i.Fragment, { children: o })), (u[28] = o), (u[29] = c)) : (c = u[29]),
          c
        )
      },
      sz = (e, t, { min: s, max: i } = {}) => {
        if (!e || !t) return !1
        let [n, a] = e,
          [r, l] = (0, sb.N9)(n, { min: s, max: i })
        return (0, sb.ro)(r, n) && (0, sb.ro)(l, a)
      },
      sW = (e) => {
        let t,
          s,
          a,
          r,
          l,
          o,
          c,
          u,
          d,
          f,
          h,
          p,
          g,
          m,
          _ = (0, n.c)(64),
          {
            value: b,
            min: x,
            max: y,
            initialCalendarDate: v,
            locale: w,
            weekdayLabels: A,
            maxRangeDays: j,
            singleClickRangeSelection: S,
            open: C,
            onOpenChange: E,
            side: k,
            sideOffset: N,
            align: I,
            alignOffset: P,
            variant: M,
            size: T,
            clearable: O,
            disabled: R,
            dropdownIconType: D,
            placeholder: L,
            pill: F,
            disablePressable: U,
            block: B,
            triggerStepperUnit: q,
            triggerClassName: H,
            triggerShowIcon: Y,
            triggerDateFormat: G,
            popoverContentClassName: z,
            popoverFooter: W,
            valueType: $,
            onChange: V,
            shortcuts: K,
            id: Q,
            "aria-label": X,
            "aria-labelledby": Z,
            "aria-describedby": J,
            "aria-invalid": ee,
          } = e,
          et = void 0 !== S && S,
          es = void 0 === k ? "bottom" : k,
          ei = void 0 === N ? 8 : N,
          en = void 0 === I ? "center" : I,
          ea = void 0 === M ? "outline" : M,
          er = void 0 === T ? "md" : T,
          el = void 0 !== O && O,
          eo = void 0 !== R && R,
          ec = void 0 === L ? "Select date range..." : L,
          eu = void 0 === F ? sm.N.pill : F,
          ed = void 0 !== B && B,
          ef = void 0 === Y || Y,
          eh = void 0 === G ? "MM/dd/yy" : G
        _[0] !== x ? ((t = (0, sb.GL)(x) ?? void 0), (_[0] = x), (_[1] = t)) : (t = _[1])
        let ep = t
        _[2] !== y ? ((s = (0, sb.GL)(y) ?? void 0), (_[2] = y), (_[3] = s)) : (s = _[3])
        let eg = s
        _[4] !== v ? ((a = (0, sb.GL)(v) ?? void 0), (_[4] = v), (_[5] = a)) : (a = _[5])
        let em = a
        _[6] !== b ? ((r = (0, sb.$y)(b)), (_[6] = b), (_[7] = r)) : (r = _[7])
        let e_ = r
        if (ep && eg && !(0, sb.Y8)(ep, eg))
          throw Error("DateRangePicker error: `min` date must be before the `max` date")
        _[8] !== V || _[9] !== $
          ? ((l = (e, t) => {
              "date" === $
                ? V(
                    e ? [e[0].toJSDate(), e[1].toJSDate()] : null,
                    t
                      ? {
                          ...t,
                          getDateRange: () => {
                            let e = t?.getDateRange()
                            return [e[0].toJSDate(), e[1].toJSDate()]
                          },
                        }
                      : void 0,
                  )
                : V(e, t)
            }),
            (_[8] = V),
            (_[9] = $),
            (_[10] = l))
          : (l = _[10])
        let eb = (0, s_.Y)(l)
        if ("date" === $) {
          let e
          ;(_[11] !== K ? ((e = K?.map(s$)), (_[11] = K), (_[12] = e)) : (e = _[12]), (o = e))
        } else o = K
        let ex = o
        _[13] !== ed ||
        _[14] !== el ||
        _[15] !== U ||
        _[16] !== eo ||
        _[17] !== D ||
        _[18] !== w ||
        _[19] !== j ||
        _[20] !== em ||
        _[21] !== eg ||
        _[22] !== ep ||
        _[23] !== ex ||
        _[24] !== e_ ||
        _[25] !== eb ||
        _[26] !== eu ||
        _[27] !== ec ||
        _[28] !== et ||
        _[29] !== er ||
        _[30] !== H ||
        _[31] !== eh ||
        _[32] !== ef ||
        _[33] !== q ||
        _[34] !== ea ||
        _[35] !== A
          ? ((c = {
              value: e_,
              min: ep,
              max: eg,
              initialCalendarDate: em,
              locale: w,
              weekdayLabels: A,
              maxRangeDays: j,
              singleClickRangeSelection: et,
              variant: ea,
              size: er,
              dropdownIconType: D,
              clearable: el,
              disabled: eo,
              placeholder: ec,
              block: ed,
              pill: eu,
              disablePressable: U,
              shortcuts: ex,
              triggerStepperUnit: q,
              triggerClassName: H,
              triggerShowIcon: ef,
              triggerDateFormat: eh,
              onChangeRef: eb,
            }),
            (_[13] = ed),
            (_[14] = el),
            (_[15] = U),
            (_[16] = eo),
            (_[17] = D),
            (_[18] = w),
            (_[19] = j),
            (_[20] = em),
            (_[21] = eg),
            (_[22] = ep),
            (_[23] = ex),
            (_[24] = e_),
            (_[25] = eb),
            (_[26] = eu),
            (_[27] = ec),
            (_[28] = et),
            (_[29] = er),
            (_[30] = H),
            (_[31] = eh),
            (_[32] = ef),
            (_[33] = q),
            (_[34] = ea),
            (_[35] = A),
            (_[36] = c))
          : (c = _[36])
        let ey = c
        _[37] !== J || _[38] !== ee || _[39] !== X || _[40] !== Z || _[41] !== Q
          ? ((u = (0, i.jsx)(sx.A.Trigger, {
              children: (0, i.jsx)(sH, {
                id: Q,
                "aria-label": X,
                "aria-labelledby": Z,
                "aria-describedby": J,
                "aria-invalid": ee,
              }),
            })),
            (_[37] = J),
            (_[38] = ee),
            (_[39] = X),
            (_[40] = Z),
            (_[41] = Q),
            (_[42] = u))
          : (u = _[42])
        let ev = P ?? ("center" === en ? 0 : -5)
        return (
          _[43] !== ex ? ((d = (0, i.jsx)(sD, { shortcuts: ex })), (_[43] = ex), (_[44] = d)) : (d = _[44]),
          _[45] === Symbol.for("react.memo_cache_sentinel") ? ((f = (0, i.jsx)(sO, {})), (_[45] = f)) : (f = _[45]),
          _[46] !== d
            ? ((h = (0, i.jsxs)("div", { className: "flex", children: [d, f] })), (_[46] = d), (_[47] = h))
            : (h = _[47]),
          _[48] !== en || _[49] !== z || _[50] !== W || _[51] !== es || _[52] !== ei || _[53] !== ev || _[54] !== h
            ? ((p = (0, i.jsxs)(sx.A.Content, {
                minWidth: 230,
                side: es,
                sideOffset: ei,
                align: en,
                alignOffset: ev,
                className: z,
                children: [h, W],
              })),
              (_[48] = en),
              (_[49] = z),
              (_[50] = W),
              (_[51] = es),
              (_[52] = ei),
              (_[53] = ev),
              (_[54] = h),
              (_[55] = p))
            : (p = _[55]),
          _[56] !== E || _[57] !== C || _[58] !== u || _[59] !== p
            ? ((g = (0, i.jsxs)(sx.A, { open: C, onOpenChange: E, children: [u, p] })),
              (_[56] = E),
              (_[57] = C),
              (_[58] = u),
              (_[59] = p),
              (_[60] = g))
            : (g = _[60]),
          _[61] !== ey || _[62] !== g
            ? ((m = (0, i.jsx)(sM, { value: ey, children: g })), (_[61] = ey), (_[62] = g), (_[63] = m))
            : (m = _[63]),
          m
        )
      }
    function s$(e) {
      return {
        ...e,
        getDateRange: () => {
          let [t, s] = e.getDateRange()
          return [(0, sb.GL)(t), (0, sb.GL)(s)]
        },
      }
    }
    let sV = [7, 28]
    function sK(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f = (0, n.c)(49),
        { period: h, showSevenDays: p, forTopics: g, custom: m, onPeriodChange: _ } = e,
        b = void 0 === p || p,
        x = void 0 !== g && g,
        y = (0, ev.A)(),
        [v, w] = (0, ex.useState)(!1),
        [A, j] = (0, ex.useState)(sX)
      f[0] !== x || f[1] !== y
        ? ((t = x
            ? y.formatMessage({
                id: "businessProfiles.insights.topicReportingPeriod",
                defaultMessage: "Discovery topics reporting period",
              })
            : y.formatMessage({ id: "businessProfiles.insights.reportingPeriod", defaultMessage: "Reporting period" })),
          (f[0] = x),
          (f[1] = y),
          (f[2] = t))
        : (t = f[2])
      let S = t
      if (
        f[3] !== S ||
        f[4] !== m ||
        f[5] !== x ||
        f[6] !== y ||
        f[7] !== A ||
        f[8] !== _ ||
        f[9] !== v ||
        f[10] !== h ||
        f[11] !== b
      ) {
        c = Symbol.for("react.early_return_sentinel")
        s: {
          let e, t
          ;(f[18] !== b ? ((e = (e) => 28 === e || b), (f[18] = b), (f[19] = e)) : (e = f[19]),
            f[20] !== x || f[21] !== y
              ? ((t = (e) => ({
                  days: e,
                  name: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.insights.compactDays",
                    defaultMessage: "{days}D",
                    values: { days: e },
                  }),
                  ariaLabel: y.formatMessage(
                    x
                      ? {
                          id: "businessProfiles.insights.lastTopicDays",
                          defaultMessage: "Last {days} days of discovery topics",
                          description: "Select a period for discovery topics",
                        }
                      : {
                          id: "businessProfiles.insights.lastDays",
                          defaultMessage: "Last {days} days",
                          description:
                            "Date range selector for the latest 7 or 28 published UTC reporting days of business insights",
                        },
                    { days: e },
                  ),
                })),
                (f[20] = x),
                (f[21] = y),
                (f[22] = t))
              : (t = f[22]))
          let n = sV.filter(e).map(t)
          if (null != m) {
            let e,
              t,
              s,
              a,
              { range: r } = m,
              l = `${A}T23:59:59.999`
            f[23] !== l ? ((e = new Date(l)), (f[23] = l), (f[24] = e)) : (e = f[24])
            let o = e
            f[25] !== y
              ? ((t = y.formatMessage({ id: "businessProfiles.insights.customRange", defaultMessage: "Custom" })),
                (f[25] = y),
                (f[26] = t))
              : (t = f[26])
            let u = t
            ;(f[27] !== _ || f[28] !== h || f[29] !== r
              ? ((s = (e) => {
                  let { days: t, name: s, ariaLabel: n } = e,
                    a = null == r && h === t
                  return (0, i.jsx)(
                    eE.$,
                    {
                      color: a ? "segmentedInsetSelected" : "ghost",
                      size: "dialogAction",
                      radius: "full",
                      "aria-label": n,
                      "aria-pressed": a,
                      onClick: () => {
                        ;(w(!1), _(t))
                      },
                      children: s,
                    },
                    t,
                  )
                }),
                (f[27] = _),
                (f[28] = h),
                (f[29] = r),
                (f[30] = s))
              : (s = f[30]),
              f[31] !== m ||
              f[32] !== y.locale ||
              f[33] !== A ||
              f[34] !== o ||
              f[35] !== v ||
              f[36] !== u ||
              f[37] !== r
                ? ((a =
                    A >= sh.iI &&
                    (0, i.jsx)(sW, {
                      valueType: "date",
                      align: "end",
                      dropdownIconType: "none",
                      locale: y.locale,
                      initialCalendarDate: o,
                      min: new Date(`${sh.iI}T00:00:00`),
                      max: o,
                      maxRangeDays: 90,
                      open: v,
                      placeholder: u,
                      pill: !0,
                      size: "lg",
                      triggerShowIcon: !1,
                      value: r,
                      variant: null == r ? "ghost" : "outline",
                      onChange: (e) => {
                        null != e && (w(!1), m.onChange(e))
                      },
                      onOpenChange: (e) => {
                        ;(e && j((0, sh.i2)(1, new Date()).start_date), w(e))
                      },
                    })),
                  (f[31] = m),
                  (f[32] = y.locale),
                  (f[33] = A),
                  (f[34] = o),
                  (f[35] = v),
                  (f[36] = u),
                  (f[37] = r),
                  (f[38] = a))
                : (a = f[38]),
              (c = (0, i.jsx)(t7.C, {
                className: "ms-auto max-w-full",
                children: (0, i.jsxs)("div", {
                  role: "group",
                  "aria-label": S,
                  className:
                    "inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-full bg-surface-secondary p-0.5 whitespace-nowrap",
                  children: [n.map(s), a],
                }),
              })))
            break s
          }
          ;((s = eT.t), (a = "browse"), (r = "ms-auto shrink-0 whitespace-nowrap"), (l = S), (o = n.map(sQ)))
        }
        ;((f[3] = S),
          (f[4] = m),
          (f[5] = x),
          (f[6] = y),
          (f[7] = A),
          (f[8] = _),
          (f[9] = v),
          (f[10] = h),
          (f[11] = b),
          (f[12] = s),
          (f[13] = a),
          (f[14] = r),
          (f[15] = l),
          (f[16] = o),
          (f[17] = c))
      } else ((s = f[12]), (a = f[13]), (r = f[14]), (l = f[15]), (o = f[16]), (c = f[17]))
      if (c !== Symbol.for("react.early_return_sentinel")) return c
      let C = String(h)
      return (
        f[39] !== _ ? ((u = (e) => _("7" === e ? 7 : 28)), (f[39] = _), (f[40] = u)) : (u = f[40]),
        f[41] !== s || f[42] !== u || f[43] !== a || f[44] !== r || f[45] !== l || f[46] !== o || f[47] !== C
          ? ((d = (0, i.jsx)(s, { variant: a, className: r, ariaLabel: l, tabs: o, selectedKey: C, onSelect: u })),
            (f[41] = s),
            (f[42] = u),
            (f[43] = a),
            (f[44] = r),
            (f[45] = l),
            (f[46] = o),
            (f[47] = C),
            (f[48] = d))
          : (d = f[48]),
        d
      )
    }
    function sQ(e) {
      let { days: t, ...s } = e
      return { ...s, key: String(t) }
    }
    function sX() {
      return (0, sh.i2)(1, new Date()).start_date
    }
    ;({ ...ta.I })
    let sZ = (0, eP._)(
        () =>
          Promise.resolve()
            .then(() => s("JL7F"))
            .then((e) => e.BusinessInsightsMetrics),
        {
          fallback: (0, i.jsx)(st.Bz, { variant: "insights" }),
          errorFallback: ({ exposure: e }) =>
            (0, i.jsxs)("p", {
              role: "alert",
              className: "text-sm text-secondary",
              children: [
                (0, i.jsx)(ey.A, {
                  id: "businessProfiles.insights.loadModuleError",
                  defaultMessage: "Couldn\u2019t load insights. Reload the page to try again.",
                }),
                e && (0, i.jsx)(t4.K, { exposure: e, state: "error", period: e.period }),
              ],
            }),
        },
      ),
      sJ = (0, eP._)(
        () =>
          Promise.all([s.e(715480), s.e(760115)])
            .then(() => s("bvLi"))
            .then((e) => e.DiscoveryTopics),
        {
          fallback: (0, i.jsx)(ss.qW, {}),
          errorFallback: ({ onTopicsReady: e }) => (0, i.jsx)(t4.y, { onTopicsReady: e }),
        },
      ),
      s1 = (0, eP._)(
        () =>
          s
            .e(277868)
            .then(() => s("btHO"))
            .then((e) => e.BusinessProfileAgentInsights),
        { fallback: (0, i.jsx)(t8.B, {}) },
      )
    function s2(e) {
      var t, s
      let a,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m = (0, n.c)(72),
        { businessProfileId: _, manager: b, adminView: x, active: y } = e,
        v = void 0 === y || y,
        w = (0, e_.gh)(eD.u),
        A = (0, ev.A)(),
        j = (0, ex.useId)(),
        [S, C] = (0, eA.ok)(),
        E = (0, e_._U)(eL.JW, eq.iL),
        k = (0, e9.n)(_),
        N = (0, e_._U)(eL.JW, eq.lC),
        I = null != x || (E && k?.insights != null),
        P = I && "agent" === S.get("insight") ? "agent" : "brand",
        { accountId: M, userId: T } = (0, eS.As)(),
        O = x?.accountId ?? M,
        R = x?.userId ?? T,
        [D, L] = (0, ex.useState)(),
        [F, U] = (0, ex.useState)(0),
        [B, q] = (0, ex.useState)(),
        [H, Y] = (0, ex.useState)(null),
        G = (0, eh.jE)(),
        [z, W] = (0, ex.useState)("entity_shown"),
        $ = B ?? 7,
        V = v && "brand" === P
      m[0] !== O || m[1] !== x || m[2] !== _ || m[3] !== R
        ? ((a = (e) => (null == x ? ["business-profiles", O, _, e, R] : [...(0, eY.L)(x, _), e])),
          (m[0] = O),
          (m[1] = x),
          (m[2] = _),
          (m[3] = R),
          (m[4] = a))
        : (a = m[4])
      let K = a,
        Q = K("insights"),
        X = null == H ? null : (0, sh.kq)(H),
        Z = null == X ? null : (0, sh.zK)(X),
        J = null != X && (0, sh.IC)(X) >= sh.iI,
        ee = null == X ? { staleTime: 1 / 0, gcTime: 1 / 0 } : {},
        et = (0, t9.j)({ queryKey: [...Q, "requested-window"], queryFn: s9, staleTime: 1 / 0, gcTime: 1 / 0 }),
        es =
          null == O
            ? null
            : {
                additionalHeaders: { "ChatGPT-Account-ID": O, "x-openai-use-sheep": "1", [te.zBc]: O },
                parameters: { path: { business_profile_id: _ }, query: (0, eY.C0)(x) },
                expectedIdentity: null == R ? void 0 : { accountId: O, userId: R },
                expectedErrorStatuses: [401, 403, 404, 409, 503],
              },
        {
          data: ei,
          error: en,
          isError: ea,
          isFetching: er,
          refetch: el,
        } = (0, ep.I)(
          (0, se.W3)(w, null == x ? "insights_metrics" : null, {
            queryKey: null == X ? Q : [...Q, X.start_date, X.end_date],
            enabled: V && null != es,
            notifyOnChangeProps: V ? void 0 : [],
            queryFn: async (e) => {
              let { client: t } = e
              if (null == es) throw Error("Insights requires a selected account")
              let s = (e, t, s) =>
                eG.Request.safePost("/chat/frontend/v1/business-profiles/{business_profile_id}/insights", {
                  ...es,
                  requestBody: { ...e, compare_previous: void 0 === s || s, ...(t ? { latest_available: !0 } : {}) },
                })
              if (null != X) {
                let e = await s(X, !1, J)
                return (ie(e, _, X), e)
              }
              let i = await t.ensureQueryData(et),
                n = await s(i, !0)
              if ("local" === n.analytics_scope && n.end_date !== i.end_date) {
                let e = (0, sh.u0)(i, i.start_date)?.start_date,
                  t = (0, sh.u0)(i, n.end_date)
                if (null == e || null == t || t.end_date <= e)
                  throw Error("Insights returned a reporting window outside the requested periods")
                return (ie(n, _, t), n)
              }
              ie(n, _, i)
              let a = (0, sh.u0)(i, n.metadata.available_end_date_exclusive)
              if (null == a) return n
              let r = await s(a, !1)
              return (ie(r, _, a), r)
            },
            retry: !1,
            ...ta.I,
            ...ee,
          }),
        )
      m[5] !== en ? ((l = s8(en)), (m[5] = en), (m[6] = l)) : (l = m[6])
      let eo = l,
        {
          data: ec,
          error: eu,
          isSuccess: ed,
          isFetching: ef,
          refetch: eg,
        } = (0, ep.I)(
          (0, se.W3)(w, null == x ? "insights_topics" : null, {
            queryKey: [...K("discovery-topics"), ...(null == X ? [$] : [X.start_date, X.end_date])],
            enabled: V && null != es && !eo,
            notifyOnChangeProps: V ? void 0 : [],
            queryFn: async (e) => {
              let { client: t } = e
              if (null == es) throw Error("Discovery Topics requires an authorized reporting window")
              let s = X ?? (0, sh.i2)($, new Date((await t.ensureQueryData(et)).end_date)),
                i = await eG.Request.safePost(
                  "/chat/frontend/v1/business-profiles/{business_profile_id}/insights/discovery-topics",
                  {
                    ...es,
                    requestBody: {
                      ...s,
                      compare_previous: null == X || J,
                      ...(null == X ? { latest_available: !0 } : {}),
                    },
                  },
                )
              return (ie(i, _, s), i)
            },
            retry: !1,
            ...ta.I,
            ...ee,
          }),
        )
      if (!v) return null
      m[7] !== eo || m[8] !== eu ? ((o = eo || s8(eu)), (m[7] = eo), (m[8] = eu), (m[9] = o)) : (o = m[9])
      let em = o,
        eb = em || ea ? void 0 : ei,
        ew = null == eb ? void 0 : (0, sh.oZ)(eb, null != X),
        ej = ew
      if (null != X) {
        let e = G.getQueryData(Q)
        ej = null == e ? void 0 : (0, sh.oZ)(e)
      }
      let eC = (0, sh.gu)(ej, 28),
        ek = !1 === eC || !1 !== (0, sh.gu)(ej, 7),
        eN = ek ? $ : 28,
        eI = Z ?? eN,
        eP = null == X && 7 === eN,
        eM = null == X ? ew?.slice(-eN) : ew,
        eO = null == Z ? eC : (0, sh.gu)(eM, Z),
        eR =
          eP && null != eb && null != eM
            ? ((t = eb),
              (s = eM),
              "non_local" !== t.analytics_scope
                ? t.summary
                : t.summary.map((e) => {
                    let t = sh.EH.find((t) => t === e.metric)
                    if (null == t) return e
                    let i = s.filter((e) => null != e.values[t]),
                      n = "unavailable"
                    i.length > 0
                      ? (n =
                          7 === s.length && 7 === i.length && s.every((e) => e.statuses?.[t] === "complete")
                            ? "complete"
                            : "observed")
                      : "unsupported" === e.status && (n = "unsupported")
                    let a = "unavailable" === n ? "coverage_unavailable" : null
                    return {
                      ...e,
                      event_count: i.length > 0 ? i.reduce((e, s) => e + (s.values[t] ?? 0), 0) : null,
                      status: n,
                      covered_days: i.length,
                      total_days: 7,
                      previous_event_count: null,
                      previous_status: "unavailable",
                      previous_covered_days: 0,
                      percent_change: null,
                      unavailable_reason: "unsupported" === n ? e.unavailable_reason : a,
                    }
                  }))
            : eb?.summary,
        eF = "loading"
      em
        ? (eF = "forbidden")
        : ea
          ? (eF = ez.FetchError.hasStatus(en, 409) ? "unsupported" : "error")
          : null != eM &&
            (eF =
              !1 === eO
                ? "insufficient"
                : eM.some(s7)
                  ? eb?.analytics_scope === "non_local"
                    ? eR?.some(s3)
                      ? "partial"
                      : "ready"
                    : eM.some(s6)
                      ? "partial"
                      : "ready"
                  : "unavailable")
      let eU = !em && "loading" !== eF && !ef,
        eB = eU && null != eu,
        eH = eU && ed,
        eW = !er && (em || eB || (eH && null != D))
      m[10] !== ec || m[11] !== eH || m[12] !== eF || m[13] !== D
        ? ((c =
            eH && D && "insufficient" !== eF
              ? (function (e) {
                  let t = (0, sp.C)(e),
                    s = (0, sp.b)(e, t)
                  if (t && s?.length) return { ...t, count: s.filter((e) => null != e.id).length }
                })(ec)
              : void 0),
          (m[10] = ec),
          (m[11] = eH),
          (m[12] = eF),
          (m[13] = D),
          (m[14] = c))
        : (c = m[14])
      let e$ = c,
        eV = "brand" === P && !em && (null != X || ("loading" !== eF && (!ef || ed || null != B)))
      m[15] !== I ||
      m[16] !== H ||
      m[17] !== A ||
      m[18] !== j ||
      m[19] !== eN ||
      m[20] !== $ ||
      m[21] !== P ||
      m[22] !== C ||
      m[23] !== eV ||
      m[24] !== ek ||
      m[25] !== ed
        ? ((u =
            (I || eV) &&
            (0, i.jsxs)("div", {
              className:
                "flex flex-col items-start gap-3 @lg/insights:flex-row @lg/insights:flex-wrap @lg/insights:items-center @lg/insights:justify-between",
              children: [
                I &&
                  (0, i.jsx)(eT.t, {
                    variant: "sectionFilter",
                    ariaLabel: A.formatMessage(t5.D.insightsViewLabel),
                    selectedKey: P,
                    tabs: [
                      {
                        key: "brand",
                        name: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.insights.businessView",
                          defaultMessage: "Brand insights",
                        }),
                        panelId: `${j}-brand`,
                      },
                      {
                        key: "agent",
                        name: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.insights.agentView",
                          defaultMessage: "Agent insights",
                        }),
                        panelId: `${j}-agent`,
                      },
                    ],
                    onSelect: (e) => {
                      C(
                        (t) => {
                          let s = new URLSearchParams(t)
                          return ("agent" === e ? s.set("insight", "agent") : s.delete("insight"), s)
                        },
                        { preventScrollReset: !0 },
                      )
                    },
                  }),
                "agent" === P && (0, i.jsx)(sK, { period: $, onPeriodChange: q }),
                eV &&
                  (0, i.jsx)(ex.Suspense, {
                    fallback: null,
                    children: (0, i.jsx)(s5, {
                      waitForTopics: ed,
                      period: eN,
                      showSevenDays: ek,
                      custom: { range: H, onChange: Y },
                      onPeriodChange: (e) => {
                        ;(Y(null), q(e))
                      },
                    }),
                  }),
              ],
            })),
          (m[15] = I),
          (m[16] = H),
          (m[17] = A),
          (m[18] = j),
          (m[19] = eN),
          (m[20] = $),
          (m[21] = P),
          (m[22] = C),
          (m[23] = eV),
          (m[24] = ek),
          (m[25] = ed),
          (m[26] = u))
        : (u = m[26])
      let eK = r.uv,
        eQ = `${j}-brand`,
        eX = I ? "tabpanel" : void 0,
        eZ = I ? 0 : void 0,
        eJ = I ? `${j}-brand-tab` : void 0,
        e1 = "brand" !== P,
        e2 =
          "brand" === P &&
          (0, i.jsxs)(i.Fragment, {
            children: [
              null != eb && (0, i.jsx)(sg, { response: eb }),
              (0, i.jsx)(sZ, {
                exposure: eW && null == X ? { refreshKey: F, topicPeriod: $, topics: e$, period: eN } : void 0,
                isEcommerce: b?.profile.business_profile_id === _ && "ecommerce" === (0, t6.a)(b.profile),
                points: eM,
                scope: eb?.analytics_scope,
                summary: eR,
                websiteAccessStatus:
                  !em &&
                  null != O &&
                  b?.profile.business_profile_id === _ &&
                  (null != x || ("owner" === b.profile.relationship && b.profile.can_manage))
                    ? (0, i.jsx)(sr, { manager: b, adminView: x })
                    : null,
                changes: null != eb && null != ew ? (0, sh.UT)(eb, ew, eP) : void 0,
                period: eI,
                customRange: null != X,
                state: eF,
                selectedMetric: z,
                onMetricChange: W,
                onRetry: () => {
                  ;(null == X && U(s4), el())
                },
              }),
            ],
          })
      return (
        m[27] !== em ||
        m[28] !== O ||
        m[29] !== x ||
        m[30] !== E ||
        m[31] !== _ ||
        m[32] !== b ||
        m[33] !== N ||
        m[34] !== k ||
        m[35] !== V ||
        m[36] !== R
          ? ((d = !1),
            (m[27] = em),
            (m[28] = O),
            (m[29] = x),
            (m[30] = E),
            (m[31] = _),
            (m[32] = b),
            (m[33] = N),
            (m[34] = k),
            (m[35] = V),
            (m[36] = R),
            (m[37] = d))
          : (d = m[37]),
        m[38] !== em ||
        m[39] !== X ||
        m[40] !== ec ||
        m[41] !== j ||
        m[42] !== eg ||
        m[43] !== $ ||
        m[44] !== P ||
        m[45] !== eV ||
        m[46] !== ek ||
        m[47] !== eH ||
        m[48] !== eB ||
        m[49] !== eF ||
        m[50] !== ef
          ? ((f =
              "brand" === P &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  !em && ("loading" === eF || ef) && (0, i.jsx)(ss.qW, {}),
                  eB &&
                    (0, i.jsxs)("section", {
                      "aria-labelledby": `${j}-topics-error`,
                      className: "mt-6 flex flex-col gap-3 rounded-[30px] border border-border p-6",
                      children: [
                        (0, i.jsx)("h3", {
                          id: `${j}-topics-error`,
                          className: "text-xl font-medium",
                          children: (0, i.jsx)(ey.A, {
                            id: "businessProfiles.insights.discoveryTopics.title",
                            defaultMessage: "Top 5 discovery topics",
                          }),
                        }),
                        (0, i.jsx)("p", {
                          role: "alert",
                          className: "text-sm text-secondary",
                          children: (0, i.jsx)(ey.A, {
                            id: "businessProfiles.insights.discoveryTopics.loadError",
                            defaultMessage: "Couldn\u2019t load discovery topics",
                          }),
                        }),
                        (0, i.jsx)(eE.$, {
                          type: "button",
                          color: "outlineGhost",
                          className: "self-start",
                          size: "dialogAction",
                          onClick: () => {
                            ;(null == X && U(s0), eg())
                          },
                          children: (0, i.jsx)(ey.A, {
                            id: "businessProfiles.insights.retry",
                            defaultMessage: "Try again",
                          }),
                        }),
                      ],
                    }),
                  eH &&
                    (0, i.jsx)(sJ, {
                      onTopicsReady: L,
                      report: ec,
                      insufficient: "insufficient" === eF,
                      showUnavailable: null != X,
                      periodPicker:
                        null != X || (ek && eV)
                          ? void 0
                          : (0, i.jsx)(ex.Suspense, {
                              fallback: null,
                              children: (0, i.jsx)(s5, {
                                waitForTopics: !0,
                                forTopics: !0,
                                period: $,
                                onPeriodChange: q,
                              }),
                            }),
                    }),
                ],
              })),
            (m[38] = em),
            (m[39] = X),
            (m[40] = ec),
            (m[41] = j),
            (m[42] = eg),
            (m[43] = $),
            (m[44] = P),
            (m[45] = eV),
            (m[46] = ek),
            (m[47] = eH),
            (m[48] = eB),
            (m[49] = eF),
            (m[50] = ef),
            (m[51] = f))
          : (f = m[51]),
        m[52] !== eK ||
        m[53] !== eQ ||
        m[54] !== eX ||
        m[55] !== eZ ||
        m[56] !== eJ ||
        m[57] !== e1 ||
        m[58] !== e2 ||
        m[59] !== d ||
        m[60] !== f
          ? ((h = (0, i.jsxs)(eK, {
              id: eQ,
              className: "@container/performance",
              role: eX,
              tabIndex: eZ,
              "aria-labelledby": eJ,
              hidden: e1,
              children: [e2, d, f],
            })),
            (m[52] = eK),
            (m[53] = eQ),
            (m[54] = eX),
            (m[55] = eZ),
            (m[56] = eJ),
            (m[57] = e1),
            (m[58] = e2),
            (m[59] = d),
            (m[60] = f),
            (m[61] = h))
          : (h = m[61]),
        m[62] !== x || m[63] !== _ || m[64] !== j || m[65] !== $ || m[66] !== P
          ? ((p =
              "agent" === P &&
              (0, i.jsx)(r.uv, {
                id: `${j}-agent`,
                role: "tabpanel",
                tabIndex: 0,
                "aria-labelledby": `${j}-agent-tab`,
                children: (0, i.jsx)(t7.C, {
                  className: "min-w-0",
                  children: (0, i.jsx)(s1, { period: $, businessProfileId: _, adminView: x }),
                }),
              })),
            (m[62] = x),
            (m[63] = _),
            (m[64] = j),
            (m[65] = $),
            (m[66] = P),
            (m[67] = p))
          : (p = m[67]),
        m[68] !== u || m[69] !== h || m[70] !== p
          ? ((g = (0, i.jsxs)("div", {
              className: "@container/insights flex min-w-0 flex-col gap-6 pb-8",
              children: [u, h, p],
            })),
            (m[68] = u),
            (m[69] = h),
            (m[70] = p),
            (m[71] = g))
          : (g = m[71]),
        g
      )
    }
    function s0(e) {
      return e + 1
    }
    function s6(e) {
      return sh.Mn.some((t) => null == e.values[t])
    }
    function s3(e) {
      return "observed" === e.status || "unavailable" === e.status
    }
    function s7(e) {
      return sh.Mn.some((t) => null != e.values[t])
    }
    function s4(e) {
      return e + 1
    }
    function s5(e) {
      let t,
        s,
        a,
        r = (0, n.c)(5)
      return (
        r[0] !== e ? (({ waitForTopics: s, ...t } = e), (r[0] = e), (r[1] = t), (r[2] = s)) : ((t = r[1]), (s = r[2])),
        (0, ex.use)(sZ.prefetch()),
        s && (0, ex.use)(sJ.prefetch()),
        r[3] !== t ? ((a = (0, i.jsx)(sK, { ...t })), (r[3] = t), (r[4] = a)) : (a = r[4]),
        a
      )
    }
    function s8(e) {
      return ez.FetchError.hasStatus(e, 401, 403, 404)
    }
    function s9() {
      return (0, sh.i2)(28, new Date())
    }
    function ie(e, t, s) {
      if (e.business_profile_id !== t || e.start_date !== s.start_date || e.end_date !== s.end_date)
        throw Error("Insights response does not match the requested business and dates")
    }
    var it = s("wv9C"),
      is = s("GgTS"),
      ii = s("ZEx5"),
      ia = s("l4He"),
      ir = s("JL7F"),
      il = s("ul3u"),
      io = s("HS6h"),
      ic = s("aIId"),
      iu = s("MrQ5"),
      id = s("xs0e"),
      ih = s("DcH0"),
      ip = s.p + "assets/shopify-logo.bd63d1ee22.png",
      ig = s("erDK"),
      im = s("e5OY"),
      i_ = s("XEoY"),
      ib = s("oXx6"),
      ix = s("tzGG"),
      iy = s("kjzf"),
      iv = s("aQvR"),
      iw = s("XcNx"),
      iA = s("I2Eu"),
      ij = s("VUft")
    let iS = (0, eP._)(() =>
        Promise.resolve()
          .then(() => s("oIjr"))
          .then((e) => e.BusinessProfileVerificationEntry),
      ),
      iC = "https://admin.shopify.com/apps/agentic"
    function iE(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u = (0, n.c)(28),
        { accountId: d, profileId: f, manager: h, shopifySetup: p, children: g } = e,
        m = (0, eS.As)(),
        _ = (0, e_._U)(eL.JW, eq.uu),
        b = (0, e_._U)(eL.JW, eq.eA)
      u[0] !== d || u[1] !== m.userId || u[2] !== f
        ? ((t = JSON.stringify([d, m.userId, f])), (u[0] = d), (u[1] = m.userId), (u[2] = f), (u[3] = t))
        : (t = u[3])
      let x = t,
        y =
          _ &&
          !m.isLoading &&
          ("chatgpt" === m.authMethod || "chatgptAuthTokens" === m.authMethod) &&
          m.accountId === d &&
          null != m.userId
      u[4] !== x ? ((s = { key: x, ready: !1 }), (u[4] = x), (u[5] = s)) : (s = u[5])
      let v = (0, ex.useRef)(s)
      if (
        (u[6] !== x || u[7] !== y
          ? ((a = () => (
              (v.current = { key: x, ready: y }),
              () => {
                v.current = { key: x, ready: !1 }
              }
            )),
            (r = [x, y]),
            (u[6] = x),
            (u[7] = y),
            (u[8] = a),
            (u[9] = r))
          : ((a = u[8]), (r = u[9])),
        (0, ex.useLayoutEffect)(a, r),
        !y || null == m.userId)
      ) {
        let e, t
        return (
          u[10] !== g ? ((e = g(null, "settled", null)), (u[10] = g), (u[11] = e)) : (e = u[11]),
          u[12] !== e ? ((t = (0, i.jsx)(i.Fragment, { children: e })), (u[12] = e), (u[13] = t)) : (t = u[13]),
          t
        )
      }
      ;(u[14] !== x ? ((l = () => v.current.ready && v.current.key === x), (u[14] = x), (u[15] = l)) : (l = u[15]),
        u[16] !== d || u[17] !== m.userId || u[18] !== b || u[19] !== f || u[20] !== l
          ? ((o = { accountId: d, creationEnabled: b, profileId: f, userId: m.userId, isCurrent: l }),
            (u[16] = d),
            (u[17] = m.userId),
            (u[18] = b),
            (u[19] = f),
            (u[20] = l),
            (u[21] = o))
          : (o = u[21]))
      let w = o
      return (
        u[22] !== g || u[23] !== x || u[24] !== h || u[25] !== w || u[26] !== p
          ? ((c = (0, i.jsx)(iT, { scope: w, manager: h, shopifySetup: p, children: g }, x)),
            (u[22] = g),
            (u[23] = x),
            (u[24] = h),
            (u[25] = w),
            (u[26] = p),
            (u[27] = c))
          : (c = u[27]),
        c
      )
    }
    function ik(e) {
      var t, s
      let a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v = (0, n.c)(55),
        { connection: w, feed: A, summary: j, loadingSummary: S, showStatusColumn: C } = e,
        E = void 0 !== S && S,
        k = (0, ev.A)()
      v[0] !== w || v[1] !== k || v[2] !== j?.product_count
        ? ((t = w),
          (s = j?.product_count),
          (a = t.error
            ? "needs-attention"
            : t.busy
              ? "checking"
              : "connected" === t.phase || "ready" === t.phase
                ? (s ?? 0) > 0
                  ? "ready"
                  : "connected"
                : t.phase),
          (r = "text-tertiary"),
          "ready" === a
            ? (r = "text-success")
            : ("needs-attention" === a || "verification-required" === a) && (r = "text-warning"),
          (l = k.formatMessage(
            {
              id: "businessProfiles.feeds.shopify.rowStatus",
              defaultMessage:
                "{phase, select, available {Not connected} verification_required {Verification required} checking {Checking\u2026} connected {Connected} connecting {Syncing} ready {Ready} needs_attention {Needs attention} disconnected {Disconnected} other {Status unavailable}}",
            },
            { phase: a.replaceAll("-", "_") },
          )),
          (v[0] = w),
          (v[1] = k),
          (v[2] = j?.product_count),
          (v[3] = a),
          (v[4] = r),
          (v[5] = l))
        : ((a = v[3]), (r = v[4]), (l = v[5]))
      let N = l
      v[6] !== A?.display_name || v[7] !== k
        ? ((o =
            A?.display_name ??
            k.formatMessage({ id: "businessProfiles.feeds.shopify.title", defaultMessage: "Shopify products" })),
          (v[6] = A?.display_name),
          (v[7] = k),
          (v[8] = o))
        : (o = v[8])
      let I = o,
        P = null
      if (w.error) {
        let e
        ;(v[9] !== w.outcomeUnknown
          ? ((e = w.outcomeUnknown
              ? (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.error.outcomeUnknown",
                  defaultMessage:
                    "We couldn\u2019t confirm your Shopify connection. Refresh this page to check its status before trying again",
                })
              : (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.error.statusDescription",
                  defaultMessage: "Couldn\u2019t update your Shopify connection",
                })),
            (v[9] = w.outcomeUnknown),
            (v[10] = e))
          : (e = v[10]),
          (P = e))
      }
      let M = w.busy || E
      return (
        v[11] !== I
          ? ((c = (0, i.jsx)("span", { className: "min-w-0 truncate text-default", children: I })),
            (v[11] = I),
            (v[12] = c))
          : (c = v[12]),
        v[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, i.jsx)("img", {
              src: ip,
              alt: "",
              width: 20,
              height: 20,
              className: "size-5 shrink-0 object-contain",
            })),
            (v[13] = u))
          : (u = v[13]),
        v[14] !== c
          ? ((d = (0, i.jsxs)("div", { className: "flex min-w-0 items-center gap-1.5", children: [c, u] })),
            (v[14] = c),
            (v[15] = d))
          : (d = v[15]),
        v[16] !== w.error || v[17] !== P || v[18] !== C
          ? ((f = !C && w.error ? (0, i.jsx)("p", { role: "alert", className: "text-danger", children: P }) : null),
            (v[16] = w.error),
            (v[17] = P),
            (v[18] = C),
            (v[19] = f))
          : (f = v[19]),
        v[20] !== w.error || v[21] !== C || v[22] !== N
          ? ((h = C || w.error ? null : (0, i.jsx)("p", { role: "status", className: "text-secondary", children: N })),
            (v[20] = w.error),
            (v[21] = C),
            (v[22] = N),
            (v[23] = h))
          : (h = v[23]),
        v[24] !== d || v[25] !== f || v[26] !== h
          ? ((p = (0, i.jsx)("td", {
              className: "py-2.5 ps-4 pe-3",
              children: (0, i.jsxs)("div", { className: "flex flex-col gap-2", children: [d, f, h] }),
            })),
            (v[24] = d),
            (v[25] = f),
            (v[26] = h),
            (v[27] = p))
          : (p = v[27]),
        v[28] !== E || v[29] !== j
          ? ((g = (0, i.jsx)(iI, { summary: j, loadingSummary: E })), (v[28] = E), (v[29] = j), (v[30] = g))
          : (g = v[30]),
        v[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, i.jsx)("td", {
              className: "px-3 py-2.5 text-secondary",
              children: (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.shopify.method", defaultMessage: "Shopify" }),
            })),
            (v[31] = m))
          : (m = v[31]),
        v[32] !== w.reason ||
        v[33] !== w.verificationDescription ||
        v[34] !== P ||
        v[35] !== a ||
        v[36] !== C ||
        v[37] !== r ||
        v[38] !== N
          ? ((_ = C
              ? (0, i.jsx)("td", {
                  className: "px-3 py-2.5 text-secondary",
                  "aria-label": N,
                  children: (0, i.jsx)(tE.m, {
                    interactive: !0,
                    preventDismissOnFastClick: !0,
                    content: (0, i.jsxs)("div", {
                      className: "flex flex-col gap-2",
                      children: [
                        (0, i.jsx)("p", {
                          children:
                            "verification-required" === a && null != w.verificationDescription
                              ? w.verificationDescription
                              : (0, i.jsx)(iM, { phase: a }),
                        }),
                        (0, i.jsx)(iP, { reason: w.reason }),
                        null != P ? (0, i.jsx)("p", { children: P }) : null,
                      ],
                    }),
                    children: (0, i.jsxs)("button", {
                      type: "button",
                      "aria-label": N,
                      className: "flex cursor-interaction items-center gap-1.5 text-start hover:underline",
                      children: [
                        (0, i.jsx)("span", {
                          "aria-hidden": !0,
                          className: (0, em.A)("size-1.5 shrink-0 rounded-full bg-current", r),
                        }),
                        (0, i.jsx)("span", { role: "status", children: N }),
                      ],
                    }),
                  }),
                })
              : null),
            (v[32] = w.reason),
            (v[33] = w.verificationDescription),
            (v[34] = P),
            (v[35] = a),
            (v[36] = C),
            (v[37] = r),
            (v[38] = N),
            (v[39] = _))
          : (_ = v[39]),
        v[40] !== w.busy ||
        v[41] !== w.connectAction ||
        v[42] !== w.disconnectAction ||
        v[43] !== w.readOnly ||
        v[44] !== k ||
        v[45] !== I
          ? ((b =
              !0 === w.readOnly
                ? null
                : (0, i.jsxs)(iu.Ab, {
                    align: "end",
                    triggerButton: (0, i.jsx)(sn.d, {
                      color: "outlineGhost",
                      size: "compact",
                      uniform: !0,
                      disabled: w.busy,
                      loading: w.busy,
                      "aria-label": k.formatMessage(
                        {
                          id: "businessProfiles.feeds.shopify.menu.label",
                          defaultMessage: "Shopify feed actions for {feed}",
                        },
                        { feed: I },
                      ),
                      children: (0, i.jsx)(eI.e4G, {}),
                    }),
                    children: [
                      w.connectAction,
                      (0, i.jsx)(iu.ms.Item, {
                        href: iC,
                        rightIcon: (0, i.jsx)(iv.g, { href: iC }),
                        onClick: iN,
                        children: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.feeds.shopify.menu.openAdmin",
                          defaultMessage: "Open Shopify admin",
                        }),
                      }),
                      null != w.disconnectAction
                        ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(iu.ms.Separator, {}), w.disconnectAction] })
                        : null,
                    ],
                  })),
            (v[40] = w.busy),
            (v[41] = w.connectAction),
            (v[42] = w.disconnectAction),
            (v[43] = w.readOnly),
            (v[44] = k),
            (v[45] = I),
            (v[46] = b))
          : (b = v[46]),
        v[47] !== b
          ? ((x = (0, i.jsx)("td", { className: "px-3 py-2.5", children: b })), (v[47] = b), (v[48] = x))
          : (x = v[48]),
        v[49] !== p || v[50] !== g || v[51] !== _ || v[52] !== x || v[53] !== M
          ? ((y = (0, i.jsxs)("tr", {
              className: "h-16 border-t border-subtle",
              "aria-busy": M,
              children: [p, g, m, _, x],
            })),
            (v[49] = p),
            (v[50] = g),
            (v[51] = _),
            (v[52] = x),
            (v[53] = M),
            (v[54] = y))
          : (y = v[54]),
        y
      )
    }
    function iN(e) {
      return (0, tt.PQ)({ event: e, href: iC, disposition: "new-tab", initiator: "open_in_browser_bridge" })
    }
    function iI(e) {
      let t,
        s,
        a,
        r,
        l,
        o = (0, n.c)(12),
        { summary: c, loadingSummary: u } = e,
        d = c?.latest_run_timestamp_ms
      o[0] !== d ? ((t = null == d ? null : new Date(d).toISOString()), (o[0] = d), (o[1] = t)) : (t = o[1])
      let f = t,
        h = c?.product_count
      o[2] !== u
        ? ((s = u
            ? (0, i.jsx)(ih._, { variant: "prominent", animate: !1, className: "h-3.5 w-16 max-w-full rounded-md" })
            : (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.noValue", defaultMessage: "\u2014" })),
          (o[2] = u),
          (o[3] = s))
        : (s = o[3])
      let p = s
      return (
        o[4] !== p || o[5] !== f
          ? ((a =
              null == f
                ? p
                : (0, i.jsx)("time", {
                    dateTime: f,
                    children: (0, i.jsx)(id.A, { dateString: f, format: "relative" }),
                  })),
            (o[4] = p),
            (o[5] = f),
            (o[6] = a))
          : (a = o[6]),
        o[7] !== h
          ? ((r =
              null != h
                ? (0, i.jsx)("span", {
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.feeds.shopify.publishedOfferCount",
                      defaultMessage: "{count, plural, one {# offer} other {# offers}}",
                      values: { count: h },
                    }),
                  })
                : null),
            (o[7] = h),
            (o[8] = r))
          : (r = o[8]),
        o[9] !== a || o[10] !== r
          ? ((l = (0, i.jsx)("td", {
              className: "px-3 py-2.5 text-secondary",
              children: (0, i.jsxs)("div", { className: "flex flex-col gap-2", children: [a, r] }),
            })),
            (o[9] = a),
            (o[10] = r),
            (o[11] = l))
          : (l = o[11]),
        l
      )
    }
    function iP(e) {
      let t = (0, n.c)(3),
        { reason: s } = e
      switch (s) {
        case "verification_unavailable": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)("p", {
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.shopify.verificationUnavailableRefresh",
                    defaultMessage:
                      "We couldn\u2019t check your business verification. Refresh this page to check again",
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "installation_unavailable": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)("p", {
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.shopify.installationUnavailableAdmin",
                    defaultMessage:
                      "Your Shopify store connection is unavailable. Check your connection in Shopify admin",
                  }),
                })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "source_changed": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)("p", {
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.shopify.sourceChangedAdmin",
                    defaultMessage: "Your Shopify store connection has changed. Check your connection in Shopify admin",
                  }),
                })),
                (t[2] = e))
              : (e = t[2]),
            e
          )
        }
        case "not_connected":
        case "ready":
        case "sync_pending":
        case "verification_required":
        case null:
        case void 0:
          return null
      }
    }
    function iM(e) {
      let t = (0, n.c)(9),
        { phase: s } = e
      switch (s) {
        case "verification-required": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.verification.description",
                  defaultMessage: "Shopify is linked. Verify your business before using its products in ChatGPT.",
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "checking": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.checking.description",
                  defaultMessage: "Checking your Shopify connection",
                })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "connected": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.connected.syncUnavailable",
                  defaultMessage: "Shopify is connected. Sync status is unavailable",
                })),
                (t[2] = e))
              : (e = t[2]),
            e
          )
        }
        case "connecting": {
          let e
          return (
            t[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.connecting.description",
                  defaultMessage: "Your Shopify products are syncing",
                })),
                (t[3] = e))
              : (e = t[3]),
            e
          )
        }
        case "ready": {
          let e
          return (
            t[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.ready.description",
                  defaultMessage: "Your Shopify products are ready to use in ChatGPT",
                })),
                (t[4] = e))
              : (e = t[4]),
            e
          )
        }
        case "status-unavailable": {
          let e
          return (
            t[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.statusUnavailable.description",
                  defaultMessage: "We couldn\u2019t check your Shopify connection status",
                })),
                (t[5] = e))
              : (e = t[5]),
            e
          )
        }
        case "needs-attention": {
          let e
          return (
            t[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.attention.statusDescription",
                  defaultMessage: "Your Shopify connection needs attention",
                })),
                (t[6] = e))
              : (e = t[6]),
            e
          )
        }
        case "disconnected": {
          let e
          return (
            t[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.disconnected.description",
                  defaultMessage: "Shopify is disconnected from this business",
                })),
                (t[7] = e))
              : (e = t[7]),
            e
          )
        }
        case "available": {
          let e
          return (
            t[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.shopify.available.description",
                  defaultMessage: "Connect Shopify to bring your products to ChatGPT",
                })),
                (t[8] = e))
              : (e = t[8]),
            e
          )
        }
      }
    }
    function iT(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w,
        A,
        j,
        S,
        C,
        E,
        k,
        N,
        I = (0, n.c)(104),
        { scope: P, manager: M, shopifySetup: T, children: O } = e,
        R = (0, eh.jE)()
      I[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Set()), (I[0] = t)) : (t = I[0])
      let D = (0, ex.useRef)(t),
        L = (0, ex.useRef)(null),
        F = (0, ex.useRef)(null),
        [U, B] = (0, ex.useState)(null)
      ;(I[1] !== U
        ? ((s = () => {
            null != U && (F.current = null)
          }),
          (a = [U]),
          (I[1] = U),
          (I[2] = s),
          (I[3] = a))
        : ((s = I[2]), (a = I[3])),
        (0, ex.useEffect)(s, a),
        I[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = () => {
              let e = D.current
              return () => {
                for (let t of e) t.abort()
                e.clear()
              }
            }),
            (l = []),
            (I[4] = r),
            (I[5] = l))
          : ((r = I[4]), (l = I[5])),
        (0, ex.useEffect)(r, l),
        I[6] !== T ? ((o = { shopifySetup: T }), (I[6] = T), (I[7] = o)) : (o = I[7]))
      let {
          data: q,
          dataUpdatedAt: H,
          error: Y,
          errorUpdatedAt: G,
          isFetching: z,
          isPending: W,
          isFetchedAfterMount: $,
          refetch: V,
        } = iD(P, o),
        K = T?.expiresAt
      I[8] !== T ? ((c = () => T?.onSettled()), (I[8] = T), (I[9] = c)) : (c = I[9])
      let Q = (0, ex.useEffectEvent)(c),
        X = (0, ex.useRef)(K)
      ;(I[10] !== V || I[11] !== K
        ? ((u = () => {
            let e = null != K && X.current !== K
            ;((X.current = K), e && V({ cancelRefetch: !1 }))
          }),
          (d = [V, K]),
          (I[10] = V),
          (I[11] = K),
          (I[12] = u),
          (I[13] = d))
        : ((u = I[12]), (d = I[13])),
        (0, ex.useEffect)(u, d),
        I[14] !== Q ||
        I[15] !== q ||
        I[16] !== H ||
        I[17] !== Y ||
        I[18] !== G ||
        I[19] !== $ ||
        I[20] !== z ||
        I[21] !== K
          ? ((f = () => {
              if (null == K || z || !$) return
              let e = K - 24e4
              ;(((0, i_.a)(Y) && G >= e) || (null == Y && null != q && H >= e && !iR(q, Y))) && Q()
            }),
            (I[14] = Q),
            (I[15] = q),
            (I[16] = H),
            (I[17] = Y),
            (I[18] = G),
            (I[19] = $),
            (I[20] = z),
            (I[21] = K),
            (I[22] = f))
          : (f = I[22]),
        I[23] !== q || I[24] !== H || I[25] !== Y || I[26] !== G || I[27] !== $ || I[28] !== z || I[29] !== K
          ? ((h = [q, H, Y, G, $, z, K]),
            (I[23] = q),
            (I[24] = H),
            (I[25] = Y),
            (I[26] = G),
            (I[27] = $),
            (I[28] = z),
            (I[29] = K),
            (I[30] = h))
          : (h = I[30]),
        (0, ex.useEffect)(f, h))
      let Z = "settled"
      ;(!$ && W ? (Z = "loading") : !$ && z && (Z = "refreshing"),
        I[31] !== q?.shop || I[32] !== R || I[33] !== P
          ? ((p = async (e) => {
              for (let t of ((L.current = e), D.current)) t.abort()
              let t = new AbortController()
              return (
                D.current.add(t),
                (async function (e, t, s, i) {
                  let n = { "ChatGPT-Account-ID": e.accountId, [te.zBc]: e.accountId },
                    a = { accountId: e.accountId, userId: e.userId },
                    r = { business_profile_id: e.profileId }
                  return {
                    connection:
                      "connect" === t.action
                        ? await eG.Request.safePost(
                            "/shopping/business-profiles/{business_profile_id}/shopify-products/connect",
                            {
                              additionalHeaders: n,
                              expectedIdentity: a,
                              assertRequestCurrent: () => iU(e, i),
                              parameters: { path: r },
                              requestBody: {
                                shop_gid: t.shopGid,
                                myshopify_domain: s?.shopDomain,
                                idempotency_key: t.idempotencyKey,
                              },
                              expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 503, 504],
                              retry: "never",
                              signal: i,
                            },
                          )
                        : await eG.Request.safePost(
                            "/shopping/business-profiles/{business_profile_id}/shopify-products/disconnect",
                            {
                              additionalHeaders: n,
                              expectedIdentity: a,
                              assertRequestCurrent: () => iU(e, i),
                              parameters: { path: r },
                              expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 503],
                              retry: "never",
                              signal: i,
                            },
                          ),
                    shop: s,
                  }
                })(
                  P,
                  e,
                  q?.shop ?? null,
                  AbortSignal.any([t.signal, AbortSignal.timeout("connect" === e.action ? 4e4 : 3e4)]),
                )
                  .catch(async (s) => {
                    if ("connect" === e.action && iF(s)) {
                      let s = await (async function (e, t, s, i, n, a) {
                        let r = iL(t),
                          l = () => !n.aborted && t.isCurrent() && a() && "hidden" !== document.visibilityState
                        if (!l() || (0, i_.a)(e.getQueryState(r)?.error)) return null
                        await e.cancelQueries({ queryKey: r, exact: !0 })
                        let o = () => {
                          e.cancelQueries({ queryKey: r, exact: !0 })
                        }
                        n.addEventListener("abort", o, { once: !0 })
                        try {
                          for (let a = 0; a < 2 && l(); a++)
                            try {
                              if (
                                (a > 0 &&
                                  (await (function (e) {
                                    return (
                                      e.throwIfAborted(),
                                      new Promise((t, s) => {
                                        let i = () => {
                                            ;(clearTimeout(n),
                                              s(new DOMException("Connection check canceled", "AbortError")))
                                          },
                                          n = setTimeout(() => {
                                            ;(e.removeEventListener("abort", i), t())
                                          }, 5e3)
                                        e.addEventListener("abort", i, { once: !0 })
                                      })
                                    )
                                  })(n)),
                                !l() || (0, i_.a)(e.getQueryState(r)?.error))
                              )
                                return null
                              let o = await e.fetchQuery({
                                queryKey: r,
                                queryFn: async ({ signal: e }) => {
                                  let a = await iB(t, AbortSignal.any([n, e, AbortSignal.timeout(2e4)]), {
                                    shop_gid: s.shopGid,
                                    myshopify_domain: i?.shopDomain,
                                  })
                                  if (!l()) throw new DOMException("Connection check canceled", "AbortError")
                                  return { connection: a, shop: i }
                                },
                                staleTime: 0,
                                retry: !1,
                              })
                              if (!l()) return null
                              let c = o.connection,
                                u =
                                  c.source_version === s.idempotencyKey ||
                                  (null != s.sourceVersion && c.source_version === s.sourceVersion)
                              if (
                                c.shop_gid === s.shopGid &&
                                "connected" === c.connection_status &&
                                c.can_use_catalog &&
                                !c.verification_required &&
                                c.feed_id &&
                                c.source_version &&
                                u
                              )
                                return o
                              if (c.shop_gid !== s.shopGid || (null != c.source_version && !u)) break
                            } catch (e) {
                              if (!l() || (0, i_.a)(e) || ez.FetchError.hasStatus(e, 409, 422)) break
                            }
                          return null
                        } finally {
                          n.removeEventListener("abort", o)
                        }
                      })(
                        R,
                        P,
                        e,
                        q?.shop ?? null,
                        AbortSignal.any([t.signal, AbortSignal.timeout(3e4)]),
                        () => L.current === e,
                      )
                      if (null != s) return { ...s, confirmedByRead: !0 }
                    }
                    throw s
                  })
                  .finally(() => {
                    D.current.delete(t)
                  })
              )
            }),
            (I[31] = q?.shop),
            (I[32] = R),
            (I[33] = P),
            (I[34] = p))
          : (p = I[34]),
        I[35] !== R || I[36] !== P
          ? ((g = (e, t) => {
              if (!P.isCurrent() || L.current !== t) return
              "disconnect" === t.action && (F.current = null)
              let s = "confirmedByRead" in e
              if ((0, i_.a)(R.getQueryState(iL(P))?.error)) return void iH(R, P, s)
              let i = iL(P),
                n =
                  s ||
                  ("connect" === t.action &&
                    "connected" === e.connection.connection_status &&
                    null != e.connection.shop_gid &&
                    !e.connection.can_verify_store &&
                    R.getQueryState(i)?.fetchStatus === "idle")
              ;(s || R.setQueryData(i, n ? { ...e, shop: null } : e), B(null), iH(R, P, n))
            }),
            (m = (e, t) => {
              P.isCurrent() &&
                L.current === t &&
                !("connect" === t.action && iF(e)) &&
                R.invalidateQueries({ queryKey: iL(P) })
            }),
            (I[35] = R),
            (I[36] = P),
            (I[37] = g),
            (I[38] = m))
          : ((g = I[37]), (m = I[38])),
        I[39] !== p || I[40] !== g || I[41] !== m
          ? ((_ = { mutationFn: p, retry: !1, onSuccess: g, onError: m }),
            (I[39] = p),
            (I[40] = g),
            (I[41] = m),
            (I[42] = _))
          : (_ = I[42]))
      let { mutate: J, isPending: ee, error: et, variables: es } = (0, tD.n)(_)
      I[43] !== P
        ? ((b = {
            mutationFn: async (e) => {
              let t = iq(P, e),
                s = new AbortController()
              D.current.add(s)
              let i = AbortSignal.any([s.signal, AbortSignal.timeout(3e4)])
              await (0, ij.Ip)({
                actor: {
                  accountId: P.accountId,
                  userId: P.userId,
                  getAbortSignal: () => i,
                  assertCurrentActor: () => iU(P, i),
                },
                businessProfileId: P.profileId,
                routing: e,
                idempotencyKey: crypto.randomUUID(),
              })
                .then((s) => {
                  if ((iU(P, i), window.location.assign(s), null != t)) {
                    let s = iq(P, e)
                    null != s && s.attemptKey === t.attemptKey && s.session.clear()
                  }
                })
                .finally(() => {
                  D.current.delete(s)
                })
            },
            retry: !1,
          }),
          (I[43] = P),
          (I[44] = b))
        : (b = I[44])
      let ei = (0, tD.n)(b),
        en = q?.connection
      I[45] !== es?.action || I[46] !== et
        ? ((x = es?.action === "connect" && iF(et)), (I[45] = es?.action), (I[46] = et), (I[47] = x))
        : (x = I[47])
      let ea = x
      I[48] !== Y ? ((y = (0, i_.a)(Y)), (I[48] = Y), (I[49] = y)) : (y = I[49])
      let er = y,
        el = !er && !z && null == Y && null != en,
        eo = el ? en.shopify_detected : !0 === M.shopify_products_connection_present || en?.shopify_detected === !0,
        ec = en?.shop_gid ?? q?.shop?.shopGid,
        eu = W || z || ee || ei.isPending,
        ed =
          el &&
          en.verification_required &&
          "pending_verification" === en.connection_status &&
          !0 === M.capabilities.requires_business_verification
      I[50] !== en || I[51] !== q?.shop || I[52] !== el
        ? ((v = el && (0, iw.x)({ browser: !0 }) && en.can_verify_store && q?.shop != null),
          (I[50] = en),
          (I[51] = q?.shop),
          (I[52] = el),
          (I[53] = v))
        : (v = I[53])
      let ef = v,
        ep = el && en.can_connect && !en.can_use_catalog && !ef && !ed && null != ec,
        eg =
          el &&
          !ee &&
          !en.verification_required &&
          !en.can_use_catalog &&
          en.can_connect &&
          "connecting" === en.connection_status &&
          null != ec
      I[54] !== ea || I[55] !== en?.source_version || I[56] !== J || I[57] !== ec
        ? ((w = () => {
            if (null == ec || null != F.current || ea) return
            let e = crypto.randomUUID()
            ;((F.current = e),
              J({
                action: "connect",
                shopGid: ec,
                idempotencyKey: e,
                sourceVersion: en?.source_version ?? null,
                automatic: !0,
              }))
          }),
          (I[54] = ea),
          (I[55] = en?.source_version),
          (I[56] = J),
          (I[57] = ec),
          (I[58] = w))
        : (w = I[58])
      let em = (0, ex.useEffectEvent)(w)
      ;(I[59] !== eg || I[60] !== em
        ? ((A = () => {
            eg && em()
          }),
          (I[59] = eg),
          (I[60] = em),
          (I[61] = A))
        : (A = I[61]),
        I[62] !== eg ? ((j = [eg]), (I[62] = eg), (I[63] = j)) : (j = I[63]),
        (0, ex.useEffect)(A, j),
        I[64] !== q || I[65] !== Y || I[66] !== T
          ? ((S = null != T && iR(q, Y)), (I[64] = q), (I[65] = Y), (I[66] = T), (I[67] = S))
          : (S = I[67]))
      let e_ = S
      if (
        I[68] !== er ||
        I[69] !== et ||
        I[70] !== eu ||
        I[71] !== ep ||
        I[72] !== ed ||
        I[73] !== ef ||
        I[74] !== O ||
        I[75] !== ea ||
        I[76] !== en ||
        I[77] !== q ||
        I[78] !== Z ||
        I[79] !== Y ||
        I[80] !== W ||
        I[81] !== M ||
        I[82] !== J ||
        I[83] !== el ||
        I[84] !== V ||
        I[85] !== eg ||
        I[86] !== P ||
        I[87] !== e_ ||
        I[88] !== ec ||
        I[89] !== eo ||
        I[90] !== ei ||
        I[91] !== U
      ) {
        var eb
        let e = "checking"
        null != Y
          ? (e = "status-unavailable")
          : el &&
            !e_ &&
            (e =
              "disconnected" === (eb = en).connection_status
                ? (eb.can_connect || eb.can_verify_store) && null == eb.source_version
                  ? "available"
                  : "disconnected"
                : eb.verification_required
                  ? "verification-required"
                  : "needs_attention" === eb.connection_status || "needs_attention" === eb.sync_status
                    ? "needs-attention"
                    : "connecting" !== eb.connection_status || eb.can_use_catalog
                      ? eb.can_use_catalog
                        ? "ready" === eb.sync_status
                          ? "ready"
                          : "processing" === eb.sync_status
                            ? "connecting"
                            : "connected"
                        : "needs-attention"
                      : "checking")
        let t =
          !er && (eo || W || null != Y || e_)
            ? {
                feedId: en?.feed_id ?? null,
                canUseCatalog: el && !e_ && en.can_use_catalog,
                phase: e,
                busy: eu,
                requiresRegisteredFeed: !eo && !e_,
                error: null != et || null != ei.error,
                outcomeUnknown: null == Y && null == ei.error && ea,
                reason: el ? en.reason : void 0,
                connectAction:
                  ep && (!eg || null != et)
                    ? (0, i.jsx)(iu.ms.Item, {
                        disabled: eu,
                        onSelect: () => {
                          if (eu || null == ec) return
                          let e = null != et && eg ? (F.current ?? crypto.randomUUID()) : crypto.randomUUID()
                          ;((F.current = e),
                            J({
                              action: "connect",
                              shopGid: ec,
                              idempotencyKey: e,
                              sourceVersion: en.source_version ?? null,
                            }))
                        },
                        children: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.feeds.shopify.menu.connect",
                          defaultMessage: "Connect",
                        }),
                      })
                    : null,
                disconnectAction:
                  el && "disconnected" !== en.connection_status
                    ? (0, i.jsx)(iu.ms.Item, {
                        tone: "destructive",
                        disabled: eu,
                        onSelect: () => {
                          eu || J({ action: "disconnect" })
                        },
                        children: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.feeds.shopify.disconnect.button.label",
                          defaultMessage: "Disconnect",
                        }),
                      })
                    : null,
                verifyStoreAction: ef
                  ? (0, i.jsx)(sn.d, {
                      type: "button",
                      color: "primary",
                      size: "beaconAction",
                      loading: ei.isPending,
                      "aria-disabled": eu,
                      onClick: () => {
                        eu || q?.shop == null || ei.mutate(q.shop)
                      },
                      children: (0, i.jsx)(ey.A, {
                        id: "businessProfiles.feeds.shopify.verifyStore.button.label",
                        defaultMessage: "Verify with Shopify",
                      }),
                    })
                  : null,
                verifyBusinessAction: ed
                  ? {
                      busy: eu,
                      label: (0, i.jsx)(ey.A, {
                        id: "businessProfiles.feeds.shopify.verification.button.label",
                        defaultMessage: "Verify your business",
                      }),
                      onOpen: (e) => B({ retryChallengeId: e }),
                    }
                  : void 0,
              }
            : null
        ;((C = "flex flex-col gap-4"),
          I[95] !== M || I[96] !== V || I[97] !== P || I[98] !== U
            ? ((E =
                null != U
                  ? (0, i.jsx)(iS, {
                      manager: M,
                      purpose: "add-products",
                      retryChallengeId: U.retryChallengeId,
                      onExit: () => {
                        ;(B(null), V())
                      },
                      verificationContext: (0, i.jsx)("p", {
                        className: "text-sm text-secondary",
                        children: (0, i.jsx)(iM, { phase: "verification-required" }),
                      }),
                      children: (0, i.jsx)(iO, { scope: P }),
                    })
                  : null),
              (I[95] = M),
              (I[96] = V),
              (I[97] = P),
              (I[98] = U),
              (I[99] = E))
            : (E = I[99]),
          (k = O(en?.feed_id ?? null, Z, t)),
          (I[68] = er),
          (I[69] = et),
          (I[70] = eu),
          (I[71] = ep),
          (I[72] = ed),
          (I[73] = ef),
          (I[74] = O),
          (I[75] = ea),
          (I[76] = en),
          (I[77] = q),
          (I[78] = Z),
          (I[79] = Y),
          (I[80] = W),
          (I[81] = M),
          (I[82] = J),
          (I[83] = el),
          (I[84] = V),
          (I[85] = eg),
          (I[86] = P),
          (I[87] = e_),
          (I[88] = ec),
          (I[89] = eo),
          (I[90] = ei),
          (I[91] = U),
          (I[92] = C),
          (I[93] = E),
          (I[94] = k))
      } else ((C = I[92]), (E = I[93]), (k = I[94]))
      return (
        I[100] !== C || I[101] !== E || I[102] !== k
          ? ((N = (0, i.jsxs)("div", { className: C, children: [E, k] })),
            (I[100] = C),
            (I[101] = E),
            (I[102] = k),
            (I[103] = N))
          : (N = I[103]),
        N
      )
    }
    function iO(e) {
      let t,
        s,
        a = (0, n.c)(3),
        { scope: r } = e
      a[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { refreshAfterVerification: !0 }), (a[0] = t))
        : (t = a[0])
      let { isFetching: l } = iD(r, t)
      return (
        a[1] !== l
          ? ((s = l ? (0, i.jsx)("div", { role: "status", children: (0, i.jsx)(eM.y, {}) }) : null),
            (a[1] = l),
            (a[2] = s))
          : (s = a[2]),
        s
      )
    }
    function iR(e, t) {
      return (
        !(0, i_.a)(t) &&
        (null == e || ("disconnected" === e.connection.connection_status && null == e.connection.source_version))
      )
    }
    function iD(e, t) {
      let s,
        i,
        a,
        r,
        l,
        o,
        c,
        u = (0, n.c)(19),
        { refreshAfterVerification: d, shopifySetup: f } = t,
        h = void 0 !== d && d,
        p = void 0 === f ? null : f
      u[0] !== p
        ? ((s = (e, t) => {
            if (null == p || !(0, iw.x)({ browser: !0 })) return !1
            let s = p.expiresAt - Date.now()
            return s > 0 && s <= 24e4 && iR(e, t)
          }),
          (u[0] = p),
          (u[1] = s))
        : (s = u[1])
      let g = s
      return (
        u[2] !== e ? ((i = iL(e)), (u[2] = e), (u[3] = i)) : (i = u[3]),
        u[4] !== e
          ? ((a = async (t) => {
              let { signal: s } = t
              return (async function (e, t) {
                let s = await iB(e, t),
                  i = s,
                  n = null
                if (
                  (0, iw.x)({ browser: !0 }) &&
                  !("disconnected" !== s.connection_status && null != s.shop_gid && !s.can_verify_store)
                ) {
                  let a = (s) => iB(e, t, { shop_gid: s.shopGid, myshopify_domain: s.shopDomain }),
                    r = null == s.source_version ? iq(e) : null
                  if (null != r) {
                    let s = await a(r.shop)
                    if (s.can_verify_store) return (iU(e, t), { connection: s, shop: r.shop })
                  }
                  i =
                    null !=
                    (n = await (0, ij.K5)({
                      actor: {
                        accountId: e.accountId,
                        userId: e.userId,
                        getAbortSignal: () => t,
                        assertCurrentActor: () => iU(e, t),
                      },
                      businessProfileId: e.profileId,
                    }))
                      ? await a(n)
                      : s
                }
                return (iU(e, t), { connection: i, shop: n })
              })(e, AbortSignal.any([s, AbortSignal.timeout(2e4)]))
            }),
            (u[4] = e),
            (u[5] = a))
          : (a = u[5]),
        u[6] !== h || u[7] !== e || u[8] !== p
          ? ((r = () => (!h && null == p && null == iq(e)) || "always"), (u[6] = h), (u[7] = e), (u[8] = p), (u[9] = r))
          : (r = u[9]),
        u[10] !== g
          ? ((l = (e) => !!g(e.state.data, e.state.error) && "always"),
            (o = (e) => !!g(e.state.data, e.state.error) && 5e3),
            (u[10] = g),
            (u[11] = l),
            (u[12] = o))
          : ((l = u[11]), (o = u[12])),
        u[13] !== i || u[14] !== a || u[15] !== r || u[16] !== l || u[17] !== o
          ? ((c = {
              queryKey: i,
              queryFn: a,
              ...ta.I,
              refetchOnMount: r,
              refetchOnWindowFocus: l,
              refetchInterval: o,
              refetchIntervalInBackground: !1,
              staleTime: 3e5,
              gcTime: 9e5,
              retry: !1,
            }),
            (u[13] = i),
            (u[14] = a),
            (u[15] = r),
            (u[16] = l),
            (u[17] = o),
            (u[18] = c))
          : (c = u[18]),
        (0, ep.I)(c)
      )
    }
    function iL(e) {
      return ["business-profiles", e.accountId, e.profileId, "shopify-products", e.userId]
    }
    function iF(e) {
      return (
        (e instanceof Error && "TimeoutError" === e.name) ||
        (e instanceof ez.FetchError &&
          ((504 === e.status && "shopify_connection_outcome_unknown" === e.errorCode) ||
            (null == e.responseStatus && "network" === e.errorKind) ||
            (null != e.responseStatus && e.responseStatus >= 200 && e.responseStatus < 300)))
      )
    }
    function iU(e, t) {
      if ((t.throwIfAborted(), !e.isCurrent())) throw Error("Business Profile account changed")
    }
    function iB(e, t, s = {}) {
      return eG.Request.safeGet("/shopping/business-profiles/{business_profile_id}/shopify-products/connection", {
        additionalHeaders: { "ChatGPT-Account-ID": e.accountId, [te.zBc]: e.accountId },
        expectedIdentity: { accountId: e.accountId, userId: e.userId },
        assertRequestCurrent: () => iU(e, t),
        parameters: { path: { business_profile_id: e.profileId }, query: s },
        expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 503],
        retry: "never",
        signal: t,
      })
    }
    function iq(e, t) {
      if (!e.creationEnabled || !(0, iw.x)({ browser: !0 })) return null
      let s = (0, iA.vC)(e.accountId, e.userId),
        i = s.pending(),
        n = i?.draft.shopifyRouting
      return i?.draft.profileId === e.profileId &&
        null != n &&
        (null == t || (n.shopGid === t.shopGid && n.shopDomain === t.shopDomain))
        ? { session: s, attemptKey: i.attemptKey, shop: { ...n, testOverride: !1 } }
        : null
    }
    function iH(e, t, s = !1) {
      return e.invalidateQueries({
        queryKey: ["business-profiles", t.accountId, t.profileId],
        predicate: (e) => !s || !(0, iy.MK)({ queryKey: iL(t), exact: !0 }, e),
      })
    }
    function iY(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w,
        A,
        j,
        S,
        C,
        E = (0, n.c)(72),
        {
          accountId: k,
          profileId: N,
          feeds: I,
          sharedFeeds: P,
          onArchiveFeed: M,
          onUpdateFeed: T,
          includeConnectionStatus: O,
          shopifyFeedId: R,
          shopifyConnection: D,
          adminView: L,
        } = e
      E[0] !== P ? ((t = void 0 === P ? [] : P), (E[0] = P), (E[1] = t)) : (t = E[1])
      let F = t,
        U = void 0 === O || O,
        B = (0, ev.A)(),
        q = (0, e_._U)(eL.JW, eq.hT)
      E[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.noValue", defaultMessage: "\u2014" })), (E[2] = s))
        : (s = E[2])
      let H = s,
        Y = D?.canUseCatalog ? D.feedId : null
      E[3] !== k || E[4] !== N || E[5] !== Y
        ? ((a = (0, ib.wW)(k, N, Y)), (E[3] = k), (E[4] = N), (E[5] = Y), (E[6] = a))
        : (a = E[6])
      let { data: G, isFetching: z, isLoading: W, isError: $ } = (0, ep.I)(a),
        V = $ ? void 0 : G
      E[7] !== R
        ? ((r = function (e) {
            return e === R || e.startsWith("bpfeed_shopify_")
          }),
          (E[7] = R),
          (E[8] = r))
        : (r = E[8])
      let K = r
      E[9] !== K ? ((l = (e) => !K(e.feed_id)), (E[9] = K), (E[10] = l)) : (l = E[10])
      let Q = I.filter(l),
        X = Q.map(iX),
        {
          data: Z,
          error: J,
          isFetching: ee,
          refetch: et,
        } = (0, ep.I)({
          queryKey: ["business-profiles", k, N, "feed-connection-summaries", X, ...(0, eY.Ot)(L)],
          queryFn: async (e) => {
            let { signal: t } = e,
              s = []
            for (let e = 0; e < X.length; e += 20)
              s.push(
                eG.Request.safeGet("/shopping/business-profiles/{business_profile_id}/feed-summaries", {
                  additionalHeaders: { "ChatGPT-Account-ID": k },
                  parameters: {
                    path: { business_profile_id: N },
                    query: {
                      feed_ids: X.slice(e, e + 20),
                      include_connection_status: !0,
                      include_catalog_summary: !1,
                      ...(0, eY.C0)(L),
                    },
                  },
                  expectedIdentity: L,
                  expectedErrorStatuses: [401, 403, 404, 409, 429],
                  signal: t,
                }),
              )
            return (await Promise.all(s)).flat()
          },
          ...ta.I,
          enabled: U && X.length > 0,
          staleTime: 3e5,
          gcTime: 9e5,
          retry: !1,
        }),
        es = U ? [] : Q.filter(iQ)
      E[11] !== k || E[12] !== L
        ? ((o = (e) => (0, im.e)(k, e, L)), (E[11] = k), (E[12] = L), (E[13] = o))
        : (o = E[13])
      let ei = (0, ic.E)({ queries: es.map(o) })
      E[14] !== ei ? ((c = (e, t) => [e.feed_id, ei[t]]), (E[14] = ei), (E[15] = c)) : (c = E[15])
      let en = new Map(es.map(c)),
        ea = U ? J : null
      E[16] !== ea || E[17] !== ei
        ? ((u = [ea, ...ei.map(iK)].find(i_.a)), (E[16] = ea), (E[17] = ei), (E[18] = u))
        : (u = E[18])
      let er = u
      E[19] !== U || E[20] !== et || E[21] !== ei
        ? ((d = function () {
            for (let e of (U && et(), ei)) e.refetch()
          }),
          (E[19] = U),
          (E[20] = et),
          (E[21] = ei),
          (E[22] = d))
        : (d = E[22])
      let el = d
      if (null != er) {
        let e
        return (
          E[23] !== er || E[24] !== el
            ? ((e = (0, i.jsx)(ix.AB, { error: er, onRetry: el })), (E[23] = er), (E[24] = el), (E[25] = e))
            : (e = E[25]),
          e
        )
      }
      let eo = new Map(U && null == J ? Z?.map(iV) : void 0),
        ec = D?.feedId
      E[26] !== ec || E[27] !== I
        ? ((f = I.find((e) => e.feed_id === ec) ?? (null == ec ? I.find(i$) : void 0)),
          (E[26] = ec),
          (E[27] = I),
          (E[28] = f))
        : (f = E[28])
      let eu = f
      if (
        (E[29] !== ee || E[30] !== et || E[31] !== ea
          ? ((h =
              null != ea
                ? (0, i.jsxs)("div", {
                    role: "status",
                    className: "flex flex-wrap items-center gap-2 text-sm text-secondary",
                    children: [
                      (0, i.jsx)(ey.A, {
                        id: "businessProfiles.feedConnections.updatesUnavailable",
                        defaultMessage: "Feed updates are unavailable",
                      }),
                      (0, i.jsx)(ix.gh, {
                        refresh: et,
                        color: "outlineGhost",
                        size: "compact",
                        "aria-disabled": ee,
                        children: (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.retry", defaultMessage: "Try again" }),
                      }),
                    ],
                  })
                : null),
            (E[29] = ee),
            (E[30] = et),
            (E[31] = ea),
            (E[32] = h))
          : (h = E[32]),
        E[33] !== B
          ? ((p = B.formatMessage({
              id: "businessProfiles.feedConnections.table",
              defaultMessage: "Feed connections",
            })),
            (E[33] = B),
            (E[34] = p))
          : (p = E[34]),
        E[35] !== z || E[36] !== ee || E[37] !== ei
          ? ((g = ee || z || ei.some(iW)), (E[35] = z), (E[36] = ee), (E[37] = ei), (E[38] = g))
          : (g = E[38]),
        E[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, i.jsx)("th", {
              scope: "col",
              className: "w-2/5 py-3 ps-4 pe-3 text-start font-normal",
              children: (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.feedColumn", defaultMessage: "Feed" }),
            })),
            (E[39] = m))
          : (m = E[39]),
        E[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, i.jsx)("th", {
              scope: "col",
              className: "px-3 py-3 text-start font-normal",
              children: (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.updatedColumn", defaultMessage: "Updated" }),
            })),
            (E[40] = _))
          : (_ = E[40]),
        E[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, i.jsx)("th", {
              scope: "col",
              className: "px-3 py-3 text-start font-normal",
              children: (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.methodColumn", defaultMessage: "Method" }),
            })),
            (E[41] = b))
          : (b = E[41]),
        E[42] !== q
          ? ((x = q
              ? (0, i.jsx)("th", {
                  scope: "col",
                  className: "px-3 py-3 text-start font-normal",
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feedConnections.statusColumn",
                    defaultMessage: "Status",
                  }),
                })
              : null),
            (E[42] = q),
            (E[43] = x))
          : (x = E[43]),
        E[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, i.jsx)("th", {
              scope: "col",
              className: "w-14",
              children: (0, i.jsx)("span", {
                className: "sr-only",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.activity.feedActions",
                  defaultMessage: "Feed actions",
                }),
              }),
            })),
            (E[44] = y))
          : (y = E[44]),
        E[45] !== x
          ? ((v = (0, i.jsx)("thead", {
              className: "text-control-label text-tertiary select-none",
              children: (0, i.jsxs)("tr", { children: [m, _, b, x, y] }),
            })),
            (E[45] = x),
            (E[46] = v))
          : (v = E[46]),
        E[47] !== W || E[48] !== D || E[49] !== eu || E[50] !== V || E[51] !== q
          ? ((w =
              null == D || D.requiresRegisteredFeed || null != eu
                ? null
                : (0, i.jsx)(ik, { connection: D, summary: V, loadingSummary: W, showStatusColumn: q })),
            (E[47] = W),
            (E[48] = D),
            (E[49] = eu),
            (E[50] = V),
            (E[51] = q),
            (E[52] = w))
          : (w = E[52]),
        E[53] !== B || E[54] !== F || E[55] !== q)
      ) {
        let e
        ;(E[57] !== B || E[58] !== q
          ? ((e = (e) =>
              (0, i.jsxs)(
                "tr",
                {
                  className: "h-16 border-t border-subtle",
                  children: [
                    (0, i.jsxs)("td", {
                      className: "py-2.5 ps-4 pe-3",
                      children: [
                        (0, i.jsx)("div", {
                          className: "truncate text-default",
                          children:
                            e.display_name?.trim() ||
                            (0, i.jsx)(ey.A, {
                              id: "businessProfiles.feeds.sharing.unnamedFeed",
                              defaultMessage: "Unnamed feed",
                            }),
                        }),
                        (0, i.jsx)("div", {
                          className: "text-xs text-secondary",
                          children: (0, i.jsx)(ey.A, {
                            id: "businessProfiles.feedConnections.sharedFromAdAccount",
                            defaultMessage: "Shared from ad account",
                          }),
                        }),
                      ],
                    }),
                    (0, i.jsx)("td", { className: "px-3 py-2.5 text-secondary", children: H }),
                    (0, i.jsx)("td", { className: "px-3 py-2.5 text-secondary", children: H }),
                    q ? (0, i.jsx)("td", { className: "px-3 py-2.5 text-secondary", children: H }) : null,
                    (0, i.jsx)("td", {
                      "aria-label": B.formatMessage({
                        id: "businessProfiles.feedConnections.noSharedFeedActions",
                        defaultMessage: "No actions available",
                      }),
                    }),
                  ],
                },
                JSON.stringify([e.ad_account_id, e.feed_id]),
              )),
            (E[57] = B),
            (E[58] = q),
            (E[59] = e))
          : (e = E[59]),
          (A = F.map(e)),
          (E[53] = B),
          (E[54] = F),
          (E[55] = q),
          (E[56] = A))
      } else A = E[56]
      let ed = I.map((e) => {
        let t = eo.get(e.feed_id)
        if (null != D && e === eu)
          return (0, i.jsx)(
            ik,
            { connection: D, feed: e, summary: V, loadingSummary: W, showStatusColumn: q },
            e.feed_id,
          )
        let s = t?.connection_status,
          n = en.get(e.feed_id),
          a = n?.error != null,
          r = a ? void 0 : n?.data?.uploads.toSorted(iz)[0],
          l = (U && null == t && ee) || n?.isLoading === !0,
          o = (function (e, t) {
            let { status: s, latest_upload_id: i, latest_upload_at: n, latest_upload_status: a } = e ?? {},
              { status: r, upload_id: l, uploaded_at: o } = t ?? {}
            return {
              status: "needs_attention" === s ? (a ?? s) : (s ?? r ?? "unknown"),
              updatedAt: n ?? o,
              uploadId: i ?? l,
            }
          })(s, r),
          { updatedAt: c } = o,
          u = o.status
        l ? (u = "checking") : a && (u = "unknown")
        let d = l
            ? (0, i.jsx)(ih._, { variant: "prominent", animate: !1, className: "h-3.5 w-16 max-w-full rounded-md" })
            : H,
          f = (0, i.jsxs)("span", {
            role: "status",
            className: "flex items-center gap-1.5",
            children: [
              (0, i.jsx)("span", {
                "aria-hidden": !0,
                className: (0, em.A)(
                  "size-1.5 shrink-0 rounded-full bg-current",
                  (function (e) {
                    switch (e) {
                      case "failed":
                        return "text-danger"
                      case "synced":
                      case "completed":
                        return "text-success"
                      case "needs_attention":
                      case "completed_with_errors":
                        return "text-warning"
                      default:
                        return "text-tertiary"
                    }
                  })(u),
                ),
              }),
              "failed" === u
                ? (0, i.jsx)(ig.B, { feedId: e.feed_id, uploadId: o.uploadId, uploadedAt: c })
                : (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.overviewStatus",
                    defaultMessage:
                      "{status, select, not_configured {Not connected} waiting_for_upload {Waiting for upload} scanning {Waiting for processing} received {In progress} processing {In progress} synced {Uploaded} completed {Uploaded} completed_with_errors {Uploaded with issues} failed {Failed} needs_attention {Needs attention} paused {Paused} skipped {Skipped} checking {Checking\u2026} other {Status unavailable}}",
                    values: { status: u },
                  }),
            ],
          }),
          h = e.display_name ?? e.feed_id,
          p = K(e.feed_id),
          g = s?.configured_sources ?? n?.data?.configured_sources,
          m = p ? "shopify" : (s?.latest_upload_source ?? r?.source ?? s?.source ?? "unknown"),
          _ = "unknown" === m && g?.length ? g : [m]
        return (0, i.jsxs)(
          "tr",
          {
            className: "h-16 border-t border-subtle",
            "aria-busy": l,
            children: [
              (0, i.jsx)("td", {
                className: "py-2.5 ps-4 pe-3",
                children: (0, i.jsxs)("div", {
                  className: "flex min-w-0 items-center gap-1.5",
                  children: [
                    (0, i.jsx)("span", { className: "min-w-0 truncate text-default", children: h }),
                    p &&
                      (0, i.jsx)("img", {
                        src: ip,
                        alt: "",
                        width: 20,
                        height: 20,
                        className: "size-5 shrink-0 object-contain",
                      }),
                  ],
                }),
              }),
              (0, i.jsx)("td", {
                className: "px-3 py-2.5 text-secondary",
                children: null == c ? d : (0, i.jsx)(id.A, { dateString: c, format: "relative" }),
              }),
              (0, i.jsx)("td", {
                className: "px-3 py-2.5 text-secondary",
                children:
                  l && "unknown" === m
                    ? (0, i.jsx)(ih._, {
                        variant: "prominent",
                        animate: !1,
                        className: "h-3.5 w-24 max-w-full rounded-md",
                      })
                    : (0, i.jsx)(ew.dT, { type: "unit", value: _.map(iG) }),
              }),
              q
                ? (0, i.jsx)("td", {
                    className: "px-3 py-2.5 text-secondary",
                    children: a
                      ? (0, i.jsx)(tE.m, {
                          interactive: !0,
                          preventDismissOnFastClick: !0,
                          content: (0, i.jsxs)("div", {
                            className: "flex flex-col items-start gap-2",
                            children: [
                              (0, i.jsx)(ey.A, {
                                id: "businessProfiles.feedConnections.uploadStatusUnavailable",
                                defaultMessage: "Couldn\u2019t load this feed\u2019s status",
                              }),
                              (0, i.jsx)(ix.gh, {
                                refresh: n.refetch,
                                color: "outlineGhost",
                                size: "compact",
                                "aria-disabled": n.isFetching,
                                children: (0, i.jsx)(ey.A, {
                                  id: "businessProfiles.feeds.retry",
                                  defaultMessage: "Try again",
                                }),
                              }),
                            ],
                          }),
                          children: (0, i.jsx)("button", {
                            type: "button",
                            className: "cursor-interaction text-start hover:underline",
                            children: f,
                          }),
                        })
                      : f,
                  })
                : null,
              (0, i.jsx)("td", {
                className: "px-3 py-2.5",
                children:
                  null != L || null == M || e.archived || e.feed_id === R
                    ? null
                    : (0, i.jsxs)(iu.Ab, {
                        align: "end",
                        triggerButton: (0, i.jsx)(eE.$, {
                          color: "ghost",
                          size: "compact",
                          uniform: !0,
                          "aria-label": B.formatMessage(
                            { id: "businessProfiles.feeds.manageFeed", defaultMessage: "Feed actions for {feed}" },
                            { feed: h },
                          ),
                          children: (0, i.jsx)(eI.e4G, {}),
                        }),
                        children: [
                          null != T
                            ? (0, i.jsx)(iu.ms.Item, {
                                leftIconAsset: io.D,
                                onSelect: () => T(e.feed_id),
                                children: (0, i.jsx)(ey.A, {
                                  id: "businessProfiles.feeds.updateProducts",
                                  defaultMessage: "Update products",
                                }),
                              })
                            : null,
                          (0, i.jsx)(iu.ms.Item, {
                            leftIcon: (0, i.jsx)(eI.zwW, {}),
                            tone: "destructive",
                            onSelect: () => M(e),
                            children: (0, i.jsx)(ey.A, {
                              id: "businessProfiles.feeds.delete",
                              defaultMessage: "Delete feed",
                            }),
                          }),
                        ],
                      }),
              }),
            ],
          },
          e.feed_id,
        )
      })
      return (
        E[60] !== w || E[61] !== A || E[62] !== ed
          ? ((j = (0, i.jsxs)("tbody", { children: [w, A, ed] })), (E[60] = w), (E[61] = A), (E[62] = ed), (E[63] = j))
          : (j = E[63]),
        E[64] !== p || E[65] !== g || E[66] !== v || E[67] !== j
          ? ((S = (0, i.jsx)("div", {
              className: "overflow-x-auto rounded-2xl",
              children: (0, i.jsxs)("table", {
                className: "w-full min-w-xl table-fixed border-collapse text-start text-sm",
                "aria-label": p,
                "aria-busy": g,
                children: [v, j],
              }),
            })),
            (E[64] = p),
            (E[65] = g),
            (E[66] = v),
            (E[67] = j),
            (E[68] = S))
          : (S = E[68]),
        E[69] !== h || E[70] !== S
          ? ((C = (0, i.jsxs)("div", { className: "flex flex-col gap-4", children: [h, S] })),
            (E[69] = h),
            (E[70] = S),
            (E[71] = C))
          : (C = E[71]),
        C
      )
    }
    function iG(e) {
      return (0, i.jsx)(
        ey.A,
        {
          id: "businessProfiles.feeds.method",
          defaultMessage:
            "{method, select, file_upload {File upload} hosted_url {Hosted URL} sftp {SFTP} shopify {Shopify} other {\u2014}}",
          values: { method: e },
        },
        e,
      )
    }
    function iz(e, t) {
      return Date.parse(t.uploaded_at) - Date.parse(e.uploaded_at)
    }
    function iW(e) {
      return e.isFetching
    }
    function i$(e) {
      return e.feed_id.startsWith("bpfeed_shopify_")
    }
    function iV(e) {
      return [e.feed_id, e]
    }
    function iK(e) {
      return e.error
    }
    function iQ(e) {
      return e.feed_id.startsWith("bpfeed_")
    }
    function iX(e) {
      return e.feed_id
    }
    var iZ = s("FrrB"),
      iJ = s("B3ke"),
      i1 = s("vHM0"),
      i2 = s.p + "assets/travel-drawing-kit.bc62191953.webp",
      i0 = s.p + "assets/watercolor-set.a9c8642449.webp",
      i6 = s.p + "assets/wax-pop-crayons.e10d977d52.webp"
    let i3 =
      "motion-safe:transition-[opacity,translate] motion-safe:duration-relaxed motion-safe:ease-enter-snappy motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0"
    function i7() {
      let e,
        t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g = (0, n.c)(18),
        m = (0, ev.A)()
      return (
        g[0] !== m
          ? ((e = m.formatMessage({
              id: "businessProfiles.feeds.example.caption",
              defaultMessage: "Example conversation",
            })),
            (g[0] = m),
            (g[1] = e))
          : (e = g[1]),
        g[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, em.A)(i3, "motion-safe:delay-75")),
            (s = (0, i.jsx)(iJ.m, { speaker: "user" })),
            (g[2] = t),
            (g[3] = s))
          : ((t = g[2]), (s = g[3])),
        g[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, i.jsxs)("div", {
              className: t,
              children: [
                s,
                (0, i.jsx)(i1.a, {
                  isTemporaryChat: !1,
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.example.shopperQuestion",
                    defaultMessage:
                      "What\u2019s a good gift for my six-year-old niece who loves drawing? Budget is under {budget, number, ::currency/USD precision-integer}.",
                    values: { budget: 30 },
                  }),
                }),
              ],
            })),
            (r = (0, em.A)(i3, "motion-safe:delay-1750")),
            (l = (0, i.jsx)(iJ.m, { speaker: "assistant" })),
            (g[4] = a),
            (g[5] = r),
            (g[6] = l))
          : ((a = g[4]), (r = g[5]), (l = g[6])),
        g[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsxs)("div", {
              className:
                "flex flex-col gap-4 opacity-45 motion-safe:transition-opacity motion-safe:delay-3800 motion-safe:duration-500 motion-safe:ease-in-out contrast-more:opacity-100 motion-safe:starting:opacity-100",
              children: [
                a,
                (0, i.jsxs)("div", {
                  className: r,
                  children: [
                    l,
                    (0, i.jsx)("p", {
                      className: "m-0",
                      children: (0, i.jsx)(ey.A, {
                        id: "businessProfiles.feeds.example.reply",
                        defaultMessage:
                          "Colorful Clatter\u2019s travel drawing kit comes with pencils, paper, and a case for {price, number, ::currency/USD precision-integer}",
                        values: { price: 18 },
                      }),
                    }),
                  ],
                }),
              ],
            })),
            (g[7] = o))
          : (o = g[7]),
        g[8] !== m
          ? ((c = m.formatMessage({
              id: "businessProfiles.feeds.example.products",
              defaultMessage: "Example products",
            })),
            (g[8] = m),
            (g[9] = c))
          : (c = g[9]),
        g[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, i.jsx)(i4, {
              image: i2,
              price: 18,
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.feeds.example.drawingKit",
                defaultMessage: "Travel drawing kit",
              }),
            })),
            (g[10] = u))
          : (u = g[10]),
        g[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, i.jsx)(i4, {
              image: i0,
              price: 24,
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.feeds.example.watercolors",
                defaultMessage: "Watercolor set",
              }),
            })),
            (g[11] = d))
          : (d = g[11]),
        g[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, i.jsx)(i4, {
              image: i6,
              price: 12,
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.feeds.example.crayons",
                defaultMessage: "Wax Pop Crayons",
              }),
            })),
            (g[12] = f))
          : (f = g[12]),
        g[13] !== c
          ? ((h = (0, i.jsxs)("ul", {
              "aria-label": c,
              tabIndex: 0,
              className:
                "m-0 -me-5 hide-scrollbar flex snap-x snap-mandatory list-none gap-3 overflow-x-auto overscroll-x-contain p-0 pe-5",
              children: [u, d, f],
            })),
            (g[13] = c),
            (g[14] = h))
          : (h = g[14]),
        g[15] !== e || g[16] !== h
          ? ((p = (0, i.jsxs)("figure", {
              "aria-label": e,
              className:
                "m-0 flex w-full max-w-sm min-w-0 flex-col gap-3 rounded-3xl border border-default bg-surface p-5 text-start text-sm text-default shadow-card motion-safe:transition-opacity motion-safe:duration-relaxed motion-safe:ease-enter-snappy motion-safe:starting:opacity-0",
              children: [o, h],
            })),
            (g[15] = e),
            (g[16] = h),
            (g[17] = p))
          : (p = g[17]),
        p
      )
    }
    function i4(e) {
      let t,
        s,
        a,
        r,
        l,
        o = (0, n.c)(12),
        { image: c, price: u, children: d } = e
      return (
        o[0] !== c
          ? ((t = (0, i.jsx)("img", {
              alt: "",
              src: c,
              width: 480,
              height: 431,
              className: "h-auto w-full rounded-xl",
            })),
            (o[0] = c),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== d
          ? ((s = (0, i.jsx)("span", { className: "font-medium", children: d })), (o[2] = d), (o[3] = s))
          : (s = o[3]),
        o[4] !== u
          ? ((a = (0, i.jsx)("span", {
              className: "text-xs text-secondary",
              children: (0, i.jsx)(ew.Gr, {
                value: u,
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }),
            })),
            (o[4] = u),
            (o[5] = a))
          : (a = o[5]),
        o[6] !== s || o[7] !== a
          ? ((r = (0, i.jsxs)("div", { className: "flex flex-col gap-0.5", children: [s, a] })),
            (o[6] = s),
            (o[7] = a),
            (o[8] = r))
          : (r = o[8]),
        o[9] !== t || o[10] !== r
          ? ((l = (0, i.jsxs)("li", {
              className:
                "flex min-w-0 shrink-0 basis-5/12 snap-start flex-col gap-2 motion-safe:transition-opacity motion-safe:delay-3000 motion-safe:duration-500 motion-safe:ease-out motion-safe:last:delay-3300 motion-safe:nth-2:delay-3150 motion-safe:starting:opacity-0",
              children: [t, r],
            })),
            (o[9] = t),
            (o[10] = r),
            (o[11] = l))
          : (l = o[11]),
        l
      )
    }
    var i5 = s.p + "assets/44ca35153369.svg"
    function i8(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d = (0, n.c)(20),
        { actions: f, showExampleConversation: h } = e,
        p = void 0 !== h && h
      ;(d[0] !== p
        ? ((t = p ? null : (0, i.jsx)("img", { src: i5, alt: "", width: 48, height: 48 })), (d[0] = p), (d[1] = t))
        : (t = d[1]),
        d[2] !== p
          ? ((s = p
              ? (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.example.title",
                  defaultMessage: "Add your products to ChatGPT",
                })
              : (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.profileEmptyTitle",
                  defaultMessage: "Bring your products into the conversation",
                })),
            (d[2] = p),
            (d[3] = s))
          : (s = d[3]))
      let g = p ? "mx-auto max-w-88 text-balance" : void 0
      ;(d[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, i.jsx)(ey.A, {
            id: "businessProfiles.feeds.profileEmptyDescription",
            defaultMessage:
              "Show your latest products in ChatGPT\u2019s responses when they match what people are looking for. They\u2019ll also appear in your business side panel, so people can explore more of what you offer.",
          })),
          (d[4] = a))
        : (a = d[4]),
        d[5] !== g ? ((r = (0, i.jsx)("p", { className: g, children: a })), (d[5] = g), (d[6] = r)) : (r = d[6]),
        d[7] !== f || d[8] !== t || d[9] !== s || d[10] !== r
          ? ((l = (0, i.jsx)(iZ.A, {
              layout: "default",
              contentClassName: "max-w-md",
              illustration: t,
              title: s,
              description: r,
              actions: f,
            })),
            (d[7] = f),
            (d[8] = t),
            (d[9] = s),
            (d[10] = r),
            (d[11] = l))
          : (l = d[11]))
      let m = l,
        _ = p ? "max-w-4xl" : "max-w-md"
      return (
        d[12] !== _ ? ((o = (0, em.A)("@container mx-auto w-full py-6", _)), (d[12] = _), (d[13] = o)) : (o = d[13]),
        d[14] !== m || d[15] !== p
          ? ((c = p
              ? (0, i.jsxs)("div", {
                  className: "grid items-center justify-items-center gap-4 @3xl:grid-cols-2 @3xl:gap-10 @3xl:py-8",
                  children: [(0, i.jsx)(i7, {}), m],
                })
              : m),
            (d[14] = m),
            (d[15] = p),
            (d[16] = c))
          : (c = d[16]),
        d[17] !== c || d[18] !== o
          ? ((u = (0, i.jsx)("div", { className: o, children: c })), (d[17] = c), (d[18] = o), (d[19] = u))
          : (u = d[19]),
        u
      )
    }
    function i9(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u = (0, n.c)(25),
        {
          isEcommerce: d,
          section: f,
          underReview: h,
          returnedFromRetry: p,
          rejectionReason: g,
          onVerify: m,
          promotions: _,
          draftProductsScope: b,
        } = e
      u[0] !== f
        ? ((s =
            "agent" === f
              ? (0, i.jsx)(ey.A, {
                  id: "businessProfiles.agentBuilder.draft.description",
                  defaultMessage:
                    "Verification is required to set up an agent that answers questions about your business in ChatGPT",
                })
              : (0, i.jsx)(ey.A, {
                  id: "businessProfiles.pendingOverview.description",
                  defaultMessage:
                    "To keep your business secure, this is required before editing business info or publishing your business agent.",
                })),
          (u[0] = f),
          (u[1] = s))
        : (s = u[1])
      let x = s
      if (null != g) {
        let e, s, n
        ;(u[2] !== g
          ? ((e = (0, i.jsx)(ey.A, {
              id: "businessProfiles.pendingOverview.personaRetryTitle",
              defaultMessage:
                "{reason, select, persona_declined {Your identity verification was rejected} persona_failed {Your identity verification failed} persona_expired {Your identity verification expired} other {Your previous identity verification was unsuccessful}}",
              values: { reason: g },
            })),
            (u[2] = g),
            (u[3] = e))
          : (e = u[3]),
          (t = e),
          u[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, i.jsx)(ey.A, {
                id: "businessProfiles.pendingOverview.personaRetryDescription",
                defaultMessage: "You can try again with Persona on this business profile.",
              })),
              (u[4] = s))
            : (s = u[4]),
          (x = s),
          u[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, i.jsx)(ey.A, { ...ia.W.verifyAgain })), (u[5] = n))
            : (n = u[5]),
          (a = n))
      } else if (h && (p || "agent" === f)) {
        let e, s
        if (
          (u[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.agentBuilder.draft.underReview",
                defaultMessage: "Your business verification is under review",
              })),
              (u[6] = e))
            : (e = u[6]),
          (t = e),
          p)
        ) {
          let e
          ;(u[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, { ...ia.W.reviewInProgressDescription })), (u[7] = e))
            : (e = u[7]),
            (x = e))
        }
        ;(u[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)(ey.A, {
              id: "businessProfiles.pendingOverview.viewVerification",
              defaultMessage: "View verification",
            })),
            (u[8] = s))
          : (s = u[8]),
          (a = s))
      } else {
        let e, s
        ;(u[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ey.A, {
              id: "businessProfiles.pendingOverview.title",
              defaultMessage: "Verify your identity with a government-issued ID",
            })),
            (u[9] = e))
          : (e = u[9]),
          (t = e),
          u[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, i.jsx)(ey.A, { id: "businessProfiles.pendingOverview.verify", defaultMessage: "Verify" })),
              (u[10] = s))
            : (s = u[10]),
          (a = s))
      }
      ;(u[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, i.jsx)("img", { src: il, alt: "", width: 28, height: 28, className: "shrink-0 self-center" })),
          (u[11] = r))
        : (r = u[11]),
        u[12] !== a || u[13] !== m
          ? ((l =
              m &&
              (0, i.jsx)(eE.$, {
                size: "beaconAction",
                color: "outlineGhost",
                "aria-haspopup": "dialog",
                onClick: m,
                children: a,
              })),
            (u[12] = a),
            (u[13] = m),
            (u[14] = l))
          : (l = u[14]),
        u[15] !== x || u[16] !== l || u[17] !== t
          ? ((o = (0, i.jsx)(ti.W, { icon: r, title: t, content: x, customCtas: l })),
            (u[15] = x),
            (u[16] = l),
            (u[17] = t),
            (u[18] = o))
          : (o = u[18]))
      let y = o
      return "agent" === f
        ? y
        : (u[19] !== y || u[20] !== b || u[21] !== d || u[22] !== _ || u[23] !== f
            ? ((c =
                "insights" === f
                  ? (0, i.jsx)(nt, { isEcommerce: d, children: (0, i.jsxs)(i.Fragment, { children: [y, _] }) })
                  : (0, i.jsxs)("div", {
                      className: "flex flex-col gap-8",
                      children: [y, null == b ? (0, i.jsx)(i8, {}) : (0, i.jsx)(ne, { ...b })],
                    })),
              (u[19] = y),
              (u[20] = b),
              (u[21] = d),
              (u[22] = _),
              (u[23] = f),
              (u[24] = c))
            : (c = u[24]),
          c)
    }
    function ne(e) {
      let t,
        s,
        a,
        r = (0, n.c)(5),
        { accountId: l, profileId: o } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (r[0] = t)) : (t = r[0]),
        r[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = {
              feedId: null,
              phase: "verification-required",
              readOnly: !0,
              busy: !1,
              error: !1,
              verificationDescription: (0, i.jsx)(ey.A, {
                id: "businessProfiles.pendingOverview.shopify.verificationDescription",
                defaultMessage:
                  "Your Shopify store is verified. Verify your business before using its products in ChatGPT.",
              }),
            }),
            (r[1] = s))
          : (s = r[1]),
        r[2] !== l || r[3] !== o
          ? ((a = (0, i.jsx)(iY, {
              accountId: l,
              profileId: o,
              feeds: t,
              includeConnectionStatus: !1,
              shopifyConnection: s,
            })),
            (r[2] = l),
            (r[3] = o),
            (r[4] = a))
          : (a = r[4]),
        a
      )
    }
    function nt(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f = (0, n.c)(22),
        { children: h, isEcommerce: p } = e,
        [g, m] = (0, ex.useState)(7),
        [_] = (0, ex.useState)(ns)
      if (f[0] !== g || f[1] !== _) {
        let { start_date: e } = (0, sh.i2)(g, _)
        ;((t = Date.parse(e)), (f[0] = g), (f[1] = _), (f[2] = t))
      } else t = f[2]
      let b = t
      if (f[3] !== g || f[4] !== b) {
        let e
        ;(f[6] !== b
          ? ((e = (e, t) => ({
              date: new Date(b + 864e5 * t).toISOString().slice(0, 10),
              values: { entity_shown: null, profile_open: null, website_click: null, call_click: null },
            })),
            (f[6] = b),
            (f[7] = e))
          : (e = f[7]),
          (s = Array.from({ length: g }, e)),
          (f[3] = g),
          (f[4] = b),
          (f[5] = s))
      } else s = f[5]
      let x = s
      return (
        f[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, i.jsx)("span", {
              className: "rounded-full bg-secondary-ghost-hover px-4 py-2 font-medium text-default",
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.pendingOverview.brandInsights",
                defaultMessage: "Brand insights",
              }),
            })),
            (f[8] = a))
          : (a = f[8]),
        f[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsxs)("div", {
              className: "flex items-center gap-1",
              children: [
                a,
                (0, i.jsx)("span", {
                  className: "px-2",
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.pendingOverview.agentInsights",
                    defaultMessage: "Agent insights",
                  }),
                }),
              ],
            })),
            (f[9] = r))
          : (r = f[9]),
        f[10] !== g
          ? ((l = (0, i.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-2 text-sm text-secondary",
              children: [r, (0, i.jsx)(sK, { period: g, onPeriodChange: m })],
            })),
            (f[10] = g),
            (f[11] = l))
          : (l = f[11]),
        f[12] !== p || f[13] !== g || f[14] !== x
          ? ((o = (0, i.jsx)(ir.BusinessInsightsMetrics, { isEcommerce: p, state: "empty", points: x, period: g })),
            (f[12] = p),
            (f[13] = g),
            (f[14] = x),
            (f[15] = o))
          : (o = f[15]),
        f[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, i.jsx)("h3", {
              className: "text-card-title",
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.pendingOverview.discoveryTopics",
                defaultMessage: "Top 5 discovery topics",
              }),
            })),
            (f[16] = c))
          : (c = f[16]),
        f[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, i.jsx)(ii.t, {
              variant: "outlinedLarge",
              dividers: !1,
              children: (0, i.jsxs)("div", {
                className: "p-6",
                children: [
                  c,
                  (0, i.jsx)("div", {
                    className: "flex min-h-64 items-center justify-center",
                    children: (0, i.jsx)(ir.k, {}),
                  }),
                ],
              }),
            })),
            (f[17] = u))
          : (u = f[17]),
        f[18] !== h || f[19] !== l || f[20] !== o
          ? ((d = (0, i.jsxs)("div", { className: "flex flex-col gap-8", children: [h, l, o, u] })),
            (f[18] = h),
            (f[19] = l),
            (f[20] = o),
            (f[21] = d))
          : (d = f[21]),
        d
      )
    }
    function ns() {
      return new Date()
    }
    var ni = s("ZmGv")
    function nn() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ti.W, {
              icon: (0, i.jsx)("img", { src: il, alt: "", width: 28, height: 28, className: "shrink-0 self-center" }),
              title: (0, i.jsx)(ey.A, {
                id: "businessProfiles.placesPublicationPaused.title",
                defaultMessage: "Your new profile won\u2019t appear in ChatGPT results yet",
              }),
              content: (0, i.jsx)(ey.A, {
                id: "businessProfiles.placesPublicationPaused.description",
                defaultMessage:
                  "We\u2019re gradually rolling out this experience to different types of businesses. It\u2019ll be available for your business soon.",
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    var na = s("mVBX"),
      nr = s("NFGs"),
      nl = s.n(nr)
    let no = new Map([
      ["failed", "issues"],
      ["completed_with_errors", "issues"],
      ["scanning", "processing"],
      ["received", "processing"],
      ["processing", "processing"],
      ["completed", "healthy"],
    ])
    function nc(e) {
      let t,
        s = (0, n.c)(4),
        { profileId: a, adminView: r } = e,
        { accountId: l } = (0, eS.As)(),
        o = r?.accountId ?? l
      return (
        s[0] !== r || s[1] !== a || s[2] !== o
          ? ((t =
              null == o
                ? null
                : (0, i.jsx)(nu, { accountId: o, profileId: a, adminView: r }, `${o}:${r?.userId ?? "owner"}:${a}`)),
            (s[0] = r),
            (s[1] = a),
            (s[2] = o),
            (s[3] = t))
          : (t = s[3]),
        t
      )
    }
    function nu(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c = (0, n.c)(20),
        { accountId: u, profileId: d, adminView: f } = e,
        h = (0, ev.A)(),
        p = (0, eh.jE)()
      c[0] !== u || c[1] !== f || c[2] !== d || c[3] !== p
        ? ((t = () => ({
            subscribe: (e) =>
              p.getQueryCache().subscribe((t) => {
                let { query: s } = t,
                  i = s.queryKey
                "business-profiles" === i[0] &&
                  i[1] === u &&
                  ((i[2] === d &&
                    ("product-feeds" === i[3] || "feed-connection-summaries" === i[3] || "uploads" === i[4])) ||
                    (null == f && 3 === i.length && "product-feeds" === i[2])) &&
                  e()
              }),
            getSnapshot: () =>
              (function (e, t, s, i) {
                let n = ["business-profiles", t, s],
                  a = (0, eY.Ot)(i),
                  r = Date.now() - 7776e6,
                  l = e.getQueriesData({
                    queryKey: [...n, "product-feeds"],
                    predicate: (e) => e.queryKey.length === 5 + a.length && a.every((t, s) => e.queryKey[s + 5] === t),
                  }),
                  o = new Map(),
                  c = null,
                  u = !1
                for (let t = 0; t < l.length; t++) {
                  let t = l.find(([e]) => e[4] === c)
                  if (null == t) break
                  if (e.getQueryState(t[0])?.error != null) return "error"
                  let s = t[1]
                  if (null == s) break
                  for (let e of s.items) o.set(e.feed_id, e)
                  if (null == s.next_cursor) {
                    u = !0
                    break
                  }
                  c = s.next_cursor
                }
                if (null == i && l.find(([e]) => null == e[4])?.[1] == null) {
                  let i = e.getQueryData(["business-profiles", t, "product-feeds"])
                  for (let e of i?.pages.filter((e) => e.profileId === s) ?? []) {
                    if (e.accessDenied) return "error"
                    for (let t of e.items) t.business_profile_id !== s || t.archived || o.set(t.feed_id, t)
                    u = null == e.nextCursor
                  }
                }
                let d = e.getQueriesData({
                    queryKey: [...n, "feed-connection-summaries"],
                    predicate: (e) => e.queryKey.length === 5 + a.length && a.every((t, s) => e.queryKey[s + 5] === t),
                  }),
                  f = new Map()
                for (let [t, s] of d) {
                  let {
                      error: i,
                      isInvalidated: n,
                      dataUpdatedAt: a = 0,
                      errorUpdatedAt: l = 0,
                    } = e.getQueryState(t) ?? {},
                    c = Math.max(a, l),
                    u = null != i
                  for (let e of u && Array.isArray(t[4])
                    ? t[4].flatMap((e) => {
                        let t = "string" == typeof e ? o.get(e) : void 0
                        return null == t ? [] : [t]
                      })
                    : (s ?? [])) {
                    let t = o.get(e.feed_id)
                    if (null == t || t.archived || e.archived || (f.get(e.feed_id)?.updatedAt ?? -1) > c) continue
                    let { latest_upload_at: s, latest_upload_status: i, status: a } = e.connection_status ?? {}
                    ;(n || "unknown" === a ? (i = void 0) : null != s && Date.parse(s) < r && (i = null),
                      f.set(e.feed_id, { status: i, uploadedAt: s, updatedAt: c, hasError: u }))
                  }
                }
                let h = (function (e, t, s) {
                  if (0 === t.size) return null
                  let i = [...t.values()]
                  if (i.some(({ hasError: e }) => e)) return "error"
                  let n =
                      s && [...e.values()].filter((e) => !e.archived).every((e) => t.get(e.feed_id)?.status !== void 0)
                        ? i.filter(({ status: e }) => null != e)
                        : [],
                    a = nl()(n, ({ uploadedAt: e }) => (null == e ? -1 / 0 : Date.parse(e))),
                    r = null != a && n.every(({ uploadedAt: e }) => null != e) ? [a] : n,
                    [l] = r
                  if (l?.status == null) return null
                  let o = no.get(l.status)
                  return null != o && r.every(({ status: e }) => null != e && no.get(e) === o) ? o : null
                })(o, f, u)
                if (null != h) return h
                let p = [],
                  g = !1
                for (let t of o.values()) {
                  if (t.archived) continue
                  let {
                    error: s,
                    isInvalidated: i,
                    data: r,
                  } = e.getQueryState([...n, t.feed_id, "uploads", 90, ...a]) ?? {}
                  if (null != s) return "error"
                  if (i || null == r) {
                    g = !0
                    continue
                  }
                  ;((g = g || !0 === r.truncated), p.push(...(r.uploads ?? [])))
                }
                if (g || !u) return null
                let m = nl()(
                  p.filter(({ uploaded_at: e }) => Date.parse(e) >= r),
                  ({ uploaded_at: e }) => Date.parse(e),
                )
                return null == m ? null : (no.get(m.status) ?? "healthy")
              })(p, u, d, f),
          })),
          (c[0] = u),
          (c[1] = f),
          (c[2] = d),
          (c[3] = p),
          (c[4] = t))
        : (t = c[4])
      let [g] = (0, ex.useState)(t),
        m = (0, ex.useSyncExternalStore)(g.subscribe, g.getSnapshot, nd)
      if (null == m) return null
      let _ = "error" === m || "issues" === m ? "size-2 shrink-0" : "grid size-4 shrink-0 place-items-center"
      return (
        c[5] !== m || c[6] !== h
          ? ((s = h.formatMessage(
              {
                id: "businessProfiles.products.feedHealth",
                defaultMessage:
                  "{health, select, error {Feed health: History unavailable} issues {Feed health: Upload issues} checking {Feed health: Checking\u2026} processing {Feed health: In progress} other {Feed health: Healthy}}",
              },
              { health: m },
            )),
            (c[5] = m),
            (c[6] = h),
            (c[7] = s))
          : (s = c[7]),
        c[8] !== m
          ? ((a =
              "error" === m || "issues" === m
                ? (0, i.jsx)("span", { className: "block size-2 rounded-full bg-orange" })
                : null),
            (c[8] = m),
            (c[9] = a))
          : (a = c[9]),
        c[10] !== m
          ? ((r = "processing" === m ? (0, i.jsx)(eM.y, { as: "span", className: "size-4" }) : null),
            (c[10] = m),
            (c[11] = r))
          : (r = c[11]),
        c[12] !== m
          ? ((l = "healthy" === m ? (0, i.jsx)("span", { className: "block size-2 rounded-full bg-green" }) : null),
            (c[12] = m),
            (c[13] = l))
          : (l = c[13]),
        c[14] !== _ || c[15] !== s || c[16] !== a || c[17] !== r || c[18] !== l
          ? ((o = (0, i.jsxs)("span", { className: _, role: "img", "aria-label": s, children: [a, r, l] })),
            (c[14] = _),
            (c[15] = s),
            (c[16] = a),
            (c[17] = r),
            (c[18] = l),
            (c[19] = o))
          : (o = c[19]),
        o
      )
    }
    function nd() {
      return null
    }
    var nf = s("I3dv"),
      nh = s("LQE8"),
      np = s("V8uZ"),
      ng = s("X16R"),
      nm = s("Uvab"),
      n_ = s("Bzbu"),
      nb = s("x5X9"),
      nx = s("ZEZM")
    function ny(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f = (0, n.c)(44),
        { accountId: h, manager: p, purpose: g, verifyAction: m, children: _ } = e,
        b = void 0 === g ? "edit" : g,
        x = (0, eh.jE)(),
        [y, v] = (0, ex.useState)(null),
        w = p.profile.business_profile_id
      if (f[0] !== h || f[1] !== w || f[2] !== b || f[3] !== x) {
        let e = (0, it.o)(x, h, w)
        ;((t = (0, tC.d)(h, w, e, b)), (f[0] = h), (f[1] = w), (f[2] = b), (f[3] = x), (f[4] = t))
      } else t = f[4]
      let A = t,
        j = null == y
      f[5] !== A || f[6] !== j
        ? ((s = { ...A, staleTime: A.staleTime, enabled: j }), (f[5] = A), (f[6] = j), (f[7] = s))
        : (s = f[7])
      let { data: S, fetchStatus: C, isError: E } = (0, ep.I)(s),
        k = S?.status === "approved" && !E && ("edit" === b || "idle" === C)
      ;(null != y && k && v(null),
        f[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, i.jsx)(ey.A, {
              id: "businessProfiles.overviewVerification.description",
              defaultMessage:
                "Verify to edit your business info. If you qualify, you have 30 days to verify after you first publish an unchanged Agent Builder draft.",
            })),
            (f[8] = a))
          : (a = f[8]))
      let N = a
      if ("add-products" === b) {
        let e
        ;(f[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ey.A, {
              id: "businessProfiles.productsVerification.description",
              defaultMessage: "Verify your identity with a government-issued ID to upload products to ChatGPT.",
            })),
            (f[9] = e))
          : (e = f[9]),
          (N = e))
      } else if (S?.status === "declined" && !E) {
        let e
        ;(f[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ey.A, { ...nb.e.declinedDescription })), (f[10] = e))
          : (e = f[10]),
          (N = e))
      }
      let I = !E && S?.status === "declined" && S.can_verify ? S.challenge_id : null,
        P = null != I ? "headerUpsell" : "beaconAction",
        M = m?.busy
      ;(f[11] !== I || f[12] !== m
        ? ((r = () => {
            m?.busy || (null != m ? m.onOpen(I ?? void 0) : v(null == I ? {} : { retryChallengeId: I }))
          }),
          (f[11] = I),
          (f[12] = m),
          (f[13] = r))
        : (r = f[13]),
        f[14] !== I || f[15] !== m?.label
          ? ((l =
              null != I
                ? (0, i.jsx)(ey.A, { ...nb.e.retryAction })
                : (m?.label ??
                  (0, i.jsx)(ey.A, { id: "businessProfiles.overviewVerification.verify", defaultMessage: "Verify" }))),
            (f[14] = I),
            (f[15] = m?.label),
            (f[16] = l))
          : (l = f[16]),
        f[17] !== P || f[18] !== M || f[19] !== r || f[20] !== l
          ? ((o = (0, i.jsx)(eE.$, {
              type: "button",
              size: P,
              radius: "full",
              color: "primary",
              "aria-haspopup": "dialog",
              "aria-disabled": M,
              onClick: r,
              children: l,
            })),
            (f[17] = P),
            (f[18] = M),
            (f[19] = r),
            (f[20] = l),
            (f[21] = o))
          : (o = f[21]))
      let T = o,
        O = null
      if (null != I) {
        let e, t, s
        ;(f[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(eN.I, { asset: n_.b, className: "size-6 shrink-0" })), (f[22] = e))
          : (e = f[22]),
          f[23] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsxs)("div", {
                className: "flex min-w-0 flex-1 flex-col gap-1.5",
                children: [
                  (0, i.jsx)("h3", {
                    className: "font-semibold",
                    children: (0, i.jsx)(ey.A, { ...nb.e.businessDeclined }),
                  }),
                  (0, i.jsx)("p", { children: (0, i.jsx)(ey.A, { ...nb.e.declinedDescription }) }),
                ],
              })),
              (f[23] = t))
            : (t = f[23]),
          f[24] !== T
            ? ((s = (0, i.jsxs)("aside", {
                className: `${nx.A.verificationWarning} flex min-h-20 w-full items-center gap-3 rounded-2xl border border-(--business-verification-warning-border) bg-(--business-verification-warning-bg) p-4 text-sm leading-5 tracking-[-0.15px] text-(--business-verification-warning-text)`,
                children: [e, t, T],
              })),
              (f[24] = T),
              (f[25] = s))
            : (s = f[25]),
          (O = s))
      } else if (E || (null != S && "approved" !== S.status)) {
        let e, t, s
        ;(f[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)("img", { src: il, alt: "", width: 28, height: 28, className: "shrink-0 self-center" })),
            (f[26] = e))
          : (e = f[26]),
          f[27] !== b
            ? ((t =
                "add-products" === b
                  ? (0, i.jsx)(ey.A, {
                      id: "businessProfiles.productsVerification.title",
                      defaultMessage: "Complete verification to upload your products",
                    })
                  : (0, i.jsx)(ey.A, {
                      id: "businessProfiles.overviewVerification.title",
                      defaultMessage: "Verify your identity with a government-issued ID",
                    })),
              (f[27] = b),
              (f[28] = t))
            : (t = f[28]),
          f[29] !== T || f[30] !== N || f[31] !== t
            ? ((s = (0, i.jsx)(ti.W, { icon: e, title: t, content: N, customCtas: T })),
              (f[29] = T),
              (f[30] = N),
              (f[31] = t),
              (f[32] = s))
            : (s = f[32]),
          (O = s))
      }
      return (
        f[33] !== k || f[34] !== O || f[35] !== _
          ? ((c = null == _ ? O : _({ approved: k, banner: O })), (f[33] = k), (f[34] = O), (f[35] = _), (f[36] = c))
          : (c = f[36]),
        f[37] !== p || f[38] !== b || f[39] !== y
          ? ((u =
              null != y &&
              (0, i.jsx)(tS.BusinessProfileVerificationEntry, {
                manager: p,
                purpose: b,
                ...y,
                onExit: () => v(null),
                loadingContent: (0, i.jsx)(i.Fragment, {}),
                loadingFallback: (0, i.jsx)(i.Fragment, {}),
                children: (0, i.jsx)(i.Fragment, {}),
              })),
            (f[37] = p),
            (f[38] = b),
            (f[39] = y),
            (f[40] = u))
          : (u = f[40]),
        f[41] !== c || f[42] !== u
          ? ((d = (0, i.jsxs)(i.Fragment, { children: [c, u] })), (f[41] = c), (f[42] = u), (f[43] = d))
          : (d = f[43]),
        d
      )
    }
    function nv(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y = (0, n.c)(44),
        { accountId: v, feed: w, onClose: A } = e,
        j = (0, eh.jE)()
      ;(y[0] !== v || y[1] !== w
        ? ((t = () =>
            eG.Request.safePost("/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/archive", {
              additionalHeaders: { "ChatGPT-Account-ID": v },
              parameters: { path: { business_profile_id: w.business_profile_id, feed_id: w.feed_id } },
              expectedErrorStatuses: [400, 401, 403, 404, 409],
            })),
          (y[0] = v),
          (y[1] = w),
          (y[2] = t))
        : (t = y[2]),
        y[3] !== v || y[4] !== w || y[5] !== A || y[6] !== j
          ? ((s = async (e) => {
              let t = ["business-profiles", v, w.business_profile_id]
              ;(await j.cancelQueries({ queryKey: t }),
                j.setQueriesData({ queryKey: [...t, "product-feeds"] }, (t) =>
                  null == t
                    ? t
                    : {
                        ...t,
                        items: t.items.map((t) => (t.feed_id === e.feed_id ? { ...t, archived: e.archived } : t)),
                      },
                ),
                j.setQueryData([...t, "feed", w.feed_id], e),
                j.invalidateQueries({ queryKey: t }),
                j.resetQueries({ queryKey: ["business-profiles", v, "product-feeds"], exact: !0 }),
                A())
            }),
            (y[3] = v),
            (y[4] = w),
            (y[5] = A),
            (y[6] = j),
            (y[7] = s))
          : (s = y[7]),
        y[8] !== t || y[9] !== s
          ? ((a = { mutationFn: t, onSuccess: s, retry: !1 }), (y[8] = t), (y[9] = s), (y[10] = a))
          : (a = y[10]))
      let { mutate: S, isPending: C, error: E } = (0, tD.n)(a),
        k = !C
      return (
        y[11] !== C || y[12] !== A
          ? ((r = (e) => {
              e || C || A()
            }),
            (y[11] = C),
            (y[12] = A),
            (y[13] = r))
          : (r = y[13]),
        y[14] !== C || y[15] !== S
          ? ((l = (e) => {
              ;(e.preventDefault(), C || S())
            }),
            (y[14] = C),
            (y[15] = S),
            (y[16] = l))
          : (l = y[16]),
        y[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsx)(eV.L3, {
              variant: "promotional",
              className: "text-heading-lg leading-7 font-semibold wrap-anywhere select-none",
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.feeds.deleteTitle",
                defaultMessage: "Archive product feed?",
              }),
            })),
            (y[17] = o))
          : (o = y[17]),
        y[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, i.jsx)(eV.rr, {
              className: "text-onboarding-body text-secondary select-none",
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.feeds.deleteDescription",
                defaultMessage:
                  "All of the products in this feed will be archived from your business in ChatGPT in 24-48 hours.",
              }),
            })),
            (y[18] = c))
          : (c = y[18]),
        y[19] !== E
          ? ((u =
              null != E &&
              (0, i.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.deleteFailed",
                  defaultMessage: "Couldn\u2019t delete this feed. Try again",
                }),
              })),
            (y[19] = E),
            (y[20] = u))
          : (u = y[20]),
        y[21] !== u
          ? ((d = (0, i.jsxs)("div", { className: "flex flex-col gap-4", children: [o, c, u] })),
            (y[21] = u),
            (y[22] = d))
          : (d = y[22]),
        y[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.confirmArchive", defaultMessage: "Yes, archive" })),
            (y[23] = f))
          : (f = y[23]),
        y[24] !== C
          ? ((h = (0, i.jsx)(sn.d, {
              className: "w-full",
              color: "dangerSolid",
              size: "promotionalAction",
              type: "submit",
              loading: C,
              disabled: C,
              children: f,
            })),
            (y[24] = C),
            (y[25] = h))
          : (h = y[25]),
        y[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.deleteCancel", defaultMessage: "Cancel" })),
            (y[26] = p))
          : (p = y[26]),
        y[27] !== C || y[28] !== A
          ? ((g = (0, i.jsx)(sn.d, {
              className: "w-full",
              color: "ghostSecondary",
              size: "promotionalLink",
              type: "button",
              disabled: C,
              onClick: A,
              children: p,
            })),
            (y[27] = C),
            (y[28] = A),
            (y[29] = g))
          : (g = y[29]),
        y[30] !== h || y[31] !== g
          ? ((m = (0, i.jsxs)(tO.Es, { className: "flex-col", children: [h, g] })),
            (y[30] = h),
            (y[31] = g),
            (y[32] = m))
          : (m = y[32]),
        y[33] !== d || y[34] !== m
          ? ((_ = (0, i.jsxs)("div", {
              className: "flex flex-col gap-8 p-6 pt-14 text-center sm:p-10",
              children: [d, m],
            })),
            (y[33] = d),
            (y[34] = m),
            (y[35] = _))
          : (_ = y[35]),
        y[36] !== _ || y[37] !== l
          ? ((b = (0, i.jsx)(tO.R4, { as: "form", variant: "chatgpt", onSubmit: l, children: _ })),
            (y[36] = _),
            (y[37] = l),
            (y[38] = b))
          : (b = y[38]),
        y[39] !== C || y[40] !== b || y[41] !== k || y[42] !== r
          ? ((x = (0, i.jsx)(eV.lG, {
              open: !0,
              variant: "centeredText",
              size: "feature",
              showDialogClose: k,
              shouldIgnoreClickOutside: C,
              onOpenChange: r,
              children: b,
            })),
            (y[39] = C),
            (y[40] = b),
            (y[41] = k),
            (y[42] = r),
            (y[43] = x))
          : (x = y[43]),
        x
      )
    }
    var nw = s("VPzX"),
      nA = s("NXhR"),
      nj = s("okCa"),
      nS = s("msRV")
    function nC(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c = (0, n.c)(12)
      c[0] !== e
        ? (({ allowSharing: t, onManageAdAccounts: a, ...s } = e), (c[0] = e), (c[1] = t), (c[2] = s), (c[3] = a))
        : ((t = c[1]), (s = c[2]), (a = c[3]))
      let [u, d] = (0, ex.useState)(!1),
        f = (0, ex.useRef)(null)
      return (
        c[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsx)(sn.d, {
              ref: f,
              color: "outlineGhost",
              size: "beaconAction",
              radius: "full",
              type: "button",
              onClick: () => d(!0),
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.feeds.sharing.manage",
                defaultMessage: "Manage shared feeds",
              }),
            })),
            (c[4] = r))
          : (r = c[4]),
        c[5] !== t || c[6] !== s || c[7] !== a || c[8] !== u
          ? ((l =
              u &&
              (0, i.jsx)(
                nE,
                { authority: s, allowSharing: t, onClose: () => d(!1), onManageAdAccounts: a, returnFocusRef: f },
                JSON.stringify([s.accountId, s.profileId, s.userId]),
              )),
            (c[5] = t),
            (c[6] = s),
            (c[7] = a),
            (c[8] = u),
            (c[9] = l))
          : (l = c[9]),
        c[10] !== l ? ((o = (0, i.jsxs)(i.Fragment, { children: [r, l] })), (c[10] = l), (c[11] = o)) : (o = c[11]),
        o
      )
    }
    function nE(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w,
        A,
        j,
        S,
        C,
        E,
        k,
        N,
        I,
        P,
        M,
        T,
        O,
        R,
        D,
        L,
        F,
        U,
        B,
        q,
        H,
        Y,
        G,
        z,
        W,
        $,
        V,
        K,
        Q,
        X,
        Z,
        J,
        ee,
        et = (0, n.c)(188),
        { authority: es, allowSharing: ei, onClose: en, onManageAdAccounts: ea, returnFocusRef: er } = e,
        el = (0, ev.A)(),
        eo = (0, ex.useId)(),
        ec = (0, ex.useId)(),
        eu = (0, ex.useId)()
      et[0] !== es ? ((t = (0, nS.zl)(es)), (et[0] = es), (et[1] = t)) : (t = et[1])
      let ed = t,
        ef = (0, eh.jE)(),
        { data: eg, error: em, isFetching: e_, isPending: eb, refetch: ew } = (0, ep.I)(ed),
        [eA, ej] = (0, ex.useState)("shared"),
        eS = eg?.has_linked_account,
        eC = eS ?? !!eg?.feeds.length,
        eE = ei && eC,
        ek = eE ? eA : "shared",
        eN = "add" === ek,
        [eI, eP] = (0, ex.useState)(),
        [eM, eO] = (0, ex.useState)(""),
        [eR, eD] = (0, ex.useState)(),
        [eL, eF] = (0, ex.useState)(),
        eU = eL?.feed,
        eB = (0, ex.useRef)(!1)
      ;(et[2] !== es ? ((s = (e) => (0, nS.IB)(es, e)), (et[2] = es), (et[3] = s)) : (s = et[3]),
        et[4] !== es || et[5] !== ed || et[6] !== ef
          ? ((a = async (e, t, s) => {
              let i = e?.confirmedFeedIds ?? (t instanceof nS.Lv ? t.confirmedFeedIds : void 0)
              ;(i?.length &&
                (await ef.cancelQueries({ queryKey: ed.queryKey, exact: !0 }),
                ef.setQueryData(ed.queryKey, (e) => (0, nS.uS)(e, s, i))),
                "remove" === s.action && e?.unavailableCount === 0
                  ? eF(void 0)
                  : "share" === s.action &&
                    i?.length &&
                    eD((e) => {
                      if (e?.accountId !== s.ad_account_id || e.connectionRevision !== s.expected_connection_revision)
                        return e
                      let t = new Map(e.sourceRevisions)
                      for (let e of i) t.delete(e)
                      return t.size > 0 ? { ...e, sourceRevisions: t } : void 0
                    }))
              let n = ["business-profiles", es.accountId, es.profileId]
              await Promise.all([
                ef.invalidateQueries({ queryKey: ed.queryKey }),
                ef.invalidateQueries({ queryKey: [...n, "product-feeds"] }),
                ef.invalidateQueries({ queryKey: [...n, "feed-connection-summaries"] }),
              ])
            }),
            (et[4] = es),
            (et[5] = ed),
            (et[6] = ef),
            (et[7] = a))
          : (a = et[7]),
        et[8] !== s || et[9] !== a
          ? ((r = { mutationFn: s, onSettled: a, retry: !1 }), (et[8] = s), (et[9] = a), (et[10] = r))
          : (r = et[10]))
      let { mutate: eq, isPending: eH, error: eY, data: eG, reset: eW } = (0, tD.n)(r)
      if (
        et[11] !== ek ||
        et[12] !== ei ||
        et[13] !== eE ||
        et[14] !== eg?.feeds ||
        et[15] !== em ||
        et[16] !== eU ||
        et[17] !== el ||
        et[18] !== e_ ||
        et[19] !== eb ||
        et[20] !== eS ||
        et[21] !== eq ||
        et[22] !== eG?.unavailableCount ||
        et[23] !== en ||
        et[24] !== ea ||
        et[25] !== ew ||
        et[26] !== eL ||
        et[27] !== eW ||
        et[28] !== er ||
        et[29] !== eY ||
        et[30] !== eH ||
        et[31] !== eM ||
        et[32] !== eo ||
        et[33] !== eI ||
        et[34] !== eR ||
        et[35] !== eN ||
        et[36] !== eu
      ) {
        let e,
          t,
          s,
          n,
          a,
          r,
          Y,
          G = new Map()
        for (let e of eg?.feeds ?? []) {
          if (!ei && !e.already_shared) continue
          let t = G.get(e.ad_account_id) ?? new Map()
          ;(t.set(e.feed_id, e), G.set(e.ad_account_id, t))
        }
        et[73] !== eN
          ? ((e = function (e) {
              return eN ? !e.already_shared : e.already_shared
            }),
            (et[73] = eN),
            (et[74] = e))
          : (e = et[74])
        let z = e
        et[75] !== z
          ? ((t = (e) => {
              let [t, s] = e
              return {
                id: t,
                name: s.values().next().value?.ad_account_name ?? t,
                hasFeedsInTab: Array.from(s.values()).some(z),
              }
            }),
            (et[75] = z),
            (et[76] = t))
          : (t = et[76])
        let W = Array.from(G, t),
          $ = nR(W.map(nT)),
          V = W.filter(nM).map((e) => {
            let { id: t, name: s } = e,
              i = $.has(s)
            return {
              id: t,
              showId: i,
              label:
                i && s !== t
                  ? el.formatMessage(
                      {
                        id: "businessProfiles.feeds.sharing.duplicateAccountName",
                        defaultMessage: "{accountName} ({accountId})",
                      },
                      { accountName: s, accountId: t },
                    )
                  : s,
            }
          }),
          K = 1 === V.length ? V[0] : void 0,
          Q = K ?? V.find((e) => e.id === eI),
          X = Q?.id,
          Z = Q?.showId ? Q.label : void 0
        c = eL?.source ?? (eN ? Z : void 0)
        let J = G.get(X ?? ""),
          ee = Array.from(J?.values() ?? []),
          es = ee.filter(z),
          ec = el.formatMessage({ id: "businessProfiles.feeds.sharing.unnamedFeed", defaultMessage: "Unnamed feed" }),
          ed = function (e) {
            return e.display_name?.trim() || ec
          },
          ef = nR(ee.map(ed)),
          eh = function (e) {
            let t = ed(e)
            return ef.has(t)
              ? el.formatMessage(
                  { id: "businessProfiles.feeds.sharing.duplicateFeedName", defaultMessage: "{feedName} ({feedId})" },
                  { feedName: t, feedId: e.feed_id.slice(-8) },
                )
              : t
          },
          ep = es[0]?.connection_revision,
          ex = eM.trim().toLowerCase(),
          ev =
            "" === ex
              ? es
              : es.filter((e) => [ed(e), e.feed_id, e.ad_account_name].some((e) => e?.toLowerCase().includes(ex)))
        h = es.filter(nD)
        let eA = ev === es ? h : ev.filter(nD),
          eC = null != eR && eR.accountId === X && eR.connectionRevision === ep ? eR.sourceRevisions : void 0
        et[77] !== eC
          ? ((s = (e) => eC?.get(e.feed_id) === e.source_revision), (et[77] = eC), (et[78] = s))
          : (s = et[78])
        let e$ = s
        ;((_ = h.filter(e$)),
          (m =
            !eN &&
            (function (e, t) {
              if (t?.share_revision == null) return !1
              let s = e?.get(t.feed_id)
              return (
                s?.already_shared === !0 &&
                s.ad_account_id === t.ad_account_id &&
                s.connection_revision === t.connection_revision &&
                s.share_revision === t.share_revision
              )
            })(J, eU)))
        let eK = eY instanceof nS.Lv ? eY : void 0
        ;((g = eK?.cause instanceof Error ? eK.cause : eY),
          (f = eK?.confirmedFeedIds.length ?? 0),
          (H = eG?.unavailableCount),
          et[79] !== g
            ? ((n = ez.FetchError.hasStatus(g, 409) && "product_feed_share_in_use" === g.errorCode),
              (et[79] = g),
              (et[80] = n))
            : (n = et[80]),
          (p = n),
          (u = (d = null != X && !1 !== eS && !eH && !e_ && null == em) && _.length > 0))
        let eQ = null == em && !eb,
          eX = eQ && !1 === eS,
          eZ = ei && eX && null == eL,
          eJ = eQ && !eX && V.length > 0
        b = eJ && null != c
        let e1 = eQ && null == eL && !eZ && 0 === V.length,
          e2 = eE && null == eL,
          e0 = `${eu}-${ek}`,
          e6 = `${eu}-${eN ? "shared" : "add"}`
        et[81] !== ek || et[82] !== eL || et[83] !== eW || et[84] !== eH
          ? ((a = function (e) {
              e === ek || eH || null != eL || (ej(e), eP(void 0), eO(""), eD(void 0), eW())
            }),
            (et[81] = ek),
            (et[82] = eL),
            (et[83] = eW),
            (et[84] = eH),
            (et[85] = a))
          : (a = et[85])
        let e3 = a,
          e7 = function (e) {
            eN && d && null != X && null != ep && eD({ accountId: X, connectionRevision: ep, sourceRevisions: e })
          }
        ;((y = function (e) {
          let t = e[0]?.connection_revision
          !eN ||
            !d ||
            null == X ||
            null == t ||
            e.some((e) => e.ad_account_id !== X || e.connection_revision !== t || !nD(e)) ||
            eq({
              action: "share",
              ad_account_id: X,
              expected_connection_revision: t,
              feed_ids: e.map(nP),
              expected_source_revisions: Object.fromEntries(e.map(nI)),
            })
        }),
          (x = function (e) {
            d &&
              m &&
              null != e.share_revision &&
              eq({
                action: "remove",
                ad_account_id: e.ad_account_id,
                expected_connection_revision: e.connection_revision,
                expected_share_revision: e.share_revision,
                feed_ids: [e.feed_id],
              })
          }),
          (o = eV.lG),
          (P = !0),
          (M = "feature"),
          (T = !eH),
          (O = eH),
          et[86] !== er
            ? ((R = {
                onCloseAutoFocus: (e) => {
                  ;(e.preventDefault(), eB.current || er.current?.focus())
                },
              }),
              (et[86] = er),
              (et[87] = R))
            : (R = et[87]),
          et[88] !== en || et[89] !== eH
            ? ((D = (e) => {
                e || eH || en()
              }),
              (et[88] = en),
              (et[89] = eH),
              (et[90] = D))
            : (D = et[90]),
          (l = tO.R4),
          (k = "viewport"),
          et[91] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, i.jsx)(eV.L3, {
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.sharing.manageTitle",
                  defaultMessage: "Shared product feeds",
                }),
              })),
              (et[91] = r))
            : (r = et[91]),
          et[92] !== ek || et[93] !== el || et[94] !== eH || et[95] !== e3 || et[96] !== e2 || et[97] !== eu
            ? ((Y =
                e2 &&
                (0, i.jsx)("fieldset", {
                  className: "min-w-0",
                  disabled: eH,
                  children: (0, i.jsx)(eT.t, {
                    ariaLabel: el.formatMessage({
                      id: "businessProfiles.feeds.sharing.tabs",
                      defaultMessage: "Feed sharing options",
                    }),
                    variant: "pill",
                    selectedKey: ek,
                    onSelect: e3,
                    tabs: [
                      {
                        key: "shared",
                        panelId: `${eu}-shared`,
                        name: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.feeds.sharing.sharedTab",
                          defaultMessage: "Shared feeds",
                        }),
                      },
                      {
                        key: "add",
                        panelId: `${eu}-add`,
                        name: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.feeds.sharing.open",
                          defaultMessage: "Add from Ads Manager",
                        }),
                      },
                    ],
                  }),
                })),
              (et[92] = ek),
              (et[93] = el),
              (et[94] = eH),
              (et[95] = e3),
              (et[96] = e2),
              (et[97] = eu),
              (et[98] = Y))
            : (Y = et[98]),
          et[99] !== Y
            ? ((N = (0, i.jsxs)("div", { className: "flex flex-col gap-4 px-6 pt-6", children: [r, Y] })),
              (et[99] = Y),
              (et[100] = N))
            : (N = et[100]),
          et[101] !== e6 || et[102] !== e2
            ? ((I = e2 && (0, i.jsx)("div", { hidden: !0, role: "tabpanel", id: e6, "aria-labelledby": `${e6}-tab` })),
              (et[101] = e6),
              (et[102] = e2),
              (et[103] = I))
            : (I = et[103]),
          (L = "flex flex-col gap-4 px-6 pt-4 pb-6"),
          (F = e2 ? "tabpanel" : void 0),
          (U = e2 ? e0 : void 0),
          (B = e2 ? `${e0}-tab` : void 0),
          (q = e2 ? 0 : void 0),
          et[104] !== eN
            ? ((v = (0, i.jsx)(eV.rr, {
                className: "text-sm text-secondary",
                children: eN
                  ? (0, i.jsx)(ey.A, {
                      id: "businessProfiles.feeds.sharing.description",
                      defaultMessage:
                        "Share products with this business in ChatGPT. Manage the original feed and its updates in Ads Manager.",
                    })
                  : (0, i.jsx)(ey.A, {
                      id: "businessProfiles.feeds.sharing.manageDescription",
                      defaultMessage: "Review and remove feeds shared with this business.",
                    }),
              })),
              (et[104] = eN),
              (et[105] = v))
            : (v = et[105]),
          et[106] !== em || et[107] !== ew
            ? ((w = null != em && (0, i.jsx)(ix.AB, { error: em, onRetry: () => void ew() })),
              (et[106] = em),
              (et[107] = ew),
              (et[108] = w))
            : (w = et[108]),
          et[109] !== em || et[110] !== eb
            ? ((A =
                null == em &&
                eb &&
                (0, i.jsx)("p", {
                  role: "status",
                  className: "text-sm text-secondary",
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.sharing.loading",
                    defaultMessage: "Loading available feeds\u2026",
                  }),
                })),
              (et[109] = em),
              (et[110] = eb),
              (et[111] = A))
            : (A = et[111]),
          et[112] !== en || et[113] !== ea || et[114] !== eZ
            ? ((j =
                eZ &&
                (0, i.jsxs)("div", {
                  className: "flex flex-col items-start gap-2",
                  children: [
                    (0, i.jsx)("p", {
                      className: "text-sm text-secondary",
                      children: (0, i.jsx)(ey.A, {
                        id: "businessProfiles.feeds.sharing.linkRequired",
                        defaultMessage: "Link an ad account to share feeds.",
                      }),
                    }),
                    null != ea &&
                      (0, i.jsx)(sn.d, {
                        type: "button",
                        color: "outlineGhost",
                        onClick: () => {
                          ;((eB.current = !0), en(), ea())
                        },
                        children: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.adAccounts.manageTitle",
                          defaultMessage: "Manage ad accounts",
                        }),
                      }),
                  ],
                })),
              (et[112] = en),
              (et[113] = ea),
              (et[114] = eZ),
              (et[115] = j))
            : (j = et[115]),
          et[116] !== e1 || et[117] !== eN
            ? ((S =
                e1 &&
                (0, i.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: eN
                    ? (0, i.jsx)(ey.A, {
                        id: "businessProfiles.feeds.sharing.empty",
                        defaultMessage: "No feeds are available to share.",
                      })
                    : (0, i.jsx)(ey.A, {
                        id: "businessProfiles.feeds.sharing.noActiveShares",
                        defaultMessage: "No active feed shares.",
                      }),
                })),
              (et[116] = e1),
              (et[117] = eN),
              (et[118] = S))
            : (S = et[118]),
          (C =
            eQ &&
            null != eL &&
            (m
              ? (0, i.jsx)("p", {
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.sharing.confirmRemoval",
                    defaultMessage:
                      "Remove {feedName} from this business in ChatGPT? The feed will still be available in Ads Manager.",
                    values: { feedName: eL.label },
                  }),
                })
              : (0, i.jsx)("p", {
                  role: "alert",
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.sharing.removalChanged",
                    defaultMessage: "This feed share changed. Cancel and review it again.",
                  }),
                }))),
          (E =
            eJ &&
            null == eU &&
            (0, i.jsxs)(i.Fragment, {
              children: [
                null != K && (0, i.jsx)("p", { className: "text-sm text-secondary", children: K.label }),
                V.length > 1 &&
                  (0, i.jsxs)("label", {
                    className: "flex flex-col gap-2 text-sm font-medium",
                    children: [
                      (0, i.jsx)(ey.A, {
                        id: "businessProfiles.feeds.sharing.adAccount",
                        defaultMessage: "Ad account",
                      }),
                      (0, i.jsxs)("select", {
                        className:
                          "h-10 w-full appearance-auto rounded-lg border border-default bg-surface px-3 font-normal",
                        value: X ?? "",
                        disabled: eH,
                        onChange: (e) => {
                          ;(eP(e.currentTarget.value), eD(void 0), eW())
                        },
                        children: [
                          (0, i.jsx)("option", {
                            value: "",
                            children: (0, i.jsx)(ey.A, {
                              id: "businessProfiles.feeds.sharing.chooseAccount",
                              defaultMessage: "Choose an ad account",
                            }),
                          }),
                          V.map(nN),
                        ],
                      }),
                    ],
                  }),
                es.length > 0 &&
                  (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)(nj.s, {
                        id: eo,
                        inputRole: "searchbox",
                        label: el.formatMessage({
                          id: "businessProfiles.feeds.sharing.searchLabel",
                          defaultMessage: "Search feeds",
                        }),
                        placeholder: el.formatMessage({
                          id: "businessProfiles.feeds.sharing.searchPlaceholder",
                          defaultMessage: "Search feeds",
                        }),
                        searchQuery: eM,
                        onSearchQueryChange: eO,
                        variant: "settings-dialog",
                      }),
                      h.length > 0 &&
                        (0, i.jsxs)("div", {
                          className: "flex flex-wrap gap-2",
                          children: [
                            (0, i.jsx)(sn.d, {
                              type: "button",
                              color: "outlineGhost",
                              size: "actionSm",
                              disabled: !d || eA.every(e$),
                              onClick: () => e7(new Map([...(eC ?? []), ...eA.map(nk)])),
                              children:
                                "" === ex
                                  ? (0, i.jsx)(ey.A, {
                                      id: "businessProfiles.feeds.sharing.selectAll",
                                      defaultMessage: "Select all eligible feeds",
                                    })
                                  : (0, i.jsx)(ey.A, {
                                      id: "businessProfiles.feeds.sharing.selectMatches",
                                      defaultMessage: "Select matching eligible feeds",
                                    }),
                            }),
                            (0, i.jsx)(sn.d, {
                              type: "button",
                              color: "outlineGhost",
                              size: "actionSm",
                              disabled: !u,
                              onClick: () => eD(void 0),
                              children: (0, i.jsx)(ey.A, {
                                id: "businessProfiles.feeds.sharing.clearSelection",
                                defaultMessage: "Clear selection",
                              }),
                            }),
                          ],
                        }),
                      ev.length > 0
                        ? (0, i.jsx)("ul", {
                            className: "divide-default flex flex-col divide-y border-y border-default",
                            children: ev.map((e) =>
                              (0, i.jsx)(
                                nO,
                                {
                                  feed: e,
                                  feedName: eh(e),
                                  disabled: !d,
                                  selected: e$(e),
                                  onSelectionChange: (t) => {
                                    let s = new Map(eC)
                                    ;(t ? s.set(e.feed_id, e.source_revision) : s.delete(e.feed_id), e7(s))
                                  },
                                  onRemove: () => {
                                    ;(eW(), eF({ feed: e, label: eh(e), source: Z }))
                                  },
                                },
                                e.feed_id,
                              ),
                            ),
                          })
                        : (0, i.jsx)("p", {
                            role: "status",
                            className: "text-sm text-secondary",
                            children: (0, i.jsx)(ey.A, {
                              id: "businessProfiles.feeds.sharing.noSearchMatches",
                              defaultMessage: "No feeds match your search.",
                            }),
                          }),
                    ],
                  }),
              ],
            })),
          (et[11] = ek),
          (et[12] = ei),
          (et[13] = eE),
          (et[14] = eg?.feeds),
          (et[15] = em),
          (et[16] = eU),
          (et[17] = el),
          (et[18] = e_),
          (et[19] = eb),
          (et[20] = eS),
          (et[21] = eq),
          (et[22] = eG?.unavailableCount),
          (et[23] = en),
          (et[24] = ea),
          (et[25] = ew),
          (et[26] = eL),
          (et[27] = eW),
          (et[28] = er),
          (et[29] = eY),
          (et[30] = eH),
          (et[31] = eM),
          (et[32] = eo),
          (et[33] = eI),
          (et[34] = eR),
          (et[35] = eN),
          (et[36] = eu),
          (et[37] = l),
          (et[38] = o),
          (et[39] = c),
          (et[40] = u),
          (et[41] = d),
          (et[42] = f),
          (et[43] = h),
          (et[44] = p),
          (et[45] = g),
          (et[46] = m),
          (et[47] = _),
          (et[48] = b),
          (et[49] = x),
          (et[50] = y),
          (et[51] = v),
          (et[52] = w),
          (et[53] = A),
          (et[54] = j),
          (et[55] = S),
          (et[56] = C),
          (et[57] = E),
          (et[58] = k),
          (et[59] = N),
          (et[60] = I),
          (et[61] = P),
          (et[62] = M),
          (et[63] = T),
          (et[64] = O),
          (et[65] = R),
          (et[66] = D),
          (et[67] = L),
          (et[68] = F),
          (et[69] = U),
          (et[70] = B),
          (et[71] = q),
          (et[72] = H))
      } else
        ((l = et[37]),
          (o = et[38]),
          (c = et[39]),
          (u = et[40]),
          (d = et[41]),
          (f = et[42]),
          (h = et[43]),
          (p = et[44]),
          (g = et[45]),
          (m = et[46]),
          (_ = et[47]),
          (b = et[48]),
          (x = et[49]),
          (y = et[50]),
          (v = et[51]),
          (w = et[52]),
          (A = et[53]),
          (j = et[54]),
          (S = et[55]),
          (C = et[56]),
          (E = et[57]),
          (k = et[58]),
          (N = et[59]),
          (I = et[60]),
          (P = et[61]),
          (M = et[62]),
          (T = et[63]),
          (O = et[64]),
          (R = et[65]),
          (D = et[66]),
          (L = et[67]),
          (F = et[68]),
          (U = et[69]),
          (B = et[70]),
          (q = et[71]),
          (H = et[72]))
      return (
        et[119] !== c || et[120] !== b || et[121] !== ec
          ? ((Y =
              b &&
              (0, i.jsx)("p", {
                id: ec,
                className: "text-sm wrap-anywhere text-secondary",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.sharing.approvalSource",
                  defaultMessage: "From ad account {account}",
                  values: { account: c },
                }),
              })),
            (et[119] = c),
            (et[120] = b),
            (et[121] = ec),
            (et[122] = Y))
          : (Y = et[122]),
        et[123] !== p || et[124] !== g
          ? ((G = p
              ? (0, i.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.sharing.inUse",
                    defaultMessage:
                      "This feed is in use by an Ads campaign. Remove it from the campaign before removing the share.",
                  }),
                })
              : null != g && (0, i.jsx)(ix.AB, { error: g })),
            (et[123] = p),
            (et[124] = g),
            (et[125] = G))
          : (G = et[125]),
        et[126] !== f
          ? ((z =
              f > 0 &&
              (0, i.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.sharing.confirmedBeforeError",
                  defaultMessage:
                    "{count, plural, one {One feed change was confirmed} other {# feed changes were confirmed}} before the request stopped. Other changes are unconfirmed.",
                  values: { count: f },
                }),
              })),
            (et[126] = f),
            (et[127] = z))
          : (z = et[127]),
        et[128] !== H
          ? ((W =
              null != H &&
              H > 0 &&
              (0, i.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.sharing.partialFailure",
                  defaultMessage:
                    "{count, plural, one {One feed couldn\u2019t be updated.} other {# feeds couldn\u2019t be updated.}} Check the current feed list and try again.",
                  values: { count: H },
                }),
              })),
            (et[128] = H),
            (et[129] = W))
          : (W = et[129]),
        et[130] !== v ||
        et[131] !== w ||
        et[132] !== A ||
        et[133] !== j ||
        et[134] !== S ||
        et[135] !== C ||
        et[136] !== E ||
        et[137] !== Y ||
        et[138] !== G ||
        et[139] !== z ||
        et[140] !== W ||
        et[141] !== L ||
        et[142] !== F ||
        et[143] !== U ||
        et[144] !== B ||
        et[145] !== q
          ? (($ = (0, i.jsxs)("div", {
              className: L,
              role: F,
              id: U,
              "aria-labelledby": B,
              tabIndex: q,
              children: [v, w, A, j, S, C, E, Y, G, z, W],
            })),
            (et[130] = v),
            (et[131] = w),
            (et[132] = A),
            (et[133] = j),
            (et[134] = S),
            (et[135] = C),
            (et[136] = E),
            (et[137] = Y),
            (et[138] = G),
            (et[139] = z),
            (et[140] = W),
            (et[141] = L),
            (et[142] = F),
            (et[143] = U),
            (et[144] = B),
            (et[145] = q),
            (et[146] = $))
          : ($ = et[146]),
        et[147] !== eU || et[148] !== en || et[149] !== eW
          ? ((V =
              null == eU
                ? en
                : () => {
                    ;(eW(), eF(void 0))
                  }),
            (et[147] = eU),
            (et[148] = en),
            (et[149] = eW),
            (et[150] = V))
          : (V = et[150]),
        et[151] !== eU
          ? ((K =
              null == eU
                ? (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.sharing.done", defaultMessage: "Done" })
                : (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.sharing.cancelRemoval", defaultMessage: "Cancel" })),
            (et[151] = eU),
            (et[152] = K))
          : (K = et[152]),
        et[153] !== eH || et[154] !== V || et[155] !== K
          ? ((Q = (0, i.jsx)(sn.d, { color: "outlineGhost", type: "button", disabled: eH, onClick: V, children: K })),
            (et[153] = eH),
            (et[154] = V),
            (et[155] = K),
            (et[156] = Q))
          : (Q = et[156]),
        et[157] !== u ||
        et[158] !== d ||
        et[159] !== h ||
        et[160] !== eU ||
        et[161] !== m ||
        et[162] !== eH ||
        et[163] !== _ ||
        et[164] !== b ||
        et[165] !== ec ||
        et[166] !== x ||
        et[167] !== y
          ? ((X =
              null != eU
                ? (0, i.jsx)(sn.d, {
                    type: "button",
                    color: "dangerSolid",
                    "aria-describedby": b ? ec : void 0,
                    disabled: !d || !m,
                    loading: eH,
                    onClick: () => x(eU),
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.feeds.sharing.remove",
                      defaultMessage: "Remove feed",
                    }),
                  })
                : h.length > 0 &&
                  (0, i.jsx)(sn.d, {
                    type: "button",
                    color: "primary",
                    "aria-describedby": b ? ec : void 0,
                    disabled: !u,
                    loading: eH,
                    onClick: () => y(_),
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.feeds.sharing.shareSelected",
                      defaultMessage:
                        "{count, plural, =0 {Share selected feeds} one {Share # selected feed} other {Share # selected feeds}}",
                      values: { count: _.length },
                    }),
                  })),
            (et[157] = u),
            (et[158] = d),
            (et[159] = h),
            (et[160] = eU),
            (et[161] = m),
            (et[162] = eH),
            (et[163] = _),
            (et[164] = b),
            (et[165] = ec),
            (et[166] = x),
            (et[167] = y),
            (et[168] = X))
          : (X = et[168]),
        et[169] !== Q || et[170] !== X
          ? ((Z = (0, i.jsxs)(tO.Es, { children: [Q, X] })), (et[169] = Q), (et[170] = X), (et[171] = Z))
          : (Z = et[171]),
        et[172] !== l || et[173] !== k || et[174] !== N || et[175] !== I || et[176] !== $ || et[177] !== Z
          ? ((J = (0, i.jsxs)(l, { size: k, children: [N, I, $, Z] })),
            (et[172] = l),
            (et[173] = k),
            (et[174] = N),
            (et[175] = I),
            (et[176] = $),
            (et[177] = Z),
            (et[178] = J))
          : (J = et[178]),
        et[179] !== o ||
        et[180] !== P ||
        et[181] !== M ||
        et[182] !== T ||
        et[183] !== O ||
        et[184] !== R ||
        et[185] !== D ||
        et[186] !== J
          ? ((ee = (0, i.jsx)(o, {
              open: P,
              size: M,
              showDialogClose: T,
              shouldIgnoreClickOutside: O,
              contentProps: R,
              onOpenChange: D,
              children: J,
            })),
            (et[179] = o),
            (et[180] = P),
            (et[181] = M),
            (et[182] = T),
            (et[183] = O),
            (et[184] = R),
            (et[185] = D),
            (et[186] = J),
            (et[187] = ee))
          : (ee = et[187]),
        ee
      )
    }
    function nk(e) {
      return [e.feed_id, e.source_revision]
    }
    function nN(e) {
      return (0, i.jsx)("option", { value: e.id, children: e.label }, e.id)
    }
    function nI(e) {
      return [e.feed_id, e.source_revision]
    }
    function nP(e) {
      return e.feed_id
    }
    function nM(e) {
      let { hasFeedsInTab: t } = e
      return t
    }
    function nT(e) {
      return e.name
    }
    function nO(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h = (0, n.c)(37),
        { feed: p, feedName: g, disabled: m, selected: _, onSelectionChange: b, onRemove: x } = e,
        y = (0, ev.A)(),
        v = (0, ex.useId)()
      ;(h[0] !== p.supported_countries
        ? ((t = p.supported_countries ?? []), (h[0] = p.supported_countries), (h[1] = t))
        : (t = h[1]),
        h[2] !== p.supported_currencies
          ? ((s = p.supported_currencies ?? []), (h[2] = p.supported_currencies), (h[3] = s))
          : (s = h[3]),
        h[4] !== t || h[5] !== s ? ((a = [...t, ...s]), (h[4] = t), (h[5] = s), (h[6] = a)) : (a = h[6]))
      let w = a
      return (
        h[7] !== v ||
        h[8] !== m ||
        h[9] !== p.already_shared ||
        h[10] !== p.eligible ||
        h[11] !== g ||
        h[12] !== b ||
        h[13] !== _
          ? ((r = p.already_shared
              ? (0, i.jsx)("p", { className: "text-sm font-medium wrap-anywhere", children: g })
              : (0, i.jsxs)("div", {
                  className: "flex items-center gap-2 text-sm font-medium wrap-anywhere",
                  children: [
                    (0, i.jsx)(nA.S, {
                      id: v,
                      variant: "choice",
                      size: "sm",
                      checked: _ && p.eligible,
                      disabled: m || !p.eligible,
                      onCheckedChange: b,
                    }),
                    (0, i.jsx)("label", { htmlFor: v, children: g }),
                  ],
                })),
            (h[7] = v),
            (h[8] = m),
            (h[9] = p.already_shared),
            (h[10] = p.eligible),
            (h[11] = g),
            (h[12] = b),
            (h[13] = _),
            (h[14] = r))
          : (r = h[14]),
        h[15] !== w
          ? ((l =
              w.length > 0 &&
              (0, i.jsx)("p", { className: "text-sm text-secondary", children: (0, i.jsx)(ew.dT, { value: w }) })),
            (h[15] = w),
            (h[16] = l))
          : (l = h[16]),
        h[17] !== p.already_shared
          ? ((o =
              p.already_shared &&
              (0, i.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.sharing.shared", defaultMessage: "Shared" }),
              })),
            (h[17] = p.already_shared),
            (h[18] = o))
          : (o = h[18]),
        h[19] !== r || h[20] !== l || h[21] !== o
          ? ((c = (0, i.jsxs)("div", { className: "min-w-0", children: [r, l, o] })),
            (h[19] = r),
            (h[20] = l),
            (h[21] = o),
            (h[22] = c))
          : (c = h[22]),
        h[23] !== m ||
        h[24] !== p.already_shared ||
        h[25] !== p.share_revision ||
        h[26] !== g ||
        h[27] !== y ||
        h[28] !== x
          ? ((u =
              p.already_shared &&
              (0, i.jsx)(sn.d, {
                color: "outlineGhost",
                size: "actionSm",
                type: "button",
                disabled: m || null == p.share_revision,
                onClick: x,
                "aria-label": y.formatMessage(
                  {
                    id: "businessProfiles.feeds.sharing.reviewRemoval.accessibleLabel",
                    defaultMessage: "Remove {feedName}",
                  },
                  { feedName: g },
                ),
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.sharing.reviewRemoval",
                  defaultMessage: "Remove",
                }),
              })),
            (h[23] = m),
            (h[24] = p.already_shared),
            (h[25] = p.share_revision),
            (h[26] = g),
            (h[27] = y),
            (h[28] = x),
            (h[29] = u))
          : (u = h[29]),
        h[30] !== p.already_shared || h[31] !== p.eligible
          ? ((d =
              !p.already_shared &&
              !p.eligible &&
              (0, i.jsx)("span", {
                className: "text-sm text-secondary",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.feeds.sharing.unavailable",
                  defaultMessage: "Unavailable",
                }),
              })),
            (h[30] = p.already_shared),
            (h[31] = p.eligible),
            (h[32] = d))
          : (d = h[32]),
        h[33] !== c || h[34] !== u || h[35] !== d
          ? ((f = (0, i.jsxs)("li", {
              className: "flex flex-wrap items-center justify-between gap-2 py-3",
              children: [c, u, d],
            })),
            (h[33] = c),
            (h[34] = u),
            (h[35] = d),
            (h[36] = f))
          : (f = h[36]),
        f
      )
    }
    function nR(e) {
      let t = new Set(),
        s = new Set()
      for (let i of e) (t.has(i) && s.add(i), t.add(i))
      return s
    }
    function nD(e) {
      return e.eligible && !e.already_shared
    }
    var nL = s("VVBW")
    let nF = { duration: 0.15, ease: np.Yw },
      nU = (0, eP._)(async () => (await s.e(427813).then(() => s("rVBi"))).FeedSetupForm, {
        fallback: ({ onExit: e }) => (0, i.jsx)(nL.a, { onExit: e }),
      })
    function nB(e) {
      let t,
        s,
        a = (0, n.c)(10),
        { manager: r, adminView: l, managerReadsFeedList: o, onManageAdAccounts: c } = e,
        u = void 0 !== o && o,
        d = r.profile.business_profile_id,
        f = (0, eS.As)(),
        h = l?.accountId ?? f.accountId
      if (null == h) return null
      let p = `${null == l ? "manager" : "admin"}:${l?.userId ?? f.userId}:${h}:${d}`
      return (
        a[0] !== l || a[1] !== r
          ? ((t = null == l ? { manager: r } : { manager: r, adminView: l }), (a[0] = l), (a[1] = r), (a[2] = t))
          : (t = a[2]),
        a[3] !== h || a[4] !== u || a[5] !== c || a[6] !== d || a[7] !== p || a[8] !== t
          ? ((s = (0, i.jsx)(
              nq,
              { accountId: h, profileId: d, managerReadsFeedList: u, onManageAdAccounts: c, ...t },
              p,
            )),
            (a[3] = h),
            (a[4] = u),
            (a[5] = c),
            (a[6] = d),
            (a[7] = p),
            (a[8] = t),
            (a[9] = s))
          : (s = a[9]),
        s
      )
    }
    function nq(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _ = (0, n.c)(60),
        { accountId: b, profileId: x, manager: y, adminView: v, managerReadsFeedList: w, onManageAdAccounts: A } = e,
        [j, S] = (0, eA.ok)()
      _[0] !== v || _[1] !== j
        ? ((t = null == v ? j.get(eq.ST) : null), (_[0] = v), (_[1] = j), (_[2] = t))
        : (t = _[2])
      let C = t,
        E = Number(C)
      _[3] !== E || _[4] !== C
        ? ((s = null != C && Number.isSafeInteger(E) && E > 0 ? E : null), (_[3] = E), (_[4] = C), (_[5] = s))
        : (s = _[5])
      let k = s
      _[6] !== j || _[7] !== S || _[8] !== C
        ? ((a = function (e) {
            if (C !== e) return
            let t = new URLSearchParams(j)
            ;(t.delete(eq.ST), S(t, { replace: !0, preventScrollReset: !0 }))
          }),
          (_[6] = j),
          (_[7] = S),
          (_[8] = C),
          (_[9] = a))
        : (a = _[9])
      let N = a,
        I = (0, ex.useEffectEvent)(N)
      ;(_[10] !== I || _[11] !== k || _[12] !== C
        ? ((r = () => {
            if (null == C) return
            let e = (k ?? 0) - Date.now()
            if (e <= 0 || e > 24e4) return void I(C)
            let t = window.setTimeout(() => I(C), e)
            return () => window.clearTimeout(t)
          }),
          (_[10] = I),
          (_[11] = k),
          (_[12] = C),
          (_[13] = r))
        : (r = _[13]),
        _[14] !== k || _[15] !== C ? ((l = [k, C]), (_[14] = k), (_[15] = C), (_[16] = l)) : (l = _[16]),
        (0, ex.useEffect)(r, l))
      let P = (0, eh.jE)(),
        M = (0, ex.useState)("")
      _[17] !== j ? ((o = j.get("feed")), (_[17] = j), (_[18] = o)) : (o = _[18])
      let T = o
      _[19] !== v || _[20] !== j
        ? ((c = null == v && "1" === j.get("add")), (_[19] = v), (_[20] = j), (_[21] = c))
        : (c = _[21])
      let O = c
      _[22] !== y.profile.website_url
        ? ((u = y.profile.website_url?.trim().length ?? 0), (_[22] = y.profile.website_url), (_[23] = u))
        : (u = _[23])
      let R = u > 0,
        D = null == v && !0 !== y.profile.creation_publication_paused && R && !0 === y.website_domain_verified
      ;(_[24] !== v || _[25] !== R
        ? ((f = () => {
            null == v && R && nU.prefetch()
          }),
          (d = [v, R]),
          (_[24] = v),
          (_[25] = R),
          (_[26] = d),
          (_[27] = f))
        : ((d = _[26]), (f = _[27])),
        (0, ex.useEffect)(f, d),
        _[28] !== S
          ? ((h = function () {
              S({})
            }),
            (_[28] = S),
            (_[29] = h))
          : (h = _[29]))
      let L = h
      if (null != v) {
        let e
        return (
          _[30] !== b || _[31] !== v || _[32] !== T || _[33] !== R || _[34] !== y || _[35] !== x
            ? ((e =
                null == T
                  ? (0, i.jsx)(nY, {
                      accountId: b,
                      profileId: x,
                      hasDomain: R,
                      manager: y,
                      adminView: v,
                      setupActive: !1,
                    })
                  : (0, i.jsx)(nw.B, { accountId: b, profileId: x, feedId: T, manager: y, adminView: v }, T)),
              (_[30] = b),
              (_[31] = v),
              (_[32] = T),
              (_[33] = R),
              (_[34] = y),
              (_[35] = x),
              (_[36] = e))
            : (e = _[36]),
          e
        )
      }
      return (
        _[37] !== N || _[38] !== k || _[39] !== C
          ? ((p = null == C || null == k ? null : { expiresAt: k, onSettled: () => N(C) }),
            (_[37] = N),
            (_[38] = k),
            (_[39] = C),
            (_[40] = p))
          : (p = _[40]),
        _[41] !== b ||
        _[42] !== O ||
        _[43] !== D ||
        _[44] !== L ||
        _[45] !== T ||
        _[46] !== R ||
        _[47] !== y ||
        _[48] !== w ||
        _[49] !== M ||
        _[50] !== A ||
        _[51] !== x ||
        _[52] !== P
          ? ((g = (e, t, s) => {
              let n = "loading" === t,
                a = null != T && T === e,
                r = O && (null == T ? D : R) && !a
              return (0, i.jsxs)(i.Fragment, {
                children: [
                  null != T && n
                    ? (0, i.jsx)("p", {
                        role: "status",
                        children: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.feeds.loading",
                          defaultMessage: "Loading feeds\u2026",
                        }),
                      })
                    : O || null == T || a
                      ? (0, i.jsx)(nY, {
                          accountId: b,
                          profileId: x,
                          managerReadsFeedList: w,
                          onManageAdAccounts: A,
                          hasDomain: R,
                          canCreateFeed: D,
                          manager: y,
                          shopifyFeedId: e,
                          shopifyConnection: s,
                          shopifyDiscovery: t,
                          setupActive: r,
                        })
                      : (0, i.jsx)(nw.B, { accountId: b, profileId: x, feedId: T, manager: y, onExit: L }, T),
                  r
                    ? (0, i.jsx)(nU, {
                        accountId: b,
                        manager: y,
                        feedId: T,
                        checkingExistingFeed: n,
                        nameDraft: M,
                        onCreated: () => {
                          P.invalidateQueries({ queryKey: ["business-profiles", b, x], predicate: nH })
                        },
                        onExit: L,
                      })
                    : null,
                ],
              })
            }),
            (_[41] = b),
            (_[42] = O),
            (_[43] = D),
            (_[44] = L),
            (_[45] = T),
            (_[46] = R),
            (_[47] = y),
            (_[48] = w),
            (_[49] = M),
            (_[50] = A),
            (_[51] = x),
            (_[52] = P),
            (_[53] = g))
          : (g = _[53]),
        _[54] !== b || _[55] !== y || _[56] !== x || _[57] !== p || _[58] !== g
          ? ((m = (0, i.jsx)(iE, { accountId: b, profileId: x, manager: y, shopifySetup: p, children: g })),
            (_[54] = b),
            (_[55] = y),
            (_[56] = x),
            (_[57] = p),
            (_[58] = g),
            (_[59] = m))
          : (m = _[59]),
        m
      )
    }
    function nH(e) {
      return "business-verification" !== e.queryKey[3]
    }
    function nY(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p = (0, n.c)(90),
        {
          accountId: g,
          profileId: m,
          hasDomain: _,
          canCreateFeed: b,
          manager: x,
          adminView: y,
          managerReadsFeedList: v,
          onManageAdAccounts: w,
          setupActive: A,
          shopifyFeedId: j,
          shopifyConnection: S,
          shopifyDiscovery: C,
        } = e,
        E = void 0 !== b && b,
        k = void 0 === C ? "settled" : C,
        { userId: N } = (0, eS.As)(),
        I = (0, tu.I)(),
        P = (0, e_._U)(eL.JW, eq.hT),
        M = (0, e_._U)(eL.JW, "1494821149"),
        [T, O] = (0, eA.ok)(),
        R = T.get("activity"),
        D = "history" === R || "issues" === R ? R : "feeds",
        L = (0, ex.useRef)(null),
        F = (0, ex.useRef)(null)
      ;(p[0] !== I
        ? ((t = () => (
            null != L.current && (F.current = (0, nh.i)(L.current, { opacity: 1 }, I ? { duration: 0 } : nF)),
            () => {
              ;(F.current?.stop(), (F.current = null))
            }
          )),
          (p[0] = I),
          (p[1] = t))
        : (t = p[1]),
        (0, ex.useLayoutEffect)(t, [D, I]))
      let U = function (e) {
          if ((F.current?.stop(), e === D)) {
            null != L.current && (F.current = (0, nh.i)(L.current, { opacity: 1 }, I ? { duration: 0 } : nF))
            return
          }
          let t = () => {
            O(
              (t) => {
                let s = new URLSearchParams(t)
                return ("feeds" === e ? s.delete("activity") : s.set("activity", e), s)
              },
              { preventScrollReset: !0 },
            )
          }
          if (I || null == L.current) return void t()
          let s = (0, nh.i)(L.current, { opacity: 0 }, nF)
          ;((F.current = s),
            s.then(() => {
              F.current === s && t()
            }))
        },
        B = (0, ev.A)(),
        [q, H] = (0, ex.useState)(null),
        Y = T.get("cursor"),
        G = (0, eh.jE)(),
        z = (0, eA.Zp)()
      p[2] !== g || p[3] !== x.fields || p[4] !== m || p[5] !== G
        ? ((s = {
            retry: !1,
            mutationFn: async () => {
              let e = x.fields.find(nG),
                t = e?.preview_value?.trim()
              if (!e?.can_edit || !t) throw Error("Website unavailable")
              let s = t0.i0.website.parse(t.includes("://") ? t.replace(/^http:/i, "https:") : `https://${t}`)
              if (null != e.pending_revision_id && null != e.verification_flow_id) {
                if (e.current_revision?.value === s) return e.verification_flow_id
                throw Error("A website change is pending")
              }
              let i = await eG.Request.safePost(
                  "/chat/frontend/v1/business-profiles/{business_profile_id}/manager/fields/{field_key}",
                  {
                    additionalHeaders: { "ChatGPT-Account-ID": g, "x-openai-use-sheep": "1" },
                    parameters: {
                      path: { business_profile_id: m, field_key: "website" },
                      query: { consistency: "relaxed-v1", include_media_urls: !1 },
                    },
                    requestBody: {
                      operation: "upsert",
                      value: s,
                      confirmed: !0,
                      expected_revision: e.revision,
                      idempotency_key: crypto.randomUUID(),
                      verify_website_domain: !0,
                    },
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 426],
                  },
                ),
                n = (0, nm.pB)({ queryClient: G }, g, m, i, e.revision, "mutation")
              return (
                n?.field.verification_flow_id != null &&
                  G.setQueryData(["business-profiles", g, m, "verification", i.flow.id], n),
                i.flow.id
              )
            },
          }),
          (p[2] = g),
          (p[3] = x.fields),
          (p[4] = m),
          (p[5] = G),
          (p[6] = s))
        : (s = p[6])
      let { mutate: W, isPending: $, isError: V } = (0, tD.n)(s),
        K = function (e, t) {
          let s = void 0 === t ? "view" : t,
            i = ea?.items.find((t) => t.feed_id === e),
            n = ["business-profiles", g, m, "feed", e, ...(0, eY.Ot)(y)],
            a = G.getQueryState(n),
            r = G.getQueryCache().find({ queryKey: Z, exact: !0 })
          ;(null != i &&
            null != r &&
            !r.isStaleByTime(3e5) &&
            Math.max(a?.dataUpdatedAt ?? 0, a?.errorUpdatedAt ?? 0) < er &&
            G.setQueryData(n, i, { updatedAt: er }),
            O((t) => {
              let i = new URLSearchParams(t)
              return (i.set("feed", e), "update" === s && i.set("update", "1"), i.delete("cursor"), i)
            }))
        },
        Q = (0, ib.u$)(g, N, m, Y, y),
        { queryKey: X } = Q,
        Z = X,
        {
          data: J,
          dataUpdatedAt: ee,
          error: et,
          isFetching: es,
          isPlaceholderData: ei,
          refetch: en,
        } = (0, ep.I)({ ...Q, enabled: !(void 0 !== v && v), staleTime: Q.staleTime }),
        ea = J,
        er = ee,
        el = null == y && !A && x.profile.can_manage && !x.profile.access_revoked && null != N,
        eo = !0 === x.profile.creation_publication_paused,
        ec = el && null == Y && ("feeds" === D || eo),
        eu = N ?? ""
      ;(p[7] !== g || p[8] !== m || p[9] !== eu
        ? ((a = (0, nS.zl)({ accountId: g, profileId: m, userId: eu })),
          (p[7] = g),
          (p[8] = m),
          (p[9] = eu),
          (p[10] = a))
        : (a = p[10]),
        p[11] !== ec || p[12] !== a
          ? ((r = { ...a, enabled: ec, staleTime: 0 }), (p[11] = ec), (p[12] = a), (p[13] = r))
          : (r = p[13]))
      let { data: ed, error: ef, isLoading: eg, refetch: em } = (0, ep.I)(r)
      p[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = (0, i.jsx)("h1", {
            className: "text-heading-app leading-8.5 font-normal select-none",
            children: (0, i.jsx)(ey.A, { id: "businessProfiles.products.pageTitle", defaultMessage: "Products" }),
          })),
          (p[14] = l))
        : (l = p[14])
      let eb = l,
        ew = null != S && !S.requiresRegisteredFeed
      p[15] !== et || p[16] !== en
        ? ((o = null == et ? null : (0, i.jsx)(ix.AB, { error: et, onRetry: () => void en() })),
          (p[15] = et),
          (p[16] = en),
          (p[17] = o))
        : (o = p[17])
      let ej = o,
        eC = (function ({
          tab: e,
          native: t,
          nativeError: s,
          showShopifyRow: i,
          readSharedFeeds: n,
          shares: a,
          sharedError: r,
        }) {
          let l = "feeds" === e && i && s instanceof ez.FetchError && (429 === s.status || s.status >= 500),
            o = null == s || l ? (t?.items.filter((e) => !e.archived) ?? []) : [],
            c = new Set(o.map((e) => e.feed_id)),
            u =
              n && (null == r || (0, nS.Zr)(r)) ? (a?.filter((e) => e.already_shared && !c.has(e.feed_id)) ?? []) : [],
            d = "feeds" === e && u.length > 0 && (0, nS.Zr)(s)
          return {
            activeFeeds: o,
            sharedFeeds: u,
            showOnlyNativeError: null != s && !l && !d,
            loading: null == t && !("feeds" === e && i) && !d,
            nextCursor: d && !l ? null : (t?.next_cursor ?? null),
          }
        })({
          tab: D,
          native: ea,
          nativeError: et,
          showShopifyRow: ew,
          readSharedFeeds: ec,
          shares: ed?.feeds,
          sharedError: ef,
        }),
        { activeFeeds: eE, sharedFeeds: ek } = eC
      if (eC.showOnlyNativeError) {
        let e
        return (
          p[18] !== ej || p[19] !== eb
            ? ((e = (0, i.jsxs)("div", { className: "flex flex-col gap-8", children: [eb, ej] })),
              (p[18] = ej),
              (p[19] = eb),
              (p[20] = e))
            : (e = p[20]),
          e
        )
      }
      if (eC.loading) {
        let e,
          t = null != y
        return (
          p[21] !== t || p[22] !== D
            ? ((e = (0, i.jsx)(ss.jH, { tab: D, readOnly: t })), (p[21] = t), (p[22] = D), (p[23] = e))
            : (e = p[23]),
          e
        )
      }
      let eN = null == y && !eo,
        eI = 0 === eE.length && !ew && null == Y && ea?.next_cursor == null,
        eP = ec && eg
      p[24] !== ec || p[25] !== em || p[26] !== ef || p[27] !== D
        ? ((c =
            ec && "feeds" === D && null != ef
              ? (0, i.jsx)(ix.AB, {
                  error: ef,
                  title: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.feeds.sharing.inventoryError",
                    defaultMessage: "Couldn\u2019t load shared feeds",
                  }),
                  onRetry: () => void em({ cancelRefetch: !1 }),
                })
              : null),
          (p[24] = ec),
          (p[25] = em),
          (p[26] = ef),
          (p[27] = D),
          (p[28] = c))
        : (c = p[28])
      let eM = c,
        eO = eI && 0 === ek.length
      if (null == y && eo && eO && !eP && (!ec || null == ef) && !ei && "settled" === k) {
        let e
        return (
          p[29] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(i8, {})), (p[29] = e)) : (e = p[29]),
          e
        )
      }
      if (p[30] !== E || p[31] !== _ || p[32] !== z || p[33] !== m || p[34] !== W || p[35] !== V || p[36] !== $) {
        if (((u = null), !E && _)) {
          let e, t
          ;(p[38] !== z || p[39] !== m || p[40] !== W || p[41] !== $
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.feeds.verifiedDomainRequiredBeforeAddingProducts",
                defaultMessage:
                  "Verify your business domain before adding products. <verifyDomain>Verify domain</verifyDomain>",
                values: {
                  verifyDomain: (e) =>
                    (0, i.jsx)("button", {
                      className: "underline",
                      type: "button",
                      disabled: $,
                      onClick: () =>
                        W(void 0, {
                          onSuccess: (e) =>
                            void z(
                              `${eq.CM}/${encodeURIComponent(m)}/verification/${encodeURIComponent(e)}?section=contact&websiteVerification=dns`,
                            ),
                        }),
                      children: e,
                    }),
                },
              })),
              (p[38] = z),
              (p[39] = m),
              (p[40] = W),
              (p[41] = $),
              (p[42] = e))
            : (e = p[42]),
            p[43] !== V
              ? ((t =
                  V &&
                  (0, i.jsx)("p", {
                    role: "alert",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.feeds.domainVerificationStartFailed",
                      defaultMessage: "Couldn\u2019t start verification. Try again or check your website in Contact.",
                    }),
                  })),
                (p[43] = V),
                (p[44] = t))
              : (t = p[44]),
            (u = (0, i.jsxs)(i.Fragment, { children: [e, t] })))
        } else if (!E) {
          let e
          ;(p[45] !== m
            ? ((e = {
                addDomain: (e) =>
                  (0, i.jsx)(eA.N_, { className: "underline", to: (0, sa.Ds)(m, "edit/contact"), children: e }),
              }),
              (p[45] = m),
              (p[46] = e))
            : (e = p[46]),
            (u = (0, i.jsx)(ey.A, {
              id: "businessProfiles.feeds.addDomainBeforeAddingProducts",
              defaultMessage: "A business domain is required before adding products. <addDomain>Add domain</addDomain>",
              values: e,
            })))
        }
        ;((p[30] = E), (p[31] = _), (p[32] = z), (p[33] = m), (p[34] = W), (p[35] = V), (p[36] = $), (p[37] = u))
      } else u = p[37]
      if (
        p[47] !== g ||
        p[48] !== eE ||
        p[49] !== y ||
        p[50] !== el ||
        p[51] !== P ||
        p[52] !== Y ||
        p[53] !== u ||
        p[54] !== eO ||
        p[55] !== eI ||
        p[56] !== ej ||
        p[57] !== M ||
        p[58] !== q ||
        p[59] !== eb ||
        p[60] !== B ||
        p[61] !== eC.nextCursor ||
        p[62] !== es ||
        p[63] !== ei ||
        p[64] !== eP ||
        p[65] !== x.profile.website_url ||
        p[66] !== w ||
        p[67] !== K ||
        p[68] !== T ||
        p[69] !== m ||
        p[70] !== U ||
        p[71] !== H ||
        p[72] !== O ||
        p[73] !== A ||
        p[74] !== ek ||
        p[75] !== eM ||
        p[76] !== S ||
        p[77] !== k ||
        p[78] !== j ||
        p[79] !== eN ||
        p[80] !== D ||
        p[81] !== N
      ) {
        f = Symbol.for("react.early_return_sentinel")
        s: if (
          ((d = (e) => {
            let t,
              { approved: s, banner: n } = e,
              a = eN ? (0, i.jsx)(nz, { domainRequirement: u, approved: s, onClick: () => O({ add: "1" }) }) : null
            return (
              ("feeds" === D ? eO : eI) &&
                (t =
                  eM ??
                  ("feeds" === D && ("settled" !== k || eP)
                    ? (0, i.jsx)(ss.$O, {})
                    : (0, i.jsx)(i8, {
                        showExampleConversation: null == y && "feeds" === D,
                        actions: eN
                          ? (0, i.jsx)(nz, {
                              domainRequirement: u,
                              approved: s,
                              prominent: !0,
                              onClick: () => O({ add: "1" }),
                            })
                          : void 0,
                      }))),
              (0, i.jsxs)("div", {
                className: "flex flex-col gap-8",
                children: [
                  (0, i.jsxs)("div", {
                    className: "flex flex-wrap items-center justify-between gap-4",
                    children: [
                      eb,
                      null == y &&
                        (0, i.jsxs)("div", {
                          className: "flex flex-wrap items-center gap-2",
                          children: [
                            el &&
                              (0, i.jsx)(nC, {
                                accountId: g,
                                profileId: m,
                                userId: N,
                                allowSharing: M,
                                onManageAdAccounts: w,
                              }),
                            a,
                          ],
                        }),
                    ],
                  }),
                  null != y || A || S?.verifyStoreAction == null
                    ? null
                    : (0, i.jsx)(ti.W, {
                        icon: (0, i.jsx)("img", {
                          src: ip,
                          alt: "",
                          width: 28,
                          height: 28,
                          className: "size-7 shrink-0 object-contain",
                        }),
                        title: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.feeds.shopify.verificationBanner.title",
                          defaultMessage: "Verify your Shopify store",
                        }),
                        content: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.feeds.shopify.verificationBanner.description",
                          defaultMessage: "Verify your store with Shopify to connect its products to ChatGPT",
                        }),
                        customCtas: S.verifyStoreAction,
                      }),
                  n,
                  ej,
                  (0, i.jsx)(eT.t, {
                    variant: "sectionFilter",
                    selectedKey: D,
                    onSelect: U,
                    ariaLabel: B.formatMessage({
                      id: "businessProfiles.feeds.tabs",
                      defaultMessage: "Product feeds view",
                    }),
                    tabs: [
                      {
                        key: "feeds",
                        name: (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.tab", defaultMessage: "Feeds" }),
                      },
                      {
                        key: "history",
                        name: (0, i.jsx)(ey.A, {
                          id: "businessProfiles.activity.productFeeds",
                          defaultMessage: "Upload history",
                        }),
                      },
                      {
                        key: "issues",
                        name: (0, i.jsx)(ey.A, { id: "businessProfiles.activity.issues", defaultMessage: "Issues" }),
                      },
                    ],
                  }),
                  (0, i.jsxs)("div", {
                    ref: L,
                    className: "flex flex-col gap-4",
                    children: [
                      !eO && eM,
                      "feeds" === D
                        ? (t ??
                          (0, i.jsx)(
                            iY,
                            {
                              accountId: g,
                              profileId: m,
                              feeds: eE,
                              sharedFeeds: ek,
                              includeConnectionStatus: P,
                              shopifyFeedId: j,
                              shopifyConnection: S,
                              onUpdateFeed: (e) => K(e, "update"),
                              onArchiveFeed: null == y && "loading" !== k ? H : void 0,
                              adminView: y,
                            },
                            Y ?? "first",
                          ))
                        : (0, i.jsx)(
                            ng.n,
                            {
                              accountId: g,
                              feeds: eE,
                              profileWebsites: { [m]: x.profile.website_url },
                              onOpenFeed: (e, t) => K(t),
                              adminView: y,
                              layout: "products",
                              showTabs: !1,
                              emptyState: t,
                            },
                            Y ?? "first",
                          ),
                    ],
                  }),
                  null != q &&
                    null == y &&
                    (0, i.jsx)(nv, { accountId: g, feed: q, onClose: () => H(null) }, q.feed_id),
                  (0, i.jsx)(ix.ly, {
                    cursor: Y,
                    nextCursor: eC.nextCursor,
                    isFetching: es,
                    isPlaceholderData: ei,
                    onNavigate: (e) => {
                      let t = new URLSearchParams(T)
                      ;(null == e ? t.delete("cursor") : t.set("cursor", e), O(t))
                    },
                  }),
                ],
              })
            )
          }),
          null != y || A)
        ) {
          let e
          ;(p[84] === Symbol.for("react.memo_cache_sentinel") ? ((e = { approved: !1 }), (p[84] = e)) : (e = p[84]),
            (f = d(e)))
          break s
        }
        ;((p[47] = g),
          (p[48] = eE),
          (p[49] = y),
          (p[50] = el),
          (p[51] = P),
          (p[52] = Y),
          (p[53] = u),
          (p[54] = eO),
          (p[55] = eI),
          (p[56] = ej),
          (p[57] = M),
          (p[58] = q),
          (p[59] = eb),
          (p[60] = B),
          (p[61] = eC.nextCursor),
          (p[62] = es),
          (p[63] = ei),
          (p[64] = eP),
          (p[65] = x.profile.website_url),
          (p[66] = w),
          (p[67] = K),
          (p[68] = T),
          (p[69] = m),
          (p[70] = U),
          (p[71] = H),
          (p[72] = O),
          (p[73] = A),
          (p[74] = ek),
          (p[75] = eM),
          (p[76] = S),
          (p[77] = k),
          (p[78] = j),
          (p[79] = eN),
          (p[80] = D),
          (p[81] = N),
          (p[82] = d),
          (p[83] = f))
      } else ((d = p[82]), (f = p[83]))
      if (f !== Symbol.for("react.early_return_sentinel")) return f
      let eR = S?.verifyBusinessAction
      return (
        p[85] !== g || p[86] !== x || p[87] !== d || p[88] !== eR
          ? ((h = (0, i.jsx)(ny, { accountId: g, manager: x, purpose: "add-products", verifyAction: eR, children: d })),
            (p[85] = g),
            (p[86] = x),
            (p[87] = d),
            (p[88] = eR),
            (p[89] = h))
          : (h = p[89]),
        h
      )
    }
    function nG(e) {
      return "website" === e.field_key
    }
    function nz(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c = (0, n.c)(18),
        { domainRequirement: u, approved: d, onClick: f, prominent: h } = e,
        p = void 0 !== h && h,
        g = (0, ev.A)(),
        m = null == u && d,
        _ = null == u,
        b = p ? "primary" : "outlineGhost",
        x = !m
      return (
        c[0] !== g
          ? ((t = g.formatMessage({ id: "businessProfiles.feeds.addProducts", defaultMessage: "Add products" })),
            (c[0] = g),
            (c[1] = t))
          : (t = c[1]),
        c[2] !== m || c[3] !== f
          ? ((s = () => {
              m && f()
            }),
            (c[2] = m),
            (c[3] = f),
            (c[4] = s))
          : (s = c[4]),
        c[5] !== p ? ((a = p ? null : (0, i.jsx)(eN.I, { asset: nf.M })), (c[5] = p), (c[6] = a)) : (a = c[6]),
        c[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsx)(ey.A, { id: "businessProfiles.feeds.addProducts", defaultMessage: "Add products" })),
            (c[7] = r))
          : (r = c[7]),
        c[8] !== b || c[9] !== x || c[10] !== t || c[11] !== s || c[12] !== a
          ? ((l = (0, i.jsxs)(eE.$, {
              color: b,
              size: "beaconAction",
              radius: "full",
              "aria-disabled": x,
              "aria-label": t,
              type: "button",
              onClick: s,
              children: [a, r],
            })),
            (c[8] = b),
            (c[9] = x),
            (c[10] = t),
            (c[11] = s),
            (c[12] = a),
            (c[13] = l))
          : (l = c[13]),
        c[14] !== u || c[15] !== _ || c[16] !== l
          ? ((o = (0, i.jsx)(tE.m, {
              disabled: _,
              side: "top",
              maxWidth: 200,
              interactive: !0,
              preventDismissOnFastClick: !0,
              content: u,
              children: l,
            })),
            (c[14] = u),
            (c[15] = _),
            (c[16] = l),
            (c[17] = o))
          : (o = c[17]),
        o
      )
    }
    var nW = s("m6S6"),
      n$ = s("RU3e"),
      nV = s("sMz9"),
      nK = s("FS1B")
    function nQ(e) {
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(e.shareSessionId))
        throw Error("Business share session is unavailable")
      return {
        actor: "CHATGPT_SHARE_FLOW_ACTOR_SHARER",
        contentType: "CHATGPT_SHARE_FLOW_CONTENT_TYPE_BUSINESS_PROFILE",
        source: "CHATGPT_SHARE_FLOW_SOURCE_BUSINESS_PROFILE_HUB",
        shareSessionId: e.shareSessionId,
      }
    }
    function nX(e, t, s, i) {
      nJ(e, nQ(t), s, i)
    }
    function nZ(e, t, s, i) {
      nJ(
        e,
        (function (e) {
          if (!/^[0-9a-f]{32}$/.test(e.publicShareKey)) throw Error("Business share identity is unavailable")
          return { ...nQ(e), publicShareKey: e.publicShareKey }
        })(t),
        s,
        i,
      )
    }
    function nJ(e, t, s, i) {
      try {
        ;(0, tl.yy)(e, nK.HX, { ...t, action: s, ...i })
      } catch {}
    }
    let n1 = "https://chatgpt.com/b/",
      n2 = /^(?!id-)[a-z0-9]+(?:[-.][a-z0-9]+)*$/,
      n0 = tr.Ikc({
        business_profile_id: tr.YjP().min(1).max(2304),
        can_share_as_owner: tr.zMY().optional().default(!1),
        can_issue_on_click: tr.zMY().optional(),
        public_share_key: tr
          .YjP()
          .regex(/^[0-9a-f]{32}$/)
          .nullish()
          .default(null),
        share_url: tr.YjP().length(57).nullish().default(null),
        vanity_url: tr.YjP().min(23).max(62).nullish().default(null),
      })
    class n6 extends Error {
      constructor() {
        ;(super("Business Profile sharing is temporarily unavailable"),
          (this.name = "BusinessProfileShareLinksTimeoutError"))
      }
    }
    function n3(e, t) {
      let s = n0.parse(e)
      if (s.business_profile_id !== t) throw Error("Business share identity changed")
      if (!s.can_share_as_owner) return { ...s, public_share_key: null, share_url: null, vanity_url: null }
      if (null == s.public_share_key) {
        if (null != s.share_url || null != s.vanity_url) throw Error("Business share identity is unavailable")
        return s
      }
      if (s.share_url !== `${n1}id-${s.public_share_key}`) throw Error("Business share identity is unavailable")
      if (null != s.vanity_url) {
        let e = s.vanity_url.slice(n1.length)
        if (!s.vanity_url.startsWith(n1) || e.length > 40 || !n2.test(e) || s.vanity_url !== `${n1}${e}`)
          throw Error("Business share identity is unavailable")
      }
      return s
    }
    function n7(e, t) {
      return n5(e, t, "discover")
    }
    function n4(e, t) {
      return n5(e, t, "capability")
    }
    async function n5(e, t, s) {
      let i
      if ("owner" !== e.mode || null == e.userId) throw Error("Business owner access is required")
      t.throwIfAborted()
      let n = AbortSignal.timeout(25e3)
      try {
        let a = {
          additionalHeaders: {
            "ChatGPT-Account-ID": e.accountId,
            [te.zBc]: e.accountId,
            "x-openai-use-sheep": "1",
            "x-openai-business-profile-share-capability": "1",
          },
          parameters: { path: { business_profile_id: e.profileId } },
          expectedIdentity: { accountId: e.accountId, userId: e.userId },
          expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 426, 429, 503],
          retry: "never",
          signal: AbortSignal.any([t, n]),
        }
        i =
          "discover" !== s
            ? await eG.Request.safePost("/chat/frontend/v1/business-profiles/{business_profile_id}/owner-share-links", {
                ...a,
                requestBody: { action: s },
              })
            : await eG.Request.safePost("/chat/frontend/v1/business-profiles/{business_profile_id}/share-links", {
                ...a,
                requestBody: {},
              })
      } catch (e) {
        if ((t.throwIfAborted(), n.aborted && e === n.reason)) throw new n6()
        throw e
      }
      if ((t.throwIfAborted(), n.aborted)) throw new n6()
      return n3(i, e.profileId)
    }
    var n8 = s("OxZ1"),
      n9 = s("y78e"),
      ae = s("SPnB")
    function at(e) {
      return (
        e instanceof n6 ||
        (e instanceof ez.FetchError &&
          ((0 === e.status && "network" === e.errorKind) ||
            [408, 425, 429].includes(e.status) ||
            (e.status >= 500 && e.status <= 599 && 501 !== e.status)))
      )
    }
    async function as(e, t, s, i) {
      try {
        return await e(t, s)
      } catch (n) {
        if ((s.throwIfAborted(), !at(n) || !i())) throw n
        let e = await n4(t, s)
        if (!i()) throw n
        return e
      }
    }
    function ai(e, t, s) {
      let i = e?.mode === "owner" && null != e.userId && t
      return {
        queryKey: ["business-profiles", "share-links", e?.mode, e?.accountId, e?.userId, e?.profileId],
        queryFn:
          i && null != e
            ? ({ client: t, queryKey: i, signal: n }) => as(n7, e, n, () => s?.() === !0 && null == t.getQueryData(i))
            : iy.hT,
        enabled: !!i && ((e) => "pending" === e.state.status),
        retry: !1,
        retryOnMount: !1,
        staleTime: 0,
        gcTime: 0,
        refetchOnMount: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }
    }
    let an = (0, e_.un)(eY.kM, ({ get: e }) => {
        let t = e(eY.wE),
          s = e(ae.PO)
        return (
          t?.mode === "owner" &&
          null != t.userId &&
          !s.authLoading &&
          !0 === s.hasChatGptToken &&
          ("chatgpt" === s.authMethod || "chatgptAuthTokens" === s.authMethod) &&
          s.authenticatedAccountId === t.accountId &&
          s.authenticatedUserId === t.userId &&
          s.userId === t.userId
        )
      }),
      aa = (0, e_.RD)(eY.kM, ({ get: e, scope: t }) =>
        ai(e(eY.wE), !0 === e(n$.$O) && e(an), () => !0 === t.get(n$.$O) && t.get(an)),
      ),
      ar = new WeakMap()
    function al(e) {
      try {
        return e.get(an) && "allowed" === e.get(tl.YV).getAnalyticsAdmission() && "1" !== navigator.doNotTrack
      } catch {
        return !1
      }
    }
    function ao(e, t) {
      ;(ar.get(e.node) === t && ar.delete(e.node),
        clearTimeout(t.retireTimer),
        null != t.flush && window.removeEventListener("pagehide", t.flush),
        t.stopWatching?.(),
        t.transport?.dispose())
    }
    function ac(e, t) {
      try {
        let s = ar.get(e.node),
          i = (function (e) {
            let { operation: t } = e
            if ("open" === t) return { operation: t, link_state: e.link_state }
            if (!Number.isFinite(e.duration_ms) || e.duration_ms < 0) return null
            let s = Math.round(e.duration_ms)
            switch (t) {
              case "issue":
                return { operation: t, trigger: e.trigger, outcome: e.outcome, duration_ms: s }
              case "copy_ready":
                return { operation: t, trigger: e.trigger, duration_ms: s }
              case "clipboard":
                return { operation: t, outcome: e.outcome, duration_ms: s }
            }
          })(t)
        null != s &&
          s.mounts > 0 &&
          null != i &&
          al(e) &&
          (function (e, t) {
            if (null == t.transport) {
              let s = new n8.A({
                endpoint: "/ces/v1/telemetry/intake",
                isEnabled: () => al(e),
                fetchImpl: (s, i) => (
                  0 === t.mounts && (clearTimeout(t.retireTimer), (t.retireTimer = setTimeout(() => ao(e, t), 9e4))),
                  (0, n9.u)(s, { ...i, keepalive: i.body.length <= 64e3 })
                ),
                reportFailure: () => {},
              })
              ;((t.transport = s),
                (t.stopWatching = e.watch((i) => {
                  let n = al(i)
                  n || 0 !== t.mounts ? s.setEnabled(n) : ao(e, t)
                })),
                (t.flush = () => s.flushNow()),
                window.addEventListener("pagehide", t.flush))
            }
            return t.transport
          })(e, s).enqueue({
            ...i,
            message: "business_profile.share.owner",
            status: "info",
            source: "browser",
            service: "chatgpt-web-merge",
            web_frontend: "codex_webview",
            date: Date.now(),
            oai: { skip_upstream: !0 },
          })
      } catch {}
    }
    let au = (0, eP._)(() =>
        s
          .e(869742)
          .then(() => s("hV66"))
          .then((e) => e.BusinessProfileShareCard),
      ),
      ad = (0, ew.zR)({
        id: "businessProfiles.sharing.button.copyPreferredLink",
        defaultMessage: "Share your business",
      })
    function af(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m = (0, n.c)(44),
        { compact: _, manager: b } = e,
        x = void 0 !== _ && _,
        y = (0, e_.gh)(eY.kM)
      ;((g = (0, n.c)(3))[0] !== y
        ? ((h = () => {}), (p = [y]), (g[0] = y), (g[1] = h), (g[2] = p))
        : ((h = g[1]), (p = g[2])),
        (0, ex.useEffect)(h, p))
      let v = (0, e_.Ul)(eY.wE),
        w = (0, e_.Ul)(an),
        A = !0 === (0, e_.Ul)(n$.$O),
        { accountId: j, userId: S, isLoading: C } = (0, eS.As)(),
        { data: E, isSuccess: k, isFetching: N, isError: I, error: P } = (0, e_.Ul)(aa)
      m[0] !== v || m[1] !== j || m[2] !== C || m[3] !== A || m[4] !== w || m[5] !== S
        ? ((t = w && !C && v?.mode === "owner" && null != v.userId && (0, ej.s)(v, { accountId: j, userId: S }) && A),
          (m[0] = v),
          (m[1] = j),
          (m[2] = C),
          (m[3] = A),
          (m[4] = w),
          (m[5] = S),
          (m[6] = t))
        : (t = m[6])
      let M = t,
        T = k || N || (I && at(P)),
        [O, R] = (0, ex.useState)(!1),
        [D, L] = (0, ex.useState)(!1),
        F = (0, ex.useRef)(null)
      ;(m[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = () => () => {
            ;(F.current?.abort(), (F.current = null), R(!1), L(!1))
          }),
          (m[7] = s))
        : (s = m[7]),
        m[8] !== M || m[9] !== y ? ((a = [M, y]), (m[8] = M), (m[9] = y), (m[10] = a)) : (a = m[10]),
        (0, ex.useLayoutEffect)(s, a),
        m[11] !== y
          ? ((r = (e) => F.current === e && !e.signal.aborted && y.get(an) && !0 === y.get(n$.$O)),
            (m[11] = y),
            (m[12] = r))
          : (r = m[12]))
      let U = r
      m[13] !== y
        ? ((l = (e) =>
            y.watch((t) => {
              let { get: s } = t
              ;(s(an) && s(n$.$O)) || e.abort()
            })),
          (m[13] = y),
          (m[14] = l))
        : (l = m[14])
      let B = l
      m[15] !== v || m[16] !== U || m[17] !== y.queryClient
        ? ((o = async (e, t) => {
            if (!(t instanceof ez.FetchError) || at(t) || null == v || !U(e)) return
            let { queryKey: s } = ai(v, !0)
            if (null == s) return
            let i = y.queryClient
            i.cancelQueries({ queryKey: s, exact: !0 }, { revert: !1 })
            let n = i.setQueryData(s, {
              business_profile_id: v.profileId,
              can_share_as_owner: !1,
              can_issue_on_click: !1,
              public_share_key: null,
              share_url: null,
              vanity_url: null,
            })
            if (null == n) return
            let a = () => U(e) && i.getQueryData(s) === n
            try {
              let t = await as(n4, v, e.signal, a)
              a() && i.setQueryData(s, t)
            } catch {}
          }),
          (m[15] = v),
          (m[16] = U),
          (m[17] = y.queryClient),
          (m[18] = o))
        : (o = m[18])
      let q = o
      m[19] !== v || m[20] !== M || m[21] !== E || m[22] !== U || m[23] !== q || m[24] !== y || m[25] !== B
        ? ((c = (e, t) => {
            if (!M || null == v || E?.can_issue_on_click !== !0 || null != E.share_url || null != F.current) return
            let s = new AbortController()
            if (((F.current = s), !U(s))) {
              F.current = null
              return
            }
            L(!0)
            let { queryKey: i } = ai(v, !0),
              n = B(s)
            ap(y, v, s, t, U)
              .then((e) => {
                if (
                  U(s) &&
                  (null != i && y.queryClient.setQueryData(i, e), !e.can_share_as_owner || null == e.share_url)
                )
                  throw Error("Business share link unavailable")
              })
              .catch(async (t) => {
                U(s) &&
                  (nX(y, e, "CHATGPT_SHARE_FLOW_ACTION_FAILED", {
                    failureReason: "CHATGPT_SHARE_FLOW_FAILURE_REASON_SHARE_DATA_RESOLUTION_FAILED",
                  }),
                  await q(s, t))
              })
              .finally(() => {
                ;(n(), F.current === s && ((F.current = null), L(!1)))
              })
          }),
          (m[19] = v),
          (m[20] = M),
          (m[21] = E),
          (m[22] = U),
          (m[23] = q),
          (m[24] = y),
          (m[25] = B),
          (m[26] = c))
        : (c = m[26])
      let H = c
      m[27] !== M || m[28] !== E?.share_url || m[29] !== U || m[30] !== N || m[31] !== q || m[32] !== y
        ? ((u = (e, t) => {
            if (!M || N || null != F.current) return
            let s = new AbortController()
            if (((F.current = s), !U(s))) {
              F.current = null
              return
            }
            let n = { startedAt: performance.now(), usedExistingLink: E?.share_url != null }
            ;(R(!0),
              nX(y, t, "CHATGPT_SHARE_FLOW_ACTION_COPY_LINK_ATTEMPTED", { usedExistingLink: n.usedExistingLink }),
              (async function (e, t, s, n, a, r, l) {
                let o,
                  c,
                  u = (0, te.udX)()
                u.promise.catch(() => void 0)
                let d = e.queryClient,
                  f = e.get(eY.wE),
                  { queryKey: h } = ai(f, !0),
                  p = () => {
                    ;(u.reject(new nV.M_()), null != h && d.cancelQueries({ queryKey: h, exact: !0 }))
                  }
                t.signal.addEventListener("abort", p, { once: !0 })
                let g = e.watch(({ get: e }) => {
                    let s = e(an),
                      i = !0 === e(n$.$O)
                    ;(s && i) || t.abort()
                  }),
                  m = !1,
                  _ = !1,
                  b = (t) => {
                    let s = Math.round(performance.now() - a.startedAt)
                    return (
                      ac(e, { operation: "clipboard", outcome: t, duration_ms: s }),
                      { durationMs: s, usedExistingLink: a.usedExistingLink }
                    )
                  }
                try {
                  let a
                  if (!r(t)) return
                  let p = e.get(aa)
                  null != f && p.data?.can_issue_on_click === !0
                    ? (c = (a = ap(e, f, t, "copy", r)).then(
                        (e) => {
                          r(t) && null != h && d.setQueryData(h, e)
                        },
                        (e) => l(t, e),
                      ))
                    : (a = p.refetch({ throwOnError: !0, cancelRefetch: !0 }).then((e) => e.data))
                  let g = Promise.race([a, u.promise])
                      .then((s) => {
                        if (
                          !r(t) ||
                          null == s ||
                          !s.can_share_as_owner ||
                          null == s.public_share_key ||
                          null == s.share_url
                        )
                          throw new nV.M_()
                        o = { ...n, publicShareKey: s.public_share_key }
                        let i = (function (e) {
                          let t = n3(e, e.business_profile_id)
                          if (!t.can_share_as_owner || null == t.public_share_key || null == t.share_url)
                            throw Error("Business share identity is unavailable")
                          return t.vanity_url ?? t.share_url
                        })(s)
                        return (_ || nZ(e, o, "CHATGPT_SHARE_FLOW_ACTION_ENTITY_LINK_PREPARED"), i)
                      })
                      .catch(() => {
                        throw ((m = !0), new nV.M_())
                      }),
                    x = await Promise.race([(0, nV.lW)(g, s, void 0, t.signal), u.promise])
                  if (!r(t)) return
                  if (x && null != o) {
                    ;(nZ(e, o, "CHATGPT_SHARE_FLOW_ACTION_COPY_LINK_SELECTED", b("success")),
                      e
                        .get(eO.Id)
                        .success(
                          (0, i.jsx)(ey.A, {
                            id: "businessProfiles.sharing.toast.copied",
                            defaultMessage: "Link copied to your clipboard",
                          }),
                          {
                            id: "business-profile-share-copied",
                            variant: "chatgptSuccess",
                            duration: 5,
                            hasCloseButton: !0,
                          },
                        ))
                    return
                  }
                  let y = m
                      ? "CHATGPT_SHARE_FLOW_FAILURE_REASON_SHARE_DATA_RESOLUTION_FAILED"
                      : "CHATGPT_SHARE_FLOW_FAILURE_REASON_CLIPBOARD_WRITE_FAILED",
                    v = b(m ? "link_failed" : "write_failed")
                  ;(null == o
                    ? nX(e, n, "CHATGPT_SHARE_FLOW_ACTION_FAILED", { ...v, failureReason: y })
                    : nZ(e, o, "CHATGPT_SHARE_FLOW_ACTION_FAILED", { ...v, failureReason: y }),
                    m &&
                      e
                        .get(eO.Id)
                        .danger(
                          (0, i.jsx)(ey.A, {
                            id: "businessProfiles.sharing.toast.unavailable",
                            defaultMessage: "Sharing is unavailable right now",
                          }),
                          {
                            id: "business-profile-share-unavailable",
                            errorAnalytics: { toastId: "business_profile_share_unavailable" },
                          },
                        ))
                } catch {
                  r(t) &&
                    nX(e, n, "CHATGPT_SHARE_FLOW_ACTION_FAILED", {
                      ...b("link_failed"),
                      failureReason: "CHATGPT_SHARE_FLOW_FAILURE_REASON_SHARE_DATA_RESOLUTION_FAILED",
                    })
                } finally {
                  ;((_ = !0), await c, g(), t.signal.removeEventListener("abort", p))
                }
              })(y, s, e, t, n, U, q).finally(() => {
                F.current === s && ((F.current = null), R(!1))
              }))
          }),
          (m[27] = M),
          (m[28] = E?.share_url),
          (m[29] = U),
          (m[30] = N),
          (m[31] = q),
          (m[32] = y),
          (m[33] = u))
        : (u = m[33])
      let Y = u
      if (!M || !T || !E?.can_share_as_owner || (null == E.share_url && !0 !== E.can_issue_on_click)) return null
      let G = N || O,
        z = null == E.share_url
      m[34] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = () => {
            ;(F.current?.abort(), (F.current = null), R(!1), L(!1))
          }),
          (m[34] = d))
        : (d = m[34])
      let W = I ? null : (E.vanity_url ?? E.share_url)
      return (
        m[35] !== x ||
        m[36] !== Y ||
        m[37] !== H ||
        m[38] !== D ||
        m[39] !== b ||
        m[40] !== G ||
        m[41] !== z ||
        m[42] !== W
          ? ((f = (0, i.jsx)(ah, {
              manager: b,
              compact: x,
              disabled: G,
              onCopy: Y,
              onIssue: H,
              needsLink: z,
              issuing: D,
              onClose: d,
              url: W,
            })),
            (m[35] = x),
            (m[36] = Y),
            (m[37] = H),
            (m[38] = D),
            (m[39] = b),
            (m[40] = G),
            (m[41] = z),
            (m[42] = W),
            (m[43] = f))
          : (f = m[43]),
        f
      )
    }
    function ah(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v = (0, n.c)(63),
        {
          manager: w,
          compact: A,
          disabled: j,
          url: S,
          onCopy: C,
          onIssue: E,
          needsLink: k,
          issuing: N,
          onClose: I,
        } = e,
        P = (0, e_.gh)(eY.kM),
        M = (0, ev.A)(),
        T = (0, ex.useId)(),
        [O, R] = (0, ex.useState)(null),
        D = (0, ex.useRef)(null)
      v[0] !== O || v[1] !== k || v[2] !== I || v[3] !== E || v[4] !== P
        ? ((t = (e) => {
            if (!e) {
              let e = D.current
              ;((D.current = null),
                null != e &&
                  O?.scope === P &&
                  P.get(an) &&
                  !0 === P.get(n$.$O) &&
                  nX(P, O.session, "CHATGPT_SHARE_FLOW_ACTION_DISMISSED"),
                I(),
                R(null))
              return
            }
            if (O?.scope === P) return
            let t = { shareSessionId: crypto.randomUUID() }
            ;((D.current = { reported: !1, startedAt: performance.now(), trigger: k ? "open" : "existing" }),
              ac(P, { operation: "open", link_state: k ? "unissued" : "existing" }),
              R({ scope: P, session: t }),
              nX(P, t, "CHATGPT_SHARE_FLOW_ACTION_ENTRY_POINT_SELECTED", { usedExistingLink: !k }),
              k && E(t, "open"))
          }),
          (v[0] = O),
          (v[1] = k),
          (v[2] = I),
          (v[3] = E),
          (v[4] = P),
          (v[5] = t))
        : (t = v[5])
      let L = t
      v[6] !== O || v[7] !== j || v[8] !== k || v[9] !== C || v[10] !== E || v[11] !== P
        ? ((s = (e) => {
            if (O?.scope === P && !j) {
              if (k) {
                ;((D.current = { reported: !1, startedAt: performance.now(), trigger: "retry" }), E(O.session, "retry"))
                return
              }
              C(e, O.session)
            }
          }),
          (v[6] = O),
          (v[7] = j),
          (v[8] = k),
          (v[9] = C),
          (v[10] = E),
          (v[11] = P),
          (v[12] = s))
        : (s = v[12])
      let F = s
      v[13] !== M
        ? ((a = M.formatMessage({ id: "businessProfiles.sharing.dialog.copyLink", defaultMessage: "Copy link" })),
          (v[13] = M),
          (v[14] = a))
        : (a = v[14])
      let U = a
      if (k) {
        let e
        ;(v[15] !== M || v[16] !== N
          ? ((e = N
              ? M.formatMessage({
                  id: "businessProfiles.sharing.dialog.preparing",
                  defaultMessage: "Preparing link\u2026",
                })
              : M.formatMessage({ id: "businessProfiles.sharing.dialog.retry", defaultMessage: "Try again" })),
            (v[15] = M),
            (v[16] = N),
            (v[17] = e))
          : (e = v[17]),
          (U = e))
      }
      let B = O?.scope === P
      v[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = { "aria-describedby": void 0 }), (v[18] = r))
        : (r = v[18])
      let q = A ? "entityRowAction" : "formAction"
      ;(v[19] !== M ? ((l = M.formatMessage(ad)), (v[19] = M), (v[20] = l)) : (l = v[20]),
        v[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsxs)("span", {
              className: "flex items-center gap-1.5",
              children: [
                (0, i.jsx)(eI._Ui, {}),
                (0, i.jsx)(ey.A, { id: "businessProfiles.sharing.button.short", defaultMessage: "Share" }),
              ],
            })),
            (v[21] = o))
          : (o = v[21]),
        v[22] !== j || v[23] !== q || v[24] !== l
          ? ((c = (0, i.jsx)(eE.$, {
              type: "button",
              color: "primary",
              size: q,
              radius: "full",
              "aria-label": l,
              disabled: j,
              children: o,
            })),
            (v[22] = j),
            (v[23] = q),
            (v[24] = l),
            (v[25] = c))
          : (c = v[25]),
        v[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, i.jsx)(eV.L3, {
              className: "mb-5 ps-2 pe-10 text-xl leading-7 font-semibold",
              children: (0, i.jsx)(ey.A, { ...ad }),
            })),
            (v[26] = u))
          : (u = v[26]),
        v[27] !== w
          ? ((d = (0, i.jsx)("div", {
              className:
                "flex min-h-64 items-center justify-center rounded-3xl bg-secondary-soft px-5 py-7 sm:min-h-80",
              children: (0, i.jsx)(au, { manager: w }),
            })),
            (v[27] = w),
            (v[28] = d))
          : (d = v[28]),
        v[29] !== w.profile.display_name
          ? ((f = (0, i.jsx)("p", {
              className: "mt-4 mb-2 text-sm font-medium break-words",
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.sharing.dialog.linkLabel",
                defaultMessage: "Share {businessName} on ChatGPT",
                values: { businessName: w.profile.display_name },
              }),
            })),
            (v[29] = w.profile.display_name),
            (v[30] = f))
          : (f = v[30]),
        v[31] !== N || v[32] !== k
          ? ((h =
              k &&
              !N &&
              (0, i.jsx)("p", {
                role: "status",
                className: "mb-2 text-sm text-secondary",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.sharing.dialog.unavailable",
                  defaultMessage: "Couldn\u2019t prepare your link.",
                }),
              })),
            (v[31] = N),
            (v[32] = k),
            (v[33] = h))
          : (h = v[33]),
        v[34] !== O?.scope || v[35] !== k || v[36] !== P || v[37] !== S
          ? ((p = (e) => {
              let t = D.current
              null != e &&
                !e.disabled &&
                !k &&
                null != S &&
                O?.scope === P &&
                null != t &&
                !t.reported &&
                P.get(an) &&
                !0 === P.get(n$.$O) &&
                ((t.reported = !0),
                ac(P, {
                  operation: "copy_ready",
                  trigger: t.trigger,
                  duration_ms: Math.round(performance.now() - t.startedAt),
                }))
            }),
            (v[34] = O?.scope),
            (v[35] = k),
            (v[36] = P),
            (v[37] = S),
            (v[38] = p))
          : (p = v[38]))
      let H = null != S ? T : void 0,
        Y = j || N
      v[39] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = (0, i.jsx)(eI.ibM, { className: "shrink-0 text-secondary" })), (v[39] = g))
        : (g = v[39])
      let G = S ?? U
      return (
        v[40] !== G || v[41] !== T
          ? ((m = (0, i.jsx)("span", { id: T, dir: "ltr", className: "min-w-0 flex-1 truncate", children: G })),
            (v[40] = G),
            (v[41] = T),
            (v[42] = m))
          : (m = v[42]),
        v[43] !== k
          ? ((_ = !k && (0, i.jsx)(eI.Gn, { className: "shrink-0" })), (v[43] = k), (v[44] = _))
          : (_ = v[44]),
        v[45] !== U || v[46] !== F || v[47] !== p || v[48] !== H || v[49] !== Y || v[50] !== m || v[51] !== _
          ? ((b = (0, i.jsxs)("button", {
              type: "button",
              ref: p,
              "aria-label": U,
              "aria-describedby": H,
              disabled: Y,
              onClick: F,
              className:
                "flex min-h-11 w-full items-center gap-2 rounded-lg border border-subtle px-3 text-start text-sm text-default hover:bg-secondary-soft focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60",
              children: [g, m, _],
            })),
            (v[45] = U),
            (v[46] = F),
            (v[47] = p),
            (v[48] = H),
            (v[49] = Y),
            (v[50] = m),
            (v[51] = _),
            (v[52] = b))
          : (b = v[52]),
        v[53] !== d || v[54] !== f || v[55] !== h || v[56] !== b
          ? ((x = (0, i.jsxs)("div", { className: "min-w-0 px-4 pt-5 pb-6", children: [u, d, f, h, b] })),
            (v[53] = d),
            (v[54] = f),
            (v[55] = h),
            (v[56] = b),
            (v[57] = x))
          : (x = v[57]),
        v[58] !== L || v[59] !== x || v[60] !== B || v[61] !== c
          ? ((y = (0, i.jsx)(eV.lG, {
              open: B,
              onOpenChange: L,
              variant: "chatgpt",
              widthHint: 512,
              animateHeight: !1,
              showDialogClose: !0,
              contentProps: r,
              triggerContent: c,
              children: x,
            })),
            (v[58] = L),
            (v[59] = x),
            (v[60] = B),
            (v[61] = c),
            (v[62] = y))
          : (y = v[62]),
        y
      )
    }
    async function ap(e, t, s, i, n) {
      let a = performance.now(),
        r = "failed"
      try {
        var l
        let e = await ((l = s.signal), n5(t, l, "issue"))
        return ((r = e.can_share_as_owner && null != e.share_url ? "returned_link" : "no_link"), e)
      } finally {
        n(s) && ac(e, { operation: "issue", trigger: i, outcome: r, duration_ms: Math.round(performance.now() - a) })
      }
    }
    var ag = s("YdA6"),
      am = s.n(ag),
      a_ = s("PTV7")
    function ab(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x = (0, n.c)(55),
        { accountId: y, profileId: v, flowId: w, field: A, canCancel: j, disabled: S, onCancelled: C } = e,
        E = void 0 !== S && S,
        k = (0, e_.gh)(eD.u),
        N = (0, ev.A)(),
        [I, P] = (0, ex.useState)(!1)
      x[0] !== y || x[1] !== A || x[2] !== w || x[3] !== v || x[4] !== k
        ? ((t = { mutationFn: () => (0, a_.p)(k.queryClient, y, v, w, A.section), retry: !1 }),
          (x[0] = y),
          (x[1] = A),
          (x[2] = w),
          (x[3] = v),
          (x[4] = k),
          (x[5] = t))
        : (t = x[5])
      let { mutate: M, isPending: T, error: O, data: R, reset: D } = (0, tD.n)(t)
      x[6] !== j || x[7] !== E || x[8] !== T || x[9] !== D
        ? ((s = j
            ? (0, i.jsx)(sn.d, {
                type: "button",
                size: "formAction",
                color: "secondary",
                disabled: E || T,
                onClick: () => {
                  ;(D(), P(!0))
                },
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.cancel.label",
                  defaultMessage: "Cancel verification",
                }),
              })
            : null),
          (x[6] = j),
          (x[7] = E),
          (x[8] = T),
          (x[9] = D),
          (x[10] = s))
        : (s = x[10])
      let L = !T
      ;(x[11] !== T
        ? ((a = (e) => {
            T || P(e)
          }),
          (r = {
            onEscapeKeyDown: (e) => {
              T && e.preventDefault()
            },
          }),
          (x[11] = T),
          (x[12] = a),
          (x[13] = r))
        : ((a = x[12]), (r = x[13])),
        x[14] !== y ||
        x[15] !== j ||
        x[16] !== E ||
        x[17] !== A ||
        x[18] !== w ||
        x[19] !== N ||
        x[20] !== T ||
        x[21] !== M ||
        x[22] !== C ||
        x[23] !== v ||
        x[24] !== k
          ? ((l = (e) => {
              ;(e.preventDefault(),
                !j ||
                  E ||
                  T ||
                  k.queryClient.isMutating({
                    mutationKey: ["business-profiles", y, v, "verification", w, "challenge"],
                  }) > 0 ||
                  M(void 0, {
                    onSuccess: (e) => {
                      ;(0, nm.yt)(e.flow.status) ||
                        (P(!1),
                        ("approved" === e.flow.status || null != (0, nm.f8)(A, e.flow)) &&
                          k
                            .get(eO.Id)
                            .success(
                              N.formatMessage({
                                id: "businessProfiles.field.publishedBeforeDiscard",
                                defaultMessage: "This edit was already published",
                              }),
                            ),
                        C())
                    },
                  }))
            }),
            (x[14] = y),
            (x[15] = j),
            (x[16] = E),
            (x[17] = A),
            (x[18] = w),
            (x[19] = N),
            (x[20] = T),
            (x[21] = M),
            (x[22] = C),
            (x[23] = v),
            (x[24] = k),
            (x[25] = l))
          : (l = x[25]),
        x[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsx)(tO.OO, {
              children: (0, i.jsx)(tO.c7, {
                title: (0, i.jsx)(eV.L3, {
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.verification.cancel.title",
                    defaultMessage: "Cancel verification?",
                  }),
                }),
                subtitle: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.cancel.description",
                  defaultMessage:
                    "This will discard your pending change. You can edit your business profile again later.",
                }),
              }),
            })),
            (x[26] = o))
          : (o = x[26]),
        x[27] !== R || x[28] !== O
          ? ((c =
              null != O || (null != R && (0, nm.yt)(R.flow.status))
                ? (0, i.jsx)(tO.OO, {
                    children: (0, i.jsx)("p", {
                      role: "alert",
                      className: "text-sm text-danger",
                      children: (0, i.jsx)(ey.A, {
                        id: "businessProfiles.verification.cancel.error",
                        defaultMessage: "Couldn\u2019t cancel this change. Try again.",
                      }),
                    }),
                  })
                : null),
            (x[27] = R),
            (x[28] = O),
            (x[29] = c))
          : (c = x[29]),
        x[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = () => P(!1)),
            (d = (0, i.jsx)(ey.A, {
              id: "businessProfiles.verification.cancel.keepVerifying",
              defaultMessage: "Keep verifying",
            })),
            (x[30] = u),
            (x[31] = d))
          : ((u = x[30]), (d = x[31])),
        x[32] !== T
          ? ((f = (0, i.jsx)(sn.d, {
              type: "button",
              size: "formAction",
              color: "secondary",
              disabled: T,
              onClick: u,
              children: d,
            })),
            (x[32] = T),
            (x[33] = f))
          : (f = x[33]))
      let F = E || T || !j
      return (
        x[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, i.jsx)(ey.A, {
              id: "businessProfiles.verification.cancel.confirm",
              defaultMessage: "Discard change",
            })),
            (x[34] = h))
          : (h = x[34]),
        x[35] !== T || x[36] !== F
          ? ((p = (0, i.jsx)(sn.d, {
              type: "submit",
              size: "formAction",
              color: "dangerSolid",
              loading: T,
              disabled: F,
              children: h,
            })),
            (x[35] = T),
            (x[36] = F),
            (x[37] = p))
          : (p = x[37]),
        x[38] !== f || x[39] !== p
          ? ((g = (0, i.jsx)(tO.OO, { children: (0, i.jsxs)(tO.Es, { children: [f, p] }) })),
            (x[38] = f),
            (x[39] = p),
            (x[40] = g))
          : (g = x[40]),
        x[41] !== g || x[42] !== l || x[43] !== c
          ? ((m = (0, i.jsxs)(tO.R4, { as: "form", onSubmit: l, children: [o, c, g] })),
            (x[41] = g),
            (x[42] = l),
            (x[43] = c),
            (x[44] = m))
          : (m = x[44]),
        x[45] !== I || x[46] !== T || x[47] !== m || x[48] !== L || x[49] !== a || x[50] !== r
          ? ((_ = (0, i.jsx)(eV.lG, {
              open: I,
              showDialogClose: L,
              shouldIgnoreClickOutside: T,
              onOpenChange: a,
              contentProps: r,
              children: m,
            })),
            (x[45] = I),
            (x[46] = T),
            (x[47] = m),
            (x[48] = L),
            (x[49] = a),
            (x[50] = r),
            (x[51] = _))
          : (_ = x[51]),
        x[52] !== _ || x[53] !== s
          ? ((b = (0, i.jsxs)(i.Fragment, { children: [s, _] })), (x[52] = _), (x[53] = s), (x[54] = b))
          : (b = x[54]),
        b
      )
    }
    var ax = s("cwoy"),
      ay = s("S6xm"),
      av = s("IVLR"),
      aw = s("v7Fs"),
      aA = s("RZi8"),
      aj = s("jHDJ"),
      aS = s("py8O"),
      aC = s("XpF1"),
      aE = s("y4HA"),
      ak = s("hB7X"),
      aN = s("A1JU"),
      aI = s("LEwB"),
      aP = s("B5UP"),
      aM = s("LtFi")
    function aT(e) {
      let t,
        s,
        a,
        r,
        l,
        o = (0, n.c)(28),
        {
          disabled: c,
          submitting: u,
          error: d,
          canRetry: f,
          resendDisabled: h,
          resendLoading: p,
          cooldownSeconds: g,
          onSubmit: m,
          onResend: _,
          backButton: b,
        } = e,
        [x, y] = (0, ex.useState)("")
      o[0] !== x || o[1] !== c || o[2] !== m
        ? ((t = (e) => {
            ;(e.preventDefault(), !c && /^\d{6}$/.test(x) && m(x))
          }),
          (o[0] = x),
          (o[1] = c),
          (o[2] = m),
          (o[3] = t))
        : (t = o[3])
      let v = null != d
      return (
        o[4] !== x ||
        o[5] !== g ||
        o[6] !== c ||
        o[7] !== d ||
        o[8] !== _ ||
        o[9] !== m ||
        o[10] !== h ||
        o[11] !== p ||
        o[12] !== u ||
        o[13] !== v
          ? ((s = (0, i.jsx)(aM.I, {
              code: x,
              disabled: c,
              pending: u,
              invalid: v,
              error: d,
              resendDisabled: h,
              resendLoading: p,
              cooldownSeconds: g,
              onChange: y,
              onVerify: m,
              onResend: _,
            })),
            (o[4] = x),
            (o[5] = g),
            (o[6] = c),
            (o[7] = d),
            (o[8] = _),
            (o[9] = m),
            (o[10] = h),
            (o[11] = p),
            (o[12] = u),
            (o[13] = v),
            (o[14] = s))
          : (s = o[14]),
        o[15] !== u || o[16] !== t || o[17] !== s
          ? ((a = (0, i.jsx)("form", { "aria-busy": u, onSubmit: t, children: s })),
            (o[15] = u),
            (o[16] = t),
            (o[17] = s),
            (o[18] = a))
          : (a = o[18]),
        o[19] !== b || o[20] !== f || o[21] !== x || o[22] !== c || o[23] !== m
          ? ((r =
              null != b || f
                ? (0, i.jsxs)("div", {
                    className: "flex flex-wrap items-center gap-2",
                    role: "status",
                    children: [
                      b,
                      f
                        ? (0, i.jsx)(eE.$, {
                            type: "button",
                            size: "formAction",
                            radius: "full",
                            color: "primary",
                            disabled: c || !/^\d{6}$/.test(x),
                            onClick: () => m(x),
                            children: (0, i.jsx)(ey.A, {
                              id: "businessProfiles.verification.code.retry",
                              defaultMessage: "Try again",
                            }),
                          })
                        : null,
                    ],
                  })
                : null),
            (o[19] = b),
            (o[20] = f),
            (o[21] = x),
            (o[22] = c),
            (o[23] = m),
            (o[24] = r))
          : (r = o[24]),
        o[25] !== a || o[26] !== r
          ? ((l = (0, i.jsxs)("div", { className: "flex flex-col gap-6", children: [a, r] })),
            (o[25] = a),
            (o[26] = r),
            (o[27] = l))
          : (l = o[27]),
        l
      )
    }
    var aO = s("wODv"),
      aR = s("CNZc"),
      aD = s("AE0M"),
      aL = s("Fpmo")
    function aF(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w,
        A,
        j,
        S,
        C,
        E,
        k,
        N,
        I,
        P,
        M,
        T,
        O = (0, n.c)(225),
        {
          accountId: R,
          profileId: D,
          flowId: L,
          action: F,
          dnsOnly: U,
          websiteHeading: B,
          initialDeveloperHandoff: q,
          businessName: H,
          requests: Y,
          onResult: G,
          verification: z,
          canChangePhoneNumber: W,
          submitContactChallenge: $,
          onBack: V,
          onCancel: K,
          backDisabled: Q,
          backLoading: X,
        } = e,
        Z = void 0 !== Q && Q,
        J = void 0 !== X && X,
        ee = (0, e_.gh)(eD.u),
        et = (0, ev.A)(),
        es = F.challenge,
        ei = es?.id,
        en = es?.status,
        ea = es?.domain_record,
        er = "submitted" === en,
        el = "verified" === en,
        [eo, ec] = (0, ex.useState)(ea ? "existing" : void 0)
      O[0] !== F.kind ? ((t = "domain" === F.kind && (0, aD.w)()), (O[0] = F.kind), (O[1] = t)) : (t = O[1])
      let eu = t,
        ed =
          "domain" === F.kind &&
          !(void 0 !== U && U) &&
          (F.website_meta_tag_available || F.website_html_file_available || eu),
        ef = "object" == typeof eo ? eo.method : void 0,
        eh = "existing" === eo || eo?.screen === "dns",
        [ep, eg] = (0, ex.useState)(!1),
        [em, eb] = (0, ex.useState)(null),
        [ew, eA] = (0, ex.useState)(!1),
        ej = es?.phone_delivery_channel ?? es?.destination_channel
      if (O[2] !== ea?.name || O[3] !== ea?.name.replace) {
        let e = ea?.name.replace(/\.$/, "")
        ;((s = null == e ? null : (0, aA.FB)(e, { allowPrivateDomains: !0 })),
          (a = null == e || null == s ? null : e.slice(0, -s.length).replace(/\.$/, "") || "@"),
          (O[2] = ea?.name),
          (O[3] = ea?.name.replace),
          (O[4] = s),
          (O[5] = a))
      } else ((s = O[4]), (a = O[5]))
      let eS = a,
        eC = "phone_otp" === F.kind && null != es && null != ej
      O[6] !== es || O[7] !== ej || O[8] !== eC
        ? ((r = () => (eC ? { challengeId: es.id, destinationChannel: ej } : null)),
          (O[6] = es),
          (O[7] = ej),
          (O[8] = eC),
          (O[9] = r))
        : (r = O[9])
      let [ek, eN] = (0, ex.useState)(r)
      eC && ek?.challengeId !== es.id && eN({ challengeId: es.id, destinationChannel: ej })
      let eI = (0, ex.useRef)(null)
      ;(O[10] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = () => {
            let e = new AbortController()
            return ((eI.current = e), () => e.abort())
          }),
          (O[10] = l))
        : (l = O[10]),
        O[11] !== R || O[12] !== F.check_key || O[13] !== F.content_revision_id || O[14] !== L || O[15] !== D
          ? ((o = [R, D, L, F.check_key, F.content_revision_id]),
            (O[11] = R),
            (O[12] = F.check_key),
            (O[13] = F.content_revision_id),
            (O[14] = L),
            (O[15] = D),
            (O[16] = o))
          : (o = O[16]),
        (0, ex.useLayoutEffect)(l, o),
        O[17] !== R || O[18] !== L || O[19] !== D
          ? ((c = ["business-profiles", R, D, "verification", L, "challenge"]),
            (O[17] = R),
            (O[18] = L),
            (O[19] = D),
            (O[20] = c))
          : (c = O[20]),
        O[21] !== R || O[22] !== F.check_key || O[23] !== F.kind || O[24] !== L || O[25] !== D || O[26] !== ee
          ? ((u = (e, t) => {
              let { request: s, action: i, admission: n, attempt: a, lease: r, attempts: l } = t
              r.isCurrent() &&
                (!n.aborted || e !== n.reason) &&
                l.reconcile(a, "uncertain") &&
                (("phone_otp" === i.kind || "email_otp" === i.kind) && "submit" !== s.action && aH(e) && eA(!0),
                (!(e instanceof ez.FetchError) || (0, aE.iS)(e)) && null != i
                  ? (0, aE.zl)(ee.queryClient, R, D, L, i)
                  : (0, aE.hQ)(ee.queryClient, R, D, L, F.check_key),
                ez.FetchError.hasStatus(e, 401, 403, 426) && (0, aC.xz)(ee.queryClient, R, D),
                e instanceof ez.FetchError &&
                  ([404, 409].includes(e.status) ||
                    (("phone_otp" === F.kind || "email_otp" === F.kind) &&
                      "submit" !== s.action &&
                      429 === e.status &&
                      "business_profile_verification_cooldown" === e.errorCode) ||
                    ("domain" === F.kind && "submit" === s.action && aH(e))) &&
                  ee.queryClient.invalidateQueries({ queryKey: ["business-profiles", R, D, "verification", L] }))
            }),
            (O[21] = R),
            (O[22] = F.check_key),
            (O[23] = F.kind),
            (O[24] = L),
            (O[25] = D),
            (O[26] = ee),
            (O[27] = u))
          : (u = O[27]))
      let {
          mutate: eP,
          mutateAsync: eM,
          isPending: eT,
          error: eO,
          variables: eR,
        } = (0, tD.n)({
          mutationKey: c,
          mutationFn: async (e) => {
            let { request: t, admission: s, attempt: i, lease: n, attempts: a } = e
            ;(s.throwIfAborted(), n.throwIfStale())
            let r = { accountId: R, profileId: D, flowId: L, checkKey: F.check_key, signal: n.signal }
            if (null == $) throw Error("Verification provider unavailable")
            let l = await $({ ...r, request: t })
            if (n.isCurrent()) {
              let { proof_issue: e, html_file_download: t, meta_tag_verification: s, ...n } = l
              !(function (e, t, s) {
                if (!s.isCurrent(t)) return
                let i = G(e)
                ;(s.reconcile(t, null == i ? "uncertain" : "completed"),
                  null != i ? (0, aE.hQ)(ee.queryClient, R, D, L, F.check_key) : (0, aE.zl)(ee.queryClient, R, D, L, F))
              })(n, i, a)
            }
            return l
          },
          retry: !1,
          onError: u,
        }),
        eL = "phone_otp" === F.kind ? (0, ak.rl)(F.phone_delivery_channels, F.whatsapp_available) : void 0,
        eF =
          "phone_otp" === F.kind
            ? (0, ak.SI)(eL, F.destination_channels?.length ? F.destination_channels : void 0)?.filter(aq)
            : void 0,
        eU =
          "phone_otp" === F.kind ? (ek?.destinationChannel ?? ej ?? (eF?.includes("sms") ? "sms" : eF?.[0])) : void 0,
        eB = eF?.length === 0,
        eq = "awaiting_response" === en && "whatsapp" === ej && "whatsapp" === eU,
        eH = "sms" === eU && !F.destination_channels?.length,
        eY = !el && null != eU && !eH && !eq && !eF?.includes(eU)
      O[28] !== eR?.request ? ((d = eR?.request ?? {}), (O[28] = eR?.request), (O[29] = d)) : (d = O[29])
      let { action: eG, challenge_id: eW } = d,
        e$ = "start" === eG || "start_phone" === eG,
        eK = "submit" === eG,
        eQ = eT && e$,
        eX = eT && eK,
        eZ = eR?.attempt.selection,
        eJ = eZ?.challengeId === (ei ?? null) && eZ.challengeStatus === (en ?? null) && eZ.channel === (eU ?? null)
      O[30] !== ei || O[31] !== eW || O[32] !== eO || O[33] !== eJ || O[34] !== e$ || O[35] !== eK
        ? ((f = ((eK && eW !== ei) || (e$ && !eJ)) && !ez.FetchError.hasStatus(eO, 401, 403, 404) ? null : eO),
          (O[30] = ei),
          (O[31] = eW),
          (O[32] = eO),
          (O[33] = eJ),
          (O[34] = e$),
          (O[35] = eK),
          (O[36] = f))
        : (f = O[36])
      let e1 = f,
        e2 = ea?.expires_at,
        [e0, e6] = (0, ex.useState)(aB)
      ;(O[37] !== e2 || O[38] !== e0
        ? ((h = () => {
            if (null == e2) return
            let e = Date.parse(e2)
            if (!Number.isFinite(e) || e <= e0) return
            let t = setTimeout(() => e6(Date.now()), Math.max(0, Math.min(e - Date.now(), 0x7fffffff)))
            return () => clearTimeout(t)
          }),
          (p = [e2, e0]),
          (O[37] = e2),
          (O[38] = e0),
          (O[39] = h),
          (O[40] = p))
        : ((h = O[39]), (p = O[40])),
        (0, ex.useEffect)(h, p),
        O[41] !== F.kind || O[42] !== es || O[43] !== e2 || O[44] !== e0 || O[45] !== el
          ? ((g =
              "domain" === F.kind &&
              null != es &&
              !el &&
              null != e2 &&
              (!Number.isFinite(Date.parse(e2)) || Date.parse(e2) <= e0)),
            (O[41] = F.kind),
            (O[42] = es),
            (O[43] = e2),
            (O[44] = e0),
            (O[45] = el),
            (O[46] = g))
          : (g = O[46]))
      let e3 = g,
        e7 = "failed" === en || e3,
        e4 = "phone_otp" === F.kind || "email_otp" === F.kind,
        e5 = e4 ? z?.otp_resend_available_at : void 0,
        [e8, e9] = (0, ex.useState)(null)
      O[47] !== e5 || O[48] !== e8
        ? ((m = null != e5 && e8?.deadline === e5 ? e8.cooldown : (0, av.P$)(e5, 0 / 0)),
          (O[47] = e5),
          (O[48] = e8),
          (O[49] = m))
        : (m = O[49])
      let te = m
      ;(O[50] !== e5
        ? ((_ = () => {
            if (null != e5) return (0, aw.x)(e5, (e) => e9({ deadline: e5, cooldown: e }))
          }),
          (b = [e5]),
          (O[50] = e5),
          (O[51] = _),
          (O[52] = b))
        : ((_ = O[51]), (b = O[52])),
        (0, ex.useEffect)(_, b))
      let tt = e4 && (eQ || (er && z?.otp_send_count === 0)),
        ts = eQ ? em : null,
        ti = e4 && eX
      O[53] !== e1 || O[54] !== e7
        ? ((x = e1 instanceof ez.FetchError && ([401, 403, 404].includes(e1.status) || (409 === e1.status && !e7))),
          (O[53] = e1),
          (O[54] = e7),
          (O[55] = x))
        : (x = O[55])
      let tn = x
      O[56] !== e1 ? ((y = aH(e1)), (O[56] = e1), (O[57] = y)) : (y = O[57])
      let ta = y,
        tr = e4 && ta,
        tl = tr && eK,
        to = eT || tn,
        tc = tr || ew || eY,
        tu = tc || (eB && !eq),
        td = function (e, t) {
          let s = eI.current?.signal
          if (null == s || s.aborted) return
          let i = Y.forAction(F),
            n = i.attempts.begin(
              {
                checkKey: F.check_key,
                target: JSON.stringify([
                  F.kind,
                  F.target_label,
                  "start_phone" === e.action ? "start" : e.action,
                  "submit" === e.action ? e.response : null,
                ]),
                channel: eU ?? null,
                challengeId: e.challenge_id ?? ei ?? null,
                challengeStatus: en ?? null,
              },
              { newAttempt: null == e1 },
            )
          return {
            request: { ...e, idempotency_key: t ?? n.idempotencyKey },
            admission: s,
            attempt: n,
            lease: i.requests.begin(),
            attempts: i.attempts,
            action: F,
          }
        }
      O[58] !== td || O[59] !== eP
        ? ((v = function (e) {
            let t = td(e)
            t && eP(t)
          }),
          (O[58] = td),
          (O[59] = eP),
          (O[60] = v))
        : (v = O[60])
      let tf = v
      O[61] !== td || O[62] !== eM
        ? ((w = function (e, t) {
            let s = td(e, t)
            return s
              ? eM(s).then((e) => (s.lease.throwIfStale(), e))
              : Promise.reject(new DOMException("Website edit changed", "AbortError"))
          }),
          (O[61] = td),
          (O[62] = eM),
          (O[63] = w))
        : (w = O[63])
      let th = w,
        tp = function () {
          if (!tu && (0, av.P$)(e5, Date.now()).available) {
            if ((eg(!1), null != eU && eN({ challengeId: ei, destinationChannel: eU }), null == eU || eH))
              return void tf({ action: "start" })
            tf(
              "whatsapp" === eU
                ? { action: "start_phone", phone_delivery_channel: eU }
                : { action: "start_phone", destination_channel: eU },
            )
          }
        }
      O[64] !== tp
        ? ((A = function (e) {
            ;(eb(e), tp())
          }),
          (O[64] = tp),
          (O[65] = A))
        : (A = O[65])
      let tg = A
      O[66] !== F.kind || O[67] !== es || O[68] !== e2 || O[69] !== e4 || O[70] !== tl || O[71] !== tf
        ? ((j = function (e) {
            if (null == es || tl) return
            if ("domain" === F.kind && null != e2 && Date.parse(e2) <= Date.now()) return void e6(Date.now())
            let t = e4 ? e : null
            tf({ action: "submit", challenge_id: es.id, response: t })
          }),
          (O[66] = F.kind),
          (O[67] = es),
          (O[68] = e2),
          (O[69] = e4),
          (O[70] = tl),
          (O[71] = tf),
          (O[72] = j))
        : (j = O[72])
      let tm = j
      if (null == $) {
        let e
        return (
          O[73] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("p", {
                role: "status",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.providerUnavailable",
                  defaultMessage:
                    "Verification for this change is not available yet. You can return to your profile and keep editing.",
                }),
              })),
              (O[73] = e))
            : (e = O[73]),
          e
        )
      }
      let t_ = null
      if (tn) {
        let e
        ;(O[74] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ey.A, {
              id: "businessProfiles.verification.changed",
              defaultMessage:
                "This verification is no longer available; return to your profile to review the latest change",
            })),
            (O[74] = e))
          : (e = O[74]),
          (t_ = e))
      } else if (null != e1)
        if (ez.FetchError.hasStatus(e1, 429) && "business_profile_verification_cooldown" === e1.errorCode) {
          let e
          ;(O[75] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.cooldown",
                defaultMessage: "Wait 30 seconds before trying again",
              })),
              (O[75] = e))
            : (e = O[75]),
            (t_ = e))
        } else if (ta) {
          let e
          ;(O[76] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, { ...aS.f.limitReached })), (O[76] = e))
            : (e = O[76]),
            (t_ = e))
        } else if (eK && e4) {
          let e
          ;(O[77] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, { ...aS.f.rejected })), (O[77] = e))
            : (e = O[77]),
            (t_ = e))
        } else if (eK && "domain" === F.kind) {
          let e
          ;(O[78] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.domainNotVerified",
                defaultMessage: "We couldn\u2019t verify your domain. Check the DNS record and try again",
              })),
              (O[78] = e))
            : (e = O[78]),
            (t_ = e))
        } else if (e$ && e4) {
          let e
          ;(O[79] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.codeNotSent",
                defaultMessage: "We couldn\u2019t send a code. Please try again",
              })),
              (O[79] = e))
            : (e = O[79]),
            (t_ = e))
        } else if (ez.FetchError.hasStatus(e1, 400, 422)) {
          let e
          ;(O[80] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.invalidResponse",
                defaultMessage: "Check your verification details and try again",
              })),
              (O[80] = e))
            : (e = O[80]),
            (t_ = e))
        } else {
          let e
          ;(O[81] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.requestError",
                defaultMessage: "We couldn\u2019t complete verification. Please try again",
              })),
              (O[81] = e))
            : (e = O[81]),
            (t_ = e))
        }
      else if ("phone_otp" === F.kind && "failed" === en) {
        let e = (0, aN.z)(z, {
          canChangeNumber: void 0 !== W && W,
          offerCallForLandline: eF?.includes("phone_voice_call"),
          confirmedChannels: eL,
        })
        e && (t_ = (0, i.jsx)(ey.A, { ...e }))
      }
      if (ti) {
        let e
        ;(O[82] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ey.A, {
              id: "businessProfiles.verification.verifyingCode",
              defaultMessage: "Verifying\u2026",
            })),
            (O[82] = e))
          : (e = O[82]),
          (S = e))
      } else if (null != K) {
        let e
        ;(O[83] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ey.A, { id: "businessProfiles.verification.contact.cancel", defaultMessage: "Cancel" })),
            (O[83] = e))
          : (e = O[83]),
          (S = e))
      } else {
        let e
        ;(O[84] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ey.A, { id: "businessProfiles.verification.contact.back", defaultMessage: "Back" })),
            (O[84] = e))
          : (e = O[84]),
          (S = e))
      }
      let tb = ti ? eE.$ : sn.d,
        tx = ed && eh && !er && !tn
      O[85] !== tb ||
      O[86] !== Z ||
      O[87] !== J ||
      O[88] !== tx ||
      O[89] !== ef ||
      O[90] !== eT ||
      O[91] !== V ||
      O[92] !== K ||
      O[93] !== S ||
      O[94] !== ti
        ? ((C =
            tx || null != V || null != K
              ? (0, i.jsx)(tb, {
                  type: "button",
                  size: "formAction",
                  radius: "full",
                  color: "outlineGhost",
                  onClick: tx ? () => ec({ screen: "methods", method: ef ?? "manual" }) : (K ?? V),
                  disabled: Z || eT,
                  loading: ti || J,
                  children: S,
                })
              : null),
          (O[85] = tb),
          (O[86] = Z),
          (O[87] = J),
          (O[88] = tx),
          (O[89] = ef),
          (O[90] = eT),
          (O[91] = V),
          (O[92] = K),
          (O[93] = S),
          (O[94] = ti),
          (O[95] = C))
        : (C = O[95])
      let ty = C
      if (ed && !eh) {
        let e,
          t,
          s,
          n,
          a,
          r = null != B,
          l = H ?? F.target_label,
          o = !0 === F.website_meta_tag_available,
          c = !0 === F.website_html_file_available
        return (
          O[96] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (e) => ec({ screen: "dns", method: e })),
              (t = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.manager.website.verified",
                defaultMessage: "We\u2019ll continue checking your profile changes",
              })),
              (O[96] = e),
              (O[97] = t))
            : ((e = O[96]), (t = O[97])),
          O[98] !== th
            ? ((s = async (e, t) => {
                if ("tag" === e) return aY(await th({ action: "start_meta_tag" }, t))
                let s = (await th({ action: "start_html_file" }, t)).html_file_download
                if (!s) throw Error("The website edit did not return a verification file")
                return {
                  kind: e,
                  status: "pending",
                  challengeId: s.challenge_id,
                  download: { ...s, content_type: "text/html" },
                }
              }),
              (O[98] = th),
              (O[99] = s))
            : (s = O[99]),
          O[100] !== F.check_key || O[101] !== th
            ? ((n = async (e) => {
                if ("tag" === e.kind) {
                  let t = aY(await th({ action: "check_meta_tag", challenge_id: e.challengeId }))
                  if (t.challengeId !== e.challengeId) throw Error("The website edit challenge changed")
                  return t
                }
                if (
                  !(await th({ action: "check_html_file", challenge_id: e.challengeId })).flow.checks.some(
                    (t) => t.check_key === F.check_key && t.satisfied_by_verification_id === e.challengeId,
                  )
                )
                  throw Error("The website edit did not return a verified file receipt")
                return { ...e, status: "verified" }
              }),
              (O[100] = F.check_key),
              (O[101] = th),
              (O[102] = n))
            : (n = O[102]),
          O[103] !== F.target_label ||
          O[104] !== ty ||
          O[105] !== eu ||
          O[106] !== ef ||
          O[107] !== q ||
          O[108] !== r ||
          O[109] !== l ||
          O[110] !== o ||
          O[111] !== c ||
          O[112] !== s ||
          O[113] !== n
            ? ((a = (0, i.jsx)(aL.vJ, {
                dialogTitle: r,
                domain: F.target_label,
                initialDeveloperHandoff: q,
                returnToMethods: ef,
                cloudflareEnabled: eu,
                businessName: l,
                tagEnabled: o,
                fileEnabled: c,
                outerBack: ty,
                onDns: e,
                verifiedDescription: t,
                onStart: s,
                onCheck: n,
              })),
              (O[103] = F.target_label),
              (O[104] = ty),
              (O[105] = eu),
              (O[106] = ef),
              (O[107] = q),
              (O[108] = r),
              (O[109] = l),
              (O[110] = o),
              (O[111] = c),
              (O[112] = s),
              (O[113] = n),
              (O[114] = a))
            : (a = O[114]),
          a
        )
      }
      if (e4) {
        let e,
          t,
          s,
          n,
          a,
          r,
          l = null != es && !e7 && !er && !el,
          o = null == es || e7 || ((eY || ep) && !!eF?.length && !el)
        ;(O[115] !== F.target_label || O[116] !== tt
          ? ((e = tt
              ? (0, i.jsx)("p", {
                  className: "text-sm text-secondary",
                  role: "status",
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.verification.sendingCode",
                    defaultMessage: "Sending a code to {target}\u2026",
                    values: { target: F.target_label },
                  }),
                })
              : null),
            (O[115] = F.target_label),
            (O[116] = tt),
            (O[117] = e))
          : (e = O[117]),
          O[118] !== to ||
          O[119] !== ts ||
          O[120] !== ty ||
          O[121] !== es ||
          O[122] !== tn ||
          O[123] !== l ||
          O[124] !== e1 ||
          O[125] !== t_ ||
          O[126] !== eT ||
          O[127] !== tl ||
          O[128] !== tg ||
          O[129] !== tu ||
          O[130] !== te ||
          O[131] !== tm ||
          O[132] !== eK
            ? ((t = l
                ? (0, i.jsx)(
                    aT,
                    {
                      disabled: to || tl,
                      submitting: eT,
                      error: t_,
                      canRetry: null != e1 && eK && !tn && !tl,
                      resendDisabled: to || tu || !te.available,
                      cooldownSeconds: te.seconds,
                      onSubmit: tm,
                      resendLoading: "resend" === ts,
                      onResend: () => tg("resend"),
                      backButton: ty,
                    },
                    es.id,
                  )
                : null),
              (O[118] = to),
              (O[119] = ts),
              (O[120] = ty),
              (O[121] = es),
              (O[122] = tn),
              (O[123] = l),
              (O[124] = e1),
              (O[125] = t_),
              (O[126] = eT),
              (O[127] = tl),
              (O[128] = tg),
              (O[129] = tu),
              (O[130] = te),
              (O[131] = tm),
              (O[132] = eK),
              (O[133] = t))
            : (t = O[133]),
          O[134] !== eY
            ? ((s = eY
                ? (0, i.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.verification.deliveryUnavailable",
                      defaultMessage:
                        "This delivery method is no longer available. Choose another method or use a code you already received",
                    }),
                  })
                : null),
              (O[134] = eY),
              (O[135] = s))
            : (s = O[135]),
          O[136] !== l || O[137] !== t_
            ? ((n =
                null == t_ || l
                  ? null
                  : (0, i.jsx)("p", { className: "text-sm text-danger", role: "alert", children: t_ })),
              (O[136] = l),
              (O[137] = t_),
              (O[138] = n))
            : (n = O[138]))
        let c = o
          ? (0, i.jsxs)("form", {
              className: "flex flex-1 flex-col gap-6 lg:flex-none",
              onSubmit: (e) => {
                ;(e.preventDefault(), to || tg("get-code"))
              },
              "aria-busy": eT,
              children: [
                eF?.length || eB
                  ? (0, i.jsx)(aO.F, {
                      delivery: (0, ak.Qg)(eU),
                      availableDeliveries: eF?.map(ak.Qg).filter(aU),
                      unavailableDeliveryMessages: (0, aN.J)(eL),
                      disabled: to,
                      onChange: (e) => {
                        ;(eg(!0), eN({ challengeId: ei, destinationChannel: (0, ak.E0)(e) }))
                      },
                    })
                  : null,
                (0, i.jsxs)("div", {
                  className: "mt-auto flex gap-2 pt-6 lg:mt-0 lg:pt-0",
                  children: [
                    l ? null : ty,
                    (0, i.jsx)(sn.d, {
                      className: "flex-1 lg:flex-none",
                      type: "submit",
                      size: "formAction",
                      radius: "full",
                      color: "primary",
                      loading: "get-code" === ts,
                      disabled: to || tc || eB || !te.available,
                      children:
                        te.seconds > 0
                          ? (0, i.jsx)(aR.j, { seconds: te.seconds })
                          : (0, i.jsx)(ey.A, {
                              id: "businessProfiles.verification.sendCode",
                              defaultMessage: "Get code",
                            }),
                    }),
                  ],
                }),
              ],
            })
          : null
        return (
          O[139] !== to ||
          O[140] !== ts ||
          O[141] !== ty ||
          O[142] !== eY ||
          O[143] !== o ||
          O[144] !== tg ||
          O[145] !== te ||
          O[146] !== tt ||
          O[147] !== er ||
          O[148] !== el
            ? ((a =
                er || el
                  ? (0, i.jsxs)(i.Fragment, {
                      children: [
                        tt
                          ? null
                          : (0, i.jsx)("p", {
                              role: "status",
                              className: "text-sm text-secondary",
                              children: el
                                ? (0, i.jsx)(ey.A, {
                                    id: "businessProfiles.field.saving",
                                    defaultMessage: "Saving\u2026",
                                  })
                                : (0, i.jsx)(ey.A, {
                                    id: "businessProfiles.verification.checking",
                                    defaultMessage:
                                      "Verification is in progress; you can return to your profile while we check",
                                  }),
                            }),
                        (0, i.jsxs)("div", {
                          className: "flex flex-wrap items-center gap-3",
                          children: [
                            o ? null : ty,
                            er
                              ? (0, i.jsx)(aR.l, {
                                  variant: "inline",
                                  disabled: to || eY || !te.available,
                                  cooldownSeconds: te.seconds,
                                  loading: "resend" === ts,
                                  onResend: () => tg("resend"),
                                })
                              : null,
                          ],
                        }),
                      ],
                    })
                  : null),
              (O[139] = to),
              (O[140] = ts),
              (O[141] = ty),
              (O[142] = eY),
              (O[143] = o),
              (O[144] = tg),
              (O[145] = te),
              (O[146] = tt),
              (O[147] = er),
              (O[148] = el),
              (O[149] = a))
            : (a = O[149]),
          O[150] !== e || O[151] !== t || O[152] !== s || O[153] !== n || O[154] !== c || O[155] !== a
            ? ((r = (0, i.jsxs)("div", {
                className: "flex flex-1 flex-col gap-6 lg:flex-none",
                children: [e, t, s, n, c, a],
              })),
              (O[150] = e),
              (O[151] = t),
              (O[152] = s),
              (O[153] = n),
              (O[154] = c),
              (O[155] = a),
              (O[156] = r))
            : (r = O[156]),
          r
        )
      }
      if ("cloudflare" === ef && !er && !el) {
        let e,
          t,
          s,
          n = null != B
        return (
          O[157] !== th ? ((e = () => th({ action: "start" })), (O[157] = th), (O[158] = e)) : (e = O[158]),
          O[159] !== tm ? ((t = () => tm(null)), (O[159] = tm), (O[160] = t)) : (t = O[160]),
          O[161] !== F ||
          O[162] !== to ||
          O[163] !== ty ||
          O[164] !== t_ ||
          O[165] !== e7 ||
          O[166] !== L ||
          O[167] !== D ||
          O[168] !== eX ||
          O[169] !== n ||
          O[170] !== e ||
          O[171] !== t
            ? ((s = (0, i.jsx)(aG, {
                action: F,
                profileId: D,
                flowId: L,
                dialogTitle: n,
                disabled: to,
                failed: e7,
                verifying: eX,
                startChallenge: e,
                onVerify: t,
                backButton: ty,
                errorMessage: t_,
              })),
              (O[161] = F),
              (O[162] = to),
              (O[163] = ty),
              (O[164] = t_),
              (O[165] = e7),
              (O[166] = L),
              (O[167] = D),
              (O[168] = eX),
              (O[169] = n),
              (O[170] = e),
              (O[171] = t),
              (O[172] = s))
            : (s = O[172]),
          s
        )
      }
      if (null == es || e7) {
        let e, t, s
        ;(O[173] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(ey.A, {
              id: "businessProfiles.verification.verifyDomain",
              defaultMessage: "Verify domain",
            })),
            (O[173] = e))
          : (e = O[173]),
          O[174] !== to || O[175] !== tp || O[176] !== eQ
            ? ((t = (0, i.jsx)(sn.d, {
                className: "flex-1 lg:flex-none",
                size: "formAction",
                radius: "full",
                color: "primary",
                loading: eQ,
                disabled: to,
                onClick: tp,
                children: e,
              })),
              (O[174] = to),
              (O[175] = tp),
              (O[176] = eQ),
              (O[177] = t))
            : (t = O[177]),
          O[178] !== ty || O[179] !== t
            ? ((s = (0, i.jsxs)("div", { className: "mt-auto flex gap-2 pt-6 lg:mt-0 lg:pt-0", children: [ty, t] })),
              (O[178] = ty),
              (O[179] = t),
              (O[180] = s))
            : (s = O[180]),
          (E = s))
      } else if (er || el) {
        let e, t, s, n
        if (el) {
          let t
          ;(O[181] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(ey.A, { id: "businessProfiles.field.saving", defaultMessage: "Saving\u2026" })),
              (O[181] = t))
            : (t = O[181]),
            (e = t))
        } else {
          let t
          ;(O[182] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.checking",
                defaultMessage: "Verification is in progress; you can return to your profile while we check",
              })),
              (O[182] = t))
            : (t = O[182]),
            (e = t))
        }
        ;(O[183] !== e
          ? ((t = (0, i.jsx)("p", { role: "status", className: "text-sm text-secondary", children: e })),
            (O[183] = e),
            (O[184] = t))
          : (t = O[184]),
          O[185] !== ty
            ? ((s = null != ty ? (0, i.jsx)("div", { className: "mt-auto flex lg:mt-0", children: ty }) : null),
              (O[185] = ty),
              (O[186] = s))
            : (s = O[186]),
          O[187] !== t || O[188] !== s
            ? ((n = (0, i.jsxs)(i.Fragment, { children: [t, s] })), (O[187] = t), (O[188] = s), (O[189] = n))
            : (n = O[189]),
          (E = n))
      } else {
        let e, t, s, n
        if (null != e2) {
          let e, t
          ;(O[190] !== e2 ? ((e = Date.parse(e2)), (O[190] = e2), (O[191] = e)) : (e = O[191]),
            O[192] !== e
              ? ((t = (0, i.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, i.jsx)(ey.A, {
                    id: "businessProfiles.verification.dns.recordExpiration",
                    defaultMessage: "Record expires {expiration, date, medium} at {expiration, time, short}",
                    values: { expiration: e },
                  }),
                })),
                (O[192] = e),
                (O[193] = t))
              : (t = O[193]),
            (k = t))
        }
        let a = to || null == ea
        ;(O[194] !== tm ? ((e = () => tm(null)), (O[194] = tm), (O[195] = e)) : (e = O[195]),
          O[196] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.verifyDomain",
                defaultMessage: "Verify domain",
              })),
              (O[196] = t))
            : (t = O[196]),
          O[197] !== eX || O[198] !== a || O[199] !== e
            ? ((s = (0, i.jsx)(sn.d, {
                className: "flex-1 lg:flex-none",
                size: "formAction",
                radius: "full",
                color: "primary",
                loading: eX,
                disabled: a,
                onClick: e,
                children: t,
              })),
              (O[197] = eX),
              (O[198] = a),
              (O[199] = e),
              (O[200] = s))
            : (s = O[200]),
          O[201] !== ty || O[202] !== s
            ? ((n = (0, i.jsxs)("div", { className: "mt-auto flex gap-2 pt-6 lg:mt-0 lg:pt-0", children: [ty, s] })),
              (O[201] = ty),
              (O[202] = s),
              (O[203] = n))
            : (n = O[203]),
          (E = n))
      }
      return (
        O[204] !== B
          ? ((N =
              null != B &&
              (0, i.jsx)(eV.L3, {
                asChild: !0,
                children: (0, i.jsx)("h1", {
                  tabIndex: -1,
                  className: "text-heading-lg leading-7 font-normal outline-none lg:text-heading-app lg:leading-8.5",
                  children: B,
                }),
              })),
            (O[204] = B),
            (O[205] = N))
          : (N = O[205]),
        O[206] !== tn || O[207] !== e3
          ? ((I =
              e3 && !tn
                ? (0, i.jsx)("p", {
                    className: "text-sm text-secondary",
                    role: "status",
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.verification.domain.expired",
                      defaultMessage: "This DNS record has expired. Verify your domain to get a new record",
                    }),
                  })
                : null),
            (O[206] = tn),
            (O[207] = e3),
            (O[208] = I))
          : (I = O[208]),
        O[209] !== t_
          ? ((P =
              null != t_ ? (0, i.jsx)("p", { className: "text-sm text-danger", role: "alert", children: t_ }) : null),
            (O[209] = t_),
            (O[210] = P))
          : (P = O[210]),
        O[211] !== s || O[212] !== eS || O[213] !== ea || O[214] !== e7 || O[215] !== et || O[216] !== er
          ? ((M =
              null == ea || e7 || er
                ? null
                : (0, i.jsx)(aP.m, {
                    variant: "manager",
                    recordName: ea.name,
                    recordValue: ea.value,
                    nameHelp:
                      null == s || null == eS
                        ? void 0
                        : {
                            label: et.formatMessage({
                              id: "businessProfiles.verification.dnsHostHelpLabel",
                              defaultMessage: "Help with DNS name or host",
                            }),
                            content: (0, i.jsxs)("div", {
                              className: "flex flex-col gap-3",
                              children: [
                                (0, i.jsx)("p", {
                                  children: (0, i.jsx)(ey.A, {
                                    id: "businessProfiles.verification.dnsHostHelpBusinessDomain",
                                    defaultMessage:
                                      "Your provider may automatically add {domain} to the end of the name",
                                    values: { domain: `.${s}` },
                                  }),
                                }),
                                (0, i.jsxs)("div", {
                                  className: "flex flex-col gap-2",
                                  children: [
                                    (0, i.jsx)("p", {
                                      className: "font-medium",
                                      children: (0, i.jsx)(ey.A, {
                                        id: "businessProfiles.verification.dnsHostHelpEnterOnly",
                                        defaultMessage: "If so, enter only:",
                                      }),
                                    }),
                                    (0, i.jsx)(aj.CodeSnippet, {
                                      content: eS,
                                      language: "plaintext",
                                      variant: "preview",
                                      showActionBar: !1,
                                      showCopyButton: !1,
                                      shouldWrapCode: !0,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                    valueHelp: {
                      label: et.formatMessage({
                        id: "businessProfiles.verification.dnsValueHelpLabel",
                        defaultMessage: "Help with DNS value",
                      }),
                      content: (0, i.jsx)(ey.A, {
                        id: "businessProfiles.verification.dnsValueHelp",
                        defaultMessage:
                          "Your provider may call this Data, Text, or Content. Copy the entire value shown.",
                      }),
                    },
                  })),
            (O[211] = s),
            (O[212] = eS),
            (O[213] = ea),
            (O[214] = e7),
            (O[215] = et),
            (O[216] = er),
            (O[217] = M))
          : (M = O[217]),
        O[218] !== E || O[219] !== k || O[220] !== N || O[221] !== I || O[222] !== P || O[223] !== M
          ? ((T = (0, i.jsxs)("div", {
              className: "flex flex-1 flex-col gap-6 lg:flex-none",
              children: [N, I, P, M, k, E],
            })),
            (O[218] = E),
            (O[219] = k),
            (O[220] = N),
            (O[221] = I),
            (O[222] = P),
            (O[223] = M),
            (O[224] = T))
          : (T = O[224]),
        T
      )
    }
    function aU(e) {
      return null != e
    }
    function aB() {
      return Date.now()
    }
    function aq(e) {
      return null != (0, ak.Qg)(e)
    }
    function aH(e) {
      return ez.FetchError.hasStatus(e, 429) && "business_profile_verification_limit_reached" === e.errorCode
    }
    function aY(e) {
      let t = e.meta_tag_verification
      if (!t) throw Error("The website edit did not return a verification tag")
      return {
        kind: "tag",
        issue: e.proof_issue,
        challengeId: t.challenge_id,
        status: "verified" === t.status || "expired" === t.status ? t.status : "pending",
        checkAvailableAt: t.check_available_at,
        expiresAt: t.expires_at,
        showExpiration: !0,
        website: t.website,
        tag: t.tag,
      }
    }
    function aG(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u = (0, n.c)(31),
        {
          action: d,
          profileId: f,
          flowId: h,
          dialogTitle: p,
          disabled: g,
          failed: m,
          verifying: _,
          startChallenge: b,
          onVerify: x,
          backButton: y,
          errorMessage: v,
        } = e,
        w = d.challenge,
        A = m ? void 0 : w?.id
      ;(u[0] !== d.check_key || u[1] !== d.content_revision_id || u[2] !== h || u[3] !== f
        ? ((t = JSON.stringify([f, h, d.check_key, d.content_revision_id])),
          (u[0] = d.check_key),
          (u[1] = d.content_revision_id),
          (u[2] = h),
          (u[3] = f),
          (u[4] = t))
        : (t = u[4]),
        u[5] !== d.check_key ||
        u[6] !== d.content_revision_id ||
        u[7] !== w ||
        u[8] !== m ||
        u[9] !== h ||
        u[10] !== f ||
        u[11] !== b
          ? ((s = async () => {
              let e =
                w?.domain_record && !m
                  ? w
                  : (await b()).field.verification_actions.find(
                      (e) => e.check_key === d.check_key && e.content_revision_id === d.content_revision_id,
                    )?.challenge
              return e?.status === "awaiting_response" && e.domain_record
                ? { journey: "edit", business_profile_id: f, flow_id: h, check_key: d.check_key, challenge_id: e.id }
                : void 0
            }),
            (u[5] = d.check_key),
            (u[6] = d.content_revision_id),
            (u[7] = w),
            (u[8] = m),
            (u[9] = h),
            (u[10] = f),
            (u[11] = b),
            (u[12] = s))
          : (s = u[12]),
        u[13] !== v
          ? ((a = null != v && (0, i.jsx)("p", { role: "alert", className: "text-sm text-danger", children: v })),
            (u[13] = v),
            (u[14] = a))
          : (a = u[14]))
      let j = g || m || !w?.domain_record
      return (
        u[15] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, i.jsx)(aI.H, {})), (u[15] = r)) : (r = u[15]),
        u[16] !== x || u[17] !== j || u[18] !== _
          ? ((l = (0, i.jsx)(sn.d, {
              type: "button",
              size: "formAction",
              radius: "full",
              color: "primary",
              disabled: j,
              loading: _,
              onClick: x,
              children: r,
            })),
            (u[16] = x),
            (u[17] = j),
            (u[18] = _),
            (u[19] = l))
          : (l = u[19]),
        u[20] !== y || u[21] !== l
          ? ((o = (0, i.jsxs)(i.Fragment, { children: [y, l] })), (u[20] = y), (u[21] = l), (u[22] = o))
          : (o = u[22]),
        u[23] !== p || u[24] !== g || u[25] !== A || u[26] !== t || u[27] !== s || u[28] !== a || u[29] !== o
          ? ((c = (0, i.jsx)(aI.K, {
              dialogTitle: p,
              currentChallengeId: A,
              scopeKey: t,
              disabled: g,
              resolveTarget: s,
              feedback: a,
              actions: o,
            })),
            (u[23] = p),
            (u[24] = g),
            (u[25] = A),
            (u[26] = t),
            (u[27] = s),
            (u[28] = a),
            (u[29] = o),
            (u[30] = c))
          : (c = u[30]),
        c
      )
    }
    var az = s("jUt5"),
      aW = s("Qsgo"),
      a$ = s("ghcH")
    function aV(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y = (0, n.c)(43),
        { manager: v, section: w, stepKey: A, title: j, children: S, onBack: C, onClose: E, busy: k } = e,
        N = void 0 !== k && k,
        I = (0, ev.A)(),
        [P, M] = (0, ex.useState)(null),
        T = (0, ex.useRef)(null),
        O = (0, ex.useRef)(null)
      return (
        y[0] !== A
          ? ((t = () => {
              ;("code" !== A && T.current?.focus({ preventScroll: !0 }), null != O.current && (O.current.scrollTop = 0))
            }),
            (y[0] = A),
            (y[1] = t))
          : (t = y[1]),
        y[2] !== P || y[3] !== A ? ((s = [P, A]), (y[2] = P), (y[3] = A), (y[4] = s)) : (s = y[4]),
        (0, ex.useLayoutEffect)(t, s),
        y[5] !== P
          ? ((a = () => {
              let e = P?.closest('[role="dialog"]')
              if (e instanceof HTMLElement) return (0, aW.$)(e)
            }),
            (r = [P]),
            (y[5] = P),
            (y[6] = a),
            (y[7] = r))
          : ((a = y[6]), (r = y[7])),
        (0, ex.useLayoutEffect)(a, r),
        y[8] !== N
          ? ((l = {
              "aria-describedby": void 0,
              "aria-modal": !0,
              onInteractOutside: aX,
              onEscapeKeyDown: (e) => {
                N && e.preventDefault()
              },
              onOpenAutoFocus: aQ,
              onCloseAutoFocus: aK,
            }),
            (y[8] = N),
            (y[9] = l))
          : (l = y[9]),
        y[10] !== N || y[11] !== E
          ? ((o = (e) => {
              e || N || E()
            }),
            (y[10] = N),
            (y[11] = E),
            (y[12] = o))
          : (o = y[12]),
        y[13] !== I
          ? ((c = I.formatMessage({
              id: "businessProfiles.verification.backToEditor.accessibleLabel",
              defaultMessage: "Back to the ChatGPT business profile editor",
            })),
            (y[13] = I),
            (y[14] = c))
          : (c = y[14]),
        y[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, i.jsx)(az.M, { variant: "edit" })), (y[15] = u))
          : (u = y[15]),
        y[16] !== N || y[17] !== C || y[18] !== c
          ? ((d = (0, i.jsx)("div", {
              className: "px-6 pt-6 lg:absolute lg:start-6 lg:top-6 lg:z-10 lg:p-0",
              children: (0, i.jsx)(eE.$, {
                type: "button",
                size: "inline",
                color: "ghostActive",
                disabled: N,
                onClick: C,
                "aria-label": c,
                children: u,
              }),
            })),
            (y[16] = N),
            (y[17] = C),
            (y[18] = c),
            (y[19] = d))
          : (d = y[19]),
        y[20] !== j
          ? ((f =
              null != j &&
              (0, i.jsx)(eV.L3, {
                asChild: !0,
                children: (0, i.jsx)("h1", {
                  ref: T,
                  tabIndex: -1,
                  className: "text-heading-lg leading-7 font-normal outline-none lg:text-heading-app lg:leading-8.5",
                  children: j,
                }),
              })),
            (y[20] = j),
            (y[21] = f))
          : (f = y[21]),
        y[22] !== S || y[23] !== f
          ? ((h = (0, i.jsx)("div", {
              className: "flex flex-1 flex-col px-6 py-6 lg:justify-center lg:px-12 lg:py-20 xl:px-20 2xl:px-32",
              children: (0, i.jsxs)("div", {
                className: "mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 lg:flex-none",
                children: [f, S],
              }),
            })),
            (y[22] = S),
            (y[23] = f),
            (y[24] = h))
          : (h = y[24]),
        y[25] !== d || y[26] !== h
          ? ((p = (0, i.jsxs)("div", {
              ref: O,
              className: "relative flex min-w-0 flex-1 flex-col overflow-y-auto",
              children: [d, h],
            })),
            (y[25] = d),
            (y[26] = h),
            (y[27] = p))
          : (p = y[27]),
        y[28] !== I ? ((g = I.formatMessage(ia.W.preview)), (y[28] = I), (y[29] = g)) : (g = y[29]),
        y[30] !== v || y[31] !== w
          ? ((m = (0, i.jsx)("div", {
              className: "max-h-full w-full max-w-sm overflow-y-auto rounded-3xl bg-surface-card",
              children: (0, i.jsx)(aZ, { manager: v, section: w }),
            })),
            (y[30] = v),
            (y[31] = w),
            (y[32] = m))
          : (m = y[32]),
        y[33] !== g || y[34] !== m
          ? ((_ = (0, i.jsx)("aside", {
              className: "hidden min-h-0 w-1/2 shrink-0 items-center justify-center bg-surface-tertiary p-12 lg:flex",
              "aria-label": g,
              children: m,
            })),
            (y[33] = g),
            (y[34] = m),
            (y[35] = _))
          : (_ = y[35]),
        y[36] !== p || y[37] !== _
          ? ((b = (0, i.jsxs)("main", {
              ref: M,
              className: "relative flex h-full min-h-0 min-w-0 overflow-hidden bg-surface-card text-default",
              children: [p, _],
            })),
            (y[36] = p),
            (y[37] = _),
            (y[38] = b))
          : (b = y[38]),
        y[39] !== b || y[40] !== l || y[41] !== o
          ? ((x = (0, i.jsx)(eV.lG, {
              open: !0,
              modal: !1,
              unstyledContent: !0,
              viewportSized: !0,
              showDialogClose: !1,
              contentProps: l,
              onOpenChange: o,
              children: b,
            })),
            (y[39] = b),
            (y[40] = l),
            (y[41] = o),
            (y[42] = x))
          : (x = y[42]),
        x
      )
    }
    function aK(e) {
      return e.preventDefault()
    }
    function aQ(e) {
      return e.preventDefault()
    }
    function aX(e) {
      return e.preventDefault()
    }
    function aZ(e) {
      let t,
        s,
        a,
        r,
        l = (0, n.c)(8),
        { manager: o, section: c } = e,
        u = (0, ex.useRef)(null),
        [d, f] = (0, ex.useState)(!1)
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => {
              let e = u.current
              if (null == e) return
              let t = () => f(e.getBoundingClientRect().width > 0)
              t()
              let s = new ResizeObserver(t)
              return (s.observe(e), () => s.disconnect())
            }),
            (s = []),
            (l[0] = t),
            (l[1] = s))
          : ((t = l[0]), (s = l[1])),
        (0, ex.useEffect)(t, s),
        l[2] !== o || l[3] !== c || l[4] !== d
          ? ((a = d ? (0, i.jsx)(a$.Z, { manager: o, section: c, inDialog: !0 }) : null),
            (l[2] = o),
            (l[3] = c),
            (l[4] = d),
            (l[5] = a))
          : (a = l[5]),
        l[6] !== a ? ((r = (0, i.jsx)("div", { ref: u, children: a })), (l[6] = a), (l[7] = r)) : (r = l[7]),
        r
      )
    }
    function aJ(e) {
      let t,
        s = (0, n.c)(5),
        { manager: a, flowId: r, submitContactChallenge: l } = e,
        { accountId: o } = (0, eS.As)()
      return (
        s[0] !== o || s[1] !== r || s[2] !== a || s[3] !== l
          ? ((t =
              null == o
                ? (0, i.jsx)(st.Bz, { variant: "form" })
                : (0, i.jsx)(
                    a1,
                    { accountId: o, manager: a, flowId: r, submitContactChallenge: l },
                    `${o}:${a.profile.business_profile_id}:${r}`,
                  )),
            (s[0] = o),
            (s[1] = r),
            (s[2] = a),
            (s[3] = l),
            (s[4] = t))
          : (t = s[4]),
        t
      )
    }
    function a1(e) {
      let t,
        s,
        a,
        r,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w,
        A,
        j,
        S,
        C,
        E,
        k,
        N,
        I,
        P,
        M,
        T,
        O,
        R,
        D,
        L,
        F,
        U,
        B,
        q,
        H,
        Y = (0, n.c)(262),
        { accountId: G, manager: z, flowId: W, submitContactChallenge: $ } = e,
        V = (0, e_.gh)(eD.u),
        K = (0, eA.Zp)(),
        [Q] = (0, eA.ok)(),
        X = (0, ev.A)(),
        Z = (0, ex.useContext)(eA.hf),
        J = (0, ex.useRef)(!1),
        ee = z.profile.business_profile_id
      Y[0] !== G || Y[1] !== W || Y[2] !== ee
        ? ((t = () => (0, aE.XF)({ accountId: G, subjectId: ee, flowId: W })),
          (Y[0] = G),
          (Y[1] = W),
          (Y[2] = ee),
          (Y[3] = t))
        : (t = Y[3])
      let [et] = (0, ex.useState)(t)
      Y[4] !== G || Y[5] !== W || Y[6] !== ee
        ? ((s = ["business-profiles", G, ee, "verification", W]), (Y[4] = G), (Y[5] = W), (Y[6] = ee), (Y[7] = s))
        : (s = Y[7])
      let es = s
      Y[8] !== es ? ((a = [...es, "challenge"]), (Y[8] = es), (Y[9] = a)) : (a = Y[9])
      let ei = a
      Y[10] !== ei ? ((r = { mutationKey: ei }), (Y[10] = ei), (Y[11] = r)) : (r = Y[11])
      let en = (0, eg.l)(r) > 0
      ;(Y[12] !== G || Y[13] !== W || Y[14] !== ee || Y[15] !== V.queryClient
        ? ((l = (0, aE.hS)(V.queryClient, G, ee, W)),
          (Y[12] = G),
          (Y[13] = W),
          (Y[14] = ee),
          (Y[15] = V.queryClient),
          (Y[16] = l))
        : (l = Y[16]),
        Y[17] !== l ? ((o = { ...l, staleTime: 3e3, refetchInterval: !1 }), (Y[17] = l), (Y[18] = o)) : (o = Y[18]))
      let { data: ea, error: er, isPending: el, refetch: eo } = (0, ep.I)(o)
      Y[19] !== eo ? ((c = { mutationFn: () => eo({ cancelRefetch: !1 }) }), (Y[19] = eo), (Y[20] = c)) : (c = Y[20])
      let { mutate: ec, isPending: eu } = (0, tD.n)(c)
      if (Y[21] !== ea || Y[22] !== z.fields) {
        let e
        ;(Y[24] !== ea ? ((e = (e) => e.field_key === ea?.field.field_key), (Y[24] = ea), (Y[25] = e)) : (e = Y[25]),
          (u = z.fields.find(e)),
          (Y[21] = ea),
          (Y[22] = z.fields),
          (Y[23] = u))
      } else u = Y[23]
      let ed = u
      if (Y[26] !== W || Y[27] !== el || Y[28] !== z.fields) {
        let e
        ;(Y[31] !== W ? ((e = (e) => e.current_revision?.flow_id === W), (Y[31] = W), (Y[32] = e)) : (e = Y[32]),
          (d = z.fields.find(e)),
          (f = el
            ? (function (e, t) {
                if (
                  e?.field_key !== "website" ||
                  !e.can_edit ||
                  e.verification_flow_id !== t ||
                  null == e.pending_revision_id ||
                  e.pending_revision_id !== e.current_revision?.id ||
                  1 !== e.verification_actions.length
                )
                  return
                let s = e.verification_actions[0]
                if (
                  "domain" === s.kind &&
                  s.content_revision_id === e.pending_revision_id &&
                  (s.website_meta_tag_available || s.website_html_file_available)
                )
                  return e
              })(d, W)
            : void 0),
          (Y[26] = W),
          (Y[27] = el),
          (Y[28] = z.fields),
          (Y[29] = d),
          (Y[30] = f))
      } else ((d = Y[29]), (f = Y[30]))
      let ef = f,
        eh = ed ?? ea?.field ?? ef,
        em = eh ?? d,
        eb = em?.field_key,
        ew = "email" === eb,
        ej = "phone" === eb || ew,
        eS = "website" === eb,
        eC = ej || eS,
        eE = em?.current_revision?.flow_id === W,
        ek = eC && eE
      ;(Y[33] !== eS || Y[34] !== ew
        ? ((h = "phone_otp"), eS ? (h = "domain") : ew && (h = "email_otp"), (Y[33] = eS), (Y[34] = ew), (Y[35] = h))
        : (h = Y[35]),
        Y[36] !== eh ? ((p = eh ?? {}), (Y[36] = eh), (Y[37] = p)) : (p = Y[37]))
      let {
        verification_actions: eN,
        current_revision: eI,
        approved_revision: eP,
        pending_revision_id: eM,
        section: eT,
      } = p
      Y[38] !== eN ? ((g = void 0 === eN ? [] : eN), (Y[38] = eN), (Y[39] = g)) : (g = Y[39])
      let eR = g
      if (Y[40] !== eR || Y[41] !== h) {
        let e
        ;(Y[43] !== h ? ((e = (e) => e.kind === h), (Y[43] = h), (Y[44] = e)) : (e = Y[44]),
          (m = eR.find(e)),
          (Y[40] = eR),
          (Y[41] = h),
          (Y[42] = m))
      } else m = Y[42]
      let eL = m,
        eF = eR.filter(a6),
        eU = eI?.id
      ;(Y[45] !== et ? ((_ = () => () => et.cancel()), (Y[45] = et), (Y[46] = _)) : (_ = Y[46]),
        Y[47] !== eU || Y[48] !== et ? ((b = [et, eU]), (Y[47] = eU), (Y[48] = et), (Y[49] = b)) : (b = Y[49]),
        (0, ex.useLayoutEffect)(_, b))
      let eB = eT ?? d?.section ?? z.capabilities.editable_sections[0] ?? "about",
        eq = ea?.flow.status === "superseded" || (null != eI && eI.flow_id !== W)
      Y[50] !== ea || Y[51] !== em || Y[52] !== W || Y[53] !== eE || Y[54] !== eq
        ? ((x =
            (null == ea || (0, aE.pM)(ea)) &&
            !eq &&
            eE &&
            em.verification_flow_id === W &&
            !0 === em.can_cancel_pending),
          (Y[50] = ea),
          (Y[51] = em),
          (Y[52] = W),
          (Y[53] = eE),
          (Y[54] = eq),
          (Y[55] = x))
        : (x = Y[55])
      let eH = x
      Y[56] !== G || Y[57] !== W || Y[58] !== ee || Y[59] !== V.queryClient || Y[60] !== eB
        ? ((y = { mutationFn: () => (0, a_.p)(V.queryClient, G, ee, W, eB), retry: !1 }),
          (Y[56] = G),
          (Y[57] = W),
          (Y[58] = ee),
          (Y[59] = V.queryClient),
          (Y[60] = eB),
          (Y[61] = y))
        : (y = Y[61])
      let { mutate: eY, isPending: eG, error: ez, data: eW } = (0, tD.n)(y)
      Y[62] !== ea || Y[63] !== er
        ? ((v = null != ea && (0, aE.iS)(er)), (Y[62] = ea), (Y[63] = er), (Y[64] = v))
        : (v = Y[64])
      let e$ = v,
        eV = !eq && (null == er || e$),
        eK = (ea?.flow.status === "approved" || (eI?.flow_id === W && eP?.id === eU)) && eV
      Y[65] !== X || Y[66] !== K || Y[67] !== ee || Y[68] !== V || Y[69] !== eB
        ? ((w = () => {
            ;(V.get(eO.Id).success(X.formatMessage({ id: "businessProfiles.field.saved", defaultMessage: "Saved" })),
              K((0, sa.Ds)(ee, `edit/${eB}`), { replace: !0 }))
          }),
          (Y[65] = X),
          (Y[66] = K),
          (Y[67] = ee),
          (Y[68] = V),
          (Y[69] = eB),
          (Y[70] = w))
        : (w = Y[70])
      let eQ = (0, ex.useEffectEvent)(w)
      ;(Y[71] !== eK || Y[72] !== eG || Y[73] !== eQ
        ? ((A = () => {
            !eK || eG || J.current || ((J.current = !0), eQ())
          }),
          (Y[71] = eK),
          (Y[72] = eG),
          (Y[73] = eQ),
          (Y[74] = A))
        : (A = Y[74]),
        Y[75] !== eK || Y[76] !== eG ? ((j = [eK, eG]), (Y[75] = eK), (Y[76] = eG), (Y[77] = j)) : (j = Y[77]),
        (0, ex.useEffect)(A, j),
        Y[78] !== G || Y[79] !== z.fields || Y[80] !== ee || Y[81] !== es || Y[82] !== V
          ? ((S = function (e) {
              V.queryClient.cancelQueries({ queryKey: es, exact: !0 })
              let t = (0, nm.pB)(
                V,
                G,
                ee,
                e,
                z.fields.find((t) => t.field_key === e.field.field_key)?.revision,
                "mutation",
              )
              if (null != t) return (V.queryClient.setQueryData(es, t), t)
            }),
            (Y[78] = G),
            (Y[79] = z.fields),
            (Y[80] = ee),
            (Y[81] = es),
            (Y[82] = V),
            (Y[83] = S))
          : (S = Y[83]))
      let eX = S
      Y[84] !== eH ||
      Y[85] !== ei ||
      Y[86] !== eY ||
      Y[87] !== ek ||
      Y[88] !== eG ||
      Y[89] !== em ||
      Y[90] !== W ||
      Y[91] !== X ||
      Y[92] !== K ||
      Y[93] !== ee ||
      Y[94] !== eo ||
      Y[95] !== et ||
      Y[96] !== V ||
      Y[97] !== eB
        ? ((C = function (e, t) {
            !eH || eG || V.queryClient.isMutating({ mutationKey: ei }) > 0
              ? t?.()
              : (et.retireRequests(),
                eY(void 0, {
                  onSuccess: (s) => {
                    let i = () => {
                      ;((J.current = !0),
                        ("approved" === s.flow.status || (null != em && null != (0, nm.f8)(em, s.flow))) &&
                          V.get(eO.Id).success(
                            X.formatMessage({
                              id: "businessProfiles.field.publishedBeforeDiscard",
                              defaultMessage: "This edit was already published",
                            }),
                          ),
                        null != e ? e() : K((0, sa.Ds)(ee, `edit/${eB}`), { replace: !0 }))
                    }
                    ;(0, nm.yt)(s.flow.status)
                      ? ek
                        ? eo({ throwOnError: !0, cancelRefetch: !1 }).then(
                            (e) => {
                              e.data?.flow.id !== W ||
                              ((0, aE.pM)(e.data) && e.data.field.verification_actions.length > 0)
                                ? t?.()
                                : i()
                            },
                            () => t?.(),
                          )
                        : t?.()
                      : i()
                  },
                  onError: t,
                }))
          }),
          (Y[84] = eH),
          (Y[85] = ei),
          (Y[86] = eY),
          (Y[87] = ek),
          (Y[88] = eG),
          (Y[89] = em),
          (Y[90] = W),
          (Y[91] = X),
          (Y[92] = K),
          (Y[93] = ee),
          (Y[94] = eo),
          (Y[95] = et),
          (Y[96] = V),
          (Y[97] = eB),
          (Y[98] = C))
        : (C = Y[98])
      let eZ = C,
        eJ = ek && eH
      Y[99] !== eJ ||
      Y[100] !== ei ||
      Y[101] !== eZ ||
      Y[102] !== eG ||
      Y[103] !== K ||
      Y[104] !== ee ||
      Y[105] !== V.queryClient ||
      Y[106] !== eB
        ? ((E = function () {
            if (!(eG || V.queryClient.isMutating({ mutationKey: ei }) > 0)) {
              if (eJ) return void eZ()
              K((0, sa.Ds)(ee, `edit/${eB}`))
            }
          }),
          (Y[99] = eJ),
          (Y[100] = ei),
          (Y[101] = eZ),
          (Y[102] = eG),
          (Y[103] = K),
          (Y[104] = ee),
          (Y[105] = V.queryClient),
          (Y[106] = eB),
          (Y[107] = E))
        : (E = Y[107])
      let e1 = E
      ;(Y[108] !== G ||
      Y[109] !== eH ||
      Y[110] !== ek ||
      Y[111] !== W ||
      Y[112] !== ee ||
      Y[113] !== V.queryClient ||
      Y[114] !== eB
        ? ((k = () => {
            if (!eH || !ek) return
            let e = () => {
              J.current || (0, a_.p)(V.queryClient, G, ee, W, eB, !0).catch(a0)
            }
            return (window.addEventListener("pagehide", e), () => window.removeEventListener("pagehide", e))
          }),
          (Y[108] = G),
          (Y[109] = eH),
          (Y[110] = ek),
          (Y[111] = W),
          (Y[112] = ee),
          (Y[113] = V.queryClient),
          (Y[114] = eB),
          (Y[115] = k))
        : (k = Y[115]),
        Y[116] !== G || Y[117] !== eH || Y[118] !== ek || Y[119] !== W || Y[120] !== ee || Y[121] !== V || Y[122] !== eB
          ? ((N = [eH, ek, V, G, ee, W, eB]),
            (Y[116] = G),
            (Y[117] = eH),
            (Y[118] = ek),
            (Y[119] = W),
            (Y[120] = ee),
            (Y[121] = V),
            (Y[122] = eB),
            (Y[123] = N))
          : (N = Y[123]),
        (0, ex.useEffect)(k, N))
      let e2 = eL?.challenge?.status === "awaiting_response",
        e0 = eL?.challenge?.domain_record
      Y[124] !== e2 || Y[125] !== e0 || Y[126] !== eS || Y[127] !== eL
        ? ((I =
            eS &&
            (e2 && e0
              ? (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.domainDescription",
                  defaultMessage: "Verify {target} by adding this DNS record with your domain provider",
                  values: { target: (0, i.jsx)("bdi", { className: "wrap-anywhere", children: eL.target_label }) },
                })
              : (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.domain.title",
                  defaultMessage: "Verify your website",
                }))),
          (Y[124] = e2),
          (Y[125] = e0),
          (Y[126] = eS),
          (Y[127] = eL),
          (Y[128] = I))
        : (I = Y[128])
      let e6 = I,
        e3 = eS && 1 === eF.length && null != eL,
        e7 = null != eh && eF.length > 0,
        e4 = eG || en
      if (el && !ef) {
        let e
        ;(Y[129] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(st.Bz, { variant: "form" })), (Y[129] = e))
          : (e = Y[129]),
          (P = e))
      } else if (null == er || e$)
        if (null != ea && eq) {
          let e
          ;(Y[137] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("p", {
                role: "status",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.superseded",
                  defaultMessage: "This verification is no longer needed because you saved a newer change",
                }),
              })),
              (Y[137] = e))
            : (e = Y[137]),
            (P = e))
        } else if (eK) {
          let e
          ;(Y[138] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("p", {
                role: "status",
                children: (0, i.jsx)(ey.A, { id: "businessProfiles.field.saved", defaultMessage: "Saved" }),
              })),
              (Y[138] = e))
            : (e = Y[138]),
            (P = e))
        } else if (null != ea && !(0, aE.pM)(ea) && eh?.latest_failure?.verification_unavailable) {
          let e
          ;(Y[139] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("p", {
                role: "status",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.unavailable",
                  defaultMessage: "Something went wrong, please try again",
                }),
              })),
              (Y[139] = e))
            : (e = Y[139]),
            (P = e))
        } else if (null != ea && (!(0, aE.pM)(ea) || am()(eM))) {
          let e
          ;(Y[140] !== eh
            ? ((e = (0, i.jsx)("p", {
                role: "status",
                children:
                  eh?.latest_failure != null
                    ? (0, i.jsx)(ay.R, { failure: eh.latest_failure, fieldKey: eh.field_key })
                    : (0, i.jsx)(ey.A, {
                        id: "businessProfiles.verification.inactive",
                        defaultMessage: "This verification has ended; return to your profile to review the change",
                      }),
              })),
              (Y[140] = eh),
              (Y[141] = e))
            : (e = Y[141]),
            (P = e))
        } else if (e7 && !eh.can_edit) {
          let e
          ;(Y[142] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("p", {
                role: "status",
                children: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.actionsUnavailable",
                  defaultMessage: "Verification is unavailable right now",
                }),
              })),
              (Y[142] = e))
            : (e = Y[142]),
            (P = e))
        } else if (e7) {
          let e
          ;(Y[143] !== G ||
          Y[144] !== e4 ||
          Y[145] !== eX ||
          Y[146] !== e1 ||
          Y[147] !== eH ||
          Y[148] !== ea ||
          Y[149] !== eZ ||
          Y[150] !== eG ||
          Y[151] !== eh ||
          Y[152] !== W ||
          Y[153] !== z.profile.display_name ||
          Y[154] !== ee ||
          Y[155] !== et ||
          Y[156] !== V.queryClient ||
          Y[157] !== Q ||
          Y[158] !== $ ||
          Y[159] !== e3 ||
          Y[160] !== e6
            ? ((e = (e) =>
                (0, i.jsx)(
                  aF,
                  {
                    accountId: G,
                    profileId: ee,
                    flowId: W,
                    action: e,
                    websiteHeading: e3 ? e6 : void 0,
                    dnsOnly: "dns" === Q.get("websiteVerification"),
                    initialDeveloperHandoff: V.queryClient.getQueryData([
                      "business-profiles",
                      G,
                      ee,
                      "verification-drafts",
                    ])?.[W]?.developerHandoff,
                    businessName: z.profile.display_name,
                    requests: et,
                    verification: ea?.flow.verifications.find((t) => t.id === e.challenge?.id),
                    canChangePhoneNumber: "phone" === eh.field_key,
                    submitContactChallenge: $,
                    onBack: e1,
                    onCancel: "phone_otp" === e.kind && eH ? () => eZ() : void 0,
                    backDisabled: e4,
                    backLoading: eG,
                    onResult: eX,
                  },
                  `${e.check_key}:${e.content_revision_id}`,
                )),
              (Y[143] = G),
              (Y[144] = e4),
              (Y[145] = eX),
              (Y[146] = e1),
              (Y[147] = eH),
              (Y[148] = ea),
              (Y[149] = eZ),
              (Y[150] = eG),
              (Y[151] = eh),
              (Y[152] = W),
              (Y[153] = z.profile.display_name),
              (Y[154] = ee),
              (Y[155] = et),
              (Y[156] = V.queryClient),
              (Y[157] = Q),
              (Y[158] = $),
              (Y[159] = e3),
              (Y[160] = e6),
              (Y[161] = e))
            : (e = Y[161]),
            (P = eF.map(e)))
        } else {
          let e
          ;(Y[162] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("p", {
                role: "status",
                children: (0, i.jsx)(ey.A, { id: "businessProfiles.field.saving", defaultMessage: "Saving\u2026" }),
              })),
              (Y[162] = e))
            : (e = Y[162]),
            (P = e))
        }
      else {
        let e, t, s, n
        ;(Y[130] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)("p", {
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.loadError",
                defaultMessage: "This verification couldn\u2019t be loaded",
              }),
            })),
            (Y[130] = e))
          : (e = Y[130]),
          Y[131] !== ec ? ((t = () => ec()), (Y[131] = ec), (Y[132] = t)) : (t = Y[132]),
          Y[133] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, i.jsx)(ey.A, { id: "businessProfiles.verification.retryLoad", defaultMessage: "Try again" })),
              (Y[133] = s))
            : (s = Y[133]),
          Y[134] !== eu || Y[135] !== t
            ? ((n = (0, i.jsxs)("div", {
                className: "flex flex-col items-start gap-3",
                role: "alert",
                children: [
                  e,
                  (0, i.jsx)(sn.d, { size: "formAction", color: "secondary", loading: eu, onClick: t, children: s }),
                ],
              })),
              (Y[134] = eu),
              (Y[135] = t),
              (Y[136] = n))
            : (n = Y[136]),
          (P = n))
      }
      ;(Y[163] !== z.fields ? ((M = z.fields.map(a2)), (Y[163] = z.fields), (Y[164] = M)) : (M = Y[164]),
        Y[165] !== z || Y[166] !== M
          ? ((T = { ...z, fields: M }), (Y[165] = z), (Y[166] = M), (Y[167] = T))
          : (T = Y[167]))
      let e5 = T
      Y[168] !== ec || Y[169] !== eu || Y[170] !== e$
        ? ((O = e$
            ? (0, i.jsxs)("div", {
                className: "flex flex-col items-start gap-3",
                role: "status",
                children: [
                  (0, i.jsx)("p", {
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.verification.refreshError",
                      defaultMessage: "Couldn\u2019t refresh this verification. Your progress is still here",
                    }),
                  }),
                  (0, i.jsx)(sn.d, {
                    size: "formAction",
                    color: "secondary",
                    loading: eu,
                    onClick: () => ec(),
                    children: (0, i.jsx)(ey.A, {
                      id: "businessProfiles.verification.retryLoad",
                      defaultMessage: "Try again",
                    }),
                  }),
                ],
              })
            : null),
          (Y[168] = ec),
          (Y[169] = eu),
          (Y[170] = e$),
          (Y[171] = O))
        : (O = Y[171])
      let e8 = O
      if (eC) {
        let e, t, s, n, a, r, l, o, c
        if (!eG && !eK && null != ea && eh?.latest_failure == null && ("cancelled" === ea.flow.status || am()(eM))) {
          let e,
            t,
            s = `edit/${eB}`
          return (
            Y[172] !== ee || Y[173] !== s
              ? ((e = (0, sa.Ds)(ee, s)), (Y[172] = ee), (Y[173] = s), (Y[174] = e))
              : (e = Y[174]),
            Y[175] !== e ? ((t = (0, i.jsx)(eA.C5, { replace: !0, to: e })), (Y[175] = e), (Y[176] = t)) : (t = Y[176]),
            t
          )
        }
        Y[177] !== eK ||
        Y[178] !== ea ||
        Y[179] !== eh?.can_edit ||
        Y[180] !== eV ||
        Y[181] !== eM ||
        Y[182] !== $ ||
        Y[183] !== eL
          ? ((e = null != eL && null != $ && eh?.can_edit && null != ea && (0, aE.pM)(ea) && !am()(eM) && eV && !eK),
            (Y[177] = eK),
            (Y[178] = ea),
            (Y[179] = eh?.can_edit),
            (Y[180] = eV),
            (Y[181] = eM),
            (Y[182] = $),
            (Y[183] = eL),
            (Y[184] = e))
          : (e = Y[184])
        let u = e,
          d = ej && u && e2,
          f = ej && u && (eL?.challenge == null || "failed" === eL.challenge.status),
          h = "status"
        Y[185] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)(ey.A, {
              id: "businessProfiles.verification.phone.title",
              defaultMessage: "Verify your phone number",
            })),
            (Y[185] = t))
          : (t = Y[185])
        let p = t
        if (ew) {
          let e
          ;(Y[186] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.email.title",
                defaultMessage: "Verify your email address",
              })),
              (Y[186] = e))
            : (e = Y[186]),
            (p = e))
        }
        if ((eS && ((p = u && e3 ? null : e6), u && e0 && (h = "domain")), d)) {
          let e
          ;((h = "code"),
            Y[187] !== ew || Y[188] !== eL.target_label
              ? ((e = ew
                  ? (0, i.jsx)(ey.A, {
                      id: "businessProfiles.verification.email.codeTitle",
                      defaultMessage: "Enter the verification code sent to {email}",
                      values: {
                        email: (0, i.jsx)("bdi", { className: "block wrap-anywhere", children: eL.target_label }),
                      },
                    })
                  : (0, i.jsx)(ey.A, {
                      id: "businessProfiles.verification.phone.codeTitle",
                      defaultMessage: "Enter the verification code sent to {phone}",
                      values: { phone: (0, i.jsx)("bdi", { className: "block", children: eL.target_label }) },
                    })),
                (Y[187] = ew),
                (Y[188] = eL.target_label),
                (Y[189] = e))
              : (e = Y[189]),
            (p = e))
        } else if (f)
          if (((h = "delivery"), ew)) {
            let e
            ;(Y[190] !== z.profile.display_name
              ? ((e = (0, i.jsx)(ey.A, {
                  id: "businessProfiles.verification.email.businessTitle",
                  defaultMessage:
                    "We\u2019ll send a verification code to an email address associated with {businessName}",
                  values: {
                    businessName: (0, i.jsx)("bdi", { className: "wrap-anywhere", children: z.profile.display_name }),
                  },
                })),
                (Y[190] = z.profile.display_name),
                (Y[191] = e))
              : (e = Y[191]),
              (p = e))
          } else {
            let e
            ;(Y[192] !== eL.destination_channels?.length || Y[193] !== eL.target_label
              ? ((e = eL.destination_channels?.length
                  ? (0, i.jsx)(ey.A, {
                      id: "businessProfiles.verification.phone.deliveryTitle",
                      defaultMessage: "How would you like to receive a verification code at {phone}?",
                      values: { phone: (0, i.jsx)("bdi", { children: eL.target_label }) },
                    })
                  : (0, i.jsx)(ey.A, {
                      id: "businessProfiles.verification.phone.sendTitle",
                      defaultMessage: "Send a verification code to {phone}",
                      values: { phone: (0, i.jsx)("bdi", { children: eL.target_label }) },
                    })),
                (Y[192] = eL.destination_channels?.length),
                (Y[193] = eL.target_label),
                (Y[194] = e))
              : (e = Y[194]),
              (p = e))
          }
        return (
          Y[195] !== e1 || Y[196] !== eH || Y[197] !== eZ
            ? ((s = () => {
                eH ? eZ() : e1()
              }),
              (Y[195] = e1),
              (Y[196] = eH),
              (Y[197] = eZ),
              (Y[198] = s))
            : (s = Y[198]),
          Y[199] !== eJ || Y[200] !== Z || Y[201] !== eZ
            ? ((n = null != Z ? (0, i.jsx)(a3, { shouldDiscard: () => eJ && !J.current, onLeave: eZ }) : null),
              (Y[199] = eJ),
              (Y[200] = Z),
              (Y[201] = eZ),
              (Y[202] = n))
            : (n = Y[202]),
          Y[203] !== eH || Y[204] !== ez || Y[205] !== eW
            ? ((a =
                null != ez || (null != eW && eH && (0, nm.yt)(eW.flow.status))
                  ? (0, i.jsx)("p", {
                      role: "alert",
                      className: "text-sm text-danger",
                      children: (0, i.jsx)(ey.A, {
                        id: "businessProfiles.verification.discard.error",
                        defaultMessage: "Couldn\u2019t discard this change. Try again",
                      }),
                    })
                  : null),
              (Y[203] = eH),
              (Y[204] = ez),
              (Y[205] = eW),
              (Y[206] = a))
            : (a = Y[206]),
          Y[207] !== f || Y[208] !== ew || Y[209] !== z.profile || Y[210] !== eL
            ? ((r =
                ew && f
                  ? (0, i.jsxs)("div", {
                      className:
                        "flex w-full max-w-full min-w-0 items-center gap-2 self-start rounded-xl border border-default p-4 lg:w-fit",
                      children: [
                        (0, i.jsx)("span", {
                          className: "shrink-0 rounded-full ring-1 ring-border",
                          children: (0, i.jsx)(ni.R, { profile: z.profile }),
                        }),
                        (0, i.jsx)("bdi", {
                          className: "min-w-0 text-sm font-semibold wrap-anywhere",
                          children: eL.target_label,
                        }),
                      ],
                    })
                  : null),
              (Y[207] = f),
              (Y[208] = ew),
              (Y[209] = z.profile),
              (Y[210] = eL),
              (Y[211] = r))
            : (r = Y[211]),
          Y[212] !== e4 || Y[213] !== P || Y[214] !== eG || Y[215] !== r
            ? ((l = (0, i.jsxs)("fieldset", {
                className: "flex min-w-0 flex-1 flex-col gap-6 lg:flex-none",
                disabled: e4,
                "aria-busy": eG,
                children: [r, P],
              })),
              (Y[212] = e4),
              (Y[213] = P),
              (Y[214] = eG),
              (Y[215] = r),
              (Y[216] = l))
            : (l = Y[216]),
          Y[217] !== e4 || Y[218] !== e1 || Y[219] !== eG || Y[220] !== u
            ? ((o = u
                ? null
                : (0, i.jsx)("div", {
                    className: "flex",
                    children: (0, i.jsx)(sn.d, {
                      type: "button",
                      size: "formAction",
                      color: "outlineGhost",
                      radius: "full",
                      disabled: e4,
                      loading: eG,
                      onClick: e1,
                      children: (0, i.jsx)(ey.A, {
                        id: "businessProfiles.verification.backToEditor",
                        defaultMessage: "Back to editor",
                      }),
                    }),
                  })),
              (Y[217] = e4),
              (Y[218] = e1),
              (Y[219] = eG),
              (Y[220] = u),
              (Y[221] = o))
            : (o = Y[221]),
          Y[222] !== e4 ||
          Y[223] !== e1 ||
          Y[224] !== e5 ||
          Y[225] !== e8 ||
          Y[226] !== eB ||
          Y[227] !== h ||
          Y[228] !== s ||
          Y[229] !== n ||
          Y[230] !== a ||
          Y[231] !== l ||
          Y[232] !== o ||
          Y[233] !== p
            ? ((c = (0, i.jsxs)(aV, {
                manager: e5,
                section: eB,
                stepKey: h,
                title: p,
                busy: e4,
                onBack: e1,
                onClose: s,
                children: [n, e8, a, l, o],
              })),
              (Y[222] = e4),
              (Y[223] = e1),
              (Y[224] = e5),
              (Y[225] = e8),
              (Y[226] = eB),
              (Y[227] = h),
              (Y[228] = s),
              (Y[229] = n),
              (Y[230] = a),
              (Y[231] = l),
              (Y[232] = o),
              (Y[233] = p),
              (Y[234] = c))
            : (c = Y[234]),
          c
        )
      }
      return (
        Y[235] === Symbol.for("react.memo_cache_sentinel")
          ? ((R = (0, i.jsx)("h2", {
              className: "text-heading-lg font-normal select-none",
              children: (0, i.jsx)(ey.A, {
                id: "businessProfiles.verification.title",
                defaultMessage: "Verify your change",
              }),
            })),
            (Y[235] = R))
          : (R = Y[235]),
        Y[236] === Symbol.for("react.memo_cache_sentinel")
          ? ((D = (0, i.jsx)(ey.A, {
              id: "businessProfiles.verification.backToEditor",
              defaultMessage: "Back to editor",
            })),
            (Y[236] = D))
          : (D = Y[236]),
        Y[237] !== e1
          ? ((L = (0, i.jsx)(sn.d, { size: "formAction", color: "secondary", onClick: e1, children: D })),
            (Y[237] = e1),
            (Y[238] = L))
          : (L = Y[238]),
        Y[239] !== G ||
        Y[240] !== eH ||
        Y[241] !== en ||
        Y[242] !== eh ||
        Y[243] !== W ||
        Y[244] !== K ||
        Y[245] !== ee ||
        Y[246] !== eB
          ? ((F =
              null != eh
                ? (0, i.jsx)(ab, {
                    accountId: G,
                    profileId: ee,
                    flowId: W,
                    field: eh,
                    canCancel: eH,
                    disabled: en,
                    onCancelled: () => void K((0, sa.Ds)(ee, `edit/${eB}`), { replace: !0 }),
                  })
                : null),
            (Y[239] = G),
            (Y[240] = eH),
            (Y[241] = en),
            (Y[242] = eh),
            (Y[243] = W),
            (Y[244] = K),
            (Y[245] = ee),
            (Y[246] = eB),
            (Y[247] = F))
          : (F = Y[247]),
        Y[248] !== L || Y[249] !== F
          ? ((U = (0, i.jsxs)("div", { className: "flex flex-wrap gap-2", children: [L, F] })),
            (Y[248] = L),
            (Y[249] = F),
            (Y[250] = U))
          : (U = Y[250]),
        Y[251] !== P || Y[252] !== e8 || Y[253] !== U
          ? ((B = (0, i.jsxs)("div", { className: "flex flex-col gap-6", children: [R, e8, P, U] })),
            (Y[251] = P),
            (Y[252] = e8),
            (Y[253] = U),
            (Y[254] = B))
          : (B = Y[254]),
        Y[255] !== e5 || Y[256] !== eB || Y[257] !== B
          ? ((q = (0, i.jsx)(ax.v, { manager: e5, section: eB, children: B })),
            (Y[255] = e5),
            (Y[256] = eB),
            (Y[257] = B),
            (Y[258] = q))
          : (q = Y[258]),
        Y[259] !== en || Y[260] !== q
          ? ((H = (0, i.jsx)("fieldset", { className: "flex min-h-0 min-w-0 flex-1", disabled: en, children: q })),
            (Y[259] = en),
            (Y[260] = q),
            (Y[261] = H))
          : (H = Y[261]),
        H
      )
    }
    function a2(e) {
      return (0, tp.bD)(e) ? { ...e, preview_value: (0, tp.An)(e) } : e
    }
    function a0() {}
    function a6(e) {
      return "strong" !== e.kind
    }
    function a3(e) {
      let t,
        s,
        i,
        a = (0, n.c)(9),
        { shouldDiscard: r, onLeave: l } = e
      a[0] !== r
        ? ((t = (e) => {
            let { currentLocation: t, nextLocation: s } = e
            return t.pathname !== s.pathname && r()
          }),
          (a[0] = r),
          (a[1] = t))
        : (t = a[1])
      let o = (0, eA.KP)(t),
        c = (0, ex.useEffectEvent)(l)
      return (
        a[2] !== o.proceed || a[3] !== o.reset || a[4] !== o.state || a[5] !== c
          ? ((s = () => {
              "blocked" === o.state && c(o.proceed, o.reset)
            }),
            (a[2] = o.proceed),
            (a[3] = o.reset),
            (a[4] = o.state),
            (a[5] = c),
            (a[6] = s))
          : (s = a[6]),
        a[7] !== o ? ((i = [o]), (a[7] = o), (a[8] = i)) : (i = a[8]),
        (0, ex.useEffect)(s, i),
        null
      )
    }
    var a7 = s("ho5V")
    let a4 = (0, eP._)(() =>
        s
          .e(958029)
          .then(() => s("QHld"))
          .then((e) => e.BusinessProfileGetStarted),
      ),
      a5 = (0, eP._)(() =>
        s
          .e(727146)
          .then(() => s("efon"))
          .then((e) => e.BusinessProfileAdAccountsDialog),
      ),
      a8 = (0, eP._)(() =>
        s
          .e(422742)
          .then(() => s("dkdH"))
          .then((e) => e.BusinessProfileAdAccountConnectionSuccess),
      ),
      a9 = (0, eP._)(
        () =>
          s
            .e(385541)
            .then(() => s("dwvY"))
            .then((e) => e.BusinessProfileMembers),
        {
          fallback: ({ adminView: e, dialogOnly: t }) =>
            t ? null : (0, i.jsx)(st.Bz, { variant: "members", readOnly: null != e }),
        },
      ),
      re = (0, eP._)(
        () =>
          Promise.all([s.e(95156), s.e(330006)])
            .then(() => s("AgVk"))
            .then((e) => e.BusinessProfileAgentBuilderEntry),
        {
          fallback: (0, i.jsx)(st.v4, { variant: "dashboard", section: "agent", withNavigation: !1 }),
          errorFallback: (0, i.jsx)("p", {
            role: "alert",
            children: (0, i.jsx)(ey.A, {
              id: "businessProfiles.agentBuilder.loadModuleError",
              defaultMessage: "Couldn\u2019t load Agent builder. Reload the page to try again.",
            }),
          }),
        },
      ),
      rt = (0, eP._)(() =>
        Promise.all([s.e(527386), s.e(841092), s.e(53119)])
          .then(() => s("RJ4p"))
          .then((e) => e.BusinessProfileChat),
      )
    function rs() {
      re.prefetch()
    }
    function ri(e) {
      let t,
        s,
        l,
        o,
        c,
        u,
        d,
        f,
        h,
        p,
        g,
        m,
        _,
        b,
        x,
        y,
        v,
        w,
        A,
        j,
        S,
        C,
        E,
        k,
        N,
        I,
        P,
        M,
        T,
        O,
        R,
        D,
        L,
        F,
        U,
        B,
        q,
        H,
        Y,
        G,
        z,
        W,
        $,
        V,
        K,
        Q,
        X,
        Z,
        J = (0, n.c)(385),
        {
          manager: ee,
          workspaceSetup: et,
          needsAdoptionCheck: es,
          linkedAdAccountId: ei,
          pendingSection: en,
          loadingSection: ea,
          managerReadsFeedList: er,
          returnedFromRetry: el,
          rejectedPersonaRetry: ed,
        } = e,
        ew = void 0 !== es && es,
        eP = void 0 !== ea && ea,
        eU = void 0 !== er && er,
        eV = void 0 !== el && el,
        eK = (0, e_.gh)(eD.u),
        eX = (0, eh.jE)(),
        e0 = (0, ev.A)(),
        e6 = (0, eS.As)(),
        { accountId: e7, userId: e4, email: e5 } = e6,
        e9 = null != e7 && null != e4,
        te = (0, e_.Ul)(eY.wE)
      J[0] !== te ? ((t = (0, eY.Xb)(te)), (J[0] = te), (J[1] = t)) : (t = J[1])
      let tt = t,
        ts = null != tt,
        ti = (0, eY.yL)(ee) ? ee : null,
        tn = !ts && null != ti,
        ta = te?.mode ?? "owner",
        tr = (0, e_._U)(eL.JW, eq.iL),
        tl = (0, e_._U)(eL.JW, eq.eA),
        to = (0, e_._U)(eL.JW, eq.JZ),
        tc = ts || tr
      ;(0, e_._U)(eL.JW, eq.BQ)
      let tu = tc || !1,
        td = (0, eR.U)(tu ? "(width < 48rem)" : null),
        [tf] = (0, eA.ok)(),
        th = (0, eA.zy)(),
        tg = (0, eA.wQ)(),
        tm = (0, eA.Zp)(),
        { section: t_, flowId: tb } = (0, eA.g)(),
        tx = (0, eA.RQ)(`${eq.CM}/:profileId/*`)?.params["*"] ?? "",
        tv = "chats" === tx
      J[2] !== tx ? ((s = (0, eF.E)(tx, "insights", "members", "products")), (J[2] = tx), (J[3] = s)) : (s = J[3])
      let tE = s,
        { profile: tk, capabilities: tN } = ee,
        tI = !0 !== tk.creation_publication_paused
      J[4] !== ti?.profile || J[5] !== ts || J[6] !== ed
        ? ((l = !ts && (null != ed || (0, t6.o)(ti?.profile))),
          (J[4] = ti?.profile),
          (J[5] = ts),
          (J[6] = ed),
          (J[7] = l))
        : (l = J[7])
      let tP = l,
        tM = tn && !tP,
        tT = (function (e, t) {
          let s,
            i,
            a,
            r,
            l,
            o,
            c,
            u,
            d,
            f,
            h,
            p = (0, n.c)(37),
            g = "agent" === t,
            m = (0, e_.Ul)(e ? tL.XJ : null),
            _ = m?.claimDraft,
            b = (0, eh.jE)()
          p[0] !== _?.key
            ? ((s = _?.key ?? ["business-profiles", "claim-draft-unavailable"]), (p[0] = _?.key), (p[1] = s))
            : (s = p[1])
          let x = s,
            y = e && null != _
          ;(p[2] !== _ || p[3] !== b || p[4] !== x
            ? ((i = async (e) => {
                let { signal: t } = e
                if (null == _) throw Error("Business Profile preparation is unavailable.")
                let s = b.getQueryData(x),
                  { status: i } = await _.read(t)
                if ((t.throwIfAborted(), null != i && !i.run))
                  throw Error("The Business Profile returned invalid claim preparation progress.")
                let n = b.getQueryData(x)
                return null == i && n !== s ? (n ?? null) : tB(n, i ?? null)
              }),
              (p[2] = _),
              (p[3] = b),
              (p[4] = x),
              (p[5] = i))
            : (i = p[5]),
            p[6] !== t
              ? ((a = (e) => {
                  let { state: s } = e,
                    { data: i, dataUpdateCount: n, error: a, status: r } = s
                  if ("insights" === t && "success" === r && null == i) return n <= 6 ? 5e3 : 6e4
                  if (!i && tH(a)) return 6e4
                  if (i && ["queued", "preparing"].includes(i.phase)) return 1e4
                  if (!i?.publish_at) return !1
                  let l = Date.parse(i.publish_at) - Date.now()
                  return !(l > 0x7fffffff) && Math.max(l, 6e4)
                }),
                (p[6] = t),
                (p[7] = a))
              : (a = p[7]),
            p[8] !== x || p[9] !== y || p[10] !== i || p[11] !== a
              ? ((r = {
                  queryKey: x,
                  enabled: y,
                  queryFn: i,
                  staleTime: 2e3,
                  refetchOnMount: tq,
                  refetchOnWindowFocus: tq,
                  refetchInterval: a,
                }),
                (p[8] = x),
                (p[9] = y),
                (p[10] = i),
                (p[11] = a),
                (p[12] = r))
              : (r = p[12]))
          let v = (0, ep.I)(r),
            w = v.data?.run
          p[13] !== _ || p[14] !== g || p[15] !== w
            ? ((l = g && _ && w ? JSON.stringify([_.key, tF(w)]) : null),
              (p[13] = _),
              (p[14] = g),
              (p[15] = w),
              (p[16] = l))
            : (l = p[16])
          let A = l,
            j = (0, ex.useRef)(null)
          ;(p[17] !== _ || p[18] !== b || p[19] !== A
            ? ((o = async (e) => {
                if (!_) throw Error("Business Profile preparation is unavailable.")
                ;("retry" === e.action && (j.current = A), await b.cancelQueries({ queryKey: _.key, exact: !0 }))
                let t = await _.update(e).catch((t) => {
                  if ("review" === e.action && tY(t)) return _.update(e)
                  throw t
                })
                return (b.setQueryData(_.key, (e) => tB(e, t.status ?? null)), t)
              }),
              (p[17] = _),
              (p[18] = b),
              (p[19] = A),
              (p[20] = o))
            : (o = p[20]),
            p[21] !== _ || p[22] !== b
              ? ((c = () => {
                  _ && b.invalidateQueries({ queryKey: _.key, exact: !0 })
                }),
                (p[21] = _),
                (p[22] = b),
                (p[23] = c))
              : (c = p[23]),
            p[24] !== o || p[25] !== c
              ? ((u = { mutationFn: o, onError: c }), (p[24] = o), (p[25] = c), (p[26] = u))
              : (u = p[26]))
          let S = (0, tD.n)(u),
            { mutate: C } = S
          ;(p[27] !== g || p[28] !== C || p[29] !== v.data || p[30] !== A
            ? ((f = () => {
                let e = v.data
                if (!g) {
                  j.current = null
                  return
                }
                A &&
                  j.current !== A &&
                  e &&
                  tU(e) &&
                  ((j.current = A), C({ run: e.run, action: "retry", automatic: !0 }))
              }),
              (d = [g, C, v.data, A]),
              (p[27] = g),
              (p[28] = C),
              (p[29] = v.data),
              (p[30] = A),
              (p[31] = d),
              (p[32] = f))
            : ((d = p[31]), (f = p[32])),
            (0, ex.useEffect)(f, d))
          let E = e && null != _
          return (
            p[33] !== S || p[34] !== v || p[35] !== E
              ? ((h = { query: v, control: S, supported: E }), (p[33] = S), (p[34] = v), (p[35] = E), (p[36] = h))
              : (h = p[36]),
            h
          )
        })(tr && tM && !0 === ti.claim_agent_draft_available, tx)
      J[8] !== tT.query.data
        ? ((o = (0, i.jsx)(t$, { status: tT.query.data })), (J[8] = tT.query.data), (J[9] = o))
        : (o = J[9])
      let tO = o,
        [tR, tG] = (0, ex.useState)(null),
        [tW, tV] = (0, ex.useState)(null),
        [tX, tZ] = (0, ex.useState)(null),
        tJ = (0, ex.useRef)(null)
      J[10] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = function (e, t) {
            if (null == t) return
            let s = t.getClientRects().length > 0 ? t : tJ.current
            null != s && (e.preventDefault(), s.focus())
          }),
          (J[10] = c))
        : (c = J[10])
      let t7 = c,
        t4 = !ts && tk.can_manage_members && null != e7,
        t5 = tX?.profileId === tk.business_profile_id && tX.accountId === e7 ? tX.trigger : null,
        t8 = t4 && (null != t5 || "members" === tx)
      J[11] === Symbol.for("react.memo_cache_sentinel") ? ((u = []), (J[11] = u)) : (u = J[11])
      let [t9, se] = (0, ex.useState)(u),
        [si, sn] = (0, ex.useState)(null),
        sr = (0, e_.Ul)(e2.Vq),
        sl = (0, ex.useRef)(null)
      J[12] !== e7 || J[13] !== sr || J[14] !== tk.business_profile_id || J[15] !== e4
        ? ((d =
            sr?.authority.profileId === tk.business_profile_id &&
            (0, ej.s)(sr.authority, { accountId: e7, userId: e4 })),
          (J[12] = e7),
          (J[13] = sr),
          (J[14] = tk.business_profile_id),
          (J[15] = e4),
          (J[16] = d))
        : (d = J[16])
      let so = d
      so ? (f = "ad-accounts") : (null != sr || null != si) && (f = "other")
      let sc = (0, ex.useRef)(null)
      J[17] !== e5 || J[18] !== e9 || J[19] !== tP || J[20] !== tk || J[21] !== ts
        ? ((h = !ts && !tP && (0, e8.Rb)(tk, e5) && e9),
          (J[17] = e5),
          (J[18] = e9),
          (J[19] = tP),
          (J[20] = tk),
          (J[21] = ts),
          (J[22] = h))
        : (h = J[22])
      let su = h,
        sd = tE && su,
        sf = sd && !0 === tN.can_manage_ad_accounts,
        sh = tI && "agent" === tx && su && !0 === tN.can_manage_ad_accounts,
        sp = e7 ?? ""
      J[23] !== e7 || J[24] !== tk.business_profile_id || J[25] !== eK.queryClient || J[26] !== sp
        ? ((p = (0, tC.d)(sp, tk.business_profile_id, (0, it.o)(eK.queryClient, e7, tk.business_profile_id))),
          (J[23] = e7),
          (J[24] = tk.business_profile_id),
          (J[25] = eK.queryClient),
          (J[26] = sp),
          (J[27] = p))
        : (p = J[27])
      let sg = p,
        sm = sh || sf
      J[28] !== sm || J[29] !== sg
        ? ((g = { ...sg, staleTime: rr, refetchOnWindowFocus: !0, enabled: sm }),
          (J[28] = sm),
          (J[29] = sg),
          (J[30] = g))
        : (g = J[30])
      let { data: s_, isPending: sb, isError: sx, isFetching: sy, isStale: sv } = (0, ep.I)(g),
        sw = s_?.status === "approved",
        sA = tI && sf && !sx && !(sy && sv) && sw
      ;(J[31] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = () => () => sc.current?.abort()), (J[31] = m))
        : (m = J[31]),
        J[32] !== e7 ||
        J[33] !== tr ||
        J[34] !== e6.isLoading ||
        J[35] !== sd ||
        J[36] !== th.key ||
        J[37] !== tk.business_profile_id ||
        J[38] !== e4
          ? ((_ = [e7, e4, tk.business_profile_id, sd, tr, e6.isLoading, th.key]),
            (J[32] = e7),
            (J[33] = tr),
            (J[34] = e6.isLoading),
            (J[35] = sd),
            (J[36] = th.key),
            (J[37] = tk.business_profile_id),
            (J[38] = e4),
            (J[39] = _))
          : (_ = J[39]),
        (0, ex.useEffect)(m, _),
        J[40] !== e7 ||
        J[41] !== tr ||
        J[42] !== e6.isLoading ||
        J[43] !== sd ||
        J[44] !== th.key ||
        J[45] !== tk.business_profile_id ||
        J[46] !== e4
          ? ((b = (e, t, s) => {
              !t.signal.aborted &&
                sc.current === t &&
                s === th.key &&
                !e6.isLoading &&
                sd &&
                tr &&
                (0, ej.s)(e, { accountId: e7, userId: e4 }) &&
                e.profileId === tk.business_profile_id &&
                (function (e) {
                  try {
                    let t = eW(e)
                    if (null != localStorage.getItem(t)) return !1
                    return (localStorage.setItem(t, "1"), !0)
                  } catch {
                    return !1
                  }
                })(e) &&
                sn(e)
            }),
            (J[40] = e7),
            (J[41] = tr),
            (J[42] = e6.isLoading),
            (J[43] = sd),
            (J[44] = th.key),
            (J[45] = tk.business_profile_id),
            (J[46] = e4),
            (J[47] = b))
          : (b = J[47]))
      let sj = (0, eB.K)(b)
      J[48] !== e7 ||
      J[49] !== tr ||
      J[50] !== e6.isLoading ||
      J[51] !== sd ||
      J[52] !== th.key ||
      J[53] !== sj ||
      J[54] !== tk.business_profile_id ||
      J[55] !== eK ||
      J[56] !== e4
        ? ((x = (e) => {
            if (!e6.isLoading && sd && e.businessProfileId === tk.business_profile_id) {
              if ((sc.current?.abort(), (0, e2.D$)(eK), sn(null), e.campaignUpdatesStatus)) {
                var t, s
                let n
                return void ((t = eK.get(eO.Id)),
                (n = "pending" === (s = e).campaignUpdatesStatus),
                "needs_publish" === s.followupStatus
                  ? t.warning(
                      n
                        ? (0, i.jsx)(ey.A, {
                            id: "businessProfiles.adAccounts.followup.publishWithPauses",
                            defaultMessage:
                              "Ad account linked. Track campaign pauses in Manage ad accounts. Publish your agent in Agent builder, then finish any switches you chose in Ads Manager.",
                          })
                        : (0, i.jsx)(ey.A, {
                            id: "businessProfiles.adAccounts.followup.publishAndCampaignsFailed",
                            defaultMessage:
                              "Ad account linked, but publishing and campaign updates failed. Publish your agent in Agent builder, then check campaign pauses and finish any switches you chose in Ads Manager.",
                          }),
                    )
                  : n
                    ? t.success(
                        (0, i.jsx)(ey.A, {
                          id: "businessProfiles.adAccounts.followup.updatingCampaigns",
                          defaultMessage: "Ad account linked. Track campaign updates in Manage ad accounts.",
                        }),
                      )
                    : t.warning(
                        (0, i.jsx)(ey.A, {
                          id: "businessProfiles.adAccounts.followup.campaignsFailed",
                          defaultMessage:
                            "Ad account linked, but some campaigns couldn\u2019t be updated. Check campaign status and agent assignments in Ads Manager.",
                        }),
                      ))
              }
              if (e.followupStatus)
                return void eK
                  .get(eO.Id)
                  .warning(
                    "needs_publish" === e.followupStatus
                      ? (0, i.jsx)(ey.A, {
                          id: "businessProfiles.adAccounts.followup.reviewAgent",
                          defaultMessage:
                            "Ad account linked. Review and publish your agent in Agent builder. Check campaign status in Ads Manager and finish any switches you chose.",
                        })
                      : (0, i.jsx)(ey.A, {
                          id: "businessProfiles.adAccounts.followup.reviewCampaigns",
                          defaultMessage:
                            "Ad account linked. Check campaign status and agent assignments in Ads Manager.",
                        }),
                  )
              if (
                (eK
                  .get(eO.Id)
                  .success(
                    (0, i.jsx)(ey.A, {
                      id: "businessProfiles.adAccounts.success.toast",
                      defaultMessage: "Ad account linked",
                    }),
                    { id: "business-profile-ad-account-linked" },
                  ),
                tr)
              ) {
                let t = { accountId: e7, userId: e4, profileId: e.businessProfileId },
                  s = new AbortController(),
                  i = th.key
                ;((sc.current = s),
                  (async function (e, t) {
                    let { accountId: s, userId: i, profileId: n } = e
                    try {
                      if ((t.throwIfAborted(), null != localStorage.getItem(eW(e)))) return !1
                      await eG.Request.safeGet("/shopping/business-profiles/{business_profile_id}/agent-builder/v2", {
                        additionalHeaders: { "ChatGPT-Account-ID": s },
                        expectedIdentity: { accountId: s, userId: i },
                        parameters: { path: { business_profile_id: n }, query: { include_preparation: !1 } },
                        expectedErrorStatuses: [401, 403, 404, 409, 429, 503],
                        retry: "never",
                        cache: "no-store",
                        signal: AbortSignal.any([t, AbortSignal.timeout(2e4)]),
                      })
                    } catch (e) {
                      return !t.aborted && ez.FetchError.hasStatus(e, 409) && "agent_not_configured" === e.errorCode
                    }
                    return !1
                  })(t, s.signal).then((e) => {
                    e && sj(t, s, i)
                  }))
              }
            }
          }),
          (J[48] = e7),
          (J[49] = tr),
          (J[50] = e6.isLoading),
          (J[51] = sd),
          (J[52] = th.key),
          (J[53] = sj),
          (J[54] = tk.business_profile_id),
          (J[55] = eK),
          (J[56] = e4),
          (J[57] = x))
        : (x = J[57])
      let sS = (0, eB.K)(x),
        sC = ts || tk.can_manage_members,
        sE = [...tN.editable_sections, ...(ee.available_sections ?? ee.fields.map(ra))]
      J[58] !== t_ ? ((y = (e) => e === t_), (J[58] = t_), (J[59] = y)) : (y = J[59])
      let sk = eH._I.find(y),
        sN = "insights"
      "members" === tx && ts ? (sN = "members") : "products" === tx && (sN = "products")
      let sI = JSON.stringify([e7, e4, tk.business_profile_id]),
        [sP, sM] = (0, ex.useState)(null),
        [sT, sO] = (0, ex.useState)(),
        sR = sT?.identity === sI ? sT.setup : void 0,
        sD = function () {
          sM({
            identity: sI,
            trigger: t5 ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null),
          })
        }
      J[60] !== e7 || J[61] !== tk.business_profile_id || J[62] !== e4
        ? ((v = { mutationKey: ["workspace-adoption", e7, e4, tk.business_profile_id] }),
          (J[60] = e7),
          (J[61] = tk.business_profile_id),
          (J[62] = e4),
          (J[63] = v))
        : (v = J[63])
      let sL = (0, eg.l)(v),
        sF =
          e6.isLoading ||
          ts ||
          null != et ||
          ("insights" !== tx && !0 !== t8) ||
          0 !== sL ||
          null != sR ||
          null == ti ||
          (0, a7.T7)(ti)
            ? void 0
            : tk.business_profile_id
      J[64] !== e7 || J[65] !== ew || J[66] !== sF || J[67] !== e4
        ? ((w = { accountId: e7, userId: e4, profileId: sF, needsAdoptionCheck: ew }),
          (J[64] = e7),
          (J[65] = ew),
          (J[66] = sF),
          (J[67] = e4),
          (J[68] = w))
        : (w = J[68])
      let sU = (0, eb.L7)((0, a.WT)(a7.lI, w)),
        sB = (0, a7.kr)(sU, ti ?? void 0, void 0)
      if (!ts && null == ti) {
        let e
        return (
          J[69] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(tz.CV, {})), (J[69] = e)) : (e = J[69]),
          e
        )
      }
      if (
        (tP && (null != t_ || null != tb)) ||
        ("agent" === tx && !tc) ||
        ("members" === tx && !sC) ||
        (ts && null != tb) ||
        (0, eF.E)(tx, "", "dashboard") ||
        (tv && 1) ||
        tx.startsWith("chats/") ||
        (null != t_ && (null == sk || !(0, sa.Ys)(ee, sk) || !sE.includes(sk)))
      ) {
        let e, t, s
        return (
          J[70] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = { businessProfileEntry: "default_landing" }), (J[70] = e))
            : (e = J[70]),
          J[71] !== ta || J[72] !== tk.business_profile_id
            ? ((t = (0, sa.Ds)(tk.business_profile_id, "insights", ta)),
              (J[71] = ta),
              (J[72] = tk.business_profile_id),
              (J[73] = t))
            : (t = J[73]),
          J[74] !== t
            ? ((s = (0, i.jsx)(eA.C5, { replace: !0, state: e, to: t })), (J[74] = t), (J[75] = s))
            : (s = J[75]),
          s
        )
      }
      J[76] !== ti || J[77] !== ts || J[78] !== tx
        ? ((A = (function (e, t, s) {
            if (t || !e?.profile.can_manage) return null
            let n = (function (e, t) {
              let s,
                i = -1
              for (let n of e ?? [])
                try {
                  let e = eo.compile(n.pattern, eo.LONGEST_MATCH).matcher(t),
                    a = e.find() ? e.group().length : -1
                  a > i && ((s = n), (i = a))
                } catch {
                  continue
                }
              return s
            })(e.announcement_banners, `/${s}`)
            return n
              ? (0, i.jsx)(ec, {
                  announcement: n,
                  icon: (0, i.jsx)(eN.I, { asset: eu.T }),
                  renderLink: ({ label: e, href: t }) =>
                    (0, i.jsx)(ek.G, {
                      appearance: "inherit",
                      href: t,
                      initiator: "external_link",
                      openAsWebsite: !0,
                      children: e,
                    }),
                })
              : null
          })(ti, ts, tx)),
          (J[76] = ti),
          (J[77] = ts),
          (J[78] = tx),
          (J[79] = A))
        : (A = J[79])
      let sq = A
      J[80] !== sq || J[81] !== th.state || J[82] !== tg || J[83] !== tk
        ? ((j = function (e, t, s) {
            let n =
                sq && !(void 0 !== s && s)
                  ? (0, i.jsxs)(i.Fragment, {
                      children: [
                        (0, i.jsx)("div", { className: "mx-auto w-full max-w-6xl shrink-0 px-6 pt-6", children: sq }),
                        t,
                      ],
                    })
                  : t,
              a = (0, r._P)(tk)
            return a
              ? (0, i.jsx)(r.nU, {
                  section: e,
                  businessProfileId: tk.business_profile_id,
                  viewerRole: a,
                  entryType: (0, r.GC)(tg === eA.rc.Pop ? null : th.state),
                  children: n,
                })
              : n
          }),
          (J[80] = sq),
          (J[81] = th.state),
          (J[82] = tg),
          (J[83] = tk),
          (J[84] = j))
        : (j = J[84])
      let sH = j
      if (null != tb && null != ti) {
        let e, t
        return (
          J[85] !== tb || J[86] !== ti
            ? ((e = (0, i.jsx)(aJ, { manager: ti, flowId: tb, submitContactChallenge: t1 }, tb)),
              (J[85] = tb),
              (J[86] = ti),
              (J[87] = e))
            : (e = J[87]),
          J[88] !== sH || J[89] !== e
            ? ((t = sH("verification", e)), (J[88] = sH), (J[89] = e), (J[90] = t))
            : (t = J[90]),
          t
        )
      }
      if (
        tM &&
        "products" === sN &&
        "1" !== tf.get("add") &&
        ("1" === tf.get("upload") || "1" === tf.get("sftp") || "1" === tf.get("hosted"))
      ) {
        let e, t
        return (
          J[91] !== eU || J[92] !== ti
            ? ((e = (0, i.jsx)(nB, { manager: ti, managerReadsFeedList: eU })), (J[91] = eU), (J[92] = ti), (J[93] = e))
            : (e = J[93]),
          J[94] !== sH || J[95] !== e ? ((t = sH("products", e)), (J[94] = sH), (J[95] = e), (J[96] = t)) : (t = J[96]),
          t
        )
      }
      let sY = sE.includes("about") ? "about" : sE.find((e) => "photos" !== e && (0, sa.Ys)(ee, e))
      J[97] !== tt || J[98] !== tP || J[99] !== tk.business_profile_id
        ? ((S = tP ? null : (0, i.jsx)(nc, { profileId: tk.business_profile_id, adminView: tt }, "health")),
          (J[97] = tt),
          (J[98] = tP),
          (J[99] = tk.business_profile_id),
          (J[100] = S))
        : (S = J[100])
      let sG = S,
        sz = tu ? null : sG
      J[101] !== sz
        ? ((C = (0, i.jsx)("span", {
            className: "flex items-center gap-1.5",
            children: (0, i.jsx)(ey.A, {
              id: "businessProfiles.productsWithHealth",
              defaultMessage: "Products {health}",
              values: { health: sz },
            }),
          })),
          (J[101] = sz),
          (J[102] = C))
        : (C = J[102])
      let sW = C
      J[103] !== ts
        ? ((E = ts ? (0, i.jsx)(ey.A, { ...nW.v.admins }) : null), (J[103] = ts), (J[104] = E))
        : (E = J[104])
      let s$ = E
      J[105] !== ta ||
      J[106] !== sN ||
      J[107] !== e0 ||
      J[108] !== s$ ||
      J[109] !== tm ||
      J[110] !== tu ||
      J[111] !== sW ||
      J[112] !== tk.business_profile_id
        ? ((k = tu
            ? null
            : (0, i.jsx)(eT.t, {
                className: "shrink-0",
                tabs: [
                  { key: "insights", name: (0, i.jsx)(ey.A, { ...rl.insights }) },
                  ...(null == s$ ? [] : [{ key: "members", name: s$ }]),
                  { key: "products", name: sW },
                ],
                selectedKey: sN,
                onSelect: (e) => void tm((0, sa.Ds)(tk.business_profile_id, e, ta)),
                variant: "segmentedPill",
                scrollable: !0,
                ariaLabel: e0.formatMessage({
                  id: "businessProfiles.navigationLabel",
                  defaultMessage: "Business navigation",
                }),
              })),
          (J[105] = ta),
          (J[106] = sN),
          (J[107] = e0),
          (J[108] = s$),
          (J[109] = tm),
          (J[110] = tu),
          (J[111] = sW),
          (J[112] = tk.business_profile_id),
          (J[113] = k))
        : (k = J[113])
      let sV = k
      J[114] !== e7 ||
      J[115] !== e6.isLoading ||
      J[116] !== sA ||
      J[117] !== tk.business_profile_id ||
      J[118] !== eK ||
      J[119] !== e4
        ? ((N = () => {
            if ((sc.current?.abort(), sn(null), !sA || e6.isLoading)) return
            let e = { accountId: e7, userId: e4, profileId: tk.business_profile_id }
            if (!a5.isLoaded()) {
              let t = eK.get(eL.JW, eQ.oD),
                s = { authority: e, separateConnectionRecovery: t }
              ;(eK.queryClient.prefetchQuery(eK.query.getOptions(e1.fI, s)),
                t && eK.queryClient.prefetchQuery(eK.query.getOptions(e1.c6, s)))
            }
            eK.set(e2.Vq, { authority: e, confirming: !1 })
          }),
          (J[114] = e7),
          (J[115] = e6.isLoading),
          (J[116] = sA),
          (J[117] = tk.business_profile_id),
          (J[118] = eK),
          (J[119] = e4),
          (J[120] = N))
        : (N = J[120])
      let sK = N,
        sQ = tv && !1,
        sX = sA ? sK : void 0,
        sZ = null
      if ("members" === sN) {
        let e
        ;(J[121] !== tt || J[122] !== sB || J[123] !== tk.business_profile_id
          ? ((e = (0, i.jsx)(a9, { offer: sB, profileId: tk.business_profile_id, adminView: tt })),
            (J[121] = tt),
            (J[122] = sB),
            (J[123] = tk.business_profile_id),
            (J[124] = e))
          : (e = J[124]),
          (sZ = e))
      } else if ("products" === sN) {
        if (null != tt) {
          let e
          ;(J[125] !== tt || J[126] !== ee
            ? ((e = (0, i.jsx)(nB, { manager: ee, adminView: tt })), (J[125] = tt), (J[126] = ee), (J[127] = e))
            : (e = J[127]),
            (sZ = e))
        } else if (null != ti) {
          let e
          ;(J[128] !== eU || J[129] !== sX || J[130] !== ti
            ? ((e = (0, i.jsx)(nB, { manager: ti, managerReadsFeedList: eU, onManageAdAccounts: sX })),
              (J[128] = eU),
              (J[129] = sX),
              (J[130] = ti),
              (J[131] = e))
            : (e = J[131]),
            (sZ = e))
        }
      }
      let sJ = !ts && (tP || tN.editable_sections.length > 0)
      J[132] !== sJ || J[133] !== e0
        ? ((I = e0.formatMessage(sJ ? rl.editBusinessDetails : rl.viewBusinessDetails)),
          (J[132] = sJ),
          (J[133] = e0),
          (J[134] = I))
        : (I = J[134])
      let s1 = I,
        s0 = sJ ? eI.AdZ : eI.Q1h,
        s6 = s1
      if (td) {
        let e
        ;(J[135] !== s0 ? ((e = (0, i.jsx)(s0, {})), (J[135] = s0), (J[136] = e)) : (e = J[136]), (s6 = e))
      } else if (sJ) {
        let e
        ;(J[137] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsxs)(i.Fragment, {
              children: [
                (0, i.jsx)(eN.I, { asset: ef }),
                (0, i.jsx)(ey.A, { id: "businessProfiles.editBusinessDetails.short", defaultMessage: "Edit" }),
              ],
            })),
            (J[137] = e))
          : (e = J[137]),
          (s6 = e))
      }
      J[138] !== ta ||
      J[139] !== td ||
      J[140] !== s6 ||
      J[141] !== s1 ||
      J[142] !== sJ ||
      J[143] !== sk ||
      J[144] !== sY ||
      J[145] !== tm ||
      J[146] !== tP ||
      J[147] !== tk.business_profile_id ||
      J[148] !== ed?.inquiryId ||
      J[149] !== tx
        ? ((P =
            (tP || null != sY) && "agent" !== tx
              ? (0, i.jsxs)(eE.$, {
                  size: td ? "iconCircleLg" : "formAction",
                  color: "outlineGhost",
                  radius: "full",
                  className: "relative tracking-[-0.15px]",
                  disabled: null != sk,
                  disabledAppearance: "unchanged",
                  "aria-busy": null != sk,
                  "aria-haspopup": tP ? "dialog" : void 0,
                  "aria-label": td || sJ ? s1 : void 0,
                  onClick: () => {
                    tP
                      ? tG({ rejectedInquiryId: ed?.inquiryId })
                      : null != sY && tm((0, sa.Ds)(tk.business_profile_id, `edit/${sY}`, ta))
                  },
                  children: [
                    (0, i.jsx)("span", {
                      className: (0, em.A)("flex items-center gap-1.5", null != sk && "opacity-0"),
                      children: s6,
                    }),
                    null != sk
                      ? (0, i.jsx)("span", {
                          "aria-hidden": !0,
                          className: "absolute inset-0 flex items-center justify-center",
                          children: (0, i.jsx)(eM.y, { as: "span", className: "icon-sm" }),
                        })
                      : null,
                  ],
                })
              : null),
          (J[138] = ta),
          (J[139] = td),
          (J[140] = s6),
          (J[141] = s1),
          (J[142] = sJ),
          (J[143] = sk),
          (J[144] = sY),
          (J[145] = tm),
          (J[146] = tP),
          (J[147] = tk.business_profile_id),
          (J[148] = ed?.inquiryId),
          (J[149] = tx),
          (J[150] = P))
        : (P = J[150])
      let s3 = P
      J[151] !== sN || J[152] !== tP || J[153] !== tf
        ? ((M = !tP && "products" === sN && (null == tf.get("feed") || "1" === tf.get("add"))),
          (J[151] = sN),
          (J[152] = tP),
          (J[153] = tf),
          (J[154] = M))
        : (M = J[154])
      let s7 = M,
        s4 = td || s7
      J[155] !== e7 ||
      J[156] !== s4 ||
      J[157] !== tM ||
      J[158] !== ti ||
      J[159] !== tk.business_profile_id ||
      J[160] !== tk.can_manage ||
      J[161] !== e4
        ? ((T =
            tM && tk.can_manage
              ? (0, i.jsx)(af, { compact: s4, manager: ti }, `${e7}:${e4}:${tk.business_profile_id}`)
              : null),
          (J[155] = e7),
          (J[156] = s4),
          (J[157] = tM),
          (J[158] = ti),
          (J[159] = tk.business_profile_id),
          (J[160] = tk.can_manage),
          (J[161] = e4),
          (J[162] = T))
        : (T = J[162])
      let s5 = T
      !1 !== J[163] || J[164] !== sM || J[165] !== sI || J[166] !== sP
        ? ((O = void 0), (J[163] = !1), (J[164] = sM), (J[165] = sI), (J[166] = sP), (J[167] = O))
        : (O = J[167])
      let s8 = O
      J[168] !== e7 ||
      !1 !== J[169] ||
      J[170] !== sR ||
      J[171] !== ti ||
      J[172] !== s8 ||
      J[173] !== tx ||
      J[174] !== e4
        ? ((R = !1),
          (J[168] = e7),
          (J[169] = !1),
          (J[170] = sR),
          (J[171] = ti),
          (J[172] = s8),
          (J[173] = tx),
          (J[174] = e4),
          (J[175] = R))
        : (R = J[175])
      let s9 = R,
        ie = so && sf && null != ti
      J[176] !== e7 ||
      J[177] !== t4 ||
      J[178] !== sA ||
      J[179] !== s4 ||
      J[180] !== tl ||
      J[181] !== t8 ||
      J[182] !== t5 ||
      J[183] !== tn ||
      J[184] !== sR ||
      J[185] !== tm ||
      J[186] !== sB ||
      J[187] !== sK ||
      J[188] !== sD ||
      J[189] !== ti ||
      J[190] !== tP ||
      J[191] !== tk.business_profile_id ||
      J[192] !== tk.creation_status ||
      J[193] !== ed ||
      J[194] !== s8 ||
      J[195] !== sO ||
      J[196] !== s5 ||
      J[197] !== sQ ||
      J[198] !== tx ||
      J[199] !== e4 ||
      J[200] !== sI ||
      J[201] !== s9 ||
      J[202] !== to ||
      J[203] !== et
        ? ((D = tn
            ? (0, i.jsxs)("div", {
                className: "flex shrink-0 items-center gap-2",
                children: [
                  sQ && (0, i.jsx)("div", { ref: tV, className: "empty:hidden" }),
                  t8 &&
                    (0, i.jsx)(a9, {
                      offer: sB,
                      profileId: tk.business_profile_id,
                      headerInvite: {
                        onCloseAutoFocus: (e) => t7(e, t5),
                        onClose: () => {
                          ;(tZ(null),
                            "members" === tx && tm((0, sa.Ds)(tk.business_profile_id, "insights"), { replace: !0 }))
                        },
                      },
                      dialogOnly: !0,
                    }),
                  (0, i.jsx)(
                    tj.H,
                    {
                      workspaceSetup: et,
                      manualSetup: sR,
                      onResumeWorkspace: "products" === tx ? sD : void 0,
                      onManualSetup: (e) => sO(null == e ? void 0 : { identity: sI, setup: e }),
                      requestedLink: s8,
                      profileId: tk.business_profile_id,
                      triggerRef: tJ,
                      onInvite: t4
                        ? (e) => tZ({ accountId: e7, profileId: tk.business_profile_id, trigger: e })
                        : void 0,
                      onManageAdAccounts: sA
                        ? (e) => {
                            ;((sl.current = e), sK())
                          }
                        : void 0,
                      shareAction: s4 && s5,
                      ...(0, a7.m6)(s9 ? ti : null, to),
                      checkDraft: !1,
                    },
                    `${e7}:${e4}:${tk.business_profile_id}`,
                  ),
                ],
              })
            : null),
          (J[176] = e7),
          (J[177] = t4),
          (J[178] = sA),
          (J[179] = s4),
          (J[180] = tl),
          (J[181] = t8),
          (J[182] = t5),
          (J[183] = tn),
          (J[184] = sR),
          (J[185] = tm),
          (J[186] = sB),
          (J[187] = sK),
          (J[188] = sD),
          (J[189] = ti),
          (J[190] = tP),
          (J[191] = tk.business_profile_id),
          (J[192] = tk.creation_status),
          (J[193] = ed),
          (J[194] = s8),
          (J[195] = sO),
          (J[196] = s5),
          (J[197] = sQ),
          (J[198] = tx),
          (J[199] = e4),
          (J[200] = sI),
          (J[201] = s9),
          (J[202] = to),
          (J[203] = et),
          (J[204] = D))
        : (D = J[204])
      let ii = D
      J[205] !== ee
        ? ((L = (function (e) {
            let t = (0, t6.a)(e.profile)
            if ("ecommerce" === t) {
              let t =
                  e.fields.find((e) => "website" === e.field_key)?.preview_value?.trim() ||
                  e.profile.website_url?.trim(),
                s = t0.Qo.safeParse(t)
              return s.success ? { text: new URL(s.data).hostname.replace(/^www\./, ""), href: s.data } : null
            }
            if ("local_business" !== t) return null
            let s =
              e.fields.find((e) => "address" === e.field_key)?.preview_value?.trim() ||
              e.profile.display_address?.trim()
            if (!s) return null
            let i = (0, tp.oR)(s, tp.Tq)
            return null == i
              ? s.startsWith("{") || s.startsWith("[")
                ? null
                : s
              : [
                  i.line1.trim(),
                  i.line2.trim(),
                  [i.city, i.region, i.postal_code]
                    .map((e) => e.trim())
                    .filter((e) => "" !== e)
                    .join(" "),
                ]
                  .filter((e) => "" !== e)
                  .join(", ") || null
          })(ee)),
          (J[205] = ee),
          (J[206] = L))
        : (L = J[206])
      let ia = L
      J[207] !== e7 ||
      J[208] !== tc ||
      J[209] !== sd ||
      J[210] !== t9 ||
      J[211] !== sU?.hasBusinessTrial ||
      J[212] !== tn ||
      J[213] !== ei ||
      J[214] !== sB ||
      J[215] !== sX ||
      J[216] !== ti ||
      J[217] !== ed ||
      J[218] !== tx
        ? ((F =
            tn && null == ed && "insights" === tx && null != e7
              ? (0, i.jsx)(a4, {
                  offer: sB,
                  hasBusinessTrial: sU?.hasBusinessTrial === !0,
                  accountId: e7,
                  manager: ti,
                  linkedAdAccountId: sd ? ei : void 0,
                  agentBuilderEnabled: tc,
                  dismissed: t9,
                  onManageAdAccounts: sX,
                  onDismiss: (e) => se((t) => [...t, e]),
                })
              : null),
          (J[207] = e7),
          (J[208] = tc),
          (J[209] = sd),
          (J[210] = t9),
          (J[211] = sU?.hasBusinessTrial),
          (J[212] = tn),
          (J[213] = ei),
          (J[214] = sB),
          (J[215] = sX),
          (J[216] = ti),
          (J[217] = ed),
          (J[218] = tx),
          (J[219] = F))
        : (F = J[219])
      let ir = F,
        il = tI && !ts && "insights" !== tx && !s7
      J[220] !== e7 ||
      J[221] !== eX ||
      J[222] !== sw ||
      J[223] !== tN.can_manage_ad_accounts ||
      J[224] !== e9 ||
      J[225] !== ei ||
      J[226] !== ee.fields ||
      J[227] !== tk.business_profile_id ||
      J[228] !== tk.display_address ||
      J[229] !== tk.display_name ||
      J[230] !== tk.logo_url ||
      J[231] !== tk.website_url ||
      J[232] !== eK ||
      J[233] !== e4 ||
      J[234] !== sb
        ? ((U = function (e) {
            return (0, i.jsx)(
              ty,
              {
                agentPromotion: e,
                businessVerified: sb ? null : sw,
                profileId: tk.business_profile_id,
                profileWebsite: tk.website_url,
                businessName: tk.display_name,
                profileAddress: ee.fields.find(rn)?.preview_value ?? tk.display_address ?? void 0,
                profileLogo: tk.logo_url
                  ? (0, i.jsx)(ni.i, {
                      logoCacheScope: JSON.stringify([e7, e4, tk.business_profile_id]),
                      profileId: tk.business_profile_id,
                      photo: { id: tk.business_profile_id, url: tk.logo_url, alt: "" },
                      className: "size-full rounded-full object-contain",
                    })
                  : void 0,
                linkedAdAccountId: ei,
                setupScope: JSON.stringify([e7, e4, tk.business_profile_id]),
                loadPromotionAccounts:
                  !0 === tN.can_manage_ad_accounts && e9
                    ? (e) => (0, e8.oC)({ accountId: e7, userId: e4, profileId: tk.business_profile_id }, e)
                    : void 0,
                connectAdAccount: e9
                  ? async (t, s) => {
                      let i = { accountId: e7, profileId: tk.business_profile_id, userId: e4 },
                        n = (0, eJ.wJ)(eK, i, t, crypto.randomUUID(), void 0, !0)
                      if (!n) throw Error("Connection unavailable")
                      let a = await (0, eJ.TQ)(eK, n),
                        r = s || e ? await (0, eJ.W6)(n, a, s) : a
                      if (!["queued", "running", "connected", "succeeded"].includes(r.status))
                        throw (
                          "failed" === r.status && (0, eJ.cM)(eK, n, "retry_connection"),
                          Error("Connection was not accepted")
                        )
                      eX.invalidateQueries({ queryKey: (0, e8.VX)(i) })
                    }
                  : void 0,
              },
              `${e7}:${e4}:${tk.business_profile_id}`,
            )
          }),
          (J[220] = e7),
          (J[221] = eX),
          (J[222] = sw),
          (J[223] = tN.can_manage_ad_accounts),
          (J[224] = e9),
          (J[225] = ei),
          (J[226] = ee.fields),
          (J[227] = tk.business_profile_id),
          (J[228] = tk.display_address),
          (J[229] = tk.display_name),
          (J[230] = tk.logo_url),
          (J[231] = tk.website_url),
          (J[232] = eK),
          (J[233] = e4),
          (J[234] = sb),
          (J[235] = U))
        : (U = J[235])
      let io = U
      ;(J[236] !== ts
        ? ((B = ts
            ? (0, i.jsx)(eC.l, {
                type: "infoAccent",
                density: "compact",
                content: (0, i.jsx)(ey.A, {
                  id: "businessProfiles.adminView.readOnly",
                  defaultMessage: "Admin view \xb7 Read only",
                }),
              })
            : void 0),
          (J[236] = ts),
          (J[237] = B))
        : (B = J[237]),
        J[238] !== td ||
        J[239] !== s3 ||
        J[240] !== ee ||
        J[241] !== tP ||
        J[242] !== s7 ||
        J[243] !== s5 ||
        J[244] !== ia ||
        J[245] !== tx
          ? ((q = s7
              ? null
              : (0, i.jsx)(is.Z, {
                  image: "insights" === tx ? (0, i.jsx)(t2.S, { manager: ee }) : void 0,
                  title: (0, i.jsx)(t2.c, { manager: ee, variant: "overview", pendingCreation: tP }),
                  subtitle:
                    ia &&
                    ("string" == typeof ia
                      ? (0, i.jsx)("span", { className: "break-words select-text", children: ia })
                      : (0, i.jsx)(ek.G, {
                          appearance: "inherit",
                          className: "break-words select-text",
                          href: ia.href,
                          initiator: "external_link",
                          openAsWebsite: !0,
                          underline: "hover",
                          children: ia.text,
                        })),
                  action:
                    td || (null == s3 && null == s5)
                      ? null
                      : (0, i.jsxs)("div", {
                          className: "ms-auto flex flex-wrap items-center gap-2",
                          children: [s3, s5],
                        }),
                })),
            (J[238] = td),
            (J[239] = s3),
            (J[240] = ee),
            (J[241] = tP),
            (J[242] = s7),
            (J[243] = s5),
            (J[244] = ia),
            (J[245] = tx),
            (J[246] = q))
          : (q = J[246]))
      let ic = null == sk && "agent" !== tx && sq
      ;(J[247] !== e7 ||
      J[248] !== sN ||
      J[249] !== tt ||
      J[250] !== sZ ||
      J[251] !== tM ||
      J[252] !== ee ||
      J[253] !== ti ||
      J[254] !== tP ||
      J[255] !== tk ||
      J[256] !== ir ||
      J[257] !== ts ||
      J[258] !== ed?.inquiryId ||
      J[259] !== ed?.reason ||
      J[260] !== io ||
      J[261] !== eV ||
      J[262] !== il ||
      J[263] !== tx ||
      J[264] !== sV
        ? ((H =
            tP && "members" !== sN
              ? (0, i.jsxs)(i.Fragment, {
                  children: [
                    sV,
                    (0, i.jsx)(i9, {
                      isEcommerce: "ecommerce" === (0, t6.a)(tk),
                      section: "agent" === tx ? "agent" : sN,
                      underReview: "under_review" === tk.creation_status,
                      returnedFromRetry: eV,
                      rejectionReason: ed?.reason,
                      promotions: ir,
                      draftProductsScope:
                        "products" === sN &&
                        "creation_pending" === tk.relationship &&
                        ti?.shopify_products_connection_present === !0 &&
                        null != e7
                          ? { accountId: e7, profileId: tk.business_profile_id }
                          : void 0,
                      onVerify: () => tG({ rejectedInquiryId: ed?.inquiryId, launchRetry: !0 }),
                    }),
                  ],
                })
              : (0, i.jsxs)(i.Fragment, {
                  children: [
                    il ? io() : null,
                    !ts &&
                      ["insights", "products"].includes(tx) &&
                      !0 === tk.creation_publication_paused &&
                      (0, i.jsx)(na.m, {}),
                    ts || "insights" !== tx
                      ? null
                      : (0, i.jsxs)("div", {
                          className: "flex min-w-0 flex-col gap-6 empty:hidden",
                          children: [
                            ti?.places_publication_paused === !0 && (0, i.jsx)(nn, {}),
                            tM &&
                              null != e7 &&
                              ti.capabilities.requires_business_verification &&
                              (0, i.jsx)(ny, { accountId: e7, manager: ti }),
                            ir,
                          ],
                        }),
                    (0, i.jsxs)("div", {
                      className: "flex min-w-0 flex-col gap-6",
                      children: [
                        sV,
                        sZ,
                        (0, i.jsx)(s2, {
                          businessProfileId: tk.business_profile_id,
                          manager: ee,
                          active: "insights" === sN && "members" !== tx,
                          adminView: tt,
                        }),
                      ],
                    }),
                  ],
                })),
          (J[247] = e7),
          (J[248] = sN),
          (J[249] = tt),
          (J[250] = sZ),
          (J[251] = tM),
          (J[252] = ee),
          (J[253] = ti),
          (J[254] = tP),
          (J[255] = tk),
          (J[256] = ir),
          (J[257] = ts),
          (J[258] = ed?.inquiryId),
          (J[259] = ed?.reason),
          (J[260] = io),
          (J[261] = eV),
          (J[262] = il),
          (J[263] = tx),
          (J[264] = sV),
          (J[265] = H))
        : (H = J[265]),
        J[266] !== q || J[267] !== ic || J[268] !== H
          ? ((Y = (0, i.jsxs)("div", {
              className: "flex min-h-0 flex-1 flex-col gap-8 select-none",
              children: [q, ic, H],
            })),
            (J[266] = q),
            (J[267] = ic),
            (J[268] = H),
            (J[269] = Y))
          : (Y = J[269]),
        J[270] !== e7 ||
        J[271] !== e9 ||
        J[272] !== ti ||
        J[273] !== tP ||
        J[274] !== tk.business_profile_id ||
        J[275] !== ed ||
        J[276] !== eV ||
        J[277] !== e4 ||
        J[278] !== tR
          ? ((G =
              tP &&
              tR &&
              null != ti &&
              e9 &&
              (0, i.jsx)(
                tS.z,
                {
                  profileId: tk.business_profile_id,
                  accountId: e7,
                  rejectedInquiryId: tR.rejectedInquiryId,
                  launchRetry: tR.launchRetry,
                  returnedFromRetry: eV,
                  onExit: () => {
                    ;(tG(null), ed?.onExit())
                  },
                },
                `${e7}:${e4}:${tk.business_profile_id}`,
              )),
            (J[270] = e7),
            (J[271] = e9),
            (J[272] = ti),
            (J[273] = tP),
            (J[274] = tk.business_profile_id),
            (J[275] = ed),
            (J[276] = eV),
            (J[277] = e4),
            (J[278] = tR),
            (J[279] = G))
          : (G = J[279]),
        J[280] !== e7 ||
        J[281] !== f ||
        J[282] !== sd ||
        J[283] !== sS ||
        J[284] !== ti ||
        J[285] !== tk.business_profile_id ||
        J[286] !== e4
          ? ((z =
              sd &&
              null != ti &&
              (0, i.jsx)(
                e3,
                {
                  manager: ti,
                  authority: { accountId: e7, userId: e4, profileId: tk.business_profile_id },
                  activeDialog: f,
                  onConnected: sS,
                },
                `${e7}:${e4}:${tk.business_profile_id}`,
              )),
            (J[280] = e7),
            (J[281] = f),
            (J[282] = sd),
            (J[283] = sS),
            (J[284] = ti),
            (J[285] = tk.business_profile_id),
            (J[286] = e4),
            (J[287] = z))
          : (z = J[287]),
        J[288] !== e7 ||
        J[289] !== sr ||
        J[290] !== ie ||
        J[291] !== sS ||
        J[292] !== ti ||
        J[293] !== tk.business_profile_id ||
        J[294] !== eK ||
        J[295] !== e4
          ? ((W =
              ie &&
              (0, i.jsx)(
                a5,
                {
                  manager: ti,
                  authority: { accountId: e7, userId: e4, profileId: tk.business_profile_id },
                  preferredAdAccountId: sr.preferredAdAccountId,
                  resumedFromSignIn: sr.resumedFromSignIn,
                  handoff: sr.handoff,
                  onCloseAutoFocus: (e) => {
                    let t = sl.current
                    ;((sl.current = null), t7(e, t))
                  },
                  onClose: () => {
                    let e = sr.handoff
                    ;((0, eZ.DN)(
                      eK,
                      sr.authority,
                      e,
                      "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_RESULT",
                      "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_DISMISSED",
                    ),
                      null != e && (0, e$.xr)(e, "dismissed"),
                      (0, e2.D$)(eK))
                  },
                  onConnected: (e) => {
                    let t = sr.handoff
                    ;(null != t &&
                      e.businessProfileId === sr.authority.profileId &&
                      (0, e$.xr)(t, e.adAccountId === t.adAccountId ? "completed" : "dismissed"),
                      sS(e))
                  },
                },
                `${e7}:${e4}:${tk.business_profile_id}`,
              )),
            (J[288] = e7),
            (J[289] = sr),
            (J[290] = ie),
            (J[291] = sS),
            (J[292] = ti),
            (J[293] = tk.business_profile_id),
            (J[294] = eK),
            (J[295] = e4),
            (J[296] = W))
          : (W = J[296]),
        J[297] !== e7 ||
        J[298] !== tr ||
        J[299] !== sd ||
        J[300] !== si ||
        J[301] !== tm ||
        J[302] !== tk.business_profile_id ||
        J[303] !== e4
          ? (($ =
              sd &&
              tr &&
              null != si &&
              (0, ej.s)(si, { accountId: e7, userId: e4 }) &&
              si.profileId === tk.business_profile_id &&
              (0, i.jsx)(a8, {
                onClose: () => sn(null),
                onBuildAgent: () => {
                  ;(sn(null), tm((0, sa.Ds)(tk.business_profile_id, "agent")))
                },
              })),
            (J[297] = e7),
            (J[298] = tr),
            (J[299] = sd),
            (J[300] = si),
            (J[301] = tm),
            (J[302] = tk.business_profile_id),
            (J[303] = e4),
            (J[304] = $))
          : ($ = J[304]),
        J[305] !== s7 ||
        J[306] !== ts ||
        J[307] !== B ||
        J[308] !== Y ||
        J[309] !== G ||
        J[310] !== z ||
        J[311] !== W ||
        J[312] !== $
          ? ((V = (0, i.jsxs)(t3.d, { products: s7, readOnly: ts, banner: B, children: [Y, G, z, W, $] })),
            (J[305] = s7),
            (J[306] = ts),
            (J[307] = B),
            (J[308] = Y),
            (J[309] = G),
            (J[310] = z),
            (J[311] = W),
            (J[312] = $),
            (J[313] = V))
          : (V = J[313]))
      let iu = V
      if ("agent" === tx) {
        let e,
          t,
          s,
          n = tP || (!ts && !0 === tk.creation_publication_paused) ? tk.display_name : void 0
        return (
          J[314] !== sh ||
          J[315] !== tT ||
          J[316] !== th.state ||
          J[317] !== ee ||
          J[318] !== tm ||
          J[319] !== iu ||
          J[320] !== tP ||
          J[321] !== tk.business_profile_id ||
          J[322] !== tk.display_name ||
          J[323] !== tk.website_url ||
          J[324] !== io
            ? ((e = tP
                ? iu
                : (0, i.jsx)(tK, {
                    progress: tT,
                    name: tk.display_name,
                    website: tk.website_url,
                    loading: (0, i.jsx)(ss.aA, {}),
                    onBack: () => (0, sa.Zo)(tm, tk.business_profile_id, th.state),
                    children: (e) =>
                      (0, i.jsx)(re, {
                        readyNotice: e,
                        renderPromotion: sh ? io : void 0,
                        claimProgress: tT,
                        manager: ee,
                        loadingContent: iu,
                        loadingFallback: (0, i.jsx)(st.v4, {
                          variant: "dashboard",
                          section: "agent",
                          withNavigation: !1,
                        }),
                      }),
                  })),
              (J[314] = sh),
              (J[315] = tT),
              (J[316] = th.state),
              (J[317] = ee),
              (J[318] = tm),
              (J[319] = iu),
              (J[320] = tP),
              (J[321] = tk.business_profile_id),
              (J[322] = tk.display_name),
              (J[323] = tk.website_url),
              (J[324] = io),
              (J[325] = e))
            : (e = J[325]),
          J[326] !== tO ||
          !1 !== J[327] ||
          J[328] !== td ||
          J[329] !== tM ||
          J[330] !== s$ ||
          J[331] !== sG ||
          J[332] !== sW ||
          J[333] !== tk.business_profile_id ||
          J[334] !== n ||
          J[335] !== e
            ? ((t = (0, i.jsx)(tw.k, {
                profileId: tk.business_profile_id,
                profileName: n,
                hasPageToolbar: !0,
                retainPanels: tM,
                active: "agent",
                showChat: !1,
                compact: td,
                productsLabel: sW,
                productsStatus: sG,
                agentStatus: tO,
                membersLabel: s$,
                children: e,
              })),
              (J[326] = tO),
              (J[327] = !1),
              (J[328] = td),
              (J[329] = tM),
              (J[330] = s$),
              (J[331] = sG),
              (J[332] = sW),
              (J[333] = tk.business_profile_id),
              (J[334] = n),
              (J[335] = e),
              (J[336] = t))
            : (t = J[336]),
          J[337] !== sH || J[338] !== t
            ? ((s = sH("agent_builder", t)), (J[337] = sH), (J[338] = t), (J[339] = s))
            : (s = J[339]),
          s
        )
      }
      let id = tv ? "chats" : sN
      J[340] !== t8 || J[341] !== ie || J[342] !== id
        ? ((K = function () {
            return "chats" === id ? "chats" : t8 ? "members" : ie ? "ads" : id
          }),
          (J[340] = t8),
          (J[341] = ie),
          (J[342] = id),
          (J[343] = K))
        : (K = J[343])
      let ih = K
      J[344] !== e7 ||
      J[345] !== sN ||
      J[346] !== tc ||
      J[347] !== tO ||
      !1 !== J[348] ||
      J[349] !== tW ||
      J[350] !== tv ||
      J[351] !== tT ||
      J[352] !== td ||
      J[353] !== s3 ||
      J[354] !== tM ||
      J[355] !== tE ||
      J[356] !== s$ ||
      J[357] !== tm ||
      J[358] !== ii ||
      J[359] !== tu ||
      J[360] !== id ||
      J[361] !== iu ||
      J[362] !== tP ||
      J[363] !== sG ||
      J[364] !== sW ||
      J[365] !== tk.business_profile_id ||
      J[366] !== tk.display_name ||
      J[367] !== ts ||
      J[368] !== sQ ||
      J[369] !== tx ||
      J[370] !== e4
        ? ((Q = tu
            ? (0, i.jsxs)(tw.k, {
                profileId: tk.business_profile_id,
                profileName: ts ? void 0 : tk.display_name,
                headerAction: ii,
                active: id,
                showAgent: tc,
                showChat: !1,
                retainPanels: tM && (tE || tv),
                compact: td,
                compactAction: s3,
                productsLabel: sW,
                productsStatus: sG,
                agentStatus: tO,
                membersLabel: s$,
                prefetchAgentBuilder: tP ? void 0 : rs,
                children: [
                  sQ
                    ? (0, i.jsx)(
                        rt,
                        { headerActionTarget: tW, accountId: e7, userId: e4, profileId: tk.business_profile_id },
                        JSON.stringify([e7, e4, tk.business_profile_id]),
                      )
                    : iu,
                  (0, i.jsx)(tQ, {
                    active: "insights" === tx && tT.supported,
                    progress: tT,
                    onReview: () => void tm((0, sa.Ds)(tk.business_profile_id, "agent")),
                  }),
                ],
              })
            : (0, i.jsxs)(i.Fragment, {
                children: [!ts && (0, i.jsx)(tA.j, { name: tk.display_name, actions: ii, section: sN }), iu],
              })),
          (J[344] = e7),
          (J[345] = sN),
          (J[346] = tc),
          (J[347] = tO),
          (J[348] = !1),
          (J[349] = tW),
          (J[350] = tv),
          (J[351] = tT),
          (J[352] = td),
          (J[353] = s3),
          (J[354] = tM),
          (J[355] = tE),
          (J[356] = s$),
          (J[357] = tm),
          (J[358] = ii),
          (J[359] = tu),
          (J[360] = id),
          (J[361] = iu),
          (J[362] = tP),
          (J[363] = sG),
          (J[364] = sW),
          (J[365] = tk.business_profile_id),
          (J[366] = tk.display_name),
          (J[367] = ts),
          (J[368] = sQ),
          (J[369] = tx),
          (J[370] = e4),
          (J[371] = Q))
        : (Q = J[371])
      let ip = Q
      if (null == sk) {
        let e
        return (
          J[372] !== ip || J[373] !== ih || J[374] !== sH
            ? ((e = sH(ih(), ip, !0)), (J[372] = ip), (J[373] = ih), (J[374] = sH), (J[375] = e))
            : (e = J[375]),
          e
        )
      }
      return (
        J[376] !== sk || J[377] !== eP || J[378] !== ee || J[379] !== ip || J[380] !== en
          ? ((X = (0, i.jsx)(tS.b, {
              manager: ee,
              section: sk,
              pendingSection: en,
              loadingSection: eP,
              loadingContent: ip,
            })),
            (J[376] = sk),
            (J[377] = eP),
            (J[378] = ee),
            (J[379] = ip),
            (J[380] = en),
            (J[381] = X))
          : (X = J[381]),
        J[382] !== sH || J[383] !== X ? ((Z = sH("edit", X)), (J[382] = sH), (J[383] = X), (J[384] = Z)) : (Z = J[384]),
        Z
      )
    }
    function rn(e) {
      return "address" === e.field_key
    }
    function ra(e) {
      return e.section
    }
    function rr(e) {
      return e.state.data?.status === "approved" ? eU.D.FIVE_MINUTES : eU.D.FIVE_SECONDS
    }
    let rl = (0, ew.YK)({
      editBusinessDetails: { id: "businessProfiles.editBusinessDetails", defaultMessage: "Edit business info" },
      viewBusinessDetails: { id: "businessProfiles.viewBusinessDetails", defaultMessage: "View business details" },
      insights: { id: "businessProfiles.insights", defaultMessage: "Insights" },
    })
  },
  NlFW(e, t, s) {
    let i = (0, s("xvF4").a)({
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
    s.d(t, {}, { q: i })
  },
  FMe2(e, t, s) {
    let i = (0, s("xvF4").a)({
      name: "list-star-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 1.287598, y: 2.386719, width: 20.712402, height: 19.241211 },
        visualBounds: { x: 1.287598, y: 2.386719, width: 20.712402, height: 19.241211 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.287598, y: 2.386719, width: 20.712402, height: 19.241211 },
        center: { x: 11.643799, y: 12.007325 },
        insets: { top: 2.386719, right: 2, bottom: 2.37207, left: 1.287598 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 11.643799, y: 12.007325 },
          foreground: { x: 11.643799, y: 12.007325 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.96875 12.9375c0.54375-0.7125 1.65-0.7125 2.19375 0l0.1125 0.16875 0.825 1.4625 1.63125 0.3375c1.06875 0.20625 1.48125 1.48125 0.75 2.26875l-1.14375 1.2375 0.20625 1.66875c0.1125 1.06875-0.975 1.875-1.95 1.425l-1.5375-0.7125-1.51875 0.7125c-0.975 0.45-2.0625-0.35625-1.95-1.425l0.20625-1.66875-1.14375-1.2375c-0.73125-0.7875-0.3-2.0625 0.75-2.26875l1.65-0.3375 0.825-1.4625 0.09375-0.16875zM5.64375 15.80625c-0.1875 0.3375-0.54375 0.58125-0.91875 0.675l-0.8625 0.16875 0.6 0.61875c0.2625 0.3 0.39375 0.69375 0.3375 1.10625l-0.09375 0.84375 0.7875-0.35625 0.13125-0.05625c0.28125-0.09375 0.6-0.09375 0.88125 0l0.13125 0.05625 0.7875 0.35625-0.09375-0.84375c-0.05625-0.4125 0.075-0.80625 0.35625-1.10625l0.58125-0.61875-0.84375-0.16875c-0.39375-0.09375-0.73125-0.3375-0.9375-0.675l-0.4125-0.75-0.43125 0.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M21 16.0125c0.54375 0 0.99375 0.45 0.99375 0.99375 0 0.5625-0.45 1.0125-0.99375 1.0125h-8.00625c-0.54375 0-0.99375-0.45-0.99375-1.0125 0-0.54375 0.45-0.99375 0.99375-0.99375h8.00625z" fill="currentColor"/> <path d="M4.96875 2.925c0.54375-0.7125 1.65-0.7125 2.19375 0l0.1125 0.16875 0.825 1.4625 1.63125 0.31875c1.06875 0.225 1.48125 1.5 0.75 2.2875l-1.14375 1.2375 0.20625 1.66875c0.1125 1.06875-0.975 1.85625-1.95 1.40625l-1.5375-0.69375-1.51875 0.69375c-0.975 0.45-2.0625-0.3375-1.95-1.40625l0.20625-1.66875-1.14375-1.2375c-0.73125-0.7875-0.3-2.0625 0.75-2.2875l1.65-0.31875 0.825-1.4625 0.09375-0.16875zM5.64375 5.775c-0.1875 0.35625-0.54375 0.6-0.91875 0.675l-0.8625 0.16875 0.6 0.6375c0.2625 0.3 0.39375 0.69375 0.3375 1.0875l-0.09375 0.8625 0.7875-0.35625 0.13125-0.05625c0.28125-0.09375 0.6-0.09375 0.88125 0l0.13125 0.05625 0.7875 0.35625-0.09375-0.8625c-0.05625-0.39375 0.075-0.7875 0.35625-1.0875l0.58125-0.6375-0.84375-0.16875c-0.39375-0.075-0.73125-0.31875-0.9375-0.675l-0.4125-0.75-0.43125 0.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M21 6c0.54375 0 0.99375 0.45 0.99375 0.99375 0 0.5625-0.45 1.0125-0.99375 1.0125h-8.00625c-0.54375 0-0.99375-0.45-0.99375-1.0125 0-0.54375 0.45-0.99375 0.99375-0.99375h8.00625z" fill="currentColor"/>',
      ],
    })
    s.d(t, {}, { T: i })
  },
}
//# sourceMappingURL=517752.923376953c.js.map
