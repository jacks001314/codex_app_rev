export const __rspack_esm_ids = [493889]
export const __webpack_modules__ = {
  VVkm(e, t, n) {
    var a = n("niyd"),
      l = n("Qj3r"),
      i = n("GaA7"),
      r = n("rvFo")
    function o(e) {
      return ["new-chat-suggestion-source", "has-accessible-enabled-ambient-suggestion-app", e]
    }
    n.d(
      t,
      {},
      {
        T9: o,
        b4: function ({
          canUsePersonalizedSuggestions: e,
          generatedSuggestionsEnabled: t,
          hasGeneratedSuggestionsReadSettled: n,
          shouldUseCuratedNewChatPageSuggestions: a,
        }) {
          return !!a || !t || !e || n
        },
        fy: function (e) {
          var t, n
          let s,
            c,
            d,
            u = (0, a.c)(9),
            { accountId: p, enabled: f, hostId: m } = e
          return (
            u[0] !== p || u[1] !== m
              ? ((t = m), (n = p), (s = [...o(t), n]), (u[0] = p), (u[1] = m), (u[2] = s))
              : (s = u[2]),
            u[3] !== m
              ? ((c = async () =>
                  (await i.appServices.ambientSuggestions?.hasAccessibleAndEnabledApp({ hostId: m })) ?? !1),
                (u[3] = m),
                (u[4] = c))
              : (c = u[4]),
            u[5] !== f || u[6] !== s || u[7] !== c
              ? ((d = { queryKey: s, queryFn: c, enabled: f, retry: !1, staleTime: r.D.FIVE_MINUTES }),
                (u[5] = f),
                (u[6] = s),
                (u[7] = c),
                (u[8] = d))
              : (d = u[8]),
            (0, l.I)(d)
          )
        },
        o1: function ({ debugOverride: e, experimentEligible: t, personalized: n }) {
          return e ?? (t && n ? "generated" : "curated")
        },
        qH: function ({
          areNewChatPageSuggestionsLoading: e,
          hasProjectRoot: t,
          shouldShowHomeSuggestions: n,
          shouldUseCuratedNewChatPageSuggestions: a,
        }) {
          return !e && (!!a || (t && n))
        },
      },
    )
  },
  FROa(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("on57"),
      r = n("AApV"),
      o = n("Uokk"),
      s = n("wD9O"),
      c = n("fUne"),
      d = n("mUDD"),
      u = n("bVeK")
    function p(e) {
      let t,
        n,
        i,
        r,
        d = (0, l.c)(10),
        { children: p, open: m, onOpenChange: g, style: h } = e,
        y = (0, s.dz)(),
        b = `min(22rem, calc((100dvw - 2rem) / ${y}))`
      return (
        d[0] !== h || d[1] !== b
          ? ((t = { "aria-describedby": void 0, style: { maxWidth: b, ...h } }), (d[0] = h), (d[1] = b), (d[2] = t))
          : (t = d[2]),
        d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(u.n0N, { className: "text-codex-icon" })), (d[3] = n))
          : (n = d[3]),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsxs)(c.HM, {
              autoFocus: !0,
              className:
                "absolute end-6 top-6 flex size-9 cursor-interaction items-center justify-center rounded-full bg-(--app-color-background-elevated-tertiary-opaque) leading-none no-drag hover:bg-secondary-ghost-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
              onClick: f,
              children: [
                n,
                (0, a.jsx)("span", {
                  className: "sr-only",
                  children: (0, a.jsx)(o.A, { id: "codex.dialog.closeButton", defaultMessage: "Close dialog" }),
                }),
              ],
            })),
            (d[4] = i))
          : (i = d[4]),
        d[5] !== p || d[6] !== g || d[7] !== m || d[8] !== t
          ? ((r = (0, a.jsxs)(c.lG, {
              open: m,
              onOpenChange: g,
              showDialogClose: !1,
              contentProps: t,
              children: [p, i],
            })),
            (d[5] = p),
            (d[6] = g),
            (d[7] = m),
            (d[8] = t),
            (d[9] = r))
          : (r = d[9]),
        r
      )
    }
    function f(e) {
      return e.stopPropagation()
    }
    n.d(
      t,
      {},
      {
        At: "min(720px, calc(100vh - 2rem))",
        YM: function (e) {
          let t,
            n,
            o,
            c,
            d,
            u = (0, l.c)(17),
            { children: f, loading: m, onOpenChange: g } = e,
            [h, y] = (0, r.useState)(null),
            b = (0, s.dz)()
          ;(u[0] !== h || u[1] !== b
            ? ((t = null == h ? void 0 : { height: `min(${h}px, calc((100dvh - 2rem) / ${b}))` }),
              (u[0] = h),
              (u[1] = b),
              (u[2] = t))
            : (t = u[2]),
            u[3] !== h || u[4] !== m
              ? ((n = (e) => {
                  !m && null == h && null != e && e.offsetHeight > 0 && y(e.offsetHeight)
                }),
                (u[3] = h),
                (u[4] = m),
                (u[5] = n))
              : (n = u[5]))
          let x = m || null != h,
            v = null != h
          return (
            u[6] !== x || u[7] !== v
              ? ((o = (0, i.A)({ "h-full": x, "overflow-y-auto": v })), (u[6] = x), (u[7] = v), (u[8] = o))
              : (o = u[8]),
            u[9] !== f || u[10] !== n || u[11] !== o
              ? ((c = (0, a.jsx)("div", { ref: n, className: o, children: f })),
                (u[9] = f),
                (u[10] = n),
                (u[11] = o),
                (u[12] = c))
              : (c = u[12]),
            u[13] !== g || u[14] !== t || u[15] !== c
              ? ((d = (0, a.jsx)(p, { open: !0, onOpenChange: g, style: t, children: c })),
                (u[13] = g),
                (u[14] = t),
                (u[15] = c),
                (u[16] = d))
              : (d = u[16]),
            d
          )
        },
        ns: p,
        sg: function (e) {
          let t,
            n,
            i,
            r = (0, l.c)(9)
          return (
            r[0] !== e.icon
              ? ((t = (0, a.jsx)("span", {
                  className:
                    "relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[calc(var(--spacing)*5)] border border-subtle bg-surface shadow-sm",
                  children: e.icon,
                })),
                (r[0] = e.icon),
                (r[1] = t))
              : (t = r[1]),
            r[2] !== e.subtitle || r[3] !== e.subtitleClassName || r[4] !== e.title
              ? ((n = (0, a.jsx)(d.c7, {
                  className: "w-full",
                  title: e.title,
                  titleSize: "base",
                  titleClassName: "text-lg leading-6.5",
                  subtitle: e.subtitle,
                  subtitleSize: "sm",
                  subtitleTone: "secondary",
                  subtitleClassName: e.subtitleClassName,
                })),
                (r[2] = e.subtitle),
                (r[3] = e.subtitleClassName),
                (r[4] = e.title),
                (r[5] = n))
              : (n = r[5]),
            r[6] !== t || r[7] !== n
              ? ((i = (0, a.jsxs)("div", {
                  className: "flex w-full flex-col items-center gap-4 text-center select-none",
                  children: [t, n],
                })),
                (r[6] = t),
                (r[7] = n),
                (r[8] = i))
              : (i = r[8]),
            i
          )
        },
      },
    )
  },
  TC6X(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("Uokk"),
      r = n("ygO2"),
      o = n("fUne"),
      s = n("mUDD"),
      c = n("FROa"),
      d = n("lmaZ")
    function u(e) {
      let t,
        n,
        c,
        u,
        p,
        f,
        m,
        g,
        h,
        y,
        b,
        x,
        v = (0, l.c)(27),
        { isPending: w, embedded: _, isFetching: A, onOpenChange: I, onRetry: j } = e,
        k = void 0 !== _ && _,
        S = k ? "h2" : o.L3,
        C = k ? "p" : o.rr
      if (w) {
        let e
        return (v[0] !== k ? ((e = (0, a.jsx)(d.$, { embedded: k })), (v[0] = k), (v[1] = e)) : (e = v[1]), e)
      }
      return (
        v[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(i.A, {
              id: "beacons.connectApp.loadError.title",
              defaultMessage: "Couldn\u2019t load connector",
            })),
            (v[2] = t))
          : (t = v[2]),
        v[3] !== S ? ((n = (0, a.jsx)(S, { children: t })), (v[3] = S), (v[4] = n)) : (n = v[4]),
        v[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)(i.A, {
              id: "beacons.connectApp.loadError.description",
              defaultMessage: "Try again, or cancel and return to the previous page",
            })),
            (v[5] = c))
          : (c = v[5]),
        v[6] !== C ? ((u = (0, a.jsx)(C, { children: c })), (v[6] = C), (v[7] = u)) : (u = v[7]),
        v[8] !== n || v[9] !== u
          ? ((p = (0, a.jsx)(s.c7, { title: n, subtitle: u })), (v[8] = n), (v[9] = u), (v[10] = p))
          : (p = v[10]),
        v[11] !== I ? ((f = () => I(!1)), (v[11] = I), (v[12] = f)) : (f = v[12]),
        v[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(i.A, { id: "beacons.connectApp.loadError.button.cancel", defaultMessage: "Cancel" })),
            (v[13] = m))
          : (m = v[13]),
        v[14] !== A || v[15] !== f
          ? ((g = (0, a.jsx)(r.$, { color: "secondary", disabled: A, onClick: f, type: "button", children: m })),
            (v[14] = A),
            (v[15] = f),
            (v[16] = g))
          : (g = v[16]),
        v[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, a.jsx)(i.A, { id: "beacons.connectApp.loadError.button.retry", defaultMessage: "Retry" })),
            (v[17] = h))
          : (h = v[17]),
        v[18] !== A || v[19] !== j
          ? ((y = (0, a.jsx)(r.$, { color: "primary", loading: A, onClick: j, type: "button", children: h })),
            (v[18] = A),
            (v[19] = j),
            (v[20] = y))
          : (y = v[20]),
        v[21] !== y || v[22] !== g
          ? ((b = (0, a.jsxs)(s.Es, { children: [g, y] })), (v[21] = y), (v[22] = g), (v[23] = b))
          : (b = v[23]),
        v[24] !== b || v[25] !== p
          ? ((x = (0, a.jsxs)(s.R4, { className: "select-none", children: [p, b] })),
            (v[24] = b),
            (v[25] = p),
            (v[26] = x))
          : (x = v[26]),
        x
      )
    }
    n.d(
      t,
      {},
      {
        m: u,
        p: function (e) {
          let t,
            n,
            i = (0, l.c)(6)
          return (
            i[0] !== e ? ((t = (0, a.jsx)(u, { ...e })), (i[0] = e), (i[1] = t)) : (t = i[1]),
            i[2] !== e.isPending || i[3] !== e.onOpenChange || i[4] !== t
              ? ((n = (0, a.jsx)(c.YM, { loading: e.isPending, onOpenChange: e.onOpenChange, children: t })),
                (i[2] = e.isPending),
                (i[3] = e.onOpenChange),
                (i[4] = t),
                (i[5] = n))
              : (n = i[5]),
            n
          )
        },
      },
    )
  },
  Sx5O(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("ecE5"),
      r = n("TC6X")
    function o(e) {
      let t,
        n = (0, l.c)(2)
      return (n[0] !== e ? ((t = (0, a.jsx)(i.Z, { ...e, app: null })), (n[0] = e), (n[1] = t)) : (t = n[1]), t)
    }
    n.d(t, { B: () => o, p: () => r.p })
  },
  LQko(e, t, n) {
    var a = n("rvFo"),
      l = n("kK7d"),
      i = n("oo2L"),
      r = n("o6hs")
    function o(e, t) {
      return {
        queryKey: ["mcp-settings", "app-connect", "tos", e, t],
        staleTime: a.D.FIVE_MINUTES,
        queryFn: ({ signal: n }) =>
          l.CodexRequest.safeGet("/aip/connectors/{connector_id}/tos", {
            surface: "connector_setup",
            parameters: { path: { connector_id: e } },
            additionalHeaders: { [i.ok]: t },
            signal: n,
          }),
      }
    }
    function s(e, t, n, a) {
      let l = (0, r.Ye)(t, n)?.productSku
      return (
        e.prefetchQuery(o(t, l ?? (0, i.MR)())),
        e.fetchQuery((0, i.rJ)(t, { productSku: l, identity: a })).catch(() => null)
      )
    }
    n.d(
      t,
      {},
      {
        MZ: function (e) {
          return e.some((e) => "app-data-sharing" === e.id)
        },
        _u: s,
        bO: function (...e) {
          s(...e)
        },
        kp: o,
        zu: function (e, t, n) {
          return {
            queryKey: ["app-connect-mfa-requirement", t, n, e],
            enabled: null != t && null != n,
            staleTime: 0,
            retry: !1,
            refetchOnMount: "always",
            refetchOnWindowFocus: "always",
            queryFn: async ({ signal: a }) => {
              if (null == t || null == n) throw Error("Connection requires an active account")
              return (
                await l.CodexRequest.safeGet("/aip/connectors/{connector_id}/mfa_requirement", {
                  surface: "connector_setup",
                  parameters: { path: { connector_id: e } },
                  additionalHeaders: { "ChatGPT-Account-ID": t },
                  expectedIdentity: { accountId: t, userId: n },
                  signal: a,
                })
              ).requirement
            },
          }
        },
      },
    )
  },
  lmaZ(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("Uokk"),
      r = n("fUne"),
      o = n("mUDD"),
      s = n("X3K1")
    function c(e) {
      return (0, a.jsxs)(
        "div",
        {
          className: "flex flex-col gap-1 border-b border-default py-2.5 last:border-none",
          children: [
            (0, a.jsx)(s.X, { className: "w-1/2" }),
            (0, a.jsx)(s.P, { lines: 2, seed: `app-connect-description-${e}`, size: "sm" }),
          ],
        },
        e,
      )
    }
    n.d(
      t,
      {},
      {
        $: function (e) {
          let t,
            n,
            d,
            u,
            p,
            f,
            m,
            g,
            h,
            y,
            b = (0, l.c)(12),
            { embedded: x } = e,
            v = void 0 !== x && x ? "h2" : r.L3
          return (
            b[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)(i.A, { id: "beacons.connectApp.loading.title", defaultMessage: "Connect app" })),
                (b[0] = t))
              : (t = b[0]),
            b[1] !== v
              ? ((n = (0, a.jsx)(v, { className: "sr-only", children: t })), (b[1] = v), (b[2] = n))
              : (n = b[2]),
            b[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, a.jsx)("div", {
                  className: "sr-only",
                  role: "status",
                  children: (0, a.jsx)(i.A, {
                    id: "beacons.connectApp.loading.description",
                    defaultMessage: "Loading connection details\u2026",
                  }),
                })),
                (b[3] = d))
              : (d = b[3]),
            b[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((u = (0, a.jsx)("div", {
                  className: "size-14 overflow-hidden rounded-xl",
                  children: (0, a.jsx)(s.X, { size: "fill" }),
                })),
                (b[4] = u))
              : (u = b[4]),
            b[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((p = (0, a.jsxs)("span", {
                  className: "flex items-center gap-1",
                  children: [
                    (0, a.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                    (0, a.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                    (0, a.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                  ],
                })),
                (b[5] = p))
              : (p = b[5]),
            b[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = (0, a.jsxs)("div", {
                  className: "flex items-center gap-3",
                  children: [
                    u,
                    p,
                    (0, a.jsx)("div", {
                      className: "size-14 overflow-hidden rounded-xl",
                      children: (0, a.jsx)(s.X, { size: "fill" }),
                    }),
                  ],
                })),
                (b[6] = f))
              : (f = b[6]),
            b[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = (0, a.jsxs)("div", {
                  className: "flex shrink-0 flex-col items-center gap-4",
                  children: [
                    f,
                    (0, a.jsxs)("div", {
                      className: "flex w-full flex-col items-center gap-2",
                      children: [
                        (0, a.jsx)("div", { className: "h-6 w-1/2", children: (0, a.jsx)(s.X, { size: "fill" }) }),
                        (0, a.jsx)(s.X, { className: "w-1/3", size: "sm" }),
                      ],
                    }),
                  ],
                })),
                (b[7] = m))
              : (m = b[7]),
            b[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = (0, a.jsx)("div", {
                  className: "min-h-0 overflow-hidden rounded-2xl border border-default px-4 py-2",
                  children: [0, 1, 2].map(c),
                })),
                (b[8] = g))
              : (g = b[8]),
            b[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, a.jsxs)("div", {
                  className: "flex min-h-0 flex-1 flex-col gap-6",
                  "aria-hidden": !0,
                  children: [
                    m,
                    g,
                    (0, a.jsx)("div", {
                      className: "mt-auto h-9 shrink-0 overflow-hidden rounded-full",
                      children: (0, a.jsx)(s.X, { size: "fill" }),
                    }),
                  ],
                })),
                (b[9] = h))
              : (h = b[9]),
            b[10] !== n
              ? ((y = (0, a.jsxs)(o.R4, {
                  className: "gap-6 overflow-hidden px-6 pt-8 pb-6 select-none",
                  size: "full",
                  children: [n, d, h],
                })),
                (b[10] = n),
                (b[11] = y))
              : (y = b[11]),
            y
          )
        },
      },
    )
  },
  IBgA(e, t, n) {
    var a = n("niyd"),
      l = n("V6y6"),
      i = n("wBBm"),
      r = n("fo2r"),
      o = n("H5Qk"),
      s = n("VsZQ"),
      c = n("VVkm"),
      d = n("Dgwo"),
      u = n("HUHI"),
      p = n("OiCI"),
      f = n("SGsN"),
      m = n("B81s"),
      g = n("sLlu"),
      h = n("OWtl"),
      y = n("kfGJ"),
      b = n("WFY2")
    let x = (0, o.YK)({
      enableSuccess: { id: "apps.enable.success", defaultMessage: "{appName} app enabled" },
      disableSuccess: { id: "apps.disable.success", defaultMessage: "{appName} app disabled" },
      updateError: { id: "apps.update.error", defaultMessage: "Failed to update app" },
    })
    n.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            n,
            o,
            v,
            w,
            _,
            A,
            I,
            j = (0, a.c)(35),
            k = e?.hostId ?? y.fI,
            S = (0, r.gh)(h.u)
          ;(0, r.Ul)(p.vh)
          let C = (0, l.jE)(),
            N = (0, g.B)(),
            E = (0, s.A)(),
            O
          j[0] !== k || j[1] !== O ? ((t = (0, u.iC)(k, O)), (j[0] = k), (j[1] = O), (j[2] = t)) : (t = j[2])
          let T = t
          j[3] !== T || j[4] !== k || j[5] !== N
            ? ((n = async () => {
                ;(await N([...m.tP, k]),
                  await Promise.all([N((0, c.T9)(k)), N(T), N([...m.Sn, k]), N(m.Kj), N(["user-saved-config"])]))
              }),
              (j[3] = T),
              (j[4] = k),
              (j[5] = N),
              (j[6] = n))
            : (n = j[6])
          let M = n
          ;(j[7] !== k || j[8] !== C || j[9] !== S
            ? ((o = async (e) => {
                let { appId: t, enabled: n } = e,
                  a = await (0, m.dG)(S, C, k)
                if (
                  "okOverridden" ===
                  (
                    await (0, d.V)(S, k).sendRequest("config/batchWrite", {
                      edits: (function ({ appId: e, enabled: t }) {
                        return [{ keyPath: `apps.${e}.enabled`, value: t, mergeStrategy: "upsert" }]
                      })({ appId: t, enabled: n }),
                      filePath: a?.filePath ?? null,
                      expectedVersion: a?.expectedVersion ?? null,
                      reloadUserConfig: !0,
                    })
                  ).status
                )
                  throw Error("App setting is overridden by project configuration")
              }),
              (j[7] = k),
              (j[8] = C),
              (j[9] = S),
              (j[10] = o))
            : (o = j[10]),
            j[11] !== T || j[12] !== C
              ? ((v = async (e) => {
                  let { appId: t, enabled: n } = e
                  await C.cancelQueries({ queryKey: T })
                  let a = C.getQueryData(T)
                  return (
                    a &&
                      C.setQueryData(
                        T,
                        a.map((e) => (e.id !== t || e.isEnabled === n ? e : { ...e, isEnabled: n })),
                      ),
                    { previousApps: a }
                  )
                }),
                (j[11] = T),
                (j[12] = C),
                (j[13] = v))
              : (v = j[13]),
            j[14] !== T || j[15] !== E || j[16] !== N || j[17] !== C || j[18] !== S
              ? ((w = async (e, t, n) => {
                  let { appId: a, appName: l, enabled: i } = t
                  if (i && n?.previousApps?.find((e) => e.id === a)?.isEnabled === !1) {
                    await N(T)
                    let e = C.getQueryData(T)?.find((e) => e.id === a)
                    if (e?.isEnabled === !1) throw Error("App remains disabled after updating its configuration")
                  }
                  let r = l ?? C.getQueryData(T)?.find((e) => e.id === a)?.name ?? a
                  S.get(f.Id).success(E.formatMessage(i ? x.enableSuccess : x.disableSuccess, { appName: r }))
                }),
                (j[14] = T),
                (j[15] = E),
                (j[16] = N),
                (j[17] = C),
                (j[18] = S),
                (j[19] = w))
              : (w = j[19]),
            j[20] !== T || j[21] !== E || j[22] !== C || j[23] !== S
              ? ((_ = (e, t, n) => {
                  ;(b.v.error("Failed to update app enablement", { safe: {}, sensitive: { error: e } }),
                    S.get(f.Id).danger(E.formatMessage(x.updateError), {
                      errorAnalytics: { toastId: "appsAvailability.onError.updateError" },
                    }),
                    n?.previousApps && C.setQueryData(T, n.previousApps))
                }),
                (j[20] = T),
                (j[21] = E),
                (j[22] = C),
                (j[23] = S),
                (j[24] = _))
              : (_ = j[24]),
            j[25] !== M || j[26] !== o || j[27] !== v || j[28] !== w || j[29] !== _
              ? ((A = { mutationFn: o, onMutate: v, onSuccess: w, onError: _, onSettled: M }),
                (j[25] = M),
                (j[26] = o),
                (j[27] = v),
                (j[28] = w),
                (j[29] = _),
                (j[30] = A))
              : (A = j[30]))
          let U = (0, i.n)(A),
            P = U.isPending ? (U.variables?.appId ?? null) : null
          return (
            j[31] !== U.isPending || j[32] !== U.mutateAsync || j[33] !== P
              ? ((I = { setAppEnabled: U.mutateAsync, isUpdating: U.isPending, updatingAppId: P }),
                (j[31] = U.isPending),
                (j[32] = U.mutateAsync),
                (j[33] = P),
                (j[34] = I))
              : (I = j[34]),
            I
          )
        },
      },
    )
  },
  QSD9(e, t, n) {
    var a = n("SBbD"),
      l = n("CMv2")
    n.d(
      t,
      {},
      {
        B: function (e) {
          return (0, a.S)({
            ...e,
            getAvailableCompanions: (t) => (0, l.Nf)({ ...t, connectors: e.connectors }),
            getCompanionConnectorIds: (t) => (0, l.sR)(t, e.connectors),
          })
        },
      },
    )
  },
  bjbP(e, t, n) {
    var a = n("ASxG")
    let l = a
        .YjP()
        .trim()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),
      i = a.Ikc({ tenantId: l, connectionName: a.YjP().min(1) })
    n.d(
      t,
      {},
      {
        $3: l,
        Ci: function (e) {
          return (
            "OAI" === e.developer_type &&
            ["onenote", "outlook", "power_bi", "sharepoint", "teams"].includes(e.service) &&
            e.supported_auth.some((e) => "OAUTH" === e.type)
          )
        },
        qB: i,
      },
    )
  },
  PraM(e, t, n) {
    var a = n("SBbD"),
      l = n("pxeg")
    n.d(
      t,
      {},
      {
        I: function (e) {
          return (0, a.S)({ ...e, getAvailableCompanions: l.qX, getCompanionConnectorIds: l.HD })
        },
      },
    )
  },
  pxeg(e, t, n) {
    var a = n("BTha"),
      l = n("K0Re")
    let i = "connector_1e4f6a44acf14e3ca1d96672f8c945bc",
      r = [
        { connectorId: "connector_4aaab2856305417b993eca9a216aaf6e", kind: "outlook-email" },
        { connectorId: "connector_e6a7394682e24467ac68c60696f275a4", kind: "outlook-calendar" },
        { connectorId: i, kind: "sharepoint" },
        { connectorId: "connector_246af0940da3457da0e751171dc1ce60", kind: "teams" },
      ],
      o = new Map(r.map((e) => [e.connectorId, e]))
    n.d(
      t,
      {},
      {
        HD: function (e) {
          return (0, l.X)(r, e)
        },
        Vk: function ({ connectorId: e, disableExposureLog: t = !1, statsigClient: n, planType: l }) {
          return !!o.has(e) && (0, a.R)(n, "enable-bundled-apps-msft", l, { disableExposureLog: t })
        },
        XI: function (e) {
          return o.get(e)
        },
        oI: i,
        qX: function ({ availableAppIds: e, companionConnectorIds: t, companionConnectors: n, companionLinks: a }) {
          return (0, l.k)({
            availableAppIds: e,
            companionConnectorIds: t,
            companionConnectors: n,
            companionLinks: a,
            connectorById: o,
          })
        },
        zd: r,
      },
    )
  },
  SBbD(e, t, n) {
    var a = n("meUz"),
      l = n("Biv6"),
      i = n("oo2L"),
      r = n("S7fj"),
      o = n("BQbE"),
      s = n("pDRe"),
      c = n("uc7r"),
      d = n("OiCI"),
      u = n("SPnB"),
      p = n("rvFo")
    n.d(
      t,
      {},
      {
        S: async function ({
          scope: e,
          appId: t,
          browserAccountId: n,
          freshLinkChecks: f = !1,
          getAvailableCompanions: m,
          getCompanionConnectorIds: g,
          hostId: h,
          primaryLink: y,
          productSku: b,
          queryClient: x,
        }) {
          if (null != y) return []
          let v = (0, c.dZ)({
            accountId: n ?? (0, d.RS)(e) ?? e.get(u.chatGptAuthenticatedAccountId$),
            userId: e.get(u.chatGptAuthenticatedUserId$),
            productSku: b,
          })
          if (!v.enabled) return []
          let w = g(t),
            [_, A, I, j] = await Promise.all([
              x.fetchQuery({ ...v, staleTime: f ? 0 : p.D.FIVE_MINUTES }).catch(() => void 0),
              (0, r.N)(h)
                ? x
                    .fetchQuery(
                      (0, s.ps)({
                        userId: e.get(u.chatGptAuthenticatedUserId$),
                        accountId: n ?? (0, d.RS)(e) ?? null,
                        productSku: b,
                        appIds: w,
                        enabled: !0,
                      }),
                    )
                    .then(r.k)
                    .catch(() => new Set())
                : x
                    .fetchQuery(
                      (0, o.getAppsReadQueryOptions)({
                        scope: e,
                        appIds: w,
                        browserAccountId: n,
                        hostId: h,
                        queryClient: x,
                        supportsAppRead: (0, a.JFB)(e.get(l.B0, h), "appRead"),
                      }),
                    )
                    .then((e) => new Set(e.map(({ id: e }) => e)))
                    .catch(() => new Set()),
              x.fetchQuery((0, i.rJ)(t, { productSku: b })).catch(() => null),
              Promise.all(w.map((e) => x.fetchQuery((0, i.rJ)(e)).catch(() => null))),
            ])
          return null == _ || _.some((e) => e.connector_id === t) || null == I
            ? []
            : m({
                availableAppIds: A,
                companionConnectorIds: w,
                companionConnectors: j,
                companionLinks: w.map((e) => _.find((t) => t.connector_id === e) ?? null),
              })
        },
      },
    )
  },
  rAOw(e, t, n) {
    var a = n("alUj"),
      l = n("niyd")
    n.d(
      t,
      {},
      {
        a: function () {
          let e,
            t = (0, l.c)(2)
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("img", {
                          alt: "",
                          "aria-hidden": !0,
                          className: "pointer-events-none absolute inset-x-0 top-0 h-auto w-full dark:hidden",
                          src: "https://persistent.oaistatic.com/codex-app-prod/oauth-bundle-desktop-light.webp",
                        }),
                        (0, a.jsx)("img", {
                          alt: "",
                          "aria-hidden": !0,
                          className: "pointer-events-none absolute inset-x-0 top-0 hidden h-auto w-full dark:block",
                          src: "https://persistent.oaistatic.com/codex-app-prod/oauth-bundle-desktop-dark.webp",
                        }),
                      ],
                    }),
                    null,
                  ],
                })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        },
      },
    )
  },
  yxN2(e, t, n) {
    var a = n("niyd"),
      l = n("V6y6"),
      i = n("fo2r"),
      r = n("AApV"),
      o = n("VsZQ"),
      s = n("To5n"),
      c = n("oo2L"),
      d = n("o6hs"),
      u = n("JAom"),
      p = n("LQko"),
      f = n("Rvvc"),
      m = n("CMv2"),
      g = n("QSD9"),
      h = n("bjbP"),
      y = n("pxeg"),
      b = n("PraM"),
      x = n("O0M0")
    n("OiCI")
    var v = n("OAko"),
      w = n("Ot7V"),
      _ = n("SGsN"),
      A = n("Rbbe"),
      I = n("OWtl"),
      j = n("kfGJ"),
      k = n("hZax"),
      S = n("v2mk")
    function C(e) {
      ;(0, w.E0)({ disposition: void 0, href: e, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
    }
    function N() {
      return null
    }
    function E(e) {
      return (0, w.E0)({
        disposition: void 0,
        href: e,
        initiator: "open_in_browser_bridge",
        openTarget: "external-browser",
      })
    }
    function O(e) {
      let t = e?.trim()
      t && (0, w.E0)({ href: t, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
    }
    function T(e) {
      return e?.pluginInstallOAuthState ?? (e?.resumeTarget.kind === "plugin-install" ? e.oauthState : void 0)
    }
    function M(e) {
      return "apps-tab" === e.kind && null != e.reauthLinkId
    }
    function U(e) {
      return (
        ("apps-tab" === e.kind && null == e.reauthLinkId) ||
        ("plugin-install" === e.kind &&
          null == e.origin &&
          null == e.pendingElicitationReply &&
          e.installOptions?.pendingElicitationReply == null)
      )
    }
    n.d(
      t,
      {},
      {
        t: function (e) {
          let t,
            n,
            w,
            P,
            D,
            R,
            q,
            F,
            $,
            z,
            L,
            B,
            V,
            Q,
            W = (0, a.c)(80)
          W[0] !== e ? ((t = void 0 === e ? {} : e), (W[0] = e), (W[1] = t)) : (t = W[1])
          let {
              hostId: G,
              marketplaceAnalytics: H,
              oauthReferrer: Y,
              successToastName: Z,
              onConnectStarted: K,
              onConnectFailed: X,
              onExternalConnectStarted: J,
            } = t,
            ee = (0, r.useContext)(s.di),
            et = (0, i.gh)(I.u),
            en = (0, o.A)(),
            ea = (0, l.jE)(),
            el = G ?? j.fI,
            ei = (0, k.Zj)("2761268526"),
            er = (0, k.AS)(),
            { accountId: eo, userId: es } = (0, r.useContext)(x.c) ?? {}
          W[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = { preview: !1 }), (W[2] = n)) : (n = W[2])
          let { data: ec } = (0, v.YL)(void 0, n),
            {
              clearPendingAppConnect: ed,
              getPendingAppConnectForApp: eu,
              isAppConnectPending: ep,
              markAppConnectOAuthPending: ef,
            } = (0, u.ZN)(),
            [em, eg] = (0, r.useState)(null),
            [eh, ey] = (0, r.useState)(),
            [eb, ex] = (0, r.useState)(),
            [ev, ew] = (0, r.useState)(null),
            e_ = (0, r.useRef)(null)
          W[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((w = () => () => e_.current?.abort()), (W[3] = w))
            : (w = W[3])
          let eA = ee?.location.pathname
          ;(W[4] !== eo || W[5] !== es || W[6] !== eA
            ? ((P = [eo, es, eA]), (W[4] = eo), (W[5] = es), (W[6] = eA), (W[7] = P))
            : (P = W[7]),
            (0, r.useEffect)(w, P),
            W[8] !== eu || W[9] !== el
              ? ((D = (e, t) => eu(e, el, null == t || ("apps-tab" === t.kind && null == t.reauthLinkId) ? U : t)),
                (W[8] = eu),
                (W[9] = el),
                (W[10] = D))
              : (D = W[10]))
          let eI = D
          if (
            W[11] !== eo ||
            W[12] !== ed ||
            W[13] !== em?.id ||
            W[14] !== eb ||
            W[15] !== ec?.plan_type ||
            W[16] !== eu ||
            W[17] !== eI ||
            W[18] !== el ||
            W[19] !== en ||
            W[20] !== ep ||
            W[21] !== ei ||
            W[22] !== ee?.location ||
            W[23] !== ef ||
            W[24] !== H ||
            W[25] !== Y ||
            W[26] !== X ||
            W[27] !== K ||
            W[28] !== J ||
            W[29] !== ev ||
            W[30] !== ea ||
            W[31] !== et ||
            W[32] !== er ||
            W[33] !== Z
          ) {
            let e, t, n, a, l
            ;(($ = async (e, t) => {
              let {
                  appConnectOptions: n,
                  marketplaceAnalytics: a,
                  addAccountAttempt: l,
                  forceInApp: i,
                  isAddingAccount: r,
                  hasExistingAccount: o,
                  reauthLinkId: s,
                  googleOAuthBundlePrepared: u,
                  microsoftOAuthBundlePrepared: x,
                  mustShowInstallationInterstitial: v,
                } = void 0 === t ? {} : t,
                w = void 0 !== i && i,
                A = void 0 !== r && r,
                I = void 0 !== o && o
              if (null != ev) return
              let j = null == s && (!e.isAccessible || A) ? eI(e.id) : null,
                k = (0, d.Ye)(
                  e.id,
                  n ??
                    (null == s
                      ? j?.appConnectOptions
                      : eI(e.id, { kind: "apps-tab", reauthLinkId: s })?.appConnectOptions),
                ),
                M =
                  null == Y && null == Z
                    ? k
                    : {
                        connectorId: e.id,
                        ...k,
                        oauthReferrer: k?.oauthReferrer ?? Y,
                        successToastName: Z ?? k?.successToastName,
                      }
              if (null != s && null != l)
                return (async (e, t, n, a) => {
                  if (null != e_.current) return
                  if (null == eo) throw Error("Missing connection identity")
                  let l = new AbortController()
                  return (
                    (e_.current = l),
                    ew(e.id),
                    (0, c.NY)({
                      scope: et,
                      allowBrowserFallback: !1,
                      app: e,
                      appConnectOptions: a,
                      authReason: "reauthentication_required",
                      expectedIdentity: { accountId: eo, userId: n.userId },
                      signal: l.signal,
                      fallbackUrl: e.installUrl ?? "",
                      linkId: t,
                      onOAuthStarted: (l, i) => {
                        q({
                          app: e,
                          appConnectOptions: a,
                          oauthFlowCorrelationId: i?.oauthFlowCorrelationId,
                          redirectUrl: l,
                          resumeTarget: { kind: "apps-tab", reauthLinkId: t, addAccountAttempt: n },
                        })
                      },
                      openInBrowser: E,
                      queryClient: ea,
                    })
                      .then((e) => {
                        if ((l.signal.throwIfAborted(), "oauth-started" !== e.kind))
                          throw "failed" === e.kind && null != e.error
                            ? e.error
                            : Error("Could not reconnect the existing account")
                      })
                      .finally(() => {
                        ;((e_.current = null), ew(null))
                      })
                  )
                })(e, s, l, M)
              let U = j?.marketplaceAnalytics ?? a ?? ("function" == typeof H ? H() : H),
                P = K?.(e, U) ?? U
              if (!ei && !w && null == j) {
                ;(O((0, c.Cj)(e, M, P?.installAttemptId)), J?.(e))
                return
              }
              ;(0, p.bO)(ea, e.id, M)
              let D = (0, m.W9)({ planType: ec?.plan_type, connectorId: e.id, statsigClient: er }),
                R = null != (0, m.w8)(e.id, D),
                F = (0, y.Vk)({ planType: ec?.plan_type, connectorId: e.id, statsigClient: er }),
                $ = R || F
              if (!w && !(void 0 !== u && u) && !(void 0 !== x && x) && null == j && !0 !== e.isAccessible && $) {
                ew(e.id)
                let t = { scope: et, appId: e.id, browserAccountId: void 0, hostId: el, queryClient: ea }
                await (R ? (0, g.B)({ ...t, connectors: D }) : (0, b.I)(t))
                  .catch((t) => {
                    throw (X?.(e, P, "request_failed"), t)
                  })
                  .finally(() => {
                    ew(null)
                  })
              }
              if (null != j || (!1 === v && (A || (!w && !e.isAccessible && !$)))) {
                ew(e.id)
                let t = await ea
                  .fetchQuery((0, c.rJ)(e.id, { productSku: M?.productSku }))
                  .catch(N)
                  .then(async (t) =>
                    null != t &&
                    "DISABLED_BY_ADMIN" !== t.status &&
                    !(A && I && (0, h.Ci)(t)) &&
                    null == (0, d.GE)(e.id, M) &&
                    (A || !(0, c.B7)(t, M?.authTypeOverride)) &&
                    (0, c.Yo)(t, M?.authTypeOverride) &&
                    "OAUTH" === (0, c.NT)(t, M?.authTypeOverride)
                      ? (0, c.CI)({
                          scope: et,
                          allowBrowserFallback: !1,
                          app: e,
                          appConnectOptions: M,
                          connector: t,
                          installAttemptId: P?.installAttemptId,
                          requestedCompanionConnectorIds: j?.requestedCompanionConnectorIds,
                          onOAuthStarted: (n, a) => {
                            q({
                              app: e,
                              oauthFlowCorrelationId: a?.oauthFlowCorrelationId,
                              marketplaceAnalytics: P,
                              pastedLinkProductExperience: j?.pastedLinkProductExperience,
                              pluginInstallOAuthState: T(j),
                              previousOAuthState: j?.oauthState,
                              requestedCompanionConnectorIds: j?.requestedCompanionConnectorIds,
                              resumeTarget: j?.resumeTarget ?? { kind: "apps-tab", addAccountAttempt: l },
                              isGithubConnector: e.id === f.qD || t.template_id === f.Bk || "github" === t.service,
                              redirectUrl: n,
                              returnTo: M?.redirectAfter ?? j?.returnTo,
                              appConnectOptions: M,
                            })
                          },
                          openInBrowser: C,
                          queryClient: ea,
                        })
                      : null == t
                        ? null
                        : { kind: "requires-connection-form" },
                  )
                  .finally(() => {
                    ew(null)
                  })
                if (t?.kind === "oauth-started") return void et.get(_.Id).info((0, c.oH)({ intl: en }))
                if (
                  ((null == t || "failed" === t.kind) && X?.(e, P, null == t ? "request_failed" : "connect_failed"),
                  null != j && !(0, S.E)(t?.kind, "requires-connection-form", "requires-mfa"))
                )
                  return void et
                    .get(_.Id)
                    .danger((0, c.S4)(en), { errorAnalytics: { toastId: "useAppConnectFlow.handleConnectApp" } })
              }
              ;(ex(P), ey(M), eg(e))
            }),
              W[41] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = () => {
                    ;(eg(null), ey(void 0), ex(void 0))
                  }),
                  (W[41] = e))
                : (e = W[41]),
              (R = e),
              W[42] !== em?.id || W[43] !== eI || W[44] !== el || W[45] !== ep || W[46] !== ev
                ? ((t = (e, t) => ev === e || em?.id === e || ep(e, t ?? U, el) || null != eI(e, t)),
                  (W[42] = em?.id),
                  (W[43] = eI),
                  (W[44] = el),
                  (W[45] = ep),
                  (W[46] = ev),
                  (W[47] = t))
                : (t = W[47]),
              (L = t),
              W[48] !== ed || W[49] !== eI || W[50] !== el || W[51] !== en || W[52] !== et
                ? ((n = (e, t) => {
                    let n = eI(e, t)
                    if (null == n) return
                    let a = T(n)
                    ;(null != a &&
                      ((0, A.$4)(et, a)
                        ? et
                            .get(_.Id)
                            .danger((0, c.ue)(en), {
                              errorAnalytics: { toastId: "useAppConnectFlow.handleAppConnected" },
                            })
                        : (0, A.PA)(et, a)),
                      ed({ oauthState: n.oauthState, hostId: el }))
                  }),
                  (W[48] = ed),
                  (W[49] = eI),
                  (W[50] = el),
                  (W[51] = en),
                  (W[52] = et),
                  (W[53] = n))
                : (n = W[53]),
              (F = n),
              W[54] !== ed || W[55] !== eI || W[56] !== el || W[57] !== en || W[58] !== J || W[59] !== et
                ? ((a = (e, t) => {
                    let n = eI(e.id, t)
                    if (null != n) {
                      let e = T(n)
                      ;(null != e &&
                        (0, A.$4)(et, e) &&
                        et
                          .get(_.Id)
                          .danger((0, c.ue)(en), {
                            errorAnalytics: { toastId: "useAppConnectFlow.handleExternalConnectStarted" },
                          }),
                        ed({ oauthState: n.oauthState, hostId: el }))
                    }
                    J?.(e)
                  }),
                  (W[54] = ed),
                  (W[55] = eI),
                  (W[56] = el),
                  (W[57] = en),
                  (W[58] = J),
                  (W[59] = et),
                  (W[60] = a))
                : (a = W[60]),
              (z = a),
              W[61] !== eu || W[62] !== el || W[63] !== ep
                ? ((l = (e) => ep(e, M, el) || null != eu(e, el, M)),
                  (W[61] = eu),
                  (W[62] = el),
                  (W[63] = ep),
                  (W[64] = l))
                : (l = W[64]),
              (B = l),
              (q = (e) => {
                let {
                    app: t,
                    appConnectOptions: n,
                    isGithubConnector: a,
                    marketplaceAnalytics: l,
                    pastedLinkProductExperience: i,
                    pluginInstallOAuthState: r,
                    previousOAuthState: o,
                    oauthFlowCorrelationId: s,
                    oauthReferrer: c,
                    requestedCompanionConnectorIds: d,
                    redirectUrl: u,
                    returnTo: p,
                    resumeTarget: f,
                  } = e,
                  m = l ?? eb ?? ("function" == typeof H ? H() : H),
                  g = null == o && (null == f || "apps-tab" === f.kind) ? eI(t.id, f) : null,
                  h = o ?? g?.oauthState,
                  y = g?.resumeTarget ?? f,
                  b = ef({
                    app: t,
                    oauthFlowCorrelationId: s,
                    oauthReferrer: c,
                    appConnectOptions: n ?? g?.appConnectOptions,
                    hostId: el,
                    isGithubConnector: a,
                    marketplaceAnalytics: g?.marketplaceAnalytics ?? m,
                    pastedLinkProductExperience: i ?? g?.pastedLinkProductExperience,
                    pluginInstallOAuthState: r ?? T(g),
                    requestedCompanionConnectorIds: d ?? g?.requestedCompanionConnectorIds,
                    redirectUrl: u,
                    returnTo:
                      (y?.kind === "apps-tab" && null != y.reauthLinkId && null != y.addAccountAttempt ? void 0 : p) ??
                      g?.returnTo ??
                      (function (e) {
                        let { pathname: t, search: n, hash: a } = e ?? window.location
                        return `${t}${n}${a}`
                      })(ee?.location),
                    resumeTarget: y,
                  })
                return (null != b && null != h && h !== b && ed({ oauthState: h, hostId: el }), b)
              }),
              (W[11] = eo),
              (W[12] = ed),
              (W[13] = em?.id),
              (W[14] = eb),
              (W[15] = ec?.plan_type),
              (W[16] = eu),
              (W[17] = eI),
              (W[18] = el),
              (W[19] = en),
              (W[20] = ep),
              (W[21] = ei),
              (W[22] = ee?.location),
              (W[23] = ef),
              (W[24] = H),
              (W[25] = Y),
              (W[26] = X),
              (W[27] = K),
              (W[28] = J),
              (W[29] = ev),
              (W[30] = ea),
              (W[31] = et),
              (W[32] = er),
              (W[33] = Z),
              (W[34] = R),
              (W[35] = q),
              (W[36] = F),
              (W[37] = $),
              (W[38] = z),
              (W[39] = L),
              (W[40] = B))
          } else ((R = W[34]), (q = W[35]), (F = W[36]), ($ = W[37]), (z = W[38]), (L = W[39]), (B = W[40]))
          return (
            W[65] !== ed || W[66] !== el
              ? ((V = (e) => {
                  ed({ ...e, hostId: el })
                }),
                (W[65] = ed),
                (W[66] = el),
                (W[67] = V))
              : (V = W[67]),
            W[68] !== R ||
            W[69] !== em ||
            W[70] !== eb ||
            W[71] !== eh ||
            W[72] !== q ||
            W[73] !== F ||
            W[74] !== $ ||
            W[75] !== z ||
            W[76] !== L ||
            W[77] !== B ||
            W[78] !== V
              ? ((Q = {
                  connectingApp: em,
                  connectingOptions: eh,
                  connectingMarketplaceAnalytics: eb,
                  clearConnectingApp: R,
                  clearPendingAppConnect: V,
                  handleAppConnected: F,
                  handleAppConnectOAuthStarted: q,
                  handleConnectApp: $,
                  handleExternalConnectStarted: z,
                  handleOpenAppUrl: O,
                  isAppConnectPending: L,
                  isAppReauthPending: B,
                }),
                (W[68] = R),
                (W[69] = em),
                (W[70] = eb),
                (W[71] = eh),
                (W[72] = q),
                (W[73] = F),
                (W[74] = $),
                (W[75] = z),
                (W[76] = L),
                (W[77] = B),
                (W[78] = V),
                (W[79] = Q))
              : (Q = W[79]),
            Q
          )
        },
      },
    )
  },
  yZT5(e, t, n) {
    n.d(
      t,
      {},
      {
        Y: function (e) {
          let t = ["gpt-6-astra-wm", e.defaultModelSlug, ...e.options.map((e) => e.slug)].find(
            (t) =>
              e.options.some((e) => e.slug === t && !1 !== e.isAvailable) &&
              !e.categories?.some(
                (e) => e.is_soft_deprecated && (e.default_model === t || e.supported_models.includes(t)),
              ),
          )
          if (null == t) throw Error("No available Work model for the writing style demo")
          let n = e.modelConfigBySlug?.[t]?.thinkingEfforts?.some((e) => "standard" === e.thinking_effort)
          return { slug: t, thinkingEffort: n ? "standard" : (e.defaultThinkingEffortByModelSlug?.[t] ?? null) }
        },
        o: function (e) {
          return e.formatMessage({
            id: "tpp.write_like_me.sample_prompt.grounded_demo",
            defaultMessage:
              "Look through my chats, Library files, and any connected apps for a new and real writing task you could help with. Briefly explain what you found, why you chose it, and which examples of my own writing you\u2019ll use. Then produce a useful draft closely matching my style. Point out two specific choices you made to match my style. If you can\u2019t find a clear task or enough examples, ask me for a draft, template, or writing sample instead of inventing one. Show the draft here; do not send, post, or modify anything.",
          })
        },
      },
    )
  },
  NcBa(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("on57"),
      r = n("AApV")
    let o = { small: "-ms-1 size-5", medium: "-ms-1.5 size-6" }
    n.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            n,
            s,
            c,
            d,
            u,
            p,
            f = (0, l.c)(19),
            { ariaLabel: m, children: g, size: h, surface: y } = e,
            b = void 0 === h ? "small" : h,
            x = void 0 === y ? "default" : y
          if (f[0] !== m || f[1] !== g || f[2] !== b || f[3] !== x) {
            u = Symbol.for("react.early_return_sentinel")
            e: {
              let e,
                l = r.Children.toArray(g)
              if (0 === l.length) {
                u = null
                break e
              }
              ;((t = null == m || void 0),
                (n = m),
                (s = "flex shrink-0 items-center"),
                (c = null == m ? void 0 : "img"),
                f[10] !== b || f[11] !== x
                  ? ((e = (e) =>
                      (0, a.jsx)("span", {
                        className: (0, i.A)(
                          "flex items-center justify-center overflow-hidden rounded-md first:ms-0",
                          "transparent" !== x && "ring-1 ring-inset",
                          "white" === x
                            ? "bg-brand-logo-background text-brand-logo-foreground ring-brand-logo-foreground/10"
                            : "text-default",
                          { "bg-surface ring-border": "default" === x, "bg-transparent": "transparent" === x },
                          o[b],
                        ),
                        children: e,
                      })),
                    (f[10] = b),
                    (f[11] = x),
                    (f[12] = e))
                  : (e = f[12]),
                (d = r.Children.map(l, e)))
            }
            ;((f[0] = m),
              (f[1] = g),
              (f[2] = b),
              (f[3] = x),
              (f[4] = t),
              (f[5] = n),
              (f[6] = s),
              (f[7] = c),
              (f[8] = d),
              (f[9] = u))
          } else ((t = f[4]), (n = f[5]), (s = f[6]), (c = f[7]), (d = f[8]), (u = f[9]))
          return u !== Symbol.for("react.early_return_sentinel")
            ? u
            : (f[13] !== t || f[14] !== n || f[15] !== s || f[16] !== c || f[17] !== d
                ? ((p = (0, a.jsx)("span", { "aria-hidden": t, "aria-label": n, className: s, role: c, children: d })),
                  (f[13] = t),
                  (f[14] = n),
                  (f[15] = s),
                  (f[16] = c),
                  (f[17] = d),
                  (f[18] = p))
                : (p = f[18]),
              p)
        },
      },
    )
  },
  Bvfk(e, t, n) {
    n.d(t, { AccountWritingStyleDialog: () => eI })
    var a = n("alUj"),
      l = n("niyd"),
      i = n("fo2r"),
      r = n("meUz"),
      o = n("AApV"),
      s = n("VsZQ"),
      c = n("PFjh"),
      d = n("E8Sp"),
      u = n("pDRe"),
      p = n("OiCI"),
      f = n("SPnB"),
      m = n("OFP1"),
      g = n("h6fL"),
      h = n("pio6"),
      y = n("OOaz"),
      b = n("isVw"),
      x = n("jAnS"),
      v = n("yZT5"),
      w = n("j9xU"),
      _ = n("T8X0"),
      A = n("X6Vn"),
      I = n("SGsN"),
      j = n("Q8aV"),
      k = n("gBBC"),
      S = n("OWtl")
    n("G5p6")
    var C = n("Qj3r"),
      N = n("zoXj"),
      E = n("Uokk"),
      O = n("Sx5O"),
      T = n("IBgA"),
      M = n("hOO0"),
      U = n("HUHI"),
      P = n("uc7r"),
      D = n("yxN2"),
      R = n("WzdM"),
      q = n("ugfi"),
      F = n("EEop"),
      $ = n("bJEQ"),
      z = n("Epxj"),
      L = n("ueue"),
      B = n("ecE5"),
      V = n("v2mk"),
      Q = n("rvFo"),
      W = n("kK7d"),
      G = n("eShZ"),
      H = n("z7pR"),
      Y = n("hUKi"),
      Z = n("rAOw"),
      K = n("FvYa"),
      X = n("NcBa"),
      J = n("ygO2"),
      ee = n("fUne"),
      et = n("mUDD"),
      en = n("bVeK"),
      ea = n("RNul"),
      el = n("AWNZ"),
      ei = n("bZug")
    function er(e) {
      let t,
        n,
        i = (0, l.c)(11),
        { apps: r, isContinuing: o, pendingAppId: s, onConnect: c } = e
      if (i[0] !== r || i[1] !== o || i[2] !== c || i[3] !== s) {
        let e
        ;(i[5] !== o || i[6] !== c || i[7] !== s
          ? ((e = (e) => (0, a.jsx)(es, { app: e, disabled: o || null != s, pending: s === e.id, onConnect: c }, e.id)),
            (i[5] = o),
            (i[6] = c),
            (i[7] = s),
            (i[8] = e))
          : (e = i[8]),
          (t = [...r].sort(eo).map(e)),
          (i[0] = r),
          (i[1] = o),
          (i[2] = c),
          (i[3] = s),
          (i[4] = t))
      } else t = i[4]
      return (
        i[9] !== t ? ((n = (0, a.jsx)("div", { className: ei.r, children: t })), (i[9] = t), (i[10] = n)) : (n = i[10]),
        n
      )
    }
    function eo(e, t) {
      return Number("connected" === e.connection) - Number("connected" === t.connection)
    }
    function es(e) {
      let t,
        n,
        i,
        r,
        o,
        c,
        d = (0, l.c)(28),
        { app: u, disabled: p, pending: f, onConnect: m } = e,
        g = (0, s.A)()
      d[0] !== u.connection || d[1] !== u.name || d[2] !== g
        ? ((t = g.formatMessage(
            {
              id: "writingStyle.apps.sourceActionLabel",
              defaultMessage:
                "{action, select, reauth {Reconnect} disabled {Enable} refresh {Refresh} other {Connect}} {appName}",
            },
            { action: u.connection, appName: u.name },
          )),
          (d[0] = u.connection),
          (d[1] = u.name),
          (d[2] = g),
          (d[3] = t))
        : (t = d[3])
      let h = t,
        y = "disconnected" === u.connection || "connect" === u.connection
      if (y) {
        let e
        ;(d[4] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(en.ONy, {})), (d[4] = e)) : (e = d[4]),
          (n = e))
      } else {
        let e
        ;(d[5] !== u.connection
          ? ((e = (0, a.jsx)(E.A, {
              id: "writingStyle.apps.sourceAction",
              defaultMessage: "{action, select, reauth {Reconnect} disabled {Enable} other {Refresh}}",
              values: { action: u.connection },
            })),
            (d[5] = u.connection),
            (d[6] = e))
          : (e = d[6]),
          (n = e))
      }
      if ("connected" === u.connection) {
        let e, t
        ;(d[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(en.JwD, {})), (d[7] = e)) : (e = d[7]),
          d[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsxs)("span", {
                className: "flex size-9 shrink-0 items-center justify-center",
                role: "status",
                children: [
                  e,
                  (0, a.jsx)("span", {
                    className: "sr-only",
                    children: (0, a.jsx)(E.A, { id: "writingStyle.apps.connected", defaultMessage: "Connected" }),
                  }),
                ],
              })),
              (d[8] = t))
            : (t = d[8]),
          (i = t))
      } else if ("unavailable" === u.connection) {
        let e
        ;(d[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(E.A, { id: "writingStyle.apps.unavailable", defaultMessage: "Unavailable" })), (d[9] = e))
          : (e = d[9]),
          (i = e))
      } else {
        let e,
          t,
          l = y ? "inputIcon" : "medium"
        ;(d[10] !== u || d[11] !== m ? ((e = () => m(u)), (d[10] = u), (d[11] = m), (d[12] = e)) : (e = d[12]),
          d[13] !== h || d[14] !== n || d[15] !== p || d[16] !== f || d[17] !== l || d[18] !== e
            ? ((t = (0, a.jsx)(J.$, {
                type: "button",
                color: "ghostSecondary",
                size: l,
                radius: "full",
                "aria-label": h,
                title: h,
                "aria-busy": f,
                disabled: p,
                onClick: e,
                children: n,
              })),
              (d[13] = h),
              (d[14] = n),
              (d[15] = p),
              (d[16] = f),
              (d[17] = l),
              (d[18] = e),
              (d[19] = t))
            : (t = d[19]),
          (i = t))
      }
      return (
        d[20] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, a.jsx)(en.wdY, {})), (d[20] = r)) : (r = d[20]),
        d[21] !== u.logoDarkUrl || d[22] !== u.logoUrl
          ? ((o = (0, a.jsx)(K.R, {
              className: "size-5",
              alt: "",
              logoUrl: u.logoUrl,
              logoDarkUrl: u.logoDarkUrl,
              fallback: r,
            })),
            (d[21] = u.logoDarkUrl),
            (d[22] = u.logoUrl),
            (d[23] = o))
          : (o = d[23]),
        d[24] !== u.name || d[25] !== i || d[26] !== o
          ? ((c = (0, a.jsx)(el.ic, { variant: "featured", label: u.name, icon: o, control: i })),
            (d[24] = u.name),
            (d[25] = i),
            (d[26] = o),
            (d[27] = c))
          : (c = d[27]),
        c
      )
    }
    let ec = ["messaging", "email", "documents"],
      ed = { messaging: en.tv7, email: en.hdW, documents: en.Xvv }
    function eu(e) {
      let t,
        n,
        i,
        r,
        c,
        d,
        u,
        p,
        f,
        m,
        g,
        h,
        y,
        b,
        x,
        v,
        w,
        _,
        A,
        I,
        j,
        k,
        S,
        C,
        N,
        O,
        T,
        M,
        U,
        P,
        D,
        R = (0, l.c)(108),
        {
          apps: q,
          enabled: F,
          onManage: $,
          category: z,
          onCategoryChange: L,
          error: B,
          isContinuing: V,
          isLoading: Q,
          isRefreshing: W,
          pendingAppId: G,
          onClose: H,
          onConnect: Y,
          onContinue: K,
          onRetry: eo,
        } = e,
        es = void 0 !== W && W,
        eu = (0, s.A)(),
        eh = (0, o.useRef)(null)
      if (
        R[0] !== q ||
        R[1] !== z ||
        R[2] !== F ||
        R[3] !== eu ||
        R[4] !== V ||
        R[5] !== Q ||
        R[6] !== L ||
        R[7] !== H ||
        R[8] !== K ||
        R[9] !== $ ||
        R[10] !== G
      ) {
        let e,
          l,
          o,
          s = q?.filter(eg)
        ;((r = !(i = V || null != G)),
          R[34] !== i || R[35] !== L
            ? ((e = (e) => {
                i || (L(e), eh.current?.focus())
              }),
              (R[34] = i),
              (R[35] = L),
              (R[36] = e))
            : (e = R[36]))
        let C = e
        ;((n = ee.lG),
          (g = !0),
          (h = "setup"),
          (y = "chatgpt"),
          R[37] !== H ? ((b = (e) => !e && H()), (R[37] = H), (R[38] = b)) : (b = R[38]),
          R[39] === Symbol.for("react.memo_cache_sentinel")
            ? ((v = {
                onOpenAutoFocus: (e) => {
                  ;(e.preventDefault(), eh.current?.focus())
                },
              }),
              (R[39] = v))
            : (v = R[39]),
          (t = et.R4),
          (k = "form"),
          (S = "full"),
          (c = "chatgpt"),
          (d = "relative overflow-hidden"),
          R[40] !== r || R[41] !== K
            ? ((u = (e) => {
                ;(e.preventDefault(), r && K())
              }),
              (R[40] = r),
              (R[41] = K),
              (R[42] = u))
            : (u = R[42]),
          R[43] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, a.jsx)(Z.a, {})), (R[43] = p)) : (p = R[43]),
          R[44] === Symbol.for("react.memo_cache_sentinel")
            ? ((f = (0, a.jsx)("div", {
                className: "relative flex shrink-0 items-center justify-center pt-8 select-none",
                children: (0, a.jsx)("span", {
                  className:
                    "flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border border-default bg-surface text-default shadow-sm",
                  children: (0, a.jsx)(en.CY9, {}),
                }),
              })),
              (R[44] = f))
            : (f = R[44]),
          R[45] !== i || R[46] !== z || R[47] !== C || R[48] !== eu
            ? ((m =
                null != z
                  ? (0, a.jsx)(J.$, {
                      className: "absolute top-6 left-6",
                      type: "button",
                      color: "ghostSecondary",
                      size: "inputIcon",
                      radius: "full",
                      disabled: i,
                      onClick: () => C(null),
                      "aria-label": eu.formatMessage({ id: "writingStyle.setup.back", defaultMessage: "Back" }),
                      children: (0, a.jsx)(en.z_d, {}),
                    })
                  : null),
              (R[45] = i),
              (R[46] = z),
              (R[47] = C),
              (R[48] = eu),
              (R[49] = m))
            : (m = R[49]),
          (I = "relative flex min-h-0 flex-1 flex-col gap-4 px-8 pt-6 pb-4"),
          R[50] !== F
            ? ((l = (0, a.jsx)(ee.L3, {
                asChild: !0,
                children: (0, a.jsx)("h2", {
                  ref: eh,
                  tabIndex: -1,
                  className: "heading-lg font-semibold",
                  children: F
                    ? (0, a.jsx)(E.A, {
                        id: "writingStyle.setup.enabledTitle",
                        defaultMessage: "Writing style is personalized",
                      })
                    : (0, a.jsx)(E.A, { id: "writingStyle.setup.title", defaultMessage: "Set up writing style" }),
                }),
              })),
              (R[50] = F),
              (R[51] = l))
            : (l = R[51]),
          R[52] !== $
            ? ((o = (0, a.jsx)(ee.rr, {
                className: "text-base text-secondary",
                children: (0, a.jsx)(E.A, {
                  id: "writingStyle.setup.descriptionWithManage",
                  defaultMessage:
                    "ChatGPT uses your chats and Library files to write in your style. <manage>Manage</manage>",
                  values: {
                    manage: (e) =>
                      (0, a.jsx)("button", {
                        type: "button",
                        className: "cursor-interaction underline",
                        onClick: $,
                        children: e,
                      }),
                  },
                }),
              })),
              (R[52] = $),
              (R[53] = o))
            : (o = R[53]),
          R[54] !== l || R[55] !== o
            ? ((j = (0, a.jsxs)("div", {
                className: "flex shrink-0 flex-col items-center gap-2 text-center select-none",
                children: [l, o],
              })),
              (R[54] = l),
              (R[55] = o),
              (R[56] = j))
            : (j = R[56]),
          (x = "flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto"),
          R[57] !== z
            ? ((w =
                null == z
                  ? (0, a.jsx)("h3", {
                      className: "font-semibold",
                      children: (0, a.jsx)(E.A, {
                        id: "writingStyle.setup.improve",
                        defaultMessage: "Connect apps to improve writing (optional)",
                      }),
                    })
                  : null),
              (R[57] = z),
              (R[58] = w))
            : (w = R[58]),
          R[59] !== Q
            ? ((_ = Q
                ? (0, a.jsxs)("div", {
                    role: "status",
                    className: "flex items-center justify-center gap-2 text-secondary",
                    children: [
                      (0, a.jsx)(ea.y, {}),
                      (0, a.jsx)(E.A, {
                        id: "writingStyle.apps.loading",
                        defaultMessage: "Checking connected apps\u2026",
                      }),
                    ],
                  })
                : null),
              (R[59] = Q),
              (R[60] = _))
            : (_ = R[60]),
          (A =
            null != q && null == z
              ? (0, a.jsx)("div", {
                  className: ei.r,
                  children: ec.map((e) => {
                    let t = ed[e],
                      n = s?.filter((t) => t.category === e),
                      l = null != n && n.length > 0
                    return (0, a.jsx)(
                      el.ic,
                      {
                        className: "justify-between max-sm:flex-wrap",
                        variant: "featured",
                        icon: (0, a.jsx)(t, {}),
                        label: (0, a.jsx)(E.A, {
                          id: "writingStyle.setup.category",
                          defaultMessage: "{category, select, email {Email} messaging {Messaging} other {Documents}}",
                          values: { category: e },
                        }),
                        control: (0, a.jsxs)(a.Fragment, {
                          children: [
                            l
                              ? (0, a.jsxs)(a.Fragment, {
                                  children: [
                                    (0, a.jsx)(X.v, { ariaLabel: eu.formatList(n.map(em)), children: n.map(ef) }),
                                    (0, a.jsx)(E.A, { id: "writingStyle.apps.connected", defaultMessage: "Connected" }),
                                  ],
                                })
                              : null,
                            (0, a.jsx)(J.$, {
                              type: "button",
                              color: "ghostSecondary",
                              size: "toolbar",
                              disabled: i,
                              "aria-label": l
                                ? eu.formatMessage(
                                    {
                                      id: "writingStyle.setup.connectedCategoryAction",
                                      defaultMessage:
                                        "{category, select, email {Connect more email apps} messaging {Connect more messaging apps} other {Connect more document apps}}. Connected: {apps}",
                                    },
                                    { category: e, apps: eu.formatList(n.map(ep)) },
                                  )
                                : eu.formatMessage(
                                    {
                                      id: "writingStyle.setup.openCategory",
                                      defaultMessage:
                                        "{category, select, email {Set up email} messaging {Set up messaging} other {Set up documents}}",
                                    },
                                    { category: e },
                                  ),
                              onClick: () => C(e),
                              children: (0, a.jsx)(E.A, { id: "writingStyle.setup.setUp", defaultMessage: "Set up" }),
                            }),
                          ],
                        }),
                      },
                      e,
                    )
                  }),
                })
              : null),
          (R[0] = q),
          (R[1] = z),
          (R[2] = F),
          (R[3] = eu),
          (R[4] = V),
          (R[5] = Q),
          (R[6] = L),
          (R[7] = H),
          (R[8] = K),
          (R[9] = $),
          (R[10] = G),
          (R[11] = t),
          (R[12] = n),
          (R[13] = i),
          (R[14] = r),
          (R[15] = c),
          (R[16] = d),
          (R[17] = u),
          (R[18] = p),
          (R[19] = f),
          (R[20] = m),
          (R[21] = g),
          (R[22] = h),
          (R[23] = y),
          (R[24] = b),
          (R[25] = x),
          (R[26] = v),
          (R[27] = w),
          (R[28] = _),
          (R[29] = A),
          (R[30] = I),
          (R[31] = j),
          (R[32] = k),
          (R[33] = S))
      } else
        ((t = R[11]),
          (n = R[12]),
          (i = R[13]),
          (r = R[14]),
          (c = R[15]),
          (d = R[16]),
          (u = R[17]),
          (p = R[18]),
          (f = R[19]),
          (m = R[20]),
          (g = R[21]),
          (h = R[22]),
          (y = R[23]),
          (b = R[24]),
          (x = R[25]),
          (v = R[26]),
          (w = R[27]),
          (_ = R[28]),
          (A = R[29]),
          (I = R[30]),
          (j = R[31]),
          (k = R[32]),
          (S = R[33]))
      ;(R[61] !== q || R[62] !== z || R[63] !== V || R[64] !== es || R[65] !== Y || R[66] !== G
        ? ((C =
            null != q && null != z
              ? (0, a.jsx)(er, {
                  apps: q.filter((e) => e.category === z),
                  isContinuing: V || es,
                  pendingAppId: G,
                  onConnect: Y,
                })
              : null),
          (R[61] = q),
          (R[62] = z),
          (R[63] = V),
          (R[64] = es),
          (R[65] = Y),
          (R[66] = G),
          (R[67] = C))
        : (C = R[67]),
        R[68] !== i || R[69] !== B || R[70] !== es || R[71] !== eo
          ? ((N =
              null != B
                ? (0, a.jsxs)("div", {
                    role: "alert",
                    className: "flex flex-col items-center gap-2",
                    children: [
                      (0, a.jsx)("p", { children: B }),
                      (0, a.jsx)(J.$, {
                        type: "button",
                        color: "secondary",
                        disabled: i || es,
                        loading: es,
                        onClick: eo,
                        children: (0, a.jsx)(E.A, { id: "writingStyle.retry", defaultMessage: "Retry" }),
                      }),
                    ],
                  })
                : null),
            (R[68] = i),
            (R[69] = B),
            (R[70] = es),
            (R[71] = eo),
            (R[72] = N))
          : (N = R[72]),
        R[73] !== x || R[74] !== C || R[75] !== N || R[76] !== w || R[77] !== _ || R[78] !== A
          ? ((O = (0, a.jsxs)("div", { className: x, children: [w, _, A, C, N] })),
            (R[73] = x),
            (R[74] = C),
            (R[75] = N),
            (R[76] = w),
            (R[77] = _),
            (R[78] = A),
            (R[79] = O))
          : (O = R[79]))
      let ey = !r
      return (
        R[80] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, a.jsx)(E.A, { id: "writingStyle.setup.showMe", defaultMessage: "Show me" })), (R[80] = T))
          : (T = R[80]),
        R[81] !== V || R[82] !== ey
          ? ((M = (0, a.jsx)("div", {
              className: "flex shrink-0 flex-col gap-2",
              children: (0, a.jsx)(J.$, {
                type: "submit",
                size: "beaconAction",
                "aria-busy": V,
                disabled: ey,
                loading: V,
                children: T,
              }),
            })),
            (R[81] = V),
            (R[82] = ey),
            (R[83] = M))
          : (M = R[83]),
        R[84] !== O || R[85] !== M || R[86] !== I || R[87] !== j
          ? ((U = (0, a.jsxs)("div", { className: I, children: [j, O, M] })),
            (R[84] = O),
            (R[85] = M),
            (R[86] = I),
            (R[87] = j),
            (R[88] = U))
          : (U = R[88]),
        R[89] !== t ||
        R[90] !== c ||
        R[91] !== d ||
        R[92] !== u ||
        R[93] !== p ||
        R[94] !== f ||
        R[95] !== m ||
        R[96] !== U ||
        R[97] !== k ||
        R[98] !== S
          ? ((P = (0, a.jsxs)(t, { as: k, size: S, variant: c, className: d, onSubmit: u, children: [p, f, m, U] })),
            (R[89] = t),
            (R[90] = c),
            (R[91] = d),
            (R[92] = u),
            (R[93] = p),
            (R[94] = f),
            (R[95] = m),
            (R[96] = U),
            (R[97] = k),
            (R[98] = S),
            (R[99] = P))
          : (P = R[99]),
        R[100] !== n || R[101] !== g || R[102] !== h || R[103] !== y || R[104] !== b || R[105] !== v || R[106] !== P
          ? ((D = (0, a.jsx)(n, { open: g, size: h, variant: y, onOpenChange: b, contentProps: v, children: P })),
            (R[100] = n),
            (R[101] = g),
            (R[102] = h),
            (R[103] = y),
            (R[104] = b),
            (R[105] = v),
            (R[106] = P),
            (R[107] = D))
          : (D = R[107]),
        D
      )
    }
    function ep(e) {
      return e.name
    }
    function ef(e) {
      return (0, a.jsx)(
        K.R,
        {
          className: "size-5",
          alt: "",
          logoUrl: e.logoUrl,
          logoDarkUrl: e.logoDarkUrl,
          fallback: (0, a.jsx)(en.wdY, {}),
        },
        e.id,
      )
    }
    function em(e) {
      return e.name
    }
    function eg(e) {
      return "connected" === e.connection
    }
    var eh = n("SaEY")
    let ey = [
      {
        id: "plugin_connector_1p_95d39881713c8191931482a62d6edff9",
        category: "email",
        name: "Gmail",
        connector: "gmail",
      },
      {
        id: "plugin_connector_1p_6bcb5879c73c819196abc70016166099",
        category: "email",
        name: "Outlook Email",
        connector: "outlook_email",
      },
      {
        id: "plugin_asdk_app_69a1d78e929881919bba0dbda1f6436d",
        category: "messaging",
        name: "Slack",
        connector: "slack",
      },
      {
        id: "plugin_connector_1p_eba8b52fe53881918408d4b46b957644",
        category: "messaging",
        name: "Teams",
        connector: "teams",
      },
      {
        id: "plugin_connector_1p_ab21a553bfbc81919ea8fd1858e3ffa7",
        category: "documents",
        name: "Google Drive",
        connector: "google_drive",
      },
      {
        id: "plugin_connector_1p_dca009ae2c848191ae14df3a47c5e7fd",
        category: "documents",
        name: "SharePoint",
        connector: "sharepoint",
      },
      {
        id: "plugin_asdk_app_69c18c28f1188191bf5b8445c4ab0a2e",
        category: "documents",
        name: "Notion",
        connector: "notion",
      },
    ]
    function eb(e, t, n, a, l, i) {
      let r = n?.apps.map(({ id: e }) => (0, M.$)(e)),
        o = ev(t.id, n, i),
        s = o?.plugin ?? n?.summary,
        c = null == i ? s?.installed === !0 : null != o,
        d = l?.filter((e) => "HIDDEN" !== e.visibility && !e.id.startsWith("implicit_link::")),
        p = null == n ? void 0 : ex(n.apps, l),
        f = null != n && n.apps.length > 0 && null == p,
        m = a?.filter((e) => r?.includes((0, M.$)(e.id))),
        g = r?.every((e) => m?.some((t) => (0, M.$)(t.id) === e && t.isAccessible && t.isEnabled)),
        h = "disconnected"
      null == s ||
      r?.length === 0 ||
      (0, eh.Ei)(s) ||
      "NOT_AVAILABLE" === s.installPolicy ||
      ((0, u.el)(e) && m?.some((e) => !e.isEnabled))
        ? (h = "unavailable")
        : (c && !s.enabled) || m?.some((e) => !e.isEnabled)
          ? (h = "disabled")
          : f && g
            ? (h = "connected")
            : d?.some(
                  (e) =>
                    null != p && (0, M.$)(p.id) === (0, M.$)(e.connector_id) && "REAUTH_REQUIRED" === e.auth_status,
                )
              ? (h = "reauth")
              : c && (h = f ? "refresh" : "connect")
      let { displayName: y, logoUrl: b = null, logoUrlDark: x = null } = n?.summary.interface ?? {}
      return { ...t, name: y ?? t.name, logoUrl: b, logoDarkUrl: x, connection: h }
    }
    function ex(e, t) {
      return e.find(
        (e) =>
          !t?.some(
            (t) =>
              "HIDDEN" !== t.visibility &&
              !t.id.startsWith("implicit_link::") &&
              (t.auth_status ?? "ACTIVE") === "ACTIVE" &&
              (0, M.$)(t.connector_id) === (0, M.$)(e.id),
          ),
      )
    }
    function ev(e, t, n) {
      return n?.find(
        ({ plugin: n, canonicalAppId: a }) =>
          n.remotePluginId === e ||
          n.id === t?.summary.id ||
          (null != a && t?.apps.some(({ id: e }) => (0, M.$)(e) === (0, M.$)(a))),
      )
    }
    function ew(e) {
      let t,
        n,
        r,
        d,
        g,
        h,
        y,
        b,
        x,
        w,
        _,
        A,
        I,
        j,
        k,
        G,
        Z,
        K,
        X,
        J,
        ee,
        et,
        en,
        ea,
        el,
        ei,
        er,
        eo,
        es,
        ec,
        ed = (0, l.c)(145),
        {
          accountId: ep,
          hostId: ef,
          userId: em,
          workspaceRoots: eg,
          entryPoint: eh,
          onClose: ew,
          onContinue: eI,
          onManage: ej,
        } = e,
        ek = void 0 === eh ? "unknown" : eh,
        eS = (0, i.gh)(S.u),
        eC = (0, s.A)()
      ed[0] !== ep || ed[1] !== ef || ed[2] !== em
        ? ((t = { accountId: ep, userId: em, hostId: ef }), (ed[0] = ep), (ed[1] = ef), (ed[2] = em), (ed[3] = t))
        : (t = ed[3])
      let eN = (0, i._U)(Y.K, t),
        [eE, eO] = (0, o.useState)(null),
        eT = (0, o.useRef)(null)
      ed[4] !== ep || ed[5] !== ef || ed[6] !== em
        ? ((n = { accountId: ep, userId: em, hostId: ef }), (ed[4] = ep), (ed[5] = ef), (ed[6] = em), (ed[7] = n))
        : (n = ed[7])
      let { data: eM } = (0, i._U)(Y.l, n)
      ed[8] !== ef ? ((r = { hostId: ef }), (ed[8] = ef), (ed[9] = r)) : (r = ed[9])
      let { setPluginEnabled: eU } = (0, q.zQ)(r)
      ed[10] !== ef ? ((d = { hostId: ef }), (ed[10] = ef), (ed[11] = d)) : (d = ed[11])
      let { setAppEnabled: eP } = (0, T.J)(d)
      ed[12] !== ef || ed[13] !== eg
        ? ((g = { hostId: ef, roots: eg }), (ed[12] = ef), (ed[13] = eg), (ed[14] = g))
        : (g = ed[14])
      let { data: eD, error: eR, isLoading: eq, refetch: eF } = (0, z.Kj)(g),
        [e$, ez] = (0, o.useState)(null),
        [eL, eB] = (0, o.useState)(null),
        [eV, eQ] = (0, o.useState)(null),
        [eW, eG] = (0, o.useState)(null)
      ed[15] !== ef ? ((h = { hostId: ef }), (ed[15] = ef), (ed[16] = h)) : (h = ed[16])
      let { clearPendingAppConnect: eH, handleAppConnectOAuthStarted: eY, isAppConnectPending: eZ } = (0, D.t)(h)
      ed[17] !== eZ || ed[18] !== eV || ed[19] !== e$ || ed[20] !== eW?.sourceId
        ? ((y = e$ ?? eW?.sourceId ?? (null != eV && eZ(eV.appId) ? eV.sourceId : null)),
          (ed[17] = eZ),
          (ed[18] = eV),
          (ed[19] = e$),
          (ed[20] = eW?.sourceId),
          (ed[21] = y))
        : (y = ed[21])
      let eK = y,
        eX = (0, o.useRef)(!1),
        eJ = (0, o.useRef)(!0),
        e0 = (0, o.useRef)(null)
      ;(ed[22] === Symbol.for("react.memo_cache_sentinel")
        ? ((x = () => (
            (eJ.current = !0),
            () => {
              ;((eJ.current = !1), e0.current?.abort(), eT.current?.abort())
            }
          )),
          (b = []),
          (ed[22] = b),
          (ed[23] = x))
        : ((b = ed[22]), (x = ed[23])),
        (0, o.useEffect)(x, b))
      let [e1, e2] = (0, o.useState)(!1),
        [e3, e4] = (0, o.useState)(!1)
      ed[24] !== ef ? ((w = { hostId: ef }), (ed[24] = ef), (ed[25] = w)) : (w = ed[25])
      let {
        data: e5,
        loadError: e6,
        isLoading: e7,
        isFetching: e8,
        isHardRefetchingAppsList: e9,
        hardRefetchAppsList: te,
      } = (0, U.Ad)(w)
      ;(ed[26] !== ep || ed[27] !== em
        ? ((_ = (0, P.dZ)({ accountId: ep, userId: em })), (ed[26] = ep), (ed[27] = em), (ed[28] = _))
        : (_ = ed[28]),
        ed[29] !== eK ? ((A = () => null == eK && null == eT.current), (ed[29] = eK), (ed[30] = A)) : (A = ed[30]),
        ed[31] !== _ || ed[32] !== A
          ? ((I = { ..._, staleTime: Q.D.ONE_MINUTE, refetchOnWindowFocus: A }),
            (ed[31] = _),
            (ed[32] = A),
            (ed[33] = I))
          : (I = ed[33]))
      let { data: tt, error: tn, isLoading: ta, isFetching: tl, refetch: ti } = (0, C.I)(I),
        tr = (0, u.el)(ef) ? "chatgpt" : "codex"
      if (ed[34] !== ep || ed[35] !== tr || ed[36] !== em) {
        let e
        ;(ed[38] !== ep || ed[39] !== tr
          ? ((e = async (e) => {
              let { signal: t } = e
              return Object.fromEntries(
                (
                  await Promise.all(
                    ey.map(async (e) => {
                      let { id: n } = e,
                        a = await W.CodexRequest.safeGet("/ps/plugins/{plugin_id}", {
                          parameters: { path: { plugin_id: n } },
                          additionalHeaders: { ...(0, R.Ac)(tr), "ChatGPT-Account-Id": ep },
                          expectedErrorStatuses: [404],
                          signal: (0, $.w)(t),
                        }).catch(eA)
                      return null == a ? null : [n, a]
                    }),
                  )
                ).filter(e_),
              )
            }),
            (ed[38] = ep),
            (ed[39] = tr),
            (ed[40] = e))
          : (e = ed[40]),
          (j = (0, N.j)({
            queryKey: ["plugins", "writing-style-sources", ep, em, tr],
            queryFn: e,
            retry: !1,
            staleTime: Q.D.FIVE_MINUTES,
          })),
          (ed[34] = ep),
          (ed[35] = tr),
          (ed[36] = em),
          (ed[37] = j))
      } else j = ed[37]
      let to = j,
        { data: ts, error: tc, isLoading: td, isFetching: tu, refetch: tp } = (0, C.I)(to)
      if (
        ed[41] !== ep ||
        ed[42] !== e8 ||
        ed[43] !== e7 ||
        ed[44] !== eL ||
        ed[45] !== e5 ||
        ed[46] !== ef ||
        ed[47] !== e3 ||
        ed[48] !== eR ||
        ed[49] !== eq ||
        ed[50] !== eD ||
        ed[51] !== e9 ||
        ed[52] !== tt ||
        ed[53] !== tn ||
        ed[54] !== tl ||
        ed[55] !== ta ||
        ed[56] !== e6 ||
        ed[57] !== eS ||
        ed[58] !== ts ||
        ed[59] !== tc ||
        ed[60] !== tu ||
        ed[61] !== td ||
        ed[62] !== em
      ) {
        let e, t
        ;(ed[69] !== ts
          ? ((e = (e) => {
              let { id: t } = e,
                n = ts?.[t]
              return null == n ? void 0 : (0, F.xU)(n)
            }),
            (ed[69] = ts),
            (ed[70] = e))
          : (e = ed[70]),
          (X = ey.map(e)),
          ed[71] !== ep || ed[72] !== eS || ed[73] !== em
            ? ((t = () =>
                eJ.current && eS.get(p.tT) === ep && eS.get(f.PO).userId === em && "allowed" === eS.get(m.lN).status),
              (ed[71] = ep),
              (ed[72] = eS),
              (ed[73] = em),
              (ed[74] = t))
            : (t = ed[74]),
          (G = t),
          (Z = eq || e7 || ta || td),
          (k = e3 || null != eL || null != eR || null != e6 || null != tn || null != tc),
          (K = e8 || e9 || tl || tu),
          (J =
            null == eD || null == e5 || null == tt || null == ts
              ? void 0
              : ey.map((e, t) => eb(ef, e, X[t], e5, tt, eD))),
          (ed[41] = ep),
          (ed[42] = e8),
          (ed[43] = e7),
          (ed[44] = eL),
          (ed[45] = e5),
          (ed[46] = ef),
          (ed[47] = e3),
          (ed[48] = eR),
          (ed[49] = eq),
          (ed[50] = eD),
          (ed[51] = e9),
          (ed[52] = tt),
          (ed[53] = tn),
          (ed[54] = tl),
          (ed[55] = ta),
          (ed[56] = e6),
          (ed[57] = eS),
          (ed[58] = ts),
          (ed[59] = tc),
          (ed[60] = tu),
          (ed[61] = td),
          (ed[62] = em),
          (ed[63] = k),
          (ed[64] = G),
          (ed[65] = Z),
          (ed[66] = K),
          (ed[67] = X),
          (ed[68] = J))
      } else ((k = ed[63]), (G = ed[64]), (Z = ed[65]), (K = ed[66]), (X = ed[67]), (J = ed[68]))
      let tf = J
      ed[75] !== te || ed[76] !== ef || ed[77] !== G || ed[78] !== eF || ed[79] !== ti || ed[80] !== tp
        ? ((ee = async (e) => {
            let [t, n, a, l] = await Promise.all([
              te(),
              ti({ throwOnError: !0 }),
              eF({ throwOnError: !0, cancelRefetch: !1 }),
              tp({ throwOnError: !0, cancelRefetch: !1 }),
            ])
            if (!G()) return null
            let i = ey.findIndex((t) => {
                let { id: n } = t
                return n === e
              }),
              r = null == e ? void 0 : l.data?.[e]
            return i < 0 ? null : eb(ef, ey[i], null == r ? void 0 : (0, F.xU)(r), t, n.data, a.data).connection
          }),
          (ed[75] = te),
          (ed[76] = ef),
          (ed[77] = G),
          (ed[78] = eF),
          (ed[79] = ti),
          (ed[80] = tp),
          (ed[81] = ee))
        : (ee = ed[81])
      let tm = ee,
        tg = eW?.app == null ? O.B : B.Z,
        th = eM?.enabled === !0
      ;(ed[82] !== ek || ed[83] !== eS
        ? ((et = (e) => {
            ;(eO(e),
              null != e &&
                eS
                  .get(c.T$)
                  .count("default", "write_like_me.setup_funnel", {
                    category: e,
                    entry_point: ek,
                    stage: "category_selected",
                  }))
          }),
          (ed[82] = ek),
          (ed[83] = eS),
          (ed[84] = et))
        : (et = ed[84]),
        ed[85] !== k
          ? ((en = k
              ? (0, a.jsx)(E.A, {
                  id: "writingStyle.apps.error",
                  defaultMessage: "Couldn't finish Writing style setup. Try again.",
                })
              : null),
            (ed[85] = k),
            (ed[86] = en))
          : (en = ed[86]))
      let ty = e1 || eN.isPending,
        tb = Z && null == tf
      return (
        ed[87] !== ew
          ? ((ea = () => {
              ;((eJ.current = !1), e0.current?.abort(), eT.current?.abort(), ew())
            }),
            (ed[87] = ew),
            (ed[88] = ea))
          : (ea = ed[88]),
        ed[89] !== ek ||
        ed[90] !== eL ||
        ed[91] !== e5 ||
        ed[92] !== ef ||
        ed[93] !== eD ||
        ed[94] !== G ||
        ed[95] !== K ||
        ed[96] !== tt ||
        ed[97] !== eK ||
        ed[98] !== X ||
        ed[99] !== tm ||
        ed[100] !== eS ||
        ed[101] !== eP ||
        ed[102] !== eU
          ? ((el = (e) => {
              var t
              let n, a
              if (!G() || null != eK || K || null != eT.current) return
              let l = ey.findIndex((t) => {
                  let { id: n } = t
                  return n === e.id
                }),
                i = X[l],
                r = ev(e.id, i, eD),
                o = null == i ? void 0 : { ...i, summary: r?.plugin ?? i.summary }
              if (null == o || "unavailable" === e.connection || ("connected" === e.connection && eL !== e.id)) return
              ;(e0.current?.abort(), (e0.current = null), eB(null), eQ(null), (eX.current = !1))
              let s =
                ((t = { category: e.category, connector: ey[l]?.connector ?? "unknown", entry_point: ek }),
                (n = performance.now()),
                (a = !1),
                eS.get(c.T$).count("default", "write_like_me.connector_engagement", { ...t, outcome: "started" }),
                (e) => {
                  a ||
                    ((a = !0),
                    eS.get(c.T$).count("default", "write_like_me.connector_engagement", { ...t, outcome: e }),
                    eS
                      .get(c.T$)
                      .hist(
                        "default",
                        "write_like_me.connector_duration_ms",
                        { ...t, outcome: e },
                        performance.now() - n,
                      ))
                })
              if ((0, V.E)(e.connection, "reauth", "connect")) {
                let t = ex(o.apps, tt)?.id,
                  n = tt?.find(
                    (e) =>
                      "HIDDEN" !== e.visibility &&
                      !e.id.startsWith("implicit_link::") &&
                      "REAUTH_REQUIRED" === e.auth_status &&
                      null != t &&
                      (0, M.$)(t) === (0, M.$)(e.connector_id),
                  ),
                  a = e5?.find((e) => {
                    let { id: n } = e
                    return (0, M.$)(n) === (0, M.$)(t ?? "")
                  })
                if (null == t || ("reauth" === e.connection && null == n)) {
                  ;(s("failure"), eB(e.id))
                  return
                }
                eG({ app: a, connectorId: t, linkId: n?.id, sourceId: e.id, recordOutcome: s })
                return
              }
              ;(ez(e.id), e4(!1))
              let d = new AbortController()
              ;((e0.current = d),
                (async () => {
                  if ("disabled" === e.connection)
                    for (let t of (null == r ||
                      r.plugin.enabled ||
                      (await eU({ pluginId: o.summary.id, pluginDisplayName: e.name, plugin: o.summary, enabled: !0 })),
                    e5 ?? [])) {
                      if (!G() || d.signal.aborted) return
                      !t.isEnabled &&
                        o.apps.some((e) => {
                          let { id: n } = e
                          return (0, M.$)(n) === (0, M.$)(t.id)
                        }) &&
                        (await eP({ appId: t.id, enabled: !0 }))
                    }
                  else if (!(0, V.E)(e.connection, "refresh", "connected")) {
                    let t = await (0, H.U)(eS, (0, L.qA)(o), { hostId: ef, signal: d.signal })
                    if ("installed" !== t) {
                      G() &&
                        !d.signal.aborted &&
                        (s("failed" === t ? "failure" : "cancelled"), eB("failed" === t ? e.id : null))
                      return
                    }
                  }
                  if (G() && !d.signal.aborted) {
                    let t = await tm(e.id)
                    G() &&
                      !d.signal.aborted &&
                      ("connected" === t
                        ? s("success")
                        : (0, V.E)(t, "connect", "reauth")
                          ? s("connection_required")
                          : s("failure"),
                      eB((0, V.E)(t, "connected", "connect", "reauth") ? null : e.id))
                  }
                })()
                  .catch(() => {
                    G() && !d.signal.aborted && (s("failure"), eB(e.id))
                  })
                  .finally(() => {
                    e0.current === d && ((e0.current = null), eJ.current && ez(null))
                  }))
            }),
            (ed[89] = ek),
            (ed[90] = eL),
            (ed[91] = e5),
            (ed[92] = ef),
            (ed[93] = eD),
            (ed[94] = G),
            (ed[95] = K),
            (ed[96] = tt),
            (ed[97] = eK),
            (ed[98] = X),
            (ed[99] = tm),
            (ed[100] = eS),
            (ed[101] = eP),
            (ed[102] = eU),
            (ed[103] = el))
          : (el = ed[103]),
        ed[104] !== ep ||
        ed[105] !== eE ||
        ed[106] !== ek ||
        ed[107] !== ef ||
        ed[108] !== eC ||
        ed[109] !== G ||
        ed[110] !== eI ||
        ed[111] !== eK ||
        ed[112] !== eN ||
        ed[113] !== eS ||
        ed[114] !== em
          ? ((ei = () => {
              if (
                !G() ||
                null != eT.current ||
                null != eK ||
                eS.get(Y.K, { accountId: ep, userId: em, hostId: ef }).isPending
              )
                return
              let e = new AbortController()
              ;((eT.current = e),
                eS
                  .get(c.T$)
                  .count("default", "write_like_me.setup_funnel", {
                    category: eE ?? "not_applicable",
                    entry_point: ek,
                    stage: "use_clicked",
                  }),
                e2(!0),
                e4(!1),
                (async () => {
                  let t = await eN.mutateAsync({
                    enabled: !0,
                    prepareForChat: !0,
                    prepareForChatSignal: e.signal,
                    entryPoint: ek,
                    hostId: ef,
                    signal: new AbortController().signal,
                  })
                  "cancelled" !== t.status &&
                    G() &&
                    ("failed" === t.status ? e4(!0) : G() && !e.signal.aborted && (await eI((0, v.o)(eC), e.signal)))
                })()
                  .catch(() => {
                    G() && e4(!0)
                  })
                  .finally(() => {
                    ;((eT.current = null), eJ.current && e2(!1))
                  }))
            }),
            (ed[104] = ep),
            (ed[105] = eE),
            (ed[106] = ek),
            (ed[107] = ef),
            (ed[108] = eC),
            (ed[109] = G),
            (ed[110] = eI),
            (ed[111] = eK),
            (ed[112] = eN),
            (ed[113] = eS),
            (ed[114] = em),
            (ed[115] = ei))
          : (ei = ed[115]),
        ed[116] !== G || ed[117] !== tm
          ? ((er = () => {
              tm()
                .then(() => {
                  G() && (e4(!1), eB(null))
                })
                .catch(() => {
                  G() && e4(!0)
                })
            }),
            (ed[116] = G),
            (ed[117] = tm),
            (ed[118] = er))
          : (er = ed[118]),
        ed[119] !== tf ||
        ed[120] !== eE ||
        ed[121] !== K ||
        ed[122] !== ej ||
        ed[123] !== eK ||
        ed[124] !== th ||
        ed[125] !== et ||
        ed[126] !== en ||
        ed[127] !== ty ||
        ed[128] !== tb ||
        ed[129] !== ea ||
        ed[130] !== el ||
        ed[131] !== ei ||
        ed[132] !== er
          ? ((eo = (0, a.jsx)(eu, {
              apps: tf,
              enabled: th,
              onManage: ej,
              category: eE,
              onCategoryChange: et,
              error: en,
              isContinuing: ty,
              isLoading: tb,
              isRefreshing: K,
              pendingAppId: eK,
              onClose: ea,
              onConnect: el,
              onContinue: ei,
              onRetry: er,
            })),
            (ed[119] = tf),
            (ed[120] = eE),
            (ed[121] = K),
            (ed[122] = ej),
            (ed[123] = eK),
            (ed[124] = th),
            (ed[125] = et),
            (ed[126] = en),
            (ed[127] = ty),
            (ed[128] = tb),
            (ed[129] = ea),
            (ed[130] = el),
            (ed[131] = ei),
            (ed[132] = er),
            (ed[133] = eo))
          : (eo = ed[133]),
        ed[134] !== tg ||
        ed[135] !== eH ||
        ed[136] !== eY ||
        ed[137] !== ef ||
        ed[138] !== G ||
        ed[139] !== eW ||
        ed[140] !== tm
          ? ((es =
              null != eW
                ? (0, a.jsx)(tg, {
                    oauthReferrer: "writing_style_setup",
                    app: eW.app ?? null,
                    connectorId: eW.connectorId,
                    hostId: ef,
                    isReconnecting: eW?.linkId != null,
                    reauthLinkId: eW?.linkId,
                    beforeConnect: async () => G(),
                    onOpenChange: (e) => {
                      e || (eX.current || eW.recordOutcome("cancelled"), eG(null))
                    },
                    onExternalConnectStarted: () => eW.recordOutcome("connection_required"),
                    onOAuthStarted: (e) => {
                      eW.recordOutcome("connection_required")
                      let t = eY(e)
                      if (null != eW && null != t) {
                        let n = new AbortController()
                        ;((e0.current = n),
                          n.signal.addEventListener("abort", () => eH({ oauthState: t }), { once: !0 }),
                          eQ({ sourceId: eW.sourceId, appId: e.app.id, oauthState: t }))
                      }
                    },
                    onConnectFailed: () => {
                      G() && (eW.recordOutcome("failure"), eB(eW?.sourceId ?? null))
                    },
                    onConnected: async () => {
                      if (((eX.current = !0), G()))
                        try {
                          let e = await tm(eW?.sourceId)
                          G() &&
                            (eW.recordOutcome("connected" === e ? "success" : "connection_required"),
                            eB("connected" === e ? null : (eW?.sourceId ?? null)))
                        } catch {
                          G() && (eW.recordOutcome("failure"), eB(eW?.sourceId ?? null))
                        }
                    },
                  })
                : null),
            (ed[134] = tg),
            (ed[135] = eH),
            (ed[136] = eY),
            (ed[137] = ef),
            (ed[138] = G),
            (ed[139] = eW),
            (ed[140] = tm),
            (ed[141] = es))
          : (es = ed[141]),
        ed[142] !== eo || ed[143] !== es
          ? ((ec = (0, a.jsxs)(a.Fragment, { children: [eo, es] })), (ed[142] = eo), (ed[143] = es), (ed[144] = ec))
          : (ec = ed[144]),
        ec
      )
    }
    function e_(e) {
      return null != e
    }
    function eA(e) {
      if (e instanceof G.FetchError && 404 === e.status) return null
      throw e
    }
    function eI(e) {
      let t,
        n,
        C,
        N,
        E,
        O,
        T,
        M,
        U,
        P,
        D = (0, l.c)(51),
        {
          accountId: R,
          userId: q,
          hostId: F,
          entryPoint: $,
          onRewrite: z,
          onClose: L,
          workspaceRoots: B,
          project: V,
        } = e,
        Q = void 0 === $ ? "unknown" : $,
        W = (0, i.gh)(S.u),
        G = (0, s.A)(),
        { userId: H } = (0, g.As)(),
        Y = (0, i.Ul)(p.tT),
        Z = (0, i.Ul)(m.lN),
        K = (0, o.useRef)(null),
        X = (0, o.useRef)(!1)
      D[0] !== Q || D[1] !== W
        ? ((t = () => {
            null == K.current &&
              ((K.current = performance.now()),
              W.get(c.T$).count("default", "write_like_me.setup_funnel", {
                category: "not_applicable",
                entry_point: Q,
                stage: "shown",
              }))
          }),
          (D[0] = Q),
          (D[1] = W),
          (D[2] = t))
        : (t = D[2])
      let J = (0, o.useEffectEvent)(t)
      D[3] !== Q || D[4] !== W
        ? ((n = (e) => {
            X.current ||
              ((X.current = !0),
              W.get(c.T$).count("default", "write_like_me.setup_funnel", {
                category: "not_applicable",
                entry_point: Q,
                stage: e,
              }),
              W.get(c.T$).hist(
                "default",
                "write_like_me.setup_duration_ms",
                { entry_point: Q, outcome: e },
                null == K.current ? 0 : performance.now() - K.current,
              ))
          }),
          (D[3] = Q),
          (D[4] = W),
          (D[5] = n))
        : (n = D[5])
      let ee = n
      D[6] !== W
        ? ((C = () => {
            ;(0, A.Oo)(W, eI)
          }),
          (D[6] = W),
          (D[7] = C))
        : (C = D[7])
      let et = (0, o.useEffectEvent)(C)
      if (
        (D[8] !== R || D[9] !== et || D[10] !== Y || D[11] !== H || D[12] !== J || D[13] !== q || D[14] !== Z.status
          ? ((N = () => {
              Y !== R || H !== q || "allowed" !== Z.status ? et() : J()
            }),
            (D[8] = R),
            (D[9] = et),
            (D[10] = Y),
            (D[11] = H),
            (D[12] = J),
            (D[13] = q),
            (D[14] = Z.status),
            (D[15] = N))
          : (N = D[15]),
        D[16] !== R || D[17] !== Y || D[18] !== H || D[19] !== q || D[20] !== Z.status
          ? ((E = [Y, H, R, q, Z.status]),
            (D[16] = R),
            (D[17] = Y),
            (D[18] = H),
            (D[19] = q),
            (D[20] = Z.status),
            (D[21] = E))
          : (E = D[21]),
        (0, o.useEffect)(N, E),
        Y !== R || H !== q || "allowed" !== Z.status)
      )
        return null
      let en = `${R}:${q}:${F}`
      return (
        D[22] !== B ? ((O = B ?? []), (D[22] = B), (D[23] = O)) : (O = D[23]),
        D[24] !== L || D[25] !== ee
          ? ((T = () => {
              ;(ee("dismissed"), L())
            }),
            (D[24] = L),
            (D[25] = ee),
            (D[26] = T))
          : (T = D[26]),
        D[27] !== L || D[28] !== ee || D[29] !== W
          ? ((M = () => {
              ;(ee("dismissed"), L(), W.get(d.gM).navigate("/settings/personalization"))
            }),
            (D[27] = L),
            (D[28] = ee),
            (D[29] = W),
            (D[30] = M))
          : (M = D[30]),
        D[31] !== R ||
        D[32] !== F ||
        D[33] !== G ||
        D[34] !== L ||
        D[35] !== z ||
        D[36] !== V ||
        D[37] !== ee ||
        D[38] !== W ||
        D[39] !== q
          ? ((U = async (e, t) => {
              let n = () =>
                !t.aborted && W.get(p.tT) === R && W.get(f.PO).userId === q && "allowed" === W.get(m.lN).status
              if (!n()) return
              if (null != z) {
                if (
                  !(await z(
                    G.formatMessage({
                      id: "writingStyle.rewriteBlock",
                      defaultMessage: "Rewrite using my writing style.",
                    }),
                    t,
                  ))
                )
                  throw Error("Writing style rewrite was not accepted")
                n() && (ee("completed"), L())
                return
              }
              if ((0, u.el)(F)) {
                let a = await W.query.getOrFetch(h.av)
                if (!n()) return
                let l = (0, v.Y)(a),
                  i = (0, y.co)(),
                  r = W.get(d.gM).prepareNavigation((0, x.mv)(i))
                if (null == r || (await r(), !n())) return
                let o = await (0, b.submitChatGPTCompletion)(W, {
                  conversationId: i,
                  conversationOrigin: "tpp",
                  prompt: e,
                  model: l.slug,
                  thinkingEffort: l.thinkingEffort,
                  requireDispatchAcceptance: !0,
                  startupSignal: t,
                  isSubmissionCurrent: n,
                })
                if (!n()) return
                if (null == o) throw Error("Writing style sample was not accepted")
                ;(ee("completed"), L())
                return
              }
              let a = F === r.iwv
              if (a && !W.get(w.Hn)) throw Error("Writing style cloud execution is unavailable")
              a || "local" === F || V?.type === "remote"
                ? (0, j.startNewConversation)(W, {
                    activeProject: a ? null : (0, k.QO)(V ?? null),
                    codexAppMode: a ? "codex" : void 0,
                    prefillPrompt: e,
                    prefillComposerMode: "local",
                    prefillCloudThreadPrototype: a,
                    startInSidebar: !0,
                    onNavigate: () => {
                      ;((0, _.Rm)(W, "work"), ee("completed"), L())
                    },
                  })
                : W.get(I.Id).danger(
                    G.formatMessage({
                      id: "writingStyle.remoteProjectRequired",
                      defaultMessage:
                        "Close this dialog and select a project on the remote host to start Writing style",
                    }),
                    { errorAnalytics: { toastId: "writingStyle.remoteProjectRequired" } },
                  )
            }),
            (D[31] = R),
            (D[32] = F),
            (D[33] = G),
            (D[34] = L),
            (D[35] = z),
            (D[36] = V),
            (D[37] = ee),
            (D[38] = W),
            (D[39] = q),
            (D[40] = U))
          : (U = D[40]),
        D[41] !== R ||
        D[42] !== Q ||
        D[43] !== F ||
        D[44] !== M ||
        D[45] !== U ||
        D[46] !== en ||
        D[47] !== O ||
        D[48] !== T ||
        D[49] !== q
          ? ((P = (0, a.jsx)(
              ew,
              {
                accountId: R,
                hostId: F,
                entryPoint: Q,
                userId: q,
                workspaceRoots: O,
                onClose: T,
                onManage: M,
                onContinue: U,
              },
              en,
            )),
            (D[41] = R),
            (D[42] = Q),
            (D[43] = F),
            (D[44] = M),
            (D[45] = U),
            (D[46] = en),
            (D[47] = O),
            (D[48] = T),
            (D[49] = q),
            (D[50] = P))
          : (P = D[50]),
        P
      )
    }
  },
  z7pR(e, t, n) {
    var a = n("loz7"),
      l = n("Yewb")
    n.d(
      t,
      {},
      {
        U: function (e, t, { hostId: n, signal: i, appConnectOptions: r, suppressSuccessToast: o }) {
          return new Promise((s) => {
            let c = null,
              d = !1,
              u = (e) => {
                d || ((d = !0), i.removeEventListener("abort", p), s(e))
              },
              p = () => {
                let t = e.get(a.Tx)
                ;(null != c && "closed" !== t.kind && t.requestId === c && e.set(a.Tx, (0, a.Fi)(t)), u("cancelled"))
              }
            if ((i.addEventListener("abort", p, { once: !0 }), i.aborted)) return void p()
            if (
              !(0, l.installPlugin)(e, t, {
                hostId: n,
                appConnectOptions: r,
                suppressSuccessToast: o,
                onSuccess: () => u("installed"),
                onCancel: () => u("cancelled"),
                onError: () => u("failed"),
              })
            )
              return void u("failed")
            let f = e.get(a.Tx)
            c = "closed" === f.kind ? null : (f.requestId ?? null)
          })
        },
      },
    )
  },
  hUKi(e, t, n) {
    var a = n("fo2r"),
      l = n("meUz"),
      i = n("PFjh"),
      r = n("pDRe"),
      o = n("OiCI"),
      s = n("SPnB"),
      c = n("OFP1"),
      d = n("WzdM"),
      u = n("ugfi"),
      p = n("jShI"),
      f = n("Epxj"),
      m = n("ueue"),
      g = n("sLlu"),
      h = n("OWtl"),
      y = n("rvFo"),
      b = n("kK7d"),
      x = n("rTZC"),
      v = n("z7pR")
    let w = (0, a.vU)(h.u, (e, { scope: t, get: n }) => {
        var a
        return {
          queryKey: ((a = e), [...m.qw, "writing-style-preference", x.b, a.accountId, a.userId, a.hostId]),
          queryFn: ({ signal: n }) =>
            (async function (e, t, n) {
              if (!A(e, t)) throw new DOMException("Account changed", "AbortError")
              let a = AbortSignal.any([n, AbortSignal.timeout(3e4)]),
                [{ plugin_id: l }, i] = await Promise.all([
                  b.CodexRequest.safeGet("/ps/plugins/canonical-app/{app_id}", {
                    parameters: { path: { app_id: x.b } },
                    additionalHeaders: (0, d.Ac)((0, r.el)(t.hostId) ? "chatgpt" : "codex"),
                    signal: a,
                  }),
                  (0, f.yf)(e, {
                    productContext: (0, r.el)(t.hostId) ? "chatgpt" : "codex",
                    surface: "settings",
                    signal: a,
                  }),
                ])
              if (!A(e, t)) throw new DOMException("Account changed", "AbortError")
              let o = i.find((e) => e.plugin.remotePluginId === l) ?? i.find((e) => e.canonicalAppId === x.b),
                s =
                  o?.servicePlugin ??
                  (null == l
                    ? null
                    : await b.CodexRequest.safeGet("/ps/plugins/{plugin_id}", {
                        parameters: { path: { plugin_id: l } },
                        additionalHeaders: (0, d.Ac)((0, r.el)(t.hostId) ? "chatgpt" : "codex"),
                        signal: a,
                      }))
              if (!A(e, t)) throw new DOMException("Account changed", "AbortError")
              let c = e.query.getData(w, t),
                u = c?.removedInstalledAt,
                p = null != u && o?.plugin.installedAt === u && s?.id === c?.plugin?.id
              return {
                plugin: s,
                removedInstalledAt: p ? u : void 0,
                installed: null != o && !p,
                enabled: o?.plugin.enabled === !0 && !p,
                canInstall:
                  s?.id === l &&
                  s.canonical_app_id === x.b &&
                  "ENABLED" === s.status &&
                  "NOT_AVAILABLE" !== s.installation_policy,
              }
            })(t, e, n),
          enabled: n(o.tT) === e.accountId && n(s.PO).userId === e.userId && "allowed" === n(c.lN).status,
          retry: !1,
          staleTime: y.D.ONE_MINUTE,
        }
      }),
      _ = (0, a.c4)(
        h.u,
        (e, { scope: t }) => ({
          mutationKey: ["writing-style-preference", e.accountId, e.userId],
          mutationFn: async ({ entryPoint: a = "unknown", hostId: o, ...s }) => {
            let c = performance.now(),
              m = { enabled: String(s.enabled), entry_point: a }
            t.get(i.T$).count("default", "write_like_me.preference_change", { ...m, outcome: "started" })
            let h = await (async function (
                e,
                t,
                { enabled: a, signal: i, prepareForChat: o = !1, prepareForChatSignal: s },
              ) {
                let c = () => !i.aborted && A(e, t)
                if (!c()) return { status: "cancelled" }
                try {
                  let m = e.query.getData(w, t) ?? (await e.query.getOrFetch(w, t))
                  if (!c()) return { status: "cancelled" }
                  if ((null != m.plugin && m.plugin.canonical_app_id !== x.b) || (a && !m.canInstall))
                    return { status: "failed" }
                  if (a && !m.installed && null != m.plugin) {
                    let n = await (0, v.U)(
                      e,
                      {
                        displayName: m.plugin.release.display_name,
                        remotePluginId: m.plugin.id,
                        remoteMarketplaceName: l.xiH,
                      },
                      {
                        hostId: t.hostId,
                        signal: i,
                        suppressSuccessToast: !0,
                        appConnectOptions: { connectorId: x.b, productSku: (0, r.el)(t.hostId) ? "TPP" : "CODEX" },
                      },
                    )
                    if (!c() || "cancelled" === n) return { status: "cancelled" }
                    if ("failed" === n) return { status: "failed" }
                  } else if (!a && m.installed && null != m.plugin) {
                    let n = (0, f.YU)(m.plugin)
                    if (
                      (await (0, u.cu)({
                        scope: e,
                        hostId: t.hostId,
                        queryClient: e.queryClient,
                        marketplaceName: n.marketplaceName,
                        pluginId: n.plugin.id,
                        pluginName: n.plugin.name,
                        requestPluginId: m.plugin.id,
                        signal: i,
                      }),
                      await e.query.cancel(w, t),
                      !c())
                    )
                      return { status: "cancelled" }
                    return (
                      e.query.setData(w, t, {
                        ...m,
                        removedInstalledAt: n.plugin.installedAt,
                        installed: !1,
                        enabled: !1,
                      }),
                      { status: "saved", enabled: !1 }
                    )
                  } else {
                    if (a && !m.enabled && null != m.plugin)
                      try {
                        await b.CodexRequest.safePost("/ps/plugins/{plugin_id}/enable", {
                          parameters: { path: { plugin_id: m.plugin.id } },
                          additionalHeaders: (0, d.Ac)((0, r.el)(t.hostId) ? "chatgpt" : "codex"),
                        })
                      } finally {
                        ;(0, u.lA)((t) => (0, g.y)(e.queryClient, t))
                      }
                    if (!c()) return { status: "cancelled" }
                    ;(0, f.hE)(t.hostId) ||
                      (a && o && m.enabled) ||
                      (await (0, p.T)({ scope: e, hostId: t.hostId, queryClient: e.queryClient }))
                  }
                  if (!c()) return { status: "cancelled" }
                  await e.query.invalidate(w, t, { refetchType: "none" })
                  let h = await e.query.fetch(w, t)
                  if (!c()) return { status: "cancelled" }
                  if (!(a ? h.enabled && h.plugin?.id === m.plugin?.id : !h.installed)) return { status: "failed" }
                  if (a && o && !s?.aborted && null != h.plugin) {
                    let { prepareWritingStyleForChat: a } = await n.e(842455).then(() => n("Xxi0")),
                      l = s ?? i,
                      r = await a(e, t, h.plugin, l, () => c() && !l.aborted, m.installed)
                    if ("ready" !== r) return { status: r }
                  }
                  return c() ? { status: "saved", enabled: a } : { status: "cancelled" }
                } catch {
                  return { status: c() ? "failed" : "cancelled" }
                }
              })(t, { ...e, hostId: o }, s),
              y = { saved: "success", cancelled: "aborted", failed: "failure" }[h.status]
            return (
              t.get(i.T$).count("default", "write_like_me.preference_change", { ...m, outcome: y }),
              t
                .get(i.T$)
                .hist(
                  "default",
                  "write_like_me.preference_change_duration_ms",
                  { ...m, outcome: y },
                  performance.now() - c,
                ),
              h
            )
          },
        }),
        { excludeFieldsFromKey: ["hostId"] },
      )
    function A(e, t) {
      return e.get(o.tT) === t.accountId && e.get(s.PO).userId === t.userId && "allowed" === e.get(c.lN).status
    }
    n.d(t, {}, { K: _, l: w })
  },
  rTZC(e, t, n) {
    n.d(t, {}, { b: "connector_openai_write_like_me" })
  },
  SaEY(e, t, n) {
    var a = n("niyd"),
      l = n("Qj3r"),
      i = n("aIId"),
      r = n("fo2r"),
      o = n("oo2L"),
      s = n("S7fj"),
      c = n("hOO0"),
      d = n("BQbE"),
      u = n("pDRe"),
      p = n("OiCI"),
      f = n("SPnB"),
      m = n("EEop"),
      g = n("sFqu"),
      h = n("WzdM")
    let y = "DISABLED_BY_ADMIN"
    function b(e) {
      return e?.availability === "DISABLED_BY_ADMIN"
    }
    function x(e) {
      return b(e)
        ? "disabled-by-admin"
        : e?.installPolicy !== "NOT_AVAILABLE" || e.installed
          ? null
          : "installation-unavailable"
    }
    function v(e) {
      return null != e.error
    }
    function w(e) {
      return e.isPending
    }
    function _(e) {
      return e.length > 0
    }
    function A(e) {
      return e.id
    }
    n.d(
      t,
      {},
      {
        Ei: b,
        Ov: function (e) {
          var t, n, b, I
          let j,
            k,
            S,
            C,
            N,
            E = (0, a.c)(17),
            {
              enabled: O,
              hostId: T,
              pluginApps: M,
              pluginSummary: U,
              marketplacePath: P,
              pluginName: D,
              remoteMarketplaceName: R,
              productContext: q,
              appConnectOptions: F,
            } = e,
            $ = void 0 === O || O
          E[0] !== T ? ((k = (0, s.N)(T)), (E[0] = T), (E[1] = k)) : (k = E[1])
          let z = k,
            L = (0, r.Ul)(p.vh),
            B = (0, r.Ul)(f.chatGptAuthenticatedUserId$),
            V = $ && null == M && (null != P || null != R) && null != D,
            Q = P ?? null,
            W = D ?? null,
            G = R ?? null
          E[2] !== T || E[3] !== q || E[4] !== V || E[5] !== Q || E[6] !== W || E[7] !== G
            ? ((S = {
                hostId: T,
                productContext: q,
                marketplacePath: Q,
                pluginName: W,
                remoteMarketplaceName: G,
                enabled: V,
              }),
              (E[2] = T),
              (E[3] = q),
              (E[4] = V),
              (E[5] = Q),
              (E[6] = W),
              (E[7] = G),
              (E[8] = S))
            : (S = E[8])
          let { isLoading: H, plugin: Y } = (0, m.MI)(S)
          E[9] !== $ || E[10] !== Y?.apps || E[11] !== M
            ? ((C = $ ? (M ?? Y?.apps ?? []) : []), (E[9] = $), (E[10] = Y?.apps), (E[11] = M), (E[12] = C))
            : (C = E[12])
          let Z = C,
            K = U ?? Y?.summary,
            X = K?.source.type === "remote",
            J = Array.from(new Set(Z.map(A).filter(_))),
            {
              data: ee,
              isLoading: et,
              error: en,
            } = (0, d.KA)({ appIds: J, enabled: !z && null == q && J.length > 0, hostId: T }),
            {
              data: ea,
              isPending: el,
              error: ei,
            } = (0, l.I)(
              (0, u.ps)({
                userId: B,
                accountId: L,
                appIds: J,
                productSku: null == q ? void 0 : h.rf[q],
                enabled: z && $,
              }),
            ),
            er = (0, i.E)({
              queries: (z ? [] : J).map((e) =>
                (0, o.rJ)(e, { productSku: (0, g.W)(e, { productContext: q, appConnectOptions: F }).productSku }),
              ),
            }),
            eo = (V && H) || (z ? J.length > 0 && el : null == q && et) || er.some(w),
            es = {},
            ec = []
          for (let [e, a] of J.entries()) {
            let l
            if (z)
              l = (function (e, t) {
                if (null == t) return null
                let n = t.find((t) => (0, c.$)(t.id) === (0, c.$)(e))
                return n?.status === y || n?.disabled_reason === "disabled_by_admin"
                  ? "disabled-by-admin"
                  : null != n && n.available && (n.installed || n.can_install)
                    ? null
                    : "connector-unavailable"
              })(a, ea)
            else {
              let i = null == q && !et && null == en && !ee?.some((e) => e.id === a)
              ;((t = er[e]),
                (n = i),
                (l =
                  t?.data?.status === y
                    ? "disabled-by-admin"
                    : n || (null != t && !t.isPending && null == t.error && null == t.data)
                      ? "connector-unavailable"
                      : null))
            }
            ;((es[a] = l), ec.push(l))
          }
          return (
            E[13] !== en || E[14] !== er || E[15] !== ei
              ? ((N = null != en || null != ei || er.some(v)), (E[13] = en), (E[14] = er), (E[15] = ei), (E[16] = N))
              : (N = E[16]),
            {
              blockedReasonsByConnectorId: es,
              hasConnectorAvailabilityError: N,
              isConnectorAvailabilityLoading: eo,
              isLoading: !X && eo,
              blockedReason:
                ((b = K),
                (I = ec),
                null != (j = x(b)) || b?.source.type === "remote"
                  ? j
                  : 0 === I.length || I.includes(null)
                    ? null
                    : I.every((e) => "disabled-by-admin" === e)
                      ? "disabled-by-admin"
                      : "connector-unavailable"),
            }
          )
        },
        jX: x,
      },
    )
  },
  ecE5(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("AApV"),
      r = n("Uokk"),
      o = n("FROa"),
      s = n("lmaZ")
    ;(n("FvYa"), n("ygO2"), n("fUne"), n("mUDD"))
    var c = n("cZk2"),
      d = n("Bbed")
    n("A2O5")
    let u = (0, d._)(
      async () => (await Promise.all([n.e(779630), n.e(917709)]).then(() => n("WAVn"))).AppConnectModal,
      { suspendToParent: !0, errorFallback: (e) => (0, a.jsx)(p, { ...e, failed: !0 }) },
    )
    function p(e) {
      let t,
        n,
        d,
        u,
        p,
        f,
        m = (0, l.c)(23),
        {
          app: g,
          connectorId: h,
          onOpenChange: y,
          onUserDismissed: b,
          onPreloadFailed: x,
          failed: v,
          embedded: w,
          installLoading: _,
        } = e,
        A = void 0 !== v && v,
        I = (0, i.useRef)(!1),
        j = null != g || null != h
      ;(m[0] !== A || m[1] !== x || m[2] !== j
        ? ((t = () => {
            j && A && null != x && !I.current && ((I.current = !0), x())
          }),
          (n = [A, x, j]),
          (m[0] = A),
          (m[1] = x),
          (m[2] = j),
          (m[3] = t),
          (m[4] = n))
        : ((t = m[3]), (n = m[4])),
        (0, i.useEffect)(t, n),
        m[5] !== y || m[6] !== b
          ? ((d = (e) => {
              ;(e || b?.(), y(e))
            }),
            (m[5] = y),
            (m[6] = b),
            (m[7] = d))
          : (d = m[7]))
      let k = d
      if (!A && _) {
        let e, t
        return (
          m[8] !== _ ? ((e = _()), (m[8] = _), (m[9] = e)) : (e = m[9]),
          m[10] !== k || m[11] !== e
            ? ((t = (0, a.jsx)(o.YM, { loading: !0, onOpenChange: k, children: e })),
              (m[10] = k),
              (m[11] = e),
              (m[12] = t))
            : (t = m[12]),
          t
        )
      }
      return (
        m[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(r.A, {
              id: "appConnectModal.loadError",
              defaultMessage: "Couldn\u2019t open app connection",
            })),
            (m[13] = u))
          : (u = m[13]),
        m[14] !== w || m[15] !== A
          ? ((p = A ? null : (0, a.jsx)(s.$, { embedded: w })), (m[14] = w), (m[15] = A), (m[16] = p))
          : (p = m[16]),
        m[17] !== w || m[18] !== A || m[19] !== k || m[20] !== j || m[21] !== p
          ? ((f = (0, a.jsx)(c.k, {
              open: j,
              size: "setup",
              onOpenChange: k,
              failed: A,
              embedded: w,
              title: u,
              children: p,
            })),
            (m[17] = w),
            (m[18] = A),
            (m[19] = k),
            (m[20] = j),
            (m[21] = p),
            (m[22] = f))
          : (f = m[22]),
        f
      )
    }
    n.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            n,
            r = (0, l.c)(6),
            o = null != e.app || null != e.connectorId,
            [s, c] = (0, i.useState)(o)
          ;(o && !s && c(!0),
            r[0] !== e
              ? ((t = (function (e) {
                  let { app: t, isAppInstall: n, embedded: a } = e
                })(e)),
                (r[0] = e),
                (r[1] = t))
              : (t = r[1]))
          let d = t
          return (
            r[2] !== s || r[3] !== d || r[4] !== e
              ? ((n = s
                  ? (0, a.jsx)(i.Suspense, {
                      fallback:
                        !1 === e.showLoadingDialog || e.allowDirectOAuth
                          ? null
                          : (0, a.jsx)(p, { ...e, installLoading: d }),
                      children: (0, a.jsx)(u, { ...e, installLoading: d }),
                    })
                  : null),
                (r[2] = s),
                (r[3] = d),
                (r[4] = e),
                (r[5] = n))
              : (n = r[5]),
            n
          )
        },
        s: function () {
          return u.prefetch()
        },
      },
    )
  },
  bZug(e, t, n) {
    n.d(
      t,
      {},
      {
        r: "flex flex-col [&>*:not(:last-child)]:relative [&>*:not(:last-child)]:after:pointer-events-none [&>*:not(:last-child)]:after:absolute [&>*:not(:last-child)]:after:inset-x-4 [&>*:not(:last-child)]:after:bottom-0 [&>*:not(:last-child)]:after:h-px [&>*:not(:last-child)]:after:bg-border [&>*:not(:last-child)]:after:content-['']",
        s: "flex flex-col [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-border",
      },
    )
  },
  AWNZ(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("on57"),
      r = n("AApV"),
      o = n("To5n"),
      s = n("bVeK")
    let c = { start: "items-start", center: "items-center" },
      d = {
        default: "text-sm",
        nested: "text-sm",
        stacked: "text-sm",
        featured: "text-base [[data-settings-standard-rows]_&]:text-sm",
        recommendation: "text-[13px] leading-[18.571429px]",
      },
      u = {
        default: { padding: "py-3", gap: "gap-6" },
        large: { padding: "py-4", gap: "gap-6" },
        nested: { padding: "min-h-10 py-0.5", gap: "gap-3" },
      },
      p = {
        compact: {
          regular: "gap-4 py-2",
          featured:
            "gap-6 min-h-11 py-2 [[data-settings-standard-rows]_&]:min-h-0 [[data-settings-standard-rows]_&]:gap-4",
        },
        default: { regular: "gap-6 py-3", featured: "gap-6 py-4 [[data-settings-standard-rows]_&]:py-3" },
      }
    function f(e) {
      return e.preventDefault()
    }
    function m(e) {
      let t,
        n,
        r,
        o,
        s,
        u,
        p,
        f,
        m = (0, l.c)(27),
        {
          label: g,
          labelId: h,
          labelSizing: y,
          description: b,
          descriptionId: x,
          icon: v,
          labelWeight: w,
          variant: _,
          verticalAlignment: A,
        } = e,
        I = c[A],
        j = "grow" === (void 0 === y ? "grow" : y) && "flex-1"
      ;(m[0] !== I || m[1] !== j
        ? ((t = (0, i.A)("flex min-w-0 gap-3", I, j)), (m[0] = I), (m[1] = j), (m[2] = t))
        : (t = m[2]),
        m[3] !== v
          ? ((n = null != v ? (0, a.jsx)("span", { className: "flex shrink-0", children: v }) : null),
            (m[3] = v),
            (m[4] = n))
          : (n = m[4]))
      let k =
          b &&
          "recommendation" !== _ &&
          "[[data-settings-panel]_&]:not-in-data-[typography=overview]:gap-1 [[data-settings-panel]_&]:not-in-data-[typography=overview]:py-0.5",
        S = d[_]
      m[5] !== k || m[6] !== S
        ? ((r = (0, i.A)(
            "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[density=compact]/settings:leading-4.5",
            k,
            S,
          )),
          (m[5] = k),
          (m[6] = S),
          (m[7] = r))
        : (r = m[7])
      let C = ("medium" === w || (null == w && "nested" !== _)) && "font-medium",
        N = null == w && "nested" === _ && b && "[[data-settings-panel]_&]:font-medium"
      return (
        m[8] !== N || m[9] !== C
          ? ((o = (0, i.A)(
              "min-w-0 break-words text-default",
              C,
              N,
              "group-data-[typography=overview]/settings-surface:text-settings-overview-label group-data-[typography=overview]/settings-surface:font-settings-overview",
            )),
            (m[8] = N),
            (m[9] = C),
            (m[10] = o))
          : (o = m[10]),
        m[11] !== g || m[12] !== h || m[13] !== o
          ? ((s = (0, a.jsx)("div", { id: h, className: o, children: g })),
            (m[11] = g),
            (m[12] = h),
            (m[13] = o),
            (m[14] = s))
          : (s = m[14]),
        m[15] !== b || m[16] !== x || m[17] !== _
          ? ((u = b
              ? (0, a.jsx)("div", {
                  id: x,
                  className: (0, i.A)(
                    "min-w-0 text-xs leading-4 text-wrap break-words text-secondary group-data-[typography=overview]/settings-surface:font-normal",
                    "recommendation" !== _ &&
                      "[[data-settings-panel]_&]:font-normal [[data-settings-panel]_&]:not-in-data-[typography=overview]:[font-size:inherit] [[data-settings-panel]_&]:not-in-data-[typography=overview]:[line-height:inherit]",
                  ),
                  children: b,
                })
              : null),
            (m[15] = b),
            (m[16] = x),
            (m[17] = _),
            (m[18] = u))
          : (u = m[18]),
        m[19] !== s || m[20] !== u || m[21] !== r
          ? ((p = (0, a.jsxs)("div", { className: r, children: [s, u] })),
            (m[19] = s),
            (m[20] = u),
            (m[21] = r),
            (m[22] = p))
          : (p = m[22]),
        m[23] !== p || m[24] !== t || m[25] !== n
          ? ((f = (0, a.jsxs)("div", { className: t, children: [n, p] })),
            (m[23] = p),
            (m[24] = t),
            (m[25] = n),
            (m[26] = f))
          : (f = m[26]),
        f
      )
    }
    n.d(
      t,
      {},
      {
        $5: function (e) {
          let t,
            n,
            r,
            o,
            s,
            c,
            d = (0, l.c)(18),
            { children: u, compactLabelInset: p, label: f, valueAlignment: m, variant: g } = e,
            h = void 0 === p || p,
            y = void 0 === m ? "start" : m,
            b = void 0 === g ? "default" : g,
            x =
              "compact" === b
                ? "h-[1.875rem] w-full grid-cols-[auto_minmax(0,1fr)] gap-x-6 overflow-x-hidden rounded-lg text-base leading-[18px] text-default electron:opacity-75"
                : "min-h-14 gap-1 py-2 ps-[var(--settings-line-item-inset,--spacing(4))] pe-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-[var(--settings-line-item-gap,--spacing(6))]"
          return (
            d[0] !== x ? ((t = (0, i.A)("grid items-center", x)), (d[0] = x), (d[1] = t)) : (t = d[1]),
            d[2] !== h || d[3] !== b
              ? ((n = (0, i.A)(
                  "min-w-0",
                  "compact" === b
                    ? (0, i.A)("flex items-center pe-2 text-start", h && "ps-1")
                    : "text-sm text-secondary",
                )),
                (d[2] = h),
                (d[3] = b),
                (d[4] = n))
              : (n = d[4]),
            d[5] !== f || d[6] !== n
              ? ((r = (0, a.jsx)("div", { className: n, children: f })), (d[5] = f), (d[6] = n), (d[7] = r))
              : (r = d[7]),
            d[8] !== y || d[9] !== b
              ? ((o = (0, i.A)(
                  "min-w-0",
                  "compact" === b
                    ? "flex items-center justify-end justify-self-stretch overflow-hidden"
                    : (0, i.A)("break-words whitespace-normal text-sm text-default", "end" === y && "text-end"),
                )),
                (d[8] = y),
                (d[9] = b),
                (d[10] = o))
              : (o = d[10]),
            d[11] !== u || d[12] !== o
              ? ((s = (0, a.jsx)("div", { className: o, children: u })), (d[11] = u), (d[12] = o), (d[13] = s))
              : (s = d[13]),
            d[14] !== t || d[15] !== r || d[16] !== s
              ? ((c = (0, a.jsxs)("div", { className: t, children: [r, s] })),
                (d[14] = t),
                (d[15] = r),
                (d[16] = s),
                (d[17] = c))
              : (c = d[17]),
            c
          )
        },
        ic: function (e) {
          let t,
            n,
            o,
            s,
            d = (0, l.c)(39),
            {
              label: u,
              labelSizing: f,
              labelWeight: g,
              layout: h,
              description: y,
              control: b,
              controlSizing: x,
              icon: v,
              className: w,
              id: _,
              inset: A,
              ref: I,
              size: j,
              searchAnchor: k,
              variant: S,
              verticalAlignment: C,
            } = e,
            N = void 0 === f ? "grow" : f,
            E = void 0 === h ? "default" : h,
            O = void 0 === x ? "minimum" : x,
            T = void 0 === A || A,
            M = void 0 === j ? "default" : j,
            U = void 0 === S ? "default" : S,
            P = void 0 === C ? "center" : C,
            D = (0, r.useId)(),
            R = "split" === E && "default" === U,
            q = "default" === E && ("default" === U || "featured" === U || "recommendation" === U),
            F = null != u || null != y || null != v,
            $ = "function" == typeof b,
            z = $ && null != u ? `${D}-label` : void 0,
            L = $ && y ? `${D}-description` : void 0,
            B = k ?? _,
            V = null == k ? void 0 : -1,
            Q = T && !R && "px-[var(--settings-row-padding-inline,--spacing(4))]",
            W =
              T &&
              "nested" === U &&
              "group-data-[density=form]/settings:px-[var(--settings-row-padding-inline,--spacing(5))]",
            G =
              "stacked" === U &&
              "flex flex-col items-stretch gap-1 py-3 group-data-[density=compact]/settings:gap-0.5 group-data-[density=compact]/settings:py-2.5 group-data-[density=compact]/settings:first:pt-3.5 group-data-[density=compact]/settings:last:pb-4",
            H =
              "nested" === U &&
              "flex min-h-10 justify-between gap-3 py-2 max-sm:min-h-0 max-sm:flex-col max-sm:items-stretch group-data-[density=form]/settings:min-h-12 sm:group-data-[density=form]/settings:py-0",
            Y = "stacked" !== U && c[P],
            Z = R && "grid grid-cols-1 gap-2 px-0 py-4 sm:grid-cols-3"
          return (
            d[0] !== w ||
            d[1] !== q ||
            d[2] !== M ||
            d[3] !== Q ||
            d[4] !== W ||
            d[5] !== G ||
            d[6] !== H ||
            d[7] !== Y ||
            d[8] !== Z ||
            d[9] !== U
              ? ((t = (0, i.A)(
                  "@container/settings-row",
                  Q,
                  W,
                  G,
                  H,
                  Y,
                  Z,
                  q && ["flex justify-between", "featured" === U ? p[M].featured : p[M].regular],
                  "recommendation" === U && "dark:bg-secondary-ghost-hover",
                  w,
                )),
                (d[0] = w),
                (d[1] = q),
                (d[2] = M),
                (d[3] = Q),
                (d[4] = W),
                (d[5] = G),
                (d[6] = H),
                (d[7] = Y),
                (d[8] = Z),
                (d[9] = U),
                (d[10] = t))
              : (t = d[10]),
            d[11] !== y ||
            d[12] !== L ||
            d[13] !== F ||
            d[14] !== v ||
            d[15] !== u ||
            d[16] !== z ||
            d[17] !== N ||
            d[18] !== g ||
            d[19] !== U ||
            d[20] !== P
              ? ((n = F
                  ? (0, a.jsx)(m, {
                      label: u,
                      labelId: z,
                      labelSizing: N,
                      labelWeight: g,
                      description: y,
                      descriptionId: L,
                      icon: v,
                      variant: U,
                      verticalAlignment: P,
                    })
                  : null),
                (d[11] = y),
                (d[12] = L),
                (d[13] = F),
                (d[14] = v),
                (d[15] = u),
                (d[16] = z),
                (d[17] = N),
                (d[18] = g),
                (d[19] = U),
                (d[20] = P),
                (d[21] = n))
              : (n = d[21]),
            d[22] !== b ||
            d[23] !== O ||
            d[24] !== L ||
            d[25] !== $ ||
            d[26] !== q ||
            d[27] !== z ||
            d[28] !== R ||
            d[29] !== U
              ? ((o =
                  null != b && !1 !== b
                    ? (0, a.jsx)("div", {
                        className: (0, i.A)(
                          "stacked" === U && "w-full",
                          "nested" === U && "flex min-w-0 flex-1 items-center justify-end max-sm:justify-stretch",
                          R &&
                            (0, i.A)(
                              "flex min-w-0 max-w-full items-center justify-end gap-2",
                              "sm:col-span-2",
                              "grow" === O && "w-full",
                            ),
                          q &&
                            (0, i.A)(
                              "flex max-w-full items-center justify-end gap-2",
                              "grow" === O ? "min-w-0 flex-1" : "shrink-0",
                              "minimum" === O &&
                                "min-w-[min(--spacing(40),40cqw)] empty:min-w-0 group-data-[typography=overview]/settings-surface:min-w-0",
                            ),
                        ),
                        children: $ ? b({ "aria-labelledby": z, "aria-describedby": L }) : b,
                      })
                    : null),
                (d[22] = b),
                (d[23] = O),
                (d[24] = L),
                (d[25] = $),
                (d[26] = q),
                (d[27] = z),
                (d[28] = R),
                (d[29] = U),
                (d[30] = o))
              : (o = d[30]),
            d[31] !== I || d[32] !== k || d[33] !== t || d[34] !== n || d[35] !== o || d[36] !== B || d[37] !== V
              ? ((s = (0, a.jsxs)("div", {
                  ref: I,
                  id: B,
                  "data-settings-search-entry": k,
                  tabIndex: V,
                  className: t,
                  children: [n, o],
                })),
                (d[31] = I),
                (d[32] = k),
                (d[33] = t),
                (d[34] = n),
                (d[35] = o),
                (d[36] = B),
                (d[37] = V),
                (d[38] = s))
              : (s = d[38]),
            s
          )
        },
        jj: function (e) {
          let t,
            n = (0, l.c)(2),
            { children: i } = e
          return (
            n[0] !== i
              ? ((t = (0, a.jsx)("span", { className: "text-xs text-secondary", children: i })), (n[0] = i), (n[1] = t))
              : (t = n[1]),
            t
          )
        },
        kG: function (e) {
          let t,
            n,
            r,
            s,
            c,
            d,
            p,
            g,
            h,
            y,
            b,
            x,
            v,
            w,
            _,
            A,
            I,
            j,
            k,
            S,
            C,
            N,
            E,
            O,
            T,
            M,
            U = (0, l.c)(64)
          U[0] !== e
            ? (({
                actions: t,
                actionsPlacement: x,
                ariaControls: n,
                ariaExpanded: r,
                ariaLabel: s,
                className: c,
                description: d,
                disabled: p,
                edgeRounding: v,
                highlightOnFocus: w,
                icon: g,
                label: y,
                searchAnchor: b,
                size: _,
                trailing: j,
                variant: A,
                wrapActions: I,
                ...h
              } = e),
              (U[0] = e),
              (U[1] = t),
              (U[2] = n),
              (U[3] = r),
              (U[4] = s),
              (U[5] = c),
              (U[6] = d),
              (U[7] = p),
              (U[8] = g),
              (U[9] = h),
              (U[10] = y),
              (U[11] = b),
              (U[12] = x),
              (U[13] = v),
              (U[14] = w),
              (U[15] = _),
              (U[16] = A),
              (U[17] = I),
              (U[18] = j))
            : ((t = U[1]),
              (n = U[2]),
              (r = U[3]),
              (s = U[4]),
              (c = U[5]),
              (d = U[6]),
              (p = U[7]),
              (g = U[8]),
              (h = U[9]),
              (y = U[10]),
              (b = U[11]),
              (x = U[12]),
              (v = U[13]),
              (w = U[14]),
              (_ = U[15]),
              (A = U[16]),
              (I = U[17]),
              (j = U[18]))
          let P = void 0 === v ? "row" : v,
            D = void 0 === w || w,
            R = void 0 === _ ? "default" : _,
            q = void 0 === A ? "default" : A,
            F = "recommendation" === q,
            $ = !p && D,
            z = !p && null != t,
            L = "before-trailing" === (void 0 === x ? "end" : x) && z && null != j,
            B = void 0 !== I && I && z && !L,
            V = u["nested" === q ? "nested" : R],
            Q = B && "basis-64",
            W = L ? "col-span-full row-start-1 grid grid-cols-subgrid" : "flex"
          U[19] !== c || U[20] !== L || U[21] !== V || U[22] !== Q || U[23] !== W || U[24] !== q
            ? ((k = (0, i.A)(
                "min-w-0 flex-1 cursor-interaction items-center rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:cursor-default disabled:opacity-60",
                Q,
                W,
                "empty" === q
                  ? "flex-col justify-center gap-4 px-6 py-10 text-center text-base text-tertiary select-none"
                  : (0, i.A)(
                      "px-[var(--settings-row-padding-inline,--spacing(4))] text-start",
                      V.padding,
                      L ? "gap-2" : V.gap,
                    ),
                c,
              )),
              (U[19] = c),
              (U[20] = L),
              (U[21] = V),
              (U[22] = Q),
              (U[23] = W),
              (U[24] = q),
              (U[25] = k))
            : (k = U[25])
          let G = k
          ;(U[26] !== d || U[27] !== g || U[28] !== y || U[29] !== q
            ? ((S =
                "empty" === q
                  ? (0, a.jsxs)(a.Fragment, { children: [g, y] })
                  : (0, a.jsx)(m, { label: y, description: d, icon: g, variant: q, verticalAlignment: "center" })),
              (U[26] = d),
              (U[27] = g),
              (U[28] = y),
              (U[29] = q),
              (U[30] = S))
            : (S = U[30]),
            U[31] !== j
              ? ((C =
                  null != j
                    ? (0, a.jsx)("div", { className: "col-start-3 flex shrink-0 items-center gap-2", children: j })
                    : null),
                (U[31] = j),
                (U[32] = C))
              : (C = U[32]),
            U[33] !== S || U[34] !== C
              ? ((N = (0, a.jsxs)(a.Fragment, { children: [S, C] })), (U[33] = S), (U[34] = C), (U[35] = N))
              : (N = U[35]))
          let H = N,
            Y = null == b ? void 0 : -1,
            Z = L ? "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-2" : "flex",
            K = "row" === P,
            X = !p,
            J = !p && F,
            ee = $ && F
          return (
            U[36] !== B ||
            U[37] !== $ ||
            U[38] !== F ||
            U[39] !== Z ||
            U[40] !== K ||
            U[41] !== X ||
            U[42] !== J ||
            U[43] !== ee
              ? ((E = (0, i.A)("group w-full items-center", Z, {
                  "flex-wrap": B,
                  "first:rounded-t-2xl last:rounded-b-2xl": K,
                  "dark:bg-secondary-ghost-hover": F,
                  "hover:bg-secondary-ghost-hover": X,
                  "focus-within:bg-secondary-ghost-hover": $,
                  "dark:hover:bg-background-secondary-soft-alpha": J,
                  "dark:focus-within:bg-background-secondary-soft-alpha": ee,
                })),
                (U[36] = B),
                (U[37] = $),
                (U[38] = F),
                (U[39] = Z),
                (U[40] = K),
                (U[41] = X),
                (U[42] = J),
                (U[43] = ee),
                (U[44] = E))
              : (E = U[44]),
            U[45] !== n || U[46] !== r || U[47] !== s || U[48] !== H || U[49] !== p || U[50] !== h || U[51] !== G
              ? ((O =
                  null != h.to
                    ? (0, a.jsx)(o.N_, {
                        ...h,
                        className: G,
                        "aria-controls": n,
                        "aria-expanded": r,
                        "aria-label": s,
                        "aria-disabled": p || void 0,
                        tabIndex: p ? -1 : void 0,
                        onClick: p ? f : h.onClick,
                        children: H,
                      })
                    : (0, a.jsx)("button", {
                        ...h,
                        className: G,
                        "aria-controls": n,
                        "aria-expanded": r,
                        "aria-label": s,
                        disabled: p,
                        type: "button",
                        children: H,
                      })),
                (U[45] = n),
                (U[46] = r),
                (U[47] = s),
                (U[48] = H),
                (U[49] = p),
                (U[50] = h),
                (U[51] = G),
                (U[52] = O))
              : (O = U[52]),
            U[53] !== t || U[54] !== B || U[55] !== L || U[56] !== z
              ? ((T = z
                  ? (0, a.jsx)("div", {
                      className: (0, i.A)(
                        "flex shrink-0 items-center gap-1",
                        B && "ms-auto max-w-full py-2",
                        L ? "relative col-start-2 row-start-1" : "pe-[var(--settings-row-padding-inline,--spacing(4))]",
                      ),
                      children: t,
                    })
                  : null),
                (U[53] = t),
                (U[54] = B),
                (U[55] = L),
                (U[56] = z),
                (U[57] = T))
              : (T = U[57]),
            U[58] !== b || U[59] !== Y || U[60] !== E || U[61] !== O || U[62] !== T
              ? ((M = (0, a.jsxs)("div", {
                  id: b,
                  "data-settings-search-entry": b,
                  tabIndex: Y,
                  className: E,
                  children: [O, T],
                })),
                (U[58] = b),
                (U[59] = Y),
                (U[60] = E),
                (U[61] = O),
                (U[62] = T),
                (U[63] = M))
              : (M = U[63]),
            M
          )
        },
        kf: function (e) {
          let t,
            n = (0, l.c)(2),
            { children: i } = e
          return (
            n[0] !== i
              ? ((t = (0, a.jsx)("span", { className: "text-tertiary", children: i })), (n[0] = i), (n[1] = t))
              : (t = n[1]),
            t
          )
        },
        lu: function (e) {
          let t,
            n,
            r,
            o,
            c,
            d,
            u,
            p,
            f,
            m,
            g = (0, l.c)(43),
            {
              id: h,
              ariaLabel: y,
              autoFocus: b,
              checked: x,
              description: v,
              highlightSelected: w,
              indicator: _,
              label: A,
              name: I,
              onChange: j,
              onClick: k,
              value: S,
              variant: C,
            } = e,
            N = void 0 === w || w,
            E = void 0 === _ ? "radio" : _,
            O = void 0 === C ? "default" : C
          ;(g[0] !== x || g[1] !== v || g[2] !== N || g[3] !== E || g[4] !== O
            ? ((t = (0, i.A)(
                "relative flex has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-ring",
                "default" === O && [
                  "gap-3 px-[var(--settings-row-padding-inline,--spacing(4))] py-3 hover:bg-secondary-ghost-hover",
                  null != v ? "min-h-16 items-start" : "items-center",
                  { "bg-background-neutral-soft-alpha": x && N && "radio" === E },
                ],
                {
                  "items-center gap-4 px-4 py-4 hover:bg-secondary-ghost-hover": "form" === O,
                  "items-center gap-2": "inline" === O,
                  "after:ms-7": "checkmark" === E,
                },
              )),
              (g[0] = x),
              (g[1] = v),
              (g[2] = N),
              (g[3] = E),
              (g[4] = O),
              (g[5] = t))
            : (t = g[5]),
            g[6] !== y || g[7] !== h
              ? ((n = (0, a.jsx)("label", {
                  className: "absolute inset-0 cursor-interaction",
                  "aria-label": y,
                  htmlFor: h,
                })),
                (g[6] = y),
                (g[7] = h),
                (g[8] = n))
              : (n = g[8]),
            g[9] !== E || g[10] !== O
              ? ((r = (0, i.A)(
                  "z-10 cursor-interaction",
                  "checkmark" === E
                    ? "absolute inset-0 size-full opacity-0"
                    : (0, i.A)(
                        "relative shrink-0 appearance-auto accent-current",
                        "default" === O ? "mt-1 size-4" : "size-5",
                      ),
                )),
                (g[9] = E),
                (g[10] = O),
                (g[11] = r))
              : (r = g[11]))
          let T = null != v ? `${h}-description` : void 0
          ;(g[12] !== y ||
          g[13] !== b ||
          g[14] !== x ||
          g[15] !== h ||
          g[16] !== I ||
          g[17] !== j ||
          g[18] !== k ||
          g[19] !== r ||
          g[20] !== T ||
          g[21] !== S
            ? ((o = (0, a.jsx)("input", {
                id: h,
                className: r,
                "aria-label": y,
                "aria-describedby": T,
                autoFocus: b,
                type: "radio",
                name: I,
                value: S,
                checked: x,
                onChange: j,
                onClick: k,
              })),
              (g[12] = y),
              (g[13] = b),
              (g[14] = x),
              (g[15] = h),
              (g[16] = I),
              (g[17] = j),
              (g[18] = k),
              (g[19] = r),
              (g[20] = T),
              (g[21] = S),
              (g[22] = o))
            : (o = g[22]),
            g[23] !== x || g[24] !== E
              ? ((c = "checkmark" === E ? (0, a.jsx)(s.ALZ, { className: (0, i.A)(!x && "invisible") }) : null),
                (g[23] = x),
                (g[24] = E),
                (g[25] = c))
              : (c = g[25]))
          let M = "default" === O ? "text-sm font-medium" : "text-base"
          return (
            g[26] !== M ? ((d = (0, i.A)("text-default", M)), (g[26] = M), (g[27] = d)) : (d = g[27]),
            g[28] !== A || g[29] !== d
              ? ((u = (0, a.jsx)("span", { className: d, children: A })), (g[28] = A), (g[29] = d), (g[30] = u))
              : (u = g[30]),
            g[31] !== v || g[32] !== h
              ? ((p =
                  null != v
                    ? (0, a.jsx)("span", {
                        id: `${h}-description`,
                        className: "text-sm leading-5 text-secondary",
                        children: v,
                      })
                    : null),
                (g[31] = v),
                (g[32] = h),
                (g[33] = p))
              : (p = g[33]),
            g[34] !== u || g[35] !== p
              ? ((f = (0, a.jsxs)("span", {
                  className: "pointer-events-none relative flex min-w-0 flex-col gap-0.5",
                  children: [u, p],
                })),
                (g[34] = u),
                (g[35] = p),
                (g[36] = f))
              : (f = g[36]),
            g[37] !== f || g[38] !== t || g[39] !== n || g[40] !== o || g[41] !== c
              ? ((m = (0, a.jsxs)("div", { className: t, children: [n, o, c, f] })),
                (g[37] = f),
                (g[38] = t),
                (g[39] = n),
                (g[40] = o),
                (g[41] = c),
                (g[42] = m))
              : (m = g[42]),
            m
          )
        },
      },
    )
  },
}
//# sourceMappingURL=493889.14062af376.js.map
