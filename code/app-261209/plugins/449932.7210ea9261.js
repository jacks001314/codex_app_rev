export const __rspack_esm_ids = [449932]
export const __webpack_modules__ = {
  VVkm(e, n, l) {
    var i = l("niyd"),
      t = l("Qj3r"),
      a = l("GaA7"),
      s = l("rvFo")
    function r(e) {
      return ["new-chat-suggestion-source", "has-accessible-enabled-ambient-suggestion-app", e]
    }
    l.d(
      n,
      {},
      {
        T9: r,
        b4: function ({
          canUsePersonalizedSuggestions: e,
          generatedSuggestionsEnabled: n,
          hasGeneratedSuggestionsReadSettled: l,
          shouldUseCuratedNewChatPageSuggestions: i,
        }) {
          return !!i || !n || !e || l
        },
        fy: function (e) {
          var n, l
          let o,
            d,
            u,
            c = (0, i.c)(9),
            { accountId: p, enabled: g, hostId: m } = e
          return (
            c[0] !== p || c[1] !== m
              ? ((n = m), (l = p), (o = [...r(n), l]), (c[0] = p), (c[1] = m), (c[2] = o))
              : (o = c[2]),
            c[3] !== m
              ? ((d = async () =>
                  (await a.appServices.ambientSuggestions?.hasAccessibleAndEnabledApp({ hostId: m })) ?? !1),
                (c[3] = m),
                (c[4] = d))
              : (d = c[4]),
            c[5] !== g || c[6] !== o || c[7] !== d
              ? ((u = { queryKey: o, queryFn: d, enabled: g, retry: !1, staleTime: s.D.FIVE_MINUTES }),
                (c[5] = g),
                (c[6] = o),
                (c[7] = d),
                (c[8] = u))
              : (u = c[8]),
            (0, t.I)(u)
          )
        },
        o1: function ({ debugOverride: e, experimentEligible: n, personalized: l }) {
          return e ?? (n && l ? "generated" : "curated")
        },
        qH: function ({
          areNewChatPageSuggestionsLoading: e,
          hasProjectRoot: n,
          shouldShowHomeSuggestions: l,
          shouldUseCuratedNewChatPageSuggestions: i,
        }) {
          return !e && (!!i || (n && l))
        },
      },
    )
  },
  zvpH(e, n, l) {
    var i = l("GaA7"),
      t = l("q77y")
    let a = ["vscode", "ambient-suggestions"],
      s = ["vscode", "ambient-suggestions-refresh"]
    l.d(
      n,
      {},
      {
        Kd: function (e) {
          return [...s, JSON.stringify(e)]
        },
        SF: a,
        cM: s,
        tO: function (e) {
          return [...a, JSON.stringify(e)]
        },
        ty: async function (e, n) {
          let l = i.appServices?.ambientSuggestions
          null != l && (await (0, t.P)(l.refresh(e), n))
        },
      },
    )
  },
  oxjR(e, n, l) {
    var i = l("meUz"),
      t = l("VVkm"),
      a = l("zvpH"),
      s = l("sLlu"),
      r = l("oo2L")
    let o = [null, "science"]
    function d(e) {
      return e.isAccessible && e.isEnabled
    }
    l.d(
      n,
      {},
      {
        U: async function ({ hostId: e, queryClient: n, refreshAppsList: l }) {
          let u = n.getQueriesData({ queryKey: ["apps", "list", e] }),
            c = u.some(([, e]) => null != e) ? u.flatMap(([, e]) => e ?? []) : void 0,
            [p] = await Promise.all([l(), (0, s.y)(n, r.hH)])
          return (
            !(function ({ previousApps: e, nextApps: n }) {
              return null != e && !e.some(d) && n.some(d)
            })({ previousApps: c, nextApps: p }) ||
              (await (0, s.y)(n, (0, t.T9)(e)),
              await Promise.all(
                o.map((n) =>
                  (0, a.ty)({ domain: n, hostId: e, projectRoot: (0, i.DIv)(i.m20), mode: "first-plugin-connect" }),
                ),
              ),
              await Promise.all([n.invalidateQueries({ queryKey: a.SF }), n.invalidateQueries({ queryKey: a.cM })])),
            p
          )
        },
      },
    )
  },
  YXt9(e, n, l) {
    var i = l("alUj"),
      t = l("niyd"),
      a = l("aBXq")
    l.d(
      n,
      {},
      {
        L: function (e) {
          let n,
            l,
            s = (0, t.c)(9),
            { id: r, title: o, action: d, count: u, showDivider: c, children: p } = e
          return (
            s[0] !== d || s[1] !== u || s[2] !== c || s[3] !== o
              ? ((n =
                  null == o && null == d && null == u
                    ? null
                    : (0, i.jsx)(a.u, { action: d, count: u, showDivider: c, title: o })),
                (s[0] = d),
                (s[1] = u),
                (s[2] = c),
                (s[3] = o),
                (s[4] = n))
              : (n = s[4]),
            s[5] !== p || s[6] !== r || s[7] !== n
              ? ((l = (0, i.jsxs)("section", { className: "flex flex-col gap-4", id: r, children: [n, p] })),
                (s[5] = p),
                (s[6] = r),
                (s[7] = n),
                (s[8] = l))
              : (l = s[8]),
            l
          )
        },
      },
    )
  },
  XJRE(e, n, l) {
    l.d(
      n,
      {},
      {
        N: function (e, n, l) {
          return null != e && e.hostId === n && e.pluginId === l ? e.progress : null
        },
        q: function (e, n, l) {
          return null != e && e.hostId === n && e.pluginId === l ? e.phase : null
        },
      },
    )
  },
  Y1iR(e, n, l) {
    var i = l("meUz"),
      t = l("OiCI"),
      a = l("ygu7"),
      s = l("EEop")
    l("kfGJ")
    var r = l("TZ9K"),
      o = l("Yewb")
    let d = "connector_openai_plugin_creator"
    l.d(
      n,
      {},
      {
        P: async function (e, n, l) {
          let u = e.get(t.tT),
            c = () => !n.aborted && e.get(t.tT) === u
          if (null == u || !c()) return null
          let p = l?.hostId ?? i.iwv,
            g = { hostedAccountId: u, origin: "plugin_creator", requestedConnectorId: d, requiresAppSetup: !0 },
            m = (0, r._)(g),
            h = await e.queryClient.fetchQuery((0, a.cO)(d, u)).catch(() => null)
          if (!c()) return null
          if (h?.plugin_id == null) throw Error("Plugin Creator could not be loaded")
          let [f, x] = await Promise.all([
            e.query.fetch(s.Pc, {
              hostId: p,
              marketplacePath: null,
              pluginName: h.plugin_id,
              remoteMarketplaceName: i.vT_,
            }),
            m,
          ])
          if (!c()) return null
          let y = f.summary.remotePluginId ?? h.plugin_id
          return f.summary.installed &&
            f.summary.enabled &&
            null == f.summary.disabledReason &&
            "DISABLED_BY_ADMIN" !== f.summary.availability &&
            "ready" === x.kind
            ? { pluginId: y, setupStarted: !1 }
            : new Promise((t, a) => {
                let s = (e) => {
                    ;(n.removeEventListener("abort", r), t(e && c() ? { pluginId: y, setupStarted: !0 } : null))
                  },
                  r = () => s(!1)
                ;(n.addEventListener("abort", r, { once: !0 }),
                  (0, o.installPlugin)(
                    e,
                    {
                      connectionAppId: d,
                      displayName: f.summary.interface?.displayName ?? f.summary.name,
                      remotePluginId: y,
                      remoteMarketplaceName: i.vT_,
                    },
                    {
                      ...l,
                      ...g,
                      hostId: p,
                      onSuccess: () => s(!0),
                      onCancel: r,
                      onError: () => {
                        c() ? (n.removeEventListener("abort", r), a(Error("Plugin Creator setup failed"))) : r()
                      },
                    },
                  ) || r())
              })
        },
      },
    )
  },
  qAwZ(e, n, l) {
    var i = l("niyd"),
      t = l("Qj3r"),
      a = l("fo2r"),
      s = l("h6fL"),
      r = l("OAko"),
      o = l("EEop"),
      d = l("YjEp"),
      u = l("jaeI"),
      c = l("OWtl"),
      p = l("hZax"),
      g = l("rvFo"),
      m = l("eShZ"),
      h = l("d635"),
      f = l("ZqLP")
    function x(e) {
      let { plugin: n } = e
      return n
    }
    l.d(
      n,
      {},
      {
        P: function (e) {
          let n,
            l,
            y,
            b,
            _,
            j,
            A,
            v,
            S,
            I,
            w,
            P,
            k,
            M,
            E = (0, i.c)(68),
            { pluginId: C, hideAuthoringActions: T, children: U } = e,
            N = void 0 !== T && T,
            L = (0, a.gh)(c.u),
            { accountId: z, userId: O } = (0, s.As)()
          E[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = { preview: !1 }), (E[0] = n)) : (n = E[0])
          let { data: R, isLoading: q, isError: D } = (0, r.YL)(void 0, n)
          E[1] !== z || E[2] !== C
            ? ((l = (0, o.K0)(z, C, void 0, "catalog")), (E[1] = z), (E[2] = C), (E[3] = l))
            : (l = E[3])
          let G = null != z && !D && R?.id === z
          E[4] !== l || E[5] !== G
            ? ((y = { ...l, enabled: G, select: x, staleTime: g.D.ONE_MINUTE }), (E[4] = l), (E[5] = G), (E[6] = y))
            : (y = E[6])
          let { data: F, isLoading: B, isError: W, error: H, refetch: $ } = (0, t.I)(y),
            K = (0, p.Zj)("1355972088")
          ;((0, p.Zj)(f.c5),
            E[7] !== R || E[8] !== z || E[9] !== N || E[10] !== D || E[11] !== F
              ? ((b =
                  !N &&
                  !D &&
                  (0, u.o_)(R, z) &&
                  ((F?.scope === "WORKSPACE" && F.workspace_id === z) ||
                    (F?.scope === "USER" &&
                      F.creator_account_user_id === R.account_user_id &&
                      (null == F.workspace_id || F.workspace_id === z)))),
                (E[7] = R),
                (E[8] = z),
                (E[9] = N),
                (E[10] = D),
                (E[11] = F),
                (E[12] = b))
              : (b = E[12]))
          let V = b
          ;(E[13] !== z || E[14] !== C
            ? ((_ = { accountId: z, pluginId: C }), (E[13] = z), (E[14] = C), (E[15] = _))
            : (_ = E[15]),
            E[16] !== V ? ((j = { enabled: V }), (E[16] = V), (E[17] = j)) : (j = E[17]))
          let { data: Z, isLoading: Q, isFetching: Y, isError: J, refetch: X } = (0, a._U)(d.Tx, _, j)
          E[18] !== H || E[19] !== W
            ? ((A = W && m.FetchError.hasStatus(H, 401, 403, 404)), (E[18] = H), (E[19] = W), (E[20] = A))
            : (A = E[20])
          let ee = A
          E[21] !== R || E[22] !== z || E[23] !== ee || E[24] !== F || E[25] !== K || E[26] !== Z || E[27] !== O
            ? ((v =
                null == F || ee || R?.id !== z
                  ? null
                  : (0, f.RK)({
                      plugin: F,
                      account: R,
                      userId: O,
                      rbacEnabled: K,
                      canEditWithShares: Z?.current_user_permissions == null ? void 0 : (0, d.lY)(Z),
                      isSourceManaged: Z?.can_refresh_from_source === !0,
                    })),
              (E[21] = R),
              (E[22] = z),
              (E[23] = ee),
              (E[24] = F),
              (E[25] = K),
              (E[26] = Z),
              (E[27] = O),
              (E[28] = v))
            : (v = E[28])
          let en = v,
            el = V && J,
            ei = D || el ? null : en
          E[29] !== z || E[30] !== C
            ? ((S = ["plugins", "archive-upload", z, C]), (E[29] = z), (E[30] = C), (E[31] = S))
            : (S = E[31])
          let et = !N && !1
          ;(E[32] !== z || E[33] !== C
            ? ((I = (e) => {
                let { signal: n } = e
                if (null == z) throw Error("Plugin management requires an account")
                return (0, h.eb)(C, z, n)
              }),
              (E[32] = z),
              (E[33] = C),
              (E[34] = I))
            : (I = E[34]),
            E[35] !== S || E[36] !== et || E[37] !== I
              ? ((w = { queryKey: S, enabled: et, queryFn: I, staleTime: g.D.ONE_MINUTE }),
                (E[35] = S),
                (E[36] = et),
                (E[37] = I),
                (E[38] = w))
              : (w = E[38]))
          let { data: ea, isLoading: es, isError: er, refetch: eo } = (0, t.I)(w),
            ed = !N && ei?.canDelete,
            eu = !N && !1,
            ec = (N || !1) && ei?.canManageForWorkspace,
            ep = B || (null != z && !D && q) || (V && Q),
            eg = (W && !ee) || (null != z && D) || el,
            em = eg || (!N && !1),
            eh = null == en ? void 0 : F,
            ef = !D && en?.canEdit === !0,
            ex = en?.canOpenVisualEditor === !0,
            ey = Z?.can_refresh_from_source === !0,
            eb = !!ed,
            e_ = !!eu,
            ej = !!ec,
            eA = ep || (V && Y) || es
          return (
            E[39] !== $
              ? ((P = async () => {
                  let e = await $({ throwOnError: !0 })
                  return e.data?.release.version ?? null
                }),
                (E[39] = $),
                (E[40] = P))
              : (P = E[40]),
            E[41] !== D ||
            E[42] !== W ||
            E[43] !== J ||
            E[44] !== er ||
            E[45] !== $ ||
            E[46] !== X ||
            E[47] !== eo ||
            E[48] !== L ||
            E[49] !== V
              ? ((k = () => {
                  ;(W && $(),
                    D && L.queryClient.invalidateQueries({ queryKey: ["accounts", "check"] }),
                    V && J && X(),
                    er && eo())
                }),
                (E[41] = D),
                (E[42] = W),
                (E[43] = J),
                (E[44] = er),
                (E[45] = $),
                (E[46] = X),
                (E[47] = eo),
                (E[48] = L),
                (E[49] = V),
                (E[50] = k))
              : (k = E[50]),
            E[51] !== z ||
            E[52] !== U ||
            E[53] !== em ||
            E[54] !== ep ||
            E[55] !== eg ||
            E[56] !== el ||
            E[57] !== eh ||
            E[58] !== ef ||
            E[59] !== ex ||
            E[60] !== ey ||
            E[61] !== eb ||
            E[62] !== e_ ||
            E[63] !== ej ||
            E[64] !== eA ||
            E[65] !== P ||
            E[66] !== k
              ? ((M = U({
                  accountId: z,
                  plugin: eh,
                  canEdit: ef,
                  canOpenVisualEditor: ex,
                  isSourceManaged: ey,
                  canDelete: eb,
                  canUpload: e_,
                  canManageForWorkspace: ej,
                  isControlsLoading: ep,
                  isMenuLoading: eA,
                  isControlsError: em,
                  isSharedAccessError: el,
                  isEditorAccessError: eg,
                  refreshPublishedVersion: P,
                  retry: k,
                })),
                (E[51] = z),
                (E[52] = U),
                (E[53] = em),
                (E[54] = ep),
                (E[55] = eg),
                (E[56] = el),
                (E[57] = eh),
                (E[58] = ef),
                (E[59] = ex),
                (E[60] = ey),
                (E[61] = eb),
                (E[62] = e_),
                (E[63] = ej),
                (E[64] = eA),
                (E[65] = P),
                (E[66] = k),
                (E[67] = M))
              : (M = E[67]),
            M
          )
        },
      },
    )
  },
  d635(e, n, l) {
    var i = l("QkVB"),
      t = l("ripK"),
      a = l("kK7d"),
      s = l("VDGE")
    function r(e, n) {
      return /\.(zip|tar\.gz|tgz)$/i.test(e.name) ? (e.size > n ? "size" : null) : "type"
    }
    async function o(e, n, l) {
      let i
      do {
        let t = await a.CodexRequest.safeGet("/ps/plugins/workspace/created", {
            surface: "plugin_management",
            additionalHeaders: { "ChatGPT-Account-Id": n },
            parameters: { query: { limit: 100, pageToken: i } },
            signal: l,
            expectedErrorStatuses: [403, 404],
          }),
          s = t.plugins.find(({ id: n }) => n === e)
        if (null != s) return s
        i = t.pagination.next_page_token ?? void 0
      } while (null != i)
      return null
    }
    async function d(e, n, i, t, o) {
      if (null != r(n, i)) throw Error("Invalid plugin archive")
      let { uploadChatGptFileBytes: d } = await Promise.resolve().then(() => l("AUdp")),
        u = n.name.toLowerCase().endsWith(".zip") ? "application/zip" : "application/gzip"
      for (let l = 0; l < 2; l += 1) {
        let i = await a.CodexRequest.safePost("/public/plugins/workspace/upload-url", {
          surface: "plugin_management",
          additionalHeaders: { "ChatGPT-Account-Id": e },
          requestBody: { filename: n.name, mime_type: u, size_bytes: n.size, ...(null == t ? {} : { plugin_id: t }) },
          signal: o,
          expectedErrorStatuses: [400, 403, 409, 413, 422],
        })
        if (!i.etag) throw Error("Plugin upload session is missing an etag")
        try {
          await d(void 0, {
            fileId: i.file_id,
            file: n,
            fileName: n.name,
            contentType: u,
            uploadUrl: i.upload_url,
            signal: o,
          })
        } catch (e) {
          if (0 === l && s.fk.hasStatus(e, 403)) continue
          throw e
        }
        return { file_id: i.file_id, etag: i.etag }
      }
      throw Error("Plugin upload failed")
    }
    l.d(
      n,
      {},
      {
        MD: async function (e, n, l, i, t) {
          let s = await d(n, l, i, e, t?.signal)
          ;(t?.signal.throwIfAborted(),
            t?.onPublishing(),
            await a.CodexRequest.safePost("/public/plugins/workspace/{plugin_id}", {
              surface: "plugin_management",
              additionalHeaders: { "ChatGPT-Account-Id": n },
              parameters: { path: { plugin_id: e } },
              requestBody: s,
              signal: t?.signal,
              expectedErrorStatuses: [400, 403, 409, 422],
            }))
        },
        QZ: r,
        dg: async function (e, n, l) {
          let a = l
            .replace(/[<>:"/\\|?*\p{Cc}\s]+/gu, " ")
            .trim()
            .replace(/\.zip$/i, "")
            .replace(/^[. ]+|[. ]+$/g, "")
          ;(0, t.W)(await (0, i.a)(e, n), `${a || "plugin"}.zip`)
        },
        eb: async function (e, n, l) {
          let i = await o(e, n, l)
          return i?.can_refresh_from_source === !1
        },
        nF: o,
        v1: async function (e, n, l) {
          let i = await d(e, n, l)
          return (
            await a.CodexRequest.safePost("/public/plugins/workspace", {
              surface: "plugin_management",
              additionalHeaders: { "ChatGPT-Account-Id": e },
              requestBody: i,
              expectedErrorStatuses: [400, 403, 409, 422],
            })
          ).plugin_id
        },
      },
    )
  },
  z4s9(e, n, l) {
    var i = l("alUj"),
      t = l("niyd"),
      a = l("fo2r"),
      s = l("Uokk"),
      r = l("MrQ5"),
      o = l("bVeK"),
      d = l("X6Vn"),
      u = l("OWtl"),
      c = l("JzMC")
    l.d(
      n,
      {},
      {
        N: function (e) {
          let n,
            p,
            g,
            m,
            h = (0, t.c)(9),
            { access: f, onDeleted: x } = e,
            y = (0, a.gh)(u.u),
            { accountId: b, plugin: _, canDelete: j } = f
          return j && null != b && null != _
            ? (h[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, i.jsx)(o.zwW, {})), (h[0] = n))
                : (n = h[0]),
              h[1] !== b || h[2] !== x || h[3] !== _ || h[4] !== y
                ? ((p = () => {
                    Promise.all([l.e(772881), l.e(944505)])
                      .then(() => l("aNsk"))
                      .then((e) => {
                        let { PluginDeleteDialog: n } = e
                        return (0, d.qf)(y, n, {
                          pluginId: _.id,
                          name: _.release.display_name,
                          kind: null != _.canonical_app_id ? "app" : "package",
                          accountId: b,
                          onDeleted: async () => {
                            ;(await x?.(), await (0, c.Zi)(y.queryClient))
                          },
                        })
                      })
                  }),
                  (h[1] = b),
                  (h[2] = x),
                  (h[3] = _),
                  (h[4] = y),
                  (h[5] = p))
                : (p = h[5]),
              h[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((g = (0, i.jsx)(s.A, { id: "plugins.management.delete", defaultMessage: "Delete plugin" })),
                  (h[6] = g))
                : (g = h[6]),
              h[7] !== p
                ? ((m = (0, i.jsx)(r.ms.Item, {
                    leftIcon: n,
                    tone: "destructive",
                    "aria-haspopup": "dialog",
                    onSelect: p,
                    children: g,
                  })),
                  (h[7] = p),
                  (h[8] = m))
                : (m = h[8]),
              m)
            : null
        },
      },
    )
  },
  ubqn(e, n, l) {
    var i = l("alUj"),
      t = l("niyd"),
      a = l("Uokk"),
      s = l("ygO2"),
      r = l("Kc0j")
    l.d(
      n,
      {},
      {
        W: function (e) {
          let n,
            l,
            o,
            d = (0, t.c)(8),
            { phase: u, progressPercent: c, reducedMotion: p } = e
          return (
            d[0] !== c || d[1] !== p
              ? ((n = (0, i.jsx)(r.G, { percent: c, reducedMotion: p, size: 16, transitionDurationMs: 500 })),
                (d[0] = c),
                (d[1] = p),
                (d[2] = n))
              : (n = d[2]),
            d[3] !== u
              ? ((l =
                  "installing" === u
                    ? (0, i.jsx)(a.A, { id: "plugins.card.installing", defaultMessage: "Installing" })
                    : (0, i.jsx)(a.A, { id: "plugins.card.loading", defaultMessage: "Loading" })),
                (d[3] = u),
                (d[4] = l))
              : (l = d[4]),
            d[5] !== n || d[6] !== l
              ? ((o = (0, i.jsxs)(s.$, {
                  className: "disabled:opacity-100",
                  color: "ghost",
                  disabled: !0,
                  size: "toolbar",
                  children: [n, l],
                })),
                (d[5] = n),
                (d[6] = l),
                (d[7] = o))
              : (o = d[7]),
            o
          )
        },
      },
    )
  },
  LJmc(e, n, l) {
    var i = l("alUj"),
      t = l("niyd"),
      a = l("VsZQ"),
      s = l("Uokk"),
      r = l("To5n"),
      o = l("ygO2"),
      d = l("MrQ5"),
      u = l("bVeK"),
      c = l("f38C"),
      p = l("tlx5")
    let g = { default: "toolbar", settings: "md", sidebar: "3xs" }
    function m(e) {
      e.stopPropagation()
    }
    function h(e) {
      e.stopPropagation()
    }
    function f(e) {
      return e.stopPropagation()
    }
    function x() {
      let e,
        n = (0, t.c)(1)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.$, {
              className: "disabled:opacity-100",
              color: "ghost",
              disabled: !0,
              size: "toolbar",
              children: (0, i.jsx)(s.A, { id: "plugins.card.uninstalling", defaultMessage: "Uninstalling" }),
            })),
            (n[0] = e))
          : (e = n[0]),
        e
      )
    }
    l.d(
      n,
      {},
      {
        W: function (e) {
          let n,
            l,
            y,
            b,
            _,
            j,
            A,
            v = (0, t.c)(42),
            {
              alwaysShowMenu: S,
              menuVariant: I,
              menuTriggerRef: w,
              onMenuCloseAutoFocus: P,
              children: k,
              isUninstallDisabled: M,
              isUninstalling: E,
              onManage: C,
              manageTo: T,
              onUninstall: U,
              onTryInChat: N,
              uninstallMenuLabel: L,
            } = e,
            z = void 0 !== S && S,
            O = void 0 === I ? "default" : I,
            R = (0, a.A)(),
            q = (0, r.$P)(T ?? "/plugins")
          if (E && !z) {
            let e
            return (
              v[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(x, {})), (v[0] = e)) : (e = v[0]),
              e
            )
          }
          let D = null != N || null != C || null != k,
            G = null != U || M
          if (!D && !G) {
            let e
            return (
              v[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)("span", { "aria-hidden": !0, className: "h-7 w-7 shrink-0" })), (v[1] = e))
                : (e = v[1]),
              e
            )
          }
          if (!z && null != C && null == T && null == N && null == k && !G) {
            let e, n, l
            return (
              v[2] !== C
                ? ((e = (e) => {
                    ;(e.stopPropagation(), C())
                  }),
                  (v[2] = C),
                  (v[3] = e))
                : (e = v[3]),
              v[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, i.jsx)(s.A, { id: "plugins.card.manage", defaultMessage: "Settings" })), (v[4] = n))
                : (n = v[4]),
              v[5] !== e
                ? ((l = (0, i.jsx)(o.$, { color: "ghost", size: "toolbar", onClick: e, onKeyDown: f, children: n })),
                  (v[5] = e),
                  (v[6] = l))
                : (l = v[6]),
              l
            )
          }
          let F = "sidebar" === O,
            B = F ? u.LI0 : u.oMj,
            W = F ? u.dqq : u.IR,
            H = F ? u.Gi5 : u.r$P,
            $ = "default" === O ? "[--color-text-toolbar-action:var(--color-text)]" : void 0,
            K = g[O],
            V = F ? "transparent" : "ghost"
          return (
            v[7] !== R
              ? ((n = R.formatMessage({ id: "plugins.card.moreActions", defaultMessage: "More actions" })),
                (v[7] = R),
                (v[8] = n))
              : (n = v[8]),
            v[9] !== E || v[10] !== w || v[11] !== $ || v[12] !== K || v[13] !== V || v[14] !== n
              ? ((l = (0, i.jsx)(c.p, { ref: w, className: $, disabled: E, size: K, variant: V, label: n })),
                (v[9] = E),
                (v[10] = w),
                (v[11] = $),
                (v[12] = K),
                (v[13] = V),
                (v[14] = n),
                (v[15] = l))
              : (l = v[15]),
            v[16] !== B || v[17] !== N
              ? ((y =
                  null == N
                    ? null
                    : (0, i.jsx)(d.ms.Item, {
                        leftIcon: (0, i.jsx)(B, {}),
                        onSelect: N,
                        children: (0, i.jsx)(s.A, { id: "plugins.card.tryInChat", defaultMessage: "Try now" }),
                      })),
                (v[16] = B),
                (v[17] = N),
                (v[18] = y))
              : (y = v[18]),
            v[19] !== W || v[20] !== q || v[21] !== T || v[22] !== C
              ? ((b =
                  null == C
                    ? null
                    : (0, i.jsx)(d.ms.Item, {
                        leftIcon: (0, i.jsx)(W, {}),
                        href: null == T ? void 0 : q,
                        onClick: null == T ? void 0 : (e) => (0, p.y)(e, C),
                        onSelect: null == T ? C : void 0,
                        children: (0, i.jsx)(s.A, { id: "plugins.card.manage", defaultMessage: "Settings" }),
                      })),
                (v[19] = W),
                (v[20] = q),
                (v[21] = T),
                (v[22] = C),
                (v[23] = b))
              : (b = v[23]),
            v[24] !== D || v[25] !== G || v[26] !== O
              ? ((_ = "settings" !== O && G && D ? (0, i.jsx)(d.ms.Separator, {}) : null),
                (v[24] = D),
                (v[25] = G),
                (v[26] = O),
                (v[27] = _))
              : (_ = v[27]),
            v[28] !== H || v[29] !== G || v[30] !== M || v[31] !== U || v[32] !== L
              ? ((j = G
                  ? (0, i.jsx)(d.ms.Item, {
                      leftIcon: (0, i.jsx)(H, {}),
                      disabled: M,
                      onSelect: U,
                      tone: "danger",
                      children: L,
                    })
                  : null),
                (v[28] = H),
                (v[29] = G),
                (v[30] = M),
                (v[31] = U),
                (v[32] = L),
                (v[33] = j))
              : (j = v[33]),
            v[34] !== k || v[35] !== P || v[36] !== _ || v[37] !== j || v[38] !== l || v[39] !== y || v[40] !== b
              ? ((A = (0, i.jsx)("div", {
                  className: "flex h-token-button-composer shrink-0 items-center justify-end gap-2",
                  role: "presentation",
                  onClick: h,
                  onKeyDown: m,
                  children: (0, i.jsxs)(d.Ab, {
                    align: "end",
                    contentWidth: "icon",
                    onCloseAutoFocus: P,
                    triggerButton: l,
                    children: [y, b, k, _, j],
                  }),
                })),
                (v[34] = k),
                (v[35] = P),
                (v[36] = _),
                (v[37] = j),
                (v[38] = l),
                (v[39] = y),
                (v[40] = b),
                (v[41] = A))
              : (A = v[41]),
            A
          )
        },
        Z: x,
      },
    )
  },
  PSs4(e, n, l) {
    var i = l("alUj"),
      t = l("niyd"),
      a = l("VsZQ"),
      s = l("Uokk"),
      r = l("ygO2"),
      o = l("uuN8"),
      d = l("fUne"),
      u = l("mUDD")
    function c(e) {
      return (0, i.jsx)(r.$, { ...e, color: "primary", size: "medium" })
    }
    l.d(
      n,
      {},
      {
        o: function (e) {
          let n,
            l,
            p,
            g,
            m,
            h,
            f,
            x,
            y,
            b,
            _,
            j = (0, t.c)(25),
            { onCopyLink: A, onOpenChange: v, open: S, pluginName: I } = e,
            w = (0, a.A)()
          j[0] !== w
            ? ((n = w.formatMessage({ id: "plugins.detail.shareLink", defaultMessage: "Copy link" })),
              (j[0] = w),
              (j[1] = n))
            : (n = j[1])
          let P = n
          return (
            j[2] !== I
              ? ((l = (0, i.jsx)(d.L3, {
                  children: (0, i.jsx)(s.A, {
                    id: "plugins.detail.desktopHandoff.title",
                    defaultMessage: "Use {pluginName} on desktop",
                    values: { pluginName: I },
                  }),
                })),
                (j[2] = I),
                (j[3] = l))
              : (l = j[3]),
            j[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((p = (0, i.jsx)(d.rr, {
                  children: (0, i.jsx)(s.A, {
                    id: "plugins.detail.desktopHandoff.description",
                    defaultMessage: "Open this link on your computer to get started in the desktop app",
                  }),
                })),
                (j[4] = p))
              : (p = j[4]),
            j[5] !== l
              ? ((g = (0, i.jsx)(u.OO, {
                  children: (0, i.jsx)(u.c7, { className: "select-none", title: l, subtitle: p }),
                })),
                (j[5] = l),
                (j[6] = g))
              : (g = j[6]),
            j[7] !== v ? ((m = () => v(!1)), (j[7] = v), (j[8] = m)) : (m = j[8]),
            j[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, i.jsx)(s.A, { id: "plugins.detail.desktopHandoff.dismiss", defaultMessage: "Got it" })),
                (j[9] = h))
              : (h = j[9]),
            j[10] !== m
              ? ((f = (0, i.jsx)(r.$, { color: "secondary", onClick: m, size: "medium", children: h })),
                (j[10] = m),
                (j[11] = f))
              : (f = j[11]),
            j[12] !== P || j[13] !== A
              ? ((x =
                  null != A &&
                  (0, i.jsx)(o.i, {
                    ariaLabel: P,
                    buttonText: P,
                    onCopy: A,
                    variant: "secondaryAction",
                    renderButton: c,
                  })),
                (j[12] = P),
                (j[13] = A),
                (j[14] = x))
              : (x = j[14]),
            j[15] !== f || j[16] !== x
              ? ((y = (0, i.jsx)(u.OO, { children: (0, i.jsxs)(u.Es, { expandSingleButton: !1, children: [f, x] }) })),
                (j[15] = f),
                (j[16] = x),
                (j[17] = y))
              : (y = j[17]),
            j[18] !== g || j[19] !== y
              ? ((b = (0, i.jsxs)(u.R4, { children: [g, y] })), (j[18] = g), (j[19] = y), (j[20] = b))
              : (b = j[20]),
            j[21] !== v || j[22] !== S || j[23] !== b
              ? ((_ = (0, i.jsx)(d.lG, { open: S, onOpenChange: v, size: "narrow", children: b })),
                (j[21] = v),
                (j[22] = S),
                (j[23] = b),
                (j[24] = _))
              : (_ = j[24]),
            _
          )
        },
      },
    )
  },
  CWb6(e, n, l) {
    l.d(n, { Y: () => en, f: () => ei })
    var i = l("alUj"),
      t = l("niyd"),
      a = l("JyQW"),
      s = l("ylgz"),
      r = l("FpYB"),
      o = l("nGRg"),
      d = l("nucZ"),
      u = l("AApV"),
      c = l("VsZQ"),
      p = l("Uokk"),
      g = l("To5n"),
      m = l("ygO2"),
      h = l("AxFa"),
      f = l("MrQ5"),
      x = l("Ot7V"),
      y = l("aQvR"),
      b = l("HOLv"),
      _ = l("bVeK"),
      j = l("f38C"),
      A = l("Kc0j"),
      v = l("T1PX"),
      S = l("b5zp"),
      I = l("MfeX"),
      w = l("nsuH"),
      P = l("Bfv4"),
      k = l("yHWn"),
      M = l("wBBm"),
      E = l("fo2r"),
      C = l("X6Vn"),
      T = l("X3K1"),
      U = l("SGsN"),
      N = l("DAA7"),
      L = l("k7G6"),
      z = l("WzdM"),
      O = l("OWtl"),
      R = l("JzMC"),
      q = l("hZax"),
      D = l("qAwZ"),
      G = l("d635"),
      F = l("z4s9"),
      B = l("ZqLP")
    function W(e) {
      let n,
        l,
        a = (0, t.c)(6)
      return (
        a[0] !== e ? ((n = (n) => (0, i.jsx)(H, { ...e, access: n })), (a[0] = e), (a[1] = n)) : (n = a[1]),
        a[2] !== e.hideAuthoringActions || a[3] !== e.pluginId || a[4] !== n
          ? ((l = (0, i.jsx)(D.P, { pluginId: e.pluginId, hideAuthoringActions: e.hideAuthoringActions, children: n })),
            (a[2] = e.hideAuthoringActions),
            (a[3] = e.pluginId),
            (a[4] = n),
            (a[5] = l))
          : (l = a[5]),
        l
      )
    }
    function H(e) {
      let n,
        a,
        s,
        r,
        o,
        d,
        u,
        m,
        h,
        y,
        b,
        j,
        A,
        v,
        S,
        I,
        w,
        P,
        k,
        T = (0, t.c)(75),
        {
          pluginId: D,
          children: W,
          renderMenu: H,
          renderLegacyEdit: K,
          isOpen: V,
          isAdditionalLoading: Z,
          hideAuthoringActions: Q,
          hasLegacyEditAction: Y,
          onDeleted: J,
          access: X,
        } = e,
        ee = void 0 === V || V,
        en = void 0 !== Z && Z,
        el = void 0 !== Y && Y,
        ei = (0, E.gh)(O.u),
        { search: et } = (0, g.zy)(),
        ea = (0, c.A)(),
        {
          accountId: es,
          plugin: er,
          canDelete: eo,
          canUpload: ed,
          canManageForWorkspace: eu,
          isControlsLoading: ec,
          isMenuLoading: ep,
          isControlsError: eg,
          retry: em,
        } = X
      ;(T[0] !== es || T[1] !== er || T[2] !== D
        ? ((n = () => {
            if (null == es || null == er) throw Error("Plugin download requires a plugin and account")
            return (0, G.dg)(D, es, (0, z.Y1)(er))
          }),
          (T[0] = es),
          (T[1] = er),
          (T[2] = D),
          (T[3] = n))
        : (n = T[3]),
        T[4] !== ea || T[5] !== ei
          ? ((a = () =>
              ei
                .get(U.Id)
                .danger(
                  ea.formatMessage({
                    id: "plugins.management.downloadFailed",
                    defaultMessage: "Couldn't download plugin. Try again",
                  }),
                  { errorAnalytics: { toastId: "plugins.management.downloadFailed" } },
                )),
            (T[4] = ea),
            (T[5] = ei),
            (T[6] = a))
          : (a = T[6]),
        T[7] !== n || T[8] !== a
          ? ((s = { mutationFn: n, onError: a }), (T[7] = n), (T[8] = a), (T[9] = s))
          : (s = T[9]))
      let { mutate: eh, isPending: ef } = (0, M.n)(s),
        ex = (0, q.Zj)(B.c5),
        ey = !(void 0 !== Q && Q) && (er?.scope === "USER" || er?.scope === "WORKSPACE" || el),
        eb = ey && ex && X.canOpenVisualEditor && !X.isEditorAccessError,
        e_ = ey && (X.canEdit || el),
        ej = ed && !ex,
        eA = eo && !eb
      if (T[10] !== D || T[11] !== et) {
        let e = (0, g.Rr)((0, L.Ct)({ pluginId: D, browseSearch: et }))
        ;((r = (0, g.AO)({ ...e, pathname: `${e.pathname}/edit` })), (T[10] = D), (T[11] = et), (T[12] = r))
      } else r = T[12]
      let ev = r,
        eS = `/admin/plugins/${encodeURIComponent(D)}`
      T[13] !== es || T[14] !== eS
        ? ((o = { legacyUrl: eS, accountId: es }), (T[13] = es), (T[14] = eS), (T[15] = o))
        : (o = T[15])
      let eI = (0, E._U)(!!ee && !!eu && N.MR, o),
        ew = ey || ej || eA || eu || (ee && ec) || eg,
        eP = X.isSharedAccessError ? D : null
      ;(T[16] !== X || T[17] !== W || T[18] !== eP
        ? ((d = W(eP, X)), (T[16] = X), (T[17] = W), (T[18] = eP), (T[19] = d))
        : (d = T[19]),
        T[20] !== d ? ((u = (0, i.jsx)(f.ms.Group, { children: d })), (T[20] = d), (T[21] = u)) : (u = T[21]),
        T[22] !== X.isEditorAccessError ||
        T[23] !== X.isSharedAccessError ||
        T[24] !== es ||
        T[25] !== eh ||
        T[26] !== ef ||
        T[27] !== er ||
        T[28] !== e_
          ? ((m = e_
              ? (0, i.jsx)(f.ms.Item, {
                  leftIcon: (0, i.jsx)(_.EYt, {}),
                  disabled: ef || null == es || null == er || (X.isEditorAccessError && !X.isSharedAccessError),
                  onSelect: () => eh(),
                  children: (0, i.jsx)(p.A, { id: "plugins.management.download", defaultMessage: "Download ZIP" }),
                })
              : null),
            (T[22] = X.isEditorAccessError),
            (T[23] = X.isSharedAccessError),
            (T[24] = es),
            (T[25] = eh),
            (T[26] = ef),
            (T[27] = er),
            (T[28] = e_),
            (T[29] = m))
          : (m = T[29]),
        T[30] !== X || T[31] !== K ? ((h = K?.(X)), (T[30] = X), (T[31] = K), (T[32] = h)) : (h = T[32]),
        T[33] !== ev || T[34] !== eb
          ? ((y = eb
              ? (0, i.jsx)(f.ms.Item, {
                  asChild: !0,
                  href: ev,
                  leftIcon: (0, i.jsx)(_.aRI, {}),
                  children: (0, i.jsx)(g.N_, {
                    to: ev,
                    children: (0, i.jsx)(p.A, { id: "plugins.management.visualEditor", defaultMessage: "Edit" }),
                  }),
                })
              : null),
            (T[33] = ev),
            (T[34] = eb),
            (T[35] = y))
          : (y = T[35]),
        T[36] !== es || T[37] !== er || T[38] !== D || T[39] !== ei || T[40] !== ej
          ? ((b = ej
              ? (0, i.jsx)(f.ms.Item, {
                  leftIcon: (0, i.jsx)(_.F5b, {}),
                  onSelect: () => {
                    null != es &&
                      null != er &&
                      Promise.all([l.e(772881), l.e(944505)])
                        .then(() => l("aNsk"))
                        .then((e) => {
                          let { PluginUploadDialog: n } = e
                          return (0, C.qf)(ei, n, {
                            pluginId: D,
                            accountId: es,
                            onUpdated: () => (0, R.Zi)(ei.queryClient),
                          })
                        })
                  },
                  children: (0, i.jsx)(p.A, { id: "plugins.management.upload", defaultMessage: "Upload new version" }),
                })
              : null),
            (T[36] = es),
            (T[37] = er),
            (T[38] = D),
            (T[39] = ei),
            (T[40] = ej),
            (T[41] = b))
          : (b = T[41]),
        T[42] !== X || T[43] !== J || T[44] !== eA
          ? ((j = eA && (0, i.jsx)(F.N, { access: X, onDeleted: J })),
            (T[42] = X),
            (T[43] = J),
            (T[44] = eA),
            (T[45] = j))
          : (j = T[45]),
        T[46] !== m || T[47] !== h || T[48] !== y || T[49] !== b || T[50] !== j
          ? ((A = (0, i.jsxs)(f.ms.Group, { children: [m, h, y, b, j] })),
            (T[46] = m),
            (T[47] = h),
            (T[48] = y),
            (T[49] = b),
            (T[50] = j),
            (T[51] = A))
          : (A = T[51]),
        T[52] !== eI || T[53] !== eu || T[54] !== eS
          ? ((v = eu
              ? (0, i.jsx)(f.ms.Item, {
                  leftIcon: (0, i.jsx)(_.TGw, {}),
                  href: eI || eS,
                  onClick: eI
                    ? (e) => {
                        ;(0, x.PQ)({
                          event: e,
                          href: eI,
                          initiator: "open_in_browser_bridge",
                          openTarget: "external-browser",
                        })
                      }
                    : void 0,
                  children: (0, i.jsx)(p.A, {
                    id: "plugins.management.manageForWorkspace",
                    defaultMessage: "Manage for workspace",
                  }),
                })
              : null),
            (T[52] = eI),
            (T[53] = eu),
            (T[54] = eS),
            (T[55] = v))
          : (v = T[55]),
        T[56] !== v ? ((S = (0, i.jsx)(f.ms.Group, { children: v })), (T[56] = v), (T[57] = S)) : (S = T[57]),
        T[58] !== eg || T[59] !== em
          ? ((I = eg
              ? (0, i.jsx)(f.ms.Item, {
                  onSelect: (e) => {
                    ;(e.preventDefault(), em())
                  },
                  children: (0, i.jsx)(p.A, {
                    id: "plugins.management.retry",
                    defaultMessage: "Couldn't load controls. Retry",
                  }),
                })
              : null),
            (T[58] = eg),
            (T[59] = em),
            (T[60] = I))
          : (I = T[60]),
        T[61] !== u || T[62] !== A || T[63] !== S || T[64] !== I
          ? ((w = (0, i.jsxs)(i.Fragment, { children: [u, A, S, I] })),
            (T[61] = u),
            (T[62] = A),
            (T[63] = S),
            (T[64] = I),
            (T[65] = w))
          : (w = T[65]))
      let ek = w
      T[66] !== en || T[67] !== ep || T[68] !== ee || T[69] !== ek
        ? ((P =
            ee && (ep || en)
              ? (0, i.jsxs)("div", {
                  role: "status",
                  children: [
                    (0, i.jsx)("span", {
                      className: "sr-only",
                      children: (0, i.jsx)(p.A, {
                        id: "plugins.management.loading",
                        defaultMessage: "Loading controls\u2026",
                      }),
                    }),
                    [75, 60, 90].map($),
                  ],
                })
              : ek),
          (T[66] = en),
          (T[67] = ep),
          (T[68] = ee),
          (T[69] = ek),
          (T[70] = P))
        : (P = T[70])
      let eM = P
      return (
        T[71] !== eM || T[72] !== ew || T[73] !== H
          ? ((k = H ? H(eM, ew) : eM), (T[71] = eM), (T[72] = ew), (T[73] = H), (T[74] = k))
          : (k = T[74]),
        k
      )
    }
    function $(e, n) {
      return (0, i.jsx)(
        "div",
        {
          className:
            "flex min-h-[var(--app-menu-item-height,0px)] items-center p-[var(--app-menu-item-padding,var(--padding-row-y)_var(--padding-row-x))]",
          children: (0, i.jsx)(T.X, { size: "lg", widthPercent: e }),
        },
        n,
      )
    }
    var K = l("PSs4"),
      V = l("jEyg"),
      Z = l("DG58"),
      Q = l("tlx5"),
      Y = l("i6ck"),
      J = l("dl7n")
    let X = () => () => {},
      ee = () => !1
    function en(e) {
      let n,
        l,
        d,
        w,
        M,
        E,
        C,
        T,
        U = (0, t.c)(142),
        {
          blockedReason: N,
          desktopHandoff: L,
          disabledReason: z,
          desktopOpenPluginId: O,
          editDisabledTooltip: R,
          planUpgradePlugin: q,
          primaryAction: D,
          renderDisabledAction: G,
          hasMultipleConnectedAccounts: F,
          hasWorkspace: B,
          hostedPluginId: H,
          hideAuthoringActions: $,
          onHostedPluginDeleted: Y,
          installPhase: en,
          incentiveTarget: et,
          installProgressPercent: ea,
          isInstallBlockedLoading: es,
          isInstallLocked: er,
          isDesktopOnly: eo,
          isTemplate: ed,
          isEnabled: eu,
          isInstalled: ec,
          isInstalledByDefault: ep,
          installPolicySource: eg,
          isPreparingEdit: em,
          isLegacyEditLoading: eh,
          isUninstalling: ef,
          isUpdatingEnabled: ex,
          manageTo: ey,
          launcher: eb,
          setUpOnWebHref: e_,
          onDeleteSetup: ej,
          onEdit: eA,
          onEnable: ev,
          onInstall: eS,
          onInstallIntent: eI,
          onSetUpOnWeb: ew,
          onManage: eP,
          onReport: ek,
          onSettings: eM,
          onTryInChat: eE,
          onUninstall: eC,
          renderShareMenuItem: eT,
        } = e,
        eU = void 0 !== F && F,
        eN = void 0 !== B && B,
        eL = void 0 !== $ && $,
        ez = void 0 !== eo && eo,
        eO = void 0 !== em && em,
        eR = (0, c.A)(),
        eq = null == ey ? m.$ : m.z,
        eD = e_?.startsWith("/") ? e_ : void 0,
        eG = (0, g.$P)(ey ?? "/plugins"),
        eF = (0, g.Zp)(),
        eB = (0, g.zy)(),
        eW = (0, g.$P)(eb?.path ?? "/plugins")
      U[0] !== O ? ((n = null == O ? "/codex/open-app" : (0, V.y4)(O)), (U[0] = O), (U[1] = n)) : (n = U[1])
      let eH = (0, g.$P)(n),
        e$ = (0, v.I)(),
        eK = (0, u.useSyncExternalStore)(X, s.Xb, ee),
        [eV, eZ] = (0, u.useState)(!1),
        [eQ, eY] = (0, u.useState)(!1),
        eJ = (0, u.useRef)(null),
        eX = "disabled-by-admin" === N,
        e0 = null != ea,
        e1 = ec && !e0,
        e5 = e1 && null != eC,
        e2 = !es && !er,
        e3 = ec || !e2 || ez ? void 0 : G
      if (void 0 !== D) l = D
      else if (ef) {
        let e
        ;(U[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(m.$, {
              "aria-busy": !0,
              color: "primary",
              loading: !0,
              size: "toolbar",
              children: (0, i.jsx)(p.A, { id: "plugins.detail.uninstalling", defaultMessage: "Uninstalling" }),
            })),
            (U[2] = e))
          : (e = U[2]),
          (l = e))
      } else if (e0) {
        let e, n, t
        ;(U[3] !== ea || U[4] !== e$
          ? ((e = (0, i.jsx)(A.G, { percent: ea, reducedMotion: e$, size: 16, transitionDurationMs: 500 })),
            (U[3] = ea),
            (U[4] = e$),
            (U[5] = e))
          : (e = U[5]),
          U[6] !== en
            ? ((n =
                "installing" === en
                  ? (0, i.jsx)(p.A, { id: "plugins.detail.addingToCodex", defaultMessage: "Installing" })
                  : (0, i.jsx)(p.A, { id: "plugins.detail.loading", defaultMessage: "Loading" })),
              (U[6] = en),
              (U[7] = n))
            : (n = U[7]),
          U[8] !== n || U[9] !== e
            ? ((t = (0, i.jsxs)(m.$, {
                className: "disabled:opacity-100",
                color: "primary",
                disabled: !0,
                size: "toolbar",
                children: [e, n],
              })),
              (U[8] = n),
              (U[9] = e),
              (U[10] = t))
            : (t = U[10]),
          (l = t))
      } else if ("required_app_unavailable" === z && null != ew) {
        let e, n, t, a, s
        ;(U[11] !== e_ || U[12] !== eD
          ? ((e = null == eD ? { href: e_ } : { to: eD }), (U[11] = e_), (U[12] = eD), (U[13] = e))
          : (e = U[13]),
          U[14] !== ew ? ((n = (e) => (0, Q.y)(e, ew)), (U[14] = ew), (U[15] = n)) : (n = U[15]),
          U[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(p.A, { id: "plugins.detail.template.setUpOnWeb", defaultMessage: "Connect" })),
              (U[16] = t))
            : (t = U[16]),
          U[17] !== eD
            ? ((a =
                null == eD
                  ? (0, i.jsx)(y.g, { size: 16, href: "https://chatgpt.com", openTarget: "external-browser" })
                  : null),
              (U[17] = eD),
              (U[18] = a))
            : (a = U[18]),
          U[19] !== n || U[20] !== a || U[21] !== e
            ? ((s = (0, i.jsxs)(m.z, { ...e, color: "primary", size: "toolbar", onClick: n, children: [t, a] })),
              (U[19] = n),
              (U[20] = a),
              (U[21] = e),
              (U[22] = s))
            : (s = U[22]),
          (l = s))
      } else if (eX) {
        let e, n, t, s, r
        U[23] !== z || U[24] !== eR
          ? ((e = (0, Z.t)({
              disabledReason: z,
              fallback: eR.formatMessage({
                id: "plugins.detail.disabledByAdminButton",
                defaultMessage: "Disabled by admin",
              }),
              intl: eR,
            })),
            (U[23] = z),
            (U[24] = eR),
            (U[25] = e))
          : (e = U[25])
        let o = e,
          d = o
        if ("required_app_unavailable" === z) {
          let e
          ;(U[26] !== eN
            ? ((e = eN
                ? (0, i.jsx)(p.A, {
                    id: "plugins.detail.requiredAppUnavailableExplanation",
                    defaultMessage:
                      "This plugin can\u2019t be used because a required app is unavailable. Contact your workspace admin for access",
                  })
                : (0, i.jsx)(p.A, {
                    id: "plugins.detail.requiredAppUnavailablePersonalExplanation",
                    defaultMessage: "This plugin can\u2019t be used because a required app is unavailable",
                  })),
              (U[26] = eN),
              (U[27] = e))
            : (e = U[27]),
            (d = e))
        } else if ("disabled_by_admin" === z || null == z) {
          let e
          ;(U[28] !== eN
            ? ((e = eN
                ? (0, i.jsx)(p.A, {
                    id: "plugins.detail.workspaceApprovalExplanation",
                    defaultMessage:
                      "This plugin or a required app isn\u2019t enabled for your workspace. Contact your admin to enable or approve it",
                  })
                : (0, i.jsx)(p.A, {
                    id: "plugins.detail.unavailableExplanation",
                    defaultMessage: "This plugin isn\u2019t available to you",
                  })),
              (U[28] = eN),
              (U[29] = e))
            : (e = U[29]),
            (d = e))
        }
        if (
          (U[30] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, i.jsx)(S.A, { className: "icon-sm" })), (U[30] = n))
            : (n = U[30]),
          U[31] !== o
            ? ((t = (0, i.jsxs)(m.$, {
                "aria-hidden": "true",
                color: "primary",
                disabled: !0,
                size: "toolbar",
                children: [n, o],
              })),
              (U[31] = o),
              (U[32] = t))
            : (t = U[32]),
          U[33] !== o || U[34] !== t
            ? ((s = (0, i.jsx)("span", {
                "aria-disabled": "true",
                "aria-label": o,
                className: "inline-flex",
                role: "button",
                tabIndex: 0,
                children: t,
              })),
              (U[33] = o),
              (U[34] = t),
              (U[35] = s))
            : (s = U[35]),
          U[36] !== d || U[37] !== s
            ? ((r = (0, i.jsx)(a.m, { content: d, children: s })), (U[36] = d), (U[37] = s), (U[38] = r))
            : (r = U[38]),
          (l = r),
          e3 && "disabled_by_admin" === z)
        ) {
          let e
          ;(U[39] !== l || U[40] !== e3 ? ((e = e3(l)), (U[39] = l), (U[40] = e3), (U[41] = e)) : (e = U[41]), (l = e))
        }
      } else if ("installation-unavailable" !== N || e1)
        if (ez && void 0 !== ed && ed) l = null
        else if (ez) {
          let e, n
          if (eK) {
            let n
            ;(U[51] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, i.jsx)(p.A, { id: "plugins.detail.useOnDesktop", defaultMessage: "Use on desktop" })),
                (U[51] = n))
              : (n = U[51]),
              (e = n))
          } else if (null == O) {
            let n
            ;(U[52] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, i.jsx)(p.A, { id: "plugins.detail.desktopOnly", defaultMessage: "Desktop only" })),
                (U[52] = n))
              : (n = U[52]),
              (e = n))
          } else {
            let n
            ;(U[53] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, i.jsx)(p.A, {
                  id: "plugins.detail.openInDesktopApp",
                  defaultMessage: "Open in desktop app",
                })),
                (U[53] = n))
              : (n = U[53]),
              (e = n))
          }
          ;(U[54] !== L || U[55] !== e || U[56] !== eH || U[57] !== O || U[58] !== eK
            ? ((n = eK
                ? (0, i.jsx)(m.$, {
                    color: "secondary",
                    disabled: null == L,
                    size: "toolbar",
                    onClick: () => eZ(!0),
                    children: e,
                  })
                : (0, i.jsx)(m.z, {
                    color: "secondary",
                    disabled: null == O,
                    href: null == O ? void 0 : eH,
                    size: "toolbar",
                    onClick: (e) => {
                      null != O &&
                        (0, x.PQ)({
                          disposition: "current-tab",
                          event: e,
                          href: new URL(eH, window.location.origin).href,
                          initiator: "open_in_browser_bridge",
                        })
                    },
                    children: e,
                  })),
              (U[54] = L),
              (U[55] = e),
              (U[56] = eH),
              (U[57] = O),
              (U[58] = eK),
              (U[59] = n))
            : (n = U[59]),
            (l = n))
        } else if (ec)
          if (eu && null != eb) {
            let e, n, t, a, s, r, o, d, u, c, g, m
            U[66] !== eb.path || U[67] !== eB.state || U[68] !== eF
              ? ((e = () => {
                  eF(eb.path, { state: eB.state })
                }),
                (U[66] = eb.path),
                (U[67] = eB.state),
                (U[68] = eF),
                (U[69] = e))
              : (e = U[69])
            let x = e
            ;(U[70] !== eR
              ? ((n = eR.formatMessage({
                  id: "plugins.detail.tryPluginOptions",
                  defaultMessage: "More ways to try this plugin",
                })),
                (U[70] = eR),
                (U[71] = n))
              : (n = U[71]),
              U[72] !== x ? ((t = (e) => (0, Q.y)(e, x)), (U[72] = x), (U[73] = t)) : (t = U[73]),
              U[74] !== eb.icon
                ? ((a = (0, i.jsx)(f.ms.ItemIcon, {
                    size: "base",
                    children: (0, i.jsx)(I.K, { size: 20, icon: eb.icon }),
                  })),
                  (U[74] = eb.icon),
                  (U[75] = a))
                : (a = U[75]),
              U[76] === Symbol.for("react.memo_cache_sentinel")
                ? ((s = (0, i.jsx)(p.A, { ...k.H.openPlugin })), (U[76] = s))
                : (s = U[76]),
              U[77] !== eW || U[78] !== t || U[79] !== a
                ? ((r = (0, i.jsxs)(f.ms.Item, { href: eW, onClick: t, children: [a, s] })),
                  (U[77] = eW),
                  (U[78] = t),
                  (U[79] = a),
                  (U[80] = r))
                : (r = U[80]),
              U[81] === Symbol.for("react.memo_cache_sentinel")
                ? ((o = (0, i.jsx)(_.oMj, {})), (U[81] = o))
                : (o = U[81]),
              U[82] === Symbol.for("react.memo_cache_sentinel")
                ? ((d = (0, i.jsx)(p.A, { id: "plugins.detail.tryInChat", defaultMessage: "Try in chat" })),
                  (U[82] = d))
                : (d = U[82]),
              U[83] !== eE
                ? ((u = (0, i.jsx)(f.ms.Item, { leftIcon: o, onSelect: eE, children: d })), (U[83] = eE), (U[84] = u))
                : (u = U[84]),
              U[85] !== r || U[86] !== u
                ? ((c = (0, i.jsxs)(i.Fragment, { children: [r, u] })), (U[85] = r), (U[86] = u), (U[87] = c))
                : (c = U[87]),
              U[88] === Symbol.for("react.memo_cache_sentinel")
                ? ((g = (0, i.jsx)(p.A, { ...k.H.openPlugin })), (U[88] = g))
                : (g = U[88]),
              U[89] !== ef || U[90] !== ex || U[91] !== x || U[92] !== n || U[93] !== c
                ? ((m = (0, i.jsx)(h._, {
                    color: "primary",
                    disabled: ef,
                    dropdownAlign: "end",
                    dropdownContentWidth: "sm",
                    loading: ex,
                    onClick: x,
                    secondaryAriaLabel: n,
                    size: "toolbar",
                    dropdownContent: c,
                    children: g,
                  })),
                  (U[89] = ef),
                  (U[90] = ex),
                  (U[91] = x),
                  (U[92] = n),
                  (U[93] = c),
                  (U[94] = m))
                : (m = U[94]),
              (l = m))
          } else {
            let e,
              n,
              t,
              a = eu ? eE : ev
            ;(U[95] !== eu || U[96] !== ex
              ? ((e = !ex && eu ? (0, i.jsx)(b.I, { "aria-hidden": !1, asset: r.Z }) : null),
                (U[95] = eu),
                (U[96] = ex),
                (U[97] = e))
              : (e = U[97]),
              U[98] !== eu
                ? ((n = eu
                    ? (0, i.jsxs)(i.Fragment, {
                        children: [
                          null,
                          (0, i.jsx)(i.Fragment, {
                            children: (0, i.jsx)(p.A, { id: "plugins.detail.tryInCodex", defaultMessage: "Try now" }),
                          }),
                        ],
                      })
                    : (0, i.jsx)(p.A, { id: "plugins.detail.enableInCodex", defaultMessage: "Enable" })),
                  (U[98] = eu),
                  (U[99] = n))
                : (n = U[99]),
              U[100] !== ef || U[101] !== ex || U[102] !== e || U[103] !== n || U[104] !== a
                ? ((t = (0, i.jsxs)(m.$, {
                    color: "primary",
                    disabled: ef,
                    focusRing: "inset",
                    loading: ex,
                    onClick: a,
                    size: "toolbar",
                    children: [e, n],
                  })),
                  (U[100] = ef),
                  (U[101] = ex),
                  (U[102] = e),
                  (U[103] = n),
                  (U[104] = a),
                  (U[105] = t))
                : (t = U[105]),
              (l = t))
          }
        else {
          let e,
            n,
            t,
            a = null != N || !e2
          ;(U[60] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(b.I, { "aria-hidden": !1, asset: o.f })),
              (n = (0, i.jsx)(p.A, { ...k.H.detailInstall })),
              (U[60] = e),
              (U[61] = n))
            : ((e = U[60]), (n = U[61])),
            U[62] !== eS || U[63] !== eI || U[64] !== a
              ? ((t = (0, i.jsxs)(m.$, {
                  color: "primary",
                  disabled: a,
                  focusRing: "inset",
                  onFocus: eI,
                  onPointerEnter: eI,
                  onClick: eS,
                  size: "toolbar",
                  children: [e, n],
                })),
                (U[62] = eS),
                (U[63] = eI),
                (U[64] = a),
                (U[65] = t))
              : (t = U[65]),
            (l = t))
        }
      else {
        let e, n, t, s
        if (
          (U[42] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(p.A, { ...k.H.unavailableExplanation })), (U[42] = e))
            : (e = U[42]),
          U[43] !== eR ? ((n = eR.formatMessage(k.H.unavailable)), (U[43] = eR), (U[44] = n)) : (n = U[44]),
          U[45] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(m.$, {
                "aria-hidden": "true",
                color: "primary",
                disabled: !0,
                size: "toolbar",
                children: (0, i.jsx)(p.A, { ...k.H.unavailable }),
              })),
              (U[45] = t))
            : (t = U[45]),
          U[46] !== n
            ? ((s = (0, i.jsx)(a.m, {
                content: e,
                children: (0, i.jsx)("span", {
                  "aria-disabled": "true",
                  "aria-label": n,
                  className: "inline-flex",
                  role: "button",
                  tabIndex: 0,
                  children: t,
                }),
              })),
              (U[46] = n),
              (U[47] = s))
            : (s = U[47]),
          (l = s),
          e3 && "WORKSPACE_SETTING" === eg)
        ) {
          let e
          ;(U[48] !== l || U[49] !== e3 ? ((e = e3(l)), (U[48] = l), (U[49] = e3), (U[50] = e)) : (e = U[50]), (l = e))
        }
      }
      if (
        null != l &&
        null == D &&
        null != H &&
        null != q &&
        eX &&
        "plan_not_eligible" === z &&
        !ec &&
        !e0 &&
        !ef &&
        e2
      ) {
        let e
        ;(U[106] !== q || U[107] !== l
          ? ((e = (0, i.jsx)(J.l, { plugin: q, fallback: l })), (U[106] = q), (U[107] = l), (U[108] = e))
          : (e = U[108]),
          (l = e))
      }
      let e7 = l
      if (null == l || null != D || e1 || "connector-unavailable" !== N) {
        if (null != l && null == D && null != et && e1 && eu) {
          let e,
            n = et.isConnectionReady && !ef && !ex
          ;(U[112] !== et || U[113] !== l || U[114] !== n
            ? ((e = (0, i.jsx)(P.f, { ...et, isConnectionReady: n, surface: "detail", children: l })),
              (U[112] = et),
              (U[113] = l),
              (U[114] = n),
              (U[115] = e))
            : (e = U[115]),
            (e7 = e))
        }
      } else {
        let e, n
        ;(U[109] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(p.A, { id: "plugins.install.connectorUnavailable", defaultMessage: "App unavailable" })),
            (U[109] = e))
          : (e = U[109]),
          U[110] !== l
            ? ((n = (0, i.jsx)(a.m, { content: e, children: l })), (U[110] = l), (U[111] = n))
            : (n = U[111]),
          (e7 = n))
      }
      let e4 = !ez && !eL && null != eA
      U[116] !== R || U[117] !== eO || U[118] !== eA || U[119] !== e4
        ? ((d = (e) =>
            e4 && e?.isSourceManaged !== !0
              ? (0, i.jsx)(f.ms.Item, {
                  disabled: eO || null != R,
                  focusableWhenDisabled: null != R,
                  leftIcon: (0, i.jsx)(_.aRI, {}),
                  tooltipText: R,
                  onSelect: eA,
                  children: (0, i.jsx)(p.A, { id: "plugins.detail.edit", defaultMessage: "Edit plugin" }),
                })
              : null),
          (U[116] = R),
          (U[117] = eO),
          (U[118] = eA),
          (U[119] = e4),
          (U[120] = d))
        : (d = U[120])
      let e6 = d,
        e8 = (e, n) => {
          let l = (0, i.jsxs)(i.Fragment, {
              children: [
                eT?.(e),
                null != ek &&
                  (0, i.jsx)(f.ms.Item, {
                    "aria-haspopup": "dialog",
                    leftIcon: (0, i.jsx)(_.J_F, {}),
                    onSelect: () => ek(eJ.current),
                    children: (0, i.jsx)(p.A, { id: "plugins.detail.report", defaultMessage: "Report plugin" }),
                  }),
              ],
            }),
            t =
              null == ej
                ? null
                : (0, i.jsx)(f.ms.Item, {
                    "aria-haspopup": "dialog",
                    leftIcon: (0, i.jsx)(_.zwW, {}),
                    tone: "destructive",
                    onSelect: ej,
                    children: (0, i.jsx)(p.A, { id: "plugins.detail.deleteSetup", defaultMessage: "Delete setup" }),
                  })
          return ez
            ? (0, i.jsxs)(i.Fragment, { children: [l, t] })
            : (0, i.jsxs)(i.Fragment, {
                children: [
                  null == H ? e6(n) : null,
                  l,
                  null == eM
                    ? null
                    : (0, i.jsx)(f.ms.Item, {
                        leftIcon: (0, i.jsx)(_.IR, {}),
                        onSelect: eM,
                        children: (0, i.jsx)(p.A, { id: "plugins.detail.settings", defaultMessage: "Settings" }),
                      }),
                  e5 &&
                    (0, i.jsx)(el, {
                      disconnectsAllAccounts: eU,
                      isInstalledByDefault: ep,
                      installPolicySource: eg,
                      isUninstalling: ef,
                      isUpdatingEnabled: ex,
                      onUninstall: () => {
                        ;(eY(!1), eC())
                      },
                    }),
                  t,
                ],
              })
        },
        e9 = null != ek || null != eT || null != ej || (!ez && (e5 || null != eM || e4)),
        ne = (e, n) =>
          e9 || (void 0 !== n && n)
            ? (0, i.jsx)(f.Ab, {
                align: "end",
                contentWidth: "sm",
                open: eQ,
                onOpenChange: eY,
                onCloseAutoFocus: () => eY(!1),
                triggerButton: (0, i.jsx)(
                  j.p,
                  {
                    ref: eJ,
                    pill: !0,
                    size: "toolbar",
                    "aria-busy": eO,
                    loading: eO,
                    label: eR.formatMessage({ id: "plugins.detail.moreActions", defaultMessage: "More actions" }),
                  },
                  eB.key,
                ),
                children: (0, i.jsxs)("div", {
                  className: "group/plugin-menu",
                  children: [
                    e,
                    (0, i.jsx)(f.ms.Message, {
                      compact: !0,
                      className:
                        "group-has-[[role=menuitem]]/plugin-menu:hidden group-has-[[role=status]]/plugin-menu:hidden",
                      children: (0, i.jsx)(p.A, {
                        id: "plugins.detail.noAvailableActions",
                        defaultMessage: "No available actions",
                      }),
                    }),
                  ],
                }),
              })
            : null,
        nn =
          null != H && (e9 || !e0)
            ? (0, i.jsx)(W, {
                pluginId: H,
                renderMenu: ne,
                isOpen: eQ,
                isAdditionalLoading: void 0 !== eh && eh,
                hideAuthoringActions: eL,
                hasLegacyEditAction: null != eA,
                renderLegacyEdit: e6,
                onDeleted: Y,
                children: e8,
              })
            : ne(e8(null))
      return (
        U[121] !== eq || U[122] !== ez || U[123] !== ec || U[124] !== eG || U[125] !== ey || U[126] !== eP
          ? ((w =
              !ez && ec && null != eP
                ? (0, i.jsxs)(eq, {
                    color: "secondary",
                    href: null == ey ? void 0 : eG,
                    size: "toolbar",
                    onClick: (e) => (0, Q.y)(e, eP),
                    children: [
                      (0, i.jsx)(_.IR, {}),
                      (0, i.jsx)(p.A, { id: "plugins.detail.manage", defaultMessage: "Settings" }),
                    ],
                  })
                : null),
            (U[121] = eq),
            (U[122] = ez),
            (U[123] = ec),
            (U[124] = eG),
            (U[125] = ey),
            (U[126] = eP),
            (U[127] = w))
          : (w = U[127]),
        U[128] !== l || U[129] !== e$ || U[130] !== e7
          ? ((M = null == l ? null : (0, i.jsx)(ei, { measurement: l, reducedMotion: e$, children: e7 })),
            (U[128] = l),
            (U[129] = e$),
            (U[130] = e7),
            (U[131] = M))
          : (M = U[131]),
        U[132] !== nn || U[133] !== w || U[134] !== M
          ? ((E = (0, i.jsxs)("div", {
              className: "flex flex-wrap items-center justify-end gap-2",
              children: [nn, w, M],
            })),
            (U[132] = nn),
            (U[133] = w),
            (U[134] = M),
            (U[135] = E))
          : (E = U[135]),
        U[136] !== L || U[137] !== eV
          ? ((C =
              null == L
                ? null
                : (0, i.jsx)(K.o, { onCopyLink: L.onCopyLink, onOpenChange: eZ, open: eV, pluginName: L.pluginName })),
            (U[136] = L),
            (U[137] = eV),
            (U[138] = C))
          : (C = U[138]),
        U[139] !== E || U[140] !== C
          ? ((T = (0, i.jsxs)(i.Fragment, { children: [E, C] })), (U[139] = E), (U[140] = C), (U[141] = T))
          : (T = U[141]),
        T
      )
    }
    function el(e) {
      let n,
        l,
        a,
        s,
        r = (0, t.c)(12),
        {
          disconnectsAllAccounts: o,
          isInstalledByDefault: d,
          installPolicySource: u,
          isUninstalling: c,
          isUpdatingEnabled: g,
          onUninstall: m,
        } = e,
        h = void 0 !== o && o
      r[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, i.jsx)(_.r$P, {})), (r[0] = n)) : (n = r[0])
      let x = g || c || d
      return (
        r[1] !== h || r[2] !== d
          ? ((l =
              h && !d
                ? (0, i.jsx)("span", {
                    className: "text-xs",
                    children: (0, i.jsx)(p.A, {
                      id: "plugins.detail.uninstall.disconnectsAllAccounts",
                      defaultMessage: "Disconnects all accounts",
                    }),
                  })
                : void 0),
            (r[1] = h),
            (r[2] = d),
            (r[3] = l))
          : (l = r[3]),
        r[4] !== u || r[5] !== d
          ? ((a = d
              ? (0, i.jsx)(Y.k, { source: u })
              : (0, i.jsx)(p.A, { id: "plugins.detail.uninstall", defaultMessage: "Uninstall" })),
            (r[4] = u),
            (r[5] = d),
            (r[6] = a))
          : (a = r[6]),
        r[7] !== m || r[8] !== x || r[9] !== l || r[10] !== a
          ? ((s = (0, i.jsx)(f.ms.Item, {
              leftIcon: n,
              disabled: x,
              onSelect: m,
              SubText: l,
              tone: "danger",
              children: a,
            })),
            (r[7] = m),
            (r[8] = x),
            (r[9] = l),
            (r[10] = a),
            (r[11] = s))
          : (s = r[11]),
        s
      )
    }
    function ei(e) {
      let n,
        l,
        a,
        s,
        r,
        o,
        c,
        p = (0, t.c)(18),
        { children: g, measurement: m, reducedMotion: h } = e,
        [f, x] = (0, w.uc)(),
        [y, b] = (0, u.useState)(!1)
      p[0] !== m || p[1] !== f
        ? ((n = (0, i.jsx)("div", {
            ref: f,
            className: "pointer-events-none invisible fixed top-0 left-0 min-w-max",
            "aria-hidden": !0,
            inert: !0,
            children: m,
          })),
          (p[0] = m),
          (p[1] = f),
          (p[2] = n))
        : (n = p[2])
      let _ = x ?? "auto"
      p[3] !== _ ? ((l = { width: _ }), (p[3] = _), (p[4] = l)) : (l = p[4])
      let j = h || !y ? 0 : 0.18
      return (
        p[5] === Symbol.for("react.memo_cache_sentinel") ? ((a = [0.77, 0, 0.175, 1]), (p[5] = a)) : (a = p[5]),
        p[6] !== j ? ((s = { duration: j, ease: a }), (p[6] = j), (p[7] = s)) : (s = p[7]),
        p[8] !== x
          ? ((r = () => {
              null != x && b(!0)
            }),
            (p[8] = x),
            (p[9] = r))
          : (r = p[9]),
        p[10] !== g || p[11] !== l || p[12] !== s || p[13] !== r
          ? ((o = (0, i.jsx)(d.P.div, {
              animate: l,
              className:
                "inline-flex shrink-0 justify-end overflow-hidden [&>button]:w-full [&>button]:min-w-0 [&>button]:shrink-0 [&>button]:justify-center [&>button]:overflow-hidden",
              initial: !1,
              transition: s,
              onAnimationComplete: r,
              children: g,
            })),
            (p[10] = g),
            (p[11] = l),
            (p[12] = s),
            (p[13] = r),
            (p[14] = o))
          : (o = p[14]),
        p[15] !== n || p[16] !== o
          ? ((c = (0, i.jsxs)(i.Fragment, { children: [n, o] })), (p[15] = n), (p[16] = o), (p[17] = c))
          : (c = p[17]),
        c
      )
    }
  },
  i6ck(e, n, l) {
    var i = l("alUj"),
      t = l("niyd"),
      a = l("Uokk")
    l.d(
      n,
      {},
      {
        k: function (e) {
          let n,
            l,
            s = (0, t.c)(5),
            { source: r, adminLabel: o } = e
          if ("IMPLICIT_CANONICAL_APP" === r) {
            let e
            return (
              s[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(a.A, {
                    id: "plugins.requiredByChatGPT.actionLabel",
                    defaultMessage: "Required by ChatGPT",
                  })),
                  (s[0] = e))
                : (e = s[0]),
              e
            )
          }
          return (
            s[1] !== o
              ? ((n =
                  o ??
                  (0, i.jsx)(a.A, {
                    id: "plugins.installedByDefault.actionLabel",
                    defaultMessage: "Installed by admin",
                  })),
                (s[1] = o),
                (s[2] = n))
              : (n = s[2]),
            s[3] !== n ? ((l = (0, i.jsx)(i.Fragment, { children: n })), (s[3] = n), (s[4] = l)) : (l = s[4]),
            l
          )
        },
      },
    )
  },
  dl7n(e, n, l) {
    l.d(n, { l: () => I })
    var i = l("alUj"),
      t = l("niyd"),
      a = l("mBJV"),
      s = l("fo2r"),
      r = l("AApV"),
      o = l("Uokk"),
      d = l("h6fL"),
      u = l("OAko"),
      c = l("ygO2"),
      p = l("Bbed"),
      g = l("AKNp"),
      m = l("laUo"),
      h = l("H5SE"),
      f = l("yGJW"),
      x = l("OWtl"),
      y = l("hZax"),
      b = l("LjYy")
    let _ = [b.x.PLUS, b.x.PRO],
      j = new Set([
        "business",
        "enterprise_cbp_usage_based",
        "enterprise_cbp_automation",
        "enterprise_cbp_trial",
        "enterprise_cbp_view_only",
        "hc",
        "hc_consumption",
        "finserv",
        "law",
        "ent26",
        "enterprise",
        "deprecated_enterprise",
      ]),
      A = new Set([...j, "education", "edu_plus", "edu_pro", "edu", "deprecated_edu", "k12", "quorum"]),
      v = "plugin_directory_paid_home",
      S = (0, p._)(async () => (await l.e(270276).then(() => l("kSOc"))).PluginEnterpriseUpgradeDialog)
    function I(e) {
      let n,
        l,
        p,
        b,
        I,
        w = (0, t.c)(24),
        { plugin: P, fallback: k, intent: M } = e,
        E = void 0 === M ? "install" : M,
        C = (0, s.gh)(x.u),
        { accountId: T, userId: U } = (0, d.As)()
      w[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = { preview: !1 }), (w[0] = n)) : (n = w[0])
      let { data: N, isLoading: L, isError: z } = (0, u.YL)(void 0, n),
        O = (0, y.AS)(),
        R = (0, h.j)(),
        [q, D] = (0, r.useState)(!1)
      if (null == U || null == N || N.id !== T || L || z) return k
      w[1] !== N || w[2] !== E || w[3] !== P
        ? ((l =
            "setup" === E
              ? "enterprise"
              : (function (e, n) {
                  if (null == e || null == n) return null
                  if (!A.has(e) && n.some((e) => j.has(e)) && n.every((e) => A.has(e))) return "enterprise"
                  let l = (0, m.m6)(e)?.pricePlan
                  return null == l
                    ? null
                    : (_.find((e) => n.includes(e) && "upgrade" === (0, m.aL)({ currentPlan: l, targetPlan: e })) ??
                        null)
                })(N.plan_type, P.eligiblePlanTypes)),
          (w[1] = N),
          (w[2] = E),
          (w[3] = P),
          (w[4] = l))
        : (l = w[4])
      let G = l
      if (null == G) return k
      if ("enterprise" === G) {
        let e, n, l, t
        return (
          w[5] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => D(!0)), (w[5] = e)) : (e = w[5]),
          w[6] !== E
            ? ((n = (0, i.jsx)(c.$, {
                color: "primary",
                size: "toolbar",
                onClick: e,
                children:
                  "setup" === E
                    ? (0, i.jsx)(o.A, { id: "plugins.detail.upgradeToSetup", defaultMessage: "Upgrade to setup" })
                    : (0, i.jsx)(o.A, { id: "plugins.detail.upgradeToInstall", defaultMessage: "Upgrade to install" }),
              })),
              (w[6] = E),
              (w[7] = n))
            : (n = w[7]),
          w[8] !== q || w[9] !== P
            ? ((l = q ? (0, i.jsx)(S, { open: q, onOpenChange: D, plugin: P }) : null),
              (w[8] = q),
              (w[9] = P),
              (w[10] = l))
            : (l = w[10]),
          w[11] !== n || w[12] !== l
            ? ((t = (0, i.jsxs)(i.Fragment, { children: [n, l] })), (w[11] = n), (w[12] = l), (w[13] = t))
            : (t = w[13]),
          t
        )
      }
      return (0, g.ku)(O, v)
        ? (w[14] !== N.plan_type || w[15] !== R || w[16] !== C || w[17] !== G
            ? ((p = (e) => {
                ;((0, f.yy)(C, a.Yvh, {
                  action: "CHATGPT_SUBSCRIPTION_UPSELL_ACTION_ACTIVATED",
                  entryPoint: "CHATGPT_SUBSCRIPTION_UPSELL_ENTRY_POINT_PLUGIN_DETAILS",
                  ctaTargetPlan:
                    "plus" === G
                      ? "CHATGPT_SUBSCRIPTION_UPSELL_CTA_TARGET_PLAN_PLUS"
                      : "CHATGPT_SUBSCRIPTION_UPSELL_CTA_TARGET_PLAN_PRO",
                  productExperience: "CHATGPT_RATE_LIMIT_BANNER_PRODUCT_EXPERIENCE_CHAT",
                }),
                  R({
                    currentPlan: (0, m.m6)(N.plan_type)?.pricePlan ?? null,
                    targetPlan: G,
                    event: e,
                    source: "plugin_details",
                    chatGptContext: { openModalLocation: v, targetPlan: G, highlightPlan: !0 },
                  }))
              }),
              (w[14] = N.plan_type),
              (w[15] = R),
              (w[16] = C),
              (w[17] = G),
              (w[18] = p))
            : (p = w[18]),
          w[19] !== G
            ? ((b =
                "plus" === G
                  ? (0, i.jsx)(o.A, { id: "plugins.detail.upgradeToPlus", defaultMessage: "Upgrade to Plus" })
                  : (0, i.jsx)(o.A, { id: "plugins.detail.upgradeToPro", defaultMessage: "Upgrade to Pro" })),
              (w[19] = G),
              (w[20] = b))
            : (b = w[20]),
          w[21] !== p || w[22] !== b
            ? ((I = (0, i.jsx)(c.$, { color: "upgrade", size: "toolbar", onClick: p, children: b })),
              (w[21] = p),
              (w[22] = b),
              (w[23] = I))
            : (I = w[23]),
          I)
        : k
    }
  },
  QkVB(e, n, l) {
    var i = l("Kwur"),
      t = l("j6Ud"),
      a = l("zgGI")
    l.d(
      n,
      {},
      {
        a: async function (e, n, l, s) {
          let r = await i.Request.getResponse("/ps/plugins/{plugin_id}/archive", {
              surface: "plugin_management",
              parameters: { path: { plugin_id: e } },
              additionalHeaders: { "ChatGPT-Account-Id": n },
              signal: s,
            }),
            o = Number(r.headers.get("Content-Length"))
          if (null != l && o > l) throw (await r.body?.cancel(), new t.m(o))
          return (0, a.A)(r, l, s)
        },
      },
    )
  },
  FAPe(e, n, l) {
    let i = (0, l("xvF4").a)({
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
    l.d(n, {}, { k: i })
  },
}
//# sourceMappingURL=449932.7210ea9261.js.map
