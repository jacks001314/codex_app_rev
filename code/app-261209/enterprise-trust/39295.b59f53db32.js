export const __rspack_esm_ids = [39295]
export const __webpack_modules__ = {
  vzIk(e, t, n) {
    e.exports = n.p + "assets/setup-artwork.e90c7c504e.webp"
  },
  xG8A(e, t, n) {
    n.d(t, { WS: () => w, $x: () => C, Oy: () => A })
    var r = n("alUj"),
      o = n("niyd"),
      i = n("fo2r"),
      s = n("meUz"),
      a = n("IhIa"),
      l = n("VsZQ"),
      c = n("MQPm"),
      d = n("Ko9s"),
      u = n("SGsN"),
      m = n("YYwy"),
      p = n("IIBl"),
      g = n("v9CB"),
      f = n("OWtl"),
      h = n("WFY2"),
      v = n("pZTm"),
      x = n("LH8k"),
      b = n("TurB"),
      y = n("pjlf"),
      k = n("qle4"),
      _ = n("J7aR"),
      j = n("oynk"),
      S = n("dyNn"),
      I = n("Ld2s")
    function A(e) {
      let t,
        n = (0, o.c)(7),
        { composerMode: c, conversationId: b, cwd: y, followUpType: A } = e,
        C = (0, l.A)(),
        P = (0, i.gh)(f.u)
      return (
        n[0] !== c || n[1] !== b || n[2] !== y || n[3] !== A || n[4] !== C || n[5] !== P
          ? ((t = (e, t, n) => {
              if (e instanceof d.lO || e instanceof I.e || (e instanceof Error && "AbortError" === e.name)) return
              let o = n ?? (null == b ? "startup" : "request_submission"),
                i = (0, S.x)(e, o, b)
              if ((0, p.ym)(e)) return void P.get(u.Id).danger(C.formatMessage(p.Bw.rejected), { errorAnalytics: i })
              if (e instanceof j.a || (0, _.DB)(e) || (0, _.zY)(e) || e instanceof g.Kr)
                return void P.get(u.Id).danger(e.message, {
                  errorAnalytics: { ...i, toastId: "composerSubmitError.useComposerSubmitError" },
                })
              h.v.error("[Composer] submit failed", { safe: { mode: c, followUp: A }, sensitive: { cwd: y, error: e } })
              let l =
                "cloud" === c
                  ? void 0
                  : (0, m.t)(P, {
                      conversationId: b,
                      surface: "codex",
                      operation: o,
                      errorMessage: (0, s.Rt_)(e),
                      occurredAtMs: Date.now(),
                    })
              "worktree" === c
                ? P.get(u.Id).danger(w(e, C), { id: "composer.taskError", primaryAction: l, errorAnalytics: i })
                : P.get(u.Id).danger(
                    (function ({ error: e, composerMode: t, intl: n }) {
                      var o
                      let i = M(e, n)
                      if (null != i) return i
                      if (((o = e), (0, s.Rt_)(o).includes(k.bj)))
                        return n.formatMessage({
                          id: "composer.closedAgentError",
                          defaultMessage: "Ask parent to resume sub-agent to continue conversation",
                        })
                      let l = (0, s.Rt_)(e)
                      if (l === a.lr) return n.formatMessage(v.A.appInput)
                      let c = "cloud" === t,
                        d = e instanceof Error ? (0, x.d)(e) : null
                      if (d?.type === "missing_github_connector_link")
                        return c
                          ? n.formatMessage({
                              id: "composer.cloudTaskCreationError.missingGithubConnectorLink",
                              defaultMessage: "No GitHub connection. Reconnect your GitHub account in Plugins",
                            })
                          : n.formatMessage({
                              id: "composer.cloudTaskError.missingGithubConnectorLink",
                              defaultMessage: "No GitHub connection. Reconnect your GitHub account in Plugins",
                            })
                      let u = {
                        br: (0, r.jsx)("br", {}, `${c ? "cloud-" : ""}task-creation-error-break`),
                        error: d?.message ?? l,
                      }
                      return c
                        ? n.formatMessage(
                            {
                              id: "composer.cloudTaskCreationError.v2",
                              defaultMessage: "Error submitting message{br}{error}",
                            },
                            u,
                          )
                        : n.formatMessage(
                            { id: "composer.cloudTaskError.v2", defaultMessage: "Error submitting message{br}{error}" },
                            u,
                          )
                    })({ error: e, composerMode: c, intl: C }),
                    { id: t, primaryAction: l, errorAnalytics: i },
                  )
            }),
            (n[0] = c),
            (n[1] = b),
            (n[2] = y),
            (n[3] = A),
            (n[4] = C),
            (n[5] = P),
            (n[6] = t))
          : (t = n[6]),
        t
      )
    }
    function w(e, t) {
      if ((0, s.Rt_)(e) === a.lr) return t.formatMessage(v.A.appInput)
      let n = M(e, t)
      return null != n
        ? n
        : (0, S.A)(e)
          ? t.formatMessage({
              id: "composer.worktreeSetupFailed",
              defaultMessage: "Worktree setup failed. Check .codex/environments for a setup script",
            })
          : t.formatMessage(
              { id: "composer.localTaskError.v2", defaultMessage: "Error starting chat{br}{error}" },
              { br: (0, r.jsx)("br", {}), error: (0, s.Rt_)(e) },
            )
    }
    function M(e, t) {
      var n, r
      let o
      return (
        C(e, t) ??
        (function (e, t) {
          switch ((0, s.Rt_)(e)) {
            case y.JS:
              return t.formatMessage({
                id: "composer.browserTabMentions.contextLimitExceeded",
                defaultMessage:
                  "This message includes too much browser tab context. Remove some tab mentions and try again",
              })
            case y.Jg:
              return t.formatMessage(
                {
                  id: "composer.browserTabMentions.limitExceeded",
                  defaultMessage: "You can mention up to {limit} browser tabs per message",
                },
                { limit: s.s3R },
              )
            default:
              return null
          }
        })(e, t) ??
        ((n = e),
        (r = t),
        (o = (0, s.Rt_)(n)).includes(b.fX)
          ? r.formatMessage({
              id: "composer.submitToast.missingWorkingDirectory",
              defaultMessage: "The worktree no longer exists",
            })
          : o.includes(b.V4)
            ? r.formatMessage({
                id: "composer.submitToast.workspaceStatusUnavailable",
                defaultMessage: "Couldn't check worktree status",
              })
            : null)
      )
    }
    function C(e, t) {
      return (0, s.Rt_)(e) === c.W
        ? t.formatMessage({
            id: "composer.threadReferences.toolUnavailable",
            defaultMessage: "Chat references aren't available here. Remove them or start a new chat",
          })
        : null
    }
  },
  oynk(e, t, n) {
    n.d(t, {}, { a: class extends Error {} })
  },
  dyNn(e, t, n) {
    var r = n("D015"),
      o = n("AOU6"),
      i = n("gfcY"),
      s = n("ASxG"),
      a = n("lqHG"),
      l = n("w5lF"),
      c = n("v9CB"),
      d = n("eShZ"),
      u = n("CDw0"),
      m = n("J7aR"),
      p = n("oynk")
    let g = "worktree_init_failed",
      f = s.Ikc({ data: s.Ikc({ code: s.euz(g) }) }),
      h = s.Ikc({
        jsonRpcCode: s.aig().optional(),
        code: s
          .aig()
          .optional()
          .catch(void 0),
      })
    function v(e) {
      return f.safeParse(e).success
    }
    n.d(
      t,
      {},
      {
        A: v,
        x: function (e, t, n) {
          var s, f, x, b
          let y,
            k,
            _,
            j,
            S,
            I,
            A,
            w = e instanceof a.EZ ? e.result : void 0,
            M = w?.status === "created" ? w.conversationId : (n ?? void 0),
            C = w?.status === "created" ? w.firstTurn : w,
            P = (0, u.KT)(e),
            R =
              ((s = e),
              (f = C?.status === "outcome-unknown" ? C.requestId : P?.requestId),
              (y = s instanceof d.FetchError ? s : void 0),
              (k = (0, l.gT)(y?.diagnosticError ?? (s instanceof Error ? s : void 0))),
              (_ = y?.responseRequestIds),
              (j = f ?? k.requestId ?? _?.requestId),
              (S = s instanceof c.Kr ? s.status : y?.responseStatus),
              {
                ...k,
                errorCode: l.m.parse(y?.errorCode) ?? k.backingError?.errorCode,
                statusCode: (0, r.At)(S) ?? k.backingError?.statusCode,
                requestId: l.gg.parse(j?.toString()),
                serverRequestId: k.serverRequestId ?? l.gg.parse(_?.serverRequestId),
              }),
            N = ((x = e), (I = h.safeParse(x).data), null == (A = I?.jsonRpcCode ?? I?.code) ? {} : (0, i.SK)(A, x)),
            E = R.errorCode ?? N["app_server.error_code"]?.toString(),
            T =
              C?.status === "failed"
                ? "thread_start_failed"
                : (C?.status ??
                  P?.stage ??
                  N["app_server.failure_reason"] ??
                  ((b = e) instanceof o.ee
                    ? "request_rejected"
                    : b instanceof d.FetchError
                      ? (b.errorKind ?? "fetch_failed")
                      : b instanceof c.Kr
                        ? b.deliveryUnknown
                          ? "outcome-unknown"
                          : "messaging_failed"
                        : b instanceof p.a
                          ? "workspace_changed"
                          : (0, m.DB)(b)
                            ? "model_unavailable"
                            : (0, m.zY)(b)
                              ? "config_unavailable"
                              : v(b)
                                ? g
                                : "unknown"))
          return {
            toastId: "composer_submit_failed",
            operation: t,
            errorCategory: "conversation",
            conversationId: M,
            apiErrorCode: E,
            retryable: e instanceof d.FetchError ? e.retryable : void 0,
            userFacingError: {
              ...R,
              surface: "CHATGPT_USER_FACING_ERROR_SURFACE_CODEX",
              errorCategory: "CHATGPT_USER_FACING_ERROR_CATEGORY_CONVERSATION",
              taskId: M,
              errorCode: E ?? T,
              errorReason: T,
            },
          }
        },
      },
    )
  },
  Laxs(e, t, n) {
    var r = n("alUj"),
      o = n("niyd"),
      i = n("fo2r"),
      s = n("AApV"),
      a = n("VsZQ"),
      l = n("Uokk"),
      c = n("ygO2"),
      d = n("SGsN"),
      u = n("Yewb"),
      m = n("OWtl"),
      p = n("rLsS"),
      g = n("xXs9"),
      f = n("fUey")
    function h() {
      return { status: "unavailable" }
    }
    n.d(
      t,
      {},
      {
        z: function (e) {
          let t,
            n,
            v,
            x,
            b,
            y = (0, o.c)(21),
            { connectorId: k, disabled: _, reconnect: j, compact: S } = e,
            I = void 0 !== S && S,
            A = (0, i.gh)(m.u)
          y[0] !== k ? ((t = (0, f.Pt)(k)), (y[0] = k), (y[1] = t)) : (t = y[1])
          let w = t,
            M = (0, a.A)(),
            { status: C } = (0, u.XY)(),
            [P, R] = (0, s.useState)(!1),
            N = P || null != C,
            E = I ? "ghostActive" : "accent",
            T = _ || N,
            U = I ? "menuRow" : "dialog"
          return (
            y[2] !== k || y[3] !== M || y[4] !== w || y[5] !== A
              ? ((n = () => {
                  ;(R(!0),
                    (0, p.X_)(A, k, { allowGitLab: !0 })
                      .catch(h)
                      .then((e) => {
                        if ("unavailable" === e.status)
                          return void A.get(d.Id).danger(
                            M.formatMessage(
                              {
                                id: "environmentSetup.repositoryPicker.connectProvider.unavailable",
                                defaultMessage: "{provider} could not be loaded. Try again",
                              },
                              { provider: w },
                            ),
                            {
                              errorAnalytics: {
                                toastId: "environmentSetup.repositoryPicker.connectGithub.unavailable",
                              },
                            },
                          )
                      })
                      .finally(() => {
                        R(!1)
                      }))
                }),
                (y[2] = k),
                (y[3] = M),
                (y[4] = w),
                (y[5] = A),
                (y[6] = n))
              : (n = y[6]),
            y[7] !== I || y[8] !== k
              ? ((v = I ? (0, r.jsx)(g.R, { connectorId: k, compact: !0 }) : null), (y[7] = I), (y[8] = k), (y[9] = v))
              : (v = y[9]),
            y[10] !== w || y[11] !== j
              ? ((x = j
                  ? (0, r.jsx)(l.A, {
                      id: "restricted.environmentSetup.repositoryPicker.reconnectAction.provider",
                      defaultMessage: "Reconnect {provider}",
                      values: { provider: w },
                    })
                  : (0, r.jsx)(l.A, {
                      id: "restricted.environmentSetup.repositoryPicker.connectAction.provider",
                      defaultMessage: "Connect {provider}",
                      values: { provider: w },
                    })),
                (y[10] = w),
                (y[11] = j),
                (y[12] = x))
              : (x = y[12]),
            y[13] !== N || y[14] !== E || y[15] !== T || y[16] !== U || y[17] !== n || y[18] !== v || y[19] !== x
              ? ((b = (0, r.jsxs)(c.$, {
                  "aria-busy": N,
                  color: E,
                  disabled: T,
                  loading: N,
                  size: U,
                  onClick: n,
                  children: [v, x],
                })),
                (y[13] = N),
                (y[14] = E),
                (y[15] = T),
                (y[16] = U),
                (y[17] = n),
                (y[18] = v),
                (y[19] = x),
                (y[20] = b))
              : (b = y[20]),
            b
          )
        },
      },
    )
  },
  nv0p(e, t, n) {
    var r = n("alUj"),
      o = n("niyd"),
      i = n("fo2r"),
      s = n("AApV"),
      a = n("ho10"),
      l = n("VsZQ"),
      c = n("Uokk"),
      d = n("H5Qk"),
      u = n("To5n"),
      m = n("gBBO"),
      p = n("ygO2"),
      g = n("fUne"),
      f = n("mUDD"),
      h = n("eA5w"),
      v = n("Yq5H"),
      x = n("OWtl"),
      b = n("Bc5r"),
      y = n("YE5J"),
      k = n("BExl"),
      _ = n("vzIk")
    function j(e) {
      let { repository: t } = e
      return t.id
    }
    let S = (0, d.YK)({
        pending: { id: "cloudEnvironment.provider.creating", defaultMessage: "Creating\u2026" },
        idle: { id: "cloudEnvironment.provider.create", defaultMessage: "Create environment" },
      }),
      I = (0, d.YK)({
        pending: { id: "restricted.environmentSetup.create.starting", defaultMessage: "Starting setup\u2026" },
        idle: { id: "restricted.environmentSetup.create.startSetup", defaultMessage: "Get started" },
      })
    n.d(
      t,
      {},
      {
        CloudEnvironmentCreateDialog: function (e) {
          let t,
            n,
            d,
            A,
            w,
            M,
            C,
            P,
            R,
            N,
            E,
            T,
            U,
            G,
            D,
            L,
            O,
            z,
            B,
            $,
            Y,
            q,
            H,
            F,
            W = (0, o.c)(77),
            { onClose: K, onStartSetup: Q } = e,
            V = (0, i.gh)(x.u)
          W[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = { hostId: (0, h.Y)(), cwd: null }), (W[0] = t))
            : (t = W[0])
          let Z = (0, v.D)(t),
            X = (0, l.A)(),
            J = (0, u.Zp)(),
            ee = (0, u.zy)(),
            et = (0, b.M0)()
          W[1] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (W[1] = n)) : (n = W[1])
          let [en, er] = (0, s.useState)(n),
            [eo, ei] = (0, s.useState)(!1),
            es = (0, i.Ul)(null),
            [ea, el] = (0, s.useState)(null)
          W[2] !== es || W[3] !== ea
            ? ((d = es && (0, m.s)(es, ea) ? ea : null), (W[2] = es), (W[3] = ea), (W[4] = d))
            : (d = W[4])
          let ec = d
          ea && !ec && el(null)
          let ed = (0, i._U)(null, es),
            [eu, em] = (0, s.useState)(!1)
          ;((0, s.useRef)(null),
            W[5] !== ed || W[6] !== Z || W[7] !== en.length || W[8] !== ec || W[9] !== eo
              ? ((A =
                  !eo &&
                  (ec
                    ? ec.name.trim().length > 0 && ed?.some((e) => e.providerId === ec.id)
                    : en.length > 0 && !Z.isLoading)),
                (W[5] = ed),
                (W[6] = Z),
                (W[7] = en.length),
                (W[8] = ec),
                (W[9] = eo),
                (W[10] = A))
              : (A = W[10]))
          let ep = A,
            eg = ec ? S : I,
            ef = "/connector/oauth_callback" !== ee.pathname
          ;(W[11] !== K || W[12] !== eo
            ? ((w = (e) => {
                e || eo || K()
              }),
              (W[11] = K),
              (W[12] = eo),
              (W[13] = w))
            : (w = W[13]),
            W[14] !== ep ||
            W[15] !== es ||
            W[16] !== X ||
            W[17] !== Z ||
            W[18] !== J ||
            W[19] !== et ||
            W[20] !== K ||
            W[21] !== Q ||
            W[22] !== en ||
            W[23] !== V ||
            W[24] !== ec ||
            W[25] !== eo
              ? ((M = (e) => {
                  e.preventDefault()
                  let t = en[0]
                  if (null == t || eo || Z.isLoading) return
                  ei(!0)
                  let n = (0, y.K)(V, X, {
                    name: t.repository.name,
                    repositorySelections: en,
                    modelSettings: Z,
                    networkPolicy: { type: "restricted", presets: ["package_managers"], egress_rules: [] },
                  })
                  ;((0, a.flushSync)(() => {
                    ;(Q?.(), K(), et(n, (0, h.Y)()))
                  }),
                    (0, y.p)(V, X, J, n))
                }),
                (W[14] = ep),
                (W[15] = es),
                (W[16] = X),
                (W[17] = Z),
                (W[18] = J),
                (W[19] = et),
                (W[20] = K),
                (W[21] = Q),
                (W[22] = en),
                (W[23] = V),
                (W[24] = ec),
                (W[25] = eo),
                (W[26] = M))
              : (M = W[26]),
            W[27] === Symbol.for("react.memo_cache_sentinel")
              ? ((C = (0, r.jsx)("img", {
                  className: "h-24 w-36 shrink-0 self-center object-contain",
                  alt: "",
                  draggable: !1,
                  src: _,
                })),
                (W[27] = C))
              : (C = W[27]),
            W[28] !== en ? ((P = en.map(j)), (W[28] = en), (W[29] = P)) : (P = W[29]),
            W[30] === Symbol.for("react.memo_cache_sentinel")
              ? ((R = (0, r.jsx)(g.L3, {
                  className: "heading-lg font-semibold",
                  children: (0, r.jsx)(c.A, {
                    id: "restricted.environmentSetup.create.title",
                    defaultMessage: "Create a cloud environment",
                  }),
                })),
                (W[30] = R))
              : (R = W[30]),
            W[31] !== ec
              ? ((N = (0, r.jsx)(g.rr, {
                  className: "text-base text-secondary",
                  children: ec
                    ? (0, r.jsx)(c.A, {
                        id: "cloudEnvironment.provider.description",
                        defaultMessage: "Chats will run on your selected provider. Add repositories if needed.",
                      })
                    : (0, r.jsx)(c.A, {
                        id: "environmentSetup.create.reusableSetupDescription",
                        defaultMessage:
                          "Codex helps you set up the tools your repositories need. Reuse that setup across cloud chats.",
                      }),
                })),
                (W[31] = ec),
                (W[32] = N))
              : (N = W[32]),
            W[33] !== es ? ((E = !1), (W[33] = es), (W[34] = E)) : (E = W[34]),
            W[35] !== N || W[36] !== E
              ? ((T = (0, r.jsxs)(r.Fragment, { children: [R, N, E] })), (W[35] = N), (W[36] = E), (W[37] = T))
              : (T = W[37]),
            W[38] !== en
              ? ((U = (e, t) => {
                  er(
                    t
                      ? [...en, e]
                      : en.filter((t) => {
                          let { repository: n } = t
                          return n.id !== e.repository.id
                        }),
                  )
                }),
                (W[38] = en),
                (W[39] = U))
              : (U = W[39]),
            W[40] !== eo || W[41] !== T || W[42] !== U || W[43] !== P
              ? ((G = (0, r.jsx)(k.CloudEnvironmentRepositoryPicker, {
                  disabled: eo,
                  selectedRepositoryIds: P,
                  header: T,
                  onChange: U,
                })),
                (W[40] = eo),
                (W[41] = T),
                (W[42] = U),
                (W[43] = P),
                (W[44] = G))
              : (G = W[44]),
            W[45] !== eu || W[46] !== ec
              ? ((D =
                  ec &&
                  eu &&
                  (0, r.jsx)("span", {
                    role: "alert",
                    children: (0, r.jsx)(c.A, {
                      id: "cloudEnvironment.provider.saveError",
                      defaultMessage: "Couldn\u2019t confirm creation. Try again or choose another provider.",
                    }),
                  })),
                (W[45] = eu),
                (W[46] = ec),
                (W[47] = D))
              : (D = W[47]),
            W[48] !== en.length
              ? ((L = (0, r.jsx)("span", {
                  className: "me-auto text-sm text-secondary select-none",
                  "aria-live": "polite",
                  children: (0, r.jsx)(c.A, {
                    id: "environmentSetup.create.repositorySelectionCount",
                    defaultMessage: "{count, plural, =0 {None selected} one {# selected} other {# selected}}",
                    values: { count: en.length },
                  }),
                })),
                (W[48] = en.length),
                (W[49] = L))
              : (L = W[49]),
            W[50] === Symbol.for("react.memo_cache_sentinel")
              ? ((O = (0, r.jsx)(c.A, { id: "restricted.environmentSetup.create.cancel", defaultMessage: "Cancel" })),
                (W[50] = O))
              : (O = W[50]),
            W[51] !== K || W[52] !== eo
              ? ((z = (0, r.jsx)(p.$, {
                  color: "secondary",
                  disabled: eo,
                  onClick: K,
                  size: "dialog",
                  type: "button",
                  children: O,
                })),
                (W[51] = K),
                (W[52] = eo),
                (W[53] = z))
              : (z = W[53]))
          let eh = !ep
          return (
            W[54] !== eg.idle || W[55] !== eg.pending || W[56] !== X || W[57] !== eo
              ? ((B = X.formatMessage(eo ? eg.pending : eg.idle)),
                (W[54] = eg.idle),
                (W[55] = eg.pending),
                (W[56] = X),
                (W[57] = eo),
                (W[58] = B))
              : (B = W[58]),
            W[59] !== eh || W[60] !== B
              ? (($ = (0, r.jsx)(p.$, { color: "primary", disabled: eh, size: "dialog", type: "submit", children: B })),
                (W[59] = eh),
                (W[60] = B),
                (W[61] = $))
              : ($ = W[61]),
            W[62] !== L || W[63] !== z || W[64] !== $
              ? ((Y = (0, r.jsxs)(f.Es, { className: "flex-wrap", expandSingleButton: !1, children: [L, z, $] })),
                (W[62] = L),
                (W[63] = z),
                (W[64] = $),
                (W[65] = Y))
              : (Y = W[65]),
            W[66] !== G || W[67] !== D || W[68] !== Y
              ? ((q = (0, r.jsxs)("div", { className: "flex min-h-0 flex-col gap-5 pt-6", children: [G, D, Y] })),
                (W[66] = G),
                (W[67] = D),
                (W[68] = Y),
                (W[69] = q))
              : (q = W[69]),
            W[70] !== q || W[71] !== M
              ? ((H = (0, r.jsxs)(f.R4, { as: "form", size: "viewport", onSubmit: M, children: [C, q] })),
                (W[70] = q),
                (W[71] = M),
                (W[72] = H))
              : (H = W[72]),
            W[73] !== H || W[74] !== ef || W[75] !== w
              ? ((F = (0, r.jsx)(g.lG, { open: ef, size: "beacon", onOpenChange: w, children: H })),
                (W[73] = H),
                (W[74] = ef),
                (W[75] = w),
                (W[76] = F))
              : (F = W[76]),
            F
          )
        },
      },
    )
  },
  Jd1d(e, t, n) {
    var r = n("alUj"),
      o = n("niyd"),
      i = n("Uokk"),
      s = n("ygO2"),
      a = n("FrrB"),
      l = n("Laxs"),
      c = n("xXs9"),
      d = n("fUey")
    function u() {
      return (0, r.jsx)("br", {})
    }
    n.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            n,
            m,
            p,
            g,
            f = (0, o.c)(23),
            {
              connectorId: h,
              connectionIcon: v,
              connectionMessage: x,
              connectionAction: b,
              disabled: y,
              reconnect: k,
              status: _,
              onRetry: j,
            } = e
          f[0] !== h ? ((t = (0, d.Pt)(h)), (f[0] = h), (f[1] = t)) : (t = f[1])
          let S = t
          if ("error" === _) {
            let e, t, o
            ;(f[2] !== S
              ? ((e = (0, r.jsx)(i.A, {
                  id: "restricted.environmentSetup.repositoryPicker.connectionError.provider",
                  defaultMessage: "{provider} connections couldn\u2019t load",
                  values: { provider: S },
                })),
                (f[2] = S),
                (f[3] = e))
              : (e = f[3]),
              (n = e),
              f[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, r.jsx)(i.A, {
                    id: "restricted.environmentSetup.repositoryPicker.retryConnection",
                    defaultMessage: "Try again",
                  })),
                  (f[4] = t))
                : (t = f[4]),
              f[5] !== y || f[6] !== j
                ? ((o = (0, r.jsx)(s.$, { color: "accent", disabled: y, onClick: j, size: "dialog", children: t })),
                  (f[5] = y),
                  (f[6] = j),
                  (f[7] = o))
                : (o = f[7]),
              (m = o))
          } else if ("disabled" === _) {
            let e
            ;(f[8] !== S
              ? ((e = (0, r.jsx)(i.A, {
                  id: "restricted.environmentSetup.repositoryPicker.blockedGuidance.provider",
                  defaultMessage:
                    "{provider} isn\u2019t enabled in this workspace<br></br>Ask a workspace admin to enable the {provider} plugin",
                  values: { provider: S, br: u },
                })),
                (f[8] = S),
                (f[9] = e))
              : (e = f[9]),
              (n = e))
          } else {
            let e
            ;((n = x),
              f[10] !== b || f[11] !== h || f[12] !== y || f[13] !== k
                ? ((e = b ?? (0, r.jsx)(l.z, { connectorId: h, disabled: y, reconnect: k })),
                  (f[10] = b),
                  (f[11] = h),
                  (f[12] = y),
                  (f[13] = k),
                  (f[14] = e))
                : (e = f[14]),
              (m = e))
          }
          return (
            f[15] !== v || f[16] !== h || f[17] !== _
              ? ((p = "connect" === _ ? (v ?? (0, r.jsx)(c.R, { connectorId: h })) : void 0),
                (f[15] = v),
                (f[16] = h),
                (f[17] = _),
                (f[18] = p))
              : (p = f[18]),
            f[19] !== m || f[20] !== n || f[21] !== p
              ? ((g = (0, r.jsx)(a.A, {
                  className: "flex-1 select-none",
                  title: null,
                  description: n,
                  actions: m,
                  illustration: p,
                  illustrationSize: "icon",
                })),
                (f[19] = m),
                (f[20] = n),
                (f[21] = p),
                (f[22] = g))
              : (g = f[22]),
            g
          )
        },
      },
    )
  },
  xXs9(e, t, n) {
    n.d(t, { R: () => m })
    var r = n("alUj"),
      o = n("niyd")
    let i = (0, n("xvF4").a)({
      name: "github-logo-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
        visualBounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
        center: { x: 7.999878, y: 7.802491 },
        insets: { top: 1.300293, right: 1.333496, bottom: 1.695312, left: 1.333252 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999878, y: 7.802491 }, foreground: { x: 7.999878, y: 7.802491 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.3c3.6875 0 6.6625 2.9875 6.6625 6.6625 0 1.4-0.4375 2.7625-1.25 3.9-0.8125 1.1375-1.9625 1.9875-3.2875 2.425-0.3375 0.075-0.4625-0.1375-0.4625-0.3125 0-0.225 0.0125-0.9375 0.0125-1.8375 0-0.625-0.2125-1.025-0.45-1.225 1.4875-0.175 3.0375-0.7375 3.0375-3.3 0-0.725-0.25-1.325-0.675-1.7875 0.0625-0.1625 0.3-0.85-0.075-1.7625 0 0-0.55-0.1875-1.825 0.675-0.5375-0.15-1.1-0.225-1.675-0.225-0.5625 0-1.125 0.075-1.6625 0.225-1.275-0.85-1.8375-0.675-1.8375-0.675-0.3625 0.9125-0.125 1.6-0.0625 1.7625-0.425 0.4625-0.6875 1.0625-0.6875 1.7875 0 2.55 1.55 3.125 3.0375 3.3-0.1875 0.1625-0.3625 0.45-0.425 0.8875-0.3875 0.175-1.3375 0.4625-1.9375-0.55-0.125-0.2-0.5-0.6875-1.025-0.6875-0.5625 0.0125-0.225 0.325 0 0.45 0.2875 0.15 0.6125 0.75 0.6875 0.9375 0.1375 0.375 0.5625 1.0875 2.2375 0.7875 0 0.55 0.0125 1.075 0.0125 1.2375 0 0.175-0.125 0.375-0.4625 0.3125-1.325-0.4375-2.475-1.2875-3.3-2.425-0.8125-1.1375-1.25-2.5-1.25-3.9 0-3.675 2.975-6.6625 6.6625-6.6625z" fill="currentColor"/>',
      ],
    })
    var s = n("on57"),
      a = n("HOLv"),
      l = n("qQgp"),
      c = n("KoNM"),
      d = n("fUey")
    let u = { [d.Lw.GitHub]: l.A, [d.Lw.GitLab]: c.A }
    function m(e) {
      let t,
        n,
        l = (0, o.c)(10),
        { connectorId: c, compact: m, className: p } = e,
        g = void 0 !== m && m,
        f = (0, d.Pt)(c)
      if (g && f === d.Lw.GitHub) {
        let e, t
        return (
          l[0] !== p ? ((e = (0, s.A)("shrink-0", p)), (l[0] = p), (l[1] = e)) : (e = l[1]),
          l[2] !== e
            ? ((t = (0, r.jsx)(a.I, { asset: i, alignment: "composite", className: e })), (l[2] = e), (l[3] = t))
            : (t = l[3]),
          t
        )
      }
      let h = u[f]
      return (
        l[4] !== p || l[5] !== g
          ? ((t = g ? (0, s.A)("icon-xs shrink-0", p) : p), (l[4] = p), (l[5] = g), (l[6] = t))
          : (t = l[6]),
        l[7] !== h || l[8] !== t
          ? ((n = (0, r.jsx)(h, { className: t })), (l[7] = h), (l[8] = t), (l[9] = n))
          : (n = l[9]),
        n
      )
    }
  },
  BExl(e, t, n) {
    n.d(t, { CloudEnvironmentRepositoryPicker: () => Y })
    var r = n("alUj"),
      o = n("niyd"),
      i = n("on57"),
      s = n("i5ac"),
      a = n.n(s),
      l = n("fo2r"),
      c = n("AApV"),
      d = n("VsZQ"),
      u = n("Uokk"),
      m = n("Rvvc"),
      p = n("ygO2"),
      g = n("NXhR"),
      f = n("mUDD"),
      h = n("Ot7V"),
      v = n("evwP"),
      x = n("FrrB"),
      b = n("okCa"),
      y = n("RNul"),
      k = n("mYWF"),
      _ = n("OWtl"),
      j = n("S5Ho"),
      S = n("LH8k"),
      I = n("GEsy"),
      A = n("VPEh"),
      w = n("Jd1d"),
      M = n("rLsS"),
      C = n("fUey"),
      P = n("HFi9"),
      R = n.n(P),
      N = n("H5Qk"),
      E = n("MrQ5"),
      T = n("bVeK"),
      U = n("X3K1"),
      G = n("xXs9")
    let D = (0, N.zR)({
      id: "environmentSetup.repositoryPicker.connection.manageProviderConnections",
      defaultMessage: "Manage {provider} connections",
    })
    function L(e) {
      let t,
        n,
        s,
        a,
        c,
        g,
        f,
        v,
        x,
        b,
        y,
        k,
        S,
        I,
        A,
        w = (0, o.c)(57),
        {
          connector: P,
          connectors: N,
          disabled: L,
          headerAlignment: $,
          configureInAccountMenu: Y,
          browsing: q,
          connectorsPending: H,
          getConfigureHref: F,
          onChange: W,
        } = e,
        K = (0, l.gh)(_.u),
        Q = (0, d.A)()
      w[0] !== P ? ((t = P ?? {}), (w[0] = P), (w[1] = t)) : (t = w[1])
      let { id: V, linkId: Z, link: X, accountLabel: J } = t,
        ee = V ?? m.qD,
        et = (0, C.Pt)(ee),
        en = "github" === C.Gq[et].accountHandleSource && null == Z
      w[2] !== P ? ((n = (0, M.jh)(P)), (w[2] = P), (w[3] = n)) : (n = w[3])
      let er = "connected" === n.status
      w[4] !== ee || w[5] !== Z
        ? ((s = { connectorId: ee, linkId: Z }), (w[4] = ee), (w[5] = Z), (w[6] = s))
        : (s = w[6])
      let eo = en && !L && er
      w[7] !== eo ? ((a = { enabled: eo }), (w[7] = eo), (w[8] = a)) : (a = w[8])
      let { data: ei, isError: es, isPending: ea } = (0, l._U)(j.cd, s, a)
      w[9] !== ei || w[10] !== X?.owner_profile?.nickname || w[11] !== en
        ? ((c = en ? ei : X?.owner_profile?.nickname?.trim()),
          (w[9] = ei),
          (w[10] = X?.owner_profile?.nickname),
          (w[11] = en),
          (w[12] = c))
        : (c = w[12])
      let el = c,
        ec = q && (!en || !es) && !!el,
        ed = H || (q && en && ea)
      w[13] !== q || w[14] !== ee || w[15] !== N || w[16] !== L || w[17] !== F || w[18] !== Q || w[19] !== K
        ? ((g = Object.entries(R()(N, B))),
          (f = N.length > 1 || q),
          (v = q
            ? g.map((e) => {
                let [t, n] = e,
                  o =
                    n.find((e) => {
                      let { id: t } = e
                      return t === ee
                    }) ?? n[0]
                if (null == o) return null
                let i = F(o.id)
                return (0, r.jsx)(
                  E.ms.Item,
                  {
                    disabled: L,
                    href: i,
                    leftIcon: (0, r.jsx)(G.R, { connectorId: o.id, compact: !0 }),
                    "aria-label": Q.formatMessage(D, { provider: t }),
                    onClick: (e) => {
                      ;((0, h.PQ)({
                        event: e,
                        href: i,
                        initiator: "open_in_browser_bridge",
                        openTarget: "external-browser",
                      }),
                        (0, M.pI)(K, "none"))
                    },
                    children: g.length > 1 ? t : (0, r.jsx)(u.A, { ...D, values: { provider: t } }),
                  },
                  t,
                )
              })
            : null),
          (w[13] = q),
          (w[14] = ee),
          (w[15] = N),
          (w[16] = L),
          (w[17] = F),
          (w[18] = Q),
          (w[19] = K),
          (w[20] = g),
          (w[21] = f),
          (w[22] = v))
        : ((g = w[20]), (f = w[21]), (v = w[22]))
      let eu = v,
        em = ec
          ? {
              describedBy: "cloud-environment-repo-account",
              role: "group",
              label: Q.formatMessage(
                {
                  id: "restricted.environmentSetup.repositoryPicker.connection.browsingAs.provider",
                  defaultMessage: "Browsing {provider} as @{handle}",
                },
                { provider: et, handle: el },
              ),
              content: (0, r.jsx)("span", { className: "truncate", children: el }),
            }
          : {
              describedBy: void 0,
              role: void 0,
              label: void 0,
              content: ed
                ? (0, r.jsx)(U.X, { as: "span", className: "w-64 max-w-full", size: "sm" })
                : (0, r.jsx)("span", { className: "truncate", children: J ?? et }),
            }
      ;(w[23] !== ee
        ? ((x = (0, r.jsx)(G.R, { connectorId: ee, compact: !0 })), (w[23] = ee), (w[24] = x))
        : (x = w[24]),
        w[25] !== em.content || w[26] !== em.label || w[27] !== em.role
          ? ((b = (0, r.jsx)("span", {
              id: "cloud-environment-repo-account",
              className: "flex h-5 min-w-0 items-center",
              role: em.role,
              "aria-label": em.label,
              children: em.content,
            })),
            (w[25] = em.content),
            (w[26] = em.label),
            (w[27] = em.role),
            (w[28] = b))
          : (b = w[28]),
        w[29] !== f ? ((y = f ? (0, r.jsx)(T.Aq_, {}) : null), (w[29] = f), (w[30] = y)) : (y = w[30]),
        w[31] !== y || w[32] !== x || w[33] !== b
          ? ((k = (0, r.jsxs)(r.Fragment, { children: [x, b, y] })), (w[31] = y), (w[32] = x), (w[33] = b), (w[34] = k))
          : (k = w[34]))
      let ep = k,
        eg = "start" === $ ? "justify-start" : "justify-center"
      return (
        w[35] !== eg
          ? ((S = (0, i.A)("flex min-h-7 max-w-full min-w-0 items-center gap-2 text-sm text-secondary", eg)),
            (w[35] = eg),
            (w[36] = S))
          : (S = w[36]),
        w[37] !== em.describedBy ||
        w[38] !== J ||
        w[39] !== q ||
        w[40] !== Y ||
        w[41] !== ep ||
        w[42] !== ee ||
        w[43] !== N ||
        w[44] !== L ||
        w[45] !== $ ||
        w[46] !== Q ||
        w[47] !== Z ||
        w[48] !== eu ||
        w[49] !== W ||
        w[50] !== et ||
        w[51] !== g ||
        w[52] !== f
          ? ((I = f
              ? (0, r.jsxs)(E.Ab, {
                  align: "end",
                  contentMaxHeight: "list",
                  contentWidth: "menu",
                  disabled: L,
                  triggerButton: (0, r.jsx)(p.$, {
                    className: (0, i.A)("max-w-full", "start" === $ && !Y && "-ms-2"),
                    allowShrink: !0,
                    "aria-describedby": em.describedBy,
                    "aria-label": Q.formatMessage(
                      {
                        id: "restricted.environmentSetup.repositoryPicker.connection.selectionLabel.provider",
                        defaultMessage: "{provider} connection: {connection}",
                      },
                      { provider: et, connection: J ?? "" },
                    ),
                    color: "ghostSecondary",
                    disabled: L,
                    size: "settingsAction",
                    radius: "full",
                    children: ep,
                  }),
                  children: [
                    (0, r.jsxs)(E.ms.Group, {
                      children: [
                        (0, r.jsx)(E.ms.SectionLabel, {
                          children: (0, r.jsx)(u.A, {
                            id: "environmentSetup.repositoryPicker.connection.selectConnection",
                            defaultMessage: "Select connection",
                          }),
                        }),
                        N.map((e) =>
                          (0, r.jsx)(
                            E.ms.Item,
                            {
                              leftIcon: (0, r.jsx)(G.R, { connectorId: e.id, compact: !0 }),
                              RightIcon: e.id === ee && e.linkId === Z ? T.ALZ : void 0,
                              onSelect: () => W(e),
                              children:
                                e.accountLabel !== e.name
                                  ? (0, r.jsx)("span", {
                                      className: "flex min-w-0 items-center gap-2",
                                      children: (0, r.jsx)(u.A, {
                                        id: "environmentSetup.repositoryPicker.connection.accountAndProvider",
                                        defaultMessage:
                                          "<account>{accountName}</account> <provider>{providerName}</provider>",
                                        values: {
                                          accountName: e.accountLabel,
                                          providerName: e.name,
                                          account: z,
                                          provider: O,
                                        },
                                      }),
                                    })
                                  : e.accountLabel,
                            },
                            `${e.id}:${e.linkId ?? ""}`,
                          ),
                        ),
                      ],
                    }),
                    q
                      ? (0, r.jsx)(E.ms.Group, {
                          children:
                            g.length > 1
                              ? (0, r.jsx)(E.ms.SubmenuItem, {
                                  trigger: (0, r.jsx)(E.ms.Item, {
                                    disabled: L,
                                    children: (0, r.jsx)(u.A, {
                                      id: "environmentSetup.repositoryPicker.connection.manageConnections",
                                      defaultMessage: "Manage connections",
                                    }),
                                  }),
                                  children: eu,
                                })
                              : eu,
                        })
                      : null,
                  ],
                })
              : (0, r.jsx)("div", {
                  className: (0, i.A)(
                    "flex min-w-0 items-center gap-1 text-base text-secondary",
                    "start" === $ && "-ms-1",
                  ),
                  children: ep,
                })),
            (w[37] = em.describedBy),
            (w[38] = J),
            (w[39] = q),
            (w[40] = Y),
            (w[41] = ep),
            (w[42] = ee),
            (w[43] = N),
            (w[44] = L),
            (w[45] = $),
            (w[46] = Q),
            (w[47] = Z),
            (w[48] = eu),
            (w[49] = W),
            (w[50] = et),
            (w[51] = g),
            (w[52] = f),
            (w[53] = I))
          : (I = w[53]),
        w[54] !== S || w[55] !== I
          ? ((A = (0, r.jsx)("div", { className: S, children: I })), (w[54] = S), (w[55] = I), (w[56] = A))
          : (A = w[56]),
        A
      )
    }
    function O(e) {
      return (0, r.jsx)("span", { className: "truncate text-tertiary", children: e }, "provider")
    }
    function z(e) {
      return (0, r.jsx)("span", { className: "truncate", children: e }, "account")
    }
    function B(e) {
      let { id: t } = e
      return (0, C.Pt)(t)
    }
    function $(e) {
      let t,
        n,
        i,
        s,
        g,
        f,
        v,
        x,
        b,
        y,
        k,
        S,
        I,
        A,
        w,
        C,
        P,
        R,
        N,
        U,
        G,
        D = (0, o.c)(76),
        { connectorId: L, disabled: O, installation: z, linkId: B, onChange: $ } = e,
        Y = (0, l.gh)(_.u),
        q = (0, d.A)(),
        [H, F] = (0, c.useState)(!1)
      D[0] !== L || D[1] !== B ? ((t = { connectorId: L, linkId: B }), (D[0] = L), (D[1] = B), (D[2] = t)) : (t = D[2])
      let W = !O
      D[3] !== W ? ((n = { enabled: W }), (D[3] = W), (D[4] = n)) : (n = D[4])
      let { data: K, isError: Q, isPending: V, refetch: Z } = (0, l._U)(j.ky, t, n)
      if (
        D[5] !== L ||
        D[6] !== K?.app_installation_url ||
        D[7] !== K?.memberships ||
        D[8] !== K?.other ||
        D[9] !== O ||
        D[10] !== z ||
        D[11] !== q ||
        D[12] !== $ ||
        D[13] !== H
      ) {
        let e, t, n, o, l, c, d, h
        ;(D[25] !== K?.memberships ? ((e = K?.memberships ?? []), (D[25] = K?.memberships), (D[26] = e)) : (e = D[26]),
          D[27] !== K?.other ? ((t = K?.other ?? []), (D[27] = K?.other), (D[28] = t)) : (t = D[28]))
        let _ = a()([...e, ...t], "id")
        ;((s = K?.app_installation_url ?? (L === m.qD ? m.rh : null)),
          D[29] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, r.jsx)(u.A, {
                id: "restricted.environmentSetup.repositoryPicker.organization.all",
                defaultMessage: "All",
              })),
              (D[29] = n))
            : (n = D[29]))
        let j = n
        ;((i = E.Ab),
          (x = "end"),
          (b = "list"),
          (y = "menu"),
          (k = O),
          (S = H),
          (I = F),
          D[30] !== z || D[31] !== q
            ? ((o =
                null == z
                  ? q.formatMessage({
                      id: "restricted.environmentSetup.repositoryPicker.organization.allSelectionLabel",
                      defaultMessage: "GitHub account: All repositories",
                    })
                  : q.formatMessage(
                      {
                        id: "restricted.environmentSetup.repositoryPicker.organization.selectedAccountLabel",
                        defaultMessage: "GitHub account: {account}",
                      },
                      { account: z.account_login },
                    )),
              (D[30] = z),
              (D[31] = q),
              (D[32] = o))
            : (o = D[32]))
        let A = z?.account_login ?? j
        ;(D[33] !== A
          ? ((l = (0, r.jsx)("span", { className: "truncate", children: A })), (D[33] = A), (D[34] = l))
          : (l = D[34]),
          D[35] === Symbol.for("react.memo_cache_sentinel") ? ((c = (0, r.jsx)(T.Aq_, {})), (D[35] = c)) : (c = D[35]),
          D[36] !== O || D[37] !== o || D[38] !== l
            ? ((g = (0, r.jsxs)(p.$, {
                className: "max-w-full",
                allowShrink: !0,
                "aria-label": o,
                color: "ghostSecondary",
                disabled: O,
                size: "settingsAction",
                radius: "full",
                children: [l, c],
              })),
              (D[36] = O),
              (D[37] = o),
              (D[38] = l),
              (D[39] = g))
            : (g = D[39]))
        let w = null == z ? T.ALZ : void 0
        ;(D[40] !== $ ? ((d = () => $(null)), (D[40] = $), (D[41] = d)) : (d = D[41]),
          D[42] !== w || D[43] !== d
            ? ((f = (0, r.jsx)(E.ms.Item, { RightIcon: w, onSelect: d, children: j })),
              (D[42] = w),
              (D[43] = d),
              (D[44] = f))
            : (f = D[44]),
          D[45] !== z?.id || D[46] !== $
            ? ((h = (e) =>
                (0, r.jsx)(
                  E.ms.Item,
                  { RightIcon: e.id === z?.id ? T.ALZ : void 0, onSelect: () => $(e), children: e.account_login },
                  e.id,
                )),
              (D[45] = z?.id),
              (D[46] = $),
              (D[47] = h))
            : (h = D[47]),
          (v = _.map(h)),
          (D[5] = L),
          (D[6] = K?.app_installation_url),
          (D[7] = K?.memberships),
          (D[8] = K?.other),
          (D[9] = O),
          (D[10] = z),
          (D[11] = q),
          (D[12] = $),
          (D[13] = H),
          (D[14] = i),
          (D[15] = s),
          (D[16] = g),
          (D[17] = f),
          (D[18] = v),
          (D[19] = x),
          (D[20] = b),
          (D[21] = y),
          (D[22] = k),
          (D[23] = S),
          (D[24] = I))
      } else
        ((i = D[14]),
          (s = D[15]),
          (g = D[16]),
          (f = D[17]),
          (v = D[18]),
          (x = D[19]),
          (b = D[20]),
          (y = D[21]),
          (k = D[22]),
          (S = D[23]),
          (I = D[24]))
      ;(D[48] !== V
        ? ((A = V
            ? (0, r.jsx)(E.ms.Message, {
                compact: !0,
                children: (0, r.jsx)(u.A, {
                  id: "restricted.environmentSetup.repositoryPicker.organization.loading",
                  defaultMessage: "Loading organizations\u2026",
                }),
              })
            : null),
          (D[48] = V),
          (D[49] = A))
        : (A = D[49]),
        D[50] !== Q || D[51] !== Z
          ? ((w = Q
              ? (0, r.jsx)(E.ms.Item, {
                  onSelect: () => void Z(),
                  children: (0, r.jsx)(u.A, {
                    id: "restricted.environmentSetup.repositoryPicker.organization.retry",
                    defaultMessage: "Retry loading organizations",
                  }),
                })
              : null),
            (D[50] = Q),
            (D[51] = Z),
            (D[52] = w))
          : (w = D[52]),
        D[53] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, r.jsx)(E.ms.Separator, {})), (D[53] = C))
          : (C = D[53]),
        D[54] === Symbol.for("react.memo_cache_sentinel") ? ((P = (0, r.jsx)(T.xFs, {})), (D[54] = P)) : (P = D[54]))
      let X = null == s
      return (
        D[55] !== s || D[56] !== Y
          ? ((R = (e) => {
              null != s &&
                (F(!1),
                (0, h.PQ)({ event: e, href: s, initiator: "open_in_browser_bridge", openTarget: "external-browser" }),
                (0, M.pI)(Y, "none"))
            }),
            (D[55] = s),
            (D[56] = Y),
            (D[57] = R))
          : (R = D[57]),
        D[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((N = (0, r.jsx)(u.A, {
              id: "restricted.environmentSetup.repositoryPicker.connection.connectOrganization",
              defaultMessage: "Connect GitHub org",
            })),
            (D[58] = N))
          : (N = D[58]),
        D[59] !== X || D[60] !== R
          ? ((U = (0, r.jsx)(E.ms.Item, { leftIcon: P, disabled: X, onClick: R, children: N })),
            (D[59] = X),
            (D[60] = R),
            (D[61] = U))
          : (U = D[61]),
        D[62] !== i ||
        D[63] !== g ||
        D[64] !== f ||
        D[65] !== v ||
        D[66] !== A ||
        D[67] !== w ||
        D[68] !== U ||
        D[69] !== x ||
        D[70] !== b ||
        D[71] !== y ||
        D[72] !== k ||
        D[73] !== S ||
        D[74] !== I
          ? ((G = (0, r.jsxs)(i, {
              align: x,
              contentMaxHeight: b,
              contentWidth: y,
              disabled: k,
              open: S,
              onOpenChange: I,
              triggerButton: g,
              children: [f, v, A, w, C, U],
            })),
            (D[62] = i),
            (D[63] = g),
            (D[64] = f),
            (D[65] = v),
            (D[66] = A),
            (D[67] = w),
            (D[68] = U),
            (D[69] = x),
            (D[70] = b),
            (D[71] = y),
            (D[72] = k),
            (D[73] = S),
            (D[74] = I),
            (D[75] = G))
          : (G = D[75]),
        G
      )
    }
    function Y(e) {
      let t,
        n,
        s,
        P,
        R,
        N,
        E,
        T,
        U,
        G,
        D,
        O,
        z = (0, o.c)(157),
        {
          disabled: B,
          allowedProviders: Y,
          selectedRepositoryIds: W,
          header: K,
          headerAlignment: Q,
          configureInAccountMenu: V,
          onChange: Z,
          preferredConnectorId: X,
          selectionMode: J,
          maxRepositories: ee,
        } = e,
        et = void 0 === Q ? "center" : Q,
        en = void 0 !== V && V,
        er = void 0 === J ? "multiple" : J,
        eo = (0, l.gh)(_.u),
        ei = (0, d.A)(),
        es = null != ee && W.length >= ee,
        [ea, el] = (0, c.useState)(""),
        ec = (0, c.useRef)(null),
        [ed, eu] = (0, c.useState)(),
        [em, ep] = (0, c.useState)(null),
        [eg, ef] = (0, c.useState)(null)
      z[0] !== ea ? ((t = ea.trim()), (z[0] = ea), (z[1] = t)) : (t = z[1])
      let eh = t,
        ev = (0, I.o)(eh, 200),
        ex = ev !== eh,
        eb = "" !== eh || ex
      z[2] !== Y ? ((n = { surface: "picker", allowedProviders: Y }), (z[2] = Y), (z[3] = n)) : (n = z[3])
      let { data: ey, hasDiscoveryError: ek, isError: e_, isPending: ej, refetch: eS } = (0, l._U)(A.G, n)
      z[4] !== ey || z[5] !== X || z[6] !== em
        ? ((s =
            ey?.find((e) => {
              let { id: t, linkId: n } = e
              return t === em?.connectorId && (null == em.linkId || n === em.linkId)
            }) ??
            ey?.find((e) => e.id === X && "connected" === (0, M.jh)(e).status) ??
            ey?.find(F) ??
            ey?.find(H) ??
            ey?.[0]),
          (z[4] = ey),
          (z[5] = X),
          (z[6] = em),
          (z[7] = s))
        : (s = z[7])
      let eI = s,
        eA = eI?.id ?? m.qD
      z[8] !== eA ? ((P = (0, C.Pt)(eA)), (z[8] = eA), (z[9] = P)) : (P = z[9])
      let ew = P,
        { missingLinkError: eM, repositoryBrowseMode: eC } = C.Gq[ew],
        eP = "github-installations" === eC,
        eR = eI?.linkId
      z[10] !== eI ? ((R = (0, M.jh)(eI)), (z[10] = eI), (z[11] = R)) : (R = z[11])
      let { status: eN, reconnect: eE } = R
      z[12] !== eA || z[13] !== ey || z[14] !== eR
        ? ((N = ey?.some((e) => e.id === eA && null != e.linkId && e.linkId !== eR)),
          (z[12] = eA),
          (z[13] = ey),
          (z[14] = eR),
          (z[15] = N))
        : (N = z[15])
      let eT = N,
        eU = (e_ && !ey?.length) || "error" === eN,
        eG = "connected" === eN
      z[16] !== eA || z[17] !== eR
        ? ((E = { connectorId: eA, linkId: eR, poll: !0 }), (z[16] = eA), (z[17] = eR), (z[18] = E))
        : (E = z[18])
      let eD = eP && !B && eG
      z[19] !== eD ? ((T = { enabled: eD }), (z[19] = eD), (z[20] = T)) : (T = z[20])
      let { data: eL } = (0, l._U)(j.ky, E, T)
      ;(z[21] !== eA || z[22] !== eL || z[23] !== eR || z[24] !== eg
        ? ((U = eg?.installation ?? null),
          null != eg &&
            (eg.connectorId !== eA || eg.linkId !== eR
              ? (U = null)
              : null != eL &&
                (U =
                  [...eL.memberships, ...eL.other].find((e) => {
                    let { id: t } = e
                    return t === eg.installation.id
                  }) ?? null),
            null == U && ef(null)),
          (z[21] = eA),
          (z[22] = eL),
          (z[23] = eR),
          (z[24] = eg),
          (z[25] = U))
        : (U = z[25]),
        z[26] !== eA || z[27] !== ev || z[28] !== U || z[29] !== eR
          ? ((G = { connectorId: eA, linkId: eR, installation: U, query: ev, poll: !0 }),
            (z[26] = eA),
            (z[27] = ev),
            (z[28] = U),
            (z[29] = eR),
            (z[30] = G))
          : (G = z[30]))
      let eO = !B && !eU && eG
      z[31] !== eO ? ((D = { enabled: eO }), (z[31] = eO), (z[32] = D)) : (D = z[32])
      let {
        data: ez,
        error: eB,
        fetchNextPage: e$,
        hasNextPage: eY,
        isError: eq,
        isFetching: eH,
        isFetchingNextPage: eF,
        isFetchNextPageError: eW,
        isPending: eK,
        refetch: eQ,
      } = (0, l._U)(j.go, G, D)
      if (
        z[33] !== Y ||
        z[34] !== en ||
        z[35] !== eG ||
        z[36] !== eU ||
        z[37] !== eI ||
        z[38] !== eA ||
        z[39] !== ey ||
        z[40] !== e_ ||
        z[41] !== ej ||
        z[42] !== ev ||
        z[43] !== B ||
        z[44] !== ek ||
        z[45] !== e$ ||
        z[46] !== eT ||
        z[47] !== eY ||
        z[48] !== K ||
        z[49] !== et ||
        z[50] !== U ||
        z[51] !== eL?.app_installation_url ||
        z[52] !== ei ||
        z[53] !== ex ||
        z[54] !== eb ||
        z[55] !== eR ||
        z[56] !== eM ||
        z[57] !== eW ||
        z[58] !== eF ||
        z[59] !== Z ||
        z[60] !== ew ||
        z[61] !== ea ||
        z[62] !== eE ||
        z[63] !== eS ||
        z[64] !== eQ ||
        z[65] !== eB ||
        z[66] !== eq ||
        z[67] !== eH ||
        z[68] !== eK ||
        z[69] !== ez ||
        z[70] !== eo ||
        z[71] !== ed ||
        z[72] !== W ||
        z[73] !== es ||
        z[74] !== er ||
        z[75] !== eN ||
        z[76] !== eP
      ) {
        let e,
          t,
          n,
          o,
          s,
          l,
          c,
          d,
          _,
          j,
          I,
          A,
          P,
          R,
          N,
          E,
          T,
          G,
          D = null == ez ? void 0 : a()(ez.pages.flatMap(q), "id"),
          H = D?.length,
          F = eb || eK ? ed : void 0
        z[78] !== Y || z[79] !== eI || z[80] !== e_ || z[81] !== ej || z[82] !== B || z[83] !== eS
          ? ((e =
              null == eI && Y && !Y.includes(C.Lw.GitHub)
                ? (0, r.jsxs)(v.W, {
                    layout: "settings-row",
                    children: [
                      ej && (0, r.jsx)(y.y, {}),
                      !ej &&
                        e_ &&
                        (0, r.jsx)(p.$, {
                          color: "accent",
                          disabled: B,
                          onClick: () => void eS(),
                          size: "dialog",
                          children: (0, r.jsx)(u.A, {
                            id: "restricted.environmentSetup.repositoryPicker.retryConnection",
                            defaultMessage: "Try again",
                          }),
                        }),
                      !ej &&
                        !e_ &&
                        (0, r.jsx)(u.A, {
                          id: "environmentSetup.repositoryPicker.noAvailableConnections",
                          defaultMessage: "No repository connections available",
                        }),
                    ],
                  })
                : null),
            (z[78] = Y),
            (z[79] = eI),
            (z[80] = e_),
            (z[81] = ej),
            (z[82] = B),
            (z[83] = eS),
            (z[84] = e))
          : (e = z[84])
        let Q = e
        z[85] !== eM || z[86] !== eB
          ? ((t = eB instanceof Error && (0, S.d)(eB)?.type === eM), (z[85] = eM), (z[86] = eB), (z[87] = t))
          : (t = z[87])
        let V = t,
          X = eE || V,
          J = eG && !V && !eU
        z[88] !== eA
          ? ((n = (0, k.Y2)({ appId: eA, installUrl: null, remotePluginId: null })), (z[88] = eA), (z[89] = n))
          : (n = z[89])
        let ee = n
        z[90] !== ee || z[91] !== eo
          ? ((o = (e) => {
              ;((0, h.PQ)({ event: e, href: ee, initiator: "open_in_browser_bridge", openTarget: "external-browser" }),
                (0, M.pI)(eo, "none"))
            }),
            (z[90] = ee),
            (z[91] = eo),
            (z[92] = o))
          : (o = z[92])
        let em = o
        ;(z[93] !== ew
          ? ((s = (0, r.jsx)(u.A, {
              id: "restricted.environmentSetup.repositoryPicker.openSettings.provider",
              defaultMessage: "Open {provider} settings",
              values: { provider: ew },
            })),
            (z[93] = ew),
            (z[94] = s))
          : (s = z[94]),
          z[95] !== B || z[96] !== em || z[97] !== s
            ? ((l = (0, r.jsx)(p.$, { color: "accent", disabled: B, onClick: em, size: "dialog", children: s })),
              (z[95] = B),
              (z[96] = em),
              (z[97] = s),
              (z[98] = l))
            : (l = z[98]))
        let eg = l,
          eh = null,
          eC = eU ? "error" : eN,
          eD = !ej && !J
        z[99] !== eD ||
        z[100] !== eU ||
        z[101] !== eA ||
        z[102] !== eg ||
        z[103] !== B ||
        z[104] !== eC ||
        z[105] !== eT ||
        z[106] !== eR ||
        z[107] !== X ||
        z[108] !== ew ||
        z[109] !== eS ||
        z[110] !== eN
          ? ((d =
              eU || "disabled" === eN || eD
                ? (0, r.jsx)(w.P, {
                    connectorId: eA,
                    connectionMessage: X
                      ? (0, r.jsx)(u.A, {
                          id: "restricted.environmentSetup.repositoryPicker.reconnect.provider",
                          defaultMessage: "Reconnect {provider} to load your repositories",
                          values: { provider: ew },
                        })
                      : (0, r.jsx)(u.A, {
                          id: "restricted.environmentSetup.repositoryPicker.connect.provider",
                          defaultMessage: "Connect {provider} to see your repositories",
                          values: { provider: ew },
                        }),
                    connectionAction: null != eR && eT && X ? eg : void 0,
                    disabled: B,
                    reconnect: X,
                    status: "connected" === eC ? "connect" : eC,
                    onRetry: () => void eS(),
                  })
                : null),
            (z[99] = eD),
            (z[100] = eU),
            (z[101] = eA),
            (z[102] = eg),
            (z[103] = B),
            (z[104] = eC),
            (z[105] = eT),
            (z[106] = eR),
            (z[107] = X),
            (z[108] = ew),
            (z[109] = eS),
            (z[110] = eN),
            (z[111] = d))
          : (d = z[111])
        let eO = d
        if (!eq || H || eb) {
          if (!eb && null == U && 0 === H) {
            let e
            ;(z[119] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(u.A, {
                  id: "restricted.environmentSetup.repositoryPicker.noAccess",
                  defaultMessage: "No repositories are available to this connection",
                })),
                (z[119] = e))
              : (e = z[119]),
              (eh = e),
              (c = eg))
          }
        } else {
          let e, t, n, o
          ;(z[112] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "restricted.environmentSetup.repositoryPicker.loadError",
                defaultMessage: "Repositories couldn\u2019t load",
              })),
              (z[112] = e))
            : (e = z[112]),
            (eh = e),
            z[113] !== eQ ? ((t = () => void eQ()), (z[113] = eQ), (z[114] = t)) : (t = z[114]),
            z[115] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, r.jsx)(u.A, {
                  id: "restricted.environmentSetup.repositoryPicker.retryRepositories",
                  defaultMessage: "Try again",
                })),
                (z[115] = n))
              : (n = z[115]),
            z[116] !== B || z[117] !== t
              ? ((o = (0, r.jsx)(p.$, { color: "accent", disabled: B, onClick: t, size: "dialog", children: n })),
                (z[116] = B),
                (z[117] = t),
                (z[118] = o))
              : (o = z[118]),
            (c = o))
        }
        z[120] !== eO || z[121] !== c || z[122] !== eh
          ? ((_ =
              eO ??
              (null != eh
                ? (0, r.jsx)(x.A, { className: "flex-1 select-none", title: null, description: eh, actions: c })
                : null)),
            (z[120] = eO),
            (z[121] = c),
            (z[122] = eh),
            (z[123] = _))
          : (_ = z[123])
        let eV = _,
          eZ = eq && !eW,
          eX = !ex && !eZ && (eY || eW)
        z[124] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, r.jsx)(u.A, {
              id: "restricted.environmentSetup.repositoryPicker.repositories.retry",
              defaultMessage: "Retry loading repositories",
            })),
            (z[124] = j))
          : (j = z[124])
        let eJ = j
        if (eF) {
          let e
          ;(z[125] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "restricted.environmentSetup.repositoryPicker.repositories.loadingMore",
                defaultMessage: "Loading more\u2026",
              })),
              (z[125] = e))
            : (e = z[125]),
            (I = e))
        } else if (eW) I = eJ
        else {
          let e
          ;(z[126] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "restricted.environmentSetup.repositoryPicker.repositories.loadMore",
                defaultMessage: "Load more repositories",
              })),
              (z[126] = e))
            : (e = z[126]),
            (I = e))
        }
        z[127] !== ei
          ? ((A = ei.formatMessage({
              id: "restricted.environmentSetup.repositoryPicker.search",
              defaultMessage: "Search repositories",
            })),
            (z[127] = ei),
            (z[128] = A))
          : (A = z[128])
        let e0 = A
        z[129] !== eA || z[130] !== U || z[131] !== eL?.app_installation_url
          ? ((P = (e) =>
              (e === eA ? (U?.html_url ?? eL?.app_installation_url) : void 0) ??
              (e === m.qD ? m.rh : (0, k.Y2)({ appId: e, installUrl: null, remotePluginId: null }))),
            (z[129] = eA),
            (z[130] = U),
            (z[131] = eL?.app_installation_url),
            (z[132] = P))
          : (P = z[132])
        let e1 = P
        z[133] !== J ||
        z[134] !== en ||
        z[135] !== eI ||
        z[136] !== eA ||
        z[137] !== ey ||
        z[138] !== ej ||
        z[139] !== B ||
        z[140] !== e1 ||
        z[141] !== et ||
        z[142] !== eR ||
        z[143] !== Q
          ? ((R =
              null == Q
                ? (0, r.jsx)(L, {
                    connector: eI,
                    connectors: ey,
                    disabled: B,
                    headerAlignment: et,
                    configureInAccountMenu: en,
                    browsing: J,
                    connectorsPending: ej,
                    getConfigureHref: e1,
                    onChange: (e) => {
                      ;(ep({ connectorId: e.id, linkId: e.linkId }), (e.id !== eA || e.linkId !== eR) && ef(null))
                    },
                  })
                : null),
            (z[133] = J),
            (z[134] = en),
            (z[135] = eI),
            (z[136] = eA),
            (z[137] = ey),
            (z[138] = ej),
            (z[139] = B),
            (z[140] = e1),
            (z[141] = et),
            (z[142] = eR),
            (z[143] = Q),
            (z[144] = R))
          : (R = z[144])
        let e5 = R,
          e2 = en && "multiple" === er,
          e3 = (0, i.A)("gap-3 px-3 text-base", e2 ? "py-1.5 leading-5" : "py-1")
        z[145] !== F
          ? ((N = null == F ? { row: "settings-row" } : { row: "default", height: "h-full" }),
            (z[145] = F),
            (z[146] = N))
          : (N = z[146])
        let e4 = N,
          e7 = "start" === et ? "gap-3" : "gap-4"
        ;(z[147] !== e7 ? ((E = (0, i.A)("flex min-h-0 flex-col", e7)), (z[147] = e7), (z[148] = E)) : (E = z[148]),
          z[149] !== en || z[150] !== e5 || z[151] !== K || z[152] !== et
            ? ((T =
                "start" === et
                  ? (0, r.jsx)(f.c7, {
                      className: "shrink-0 select-none",
                      title: K,
                      subtitle: en ? void 0 : e5,
                      subtitleTone: "secondary",
                    })
                  : (0, r.jsxs)("div", {
                      className: "flex flex-col items-center gap-2 text-center select-none",
                      children: [K, !en && e5],
                    })),
              (z[149] = en),
              (z[150] = e5),
              (z[151] = K),
              (z[152] = et),
              (z[153] = T))
            : (T = z[153]),
          z[154] !== en || z[155] !== e5
            ? ((G =
                en && null != e5
                  ? (0, r.jsxs)("div", {
                      className: "flex min-w-0 items-center justify-between gap-4",
                      children: [
                        (0, r.jsx)("span", {
                          className: "shrink-0 text-base font-medium",
                          children: (0, r.jsx)(u.A, {
                            id: "environmentSetup.repositoryPicker.connectedAsLabel",
                            defaultMessage: "Connected as",
                          }),
                        }),
                        e5,
                      ],
                    })
                  : null),
              (z[154] = en),
              (z[155] = e5),
              (z[156] = G))
            : (G = z[156]),
          (O = (0, r.jsxs)("div", {
            className: E,
            children: [
              T,
              G,
              Q ??
                (0, r.jsxs)("div", {
                  className: "flex min-h-0 flex-1 flex-col gap-2",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "flex min-w-0 items-center justify-between gap-4",
                      children: [
                        (0, r.jsx)("span", {
                          className: "min-w-0 truncate text-base font-medium select-none",
                          children:
                            "single" === er
                              ? (0, r.jsx)(u.A, {
                                  id: "environmentSetup.repositoryPicker.single.label",
                                  defaultMessage: "Select a repository",
                                })
                              : (0, r.jsx)(u.A, {
                                  id: "restricted.environmentSetup.create.repositories.label",
                                  defaultMessage: "Select repositories",
                                }),
                        }),
                        eP && !eD
                          ? (0, r.jsx)("div", {
                              className: "max-w-1/2 min-w-0",
                              children: (0, r.jsx)($, {
                                connectorId: eA,
                                disabled: B || ej,
                                installation: U,
                                linkId: eR,
                                onChange: (e) =>
                                  ef(null == e ? null : { connectorId: eA, linkId: eR, installation: e }),
                              }),
                            })
                          : null,
                      ],
                    }),
                    null == eO && (null == eh || J)
                      ? (0, r.jsx)(b.s, {
                          id: "cloud-environment-repository-search",
                          className: "min-w-0 shrink-0",
                          autoFocus: !0,
                          variant: "toolbar",
                          label: e0,
                          onSearchQueryChange: (e) => {
                            ;(eb || "" === e.trim() || eu(ec.current?.offsetHeight || void 0), el(e))
                          },
                          placeholder: ei.formatMessage({
                            id: "restricted.environmentSetup.repositoryPicker.search.placeholder",
                            defaultMessage: "Search",
                          }),
                          searchQuery: ea,
                        })
                      : null,
                    ek && !eU
                      ? (0, r.jsx)(p.$, {
                          color: "ghostActive",
                          disabled: B,
                          onClick: () => void eS(),
                          children: (0, r.jsx)(u.A, {
                            id: "environmentSetup.repositoryPicker.connections.retry",
                            defaultMessage: "Retry loading repository connections",
                          }),
                        })
                      : null,
                    eV ??
                      (0, r.jsxs)("div", {
                        ref: ec,
                        className: "max-h-64 min-h-0 overflow-y-auto select-none",
                        style: { height: F },
                        children: [
                          ex || eK
                            ? (0, r.jsxs)("div", {
                                className: (0, i.A)("flex items-center text-secondary", e3),
                                role: "status",
                                children: [
                                  (0, r.jsx)(y.y, { className: "icon-xs", containerClassName: "min-w-4 shrink-0" }),
                                  (0, r.jsx)("span", {
                                    className: "truncate",
                                    children: (0, r.jsx)(u.A, {
                                      id: "restricted.environmentSetup.repositoryPicker.repositories.loading",
                                      defaultMessage: "Loading repositories\u2026",
                                    }),
                                  }),
                                ],
                              })
                            : null,
                          !ex && eZ
                            ? (0, r.jsx)(p.$, {
                                color: "ghostActive",
                                disabled: B,
                                onClick: () => void eQ(),
                                children: eJ,
                              })
                            : null,
                          ex || eq || 0 !== H
                            ? null
                            : (0, r.jsx)(v.W, {
                                layout: e4.row,
                                className: e4.height,
                                children:
                                  "" !== ev
                                    ? (0, r.jsx)(u.A, {
                                        id: "restricted.environmentSetup.repositoryPicker.noMatches",
                                        defaultMessage: "No repositories match \u201C{query}\u201D",
                                        values: { query: ev },
                                      })
                                    : (0, r.jsx)(u.A, {
                                        id: "restricted.environmentSetup.repositoryPicker.repositories.empty",
                                        defaultMessage: "No repositories found",
                                      }),
                              }),
                          ex
                            ? null
                            : D?.map((e) => {
                                let t = W.includes(e.id),
                                  n = { linkId: eR, connectorId: (0, C.Ip)(e.id, eA), repository: e },
                                  o = e.repository_full_name.lastIndexOf("/") + 1,
                                  s = (0, r.jsxs)("span", {
                                    className: (0, i.A)("truncate", e2 && "-translate-y-px"),
                                    children: [
                                      (0, r.jsx)("span", {
                                        className: "text-secondary",
                                        children: e.repository_full_name.slice(0, o),
                                      }),
                                      e.repository_full_name.slice(o),
                                    ],
                                  })
                                return "single" === er
                                  ? (0, r.jsx)(
                                      p.$,
                                      {
                                        className: (0, i.A)(
                                          "w-full rounded-lg text-start hover:bg-secondary-ghost-hover",
                                          e3,
                                        ),
                                        disabled: B,
                                        unstyled: !0,
                                        onClick: () => Z(n, !0),
                                        type: "button",
                                        children: s,
                                      },
                                      e.id,
                                    )
                                  : (0, r.jsxs)(
                                      "label",
                                      {
                                        className: (0, i.A)("flex cursor-interaction items-center select-none", e3),
                                        htmlFor: `cloud-environment-repository-${e.id}`,
                                        children: [
                                          (0, r.jsx)("span", {
                                            className: "relative flex",
                                            children: (0, r.jsx)(g.S, {
                                              variant: "secondary",
                                              checked: t,
                                              disabled: B || (!t && (es || !e.default_branch)),
                                              id: `cloud-environment-repository-${e.id}`,
                                              onCheckedChange: (e) => {
                                                Z(n, !0 === e)
                                              },
                                            }),
                                          }),
                                          s,
                                          !e.default_branch &&
                                            (0, r.jsx)("span", {
                                              className: "text-secondary",
                                              children: (0, r.jsx)(u.A, {
                                                id: "environmentSetup.repositoryPicker.noDefaultBranch",
                                                defaultMessage: "No default branch",
                                              }),
                                            }),
                                        ],
                                      },
                                      e.id,
                                    )
                              }),
                          eX
                            ? (0, r.jsx)(v.W, {
                                layout: "settings-row",
                                children: (0, r.jsx)(p.$, {
                                  color: "secondary",
                                  disabled: B || eH,
                                  loading: eF,
                                  size: "dialog",
                                  onClick: () => void e$(),
                                  children: I,
                                }),
                              })
                            : null,
                        ],
                      }),
                  ],
                }),
            ],
          })),
          (z[33] = Y),
          (z[34] = en),
          (z[35] = eG),
          (z[36] = eU),
          (z[37] = eI),
          (z[38] = eA),
          (z[39] = ey),
          (z[40] = e_),
          (z[41] = ej),
          (z[42] = ev),
          (z[43] = B),
          (z[44] = ek),
          (z[45] = e$),
          (z[46] = eT),
          (z[47] = eY),
          (z[48] = K),
          (z[49] = et),
          (z[50] = U),
          (z[51] = eL?.app_installation_url),
          (z[52] = ei),
          (z[53] = ex),
          (z[54] = eb),
          (z[55] = eR),
          (z[56] = eM),
          (z[57] = eW),
          (z[58] = eF),
          (z[59] = Z),
          (z[60] = ew),
          (z[61] = ea),
          (z[62] = eE),
          (z[63] = eS),
          (z[64] = eQ),
          (z[65] = eB),
          (z[66] = eq),
          (z[67] = eH),
          (z[68] = eK),
          (z[69] = ez),
          (z[70] = eo),
          (z[71] = ed),
          (z[72] = W),
          (z[73] = es),
          (z[74] = er),
          (z[75] = eN),
          (z[76] = eP),
          (z[77] = O))
      } else O = z[77]
      return O
    }
    function q(e) {
      return e.repositories
    }
    function H(e) {
      let { status: t } = e
      return "DISABLED_BY_ADMIN" !== t
    }
    function F(e) {
      return "connected" === (0, M.jh)(e).status
    }
  },
  KqAZ(e, t, n) {
    var r = n("aPIw"),
      o = n("WSqI"),
      i = n("fo2r"),
      s = n("meUz"),
      a = n("vpsD"),
      l = n("Eh2x"),
      c = n("NRIv"),
      d = n("Dgwo"),
      u = n("shRG"),
      m = n("SPnB"),
      p = n("fYtp"),
      g = n("eA5w"),
      f = n("GaA7"),
      h = n("HhRW"),
      v = n("IRAs"),
      x = n("j2sz")
    let b = "cloud-environment-onboarding:setup"
    async function y(e, t, n, r, o) {
      let i = await t.resumeConversation(
        {
          conversationId: n,
          model: null,
          reasoningEffort: null,
          workspaceRoots: ["/workspace", "/tmp"],
          collaborationMode: null,
          useAppServerPermissionDefault: !0,
        },
        { readResumeInputs: (0, u.jQ)(e, (0, g.Y)()) },
      )
      if ("ready" !== i.status) throw new a.uZ(i)
      ;(o(), await t.updateThreadSettingsForNextTurn(n, { model: r.model, effort: r.reasoningEffort }))
    }
    function k(e, t) {
      return null != t
        ? e.formatMessage(
            {
              id: "restricted.environmentSetup.onboarding.skillPrompt",
              defaultMessage: "Use {skill} to set up this cloud environment",
            },
            { skill: `$${t}` },
          )
        : e.formatMessage({
            id: "restricted.environmentSetup.onboarding.prompt",
            defaultMessage:
              "First ask me what I want to get running and discuss any needed details with me. Wait for my response before setting up this cloud environment",
          })
    }
    function _(e) {
      return Error(
        e.formatMessage({
          id: "environmentSetup.onboarding.planNotSupported",
          defaultMessage:
            "Your ChatGPT plan does not include Codex Cloud. Switch to an eligible plan to set up a cloud environment",
        }),
      )
    }
    function j(e, t, n, r) {
      if (e.get(m.chatGptAuthenticatedAccountId$) !== n || e.get(m.chatGptAuthenticatedUserId$) !== r)
        throw Error(
          t.formatMessage({
            id: "restricted.environmentSetup.onboarding.accountChanged",
            defaultMessage: "Your account changed while creating the environment",
          }),
        )
    }
    n.d(
      t,
      {},
      {
        BJ: k,
        fj: async function (
          e,
          t,
          {
            name: n,
            repositorySelections: a,
            networkPolicy: u,
            modelSettings: S,
            initialPrompt: I,
            idempotencyKey: A = crypto.randomUUID(),
            existingConfig: w,
            onConfigurationCreated: M,
            onConfigurationReady: C,
            onConnected: P,
            onConversationReady: R,
            onOutcomeUnknown: N,
          },
        ) {
          let E = e.get(m.chatGptAuthenticatedAccountId$),
            T = e.get(m.chatGptAuthenticatedUserId$)
          if (f.appServices?.environmentConfigs == null || null == E || null == T)
            throw Error(
              t.formatMessage({
                id: "restricted.environmentSetup.onboarding.unavailable",
                defaultMessage: "Cloud environment setup is unavailable",
              }),
            )
          let U = await f.appServices.environmentConfigs.request(
            null == w
              ? {
                  method: "POST",
                  accountId: E,
                  userId: T,
                  body: {
                    idempotency_key: A,
                    name: n ?? (0, x.II)(t),
                    repositories: a.map(v.D),
                    network_policy: u,
                    share_settings: "private",
                    start_onboarding: !1,
                  },
                }
              : { method: "GET", accountId: E, userId: T, configId: w.id, draftId: w.privateDraftId },
          )
          if (!U.ok) {
            if ((0, l.eN)(U.status, U.message)) throw _(t)
            throw Error(
              t.formatMessage(
                {
                  id: "restricted.environmentSetup.onboarding.createFailed",
                  defaultMessage: "Could not start cloud environment setup ({reason})",
                },
                { reason: null == U.status ? U.error : `HTTP ${U.status}` },
              ),
            )
          }
          if (
            (j(e, t, E, T),
            w?.privateDraftId != null &&
              (U.config.draft?.id !== w.privateDraftId || U.config.environment_id !== w.environment_id))
          )
            throw Error("The setup draft no longer matches its Build")
          let G = {
            ...U.config,
            ...(w?.privateDraftId && { privateDraftId: w.privateDraftId, thread_id: w.thread_id }),
            onboarding_skill: U.config.onboarding_skill ?? w?.onboarding_skill,
          }
          M?.(G)
          let D = Object.fromEntries(a.map(({ repository: e }) => [e.id, e.repository_full_name]))
          if (null == G.thread_id) {
            let n = { stack: [], error: void 0, hasError: !1 }
            try {
              var L
              let o = (0, r._)(
                n,
                await f.appServices.environmentConfigs
                  .createDraft({
                    accountId: E,
                    userId: T,
                    configId: G.id,
                    method: "POST",
                    body: { start_thread: !0, model: S.model },
                  })
                  .catch(() => null),
                !1,
              )
              if (
                (j(e, t, E, T),
                o?.ok === !1 && ((L = o), "http" === L.error && null != L.status && 408 !== L.status && L.status < 500))
              ) {
                if ((0, l.eN)(o.status, o.message)) throw _(t)
                throw Error(o.message ?? `HTTP ${o.status}`)
              }
              if (!o?.ok || null == o.data.thread_id) return (N?.(), { conversationId: null, config: G })
              ;((G = {
                ...G,
                privateDraftId: o.data.draft_id,
                environment_id: o.data.environment_id,
                thread_id: o.data.thread_id,
              }),
                M?.(G))
            } catch (e) {
              ;((n.error = e), (n.hasError = !0))
            } finally {
              ;(0, o._)(n)
            }
          }
          let O = a.map(({ repository: e }) => ({
              repository_id: e.id,
              name: e.repository_full_name,
              ref: e.default_branch,
            })),
            z =
              null != G.onboarding_skill
                ? k(t, G.onboarding_skill)
                : (I ?? k(t, null == G.privateDraftId ? void 0 : b)),
            B = (0, d.V)(e, (0, g.Y)()),
            $ = [
              {
                type: "text",
                text: `${JSON.stringify({ repositories: O })}

${c.Vh}`,
                text_elements: [],
              },
              { type: "text", text: z, text_elements: [] },
            ],
            Y = (0, x.ZO)(t, null == n && G.name === (0, x.II)(t) ? null : G.name)
          if (null == G.thread_id || null == G.environment_id)
            throw Error(
              t.formatMessage({
                id: "restricted.environmentSetup.onboarding.missingTask",
                defaultMessage: "The server saved the configuration but did not return a setup chat",
              }),
            )
          let q = (0, s.JXB)(G.thread_id)
          return (
            j(e, t, E, T),
            (0, p.cx)(e, q, (0, p.J5)(e, G.environment_id ?? null)),
            null == e.get(h.fm, q) &&
              (0, i.Y)(e, (e) => {
                ;((0, h.or)(e, q, { name: G.name, repositories: O.map(({ repository_id: e }) => e) }),
                  (0, h.e2)(e, q, {
                    accountId: E,
                    userId: T,
                    configId: G.id,
                    ...(G.privateDraftId && { draftId: G.privateDraftId, environmentId: G.environment_id ?? void 0 }),
                    name: G.name,
                    repositoryNamesById: D,
                    generatedThreadTitle: { environmentName: G.name, title: Y },
                  }))
              }),
            C?.(q, z),
            await y(e, B, q, S, () => {
              ;(j(e, t, E, T), P?.())
            }),
            j(e, t, E, T),
            await B.setThreadTitle(q, Y, { onlyIfUntitled: !0, requireAcknowledgement: !0 }),
            j(e, t, E, T),
            R?.(q),
            await B.startTurn(q, {
              context: { useAppServerServiceTierDefault: !0 },
              request: { turnTrigger: "environment_onboarding", threadId: q, input: $ },
            }),
            j(e, t, E, T),
            { conversationId: q, config: G }
          )
        },
        iz: y,
        kY: b,
      },
    )
  },
  YE5J(e, t, n) {
    var r = n("fo2r"),
      o = n("meUz"),
      i = n("SPnB"),
      s = n("xG8A"),
      a = n("SGsN"),
      l = n("eA5w"),
      c = n("nlNF"),
      d = n("V3rO"),
      u = n("Bc5r"),
      m = n("KqAZ"),
      p = n("bMv2"),
      g = n("j2sz")
    n.d(
      t,
      {},
      {
        K: function (e, t, n) {
          let r = e.get(i.chatGptAuthenticatedAccountId$),
            s = e.get(i.chatGptAuthenticatedUserId$),
            a = (0, o.xa2)(),
            c = { hostId: (0, l.Y)(), prompt: (0, m.BJ)(t, m.kY), title: (0, g.ZO)(t, n.name), status: "queued" }
          return (
            (0, d.gI)(e, a, c),
            e.set(
              p.r,
              (o) =>
                new Map([
                  ...[...o].filter(([t]) => null != e.get(d.Pt, t)),
                  [
                    a,
                    {
                      accountId: r,
                      userId: s,
                      name: n.name ?? (0, g.II)(t),
                      inputs: { ...n, initialPrompt: c.prompt },
                      config: null,
                      conversationId: null,
                      stage: "creating",
                    },
                  ],
                ]),
            ),
            a
          )
        },
        p: async function (e, t, n, g) {
          let f = e.get(p.m, g),
            h = e.get(d.Pt, g)
          if (null == f || null == h || ("queued" !== h.status && "failed" !== h.status)) return
          let v = { ...h, status: "creating", errorMessage: void 0 }
          ;(0, r.Y)(e, () => {
            ;((0, d.gI)(e, g, v),
              e.set(p.r, (e) => new Map(e).set(g, { ...f, stage: null == f.config ? "creating" : "connecting" })))
          })
          let x = () => e.get(d.Pt, g) === v && (0, i.MI)(e, f)
          function b() {
            e.set(p.r, (e) => {
              if (!e.has(g)) return e
              let t = new Map(e)
              return (t.delete(g), t)
            })
          }
          try {
            let i = await (0, m.fj)(e, t, {
              ...f.inputs,
              idempotencyKey: g,
              existingConfig: f.config,
              onOutcomeUnknown: () => {
                x() && ((v = { ...v, status: "draft-creation-unconfirmed" }), (0, d.gI)(e, g, v))
              },
              onConfigurationCreated: (t) => {
                x() &&
                  e.set(p.r, (e) => {
                    let n = e.get(g)
                    return null == n ? e : new Map(e).set(g, { ...n, config: t })
                  })
              },
              onConfigurationReady: (t, n) => {
                x() &&
                  (0, r.Y)(e, () => {
                    ;((v = { ...v, prompt: n }),
                      (0, d.gI)(e, g, v),
                      e.set(p.r, (e) => {
                        let n = e.get(g)
                        return null == n ? e : new Map(e).set(g, { ...n, conversationId: t, stage: "connecting" })
                      }))
                  })
              },
              onConnected: () => {
                x() &&
                  e.set(p.r, (e) => {
                    let t = e.get(g)
                    return null == t ? e : new Map(e).set(g, { ...t, stage: "starting" })
                  })
              },
              onConversationReady: (t) => {
                x() &&
                  ((0, d.Bb)(e, { clientThreadId: g, conversationId: t, hostId: (0, l.Y)() }),
                  b(),
                  e.get(c.x2)?.pathname === (0, o._RT)(g) && n((0, u.Ch)((0, o._RT)(t), (0, l.Y)()), { replace: !0 }))
              },
            })
            x() && null != i.conversationId && ((0, d.gI)(e, g, null), b())
          } catch (n) {
            if (e.get(d.Pt, g) !== v) return
            if (!(0, i.MI)(e, f)) {
              ;((0, d.gI)(e, g, null), b())
              return
            }
            ;((0, d.gI)(e, g, e.get(p.r).has(g) ? { ...v, status: "failed" } : null),
              e
                .get(a.Id)
                .danger((0, s.WS)(n, t), { errorAnalytics: { toastId: "createDialog.CloudEnvironmentCreateDialog" } }))
          }
        },
      },
    )
  },
  WT8y(e, t, n) {
    var r = n("oo2L")
    n.d(
      t,
      {},
      {
        Q: function (e, t) {
          let n = new URL(`/plugins/${encodeURIComponent(e)}`, "https://chatgpt.com")
          return (
            n.searchParams.set("no_universal_links", "1"),
            1 === t && (n.hash = `settings/Plugins/${encodeURIComponent(e)}?product-sku=CODEX`),
            n.toString()
          )
        },
        x: function ({ appId: e, installUrl: t, remotePluginId: n }) {
          let o = new URL(
            null == n ? "/plugins" : `/plugins/${encodeURIComponent(n)}`,
            t?.trim() || "https://chatgpt.com",
          )
          return (
            o.searchParams.set("no_universal_links", "1"),
            (o.hash =
              null == n
                ? `settings/Connectors?${new URLSearchParams({ connector: e, "product-sku": (0, r.MR)(), referrer: "codex" })}`
                : `settings/Plugins/${encodeURIComponent(n)}?product-sku=CODEX`),
            o.toString()
          )
        },
      },
    )
  },
  mYWF(e, t, n) {
    var r = n("meUz"),
      o = n("oo2L"),
      i = n("hOO0"),
      s = n("ReGc"),
      a = n("WT8y")
    async function l(e, { appId: t, appName: n }) {
      let a = await e.query.getOrFetch(s.a)
      return new URL(
        (0, o.Cj)({ id: (0, i.$)(t), name: n, installUrl: new URL(a.chatGptDesktopAuthOrigin ?? r.WaA).origin }),
      )
    }
    n.d(t, { Hd: () => l, Y2: () => a.x, x1: () => a.Q })
  },
  GEsy(e, t, n) {
    var r = n("niyd"),
      o = n("AApV")
    n.d(
      t,
      {},
      {
        o: function (e, t) {
          let n,
            i,
            s = (0, r.c)(4),
            [a, l] = (0, o.useState)(e)
          return (
            s[0] !== t || s[1] !== e
              ? ((n = () => {
                  let n = window.setTimeout(() => l(e), t)
                  return () => window.clearTimeout(n)
                }),
                (i = [e, t]),
                (s[0] = t),
                (s[1] = e),
                (s[2] = n),
                (s[3] = i))
              : ((n = s[2]), (i = s[3])),
            (0, o.useEffect)(n, i),
            a
          )
        },
      },
    )
  },
}
//# sourceMappingURL=39295.b59f53db32.js.map
