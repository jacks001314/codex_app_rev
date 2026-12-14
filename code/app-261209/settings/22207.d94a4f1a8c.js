export const __rspack_esm_ids = [22207]
export const __webpack_modules__ = {
  kg1F(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      i = s("RqCy"),
      l = s("PGrW"),
      o = s("Uokk"),
      r = s("WtxH")
    s.d(
      t,
      {},
      {
        w: function (e) {
          let t,
            s = (0, n.c)(2),
            { effort: d } = e,
            u = (0, l.L7)((0, i.WT)(r.x, "default"))[d]
          return (s[0] !== u ? ((t = (0, a.jsx)(o.A, { ...u })), (s[0] = u), (s[1] = t)) : (t = s[1]), t)
        },
      },
    )
  },
  moNn(e, t, s) {
    var a = s("H5Qk")
    let n = (0, a.YK)({
        none: { id: "composer.mode.local.reasoning.none.label", defaultMessage: "None" },
        minimal: { id: "composer.mode.local.reasoning.minimal.label", defaultMessage: "Minimal" },
        low: { id: "composer.mode.local.reasoning.low.label.v2", defaultMessage: "Light" },
        medium: { id: "composer.mode.local.reasoning.medium.label", defaultMessage: "Medium" },
        high: { id: "composer.mode.local.reasoning.high.label", defaultMessage: "High" },
        xhigh: { id: "composer.mode.local.reasoning.xhigh.label", defaultMessage: "Extra High" },
        max: { id: "composer.mode.local.reasoning.max.label", defaultMessage: "Max" },
        ultra: { id: "composer.mode.local.reasoning.ultra.label", defaultMessage: "Ultra" },
        persistent: { id: "composer.mode.local.reasoning.persistent.label", defaultMessage: "Persistent" },
      }),
      i = {
        ...n,
        medium: (0, a.zR)({ id: "composer.modelPicker.work.reasoning.standard.label", defaultMessage: "Standard" }),
        high: (0, a.zR)({ id: "composer.modelPicker.work.reasoning.extended.label", defaultMessage: "Extended" }),
      },
      l = { ...n, ultra: (0, a.zR)({ id: "composer.mode.local.reasoning.pro.label", defaultMessage: "Pro" }) },
      o = { ...i, ultra: l.ultra }
    s.d(
      t,
      {},
      {
        $: function (e, t) {
          return "work-slider" === t ? (e ? o : i) : e ? l : n
        },
        h: n,
      },
    )
  },
  WtxH(e, t, s) {
    var a = s("RqCy"),
      n = s("OWtl"),
      i = s("jBHQ"),
      l = s("O666"),
      o = s("moNn")
    let r = (0, a.Ee)(n.u, (e, { get: t }) =>
        e.derived$(
          null,
          () =>
            t(i.P, "2498756587") && t(l.H$, { layer: "3040264819", parameter: "pro_effort", disableExposureLog: !0 }),
        ),
      ),
      d = (0, a.Q8)(n.u, (e, t, { get: s }) => e.derived$(null, () => (0, o.$)(s(r), t)))
    s.d(t, {}, { C: r, x: d })
  },
  qwfG(e, t, s) {
    s.d(t, { e: () => tz })
    var a = s("alUj"),
      n = s("niyd"),
      i = s("hdtQ"),
      l = s("on57"),
      o = s("AApV"),
      r = s("VsZQ"),
      d = s("Uokk"),
      u = s("zQm0"),
      c = s("h6fL"),
      g = s("OAko"),
      m = s("HOLv"),
      h = s("evwP"),
      f = s("EShr"),
      p = s("Myba"),
      y = s("BSnr"),
      x = s("ZEx5"),
      b = s("hZax"),
      v = s("c4JK"),
      k = s("fo2r"),
      j = s("meUz"),
      w = s("eKpk"),
      M = s("t162"),
      _ = s("H5Qk"),
      A = s("ygO2"),
      C = s("IZV1"),
      S = s("OWtl"),
      U = s("I7Ou"),
      I = s("AWNZ"),
      T = s("bZug"),
      N = s("kfGJ"),
      P = s("WRqP"),
      D = s("QXR8"),
      L = s("Bc5r"),
      E = s("Dgwo"),
      R = s("l00C"),
      O = s("rvFo")
    let H = (0, k.vU)(S.u, ({ accountId: e, userId: t }, { get: s, scope: a }) => ({
      enabled: null != s(R.u$, N.fI),
      queryKey: ["top-consuming-chats", e, t, N.fI],
      queryFn: async ({ signal: e }) => {
        let t = (Date.now() - 2592e6) / 1e3,
          s = [],
          n = new Set(),
          i = null
        do {
          e.throwIfAborted()
          let l = await (0, E.V)(a, N.fI).sendRequest(
            "thread/list",
            { archived: !1, cursor: i, limit: 100, modelProviders: null, sortKey: "updated_at", useStateDbOnly: !0 },
            { priority: "background", source: "thread_list" },
          )
          e.throwIfAborted()
          let o = l.nextCursor
          if (null != o && n.has(o)) throw Error("App Server repeated a thread list cursor")
          let r = l.data.filter((e) => e.updatedAt >= t)
          if ((s.push(...r), r.length < l.data.length)) break
          ;(null != o && n.add(o), (i = o))
        } while (null != i)
        return s
      },
      refetchInterval: O.D.ONE_MINUTE,
      retry: !1,
      staleTime: O.D.ONE_MINUTE,
    }))
    var W = s("pbco")
    function F(e) {
      let t,
        s,
        i,
        l,
        r,
        u,
        c,
        g,
        m,
        f,
        p,
        v,
        w,
        _,
        C,
        P,
        L,
        E = (0, n.c)(53),
        { accountId: R, isUsdWorkspace: O, isPolling: W, userId: F } = e,
        B = void 0 !== O && O,
        G = void 0 === W || W,
        V = (0, k.gh)(S.u),
        [Z, Q] = (0, o.useState)(!1),
        [Y, J] = (0, o.useState)(!1),
        ee = (0, b.Zj)("2889458142")
      E[0] !== R || E[1] !== F ? ((t = { accountId: R, userId: F }), (E[0] = R), (E[1] = F), (E[2] = t)) : (t = E[2])
      let et = G || !Z
      E[3] !== et ? ((s = { enabled: et }), (E[3] = et), (E[4] = s)) : (s = E[4])
      let { data: es, isError: ea, isLoading: en, isSuccess: ei, refetch: el } = (0, k._U)(H, t, s)
      E[5] !== ee || E[6] !== es ? ((i = ee ? es?.filter(X) : es), (E[5] = ee), (E[6] = es), (E[7] = i)) : (i = E[7])
      let eo = i,
        er = B ? "usd" : "credit"
      ;(E[8] !== eo ? ((l = eo?.map(z) ?? []), (E[8] = eo), (E[9] = l)) : (l = E[9]),
        E[10] !== R || E[11] !== ee || E[12] !== er || E[13] !== l
          ? ((r = { accountId: R, balanceUnit: er, hostId: N.fI, conversationIds: l, includeSubagents: ee }),
            (E[10] = R),
            (E[11] = ee),
            (E[12] = er),
            (E[13] = l),
            (E[14] = r))
          : (r = E[14]))
      let ed = r,
        eu = G || (!ee && !Y)
      E[15] !== eu ? ((u = { enabled: eu }), (E[15] = eu), (E[16] = u)) : (u = E[16])
      let { data: ec, isError: eg, isLoading: em, isSuccess: eh } = (0, k._U)(D.h, ed, u)
      ;(!Z && (ei || ea) && Q(!0), !ee && !Y && (ea || (ei && (eh || eg))) && J(!0))
      let [ef, ep] = (0, o.useState)(!1)
      if (
        E[17] !== eo ||
        E[18] !== ea ||
        E[19] !== en ||
        E[20] !== eg ||
        E[21] !== em ||
        E[22] !== B ||
        E[23] !== el ||
        E[24] !== V ||
        E[25] !== ed ||
        E[26] !== ef ||
        E[27] !== ec
      ) {
        let e
        w = eo
          ?.flatMap((e) => {
            let t = ec?.get(e.id)
            return null == t ? [] : [{ conversationId: (0, j.JXB)(e.id), title: (0, M.Vm)(e, M.wp), usage: t }]
          })
          .sort((e, t) =>
            B ? (t.usage.costUsd ?? 0) - (e.usage.costUsd ?? 0) : t.usage.creditsUsed - e.usage.creditsUsed,
          )
        let t = en || (null != eo && eo.length > 0 && em),
          s = ea || eg || (null != eo && eo.length > 0 && (null == ec || w?.length === 0)),
          n = B || (w?.some(K) ?? !1)
        ;((m = y.X),
          E[35] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, { id: "settings.usage.topConsumingChats.title", defaultMessage: "Top chats" })),
              (E[35] = e))
            : (e = E[35]),
          E[36] !== B
            ? ((v = (0, a.jsx)(y.X.Header, {
                title: e,
                subtitle: B
                  ? (0, a.jsx)(d.A, {
                      id: "settings.usage.topConsumingChats.usdSubtitle",
                      defaultMessage: "Work and Codex chats active in the last 30 days ranked by lifetime spend",
                    })
                  : (0, a.jsx)(d.A, {
                      id: "settings.usage.topConsumingChats.subtitle",
                      defaultMessage: "Work and Codex chats active in the last 30 days ranked by lifetime credits",
                    }),
              })),
              (E[36] = B),
              (E[37] = v))
            : (v = E[37]),
          (g = y.X.Content),
          (p = "gap-3"),
          (c = x.t),
          (f = t
            ? (0, a.jsx)(U.u, {
                children: (0, a.jsx)(d.A, {
                  id: "settings.usage.topConsumingChats.loading",
                  defaultMessage: "Loading chat usage\u2026",
                }),
              })
            : s
              ? (0, a.jsx)(I.ic, {
                  label: (0, a.jsx)(d.A, {
                    id: "settings.usage.topConsumingChats.error",
                    defaultMessage: "Could not load chat usage",
                  }),
                  control: (0, a.jsx)(A.$, {
                    color: "secondary",
                    size: "toolbar",
                    onClick: () => {
                      ea ? el() : (0, D.Q)(V, ed)
                    },
                    children: (0, a.jsx)(d.A, {
                      id: "settings.usage.topConsumingChats.retry",
                      defaultMessage: "Retry",
                    }),
                  }),
                })
              : null == w || 0 === w.length
                ? (0, a.jsx)(h.W, {
                    layout: "settings-row",
                    children: (0, a.jsx)(d.A, {
                      id: "settings.usage.topConsumingChats.empty",
                      defaultMessage: "No chat activity during this period",
                    }),
                  })
                : (0, a.jsxs)("div", {
                    className: `${T.r} pb-2`,
                    children: [
                      (0, a.jsxs)("div", {
                        className:
                          "grid h-[37px] grid-cols-[minmax(0,1fr)_6rem_6rem] items-center gap-2 px-4 text-xs leading-4 font-medium text-secondary after:hidden",
                        children: [
                          (0, a.jsx)("span", {
                            className: n && !B ? void 0 : "col-span-2",
                            children: (0, a.jsx)(d.A, {
                              id: "settings.usage.topConsumingChats.chatColumn",
                              defaultMessage: "Chat",
                            }),
                          }),
                          n
                            ? (0, a.jsx)("span", {
                                className: "text-end",
                                children: B
                                  ? (0, a.jsx)(d.A, {
                                      id: "settings.usage.topConsumingChats.nativeSpendColumn",
                                      defaultMessage: "Spent",
                                    })
                                  : (0, a.jsx)(d.A, {
                                      id: "settings.usage.topConsumingChats.estimatedSpendColumn",
                                      defaultMessage: "Est. $ spent",
                                    }),
                              })
                            : null,
                          B
                            ? null
                            : (0, a.jsx)("span", {
                                className: "text-end",
                                children: (0, a.jsx)(d.A, {
                                  id: "settings.usage.topConsumingChats.creditsColumn",
                                  defaultMessage: "Credits used",
                                }),
                              }),
                        ],
                      }),
                      w
                        .slice(0, ef ? void 0 : 5)
                        .map((e) =>
                          (0, a.jsx)(q, { isUsdWorkspace: B, showEstimatedSpend: n, task: e }, e.conversationId),
                        ),
                    ],
                  })),
          (E[17] = eo),
          (E[18] = ea),
          (E[19] = en),
          (E[20] = eg),
          (E[21] = em),
          (E[22] = B),
          (E[23] = el),
          (E[24] = V),
          (E[25] = ed),
          (E[26] = ef),
          (E[27] = ec),
          (E[28] = c),
          (E[29] = g),
          (E[30] = m),
          (E[31] = f),
          (E[32] = p),
          (E[33] = v),
          (E[34] = w))
      } else ((c = E[28]), (g = E[29]), (m = E[30]), (f = E[31]), (p = E[32]), (v = E[33]), (w = E[34]))
      return (
        E[38] !== c || E[39] !== f
          ? ((_ = (0, a.jsx)(c, { children: f })), (E[38] = c), (E[39] = f), (E[40] = _))
          : (_ = E[40]),
        E[41] !== ef || E[42] !== w
          ? ((C =
              null != w && w.length > 5
                ? (0, a.jsx)(A.$, {
                    color: "secondary",
                    className: "self-start",
                    size: "compact",
                    onClick: () => {
                      ep($)
                    },
                    children: ef
                      ? (0, a.jsx)(d.A, { id: "settings.usage.topConsumingChats.seeLess", defaultMessage: "See less" })
                      : (0, a.jsx)(d.A, { id: "settings.usage.topConsumingChats.seeMore", defaultMessage: "See more" }),
                  })
                : null),
            (E[41] = ef),
            (E[42] = w),
            (E[43] = C))
          : (C = E[43]),
        E[44] !== g || E[45] !== p || E[46] !== _ || E[47] !== C
          ? ((P = (0, a.jsxs)(g, { className: p, children: [_, C] })),
            (E[44] = g),
            (E[45] = p),
            (E[46] = _),
            (E[47] = C),
            (E[48] = P))
          : (P = E[48]),
        E[49] !== m || E[50] !== v || E[51] !== P
          ? ((L = (0, a.jsxs)(m, { children: [v, P] })), (E[49] = m), (E[50] = v), (E[51] = P), (E[52] = L))
          : (L = E[52]),
        L
      )
    }
    function $(e) {
      return !e
    }
    function K(e) {
      let { usage: t } = e
      return null != t.costUsd
    }
    function z(e) {
      let { id: t } = e
      return (0, j.JXB)(t)
    }
    function X(e) {
      return !(0, w.I3)(e)
    }
    function q(e) {
      let t,
        s,
        i,
        l,
        r,
        u,
        c,
        g,
        m,
        h,
        f,
        p,
        y = (0, n.c)(36),
        { isUsdWorkspace: x, showEstimatedSpend: b, task: j } = e,
        w = (0, L.M0)()
      y[0] !== j.conversationId
        ? ((t = { hostId: N.fI, threadId: j.conversationId }), (y[0] = j.conversationId), (y[1] = t))
        : (t = y[1])
      let M = (0, k._U)(P.e, t) ?? j.title,
        A = (0, o.useId)(),
        S = (0, o.useRef)(null),
        [U, I] = (0, o.useState)(!1)
      y[2] !== w || y[3] !== j.conversationId
        ? ((s = (e) => {
            ;(e.preventDefault(), I(!1), w(j.conversationId))
          }),
          (y[2] = w),
          (y[3] = j.conversationId),
          (y[4] = s))
        : (s = y[4])
      let T = b && !x ? "flex min-w-0" : "col-span-2 flex min-w-0"
      return (
        y[5] !== M
          ? ((i =
              M ??
              (0, a.jsx)(d.A, { id: "settings.usage.topConsumingChats.untitled", defaultMessage: "Untitled chat" })),
            (y[5] = M),
            (y[6] = i))
          : (i = y[6]),
        y[7] !== i
          ? ((l = (0, a.jsx)(C.E, {
              className: "min-w-0 flex-1 underline underline-offset-2",
              animateOnGroupHover: !0,
              children: i,
            })),
            (y[7] = i),
            (y[8] = l))
          : (l = y[8]),
        y[9] !== T || y[10] !== l || y[11] !== A
          ? ((r = (0, a.jsx)("span", { id: A, className: T, children: l })),
            (y[9] = T),
            (y[10] = l),
            (y[11] = A),
            (y[12] = r))
          : (r = y[12]),
        y[13] !== x || y[14] !== b || y[15] !== j.usage
          ? ((u = b
              ? (0, a.jsx)("span", {
                  className: "text-end text-secondary",
                  children:
                    null == j.usage.costUsd
                      ? null
                      : (0, a.jsx)(_.Gr, {
                          value: j.usage.costUsd,
                          style: "currency",
                          currency: "USD",
                          maximumFractionDigits: x && 0.01 > Math.abs(j.usage.costUsd) ? 6 : 2,
                        }),
                })
              : null),
            (y[13] = x),
            (y[14] = b),
            (y[15] = j.usage),
            (y[16] = u))
          : (u = y[16]),
        y[17] !== x || y[18] !== j.usage
          ? ((c = x
              ? null
              : (0, a.jsx)("span", {
                  className: "text-end text-default",
                  children: (0, a.jsx)(_.Gr, { value: j.usage.creditsUsed, maximumFractionDigits: 0 }),
                })),
            (y[17] = x),
            (y[18] = j.usage),
            (y[19] = c))
          : (c = y[19]),
        y[20] !== s || y[21] !== r || y[22] !== u || y[23] !== c
          ? ((g = (0, a.jsx)(v.A.Trigger, {
              children: (0, a.jsxs)("button", {
                className:
                  "group grid h-[35px] w-full cursor-interaction grid-cols-[minmax(0,1fr)_6rem_6rem] items-center gap-2 px-4 text-start text-xs leading-4 select-none hover:bg-secondary-ghost-hover not-last:hover:after:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring has-[+button:hover]:after:opacity-0",
                ref: S,
                type: "button",
                onClick: s,
                children: [r, u, c],
              }),
            })),
            (y[20] = s),
            (y[21] = r),
            (y[22] = u),
            (y[23] = c),
            (y[24] = g))
          : (g = y[24]),
        y[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (e) => {
              "Escape" === e.key && (S.current?.focus(), I(!1))
            }),
            (y[25] = m))
          : (m = y[25]),
        y[26] !== j.usage || y[27] !== M
          ? ((h = (0, a.jsx)("div", {
              role: "presentation",
              onKeyUp: m,
              children: (0, a.jsx)(W.x1, { title: M, usage: j.usage }),
            })),
            (y[26] = j.usage),
            (y[27] = M),
            (y[28] = h))
          : (h = y[28]),
        y[29] !== h || y[30] !== A
          ? ((f = (0, a.jsx)(v.A.Content, {
              "aria-labelledby": A,
              side: "top",
              sideOffset: 0,
              preventCloseOnFocusOutside: !0,
              width: 384,
              minWidth: "auto",
              children: h,
            })),
            (y[29] = h),
            (y[30] = A),
            (y[31] = f))
          : (f = y[31]),
        y[32] !== U || y[33] !== f || y[34] !== g
          ? ((p = (0, a.jsxs)(v.A, { showOnHover: !0, hoverOpenDelay: 0, open: U, onOpenChange: I, children: [g, f] })),
            (y[32] = U),
            (y[33] = f),
            (y[34] = g),
            (y[35] = p))
          : (p = y[35]),
        p
      )
    }
    function B(e, t) {
      return t.formatDate(new Date(e), {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "UTC",
        timeZoneName: "short",
      })
    }
    var G = s("U4pl")
    function V({ current: e, days: t, enabled: s, fallback: a = [], hasManualSelection: n, hasResolved: i }) {
      let l =
        s &&
        7 === t &&
        !n &&
        !i &&
        e.length > 0 &&
        e.every(({ isError: e, isLoading: t, total: s }) => !e && !t && 0 === s)
      if (!l || 0 === a.length) return { shouldProbe: l, shouldResolve: !1, shouldSelectThirtyDays: !1 }
      let o = a.some(({ total: e }) => (e ?? 0) > 0)
      return {
        shouldProbe: l,
        shouldResolve: o || a.every(({ isError: e, isLoading: t, total: s }) => e || (!t && null != s)),
        shouldSelectThirtyDays: o,
      }
    }
    var Z = s("Qj3r"),
      Q = s("xBT4"),
      Y = s("qWrV"),
      J = s("RQya")
    function ee(e) {
      let t,
        s,
        i,
        l,
        u,
        g,
        m,
        h,
        x,
        b,
        v,
        k,
        j,
        w,
        M,
        _,
        A,
        C,
        S,
        U,
        I,
        T,
        N,
        P,
        D,
        L = (0, n.c)(107),
        { isActive: E, isPolling: R, reduceMotion: O, consumerAnalytics: H, scope: W } = e,
        F = void 0 === R || R,
        $ = void 0 !== H && H,
        K = (0, o.use)(Y.Wj)?.scope ?? null,
        z = (0, c.As)(),
        X = (0, r.A)(),
        [q, B] = (0, o.useState)(7),
        [ee, en] = (0, o.useState)("model"),
        [ei, el] = (0, o.useState)(null),
        eo = z.accountId ?? null,
        er = z.userId ?? null
      L[0] !== W || L[1] !== eo || L[2] !== er
        ? ((t = { accountId: eo, userId: er, scope: W, hasManualSelection: !1, hasResolved: !1 }),
          (L[0] = W),
          (L[1] = eo),
          (L[2] = er),
          (L[3] = t))
        : (t = L[3])
      let [ed, eu] = (0, o.useState)(t),
        ec = ed.accountId === (z.accountId ?? null) && ed.userId === (z.userId ?? null) && ed.scope === W
      ec ||
        (eu({
          accountId: z.accountId ?? null,
          userId: z.userId ?? null,
          scope: W,
          hasManualSelection: !1,
          hasResolved: !1,
        }),
        B(7),
        el(null))
      let [eg, em] = (0, o.useState)(!1)
      L[4] !== z || L[5] !== q || L[6] !== E || L[7] !== F || L[8] !== W
        ? ((s = (0, p.F7)({ isPolling: F, auth: z, days: q, enabled: E, scope: W })),
          (L[4] = z),
          (L[5] = q),
          (L[6] = E),
          (L[7] = F),
          (L[8] = W),
          (L[9] = s))
        : (s = L[9])
      let eh = (0, Z.I)(s),
        { data: ef, isLoading: ep, isError: ey, refetch: ex } = eh
      L[10] !== z || L[11] !== q || L[12] !== E || L[13] !== F || L[14] !== W
        ? ((i = (0, p.my)({ isPolling: F, auth: z, days: q, enabled: E, scope: W })),
          (L[10] = z),
          (L[11] = q),
          (L[12] = E),
          (L[13] = F),
          (L[14] = W),
          (L[15] = i))
        : (i = L[15])
      let eb = (0, Z.I)(i),
        { data: ev, isLoading: ek, isError: ej, refetch: ew } = eb,
        eM = {
          current: [
            { total: ef?.byModel.total, isLoading: ep, isError: ey },
            ...("business" === W ? [{ total: ev?.total, isLoading: ek, isError: ej }] : []),
          ],
          days: q,
          enabled: E && ec,
          ...ed,
        },
        { shouldProbe: e_ } = V(eM),
        {
          data: eA,
          isLoading: eC,
          isError: eS,
        } = (0, Z.I)((0, p.F7)({ isPolling: F, auth: z, days: 30, enabled: e_, scope: W })),
        eU = e_ && "business" === W && !eC && !eS && eA?.byModel.total === 0,
        {
          data: eI,
          isLoading: eT,
          isError: eN,
        } = (0, Z.I)((0, p.my)({ isPolling: F, auth: z, days: 30, enabled: eU, scope: W })),
        eP = V({
          ...eM,
          fallback: [
            { total: eA?.byModel.total, isLoading: eC, isError: eS },
            ...(eU ? [{ total: eI?.total, isLoading: eT, isError: eN }] : []),
          ],
        }),
        eD = (e_ && !eP.shouldResolve) || ("business" === W && ek && !ey)
      eP.shouldResolve && (eu(es), eP.shouldSelectThirtyDays && B(30))
      let [eL, eE] = (0, o.useState)(null),
        eR = eL?.accountId === (z.accountId ?? null) && eL.userId === (z.userId ?? null),
        eO = ep && !ey && null == ef && eR && null != eL.data.turns,
        eH = ek && !ej && null == ev && eR && null != eL.data.linesOfCode,
        eW = eO ? eL.data.turns : ef,
        eF = eH ? eL.data.linesOfCode : ev,
        e$ = eW?.["model" === ee ? "byModel" : "bySurface"],
        eK = eR && (eL.data.turns?.["model" === ee ? "byModel" : "bySurface"].total ?? 0) > 0 && e$?.total === 0,
        ez = eR && (eL.data.linesOfCode?.total ?? 0) > 0 && eF?.total === 0
      ;(L[16] !== E || L[17] !== eb || L[18] !== W || L[19] !== eh
        ? ((l = E
            ? (0, a.jsx)(J.F, { chart: "product_activity", queries: [eh, ...("business" === W ? [eb] : [])] })
            : null),
          (L[16] = E),
          (L[17] = eb),
          (L[18] = W),
          (L[19] = eh),
          (L[20] = l))
        : (l = L[20]),
        L[21] !== $
          ? ((g = $
              ? (0, a.jsx)(d.A, { id: "settings.usage.billing.messages.sectionTitle", defaultMessage: "Messages" })
              : (0, a.jsx)(d.A, {
                  id: "settings.usage.billing.productActivity.title",
                  defaultMessage: "Product activity",
                })),
            (u = $
              ? (0, a.jsx)(d.A, {
                  id: "settings.usage.billing.messages.subtitle",
                  defaultMessage: "Track the number of messages sent over time",
                })
              : (0, a.jsx)(d.A, {
                  id: "settings.usage.billing.productActivity.subtitle",
                  defaultMessage: "See how your activity varies across products and models",
                })),
            (L[21] = $),
            (L[22] = u),
            (L[23] = g))
          : ((u = L[22]), (g = L[23])),
        L[24] !== $ || L[25] !== X
          ? ((m = $
              ? X.formatMessage({
                  id: "settings.usage.billing.messages.periodLabel",
                  defaultMessage: "Messages time range",
                })
              : X.formatMessage({
                  id: "settings.usage.billing.turns.periodLabel",
                  defaultMessage: "Turns and lines of code time range",
                })),
            (L[24] = $),
            (L[25] = X),
            (L[26] = m))
          : (m = L[26]),
        L[27] !== K ||
        L[28] !== z.accountId ||
        L[29] !== z.userId ||
        L[30] !== q ||
        L[31] !== eF ||
        L[32] !== e$?.total ||
        L[33] !== eW
          ? ((h = (e) => {
              ;(e !== q && (0, Y.$c)(K, "product_activity", e),
                em(null != eW && e$?.total === 0),
                eE(
                  (e$?.total ?? 0) > 0 || (eF?.total ?? 0) > 0
                    ? { accountId: z.accountId ?? null, data: { turns: eW, linesOfCode: eF }, userId: z.userId ?? null }
                    : null,
                ),
                eu(et),
                B(e))
            }),
            (L[27] = K),
            (L[28] = z.accountId),
            (L[29] = z.userId),
            (L[30] = q),
            (L[31] = eF),
            (L[32] = e$?.total),
            (L[33] = eW),
            (L[34] = h))
          : (h = L[34]),
        L[35] !== q || L[36] !== m || L[37] !== h
          ? ((x = (0, a.jsx)(G.tS, { ariaLabel: m, days: q, onChange: h })),
            (L[35] = q),
            (L[36] = m),
            (L[37] = h),
            (L[38] = x))
          : (x = L[38]),
        L[39] !== $ || L[40] !== X
          ? ((b = $
              ? X.formatMessage({
                  id: "settings.usage.billing.messages.breakdownLabel",
                  defaultMessage: "Group messages by model or surface",
                })
              : X.formatMessage({
                  id: "settings.usage.billing.turns.breakdownLabel",
                  defaultMessage: "Group turns by model or surface",
                })),
            (L[39] = $),
            (L[40] = X),
            (L[41] = b))
          : (b = L[41]),
        L[42] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = { id: "model", label: (0, a.jsx)(G.d1, { breakdown: "model" }) }), (L[42] = v))
          : (v = L[42]),
        L[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = [v, { id: "surface", label: (0, a.jsx)(G.d1, { breakdown: "surface" }) }]), (L[43] = k))
          : (k = L[43]),
        L[44] !== K || L[45] !== ee
          ? ((j = (e) => {
              ;(e !== ee && (0, Y.to)(K, "product_activity", e), el(ee), en(e))
            }),
            (L[44] = K),
            (L[45] = ee),
            (L[46] = j))
          : (j = L[46]),
        L[47] !== ee || L[48] !== b || L[49] !== j
          ? ((w = (0, a.jsx)(f.T, { ariaLabel: b, options: k, selectedId: ee, variant: "inset", onSelect: j })),
            (L[47] = ee),
            (L[48] = b),
            (L[49] = j),
            (L[50] = w))
          : (w = L[50]),
        L[51] !== x || L[52] !== w
          ? ((M = (0, a.jsxs)("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [x, w] })),
            (L[51] = x),
            (L[52] = w),
            (L[53] = M))
          : (M = L[53]),
        L[54] !== u || L[55] !== M || L[56] !== g
          ? ((_ = (0, a.jsx)(y.X.Header, {
              className: "max-sm:flex-col max-sm:items-stretch",
              actionsAlignment: "end",
              title: g,
              subtitle: u,
              actions: M,
            })),
            (L[54] = u),
            (L[55] = M),
            (L[56] = g),
            (L[57] = _))
          : (_ = L[57]),
        L[58] !== $ || L[59] !== eF?.total || L[60] !== eW || L[61] !== ep || L[62] !== eg || L[63] !== W
          ? ((A =
              null != eW || (ep && eg)
                ? (0, a.jsx)(ea, { consumerAnalytics: $, scope: W, hasNoLinesOfCode: eF?.total === 0 })
                : void 0),
            (L[58] = $),
            (L[59] = eF?.total),
            (L[60] = eW),
            (L[61] = ep),
            (L[62] = eg),
            (L[63] = W),
            (L[64] = A))
          : (A = L[64]))
      let eX = !O && ((null != ei && ei !== ee) || (null != ef && eR && null != eL.data.turns && eL.data.turns !== ef)),
        eq = ep || eD
      return (
        L[65] === Symbol.for("react.memo_cache_sentinel") ? ((C = () => el(null)), (L[65] = C)) : (C = L[65]),
        L[66] !== ex
          ? ((S = () => {
              ex()
            }),
            (L[66] = ex),
            (L[67] = S))
          : (S = L[67]),
        L[68] !== ey || L[69] !== eO || L[70] !== eg || L[71] !== O || L[72] !== eX || L[73] !== eq || L[74] !== S
          ? ((U = {
              animateDataChanges: eX,
              isError: ey,
              isLoading: eq,
              isUpdating: eO,
              preserveEmptyLayout: eg,
              reduceMotion: O,
              onAnimationEnd: C,
              onRetry: S,
            }),
            (L[68] = ey),
            (L[69] = eO),
            (L[70] = eg),
            (L[71] = O),
            (L[72] = eX),
            (L[73] = eq),
            (L[74] = S),
            (L[75] = U))
          : (U = L[75]),
        L[76] !== $
          ? ((I = $
              ? (0, a.jsx)(d.A, { id: "settings.usage.billing.messages.title", defaultMessage: "Messages" })
              : (0, a.jsx)(d.A, { id: "settings.usage.billing.turns.title", defaultMessage: "Turns" })),
            (L[76] = $),
            (L[77] = I))
          : (I = L[77]),
        L[78] !== ee ||
        L[79] !== $ ||
        L[80] !== e$ ||
        L[81] !== eK ||
        L[82] !== W ||
        L[83] !== A ||
        L[84] !== U ||
        L[85] !== I
          ? ((T = (0, a.jsx)(Q.t, {
              analyticsChart: "product_activity",
              consumerAnalytics: $,
              breakdown: ee,
              data: e$,
              emptyMessage: A,
              preservePopulatedCardLayout: eK,
              scope: W,
              status: U,
              title: I,
              unit: "turns",
            })),
            (L[78] = ee),
            (L[79] = $),
            (L[80] = e$),
            (L[81] = eK),
            (L[82] = W),
            (L[83] = A),
            (L[84] = U),
            (L[85] = I),
            (L[86] = T))
          : (T = L[86]),
        L[87] !== $ ||
        L[88] !== eF ||
        L[89] !== ej ||
        L[90] !== ek ||
        L[91] !== eH ||
        L[92] !== ev ||
        L[93] !== ez ||
        L[94] !== eL ||
        L[95] !== eR ||
        L[96] !== O ||
        L[97] !== ew ||
        L[98] !== W
          ? ((N =
              "business" === W && ((eF?.total ?? 0) > 0 || ez || ej)
                ? (0, a.jsx)(Q.t, {
                    analyticsChart: "product_activity",
                    consumerAnalytics: $,
                    data: eF,
                    emptyMessage: (0, a.jsx)(d.A, {
                      id: "settings.usage.billing.linesOfCode.empty",
                      defaultMessage: "No lines of code during this period",
                    }),
                    preservePopulatedCardLayout: ez,
                    scope: W,
                    status: {
                      animateDataChanges:
                        !O && null != ev && eR && null != eL.data.linesOfCode && eL.data.linesOfCode !== ev,
                      isError: ej,
                      isLoading: ek,
                      isUpdating: eH,
                      reduceMotion: O,
                      onRetry: () => {
                        ew()
                      },
                    },
                    title: (0, a.jsx)(d.A, {
                      id: "settings.usage.billing.linesOfCode.title",
                      defaultMessage: "Lines of code",
                    }),
                    unit: "lines",
                  })
                : null),
            (L[87] = $),
            (L[88] = eF),
            (L[89] = ej),
            (L[90] = ek),
            (L[91] = eH),
            (L[92] = ev),
            (L[93] = ez),
            (L[94] = eL),
            (L[95] = eR),
            (L[96] = O),
            (L[97] = ew),
            (L[98] = W),
            (L[99] = N))
          : (N = L[99]),
        L[100] !== T || L[101] !== N
          ? ((P = (0, a.jsxs)(y.X.Content, { className: "gap-3", children: [T, N] })),
            (L[100] = T),
            (L[101] = N),
            (L[102] = P))
          : (P = L[102]),
        L[103] !== _ || L[104] !== P || L[105] !== l
          ? ((D = (0, a.jsxs)(y.X, { children: [l, _, P] })), (L[103] = _), (L[104] = P), (L[105] = l), (L[106] = D))
          : (D = L[106]),
        D
      )
    }
    function et(e) {
      return { ...e, hasManualSelection: !0 }
    }
    function es(e) {
      return { ...e, hasResolved: !0 }
    }
    function ea(e) {
      let t,
        s = (0, n.c)(3),
        { consumerAnalytics: i, scope: l, hasNoLinesOfCode: o } = e
      if (void 0 !== i && i) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, {
                id: "settings.usage.billing.messages.empty",
                defaultMessage: "No messages during this period",
              })),
              (s[0] = e))
            : (e = s[0]),
          e
        )
      }
      if ("business" === l && o) {
        let e
        return (
          s[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, {
                id: "settings.usage.billing.productActivity.empty",
                defaultMessage: "No turns or lines of code during this period",
              })),
              (s[1] = e))
            : (e = s[1]),
          e
        )
      }
      return (
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(d.A, {
              id: "settings.usage.billing.turns.empty",
              defaultMessage: "No turns during this period",
            })),
            (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    var en = s("MFyU"),
      ei = s("RqCy"),
      el = s("xCr9"),
      eo = s.n(el),
      er = s("PGrW"),
      ed = s("fsM1"),
      eu = s("udvD"),
      ec = s("AJ5E"),
      eg = s("lF64"),
      em = s("U6nZ"),
      eh = s("iwfv"),
      ef = s("WtxH"),
      ep = s("V8uZ"),
      ey = s("o6lh"),
      ex = s("Rd02"),
      eb = s("RUEO"),
      ev = s("O5Ra")
    let ek = (0, _.YK)({
      desktop_app: { id: "settings.usage.surface.desktopApp", defaultMessage: "Desktop App" },
      work_desktop: { id: "settings.usage.surface.workDesktop", defaultMessage: "Desktop (Work)" },
      cli: { id: "settings.usage.surface.cli", defaultMessage: "CLI" },
      vscode: { id: "settings.usage.surface.vscode", defaultMessage: "Extension" },
      web: { id: "settings.usage.surface.web", defaultMessage: "Cloud" },
      work_web: { id: "settings.usage.surface.workWeb", defaultMessage: "Web" },
      mobile: { id: "settings.usage.surface.mobile", defaultMessage: "Mobile" },
      work_mobile: { id: "settings.usage.surface.workMobile", defaultMessage: "Mobile" },
      agent_identity: { id: "settings.usage.surface.agentIdentity", defaultMessage: "Access tokens" },
      github: { id: "settings.usage.surface.github", defaultMessage: "GitHub" },
      github_code_review: { id: "settings.usage.surface.githubCodeReview", defaultMessage: "GitHub code review" },
      codex_security_cloud: {
        id: "settings.usage.surface.daybreakDefenseFactory",
        defaultMessage: "Daybreak Defense Factory",
      },
      jetbrains: { id: "settings.usage.surface.jetbrains", defaultMessage: "JetBrains" },
      slack: { id: "settings.usage.surface.slack", defaultMessage: "Slack" },
      linear: { id: "settings.usage.surface.linear", defaultMessage: "Linear" },
      sdk: { id: "settings.usage.surface.sdk", defaultMessage: "SDK" },
      exec: { id: "settings.usage.surface.exec", defaultMessage: "Exec" },
      unknown: { id: "settings.usage.surface.unknown", defaultMessage: "Uncategorized" },
      other: { id: "settings.usage.surface.other", defaultMessage: "Other" },
    })
    var ej = s("qF12")
    let ew = [
      ...ey.Kj,
      "var(--color-chart-yellow)",
      "var(--color-chart-red)",
      "var(--color-chart-purple)",
      "var(--color-text-tertiary)",
    ]
    var eM = s("MIRZ"),
      e_ = s("O28E"),
      eA = s("pWo8"),
      eC = s("gLTP"),
      eS = s("RmvK"),
      eU = s("nucZ")
    let eI = {
      enter: (e) => ({ x: `${100 * e}%` }),
      visible: { x: "0%" },
      exit: (e) => ({ x: `${-(100 * e)}%`, transition: 0 === e ? { duration: 0 } : ep.jl }),
    }
    function eT(e) {
      let t,
        s,
        i = (0, n.c)(7),
        { children: l, rangeKey: o, direction: r, reduceMotion: d } = e,
        u = void 0 !== d && d
      return (
        i[0] !== l || i[1] !== r || i[2] !== o || i[3] !== u
          ? ((t = u
              ? l
              : (0, a.jsx)(eC.N, {
                  initial: !1,
                  custom: r,
                  children: (0, a.jsx)(eN, { direction: r, children: l }, o),
                })),
            (i[0] = l),
            (i[1] = r),
            (i[2] = o),
            (i[3] = u),
            (i[4] = t))
          : (t = i[4]),
        i[5] !== t
          ? ((s = (0, a.jsx)("div", { className: "grid h-full min-h-0 min-w-0 overflow-hidden", children: t })),
            (i[5] = t),
            (i[6] = s))
          : (s = i[6]),
        s
      )
    }
    function eN(e) {
      let t,
        s,
        i,
        r,
        d,
        u = (0, n.c)(13),
        { children: c, direction: g } = e,
        m = (0, eS.tF)(),
        [h, f] = (0, o.useState)(!1),
        p = (!m || h) && "pointer-events-none"
      u[0] !== p
        ? ((t = (0, l.A)("col-start-1 row-start-1 h-full min-h-0 min-w-0", p)), (u[0] = p), (u[1] = t))
        : (t = u[1])
      let y = !m || void 0,
        x = !m
      return (
        u[2] !== g ? ((s = 0 === g ? { duration: 0 } : ep.jl), (u[2] = g), (u[3] = s)) : (s = u[3]),
        u[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = () => f(!0)), (r = () => f(!1)), (u[4] = i), (u[5] = r))
          : ((i = u[4]), (r = u[5])),
        u[6] !== c || u[7] !== g || u[8] !== t || u[9] !== y || u[10] !== x || u[11] !== s
          ? ((d = (0, a.jsx)(eU.P.div, {
              className: t,
              "aria-hidden": y,
              inert: x,
              custom: g,
              variants: eI,
              initial: "enter",
              animate: "visible",
              exit: "exit",
              transition: s,
              onAnimationStart: i,
              onAnimationComplete: r,
              children: c,
            })),
            (u[6] = c),
            (u[7] = g),
            (u[8] = t),
            (u[9] = y),
            (u[10] = x),
            (u[11] = s),
            (u[12] = d))
          : (d = u[12]),
        d
      )
    }
    var eP = s("g2yw"),
      eD = s("BhIm")
    function eL(e) {
      let t,
        s,
        i,
        l,
        u,
        c,
        g,
        m,
        h,
        f,
        p,
        y,
        x,
        b,
        v = (0, n.c)(294),
        {
          actions: k,
          analyticsChart: j,
          ariaLabel: w,
          barSize: M,
          breakdown: _,
          data: A,
          dateRange: C,
          emptyMessage: S,
          estimatedSpendUsd: U,
          hideTotal: I,
          isPersonalUsage: T,
          preservePopulatedCardLayout: N,
          consumerAnalytics: P,
          selectedDayLegend: D,
          rangeDirection: L,
          scope: E,
          status: R,
          title: O,
          unit: H,
        } = e,
        W = void 0 !== T && T,
        F = void 0 !== N && N,
        $ = void 0 !== P && P,
        K = void 0 !== D && D,
        z = void 0 === H ? "credits" : H,
        X = (0, r.A)(),
        q = (0, er.L7)((0, ei.yv)(ef.C)),
        B = "usd" === z,
        G = null != A && "bucketTotals" in A ? A : void 0,
        V = G?.data[0]?.date
      v[0] !== G?.data || v[1] !== G?.data.at
        ? ((t = G?.data.at(-1)?.date), (v[0] = G?.data), (v[1] = G?.data.at), (v[2] = t))
        : (t = v[2])
      let Z = t,
        Q = `${V}:${Z}`,
        [Y, J] = (0, o.useState)(Q),
        [ee, et] = (0, o.useState)(null),
        [es, ea] = (0, o.useState)(null)
      v[3] !== ee || v[4] !== G?.data || v[5] !== G?.data.findIndex
        ? ((s =
            G?.data.findIndex((e) => {
              let { date: t } = e
              return t === ee
            }) ?? -1),
          (v[3] = ee),
          (v[4] = G?.data),
          (v[5] = G?.data.findIndex),
          (v[6] = s))
        : (s = v[6])
      let el = s
      v[7] !== es || v[8] !== el || v[9] !== G?.data || v[10] !== G?.data.findIndex
        ? ((i =
            el >= 0
              ? el
              : (G?.data.findIndex((e) => {
                  let { date: t } = e
                  return t === es
                }) ?? -1)),
          (v[7] = es),
          (v[8] = el),
          (v[9] = G?.data),
          (v[10] = G?.data.findIndex),
          (v[11] = i))
        : (i = v[11])
      let ep = i,
        eC = G?.data[ep],
        eS = eC?.date,
        eU = (0, o.useId)(),
        [eI, eN] = (0, o.useState)(null),
        [eL, eW] = (0, o.useState)(null),
        [eF, e$] = (0, o.useState)(void 0),
        [eK, ez] = (0, o.useState)(!1)
      Y !== Q && (J(Q), et(null), ea(null), ez(!1))
      let [eX, eq] = (0, o.useState)(null)
      v[12] !== A || v[13] !== eI || v[14] !== W || v[15] !== E || v[16] !== K
        ? ((l =
            K ||
            (W &&
              "workspace" !== E &&
              null != eI &&
              !A?.series.some((e) => {
                let { key: t } = e
                return t === eI
              }))
              ? null
              : eI),
          (v[12] = A),
          (v[13] = eI),
          (v[14] = W),
          (v[15] = E),
          (v[16] = K),
          (v[17] = l))
        : (l = v[17])
      let eB = l,
        [eG, eV] = (0, o.useState)(null),
        [eZ, eQ] = (0, o.useState)(null),
        eY = A?.total ?? 0,
        eJ = null != G || (W && (null == A || !("units" in A) || "credits" !== A.units)),
        e0 = B || null == U || eY <= 0 ? null : U / eY
      v[18] !== _ ||
      v[19] !== $ ||
      v[20] !== A ||
      v[21] !== X ||
      v[22] !== W ||
      v[23] !== E ||
      v[24] !== z ||
      v[25] !== q
        ? ((u = (function ({
            breakdown: e,
            data: t,
            intl: s,
            isPersonalUsage: a,
            unit: n,
            scope: i,
            consumerAnalytics: l,
            useProNaming: o,
          }) {
            let r = null != t && "bucketTotals" in t,
              d = r
                ? new Map(t.series.toSorted((e, t) => t.total - e.total).map(({ key: e }, t) => [e, ew[t % ew.length]]))
                : null,
              u = ["codex", "work", ...Object.keys(ek)],
              c = (
                r
                  ? t.series
                  : [...(t?.series ?? [])].sort((t, s) =>
                      "workspace" !== i && ("other" === t.key || "other" === s.key)
                        ? Number("other" === t.key) - Number("other" === s.key)
                        : "workspace" !== i && "product" === e
                          ? u.indexOf(t.key) - u.indexOf(s.key)
                          : s.total - t.total,
                    )
              )
                .map(({ key: t, label: a, total: n }, u) => {
                  if (r) return { key: t, name: a, total: n, color: d?.get(t) }
                  let c = l ? ey.Kj[u % ey.Kj.length] : void 0
                  return {
                    key: t,
                    name:
                      "workspace" !== i && Object.hasOwn(ek, t)
                        ? s.formatMessage(ek[t])
                        : (function (e, t, s, a, n, i) {
                            switch (s) {
                              case "product":
                                if ("workspace" !== n && ("codex" === e || "work" === e))
                                  return a.formatMessage(
                                    {
                                      id: "settings.usage.billing.history.productSeries",
                                      defaultMessage: "{product, select, codex {Codex} work {Work} other {Other}}",
                                    },
                                    { product: e },
                                  )
                                return t
                              case "model":
                                if ("workspace" === n) return t
                                return "other" === e ? a.formatMessage(ek.other) : (0, ev.K)(t)
                              case "reasoning":
                                return i && "ultra" === e
                                  ? a.formatMessage(
                                      {
                                        id: "settings.usage.billing.credits.history.reasoningSeries.pro",
                                        defaultMessage:
                                          "{effort, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Pro} unspecified {Unspecified} unknown {Unknown} other {Other}}",
                                      },
                                      { effort: e },
                                    )
                                  : a.formatMessage(
                                      {
                                        id: "settings.usage.billing.credits.history.reasoningSeries",
                                        defaultMessage:
                                          "{effort, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Ultra} unspecified {Unspecified} unknown {Unknown} other {Other}}",
                                      },
                                      { effort: e },
                                    )
                              case "speed":
                                return a.formatMessage(
                                  {
                                    id: "settings.usage.billing.credits.history.speedSeries",
                                    defaultMessage:
                                      "{speed, select, fast {Fast mode} ultrafast {Ultrafast} standard {Standard} unknown {Unknown} other {Other}}",
                                  },
                                  { speed: e },
                                )
                            }
                          })(t, a, e, s, i, o),
                    total: n,
                    color:
                      "workspace" !== i && "product" === e && ("codex" === t || "work" === t)
                        ? ey.Kj[+("work" === t)]
                        : c,
                  }
                })
                .filter(({ key: e, total: s }) =>
                  l || "usd" === n ? t?.data.some((t) => (t.values[e] ?? 0) !== 0) : s > 0,
                ),
              g = !a && c.length > 3 ? c.filter(({ key: e }) => "other" !== e).slice(0, 3) : c,
              m = c.filter(({ key: e }) => !g.some((t) => t.key === e))
            return {
              availableSeries: c,
              barSeries:
                0 === m.length
                  ? g
                  : [
                      ...g,
                      {
                        color: l ? (0, ej.AS)(g) : void 0,
                        key: ej.bG,
                        name: s.formatMessage({ id: "settings.usage.billing.history.other", defaultMessage: "Other" }),
                      },
                    ],
              otherSeries: m,
              otherSeriesKeys: m.map(({ key: e }) => e),
            }
          })({
            breakdown: _,
            data: A,
            intl: X,
            isPersonalUsage: W,
            unit: z,
            scope: E,
            consumerAnalytics: $,
            useProNaming: q,
          })),
          (v[18] = _),
          (v[19] = $),
          (v[20] = A),
          (v[21] = X),
          (v[22] = W),
          (v[23] = E),
          (v[24] = z),
          (v[25] = q),
          (v[26] = u))
        : (u = v[26])
      let { availableSeries: e1, barSeries: e2, otherSeries: e3, otherSeriesKeys: e5 } = u
      v[27] !== e2 || v[28] !== E || v[29] !== eG
        ? ((c =
            "workspace" === E ||
            null == eG ||
            e2.some((e) => {
              let { key: t } = e
              return !eG.has(t)
            })
              ? eG
              : null),
          (v[27] = e2),
          (v[28] = E),
          (v[29] = eG),
          (v[30] = c))
        : (c = v[30])
      let e4 = c
      v[31] !== e2 || v[32] !== $ || v[33] !== B || v[34] !== e4 || v[35] !== eG
        ? ((g = $ || B ? (0, ej.Ft)(eG, e2) : e4),
          (v[31] = e2),
          (v[32] = $),
          (v[33] = B),
          (v[34] = e4),
          (v[35] = eG),
          (v[36] = g))
        : (g = v[36])
      let e6 = g
      v[37] !== e2 || v[38] !== e6 || v[39] !== eL
        ? ((m = e2.some((e) => {
            let { key: t } = e
            return t === eL && !e6?.has(t)
          })
            ? eL
            : null),
          (v[37] = e2),
          (v[38] = e6),
          (v[39] = eL),
          (v[40] = m))
        : (m = v[40])
      let e7 = m,
        e8 = null != eZ && eZ.history === A && eZ.series === ($ || B ? eG : e6)
      v[41] !== e2 ||
      v[42] !== $ ||
      v[43] !== e6 ||
      v[44] !== e8 ||
      v[45] !== G ||
      v[46] !== eZ ||
      v[47] !== R.reduceMotion
        ? ((h =
            $ && null != G
              ? G.data.map(
                  (e, t) =>
                    eo()(e2, (s) => {
                      let { key: a } = s
                      return (
                        (!e6?.has(a) || (!R.reduceMotion && e8 && eZ.topSeriesKeys?.[t] === a)) &&
                        (e.values[a] ?? 0) > 0
                      )
                    })?.key,
                )
              : void 0),
          (v[41] = e2),
          (v[42] = $),
          (v[43] = e6),
          (v[44] = e8),
          (v[45] = G),
          (v[46] = eZ),
          (v[47] = R.reduceMotion),
          (v[48] = h))
        : (h = v[48])
      let e9 = h,
        te = A?.total
      if (null != A && e6?.size) {
        let e = 0,
          t = 0
        if (v[49] !== e1 || v[50] !== e2 || v[51] !== e6 || v[52] !== e || v[53] !== t) {
          for (let s of e1) {
            let a = e2.some((e) => {
              let { key: t } = e
              return t === s.key
            })
              ? s.key
              : ej.bG
            e6.has(a) ? (e += s.total) : (t += s.total)
          }
          ;((v[49] = e1), (v[50] = e2), (v[51] = e6), (v[52] = e), (v[53] = t), (v[54] = e), (v[55] = t))
        } else ((e = v[54]), (t = v[55]))
        te = B ? t : A.total - e
      }
      v[56] !== A?.data || v[57] !== A?.data.reduce || v[58] !== G
        ? ((f = A?.data.reduce(
            (e, t) => Math.max(e, null != G ? (G.bucketTotals[t.date] ?? 0) : Object.values(t.values).reduce(eH, 0)),
            0,
          )),
          (v[56] = A?.data),
          (v[57] = A?.data.reduce),
          (v[58] = G),
          (v[59] = f))
        : (f = v[59])
      let tt = f
      v[60] !== e2 || v[61] !== A || v[62] !== B || v[63] !== e3
        ? ((p = B
            ? A?.data.reduce(
                (e, t) => {
                  let s = 0,
                    a = 0
                  for (let e of e2) {
                    let n =
                      e.key === ej.bG ? e3.reduce((e, s) => e + (t.values[s.key] ?? 0), 0) : (t.values[e.key] ?? 0)
                    ;((s += Math.max(0, n)), (a += Math.min(0, n)))
                  }
                  return { minimum: Math.min(e.minimum, a), maximum: Math.max(e.maximum, s) }
                },
                { minimum: 0, maximum: 0 },
              )
            : void 0),
          (v[60] = e2),
          (v[61] = A),
          (v[62] = B),
          (v[63] = e3),
          (v[64] = p))
        : (p = v[64])
      let ts = p
      v[65] !== G
        ? ((y = G?.data.every((e) => {
            let { date: t } = e
            return null != G.bucketTotals[t]
          })
            ? G.data.reduce((e, t) => {
                let { date: s } = t
                return e + (G.bucketTotals[s] ?? 0)
              }, 0)
            : 0),
          (v[65] = G),
          (v[66] = y))
        : (y = v[66])
      let ta = y,
        tn = null == eS ? ta : G?.bucketTotals[eS],
        ti = C?.startDate ?? V,
        tl = C?.endDate ?? Z
      v[67] !== X || v[68] !== eS || v[69] !== tl || v[70] !== ti
        ? ((x =
            null != ti && null != tl
              ? X.formatDateTimeRange(new Date(`${eS ?? ti}T00:00:00Z`), new Date(`${eS ?? tl}T00:00:00Z`), {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  timeZone: "UTC",
                })
              : void 0),
          (v[67] = X),
          (v[68] = eS),
          (v[69] = tl),
          (v[70] = ti),
          (v[71] = x))
        : (x = v[71])
      let to = x
      if (
        v[72] !== k ||
        v[73] !== e7 ||
        v[74] !== eB ||
        v[75] !== j ||
        v[76] !== w ||
        v[77] !== e2 ||
        v[78] !== M ||
        v[79] !== eF ||
        v[80] !== $ ||
        v[81] !== A ||
        v[82] !== S ||
        v[83] !== U ||
        v[84] !== V ||
        v[85] !== e6 ||
        v[86] !== I ||
        v[87] !== X ||
        v[88] !== W ||
        v[89] !== eJ ||
        v[90] !== e8 ||
        v[91] !== eK ||
        v[92] !== B ||
        v[93] !== Z ||
        v[94] !== eS ||
        v[95] !== ep ||
        v[96] !== to ||
        v[97] !== eC ||
        v[98] !== tn ||
        v[99] !== tt ||
        v[100] !== e3 ||
        v[101] !== e5 ||
        v[102] !== ta ||
        v[103] !== el ||
        v[104] !== F ||
        v[105] !== L ||
        v[106] !== Q ||
        v[107] !== G ||
        v[108] !== eZ ||
        v[109] !== E ||
        v[110] !== K ||
        v[111] !== ts?.maximum ||
        v[112] !== ts?.minimum ||
        v[113] !== eX ||
        v[114] !== eU ||
        v[115] !== R ||
        v[116] !== eG ||
        v[117] !== O ||
        v[118] !== e9 ||
        v[119] !== eY ||
        v[120] !== z ||
        v[121] !== e0 ||
        v[122] !== te
      ) {
        let e,
          t,
          s,
          n,
          i,
          l,
          o,
          r,
          u,
          c,
          g,
          m,
          h,
          f,
          p,
          y,
          x,
          _,
          C,
          T,
          N,
          P,
          D,
          H,
          q,
          Y,
          J,
          ee,
          es,
          ei =
            K && null != G
              ? new Map(
                  e2.map((e) => {
                    let { key: t, total: s } = e
                    return [t, null != tn && tn > 0 ? (null == eC ? (s ?? 0) : (eC.values[t] ?? 0)) / tn : null]
                  }),
                )
              : void 0
        if (
          v[124] !== e2 ||
          v[125] !== V ||
          v[126] !== X ||
          v[127] !== Z ||
          v[128] !== ta ||
          v[129] !== G ||
          v[130] !== K
        ) {
          let t
          ;(v[132] !== V || v[133] !== X || v[134] !== Z || v[135] !== ta || v[136] !== G || v[137] !== K
            ? ((t = (e) =>
                K || null == G || ta <= 0 || null == V || null == Z
                  ? e
                  : {
                      ...e,
                      tooltip: (0, a.jsx)(d.A, {
                        id: "settings.usage.billing.chart.legend.totalUsagePeriodSummary",
                        defaultMessage: "{series} \xb7 {share} of total usage \xb7 {period} UTC",
                        values: {
                          series: e.name,
                          share: X.formatNumber((e.total ?? 0) / ta, { style: "percent", maximumFractionDigits: 1 }),
                          period: X.formatDateTimeRange(new Date(`${V}T00:00:00Z`), new Date(`${Z}T00:00:00Z`), {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            timeZone: "UTC",
                          }),
                        },
                      }),
                    }),
              (v[132] = V),
              (v[133] = X),
              (v[134] = Z),
              (v[135] = ta),
              (v[136] = G),
              (v[137] = K),
              (v[138] = t))
            : (t = v[138]),
            (e = e2.map(t)),
            (v[124] = e2),
            (v[125] = V),
            (v[126] = X),
            (v[127] = Z),
            (v[128] = ta),
            (v[129] = G),
            (v[130] = K),
            (v[131] = e))
        } else e = v[131]
        let eo = e,
          { onAnimationEnd: er } = R
        v[139] !== er || v[140] !== eZ
          ? ((t = () => {
              ;(er?.(), eQ((e) => (e === eZ ? null : e)))
            }),
            (v[139] = er),
            (v[140] = eZ),
            (v[141] = t))
          : (t = v[141])
        let ef = t
        v[142] !== A || v[143] !== er
          ? ((s = () => {
              ;(e$(A), eQ(null), er?.())
            }),
            (v[142] = A),
            (v[143] = er),
            (v[144] = s))
          : (s = v[144])
        let ev = s
        v[145] !== A || v[146] !== e9
          ? ((n = (e) => {
              ;(e$(A), eQ(null == A ? null : { history: A, series: e, topSeriesKeys: e9 }), eV(e))
            }),
            (v[145] = A),
            (v[146] = e9),
            (v[147] = n))
          : (n = v[147])
        let ek = n
        v[148] !== G
          ? ((i = (e, t, s) => {
              s.stopPropagation()
              let a = G?.data[t]?.date
              null != a && (et((e) => (e === a ? null : a)), ea(null), ez(!0))
            }),
            (v[148] = G),
            (v[149] = i))
          : (i = v[149])
        let ew = i
        v[150] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = () => {
              ;(et(null), ea(null), ez(!0))
            }),
            (v[150] = l))
          : (l = v[150])
        let eI = l
        if (
          v[151] !== e7 ||
          v[152] !== e2 ||
          v[153] !== eF ||
          v[154] !== $ ||
          v[155] !== A ||
          v[156] !== ef ||
          v[157] !== ev ||
          v[158] !== ew ||
          v[159] !== e6 ||
          v[160] !== W ||
          v[161] !== e8 ||
          v[162] !== eK ||
          v[163] !== e3 ||
          v[164] !== e5 ||
          v[165] !== el ||
          v[166] !== Q ||
          v[167] !== E ||
          v[168] !== K ||
          v[169] !== eU ||
          v[170] !== R.animateDataChanges ||
          v[171] !== R.reduceMotion ||
          v[172] !== e9
        ) {
          let e
          ;(v[174] !== e7 ||
          v[175] !== eF ||
          v[176] !== $ ||
          v[177] !== A ||
          v[178] !== ef ||
          v[179] !== ev ||
          v[180] !== ew ||
          v[181] !== e6 ||
          v[182] !== W ||
          v[183] !== e8 ||
          v[184] !== eK ||
          v[185] !== e3 ||
          v[186] !== e5 ||
          v[187] !== el ||
          v[188] !== Q ||
          v[189] !== E ||
          v[190] !== K ||
          v[191] !== eU ||
          v[192] !== R.animateDataChanges ||
          v[193] !== R.reduceMotion ||
          v[194] !== e9
            ? ((e = (e, t) =>
                $
                  ? (0, a.jsx)(
                      eb.h,
                      {
                        seriesKey: e.key,
                        name: e.key,
                        color: e.color,
                        dimmed: null != e7 && e7 !== e.key,
                        highlightHoveredDay: K && !eK,
                        pinnedDayIndex: el >= 0 ? el : void 0,
                        hidden: !!e6?.has(e.key),
                        otherSeriesKeys: e.key === ej.bG ? e5 : void 0,
                        stackId: "usage",
                        stackClipId: null == e9 ? void 0 : `${eU}-${Q}`,
                        topSeriesKeys: e9,
                        stackRadius: ej.Ib,
                        grow: !!R.animateDataChanges && (!K || eF !== A) && !e8 && !R.reduceMotion,
                        restack: e8 && !R.reduceMotion,
                        onAnimationEnd: ef,
                        onClick: K ? ew : void 0,
                        onGrowEnd: ev,
                        onHoverChange: K ? void 0 : eN,
                      },
                      e.key,
                    )
                  : (0, a.jsx)(
                      ed.yP,
                      {
                        animationDuration: 150,
                        animationEasing: "ease-out",
                        dataKey: (t) =>
                          e6?.has(e.key)
                            ? null
                            : e.key === ej.bG
                              ? e3.reduce((e, s) => e + (t.values[s.key] ?? 0), 0)
                              : (t.values[e.key] ?? 0),
                        fill: e.color ?? ey.Kj[t % ey.Kj.length],
                        isAnimationActive: !R.reduceMotion && (("workspace" !== E && !!R.animateDataChanges) || e8),
                        name: e.key,
                        onAnimationEnd: ef,
                        onMouseEnter: () => {
                          eN(e.key)
                        },
                        onMouseLeave: () => {
                          eN(null)
                        },
                        radius: 0,
                        stackId: "usage",
                      },
                      W ? t : e.key,
                    )),
              (v[174] = e7),
              (v[175] = eF),
              (v[176] = $),
              (v[177] = A),
              (v[178] = ef),
              (v[179] = ev),
              (v[180] = ew),
              (v[181] = e6),
              (v[182] = W),
              (v[183] = e8),
              (v[184] = eK),
              (v[185] = e3),
              (v[186] = e5),
              (v[187] = el),
              (v[188] = Q),
              (v[189] = E),
              (v[190] = K),
              (v[191] = eU),
              (v[192] = R.animateDataChanges),
              (v[193] = R.reduceMotion),
              (v[194] = e9),
              (v[195] = e))
            : (e = v[195]),
            (o = e2.map(e)),
            (v[151] = e7),
            (v[152] = e2),
            (v[153] = eF),
            (v[154] = $),
            (v[155] = A),
            (v[156] = ef),
            (v[157] = ev),
            (v[158] = ew),
            (v[159] = e6),
            (v[160] = W),
            (v[161] = e8),
            (v[162] = eK),
            (v[163] = e3),
            (v[164] = e5),
            (v[165] = el),
            (v[166] = Q),
            (v[167] = E),
            (v[168] = K),
            (v[169] = eU),
            (v[170] = R.animateDataChanges),
            (v[171] = R.reduceMotion),
            (v[172] = e9),
            (v[173] = o))
        } else o = v[173]
        let eL = o
        v[196] !== $ || v[197] !== X || v[198] !== W || v[199] !== E || v[200] !== z
          ? ((r = (function (e, t, s, n, i) {
              if ("usd" === i)
                return {
                  title: (0, a.jsx)(d.A, { id: "settings.usage.billing.spend.title", defaultMessage: "Spend" }),
                  ariaLabel: e.formatMessage({
                    id: "settings.usage.billing.spend.chartLabel",
                    defaultMessage: "Spend in USD",
                  }),
                  emptyMessage: (0, a.jsx)(d.A, {
                    id: "settings.usage.billing.spend.empty",
                    defaultMessage: "No spend recorded during this period",
                  }),
                }
              let l = t
                ? (0, a.jsx)(d.A, { id: "settings.usage.billing.chart.empty", defaultMessage: "No usage recorded yet" })
                : (0, a.jsx)(d.A, {
                    id: "settings.usage.billing.credits.empty",
                    defaultMessage: "No plan usage or credits consumed during this period",
                  })
              return t
                ? {
                    emptyMessage: l,
                    title: (0, a.jsx)(d.A, {
                      id: "settings.usage.billing.personalUsage.title",
                      defaultMessage: "Plan usage",
                    }),
                    ariaLabel: e.formatMessage({
                      id: "settings.usage.billing.personalUsage.chartLabel",
                      defaultMessage: "Plan usage",
                    }),
                  }
                : "workspace" === s || n
                  ? {
                      emptyMessage: l,
                      title: (0, a.jsx)(d.A, {
                        id: "settings.usage.billing.credits.title",
                        defaultMessage: "Credits used",
                      }),
                      ariaLabel: e.formatMessage({
                        id: "settings.usage.billing.credits.chartLabel",
                        defaultMessage: "Credits used",
                      }),
                    }
                  : {
                      emptyMessage: l,
                      title: (0, a.jsx)(d.A, {
                        id: "settings.usage.billing.credits.personalTitle",
                        defaultMessage: "Credits spent",
                      }),
                      ariaLabel: e.formatMessage({
                        id: "settings.usage.billing.credits.personalChartLabel",
                        defaultMessage: "Credits spent",
                      }),
                    }
            })(X, W, E, $, z)),
            (v[196] = $),
            (v[197] = X),
            (v[198] = W),
            (v[199] = E),
            (v[200] = z),
            (v[201] = r))
          : (r = v[201])
        let eH = r,
          e1 = void 0 === O ? eH.title : O
        if (K && null != to) {
          let e
          ;(v[202] !== X || v[203] !== eS || v[204] !== to
            ? ((e = null == eS ? to : (0, a.jsx)("time", { dateTime: eS, children: (0, eM.e)(eS, X) })),
              (v[202] = X),
              (v[203] = eS),
              (v[204] = to),
              (v[205] = e))
            : (e = v[205]),
            (e1 = e))
        }
        let e4 = U
        ;(B ? (e4 = void 0) : e6?.size && null != e0 && null != te && (e4 = te * e0),
          v[206] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = () => {
                ;(eq(null), eN(null), ea(null))
              }),
              (v[206] = u))
            : (u = v[206]))
        let ti = !K
        v[207] !== K ? ((c = K ? [] : void 0), (v[207] = K), (v[208] = c)) : (c = v[208])
        let tl = K ? void 0 : (w ?? eH.ariaLabel),
          tr = A?.data,
          td = null == G ? 4 : 20
        v[209] !== td ? ((g = { top: td, right: 0, left: 0, bottom: 0 }), (v[209] = td), (v[210] = g)) : (g = v[210])
        let tu = "workspace" !== E && A?.data.length === 1 ? 44 : void 0,
          tc = B ? "sign" : void 0,
          tg = K ? eI : void 0,
          tm = "workspace" === E ? void 0 : eO
        ;(v[211] !== $ ? ((m = $ ? () => eq(null) : void 0), (v[211] = $), (v[212] = m)) : (m = v[212]),
          v[213] !== $ || v[214] !== K
            ? ((h = $
                ? (e, t) => {
                    let { activeLabel: s, isTooltipActive: a } = e
                    K ? ea(a && "string" == typeof s ? s : null) : eq((0, eA.nV)(t, !1, !0))
                  }
                : void 0),
              (v[213] = $),
              (v[214] = K),
              (v[215] = h))
            : (h = v[215]),
          v[216] === Symbol.for("react.memo_cache_sentinel")
            ? ((f = (0, a.jsx)(eu.d, { stroke: "var(--color-border-subtle)", vertical: !1 })), (v[216] = f))
            : (f = v[216]))
        let th = null != G,
          tf = ts?.maximum ?? tt,
          tp = ts?.minimum,
          ty = eJ ? "percent" : z
        ;(v[217] !== th || v[218] !== tf || v[219] !== tp || v[220] !== ty
          ? ((p = (0, a.jsx)(ex.Qr, {
              hideValues: th,
              maximumValue: tf,
              minimumValue: tp,
              showPercentageUnit: !1,
              unit: ty,
            })),
            (v[217] = th),
            (v[218] = tf),
            (v[219] = tp),
            (v[220] = ty),
            (v[221] = p))
          : (p = v[221]),
          v[222] !== G
            ? ((y = null == G ? void 0 : { left: 20, right: 20 }), (v[222] = G), (v[223] = y))
            : (y = v[223]))
        let tx = null == G ? ex.ps : eR
        v[224] !== X ? ((x = (e) => (0, eM.e)(e, X)), (v[224] = X), (v[225] = x)) : (x = v[225])
        let tb = A?.data
        ;(v[226] !== tb ? ((_ = (0, eM.j)(tb)), (v[226] = tb), (v[227] = _)) : (_ = v[227]),
          v[228] !== y || v[229] !== tx || v[230] !== x || v[231] !== _
            ? ((C = (0, a.jsx)(ec.W, {
                axisLine: !1,
                dataKey: "date",
                height: 22,
                interval: 0,
                minTickGap: 32,
                padding: y,
                tick: tx,
                tickFormatter: x,
                tickLine: !1,
                ticks: _,
              })),
              (v[228] = y),
              (v[229] = tx),
              (v[230] = x),
              (v[231] = _),
              (v[232] = C))
            : (C = v[232]))
        let tv = !eK && void 0
        ;(v[233] !== eB ||
        v[234] !== $ ||
        v[235] !== e6 ||
        v[236] !== eJ ||
        v[237] !== G ||
        v[238] !== E ||
        v[239] !== K ||
        v[240] !== eo ||
        v[241] !== z ||
        v[242] !== e0
          ? ((T = K
              ? eE
              : (0, a.jsx)(eP.L, {
                  consumerAnalytics: $,
                  activeSeriesKey: eB,
                  hiddenSeriesKeys: e6,
                  isRelativeUsage: eJ,
                  report: G,
                  scope: E,
                  series: eo,
                  unit: eJ ? "percent" : z,
                  usdPerCredit: e0,
                })),
            (v[233] = eB),
            (v[234] = $),
            (v[235] = e6),
            (v[236] = eJ),
            (v[237] = G),
            (v[238] = E),
            (v[239] = K),
            (v[240] = eo),
            (v[241] = z),
            (v[242] = e0),
            (v[243] = T))
          : (T = v[243]),
          v[244] !== K ? ((N = !K && (0, a.jsx)(ex.kr, {})), (v[244] = K), (v[245] = N)) : (N = v[245]),
          v[246] !== eX ? ((P = null != eX ? (0, eA.YZ)(eX) : void 0), (v[246] = eX), (v[247] = P)) : (P = v[247]),
          v[248] !== tv || v[249] !== T || v[250] !== N || v[251] !== P
            ? ((D = (0, a.jsx)(eg.m, { active: tv, isAnimationActive: !1, content: T, cursor: N, position: P })),
              (v[248] = tv),
              (v[249] = T),
              (v[250] = N),
              (v[251] = P),
              (v[252] = D))
            : (D = v[252]),
          v[253] !== eL || v[254] !== e9
            ? ((H = null == e9 ? (0, a.jsx)(em.A_, { radius: ej.Ib, children: eL }) : eL),
              (v[253] = eL),
              (v[254] = e9),
              (v[255] = H))
            : (H = v[255]),
          v[256] !== M ||
          v[257] !== ti ||
          v[258] !== c ||
          v[259] !== tl ||
          v[260] !== tr ||
          v[261] !== g ||
          v[262] !== tu ||
          v[263] !== tc ||
          v[264] !== tg ||
          v[265] !== tm ||
          v[266] !== m ||
          v[267] !== h ||
          v[268] !== p ||
          v[269] !== C ||
          v[270] !== D ||
          v[271] !== H
            ? ((q = (0, a.jsxs)(eh.E, {
                accessibilityLayer: ti,
                throttledEvents: c,
                "aria-label": tl,
                barSize: M,
                data: tr,
                margin: g,
                maxBarSize: tu,
                stackOffset: tc,
                onClick: tg,
                onMouseDown: tm,
                onMouseLeave: m,
                onMouseMove: h,
                children: [f, p, C, D, H],
              })),
              (v[256] = M),
              (v[257] = ti),
              (v[258] = c),
              (v[259] = tl),
              (v[260] = tr),
              (v[261] = g),
              (v[262] = tu),
              (v[263] = tc),
              (v[264] = tg),
              (v[265] = tm),
              (v[266] = m),
              (v[267] = h),
              (v[268] = p),
              (v[269] = C),
              (v[270] = D),
              (v[271] = H),
              (v[272] = q))
            : (q = v[272]),
          v[273] !== $ || v[274] !== eK || v[275] !== E || v[276] !== q
            ? ((Y = (0, a.jsx)(e_.H, {
                consumerAnalytics: $,
                isTooltipDismissed: eK,
                onResetHover: u,
                onTooltipDismissedChange: ez,
                scope: E,
                children: q,
              })),
              (v[273] = $),
              (v[274] = eK),
              (v[275] = E),
              (v[276] = q),
              (v[277] = Y))
            : (Y = v[277]))
        let tk = Y
        ;(v[278] !== I || v[279] !== X || v[280] !== B || v[281] !== te
          ? ((J = B && !I && null != te ? (0, eD.W)(te, X, !0) : void 0),
            (v[278] = I),
            (v[279] = X),
            (v[280] = B),
            (v[281] = te),
            (v[282] = J))
          : (J = v[282]),
          v[283] !== $ || v[284] !== ek || v[285] !== eo || v[286] !== eG
            ? ((ee = $
                ? (e) => {
                    ek(null == e ? new Set() : (0, ej.vD)(e, eo, eG))
                  }
                : void 0),
              (v[283] = $),
              (v[284] = ek),
              (v[285] = eo),
              (v[286] = eG),
              (v[287] = ee))
            : (ee = v[287]),
          v[288] !== $ || v[289] !== ek || v[290] !== e6 || v[291] !== eo || v[292] !== eG
            ? ((es = (e) => {
                let t = (0, ej.OP)(e6, e, eo, $ ? eG : e6)
                t.has(e) !== !!e6?.has(e) && ek(t)
              }),
              (v[288] = $),
              (v[289] = ek),
              (v[290] = e6),
              (v[291] = eo),
              (v[292] = eG),
              (v[293] = es))
            : (es = v[293]),
          (b = (0, a.jsx)(en.G, {
            analyticsChart: j,
            consumerAnalytics: $,
            actions: k,
            dailyLegend: K ? { shares: ei } : void 0,
            fillChartHeight: K || null != G,
            activeSeriesKey: eB,
            onHoverSeriesChange: K ? eW : void 0,
            emptyMessage: S ?? eH.emptyMessage,
            estimatedSpendUsd: e4,
            hasData: $ || B ? 0 !== eY || eo.length > 0 : eY > 0,
            hiddenSeriesKeys: e6,
            hideTotal: eJ || I,
            preservePopulatedCardLayout: F,
            scope: E,
            series: eo,
            status: R,
            title: e1,
            total: te,
            totalLabel: J,
            onChangeSeriesIsolation: ee,
            onToggleSeries: es,
            children:
              K && null != G
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)("div", {
                        className: "h-full",
                        role: "slider",
                        tabIndex: 0,
                        "aria-label": w ?? eH.ariaLabel,
                        "aria-valuemin": 0,
                        "aria-valuemax": G.data.length,
                        "aria-valuenow": ep + 1,
                        "aria-valuetext": to,
                        onKeyDown: (e) => {
                          let t = ep
                          switch (e.key) {
                            case "ArrowLeft":
                            case "ArrowDown":
                              t -= 1
                              break
                            case "ArrowRight":
                            case "ArrowUp":
                              t += 1
                              break
                            case "Home":
                              t = -1
                              break
                            case "End":
                              t = G.data.length - 1
                              break
                            case "Escape":
                              ;(e.preventDefault(), e.stopPropagation(), eI())
                              return
                            default:
                              return
                          }
                          e.preventDefault()
                          let s = G.data[Math.max(-1, Math.min(t, G.data.length - 1))]?.date ?? null
                          ;(et(s), ea(null), ez(null == s))
                        },
                        children:
                          null == L
                            ? tk
                            : (0, a.jsx)(eT, { rangeKey: Q, direction: L, reduceMotion: R.reduceMotion, children: tk }),
                      }),
                      (0, a.jsxs)("div", {
                        className: "sr-only",
                        role: "status",
                        "aria-live": "polite",
                        children: [
                          to,
                          eo.map((e) => {
                            let { key: t, name: s } = e,
                              n = ei?.get(t)
                            return e6?.has(t)
                              ? null
                              : (0, a.jsx)(
                                  "div",
                                  {
                                    children:
                                      null != n && n > 0 && n < 0.001
                                        ? (0, a.jsx)(d.A, {
                                            id: "settings.usage.billing.chart.smallShareAnnouncement",
                                            defaultMessage: "{series}: less than {threshold}",
                                            values: {
                                              series: s,
                                              threshold: X.formatNumber(0.001, {
                                                style: "percent",
                                                maximumFractionDigits: 1,
                                              }),
                                            },
                                          })
                                        : (0, a.jsx)(d.A, {
                                            id: "settings.usage.billing.chart.shareAnnouncement",
                                            defaultMessage: "{series}: {share}",
                                            values: {
                                              series: s,
                                              share:
                                                null == n
                                                  ? "-"
                                                  : X.formatNumber(n, { style: "percent", maximumFractionDigits: 1 }),
                                            },
                                          }),
                                  },
                                  t,
                                )
                          }),
                        ],
                      }),
                    ],
                  })
                : tk,
          })),
          (v[72] = k),
          (v[73] = e7),
          (v[74] = eB),
          (v[75] = j),
          (v[76] = w),
          (v[77] = e2),
          (v[78] = M),
          (v[79] = eF),
          (v[80] = $),
          (v[81] = A),
          (v[82] = S),
          (v[83] = U),
          (v[84] = V),
          (v[85] = e6),
          (v[86] = I),
          (v[87] = X),
          (v[88] = W),
          (v[89] = eJ),
          (v[90] = e8),
          (v[91] = eK),
          (v[92] = B),
          (v[93] = Z),
          (v[94] = eS),
          (v[95] = ep),
          (v[96] = to),
          (v[97] = eC),
          (v[98] = tn),
          (v[99] = tt),
          (v[100] = e3),
          (v[101] = e5),
          (v[102] = ta),
          (v[103] = el),
          (v[104] = F),
          (v[105] = L),
          (v[106] = Q),
          (v[107] = G),
          (v[108] = eZ),
          (v[109] = E),
          (v[110] = K),
          (v[111] = ts?.maximum),
          (v[112] = ts?.minimum),
          (v[113] = eX),
          (v[114] = eU),
          (v[115] = R),
          (v[116] = eG),
          (v[117] = O),
          (v[118] = e9),
          (v[119] = eY),
          (v[120] = z),
          (v[121] = e0),
          (v[122] = te),
          (v[123] = b))
      } else b = v[123]
      return b
    }
    function eE() {
      return null
    }
    function eR(e) {
      return (0, a.jsx)(ex.ps, { ...e, centerLabels: !0 })
    }
    function eO(e, t) {
      t.preventDefault()
    }
    function eH(e, t) {
      return e + t
    }
    var eW = s("yDjk"),
      eF = s("ZDzh")
    function e$(e) {
      let t,
        s,
        i,
        u,
        c,
        g,
        m,
        h,
        f,
        p,
        y,
        x,
        b,
        v,
        k,
        j,
        w,
        M,
        _,
        A,
        C,
        S,
        U,
        I,
        T,
        N,
        P,
        D,
        L,
        E,
        R,
        O,
        H,
        W,
        F,
        $,
        K,
        z,
        X,
        q,
        B,
        G,
        V,
        Z,
        Q,
        Y,
        J,
        ee,
        et,
        es,
        ea = (0, n.c)(144),
        { data: ei, preservePopulatedCardLayout: el, selectedModel: eo, scope: er, status: ed } = e,
        em = void 0 !== el && el,
        eh = (0, r.A)(),
        [ef, ep] = (0, o.useState)(null),
        [eb, ew] = (0, o.useState)(!1),
        [eC, eS] = (0, o.useState)(null),
        [eU, eI] = (0, o.useState)(null)
      if (
        ea[0] !== ef ||
        ea[1] !== ei ||
        ea[2] !== eh ||
        ea[3] !== eb ||
        ea[4] !== em ||
        ea[5] !== er ||
        ea[6] !== eo ||
        ea[7] !== ed ||
        ea[8] !== eU
      ) {
        let e, n
        ;((h =
          "business" === er
            ? (ei?.models ?? [])
                .filter((e) => {
                  let { key: t, total: s } = e
                  return s > 0 && (null == eo || t === eo)
                })
                .map((e) => {
                  let { key: t } = e
                  return { key: t, name: "other" === t ? eh.formatMessage(ek.other) : (0, ev.K)(t) }
                })
            : [
                {
                  key: "outputTokens",
                  name: eh.formatMessage({ id: "settings.usage.billing.tokens.output", defaultMessage: "Output" }),
                },
                {
                  key: "uncachedInputTokens",
                  name: eh.formatMessage({
                    id: "settings.usage.billing.tokens.uncachedInput",
                    defaultMessage: "Uncached input",
                  }),
                },
                {
                  key: "cachedInputTokens",
                  name: eh.formatMessage({
                    id: "settings.usage.billing.tokens.cachedInput",
                    defaultMessage: "Cached input",
                  }),
                },
              ]),
          (g =
            null == eU ||
            h.some((e) => {
              let { key: t } = e
              return !eU.has(t)
            })
              ? eU
              : null),
          (c = ei?.data.map((e) => {
            if ("business" === er || null == eo) return e
            let t = e.tokensByModel[eo]
            return {
              ...e,
              uncachedInputTokens: t?.uncachedInputTokens ?? 0,
              cachedInputTokens: t?.cachedInputTokens ?? 0,
              outputTokens: t?.outputTokens ?? 0,
            }
          })),
          ea[49] !== ei || ea[50] !== eo
            ? ((e =
                null == eo
                  ? ei?.total
                  : ei?.models.find((e) => {
                      let { key: t } = e
                      return t === eo
                    })?.total),
              (ea[49] = ei),
              (ea[50] = eo),
              (ea[51] = e))
            : (e = ea[51]))
        let l = e
        ;(ea[52] !== g
          ? ((n = (e) => {
              let { key: t } = e
              return !g?.has(t)
            }),
            (ea[52] = g),
            (ea[53] = n))
          : (n = ea[53]),
          (m = h.map(ez).filter(n)))
        let o =
          null != l && g?.size
            ? l -
              (c?.reduce(
                (e, t) =>
                  e +
                  h.reduce(
                    (e, s) =>
                      g.has(s.key)
                        ? e +
                          ("outputTokens" === s.key || "uncachedInputTokens" === s.key || "cachedInputTokens" === s.key
                            ? t[s.key]
                            : (t.tokensByModel[s.key]?.totalTokens ?? 0))
                        : e,
                    0,
                  ),
                0,
              ) ?? 0)
            : l
        ;((u = en.G),
          (U = ef),
          ea[54] === Symbol.for("react.memo_cache_sentinel")
            ? ((I = (0, a.jsx)(d.A, {
                id: "settings.usage.billing.tokens.empty",
                defaultMessage: "No tokens used during this period",
              })),
              (ea[54] = I))
            : (I = ea[54]),
          (T = (l ?? 0) > 0),
          (N = em),
          (P = (e) => {
            eI((0, ej.OP)(g, e, h, g))
          }),
          (D = er),
          (L = g),
          (R = h),
          (O = ed),
          ea[55] !== er
            ? ((H =
                "workspace" === er
                  ? (0, a.jsx)(d.A, { id: "settings.usage.billing.tokens.title", defaultMessage: "Tokens used" })
                  : (0, a.jsx)(d.A, {
                      id: "settings.usage.billing.tokens.personalTitle",
                      defaultMessage: "Total tokens",
                    })),
              (ea[55] = er),
              (ea[56] = H))
            : (H = ea[56]),
          (W = o),
          (i = e_.H),
          (M = eb),
          ea[57] === Symbol.for("react.memo_cache_sentinel")
            ? ((A = () => {
                ;(eS(null), ep(null))
              }),
              (ea[57] = A))
            : (A = ea[57]),
          (C = ew),
          (S = er),
          (s = eW.Q),
          ea[58] !== eh || ea[59] !== er
            ? ((p =
                "workspace" === er
                  ? eh.formatMessage({ id: "settings.usage.billing.tokens.chartLabel", defaultMessage: "Tokens used" })
                  : eh.formatMessage({
                      id: "settings.usage.billing.tokens.personalChartLabel",
                      defaultMessage: "Total tokens",
                    })),
              (ea[58] = eh),
              (ea[59] = er),
              (ea[60] = p))
            : (p = ea[60]),
          (y = c),
          ea[61] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = { top: 4, right: 0, left: 0, bottom: 0 }), (ea[61] = x))
            : (x = ea[61]),
          (b = "workspace" === er ? void 0 : eK),
          ea[62] !== er
            ? ((v = () => {
                ;(eS(null), "workspace" !== er && ep(null))
              }),
              (k = (e, t) => {
                eS((0, eA.nV)(t, "workspace" === er))
              }),
              (ea[62] = er),
              (ea[63] = v),
              (ea[64] = k))
            : ((v = ea[63]), (k = ea[64])),
          ea[65] === Symbol.for("react.memo_cache_sentinel")
            ? ((j = (0, a.jsx)(eu.d, { stroke: "var(--color-border-subtle)", vertical: !1 })),
              (w = (0, a.jsx)(ex.Qr, { unit: "tokens" })),
              (ea[65] = j),
              (ea[66] = w))
            : ((j = ea[65]), (w = ea[66])),
          (t = ec.W),
          (_ = !1),
          (E = "date"),
          (F = 22),
          ($ = 0),
          (K = 32),
          (z = ex.ps),
          ea[67] !== eh ? ((X = (e) => (0, eM.e)(e, eh)), (ea[67] = eh), (ea[68] = X)) : (X = ea[68]),
          (q = !1),
          (f = (0, eM.j)(c)),
          (ea[0] = ef),
          (ea[1] = ei),
          (ea[2] = eh),
          (ea[3] = eb),
          (ea[4] = em),
          (ea[5] = er),
          (ea[6] = eo),
          (ea[7] = ed),
          (ea[8] = eU),
          (ea[9] = t),
          (ea[10] = s),
          (ea[11] = i),
          (ea[12] = u),
          (ea[13] = c),
          (ea[14] = g),
          (ea[15] = m),
          (ea[16] = h),
          (ea[17] = f),
          (ea[18] = p),
          (ea[19] = y),
          (ea[20] = x),
          (ea[21] = b),
          (ea[22] = v),
          (ea[23] = k),
          (ea[24] = j),
          (ea[25] = w),
          (ea[26] = M),
          (ea[27] = _),
          (ea[28] = A),
          (ea[29] = C),
          (ea[30] = S),
          (ea[31] = U),
          (ea[32] = I),
          (ea[33] = T),
          (ea[34] = N),
          (ea[35] = P),
          (ea[36] = D),
          (ea[37] = L),
          (ea[38] = E),
          (ea[39] = R),
          (ea[40] = O),
          (ea[41] = H),
          (ea[42] = W),
          (ea[43] = F),
          (ea[44] = $),
          (ea[45] = K),
          (ea[46] = z),
          (ea[47] = X),
          (ea[48] = q))
      } else
        ((t = ea[9]),
          (s = ea[10]),
          (i = ea[11]),
          (u = ea[12]),
          (c = ea[13]),
          (g = ea[14]),
          (m = ea[15]),
          (h = ea[16]),
          (f = ea[17]),
          (p = ea[18]),
          (y = ea[19]),
          (x = ea[20]),
          (b = ea[21]),
          (v = ea[22]),
          (k = ea[23]),
          (j = ea[24]),
          (w = ea[25]),
          (M = ea[26]),
          (_ = ea[27]),
          (A = ea[28]),
          (C = ea[29]),
          (S = ea[30]),
          (U = ea[31]),
          (I = ea[32]),
          (T = ea[33]),
          (N = ea[34]),
          (P = ea[35]),
          (D = ea[36]),
          (L = ea[37]),
          (E = ea[38]),
          (R = ea[39]),
          (O = ea[40]),
          (H = ea[41]),
          (W = ea[42]),
          (F = ea[43]),
          ($ = ea[44]),
          (K = ea[45]),
          (z = ea[46]),
          (X = ea[47]),
          (q = ea[48]))
      ea[69] !== t ||
      ea[70] !== f ||
      ea[71] !== _ ||
      ea[72] !== E ||
      ea[73] !== F ||
      ea[74] !== $ ||
      ea[75] !== K ||
      ea[76] !== z ||
      ea[77] !== X ||
      ea[78] !== q
        ? ((B = (0, a.jsx)(t, {
            axisLine: _,
            dataKey: E,
            height: F,
            interval: $,
            minTickGap: K,
            tick: z,
            tickFormatter: X,
            tickLine: q,
            ticks: f,
          })),
          (ea[69] = t),
          (ea[70] = f),
          (ea[71] = _),
          (ea[72] = E),
          (ea[73] = F),
          (ea[74] = $),
          (ea[75] = K),
          (ea[76] = z),
          (ea[77] = X),
          (ea[78] = q),
          (ea[79] = B))
        : (B = ea[79])
      let eT = !eb && void 0
      if (
        (ea[80] !== ef || ea[81] !== g || ea[82] !== er || ea[83] !== h
          ? ((G = (0, a.jsx)(eP.L, { activeSeriesKey: ef, hiddenSeriesKeys: g, scope: er, series: h, unit: "tokens" })),
            (ea[80] = ef),
            (ea[81] = g),
            (ea[82] = er),
            (ea[83] = h),
            (ea[84] = G))
          : (G = ea[84]),
        ea[85] !== eC ? ((V = null == eC && (0, a.jsx)(ex.kr, {})), (ea[85] = eC), (ea[86] = V)) : (V = ea[86]),
        ea[87] !== eC ? ((Z = null != eC ? (0, eA.YZ)(eC) : void 0), (ea[87] = eC), (ea[88] = Z)) : (Z = ea[88]),
        ea[89] !== eT || ea[90] !== G || ea[91] !== V || ea[92] !== Z
          ? ((Q = (0, a.jsx)(eg.m, { active: eT, isAnimationActive: !1, content: G, cursor: V, position: Z })),
            (ea[89] = eT),
            (ea[90] = G),
            (ea[91] = V),
            (ea[92] = Z),
            (ea[93] = Q))
          : (Q = ea[93]),
        ea[94] !== g || ea[95] !== er || ea[96] !== h || ea[97] !== eC || ea[98] !== ed)
      ) {
        let e
        ;(ea[100] !== g || ea[101] !== er || ea[102] !== eC || ea[103] !== ed
          ? ((e = (e, t) => {
              let s =
                "outputTokens" === e.key || "uncachedInputTokens" === e.key || "cachedInputTokens" === e.key
                  ? e.key
                  : (t) => t.tokensByModel[e.key]?.totalTokens ?? 0
              return (0, a.jsx)(
                eF.N1,
                {
                  className: (0, l.A)(
                    !ed.reduceMotion && "transition-opacity duration-basic ease-basic motion-reduce:transition-none",
                    g?.has(e.key) && "pointer-events-none opacity-0",
                  ),
                  activeDot: !1,
                  animationDuration: 200,
                  animationEasing: "ease-out",
                  animationInterpolateFn: eA.X2,
                  animationMatchBy: eA.Z5,
                  dataKey: s,
                  dot: !1,
                  isAnimationActive: !ed.reduceMotion && !!ed.animateDataChanges && ("workspace" === er || null == eC),
                  name: e.key,
                  onMouseEnter: () => {
                    ep(e.key)
                  },
                  onMouseLeave: () => {
                    ep(null)
                  },
                  shape: { visibleLength: null },
                  stroke: ey.Kj[t % ey.Kj.length],
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeWidth: 2,
                  type: "linear",
                },
                e.key,
              )
            }),
            (ea[100] = g),
            (ea[101] = er),
            (ea[102] = eC),
            (ea[103] = ed),
            (ea[104] = e))
          : (e = ea[104]),
          (Y = h.map(e)),
          (ea[94] = g),
          (ea[95] = er),
          (ea[96] = h),
          (ea[97] = eC),
          (ea[98] = ed),
          (ea[99] = Y))
      } else Y = ea[99]
      return (
        ea[105] !== c || ea[106] !== m || ea[107] !== eC
          ? ((J = (0, a.jsx)(e_.G, { data: c, pointer: eC, series: m })),
            (ea[105] = c),
            (ea[106] = m),
            (ea[107] = eC),
            (ea[108] = J))
          : (J = ea[108]),
        ea[109] !== s ||
        ea[110] !== p ||
        ea[111] !== y ||
        ea[112] !== x ||
        ea[113] !== b ||
        ea[114] !== v ||
        ea[115] !== k ||
        ea[116] !== j ||
        ea[117] !== w ||
        ea[118] !== B ||
        ea[119] !== Q ||
        ea[120] !== Y ||
        ea[121] !== J
          ? ((ee = (0, a.jsxs)(s, {
              "aria-label": p,
              data: y,
              margin: x,
              onMouseDown: b,
              onMouseLeave: v,
              onMouseMove: k,
              children: [j, w, B, Q, Y, J],
            })),
            (ea[109] = s),
            (ea[110] = p),
            (ea[111] = y),
            (ea[112] = x),
            (ea[113] = b),
            (ea[114] = v),
            (ea[115] = k),
            (ea[116] = j),
            (ea[117] = w),
            (ea[118] = B),
            (ea[119] = Q),
            (ea[120] = Y),
            (ea[121] = J),
            (ea[122] = ee))
          : (ee = ea[122]),
        ea[123] !== i || ea[124] !== M || ea[125] !== A || ea[126] !== C || ea[127] !== S || ea[128] !== ee
          ? ((et = (0, a.jsx)(i, {
              isTooltipDismissed: M,
              onResetHover: A,
              onTooltipDismissedChange: C,
              scope: S,
              children: ee,
            })),
            (ea[123] = i),
            (ea[124] = M),
            (ea[125] = A),
            (ea[126] = C),
            (ea[127] = S),
            (ea[128] = ee),
            (ea[129] = et))
          : (et = ea[129]),
        ea[130] !== u ||
        ea[131] !== U ||
        ea[132] !== I ||
        ea[133] !== T ||
        ea[134] !== N ||
        ea[135] !== P ||
        ea[136] !== D ||
        ea[137] !== L ||
        ea[138] !== R ||
        ea[139] !== O ||
        ea[140] !== H ||
        ea[141] !== W ||
        ea[142] !== et
          ? ((es = (0, a.jsx)(u, {
              activeSeriesKey: U,
              emptyMessage: I,
              hasData: T,
              preservePopulatedCardLayout: N,
              onToggleSeries: P,
              scope: D,
              hiddenSeriesKeys: L,
              series: R,
              status: O,
              title: H,
              total: W,
              children: et,
            })),
            (ea[130] = u),
            (ea[131] = U),
            (ea[132] = I),
            (ea[133] = T),
            (ea[134] = N),
            (ea[135] = P),
            (ea[136] = D),
            (ea[137] = L),
            (ea[138] = R),
            (ea[139] = O),
            (ea[140] = H),
            (ea[141] = W),
            (ea[142] = et),
            (ea[143] = es))
          : (es = ea[143]),
        es
      )
    }
    function eK(e, t) {
      t.preventDefault()
    }
    function ez(e, t) {
      return {
        key: e.key,
        name: e.name,
        color: ey.Kj[t % ey.Kj.length],
        value: (t) =>
          "outputTokens" === e.key || "uncachedInputTokens" === e.key || "cachedInputTokens" === e.key
            ? t[e.key]
            : (t.tokensByModel[e.key]?.totalTokens ?? 0),
      }
    }
    var eX = s("xvF4")
    let eq = (0, eX.a)({
        name: "chevron-left-md-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 4.888184, y: 3.25, width: 5.361816, height: 9.5 },
          visualBounds: { x: 4.888184, y: 3.25, width: 5.361816, height: 9.5 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 4.888184, y: 3.25, width: 5.361816, height: 9.5 },
          center: { x: 7.569092, y: 8 },
          insets: { top: 3.25, right: 5.75, bottom: 3.25, left: 4.888184 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.569092, y: 8 }, foreground: { x: 7.569092, y: 8 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M10.025 11.475c0.3 0.2875 0.3 0.7625 0 1.05-0.2875 0.3-0.7625 0.3-1.05 0l-3.775-3.7625c-0.4125-0.425-0.4125-1.1 0-1.525l3.775-3.7625c0.2875-0.3 0.7625-0.3 1.05 0 0.3 0.2875 0.3 0.7625 0 1.05l-3.4625 3.475 3.4625 3.475z" fill="currentColor"/>',
        ],
      }),
      eB = (0, eX.a)({
        name: "chevron-right-md-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 5.583496, y: 3.25, width: 5.361816, height: 9.5 },
          visualBounds: { x: 5.583496, y: 3.25, width: 5.361816, height: 9.5 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 5.583496, y: 3.25, width: 5.361816, height: 9.5 },
          center: { x: 8.264404, y: 8 },
          insets: { top: 3.25, right: 5.054688, bottom: 3.25, left: 5.583496 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.264404, y: 8 }, foreground: { x: 8.264404, y: 8 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M5.8 11.475c-0.2875 0.2875-0.2875 0.7625 0 1.05 0.3 0.3 0.775 0.3 1.0625 0l3.7625-3.7625c0.425-0.425 0.425-1.1 0-1.525l-3.7625-3.7625c-0.2875-0.3-0.7625-0.3-1.0625 0-0.2875 0.2875-0.2875 0.7625 0 1.05l3.475 3.475-3.475 3.475z" fill="currentColor"/>',
        ],
      })
    var eG = s("MrQ5"),
      eV = s("bVeK"),
      eZ = s("QyE3")
    let eQ = ["feature", "model", "surface", "turn-start"]
    function eY(e) {
      let t,
        s,
        i,
        o,
        r,
        d = (0, n.c)(14),
        { ariaLabel: u, breakdown: c, triggerWidth: g, onChange: m } = e,
        h = "fixed" === (void 0 === g ? "fixed" : g) && "w-32"
      return (
        d[0] !== h ? ((t = (0, l.A)("shrink-0", h)), (d[0] = h), (d[1] = t)) : (t = d[1]),
        d[2] !== c
          ? ((s = (0, a.jsx)("span", { className: "truncate", children: (0, a.jsx)(eJ, { breakdown: c }) })),
            (d[2] = c),
            (d[3] = s))
          : (s = d[3]),
        d[4] !== u || d[5] !== t || d[6] !== s
          ? ((i = (0, a.jsx)(eZ.vg, { className: t, "aria-label": u, children: s })),
            (d[4] = u),
            (d[5] = t),
            (d[6] = s),
            (d[7] = i))
          : (i = d[7]),
        d[8] !== c || d[9] !== m
          ? ((o = eQ.map((e) =>
              (0, a.jsx)(
                eG.ms.Item,
                {
                  "aria-checked": c === e,
                  RightIcon: c === e ? eV.ALZ : void 0,
                  role: "menuitemradio",
                  onSelect: () => m(e),
                  children: (0, a.jsx)(eJ, { breakdown: e }),
                },
                e,
              ),
            )),
            (d[8] = c),
            (d[9] = m),
            (d[10] = o))
          : (o = d[10]),
        d[11] !== i || d[12] !== o
          ? ((r = (0, a.jsx)(eG.Ab, { align: "start", contentWidth: "menuNarrow", triggerButton: i, children: o })),
            (d[11] = i),
            (d[12] = o),
            (d[13] = r))
          : (r = d[13]),
        r
      )
    }
    function eJ(e) {
      let t,
        s = (0, n.c)(2),
        { breakdown: i } = e
      return (
        s[0] !== i
          ? ((t = (0, a.jsx)(d.A, {
              id: "consumerUsage.breakdown.label",
              defaultMessage:
                "{breakdown, select, feature {By feature} model {By model} surface {By surface} other {By turn start}}",
              values: { breakdown: i },
            })),
            (s[0] = i),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    var e0 = s("dVEH"),
      e1 = s.n(e0),
      e2 = s("tgIT")
    function e3(e, t, s) {
      if ("skydive" === t) return e.formatMessage(e2.m.computerUse)
      if ("model" === s && "unknown" !== t) return t
      switch (t) {
        case "github_security_review":
          return e.formatMessage({
            id: "consumerUsage.series.githubSecurityReview",
            defaultMessage: "GitHub security review",
          })
        case "cli":
        case "mobile":
        case "slack":
        case "linear":
        case "jetbrains":
        case "sdk":
        case "exec":
        case "github":
        case "github_code_review":
        case "codex_security_cloud":
        case "other":
          return e.formatMessage(ek[t])
      }
      if ("turn-start" === s) {
        let s = t.slice(6)
        return (
          e.formatMessage(
            {
              id: "consumerUsage.series.turnTriggerLabel",
              defaultMessage: `{trigger, select,
        user {User messages}
        composer {User messages}
        composer_queue {Queued messages}
        composer_queue_run_now {Manually started queued messages}
        automation_cron_scheduled {Scheduled automations}
        automation_cron_run_now {Manually started automations}
        automation_heartbeat_scheduled {Scheduled follow-ups}
        automation_heartbeat_run_now {Manually started follow-ups}
        ambient_suggestion_task {Suggested tasks}
        environment_onboarding {Environment setup}
        pull_request_review_chat {PR review conversations}
        app_tool_create_thread {Agent-created chats}
        app_tool_send_message {Agent follow-ups}
        app_update_resume {App update resumes}
        artifact_comment {Artifact comments}
        avatar_quick_chat {Avatar chats}
        avatar_follow_up {Avatar follow-ups}
        avatar_implement_plan {Avatar plan execution}
        capacity_retry_automatic {Automatic retries after capacity limits}
        capacity_retry_manual {Manual retries after capacity limits}
        chatgpt_handoff {ChatGPT handoffs}
        code_review {Code review}
        codex_replay {Codex replay}
        conversational_onboarding {Onboarding}
        conversational_onboarding_revert {Onboarding resets}
        edit_user_message {Edited messages}
        image_edit {Image edits}
        implement_todo {TODO implementation}
        local_environment_configuration {Environment configuration}
        mcp_app_follow_up {App follow-ups}
        notification_reply {Notification replies}
        onboarding_checklist {Onboarding checklist}
        plan_feedback {Plan feedback}
        plan_implementation {Plan implementation}
        plugin_suggestion_connected {Connected plugin suggestions}
        pull_request_fix_setup {PR fix setup}
        queued_side_chat {Queued side chats}
        resume_interrupted_task {Resumed tasks}
        safety_buffer_retry {Safety retries}
        send_user_message_async_question {Replies to agent questions}
        security_remediation {Security remediation}
        security_scan {Security scans}
        side_chat {Side chats}
        slides_outline {Slide outlines}
        thread_handoff {Task handoffs}
        visualization_follow_up {Visualization follow-ups}
        visualization_repair {Visualization repairs}
        visualization_sites_handoff {Site creation from visualizations}
        guardian_classifier {Auto review checks}
        guardian_review {Auto review}
        goal {Goal continuations}
        queue {Queued turns}
        retry {Retries}
        realtime {Realtime}
        persistent_mode {Persistent continuations}
        unknown {Unknown}
        other {}
      }`,
            },
            { trigger: s },
          ) || e3(e, s, "feature")
        )
      }
      return e.formatMessage(
        {
          id: "consumerUsage.series.sourceLabel",
          defaultMessage: `{key, select,
        agent_created_thread {Agent-created chats}
        agent_forked_thread {Agent-branched chats}
        ambient_suggestion_safety {Suggestion safety checks}
        ambient_suggestion_task {Suggested tasks}
        ambient_suggestions {Proactive suggestions}
        automated_review {Automated code review}
        automation {Automations}
        avatar_quick_chat {Avatar chats}
        chatgpt_handoff {ChatGPT handoffs}
        code_review {Code review}
        codex_replay {Codex replay}
        codex_web_code_review {Cloud code review}
        codex_web_pr {Cloud coding}
        codex_web_qa {Cloud questions}
        codex_web_security_review {Cloud security review}
        commit_message {Commit messages}
        commit_pull_request_message {Commit and PR descriptions}
        computer_history {Computer history}
        conversation_digest {Conversation digests}
        conversational_onboarding {Onboarding}
        dictation_cleanup {Dictation cleanup}
        guardian_classifier {Auto review checks}
        guardian_review {Auto review}
        implement_todo {TODO implementation}
        inline_edit {Inline edits}
        local_environment_configuration {Environment configuration}
        mcp_app_follow_up {App follow-ups}
        mcp_extension_host {App integrations}
        memory_consolidation {Memory updates}
        onboarding_checklist {Onboarding checklist}
        pull_request_fix_automation {Automated PR fixes}
        pull_request_message {PR descriptions}
        realtime_voice {Realtime voice}
        security_remediation {Security remediation}
        security_scan {Security scans}
        subagent {Subagents}
        system {System}
        thread_description {Chat descriptions}
        thread_summary {Chat summaries}
        thread_title {Chat titles}
        thread_title_reconsideration {Chat title updates}
        title {Titles}
        title_generation {Title generation}
        user {Chats}
        voice_chat {Voice chats}
        worktree_setup_auto_fix {Worktree setup repairs}
        vscode {VS Code}
        web {Web}
        work_web {Web (Work)}
        work_mobile {Mobile (Work)}
        desktop_app {Desktop app}
        work_desktop {Desktop (Work)}
        agent_identity {Workspace agents}
        unknown {Unknown}
      other {{fallback}}
    }`,
        },
        { key: t, fallback: e1()(t.replace(/[_:-]+/g, " ")) },
      )
    }
    function e5(e) {
      let t,
        s,
        i,
        l,
        u,
        c,
        g,
        h,
        f,
        x,
        b,
        v,
        k,
        j,
        w,
        M,
        _,
        C,
        S,
        U = (0, n.c)(60),
        { showUnifiedUsage: I, buckets: T, days: N, onDaysChange: P, pagination: D, status: L } = e,
        E = void 0 !== I && I,
        R = (0, o.use)(Y.Wj)?.scope ?? null,
        O = (0, r.A)(),
        [H, W] = (0, o.useState)("feature"),
        [F, $] = (0, o.useState)(!1),
        [K, z] = (0, o.useState)(0)
      U[0] !== H || U[1] !== T || U[2] !== O
        ? ((t =
            null == T
              ? void 0
              : (function (e, t, s) {
                  let a = new Map(),
                    n = [],
                    i = {}
                  for (let s of e) {
                    if (null == s.attribution) return
                    let e = {}
                    for (let n of ((i[s.date] = 0), s.attribution)) {
                      i[s.date] += n.value
                      let l = {
                        feature: (function ({ model: e, thread_source: t, surface: s }) {
                          if ("skydive" === e) return e
                          let a = "github_code_review" === s
                          return "aeon_child" === t
                            ? "agent_created_thread"
                            : a && "codex_web_code_review" === t
                              ? "github_code_review"
                              : a && "codex_web_security_review" === t
                                ? "github_security_review"
                                : t
                        })(n),
                        "turn-start": `start-${n.turn_trigger}`,
                        model: n.model,
                        surface: n.surface,
                      }[t]
                      ;((e[l] = (e[l] ?? 0) + n.value), a.set(l, (a.get(l) ?? 0) + n.value))
                    }
                    n.push({ date: s.date, values: e })
                  }
                  let l = [...a.entries()]
                    .sort(([e], [t]) => e.localeCompare(t))
                    .map(([e, t]) => ({ key: e, total: t, label: s(e) }))
                  return { data: n, series: l, total: l.reduce((e, t) => e + t.total, 0), bucketTotals: i }
                })(T, H, (e) => e3(O, e, H))),
          (U[0] = H),
          (U[1] = T),
          (U[2] = O),
          (U[3] = t))
        : (t = U[3])
      let X = t
      ;(U[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, a.jsx)(d.A, { id: "consumerUsage.history.title", defaultMessage: "Usage history" })), (U[4] = s))
        : (s = U[4]),
        U[5] !== E
          ? ((i = (0, a.jsx)(y.X.Header, {
              subtitleWrap: "wrap",
              title: s,
              subtitle: E
                ? (0, a.jsx)(e4, {})
                : (0, a.jsx)(d.A, {
                    id: "consumerUsage.history.description",
                    defaultMessage:
                      "See how plan usage and credits were consumed in Work, Codex, and other agentic tasks. Conversations in Chat are not included.",
                  }),
            })),
            (U[5] = E),
            (U[6] = i))
          : (i = U[6]),
        U[7] !== O
          ? ((l = O.formatMessage({
              id: "consumerAnalyticsPreview.history.period",
              defaultMessage: "Usage history date range",
            })),
            (U[7] = O),
            (U[8] = l))
          : (l = U[8]),
        U[9] !== P
          ? ((u = (e) => {
              ;(z(0), P(e))
            }),
            (U[9] = P),
            (U[10] = u))
          : (u = U[10]),
        U[11] !== N || U[12] !== l || U[13] !== u
          ? ((c = (0, a.jsx)(G.tS, { ariaLabel: l, days: N, onChange: u })),
            (U[11] = N),
            (U[12] = l),
            (U[13] = u),
            (U[14] = c))
          : (c = U[14]),
        U[15] !== O
          ? ((g = O.formatMessage({ id: "consumerUsage.history.breakdown", defaultMessage: "Group usage history" })),
            (U[15] = O),
            (U[16] = g))
          : (g = U[16]),
        U[17] !== R || U[18] !== H
          ? ((h = (e) => {
              e !== H && (("model" === e || "surface" === e) && (0, Y.to)(R, "usage_history", e), $(!0), W(e))
            }),
            (U[17] = R),
            (U[18] = H),
            (U[19] = h))
          : (h = U[19]),
        U[20] !== H || U[21] !== g || U[22] !== h
          ? ((f = (0, a.jsx)(eY, { ariaLabel: g, breakdown: H, triggerWidth: "content", onChange: h })),
            (U[20] = H),
            (U[21] = g),
            (U[22] = h),
            (U[23] = f))
          : (f = U[23]),
        U[24] !== f || U[25] !== c
          ? ((x = (0, a.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-2 select-none",
              children: [c, f],
            })),
            (U[24] = f),
            (U[25] = c),
            (U[26] = x))
          : (x = U[26]),
        U[27] !== O
          ? ((b = O.formatMessage({
              id: "consumerUsage.history.chartLabel",
              defaultMessage: "Compare total usage by day, including plan usage and credits.",
            })),
            (U[27] = O),
            (U[28] = b))
          : (b = U[28]))
      let q = D?.offsetDays
      ;(U[29] !== N || U[30] !== q ? ((v = (0, p.mV)(N, q)), (U[29] = N), (U[30] = q), (U[31] = v)) : (v = U[31]),
        U[32] !== N || U[33] !== O || U[34] !== D || U[35] !== L.isLoading || U[36] !== L.isUpdating
          ? ((k =
              null == D
                ? void 0
                : (0, a.jsxs)("div", {
                    className: "flex items-center justify-end",
                    children: [
                      (0, a.jsx)(A.$, {
                        "aria-label": O.formatMessage({
                          id: "consumerUsage.history.previousPeriod",
                          defaultMessage: "Previous period",
                        }),
                        color: "ghostActive",
                        radius: "large",
                        size: "iconCircle",
                        disabled: L.isLoading || L.isUpdating,
                        onClick: () => {
                          ;($(!1), z(-1), D.onOffsetDaysChange(D.offsetDays + N))
                        },
                        children: (0, a.jsx)(m.I, { className: "rtl:rotate-180", asset: eq }),
                      }),
                      (0, a.jsx)(A.$, {
                        "aria-label": O.formatMessage({
                          id: "consumerUsage.history.nextPeriod",
                          defaultMessage: "Next period",
                        }),
                        color: "ghostActive",
                        radius: "large",
                        size: "iconCircle",
                        disabled: 0 === D.offsetDays || L.isLoading || L.isUpdating,
                        onClick: () => {
                          ;($(!1), z(1), D.onOffsetDaysChange(Math.max(0, D.offsetDays - N)))
                        },
                        children: (0, a.jsx)(m.I, { className: "rtl:rotate-180", asset: eB }),
                      }),
                    ],
                  })),
            (U[32] = N),
            (U[33] = O),
            (U[34] = D),
            (U[35] = L.isLoading),
            (U[36] = L.isUpdating),
            (U[37] = k))
          : (k = U[37]),
        U[38] !== T || U[39] !== X
          ? ((j =
              null != T && null == X
                ? (0, a.jsx)(d.A, {
                    id: "consumerUsage.history.unavailableAttribution",
                    defaultMessage: "Usage breakdown is unavailable for this period",
                  })
                : (0, a.jsx)(d.A, {
                    id: "consumerUsage.history.emptyPeriod",
                    defaultMessage: "No usage recorded during this period",
                  })),
            (U[38] = T),
            (U[39] = X),
            (U[40] = j))
          : (j = U[40]))
      let B = (X?.data.length ?? N) > 7 ? 18 : 38,
        V = !L.reduceMotion && (F || (0 === K && L.animateDataChanges))
      return (
        U[41] === Symbol.for("react.memo_cache_sentinel") ? ((w = () => $(!1)), (U[41] = w)) : (w = U[41]),
        U[42] !== L || U[43] !== V
          ? ((M = { ...L, animateDataChanges: V, onAnimationEnd: w }), (U[42] = L), (U[43] = V), (U[44] = M))
          : (M = U[44]),
        U[45] !== X ||
        U[46] !== K ||
        U[47] !== b ||
        U[48] !== v ||
        U[49] !== k ||
        U[50] !== j ||
        U[51] !== B ||
        U[52] !== M
          ? ((_ = (0, a.jsx)(eL, {
              consumerAnalytics: !0,
              selectedDayLegend: !0,
              breakdown: "model",
              scope: "consumer",
              isPersonalUsage: !0,
              preservePopulatedCardLayout: !0,
              ariaLabel: b,
              data: X,
              dateRange: v,
              hideTotal: !0,
              rangeDirection: K,
              actions: k,
              emptyMessage: j,
              barSize: B,
              status: M,
            })),
            (U[45] = X),
            (U[46] = K),
            (U[47] = b),
            (U[48] = v),
            (U[49] = k),
            (U[50] = j),
            (U[51] = B),
            (U[52] = M),
            (U[53] = _))
          : (_ = U[53]),
        U[54] !== x || U[55] !== _
          ? ((C = (0, a.jsxs)(y.X.Content, { className: "gap-3", children: [x, _] })),
            (U[54] = x),
            (U[55] = _),
            (U[56] = C))
          : (C = U[56]),
        U[57] !== C || U[58] !== i
          ? ((S = (0, a.jsxs)(y.X, { className: "in-data-settings-panel:gap-3", children: [i, C] })),
            (U[57] = C),
            (U[58] = i),
            (U[59] = S))
          : (S = U[59]),
        S
      )
    }
    function e4() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(d.A, {
              id: "consumerUsage.history.description.unified",
              defaultMessage: "See how plan usage and credits were consumed across ChatGPT.",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    var e6 = s("JyQW")
    let e7 = (0, eX.a)({
        name: "chevron-down-md-regular-12",
        canvas: {
          width: 12,
          height: 12,
          viewBox: "0 0 12 12",
          frame: { x: 0, y: 0, width: 12, height: 12 },
          inkBounds: { x: 2.5, y: 4.5, width: 7, height: 3.896484 },
          visualBounds: { x: 2.5, y: 4.5, width: 7, height: 3.896484 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.5, y: 4.5, width: 7, height: 3.896484 },
          center: { x: 6, y: 6.448242 },
          insets: { top: 4.5, right: 2.5, bottom: 3.603516, left: 2.5 },
          anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6.448242 }, foreground: { x: 6, y: 6.448242 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M8.64375 4.65c0.196875-0.196875 0.515625-0.196875 0.7125 0 0.196875 0.1875 0.196875 0.50625 0 0.703125l-2.821875 2.821875c-0.3 0.290625-0.76875 0.290625-1.06875 0l-2.821875-2.821875c-0.196875-0.196875-0.196875-0.515625 0-0.703125 0.196875-0.196875 0.515625-0.196875 0.7125 0l2.64375 2.64375 2.64375-2.64375z" fill="currentColor"/>',
        ],
      }),
      e8 = (0, eX.a)({
        name: "chevron-right-md-regular-12",
        canvas: {
          width: 12,
          height: 12,
          viewBox: "0 0 12 12",
          frame: { x: 0, y: 0, width: 12, height: 12 },
          inkBounds: { x: 4, y: 2.5, width: 3.896484, height: 7 },
          visualBounds: { x: 4, y: 2.5, width: 3.896484, height: 7 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 4, y: 2.5, width: 3.896484, height: 7 },
          center: { x: 5.948242, y: 6 },
          insets: { top: 2.5, right: 4.103516, bottom: 2.5, left: 4 },
          anchors: { frame: { x: 6, y: 6 }, ink: { x: 5.948242, y: 6 }, foreground: { x: 5.948242, y: 6 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M4.14375 8.64375c-0.196875 0.196875-0.196875 0.515625 0 0.7125 0.196875 0.196875 0.515625 0.196875 0.7125 0l2.821875-2.821875c0.290625-0.3 0.290625-0.76875 0-1.06875l-2.821875-2.821875c-0.196875-0.196875-0.515625-0.196875-0.7125 0-0.196875 0.196875-0.196875 0.515625 0 0.7125l2.653125 2.64375-2.653125 2.64375z" fill="currentColor"/>',
        ],
      })
    var e9 = s("f4Vb"),
      te = s("nsuH")
    function tt(e) {
      let t,
        s,
        i,
        l,
        u,
        c,
        g,
        h,
        f,
        p,
        y,
        x,
        b,
        v,
        k,
        j = (0, n.c)(53),
        { period: w, asOf: M, limit: C, breakdown: S, expanded: U, onToggle: I, reduceMotion: T } = e,
        N = (0, r.A)(),
        P = (0, o.useId)()
      j[0] !== N || j[1] !== C || j[2] !== w.interval.endAt || j[3] !== w.interval.startAt || j[4] !== w.status
        ? ((t = N.formatMessage(
            {
              id: "consumerAnalyticsPreview.limitHistory.openPeriod",
              defaultMessage:
                "{limit, select, fiveHour {5-hour period} other {Weekly period}} from {start} to {end} UTC{current, select, yes {, current at last update} other {}}",
            },
            {
              limit: C,
              start: N.formatDate(w.interval.startAt, {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                timeZone: "UTC",
              }),
              end: N.formatDate(w.interval.endAt, {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                timeZone: "UTC",
              }),
              current: "current" === w.status ? "yes" : "no",
            },
          )),
          (j[0] = N),
          (j[1] = C),
          (j[2] = w.interval.endAt),
          (j[3] = w.interval.startAt),
          (j[4] = w.status),
          (j[5] = t))
        : (t = j[5])
      let D = t
      ;(j[6] !== N || j[7] !== C || j[8] !== w.interval.endAt || j[9] !== w.interval.startAt
        ? ((s = N.formatDateTimeRange(w.interval.startAt, w.interval.endAt, {
            month: "short",
            day: "numeric",
            ...("fiveHour" === C ? { hour: "numeric", minute: "2-digit" } : {}),
            timeZone: "UTC",
          })),
          (j[6] = N),
          (j[7] = C),
          (j[8] = w.interval.endAt),
          (j[9] = w.interval.startAt),
          (j[10] = s))
        : (s = j[10]),
        j[11] !== s
          ? ((i = (0, a.jsx)("span", { className: "min-w-0 whitespace-normal", children: s })),
            (j[11] = s),
            (j[12] = i))
          : (i = j[12]))
      let L = U ? e7 : e8
      ;(j[13] !== L
        ? ((l = (0, a.jsx)(m.I, { className: "shrink-0", asset: L, focusable: "false" })), (j[13] = L), (j[14] = l))
        : (l = j[14]),
        j[15] !== U || j[16] !== D || j[17] !== P || j[18] !== i || j[19] !== l
          ? ((u = (0, a.jsxs)(A.$, {
              className: "gap-2 text-start",
              "aria-controls": P,
              "aria-expanded": U,
              "aria-label": D,
              color: "ghostMuted",
              focusRing: "inset",
              size: "inline",
              onPointerDown: ta,
              children: [i, l],
            })),
            (j[15] = U),
            (j[16] = D),
            (j[17] = P),
            (j[18] = i),
            (j[19] = l),
            (j[20] = u))
          : (u = j[20]),
        j[21] !== D || j[22] !== u
          ? ((c = (0, a.jsx)(e6.m, { content: D, children: u })), (j[21] = D), (j[22] = u), (j[23] = c))
          : (c = j[23]),
        j[24] !== M || j[25] !== N || j[26] !== w.status
          ? ((g =
              "current" === w.status
                ? (0, a.jsxs)("span", {
                    className: "mt-1 flex items-center gap-1 text-xs text-secondary",
                    children: [
                      (0, a.jsx)(d.A, {
                        id: "consumerUsage.limitHistory.bucketDataAsOf",
                        defaultMessage: "Usage as of {asOf}",
                        values: {
                          asOf: (0, a.jsx)(_.XU, {
                            value: M,
                            month: "short",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                            timeZone: "UTC",
                            timeZoneName: "short",
                          }),
                        },
                      }),
                      (0, a.jsx)(e6.m, {
                        content: (0, a.jsx)(d.A, {
                          id: "consumerUsage.limitHistory.dailyCalculationNotice",
                          defaultMessage: "Calculations run daily. Usage for this period may be out of date.",
                        }),
                        children: (0, a.jsx)(A.$, {
                          "aria-label": N.formatMessage({
                            id: "consumerUsage.limitHistory.staleUsage",
                            defaultMessage: "Usage may be out of date",
                          }),
                          color: "ghostTertiary",
                          size: "inline",
                          onClick: ts,
                          children: (0, a.jsx)(eV.ehD, {}),
                        }),
                      }),
                    ],
                  })
                : null),
            (j[24] = M),
            (j[25] = N),
            (j[26] = w.status),
            (j[27] = g))
          : (g = j[27]),
        j[28] !== c || j[29] !== g
          ? ((h = (0, a.jsxs)("th", { className: "px-4 py-3 text-start font-normal", scope: "row", children: [c, g] })),
            (j[28] = c),
            (j[29] = g),
            (j[30] = h))
          : (h = j[30]),
        j[31] !== w.usedBasisPoints
          ? ((f = (0, a.jsx)("td", {
              className: "px-4 py-3 text-end align-top font-semibold tabular-nums",
              children:
                null == w.usedBasisPoints
                  ? (0, a.jsx)(d.A, {
                      id: "consumerAnalyticsPreview.limitHistory.totalUnavailable",
                      defaultMessage: "Not available",
                    })
                  : (0, a.jsx)(to, { basisPoints: w.usedBasisPoints }),
            })),
            (j[31] = w.usedBasisPoints),
            (j[32] = f))
          : (f = j[32]),
        j[33] !== I || j[34] !== f || j[35] !== h
          ? ((p = (0, a.jsxs)("tr", {
              className:
                "cursor-interaction border-t border-default hover:bg-secondary-ghost-hover has-[:focus-visible]:bg-secondary-ghost-hover",
              onClick: I,
              children: [h, f],
            })),
            (j[33] = I),
            (j[34] = f),
            (j[35] = h),
            (j[36] = p))
          : (p = j[36]))
      let E = !U
      return (
        j[37] !== S || j[38] !== U || j[39] !== w || j[40] !== T
          ? ((y = U ? (0, a.jsx)(tn, { period: w, breakdown: S, reduceMotion: T }) : null),
            (j[37] = S),
            (j[38] = U),
            (j[39] = w),
            (j[40] = T),
            (j[41] = y))
          : (y = j[41]),
        j[42] !== y ? ((x = (0, a.jsx)(eC.N, { initial: !1, children: y })), (j[42] = y), (j[43] = x)) : (x = j[43]),
        j[44] !== P || j[45] !== x
          ? ((b = (0, a.jsx)("td", { id: P, className: "p-0", colSpan: 2, children: x })),
            (j[44] = P),
            (j[45] = x),
            (j[46] = b))
          : (b = j[46]),
        j[47] !== E || j[48] !== b
          ? ((v = (0, a.jsx)("tr", { "aria-hidden": E, children: b })), (j[47] = E), (j[48] = b), (j[49] = v))
          : (v = j[49]),
        j[50] !== p || j[51] !== v
          ? ((k = (0, a.jsxs)(a.Fragment, { children: [p, v] })), (j[50] = p), (j[51] = v), (j[52] = k))
          : (k = j[52]),
        k
      )
    }
    function ts(e) {
      return e.stopPropagation()
    }
    function ta(e) {
      0 === e.button && e.currentTarget.blur()
    }
    function tn(e) {
      let t,
        s,
        i,
        l,
        u,
        c,
        g,
        m,
        h,
        f = (0, n.c)(22),
        { period: p, breakdown: y, reduceMotion: x } = e,
        b = (0, r.A)(),
        [v, k] = (0, o.useState)()
      f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            k((0, e9.q)(e).height)
          }),
          (f[0] = t))
        : (t = f[0])
      let j = (0, te.wY)(t),
        w = v ?? "auto"
      return (
        f[1] !== w ? ((s = { height: w }), (f[1] = w), (f[2] = s)) : (s = f[2]),
        f[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = { height: 0 }), (l = { height: 0 }), (f[3] = i), (f[4] = l))
          : ((i = f[3]), (l = f[4])),
        f[5] !== x ? ((u = x ? { duration: 0 } : ep.X7), (f[5] = x), (f[6] = u)) : (u = f[6]),
        f[7] !== p.accountingComplete
          ? ((c = p.accountingComplete
              ? null
              : (0, a.jsx)("p", {
                  className: "text-secondary",
                  children: (0, a.jsx)(d.A, {
                    id: "consumerUsage.limitHistory.incompleteAccounting",
                    defaultMessage: "Some usage is unavailable; this period may be incomplete",
                  }),
                })),
            (f[7] = p.accountingComplete),
            (f[8] = c))
          : (c = f[8]),
        f[9] !== y || f[10] !== b || f[11] !== p.accountingComplete || f[12] !== p.breakdown
          ? ((g =
              null == p.breakdown
                ? (0, a.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, a.jsx)(d.A, {
                      id: "consumerAnalyticsPreview.limitHistory.breakdownUnavailable",
                      defaultMessage: "Breakdown isn't available for this period",
                    }),
                  })
                : (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)("dl", {
                        className: "flex flex-col gap-2.5",
                        children: p.breakdown.rows
                          .filter(tl)
                          .map((e) =>
                            (0, a.jsxs)(
                              "div",
                              {
                                className: "flex items-start justify-between gap-4",
                                children: [
                                  (0, a.jsx)("dt", { className: "text-secondary", children: e3(b, e.key, y) }),
                                  (0, a.jsx)("dd", {
                                    className: "text-end tabular-nums",
                                    children: (0, a.jsx)(to, { basisPoints: e.basisPoints }),
                                  }),
                                ],
                              },
                              e.key,
                            ),
                          ),
                      }),
                      p.accountingComplete && p.breakdown.rows.every(ti)
                        ? (0, a.jsx)("p", {
                            className: "text-secondary",
                            children: (0, a.jsx)(d.A, {
                              id: "consumerAnalyticsPreview.limitHistory.noContributions",
                              defaultMessage: "No usage to show for this breakdown",
                            }),
                          })
                        : null,
                    ],
                  })),
            (f[9] = y),
            (f[10] = b),
            (f[11] = p.accountingComplete),
            (f[12] = p.breakdown),
            (f[13] = g))
          : (g = f[13]),
        f[14] !== j || f[15] !== c || f[16] !== g
          ? ((m = (0, a.jsxs)("div", { ref: j, className: "flex flex-col gap-3 px-4 pb-3", children: [c, g] })),
            (f[14] = j),
            (f[15] = c),
            (f[16] = g),
            (f[17] = m))
          : (m = f[17]),
        f[18] !== s || f[19] !== u || f[20] !== m
          ? ((h = (0, a.jsx)(eU.P.div, {
              className: "overflow-hidden",
              animate: s,
              exit: i,
              initial: l,
              transition: u,
              children: m,
            })),
            (f[18] = s),
            (f[19] = u),
            (f[20] = m),
            (f[21] = h))
          : (h = f[21]),
        h
      )
    }
    function ti(e) {
      return 0 === e.basisPoints
    }
    function tl(e) {
      return e.basisPoints > 0
    }
    function to(e) {
      let t,
        s = (0, n.c)(2),
        { basisPoints: i } = e
      return (
        s[0] !== i
          ? ((t =
              i > 0 && i < 10
                ? (0, a.jsx)(d.A, {
                    id: "consumerAnalyticsPreview.limitHistory.belowPrecision",
                    defaultMessage: "<{threshold}",
                    values: {
                      threshold: (0, a.jsx)(_.Gr, { value: 0.001, style: "percent", maximumFractionDigits: 1 }),
                    },
                  })
                : (0, a.jsx)(_.Gr, { value: i / 1e4, style: "percent", maximumFractionDigits: 1 })),
            (s[0] = i),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    var tr = s("kK7d"),
      td = s("VDGE"),
      tu = s("ASxG"),
      tc = s("fDv2")
    let tg = tu.Ikc({
      data_as_of: tc.w$({ offset: !0 }).nullable(),
      coverage_start: tc.w$({ offset: !0 }).nullable(),
      coverage_complete: tu.zMY(),
      approximate: tu.zMY().default(!0),
      boundary_tolerance_seconds: tu.aig().nullable(),
      periods: tu.YOg(
        tu.Ikc({
          id: tu.YjP(),
          window_minutes: tu.KCZ([tu.euz(300), tu.euz(10080)]),
          plan_type: tu.YjP(),
          starts_at: tc.w$({ offset: !0 }),
          ends_at: tc.w$({ offset: !0 }),
          accounting_complete: tu.zMY(),
          used_basis_points: tu.aig().nullable(),
          breakdowns: tu
            .YOg(
              tu.Ikc({
                dimension: tu.k5n(["thread_source", "turn_trigger", "model", "surface"]),
                rows: tu.YOg(tu.Ikc({ key: tu.YjP(), basis_points: tu.aig() })),
              }),
            )
            .nullable(),
        }),
      ),
    })
    function tm(e) {
      let t,
        s,
        i,
        u,
        g,
        m,
        h,
        f,
        p,
        x,
        b,
        v,
        k,
        j,
        w,
        M,
        _,
        C,
        S,
        U,
        I,
        T = (0, n.c)(56),
        { isActive: N, isPolling: P, reduceMotion: D } = e,
        L = void 0 === P || P,
        E = (0, c.As)()
      T[0] !== E || T[1] !== N || T[2] !== L
        ? ((t = (function ({ accountId: e, userId: t, authMethod: s }, a = !0, n = !0) {
            return {
              queryKey: ["consumer-plan-limit-history", e, t, 7],
              enabled: a && "chatgpt" === s && null != e && null != t,
              queryFn: async ({ signal: e }) => {
                try {
                  let t = await tr.CodexRequest.safeGet("/wham/usage/plan_limit_history", {
                    parameters: { query: { days: 7 } },
                    signal: e,
                    expectedErrorStatuses: [404],
                  })
                  return tg.parse(t)
                } catch (e) {
                  if (e instanceof td.fk && 404 === e.status) return null
                  throw e
                }
              },
              retry: !1,
              staleTime: O.D.FIVE_MINUTES,
              refetchInterval: !!n && O.D.FIVE_MINUTES,
              refetchOnWindowFocus: !1,
            }
          })(E, N, L)),
          (T[0] = E),
          (T[1] = N),
          (T[2] = L),
          (T[3] = t))
        : (t = T[3])
      let { data: R, isLoading: H, isError: W, refetch: F } = (0, Z.I)(t),
        $ = R ?? void 0
      T[4] !== W || T[5] !== H
        ? ((s = "ready"), H ? (s = "loading") : W && (s = "error"), (T[4] = W), (T[5] = H), (T[6] = s))
        : (s = T[6])
      let K = (0, r.A)(),
        [z, X] = (0, o.useState)("feature")
      ;(T[7] === Symbol.for("react.memo_cache_sentinel") ? ((i = ["fiveHour", "weekly"]), (T[7] = i)) : (i = T[7]),
        T[8] !== $ || T[9] !== s
          ? ((u = i.filter(
              (e) =>
                "ready" !== s ||
                $?.data_as_of == null ||
                0 === $.periods.length ||
                $.periods.some((t) => t.window_minutes === ("fiveHour" === e ? 300 : 10080)),
            )),
            (T[8] = $),
            (T[9] = s),
            (T[10] = u))
          : (u = T[10]))
      let q = u
      ;(T[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = (0, a.jsx)(d.A, {
            id: "consumerAnalyticsPreview.limitHistory.title",
            defaultMessage: "Plan usage history",
          })),
          (T[11] = g))
        : (g = T[11]),
        T[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)("p", {
              children: (0, a.jsx)(d.A, {
                id: "consumerAnalyticsPreview.limitHistory.description",
                defaultMessage: "See what used each of your plan limits",
              }),
            })),
            (T[12] = m))
          : (m = T[12]),
        T[13] !== z
          ? ((h =
              "turn-start" === z
                ? (0, a.jsx)("p", {
                    children: (0, a.jsx)(d.A, {
                      id: "consumerUsage.limitHistory.tasksOnly",
                      defaultMessage: "By turn start includes Chats only; percentages use the full period limit",
                    }),
                  })
                : null),
            (T[13] = z),
            (T[14] = h))
          : (h = T[14]),
        T[15] !== $?.approximate || T[16] !== s
          ? ((f =
              $?.approximate && "ready" === s
                ? (0, a.jsx)("p", {
                    children: (0, a.jsx)(d.A, {
                      id: "consumerUsage.limitHistory.approximateAmounts",
                      defaultMessage: "Amounts and period boundaries are approximate",
                    }),
                  })
                : null),
            (T[15] = $?.approximate),
            (T[16] = s),
            (T[17] = f))
          : (f = T[17]),
        T[18] !== $ || T[19] !== s
          ? ((p =
              "ready" === s && $?.coverage_complete === !1 && $.periods.length > 0
                ? (0, a.jsx)("p", {
                    children: (0, a.jsx)(d.A, {
                      id: "consumerAnalyticsPreview.limitHistory.partial",
                      defaultMessage: "Some periods aren't available yet",
                    }),
                  })
                : null),
            (T[18] = $),
            (T[19] = s),
            (T[20] = p))
          : (p = T[20]),
        T[21] !== h || T[22] !== f || T[23] !== p
          ? ((x = (0, a.jsxs)("div", { className: "flex flex-col gap-2", children: [m, h, f, p] })),
            (T[21] = h),
            (T[22] = f),
            (T[23] = p),
            (T[24] = x))
          : (x = T[24]),
        T[25] !== K
          ? ((b = K.formatMessage({
              id: "consumerUsage.limitHistory.details",
              defaultMessage: "About plan usage history",
            })),
            (T[25] = K),
            (T[26] = b))
          : (b = T[26]),
        T[27] === Symbol.for("react.memo_cache_sentinel") ? ((v = (0, a.jsx)(eV.ehD, {})), (T[27] = v)) : (v = T[27]),
        T[28] !== b
          ? ((k = (0, a.jsx)(A.$, { "aria-label": b, color: "ghostTertiary", size: "inline", children: v })),
            (T[28] = b),
            (T[29] = k))
          : (k = T[29]),
        T[30] !== x || T[31] !== k
          ? ((j = (0, a.jsxs)("span", {
              className: "inline-flex items-center gap-2",
              children: [g, (0, a.jsx)(e6.m, { side: "bottom", align: "start", content: x, children: k })],
            })),
            (T[30] = x),
            (T[31] = k),
            (T[32] = j))
          : (j = T[32]),
        T[33] !== K
          ? ((w = K.formatMessage({
              id: "consumerAnalyticsPreview.limitHistory.sharedGroup",
              defaultMessage: "Group plan usage history",
            })),
            (T[33] = K),
            (T[34] = w))
          : (w = T[34]),
        T[35] !== z || T[36] !== w
          ? ((M = (0, a.jsx)(eY, { ariaLabel: w, breakdown: z, onChange: X })), (T[35] = z), (T[36] = w), (T[37] = M))
          : (M = T[37]),
        T[38] !== j || T[39] !== M
          ? ((_ = (0, a.jsx)(y.X.Header, {
              className: "@max-2xl:flex-col @max-2xl:items-start",
              actionsAlignment: "end",
              title: j,
              actions: M,
            })),
            (T[38] = j),
            (T[39] = M),
            (T[40] = _))
          : (_ = T[40]))
      let B = q.length > 1 && "@2xl:grid-cols-2"
      return (
        T[41] !== B ? ((C = (0, l.A)("grid grid-cols-1 items-start gap-6", B)), (T[41] = B), (T[42] = C)) : (C = T[42]),
        T[43] !== z || T[44] !== $ || T[45] !== q || T[46] !== D || T[47] !== F || T[48] !== s
          ? ((S = q.map((e) =>
              (0, a.jsx)(
                th,
                { limit: e, breakdown: z, data: $, state: s, onRetry: () => void F(), reduceMotion: D },
                `${e}:${$?.data_as_of}`,
              ),
            )),
            (T[43] = z),
            (T[44] = $),
            (T[45] = q),
            (T[46] = D),
            (T[47] = F),
            (T[48] = s),
            (T[49] = S))
          : (S = T[49]),
        T[50] !== C || T[51] !== S
          ? ((U = (0, a.jsx)(y.X.Content, {
              className: "gap-4",
              children: (0, a.jsx)("div", { className: C, children: S }),
            })),
            (T[50] = C),
            (T[51] = S),
            (T[52] = U))
          : (U = T[52]),
        T[53] !== _ || T[54] !== U
          ? ((I = (0, a.jsxs)(y.X, { id: "consumer-plan-limit-history", className: "@container", children: [_, U] })),
            (T[53] = _),
            (T[54] = U),
            (T[55] = I))
          : (I = T[55]),
        I
      )
    }
    function th(e) {
      let t,
        s,
        i,
        l,
        r,
        u,
        c,
        g,
        m,
        h = (0, n.c)(31),
        { limit: f, breakdown: p, data: b, state: v, onRetry: k, reduceMotion: j } = e,
        [w, M] = (0, o.useState)(),
        [_, C] = (0, o.useState)(!1)
      h[0] !== p || h[1] !== b || h[2] !== w || h[3] !== f || h[4] !== _
        ? ((s = (function (e, t) {
            if (e?.data_as_of == null) return
            let s = Date.parse(e.data_as_of),
              a = { feature: "thread_source", "turn-start": "turn_trigger", model: "model", surface: "surface" }[
                t.breakdown
              ]
            return {
              asOf: s,
              coverage: e.coverage_complete ? "complete" : "partial",
              periods: e.periods
                .filter((e) => e.window_minutes === ("fiveHour" === t.limit ? 300 : 10080))
                .sort((e, t) => Date.parse(t.starts_at) - Date.parse(e.starts_at))
                .map((e) => {
                  let t = e.breakdowns?.find((e) => e.dimension === a)
                  return {
                    id: e.id,
                    interval: { startAt: Date.parse(e.starts_at), endAt: Date.parse(e.ends_at) },
                    status: Date.parse(e.ends_at) > s ? "current" : "ended",
                    usedBasisPoints: e.used_basis_points,
                    accountingComplete: e.accounting_complete,
                    breakdown:
                      null == t
                        ? null
                        : {
                            rows: t.rows.map((e) => ({
                              key: "turn_trigger" === a ? `start-${e.key}` : e.key,
                              basisPoints: e.basis_points,
                            })),
                          },
                  }
                }),
            }
          })(b, { limit: f, breakdown: p })),
          (t = s?.periods),
          (l = t?.slice(0, _ ? void 0 : 5)),
          (i = void 0 !== w && null == w ? null : (l?.find((e) => e.id === w)?.id ?? l?.find(tf)?.id ?? l?.[0]?.id)),
          (h[0] = p),
          (h[1] = b),
          (h[2] = w),
          (h[3] = f),
          (h[4] = _),
          (h[5] = t),
          (h[6] = s),
          (h[7] = i),
          (h[8] = l))
        : ((t = h[5]), (s = h[6]), (i = h[7]), (l = h[8]))
      let S = i
      return (
        h[9] !== f
          ? ((r = (0, a.jsx)(y.X.Header, {
              size: "compact",
              title: (0, a.jsx)(d.A, {
                id: "consumerAnalyticsPreview.limitHistory.limitHeading",
                defaultMessage: "{limit, select, fiveHour {5-hour limits} other {Weekly limits}}",
                values: { limit: f },
              }),
            })),
            (h[9] = f),
            (h[10] = r))
          : (r = h[10]),
        h[11] !== p ||
        h[12] !== f ||
        h[13] !== k ||
        h[14] !== j ||
        h[15] !== s ||
        h[16] !== S ||
        h[17] !== v ||
        h[18] !== l
          ? ((u = (0, a.jsx)(x.t, {
              children: (0, a.jsx)(tp, {
                limit: f,
                breakdown: p,
                report: s,
                visiblePeriods: l,
                selectedId: S,
                onSelect: M,
                state: v,
                onRetry: k,
                reduceMotion: j,
              }),
            })),
            (h[11] = p),
            (h[12] = f),
            (h[13] = k),
            (h[14] = j),
            (h[15] = s),
            (h[16] = S),
            (h[17] = v),
            (h[18] = l),
            (h[19] = u))
          : (u = h[19]),
        h[20] !== t || h[21] !== S || h[22] !== _ || h[23] !== v
          ? ((c =
              "ready" === v && null != t && t.length > 5
                ? (0, a.jsx)(A.$, {
                    className: "self-start",
                    color: "secondary",
                    size: "compact",
                    onClick: () => {
                      ;(_ && !t.slice(0, 5).some((e) => e.id === S) && M(void 0), C(!_))
                    },
                    children: (0, a.jsx)(d.A, {
                      id: "consumerAnalyticsPreview.limitHistory.toggleRows",
                      defaultMessage: "{expanded, select, yes {Show less} other {Show more}}",
                      values: { expanded: _ ? "yes" : "no" },
                    }),
                  })
                : null),
            (h[20] = t),
            (h[21] = S),
            (h[22] = _),
            (h[23] = v),
            (h[24] = c))
          : (c = h[24]),
        h[25] !== u || h[26] !== c
          ? ((g = (0, a.jsxs)(y.X.Content, { className: "gap-3", children: [u, c] })),
            (h[25] = u),
            (h[26] = c),
            (h[27] = g))
          : (g = h[27]),
        h[28] !== r || h[29] !== g
          ? ((m = (0, a.jsxs)(y.X, { className: "@container min-w-0", children: [r, g] })),
            (h[28] = r),
            (h[29] = g),
            (h[30] = m))
          : (m = h[30]),
        m
      )
    }
    function tf(e) {
      return "current" === e.status
    }
    function tp(e) {
      let t,
        s,
        i,
        l,
        o,
        u,
        c = (0, n.c)(26),
        {
          limit: g,
          breakdown: m,
          report: f,
          visiblePeriods: p,
          selectedId: y,
          onSelect: x,
          state: b,
          onRetry: v,
          reduceMotion: k,
        } = e,
        j = (0, r.A)()
      if ("loading" === b) {
        let e
        return (
          c[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(U.u, {
                children: (0, a.jsx)(d.A, {
                  id: "consumerAnalyticsPreview.limitHistory.loading",
                  defaultMessage: "Loading limit history\u2026",
                }),
              })),
              (c[0] = e))
            : (e = c[0]),
          e
        )
      }
      if ("error" === b) {
        let e, t, s
        return (
          c[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, {
                id: "consumerAnalyticsPreview.limitHistory.error",
                defaultMessage: "Couldn't load limit history",
              })),
              (c[1] = e))
            : (e = c[1]),
          c[2] !== v
            ? ((t =
                null == v
                  ? void 0
                  : (0, a.jsx)(A.$, {
                      color: "secondary",
                      size: "compact",
                      onClick: v,
                      children: (0, a.jsx)(d.A, {
                        id: "consumerAnalyticsPreview.limitHistory.retry",
                        defaultMessage: "Retry",
                      }),
                    })),
              (c[2] = v),
              (c[3] = t))
            : (t = c[3]),
          c[4] !== t ? ((s = (0, a.jsx)(I.ic, { label: e, control: t })), (c[4] = t), (c[5] = s)) : (s = c[5]),
          s
        )
      }
      if (null == f || ("partial" === f.coverage && 0 === f.periods.length)) {
        let e
        return (
          c[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.W, {
                layout: "settings-row",
                children: (0, a.jsx)(d.A, {
                  id: "consumerAnalyticsPreview.limitHistory.unavailable",
                  defaultMessage: "Limit history isn't available yet",
                }),
              })),
              (c[6] = e))
            : (e = c[6]),
          e
        )
      }
      if ("empty" === b || 0 === f.periods.length) {
        let e
        return (
          c[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.W, {
                layout: "settings-row",
                children: (0, a.jsx)(d.A, {
                  id: "consumerAnalyticsPreview.limitHistory.empty",
                  defaultMessage: "No limit periods in this date range",
                }),
              })),
              (c[7] = e))
            : (e = c[7]),
          e
        )
      }
      return (
        c[8] !== j || c[9] !== g
          ? ((t = j.formatMessage(
              {
                id: "consumerAnalyticsPreview.limitHistory.tableName",
                defaultMessage: "{limit, select, fiveHour {5-hour limits} other {Weekly limits}}",
              },
              { limit: g },
            )),
            (c[8] = j),
            (c[9] = g),
            (c[10] = t))
          : (t = c[10]),
        c[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)("th", {
              className: "px-4 py-2 text-start font-medium",
              scope: "col",
              children: (0, a.jsx)(d.A, {
                id: "consumerAnalyticsPreview.limitHistory.period",
                defaultMessage: "Period",
              }),
            })),
            (c[11] = s))
          : (s = c[11]),
        c[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)("thead", {
              className: "bg-surface-secondary/92 text-secondary",
              children: (0, a.jsxs)("tr", {
                children: [
                  s,
                  (0, a.jsx)("th", {
                    className: "px-4 py-2 text-end font-medium",
                    scope: "col",
                    children: (0, a.jsx)(d.A, {
                      id: "consumerAnalyticsPreview.limitHistory.used",
                      defaultMessage: "% of limit used",
                    }),
                  }),
                ],
              }),
            })),
            (c[12] = i))
          : (i = c[12]),
        c[13] !== m || c[14] !== g || c[15] !== x || c[16] !== k || c[17] !== f || c[18] !== y || c[19] !== p
          ? ((l = p?.map((e) =>
              (0, a.jsx)(
                tt,
                {
                  period: e,
                  asOf: f.asOf,
                  limit: g,
                  breakdown: m,
                  expanded: y === e.id,
                  onToggle: () => x(y === e.id ? null : e.id),
                  reduceMotion: k,
                },
                e.id,
              ),
            )),
            (c[13] = m),
            (c[14] = g),
            (c[15] = x),
            (c[16] = k),
            (c[17] = f),
            (c[18] = y),
            (c[19] = p),
            (c[20] = l))
          : (l = c[20]),
        c[21] !== l ? ((o = (0, a.jsx)("tbody", { children: l })), (c[21] = l), (c[22] = o)) : (o = c[22]),
        c[23] !== t || c[24] !== o
          ? ((u = (0, a.jsxs)("table", { className: "w-full text-xs leading-4", "aria-label": t, children: [i, o] })),
            (c[23] = t),
            (c[24] = o),
            (c[25] = u))
          : (u = c[25]),
        u
      )
    }
    function ty(e) {
      let t,
        s = (0, n.c)(5),
        { isActive: i, isPolling: l, reduceMotion: o, scope: r } = e,
        d = void 0 === l || l,
        u = (0, c.As)()
      if (!(0, b.Zj)("business" !== (void 0 === r ? "consumer" : r) || "1014047933")) return null
      let g = `${u.accountId}:${u.userId}`
      return (
        s[0] !== i || s[1] !== d || s[2] !== o || s[3] !== g
          ? ((t = (0, a.jsx)(tm, { isActive: i, isPolling: d, reduceMotion: o }, g)),
            (s[0] = i),
            (s[1] = d),
            (s[2] = o),
            (s[3] = g),
            (s[4] = t))
          : (t = s[4]),
        t
      )
    }
    var tx = s("dbK8"),
      tb = s("DnKW"),
      tv = s("T1PX")
    function tk(e) {
      let t,
        s = (0, n.c)(2),
        { metric: i } = e
      return (
        s[0] !== i
          ? ((t = (0, a.jsx)(d.A, {
              id: "consumerUsage.chats.metric",
              defaultMessage:
                "{metric, select, five_hour_limit_percent {% of 5h limit} weekly_limit_percent {% of weekly limit} other {Credits used}}",
              values: { metric: i },
            })),
            (s[0] = i),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    function tj(e) {
      let t,
        s = (0, n.c)(5),
        { value: i, metric: l } = e
      if (null == i) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, { id: "consumerUsage.chats.unavailable", defaultMessage: "-" })), (s[0] = e))
            : (e = s[0]),
          e
        )
      }
      let o = "balance_usage_credits" === l,
        r = o ? i : i / 100,
        u = o ? "decimal" : "percent",
        c = 0 !== i && 0.01 > Math.abs(i) ? 2 : void 0
      return (
        s[1] !== r || s[2] !== u || s[3] !== c
          ? ((t = (0, a.jsx)(_.Gr, { value: r, style: u, maximumFractionDigits: 2, maximumSignificantDigits: c })),
            (s[1] = r),
            (s[2] = u),
            (s[3] = c),
            (s[4] = t))
          : (t = s[4]),
        t
      )
    }
    function tw(e) {
      let t,
        s = (0, n.c)(3),
        { row: i, metric: l } = e
      return (
        s[0] !== l || s[1] !== i
          ? ((t = (0, a.jsx)("div", {
              className: "flex min-w-0 flex-col gap-3 text-sm leading-5 font-normal select-none",
              children: (0, a.jsx)("dl", {
                className:
                  "grid w-fit max-w-full grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-1.5 @lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)]",
                children: ["model", "reasoning_effort", "speed"].map((e) => {
                  let t = (function (e, t, s) {
                    if (null == e || "unavailable" === e.data_status) return []
                    let a = null == e[s] ? null : Number(e[s]),
                      n = new Map()
                    for (let a of e.groups) {
                      let e = a[t],
                        i = null == a[s] ? null : Number(a[s]),
                        l = n.get(e)
                      n.set(e, null == i || (n.has(e) && null == l) ? null : (l ?? 0) + i)
                    }
                    return [...n]
                      .map(([e, t]) => ({ value: e, share: null != a && a > 0 && null != t ? t / a : null }))
                      .sort((e, t) => (null == e.share ? +(null != t.share) : null == t.share ? -1 : t.share - e.share))
                  })(i.usage, e, l)
                  return (0, a.jsxs)(
                    "div",
                    {
                      className: "col-span-full grid grid-cols-subgrid items-baseline",
                      children: [
                        (0, a.jsx)("dt", {
                          className: "w-16 text-xs leading-5 text-secondary",
                          children: (0, a.jsx)(d.A, {
                            id: "consumerUsage.chats.breakdownDimension",
                            defaultMessage:
                              "{dimension, select, model {Model} reasoning_effort {Effort} other {Speed}}",
                            values: { dimension: e },
                          }),
                        }),
                        (0, a.jsx)("dd", {
                          className: "col-start-2 -col-end-1 grid min-w-0 grid-cols-subgrid items-baseline gap-y-1.5",
                          children:
                            0 === t.length
                              ? (0, a.jsx)("span", {
                                  className: "text-secondary",
                                  children: (0, a.jsx)(d.A, {
                                    id: "consumerUsage.chats.breakdownUnavailable",
                                    defaultMessage: "Not available",
                                  }),
                                })
                              : t.map((s) =>
                                  (0, a.jsxs)(
                                    "span",
                                    {
                                      className:
                                        "inline-flex min-w-0 flex-wrap items-baseline gap-x-1.5 justify-self-start wrap-anywhere",
                                      children: [
                                        (0, a.jsx)(W.hT, { dimension: e, value: s.value }),
                                        1 === t.length && 1 === s.share
                                          ? null
                                          : (0, a.jsx)("span", {
                                              className: "text-secondary tabular-nums",
                                              children:
                                                null == s.share
                                                  ? (0, a.jsx)(d.A, {
                                                      id: "consumerUsage.chats.unavailable",
                                                      defaultMessage: "-",
                                                    })
                                                  : (0, a.jsx)(_.Gr, {
                                                      value: s.share,
                                                      style: "percent",
                                                      maximumFractionDigits: 0,
                                                    }),
                                            }),
                                      ],
                                    },
                                    JSON.stringify(s.value),
                                  ),
                                ),
                        }),
                      ],
                    },
                    e,
                  )
                }),
              }),
            })),
            (s[0] = l),
            (s[1] = i),
            (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    let tM = ["five_hour_limit_percent", "weekly_limit_percent", "balance_usage_credits"]
    var t_ = s("CpsU"),
      tA = s.n(t_)
    let tC = (0, k.vU)(S.u, ({ accountId: e, userId: t, threads: s }, { scope: a }) => {
      let n = s.filter((e) => !(0, w.I3)(e)).sort((e, t) => t.updatedAt - e.updatedAt || e.id.localeCompare(t.id)),
        i = n.slice(0, 100)
      return {
        enabled: s.length > 0,
        queryKey: [
          "consumer-task-usage-v2",
          e,
          t,
          N.fI,
          i.map(({ id: e, createdAt: t }) => [e, t]).sort(([e], [t]) => e.localeCompare(t)),
          n.length > i.length,
        ],
        queryFn: async ({ signal: e }) => {
          let t = i.map(({ id: e }) => (0, j.JXB)(e))
          e.throwIfAborted()
          let s = 0 === t.length ? [] : await (0, E.V)(a, N.fI).getKnownSubagentDescendantIds(t)
          e.throwIfAborted()
          let l = [],
            o = [],
            r = 0,
            d = new Set()
          for (let [e, t] of i.entries()) {
            let a = s[e]
            if (a.length >= 1e3) continue
            let n = [t.id, ...a]
            if (n.some((e) => d.has(e))) throw Error("Task usage groups overlap")
            ;(n.forEach((e) => d.add(e)),
              r + n.length > 1e3 && (l.push(o), (o = []), (r = 0)),
              o.push({
                thread_id: t.id,
                created_at:
                  Number.isFinite(t.createdAt) && t.createdAt > 0 ? new Date(1e3 * t.createdAt).toISOString() : null,
                descendant_thread_ids: a,
              }),
              (r += n.length))
          }
          o.length > 0 && l.push(o)
          let u = []
          for (let t of tA()(l, 2)) {
            e.throwIfAborted()
            let s = await Promise.all(
              t.map((t) =>
                tr.CodexRequest.safePost("/wham/usage/thread_usage/query_v2", {
                  requestBody: { threads: t },
                  signal: e,
                }),
              ),
            )
            u.push(...s)
          }
          let c = new Map(u.flatMap((e) => e.threads.map((e) => [e.thread_id, e]))),
            g = u.map((e) => e.data_as_of)
          return {
            isTruncated: i.length < n.length,
            dataAsOf: g.every((e) => null != e) ? (g.sort((e, t) => Date.parse(e) - Date.parse(t))[0] ?? null) : null,
            rows: i.map((e) => ({ thread: e, usage: c.get(e.id) ?? null })),
          }
        },
        retry: !1,
        staleTime: O.D.FIVE_MINUTES,
        refetchInterval: O.D.FIVE_MINUTES,
      }
    })
    var tS = s("EJne")
    let tU = (0, k.vU)(S.u, ({ accountId: e, userId: t, threadIds: s }) => ({
      queryKey: ["work-usage-conversations", e, t, s],
      enabled: s.length > 0,
      queryFn: async ({ signal: e }) =>
        Object.fromEntries(
          await (0, tS.T)(s, 10, async (t) =>
            Object.entries(
              await tr.Kd.safePost("/conversations/by-work-thread", { requestBody: { thread_ids: t }, signal: e }),
            ),
          ),
        ),
      retry: !1,
      staleTime: O.D.ONE_MINUTE,
    }))
    function tI(e) {
      let t,
        s,
        i,
        l = (0, n.c)(18),
        { accountId: r, isPolling: d, userId: u } = e,
        c = void 0 === d || d,
        [g, m] = (0, o.useState)(!1)
      l[0] !== r || l[1] !== u ? ((t = { accountId: r, userId: u }), (l[0] = r), (l[1] = u), (l[2] = t)) : (t = l[2])
      let h = c || !g
      l[3] !== h ? ((s = { enabled: h }), (l[3] = h), (l[4] = s)) : (s = l[4])
      let { data: f, isPending: p, isError: y, isSuccess: x, refetch: b } = (0, k._U)(H, t, s)
      if ((!g && (x || y) && m(!0), p || y)) {
        let e, t, s
        return (
          l[5] !== y || l[6] !== p ? ((e = tO(y, p)), (l[5] = y), (l[6] = p), (l[7] = e)) : (e = l[7]),
          l[8] !== b ? ((t = () => void b()), (l[8] = b), (l[9] = t)) : (t = l[9]),
          l[10] !== e || l[11] !== t
            ? ((s = (0, a.jsx)(tN, { rows: void 0, status: e, onRetry: t })), (l[10] = e), (l[11] = t), (l[12] = s))
            : (s = l[12]),
          s
        )
      }
      return (
        l[13] !== r || l[14] !== c || l[15] !== f || l[16] !== u
          ? ((i = (0, a.jsx)(tT, { isPolling: c, accountId: r, userId: u, threads: f })),
            (l[13] = r),
            (l[14] = c),
            (l[15] = f),
            (l[16] = u),
            (l[17] = i))
          : (i = l[17]),
        i
      )
    }
    function tT(e) {
      let t,
        s,
        i,
        l,
        r,
        d,
        u,
        c = (0, n.c)(22),
        { accountId: g, isPolling: m, userId: h, threads: f } = e,
        [p, y] = (0, o.useState)(!1)
      c[0] !== g || c[1] !== f || c[2] !== h
        ? ((t = { accountId: g, userId: h, threads: f }), (c[0] = g), (c[1] = f), (c[2] = h), (c[3] = t))
        : (t = c[3])
      let x = m || !p
      c[4] !== x ? ((s = { enabled: x }), (c[4] = x), (c[5] = s)) : (s = c[5])
      let { data: b, isPending: v, isError: j, isSuccess: w, refetch: M } = (0, k._U)(tC, t, s)
      ;(!p && (w || j) && y(!0),
        c[6] !== g || c[7] !== h ? ((i = { accountId: g, userId: h }), (c[6] = g), (c[7] = h), (c[8] = i)) : (i = c[8]),
        c[9] !== b?.rows || c[10] !== f.length
          ? ((l = 0 === f.length ? [] : b?.rows), (c[9] = b?.rows), (c[10] = f.length), (c[11] = l))
          : (l = c[11]))
      let _ = f.length > 0 && v
      return (
        c[12] !== j || c[13] !== _ ? ((r = tO(j, _)), (c[12] = j), (c[13] = _), (c[14] = r)) : (r = c[14]),
        c[15] !== M ? ((d = () => void M()), (c[15] = M), (c[16] = d)) : (d = c[16]),
        c[17] !== i || c[18] !== l || c[19] !== r || c[20] !== d
          ? ((u = (0, a.jsx)(tN, { identity: i, rows: l, status: r, onRetry: d })),
            (c[17] = i),
            (c[18] = l),
            (c[19] = r),
            (c[20] = d),
            (c[21] = u))
          : (u = c[21]),
        u
      )
    }
    function tN(e) {
      let t,
        s,
        i,
        l,
        r,
        u,
        c,
        g = (0, n.c)(28),
        { rows: m, status: h, onRetry: f, defaultExpandedThreadId: p, identity: b } = e,
        v = (0, o.useId)(),
        [k, j] = (0, o.useState)(!1),
        [w, M] = (0, o.useState)("weekly_limit_percent")
      if (g[0] !== m || g[1] !== w) {
        let e
        ;(g[4] !== m
          ? ((e = (e) =>
              "balance_usage_credits" === e ||
              m?.some((t) => {
                let { usage: s } = t
                return null != tR(s, e)
              })),
            (g[4] = m),
            (g[5] = e))
          : (e = g[5]),
          (s = (t = tM.filter(e)).includes(w) ? w : (t[0] ?? "balance_usage_credits")),
          (g[0] = m),
          (g[1] = w),
          (g[2] = t),
          (g[3] = s))
      } else ((t = g[2]), (s = g[3]))
      let _ = s
      g[6] !== _ || g[7] !== m
        ? ((i = m?.slice().sort((e, t) => {
            let s = tR(e.usage, _),
              a = tR(t.usage, _)
            return null == s ? +(null != a) : null == a ? -1 : a - s
          })),
          (g[6] = _),
          (g[7] = m),
          (g[8] = i))
        : (i = g[8])
      let C = i
      return (
        g[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(y.X.Header, {
              title: (0, a.jsx)(d.A, { id: "consumerUsage.chats.title", defaultMessage: "Top chats" }),
              subtitle: (0, a.jsx)(d.A, {
                id: "consumerUsage.chats.recentDescription",
                defaultMessage: "Compare each chat\u2019s plan and credit usage",
              }),
            })),
            (g[9] = l))
          : (l = g[9]),
        g[10] !== p ||
        g[11] !== b ||
        g[12] !== _ ||
        g[13] !== t ||
        g[14] !== f ||
        g[15] !== k ||
        g[16] !== C ||
        g[17] !== h ||
        g[18] !== v
          ? ((r = (0, a.jsx)(x.t, {
              children: (0, a.jsx)(tP, {
                id: v,
                identity: b,
                rows: C,
                status: h,
                onRetry: f,
                metric: _,
                metrics: t,
                setMetric: M,
                showAll: k,
                defaultExpandedThreadId: p,
              }),
            })),
            (g[10] = p),
            (g[11] = b),
            (g[12] = _),
            (g[13] = t),
            (g[14] = f),
            (g[15] = k),
            (g[16] = C),
            (g[17] = h),
            (g[18] = v),
            (g[19] = r))
          : (r = g[19]),
        g[20] !== m || g[21] !== k || g[22] !== h || g[23] !== v
          ? ((u =
              "ready" === h && null != m && m.length > 5
                ? (0, a.jsx)(A.$, {
                    className: "self-start",
                    "aria-controls": v,
                    "aria-expanded": k,
                    color: "secondary",
                    size: "compact",
                    onClick: () => j(!k),
                    children: (0, a.jsx)(d.A, {
                      id: "consumerAnalyticsPreview.chats.toggleRows",
                      defaultMessage: "{expanded, select, yes {Show less} other {Show more}}",
                      values: { expanded: k ? "yes" : "no" },
                    }),
                  })
                : null),
            (g[20] = m),
            (g[21] = k),
            (g[22] = h),
            (g[23] = v),
            (g[24] = u))
          : (u = g[24]),
        g[25] !== r || g[26] !== u
          ? ((c = (0, a.jsxs)(y.X, {
              id: "consumer-top-chats",
              children: [l, (0, a.jsxs)(y.X.Content, { className: "gap-3", children: [r, u] })],
            })),
            (g[25] = r),
            (g[26] = u),
            (g[27] = c))
          : (c = g[27]),
        c
      )
    }
    function tP(e) {
      let t,
        s,
        i,
        r,
        u,
        c,
        g,
        m,
        f = (0, n.c)(32),
        {
          id: p,
          identity: y,
          rows: x,
          status: b,
          onRetry: v,
          metric: j,
          metrics: w,
          setMetric: M,
          showAll: _,
          defaultExpandedThreadId: C,
        } = e,
        S = (0, o.useId)(),
        T = (0, tv.I)(),
        [N, P] = (0, o.useState)(C ?? null),
        D = x?.slice(0, _ ? void 0 : 5),
        L = (D ?? []).filter(tE).map(tD).sort(),
        { data: E } = (0, k._U)(tU, {
          accountId: y?.accountId ?? "",
          userId: y?.userId ?? "",
          threadIds: null == y || "ready" !== b ? [] : L,
        })
      if ((null == N || ("ready" === b && D?.some((e) => e.thread.id === N)) || P(null), "loading" === b)) {
        let e
        return (
          f[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(U.u, {
                children: (0, a.jsx)(d.A, {
                  id: "consumerAnalyticsPreview.chats.loading",
                  defaultMessage: "Loading chat usage\u2026",
                }),
              })),
              (f[0] = e))
            : (e = f[0]),
          e
        )
      }
      if ("error" === b) {
        let e, t, s
        return (
          f[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, {
                id: "consumerAnalyticsPreview.chats.error",
                defaultMessage: "Couldn't load chat usage",
              })),
              (f[1] = e))
            : (e = f[1]),
          f[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(d.A, { id: "consumerAnalyticsPreview.chats.retry", defaultMessage: "Retry" })),
              (f[2] = t))
            : (t = f[2]),
          f[3] !== v
            ? ((s = (0, a.jsx)(I.ic, {
                label: e,
                control: (0, a.jsx)(A.$, { color: "secondary", size: "compact", onClick: v, children: t }),
              })),
              (f[3] = v),
              (f[4] = s))
            : (s = f[4]),
          s
        )
      }
      if (null == x || 0 === x.length) {
        let e
        return (
          f[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.W, {
                layout: "settings-row",
                children: (0, a.jsx)(d.A, {
                  id: "consumerUsage.chats.empty",
                  defaultMessage: "No recent chats on this device",
                }),
              })),
              (f[5] = e))
            : (e = f[5]),
          e
        )
      }
      if (
        (f[6] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)("col", {})), (f[6] = t)) : (t = f[6]),
        f[7] !== w)
      ) {
        let e
        ;(f[9] !== w.length
          ? ((e = (e) =>
              (0, a.jsx)(
                "col",
                {
                  className: (0, l.A)(3 === w.length && "w-1/6", 2 === w.length && "w-1/4", 1 === w.length && "w-1/3"),
                },
                e,
              )),
            (f[9] = w.length),
            (f[10] = e))
          : (e = f[10]),
          (s = w.map(e)),
          (f[7] = w),
          (f[8] = s))
      } else s = f[8]
      if (
        (f[11] !== s ? ((i = (0, a.jsxs)("colgroup", { children: [t, s] })), (f[11] = s), (f[12] = i)) : (i = f[12]),
        f[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)("th", {
              className: "py-2 ps-10 pe-4 text-start font-normal",
              scope: "col",
              children: (0, a.jsx)(d.A, { id: "consumerAnalyticsPreview.chats.chat", defaultMessage: "Chat" }),
            })),
            (f[13] = r))
          : (r = f[13]),
        f[14] !== S || f[15] !== j || f[16] !== w || f[17] !== M)
      ) {
        let e
        ;(f[19] !== S || f[20] !== j || f[21] !== M
          ? ((e = (e) =>
              (0, a.jsx)(
                "th",
                {
                  className: "py-2 ps-2 pe-6 text-end font-normal",
                  scope: "col",
                  "aria-labelledby": `${S}-${e}`,
                  "aria-sort": e === j ? "descending" : "none",
                  children: (0, a.jsx)("div", {
                    className: "flex justify-end",
                    children: (0, a.jsx)(A.$, {
                      color: "ghostMuted",
                      size: "inline",
                      onClick: () => M(e),
                      children: (0, a.jsx)("span", {
                        id: `${S}-${e}`,
                        className: "text-end",
                        children: (0, a.jsx)(tk, { metric: e }),
                      }),
                    }),
                  }),
                },
                e,
              )),
            (f[19] = S),
            (f[20] = j),
            (f[21] = M),
            (f[22] = e))
          : (e = f[22]),
          (u = w.map(e)),
          (f[14] = S),
          (f[15] = j),
          (f[16] = w),
          (f[17] = M),
          (f[18] = u))
      } else u = f[18]
      f[23] !== u
        ? ((c = (0, a.jsx)("thead", {
            className: "text-xs leading-5 text-secondary",
            children: (0, a.jsxs)("tr", { children: [r, u] }),
          })),
          (f[23] = u),
          (f[24] = c))
        : (c = f[24])
      let R = D?.map((e) =>
        (0, a.jsx)(
          tL,
          {
            row: e,
            workConversation: E?.[e.thread.id],
            metric: j,
            metrics: w,
            expanded: e.thread.id === N,
            onToggle: () => P(e.thread.id === N ? null : e.thread.id),
            reduceMotion: T,
          },
          e.thread.id,
        ),
      )
      return (
        f[25] !== R ? ((g = (0, a.jsx)("tbody", { children: R })), (f[25] = R), (f[26] = g)) : (g = f[26]),
        f[27] !== p || f[28] !== g || f[29] !== i || f[30] !== c
          ? ((m = (0, a.jsx)("div", {
              className: "@container min-w-0 overflow-x-auto",
              children: (0, a.jsxs)("table", {
                id: p,
                className: "w-full text-sm leading-5 font-normal",
                children: [i, c, g],
              }),
            })),
            (f[27] = p),
            (f[28] = g),
            (f[29] = i),
            (f[30] = c),
            (f[31] = m))
          : (m = f[31]),
        m
      )
    }
    function tD(e) {
      let { thread: t } = e
      return t.id
    }
    function tL(e) {
      let t,
        s,
        i,
        r,
        u,
        c,
        g,
        h,
        f,
        p,
        y,
        x,
        b,
        v,
        w,
        _,
        S,
        U,
        I,
        T,
        D,
        E,
        R,
        O,
        H = (0, n.c)(80),
        { row: W, workConversation: F, metric: $, metrics: K, expanded: z, onToggle: X, reduceMotion: q } = e,
        B = (0, L.M0)(),
        G = (0, o.useId)(),
        [V, Z] = (0, o.useState)()
      H[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            Z((0, e9.q)(e).height)
          }),
          (H[0] = t))
        : (t = H[0])
      let Q = (0, te.wY)(t)
      H[1] !== W ? ((s = tE(W)), (H[1] = W), (H[2] = s)) : (s = H[2])
      let Y = s
      H[3] !== Y || H[4] !== W
        ? ((i = Y ? null : { hostId: N.fI, threadId: (0, j.JXB)(W.thread.id) }), (H[3] = Y), (H[4] = W), (H[5] = i))
        : (i = H[5])
      let J = (0, k._U)(P.e, i)
      H[6] !== Y || H[7] !== J || H[8] !== W || H[9] !== F?.title
        ? ((r = Y ? F?.title : (J ?? (0, M.Vm)(W.thread, M.wp))),
          (H[6] = Y),
          (H[7] = J),
          (H[8] = W),
          (H[9] = F?.title),
          (H[10] = r))
        : (r = H[10])
      let ee = r
      H[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = (0, a.jsxs)(a.Fragment, {
            children: [
              (0, a.jsx)(d.A, { id: "consumerUsage.chats.openInChat", defaultMessage: "Open chat" }),
              (0, a.jsx)(eV.$XR, {}),
            ],
          })),
          (H[11] = u))
        : (u = H[11])
      let et = u,
        es = z ? "bg-text/3" : "hover:bg-secondary-ghost-hover has-[:focus-visible]:bg-secondary-ghost-hover"
      H[12] !== es
        ? ((c = (0, l.A)("group cursor-interaction border-t border-default", es)), (H[12] = es), (H[13] = c))
        : (c = H[13])
      let ea = `${G}-trigger`,
        en = `${G}-details`,
        ei = `${G}-title`,
        el = z && "rotate-90",
        eo = q && "transition-none"
      ;(H[14] !== el || H[15] !== eo
        ? ((g = (0, l.A)("shrink-0 text-secondary transition-transform duration-relaxed ease-enter-snappy", el, eo)),
          (H[14] = el),
          (H[15] = eo),
          (H[16] = g))
        : (g = H[16]),
        H[17] !== g
          ? ((h = (0, a.jsx)(m.I, { className: g, asset: eB, focusable: "false" })), (H[17] = g), (H[18] = h))
          : (h = H[18]))
      let er = `${G}-title`
      if (
        (H[19] !== ee
          ? ((f = ee || (0, a.jsx)(d.A, { id: "consumerUsage.chats.untitled", defaultMessage: "Untitled chat" })),
            (H[19] = ee),
            (H[20] = f))
          : (f = H[20]),
        H[21] !== er || H[22] !== f
          ? ((p = (0, a.jsx)(C.E, { id: er, className: "min-w-0 flex-1", animateOnGroupHover: !0, children: f })),
            (H[21] = er),
            (H[22] = f),
            (H[23] = p))
          : (p = H[23]),
        H[24] !== z || H[25] !== ei || H[26] !== h || H[27] !== p || H[28] !== ea || H[29] !== en
          ? ((y = (0, a.jsx)("th", {
              className: "max-w-0 px-4 py-2.5 text-start font-normal text-default",
              scope: "row",
              children: (0, a.jsxs)(A.$, {
                id: ea,
                className: "w-full gap-2 text-start",
                "aria-controls": en,
                "aria-expanded": z,
                "aria-labelledby": ei,
                color: "ghostMuted",
                focusRing: "inset",
                size: "inline",
                children: [h, p],
              }),
            })),
            (H[24] = z),
            (H[25] = ei),
            (H[26] = h),
            (H[27] = p),
            (H[28] = ea),
            (H[29] = en),
            (H[30] = y))
          : (y = H[30]),
        H[31] !== K || H[32] !== W)
      ) {
        let e
        ;(H[34] !== W
          ? ((e = (e) =>
              (0, a.jsx)(
                "td",
                {
                  className: "py-2.5 ps-2 pe-6 text-end tabular-nums",
                  children: (0, a.jsx)(tj, { value: tR(W.usage, e), metric: e }),
                },
                e,
              )),
            (H[34] = W),
            (H[35] = e))
          : (e = H[35]),
          (x = K.map(e)),
          (H[31] = K),
          (H[32] = W),
          (H[33] = x))
      } else x = H[33]
      H[36] !== X || H[37] !== y || H[38] !== x || H[39] !== c
        ? ((b = (0, a.jsxs)("tr", { className: c, onClick: X, children: [y, x] })),
          (H[36] = X),
          (H[37] = y),
          (H[38] = x),
          (H[39] = c),
          (H[40] = b))
        : (b = H[40])
      let ed = !z,
        eu = K.length + 1,
        ec = `${G}-details`,
        eg = z ? "opacity-100" : "opacity-0",
        em = q && "transition-none"
      H[41] !== eg || H[42] !== em
        ? ((v = (0, l.A)("overflow-hidden transition-opacity duration-basic ease-out", eg, em)),
          (H[41] = eg),
          (H[42] = em),
          (H[43] = v))
        : (v = H[43])
      let eh = `${G}-title`,
        ef = !z,
        ey = !z,
        ex = z ? (V ?? "auto") : 0
      H[44] !== ex ? ((w = { height: ex }), (H[44] = ex), (H[45] = w)) : (w = H[45])
      let eb = 0.3 * !q
      return (
        H[46] !== eb ? ((_ = { duration: eb, ease: ep.Wu }), (H[46] = eb), (H[47] = _)) : (_ = H[47]),
        H[48] !== $ || H[49] !== W
          ? ((S = (0, a.jsx)(tw, { row: W, metric: $ })), (H[48] = $), (H[49] = W), (H[50] = S))
          : (S = H[50]),
        H[51] !== F
          ? ((U =
              null != F
                ? (0, a.jsx)(A.z, {
                    className: "underline-offset-2 hover:underline focus-visible:underline",
                    color: "ghostMuted",
                    size: "inline",
                    to: `/c/${F.conversation_id}`,
                    children: et,
                  })
                : null),
            (H[51] = F),
            (H[52] = U))
          : (U = H[52]),
        H[53] !== Y || H[54] !== B || H[55] !== W
          ? ((I = Y
              ? null
              : (0, a.jsx)(A.$, {
                  className: "underline-offset-2 hover:underline focus-visible:underline",
                  color: "ghostMuted",
                  size: "inline",
                  onClick: () => B((0, j.JXB)(W.thread.id), N.fI),
                  children: et,
                })),
            (H[53] = Y),
            (H[54] = B),
            (H[55] = W),
            (H[56] = I))
          : (I = H[56]),
        H[57] !== Q || H[58] !== S || H[59] !== U || H[60] !== I
          ? ((T = (0, a.jsxs)("div", {
              ref: Q,
              className: "flex flex-col items-start gap-3 ps-10 pe-6 pt-1.5 pb-4",
              children: [S, U, I],
            })),
            (H[57] = Q),
            (H[58] = S),
            (H[59] = U),
            (H[60] = I),
            (H[61] = T))
          : (T = H[61]),
        H[62] !== ec ||
        H[63] !== v ||
        H[64] !== eh ||
        H[65] !== ef ||
        H[66] !== ey ||
        H[67] !== w ||
        H[68] !== _ ||
        H[69] !== T
          ? ((D = (0, a.jsx)(eU.P.section, {
              id: ec,
              className: v,
              "aria-labelledby": eh,
              "aria-hidden": ef,
              inert: ey,
              animate: w,
              initial: !1,
              transition: _,
              children: T,
            })),
            (H[62] = ec),
            (H[63] = v),
            (H[64] = eh),
            (H[65] = ef),
            (H[66] = ey),
            (H[67] = w),
            (H[68] = _),
            (H[69] = T),
            (H[70] = D))
          : (D = H[70]),
        H[71] !== eu || H[72] !== D
          ? ((E = (0, a.jsx)("td", { className: "p-0", colSpan: eu, children: D })),
            (H[71] = eu),
            (H[72] = D),
            (H[73] = E))
          : (E = H[73]),
        H[74] !== ed || H[75] !== E
          ? ((R = (0, a.jsx)("tr", { className: "bg-text/3", "aria-hidden": ed, children: E })),
            (H[74] = ed),
            (H[75] = E),
            (H[76] = R))
          : (R = H[76]),
        H[77] !== b || H[78] !== R
          ? ((O = (0, a.jsxs)(a.Fragment, { children: [b, R] })), (H[77] = b), (H[78] = R), (H[79] = O))
          : (O = H[79]),
        O
      )
    }
    function tE({ thread: e }) {
      return (0, tb.j)(e.originator, (0, tx.C)(N.fI))
    }
    function tR(e, t) {
      return null == e || "unavailable" === e.data_status || null == e[t] ? null : Number(e[t])
    }
    function tO(e, t) {
      return e ? "error" : t ? "loading" : "ready"
    }
    function tH(e) {
      let t,
        s,
        i,
        l,
        u,
        c,
        g,
        m,
        h,
        f,
        x,
        b,
        v,
        k,
        j,
        w,
        M = (0, n.c)(50),
        { enabled: _, isPolling: A, reduceMotion: C } = e,
        S = void 0 === A || A,
        U = (0, r.A)(),
        [I, T] = (0, o.useState)(7),
        [N, P] = (0, o.useState)("product"),
        [D, L] = (0, o.useState)()
      M[0] !== N || M[1] !== I || M[2] !== _ || M[3] !== S
        ? ((t = { isPolling: S, balanceUnit: "usd", breakdown: N, days: I, enabled: _, scope: "workspace" }),
          (M[0] = N),
          (M[1] = I),
          (M[2] = _),
          (M[3] = S),
          (M[4] = t))
        : (t = M[4])
      let { data: E, isError: R, isLoading: O, refetch: H } = (0, p.X6)(t)
      M[5] !== D?.data || M[6] !== D?.data.some
        ? ((s = D?.data.some(t$)), (M[5] = D?.data), (M[6] = D?.data.some), (M[7] = s))
        : (s = M[7])
      let W = s,
        F = O && !R && !!W,
        $ = F ? D : E,
        K = $?.dataFreshnessTimestamp
      ;(M[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (0, a.jsx)(d.A, { id: "settings.usage.billing.spend.history.title", defaultMessage: "Spend history" })),
          (M[8] = i))
        : (i = M[8]),
        M[9] !== U || M[10] !== K
          ? ((l =
              null == K
                ? (0, a.jsx)(d.A, {
                    id: "settings.usage.billing.spend.history.subtitle",
                    defaultMessage: "Track spend in USD over time",
                  })
                : (0, a.jsx)(d.A, {
                    id: "settings.usage.billing.spend.history.subtitle.updated",
                    defaultMessage: "Track spend in USD over time. Updated {date}",
                    values: { date: B(K, U) },
                  })),
            (M[9] = U),
            (M[10] = K),
            (M[11] = l))
          : (l = M[11]),
        M[12] !== U
          ? ((u = U.formatMessage({
              id: "settings.usage.billing.spend.history.periodLabel",
              defaultMessage: "Spend history time range",
            })),
            (M[12] = U),
            (M[13] = u))
          : (u = M[13]),
        M[14] !== $
          ? ((c = (e) => {
              ;(L($), T(e))
            }),
            (M[14] = $),
            (M[15] = c))
          : (c = M[15]),
        M[16] !== I || M[17] !== u || M[18] !== c
          ? ((g = (0, a.jsx)(G.tS, { ariaLabel: u, days: I, onChange: c })),
            (M[16] = I),
            (M[17] = u),
            (M[18] = c),
            (M[19] = g))
          : (g = M[19]),
        M[20] !== U
          ? ((m = U.formatMessage({
              id: "settings.usage.billing.spend.history.breakdownLabel",
              defaultMessage: "Group spend history",
            })),
            (M[20] = U),
            (M[21] = m))
          : (m = M[21]),
        M[22] !== $
          ? ((h = (e) => {
              ;(L($?.data.some(tW) ? void 0 : $), P(e))
            }),
            (M[22] = $),
            (M[23] = h))
          : (h = M[23]),
        M[24] !== N || M[25] !== h || M[26] !== m
          ? ((f = (0, a.jsx)(G.Sv, { ariaLabel: m, breakdown: N, scope: "workspace", onChange: h })),
            (M[24] = N),
            (M[25] = h),
            (M[26] = m),
            (M[27] = f))
          : (f = M[27]),
        M[28] !== f || M[29] !== g
          ? ((x = (0, a.jsxs)("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [g, f] })),
            (M[28] = f),
            (M[29] = g),
            (M[30] = x))
          : (x = M[30]),
        M[31] !== x || M[32] !== l
          ? ((b = (0, a.jsx)(y.X.Header, { actionsAlignment: "end", title: i, subtitle: l, actions: x })),
            (M[31] = x),
            (M[32] = l),
            (M[33] = b))
          : (b = M[33]))
      let z = null != D && !W
      return (
        M[34] !== H
          ? ((v = () => {
              H()
            }),
            (M[34] = H),
            (M[35] = v))
          : (v = M[35]),
        M[36] !== R || M[37] !== O || M[38] !== F || M[39] !== C || M[40] !== z || M[41] !== v
          ? ((k = { isError: R, isLoading: O, isUpdating: F, preserveEmptyLayout: z, reduceMotion: C, onRetry: v }),
            (M[36] = R),
            (M[37] = O),
            (M[38] = F),
            (M[39] = C),
            (M[40] = z),
            (M[41] = v),
            (M[42] = k))
          : (k = M[42]),
        M[43] !== N || M[44] !== $ || M[45] !== k
          ? ((j = (0, a.jsx)(y.X.Content, {
              children: (0, a.jsx)(eL, {
                breakdown: N,
                data: $,
                hideTotal: !0,
                scope: "workspace",
                status: k,
                unit: "usd",
              }),
            })),
            (M[43] = N),
            (M[44] = $),
            (M[45] = k),
            (M[46] = j))
          : (j = M[46]),
        M[47] !== b || M[48] !== j
          ? ((w = (0, a.jsxs)(y.X, { children: [b, j] })), (M[47] = b), (M[48] = j), (M[49] = w))
          : (w = M[49]),
        w
      )
    }
    function tW(e) {
      let { values: t } = e
      return Object.values(t).some(tF)
    }
    function tF(e) {
      return 0 !== e
    }
    function t$(e) {
      let { values: t } = e
      return Object.values(t).some(tK)
    }
    function tK(e) {
      return 0 !== e
    }
    function tz(e) {
      let t,
        s,
        u,
        v,
        k,
        j,
        w,
        M,
        _,
        A,
        C,
        S,
        U,
        I,
        T,
        N,
        P,
        D,
        L,
        E,
        R,
        O,
        H,
        W,
        $,
        K,
        z,
        X,
        q,
        Z,
        et,
        es,
        ea,
        ei,
        el,
        eo,
        er,
        ed,
        eu,
        ec,
        eg,
        em,
        eh,
        ef,
        ep,
        ey,
        ex,
        eb,
        ev,
        ek,
        ej,
        ew,
        eM = (0, n.c)(357),
        {
          showUnifiedUsage: e_,
          canViewCreditSettings: eA,
          isUsdWorkspace: eC,
          isPolling: eS,
          reduceMotion: eU,
          scope: eI,
          workspaceTaskUsage: eT,
        } = e,
        eN = void 0 !== e_ && e_,
        eP = void 0 === eA || eA,
        eD = void 0 !== eC && eC,
        eL = void 0 === eS || eS,
        eE = void 0 !== eU && eU,
        eR = void 0 === eI ? "workspace" : eI,
        eO = (0, o.use)(Y.Wj)?.scope ?? null,
        eH = (0, r.A)(),
        { accountId: eW, userId: eF } = (0, c.As)(),
        { data: eK } = (0, g.YL)(),
        ez = "workspace" === eR ? (eK?.id ?? null) : eW,
        eX = "consumer" === eR,
        eq = "workspace" === eR || (void 0 !== eT && eT),
        eB = !eD && (!eX || eP),
        eG = (0, b.Zj)("business" === eR && "1014047933"),
        eV = eX || eG,
        [eZ, eQ] = (0, o.useState)(7),
        [eY, eJ] = (0, o.useState)(0),
        [e0, e1] = (0, o.useState)("surface"),
        [e2, e3] = (0, o.useState)(null),
        [e6, e7] = (0, o.useState)(null),
        [e8, e9] = (0, o.useState)(7),
        [te, tt] = (0, o.useState)(null),
        [ts, ta] = (0, o.useState)("workspace" === eR ? 30 : 7),
        tn = ez ?? null,
        ti = eF ?? null
      ;(eM[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { hasManualSelection: !1, hasResolved: !1 }),
          (s = { hasManualSelection: !1, hasResolved: !1 }),
          (u = { hasManualSelection: !1, hasResolved: !1 }),
          (eM[0] = t),
          (eM[1] = s),
          (eM[2] = u))
        : ((t = eM[0]), (s = eM[1]), (u = eM[2])),
        eM[3] !== eR || eM[4] !== tn || eM[5] !== ti
          ? ((v = { accountId: tn, userId: ti, scope: eR, usage: t, tokens: s, tools: u }),
            (eM[3] = eR),
            (eM[4] = tn),
            (eM[5] = ti),
            (eM[6] = v))
          : (v = eM[6]))
      let [tl, to] = (0, o.useState)(v),
        tr = "workspace" === eR || (tl.accountId === (ez ?? null) && tl.userId === (eF ?? null) && tl.scope === eR)
      tr ||
        (to({
          accountId: ez ?? null,
          userId: eF ?? null,
          scope: eR,
          usage: { hasManualSelection: !1, hasResolved: !1 },
          tokens: { hasManualSelection: !1, hasResolved: !1 },
          tools: { hasManualSelection: !1, hasResolved: !1 },
        }),
        eQ(7),
        eJ(0),
        e1("surface"),
        e3(null),
        e7(null),
        e9(7),
        tt(null),
        ta(7))
      let [td, tu] = (0, o.useState)(!1),
        [tc, tg] = (0, o.useState)(!1),
        [tm, th] = (0, o.useState)(!1),
        [tf, tp] = (0, o.useState)(!1),
        [tx, tb] = (0, o.useState)(null),
        [tv, tk] = (0, o.useState)(null),
        [tj, tw] = (0, o.useState)(null),
        [tM, t_] = (0, o.useState)(null),
        [tA, tC] = (0, o.useState)(null),
        tS = "workspace" !== eR && tr,
        tU = eX || ("business" === eR && "reasoning" === e6) ? "product" : (e6 ?? "product"),
        tT = eV ? eY : 0
      eM[7] !== eL || eM[8] !== tS || eM[9] !== tT || eM[10] !== eZ
        ? ((k = { isPolling: eL, days: eZ, offsetDays: tT, enabled: tS }),
          (eM[7] = eL),
          (eM[8] = tS),
          (eM[9] = tT),
          (eM[10] = eZ),
          (eM[11] = k))
        : (k = eM[11])
      let tN = (0, p.ZY)(k),
        { data: tP, isLoading: tD, isError: tL, refetch: tE } = tN,
        tR = tD && !tL && null == tP && tx?.accountId === (ez ?? null) && tx.userId === (eF ?? null),
        tO = tR ? tx.data : tP,
        tW =
          "workspace" !== eR &&
          tx?.accountId === (ez ?? null) &&
          tx.userId === (eF ?? null) &&
          Math.max(tx.data.total, tx.data.byModel.total) > 0 &&
          null != tO &&
          0 === Math.max(tO.total, tO.byModel.total)
      eM[12] !== tO?.byModel.series || eM[13] !== tO?.byModel.series.some
        ? ((j = tO?.byModel.series.some(t0) ?? !1),
          (eM[12] = tO?.byModel.series),
          (eM[13] = tO?.byModel.series.some),
          (eM[14] = j))
        : (j = eM[14])
      let tF = j,
        t$ = tO?.series.some(tJ) ?? !1,
        tK = tF && ("model" === e0 || !t$) ? "model" : "surface"
      eM[15] !== eL || eM[16] !== eR || eM[17] !== tU || eM[18] !== eB || eM[19] !== eZ
        ? ((w = { isPolling: eL, breakdown: tU, days: eZ, enabled: eB, scope: eR }),
          (eM[15] = eL),
          (eM[16] = eR),
          (eM[17] = tU),
          (eM[18] = eB),
          (eM[19] = eZ),
          (eM[20] = w))
        : (w = eM[20])
      let tz = (0, p.X6)(w),
        t5 =
          "business" === eR &&
          null == e6 &&
          ("model" === tK || tz.data?.total === 0) &&
          (tz.data?.paidModelTotal ?? 0) > 0
      eM[21] !== eL || eM[22] !== eR || eM[23] !== eZ || eM[24] !== t5
        ? ((M = { isPolling: eL, breakdown: "model", days: eZ, enabled: t5, scope: eR }),
          (eM[21] = eL),
          (eM[22] = eR),
          (eM[23] = eZ),
          (eM[24] = t5),
          (eM[25] = M))
        : (M = eM[25])
      let t4 = (0, p.X6)(M),
        t6 = t5 ? t4 : tz,
        { data: t7, isLoading: t8, isError: t9, refetch: se } = t6,
        st = t5 ? "model" : tU,
        ss = {
          current: [
            { total: null == tP ? void 0 : Math.max(tP.total, tP.byModel.total), isLoading: tD, isError: tL },
            ...(!eX || eP
              ? [
                  {
                    total: null == t7 ? void 0 : Math.max(t7.total, t7.paidModelTotal ?? 0),
                    isLoading: t8,
                    isError: t9,
                  },
                ]
              : []),
          ],
          days: eZ,
          enabled: tS,
          ...tl.usage,
        },
        { shouldProbe: sa } = V(ss),
        { data: sn, isLoading: si, isError: sl } = (0, p.ZY)({ isPolling: eL, days: 30, enabled: sa }),
        {
          data: so,
          isLoading: sr,
          isError: sd,
        } = (0, p.X6)({ isPolling: eL, breakdown: tU, days: 30, enabled: sa && (!eX || eP), scope: eR }),
        su = V({
          ...ss,
          fallback: [
            { total: null == sn ? void 0 : Math.max(sn.total, sn.byModel.total), isLoading: si, isError: sl },
            ...(!eX || eP
              ? [
                  {
                    total: null == so ? void 0 : Math.max(so.total, so.paidModelTotal ?? 0),
                    isLoading: sr,
                    isError: sd,
                  },
                ]
              : []),
          ],
        }),
        sc = (sa && !su.shouldResolve) || (t8 && !tL)
      su.shouldResolve && (to(tY), su.shouldSelectThirtyDays && eQ(30))
      let sg = t8 && !t9 && null == t7 && tv?.accountId === (ez ?? null) && tv.userId === (eF ?? null),
        sm = sg ? tv.data : t7,
        sh =
          sm?.dataFreshnessTimestamp ??
          (t8 && !t9 && null == t7 && tj?.accountId === (ez ?? null) && tj.userId === (eF ?? null) ? tj.data : null)
      eM[26] !== ez || eM[27] !== sh || eM[28] !== eF
        ? ((_ = () => {
            tw(null != sh ? { accountId: ez ?? null, data: sh, userId: eF ?? null } : null)
          }),
          (eM[26] = ez),
          (eM[27] = sh),
          (eM[28] = eF),
          (eM[29] = _))
        : (_ = eM[29])
      let sf = _
      eM[30] !== ez ||
      eM[31] !== eO ||
      eM[32] !== sm ||
      eM[33] !== tO ||
      eM[34] !== sf ||
      eM[35] !== eZ ||
      eM[36] !== eF
        ? ((A = (e, t) => {
            e !== eZ && (0, Y.$c)(eO, "usage_history", e)
            let s = null == tO ? void 0 : Math.max(tO.total, tO.byModel.total)
            ;(tu(0 === s),
              tb(null != tO && (s ?? 0) > 0 ? { accountId: ez ?? null, data: tO, userId: eF ?? null } : null),
              e !== eZ &&
                (sf(),
                tg(sm?.total === 0),
                tk(null != sm && sm.total > 0 ? { accountId: ez ?? null, data: sm, userId: eF ?? null } : null)),
              to(tQ),
              eQ(e),
              eJ(void 0 === t ? 0 : t))
          }),
          (eM[30] = ez),
          (eM[31] = eO),
          (eM[32] = sm),
          (eM[33] = tO),
          (eM[34] = sf),
          (eM[35] = eZ),
          (eM[36] = eF),
          (eM[37] = A))
        : (A = eM[37])
      let sp = A,
        sy = !eE && null != t7 && tv?.accountId === (ez ?? null) && tv.userId === (eF ?? null) && tv.data !== t7
      ;(eM[38] !== se
        ? ((C = () => {
            se()
          }),
          (eM[38] = se),
          (eM[39] = C))
        : (C = eM[39]),
        eM[40] !== t9 ||
        eM[41] !== t8 ||
        eM[42] !== sg ||
        eM[43] !== tc ||
        eM[44] !== eE ||
        eM[45] !== sy ||
        eM[46] !== C
          ? ((S = {
              animateDataChanges: sy,
              isError: t9,
              isLoading: t8,
              isUpdating: sg,
              preserveEmptyLayout: tc,
              reduceMotion: eE,
              onRetry: C,
            }),
            (eM[40] = t9),
            (eM[41] = t8),
            (eM[42] = sg),
            (eM[43] = tc),
            (eM[44] = eE),
            (eM[45] = sy),
            (eM[46] = C),
            (eM[47] = S))
          : (S = eM[47]))
      let sx = S,
        sb = !eX
      eM[48] !== eL || eM[49] !== eR || eM[50] !== sb || eM[51] !== e8
        ? ((U = { isPolling: eL, days: e8, enabled: sb, scope: eR }),
          (eM[48] = eL),
          (eM[49] = eR),
          (eM[50] = sb),
          (eM[51] = e8),
          (eM[52] = U))
        : (U = eM[52])
      let sv = (0, p.BV)(U),
        { data: sk, isLoading: sj, isError: sw, refetch: sM } = sv,
        s_ = {
          current: [{ total: sk?.total, isLoading: sj, isError: sw }],
          days: e8,
          enabled: "business" === eR && tr,
          ...tl.tokens,
        },
        { shouldProbe: sA } = V(s_),
        { data: sC, isLoading: sS, isError: sU } = (0, p.BV)({ isPolling: eL, days: 30, enabled: sA, scope: eR }),
        sI = V({ ...s_, fallback: [{ total: sC?.total, isLoading: sS, isError: sU }] }),
        sT = sA && !sI.shouldResolve
      sI.shouldResolve && (to(tZ), sI.shouldSelectThirtyDays && e9(30))
      let sN = sj && !sw && null == sk && tM?.accountId === (ez ?? null) && tM.userId === (eF ?? null),
        sP = sN ? tM.data : sk
      eM[53] !== sP || eM[54] !== eR
        ? ((I = "business" === eR ? sP?.models.filter(tV) : sP?.models), (eM[53] = sP), (eM[54] = eR), (eM[55] = I))
        : (I = eM[55])
      let sD = I
      eM[56] !== te || eM[57] !== sD
        ? ((T =
            null != te &&
            sD?.some((e) => {
              let { key: t } = e
              return t === te
            })
              ? te
              : null),
          (eM[56] = te),
          (eM[57] = sD),
          (eM[58] = T))
        : (T = eM[58])
      let sL = T,
        sE = !eE && null != sk && tM?.accountId === (ez ?? null) && tM.userId === (eF ?? null) && tM.data !== sk,
        sR = sj || sT
      ;(eM[59] !== sM
        ? ((N = () => {
            sM()
          }),
          (eM[59] = sM),
          (eM[60] = N))
        : (N = eM[60]),
        eM[61] !== sw ||
        eM[62] !== sN ||
        eM[63] !== tm ||
        eM[64] !== eE ||
        eM[65] !== sE ||
        eM[66] !== sR ||
        eM[67] !== N
          ? ((P = {
              animateDataChanges: sE,
              isError: sw,
              isLoading: sR,
              isUpdating: sN,
              preserveEmptyLayout: tm,
              reduceMotion: eE,
              onRetry: N,
            }),
            (eM[61] = sw),
            (eM[62] = sN),
            (eM[63] = tm),
            (eM[64] = eE),
            (eM[65] = sE),
            (eM[66] = sR),
            (eM[67] = N),
            (eM[68] = P))
          : (P = eM[68]))
      let sO = P
      eM[69] !== ts || eM[70] !== eL || eM[71] !== eR
        ? ((D = { isPolling: eL, days: ts, enabled: !0, scope: eR }),
          (eM[69] = ts),
          (eM[70] = eL),
          (eM[71] = eR),
          (eM[72] = D))
        : (D = eM[72])
      let sH = (0, p.eU)(D),
        { data: sW, isLoading: sF, isError: s$, refetch: sK } = sH
      eM[73] !== ts || eM[74] !== eL || eM[75] !== eR
        ? ((L = { isPolling: eL, days: ts, enabled: !0, scope: eR }),
          (eM[73] = ts),
          (eM[74] = eL),
          (eM[75] = eR),
          (eM[76] = L))
        : (L = eM[76])
      let sz = (0, p.Iu)(L),
        { data: sX, isLoading: sq, isError: sB, refetch: sG } = sz,
        sV = {
          current: [
            { total: sW?.total, isLoading: sF, isError: s$ },
            { total: sX?.total, isLoading: sq, isError: sB },
          ],
          days: ts,
          enabled: "workspace" !== eR && tr,
          ...tl.tools,
        },
        { shouldProbe: sZ } = V(sV),
        { data: sQ, isLoading: sY, isError: sJ } = (0, p.eU)({ isPolling: eL, days: 30, enabled: sZ, scope: eR }),
        { data: s0, isLoading: s1, isError: s2 } = (0, p.Iu)({ isPolling: eL, days: 30, enabled: sZ, scope: eR }),
        s3 = V({
          ...sV,
          fallback: [
            { total: sQ?.total, isLoading: sY, isError: sJ },
            { total: s0?.total, isLoading: s1, isError: s2 },
          ],
        })
      s3.shouldResolve && (to(tG), s3.shouldSelectThirtyDays && ta(30))
      let s5 = tA?.accountId === (ez ?? null) && tA.userId === (eF ?? null)
      eM[77] !== s5 || eM[78] !== eE
        ? ((E = (e, t) => !eE && null != e && s5 && null != t && t !== e), (eM[77] = s5), (eM[78] = eE), (eM[79] = E))
        : (E = eM[79])
      let s4 = E,
        s6 = sF && !s$ && null == sW && s5 && null != tA.data.plugins,
        s7 = sq && !sB && null == sX && s5 && null != tA.data.skills,
        s8 = s6 ? tA.data.plugins : sW,
        s9 = s7 ? tA.data.skills : sX,
        ae = "workspace" !== eR && s5 && (tA.data.plugins?.total ?? 0) > 0 && s8?.total === 0,
        at = "workspace" !== eR && s5 && (tA.data.skills?.total ?? 0) > 0 && s9?.total === 0
      if (
        eM[80] !== ez ||
        eM[81] !== eO ||
        eM[82] !== eW ||
        eM[83] !== eV ||
        eM[84] !== sh ||
        eM[85] !== sx ||
        eM[86] !== t6 ||
        eM[87] !== st ||
        eM[88] !== sm ||
        eM[89] !== tO ||
        eM[90] !== s8?.dataFreshnessTimestamp ||
        eM[91] !== s8?.total ||
        eM[92] !== s9?.dataFreshnessTimestamp ||
        eM[93] !== s9?.total ||
        eM[94] !== sP ||
        eM[95] !== tF ||
        eM[96] !== eH ||
        eM[97] !== eX ||
        eM[98] !== t9 ||
        eM[99] !== tL ||
        eM[100] !== tD ||
        eM[101] !== tR ||
        eM[102] !== s$ ||
        eM[103] !== sF ||
        eM[104] !== eL ||
        eM[105] !== sB ||
        eM[106] !== sq ||
        eM[107] !== sc ||
        eM[108] !== eD ||
        eM[109] !== tN ||
        eM[110] !== tP ||
        eM[111] !== sW ||
        eM[112] !== sH ||
        eM[113] !== tf ||
        eM[114] !== td ||
        eM[115] !== tW ||
        eM[116] !== e2 ||
        eM[117] !== tx ||
        eM[118] !== tM ||
        eM[119] !== eE ||
        eM[120] !== tE ||
        eM[121] !== sf ||
        eM[122] !== eR ||
        eM[123] !== tK ||
        eM[124] !== sL ||
        eM[125] !== sZ ||
        eM[126] !== eB ||
        eM[127] !== tS ||
        eM[128] !== eN ||
        eM[129] !== eq ||
        eM[130] !== sX ||
        eM[131] !== sz ||
        eM[132] !== e8 ||
        eM[133] !== sv ||
        eM[134] !== sO ||
        eM[135] !== sD ||
        eM[136] !== s3.shouldResolve ||
        eM[137] !== sp ||
        eM[138] !== eZ ||
        eM[139] !== eY ||
        eM[140] !== eF
      ) {
        var as, aa
        let e,
          t,
          s,
          n,
          l =
            ((as = s8?.dataFreshnessTimestamp),
            (aa = s9?.dataFreshnessTimestamp),
            null == as || null == aa ? null : Date.parse(as) <= Date.parse(aa) ? as : aa)
        ;((H = null != sW && null != sX && 0 === sW.total && 0 === sX.total && !sF && !sq && !s$ && !sB),
          (W = tf && (sF || sq) && (sW?.total ?? 0) === 0 && (sX?.total ?? 0) === 0 && !s$ && !sB),
          ($ =
            "workspace" !== eR &&
            ((sF && null == sW) || (sq && null == sX) || (sZ && !s3.shouldResolve)) &&
            (s8?.total ?? 0) === 0 &&
            (s9?.total ?? 0) === 0 &&
            !s$ &&
            !sB),
          eM[163] !== eV || eM[164] !== tO || eM[165] !== eY
            ? ((e = eV && (eY > 0 || null == tO || tO.attribution.every(tB))),
              (eM[163] = eV),
              (eM[164] = tO),
              (eM[165] = eY),
              (eM[166] = e))
            : (e = eM[166]))
        let o = e
        eM[167] !== ez || eM[168] !== eL || eM[169] !== eD || eM[170] !== eq || eM[171] !== eF
          ? ((t =
              eq && null != ez && null != eF
                ? (0, a.jsx)(
                    t3,
                    { children: (0, a.jsx)(F, { accountId: ez, isUsdWorkspace: eD, isPolling: eL, userId: eF }) },
                    `workspace-top-chats:${ez}:${eF}`,
                  )
                : null),
            (eM[167] = ez),
            (eM[168] = eL),
            (eM[169] = eD),
            (eM[170] = eq),
            (eM[171] = eF),
            (eM[172] = t))
          : (t = eM[172])
        let r = t
        ;((Z = "flex w-full flex-col gap-[22px]"),
          eM[173] !== tN || eM[174] !== tS
            ? ((s = tS ? [tN] : []), (eM[173] = tN), (eM[174] = tS), (eM[175] = s))
            : (s = eM[175]),
          eM[176] !== t6 || eM[177] !== eB
            ? ((n = eB ? [t6] : []), (eM[176] = t6), (eM[177] = eB), (eM[178] = n))
            : (n = eM[178]),
          eM[179] !== s || eM[180] !== n
            ? ((et = (0, a.jsx)(J.F, { chart: "usage_history", queries: [...s, ...n] })),
              (eM[179] = s),
              (eM[180] = n),
              (eM[181] = et))
            : (et = eM[181]),
          eM[182] !== eX || eM[183] !== sv
            ? ((es = eX ? null : (0, a.jsx)(J.F, { chart: "tokens", queries: [sv] })),
              (eM[182] = eX),
              (eM[183] = sv),
              (eM[184] = es))
            : (es = eM[184]),
          eM[185] !== sH || eM[186] !== sz
            ? ((ea = (0, a.jsx)(J.F, { chart: "tool_activity", queries: [sH, sz] })),
              (eM[185] = sH),
              (eM[186] = sz),
              (eM[187] = ea))
            : (ea = eM[187]),
          eM[188] !== ez ||
          eM[189] !== eV ||
          eM[190] !== tO?.attribution ||
          eM[191] !== tL ||
          eM[192] !== tD ||
          eM[193] !== tR ||
          eM[194] !== sc ||
          eM[195] !== tP ||
          eM[196] !== td ||
          eM[197] !== tx ||
          eM[198] !== eE ||
          eM[199] !== tE ||
          eM[200] !== o ||
          eM[201] !== eN ||
          eM[202] !== sp ||
          eM[203] !== eZ ||
          eM[204] !== eY ||
          eM[205] !== eF
            ? ((ei = o
                ? (0, a.jsx)(
                    e5,
                    {
                      showUnifiedUsage: eN,
                      buckets: tO?.attribution,
                      days: eZ,
                      onDaysChange: sp,
                      pagination: eV ? { offsetDays: eY, onOffsetDaysChange: (e) => sp(eZ, e) } : void 0,
                      status: {
                        animateDataChanges:
                          null != tP && tx?.accountId === (ez ?? null) && tx.userId === (eF ?? null) && tx.data !== tP,
                        isError: tL,
                        isLoading: tD || sc,
                        isUpdating: tR,
                        preserveEmptyLayout: td,
                        reduceMotion: eE,
                        onRetry: () => {
                          tE()
                        },
                      },
                    },
                    `consumer-usage-history:${ez}:${eF}`,
                  )
                : null),
              (eM[188] = ez),
              (eM[189] = eV),
              (eM[190] = tO?.attribution),
              (eM[191] = tL),
              (eM[192] = tD),
              (eM[193] = tR),
              (eM[194] = sc),
              (eM[195] = tP),
              (eM[196] = td),
              (eM[197] = tx),
              (eM[198] = eE),
              (eM[199] = tE),
              (eM[200] = o),
              (eM[201] = eN),
              (eM[202] = sp),
              (eM[203] = eZ),
              (eM[204] = eY),
              (eM[205] = eF),
              (eM[206] = ei))
            : (ei = eM[206]),
          eM[207] !== ez ||
          eM[208] !== eO ||
          eM[209] !== eV ||
          eM[210] !== tO ||
          eM[211] !== tF ||
          eM[212] !== eH ||
          eM[213] !== tL ||
          eM[214] !== tD ||
          eM[215] !== tR ||
          eM[216] !== eL ||
          eM[217] !== sc ||
          eM[218] !== tP ||
          eM[219] !== td ||
          eM[220] !== tW ||
          eM[221] !== e2 ||
          eM[222] !== tx ||
          eM[223] !== eE ||
          eM[224] !== tE ||
          eM[225] !== eR ||
          eM[226] !== tK ||
          eM[227] !== o ||
          eM[228] !== eN ||
          eM[229] !== sp ||
          eM[230] !== eZ ||
          eM[231] !== eF
            ? ((el =
                o || "workspace" === eR
                  ? null
                  : (0, a.jsxs)(y.X, {
                      children: [
                        (0, a.jsx)(y.X.Header, {
                          actionsAlignment: "end",
                          size: "default",
                          title: (0, a.jsx)(d.A, {
                            id: "settings.usage.billing.personalUsage.history.title",
                            defaultMessage: "Usage history",
                          }),
                          subtitle: eN
                            ? (0, a.jsx)(e4, {})
                            : (0, a.jsx)(d.A, {
                                id: "settings.usage.billing.personalUsage.history.subtitle",
                                defaultMessage:
                                  "See how plan usage and credits were consumed in Work, Codex, and other agentic tasks. Conversations in Chat are not included.",
                              }),
                          actions: (0, a.jsx)(G.tS, {
                            ariaLabel: eH.formatMessage({
                              id: "settings.usage.billing.personalUsage.history.periodLabel",
                              defaultMessage: "Personal usage history time range",
                            }),
                            days: eZ,
                            onChange: sp,
                          }),
                        }),
                        (0, a.jsx)(y.X.Content, {
                          children: (0, a.jsx)(t1, {
                            isPolling: eL,
                            consumerAnalytics: eV,
                            actions: tF
                              ? (0, a.jsx)(f.T, {
                                  ariaLabel: eH.formatMessage({
                                    id: "settings.usage.billing.personalUsage.breakdownLabel",
                                    defaultMessage: "Group personal usage by product or model",
                                  }),
                                  options: [
                                    { id: "surface", label: (0, a.jsx)(G.xn, { breakdown: "product" }) },
                                    { id: "model", label: (0, a.jsx)(G.d1, { breakdown: "model" }) },
                                  ],
                                  selectedId: tK,
                                  variant: "inset",
                                  onSelect: (e) => {
                                    ;(e !== tK && (0, Y.to)(eO, "usage_history", "surface" === e ? "product" : e),
                                      e3(tK),
                                      e1(e))
                                  },
                                })
                              : void 0,
                            breakdown: "model" === tK ? "model" : "product",
                            data: "model" === tK ? tO?.byModel : tO,
                            isPersonalUsage: !0,
                            preservePopulatedCardLayout: tW,
                            scope: eR,
                            status: {
                              animateDataChanges:
                                !eE &&
                                ((null != e2 && e2 !== tK) ||
                                  (null != tP &&
                                    tx?.accountId === (ez ?? null) &&
                                    tx.userId === (eF ?? null) &&
                                    tx.data !== tP)),
                              isError: tL,
                              isLoading: tD || sc,
                              isUpdating: tR,
                              preserveEmptyLayout: td,
                              reduceMotion: eE,
                              onAnimationEnd: () => e3(null),
                              onRetry: () => {
                                tE()
                              },
                            },
                          }),
                        }),
                        (0, a.jsxs)(y.X.Footer, {
                          className: "flex items-center gap-2",
                          children: [
                            (0, a.jsx)(m.I, { className: "shrink-0", asset: i.c }),
                            (0, a.jsx)(d.A, {
                              id: "settings.usage.daily.subtitle",
                              defaultMessage: "Usage data is approximate and may be delayed by up to 6 hours",
                            }),
                          ],
                        }),
                      ],
                    })),
              (eM[207] = ez),
              (eM[208] = eO),
              (eM[209] = eV),
              (eM[210] = tO),
              (eM[211] = tF),
              (eM[212] = eH),
              (eM[213] = tL),
              (eM[214] = tD),
              (eM[215] = tR),
              (eM[216] = eL),
              (eM[217] = sc),
              (eM[218] = tP),
              (eM[219] = td),
              (eM[220] = tW),
              (eM[221] = e2),
              (eM[222] = tx),
              (eM[223] = eE),
              (eM[224] = tE),
              (eM[225] = eR),
              (eM[226] = tK),
              (eM[227] = o),
              (eM[228] = eN),
              (eM[229] = sp),
              (eM[230] = eZ),
              (eM[231] = eF),
              (eM[232] = el))
            : (el = eM[232]),
          eM[233] !== ez || eM[234] !== eV || eM[235] !== eL || eM[236] !== eq || eM[237] !== eF
            ? ((eo =
                eV && !eq && null != ez && null != eF
                  ? (0, a.jsx)(
                      t3,
                      { children: (0, a.jsx)(tI, { isPolling: eL, accountId: ez, userId: eF }) },
                      `consumer-top-chats:${ez}:${eF}`,
                    )
                  : null),
              (eM[233] = ez),
              (eM[234] = eV),
              (eM[235] = eL),
              (eM[236] = eq),
              (eM[237] = eF),
              (eM[238] = eo))
            : (eo = eM[238]),
          (er = "consumer" === eR ? r : null),
          eM[239] !== eV || eM[240] !== eL || eM[241] !== eE || eM[242] !== eR
            ? ((ed = eV
                ? (0, a.jsx)(ty, {
                    isPolling: eL,
                    isActive: !0,
                    reduceMotion: eE,
                    scope: "business" === eR ? "business" : "consumer",
                  })
                : null),
              (eM[239] = eV),
              (eM[240] = eL),
              (eM[241] = eE),
              (eM[242] = eR),
              (eM[243] = ed))
            : (ed = eM[243]),
          eM[244] !== eW || eM[245] !== eL || eM[246] !== eD || eM[247] !== eE || eM[248] !== eF
            ? ((eu = eD
                ? (0, a.jsx)(
                    tH,
                    { isPolling: eL, enabled: !0, reduceMotion: eE },
                    `enterprise-spend-history:${eW}:${eF}`,
                  )
                : null),
              (eM[244] = eW),
              (eM[245] = eL),
              (eM[246] = eD),
              (eM[247] = eE),
              (eM[248] = eF),
              (eM[249] = eu))
            : (eu = eM[249]),
          eM[250] !== ez ||
          eM[251] !== eO ||
          eM[252] !== eV ||
          eM[253] !== sh ||
          eM[254] !== sx ||
          eM[255] !== st ||
          eM[256] !== sm ||
          eM[257] !== eH ||
          eM[258] !== t9 ||
          eM[259] !== eL ||
          eM[260] !== sf ||
          eM[261] !== eR ||
          eM[262] !== eB ||
          eM[263] !== sp ||
          eM[264] !== eZ ||
          eM[265] !== eF
            ? ((ec =
                eB && ("workspace" === eR || t9 || (sm?.total ?? 0) > 0 || (sm?.paidModelTotal ?? 0) > 0)
                  ? (0, a.jsxs)(y.X, {
                      children: [
                        (0, a.jsx)(y.X.Header, {
                          className: "workspace" === eR ? void 0 : "max-sm:flex-col max-sm:items-stretch",
                          actionsAlignment: "end",
                          size: "default",
                          title: (0, a.jsx)(t2, { scope: eR, consumerAnalytics: eV }),
                          subtitle:
                            null == sh
                              ? (0, a.jsx)(d.A, {
                                  id: "settings.usage.billing.credits.history.subtitle",
                                  defaultMessage: "Track credits usage over time",
                                })
                              : (0, a.jsx)(d.A, {
                                  id: "settings.usage.billing.credits.history.subtitle.updated",
                                  defaultMessage: "Track credits usage over time. Updated {date}",
                                  values: { date: B(sh, eH) },
                                }),
                          actions: (0, a.jsxs)("div", {
                            className: "flex flex-wrap items-center justify-end gap-2",
                            children: [
                              (0, a.jsx)(G.tS, {
                                ariaLabel: eV
                                  ? eH.formatMessage({
                                      id: "settings.usage.billing.credits.consumer.history.periodLabel",
                                      defaultMessage: "Credits history time range",
                                    })
                                  : eH.formatMessage({
                                      id: "settings.usage.billing.credits.history.periodLabel",
                                      defaultMessage: "Credit usage history time range",
                                    }),
                                days: eZ,
                                onChange: (e) => {
                                  "workspace" !== eR
                                    ? sp(e)
                                    : (e !== eZ && (0, Y.$c)(eO, "usage_history", e),
                                      sf(),
                                      tg(sm?.total === 0),
                                      tk(
                                        null != sm && sm.total > 0
                                          ? { accountId: ez ?? null, data: sm, userId: eF ?? null }
                                          : null,
                                      ),
                                      eQ(e))
                                },
                              }),
                              (0, a.jsx)(G.Sv, {
                                breakdown: st,
                                scope: eR,
                                onChange: (e) => {
                                  ;(e !== st && ("model" === e || "product" === e) && (0, Y.to)(eO, "usage_history", e),
                                    sf(),
                                    tg(sm?.total === 0),
                                    tk(null),
                                    e7(e))
                                },
                              }),
                            ],
                          }),
                        }),
                        (0, a.jsx)(y.X.Content, {
                          children: (0, a.jsx)(t1, {
                            isPolling: eL,
                            consumerAnalytics: eV,
                            breakdown: st,
                            data: sm,
                            scope: eR,
                            status: sx,
                          }),
                        }),
                      ],
                    })
                  : null),
              (eM[250] = ez),
              (eM[251] = eO),
              (eM[252] = eV),
              (eM[253] = sh),
              (eM[254] = sx),
              (eM[255] = st),
              (eM[256] = sm),
              (eM[257] = eH),
              (eM[258] = t9),
              (eM[259] = eL),
              (eM[260] = sf),
              (eM[261] = eR),
              (eM[262] = eB),
              (eM[263] = sp),
              (eM[264] = eZ),
              (eM[265] = eF),
              (eM[266] = ec))
            : (ec = eM[266]),
          eM[267] !== ez ||
          eM[268] !== eO ||
          eM[269] !== sP ||
          eM[270] !== eH ||
          eM[271] !== eX ||
          eM[272] !== tM ||
          eM[273] !== eR ||
          eM[274] !== sL ||
          eM[275] !== e8 ||
          eM[276] !== sO ||
          eM[277] !== sD ||
          eM[278] !== eF
            ? ((eg = eX
                ? null
                : (0, a.jsxs)(y.X, {
                    children: [
                      (0, a.jsx)(y.X.Header, {
                        className: "workspace" === eR ? void 0 : "max-sm:flex-col max-sm:items-stretch",
                        actionsAlignment: "end",
                        size: "default",
                        title:
                          "workspace" === eR
                            ? (0, a.jsx)(d.A, {
                                id: "settings.usage.billing.tokens.history.title",
                                defaultMessage: "Token usage history",
                              })
                            : (0, a.jsx)(d.A, {
                                id: "settings.usage.billing.tokens.business.history.title",
                                defaultMessage: "Tokens by model",
                              }),
                        subtitle:
                          sP?.dataFreshnessTimestamp == null
                            ? (0, a.jsx)(d.A, {
                                id: "settings.usage.billing.tokens.history.subtitle",
                                defaultMessage: "Track token usage over time",
                              })
                            : (0, a.jsx)(d.A, {
                                id: "settings.usage.billing.tokens.history.subtitle.updated",
                                defaultMessage: "Track token usage over time. Updated {date}",
                                values: { date: B(sP.dataFreshnessTimestamp, eH) },
                              }),
                        actions: (0, a.jsxs)("div", {
                          className: "flex flex-wrap items-center justify-end gap-2",
                          children: [
                            (0, a.jsx)(G.tS, {
                              ariaLabel: eH.formatMessage({
                                id: "settings.usage.billing.tokens.history.periodLabel",
                                defaultMessage: "Token usage history time range",
                              }),
                              days: e8,
                              onChange: (e) => {
                                ;(e !== e8 && (0, Y.$c)(eO, "tokens", e),
                                  th(sP?.total === 0),
                                  t_((e) =>
                                    sP?.total
                                      ? { accountId: ez ?? null, data: sP, userId: eF ?? null }
                                      : "business" === eR && e?.accountId === (ez ?? null) && e.userId === (eF ?? null)
                                        ? e
                                        : null,
                                  ),
                                  to(tq),
                                  e9(e))
                              },
                            }),
                            (0, a.jsx)(G.ap, {
                              models: sD ?? [],
                              selectedModel: sL,
                              onChange: (e) => {
                                ;(e !== sL && (0, Y.zJ)(eO, "tokens", e), tt(e))
                              },
                            }),
                          ],
                        }),
                      }),
                      (0, a.jsx)(y.X.Content, {
                        children: (0, a.jsx)(e$, {
                          data: sP,
                          preservePopulatedCardLayout:
                            "business" === eR &&
                            tM?.accountId === (ez ?? null) &&
                            tM.userId === (eF ?? null) &&
                            tM.data.total > 0 &&
                            sP?.total === 0,
                          selectedModel: sL,
                          scope: eR,
                          status: sO,
                        }),
                      }),
                    ],
                  })),
              (eM[267] = ez),
              (eM[268] = eO),
              (eM[269] = sP),
              (eM[270] = eH),
              (eM[271] = eX),
              (eM[272] = tM),
              (eM[273] = eR),
              (eM[274] = sL),
              (eM[275] = e8),
              (eM[276] = sO),
              (eM[277] = sD),
              (eM[278] = eF),
              (eM[279] = eg))
            : (eg = eM[279]),
          (em = "workspace" === eR ? r : null),
          (O = y.X),
          (R = y.X.Header),
          (K = "end"),
          (z = "default"),
          eM[280] === Symbol.for("react.memo_cache_sentinel")
            ? ((X = (0, a.jsx)(d.A, { id: "settings.usage.billing.activity.title", defaultMessage: "Tool activity" })),
              (eM[280] = X))
            : (X = eM[280]),
          (q =
            null == l
              ? (0, a.jsx)(d.A, {
                  id: "settings.usage.billing.activity.subtitle",
                  defaultMessage: "See which plugins and skills were used over time",
                })
              : (0, a.jsx)(d.A, {
                  id: "settings.usage.billing.activity.subtitle.updated",
                  defaultMessage: "See which plugins and skills were used over time. Updated {date}",
                  values: { date: B(l, eH) },
                })),
          (eM[80] = ez),
          (eM[81] = eO),
          (eM[82] = eW),
          (eM[83] = eV),
          (eM[84] = sh),
          (eM[85] = sx),
          (eM[86] = t6),
          (eM[87] = st),
          (eM[88] = sm),
          (eM[89] = tO),
          (eM[90] = s8?.dataFreshnessTimestamp),
          (eM[91] = s8?.total),
          (eM[92] = s9?.dataFreshnessTimestamp),
          (eM[93] = s9?.total),
          (eM[94] = sP),
          (eM[95] = tF),
          (eM[96] = eH),
          (eM[97] = eX),
          (eM[98] = t9),
          (eM[99] = tL),
          (eM[100] = tD),
          (eM[101] = tR),
          (eM[102] = s$),
          (eM[103] = sF),
          (eM[104] = eL),
          (eM[105] = sB),
          (eM[106] = sq),
          (eM[107] = sc),
          (eM[108] = eD),
          (eM[109] = tN),
          (eM[110] = tP),
          (eM[111] = sW),
          (eM[112] = sH),
          (eM[113] = tf),
          (eM[114] = td),
          (eM[115] = tW),
          (eM[116] = e2),
          (eM[117] = tx),
          (eM[118] = tM),
          (eM[119] = eE),
          (eM[120] = tE),
          (eM[121] = sf),
          (eM[122] = eR),
          (eM[123] = tK),
          (eM[124] = sL),
          (eM[125] = sZ),
          (eM[126] = eB),
          (eM[127] = tS),
          (eM[128] = eN),
          (eM[129] = eq),
          (eM[130] = sX),
          (eM[131] = sz),
          (eM[132] = e8),
          (eM[133] = sv),
          (eM[134] = sO),
          (eM[135] = sD),
          (eM[136] = s3.shouldResolve),
          (eM[137] = sp),
          (eM[138] = eZ),
          (eM[139] = eY),
          (eM[140] = eF),
          (eM[141] = R),
          (eM[142] = O),
          (eM[143] = H),
          (eM[144] = W),
          (eM[145] = $),
          (eM[146] = K),
          (eM[147] = z),
          (eM[148] = X),
          (eM[149] = q),
          (eM[150] = Z),
          (eM[151] = et),
          (eM[152] = es),
          (eM[153] = ea),
          (eM[154] = ei),
          (eM[155] = el),
          (eM[156] = eo),
          (eM[157] = er),
          (eM[158] = ed),
          (eM[159] = eu),
          (eM[160] = ec),
          (eM[161] = eg),
          (eM[162] = em))
      } else
        ((R = eM[141]),
          (O = eM[142]),
          (H = eM[143]),
          (W = eM[144]),
          ($ = eM[145]),
          (K = eM[146]),
          (z = eM[147]),
          (X = eM[148]),
          (q = eM[149]),
          (Z = eM[150]),
          (et = eM[151]),
          (es = eM[152]),
          (ea = eM[153]),
          (ei = eM[154]),
          (el = eM[155]),
          (eo = eM[156]),
          (er = eM[157]),
          (ed = eM[158]),
          (eu = eM[159]),
          (ec = eM[160]),
          (eg = eM[161]),
          (em = eM[162]))
      ;(eM[281] !== eH
        ? ((eh = eH.formatMessage({
            id: "settings.usage.billing.activity.periodLabel",
            defaultMessage: "Tool activity time range",
          })),
          (eM[281] = eH),
          (eM[282] = eh))
        : (eh = eM[282]),
        eM[283] !== ez ||
        eM[284] !== ts ||
        eM[285] !== eO ||
        eM[286] !== s8 ||
        eM[287] !== s9 ||
        eM[288] !== H ||
        eM[289] !== eF
          ? ((ef = (e) => {
              ;(e !== ts && (0, Y.$c)(eO, "tool_activity", e),
                tp(H),
                tC(
                  (s8?.total ?? 0) > 0 || (s9?.total ?? 0) > 0
                    ? { accountId: ez ?? null, data: { plugins: s8, skills: s9 }, userId: eF ?? null }
                    : null,
                ),
                to(tX),
                ta(e))
            }),
            (eM[283] = ez),
            (eM[284] = ts),
            (eM[285] = eO),
            (eM[286] = s8),
            (eM[287] = s9),
            (eM[288] = H),
            (eM[289] = eF),
            (eM[290] = ef))
          : (ef = eM[290]),
        eM[291] !== ts || eM[292] !== eh || eM[293] !== ef
          ? ((ep = (0, a.jsx)(G.tS, { ariaLabel: eh, days: ts, onChange: ef })),
            (eM[291] = ts),
            (eM[292] = eh),
            (eM[293] = ef),
            (eM[294] = ep))
          : (ep = eM[294]),
        eM[295] !== R || eM[296] !== K || eM[297] !== z || eM[298] !== X || eM[299] !== q || eM[300] !== ep
          ? ((ey = (0, a.jsx)(R, { actionsAlignment: K, size: z, title: X, subtitle: q, actions: ep })),
            (eM[295] = R),
            (eM[296] = K),
            (eM[297] = z),
            (eM[298] = X),
            (eM[299] = q),
            (eM[300] = ep),
            (eM[301] = ey))
          : (ey = eM[301]))
      let an =
          "workspace" === eR && "transition-[min-height] duration-relaxed ease-basic motion-reduce:transition-none",
        ai = "workspace" === eR && (H || W ? "min-h-16 justify-center" : "min-h-128")
      return (
        eM[302] !== an || eM[303] !== ai
          ? ((ex = (0, l.A)("gap-3", an, ai)), (eM[302] = an), (eM[303] = ai), (eM[304] = ex))
          : (ex = eM[304]),
        eM[305] !== eV ||
        eM[306] !== s8 ||
        eM[307] !== s9 ||
        eM[308] !== H ||
        eM[309] !== W ||
        eM[310] !== $ ||
        eM[311] !== s$ ||
        eM[312] !== sF ||
        eM[313] !== s6 ||
        eM[314] !== sB ||
        eM[315] !== sq ||
        eM[316] !== s7 ||
        eM[317] !== sW ||
        eM[318] !== tf ||
        eM[319] !== ae ||
        eM[320] !== at ||
        eM[321] !== tA ||
        eM[322] !== eE ||
        eM[323] !== sK ||
        eM[324] !== sG ||
        eM[325] !== eR ||
        eM[326] !== s4 ||
        eM[327] !== sX
          ? ((eb =
              (H && !ae && !at) || W || $
                ? (0, a.jsx)(x.t, {
                    children: (0, a.jsx)(h.W, {
                      layout: "settings-row",
                      children:
                        W || $
                          ? (0, a.jsx)(en.L, { compact: !0, reduceMotion: eE })
                          : (0, a.jsx)(d.A, {
                              id: "settings.usage.billing.activity.empty",
                              defaultMessage: "No plugin calls or skills used during this period",
                            }),
                    }),
                  })
                : (0, a.jsxs)(a.Fragment, {
                    children: [
                      "workspace" === eR || (s8?.total ?? 0) > 0 || s$ || ae
                        ? (0, a.jsx)(Q.t, {
                            analyticsChart: "tool_activity",
                            consumerAnalytics: eV,
                            data: s8,
                            preservePopulatedCardLayout: ae,
                            scope: eR,
                            status: {
                              animateDataChanges: s4(sW, tA?.data.plugins),
                              isError: s$,
                              isLoading: sF,
                              isUpdating: s6,
                              preserveEmptyLayout: tf,
                              reduceMotion: eE,
                              onRetry: () => {
                                sK()
                              },
                            },
                            title:
                              "workspace" === eR || eV
                                ? (0, a.jsx)(d.A, {
                                    id: "settings.usage.billing.activity.plugins",
                                    defaultMessage: "Plugins called",
                                  })
                                : (0, a.jsx)(d.A, {
                                    id: "settings.usage.billing.activity.personalPluginCalls",
                                    defaultMessage: "Plugin calls",
                                  }),
                            unit: "calls",
                          })
                        : null,
                      "workspace" === eR || (s9?.total ?? 0) > 0 || sB || at
                        ? (0, a.jsx)(Q.t, {
                            analyticsChart: "tool_activity",
                            consumerAnalytics: eV,
                            data: s9,
                            preservePopulatedCardLayout: at,
                            scope: eR,
                            status: {
                              animateDataChanges: s4(sX, tA?.data.skills),
                              isError: sB,
                              isLoading: sq,
                              isUpdating: s7,
                              preserveEmptyLayout: tf,
                              reduceMotion: eE,
                              onRetry: () => {
                                sG()
                              },
                            },
                            title: (0, a.jsx)(d.A, {
                              id: "settings.usage.billing.activity.skills",
                              defaultMessage: "Skills used",
                            }),
                            unit: "uses",
                          })
                        : null,
                    ],
                  })),
            (eM[305] = eV),
            (eM[306] = s8),
            (eM[307] = s9),
            (eM[308] = H),
            (eM[309] = W),
            (eM[310] = $),
            (eM[311] = s$),
            (eM[312] = sF),
            (eM[313] = s6),
            (eM[314] = sB),
            (eM[315] = sq),
            (eM[316] = s7),
            (eM[317] = sW),
            (eM[318] = tf),
            (eM[319] = ae),
            (eM[320] = at),
            (eM[321] = tA),
            (eM[322] = eE),
            (eM[323] = sK),
            (eM[324] = sG),
            (eM[325] = eR),
            (eM[326] = s4),
            (eM[327] = sX),
            (eM[328] = eb))
          : (eb = eM[328]),
        eM[329] !== ex || eM[330] !== eb
          ? ((ev = (0, a.jsx)(y.X.Content, { className: ex, children: eb })),
            (eM[329] = ex),
            (eM[330] = eb),
            (eM[331] = ev))
          : (ev = eM[331]),
        eM[332] !== O || eM[333] !== ey || eM[334] !== ev
          ? ((ek = (0, a.jsxs)(O, { children: [ey, ev] })),
            (eM[332] = O),
            (eM[333] = ey),
            (eM[334] = ev),
            (eM[335] = ek))
          : (ek = eM[335]),
        eM[336] !== eV || eM[337] !== eL || eM[338] !== eE || eM[339] !== eR
          ? ((ej =
              "consumer" === eR || "business" === eR
                ? (0, a.jsx)(ee, { isPolling: eL, consumerAnalytics: eV, isActive: !0, reduceMotion: eE, scope: eR })
                : null),
            (eM[336] = eV),
            (eM[337] = eL),
            (eM[338] = eE),
            (eM[339] = eR),
            (eM[340] = ej))
          : (ej = eM[340]),
        eM[341] !== Z ||
        eM[342] !== et ||
        eM[343] !== es ||
        eM[344] !== ea ||
        eM[345] !== ei ||
        eM[346] !== el ||
        eM[347] !== eo ||
        eM[348] !== er ||
        eM[349] !== ed ||
        eM[350] !== eu ||
        eM[351] !== ec ||
        eM[352] !== eg ||
        eM[353] !== em ||
        eM[354] !== ek ||
        eM[355] !== ej
          ? ((ew = (0, a.jsxs)("div", {
              className: Z,
              children: [et, es, ea, ei, el, eo, er, ed, eu, ec, eg, em, ek, ej],
            })),
            (eM[341] = Z),
            (eM[342] = et),
            (eM[343] = es),
            (eM[344] = ea),
            (eM[345] = ei),
            (eM[346] = el),
            (eM[347] = eo),
            (eM[348] = er),
            (eM[349] = ed),
            (eM[350] = eu),
            (eM[351] = ec),
            (eM[352] = eg),
            (eM[353] = em),
            (eM[354] = ek),
            (eM[355] = ej),
            (eM[356] = ew))
          : (ew = eM[356]),
        ew
      )
    }
    function tX(e) {
      return { ...e, tools: { ...e.tools, hasManualSelection: !0 } }
    }
    function tq(e) {
      return { ...e, tokens: { ...e.tokens, hasManualSelection: !0 } }
    }
    function tB(e) {
      return null != e.attribution
    }
    function tG(e) {
      return { ...e, tools: { ...e.tools, hasResolved: !0 } }
    }
    function tV(e) {
      let { total: t } = e
      return t > 0
    }
    function tZ(e) {
      return { ...e, tokens: { ...e.tokens, hasResolved: !0 } }
    }
    function tQ(e) {
      return { ...e, usage: { ...e.usage, hasManualSelection: !0 } }
    }
    function tY(e) {
      return { ...e, usage: { ...e.usage, hasResolved: !0 } }
    }
    function tJ(e) {
      let { total: t } = e
      return t > 0
    }
    function t0(e) {
      let { total: t } = e
      return t > 0
    }
    function t1(e) {
      let t,
        s,
        i = (0, n.c)(14),
        {
          isPolling: l,
          actions: o,
          breakdown: r,
          data: d,
          isPersonalUsage: u,
          preservePopulatedCardLayout: c,
          consumerAnalytics: g,
          scope: m,
          status: h,
        } = e,
        f = void 0 !== g && g,
        y = d?.total ?? 0,
        x = "workspace" === m && (d?.total ?? 0) > 0
      i[0] !== l || i[1] !== y || i[2] !== x
        ? ((t = { isPolling: l, credits: y, enabled: x }), (i[0] = l), (i[1] = y), (i[2] = x), (i[3] = t))
        : (t = i[3])
      let { data: b } = (0, p.Q4)(t),
        v = "workspace" !== m || b?.estimated_usage_usd_micros == null ? null : b.estimated_usage_usd_micros / 1e6
      return (
        i[4] !== o ||
        i[5] !== r ||
        i[6] !== f ||
        i[7] !== d ||
        i[8] !== u ||
        i[9] !== c ||
        i[10] !== m ||
        i[11] !== h ||
        i[12] !== v
          ? ((s = (0, a.jsx)(eL, {
              analyticsChart: "usage_history",
              consumerAnalytics: f,
              actions: o,
              breakdown: r,
              data: d,
              estimatedSpendUsd: v,
              isPersonalUsage: u,
              preservePopulatedCardLayout: c,
              scope: m,
              status: h,
            })),
            (i[4] = o),
            (i[5] = r),
            (i[6] = f),
            (i[7] = d),
            (i[8] = u),
            (i[9] = c),
            (i[10] = m),
            (i[11] = h),
            (i[12] = v),
            (i[13] = s))
          : (s = i[13]),
        s
      )
    }
    function t2(e) {
      let t,
        s = (0, n.c)(3),
        { consumerAnalytics: i, scope: l } = e
      if (void 0 !== i && i) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, {
                id: "settings.usage.billing.credits.consumer.history.title",
                defaultMessage: "Credits history",
              })),
              (s[0] = e))
            : (e = s[0]),
          e
        )
      }
      if ("workspace" === l) {
        let e
        return (
          s[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, {
                id: "settings.usage.billing.credits.workspace.history.title",
                defaultMessage: "Credits usage history",
              })),
              (s[1] = e))
            : (e = s[1]),
          e
        )
      }
      return (
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(d.A, {
              id: "settings.usage.billing.credits.history.title",
              defaultMessage: "Credit usage history",
            })),
            (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    function t3(e) {
      let t,
        s = (0, n.c)(2),
        { children: i } = e
      return (
        s[0] !== i
          ? ((t = (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsx)(u.m, { name: "usage.local-top-chats", children: i }),
                (0, a.jsx)(u.m, { name: "codex.browser.execution", children: i }),
              ],
            })),
            (s[0] = i),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
  },
  tgIT(e, t, s) {
    let a = (0, s("H5Qk").YK)({
      control: { id: "settings.computerUse.install.title", defaultMessage: "Control" },
      computerUse: { id: "settings.computerUse.breadcrumb.computerUse", defaultMessage: "Computer use" },
      anyApp: { id: "settings.computerUse.anyApp.title", defaultMessage: "Any App" },
      safari: { id: "settings.computerUse.safari.pluginTitle", defaultMessage: "Safari" },
      messages: { id: "settings.computerUse.messages.pluginTitle", defaultMessage: "Messages" },
      manage: { id: "settings.computerUse.manage", defaultMessage: "Manage" },
      microsoftExcel: { id: "settings.computerUse.microsoftExcel.pluginTitle", defaultMessage: "Microsoft Excel" },
      microsoftExcelDescription: {
        id: "settings.computerUse.microsoftExcel.description",
        defaultMessage: "Let ChatGPT use Microsoft Excel add-in for additional control",
      },
      microsoftExcelToggleAria: {
        id: "settings.computerUse.microsoftExcel.appToggleAria",
        defaultMessage: "Toggle Microsoft Excel live control",
      },
      microsoftExcelDisableTooltip: {
        id: "settings.computerUse.microsoftExcel.disableToggleTooltip",
        defaultMessage: "Disable Microsoft Excel live control",
      },
      microsoftExcelEnableTooltip: {
        id: "settings.computerUse.microsoftExcel.enableToggleTooltip",
        defaultMessage: "Enable Microsoft Excel live control",
      },
      microsoftPowerPoint: {
        id: "settings.computerUse.microsoftPowerPoint.pluginTitle",
        defaultMessage: "Microsoft PowerPoint",
      },
      microsoftPowerPointDescription: {
        id: "settings.computerUse.microsoftPowerPoint.description",
        defaultMessage: "Let ChatGPT use Microsoft PowerPoint add-in for additional control",
      },
      microsoftPowerPointToggleAria: {
        id: "settings.computerUse.microsoftPowerPoint.appToggleAria",
        defaultMessage: "Toggle Microsoft PowerPoint live control",
      },
      microsoftPowerPointDisableTooltip: {
        id: "settings.computerUse.microsoftPowerPoint.disableToggleTooltip",
        defaultMessage: "Disable Microsoft PowerPoint live control",
      },
      microsoftPowerPointEnableTooltip: {
        id: "settings.computerUse.microsoftPowerPoint.enableToggleTooltip",
        defaultMessage: "Enable Microsoft PowerPoint live control",
      },
      microsoftWord: { id: "settings.computerUse.microsoftWord.pluginTitle", defaultMessage: "Microsoft Word" },
      microsoftWordDescription: {
        id: "settings.computerUse.microsoftWord.description",
        defaultMessage: "Let ChatGPT use Microsoft Word add-in for additional control",
      },
      microsoftWordToggleAria: {
        id: "settings.computerUse.microsoftWord.appToggleAria",
        defaultMessage: "Toggle Microsoft Word live control",
      },
      microsoftWordDisableTooltip: {
        id: "settings.computerUse.microsoftWord.disableToggleTooltip",
        defaultMessage: "Disable Microsoft Word live control",
      },
      microsoftWordEnableTooltip: {
        id: "settings.computerUse.microsoftWord.enableToggleTooltip",
        defaultMessage: "Enable Microsoft Word live control",
      },
      alwaysAllowedApps: { id: "settings.computerUse.allowedApps.title", defaultMessage: "Always-allowed apps" },
      foregroundClickSounds: {
        id: "settings.computerUse.sounds.foregroundClicks",
        defaultMessage: "Play sounds for foreground clicks",
      },
      foregroundAndBackgroundClickSounds: {
        id: "settings.computerUse.sounds.foregroundAndBackgroundClicks",
        defaultMessage: "Play sounds for foreground and background clicks",
      },
      noClickSounds: { id: "settings.computerUse.sounds.off", defaultMessage: "Don\u2019t play sounds" },
    })
    s.d(t, {}, { m: a })
  },
  QXR8(e, t, s) {
    var a = s("aPIw"),
      n = s("WSqI"),
      i = s("CpsU"),
      l = s.n(i),
      o = s("fo2r"),
      r = s("meUz"),
      d = s("Dgwo"),
      u = s("Biv6"),
      c = s("OWtl"),
      g = s("rvFo"),
      m = s("rivV")
    let h = (0, o.vU)(c.u, (e, { scope: t }) => ({
        queryKey: ["task-usage-members", e.accountId, e.hostId, e.conversationId],
        queryFn: async () => {
          let s = { stack: [], error: void 0, hasError: !1 }
          try {
            let n = (0, a._)(
                s,
                (0, d.V)(t, e.hostId).discoverSubagentDescendantSnapshot(e.conversationId, {
                  reconcile: !1,
                  includeArchived: !0,
                }),
                !1,
              ),
              i = await n
            if (!i.isComplete) return null
            return {
              ids: Array.from(new Set([e.conversationId, ...i.descendantThreads.map(({ id: e }) => (0, r.JXB)(e))])),
              observed: e.knownDescendants,
            }
          } catch (e) {
            ;((s.error = e), (s.hasError = !0))
          } finally {
            ;(0, n._)(s)
          }
        },
        retry: !1,
        staleTime: (t) => (x(t.state.data, e) ? g.D.TEN_MINUTES : 0),
        gcTime: g.D.TEN_MINUTES,
      })),
      f = (0, o.vU)(c.u, ({ accountId: e, conversationIds: t, hostId: s }, { get: a, scope: n }) => {
        let i = t.map((t) => {
          let n = s ?? a(u.sb, t) ?? a(u.qX, t)
          return {
            accountId: e,
            conversationId: t,
            hostId: n,
            knownDescendants: a(u.ew, { hostId: n, threadId: t }) ?? [],
          }
        })
        return {
          queryKey: ["task-usage-groups", i],
          enabled: null != e && i.length > 0,
          queryFn: async ({ signal: e }) => {
            let t = []
            for (let s of l()(i, 2)) {
              e.throwIfAborted()
              let a = await Promise.all(
                s.map(async (e) => {
                  let t = await n.query.getOrFetch(h, e).catch(() => null)
                  return x(t, e) ? t.ids : null
                }),
              )
              t.push(...a)
            }
            return t
          },
          gcTime: 0,
          staleTime: g.D.ONE_MINUTE,
          refetchInterval: (e) => (e.state.data?.includes(null) ? g.D.ONE_MINUTE : g.D.TEN_MINUTES),
          retry: !1,
        }
      }),
      p = (0, o.i1)(c.u, (e, { get: t }) => {
        let { groups: s, usage: a } = y(t, e)
        return {
          data: a?.data,
          isPending: !!(s?.isPending || a?.isPending),
          isLoading: !!(s?.isLoading || a?.isLoading),
          isError: !!(s?.isError || a?.isError),
          isSuccess: a?.isSuccess ?? !1,
        }
      })
    function y(
      e,
      { accountId: t, balanceUnit: s, conversationIds: a, hostId: n, includeSubagents: i, showReportedTaskSpend: l },
    ) {
      let o = a[0],
        r =
          l && 1 === a.length && null != o
            ? e(m.yy, { accountId: t, balanceUnit: s, conversationIds: a, includeCreditsAvailability: !0 })
            : null
      if (null != r && null != o) {
        let e = r.data?.get(o)
        if (!i || null == e || null != e.taskCreditStatus) return { groups: null, usage: r }
      }
      let d = i ? e(f, { accountId: t, conversationIds: a, hostId: n }) : null,
        u = null == d ? void 0 : (d.data?.filter((e) => null != e) ?? []),
        c = null == u ? a : Array.from(new Set(u.flat()))
      return null != r && 1 === c.length && c[0] === o
        ? { groups: d, usage: r }
        : {
            groups: d,
            usage:
              0 === c.length ? null : e(m.yy, { accountId: t, balanceUnit: s, conversationIds: c, taskThreadIds: u }),
          }
    }
    function x(e, t) {
      if (null == e) return !1
      let s = new Set([...e.ids, ...e.observed])
      return t.knownDescendants.every((e) => s.has(e))
    }
    s.d(
      t,
      {},
      {
        Q: async function (e, t, s) {
          let { groups: a, usage: n } = y(e.get, t)
          await Promise.all([a?.isError || a?.data?.includes(null) ? a.refetch() : void 0, n?.refetch(s)])
        },
        h: p,
      },
    )
  },
  pbco(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      i = s("RqCy"),
      l = s("JyQW"),
      o = s("PGrW"),
      r = s("FQih"),
      d = s("AApV"),
      u = s("H5Qk"),
      c = s("Uokk"),
      g = s("VsZQ"),
      m = s("kg1F"),
      h = s("WtxH"),
      f = s("O5Ra"),
      p = s("o6lh"),
      y = s("rivV")
    function x(e) {
      let t,
        s,
        r,
        u,
        m,
        x,
        w,
        _,
        A,
        C = (0, n.c)(37),
        { dimension: S, usage: U } = e,
        I = (0, g.A)(),
        T = (0, o.L7)((0, i.yv)(h.C)),
        N = (0, d.useId)()
      if (C[0] !== S || C[1] !== I || C[2] !== N || C[3] !== T || C[4] !== U.balanceUnit || C[5] !== U.groups) {
        let e,
          n,
          i,
          o,
          d = (0, y.Xz)(U.groups, S, U.balanceUnit),
          g = d.reduce(v, 0),
          h = g > 0 ? d : []
        C[13] !== S || C[14] !== I || C[15] !== T
          ? ((e = (e, t) =>
              null == e
                ? I.formatMessage(
                    {
                      id: "usageCenter.thread.breakdown.segment.unknownAriaLabel",
                      defaultMessage: "Other: {percentage}% of usage",
                    },
                    { percentage: t },
                  )
                : T && "reasoning_effort" === S && "ultra" === e
                  ? I.formatMessage(
                      {
                        id: "usageCenter.thread.breakdown.segment.proAriaLabel",
                        defaultMessage: "Pro: {percentage}% of usage",
                      },
                      { percentage: t },
                    )
                  : I.formatMessage(
                      {
                        id: "usageCenter.thread.breakdown.segment.localizedAriaLabel",
                        defaultMessage:
                          "{dimension, select, speed {{value, select, fast {Fast mode} ultrafast {Ultrafast} standard {Standard} other {{value}}}} reasoning_effort {{value, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Ultra} other {{value}}}} other {{value}}}: {percentage}% of usage",
                      },
                      { dimension: S, value: "model" === S ? (0, f.K)(e) : e, percentage: t },
                    )),
            (C[13] = S),
            (C[14] = I),
            (C[15] = T),
            (C[16] = e))
          : (e = C[16])
        let _ = e,
          A = h.map((e, t) => {
            let s = Math.round((e.amountMicros / g) * 100)
            return {
              key: e.value ?? "unknown",
              entry: e,
              ariaLabel: _(e.value, s),
              backgroundColor: p.Kj[t % p.Kj.length],
              tooltip: (0, a.jsx)(j, { dimension: S, entry: e, percentage: s }),
            }
          })
        ;((r = "flex flex-col gap-1.5"),
          (u = N),
          (m = "group"),
          C[17] !== S ? ((n = (0, a.jsx)(k, { dimension: S })), (C[17] = S), (C[18] = n)) : (n = C[18]),
          C[19] !== N || C[20] !== n
            ? ((i = (0, a.jsx)("span", { id: N, className: "text-secondary", children: n })),
              (C[19] = N),
              (C[20] = n),
              (C[21] = i))
            : (i = C[21]))
        let P =
          0 === h.length
            ? (0, a.jsx)("span", {
                className: "text-tertiary",
                children: (0, a.jsx)(c.A, {
                  id: "usageCenter.thread.breakdown.noData",
                  defaultMessage: "Not available",
                }),
              })
            : null
        ;(C[22] !== i || C[23] !== P
          ? ((x = (0, a.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [i, P] })),
            (C[22] = i),
            (C[23] = P),
            (C[24] = x))
          : (x = C[24]),
          (w = (0, a.jsx)("div", {
            className: "flex h-2 bg-text/10 [clip-path:inset(0_round_9999px)]",
            children: A.map(b),
          })),
          (t = "flex flex-wrap gap-x-4 gap-y-1.5 text-secondary"),
          C[25] !== S
            ? ((o = (e) => {
                let { key: t, entry: s, ariaLabel: n, backgroundColor: i, tooltip: o } = e
                return (0, a.jsx)(
                  l.m,
                  {
                    openDelay: 0,
                    content: o,
                    children: (0, a.jsxs)("button", {
                      className:
                        "inline-flex cursor-interaction items-center gap-1.5 rounded-sm py-px focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring",
                      "aria-label": n,
                      type: "button",
                      children: [
                        (0, a.jsx)("span", {
                          className: "size-2.5 shrink-0 rounded-full",
                          style: { backgroundColor: i },
                        }),
                        (0, a.jsx)(M, { dimension: S, value: s.value }),
                      ],
                    }),
                  },
                  t,
                )
              }),
              (C[25] = S),
              (C[26] = o))
            : (o = C[26]),
          (s = A.map(o)),
          (C[0] = S),
          (C[1] = I),
          (C[2] = N),
          (C[3] = T),
          (C[4] = U.balanceUnit),
          (C[5] = U.groups),
          (C[6] = t),
          (C[7] = s),
          (C[8] = r),
          (C[9] = u),
          (C[10] = m),
          (C[11] = x),
          (C[12] = w))
      } else ((t = C[6]), (s = C[7]), (r = C[8]), (u = C[9]), (m = C[10]), (x = C[11]), (w = C[12]))
      return (
        C[27] !== t || C[28] !== s
          ? ((_ = (0, a.jsx)("div", { className: t, children: s })), (C[27] = t), (C[28] = s), (C[29] = _))
          : (_ = C[29]),
        C[30] !== r || C[31] !== u || C[32] !== m || C[33] !== x || C[34] !== w || C[35] !== _
          ? ((A = (0, a.jsxs)("div", { className: r, "aria-labelledby": u, role: m, children: [x, w, _] })),
            (C[30] = r),
            (C[31] = u),
            (C[32] = m),
            (C[33] = x),
            (C[34] = w),
            (C[35] = _),
            (C[36] = A))
          : (A = C[36]),
        A
      )
    }
    function b(e) {
      let { key: t, entry: s, backgroundColor: n, tooltip: i } = e
      return (0, a.jsx)(
        l.m,
        {
          openDelay: 0,
          content: i,
          children: (0, a.jsx)("span", {
            className: "h-full basis-0 cursor-interaction",
            "aria-hidden": !0,
            style: { backgroundColor: n, flexGrow: s.amountMicros },
          }),
        },
        t,
      )
    }
    function v(e, t) {
      return e + t.amountMicros
    }
    function k(e) {
      let t = (0, n.c)(3),
        { dimension: s } = e
      switch (s) {
        case "model": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(c.A, { id: "usageCenter.thread.breakdown.model", defaultMessage: "Models" })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "reasoning_effort": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(c.A, { id: "usageCenter.thread.breakdown.reasoning", defaultMessage: "Reasoning" })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "speed": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(c.A, { id: "usageCenter.thread.breakdown.speed", defaultMessage: "Speed" })),
                (t[2] = e))
              : (e = t[2]),
            e
          )
        }
      }
    }
    function j(e) {
      let t,
        s,
        i,
        l,
        o,
        r = (0, n.c)(21),
        { dimension: d, entry: u, percentage: m } = e,
        h = (0, g.A)()
      return (
        r[0] !== d || r[1] !== u.value || r[2] !== m
          ? ((t = (0, a.jsx)("span", {
              className: "font-medium",
              children: (0, a.jsx)(w, { dimension: d, percentage: m, value: u.value }),
            })),
            (r[0] = d),
            (r[1] = u.value),
            (r[2] = m),
            (r[3] = t))
          : (t = r[3]),
        r[4] !== d || r[5] !== u.netNewInputTokens || r[6] !== h
          ? ((s =
              "model" === d && null != u.netNewInputTokens
                ? (0, a.jsx)("span", {
                    children: (0, a.jsx)(c.A, {
                      id: "usageCenter.thread.breakdown.tooltip.inputTokens",
                      defaultMessage: "Uncached input tokens: {count}",
                      values: { count: h.formatNumber(u.netNewInputTokens) },
                    }),
                  })
                : null),
            (r[4] = d),
            (r[5] = u.netNewInputTokens),
            (r[6] = h),
            (r[7] = s))
          : (s = r[7]),
        r[8] !== d || r[9] !== u.cachedInputTokens || r[10] !== h
          ? ((i =
              "model" === d && null != u.cachedInputTokens
                ? (0, a.jsx)("span", {
                    children: (0, a.jsx)(c.A, {
                      id: "usageCenter.thread.breakdown.tooltip.cachedInputTokens",
                      defaultMessage: "Cached input tokens: {count}",
                      values: { count: h.formatNumber(u.cachedInputTokens) },
                    }),
                  })
                : null),
            (r[8] = d),
            (r[9] = u.cachedInputTokens),
            (r[10] = h),
            (r[11] = i))
          : (i = r[11]),
        r[12] !== d || r[13] !== u.outputTokens || r[14] !== h
          ? ((l =
              "model" === d && null != u.outputTokens
                ? (0, a.jsx)("span", {
                    children: (0, a.jsx)(c.A, {
                      id: "usageCenter.thread.breakdown.tooltip.outputTokens",
                      defaultMessage: "Output tokens: {count}",
                      values: { count: h.formatNumber(u.outputTokens) },
                    }),
                  })
                : null),
            (r[12] = d),
            (r[13] = u.outputTokens),
            (r[14] = h),
            (r[15] = l))
          : (l = r[15]),
        r[16] !== t || r[17] !== s || r[18] !== i || r[19] !== l
          ? ((o = (0, a.jsxs)("div", { className: "flex flex-col gap-0.5 text-xs", children: [t, s, i, l] })),
            (r[16] = t),
            (r[17] = s),
            (r[18] = i),
            (r[19] = l),
            (r[20] = o))
          : (o = r[20]),
        o
      )
    }
    function w(e) {
      let t,
        s,
        l = (0, n.c)(15),
        { dimension: r, percentage: d, value: u } = e,
        g = (0, o.L7)((0, i.yv)(h.C))
      if (null == u) {
        let e
        return (
          l[0] !== d
            ? ((e = (0, a.jsx)(c.A, {
                id: "usageCenter.thread.breakdown.tooltip.otherPercentage",
                defaultMessage: "Other: {percentage}%",
                values: { percentage: d },
              })),
              (l[0] = d),
              (l[1] = e))
            : (e = l[1]),
          e
        )
      }
      if ("speed" === r) {
        let e
        return (
          l[2] !== d || l[3] !== u
            ? ((e = (0, a.jsx)(c.A, {
                id: "usageCenter.thread.breakdown.tooltip.speedPercentage",
                defaultMessage:
                  "{speed, select, fast {Fast mode} ultrafast {Ultrafast} standard {Standard} other {{speed}}}: {percentage}%",
                values: { percentage: d, speed: u },
              })),
              (l[2] = d),
              (l[3] = u),
              (l[4] = e))
            : (e = l[4]),
          e
        )
      }
      if ("reasoning_effort" === r) {
        let e
        if (g && "ultra" === u) {
          let e
          return (
            l[5] !== d
              ? ((e = (0, a.jsx)(c.A, {
                  id: "usageCenter.thread.breakdown.tooltip.reasoningPercentage.pro",
                  defaultMessage: "Pro: {percentage}%",
                  values: { percentage: d },
                })),
                (l[5] = d),
                (l[6] = e))
              : (e = l[6]),
            e
          )
        }
        return (
          l[7] !== d || l[8] !== u
            ? ((e = (0, a.jsx)(c.A, {
                id: "usageCenter.thread.breakdown.tooltip.reasoningPercentage",
                defaultMessage:
                  "{effort, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Ultra} other {{effort}}}: {percentage}%",
                values: { effort: u, percentage: d },
              })),
              (l[7] = d),
              (l[8] = u),
              (l[9] = e))
            : (e = l[9]),
          e
        )
      }
      return (
        l[10] !== u ? ((t = (0, f.K)(u)), (l[10] = u), (l[11] = t)) : (t = l[11]),
        l[12] !== d || l[13] !== t
          ? ((s = (0, a.jsx)(c.A, {
              id: "usageCenter.thread.breakdown.tooltip.modelPercentage",
              defaultMessage: "{model}: {percentage}%",
              values: { model: t, percentage: d },
            })),
            (l[12] = d),
            (l[13] = t),
            (l[14] = s))
          : (s = l[14]),
        s
      )
    }
    function M(e) {
      let t,
        s = (0, n.c)(12),
        { dimension: i, value: l } = e
      if (null == l) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(c.A, { id: "usageCenter.thread.breakdown.other", defaultMessage: "Other" })), (s[0] = e))
            : (e = s[0]),
          e
        )
      }
      if ("model" === i) {
        let e, t
        return (
          s[1] !== l ? ((e = (0, f.K)(l)), (s[1] = l), (s[2] = e)) : (e = s[2]),
          s[3] !== e ? ((t = (0, a.jsx)(a.Fragment, { children: e })), (s[3] = e), (s[4] = t)) : (t = s[4]),
          t
        )
      }
      if ("speed" === i)
        switch (l) {
          case "fast": {
            let e
            return (
              s[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { id: "usageCenter.thread.breakdown.fast", defaultMessage: "Fast mode" })),
                  (s[5] = e))
                : (e = s[5]),
              e
            )
          }
          case "ultrafast": {
            let e
            return (
              s[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { id: "usageCenter.thread.breakdown.ultrafast", defaultMessage: "Ultrafast" })),
                  (s[6] = e))
                : (e = s[6]),
              e
            )
          }
          case "standard": {
            let e
            return (
              s[7] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { id: "usageCenter.thread.breakdown.standard", defaultMessage: "Standard" })),
                  (s[7] = e))
                : (e = s[7]),
              e
            )
          }
          default: {
            let e
            return (
              s[8] !== l ? ((e = (0, a.jsx)(a.Fragment, { children: l })), (s[8] = l), (s[9] = e)) : (e = s[9]),
              e
            )
          }
        }
      return (
        s[10] !== l
          ? ((t = (0, r.eE)(l) ? (0, a.jsx)(m.w, { effort: l }) : (0, a.jsx)(a.Fragment, { children: l })),
            (s[10] = l),
            (s[11] = t))
          : (t = s[11]),
        t
      )
    }
    s.d(
      t,
      {},
      {
        gU: j,
        hT: M,
        x1: function (e) {
          let t,
            s,
            i,
            l,
            o,
            r,
            d,
            g,
            m,
            h = (0, n.c)(30),
            { usage: f, title: p, showCostUsd: y } = e
          if ("usd" === f.balanceUnit) {
            let e
            ;(h[0] !== f.costUsd
              ? ((e =
                  null == f.costUsd
                    ? null
                    : (0, a.jsx)(u.Gr, {
                        value: f.costUsd,
                        style: "currency",
                        currency: "USD",
                        maximumFractionDigits: 0.01 > Math.abs(f.costUsd) ? 6 : 2,
                      })),
                (h[0] = f.costUsd),
                (h[1] = e))
              : (e = h[1]),
              (t = e))
          } else if ((void 0 === y || y) && null != f.costUsd) {
            let e, s, n
            h[2] !== f.creditsUsed
              ? ((e = (0, a.jsx)(u.Gr, { value: f.creditsUsed, notation: "compact", maximumFractionDigits: 1 })),
                (h[2] = f.creditsUsed),
                (h[3] = e))
              : (e = h[3])
            let i = f.costUsd < 0.01 ? 4 : 2
            ;(h[4] !== i || h[5] !== f.costUsd
              ? ((s = (0, a.jsx)(u.Gr, {
                  value: f.costUsd,
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: i,
                })),
                (h[4] = i),
                (h[5] = f.costUsd),
                (h[6] = s))
              : (s = h[6]),
              h[7] !== e || h[8] !== s
                ? ((n = (0, a.jsx)(c.A, {
                    id: "usageCenter.thread.breakdown.total",
                    defaultMessage: "{creditCount} credits \xb7 {cost}",
                    values: { creditCount: e, cost: s },
                  })),
                  (h[7] = e),
                  (h[8] = s),
                  (h[9] = n))
                : (n = h[9]),
              (t = n))
          } else {
            let e
            ;(h[10] !== f.creditsUsed
              ? ((e = (0, a.jsx)(c.A, {
                  id: "usageCenter.thread.breakdown.totalCreditsOnly",
                  defaultMessage: "{creditCount} credits",
                  values: {
                    creditCount: (0, a.jsx)(u.Gr, {
                      value: f.creditsUsed,
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }),
                  },
                })),
                (h[10] = f.creditsUsed),
                (h[11] = e))
              : (e = h[11]),
              (t = e))
          }
          return (
            h[12] !== p
              ? ((s =
                  p ??
                  (0, a.jsx)(c.A, { id: "usageCenter.thread.breakdown.title", defaultMessage: "Usage in this chat" })),
                (h[12] = p),
                (h[13] = s))
              : (s = h[13]),
            h[14] !== s
              ? ((i = (0, a.jsx)("span", { className: "min-w-0 truncate font-semibold text-default", children: s })),
                (h[14] = s),
                (h[15] = i))
              : (i = h[15]),
            h[16] !== t
              ? ((l = (0, a.jsx)("span", { className: "shrink-0 text-secondary tabular-nums", children: t })),
                (h[16] = t),
                (h[17] = l))
              : (l = h[17]),
            h[18] !== i || h[19] !== l
              ? ((o = (0, a.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [i, l] })),
                (h[18] = i),
                (h[19] = l),
                (h[20] = o))
              : (o = h[20]),
            h[21] !== f
              ? ((r = (0, a.jsx)(x, { dimension: "model", usage: f })),
                (d = (0, a.jsx)(x, { dimension: "reasoning_effort", usage: f })),
                (g = (0, a.jsx)(x, { dimension: "speed", usage: f })),
                (h[21] = f),
                (h[22] = r),
                (h[23] = d),
                (h[24] = g))
              : ((r = h[22]), (d = h[23]), (g = h[24])),
            h[25] !== o || h[26] !== r || h[27] !== d || h[28] !== g
              ? ((m = (0, a.jsxs)("div", {
                  className: "flex min-w-0 flex-1 flex-col gap-3 px-3 py-2 text-xs leading-4 select-none",
                  children: [o, r, d, g],
                })),
                (h[25] = o),
                (h[26] = r),
                (h[27] = d),
                (h[28] = g),
                (h[29] = m))
              : (m = h[29]),
            m
          )
        },
        zC: k,
      },
    )
  },
}
//# sourceMappingURL=22207.d94a4f1a8c.js.map
