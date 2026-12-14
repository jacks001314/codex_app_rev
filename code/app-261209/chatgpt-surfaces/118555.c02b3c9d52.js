export const __rspack_esm_ids = [118555]
export const __webpack_modules__ = {
  Uj87(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      a = n("VsZQ"),
      i = n("Uokk"),
      r = n("fd5U"),
      l = n("MrQ5"),
      c = n("bVeK")
    let d = {
      connected: "bg-green",
      connecting: "bg-orange",
      restarting: "bg-orange",
      offline: "bg-orange",
      disconnected: "bg-codex-description",
      unknown: "bg-codex-description",
      error: "bg-red",
    }
    function u(e) {
      let t,
        n,
        a,
        i = (0, o.c)(8),
        { status: l, isTaskAccessBlocked: d, children: u } = e,
        m = void 0 !== d && d
      return (
        i[0] !== m || i[1] !== l ? ((t = h(l, m)), (i[0] = m), (i[1] = l), (i[2] = t)) : (t = i[2]),
        i[3] !== u ? ((n = u ?? (0, s.jsx)(c.zYJ, {})), (i[3] = u), (i[4] = n)) : (n = i[4]),
        i[5] !== t || i[6] !== n
          ? ((a = (0, s.jsx)(r.o, { color: t, children: n })), (i[5] = t), (i[6] = n), (i[7] = a))
          : (a = i[7]),
        a
      )
    }
    function m(e) {
      let t,
        n,
        a,
        r,
        l = (0, o.c)(11),
        { status: c, isTaskAccessBlocked: d, children: u } = e,
        m = void 0 !== d && d
      l[0] !== m || l[1] !== c ? ((t = h(c, m)), (l[0] = m), (l[1] = c), (l[2] = t)) : (t = l[2])
      let p = `size-2 shrink-0 rounded-full ${t}`
      return (
        l[3] !== p
          ? ((n = (0, s.jsx)("span", { "aria-hidden": !0, className: p })), (l[3] = p), (l[4] = n))
          : (n = l[4]),
        l[5] !== u || l[6] !== c
          ? ((a =
              u ??
              (0, s.jsx)(i.A, {
                id: "composer.newTask.computerStatusTooltip",
                defaultMessage:
                  "{status, select, connected {Ready to use} connecting {Connecting\u2026} restarting {Restarting\u2026} disconnected {Disconnected} offline {Offline} error {Connection failed} other {Couldn\u2019t check status}}",
                values: { status: c },
              })),
            (l[5] = u),
            (l[6] = c),
            (l[7] = a))
          : (a = l[7]),
        l[8] !== n || l[9] !== a
          ? ((r = (0, s.jsxs)("span", { className: "flex items-center gap-2", children: [n, a] })),
            (l[8] = n),
            (l[9] = a),
            (l[10] = r))
          : (r = l[10]),
        r
      )
    }
    function h(e, t) {
      return t ? d.error : d[e]
    }
    n.d(
      t,
      {},
      {
        Gp: u,
        MJ: function (e) {
          let t,
            n,
            i,
            r,
            c,
            d,
            h,
            p,
            f,
            g,
            x = (0, o.c)(24)
          x[0] !== e
            ? (({ connectionType: t, status: r, isTaskAccessBlocked: c, tooltipText: d, leftIcon: n, ...i } = e),
              (x[0] = e),
              (x[1] = t),
              (x[2] = n),
              (x[3] = i),
              (x[4] = r),
              (x[5] = c),
              (x[6] = d))
            : ((t = x[1]), (n = x[2]), (i = x[3]), (r = x[4]), (c = x[5]), (d = x[6]))
          let b = void 0 !== c && c,
            y = (0, a.A)()
          x[7] !== t || x[8] !== y || x[9] !== r
            ? ((h = y.formatMessage(
                {
                  id: "composer.newTask.computerConnectionRouteStatus",
                  defaultMessage:
                    "{connectionType, select, ssh {SSH} wsl {WSL} environmentService {Environment service} other {Remote control}}, {status, select, connected {Connected} connecting {Connecting} restarting {Restarting} disconnected {Disconnected} offline {Offline} error {Connection failed} other {Couldn\u2019t check status}}",
                },
                { connectionType: t, status: r },
              )),
              (x[7] = t),
              (x[8] = y),
              (x[9] = r),
              (x[10] = h))
            : (h = x[10])
          let v = h,
            j = "string" == typeof d ? d : v
          return (
            x[11] !== b || x[12] !== r || x[13] !== d
              ? ((p = b && null != d ? d : (0, s.jsx)(m, { status: r, isTaskAccessBlocked: b, children: d })),
                (x[11] = b),
                (x[12] = r),
                (x[13] = d),
                (x[14] = p))
              : (p = x[14]),
            x[15] !== b || x[16] !== n || x[17] !== r
              ? ((f = (0, s.jsx)(u, { status: r, isTaskAccessBlocked: b, children: n })),
                (x[15] = b),
                (x[16] = n),
                (x[17] = r),
                (x[18] = f))
              : (f = x[18]),
            x[19] !== i || x[20] !== j || x[21] !== p || x[22] !== f
              ? ((g = (0, s.jsx)(l.ms.Item, {
                  ...i,
                  variant: "detail",
                  tooltipColor: "default",
                  "aria-description": j,
                  tooltipText: p,
                  leftIcon: f,
                })),
                (x[19] = i),
                (x[20] = j),
                (x[21] = p),
                (x[22] = f),
                (x[23] = g))
              : (g = x[23]),
            g
          )
        },
        vb: m,
      },
    )
  },
  RrV5(e, t, n) {
    var s = n("fo2r"),
      o = n("meUz"),
      a = n("SPnB"),
      i = n("Kwur"),
      r = n("TYK1"),
      l = n("OWtl"),
      c = n("OHD8"),
      d = n("VDGE")
    let u = (0, s.vU)(l.u, (e, { get: t, scope: n }) => {
      let s = t(a.chatGptAuthenticatedAccountId$),
        o = t(a.chatGptAuthenticatedUserId$),
        i = t(a.o8)
      return {
        enabled: null != s && null != o,
        queryKey: ["cloud-aeon-environment-status", s, o, e],
        queryFn: async ({ signal: t }) => {
          if (null == s || null == o) throw Error("Your dot\u2019s computer status requires an account")
          let a = await n.query.getOrFetch(r.cloudAeonByThreadId$, e)
          if ((t.throwIfAborted(), null == a)) return { environmentId: null, status: "unknown", capabilities: [] }
          try {
            let n = await m({
              accountId: s,
              aeonId: a.id,
              authenticatedUserId: i ?? void 0,
              connectionThreadId: e,
              signal: t,
            })
            return null == i ? n : { ...n, requestTarget: { aeonId: a.id, authenticatedUserId: i } }
          } catch (e) {
            if (e instanceof d.fk && 404 === e.status)
              return { environmentId: null, status: "unknown", capabilities: [] }
            throw e
          }
        },
        gcTime: 0,
        retry: !1,
        staleTime: 0,
        refetchInterval: (e) =>
          e.state.data?.capabilities.some((e) => "remote_desktop" === e.type && "starting" === e.status) ? 1e3 : 5e3,
      }
    })
    function m({ accountId: e, authenticatedUserId: t, aeonId: n, connectionThreadId: s, signal: o }) {
      return i.Request.safeGet("/tbo/{tbo_id}/environment/status", {
        additionalHeaders: { "ChatGPT-Account-ID": e },
        expectedIdentity: null == t ? void 0 : { accountId: e, userId: t },
        parameters: { path: { tbo_id: n }, query: { thread_id: s } },
        signal: o,
      })
    }
    n.d(
      t,
      {},
      {
        At: u,
        NG: function (e, t) {
          if (t) return "status_failed"
          let n = e?.capabilities.find((e) => "remote_desktop" === e.type)
          return n?.status === "failed"
            ? "startup_failed"
            : e?.status === "connected" &&
                n?.status !== "starting" &&
                (n?.status !== "ready" || null == e.environmentId)
              ? "status_failed"
              : void 0
        },
        iH: async function (e) {
          let { connectionThreadId: t, readyEnvironmentId: n, signal: s } = e
          if ((s.throwIfAborted(), null != n)) return { kind: "ready", environmentId: n }
          let a = !0
          for (;;) {
            s.throwIfAborted()
            let n = !a || !0 === e.waitingForStartup,
              r = await m(e).catch((e) => {
                if (n && e instanceof Error && (0, c.$)(e)) return null
                throw e
              })
            s.throwIfAborted()
            let l = r?.capabilities.find((e) => "remote_desktop" === e.type)
            if (l?.status === "ready" && r?.environmentId != null)
              return (a || e.onStartupChange?.("ready"), { kind: "ready", environmentId: r.environmentId })
            if (l?.status === "failed") throw Error("Dot computer startup failed")
            let d = !n && l?.status !== "starting"
            if (d && (!e.canWake || r?.status !== "offline")) throw Error("Dot computer unavailable")
            if ((a && (e.onStartupChange?.("starting"), (a = !1)), d)) {
              let n = await (async function ({ accountId: e, authenticatedUserId: t, aeonId: n, signal: s }) {
                let { root_thread_id: a } = await i.Request.safePost("/tbo/{tbo_id}/environment/wake", {
                  parameters: { path: { tbo_id: n } },
                  additionalHeaders: { [o.zBc]: e },
                  expectedIdentity: { accountId: e, userId: t },
                  retry: !1,
                  signal: s,
                })
                if ((s.throwIfAborted(), null == a)) throw Error("Dot computer unavailable")
                return (0, o.JXB)(a)
              })(e)
              if ((e.onWakeAccepted?.(), e.followCurrentRoot && n !== t))
                return { kind: "redirect", connectionThreadId: n }
            }
            let u = (0, o.udX)(),
              h = setTimeout(() => u.resolve(void 0), 1e3)
            try {
              await (0, o._qC)(u.promise, s)
            } finally {
              clearTimeout(h)
            }
          }
        },
      },
    )
  },
  U0e9(e, t, n) {
    n.d(t, { w: () => A })
    var s = n("alUj"),
      o = n("niyd"),
      a = n("Qj3r"),
      i = n("HVBu"),
      r = n.n(i),
      l = n("fo2r"),
      c = n("AApV"),
      d = n("Uokk"),
      u = n("RU3e"),
      m = n("SPnB"),
      h = n("MrQ5"),
      p = n("pDbL"),
      f = n("SGsN"),
      g = n("TjnS"),
      x = n("TYK1"),
      b = n("tSEg"),
      y = n("rvFo"),
      v = n("RrV5"),
      j = n("af1Y"),
      w = n("hL0E"),
      _ = n("meUz"),
      C = n("Kwur"),
      k = n("eShZ"),
      I = n("FrId"),
      M = n("LLPw")
    function A(e) {
      let t,
        n,
        i,
        A,
        S,
        N,
        D,
        T,
        O = (0, o.c)(49),
        { conversationId: R, dot: U, triggerButton: F, align: B, submenu: E, onViewerOpen: z } = e,
        P = (0, l.gh)(b.GD),
        L = (0, l.Ul)(u.PT),
        [q, W] = (0, c.useState)(!1),
        K = (0, l.Ul)(m.chatGptAuthenticatedAccountId$),
        $ = (0, l.Ul)(m.o8),
        V = (0, l.uO)(j.g, R),
        Q = (0, l.Ul)(V.connectionThreadId$)
      O[0] !== U ? ((t = (0, g.QU)(U)), (O[0] = U), (O[1] = t)) : (t = O[1])
      let G = t,
        H = null != U && !U.is_paused && !U.isSafetyFlagged && null == U.safety_flag,
        Y = U?.id ?? null
      O[2] !== K || O[3] !== $ || O[4] !== Q || O[5] !== R || O[6] !== Y
        ? ((n = { accountId: K, authenticatedUserId: $, conversationId: R, connectionThreadId: Q, dotId: Y }),
          (O[2] = K),
          (O[3] = $),
          (O[4] = Q),
          (O[5] = R),
          (O[6] = Y),
          (O[7] = n))
        : (n = O[7])
      let J = n,
        Z = (0, l.uO)(I.K, J),
        X = L && H && !G,
        ee = X && null != K && null != $,
        et = (0, l.Ul)(q && X ? Z : null),
        en = L && q && null == et,
        es = ["dot-browser-window-entry", K, $, H ? U.id : null, Q, G ? "view-only" : null]
      O[8] !== K || O[9] !== $ || O[10] !== H || O[11] !== Q || O[12] !== U || O[13] !== P || O[14] !== G
        ? ((i = async function (e) {
            if (!H || null == K || null == $) return null
            if (G) return { threadId: Q, inventory: null }
            let t = AbortSignal.any([e, AbortSignal.timeout(9e5)]),
              n = { accountId: K, authenticatedUserId: $, aeonId: U.id, connectionThreadId: Q, signal: t },
              s = await (0, v.iH)({ ...n, canWake: "active" === U.status, followCurrentRoot: (0, x.h2)(U, Q) }),
              o = Q,
              a = s
            if ("redirect" === s.kind) {
              o = s.connectionThreadId
              let e = await P.query.getOrFetch(x.cloudAeonByThreadId$, o)
              if ((t.throwIfAborted(), e?.id !== U.id)) throw Error("Prepared root belongs to a different Dot")
              a = await (0, v.iH)({
                ...n,
                connectionThreadId: o,
                followCurrentRoot: !1,
                canWake: !1,
                waitingForStartup: !0,
              })
            }
            if ("ready" !== a.kind) throw Error("Dot computer unavailable")
            return (async function (
              { accountId: e, authenticatedUserId: t, dotId: n, environmentId: s, threadId: o },
              a,
            ) {
              try {
                let i = await C.Request.safeGet("/browser/windows", {
                  expectedIdentity: { accountId: e, userId: t },
                  additionalHeaders: { [_.zBc]: e, "x-openai-use-sheep": "1" },
                  parameters: { query: { tbo_id: n, thread_id: o, environment_id: s } },
                  signal: a,
                })
                return {
                  threadId: o,
                  environmentId: s,
                  inventory: {
                    windows: i.windows.map(({ id: e, name: t, tab_count: n }) => ({ id: e, name: t, tabCount: n })),
                    activeWindowId: i.active_window_id,
                  },
                }
              } catch (e) {
                if (e instanceof k.FetchError && (403 === e.status || 404 === e.status || 501 === e.status))
                  return { threadId: o, inventory: null }
                throw e
              }
            })({ accountId: K, authenticatedUserId: $, dotId: U.id, threadId: o, environmentId: a.environmentId }, t)
          }),
          (O[8] = K),
          (O[9] = $),
          (O[10] = H),
          (O[11] = Q),
          (O[12] = U),
          (O[13] = P),
          (O[14] = G),
          (O[15] = i))
        : (i = O[15])
      let eo = i
      O[16] !== eo
        ? ((A = (e) => {
            let { signal: t } = e
            return eo(t)
          }),
          (O[16] = eo),
          (O[17] = A))
        : (A = O[17])
      let {
        data: ea,
        isError: ei,
        isLoading: er,
        isSuccess: el,
        refetch: ec,
      } = (0, a.I)({
        queryKey: es,
        subscribed: en,
        enabled: en,
        queryFn: A,
        retry: !1,
        retryOnMount: !0,
        refetchOnMount: !0,
        staleTime: y.D.FIVE_SECONDS,
        gcTime: y.D.THIRTY_SECONDS,
      })
      O[18] !== Q || O[19] !== et || O[20] !== ea
        ? ((S = null == et ? ea : { threadId: Q, ...et }), (O[18] = Q), (O[19] = et), (O[20] = ea), (O[21] = S))
        : (S = O[21])
      let ed = S
      O[22] !== z || O[23] !== P
        ? ((N = function (e, t) {
            ;(0, w.tJ)(P, void 0, { connectionThreadId: e, handoff: t }) && z?.()
          }),
          (O[22] = z),
          (O[23] = P),
          (O[24] = N))
        : (N = O[24])
      let eu = N,
        em = function (e, t) {
          let n,
            o = void 0 === t ? ed : t
          if (!ee) return
          if (null == e) n = { dotId: U.id, target: { new_window: !0 } }
          else {
            if (o?.inventory == null) return
            n = { environmentId: o.environmentId, target: { window_id: e } }
          }
          let a = o?.threadId ?? Q,
            i = crypto.randomUUID()
          eu(a, {
            ...n,
            requestId: i,
            connectionThreadId: a,
            onResult: r()((t) => {
              if ((V.clearHandoff(i), "cancelled" !== t)) {
                P.queryClient.invalidateQueries({ queryKey: es, exact: !0, refetchType: "none" })
                let e = P.get(I.K, { ...J, connectionThreadId: P.get(V.connectionThreadId$) })
                null != e && ("dotId" in n || e.environmentId === n.environmentId) && e.inventory.refresh()
              }
              ;("error" === t || "timeout" === t) &&
                P.get(f.Id).danger((0, s.jsx)(M.J, { windowId: e }), {
                  errorAnalytics: { toastId: "orbit.computer.windowActionFailed" },
                })
            }),
          })
        },
        eh = function () {
          if ((q && ep(!1), E?.close(), E && P.get(w.jh))) return void (0, w.TD)(P)
          let e = P.get(V.handoff$)
          if (ee && null != e && "dotId" in e && e.dotId === U.id && e.connectionThreadId === Q) return void eu(Q, e)
          let t = ee ? P.get(Z) : null
          if (null != t) {
            let { activeWindowId: e, windows: n } = t.inventory
            if (
              !n.some((t) => {
                let { id: n } = t
                return n === e
              })
            )
              return void em(n[0]?.id ?? null, { threadId: Q, ...t })
          }
          eu(ed?.threadId ?? Q)
        }
      function ep(e) {
        ;(e && X && P.get(Z)?.inventory.refresh(), W(e))
      }
      let ef = function (e) {
        !e.defaultPrevented && ("Enter" === e.key || " " === e.key) && (e.preventDefault(), e.repeat || eh())
      }
      if (null == et && ei) {
        let e, t, n
        ;(O[25] !== ec
          ? ((e = (e) => {
              ;(e.preventDefault(), ec({ cancelRefetch: !1 }))
            }),
            (O[25] = ec),
            (O[26] = e))
          : (e = O[26]),
          O[27] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(d.A, {
                id: "orbit.computer.retryLoadingWindows",
                defaultMessage: "Retry loading windows",
              })),
              (O[27] = t))
            : (t = O[27]),
          O[28] !== e
            ? ((n = (0, s.jsx)(h.ms.Item, { onSelect: e, children: t })), (O[28] = e), (O[29] = n))
            : (n = O[29]),
          (D = n))
      } else if (null != ed && null == ed.inventory) {
        let e, t, n
        ;(O[30] !== ed.threadId || O[31] !== eu
          ? ((e = () => eu(ed.threadId)), (O[30] = ed.threadId), (O[31] = eu), (O[32] = e))
          : (e = O[32]),
          O[33] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(d.A, {
                id: "orbit.computer.openBrowserWithoutWindowSelection",
                defaultMessage: "Open browser",
              })),
              (O[33] = t))
            : (t = O[33]),
          O[34] !== e
            ? ((n = (0, s.jsx)(h.ms.Item, { leftIconAsset: p.Z, onSelect: e, children: t })), (O[34] = e), (O[35] = n))
            : (n = O[35]),
          (D = n))
      } else if (null == ed && el) {
        let e
        ;(O[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(h.ms.Item, {
              disabled: !0,
              children: (0, s.jsx)(d.A, {
                id: "orbit.computer.browserWindowSelectionUnavailable",
                defaultMessage: "Window selection unavailable",
              }),
            })),
            (O[36] = e))
          : (e = O[36]),
          (D = e))
      }
      let eg = M.Y,
        ex = E && { label: E.label, onSelect: eh, onTriggerKeyDown: ef },
        eb =
          F &&
          (0, c.cloneElement)(F, {
            "aria-keyshortcuts": "ArrowDown",
            onClick: (e) => {
              ;(F.props.onClick?.(e), e.defaultPrevented || 0 !== e.button || e.ctrlKey || (e.preventDefault(), eh()))
            },
            onKeyDown: (e) => {
              ;(F.props.onKeyDown?.(e), ef(e))
            },
          }),
        ey = ed?.inventory?.windows,
        ev = null == ed && er
      return (
        O[37] !== eg ||
        O[38] !== B ||
        O[39] !== ee ||
        O[40] !== ep ||
        O[41] !== q ||
        O[42] !== em ||
        O[43] !== D ||
        O[44] !== ex ||
        O[45] !== eb ||
        O[46] !== ey ||
        O[47] !== ev
          ? ((T = (0, s.jsx)(eg, {
              submenu: ex,
              triggerButton: eb,
              align: B,
              windows: ey,
              isLoadingWindows: ev,
              statusItem: D,
              canCreateWindow: ee,
              open: q,
              openOnHover: !0,
              selectWindow: em,
              onOpenChange: ep,
            })),
            (O[37] = eg),
            (O[38] = B),
            (O[39] = ee),
            (O[40] = ep),
            (O[41] = q),
            (O[42] = em),
            (O[43] = D),
            (O[44] = ex),
            (O[45] = eb),
            (O[46] = ey),
            (O[47] = ev),
            (O[48] = T))
          : (T = O[48]),
        T
      )
    }
  },
  FrId(e, t, n) {
    var s = n("fo2r"),
      o = n("OWtl")
    let a = (0, s.bD)(o.u, (e) => null, void 0, { autoDispose: !0 })
    n.d(t, {}, { K: a })
  },
  LLPw(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      a = n("nGRg"),
      i = n("ZNWR"),
      r = n("Uokk"),
      l = n("VsZQ"),
      c = n("ygO2"),
      d = n("MrQ5"),
      u = n("HOLv"),
      m = n("bVeK"),
      h = n("RNul")
    let p = (0, s.jsx)(r.A, { id: "orbit.computer.browserWindows", defaultMessage: "Browser windows" })
    n.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            n = (0, o.c)(2),
            { windowId: a } = e
          return (
            n[0] !== a
              ? ((t =
                  null == a
                    ? (0, s.jsx)(r.A, {
                        id: "orbit.computer.createWindowFailed",
                        defaultMessage: "Couldn\u2019t confirm the new browser window",
                      })
                    : (0, s.jsx)(r.A, {
                        id: "orbit.computer.switchWindowFailed",
                        defaultMessage: "Couldn\u2019t switch browser windows",
                      })),
                (n[0] = a),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
        Y: function (e) {
          let t,
            n,
            f,
            g,
            x,
            b,
            y,
            v,
            j,
            w,
            _,
            C,
            k = (0, o.c)(42),
            {
              windows: I,
              activeWindowId: M,
              selectWindow: A,
              open: S,
              openOnHover: N,
              onOpenChange: D,
              canCreateWindow: T,
              triggerButton: O,
              align: R,
              submenu: U,
              isPending: F,
              isLoadingWindows: B,
              statusItem: E,
            } = e,
            z = void 0 === R ? "center" : R,
            P = void 0 !== F && F,
            L = void 0 !== B && B,
            q = (0, l.A)()
          if (k[0] !== I) {
            t = []
            let e = 0
            for (let { id: n, name: o, tabCount: a } of I ?? []) {
              if (null != o) {
                t.push({ id: n, label: o, tabCount: a })
                continue
              }
              ;((e += 1),
                t.push({
                  id: n,
                  tabCount: a,
                  label: (0, s.jsx)(r.A, {
                    id: "orbit.computer.browserWindowNumber",
                    defaultMessage: "Window {number, number}",
                    values: { number: e },
                  }),
                }))
            }
            ;((k[0] = I), (k[1] = t))
          } else t = k[1]
          ;(k[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, s.jsx)("span", { className: "truncate", children: p })), (k[2] = n))
            : (n = k[2]),
            k[3] !== q || k[4] !== L
              ? ((f =
                  L &&
                  (0, s.jsx)("span", {
                    role: "status",
                    "aria-label": q.formatMessage({
                      id: "orbit.computer.loadingBrowserWindowList",
                      defaultMessage: "Loading windows",
                    }),
                    className: "inline-flex shrink-0 pe-0.5",
                    children: (0, s.jsx)(h.y, { as: "span", className: "icon-xs" }),
                  })),
                (k[3] = q),
                (k[4] = L),
                (k[5] = f))
              : (f = k[5]),
            k[6] !== f
              ? ((g = (0, s.jsxs)(d.ms.Title, { className: "justify-between gap-4", children: [n, f] })),
                (k[6] = f),
                (k[7] = g))
              : (g = k[7]),
            k[8] !== A || k[9] !== t
              ? ((x = t.map((e) => {
                  let { id: t, label: n, tabCount: o } = e
                  return (0, s.jsx)(
                    d.ms.Item,
                    {
                      leftIconAsset: i.I,
                      rightText:
                        null == o
                          ? void 0
                          : (0, s.jsx)("span", {
                              className: "ms-2 whitespace-nowrap text-secondary tabular-nums",
                              children: (0, s.jsx)(r.A, {
                                id: "orbit.computer.browserWindowTabCount",
                                defaultMessage: "{count, plural, one {# tab} other {# tabs}}",
                                values: { count: o },
                              }),
                            }),
                      onSelect: () => A(t),
                      children: n,
                    },
                    t,
                  )
                })),
                (k[8] = A),
                (k[9] = t),
                (k[10] = x))
              : (x = k[10]))
          let W = !(void 0 === T || T)
          ;(k[11] !== A ? ((b = () => A(null)), (k[11] = A), (k[12] = b)) : (b = k[12]),
            k[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((y = (0, s.jsx)(r.A, { id: "orbit.computer.newBrowserWindow", defaultMessage: "New browser window" })),
                (k[13] = y))
              : (y = k[13]),
            k[14] !== b || k[15] !== W
              ? ((v = (0, s.jsx)(d.ms.Item, { disabled: W, leftIconAsset: a.f, onSelect: b, children: y })),
                (k[14] = b),
                (k[15] = W),
                (k[16] = v))
              : (v = k[16]),
            k[17] !== E || k[18] !== v || k[19] !== g || k[20] !== x
              ? ((j = (0, s.jsxs)(s.Fragment, { children: [g, E, x, v] })),
                (k[17] = E),
                (k[18] = v),
                (k[19] = g),
                (k[20] = x),
                (k[21] = j))
              : (j = k[21]))
          let K = j
          if (U) {
            let e
            return (
              k[22] !== K || k[23] !== D || k[24] !== S || k[25] !== U
                ? ((e = (0, s.jsx)(d.ms.FlyoutSubmenuItem, {
                    ...U,
                    LeftIcon: m.b1_,
                    contentWidth: "menuReadout",
                    open: S,
                    onOpenChange: D,
                    children: K,
                  })),
                  (k[22] = K),
                  (k[23] = D),
                  (k[24] = S),
                  (k[25] = U),
                  (k[26] = e))
                : (e = k[26]),
              e
            )
          }
          k[27] !== M || k[28] !== t
            ? ((w = t.find((e) => {
                let { id: t } = e
                return t === M
              })),
              (k[27] = M),
              (k[28] = t),
              (k[29] = w))
            : (w = k[29])
          let $ = w
          return (
            k[30] !== $?.label || k[31] !== P || k[32] !== O
              ? ((_ =
                  O ??
                  (0, s.jsxs)(c.$, {
                    "aria-busy": P || void 0,
                    className: "max-w-full",
                    color: "ghostActive",
                    disabled: P,
                    size: "formatToolbar",
                    children: [
                      (0, s.jsx)(u.I, { asset: i.I }),
                      (0, s.jsx)("span", { className: "truncate", dir: "auto", children: $?.label ?? p }),
                      (0, s.jsx)(m.Awc, { className: "text-secondary" }),
                    ],
                  })),
                (k[30] = $?.label),
                (k[31] = P),
                (k[32] = O),
                (k[33] = _))
              : (_ = k[33]),
            k[34] !== z || k[35] !== P || k[36] !== K || k[37] !== D || k[38] !== S || k[39] !== N || k[40] !== _
              ? ((C = (0, s.jsx)(d.Ab, {
                  align: z,
                  contentWidth: "menuReadout",
                  disabled: P,
                  size: "compact",
                  open: S,
                  openOnHover: N,
                  onOpenChange: D,
                  triggerButton: _,
                  children: K,
                })),
                (k[34] = z),
                (k[35] = P),
                (k[36] = K),
                (k[37] = D),
                (k[38] = S),
                (k[39] = N),
                (k[40] = _),
                (k[41] = C))
              : (C = k[41]),
            C
          )
        },
      },
    )
  },
  MCPV(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      a = n("fd5U"),
      i = n("DV3c"),
      r = n("SFmV")
    n.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            n,
            l,
            c,
            d = (0, o.c)(26),
            {
              leading: u,
              leadingThumbnail: m,
              badge: h,
              compact: p,
              hideStatus: f,
              label: g,
              status: x,
              statusRole: b,
              labelId: y,
              statusId: v,
              actions: j,
              onClick: w,
              renderTrigger: _,
            } = e,
            C = void 0 !== m && m,
            k = void 0 !== p && p,
            I = void 0 !== f && f,
            M = void 0 === b ? "status" : b
          ;(d[0] !== h || d[1] !== u || d[2] !== C
            ? ((t = C
                ? (0, s.jsx)(r.M, { children: u })
                : (0, s.jsx)(i.x.ItemLeading, {
                    variant: "custom",
                    children: (0, s.jsx)(a.o, {
                      badgeEnabled: null != h,
                      color: "offline" === h ? "bg-text-tertiary" : "bg-green",
                      borderColor: "border-surface",
                      position: "bottom-right",
                      children: u,
                    }),
                  })),
              (d[0] = h),
              (d[1] = u),
              (d[2] = C),
              (d[3] = t))
            : (t = d[3]),
            d[4] !== k || d[5] !== I || d[6] !== g || d[7] !== y || d[8] !== x || d[9] !== v || d[10] !== M
              ? ((n = k
                  ? (0, s.jsx)(i.x.ItemLabel, {
                      truncate: !1,
                      children: (0, s.jsxs)("span", {
                        className: "flex min-w-0 flex-col gap-0.5 wrap-anywhere whitespace-normal",
                        children: [
                          (0, s.jsx)("span", { id: y, children: g }),
                          null != x &&
                            (0, s.jsx)("span", {
                              id: v,
                              role: M,
                              className: I ? "sr-only" : "text-xs text-tertiary",
                              children: x,
                            }),
                        ],
                      }),
                    })
                  : (0, s.jsx)(i.x.ItemLabel, {
                      id: y,
                      description: null == x ? null : (0, s.jsx)("span", { id: v, role: M, children: x }),
                      children: g,
                    })),
                (d[4] = k),
                (d[5] = I),
                (d[6] = g),
                (d[7] = y),
                (d[8] = x),
                (d[9] = v),
                (d[10] = M),
                (d[11] = n))
              : (n = d[11]),
            d[12] !== t || d[13] !== n
              ? ((l = (0, s.jsxs)(s.Fragment, { children: [t, n] })), (d[12] = t), (d[13] = n), (d[14] = l))
              : (l = d[14]))
          let A = l,
            S = null != w || null != _,
            N = A
          if (S) {
            let e, t
            d[15] !== A || d[16] !== w
              ? ((e = (0, s.jsx)(i.x.ItemTrigger, { onClick: w, children: A })), (d[15] = A), (d[16] = w), (d[17] = e))
              : (e = d[17])
            let n = e
            ;(d[18] !== _ || d[19] !== n ? ((t = _?.(n) ?? n), (d[18] = _), (d[19] = n), (d[20] = t)) : (t = d[20]),
              (N = t))
          }
          let D = !C
          return (
            d[21] !== j || d[22] !== S || d[23] !== N || d[24] !== D
              ? ((c = (0, s.jsxs)(i.x.Item, {
                  className: "select-none",
                  interactive: S,
                  showChevron: D,
                  children: [N, j],
                })),
                (d[21] = j),
                (d[22] = S),
                (d[23] = N),
                (d[24] = D),
                (d[25] = c))
              : (c = d[25]),
            c
          )
        },
      },
    )
  },
  KgPe(e, t, n) {
    var s = n("fo2r"),
      o = n("RrV5"),
      a = n("af1Y"),
      i = n("hL0E"),
      r = n("OWtl"),
      l = n("tSEg"),
      c = n("OMIV"),
      d = n("co8k")
    let u = (0, s.un)(l.GD, ({ get: e }) => ({ cloud: e(i.vL), desktop: e(c.JW, d.aj) })),
      m = (0, s.i1)(r.u, (e, { get: t }) => {
        let n = t(a.g, e),
          s = t(n.connectionThreadId$),
          { data: i, isError: r, isPending: l } = t(o.At, s)
        return {
          connectionThreadId: s,
          status: r ? "unknown" : (i?.capabilities.find((e) => "remote_desktop" === e.type)?.status ?? i?.status),
          isLoading: l,
        }
      }),
      h = (0, s.i1)(l.GD, (e, { get: t }) => {
        let n = t(u).desktop ? t(d.ih, e) : null
        return n?.connectionStatus !== "loading" || null != n.error || null != n.addDeviceBlockedReason
      })
    n.d(t, {}, { CQ: m, DT: h, FA: u })
  },
  uBZQ(e, t, n) {
    n.d(t, { n: () => ec })
    var s = n("alUj"),
      o = n("niyd"),
      a = n("fo2r"),
      i = n("Uokk"),
      r = n("VsZQ"),
      l = n("bVeK"),
      c = n("TYK1"),
      d = n("RrV5"),
      u = n("xFOT"),
      m = n("U0e9"),
      h = n("hL0E"),
      p = n("tSEg"),
      f = n("DV3c"),
      g = n("GaCK"),
      x = n("v2mk"),
      b = n("q3j5"),
      y = n.p + "assets/cea5ad420a5d.svg"
    function v(e) {
      let t,
        n,
        a,
        i,
        r = (0, o.c)(6),
        { color: l } = e,
        c = `${y}#${encodeURIComponent(l ?? "gray")}`
      return (
        r[0] !== c
          ? ((t = (0, s.jsx)("img", { alt: "", className: "absolute inset-0 size-full object-cover", src: c })),
            (r[0] = c),
            (r[1] = t))
          : (t = r[1]),
        r[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)("span", {
              className: "flex h-1 items-end bg-text/20 ps-0.5",
              children: (0, s.jsx)("span", { className: "h-[3px] w-2 rounded-t-[1px] bg-surface" }),
            })),
            (r[2] = n))
          : (n = r[2]),
        r[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsxs)("span", {
              "aria-hidden": "true",
              className: "relative h-5 w-7 overflow-hidden rounded-[2px] bg-surface shadow-sm ring-1 ring-border",
              children: [
                n,
                (0, s.jsx)("span", {
                  className: "flex h-1 items-center px-1",
                  children: (0, s.jsx)("span", { className: "h-0.5 w-full rounded-full bg-text/15" }),
                }),
              ],
            })),
            (r[3] = a))
          : (a = r[3]),
        r[4] !== t ? ((i = (0, s.jsxs)(s.Fragment, { children: [t, a] })), (r[4] = t), (r[5] = i)) : (i = r[5]),
        i
      )
    }
    var j = n("MCPV"),
      w = n("KgPe"),
      _ = n("JyQW")
    let C = (0, n("xvF4").a)({
      name: "laptop-slash-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.611328, y: 0.809082, width: 14.579346, height: 14.381348 },
        visualBounds: { x: 0.611328, y: 0.809082, width: 14.579346, height: 14.381348 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.611328, y: 0.809082, width: 14.579346, height: 14.381348 },
        center: { x: 7.901001, y: 7.999756 },
        insets: { top: 0.809082, right: 0.809326, bottom: 0.80957, left: 0.611328 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.901001, y: 7.999756 }, foreground: { x: 7.901001, y: 7.999756 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M0.9625 0.9625c0.2-0.2 0.5375-0.2 0.7375 0l13.3375 13.3375c0.2 0.2 0.2 0.5375 0 0.7375-0.2 0.2-0.5375 0.2-0.7375 0l-1.3125-1.3c0 0-0.0125 0-0.025 0h-10.6125c-0.95 0-1.7375-0.75-1.7375-1.725v0l0-0.95c0.0125-0.4875 0.3875-0.8875 0.8625-0.9125v-5.8125c0-0.5875 0.2625-1.1 0.6875-1.4375l-1.2-1.2c-0.2-0.2-0.2-0.5375 0-0.7375zM1.6625 11.1875l0 0.825c0 0.375 0.3 0.675 0.6875 0.675h9.6l-1.5-1.5h-8.7875zM2.9125 3.65c-0.2375 0.1375-0.3875 0.4-0.3875 0.6875v5.8h6.875l-6.4875-6.4875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M12.6625 2.475c1.025 0 1.8625 0.8375 1.8625 1.8625v5.4125c0 0.2875-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-5.4125c0-0.45-0.3625-0.8125-0.8125-0.8125h-5.6875c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h5.6875z" fill="currentColor"/>',
      ],
    })
    var k = n("AApV"),
      I = n("H5Qk"),
      M = n("SPnB"),
      A = n("TrP8"),
      S = n("zjpG"),
      N = n("MrQ5"),
      D = n("UxN3"),
      T = n("OWtl"),
      O = n("gbnW"),
      R = n("OMIV"),
      U = n("ygO2"),
      F = n("fUne"),
      B = n("mUDD")
    function E(e) {
      let t,
        n,
        a,
        r,
        l,
        c,
        d,
        u,
        m,
        h,
        p,
        f,
        g,
        x,
        b,
        y,
        v = (0, o.c)(43),
        { computerName: j, onDelete: w, onClose: _, onCloseAutoFocus: C } = e,
        [I, M] = (0, k.useState)(!1),
        [A, S] = (0, k.useState)(!1)
      v[0] !== A || v[1] !== _ || v[2] !== w || v[3] !== I
        ? ((t = async function () {
            I ||
              A ||
              (M(!0),
              S(!1),
              await w()
                .then(_)
                .catch(() => S(!0))
                .finally(() => M(!1)))
          }),
          (v[0] = A),
          (v[1] = _),
          (v[2] = w),
          (v[3] = I),
          (v[4] = t))
        : (t = v[4])
      let N = t,
        D = !I
      ;(v[5] !== C ? ((n = { onCloseAutoFocus: C }), (v[5] = C), (v[6] = n)) : (n = v[6]),
        v[7] !== _ || v[8] !== I
          ? ((a = (e) => {
              e || I || _()
            }),
            (v[7] = _),
            (v[8] = I),
            (v[9] = a))
          : (a = v[9]),
        v[10] !== N
          ? ((r = (e) => {
              ;(e.preventDefault(), N())
            }),
            (v[10] = N),
            (v[11] = r))
          : (r = v[11]))
      let T = !!j
      return (
        v[12] !== j || v[13] !== T
          ? ((l = (0, s.jsx)(F.L3, {
              children: (0, s.jsx)(i.A, {
                id: "orbit.computerDelete.title",
                defaultMessage: "Delete {hasName, select, true {{computerName}} other {this computer}}?",
                values: { hasName: T, computerName: j },
              }),
            })),
            (v[12] = j),
            (v[13] = T),
            (v[14] = l))
          : (l = v[14]),
        v[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(F.rr, {
              children: (0, s.jsx)(i.A, {
                id: "orbit.computerDelete.description",
                defaultMessage:
                  "This removes the computer from your list and revokes access for every {dot}. Your files won\u2019t be deleted.",
                values: { dot: "dot" },
              }),
            })),
            (v[15] = c))
          : (c = v[15]),
        v[16] !== l ? ((d = (0, s.jsx)(B.c7, { title: l, subtitle: c })), (v[16] = l), (v[17] = d)) : (d = v[17]),
        v[18] !== A
          ? ((u =
              A &&
              (0, s.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, s.jsx)(i.A, {
                  id: "orbit.computerDelete.failed",
                  defaultMessage:
                    "Couldn\u2019t confirm deletion. Close this dialog and check the computer list before trying again.",
                }),
              })),
            (v[18] = A),
            (v[19] = u))
          : (u = v[19]),
        v[20] !== u || v[21] !== d
          ? ((m = (0, s.jsxs)(B.OO, { children: [d, u] })), (v[20] = u), (v[21] = d), (v[22] = m))
          : (m = v[22]),
        v[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, s.jsx)(i.A, { id: "orbit.computerDelete.cancel", defaultMessage: "Cancel" })), (v[23] = h))
          : (h = v[23]),
        v[24] !== _ || v[25] !== I
          ? ((p = (0, s.jsx)(U.$, { color: "ghost", disabled: I, onClick: _, autoFocus: !0, children: h })),
            (v[24] = _),
            (v[25] = I),
            (v[26] = p))
          : (p = v[26]),
        v[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)(i.A, { id: "orbit.desktopConnection.delete", defaultMessage: "Delete" })), (v[27] = f))
          : (f = v[27]),
        v[28] !== A || v[29] !== I
          ? ((g = (0, s.jsx)(U.$, { color: "danger", loading: I, disabled: A, type: "submit", children: f })),
            (v[28] = A),
            (v[29] = I),
            (v[30] = g))
          : (g = v[30]),
        v[31] !== p || v[32] !== g
          ? ((x = (0, s.jsx)(B.OO, { children: (0, s.jsxs)(B.Es, { children: [p, g] }) })),
            (v[31] = p),
            (v[32] = g),
            (v[33] = x))
          : (x = v[33]),
        v[34] !== m || v[35] !== x || v[36] !== r
          ? ((b = (0, s.jsxs)(B.R4, { as: "form", className: "select-none", onSubmit: r, children: [m, x] })),
            (v[34] = m),
            (v[35] = x),
            (v[36] = r),
            (v[37] = b))
          : (b = v[37]),
        v[38] !== b || v[39] !== D || v[40] !== n || v[41] !== a
          ? ((y = (0, s.jsx)(F.lG, {
              open: !0,
              size: "compact",
              showDialogClose: D,
              contentProps: n,
              onOpenChange: a,
              children: b,
            })),
            (v[38] = b),
            (v[39] = D),
            (v[40] = n),
            (v[41] = a),
            (v[42] = y))
          : (y = v[42]),
        y
      )
    }
    var z = n("wBBm"),
      P = n("co8k")
    function L() {
      let e,
        t = (0, o.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(i.A, {
              id: "orbit.desktopConnection.registerMacSeparately",
              defaultMessage: "Register this Mac separately",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function q(e) {
      let t,
        n,
        r,
        l,
        c,
        d,
        u,
        m,
        h,
        p,
        f,
        g,
        x,
        b,
        y,
        v,
        j = (0, o.c)(40),
        { installationId: w, onClose: _, onCloseAutoFocus: C } = e,
        k = (0, a.gh)(T.u)
      ;(j[0] !== w || j[1] !== k ? ((t = () => (0, P.Bq)(k, w)), (j[0] = w), (j[1] = k), (j[2] = t)) : (t = j[2]),
        j[3] !== _ || j[4] !== t
          ? ((n = { mutationFn: t, onSuccess: _, retry: !1 }), (j[3] = _), (j[4] = t), (j[5] = n))
          : (n = j[5]))
      let { mutate: I, isPending: M, isError: A, isIdle: S } = (0, z.n)(n),
        N = !M
      return (
        j[6] !== C ? ((r = { onCloseAutoFocus: C }), (j[6] = C), (j[7] = r)) : (r = j[7]),
        j[8] !== M || j[9] !== _
          ? ((l = (e) => {
              e || M || _()
            }),
            (j[8] = M),
            (j[9] = _),
            (j[10] = l))
          : (l = j[10]),
        j[11] !== S || j[12] !== I
          ? ((c = (e) => {
              ;(e.preventDefault(), S && I())
            }),
            (j[11] = S),
            (j[12] = I),
            (j[13] = c))
          : (c = j[13]),
        j[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(F.L3, { children: (0, s.jsx)(L, {}) })), (j[14] = d))
          : (d = j[14]),
        j[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(B.c7, {
              title: d,
              subtitle: (0, s.jsx)(F.rr, {
                children: (0, s.jsx)(i.A, {
                  id: "orbit.desktopConnection.registerMacDescription",
                  defaultMessage:
                    "Use this if two Macs appear as one device after migration. Work running on this Mac may stop, and you\u2019ll need to allow access on this Mac again.",
                }),
              }),
            })),
            (j[15] = u))
          : (u = j[15]),
        j[16] !== A
          ? ((m =
              A &&
              (0, s.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, s.jsx)(i.A, {
                  id: "orbit.desktopConnection.registerMacFailed",
                  defaultMessage:
                    "Couldn\u2019t confirm registration. Close this dialog and check the device list before trying again.",
                }),
              })),
            (j[16] = A),
            (j[17] = m))
          : (m = j[17]),
        j[18] !== m ? ((h = (0, s.jsxs)(B.OO, { children: [u, m] })), (j[18] = m), (j[19] = h)) : (h = j[19]),
        j[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(i.A, { id: "orbit.desktopConnection.registerMacCancel", defaultMessage: "Cancel" })),
            (j[20] = p))
          : (p = j[20]),
        j[21] !== M || j[22] !== _
          ? ((f = (0, s.jsx)(U.$, { color: "ghost", disabled: M, onClick: _, autoFocus: !0, children: p })),
            (j[21] = M),
            (j[22] = _),
            (j[23] = f))
          : (f = j[23]),
        j[24] === Symbol.for("react.memo_cache_sentinel") ? ((g = (0, s.jsx)(L, {})), (j[24] = g)) : (g = j[24]),
        j[25] !== A || j[26] !== M
          ? ((x = (0, s.jsx)(U.$, { color: "danger", loading: M, disabled: A, type: "submit", children: g })),
            (j[25] = A),
            (j[26] = M),
            (j[27] = x))
          : (x = j[27]),
        j[28] !== f || j[29] !== x
          ? ((b = (0, s.jsx)(B.OO, { children: (0, s.jsxs)(B.Es, { children: [f, x] }) })),
            (j[28] = f),
            (j[29] = x),
            (j[30] = b))
          : (b = j[30]),
        j[31] !== h || j[32] !== b || j[33] !== c
          ? ((y = (0, s.jsxs)(B.R4, { as: "form", className: "select-none", onSubmit: c, children: [h, b] })),
            (j[31] = h),
            (j[32] = b),
            (j[33] = c),
            (j[34] = y))
          : (y = j[34]),
        j[35] !== y || j[36] !== N || j[37] !== r || j[38] !== l
          ? ((v = (0, s.jsx)(F.lG, {
              open: !0,
              size: "compact",
              showDialogClose: N,
              contentProps: r,
              onOpenChange: l,
              children: y,
            })),
            (j[35] = y),
            (j[36] = N),
            (j[37] = r),
            (j[38] = l),
            (j[39] = v))
          : (v = j[39]),
        v
      )
    }
    var W = n("P29V"),
      K = n("uwcW"),
      $ = n("meUz"),
      V = n("AOHi"),
      Q = n("Kwur"),
      G = n("svjy")
    let H = (0, a.c4)(T.u, (e, { get: t, scope: n }) => {
        let s = t(M.chatGptAuthenticatedAccountId$),
          o = t(M.chatGptAuthenticatedUserId$),
          a = ["orbit-computers", s, o, e]
        return {
          mutationKey: ["orbit-primary-computer", s, o, e],
          mutationFn: async (t) => {
            let i = await n.query.getOrFetch(c.cloudAeonByThreadId$, e)
            if (null == s || !(0, M.MI)(n, { accountId: s, userId: o }) || !(0, c.h2)(i, e))
              throw Error(
                n
                  .get(G.g)
                  .formatMessage({
                    id: "orbit.primaryComputer.unavailable",
                    defaultMessage: "Could not change the primary computer",
                  }),
              )
            let r = await Q.Request.safePut("/tbo/{tbo_id}/primary-computer", {
              parameters: { path: { tbo_id: i.id } },
              additionalHeaders: { [$.zBc]: s },
              requestBody: { installation_id: t },
              retry: !1,
            })
            ;(await n.queryClient.cancelQueries({ queryKey: a }),
              n.queryClient.setQueriesData({ queryKey: a }, (e) =>
                null == e ? e : { ...e, primary_computer_installation_id: r.installation_id },
              ))
          },
          onSettled: () => {
            n.queryClient.invalidateQueries({ queryKey: a })
          },
        }
      }),
      Y = (0, a.i1)(T.u, ({ conversationId: e, environmentId: t }, { get: n }) => {
        if (!n(R.JW, P.iq)) return null
        let { data: s, isError: o } = n(P.zl, e),
          a = s?.computers.find((e) => "user" === e.kind && e.environment_id === t)
        return a?.kind !== "user" || null == a.installation_id
          ? null
          : {
              computer: a,
              selected: a.installation_id === s?.primary_computer_installation_id,
              applied: a.environment_id === s?.applied_primary_environment_id,
              cloudPending:
                s?.primary_computer_installation_id == null && a.environment_id === s?.applied_primary_environment_id,
              unavailable: o || s?.local_computer_access_disabled_by_admin !== !1,
              isError: o,
            }
      })
    function J(e) {
      let t,
        n,
        r,
        l,
        c,
        d = (0, o.c)(18),
        { conversationId: u, environmentId: m } = e,
        h = (0, a.gh)(T.u)
      d[0] !== u || d[1] !== m
        ? ((t = { conversationId: u, environmentId: m }), (d[0] = u), (d[1] = m), (d[2] = t))
        : (t = d[2])
      let p = (0, a._U)(Y, t),
        { isPending: f } = (0, a._U)(H, u),
        g = p?.computer.installation_id
      if (null == p || null == g || !p.computer.is_attached || !p.computer.can_disconnect) return null
      let x = !0 !== p.computer.supports_primary_selection,
        b = f || p.isError || (!p.selected && x)
      return (
        d[3] !== p.selected || d[4] !== x
          ? ((n =
              !p.selected && x
                ? (0, s.jsx)(i.A, {
                    id: "orbit.primaryComputer.unsupported",
                    defaultMessage: "This computer cannot be used as primary",
                  })
                : void 0),
            (d[3] = p.selected),
            (d[4] = x),
            (d[5] = n))
          : (n = d[5]),
        d[6] !== u || d[7] !== g || d[8] !== p.selected || d[9] !== h
          ? ((r = () => h.get(H, u).mutate(p.selected ? null : g)),
            (d[6] = u),
            (d[7] = g),
            (d[8] = p.selected),
            (d[9] = h),
            (d[10] = r))
          : (r = d[10]),
        d[11] !== p.selected
          ? ((l = p.selected
              ? (0, s.jsx)(i.A, { id: "orbit.primaryComputer.useCloud", defaultMessage: "Use cloud computer" })
              : (0, s.jsx)(i.A, { id: "orbit.primaryComputer.makePrimary", defaultMessage: "Make primary" })),
            (d[11] = p.selected),
            (d[12] = l))
          : (l = d[12]),
        d[13] !== b || d[14] !== n || d[15] !== r || d[16] !== l
          ? ((c = (0, s.jsx)(N.ms.Item, { disabled: b, tooltipText: n, onSelect: r, children: l })),
            (d[13] = b),
            (d[14] = n),
            (d[15] = r),
            (d[16] = l),
            (d[17] = c))
          : (c = d[17]),
        c
      )
    }
    function Z(e) {
      let t,
        n,
        r,
        l,
        c = (0, o.c)(24),
        { conversationId: d, environmentId: u, children: m } = e
      c[0] !== d || c[1] !== u
        ? ((t = { conversationId: d, environmentId: u }), (c[0] = d), (c[1] = u), (c[2] = t))
        : (t = c[2])
      let h = (0, a._U)(Y, t),
        { isPending: p, error: f, variables: g } = (0, a._U)(H, d)
      if (null == h) return m
      c[3] !== m
        ? ((n = function (e) {
            return (0, s.jsxs)(s.Fragment, {
              children: [e, " ", (0, s.jsx)("span", { className: "sr-only", children: m })],
            })
          }),
          (c[3] = m),
          (c[4] = n))
        : (n = c[4])
      let x = n,
        b = g === h.computer.installation_id || (null == g && h.selected)
      if (b && p) {
        let e, t
        return (
          c[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(i.A, { id: "orbit.primaryComputer.saving", defaultMessage: "Saving\u2026" })),
              (c[5] = e))
            : (e = c[5]),
          c[6] !== x ? ((t = x(e)), (c[6] = x), (c[7] = t)) : (t = c[7]),
          t
        )
      }
      if (b && null != f) {
        let e, t, n, o
        return (
          c[8] !== f ? ((e = (0, s.jsx)(X, { error: f })), (c[8] = f), (c[9] = e)) : (e = c[9]),
          c[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)("span", {
                role: "alert",
                className: "text-danger select-text",
                tabIndex: 0,
                children: (0, s.jsx)(i.A, {
                  id: "orbit.primaryComputer.saveFailed",
                  defaultMessage: "Could not save primary",
                }),
              })),
              (c[10] = t))
            : (t = c[10]),
          c[11] !== e ? ((n = (0, s.jsx)(_.m, { content: e, children: t })), (c[11] = e), (c[12] = n)) : (n = c[12]),
          c[13] !== n || c[14] !== x ? ((o = x(n)), (c[13] = n), (c[14] = x), (c[15] = o)) : (o = c[15]),
          o
        )
      }
      if (h.cloudPending) {
        let e, t
        return (
          c[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(i.A, { id: "orbit.primaryComputer.cloudPending", defaultMessage: "Cloud next turn" })),
              (c[16] = e))
            : (e = c[16]),
          c[17] !== x ? ((t = x(e)), (c[17] = x), (c[18] = t)) : (t = c[18]),
          t
        )
      }
      if (!h.selected) return m
      let y = "pending"
      return (
        h.unavailable || "unknown" === h.computer.status
          ? (y = "unknown")
          : (h.applied || "offline" === h.computer.status) && (y = "selected"),
        c[19] !== y
          ? ((r = (0, s.jsx)(i.A, {
              id: "orbit.primaryComputer.selectionStatus",
              defaultMessage:
                "{state, select, pending {Primary \xb7 Next turn} selected {Primary} other {Primary \xb7 Status unavailable}}",
              values: { state: y },
            })),
            (c[19] = y),
            (c[20] = r))
          : (r = c[20]),
        c[21] !== r || c[22] !== x ? ((l = x(r)), (c[21] = r), (c[22] = x), (c[23] = l)) : (l = c[23]),
        l
      )
    }
    function X(e) {
      let t,
        n = (0, o.c)(3),
        { error: s } = e,
        a = (0, r.A)()
      return (
        n[0] !== s || n[1] !== a
          ? ((t = (0, V.LH)(
              s,
              a.formatMessage({
                id: "orbit.primaryComputer.saveFailedDetail",
                defaultMessage: "Could not save the primary computer; try again from Computer options",
              }),
            )),
            (n[0] = s),
            (n[1] = a),
            (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    let ee = { connected: 0, offline: 1, unknown: 2, loading: 2 }
    function et(e) {
      let t,
        n,
        l,
        c,
        d,
        u = (0, o.c)(68),
        { conversationId: m, settingsRow: h, isInitialLoading: p } = e,
        g = void 0 !== p && p,
        x = (0, a.gh)(T.u),
        b = (0, r.A)(),
        y = (0, a.Ul)(M.chatGptAuthenticatedAccountId$),
        v = (0, a.Ul)(M.o8),
        j = (0, k.useRef)(null),
        w = (0, a._U)(R.JW, P.T1),
        {
          environmentId: _,
          localEnvironmentId: C,
          separableInstallationId: I,
          registrationMissing: S,
          recovery: N,
          computerName: D,
          attached: O,
          canDelete: U,
          connectionStatus: F,
          addDeviceBlockedReason: B,
          disabled: E,
          error: z,
        } = (0, a._U)(P.MQ, m),
        L = (0, a._U)(P.Xh, m),
        q = (0, a._U)(P.Un, m)
      u[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, A.sb)()), (u[0] = t)) : (t = u[0])
      let W = null != t
      if (
        u[1] !== y ||
        u[2] !== B ||
        u[3] !== O ||
        u[4] !== U ||
        u[5] !== D ||
        u[6] !== F ||
        u[7] !== m ||
        u[8] !== q ||
        u[9] !== E ||
        u[10] !== _ ||
        u[11] !== z ||
        u[12] !== b ||
        u[13] !== g ||
        u[14] !== C ||
        u[15] !== w ||
        u[16] !== N ||
        u[17] !== S ||
        u[18] !== L ||
        u[19] !== x ||
        u[20] !== I ||
        u[21] !== h ||
        u[22] !== v
      ) {
        l = Symbol.for("react.early_return_sentinel")
        e: {
          let e
          if (((n = []), W)) {
            let e, t, o, a, i
            ;(u[25] !== N || u[26] !== L
              ? ((e = null != N ? () => L.mutate() : void 0), (u[25] = N), (u[26] = L), (u[27] = e))
              : (e = u[27]),
              u[28] !== m || u[29] !== _ || u[30] !== x
                ? ((t =
                    null != _
                      ? async () => {
                          let e = x.get(P.MQ, m)
                          e.environmentId === _ && e.canDelete && (await (0, P.JF)(x, _))
                        }
                      : void 0),
                  (u[28] = m),
                  (u[29] = _),
                  (u[30] = x),
                  (u[31] = t))
                : (t = u[31]),
              u[32] !== C || u[33] !== w || u[34] !== S || u[35] !== x
                ? ((o = w && !S && null != C ? (e) => (0, P.e2)(x, e) : void 0),
                  (u[32] = C),
                  (u[33] = w),
                  (u[34] = S),
                  (u[35] = x),
                  (u[36] = o))
                : (o = u[36]),
              u[37] !== m || u[38] !== b || u[39] !== x
                ? ((a = async (e, t) => {
                    let n = x.get(P.MQ, m)
                    if (null == t || n.environmentId !== t || n.disabled)
                      throw Error(
                        b.formatMessage({
                          id: "orbit.desktopConnection.connectionChanged",
                          defaultMessage: "This computer\u2019s connection changed. Check its status and try again",
                        }),
                      )
                    await (0, P.ok)(x, m, t, e)
                  }),
                  (u[37] = m),
                  (u[38] = b),
                  (u[39] = x),
                  (u[40] = a))
                : (a = u[40]),
              u[41] !== B ||
              u[42] !== O ||
              u[43] !== U ||
              u[44] !== D ||
              u[45] !== F ||
              u[46] !== m ||
              u[47] !== E ||
              u[48] !== _ ||
              u[49] !== z ||
              u[50] !== g ||
              u[51] !== S ||
              u[52] !== L.isError ||
              u[53] !== L.isPending ||
              u[54] !== I ||
              u[55] !== h ||
              u[56] !== e ||
              u[57] !== t ||
              u[58] !== o ||
              u[59] !== a
                ? ((i = (0, s.jsx)(ei, {
                    settingsRow: h,
                    environmentId: _,
                    labelRef: j,
                    conversationId: m,
                    isInitialLoading: g,
                    computerName: D,
                    attached: O,
                    connectionStatus: F,
                    addDeviceBlockedReason: B,
                    disabled: E,
                    error: z,
                    currentComputer: !0,
                    separableInstallationId: I,
                    registrationMissing: S,
                    retrying: L.isPending,
                    retryFailed: L.isError,
                    onRetry: e,
                    canDelete: U,
                    onDelete: t,
                    onRename: o,
                    onChange: a,
                  })),
                  (u[41] = B),
                  (u[42] = O),
                  (u[43] = U),
                  (u[44] = D),
                  (u[45] = F),
                  (u[46] = m),
                  (u[47] = E),
                  (u[48] = _),
                  (u[49] = z),
                  (u[50] = g),
                  (u[51] = S),
                  (u[52] = L.isError),
                  (u[53] = L.isPending),
                  (u[54] = I),
                  (u[55] = h),
                  (u[56] = e),
                  (u[57] = t),
                  (u[58] = o),
                  (u[59] = a),
                  (u[60] = i))
                : (i = u[60]),
              n.push({ key: `local:${y}:${v}:${m}`, status: F, sourceOrder: 0, name: D ?? "", row: i }))
          }
          for (let t of (u[61] !== q ? ((e = q ?? []), (u[61] = q), (u[62] = e)) : (e = u[62]), e))
            n.push({
              key: `desktop:${y}:${v}:${m}:${t.environmentId}`,
              status: t.connectionStatus,
              sourceOrder: "remote_connection" === t.computerType ? 2 : 1,
              name: t.computerName,
              row: (0, s.jsx)(ei, {
                settingsRow: h,
                environmentId: t.environmentId,
                computerName: t.computerName,
                computerType: t.computerType,
                connectionStatus: t.connectionStatus,
                disabled: t.disabled,
                addDeviceBlockedReason: t.addDeviceBlockedReason,
                fallbackFocusRef: j,
                conversationId: m,
                isInitialLoading: g,
                attached: t.attached,
                canUseForTasks: t.canUseForTasks,
                error: null,
                revokeOnly: t.revokeOnly,
                canDelete: t.canDelete,
                onDelete: t.revokeOnly ? void 0 : () => (0, P.JF)(x, t.environmentId),
                onChange:
                  "remote_connection" === t.computerType
                    ? null
                    : async (e) => {
                        await (0, P.ok)(x, m, t.environmentId, e)
                      },
              }),
            })
          if (0 === n.length) {
            l = null
            break e
          }
          let t = new Intl.Collator(b.locale, { numeric: !0, sensitivity: "base" })
          n.sort(
            (e, n) =>
              Number(null != N && 0 === n.sourceOrder) - Number(null != N && 0 === e.sourceOrder) ||
              ee[e.status] - ee[n.status] ||
              e.sourceOrder - n.sourceOrder ||
              t.compare(e.name, n.name) ||
              e.key.localeCompare(n.key),
          )
        }
        ;((u[1] = y),
          (u[2] = B),
          (u[3] = O),
          (u[4] = U),
          (u[5] = D),
          (u[6] = F),
          (u[7] = m),
          (u[8] = q),
          (u[9] = E),
          (u[10] = _),
          (u[11] = z),
          (u[12] = b),
          (u[13] = g),
          (u[14] = C),
          (u[15] = w),
          (u[16] = N),
          (u[17] = S),
          (u[18] = L),
          (u[19] = x),
          (u[20] = I),
          (u[21] = h),
          (u[22] = v),
          (u[23] = n),
          (u[24] = l))
      } else ((n = u[23]), (l = u[24]))
      if (l !== Symbol.for("react.early_return_sentinel")) return l
      if (null != h) {
        let e
        return (
          u[63] !== n ? ((e = (0, s.jsx)(s.Fragment, { children: n.map(ea) })), (u[63] = n), (u[64] = e)) : (e = u[64]),
          e
        )
      }
      return (
        u[65] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(i.A, { id: "orbit.profile.devices", defaultMessage: "Devices" })), (u[65] = c))
          : (c = u[65]),
        u[66] !== n
          ? ((d = (0, s.jsx)(f.x.Section, {
              sectionKey: "orbit-devices",
              divider: !1,
              mode: "heading",
              title: c,
              children: (0, s.jsx)(f.x.List, {
                items: n,
                getKey: eo,
                visibleItemLimit: 3,
                visibleItemIncrement: n.length,
                renderPagination: es,
                children: en,
              }),
            })),
            (u[66] = n),
            (u[67] = d))
          : (d = u[67]),
        d
      )
    }
    function en(e) {
      return e.row
    }
    function es(e) {
      let { isExpanded: t, isLoadingMore: n, onToggle: o } = e
      return (0, s.jsxs)(f.x.ItemButton, {
        tone: "tertiary",
        showChevron: !1,
        disabled: n,
        onClick: o,
        children: [
          (0, s.jsx)(f.x.ItemLeading, {
            variant: "custom",
            children: (0, s.jsx)(l.Aq_, { className: t ? "rotate-180" : void 0 }),
          }),
          (0, s.jsx)(f.x.ItemLabel, {
            children: t
              ? (0, s.jsx)(i.A, { id: "sidebarElectron.showLess", defaultMessage: "Show less" })
              : (0, s.jsx)(i.A, { id: "sidebarElectron.showMore", defaultMessage: "Show more" }),
          }),
        ],
      })
    }
    function eo(e) {
      return e.key
    }
    function ea(e) {
      return (0, s.jsx)(k.Fragment, { children: e.row }, e.key)
    }
    function ei(e) {
      let t,
        n,
        c,
        d,
        u,
        m,
        h,
        p,
        g,
        x,
        b,
        y,
        v,
        w,
        I,
        M,
        A,
        T,
        U,
        F,
        B,
        z,
        $,
        V,
        Q,
        G,
        H = (0, o.c)(125),
        {
          conversationId: Y,
          computerName: X,
          computerType: ee,
          environmentId: et,
          attached: en,
          canUseForTasks: es,
          connectionStatus: eo,
          addDeviceBlockedReason: ea,
          isInitialLoading: ei,
          disabled: ec,
          error: ed,
          onChange: eu,
          onRename: em,
          onDelete: eh,
          canDelete: ep,
          revokeOnly: ef,
          labelRef: eg,
          fallbackFocusRef: ex,
          currentComputer: eb,
          separableInstallationId: ey,
          registrationMissing: ev,
          retrying: ej,
          retryFailed: ew,
          onRetry: e_,
          settingsRow: eC,
        } = e,
        ek = void 0 === es ? en : es,
        eI = void 0 === ea ? null : ea,
        eM = void 0 !== ei && ei,
        eA = void 0 !== ep && ep,
        eS = void 0 !== ef && ef,
        eN = void 0 !== eb && eb,
        eD = void 0 !== ev && ev,
        eT = void 0 !== ej && ej,
        eO = void 0 !== ew && ew,
        eR = eC ?? j.Q,
        eU = (0, r.A)(),
        eF = (0, a._U)(R.JW, P.iq),
        eB = (0, k.useId)(),
        eE = (0, k.useId)(),
        ez = (0, k.useRef)(null),
        eP = eg ?? ez,
        eL = (0, k.useRef)(null),
        eq = (0, k.useRef)(null),
        [eW, eK] = (0, k.useState)(!1),
        [e$, eV] = (0, k.useState)(null),
        [eQ, eG] = (0, k.useState)(null),
        [eH, eY] = (0, k.useState)(null),
        [eJ, eZ] = (0, k.useState)(null),
        eX = eJ?.phase === "pending",
        e0 = eJ?.connected ? "connecting" : "disconnecting",
        e1 = "check_unavailable" === eI,
        e2 = null != eI,
        e5 = "remote_connection" === ee && "connected" === eo ? ek : en,
        e3 = !e2 && !eX && (eM || "loading" === eo)
      ;(null == eH || e3 || null != e_ || eY(null),
        null == eQ || (eQ.environmentId === et && eA && null != eh) || eG(null),
        null != e$ && e$ !== ey && eV(null))
      let e7 = e3 ? eH : null,
        e4 = e_ ?? e7
      e3 || eX || null != ed || e2 || ("connected" === eo ? (t = "connected") : "offline" === eo && (t = "offline"))
      let e6 = null != e7 || (!eM && !e3 && (null != en || null != eh || null != e_ || null != ey))
      H[0] !== X || H[1] !== et
        ? ((n = function (e) {
            eZ({ phase: "confirm", connected: e, environmentId: et ?? void 0, computerName: X })
          }),
          (H[0] = X),
          (H[1] = et),
          (H[2] = n))
        : (n = H[2])
      let e8 = n
      H[3] !== ex || H[4] !== eP.current
        ? ((c = function (e) {
            ;(e.preventDefault(),
              null == eP.current && null != ex
                ? ex.current?.focus()
                : null == eL.current || eL.current.disabled
                  ? eP.current?.focus()
                  : eL.current.focus())
          }),
          (H[3] = ex),
          (H[4] = eP.current),
          (H[5] = c))
        : (c = H[5])
      let e9 = c
      if (ec && !e2) {
        let e
        ;(H[6] !== eN || H[7] !== e_
          ? ((e = eN
              ? (0, s.jsx)(i.A, {
                  id: "orbit.desktopConnection.cannotAllowHere",
                  defaultMessage:
                    "{unavailable, select, yes {Retry the connection before allowing access} other {Access can\u2019t be changed in this view}}",
                  values: { unavailable: null != e_ ? "yes" : "no" },
                })
              : (0, s.jsx)(i.A, {
                  id: "orbit.desktopConnection.allowOnThisDevice",
                  defaultMessage: "Open the app on this device to allow access",
                })),
            (H[6] = eN),
            (H[7] = e_),
            (H[8] = e))
          : (e = H[8]),
          (d = e))
      }
      ;(H[9] !== eN || H[10] !== e_
        ? ((u = (e) => {
            eY(e && eN && null != e_ ? () => e_ : null)
          }),
          (H[9] = eN),
          (H[10] = e_),
          (H[11] = u))
        : (u = H[11]),
        H[12] !== eQ || H[13] !== eJ || H[14] !== e$ || H[15] !== eW
          ? ((m = (e) => {
              ;(null != eJ || eW || null != eQ || null != e$) && e.preventDefault()
            }),
            (H[12] = eQ),
            (H[13] = eJ),
            (H[14] = e$),
            (H[15] = eW),
            (H[16] = m))
          : (m = H[16]),
        H[17] !== eU
          ? ((h = eU.formatMessage({ id: "orbit.desktopConnection.options", defaultMessage: "Computer options" })),
            (H[17] = eU),
            (H[18] = h))
          : (h = H[18]))
      let te = `${eB} ${eE}`
      ;(H[19] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, s.jsx)(l.l0Y, {})), (H[19] = p)) : (p = H[19]),
        H[20] !== h || H[21] !== te
          ? ((g = (0, s.jsx)(f.x.IconButton, {
              ref: eL,
              label: h,
              "aria-describedby": te,
              disableTooltip: !0,
              children: p,
            })),
            (H[20] = h),
            (H[21] = te),
            (H[22] = g))
          : (g = H[22]),
        H[23] !== e4 || H[24] !== eT
          ? ((x =
              null != e4 &&
              (0, s.jsx)(N.ms.Item, {
                disabled: eT,
                onSelect: e4,
                children: (0, s.jsx)(i.A, {
                  id: "orbit.desktopConnection.retryConnection",
                  defaultMessage: "Retry connection",
                }),
              })),
            (H[23] = e4),
            (H[24] = eT),
            (H[25] = x))
          : (x = H[25]),
        H[26] !== e2 ||
        H[27] !== d ||
        H[28] !== en ||
        H[29] !== eA ||
        H[30] !== X ||
        H[31] !== ee ||
        H[32] !== eo ||
        H[33] !== Y ||
        H[34] !== ec ||
        H[35] !== et ||
        H[36] !== eU ||
        H[37] !== e3 ||
        H[38] !== eu ||
        H[39] !== eh ||
        H[40] !== em ||
        H[41] !== e8 ||
        H[42] !== eF ||
        H[43] !== eD ||
        H[44] !== eT ||
        H[45] !== eS ||
        H[46] !== ey
          ? ((b =
              !e3 &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  eF && !eD && !eS && (0, s.jsx)(J, { conversationId: Y, environmentId: et }),
                  "remote_connection" !== ee &&
                    !en &&
                    !eD &&
                    (0, s.jsx)(N.ms.Item, {
                      disabled: ec || eT || e2 || "connected" !== eo || null == eu,
                      tooltipText: d,
                      onSelect: () => e8(!0),
                      children: (0, s.jsx)(i.A, {
                        id: "orbit.desktopConnection.allow",
                        defaultMessage: "Allow access",
                      }),
                    }),
                  null != em &&
                    (0, s.jsx)(N.ms.Item, {
                      onSelect: () => eK(!0),
                      children: (0, s.jsx)(i.A, {
                        id: "orbit.desktopConnection.rename",
                        defaultMessage: "Rename computer",
                      }),
                    }),
                  "remote_connection" !== ee &&
                    en &&
                    (0, s.jsx)(N.ms.Item, {
                      tone: "destructive",
                      disabled: ec || null == eu,
                      leftIconAsset: C,
                      onSelect: () => e8(!1),
                      children: (0, s.jsx)(i.A, {
                        id: "orbit.desktopConnection.revoke",
                        defaultMessage: "Revoke access",
                      }),
                    }),
                  null != ey && (0, s.jsx)(N.ms.Item, { onSelect: () => eV(ey), children: (0, s.jsx)(L, {}) }),
                  null != eh &&
                    (0, s.jsx)(N.ms.Item, {
                      tone: "destructive",
                      disabled: !eA,
                      tooltipText:
                        "connected" === eo
                          ? eU.formatMessage({
                              id: "orbit.desktopConnection.deleteOfflineOnly",
                              defaultMessage: "Only offline computers can be deleted",
                            })
                          : void 0,
                      onSelect: () => {
                        ;((eq.current = eL.current?.closest("[data-orbit-profile]") ?? null),
                          eG({ environmentId: et, computerName: X, confirm: eh }))
                      },
                      children: (0, s.jsx)(i.A, { id: "orbit.desktopConnection.delete", defaultMessage: "Delete" }),
                    }),
                ],
              })),
            (H[26] = e2),
            (H[27] = d),
            (H[28] = en),
            (H[29] = eA),
            (H[30] = X),
            (H[31] = ee),
            (H[32] = eo),
            (H[33] = Y),
            (H[34] = ec),
            (H[35] = et),
            (H[36] = eU),
            (H[37] = e3),
            (H[38] = eu),
            (H[39] = eh),
            (H[40] = em),
            (H[41] = e8),
            (H[42] = eF),
            (H[43] = eD),
            (H[44] = eT),
            (H[45] = eS),
            (H[46] = ey),
            (H[47] = b))
          : (b = H[47]),
        H[48] !== eX || H[49] !== u || H[50] !== m || H[51] !== g || H[52] !== x || H[53] !== b
          ? ((y = (0, s.jsxs)(N.Ab, {
              side: "bottom",
              align: "end",
              disabled: eX,
              onOpenChange: u,
              onCloseAutoFocus: m,
              triggerButton: g,
              children: [x, b],
            })),
            (H[48] = eX),
            (H[49] = u),
            (H[50] = m),
            (H[51] = g),
            (H[52] = x),
            (H[53] = b),
            (H[54] = y))
          : (y = H[54]))
      let tt = y
      if (e3 && !eT) {
        let e
        ;(H[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(K.q, {
              children: (0, s.jsx)(i.A, {
                id: "restricted.aeon.desktopConnection.statusLoading",
                defaultMessage: "Loading desktop status",
              }),
            })),
            (H[55] = e))
          : (e = H[55]),
          (v = e))
      } else if (eT || (eO && null != e_) || eD) {
        let e,
          t = "missing"
        ;(eT ? (t = "retrying") : eO && (t = "failed"),
          H[56] !== t
            ? ((e = (0, s.jsx)(i.A, {
                id: "orbit.desktopConnection.registrationStatus",
                defaultMessage:
                  "{state, select, retrying {Checking connection\u2026} failed {Couldn\u2019t reconnect this computer} other {Computer registration unavailable}}",
                values: { state: t },
              })),
              (H[56] = t),
              (H[57] = e))
            : (e = H[57]),
          (v = e))
      } else {
        let e,
          t = eX ? e0 : eo,
          n = e5 ? "yes" : "no"
        ;(H[58] !== t || H[59] !== n
          ? ((e = (0, s.jsx)(i.A, {
              id: "orbit.desktopConnection.status.accessWithConnectionForScreenReaders",
              defaultMessage:
                "{state, select, connected {<sr>Online \xb7</sr> {access, select, yes {Access allowed} other {No access}}} offline {<sr>Offline \xb7</sr> {access, select, yes {Access allowed} other {No access}}} connecting {Allowing access\u2026} disconnecting {Revoking access\u2026} other {Connection status unavailable}}",
              values: { sr: er, state: t, access: n },
            })),
            (H[58] = t),
            (H[59] = n),
            (H[60] = e))
          : (e = H[60]),
          (v = e))
      }
      H[61] !== tt || H[62] !== eN || H[63] !== eu || H[64] !== eh || H[65] !== eC || H[66] !== e6
        ? ((w =
            (null != eu || null != eh) && e6
              ? (0, s.jsx)(f.x.ItemActions, { visibility: null != eC || eN ? "always" : "interaction", children: tt })
              : null),
          (H[61] = tt),
          (H[62] = eN),
          (H[63] = eu),
          (H[64] = eh),
          (H[65] = eC),
          (H[66] = e6),
          (H[67] = w))
        : (w = H[67])
      let tn = w
      H[68] !== e2 ||
      H[69] !== en ||
      H[70] !== X ||
      H[71] !== Y ||
      H[72] !== eJ ||
      H[73] !== eu ||
      H[74] !== em ||
      H[75] !== eW ||
      H[76] !== e9
        ? ((I =
            null != eu
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(W.r, {
                      conversationId: Y,
                      computerName: eJ?.computerName ?? null,
                      connected: !en,
                      state: eJ,
                      onStateChange: (e) => eZ((t) => (null != e && null != t ? { ...t, ...e } : null)),
                      onChange: (e) => eu(e, eJ?.environmentId),
                      connectDisabled: e2,
                      contentProps: { onCloseAutoFocus: e9 },
                    }),
                    eW &&
                      null != em &&
                      (0, s.jsx)(O.SidebarRenameDialog, {
                        draftKey: Y,
                        initialValue: X ?? "",
                        maxLength: 100,
                        messages: el,
                        requireNonEmpty: !0,
                        trimOnSave: !0,
                        onCloseAutoFocus: e9,
                        onClose: () => eK(!1),
                        onSave: (e) => em(e),
                      }),
                  ],
                })
              : null),
          (H[68] = e2),
          (H[69] = en),
          (H[70] = X),
          (H[71] = Y),
          (H[72] = eJ),
          (H[73] = eu),
          (H[74] = em),
          (H[75] = eW),
          (H[76] = e9),
          (H[77] = I))
        : (I = H[77])
      let ts = I
      if (eN || null == ee) {
        let e
        ;(H[78] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(D.b5, { icon: { 16: l.gkn, 20: l.$G3 }, className: "text-tertiary", size: "secondary" })),
            (H[78] = e))
          : (e = H[78]),
          (M = e))
      } else if ("remote_connection" === ee) {
        let e
        ;(H[79] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(l.ZEl, { className: "text-tertiary" })), (H[79] = e))
          : (e = H[79]),
          (M = e))
      } else {
        let e
        ;(H[80] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(l.zYJ, { className: "text-tertiary" })), (H[80] = e))
          : (e = H[80]),
          (M = e))
      }
      H[81] === Symbol.for("react.memo_cache_sentinel")
        ? ((A = (0, s.jsx)(i.A, { id: "orbit.desktopConnection.thisComputer", defaultMessage: "This computer" })),
          (H[81] = A))
        : (A = H[81])
      let to = A,
        ta = null != ed ? "alert" : "status"
      ;(H[82] !== X || H[83] !== eN
        ? ((T =
            X ??
            (eN ? to : (0, s.jsx)(i.A, { id: "orbit.desktopConnection.label.dot", defaultMessage: "Your computer" }))),
          (H[82] = X),
          (H[83] = eN),
          (H[84] = T))
        : (T = H[84]),
        H[85] !== eP || H[86] !== T
          ? ((U = (0, s.jsx)("span", { ref: eP, tabIndex: -1, children: T })), (H[85] = eP), (H[86] = T), (H[87] = U))
          : (U = H[87]),
        H[88] !== X || H[89] !== eN
          ? ((F =
              eN &&
              null != X &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)("span", { className: "whitespace-nowrap select-none", children: to }),
                  " ",
                  (0, s.jsx)(S.a, {}),
                  " ",
                ],
              })),
            (H[88] = X),
            (H[89] = eN),
            (H[90] = F))
          : (F = H[90]),
        H[91] !== e2 ||
        H[92] !== e1 ||
        H[93] !== eI ||
        H[94] !== Y ||
        H[95] !== et ||
        H[96] !== ed ||
        H[97] !== eF ||
        H[98] !== v
          ? ((B = (0, s.jsx)("span", {
              children:
                null == ed || e2
                  ? (0, s.jsxs)(s.Fragment, {
                      children: [
                        e1 &&
                          (0, s.jsx)(i.A, {
                            id: "restricted.aeon.desktopConnection.accessUnavailable",
                            defaultMessage: "Could not check local computer access",
                          }),
                        "admin_disabled" === eI &&
                          (0, s.jsx)(i.A, {
                            id: "restricted.aeon.desktopConnection.accessDisabledByAdmin",
                            defaultMessage: "Local computer access is disabled by your admin",
                          }),
                        !e2 && (eF ? (0, s.jsx)(Z, { conversationId: Y, environmentId: et, children: v }) : v),
                      ],
                    })
                  : (0, s.jsx)(_.m, {
                      content: ed,
                      children: (0, s.jsx)("span", {
                        className: "text-danger select-text",
                        tabIndex: 0,
                        children: (0, s.jsx)(i.A, {
                          id: "restricted.aeon.desktopConnection.unavailable",
                          defaultMessage: "Connection unavailable",
                        }),
                      }),
                    }),
            })),
            (H[91] = e2),
            (H[92] = e1),
            (H[93] = eI),
            (H[94] = Y),
            (H[95] = et),
            (H[96] = ed),
            (H[97] = eF),
            (H[98] = v),
            (H[99] = B))
          : (B = H[99]),
        H[100] !== F || H[101] !== B
          ? ((z = (0, s.jsxs)("span", { className: "block text-pretty whitespace-normal", children: [F, B] })),
            (H[100] = F),
            (H[101] = B),
            (H[102] = z))
          : (z = H[102]),
        H[103] !== eR ||
        H[104] !== tn ||
        H[105] !== t ||
        H[106] !== eB ||
        H[107] !== M ||
        H[108] !== eE ||
        H[109] !== ta ||
        H[110] !== U ||
        H[111] !== z
          ? (($ = (0, s.jsx)(eR, {
              leading: M,
              compact: !0,
              badge: t,
              labelId: eB,
              statusId: eE,
              statusRole: ta,
              label: U,
              status: z,
              actions: tn,
            })),
            (H[103] = eR),
            (H[104] = tn),
            (H[105] = t),
            (H[106] = eB),
            (H[107] = M),
            (H[108] = eE),
            (H[109] = ta),
            (H[110] = U),
            (H[111] = z),
            (H[112] = $))
          : ($ = H[112]))
      let ti = $
      return (
        H[113] !== eP.current || H[114] !== e$
          ? ((V =
              null != e$ &&
              (0, s.jsx)(q, {
                installationId: e$,
                onClose: () => eV(null),
                onCloseAutoFocus: (e) => {
                  ;(e.preventDefault(), (eL.current ?? eP.current)?.focus({ preventScroll: !0 }))
                },
              })),
            (H[113] = eP.current),
            (H[114] = e$),
            (H[115] = V))
          : (V = H[115]),
        H[116] !== eQ || H[117] !== ex || H[118] !== eP.current
          ? ((Q =
              null != eQ &&
              (0, s.jsx)(E, {
                computerName: eQ.computerName,
                onDelete: eQ.confirm,
                onClose: () => eG((e) => (e === eQ ? null : e)),
                onCloseAutoFocus: (e) => {
                  ;(e.preventDefault(),
                    (eL.current ?? ex?.current ?? eP.current ?? eq.current)?.focus({ preventScroll: !0 }))
                },
              })),
            (H[116] = eQ),
            (H[117] = ex),
            (H[118] = eP.current),
            (H[119] = Q))
          : (Q = H[119]),
        H[120] !== ts || H[121] !== ti || H[122] !== V || H[123] !== Q
          ? ((G = (0, s.jsxs)(s.Fragment, { children: [ti, ts, V, Q] })),
            (H[120] = ts),
            (H[121] = ti),
            (H[122] = V),
            (H[123] = Q),
            (H[124] = G))
          : (G = H[124]),
        G
      )
    }
    function er(e) {
      return (0, s.jsx)("span", { className: "sr-only", children: e }, "connection")
    }
    let el = (0, I.YK)({
      title: { id: "orbit.desktopName.title", defaultMessage: "Rename computer" },
      subtitle: { id: "orbit.desktopName.subtitle", defaultMessage: "Choose a name to recognize this computer" },
      placeholder: { id: "orbit.desktopName.placeholder", defaultMessage: "Computer name" },
      ariaLabel: { id: "orbit.desktopName.label", defaultMessage: "Computer name" },
    })
    function ec(e) {
      let t,
        n,
        i,
        r = (0, o.c)(19),
        { conversationId: l, compactCloudRow: c, isInitialLoading: d, mode: u, settingsRow: m } = e,
        h = void 0 !== c && c,
        p = void 0 !== d && d,
        g = void 0 === u ? "all" : u,
        { cloud: x, desktop: b } = (0, a.Ul)(w.FA),
        y = "desktop-only" !== g && x,
        v = "cloud-only" !== g && b
      if (!y && !v) return null
      r[0] !== h || r[1] !== l || r[2] !== p || r[3] !== m || r[4] !== y
        ? ((t = y ? (0, s.jsx)(ed, { compact: h, conversationId: l, isInitialLoading: p, settingsRow: m }) : null),
          (r[0] = h),
          (r[1] = l),
          (r[2] = p),
          (r[3] = m),
          (r[4] = y),
          (r[5] = t))
        : (t = r[5])
      let j = t
      if (null != j && null == m) {
        let e, t
        ;(r[6] !== j || r[7] !== h
          ? ((e = h
              ? j
              : (0, s.jsx)("div", {
                  className: "group/summary-card overflow-hidden rounded-lg border border-default",
                  "data-variant": "card",
                  children: j,
                })),
            (r[6] = j),
            (r[7] = h),
            (r[8] = e))
          : (e = r[8]),
          r[9] !== e
            ? ((t = (0, s.jsx)(f.x.Section, {
                sectionKey: "orbit-cloud-computer",
                mode: "headerless",
                divider: !1,
                children: e,
              })),
              (r[9] = e),
              (r[10] = t))
            : (t = r[10]),
          (j = t))
      }
      return (
        r[11] !== l || r[12] !== p || r[13] !== m || r[14] !== v
          ? ((n = v ? (0, s.jsx)(et, { settingsRow: m, conversationId: l, isInitialLoading: p }) : null),
            (r[11] = l),
            (r[12] = p),
            (r[13] = m),
            (r[14] = v),
            (r[15] = n))
          : (n = r[15]),
        r[16] !== j || r[17] !== n
          ? ((i = (0, s.jsxs)(s.Fragment, { children: [j, n] })), (r[16] = j), (r[17] = n), (r[18] = i))
          : (i = r[18]),
        i
      )
    }
    function ed(e) {
      let t,
        n,
        r,
        d,
        f,
        x = (0, o.c)(36),
        { compact: y, conversationId: v, settingsRow: w, isInitialLoading: _ } = e,
        C = void 0 !== _ && _,
        k = (0, a.gh)(p.GD),
        { data: I } = (0, a._U)(c.cloudAeonByThreadId$, v),
        M = (0, a.Ul)(u.J),
        A = I?.display_name
      x[0] !== A ? ((t = null != A && !(0, b.x)(A)), (x[0] = A), (x[1] = t)) : (t = x[1])
      let S = t
      if (M) {
        let e
        ;(x[2] !== S || x[3] !== A
          ? ((e = S
              ? (0, s.jsx)(i.A, {
                  id: "restricted.aeonMessaging.namedBrowser",
                  defaultMessage: "{orbitName}\u2019s browser",
                  values: { orbitName: A },
                })
              : (0, s.jsx)(i.A, {
                  id: "restricted.aeonMessaging.browser.dot",
                  defaultMessage: "Your {dot}\u2019s browser",
                  values: { dot: "dot" },
                })),
            (x[2] = S),
            (x[3] = A),
            (x[4] = e))
          : (e = x[4]),
          (n = e))
      } else {
        let e
        ;(x[5] !== S || x[6] !== A
          ? ((e = S
              ? (0, s.jsx)(i.A, {
                  id: "restricted.aeonMessaging.namedComputer",
                  defaultMessage: "{orbitName}\u2019s computer",
                  values: { orbitName: A },
                })
              : (0, s.jsx)(i.A, {
                  id: "restricted.aeonMessaging.computer.dot",
                  defaultMessage: "Your dot\u2019s computer",
                })),
            (x[5] = S),
            (x[6] = A),
            (x[7] = e))
          : (e = x[7]),
          (n = e))
      }
      x[8] !== k
        ? ((r = function () {
            k.set(g.N6, eu)
          }),
          (x[8] = k),
          (x[9] = r))
        : (r = x[9])
      let N = r
      x[10] !== N || x[11] !== k
        ? ((d = function () {
            ;(0, h.tJ)(k) && N()
          }),
          (x[10] = N),
          (x[11] = k),
          (x[12] = d))
        : (d = x[12])
      let D = d
      if (void 0 !== y && y) {
        let e, t, o, a
        x[13] !== M || x[14] !== I ? ((e = (0, u.y)(M, I)), (x[13] = M), (x[14] = I), (x[15] = e)) : (e = x[15])
        let i = e,
          r = M ? l.b1_ : l.Som
        x[16] !== r
          ? ((t = (0, s.jsx)(r, { "aria-hidden": !0, className: "text-tertiary" })), (x[16] = r), (x[17] = t))
          : (t = x[17])
        let c = i ? void 0 : D
        return (
          x[18] !== N || x[19] !== v || x[20] !== I || x[21] !== i
            ? ((o = i
                ? (e) =>
                    (0, s.jsx)(m.w, { conversationId: v, dot: I, triggerButton: e, align: "start", onViewerOpen: N })
                : void 0),
              (x[18] = N),
              (x[19] = v),
              (x[20] = I),
              (x[21] = i),
              (x[22] = o))
            : (o = x[22]),
          x[23] !== n || x[24] !== t || x[25] !== c || x[26] !== o
            ? ((a = (0, s.jsx)(j.Q, { leading: t, label: n, status: null, onClick: c, renderTrigger: o })),
              (x[23] = n),
              (x[24] = t),
              (x[25] = c),
              (x[26] = o),
              (x[27] = a))
            : (a = x[27]),
          a
        )
      }
      let T = I?.color
      return (
        x[28] !== v || x[29] !== M || x[30] !== C || x[31] !== n || x[32] !== D || x[33] !== w || x[34] !== T
          ? ((f = (0, s.jsx)(em, {
              conversationId: v,
              color: T,
              isBrowserOnly: M,
              isInitialLoading: C,
              label: n,
              settingsRow: w,
              onClick: D,
            })),
            (x[28] = v),
            (x[29] = M),
            (x[30] = C),
            (x[31] = n),
            (x[32] = D),
            (x[33] = w),
            (x[34] = T),
            (x[35] = f))
          : (f = x[35]),
        f
      )
    }
    function eu(e) {
      return !1 === e.isPopoverOpen ? e : { ...e, isPopoverOpen: !1 }
    }
    function em(e) {
      let t,
        n,
        c,
        u = (0, o.c)(20),
        {
          conversationId: m,
          color: h,
          isBrowserOnly: p,
          isInitialLoading: g,
          label: b,
          settingsRow: y,
          onClick: _,
        } = e,
        C = void 0 === y ? j.Q : y,
        k = (0, r.A)(),
        { connectionThreadId: I, status: M, isLoading: A } = (0, a._U)(w.CQ, m),
        { isError: S, isFetching: N, refetch: D } = (0, a._U)(d.At, I),
        T = g || A,
        O = null
      if (S) {
        let e
        ;(u[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(i.A, {
              id: "restricted.aeonMessaging.computerStatusError",
              defaultMessage: "Couldn\u2019t check status",
            })),
            (u[0] = e))
          : (e = u[0]),
          (O = e))
      } else if (p && T) {
        let e
        ;(u[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(K.q, {
              children: (0, s.jsx)(i.A, {
                id: "restricted.aeonMessaging.browserStatusLoading",
                defaultMessage: "Loading browser status",
              }),
            })),
            (u[1] = e))
          : (e = u[1]),
          (O = e))
      } else if (p && "offline" === M) {
        let e
        ;(u[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(i.A, {
              id: "restricted.aeonMessaging.browserOffline",
              defaultMessage: "Browser offline",
            })),
            (u[2] = e))
          : (e = u[2]),
          (O = e))
      } else if (!T && (p || !(0, x.E)(M, "ready", "starting", "offline"))) {
        let e
        ;(u[3] !== M
          ? ((e = (0, s.jsx)(i.A, {
              id: "restricted.aeonMessaging.computerAvailability",
              defaultMessage:
                "{status, select, ready {Ready} starting {Starting\u2026} failed {Couldn\u2019t start} offline {Computer offline} other {Status unavailable}}",
              values: { status: M },
            })),
            (u[3] = M),
            (u[4] = e))
          : (e = u[4]),
          (O = e))
      }
      return (
        u[5] !== h ? ((t = (0, s.jsx)(v, { color: h })), (u[5] = h), (u[6] = t)) : (t = u[6]),
        u[7] !== C || u[8] !== k || u[9] !== S || u[10] !== N || u[11] !== D
          ? ((n = S
              ? (0, s.jsx)(f.x.ItemActions, {
                  placement: C === j.Q ? "overlay" : "inline",
                  children: (0, s.jsx)(f.x.IconButton, {
                    color: "secondary",
                    label: k.formatMessage({
                      id: "restricted.aeonMessaging.retryComputerStatus",
                      defaultMessage: "Retry status check",
                    }),
                    loading: N,
                    "aria-busy": N,
                    onClick: () => void D(),
                    children: (0, s.jsx)(l._7Q, {}),
                  }),
                })
              : null),
            (u[7] = C),
            (u[8] = k),
            (u[9] = S),
            (u[10] = N),
            (u[11] = D),
            (u[12] = n))
          : (n = u[12]),
        u[13] !== C || u[14] !== b || u[15] !== _ || u[16] !== O || u[17] !== t || u[18] !== n
          ? ((c = (0, s.jsx)(C, { onClick: _, leading: t, leadingThumbnail: !0, label: b, status: O, actions: n })),
            (u[13] = C),
            (u[14] = b),
            (u[15] = _),
            (u[16] = O),
            (u[17] = t),
            (u[18] = n),
            (u[19] = c))
          : (c = u[19]),
        c
      )
    }
  },
  P29V(e, t, n) {
    n.d(t, { r: () => E })
    var s = n("alUj"),
      o = n("niyd")
    let a = (0, n("xvF4").a)({
      name: "laptop-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 1.38623, y: 5.099609, width: 29.22168, height: 21.958984 },
        visualBounds: { x: 1.38623, y: 5.099609, width: 29.22168, height: 21.958984 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.38623, y: 5.099609, width: 29.22168, height: 21.958984 },
        center: { x: 15.99707, y: 16.079101 },
        insets: { top: 5.099609, right: 1.39209, bottom: 4.941407, left: 1.38623 },
        anchors: {
          frame: { x: 16, y: 16 },
          ink: { x: 15.99707, y: 16.079101 },
          foreground: { x: 15.99707, y: 16.079101 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M25 5.1c2.15 0 3.9 1.75 3.9 3.9v11.425c0.95 0 1.7 0.775 1.7 1.725v1.6c0 1.825-1.475 3.3-3.3 3.3h-22.6c-1.825 0-3.325-1.475-3.325-3.3v-1.6c0-0.95 0.775-1.725 1.725-1.725h0v-11.425c0-2.15 1.75-3.9 3.9-3.9h18zM3.175 23.75c0 0.825 0.7 1.5 1.525 1.5h22.6c0.825 0 1.5-0.675 1.5-1.5v-1.525h-25.625v1.525zM7 6.9c-1.15 0-2.1 0.95-2.1 2.1v11.425h22.2v-11.425c0-1.15-0.95-2.1-2.1-2.1h-18z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var i = n("nucZ"),
      r = n("fo2r"),
      l = n("VsZQ"),
      c = n("Uokk"),
      d = n("H5Qk"),
      u = n("AOHi"),
      m = n("ygO2"),
      h = n("fUne"),
      p = n("mUDD"),
      f = n("HOLv"),
      g = n("T1PX"),
      x = n("Glt2"),
      b = n("Te26")
    function y(e) {
      let t,
        n,
        a = (0, o.c)(3),
        { className: i } = e
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)("path", {
              d: "M35 0C54.33 0 70 15.67 70 35C70 54.33 54.33 70 35 70C15.67 70 0 54.33 0 35C0 15.67 15.67 0 35 0ZM35 21.1533C27.3527 21.1533 21.1533 27.3527 21.1533 35C21.1533 42.6473 27.3527 48.8467 35 48.8467C42.6473 48.8467 48.8467 42.6473 48.8467 35C48.8467 27.3527 42.6473 21.1533 35 21.1533Z",
              fill: "currentColor",
            })),
            (a[0] = t))
          : (t = a[0]),
        a[1] !== i
          ? ((n = (0, s.jsx)("svg", { className: i, viewBox: "0 0 70 70", focusable: "false", children: t })),
            (a[1] = i),
            (a[2] = n))
          : (n = a[2]),
        n
      )
    }
    var v = n("OMIV"),
      j = n("V8uZ"),
      w = n("McR2"),
      _ = n("ceT1"),
      C = n("on57"),
      k = n("AApV"),
      I = n("taWv"),
      M = n("eGPX"),
      A = n("yP7T"),
      S = n("zHp1"),
      N = n("Yn57"),
      D = n("Bp0S")
    let T = (0, I.Qt)()
    function O(e) {
      let t = (0, o.c)(3),
        { artwork: n, size: a } = e,
        i = "image" === n.kind && n.src === N,
        l = { 16: "size-4", 20: "size-5", 32: "size-8" }[void 0 === a ? 32 : a],
        c = (0, r.Ul)(M.x)
      if ("snapshot" === n.kind) return (0, s.jsx)(R, { artwork: n, className: l })
      if ("pet" === n.kind) {
        let e,
          o = n.working ? "running" : "idle"
        return (
          t[0] !== c || t[1] !== o
            ? ((e = c ? (0, _._s)(o, !0).frames[0] : void 0), (t[0] = c), (t[1] = o), (t[2] = e))
            : (e = t[2]),
          (0, s.jsx)(D.L, { className: l, source: n, bounds: n.contentBounds, state: o, lookFrame: e })
        )
      }
      return "generated" === n.kind
        ? (0, s.jsx)(A.B, { className: l, seed: n.seed, "aria-hidden": !0 })
        : (0, s.jsx)("img", {
            className: (0, C.A)(
              "object-contain",
              l,
              i && "brightness-75",
              n.monochrome && "rounded-full brightness-0 dark:invert",
            ),
            src: n.src,
            alt: "",
            "aria-hidden": !0,
            draggable: !1,
          })
    }
    function R(e) {
      let t,
        n,
        a,
        i,
        r,
        l,
        c = (0, o.c)(17),
        { artwork: d, className: u } = e,
        m = null == d.inlineSrc
      c[0] !== m ? ((t = { enabled: m }), (c[0] = m), (c[1] = t)) : (t = c[1])
      let { src: h, isError: p } = (0, S.vM)(d.assetPointer, T, t),
        f = d.inlineSrc ?? h,
        [g, x] = (0, k.useState)(null),
        [b, y] = (0, k.useState)(null)
      c[2] !== u ? ((n = (0, C.A)("object-contain", u)), (c[2] = u), (c[3] = n)) : (n = c[3])
      let v = (null == d.inlineSrc && p) || (null != f && f === b) ? d.fallbackSrc : (g ?? d.fallbackSrc)
      return (
        c[4] !== g
          ? ((a = () => {
              ;(y(g), x(null))
            }),
            (c[4] = g),
            (c[5] = a))
          : (a = c[5]),
        c[6] !== n || c[7] !== v || c[8] !== a
          ? ((i = (0, s.jsx)("img", { className: n, src: v, alt: "", "aria-hidden": !0, draggable: !1, onError: a })),
            (c[6] = n),
            (c[7] = v),
            (c[8] = a),
            (c[9] = i))
          : (i = c[9]),
        c[10] !== b || c[11] !== g || c[12] !== f
          ? ((r =
              null != f && f !== g && f !== b
                ? (0, s.jsx)("img", {
                    src: f,
                    alt: "",
                    "aria-hidden": !0,
                    hidden: !0,
                    onLoad: () => x(f),
                    onError: () => y(f),
                  })
                : null),
            (c[10] = b),
            (c[11] = g),
            (c[12] = f),
            (c[13] = r))
          : (r = c[13]),
        c[14] !== i || c[15] !== r
          ? ((l = (0, s.jsxs)(s.Fragment, { children: [i, r] })), (c[14] = i), (c[15] = r), (c[16] = l))
          : (l = c[16]),
        l
      )
    }
    var U = n("q3j5"),
      F = n("TYK1"),
      B = n("co8k")
    function E(e) {
      let t,
        n,
        a,
        i,
        r,
        c = (0, o.c)(33),
        {
          conversationId: d,
          computerName: m,
          renderConfirmation: p,
          dotColor: f,
          connected: g,
          state: x,
          onStateChange: b,
          onChange: y,
          connectDisabled: v,
          onSuccess: j,
          triggerContent: w,
          contentProps: _,
        } = e,
        C = void 0 !== v && v,
        k = (0, l.A)(),
        I = x?.phase === "pending"
      c[0] !== C || c[1] !== k || c[2] !== y || c[3] !== b || c[4] !== j || c[5] !== x
        ? ((t = async function () {
            if (x?.phase !== "confirm" || (x.connected && C)) return
            let e = x.connected
            b({ phase: "pending", connected: e })
            try {
              await y(e)
            } catch (t) {
              b({
                phase: "failed",
                connected: e,
                error: (0, u.LH)(
                  t,
                  k.formatMessage({
                    id: "restricted.aeon.desktopConnection.changeUnconfirmed",
                    defaultMessage: "Close this window to check your computer\u2019s access, then try again if needed",
                  }),
                ),
              })
              return
            }
            ;(b(null), j?.(e))
          }),
          (c[0] = C),
          (c[1] = k),
          (c[2] = y),
          (c[3] = b),
          (c[4] = j),
          (c[5] = x),
          (c[6] = t))
        : (t = c[6])
      let M = t
      c[7] !== M || c[8] !== p || c[9] !== x?.phase
        ? ((n = x?.phase === "confirm" ? p?.(() => void M()) : void 0),
          (c[7] = M),
          (c[8] = p),
          (c[9] = x?.phase),
          (c[10] = n))
        : (n = c[10])
      let A = n,
        S = null != x
      c[11] !== g || c[12] !== b || c[13] !== I
        ? ((a = (e) => {
            I || b(e ? { phase: "confirm", connected: g } : null)
          }),
          (c[11] = g),
          (c[12] = b),
          (c[13] = I),
          (c[14] = a))
        : (a = c[14])
      let N = null != A,
        D = A ? "default" : "narrow",
        T = A ? "default" : "centeredText"
      return (
        c[15] !== m ||
        c[16] !== A ||
        c[17] !== C ||
        c[18] !== d ||
        c[19] !== f ||
        c[20] !== M ||
        c[21] !== b ||
        c[22] !== x
          ? ((i =
              A ??
              (null != x &&
                (0, s.jsx)(z, {
                  conversationId: d,
                  computerName: m,
                  dotColor: f,
                  state: x,
                  disabled: C && x.connected,
                  onClose: () => b(null),
                  onConfirm: () => void M(),
                }))),
            (c[15] = m),
            (c[16] = A),
            (c[17] = C),
            (c[18] = d),
            (c[19] = f),
            (c[20] = M),
            (c[21] = b),
            (c[22] = x),
            (c[23] = i))
          : (i = c[23]),
        c[24] !== _ ||
        c[25] !== S ||
        c[26] !== a ||
        c[27] !== N ||
        c[28] !== D ||
        c[29] !== T ||
        c[30] !== i ||
        c[31] !== w
          ? ((r = (0, s.jsx)(h.lG, {
              open: S,
              contentProps: _,
              onOpenChange: a,
              triggerContent: w,
              showDialogClose: N,
              size: D,
              variant: T,
              children: i,
            })),
            (c[24] = _),
            (c[25] = S),
            (c[26] = a),
            (c[27] = N),
            (c[28] = D),
            (c[29] = T),
            (c[30] = i),
            (c[31] = w),
            (c[32] = r))
          : (r = c[32]),
        r
      )
    }
    function z(e) {
      let t,
        n,
        l,
        d,
        u,
        w,
        _,
        C,
        k,
        I,
        M,
        A,
        S,
        N,
        D,
        T,
        O,
        R,
        E,
        z,
        K,
        $,
        V,
        Q,
        G,
        H = (0, o.c)(86),
        { conversationId: Y, computerName: J, dotColor: Z, state: X, disabled: ee, onClose: et, onConfirm: en } = e,
        es = void 0 !== ee && ee,
        { data: eo } = (0, r._U)(F.cloudAeonByThreadId$, Y),
        ea = (0, r.Ul)(b.Gb),
        ei = (0, r._U)(v.JW, B.T1),
        er = (0, g.I)(),
        el = "confirm" === X.phase,
        ec = "pending" === X.phase,
        ed = X.connected || "failed" === X.phase ? 0 : 1,
        eu = +!!X.connected,
        em = ec ? eu : ed,
        eh = 0.15 * !er,
        ep = ec && !er ? 2 : 0,
        ef = ec && X.connected && !er
      ;(H[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = [0, 1, 2, 3, 4]), (H[0] = t)) : (t = H[0]),
        H[1] !== eh || H[2] !== ed || H[3] !== em || H[4] !== X.connected || H[5] !== ep
          ? ((n = (0, s.jsx)("div", {
              className: "flex items-center gap-1",
              children: t.map((e) =>
                (0, s.jsx)(
                  "span",
                  {
                    className: "relative h-0.5 w-1.5 bg-text/15",
                    children: (0, s.jsx)(i.P.span, {
                      className: "absolute inset-0 bg-current",
                      initial: { opacity: ed },
                      animate: { opacity: em },
                      transition: { duration: eh, delay: (X.connected ? e + 1 : 5 - e) * ep, ease: j.Wu },
                    }),
                  },
                  e,
                ),
              ),
            })),
            (H[1] = eh),
            (H[2] = ed),
            (H[3] = em),
            (H[4] = X.connected),
            (H[5] = ep),
            (H[6] = n))
          : (n = H[6]),
        H[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(f.I, { asset: a, className: "text-text/15" })), (H[7] = l))
          : (l = H[7]),
        H[8] !== ed ? ((d = { opacity: ed }), (H[8] = ed), (H[9] = d)) : (d = H[9]),
        H[10] !== em ? ((u = { opacity: em }), (H[10] = em), (H[11] = u)) : (u = H[11]))
      let eg = (X.connected ? 5 : 2) * ep
      ;(H[12] !== eh || H[13] !== eg
        ? ((w = { duration: eh, delay: eg, ease: j.Wu }), (H[12] = eh), (H[13] = eg), (H[14] = w))
        : (w = H[14]),
        H[15] !== ef ? ((_ = ef ? [1, 1, 0, 0] : 1), (H[15] = ef), (H[16] = _)) : (_ = H[16]),
        H[17] !== _ ? ((C = { opacity: _ }), (H[17] = _), (H[18] = C)) : (C = H[18]),
        H[19] !== ef || H[20] !== ep
          ? ((k = ef ? { delay: 5 * ep, duration: 2, times: [0, 0.5, 0.5, 1], repeat: 1 / 0 } : { duration: 0 }),
            (H[19] = ef),
            (H[20] = ep),
            (H[21] = k))
          : (k = H[21]),
        H[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, s.jsx)(f.I, { asset: a })), (H[22] = I))
          : (I = H[22]),
        H[23] !== C || H[24] !== k
          ? ((M = (0, s.jsx)(i.P.span, { className: "flex", animate: C, transition: k, children: I })),
            (H[23] = C),
            (H[24] = k),
            (H[25] = M))
          : (M = H[25]),
        H[26] !== M || H[27] !== d || H[28] !== u || H[29] !== w
          ? ((A = (0, s.jsxs)("span", {
              className: "relative flex",
              children: [
                l,
                (0, s.jsx)(i.P.span, {
                  className: "absolute inset-0",
                  initial: d,
                  animate: u,
                  transition: w,
                  children: M,
                }),
              ],
            })),
            (H[26] = M),
            (H[27] = d),
            (H[28] = u),
            (H[29] = w),
            (H[30] = A))
          : (A = H[30]),
        H[31] !== A || H[32] !== n
          ? ((S = (0, s.jsxs)(s.Fragment, { children: [n, A] })), (H[31] = A), (H[32] = n), (H[33] = S))
          : (S = H[33]))
      let ex = S
      ;(H[34] !== en
        ? ((N = (e) => {
            ;(e.preventDefault(), en())
          }),
          (H[34] = en),
          (H[35] = N))
        : (N = H[35]),
        H[36] !== ex || H[37] !== Y || H[38] !== ea || H[39] !== Z || H[40] !== X.connected || H[41] !== X.phase
          ? ((D = (0, s.jsx)(p.OO, {
              className: "items-center",
              children:
                null == Z
                  ? (0, s.jsx)(q, { conversationId: Y, children: ex }, `${X.phase}-${X.connected}`)
                  : (0, s.jsxs)(
                      "div",
                      {
                        className: "flex items-center gap-1",
                        style: { color: Z },
                        "aria-hidden": !0,
                        children: [
                          ea
                            ? (0, s.jsx)(x.U, { className: "size-8", active: !1 })
                            : (0, s.jsx)(y, { className: "size-8" }),
                          ex,
                        ],
                      },
                      `${X.phase}-${X.connected}`,
                    ),
            })),
            (H[36] = ex),
            (H[37] = Y),
            (H[38] = ea),
            (H[39] = Z),
            (H[40] = X.connected),
            (H[41] = X.phase),
            (H[42] = D))
          : (D = H[42]))
      let eb = "failed" === X.phase ? "alert" : "status",
        ey = W[X.phase],
        ev = !!J
      ;(H[43] !== J || H[44] !== X.connected || H[45] !== ev
        ? ((T = { connected: X.connected, hasComputerName: ev, computerName: J }),
          (H[43] = J),
          (H[44] = X.connected),
          (H[45] = ev),
          (H[46] = T))
        : (T = H[46]),
        H[47] !== ey || H[48] !== T
          ? ((O = (0, s.jsx)(h.L3, { children: (0, s.jsx)(c.A, { ...ey, values: T }) })),
            (H[47] = ey),
            (H[48] = T),
            (H[49] = O))
          : (O = H[49]))
      let ej = "failed" === X.phase && X.error
      return (
        H[50] !== J || H[51] !== el || H[52] !== ei || H[53] !== eo?.display_name || H[54] !== X.connected
          ? ((R =
              el &&
              X.connected &&
              ei &&
              (0, s.jsx)(c.A, {
                id: "restricted.aeon.desktopConnection.confirmAdditionalDescription.dot",
                defaultMessage:
                  "Allow {hasOrbitName, select, true {{orbitName}} other {your {dot}}} to access files and work on {hasComputerName, select, true {<computer>{computerName}</computer>} other {this computer}}. This access applies anywhere you can message {hasOrbitName, select, true {{orbitName}} other {your {dot}}}",
                values: {
                  dot: "dot",
                  orbitName: eo?.display_name,
                  hasOrbitName: !(0, U.x)(eo?.display_name),
                  hasComputerName: !!J,
                  computerName: J,
                  computer: L,
                },
              })),
            (H[50] = J),
            (H[51] = el),
            (H[52] = ei),
            (H[53] = eo?.display_name),
            (H[54] = X.connected),
            (H[55] = R))
          : (R = H[55]),
        H[56] !== J || H[57] !== el || H[58] !== ei || H[59] !== eo?.display_name || H[60] !== X.connected
          ? ((E =
              el &&
              (!X.connected || !ei) &&
              (0, s.jsx)(c.A, {
                id: "restricted.aeon.desktopConnection.confirmReplacementDescription.dot",
                defaultMessage:
                  "{connected, select, true {Allow {hasOrbitName, select, true {{orbitName}} other {your dot}} to access files and work on {hasComputerName, select, true {<computer>{computerName}</computer>} other {this computer}}. Any other desktop connected to {hasOrbitName, select, true {{orbitName}} other {your dot}} will be disconnected. This access applies anywhere you can message {hasOrbitName, select, true {{orbitName}} other {your dot}}} other {{hasOrbitName, select, true {{orbitName}} other {Your dot}} will no longer be able to access files or work on {hasComputerName, select, true {<computer>{computerName}</computer>} other {this computer}}}}",
                values: {
                  connected: X.connected,
                  orbitName: eo?.display_name,
                  hasOrbitName: !(0, U.x)(eo?.display_name),
                  hasComputerName: !!J,
                  computerName: J,
                  computer: P,
                },
              })),
            (H[56] = J),
            (H[57] = el),
            (H[58] = ei),
            (H[59] = eo?.display_name),
            (H[60] = X.connected),
            (H[61] = E))
          : (E = H[61]),
        H[62] !== ec
          ? ((z =
              ec &&
              (0, s.jsx)(c.A, {
                id: "restricted.aeon.desktopConnection.progressDescription",
                defaultMessage: "This may take a few seconds",
              })),
            (H[62] = ec),
            (H[63] = z))
          : (z = H[63]),
        H[64] !== ej || H[65] !== R || H[66] !== E || H[67] !== z
          ? ((K = (0, s.jsxs)(h.rr, { className: "wrap-anywhere select-text", children: [ej, R, E, z] })),
            (H[64] = ej),
            (H[65] = R),
            (H[66] = E),
            (H[67] = z),
            (H[68] = K))
          : (K = H[68]),
        H[69] !== O || H[70] !== K
          ? (($ = (0, s.jsx)(p.c7, { titleSize: "base", subtitleSize: "sm", title: O, subtitle: K })),
            (H[69] = O),
            (H[70] = K),
            (H[71] = $))
          : ($ = H[71]),
        H[72] !== eb || H[73] !== $
          ? ((V = (0, s.jsx)(p.OO, { spacing: "large", children: (0, s.jsx)("div", { role: eb, children: $ }) })),
            (H[72] = eb),
            (H[73] = $),
            (H[74] = V))
          : (V = H[74]),
        H[75] !== el || H[76] !== es || H[77] !== et || H[78] !== ec || H[79] !== X.connected
          ? ((Q =
              !ec &&
              (0, s.jsx)(p.OO, {
                spacing: "large",
                children: (0, s.jsxs)(p.Es, {
                  children: [
                    el &&
                      (0, s.jsx)(m.$, {
                        className: "flex-1 justify-center",
                        color: "outlineGhost",
                        size: "dialogAction",
                        radius: "full",
                        autoFocus: !0,
                        onClick: et,
                        children: (0, s.jsx)(c.A, {
                          id: "restricted.aeon.desktopConnection.cancel",
                          defaultMessage: "Cancel",
                        }),
                      }),
                    (0, s.jsx)(m.$, {
                      className: "flex-1 justify-center",
                      color: "primary",
                      size: "dialogAction",
                      radius: "full",
                      type: el ? "submit" : "button",
                      autoFocus: !el,
                      disabled: el && es,
                      onClick: el ? void 0 : et,
                      children: el
                        ? (0, s.jsx)(c.A, {
                            id: "restricted.aeon.desktopConnection.confirmConnection",
                            defaultMessage: "{connected, select, true {Allow access} other {Revoke access}}",
                            values: { connected: X.connected },
                          })
                        : (0, s.jsx)(c.A, { id: "restricted.aeon.desktopConnection.close", defaultMessage: "Close" }),
                    }),
                  ],
                }),
              })),
            (H[75] = el),
            (H[76] = es),
            (H[77] = et),
            (H[78] = ec),
            (H[79] = X.connected),
            (H[80] = Q))
          : (Q = H[80]),
        H[81] !== N || H[82] !== D || H[83] !== V || H[84] !== Q
          ? ((G = (0, s.jsxs)(p.R4, {
              as: "form",
              className: "items-center text-center select-none",
              size: "viewport",
              onSubmit: N,
              children: [D, V, Q],
            })),
            (H[81] = N),
            (H[82] = D),
            (H[83] = V),
            (H[84] = Q),
            (H[85] = G))
          : (G = H[85]),
        G
      )
    }
    function P(e) {
      return (0, s.jsx)("bdi", { className: "inline-block max-w-full align-bottom", children: e }, "computer")
    }
    function L(e) {
      return (0, s.jsx)("bdi", { className: "inline-block max-w-full align-bottom", children: e }, "computer")
    }
    function q(e) {
      let t,
        n,
        a,
        i,
        l = (0, o.c)(10),
        { conversationId: c, children: d } = e,
        u = (0, r._U)(w.i1, c)
      return (
        l[0] !== u ? ((t = (0, w.ut)(u)), (l[0] = u), (l[1] = t)) : (t = l[1]),
        l[2] !== t ? ((n = { color: t }), (l[2] = t), (l[3] = n)) : (n = l[3]),
        l[4] !== u ? ((a = (0, s.jsx)(O, { artwork: u })), (l[4] = u), (l[5] = a)) : (a = l[5]),
        l[6] !== d || l[7] !== n || l[8] !== a
          ? ((i = (0, s.jsxs)("div", {
              className: "flex items-center gap-1",
              style: n,
              "aria-hidden": !0,
              children: [a, d],
            })),
            (l[6] = d),
            (l[7] = n),
            (l[8] = a),
            (l[9] = i))
          : (i = l[9]),
        i
      )
    }
    let W = (0, d.YK)({
      confirm: {
        id: "restricted.aeon.desktopConnection.confirmConnectionTitle",
        defaultMessage:
          "{connected, select, true {Allow access to this computer?} other {Revoke access to your computer?}}",
      },
      pending: {
        id: "restricted.aeon.desktopConnection.progressTitleWithComputer",
        defaultMessage:
          "{connected, select, true {{hasComputerName, select, true {Connecting {computerName}} other {Connecting this computer}}} other {{hasComputerName, select, true {Disconnecting {computerName}} other {Disconnecting this computer}}}}",
      },
      failed: {
        id: "restricted.aeon.desktopConnection.failureTitle",
        defaultMessage:
          "{connected, select, true {Couldn\u2019t finish connecting} other {Couldn\u2019t finish disconnecting}}",
      },
    })
  },
  aaKh(e, t, n) {
    var s = n("meUz"),
      o = n("Kwur"),
      a = n("rvFo"),
      i = n("ZoAJ")
    n.d(
      t,
      {},
      {
        V: function (e, t, n, r, l = !0) {
          return {
            enabled: l,
            queryKey: ["shared-dot-devices", e, t, n, r],
            staleTime: a.D.ONE_MINUTE,
            refetchOnMount: !0,
            queryFn: ({ signal: a }) =>
              o.Request.safeGet("/tbo/{tbo_id}/computers", {
                expectedIdentity: { accountId: e, userId: t },
                additionalHeaders: { [s.zBc]: e },
                signal: a,
                parameters: { path: { tbo_id: n }, query: { include_cloud: !1, include_shareable_computers: r } },
              }),
            select: (e) => ({
              addDeviceBlockedReason: (0, i.e)(e),
              shareEligibilityEnabled: !0 === e.share_eligibility_enabled,
              devices: e.computers.filter((e) => "user" === e.kind && null != e.environment_id),
            }),
            retry: !1,
          }
        },
        d: function (e, t, n) {
          return ["shared-dot-computer-eligibility", e, t, n]
        },
      },
    )
  },
  a61m(e, t, n) {
    n.d(t, { M: () => E })
    var s = n("alUj"),
      o = n("niyd"),
      a = n("V6y6"),
      i = n("Qj3r"),
      r = n("KUdL"),
      l = n.n(r),
      c = n("fo2r"),
      d = n("meUz"),
      u = n("AApV"),
      m = n("H5Qk"),
      h = n("VsZQ"),
      p = n("Uokk"),
      f = n("h6fL"),
      g = n("AOHi"),
      x = n("Kwur"),
      b = n("Uj87"),
      y = n("MM0V"),
      v = n("MrQ5")
    n("Lhpx")
    var j = n("bVeK"),
      w = n("TjnS"),
      _ = n("OWtl"),
      C = n("ZEx5"),
      k = n("DV3c"),
      I = n("rvFo"),
      M = n("MCPV"),
      A = n("P29V"),
      S = n("ygO2"),
      N = n("fUne"),
      D = n("mUDD")
    function T(e) {
      let t,
        n,
        a,
        i,
        r,
        l,
        c,
        d,
        u,
        m,
        h = (0, o.c)(20),
        { computerName: f, dotName: g, onCancel: x, onShare: b } = e,
        v = !!g
      return (
        h[0] !== f || h[1] !== g || h[2] !== v
          ? ((t = (0, s.jsx)(D.c7, {
              className: "pe-7",
              titleSize: "lg",
              title: (0, s.jsx)(N.L3, {
                className: "wrap-anywhere",
                children: (0, s.jsx)(p.A, {
                  id: "sharedDot.devices.connect.title",
                  defaultMessage: "Connect {computer} to {hasName, select, true {{name}} other {this {dot}}}?",
                  values: { computer: f, hasName: v, name: g, dot: "dot" },
                }),
              }),
            })),
            (h[0] = f),
            (h[1] = g),
            (h[2] = v),
            (h[3] = t))
          : (t = h[3]),
        h[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)("p", {
              children: (0, s.jsx)(p.A, {
                id: "sharedDot.devices.connect.description",
                defaultMessage:
                  "This {dot} will be able to read, change, or delete files and run commands on this computer. Those commands may also access systems you\u2019re signed in to.",
                values: { dot: "dot" },
              }),
            })),
            (h[4] = n))
          : (n = h[4]),
        h[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(N.rr, {
              asChild: !0,
              children: (0, s.jsxs)("div", {
                className: "space-y-3 text-sm leading-5 text-secondary",
                children: [
                  n,
                  (0, s.jsx)(y.l, {
                    variant: "settings",
                    type: "warning",
                    layout: "verticalIcon",
                    Icon: j.Ko7,
                    content: (0, s.jsx)(p.A, {
                      id: "sharedDot.devices.connect.sharedAccessIncludingFuture",
                      defaultMessage:
                        "Anyone this {dot} is shared with can ask it to access files and other resources on this computer. Anyone added to the {dot} later automatically gets the same access.",
                      values: { dot: "dot" },
                    }),
                  }),
                ],
              }),
            })),
            (h[5] = a))
          : (a = h[5]),
        h[6] !== t
          ? ((i = (0, s.jsxs)(D.OO, { className: "gap-4", children: [t, a] })), (h[6] = t), (h[7] = i))
          : (i = h[7]),
        h[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(p.A, { id: "restricted.aeon.desktopConnection.cancel", defaultMessage: "Cancel" })),
            (h[8] = r))
          : (r = h[8]),
        h[9] !== x
          ? ((l = (0, s.jsx)(S.$, {
              className: "min-w-0 flex-1 justify-center self-stretch whitespace-normal!",
              color: "outline",
              size: "dialog",
              type: "button",
              autoFocus: !0,
              onClick: x,
              children: r,
            })),
            (h[9] = x),
            (h[10] = l))
          : (l = h[10]),
        h[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(p.A, { id: "sharedDot.devices.connect.confirm", defaultMessage: "Connect" })), (h[11] = c))
          : (c = h[11]),
        h[12] !== b
          ? ((d = (0, s.jsx)(S.$, {
              className: "min-w-0 flex-1 justify-center self-stretch whitespace-normal!",
              color: "dangerSolid",
              size: "dialog",
              type: "button",
              onClick: b,
              children: c,
            })),
            (h[12] = b),
            (h[13] = d))
          : (d = h[13]),
        h[14] !== l || h[15] !== d
          ? ((u = (0, s.jsx)(D.OO, { children: (0, s.jsxs)(D.Es, { children: [l, d] }) })),
            (h[14] = l),
            (h[15] = d),
            (h[16] = u))
          : (u = h[16]),
        h[17] !== u || h[18] !== i
          ? ((m = (0, s.jsxs)(D.R4, { size: "viewport", children: [i, u] })), (h[17] = u), (h[18] = i), (h[19] = m))
          : (m = h[19]),
        m
      )
    }
    var O = n("aaKh"),
      R = n("anyD")
    let U = {
        dot_is_shared: (0, m.zR)({
          id: "sharedDot.devices.sharingBlocksDevicesBody",
          defaultMessage:
            "You can\u2019t connect additional devices to a shared {dot}. To add a device, unshare the {dot} by removing the people and teams it\u2019s shared with.",
        }),
        admin_disabled: (0, m.zR)({
          id: "sharedDot.devices.adminDisabled",
          defaultMessage: "Your workspace admin has disabled local computer access.",
        }),
        check_unavailable: (0, m.zR)({
          id: "sharedDot.devices.checkUnavailable",
          defaultMessage: "Couldn\u2019t check whether you can add a device. Try again.",
        }),
      },
      F = (0, m.zR)({ id: "sharedDot.devices.unavailable", defaultMessage: "This computer can no longer be shared." }),
      B = new Map([...Object.entries(U), ["Computer not found", F], ["User computer not found", F]])
    function E(e) {
      let t,
        n = (0, o.c)(6),
        { profile: a, conversationId: i, settingsRow: r } = e,
        { accountId: l, userId: c } = (0, f.As)()
      if (n[0] !== l || n[1] !== i || n[2] !== a || n[3] !== r || n[4] !== c) {
        let e = (0, w.bH)(a)
        ;((t =
          null != l && null != c
            ? (0, s.jsx)(
                z,
                { canManage: e, accountId: l, userId: c, profile: a, conversationId: i, settingsRow: r },
                JSON.stringify([l, c, a.id, e]),
              )
            : null),
          (n[0] = l),
          (n[1] = i),
          (n[2] = a),
          (n[3] = r),
          (n[4] = c),
          (n[5] = t))
      } else t = n[5]
      return t
    }
    function z(e) {
      let t,
        n,
        r,
        m,
        f,
        w,
        S,
        N,
        D,
        F,
        E,
        z,
        K = (0, o.c)(42),
        { canManage: $, accountId: V, userId: Q, profile: G, conversationId: H, settingsRow: Y } = e,
        J = (0, c.gh)(_.u),
        Z = (0, h.A)(),
        X = Y ?? M.Q,
        [ee, et] = (0, u.useState)(0),
        [en, es] = (0, u.useState)(!1),
        eo = (0, a.jE)(),
        [ea, ei] = (0, u.useState)(null),
        er = { expectedIdentity: { accountId: V, userId: Q }, additionalHeaders: { [d.zBc]: V } }
      K[0] !== V || K[1] !== G.id || K[2] !== Q
        ? ((t = ["shared-dot-devices", V, Q, G.id]), (K[0] = V), (K[1] = G.id), (K[2] = Q), (K[3] = t))
        : (t = K[3])
      let el = t
      K[4] !== V || K[5] !== G.id || K[6] !== Q
        ? ((n = (0, O.V)(V, Q, G.id, !1)), (K[4] = V), (K[5] = G.id), (K[6] = Q), (K[7] = n))
        : (n = K[7])
      let ec = (0, i.I)(n)
      K[8] !== V || K[9] !== $ || K[10] !== G.id || K[11] !== Q
        ? ((r = (0, O.V)(V, Q, G.id, !0, $)), (K[8] = V), (K[9] = $), (K[10] = G.id), (K[11] = Q), (K[12] = r))
        : (r = K[12])
      let ed = (0, i.I)(r),
        eu = $ ? ed.data?.addDeviceBlockedReason : null
      K[13] !== $ || K[14] !== ed
        ? ((m = $ ? (ed.data?.devices ?? []) : []), (K[13] = $), (K[14] = ed), (K[15] = m))
        : (m = K[15])
      let em = m,
        eh = l()(em.filter(W), q),
        ep = en && ed.data?.shareEligibilityEnabled ? eh.map(L) : [],
        ef = (0, O.d)(V, Q, G.id),
        { data: eg, isSuccess: ex } = (0, i.I)({
          queryKey: [...ef, ep],
          enabled: ep.length > 0,
          staleTime: I.D.ONE_MINUTE,
          queryFn: (e) => {
            let { signal: t } = e
            return x.Request.safePost("/tbo/{tbo_id}/computers/eligibility", {
              ...er,
              parameters: { path: { tbo_id: G.id } },
              requestBody: { environment_ids: ep },
              retry: !1,
              signal: t,
            })
          },
          retry: !1,
        }),
        eb = ex ? eg.blocked_reasons : void 0
      K[16] !== ec.data?.devices ? ((f = ec.data?.devices ?? []), (K[16] = ec.data?.devices), (K[17] = f)) : (f = K[17])
      let ey = new Map(f.map(P))
      for (let e of em) null != e.share_id && ey.set(e.environment_id, e)
      K[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((w = function (e) {
            ei({ device: e, state: { phase: "confirm", connected: null == e.share_id } })
          }),
          (K[18] = w))
        : (w = K[18])
      let ev = w
      if (null == ea && null == eu && 0 === ey.size && 0 === eh.length && !ec.isError && !($ && ed.isError)) return null
      K[19] !== eu
        ? ((S =
            null != eu &&
            (0, s.jsx)(y.l, {
              variant: "settings",
              type: "warning",
              role: "alert",
              title: (0, s.jsx)(p.A, {
                id: "sharedDot.devices.sharingBlocksDevicesTitle",
                defaultMessage: "Device connections are unavailable",
              }),
              content: (0, s.jsx)(p.A, { ...U[eu], values: { dot: "dot" } }),
            })),
          (K[19] = eu),
          (K[20] = S))
        : (S = K[20])
      let ej = S
      K[21] !== eo || K[22] !== $ || K[23] !== el || K[24] !== ed || K[25] !== ec.isError
        ? ((N =
            (ec.isError || ($ && ed.isError)) &&
            (0, s.jsx)(k.x.ItemButton, {
              tone: "tertiary",
              showChevron: !1,
              onClick: () => void eo.invalidateQueries({ queryKey: el }),
              children: (0, s.jsx)(p.A, {
                id: "sharedDot.devices.retry",
                defaultMessage: "Couldn\u2019t load devices. Try again.",
              }),
            })),
          (K[21] = eo),
          (K[22] = $),
          (K[23] = el),
          (K[24] = ed),
          (K[25] = ec.isError),
          (K[26] = N))
        : (N = K[26])
      let ew = [...ey.values()].map((e) =>
          (0, s.jsx)(
            X,
            {
              compact: !0,
              leading: (0, s.jsx)(j.gkn, {}),
              label: e.display_name,
              badge: "unknown" === e.status ? void 0 : e.status,
              status: (0, s.jsx)(p.A, {
                id: "sharedDot.devices.access",
                defaultMessage: "{enabled, select, true {Shared with this dot} other {Sharing paused}}",
                values: { enabled: e.can_use_for_tasks },
              }),
              actions:
                $ &&
                null != e.share_id &&
                e.can_disconnect &&
                (0, s.jsx)(v.Ab, {
                  side: "bottom",
                  align: "end",
                  triggerButton: (0, s.jsx)(k.x.IconButton, {
                    label: Z.formatMessage({
                      id: "orbit.desktopConnection.options",
                      defaultMessage: "Computer options",
                    }),
                    children: (0, s.jsx)(j.l0Y, {}),
                  }),
                  children: (0, s.jsx)(v.ms.Item, {
                    tone: "destructive",
                    onSelect: () => ev(e),
                    children: (0, s.jsx)(p.A, {
                      id: "orbit.desktopConnection.revoke",
                      defaultMessage: "Revoke access",
                    }),
                  }),
                }),
            },
            e.environment_id,
          ),
        ),
        e_ =
          null != ea &&
          (0, s.jsx)(A.r, {
            conversationId: H,
            computerName: ea.device.display_name,
            connected: ea.state.connected,
            state: ea.state,
            renderConfirmation: ea.state.connected
              ? (e) =>
                  (0, s.jsx)(T, {
                    computerName: ea.device.display_name,
                    dotName: G.display_name,
                    onCancel: () => ei(null),
                    onShare: e,
                  })
              : void 0,
            onStateChange: (e) => ei(null == e ? null : { ...ea, state: e }),
            onChange: async () => {
              let { environment_id: e, share_id: t } = ea.device,
                n =
                  null == t
                    ? x.Request.safePost("/executors/{environment_id}/shares", {
                        ...er,
                        retry: !1,
                        parameters: { path: { environment_id: e } },
                        requestBody: { recipient: { recipient_type: "dot", dot_id: G.id } },
                      }).catch((e) => {
                        let t = e instanceof Error ? (0, g.UP)(e) : null,
                          n = null == t ? void 0 : B.get(t)
                        if (null != n) throw Error(Z.formatMessage(n, { dot: "dot" }), { cause: e })
                        throw e
                      })
                    : x.Request.safeDelete("/executors/{environment_id}/shares/{share_id}", {
                        ...er,
                        retry: !1,
                        parameters: { path: { environment_id: e, share_id: t } },
                      }),
                s = async () => {
                  ;(eo.invalidateQueries({ queryKey: ef }),
                    eo.invalidateQueries({ queryKey: (0, R.D)(V, Q, G.id) }),
                    await Promise.allSettled([
                      eo.invalidateQueries({ queryKey: el, refetchType: "all" }),
                      J.query.invalidate(
                        R.dotSharingRoster$,
                        { dotId: G.id, identity: { accountId: V, userId: Q } },
                        { refetchType: "all" },
                      ),
                    ]))
                }
              await n.then(
                () =>
                  (async function (e) {
                    let t
                    try {
                      await Promise.race([
                        e,
                        new Promise((e) => {
                          t = setTimeout(() => e(void 0), 2e3)
                        }),
                      ])
                    } finally {
                      clearTimeout(t)
                    }
                  })(s()),
                (e) => {
                  throw (s(), e)
                },
              )
            },
          })
      K[27] !== ew || K[28] !== e_ || K[29] !== N
        ? ((D = (0, s.jsxs)(s.Fragment, { children: [N, ew, e_] })),
          (K[27] = ew),
          (K[28] = e_),
          (K[29] = N),
          (K[30] = D))
        : (D = K[30])
      let eC = D,
        ek =
          null == eu && eh.length > 0
            ? (0, s.jsx)(v.Ab, {
                side: "bottom",
                align: "end",
                onOpenChange: es,
                contentWidth: null == Y ? "panel" : void 0,
                contentRef: (e) => {
                  null != e && et(parseFloat(getComputedStyle(e).paddingInlineStart))
                },
                triggerButton: (0, s.jsx)(k.x.IconButton, {
                  label: Z.formatMessage({ id: "sharedDot.devices.add", defaultMessage: "Share a computer" }),
                  children: (0, s.jsx)(j.xFs, {}),
                }),
                children: (0, s.jsx)(v.ms.Section, {
                  size: "up-to-seven-rows",
                  children: eh.map((e) =>
                    (0, s.jsx)(
                      b.MJ,
                      {
                        connectionType: "environmentService",
                        status: e.status,
                        disabled: eb?.[e.environment_id] != null,
                        tooltipText: eb?.[e.environment_id],
                        tooltipSideOffset: ee + 5,
                        onSelect: () => ev(e),
                        children: e.display_name,
                      },
                      e.environment_id,
                    ),
                  ),
                }),
              })
            : null,
        eI = null == Y ? "heading" : "plain"
      return (
        K[31] !== Y
          ? ((F =
              null == Y
                ? (0, s.jsx)(p.A, { id: "orbit.profile.devices", defaultMessage: "Devices" })
                : (0, s.jsx)("span", {
                    className: "text-base font-medium text-default",
                    children: (0, s.jsx)(p.A, {
                      id: "dotConfig.connectedDevices",
                      defaultMessage: "Connected devices",
                    }),
                  })),
            (K[31] = Y),
            (K[32] = F))
          : (F = K[32]),
        K[33] !== eC || K[34] !== Y || K[35] !== ej
          ? ((E =
              null == Y
                ? (0, s.jsxs)(s.Fragment, { children: [ej, eC] })
                : (0, s.jsxs)("div", {
                    className: "flex flex-col gap-3",
                    children: [
                      (0, s.jsx)("p", {
                        className: "text-sm text-secondary",
                        children: (0, s.jsx)(p.A, {
                          id: "dotConfig.connectedDevices.accessNote",
                          defaultMessage:
                            "This {dot} can access files and run tasks on computers shared with it. This access applies anywhere you can message this {dot}.",
                          values: { dot: "dot" },
                        }),
                      }),
                      ej,
                      (0, s.jsx)(C.t, { className: "empty:hidden", children: eC }),
                    ],
                  })),
            (K[33] = eC),
            (K[34] = Y),
            (K[35] = ej),
            (K[36] = E))
          : (E = K[36]),
        K[37] !== ek || K[38] !== eI || K[39] !== F || K[40] !== E
          ? ((z = (0, s.jsx)(k.x.Section, {
              sectionKey: "orbit-devices",
              mode: eI,
              divider: !1,
              title: F,
              after: ek,
              children: E,
            })),
            (K[37] = ek),
            (K[38] = eI),
            (K[39] = F),
            (K[40] = E),
            (K[41] = z))
          : (z = K[41]),
        z
      )
    }
    function P(e) {
      return [e.environment_id, e]
    }
    function L(e) {
      return e.environment_id
    }
    function q(e) {
      return "connected" !== e.status
    }
    function W(e) {
      return e.can_connect && null == e.share_id
    }
  },
  anyD(e, t, n) {
    var s = n("i5ac"),
      o = n.n(s),
      a = n("fo2r"),
      i = n("meUz"),
      r = n("Kwur"),
      l = n("OWtl"),
      c = n("rvFo")
    let d = (0, a.N3)(l.u, ({ dotId: e, identity: t }) => ({
      queryKey: ["shared-dot-shares-roster", t.accountId, t.userId, e],
      initialPageParam: "",
      queryFn: ({ pageParam: n, signal: s }) =>
        r.Request.safeGet("/tbo/{tbo_id}/shares", {
          parameters: { path: { tbo_id: e }, query: { limit: 25, cursor: n || void 0 } },
          additionalHeaders: { [i.zBc]: t.accountId },
          expectedIdentity: t,
          signal: s,
        }),
      getNextPageParam: (e) => e.next_cursor ?? void 0,
      staleTime: c.D.ONE_MINUTE,
      retry: !1,
    }))
    n.d(
      t,
      {},
      {
        D: function (e, t, n) {
          return ["shared-dot-recipient-search", e, t, n]
        },
        dotSharingRoster$: d,
        l: function (e) {
          return o()(
            e.flatMap(({ shares: e, owner: t }) =>
              e.filter(
                ({ recipient: e }) =>
                  "principal" !== e.recipient_type ||
                  e.principal_type !== t.principal_type ||
                  e.principal_id !== t.principal_id,
              ),
            ),
            "share_id",
          )
        },
      },
    )
  },
  SFmV(e, t, n) {
    var s = n("alUj"),
      o = n("niyd")
    n.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            n = (0, o.c)(2),
            { children: a } = e
          return (
            n[0] !== a
              ? ((t = (0, s.jsx)("div", {
                  className:
                    "relative flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-surface-secondary text-secondary shadow-sm dark:bg-surface-tertiary",
                  children: a,
                })),
                (n[0] = a),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  ZNWR(e, t, n) {
    let s = (0, n("xvF4").a)({
      name: "web-browser-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.141602, y: 2.141602, width: 13.716797, height: 11.716797 },
        visualBounds: { x: 1.141602, y: 2.141602, width: 13.716797, height: 11.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.141602, y: 2.141602, width: 13.716797, height: 11.716797 },
        center: { x: 8.000001, y: 8 },
        insets: { top: 2.141602, right: 1.141601, bottom: 2.141601, left: 1.141602 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000001, y: 8 }, foreground: { x: 8.000001, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.725 4.3125c0.475 0 0.8625 0.3875 0.875 0.875-0.0125 0.475-0.4 0.875-0.875 0.875-0.4875 0-0.875-0.4-0.875-0.875 0-0.4875 0.3875-0.875 0.875-0.875z" fill="currentColor"/> <path d="M11.5125 4.6625c0.3 0 0.525 0.225 0.525 0.525 0 0.2875-0.225 0.525-0.525 0.525h-4.5c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h4.5z" fill="currentColor"/> <path d="M11.3375 2.1375c0.4375 0 0.725 0 0.975 0.0375 1.2875 0.2125 2.3 1.225 2.5125 2.5125 0.0375 0.25 0.0375 0.5375 0.0375 0.975v4.675c0 0.4375 0 0.725-0.0375 0.975-0.2125 1.2875-1.225 2.3-2.5125 2.5125-0.25 0.0375-0.5375 0.0375-0.975 0.0375h-6.675c-0.4375 0-0.725 0-0.975-0.0375-1.2875-0.2125-2.3-1.225-2.5125-2.5125-0.0375-0.25-0.0375-0.5375-0.0375-0.975v-4.675c0-0.4375 0-0.725 0.0375-0.975 0.2125-1.2875 1.225-2.3 2.5125-2.5125 0.25-0.0375 0.5375-0.0375 0.975-0.0375h6.675zM4.6625 3.1875c-0.475 0-0.6625 0-0.8 0.025-0.85 0.1375-1.5125 0.8-1.65 1.65-0.025 0.1375-0.025 0.325-0.025 0.8v4.675c0 0.475 0 0.6625 0.025 0.8 0.1375 0.85 0.8 1.5125 1.65 1.65 0.1375 0.025 0.325 0.025 0.8 0.025h6.675c0.475 0 0.6625 0 0.8-0.025 0.85-0.1375 1.5125-0.8 1.65-1.65 0.025-0.1375 0.025-0.325 0.025-0.8v-4.675c0-0.475 0-0.6625-0.025-0.8-0.1375-0.85-0.8-1.5125-1.65-1.65-0.1375-0.025-0.325-0.025-0.8-0.025h-6.675z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { I: s })
  },
}
//# sourceMappingURL=118555.c02b3c9d52.js.map
