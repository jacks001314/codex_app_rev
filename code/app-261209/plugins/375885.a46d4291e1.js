export const __rspack_esm_ids = [375885]
export const __webpack_modules__ = {
  OoiI(e, n, t) {
    var l = t("kK7d"),
      i = t("oo2L"),
      a = t("o6hs")
    t.d(
      n,
      {},
      {
        O: async function (e, n = {}) {
          await l.CodexRequest.safeDelete("/aip/connectors/links/{link_id}", {
            surface: "settings",
            parameters: { path: { link_id: e } },
            expectedIdentity: n.expectedIdentity,
            additionalHeaders: { [a.ok]: n.productSku ?? (0, i.MR)() },
          })
        },
        a: async function (e, n) {
          await l.CodexRequest.safeDelete("/aip/connectors/links", {
            surface: "plugin_details",
            expectedIdentity: n,
            requestBody: { connector_id: e },
            additionalHeaders: { [a.ok]: (0, i.MR)(), "ChatGPT-Account-Id": n.accountId },
          })
        },
      },
    )
  },
  jHtb(e, n, t) {
    t.d(n, { J: () => d })
    var l = t("alUj"),
      i = t("niyd"),
      a = t("on57"),
      s = t("rS3J"),
      r = t("GwrJ"),
      o = t("qG9z"),
      c = t("AdJ5")
    function d(e) {
      let n,
        t,
        d,
        u,
        m,
        p,
        g = (0, i.c)(28),
        {
          text: f,
          ref: h,
          className: x,
          components: y,
          directives: I,
          externalLinkContextMenuConversationId: k,
          markdownClassName: j,
          cwd: A,
          hostId: b,
          hasSerializedParagraphs: w,
          pluginMentionPresentation: v,
          renderMath: S,
          textStyle: N,
          variant: M,
        } = e,
        _ = void 0 !== w && w,
        C = void 0 === M ? "default" : M
      ;(g[0] !== x ? ((n = (0, a.A)("text-size-chat whitespace-pre-wrap", x)), (g[0] = x), (g[1] = n)) : (n = g[1]),
        g[2] !== _ || g[3] !== j || g[4] !== C
          ? ((t = (0, a.A)(
              "[&_ol[data-markdown-task-list]]:!ps-6 [&_ul]:!ps-6",
              "user-message" === C
                ? (0, a.A)("rich-text-user-turn", _ ? "rich-text-serialized-paragraphs" : "[&>p]:!m-0 [&>p+p]:!mt-5")
                : "[&_li+li]:!mt-0 [&_li>ol]:!mt-0 [&_li>p+p]:!mt-0 [&_li>ul]:!mt-0 [&_p]:!m-0 [&_p+p]:!mt-5",
              "compact" === C &&
                "![--markdown-font-size:var(--text-sm)] ![--markdown-line-height:var(--leading-relaxed)] !text-secondary",
              j,
            )),
            (g[2] = _),
            (g[3] = j),
            (g[4] = C),
            (g[5] = t))
          : (t = g[5]))
      let E = "user-message" === C && _ ? o.c : void 0,
        R = null != k
      return (
        g[6] !== N || g[7] !== C
          ? ((d = N ?? ("user-message" === C ? { tone: "user-message" } : void 0)), (g[6] = N), (g[7] = C), (g[8] = d))
          : (d = g[8]),
        g[9] !== f ? ((u = (0, s.L0)(f)), (g[9] = f), (g[10] = u)) : (u = g[10]),
        g[11] !== y ||
        g[12] !== A ||
        g[13] !== I ||
        g[14] !== k ||
        g[15] !== b ||
        g[16] !== v ||
        g[17] !== S ||
        g[18] !== t ||
        g[19] !== E ||
        g[20] !== R ||
        g[21] !== d ||
        g[22] !== u
          ? ((m = (0, l.jsx)(r.Markdown, {
              className: t,
              components: y,
              conversationId: k,
              cwd: A,
              directives: I,
              extensions: c.b,
              hostId: b,
              pluginMentionPresentation: v,
              renderMath: S,
              renderRoot: E,
              isBrowserEnabled: R,
              repairOrderedLists: !1,
              textStyle: d,
              children: u,
            })),
            (g[11] = y),
            (g[12] = A),
            (g[13] = I),
            (g[14] = k),
            (g[15] = b),
            (g[16] = v),
            (g[17] = S),
            (g[18] = t),
            (g[19] = E),
            (g[20] = R),
            (g[21] = d),
            (g[22] = u),
            (g[23] = m))
          : (m = g[23]),
        g[24] !== h || g[25] !== n || g[26] !== m
          ? ((p = (0, l.jsx)("div", { ref: h, className: n, children: m })),
            (g[24] = h),
            (g[25] = n),
            (g[26] = m),
            (g[27] = p))
          : (p = g[27]),
        p
      )
    }
  },
  SJFU(e, n, t) {
    let l = (0, t("H5Qk").YK)({
        browserExtensionDescription: {
          id: "plugins.installModal.browserExtension.description",
          defaultMessage: "Install this extension to connect ChatGPT to your browser",
        },
        browserExtensionName: { id: "plugins.browserExtension.name", defaultMessage: "ChatGPT browser extension" },
        chromeBrowserExtensionDescription: {
          id: "plugins.installModal.codexChrome.description",
          defaultMessage: "Install this extension in Chrome to connect ChatGPT to your browser",
        },
        chromeBrowserExtensionName: {
          id: "plugins.browserExtension.chrome.name",
          defaultMessage: "ChatGPT for Chrome",
        },
        edgeBrowserExtensionName: { id: "plugins.browserExtension.edge.name", defaultMessage: "ChatGPT for Edge" },
        edgeBrowserExtensionDescription: {
          id: "plugins.installModal.edgeBrowserExtension.description",
          defaultMessage: "Install this extension in Edge to connect ChatGPT to your browser",
        },
      }),
      i = {
        chrome: { description: l.chromeBrowserExtensionDescription, name: l.chromeBrowserExtensionName },
        edge: { description: l.edgeBrowserExtensionDescription, name: l.edgeBrowserExtensionName },
      }
    t.d(
      n,
      {},
      {
        b: function (e) {
          return i[e]?.name ?? l.browserExtensionName
        },
        i: function (e) {
          return i[e]?.description ?? l.browserExtensionDescription
        },
      },
    )
  },
  L8Xn(e, n, t) {
    var l = t("H5Qk"),
      i = t("Zpwo")
    let a = (0, l.YK)({
      noAccountIdentity: {
        id: "plugins.detail.accounts.noAccountIdentity",
        defaultMessage: "{connectorName} (no account linked)",
      },
      accountIdentityFallback: { id: "plugins.detail.accounts.accountIdentityFallback", defaultMessage: "Account" },
      personalizedAccountIdentityFallback: {
        id: "plugins.detail.accounts.personalizedAccountIdentityFallback",
        defaultMessage: "{userName}'s {appName} account",
      },
      holderAccountIdentityFallback: {
        id: "plugins.detail.accounts.holderAccountIdentityFallback",
        defaultMessage: "{userName}'s account",
      },
      appAccountIdentityFallback: {
        id: "plugins.detail.accounts.appAccountIdentityFallback",
        defaultMessage: "{appName} account",
      },
    })
    t.d(
      n,
      {},
      {
        $: a,
        w: function (e, n, { appName: t, userName: l, userId: s }) {
          let r = (0, i.zC)(n, l, s),
            o = (0, i.nA)(n)
          return null != o
            ? o
            : "NONE" === n.auth_type && t
              ? e.formatMessage(a.noAccountIdentity, { connectorName: t })
              : r && t
                ? e.formatMessage(a.personalizedAccountIdentityFallback, { userName: r, appName: t })
                : r
                  ? e.formatMessage(a.holderAccountIdentityFallback, { userName: r })
                  : t
                    ? e.formatMessage(a.appAccountIdentityFallback, { appName: t })
                    : e.formatMessage(a.accountIdentityFallback)
        },
      },
    )
  },
  h2u4(e, n, t) {
    var l = t("alUj"),
      i = t("niyd"),
      a = t("JyQW"),
      s = t("VsZQ"),
      r = t("Uokk"),
      o = t("FvYa"),
      c = t("ygO2"),
      d = t("aEel"),
      u = t("Ot7V"),
      m = t("aQvR"),
      p = t("A2O5"),
      g = t("b5zp")
    function f(e) {
      let n,
        t,
        a,
        s,
        o,
        d,
        p = (0, i.c)(17),
        { href: g, onManageApps: f } = e
      p[0] !== g ? ((n = g.startsWith("/")), (p[0] = g), (p[1] = n)) : (n = p[1])
      let h = n
      return (
        p[2] !== g || p[3] !== h ? ((t = h ? { to: g } : { href: g }), (p[2] = g), (p[3] = h), (p[4] = t)) : (t = p[4]),
        p[5] !== g || p[6] !== h || p[7] !== f
          ? ((a = (e) => {
              ;(e.stopPropagation(),
                h ||
                  (f?.(),
                  (0, u.PQ)({
                    event: e,
                    initiator: "open_in_browser_bridge",
                    href: g,
                    openTarget: "external-browser",
                  })))
            }),
            (p[5] = g),
            (p[6] = h),
            (p[7] = f),
            (p[8] = a))
          : (a = p[8]),
        p[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, l.jsx)(r.A, { id: "plugins.detail.template.manageOnWeb", defaultMessage: "Settings" })),
            (p[9] = s))
          : (s = p[9]),
        p[10] !== g || p[11] !== h
          ? ((o = h ? null : (0, l.jsx)(m.g, { size: 16, href: g, openTarget: "external-browser" })),
            (p[10] = g),
            (p[11] = h),
            (p[12] = o))
          : (o = p[12]),
        p[13] !== t || p[14] !== a || p[15] !== o
          ? ((d = (0, l.jsxs)(c.z, { ...t, color: "secondary", size: "toolbar", onClick: a, children: [s, o] })),
            (p[13] = t),
            (p[14] = a),
            (p[15] = o),
            (p[16] = d))
          : (d = p[16]),
        d
      )
    }
    t.d(
      n,
      {},
      {
        D: function (e) {
          let n,
            t,
            r,
            c,
            u,
            m,
            h = (0, i.c)(19),
            { template: x, managementUrl: y, onManageApps: I } = e,
            k = (0, s.A)()
          h[0] !== k
            ? ((n = k.formatMessage({
                id: "plugins.detail.includes.disabledByAdminBadge",
                defaultMessage: "Disabled by admin",
              })),
              (h[0] = k),
              (h[1] = n))
            : (n = h[1])
          let j = n,
            A = null == y ? "opacity-60" : void 0
          return (
            h[2] !== j || h[3] !== y || h[4] !== I
              ? ((t =
                  null != y
                    ? (0, l.jsx)(f, { href: y, onManageApps: I })
                    : (0, l.jsx)("span", {
                        className: "flex h-7 w-7 shrink-0 items-center justify-center text-secondary",
                        children: (0, l.jsx)(a.m, {
                          content: j,
                          children: (0, l.jsx)("span", {
                            role: "img",
                            "aria-label": j,
                            children: (0, l.jsx)(g.A, { className: "icon-sm shrink-0" }),
                          }),
                        }),
                      })),
                (h[2] = j),
                (h[3] = y),
                (h[4] = I),
                (h[5] = t))
              : (t = h[5]),
            h[6] !== x.description
              ? ((r = x.description ?? (0, l.jsx)("span", { "aria-hidden": !0 })), (h[6] = x.description), (h[7] = r))
              : (r = h[7]),
            h[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = (0, l.jsx)(p.A, { className: "icon-sm text-secondary" })), (h[8] = c))
              : (c = h[8]),
            h[9] !== x.logoUrl || h[10] !== x.logoUrlDark || h[11] !== x.name
              ? ((u = (0, l.jsx)(o.R, {
                  alt: x.name,
                  className: "icon-md",
                  logoDarkUrl: x.logoUrlDark,
                  logoUrl: x.logoUrl,
                  fallback: c,
                })),
                (h[9] = x.logoUrl),
                (h[10] = x.logoUrlDark),
                (h[11] = x.name),
                (h[12] = u))
              : (u = h[12]),
            h[13] !== A || h[14] !== t || h[15] !== r || h[16] !== u || h[17] !== x.name
              ? ((m = (0, l.jsx)(d.D, {
                  className: A,
                  actions: t,
                  actionsPlacement: "center",
                  description: r,
                  descriptionClassName: "line-clamp-1",
                  icon: u,
                  iconContainerVariant: "outline",
                  presentation: "row",
                  title: x.name,
                })),
                (h[13] = A),
                (h[14] = t),
                (h[15] = r),
                (h[16] = u),
                (h[17] = x.name),
                (h[18] = m))
              : (m = h[18]),
            m
          )
        },
        u: f,
      },
    )
  },
  sRVH(e, n, t) {
    var l = t("alUj"),
      i = t("niyd"),
      a = t("Q2Lg"),
      s = t("nGRg"),
      r = t("s3Uq"),
      o = t("Qj3r"),
      c = t("V6y6"),
      d = t("wBBm"),
      u = t("fo2r"),
      m = t("jwbD"),
      p = t("AApV"),
      g = t("H5Qk"),
      f = t("Uokk"),
      h = t("VsZQ"),
      x = t("To5n"),
      y = t("oo2L"),
      I = t("JAom"),
      k = t("Ong0"),
      j = t("hOO0"),
      A = t("HUHI"),
      b = t("OoiI"),
      w = t("uc7r"),
      v = t("OiCI"),
      S = t("h6fL"),
      N = t("YitN"),
      M = t("tvcH"),
      _ = t("OAko"),
      C = t("LhhH"),
      E = t("ygO2"),
      R = t("OXR4"),
      O = t("fUne"),
      U = t("mUDD"),
      P = t("MrQ5"),
      D = t("HOLv"),
      F = t("bVeK"),
      z = t("zLIa"),
      $ = t("SGsN"),
      T = t("sLlu"),
      q = t("OWtl"),
      L = t("BSnr"),
      B = t("I7Ou"),
      K = t("AWNZ"),
      Q = t("ZEx5"),
      H = t("rvFo"),
      G = t("kK7d"),
      V = t("Zpwo"),
      J = t("L8Xn"),
      Y = t("MX3C"),
      W = t("WU1E"),
      Z = t("ueue")
    let X = (0, g.YK)({
      accountActions: { id: "plugins.detail.accounts.actions", defaultMessage: "Actions for {accountName}" },
      cancel: { id: "plugins.detail.accounts.cancel", defaultMessage: "Cancel" },
      disconnect: { id: "plugins.detail.accounts.disconnect", defaultMessage: "Disconnect" },
      disconnectError: { id: "plugins.detail.accounts.disconnectError", defaultMessage: "Couldn't disconnect account" },
      disconnectSuccess: { id: "plugins.detail.accounts.disconnectSuccess", defaultMessage: "Account disconnected" },
      government: { id: "plugins.detail.accounts.suggestion.government", defaultMessage: "Government" },
      loading: { id: "plugins.detail.accounts.loading", defaultMessage: "Loading connected accounts\u2026" },
      loadingError: { id: "plugins.detail.accounts.loadingError", defaultMessage: "Couldn't load connected accounts" },
      nickname: { id: "plugins.detail.accounts.nickname", defaultMessage: "Nickname" },
      nicknamePlaceholder: { id: "plugins.detail.accounts.nicknamePlaceholder", defaultMessage: "Add a nickname" },
      nicknameRequired: { id: "plugins.detail.accounts.nicknameRequired", defaultMessage: "Enter an account nickname" },
      nicknameTooLong: {
        id: "plugins.detail.accounts.nicknameTooLong",
        defaultMessage: "Nickname must be 64 characters or fewer",
      },
      personal: { id: "plugins.detail.accounts.suggestion.personal", defaultMessage: "Personal" },
      reconnect: { id: "plugins.detail.accounts.reconnect", defaultMessage: "Reconnect" },
      reconnectAccount: { id: "plugins.detail.accounts.reconnectAccount", defaultMessage: "Reconnect {accountName}" },
      reconnectFirst: {
        id: "plugins.detail.accounts.reconnectFirst",
        defaultMessage: "Reconnect your existing account first",
      },
      reconnectFirstDescription: {
        id: "plugins.detail.accounts.reconnectFirstDescription",
        defaultMessage: "To add another account, first reconnect {accountName}",
      },
      reconnectRequired: {
        id: "plugins.detail.accounts.reconnectRequired",
        defaultMessage: "Authentication update required",
      },
      refreshError: {
        id: "plugins.detail.accounts.refreshError",
        defaultMessage: "Account updated, but couldn't refresh accounts",
      },
      rename: { id: "plugins.detail.accounts.rename", defaultMessage: "Rename account" },
      retry: { id: "plugins.detail.accounts.retry", defaultMessage: "Try again" },
      save: { id: "plugins.detail.accounts.save", defaultMessage: "Save" },
      renameSaveError: { id: "plugins.detail.accounts.saveError", defaultMessage: "Couldn't rename account" },
      renameSaveSuccess: { id: "plugins.detail.accounts.saveSuccess", defaultMessage: "Account renamed" },
      school: { id: "plugins.detail.accounts.suggestion.school", defaultMessage: "School" },
      selectAccount: { id: "plugins.detail.accounts.selectAccount", defaultMessage: "Select {accountName}" },
      work: { id: "plugins.detail.accounts.suggestion.work", defaultMessage: "Work" },
    })
    function ee(e) {
      let n,
        t,
        a,
        s,
        r,
        m,
        g,
        C,
        R,
        P,
        D,
        F,
        z,
        L,
        B,
        K,
        Q,
        G,
        V,
        ee,
        es,
        er,
        eo,
        ec,
        ed,
        eu,
        em,
        ep,
        eg,
        ef,
        eh,
        ex,
        ey,
        eI,
        ek,
        ej,
        eA,
        eb,
        ew,
        ev,
        eS,
        eN,
        eM,
        e_,
        eC,
        eE = (0, i.c)(191),
        {
          accountContext: eR,
          accountRowAction: eO,
          app: eU,
          canConnectAnotherAccount: eP,
          connector: eD,
          hostId: eF,
          variant: ez,
        } = e,
        e$ = (0, u.gh)(q.u),
        eT = (0, h.A)(),
        eq = eR.accountId ?? null,
        eL = eR.userId ?? null
      eE[0] !== eq || eE[1] !== eL
        ? ((n = { accountId: eq, userId: eL }), (eE[0] = eq), (eE[1] = eL), (eE[2] = n))
        : (n = eE[2])
      let { data: eB } = (0, u._U)(M.km, n),
        { nameAtLogin: eK } = (0, S.As)()
      eE[3] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (eE[3] = t)) : (t = eE[3])
      let { data: eQ } = (0, _.YL)(void 0, t)
      eE[4] !== eK || eE[5] !== eB
        ? ((a = eB?.first_name?.trim() || (null == eB ? eK?.trim() : eB.name?.trim())),
          (eE[4] = eK),
          (eE[5] = eB),
          (eE[6] = a))
        : (a = eE[6])
      let eH = a
      eE[7] !== eQ || eE[8] !== eR.accountId || eE[9] !== eR.userId
        ? ((s = (0, k.V)(eQ, eR.accountId, eR.userId)),
          (eE[7] = eQ),
          (eE[8] = eR.accountId),
          (eE[9] = eR.userId),
          (eE[10] = s))
        : (s = eE[10])
      let eG = s,
        eV = (0, x.zy)(),
        eJ = (0, x.Zp)(),
        eY = (0, p.useRef)(null),
        eW = (0, p.useRef)(null),
        eZ = (0, c.jE)()
      eE[11] !== eU.id ? ((r = (0, j.$)(eU.id)), (eE[11] = eU.id), (eE[12] = r)) : (r = eE[12])
      let eX = r
      eE[13] !== eU.id ? ((m = (0, y.rJ)(eU.id)), (eE[13] = eU.id), (eE[14] = m)) : (m = eE[14])
      let e1 = null == eD && !!eR.userId && !!eR.accountId
      eE[15] !== m || eE[16] !== e1
        ? ((g = { ...m, enabled: e1, retry: !1, staleTime: H.D.FIVE_MINUTES }),
          (eE[15] = m),
          (eE[16] = e1),
          (eE[17] = g))
        : (g = eE[17])
      let { data: e0, isPending: e2, isError: e3, isSuccess: e5, refetch: e6 } = (0, o.I)(g),
        e4 = eD ?? e0,
        e7 = eR.accountId ?? null,
        e8 = eR.userId ?? null,
        e9 = e4?.id ?? eU.id
      eE[18] !== e7 || eE[19] !== e8 || eE[20] !== e9
        ? ((C = { accountId: e7, userId: e8, appId: e9 }), (eE[18] = e7), (eE[19] = e8), (eE[20] = e9), (eE[21] = C))
        : (C = eE[21])
      let ne = C,
        nn = (0, u._U)(Y.C5, ne),
        { selection: nt } = eR,
        { accountId: nl, userId: ni, appId: na } = ne,
        ns = nt?.linkId ?? nn
      eE[22] !== nl || eE[23] !== e$ || eE[24] !== nt || eE[25] !== ne
        ? ((R = (e) => {
            e$.get(v.Sk) === nl && (nt?.onChange(e), (0, Y.i_)(e$, ne, e))
          }),
          (eE[22] = nl),
          (eE[23] = e$),
          (eE[24] = nt),
          (eE[25] = ne),
          (eE[26] = R))
        : (R = eE[26])
      let nr = R,
        [no, nc] = (0, p.useState)(null),
        [nd, nu] = (0, p.useState)(null)
      ;(eE[27] !== eR.accountId || eE[28] !== eR.userId || eE[29] !== eU.id || eE[30] !== eF || eE[31] !== e$
        ? ((P = () => () => {
            null != eW.current &&
              ((0, I.gJ)(e$, { accountId: eR.accountId, appId: eU.id, hostId: eF, userId: eR.userId }, eW.current),
              (eW.current = null))
          }),
          (D = [e$, eR.accountId, eR.userId, eU.id, eF]),
          (eE[27] = eR.accountId),
          (eE[28] = eR.userId),
          (eE[29] = eU.id),
          (eE[30] = eF),
          (eE[31] = e$),
          (eE[32] = P),
          (eE[33] = D))
        : ((P = eE[32]), (D = eE[33])),
        (0, p.useEffect)(P, D),
        eE[34] !== eR.accountId || eE[35] !== eR.userId
          ? ((F = (0, w.dZ)({ accountId: eR.accountId, userId: eR.userId })),
            (eE[34] = eR.accountId),
            (eE[35] = eR.userId),
            (eE[36] = F))
          : (F = eE[36]))
      let nm = F,
        { data: np, isPending: ng, isError: nf, isSuccess: nh, refetch: nx } = (0, o.I)(nm)
      eE[37] === Symbol.for("react.memo_cache_sentinel") ? ((z = { enabled: !1 }), (eE[37] = z)) : (z = eE[37])
      let { isError: ny, refetch: nI } = (0, N.rT)(z),
        nk = (!eR.accountId || !eR.userId) && ny,
        nj = null == np ? void 0 : (0, Y.Tm)(np, eU.id)
      if (eE[38] !== eR.accountId || eE[39] !== eR.userId || eE[40] !== eU.id) {
        let e = (0, A.qS)(eU.id)
        ;((K = o.I),
          (L = e),
          (B = [...e.queryKey, eR.accountId ?? "", eR.userId ?? ""]),
          (eE[38] = eR.accountId),
          (eE[39] = eR.userId),
          (eE[40] = eU.id),
          (eE[41] = L),
          (eE[42] = B),
          (eE[43] = K))
      } else ((L = eE[41]), (B = eE[42]), (K = eE[43]))
      let nA = "settings" === ez && !eP && nj?.length === 1 && !nj[0]?.owner_profile?.email?.trim()
      eE[44] !== L || eE[45] !== B || eE[46] !== nA
        ? ((Q = { ...L, queryKey: B, staleTime: H.D.FIVE_MINUTES, enabled: nA }),
          (eE[44] = L),
          (eE[45] = B),
          (eE[46] = nA),
          (eE[47] = Q))
        : (Q = eE[47])
      let { data: nb } = K(Q),
        nw = nj?.map((e) =>
          e.owner_profile?.email?.trim() || nb?.id !== e.id || null == nb.owner_profile
            ? e
            : { ...e, owner_profile: { ...nb.owner_profile, ...e.owner_profile, email: nb.owner_profile.email } },
        )
      eE[48] !== eX || eE[49] !== nm.queryKey
        ? ((G = [...nm.queryKey, "pending-account-rename", eX]), (eE[48] = eX), (eE[49] = nm.queryKey), (eE[50] = G))
        : (G = eE[50])
      let nv = G
      eE[51] !== nv
        ? ((V = { enabled: !1, queryFn: el, queryKey: nv, staleTime: H.D.INFINITE }), (eE[51] = nv), (eE[52] = V))
        : (V = eE[52])
      let { data: nS } = (0, o.I)(V),
        nN = null == nS ? void 0 : nw?.find((e) => e.id === nS.linkId),
        nM = nN ?? (0, j.Ke)(nw, ns),
        n_ = nw?.find((e) => e.id === no) ?? nN
      eE[53] !== eU.id || eE[54] !== eZ || eE[55] !== nm.queryKey
        ? ((ee = (e, n) => {
            ;(eZ.setQueryData(nm.queryKey, (t) => t?.map((t) => (t.id === e ? n(t) : t))),
              eZ.setQueryData((0, A.qS)(eU.id).queryKey, (t) => (t?.id === e ? n(t) : (t ?? null))))
          }),
          (eE[53] = eU.id),
          (eE[54] = eZ),
          (eE[55] = nm.queryKey),
          (eE[56] = ee))
        : (ee = eE[56])
      let nC = ee
      ;(eE[57] !== eX
        ? ((es = async (e) => {
            if (!(0, j.EB)(e) || (0, j.$)(e.connector_id) !== eX)
              throw Error("Cannot disconnect an inaccessible connector account")
            await (0, b.O)(e.id)
          }),
          (eE[57] = eX),
          (eE[58] = es))
        : (es = eE[58]),
        eE[59] !== eT || eE[60] !== e$
          ? ((er = () => {
              e$.get($.Id).danger(eT.formatMessage(X.disconnectError), {
                errorAnalytics: { toastId: "pluginConnectedAccounts.onError.disconnectError" },
              })
            }),
            (eE[59] = eT),
            (eE[60] = e$),
            (eE[61] = er))
          : (er = eE[61]))
      let nE = (0, d.n)({
        mutationFn: es,
        onSuccess: (e, n) => {
          eZ.setQueryData(nm.queryKey, (e) => e?.filter((e) => e.id !== n.id))
          let t = nw?.filter((e) => e.id !== n.id)
          ;(nM?.id === n.id && nr((0, j.Ke)(t)?.id ?? null),
            eZ.setQueryData((0, A.qS)(eU.id).queryKey, (e) => (e?.id === n.id ? (t?.[0] ?? null) : (e ?? null))),
            e$.get($.Id).success(eT.formatMessage(X.disconnectSuccess)),
            Promise.all([
              (0, T.y)(eZ, Z.qw),
              eZ.refetchQueries({ exact: !0, queryKey: nm.queryKey, type: "active" }, { throwOnError: !0 }),
              ...(t?.length === 0 ? [eR.onLastAccountDisconnected()] : []),
            ]).catch(() => {
              e$.get($.Id).danger(eT.formatMessage(X.refreshError), {
                errorAnalytics: { toastId: "pluginConnectedAccounts.onSuccess.refreshError" },
              })
            }))
        },
        onError: er,
      })
      ;(eE[62] !== eT || eE[63] !== nv || eE[64] !== eZ || eE[65] !== e$ || eE[66] !== nr || eE[67] !== nC
        ? ((eo = (e) => {
            let { link: n, name: t } = e
            ;(nC(n.id, (e) => ({ ...e, name: t })),
              eZ.setQueryData(nv, null),
              nr(n.id),
              nc(null),
              e$.get($.Id).success(eT.formatMessage(X.renameSaveSuccess)))
          }),
          (eE[62] = eT),
          (eE[63] = nv),
          (eE[64] = eZ),
          (eE[65] = e$),
          (eE[66] = nr),
          (eE[67] = nC),
          (eE[68] = eo))
        : (eo = eE[68]),
        eE[69] !== eT || eE[70] !== e$
          ? ((ec = () => {
              e$.get($.Id).danger(eT.formatMessage(X.renameSaveError), {
                errorAnalytics: { toastId: "pluginConnectedAccounts.onError.renameSaveError" },
              })
            }),
            (eE[69] = eT),
            (eE[70] = e$),
            (eE[71] = ec))
          : (ec = eE[71]),
        eE[72] !== eo || eE[73] !== ec
          ? ((ed = { mutationFn: et, onSuccess: eo, onError: ec }), (eE[72] = eo), (eE[73] = ec), (eE[74] = ed))
          : (ed = eE[74]))
      let nR = (0, d.n)(ed),
        nO = nw?.find((e) =>
          eR.pendingConnection?.appId === eU.id
            ? "reauth" === eR.pendingConnection.kind && eR.pendingConnection.linkId === e.id
            : eR.isAppConnectPending(eU.id, { kind: "apps-tab", reauthLinkId: e.id }),
        )?.id
      eE[75] !== eR || eE[76] !== eU.id
        ? ((eu = eR.isAppConnectPending(eU.id, { kind: "apps-tab" })), (eE[75] = eR), (eE[76] = eU.id), (eE[77] = eu))
        : (eu = eE[77])
      let nU = eu,
        nP = null == nO && nU
      eE[78] !== eR || eE[79] !== eU.id || eE[80] !== nU || eE[81] !== nO
        ? ((em =
            null != nO ||
            nU ||
            (eR.pendingConnection?.appId === eU.id && "add" === eR.pendingConnection.kind) ||
            (eR.isAppConnectPending(eU.id) && !eR.isAppReauthPending(eU.id))),
          (eE[78] = eR),
          (eE[79] = eU.id),
          (eE[80] = nU),
          (eE[81] = nO),
          (eE[82] = em))
        : (em = eE[82])
      let nD = em
      eE[83] !== eR ||
      eE[84] !== nj ||
      eE[85] !== eU ||
      eE[86] !== e4?.supports_oauth_owner_profile_id ||
      eE[87] !== eF ||
      eE[88] !== nw ||
      eE[89] !== e$ ||
      eE[90] !== nM
        ? ((ep = (e, n) => {
            let t = (0, I.rz)(e$, { accountId: eR.accountId, appId: eU.id, hostId: eF, userId: eR.userId }, n),
              l = t?.resumeTarget.addAccountAttempt
            eW.current = l?.id ?? null
            let i = e ?? t?.appConnectOptions,
              a =
                nM?.auth_type !== "OAUTH" || nM.owner_profile?.id?.trim() || l?.reauthenticatedLinkIds.includes(nM.id)
                  ? nw?.find(
                      (e) =>
                        "OAUTH" === e.auth_type &&
                        !e.owner_profile?.id?.trim() &&
                        !l?.reauthenticatedLinkIds.includes(e.id),
                    )
                  : nM
            if (null != a && e4?.supports_oauth_owner_profile_id !== !1) {
              if (null == eR.userId) return
              let e = l ?? {
                id: crypto.randomUUID(),
                userId: eR.userId,
                expiresAt: Date.now() + 18e5,
                reauthenticatedLinkIds: [],
              }
              ;((eW.current = e.id), nu({ link: a, appConnectOptions: i, addAccountAttempt: e }))
              return
            }
            return eR.onConnectAccount(eU, {
              appId: eU.id,
              kind: "add",
              appConnectOptions: i,
              addAccountAttempt: l,
              hasExistingAccount: null != nj && nj.length > 0,
            })
          }),
          (eE[83] = eR),
          (eE[84] = nj),
          (eE[85] = eU),
          (eE[86] = e4?.supports_oauth_owner_profile_id),
          (eE[87] = eF),
          (eE[88] = nw),
          (eE[89] = e$),
          (eE[90] = nM),
          (eE[91] = ep))
        : (ep = eE[91])
      let nF = ep,
        nz = !1 !== eR.canConnectAccounts,
        n$ =
          eP &&
          nz &&
          eR.isConnectorSetupReady &&
          nh &&
          (null != eD || e5) &&
          null != e4 &&
          "DISABLED_BY_ADMIN" !== e4.status &&
          (nw?.length ?? 0) > 0 &&
          !nE.isPending &&
          (!nD || nP)
      eE[92] !== eR.accountId ||
      eE[93] !== eR.userId ||
      eE[94] !== eU.id ||
      eE[95] !== nF ||
      eE[96] !== eF ||
      eE[97] !== eT ||
      eE[98] !== eV ||
      eE[99] !== eJ ||
      eE[100] !== e$
        ? ((eg = () =>
            (0, W.q)({
              scope: e$,
              accountId: eR.accountId,
              userId: eR.userId,
              connectorId: eU.id,
              location: eV,
              navigate: eJ,
              handledKey: eY,
              canResumeAttempt: (e) =>
                null != (0, I.rz)(e$, { accountId: eR.accountId, appId: eU.id, hostId: eF, userId: eR.userId }, e),
              intl: eT,
              onSetup: nF,
            })),
          (eE[92] = eR.accountId),
          (eE[93] = eR.userId),
          (eE[94] = eU.id),
          (eE[95] = nF),
          (eE[96] = eF),
          (eE[97] = eT),
          (eE[98] = eV),
          (eE[99] = eJ),
          (eE[100] = e$),
          (eE[101] = eg))
        : (eg = eE[101])
      let nT = (0, p.useEffectEvent)(eg)
      ;(eE[102] !== n$ || eE[103] !== nT
        ? ((ef = () => {
            n$ && nT()
          }),
          (eE[102] = n$),
          (eE[103] = nT),
          (eE[104] = ef))
        : (ef = eE[104]),
        eE[105] !== eR.accountId || eE[106] !== eR.userId || eE[107] !== n$ || eE[108] !== eV
          ? ((eh = [n$, eV, eR.accountId, eR.userId]),
            (eE[105] = eR.accountId),
            (eE[106] = eR.userId),
            (eE[107] = n$),
            (eE[108] = eV),
            (eE[109] = eh))
          : (eh = eE[109]),
        (0, p.useEffect)(ef, eh),
        eE[110] !== e4 || eE[111] !== ez
          ? ((ex = "settings" === ez && null != e4 ? (0, y.NT)(e4) : null),
            (eE[110] = e4),
            (eE[111] = ez),
            (eE[112] = ex))
          : (ex = eE[112]))
      let nq = ex
      eE[113] !== nq || eE[114] !== nw
        ? ((ey = ("NONE" === nq || "API_KEY" === nq) && null != nw && !nw.some(en)),
          (eE[113] = nq),
          (eE[114] = nw),
          (eE[115] = ey))
        : (ey = eE[115])
      let nL = ey,
        nB = (0, u.Ul)(v.Sk),
        nK = null != nt && !nL && nB === nl,
        nQ = nt?.isExplicit ? nt.linkId : null
      if (
        (eE[116] !== nl || eE[117] !== na || eE[118] !== nQ || eE[119] !== e$ || eE[120] !== nK || eE[121] !== ni
          ? ((eI = () => {
              nK && (0, Y.i_)(e$, { accountId: nl, userId: ni, appId: na }, nQ)
            }),
            (ek = [e$, nK, nl, ni, na, nQ]),
            (eE[116] = nl),
            (eE[117] = na),
            (eE[118] = nQ),
            (eE[119] = e$),
            (eE[120] = nK),
            (eE[121] = ni),
            (eE[122] = eI),
            (eE[123] = ek))
          : ((eI = eE[122]), (ek = eE[123])),
        (0, p.useLayoutEffect)(eI, ek),
        nL)
      )
        return null
      let nH = e4?.name,
        nG = nE.isPending ? nE.variables?.id : void 0,
        nV = nf || (null == eD && e3) || nk,
        nJ = (ng || (null == eD && e2)) && !nk,
        nY = null == e4 && nw?.length !== 0 ? void 0 : nw,
        nW = nM?.id
      return (
        eE[124] !== nF
          ? ((ej = () => {
              nF()
            }),
            (eE[124] = nF),
            (eE[125] = ej))
          : (ej = eE[125]),
        eE[126] !== nE || eE[127] !== nr
          ? ((eA = (e) => {
              ;(nr(e.id), nE.mutate(e))
            }),
            (eE[126] = nE),
            (eE[127] = nr),
            (eE[128] = eA))
          : (eA = eE[128]),
        eE[129] !== eR || eE[130] !== eU
          ? ((eb = (e) => {
              eR.onConnectAccount(eU, { appId: eU.id, kind: "reauth", linkId: e.id })
            }),
            (eE[129] = eR),
            (eE[130] = eU),
            (eE[131] = eb))
          : (eb = eE[131]),
        eE[132] !== nk || eE[133] !== nx || eE[134] !== nI || eE[135] !== e6 || eE[136] !== eD
          ? ((ew = () => {
              nk ? nI() : Promise.all([nx(), null == eD ? e6() : void 0])
            }),
            (eE[132] = nk),
            (eE[133] = nx),
            (eE[134] = nI),
            (eE[135] = e6),
            (eE[136] = eD),
            (eE[137] = ew))
          : (ew = eE[137]),
        eE[138] !== nr
          ? ((ev = (e) => nr(e.id)),
            (eS = (e) => {
              ;(nr(e.id), nc(e.id))
            }),
            (eE[138] = nr),
            (eE[139] = ev),
            (eE[140] = eS))
          : ((ev = eE[139]), (eS = eE[140])),
        eE[141] !== eO ||
        eE[142] !== eU ||
        eE[143] !== nz ||
        eE[144] !== eP ||
        eE[145] !== nP ||
        eE[146] !== eG ||
        eE[147] !== nD ||
        eE[148] !== nO ||
        eE[149] !== nH ||
        eE[150] !== nG ||
        eE[151] !== nV ||
        eE[152] !== nJ ||
        eE[153] !== nY ||
        eE[154] !== nW ||
        eE[155] !== ej ||
        eE[156] !== eA ||
        eE[157] !== eb ||
        eE[158] !== ew ||
        eE[159] !== ev ||
        eE[160] !== eS ||
        eE[161] !== eH ||
        eE[162] !== ez
          ? ((eN = (0, l.jsx)(ei, {
              accountRowAction: eO,
              app: eU,
              variant: ez,
              canConnectAnotherAccount: eP,
              canRetryConnection: nP,
              canConnectAccounts: nz,
              defaultAccountName: nH,
              userName: eH,
              userId: eG,
              disconnectingLinkId: nG,
              hasError: nV,
              isConnectionPending: nD,
              isLoading: nJ,
              links: nY,
              pendingReauthLinkId: nO,
              selectedLinkId: nW,
              onConnectAnother: ej,
              onDisconnect: eA,
              onReconnect: eb,
              onRetry: ew,
              onSelect: ev,
              onRename: eS,
            })),
            (eE[141] = eO),
            (eE[142] = eU),
            (eE[143] = nz),
            (eE[144] = eP),
            (eE[145] = nP),
            (eE[146] = eG),
            (eE[147] = nD),
            (eE[148] = nO),
            (eE[149] = nH),
            (eE[150] = nG),
            (eE[151] = nV),
            (eE[152] = nJ),
            (eE[153] = nY),
            (eE[154] = nW),
            (eE[155] = ej),
            (eE[156] = eA),
            (eE[157] = eb),
            (eE[158] = ew),
            (eE[159] = ev),
            (eE[160] = eS),
            (eE[161] = eH),
            (eE[162] = ez),
            (eE[163] = eN))
          : (eN = eE[163]),
        eE[164] !== no ||
        eE[165] !== eU.name ||
        eE[166] !== e4 ||
        eE[167] !== eG ||
        eE[168] !== n_ ||
        eE[169] !== nS?.suggestedAccountName ||
        eE[170] !== nv ||
        eE[171] !== eZ ||
        eE[172] !== nR ||
        eE[173] !== nr ||
        eE[174] !== eH
          ? ((eM =
              null == n_ || null == e4
                ? null
                : (0, l.jsx)(
                    ea,
                    {
                      connectorName: eU.name,
                      defaultAccountName: e4.name,
                      userName: eH,
                      userId: eG,
                      isSaving: nR.isPending,
                      link: n_,
                      suggestedAccountName: null == no ? nS?.suggestedAccountName : void 0,
                      onClose: () => {
                        ;(eZ.setQueryData(nv, null), nr(n_.id), nc(null))
                      },
                      onSave: (e) => {
                        nR.mutate({ link: n_, name: e })
                      },
                    },
                    n_.id,
                  )),
            (eE[164] = no),
            (eE[165] = eU.name),
            (eE[166] = e4),
            (eE[167] = eG),
            (eE[168] = n_),
            (eE[169] = nS?.suggestedAccountName),
            (eE[170] = nv),
            (eE[171] = eZ),
            (eE[172] = nR),
            (eE[173] = nr),
            (eE[174] = eH),
            (eE[175] = eM))
          : (eM = eE[175]),
        eE[176] !== eR ||
        eE[177] !== eU ||
        eE[178] !== nz ||
        eE[179] !== e4?.name ||
        eE[180] !== eG ||
        eE[181] !== eF ||
        eE[182] !== eT ||
        eE[183] !== nd ||
        eE[184] !== e$ ||
        eE[185] !== eH
          ? ((e_ =
              nz && null != nd
                ? (0, l.jsx)(O.lG, {
                    open: !0,
                    contentProps: { "aria-describedby": void 0 },
                    onOpenChange: (e) => {
                      e ||
                        ((0, I.gJ)(
                          e$,
                          { accountId: eR.accountId, appId: eU.id, hostId: eF, userId: eR.userId },
                          nd.addAccountAttempt.id,
                        ),
                        nu(null))
                    },
                    children: (0, l.jsxs)(U.R4, {
                      as: "form",
                      onSubmit: (e) => {
                        ;(e.preventDefault(),
                          nz &&
                            (eR.onConnectAccount(eU, {
                              appId: eU.id,
                              kind: "reauth",
                              linkId: nd.link.id,
                              appConnectOptions: nd.appConnectOptions,
                              addAccountAttempt: nd.addAccountAttempt,
                            }),
                            nu(null)))
                      },
                      children: [
                        (0, l.jsx)(U.OO, {
                          children: (0, l.jsx)(U.c7, {
                            title: (0, l.jsx)(O.L3, { children: (0, l.jsx)(f.A, { ...X.reconnectFirst }) }),
                            subtitle: eT.formatMessage(X.reconnectFirstDescription, {
                              accountName: (0, J.w)(eT, nd.link, {
                                appName: eU.name.trim() || e4?.name?.trim(),
                                userName: eH,
                                userId: eG,
                              }),
                            }),
                          }),
                        }),
                        (0, l.jsx)(U.OO, {
                          children: (0, l.jsxs)(U.Es, {
                            children: [
                              (0, l.jsx)(E.$, {
                                color: "ghost",
                                onClick: () => {
                                  ;((0, I.gJ)(
                                    e$,
                                    { accountId: eR.accountId, appId: eU.id, hostId: eF, userId: eR.userId },
                                    nd.addAccountAttempt.id,
                                  ),
                                    nu(null))
                                },
                                children: (0, l.jsx)(f.A, { ...X.cancel }),
                              }),
                              (0, l.jsx)(E.$, {
                                color: "primary",
                                type: "submit",
                                children: (0, l.jsx)(f.A, { ...X.reconnect }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  })
                : null),
            (eE[176] = eR),
            (eE[177] = eU),
            (eE[178] = nz),
            (eE[179] = e4?.name),
            (eE[180] = eG),
            (eE[181] = eF),
            (eE[182] = eT),
            (eE[183] = nd),
            (eE[184] = e$),
            (eE[185] = eH),
            (eE[186] = e_))
          : (e_ = eE[186]),
        eE[187] !== eN || eE[188] !== eM || eE[189] !== e_
          ? ((eC = (0, l.jsxs)(l.Fragment, { children: [eN, eM, e_] })),
            (eE[187] = eN),
            (eE[188] = eM),
            (eE[189] = e_),
            (eE[190] = eC))
          : (eC = eE[190]),
        eC
      )
    }
    function en(e) {
      return null != (0, y.H9)(e)
    }
    async function et(e) {
      let { link: n, name: t } = e
      return (
        await G.CodexRequest.safePatch("/ps/v2/links/{link_id}", {
          surface: "settings",
          parameters: { path: { link_id: n.id } },
          requestBody: { name: t },
          additionalHeaders: (0, w.GR)(),
        }),
        { link: n, name: t }
      )
    }
    function el() {
      return null
    }
    function ei(e) {
      let n,
        t,
        o,
        c,
        d,
        u,
        m,
        g = (0, i.c)(33),
        {
          accountRowAction: x,
          app: I,
          variant: k,
          canConnectAnotherAccount: A,
          canRetryConnection: b,
          canConnectAccounts: w,
          defaultAccountName: v,
          userName: S,
          userId: N,
          disconnectingLinkId: M,
          hasError: _,
          isConnectionPending: O,
          isLoading: U,
          links: z,
          pendingReauthLinkId: $,
          selectedLinkId: T,
          onConnectAnother: q,
          onDisconnect: H,
          onReconnect: G,
          onRename: Y,
          onRetry: W,
          onSelect: Z,
        } = e,
        ee = void 0 === A || A,
        en = void 0 !== b && b,
        et = void 0 === w || w,
        el = void 0 !== O && O,
        ei = (0, h.A)(),
        ea = I.name.trim() || v?.trim(),
        es = (0, p.useId)(),
        er = (z?.length ?? 0) > 1
      g[0] !== _ || g[1] !== z || g[2] !== W
        ? ((n =
            _ && null == z
              ? (0, l.jsx)(K.ic, {
                  label: (0, l.jsx)(f.A, { ...X.loadingError }),
                  control: (0, l.jsx)(E.$, { color: "ghost", onClick: W, children: (0, l.jsx)(f.A, { ...X.retry }) }),
                })
              : null),
          (g[0] = _),
          (g[1] = z),
          (g[2] = W),
          (g[3] = n))
        : (n = g[3])
      let eo = n
      if (z?.length === 0) return null
      if (null == z && !I.isAccessible) {
        let e
        return (
          g[4] !== eo
            ? ((e = null == eo ? null : (0, l.jsx)(Q.t, { children: eo })), (g[4] = eo), (g[5] = e))
            : (e = g[5]),
          e
        )
      }
      g[6] !== ee || g[7] !== er
        ? ((t =
            ee || er
              ? (0, l.jsx)(f.A, { id: "plugins.detail.accounts.title", defaultMessage: "Connected accounts" })
              : (0, l.jsx)(f.A, { id: "plugins.detail.accounts.singleTitle", defaultMessage: "Connected account" })),
          (g[6] = ee),
          (g[7] = er),
          (g[8] = t))
        : (t = g[8])
      let ec = t,
        ed = Q.t
      g[9] !== U || g[10] !== z
        ? ((o = U && null == z ? (0, l.jsx)(B.u, { children: (0, l.jsx)(f.A, { ...X.loading }) }) : null),
          (g[9] = U),
          (g[10] = z),
          (g[11] = o))
        : (o = g[11])
      let eu = z?.map((e) => {
        let n = (0, J.w)(ei, e, { appName: ea, userName: S, userId: N }),
          t = (0, V.Dr)(e, I.name, v),
          i = null != (0, y.H9)(e),
          s = "REAUTH_REQUIRED" === e.auth_status,
          o = $ === e.id,
          c = M === e.id,
          d = `${es}-${e.id}`,
          u = s ? `${d}-warning` : void 0,
          m = null == t || t === n ? void 0 : `${d}-nickname`,
          p = (0, l.jsxs)(l.Fragment, {
            children: [
              (0, l.jsx)("span", { className: "truncate text-default", children: n }),
              null == m
                ? null
                : (0, l.jsx)("span", { id: m, className: "truncate text-sm text-secondary", children: t }),
              s
                ? (0, l.jsx)("span", {
                    className: "sr-only",
                    id: u,
                    children: (0, l.jsx)(f.A, { ...X.reconnectRequired }),
                  })
                : null,
            ],
          }),
          g = (0, l.jsx)(C.e, { alt: "", name: n, size: "md", src: e.owner_profile?.picture ?? null }),
          h = (0, l.jsxs)(l.Fragment, {
            children: [
              et && (s || o) && i
                ? (0, l.jsx)(E.$, {
                    id: `${d}-reconnect`,
                    "aria-labelledby": null == m ? void 0 : `${d}-reconnect ${m}`,
                    "aria-label": ei.formatMessage(X.reconnectAccount, { accountName: n }),
                    color: "settings" === k ? "outline" : "ghost",
                    size: "settings" === k ? "toolbar" : "default",
                    disabled: null != M || (el && !o),
                    onClick: () => G(e),
                    children: (0, l.jsx)(f.A, { ...X.reconnect }),
                  })
                : null,
              (0, l.jsxs)(P.Ab, {
                align: "end",
                contentWidth: "xs",
                triggerButton: (0, l.jsx)(E.$, {
                  id: `${d}-actions`,
                  "aria-labelledby": null == m ? void 0 : `${d}-actions ${m}`,
                  "aria-busy": c,
                  "aria-label": ei.formatMessage(X.accountActions, { accountName: n }),
                  color: "ghost",
                  disabled: null != M || o || el,
                  loading: c,
                  size: "icon",
                  children: (0, l.jsx)(F.l0Y, {}),
                }),
                children: [
                  ee
                    ? (0, l.jsx)(P.ms.Item, {
                        leftIconAsset: a.h,
                        onSelect: () => Y(e),
                        children: (0, l.jsx)(f.A, { ...X.rename }),
                      })
                    : null,
                  et && i
                    ? (0, l.jsxs)(P.ms.Item, {
                        onSelect: () => G(e),
                        children: [
                          (0, l.jsx)(P.ms.ItemIcon, { size: "xs", children: (0, l.jsx)(F._7Q, {}) }),
                          (0, l.jsx)(f.A, { ...X.reconnect }),
                        ],
                      })
                    : null,
                  (0, l.jsx)(P.ms.Item, {
                    leftIconAsset: r.Q,
                    tone: "danger",
                    onSelect: () => H(e),
                    children: (0, l.jsx)(f.A, { ...X.disconnect }),
                  }),
                ],
              }),
            ],
          }),
          j = null != M || o || el
        return "rename" === x && ee && !j
          ? (0, l.jsx)(
              K.kG,
              {
                actions: h,
                ariaLabel: ei.formatMessage(
                  {
                    id: "plugins.detail.accounts.renameAccountRow",
                    defaultMessage: "Rename {accountName}{hasNickname, select, true { ({nickname})} other {}}",
                  },
                  { accountName: n, hasNickname: null != m, nickname: t ?? "" },
                ),
                edgeRounding: "surface",
                icon: g,
                label: (0, l.jsx)("span", { className: "flex min-w-0 flex-col", children: p }),
                onClick: () => Y(e),
              },
              e.id,
            )
          : (0, l.jsx)(
              K.ic,
              {
                controlSizing: "content",
                icon: g,
                label: er
                  ? (0, l.jsx)("button", {
                      id: `${d}-select`,
                      "aria-describedby": u,
                      "aria-labelledby": null == m ? void 0 : `${d}-select ${m}`,
                      "aria-label": ei.formatMessage(X.selectAccount, { accountName: n }),
                      "aria-pressed": T === e.id,
                      className: "flex max-w-full min-w-0 cursor-interaction flex-col text-start",
                      disabled: j,
                      onClick: () => Z(e),
                      type: "button",
                      children: p,
                    })
                  : (0, l.jsx)("div", {
                      id: `${d}-identity`,
                      "aria-describedby": u,
                      "aria-labelledby": null == m ? void 0 : `${d}-identity ${m}`,
                      "aria-label": n,
                      className: "flex min-w-0 flex-col",
                      role: "group",
                      children: p,
                    }),
                control: h,
              },
              e.id,
            )
      })
      ;(g[12] !== et || g[13] !== ee || g[14] !== en || g[15] !== M || g[16] !== el || g[17] !== z || g[18] !== q
        ? ((c =
            null != z && et && ee
              ? (0, l.jsx)(K.kG, {
                  disabled: null != M || (el && !en),
                  edgeRounding: "surface",
                  icon: (0, l.jsx)("span", {
                    className:
                      "flex size-9 items-center justify-center rounded-full bg-surface-secondary text-secondary",
                    children: (0, l.jsx)(D.I, { "aria-hidden": !1, asset: s.f }),
                  }),
                  label: (0, l.jsx)(f.A, {
                    id: "plugins.detail.accounts.connectAnother",
                    defaultMessage: "Connect another account",
                  }),
                  onClick: q,
                })
              : null),
          (g[12] = et),
          (g[13] = ee),
          (g[14] = en),
          (g[15] = M),
          (g[16] = el),
          (g[17] = z),
          (g[18] = q),
          (g[19] = c))
        : (c = g[19]),
        g[20] !== ed || g[21] !== eo || g[22] !== o || g[23] !== eu || g[24] !== c
          ? ((d = (0, l.jsxs)(ed, { children: [o, eo, eu, c] })),
            (g[20] = ed),
            (g[21] = eo),
            (g[22] = o),
            (g[23] = eu),
            (g[24] = c),
            (g[25] = d))
          : (d = g[25]))
      let em = d
      g[26] !== I.id ? ((u = (0, j.$)(I.id)), (g[26] = I.id), (g[27] = u)) : (u = g[27])
      let ep = `plugin-connected-accounts-${u}`
      return (
        g[28] !== em || g[29] !== ep || g[30] !== ec || g[31] !== k
          ? ((m =
              "settings" === k
                ? (0, l.jsxs)(L.X, { id: ep, children: [(0, l.jsx)(L.X.Header, { title: ec }), em] })
                : (0, l.jsx)(R.J, { id: ep, title: ec, children: em })),
            (g[28] = em),
            (g[29] = ep),
            (g[30] = ec),
            (g[31] = k),
            (g[32] = m))
          : (m = g[32]),
        m
      )
    }
    function ea(e) {
      let n,
        t,
        a,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        g,
        x,
        y,
        I,
        k,
        j,
        A,
        b,
        w,
        v,
        S,
        N,
        M,
        _,
        C,
        R = (0, i.c)(70),
        {
          connectorName: P,
          defaultAccountName: D,
          userName: F,
          userId: $,
          isSaving: T,
          link: q,
          suggestedAccountName: B,
          onClose: K,
          onSave: Q,
        } = e,
        H = (0, h.A)()
      R[0] !== P || R[1] !== D || R[2] !== H || R[3] !== q || R[4] !== $ || R[5] !== F
        ? ((n = (0, J.w)(H, q, { appName: P.trim() || D?.trim(), userName: F, userId: $ })),
          (R[0] = P),
          (R[1] = D),
          (R[2] = H),
          (R[3] = q),
          (R[4] = $),
          (R[5] = F),
          (R[6] = n))
        : (n = R[6])
      let G = n,
        Y = (0, p.useId)()
      R[7] !== P || R[8] !== D || R[9] !== H || R[10] !== q || R[11] !== B
        ? ((t = (0, V.Dr)(q, P, D) ?? ""),
          (a = p.useState),
          (s = t.trim().length > 0 || null == B ? t : H.formatMessage(X[B])),
          (R[7] = P),
          (R[8] = D),
          (R[9] = H),
          (R[10] = q),
          (R[11] = B),
          (R[12] = t),
          (R[13] = a),
          (R[14] = s))
        : ((t = R[12]), (a = R[13]), (s = R[14]))
      let [W, Z] = a(s),
        [ee, en] = (0, p.useState)(null)
      R[15] !== W ? ((r = W.trim()), (R[15] = W), (R[16] = r)) : (r = R[16])
      let et = r
      R[17] !== t || R[18] !== T || R[19] !== q || R[20] !== et
        ? ((o = !T && et !== t && et !== q.name.trim()),
          (R[17] = t),
          (R[18] = T),
          (R[19] = q),
          (R[20] = et),
          (R[21] = o))
        : (o = R[21])
      let el = o
      ;(R[22] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = { "aria-describedby": void 0 }), (R[22] = c))
        : (c = R[22]),
        R[23] !== T || R[24] !== K
          ? ((d = (e) => {
              e || T || K()
            }),
            (R[23] = T),
            (R[24] = K),
            (R[25] = d))
          : (d = R[25]),
        R[26] !== el || R[27] !== Q || R[28] !== et
          ? ((u = (e) => {
              if ((e.preventDefault(), el)) {
                if (!et) return void en("required")
                if (Array.from(et).length > 64) return void en("too-long")
                ;(en(null), Q(et))
              }
            }),
            (R[26] = el),
            (R[27] = Q),
            (R[28] = et),
            (R[29] = u))
          : (u = R[29]),
        R[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, l.jsx)(O.L3, { children: (0, l.jsx)(f.A, { ...X.rename }) })), (R[30] = m))
          : (m = R[30]),
        R[31] !== G
          ? ((g = (0, l.jsx)(U.OO, { children: (0, l.jsx)(U.c7, { title: m, subtitle: G, subtitleSize: "base" }) })),
            (R[31] = G),
            (R[32] = g))
          : (g = R[32]),
        R[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, l.jsx)(f.A, { ...X.nickname })), (R[33] = x))
          : (x = R[33]),
        R[34] !== Y
          ? ((y = (0, l.jsx)(L.X.Header, {
              size: "base",
              spacing: "compact",
              title: (0, l.jsx)("label", { className: "select-none", htmlFor: Y, children: x }),
            })),
            (R[34] = Y),
            (R[35] = y))
          : (y = R[35]))
      let ei = null != ee
      ;(R[36] !== H ? ((I = H.formatMessage(X.nicknamePlaceholder)), (R[36] = H), (R[37] = I)) : (I = R[37]),
        R[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (e) => {
              ;(Z(e.target.value), en(null))
            }),
            (R[38] = k))
          : (k = R[38]),
        R[39] !== Y || R[40] !== T || R[41] !== W || R[42] !== ei || R[43] !== I
          ? ((j = (0, l.jsx)(z.pd, {
              id: Y,
              "aria-invalid": ei,
              autoFocus: !0,
              disabled: T,
              name: "plugin-account-nickname",
              placeholder: I,
              value: W,
              onChange: k,
            })),
            (R[39] = Y),
            (R[40] = T),
            (R[41] = W),
            (R[42] = ei),
            (R[43] = I),
            (R[44] = j))
          : (j = R[44]),
        R[45] !== ee
          ? ((A =
              null != ee
                ? (0, l.jsx)("span", {
                    className: "mt-2 text-sm text-danger",
                    role: "alert",
                    children:
                      "required" === ee
                        ? (0, l.jsx)(f.A, { ...X.nicknameRequired })
                        : (0, l.jsx)(f.A, { ...X.nicknameTooLong }),
                  })
                : null),
            (R[45] = ee),
            (R[46] = A))
          : (A = R[46]),
        R[47] !== y || R[48] !== j || R[49] !== A
          ? ((b = (0, l.jsxs)(U.OO, { children: [y, j, A] })), (R[47] = y), (R[48] = j), (R[49] = A), (R[50] = b))
          : (b = R[50]),
        R[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, l.jsx)(f.A, { ...X.cancel })), (R[51] = w))
          : (w = R[51]),
        R[52] !== T || R[53] !== K
          ? ((v = (0, l.jsx)(E.$, { color: "ghost", disabled: T, onClick: K, children: w })),
            (R[52] = T),
            (R[53] = K),
            (R[54] = v))
          : (v = R[54]))
      let ea = !el
      return (
        R[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, l.jsx)(f.A, { ...X.save })), (R[55] = S))
          : (S = R[55]),
        R[56] !== T || R[57] !== ea
          ? ((N = (0, l.jsx)(E.$, { color: "primary", disabled: ea, loading: T, type: "submit", children: S })),
            (R[56] = T),
            (R[57] = ea),
            (R[58] = N))
          : (N = R[58]),
        R[59] !== v || R[60] !== N
          ? ((M = (0, l.jsxs)(U.OO, {
              children: [null, (0, l.jsx)(l.Fragment, { children: (0, l.jsxs)(U.Es, { children: [v, N] }) })],
            })),
            (R[59] = v),
            (R[60] = N),
            (R[61] = M))
          : (M = R[61]),
        R[62] !== g || R[63] !== b || R[64] !== M || R[65] !== u
          ? ((_ = (0, l.jsxs)(U.R4, { as: "form", onSubmit: u, children: [g, b, M] })),
            (R[62] = g),
            (R[63] = b),
            (R[64] = M),
            (R[65] = u),
            (R[66] = _))
          : (_ = R[66]),
        R[67] !== _ || R[68] !== d
          ? ((C = (0, l.jsx)(O.lG, { open: !0, contentProps: c, onOpenChange: d, children: _ })),
            (R[67] = _),
            (R[68] = d),
            (R[69] = C))
          : (C = R[69]),
        C
      )
    }
    t.d(
      n,
      {},
      {
        VU: function (e) {
          let n,
            t,
            a,
            s,
            r,
            c,
            d = (0, i.c)(26),
            {
              accountContext: u,
              accountRowAction: p,
              app: g,
              connector: h,
              hostId: x,
              isMultiLinkEligible: I,
              variant: k,
            } = e,
            { authMethod: A, isLoading: b } = (0, S.As)()
          d[0] !== A ? ((n = (0, m.TE)(A)), (d[0] = A), (d[1] = n)) : (n = d[1])
          let w = n
          d[2] !== g.id ? ((t = (0, y.rJ)(g.id)), (d[2] = g.id), (d[3] = t)) : (t = d[3])
          let v = w && !!u.accountId && !!u.userId && null == h && null == I
          d[4] !== t || d[5] !== v
            ? ((a = { ...t, enabled: v, retry: !1, staleTime: H.D.FIVE_MINUTES }), (d[4] = t), (d[5] = v), (d[6] = a))
            : (a = d[6])
          let { data: M, isError: _, refetch: C } = (0, o.I)(a)
          d[7] === Symbol.for("react.memo_cache_sentinel") ? ((s = { enabled: !1 }), (d[7] = s)) : (s = d[7])
          let { isError: R, refetch: O } = (0, N.rT)(s),
            U = (!u.accountId || !u.userId) && R,
            P = h ?? M,
            D = (null == h && _) || U
          if (!b && !w) return null
          if (null == I && (null == P || D)) {
            let e
            return (
              d[8] !== U || d[9] !== D || d[10] !== C || d[11] !== O
                ? ((e = (0, l.jsx)(Q.t, {
                    children: D
                      ? (0, l.jsx)(K.ic, {
                          label: (0, l.jsx)(f.A, { ...X.loadingError }),
                          control: (0, l.jsx)(E.$, {
                            color: "ghost",
                            onClick: () => void (U ? O() : C()),
                            children: (0, l.jsx)(f.A, { ...X.retry }),
                          }),
                        })
                      : (0, l.jsx)(B.u, { children: (0, l.jsx)(f.A, { ...X.loading }) }),
                  })),
                  (d[8] = U),
                  (d[9] = D),
                  (d[10] = C),
                  (d[11] = O),
                  (d[12] = e))
                : (e = d[12]),
              e
            )
          }
          d[13] !== g.id || d[14] !== P || d[15] !== I
            ? ((r = I ?? (0, j.aW)(g.id, P)), (d[13] = g.id), (d[14] = P), (d[15] = I), (d[16] = r))
            : (r = d[16])
          let F = r
          if (!F && "settings" !== k) return null
          let z = `${x}:${u.userId}:${u.accountId}:${g.id}`
          return (
            d[17] !== u ||
            d[18] !== p ||
            d[19] !== g ||
            d[20] !== F ||
            d[21] !== x ||
            d[22] !== h ||
            d[23] !== z ||
            d[24] !== k
              ? ((c = (0, l.jsx)(
                  ee,
                  {
                    accountContext: u,
                    accountRowAction: p,
                    app: g,
                    canConnectAnotherAccount: F,
                    connector: h,
                    hostId: x,
                    variant: k,
                  },
                  z,
                )),
                (d[17] = u),
                (d[18] = p),
                (d[19] = g),
                (d[20] = F),
                (d[21] = x),
                (d[22] = h),
                (d[23] = z),
                (d[24] = k),
                (d[25] = c))
              : (c = d[25]),
            c
          )
        },
      },
    )
  },
  WU1E(e, n, t) {
    var l = t("ASxG"),
      i = t("oo2L"),
      a = t("o6hs"),
      s = t("hOO0"),
      r = t("SGsN"),
      o = t("nlNF")
    let c = l
      .Ikc({
        connectorSetup: l.Ikc({
          accountId: l.YjP().min(1),
          userId: l.YjP().min(1),
          connectorId: l.YjP().min(1),
          options: a.Vn.optional(),
          addAccountAttemptId: l.uRe().optional(),
          installationKey: l.YjP().min(1).optional(),
        }),
      })
      .loose()
    function d({ scope: e, navigate: n, setup: t }) {
      let l = e.get(o.x2),
        i = c.safeParse(l?.state)
      null != l &&
        i.success &&
        i.data.connectorSetup.installationKey === t.installationKey &&
        n(l, {
          replace: !0,
          state: {
            ...l.state,
            connectorSetup: {
              accountId: t.accountId,
              userId: t.userId,
              connectorId: t.connectorId,
              options: t.options,
            },
          },
        })
    }
    t.d(
      n,
      {},
      {
        q: async function ({
          scope: e,
          accountId: n,
          userId: t,
          connectorId: l,
          location: a,
          navigate: o,
          handledKey: u,
          canResumeAttempt: m,
          intl: p,
          onInstall: g,
          onSetup: f,
          continueSetupAfterInstall: h,
        }) {
          if (u.current === a.key) return
          let x = c.safeParse(a.state)
          if (
            !x.success ||
            (null != x.data.connectorSetup.addAccountAttemptId && !m?.(x.data.connectorSetup.addAccountAttemptId)) ||
            null == f ||
            null == x.data.connectorSetup.addAccountAttemptId ||
            null != x.data.connectorSetup.installationKey ||
            x.data.connectorSetup.accountId !== n ||
            x.data.connectorSetup.userId !== t ||
            (0, s.$)(x.data.connectorSetup.connectorId) !== (0, s.$)(l)
          )
            return
          let y = h ? { ...x.data.connectorSetup, installationKey: a.key } : void 0
          try {
            if (
              null != g &&
              !g(
                h
                  ? () => {
                      null != y && d({ scope: e, navigate: o, setup: y })
                    }
                  : void 0,
                y,
                x.data.connectorSetup.options,
              )
            )
              return
            ;((u.current = a.key),
              o(a, { replace: !0, state: { ...a.state, connectorSetup: y } }),
              await f?.(x.data.connectorSetup.options, x.data.connectorSetup.addAccountAttemptId))
          } catch {
            e.get(r.Id).danger((0, i.S4)(p), {
              errorAnalytics: { toastId: "pluginConnectorSetup.startPluginConnectorSetup" },
            })
          }
        },
        t: d,
      },
    )
  },
  QHGm(e, n, t) {
    var l = t("alUj"),
      i = t("niyd"),
      a = t("aEel"),
      s = t("jHtb"),
      r = t("FWqt")
    t.d(
      n,
      {},
      {
        I: function (e) {
          let n,
            t,
            o,
            c,
            d,
            u,
            m,
            p = (0, i.c)(18),
            { hostId: g, scheduleLabel: f, template: h, onSetUpTemplate: x } = e
          return (
            p[0] !== g || p[1] !== h.prompt
              ? ((n = (0, l.jsx)(s.J, {
                  cwd: null,
                  hostId: g,
                  pluginMentionPresentation: "text",
                  text: h.prompt,
                  variant: "compact",
                })),
                (p[0] = g),
                (p[1] = h.prompt),
                (p[2] = n))
              : (n = p[2]),
            p[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)("span", {
                  className: "flex size-8 shrink-0 items-center justify-center",
                  children: (0, l.jsx)(r.A, { className: "icon-md text-secondary" }),
                })),
                (p[3] = t))
              : (t = p[3]),
            p[4] !== h.name
              ? ((o = (0, l.jsx)("span", { className: "min-w-0 truncate", children: h.name })),
                (p[4] = h.name),
                (p[5] = o))
              : (o = p[5]),
            p[6] !== f
              ? ((c = (0, l.jsx)("span", { className: "shrink-0 text-secondary", children: f })),
                (p[6] = f),
                (p[7] = c))
              : (c = p[7]),
            p[8] !== o || p[9] !== c
              ? ((d = (0, l.jsxs)("span", { className: "flex min-w-0 items-baseline gap-2", children: [o, c] })),
                (p[8] = o),
                (p[9] = c),
                (p[10] = d))
              : (d = p[10]),
            p[11] !== x || p[12] !== h
              ? ((u = () => {
                  x(h)
                }),
                (p[11] = x),
                (p[12] = h),
                (p[13] = u))
              : (u = p[13]),
            p[14] !== n || p[15] !== d || p[16] !== u
              ? ((m = (0, l.jsx)(a.D, {
                  className: "group",
                  description: n,
                  descriptionClassName: "line-clamp-1",
                  icon: t,
                  iconContainer: !1,
                  presentation: "row",
                  title: d,
                  onClick: u,
                })),
                (p[14] = n),
                (p[15] = d),
                (p[16] = u),
                (p[17] = m))
              : (m = p[17]),
            m
          )
        },
      },
    )
  },
  X86b(e, n, t) {
    var l = t("alUj"),
      i = t("niyd"),
      a = t("AApV"),
      s = t("Uokk"),
      r = t("mIfQ")
    function o(e) {
      return e
    }
    function c(e) {
      return e.label
    }
    function d(e) {
      return (0, l.jsx)(
        "span",
        {
          className:
            "-ms-2 flex size-4 items-center justify-center overflow-hidden rounded-sm border border-default bg-surface first:ms-0",
          children: e.icon,
        },
        e.key,
      )
    }
    t.d(
      n,
      {},
      {
        R: function (e) {
          let n,
            t,
            u,
            m = (0, i.c)(8),
            { children: p, previewItems: g } = e
          m[0] !== p ? ((n = a.Children.toArray(p)), (m[0] = p), (m[1] = n)) : (n = m[1])
          let f = n
          return (
            m[2] !== g || m[3] !== f
              ? ((t = (e) => {
                  let { hiddenItems: n, isExpanded: t, onToggle: i } = e,
                    a = g?.slice(f.length - n.length)
                  return (0, l.jsxs)(r.s, {
                    className: "gap-3",
                    isExpanded: t,
                    onClick: i,
                    children: [
                      null != a
                        ? (0, l.jsx)("span", {
                            "aria-hidden": !0,
                            className: "flex h-10 w-8 shrink-0 items-center",
                            children: a.slice(0, 3).map(d),
                          })
                        : null,
                      (0, l.jsx)(s.A, {
                        id: "plugins.detail.includes.showMore",
                        defaultMessage:
                          "{hasNames, select, true {See {itemNames}{remainingCount, plural, =0 {} other {, and # more}}} other {Show {count, number} more}}",
                        values: {
                          count: n.length,
                          hasNames: null != a,
                          itemNames: a?.slice(0, 2).map(c).join(", "),
                          remainingCount: Math.max(n.length - 2, 0),
                        },
                      }),
                    ],
                  })
                }),
                (m[2] = g),
                (m[3] = f),
                (m[4] = t))
              : (t = m[4]),
            m[5] !== f || m[6] !== t
              ? ((u = (0, l.jsx)(r.Q, { items: f, visibleItemLimit: 5, renderExpandRow: t, children: o })),
                (m[5] = f),
                (m[6] = t),
                (m[7] = u))
              : (u = m[7]),
            u
          )
        },
      },
    )
  },
  ijQK(e, n, t) {
    var l = t("alUj"),
      i = t("niyd"),
      a = t("AdEf"),
      s = t("fo2r"),
      r = t("VsZQ"),
      o = t("Uokk"),
      c = t("FvYa"),
      d = t("ygO2"),
      u = t("OXR4"),
      m = t("Ot7V"),
      p = t("HOLv"),
      g = t("SGsN"),
      f = t("GaA7"),
      h = t("OWtl"),
      x = t("AWNZ"),
      y = t("ZEx5"),
      I = t("YCVA"),
      k = t("SJFU")
    t.d(
      n,
      {},
      {
        s: function (e) {
          let n,
            t,
            j,
            A,
            b = (0, i.c)(12),
            { plugin: w, browserExtensions: v } = e
          b[0] !== v ? ((n = void 0 === v ? [] : v), (b[0] = v), (b[1] = n)) : (n = b[1])
          let S = n,
            N = (0, s.gh)(h.u),
            M = (0, r.A)()
          if (!w.summary.installed || 0 === S.length) return null
          if (
            (b[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(o.A, { id: "plugins.detail.setup", defaultMessage: "Setup" })), (b[2] = t))
              : (t = b[2]),
            b[3] !== S || b[4] !== M || b[5] !== N)
          ) {
            let e
            ;(b[7] !== M || b[8] !== N
              ? ((e = (e) =>
                  (0, l.jsx)(
                    x.ic,
                    {
                      icon: (0, l.jsx)(c.R, {
                        alt: M.formatMessage((0, k.b)(e.browserFamily)),
                        className: "size-10",
                        fallback: (0, l.jsx)(p.I, { className: "text-secondary", "aria-hidden": !1, asset: a.B }),
                        logoUrl: e.iconUrl,
                      }),
                      label: (0, l.jsx)(o.A, { ...(0, k.b)(e.browserFamily) }),
                      description: (0, l.jsx)(o.A, { ...(0, k.i)(e.browserFamily) }),
                      control: (0, l.jsx)(d.z, {
                        href: e.storeUrl ?? void 0,
                        color: "primary",
                        size: "medium",
                        className: "min-w-24 shrink-0 justify-center",
                        disabled: null == e.storeUrl,
                        onClick: (n) => {
                          if (null == e.storeUrl || !(0, I.rI)(n)) return
                          let t = f.appServices?.chromiumBrowser?.openUrl({
                            browserFamily: e.browserFamily,
                            url: e.storeUrl,
                          })
                          if (null != t) {
                            ;(n.preventDefault(),
                              t.catch(() => {
                                N.get(g.Id).danger(
                                  (0, l.jsx)(o.A, {
                                    id: "settings.computerUse.browser.openExtensionStoreError",
                                    defaultMessage: "Unable to open browser extension page",
                                  }),
                                  { errorAnalytics: { toastId: "plugins.detail.setup.openBrowserExtensionError" } },
                                )
                              }))
                            return
                          }
                          ;(0, m.PQ)({
                            event: n,
                            href: e.storeUrl,
                            initiator: "open_in_browser_bridge",
                            openTarget: "external-browser",
                          })
                        },
                        children: (0, l.jsx)(o.A, {
                          id: "plugins.detail.setup.openBrowserExtension",
                          defaultMessage: "Open",
                        }),
                      }),
                    },
                    e.browserFamily,
                  )),
                (b[7] = M),
                (b[8] = N),
                (b[9] = e))
              : (e = b[9]),
              (j = S.map(e)),
              (b[3] = S),
              (b[4] = M),
              (b[5] = N),
              (b[6] = j))
          } else j = b[6]
          return (
            b[10] !== j
              ? ((A = (0, l.jsx)(u.J, {
                  id: "plugin-setup",
                  title: t,
                  children: (0, l.jsx)(y.t, { className: "overflow-hidden", children: j }),
                })),
                (b[10] = j),
                (b[11] = A))
              : (A = b[11]),
            A
          )
        },
      },
    )
  },
  cRci(e, n, t) {
    var l = t("alUj"),
      i = t("niyd"),
      a = t("JyQW"),
      s = t("on57"),
      r = t("HJEB"),
      o = t("SqAt"),
      c = t("AApV"),
      d = t("Uokk"),
      u = t("h6fL"),
      m = t("OAko"),
      p = t("ygO2"),
      g = t("aEel"),
      f = t("OXR4"),
      h = t("jaeI"),
      x = t("Reum"),
      y = t("AWNZ"),
      I = t("MQKw"),
      k = t("axh8"),
      j = t("rJVD"),
      A = t("n4fT"),
      b = t("hobO"),
      w = t("SaEY"),
      v = t("UwQs"),
      S = t("YjEp"),
      N = t("X86b")
    function M(e) {
      return { kind: "unavailable", pluginSkill: e }
    }
    function _(e) {
      return { kind: "installed", ...e }
    }
    function C(e) {
      let n = "installed" === e.kind ? e.installedSkill : e.pluginSkill
      return {
        icon: P({ className: "icon-xs text-secondary", iconSkill: E(e) }),
        key: `${e.kind}-${n.path ?? n.name}`,
        label: D(n),
      }
    }
    function E(e) {
      return (e.kind, e.pluginSkill)
    }
    function R(e) {
      let n,
        t,
        s,
        r,
        c,
        p,
        f,
        x,
        k = (0, i.c)(41),
        { hostId: j, plugin: S, skill: N, presentation: M, canPreview: _ } = e,
        { accountId: C, userId: E } = (0, u.As)()
      k[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = { preview: !1 }), (k[0] = n)) : (n = k[0])
      let { data: R } = (0, m.YL)(void 0, n)
      k[1] !== R || k[2] !== C || k[3] !== E
        ? ((t = null != E && (0, h.o_)(R, C)), (k[1] = R), (k[2] = C), (k[3] = E), (k[4] = t))
        : (t = k[4])
      let F = t
      k[5] !== N ? ((s = D(N)), (k[5] = N), (k[6] = s)) : (s = k[6])
      let z = s
      k[7] !== N ? ((r = (0, I.a)(N)), (k[7] = N), (k[8] = r)) : (r = k[8])
      let $ = r
      k[9] !== N
        ? ((c = P({ className: "icon-md text-secondary", size: 24, iconSkill: N })), (k[9] = N), (k[10] = c))
        : (c = k[10])
      let T = c
      k[11] !== T
        ? ((p = (0, l.jsx)("span", { className: "flex size-8 shrink-0 items-center justify-center", children: T })),
          (k[11] = T),
          (k[12] = p))
        : (p = k[12])
      let q = p
      if ((0, w.Ei)(S.summary)) {
        let e, n, t
        ;(k[13] !== F
          ? ((e = F
              ? (0, l.jsx)(d.A, {
                  id: "plugins.detail.skills.disabledByAdmin",
                  defaultMessage:
                    "This skill can\u2019t be viewed because the plugin is disabled by your workspace admin",
                })
              : (0, l.jsx)(d.A, {
                  id: "plugins.detail.skills.pluginUnavailable",
                  defaultMessage: "This skill can\u2019t be viewed because the plugin is unavailable",
                })),
            (k[13] = F),
            (k[14] = e))
          : (e = k[14]),
          k[15] !== S.summary.disabledReason || k[16] !== e
            ? ((n = (0, l.jsx)(v.z, { disabledReason: S.summary.disabledReason, children: e })),
              (k[15] = S.summary.disabledReason),
              (k[16] = e),
              (k[17] = n))
            : (n = k[17]))
        let i = n
        return (
          k[18] !== q || k[19] !== $ || k[20] !== i || k[21] !== M || k[22] !== z
            ? ((t =
                "settings" === M
                  ? (0, l.jsx)(a.m, {
                      content: i,
                      children: (0, l.jsx)(y.kG, {
                        disabled: !0,
                        edgeRounding: "surface",
                        label: z,
                        description: $,
                        onClick: U,
                      }),
                    })
                  : (0, l.jsx)(g.D, {
                      contentClassName: "opacity-60",
                      disabled: !0,
                      icon: q,
                      iconContainer: !1,
                      title: z,
                      description: $,
                      descriptionClassName: "line-clamp-1",
                      presentation: "row",
                      tooltip: i,
                    })),
              (k[18] = q),
              (k[19] = $),
              (k[20] = i),
              (k[21] = M),
              (k[22] = z),
              (k[23] = t))
            : (t = k[23]),
          t
        )
      }
      k[24] !== j || k[25] !== S || k[26] !== M || k[27] !== N.name || k[28] !== N.path || k[29] !== z
        ? ((f = (e) => {
            var n, t
            let { isOpen: i } = e
            return (0, l.jsxs)(l.Fragment, {
              children: [
                "settings" !== M
                  ? (0, l.jsx)("h2", {
                      className: "flex min-h-7 items-center gap-1.5 text-lg leading-6 font-medium select-none",
                      children: (0, l.jsx)(d.A, { id: "plugins.skillDetails.skill.heading", defaultMessage: "Skill" }),
                    })
                  : null,
                (0, l.jsx)(b.FG, {
                  hostId: j,
                  isOpen: i,
                  remotePluginSkill:
                    ((n = S),
                    (t = N.name),
                    "remote" !== n.summary.source.type
                      ? null
                      : {
                          remoteMarketplaceName: n.marketplaceName,
                          remotePluginId: (0, o.SB)(n.summary),
                          skillName: t,
                        }),
                  remotePluginVersion: S.summary.version,
                  skillPath: N.path,
                  titleText: z,
                  presentation: "settings" === M ? "contents" : "preview",
                }),
              ],
            })
          }),
          (k[24] = j),
          (k[25] = S),
          (k[26] = M),
          (k[27] = N.name),
          (k[28] = N.path),
          (k[29] = z),
          (k[30] = f))
        : (f = k[30])
      let L = "settings" === M ? N.description : $,
        B = "settings" === M ? void 0 : O
      return (
        k[31] !== _ ||
        k[32] !== q ||
        k[33] !== $ ||
        k[34] !== M ||
        k[35] !== N.name ||
        k[36] !== f ||
        k[37] !== L ||
        k[38] !== B ||
        k[39] !== z
          ? ((x = (0, l.jsx)(A.C, {
              canPreview: _,
              cardDescription: $,
              cardIcon: q,
              cardIconContainer: !1,
              cardTitle: z,
              modalBody: f,
              modalDescription: L,
              modalFooter: B,
              modalIconShape: "rounded",
              modalTitle: z,
              modalTitleText: z,
              modalName: N.name,
              presentation: M,
            })),
            (k[31] = _),
            (k[32] = q),
            (k[33] = $),
            (k[34] = M),
            (k[35] = N.name),
            (k[36] = f),
            (k[37] = L),
            (k[38] = B),
            (k[39] = z),
            (k[40] = x))
          : (x = k[40]),
        x
      )
    }
    function O(e) {
      let { closePreview: n } = e
      return (0, l.jsx)("div", {
        className: "flex w-full justify-end",
        children: (0, l.jsx)(p.$, {
          color: "primary",
          size: "toolbar",
          onClick: n,
          children: (0, l.jsx)(d.A, { id: "common.close", defaultMessage: "Close" }),
        }),
      })
    }
    function U() {}
    function P({ className: e, iconSkill: n, size: t }) {
      let l = (0, k.h)(null, {
        iconSmall: n.interface?.iconSmall ?? n.interface?.iconSmallUrl,
        basePath: n.path,
        fallbackName: n.name,
        fallbackDescription: (0, I.a)(n),
        smallOnly: !0,
        fallbackSize: t,
        fallbackClassName: "text-secondary rounded-2xs",
      })
      return (0, c.createElement)(l, (0, k.d8)(l, (0, s.A)(e, "rounded-2xs"), "text-secondary rounded-2xs"))
    }
    function D(e) {
      let n = e.interface?.displayName?.trim()
      if (n) return n
      let t = e.name.split(":").pop()
      return (0, r.l)(t || e.name)
    }
    t.d(
      n,
      {},
      {
        j: function (e) {
          let n,
            t,
            a = (0, i.c)(10),
            {
              hostId: s,
              hideCardActions: r,
              plugin: o,
              installedSkills: c,
              unavailableSkills: u,
              presentation: m,
              onSkillsUpdated: p,
            } = e,
            g = void 0 !== r && r,
            h = void 0 === m ? "row" : m,
            y = (0, S.Ie)(s, o.summary)
          if (
            a[0] !== y ||
            a[1] !== g ||
            a[2] !== s ||
            a[3] !== c ||
            a[4] !== p ||
            a[5] !== o ||
            a[6] !== h ||
            a[7] !== u
          ) {
            t = Symbol.for("react.early_return_sentinel")
            e: {
              let e = [...c.map(_), ...u.map(M)]
              if (0 === e.length) {
                t = null
                break e
              }
              let i = e.map((e) =>
                "installed" !== e.kind || (0, w.Ei)(o.summary)
                  ? (0, l.jsx)(
                      R,
                      { hostId: s, plugin: o, skill: e.pluginSkill, presentation: h, canPreview: y },
                      `skill-${e.pluginSkill.path ?? e.pluginSkill.name}`,
                    )
                  : (0, l.jsx)(
                      j.A,
                      {
                        cardIcon: (0, l.jsx)("span", {
                          className: "flex size-8 shrink-0 items-center justify-center",
                          children: P({ className: "icon-md text-secondary", size: 24, iconSkill: E(e) }),
                        }),
                        cardIconContainer: !1,
                        displayName: D(e.installedSkill),
                        canPreview: y,
                        hideCardActions: g,
                        hostId: s,
                        installedStateAction: "toggle",
                        modalIconShape: "rounded",
                        onSkillsUpdated: p,
                        presentation: h,
                        scopeBadges: [],
                        showModalUninstall: !1,
                        skill: e.installedSkill,
                        toggleOnly: !0,
                      },
                      `installed-skill-${e.installedSkill.path}`,
                    ),
              )
              n =
                "settings" === h
                  ? (0, l.jsx)(x.U, { children: i })
                  : (0, l.jsx)(f.J, {
                      disableContentInlineInset: !0,
                      count: e.length,
                      title: (0, l.jsx)(d.A, { id: "plugins.detail.includes.skills.title", defaultMessage: "Skills" }),
                      children: (0, l.jsx)(N.R, { previewItems: e.map(C), children: i }),
                    })
            }
            ;((a[0] = y),
              (a[1] = g),
              (a[2] = s),
              (a[3] = c),
              (a[4] = p),
              (a[5] = o),
              (a[6] = h),
              (a[7] = u),
              (a[8] = n),
              (a[9] = t))
          } else ((n = a[8]), (t = a[9]))
          return t !== Symbol.for("react.early_return_sentinel") ? t : n
        },
      },
    )
  },
  Reum(e, n, t) {
    var l = t("alUj"),
      i = t("niyd"),
      a = t("Uokk"),
      s = t("BSnr"),
      r = t("ZEx5")
    t.d(
      n,
      {},
      {
        U: function (e) {
          let n,
            t,
            o = (0, i.c)(3),
            { children: c } = e
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, l.jsx)(s.X.Header, {
                  title: (0, l.jsx)(a.A, { id: "browserPluginSettings.skills", defaultMessage: "Skills" }),
                })),
                (o[0] = n))
              : (n = o[0]),
            o[1] !== c
              ? ((t = (0, l.jsxs)(s.X, { children: [n, (0, l.jsx)(r.t, { children: c })] })), (o[1] = c), (o[2] = t))
              : (t = o[2]),
            t
          )
        },
      },
    )
  },
  vNmV(e, n, t) {
    let l = ["plugin", "user", "admin", "project", "sessionFlags", "unknown"],
      i = {
        plugin: "plugin",
        user: "user",
        system: "admin",
        mdm: "admin",
        cloudRequirements: "admin",
        cloudManagedConfig: "admin",
        legacyManagedConfigFile: "admin",
        legacyManagedConfigMdm: "admin",
        project: "project",
        sessionFlags: "sessionFlags",
        unknown: "unknown",
      },
      a = "__unknown__"
    function s(e, n, t) {
      let l = new Set([...n, ...e.toSorted((e, n) => e.localeCompare(n))])
      return (null != t && l.add(t), [...l])
    }
    function r(e) {
      return "untrusted" === e.trustStatus || "modified" === e.trustStatus
    }
    function o(e) {
      return i[e]
    }
    function c(e) {
      let n = e.hooks.filter((e) => "project" === o(e.source))
      return 0 === n.length ? null : { ...e, hooks: n }
    }
    function d(e, n) {
      let t = e.flatMap((e) => e.hooks.filter((e) => o(e.source) === n)),
        l = "unknown" === n ? e.filter(p) : []
      return 0 === t.length && 0 === l.length ? null : u(e, t, l)
    }
    function u(e, n, t = []) {
      let l = m(n),
        i = new Set(l.map((e) => e.key)),
        a = [...e.filter((e) => e.hooks.some((e) => i.has(e.key))), ...t]
      return {
        cwd: "",
        hooks: l,
        warnings: Array.from(new Set(a.flatMap((e) => e.warnings))),
        errors: (function (e) {
          let n = new Map()
          for (let t of e) n.set(`${t.path}:${t.message}`, t)
          return Array.from(n.values())
        })(a.flatMap((e) => e.errors)),
      }
    }
    function m(e) {
      let n = new Map()
      for (let t of e) n.has(t.key) || n.set(t.key, t)
      return Array.from(n.values())
    }
    function p(e) {
      return 0 === e.hooks.length && (e.warnings.length > 0 || e.errors.length > 0)
    }
    t.d(
      n,
      {},
      {
        Ab: function (e, n) {
          if (null == n) return []
          let t = new Set(n.hooks.map((e) => e.key))
          return m(
            e?.flatMap((e) =>
              e.hooks.filter((e) => "plugin" === e.source && e.pluginId === n.summary.id && t.has(e.key) && r(e)),
            ) ?? [],
          )
        },
        ED: function (e, n) {
          return e
            .filter((e) => e.eventName === n)
            .sort((e, n) => (e.displayOrder < n.displayOrder ? -1 : +(e.displayOrder > n.displayOrder)))
        },
        LX: function (e) {
          if (0 === e.length) return null
          let n = new Set(e.map(o))
          return 1 !== n.size ? null : (n.values().next().value ?? null)
        },
        ON: function (e) {
          return { issueCount: e.warnings.length + e.errors.length, needsReview: e.hooks.filter(r).length }
        },
        Pf: a,
        RS: function (e, n, t) {
          if (null == e || !e.summary.installed || 0 === e.hooks.length) return
          let l = s(n, t, null)
          return 0 === l.length ? void 0 : l
        },
        Y8: r,
        nh: function (e) {
          let n = []
          for (let t of l) {
            let l = (function (e, n) {
              switch (n) {
                case "project": {
                  let t = e.map(c).filter((e) => null != e)
                  if (0 === t.length) return null
                  return { id: n, projectEntries: t }
                }
                case "plugin": {
                  let t = d(e, n),
                    l = (function (e) {
                      let n = new Map()
                      for (let t of e)
                        for (let e of t.hooks) {
                          if ("plugin" !== o(e.source)) continue
                          let t = n.get(e.pluginId)
                          null == t ? n.set(e.pluginId, [e]) : t.push(e)
                        }
                      return Array.from(n.entries())
                        .sort(([e], [n]) => (null == e ? 1 : null == n ? -1 : e.localeCompare(n)))
                        .map(([n, t]) => ({ pluginId: n, entry: u(e, t) }))
                    })(e)
                  if (null == t || 0 === l.length) return null
                  return { id: n, entry: t, pluginEntries: l }
                }
                case "user":
                case "admin":
                case "sessionFlags":
                case "unknown": {
                  let t = d(e, n)
                  if (null == t) return null
                  return { id: n, entry: t }
                }
              }
            })(e, t)
            null != l && n.push(l)
          }
          return n
        },
        ni: s,
        p4: function (e, n) {
          if (null == n) return null
          let t = e.find((e) => e.id === n.source)
          return null == t
            ? null
            : "project" === n.source
              ? "project" !== t.id
                ? null
                : (t.projectEntries.find((e) => e.cwd === n.projectRoot) ?? null)
              : "plugin" === n.source
                ? "plugin" !== t.id
                  ? null
                  : void 0 === n.pluginId
                    ? t.entry
                    : (t.pluginEntries.find((e) => e.pluginId === n.pluginId)?.entry ?? null)
                : t.id !== n.source
                  ? null
                  : t.entry
        },
        rb: function (e) {
          return Array.from(new Set(e.map((e) => e.eventName)), (n) => ({
            eventName: n,
            needsReview: e.some((e) => e.eventName === n && r(e)),
          }))
        },
        vf: o,
        zC: function ({ pluginId: e, source: n, projectRoot: t, projectRoots: i }) {
          let s = l.find((e) => e === n)
          return "project" === s || null == n
            ? null != t && i?.includes(t) === !0
              ? { source: "project", projectRoot: t }
              : null
            : null == s
              ? null
              : "plugin" === s
                ? null == e
                  ? { source: "plugin" }
                  : e === a
                    ? { source: "plugin", pluginId: null }
                    : { source: "plugin", pluginId: e }
                : { source: s }
        },
      },
    )
  },
  AN2V(e, n, t) {
    var l = t("vNmV")
    let i = "hooks-settings"
    function a({ hostId: e, pluginId: n, projectRoot: t, source: s }) {
      let r = new URLSearchParams()
      ;(null != e && r.set("hostId", e),
        null != s && r.set("source", s),
        null != s && null != t && r.set("projectRoot", t),
        "plugin" === s && void 0 !== n && r.set("pluginId", n ?? l.Pf))
      let o = r.toString()
      return "" === o ? i : `${i}?${o}`
    }
    t.d(
      n,
      {},
      {
        NZ: function ({ hostId: e, pluginId: n, projectRoot: t, source: l }) {
          return `/settings/${a({ hostId: e, pluginId: n, projectRoot: t, source: l })}`
        },
        Rf: a,
        mW: function (e, n, t) {
          if ((e.delete("hostId"), e.delete("pluginId"), e.delete("projectRoot"), e.delete("source"), null != t)) {
            if ((e.set("hostId", n), e.set("source", t.source), "project" === t.source))
              return void e.set("projectRoot", t.projectRoot)
            "plugin" === t.source && void 0 !== t.pluginId && e.set("pluginId", t.pluginId ?? l.Pf)
          }
        },
      },
    )
  },
  I7Ou(e, n, t) {
    var l = t("alUj"),
      i = t("niyd"),
      a = t("RNul"),
      s = t("AWNZ")
    t.d(
      n,
      {},
      {
        u: function (e) {
          let n,
            t,
            r = (0, i.c)(3),
            { children: o } = e
          return (
            r[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, l.jsx)(a.y, { className: "icon-xs shrink-0 text-secondary" })), (r[0] = n))
              : (n = r[0]),
            r[1] !== o
              ? ((t = (0, l.jsx)("div", {
                  role: "status",
                  children: (0, l.jsx)(s.ic, {
                    label: (0, l.jsxs)("span", {
                      className: "flex items-center gap-2 font-normal text-secondary",
                      children: [n, (0, l.jsx)("span", { className: "text-balance", children: o })],
                    }),
                    control: null,
                  }),
                })),
                (r[1] = o),
                (r[2] = t))
              : (t = r[2]),
            t
          )
        },
      },
    )
  },
  AdEf(e, n, t) {
    let l = (0, t("xvF4").a)({
      name: "circle-grid-2x2-connect-light-28",
      canvas: {
        width: 28,
        height: 28,
        viewBox: "0 0 28 28",
        frame: { x: 0, y: 0, width: 28, height: 28 },
        inkBounds: { x: 3.544922, y: 3.544922, width: 20.910156, height: 20.90625 },
        visualBounds: { x: 3.544922, y: 3.544922, width: 20.910156, height: 20.90625 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.544922, y: 3.544922, width: 20.910156, height: 20.90625 },
        center: { x: 14, y: 13.998047 },
        insets: { top: 3.544922, right: 3.544922, bottom: 3.548828, left: 3.544922 },
        anchors: { frame: { x: 14, y: 14 }, ink: { x: 14, y: 13.998047 }, foreground: { x: 14, y: 13.998047 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M19.84063 3.54375c2.5375 0 4.61562 2.07813 4.61562 4.61563 0 2.55937-2.07812 4.6375-4.61562 4.6375-0.98438 0-1.88125-0.30625-2.625-0.83125l-5.25 5.22812c0.525 0.76563 0.83125 1.6625 0.83125 2.64688 0 2.5375-2.07813 4.61562-4.6375 4.61562-2.5375 0-4.61563-2.07812-4.61563-4.61562 0-2.55938 2.07813-4.6375 4.61563-4.6375 0.98437 0 1.88125 0.30625 2.64687 0.83125l5.22813-5.25c-0.525-0.74375-0.83125-1.64063-0.83125-2.625 0-2.5375 2.07812-4.61563 4.6375-4.61563zM8.15938 16.86563c-1.61875 0-2.95313 1.33437-2.95313 2.975 0 1.61875 1.33438 2.95312 2.95313 2.95312 1.64062 0 2.975-1.33437 2.975-2.95312 0-1.64063-1.33438-2.975-2.975-2.975zM19.84063 5.20625c-1.64063 0-2.975 1.33438-2.975 2.95313 0 1.64062 1.33437 2.975 2.975 2.975 1.61875 0 2.95312-1.33438 2.95312-2.975 0-1.61875-1.33437-2.95313-2.95312-2.95313z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M19.84063 15.20313c2.5375 0 4.61562 2.07812 4.61562 4.6375 0 2.5375-2.07812 4.61562-4.61562 4.61562-2.55938 0-4.6375-2.07812-4.6375-4.61562 0-2.55938 2.07812-4.6375 4.6375-4.6375zM19.84063 16.86563c-1.64063 0-2.975 1.33437-2.975 2.975 0 1.61875 1.33437 2.95312 2.975 2.95312 1.61875 0 2.95312-1.33437 2.95312-2.95312 0-1.64063-1.33437-2.975-2.95312-2.975z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M8.15938 3.54375c2.55937 0 4.6375 2.07813 4.6375 4.61563 0 2.55937-2.07813 4.6375-4.6375 4.6375-2.5375 0-4.61563-2.07813-4.61563-4.6375 0-2.5375 2.07813-4.61563 4.61563-4.61563zM8.15938 5.20625c-1.61875 0-2.95313 1.33438-2.95313 2.95313 0 1.64062 1.33438 2.975 2.95313 2.975 1.64062 0 2.975-1.33438 2.975-2.975 0-1.61875-1.33438-2.95313-2.975-2.95313z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(n, {}, { B: l })
  },
}
//# sourceMappingURL=375885.a46d4291e1.js.map
