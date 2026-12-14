export const __rspack_esm_ids = [819365]
export const __webpack_modules__ = {
  bxoL(e, t, a) {
    a.d(
      t,
      {},
      {
        w: function (e) {
          return {
            id: e.id,
            name: e.name,
            description: e.description,
            logoUrl: e.iconUrl,
            logoUrlDark: e.iconUrlDark,
            iconAssets: null,
            iconDarkAssets: null,
            distributionChannel: e.distributionChannel,
            branding: null,
            appMetadata: null,
            labels: null,
            installUrl: e.installUrl,
            isAccessible: !1,
            isEnabled: !0,
            pluginDisplayNames: e.pluginDisplayNames ?? [],
          }
        },
      },
    )
  },
  sZSa(e, t, a) {
    let n = a("ASxG").aig().int().positive().catch(0x6400000)
    a.d(t, {}, { H: n })
  },
  wmRG(e, t, a) {
    a.d(t, { HostedPluginCreateDialog: () => es })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("Qj3r"),
      l = a("wBBm"),
      r = a("on57"),
      o = a("fo2r"),
      c = a("meUz"),
      u = a("AApV"),
      d = a("ppHj"),
      p = a("VsZQ"),
      g = a("Uokk"),
      h = a("u2dk"),
      m = a("yxN2"),
      f = a("OiCI"),
      x = a("bxoL"),
      _ = a("ygO2"),
      v = a("fUne"),
      j = a("mUDD"),
      y = a("bVeK"),
      b = a("zLIa"),
      M = a("ygu7"),
      C = a("Epxj"),
      A = a("ueue"),
      k = a("ecE5"),
      w = a("BSnr"),
      S = a("ZEx5")
    a("kfGJ")
    var D = a("hZax"),
      N = a("ARVD"),
      E = a("v2mk"),
      I = a("rvFo"),
      R = a("d635"),
      U = a("ASxG"),
      P = a("eShZ")
    let O = U.Ikc({
      detail: U.KCZ([
        U.YjP().trim().min(1),
        U.Ikc({ message: U.YjP().trim().min(1) }).transform(({ message: e }) => e),
      ]),
    })
    function z(e) {
      let t,
        a = (0, i.c)(8),
        { error: s } = e
      if (s instanceof P.FetchError) {
        if ("network" === s.errorKind) {
          let e
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(g.A, {
                  id: "plugins.create.archiveNetworkError",
                  defaultMessage: "Couldn't upload the plugin. Check your internet connection and try again.",
                })),
                (a[0] = e))
              : (e = a[0]),
            e
          )
        }
        if (429 === s.status) {
          let e
          return (
            a[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(g.A, {
                  id: "plugins.create.archiveRateLimited",
                  defaultMessage: "Too many upload attempts. Wait a moment and try again.",
                })),
                (a[1] = e))
              : (e = a[1]),
            e
          )
        }
        if (s.status >= 500) {
          let e
          return (
            a[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(g.A, {
                  id: "plugins.create.archiveServiceUnavailable",
                  defaultMessage:
                    "Couldn't add the plugin because the service is temporarily unavailable. Try again shortly.",
                })),
                (a[2] = e))
              : (e = a[2]),
            e
          )
        }
        if (s.status >= 400 && s.status < 500) {
          let e
          a[3] !== s.message
            ? ((e = (function (e) {
                try {
                  return O.safeParse(JSON.parse(e)).data?.detail ?? null
                } catch {
                  return null
                }
              })(s.message)),
              (a[3] = s.message),
              (a[4] = e))
            : (e = a[4])
          let t = e
          if (null != t) {
            let e
            return (
              a[5] !== t ? ((e = (0, n.jsx)(n.Fragment, { children: t })), (a[5] = t), (a[6] = e)) : (e = a[6]),
              e
            )
          }
        }
      }
      return (
        a[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(g.A, {
              id: "plugins.create.archiveFailedGeneric",
              defaultMessage: "Couldn't add plugin. Try again.",
            })),
            (a[7] = t))
          : (t = a[7]),
        t
      )
    }
    var T = a("sZSa")
    function L(e) {
      let t,
        a,
        s,
        l,
        r,
        o = (0, i.c)(17),
        {
          mode: c,
          canCreateMcpApp: u,
          canUploadArchive: d,
          isPending: p,
          onModeChange: h,
          onClose: m,
          submitButton: f,
        } = e
      o[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)(g.A, { id: "plugins.create.cancel", defaultMessage: "Cancel" })), (o[0] = t))
        : (t = o[0])
      let x = t
      o[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, n.jsx)(g.A, { id: "plugins.create.switchToMcp", defaultMessage: "Add custom MCP server" })),
          (o[1] = a))
        : (a = o[1])
      let v = a
      o[2] !== u || o[3] !== d || o[4] !== p || o[5] !== c || o[6] !== h
        ? ((s = ("archive" === c ? u : d)
            ? (0, n.jsx)(_.$, {
                className: "me-auto",
                color: "secondary",
                disabled: p,
                onClick: () => h("archive" === c ? "mcp" : "archive"),
                children:
                  "archive" === c
                    ? v
                    : (0, n.jsx)(g.A, {
                        id: "plugins.create.switchToArchive",
                        defaultMessage: "Upload plugin archive",
                      }),
              })
            : null),
          (o[2] = u),
          (o[3] = d),
          (o[4] = p),
          (o[5] = c),
          (o[6] = h),
          (o[7] = s))
        : (s = o[7])
      let y = "archive" === c ? "outlineGhost" : "ghost",
        b = "archive" === c ? "dialogAction" : void 0
      return (
        o[8] !== p || o[9] !== m || o[10] !== y || o[11] !== b
          ? ((l = (0, n.jsx)(_.$, { color: y, size: b, disabled: p, onClick: m, children: x })),
            (o[8] = p),
            (o[9] = m),
            (o[10] = y),
            (o[11] = b),
            (o[12] = l))
          : (l = o[12]),
        o[13] !== f || o[14] !== s || o[15] !== l
          ? ((r = (0, n.jsxs)(n.Fragment, {
              children: [
                null,
                (0, n.jsx)(n.Fragment, {
                  children: (0, n.jsxs)(j.Es, { className: "flex-wrap", children: [s, l, f] }),
                }),
              ],
            })),
            (o[13] = f),
            (o[14] = s),
            (o[15] = l),
            (o[16] = r))
          : (r = o[16]),
        r
      )
    }
    var K = a("OwuR")
    let q = (0, a("H5Qk").YK)({
      "tunnel-network-denied": {
        id: "chatgpt.connectors.network_access_denied",
        defaultMessage:
          "Access to this connection is restricted by your organization's network policy. Contact your administrator for help.",
      },
      "tunnel-unavailable": {
        id: "plugins.create.tunnelUnavailable",
        defaultMessage:
          "The tunnel client isn't connected. Make sure tunnel-client is running with the correct tunnel ID and organization, then try again.",
      },
      "server-unreachable": {
        id: "plugins.create.serverUnreachable",
        defaultMessage:
          "Couldn't reach the MCP server. Check the server URL and network access. If you're using a tunnel, make sure tunnel-client is running and connected.",
      },
      "server-not-found": {
        id: "plugins.create.serverNotFound",
        defaultMessage:
          "The MCP endpoint wasn't found. Check the server URL or tunnel ID. For tunnels, make sure tunnel-client is running and connected.",
      },
      "server-auth-rejected": {
        id: "plugins.create.serverAuthRejected",
        defaultMessage:
          "The MCP server denied access. Check your authentication settings and, if using a tunnel, its workspace access.",
      },
      "invalid-server-response": {
        id: "plugins.create.invalidServerResponse",
        defaultMessage:
          "The server couldn't complete MCP setup. Check that the endpoint supports MCP and returns valid initialization and tool responses.",
      },
      "oauth-registration-failed": {
        id: "plugins.create.oauthRegistrationFailed",
        defaultMessage:
          "Couldn't register an OAuth client. Check the server's registration support or enter your client details in Advanced OAuth settings.",
      },
      "invalid-configuration": {
        id: "plugins.create.invalidConfiguration",
        defaultMessage:
          "Some app settings were rejected. Check the server URL or tunnel ID, icon, and authentication settings, then try again.",
      },
      "request-too-large": {
        id: "plugins.create.requestTooLarge",
        defaultMessage:
          "The app setup request or server response is too large. Reduce the icon or MCP payload size, then try again.",
      },
      "rate-limited": {
        id: "plugins.create.rateLimited",
        defaultMessage:
          "App setup was rate limited. Wait a moment before trying again. If you're using a tunnel, also check that its client is running and connected.",
      },
      "service-unavailable": {
        id: "plugins.create.serviceUnavailable",
        defaultMessage: "A service needed to create the app is temporarily unavailable. Try again shortly.",
      },
      "sign-in-required": {
        id: "plugins.create.signInRequired",
        defaultMessage: "ChatGPT couldn't authorize this request. Refresh the page or sign in again, then retry.",
      },
      "network-error": {
        id: "plugins.create.networkError",
        defaultMessage: "Couldn't connect to ChatGPT. Check your internet connection and try again.",
      },
      "developer-mode-required": {
        id: "plugins.create.developerModeRequired",
        defaultMessage: "Enable Developer mode in ChatGPT settings before creating an MCP app",
      },
      "custom-app-not-allowed": {
        id: "plugins.create.customAppNotAllowed",
        defaultMessage:
          "Custom apps aren't allowed in this context. Check your workspace permissions or security settings",
      },
      "invalid-target": { id: "plugins.create.invalidTarget", defaultMessage: "Enter a valid server URL or tunnel ID" },
      "invalid-icon": { id: "plugins.create.iconError", defaultMessage: "Choose a PNG file no larger than 10 KB" },
      "invalid-oauth-endpoints": {
        id: "plugins.create.oauthEndpointsRequired",
        defaultMessage: "Enter both OAuth endpoints for manual setup",
      },
      "invalid-oauth-url": { id: "plugins.create.invalidOauthUrl", defaultMessage: "Enter valid OAuth endpoint URLs" },
      "oauth-unavailable": {
        id: "plugins.create.oauthUnavailable",
        defaultMessage: "Couldn't discover OAuth settings. Check the server URL or enter settings manually",
      },
      "name-already-exists": {
        id: "plugins.create.nameAlreadyExists",
        defaultMessage: "An app with this name already exists. Choose another name",
      },
      "oauth-private-key-required": {
        id: "plugins.create.oauth.privateKeyRequired",
        defaultMessage: "Enter a private key in PEM format",
      },
      "oauth-client-id-required": {
        id: "plugins.create.oauthClientIdRequired",
        defaultMessage: "Enter an OAuth client ID in Advanced OAuth settings",
      },
      "icon-read-failed": {
        id: "plugins.create.iconReadFailed",
        defaultMessage: "Couldn't read the icon. Choose another file.",
      },
      unknown: { id: "plugins.create.appFailedGeneric", defaultMessage: "Couldn't create MCP app. Try again." },
    })
    function F(e) {
      let t,
        a = (0, i.c)(2),
        { error: s } = e,
        l = q[(0, K.Yr)(s) ?? "unknown"]
      return (a[0] !== l ? ((t = (0, n.jsx)(g.A, { ...l })), (a[0] = l), (a[1] = t)) : (t = a[1]), t)
    }
    var G = a("MM0V"),
      H = a("NXhR"),
      B = a("ZtSy")
    function $(e) {
      let t,
        a,
        s,
        l,
        r,
        o,
        c,
        u,
        d,
        h,
        m = (0, i.c)(22),
        { children: f, connection: x, isPending: _, onChange: v } = e
      ;((0, p.A)(),
        m[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(g.A, { id: "plugins.create.connection", defaultMessage: "Connection" })), (m[0] = t))
          : (t = m[0]))
      let j = t
      m[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, n.jsx)(g.A, { id: "plugins.create.serverUrl", defaultMessage: "Server URL" })), (m[1] = a))
        : (a = m[1])
      let y = a
      m[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, n.jsx)(g.A, { id: "plugins.create.tunnel", defaultMessage: "Tunnel" })), (m[2] = s))
        : (s = m[2])
      let b = s
      m[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = (0, n.jsx)("legend", { className: "font-medium", children: j })), (m[3] = l))
        : (l = m[3])
      let M = "url" === x
      ;(m[4] !== v ? ((r = () => v("url")), (m[4] = v), (m[5] = r)) : (r = m[5]),
        m[6] !== _ || m[7] !== M || m[8] !== r
          ? ((o = (0, n.jsxs)("label", {
              className: "flex items-center gap-1",
              children: [
                (0, n.jsx)("input", { type: "radio", name: "mcp-connection", disabled: _, checked: M, onChange: r }),
                y,
              ],
            })),
            (m[6] = _),
            (m[7] = M),
            (m[8] = r),
            (m[9] = o))
          : (o = m[9]))
      let C = "tunnel" === x
      return (
        m[10] !== v ? ((c = () => v("tunnel")), (m[10] = v), (m[11] = c)) : (c = m[11]),
        m[12] !== _ || m[13] !== C || m[14] !== c
          ? ((u = (0, n.jsxs)("label", {
              className: "flex items-center gap-1",
              children: [
                (0, n.jsx)("input", { type: "radio", name: "mcp-connection", disabled: _, checked: C, onChange: c }),
                b,
              ],
            })),
            (m[12] = _),
            (m[13] = C),
            (m[14] = c),
            (m[15] = u))
          : (u = m[15]),
        m[16] !== u || m[17] !== o
          ? ((d = (0, n.jsxs)("div", { className: "flex gap-4", children: [o, u] })),
            (m[16] = u),
            (m[17] = o),
            (m[18] = d))
          : (d = m[18]),
        m[19] !== f || m[20] !== d
          ? ((h = (0, n.jsxs)(n.Fragment, {
              children: [
                null,
                (0, n.jsx)(n.Fragment, {
                  children: (0, n.jsxs)("fieldset", { className: "flex flex-col gap-2", children: [l, d, f] }),
                }),
              ],
            })),
            (m[19] = f),
            (m[20] = d),
            (m[21] = h))
          : (h = m[21]),
        h
      )
    }
    function X(e) {
      let t,
        a,
        s,
        l,
        r,
        o,
        c,
        d,
        p,
        h = (0, i.c)(20),
        { trusted: m, isPending: f, onTrustedChange: x } = e,
        _ = (0, u.useId)(),
        v = (0, u.useId)()
      ;(h[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)(g.A, {
            id: "chatgpt.apps.custom.creation.risk.description",
            defaultMessage:
              "Only connect to MCP servers you trust. An untrusted server may access or steal information shared through app use, or trick ChatGPT into using tools in unintended ways, including changing or deleting data.",
          })),
          (h[0] = t))
        : (t = h[0]),
        h[1] !== _
          ? ((a = (0, n.jsx)("span", { id: _, className: "text-xs text-secondary", children: t })),
            (h[1] = _),
            (h[2] = a))
          : (a = h[2]))
      let j = a
      return (
        h[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(y.Ko7, { className: "text-warning" })), (h[3] = s))
          : (s = h[3]),
        h[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(G.l, {
              type: "warning",
              variant: "callout",
              layout: "inline",
              icon: s,
              content: (0, n.jsx)(g.A, {
                id: "plugins.create.riskNotice",
                defaultMessage: "Custom MCP servers introduce risk. <link>Learn more</link>",
                values: { link: Y },
              }),
            })),
            (h[4] = l))
          : (l = h[4]),
        h[5] !== v || h[6] !== f || h[7] !== x || h[8] !== m || h[9] !== _
          ? ((r = (0, n.jsx)(H.S, {
              "aria-labelledby": v,
              "aria-describedby": _,
              checked: m,
              disabled: f,
              onCheckedChange: x,
            })),
            (h[5] = v),
            (h[6] = f),
            (h[7] = x),
            (h[8] = m),
            (h[9] = _),
            (h[10] = r))
          : (r = h[10]),
        h[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(g.A, {
              id: "createCustomConnectorModal.acceptLabelTitle",
              defaultMessage: "I understand and want to continue",
            })),
            (h[11] = o))
          : (o = h[11]),
        h[12] !== v
          ? ((c = (0, n.jsx)("span", { id: v, className: "font-medium", children: o })), (h[12] = v), (h[13] = c))
          : (c = h[13]),
        h[14] !== c || h[15] !== j
          ? ((d = (0, n.jsxs)("span", { className: "flex min-w-0 flex-col gap-1", children: [c, j] })),
            (h[14] = c),
            (h[15] = j),
            (h[16] = d))
          : (d = h[16]),
        h[17] !== r || h[18] !== d
          ? ((p = (0, n.jsxs)("div", {
              className: "flex flex-col gap-3",
              children: [
                l,
                (0, n.jsx)(S.t, {
                  variant: "form",
                  dividers: !1,
                  children: (0, n.jsxs)("label", {
                    className: "relative flex items-center gap-3 p-4",
                    children: [r, d],
                  }),
                }),
              ],
            })),
            (h[17] = r),
            (h[18] = d),
            (h[19] = p))
          : (p = h[19]),
        p
      )
    }
    function Y(e) {
      return (0, n.jsx)(B.G, {
        href: "https://platform.openai.com/docs/mcp#risks-and-safety",
        openTarget: "external-browser",
        initiator: "open_in_browser_bridge",
        underline: "always",
        children: e,
      })
    }
    var J = a("oo2L"),
      Z = a("uuN8"),
      V = a("nzx4"),
      W = a("sMz9"),
      Q = a("kK7d")
    function ee(e) {
      let t,
        a,
        l,
        r,
        o,
        c,
        u,
        d,
        h,
        m,
        f,
        x,
        v,
        j,
        M,
        C,
        A,
        k,
        D,
        N,
        E,
        R,
        U,
        P,
        O,
        z,
        T,
        L,
        q,
        F,
        B,
        $,
        X,
        Y,
        ee,
        ei,
        es,
        el,
        er,
        eo,
        ec,
        eu,
        ed,
        ep,
        eg,
        eh,
        em,
        ef,
        ex,
        e_,
        ev,
        ej,
        ey,
        eb,
        eM,
        eC,
        eA,
        ek,
        ew,
        eS,
        eD,
        eN,
        eE,
        eI = (0, i.c)(175),
        {
          accountId: eR,
          target: eU,
          hasPreconfiguredOAuthClient: eP,
          allowPrivateKeyJwt: eO,
          value: ez,
          disabled: eT,
          onChange: eL,
        } = e,
        eK = void 0 !== eO && eO,
        eq = (0, p.A)()
      eI[0] !== eq
        ? ((t = eq.formatMessage({
            id: "plugins.create.oauth.listPlaceholder",
            defaultMessage: "One value per line or comma-separated",
          })),
          (eI[0] = eq),
          (eI[1] = t))
        : (t = eI[1])
      let eF = t
      eI[2] !== eq
        ? ((a = eq.formatMessage({ id: "plugins.create.oauth.urlPlaceholder", defaultMessage: "https://example.com" })),
          (eI[2] = eq),
          (eI[3] = a))
        : (a = eI[3])
      let eG = a
      eI[4] !== ez.clientMode || eI[5] !== ez.config
        ? ((l = (0, K.u_)(ez.config, ez.clientMode)), (eI[4] = ez.clientMode), (eI[5] = ez.config), (eI[6] = l))
        : (l = eI[6])
      let eH = l
      eI[7] !== eK || eI[8] !== ez ? ((r = (0, K.Lx)(ez, eK)), (eI[7] = eK), (eI[8] = ez), (eI[9] = r)) : (r = eI[9])
      let eB = r,
        e$ = eK && "private_key_jwt" === eB
      eI[10] !== ez.config.authorization_response_iss_parameter_supported ||
      eI[11] !== ez.config.authorization_server_base
        ? ((o =
            !0 === ez.config.authorization_response_iss_parameter_supported &&
            !!ez.config.authorization_server_base?.trim()),
          (eI[10] = ez.config.authorization_response_iss_parameter_supported),
          (eI[11] = ez.config.authorization_server_base),
          (eI[12] = o))
        : (o = eI[12])
      let eX = o
      eI[13] !== eR || eI[14] !== eX || eI[15] !== eU
        ? ((c = ["plugins", "mcp-oauth-callback", eR, eU, eX]),
          (eI[13] = eR),
          (eI[14] = eX),
          (eI[15] = eU),
          (eI[16] = c))
        : (c = eI[16])
      let eY = "DCR" !== eH && !eT
      ;(eI[17] !== eR || eI[18] !== eX || eI[19] !== eU
        ? ((u = async (e) => {
            let { signal: t } = e,
              [a, n] = await Promise.all([
                (0, J.Tj)(),
                eX
                  ? null
                  : Q.CodexRequest.safeGet("/aip/connectors/oauth/callback_id", {
                      surface: "plugin_management",
                      additionalHeaders: { [J.ok]: (0, J.MR)(), "ChatGPT-Account-Id": eR },
                      parameters: { query: eU },
                      signal: t,
                    }),
              ])
            return (0, K.Xw)(a, n?.callback_id ?? null)
          }),
          (eI[17] = eR),
          (eI[18] = eX),
          (eI[19] = eU),
          (eI[20] = u))
        : (u = eI[20]),
        eI[21] !== c || eI[22] !== eY || eI[23] !== u
          ? ((d = { queryKey: c, enabled: eY, staleTime: I.D.FIVE_MINUTES, retry: !1, queryFn: u }),
            (eI[21] = c),
            (eI[22] = eY),
            (eI[23] = u),
            (eI[24] = d))
          : (d = eI[24]))
      let { data: eJ, isPending: eZ, isError: eV, refetch: eW } = (0, s.I)(d)
      ;(eI[25] === Symbol.for("react.memo_cache_sentinel")
        ? ((h = (0, n.jsx)(w.X.Header, {
            size: "compact",
            spacing: "compact",
            title: (0, n.jsx)(g.A, {
              id: "plugins.create.oauth.oauthClientSetupTitle",
              defaultMessage: "Client registration",
            }),
          })),
          (eI[25] = h))
        : (h = eI[25]),
        eI[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, n.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, n.jsx)(g.A, {
                id: "plugins.create.oauth.oauthClientModeDescription",
                defaultMessage:
                  "Choose whether ChatGPT should use your client credentials, Dynamic Client Registration (DCR), or Client Identifier Metadata Document (CIMD). See the <link>MCP client registration approaches</link>.",
                values: { link: en },
              }),
            })),
            (eI[26] = m))
          : (m = eI[26]),
        eI[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(g.A, {
              id: "plugins.create.oauth.registrationMethod",
              defaultMessage: "Registration method",
            })),
            (eI[27] = f))
          : (f = eI[27]),
        eI[28] !== eL || eI[29] !== ez
          ? ((x = (e) => {
              let t = e.target.value
              ;("USER_DEFINED" === t || "DCR" === t || "CIMD" === t) && eL({ ...ez, clientMode: t })
            }),
            (eI[28] = eL),
            (eI[29] = ez),
            (eI[30] = x))
          : (x = eI[30]),
        eI[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, n.jsx)("option", {
              value: "USER_DEFINED",
              children: (0, n.jsx)(g.A, {
                id: "plugins.create.oauth.userDefined",
                defaultMessage: "User-Defined OAuth Client",
              }),
            })),
            (eI[31] = v))
          : (v = eI[31]),
        eI[32] !== ez.config.registration_url
          ? ((j = ez.config.registration_url?.trim()), (eI[32] = ez.config.registration_url), (eI[33] = j))
          : (j = eI[33]))
      let eQ = !j
      ;(eI[34] !== ez.config.registration_url
        ? ((M = ez.config.registration_url?.trim()
            ? (0, n.jsx)(g.A, { id: "plugins.create.oauth.dcr", defaultMessage: "Dynamic Client Registration (DCR)" })
            : (0, n.jsx)(g.A, {
                id: "plugins.create.oauth.dcrUnavailable",
                defaultMessage: "Dynamic Client Registration (DCR) (Unavailable)",
              })),
          (eI[34] = ez.config.registration_url),
          (eI[35] = M))
        : (M = eI[35]),
        eI[36] !== eQ || eI[37] !== M
          ? ((C = (0, n.jsx)("option", { value: "DCR", disabled: eQ, children: M })),
            (eI[36] = eQ),
            (eI[37] = M),
            (eI[38] = C))
          : (C = eI[38]))
      let e1 = !ez.config.client_id_metadata_document_supported
      return (
        eI[39] !== ez.config.client_id_metadata_document_supported
          ? ((A = ez.config.client_id_metadata_document_supported
              ? (0, n.jsx)(g.A, {
                  id: "plugins.create.oauth.cimd",
                  defaultMessage: "Client Identifier Metadata Document (CIMD)",
                })
              : (0, n.jsx)(g.A, {
                  id: "plugins.create.oauth.cimdRegistrationUnavailable",
                  defaultMessage: "Client Identifier Metadata Document (CIMD) (Unavailable)",
                })),
            (eI[39] = ez.config.client_id_metadata_document_supported),
            (eI[40] = A))
          : (A = eI[40]),
        eI[41] !== e1 || eI[42] !== A
          ? ((k = (0, n.jsx)("option", { value: "CIMD", disabled: e1, children: A })),
            (eI[41] = e1),
            (eI[42] = A),
            (eI[43] = k))
          : (k = eI[43]),
        eI[44] !== eH || eI[45] !== x || eI[46] !== C || eI[47] !== k
          ? ((D = (0, n.jsxs)("label", {
              className: "flex flex-col gap-1",
              children: [
                f,
                (0, n.jsxs)("select", {
                  className: "h-9 rounded-md border border-primary-outline bg-primary-soft px-2.5 text-sm text-default",
                  value: eH,
                  onChange: x,
                  children: [v, C, k],
                }),
              ],
            })),
            (eI[44] = eH),
            (eI[45] = x),
            (eI[46] = C),
            (eI[47] = k),
            (eI[48] = D))
          : (D = eI[48]),
        eI[49] !== eH
          ? ((N =
              "DCR" === eH
                ? (0, n.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, n.jsx)(g.A, {
                      id: "plugins.create.oauth.oauthClientModeDcrDescription",
                      defaultMessage:
                        "ChatGPT will dynamically register an OAuth client using the Registration URL in the OAuth endpoints section.",
                    }),
                  })
                : null),
            (eI[49] = eH),
            (eI[50] = N))
          : (N = eI[50]),
        eI[51] !== eH
          ? ((E =
              "CIMD" === eH
                ? (0, n.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, n.jsx)(g.A, {
                      id: "plugins.create.oauth.oauthClientModeCimdDescription",
                      defaultMessage:
                        "ChatGPT will use a Client Identifier Metadata Document instead of manually entered client credentials.",
                    }),
                  })
                : null),
            (eI[51] = eH),
            (eI[52] = E))
          : (E = eI[52]),
        eI[53] !== eH || eI[54] !== eP || eI[55] !== e$
          ? ((R =
              "USER_DEFINED" === eH
                ? (0, n.jsx)("p", {
                    className: "text-xs text-secondary",
                    children:
                      eP && !e$
                        ? (0, n.jsx)(g.A, {
                            id: "plugins.create.oauth.preconfiguredClientDescription",
                            defaultMessage:
                              "OpenAI already has a preconfigured OAuth client for this MCP server. Leave the client ID empty to use it, or enter your own client credentials to override it.",
                          })
                        : (0, n.jsx)(g.A, {
                            id: "plugins.create.oauth.oauthClientModeUserDefinedDescription",
                            defaultMessage: "Use your own OAuth client credentials for this connector",
                          }),
                  })
                : null),
            (eI[53] = eH),
            (eI[54] = eP),
            (eI[55] = e$),
            (eI[56] = R))
          : (R = eI[56]),
        eI[57] !== ez.config.registration_url || eI[58] !== ez.discovered
          ? ((U =
              ez.discovered && !ez.config.registration_url?.trim()
                ? (0, n.jsx)(G.l, {
                    type: "warning",
                    variant: "callout",
                    density: "compact",
                    content: (0, n.jsx)(g.A, {
                      id: "plugins.create.oauth.oauthClientModeDcrUnavailableDescription",
                      defaultMessage:
                        "DCR is unavailable until a Registration URL is present in the OAuth endpoints section below.",
                    }),
                  })
                : null),
            (eI[57] = ez.config.registration_url),
            (eI[58] = ez.discovered),
            (eI[59] = U))
          : (U = eI[59]),
        eI[60] !== ez.config.client_id_metadata_document_supported || eI[61] !== ez.discovered
          ? ((P =
              ez.discovered && !ez.config.client_id_metadata_document_supported
                ? (0, n.jsx)(G.l, {
                    type: "warning",
                    variant: "callout",
                    density: "compact",
                    content: (0, n.jsx)(g.A, {
                      id: "plugins.create.oauth.oauthClientModeCimdUnavailableDescription",
                      defaultMessage: "CIMD is unavailable because the server did not advertise CIMD support.",
                    }),
                  })
                : null),
            (eI[60] = ez.config.client_id_metadata_document_supported),
            (eI[61] = ez.discovered),
            (eI[62] = P))
          : (P = eI[62]),
        eI[63] !== eJ ||
        eI[64] !== eV ||
        eI[65] !== eZ ||
        eI[66] !== eH ||
        eI[67] !== eT ||
        eI[68] !== eq ||
        eI[69] !== eW
          ? ((O =
              "DCR" !== eH
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsxs)("label", {
                        className: "flex flex-col gap-1",
                        children: [
                          (0, n.jsx)(g.A, { id: "plugins.create.oauth.callbackUrl", defaultMessage: "Callback URL" }),
                          (0, n.jsx)(b.pd, {
                            readOnly: !0,
                            value:
                              eJ?.redirect ??
                              (eZ
                                ? eq.formatMessage({
                                    id: "plugins.create.oauth.callbackLoading",
                                    defaultMessage: "Loading callback URL\u2026",
                                  })
                                : eq.formatMessage({
                                    id: "plugins.create.oauth.callbackUnavailable",
                                    defaultMessage: "Could not load callback URL",
                                  })),
                            trailingControl: (0, n.jsx)(Z.i, {
                              ariaLabel: eq.formatMessage({
                                id: "plugins.create.oauth.copyCallbackUrl",
                                defaultMessage: "Copy callback URL",
                              }),
                              isDisabled: null == eJ || eT,
                              onCopy: (e) => null != eJ && (0, W.lW)(eJ.redirect, e),
                            }),
                          }),
                        ],
                      }),
                      "CIMD" === eH
                        ? (0, n.jsxs)("label", {
                            className: "flex flex-col gap-1",
                            children: [
                              (0, n.jsx)(g.A, {
                                id: "plugins.create.oauth.cimdUrl",
                                defaultMessage: "CIMD client metadata URL",
                              }),
                              (0, n.jsx)(b.pd, {
                                readOnly: !0,
                                value:
                                  eJ?.metadata ??
                                  (eZ
                                    ? eq.formatMessage({
                                        id: "plugins.create.oauth.cimdLoading",
                                        defaultMessage: "Loading CIMD URL\u2026",
                                      })
                                    : eq.formatMessage({
                                        id: "plugins.create.oauth.cimdUrlUnavailable",
                                        defaultMessage: "Could not load CIMD URL",
                                      })),
                                trailingControl: (0, n.jsx)(Z.i, {
                                  ariaLabel: eq.formatMessage({
                                    id: "plugins.create.oauth.copyCimdUrl",
                                    defaultMessage: "Copy CIMD URL",
                                  }),
                                  isDisabled: null == eJ || eT,
                                  onCopy: (e) => null != eJ && (0, W.lW)(eJ.metadata, e),
                                }),
                              }),
                            ],
                          })
                        : null,
                      eV
                        ? (0, n.jsxs)("div", {
                            role: "alert",
                            className: "flex flex-col gap-1 text-danger",
                            children: [
                              (0, n.jsx)(g.A, {
                                id: "plugins.create.oauth.callbackFailed",
                                defaultMessage: "Couldn\u2019t load the callback URL",
                              }),
                              (0, n.jsx)(_.$, {
                                color: "ghost",
                                onClick: () => void eW(),
                                children: (0, n.jsx)(g.A, {
                                  id: "plugins.create.oauth.retryCallback",
                                  defaultMessage: "Retry",
                                }),
                              }),
                            ],
                          })
                        : null,
                    ],
                  })
                : null),
            (eI[63] = eJ),
            (eI[64] = eV),
            (eI[65] = eZ),
            (eI[66] = eH),
            (eI[67] = eT),
            (eI[68] = eq),
            (eI[69] = eW),
            (eI[70] = O))
          : (O = eI[70]),
        eI[71] !== eK ||
        eI[72] !== eH ||
        eI[73] !== eP ||
        eI[74] !== eq ||
        eI[75] !== eL ||
        eI[76] !== eB ||
        eI[77] !== e$ ||
        eI[78] !== ez
          ? ((z =
              "USER_DEFINED" === eH
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsxs)("label", {
                        className: "flex flex-col gap-1",
                        children: [
                          (0, n.jsx)(g.A, {
                            id: "plugins.create.oauth.clientIdLabel",
                            defaultMessage: "OAuth client ID",
                          }),
                          (0, n.jsx)(b.pd, {
                            autoComplete: "off",
                            placeholder:
                              eP && !e$
                                ? eq.formatMessage({
                                    id: "plugins.create.oauth.clientIdOptionalPlaceholder",
                                    defaultMessage: "OAuth Client ID (Optional)",
                                  })
                                : eq.formatMessage({
                                    id: "plugins.create.oauth.clientIdPlaceholder",
                                    defaultMessage: "OAuth Client ID",
                                  }),
                            required: !1 === eP || e$ || !!ez.clientSecret.trim(),
                            value: ez.clientId,
                            onChange: (e) => eL({ ...ez, clientId: e.target.value }),
                          }),
                        ],
                      }),
                      e$
                        ? null
                        : (0, n.jsxs)("label", {
                            className: "flex flex-col gap-1",
                            children: [
                              (0, n.jsx)(g.A, {
                                id: "plugins.create.oauth.clientSecretLabel",
                                defaultMessage: "OAuth client secret",
                              }),
                              (0, n.jsx)(b.pd, {
                                type: "password",
                                autoComplete: "off",
                                placeholder: eq.formatMessage({
                                  id: "plugins.create.oauth.clientSecretPlaceholder",
                                  defaultMessage: "OAuth Client Secret (Optional)",
                                }),
                                value: ez.clientSecret,
                                onChange: (e) => eL({ ...ez, clientSecret: e.target.value }),
                              }),
                            ],
                          }),
                      (0, n.jsxs)("label", {
                        className: "flex flex-col gap-1",
                        children: [
                          (0, n.jsx)(g.A, {
                            id: "plugins.create.oauth.tokenAuthMethod",
                            defaultMessage: "Token endpoint auth method",
                          }),
                          (0, n.jsx)("select", {
                            className:
                              "h-9 rounded-md border border-primary-outline bg-primary-soft px-2.5 text-sm text-default",
                            value: eB,
                            onChange: (e) => {
                              eL({ ...ez, tokenAuthMethod: e.target.value })
                            },
                            children: (0, K.cK)(ez, eK).map((e) =>
                              (0, n.jsx)(
                                "option",
                                { value: e, disabled: "none" === e && !!ez.clientSecret.trim(), children: e },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                      e$
                        ? (0, n.jsxs)(n.Fragment, {
                            children: [
                              (0, n.jsxs)("label", {
                                className: "flex flex-col gap-1",
                                children: [
                                  (0, n.jsx)(g.A, {
                                    id: "plugins.create.oauth.privateKeyPemLabel",
                                    defaultMessage: "Private key (PEM)",
                                  }),
                                  (0, n.jsx)(b.TM, {
                                    autoComplete: "off",
                                    spellCheck: !1,
                                    "data-dd-privacy": "mask",
                                    required: !0,
                                    rows: 3,
                                    value: ez.privateKeyPem,
                                    onChange: (e) => eL({ ...ez, privateKeyPem: e.target.value }),
                                  }),
                                ],
                              }),
                              (0, n.jsxs)("label", {
                                className: "flex flex-col gap-1",
                                children: [
                                  (0, n.jsx)(g.A, {
                                    id: "plugins.create.oauth.privateKeyJwtKidLabel",
                                    defaultMessage: "Key ID (optional)",
                                  }),
                                  (0, n.jsx)(b.pd, {
                                    autoComplete: "off",
                                    value: ez.privateKeyJwtKid,
                                    onChange: (e) => eL({ ...ez, privateKeyJwtKid: e.target.value }),
                                  }),
                                ],
                              }),
                            ],
                          })
                        : null,
                    ],
                  })
                : null),
            (eI[71] = eK),
            (eI[72] = eH),
            (eI[73] = eP),
            (eI[74] = eq),
            (eI[75] = eL),
            (eI[76] = eB),
            (eI[77] = e$),
            (eI[78] = ez),
            (eI[79] = z))
          : (z = eI[79]),
        eI[80] !== D ||
        eI[81] !== N ||
        eI[82] !== E ||
        eI[83] !== R ||
        eI[84] !== U ||
        eI[85] !== P ||
        eI[86] !== O ||
        eI[87] !== z
          ? ((T = (0, n.jsx)(S.t, {
              variant: "form",
              dividers: !1,
              children: (0, n.jsxs)("div", {
                className: "flex flex-col gap-3 p-4",
                children: [h, m, D, N, E, R, U, P, O, z],
              }),
            })),
            (eI[80] = D),
            (eI[81] = N),
            (eI[82] = E),
            (eI[83] = R),
            (eI[84] = U),
            (eI[85] = P),
            (eI[86] = O),
            (eI[87] = z),
            (eI[88] = T))
          : (T = eI[88]),
        eI[89] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (0, n.jsx)(g.A, { id: "plugins.create.oauth.scopeTitle", defaultMessage: "Scopes" })), (eI[89] = L))
          : (L = eI[89]),
        eI[90] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (0, n.jsx)(w.X.Header, {
              size: "compact",
              spacing: "compact",
              title: L,
              subtitle: (0, n.jsx)(g.A, {
                id: "plugins.create.oauth.scopeSectionDescription.additiveDefaults",
                defaultMessage:
                  "Base scopes are always requested. Today, if every selected tool defines OAuth scope tags, ChatGPT requests those tool scopes plus base scopes. Otherwise it requests the default scopes in addition. See the <link>Apps SDK tool descriptor docs</link>.",
                values: { link: ea },
              }),
            })),
            (eI[90] = q))
          : (q = eI[90]),
        eI[91] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = (0, n.jsx)("legend", {
              className: "font-medium",
              children: (0, n.jsx)(g.A, { id: "plugins.create.oauth.defaultScopes", defaultMessage: "Default scopes" }),
            })),
            (eI[91] = F))
          : (F = eI[91]),
        eI[92] === Symbol.for("react.memo_cache_sentinel")
          ? ((B = (0, n.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, n.jsx)(g.A, {
                id: "plugins.create.oauth.requestedScopesDescription",
                defaultMessage:
                  "Choose the default scopes ChatGPT requests when tool-level OAuth scope tags are not defined for every selected tool.",
              }),
            })),
            (eI[92] = B))
          : (B = eI[92]),
        eI[93] !== eT || eI[94] !== eF || eI[95] !== eL || eI[96] !== ez
          ? (($ = (0, n.jsxs)("fieldset", {
              className: "flex flex-col gap-2",
              children: [
                F,
                B,
                ez.discovered
                  ? (0, n.jsxs)(n.Fragment, {
                      children: [
                        [...new Set(ez.config.scopes_supported)].map((e) =>
                          (0, n.jsxs)(
                            "label",
                            {
                              className: "relative flex items-center gap-2",
                              children: [
                                (0, n.jsx)(H.S, {
                                  disabled: eT,
                                  checked: (0, K.UK)(ez.scopes).includes(e),
                                  onCheckedChange: (t) =>
                                    eL({
                                      ...ez,
                                      scopes: (t
                                        ? [...(0, K.UK)(ez.scopes), e]
                                        : (0, K.UK)(ez.scopes).filter((t) => t !== e)
                                      ).join("\n"),
                                    }),
                                }),
                                (0, n.jsx)("span", { className: "select-text", children: e }),
                              ],
                            },
                            e,
                          ),
                        ),
                        0 === (ez.config.scopes_supported ?? []).length
                          ? (0, n.jsx)("p", {
                              className: "text-sm text-secondary",
                              children: (0, n.jsx)(g.A, {
                                id: "plugins.create.oauth.noScopes",
                                defaultMessage:
                                  "The discovered OAuth config did not advertise supported scopes to choose from.",
                              }),
                            })
                          : null,
                      ],
                    })
                  : (0, n.jsxs)("label", {
                      className: "flex flex-col gap-1",
                      children: [
                        (0, n.jsx)(g.A, {
                          id: "plugins.create.scopes",
                          defaultMessage: "Scopes (optional, one per line)",
                        }),
                        (0, n.jsx)(b.TM, {
                          rows: 3,
                          placeholder: eF,
                          value: ez.scopes,
                          onChange: (e) => eL({ ...ez, scopes: e.target.value }),
                        }),
                      ],
                    }),
              ],
            })),
            (eI[93] = eT),
            (eI[94] = eF),
            (eI[95] = eL),
            (eI[96] = ez),
            (eI[97] = $))
          : ($ = eI[97]),
        eI[98] === Symbol.for("react.memo_cache_sentinel")
          ? ((X = (0, n.jsx)(g.A, { id: "plugins.create.oauth.baseScopes", defaultMessage: "Base scopes" })),
            (eI[98] = X))
          : (X = eI[98]),
        eI[99] !== eL || eI[100] !== ez
          ? ((Y = (e) => eL({ ...ez, baseScopes: e.target.value })), (eI[99] = eL), (eI[100] = ez), (eI[101] = Y))
          : (Y = eI[101]),
        eI[102] !== eF || eI[103] !== Y || eI[104] !== ez.baseScopes
          ? ((ee = (0, n.jsxs)("label", {
              className: "flex flex-col gap-1",
              children: [X, (0, n.jsx)(b.TM, { rows: 3, placeholder: eF, value: ez.baseScopes, onChange: Y })],
            })),
            (eI[102] = eF),
            (eI[103] = Y),
            (eI[104] = ez.baseScopes),
            (eI[105] = ee))
          : (ee = eI[105]),
        eI[106] === Symbol.for("react.memo_cache_sentinel")
          ? ((ei = (0, n.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, n.jsx)(g.A, {
                id: "plugins.create.oauth.baseScopesDescription",
                defaultMessage: "Scopes to request with every auth request, no matter which tools are chosen.",
              }),
            })),
            (eI[106] = ei))
          : (ei = eI[106]),
        eI[107] !== $ || eI[108] !== ee
          ? ((es = (0, n.jsx)(S.t, {
              variant: "form",
              dividers: !1,
              children: (0, n.jsxs)("div", { className: "flex flex-col gap-3 p-4", children: [q, $, ee, ei] }),
            })),
            (eI[107] = $),
            (eI[108] = ee),
            (eI[109] = es))
          : (es = eI[109]),
        eI[110] === Symbol.for("react.memo_cache_sentinel")
          ? ((el = (0, n.jsx)(g.A, {
              id: "plugins.create.oauth.oauthEndpointsTitle",
              defaultMessage: "OAuth endpoints",
            })),
            (eI[110] = el))
          : (el = eI[110]),
        eI[111] === Symbol.for("react.memo_cache_sentinel")
          ? ((er = (0, n.jsx)(w.X.Header, {
              size: "compact",
              spacing: "compact",
              title: el,
              subtitle: (0, n.jsx)(g.A, {
                id: "plugins.create.oauth.oauthEndpointsDescription",
                defaultMessage:
                  "These endpoints are discovered from the MCP server. If Registration URL is missing, Dynamic Client Registration will fail. See the <link>Apps SDK auth docs</link>.",
                values: { link: et },
              }),
            })),
            (eI[111] = er))
          : (er = eI[111]),
        eI[112] === Symbol.for("react.memo_cache_sentinel")
          ? ((eo = [
              "authorization_url",
              (0, n.jsx)(g.A, { id: "plugins.create.oauth.authorizationUrlLabel", defaultMessage: "Auth URL" }, "auth"),
            ]),
            (eI[112] = eo))
          : (eo = eI[112]),
        eI[113] === Symbol.for("react.memo_cache_sentinel")
          ? ((ec = [
              "token_url",
              (0, n.jsx)(g.A, { id: "plugins.create.oauth.tokenUrlLabel", defaultMessage: "Token URL" }, "token"),
            ]),
            (eI[113] = ec))
          : (ec = eI[113]),
        eI[114] === Symbol.for("react.memo_cache_sentinel")
          ? ((eu = [
              "registration_url",
              (0, n.jsx)(
                g.A,
                { id: "plugins.create.oauth.registrationUrl", defaultMessage: "Registration URL" },
                "registration",
              ),
            ]),
            (eI[114] = eu))
          : (eu = eI[114]),
        eI[115] === Symbol.for("react.memo_cache_sentinel")
          ? ((ed = [
              "authorization_server_base",
              (0, n.jsx)(
                g.A,
                { id: "plugins.create.oauth.issuer", defaultMessage: "Authorization server base" },
                "issuer",
              ),
            ]),
            (eI[115] = ed))
          : (ed = eI[115]),
        eI[116] === Symbol.for("react.memo_cache_sentinel")
          ? ((ep = [
              eo,
              ec,
              eu,
              ed,
              [
                "resource",
                (0, n.jsx)(g.A, { id: "plugins.create.oauth.resource", defaultMessage: "Resource" }, "resource"),
              ],
            ]),
            (eI[116] = ep))
          : (ep = eI[116]),
        eI[117] !== eq || eI[118] !== eL || eI[119] !== eG || eI[120] !== ez
          ? ((eg = (0, n.jsx)(S.t, {
              variant: "form",
              dividers: !1,
              children: (0, n.jsxs)("div", {
                className: "flex flex-col gap-3 p-4",
                children: [
                  er,
                  ep.map((e) => {
                    let [t, a] = e
                    return (0, n.jsxs)(
                      "label",
                      {
                        className: "flex flex-col gap-1",
                        children: [
                          a,
                          (0, n.jsx)(b.pd, {
                            placeholder:
                              "resource" === t
                                ? eq.formatMessage({
                                    id: "plugins.create.oauth.resourcePlaceholder",
                                    defaultMessage: "urn:example:resource",
                                  })
                                : eG,
                            type: "resource" === t ? "text" : "url",
                            required: "authorization_url" === t || "token_url" === t,
                            value: ez.config[t] ?? "",
                            onChange: (e) => eL({ ...ez, config: { ...ez.config, [t]: e.target.value } }),
                          }),
                        ],
                      },
                      t,
                    )
                  }),
                ],
              }),
            })),
            (eI[117] = eq),
            (eI[118] = eL),
            (eI[119] = eG),
            (eI[120] = ez),
            (eI[121] = eg))
          : (eg = eI[121]),
        eI[122] !== eq || eI[123] !== eL || eI[124] !== ez
          ? ((eh = ez.config.pkce_methods?.length
              ? null
              : (0, n.jsx)(S.t, {
                  variant: "form",
                  dividers: !1,
                  children: (0, n.jsxs)("div", {
                    className: "flex flex-col gap-3 p-4",
                    children: [
                      (0, n.jsx)(w.X.Header, {
                        size: "compact",
                        spacing: "compact",
                        title: (0, n.jsx)(g.A, { id: "plugins.create.oauth.pkceTitle", defaultMessage: "PKCE" }),
                      }),
                      (0, n.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, n.jsxs)("label", {
                            className: "relative flex items-center gap-2 select-none",
                            children: [
                              (0, n.jsx)(H.S, {
                                checked: ez.supportsPkceS256,
                                onCheckedChange: (e) => eL({ ...ez, supportsPkceS256: !0 === e }),
                              }),
                              (0, n.jsx)(g.A, {
                                id: "plugins.create.oauth.pkceSupport.label",
                                defaultMessage: "Server supports PKCE (S256)",
                              }),
                            ],
                          }),
                          (0, n.jsxs)(V.AM, {
                            children: [
                              (0, n.jsx)(V.Wv, {
                                asChild: !0,
                                children: (0, n.jsx)(_.$, {
                                  type: "button",
                                  "aria-label": eq.formatMessage({
                                    id: "plugins.create.oauth.pkceSupport.infoLabel",
                                    defaultMessage: "About PKCE support",
                                  }),
                                  color: "ghostTertiary",
                                  size: "inline",
                                  children: (0, n.jsx)(y.ehD, {}),
                                }),
                              }),
                              (0, n.jsx)(V.hl, {
                                children: (0, n.jsx)(g.A, {
                                  id: "plugins.create.oauth.pkceSupport.description",
                                  defaultMessage:
                                    "MCP requires the authorization server to support PKCE with S256. Select this only if your server supports it. This setting cannot add server support; OAuth sign-in may fail if it\u2019s unsupported.",
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                })),
            (eI[122] = eq),
            (eI[123] = eL),
            (eI[124] = ez),
            (eI[125] = eh))
          : (eh = eI[125]),
        eI[126] === Symbol.for("react.memo_cache_sentinel")
          ? ((em = (0, n.jsx)(w.X.Header, {
              size: "compact",
              spacing: "compact",
              title: (0, n.jsx)(g.A, { id: "plugins.create.oauth.oidcTitle", defaultMessage: "OpenID support" }),
              subtitle: (0, n.jsx)(g.A, {
                id: "plugins.create.oauth.oidcSectionDescription",
                defaultMessage:
                  "OpenID Connect (OIDC) lets ChatGPT fetch the authenticated user's email for authorization domain claiming.",
              }),
            })),
            (eI[126] = em))
          : (em = eI[126]),
        eI[127] !== eT || eI[128] !== ez.config.oidc_configuration_url
          ? ((ef = eT || !ez.config.oidc_configuration_url?.trim()),
            (eI[127] = eT),
            (eI[128] = ez.config.oidc_configuration_url),
            (eI[129] = ef))
          : (ef = eI[129]),
        eI[130] !== ez.config.oidc_configuration_url || eI[131] !== ez.oidcEnabled
          ? ((ex = !!ez.config.oidc_configuration_url?.trim() && ez.oidcEnabled),
            (eI[130] = ez.config.oidc_configuration_url),
            (eI[131] = ez.oidcEnabled),
            (eI[132] = ex))
          : (ex = eI[132]),
        eI[133] !== eL || eI[134] !== ez
          ? ((e_ = (e) => eL({ ...ez, oidcEnabled: e })), (eI[133] = eL), (eI[134] = ez), (eI[135] = e_))
          : (e_ = eI[135]),
        eI[136] !== ef || eI[137] !== ex || eI[138] !== e_
          ? ((ev = (0, n.jsx)(H.S, { disabled: ef, checked: ex, onCheckedChange: e_ })),
            (eI[136] = ef),
            (eI[137] = ex),
            (eI[138] = e_),
            (eI[139] = ev))
          : (ev = eI[139]),
        eI[140] === Symbol.for("react.memo_cache_sentinel")
          ? ((ej = (0, n.jsx)(g.A, { id: "plugins.create.oauth.oidcEnabled", defaultMessage: "OIDC enabled" })),
            (eI[140] = ej))
          : (ej = eI[140]),
        eI[141] !== ev
          ? ((ey = (0, n.jsxs)("label", { className: "relative flex items-center gap-2", children: [ev, ej] })),
            (eI[141] = ev),
            (eI[142] = ey))
          : (ey = eI[142]),
        eI[143] !== ez.config.oidc_configuration_url
          ? ((eb = ez.config.oidc_configuration_url?.trim()
              ? (0, n.jsx)("p", {
                  className: "text-xs text-secondary",
                  children: (0, n.jsx)(g.A, {
                    id: "plugins.create.oauth.oidcEnabledDescription",
                    defaultMessage: "If enabled, ChatGPT will try to request the OpenID scopes listed below.",
                  }),
                })
              : null),
            (eI[143] = ez.config.oidc_configuration_url),
            (eI[144] = eb))
          : (eb = eI[144]),
        eI[145] !== ez.config.oidc_configuration_url || eI[146] !== ez.discovered
          ? ((eM =
              !ez.config.oidc_configuration_url?.trim() && ez.discovered
                ? (0, n.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, n.jsx)(g.A, {
                      id: "plugins.create.oauth.oidcUnavailableDescription",
                      defaultMessage:
                        "This server did not advertise an OIDC configuration URL, so OpenID support is unavailable.",
                    }),
                  })
                : null),
            (eI[145] = ez.config.oidc_configuration_url),
            (eI[146] = ez.discovered),
            (eI[147] = eM))
          : (eM = eI[147]),
        eI[148] === Symbol.for("react.memo_cache_sentinel")
          ? ((eC = [
              "oidc_configuration_url",
              (0, n.jsx)(
                g.A,
                { id: "plugins.create.oauth.oidcConfig", defaultMessage: "OIDC configuration URL" },
                "config",
              ),
            ]),
            (eI[148] = eC))
          : (eC = eI[148]),
        eI[149] === Symbol.for("react.memo_cache_sentinel")
          ? ((eA = [
              eC,
              [
                "oidc_userinfo_endpoint",
                (0, n.jsx)(
                  g.A,
                  { id: "plugins.create.oauth.oidcUserinfo", defaultMessage: "OIDC userinfo endpoint" },
                  "userinfo",
                ),
              ],
            ]),
            (eI[149] = eA))
          : (eA = eI[149]),
        eI[150] !== eL || eI[151] !== eG || eI[152] !== ez
          ? ((ek = eA.map((e) => {
              let [t, a] = e
              return (0, n.jsxs)(
                "label",
                {
                  className: "flex flex-col gap-1",
                  children: [
                    a,
                    (0, n.jsx)(b.pd, {
                      placeholder: eG,
                      type: "url",
                      value: ez.config[t] ?? "",
                      onChange: (e) => eL({ ...ez, config: { ...ez.config, [t]: e.target.value } }),
                    }),
                  ],
                },
                t,
              )
            })),
            (eI[150] = eL),
            (eI[151] = eG),
            (eI[152] = ez),
            (eI[153] = ek))
          : (ek = eI[153]),
        eI[154] === Symbol.for("react.memo_cache_sentinel")
          ? ((ew = (0, n.jsx)(g.A, { id: "plugins.create.oauth.oidcScopes", defaultMessage: "OIDC scopes supported" })),
            (eI[154] = ew))
          : (ew = eI[154]),
        eI[155] !== eL || eI[156] !== ez
          ? ((eS = (e) => eL({ ...ez, oidcScopes: e.target.value })), (eI[155] = eL), (eI[156] = ez), (eI[157] = eS))
          : (eS = eI[157]),
        eI[158] !== eF || eI[159] !== eS || eI[160] !== ez.oidcScopes
          ? ((eD = (0, n.jsxs)("label", {
              className: "flex flex-col gap-1",
              children: [ew, (0, n.jsx)(b.TM, { rows: 3, placeholder: eF, value: ez.oidcScopes, onChange: eS })],
            })),
            (eI[158] = eF),
            (eI[159] = eS),
            (eI[160] = ez.oidcScopes),
            (eI[161] = eD))
          : (eD = eI[161]),
        eI[162] !== ey || eI[163] !== eb || eI[164] !== eM || eI[165] !== ek || eI[166] !== eD
          ? ((eN = (0, n.jsx)(S.t, {
              variant: "form",
              dividers: !1,
              children: (0, n.jsxs)("div", {
                className: "flex flex-col gap-3 p-4",
                children: [em, ey, eb, eM, ek, eD],
              }),
            })),
            (eI[162] = ey),
            (eI[163] = eb),
            (eI[164] = eM),
            (eI[165] = ek),
            (eI[166] = eD),
            (eI[167] = eN))
          : (eN = eI[167]),
        eI[168] !== eT || eI[169] !== T || eI[170] !== es || eI[171] !== eg || eI[172] !== eh || eI[173] !== eN
          ? ((eE = (0, n.jsxs)("fieldset", {
              disabled: eT,
              className: "flex min-w-0 flex-col gap-4 text-sm",
              children: [T, es, eg, eh, eN],
            })),
            (eI[168] = eT),
            (eI[169] = T),
            (eI[170] = es),
            (eI[171] = eg),
            (eI[172] = eh),
            (eI[173] = eN),
            (eI[174] = eE))
          : (eE = eI[174]),
        eE
      )
    }
    function et(e) {
      return (0, n.jsx)(B.G, {
        href: "https://developers.openai.com/apps-sdk/build/auth/",
        openTarget: "external-browser",
        initiator: "open_in_browser_bridge",
        children: e,
      })
    }
    function ea(e) {
      return (0, n.jsx)(B.G, {
        href: "https://developers.openai.com/apps-sdk/reference/#tool-descriptor-parameters",
        openTarget: "external-browser",
        initiator: "open_in_browser_bridge",
        children: e,
      })
    }
    function en(e) {
      return (0, n.jsx)(B.G, {
        href: "https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#client-registration-approaches",
        openTarget: "external-browser",
        initiator: "open_in_browser_bridge",
        children: e,
      })
    }
    let ei = {
      archive: { size: "large", position: "centered", body: "viewport", spacing: "large", submit: "dialogAction" },
      mcp: { size: "wide", position: "top", body: "topPositioned", spacing: "default", submit: void 0 },
    }
    function es(e) {
      let t,
        a,
        U,
        P,
        O,
        q,
        G,
        H,
        B,
        Y,
        J,
        Z,
        V,
        W,
        Q,
        et,
        ea,
        en,
        es,
        el,
        er,
        eo,
        ec,
        eu,
        ed,
        ep,
        eg,
        eh,
        em,
        ef,
        ex,
        e_,
        ev,
        ej,
        ey,
        eb,
        eM,
        eC,
        eA = (0, i.c)(168),
        {
          accountId: ek,
          initialMode: ew,
          canUploadArchive: eS,
          canCreateMcpApp: eD,
          onClose: eN,
          onArchiveCreated: eE,
          onAppCreated: eI,
          onAppConnected: eR,
        } = e,
        eU = (0, p.A)(),
        eP = (0, D.Fj)("73506792"),
        eO = T.H.parse(eP.value.max_archive_admission_bytes),
        ez = (0, D.Zj)("3463396747"),
        eT = (0, D.Zj)("2496729599"),
        eL = c.iwv,
        eK = (0, o.Ul)(f.tT),
        [eq, eF] = (0, u.useState)(ew),
        [eG, eH] = (0, u.useState)(null),
        [eB, e$] = (0, u.useState)(!1),
        [eX, eY] = (0, u.useState)(""),
        [eJ, eZ] = (0, u.useState)(""),
        [eV, eW] = (0, u.useState)("url"),
        [eQ, e1] = (0, u.useState)(""),
        [e0, e4] = (0, u.useState)(""),
        [e2, e3] = (0, u.useState)("OAUTH")
      ez || "API_KEY" !== e2 || e3("OAUTH")
      let [e5, e6] = (0, u.useState)("BEARER"),
        [e9, e7] = (0, u.useState)(""),
        [e8, te] = (0, u.useState)(!1),
        [tt, ta] = (0, u.useState)(null),
        tn = (0, u.useId)(),
        [ti, ts] = (0, u.useState)(null),
        [tl, tr] = (0, u.useState)(null),
        [to, tc] = (0, u.useState)(!1),
        [tu, td] = (0, u.useState)(null)
      eA[0] !== ek || eA[1] !== eV || eA[2] !== e0 || eA[3] !== eQ
        ? ((t = JSON.stringify([ek, eV, "url" === eV ? eQ.trim() : e0.trim()])),
          (eA[0] = ek),
          (eA[1] = eV),
          (eA[2] = e0),
          (eA[3] = eQ),
          (eA[4] = t))
        : (t = eA[4])
      let tp = t,
        tg = (0, K.cz)(eV, eQ, e0)
      eA[5] !== e2 ? ((a = (0, E.E)(e2, "OAUTH", "MIXED")), (eA[5] = e2), (eA[6] = a)) : (a = eA[6])
      let th = a,
        tm = null != tg,
        tf = "mcp" === eq && th,
        tx = tf && e8 && tm,
        {
          data: t_,
          isFetching: tv,
          isError: tj,
          refetch: ty,
        } = (0, s.I)({
          queryKey: ["plugins", "mcp-oauth-config", ek, tg],
          enabled: tx,
          queryFn: (e) => {
            let { signal: t } = e
            if (null == tg) throw new K.rw("invalid-target")
            return (0, K.BG)(ek, tg, t)
          },
          staleTime: I.D.FIVE_MINUTES,
          retry: !1,
          refetchOnWindowFocus: !1,
        }),
        tb = ti?.key === tp
      eA[7] !== t_ || eA[8] !== tb || eA[9] !== ti
        ? ((U = tb ? ti.value : (0, K.rX)(t_ ?? null)), (eA[7] = t_), (eA[8] = tb), (eA[9] = ti), (eA[10] = U))
        : (U = eA[10])
      let tM = U,
        tC = tt === tp && (void 0 !== t_ || tj || tb),
        tA = null != tg && "mcp_url" in tg ? new URL(tg.mcp_url).origin : null
      eA[11] !== ek || eA[12] !== tA
        ? ((P = ["plugins", "mcp-oauth-client", ek, tA]), (eA[11] = ek), (eA[12] = tA), (eA[13] = P))
        : (P = eA[13])
      let tk = tf && null != tA
      ;(eA[14] !== ek || eA[15] !== tA
        ? ((O = (e) => {
            let { signal: t } = e
            return null != tA && (0, K.$K)(ek, tA, t)
          }),
          (eA[14] = ek),
          (eA[15] = tA),
          (eA[16] = O))
        : (O = eA[16]),
        eA[17] !== P || eA[18] !== tk || eA[19] !== O
          ? ((q = {
              queryKey: P,
              enabled: tk,
              queryFn: O,
              staleTime: I.D.FIVE_MINUTES,
              retry: !1,
              refetchOnWindowFocus: !1,
            }),
            (eA[17] = P),
            (eA[18] = tk),
            (eA[19] = O),
            (eA[20] = q))
          : (q = eA[20]))
      let { data: tw, isFetching: tS } = (0, s.I)(q),
        tD = th && tC
      eA[21] !== tD || eA[22] !== tS || eA[23] !== eV || eA[24] !== tw || eA[25] !== eT || eA[26] !== tM
        ? ((G =
            tD &&
            "USER_DEFINED" === (0, K.u_)(tM.config, tM.clientMode) &&
            !tM.clientId.trim() &&
            (!!tM.clientSecret.trim() ||
              (eT && "private_key_jwt" === tM.tokenAuthMethod) ||
              tS ||
              !1 === tw ||
              "tunnel" === eV)),
          (eA[21] = tD),
          (eA[22] = tS),
          (eA[23] = eV),
          (eA[24] = tw),
          (eA[25] = eT),
          (eA[26] = tM),
          (eA[27] = G))
        : (G = eA[27])
      let tN = G,
        tE = tu === tp,
        [tI, tR] = (0, u.useState)(null)
      eA[28] === Symbol.for("react.memo_cache_sentinel") ? ((H = { hostId: eL }), (eA[28] = H)) : (H = eA[28])
      let { handleAppConnectOAuthStarted: tU, handleAppConnected: tP } = (0, m.t)(H),
        tO = (0, l.n)({
          mutationFn: () => {
            if (null == eG) throw Error("Choose a plugin archive")
            return (0, R.v1)(ek, eG, eO)
          },
          onSuccess: eE,
        })
      ;(eA[29] !== ek ||
      eA[30] !== e5 ||
      eA[31] !== e2 ||
      eA[32] !== eV ||
      eA[33] !== eJ ||
      eA[34] !== tC ||
      eA[35] !== tw ||
      eA[36] !== e9 ||
      eA[37] !== tl ||
      eA[38] !== eT ||
      eA[39] !== eX ||
      eA[40] !== tM ||
      eA[41] !== e0 ||
      eA[42] !== eQ
        ? ((B = async () => {
            let e = (0, K.cz)(eV, eQ, e0)
            if (null == e) throw new K.rw("invalid-target")
            let { connector: t, uploadedLogo: a } = await (0, K.Qq)({
              allowPrivateKeyJwt: eT,
              accountId: ek,
              target: e,
              name: eX,
              description: eJ,
              icon: tl,
              authentication: e2,
              apiKeyHeader: e5,
              customHeaderName: e9,
              oauthSettings: tC ? tM : void 0,
              hasPreconfiguredOAuthClient: tw,
            })
            return (tR(null == a ? t : { ...t, logo_url: a, logo_url_dark: a }), t)
          }),
          (eA[29] = ek),
          (eA[30] = e5),
          (eA[31] = e2),
          (eA[32] = eV),
          (eA[33] = eJ),
          (eA[34] = tC),
          (eA[35] = tw),
          (eA[36] = e9),
          (eA[37] = tl),
          (eA[38] = eT),
          (eA[39] = eX),
          (eA[40] = tM),
          (eA[41] = e0),
          (eA[42] = eQ),
          (eA[43] = B))
        : (B = eA[43]),
        eA[44] !== eI ? ((Y = (e) => eI(e)), (eA[44] = eI), (eA[45] = Y)) : (Y = eA[45]),
        eA[46] !== B || eA[47] !== Y
          ? ((J = { mutationFn: B, onSuccess: Y }), (eA[46] = B), (eA[47] = Y), (eA[48] = J))
          : (J = eA[48]))
      let tz = (0, l.n)(J),
        tT = tO.isPending || tz.isPending,
        tL = tT || !eS,
        tK = null == eG ? y._Ui : y.o_G
      eA[49] === Symbol.for("react.memo_cache_sentinel") ? ((Z = () => e$(!0)), (eA[49] = Z)) : (Z = eA[49])
      let {
          getRootProps: tq,
          getInputProps: tF,
          inputRef: tG,
          isDragActive: tH,
          open: tB,
        } = (0, d.V)({
          multiple: !1,
          noClick: !0,
          noKeyboard: !0,
          disabled: tL,
          accept: { "application/zip": [".zip"], "application/gzip": [".tar.gz", ".tgz"] },
          onDrop: (e, t) => {
            if (!t$.current?.isConnected || t$.current.disabled) return
            let a = e[0],
              n = t.length > 0 || null == a || null != (0, R.QZ)(a, eO)
            ;(e$(n), eH(n ? null : a), tO.reset())
          },
          onError: Z,
        }),
        t$ = tG
      eA[50] !== ek ? ((V = ["plugins", "mcp-tunnels", ek]), (eA[50] = ek), (eA[51] = V)) : (V = eA[51])
      let tX = "mcp" === eq && "tunnel" === eV
      ;(eA[52] !== ek ? ((W = () => (0, K.ev)(ek)), (eA[52] = ek), (eA[53] = W)) : (W = eA[53]),
        eA[54] !== V || eA[55] !== tX || eA[56] !== W
          ? ((Q = { queryKey: V, enabled: tX, queryFn: W, staleTime: I.D.ONE_MINUTE }),
            (eA[54] = V),
            (eA[55] = tX),
            (eA[56] = W),
            (eA[57] = Q))
          : (Q = eA[57]))
      let { data: tY, isError: tJ, refetch: tZ } = (0, s.I)(Q)
      eA[58] === Symbol.for("react.memo_cache_sentinel")
        ? ((et = (e, t) => {
            let a = e[0],
              n = t.length > 0 || null == a || !(0, K.DS)(a)
            ;(tc(n), tr(n ? null : a))
          }),
          (eA[58] = et))
        : (et = eA[58])
      let tV = et
      ;(eA[59] === Symbol.for("react.memo_cache_sentinel")
        ? ((ea = { "image/png": [".png"] }), (eA[59] = ea))
        : (ea = eA[59]),
        eA[60] === Symbol.for("react.memo_cache_sentinel") ? ((en = () => tc(!0)), (eA[60] = en)) : (en = eA[60]))
      let {
          getRootProps: tW,
          getInputProps: tQ,
          inputRef: t1,
          open: t0,
        } = (0, d.V)({
          multiple: !1,
          noClick: !0,
          noKeyboard: !0,
          disabled: tT,
          accept: ea,
          onDrop: (e, t) => {
            t4.current?.isConnected && !t4.current?.disabled && tV(e, t)
          },
          onError: en,
        }),
        t4 = t1,
        t2 = (0, h.ad)(tI),
        t3 = (function (e, t, a, { logoPath: n, logoDarkPath: i }) {
          return { ...(0, M.cO)(e?.id ?? "", t), enabled: null != e && a === t && null == n && null == i }
        })(tI, ek, eK, t2),
        { data: t5 } = (0, s.I)(t3),
        t6 = t3.enabled && t5?.plugin != null ? (0, A.zY)((0, C.YU)(t5.plugin).plugin) : t2
      if (eK !== ek) return null
      if (null != tI) {
        let e, t, a
        return (
          eA[61] !== ek || eA[62] !== eK
            ? ((e = async () => eK === ek), (eA[61] = ek), (eA[62] = eK), (eA[63] = e))
            : (e = eA[63]),
          eA[64] !== tI.id || eA[65] !== tP || eA[66] !== eR
            ? ((t = async () => {
                ;(tP(tI.id), await eR())
              }),
              (eA[64] = tI.id),
              (eA[65] = tP),
              (eA[66] = eR),
              (eA[67] = t))
            : (t = eA[67]),
          eA[68] !== eN
            ? ((a = (e) => {
                e || eN()
              }),
              (eA[68] = eN),
              (eA[69] = a))
            : (a = eA[69]),
          (0, n.jsx)(k.Z, {
            oauthReferrer: "plugin_create",
            app: (0, x.w)({
              id: tI.id,
              name: tI.name,
              description: tI.description,
              iconUrl: t6.logoPath,
              iconUrlDark: t6.logoDarkPath,
              distributionChannel: null,
              installUrl: null,
              pluginDisplayNames: [],
              toolSummaries: null,
            }),
            hostId: eL,
            allowBrowserFallback: !0,
            beforeConnect: e,
            onOAuthStarted: tU,
            onConnected: t,
            onOpenChange: a,
          })
        )
      }
      eA[70] !== tD || eA[71] !== tM
        ? ((es =
            tD &&
            (!tM.config.authorization_url.trim() ||
              !tM.config.token_url.trim() ||
              null == (0, K.cz)("url", tM.config.authorization_url, "") ||
              null == (0, K.cz)("url", tM.config.token_url, ""))),
          (eA[70] = tD),
          (eA[71] = tM),
          (eA[72] = es))
        : (es = eA[72])
      let t9 = es
      eA[73] !== e5 ||
      eA[74] !== eG ||
      eA[75] !== e2 ||
      eA[76] !== eD ||
      eA[77] !== eS ||
      eA[78] !== tv ||
      eA[79] !== e9 ||
      eA[80] !== tN ||
      eA[81] !== t9 ||
      eA[82] !== tT ||
      eA[83] !== eq ||
      eA[84] !== eX ||
      eA[85] !== tE ||
      eA[86] !== tm
        ? ((el =
            !tT &&
            ("archive" === eq
              ? null != eG && eS
              : eD &&
                tE &&
                tm &&
                !!eX.trim() &&
                !t9 &&
                !tN &&
                !tv &&
                ("API_KEY" !== e2 || "CUSTOM_HEADER" !== e5 || !!e9.trim()))),
          (eA[73] = e5),
          (eA[74] = eG),
          (eA[75] = e2),
          (eA[76] = eD),
          (eA[77] = eS),
          (eA[78] = tv),
          (eA[79] = e9),
          (eA[80] = tN),
          (eA[81] = t9),
          (eA[82] = tT),
          (eA[83] = eq),
          (eA[84] = eX),
          (eA[85] = tE),
          (eA[86] = tm),
          (eA[87] = el))
        : (el = eA[87])
      let t7 = el,
        t8 = ei[eq],
        ae = "archive" === eq ? tO.error : tz.error,
        at = v.lG,
        aa = tx ? "xxxwideTall" : t8.size
      eA[88] !== tT || eA[89] !== eN
        ? ((er = (e) => {
            e || tT || eN()
          }),
          (eA[88] = tT),
          (eA[89] = eN),
          (eA[90] = er))
        : (er = eA[90])
      let an = t8.position,
        ai = !tT
      eA[91] === Symbol.for("react.memo_cache_sentinel")
        ? ((eo = { "aria-describedby": void 0 }), (eA[91] = eo))
        : (eo = eA[91])
      let as = j.R4,
        al = tx ? "full" : t8.body
      ;(eA[92] !== tz || eA[93] !== tO || eA[94] !== t7 || eA[95] !== eq
        ? ((ec = (e) => {
            ;(e.preventDefault(), t7 && ("archive" === eq ? tO.mutate() : tz.mutate()))
          }),
          (eA[92] = tz),
          (eA[93] = tO),
          (eA[94] = t7),
          (eA[95] = eq),
          (eA[96] = ec))
        : (ec = eA[96]),
        eA[97] !== eq
          ? ((eu = (0, n.jsx)(j.OO, {
              children: (0, n.jsx)(v.L3, {
                className: "heading-dialog font-semibold select-none",
                children:
                  "mcp" === eq
                    ? (0, n.jsx)(g.A, { id: "plugins.create.mcpTitle", defaultMessage: "Add custom MCP server" })
                    : (0, n.jsx)(g.A, { id: "plugins.create.title", defaultMessage: "New Plugin" }),
              }),
            })),
            (eA[97] = eq),
            (eA[98] = eu))
          : (eu = eA[98]))
      let ar = tx && "min-h-0 flex-1 overflow-y-auto md:flex md:gap-6 md:overflow-hidden"
      eA[99] !== ar ? ((ed = (0, r.A)("pt-3", ar)), (eA[99] = ar), (eA[100] = ed)) : (ed = eA[100])
      let ao = tx && "md:flex md:min-h-0 md:flex-1 md:flex-col"
      eA[101] !== ao ? ((ep = (0, r.A)("min-w-0", ao)), (eA[101] = ao), (eA[102] = ep)) : (ep = eA[102])
      let ac = tx && "md:flex-1 md:overflow-y-auto"
      eA[103] !== ac ? ((eg = (0, r.A)("min-h-0", ac)), (eA[103] = ac), (eA[104] = eg)) : (eg = eA[104])
      let au =
        "archive" === eq
          ? (0, n.jsxs)(j.OO, {
              className: "gap-4",
              spacing: "large",
              children: [
                (0, n.jsxs)("div", {
                  ...tq({
                    className: (0, r.A)(
                      "flex min-h-48 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-primary-outline px-4 py-8 text-center text-sm select-none",
                      tH ? "bg-codex-drop-overlay/80" : "bg-surface",
                    ),
                  }),
                  children: [
                    (0, n.jsx)("input", { ...tF({ hidden: !0, name: "plugin-archive" }) }),
                    (0, n.jsx)(tK, { className: "text-secondary" }),
                    (0, n.jsxs)("div", {
                      className: "flex w-full min-w-0 flex-col gap-1",
                      children: [
                        null != eG
                          ? (0, n.jsx)("span", {
                              className: "w-full truncate font-semibold select-text",
                              children: eG.name,
                            })
                          : null,
                        null == eG && tH
                          ? (0, n.jsx)(g.A, {
                              id: "plugins.create.dropArchive",
                              defaultMessage: "Drop the plugin here\u2026",
                            })
                          : null,
                        null != eG || tH
                          ? null
                          : (0, n.jsx)("span", {
                              className: "font-medium",
                              children: (0, n.jsx)(g.A, {
                                id: "plugins.create.archiveUploadPrompt",
                                defaultMessage: "Drag and drop your plugin here, or <upload>click to upload</upload>",
                                values: {
                                  upload: (e) =>
                                    (0, n.jsx)("button", {
                                      className:
                                        "cursor-interaction border-0 bg-transparent p-0 align-baseline text-link-primary hover:underline disabled:cursor-default disabled:text-secondary disabled:no-underline",
                                      type: "button",
                                      disabled: tL,
                                      onClick: tB,
                                      children: e,
                                    }),
                                },
                              }),
                            }),
                        (0, n.jsx)("span", {
                          className: "text-secondary",
                          children: (0, n.jsx)(g.A, {
                            id: "plugins.create.archiveFormats",
                            defaultMessage: "Only .tar.gz, .tgz, and .zip archives are supported",
                          }),
                        }),
                        (0, n.jsx)("span", {
                          className: "text-secondary",
                          children: (0, n.jsx)(g.A, {
                            id: "plugins.create.archiveLimitConfigured",
                            defaultMessage: "Maximum size: {sizeLimit}",
                            values: { sizeLimit: (0, N.z)(eO, eU) },
                          }),
                        }),
                      ],
                    }),
                    null != eG
                      ? (0, n.jsx)(_.$, {
                          type: "button",
                          color: "outlineGhost",
                          size: "dialogAction",
                          disabled: tL,
                          onClick: tB,
                          children: (0, n.jsx)(g.A, {
                            id: "plugins.create.chooseArchive",
                            defaultMessage: "Choose file",
                          }),
                        })
                      : null,
                  ],
                }),
                eB
                  ? (0, n.jsx)("span", {
                      role: "alert",
                      className: "text-sm text-danger",
                      children: (0, n.jsx)(g.A, {
                        id: "plugins.create.invalidArchiveWithLimit",
                        defaultMessage: "Choose a .zip, .tar.gz, or .tgz file no larger than {sizeLimit}",
                        values: { sizeLimit: (0, N.z)(eO, eU) },
                      }),
                    })
                  : null,
              ],
            })
          : (0, n.jsxs)(j.OO, {
              className: "gap-4 text-sm",
              children: [
                (0, n.jsxs)("div", {
                  ...tW({ className: "flex items-center gap-3" }),
                  children: [
                    (0, n.jsx)("input", { ...tQ({ hidden: !0, name: "app-icon" }) }),
                    null,
                    (0, n.jsxs)(n.Fragment, {
                      children: [
                        (0, n.jsx)(_.$, {
                          color: "secondary",
                          onClick: t0,
                          disabled: tT,
                          children: (0, n.jsx)(g.A, { id: "plugins.create.icon", defaultMessage: "Choose icon" }),
                        }),
                        (0, n.jsx)("span", {
                          className: "text-secondary",
                          children:
                            tl?.name ??
                            (0, n.jsx)(g.A, {
                              id: "plugins.create.iconHelp",
                              defaultMessage: "Optional PNG, up to 10 KB",
                            }),
                        }),
                      ],
                    }),
                  ],
                }),
                to
                  ? (0, n.jsx)("span", {
                      role: "alert",
                      className: "text-danger",
                      children: (0, n.jsx)(g.A, {
                        id: "plugins.create.iconError",
                        defaultMessage: "Choose a PNG file no larger than 10 KB",
                      }),
                    })
                  : null,
                (0, n.jsxs)("label", {
                  className: "flex flex-col gap-1",
                  children: [
                    (0, n.jsx)(g.A, { id: "plugins.create.name", defaultMessage: "Name" }),
                    (0, n.jsx)(b.pd, {
                      required: !0,
                      disabled: tT,
                      placeholder: eU.formatMessage({
                        id: "plugins.create.namePlaceholder",
                        defaultMessage: "Custom Tool",
                      }),
                      value: eX,
                      onChange: (e) => eY(e.target.value),
                    }),
                  ],
                }),
                (0, n.jsxs)("label", {
                  className: "flex flex-col gap-1",
                  children: [
                    (0, n.jsx)(g.A, { id: "plugins.create.description", defaultMessage: "Description (optional)" }),
                    (0, n.jsx)(b.TM, {
                      disabled: tT,
                      variant: "compact",
                      autoResize: !0,
                      rows: 1,
                      placeholder: eU.formatMessage({
                        id: "plugins.create.descriptionPlaceholder",
                        defaultMessage: "Explain what it does in a few words",
                      }),
                      value: eJ,
                      onChange: (e) => eZ(e.target.value),
                    }),
                  ],
                }),
                (0, n.jsx)($, {
                  connection: eV,
                  isPending: tT,
                  onChange: (e) => {
                    ;(eW(e), te(!1), ts(null), ta(null), td(null))
                  },
                  children:
                    "url" === eV
                      ? (0, n.jsx)(b.pd, {
                          type: "url",
                          required: !0,
                          "aria-label": eU.formatMessage({
                            id: "plugins.create.serverUrl",
                            defaultMessage: "Server URL",
                          }),
                          value: eQ,
                          disabled: tT,
                          placeholder: "https://example.com/mcp",
                          "aria-invalid": eQ.length > 0 && !tm,
                          onChange: (e) => {
                            ;(e1(e.target.value), te(!1), ts(null), ta(null), td(null))
                          },
                        })
                      : (0, n.jsxs)(n.Fragment, {
                          children: [
                            (0, n.jsx)(b.pd, {
                              required: !0,
                              "aria-label": eU.formatMessage({
                                id: "plugins.create.tunnelId",
                                defaultMessage: "Tunnel ID",
                              }),
                              value: e0,
                              disabled: tT,
                              placeholder: "tunnel_...",
                              "aria-invalid": e0.length > 0 && !tm,
                              onChange: (e) => {
                                ;(e4(e.target.value), te(!1), ts(null), ta(null), td(null))
                              },
                            }),
                            tY?.length
                              ? (0, n.jsx)("div", {
                                  className: "flex flex-wrap gap-2",
                                  children: tY.map((e) =>
                                    (0, n.jsx)(
                                      _.$,
                                      {
                                        color: "secondary",
                                        onClick: () => {
                                          ;(e4(e.id), te(!1), ts(null), ta(null), td(null))
                                        },
                                        children: e.name || e.id,
                                      },
                                      e.id,
                                    ),
                                  ),
                                })
                              : null,
                            tJ
                              ? (0, n.jsx)(_.$, {
                                  color: "secondary",
                                  onClick: () => void tZ(),
                                  children: (0, n.jsx)(g.A, {
                                    id: "plugins.create.retryTunnels",
                                    defaultMessage: "Retry loading tunnels",
                                  }),
                                })
                              : null,
                          ],
                        }),
                }),
                (0, n.jsxs)("label", {
                  className: "flex flex-col gap-1",
                  children: [
                    (0, n.jsx)(g.A, { id: "plugins.create.authentication", defaultMessage: "Authentication" }),
                    (0, n.jsxs)("select", {
                      className:
                        "h-9 rounded-md border border-primary-outline bg-primary-soft px-2.5 text-sm text-default",
                      value: e2,
                      disabled: tT,
                      onChange: (e) => {
                        let t = e.target.value
                        ;(0, E.E)(t, "OAUTH", "API_KEY", "NONE", "MIXED") && e3(t)
                      },
                      children: [
                        (0, n.jsx)("option", {
                          value: "OAUTH",
                          children: eU.formatMessage({ id: "plugins.create.authOauth", defaultMessage: "OAuth" }),
                        }),
                        ez
                          ? (0, n.jsx)("option", {
                              value: "API_KEY",
                              children: eU.formatMessage({
                                id: "plugins.create.authApiKey",
                                defaultMessage: "API key",
                              }),
                            })
                          : null,
                        (0, n.jsx)("option", {
                          value: "NONE",
                          children: eU.formatMessage({
                            id: "plugins.create.authNone",
                            defaultMessage: "No authentication",
                          }),
                        }),
                        (0, n.jsx)("option", {
                          value: "MIXED",
                          children: eU.formatMessage({
                            id: "plugins.create.authMixed",
                            defaultMessage: "OAuth or no authentication",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                "API_KEY" === e2
                  ? (0, n.jsxs)("label", {
                      className: "flex flex-col gap-1",
                      children: [
                        (0, n.jsx)(g.A, { id: "plugins.create.apiKeyHeader", defaultMessage: "API key header" }),
                        (0, n.jsxs)("select", {
                          className:
                            "h-9 rounded-md border border-primary-outline bg-primary-soft px-2.5 text-sm text-default",
                          value: e5,
                          disabled: tT,
                          onChange: (e) => {
                            let t = e.target.value
                            ;(0, E.E)(t, "BEARER", "BASIC", "CUSTOM_HEADER") && e6(t)
                          },
                          children: [
                            (0, n.jsx)("option", {
                              value: "BEARER",
                              children: eU.formatMessage({
                                id: "plugins.create.headerBearer",
                                defaultMessage: "Bearer",
                              }),
                            }),
                            (0, n.jsx)("option", {
                              value: "BASIC",
                              children: eU.formatMessage({ id: "plugins.create.headerBasic", defaultMessage: "Basic" }),
                            }),
                            (0, n.jsx)("option", {
                              value: "CUSTOM_HEADER",
                              children: eU.formatMessage({
                                id: "plugins.create.headerCustom",
                                defaultMessage: "Custom header",
                              }),
                            }),
                          ],
                        }),
                        "CUSTOM_HEADER" === e5
                          ? (0, n.jsx)(b.pd, {
                              required: !0,
                              disabled: tT,
                              value: e9,
                              onChange: (e) => e7(e.target.value),
                              placeholder: "X-API-Key",
                            })
                          : null,
                      ],
                    })
                  : null,
                th
                  ? (0, n.jsxs)(_.$, {
                      className: "justify-between text-start",
                      color: "outline",
                      size: "surveyCard",
                      radius: "large",
                      "aria-labelledby": `${tn}-trigger`,
                      "aria-describedby": `${tn}-description`,
                      "aria-expanded": e8,
                      "aria-controls": tn,
                      disabled: tT || !tm,
                      onClick: () => {
                        ;(te(!e8), ta(tp))
                      },
                      children: [
                        (0, n.jsxs)("span", {
                          className: "flex min-w-0 flex-col gap-1",
                          children: [
                            (0, n.jsx)("span", {
                              id: `${tn}-trigger`,
                              className: "font-medium",
                              children: (0, n.jsx)(g.A, {
                                id: "plugins.create.advancedOauth",
                                defaultMessage: "Advanced OAuth settings",
                              }),
                            }),
                            (0, n.jsx)("span", {
                              id: `${tn}-description`,
                              className: "text-xs text-secondary",
                              children: (0, n.jsx)(g.A, {
                                id: "plugins.create.oauth.advancedDescription",
                                defaultMessage:
                                  "Review discovered OAuth settings, or enter them manually, then choose a client setup method and configure default scopes",
                              }),
                            }),
                          ],
                        }),
                        e8 ? (0, n.jsx)(y.Aq_, {}) : (0, n.jsx)(y.uM3, {}),
                      ],
                    })
                  : null,
                (0, n.jsx)(X, { trusted: tE, isPending: tT, onTrustedChange: (e) => td(e ? tp : null) }),
              ],
            })
      ;(eA[105] !== ae || eA[106] !== eq
        ? ((eh =
            null != ae
              ? (0, n.jsx)(j.OO, {
                  children: (0, n.jsx)("span", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children: "archive" === eq ? (0, n.jsx)(z, { error: ae }) : (0, n.jsx)(F, { error: ae }),
                  }),
                })
              : null),
          (eA[105] = ae),
          (eA[106] = eq),
          (eA[107] = eh))
        : (eh = eA[107]),
        eA[108] !== eg || eA[109] !== au || eA[110] !== eh
          ? ((em = (0, n.jsxs)("div", { className: eg, children: [au, eh] })),
            (eA[108] = eg),
            (eA[109] = au),
            (eA[110] = eh),
            (eA[111] = em))
          : (em = eA[111]))
      let ad = !t7
      return (
        eA[112] !== eq
          ? ((ef =
              "archive" === eq
                ? (0, n.jsx)(g.A, { id: "plugins.create.addPlugin", defaultMessage: "Add plugin" })
                : (0, n.jsx)(g.A, { id: "plugins.create.createApp", defaultMessage: "Create as a plugin" })),
            (eA[112] = eq),
            (eA[113] = ef))
          : (ef = eA[113]),
        eA[114] !== tT || eA[115] !== t8.submit || eA[116] !== ad || eA[117] !== ef
          ? ((ex = (0, n.jsx)(_.$, {
              type: "submit",
              color: "primary",
              size: t8.submit,
              loading: tT,
              disabled: ad,
              children: ef,
            })),
            (eA[114] = tT),
            (eA[115] = t8.submit),
            (eA[116] = ad),
            (eA[117] = ef),
            (eA[118] = ex))
          : (ex = eA[118]),
        eA[119] !== eD ||
        eA[120] !== eS ||
        eA[121] !== tT ||
        eA[122] !== eq ||
        eA[123] !== eN ||
        eA[124] !== eF ||
        eA[125] !== ex
          ? ((e_ = (0, n.jsx)(L, {
              mode: eq,
              canCreateMcpApp: eD,
              canUploadArchive: eS,
              isPending: tT,
              onModeChange: eF,
              onClose: eN,
              submitButton: ex,
            })),
            (eA[119] = eD),
            (eA[120] = eS),
            (eA[121] = tT),
            (eA[122] = eq),
            (eA[123] = eN),
            (eA[124] = eF),
            (eA[125] = ex),
            (eA[126] = e_))
          : (e_ = eA[126]),
        eA[127] !== t8.spacing || eA[128] !== e_
          ? ((ev = (0, n.jsx)(j.OO, { spacing: t8.spacing, children: e_ })),
            (eA[127] = t8.spacing),
            (eA[128] = e_),
            (eA[129] = ev))
          : (ev = eA[129]),
        eA[130] !== ep || eA[131] !== em || eA[132] !== ev
          ? ((ej = (0, n.jsxs)("div", { className: ep, children: [em, ev] })),
            (eA[130] = ep),
            (eA[131] = em),
            (eA[132] = ev),
            (eA[133] = ej))
          : (ej = eA[133]),
        eA[134] !== ek ||
        eA[135] !== tn ||
        eA[136] !== tp ||
        eA[137] !== t_ ||
        eA[138] !== tv ||
        eA[139] !== tw ||
        eA[140] !== tT ||
        eA[141] !== eT ||
        eA[142] !== tj ||
        eA[143] !== tM ||
        eA[144] !== ty ||
        eA[145] !== ts ||
        eA[146] !== tx ||
        eA[147] !== tg
          ? ((ey = tx
              ? (0, n.jsx)("aside", {
                  id: tn,
                  className: "min-w-0 md:min-h-0 md:flex-1 md:overflow-y-auto",
                  children: (0, n.jsx)(S.t, {
                    variant: "muted",
                    dividers: !1,
                    children: (0, n.jsxs)("div", {
                      className: "flex flex-col gap-4 p-4",
                      children: [
                        (0, n.jsx)(w.X.Header, {
                          size: "compact",
                          title: (0, n.jsx)(g.A, {
                            id: "plugins.create.oauth.panelTitle",
                            defaultMessage: "OAuth advanced settings",
                          }),
                          subtitle: (0, n.jsx)(g.A, {
                            id: "plugins.create.oauth.panelDescription",
                            defaultMessage:
                              "Review the discovered OAuth settings, choose how ChatGPT should obtain an OAuth client, and configure default scopes before you create the connector.",
                          }),
                        }),
                        tv
                          ? (0, n.jsx)("p", {
                              role: "status",
                              children: (0, n.jsx)(g.A, {
                                id: "plugins.create.oauth.loading",
                                defaultMessage: "Discovering OAuth settings\u2026",
                              }),
                            })
                          : null,
                        !tv && (tj || null == t_)
                          ? (0, n.jsxs)("div", {
                              role: "alert",
                              className: "flex flex-col gap-2",
                              children: [
                                (0, n.jsx)(g.A, {
                                  id: "plugins.create.oauth.discoveryFailed",
                                  defaultMessage:
                                    "Couldn\u2019t discover OAuth settings. Check the server URL and retry, or enter the settings manually",
                                }),
                                (0, n.jsx)(_.$, {
                                  color: "ghost",
                                  onClick: () => {
                                    ;(ts(null), ty())
                                  },
                                  children: (0, n.jsx)(g.A, {
                                    id: "plugins.create.oauth.retryDiscovery",
                                    defaultMessage: "Retry discovery",
                                  }),
                                }),
                              ],
                            })
                          : null,
                        (0, n.jsx)(ee, {
                          allowPrivateKeyJwt: eT,
                          accountId: ek,
                          target: tg,
                          hasPreconfiguredOAuthClient: tw,
                          value: tM,
                          disabled: tT || tv,
                          onChange: (e) => ts({ key: tp, value: e }),
                        }),
                      ],
                    }),
                  }),
                })
              : null),
            (eA[134] = ek),
            (eA[135] = tn),
            (eA[136] = tp),
            (eA[137] = t_),
            (eA[138] = tv),
            (eA[139] = tw),
            (eA[140] = tT),
            (eA[141] = eT),
            (eA[142] = tj),
            (eA[143] = tM),
            (eA[144] = ty),
            (eA[145] = ts),
            (eA[146] = tx),
            (eA[147] = tg),
            (eA[148] = ey))
          : (ey = eA[148]),
        eA[149] !== ed || eA[150] !== ej || eA[151] !== ey
          ? ((eb = (0, n.jsxs)("div", { className: ed, children: [ej, ey] })),
            (eA[149] = ed),
            (eA[150] = ej),
            (eA[151] = ey),
            (eA[152] = eb))
          : (eb = eA[152]),
        eA[153] !== as || eA[154] !== al || eA[155] !== ec || eA[156] !== eu || eA[157] !== eb
          ? ((eM = (0, n.jsxs)(as, { as: "form", size: al, onSubmit: ec, children: [eu, eb] })),
            (eA[153] = as),
            (eA[154] = al),
            (eA[155] = ec),
            (eA[156] = eu),
            (eA[157] = eb),
            (eA[158] = eM))
          : (eM = eA[158]),
        eA[159] !== at ||
        eA[160] !== tT ||
        eA[161] !== t8.position ||
        eA[162] !== aa ||
        eA[163] !== er ||
        eA[164] !== ai ||
        eA[165] !== eo ||
        eA[166] !== eM
          ? ((eC = (0, n.jsx)(at, {
              open: !0,
              size: aa,
              onOpenChange: er,
              contentPosition: an,
              showDialogClose: ai,
              shouldIgnoreClickOutside: tT,
              contentProps: eo,
              children: eM,
            })),
            (eA[159] = at),
            (eA[160] = tT),
            (eA[161] = t8.position),
            (eA[162] = aa),
            (eA[163] = er),
            (eA[164] = ai),
            (eA[165] = eo),
            (eA[166] = eM),
            (eA[167] = eC))
          : (eC = eA[167]),
        eC
      )
    }
  },
  OwuR(e, t, a) {
    var n = a("ASxG"),
      i = a("oo2L"),
      s = a("v2mk"),
      l = a("kK7d"),
      r = a("eShZ")
    class o extends Error {
      code
      constructor(e) {
        ;(super(e), (this.code = e))
      }
    }
    let c = { 401: "server-auth-rejected", 403: "server-auth-rejected", 404: "server-not-found" },
      u = {
        400: "invalid-configuration",
        401: "sign-in-required",
        403: "custom-app-not-allowed",
        422: "invalid-configuration",
      },
      d = (e) => ({ [i.ok]: (0, i.MR)(), "ChatGPT-Account-Id": e })
    function p(e, t, a) {
      if ("tunnel" === e) {
        let e = a.trim()
        return /^tunnel_(?:[a-z0-9]{4}_)?[a-z0-9]{32}$/.test(e) ? { tunnel_id: e } : null
      }
      let n = t.trim()
      if (!/^https?:\/\/[^/?#\s@\\]+(?:[/?#]|$)/i.test(n) || /[\s\\]|\p{Cc}/u.test(n)) return null
      try {
        let e = new URL(n)
        return ("http:" !== e.protocol && "https:" !== e.protocol) || !e.hostname || e.username || e.password
          ? null
          : { mcp_url: n }
      } catch {
        return null
      }
    }
    function g(e) {
      return e.size <= 10240 && ("image/png" === e.type.toLowerCase() || e.name.toLowerCase().endsWith(".png"))
    }
    function h(e) {
      return 413 === e
        ? "request-too-large"
        : 429 === e
          ? "rate-limited"
          : e >= 500 && e <= 599
            ? "service-unavailable"
            : null
    }
    async function m(e, t, a) {
      let n = await l.CodexRequest.safePost("/aip/connectors/mcp/oauth_config", {
        surface: "plugin_management",
        additionalHeaders: d(e),
        requestBody: t,
        expectedErrorStatuses: [400, 401, 403, 404, 413, 422, 424, 429],
        signal: a,
      }).catch((e) => {
        if (r.FetchError.hasStatus(e, 404)) return null
        throw e
      })
      return n?.oauth_config ?? null
    }
    function f(e, t) {
      return "USER_DEFINED" === t ||
        ("DCR" === t && e?.registration_url?.trim()) ||
        ("CIMD" === t && e?.client_id_metadata_document_supported)
        ? t
        : e?.client_id_metadata_document_supported
          ? "CIMD"
          : e?.registration_url?.trim()
            ? "DCR"
            : "USER_DEFINED"
    }
    function x(e, t = !1) {
      return [
        ...new Set(
          [
            ...(e.config.token_endpoint_auth_methods_supported ?? []),
            "none",
            "client_secret_post",
            "client_secret_basic",
            ...(t && !e.discovered ? ["private_key_jwt"] : []),
          ]
            .map((e) => e.trim())
            .filter(Boolean),
        ),
      ]
        .filter((e) => t || "private_key_jwt" !== e)
        .filter(
          (a) =>
            !e.clientSecret.trim() ||
            (0, s.E)(a, "none", "client_secret_post", "client_secret_basic") ||
            (t && "private_key_jwt" === a),
        )
        .sort((e, t) => ("none" === e ? -1 : "none" === t ? 1 : e.localeCompare(t)))
    }
    function _(e, t = !1) {
      let a = x(e, t)
      return "private_key_jwt" === e.tokenAuthMethod && a.includes("private_key_jwt")
        ? "private_key_jwt"
        : e.clientSecret.trim()
          ? "client_secret_basic" === e.tokenAuthMethod
            ? "client_secret_basic"
            : "client_secret_post"
          : a.includes(e.tokenAuthMethod)
            ? e.tokenAuthMethod
            : "none"
    }
    async function v(e, t, a) {
      let { oauth_clients: n } = await l.CodexRequest.safeGet("/aip/connectors/oauth_clients", {
        surface: "plugin_management",
        additionalHeaders: d(e),
        parameters: { query: { service: t } },
        signal: a,
      })
      return !!n?.length
    }
    function j(e) {
      return [
        ...new Set(
          e
            .split(/\r?\n|,/)
            .map((e) => e.trim())
            .filter(Boolean),
        ),
      ]
    }
    a.d(
      t,
      {},
      {
        $K: v,
        BG: m,
        DS: g,
        Lx: _,
        Qq: async function (e) {
          if (null != e.icon && !g(e.icon)) throw new o("invalid-icon")
          let t = { supported_auth: [] }
          if (
            (("NONE" === e.authentication || "MIXED" === e.authentication) && t.supported_auth?.push({ type: "NONE" }),
            "API_KEY" === e.authentication &&
              t.supported_auth?.push({
                type: "API_KEY",
                header_scheme:
                  "CUSTOM_HEADER" === e.apiKeyHeader
                    ? { type: "CUSTOM_HEADER", header_name: e.customHeaderName.trim() }
                    : { type: e.apiKeyHeader },
              }),
            "OAUTH" === e.authentication || "MIXED" === e.authentication)
          ) {
            let a = e.oauthSettings,
              n = a?.supportsPkceS256 && !a.config.pkce_methods?.length,
              i =
                null == a
                  ? await m(e.accountId, e.target)
                  : {
                      ...a.config,
                      pkce_required: !!n || a.config.pkce_required,
                      pkce_methods: n ? ["S256"] : a.config.pkce_methods,
                      authorization_url: a.config.authorization_url.trim(),
                      token_url: a.config.token_url.trim(),
                      registration_url: a.config.registration_url?.trim() || null,
                      authorization_server_base: a.config.authorization_server_base?.trim() || null,
                      authorization_response_iss_parameter_supported:
                        !0 === a.config.authorization_response_iss_parameter_supported
                          ? !!a.config.authorization_server_base?.trim()
                          : a.config.authorization_response_iss_parameter_supported,
                      resource: a.config.resource?.trim() || null,
                      base_scopes: j(a.baseScopes),
                      oidc_configuration_url: a.config.oidc_configuration_url?.trim() || null,
                      oidc_userinfo_endpoint: a.config.oidc_userinfo_endpoint?.trim() || null,
                      oidc_scopes_supported: j(a.oidcScopes),
                      token_endpoint_auth_methods_supported: a.discovered
                        ? a.config.token_endpoint_auth_methods_supported
                        : [a.tokenAuthMethod],
                      supports_domain_restriction: !1,
                    }
            if (null == i) throw new o("oauth-unavailable")
            if (!i.authorization_url || !i.token_url) throw new o("invalid-oauth-endpoints")
            for (let e of [
              i.authorization_url,
              i.token_url,
              i.registration_url,
              i.authorization_server_base,
              i.oidc_configuration_url,
              i.oidc_userinfo_endpoint,
            ])
              if (e && null == p("url", e, "")) throw new o("invalid-oauth-url")
            t.supported_auth?.push(i)
            let s = f(i, a?.clientMode)
            if ("USER_DEFINED" === s) {
              let n = a ? _(a, e.allowPrivateKeyJwt) : "none",
                i = e.allowPrivateKeyJwt && "private_key_jwt" === n
              if (i && !a?.privateKeyPem.trim()) throw new o("oauth-private-key-required")
              if (a?.clientId.trim())
                t.oauth_client_params = {
                  client_id: a.clientId.trim(),
                  client_secret: i
                    ? JSON.stringify({
                        private_key_pem: a.privateKeyPem.trim(),
                        private_key_jwt_kid: a.privateKeyJwtKid.trim() || void 0,
                      })
                    : a.clientSecret.trim(),
                  token_endpoint_auth_method: (function (e) {
                    switch (e) {
                      case "none":
                      case "client_secret_post":
                      case "client_secret_basic":
                      case "private_key_jwt":
                        return e
                      default:
                        return
                    }
                  })(n),
                }
              else {
                if (i || a?.clientSecret.trim()) throw new o("oauth-client-id-required")
                let t = "mcp_url" in e.target ? new URL(e.target.mcp_url).origin : null
                if (!(e.hasPreconfiguredOAuthClient ?? (null != t && (await v(e.accountId, t)))))
                  throw new o("oauth-client-id-required")
              }
            }
            if (null != a) {
              ;((t.use_cimd = "USER_DEFINED" === s ? void 0 : "CIMD" === s),
                (t.oidc_enabled = !!i.oidc_configuration_url && a.oidcEnabled))
              let e = j(a.scopes)
              t.default_scopes = a.discovered ? e.filter((e) => i.scopes_supported?.includes(e)) : e
            }
          }
          let a = e.icon,
            n =
              null == a
                ? null
                : await new Promise((e, t) => {
                    let n = new FileReader()
                    ;((n.onload = () => ("string" == typeof n.result ? e(n.result) : t(new o("icon-read-failed")))),
                      (n.onerror = () => t(new o("icon-read-failed"))),
                      n.readAsDataURL(a))
                  }),
            { connector: i } = await l.CodexRequest.safePost("/aip/connectors/mcp", {
              surface: "plugin_management",
              additionalHeaders: d(e.accountId),
              requestBody: {
                name: e.name.trim(),
                description: e.description.trim(),
                ...e.target,
                logo_url: n,
                auth_request: t,
              },
              expectedErrorStatuses: [400, 401, 403, 409, 413, 422, 424, 429],
            })
          return { connector: i, uploadedLogo: n }
        },
        UK: j,
        Xw: function (e, t) {
          let a = new URL(e),
            n = "http:" === a.protocol || "https:" === a.protocol ? a.origin : "https://chatgpt.com"
          return {
            redirect: new URL(
              null == t ? "/connector_platform_oauth_redirect" : `/connector/oauth/${encodeURIComponent(t)}`,
              n,
            ).href,
            metadata: new URL(null == t ? "/oauth/client.json" : `/oauth/${encodeURIComponent(t)}/client.json`, n).href,
          }
        },
        Yr: function (e) {
          let t
          if (e instanceof o) return e.code
          if (!(e instanceof r.FetchError)) return null
          if ("network" === e.errorKind) return "network-error"
          if ("tunnel_client_network_access_denied" === e.errorCode) return "tunnel-network-denied"
          try {
            t = n.Ikc({ detail: n.L5J() }).parse(JSON.parse(e.message)).detail
          } catch {}
          let a = n.KCZ([n.YjP(), n.Ikc({ message: n.YjP() }).transform((e) => e.message)]).safeParse(t).data
          if (403 === e.status && "Developer mode is required" === a) return "developer-mode-required"
          if (409 === e.status && null != a && /^Connector with name '[\s\S]*' already exists$/.test(a))
            return "name-already-exists"
          if (
            400 === e.status &&
            null != a &&
            ("Failed to resolve OAuth client" === a ||
              /^The server \S+ doesn't support (usable CIMD or RFC 7591 Dynamic Client Registration|RFC 7591 Dynamic Client Registration)$/.test(
                a,
              ))
          )
            return "oauth-registration-failed"
          let i = n
            .Ikc({
              type: n.euz("mcp_error"),
              kind: n.k5n(["http", "network", "json_rpc", "invalid_response"]),
              upstream_status: n.aig().int().min(100).max(599).nullish(),
              upstream_error_code: n.YjP().nullish(),
            })
            .safeParse(t)
          if (424 === e.status && i.success) {
            switch (i.data.upstream_error_code) {
              case "tunnel_client_network_access_denied":
                return "tunnel-network-denied"
              case "tunnel_client_not_seen":
              case "tunnel_client_not_connected":
                return "tunnel-unavailable"
            }
            let { kind: e, upstream_status: t } = i.data
            return "network" === e
              ? "server-unreachable"
              : null != t && (0, s.E)(e, "http", "invalid_response")
                ? (c[t] ?? h(t) ?? "invalid-server-response")
                : "invalid-server-response"
          }
          return u[e.status] ?? h(e.status)
        },
        cK: x,
        cz: p,
        ev: async function (e) {
          return (
            (
              await l.CodexRequest.safeGet("/aip/connectors/mcp/tunnels", {
                surface: "plugin_management",
                additionalHeaders: d(e),
              })
            ).tunnels ?? []
          )
        },
        rX: function (e) {
          let t = f(e),
            a = (e?.token_endpoint_auth_methods_supported ?? [])
              .map((e) => e.trim())
              .filter(Boolean)
              .sort((e, t) => e.localeCompare(t))
          return {
            config: e ?? { type: "OAUTH", authorization_url: "", token_url: "" },
            discovered: null != e,
            supportsPkceS256: !1,
            clientMode: t,
            clientId: "",
            clientSecret: "",
            privateKeyPem: "",
            privateKeyJwtKid: "",
            tokenAuthMethod:
              "USER_DEFINED" === t
                ? "none"
                : (["none", "client_secret_post", "client_secret_basic"].find((e) => a.includes(e)) ?? a[0] ?? "none"),
            scopes: (e?.scopes_supported ?? []).join("\n"),
            baseScopes: (e?.base_scopes ?? []).join("\n"),
            oidcScopes: (e?.oidc_scopes_supported ?? []).join("\n"),
            oidcEnabled: !!e?.oidc_configuration_url,
          }
        },
        rw: o,
        u_: f,
      },
    )
  },
  ARVD(e, t, a) {
    a.d(
      t,
      {},
      {
        z: function (e, t) {
          if (!Number.isFinite(e) || e <= 0)
            return t.formatNumber(0, { style: "unit", unit: "byte", unitDisplay: "long" })
          if (e < 1024) return t.formatNumber(e, { style: "unit", unit: "byte", unitDisplay: "long" })
          let a = ["kilobyte", "megabyte", "gigabyte", "terabyte"],
            n = e / 1024,
            i = 0
          for (; n >= 1024 && i < a.length - 1;) ((n /= 1024), (i += 1))
          return t.formatNumber(n, { maximumFractionDigits: 1, style: "unit", unit: a[i], unitDisplay: "short" })
        },
      },
    )
  },
}
//# sourceMappingURL=819365.0a4430cfbd.js.map
