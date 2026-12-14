export const __rspack_esm_ids = [540835]
export const __webpack_modules__ = {
  vsVS(e, t, n) {
    let l = (0, n("H5Qk").YK)({
        gmailLabel: { id: "settings.mcp.appConnectModal.googleBundle.gmail.label", defaultMessage: "Gmail" },
        gmailDescription: {
          id: "settings.mcp.appConnectModal.googleBundle.gmail.description",
          defaultMessage: "Let ChatGPT search, read, send, and modify emails in Gmail",
        },
        googleCalendarLabel: {
          id: "settings.mcp.appConnectModal.googleBundle.googleCalendar.label",
          defaultMessage: "Google Calendar",
        },
        googleCalendarDescription: {
          id: "settings.mcp.appConnectModal.googleBundle.googleCalendar.description",
          defaultMessage: "Let ChatGPT search, read, create, edit, and delete events in Google Calendar",
        },
        googleContactsLabel: {
          id: "settings.mcp.appConnectModal.googleBundle.googleContacts.label",
          defaultMessage: "Google Contacts",
        },
        googleContactsDescription: {
          id: "settings.mcp.appConnectModal.googleBundle.googleContacts.description",
          defaultMessage: "Let ChatGPT search and read contacts in Google Contacts",
        },
        googleDriveLabel: {
          id: "settings.mcp.appConnectModal.googleBundle.googleDrive.label",
          defaultMessage: "Google Drive",
        },
        googleDriveDescription: {
          id: "settings.mcp.appConnectModal.googleBundle.googleDrive.description",
          defaultMessage: "Let ChatGPT search, read, create, edit, and delete files in Google Drive",
        },
      }),
      a = {
        gmail: { description: l.gmailDescription, label: l.gmailLabel },
        "google-calendar": { description: l.googleCalendarDescription, label: l.googleCalendarLabel },
        "google-contacts": { description: l.googleContactsDescription, label: l.googleContactsLabel },
        "google-drive": { description: l.googleDriveDescription, label: l.googleDriveLabel },
      }
    n.d(
      t,
      {},
      {
        G: function (e) {
          return a[e.kind]
        },
      },
    )
  },
  CiNB(e, t, n) {
    let l = (0, n("H5Qk").YK)({
        outlookEmailLabel: {
          id: "settings.mcp.appConnectModal.microsoftBundle.outlookEmail.label",
          defaultMessage: "Outlook Email",
        },
        outlookEmailDescription: {
          id: "settings.mcp.appConnectModal.microsoftBundle.outlookEmail.description",
          defaultMessage: "Let ChatGPT search, read, send, and modify emails in Outlook",
        },
        outlookCalendarLabel: {
          id: "settings.mcp.appConnectModal.microsoftBundle.outlookCalendar.label",
          defaultMessage: "Outlook Calendar",
        },
        outlookCalendarDescription: {
          id: "settings.mcp.appConnectModal.microsoftBundle.outlookCalendar.description",
          defaultMessage: "Let ChatGPT search, read, create, edit, and delete events in Outlook Calendar",
        },
        sharepointLabel: {
          id: "settings.mcp.appConnectModal.microsoftBundle.sharepoint.label",
          defaultMessage: "SharePoint",
        },
        sharepointDescription: {
          id: "settings.mcp.appConnectModal.microsoftBundle.sharepoint.description",
          defaultMessage: "Let ChatGPT search and read files in SharePoint and OneDrive",
        },
        teamsLabel: { id: "settings.mcp.appConnectModal.microsoftBundle.teams.label", defaultMessage: "Teams" },
        teamsDescription: {
          id: "settings.mcp.appConnectModal.microsoftBundle.teams.description",
          defaultMessage: "Let ChatGPT search and read messages in Microsoft Teams",
        },
      }),
      a = {
        "outlook-email": { description: l.outlookEmailDescription, label: l.outlookEmailLabel },
        "outlook-calendar": { description: l.outlookCalendarDescription, label: l.outlookCalendarLabel },
        sharepoint: { description: l.sharepointDescription, label: l.sharepointLabel },
        teams: { description: l.teamsDescription, label: l.teamsLabel },
      }
    n.d(
      t,
      {},
      {
        L: function (e) {
          return a[e.kind]
        },
      },
    )
  },
  Sl7N(e, t, n) {
    var l = n("H5Qk"),
      a = n("CMv2"),
      i = n("vsVS"),
      o = n("pxeg"),
      r = n("CiNB"),
      s = n("hOO0")
    let c = (0, l.YK)({
        teamChat: { id: "dotIsland.connections.teamChat", defaultMessage: "Team chat" },
        issueTracker: { id: "dotIsland.connections.issueTracker", defaultMessage: "Issue tracker" },
        sourceControl: { id: "dotIsland.connections.sourceControl", defaultMessage: "Source control" },
        documents: { id: "dotIsland.connections.documents", defaultMessage: "Documents" },
        spreadsheets: { id: "dotIsland.connections.spreadsheets", defaultMessage: "Spreadsheets" },
        designTools: { id: "dotIsland.connections.designTools", defaultMessage: "Design tools" },
        crm: { id: "dotIsland.connections.crm", defaultMessage: "CRM" },
      }),
      d = [
        ...a._k.map((e) => ({ ...e, label: (0, i.G)(e).label })),
        ...o.zd.map((e) => ({ ...e, label: (0, r.L)(e).label })),
      ],
      u = {
        email: p("gmail", "outlook-email"),
        calendar: p("google-calendar", "outlook-calendar"),
        contacts: p("google-contacts"),
        wallet: ["connector_openai_wallet"],
        teamChat: ["connector_slack", "connector_teams", ...p("teams")],
        issueTracker: ["connector_linear", "connector_jira"],
        sourceControl: ["connector_github"],
        documents: ["connector_google_drive", "connector_googledrive", "connector_notion"],
        spreadsheets: ["connector_google_sheets"],
        designTools: ["connector_figma"],
        crm: ["connector_salesforce"],
      }
    function p(...e) {
      return d.filter(({ kind: t }) => e.includes(t)).map(({ connectorId: e }) => e)
    }
    let g = [
      ["teamChat", /\b(slack (?:plugin|connector|account)|teams channel|team chat)\b/i],
      ["issueTracker", /\b(linear|jira|tickets?|issues?|bugs?|blockers?|milestones?)\b/i],
      ["sourceControl", /\b(github|pull requests?|merged PRs?|changelog|release notes|repos?)\b/i],
      ["documents", /\b(docs?|documents?|guides?|walkthrough|briefs?|submissions?|notion|google drive)\b/i],
      ["spreadsheets", /\b(dashboards?|spreadsheets?|sheets|metrics)\b/i],
      ["designTools", /\b(figma|design reviews?|mockups?)\b/i],
      ["crm", /\b(crm|salesforce|customer accounts?|account updates?)\b/i],
      ["email", /\b(emails?|inbox|gmail|outlook|vendor intake)\b/i],
      ["calendar", /\b(calendar|scheduling|interviews?|interview logistics)\b/i],
    ]
    n.d(
      t,
      {},
      {
        M3: function (e) {
          return g
            .filter(([, t]) => t.test(e))
            .slice(0, 3)
            .map(([e]) => e)
        },
        Nx: c,
        QP: function (e) {
          return Object.hasOwn(u, e)
        },
        Ry: u,
        T5: ["email", "calendar", "contacts", "wallet"],
        fU: function (e) {
          return d.find(({ connectorId: t }) => t === e)
        },
        hC: function (e, t) {
          return null == e || (null != t && u[e].includes((0, s.$)(t)))
        },
      },
    )
  },
  ml8p(e, t, n) {
    var l = n("SPnB"),
      a = n("SGsN"),
      i = n("svjy"),
      o = n("TjnS"),
      r = n("TYK1"),
      s = n("cuPz")
    function c(e, t) {
      let n = e.query.getData(r.jC, t.dotId)
      return null != n && n.service_account_account_user_id === t.serviceAccountId && (0, o.bH)(n)
    }
    n.d(
      t,
      {},
      {
        eT: async function (e, t, n, o, r) {
          let c = () =>
            e.get(l.chatGptAuthenticatedUserId$) === o && e.get(l.chatGptAuthenticatedAccountId$) === t.accountId
          if (null != n.id && null != o && c())
            try {
              ;(r?.(), await (0, s.At)(e, { ...t, pluginId: n.id }))
            } catch {
              c() &&
                e
                  .get(a.Id)
                  .danger(
                    e
                      .get(i.g)
                      .formatMessage(
                        {
                          id: "sharedDot.profile.removePluginError",
                          defaultMessage: "Couldn\u2019t remove {pluginName}",
                          description: "Error shown when removing a named plugin from a shared dot fails",
                        },
                        { pluginName: n.displayName },
                      ),
                    { errorAnalytics: { toastId: "sharedDot.profile.removePluginError" } },
                  )
            }
        },
        oo: c,
        ye: function (e, t) {
          if (!c(e, t)) throw new DOMException("Dot access changed", "AbortError")
        },
      },
    )
  },
  UtQY(e, t, n) {
    n.d(t, { j: () => X })
    var l = n("alUj"),
      a = n("niyd"),
      i = n("fo2r"),
      o = n("AApV"),
      r = n("H5Qk"),
      s = n("Uokk"),
      c = n("To5n"),
      d = n("SPnB"),
      u = n("gBBO"),
      p = n("ygO2"),
      g = n("Bbed"),
      m = n("RNul"),
      f = n("kzhd"),
      h = n("TjnS"),
      v = n("Io1r"),
      y = n("df05"),
      I = n("cuPz"),
      k = n("QE3O"),
      b = n("AWNZ"),
      x = n("DV3c"),
      _ = n("awvH"),
      w = n("Sl7N"),
      C = n("JyQW"),
      A = n("HFi9"),
      M = n.n(A),
      P = n("meUz"),
      j = n("VsZQ"),
      D = n("hOO0"),
      S = n("BQbE"),
      N = n("FvYa"),
      E = n("MrQ5"),
      T = n("bVeK"),
      L = n("IZV1"),
      q = n("i6ck"),
      U = n("NnK8"),
      R = n("Pqsd"),
      O = n("liQw"),
      $ = n("OWtl"),
      B = n("ml8p")
    let G = (0, g._)(async () => (await n.e(363868).then(() => n("dta5"))).SharedDotManageLinkShare),
      F = (0, g._)(
        async () =>
          (await Promise.all([n.e(188406), n.e(219082), n.e(735794)]).then(() => n("RQls")))
            .SharedDotPluginConnectionPicker,
      )
    function H(e) {
      let t,
        n,
        r,
        c,
        u,
        p,
        g,
        f,
        h,
        v,
        k = (0, a.c)(33),
        { target: b, inventory: _, connectionsLoaded: w, canManage: C, unavailableShareIds: A, settingsRows: L } = e,
        H = void 0 !== L && L,
        Z = (0, i.gh)($.u),
        J = (0, i.Ul)(d.chatGptAuthenticatedUserId$),
        X = (0, j.A)(),
        ee = (0, i.Ul)(U.X)
      k[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { kind: "idle" }), (k[0] = t)) : (t = k[0])
      let [et, en] = (0, o.useState)(t),
        el = X.formatMessage({ id: "sharedDot.profile.unavailablePlugin", defaultMessage: "Unavailable plugin" })
      k[1] !== _.connections.connectorIds
        ? ((n = new Set(Array.from(_.connections.connectorIds, D.$))), (k[1] = _.connections.connectorIds), (k[2] = n))
        : (n = k[2])
      let ea = n
      k[3] !== ea ? ((r = (e) => ea.has((0, D.$)(e))), (k[3] = ea), (k[4] = r)) : (r = k[4])
      let ei = r,
        eo = _.connections.items.map((e) =>
          "shared" === e.source && A?.has(e.linkId)
            ? {
                ...e,
                displayName: el,
                accountLabel: e.accountLabel === e.displayName ? el : e.accountLabel,
                canUpdate: !1,
              }
            : e,
        )
      k[5] !== _.listings
        ? ((c = (e) => !_.listings.some((t) => (0, I.Yz)(t, e))), (k[5] = _.listings), (k[6] = c))
        : (c = k[6])
      let er = M()(eo.filter(c), Q),
        { data: es } = (0, S.KA)({
          appIds: Object.keys(er).filter((e) => er[e].some((e) => !A?.has(e.linkId))),
          hostId: P.iwv,
        }),
        ec = new Map(es?.map(W))
      k[7] !== Z || k[8] !== b || k[9] !== J
        ? ((u = async (e) => {
            if (null != J) {
              if ("plugin" === e.kind) return (en({ kind: "idle" }), (0, B.eT)(Z, b, e, J))
              en({ kind: "removing", id: e.linkId })
              try {
                ;("workspace" === e.source
                  ? await (0, I._f)(Z, b, e.linkId, !1, () => (0, B.ye)(Z, b))
                  : "shared" === e.source
                    ? await (0, y.s9)(Z, b, e, J)
                    : await (0, I.ye)(Z, b, e, J),
                  en({ kind: "idle" }))
              } catch {
                en({ kind: "error", pluginName: e.displayName })
              }
            }
          }),
          (k[7] = Z),
          (k[8] = b),
          (k[9] = J),
          (k[10] = u))
        : (u = k[10])
      let ed = u,
        eu = "managing" === et.kind ? eo.find((e) => e.linkId === et.linkId) : void 0,
        ep = "choosing" === et.kind && C ? et.plugin : void 0
      k[11] !== _.listings || k[12] !== ep
        ? ((p =
            "string" == typeof ep
              ? _.listings.find((e) => {
                  let { id: t } = e
                  return t === ep
                })
              : ep),
          (k[11] = _.listings),
          (k[12] = ep),
          (k[13] = p))
        : (p = k[13])
      let eg = p,
        em = (e, t, n) => {
          let a = "plugin" === e.kind ? e.plugin.connectorId : e.connectorId,
            i = "plugin" === e.kind ? e.id : (0, D.$)(e.connectorId),
            o = "plugin" === e.kind && "INSTALLED_BY_DEFAULT" === e.plugin.installationPolicy,
            r = "plugin" === e.kind && !o && _.uninstallableIds?.has(e.id) === !0,
            c = C ? n : n.filter(V),
            d = c.filter(z),
            u = 1 === d.length ? d[0] : void 0,
            p =
              "removing" === et.kind &&
              (et.id === i ||
                n.some((e) => {
                  let { linkId: t } = e
                  return t === et.id
                })),
            g =
              "plugin" === e.kind &&
              (0, O.BO)(_.workspaceConnections ?? [], e.plugin.id, e.plugin.connectorId).length > 0
                ? () => en({ kind: "choosing", plugin: e.id })
                : void 0,
            f = null
          o ||
            r ||
            (f =
              null != a
                ? (0, l.jsx)(s.A, {
                    id: "sharedDot.profile.removeConnectorPluginDisabled",
                    defaultMessage: "This plugin is managed through its connection",
                  })
                : (0, l.jsx)(s.A, {
                    id: "sharedDot.profile.removeRequiredPluginDisabled",
                    defaultMessage: "Your workspace requires this plugin",
                  }))
          let h = null
          ;(null != a || ("plugin" === e.kind && (0, I.LD)(e.plugin, ei, ee).length > 0)) &&
          null != b.serviceAccountId &&
          !("connection" === e.kind && A?.has(e.linkId))
            ? (h = (0, l.jsx)(E.ms.Item, {
                onSelect: () =>
                  en({
                    kind: "choosing",
                    plugin:
                      "plugin" === e.kind
                        ? e.id
                        : {
                            id: "shared" === e.source ? null : (e.canonicalPluginId ?? null),
                            displayName: e.displayName,
                            logoPath: ec.get((0, D.$)(e.connectorId))?.iconUrl,
                            connectorId: e.connectorId,
                          },
                  }),
                children:
                  n.length > 0
                    ? (0, l.jsx)(s.A, {
                        id: "sharedDot.profile.configureConnections",
                        defaultMessage: "Manage connections",
                      })
                    : (0, l.jsx)(s.A, { id: "sharedDot.profile.connectAccount", defaultMessage: "Connect account" }),
              }))
            : 0 === n.length && null != g && (h = (0, l.jsx)(K, { onSelect: g }))
          let v = w && ("plugin" === e.kind ? (0, I.Lb)(e.plugin, n, ei, ee) : !ei(e.connectorId))
          return (0, l.jsx)(
            Y,
            {
              settings: H,
              logo: t,
              label: e.displayName,
              workspaceBadge:
                "plugin" === e.kind && "workspace" === e.plugin.origin
                  ? (0, l.jsx)(R.T, { hostId: P.iwv, plugin: e.plugin })
                  : null,
              needsConnection: v,
              description: "plugin" === e.kind ? e.plugin.description : null,
              children:
                C || c.length > 0
                  ? (0, l.jsx)(x.x.ItemActions, {
                      visibility: H || p ? "always" : "interaction",
                      children: (0, l.jsxs)(E.Ab, {
                        align: "end",
                        openOnHover: c.length > 0,
                        disabled: "removing" === et.kind,
                        onCloseAutoFocus: (e) => {
                          ;("managing" === et.kind || "choosing" === et.kind) && e.preventDefault()
                        },
                        triggerButton: (0, l.jsx)(x.x.IconButton, {
                          label: X.formatMessage(
                            { id: "sharedDot.profile.pluginOptions", defaultMessage: "{pluginName} options" },
                            { pluginName: e.displayName },
                          ),
                          disableTooltip: !0,
                          children: p ? (0, l.jsx)(m.y, { as: "span" }) : (0, l.jsx)(T.l0Y, {}),
                        }),
                        children: [
                          c.length > 0
                            ? (0, l.jsxs)(E.ms.Group, {
                                children: [
                                  (0, l.jsx)(E.ms.SectionLabel, {
                                    children: (0, l.jsx)(s.A, {
                                      id: "sharedDot.profile.connectedAccounts",
                                      defaultMessage: "Connected accounts",
                                    }),
                                  }),
                                  c.map((e) =>
                                    (0, l.jsx)(
                                      E.ms.FlyoutSubmenuItem,
                                      {
                                        disabled: "shared" !== e.source && !e.removable,
                                        label: e.accountLabel,
                                        tooltipText:
                                          "shared" === e.source || e.removable
                                            ? null
                                            : (0, l.jsx)(s.A, {
                                                id: "sharedDot.profile.removeWorkspaceConnectionDisabled",
                                                defaultMessage: "Your workspace manages this connection",
                                              }),
                                        triggerContent: (0, l.jsxs)("div", {
                                          className: "flex w-full min-w-0 items-center gap-1.5",
                                          children: [
                                            (0, l.jsxs)("div", {
                                              className: "flex min-w-0 flex-1 flex-col",
                                              children: [
                                                (0, l.jsx)("span", { className: "truncate", children: e.accountLabel }),
                                                "shared" === e.source || e.accountLabel !== e.displayName
                                                  ? (0, l.jsx)("span", {
                                                      className: "truncate text-xs text-secondary",
                                                      children:
                                                        "shared" === e.source
                                                          ? (0, l.jsx)(s.A, {
                                                              id: "sharedDot.profile.accountSharedWithDot",
                                                              defaultMessage: "Shared connection",
                                                            })
                                                          : e.displayName,
                                                    })
                                                  : null,
                                              ],
                                            }),
                                            (0, l.jsx)(T.l0Y, { className: "icon-xs shrink-0 text-tertiary" }),
                                          ],
                                        }),
                                        children:
                                          "shared" === e.source
                                            ? (0, l.jsx)(E.ms.Item, {
                                                onSelect: () => en({ kind: "managing", linkId: e.linkId }),
                                                children: (0, l.jsx)(s.A, {
                                                  id: "sharedDot.profile.manageSharedConnection",
                                                  defaultMessage: "Manage",
                                                }),
                                              })
                                            : (0, l.jsx)(E.ms.Item, {
                                                tone: "destructive",
                                                onSelect: () => void ed({ kind: "connection", ...e }),
                                                children: (0, l.jsx)(s.A, {
                                                  id: "sharedDot.profile.removeConnection",
                                                  defaultMessage: "Remove connection",
                                                }),
                                              }),
                                      },
                                      e.linkId,
                                    ),
                                  ),
                                ],
                              })
                            : null,
                          C || null != u
                            ? (0, l.jsxs)(E.ms.Group, {
                                children: [
                                  C ? h : null,
                                  null != u
                                    ? (0, l.jsx)(E.ms.Item, {
                                        tone: "destructive",
                                        onSelect: () => void ed({ kind: "connection", ...u }),
                                        children: (0, l.jsx)(s.A, {
                                          id: "sharedDot.profile.removeConnectionFromDot",
                                          defaultMessage: "Remove connection from this Dot",
                                        }),
                                      })
                                    : null,
                                  C && "plugin" === e.kind && (null == u || r || o)
                                    ? (0, l.jsx)(E.ms.Item, {
                                        disabled: !r,
                                        focusableWhenDisabled: !r,
                                        tone: o ? void 0 : "destructive",
                                        tooltipText: f,
                                        onSelect: () => void ed(e),
                                        children: o
                                          ? (0, l.jsx)(q.k, { source: "WORKSPACE_SETTING" })
                                          : (0, l.jsx)(s.A, {
                                              id: "sharedDot.profile.uninstallPlugin",
                                              defaultMessage: "Remove plugin",
                                            }),
                                      })
                                    : null,
                                ],
                              })
                            : null,
                        ],
                      }),
                    })
                  : null,
            },
            `${e.kind}:${i}`,
          )
        },
        ef = H ? o.Fragment : x.x.ItemGroup,
        eh = _.listings.map((e) =>
          em(
            { kind: "plugin", id: e.id, displayName: e.displayName, plugin: e },
            (0, l.jsx)(N.R, {
              className: "size-4",
              alt: "",
              connectorId: e.connectorId,
              knownAppId: e.displayName,
              logoUrl: e.logoPath,
              preferRemote: !0,
              fallback: (0, l.jsx)(T.Dli, {}),
            }),
            eo.filter((t) => (0, I.Yz)(e, t)),
          ),
        ),
        ev = Object.entries(er).map((e) => {
          let [t, n] = e,
            [a] = n
          if (null == a) return null
          let i = A?.has(a.linkId),
            o = i ? void 0 : ec.get(t),
            r = o?.name || ("shared" === a.source && !a.canUpdate && a.canDisconnect ? el : a.displayName)
          return em(
            { ...a, kind: "connection", displayName: r },
            i
              ? (0, l.jsx)(T.Dli, {})
              : (0, l.jsx)(N.R, {
                  className: "size-4",
                  alt: "",
                  connectorId: t,
                  knownAppId: r,
                  logoUrl: o?.iconUrl,
                  logoDarkUrl: o?.iconUrlDark,
                  preferRemote: !0,
                  fallback: (0, l.jsx)(T.Dli, {}),
                }),
            n,
          )
        })
      return (
        k[14] !== et.kind || k[15] !== et.pluginName
          ? ((g =
              "error" === et.kind
                ? (0, l.jsx)(x.x.Item, {
                    role: "alert",
                    tone: "critical",
                    children: (0, l.jsx)(x.x.ItemLabel, {
                      children: (0, l.jsx)(s.A, {
                        id: "sharedDot.profile.removePluginError",
                        defaultMessage: "Couldn\u2019t remove {pluginName}",
                        values: { pluginName: et.pluginName },
                      }),
                    }),
                  })
                : null),
            (k[14] = et.kind),
            (k[15] = et.pluginName),
            (k[16] = g))
          : (g = k[16]),
        k[17] !== eu || k[18] !== Z || k[19] !== b || k[20] !== J
          ? ((f =
              eu?.source === "shared" && null != J
                ? (0, l.jsx)(G, {
                    connection: eu,
                    onChangeCapability: (e) => (0, y.JO)(Z, b, eu, e, J),
                    onDisconnect: () => (0, y.s9)(Z, b, eu, J),
                    onClose: () => en({ kind: "idle" }),
                  })
                : null),
            (k[17] = eu),
            (k[18] = Z),
            (k[19] = b),
            (k[20] = J),
            (k[21] = f))
          : (f = k[21]),
        k[22] !== _.connections.items || k[23] !== eg || k[24] !== b
          ? ((h =
              null != eg
                ? (0, l.jsx)(F, {
                    target: b,
                    plugin: eg,
                    hasConnections: _.connections.items.some(
                      (e) => ("shared" !== e.source || !e.linkSharingBlocked) && (0, I.Yz)(eg, e),
                    ),
                    installed: !0,
                    onClose: () => en({ kind: "idle" }),
                  })
                : null),
            (k[22] = _.connections.items),
            (k[23] = eg),
            (k[24] = b),
            (k[25] = h))
          : (h = k[25]),
        k[26] !== ef || k[27] !== ev || k[28] !== g || k[29] !== f || k[30] !== h || k[31] !== eh
          ? ((v = (0, l.jsxs)(ef, { children: [eh, ev, g, f, h] })),
            (k[26] = ef),
            (k[27] = ev),
            (k[28] = g),
            (k[29] = f),
            (k[30] = h),
            (k[31] = eh),
            (k[32] = v))
          : (v = k[32]),
        v
      )
    }
    function z(e) {
      return "shared" === e.source ? e.canDisconnect : e.removable
    }
    function V(e) {
      let { source: t } = e
      return "shared" === t
    }
    function W(e) {
      return [e.id, e]
    }
    function Q(e) {
      return (0, D.$)(e.connectorId)
    }
    function Y(e) {
      let t,
        n,
        i,
        o,
        r,
        s,
        c,
        d = (0, a.c)(25),
        { settings: u, logo: p, label: g, workspaceBadge: m, needsConnection: f, description: h, children: v } = e,
        y = (0, j.A)()
      d[0] !== y || d[1] !== f
        ? ((t = f
            ? y.formatMessage({
                id: "sharedDot.profile.pluginNeedsConnection",
                defaultMessage: "This plugin needs a connection",
              })
            : null),
          (d[0] = y),
          (d[1] = f),
          (d[2] = t))
        : (t = d[2])
      let I = t
      ;(d[3] !== g || d[4] !== u
        ? ((n = u
            ? (0, l.jsx)("span", { className: "min-w-0", children: g })
            : (0, l.jsx)("span", {
                className: "min-w-0",
                children: (0, l.jsx)(L.E, { animateOnGroupHover: !0, children: g }),
              })),
          (d[3] = g),
          (d[4] = u),
          (d[5] = n))
        : (n = d[5]),
        d[6] !== I
          ? ((i =
              null != I
                ? (0, l.jsx)(C.m, {
                    content: I,
                    children: (0, l.jsx)("button", {
                      type: "button",
                      "aria-label": I,
                      className: "inline-flex shrink-0",
                      children: (0, l.jsx)(T.Ko7, { className: "text-warning" }),
                    }),
                  })
                : null),
            (d[6] = I),
            (d[7] = i))
          : (i = d[7]),
        d[8] !== n || d[9] !== i || d[10] !== m
          ? ((o = (0, l.jsxs)("span", { className: "flex min-w-0 items-center gap-1", children: [n, m, i] })),
            (d[8] = n),
            (d[9] = i),
            (d[10] = m),
            (d[11] = o))
          : (o = d[11]))
      let k = o
      if (u) {
        let e
        return (
          d[12] !== v || d[13] !== h || d[14] !== p || d[15] !== k
            ? ((e = (0, l.jsx)(b.ic, { icon: p, label: k, description: h, control: v })),
              (d[12] = v),
              (d[13] = h),
              (d[14] = p),
              (d[15] = k),
              (d[16] = e))
            : (e = d[16]),
          e
        )
      }
      return (
        d[17] !== p
          ? ((r = (0, l.jsx)(x.x.ItemLeading, { variant: "preview", children: p })), (d[17] = p), (d[18] = r))
          : (r = d[18]),
        d[19] !== k
          ? ((s = (0, l.jsx)(x.x.ItemLabel, { truncate: !1, children: k })), (d[19] = k), (d[20] = s))
          : (s = d[20]),
        d[21] !== v || d[22] !== r || d[23] !== s
          ? ((c = (0, l.jsxs)(x.x.Item, { children: [r, s, v] })), (d[21] = v), (d[22] = r), (d[23] = s), (d[24] = c))
          : (c = d[24]),
        c
      )
    }
    function K(e) {
      let t,
        n,
        i = (0, a.c)(3),
        { onSelect: o } = e
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(s.A, {
              id: "sharedDot.profile.chooseWorkspaceConnection",
              defaultMessage: "Choose workspace connection",
            })),
            (i[0] = t))
          : (t = i[0]),
        i[1] !== o ? ((n = (0, l.jsx)(E.ms.Item, { onSelect: o, children: t })), (i[1] = o), (i[2] = n)) : (n = i[2]),
        n
      )
    }
    let Z = (0, g._)(
        async () =>
          (await Promise.all([n.e(584510), n.e(105176), n.e(661082)]).then(() => n("tqyy"))).SharedDotPluginPicker,
      ),
      J = (0, r.zR)({ id: "sharedDot.profile.pluginsLoadError", defaultMessage: "Couldn\u2019t load plugins. Retry" })
    function X(e) {
      let t,
        n,
        o,
        r = (0, a.c)(10),
        { profile: c, category: u, renderSettings: p } = e,
        g = (0, i.Ul)(d.chatGptAuthenticatedAccountId$)
      if (null == g) return null
      let m = `${g}:${c.id}`
      r[0] !== g || r[1] !== u || r[2] !== c || r[3] !== p || r[4] !== m
        ? ((t = (0, l.jsx)(ee, { renderSettings: p, category: u, accountId: g, profile: c }, m)),
          (r[0] = g),
          (r[1] = u),
          (r[2] = c),
          (r[3] = p),
          (r[4] = m),
          (r[5] = t))
        : (t = r[5])
      let f = t
      if (null != p) return f
      let h = `${g}:${c.id}`
      return (
        r[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(s.A, { id: "sharedDot.profile.plugins", defaultMessage: "Plugins" })), (r[6] = n))
          : (n = r[6]),
        r[7] !== f || r[8] !== h
          ? ((o = (0, l.jsx)(
              x.x.Section,
              {
                sectionKey: "shared-dot-plugins",
                mode: "accordion",
                defaultCollapsed: !0,
                divider: !1,
                persistExpansion: !1,
                title: n,
                children: f,
              },
              h,
            )),
            (r[7] = f),
            (r[8] = h),
            (r[9] = o))
          : (o = r[9]),
        o
      )
    }
    function ee(e) {
      let t,
        n,
        r,
        p,
        g,
        b,
        C,
        A,
        M,
        P,
        j,
        D,
        S,
        N,
        E,
        T,
        L,
        q,
        U = (0, a.c)(98),
        { renderSettings: R, category: O, accountId: $, profile: B } = e,
        G = null != R,
        F = (0, x.E)(),
        z = (0, i.Ul)(v.Ju),
        V = F || (z && G),
        W = (0, i.Ul)(d.chatGptAuthenticatedUserId$),
        Q = (0, c.zy)()
      U[0] !== B ? ((t = (0, h.bH)(B)), (U[0] = B), (U[1] = t)) : (t = U[1])
      let Y = t,
        K = Y ? (B.service_account_account_user_id ?? null) : null
      U[2] !== $ || U[3] !== B.id || U[4] !== K
        ? ((n = { accountId: $, dotId: B.id, serviceAccountId: K }), (U[2] = $), (U[3] = B.id), (U[4] = K), (U[5] = n))
        : (n = U[5])
      let X = n
      U[6] !== V ? ((r = { enabled: V }), (U[6] = V), (U[7] = r)) : (r = U[7])
      let { error: ee, refetch: en } = (0, i._U)(I.N6, X, r)
      U[8] !== V ? ((p = { enabled: V }), (U[8] = V), (U[9] = p)) : (p = U[9])
      let el = (0, i._U)(y.Jb, X, p),
        ea = (0, i._U)(!!V && k.k, X)
      if (U[10] !== $ || U[11] !== Q.state || U[12] !== B.id || U[13] !== W) {
        let e = (0, _.i7)(Q.state)
        ;((g = null != e && (0, u.s)(e, { accountId: $, userId: W }) && e.dotId === B.id),
          (U[10] = $),
          (U[11] = Q.state),
          (U[12] = B.id),
          (U[13] = W),
          (U[14] = g))
      } else g = U[14]
      let ei = g
      if (
        (U[15] !== V || U[16] !== en || U[17] !== ei
          ? ((b = () => {
              V && ei && en()
            }),
            (U[15] = V),
            (U[16] = en),
            (U[17] = ei),
            (U[18] = b))
          : (b = U[18]),
        U[19] !== V || U[20] !== Q.key || U[21] !== en || U[22] !== ei
          ? ((C = [V, Q.key, en, ei]), (U[19] = V), (U[20] = Q.key), (U[21] = en), (U[22] = ei), (U[23] = C))
          : (C = U[23]),
        (0, o.useEffect)(b, C),
        !ea || (null != X.serviceAccountId && ea.connectionsPending))
      ) {
        let e, t, n, a
        ;(U[24] !== ee || U[25] !== en
          ? ((e = null == ee ? void 0 : () => void en()), (U[24] = ee), (U[25] = en), (U[26] = e))
          : (e = U[26]),
          U[27] !== ee
            ? ((t = null != ee ? (0, l.jsx)(s.A, { ...J }) : (0, l.jsx)(m.y, { as: "span" })),
              (U[27] = ee),
              (U[28] = t))
            : (t = U[28]),
          U[29] !== G || U[30] !== t || U[31] !== e
            ? ((n = (0, l.jsx)(et, { settings: G, onRetry: e, children: t })),
              (U[29] = G),
              (U[30] = t),
              (U[31] = e),
              (U[32] = n))
            : (n = U[32]))
        let i = n
        return (
          U[33] !== R || U[34] !== i ? ((a = R?.(i) ?? i), (U[33] = R), (U[34] = i), (U[35] = a)) : (a = U[35]),
          a
        )
      }
      let { inventory: eo } = ea
      U[36] !== O ? ((A = (e) => (0, w.hC)(O, e)), (U[36] = O), (U[37] = A)) : (A = U[37])
      let er = A
      U[38] !== eo || U[39] !== O || U[40] !== er
        ? ((M =
            null == O
              ? eo
              : {
                  ...eo,
                  listings: eo.listings.filter((e) => er(e.connectorId) || e.requiredAppIds?.some(er)),
                  connections: { ...eo.connections, items: eo.connections.items.filter((e) => er(e.connectorId)) },
                  workspaceConnections: eo.workspaceConnections?.filter((e) => er(e.connectorId)),
                }),
          (U[38] = eo),
          (U[39] = O),
          (U[40] = er),
          (U[41] = M))
        : (M = U[41])
      let es = M,
        ec = es.listings.length > 0 || es.connections.items.length > 0,
        ed = null != X.serviceAccountId && !es.directConnectionsAvailable
      U[42] !== el.error || U[43] !== X.serviceAccountId
        ? ((P = null != el.error && (null != X.serviceAccountId || !(0, f.BB)(el.error))),
          (U[42] = el.error),
          (U[43] = X.serviceAccountId),
          (U[44] = P))
        : (P = U[44])
      let eu = P
      U[45] !== Y ||
      U[46] !== O ||
      U[47] !== es ||
      U[48] !== B ||
      U[49] !== G ||
      U[50] !== X ||
      U[51] !== W ||
      U[52] !== ea.connectionsLoaded ||
      U[53] !== ea.unconnectedDefaults
        ? ((j = Y
            ? (0, l.jsx)(
                Z,
                {
                  headerButton: G,
                  category: O,
                  target: X,
                  profile: B,
                  inventory: es,
                  connectionsLoaded: ea.connectionsLoaded,
                  unconnectedDefaults: ea.unconnectedDefaults,
                },
                W,
              )
            : null),
          (U[45] = Y),
          (U[46] = O),
          (U[47] = es),
          (U[48] = B),
          (U[49] = G),
          (U[50] = X),
          (U[51] = W),
          (U[52] = ea.connectionsLoaded),
          (U[53] = ea.unconnectedDefaults),
          (U[54] = j))
        : (j = U[54])
      let ep = j,
        eg = `list:${W}`
      ;(U[55] !== Y ||
      U[56] !== es ||
      U[57] !== G ||
      U[58] !== eg ||
      U[59] !== X ||
      U[60] !== ea.connectionsLoaded ||
      U[61] !== ea.unavailableShareIds
        ? ((D = (0, l.jsx)(
            H,
            {
              target: X,
              inventory: es,
              canManage: Y,
              settingsRows: G,
              connectionsLoaded: ea.connectionsLoaded,
              unavailableShareIds: ea.unavailableShareIds,
            },
            eg,
          )),
          (U[55] = Y),
          (U[56] = es),
          (U[57] = G),
          (U[58] = eg),
          (U[59] = X),
          (U[60] = ea.connectionsLoaded),
          (U[61] = ea.unavailableShareIds),
          (U[62] = D))
        : (D = U[62]),
        U[63] !== ed ||
        U[64] !== ee ||
        U[65] !== ec ||
        U[66] !== es.workspaceConnections ||
        U[67] !== G ||
        U[68] !== eu ||
        U[69] !== ea.connectionsPending ||
        U[70] !== ea.hasUnresolvedInstalls ||
        U[71] !== ea.retries
          ? ((S =
              ec ||
              ea.hasUnresolvedInstalls ||
              null != ee ||
              ed ||
              eu ||
              ea.connectionsPending ||
              0 !== ea.retries.size ||
              null == es.workspaceConnections
                ? null
                : (0, l.jsx)(et, {
                    settings: G,
                    children: (0, l.jsx)(s.A, {
                      id: "sharedDot.profile.noPluginsAdded",
                      defaultMessage: "No plugins added",
                    }),
                  })),
            (U[63] = ed),
            (U[64] = ee),
            (U[65] = ec),
            (U[66] = es.workspaceConnections),
            (U[67] = G),
            (U[68] = eu),
            (U[69] = ea.connectionsPending),
            (U[70] = ea.hasUnresolvedInstalls),
            (U[71] = ea.retries),
            (U[72] = S))
          : (S = U[72]),
        U[73] !== ee || U[74] !== en || U[75] !== G
          ? ((N =
              null != ee &&
              (0, l.jsx)(et, { settings: G, onRetry: () => void en(), children: (0, l.jsx)(s.A, { ...J }) })),
            (U[73] = ee),
            (U[74] = en),
            (U[75] = G),
            (U[76] = N))
          : (N = U[76]),
        U[77] !== ed || U[78] !== en || U[79] !== G || U[80] !== el || U[81] !== eu || U[82] !== ea.retries
          ? ((E =
              ed || eu || ea.retries.size > 0
                ? (0, l.jsx)(et, {
                    settings: G,
                    onRetry: () => {
                      for (let e of ea.retries) e()
                      ;(ed && en(), eu && el.refetch())
                    },
                    children: (0, l.jsx)(s.A, {
                      id: "sharedDot.profile.connectionsLoadError",
                      defaultMessage: "Couldn\u2019t load connected accounts. Retry",
                    }),
                  })
                : null),
            (U[77] = ed),
            (U[78] = en),
            (U[79] = G),
            (U[80] = el),
            (U[81] = eu),
            (U[82] = ea.retries),
            (U[83] = E))
          : (E = U[83]),
        U[84] !== es.workspaceConnections || U[85] !== en || U[86] !== G
          ? ((T =
              null == es.workspaceConnections
                ? (0, l.jsx)(et, {
                    settings: G,
                    onRetry: () => void en(),
                    children: (0, l.jsx)(s.A, {
                      id: "sharedDot.profile.workspaceConnectionsInventoryError",
                      defaultMessage: "Couldn\u2019t load workspace connections. Retry",
                    }),
                  })
                : null),
            (U[84] = es.workspaceConnections),
            (U[85] = en),
            (U[86] = G),
            (U[87] = T))
          : (T = U[87]),
        U[88] !== D || U[89] !== S || U[90] !== N || U[91] !== E || U[92] !== T
          ? ((L = (0, l.jsxs)(l.Fragment, { children: [D, S, N, E, T] })),
            (U[88] = D),
            (U[89] = S),
            (U[90] = N),
            (U[91] = E),
            (U[92] = T),
            (U[93] = L))
          : (L = U[93]))
      let em = L
      return (
        U[94] !== ep || U[95] !== R || U[96] !== em
          ? ((q = R?.(em, ep) ?? (0, l.jsxs)(l.Fragment, { children: [ep, em] })),
            (U[94] = ep),
            (U[95] = R),
            (U[96] = em),
            (U[97] = q))
          : (q = U[97]),
        q
      )
    }
    function et(e) {
      let t,
        n = (0, a.c)(6),
        { settings: i, children: o, onRetry: r } = e
      if (i) {
        let e
        return (
          n[0] !== o || n[1] !== r
            ? ((e =
                null == r
                  ? (0, l.jsx)(b.ic, { label: (0, l.jsx)(b.kf, { children: o }), control: null })
                  : (0, l.jsx)(b.kG, { label: o, onClick: r, edgeRounding: "surface" })),
              (n[0] = o),
              (n[1] = r),
              (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      return (
        n[3] !== o || n[4] !== r
          ? ((t = (0, l.jsx)(x.x.Item, {
              tone: "muted",
              children:
                null == r
                  ? (0, l.jsx)(x.x.ItemLabel, { children: o })
                  : (0, l.jsx)(p.$, { color: "ghost", size: "toolbar", onClick: r, children: o }),
            })),
            (n[3] = o),
            (n[4] = r),
            (n[5] = t))
          : (t = n[5]),
        t
      )
    }
  },
  p3CQ(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      i = n("fo2r"),
      o = n("AApV"),
      r = n("QcW8"),
      s = n("DV3c"),
      c = n("pfwK"),
      d = n("Uz94"),
      u = n("rkZ2")
    n.d(
      t,
      {},
      {
        OrbitMessagingSidePanel: function (e) {
          let t,
            n,
            p,
            g = (0, a.c)(20),
            { locator: m, hasCallPanel: f, isProfileOpen: h, onProfileClose: v, callDockTarget: y } = e,
            I = (0, u.Y_)(),
            k = (0, i.Ul)(r.kF),
            [b, x] = (0, o.useState)(null),
            _ = h || "closed" !== I,
            w = h && !k,
            C = !h,
            A = !h,
            M = h ? "80%" : void 0,
            P = k || (!h && !f)
          return (
            g[0] !== y || g[1] !== b || g[2] !== f || g[3] !== m || g[4] !== w
              ? ((t = f ? (0, l.jsx)(c.i, { locator: m, dockTarget: y, embeddedSlot: w ? b : void 0 }) : null),
                (g[0] = y),
                (g[1] = b),
                (g[2] = f),
                (g[3] = m),
                (g[4] = w),
                (g[5] = t))
              : (t = g[5]),
            g[6] !== f || g[7] !== _ || g[8] !== m || g[9] !== v || g[10] !== w
              ? ((n = _
                  ? (0, l.jsx)(d.o, {
                      conversationId: m.conversationId,
                      isHidden: !w,
                      callControlsSlot: f ? (0, l.jsx)("div", { ref: x }) : void 0,
                      onClose: (e) => {
                        w && v(e)
                      },
                    })
                  : null),
                (g[6] = f),
                (g[7] = _),
                (g[8] = m),
                (g[9] = v),
                (g[10] = w),
                (g[11] = n))
              : (n = g[11]),
            g[12] !== h || g[13] !== C || g[14] !== A || g[15] !== M || g[16] !== P || g[17] !== t || g[18] !== n
              ? ((p = (0, l.jsxs)(s.x.Root, {
                  animateOnExit: C,
                  animateOnMount: A,
                  fillHeight: h,
                  maxHeight: M,
                  reserveToolbarSpace: h,
                  shouldHideInlineImmediately: P,
                  shouldShow: !0,
                  children: [t, n],
                })),
                (g[12] = h),
                (g[13] = C),
                (g[14] = A),
                (g[15] = M),
                (g[16] = P),
                (g[17] = t),
                (g[18] = n),
                (g[19] = p))
              : (p = g[19]),
            p
          )
        },
        OrbitProfilePopoverContent: function (e) {
          let t,
            n = (0, a.c)(3),
            { conversationId: i, onClose: o } = e
          return (
            n[0] !== i || n[1] !== o
              ? ((t = (0, l.jsx)(s.x.PopoverContent, {
                  isPIPObstacle: !0,
                  children: (0, l.jsx)(d.o, { conversationId: i, onClose: o }),
                })),
                (n[0] = i),
                (n[1] = o),
                (n[2] = t))
              : (t = n[2]),
            t
          )
        },
      },
    )
  },
  pfwK(e, t, n) {
    n.d(t, { i: () => H })
    var l = n("alUj"),
      a = n("niyd"),
      i = n("JyQW")
    let o = (0, n("xvF4").a)({
      name: "microphone-slash-fill-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.251831, y: 1.209961, width: 15.496704, height: 17.74707 },
        visualBounds: { x: 2.251831, y: 1.209961, width: 15.496704, height: 17.74707 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.251831, y: 1.209961, width: 15.496704, height: 17.74707 },
        center: { x: 10.000183, y: 10.083496 },
        insets: { top: 1.209961, right: 2.251465, bottom: 1.042969, left: 2.251831 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000183, y: 10.083496 },
          foreground: { x: 10.000183, y: 10.083496 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M2.45313 2.45313c0.25-0.26563 0.67187-0.26563 0.9375 0l14.15625 14.15625c0.26562 0.26562 0.26562 0.6875 0 0.9375-0.25 0.26562-0.67188 0.26562-0.9375 0l-2.51563-2.51563c-1 0.67188-2.17187 1.10938-3.42187 1.23438v2.03125c0 0.35937-0.29688 0.65625-0.67188 0.65625-0.35937 0-0.65625-0.29688-0.65625-0.65625v-2.03125c-2.79687-0.25-5.14062-2.0625-6.14062-4.5625-0.14063-0.34375 0.03125-0.71875 0.35937-0.85938 0.34375-0.14062 0.73438 0.03125 0.875 0.35938 0.89063 2.20312 3.04688 3.75 5.5625 3.75 1.14063 0 2.21875-0.3125 3.125-0.875l-1.5-1.5c-0.48437 0.20312-1.07812 0.35937-1.64062 0.35937-2.1875 0-3.98438-1.76562-3.98438-3.95312v-2.04688l-3.54687-3.54687c-0.26563-0.26563-0.26563-0.6875 0-0.9375z" fill="currentColor"/> <path d="M15.5625 11.20313c0.14063-0.32813 0.53125-0.5 0.875-0.35938 0.32813 0.14063 0.5 0.51563 0.35938 0.85938-0.04688 0.14062-0.10938 0.26562-0.17188 0.40625-0.15625 0.32812-0.5625 0.46875-0.89062 0.3125-0.32813-0.17188-0.46875-0.5625-0.3125-0.89063 0.04687-0.10937 0.09375-0.21875 0.14062-0.32812z" fill="currentColor"/> <path d="M10.07813 1.20313c2.15625 0 3.92187 1.73437 3.92187 3.875v4.57812l-7.07812-6.96875 0.53125-0.46875c0.6875-0.625 1.625-1.01562 2.625-1.01562z" fill="currentColor"/>',
      ],
    })
    var r = n("on57"),
      s = n("fo2r"),
      c = n("AApV"),
      d = n("VsZQ"),
      u = n("Uokk"),
      p = n("ygO2"),
      g = n("rsCP"),
      m = n("HOLv"),
      f = n("SGsN"),
      h = n("m22M"),
      v = n("OWtl"),
      y = n("jTFC"),
      I = n("TMjP"),
      k = n("tILS"),
      b = n("kCJ5"),
      x = n("LQE8"),
      _ = n("nucZ"),
      w = n("Vzyk"),
      C = n.n(w),
      A = n("SZCv"),
      M = n.n(A),
      P = n("ho10"),
      j = n("ZZ6D"),
      D = n("wD9O"),
      S = n("i7gm"),
      N = n("T1PX"),
      E = n("DV3c"),
      T = n("V8uZ")
    function L(e) {
      let t,
        n,
        i,
        o,
        s,
        u,
        p,
        g,
        m,
        f,
        h,
        v,
        y,
        I,
        w,
        A,
        L,
        q = (0, a.c)(96),
        { children: U, dockTarget: R, embeddedSlot: O } = e,
        $ = (0, d.A)(),
        B = U.type,
        G = (0, D.dz)(),
        F = (0, j.a)().left > 0,
        H = (0, N.I)(),
        z = (0, E.E)(),
        V = (0, b.d)(1),
        W = (0, c.useRef)(!1),
        Q = void 0 !== O
      q[0] !== Q ? ((t = { requested: Q, ready: !0 }), (q[0] = Q), (q[1] = t)) : (t = q[1])
      let [Y, K] = (0, c.useState)(t)
      Y.requested !== Q && K({ requested: Q, ready: !Q || R?.isDocked === !0 || H || !z })
      let Z = Q && !Y.ready && !H,
        J = (Z ? null : O) ?? (R?.isDocked ? R.slot : null),
        X = null != J,
        [ee, et] = (0, c.useState)(null),
        [en, el] = (0, c.useState)(null),
        ea = (0, c.useRef)(null),
        ei = (0, c.useRef)(null),
        eo = (0, c.useRef)(null),
        er = (0, c.useRef)(null),
        es = (0, c.useRef)(null),
        [ec, ed] = (0, c.useState)(null),
        [eu, ep] = (0, c.useState)(null),
        eg = (0, c.useRef)(null)
      q[2] !== eu || q[3] !== ec
        ? ((n =
            null != ec && null != eu
              ? { x: ec.x * eu.travel.x, y: ec.y * eu.travel.y }
              : (eu?.anchor ?? { x: 0, y: 0 })),
          (q[2] = eu),
          (q[3] = ec),
          (q[4] = n))
        : (n = q[4])
      let em = n
      q[5] !== ee || q[6] !== en || q[7] !== X || q[8] !== eu || q[9] !== G
        ? ((i = () => {
            let e = ea.current,
              t = ei.current
            if (null == ee || null == en || null == e || null == t || 0 === ee.offsetWidth) return
            let n = ee.getBoundingClientRect(),
              l = en.getBoundingClientRect(),
              a = Math.min(ee.offsetWidth, en.clientWidth),
              i = X && null != eu ? eu.height : e.offsetHeight,
              o = { x: Math.max(0, en.clientWidth - a), y: Math.max(0, en.clientHeight - i) },
              r = {
                anchor: { x: C()((n.left - l.left) / G, 0, o.x), y: C()((n.top - l.top) / G, 0, o.y) },
                width: a,
                height: i,
                overflowing: !X && t.scrollHeight > en.clientHeight,
                travel: o,
              }
            ep((e) => (M()(e, r) ? e : r))
          }),
          (q[5] = ee),
          (q[6] = en),
          (q[7] = X),
          (q[8] = eu),
          (q[9] = G),
          (q[10] = i))
        : (i = q[10])
      let ef = (0, c.useEffectEvent)(i)
      ;(q[11] !== ee || q[12] !== en || q[13] !== z || q[14] !== ef
        ? ((o = () => {
            let e = ea.current
            if (!z || null == ee || null == en || null == e) return
            let t = (0, k.ll)(ee, e, ef),
              n = new ResizeObserver(ef)
            return (
              n.observe(en),
              () => {
                ;(t(), n.disconnect())
              }
            )
          }),
          (q[11] = ee),
          (q[12] = en),
          (q[13] = z),
          (q[14] = ef),
          (q[15] = o))
        : (o = q[15]),
        q[16] !== ee || q[17] !== en || q[18] !== J || q[19] !== z || q[20] !== G
          ? ((s = [ee, en, z, J, G]), (q[16] = ee), (q[17] = en), (q[18] = J), (q[19] = z), (q[20] = G), (q[21] = s))
          : (s = q[21]),
        (0, c.useLayoutEffect)(o, s),
        q[22] !== R?.previewScale || q[23] !== R?.previewScale.jump || q[24] !== V
          ? ((u = () => () => {
              ;((eg.current = null), er.current?.(), (W.current = !1), V.jump(1), R?.previewScale.jump(1))
            }),
            (q[22] = R?.previewScale),
            (q[23] = R?.previewScale.jump),
            (q[24] = V),
            (q[25] = u))
          : (u = q[25]))
      let eh = R?.surface,
        ev = R?.previewScale
      ;(q[26] !== O || q[27] !== z || q[28] !== V || q[29] !== H || q[30] !== eh || q[31] !== ev || q[32] !== G
        ? ((p = [z, O, eh, G, H, V, ev]),
          (q[26] = O),
          (q[27] = z),
          (q[28] = V),
          (q[29] = H),
          (q[30] = eh),
          (q[31] = ev),
          (q[32] = G),
          (q[33] = p))
        : (p = q[33]),
        (0, c.useLayoutEffect)(u, p),
        q[34] !== J || q[35] !== H || q[36] !== F || q[37] !== G
          ? ((g = () => {
              let e = eo.current
              ;(es.current?.focus({ preventScroll: !0 }), (es.current = null), (eo.current = null))
              let t = ei.current
              if (null == e || null == t || H) return
              let n = t.getBoundingClientRect()
              if (0 === n.width || 0 === n.height) return
              let l = (0, x.i)(
                  t,
                  {
                    transform: [
                      `translate(${(e.left - n.left) / G}px, ${(e.top - n.top) / G}px) scale(${e.width / n.width}, ${e.height / n.height})`,
                      "translate(0px, 0px) scale(1, 1)",
                    ],
                  },
                  F && null == J && n.top < e.top ? { ...T.Ft, damping: 2 * Math.sqrt(T.Ft.stiffness) } : T.Ft,
                ),
                a = () => {
                  ;(l.stop(), (t.style.transform = ""))
                }
              return ((er.current = a), a)
            }),
            (q[34] = J),
            (q[35] = H),
            (q[36] = F),
            (q[37] = G),
            (q[38] = g))
          : (g = q[38]),
        q[39] !== J || q[40] !== em.x || q[41] !== em.y || q[42] !== ec || q[43] !== H || q[44] !== F || q[45] !== G
          ? ((m = [J, ec, em.x, em.y, H, F, G]),
            (q[39] = J),
            (q[40] = em.x),
            (q[41] = em.y),
            (q[42] = ec),
            (q[43] = H),
            (q[44] = F),
            (q[45] = G),
            (q[46] = m))
          : (m = q[46]),
        (0, c.useLayoutEffect)(g, m),
        q[47] !== eu || q[48] !== ec?.x || q[49] !== ec?.y
          ? ((f = (e, t) => {
              if (null == eu) return
              let n = {
                x: 0 === eu.travel.x ? (ec?.x ?? 0) : C()(e.x / eu.travel.x, 0, 1),
                y: 0 === eu.travel.y ? (ec?.y ?? 0) : C()(e.y / eu.travel.y, 0, 1),
              }
              ed(void 0 !== t && t ? { x: Math.round(n.x), y: Math.round(n.y) } : n)
            }),
            (q[47] = eu),
            (q[48] = ec?.x),
            (q[49] = ec?.y),
            (q[50] = f))
          : (f = q[50]))
      let ey = f
      q[51] !== R?.surface || q[52] !== R?.surface.getBoundingClientRect
        ? ((h = (e) => {
            let t = R?.surface.getBoundingClientRect()
            return (
              null != t && e.clientX >= t.left && e.clientX <= t.right && e.clientY >= t.top && e.clientY <= t.bottom
            )
          }),
          (q[51] = R?.surface),
          (q[52] = R?.surface.getBoundingClientRect),
          (q[53] = h))
        : (h = q[53])
      let eI = h
      q[54] !== R || q[55] !== eI || q[56] !== ey || q[57] !== V || q[58] !== G
        ? ((v = (e) => {
            let t = eg.current
            null != t &&
              t.pointerId === e.pointerId &&
              ((eo.current = ei.current?.getBoundingClientRect() ?? null),
              (W.current = !1),
              V.jump(1),
              R?.previewScale.jump(1),
              "pointerup" === e.type && t.moved
                ? (ey({ x: t.offset.x + (e.clientX - t.start.x) / G, y: t.offset.y + (e.clientY - t.start.y) / G }, !0),
                  t.canDock && eI(e) && ((es.current = t.captureElement), R?.onDockChange(!0)))
                : (ed(t.position), t.wasDocked && ((es.current = t.captureElement), R?.onDockChange(!0))),
              (eg.current = null),
              t.captureElement.hasPointerCapture(e.pointerId) && t.captureElement.releasePointerCapture(e.pointerId))
          }),
          (q[54] = R),
          (q[55] = eI),
          (q[56] = ey),
          (q[57] = V),
          (q[58] = G),
          (q[59] = v))
        : (v = q[59])
      let ek = v
      q[60] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = (e) => {
            null != e && et(e)
          }),
          (q[60] = y))
        : (y = q[60])
      let eb = X ? 0 : eu?.height
      return (
        q[61] !== eb ? ((I = { height: eb }), (q[61] = eb), (q[62] = I)) : (I = q[62]),
        q[63] !== R || q[64] !== eI || q[65] !== ey || q[66] !== V || q[67] !== H || q[68] !== G
          ? ((w = (e) => {
              let t = eg.current
              if (
                null == t ||
                t.pointerId !== e.pointerId ||
                (!t.moved && Math.hypot(e.clientX - t.start.x, e.clientY - t.start.y) / G < 4)
              )
                return
              t.moved = !0
              let n = eI(e)
              n || (t.canDock = !0)
              let l = t.canDock && n
              if (l !== W.current) {
                W.current = l
                let e = H ? { duration: 0 } : T.Ft,
                  t = l ? { panel: 0.9, target: 1.05 } : { panel: 1, target: 1 }
                ;((0, x.i)(V, t.panel, e), null != R && (0, x.i)(R.previewScale, t.target, e))
              }
              ey({ x: t.offset.x + (e.clientX - t.start.x) / G, y: t.offset.y + (e.clientY - t.start.y) / G })
            }),
            (q[63] = R),
            (q[64] = eI),
            (q[65] = ey),
            (q[66] = V),
            (q[67] = H),
            (q[68] = G),
            (q[69] = w))
          : (w = q[69]),
        q[70] !== B ||
        q[71] !== ee ||
        q[72] !== en ||
        q[73] !== U.key ||
        q[74] !== U.props ||
        q[75] !== J ||
        q[76] !== R ||
        q[77] !== $ ||
        q[78] !== X ||
        q[79] !== Z ||
        q[80] !== z ||
        q[81] !== eu ||
        q[82] !== ey ||
        q[83] !== em ||
        q[84] !== ec ||
        q[85] !== V ||
        q[86] !== H ||
        q[87] !== Q ||
        q[88] !== G
          ? ((A =
              null != ee &&
              (0, l.jsx)(S.s, {
                container: ee.ownerDocument.body,
                children: (0, l.jsx)("div", {
                  ref: (e) => {
                    null != e && el(e)
                  },
                  className: (0, r.A)(
                    "pointer-events-none fixed inset-4 z-40 desktop:top-toolbar",
                    (!z || null == eu) && "invisible",
                  ),
                  style: { zoom: G },
                  inert: !z,
                  children:
                    null != en &&
                    (0, l.jsx)(S.s, {
                      container: J ?? en,
                      children: (0, l.jsx)("div", {
                        ref: ea,
                        className: (0, r.A)("pointer-events-auto relative max-h-full max-w-full", {
                          invisible: !z,
                          "overflow-y-auto": !X && eu?.overflowing,
                        }),
                        "data-pip-obstacle": z && !X ? "orbit-call" : void 0,
                        inert: !z || Z,
                        "aria-hidden": Z,
                        style: {
                          width: X ? void 0 : eu?.width,
                          transform: X ? void 0 : `translate(${em.x}px, ${em.y}px)`,
                        },
                        children: (0, l.jsx)(_.P.div, {
                          initial: !1,
                          animate: Z ? { scale: 0.9, opacity: 0 } : { scale: 1, opacity: 1 },
                          transition: { duration: 0.15 * !H, ease: T.Wu },
                          onAnimationComplete: () => {
                            Z && K({ requested: Q, ready: !0 })
                          },
                          children: (0, l.jsx)(_.P.div, {
                            style: { scale: X ? 1 : V },
                            children: (0, l.jsx)("div", {
                              ref: ei,
                              className: "origin-top-left",
                              children: (0, l.jsx)(
                                B,
                                {
                                  ...U.props,
                                  name: R?.isDocked && !Q ? R.name : U.props.name,
                                  docked: X,
                                  controlsOnly: Q && !Z,
                                  dragHandleProps: Q
                                    ? void 0
                                    : {
                                        role: "button",
                                        tabIndex: 0,
                                        "aria-label": $.formatMessage({
                                          id: "orbit.voiceCall.movePanel",
                                          defaultMessage: "Move call controls",
                                        }),
                                        "aria-description": $.formatMessage({
                                          id: "orbit.voiceCall.movePanelHelp",
                                          defaultMessage:
                                            "Drag to a corner or onto the profile. Use arrow keys to move to a corner. Press Home to reset the position",
                                        }),
                                        onPointerDown: (e) => {
                                          let t = ea.current
                                          if (!e.isPrimary || 0 !== e.button || null == eu || null == t || null == en)
                                            return
                                          ;(e.preventDefault(), e.currentTarget.focus())
                                          let n = ei.current?.getBoundingClientRect() ?? t.getBoundingClientRect(),
                                            l = en.getBoundingClientRect()
                                          ;(er.current?.(), (eo.current = null))
                                          let a = { x: (n.left - l.left) / G, y: (n.top - l.top) / G }
                                          ;(ey(a),
                                            (eg.current = {
                                              pointerId: e.pointerId,
                                              start: { x: e.clientX, y: e.clientY },
                                              offset: a,
                                              position: ec,
                                              moved: !1,
                                              wasDocked: X,
                                              canDock: !X,
                                              captureElement: e.currentTarget,
                                            }),
                                            X &&
                                              ((0, P.flushSync)(() => R?.onDockChange(!1)),
                                              e.currentTarget.focus({ preventScroll: !0 })),
                                            e.currentTarget.setPointerCapture(e.pointerId))
                                        },
                                        onKeyDown: (e) => {
                                          let t = ei.current?.getBoundingClientRect() ?? null
                                          switch (e.key) {
                                            case "ArrowLeft":
                                              ey({ ...em, x: 0 }, !0)
                                              break
                                            case "ArrowRight":
                                              ey({ ...em, x: eu?.travel.x ?? 0 }, !0)
                                              break
                                            case "ArrowUp":
                                              ey({ ...em, y: 0 }, !0)
                                              break
                                            case "ArrowDown":
                                              ey({ ...em, y: eu?.travel.y ?? 0 }, !0)
                                              break
                                            case "Home":
                                              if (null == ec && !X) {
                                                ;(e.preventDefault(), e.stopPropagation())
                                                return
                                              }
                                              ed(null)
                                              break
                                            case "Escape": {
                                              let e = eg.current
                                              if (null == e) return
                                              ;((W.current = !1),
                                                V.jump(1),
                                                R?.previewScale.jump(1),
                                                ed(e.position),
                                                e.wasDocked && ((es.current = e.captureElement), R?.onDockChange(!0)),
                                                (eg.current = null),
                                                e.captureElement.hasPointerCapture(e.pointerId) &&
                                                  e.captureElement.releasePointerCapture(e.pointerId))
                                              break
                                            }
                                            default:
                                              return
                                          }
                                          ;("Escape" !== e.key &&
                                            X &&
                                            ((es.current = e.currentTarget), R?.onDockChange(!1)),
                                            (eo.current = t),
                                            e.preventDefault(),
                                            e.stopPropagation())
                                        },
                                      },
                                },
                                U.key,
                              ),
                            }),
                          }),
                        }),
                      }),
                    }),
                }),
              })),
            (q[70] = B),
            (q[71] = ee),
            (q[72] = en),
            (q[73] = U.key),
            (q[74] = U.props),
            (q[75] = J),
            (q[76] = R),
            (q[77] = $),
            (q[78] = X),
            (q[79] = Z),
            (q[80] = z),
            (q[81] = eu),
            (q[82] = ey),
            (q[83] = em),
            (q[84] = ec),
            (q[85] = V),
            (q[86] = H),
            (q[87] = Q),
            (q[88] = G),
            (q[89] = A))
          : (A = q[89]),
        q[90] !== ek || q[91] !== Q || q[92] !== I || q[93] !== w || q[94] !== A
          ? ((L = (0, l.jsx)("div", {
              ref: y,
              className: "pointer-events-none shrink-0",
              hidden: Q,
              style: I,
              onPointerMove: w,
              onPointerUp: ek,
              onPointerCancel: ek,
              onLostPointerCapture: ek,
              children: A,
            })),
            (q[90] = ek),
            (q[91] = Q),
            (q[92] = I),
            (q[93] = w),
            (q[94] = A),
            (q[95] = L))
          : (L = q[95]),
        L
      )
    }
    function q(e) {
      let t,
        n,
        i,
        o,
        r,
        s,
        d,
        g,
        m,
        f,
        h = (0, a.c)(20),
        { onShown: v, onDismiss: y, onRetry: I, onOpenSettings: k } = e
      ;(h[0] !== v
        ? ((t = () => {
            v?.()
          }),
          (n = [v]),
          (h[0] = v),
          (h[1] = t),
          (h[2] = n))
        : ((t = h[1]), (n = h[2])),
        (0, c.useEffect)(t, n),
        h[3] !== k
          ? ((i = (0, l.jsx)("p", {
              className: "text-sm text-secondary",
              children:
                null != k
                  ? (0, l.jsx)(u.A, {
                      id: "orbit.voiceCall.microphonePermissionSettings",
                      defaultMessage: "Allow microphone access in system settings, then try again",
                    })
                  : (0, l.jsx)(u.A, {
                      id: "orbit.voiceCall.microphonePermissionManual",
                      defaultMessage: "Allow microphone access in your browser or system settings, then try again",
                    }),
            })),
            (o =
              null != k &&
              (0, l.jsx)(p.$, {
                color: "primary",
                size: "dialog",
                radius: "full",
                onClick: k,
                children: (0, l.jsx)(u.A, {
                  id: "realtimeVoice.launch.openMicrophoneSettings",
                  defaultMessage: "Open system settings",
                }),
              })),
            (h[3] = k),
            (h[4] = i),
            (h[5] = o))
          : ((i = h[4]), (o = h[5])))
      let b = null == I
      return (
        h[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)(u.A, { id: "realtimeVoice.launch.retry", defaultMessage: "Try again" })), (h[6] = r))
          : (r = h[6]),
        h[7] !== I || h[8] !== b
          ? ((s = (0, l.jsx)(p.$, {
              className: "flex-1 justify-center",
              color: "secondary",
              size: "dialog",
              radius: "full",
              disabled: b,
              onClick: I,
              children: r,
            })),
            (h[7] = I),
            (h[8] = b),
            (h[9] = s))
          : (s = h[9]),
        h[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, l.jsx)(u.A, { id: "orbit.voiceCall.dismissPermissionError", defaultMessage: "Dismiss" })),
            (h[10] = d))
          : (d = h[10]),
        h[11] !== y
          ? ((g = (0, l.jsx)(p.$, {
              className: "flex-1 justify-center",
              color: "secondary",
              size: "dialog",
              radius: "full",
              onClick: y,
              children: d,
            })),
            (h[11] = y),
            (h[12] = g))
          : (g = h[12]),
        h[13] !== s || h[14] !== g
          ? ((m = (0, l.jsxs)("div", { className: "flex items-center gap-2", children: [s, g] })),
            (h[13] = s),
            (h[14] = g),
            (h[15] = m))
          : (m = h[15]),
        h[16] !== m || h[17] !== i || h[18] !== o
          ? ((f = (0, l.jsxs)(l.Fragment, { children: [i, o, m] })), (h[16] = m), (h[17] = i), (h[18] = o), (h[19] = f))
          : (f = h[19]),
        f
      )
    }
    var U = (e) =>
        (0, l.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, l.jsx)("path", {
            d: "M19.5272 12.0709C19.5298 13.3002 18.5344 14.2954 17.3051 14.293L14.2053 14.2868C13.4087 14.2852 12.7625 13.6388 12.7607 12.8422L12.7586 12.1427C12.7581 11.87 12.7052 11.6782 12.6274 11.5378C12.5511 11.4 12.4302 11.2734 12.2345 11.1615C11.8162 10.9223 11.0991 10.7737 9.9744 10.7713C8.84935 10.769 8.13426 10.9152 7.71843 11.1518C7.52421 11.2623 7.40538 11.3873 7.33035 11.5233C7.25387 11.6621 7.20134 11.8526 7.20191 12.1255L7.2026 12.825C7.20417 13.6237 6.55743 14.2704 5.75869 14.2689L2.65888 14.2627C1.43165 14.2601 0.435172 13.2636 0.432602 12.0364V11.8541C0.428139 9.72327 1.62194 8.2775 3.40052 7.40704C5.1401 6.5557 7.4791 6.22313 9.97095 6.2283C12.6502 6.23399 14.9964 6.57466 16.6967 7.43811C17.5564 7.87473 18.2701 8.45489 18.7677 9.20933C19.2676 9.96753 19.5244 10.8636 19.5266 11.8879L19.5272 12.0709Z",
            fill: "currentColor",
          }),
        }),
      R = n("QT2E"),
      O = n("HUHI"),
      $ = n("mHH7"),
      B = n("pcVU"),
      G = n("NJmW")
    function F(e) {
      let t,
        n,
        i,
        o,
        r,
        c = (0, a.c)(14),
        { locator: p } = e,
        g = (0, d.A)()
      c[0] !== p ? ((t = { locator: p, hideWhileResponding: !1 }), (c[0] = p), (c[1] = t)) : (t = c[1])
      let m = (0, s._U)(B.l, t),
        f = m?.type === "tool" && "mcp" === m.tool.type
      c[2] !== f ? ((n = { enabled: f }), (c[2] = f), (c[3] = n)) : (n = c[3])
      let { data: h } = (0, s._U)(O.lb, p.hostId, n)
      if (null == m) {
        let e
        return (c[4] !== p ? ((e = (0, l.jsx)(G.I, { locator: p })), (c[4] = p), (c[5] = e)) : (e = c[5]), e)
      }
      c[6] !== m || c[7] !== g || c[8] !== h
        ? ((i = (0, $.i)({ intl: g, resolvedApps: h, status: m })), (c[6] = m), (c[7] = g), (c[8] = h), (c[9] = i))
        : (i = c[9])
      let v = i
      return (
        c[10] !== v?.label
          ? ((o =
              v?.label ?? (0, l.jsx)(u.A, { id: "restricted.orbit.voiceCall.thinking", defaultMessage: "Thinking" })),
            (c[10] = v?.label),
            (c[11] = o))
          : (o = c[11]),
        c[12] !== o
          ? ((r = (0, l.jsx)("span", { role: "status", children: o })), (c[12] = o), (c[13] = r))
          : (r = c[13]),
        r
      )
    }
    function H(e) {
      let t,
        n,
        i,
        o,
        r,
        u,
        p = (0, a.c)(24),
        { locator: g, dockTarget: m, embeddedSlot: k } = e,
        b = (0, s.gh)(v.u),
        x = (0, d.A)(),
        _ = (0, s._U)(R.SN, g),
        w = (0, s._U)(R.wi, g),
        [C, A] = (0, c.useOptimistic)(_?.microphoneMuted ?? !1),
        M = (0, s._U)(h.NE, g.conversationId),
        P = (0, s._U)(I.T, g.conversationId)
      if (null == _ && null == w) return null
      p[0] !== x || p[1] !== g || p[2] !== b || p[3] !== _
        ? ((t = async (e) => {
            try {
              ;("set-microphone-muted" === e.type && A(e.muted), await (0, R.gV)(b, g, e, _?.claimId))
            } catch {
              b.get(f.Id).danger(
                x.formatMessage({
                  id: "restricted.orbit.voiceCall.controlFailed",
                  defaultMessage: "Couldn\u2019t update the call. Please try again",
                }),
                { errorAnalytics: { toastId: "restricted.orbit.voiceCall.controlFailed" } },
              )
            }
          }),
          (p[0] = x),
          (p[1] = g),
          (p[2] = b),
          (p[3] = _),
          (p[4] = t))
        : (t = p[4])
      let j = t,
        D = P?.avatar ?? null
      ;(p[5] !== g.conversationId || p[6] !== D
        ? ((n = (0, l.jsx)(y.Xm, { className: "size-8", avatar: D, identity: g.conversationId })),
          (p[5] = g.conversationId),
          (p[6] = D),
          (p[7] = n))
        : (n = p[7]),
        p[8] !== g ? ((i = (0, l.jsx)(F, { locator: g })), (p[8] = g), (p[9] = i)) : (i = p[9]))
      let S = _?.phase
      return (
        p[10] !== j ? ((o = (e) => (0, c.startTransition)(() => j(e))), (p[10] = j), (p[11] = o)) : (o = p[11]),
        p[12] !== C || p[13] !== M || p[14] !== w || p[15] !== n || p[16] !== i || p[17] !== S || p[18] !== o
          ? ((r = (0, l.jsx)(z, {
              avatar: n,
              permissionError: w,
              name: M,
              status: i,
              phase: S,
              microphoneMuted: C,
              onControl: o,
            })),
            (p[12] = C),
            (p[13] = M),
            (p[14] = w),
            (p[15] = n),
            (p[16] = i),
            (p[17] = S),
            (p[18] = o),
            (p[19] = r))
          : (r = p[19]),
        p[20] !== m || p[21] !== k || p[22] !== r
          ? ((u = (0, l.jsx)(L, { dockTarget: m, embeddedSlot: k, children: r })),
            (p[20] = m),
            (p[21] = k),
            (p[22] = r),
            (p[23] = u))
          : (u = p[23]),
        u
      )
    }
    function z(e) {
      let t,
        n,
        s,
        f,
        h,
        v,
        y,
        I,
        k,
        b,
        x,
        _,
        w,
        C,
        A,
        M,
        P = (0, a.c)(58),
        {
          avatar: j,
          name: D,
          status: S,
          phase: N,
          microphoneMuted: E,
          onControl: T,
          permissionError: L,
          dragHandleProps: R,
          docked: O,
          controlsOnly: $,
        } = e,
        B = void 0 !== O && O,
        G = void 0 !== $ && $,
        F = (0, d.A)(),
        H = (0, c.useId)()
      P[0] !== F || P[1] !== E
        ? ((t = E
            ? F.formatMessage({ id: "restricted.orbit.voiceCall.unmuteMic", defaultMessage: "Unmute microphone" })
            : F.formatMessage({ id: "restricted.orbit.voiceCall.muteMic", defaultMessage: "Mute microphone" })),
          (P[0] = F),
          (P[1] = E),
          (P[2] = t))
        : (t = P[2])
      let z = t
      P[3] !== F
        ? ((n = F.formatMessage({ id: "restricted.orbit.voiceCall.hangUp", defaultMessage: "Hang up" })),
          (P[3] = F),
          (P[4] = n))
        : (n = P[4])
      let V = n,
        W = E ? "mediaSolid" : "secondary"
      B && !G && (W = "primary")
      let Q = S
      if (null != L) {
        let e
        ;(P[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(u.A, {
              id: "realtimeVoice.launch.microphonePermissionDeniedTitle",
              defaultMessage: "Microphone permission denied",
            })),
            (P[5] = e))
          : (e = P[5]),
          (Q = e))
      } else if ("starting" === N) {
        let e
        ;(P[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(u.A, { id: "restricted.orbit.voiceCall.calling", defaultMessage: "Calling\u2026" })),
            (P[6] = e))
          : (e = P[6]),
          (Q = e))
      }
      let Y = B ? void 0 : "dark"
      P[7] !== F
        ? ((s = F.formatMessage({ id: "restricted.orbit.voiceCall.controls", defaultMessage: "Call controls" })),
          (P[7] = F),
          (P[8] = s))
        : (s = P[8])
      let K = B && !G ? "min-w-32 gap-2" : "gap-3",
        Z = !B && "p-3"
      P[9] !== K || P[10] !== Z
        ? ((f = (0, r.A)("flex flex-col text-default select-none", K, Z)), (P[9] = K), (P[10] = Z), (P[11] = f))
        : (f = P[11])
      let J = G && null == L,
        X = null == R || B ? void 0 : H,
        ee = null != R && "no-drag cursor-grab touch-none active:cursor-grabbing"
      P[12] !== ee ? ((h = (0, r.A)("flex min-w-0 items-start gap-2", ee)), (P[12] = ee), (P[13] = h)) : (h = P[13])
      let et = B ? null : j,
        en = B && "text-center text-[16px] leading-5"
      ;(P[14] !== en ? ((v = (0, r.A)("truncate font-medium", en)), (P[14] = en), (P[15] = v)) : (v = P[15]),
        P[16] !== D || P[17] !== v
          ? ((y = (0, l.jsx)("div", { className: v, children: D })), (P[16] = D), (P[17] = v), (P[18] = y))
          : (y = P[18]))
      let el = B && null == L,
        ea = null == L && "truncate"
      P[19] !== ea ? ((I = (0, r.A)("text-secondary", ea)), (P[19] = ea), (P[20] = I)) : (I = P[20])
      let ei = null == L ? void 0 : "alert"
      return (
        P[21] !== Q || P[22] !== el || P[23] !== I || P[24] !== ei
          ? ((k = (0, l.jsx)("div", { hidden: el, className: I, role: ei, children: Q })),
            (P[21] = Q),
            (P[22] = el),
            (P[23] = I),
            (P[24] = ei),
            (P[25] = k))
          : (k = P[25]),
        P[26] !== R
          ? ((b = null != R && (0, l.jsx)("span", { className: "sr-only", children: R["aria-description"] })),
            (P[26] = R),
            (P[27] = b))
          : (b = P[27]),
        P[28] !== H || P[29] !== y || P[30] !== k || P[31] !== b
          ? ((x = (0, l.jsxs)("div", {
              id: H,
              className: "flex min-w-0 flex-1 flex-col text-start text-sm",
              children: [y, k, b],
            })),
            (P[28] = H),
            (P[29] = y),
            (P[30] = k),
            (P[31] = b),
            (P[32] = x))
          : (x = P[32]),
        P[33] !== R || P[34] !== J || P[35] !== X || P[36] !== h || P[37] !== et || P[38] !== x
          ? ((_ = (0, l.jsxs)("div", { ...R, hidden: J, "aria-describedby": X, className: h, children: [et, x] })),
            (P[33] = R),
            (P[34] = J),
            (P[35] = X),
            (P[36] = h),
            (P[37] = et),
            (P[38] = x),
            (P[39] = _))
          : (_ = P[39]),
        P[40] !== V || P[41] !== W || P[42] !== z || P[43] !== E || P[44] !== T || P[45] !== L
          ? ((w =
              null != L
                ? (0, l.jsx)(q, { ...L })
                : (0, l.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      (0, l.jsx)(i.m, {
                        content: z,
                        children: (0, l.jsx)(p.$, {
                          className: "flex-1 justify-center",
                          size: "dialog",
                          color: W,
                          radius: "full",
                          "aria-label": z,
                          "aria-pressed": E,
                          onClick: () => T({ type: "set-microphone-muted", muted: !E }),
                          children: (0, l.jsx)(m.I, {
                            asset: o,
                            className: E ? "text-(--color-background-danger-solid)" : void 0,
                          }),
                        }),
                      }),
                      (0, l.jsx)(i.m, {
                        content: V,
                        children: (0, l.jsx)(p.$, {
                          className: "flex-1 justify-center",
                          size: "dialog",
                          color: "dangerSolid",
                          radius: "full",
                          "aria-label": V,
                          onClick: () => T({ type: "stop" }),
                          children: (0, l.jsx)(U, { "aria-hidden": "true" }),
                        }),
                      }),
                    ],
                  })),
            (P[40] = V),
            (P[41] = W),
            (P[42] = z),
            (P[43] = E),
            (P[44] = T),
            (P[45] = L),
            (P[46] = w))
          : (w = P[46]),
        P[47] !== _ || P[48] !== w || P[49] !== f
          ? ((C = (0, l.jsxs)("div", { className: f, children: [_, w] })),
            (P[47] = _),
            (P[48] = w),
            (P[49] = f),
            (P[50] = C))
          : (C = P[50]),
        P[51] !== B || P[52] !== C || P[53] !== s
          ? ((A = (0, l.jsx)(g.kW, { unstyled: B, variant: "island", role: "region", "aria-label": s, children: C })),
            (P[51] = B),
            (P[52] = C),
            (P[53] = s),
            (P[54] = A))
          : (A = P[54]),
        P[55] !== A || P[56] !== Y
          ? ((M = (0, l.jsx)("div", { className: "shrink-0", "data-theme": Y, children: A })),
            (P[55] = A),
            (P[56] = Y),
            (P[57] = M))
          : (M = P[57]),
        M
      )
    }
  },
  i6ck(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      i = n("Uokk")
    n.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            n,
            o = (0, a.c)(5),
            { source: r, adminLabel: s } = e
          if ("IMPLICIT_CANONICAL_APP" === r) {
            let e
            return (
              o[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, l.jsx)(i.A, {
                    id: "plugins.requiredByChatGPT.actionLabel",
                    defaultMessage: "Required by ChatGPT",
                  })),
                  (o[0] = e))
                : (e = o[0]),
              e
            )
          }
          return (
            o[1] !== s
              ? ((t =
                  s ??
                  (0, l.jsx)(i.A, {
                    id: "plugins.installedByDefault.actionLabel",
                    defaultMessage: "Installed by admin",
                  })),
                (o[1] = s),
                (o[2] = t))
              : (t = o[2]),
            o[3] !== t ? ((n = (0, l.jsx)(l.Fragment, { children: t })), (o[3] = t), (o[4] = n)) : (n = o[4]),
            n
          )
        },
      },
    )
  },
  qr1N(e, t, n) {
    var l = n("CpsU"),
      a = n.n(l),
      i = n("hOO0"),
      o = n("IVVU"),
      r = n("Y6Vd"),
      s = n("NnK8")
    function c({ plugin: e, plugin_id: t }, n) {
      return null != t && n.has(t) ? "hidden" : null == e ? "unavailable" : (0, o.Dl)(e, n) ? "hidden" : "visible"
    }
    n.d(
      t,
      {},
      {
        Nl: function (e) {
          return {
            id: e.id,
            requestedId: e.requestedId,
            name: e.name,
            scope: e.scope,
            discoverability: e.discoverability,
            connectorId: e.connector_id,
            canonicalAppId: e.canonical_app_id,
          }
        },
        ZO: c,
        eM: function (e, t, n, l, d, u, p) {
          let g = e(s.I),
            m = new Map(),
            f = new Map(),
            h = new Map(),
            v = (e) => ((0, o.Dl)(e, g) ? "hidden" : "visible")
          for (let e of l) {
            let t = v(e)
            for (let n of (m.set(e.id, t),
            null != e.requestedId && m.set(e.requestedId, t),
            [e.canonicalAppId, e.connectorId]))
              null != n && h.set((0, i.$)(n), e.id)
          }
          for (let { connectorId: e, pluginId: t } of d) null != t && h.set((0, i.$)(e), t)
          let y = new Set(),
            I = !1,
            k = new Set(),
            b = new Set()
          for (let e of n) {
            let t = (0, i.$)(e.connectorId)
            if (g.has(e.connectorId) || g.has(t)) continue
            let n = e.pluginId ?? h.get(t)
            null == n ? b.add(t) : g.has(n) || m.has(n) || k.add(n)
          }
          for (let n of b) {
            let l = e(r.SN, { identity: t, appId: n })
            void 0 !== l.data
              ? f.set(n, n === p && null == l.data.plugin_id && null == l.data.plugin ? "visible" : c(l.data, g))
              : l.isError
                ? y.add(l.refetch)
                : (I = !0)
          }
          for (let e of a()([...k].sort(), 50)) {
            let t = u(e)
            if (null != t.data)
              for (let n of e) {
                let e = t.data.get(n)
                m.set(n, null == e ? "unavailable" : v(e))
              }
            else t.isError ? y.add(t.refetch) : t.isPending && (I = !0)
          }
          let x = (e) => (g.has(e) ? "hidden" : m.get(e))
          return {
            forPlugin: x,
            forConnection: function (e, t) {
              let n = (0, i.$)(e)
              if (g.has(e) || g.has(n)) return "hidden"
              let l = t ?? h.get(n)
              return null == l ? f.get(n) : x(l)
            },
            isPending: I,
            retries: y,
          }
        },
      },
    )
  },
  Pqsd(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      i = n("JyQW"),
      o = n("fo2r"),
      r = n("VsZQ"),
      s = n("Uokk"),
      c = n("OAko"),
      d = n("bVeK"),
      u = n("oszP"),
      p = n("SlNh"),
      g = n("ueue"),
      m = n("B81s"),
      f = n("OWtl"),
      h = n("ndjw"),
      v = n("G5p6"),
      y = n("f22a"),
      I = n("bnxy"),
      k = n("Buqh")
    let b = (0, o.i1)(f.u, ({ hostId: e, marketplaceName: t, marketplacePath: n, sourceType: l }, { get: a }) => {
        if (null == t || null == n || null == l || "remote" === l || (0, g._s)(t) || (0, v.I)(e)) return
        let i = a(m.I2, e).data
        if (null == i || !i.configReadSucceeded) return
        let o = a(h.d7, { hostId: e }).data
        if (null != o) {
          if ((0, y.Qv)(i.config).has(t)) {
            let t = a(h.lE, { hostId: e }).data,
              l = a(h.FM, { hostId: e }).data
            if (null == t || null == l || (null == t.codexHome && null == o.homeDirectory)) return
            if (0 === (0, I.c1)([t.codexHome ?? (0, I.xE)(o.homeDirectory, ".codex"), ...l.roots], n))
              return "git-marketplace"
          }
          return (0, u.W9)(o.homeDirectory, n) ? "local" : "folder-marketplace"
        }
      }),
      x = (0, o.i1)(f.u, ({ hostId: e, marketplacePath: t }, { get: n }) => {
        if (null == t) return null
        let l = n(k.M, e).data?.plugins
        if (null == l) return null
        let a = (0, p.jq)(l).find(({ value: e }) => e === t)
        return null == a ? null : null == a.subLabel ? a.label : `${a.label} \xb7 ${a.subLabel}`
      })
    function _(e) {
      return e.stopPropagation()
    }
    function w(e) {
      let t,
        n,
        i = (0, a.c)(5),
        { hostId: r, marketplacePath: s } = e,
        c = (0, o._U)(h.d7, { hostId: r }).data?.homeDirectory
      return (
        i[0] !== c || i[1] !== s
          ? ((t = null != c && 0 === (0, I.c1)([c], s) ? (0, I.xE)("~", (0, I.Fd)(s).slice((0, I.Fd)(c).length)) : s),
            (i[0] = c),
            (i[1] = s),
            (i[2] = t))
          : (t = i[2]),
        i[3] !== t
          ? ((n = (0, l.jsx)("span", { className: "opacity-70", children: t })), (i[3] = t), (i[4] = n))
          : (n = i[4]),
        n
      )
    }
    function C(e) {
      let t,
        n,
        i,
        r = (0, a.c)(11),
        { hostId: c, origin: d, plugin: u } = e
      r[0] !== c || r[1] !== u.marketplacePath
        ? ((t = { hostId: c, marketplacePath: u.marketplacePath }), (r[0] = c), (r[1] = u.marketplacePath), (r[2] = t))
        : (t = r[2])
      let p = (0, o._U)(x, t)
      r[3] !== p || r[4] !== u.marketplaceDisplayName || r[5] !== u.marketplaceName
        ? ((n = p || u.marketplaceDisplayName?.trim() || u.marketplaceName),
          (r[3] = p),
          (r[4] = u.marketplaceDisplayName),
          (r[5] = u.marketplaceName),
          (r[6] = n))
        : (n = r[6])
      let g = n
      if ("git-marketplace" === d) {
        let e
        return (
          r[7] !== g
            ? ((e =
                null == g
                  ? (0, l.jsx)(s.A, {
                      id: "plugins.card.gitMarketplacePluginTooltip",
                      defaultMessage: "From a Git marketplace",
                    })
                  : (0, l.jsx)(s.A, {
                      id: "plugins.card.namedGitMarketplacePluginTooltip",
                      defaultMessage: "From the {marketplaceName} Git marketplace",
                      values: { marketplaceName: g },
                    })),
              (r[7] = g),
              (r[8] = e))
            : (e = r[8]),
          e
        )
      }
      return (
        r[9] !== g
          ? ((i =
              null == g
                ? (0, l.jsx)(s.A, {
                    id: "plugins.card.folderMarketplacePluginTooltip",
                    defaultMessage: "From a folder marketplace",
                  })
                : (0, l.jsx)(s.A, {
                    id: "plugins.card.namedFolderMarketplacePluginTooltip",
                    defaultMessage: "From {marketplaceName}",
                    values: { marketplaceName: g },
                  })),
            (r[9] = g),
            (r[10] = i))
          : (i = r[10]),
        i
      )
    }
    function A() {
      let e,
        t,
        n = (0, a.c)(4),
        { data: i } = (0, c.YL)()
      n[0] !== i?.name ? ((e = i?.name?.trim() || null), (n[0] = i?.name), (n[1] = e)) : (e = n[1])
      let o = e
      return (
        n[2] !== o
          ? ((t =
              null == o
                ? (0, l.jsx)(s.A, { id: "plugins.card.workspacePluginTooltip", defaultMessage: "From your workspace" })
                : (0, l.jsx)(s.A, {
                    id: "plugins.card.namedWorkspacePluginTooltip",
                    defaultMessage: "From your {workspaceName} workspace",
                    values: { workspaceName: o },
                  })),
            (n[2] = o),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    n.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            n,
            c,
            u,
            p,
            g,
            m,
            f,
            h = (0, a.c)(42),
            { hostId: v, plugin: y, size: I } = e,
            k = void 0 === I ? "default" : I,
            x = (0, r.A)(),
            M = null == y.origin ? y.marketplaceName : null
          h[0] !== v || h[1] !== y.marketplacePath || h[2] !== y.pluginSourceType || h[3] !== M
            ? ((t = {
                hostId: v,
                marketplaceName: M,
                marketplacePath: y.marketplacePath,
                sourceType: y.pluginSourceType,
              }),
              (h[0] = v),
              (h[1] = y.marketplacePath),
              (h[2] = y.pluginSourceType),
              (h[3] = M),
              (h[4] = t))
            : (t = h[4])
          let P = (0, o._U)(b, t),
            j = y.origin
          if (
            (null == j &&
              (j =
                "WORKSPACE" === y.scope || y.marketplaceName?.startsWith("workspace-")
                  ? "workspace"
                  : "USER" === y.scope || "created-by-me-remote" === y.marketplaceName
                    ? "user-cloud"
                    : P),
            null == j)
          )
            return null
          switch (j) {
            case "workspace": {
              let e, t
              ;(h[5] !== x
                ? ((e = x.formatMessage({ id: "plugins.card.workspacePlugin", defaultMessage: "Workspace plugin" })),
                  (h[5] = x),
                  (h[6] = e))
                : (e = h[6]),
                (n = e),
                (c = "large" === k ? d.TGw : d.MEe),
                h[7] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, l.jsx)(A, {})), (h[7] = t)) : (t = h[7]),
                (u = t))
              break
            }
            case "git-marketplace": {
              let e, t
              ;(h[8] !== x
                ? ((e = x.formatMessage({
                    id: "plugins.card.gitMarketplacePlugin",
                    defaultMessage: "Git marketplace plugin",
                  })),
                  (h[8] = x),
                  (h[9] = e))
                : (e = h[9]),
                (n = e),
                (c = "large" === k ? d.Rlf : d.uH1),
                h[10] !== v || h[11] !== j || h[12] !== y
                  ? ((t = (0, l.jsx)(C, { hostId: v, origin: j, plugin: y })),
                    (h[10] = v),
                    (h[11] = j),
                    (h[12] = y),
                    (h[13] = t))
                  : (t = h[13]),
                (u = t))
              break
            }
            case "folder-marketplace": {
              let e, t
              ;(h[14] !== x
                ? ((e = x.formatMessage({
                    id: "plugins.card.folderMarketplacePlugin",
                    defaultMessage: "Folder marketplace plugin",
                  })),
                  (h[14] = x),
                  (h[15] = e))
                : (e = h[15]),
                (n = e),
                (c = "large" === k ? d.nex : d.efV),
                h[16] !== v || h[17] !== j || h[18] !== y
                  ? ((t = (0, l.jsx)(C, { hostId: v, origin: j, plugin: y })),
                    (h[16] = v),
                    (h[17] = j),
                    (h[18] = y),
                    (h[19] = t))
                  : (t = h[19]),
                (u = t))
              break
            }
            case "local":
              if ("local" === v) {
                let e, t
                ;(h[20] !== x
                  ? ((e = x.formatMessage({ id: "plugins.card.localPlugin", defaultMessage: "Local plugin" })),
                    (h[20] = x),
                    (h[21] = e))
                  : (e = h[21]),
                  (n = e),
                  (c = "large" === k ? d.$G3 : d.gkn),
                  h[22] === Symbol.for("react.memo_cache_sentinel")
                    ? ((t = (0, l.jsx)(s.A, {
                        id: "plugins.card.localPluginTooltip",
                        defaultMessage: "From your personal marketplace on this machine",
                      })),
                      (h[22] = t))
                    : (t = h[22]),
                  (u = t))
              } else {
                let e, t
                ;(h[23] !== x
                  ? ((e = x.formatMessage({
                      id: "plugins.card.remoteHostPlugin",
                      defaultMessage: "Remote host plugin",
                    })),
                    (h[23] = x),
                    (h[24] = e))
                  : (e = h[24]),
                  (n = e),
                  (c = "large" === k ? d.cfl : d.ZEl),
                  h[25] === Symbol.for("react.memo_cache_sentinel")
                    ? ((t = (0, l.jsx)(s.A, {
                        id: "plugins.card.remoteHostPluginTooltip",
                        defaultMessage: "From your remote host",
                      })),
                      (h[25] = t))
                    : (t = h[25]),
                  (u = t))
              }
              break
            case "user-cloud": {
              let e, t
              ;(h[26] !== x
                ? ((e = x.formatMessage({ id: "plugins.card.userCloudPlugin", defaultMessage: "Your cloud plugin" })),
                  (h[26] = x),
                  (h[27] = e))
                : (e = h[27]),
                (n = e),
                (c = "large" === k ? d.CHX : d.ZDC),
                h[28] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = (0, l.jsx)(s.A, {
                      id: "plugins.card.userCloudPluginTooltip",
                      defaultMessage: "Created by you in the cloud",
                    })),
                    (h[28] = t))
                  : (t = h[28]),
                (u = t))
            }
          }
          return (
            h[29] !== v || h[30] !== j || h[31] !== y.marketplacePath || h[32] !== u
              ? ((p =
                  ("folder-marketplace" === j || ("local" === j && "local" === v)) && null != y.marketplacePath
                    ? (0, l.jsxs)("div", {
                        className: "flex flex-col gap-1",
                        children: [u, (0, l.jsx)(w, { hostId: v, marketplacePath: y.marketplacePath })],
                      })
                    : u),
                (h[29] = v),
                (h[30] = j),
                (h[31] = y.marketplacePath),
                (h[32] = u),
                (h[33] = p))
              : (p = h[33]),
            h[34] !== c
              ? ((g = (0, l.jsx)(c, { className: "text-secondary" })), (h[34] = c), (h[35] = g))
              : (g = h[35]),
            h[36] !== n || h[37] !== g
              ? ((m = (0, l.jsx)("button", {
                  type: "button",
                  onClick: _,
                  children: (0, l.jsx)("span", { "aria-label": n, role: "img", children: g }),
                })),
                (h[36] = n),
                (h[37] = g),
                (h[38] = m))
              : (m = h[38]),
            h[39] !== p || h[40] !== m
              ? ((f = (0, l.jsx)(i.m, { content: p, children: m })), (h[39] = p), (h[40] = m), (h[41] = f))
              : (f = h[41]),
            f
          )
        },
      },
    )
  },
  gG2L(e, t, n) {
    var l = n("Kwur")
    n.d(
      t,
      {},
      {
        V: function (e, t) {
          return l.Request.safeGet("/ps/v2/service_accounts/{account_user_id}/workspace_connections", {
            ...t,
            parameters: {
              path: { account_user_id: encodeURIComponent(e.serviceAccountId) },
              query: { team_id: e.teamId, include_dot_audience_access: e.includeDotAudienceAccess },
            },
          })
        },
        m: function (e, t, n, a) {
          return l.Request.safePatch("/ps/v2/service_accounts/{account_user_id}/workspace_connections/{link_id}", {
            ...a,
            parameters: {
              path: { account_user_id: encodeURIComponent(e.serviceAccountId), link_id: encodeURIComponent(t) },
              query: { team_id: e.teamId },
            },
            requestBody: { enabled: n, return_updated_link_only: e.returnUpdatedLinkOnly },
          })
        },
      },
    )
  },
  df05(e, t, n) {
    var l = n("kjzf"),
      a = n("i5ac"),
      i = n.n(a),
      o = n("fo2r"),
      r = n("OiCI"),
      s = n("SPnB"),
      c = n("Kwur"),
      d = n("TjnS"),
      u = n("TYK1"),
      p = n("OWtl"),
      g = n("rvFo"),
      m = n("bJEQ")
    let f = "/ps/v2/service_accounts/{service_account_user_id}/link_shares/{link_id}",
      h = (0, o.i1)(p.u, (e, { get: t }) => {
        let n = t(s.kf)
        return v(t(u.jC, e, { enabled: !1 }).data, n)
      })
    function v(e, t) {
      return (
        "loaded" === t.status &&
        "workspace" === t.structure &&
        e?.scope === "shared" &&
        !0 === e.is_managed_dot &&
        (!0 === e.is_primary || !0 === e.is_test_primary)
      )
    }
    let y = (0, o.i1)(p.u, (e, { get: t }) => {
      if (t(s.chatGptAuthenticatedAccountId$) !== e.accountId || t(r.tT) !== e.accountId) return null
      let n = t(u.jC, e.dotId, { enabled: !1 }).data
      return n?.scope !== "shared" ||
        (null != e.serviceAccountId && e.serviceAccountId !== n.service_account_account_user_id)
        ? null
        : t(h, e.dotId)
          ? null != e.serviceAccountId && !0 === n.created_by_me && (0, d.bH)(n)
            ? n
            : null
          : t(d.Te)
            ? n
            : null
    })
    function I(e, t) {
      return ["shared-dot-link-shares", e, t]
    }
    let k = (0, o.vU)(p.u, (e, { get: t }) => {
      let n = t(s.chatGptAuthenticatedUserId$),
        a = t(y, e),
        i = a?.service_account_account_user_id,
        o = null != a && (0, d.bH)(a)
      return {
        queryKey: [...I(e.accountId, n), e.dotId, i, o],
        queryFn:
          null == n || null == i
            ? l.hT
            : async ({ signal: t }) => {
                let { links: l } = await c.Request.safeGet(
                  "/ps/v2/service_accounts/{service_account_user_id}/link_shares",
                  {
                    parameters: {
                      path: { service_account_user_id: encodeURIComponent(i) },
                      query: { include_reauth_required: !0 },
                    },
                    additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                    expectedIdentity: { accountId: e.accountId, userId: n },
                    signal: (0, m.w)(t),
                  },
                )
                return l
                  .filter((e) => !e.link_sharing_blocked || null == e.capability || e.can_disconnect)
                  .map((e) => {
                    let t = {
                      linkId: e.link_id,
                      connectorId: e.connector_id,
                      displayName: e.connector_name,
                      accountLabel: e.account_label,
                      linkSharingBlocked: e.link_sharing_blocked,
                      requiresReauth: e.requires_reauth,
                    }
                    return null == e.capability
                      ? { ...t, capability: null }
                      : {
                          ...t,
                          source: "shared",
                          capability: e.capability,
                          sharerEmail: e.sharer_email,
                          canUpdate: e.can_update,
                          canDisconnect: e.can_disconnect,
                        }
                  })
              },
        staleTime: g.D.ONE_MINUTE,
        retry: !1,
      }
    })
    function b(e) {
      return !e.requiresReauth && !e.linkSharingBlocked && (null == e.capability || (e.canUpdate && e.canDisconnect))
    }
    function x(e) {
      return e.canUpdate || !e.canDisconnect
    }
    async function _(e, t, n, l, a, i = "blocking") {
      let o = e.get(y, t)?.service_account_account_user_id
      if (null == o) throw Error("Link sharing is unavailable")
      let r = e.query.snapshot(k, t)
      await r.cancel()
      let u = !1,
        p = !1
      try {
        for (let { linkId: p, capability: g } of n) {
          let m = () => {
            let n = e.get(y, t)
            if (
              e.get(s.chatGptAuthenticatedUserId$) !== l ||
              n?.service_account_account_user_id !== o ||
              (null != g && !(0, d.bH)(n))
            )
              throw new DOMException("Link sharing target changed", "AbortError")
          }
          m()
          let h = "background" === i && 1 === n.length ? r.getData()?.find((e) => e.linkId === p) : void 0,
            v = {
              parameters: { path: { service_account_user_id: encodeURIComponent(o), link_id: encodeURIComponent(p) } },
              additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: l },
              assertRequestCurrent: m,
              retry: "never",
            },
            I = await (null == g
              ? c.Request.safeDelete(f, v)
              : c.Request.safePut(f, { ...v, requestBody: { capability: g } }))
          if (null != h && I?.success) {
            m()
            let { data: n, error: l } = e.get(k, t, { enabled: !1 })
            if (null == l && n?.includes(h) && b(h)) {
              let e = (function (e, t) {
                if (null == t) {
                  let { linkId: n, connectorId: l, displayName: a, accountLabel: i } = e
                  return { linkId: n, connectorId: l, displayName: a, accountLabel: i, capability: t }
                }
                return {
                  ...e,
                  capability: t,
                  source: "shared",
                  canUpdate: !0,
                  canDisconnect: !0,
                  sharerEmail: null == e.capability ? null : e.sharerEmail,
                }
              })(h, g)
              ;(r.setData(n.map((t) => (t === h ? e : t))), (u = !0))
            }
          }
          a?.(p)
        }
        p = !0
      } finally {
        let e = r.invalidate().catch((e) => {
          if (p && !u) throw e
        })
        u || (await e)
      }
    }
    n.d(
      t,
      {},
      {
        G4: x,
        Gq: async function (e, t, n) {
          let l = { queryKey: I(t, n) }
          ;(await e.queryClient.cancelQueries(l), await e.queryClient.invalidateQueries(l))
        },
        JO: async function (e, t, n, l, a) {
          if (!n.canUpdate) throw Error("Link sharing cannot be updated")
          await _(e, t, [{ linkId: n.linkId, capability: l }], a)
        },
        Jb: k,
        QL: b,
        QY: h,
        VE: _,
        X0: function (e, t, n, l, a) {
          return _(e, t, [{ linkId: n, capability: l }], a)
        },
        kY: v,
        n_: function (e, t) {
          let n = t?.filter((e) => null != e.capability)
          return null == n || 0 === n.length
            ? e
            : {
                ...e,
                items: i()([...n, ...e.items], "linkId"),
                connectorIds: new Set([...e.connectorIds, ...n.filter(x).map((e) => e.connectorId)]),
              }
        },
        s9: async function (e, t, n, l) {
          if (!n.canDisconnect) throw Error("Link sharing cannot be disconnected")
          await _(e, t, [{ linkId: n.linkId, capability: null }], l)
        },
      },
    )
  },
  cuPz(e, t, n) {
    var l = n("kjzf"),
      a = n("ianF"),
      i = n("i5ac"),
      o = n.n(i),
      r = n("fo2r"),
      s = n("oo2L"),
      c = n("hOO0"),
      d = n("OiCI"),
      u = n("SPnB"),
      p = n("Kwur"),
      g = n("Io1r"),
      m = n("Zpwo"),
      f = n("IVVU"),
      h = n("WzdM"),
      v = n("OWtl"),
      y = n("rvFo"),
      I = n("eShZ"),
      k = n("NnK8"),
      b = n("EEop"),
      x = n("aFrt"),
      _ = n("bJEQ"),
      w = n("gG2L"),
      C = n("df05"),
      A = n("liQw"),
      M = n("Epxj")
    let P = (0, r.un)(v.u, ({ get: e }) => e(u.o8) ?? e(u.chatGptAuthenticatedUserId$)),
      j = [
        { scope: "GLOBAL", pageToken: null },
        { scope: "WORKSPACE", pageToken: null },
      ],
      D = (0, r.vU)(v.u, ({ target: e, pluginId: t, connectorId: n }, { get: a, scope: i }) => {
        let o = a(P),
          { accountId: r, serviceAccountId: s } = e
        return {
          enabled: "" !== n && a(u.chatGptAuthenticatedAccountId$) === r && a(d.tT) === r,
          queryKey: ["shared-dot-direct-setup", e, t, n, o],
          retry: !1,
          staleTime: y.D.ONE_MINUTE,
          queryFn:
            null == o || null == s
              ? l.hT
              : async ({ signal: e }) => {
                  let l = (e) => (0, c.$)(e) === (0, c.$)(n),
                    a = async (a) => {
                      let c = await p.Request.safePost("/ps/plugins/search", {
                        requestBody: {
                          q: "",
                          plugin_ids: [t],
                          limit: 1,
                          auth_capability: a,
                          auth_capability_app_id: n,
                          identity_id: s,
                        },
                        additionalHeaders: { ...(0, h.Ac)("codex"), "ChatGPT-Account-ID": r },
                        expectedIdentity: { accountId: r, userId: o },
                        signal: (0, _.w)(e),
                      })
                      ;(e.throwIfAborted(), Z(i, r, o))
                      let d = c.plugins.find((e) => e.id === t)
                      if (null != d)
                        return (
                          "ENABLED" === d.status &&
                          "NOT_AVAILABLE" !== d.installation_policy &&
                          !d.is_template &&
                          "USER" !== d.scope &&
                          null != d.connector_id &&
                          l(d.connector_id) &&
                          !d.release.app_templates?.length &&
                          B({ servicePlugin: d }).every(l) &&
                          Object.values(d.release.app_manifest?.apps ?? {}).every((e) => l(e.id))
                        )
                      if (null == c.auth_capability_connector_ids)
                        throw Error("Missing service-account setup capabilities")
                      return c.auth_capability_connector_ids.some(l) || void 0
                    }
                  return (await a("user")) ?? (await a("none")) ?? !1
                },
        }
      }),
      S = (0, r.vU)(v.u, (e) => ({ ...(0, s.rJ)(e, { productSku: "CODEX" }), select: (t) => (0, c.aW)(e, t) })),
      N = (0, r.bD)(v.u, (e) => new Map()),
      E = (0, r.vU)(v.u, (e, { get: t, scope: n }) => {
        let a = t(C.QY, e.dotId),
          i = t(P),
          o = [
            "service-account-plugins",
            e.accountId,
            e.serviceAccountId,
            "shared-dot",
            i,
            e.dotId,
            ...(a ? ["owner-shared"] : []),
          ],
          r = t(N, o)
        return {
          enabled: t(u.chatGptAuthenticatedAccountId$) === e.accountId && t(d.tT) === e.accountId,
          queryKey: o,
          select: (e) => (0 === r.size ? e : { ...Y(e, r.keys()), removingIds: new Set([...r.keys(), ...r.values()]) }),
          queryFn:
            null == i
              ? l.hT
              : async ({ signal: t }) => {
                  let [{ items: l, uninstallable_plugin_ids: o }, r, s] = await Promise.all([
                    p.Request.safeGet("/tbo/{tbo_id}/plugins/installed", {
                      parameters: { path: { tbo_id: encodeURIComponent(e.dotId) } },
                      additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                      expectedIdentity: { accountId: e.accountId, userId: i },
                      signal: (0, _.w)(t),
                    }),
                    (async function (e, t, n, l) {
                      var a, i
                      if (null == e.serviceAccountId) return
                      if (n) return { items: [], connectorIds: new Set() }
                      let { links: o } = await ((a = e.serviceAccountId),
                        (i = {
                          additionalHeaders: { ...(0, h.Ac)("codex"), "ChatGPT-Account-ID": e.accountId },
                          expectedIdentity: { accountId: e.accountId, userId: t },
                          signal: (0, _.w)(l),
                        }),
                        p.Request.safePost("/aip/connectors/service_accounts/links/list", {
                          ...i,
                          requestBody: { service_account_account_user_id: a },
                        })),
                        r = new Set(o.filter((e) => !e.unavailable_reason && (0, c.r)(e, e.connector_id)))
                      return {
                        connectorIds: new Set(Array.from(r, (e) => e.connector_id)),
                        items: o
                          .filter(({ id: e, visibility: t }) => "HIDDEN" !== t && !e.startsWith("implicit_link::"))
                          .map((e) => ({
                            source: "direct",
                            isReady: r.has(e),
                            linkId: e.id,
                            connectorId: e.connector_id,
                            displayName: e.connector_name ?? e.connector_id,
                            accountLabel: (0, m.nA)(e) ?? e.name,
                            removable: !0 !== e.is_read_only,
                          })),
                      }
                    })(e, i, a, t).catch(J),
                    a || null == e.serviceAccountId
                      ? Promise.resolve([])
                      : (0, w.V)(
                          { serviceAccountId: e.serviceAccountId, includeDotAudienceAccess: !0 },
                          {
                            additionalHeaders: { ...(0, h.Ac)("codex"), "ChatGPT-Account-ID": e.accountId },
                            expectedIdentity: { accountId: e.accountId, userId: i },
                            signal: (0, _.w)(t),
                          },
                        )
                          .then(A.dH)
                          .catch(J),
                  ])
                  ;(t.throwIfAborted(), Z(n, e.accountId, i))
                  let d = new Set(l.filter(({ enabled: e }) => e).map(({ id: e }) => e)),
                    u = new Set(d)
                  for (let e of s ?? []) e.enabled && null != e.pluginId && u.add(e.pluginId)
                  let g = null == o ? void 0 : new Set(o),
                    f = 0 === u.size ? void 0 : await n.query.getOrFetch(b.hq, [...u]).catch(J)
                  return (
                    t.throwIfAborted(),
                    Z(n, e.accountId, i),
                    (function ({
                      activePluginIds: e,
                      installedIds: t,
                      workspaceInstalledIds: n,
                      uninstallableIds: l,
                      directConnections: a,
                      workspaceConnections: i,
                      metadata: o,
                    }) {
                      let r = i?.filter((e) => e.enabled) ?? [],
                        s = [...e].flatMap((e) => {
                          let t = o?.get(e),
                            l = n.has(e)
                          return null == t
                            ? []
                            : [
                                {
                                  ...(0, x.w8)({ ...t, plugin: { ...t.plugin, enabled: !0, installed: !0 } }),
                                  id: e,
                                  installationPolicy: l ? "INSTALLED_BY_DEFAULT" : "AVAILABLE",
                                  origin: l || t.ownership?.scope === "WORKSPACE" ? "workspace" : void 0,
                                  connectorId: t.servicePlugin?.connector_id ?? void 0,
                                  requiredAppIds: W(t.servicePlugin),
                                  remotePluginId: e,
                                  scope: t.ownership?.scope,
                                  source: "plugin-service",
                                },
                              ]
                        })
                      return {
                        workspaceInstalledIds: n,
                        dotInstalledIds: t,
                        installedIds: new Set([...t, ...s.map(({ id: e }) => e)]),
                        listings: s,
                        uninstallableIds: l,
                        connections: {
                          directConnectorIds: a?.connectorIds,
                          connectorIds: new Set([...(a?.connectorIds ?? []), ...r.map(({ connectorId: e }) => e)]),
                          items: [
                            ...(a?.items ?? []),
                            ...r.map((e) => ({
                              source: "workspace",
                              linkId: e.linkId,
                              connectorId: e.connectorId,
                              canonicalPluginId: e.pluginId ?? void 0,
                              displayName: e.connectorName,
                              accountLabel: e.ownerName || e.name,
                              removable: e.canManage,
                            })),
                          ],
                        },
                        directConnectionsAvailable: null != a,
                        workspaceConnections: i,
                      }
                    })({
                      activePluginIds: u,
                      installedIds: d,
                      workspaceInstalledIds: new Set(l.filter((e) => e.is_installed_by_default).map(({ id: e }) => e)),
                      uninstallableIds: g,
                      directConnections: r,
                      workspaceConnections: s,
                      metadata: f,
                    })
                  )
                },
          retry: !1,
          refetchOnMount: e.refetchOnMount ?? !1,
          staleTime: y.D.ONE_MINUTE,
        }
      }),
      T = (0, r.i1)(v.u, ({ target: e, pluginIds: t, includeLinkShares: n }, { get: l }) => {
        if (null == l(P) || l(u.chatGptAuthenticatedAccountId$) !== e.accountId || l(d.tT) !== e.accountId) return
        if (0 === t.length) return new Set()
        let { data: a, error: i } = l(E, e),
          { data: o, error: r } = l(b.hq, t)
        if (null == a || null != i || null == o || null != r) return
        let s = n || l(C.QY, e.dotId) || l(g.Ju) ? l(C.Jb, e) : void 0,
          p = new Set(Array.from((0, C.n_)(a.connections, s?.error == null ? s?.data : void 0).connectorIds, c.$)),
          m = (e) => p.has((0, c.$)(e))
        return new Set(
          t.filter((e) => {
            let t = o.get(e),
              n = t?.servicePlugin
            if (null == t || null == n || "AVAILABLE" !== t.plugin.availability) return !1
            let l = n.connector_id
            return (
              (!!a.installedIds.has(e) || (null != l && !!m(l))) &&
              V({ connectorId: l ?? void 0, installedPlugin: t, requiredAppIds: W(n) }, m)
            )
          }),
        )
      }),
      L = (0, r.N3)(v.u, ({ accountId: e, query: t, catalogScope: n }, { get: a }) => {
        let i = a(k.I),
          r = a(P),
          s = ["plugins", "shared-dot-catalog", e, r, t]
        return {
          enabled: a(u.chatGptAuthenticatedAccountId$) === e && a(d.tT) === e,
          queryKey: null == n ? s : [...s, n],
          initialPageParam: null == n ? j : [{ scope: n, pageToken: null }],
          getNextPageParam: ({ nextCursors: e }, t, n, l) => {
            let a = e.filter(
              ({ scope: e, pageToken: t }) =>
                null != t && "" !== t.trim() && !l.some((n) => n.some((n) => n.scope === e && n.pageToken === t)),
            )
            return a.length > 0 ? a : void 0
          },
          queryFn:
            null == r
              ? l.hT
              : async ({ pageParam: n, signal: l }) => {
                  let a = await Promise.all(
                    n.map(async ({ scope: n, pageToken: a }) => {
                      let i = await p.Request.safeGet("/ps/plugins/search", {
                        parameters: { query: { q: t, scope: n, limit: 50, pageToken: a ?? void 0 } },
                        additionalHeaders: { ...(0, h.Ac)("codex"), "ChatGPT-Account-ID": e },
                        expectedIdentity: { accountId: e, userId: r },
                        signal: (0, _.w)(l),
                      })
                      return {
                        listings: i.plugins.map((e) => R(e)),
                        nextCursor:
                          null == i.pagination.next_page_token
                            ? null
                            : { scope: n, pageToken: i.pagination.next_page_token },
                      }
                    }),
                  )
                  return {
                    listings: a.flatMap(({ listings: e }) => e),
                    nextCursors: a.flatMap(({ nextCursor: e }) => (null == e ? [] : [e])),
                  }
                },
          select: (e) =>
            o()(
              e.pages.flatMap(({ listings: e }) => e),
              "id",
            ).filter((e) => Q(e, i)),
          retry: !1,
          staleTime: y.D.ONE_MINUTE,
        }
      }),
      q = (0, r.i1)(
        v.u,
        (e, { get: t }) => {
          if (e.ownerInstalledOnly) {
            let n = t(M.qF, { accountId: e.accountId, hostId: M.h4, roots: void 0 }),
              l = t(k.I)
            return {
              data: n.data?.flatMap((e) => {
                if (!e.plugin.enabled || null == e.servicePlugin) return []
                let t = R(e.servicePlugin)
                return Q(t, l) ? [t] : []
              }),
              isEnabled: n.isEnabled,
              isLoading: n.isLoading,
              isLoadingInitialResults: n.isLoading,
              isFetching: n.isFetching,
              isFetchingNextPage: !1,
              hasNextPage: !1,
              fetchNextPage: () => Promise.resolve(),
              error: n.error,
              isFetchNextPageError: !1,
              retry: () => n.refetch({ cancelRefetch: !1 }),
            }
          }
          let n = j.map(({ scope: n }) => t(L, { ...e, catalogScope: n })),
            l = n.filter(({ error: e }) => null != e),
            a = n.filter(({ hasNextPage: e, error: t }) => e && null == t),
            i = n.some(({ data: e }) => null != e),
            o = n.some(({ isLoading: e }) => e)
          return {
            data: i ? n.flatMap(({ data: e }) => e ?? []) : void 0,
            isEnabled: n.every(({ isEnabled: e }) => e),
            isLoading: !i && o,
            isLoadingInitialResults: o,
            isFetching: n.some(({ isFetching: e }) => e),
            isFetchingNextPage: (i && o) || n.some(({ isFetchingNextPage: e }) => e),
            hasNextPage: a.length > 0,
            fetchNextPage: () => Promise.all(a.map((e) => e.fetchNextPage({ cancelRefetch: !1 }))),
            error: l[0]?.error,
            isFetchNextPageError: l.length > 0 && l.every((e) => e.isFetchNextPageError),
            retry: () =>
              Promise.all(
                l.map((e) =>
                  e.isFetchNextPageError ? e.fetchNextPage({ cancelRefetch: !1 }) : e.refetch({ cancelRefetch: !1 }),
                ),
              ),
          }
        },
        { autoDispose: !0 },
      ),
      U = (0, r.i1)(v.u, (e, { get: t }) => {
        if (
          null == e ||
          null == t(P) ||
          t(u.chatGptAuthenticatedAccountId$) !== e.target.accountId ||
          t(d.tT) !== e.target.accountId
        )
          return
        let n = t(E, e.target),
          l = t(b.hq, e.pluginIds),
          a = t(k.I),
          i = new Map()
        for (let [e, t] of l.data ?? []) {
          let { servicePlugin: n } = t
          if (null == n) continue
          let l = R(n, t)
          Q(l, a) && i.set(e, l)
        }
        let o = n.error ?? l.error
        return {
          data: null != n.data && null != l.data ? { inventory: n.data, listings: i } : void 0,
          error: o,
          isFetching: n.isFetching || l.isFetching,
          retry: async () => {
            await Promise.all([n.refetch({ cancelRefetch: !1 }), l.refetch({ cancelRefetch: !1 })])
          },
        }
      })
    function R(e, t = null) {
      return { ...(0, x.uq)(e, t), servicePlugin: e, discoverability: e.discoverability, requiredAppIds: W(e) }
    }
    function O(e) {
      return [e.canonical_connector_id, ...(e.materialized_app_ids ?? [])].filter((e) => null != e)
    }
    function $(e, t, { collapseTemplateAliases: n = !1 } = {}) {
      let l = e.installedPlugin,
        a = e.servicePlugin ?? l?.servicePlugin,
        i = a?.release.app_templates ?? [],
        r = new Set(i.flatMap((e) => (e.instances ?? []).filter((e) => "USER" === e.scope).map((e) => (0, c.$)(e.id)))),
        s = (e) => null != e && !r.has((0, c.$)(e)),
        d = null == t ? void 0 : new Set(i.flatMap((e) => [e.template_id, ...(n ? O(e) : [])]).map(c.$)),
        u =
          null == t
            ? [
                ...(e.requiredAppIds ?? []),
                ...(a?.release.app_ids ?? l?.appIds ?? []),
                a?.canonical_app_id ?? l?.canonicalAppId,
              ]
            : [...t.values()].filter((e) => !d?.has((0, c.$)(e))),
        p = o()(u.filter(s), c.$).map((e) => [e])
      for (let e of i) {
        let n = O(e).filter(s)
        ;(null == t || [e.template_id, ...n].some((e) => t.has((0, c.$)(e)))) &&
          (n.length > 0 || !e.instances?.some((e) => "USER" === e.scope)) &&
          p.push(n)
      }
      return p
    }
    function B(e, t = () => !1, n) {
      return G($(e), t, n)
    }
    function G(e, t, n) {
      let l = (e) => !n?.has((0, c.$)(e))
      return o()(
        e.flatMap((e) => {
          let n = e.find(t) ?? e.find(l)
          return null != n && l(n) ? [n] : []
        }),
        c.$,
      )
    }
    function F(e, t) {
      if (null != e.id && "shared" !== t.source && null != t.canonicalPluginId)
        return t.canonicalPluginId === e.id || t.canonicalPluginId === e.installedPlugin?.servicePlugin?.id
      let n = (0, c.$)(t.connectorId),
        l = (e) => (0, c.$)(e) === n
      return (null != e.connectorId && l(e.connectorId)) || B(e, l).some(l)
    }
    function H(e, t = "picker") {
      let n = "picker" === t,
        l = e.installedPlugin,
        a = n ? (e.servicePlugin ?? l?.servicePlugin) : l?.servicePlugin,
        i = a?.release.app_manifest?.apps,
        o = Object.values(i ?? {}),
        r = new Map(),
        s = (e) => {
          let t = (0, c.$)(e)
          r.has(t) || r.set(t, e)
        }
      ;(null == i ? (e.requiredAppIds ?? []) : o.filter((e) => !0 === e.required).map((e) => e.id)).forEach(s)
      let d = a?.release.app_templates ?? [],
        u = new Set(o.filter((e) => !1 === e.required || !0 === e.optional).map((e) => (0, c.$)(e.id)))
      for (let t of n
        ? [a?.canonical_app_id ?? l?.canonicalAppId ?? e.connectorId]
        : [a?.canonical_app_id, e.connectorId]) {
        if (null == t) continue
        let e = (0, c.$)(t)
        if (!n) {
          let n = d.find((e) => e.template_id === t)
          !u.has(e) &&
            (null == n ||
              (n.materialized_app_ids?.length && !n.materialized_app_ids.some((e) => u.has((0, c.$)(e))))) &&
            s(t)
          continue
        }
        let l = d.find((t) => [t.template_id, ...O(t)].some((t) => (0, c.$)(t) === e)),
          a = null == l ? [e] : [l.template_id, ...O(l)].map(c.$)
        ;(a.some((e) => r.has(e)) || !a.some((e) => u.has(e))) && s(t)
      }
      if ("required_app_unavailable" === e.disabledReason)
        for (let e of d)
          e.materialized_app_ids?.length ||
            u.has((0, c.$)(e.template_id)) ||
            (n && O(e).some((e) => u.has((0, c.$)(e)))) ||
            s(e.template_id)
      return $(e, r, { collapseTemplateAliases: n })
    }
    function z(e, t) {
      return 0 === e.length || e.some((e) => !t?.has((0, c.$)(e)))
    }
    function V(e, t, n) {
      let { connectorId: l } = e,
        a = (e) => n?.has((0, c.$)(e)) === !0
      return (null == l || a(l) || t(l)) && $(e).every((e) => e.some(t) || (e.length > 0 && e.every(a)))
    }
    function W(e) {
      let t = e?.release,
        n = t?.app_manifest?.apps
      if (null == n) return []
      let l = new Set(
        (t?.app_templates ?? []).flatMap((e) => [
          e.template_id,
          ...(e.instances ?? []).filter((e) => "USER" === e.scope).map((e) => (0, c.$)(e.id)),
        ]),
      )
      return o()(
        Object.values(n)
          .filter((e) => !0 === e.required && !l.has((0, c.$)(e.id)))
          .map((e) => e.id),
        c.$,
      )
    }
    function Q(e, t) {
      return (
        ("GLOBAL" === e.scope || "WORKSPACE" === e.scope) &&
        !(0, f.Dl)(e, t) &&
        !e.isTemplate &&
        "DISABLED_BY_ADMIN" !== e.status &&
        "NOT_AVAILABLE" !== e.installationPolicy
      )
    }
    function Y(e, t) {
      let n = new Set(e.dotInstalledIds),
        l = new Set(e.installedIds),
        a = e.uninstallableIds && new Set(e.uninstallableIds)
      for (let i of t)
        !e.workspaceInstalledIds.has(i) &&
          (n.delete(i), a?.delete(i), e.workspaceConnections?.some((e) => e.enabled && e.pluginId === i) || l.delete(i))
      return {
        ...e,
        dotInstalledIds: n,
        installedIds: l,
        uninstallableIds: a,
        listings: e.listings.filter(({ id: e }) => l.has(e)),
      }
    }
    async function K(e, { pluginId: t, ...n }, l, a) {
      let i = e.get(P)
      if (null == i) throw Error("A signed-in account is required to manage plugins")
      let o = () => {
        ;(a?.(), Z(e, n.accountId, i))
      }
      return (
        o(),
        await e.query.cancel(E, n),
        p.Request.safePost(
          "install" === l ? "/tbo/{tbo_id}/plugins/{plugin_id}/install" : "/tbo/{tbo_id}/plugins/{plugin_id}/uninstall",
          {
            parameters: { path: { tbo_id: encodeURIComponent(n.dotId), plugin_id: encodeURIComponent(t) } },
            additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
            expectedIdentity: { accountId: n.accountId, userId: i },
            assertRequestCurrent: o,
            retry: "never",
          },
        )
      )
    }
    function Z(e, t, n, l = e.get(P)) {
      if (e.get(u.chatGptAuthenticatedAccountId$) !== t || e.get(d.tT) !== t || l !== n)
        throw new DOMException("Plugin account changed", "AbortError")
    }
    function J(e) {
      if (
        e instanceof a.cc ||
        (e instanceof Error && "AbortError" === e.name) ||
        (e instanceof I.FetchError && (499 === e.status || "account_changed" === e.errorCode))
      )
        throw e
    }
    n.d(
      t,
      {},
      {
        $Q: T,
        At: async function (e, { pluginId: t, ...n }) {
          let l = e.query.snapshot(E, n),
            a = l.getData(),
            { queryKey: i } = l
          if (
            !a?.dotInstalledIds.has(t) ||
            !a.uninstallableIds?.has(t) ||
            a.workspaceInstalledIds.has(t) ||
            e.get(N, i).has(t)
          )
            return
          let o = a.listings.find(({ id: e }) => e === t)
          e.set(N, i, (e) => new Map(e).set(t, o?.installedPlugin?.servicePlugin?.id ?? t))
          try {
            let a = await K(e, { ...n, pluginId: t }, "uninstall"),
              o = e.queryClient.getQueryState(i)
            a.enabled || o?.status !== "success" || l.setData((e) => e && Y(e, [t]), { updatedAt: o.dataUpdatedAt })
          } finally {
            ;(e.set(N, i, (e) => {
              let n = new Map(e)
              return (n.delete(t), n)
            }),
              l.invalidate())
          }
        },
        C2: q,
        D1: S,
        GV: function (e, t = () => !1, n) {
          return G(H(e), t, n)
        },
        J1: D,
        LD: B,
        Lb: function (e, t, n, l) {
          return (
            !(t.some(({ connectorId: e }) => n(e)) || (null != e.connectorId && n(e.connectorId)) || B(e, n).some(n)) &&
            (e.installedPlugin?.servicePlugin?.release.app_manifest?.apps == null
              ? !V(e, n, l)
              : H(e, "profile").some((e) => z(e, l)))
          )
        },
        N6: E,
        Ns: function (e, t, n) {
          let l = new Set(Array.from(t, c.$)),
            a = 0,
            i = 0
          for (let t of H(e)) z(t, n) && ((i += 1), t.some((e) => l.has((0, c.$)(e))) && (a += 1))
          return { connected: a, required: i }
        },
        Vt: async function (e, { pluginId: t, ...n }, l) {
          let a = e.query.snapshot(E, n),
            i = e.get(N, a.queryKey)
          if (i.has(t) || [...i.values()].includes(t)) throw Error("Plugin removal is still pending")
          ;(await K(e, { ...n, pluginId: t }, "install", l), await a.invalidate())
        },
        Yz: F,
        _f: async function (e, t, n, l, a, i) {
          let o = e.get(P)
          if (null == o || null == t.serviceAccountId)
            throw Error("A signed-in account and Dot service account are required")
          let r = () => {
            ;(Z(e, t.accountId, o), a())
          }
          ;(r(), await e.query.cancel(E, t))
          let s = !1
          try {
            ;(await (0, w.m)({ serviceAccountId: t.serviceAccountId, returnUpdatedLinkOnly: !0 }, n, l, {
              additionalHeaders: { ...(0, h.Ac)("codex"), "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: o },
              assertRequestCurrent: r,
              retry: "never",
            }),
              (s = !0),
              i?.())
          } finally {
            await e.query.invalidate(E, t).catch((e) => {
              if (s) throw e
            })
          }
        },
        el: function (e) {
          switch (e.source) {
            case "direct":
              return !0 === e.isReady
            case "shared":
              return (0, C.G4)(e)
            case "workspace":
              return !0
          }
        },
        i9: function (e, t, n) {
          return H(e).every((e) => !z(e, n) || e.some(t))
        },
        n8: function (e, t, n, l = e.id) {
          if (
            (!t.has(l) && !t.has(e.id) && !t.has(e.installedPlugin?.servicePlugin?.id ?? e.id)) ||
            n.some((t) => F(e, t))
          )
            return !1
          let a = new Set(n.map(({ connectorId: e }) => (0, c.$)(e))),
            i = (e) => a.has((0, c.$)(e))
          return !B(e, i).some(i)
        },
        oY: P,
        px: L,
        t_: U,
        ye: async function (e, t, n, l) {
          if (null == t.serviceAccountId) throw Error("A Dot service account is required")
          let a = () => Z(e, t.accountId, l, e.get(u.chatGptAuthenticatedUserId$))
          ;(a(),
            await e.query.cancel(E, t),
            await p.Request.safeDelete("/aip/connectors/service_accounts/links/{link_id}", {
              parameters: { path: { link_id: encodeURIComponent(n.linkId) } },
              additionalHeaders: { ...(0, h.Ac)("codex"), "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: l },
              assertRequestCurrent: a,
              retry: "never",
            }),
            await e.query.invalidate(E, t))
        },
        zO: V,
      },
    )
  },
  QE3O(e, t, n) {
    var l = n("fo2r"),
      a = n("OiCI"),
      i = n("SPnB"),
      o = n("kzhd"),
      r = n("OWtl"),
      s = n("qr1N"),
      c = n("EEop"),
      d = n("df05"),
      u = n("cuPz")
    function p(e) {
      return {
        id: e.plugin.remotePluginId ?? e.plugin.id,
        name: e.plugin.name,
        scope: e.ownership?.scope,
        discoverability: e.discoverability,
        canonicalAppId: e.canonicalAppId,
      }
    }
    function g(e) {
      return { connectorId: e.connectorId, pluginId: "shared" === e.source ? void 0 : e.canonicalPluginId }
    }
    let m = (0, l.i1)(r.u, (e, { get: t }) => {
      let n = t(d.Jb, e),
        { data: l, error: r } = t(u.N6, e, { enabled: !1 }),
        m = t(u.oY)
      if (
        null == l ||
        (0, o.BB)(r) ||
        null == m ||
        t(i.chatGptAuthenticatedAccountId$) !== e.accountId ||
        t(a.tT) !== e.accountId
      )
        return null
      let f = null == n.error ? n.data : void 0,
        h = (0, d.n_)(l.connections, f),
        v = l.listings.map(({ id: e, connectorId: t, installedPlugin: n }) => ({
          ...(null == n ? { id: e, name: null } : p(n)),
          requestedId: e,
          connectorId: t,
        })),
        y = (0, s.eM)(
          t,
          { accountId: e.accountId, userId: m },
          h.items.map(g),
          v,
          l.workspaceConnections ?? [],
          (e) => {
            let n = t(c.hq, e)
            return { ...n, data: null == n.data ? void 0 : new Map([...n.data].map(([e, t]) => [e, p(t)])) }
          },
        ),
        I = new Set(),
        k = h.items.filter((e) => {
          let { connectorId: t, pluginId: n } = g(e),
            l = y.forConnection(t, n)
          return "unavailable" === l && "shared" === e.source && e.canDisconnect
            ? (I.add(e.linkId), !0)
            : "visible" === l
        }),
        b = y.isPending || (n.isEnabled && n.isPending),
        x =
          null == r &&
          (null == e.serviceAccountId || l.directConnectionsAvailable) &&
          null != l.workspaceConnections &&
          (!n.isEnabled || null != f) &&
          !y.isPending &&
          0 === y.retries.size,
        _ = l.directConnectionsAvailable && x,
        w = new Map(),
        C = l.listings.filter((t) => {
          if ("visible" !== y.forPlugin(t.id)) return !1
          if (null == e.serviceAccountId || !(0, u.n8)(t, l.workspaceInstalledIds, k)) return !0
          if (!_) return !1
          w.set(t.id, t)
          let n = t.installedPlugin?.servicePlugin?.id
          return (null != n && w.set(n, t), !1)
        })
      return {
        connectionsLoaded: _,
        connectionsPending: b,
        visibleInventoryLoaded: x,
        inventoryFailed: null != r,
        unconnectedDefaults: w,
        inventory: { ...l, listings: C, connections: { ...h, items: k } },
        hasUnresolvedInstalls: [...l.installedIds].some(
          (e) => !l.workspaceInstalledIds.has(e) && (null == y.forPlugin(e) || "unavailable" === y.forPlugin(e)),
        ),
        unavailableShareIds: I,
        retries: y.retries,
      }
    })
    n.d(t, {}, { k: m })
  },
  liQw(e, t, n) {
    var l = n("hOO0")
    function a(e, t, n) {
      let a = null == n ? void 0 : (0, l.$)(n)
      return e.filter((e) =>
        null != e.pluginId && null != t ? e.pluginId === t : null != a && (0, l.$)(e.connectorId) === a,
      )
    }
    n.d(
      t,
      {},
      {
        BO: function (e, t, n) {
          return a(e, t, n).filter((e) => e.canManage && !e.enabled)
        },
        _J: a,
        dH: function (e) {
          return e.available
            ? e.links.map((e) => ({
                linkId: e.link_id,
                name: e.name,
                description: e.description?.trim() || void 0,
                ownerName: e.owner_profile_name?.trim(),
                connectorId: e.connector_id,
                connectorName: e.connector_name,
                pluginId: e.canonical_plugin_id ?? null,
                enabled: e.enabled,
                canManage: !0 === e.can_manage,
                audienceDenied: "denied" === e.dot_audience_access,
              }))
            : []
        },
      },
    )
  },
  mHH7(e, t, n) {
    var l = n("OZum"),
      a = n("alO6"),
      i = n("Hkqr")
    n.d(
      t,
      {},
      {
        i: function ({ intl: e, resolvedApps: t, status: n }) {
          let o
          switch (n.type) {
            case "thinking":
              o =
                n.reasoningSummaryLine ??
                e.formatMessage({ id: "realtimeVoice.codexStatus.thinking", defaultMessage: "Thinking" })
              break
            case "tool":
              switch (n.tool.type) {
                case "command":
                  o = e.formatMessage({
                    id: "realtimeVoice.codexStatus.runningCommand",
                    defaultMessage: "Running command",
                  })
                  break
                case "file-change":
                  o = e.formatMessage(
                    {
                      id: "realtimeVoice.codexStatus.editingFiles",
                      defaultMessage: "Editing {count, plural, =0 {files} one {a file} other {# files}}",
                    },
                    { count: n.tool.fileCount },
                  )
                  break
                case "mcp":
                  if (null == t && null == n.tool.appContext) return null
                  o = (0, a.EP)({
                    pluginId: n.tool.pluginId,
                    appContext: n.tool.appContext,
                    completed: !1,
                    intl: e,
                    matchingApp:
                      null == t
                        ? null
                        : (0, i.Mf)({
                            appContext: n.tool.appContext,
                            apps: t,
                            functionName: n.tool.functionName,
                            serverName: n.tool.invocation.server,
                            toolName: n.tool.invocation.tool,
                          }),
                    serverName: n.tool.invocation.server,
                    source: n.tool.source,
                    toolArguments: n.tool.invocation.arguments,
                    toolName: n.tool.invocation.tool,
                  })
                  break
                case "dynamic":
                  o =
                    "wait_threads" === n.tool.tool
                      ? e.formatMessage({
                          id: "realtimeVoice.codexStatus.waitingForThread",
                          defaultMessage: "Waiting for chat",
                        })
                      : (0, l.g)(n.tool.tool, { style: "sentence" })
                  break
                case "web-search":
                  o = n.tool.query.trim()
                    ? e.formatMessage(
                        {
                          id: "realtimeVoice.codexStatus.searchingWebFor",
                          defaultMessage: "Searching the web for {query}",
                        },
                        { query: n.tool.query },
                      )
                    : e.formatMessage({
                        id: "realtimeVoice.codexStatus.searchingWeb",
                        defaultMessage: "Searching the web",
                      })
              }
          }
          let r = "tool" === n.type ? n.activeToolCount - 1 : 0
          return {
            additionalToolsLabel:
              r > 0
                ? e.formatMessage(
                    { id: "realtimeVoice.codexStatus.additionalTools", defaultMessage: "+{count} more" },
                    { count: r },
                  )
                : null,
            label: o,
          }
        },
      },
    )
  },
  pcVU(e, t, n) {
    n.d(t, { l: () => p })
    var l = n("SZCv"),
      a = n.n(l),
      i = n("fo2r"),
      o = n("hyoK"),
      r = n("OWtl"),
      s = n("Faus"),
      c = n("v1hC"),
      d = n("bwpB")
    function u(e) {
      return (
        ("commandExecution" === e.type ||
          "fileChange" === e.type ||
          "mcpToolCall" === e.type ||
          "dynamicToolCall" === e.type) &&
        "inProgress" === e.status
      )
    }
    let p = (0, i.i1)(
      r.u,
      ({ locator: e, hideWhileResponding: t }, { get: n }) => {
        let l = n(o._2, null == e ? null : { hostId: e.hostId, threadId: e.conversationId }),
          a = n(o.OM, l)
        return null == l || "inProgress" !== a
          ? null
          : (function (e, { hideWhileResponding: t = !0 } = {}) {
              if (e?.status !== "inProgress") return null
              let n = e.items.at(-1),
                l = e.items.filter(u)
              n?.type === "webSearch" && l.push(n)
              let a = l.at(-1)
              if (null != a)
                return {
                  type: "tool",
                  activeToolCount: l.length,
                  tool: (function (e) {
                    switch (e.type) {
                      case "commandExecution":
                        return { type: "command" }
                      case "fileChange":
                        return { type: "file-change", fileCount: e.changes.length }
                      case "mcpToolCall":
                        if ("codex_app" === e.server) return { type: "dynamic", tool: e.tool }
                        return {
                          type: "mcp",
                          appContext: e.appContext,
                          pluginId: e.pluginId,
                          functionName: `${e.server}__${e.tool}`,
                          invocation: { arguments: e.arguments, server: e.server, tool: e.tool },
                          source: (0, d.MO)({ resultMeta: e.result?._meta ?? null, serverName: e.server }),
                        }
                      case "dynamicToolCall":
                        return { type: "dynamic", tool: e.tool }
                      case "webSearch":
                        return { type: "web-search", query: e.query }
                    }
                  })(a),
                }
              if (t && n?.type === "agentMessage" && n.text.trim().length > 0) return null
              for (let t = e.items.length - 1; t >= 0; t -= 1) {
                let n = e.items[t]
                if (n?.type !== "reasoning") continue
                let l = (0, s.S3)((0, c.W)(n.summary))
                if (null != l) return { type: "thinking", reasoningSummaryLine: l }
              }
              return { type: "thinking", reasoningSummaryLine: null }
            })(
              {
                items: (n(o.hm, l) ?? []).flatMap((e) => {
                  let t = n(o.mz, { ...l, itemId: e })
                  return null == t ? [] : [t]
                }),
                status: a,
              },
              { hideWhileResponding: t },
            )
      },
      { isEqual: a() },
    )
  },
  f22a(e, t, n) {
    n.d(t, {
      OP: () => y,
      Qv: () => E,
      K1: () => T,
      gQ: () => k,
      Zr: () => N,
      rX: () => L,
      ov: () => q,
      b9: () => I,
      Lq: () => g,
      TI: () => P,
      LJ: () => S,
      sq: () => M,
      HZ: () => U,
      Pg: () => j,
      Qd: () => x,
      NZ: () => D,
      Pe: () => A,
      EH: () => b,
      cy: () => w,
    })
    var l = n("meUz"),
      a = n("HJEB"),
      i = n("pNUK"),
      o = n("SaEY"),
      r = n("SlNh"),
      s = n("MQKw"),
      c = n("oom3")
    let d = new Map(["Imagegen", "Sora", "PDF", "Doc", "Spreadsheet", "Playwright"].map((e, t) => [e.toLowerCase(), t]))
    var u = n("hbRe")
    let p = ["plugins", "apps", "mcps", "skills", "marketplace"]
    function g({ currentTab: e, isCurrentTabLoading: t, isPluginsEnabled: n, tabCounts: l }) {
      return n ? ("mcps" === e || t || l[e] > 0 ? e : (p.find((e) => l[e] > 0) ?? "mcps")) : "mcps"
    }
    function m(e) {
      return e.trim().toLowerCase()
    }
    function f(e) {
      let t = new Set()
      for (let n of e)
        if (null != n)
          for (let e of (function (e) {
            let t = m(e)
            if (0 === t.length) return []
            let n = t.replace(/[^a-z0-9]+/g, "")
            return n === t ? [t] : [t, n]
          })(n))
            t.add(e)
      return t
    }
    function h(e) {
      return f([(0, c.YU)(e.path), e.name, (0, a.l)(e.name), (0, u.nf)(e)])
    }
    function v(e) {
      return f([e.id, e.name, (0, a.l)(e.name)])
    }
    function y(e) {
      let t = new Set()
      for (let { skill: n } of e) for (let e of h(n)) t.add(e)
      return t
    }
    function I({ installedSkillMatchKeys: e, skill: t }) {
      for (let n of v(t)) if (e.has(n)) return !0
      return !1
    }
    function k({ installedSkills: e, skill: t }) {
      let n = v(t)
      for (let { skill: t } of e) for (let e of h(t)) if (n.has(e)) return t
      return null
    }
    function b({ installedRecommendedSkillIds: e, installedSkillMatchKeys: t, skills: n }) {
      return n.filter((n) => e.has(n.id) || !I({ installedSkillMatchKeys: t, skill: n }))
    }
    function x({ installedSkills: e, recommendedSkills: t }) {
      if (0 === t.length) return e
      let n = new Set()
      for (let e of t) for (let t of v(e)) n.add(t)
      return e.filter(({ skill: e }) => {
        for (let t of h(e)) if (n.has(t)) return !1
        return !0
      })
    }
    function _(e, t) {
      return 0 === e.length || t.join(" ").toLowerCase().includes(e)
    }
    function w(e, t) {
      let n = C(e)
      if (t?.summary.id === l.lKc && t.summary.installed && !(0, o.Ei)(t.summary) && !n.some(u.HS)) {
        let e = t.skills.find((e) => "plan:plan" === e.name)
        e?.path != null &&
          n.push({
            ...e,
            path: e.path,
            interface: e.interface ?? void 0,
            shortDescription: e.shortDescription ?? void 0,
            pluginId: t.summary.id,
            scope: "system",
            enabled: !1,
          })
      }
      return (0, c.i6)(n)
    }
    function C(e) {
      return e.flatMap((e) =>
        (0, u.HS)(e) ? [{ ...e, scope: "system" }] : (0, i.F)(e.path)?.pluginId == null ? [e] : [],
      )
    }
    function A({ recommendedSkills: e, skills: t }) {
      return null == e
        ? []
        : x({ installedSkills: (0, c.i6)(C(t).filter((e) => "user" === e.scope)), recommendedSkills: e })
    }
    function M({ skills: e, query: t }) {
      return 0 === t.length ? e : e.filter(({ skill: e }) => _(t, [e.name, (0, u.nf)(e), (0, s.a)(e)]))
    }
    function P({ query: e, suggestions: t }) {
      return (t ?? []).filter((t) => "skill" === t.type && _(e, [t.name, t.description]))
    }
    function j({ skills: e, query: t }) {
      return e.filter((e) => _(t, [e.name, e.description, e.shortDescription ?? ""]) || _(t, [(0, a.l)(e.name)]))
    }
    function D(e) {
      let t = []
      for (let n of e) {
        let e = d.get(m((0, a.l)(n.name)))
        ;(null != e || d.has(m(n.name))) && t.push({ skill: n, index: e ?? Number.MAX_SAFE_INTEGER })
      }
      return t.sort((e, t) => e.index - t.index).map(({ skill: e }) => e)
    }
    function S({ apps: e, locale: t, query: n }) {
      let l = new Intl.Collator(t, { sensitivity: "base" })
      return e.filter((e) => _(n, [e.name, e.description ?? ""])).sort((e, t) => l.compare(e.name, t.name))
    }
    function N(e) {
      let t = e.displayName?.trim()
      return null != t && t.length > 0 ? (0, r.qh)(t) : (0, r.qh)(e.name)
    }
    function E(e) {
      let t = e?.marketplaces
      if (!R(t)) return new Set()
      let n = new Set()
      for (let [e, l] of Object.entries(t))
        R(l) && "git" === l.source_type && "string" == typeof l.source && l.source.length > 0 && n.add(e)
      return n
    }
    function T(e) {
      let t = e?.marketplaces
      return R(t) ? new Set(Object.keys(t)) : new Set()
    }
    function L(e, t) {
      return !e.isBuiltIn && t.has(e.name)
    }
    function q(e, t) {
      return !e.isBuiltIn && t.has(e.name)
    }
    function U({ configuredMarketplaceNames: e, marketplaces: t, query: n }) {
      return t.filter((t) => !!L(t, e) && _(n, [N(t), t.name, t.path ?? ""]))
    }
    function R(e) {
      return null != e && "object" == typeof e && !Array.isArray(e)
    }
  },
}
//# sourceMappingURL=540835.f889d24ff6.js.map
