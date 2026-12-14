export const __rspack_esm_ids = [555256]
export const __webpack_modules__ = {
  VVkm(e, s, t) {
    var a = t("niyd"),
      l = t("Qj3r"),
      i = t("GaA7"),
      n = t("rvFo")
    function o(e) {
      return ["new-chat-suggestion-source", "has-accessible-enabled-ambient-suggestion-app", e]
    }
    t.d(
      s,
      {},
      {
        T9: o,
        b4: function ({
          canUsePersonalizedSuggestions: e,
          generatedSuggestionsEnabled: s,
          hasGeneratedSuggestionsReadSettled: t,
          shouldUseCuratedNewChatPageSuggestions: a,
        }) {
          return !!a || !s || !e || t
        },
        fy: function (e) {
          var s, t
          let r,
            c,
            d,
            u = (0, a.c)(9),
            { accountId: m, enabled: g, hostId: p } = e
          return (
            u[0] !== m || u[1] !== p
              ? ((s = p), (t = m), (r = [...o(s), t]), (u[0] = m), (u[1] = p), (u[2] = r))
              : (r = u[2]),
            u[3] !== p
              ? ((c = async () =>
                  (await i.appServices.ambientSuggestions?.hasAccessibleAndEnabledApp({ hostId: p })) ?? !1),
                (u[3] = p),
                (u[4] = c))
              : (c = u[4]),
            u[5] !== g || u[6] !== r || u[7] !== c
              ? ((d = { queryKey: r, queryFn: c, enabled: g, retry: !1, staleTime: n.D.FIVE_MINUTES }),
                (u[5] = g),
                (u[6] = r),
                (u[7] = c),
                (u[8] = d))
              : (d = u[8]),
            (0, l.I)(d)
          )
        },
        o1: function ({ debugOverride: e, experimentEligible: s, personalized: t }) {
          return e ?? (s && t ? "generated" : "curated")
        },
        qH: function ({
          areNewChatPageSuggestionsLoading: e,
          hasProjectRoot: s,
          shouldShowHomeSuggestions: t,
          shouldUseCuratedNewChatPageSuggestions: a,
        }) {
          return !e && (!!a || (s && t))
        },
      },
    )
  },
  IBgA(e, s, t) {
    var a = t("niyd"),
      l = t("V6y6"),
      i = t("wBBm"),
      n = t("fo2r"),
      o = t("H5Qk"),
      r = t("VsZQ"),
      c = t("VVkm"),
      d = t("Dgwo"),
      u = t("HUHI"),
      m = t("OiCI"),
      g = t("SGsN"),
      p = t("B81s"),
      h = t("sLlu"),
      f = t("OWtl"),
      x = t("kfGJ"),
      b = t("WFY2")
    let y = (0, o.YK)({
      enableSuccess: { id: "apps.enable.success", defaultMessage: "{appName} app enabled" },
      disableSuccess: { id: "apps.disable.success", defaultMessage: "{appName} app disabled" },
      updateError: { id: "apps.update.error", defaultMessage: "Failed to update app" },
    })
    t.d(
      s,
      {},
      {
        J: function (e) {
          let s,
            t,
            o,
            j,
            w,
            A,
            v,
            U,
            M = (0, a.c)(35),
            S = e?.hostId ?? x.fI,
            k = (0, n.gh)(f.u)
          ;(0, n.Ul)(m.vh)
          let P = (0, l.jE)(),
            _ = (0, h.B)(),
            C = (0, r.A)(),
            E
          M[0] !== S || M[1] !== E ? ((s = (0, u.iC)(S, E)), (M[0] = S), (M[1] = E), (M[2] = s)) : (s = M[2])
          let N = s
          M[3] !== N || M[4] !== S || M[5] !== _
            ? ((t = async () => {
                ;(await _([...p.tP, S]),
                  await Promise.all([_((0, c.T9)(S)), _(N), _([...p.Sn, S]), _(p.Kj), _(["user-saved-config"])]))
              }),
              (M[3] = N),
              (M[4] = S),
              (M[5] = _),
              (M[6] = t))
            : (t = M[6])
          let I = t
          ;(M[7] !== S || M[8] !== P || M[9] !== k
            ? ((o = async (e) => {
                let { appId: s, enabled: t } = e,
                  a = await (0, p.dG)(k, P, S)
                if (
                  "okOverridden" ===
                  (
                    await (0, d.V)(k, S).sendRequest("config/batchWrite", {
                      edits: (function ({ appId: e, enabled: s }) {
                        return [{ keyPath: `apps.${e}.enabled`, value: s, mergeStrategy: "upsert" }]
                      })({ appId: s, enabled: t }),
                      filePath: a?.filePath ?? null,
                      expectedVersion: a?.expectedVersion ?? null,
                      reloadUserConfig: !0,
                    })
                  ).status
                )
                  throw Error("App setting is overridden by project configuration")
              }),
              (M[7] = S),
              (M[8] = P),
              (M[9] = k),
              (M[10] = o))
            : (o = M[10]),
            M[11] !== N || M[12] !== P
              ? ((j = async (e) => {
                  let { appId: s, enabled: t } = e
                  await P.cancelQueries({ queryKey: N })
                  let a = P.getQueryData(N)
                  return (
                    a &&
                      P.setQueryData(
                        N,
                        a.map((e) => (e.id !== s || e.isEnabled === t ? e : { ...e, isEnabled: t })),
                      ),
                    { previousApps: a }
                  )
                }),
                (M[11] = N),
                (M[12] = P),
                (M[13] = j))
              : (j = M[13]),
            M[14] !== N || M[15] !== C || M[16] !== _ || M[17] !== P || M[18] !== k
              ? ((w = async (e, s, t) => {
                  let { appId: a, appName: l, enabled: i } = s
                  if (i && t?.previousApps?.find((e) => e.id === a)?.isEnabled === !1) {
                    await _(N)
                    let e = P.getQueryData(N)?.find((e) => e.id === a)
                    if (e?.isEnabled === !1) throw Error("App remains disabled after updating its configuration")
                  }
                  let n = l ?? P.getQueryData(N)?.find((e) => e.id === a)?.name ?? a
                  k.get(g.Id).success(C.formatMessage(i ? y.enableSuccess : y.disableSuccess, { appName: n }))
                }),
                (M[14] = N),
                (M[15] = C),
                (M[16] = _),
                (M[17] = P),
                (M[18] = k),
                (M[19] = w))
              : (w = M[19]),
            M[20] !== N || M[21] !== C || M[22] !== P || M[23] !== k
              ? ((A = (e, s, t) => {
                  ;(b.v.error("Failed to update app enablement", { safe: {}, sensitive: { error: e } }),
                    k
                      .get(g.Id)
                      .danger(C.formatMessage(y.updateError), {
                        errorAnalytics: { toastId: "appsAvailability.onError.updateError" },
                      }),
                    t?.previousApps && P.setQueryData(N, t.previousApps))
                }),
                (M[20] = N),
                (M[21] = C),
                (M[22] = P),
                (M[23] = k),
                (M[24] = A))
              : (A = M[24]),
            M[25] !== I || M[26] !== o || M[27] !== j || M[28] !== w || M[29] !== A
              ? ((v = { mutationFn: o, onMutate: j, onSuccess: w, onError: A, onSettled: I }),
                (M[25] = I),
                (M[26] = o),
                (M[27] = j),
                (M[28] = w),
                (M[29] = A),
                (M[30] = v))
              : (v = M[30]))
          let D = (0, i.n)(v),
            T = D.isPending ? (D.variables?.appId ?? null) : null
          return (
            M[31] !== D.isPending || M[32] !== D.mutateAsync || M[33] !== T
              ? ((U = { setAppEnabled: D.mutateAsync, isUpdating: D.isPending, updatingAppId: T }),
                (M[31] = D.isPending),
                (M[32] = D.mutateAsync),
                (M[33] = T),
                (M[34] = U))
              : (U = M[34]),
            U
          )
        },
      },
    )
  },
  UtcH(e, s, t) {
    var a = t("alUj"),
      l = t("niyd"),
      i = t("MdJ0"),
      n = t("on57"),
      o = t("AApV"),
      r = t("VsZQ"),
      c = t("HOLv"),
      d = t("ygO2")
    t.d(
      s,
      {},
      {
        V: function (e) {
          let s,
            t,
            u,
            m,
            g,
            p = (0, l.c)(17),
            { ancestors: h, current: f, textSm: x } = e,
            b = (0, r.A)()
          p[0] !== b
            ? ((s = b.formatMessage({ id: "toolbarBreadcrumb.label", defaultMessage: "Breadcrumb" })),
              (p[0] = b),
              (p[1] = s))
            : (s = p[1])
          let y = x ? "text-sm" : "text-base"
          if (
            (p[2] !== y
              ? ((t = (0, n.$)("flex min-w-0 items-center gap-1 text-codex-description", y)), (p[2] = y), (p[3] = t))
              : (t = p[3]),
            p[4] !== h || p[5] !== x)
          ) {
            let e
            ;(p[7] !== x
              ? ((e = (e, s) => {
                  let { id: t, ...l } = e,
                    r =
                      "content" in l
                        ? l.content
                        : (0, a.jsx)("span", { className: "min-w-0 truncate", children: l.label }),
                    u = r
                  if (!("content" in l)) {
                    let { label: e, ...s } = l,
                      t = { className: (0, n.$)("min-w-0", x && "text-sm"), color: "ghost", size: "toolbar" }
                    u =
                      null != s.to
                        ? (0, a.jsx)(d.z, { ...s, ...t, children: r })
                        : (0, a.jsx)(d.$, { ...t, onClick: s.onClick, children: r })
                  }
                  return (0, a.jsxs)(
                    o.Fragment,
                    { children: [s > 0 ? (0, a.jsx)(c.I, { className: "shrink-0", asset: i.q }) : null, u] },
                    t,
                  )
                }),
                (p[7] = x),
                (p[8] = e))
              : (e = p[8]),
              (u = h.map(e)),
              (p[4] = h),
              (p[5] = x),
              (p[6] = u))
          } else u = p[6]
          return (
            p[9] !== h.length || p[10] !== f
              ? ((m =
                  null != f
                    ? (0, a.jsxs)(a.Fragment, {
                        children: [
                          h.length > 0 ? (0, a.jsx)(c.I, { className: "shrink-0", asset: i.q }) : null,
                          (0, a.jsx)("span", {
                            "aria-current": "page",
                            className:
                              "flex h-token-button-composer min-w-0 flex-auto items-center truncate px-2 text-default",
                            children: f,
                          }),
                        ],
                      })
                    : null),
                (p[9] = h.length),
                (p[10] = f),
                (p[11] = m))
              : (m = p[11]),
            p[12] !== s || p[13] !== t || p[14] !== u || p[15] !== m
              ? ((g = (0, a.jsxs)("nav", { "aria-label": s, className: t, children: [u, m] })),
                (p[12] = s),
                (p[13] = t),
                (p[14] = u),
                (p[15] = m),
                (p[16] = g))
              : (g = p[16]),
            g
          )
        },
      },
    )
  },
  NYUO(e, s, t) {
    var a = t("fo2r"),
      l = t("B81s"),
      i = t("xS4d"),
      n = t("uodG"),
      o = t("OWtl"),
      r = t("OMIV"),
      c = t("jBHQ")
    let d = (0, a.i1)(o.u, ({ hostId: e, consumer: s }, { get: t }) => {
        let a = "panel" === s ? r.JW : c.P
        if (
          !t(a, "2296472986") ||
          !(0, n.Z)({ remoteControlConnectionsState: t(i.h9), slingshotEnabled: t(a, "1042620455") })
        )
          return !1
        let o = "search" === s ? t(l.b9, { hostId: e }, { enabled: !1 }) : t(l.b9, { hostId: e })
        return ("panel" === s || o.isSuccess) && o.data?.requirements?.computerUse?.allowLockedComputerUse !== !1
      }),
      u = (0, a.i1)(o.u, (e, { get: s }) => s(d, { hostId: e, consumer: "panel" })),
      m = (0, a.i1)(o.u, (e, { get: s }) => s(d, { hostId: e, consumer: "search" }))
    t.d(s, {}, { I: u, i: m })
  },
  eP0O(e, s, t) {
    var a = t("niyd"),
      l = t("fo2r"),
      i = t("ndjw")
    function n(e) {
      let s,
        t = (0, a.c)(2)
      return (
        t[0] !== e ? ((s = null == e ? void 0 : { hostId: e }), (t[0] = e), (t[1] = s)) : (s = t[1]),
        (0, l._U)(i.d7, s)
      )
    }
    t.d(
      s,
      {},
      {
        A: n,
        m: function (e) {
          return n(e).data?.homeDirectory
        },
      },
    )
  },
  mwiM(e, s, t) {
    var a = t("alUj"),
      l = t("niyd"),
      i = t("on57"),
      n = t("H5Qk"),
      o = t("Uokk")
    let r = (0, n.YK)({
      installed: { id: "plugins.browserExtension.installed", defaultMessage: "Browser extension installed" },
      notInstalled: { id: "plugins.browserExtension.notInstalled", defaultMessage: "Browser extension not installed" },
      loading: {
        id: "plugins.browserExtension.loading",
        defaultMessage: "Use the browser extension for additional control",
      },
    })
    t.d(
      s,
      {},
      {
        y: function (e) {
          let s,
            t,
            n,
            c,
            d = (0, l.c)(11),
            { status: u } = e
          if (u.isLoading) {
            let e
            return (
              d[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(o.A, { ...r.loading })), (d[0] = e))
                : (e = d[0]),
              e
            )
          }
          if (null != u.detectionError) {
            let e
            return (
              d[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(o.A, {
                    id: "plugins.browserExtension.detectionError",
                    defaultMessage: "Unable to check browser extension",
                  })),
                  (d[1] = e))
                : (e = d[1]),
              e
            )
          }
          let m = u.isInstalled ? "bg-[var(--app-color-icon-success)]" : "bg-[var(--app-color-icon-error)]"
          return (
            d[2] !== m ? ((s = (0, i.A)("h-2 w-2 shrink-0 rounded-full", m)), (d[2] = m), (d[3] = s)) : (s = d[3]),
            d[4] !== s ? ((t = (0, a.jsx)("span", { className: s })), (d[4] = s), (d[5] = t)) : (t = d[5]),
            d[6] !== u.isInstalled
              ? ((n = (0, a.jsx)("span", {
                  className: "min-w-0 truncate",
                  children: u.isInstalled
                    ? (0, a.jsx)(o.A, { ...r.installed })
                    : (0, a.jsx)(o.A, { ...r.notInstalled }),
                })),
                (d[6] = u.isInstalled),
                (d[7] = n))
              : (n = d[7]),
            d[8] !== t || d[9] !== n
              ? ((c = (0, a.jsxs)("span", {
                  className: "inline-flex max-w-full items-center gap-2",
                  children: [t, n],
                })),
                (d[8] = t),
                (d[9] = n),
                (d[10] = c))
              : (c = d[10]),
            c
          )
        },
      },
    )
  },
  uodG(e, s, t) {
    var a = t("niyd"),
      l = t("fo2r"),
      i = t("xS4d"),
      n = t("PIwo")
    function o({ remoteControlConnectionsState: e, slingshotEnabled: s }) {
      return s && (e?.available ?? !0) && e?.accessRequired !== !0
    }
    t.d(
      s,
      {},
      {
        Z: o,
        w: function () {
          let e,
            s = (0, a.c)(3),
            t = (0, l.Ul)(i.h9),
            r = (0, n.mC)()
          return (
            s[0] !== t || s[1] !== r
              ? ((e = o({ remoteControlConnectionsState: t, slingshotEnabled: r })), (s[0] = t), (s[1] = r), (s[2] = e))
              : (e = s[2]),
            e
          )
        },
      },
    )
  },
  dWmd(e, s, t) {
    var a = t("fo2r"),
      l = t("GaA7"),
      i = t("q77y"),
      n = t("OWtl"),
      o = t("rvFo")
    let r = Promise.resolve(),
      c = (0, a.RD)(n.u, () => ({
        queryFn: ({ signal: e }) => (0, i.P)(l.appServices.computerUseSettings.getAppApprovals(), e),
        queryKey: ["computer-use-app-approvals"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: o.D.ONE_MINUTE,
      })),
      d = (0, a.RD)(n.u, () => ({
        queryFn: ({ signal: e }) => (0, i.P)(l.appServices.computerUseSettings.getMessagesReadDecisions(), e),
        queryKey: ["messages-read-decisions"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: o.D.ONE_MINUTE,
      })),
      u = (0, a.RD)(n.u, () => ({
        queryFn: ({ signal: e }) => (0, i.P)(l.appServices.computerUseSettings.getMessagesSendApprovals(), e),
        queryKey: ["messages-send-approvals"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: o.D.ONE_MINUTE,
      })),
      m = (0, a.RD)(n.u, () => ({
        queryFn: ({ signal: e }) => (0, i.P)(l.appServices.computerUseSettings.getSoundMode(), e),
        queryKey: ["computer-use-sound-mode"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: o.D.FIVE_SECONDS,
      })),
      g = (0, a.RD)(n.u, () => ({
        queryFn: ({ signal: e }) => (0, i.P)(l.appServices.computerUseSettings.getLockedUseState(), e),
        queryKey: ["locked-computer-use"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: o.D.FIVE_SECONDS,
      }))
    t.d(
      s,
      {},
      {
        Ks: d,
        Nu: async function (e, s, t) {
          return (0, i.P)(l.appServices.computerUseSettings.setMessagesReadDecision(e, s, t))
        },
        OJ: c,
        SW: async function (e) {
          return (0, i.P)(l.appServices.computerUseSettings.removeMessagesSendApproval(e))
        },
        WP: g,
        XF: m,
        Xo: async function (e) {
          return (0, i.P)(l.appServices.computerUseSettings.setMessagesReadAccessPolicy(e))
        },
        Y3: async function (e) {
          return (0, i.P)(l.appServices.computerUseSettings.setMessagesSendAllowAllChats(e))
        },
        Zw: async function (e) {
          return (0, i.P)(l.appServices.computerUseSettings.removeAppApproval(e))
        },
        _o: async function (e) {
          return (0, i.P)(l.appServices.computerUseSettings.setLockedUseEnabled(e))
        },
        rX: u,
        xx: async function (e) {
          return (0, i.P)(l.appServices.computerUseSettings.removeMessagesReadDecision(e))
        },
        yk: async function (e, s) {
          let t = r.then(() => (s.throwIfAborted(), (0, i.P)(l.appServices.computerUseSettings.searchMessagesChats(e))))
          r = t.then(
            () => void 0,
            () => void 0,
          )
          let a = await t
          return (s.throwIfAborted(), a)
        },
        zz: async function (e) {
          return (0, i.P)(l.appServices.computerUseSettings.setSoundMode(e))
        },
      },
    )
  },
  VIJp(e, s, t) {
    var a = t("H5Qk")
    let l = (0, a.YK)({
        cameraDescription: {
          id: "settings.browserUse.siteSettings.description",
          defaultMessage: "Control camera and microphone permissions in the built-in browser",
        },
      }),
      i = (0, a.YK)({
        siteToolsUnavailable: {
          id: "settings.browserUse.webMcp.unavailableDescription",
          defaultMessage: "Site tools aren't available for this account",
        },
        elevatedRisk: { id: "settings.browserUse.fullCdp.elevatedRisk.label", defaultMessage: "Elevated risk" },
        fullCdp: { id: "settings.browserUse.fullCdp.label", defaultMessage: "Enable full CDP access" },
        fullCdpDescription: {
          id: "settings.browserUse.fullCdp.description",
          defaultMessage:
            "Allow ChatGPT to use full Chrome DevTools Protocol (CDP) access in connected Browser Use sessions. Full CDP access lets ChatGPT inspect and control sensitive browser internals that may put your data at risk.",
        },
        fullCdpBlocked: {
          id: "settings.browserUse.fullCdp.blockedByPolicy",
          defaultMessage: "Your organization has disabled this setting.",
        },
        loading: { id: "settings.browserUse.config.loading", defaultMessage: "Loading browser settings\u2026" },
        loadError: { id: "settings.browserUse.config.loadError", defaultMessage: "Unable to load browser settings" },
      }),
      n = { ...l, ...i }
    t.d(s, {}, { i: n })
  },
  bNRj(e, s, t) {
    t.d(s, { Q: () => X })
    var a = t("alUj"),
      l = t("niyd"),
      i = t("fo2r"),
      n = t("Uokk"),
      o = t("evwP"),
      r = t("ly3T"),
      c = t("VIJp"),
      d = t("AO1f"),
      u = t("LZjH"),
      m = t("Zam4"),
      g = t("VsZQ"),
      p = t("HOLv"),
      h = t("F0xz"),
      f = t("B81s"),
      x = t("pO0d"),
      b = t("BSnr"),
      y = t("fnPc"),
      j = t("AWNZ"),
      w = t("ZEx5"),
      A = t("kfGJ"),
      v = t("UwgY")
    function U(e) {
      let s,
        t,
        i = (0, l.c)(4),
        { backend: o } = e,
        r = void 0 === o ? "iab" : o,
        { selectedHostId: c } = (0, y.D8)()
      return "local" !== (0, A.Qz)(c).kind
        ? null
        : (i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(b.X.Header, {
                title: (0, a.jsx)(n.A, {
                  id: "settings.browserUse.developerMode.title",
                  defaultMessage: "Developer mode",
                }),
              })),
              (i[0] = s))
            : (s = i[0]),
          i[1] !== r || i[2] !== c
            ? ((t = (0, a.jsx)(a.Fragment, {
                children: (0, a.jsxs)(b.X, {
                  children: [
                    s,
                    (0, a.jsx)(b.X.Content, {
                      children: (0, a.jsx)(w.t, {
                        children: (0, a.jsx)(x.ek, {
                          entry: v.c.fullCdp,
                          children: (0, a.jsx)(M, { backend: r, hostId: c }),
                        }),
                      }),
                    }),
                  ],
                }),
              })),
              (i[1] = r),
              (i[2] = c),
              (i[3] = t))
            : (t = i[3]),
          t)
    }
    function M(e) {
      let s,
        t,
        o,
        c,
        x,
        b,
        y,
        w,
        A,
        U,
        M,
        S = (0, l.c)(27),
        { backend: k, hostId: P } = e,
        _ = (0, g.A)(),
        { data: C, isLoading: E } = (0, i.Ul)(r.Rg)
      S[0] !== P ? ((s = { hostId: P }), (S[0] = P), (S[1] = s)) : (s = S[1])
      let { data: N, isPending: I } = (0, i._U)(f.b9, s)
      S[2] !== P ? ((t = { hostId: P }), (S[2] = P), (S[3] = t)) : (t = S[3])
      let D = (0, r.hY)(t),
        T = (0, i._U)(r.F1, P),
        L = "unsupported" !== T
      S[4] !== k || S[5] !== N || S[6] !== L
        ? ((o =
            (0, u.njf)(N?.requirements?.featureRequirements?.[u.P6k]) ||
            (L && null != N && !(0, m.md)(N.requirements, "iab" === k ? "iab" : "extension"))),
          (S[4] = k),
          (S[5] = N),
          (S[6] = L),
          (S[7] = o))
        : (o = S[7])
      let R = o,
        F = E || I || "loading" === T || "error" === T,
        O = C?.fullCdpAccessEnabled === !0 && !F && !R
      ;(S[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, a.jsxs)("div", {
            className: "flex flex-col gap-1",
            children: [
              (0, a.jsxs)("span", {
                className: "inline-flex items-center gap-1 font-medium text-warning",
                children: [
                  (0, a.jsx)(p.I, { className: "shrink-0", "aria-hidden": !1, asset: d.h }),
                  (0, a.jsx)(n.A, {
                    id: "settings.browserUse.fullCdp.elevatedRisk.label",
                    defaultMessage: "Elevated risk",
                  }),
                ],
              }),
              (0, a.jsx)("span", { children: (0, a.jsx)(n.A, { ...v.c.fullCdp.title }) }),
            ],
          })),
          (S[8] = c))
        : (c = S[8]),
        S[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)("div", {
              children: (0, a.jsx)(n.A, {
                id: "settings.browserUse.fullCdp.description",
                defaultMessage:
                  "Allow ChatGPT to use full Chrome DevTools Protocol (CDP) access in connected Browser Use sessions. Full CDP access lets ChatGPT inspect and control sensitive browser internals that may put your data at risk.",
              }),
            })),
            (S[9] = x))
          : (x = S[9]),
        S[10] !== R || S[11] !== I
          ? ((b =
              !I && R
                ? (0, a.jsx)("div", {
                    children: (0, a.jsx)(n.A, {
                      id: "settings.browserUse.fullCdp.blockedByPolicy",
                      defaultMessage: "Your organization has disabled this setting.",
                    }),
                  })
                : null),
            (S[10] = R),
            (S[11] = I),
            (S[12] = b))
          : (b = S[12]),
        S[13] !== b
          ? ((y = (0, a.jsxs)("div", { className: "flex flex-col gap-1", children: [x, b] })), (S[13] = b), (S[14] = y))
          : (y = S[14]),
        S[15] !== _
          ? ((w = _.formatMessage({
              id: "settings.browserUse.fullCdp.ariaLabel",
              defaultMessage: "Toggle full CDP access",
            })),
            (S[15] = _),
            (S[16] = w))
          : (w = S[16]))
      let W = F || R || D.isPending
      return (
        S[17] !== D
          ? ((A = (e) => {
              D.mutate(e)
            }),
            (S[17] = D),
            (S[18] = A))
          : (A = S[18]),
        S[19] !== O || S[20] !== A || S[21] !== w || S[22] !== W
          ? ((U = (0, a.jsx)(h.l, { ariaLabel: w, checked: O, disabled: W, onChange: A })),
            (S[19] = O),
            (S[20] = A),
            (S[21] = w),
            (S[22] = W),
            (S[23] = U))
          : (U = S[23]),
        S[24] !== U || S[25] !== y
          ? ((M = (0, a.jsx)(j.ic, { label: c, description: y, control: U })), (S[24] = U), (S[25] = y), (S[26] = M))
          : (M = S[26]),
        M
      )
    }
    var S = t("TDVu"),
      k = t("MrQ5"),
      P = t("bVeK"),
      _ = t("SGsN"),
      C = t("OWtl"),
      E = t("H5Qk")
    let N = ["alwaysAsk", "neverAsk", "disabled"],
      I = {
        alwaysAsk: {
          label: (0, E.zR)({ id: "settings.browserUse.approval.alwaysAsk.label", defaultMessage: "Always ask" }),
          description: (0, E.zR)({
            id: "settings.browserUse.historyApproval.alwaysAsk.description",
            defaultMessage: "Ask before accessing history",
          }),
        },
        neverAsk: {
          label: (0, E.zR)({ id: "settings.browserUse.approval.neverAsk.label", defaultMessage: "Always allow" }),
          description: (0, E.zR)({
            id: "settings.browserUse.historyApproval.neverAsk.description",
            defaultMessage: "Access history without asking",
          }),
        },
        disabled: {
          label: (0, E.zR)({ id: "settings.browserUse.historyApproval.disabled.label", defaultMessage: "Disable" }),
          description: (0, E.zR)({
            id: "settings.browserUse.historyApproval.disabled.description",
            defaultMessage: "Do not allow access to history",
          }),
        },
      },
      D = (0, E.zR)({
        id: "settings.browserUse.iabHistoryApproval.description",
        defaultMessage: "Choose whether ChatGPT can access your built-in browser history",
      }),
      T = (0, E.YK)({
        managed: {
          id: "settings.browserUse.historyApproval.managedDescription",
          defaultMessage: "History access is disabled by your organization",
        },
        saveError: {
          id: "settings.browserUse.historyApproval.saveError",
          defaultMessage: "Unable to save history setting",
        },
      })
    function L() {
      let e,
        s = (0, l.c)(1)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(n.A, {
              id: "settings.browserUse.historyApproval.description",
              defaultMessage: "Choose if ChatGPT asks for approval before accessing your browser's history",
            })),
            (s[0] = e))
          : (e = s[0]),
        e
      )
    }
    function R() {
      let e,
        s = (0, l.c)(1)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(n.A, { ...D })), (s[0] = e)) : (e = s[0]),
        e
      )
    }
    var F = t("bcDx"),
      O = t("zhzj"),
      W = t("jBYQ")
    function z(e) {
      let s,
        t,
        o,
        c,
        d,
        u = (0, l.c)(14),
        m = (0, g.A)(),
        p = (0, i.Ul)(W.k),
        { data: f, isLoading: b } = (0, i.Ul)(r.Rg),
        y = (0, r.pT)()
      ;(u[0] !== p
        ? ((s = p
            ? void 0
            : (0, a.jsx)(n.A, {
                id: "settings.browserUse.webMcp.unavailableDescription",
                defaultMessage: "Site tools aren't available for this account",
              })),
          (u[0] = p),
          (u[1] = s))
        : (s = u[1]),
        u[2] !== m
          ? ((t = m.formatMessage({
              id: "settings.browserUse.webMcp.ariaLabel",
              defaultMessage: "Toggle site tools by default",
            })),
            (u[2] = m),
            (u[3] = t))
          : (t = u[3]))
      let j = p && (f?.webMcpEnabled ?? !0),
        w = !p || b || y.isPending
      return (
        u[4] !== y
          ? ((o = (e) => {
              y.mutate(e)
            }),
            (u[4] = y),
            (u[5] = o))
          : (o = u[5]),
        u[6] !== t || u[7] !== j || u[8] !== w || u[9] !== o
          ? ((c = (0, a.jsx)(h.l, { ariaLabel: t, checked: j, disabled: w, onChange: o })),
            (u[6] = t),
            (u[7] = j),
            (u[8] = w),
            (u[9] = o),
            (u[10] = c))
          : (c = u[10]),
        u[11] !== s || u[12] !== c
          ? ((d = (0, a.jsx)(x.GC, { entry: v.c.siteTools, description: s, control: c })),
            (u[11] = s),
            (u[12] = c),
            (u[13] = d))
          : (d = u[13]),
        d
      )
    }
    var B = t("QyE3")
    function G(e) {
      let s,
        t,
        i,
        o = (0, l.c)(14),
        { backend: r, browserUseEnabled: c, showHistory: d, showWebMcp: u, siteSettingsRow: m } = e,
        g = void 0 === c || c,
        p = void 0 === d || d,
        h = void 0 !== u && u,
        f = null != m || (g && (p || h))
      return (
        o[0] !== r || o[1] !== g || o[2] !== f || o[3] !== p || o[4] !== h || o[5] !== m
          ? ((s = f
              ? (0, a.jsxs)(b.X, {
                  children: [
                    (0, a.jsx)(b.X.Header, {
                      title:
                        "chrome" === r
                          ? (0, a.jsx)(n.A, {
                              id: "settings.computerUse.chrome.policy.browserPermissions.title",
                              defaultMessage: "Browser permissions",
                            })
                          : (0, a.jsx)(n.A, {
                              id: "settings.browserUse.policy.browserPermissions.title",
                              defaultMessage: "Browser permissions",
                            }),
                    }),
                    (0, a.jsx)(b.X.Content, {
                      children: (0, a.jsxs)(w.t, {
                        children: [
                          m,
                          g
                            ? (0, a.jsxs)(a.Fragment, {
                                children: [
                                  p && "chrome" === r ? (0, a.jsx)(q, {}) : null,
                                  p && "iab" === r ? (0, a.jsx)(V, {}) : null,
                                  h ? (0, a.jsx)(z, { backend: r }) : null,
                                ],
                              })
                            : null,
                        ],
                      }),
                    }),
                  ],
                })
              : null),
            (o[0] = r),
            (o[1] = g),
            (o[2] = f),
            (o[3] = p),
            (o[4] = h),
            (o[5] = m),
            (o[6] = s))
          : (s = o[6]),
        o[7] !== r || o[8] !== g || o[9] !== h
          ? ((t = g
              ? (0, a.jsxs)(a.Fragment, {
                  children: [(0, a.jsx)(O.af, { backend: r, showWebMcp: h }), (0, a.jsx)(U, { backend: r })],
                })
              : null),
            (o[7] = r),
            (o[8] = g),
            (o[9] = h),
            (o[10] = t))
          : (t = o[10]),
        o[11] !== s || o[12] !== t
          ? ((i = (0, a.jsxs)(a.Fragment, { children: [s, t] })), (o[11] = s), (o[12] = t), (o[13] = i))
          : (i = o[13]),
        i
      )
    }
    function q() {
      let e,
        s,
        t = (0, l.c)(3),
        i = (0, r.yh)()
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(L, {})), (t[0] = e)) : (e = t[0]),
        t[1] !== i
          ? ((s = (0, a.jsx)(H, { backend: "chrome", description: e, writeApprovalModeMutation: i })),
            (t[1] = i),
            (t[2] = s))
          : (s = t[2]),
        s
      )
    }
    function V() {
      let e,
        s,
        t = (0, l.c)(3),
        i = (0, r.w7)()
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(R, {})), (t[0] = e)) : (e = t[0]),
        t[1] !== i
          ? ((s = (0, a.jsx)(H, { backend: "iab", description: e, writeApprovalModeMutation: i })),
            (t[1] = i),
            (t[2] = s))
          : (s = t[2]),
        s
      )
    }
    function H(e) {
      let s,
        t,
        o,
        c,
        d,
        u,
        g,
        p,
        h,
        b,
        j,
        w,
        A,
        U,
        M,
        E,
        D,
        L = (0, l.c)(52),
        { backend: R, description: O, writeApprovalModeMutation: W } = e,
        z = (0, i.gh)(C.u),
        { selectedHostId: G } = (0, y.D8)(),
        { data: q, isLoading: V } = (0, i.Ul)(r.Rg),
        { data: H, isPending: Q } = (0, i._U)(f.I2, G),
        X = "iab" === R ? q?.iabHistoryApprovalMode : q?.chromeHistoryApprovalMode
      L[0] !== G ? ((s = { failClosed: !0, hostId: G }), (L[0] = G), (L[1] = s)) : (s = L[1])
      let { data: K, isError: Z, isPending: Y } = (0, i._U)(f.b9, s)
      if (
        L[2] !== R ||
        L[3] !== O ||
        L[4] !== X ||
        L[5] !== V ||
        L[6] !== Z ||
        L[7] !== Y ||
        L[8] !== Q ||
        L[9] !== K?.requirements ||
        L[10] !== z ||
        L[11] !== G ||
        L[12] !== H ||
        L[13] !== W.isPending ||
        L[14] !== W.mutateAsync
      ) {
        let e,
          s = (function ({ backend: e, historyApprovalMode: s, requirements: t, userConfigData: a }) {
            let l = (a?.configReadSucceeded === !0 ? a.config.browser_use?.allow_history_access : void 0) !== !1,
              i = (0, m.md)(t, "iab" === e ? "iab" : "extension"),
              n = i && (0, m.s$)(t, "history"),
              o = (0, m.Bv)(t) && !n,
              r = i && (0, m.YP)(t),
              c = s
            return (
              n && l ? "neverAsk" !== s || r || (c = "alwaysAsk") : (c = "disabled"),
              {
                historyApprovalMode: s,
                effectiveHistoryApprovalMode: c,
                historyAllowed: n,
                historyEnabledByUser: l,
                isManagedOff: o,
                persistentApprovalAllowed: r,
              }
            )
          })({ backend: R, historyApprovalMode: X, requirements: K?.requirements ?? null, userConfigData: H }),
          { effectiveHistoryApprovalMode: l, historyAllowed: i, isManagedOff: f, persistentApprovalAllowed: y } = s,
          U = I[l ?? "alwaysAsk"],
          M = V || Y || Q,
          C = W.isPending
        ;((c = x.GC),
          (A = v.c.history),
          (d = f ? (0, a.jsx)(n.A, { ...T.managed }) : O),
          (o = F.UL),
          (w = f),
          (t = k.Ab),
          (p = "menuWide"),
          (h = "end"),
          (b = M || Z || C || !i))
        let E = M || Z || C || !i,
          D = f ? (0, a.jsx)(P.nr3, { className: "text-secondary" }) : null
        ;(L[27] !== U.label
          ? ((e = (0, a.jsx)("span", { className: "truncate", children: (0, a.jsx)(n.A, { ...U.label }) })),
            (L[27] = U.label),
            (L[28] = e))
          : (e = L[28]),
          L[29] !== E || L[30] !== D || L[31] !== e
            ? ((j = (0, a.jsxs)(B.vg, { className: "w-[152px]", disabled: E, children: [D, e] })),
              (L[29] = E),
              (L[30] = D),
              (L[31] = e),
              (L[32] = j))
            : (j = L[32]),
          (u = "flex flex-col"),
          (g = N.map((e) => {
            let t = I[e],
              o = e === l
            return (0, a.jsx)(
              k.ms.Item,
              {
                allowWrap: !0,
                disabled: C || (!i && "disabled" !== e) || ("neverAsk" === e && !y),
                rightIconAsset: o ? S.G : void 0,
                onSelect: () => {
                  ;(async (e) => {
                    if (!C)
                      try {
                        await (async function ({
                          scope: e,
                          hostId: s,
                          userConfigData: t,
                          policy: a,
                          nextMode: l,
                          writeMode: i,
                        }) {
                          let { historyApprovalMode: n, historyEnabledByUser: o, historyAllowed: c } = a
                          if (
                            (l !== n || !o) &&
                            (c || "disabled" === l) &&
                            ("neverAsk" !== l || a.persistentApprovalAllowed)
                          ) {
                            if ("disabled" === l)
                              return void (t?.configReadSucceeded === !0 && Object.hasOwn(t.config, "browser_use")
                                ? await (0, r.Rn)(e, s, t, { capability: "history", enabled: !1 })
                                : await i(l))
                            ;(l !== n && (await i(l)),
                              o || (await (0, r.Rn)(e, s, t, { capability: "history", enabled: !0 })))
                          }
                        })({ scope: z, hostId: G, userConfigData: H, policy: s, nextMode: e, writeMode: W.mutateAsync })
                      } catch {
                        z.get(_.Id).danger((0, a.jsx)(n.A, { ...T.saveError }), {
                          errorAnalytics: { toastId: "settings.browserUse.historyApproval.saveError" },
                        })
                      }
                  })(e)
                },
                children: (0, a.jsxs)("div", {
                  className: "flex min-w-0 flex-col gap-0.5",
                  children: [
                    (0, a.jsx)("span", { className: "truncate", children: (0, a.jsx)(n.A, { ...t.label }) }),
                    (0, a.jsx)("span", {
                      className: "truncate text-sm text-secondary",
                      children: (0, a.jsx)(n.A, { ...t.description }),
                    }),
                  ],
                }),
              },
              e,
            )
          })),
          (L[2] = R),
          (L[3] = O),
          (L[4] = X),
          (L[5] = V),
          (L[6] = Z),
          (L[7] = Y),
          (L[8] = Q),
          (L[9] = K?.requirements),
          (L[10] = z),
          (L[11] = G),
          (L[12] = H),
          (L[13] = W.isPending),
          (L[14] = W.mutateAsync),
          (L[15] = t),
          (L[16] = o),
          (L[17] = c),
          (L[18] = d),
          (L[19] = u),
          (L[20] = g),
          (L[21] = p),
          (L[22] = h),
          (L[23] = b),
          (L[24] = j),
          (L[25] = w),
          (L[26] = A))
      } else
        ((t = L[15]),
          (o = L[16]),
          (c = L[17]),
          (d = L[18]),
          (u = L[19]),
          (g = L[20]),
          (p = L[21]),
          (h = L[22]),
          (b = L[23]),
          (j = L[24]),
          (w = L[25]),
          (A = L[26]))
      return (
        L[33] !== u || L[34] !== g
          ? ((U = (0, a.jsx)("div", { className: u, children: g })), (L[33] = u), (L[34] = g), (L[35] = U))
          : (U = L[35]),
        L[36] !== t || L[37] !== U || L[38] !== p || L[39] !== h || L[40] !== b || L[41] !== j
          ? ((M = (0, a.jsx)(t, { contentWidth: p, align: h, disabled: b, triggerButton: j, children: U })),
            (L[36] = t),
            (L[37] = U),
            (L[38] = p),
            (L[39] = h),
            (L[40] = b),
            (L[41] = j),
            (L[42] = M))
          : (M = L[42]),
        L[43] !== o || L[44] !== M || L[45] !== w
          ? ((E = (0, a.jsx)(o, { managed: w, children: M })), (L[43] = o), (L[44] = M), (L[45] = w), (L[46] = E))
          : (E = L[46]),
        L[47] !== c || L[48] !== d || L[49] !== E || L[50] !== A
          ? ((D = (0, a.jsx)(c, { entry: A, description: d, control: E })),
            (L[47] = c),
            (L[48] = d),
            (L[49] = E),
            (L[50] = A),
            (L[51] = D))
          : (D = L[51]),
        D
      )
    }
    var Q = t("I7Ou")
    function X(e) {
      let s,
        t,
        d,
        u = (0, l.c)(18),
        { backend: m, browserUseEnabled: g, showHistory: p, showWebMcp: h, siteSettingsRow: f } = e,
        x = void 0 === g || g,
        j = void 0 === p || p,
        A = void 0 !== h && h,
        { selectedHostId: v } = (0, y.D8)(),
        M = (0, i._U)(r.F1, v)
      if ("loading" === M) {
        let e
        return (
          u[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(Q.u, { children: (0, a.jsx)(n.A, { ...c.i.loading }) })), (u[0] = e))
            : (e = u[0]),
          e
        )
      }
      if ("error" === M) {
        let e
        return (
          u[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(o.W, { layout: "settings-row", children: (0, a.jsx)(n.A, { ...c.i.loadError }) })),
              (u[1] = e))
            : (e = u[1]),
          e
        )
      }
      if ("supported" === M) {
        let e
        return (
          u[2] !== m || u[3] !== x || u[4] !== j || u[5] !== A || u[6] !== f
            ? ((e = (0, a.jsx)(G, {
                backend: m,
                browserUseEnabled: x,
                showHistory: j,
                showWebMcp: A,
                siteSettingsRow: f,
              })),
              (u[2] = m),
              (u[3] = x),
              (u[4] = j),
              (u[5] = A),
              (u[6] = f),
              (u[7] = e))
            : (e = u[7]),
          e
        )
      }
      return (
        u[8] !== m || u[9] !== x || u[10] !== A || u[11] !== f
          ? ((s =
              null != f || (x && A)
                ? (0, a.jsxs)(b.X, {
                    children: [
                      (0, a.jsx)(b.X.Header, {
                        title:
                          "chrome" === m
                            ? (0, a.jsx)(n.A, {
                                id: "settings.computerUse.chrome.permissions.title",
                                defaultMessage: "Permissions",
                              })
                            : (0, a.jsx)(n.A, {
                                id: "settings.browserUse.permissions.title",
                                defaultMessage: "Permissions",
                              }),
                      }),
                      (0, a.jsx)(b.X.Content, {
                        children: (0, a.jsxs)(w.t, { children: [f, x && A ? (0, a.jsx)(z, { backend: m }) : null] }),
                      }),
                    ],
                  })
                : null),
            (u[8] = m),
            (u[9] = x),
            (u[10] = A),
            (u[11] = f),
            (u[12] = s))
          : (s = u[12]),
        u[13] !== x ? ((t = x ? (0, a.jsx)(U, {}) : null), (u[13] = x), (u[14] = t)) : (t = u[14]),
        u[15] !== s || u[16] !== t
          ? ((d = (0, a.jsxs)(a.Fragment, { children: [s, t] })), (u[15] = s), (u[16] = t), (u[17] = d))
          : (d = u[17]),
        d
      )
    }
  },
  qUZq(e, s, t) {
    var a = t("LZjH"),
      l = t("meUz"),
      i = t("RHhA")
    function n(e) {
      switch (e) {
        case "macOS":
        case "linux":
          return ["chrome"]
        case "windows":
          return ["chrome", "edge"]
      }
    }
    t.d(
      s,
      {},
      {
        BT: function (e, s) {
          let t = (0, i.t)(),
            a = [l.DVx.chrome]
          return (
            t === l.x1u.Dev
              ? a.unshift(l.DVx.chromeDev)
              : l.x1u.isInternal(t) && a.unshift(l.DVx.chromeInternal, l.DVx.chromeDev),
            s && (a = [l.DVx.browser]),
            a.map((s) => e.find(({ plugin: e }) => e.id === s)).find((e) => null != e) ?? null
          )
        },
        N8: function ({ isInstalled: e, isLoading: s, storeUrl: t }) {
          return s ? null : e ? "manage" : null == t ? null : "install"
        },
        ju: n,
        mV: function (e, s) {
          let t = n(s)
          return Object.keys(a.Ypn)
            .filter(a.rUV)
            .filter((s) => !t.includes(s) && e?.includes(s) === !0)
        },
      },
    )
  },
  WRcv(e, s, t) {
    t.d(s, { B: () => b, C: () => x })
    var a = t("fo2r"),
      l = t.p + "assets/microsoft-excel-large.b760a00d05.png",
      i = t.p + "assets/microsoft-powerpoint-large.58328e77d1.png",
      n = t.p + "assets/microsoft-word-large.62e4aa6518.png",
      o = t("wLMK"),
      r = t("XYHU"),
      c = t("BA9i"),
      d = t("Epxj"),
      u = t("ueue"),
      m = t("OWtl"),
      g = t("jBHQ"),
      p = t("m213"),
      h = t("tgIT")
    let f = [
      {
        description: h.m.microsoftExcelDescription,
        disableTooltip: h.m.microsoftExcelDisableTooltip,
        enableTooltip: h.m.microsoftExcelEnableTooltip,
        entry: { section: "computer-use", id: "microsoft-excel-document-control-app", title: h.m.microsoftExcel },
        icon: l,
        matchesPlugin: c.V0,
        toggleAriaLabel: h.m.microsoftExcelToggleAria,
      },
      {
        description: h.m.microsoftPowerPointDescription,
        disableTooltip: h.m.microsoftPowerPointDisableTooltip,
        enableTooltip: h.m.microsoftPowerPointEnableTooltip,
        entry: {
          section: "computer-use",
          id: "microsoft-powerpoint-document-control-app",
          title: h.m.microsoftPowerPoint,
        },
        icon: i,
        matchesPlugin: c.ho,
        requiresPowerPointGate: !0,
        toggleAriaLabel: h.m.microsoftPowerPointToggleAria,
      },
      {
        description: h.m.microsoftWordDescription,
        disableTooltip: h.m.microsoftWordDisableTooltip,
        enableTooltip: h.m.microsoftWordEnableTooltip,
        entry: { section: "computer-use", id: "microsoft-word-document-control-app", title: h.m.microsoftWord },
        icon: n,
        matchesPlugin: c._c,
        toggleAriaLabel: h.m.microsoftWordToggleAria,
      },
    ]
    function x({ aliasesEnabled: e, platform: s, plugins: t, powerPointEnabled: a }) {
      return e && ("macOS" === s || "windows" === s)
        ? f.flatMap((e) => {
            if (e.requiresPowerPointGate && !a) return []
            let s = t.find(e.matchesPlugin)
            return null == s ? [] : [{ ...e, plugin: s }]
          })
        : []
    }
    let b = (0, a.i1)(m.u, ({ hostId: e, computerUse: s, externalBrowserUse: t }, { get: a }) => {
      let l = a(g.P, c.J4)
      if (!l) return []
      let i = a(d.qF, { accountId: null, cacheOnly: !0, hostId: e, roots: [] }),
        n = a(u.WY, e)
      return i.isError || n.isError
        ? []
        : x({
            aliasesEnabled: l,
            platform: (0, r.tR)(a(o.V, { enabled: !1 }).data?.platform),
            plugins: (0, p.W)({
              installedPlugins: i.data,
              localPlugins: n.data,
              computerUse: s,
              externalBrowserUse: t,
              messages: !1,
            }),
            powerPointEnabled: a(g.P, c.tN),
          }).map(({ entry: e }) => e)
    })
  },
  m213(e, s, t) {
    var a = t("i5ac"),
      l = t.n(a),
      i = t("ueue"),
      n = t("RHhA")
    t.d(
      s,
      {},
      {
        W: function ({ installedPlugins: e, localPlugins: s, computerUse: t, externalBrowserUse: a, messages: o }) {
          return (0, i.PM)({
            plugins: (0, i.Qc)({
              buildFlavor: (0, n.t)(),
              plugins: l()([...(e ?? []), ...(s ?? [])], ({ plugin: e }) => e.id),
            }),
            isComputerUseAvailable: t,
            isExternalBrowserUseAvailable: a,
            isInAppBrowserUseAvailable: !1,
            isMessagesAvailable: o,
          })
        },
      },
    )
  },
  PmQt(e, s, t) {
    var a = t("fo2r"),
      l = t("H5Qk"),
      i = t("NYUO"),
      n = t("wLMK"),
      o = t("OWtl"),
      r = t("dWmd"),
      c = t("DDOY"),
      d = t("tgIT"),
      u = t("PzrE")
    let m = [
        { value: "foregroundClicks", label: d.m.foregroundClickSounds },
        { value: "foregroundAndBackgroundClicks", label: d.m.foregroundAndBackgroundClickSounds },
        { value: "off", label: d.m.noClickSounds },
      ],
      g = { section: "computer-use", id: "computer-use-always-allowed-apps", title: d.m.alwaysAllowedApps },
      p = {
        section: "computer-use",
        id: "computer-use-locked-use",
        title: (0, l.zR)({ id: "settings.computerUse.backgroundAuth.label", defaultMessage: "Locked use" }),
        description: (0, l.zR)({
          id: "settings.computerUse.backgroundAuth.description",
          defaultMessage: "Let ChatGPT use your Mac when it's locked. <a>Learn more</a>",
        }),
        descriptionSearchValues: { a: c.hr },
      }
    function h(e) {
      let s = m.find((s) => s.value === e)
      return {
        section: "computer-use",
        id: "computer-use-sound-mode",
        title: s?.label ?? d.m.foregroundClickSounds,
        options: m.map(({ label: e }) => e),
      }
    }
    let f = (0, a.i1)(o.u, (e, { get: s }) => {
      let t = [g, ...s(u.V5, e)],
        a = s(r.XF, { enabled: !1 }).data
      return (
        null != a && t.push(h(a)),
        s(n.V, { enabled: !1 }).data?.platform === "darwin" &&
          s(i.i, e) &&
          s(r.WP, { enabled: !1 }).data?.enabled != null &&
          t.push(p),
        t
      )
    })
    t.d(s, {}, { FJ: p, JA: m, Re: f, cZ: h, vO: g })
  },
  tgIT(e, s, t) {
    let a = (0, t("H5Qk").YK)({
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
    t.d(s, {}, { m: a })
  },
  uVih(e, s, t) {
    t.d(s, { ComputerUseSettings: () => e0 })
    var a = t("alUj"),
      l = t("niyd"),
      i = t("TDVu")
    let n = (0, t("xvF4").a)({
      name: "sidebar-light-28",
      canvas: {
        width: 28,
        height: 28,
        viewBox: "0 0 28 28",
        frame: { x: 0, y: 0, width: 28, height: 28 },
        inkBounds: { x: 2.669922, y: 4.128906, width: 22.660156, height: 19.743164 },
        visualBounds: { x: 2.669922, y: 4.128906, width: 22.660156, height: 19.743164 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.669922, y: 4.128906, width: 22.660156, height: 19.743164 },
        center: { x: 14, y: 14.000488 },
        insets: { top: 4.128906, right: 2.669922, bottom: 4.12793, left: 2.669922 },
        anchors: { frame: { x: 14, y: 14 }, ink: { x: 14, y: 14.000488 }, foreground: { x: 14, y: 14.000488 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M20.49688 4.13438c2.66875 0 4.83437 2.16562 4.83437 4.83437v10.08438c0 2.64687-2.16562 4.8125-4.83437 4.8125h-12.99375c-2.66876 0-4.83438-2.16563-4.83438-4.8125v-10.08438c0-2.66875 2.16562-4.83437 4.83438-4.83437h12.99375zM11.33125 22.20313h9.16563c1.75 0 3.17187-1.4 3.17187-3.15v-10.08438c0-1.75-1.42187-3.17187-3.17187-3.17187h-9.16563v16.40625zM7.50313 5.79688c-1.75 0-3.17188 1.42187-3.17188 3.17187v10.08438c0 1.75 1.42188 3.15 3.17188 3.15h2.16562v-16.40625h-2.16562z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var o = t("D8DZ"),
      r = t("Qj3r"),
      c = t("wBBm"),
      d = t("LZjH"),
      u = t("on57"),
      m = t("fo2r"),
      g = t("meUz"),
      p = t("Haiv"),
      h = t("AApV"),
      f = t("Uokk"),
      x = t("VsZQ"),
      b = t("To5n"),
      y = t("IBgA"),
      j = t("HUHI"),
      w = t("usf5"),
      A = t("oSZg"),
      v = t("aTcy"),
      U = t("ygO2"),
      M = t("fUne"),
      S = t("mUDD"),
      k = t("MrQ5"),
      P = t("Ot7V"),
      _ = t("HOLv"),
      C = t("evwP"),
      E = t("SGsN"),
      N = t("F0xz"),
      I = t("NYUO"),
      D = t("IIEq"),
      T = t("jWaO"),
      L = t("eP0O"),
      R = t("rO8L"),
      F = t("Vyeu"),
      O = t("wwME"),
      W = (e) =>
        (0, a.jsx)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("path", {
            d: "M9 3H19C20.1046 3 21 3.89543 21 5V16C21 17.1046 20.1046 18 19 18H15V19C15 20.6569 13.6569 22 12 22C10.3431 22 9 20.6569 9 19V18H5C3.89543 18 3 17.1046 3 16V13H4C5.65685 13 7 11.6569 7 10C7 8.34315 5.65685 7 4 7H3V5C3 3.89543 3.89543 3 5 3H9Z",
            fill: "white",
            stroke: "#8E8E93",
            strokeWidth: 2,
            strokeLinejoin: "round",
          }),
        }),
      z = t("WXrt"),
      B = t("mwiM"),
      G = t("NFKX"),
      q = t("BA9i"),
      V = t("Epxj"),
      H = t("ueue"),
      Q = t("GaA7"),
      X = t("OWtl"),
      K = t("dWmd"),
      Z = t("KHWn")
    function Y(e) {
      let s,
        t,
        i,
        n = (0, l.c)(7),
        { computerImageDataUrl: o, lockImageDataUrl: r } = e
      return (
        n[0] !== o
          ? ((s = (0, a.jsx)("img", {
              alt: "",
              className: "absolute top-0 left-1 h-[53px] w-[53px] object-contain",
              draggable: !1,
              src: o,
            })),
            (n[0] = o),
            (n[1] = s))
          : (s = n[1]),
        n[2] !== r
          ? ((t = (0, a.jsx)("img", {
              alt: "",
              className: "absolute right-0 bottom-0 h-[33px] w-[27px] object-contain",
              draggable: !1,
              src: r,
            })),
            (n[2] = r),
            (n[3] = t))
          : (t = n[3]),
        n[4] !== s || n[5] !== t
          ? ((i = (0, a.jsxs)("span", {
              className: "relative inline-block h-[57px] w-[62px] shrink-0",
              children: [s, t],
            })),
            (n[4] = s),
            (n[5] = t),
            (n[6] = i))
          : (i = n[6]),
        i
      )
    }
    var $ = t("RxZZ"),
      J = t("jxU8"),
      ee = t("bNRj"),
      es = t("qUZq"),
      et = t("UtcH"),
      ea = t("tgIT")
    function el(e) {
      let s,
        t,
        i,
        n = (0, l.c)(6),
        { current: o } = e,
        r = (0, b.Zp)()
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(f.A, { ...ea.m.computerUse })), (n[0] = s))
          : (s = n[0]),
        n[1] !== r
          ? ((t = [{ id: "computer-use", label: s, onClick: () => void r("/settings/computer-use") }]),
            (n[1] = r),
            (n[2] = t))
          : (t = n[2]),
        n[3] !== o || n[4] !== t
          ? ((i = (0, a.jsx)(et.V, { ancestors: t, current: o })), (n[3] = o), (n[4] = t), (n[5] = i))
          : (i = n[5]),
        i
      )
    }
    var ei = t("PzrE"),
      en = t("bVeK"),
      eo = t("pO0d"),
      er = t("BSnr"),
      ec = t("I7Ou"),
      ed = t("AWNZ"),
      eu = t("ZEx5")
    function em(e) {
      let s,
        t,
        i,
        n,
        o,
        r,
        c,
        d,
        u,
        m,
        g,
        p,
        h,
        x = (0, l.c)(35),
        { chat: b, permission: y, readAccessPolicy: j, isRemoving: w, onClose: A, onRemove: v } = e,
        k = void 0 === j ? "askPerChat" : j
      x[0] !== k
        ? ((s =
            "askPerChat" === k
              ? (0, a.jsx)(f.A, {
                  id: "settings.computerUse.messages.readAccess.removeDialog.subtitle",
                  defaultMessage: "ChatGPT will ask before using messages from this chat",
                })
              : (0, a.jsx)(f.A, {
                  id: "settings.computerUse.messages.readAccess.removeDialog.allowSubtitle",
                  defaultMessage: "ChatGPT will be able to read this chat without asking",
                })),
          (x[0] = k),
          (x[1] = s))
        : (s = x[1])
      let P = s,
        _ = null != b
      return (
        x[2] !== A
          ? ((t = (e) => {
              e || A()
            }),
            (x[2] = A),
            (x[3] = t))
          : (t = x[3]),
        x[4] !== b || x[5] !== w || x[6] !== v
          ? ((i = (e) => {
              ;(e.preventDefault(), null == b || w || v(b.chatGUID))
            }),
            (x[4] = b),
            (x[5] = w),
            (x[6] = v),
            (x[7] = i))
          : (i = x[7]),
        x[8] !== b?.displayName || x[9] !== y
          ? ((n = (0, a.jsx)(M.L3, {
              asChild: !0,
              children: (0, a.jsx)("span", {
                children:
                  "read" === y
                    ? (0, a.jsx)(f.A, {
                        id: "settings.computerUse.messages.readAccess.removeDialog.title",
                        defaultMessage: "Remove saved read permission for \u201C{displayName}\u201D?",
                        values: { displayName: b?.displayName ?? "" },
                      })
                    : (0, a.jsx)(f.A, {
                        id: "settings.computerUse.messages.allowedChats.removeDialog.title",
                        defaultMessage: "Remove saved send permission for \u201C{displayName}\u201D?",
                        values: { displayName: b?.displayName ?? "" },
                      }),
              }),
            })),
            (x[8] = b?.displayName),
            (x[9] = y),
            (x[10] = n))
          : (n = x[10]),
        x[11] !== y || x[12] !== P
          ? ((o = (0, a.jsx)(M.rr, {
              asChild: !0,
              children: (0, a.jsx)("span", {
                children:
                  "read" === y
                    ? P
                    : (0, a.jsx)(f.A, {
                        id: "settings.computerUse.messages.allowedChats.removeDialog.subtitle",
                        defaultMessage: "ChatGPT will ask before sending messages to this chat",
                      }),
              }),
            })),
            (x[11] = y),
            (x[12] = P),
            (x[13] = o))
          : (o = x[13]),
        x[14] !== n || x[15] !== o
          ? ((r = (0, a.jsx)(S.OO, {
              children: (0, a.jsx)(S.c7, { titleClassName: "break-words pe-8", title: n, subtitle: o }),
            })),
            (x[14] = n),
            (x[15] = o),
            (x[16] = r))
          : (r = x[16]),
        x[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.removePermissionDialog.cancel",
              defaultMessage: "Cancel",
            })),
            (x[17] = c))
          : (c = x[17]),
        x[18] !== w || x[19] !== A
          ? ((d = (0, a.jsx)(U.$, { color: "ghost", disabled: w, onClick: A, type: "button", children: c })),
            (x[18] = w),
            (x[19] = A),
            (x[20] = d))
          : (d = x[20]),
        x[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.removePermissionDialog.confirm",
              defaultMessage: "Remove",
            })),
            (x[21] = u))
          : (u = x[21]),
        x[22] !== w
          ? ((m = (0, a.jsx)(U.$, { color: "danger", loading: w, type: "submit", children: u })),
            (x[22] = w),
            (x[23] = m))
          : (m = x[23]),
        x[24] !== d || x[25] !== m
          ? ((g = (0, a.jsx)(S.OO, { children: (0, a.jsxs)(S.Es, { children: [d, m] }) })),
            (x[24] = d),
            (x[25] = m),
            (x[26] = g))
          : (g = x[26]),
        x[27] !== g || x[28] !== i || x[29] !== r
          ? ((p = (0, a.jsxs)(S.R4, { as: "form", onSubmit: i, children: [r, g] })),
            (x[27] = g),
            (x[28] = i),
            (x[29] = r),
            (x[30] = p))
          : (p = x[30]),
        x[31] !== p || x[32] !== _ || x[33] !== t
          ? ((h = (0, a.jsx)(M.lG, {
              open: _,
              onOpenChange: t,
              dialogCloseClassName: "rtl:start-auto rtl:end-4",
              size: "compact",
              children: p,
            })),
            (x[31] = p),
            (x[32] = _),
            (x[33] = t),
            (x[34] = h))
          : (h = x[34]),
        h
      )
    }
    var eg = t("QyE3"),
      ep = t("V6y6"),
      eh = t("vmPg"),
      ef = t("H5Qk"),
      ex = t("ZZgR"),
      eb = t("Lhpx"),
      ey = t("nzx4"),
      ej = t("zLIa"),
      ew = t("v2mk"),
      eA = t("rvFo"),
      ev = t("GEsy")
    function eU(e) {
      let s,
        t = (0, l.c)(2),
        { decision: i } = e,
        n = eM[i]
      return (t[0] !== n ? ((s = (0, a.jsx)(f.A, { ...n })), (t[0] = n), (t[1] = s)) : (s = t[1]), s)
    }
    let eM = (0, ef.YK)({
      alwaysAllow: { id: "settings.computerUse.messages.readAccess.alwaysAllow", defaultMessage: "Always allow" },
      ask: { id: "settings.computerUse.messages.readAccess.ask", defaultMessage: "Always ask" },
      alwaysDeny: { id: "settings.computerUse.messages.readAccess.alwaysDeny", defaultMessage: "Never allow" },
    })
    function eS(e) {
      let s,
        t,
        i,
        n,
        o,
        r,
        c = (0, l.c)(15),
        { defaultOpen: d, disabled: u, savedChats: m, isSaving: g, onAdd: p, triggerLabel: f } = e,
        [x, b] = (0, h.useState)(void 0 !== d && d)
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, a.jsx)(en.xFs, {})), (c[0] = s)) : (s = c[0]),
        c[1] !== u || c[2] !== f
          ? ((t = (0, a.jsxs)(U.$, { color: "secondary", disabled: u, size: "toolbar", children: [s, f] })),
            (c[1] = u),
            (c[2] = f),
            (c[3] = t))
          : (t = c[3]),
        c[4] !== p ? ((i = (e, s) => p(e, s, () => b(!1))), (c[4] = p), (c[5] = i)) : (i = c[5]),
        c[6] === Symbol.for("react.memo_cache_sentinel") ? ((n = () => b(!1)), (c[6] = n)) : (n = c[6]),
        c[7] !== g || c[8] !== m || c[9] !== i
          ? ((o = (0, a.jsx)(ek, { savedChats: m, isSaving: g, onAdd: i, onCancel: n })),
            (c[7] = g),
            (c[8] = m),
            (c[9] = i),
            (c[10] = o))
          : (o = c[10]),
        c[11] !== x || c[12] !== t || c[13] !== o
          ? ((r = (0, a.jsx)(M.lG, {
              open: x,
              onOpenChange: b,
              contentOverflow: "visible",
              size: "compact",
              triggerContent: t,
              children: o,
            })),
            (c[11] = x),
            (c[12] = t),
            (c[13] = o),
            (c[14] = r))
          : (r = c[14]),
        r
      )
    }
    function ek(e) {
      let s,
        t,
        i,
        n,
        o,
        c,
        d,
        u,
        m,
        g,
        p,
        b,
        y,
        j,
        w,
        A,
        v,
        P,
        _,
        C,
        E,
        N,
        I,
        D,
        T,
        L,
        R,
        F,
        O,
        W,
        z,
        B,
        G,
        q,
        V,
        H,
        Q,
        X,
        Z,
        Y,
        $,
        J,
        ee,
        es,
        et,
        ea = (0, l.c)(124),
        { savedChats: el, isSaving: ei, onAdd: en, onCancel: eo } = e,
        er = (0, x.A)(),
        ec = (0, ep.jE)(),
        ed = (0, h.useId)(),
        eu = (0, h.useId)(),
        em = (0, h.useRef)(null),
        [ef, eM] = (0, h.useState)(null),
        [eS, ek] = (0, h.useState)(""),
        [eI, eD] = (0, h.useState)(0),
        [eT, eL] = (0, h.useState)(!1),
        [eR, eF] = (0, h.useState)(),
        [eO, eW] = (0, h.useState)("ask")
      ea[0] !== eS ? ((s = eS.trim()), (ea[0] = eS), (ea[1] = s)) : (s = ea[1])
      let ez = s,
        eB = eT && null == eR && "" !== ez,
        eG = (0, ev.o)(ez, 200)
      ea[2] !== eG || ea[3] !== eI
        ? ((t = ["messages-chat-search", { query: eG, searchSessionId: eI }]), (ea[2] = eG), (ea[3] = eI), (ea[4] = t))
        : (t = ea[4])
      let eq = t
      ea[5] !== eG
        ? ((i = (e) => {
            let { signal: s } = e
            return (0, K.yk)(eG, s)
          }),
          (ea[5] = eG),
          (ea[6] = i))
        : (i = ea[6])
      let eV = null == eR && "" !== ez && ez === eG
      ;(ea[7] !== eI
        ? ((n = (e, s) => (s?.queryKey[1].searchSessionId === eI ? e : void 0)), (ea[7] = eI), (ea[8] = n))
        : (n = ea[8]),
        ea[9] !== eq || ea[10] !== i || ea[11] !== eV || ea[12] !== n
          ? ((o = {
              queryKey: eq,
              queryFn: i,
              enabled: eV,
              placeholderData: n,
              staleTime: eA.D.ONE_MINUTE,
              gcTime: 0,
              retry: !1,
              refetchOnWindowFocus: !1,
            }),
            (ea[9] = eq),
            (ea[10] = i),
            (ea[11] = eV),
            (ea[12] = n),
            (ea[13] = o))
          : (o = ea[13]))
      let { data: eH, isError: eQ, isPending: eX, isFetching: eK, refetch: eZ } = (0, r.I)(o),
        eY = eH?.status === "ready" ? eH.chats : void 0
      ea[14] !== eH?.status || ea[15] !== eQ
        ? ((c = eQ || (0, ew.E)(eH?.status, "permissions_pending", "permissions_required")),
          (ea[14] = eH?.status),
          (ea[15] = eQ),
          (ea[16] = c))
        : (c = ea[16])
      let e$ = c
      if (eX) {
        let e
        ;(ea[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.chatSearch.searching",
              defaultMessage: "Searching chats\u2026",
            })),
            (ea[17] = e))
          : (e = ea[17]),
          (d = e))
      } else if (eQ || null == eH) {
        let e
        ;(ea[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.chatSearch.error",
              defaultMessage: "Unable to search chats",
            })),
            (ea[18] = e))
          : (e = ea[18]),
          (d = e))
      } else if ("permissions_pending" === eH.status) {
        let e
        ;(ea[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.chatSearch.permissionsPending",
              defaultMessage: "Finish Messages permission setup, then try again",
            })),
            (ea[19] = e))
          : (e = ea[19]),
          (d = e))
      } else if ("permissions_required" === eH.status) {
        let e
        ;(ea[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.chatSearch.permissionsRequired",
              defaultMessage: "Allow Messages permissions to search chats",
            })),
            (ea[20] = e))
          : (e = ea[20]),
          (d = e))
      } else if (eY?.length === 0) {
        let e
        ;(ea[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.chatSearch.empty",
              defaultMessage: "No chats found",
            })),
            (ea[21] = e))
          : (e = ea[21]),
          (d = e))
      }
      ;(ea[22] !== eO || ea[23] !== ei || ea[24] !== en || ea[25] !== eR
        ? ((u = (e) => {
            ;(e.preventDefault(), null == eR || ei || en(eR, eO))
          }),
          (ea[22] = eO),
          (ea[23] = ei),
          (ea[24] = en),
          (ea[25] = eR),
          (ea[26] = u))
        : (u = ea[26]),
        ea[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(M.L3, {
              asChild: !0,
              children: (0, a.jsx)("span", {
                children: (0, a.jsx)(f.A, {
                  id: "settings.computerUse.messages.readAccess.addDialog.title",
                  defaultMessage: "Add a chat",
                }),
              }),
            })),
            (ea[27] = m))
          : (m = ea[27]),
        ea[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, a.jsx)(S.OO, {
              children: (0, a.jsx)(S.c7, {
                className: "select-none",
                title: m,
                subtitle: (0, a.jsx)(M.rr, {
                  asChild: !0,
                  children: (0, a.jsx)("span", {
                    children: (0, a.jsx)(f.A, {
                      id: "settings.computerUse.messages.readAccess.addDialog.description",
                      defaultMessage:
                        "Choose whether ChatGPT can use messages from a specific chat to respond to your requests",
                    }),
                  }),
                }),
              }),
            })),
            (ea[28] = g))
          : (g = ea[28]),
        ea[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)("span", {
              className: "text-sm font-medium select-none",
              children: (0, a.jsx)(f.A, { ...eN.chatLabel }),
            })),
            (ea[29] = p))
          : (p = ea[29]),
        ea[30] !== er ? ((b = er.formatMessage(eN.chatLabel)), (ea[30] = er), (ea[31] = b)) : (b = ea[31]),
        ea[32] !== er
          ? ((y = er.formatMessage({
              id: "settings.computerUse.messages.chatSearch.placeholder",
              defaultMessage: "Search chats",
            })),
            (ea[32] = er),
            (ea[33] = y))
          : (y = ea[33]))
      let eJ = eR?.displayName ?? eS
      ;(ea[34] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = () => eL(!0)), (w = () => eL(!0)), (ea[34] = j), (ea[35] = w))
        : ((j = ea[34]), (w = ea[35])),
        ea[36] !== eR
          ? ((A = (e) => {
              ;("ArrowDown" === e.key && eL(!0), null != eR && "Enter" === e.key && e.stopPropagation())
            }),
            (ea[36] = eR),
            (ea[37] = A))
          : (A = ea[37]),
        ea[38] !== eG || ea[39] !== ec || ea[40] !== eq || ea[41] !== ez
          ? ((v = (e) => {
              ;(e.trim() !== eG && ec.cancelQueries({ queryKey: eq, exact: !0 }),
                "" === e.trim() && "" !== ez && eD(eE),
                ek(e),
                eL(!0),
                eF(void 0))
            }),
            (ea[38] = eG),
            (ea[39] = ec),
            (ea[40] = eq),
            (ea[41] = ez),
            (ea[42] = v))
          : (v = ea[42]),
        ea[43] !== eB ? ((P = (0, a.jsx)(ej.pd, { "aria-expanded": eB })), (ea[43] = eB), (ea[44] = P)) : (P = ea[44]),
        ea[45] !== ei || ea[46] !== eB || ea[47] !== y || ea[48] !== eJ || ea[49] !== A || ea[50] !== v || ea[51] !== P
          ? ((_ = (0, a.jsx)(ey.dT, {
              asChild: !0,
              children: (0, a.jsx)(eh.uB.Input, {
                ref: em,
                asChild: !0,
                "aria-expanded": eB,
                autoFocus: !0,
                disabled: ei,
                placeholder: y,
                value: eJ,
                onClick: j,
                onFocus: w,
                onKeyDown: A,
                onValueChange: v,
                children: P,
              }),
            })),
            (ea[45] = ei),
            (ea[46] = eB),
            (ea[47] = y),
            (ea[48] = eJ),
            (ea[49] = A),
            (ea[50] = v),
            (ea[51] = P),
            (ea[52] = _))
          : (_ = ea[52]),
        ea[53] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = { maxHeight: (0, eb.J1)("list", "var(--radix-popover-content-available-height)") }), (ea[53] = C))
          : (C = ea[53]),
        ea[54] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (e) => {
              e.target === em.current && e.preventDefault()
            }),
            (ea[54] = E))
          : (E = ea[54]),
        ea[55] !== eY || ea[56] !== eQ || ea[57] !== ei || ea[58] !== ec || ea[59] !== eq || ea[60] !== el
          ? ((N = eQ
              ? null
              : eY?.map((e) =>
                  (0, a.jsx)(
                    ex.G.Item,
                    {
                      disabled: ei,
                      tooltipText: e.displayName,
                      tooltipOpenWhen: "trigger-overflows",
                      value: e.chatGUID,
                      onMouseDown: eP,
                      onSelect: () => {
                        ;(ec.cancelQueries({ queryKey: eq, exact: !0 }),
                          eF(e),
                          eW(el?.find((s) => s.chatGUID === e.chatGUID)?.decision ?? "ask"))
                      },
                      children: e.displayName,
                    },
                    e.chatGUID,
                  ),
                )),
            (ea[55] = eY),
            (ea[56] = eQ),
            (ea[57] = ei),
            (ea[58] = ec),
            (ea[59] = eq),
            (ea[60] = el),
            (ea[61] = N))
          : (N = ea[61]),
        ea[62] !== d
          ? ((I = null != d ? (0, a.jsx)(k.ms.Message, { compact: !0, role: "status", children: d }) : null),
            (ea[62] = d),
            (ea[63] = I))
          : (I = ea[63]),
        ea[64] !== e$ || ea[65] !== eK || ea[66] !== eZ
          ? ((D =
              e$ && !eK
                ? (0, a.jsx)(ex.G.Action, {
                    onClick: () => void eZ(),
                    children: (0, a.jsx)(f.A, {
                      id: "settings.computerUse.messages.chatSearch.retry",
                      defaultMessage: "Try again",
                    }),
                  })
                : null),
            (ea[64] = e$),
            (ea[65] = eK),
            (ea[66] = eZ),
            (ea[67] = D))
          : (D = ea[67]),
        ea[68] !== eK || ea[69] !== N || ea[70] !== I || ea[71] !== D
          ? ((T = (0, a.jsxs)(ex.G.List, { "aria-busy": eK, children: [N, I, D] })),
            (ea[68] = eK),
            (ea[69] = N),
            (ea[70] = I),
            (ea[71] = D),
            (ea[72] = T))
          : (T = ea[72]),
        ea[73] !== ef || ea[74] !== T
          ? ((L = (0, a.jsx)(ey.hl, {
              portalContainer: ef,
              role: "presentation",
              size: "anchor",
              variant: "menu",
              style: C,
              onOpenAutoFocus: eC,
              onCloseAutoFocus: e_,
              onInteractOutside: E,
              children: T,
            })),
            (ea[73] = ef),
            (ea[74] = T),
            (ea[75] = L))
          : (L = ea[75]),
        ea[76] !== b || ea[77] !== _ || ea[78] !== L
          ? ((R = (0, a.jsxs)(ex.G.Root, { label: b, children: [_, L] })),
            (ea[76] = b),
            (ea[77] = _),
            (ea[78] = L),
            (ea[79] = R))
          : (R = ea[79]),
        ea[80] !== eB || ea[81] !== R
          ? ((F = (0, a.jsxs)("div", {
              ref: eM,
              className: "flex flex-col gap-1.5",
              children: [p, (0, a.jsx)(ey.AM, { modal: !1, open: eB, onOpenChange: eL, children: R })],
            })),
            (ea[80] = eB),
            (ea[81] = R),
            (ea[82] = F))
          : (F = ea[82]),
        ea[83] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.readAccess.addDialog.access",
              defaultMessage: "Read access",
            })),
            (ea[83] = O))
          : (O = ea[83]),
        ea[84] !== ed
          ? ((W = (0, a.jsx)("span", { id: ed, className: "text-sm font-medium select-none", children: O })),
            (ea[84] = ed),
            (ea[85] = W))
          : (W = ea[85]))
      let e0 = `${ed} ${eu}`
      ;(ea[86] !== eO ? ((z = (0, a.jsx)(eU, { decision: eO })), (ea[86] = eO), (ea[87] = z)) : (z = ea[87]),
        ea[88] !== eu || ea[89] !== z
          ? ((B = (0, a.jsx)("span", { id: eu, className: "truncate", children: z })),
            (ea[88] = eu),
            (ea[89] = z),
            (ea[90] = B))
          : (B = ea[90]),
        ea[91] !== ei || ea[92] !== e0 || ea[93] !== B
          ? ((G = (0, a.jsx)(eg.vg, {
              "aria-labelledby": e0,
              className: "w-full justify-between",
              disabled: ei,
              children: B,
            })),
            (ea[91] = ei),
            (ea[92] = e0),
            (ea[93] = B),
            (ea[94] = G))
          : (G = ea[94]),
        ea[95] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = ["alwaysAllow", "ask", "alwaysDeny"]), (ea[95] = q))
          : (q = ea[95]),
        ea[96] === Symbol.for("react.memo_cache_sentinel")
          ? ((V = q.map((e) =>
              (0, a.jsx)(
                k.ms.RadioItem,
                { value: e, onSelect: () => eW(e), children: (0, a.jsx)(eU, { decision: e }) },
                e,
              ),
            )),
            (ea[96] = V))
          : (V = ea[96]),
        ea[97] !== eO
          ? ((H = (0, a.jsx)(k.ms.RadioGroup, { value: eO, children: V })), (ea[97] = eO), (ea[98] = H))
          : (H = ea[98]),
        ea[99] !== ei || ea[100] !== G || ea[101] !== H
          ? ((Q = (0, a.jsx)(k.Ab, { align: "start", disabled: ei, triggerButton: G, children: H })),
            (ea[99] = ei),
            (ea[100] = G),
            (ea[101] = H),
            (ea[102] = Q))
          : (Q = ea[102]),
        ea[103] !== W || ea[104] !== Q
          ? ((X = (0, a.jsxs)("div", { className: "flex flex-col gap-1.5", children: [W, Q] })),
            (ea[103] = W),
            (ea[104] = Q),
            (ea[105] = X))
          : (X = ea[105]),
        ea[106] !== F || ea[107] !== X
          ? ((Z = (0, a.jsxs)(S.OO, { className: "gap-3", children: [F, X] })),
            (ea[106] = F),
            (ea[107] = X),
            (ea[108] = Z))
          : (Z = ea[108]),
        ea[109] === Symbol.for("react.memo_cache_sentinel")
          ? ((Y = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.readAccess.addDialog.cancel",
              defaultMessage: "Cancel",
            })),
            (ea[109] = Y))
          : (Y = ea[109]),
        ea[110] !== ei || ea[111] !== eo
          ? (($ = (0, a.jsx)(U.$, { color: "outline", disabled: ei, onClick: eo, type: "button", children: Y })),
            (ea[110] = ei),
            (ea[111] = eo),
            (ea[112] = $))
          : ($ = ea[112]))
      let e1 = null == eR || ei
      return (
        ea[113] === Symbol.for("react.memo_cache_sentinel")
          ? ((J = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.readAccess.addDialog.add",
              defaultMessage: "Add",
            })),
            (ea[113] = J))
          : (J = ea[113]),
        ea[114] !== ei || ea[115] !== e1
          ? ((ee = (0, a.jsx)(U.$, { color: "primary", disabled: e1, loading: ei, type: "submit", children: J })),
            (ea[114] = ei),
            (ea[115] = e1),
            (ea[116] = ee))
          : (ee = ea[116]),
        ea[117] !== $ || ea[118] !== ee
          ? ((es = (0, a.jsx)(S.OO, { children: (0, a.jsxs)(S.Es, { children: [$, ee] }) })),
            (ea[117] = $),
            (ea[118] = ee),
            (ea[119] = es))
          : (es = ea[119]),
        ea[120] !== Z || ea[121] !== es || ea[122] !== u
          ? ((et = (0, a.jsxs)(S.R4, { as: "form", onSubmit: u, children: [g, Z, es] })),
            (ea[120] = Z),
            (ea[121] = es),
            (ea[122] = u),
            (ea[123] = et))
          : (et = ea[123]),
        et
      )
    }
    function eP(e) {
      return e.preventDefault()
    }
    function e_(e) {
      return e.preventDefault()
    }
    function eC(e) {
      return e.preventDefault()
    }
    function eE(e) {
      return e + 1
    }
    let eN = (0, ef.YK)({
      chatLabel: { id: "settings.computerUse.messages.readAccess.addDialog.chat", defaultMessage: "Chat" },
    })
    function eI() {
      let e,
        s,
        t,
        i,
        n,
        o,
        r,
        d,
        u,
        g,
        p,
        b,
        y,
        j,
        w,
        A,
        v,
        M,
        S,
        P,
        _,
        N,
        I,
        D,
        T,
        L,
        R = (0, l.c)(78),
        F = (0, m.gh)(X.u),
        O = (0, x.A)(),
        [W, z] = (0, h.useState)(null),
        { data: B, isError: G, isLoading: q } = (0, m.Ul)(K.Ks)
      R[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((e = (0, a.jsx)(f.A, {
            id: "settings.computerUse.messages.readAccess.saveError",
            defaultMessage: "Unable to update read permission",
          })),
          (R[0] = e))
        : (e = R[0])
      let V = e
      ;(R[1] !== F ? ((s = () => F.query.cancel(K.Ks)), (R[1] = F), (R[2] = s)) : (s = R[2]),
        R[3] !== F
          ? ((t = (e) => {
              F.query.setData(K.Ks, e)
            }),
            (i = () => {
              F.get(E.Id).danger(V, {
                errorAnalytics: { toastId: "settings.computerUse.messages.readAccess.saveError" },
              })
            }),
            (R[3] = F),
            (R[4] = t),
            (R[5] = i))
          : ((t = R[4]), (i = R[5])),
        R[6] !== s || R[7] !== t || R[8] !== i
          ? ((n = { onMutate: s, mutationFn: eL, onSuccess: t, onError: i }),
            (R[6] = s),
            (R[7] = t),
            (R[8] = i),
            (R[9] = n))
          : (n = R[9]))
      let H = (0, c.n)(n)
      ;(R[10] !== F ? ((o = () => F.query.cancel(K.Ks)), (R[10] = F), (R[11] = o)) : (o = R[11]),
        R[12] !== F
          ? ((r = (e) => {
              F.query.setData(K.Ks, e)
            }),
            (d = () => {
              F.get(E.Id).danger(V, {
                errorAnalytics: { toastId: "settings.computerUse.messages.readAccess.saveError" },
              })
            }),
            (R[12] = F),
            (R[13] = r),
            (R[14] = d))
          : ((r = R[13]), (d = R[14])),
        R[15] !== o || R[16] !== r || R[17] !== d
          ? ((u = { onMutate: o, mutationFn: eT, onSuccess: r, onError: d }),
            (R[15] = o),
            (R[16] = r),
            (R[17] = d),
            (R[18] = u))
          : (u = R[18]))
      let Q = (0, c.n)(u)
      ;(R[19] !== F ? ((g = () => F.query.cancel(K.Ks)), (R[19] = F), (R[20] = g)) : (g = R[20]),
        R[21] !== F
          ? ((p = (e) => {
              ;(F.query.setData(K.Ks, e), z(null))
            }),
            (b = () => {
              F.get(E.Id).danger(
                (0, a.jsx)(f.A, {
                  id: "settings.computerUse.messages.readAccess.removeError",
                  defaultMessage: "Unable to remove read permission",
                }),
                { errorAnalytics: { toastId: "settings.computerUse.messages.readAccess.removeError" } },
              )
            }),
            (R[21] = F),
            (R[22] = p),
            (R[23] = b))
          : ((p = R[22]), (b = R[23])),
        R[24] !== p || R[25] !== b || R[26] !== g
          ? ((y = { onMutate: g, mutationFn: eD, onSuccess: p, onError: b }),
            (R[24] = p),
            (R[25] = b),
            (R[26] = g),
            (R[27] = y))
          : (y = R[27]))
      let Z = (0, c.n)(y),
        Y = H.isPending || Q.isPending || Z.isPending,
        $ = B?.readAccessPolicy ?? "askPerChat",
        J = "allowAllChats" === $
      ;(R[28] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = {
            id: "askPerChat",
            label: (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.readAccess.askPerChat",
              defaultMessage: "Ask by default",
            }),
            description: (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.readAccess.askPerChatDescription",
              defaultMessage: "Ask before reading chats without a saved choice",
            }),
          }),
          (R[28] = j))
        : (j = R[28]),
        R[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = {
              id: "allowUnconfiguredChats",
              label: (0, a.jsx)(f.A, {
                id: "settings.computerUse.messages.readAccess.allowUnconfigured",
                defaultMessage: "Allow by default",
              }),
              description: (0, a.jsx)(f.A, {
                id: "settings.computerUse.messages.readAccess.allowUnconfiguredDescription",
                defaultMessage: "Allow reading chats without a saved choice",
              }),
            }),
            (R[29] = w))
          : (w = R[29]),
        R[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = [
              j,
              w,
              {
                id: "allowAllChats",
                label: (0, a.jsx)(f.A, {
                  id: "settings.computerUse.messages.readAccess.allowAll",
                  defaultMessage: "Allow all chats",
                }),
                description: (0, a.jsx)(f.A, {
                  id: "settings.computerUse.messages.readAccess.allowAllDescription",
                  defaultMessage: "Saved choices, including Never allow, don't apply",
                }),
              },
            ]),
            (R[30] = A))
          : (A = R[30]))
      let ee = A
      if (J) {
        let e
        ;(R[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.readAccess.policyOverridden",
              defaultMessage: "ChatGPT can read all chats to answer your requests",
            })),
            (R[31] = e))
          : (e = R[31]),
          (v = e))
      } else if ("askPerChat" === $) {
        let e
        ;(R[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.readAccess.policyAskPerChatDescription",
              defaultMessage: "ChatGPT asks before reading chats without a saved choice to answer your requests",
            })),
            (R[32] = e))
          : (e = R[32]),
          (v = e))
      } else {
        let e
        ;(R[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.readAccess.policyDescription",
              defaultMessage: "ChatGPT can read chats without a saved choice to answer your requests",
            })),
            (R[33] = e))
          : (e = R[33]),
          (v = e))
      }
      if (q) {
        let e
        ;(R[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(ec.u, {
              children: (0, a.jsx)(f.A, {
                id: "settings.computerUse.messages.readAccess.loading",
                defaultMessage: "Loading read permissions\u2026",
              }),
            })),
            (R[34] = e))
          : (e = R[34]),
          (M = e))
      } else if (G || null == B) {
        let e
        ;(R[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(C.W, {
              layout: "settings-row",
              children: (0, a.jsx)(f.A, {
                id: "settings.computerUse.messages.readAccess.loadError",
                defaultMessage: "Unable to load read permissions",
              }),
            })),
            (R[35] = e))
          : (e = R[35]),
          (M = e))
      } else if (0 === B.chats.length) {
        let e
        ;(R[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(C.W, {
              layout: "settings-row",
              children: (0, a.jsx)(f.A, {
                id: "settings.computerUse.messages.readAccess.empty",
                defaultMessage: "None yet",
              }),
            })),
            (R[36] = e))
          : (e = R[36]),
          (M = e))
      } else {
        let e
        if (R[37] !== B.chats || R[38] !== O || R[39] !== Y || R[40] !== Q) {
          let s
          ;(R[42] !== O || R[43] !== Y || R[44] !== Q
            ? ((s = (e) =>
                (0, a.jsx)(
                  ed.ic,
                  {
                    label: (0, a.jsx)("span", { className: "font-medium", children: e.displayName }),
                    control: (s) =>
                      (0, a.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, a.jsx)(k.Ab, {
                            align: "end",
                            disabled: Y,
                            triggerButton: (0, a.jsx)(eg.vg, {
                              ...s,
                              className: "w-34",
                              disabled: Y,
                              children: (0, a.jsx)("span", {
                                className: "truncate",
                                children: (0, a.jsx)(eU, { decision: e.decision }),
                              }),
                            }),
                            children: (0, a.jsx)(k.ms.RadioGroup, {
                              value: e.decision,
                              children: ["alwaysAllow", "ask", "alwaysDeny"].map((s) =>
                                (0, a.jsx)(
                                  k.ms.RadioItem,
                                  {
                                    value: s,
                                    disabled: Y,
                                    onSelect: () => {
                                      s !== e.decision && Q.mutate({ chat: e, decision: s })
                                    },
                                    children: (0, a.jsx)(eU, { decision: s }),
                                  },
                                  s,
                                ),
                              ),
                            }),
                          }),
                          (0, a.jsx)(U.$, {
                            "aria-label": O.formatMessage(
                              {
                                id: "settings.computerUse.messages.readAccess.removeAriaLabel",
                                defaultMessage: "Remove read permission for {displayName}",
                              },
                              { displayName: e.displayName },
                            ),
                            color: "ghost",
                            disabled: Y,
                            onClick: () => z(e),
                            size: "icon",
                            children: (0, a.jsx)(en.cSG, {}),
                          }),
                        ],
                      }),
                  },
                  e.chatGUID,
                )),
              (R[42] = O),
              (R[43] = Y),
              (R[44] = Q),
              (R[45] = s))
            : (s = R[45]),
            (e = B.chats.map(s)),
            (R[37] = B.chats),
            (R[38] = O),
            (R[39] = Y),
            (R[40] = Q),
            (R[41] = e))
        } else e = R[41]
        M = e
      }
      return (
        R[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, a.jsx)(eo.ek, {
              entry: ei.L2.readAccess,
              children: (0, a.jsx)(er.X.Header, { title: (0, a.jsx)(f.A, { ...ei.L2.readAccess.title }) }),
            })),
            (R[46] = S))
          : (S = R[46]),
        R[47] !== B || R[48] !== G || R[49] !== q || R[50] !== Y || R[51] !== v || R[52] !== $ || R[53] !== H
          ? ((P =
              !q &&
              !G &&
              null != B &&
              (0, a.jsx)(eu.t, {
                children: (0, a.jsx)(eo.GC, {
                  entry: ei.L2.readPolicy,
                  description: v,
                  control: (e) =>
                    (0, a.jsx)(k.Ab, {
                      align: "end",
                      contentWidth: "menuWide",
                      disabled: Y,
                      triggerButton: (0, a.jsx)(eg.vg, {
                        ...e,
                        className: "w-max max-w-full",
                        disabled: Y,
                        children: (0, a.jsx)("span", {
                          className: "truncate",
                          children: ee.find((e) => e.id === $)?.label,
                        }),
                      }),
                      children: (0, a.jsx)(k.ms.RadioGroup, {
                        value: $,
                        children: ee.map((e) =>
                          (0, a.jsx)(
                            k.ms.RadioItem,
                            {
                              disabled: Y,
                              SubText: e.description,
                              value: e.id,
                              onSelect: () => {
                                e.id !== $ && H.mutate(e.id)
                              },
                              children: e.label,
                            },
                            e.id,
                          ),
                        ),
                      }),
                    }),
                }),
              })),
            (R[47] = B),
            (R[48] = G),
            (R[49] = q),
            (R[50] = Y),
            (R[51] = v),
            (R[52] = $),
            (R[53] = H),
            (R[54] = P))
          : (P = R[54]),
        R[55] !== M ||
        R[56] !== B ||
        R[57] !== G ||
        R[58] !== q ||
        R[59] !== J ||
        R[60] !== Y ||
        R[61] !== Q ||
        R[62] !== H.isPending
          ? ((_ =
              !J &&
              (0, a.jsxs)("div", {
                className: "flex flex-col gap-1.5",
                children: [
                  (0, a.jsx)(er.X.Header, {
                    size: "compact",
                    actions: (0, a.jsx)(eS, {
                      disabled: q || G || null == B || H.isPending,
                      savedChats: B?.chats,
                      isSaving: Y,
                      triggerLabel: (0, a.jsx)(f.A, {
                        id: "settings.computerUse.messages.readAccess.add",
                        defaultMessage: "Add",
                      }),
                      onAdd: (e, s, t) => {
                        Q.mutate({ chat: e, decision: s }, { onSuccess: t })
                      },
                    }),
                    title: (0, a.jsx)("span", {
                      className: "text-secondary",
                      children: (0, a.jsx)(f.A, {
                        id: "settings.computerUse.messages.readAccess.savedPermissions",
                        defaultMessage: "Per-chat permissions",
                      }),
                    }),
                  }),
                  (0, a.jsx)(eu.t, { children: M }),
                ],
              })),
            (R[55] = M),
            (R[56] = B),
            (R[57] = G),
            (R[58] = q),
            (R[59] = J),
            (R[60] = Y),
            (R[61] = Q),
            (R[62] = H.isPending),
            (R[63] = _))
          : (_ = R[63]),
        R[64] !== P || R[65] !== _
          ? ((N = (0, a.jsxs)(er.X.Content, { className: "gap-3", children: [P, _] })),
            (R[64] = P),
            (R[65] = _),
            (R[66] = N))
          : (N = R[66]),
        R[67] === Symbol.for("react.memo_cache_sentinel") ? ((I = () => z(null)), (R[67] = I)) : (I = R[67]),
        R[68] !== Z ? ((D = (e) => Z.mutate(e)), (R[68] = Z), (R[69] = D)) : (D = R[69]),
        R[70] !== W || R[71] !== $ || R[72] !== Z.isPending || R[73] !== D
          ? ((T = (0, a.jsx)(em, {
              chat: W,
              permission: "read",
              readAccessPolicy: $,
              isRemoving: Z.isPending,
              onClose: I,
              onRemove: D,
            })),
            (R[70] = W),
            (R[71] = $),
            (R[72] = Z.isPending),
            (R[73] = D),
            (R[74] = T))
          : (T = R[74]),
        R[75] !== N || R[76] !== T
          ? ((L = (0, a.jsxs)(er.X, { children: [S, N, T] })), (R[75] = N), (R[76] = T), (R[77] = L))
          : (L = R[77]),
        L
      )
    }
    async function eD(e) {
      let s = await (0, K.xx)(e)
      if (null == s) throw Error("Messages read decisions are unavailable")
      return s
    }
    async function eT(e) {
      let { chat: s, decision: t } = e,
        a = await (0, K.Nu)(s.chatGUID, t, s.displayName)
      if (null == a) throw Error("Messages read decisions are unavailable")
      return a
    }
    async function eL(e) {
      let s = await (0, K.Xo)(e)
      if (null == s) throw Error("Messages read decisions are unavailable")
      return s
    }
    function eR() {
      let e,
        s = (0, l.c)(4),
        { data: t, isError: i, isLoading: n } = (0, m.Ul)(K.rX)
      return (
        s[0] !== t || s[1] !== i || s[2] !== n
          ? ((e = (0, a.jsx)(eF, { approvals: t, isError: i, isLoading: n })),
            (s[0] = t),
            (s[1] = i),
            (s[2] = n),
            (s[3] = e))
          : (e = s[3]),
        e
      )
    }
    function eF(e) {
      let s,
        t,
        i,
        n,
        o,
        r,
        c,
        d = (0, l.c)(11),
        { approvals: u, isError: m, isLoading: g } = e
      d[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, a.jsx)(f.A, { ...ea.m.messages })), (d[0] = s))
        : (s = d[0])
      let p = s
      return (
        d[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(f.A, {
              id: "settings.messages.permissions.overview",
              defaultMessage: "Review which conversations the assistant can read or send messages to",
            })),
            (i = (0, a.jsx)(el, { current: p })),
            (d[1] = t),
            (d[2] = i))
          : ((t = d[1]), (i = d[2])),
        d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(eo.ek, {
              entry: ei.L2.sendAccess,
              children: (0, a.jsx)(er.X.Header, { title: (0, a.jsx)(f.A, { ...ei.L2.sendAccess.title }) }),
            })),
            (d[3] = n))
          : (n = d[3]),
        d[4] !== u || d[5] !== m || d[6] !== g
          ? ((o = (0, a.jsxs)(er.X, {
              children: [
                n,
                (0, a.jsx)(er.X.Content, {
                  className: "gap-3",
                  children: (0, a.jsx)(eO, { approvals: u, isError: m, isLoading: g }),
                }),
              ],
            })),
            (d[4] = u),
            (d[5] = m),
            (d[6] = g),
            (d[7] = o))
          : (o = d[7]),
        d[8] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, a.jsx)(eI, {})), (d[8] = r)) : (r = d[8]),
        d[9] !== o
          ? ((c = (0, a.jsxs)(J.P, { overview: t, backSlot: i, title: p, children: [o, r] })), (d[9] = o), (d[10] = c))
          : (c = d[10]),
        c
      )
    }
    function eO(e) {
      let s,
        t = (0, l.c)(4),
        { approvals: i, isError: n, isLoading: o } = e
      if (o) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(eu.t, {
                children: (0, a.jsx)(ec.u, {
                  children: (0, a.jsx)(f.A, {
                    id: "settings.computerUse.messages.allowedChats.loading",
                    defaultMessage: "Loading allowed chats\u2026",
                  }),
                }),
              })),
              (t[0] = e))
            : (e = t[0]),
          e
        )
      }
      if (n || null == i) {
        let e
        return (
          t[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(eu.t, {
                children: (0, a.jsx)(C.W, {
                  layout: "settings-row",
                  children: (0, a.jsx)(f.A, {
                    id: "settings.computerUse.messages.allowedChats.loadError",
                    defaultMessage: "Unable to load allowed chats",
                  }),
                }),
              })),
              (t[1] = e))
            : (e = t[1]),
          e
        )
      }
      return (t[2] !== i ? ((s = (0, a.jsx)(eW, { approvals: i })), (t[2] = i), (t[3] = s)) : (s = t[3]), s)
    }
    function eW(e) {
      let s,
        t,
        i,
        n,
        o,
        r,
        d,
        u,
        g,
        p,
        b,
        y = (0, l.c)(32),
        { approvals: j } = e,
        w = (0, m.gh)(X.u),
        A = (0, x.A)(),
        [v, M] = (0, h.useState)(null)
      ;(y[0] !== w ? ((s = () => w.query.cancel(K.rX)), (y[0] = w), (y[1] = s)) : (s = y[1]),
        y[2] !== w
          ? ((t = (e) => {
              w.query.setData(K.rX, e)
            }),
            (i = () => {
              w.get(E.Id).danger(
                (0, a.jsx)(f.A, {
                  id: "settings.computerUse.messages.sendAccess.saveError",
                  defaultMessage: "Unable to update send permission",
                }),
                { errorAnalytics: { toastId: "settings.computerUse.messages.sendAccess.saveError" } },
              )
            }),
            (y[2] = w),
            (y[3] = t),
            (y[4] = i))
          : ((t = y[3]), (i = y[4])),
        y[5] !== s || y[6] !== t || y[7] !== i
          ? ((n = { onMutate: s, mutationFn: eB, onSuccess: t, onError: i }),
            (y[5] = s),
            (y[6] = t),
            (y[7] = i),
            (y[8] = n))
          : (n = y[8]))
      let S = (0, c.n)(n)
      y[9] !== w
        ? ((o = {
            mutationFn: ez,
            onSuccess: (e) => {
              ;(w.query.setData(K.rX, e), M(null))
            },
            onError: () => {
              w.get(E.Id).danger(
                (0, a.jsx)(f.A, {
                  id: "settings.computerUse.messages.allowedChats.removeError",
                  defaultMessage: "Unable to remove send permission",
                }),
                { errorAnalytics: { toastId: "settings.computerUse.messages.allowedChats.removeError" } },
              )
            },
          }),
          (y[9] = w),
          (y[10] = o))
        : (o = y[10])
      let k = (0, c.n)(o)
      return (
        y[11] !== j.allowAllChats || y[12] !== k.isPending || y[13] !== S
          ? ((r = (0, a.jsx)(eu.t, {
              children: (0, a.jsx)(eo.GC, {
                entry: ei.L2.allowAll,
                control: (e) =>
                  (0, a.jsx)(N.l, {
                    ...e,
                    checked: j.allowAllChats,
                    disabled: S.isPending || k.isPending,
                    onChange: (e) => S.mutate(e),
                  }),
              }),
            })),
            (y[11] = j.allowAllChats),
            (y[12] = k.isPending),
            (y[13] = S),
            (y[14] = r))
          : (r = y[14]),
        y[15] !== j.allowAllChats ||
        y[16] !== j.approvedChats ||
        y[17] !== A ||
        y[18] !== k.isPending ||
        y[19] !== S.isPending
          ? ((d =
              !j.allowAllChats &&
              (0, a.jsxs)("div", {
                className: "flex flex-col gap-1.5",
                children: [
                  (0, a.jsx)(er.X.Header, {
                    size: "compact",
                    title: (0, a.jsx)("span", {
                      className: "text-secondary",
                      children: (0, a.jsx)(f.A, {
                        id: "settings.computerUse.messages.allowedChats.savedApprovals",
                        defaultMessage: "Per-chat approvals",
                      }),
                    }),
                  }),
                  (0, a.jsx)(eu.t, {
                    children:
                      0 === j.approvedChats.length
                        ? (0, a.jsx)(C.W, {
                            layout: "settings-row",
                            children: (0, a.jsx)(f.A, {
                              id: "settings.computerUse.messages.allowedChats.empty",
                              defaultMessage: "None yet",
                            }),
                          })
                        : j.approvedChats.map((e) =>
                            (0, a.jsx)(
                              ed.ic,
                              {
                                label: (0, a.jsx)("span", { className: "font-medium", children: e.displayName }),
                                control: (0, a.jsx)(U.$, {
                                  "aria-label": A.formatMessage(
                                    {
                                      id: "settings.computerUse.messages.allowedChats.removeAriaLabel",
                                      defaultMessage: "Remove {displayName}",
                                    },
                                    { displayName: e.displayName },
                                  ),
                                  color: "ghost",
                                  disabled: k.isPending || S.isPending,
                                  onClick: () => {
                                    M(e)
                                  },
                                  size: "icon",
                                  children: (0, a.jsx)(en.cSG, {}),
                                }),
                              },
                              e.chatGUID,
                            ),
                          ),
                  }),
                ],
              })),
            (y[15] = j.allowAllChats),
            (y[16] = j.approvedChats),
            (y[17] = A),
            (y[18] = k.isPending),
            (y[19] = S.isPending),
            (y[20] = d))
          : (d = y[20]),
        y[21] === Symbol.for("react.memo_cache_sentinel") ? ((u = () => M(null)), (y[21] = u)) : (u = y[21]),
        y[22] !== k ? ((g = (e) => k.mutate(e)), (y[22] = k), (y[23] = g)) : (g = y[23]),
        y[24] !== v || y[25] !== k.isPending || y[26] !== g
          ? ((p = (0, a.jsx)(em, { chat: v, permission: "send", isRemoving: k.isPending, onClose: u, onRemove: g })),
            (y[24] = v),
            (y[25] = k.isPending),
            (y[26] = g),
            (y[27] = p))
          : (p = y[27]),
        y[28] !== p || y[29] !== r || y[30] !== d
          ? ((b = (0, a.jsxs)(a.Fragment, { children: [r, d, p] })), (y[28] = p), (y[29] = r), (y[30] = d), (y[31] = b))
          : (b = y[31]),
        b
      )
    }
    async function ez(e) {
      let s = await (0, K.SW)(e)
      if (null == s) throw Error("Messages send approvals are unavailable")
      return s
    }
    async function eB(e) {
      let s = await (0, K.Y3)(e)
      if (null == s) throw Error("Messages send approvals are unavailable")
      return s
    }
    var eG = t("fnPc"),
      eq = t("QfeY"),
      eV = t("odCE"),
      eH = t("vETs"),
      eQ = t("wRsh"),
      eX = t("kfGJ"),
      eK = t("hZax"),
      eZ = t("WRcv"),
      eY = t("m213"),
      e$ = t("PmQt")
    let eJ = "connector_openai_codex_document_control"
    function e0() {
      let e,
        s,
        t,
        i,
        n,
        o,
        r,
        c,
        d,
        u = (0, l.c)(24),
        { selectedHostId: g } = (0, eG.D8)(),
        p = (0, m._U)(I.I, g)
      u[0] !== g ? ((e = { hostId: g }), (u[0] = g), (u[1] = e)) : (e = u[1])
      let h = (0, D.H)(e),
        { platform: x } = (0, O.V)(),
        y = (0, w.l)(),
        { pathname: j } = (0, b.zy)()
      if (u[2] !== j) {
        let e = (0, b.B6)(Z.zK, j)?.params.browserFamily
        ;((s = (0, Z.YE)(e)), (u[2] = j), (u[3] = s))
      } else s = u[3]
      let A = s,
        v = null != (0, b.RQ)(ei.by)
      if (null != A && ("chrome" === A || y)) {
        let e
        return (u[4] !== A ? ((e = (0, a.jsx)(sa, { browserFamily: A })), (u[4] = A), (u[5] = e)) : (e = u[5]), e)
      }
      if (null != A) {
        let e
        return (
          u[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(b.C5, { to: "/settings/computer-use", replace: !0 })), (u[6] = e))
            : (e = u[6]),
          e
        )
      }
      if (v) {
        let e
        return (
          u[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(st, {})), (u[7] = e)) : (e = u[7]),
          e
        )
      }
      return (
        u[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(eg.s, { slug: "computer-use" })),
            (i = (0, a.jsx)(f.A, {
              id: "settings.computerUse.subtitle",
              defaultMessage: "Manage how ChatGPT uses other applications on your computer",
            })),
            (u[8] = t),
            (u[9] = i))
          : ((t = u[8]), (i = u[9])),
        u[10] !== h.available
          ? ((n = h.available
              ? (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)(er.X, {
                      children: [
                        (0, a.jsx)(eo.ek, {
                          entry: e$.vO,
                          children: (0, a.jsx)(er.X.Header, { title: (0, a.jsx)(f.A, { ...e$.vO.title }) }),
                        }),
                        (0, a.jsx)(er.X.Content, { children: (0, a.jsx)(eu.t, { children: (0, a.jsx)(sr, {}) }) }),
                      ],
                    }),
                    (0, a.jsx)(si, {}),
                  ],
                })
              : null),
            (u[10] = h.available),
            (u[11] = n))
          : (n = u[11]),
        u[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(er.X.Header, { title: (0, a.jsx)(f.A, { ...ea.m.control }) })), (u[12] = o))
          : (o = u[12]),
        u[13] !== h || u[14] !== x
          ? ((r = (0, a.jsxs)(er.X, {
              children: [
                o,
                (0, a.jsx)(er.X.Content, { children: (0, a.jsx)(e1, { computerUseAvailability: h, platform: x }) }),
              ],
            })),
            (u[13] = h),
            (u[14] = x),
            (u[15] = r))
          : (r = u[15]),
        u[16] !== p || u[17] !== h.available || u[18] !== x
          ? ((c = "macOS" === x && h.available && p ? (0, a.jsx)(sn, {}) : null),
            (u[16] = p),
            (u[17] = h.available),
            (u[18] = x),
            (u[19] = c))
          : (c = u[19]),
        u[20] !== n || u[21] !== r || u[22] !== c
          ? ((d = (0, a.jsxs)(J.P, { title: t, subtitle: i, children: [n, r, c] })),
            (u[20] = n),
            (u[21] = r),
            (u[22] = c),
            (u[23] = d))
          : (d = u[23]),
        d
      )
    }
    function e1(e) {
      let s,
        t,
        i,
        n,
        o,
        c,
        u,
        A,
        v,
        M,
        S,
        k,
        P,
        _,
        C,
        E,
        N = (0, l.c)(45),
        { computerUseAvailability: I, platform: D } = e,
        O = (0, m.gh)(X.u),
        [W, G] = (0, h.useState)(!1),
        K = (0, x.A)(),
        Y = (0, b.Zp)(),
        { selectedHostId: J } = (0, eG.D8)(),
        ee = "local" === (0, eX.Qz)(J).kind,
        { data: et } = (0, m._U)(j.lb, J)
      N[0] !== J ? ((s = { hostId: J }), (N[0] = J), (N[1] = s)) : (s = N[1])
      let el = (0, T.J)(s)
      N[2] !== J ? ((t = { hostId: J }), (N[2] = J), (N[3] = t)) : (t = N[3])
      let { isUpdating: en, setAppEnabled: eo, updatingAppId: er } = (0, y.J)(t)
      N[4] !== J ? ((i = { hostId: J, enabled: !0 }), (N[4] = J), (N[5] = i)) : (i = N[5])
      let ec = (0, R.J)(i)
      ;(N[6] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (N[6] = n)) : (n = N[6]),
        N[7] !== ec || N[8] !== J
          ? ((o = { hostId: J, roots: n, enabled: ec }), (N[7] = ec), (N[8] = J), (N[9] = o))
          : (o = N[9]))
      let { data: ed, error: eu, isLoading: em, refetch: eg } = (0, V.Kj)(o)
      ;(N[10] !== ec || N[11] !== J ? ((c = ec && !(0, V.hE)(J)), (N[10] = ec), (N[11] = J), (N[12] = c)) : (c = N[12]),
        N[13] !== J || N[14] !== c
          ? ((u = { hostId: J, marketplaceKind: "local", enabled: c }), (N[13] = J), (N[14] = c), (N[15] = u))
          : (u = N[15]))
      let { data: ep, error: eh, isLoading: ef, refetch: ex } = (0, H.y$)(u)
      N[16] !== I || N[17] !== J
        ? ((A = { computerUseAvailability: I, hostId: J }), (N[16] = I), (N[17] = J), (N[18] = A))
        : (A = N[18])
      let eb = (0, F.l)(A),
        ey = ec
          ? (0, eY.W)({
              installedPlugins: ed,
              localPlugins: ep,
              computerUse: I.available,
              externalBrowserUse: el.available,
              messages: eb.available,
            })
          : []
      N[19] !== eg || N[20] !== ex || N[21] !== J
        ? ((v = async () => {
            await Promise.all([eg(), ...((0, V.hE)(J) ? [] : [ex()])])
          }),
          (N[19] = eg),
          (N[20] = ex),
          (N[21] = J),
          (N[22] = v))
        : (v = N[22])
      let ej = v,
        ew = eu?.message ?? eh?.message ?? null,
        ev = em || ef || eb.isLoading || I.isLoading || el.isLoading
      N[23] !== ej || N[24] !== ew || N[25] !== ev
        ? ((M = { errorMessage: ew, isLoading: ev, reload: ej, retry: ej }),
          (N[23] = ej),
          (N[24] = ew),
          (N[25] = ev),
          (N[26] = M))
        : (M = N[26])
      let eU = M,
        eM = (0, L.m)(J),
        eS = (0, eK.Zj)(q.J4),
        ek = (0, eK.Zj)(q.tN),
        eP = (0, w.l)(),
        e_ = Q.appServices?.chromiumBrowser,
        eC = ee && null != e_
      ;(N[27] === Symbol.for("react.memo_cache_sentinel")
        ? ((S = async () => (await e_?.getInstalledBrowserFamilies()) ?? []),
          (k = ["chromium-browser", "installed-browser-families"]),
          (N[27] = S),
          (N[28] = k))
        : ((S = N[27]), (k = N[28])),
        N[29] !== eC
          ? ((P = { enabled: eC, queryFn: S, queryKey: k, retry: !1, staleTime: eA.D.FIVE_SECONDS }),
            (N[29] = eC),
            (N[30] = P))
          : (P = N[30]))
      let { data: eE } = (0, r.I)(P),
        eN = (0, m.Ul)(z.aD),
        eI = ey.find(e7) ?? null,
        eD = (eP ? (0, es.BT)(ed ?? [], eP) : null) ?? (0, es.BT)(ey, eP),
        eT = (0, eQ.N)(ey, g.ovW, eM),
        eL = (0, eZ.C)({ aliasesEnabled: eS, platform: D, plugins: ey, powerPointEnabled: ek }),
        eR = eD?.plugin.installed === !0,
        eF = et?.find(e4)?.isEnabled ?? !0,
        eO = en && er === eJ
      N[31] === Symbol.for("react.memo_cache_sentinel")
        ? ((_ = Object.keys(d.Ypn).filter(d.rUV).map(e3)), (N[31] = _))
        : (_ = N[31])
      let eW = (0, z.D6)(_),
        ez = eP ? (0, es.ju)(D) : ["chrome"],
        eB = eP ? (0, es.mV)(ee ? eE : void 0, D) : [],
        eq = ee && !el.isLoading && !el.allowed,
        eV = []
      for (let [e, s] of [...ez, ...eB].entries())
        if (
          (e === ez.length &&
            eV.push({
              kind: "disclosure",
              description: (0, a.jsx)(f.A, {
                id: "settings.computerUse.moreBrowsers.description",
                defaultMessage: "Set up extensions for more browsers",
              }),
              expanded: W,
              icon: (0, a.jsx)(e9, { browserFamilies: eB }),
              id: "more-browser-controls",
              onToggleExpanded: () => {
                G(e5)
              },
              title: (0, a.jsx)(f.A, {
                id: "settings.computerUse.moreBrowsers.title",
                defaultMessage: "More browsers",
              }),
            }),
          !(e >= ez.length) || W)
        ) {
          if ("safari" !== s && (eD?.plugin.installed === !0 || !eq)) {
            let e = eW.get(s)
            if (null == e) continue
            let t = !0 === eN.get(s),
              l = d.Ypn[s].displayName,
              i = d.Ypn[s].shortDisplayName
            if (eD?.plugin.installed === !1 && null == e.detectionError) {
              eV.push({
                browserFamily: s,
                description: (0, a.jsx)(f.A, {
                  id: "settings.computerUse.browser.installPluginDescription",
                  defaultMessage: "Install the {pluginName} plugin to enable browser control",
                  values: { pluginName: (0, p.V)(eD) },
                }),
                displayName: l,
                icon: e8(s),
                id: `${s}-${eD.plugin.id}`,
                plugin: eD,
                title: (0, a.jsx)(e6, { browserFamily: s }),
              })
              continue
            }
            let n =
                null != e.detectionError
                  ? "manage"
                  : (0, es.N8)({ isInstalled: e.isInstalled, isLoading: e.isLoading, storeUrl: e.installUrl }),
              o = null
            if (
              ("install" === n
                ? (o = (0, a.jsx)(ss, {
                    browserFamily: s,
                    storeUrl: e.installUrl,
                    children: (0, a.jsx)(f.A, {
                      id: "settings.computerUse.browser.installExtension",
                      defaultMessage: "Install",
                    }),
                  }))
                : "manage" === n &&
                  ("chrome" === s || eP) &&
                  (o = (0, a.jsx)(U.$, {
                    color: "secondary",
                    onClick: () => {
                      Y((0, Z.XX)(s))
                    },
                    size: "toolbar",
                    children: (0, a.jsx)(f.A, { id: "settings.computerUse.browser.manage", defaultMessage: "Manage" }),
                  })),
              !eP && null != eD && e.isInstalled)
            ) {
              eV.push({
                action: o,
                description: (0, a.jsx)(B.y, { status: e }),
                displayName: eR ? l : void 0,
                icon: e8(s),
                id: `${s}-${eD.plugin.id}`,
                plugin: eD,
                title: (0, a.jsx)(e6, { browserFamily: s }),
              })
              continue
            }
            eV.push({
              kind: "app",
              action: o,
              description: (0, a.jsx)(B.y, { status: e }),
              enabled: t,
              icon: e8(s),
              id: `${s}-browser-control`,
              onToggleEnabled: (e) => {
                ;(0, $.gc)(O, g.aRT[s], e)
              },
              showEnableToggle: e.isInstalled,
              title: (0, a.jsx)(e6, { browserFamily: s }),
              toggleAriaLabel: K.formatMessage(
                {
                  id: "settings.computerUse.browser.toggleAria",
                  defaultMessage: "Toggle the @{browserName} browser reference",
                },
                { browserName: i },
              ),
              toggleTooltip: t
                ? (0, a.jsx)(f.A, {
                    id: "settings.computerUse.browser.disableTooltip",
                    defaultMessage: "Hide @{browserName} in the composer",
                    values: { browserName: i },
                  })
                : (0, a.jsx)(f.A, {
                    id: "settings.computerUse.browser.enableTooltip",
                    defaultMessage: "Show @{browserName} in the composer",
                    values: { browserName: i },
                  }),
            })
            continue
          }
          eV.push({
            kind: "unavailable",
            description: (0, a.jsx)(se, { browserFamily: s, isRestricted: eq }),
            icon: e8(s),
            id: `${s}-unavailable`,
            title: (0, a.jsx)(e6, { browserFamily: s }),
          })
        }
      if (eT?.plugin.installed === !0) {
        let e, s, t, l, i
        ;(N[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, { ...ea.m.messages })),
            (s = (0, a.jsx)(f.A, {
              id: "settings.computerUse.messages.description",
              defaultMessage: "Let ChatGPT read and send messages",
            })),
            (N[32] = e),
            (N[33] = s))
          : ((e = N[32]), (s = N[33])),
          N[34] !== Y
            ? ((t = () => {
                Y(ei.by)
              }),
              (N[34] = Y),
              (N[35] = t))
            : (t = N[35]),
          N[36] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, a.jsx)(f.A, { ...ea.m.manage })), (N[36] = l))
            : (l = N[36]),
          N[37] !== t
            ? ((i = (0, a.jsx)(U.$, { color: "secondary", onClick: t, size: "toolbar", children: l })),
              (N[37] = t),
              (N[38] = i))
            : (i = N[38]),
          eV.push({ plugin: eT, title: e, description: s, action: i }))
      }
      for (let e of eL) {
        let s = e.plugin
        eV.push({
          ...(s.plugin.installed && s.plugin.enabled
            ? {
                kind: "app",
                enabled: eF,
                id: e.entry.id,
                isPending: eO,
                onToggleEnabled: (s) => {
                  eo({ appId: eJ, appName: K.formatMessage(e.entry.title), enabled: s }).catch(e2)
                },
                toggleAriaLabel: K.formatMessage(e.toggleAriaLabel),
                toggleTooltip: eF ? (0, a.jsx)(f.A, { ...e.disableTooltip }) : (0, a.jsx)(f.A, { ...e.enableTooltip }),
              }
            : { displayName: K.formatMessage(e.entry.title), plugin: s }),
          icon: (0, a.jsx)("img", { alt: "", className: "h-full w-full object-contain", src: e.icon }),
          searchEntry: e.entry,
          title: (0, a.jsx)(f.A, { ...e.entry.title }),
          description: (0, a.jsx)(f.A, { ...e.description }),
        })
      }
      if (I.available && null != eI) {
        let e, s, t
        ;(N[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, { ...ea.m.anyApp })),
            (s = (0, a.jsx)(f.A, {
              id: "settings.computerUse.anyApp.description",
              defaultMessage: "Let ChatGPT control apps on your computer",
            })),
            (N[39] = e),
            (N[40] = s))
          : ((e = N[39]), (s = N[40])),
          N[41] !== eI ? ((t = { plugin: eI, title: e, description: s }), (N[41] = eI), (N[42] = t)) : (t = N[42]),
          eV.push(t))
      }
      return (
        N[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, a.jsx)(f.A, {
              id: "settings.computerUse.install.empty",
              defaultMessage: "Computer Use plugins unavailable",
            })),
            (N[43] = C))
          : (C = N[43]),
        N[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, a.jsx)(f.A, { id: "settings.computerUse.install.button", defaultMessage: "Install" })),
            (N[44] = E))
          : (E = N[44]),
        (0, a.jsx)(eH.Z, {
          emptyStateTitle: C,
          iconSize: 36,
          installButtonLabel: E,
          items: eV,
          pluginsQuery: eU,
          selectedHostId: J,
        })
      )
    }
    function e2() {}
    function e5(e) {
      return !e
    }
    function e3(e) {
      return { browserFamily: e }
    }
    function e4(e) {
      return e.id === eJ
    }
    function e7(e) {
      let { plugin: s } = e
      return s.id === g.POp
    }
    function e6(e) {
      let s,
        t = (0, l.c)(2),
        { browserFamily: i } = e
      return (
        t[0] !== i
          ? ((s =
              "safari" === i
                ? (0, a.jsx)(f.A, { ...ea.m.safari })
                : (0, a.jsx)(a.Fragment, { children: d.Ypn[i].displayName })),
            (t[0] = i),
            (t[1] = s))
          : (s = t[1]),
        s
      )
    }
    function e8(e) {
      return "safari" === e
        ? (0, a.jsx)(_.I, { className: "text-secondary", "aria-hidden": !1, asset: n })
        : (0, a.jsxs)("span", {
            className: "relative block h-full w-full",
            children: [
              (0, a.jsx)("img", { alt: "", className: "h-full w-full object-contain", src: (0, A.$)(e) }),
              (0, a.jsx)(W, { className: "absolute right-0 bottom-0 h-1/2 w-1/2" }),
            ],
          })
    }
    function e9(e) {
      let s,
        t,
        i,
        n,
        o = (0, l.c)(8),
        { browserFamilies: r } = e
      if (o[0] !== r) {
        let e = r.slice(0, 3)
        ;((s = "true"),
          (t = "relative block h-full w-full"),
          (i = e.map((s, t) =>
            (0, a.jsx)(
              "img",
              {
                alt: "",
                className: (0, u.A)(
                  1 === e.length ? "h-full w-full" : "absolute size-6",
                  0 === t && e.length > 1 && "top-0 left-0",
                  1 === t && (2 === e.length ? "right-0 bottom-0" : "top-0 right-0"),
                  2 === t && "bottom-0 left-1/2 -translate-x-1/2",
                ),
                src: (0, A.$)(s),
              },
              s,
            ),
          )),
          (o[0] = r),
          (o[1] = s),
          (o[2] = t),
          (o[3] = i))
      } else ((s = o[1]), (t = o[2]), (i = o[3]))
      return (
        o[4] !== s || o[5] !== t || o[6] !== i
          ? ((n = (0, a.jsx)("span", { "aria-hidden": s, className: t, children: i })),
            (o[4] = s),
            (o[5] = t),
            (o[6] = i),
            (o[7] = n))
          : (n = o[7]),
        n
      )
    }
    function se(e) {
      let s,
        t = (0, l.c)(3),
        { browserFamily: i, isRestricted: n } = e
      if ("safari" === i) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(f.A, {
                id: "settings.computerUse.safari.description",
                defaultMessage: "Safari extension support is coming soon",
              })),
              (t[0] = e))
            : (e = t[0]),
          e
        )
      }
      if (n) {
        let e
        return (
          t[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(f.A, { ...G.w.restrictedAvailabilityDescription })), (t[1] = e))
            : (e = t[1]),
          e
        )
      }
      return (
        t[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(f.A, {
              id: "settings.computerUse.browser.description",
              defaultMessage: "Use a browser extension for added control",
            })),
            (t[2] = s))
          : (s = t[2]),
        s
      )
    }
    function ss(e) {
      let s,
        t,
        i = (0, l.c)(9),
        { browserFamily: n, children: o, storeUrl: r } = e,
        c = (0, m.gh)(X.u),
        d = (0, x.A)(),
        u = null == r
      return (
        i[0] !== n || i[1] !== d || i[2] !== c || i[3] !== r
          ? ((s = () => {
              if (null == r) return
              let e = Q.appServices?.chromiumBrowser?.openUrl({ browserFamily: n, url: r })
              null == e
                ? (0, P.E0)({ href: r, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
                : e.catch(() => {
                    c.get(E.Id).danger(
                      d.formatMessage({
                        id: "settings.computerUse.browser.openExtensionStoreError",
                        defaultMessage: "Unable to open browser extension page",
                      }),
                      { errorAnalytics: { toastId: "settings.computerUse.browser.openExtensionStoreError" } },
                    )
                  })
            }),
            (i[0] = n),
            (i[1] = d),
            (i[2] = c),
            (i[3] = r),
            (i[4] = s))
          : (s = i[4]),
        i[5] !== o || i[6] !== u || i[7] !== s
          ? ((t = (0, a.jsx)(U.$, { color: "secondary", disabled: u, onClick: s, size: "toolbar", children: o })),
            (i[5] = o),
            (i[6] = u),
            (i[7] = s),
            (i[8] = t))
          : (t = i[8]),
        t
      )
    }
    function st() {
      let e,
        s,
        t,
        i,
        n = (0, l.c)(11),
        { selectedHostId: o } = (0, eG.D8)()
      n[0] !== o ? ((e = { hostId: o }), (n[0] = o), (n[1] = e)) : (e = n[1])
      let r = (0, R.J)(e)
      ;(n[2] === Symbol.for("react.memo_cache_sentinel") ? ((s = []), (n[2] = s)) : (s = n[2]),
        n[3] !== r || n[4] !== o
          ? ((t = { enabled: r, hostId: o, roots: s }), (n[3] = r), (n[4] = o), (n[5] = t))
          : (t = n[5]))
      let { data: c, isLoading: d } = (0, V.Kj)(t),
        u = (0, L.m)(o),
        m = (0, eQ.N)(c ?? [], g.ovW, u)
      if (d && null == m) {
        let e, s, t
        n[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, { ...ea.m.messages })), (n[6] = e))
          : (e = n[6])
        let l = e
        return (
          n[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(el, { current: l })), (n[7] = s))
            : (s = n[7]),
          n[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(J.P, {
                backSlot: s,
                title: l,
                children: (0, a.jsx)(eV.j, {
                  children: (0, a.jsx)(f.A, {
                    id: "settings.computerUse.messages.loading",
                    defaultMessage: "Loading Messages settings\u2026",
                  }),
                }),
              })),
              (n[8] = t))
            : (t = n[8]),
          t
        )
      }
      if (!d && m?.plugin.installed !== !0) {
        let e
        return (
          n[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(b.C5, { to: "/settings/computer-use", replace: !0 })), (n[9] = e))
            : (e = n[9]),
          e
        )
      }
      return (
        n[10] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, a.jsx)(eR, {})), (n[10] = i)) : (i = n[10]),
        i
      )
    }
    function sa(e) {
      let s,
        t,
        i,
        n,
        o,
        r,
        c,
        u,
        g,
        p,
        h,
        x,
        y,
        j,
        A,
        v,
        M,
        S,
        k = (0, l.c)(55),
        { browserFamily: P } = e,
        _ = (0, m.gh)(X.u),
        { selectedHostId: C } = (0, eG.D8)()
      k[0] !== C ? ((s = { hostId: C }), (k[0] = C), (k[1] = s)) : (s = k[1])
      let N = (0, T.J)(s)
      k[2] !== C ? ((t = { hostId: C }), (k[2] = C), (k[3] = t)) : (t = k[3])
      let I = (0, R.J)(t)
      ;(k[4] === Symbol.for("react.memo_cache_sentinel") ? ((i = []), (k[4] = i)) : (i = k[4]),
        k[5] !== I || k[6] !== C
          ? ((n = { enabled: I, hostId: C, roots: i }), (k[5] = I), (k[6] = C), (k[7] = n))
          : (n = k[7]))
      let { data: D, isLoading: L } = (0, V.Kj)(n),
        F = (0, w.l)(),
        W = (0, es.BT)(D ?? [], F),
        G = W?.plugin.installed === !0
      k[8] !== P ? ((o = (0, a.jsx)(e6, { browserFamily: P })), (k[8] = P), (k[9] = o)) : (o = k[9])
      let q = o
      k[10] !== P ? ((r = { browserFamily: P }), (k[10] = P), (k[11] = r)) : (r = k[11])
      let H = (0, z.Rn)(r),
        K = Q.appServices?.chromiumBrowser,
        { platform: Z } = (0, O.V)()
      if (L && null == W) {
        let e, s, t
        return (
          k[12] !== q ? ((e = (0, a.jsx)(el, { current: q })), (k[12] = q), (k[13] = e)) : (e = k[13]),
          k[14] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(eV.j, {
                children: (0, a.jsx)(f.A, {
                  id: "settings.computerUse.browser.loading",
                  defaultMessage: "Loading browser settings\u2026",
                }),
              })),
              (k[14] = s))
            : (s = k[14]),
          k[15] !== e || k[16] !== q
            ? ((t = (0, a.jsx)(J.P, { backSlot: e, title: q, children: s })), (k[15] = e), (k[16] = q), (k[17] = t))
            : (t = k[17]),
          t
        )
      }
      if (!L && !G && !H.isLoading && !H.isInstalled && null == H.detectionError) {
        let e
        return (
          k[18] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(b.C5, { to: "/settings/computer-use", replace: !0 })), (k[18] = e))
            : (e = k[18]),
          e
        )
      }
      ;(k[19] !== H.detectionError || k[20] !== H.retry
        ? ((c =
            null != H.detectionError &&
            (0, a.jsx)(U.$, {
              color: "secondary",
              onClick: H.retry,
              size: "toolbar",
              children: (0, a.jsx)(f.A, { id: "settings.computerUse.browser.retryDetection", defaultMessage: "Retry" }),
            })),
          (k[19] = H.detectionError),
          (k[20] = H.retry),
          (k[21] = c))
        : (c = k[21]),
        k[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(f.A, {
              id: "settings.computerUse.browser.reinstallExtension",
              defaultMessage: "Reinstall extension",
            })),
            (k[22] = u))
          : (u = k[22]),
        k[23] !== P || k[24] !== H.installUrl
          ? ((g = (0, a.jsx)(ss, { browserFamily: P, storeUrl: H.installUrl, children: u })),
            (k[23] = P),
            (k[24] = H.installUrl),
            (k[25] = g))
          : (g = k[25]))
      let Y = null == K || null == H.installedExtensionId || H.isLoading
      return (
        k[26] !== P || k[27] !== H.installedExtensionId || k[28] !== _
          ? ((p = () => {
              null != K &&
                null != H.installedExtensionId &&
                K.openExtensionSettings({ browserFamily: P, extensionId: H.installedExtensionId }).catch(() => {
                  _.get(E.Id).danger(
                    (0, a.jsx)(f.A, {
                      id: "settings.computerUse.browser.openExtensionSettingsError",
                      defaultMessage: "Unable to open browser extension settings",
                    }),
                    { errorAnalytics: { toastId: "settings.computerUse.browser.openExtensionSettingsError" } },
                  )
                })
            }),
            (k[26] = P),
            (k[27] = H.installedExtensionId),
            (k[28] = _),
            (k[29] = p))
          : (p = k[29]),
        k[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, a.jsx)(f.A, {
              id: "settings.computerUse.browser.removeExtension",
              defaultMessage: "Remove extension",
            })),
            (k[30] = h))
          : (h = k[30]),
        k[31] !== Y || k[32] !== p
          ? ((x = (0, a.jsx)(a.Fragment, {
              children: (0, a.jsx)(U.$, { color: "danger", disabled: Y, onClick: p, size: "toolbar", children: h }),
            })),
            (k[31] = Y),
            (k[32] = p),
            (k[33] = x))
          : (x = k[33]),
        k[34] !== x || k[35] !== c || k[36] !== g
          ? ((y = (0, a.jsxs)("div", { className: "flex items-center gap-2", children: [c, g, x] })),
            (k[34] = x),
            (k[35] = c),
            (k[36] = g),
            (k[37] = y))
          : (y = k[37]),
        k[38] !== q ? ((j = (0, a.jsx)(el, { current: q })), (k[38] = q), (k[39] = j)) : (j = k[39]),
        k[40] !== H
          ? ((A =
              null != H.detectionError
                ? (0, a.jsx)(B.y, { status: H })
                : !H.isLoading && (0, a.jsx)(sl, { installed: H.isInstalled })),
            (k[40] = H),
            (k[41] = A))
          : (A = k[41]),
        k[42] !== P || k[43] !== H.detectionError || k[44] !== Z
          ? ((v =
              null != H.detectionError &&
              (0, a.jsx)(er.X, {
                children: (0, a.jsx)(ed.ic, {
                  control: null,
                  label:
                    "permission-denied" === H.detectionError && "macOS" === Z
                      ? (0, a.jsx)(f.A, {
                          id: "settings.computerUse.browser.permissionDenied",
                          defaultMessage:
                            "Allow this app to access {browserName} in System Settings \u2192 Privacy & Security \u2192 Files & Folders, then retry",
                          values: { browserName: d.Ypn[P].displayName },
                        })
                      : (0, a.jsx)(f.A, {
                          id: "settings.computerUse.browser.detectionFailed",
                          defaultMessage: "Check this app\u2019s permission to read browser data, then retry",
                        }),
                }),
              })),
            (k[42] = P),
            (k[43] = H.detectionError),
            (k[44] = Z),
            (k[45] = v))
          : (v = k[45]),
        k[46] !== N.available
          ? ((M = (0, a.jsx)(ee.Q, { backend: "chrome", showWebMcp: N.available })), (k[46] = N.available), (k[47] = M))
          : (M = k[47]),
        k[48] !== y || k[49] !== j || k[50] !== A || k[51] !== v || k[52] !== M || k[53] !== q
          ? ((S = (0, a.jsxs)(J.P, {
              scrollAreaClassName: "@container-size",
              action: y,
              backSlot: j,
              subtitle: A,
              subtitleClassName: "flex",
              title: q,
              children: [v, M],
            })),
            (k[48] = y),
            (k[49] = j),
            (k[50] = A),
            (k[51] = v),
            (k[52] = M),
            (k[53] = q),
            (k[54] = S))
          : (S = k[54]),
        S
      )
    }
    function sl(e) {
      let s,
        t,
        i,
        n,
        o,
        r = (0, l.c)(12),
        { installed: c } = e,
        d = c
          ? "bg-[var(--app-color-background-status-success)] text-[var(--color-text-success)]"
          : "bg-chart-red/10 text-chart-red"
      r[0] !== d
        ? ((s = (0, u.A)("inline-flex w-max items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium", d)),
          (r[0] = d),
          (r[1] = s))
        : (s = r[1])
      let m = c ? "bg-[var(--app-color-icon-success)]" : "bg-chart-red"
      return (
        r[2] !== m ? ((t = (0, u.A)("h-2 w-2 rounded-full", m)), (r[2] = m), (r[3] = t)) : (t = r[3]),
        r[4] !== t ? ((i = (0, a.jsx)("span", { className: t })), (r[4] = t), (r[5] = i)) : (i = r[5]),
        r[6] !== c
          ? ((n = c
              ? (0, a.jsx)(f.A, { id: "settings.computerUse.chrome.installed", defaultMessage: "Installed" })
              : (0, a.jsx)(f.A, { id: "settings.computerUse.chrome.notInstalled", defaultMessage: "Not installed" })),
            (r[6] = c),
            (r[7] = n))
          : (n = r[7]),
        r[8] !== s || r[9] !== i || r[10] !== n
          ? ((o = (0, a.jsxs)("span", { className: s, children: [i, n] })),
            (r[8] = s),
            (r[9] = i),
            (r[10] = n),
            (r[11] = o))
          : (o = r[11]),
        o
      )
    }
    function si() {
      let e,
        s,
        t,
        n,
        o,
        r,
        d,
        u,
        g = (0, l.c)(21),
        p = (0, m.gh)(X.u),
        h = (0, m.Ul)(K.XF)
      g[0] !== p
        ? ((e = {
            mutationFn: K.zz,
            onSuccess: (e) => {
              p.query.setData(K.XF, e)
            },
          }),
          (g[0] = p),
          (g[1] = e))
        : (e = g[1])
      let x = (0, c.n)(e)
      if (null == h.data) return null
      g[2] !== h.data ? ((s = (0, e$.cZ)(h.data)), (g[2] = h.data), (g[3] = s)) : (s = g[3])
      let b = s,
        y = h.isLoading || x.isPending
      ;(g[4] !== b.title ? ((t = (0, a.jsx)(f.A, { ...b.title })), (g[4] = b.title), (g[5] = t)) : (t = g[5]),
        g[6] !== y || g[7] !== t
          ? ((n = (0, a.jsx)(eg.vg, {
              className: "w-max max-w-full",
              contentClassName: "flex-none",
              disabled: y,
              children: t,
            })),
            (g[6] = y),
            (g[7] = t),
            (g[8] = n))
          : (n = g[8]))
      let j = h.isLoading || x.isPending
      return (
        g[9] !== b.title || g[10] !== x
          ? ((o = e$.JA.map((e) =>
              (0, a.jsx)(
                k.ms.Item,
                {
                  onSelect: () => {
                    x.mutate(e.value)
                  },
                  rightIconAsset: b.title.id === e.label.id ? i.G : void 0,
                  children: (0, a.jsx)("span", { className: "text-sm", children: (0, a.jsx)(f.A, { ...e.label }) }),
                },
                e.value,
              ),
            )),
            (g[9] = b.title),
            (g[10] = x),
            (g[11] = o))
          : (o = g[11]),
        g[12] !== o
          ? ((r = (0, a.jsx)("div", { className: "w-max max-w-[calc(100vw-2rem)]", children: o })),
            (g[12] = o),
            (g[13] = r))
          : (r = g[13]),
        g[14] !== n || g[15] !== j || g[16] !== r
          ? ((d = (0, a.jsx)(k.Ab, { triggerButton: n, align: "start", disabled: j, children: r })),
            (g[14] = n),
            (g[15] = j),
            (g[16] = r),
            (g[17] = d))
          : (d = g[17]),
        g[18] !== b || g[19] !== d
          ? ((u = (0, a.jsx)(eo.ek, { entry: b, children: d })), (g[18] = b), (g[19] = d), (g[20] = u))
          : (u = g[20]),
        u
      )
    }
    function sn() {
      let e,
        s,
        t,
        i,
        n,
        o,
        r,
        d = (0, l.c)(18),
        u = (0, m.gh)(X.u),
        g = (0, x.A)(),
        p = (0, m.Ul)(K.WP)
      d[0] !== u
        ? ((e = {
            mutationFn: K._o,
            onSuccess: (e) => {
              if (
                (u.query.setData(K.WP, (s) => ({
                  computerIconDataURL: s?.computerIconDataURL ?? null,
                  enabled: e,
                  lockIconDataURL: s?.lockIconDataURL ?? null,
                })),
                null != e)
              ) {
                if (e)
                  return void u
                    .get(E.Id)
                    .success(
                      (0, a.jsx)(f.A, {
                        id: "settings.computerUse.backgroundAuth.enabled",
                        defaultMessage: "Locked use enabled",
                      }),
                    )
                u.get(E.Id).success(
                  (0, a.jsx)(f.A, {
                    id: "settings.computerUse.backgroundAuth.disabled",
                    defaultMessage: "Locked use disabled",
                  }),
                )
              }
            },
            onError: () => {
              u.get(E.Id).danger(
                (0, a.jsx)(f.A, {
                  id: "settings.computerUse.backgroundAuth.saveError",
                  defaultMessage: "Unable to update Locked use",
                }),
                { errorAnalytics: { toastId: "settings.computerUse.backgroundAuth.saveError" } },
              )
            },
          }),
          (d[0] = u),
          (d[1] = e))
        : (e = d[1])
      let h = (0, c.n)(e)
      if (p.data?.enabled == null) return null
      ;(d[2] !== p.data.computerIconDataURL || d[3] !== p.data.lockIconDataURL
        ? ((s =
            null != p.data.computerIconDataURL && null != p.data.lockIconDataURL
              ? (0, a.jsx)(eq.v, {
                  children: (0, a.jsx)("span", {
                    className: "origin-center scale-55",
                    children: (0, a.jsx)(Y, {
                      computerImageDataUrl: p.data.computerIconDataURL,
                      lockImageDataUrl: p.data.lockIconDataURL,
                    }),
                  }),
                })
              : null),
          (d[2] = p.data.computerIconDataURL),
          (d[3] = p.data.lockIconDataURL),
          (d[4] = s))
        : (s = d[4]),
        d[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(f.A, { ...e$.FJ.description, values: { a: so } })), (d[5] = t))
          : (t = d[5]),
        d[6] !== g
          ? ((i = g.formatMessage({
              id: "settings.computerUse.backgroundAuth.ariaLabel",
              defaultMessage: "Enable Locked use",
            })),
            (d[6] = g),
            (d[7] = i))
          : (i = d[7]))
      let b = p.isLoading || h.isPending
      return (
        d[8] !== h
          ? ((n = (e) => {
              h.mutate(e)
            }),
            (d[8] = h),
            (d[9] = n))
          : (n = d[9]),
        d[10] !== p.data.enabled || d[11] !== i || d[12] !== b || d[13] !== n
          ? ((o = (0, a.jsx)(N.l, { ariaLabel: i, checked: p.data.enabled, disabled: b, onChange: n })),
            (d[10] = p.data.enabled),
            (d[11] = i),
            (d[12] = b),
            (d[13] = n),
            (d[14] = o))
          : (o = d[14]),
        d[15] !== s || d[16] !== o
          ? ((r = (0, a.jsx)(eu.t, {
              children: (0, a.jsx)(eo.GC, { entry: e$.FJ, icon: s, description: t, control: o }),
            })),
            (d[15] = s),
            (d[16] = o),
            (d[17] = r))
          : (r = d[17]),
        r
      )
    }
    function so(e) {
      return (0, a.jsx)("a", {
        className: "inline-flex text-link-primary!",
        href: v.DU,
        target: "_blank",
        rel: "noreferrer",
        children: e,
      })
    }
    function sr() {
      let e,
        s,
        t,
        i = (0, l.c)(7),
        n = (0, m.gh)(X.u),
        o = (0, m.Ul)(K.OJ)
      if (
        (i[0] !== n
          ? ((e = () => {
              n.get(K.OJ).refetch()
            }),
            (s = [n]),
            (i[0] = n),
            (i[1] = e),
            (i[2] = s))
          : ((e = i[1]), (s = i[2])),
        (0, h.useEffect)(e, s),
        o.isLoading)
      ) {
        let e
        return (
          i[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(ec.u, {
                children: (0, a.jsx)(f.A, {
                  id: "settings.computerUse.allowedApps.loading",
                  defaultMessage: "Loading allowed apps\u2026",
                }),
              })),
              (i[3] = e))
            : (e = i[3]),
          e
        )
      }
      if (o.isError) {
        let e
        return (
          i[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("div", {
                className: "p-4 text-sm text-secondary",
                children: (0, a.jsx)(f.A, {
                  id: "settings.computerUse.allowedApps.loadError",
                  defaultMessage: "Unable to load allowed apps.",
                }),
              })),
              (i[4] = e))
            : (e = i[4]),
          e
        )
      }
      return (
        i[5] !== o.data ? ((t = (0, a.jsx)(sc, { approvals: o.data })), (i[5] = o.data), (i[6] = t)) : (t = i[6]),
        t
      )
    }
    function sc(e) {
      let s,
        t,
        i,
        n,
        o,
        r,
        d,
        u,
        g,
        p,
        b,
        y,
        j,
        w,
        A,
        v,
        k,
        P,
        _ = (0, l.c)(41),
        { approvals: C } = e,
        N = (0, m.gh)(X.u),
        I = (0, x.A)(),
        [D, T] = (0, h.useState)(null)
      _[0] !== N
        ? ((s = {
            mutationFn: sd,
            onSuccess: (e) => {
              ;(N.query.setData(K.OJ, e),
                N.get(E.Id).success(
                  (0, a.jsx)(f.A, {
                    id: "settings.computerUse.allowedApps.saved",
                    defaultMessage: "Allowed app removed",
                  }),
                ))
            },
            onError: () => {
              N.get(E.Id).danger(
                (0, a.jsx)(f.A, {
                  id: "settings.computerUse.allowedApps.saveError",
                  defaultMessage: "Unable to save allowed apps",
                }),
                { errorAnalytics: { toastId: "settings.computerUse.allowedApps.saveError" } },
              )
            },
          }),
          (_[0] = N),
          (_[1] = s))
        : (s = _[1])
      let L = (0, c.n)(s)
      _[2] !== D || _[3] !== L
        ? ((t = async () => {
            null != D && (await L.mutateAsync(D.bundleIdentifier), T(null))
          }),
          (_[2] = D),
          (_[3] = L),
          (_[4] = t))
        : (t = _[4])
      let R = t
      ;(_[5] !== C?.approvedApps ? ((i = C?.approvedApps ?? []), (_[5] = C?.approvedApps), (_[6] = i)) : (i = _[6]),
        _[7] !== I || _[8] !== L.isPending || _[9] !== i
          ? ((n = (0, a.jsx)(su, { approvedApps: i, intl: I, isSaving: L.isPending, onRequestRemoval: T })),
            (_[7] = I),
            (_[8] = L.isPending),
            (_[9] = i),
            (_[10] = n))
          : (n = _[10]))
      let F = null != D
      _[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = (e) => {
            e || T(null)
          }),
          (_[11] = o))
        : (o = _[11])
      let O = D?.displayName ?? ""
      _[12] !== O
        ? ((r = (0, a.jsx)(M.L3, {
            children: (0, a.jsx)(f.A, {
              id: "settings.computerUse.allowedApps.removeDialogTitle",
              defaultMessage: "Remove \u201C{displayName}\u201D from always allowed apps?",
              values: { displayName: O },
            }),
          })),
          (_[12] = O),
          (_[13] = r))
        : (r = _[13])
      let W = D?.displayName ?? ""
      return (
        _[14] !== W
          ? ((d = (0, a.jsx)(M.rr, {
              children: (0, a.jsx)(f.A, {
                id: "settings.computerUse.allowedApps.removeDialogSubtitle",
                defaultMessage: "ChatGPT will ask to use \u201C{displayName}\u201D in the next computer use session.",
                values: { displayName: W },
              }),
            })),
            (_[14] = W),
            (_[15] = d))
          : (d = _[15]),
        _[16] !== d || _[17] !== r
          ? ((u = (0, a.jsx)(S.OO, { children: (0, a.jsx)(S.c7, { title: r, subtitle: d }) })),
            (_[16] = d),
            (_[17] = r),
            (_[18] = u))
          : (u = _[18]),
        _[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = () => {
              T(null)
            }),
            (p = (0, a.jsx)(f.A, {
              id: "settings.computerUse.allowedApps.removeDialogCancel",
              defaultMessage: "Cancel",
            })),
            (_[19] = g),
            (_[20] = p))
          : ((g = _[19]), (p = _[20])),
        _[21] !== L.isPending
          ? ((b = (0, a.jsx)(U.$, { color: "ghost", disabled: L.isPending, onClick: g, children: p })),
            (_[21] = L.isPending),
            (_[22] = b))
          : (b = _[22]),
        _[23] !== R
          ? ((y = () => {
              R()
            }),
            (_[23] = R),
            (_[24] = y))
          : (y = _[24]),
        _[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, a.jsx)(f.A, {
              id: "settings.computerUse.allowedApps.removeDialogConfirm",
              defaultMessage: "Remove",
            })),
            (_[25] = j))
          : (j = _[25]),
        _[26] !== L.isPending || _[27] !== y
          ? ((w = (0, a.jsx)(U.$, { color: "danger", loading: L.isPending, onClick: y, children: j })),
            (_[26] = L.isPending),
            (_[27] = y),
            (_[28] = w))
          : (w = _[28]),
        _[29] !== b || _[30] !== w
          ? ((A = (0, a.jsx)(S.OO, { children: (0, a.jsxs)(S.Es, { children: [b, w] }) })),
            (_[29] = b),
            (_[30] = w),
            (_[31] = A))
          : (A = _[31]),
        _[32] !== u || _[33] !== A
          ? ((v = (0, a.jsxs)(S.R4, { children: [u, A] })), (_[32] = u), (_[33] = A), (_[34] = v))
          : (v = _[34]),
        _[35] !== v || _[36] !== F
          ? ((k = (0, a.jsx)(M.lG, { open: F, onOpenChange: o, size: "compact", children: v })),
            (_[35] = v),
            (_[36] = F),
            (_[37] = k))
          : (k = _[37]),
        _[38] !== k || _[39] !== n
          ? ((P = (0, a.jsxs)(a.Fragment, { children: [n, k] })), (_[38] = k), (_[39] = n), (_[40] = P))
          : (P = _[40]),
        P
      )
    }
    async function sd(e) {
      let s = await (0, K.Zw)(e)
      if (null == s) throw Error("Computer use app approvals are unavailable")
      return s
    }
    function su(e) {
      let s,
        t,
        i = (0, l.c)(12),
        { approvedApps: n, intl: r, isSaving: c, onRequestRemoval: d } = e
      if (0 === n.length) {
        let e
        return (
          i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(C.W, {
                layout: "settings-row",
                children: (0, a.jsx)(f.A, {
                  id: "settings.computerUse.allowedApps.emptyTitle",
                  defaultMessage: "None yet",
                }),
              })),
              (i[0] = e))
            : (e = i[0]),
          e
        )
      }
      if (i[1] !== n || i[2] !== r || i[3] !== c || i[4] !== d) {
        let e
        ;(i[6] !== r || i[7] !== c || i[8] !== d
          ? ((e = (e) =>
              (0, a.jsx)(
                ed.ic,
                {
                  icon: (0, a.jsx)(sm, { approvedApp: e }),
                  label: (0, a.jsx)("span", { className: "font-medium", children: e.displayName }),
                  description: (0, a.jsx)(f.A, {
                    id: "settings.computerUse.allowedApps.permissionHelp",
                    defaultMessage: "ChatGPT can use this app without asking",
                  }),
                  control: (0, a.jsx)(U.$, {
                    "aria-label": r.formatMessage(
                      {
                        id: "settings.computerUse.allowedApps.removeAriaLabel",
                        defaultMessage: "Remove {displayName}",
                      },
                      { displayName: e.displayName },
                    ),
                    color: "danger",
                    disabled: c,
                    onClick: () => {
                      d(e)
                    },
                    size: "icon",
                    children: (0, a.jsx)("span", {
                      className: "grid size-5 place-items-center",
                      children: (0, a.jsx)(_.I, { asset: o.c }),
                    }),
                  }),
                },
                e.bundleIdentifier,
              )),
            (i[6] = r),
            (i[7] = c),
            (i[8] = d),
            (i[9] = e))
          : (e = i[9]),
          (s = n.map(e)),
          (i[1] = n),
          (i[2] = r),
          (i[3] = c),
          (i[4] = d),
          (i[5] = s))
      } else s = i[5]
      return (i[10] !== s ? ((t = (0, a.jsx)(a.Fragment, { children: s })), (i[10] = s), (i[11] = t)) : (t = i[11]), t)
    }
    function sm(e) {
      let s,
        t = (0, l.c)(3),
        { approvedApp: i } = e
      return (
        t[0] !== i.displayName || t[1] !== i.iconDataURL
          ? ((s = (0, a.jsx)(eq.v, {
              children:
                null != i.iconDataURL
                  ? (0, a.jsx)("img", { alt: "", className: "size-full", draggable: !1, src: i.iconDataURL })
                  : (0, a.jsx)("span", {
                      className:
                        "flex size-full items-center justify-center bg-text/10 text-sm font-semibold text-codex-description",
                      children: i.displayName.slice(0, 1).toUpperCase(),
                    }),
            })),
            (t[0] = i.displayName),
            (t[1] = i.iconDataURL),
            (t[2] = s))
          : (s = t[2]),
        s
      )
    }
  },
  PzrE(e, s, t) {
    var a = t("fo2r"),
      l = t("meUz"),
      i = t("H5Qk"),
      n = t("wLMK"),
      o = t("Epxj"),
      r = t("OWtl"),
      c = t("ndjw"),
      d = t("dWmd"),
      u = t("wRsh")
    t("G5p6")
    var m = t("jBHQ"),
      g = t("tgIT")
    let p = "/settings/computer-use/messages",
      h = {
        sendAccess: {
          section: "computer-use",
          path: p,
          id: "messages-send-access",
          title: (0, i.zR)({ id: "settings.computerUse.messages.sendAccess.title", defaultMessage: "Send access" }),
          keywords: [g.m.messages],
        },
        readAccess: {
          section: "computer-use",
          path: p,
          id: "messages-read-access",
          title: (0, i.zR)({ id: "settings.computerUse.messages.readAccess.title", defaultMessage: "Read access" }),
          keywords: [g.m.messages],
        },
        allowAll: {
          section: "computer-use",
          path: p,
          id: "messages-allow-all-sends",
          title: (0, i.zR)({
            id: "settings.computerUse.messages.sendAccess.allowAll",
            defaultMessage: "Always allow sending to all chats",
          }),
          description: (0, i.zR)({
            id: "settings.computerUse.messages.sendAccess.allowAllDescription",
            defaultMessage:
              "When on, ChatGPT can send to any chat without asking you to approve the message or its recipients",
          }),
        },
        readPolicy: {
          section: "computer-use",
          path: p,
          id: "messages-reading-behavior",
          title: (0, i.zR)({
            id: "settings.computerUse.messages.readAccess.policyLabel",
            defaultMessage: "Reading behavior",
          }),
        },
      },
      f = (0, a.i1)(r.u, (e, { get: s }) => {
        if ("local" !== e || s(n.V, { enabled: !1 }).data?.platform !== "darwin" || !s(m.P, "419294242")) return []
        let { data: t } = s(o.qF, { accountId: null, cacheOnly: !0, hostId: e, roots: [] }),
          a = s(c.d7, { hostId: e }, { enabled: !1 }).data?.homeDirectory,
          i = (0, u.N)(t ?? [], l.ovW, a)
        if (i?.plugin.installed !== !0) return []
        let r = [h.sendAccess, h.readAccess],
          g = s(d.rX, { enabled: !1 })
        g.isError || null == g.data || r.push(h.allowAll)
        let p = s(d.Ks, { enabled: !1 })
        return (p.isError || null == p.data || r.push(h.readPolicy), r)
      })
    t.d(s, {}, { L2: h, V5: f, by: p })
  },
  QfeY(e, s, t) {
    var a = t("alUj"),
      l = t("niyd"),
      i = t("on57")
    t.d(
      s,
      {},
      {
        v: function (e) {
          let s,
            t,
            n = (0, l.c)(6),
            { bordered: o, children: r, size: c } = e,
            d = 36 === (void 0 === c ? 36 : c) ? "size-9 rounded-md" : "size-10 rounded-lg",
            u = void 0 !== o && o && "border border-default"
          return (
            n[0] !== d || n[1] !== u
              ? ((s = (0, i.A)("flex shrink-0 items-center justify-center overflow-hidden", d, u)),
                (n[0] = d),
                (n[1] = u),
                (n[2] = s))
              : (s = n[2]),
            n[3] !== r || n[4] !== s
              ? ((t = (0, a.jsx)("span", { className: s, children: r })), (n[3] = r), (n[4] = s), (n[5] = t))
              : (t = n[5]),
            t
          )
        },
      },
    )
  },
  vETs(e, s, t) {
    t.d(s, { Z: () => I })
    var a = t("alUj"),
      l = t("niyd"),
      i = t("JyQW"),
      n = t("FpYB")
    let o = (0, t("xvF4").a)({
      name: "chevron-down-md-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 5.25, y: 9.25, width: 13.5, height: 7.292969 },
        visualBounds: { x: 5.25, y: 9.25, width: 13.5, height: 7.292969 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 5.25, y: 9.25, width: 13.5, height: 7.292969 },
        center: { x: 12, y: 12.896485 },
        insets: { top: 9.25, right: 5.25, bottom: 7.457031, left: 5.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12.896485 }, foreground: { x: 12, y: 12.896485 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M17.475 9.46875c0.28125-0.3 0.76875-0.3 1.05 0 0.3 0.3 0.3 0.76875 0 1.06875l-5.64375 5.64375c-0.4875 0.4875-1.275 0.4875-1.7625 0l-5.64375-5.64375c-0.3-0.3-0.3-0.76875 0-1.06875 0.28125-0.3 0.76875-0.3 1.05 0l5.475 5.475 5.475-5.475z" fill="currentColor"/>',
      ],
    })
    var r = t("FAPe"),
      c = t("D8DZ"),
      d = t("on57"),
      u = t("Haiv"),
      m = t("SqAt"),
      g = t("Uokk"),
      p = t("VsZQ"),
      h = t("To5n"),
      f = t("FvYa"),
      x = t("ygO2"),
      b = t("MrQ5"),
      y = t("HOLv"),
      j = t("evwP"),
      w = t("f38C"),
      A = t("F0xz"),
      v = t("a0aG"),
      U = t("Yewb"),
      M = t("jEyg"),
      S = t("ugfi"),
      k = t("pO0d"),
      P = t("QfeY"),
      _ = t("I7Ou"),
      C = t("AWNZ"),
      E = t("ZEx5")
    let N = (0, a.jsx)(y.I, { className: "text-secondary", "aria-hidden": !1, asset: r.k })
    function I(e) {
      let s,
        t,
        n,
        r,
        c,
        p,
        f = (0, l.c)(40),
        {
          emptyStateTitle: b,
          iconSize: w,
          installButtonLabel: P,
          items: N,
          pluginsQuery: I,
          selectedHostId: L,
          unavailableItems: R,
        } = e,
        O = void 0 === w ? 40 : w
      f[0] !== R ? ((s = void 0 === R ? [] : R), (f[0] = R), (f[1] = s)) : (s = f[1])
      let W = s,
        z = (0, h.Zp)(),
        { installPlugin: B, status: G } = (0, U.XY)()
      f[2] !== L ? ((t = { hostId: L }), (f[2] = L), (f[3] = t)) : (t = f[3])
      let { pendingPluginId: q, setPluginEnabled: V } = (0, S.zQ)(t)
      f[4] !== L ? ((n = { hostId: L }), (f[4] = L), (f[5] = n)) : (n = f[5])
      let { pendingUninstallPluginId: H, uninstallPlugin: Q } = (0, S.XV)(n),
        X = G?.hostId === L ? G.pluginId : null,
        K = q ?? X ?? H,
        Z = N.length + W.length
      if (I.isLoading && 0 === Z) {
        let e
        return (
          f[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(E.t, {
                className: "box-content min-h-[var(--height-token-settings-row)] justify-center",
                children: (0, a.jsx)(_.u, {
                  children: (0, a.jsx)(g.A, {
                    id: "settings.plugins.controls.loading",
                    defaultMessage: "Loading plugins\u2026",
                  }),
                }),
              })),
              (f[6] = e))
            : (e = f[6]),
          e
        )
      }
      if (null != I.errorMessage) {
        let e
        return (
          f[7] !== I
            ? ((e = (0, a.jsx)(E.t, {
                children:
                  null != I.retry
                    ? (0, a.jsx)(k.iu, {
                        action: (0, a.jsx)(x.$, {
                          color: "secondary",
                          size: "toolbar",
                          onClick: () => void I.retry?.(),
                          children: (0, a.jsx)(g.A, { id: "settings.plugins.controls.retry", defaultMessage: "Retry" }),
                        }),
                        label: (0, a.jsx)("span", { role: "alert", children: I.errorMessage }),
                      })
                    : (0, a.jsx)(j.W, { layout: "settings-row", children: I.errorMessage }),
              })),
              (f[7] = I),
              (f[8] = e))
            : (e = f[8]),
          e
        )
      }
      if (0 === Z) {
        let e
        return (
          f[9] !== b
            ? ((e = (0, a.jsx)(E.t, { children: (0, a.jsx)(j.W, { layout: "settings-row", children: b }) })),
              (f[9] = b),
              (f[10] = e))
            : (e = f[10]),
          e
        )
      }
      if (
        f[11] !== O ||
        f[12] !== P ||
        f[13] !== B ||
        f[14] !== N ||
        f[15] !== z ||
        f[16] !== K ||
        f[17] !== I.reload ||
        f[18] !== L ||
        f[19] !== V ||
        f[20] !== Q
      ) {
        let e
        ;(f[22] !== O ||
        f[23] !== P ||
        f[24] !== B ||
        f[25] !== z ||
        f[26] !== K ||
        f[27] !== I.reload ||
        f[28] !== L ||
        f[29] !== V ||
        f[30] !== Q
          ? ((e = (e) =>
              "disclosure" === e.kind
                ? (0, a.jsx)(
                    C.kG,
                    {
                      ariaExpanded: e.expanded,
                      edgeRounding: "none",
                      onClick: e.onToggleExpanded,
                      trailing: (0, a.jsx)(y.I, {
                        className: (0, d.A)("text-secondary", e.expanded && "rotate-180"),
                        asset: o,
                        "aria-hidden": !1,
                      }),
                      description: e.description,
                      icon: D(e.icon, O),
                      label: e.title,
                    },
                    e.id,
                  )
                : "unavailable" === e.kind
                  ? (0, a.jsx)(T, { iconSize: O, item: e }, e.id)
                  : "app" === e.kind
                    ? (0, a.jsx)(
                        C.ic,
                        {
                          control:
                            null == e.action && !1 === e.showEnableToggle
                              ? null
                              : (0, a.jsxs)("div", {
                                  className: "flex shrink-0 items-center gap-2",
                                  children: [
                                    e.action,
                                    !1 === e.showEnableToggle
                                      ? null
                                      : (0, a.jsx)(i.m, {
                                          content: e.toggleTooltip,
                                          children: (0, a.jsx)(A.l, {
                                            ariaLabel: e.toggleAriaLabel,
                                            checked: e.enabled,
                                            disabled: !0 === e.isPending,
                                            onChange: e.onToggleEnabled,
                                          }),
                                        }),
                                  ],
                                }),
                          description: e.description,
                          icon: D(e.icon, O),
                          label: e.title,
                          searchAnchor: e.searchEntry?.id,
                        },
                        e.id,
                      )
                    : (0, a.jsx)(
                        F,
                        {
                          anchored: !0,
                          iconSize: O,
                          installButtonLabel: P,
                          isPending: K === e.plugin.plugin.id,
                          item: e,
                          onInstallPlugin: (s) => {
                            B(s, {
                              browserFamily: e.browserFamily,
                              hostId: L,
                              marketplaceAnalytics: v.F.settings,
                              onSuccess: I.reload,
                            })
                          },
                          onOpenPluginDetails: (e) => {
                            z((0, M.CL)(e, { hostId: L, breadcrumb: "settings" }))
                          },
                          onToggleInstalledPluginEnabled: (s, t) => {
                            V({ pluginId: s.plugin.id, pluginDisplayName: e.displayName ?? (0, u.V)(s), enabled: t })
                          },
                          onUninstallPlugin: (e) => {
                            Q({
                              marketplaceName: e.marketplaceName,
                              pluginDisplayName: (0, u.V)(e),
                              pluginId: e.plugin.id,
                              pluginName: e.plugin.name,
                              requestPluginId: (0, m.RQ)(e),
                            })
                          },
                        },
                        e.id ?? e.plugin.plugin.id,
                      )),
            (f[22] = O),
            (f[23] = P),
            (f[24] = B),
            (f[25] = z),
            (f[26] = K),
            (f[27] = I.reload),
            (f[28] = L),
            (f[29] = V),
            (f[30] = Q),
            (f[31] = e))
          : (e = f[31]),
          (r = N.map(e)),
          (f[11] = O),
          (f[12] = P),
          (f[13] = B),
          (f[14] = N),
          (f[15] = z),
          (f[16] = K),
          (f[17] = I.reload),
          (f[18] = L),
          (f[19] = V),
          (f[20] = Q),
          (f[21] = r))
      } else r = f[21]
      if (f[32] !== O || f[33] !== W) {
        let e
        ;(f[35] !== O
          ? ((e = (e) => (0, a.jsx)(T, { iconSize: O, item: e }, e.id)), (f[35] = O), (f[36] = e))
          : (e = f[36]),
          (c = W.map(e)),
          (f[32] = O),
          (f[33] = W),
          (f[34] = c))
      } else c = f[34]
      return (
        f[37] !== r || f[38] !== c
          ? ((p = (0, a.jsx)(a.Fragment, { children: (0, a.jsxs)(E.t, { children: [r, c] }) })),
            (f[37] = r),
            (f[38] = c),
            (f[39] = p))
          : (p = f[39]),
        p
      )
    }
    function D(e, s) {
      return (0, a.jsx)(P.v, { bordered: !0, size: s, children: e ?? N })
    }
    function T(e) {
      let s,
        t,
        i = (0, l.c)(7),
        { iconSize: n, item: o } = e,
        r = o.title,
        c = o.description
      return (
        i[0] !== n || i[1] !== o.icon ? ((s = D(o.icon, n)), (i[0] = n), (i[1] = o.icon), (i[2] = s)) : (s = i[2]),
        i[3] !== o.description || i[4] !== o.title || i[5] !== s
          ? ((t = (0, a.jsx)(C.ic, { className: "opacity-60", label: r, description: c, icon: s, control: L })),
            (i[3] = o.description),
            (i[4] = o.title),
            (i[5] = s),
            (i[6] = t))
          : (t = i[6]),
        t
      )
    }
    function L(e) {
      return (0, a.jsx)(A.l, { ...e, checked: !1, className: "disabled:opacity-100", disabled: !0, onChange: R })
    }
    function R() {}
    function F(e) {
      let s,
        t,
        o,
        r,
        m,
        h,
        y,
        j,
        v,
        U = (0, l.c)(41),
        {
          anchored: M,
          iconSize: S,
          installButtonLabel: _,
          isPending: E,
          item: I,
          onInstallPlugin: D,
          onOpenPluginDetails: T,
          onToggleInstalledPluginEnabled: L,
          onUninstallPlugin: R,
        } = e,
        F = (0, p.A)()
      U[0] !== I.displayName || U[1] !== I.plugin
        ? ((s = I.displayName ?? (0, u.V)(I.plugin)), (U[0] = I.displayName), (U[1] = I.plugin), (U[2] = s))
        : (s = U[2])
      let O = s,
        W = I.plugin.plugin.installed
      ;(U[3] !== _ ||
      U[4] !== F ||
      U[5] !== W ||
      U[6] !== E ||
      U[7] !== I ||
      U[8] !== D ||
      U[9] !== L ||
      U[10] !== R ||
      U[11] !== O
        ? ((t = W
            ? (0, a.jsxs)(a.Fragment, {
                children: [
                  !0 === I.showManageActions
                    ? (0, a.jsx)("div", {
                        className:
                          "invisible opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100",
                        children: (0, a.jsxs)(b.Ab, {
                          align: "end",
                          contentWidth: "sm",
                          triggerButton: (0, a.jsx)(w.p, {
                            size: "toolbar",
                            label: F.formatMessage({
                              id: "settings.pluginControls.moreActions",
                              defaultMessage: "More actions",
                            }),
                          }),
                          children: [
                            null == I.onTryInChat
                              ? null
                              : (0, a.jsx)(b.ms.Item, {
                                  leftIconAsset: n.Z,
                                  onSelect: () => {
                                    I.onTryInChat?.(I.plugin)
                                  },
                                  children: (0, a.jsx)(g.A, {
                                    id: "settings.pluginControls.tryItNow",
                                    defaultMessage: "Try now",
                                  }),
                                }),
                            (0, a.jsx)(b.ms.Item, {
                              leftIconAsset: c.c,
                              tone: "destructive",
                              disabled: E,
                              onSelect: () => {
                                R(I.plugin)
                              },
                              children: (0, a.jsx)(g.A, {
                                id: "settings.pluginControls.delete",
                                defaultMessage: "Delete",
                              }),
                            }),
                          ],
                        }),
                      })
                    : null,
                  !1 === I.showEnableToggle
                    ? null
                    : (0, a.jsx)(i.m, {
                        content: I.plugin.plugin.enabled
                          ? (0, a.jsx)(g.A, {
                              id: "settings.pluginControls.disableToggleTooltip",
                              defaultMessage: "Disable {pluginName}",
                              values: { pluginName: O },
                            })
                          : (0, a.jsx)(g.A, {
                              id: "settings.pluginControls.enableToggleTooltip",
                              defaultMessage: "Enable {pluginName}",
                              values: { pluginName: O },
                            }),
                        children: (0, a.jsx)(A.l, {
                          checked: I.plugin.plugin.enabled,
                          disabled: E,
                          ariaLabel: F.formatMessage(
                            { id: "settings.pluginControls.toggleAria", defaultMessage: "Toggle {pluginName}" },
                            { pluginName: O },
                          ),
                          onChange: (e) => {
                            L(I.plugin, e)
                          },
                        }),
                      }),
                ],
              })
            : (0, a.jsx)(i.m, {
                content: (0, a.jsx)(g.A, {
                  id: "settings.pluginControls.installTooltip",
                  defaultMessage: "Install {pluginName}",
                  values: { pluginName: O },
                }),
                children: (0, a.jsx)("div", {
                  children: (0, a.jsx)(x.$, {
                    "aria-label": F.formatMessage(
                      { id: "settings.pluginControls.installTooltip", defaultMessage: "Install {pluginName}" },
                      { pluginName: O },
                    ),
                    color: "secondary",
                    disabled: E,
                    loading: E,
                    onClick: () => {
                      D(I.plugin)
                    },
                    size: "toolbar",
                    children: _,
                  }),
                }),
              })),
          (U[3] = _),
          (U[4] = F),
          (U[5] = W),
          (U[6] = E),
          (U[7] = I),
          (U[8] = D),
          (U[9] = L),
          (U[10] = R),
          (U[11] = O),
          (U[12] = t))
        : (t = U[12]),
        U[13] !== I.action || U[14] !== t
          ? ((o = (0, a.jsxs)("div", {
              className: "flex min-w-0 flex-wrap items-center justify-end gap-2",
              children: [I.action, t],
            })),
            (U[13] = I.action),
            (U[14] = t),
            (U[15] = o))
          : (o = U[15]))
      let z = o
      U[16] !== I.description || U[17] !== I.descriptionIndicator
        ? ((r =
            null == I.descriptionIndicator || null == I.description
              ? I.description
              : (0, a.jsxs)("span", {
                  className: "inline-flex max-w-full items-center gap-2",
                  children: [
                    (0, a.jsx)("span", {
                      className: (0, d.A)(
                        "h-2 w-2 shrink-0 rounded-full",
                        "success" === I.descriptionIndicator
                          ? "bg-[var(--app-color-icon-success)]"
                          : "bg-[var(--app-color-icon-error)]",
                      ),
                    }),
                    (0, a.jsx)("span", { className: "min-w-0", children: I.description }),
                  ],
                })),
          (U[16] = I.description),
          (U[17] = I.descriptionIndicator),
          (U[18] = r))
        : (r = U[18])
      let B = !1 !== I.showIconBorder
      ;(U[19] !== I.icon || U[20] !== I.plugin.logoDarkPath || U[21] !== I.plugin.logoPath || U[22] !== O
        ? ((m =
            I.icon ??
            (0, a.jsx)(f.R, {
              alt: O,
              className: "h-full w-full object-contain",
              logoDarkUrl: I.plugin.logoDarkPath,
              logoUrl: I.plugin.logoPath,
              fallback: N,
            })),
          (U[19] = I.icon),
          (U[20] = I.plugin.logoDarkPath),
          (U[21] = I.plugin.logoPath),
          (U[22] = O),
          (U[23] = m))
        : (m = U[23]),
        U[24] !== S || U[25] !== B || U[26] !== m
          ? ((h = (0, a.jsx)(P.v, { bordered: B, size: S, children: m })),
            (U[24] = S),
            (U[25] = B),
            (U[26] = m),
            (U[27] = h))
          : (h = U[27]),
        U[28] !== I.plugin || U[29] !== T
          ? ((y = () => T(I.plugin)), (U[28] = I.plugin), (U[29] = T), (U[30] = y))
          : (y = U[30]),
        U[31] !== z || U[32] !== I.title || U[33] !== r || U[34] !== h || U[35] !== y
          ? ((j = (0, a.jsx)(C.kG, {
              actions: z,
              edgeRounding: "none",
              wrapActions: !0,
              label: I.title,
              description: r,
              icon: h,
              onClick: y,
            })),
            (U[31] = z),
            (U[32] = I.title),
            (U[33] = r),
            (U[34] = h),
            (U[35] = y),
            (U[36] = j))
          : (j = U[36]))
      let G = j
      return (
        U[37] !== M || U[38] !== I.searchEntry || U[39] !== G
          ? ((v =
              M && null != I.searchEntry ? (0, a.jsx)(k.ek, { entry: I.searchEntry, anchored: !0, children: G }) : G),
            (U[37] = M),
            (U[38] = I.searchEntry),
            (U[39] = G),
            (U[40] = v))
          : (v = U[40]),
        v
      )
    }
  },
  wRsh(e, s, t) {
    var a = t("meUz"),
      l = t("oszP"),
      i = t("RHhA")
    t.d(
      s,
      {},
      {
        N: function (e, s, t) {
          let n = e.filter((e) => e.plugin.name === s || e.plugin.id.split("@")[0] === s),
            o = (0, a.v3D)((0, i.t)())
          return (
            (null == o ? void 0 : n.find((e) => e.marketplaceName === o)) ??
            n.find((e) => (0, a.foP)(e.marketplaceName)) ??
            n.find((e) => "openai-curated" === e.marketplaceName) ??
            n.find((e) => (0, l.W9)(t, e.marketplacePath)) ??
            null
          )
        },
      },
    )
  },
  GEsy(e, s, t) {
    var a = t("niyd"),
      l = t("AApV")
    t.d(
      s,
      {},
      {
        o: function (e, s) {
          let t,
            i,
            n = (0, a.c)(4),
            [o, r] = (0, l.useState)(e)
          return (
            n[0] !== s || n[1] !== e
              ? ((t = () => {
                  let t = window.setTimeout(() => r(e), s)
                  return () => window.clearTimeout(t)
                }),
                (i = [e, s]),
                (n[0] = s),
                (n[1] = e),
                (n[2] = t),
                (n[3] = i))
              : ((t = n[2]), (i = n[3])),
            (0, l.useEffect)(t, i),
            o
          )
        },
      },
    )
  },
  FAPe(e, s, t) {
    let a = (0, t("xvF4").a)({
      name: "plugin-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
        visualBounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
        center: { x: 12.247895, y: 11.999512 },
        insets: { top: 2.304688, right: 2.07843, bottom: 2.305664, left: 2.574219 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 12.247895, y: 11.999512 },
          foreground: { x: 12.247895, y: 11.999512 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.61875 2.30625c6.225 0 9.3 4.575 9.3 8.71875 0 1.7625-0.73125 3.54375-2.025 4.575-0.69375 0.54375-1.51875 0.8625-2.4 0.8625-0.7875 0-1.6125-0.24375-2.4375-0.75-0.80625 0.6375-1.78125 1.0875-2.83125 1.0875-0.975 0-1.9125-0.39375-2.7-1.2l-0.01875-0.01875-0.525-0.5625c-0.31875-0.31875-0.69375-0.73125-1.0125-1.06875-0.1875-0.1875-0.28125-0.43125-0.28125-0.69375 0-0.2625 0.09375-0.525 0.3-0.7125l0.3-0.28125-1.18125-1.2c-0.13125-0.15-0.20625-0.3375-0.20625-0.525 0-0.4125 0.3375-0.75 0.75-0.75 0.1875 0 0.39375 0.075 0.54375 0.225l1.1625 1.2 2.23125-2.1375-1.18125-1.2c-0.13125-0.15-0.20625-0.3375-0.20625-0.525 0-0.4125 0.3375-0.75 0.75-0.75 0.1875 0 0.39375 0.075 0.54375 0.225l1.1625 1.21875c0.31875-0.3 0.525-0.5625 0.99375-0.5625 0.2625 0 0.525 0.09375 0.73125 0.3l1.55625 1.65c0.76875 0.76875 1.125 1.66875 1.125 2.60625 0 0.9375-0.375 1.81875-0.91875 2.55 0.50625 0.2625 0.95625 0.375 1.35 0.375 0.54375 0 1.05-0.20625 1.4625-0.54375 0.88125-0.69375 1.4625-2.00625 1.4625-3.39375 0-3.4125-2.5125-7.21875-7.8-7.21875-4.40625 0-8.23125 3.375-8.53125 7.63125 0 0.20625-0.01875 0.4125-0.01875 0.6375 0 4.4625 3.3 8.11875 8.175 8.11875 1.95 0 3.8625-0.4875 5.2125-1.51875 0.13125-0.1125 0.3-0.15 0.45-0.15 0.4125 0 0.75 0.31875 0.75 0.73125 0 0.225-0.09375 0.45-0.28125 0.6-1.6875 1.3125-3.975 1.8375-6.13125 1.8375-5.775 0-9.675-4.3875-9.675-9.61875 0-0.24375 0.01875-0.50625 0.0375-0.75 0.35625-5.1 4.875-9.01875 10.0125-9.01875zM9.39375 13.275l1.18125 1.2375 0.0375 0.05625c0.50625 0.525 1.05 0.73125 1.6125 0.73125 0.075 0 0.13125 0 0.1875 0 0.6375-0.05625 1.35-0.39375 2.00625-1.03125 0.6-0.58125 1.14375-1.36875 1.14375-2.23125 0-0.525-0.20625-1.05-0.69375-1.575l-0.01875 0-1.21875-1.275-4.2375 4.0875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(s, {}, { k: a })
  },
}
//# sourceMappingURL=555256.30f110fb99.js.map
