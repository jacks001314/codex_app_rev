export const __rspack_esm_ids = [219082]
export const __webpack_modules__ = {
  KMKJ(e, n, t) {
    var o = t("LH8k"),
      l = t("eShZ")
    let a = "dot_resource_access_denied"
    t.d(
      n,
      {},
      {
        O: a,
        x: function (e) {
          let n = e instanceof l.FetchError ? (0, o.d)(e) : null
          return n?.type === a ? n.message : null
        },
      },
    )
  },
  QWKd(e, n, t) {
    var o = t("alUj"),
      l = t("niyd"),
      a = t("fo2r"),
      i = t("meUz"),
      s = t("To5n"),
      c = t("JAom"),
      r = t("OiCI"),
      d = t("SPnB"),
      u = t("UERl"),
      h = t("cuPz"),
      g = t("OWtl"),
      p = t("ecE5"),
      f = t("ml8p")
    t.d(
      n,
      {},
      {
        i: function (e) {
          let n,
            t,
            m,
            b,
            x,
            v,
            y,
            I,
            j,
            A = (0, l.c)(44),
            {
              target: w,
              connectorId: k,
              onConnected: M,
              oauthReturnState: D,
              creationPluginIds: C,
              chatSetup: S,
              ref: N,
              onClose: _,
            } = e,
            R = (0, a.gh)(g.u),
            U = (0, a.Ul)(d.chatGptAuthenticatedUserId$),
            z = (0, a.Ul)(h.oY),
            L = (0, s.zy)(),
            { markAppConnectOAuthPending: O } = (0, c.ZN)(),
            { accountId: P, dotId: $, serviceAccountId: E } = w
          if (null == E || null == U || null == z) return null
          A[0] !== P || A[1] !== z || A[2] !== R || A[3] !== w || A[4] !== U
            ? ((n = () =>
                R.get(d.chatGptAuthenticatedAccountId$) === P &&
                R.get(r.tT) === P &&
                R.get(d.chatGptAuthenticatedUserId$) === U &&
                R.get(h.oY) === z &&
                (0, f.oo)(R, w)),
              (A[0] = P),
              (A[1] = z),
              (A[2] = R),
              (A[3] = w),
              (A[4] = U),
              (A[5] = n))
            : (n = A[5])
          let F = n,
            q = null != C
          return (
            A[6] !== k
              ? ((t = { connectorId: k, productSku: "CODEX", oauthReferrer: "dot_shared_connections" }),
                (A[6] = k),
                (A[7] = t))
              : (t = A[7]),
            A[8] !== P || A[9] !== z
              ? ((m = { accountId: P, userId: z }), (A[8] = P), (A[9] = z), (A[10] = m))
              : (m = A[10]),
            A[11] !== F ? ((b = () => Promise.resolve(F())), (A[11] = F), (A[12] = b)) : (b = A[12]),
            A[13] !== F || A[14] !== M || A[15] !== R.query || A[16] !== w
              ? ((x = async () => {
                  ;(await R.query.invalidate(h.N6, w), F() && (await M?.()))
                }),
                (A[13] = F),
                (A[14] = M),
                (A[15] = R.query),
                (A[16] = w),
                (A[17] = x))
              : (x = A[17]),
            A[18] !== P ||
            A[19] !== S ||
            A[20] !== C ||
            A[21] !== $ ||
            A[22] !== L.pathname ||
            A[23] !== L.search ||
            A[24] !== O ||
            A[25] !== D?.failureState ||
            A[26] !== D?.successState ||
            A[27] !== E ||
            A[28] !== U
              ? ((v = (e) => {
                  let n = { accountId: P, userId: U, dotId: $ },
                    t = {
                      [null == C ? "orbitSharedDotPluginSetup" : "orbitCreatedDotPluginSetup"]:
                        null == C ? n : { ...n, pluginIds: C, returningFromAuth: !0 },
                    }
                  O({
                    ...e,
                    hostId: i.iwv,
                    returnTo: L.pathname + L.search,
                    resumeTarget: {
                      kind: "service-account",
                      accountId: P,
                      serviceAccountId: E,
                      ...(S?.reference && {
                        sharedDotConnectionSetup: {
                          userId: U,
                          dotId: $,
                          reference: S.reference,
                          pluginId: S.pluginId,
                          action: S.action,
                        },
                      }),
                      locationState:
                        null != S
                          ? void 0
                          : { successState: { ...D?.successState, ...t }, failureState: { ...D?.failureState, ...t } },
                    },
                  })
                }),
                (A[18] = P),
                (A[19] = S),
                (A[20] = C),
                (A[21] = $),
                (A[22] = L.pathname),
                (A[23] = L.search),
                (A[24] = O),
                (A[25] = D?.failureState),
                (A[26] = D?.successState),
                (A[27] = E),
                (A[28] = U),
                (A[29] = v))
              : (v = A[29]),
            A[30] !== _
              ? ((y = (e) => {
                  e || _()
                }),
                (A[30] = _),
                (A[31] = y))
              : (y = A[31]),
            A[32] === Symbol.for("react.memo_cache_sentinel") ? ((I = (0, o.jsx)(u.Y, {})), (A[32] = I)) : (I = A[32]),
            A[33] !== k ||
            A[34] !== N ||
            A[35] !== E ||
            A[36] !== q ||
            A[37] !== t ||
            A[38] !== m ||
            A[39] !== b ||
            A[40] !== x ||
            A[41] !== v ||
            A[42] !== y
              ? ((j = (0, o.jsx)(p.Z, {
                  ref: N,
                  embedded: q,
                  app: null,
                  connectorId: k,
                  appConnectOptions: t,
                  allowBrowserFallback: !1,
                  expectedIdentity: m,
                  hostId: i.iwv,
                  serviceAccountId: E,
                  postConnectSource: null,
                  beforeConnect: b,
                  onConnected: x,
                  waitForConnectedHandler: !0,
                  onOAuthStarted: v,
                  onOpenChange: y,
                  connectionDisclosure: I,
                })),
                (A[33] = k),
                (A[34] = N),
                (A[35] = E),
                (A[36] = q),
                (A[37] = t),
                (A[38] = m),
                (A[39] = b),
                (A[40] = x),
                (A[41] = v),
                (A[42] = y),
                (A[43] = j))
              : (j = A[43]),
            j
          )
        },
      },
    )
  },
  RQls(e, n, t) {
    t.d(n, { SharedDotPluginConnectionPicker: () => ei })
    var o = t("alUj"),
      l = t("niyd"),
      a = t("JyQW"),
      i = t("t4Yi")
    let s = (0, t("xvF4").a)({
      name: "dot-blossie-regular-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 0.75, y: 0.749023, width: 10.500229, height: 10.5 },
        visualBounds: { x: 0.75, y: 0.749023, width: 10.500229, height: 10.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.75, y: 0.749023, width: 10.500229, height: 10.5 },
        center: { x: 6.000115, y: 5.999023 },
        insets: { top: 0.749023, right: 0.749771, bottom: 0.750977, left: 0.75 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6.000115, y: 5.999023 }, foreground: { x: 6.000115, y: 5.999023 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.303125 4.63125c0.39375 0 0.759375 0.140625 1.040625 0.39375 0.1125 0.09375 0.16875 0.234375 0.16875 0.375 0 0.271875-0.225 0.496875-0.50625 0.496875-0.1125 0-0.234375-0.0375-0.328125-0.121875-0.09375-0.084375-0.225-0.140625-0.375-0.140625-0.028125 0-0.065625 0.009375-0.103125 0.009375-0.1875 0.0375-0.3375 0.15-0.4125 0.290625-0.084375 0.159375-0.2625 0.253125-0.440625 0.253125-0.271875 0-0.496875-0.225-0.496875-0.496875 0-0.084375 0.01875-0.16875 0.065625-0.24375 0.271875-0.50625 0.815625-0.815625 1.3875-0.815625z" fill="currentColor"/> <path d="M7.546875 3.909375c0.39375 0 0.759375 0.140625 1.040625 0.39375 0.1125 0.09375 0.16875 0.234375 0.16875 0.375 0 0.271875-0.225 0.496875-0.50625 0.496875-0.1125 0-0.234375-0.0375-0.328125-0.121875-0.09375-0.084375-0.225-0.140625-0.375-0.140625-0.028125 0-0.065625 0-0.103125 0.009375-0.1875 0.0375-0.3375 0.15-0.4125 0.28125-0.084375 0.16875-0.2625 0.2625-0.440625 0.2625-0.271875 0-0.496875-0.225-0.496875-0.496875 0-0.084375 0.01875-0.16875 0.065625-0.24375 0.271875-0.50625 0.815625-0.815625 1.3875-0.815625z" fill="currentColor"/> <path d="M5.34375 0.75c0.665625 0 1.265625 0.2625 1.753125 0.69375 0.178125-0.0375 0.365625-0.05625 0.553125-0.05625 0.759375 0 1.55625 0.28125 2.11875 0.84375 0.5625 0.553125 0.834375 1.284375 0.834375 2.015625 0 0.178125-0.009375 0.35625-0.046875 0.534375 0.440625 0.50625 0.69375 1.1625 0.69375 1.85625 0 1.21875-0.76875 2.296875-1.9125 2.7-0.403125 1.14375-1.48125 1.9125-2.7 1.9125-0.684375 0-1.35-0.253125-1.85625-0.69375-0.178125 0.0375-0.35625 0.046875-0.534375 0.046875-1.575 0-2.85-1.275-2.85-2.85 0-0.178125 0.009375-0.35625 0.046875-0.534375-0.440625-0.50625-0.69375-1.171875-0.69375-1.85625 0-1.21875 0.76875-2.296875 1.9125-2.7 0.403125-1.134375 1.471875-1.9125 2.68125-1.9125zM5.34375 1.753125c-0.15 0-0.309375 0.01875-0.46875 0.05625-0.675 0.1875-1.171875 0.721875-1.321875 1.36875l-0.075 0.3-0.3 0.075c-0.834375 0.196875-1.425 0.946875-1.425 1.809375 0 0.515625 0.215625 1.003125 0.58125 1.35l0.225 0.20625c-0.09375 0.309375-0.16875 0.515625-0.16875 0.834375 0 1.021875 0.834375 1.85625 1.85625 1.85625 0.31875 0 0.525-0.075 0.834375-0.16875l0.20625 0.225c0.346875 0.365625 0.834375 0.58125 1.35 0.58125 0.159375 0 0.328125-0.01875 0.4875-0.065625 0.675-0.178125 1.171875-0.721875 1.321875-1.359375l0.075-0.3 0.3-0.075c0.834375-0.196875 1.425-0.946875 1.425-1.809375 0-0.515625-0.215625-1.003125-0.58125-1.35l-0.225-0.215625c0.09375-0.3 0.16875-0.50625 0.16875-0.825 0-0.478125-0.178125-0.946875-0.54375-1.3125-0.35625-0.35625-0.9-0.54375-1.425-0.54375-0.328125 0-0.525 0.075-0.84375 0.16875l-0.215625-0.225c-0.35625-0.375-0.76875-0.58125-1.2375-0.58125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var c = t("DDGQ"),
      r = t("pkoC"),
      d = t.n(r),
      u = t("fo2r"),
      h = t("meUz"),
      g = t("AApV"),
      p = t("ho10"),
      f = t("VsZQ"),
      m = t("Uokk"),
      b = t("H5Qk"),
      x = t("Sbyb"),
      v = t("hOO0"),
      y = t("BQbE"),
      I = t("SPnB"),
      j = t("FvYa"),
      A = t("MM0V"),
      w = t("ygO2"),
      k = t("fUne"),
      M = t("mUDD"),
      D = t("HOLv"),
      C = t("bVeK"),
      S = t("RNul"),
      N = t("SGsN"),
      _ = t("T1PX"),
      R = t("KMKJ"),
      U = t("UERl"),
      z = t("E1jd"),
      L = t("KOIp"),
      O = t("PpgJ"),
      P = t("ygu7"),
      $ = t("NnK8"),
      E = t("df05"),
      F = t("cuPz"),
      q = t("liQw"),
      T = t("OWtl"),
      B = t("BSnr"),
      G = t("AWNZ"),
      W = t("ZEx5"),
      Y = t("soaw"),
      X = t("sxce"),
      H = t("V8uZ")
    let Q = "[data-active-connections]"
    function V(e, n) {
      return Array.from(e.querySelectorAll("[data-connection-key]")).find((e) => e.dataset.connectionKey === n)
    }
    function K(e, n) {
      let t = e.getBoundingClientRect(),
        o = t.height / e.offsetHeight || 1
      return (t.top - n.getBoundingClientRect().top) / o
    }
    var Z = t("eShZ"),
      J = t("QWKd"),
      ee = t("ml8p"),
      en = t("hYFa")
    function et(e) {
      let n,
        t,
        a,
        i,
        s,
        c,
        r = (0, l.c)(26),
        {
          apps: d,
          connections: u,
          inventoryUnavailable: h,
          metadataUnavailable: g,
          disabled: p,
          presentation: x,
          onRetryInventory: y,
          onConnect: I,
          onManage: j,
        } = e,
        k = (0, f.A)()
      r[0] !== u?.connectorIds
        ? ((n = new Set(Array.from(u?.connectorIds ?? [], v.$))), (r[0] = u?.connectorIds), (r[1] = n))
        : (n = r[1])
      let M = n,
        D = p || h || d.isFetching || d.isError,
        C = "embedded" === x
      return (
        r[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, o.jsx)(B.X.Header, {
              size: "compact",
              spacing: "compact",
              title: (0, o.jsx)(m.A, { id: "sharedDot.connections.requiredApps", defaultMessage: "Required apps" }),
            })),
            (r[2] = t))
          : (t = r[2]),
        r[3] !== d || r[4] !== C
          ? ((a = !C && d.isPending && (0, o.jsx)(S.y, {})), (r[3] = d), (r[4] = C), (r[5] = a))
          : (a = r[5]),
        r[6] !== D ||
        r[7] !== d ||
        r[8] !== M ||
        r[9] !== u ||
        r[10] !== C ||
        r[11] !== k ||
        r[12] !== h ||
        r[13] !== I ||
        r[14] !== j
          ? ((i =
              !C || d.data?.length
                ? (0, o.jsx)(W.t, {
                    variant: "rows",
                    children: d.data?.map((e) => {
                      let n = (0, v.$)(e.id),
                        t = M.has(n),
                        l = u?.items.filter((e) => (0, v.$)(e.connectorId) === n),
                        a = l?.some(el),
                        i = ea.connect
                      if ((t ? (i = ea.connected) : a && (i = ea.unavailable), C)) {
                        let n = !h && !t && !a,
                          s = t
                            ? { open: j, color: "ghostSecondary", size: "toolbar" }
                            : { open: I, color: "primary", size: "secondaryAction" },
                          c = s.open,
                          r = l?.filter(F.el).map(eo).filter(Boolean),
                          d = (0, o.jsx)(m.A, { ...i, values: { appName: e.name } })
                        return (
                          t && r?.length
                            ? (d = (0, o.jsx)(b.dT, { value: r, type: "unit" }))
                            : h &&
                              !t &&
                              (d = (0, o.jsx)(m.A, {
                                id: "sharedDot.connections.requiredAppStatusUnavailable",
                                defaultMessage: "Connection status unavailable",
                              })),
                          (0, o.jsx)(
                            G.ic,
                            {
                              size: "compact",
                              inset: !1,
                              label: e.name,
                              description: n
                                ? (0, o.jsx)("span", {
                                    className: "text-warning",
                                    children: (0, o.jsx)(m.A, {
                                      id: "sharedDot.connections.requiredAppConnectionNeeded",
                                      defaultMessage: "Connection needed",
                                    }),
                                  })
                                : d,
                              controlSizing: "content",
                              control:
                                c && (t || n)
                                  ? (0, o.jsx)(w.$, {
                                      type: "button",
                                      color: s.color,
                                      size: s.size,
                                      disabled: D,
                                      "aria-label": t
                                        ? k.formatMessage(
                                            {
                                              id: "sharedDot.connections.manageRequiredApp",
                                              defaultMessage: "Manage {appName}",
                                            },
                                            { appName: e.name },
                                          )
                                        : k.formatMessage(ea.connect, { appName: e.name }),
                                      onClick: () => c(e),
                                      children: t
                                        ? (0, o.jsx)(m.A, {
                                            id: "sharedDot.connections.requiredAppManageButton",
                                            defaultMessage: "Manage",
                                          })
                                        : (0, o.jsx)(m.A, {
                                            id: "sharedDot.connections.requiredAppConnectButton",
                                            defaultMessage: "Connect",
                                          }),
                                    })
                                  : null,
                              icon: (0, o.jsx)("span", {
                                className: "inline-flex size-5 items-center justify-center",
                                children: (0, o.jsx)(en.z, {
                                  className: "size-4",
                                  connectorId: e.id,
                                  name: e.name,
                                  logoUrl: e.iconUrl,
                                  logoDarkUrl: e.iconUrlDark,
                                }),
                              }),
                            },
                            e.id,
                          )
                        )
                      }
                      return (0, o.jsx)(
                        G.kG,
                        {
                          label: (0, o.jsx)(m.A, { ...i, values: { appName: e.name } }),
                          disabled: D || t || a,
                          onClick: () => I(e),
                        },
                        e.id,
                      )
                    }),
                  })
                : null),
            (r[6] = D),
            (r[7] = d),
            (r[8] = M),
            (r[9] = u),
            (r[10] = C),
            (r[11] = k),
            (r[12] = h),
            (r[13] = I),
            (r[14] = j),
            (r[15] = i))
          : (i = r[15]),
        r[16] !== d || r[17] !== C || r[18] !== h || r[19] !== g || r[20] !== y
          ? ((s =
              !C &&
              (h || g) &&
              (0, o.jsx)(A.l, {
                type: "error",
                content: (0, o.jsx)(m.A, {
                  id: "sharedDot.connections.requiredAppsUnavailable",
                  defaultMessage: "Couldn\u2019t load all required app connections.",
                }),
                primaryCtaText: (0, o.jsx)(m.A, {
                  id: "sharedDot.profile.workspaceConnectionsRetry",
                  defaultMessage: "Retry",
                }),
                onPrimaryCtaClick: () => {
                  ;(d.refetch(), h && y())
                },
              })),
            (r[16] = d),
            (r[17] = C),
            (r[18] = h),
            (r[19] = g),
            (r[20] = y),
            (r[21] = s))
          : (s = r[21]),
        r[22] !== a || r[23] !== i || r[24] !== s
          ? ((c = (0, o.jsxs)(B.X, { children: [t, (0, o.jsxs)(B.X.Content, { children: [a, i, s] })] })),
            (r[22] = a),
            (r[23] = i),
            (r[24] = s),
            (r[25] = c))
          : (c = r[25]),
        c
      )
    }
    function eo(e) {
      return e.accountLabel.trim()
    }
    function el(e) {
      return "direct" === e.source
    }
    let ea = (0, b.YK)({
      connect: { id: "sharedDot.connections.connectRequiredApp", defaultMessage: "Connect {appName} to this dot" },
      connected: { id: "sharedDot.connections.requiredAppConnected", defaultMessage: "{appName} is connected" },
      unavailable: {
        id: "sharedDot.connections.unavailableRequiredApp",
        defaultMessage: "{appName} connection unavailable",
      },
    })
    function ei(e) {
      let n,
        t,
        i,
        s,
        c,
        r,
        b,
        j,
        D,
        en,
        eo,
        el,
        ea,
        ep,
        ef,
        em,
        eb,
        ex,
        ev,
        ey,
        eI,
        ej,
        eA,
        ew,
        ek,
        eM,
        eD,
        eC,
        eS,
        eN,
        e_,
        eR,
        eU,
        ez,
        eL,
        eO,
        eP,
        e$,
        eE,
        eF,
        eq,
        eT,
        eB,
        eG,
        eW,
        eY,
        eX,
        eH,
        eQ,
        eV,
        eK,
        eZ = (0, l.c)(232),
        {
          target: eJ,
          plugin: e0,
          installed: e5,
          hasConnections: e1,
          presentation: e2,
          footer: e7,
          onOpenRequiredApp: e3,
          onOpenRequest: e6,
          onNestedDialogOpenChange: e4,
          dotName: e8,
          onSavingChange: e9,
          connectionProjection: ne,
          onConnectionProjectionChange: nn,
          inventoryRetryInSidebar: nt,
          onConnectionAdded: no,
          onConnected: nl,
          oauthReturnState: na,
          chatSetup: ni,
          onClose: ns,
        } = e,
        nc = void 0 !== e5 && e5,
        nr = void 0 !== e1 && e1,
        nd = void 0 !== nt && nt,
        nu = (0, u.gh)(T.u),
        nh = (0, f.A)(),
        ng = (0, g.useId)(),
        np = (0, g.useId)(),
        nf = (0, g.useRef)(null),
        nm = `${ng}-personal`
      ;(eZ[0] !== nh ? ((n = nh.formatMessage(eg.personalSource)), (eZ[0] = nh), (eZ[1] = n)) : (n = eZ[1]),
        eZ[2] !== nm || eZ[3] !== n
          ? ((t = { id: nm, label: n }), (eZ[2] = nm), (eZ[3] = n), (eZ[4] = t))
          : (t = eZ[4]))
      let nb = `${ng}-workspace`
      ;(eZ[5] !== nh ? ((i = nh.formatMessage(eg.workspaceSource)), (eZ[5] = nh), (eZ[6] = i)) : (i = eZ[6]),
        eZ[7] !== nb || eZ[8] !== i
          ? ((s = { id: nb, label: i }), (eZ[7] = nb), (eZ[8] = i), (eZ[9] = s))
          : (s = eZ[9]))
      let nx = `${ng}-direct`
      ;(eZ[10] !== nh ? ((c = nh.formatMessage(eg.directSource)), (eZ[10] = nh), (eZ[11] = c)) : (c = eZ[11]),
        eZ[12] !== nx || eZ[13] !== c
          ? ((r = { id: nx, label: c }), (eZ[12] = nx), (eZ[13] = c), (eZ[14] = r))
          : (r = eZ[14]),
        eZ[15] !== r || eZ[16] !== t || eZ[17] !== s
          ? ((b = { personal: t, workspace: s, direct: r }), (eZ[15] = r), (eZ[16] = t), (eZ[17] = s), (eZ[18] = b))
          : (b = eZ[18]))
      let nv = b,
        ny = "embedded" === e2,
        nI = ny ? F.GV : F.LD,
        nj = ny ? F.i9 : F.zO,
        nA = (0, Y.a)(),
        nw = (0, u.Ul)(I.chatGptAuthenticatedAccountId$),
        nk = (0, u.Ul)(I.chatGptAuthenticatedUserId$),
        nM = (0, u._U)(E.QY, eJ.dotId),
        nD = null != eJ.serviceAccountId && null != nk
      eZ[19] !== nM
        ? ((j = nM
            ? (0, o.jsx)(B.X.Footer, {
                children: (0, o.jsx)(m.A, {
                  id: "sharedDot.connections.workspacePrimaryAccessDescription",
                  defaultMessage: "Manage which of your connections this {dot} can use.",
                  values: { dot: "dot" },
                }),
              })
            : null),
          (eZ[19] = nM),
          (eZ[20] = j))
        : (j = eZ[20])
      let nC = j,
        nS = !nM && nD
      eZ[21] !== eJ ? ((D = { ...eJ, refetchOnMount: !0 }), (eZ[21] = eJ), (eZ[22] = D)) : (D = eZ[22])
      let { data: nN, error: n_, isLoading: nR, isFetching: nU, refetch: nz } = (0, u._U)(F.N6, D)
      eZ[23] !== nN ? ((en = nN ?? {}), (eZ[23] = nN), (eZ[24] = en)) : (en = eZ[24])
      let { directConnectionsAvailable: nL, workspaceConnections: nO } = en,
        nP = (0, u.Ul)($.X),
        n$ = null == e0.connectorId ? null : (0, v.$)(e0.connectorId),
        nE = e0.connectorId ?? "",
        nF = null == e0.id && null != e0.connectorId
      ;(eZ[25] !== nE ? ((eo = { appId: nE, productContext: "codex" }), (eZ[25] = nE), (eZ[26] = eo)) : (eo = eZ[26]),
        eZ[27] !== nF ? ((el = { enabled: nF }), (eZ[27] = nF), (eZ[28] = el)) : (el = eZ[28]))
      let nq = (0, u._U)(P.b4, eo, el),
        nT = !nF || (null == nq.error && void 0 !== nq.data),
        nB = null != eJ.serviceAccountId && (null != n$ || (nc && nI(e0).length > 0))
      eZ[29] !== nB ? ((ea = { enabled: nB }), (eZ[29] = nB), (eZ[30] = ea)) : (ea = eZ[30])
      let nG = (0, u._U)(E.Jb, eJ, ea),
        [nW, nY] = (0, g.useState)(null),
        nX =
          ny &&
          null != ne &&
          ("workspace" === ne.change.source && null != e0.id ? ne.pluginId === e0.id : ne.connectorId === n$)
            ? ne.change
            : null,
        nH = nX?.source === "personal",
        nQ = nX?.source === "workspace",
        nV = null != nX,
        nK = null == nN ? void 0 : (0, E.n_)(nN.connections, null == nG.error ? nG.data : void 0),
        nZ = new Set(Array.from(nK?.connectorIds ?? [], v.$)),
        nJ = (e) => nZ.has((0, v.$)(e)),
        n0 = nI(e0, nJ, nP),
        n5 = new Set(n0.map(v.$).filter((e) => !nP.has(e) && e !== n$)),
        n1 = n5.size > 0 && nD,
        n2 =
          nc && null != e0.id && nN?.installedIds.has(e0.id)
            ? nN.listings.find((e) => {
                let { id: n } = e
                return n === e0.id
              })
            : void 0,
        n7 = null == nN ? n0 : n2 && nI(n2, nJ, nP),
        n3 = nc && n1,
        n6 = n3 ? (n7 ?? []).filter((e) => n5.has((0, v.$)(e))) : []
      eZ[31] === Symbol.for("react.memo_cache_sentinel") ? ((ep = new Map()), (eZ[31] = ep)) : (ep = eZ[31])
      let [n4, n8] = (0, g.useState)(ep)
      eZ[32] !== n4 ? ((ef = Array.from(n4.values()).filter(Boolean)), (eZ[32] = n4), (eZ[33] = ef)) : (ef = eZ[33])
      let n9 = ef.length
      eZ[34] === Symbol.for("react.memo_cache_sentinel") ? ((em = new Map()), (eZ[34] = em)) : (em = eZ[34])
      let [te, tn] = (0, g.useState)(em),
        tt = (ny || nr) && null != e0.connectorId
      eZ[35] !== tt ? ((eb = { enabled: tt }), (eZ[35] = tt), (eZ[36] = eb)) : (eb = eZ[36])
      let { data: to, isLoading: tl } = (0, u._U)(F.D1, nE, eb),
        ta = nr || (ny && null != n$ && nJ(n$)),
        ti = null == n_ && !0 === nL,
        ts = nw === eJ.accountId && null != nk,
        tc = ts && !nV && nT && ti && null != nO && null == nG.error && null != nG.data
      if (eZ[37] !== ny || eZ[38] !== n_ || eZ[39] !== ts || eZ[40] !== nu || eZ[41] !== nG.error || eZ[42] !== eJ) {
        let e = ny && ts && (0, ee.oo)(nu, eJ),
          n = (n) =>
            ts &&
            (null == n ||
              (e &&
                (function (e) {
                  if (e instanceof Z.FetchError) {
                    let n = e.responseStatus ?? e.status
                    return "account_changed" !== e.errorCode && (n >= 500 || (n < 400 && "network" === e.errorKind))
                  }
                  return e instanceof TypeError || "TimeoutError" === e.name
                })(n)))
        ;((ex = n(nG.error)),
          (ev = n(n_)),
          (eZ[37] = ny),
          (eZ[38] = n_),
          (eZ[39] = ts),
          (eZ[40] = nu),
          (eZ[41] = nG.error),
          (eZ[42] = eJ),
          (eZ[43] = ex),
          (eZ[44] = ev))
      } else ((ex = eZ[43]), (ev = eZ[44]))
      let tr = ev,
        td = ny
          ? (0, E.n_)((tr ? nN?.connections : void 0) ?? { connectorIds: new Set(), items: [] }, ex ? nG.data : void 0)
          : nK,
        tu = (!ny || tc) && (!ta || !0 === to)
      eZ[45] !== nG.data ? ((ey = nG.data ?? []), (eZ[45] = nG.data), (eZ[46] = ey)) : (ey = eZ[46])
      let th = ey.filter((e) => (0, v.$)(e.connectorId) === n$ && (null == e.capability || e.canDisconnect))
      eZ[47] !== tu
        ? ((eI = (e, n) =>
            e.capability === n ||
            (null == n ? null != e.capability && e.canDisconnect : (0, E.QL)(e) && (null != e.capability || tu))),
          (eZ[47] = tu),
          (eZ[48] = eI))
        : (eI = eZ[48])
      let tg = eI
      eZ[49] !== te || eZ[50] !== tg || eZ[51] !== nX || eZ[52] !== nH
        ? ((ej = (e) => {
            if (nH && nX.linkId === e.linkId) return nX.capability
            let n = te.get(e.linkId)
            return void 0 !== n && tg(e, n) ? n : e.capability
          }),
          (eZ[49] = te),
          (eZ[50] = tg),
          (eZ[51] = nX),
          (eZ[52] = nH),
          (eZ[53] = ej))
        : (ej = eZ[53])
      let tp = ej
      eZ[54] !== tp
        ? ((eA = (e) => {
            let n = tp(e)
            return n === e.capability ? [] : [{ linkId: e.linkId, capability: n }]
          }),
          (eZ[54] = tp),
          (eZ[55] = eA))
        : (eA = eZ[55])
      let tf = th.flatMap(eA),
        tm =
          !nG.isFetching &&
          null == nG.error &&
          Array.from(te).some((e) => {
            let [n, t] = e
            return !th.some((e) => e.linkId === n && tg(e, t))
          })
      eZ[56] !== tp
        ? ((ew = (e) => !e.linkSharingBlocked && !e.requiresReauth && null != tp(e)), (eZ[56] = tp), (eZ[57] = ew))
        : (ew = eZ[57])
      let tb = th.filter(ew).length,
        tx = (e, n) => {
          let t = th.find((n) => n.linkId === e)
          tn((o) => {
            let l = new Map(o)
            return (t?.capability === n ? l.delete(e) : l.set(e, n), l)
          })
        },
        [tv, ty] = (0, g.useState)("choosing"),
        [tI, tj] = (0, g.useState)(null),
        [tA, tw] = (0, g.useState)(null)
      ;(eZ[58] !== tA ? ((ek = () => () => tA?.abort()), (eZ[58] = tA), (eZ[59] = ek)) : (ek = eZ[59]),
        (0, g.useLayoutEffect)(ek, [tA, nw, nk, eJ.accountId, eJ.dotId, eJ.serviceAccountId, n$]))
      let tk = (0, g.useRef)(!1),
        tM = (0, g.useRef)(null),
        tD = (0, g.useRef)(null),
        tC = (0, g.useRef)(null),
        tS = (0, _.I)()
      eZ[60] !== nN?.removingIds || eZ[61] !== e0.id
        ? ((eM = null != e0.id && nN?.removingIds?.has(e0.id) === !0),
          (eZ[60] = nN?.removingIds),
          (eZ[61] = e0.id),
          (eZ[62] = eM))
        : (eM = eZ[62])
      let tN = eM,
        t_ = "saving" === tv || "installing" === tv,
        tR = (e, n, t) => {
          let o = void 0 === t ? n : t
          if (null == tD.current) return
          let l = (function (e, n, t, o = t) {
            let l = V(e, n)
            return l && !!l.closest(Q) !== t ? { key: n, enabled: t, scroll: o, previousTop: K(l, e) } : null
          })(tD.current, e, n, o)
          null != l && (tC.current = l)
        }
      ;(0, g.useLayoutEffect)(() => {
        let e = tD.current,
          n = tC.current
        null != e &&
          null != n &&
          (t_ || (tC.current = null),
          (function (e, n, { isSaving: t, reduceMotion: o }) {
            let l = V(e, n.key),
              a = l?.closest(Q)
            if (!l || !!a !== n.enabled) return
            if (null != n.previousTop && l.offsetHeight) {
              let t = n.previousTop - K(l, e) || (l.offsetHeight / 3) * (n.enabled ? 1 : -1)
              if (((n.previousTop = null), a && n.scroll)) {
                let e = !(function (e) {
                  let n = e.offsetHeight
                  for (let t = e.parentElement; t; t = t.parentElement)
                    if (t.clientHeight < n && t.scrollHeight > t.clientHeight) return !1
                  return !0
                })(a)
                  ? l
                  : a
                e.scrollIntoView({ behavior: o ? "instant" : "smooth", block: e === a ? "nearest" : "center" })
              }
              o ||
                l.animate(
                  { transform: [`translateY(${t}px)`, "translateY(0)"] },
                  { duration: 300, easing: `cubic-bezier(${H.Wu.join(",")})` },
                )
            }
            let { activeElement: i, body: s } = l.ownerDocument
            t ||
              (i !== s && i !== l.closest('[role="dialog"]')) ||
              l.querySelector("button")?.focus({ preventScroll: !0 })
          })(e, n, { isSaving: t_, reduceMotion: tS }))
      })
      let tU = { ...e0, id: e0.id ?? nq.data ?? null },
        tz = (0, u._U)(
          L._d,
          ny && null != eJ.serviceAccountId && null != e6 && nT && (0, L.aU)(tU)
            ? { accountId: eJ.accountId, dotServiceAccountId: eJ.serviceAccountId, pluginId: tU.id }
            : null,
        ),
        tL = (0, q._J)(nO ?? [], tU.id, e0.connectorId),
        tO = nM && !nG.isEnabled,
        tP = null != n$ && !tO,
        t$ = tP || (tr && tL.length > 0),
        tE = ny && null == n$ ? ts && null != eJ.serviceAccountId && null == n_ && null != nO && !ta && !nV : tu
      eZ[63] !== tE ? ((eD = (e) => tE && !e.audienceDenied), (eZ[63] = tE), (eZ[64] = eD)) : (eD = eZ[64])
      let tF = eD
      eZ[65] !== ny || eZ[66] !== ns
        ? ((eC = () => {
            ny ? ty("choosing") : ns()
          }),
          (eZ[65] = ny),
          (eZ[66] = ns),
          (eZ[67] = eC))
        : (eC = eZ[67])
      let tq = eC
      eZ[68] !== tq || eZ[69] !== nl
        ? ((eS = async () => {
            ;(await nl?.(), tq())
          }),
          (eZ[68] = tq),
          (eZ[69] = nl),
          (eZ[70] = eS))
        : (eS = eZ[70])
      let tT = eS
      eZ[71] !== n1 ||
      eZ[72] !== ny ||
      eZ[73] !== tT ||
      eZ[74] !== nI ||
      eZ[75] !== nj ||
      eZ[76] !== nP ||
      eZ[77] !== e0.id ||
      eZ[78] !== nu ||
      eZ[79] !== eJ
        ? ((eN = async () => {
            if (n1) {
              ;(0, ee.ye)(nu, eJ)
              let { data: e, error: n, isFetching: t } = nu.get(F.N6, eJ),
                o = e?.listings.find((e) => e.id === e0.id),
                l = nu.get(E.Jb, eJ, { enabled: !1 }),
                a = e && (0, E.n_)(e.connections, null == l.error ? l.data : void 0),
                i = new Set(Array.from(a?.connectorIds ?? [], v.$)),
                s = (e) => i.has((0, v.$)(e))
              if (
                null != n ||
                t ||
                !e?.directConnectionsAvailable ||
                !o ||
                (!ny && !nI(o, s, nP).length) ||
                !nj(o, s, nP)
              )
                return void ty("choosing")
            }
            await tT()
          }),
          (eZ[71] = n1),
          (eZ[72] = ny),
          (eZ[73] = tT),
          (eZ[74] = nI),
          (eZ[75] = nj),
          (eZ[76] = nP),
          (eZ[77] = e0.id),
          (eZ[78] = nu),
          (eZ[79] = eJ),
          (eZ[80] = eN))
        : (eN = eZ[80])
      let tB = eN
      eZ[81] === Symbol.for("react.memo_cache_sentinel")
        ? ((e_ = (e) => ty({ saveFailure: (0, R.x)(e) })), (eZ[81] = e_))
        : (e_ = eZ[81])
      let tG = e_,
        tW = (e, n, t, o) => {
          let l = void 0 === t ? tT : t
          return tk.current
            ? Promise.resolve()
            : ((tk.current = !0),
              e9?.(!0),
              ty(e),
              Promise.resolve()
                .then(n)
                .then(l)
                .catch(void 0 === o ? tG : o)
                .finally(() => {
                  ;((tk.current = !1), e9?.(!1))
                }))
        },
        tY = (e) => {
          let n, t, o, l
          if (!ts || t_ || tk.current || !nT || nV) return
          if ("personal" === e.source) {
            let a = th.find((n) => {
              let { linkId: t } = n
              return t === e.linkId
            })
            if (null == n$ || null != nG.error || null == a || a.capability === e.capability || !tg(a, e.capability))
              return
            ;((n = a.accountLabel), (t = n$), (o = null != a.capability && a.canUpdate), (l = null != e.capability))
          } else {
            let a = tL.find((n) => {
              let { linkId: t } = n
              return t === e.linkId
            })
            if (null != n_ || null == a || !a.canManage || a.enabled === e.enabled || (e.enabled && !tF(a))) return
            ;((n = a.name), (t = (0, v.$)(a.connectorId)), (o = a.enabled), (l = e.enabled))
          }
          let a = `${e.source}:${e.linkId}`,
            i = o !== l
          i && tR(a, l)
          let s = "personal" === e.source ? "shared" : "workspace",
            c = nK?.items.some(
              (n) => (0, v.$)(n.connectorId) === t && (n.source !== s || n.linkId !== e.linkId) && (0, F.el)(n),
            ),
            r = Array.from(
              ("personal" === e.source ? nN?.connections.connectorIds : nN?.connections.directConnectorIds) ?? [],
            ).some((e) => (0, v.$)(e) === t),
            d = {
              change: e,
              connectorId: t,
              pluginId: e0.id,
              target: eJ,
              userId: nk,
              refreshFrom: null,
              connected: l || r || !0 === c,
            }
          nn?.(d)
          let u = () => {
              nn?.((n) => (n?.change === e ? null : n))
            },
            h = !1,
            g = () => {
              h = !0
              let n = "personal" === e.source ? nu.get(E.Jb, eJ, { enabled: !1 }) : nu.get(F.N6, eJ, { enabled: !1 })
              nn?.((t) => (t?.change === e ? { ...d, refreshFrom: n.dataUpdatedAt } : t))
            },
            p = () => nA() && nu.get(I.chatGptAuthenticatedUserId$) === nk && (0, ee.oo)(nu, eJ)
          tW(
            "saving",
            async () => {
              let n =
                "personal" === e.source
                  ? (0, E.VE)(nu, eJ, [e], nk, g, "background")
                  : (0, F._f)(
                      nu,
                      eJ,
                      e.linkId,
                      e.enabled,
                      () => {
                        if (!nA() || nu.get(I.chatGptAuthenticatedUserId$) !== nk)
                          throw new DOMException("Connection owner changed", "AbortError")
                        ;(0, ee.ye)(nu, eJ)
                      },
                      g,
                    )
              await n.catch((e) => {
                if (!h) throw e
              })
            },
            async () => {
              if (!p()) {
                ;(u(), tq())
                return
              }
              ;(l && !o && no?.(t), l && null != nl ? await tB() : tq())
            },
            (e) => {
              ;(h ||
                (i && tR(a, o, !1),
                u(),
                p() &&
                  !(e instanceof Error && "AbortError" === e.name) &&
                  nu
                    .get(N.Id)
                    .danger(
                      (0, R.x)(e) ??
                        nh.formatMessage(
                          {
                            id: "sharedDot.connections.change.error",
                            defaultMessage: "Couldn\u2019t update {accountName}. Try again.",
                          },
                          { accountName: n },
                        ),
                      { errorAnalytics: { toastId: "sharedDot.connections.change.error" } },
                    )),
                tq())
            },
          )
        },
        tX =
          t_ ||
          (0 === tf.length && 0 === n4.size) ||
          (te.size > 0 && (null != nG.error || nG.isLoading || null == nk)) ||
          (n4.size > 0 &&
            (null == nk ||
              null != n_ ||
              Array.from(n4).some((e) => {
                let [n, t] = e
                return !tL.some((e) => e.linkId === n && e.canManage && (!t || tF(e)) && e.enabled !== t)
              }))),
        tH =
          nS &&
          "object" == typeof tv &&
          "connectorId" in tv &&
          (tv.connectorId === e0.connectorId || (ti && n6.includes(tv.connectorId))),
        tQ =
          ts &&
          tI?.userId === nk &&
          tI.target.accountId === eJ.accountId &&
          tI.target.dotId === eJ.dotId &&
          tI.target.serviceAccountId === eJ.serviceAccountId
            ? tI
            : null,
        tV = tQ?.status === "confirming" ? tQ : null,
        tK = ny && (tH || null != tV || null != tA)
      ;(0, g.useLayoutEffect)(() => {
        if (tK && null != e4) return (e4(!0), () => e4(!1))
      }, [tK, e4])
      let tZ = (0, y.KA)({ appIds: tH && !ny ? [] : n6, hostId: h.iwv })
      if (nM && nG.isEnabled && "object" == typeof tv && "personalApp" in tv && n6.includes(tv.personalApp.id)) {
        let e,
          n,
          t,
          l = tv.personalApp
        eZ[82] !== l.id || eZ[83] !== l.name
          ? ((e = { id: null, connectorId: l.id, displayName: l.name }),
            (eZ[82] = l.id),
            (eZ[83] = l.name),
            (eZ[84] = e))
          : (e = eZ[84])
        let a = null == nl ? void 0 : tB
        return (
          eZ[85] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = () => ty("choosing")), (eZ[85] = n))
            : (n = eZ[85]),
          eZ[86] !== no || eZ[87] !== e || eZ[88] !== a || eZ[89] !== eJ
            ? ((t = (0, o.jsx)(ei, { target: eJ, plugin: e, onConnectionAdded: no, onConnected: a, onClose: n })),
              (eZ[86] = no),
              (eZ[87] = e),
              (eZ[88] = a),
              (eZ[89] = eJ),
              (eZ[90] = t))
            : (t = eZ[90]),
          t
        )
      }
      let tJ = null
      if (tH) {
        let e,
          n,
          t,
          l = n6.includes(tv.connectorId),
          a = new Set(nZ)
        a.add((0, v.$)(tv.connectorId))
        let i = !l || (null != n2 && nj(n2, (e) => a.has((0, v.$)(e)), nP)),
          s = async () => {
            ;(no?.((0, v.$)(tv.connectorId)), l && null != nl ? await tB() : await nl?.())
          }
        ;(eZ[91] !== ni || eZ[92] !== i
          ? ((e = ni && !i ? { pluginId: ni.pluginId } : ni), (eZ[91] = ni), (eZ[92] = i), (eZ[93] = e))
          : (e = eZ[93]),
          eZ[94] !== na || eZ[95] !== i
            ? ((n = null == na || i ? na : { ...na, successState: na.failureState }),
              (eZ[94] = na),
              (eZ[95] = i),
              (eZ[96] = n))
            : (n = eZ[96]))
        let c =
          l || ny
            ? () => {
                ;(ty("choosing"), ny && requestAnimationFrame(() => nf.current?.focus({ preventScroll: !0 })))
              }
            : ns
        if (
          (eZ[97] !== tv.connectorId || eZ[98] !== s || eZ[99] !== e || eZ[100] !== n || eZ[101] !== c || eZ[102] !== eJ
            ? ((t = (0, o.jsx)(J.i, {
                target: eJ,
                connectorId: tv.connectorId,
                onConnected: s,
                chatSetup: e,
                oauthReturnState: n,
                onClose: c,
              })),
              (eZ[97] = tv.connectorId),
              (eZ[98] = s),
              (eZ[99] = e),
              (eZ[100] = n),
              (eZ[101] = c),
              (eZ[102] = eJ),
              (eZ[103] = t))
            : (t = eZ[103]),
          (tJ = t),
          !ny)
        )
          return tJ
      }
      let t0 = te.size > 0 || n4.size > 0,
        t5 = nS && tu && null != e0.connectorId,
        t1 = !nc && null == e0.connectorId && null != e0.id
      eZ[104] !== nN || eZ[105] !== e0.id
        ? ((eR = null != e0.id && nN?.dotInstalledIds.has(e0.id) === !0 && nN.workspaceInstalledIds.has(e0.id)),
          (eZ[104] = nN),
          (eZ[105] = e0.id),
          (eZ[106] = eR))
        : (eR = eZ[106])
      let t2 = eR
      eZ[107] !== nN || eZ[108] !== ny || eZ[109] !== nc || eZ[110] !== e0.connectorId || eZ[111] !== e0.id
        ? ((eU =
            ny &&
            nc &&
            null == e0.connectorId &&
            null != e0.id &&
            nN?.uninstallableIds?.has(e0.id) === !0 &&
            !nN.workspaceInstalledIds.has(e0.id)),
          (eZ[107] = nN),
          (eZ[108] = ny),
          (eZ[109] = nc),
          (eZ[110] = e0.connectorId),
          (eZ[111] = e0.id),
          (eZ[112] = eU))
        : (eU = eZ[112])
      let t7 = eU,
        t3 = () => {
          if (null != e0.connectorId) (!ny || t5) && ty({ connectorId: e0.connectorId })
          else if (null != e0.id) {
            let e = e0.id,
              n = nu.get(F.oY),
              t = () => {
                if (!nA() || nu.get(F.oY) !== n) throw new DOMException("Shared Dot setup changed", "AbortError")
                null != eJ.serviceAccountId && (0, ee.ye)(nu, eJ)
              }
            tW(
              "installing",
              async () => {
                ;(ny && nu.query.getData(F.N6, eJ)?.installedIds.has(e)) ||
                  (await (0, F.Vt)(nu, { ...eJ, pluginId: e }, ny || n1 ? t : void 0))
              },
              () => (n1 && t(), tB()),
            )
          }
        }
      eZ[113] !== t7 || eZ[114] !== e0 || eZ[115] !== nu || eZ[116] !== eJ || eZ[117] !== nk
        ? ((ez = () => {
            t7 && !tk.current && (ty("choosing"), (0, ee.eT)(nu, eJ, e0, nk, () => (0, ee.ye)(nu, eJ)))
          }),
          (eZ[113] = t7),
          (eZ[114] = e0),
          (eZ[115] = nu),
          (eZ[116] = eJ),
          (eZ[117] = nk),
          (eZ[118] = ez))
        : (ez = eZ[118])
      let t6 = ez,
        t4 = n6.length > 0,
        t8 = t4 && (tZ.isError || (!tZ.isPending && tZ.data?.length !== n6.length)),
        t9 = t4
          ? (0, o.jsx)(et, {
              apps: tZ,
              connections: td,
              metadataUnavailable: t8,
              inventoryUnavailable: ny ? !tc : null != n_ || !1 === nL,
              disabled: t_ || t0 || nU || tO || !0 !== nL,
              presentation: e2,
              onRetryInventory: () => void nz(),
              onManage: e3,
              onConnect: (e) => {
                null != e3 ? e3(e) : nM ? ty({ personalApp: e }) : ty({ connectorId: e.id })
              },
            })
          : null,
        oe = null
      if ("object" == typeof tv && "saveFailure" in tv) {
        let e, n
        ;(eZ[119] !== tv.saveFailure
          ? ((e =
              tv.saveFailure ??
              (0, o.jsx)(m.A, {
                id: "sharedDot.profile.connectionChangesSaveError",
                defaultMessage: "Couldn\u2019t save all connection changes. Try again.",
              })),
            (eZ[119] = tv.saveFailure),
            (eZ[120] = e))
          : (e = eZ[120]),
          eZ[121] !== e
            ? ((n = (0, o.jsx)(A.l, { type: "error", content: e })), (eZ[121] = e), (eZ[122] = n))
            : (n = eZ[122]),
          (oe = n))
      }
      let on = (null != nN && null == nN.workspaceConnections) || (!t_ && nQ),
        ot = !1 === nL,
        oo = null != nG.error || (!t_ && nH),
        ol = nF && null != nq.error
      eZ[123] !== ny || eZ[124] !== oo || eZ[125] !== nG
        ? ((eL =
            !ny && oo
              ? (0, o.jsx)(A.l, {
                  type: "error",
                  content: (0, o.jsx)(m.A, { ...eg.personalInventoryError }),
                  primaryCtaText: (0, o.jsx)(m.A, {
                    id: "sharedDot.profile.linkSharing.refreshAccounts",
                    defaultMessage: "Refresh accounts",
                  }),
                  onPrimaryCtaClick: () => void nG.refetch(),
                })
              : null),
          (eZ[123] = ny),
          (eZ[124] = oo),
          (eZ[125] = nG),
          (eZ[126] = eL))
        : (eL = eZ[126])
      let oa = eL
      if (
        eZ[127] !== n3 ||
        eZ[128] !== nq ||
        eZ[129] !== ot ||
        eZ[130] !== ny ||
        eZ[131] !== n_ ||
        eZ[132] !== nd ||
        eZ[133] !== nU ||
        eZ[134] !== t_ ||
        eZ[135] !== ng ||
        eZ[136] !== oo ||
        eZ[137] !== ol ||
        eZ[138] !== nz ||
        eZ[139] !== tZ ||
        eZ[140] !== t8 ||
        eZ[141] !== nW ||
        eZ[142] !== nG ||
        eZ[143] !== t$ ||
        eZ[144] !== on
      ) {
        let e = []
        if (ny && (t$ || n3)) {
          let n = (function ({ failed: e, directInventoryUnavailable: n, workspaceInventoryUnavailable: t }) {
            return e || (n && t)
              ? (0, o.jsx)(m.A, {
                  id: "sharedDot.connections.inventory.error",
                  defaultMessage: "Couldn\u2019t load connections for this {dot}.",
                  values: { dot: "dot" },
                })
              : n
                ? (0, o.jsx)(m.A, {
                    id: "sharedDot.connections.directInventory.error",
                    defaultMessage: "Couldn\u2019t load accounts connected to this {dot}",
                    values: { dot: "dot" },
                  })
                : t
                  ? (0, o.jsx)(m.A, { ...eg.workspaceInventoryError })
                  : null
          })({ failed: null != n_, directInventoryUnavailable: ot, workspaceInventoryUnavailable: on })
          if (null != n && !nd) {
            let t
            ;(eZ[146] !== nz ? ((t = () => nz({ cancelRefetch: !1 })), (eZ[146] = nz), (eZ[147] = t)) : (t = eZ[147]),
              e.push({ message: n, retrying: nU, retry: t }))
          }
          if (oo) {
            let n, t
            ;(eZ[148] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, o.jsx)(m.A, { ...eg.personalInventoryError })), (eZ[148] = n))
              : (n = eZ[148]),
              eZ[149] !== nG
                ? ((t = () => nG.refetch({ cancelRefetch: !1 })), (eZ[149] = nG), (eZ[150] = t))
                : (t = eZ[150]),
              e.push({ message: n, retrying: nG.isFetching, retry: t }))
          }
          if (ol) {
            let n, t
            ;(eZ[151] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, o.jsx)(m.A, {
                  id: "sharedDot.connections.pluginLookup.error",
                  defaultMessage: "Couldn\u2019t load this plugin",
                })),
                (eZ[151] = n))
              : (n = eZ[151]),
              eZ[152] !== nq
                ? ((t = () => nq.refetch({ cancelRefetch: !1 })), (eZ[152] = nq), (eZ[153] = t))
                : (t = eZ[153]),
              e.push({ message: n, retrying: nq.isFetching, retry: t }))
          }
          if (t8) {
            let n
            ;(eZ[154] !== tZ.data?.length
              ? ((n = tZ.data?.length
                  ? (0, o.jsx)(m.A, {
                      id: "sharedDot.connections.requiredAppsMetadataPartial",
                      defaultMessage: "Couldn\u2019t load all required apps.",
                    })
                  : (0, o.jsx)(m.A, {
                      id: "sharedDot.connections.requiredAppsMetadataError",
                      defaultMessage: "Couldn\u2019t load required apps.",
                    })),
                (eZ[154] = tZ.data?.length),
                (eZ[155] = n))
              : (n = eZ[155]),
              e.push({ message: n, retrying: tZ.isFetching, retry: tZ.refetch }))
          }
        }
        ;((eO = (function ({
          failedReads: e,
          retryingReadStatus: n,
          setRetryingReadStatus: t,
          ownershipId: l,
          isSaving: a,
        }) {
          let i = e[0]?.message
          e.length > 1 &&
            (i = (0, o.jsx)(m.A, {
              id: "sharedDot.connections.inventory.partialFailure",
              defaultMessage: "Couldn\u2019t load all connections.",
            }))
          let s = n ?? i,
            c = `${l}-read-status`
          return null == s
            ? null
            : (0, o.jsx)(G.ic, {
                label: (0, o.jsx)("span", { id: c, role: "status", className: "text-secondary", children: s }),
                size: "compact",
                inset: !1,
                controlSizing: "content",
                control: (0, o.jsx)(w.$, {
                  type: "button",
                  color: "secondary",
                  size: "toolbar",
                  "aria-describedby": c,
                  disabled: a,
                  loading: null != n || e.some(({ retrying: e }) => e),
                  onClick: () => {
                    ;(t(s), Promise.allSettled(e.map(({ retry: e }) => e())).then(() => t(null)))
                  },
                  children: (0, o.jsx)(m.A, { id: "sharedDot.connections.retryRead", defaultMessage: "Try again" }),
                }),
              })
        })({ failedReads: e, retryingReadStatus: nW, setRetryingReadStatus: nY, ownershipId: ng, isSaving: t_ })),
          (eZ[127] = n3),
          (eZ[128] = nq),
          (eZ[129] = ot),
          (eZ[130] = ny),
          (eZ[131] = n_),
          (eZ[132] = nd),
          (eZ[133] = nU),
          (eZ[134] = t_),
          (eZ[135] = ng),
          (eZ[136] = oo),
          (eZ[137] = ol),
          (eZ[138] = nz),
          (eZ[139] = tZ),
          (eZ[140] = t8),
          (eZ[141] = nW),
          (eZ[142] = nG),
          (eZ[143] = t$),
          (eZ[144] = on),
          (eZ[145] = eO))
      } else eO = eZ[145]
      let oi = eO
      eZ[156] !== tm
        ? ((eP = tm
            ? (0, o.jsx)(B.X.Footer, {
                children: (0, o.jsx)(m.A, {
                  id: "sharedDot.profile.unavailableSharingChanges",
                  defaultMessage: "Some accounts are no longer available. Only the remaining changes can be saved.",
                }),
              })
            : null),
          (eZ[156] = tm),
          (eZ[157] = eP))
        : (eP = eZ[157])
      let os = eP
      eZ[158] !== n1 || eZ[159] !== nc || eZ[160] !== e0.connectorId || eZ[161] !== tb || eZ[162] !== n9
        ? ((e$ =
            tb > 0 || n9 > 0 || (!nc && n1 && null == e0.connectorId)
              ? (0, o.jsx)(U.Y, { multipleAccounts: tb + n9 > 1 })
              : null),
          (eZ[158] = n1),
          (eZ[159] = nc),
          (eZ[160] = e0.connectorId),
          (eZ[161] = tb),
          (eZ[162] = n9),
          (eZ[163] = e$))
        : (e$ = eZ[163])
      let oc = e$,
        or = "saving" === tv
      ;(eZ[164] === Symbol.for("react.memo_cache_sentinel")
        ? ((eE = (0, o.jsx)(m.A, { id: "sharedDot.profile.saveConnection", defaultMessage: "Save changes" })),
          (eZ[164] = eE))
        : (eE = eZ[164]),
        eZ[165] !== tX || eZ[166] !== or
          ? ((eF = (0, o.jsx)(w.$, { color: "primary", disabled: tX, loading: or, type: "submit", children: eE })),
            (eZ[165] = tX),
            (eZ[166] = or),
            (eZ[167] = eF))
          : (eF = eZ[167]))
      let od = eF
      eZ[168] !== nX || eZ[169] !== nQ
        ? ((eq = (e) => (nQ && nX.linkId === e.linkId ? nX.enabled : e.enabled)),
          (eZ[168] = nX),
          (eZ[169] = nQ),
          (eZ[170] = eq))
        : (eq = eZ[170])
      let ou = eq
      eZ[171] !== nX || eZ[172] !== nH
        ? ((eT = (e) => (nH && nX.linkId === e.linkId ? null != nX.capability : null != e.capability && e.canUpdate)),
          (eZ[171] = nX),
          (eZ[172] = nH),
          (eZ[173] = eT))
        : (eT = eZ[173])
      let oh = eT,
        og = (e) => {
          let n = `workspace:${e.linkId}`,
            t = n4.get(e.linkId) ?? ou(e),
            l = (0, o.jsx)(
              O.x,
              {
                accountLabel:
                  e.name ||
                  nh.formatMessage({ id: "workspace-shared-links.unnamed", defaultMessage: "Unnamed connection" }),
                ownershipDescriptionId: ny ? nv.workspace.id : void 0,
                description: e.description ?? e.ownerName,
                connectorId: e.connectorId,
                connectorName: e.connectorName,
                logoUrl: e0.logoPath,
                icon: ny
                  ? (0, o.jsx)(eh, {
                      source: "workspace",
                      label: nv.workspace.label,
                      connectorId: e.connectorId,
                      connectorName: e.connectorName,
                      logoUrl: e0.logoPath,
                    })
                  : void 0,
                checked: t,
                disabledReason:
                  t || e.enabled || !e.audienceDenied
                    ? void 0
                    : nh.formatMessage(
                        {
                          id: "sharedDot.connections.workspaceAudienceDenied",
                          defaultMessage: "Not everyone this {dot} is shared with has access to this connection.",
                        },
                        { dot: "dot" },
                      ),
                disabled: (!t && !e.enabled && !tF(e)) || !e.canManage || (ny && (null != n_ || !nT)) || t_ || nV,
                onToggle: (n) => {
                  if (ny) return void tY({ source: "workspace", linkId: e.linkId, enabled: n })
                  let t = n && !e.enabled
                  n8((o) => {
                    let l = new Map(o)
                    if (n === e.enabled) l.delete(e.linkId)
                    else {
                      if (t) for (let [e, n] of l) n && l.delete(e)
                      l.set(e.linkId, n)
                    }
                    return l
                  })
                },
              },
              n,
            )
          return ny ? (0, o.jsx)("div", { "data-connection-key": n, children: l }, n) : l
        },
        op = (e) => {
          let n = e.requiresReauth && !e.linkSharingBlocked && (null == e.capability || null != tp(e)),
            t =
              ny && null != e.capability && !e.canUpdate && null != tp(e)
                ? (0, o.jsx)(m.A, {
                    id: "sharedDot.connections.personalUnavailable",
                    defaultMessage: "Connection unavailable",
                  })
                : void 0,
            l = `personal:${e.linkId}`,
            a = (0, o.jsx)(
              O.x,
              {
                connectorId: n$ ?? e.connectorId,
                connectorName: e0.displayName,
                accountLabel: e.accountLabel,
                showConnectorName: !ny,
                ownershipDescriptionId: ny ? nv.personal.id : void 0,
                description: t,
                logoUrl: e0.logoPath,
                icon: ny
                  ? (0, o.jsx)(eh, {
                      source: "personal",
                      label: nv.personal.label,
                      connectorId: n$ ?? e.connectorId,
                      connectorName: e0.displayName,
                      logoUrl: e0.logoPath,
                    })
                  : void 0,
                capability: tp(e),
                linkSharingBlocked: e.linkSharingBlocked,
                hasSavedGrant: null != e.capability,
                onReconnect: n
                  ? () =>
                      ((e) => {
                        if (!ts || null != tA) return
                        let n = new AbortController(),
                          t = () =>
                            !n.signal.aborted && (0, I.MI)(nu, { accountId: nw, userId: nk }) && (0, ee.oo)(nu, eJ)
                        t() &&
                          (tw(n),
                          (0, x.requestMcpConnectSheet)(nu, {
                            connectorId: e.connectorId,
                            hostId: h.iwv,
                            productSku: "CODEX",
                            oauthReferrer: "dot_shared_connections",
                            oauthPresentation: "popup",
                            payload: {
                              requireAuth: !0,
                              authReason: "reauthentication_required",
                              reauthLinkId: e.linkId,
                            },
                            signal: n.signal,
                            beforeConnect: () => Promise.resolve(t()),
                          })
                            .then(async (n) => {
                              if (t() && (n.didConnect || null != n.error)) {
                                if (!n.didConnect || n.linkId !== e.linkId)
                                  throw Error("Could not confirm reconnection of the requested account")
                                ;(te.has(e.linkId) && tx(e.linkId, e.capability), await (0, E.Gq)(nu, eJ.accountId, nk))
                              }
                            })
                            .catch(() => {
                              t() &&
                                nu
                                  .get(N.Id)
                                  .danger(
                                    nh.formatMessage({
                                      id: "sharedDot.connections.reconnect.error",
                                      defaultMessage: "Couldn\u2019t reconnect this account. Try again.",
                                    }),
                                    { errorAnalytics: { toastId: "sharedDot.connections.reconnect.error" } },
                                  )
                            })
                            .finally(() => tw(null)))
                      })(e)
                  : void 0,
                saving: t_ && nH && nX.linkId === e.linkId,
                disabled:
                  t_ || nV || (ny && (!nT || null != nG.error)) || null != tA || (!n && !tu && null == e.capability),
                canChoose: (n) => tg(e, n),
                onChange: (n) => {
                  ny ? tY({ source: "personal", linkId: e.linkId, capability: n }) : tx(e.linkId, n)
                },
              },
              l,
            )
          return ny ? (0, o.jsx)("div", { "data-connection-key": l, children: a }, l) : a
        },
        of = ex ? th : [],
        [om, ob] = d()(of, ed),
        ox =
          om.length > 0 &&
          (0, o.jsxs)(B.X, {
            children: [
              (0, o.jsx)(B.X.Header, {
                title: (0, o.jsx)(m.A, {
                  id: "sharedDot.connections.needsAttention",
                  defaultMessage: "Needs attention",
                }),
                size: "compact",
                spacing: "compact",
              }),
              (0, o.jsx)(W.t, { variant: "rows", contentOverflow: "visible", children: om.map(op) }),
            ],
          }),
        ov = ny ? eg.addPlugin : eg.addWithoutConnection
      null != e0.connectorId ? (ov = eg.connect) : n1 && (ov = eg.installWithRequiredApps)
      let oy =
          !ny && (t5 || t1)
            ? (0, o.jsxs)(w.$, {
                type: "button",
                color: "ghost",
                size: "toolbar",
                loading: "installing" === tv,
                disabled: t_ || tN || t0,
                onClick: t3,
                children: [(0, o.jsx)(C.xFs, {}), (0, o.jsx)(m.A, { ...ov })],
              })
            : null,
        oI = t7 || t2,
        oj = t7 ? t6 : t3,
        oA = null,
        ow = (e0.servicePlugin ?? e0.installedPlugin?.servicePlugin)?.release,
        ok = t$ && !n1 && ow?.skills?.length === 0 && !ow.mcp_servers?.length
      if (ny && ((t1 && !ok) || oI)) {
        let e, n
        eZ[174] !== ov || eZ[175] !== nh || eZ[176] !== e0.displayName || eZ[177] !== oI
          ? ((e = nh.formatMessage(oI ? eg.removePlugin : ov, { pluginName: e0.displayName })),
            (eZ[174] = ov),
            (eZ[175] = nh),
            (eZ[176] = e0.displayName),
            (eZ[177] = oI),
            (eZ[178] = e))
          : (e = eZ[178])
        let t = e,
          l = (0, o.jsx)(w.$, {
            type: "button",
            color: oI ? "secondary" : "primary",
            size: "catalogAction",
            className: "w-full justify-center",
            disabled: t2 || t_ || tN || null != n_,
            "aria-hidden": t2 || void 0,
            loading: t_ && !t2,
            onClick: t2 ? void 0 : oj,
            children: t,
          }),
          i = l
        if (t2) {
          let e, n
          eZ[179] !== nh
            ? ((e = nh.formatMessage(
                {
                  id: "sharedDot.connections.pluginAction.workspaceDefault",
                  defaultMessage:
                    "Your workspace installs this plugin by default. You can\u2019t remove it from this {dot}.",
                },
                { dot: "dot" },
              )),
              (eZ[179] = nh),
              (eZ[180] = e))
            : (e = eZ[180])
          let s = e
          ;(eZ[181] !== np || eZ[182] !== s
            ? ((n = (0, o.jsx)("span", { hidden: !0, id: np, children: s })),
              (eZ[181] = np),
              (eZ[182] = s),
              (eZ[183] = n))
            : (n = eZ[183]),
            (i = (0, o.jsx)(a.m, {
              content: s,
              children: (0, o.jsxs)("span", {
                role: "button",
                "aria-describedby": np,
                "aria-disabled": "true",
                "aria-label": t,
                tabIndex: 0,
                className:
                  "flex w-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&>button]:pointer-events-none",
                children: [l, n],
              }),
            })))
        }
        ;(eZ[184] !== i
          ? ((n = (0, o.jsx)("div", { className: "-mx-5 flex border-t border-subtle px-5 pt-3", children: i })),
            (eZ[184] = i),
            (eZ[185] = n))
          : (n = eZ[185]),
          (oA = n))
      }
      if (ny) {
        let e,
          n,
          t,
          l,
          a,
          i,
          s,
          c = nR || nG.isLoading || tl || (nF && nq.isLoading) || (null != t9 && tZ.isPending)
        if ((t$ || null != t9) && c && !t_ && !tH && null == nW) {
          let e
          return (
            eZ[186] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, o.jsx)(X.p, {})), (eZ[186] = e))
              : (e = eZ[186]),
            e
          )
        }
        let r = tr ? tL : [],
          d = ob.filter(oh)
        eZ[187] !== oh ? ((e = (e) => !oh(e)), (eZ[187] = oh), (eZ[188] = e)) : (e = eZ[188])
        let u = ob.filter(e),
          h = r.filter(ou)
        eZ[189] !== ou ? ((n = (e) => !ou(e)), (eZ[189] = ou), (eZ[190] = n)) : (n = eZ[190])
        let g = r.filter(n),
          f =
            td?.items.filter(
              (e) =>
                null != n$ &&
                (0, v.$)(e.connectorId) === n$ &&
                (0, F.Yz)(e0, e) &&
                ("direct" === e.source || ("shared" === e.source && !of.some((n) => n.linkId === e.linkId))),
            ) ?? [],
          b = er,
          x = f.filter(b)
        eZ[191] === Symbol.for("react.memo_cache_sentinel") ? ((t = (e) => !b(e)), (eZ[191] = t)) : (t = eZ[191])
        let y = f.filter(t),
          I = d.length > 0 || h.length > 0 || y.length > 0,
          j = u.length > 0 || g.length > 0 || x.length > 0
        eZ[192] !== tV?.linkId
          ? ((l = (e) => "direct" === e.source && e.linkId === tV?.linkId), (eZ[192] = tV?.linkId), (eZ[193] = l))
          : (l = eZ[193])
        let A = f.find(l),
          D = nT && ti && null != tV && A?.source === "direct" && A.removable && !t_ && !t0,
          C = (e) => {
            let n,
              t = "direct" === e.source,
              l = t ? nv.direct : nv.personal,
              a = t && tQ?.linkId === e.linkId ? tQ.status : void 0
            return (
              "failed" === a
                ? (n = (0, o.jsx)("span", {
                    role: "alert",
                    className: "text-danger",
                    children: (0, o.jsx)(m.A, {
                      id: "sharedDot.connections.disconnectDirectError",
                      defaultMessage: "Couldn\u2019t disconnect this account.",
                    }),
                  }))
                : b(e) &&
                  (n = (0, o.jsx)(m.A, {
                    id: "sharedDot.connections.directUnavailable",
                    defaultMessage: "Connection unavailable",
                  })),
              (0, o.jsx)(
                G.ic,
                {
                  label: e.accountLabel,
                  description: n,
                  icon: (0, o.jsx)(eh, {
                    source: t ? "direct" : "personal",
                    label: l.label,
                    connectorId: e.connectorId,
                    connectorName: e.displayName,
                    logoUrl: e0.logoPath,
                  }),
                  size: "compact",
                  inset: !1,
                  controlSizing: "content",
                  control:
                    t && e.removable
                      ? (0, o.jsx)(w.$, {
                          type: "button",
                          color: "ghostSecondary",
                          size: "toolbar",
                          disabled: !nT || !ti || t_ || t0 || null == nk,
                          loading: "disconnecting" === a,
                          "aria-busy": "disconnecting" === a || void 0,
                          "aria-label": nh.formatMessage(
                            {
                              id: "sharedDot.connections.disconnectDirectLabel",
                              defaultMessage: "Disconnect {accountName}",
                            },
                            { accountName: e.accountLabel },
                          ),
                          "aria-describedby": l.id,
                          onClick: (n) => {
                            null != nk &&
                              ((tM.current = n.currentTarget),
                              tj({
                                linkId: e.linkId,
                                accountLabel: e.accountLabel,
                                userId: nk,
                                target: eJ,
                                status: "confirming",
                              }))
                          },
                          children: (0, o.jsx)(m.A, {
                            id: "sharedDot.connections.disconnectDirect",
                            defaultMessage: "Disconnect",
                          }),
                        })
                      : null,
                },
                `${e.source}:${e.linkId}`,
              )
            )
          }
        eZ[194] !== nv ? ((a = Object.values(nv).map(ec)), (eZ[194] = nv), (eZ[195] = a)) : (a = eZ[195])
        let S =
            nM && tP
              ? (0, o.jsx)(z.Y2, {
                  accountId: eJ.accountId,
                  source: "personal",
                  plugin: tU,
                  disabled: t_ || !nT,
                  onRefresh: () => void nG.refetch(),
                  children: nC,
                })
              : nC,
          N = t$
            ? (0, o.jsxs)(o.Fragment, {
                children: [
                  ox,
                  I &&
                    (0, o.jsx)("div", {
                      "data-active-connections": !0,
                      children: (0, o.jsxs)(B.X, {
                        children: [
                          (0, o.jsx)(B.X.Header, {
                            title: (0, o.jsx)(m.A, {
                              id: "sharedDot.connections.inUse",
                              defaultMessage: "In use by {hasName, select, true {{name}} other {this {dot}}}",
                              values: { hasName: String(!!e8), name: e8 ?? "", dot: "dot" },
                            }),
                            size: "compact",
                            spacing: "compact",
                          }),
                          (0, o.jsxs)(W.t, {
                            variant: "rows",
                            contentOverflow: "visible",
                            children: [d.map(op), h.map(og), y.map(C)],
                          }),
                        ],
                      }),
                    }),
                  (0, o.jsxs)(B.X, {
                    children: [
                      (0, o.jsx)(B.X.Header, {
                        title: (0, o.jsx)(m.A, {
                          id: "sharedDot.connections.available",
                          defaultMessage: "Available connections",
                        }),
                        actions: (0, o.jsx)(z.np, {
                          accountId: eJ.accountId,
                          hasPendingRequest: tz,
                          plugin: tU,
                          triggerRef: nf,
                          onOpenRequest: nT ? e6 : void 0,
                          disabled: t_,
                          onConnect: t5 && !t0 ? t3 : void 0,
                        }),
                        size: "compact",
                        spacing: "compact",
                      }),
                      j &&
                        (0, o.jsxs)(W.t, {
                          variant: "rows",
                          contentOverflow: "visible",
                          children: [u.map(op), g.map(og), x.map(C)],
                        }),
                      oi,
                      !j &&
                        null == oi &&
                        !c &&
                        tc &&
                        (0, o.jsx)(B.X.Footer, {
                          children: I
                            ? (0, o.jsx)(m.A, {
                                id: "sharedDot.connections.noOtherAvailable",
                                defaultMessage: "No other connections available",
                              })
                            : (0, o.jsx)(m.A, {
                                id: "sharedDot.connections.noneAvailable",
                                defaultMessage: "No connections available",
                              }),
                        }),
                    ],
                  }),
                ],
              })
            : oi
        eZ[196] !== e7 || eZ[197] !== oA
          ? ((i = null != e7 && (0, p.createPortal)(oA, e7)), (eZ[196] = e7), (eZ[197] = oA), (eZ[198] = i))
          : (i = eZ[198])
        let _ =
          null != tV &&
          (0, o.jsx)(k.lG, {
            open: !0,
            variant: "confirmation",
            size: "compact",
            onOpenChange: (e) => {
              e || tj(es)
            },
            contentProps: {
              onCloseAutoFocus: (e) => {
                ;(e.preventDefault(), tM.current?.focus())
              },
            },
            children: (0, o.jsxs)(M.R4, {
              as: "form",
              variant: "confirmation",
              onSubmit: (e) => {
                if ((e.preventDefault(), e.stopPropagation(), !D || tk.current)) return
                let { target: n, userId: t } = tV
                ;(tj({ ...tV, status: "disconnecting" }),
                  tW(
                    "saving",
                    () => (
                      (0, ee.ye)(nu, n),
                      (0, F.ye)(nu, n, A, t).catch(async (e) => {
                        throw ((e instanceof Error && "AbortError" === e.name) || (await nz({ cancelRefetch: !1 })), e)
                      })
                    ),
                    () => {
                      ;(tj(null), tq())
                    },
                    (e) => {
                      ;(tj(e instanceof Error && "AbortError" === e.name ? null : { ...tV, status: "failed" }), tq())
                    },
                  ))
              },
              children: [
                (0, o.jsx)(k.L3, {
                  variant: "confirmation",
                  children: (0, o.jsx)(m.A, {
                    id: "sharedDot.connections.disconnectDirectTitle",
                    defaultMessage: "Disconnect account?",
                  }),
                }),
                (0, o.jsx)(k.rr, {
                  children: (0, o.jsx)(m.A, {
                    id: "sharedDot.connections.disconnectDirectDescription",
                    defaultMessage: "This {dot} will lose access to {accountName}.",
                    values: { dot: "dot", accountName: tV.accountLabel },
                  }),
                }),
                (0, o.jsxs)(M.Es, {
                  children: [
                    (0, o.jsx)(w.$, {
                      type: "button",
                      color: "secondary",
                      onClick: () => tj(null),
                      children: (0, o.jsx)(m.A, {
                        id: "sharedDot.connections.disconnectDirectCancel",
                        defaultMessage: "Cancel",
                      }),
                    }),
                    (0, o.jsx)(w.$, {
                      type: "submit",
                      color: "danger",
                      disabled: !D,
                      children: (0, o.jsx)(m.A, {
                        id: "sharedDot.connections.disconnectDirectConfirm",
                        defaultMessage: "Disconnect",
                      }),
                    }),
                  ],
                }),
              ],
            }),
          })
        return (
          eZ[199] !== tJ ||
          eZ[200] !== tD ||
          eZ[201] !== t9 ||
          eZ[202] !== oe ||
          eZ[203] !== a ||
          eZ[204] !== S ||
          eZ[205] !== N ||
          eZ[206] !== i ||
          eZ[207] !== _
            ? ((s = (0, o.jsxs)("div", {
                ref: tD,
                className: "flex flex-col gap-6",
                children: [a, oe, S, t9, N, i, tJ, _],
              })),
              (eZ[199] = tJ),
              (eZ[200] = tD),
              (eZ[201] = t9),
              (eZ[202] = oe),
              (eZ[203] = a),
              (eZ[204] = S),
              (eZ[205] = N),
              (eZ[206] = i),
              (eZ[207] = _),
              (eZ[208] = s))
            : (s = eZ[208]),
          s
        )
      }
      return (
        eZ[209] !== t_ || eZ[210] !== ns || eZ[211] !== tA
          ? ((eB = (e) => {
              e || t_ || null != tA || ns()
            }),
            (eZ[209] = t_),
            (eZ[210] = ns),
            (eZ[211] = tA),
            (eZ[212] = eB))
          : (eB = eZ[212]),
        eZ[213] !== e8 || eZ[214] !== e0.displayName
          ? ((eG = (0, o.jsx)(M.OO, {
              children: (0, o.jsx)(M.c7, {
                titleSize: "base",
                subtitleSize: "sm",
                title: (0, o.jsx)(k.L3, {
                  className: "wrap-anywhere",
                  children: e8
                    ? (0, o.jsx)(m.A, {
                        id: "sharedDot.connections.namedPluginTitle",
                        defaultMessage: "{pluginName} connections for {dotName}",
                        values: { pluginName: e0.displayName, dotName: e8 },
                      })
                    : (0, o.jsx)(m.A, {
                        id: "sharedDot.connections.pluginTitle",
                        defaultMessage: "{pluginName} connections",
                        values: { pluginName: e0.displayName },
                      }),
                }),
              }),
            })),
            (eZ[213] = e8),
            (eZ[214] = e0.displayName),
            (eZ[215] = eG))
          : (eG = eZ[215]),
        eZ[216] !== t9
          ? ((eW = null != t9 && (0, o.jsx)(M.OO, { children: t9 })), (eZ[216] = t9), (eZ[217] = eW))
          : (eW = eZ[217]),
        eZ[218] !== ox || eZ[219] !== tP
          ? ((eY = tP && ox && (0, o.jsx)(M.OO, { children: ox })), (eZ[218] = ox), (eZ[219] = tP), (eZ[220] = eY))
          : (eY = eZ[220]),
        eZ[221] !== oy
          ? ((eX = null != oy && (0, o.jsx)(M.OO, { children: oy })), (eZ[221] = oy), (eZ[222] = eX))
          : (eX = eZ[222]),
        eZ[223] !== oc
          ? ((eH = null != oc && (0, o.jsx)(M.OO, { children: oc })), (eZ[223] = oc), (eZ[224] = eH))
          : (eH = eZ[224]),
        eZ[225] === Symbol.for("react.memo_cache_sentinel")
          ? ((eQ = (0, o.jsx)(m.A, { id: "sharedDot.profile.cancelConnection", defaultMessage: "Cancel" })),
            (eZ[225] = eQ))
          : (eQ = eZ[225]),
        eZ[226] !== t_ || eZ[227] !== ns
          ? ((eV = (0, o.jsx)(w.$, { type: "button", color: "secondary", disabled: t_, onClick: ns, children: eQ })),
            (eZ[226] = t_),
            (eZ[227] = ns),
            (eZ[228] = eV))
          : (eV = eZ[228]),
        eZ[229] !== od || eZ[230] !== eV
          ? ((eK = (0, o.jsxs)(M.Es, { children: [eV, od] })), (eZ[229] = od), (eZ[230] = eV), (eZ[231] = eK))
          : (eK = eZ[231]),
        (0, o.jsx)(k.lG, {
          open: !0,
          onOpenChange: eB,
          widthHint: 480,
          autoFocusCloseButton: !0,
          showDialogClose: !t_ && null == tA,
          shouldIgnoreClickOutside: t_ || null != tA,
          children: (0, o.jsxs)(M.R4, {
            size: "viewport",
            as: "form",
            onSubmit: (e) => {
              ;(e.preventDefault(),
                tX ||
                  tW(
                    "saving",
                    async () => {
                      if (tf.length > 0) {
                        if (null == nk || null != nG.error) throw Error("Shared connection is unavailable")
                        let e = []
                        await (0, E.VE)(nu, eJ, tf, nk, (n) => {
                          ;(e.push(n),
                            null != no &&
                              e0.connectorId &&
                              tf.some((e) => e.linkId === n && null != e.capability) &&
                              th.some((e) => e.linkId === n && null == e.capability) &&
                              no(e0.connectorId))
                        }).finally(() => {
                          e.length > 0 &&
                            tn((n) => {
                              let t = new Map(n)
                              for (let n of e) t.delete(n)
                              return t
                            })
                        })
                      }
                      if (n4.size > 0) {
                        let e = () => {
                          if (null == nk || nu.get(I.chatGptAuthenticatedUserId$) !== nk)
                            throw new DOMException("Connection owner changed", "AbortError")
                          ;(0, ee.ye)(nu, eJ)
                        }
                        for (let [n, t] of n4) {
                          e()
                          let o = () =>
                            n8((e) => {
                              let t = new Map(e)
                              return (t.delete(n), t)
                            })
                          ;(await (0, F._f)(nu, eJ, n, t, e).catch((e) => {
                            throw (null != (0, R.x)(e) && o(), e)
                          }),
                            t && e0.connectorId && no?.(e0.connectorId),
                            o())
                        }
                      }
                    },
                    null != nl && (tf.some(eu) || Array.from(n4.values()).some(Boolean)) ? tB : tq,
                  ))
            },
            children: [
              eG,
              eW,
              (0, o.jsxs)(M.OO, {
                children: [
                  oe,
                  (() => {
                    if (nM) return nC
                    let e =
                      null != n_ || on
                        ? (0, o.jsx)(A.l, {
                            type: "error",
                            content: (0, o.jsx)(m.A, { ...eg.workspaceInventoryError }),
                            primaryCtaText: (0, o.jsx)(m.A, {
                              id: "sharedDot.profile.workspaceConnectionsRetry",
                              defaultMessage: "Retry",
                            }),
                            onPrimaryCtaClick: () => void nz(),
                          })
                        : null
                    return (0, o.jsxs)(z.Y2, {
                      accountId: eJ.accountId,
                      target: eJ,
                      source: "workspace",
                      plugin: tU,
                      disabled: t_,
                      children: [
                        e,
                        nR && !t_ ? (0, o.jsx)(S.y, {}) : null,
                        tL.length > 0 ? (0, o.jsx)(W.t, { variant: "rows", children: tL.map(og) }) : null,
                        0 !== tL.length || nR || null != n_ || null == nO
                          ? null
                          : (0, o.jsx)(B.X.Footer, {
                              children: (0, o.jsx)(m.A, {
                                id: "sharedDot.profile.noWorkspaceConnection",
                                defaultMessage: "No workspace connections available",
                              }),
                            }),
                      ],
                    })
                  })(),
                ],
              }),
              eY,
              tP &&
                nD &&
                (0, o.jsx)(M.OO, {
                  children: (0, o.jsxs)(z.Y2, {
                    accountId: eJ.accountId,
                    source: "personal",
                    onRefresh: () => void nG.refetch(),
                    plugin: tU,
                    disabled: t_,
                    children: [
                      oa,
                      ob.length > 0 && (0, o.jsx)(W.t, { variant: "rows", children: ob.map(op) }),
                      null == nG.error && 0 === th.length && nG.isLoading && (0, o.jsx)(S.y, {}),
                      null == nG.error &&
                        0 === th.length &&
                        !nG.isLoading &&
                        (0, o.jsx)(B.X.Footer, {
                          children: (0, o.jsx)(m.A, {
                            id: "sharedDot.profile.linkSharing.noAccounts",
                            defaultMessage:
                              "You have no {serviceName} connections available to share in this workspace.",
                            values: { serviceName: e0.displayName },
                          }),
                        }),
                      os,
                    ],
                  }),
                }),
              eX,
              eH,
              eK,
            ],
          }),
        })
      )
    }
    function es(e) {
      return e?.status === "confirming" ? null : e
    }
    function ec(e) {
      let { id: n, label: t } = e
      return (0, o.jsx)("span", { id: n, hidden: !0, children: t }, n)
    }
    function er(e) {
      return "direct" === e.source && !1 === e.isReady
    }
    function ed(e) {
      return e.requiresReauth && !e.linkSharingBlocked && null != e.capability
    }
    function eu(e) {
      let { capability: n } = e
      return null != n
    }
    function eh(e) {
      let n,
        t,
        r,
        d,
        u,
        h,
        g = (0, l.c)(17),
        { source: p, label: f, connectorId: m, connectorName: b, logoUrl: x } = e
      if ("workspace" === p) {
        let e
        ;(g[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, o.jsx)(D.I, { asset: i.O })), (g[0] = e))
          : (e = g[0]),
          (n = e))
      } else if ("personal" === p) {
        let e
        ;(g[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, o.jsx)(D.I, { asset: c.x })), (g[1] = e))
          : (e = g[1]),
          (n = e))
      } else {
        let e
        ;(g[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, o.jsx)(D.I, { asset: s })), (g[2] = e))
          : (e = g[2]),
          (n = e))
      }
      return (
        g[3] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, o.jsx)(C.Dli, {})), (g[3] = t)) : (t = g[3]),
        g[4] !== m || g[5] !== b || g[6] !== x
          ? ((r = (0, o.jsx)(j.R, { alt: "", size: 20, connectorId: m, knownAppId: b, logoUrl: x, fallback: t })),
            (g[4] = m),
            (g[5] = b),
            (g[6] = x),
            (g[7] = r))
          : (r = g[7]),
        g[8] !== n || g[9] !== f
          ? ((d = (0, o.jsx)("span", {
              role: "img",
              "aria-label": f,
              className:
                "absolute -start-1 -top-1 flex size-4 items-center justify-center rounded-full bg-surface text-secondary shadow-xs ring-[0.5px] ring-border",
              children: n,
            })),
            (g[8] = n),
            (g[9] = f),
            (g[10] = d))
          : (d = g[10]),
        g[11] !== f || g[12] !== d
          ? ((u = (0, o.jsx)(a.m, { content: f, children: d })), (g[11] = f), (g[12] = d), (g[13] = u))
          : (u = g[13]),
        g[14] !== r || g[15] !== u
          ? ((h = (0, o.jsxs)("span", {
              className:
                "relative inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-surface shadow-sm ring-[0.5px] ring-border",
              children: [r, u],
            })),
            (g[14] = r),
            (g[15] = u),
            (g[16] = h))
          : (h = g[16]),
        h
      )
    }
    let eg = (0, b.YK)({
      workspaceInventoryError: {
        id: "sharedDot.profile.workspaceConnectionsLoadError",
        defaultMessage: "Couldn\u2019t load workspace connections",
      },
      personalInventoryError: {
        id: "sharedDot.profile.linkSharing.loadAccountsError",
        defaultMessage: "Couldn\u2019t load your connections.",
      },
      workspaceSource: { id: "sharedDot.connections.workspaceSource", defaultMessage: "Workspace-provided connection" },
      personalSource: { id: "sharedDot.connections.personalSource", defaultMessage: "Personal connection" },
      directSource: { id: "sharedDot.connections.directSource", defaultMessage: "Dot-owned connection" },
      connect: { id: "sharedDot.connections.direct", defaultMessage: "Connect directly to this dot" },
      installWithRequiredApps: {
        id: "sharedDot.connections.installWithRequiredApps",
        defaultMessage: "Add plugin and set up apps",
      },
      addWithoutConnection: {
        id: "sharedDot.profile.addPluginWithoutConnection",
        defaultMessage: "Add without a connection",
      },
      addPlugin: { id: "sharedDot.connections.pluginAction.add", defaultMessage: "Add {pluginName}" },
      removePlugin: { id: "sharedDot.connections.pluginAction.remove", defaultMessage: "Remove {pluginName}" },
    })
  },
  UERl(e, n, t) {
    var o = t("alUj"),
      l = t("niyd"),
      a = t("Uokk"),
      i = t("MM0V"),
      s = t("bVeK")
    t.d(
      n,
      {},
      {
        Y: function (e) {
          let n,
            t = (0, l.c)(2),
            { multipleAccounts: c } = e,
            r = void 0 !== c && c
          return (
            t[0] !== r
              ? ((n = (0, o.jsx)(i.l, {
                  type: "warning",
                  variant: "callout",
                  layout: "verticalIcon",
                  Icon: s.Ko7,
                  role: "alert",
                  content: r
                    ? (0, o.jsx)(a.A, {
                        id: "sharedDot.creation.multipleConnectionDisclosure",
                        defaultMessage: "Anyone this {dot} is shared with can ask it to use these connected accounts",
                        values: { dot: "dot" },
                      })
                    : (0, o.jsx)(a.A, {
                        id: "sharedDot.profile.pluginConnectionDisclosure",
                        defaultMessage: "Anyone this {dot} is shared with can ask it to use this connected account",
                        values: { dot: "dot" },
                      }),
                })),
                (t[0] = r),
                (t[1] = n))
              : (n = t[1]),
            n
          )
        },
      },
    )
  },
  E1jd(e, n, t) {
    t.d(n, { np: () => N, Y2: () => S, Pe: () => _ })
    var o = t("alUj"),
      l = t("niyd"),
      a = t("RqCy"),
      i = t("fkqc"),
      s = t("dacT")
    let c = (0, t("xvF4").a)({
      name: "dot-blossie-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
        visualBounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
        center: { x: 8.000092, y: 8 },
        insets: { top: 0.916992, right: 0.916809, bottom: 0.916992, left: 0.916992 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000092, y: 8 }, foreground: { x: 8.000092, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M5.7375 6.1c0.5375 0 1.05 0.1875 1.4375 0.5375 0.175 0.15 0.25 0.35 0.25 0.5625 0 0.4125-0.325 0.75-0.75 0.75-0.175 0-0.35-0.0625-0.4875-0.1875-0.1125-0.1-0.275-0.1625-0.45-0.1625-0.0375 0-0.075 0-0.125 0.0125-0.225 0.0375-0.4 0.175-0.4875 0.3375-0.1375 0.25-0.3875 0.3875-0.6625 0.3875-0.4125 0-0.75-0.3375-0.75-0.75 0-0.125 0.0375-0.25 0.1-0.3625 0.3875-0.7 1.1375-1.125 1.925-1.125z" fill="currentColor"/> <path d="M10.0625 5.1375c0.5375 0 1.05 0.1875 1.4375 0.5375 0.1625 0.1375 0.25 0.35 0.25 0.5625 0 0.4125-0.3375 0.75-0.75 0.75-0.175 0-0.35-0.0625-0.4875-0.1875-0.1125-0.1-0.275-0.1625-0.45-0.1625-0.0375 0-0.0875 0-0.125 0.0125-0.225 0.0375-0.4 0.175-0.4875 0.3375-0.1375 0.25-0.3875 0.3875-0.6625 0.3875-0.4125 0-0.75-0.3375-0.75-0.75 0-0.125 0.0375-0.25 0.1-0.3625 0.375-0.7 1.1375-1.125 1.925-1.125z" fill="currentColor"/> <path d="M7.125 0.9125c0.9 0 1.7 0.35 2.3625 0.925 0.225-0.05 0.4625-0.0625 0.7125-0.0625 1.0375 0 2.125 0.375 2.8875 1.1375 0.7625 0.7625 1.1375 1.75 1.1375 2.75 0 0.225-0.025 0.4625-0.0625 0.6875 0.5875 0.6875 0.925 1.575 0.925 2.5 0 1.65-1.0375 3.1-2.575 3.6625-0.5625 1.5375-2.0125 2.575-3.6625 2.575-0.925 0-1.8125-0.3375-2.5-0.925-0.225 0.0375-0.4625 0.0625-0.6875 0.0625-2.15 0-3.8875-1.7375-3.8875-3.8875 0-0.2375 0.0125-0.4625 0.0625-0.6875-0.5875-0.6875-0.925-1.575-0.925-2.5 0-1.65 1.0375-3.1 2.575-3.6625 0.55-1.525 2.0125-2.575 3.6375-2.575zM7.125 2.4125c-0.2 0-0.3875 0.0375-0.6 0.0875-0.875 0.2375-1.5125 0.925-1.7125 1.7625l-0.1 0.45-0.45 0.1c-1.0875 0.2625-1.85 1.225-1.85 2.3375 0 0.6625 0.2875 1.2875 0.75 1.7375l0.3375 0.3125c-0.125 0.4125-0.225 0.7125-0.225 1.1375 0 1.3125 1.0625 2.3875 2.3875 2.3875 0.425 0 0.725-0.1 1.1375-0.225l0.3125 0.325c0.45 0.475 1.075 0.7625 1.7375 0.7625 0.2125 0 0.4125-0.025 0.625-0.0875 0.875-0.2375 1.5125-0.925 1.7125-1.7625l0.1-0.45 0.45-0.1c1.0875-0.2625 1.85-1.225 1.85-2.3375 0-0.6625-0.2875-1.2875-0.7625-1.7375l-0.325-0.3125c0.125-0.4125 0.225-0.7125 0.225-1.1375 0-0.6125-0.2375-1.225-0.7-1.6875-0.4625-0.4625-1.1625-0.7-1.8375-0.7-0.4375 0-0.7125 0.1-1.15 0.225l-0.325-0.3375c-0.4625-0.475-0.9875-0.75-1.5875-0.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var r = t("fo2r"),
      d = t("PGrW"),
      u = t("AApV"),
      h = t("H5Qk"),
      g = t("VsZQ"),
      p = t("Uokk"),
      f = t("ygO2"),
      m = t("fUne"),
      b = t("MrQ5"),
      x = t("Ot7V"),
      v = t("bVeK"),
      y = t("SGsN"),
      I = t("QoeD"),
      j = t("gczs"),
      A = t("KOIp"),
      w = t("zlpj"),
      k = t("mYWF"),
      M = t("OWtl"),
      D = t("BSnr")
    let C = (0, h.YK)({
      workspace: { id: "sharedDot.connections.workspace", defaultMessage: "Workspace connections" },
      personal: { id: "sharedDot.connections.personal", defaultMessage: "Personal connections" },
      request: { id: "sharedDot.connections.request", defaultMessage: "Request" },
      add: { id: "sharedDot.connections.add", defaultMessage: "Add" },
      requestLabel: { id: "sharedDot.connections.requestLabel", defaultMessage: "Request workspace connection" },
      addLabel: { id: "sharedDot.connections.addLabel", defaultMessage: "Add personal connection" },
    })
    function S(e) {
      let n,
        t,
        s,
        c,
        h,
        m,
        b,
        v,
        I,
        S,
        N,
        R,
        U,
        z = (0, l.c)(58),
        {
          accountId: L,
          target: O,
          source: P,
          plugin: $,
          disabled: E,
          onRefresh: F,
          onDraftRequest: q,
          children: T,
        } = e,
        B = (0, r.gh)(M.u),
        G = (0, g.A)(),
        [W, Y] = (0, u.useState)(!1),
        [X, H] = (0, u.useState)(!1),
        [Q, V] = (0, u.useState)(null),
        K = "workspace" === P,
        Z = (0, d.No)((0, a.WT)(K ? j.jO : null, L))
      z[0] !== K ? ((n = (e) => (K ? (0, A.aU)(e) : null != e.connectorId)), (z[0] = K), (z[1] = n)) : (n = z[1])
      let J = n
      z[2] !== J || z[3] !== q || z[4] !== $ || z[5] !== Z || z[6] !== O?.serviceAccountId || z[7] !== K
        ? ((t = (!K || (Z && (O?.serviceAccountId != null || null != q))) && (null == $ || J($))),
          (z[2] = J),
          (z[3] = q),
          (z[4] = $),
          (z[5] = Z),
          (z[6] = O?.serviceAccountId),
          (z[7] = K),
          (z[8] = t))
        : (t = z[8])
      let ee = t
      z[9] !== L || z[10] !== ee || z[11] !== $ || z[12] !== O || z[13] !== K
        ? ((s =
            K && ee && O?.serviceAccountId != null && $?.id != null
              ? { accountId: L, dotServiceAccountId: O.serviceAccountId, pluginId: $.id }
              : null),
          (z[9] = L),
          (z[10] = ee),
          (z[11] = $),
          (z[12] = O),
          (z[13] = K),
          (z[14] = s))
        : (s = z[14])
      let en = (0, r._U)(A._d, s)
      z[15] !== en || z[16] !== G || z[17] !== K
        ? ((c = en ? G.formatMessage(A.nX) : G.formatMessage(K ? C.requestLabel : C.addLabel)),
          (z[15] = en),
          (z[16] = G),
          (z[17] = K),
          (z[18] = c))
        : (c = z[18])
      let et = c
      z[19] !== G || z[20] !== q || z[21] !== B || z[22] !== K
        ? ((h = async function (e) {
            if (K) null != q && (0, A.aU)(e) ? q(e) : V(e)
            else if (null != e.connectorId) {
              try {
                let n = await (0, k.Hd)(B, { appId: e.connectorId, appName: e.displayName, pluginId: e.id })
                if (
                  (n.searchParams.set("no_universal_links", "1"),
                  (0, x.E0)({
                    href: n.href,
                    disposition: "new-tab",
                    openTarget: "external-browser",
                    openAsWebsite: !0,
                    initiator: "open_in_browser_bridge",
                  }))
                )
                  return void H(!0)
              } catch {}
              B.get(y.Id).warning(
                G.formatMessage({
                  id: "sharedDot.connections.settingsError",
                  defaultMessage: "Couldn\u2019t open account settings. Try again.",
                }),
              )
            }
          }),
          (z[19] = G),
          (z[20] = q),
          (z[21] = B),
          (z[22] = K),
          (z[23] = h))
        : (h = z[23])
      let eo = h
      z[24] !== en || z[25] !== K
        ? ((m = en ? (0, o.jsx)(p.A, { ...A.nX }) : (0, o.jsx)(p.A, { ...(K ? C.request : C.add) })),
          (z[24] = en),
          (z[25] = K),
          (z[26] = m))
        : (m = z[26])
      let el = m,
        ea = null
      if (ee) {
        let e
        ;(z[27] !== L ||
        z[28] !== el ||
        z[29] !== W ||
        z[30] !== eo ||
        z[31] !== E ||
        z[32] !== J ||
        z[33] !== et ||
        z[34] !== $
          ? ((e =
              null != $
                ? (0, o.jsx)(f.$, {
                    type: "button",
                    size: "toolbar",
                    color: "ghost",
                    disabled: E,
                    "aria-label": et,
                    onClick: () => void eo($),
                    children: el,
                  })
                : (0, o.jsx)(w.F, {
                    open: W,
                    onOpenChange: Y,
                    accountId: L,
                    include: J,
                    label: et,
                    triggerButton: (0, o.jsx)(i.$, {
                      color: "secondary",
                      variant: "ghost",
                      size: "xs",
                      opticallyAlign: "end",
                      disabled: E,
                      "aria-label": et,
                      children: el,
                    }),
                    onSelect: (e) => {
                      ;(Y(!1), eo(e))
                    },
                  })),
            (z[27] = L),
            (z[28] = el),
            (z[29] = W),
            (z[30] = eo),
            (z[31] = E),
            (z[32] = J),
            (z[33] = et),
            (z[34] = $),
            (z[35] = e))
          : (e = z[35]),
          (ea = e))
      }
      let ei = C[P]
      return (
        z[36] !== ei ? ((b = (0, o.jsx)(p.A, { ...ei })), (z[36] = ei), (z[37] = b)) : (b = z[37]),
        z[38] !== E || z[39] !== F || z[40] !== X
          ? ((v =
              X &&
              null != F &&
              (0, o.jsx)(f.$, {
                type: "button",
                size: "toolbar",
                color: "ghost",
                disabled: E,
                onClick: F,
                children: (0, o.jsx)(p.A, { id: "sharedDot.connections.refresh", defaultMessage: "Refresh" }),
              })),
            (z[38] = E),
            (z[39] = F),
            (z[40] = X),
            (z[41] = v))
          : (v = z[41]),
        z[42] !== ea || z[43] !== v
          ? ((I = (0, o.jsxs)(o.Fragment, { children: [v, ea] })), (z[42] = ea), (z[43] = v), (z[44] = I))
          : (I = z[44]),
        z[45] !== I || z[46] !== b
          ? ((S = (0, o.jsx)(D.X.Header, { size: "compact", spacing: "compact", title: b, actions: I })),
            (z[45] = I),
            (z[46] = b),
            (z[47] = S))
          : (S = z[47]),
        z[48] !== T ? ((N = (0, o.jsx)(D.X.Content, { children: T })), (z[48] = T), (z[49] = N)) : (N = z[49]),
        z[50] !== Q || z[51] !== Z || z[52] !== O
          ? ((R =
              Q?.id != null &&
              Z &&
              O?.serviceAccountId != null &&
              (0, o.jsx)(_, {
                target: { ...O, serviceAccountId: O.serviceAccountId },
                pluginId: Q.id,
                pluginName: Q.displayName,
                onClose: () => V(null),
              })),
            (z[50] = Q),
            (z[51] = Z),
            (z[52] = O),
            (z[53] = R))
          : (R = z[53]),
        z[54] !== S || z[55] !== N || z[56] !== R
          ? ((U = (0, o.jsxs)(D.X, { children: [S, N, R] })), (z[54] = S), (z[55] = N), (z[56] = R), (z[57] = U))
          : (U = z[57]),
        U
      )
    }
    function N(e) {
      let n,
        t,
        i,
        r,
        h,
        m,
        x,
        y,
        I,
        w = (0, l.c)(29),
        {
          accountId: k,
          hasPendingRequest: M,
          plugin: D,
          onConnect: C,
          onOpenRequest: S,
          triggerRef: N,
          disabled: _,
        } = e,
        R = (0, g.A)(),
        U = (0, d.L7)((0, a.WT)(j.jO, k)),
        z = (0, u.useRef)(!1),
        L = U && (0, A.aU)(D) ? D : null,
        O = null != L && null != S
      if (null == C && !O) return null
      ;(w[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (e) => {
            z.current && ((z.current = !1), e.preventDefault())
          }),
          (w[0] = n))
        : (n = w[0]),
        w[1] !== R
          ? ((t = R.formatMessage({
              id: "sharedDot.connections.availableActions",
              defaultMessage: "Connection actions",
            })),
            (w[1] = R),
            (w[2] = t))
          : (t = w[2]),
        w[3] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, o.jsx)(v.xFs, {})), (w[3] = i)) : (i = w[3]),
        w[4] !== _ || w[5] !== t || w[6] !== N
          ? ((r = (0, o.jsx)(f.$, {
              ref: N,
              type: "button",
              size: "iconCircle",
              color: "ghostSecondary",
              disabled: _,
              "aria-label": t,
              children: i,
            })),
            (w[4] = _),
            (w[5] = t),
            (w[6] = N),
            (w[7] = r))
          : (r = w[7]),
        w[8] !== C
          ? ((h =
              null != C &&
              (0, o.jsx)(b.ms.Item, {
                leftIconAsset: c,
                onSelect: () => {
                  ;((z.current = !0), C())
                },
                children: (0, o.jsx)(p.A, {
                  id: "sharedDot.connections.availableActions.connect",
                  defaultMessage: "Connect an account",
                }),
              })),
            (w[8] = C),
            (w[9] = h))
          : (h = w[9]),
        w[10] !== O || w[11] !== M || w[12] !== S || w[13] !== L
          ? ((m =
              O &&
              (0, o.jsx)(b.ms.Item, {
                leftIconAsset: s.i,
                onSelect: () => {
                  ;((z.current = !0), S(L))
                },
                children: M
                  ? (0, o.jsx)(p.A, { ...A.nX })
                  : (0, o.jsx)(p.A, {
                      id: "sharedDot.connections.availableActions.request",
                      defaultMessage: "Request a connection",
                    }),
              })),
            (w[10] = O),
            (w[11] = M),
            (w[12] = S),
            (w[13] = L),
            (w[14] = m))
          : (m = w[14]),
        w[15] !== _ || w[16] !== r || w[17] !== h || w[18] !== m
          ? ((x = (0, o.jsxs)(b.Ab, {
              align: "end",
              disabled: _,
              onCloseAutoFocus: n,
              triggerButton: r,
              children: [h, m],
            })),
            (w[15] = _),
            (w[16] = r),
            (w[17] = h),
            (w[18] = m),
            (w[19] = x))
          : (x = w[19]))
      let P = x
      return (
        w[20] !== O || w[21] !== _ || w[22] !== M || w[23] !== S || w[24] !== L
          ? ((y =
              O &&
              M &&
              (0, o.jsx)(f.$, {
                type: "button",
                size: "toolbar",
                color: "ghost",
                disabled: _,
                onClick: () => S(L),
                children: (0, o.jsx)(p.A, { ...A.nX }),
              })),
            (w[20] = O),
            (w[21] = _),
            (w[22] = M),
            (w[23] = S),
            (w[24] = L),
            (w[25] = y))
          : (y = w[25]),
        w[26] !== P || w[27] !== y
          ? ((I = (0, o.jsxs)(o.Fragment, { children: [y, P] })), (w[26] = P), (w[27] = y), (w[28] = I))
          : (I = w[28]),
        I
      )
    }
    function _(e) {
      let n,
        t,
        a,
        i,
        s = (0, l.c)(17),
        { target: c, pluginId: d, pluginName: h, onClose: g } = e,
        p = (0, r.gh)(M.u),
        [f, b] = (0, u.useState)(!1)
      s[0] !== g || s[1] !== d || s[2] !== f || s[3] !== p || s[4] !== c
        ? ((n = function () {
            f || ((0, A.g7)(p, c, d), g())
          }),
          (s[0] = g),
          (s[1] = d),
          (s[2] = f),
          (s[3] = p),
          (s[4] = c),
          (s[5] = n))
        : (n = s[5])
      let x = n,
        v = !f
      return (
        s[6] !== x
          ? ((t = (e) => {
              e || x()
            }),
            (s[6] = x),
            (s[7] = t))
          : (t = s[7]),
        s[8] !== x || s[9] !== d || s[10] !== h || s[11] !== c
          ? ((a = (0, o.jsx)(I.f, { target: c, pluginId: d, pluginName: h, onSavingChange: b, onBack: x })),
            (s[8] = x),
            (s[9] = d),
            (s[10] = h),
            (s[11] = c),
            (s[12] = a))
          : (a = s[12]),
        s[13] !== v || s[14] !== t || s[15] !== a
          ? ((i = (0, o.jsx)(m.lG, { open: !0, widthHint: 480, showDialogClose: v, onOpenChange: t, children: a })),
            (s[13] = v),
            (s[14] = t),
            (s[15] = a),
            (s[16] = i))
          : (i = s[16]),
        i
      )
    }
  },
  PpgJ(e, n, t) {
    var o = t("alUj"),
      l = t("niyd"),
      a = t("JyQW"),
      i = t("oo8q"),
      s = t("AApV"),
      c = t("Uokk"),
      r = t("H5Qk"),
      d = t("VsZQ"),
      u = t("FvYa"),
      h = t("ygO2"),
      g = t("MrQ5"),
      p = t("bVeK"),
      f = t("RNul"),
      m = t("F0xz"),
      b = t("AWNZ")
    function x() {
      let e,
        n = (0, l.c)(1)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, o.jsx)(c.A, {
              id: "sharedDot.connections.personalSharingBlocked",
              defaultMessage: "Your workspace admin has turned off personal connection sharing for this app",
            })),
            (n[0] = e))
          : (e = n[0]),
        e
      )
    }
    let v = ["read_only", "read_write"],
      y = ["off", ...v],
      I = (0, r.YK)({
        off: { id: "sharedDot.connections.off", defaultMessage: "Off" },
        read_only: { id: "sharedDot.connections.readOnly", defaultMessage: "Read-only" },
        read_write: { id: "sharedDot.connections.readWrite", defaultMessage: "Read and write" },
      })
    t.d(
      n,
      {},
      {
        c: x,
        x: function (e) {
          let n,
            t,
            r,
            j = (0, l.c)(112),
            A = (0, d.A)(),
            w = (0, i.useDirection)(),
            k = (0, s.useId)(),
            M = e.accountLabel,
            D =
              e.description ??
              (!1 === e.showConnectorName || e.accountLabel === e.connectorName ? void 0 : e.connectorName)
          if ("checked" in e) {
            let t
            ;(j[0] !== w ||
            j[1] !== e.checked ||
            j[2] !== e.disabled ||
            j[3] !== e.disabledReason ||
            j[4] !== e.onToggle ||
            j[5] !== e.ownershipDescriptionId ||
            j[6] !== k
              ? ((t = (n) =>
                  (0, o.jsxs)(o.Fragment, {
                    children: [
                      null != e.disabledReason && (0, o.jsx)("span", { hidden: !0, id: k, children: e.disabledReason }),
                      (0, o.jsx)(a.m, {
                        content: e.disabledReason,
                        side: "rtl" === w ? "right" : "left",
                        children: (0, o.jsx)(m.l, {
                          ...n,
                          "aria-describedby":
                            [n["aria-describedby"], e.ownershipDescriptionId, null == e.disabledReason ? void 0 : k]
                              .filter(Boolean)
                              .join(" ") || void 0,
                          checked: e.checked,
                          disabled: e.disabled,
                          focusableWhenDisabled: null != e.disabledReason,
                          onChange: e.onToggle,
                        }),
                      }),
                    ],
                  })),
                (j[0] = w),
                (j[1] = e.checked),
                (j[2] = e.disabled),
                (j[3] = e.disabledReason),
                (j[4] = e.onToggle),
                (j[5] = e.ownershipDescriptionId),
                (j[6] = k),
                (j[7] = t))
              : (t = j[7]),
              (n = t))
          } else if (null != e.onReconnect) {
            let t, l, a, i
            ;(j[8] !== A || j[9] !== e
              ? ((t =
                  null == e.capability
                    ? (0, o.jsx)(c.A, {
                        id: "sharedDot.connections.reconnect.share",
                        defaultMessage: "Sign in again to share this account",
                      })
                    : (0, o.jsxs)(o.Fragment, {
                        children: [
                          (0, o.jsx)(c.A, {
                            id: "sharedDot.connections.reconnect.resume",
                            defaultMessage:
                              "Sign in again to restore {access, select, read_only {read-only} other {read and write}} access",
                            values: { access: e.capability },
                          }),
                          " ",
                          (0, o.jsx)(h.$, {
                            type: "button",
                            size: "inline",
                            color: "ghostSecondary",
                            className: "inline-flex align-baseline underline",
                            disabled: e.disabled,
                            "aria-label": A.formatMessage(
                              {
                                id: "sharedDot.connections.reconnect.revokeLabel",
                                defaultMessage: "Remove access to {account}",
                              },
                              { account: e.accountLabel },
                            ),
                            onClick: () => e.onChange(null),
                            children: (0, o.jsx)(c.A, {
                              id: "sharedDot.connections.reconnect.revoke",
                              defaultMessage: "Remove access",
                            }),
                          }),
                        ],
                      })),
                (j[8] = A),
                (j[9] = e),
                (j[10] = t))
              : (t = j[10]),
              (D = t))
            let s = e.disabled,
              r = e.ownershipDescriptionId
            ;(j[11] !== A || j[12] !== e.accountLabel
              ? ((l = A.formatMessage(
                  { id: "sharedDot.connections.reconnect.label", defaultMessage: "Reconnect {account}" },
                  { account: e.accountLabel },
                )),
                (j[11] = A),
                (j[12] = e.accountLabel),
                (j[13] = l))
              : (l = j[13]),
              j[14] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, o.jsx)(c.A, { id: "sharedDot.connections.reconnect.action", defaultMessage: "Reconnect" })),
                  (j[14] = a))
                : (a = j[14]),
              j[15] !== e.disabled || j[16] !== e.onReconnect || j[17] !== e.ownershipDescriptionId || j[18] !== l
                ? ((i = (0, o.jsx)(h.$, {
                    type: "button",
                    color: "secondary",
                    size: "compact",
                    disabled: s,
                    "aria-describedby": r,
                    "aria-label": l,
                    onClick: e.onReconnect,
                    children: a,
                  })),
                  (j[15] = e.disabled),
                  (j[16] = e.onReconnect),
                  (j[17] = e.ownershipDescriptionId),
                  (j[18] = l),
                  (j[19] = i))
                : (i = j[19]),
              (n = i))
          } else {
            let t,
              l,
              a,
              i,
              s,
              r,
              d,
              u,
              b,
              w,
              k,
              C,
              S,
              N,
              _,
              R,
              U,
              z,
              L,
              O,
              P,
              $ = e.linkSharingBlocked && e.hasSavedGrant,
              E = e.linkSharingBlocked && !e.hasSavedGrant,
              F = E ? null : e.capability,
              q = F ?? "off",
              T = e.disabled || E
            if (
              j[20] !== F ||
              j[21] !== q ||
              j[22] !== T ||
              j[23] !== A ||
              j[24] !== $ ||
              j[25] !== e.accountLabel ||
              j[26] !== e.connectorName ||
              j[27] !== e.ownershipDescriptionId ||
              j[28] !== e.saving ||
              j[29] !== e.showSharingToggle
            ) {
              let n,
                c = A.formatMessage(I[q])
              ;((a =
                $ && null != F
                  ? A.formatMessage(
                      { id: "sharedDot.connections.pausedAccess", defaultMessage: "{access} \xb7 Paused" },
                      { access: c },
                    )
                  : c),
                j[45] !== e.accountLabel
                  ? ((n = (0, o.jsx)("span", {
                      className: "block truncate",
                      title: e.accountLabel,
                      children: e.accountLabel,
                    })),
                    (j[45] = e.accountLabel),
                    (j[46] = n))
                  : (n = j[46]),
                (i = n),
                (l = g.Ab),
                (_ = "end"),
                (d = T),
                (t = h.$),
                (s = "button"),
                (r = e.showSharingToggle ? "inline" : "toolbar"),
                (u = e.showSharingToggle ? "ghostMuted" : "ghost"),
                (b = e.showSharingToggle ? "small" : void 0),
                (w = e.showSharingToggle ? "max-w-full" : void 0),
                (k = T),
                (C = e.saving),
                (S = e.ownershipDescriptionId),
                (N = A.formatMessage(
                  {
                    id: "sharedDot.connections.accountAccess",
                    defaultMessage: "{connector} \xb7 {account} \xb7 {access}",
                  },
                  { connector: e.connectorName, account: e.accountLabel, access: a },
                )),
                (j[20] = F),
                (j[21] = q),
                (j[22] = T),
                (j[23] = A),
                (j[24] = $),
                (j[25] = e.accountLabel),
                (j[26] = e.connectorName),
                (j[27] = e.ownershipDescriptionId),
                (j[28] = e.saving),
                (j[29] = e.showSharingToggle),
                (j[30] = t),
                (j[31] = l),
                (j[32] = a),
                (j[33] = i),
                (j[34] = s),
                (j[35] = r),
                (j[36] = d),
                (j[37] = u),
                (j[38] = b),
                (j[39] = w),
                (j[40] = k),
                (j[41] = C),
                (j[42] = S),
                (j[43] = N),
                (j[44] = _))
            } else
              ((t = j[30]),
                (l = j[31]),
                (a = j[32]),
                (i = j[33]),
                (s = j[34]),
                (r = j[35]),
                (d = j[36]),
                (u = j[37]),
                (b = j[38]),
                (w = j[39]),
                (k = j[40]),
                (C = j[41]),
                (S = j[42]),
                (N = j[43]),
                (_ = j[44]))
            ;(j[47] !== a || j[48] !== q || j[49] !== e.accountLabel || j[50] !== e.showSharingToggle
              ? ((R = e.showSharingToggle
                  ? (0, o.jsx)(c.A, {
                      id: "sharedDot.creation.accountAccessSubtitle",
                      defaultMessage: "{account} \xb7 {access, select, read_write {Read and write} other {Read-only}}",
                      values: { account: e.accountLabel, access: q },
                    })
                  : a),
                (j[47] = a),
                (j[48] = q),
                (j[49] = e.accountLabel),
                (j[50] = e.showSharingToggle),
                (j[51] = R))
              : (R = j[51]),
              j[52] !== e.saving
                ? ((U = e.saving ? (0, o.jsx)(f.y, { as: "span", className: "size-4" }) : (0, o.jsx)(p.Aq_, {})),
                  (j[52] = e.saving),
                  (j[53] = U))
                : (U = j[53]),
              j[54] !== t ||
              j[55] !== s ||
              j[56] !== r ||
              j[57] !== R ||
              j[58] !== U ||
              j[59] !== u ||
              j[60] !== b ||
              j[61] !== w ||
              j[62] !== k ||
              j[63] !== C ||
              j[64] !== S ||
              j[65] !== N
                ? ((z = (0, o.jsxs)(t, {
                    type: s,
                    size: r,
                    color: u,
                    radius: b,
                    className: w,
                    disabled: k,
                    "aria-busy": C,
                    "aria-describedby": S,
                    "aria-label": N,
                    children: [R, U],
                  })),
                  (j[54] = t),
                  (j[55] = s),
                  (j[56] = r),
                  (j[57] = R),
                  (j[58] = U),
                  (j[59] = u),
                  (j[60] = b),
                  (j[61] = w),
                  (j[62] = k),
                  (j[63] = C),
                  (j[64] = S),
                  (j[65] = N),
                  (j[66] = z))
                : (z = j[66]))
            let B = e.showSharingToggle ? v : y
            if (j[67] !== A || j[68] !== e || j[69] !== B) {
              let n
              ;(j[71] !== A || j[72] !== e
                ? ((n = (n) => {
                    let t = "off" === n ? null : n
                    return (0, o.jsx)(
                      g.ms.RadioItem,
                      {
                        value: n,
                        disabled: e.canChoose?.(t) === !1,
                        onSelect: () => e.onChange(t),
                        children: A.formatMessage(I[n]),
                      },
                      n,
                    )
                  }),
                  (j[71] = A),
                  (j[72] = e),
                  (j[73] = n))
                : (n = j[73]),
                (L = B.map(n)),
                (j[67] = A),
                (j[68] = e),
                (j[69] = B),
                (j[70] = L))
            } else L = j[70]
            ;(j[74] !== q || j[75] !== L
              ? ((O = (0, o.jsx)(g.ms.RadioGroup, { value: q, children: L })), (j[74] = q), (j[75] = L), (j[76] = O))
              : (O = j[76]),
              j[77] !== l || j[78] !== d || j[79] !== z || j[80] !== O || j[81] !== _
                ? ((P = (0, o.jsx)(l, { align: _, disabled: d, triggerButton: z, children: O })),
                  (j[77] = l),
                  (j[78] = d),
                  (j[79] = z),
                  (j[80] = O),
                  (j[81] = _),
                  (j[82] = P))
                : (P = j[82]))
            let G = P
            if (e.showSharingToggle) {
              let t, l, a, s
              ;((M = e.connectorName), (D = null == F ? i : G))
              let c = null == F ? "read_only" : null,
                r = null != F
              ;(j[83] !== T || j[84] !== c || j[85] !== e.canChoose
                ? ((t = T || e.canChoose?.(c) === !1), (j[83] = T), (j[84] = c), (j[85] = e.canChoose), (j[86] = t))
                : (t = j[86]),
                j[87] !== A || j[88] !== e.accountLabel || j[89] !== e.connectorName
                  ? ((l = A.formatMessage(
                      { id: "sharedDot.creation.shareAccount", defaultMessage: "Share {connector} ({account})" },
                      { connector: e.connectorName, account: e.accountLabel },
                    )),
                    (j[87] = A),
                    (j[88] = e.accountLabel),
                    (j[89] = e.connectorName),
                    (j[90] = l))
                  : (l = j[90]),
                j[91] !== e ? ((a = (n) => e.onChange(n ? "read_only" : null)), (j[91] = e), (j[92] = a)) : (a = j[92]),
                j[93] !== r || j[94] !== t || j[95] !== l || j[96] !== a
                  ? ((s = (0, o.jsx)(m.l, { checked: r, disabled: t, ariaLabel: l, onChange: a })),
                    (j[93] = r),
                    (j[94] = t),
                    (j[95] = l),
                    (j[96] = a),
                    (j[97] = s))
                  : (s = j[97]),
                (n = s))
            } else n = G
            if ($) {
              let e
              ;(j[98] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, o.jsx)(c.A, {
                    id: "sharedDot.connections.personalSharingPaused",
                    defaultMessage:
                      "Your admin has paused sharing for this app. Access can resume if your admin allows sharing again. Choose Off to revoke access.",
                  })),
                  (j[98] = e))
                : (e = j[98]),
                (D = e))
            } else if (E) {
              let n,
                t,
                l = e.showSharingToggle && i
              ;(j[99] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, o.jsx)(x, {})), (j[99] = n))
                : (n = j[99]),
                j[100] !== l
                  ? ((t = (0, o.jsxs)(o.Fragment, { children: [l, n] })), (j[100] = l), (j[101] = t))
                  : (t = j[101]),
                (D = t))
            }
          }
          return (
            j[102] !== e.connectorId || j[103] !== e.connectorName || j[104] !== e.icon || j[105] !== e.logoUrl
              ? ((t =
                  e.icon ??
                  (0, o.jsx)(u.R, {
                    alt: "",
                    size: 20,
                    connectorId: e.connectorId,
                    knownAppId: e.connectorName,
                    logoUrl: e.logoUrl,
                    fallback: (0, o.jsx)(p.Dli, {}),
                  })),
                (j[102] = e.connectorId),
                (j[103] = e.connectorName),
                (j[104] = e.icon),
                (j[105] = e.logoUrl),
                (j[106] = t))
              : (t = j[106]),
            j[107] !== n || j[108] !== D || j[109] !== M || j[110] !== t
              ? ((r = (0, o.jsx)(b.ic, {
                  controlSizing: "content",
                  size: "compact",
                  inset: !1,
                  label: M,
                  description: D,
                  icon: t,
                  control: n,
                })),
                (j[107] = n),
                (j[108] = D),
                (j[109] = M),
                (j[110] = t),
                (j[111] = r))
              : (r = j[111]),
            r
          )
        },
      },
    )
  },
  zlpj(e, n, t) {
    var o = t("alUj"),
      l = t("niyd"),
      a = t("fo2r"),
      i = t("AApV"),
      s = t("VsZQ"),
      c = t("Uokk"),
      r = t("ZZgR"),
      d = t("MrQ5"),
      u = t("bVeK"),
      h = t("E6P3"),
      g = t("RNul"),
      p = t("BiHj"),
      f = t("cuPz"),
      m = t("GEsy")
    t.d(
      n,
      {},
      {
        F: function (e) {
          let n,
            t,
            b,
            x,
            v,
            y,
            I,
            j,
            A,
            w,
            k,
            M,
            D,
            C,
            S,
            N,
            _,
            R,
            U,
            z,
            L = (0, l.c)(72),
            {
              accountId: O,
              open: P,
              onOpenChange: $,
              label: E,
              modal: F,
              triggerButton: q,
              include: T,
              onSelect: B,
              installingId: G,
              children: W,
            } = e,
            Y = (0, s.A)(),
            [X, H] = (0, i.useState)("")
          L[0] !== X ? ((n = X.trim()), (L[0] = X), (L[1] = n)) : (n = L[1])
          let Q = (0, m.o)(n, 200)
          ;(L[2] !== O || L[3] !== Q
            ? ((t = { accountId: O, query: Q }), (L[2] = O), (L[3] = Q), (L[4] = t))
            : (t = L[4]),
            L[5] !== P ? ((b = { enabled: P }), (L[5] = P), (L[6] = b)) : (b = L[6]))
          let {
            data: V,
            error: K,
            fetchNextPage: Z,
            hasNextPage: J,
            isFetchingNextPage: ee,
            isLoading: en,
            refetch: et,
          } = (0, a._U)(f.px, t, b)
          return (
            L[7] !== W ||
            L[8] !== V ||
            L[9] !== K ||
            L[10] !== T ||
            L[11] !== G ||
            L[12] !== Y ||
            L[13] !== en ||
            L[14] !== E ||
            L[15] !== F ||
            L[16] !== $ ||
            L[17] !== B ||
            L[18] !== P ||
            L[19] !== et ||
            L[20] !== X ||
            L[21] !== q
              ? ((v = V?.filter(T)),
                (x = p.i),
                (M = P),
                L[36] !== $
                  ? ((D = (e) => {
                      ;(e && H(""), $(e))
                    }),
                    (L[36] = $),
                    (L[37] = D))
                  : (D = L[37]),
                (C = E),
                (S = F),
                (N = X),
                (_ = H),
                L[38] !== Y
                  ? ((y = Y.formatMessage({
                      id: "sharedDot.profile.pluginSearchPlaceholder",
                      defaultMessage: "Search plugins\u2026",
                    })),
                    (L[38] = Y),
                    (L[39] = y))
                  : (y = L[39]),
                (I = q),
                (j = W),
                L[40] !== K || L[41] !== et
                  ? ((A =
                      null != K
                        ? (0, o.jsx)(r.G.Action, {
                            onClick: () => void et(),
                            children: (0, o.jsx)(c.A, {
                              id: "sharedDot.profile.pluginCatalogRetryAction",
                              defaultMessage: "Couldn\u2019t load plugins. Retry",
                            }),
                          })
                        : null),
                    (L[40] = K),
                    (L[41] = et),
                    (L[42] = A))
                  : (A = L[42]),
                L[43] !== en
                  ? ((w = en
                      ? (0, o.jsx)(d.ms.Message, { compact: !0, role: "status", children: (0, o.jsx)(g.y, {}) })
                      : null),
                    (L[43] = en),
                    (L[44] = w))
                  : (w = L[44]),
                (k = v?.map((e) =>
                  (0, o.jsx)(
                    r.G.Item,
                    {
                      value: e.id,
                      disabled: null != G,
                      icon:
                        null == e.logoPath
                          ? (0, o.jsx)(u.Dli, {})
                          : (0, o.jsx)(h.R, {
                              className: "size-full",
                              alt: "",
                              src: e.logoPath,
                              fallback: (0, o.jsx)(u.Dli, {}),
                            }),
                      rightIcon: G === e.id ? (0, o.jsx)(g.y, {}) : (0, o.jsx)(u.xFs, {}),
                      onSelect: () => B(e),
                      children: e.displayName,
                    },
                    e.id,
                  ),
                )),
                (L[7] = W),
                (L[8] = V),
                (L[9] = K),
                (L[10] = T),
                (L[11] = G),
                (L[12] = Y),
                (L[13] = en),
                (L[14] = E),
                (L[15] = F),
                (L[16] = $),
                (L[17] = B),
                (L[18] = P),
                (L[19] = et),
                (L[20] = X),
                (L[21] = q),
                (L[22] = x),
                (L[23] = v),
                (L[24] = y),
                (L[25] = I),
                (L[26] = j),
                (L[27] = A),
                (L[28] = w),
                (L[29] = k),
                (L[30] = M),
                (L[31] = D),
                (L[32] = C),
                (L[33] = S),
                (L[34] = N),
                (L[35] = _))
              : ((x = L[22]),
                (v = L[23]),
                (y = L[24]),
                (I = L[25]),
                (j = L[26]),
                (A = L[27]),
                (w = L[28]),
                (k = L[29]),
                (M = L[30]),
                (D = L[31]),
                (C = L[32]),
                (S = L[33]),
                (N = L[34]),
                (_ = L[35])),
            L[45] !== v?.length || L[46] !== K || L[47] !== J || L[48] !== en
              ? ((R =
                  en || null != K || J || v?.length !== 0
                    ? null
                    : (0, o.jsx)(d.ms.Message, {
                        compact: !0,
                        role: "status",
                        children: (0, o.jsx)(c.A, {
                          id: "sharedDot.profile.pluginCatalogEmpty",
                          defaultMessage: "No plugins found",
                        }),
                      })),
                (L[45] = v?.length),
                (L[46] = K),
                (L[47] = J),
                (L[48] = en),
                (L[49] = R))
              : (R = L[49]),
            L[50] !== K || L[51] !== Z || L[52] !== J || L[53] !== G || L[54] !== ee
              ? ((U =
                  J && null == K
                    ? (0, o.jsx)(r.G.Item, {
                        value: "load-more",
                        disabled: ee || null != G,
                        onSelect: () => void Z(),
                        children: (0, o.jsx)(c.A, {
                          id: "sharedDot.profile.pluginCatalogMore",
                          defaultMessage: "Load more",
                        }),
                      })
                    : null),
                (L[50] = K),
                (L[51] = Z),
                (L[52] = J),
                (L[53] = G),
                (L[54] = ee),
                (L[55] = U))
              : (U = L[55]),
            L[56] !== x ||
            L[57] !== y ||
            L[58] !== I ||
            L[59] !== j ||
            L[60] !== A ||
            L[61] !== w ||
            L[62] !== k ||
            L[63] !== R ||
            L[64] !== U ||
            L[65] !== M ||
            L[66] !== D ||
            L[67] !== C ||
            L[68] !== S ||
            L[69] !== N ||
            L[70] !== _
              ? ((z = (0, o.jsxs)(x, {
                  open: M,
                  onOpenChange: D,
                  label: C,
                  modal: S,
                  search: N,
                  onSearchChange: _,
                  searchPlaceholder: y,
                  triggerButton: I,
                  children: [j, A, w, k, R, U],
                })),
                (L[56] = x),
                (L[57] = y),
                (L[58] = I),
                (L[59] = j),
                (L[60] = A),
                (L[61] = w),
                (L[62] = k),
                (L[63] = R),
                (L[64] = U),
                (L[65] = M),
                (L[66] = D),
                (L[67] = C),
                (L[68] = S),
                (L[69] = N),
                (L[70] = _),
                (L[71] = z))
              : (z = L[71]),
            z
          )
        },
      },
    )
  },
  BiHj(e, n, t) {
    var o = t("alUj"),
      l = t("niyd"),
      a = t("ZZgR")
    t.d(
      n,
      {},
      {
        i: function (e) {
          let n,
            t,
            i,
            s,
            c = (0, l.c)(18),
            {
              children: r,
              label: d,
              modal: u,
              onOpenChange: h,
              onSearchChange: g,
              open: p,
              portalContainer: f,
              search: m,
              searchPlaceholder: b,
              triggerButton: x,
            } = e,
            v = u ? "sticky top-0 z-10 bg-surface-elevated-secondary" : void 0
          return (
            c[0] !== g || c[1] !== m || c[2] !== b || c[3] !== v
              ? ((n = (0, o.jsx)(a.G.Input, { className: v, placeholder: b, value: m, onValueChange: g })),
                (c[0] = g),
                (c[1] = m),
                (c[2] = b),
                (c[3] = v),
                (c[4] = n))
              : (n = c[4]),
            c[5] !== r ? ((t = (0, o.jsx)(a.G.List, { children: r })), (c[5] = r), (c[6] = t)) : (t = c[6]),
            c[7] !== d || c[8] !== n || c[9] !== t
              ? ((i = (0, o.jsxs)(a.G.Root, { label: d, children: [n, t] })),
                (c[7] = d),
                (c[8] = n),
                (c[9] = t),
                (c[10] = i))
              : (i = c[10]),
            c[11] !== u || c[12] !== h || c[13] !== p || c[14] !== f || c[15] !== i || c[16] !== x
              ? ((s = (0, o.jsx)(a.A, {
                  modal: u,
                  open: p,
                  onOpenChange: h,
                  align: "end",
                  contentWidth: "panelWide",
                  contentMaxHeight: "list",
                  portalContainer: f,
                  triggerButton: x,
                  children: i,
                })),
                (c[11] = u),
                (c[12] = h),
                (c[13] = p),
                (c[14] = f),
                (c[15] = i),
                (c[16] = x),
                (c[17] = s))
              : (s = c[17]),
            s
          )
        },
      },
    )
  },
  WT8y(e, n, t) {
    var o = t("oo2L")
    t.d(
      n,
      {},
      {
        Q: function (e, n) {
          let t = new URL(`/plugins/${encodeURIComponent(e)}`, "https://chatgpt.com")
          return (
            t.searchParams.set("no_universal_links", "1"),
            1 === n && (t.hash = `settings/Plugins/${encodeURIComponent(e)}?product-sku=CODEX`),
            t.toString()
          )
        },
        x: function ({ appId: e, installUrl: n, remotePluginId: t }) {
          let l = new URL(
            null == t ? "/plugins" : `/plugins/${encodeURIComponent(t)}`,
            n?.trim() || "https://chatgpt.com",
          )
          return (
            l.searchParams.set("no_universal_links", "1"),
            (l.hash =
              null == t
                ? `settings/Connectors?${new URLSearchParams({ connector: e, "product-sku": (0, o.MR)(), referrer: "codex" })}`
                : `settings/Plugins/${encodeURIComponent(t)}?product-sku=CODEX`),
            l.toString()
          )
        },
      },
    )
  },
  mYWF(e, n, t) {
    var o = t("meUz"),
      l = t("oo2L"),
      a = t("hOO0"),
      i = t("ReGc"),
      s = t("WT8y")
    async function c(e, { appId: n, appName: t }) {
      let s = await e.query.getOrFetch(i.a)
      return new URL(
        (0, l.Cj)({ id: (0, a.$)(n), name: t, installUrl: new URL(s.chatGptDesktopAuthOrigin ?? o.WaA).origin }),
      )
    }
    t.d(n, { Hd: () => c, Y2: () => s.x, x1: () => s.Q })
  },
  BSnr(e, n, t) {
    t.d(n, { X: () => i })
    var o = t("alUj"),
      l = t("niyd"),
      a = t("on57")
    let i = Object.assign(
      function (e) {
        let n,
          t,
          i = (0, l.c)(6),
          { children: s, id: c, className: r } = e
        return (
          i[0] !== r ? ((n = (0, a.A)("flex flex-col", r)), (i[0] = r), (i[1] = n)) : (n = i[1]),
          i[2] !== s || i[3] !== c || i[4] !== n
            ? ((t = (0, o.jsx)("section", { id: c, className: n, children: s })),
              (i[2] = s),
              (i[3] = c),
              (i[4] = n),
              (i[5] = t))
            : (t = i[5]),
          t
        )
      },
      {
        Header: function (e) {
          let n,
            t,
            i,
            s,
            c,
            r,
            d,
            u = (0, l.c)(36),
            {
              title: h,
              subtitle: g,
              actions: p,
              actionsAlignment: f,
              className: m,
              size: b,
              showDivider: x,
              titleGap: v,
              spacing: y,
              subtitlePlacement: I,
              subtitleWrap: j,
            } = e,
            A = void 0 === b ? "default" : b,
            w = void 0 === y ? "default" : y,
            k = void 0 === I ? "below-title" : I,
            M = void 0 === j ? "balance" : j,
            D = null != h,
            C = null != g,
            S = null != p,
            N = "compact" === A
          u[0] !== N || u[1] !== A || u[2] !== g || u[3] !== k || u[4] !== M
            ? ((n = g
                ? (0, o.jsx)("div", {
                    className: (0, a.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === M ? "text-balance" : "text-wrap",
                      N && "text-xs leading-4",
                      "overview" === A && "text-settings-overview-subtitle",
                      !N && "overview" !== A && "text-sm leading-[18px]",
                      "below-header" === k && "w-full",
                    ),
                    children: g,
                  })
                : null),
              (u[0] = N),
              (u[1] = A),
              (u[2] = g),
              (u[3] = k),
              (u[4] = M),
              (u[5] = n))
            : (n = u[5])
          let _ = n
          if (!D && !C && !S) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, o.jsx)(o.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let R =
              D &&
              (void 0 === x || x) &&
              "overview" !== A &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            U = "below-header" === k ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            z = C && "compact" === w && "pb-2",
            L = C && "compact" !== w && "pb-3",
            O = !C && "overview" === A && "items-center pb-3"
          u[7] !== m ||
          u[8] !== C ||
          u[9] !== N ||
          u[10] !== A ||
          u[11] !== w ||
          u[12] !== z ||
          u[13] !== L ||
          u[14] !== O ||
          u[15] !== R ||
          u[16] !== U
            ? ((t = (0, a.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                R,
                U,
                z,
                L,
                O,
                !C &&
                  "overview" !== A &&
                  (0, a.A)("items-center pb-1.5", "compact" === w ? "min-h-8" : "min-h-toolbar"),
                C && N && "items-center",
                C && !N && "items-start",
                m,
              )),
              (u[7] = m),
              (u[8] = C),
              (u[9] = N),
              (u[10] = A),
              (u[11] = w),
              (u[12] = z),
              (u[13] = L),
              (u[14] = O),
              (u[15] = R),
              (u[16] = U),
              (u[17] = t))
            : (t = u[17])
          let P =
            "none" === (void 0 === v ? "default" : v)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== P ? ((i = (0, a.A)("flex min-w-0 flex-1 flex-col", P)), (u[18] = P), (u[19] = i)) : (i = u[19]),
            u[20] !== C || u[21] !== A || u[22] !== h
              ? ((s = h
                  ? (0, o.jsx)("div", {
                      className: (0, a.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === A ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === A && "text-sm leading-[18px]",
                        ("large" === A || ("default" === A && C)) && "text-lg",
                        ("base" === A || ("default" === A && !C)) && "text-base",
                      ),
                      children: h,
                    })
                  : null),
                (u[20] = C),
                (u[21] = A),
                (u[22] = h),
                (u[23] = s))
              : (s = u[23]))
          let $ = "below-title" === k ? _ : null
          ;(u[24] !== i || u[25] !== s || u[26] !== $
            ? ((c = (0, o.jsxs)("div", { className: i, children: [s, $] })),
              (u[24] = i),
              (u[25] = s),
              (u[26] = $),
              (u[27] = c))
            : (c = u[27]),
            u[28] !== p || u[29] !== f
              ? ((r = p
                  ? (0, o.jsx)("div", {
                      className: (0, a.A)("flex items-center gap-2", "end" === f && "self-end"),
                      children: p,
                    })
                  : null),
                (u[28] = p),
                (u[29] = f),
                (u[30] = r))
              : (r = u[30]))
          let E = "below-header" === k ? _ : null
          return (
            u[31] !== t || u[32] !== c || u[33] !== r || u[34] !== E
              ? ((d = (0, o.jsxs)("div", { className: t, children: [c, r, E] })),
                (u[31] = t),
                (u[32] = c),
                (u[33] = r),
                (u[34] = E),
                (u[35] = d))
              : (d = u[35]),
            d
          )
        },
        Content: function (e) {
          let n,
            t,
            i = (0, l.c)(5),
            { children: s, className: c } = e
          return (
            i[0] !== c ? ((n = (0, a.A)("flex flex-col gap-1.5", c)), (i[0] = c), (i[1] = n)) : (n = i[1]),
            i[2] !== s || i[3] !== n
              ? ((t = (0, o.jsx)("div", { className: n, children: s })), (i[2] = s), (i[3] = n), (i[4] = t))
              : (t = i[4]),
            t
          )
        },
        Footer: function (e) {
          let n,
            t,
            i = (0, l.c)(6),
            { children: s, className: c, variant: r } = e,
            d =
              "action" === (void 0 === r ? "description" : r)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            i[0] !== c || i[1] !== d
              ? ((n = (0, a.A)("text-balance text-secondary", d, c)), (i[0] = c), (i[1] = d), (i[2] = n))
              : (n = i[2]),
            i[3] !== s || i[4] !== n
              ? ((t = (0, o.jsx)("div", { className: n, children: s })), (i[3] = s), (i[4] = n), (i[5] = t))
              : (t = i[5]),
            t
          )
        },
      },
    )
  },
  t4Yi(e, n, t) {
    let o = (0, t("xvF4").a)({
      name: "building-regular-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 0.5, y: 1.5, width: 11, height: 9 },
        visualBounds: { x: 0.5, y: 1.5, width: 11, height: 9 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.5, y: 1.5, width: 11, height: 9 },
        center: { x: 6, y: 6 },
        insets: { top: 1.5, right: 0.5, bottom: 1.5, left: 0.5 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6 }, foreground: { x: 6, y: 6 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.496875 4.996875c0-0.271875-0.225-0.496875-0.496875-0.496875h-1.5v4.996875h1.996875v-4.5zM6.496875 3c0-0.271875-0.225-0.496875-0.496875-0.496875h-3c-0.271875 0-0.496875 0.225-0.496875 0.496875v6.496875h1.5v-0.99375c0-0.28125 0.225-0.50625 0.496875-0.50625 0.271875 0 0.496875 0.225 0.496875 0.50625v0.99375h1.5v-6.496875zM7.5 3.496875h1.5c0.825 0 1.5 0.675 1.5 1.5v4.5h0.496875c0.28125 0 0.50625 0.225 0.50625 0.50625 0 0.271875-0.225 0.496875-0.50625 0.496875h-9.99375c-0.28125 0-0.50625-0.225-0.50625-0.496875 0-0.28125 0.225-0.50625 0.50625-0.50625h0.496875v-6.496875c0-0.825 0.675-1.5 1.5-1.5h3c0.825 0 1.5 0.675 1.5 1.5v0.496875z" fill="currentColor"/>',
      ],
    })
    t.d(n, {}, { O: o })
  },
  DDGQ(e, n, t) {
    let o = (0, t("xvF4").a)({
      name: "person-regular-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.651367, y: 0.752441, width: 8.697075, height: 10.264526 },
        visualBounds: { x: 1.651367, y: 0.752441, width: 8.697075, height: 10.264526 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.651367, y: 0.752441, width: 8.697075, height: 10.264526 },
        center: { x: 5.999904, y: 5.884704 },
        insets: { top: 0.752441, right: 1.651558, bottom: 0.983033, left: 1.651367 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 5.999904, y: 5.884704 }, foreground: { x: 5.999904, y: 5.884704 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6 6.496875c2.278125 0 4.153125 1.74375 4.35 3.975 0.01875 0.28125-0.1875 0.515625-0.459375 0.54375-0.271875 0.01875-0.515625-0.178125-0.54375-0.45-0.15-1.725-1.59375-3.075-3.346875-3.075-1.7625 0-3.196875 1.35-3.346875 3.075-0.028125 0.271875-0.271875 0.46875-0.54375 0.45-0.271875-0.028125-0.478125-0.2625-0.459375-0.54375 0.196875-2.23125 2.071875-3.975 4.35-3.975z" fill="currentColor"/> <path d="M6 0.75c1.378125 0 2.49375 1.115625 2.49375 2.49375 0 1.378125-1.115625 2.49375-2.49375 2.49375-1.378125 0-2.49375-1.115625-2.49375-2.49375 0-1.378125 1.115625-2.49375 2.49375-2.49375zM6 1.753125c-0.825 0-1.490625 0.665625-1.490625 1.490625 0 0.825 0.665625 1.490625 1.490625 1.490625 0.825 0 1.490625-0.665625 1.490625-1.490625 0-0.825-0.665625-1.490625-1.490625-1.490625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(n, {}, { x: o })
  },
}
//# sourceMappingURL=219082.00bc6f8e1c.js.map
