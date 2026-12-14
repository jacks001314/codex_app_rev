export const __rspack_esm_ids = [961101]
export const __webpack_modules__ = {
  J3WM(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      i = n("fo2r"),
      l = n("Uokk"),
      a = n("ygO2"),
      r = n("zOE4"),
      c = n("B81s"),
      d = n("OWtl"),
      u = n("X5YM")
    n.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            n = (0, o.c)(4),
            { hostId: m } = e,
            g = (0, i.gh)(d.u),
            h = (0, i._U)(u.Q, m)
          return (
            n[0] !== m || n[1] !== h.status || n[2] !== g
              ? ((t = (0, s.jsx)("div", {
                  className:
                    "flex h-full w-full flex-col items-center justify-center gap-3 text-codex-description select-none",
                  children:
                    "loading" === h.status
                      ? (0, s.jsx)(r.LoadingPage, { variant: "blossom" })
                      : (0, s.jsxs)(s.Fragment, {
                          children: [
                            (0, s.jsxs)("div", {
                              role: "alert",
                              children: [
                                "unsupported" === h.status
                                  ? (0, s.jsx)(l.A, {
                                      id: "electron.loginMethods.unsupported",
                                      defaultMessage:
                                        "Update Codex on this machine to read its managed sign-in requirements",
                                    })
                                  : null,
                                "ready" === h.status
                                  ? (0, s.jsx)(l.A, {
                                      id: "electron.loginMethods.noneAllowed",
                                      defaultMessage: "Your administrator has disabled all available sign-in methods",
                                    })
                                  : null,
                                "error" === h.status
                                  ? (0, s.jsx)(l.A, {
                                      id: "electron.loginMethods.error",
                                      defaultMessage: "Unable to load sign-in requirements",
                                    })
                                  : null,
                              ],
                            }),
                            (0, s.jsx)(a.$, {
                              color: "secondary",
                              onClick: () => {
                                ;(g.get(c.b9, { hostId: m }).refetch(), g.get(c.I2, m).refetch())
                              },
                              children: (0, s.jsx)(l.A, { id: "electron.loginMethods.retry", defaultMessage: "Retry" }),
                            }),
                          ],
                        }),
                })),
                (n[0] = m),
                (n[1] = h.status),
                (n[2] = g),
                (n[3] = t))
              : (t = n[3]),
            t
          )
        },
      },
    )
  },
  K1N8(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      i = n("AApV"),
      l = n("VsZQ"),
      a = n("Uokk"),
      r = n("ygO2"),
      c = n("zLIa")
    n.d(
      t,
      {},
      {
        c: function (e) {
          let t,
            n,
            d,
            u = (0, o.c)(42),
            {
              allowApiKey: m,
              allowChatGpt: g,
              apiKeyHelp: h,
              apiKeyValue: f,
              isApiKeyEntryVisible: C,
              isApiKeySignInPending: x,
              isChatGptSignInPending: p,
              onApiKeySecondaryAction: v,
              onApiKeySubmit: j,
              onApiKeyValueChange: b,
              onChatGptSignIn: y,
              onShowApiKeyEntry: S,
              apiKeySecondaryActionLabel: M,
            } = e,
            A = (0, l.A)(),
            _ = (0, i.useId)()
          if (m && C) {
            let e, t, n, o, i, l, d, m, g, C, p
            u[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(a.A, {
                  id: "electron.onboarding.login.apikey.label",
                  defaultMessage: "OpenAI API key",
                })),
                (u[0] = e))
              : (e = u[0])
            let y = null != h ? _ : void 0
            return (
              u[1] !== A
                ? ((t = A.formatMessage({
                    id: "electron.onboarding.login.apikey.placeholder",
                    defaultMessage: "sk-\u2026",
                  })),
                  (u[1] = A),
                  (u[2] = t))
                : (t = u[2]),
              u[3] !== b ? ((n = (e) => b(e.target.value)), (u[3] = b), (u[4] = n)) : (n = u[4]),
              u[5] !== f || u[6] !== y || u[7] !== t || u[8] !== n
                ? ((o = (0, s.jsxs)("label", {
                    className: "flex flex-col gap-2 text-base font-medium text-default",
                    children: [
                      e,
                      (0, s.jsx)(c.pd, { "aria-describedby": y, autoFocus: !0, placeholder: t, value: f, onChange: n }),
                    ],
                  })),
                  (u[5] = f),
                  (u[6] = y),
                  (u[7] = t),
                  (u[8] = n),
                  (u[9] = o))
                : (o = u[9]),
              u[10] !== h || u[11] !== _
                ? ((i = null != h ? (0, s.jsx)("div", { id: _, children: h }) : null),
                  (u[10] = h),
                  (u[11] = _),
                  (u[12] = i))
                : (i = u[12]),
              u[13] !== M || u[14] !== v
                ? ((l = (0, s.jsx)(r.$, {
                    className: "flex-1 justify-center",
                    color: "secondary",
                    size: "large",
                    onClick: v,
                    children: M,
                  })),
                  (u[13] = M),
                  (u[14] = v),
                  (u[15] = l))
                : (l = u[15]),
              u[16] !== f || u[17] !== x
                ? ((d = 0 === f.trim().length || x), (u[16] = f), (u[17] = x), (u[18] = d))
                : (d = u[18]),
              u[19] === Symbol.for("react.memo_cache_sentinel")
                ? ((m = (0, s.jsx)(a.A, {
                    id: "electron.onboarding.login.apikey.continue",
                    defaultMessage: "Continue",
                  })),
                  (u[19] = m))
                : (m = u[19]),
              u[20] !== x || u[21] !== j || u[22] !== d
                ? ((g = (0, s.jsx)(r.$, {
                    className: "flex-1 justify-center",
                    onClick: j,
                    disabled: d,
                    loading: x,
                    size: "large",
                    children: m,
                  })),
                  (u[20] = x),
                  (u[21] = j),
                  (u[22] = d),
                  (u[23] = g))
                : (g = u[23]),
              u[24] !== g || u[25] !== l
                ? ((C = (0, s.jsxs)("div", { className: "flex items-center gap-2", children: [l, g] })),
                  (u[24] = g),
                  (u[25] = l),
                  (u[26] = C))
                : (C = u[26]),
              u[27] !== C || u[28] !== o || u[29] !== i
                ? ((p = (0, s.jsxs)("div", { className: "flex w-full flex-col gap-3", children: [o, i, C] })),
                  (u[27] = C),
                  (u[28] = o),
                  (u[29] = i),
                  (u[30] = p))
                : (p = u[30]),
              p
            )
          }
          return (
            u[31] !== g || u[32] !== p || u[33] !== y
              ? ((t = g
                  ? (0, s.jsx)(r.$, {
                      color: "primary",
                      className: "w-full justify-center py-2.5",
                      onClick: y,
                      children: p
                        ? (0, s.jsx)(a.A, {
                            id: "electron.onboarding.login.chatgpt.cancel",
                            defaultMessage: "Cancel sign-in",
                          })
                        : (0, s.jsx)(a.A, {
                            id: "electron.onboarding.login.chatgpt.continue",
                            defaultMessage: "Continue with ChatGPT",
                          }),
                    })
                  : null),
                (u[31] = g),
                (u[32] = p),
                (u[33] = y),
                (u[34] = t))
              : (t = u[34]),
            u[35] !== m || u[36] !== p || u[37] !== S
              ? ((n =
                  m && !p
                    ? (0, s.jsx)(r.$, {
                        color: "outline",
                        className: "w-full justify-center py-2.5",
                        onClick: S,
                        children: (0, s.jsx)(a.A, {
                          id: "electron.onboarding.login.apikey.open",
                          defaultMessage: "Enter API key",
                        }),
                      })
                    : null),
                (u[35] = m),
                (u[36] = p),
                (u[37] = S),
                (u[38] = n))
              : (n = u[38]),
            u[39] !== t || u[40] !== n
              ? ((d = (0, s.jsxs)("div", { className: "flex w-full max-w-[200px] flex-col gap-3", children: [t, n] })),
                (u[39] = t),
                (u[40] = n),
                (u[41] = d))
              : (d = u[41]),
            d
          )
        },
      },
    )
  },
  SVco(e, t, n) {
    let s = (0, n("H5Qk").YK)({
      black: { id: "codex.projectAppearance.color.option.black", defaultMessage: "Default" },
      blue: { id: "codex.projectAppearance.color.option.blue", defaultMessage: "Blue" },
      green: { id: "codex.projectAppearance.color.option.green", defaultMessage: "Green" },
      orange: { id: "codex.projectAppearance.color.option.orange", defaultMessage: "Orange" },
      pink: { id: "codex.projectAppearance.color.option.pink", defaultMessage: "Pink" },
      purple: { id: "codex.projectAppearance.color.option.purple", defaultMessage: "Purple" },
      red: { id: "codex.projectAppearance.color.option.red", defaultMessage: "Red" },
      yellow: { id: "codex.projectAppearance.color.option.yellow", defaultMessage: "Yellow" },
    })
    n.d(
      t,
      {},
      {
        E: function (e, t) {
          return e.formatMessage(s[t])
        },
        K: ["black", "red", "orange", "yellow", "green", "blue", "purple", "pink"],
      },
    )
  },
  VFAI(e, t, n) {
    var s = n("fo2r"),
      o = n("ChYf"),
      i = (n("SPnB"), n("WHIu")),
      l = n("GaA7"),
      a = n("OWtl"),
      r = n("OMIV"),
      c = n("jBHQ"),
      d = n("xS4d"),
      u = n("PIwo"),
      m = n("uodG")
    ;(0, s.un)(
      a.u,
      ({ get: e }) => !!e(o.G, { name: "codex.browser" }).isCapable && "enabled" === e(u.gi) && e(r.JW, u.i2),
    )
    let g = (0, s.i1)(a.u, (e, { get: t }) => {
      let n = "enabled" === t(u.gi),
        s = n && (0, m.Z)({ remoteControlConnectionsState: t(d.h9), slingshotEnabled: t(r.JW, u.i2) }),
        o = "page" === e ? r.JW : c.P,
        a = []
      return (
        s && a.push("control-this-mac"),
        (s || 0) && !t(o, u.K0) && a.push("access-other-devices"),
        n && (l.appServices?.sshConnections != null && a.push("ssh"), t(d.K)?.length && a.push("wsl")),
        null != t(i.Ii) && t(o, i.wM) && a.push("remotes"),
        a
      )
    })
    n.d(t, {}, { m: g })
  },
  lT8Y(e, t, n) {
    var s = n("H5Qk")
    let o = (0, s.zR)({ id: "codex.remoteHostColorPicker.title", defaultMessage: "Connection color" }),
      i = {
        keywords: [o],
        section: "connections",
        id: "connections-remotes",
        title: (0, s.zR)({ id: "settings.chatGpt.remotes.title", defaultMessage: "Remotes" }),
        description: (0, s.zR)({
          id: "settings.chatGpt.remotes.description",
          defaultMessage: "Connect your computers to ChatGPT and manage their connection status.",
        }),
      },
      l = {
        section: "connections",
        id: "chatgpt-remote-name-field",
        title: (0, s.zR)({ id: "settings.chatGpt.remotes.nameLabel", defaultMessage: "Remote name" }),
      },
      a = {
        section: "connections",
        id: "chatgpt-add-remote",
        title: (0, s.zR)({ id: "settings.chatGpt.remotes.add", defaultMessage: "Add remote" }),
      }
    n.d(t, {}, { Ef: i, Hk: a, Wn: o, ju: l })
  },
  HAL8(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      i = n("s3Uq"),
      l = n("fo2r"),
      a = n("meUz"),
      r = n("AApV"),
      c = n("VsZQ"),
      d = n("Uokk"),
      u = n("GLfw"),
      m = n("ZHMx"),
      g = n("ygO2"),
      h = n("fUne"),
      f = n("mUDD"),
      C = n("Ot7V"),
      x = n("HOLv"),
      p = n("SGsN"),
      v = n("X5YM"),
      j = n("J3WM"),
      b = n("K1N8"),
      y = n("OWtl"),
      S = n("D1V6"),
      M = n("WFY2")
    function A(e) {
      let t,
        n,
        A,
        _,
        I,
        w,
        N,
        E,
        R,
        O,
        L,
        D,
        P,
        k,
        T,
        z,
        H,
        V,
        U,
        G,
        F,
        q,
        Z,
        X,
        $,
        W,
        K,
        B,
        Q = (0, o.c)(83),
        { hostId: Y, onOpenChange: J, onAuthenticated: ee } = e,
        et = (0, l.gh)(y.u),
        en = (0, c.A)(),
        es = (0, l._U)(v.Q, Y),
        eo = "ready" === es.status && es.chatgpt,
        ei = "ready" === es.status && es.api,
        [el, ea] = (0, r.useState)(null),
        [er, ec] = (0, r.useState)(""),
        [ed, eu] = (0, r.useState)(!1),
        [em, eg] = (0, r.useState)(null),
        eh = null != em,
        ef = null != el
      ;(Q[0] !== el
        ? ((t = () => () => el?.abort()), (n = [el]), (Q[0] = el), (Q[1] = t), (Q[2] = n))
        : ((t = Q[1]), (n = Q[2])),
        (0, r.useEffect)(t, n),
        Q[3] !== em
          ? ((A = () => () => em?.abort()), (_ = [em]), (Q[3] = em), (Q[4] = A), (Q[5] = _))
          : ((A = Q[4]), (_ = Q[5])),
        (0, r.useEffect)(A, _),
        Q[6] !== el || Q[7] !== eo
          ? ((I = () => {
              eo || el?.abort()
            }),
            (w = [el, eo]),
            (Q[6] = el),
            (Q[7] = eo),
            (Q[8] = I),
            (Q[9] = w))
          : ((I = Q[8]), (w = Q[9])),
        (0, r.useEffect)(I, w),
        Q[10] !== ei || Q[11] !== em
          ? ((N = () => {
              ei || em?.abort()
            }),
            (E = [ei, em]),
            (Q[10] = ei),
            (Q[11] = em),
            (Q[12] = N),
            (Q[13] = E))
          : ((N = Q[12]), (E = Q[13])),
        (0, r.useEffect)(N, E),
        Q[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((R = () => {
              ;(ea(null), ec(""), eu(!1), eg(null))
            }),
            (Q[14] = R))
          : (R = Q[14]))
      let eC = R
      Q[15] !== el || Q[16] !== em || Q[17] !== J
        ? ((O = (e) => {
            let { abortPendingLogin: t } = e
            ;(t && (el?.abort(), em?.abort()), eC(), J(!1))
          }),
          (Q[15] = el),
          (Q[16] = em),
          (Q[17] = J),
          (Q[18] = O))
        : (O = Q[18])
      let ex = O
      Q[19] !== en || Q[20] !== et
        ? ((L = (e) => {
            et.get(p.Id).warning(
              en.formatMessage(
                { id: "settings.remoteConnections.auth.error", defaultMessage: "Sign-in failed: {message}" },
                { message: (0, a.Rt_)(e) },
              ),
            )
          }),
          (Q[19] = en),
          (Q[20] = et),
          (Q[21] = L))
        : (L = Q[21])
      let ep = L
      Q[22] !== el ||
      Q[23] !== ex ||
      Q[24] !== Y ||
      Q[25] !== ef ||
      Q[26] !== es.chatgpt ||
      Q[27] !== es.status ||
      Q[28] !== ee ||
      Q[29] !== et ||
      Q[30] !== ep
        ? ((D = async () => {
            if (ef) {
              ;(el?.abort(), ea(null))
              return
            }
            if ("ready" !== es.status || !es.chatgpt) return
            let e = new AbortController()
            ;(ea(e),
              await (async () => {
                try {
                  let { authUrl: t, completion: n } = await (0, m.NR)({ scope: et, hostId: Y, signal: e.signal })
                  e.signal.aborted ||
                    (0, C.E0)({
                      href: (0, S.Z)({
                        authUrl: t,
                        codexAppVersion: (0, S.y)(et),
                        useDesktopAuth: !1,
                        useStreamlinedLoginUx: !1,
                      }),
                      initiator: "open_in_browser_bridge",
                      openTarget: "external-browser",
                    })
                  let s = await n
                  if (e.signal.aborted) return
                  if (!s.success) {
                    ;(M.v.warning("[remote-connections/auth] chatgpt_sign_in_failed", {
                      safe: {},
                      sensitive: { hostId: Y, error: s.error ?? "Unknown error" },
                    }),
                      ep(s.error ?? "Unknown error"))
                    return
                  }
                  ;(ee?.(Y), ex({ abortPendingLogin: !1 }))
                } catch (e) {
                  if (e?.name === "AbortError") return
                  ;(M.v.warning("[remote-connections/auth] chatgpt_sign_in_failed", {
                    safe: {},
                    sensitive: { error: e, hostId: Y },
                  }),
                    ep(e))
                }
              })().finally(() => {
                ea((t) => (t === e ? null : t))
              }))
          }),
          (Q[22] = el),
          (Q[23] = ex),
          (Q[24] = Y),
          (Q[25] = ef),
          (Q[26] = es.chatgpt),
          (Q[27] = es.status),
          (Q[28] = ee),
          (Q[29] = et),
          (Q[30] = ep),
          (Q[31] = D))
        : (D = Q[31])
      let ev = D
      Q[32] !== er ||
      Q[33] !== ex ||
      Q[34] !== Y ||
      Q[35] !== eh ||
      Q[36] !== es.api ||
      Q[37] !== es.status ||
      Q[38] !== ee ||
      Q[39] !== et ||
      Q[40] !== ep
        ? ((P = async () => {
            let e = er.trim()
            if (!e || eh || "ready" !== es.status || !es.api) return
            let t = new AbortController()
            ;(eg(t),
              await (async () => {
                try {
                  if ((await (0, u.ls)(et, Y).loginWithApiKey(e), t.signal.aborted)) return
                  ;(ee?.(Y), ex({ abortPendingLogin: !1 }))
                } catch (e) {
                  if (t.signal.aborted) return
                  ;(M.v.warning("[remote-connections/auth] api_key_sign_in_failed", {
                    safe: {},
                    sensitive: { error: e, hostId: Y },
                  }),
                    ep(e))
                }
              })().finally(() => {
                eg((e) => (e === t ? null : e))
              }))
          }),
          (Q[32] = er),
          (Q[33] = ex),
          (Q[34] = Y),
          (Q[35] = eh),
          (Q[36] = es.api),
          (Q[37] = es.status),
          (Q[38] = ee),
          (Q[39] = et),
          (Q[40] = ep),
          (Q[41] = P))
        : (P = Q[41])
      let ej = P
      return (
        Q[42] !== ex || Q[43] !== J
          ? ((k = (e) => {
              e ? J(!0) : ex({ abortPendingLogin: !0 })
            }),
            (Q[42] = ex),
            (Q[43] = J),
            (Q[44] = k))
          : (k = Q[44]),
        Q[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = { "aria-describedby": void 0 }), (Q[45] = T))
          : (T = Q[45]),
        Q[46] !== en
          ? ((z = en.formatMessage({ id: "settings.remoteConnections.auth.title", defaultMessage: "Login required" })),
            (Q[46] = en),
            (Q[47] = z))
          : (z = Q[47]),
        Q[48] !== z
          ? ((H = (0, s.jsx)(h.L3, { className: "sr-only", children: z })), (Q[48] = z), (Q[49] = H))
          : (H = Q[49]),
        Q[50] === Symbol.for("react.memo_cache_sentinel")
          ? ((V = (0, s.jsx)(f.c7, {
              className: "min-w-0 flex-1",
              title: (0, s.jsx)(d.A, { id: "settings.remoteConnections.auth.title", defaultMessage: "Login required" }),
              subtitle: (0, s.jsx)(d.A, {
                id: "settings.remoteConnections.auth.description",
                defaultMessage: "Authenticate the Codex CLI on this remote machine to continue",
              }),
            })),
            (Q[50] = V))
          : (V = Q[50]),
        Q[51] !== en
          ? ((U = en.formatMessage({ id: "settings.remoteConnections.auth.closeIcon", defaultMessage: "Close" })),
            (Q[51] = en),
            (Q[52] = U))
          : (U = Q[52]),
        Q[53] !== ex ? ((G = () => ex({ abortPendingLogin: !0 })), (Q[53] = ex), (Q[54] = G)) : (G = Q[54]),
        Q[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = (0, s.jsx)(x.I, { "aria-hidden": !1, asset: i.Q })), (Q[55] = F))
          : (F = Q[55]),
        Q[56] !== U || Q[57] !== G
          ? ((q = (0, s.jsx)(f.OO, {
              children: (0, s.jsxs)("div", {
                className: "flex items-start justify-between gap-3",
                children: [
                  V,
                  (0, s.jsx)(g.$, {
                    "aria-label": U,
                    className: "-me-1 -mt-1 shrink-0",
                    color: "ghost",
                    size: "icon",
                    onClick: G,
                    children: F,
                  }),
                ],
              }),
            })),
            (Q[56] = U),
            (Q[57] = G),
            (Q[58] = q))
          : (q = Q[58]),
        Q[59] !== er ||
        Q[60] !== ej ||
        Q[61] !== ev ||
        Q[62] !== Y ||
        Q[63] !== ed ||
        Q[64] !== eh ||
        Q[65] !== ef ||
        Q[66] !== es.api ||
        Q[67] !== es.chatgpt ||
        Q[68] !== es.status
          ? ((Z = (0, s.jsx)(f.OO, {
              children: (0, s.jsx)("div", {
                className: "flex justify-center pt-2",
                children:
                  "ready" === es.status && (es.api || es.chatgpt)
                    ? (0, s.jsx)(b.c, {
                        allowApiKey: es.api,
                        allowChatGpt: es.chatgpt,
                        apiKeyValue: er,
                        isApiKeyEntryVisible: ed,
                        isApiKeySignInPending: eh,
                        isChatGptSignInPending: ef,
                        onApiKeySecondaryAction: () => {
                          ;(ec(""), eu(!1))
                        },
                        onApiKeySubmit: ej,
                        onApiKeyValueChange: ec,
                        onChatGptSignIn: ev,
                        onShowApiKeyEntry: () => eu(!0),
                        apiKeySecondaryActionLabel: (0, s.jsx)(d.A, {
                          id: "settings.remoteConnections.auth.back",
                          defaultMessage: "Back",
                        }),
                      })
                    : (0, s.jsx)(j.G, { hostId: Y }),
              }),
            })),
            (Q[59] = er),
            (Q[60] = ej),
            (Q[61] = ev),
            (Q[62] = Y),
            (Q[63] = ed),
            (Q[64] = eh),
            (Q[65] = ef),
            (Q[66] = es.api),
            (Q[67] = es.chatgpt),
            (Q[68] = es.status),
            (Q[69] = Z))
          : (Z = Q[69]),
        Q[70] !== ex ? ((X = () => ex({ abortPendingLogin: !0 })), (Q[70] = ex), (Q[71] = X)) : (X = Q[71]),
        Q[72] === Symbol.for("react.memo_cache_sentinel")
          ? (($ = (0, s.jsx)(d.A, { id: "settings.remoteConnections.auth.close", defaultMessage: "Close" })),
            (Q[72] = $))
          : ($ = Q[72]),
        Q[73] !== X
          ? ((W = (0, s.jsx)(f.OO, {
              children: (0, s.jsx)(f.Es, {
                children: (0, s.jsx)(g.$, { color: "ghost", type: "button", onClick: X, children: $ }),
              }),
            })),
            (Q[73] = X),
            (Q[74] = W))
          : (W = Q[74]),
        Q[75] !== H || Q[76] !== q || Q[77] !== Z || Q[78] !== W
          ? ((K = (0, s.jsxs)(f.R4, { children: [H, q, Z, W] })),
            (Q[75] = H),
            (Q[76] = q),
            (Q[77] = Z),
            (Q[78] = W),
            (Q[79] = K))
          : (K = Q[79]),
        Q[80] !== k || Q[81] !== K
          ? ((B = (0, s.jsx)(h.lG, {
              open: !0,
              onOpenChange: k,
              contentProps: T,
              showDialogClose: !1,
              size: "compact",
              children: K,
            })),
            (Q[80] = k),
            (Q[81] = K),
            (Q[82] = B))
          : (B = Q[82]),
        B
      )
    }
    n.d(
      t,
      {},
      {
        $: function (e) {
          let t,
            n = (0, o.c)(5),
            { hostId: i, open: l, onOpenChange: a, onAuthenticated: r } = e
          if (!l || null == i) {
            let e
            return (
              n[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(s.Fragment, {})), (n[0] = e))
                : (e = n[0]),
              e
            )
          }
          return (
            n[1] !== i || n[2] !== r || n[3] !== a
              ? ((t = (0, s.jsx)(A, { hostId: i, onOpenChange: a, onAuthenticated: r }, i)),
                (n[1] = i),
                (n[2] = r),
                (n[3] = a),
                (n[4] = t))
              : (t = n[4]),
            t
          )
        },
      },
    )
  },
  lofq(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      i = n("bQt2"),
      l = n("AApV"),
      a = n("VsZQ"),
      r = n("Uokk"),
      c = n("H5Qk"),
      d = n("ygO2"),
      u = n("fUne"),
      m = n("mUDD"),
      g = n("EShr"),
      h = n("zLIa"),
      f = n("RNqs"),
      C = n("FjhA")
    function x(e) {
      return e.values.authMode
    }
    function p(e) {
      return e.length > 0
        ? (0, s.jsx)(m.OO, {
            children: (0, s.jsx)("div", { className: "rounded-md border p-2 text-sm text-danger", children: e.map(v) }),
          })
        : null
    }
    function v(e) {
      var t
      return (0, s.jsx)("div", { children: ((t = e), (0, s.jsx)(r.A, { ...b[t] })) }, e)
    }
    function j(e) {
      let t,
        n,
        i,
        l,
        a = (0, o.c)(13),
        { label: r, value: c, placeholder: d, onChange: u, onBlur: m, disabled: g } = e,
        f = void 0 !== g && g
      return (
        a[0] !== r
          ? ((t = (0, s.jsx)("span", { className: "text-xs font-medium text-default", children: r })),
            (a[0] = r),
            (a[1] = t))
          : (t = a[1]),
        a[2] !== u ? ((n = (e) => u(e.target.value)), (a[2] = u), (a[3] = n)) : (n = a[3]),
        a[4] !== f || a[5] !== m || a[6] !== d || a[7] !== n || a[8] !== c
          ? ((i = (0, s.jsx)(h.pd, { value: c, disabled: f, onChange: n, onBlur: m, placeholder: d })),
            (a[4] = f),
            (a[5] = m),
            (a[6] = d),
            (a[7] = n),
            (a[8] = c),
            (a[9] = i))
          : (i = a[9]),
        a[10] !== t || a[11] !== i
          ? ((l = (0, s.jsxs)("label", { className: "flex flex-col gap-1", children: [t, i] })),
            (a[10] = t),
            (a[11] = i),
            (a[12] = l))
          : (l = a[12]),
        l
      )
    }
    let b = (0, c.YK)({
      displayNameRequired: {
        id: "settings.remoteConnections.dialog.field.displayName.error",
        defaultMessage: "Display name is required",
      },
      sshHostRequired: {
        id: "settings.remoteConnections.dialog.field.sshHost.error",
        defaultMessage: "Hostname is required",
      },
      sshPortInteger: {
        id: "settings.remoteConnections.dialog.field.sshPort.intError",
        defaultMessage: "SSH port must be an integer",
      },
      sshPortRange: {
        id: "settings.remoteConnections.dialog.field.sshPort.rangeError",
        defaultMessage: "SSH port must be between 1 and 65535",
      },
      identityRequired: {
        id: "settings.remoteConnections.dialog.field.identity.error",
        defaultMessage: "Identity file path is required",
      },
      duplicateDisplayName: {
        id: "settings.remoteConnections.dialog.field.displayName.duplicateError",
        defaultMessage: "A connection with this display name already exists",
      },
    })
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n,
            c,
            v,
            b,
            y,
            S,
            M,
            A,
            _,
            I,
            w,
            N,
            E,
            R,
            O,
            L,
            D,
            P,
            k,
            T,
            z,
            H,
            V = (0, o.c)(72),
            {
              open: U,
              draft: G,
              existingConnections: F,
              editingHostId: q,
              color: Z,
              onOpenChange: X,
              onSubmit: $,
              isSaving: W,
            } = e,
            K = (0, a.A)(),
            [B, Q] = (0, l.useState)(),
            Y = null == q,
            J = !Y && "alias" === G.targetKind
          V[0] !== q || V[1] !== F
            ? ((t = (e) => {
                let t = (0, f.Sk)({ draft: e, existingConnections: F, editingHostId: q })
                if (0 !== t.length) return t
              }),
              (V[0] = q),
              (V[1] = F),
              (V[2] = t))
            : (t = V[2])
          let ee = t
          ;(V[3] !== ee
            ? ((n = {
                onChange: (e) => {
                  let { value: t } = e
                  return ee(t)
                },
                onSubmit: (e) => {
                  let { value: t } = e
                  return ee(t)
                },
              }),
              (V[3] = ee),
              (V[4] = n))
            : (n = V[4]),
            V[5] !== B || V[6] !== W || V[7] !== $
              ? ((c = (e) => {
                  let { value: t } = e
                  W || $(t, B)
                }),
                (V[5] = B),
                (V[6] = W),
                (V[7] = $),
                (V[8] = c))
              : (c = V[8]),
            V[9] !== G || V[10] !== n || V[11] !== c
              ? ((v = { defaultValues: G, validators: n, onSubmit: c }),
                (V[9] = G),
                (V[10] = n),
                (V[11] = c),
                (V[12] = v))
              : (v = V[12]))
          let et = (0, i.m)(v)
          V[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((b = (0, s.jsx)(r.A, { id: "settings.remoteConnections.dialog.close", defaultMessage: "Close" })),
              (V[13] = b))
            : (b = V[13])
          let en = Y ? "default" : "compact"
          return (
            V[14] !== et
              ? ((y = (e) => {
                  ;(e.preventDefault(), et.handleSubmit())
                }),
                (V[14] = et),
                (V[15] = y))
              : (y = V[15]),
            V[16] !== Y
              ? ((S = (0, s.jsx)(m.OO, {
                  children: (0, s.jsx)(m.c7, {
                    title: (0, s.jsx)(u.L3, {
                      children: Y
                        ? (0, s.jsx)(r.A, {
                            id: "settings.remoteConnections.dialog.addTitle",
                            defaultMessage: "Add SSH connection",
                          })
                        : (0, s.jsx)(r.A, {
                            id: "settings.remoteConnections.dialog.editTitle",
                            defaultMessage: "Edit connection",
                          }),
                    }),
                  }),
                })),
                (V[16] = Y),
                (V[17] = S))
              : (S = V[17]),
            V[18] !== W
              ? ((M = (e) =>
                  W || 0 === e.submissionAttempts ? [] : (e.errorMap.onChange ?? e.errorMap.onSubmit ?? [])),
                (V[18] = W),
                (V[19] = M))
              : (M = V[19]),
            V[20] !== et.Subscribe || V[21] !== M
              ? ((A = (0, s.jsx)(et.Subscribe, { selector: M, children: p })),
                (V[20] = et.Subscribe),
                (V[21] = M),
                (V[22] = A))
              : (A = V[22]),
            V[23] !== Z || V[24] !== G.hostId || V[25] !== B || V[26] !== Y || V[27] !== W
              ? ((_ = (e) =>
                  (0, s.jsxs)("div", {
                    children: [
                      (0, s.jsx)("label", {
                        htmlFor: "remote-connection-display-name",
                        className: Y ? "mb-1 block text-xs font-medium text-default select-none" : "sr-only",
                        children: (0, s.jsx)(r.A, {
                          id: "settings.remoteConnections.dialog.field.displayName",
                          defaultMessage: "Display name",
                        }),
                      }),
                      (0, s.jsx)(h.pd, {
                        variant: "segmented",
                        leadingControl: (0, s.jsx)(C.IN, {
                          hostId: G.hostId,
                          color: void 0 === B ? Z : B,
                          disabled: W,
                          embedded: !0,
                          onChange: Q,
                        }),
                        id: "remote-connection-display-name",
                        autoFocus: Y,
                        value: e.state.value,
                        onChange: (t) => e.handleChange(t.target.value),
                        onBlur: e.handleBlur,
                        disabled: W,
                      }),
                    ],
                  })),
                (V[23] = Z),
                (V[24] = G.hostId),
                (V[25] = B),
                (V[26] = Y),
                (V[27] = W),
                (V[28] = _))
              : (_ = V[28]),
            V[29] !== et.Field || V[30] !== _
              ? ((I = (0, s.jsx)(et.Field, { name: "displayName", children: _ })),
                (V[29] = et.Field),
                (V[30] = _),
                (V[31] = I))
              : (I = V[31]),
            V[32] !== K || V[33] !== J || V[34] !== W
              ? ((w = (e) =>
                  (0, s.jsx)(j, {
                    label: J
                      ? (0, s.jsx)(r.A, {
                          id: "settings.remoteConnections.dialog.field.alias",
                          defaultMessage: "Alias",
                        })
                      : (0, s.jsx)(r.A, {
                          id: "settings.remoteConnections.dialog.field.sshHost",
                          defaultMessage: "Hostname",
                        }),
                    placeholder: J
                      ? void 0
                      : K.formatMessage({
                          id: "settings.remoteConnections.dialog.field.sshHost.placeholder",
                          defaultMessage: "host.com or user@host.com",
                        }),
                    value: e.state.value,
                    onChange: e.handleChange,
                    onBlur: e.handleBlur,
                    disabled: W || J,
                  })),
                (V[32] = K),
                (V[33] = J),
                (V[34] = W),
                (V[35] = w))
              : (w = V[35]),
            V[36] !== et.Field || V[37] !== w
              ? ((N = (0, s.jsx)(et.Field, { name: "sshHost", children: w })),
                (V[36] = et.Field),
                (V[37] = w),
                (V[38] = N))
              : (N = V[38]),
            V[39] !== et.Field || V[40] !== et.Subscribe || V[41] !== K || V[42] !== J || V[43] !== W
              ? ((E = J
                  ? null
                  : (0, s.jsxs)(s.Fragment, {
                      children: [
                        (0, s.jsx)(et.Field, {
                          name: "sshPort",
                          children: (e) =>
                            (0, s.jsx)(j, {
                              label: (0, s.jsxs)(s.Fragment, {
                                children: [
                                  (0, s.jsx)(r.A, {
                                    id: "settings.remoteConnections.dialog.field.sshPort",
                                    defaultMessage: "SSH port",
                                  }),
                                  " ",
                                  (0, s.jsx)("span", {
                                    className: "font-normal text-secondary",
                                    children: (0, s.jsx)(r.A, {
                                      id: "settings.remoteConnections.dialog.field.optional",
                                      defaultMessage: "(optional)",
                                    }),
                                  }),
                                ],
                              }),
                              value: e.state.value,
                              onChange: e.handleChange,
                              onBlur: e.handleBlur,
                              disabled: W,
                            }),
                        }),
                        (0, s.jsx)(et.Field, {
                          name: "authMode",
                          children: (e) =>
                            (0, s.jsx)(g.T, {
                              ariaLabel: K.formatMessage({
                                id: "settings.remoteConnections.dialog.authMode.ariaLabel",
                                defaultMessage: "SSH authentication method",
                              }),
                              fullWidth: !0,
                              options: [
                                {
                                  id: "none",
                                  disabled: W,
                                  label: (0, s.jsx)(r.A, {
                                    id: "settings.remoteConnections.dialog.authMode.none",
                                    defaultMessage: "No Auth",
                                  }),
                                },
                                {
                                  id: "identity",
                                  disabled: W,
                                  label: (0, s.jsx)(r.A, {
                                    id: "settings.remoteConnections.dialog.authMode.identity",
                                    defaultMessage: "Identity",
                                  }),
                                },
                              ],
                              selectedId: e.state.value,
                              onSelect: e.handleChange,
                            }),
                        }),
                        (0, s.jsx)(et.Subscribe, {
                          selector: x,
                          children: (e) =>
                            "identity" === e
                              ? (0, s.jsx)(et.Field, {
                                  name: "identity",
                                  children: (e) =>
                                    (0, s.jsx)(j, {
                                      label: (0, s.jsx)(r.A, {
                                        id: "settings.remoteConnections.dialog.field.identity",
                                        defaultMessage: "Identity file path",
                                      }),
                                      value: e.state.value,
                                      onChange: e.handleChange,
                                      onBlur: e.handleBlur,
                                      disabled: W,
                                    }),
                                })
                              : null,
                        }),
                      ],
                    })),
                (V[39] = et.Field),
                (V[40] = et.Subscribe),
                (V[41] = K),
                (V[42] = J),
                (V[43] = W),
                (V[44] = E))
              : (E = V[44]),
            V[45] !== I || V[46] !== N || V[47] !== E
              ? ((R = (0, s.jsx)(m.OO, {
                  children: (0, s.jsxs)("div", { className: "grid grid-cols-1 gap-4", children: [I, N, E] }),
                })),
                (V[45] = I),
                (V[46] = N),
                (V[47] = E),
                (V[48] = R))
              : (R = V[48]),
            V[49] !== X ? ((O = () => X(!1)), (V[49] = X), (V[50] = O)) : (O = V[50]),
            V[51] === Symbol.for("react.memo_cache_sentinel")
              ? ((L = (0, s.jsx)(r.A, { id: "settings.remoteConnections.dialog.cancel", defaultMessage: "Cancel" })),
                (V[51] = L))
              : (L = V[51]),
            V[52] !== W || V[53] !== O
              ? ((D = (0, s.jsx)(d.$, { color: "ghost", type: "button", disabled: W, onClick: O, children: L })),
                (V[52] = W),
                (V[53] = O),
                (V[54] = D))
              : (D = V[54]),
            V[55] === Symbol.for("react.memo_cache_sentinel")
              ? ((P = (0, s.jsx)(r.A, { id: "settings.remoteConnections.dialog.apply", defaultMessage: "Save" })),
                (V[55] = P))
              : (P = V[55]),
            V[56] !== W
              ? ((k = (0, s.jsx)(d.$, { color: "primary", type: "submit", loading: W, children: P })),
                (V[56] = W),
                (V[57] = k))
              : (k = V[57]),
            V[58] !== D || V[59] !== k
              ? ((T = (0, s.jsx)(m.OO, { className: "pt-4", children: (0, s.jsxs)(m.Es, { children: [D, k] }) })),
                (V[58] = D),
                (V[59] = k),
                (V[60] = T))
              : (T = V[60]),
            V[61] !== A || V[62] !== R || V[63] !== T || V[64] !== y || V[65] !== S
              ? ((z = (0, s.jsxs)(m.R4, { as: "form", onSubmit: y, children: [S, A, R, T] })),
                (V[61] = A),
                (V[62] = R),
                (V[63] = T),
                (V[64] = y),
                (V[65] = S),
                (V[66] = z))
              : (z = V[66]),
            V[67] !== X || V[68] !== U || V[69] !== z || V[70] !== en
              ? ((H = (0, s.jsx)(u.lG, { open: U, onOpenChange: X, dialogCloseLabel: b, size: en, children: z })),
                (V[67] = X),
                (V[68] = U),
                (V[69] = z),
                (V[70] = en),
                (V[71] = H))
              : (H = V[71]),
            H
          )
        },
      },
    )
  },
  RNqs(e, t, n) {
    var s = n("meUz")
    n.d(
      t,
      {},
      {
        AV: function (e, t) {
          let n = e.displayName.trim(),
            o = e.sshHost.trim(),
            i = "alias" === e.targetKind ? o : null
          if (null != i)
            return {
              hostId: (0, s.Er7)(i),
              connectionAnalyticsId: t?.connectionAnalyticsId,
              displayName: n,
              source: "discovered",
              alias: i,
              hostname: null,
              sshPort: null,
              identity: null,
            }
          let l = e.hostId
          return (
            t?.source === "codex-managed"
              ? (l = t.hostId)
              : l.startsWith("remote-ssh-codex-managed:") || (l = `remote-ssh-codex-managed:${crypto.randomUUID()}`),
            {
              hostId: l,
              connectionAnalyticsId: t?.connectionAnalyticsId,
              displayName: n,
              source: "codex-managed",
              alias: null,
              hostname: o,
              sshPort: (function (e) {
                let t = e.trim()
                if (0 === t.length || !/^\d+$/.test(t)) return null
                let n = Number(t)
                return Number.isSafeInteger(n) ? n : null
              })(e.sshPort),
              identity: "identity" === e.authMode ? e.identity.trim() : null,
            }
          )
        },
        D0: function (e) {
          return {
            hostId: e.hostId,
            displayName: e.displayName,
            targetKind: e.sshAlias?.trim() ? "alias" : "hostname",
            sshHost: e.sshAlias?.trim() || e.sshHost,
            sshPort: null == e.sshPort ? "" : String(e.sshPort),
            authMode: null == e.identity ? "none" : "identity",
            identity: e.identity ?? "",
          }
        },
        Sk: function ({ draft: e, editingHostId: t, existingConnections: n }) {
          let s = [],
            o = e.displayName.trim()
          ;(0 === o.length && s.push("displayNameRequired"), 0 === e.sshHost.trim().length && s.push("sshHostRequired"))
          let i = e.sshPort.trim()
          if (i.length > 0)
            if (/^\d+$/.test(i)) {
              let e = Number(i)
              ;(!Number.isSafeInteger(e) || e < 1 || e > 65535) && s.push("sshPortRange")
            } else s.push("sshPortInteger")
          return (
            "identity" === e.authMode && 0 === e.identity.trim().length && s.push("identityRequired"),
            n.some((e) => (null == t || e.hostId !== t) && e.displayName.trim() === o) &&
              s.push("duplicateDisplayName"),
            s
          )
        },
        X1: function () {
          return {
            hostId: `remote-ssh-codex-managed:${crypto.randomUUID()}`,
            displayName: "",
            targetKind: "hostname",
            sshHost: "",
            sshPort: "",
            authMode: "none",
            identity: "",
          }
        },
      },
    )
  },
  XNPs(e, t, n) {
    n.d(t, { RemoteConnectionsSettings: () => nx })
    var s = n("alUj"),
      o = n("niyd"),
      i = n("iRMi"),
      l = n("JyQW"),
      a = n("PQcP"),
      r = n("wBBm"),
      c = n("nuXe"),
      d = n.n(c),
      u = n("fo2r"),
      m = n("meUz"),
      g = n("kvYG"),
      h = n("AApV"),
      f = n("H5Qk"),
      C = n("VsZQ"),
      x = n("Uokk"),
      p = n("To5n"),
      v = n("wqL6"),
      j = n("zbf8"),
      b = n("Dgwo"),
      y = n("fO4j"),
      S = n("rljs"),
      M = n("Biv6"),
      A = n("tH5d"),
      _ = (e) =>
        (0, s.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 77,
          height: 23,
          fill: "currentColor",
          viewBox: "0 0 77 23",
          ...e,
          children: [
            (0, s.jsx)("path", {
              d: "M30.286 10.672a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm3.966 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm3.965 0a1.25 1.25 0 1 1-.001 2.5 1.25 1.25 0 0 1 0-2.5Z",
              opacity: 0.4,
            }),
            (0, s.jsx)("path", {
              d: "M24.54 16.716H5.972v.804c0 .45.364.815.814.815h16.938c.45 0 .814-.365.814-.815v-.804Zm2 .804a2.815 2.815 0 0 1-2.815 2.815H6.787a2.815 2.815 0 0 1-2.814-2.815v-1.2c0-.886.718-1.604 1.604-1.604h19.357c.886 0 1.605.718 1.605 1.604v1.2Z",
            }),
            (0, s.jsx)("path", {
              d: "M23.256 15.716v-9.5a1 1 0 0 0-1-1h-14a1 1 0 0 0-1 1v9.5a1 1 0 1 1-2 0v-9.5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9.5a1 1 0 0 1-2 0ZM71.027 14.5V6a1 1 0 0 0-1-1h-16a1 1 0 1 1 0-2h16a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3h-5.98a1 1 0 0 1 0-2h5.98a1 1 0 0 0 1-1Z",
            }),
            (0, s.jsx)("path", {
              d: "M67.527 19.5a1.5 1.5 0 0 1-1.5 1.5h-1.98a1 1 0 1 1 0-2h1.48v-2.5a1 1 0 0 1 2 0v3Zm-8.563-1.01h-15v.491a.5.5 0 0 0 .5.5h14a.5.5 0 0 0 .5-.5v-.491Zm2 .491a2.5 2.5 0 0 1-2.5 2.5h-14a2.5 2.5 0 0 1-2.5-2.5v-.991a1.5 1.5 0 0 1 1.5-1.5h16a1.5 1.5 0 0 1 1.5 1.5v.991Z",
            }),
            (0, s.jsx)("path", {
              d: "M57.903 17.49V9.984a1 1 0 0 0-1-1H46.024a1 1 0 0 0-1 1v7.506a1 1 0 0 1-2 0V9.984a3 3 0 0 1 3-3h10.88a3 3 0 0 1 3 3v7.506a1 1 0 0 1-2 0Z",
            }),
          ],
        }),
      I = (e) =>
        (0, s.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 66,
          height: 24,
          fill: "currentColor",
          viewBox: "0 0 66 24",
          ...e,
          children: [
            (0, s.jsx)("path", {
              d: "M29.323 10.672a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm3.965 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm3.965 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
              opacity: 0.4,
            }),
            (0, s.jsx)("path", {
              d: "M23.576 16.715H5.009v.805c0 .45.365.814.815.814H22.76c.45 0 .814-.365.815-.814v-.805Zm2 .805a2.815 2.815 0 0 1-2.815 2.814H5.824a2.815 2.815 0 0 1-2.815-2.814v-1.2c0-.887.719-1.605 1.605-1.605H23.97c.886 0 1.606.718 1.606 1.604v1.2Z",
            }),
            (0, s.jsx)("path", {
              d: "M22.293 15.715v-9.5a1 1 0 0 0-1-1h-14a1 1 0 0 0-1 1v9.5a1 1 0 1 1-2 0v-9.5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9.5a1 1 0 1 1-2 0Zm26.148-7.341a1.22 1.22 0 1 1-2.44 0 1.22 1.22 0 0 1 2.44 0Zm0 7.25a1.22 1.22 0 1 1-2.44 0 1.22 1.22 0 0 1 2.44 0Z",
            }),
            (0, s.jsx)("path", {
              d: "M61.036 6.75c0-.524-.446-1-1.063-1H45.02c-.616 0-1.062.476-1.062 1V11h17.078V6.75Zm2 6.25H41.958V6.75c0-1.686 1.4-3 3.062-3h14.953c1.663 0 3.063 1.314 3.063 3V13Z",
            }),
            (0, s.jsx)("path", {
              d: "M61.036 13H43.958v4.25c0 .523.446 1 1.062 1h14.953c.617 0 1.063-.477 1.063-1V13Zm2 4.25c0 1.685-1.4 3-3.063 3H45.02c-1.662 0-3.062-1.315-3.062-3V11h21.078v6.25Z",
            }),
          ],
        }),
      w = n("mUEW"),
      N = n("ygO2"),
      E = n("HOLv"),
      R = n("FrrB"),
      O = n("EShr"),
      L = n("SGsN"),
      D = n("wwME"),
      P = n("yGJW"),
      k = n("xS4d"),
      T = n("KhlE"),
      z = n("GaA7"),
      H = n("q77y"),
      V = n("OWtl"),
      U = n("jxU8"),
      G = n("pO0d"),
      F = n("BSnr"),
      q = n("odCE"),
      Z = n("QyE3"),
      X = n("ZEx5"),
      $ = n("lJwT"),
      W = n("hZax"),
      K = n("WFY2"),
      B = n("Wbxh"),
      Q = n("gBBC"),
      Y = n("SIT2"),
      J = n("AzNg"),
      ee = n("VFAI"),
      et = n("Qj3r"),
      en = n("ihPm"),
      es = (e) =>
        (0, s.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 61,
          height: 23,
          fill: "currentColor",
          viewBox: "0 0 61 23",
          ...e,
          children: [
            (0, s.jsx)("path", {
              d: "M15.01 5.012a1 1 0 0 0-1-1h-8a1 1 0 0 0-1 1v13.5a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-13.5Zm40.8 11.706H37.245v.803c0 .45.364.815.814.815h16.937c.45 0 .815-.365.815-.814v-.804Zm-43.802-.456a1 1 0 1 1 0 2h-4a1 1 0 1 1 0-2h4Zm42.52-10.044a1 1 0 0 0-1-1h-14a1 1 0 0 0-1 1v8.5h16v-8.5Zm2 8.531c.732.15 1.283.797 1.283 1.573v1.2a2.815 2.815 0 0 1-2.815 2.814H38.059a2.814 2.814 0 0 1-2.814-2.814v-1.2c0-.776.55-1.424 1.283-1.573V6.218a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8.531Zm-39.519 3.763a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-13.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v13.5Z",
            }),
            (0, s.jsx)("path", {
              d: "M22.26 10.672a1.25 1.25 0 1 1-.001 2.5 1.25 1.25 0 0 1 0-2.5Zm3.965 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm3.965 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
              opacity: 0.4,
            }),
          ],
        }),
      eo = n("tniZ"),
      ei = n("Oqel")
    function el(e) {
      let t,
        n = (0, o.c)(2),
        { onClose: i } = e
      return (
        n[0] !== i ? ((t = (0, s.jsx)(ei.n, { onClose: i, variant: "dialog" })), (n[0] = i), (n[1] = t)) : (t = n[1]),
        t
      )
    }
    var ea = n("X6Vn"),
      er = n("RNul"),
      ec = n("F0xz"),
      ed = (e) =>
        (0, s.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 16.0623 16.062",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, s.jsx)("path", {
            d: "M8.68783 7.46029L8.84212 7.49545L15.2913 9.43002L15.4642 9.4974C16.2215 9.86494 16.2705 10.9544 15.5492 11.388L15.3822 11.4701L12.5872 12.5872L11.4701 15.3822C11.1135 16.2734 9.89125 16.2756 9.4974 15.4642L9.43002 15.2913L7.49544 8.84213C7.26342 8.06873 7.92452 7.34418 8.68783 7.46029ZM10.4984 14.2288L11.3929 11.9954L11.4388 11.8949C11.5579 11.6675 11.7549 11.4891 11.9954 11.3929L14.2288 10.4984L8.90072 8.90072L10.4984 14.2288ZM3.90365 10.9749C4.16329 10.7153 4.58436 10.7154 4.84408 10.9749C5.10378 11.2346 5.10378 11.6557 4.84408 11.9154L3.0765 13.6829C2.8168 13.9426 2.39577 13.9426 2.13607 13.6829C1.87654 13.4232 1.87643 13.0022 2.13607 12.7425L3.90365 10.9749ZM0.837242 5.3265L3.25228 5.97299L3.37826 6.02084C3.65484 6.1591 3.80597 6.47712 3.72298 6.78744C3.63984 7.09774 3.34997 7.298 3.04134 7.27963L2.90853 7.25814L0.493492 6.61068L0.367515 6.56283C0.0908205 6.42452 -0.0603919 6.10666 0.0227886 5.79623C0.105991 5.4859 0.395735 5.28652 0.704429 5.30502L0.837242 5.3265ZM12.847 2.05111C13.1051 1.88059 13.4556 1.90894 13.6829 2.13607C13.9426 2.39577 13.9426 2.8168 13.6829 3.0765L11.9154 4.84408C11.6557 5.10378 11.2346 5.10378 10.9749 4.84408C10.7154 4.58437 10.7153 4.16329 10.9749 3.90365L12.7425 2.13607L12.847 2.05111ZM5.79623 0.0227907C6.15098 -0.0722656 6.51562 0.138739 6.61068 0.493494L7.25814 2.90853L7.27962 3.04135C7.298 3.34998 7.09774 3.63984 6.78744 3.72299C6.47713 3.80592 6.15908 3.65484 6.02084 3.37826L5.97298 3.25228L5.3265 0.837244L5.30502 0.704431C5.28652 0.395771 5.48595 0.106026 5.79623 0.0227907Z",
            fill: "currentColor",
          }),
        }),
      eu = n("ueZL"),
      em = n("h6i7"),
      eg = n("RxZZ"),
      eh = n("DDOY"),
      ef = n("kfGJ"),
      eC = n("fJ4f"),
      ex = n("xs0e"),
      ep = n("AWNZ"),
      ev = n("Oik0"),
      ej = (e) =>
        (0, s.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 19.3131 15.4971",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, s.jsx)("path", {
            d: "M13.5748 3.99805C13.5748 3.40409 13.5741 2.9985 13.5485 2.68457C13.5297 2.45518 13.4999 2.30738 13.4616 2.2002L13.4205 2.10449C13.3015 1.87093 13.1203 1.67534 12.8981 1.53906L12.8004 1.48438C12.687 1.42659 12.5265 1.38146 12.2204 1.35645C11.9064 1.33082 11.5008 1.33008 10.9069 1.33008H8.40687C7.81256 1.33008 7.40645 1.3308 7.09242 1.35645C6.86284 1.37521 6.71525 1.40501 6.60805 1.44336L6.51234 1.48438C6.27892 1.60334 6.08414 1.78476 5.94789 2.00684L5.8932 2.10449C5.83539 2.21795 5.78932 2.3783 5.7643 2.68457C5.73867 2.9985 5.73793 3.4041 5.73793 3.99805V11.498C5.73793 12.0924 5.73864 12.4985 5.7643 12.8125C5.78932 13.1188 5.83539 13.2791 5.8932 13.3926L5.94789 13.4902C6.08408 13.7121 6.27912 13.8928 6.51234 14.0117L6.60805 14.0527C6.71527 14.0911 6.86269 14.1219 7.09242 14.1406C7.40645 14.1663 7.81258 14.167 8.40687 14.167H10.9069C11.5008 14.167 11.9064 14.1663 12.2204 14.1406C12.5266 14.1156 12.687 14.0695 12.8004 14.0117L12.8981 13.957C13.1202 13.8208 13.3016 13.626 13.4205 13.3926L13.4616 13.2969C13.4999 13.1897 13.5297 13.0421 13.5485 12.8125C13.5741 12.4985 13.5748 12.0924 13.5748 11.498V3.99805ZM1.29945 3.5C1.53086 3.29514 1.88139 3.27416 2.13832 3.4668C2.43209 3.68713 2.49236 4.10365 2.27211 4.39746L1.44594 5.49805C1.35163 5.6241 1.34344 5.79468 1.42445 5.92969L1.985 6.86426L2.04262 6.96778C2.29256 7.45758 2.29238 8.03845 2.04262 8.52832L1.985 8.63184L1.38539 9.63184C1.31174 9.75459 1.31174 9.9085 1.38539 10.0313L2.31019 11.5732L2.36781 11.6943C2.47071 11.9861 2.35733 12.32 2.08168 12.4854C1.80607 12.6506 1.45866 12.5933 1.24965 12.3652L1.16957 12.2568L0.244764 10.7158C-0.0815946 10.1719 -0.0815817 9.49218 0.244764 8.94824L0.844374 7.94824L0.886366 7.85059C0.90467 7.78355 0.904788 7.71253 0.886366 7.64551L0.844374 7.54883L0.283827 6.61426C-0.0754302 6.0155 -0.0364043 5.25886 0.38246 4.7002L1.20766 3.59961L1.29945 3.5ZM17.2311 3.42774C17.5066 3.2626 17.8541 3.32006 18.0631 3.54785L18.1432 3.65625L19.0289 5.13281L19.0924 5.24707C19.3631 5.78714 19.3297 6.43123 19.0045 6.94043L18.9303 7.04688L18.5299 7.58106C18.4355 7.70702 18.4266 7.87761 18.5075 8.0127L19.068 8.94824L19.1256 9.05176C19.3755 9.54172 19.3757 10.1224 19.1256 10.6123L19.068 10.7158L18.1432 12.2568C17.9543 12.5717 17.546 12.6743 17.2311 12.4854C16.9163 12.2965 16.8139 11.8881 17.0026 11.5732L17.9284 10.0313L17.9694 9.93457C17.9878 9.86749 17.9877 9.7966 17.9694 9.72949L17.9284 9.63184L17.3668 8.69727C17.0077 8.09854 17.0467 7.3418 17.4655 6.78321L17.8668 6.24903L17.8981 6.2002C17.953 6.0981 17.9588 5.97637 17.9147 5.86914L17.8883 5.81739L17.0026 4.34082L16.9459 4.21875C16.8431 3.92696 16.9555 3.59311 17.2311 3.42774ZM10.4899 2.69434C10.8571 2.69436 11.1549 2.99212 11.1549 3.35938C11.1547 3.72643 10.857 4.02439 10.4899 4.02442H8.82289C8.45589 4.02427 8.15809 3.72635 8.15785 3.35938C8.15785 2.9922 8.45575 2.69449 8.82289 2.69434H10.4899ZM14.9049 11.498C14.9049 12.0705 14.9058 12.5401 14.8746 12.9209C14.8469 13.2608 14.7905 13.5744 14.6637 13.8701L14.6051 13.9961C14.3746 14.4485 14.0239 14.8268 13.5934 15.0908L13.4039 15.1973C13.0718 15.3664 12.7172 15.4341 12.3287 15.4658C11.9481 15.4969 11.479 15.4971 10.9069 15.4971H8.40687C7.83446 15.4971 7.36478 15.4969 6.98402 15.4658C6.64417 15.4381 6.33043 15.3826 6.0348 15.2559L5.90883 15.1973C5.45643 14.9668 5.07816 14.6159 4.8141 14.1855L4.70765 13.9961C4.53841 13.6639 4.47085 13.3094 4.4391 12.9209C4.40799 12.5401 4.40785 12.0705 4.40785 11.498V3.99805C4.40785 3.42591 4.40802 2.95682 4.4391 2.57617C4.47084 2.18776 4.5385 1.83309 4.70765 1.50098L4.8141 1.31153C5.07815 0.881047 5.45638 0.530355 5.90883 0.299807L6.0348 0.241213C6.33047 0.114425 6.64412 0.0580467 6.98402 0.0302756C7.36478 -0.000831299 7.83447 2.15602e-06 8.40687 2.15602e-06H10.9069C11.479 1.93302e-06 11.9481 -0.000805488 12.3287 0.0302756C12.7172 0.0620151 13.0718 0.130593 13.4039 0.299807L13.5934 0.405276C14.024 0.669346 14.3745 1.04841 14.6051 1.50098L14.6637 1.62598C14.7907 1.92182 14.8469 2.23605 14.8746 2.57617C14.9057 2.95681 14.9049 3.42594 14.9049 3.99805V11.498Z",
            fill: "currentColor",
          }),
        }),
      eb = n("XLec"),
      ey = n("suax"),
      eS = n("AgGz")
    function eM(e) {
      switch (e.clientType) {
        case "CODEX_CLI":
          return (0, s.jsx)(eS.A, { className: "icon-sm" })
        case "CODEX_DESKTOP_APP":
        case "CODEX_UNKNOWN":
          return (0, s.jsx)(eb.A, { className: "icon-sm" })
        case "CODEX_IDE_VSCODE":
        case "CODEX_IDE_XCODE":
        case "CODEX_IDE_JETBRAINS":
          return (0, s.jsx)(ev.A, { className: "icon-sm" })
      }
    }
    var eA = n("IUCH")
    function e_(e) {
      let t,
        n,
        i,
        l,
        a,
        c,
        d = (0, o.c)(26),
        { clients: m, leadingRow: g, scrollAfterThreeRows: h, onRevoked: f, onRevokeResult: p } = e,
        v = (0, u.gh)(V.u),
        j = (0, C.A)()
      ;(d[0] !== v ? ((t = (e) => (0, eA.vv)(v, e)), (d[0] = v), (d[1] = t)) : (t = d[1]),
        d[2] !== j || d[3] !== p || d[4] !== f || d[5] !== v
          ? ((n = (e, t) => {
              let { clientId: n } = t
              ;(p?.("succeeded"),
                f(n),
                v
                  .get(L.Id)
                  .success(
                    j.formatMessage({
                      id: "settings.remoteConnections.remoteControlClients.revoke.success",
                      defaultMessage: "Revoked device access",
                    }),
                    { id: "remote-control-client-revoke-success" },
                  ))
            }),
            (d[2] = j),
            (d[3] = p),
            (d[4] = f),
            (d[5] = v),
            (d[6] = n))
          : (n = d[6]),
        d[7] !== j || d[8] !== p || d[9] !== v
          ? ((i = (e, t) => {
              let { clientId: n } = t
              ;(p?.("failed"),
                K.v.warning("[remote-connections/settings] remote_control_client_revoke_failed", {
                  safe: {},
                  sensitive: { clientId: n, error: e },
                }),
                v
                  .get(L.Id)
                  .danger(
                    j.formatMessage({
                      id: "settings.remoteConnections.remoteControlClients.revoke.error",
                      defaultMessage: "Failed to revoke device access",
                    }),
                    {
                      errorAnalytics: { toastId: "settings.remoteConnections.remoteControlClients.revoke.error" },
                      id: "remote-control-client-revoke-error",
                    },
                  ))
            }),
            (d[7] = j),
            (d[8] = p),
            (d[9] = v),
            (d[10] = i))
          : (i = d[10]),
        d[11] !== t || d[12] !== n || d[13] !== i
          ? ((l = { mutationFn: t, onSuccess: n, onError: i }), (d[11] = t), (d[12] = n), (d[13] = i), (d[14] = l))
          : (l = d[14]))
      let b = (0, r.n)(l),
        y = b.isPending ? b.variables?.clientId : null,
        S = void 0 !== h && h && m.length + +(null != g) > 3 ? "max-h-52 overflow-y-auto" : void 0
      if (d[15] !== m || d[16] !== b || d[17] !== y) {
        let e
        ;(d[19] !== b || d[20] !== y
          ? ((e = (e) => {
              var t
              return (0, s.jsx)(
                ep.ic,
                {
                  icon: (function (e) {
                    switch (e.deviceType) {
                      case "phone":
                        return (0, s.jsx)(ej, { className: "icon-sm" })
                      case "laptop":
                        return (0, s.jsx)(ey.A, { className: "icon-sm" })
                      default:
                        return (0, s.jsx)(eb.A, { className: "icon-sm" })
                    }
                  })(e),
                  label: e.displayName ?? e.deviceModel ?? e.platform ?? e.clientId,
                  description:
                    null != (t = e).lastSeenAt
                      ? (0, s.jsx)(x.A, {
                          id: "settings.remoteConnections.remoteControlClients.lastSeen",
                          defaultMessage: "Last connected {date}",
                          values: { date: (0, s.jsx)(ex.A, { dateString: t.lastSeenAt }, "last-seen-at") },
                        })
                      : (0, s.jsx)(x.A, {
                          id: "settings.remoteConnections.remoteControlClients.authorized",
                          defaultMessage: "Authorized device",
                        }),
                  control: (0, s.jsx)(N.$, {
                    color: "secondary",
                    size: "toolbar",
                    disabled: b.isPending,
                    loading: y === e.clientId,
                    onClick: () => {
                      b.mutate(e)
                    },
                    children: (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.remoteControlClients.revoke",
                      defaultMessage: "Revoke access",
                    }),
                  }),
                },
                e.clientId,
              )
            }),
            (d[19] = b),
            (d[20] = y),
            (d[21] = e))
          : (e = d[21]),
          (a = m.map(e)),
          (d[15] = m),
          (d[16] = b),
          (d[17] = y),
          (d[18] = a))
      } else a = d[18]
      return (
        d[22] !== g || d[23] !== S || d[24] !== a
          ? ((c = (0, s.jsxs)(X.t, { className: S, children: [g, a] })),
            (d[22] = g),
            (d[23] = S),
            (d[24] = a),
            (d[25] = c))
          : (c = d[25]),
        c
      )
    }
    var eI = n("M03z"),
      ew = n("W03G"),
      eN = n("kTQn"),
      eE = n("N1y6"),
      eR = n("UIre")
    function eO(e) {
      let t,
        n,
        s,
        i,
        l,
        a = (0, o.c)(13),
        { hostId: c } = e,
        d = (0, u.gh)(V.u)
      a[0] !== c ? ((t = ["set-remote-control-enabled", c]), (a[0] = c), (a[1] = t)) : (t = a[1])
      let m = t
      a[2] !== m ? ((n = { exact: !0, mutationKey: m }), (a[2] = m), (a[3] = n)) : (n = a[3])
      let g = (0, eE.l)(n)
      ;(a[4] !== c || a[5] !== d ? ((s = (e) => (0, eR.A)(d, c, e)), (a[4] = c), (a[5] = d), (a[6] = s)) : (s = a[6]),
        a[7] !== m || a[8] !== s
          ? ((i = { mutationKey: m, mutationFn: s }), (a[7] = m), (a[8] = s), (a[9] = i))
          : (i = a[9]))
      let { isPending: h, mutateAsync: f } = (0, r.n)(i),
        C = h || g > 0
      return (
        a[10] !== f || a[11] !== C
          ? ((l = { isPending: C, mutateAsync: f }), (a[10] = f), (a[11] = C), (a[12] = l))
          : (l = a[12]),
        l
      )
    }
    function eL() {
      let e,
        t = (0, o.c)(5),
        n = (0, W.Zj)(w.Qg),
        i = (0, u.Ul)(em.kP)
      if (void 0 === i) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(q.j, {})), (t[0] = e)) : (e = t[0]),
          e
        )
      }
      if (!i) {
        let e
        return (
          t[1] !== n
            ? ((e = (0, s.jsx)(ek, { mode: "setup", oneToOnePairingInAppEnabled: n })), (t[1] = n), (t[2] = e))
            : (e = t[2]),
          e
        )
      }
      return (
        t[3] !== n
          ? ((e = (0, s.jsxs)(s.Fragment, {
              children: [
                (0, s.jsx)(ek, { mode: "manage", oneToOnePairingInAppEnabled: n }),
                (0, s.jsx)(eD, { oneToOnePairingInAppEnabled: n }),
              ],
            })),
            (t[3] = n),
            (t[4] = e))
          : (e = t[4]),
        e
      )
    }
    function eD(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        g,
        h = (0, o.c)(28),
        { oneToOnePairingInAppEnabled: f } = e,
        p = (0, u.gh)(V.u),
        v = (0, C.A)(),
        { platform: j } = (0, D.V)(),
        b = (0, eN.Yi)(j),
        y = (0, eg.iK)(m.Szl.keepRemoteControlAwakeWhilePluggedIn),
        S = F.X
      h[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, s.jsx)(F.X.Header, {
            title: (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.localHost.otherSettings.title",
              defaultMessage: "Other settings",
            }),
          })),
          (h[0] = t))
        : (t = h[0])
      let M = F.X,
        A = X.t
      h[1] !== f
        ? ((n = f ? null : (0, s.jsx)(eP, { oneToOnePairingInAppEnabled: !1 })), (h[1] = f), (h[2] = n))
        : (n = h[2])
      let _ = G.GC
      h[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (0, s.jsx)(eu.A, { className: "icon-sm" })), (h[3] = i))
        : (i = h[3])
      let I = ec.l,
        w = y ?? !1
      h[4] !== v || h[5] !== p
        ? ((l = (e) => {
            ;(0, eg.gc)(p, m.Szl.keepRemoteControlAwakeWhilePluggedIn, e).catch(() => {
              p.get(L.Id).danger(
                v.formatMessage({
                  id: "settings.remoteConnections.localHost.keepAwakeUpdateError",
                  defaultMessage: "Could not save keep-awake setting",
                }),
                { errorAnalytics: { toastId: "settings.remoteConnections.localHost.keepAwakeUpdateError" } },
              )
            })
          }),
          (h[4] = v),
          (h[5] = p),
          (h[6] = l))
        : (l = h[6])
      let N = (0, eh.hz)(v, b.title)
      return (
        h[7] !== I || h[8] !== w || h[9] !== l || h[10] !== N
          ? ((a = (0, s.jsx)(I, { checked: w, onChange: l, ariaLabel: N })),
            (h[7] = I),
            (h[8] = w),
            (h[9] = l),
            (h[10] = N),
            (h[11] = a))
          : (a = h[11]),
        h[12] !== _ || h[13] !== b || h[14] !== i || h[15] !== a
          ? ((r = (0, s.jsx)(_, { entry: b, icon: i, control: a })),
            (h[12] = _),
            (h[13] = b),
            (h[14] = i),
            (h[15] = a),
            (h[16] = r))
          : (r = h[16]),
        h[17] !== A || h[18] !== n || h[19] !== r
          ? ((c = (0, s.jsxs)(A, { children: [n, r] })), (h[17] = A), (h[18] = n), (h[19] = r), (h[20] = c))
          : (c = h[20]),
        h[21] !== c || h[22] !== M.Content
          ? ((d = (0, s.jsx)(M.Content, { children: c })), (h[21] = c), (h[22] = M.Content), (h[23] = d))
          : (d = h[23]),
        h[24] !== S || h[25] !== t || h[26] !== d
          ? ((g = (0, s.jsxs)(S, { children: [t, d] })), (h[24] = S), (h[25] = t), (h[26] = d), (h[27] = g))
          : (g = h[27]),
        g
      )
    }
    function eP(e) {
      let t,
        n,
        l,
        a,
        r,
        c,
        d = (0, o.c)(20),
        { oneToOnePairingInAppEnabled: m } = e,
        g = (0, u.gh)(V.u),
        h = (0, C.A)(),
        f = (0, eN.XZ)(m),
        x = (0, u._U)(en.Zg, ef.fI)
      d[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { hostId: ef.fI }), (d[0] = t)) : (t = d[0])
      let p = eO(t)
      d[1] !== h || d[2] !== g || d[3] !== p
        ? ((n = async (e) => {
            ;(0, P.yy)(g, i.CodexRemoteControlHostToggleClicked, { enabled: e })
            try {
              await p.mutateAsync(e)
            } catch (e) {
              if ((0, ew.l)(g, e)) return
              g.get(L.Id).danger(
                h.formatMessage({
                  id: "settings.remoteConnections.localHost.remoteControlUpdateError",
                  defaultMessage: "Couldn\u2019t update remote control availability",
                }),
                { errorAnalytics: { toastId: "settings.remoteConnections.localHost.remoteControlUpdateError" } },
              )
            }
          }),
          (d[1] = h),
          (d[2] = g),
          (d[3] = p),
          (d[4] = n))
        : (n = d[4])
      let v = n,
        j = G.GC
      d[5] !== m ? ((l = m ? void 0 : (0, s.jsx)(ed, { className: "icon-sm" })), (d[5] = m), (d[6] = l)) : (l = d[6])
      let b = ec.l,
        y = p.isPending
      d[7] !== v
        ? ((a = (e) => {
            v(e)
          }),
          (d[7] = v),
          (d[8] = a))
        : (a = d[8])
      let S = (0, eh.hz)(h, f.title)
      return (
        d[9] !== b || d[10] !== x || d[11] !== p.isPending || d[12] !== a || d[13] !== S
          ? ((r = (0, s.jsx)(b, { checked: x, disabled: y, onChange: a, ariaLabel: S })),
            (d[9] = b),
            (d[10] = x),
            (d[11] = p.isPending),
            (d[12] = a),
            (d[13] = S),
            (d[14] = r))
          : (r = d[14]),
        d[15] !== j || d[16] !== f || d[17] !== l || d[18] !== r
          ? ((c = (0, s.jsx)(j, { entry: f, icon: l, control: r })),
            (d[15] = j),
            (d[16] = f),
            (d[17] = l),
            (d[18] = r),
            (d[19] = c))
          : (c = d[19]),
        c
      )
    }
    function ek(e) {
      let t,
        n,
        c,
        d,
        m,
        g,
        f,
        v,
        j,
        b,
        S,
        M,
        A,
        _,
        I,
        O,
        T,
        z,
        H,
        U,
        q,
        Z,
        $,
        W,
        K = (0, o.c)(95),
        { mode: B, oneToOnePairingInAppEnabled: Q } = e,
        Y = (0, u.gh)(V.u),
        J = (0, p.Zp)(),
        ee = (0, C.A)(),
        { platform: ei } = (0, D.V)()
      K[0] !== ee
        ? ((t = ee.formatMessage({ id: "settings.remoteConnections.refresh", defaultMessage: "Refresh" })),
          (K[0] = ee),
          (K[1] = t))
        : (t = K[1])
      let ec = t,
        [ed, eu] = (0, h.useState)(null),
        em = (0, u.Ul)(k.dZ),
        eg = (0, u._U)(en.Zg, ef.fI)
      K[2] !== Y ? ((n = (0, w.sv)(Y)), (K[2] = Y), (K[3] = n)) : (n = K[3])
      let { data: eh, isFetching: ex } = (0, et.I)(n),
        ep = (0, u.Ul)(eC.y8),
        ev = ed?.existingClientIds ?? null,
        ej = ed?.step === "waiting"
      K[4] !== em || K[5] !== ev || K[6] !== ej
        ? ((c = { existingClientIds: ev, hostId: null, localRemoteControlClientId: em, waiting: ej }),
          (K[4] = em),
          (K[5] = ev),
          (K[6] = ej),
          (K[7] = c))
        : (c = K[7])
      let eb = (0, u._U)(eC.BW, c),
        ey = ed?.step === "waiting" ? eb.data : null,
        eS = "connected" === ey ? "connected" : "dismiss" === ey ? null : (ed?.step ?? null)
      K[8] !== Y.query ? ((d = Y.query.snapshot(eC.y8)), (K[8] = Y.query), (K[9] = d)) : (d = K[9])
      let eM = d
      K[10] !== em || K[11] !== ep.data
        ? ((m = (0, eI.uz)(ep.data, em)), (K[10] = em), (K[11] = ep.data), (K[12] = m))
        : (m = K[12])
      let eA = m,
        ew = ep.isError && ex,
        eE = !eh && (ep.isLoading || ew),
        eR = ep.isError && !eh && !ew,
        eO = eh ? 0 : eA?.length,
        eL = ep.error instanceof y.Bu
      K[13] !== ee || K[14] !== J || K[15] !== Y
        ? ((g = (e) => {
            ;(eu(null), e instanceof y.Bu)
              ? J("/login", { replace: !0 })
              : Y.get(L.Id).danger(
                  ee.formatMessage({
                    id: "settings.remoteConnections.remoteControlAddDeviceError",
                    defaultMessage: "Couldn\u2019t start device pairing",
                  }),
                  { errorAnalytics: { toastId: "settings.remoteConnections.remoteControlAddDeviceError" } },
                )
          }),
          (K[13] = ee),
          (K[14] = J),
          (K[15] = Y),
          (K[16] = g))
        : (g = K[16])
      let eD = g
      ;(K[17] !== eM
        ? ((f = async (e) => (await eM.invalidate({ exact: !0, refetchType: "none" }), eM.fetch())),
          (K[17] = eM),
          (K[18] = f))
        : (f = K[18]),
        K[19] !== em
          ? ((v = (e, t) => {
              let n = new Set((0, eI.uz)(e, em)?.map(ez))
              eu((e) =>
                "mfa-completion" === t && e?.step !== "mfa-required" ? e : { existingClientIds: n, step: "waiting" },
              )
            }),
            (K[19] = em),
            (K[20] = v))
          : (v = K[20]),
        K[21] !== eD || K[22] !== v || K[23] !== f
          ? ((j = { mutationFn: f, onSuccess: v, onError: eD }), (K[21] = eD), (K[22] = v), (K[23] = f), (K[24] = j))
          : (j = K[24]))
      let ek = (0, r.n)(j)
      ;(K[25] !== Y ? ((b = () => (0, w.ZI)(Y)), (K[25] = Y), (K[26] = b)) : (b = K[26]),
        K[27] !== ek
          ? ((S = (e) => {
              e ? eu({ existingClientIds: null, step: "mfa-required" }) : ek.mutate("preflight")
            }),
            (K[27] = ek),
            (K[28] = S))
          : (S = K[28]),
        K[29] !== eD || K[30] !== b || K[31] !== S
          ? ((M = { mutationFn: b, onSuccess: S, onError: eD }), (K[29] = eD), (K[30] = b), (K[31] = S), (K[32] = M))
          : (M = K[32]))
      let eV = (0, r.n)(M)
      ;(K[33] !== B || K[34] !== eO || K[35] !== ep.isLoading || K[36] !== Y
        ? ((A = () => {
            "manage" !== B ||
              ep.isLoading ||
              null == eO ||
              (0, P.yy)(Y, i.CodexRemoteControlClientInventoryLoaded, { clientCount: eO })
          }),
          (_ = [B, eO, ep.isLoading, Y]),
          (K[33] = B),
          (K[34] = eO),
          (K[35] = ep.isLoading),
          (K[36] = Y),
          (K[37] = A),
          (K[38] = _))
        : ((A = K[37]), (_ = K[38])),
        (0, h.useEffect)(A, _),
        K[39] !== eV || K[40] !== eh || K[41] !== B || K[42] !== eO || K[43] !== Y
          ? ((I = () => {
              ;((0, P.yy)(Y, i.CodexRemoteControlAddDeviceStarted, { existingClientCount: eO ?? 0, source: B }),
              "setup" === B)
                ? (0, ea.qf)(Y, el)
                : eh
                  ? eu({ existingClientIds: null, step: "mfa-required" })
                  : eV.mutate()
            }),
            (K[39] = eV),
            (K[40] = eh),
            (K[41] = B),
            (K[42] = eO),
            (K[43] = Y),
            (K[44] = I))
          : (I = K[44]))
      let eU = I
      K[45] !== eM
        ? ((O = () => {
            ;(eu(null), eM.invalidate())
          }),
          (K[45] = eM),
          (K[46] = O))
        : (O = K[46])
      let eG = O,
        eF = (eA?.length ?? 0) > 0,
        eq = "setup" === B || (!eE && !eR && 0 === eO),
        eZ = "manage" === B || Q,
        eX = "manage" === B && Q && !eg
      return (
        K[47] !== ei ? ((T = (0, eN.CL)("control-this-mac", ei)), (K[47] = ei), (K[48] = T)) : (T = K[48]),
        K[49] !== ei
          ? ((z =
              "macOS" !== ei
                ? (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.remoteControlClients.devices.title.windows",
                    defaultMessage: "Devices that can control this PC",
                  })
                : (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.remoteControlClients.devices.title",
                    defaultMessage: "Devices that can control this Mac",
                  })),
            (K[49] = ei),
            (K[50] = z))
          : (z = K[50]),
        K[51] !== eV ||
        K[52] !== eU ||
        K[53] !== eF ||
        K[54] !== B ||
        K[55] !== ec ||
        K[56] !== ep.isFetching ||
        K[57] !== ep.isLoading ||
        K[58] !== Y ||
        K[59] !== eX ||
        K[60] !== ek
          ? ((H =
              "manage" !== B || eX
                ? null
                : (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)(l.m, {
                        content: ec,
                        children: (0, s.jsx)(N.$, {
                          "aria-label": ec,
                          color: "ghost",
                          size: "toolbar",
                          uniform: !0,
                          disabled: ep.isFetching,
                          onClick: () => {
                            Y.get(eC.y8).refetch()
                          },
                          children: (0, s.jsx)(E.I, { "aria-hidden": !1, asset: a.S }),
                        }),
                      }),
                      eF
                        ? (0, s.jsx)(N.$, {
                            size: "toolbar",
                            disabled: ep.isLoading || eV.isPending || ek.isPending,
                            loading: eV.isPending || ek.isPending,
                            onClick: eU,
                            children: (0, s.jsx)(x.A, {
                              id: "settings.remoteConnections.add.short",
                              defaultMessage: "Add",
                            }),
                          })
                        : null,
                    ],
                  })),
            (K[51] = eV),
            (K[52] = eU),
            (K[53] = eF),
            (K[54] = B),
            (K[55] = ec),
            (K[56] = ep.isFetching),
            (K[57] = ep.isLoading),
            (K[58] = Y),
            (K[59] = eX),
            (K[60] = ek),
            (K[61] = H))
          : (H = K[61]),
        K[62] !== z || K[63] !== H
          ? ((U = (0, s.jsx)(F.X.Header, { title: z, actions: H })), (K[62] = z), (K[63] = H), (K[64] = U))
          : (U = K[64]),
        K[65] !== T || K[66] !== U
          ? ((q = (0, s.jsx)(G.ek, { entry: T, children: U })), (K[65] = T), (K[66] = U), (K[67] = q))
          : (q = K[67]),
        K[68] !== eV ||
        K[69] !== eU ||
        K[70] !== eh ||
        K[71] !== B ||
        K[72] !== Q ||
        K[73] !== ei ||
        K[74] !== eA ||
        K[75] !== eL ||
        K[76] !== ep.isFetching ||
        K[77] !== eR ||
        K[78] !== eE ||
        K[79] !== eM ||
        K[80] !== Y ||
        K[81] !== eZ ||
        K[82] !== eX ||
        K[83] !== eq ||
        K[84] !== ek
          ? ((Z = (0, s.jsx)(F.X.Content, {
              children: eX
                ? (0, s.jsx)(X.t, { children: (0, s.jsx)(eP, { oneToOnePairingInAppEnabled: !0 }) })
                : "manage" !== B || eh || eR || null == eA || !(eA.length > 0)
                  ? (0, s.jsxs)(X.t, {
                      children: [
                        "manage" === B && Q ? (0, s.jsx)(eP, { oneToOnePairingInAppEnabled: !0 }) : null,
                        eq
                          ? (0, s.jsx)(
                              R.A,
                              {
                                spacing: "compact",
                                title: null,
                                description: eZ
                                  ? "macOS" !== ei
                                    ? (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.remoteControlClients.empty.windows",
                                        defaultMessage: "Add device to control this PC remotely",
                                      })
                                    : (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.remoteControlClients.empty",
                                        defaultMessage: "Add device to control this Mac remotely",
                                      })
                                  : "macOS" !== ei
                                    ? (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.remoteControlClients.setup.description.windows",
                                        defaultMessage: "Control this PC from your phone or other device",
                                      })
                                    : (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.remoteControlClients.setup.description",
                                        defaultMessage: "Control this Mac from your phone or other device",
                                      }),
                                illustration: (0, s.jsx)(es, { className: "h-6 w-auto text-default" }),
                                actions: (0, s.jsx)(N.$, {
                                  size: "toolbar",
                                  loading: "manage" === B && (eV.isPending || ek.isPending),
                                  onClick: eU,
                                  children: eZ
                                    ? (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.add.short",
                                        defaultMessage: "Add",
                                      })
                                    : (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.remoteControlClients.setup.action",
                                        defaultMessage: "Set up",
                                      }),
                                }),
                              },
                              B,
                            )
                          : null,
                        "manage" === B &&
                          eE &&
                          (0, s.jsxs)("div", {
                            className:
                              "flex min-h-[62px] items-center justify-center gap-2 px-4 text-sm text-secondary",
                            children: [
                              (0, s.jsx)(er.y, { className: "icon-xs" }),
                              (0, s.jsx)(x.A, {
                                id: "settings.remoteConnections.remoteControlClients.loading",
                                defaultMessage: "Loading device list",
                              }),
                            ],
                          }),
                        "manage" === B && eR
                          ? (0, s.jsx)(R.A, {
                              spacing: "compact",
                              title: (0, s.jsx)(x.A, {
                                id: "settings.remoteConnections.remoteControlClients.loadError.title",
                                defaultMessage: "Couldn\u2019t load device list",
                              }),
                              description: eL
                                ? (0, s.jsx)(x.A, {
                                    id: "settings.remoteConnections.remoteControlClients.loadError.authRequired",
                                    defaultMessage: "Sign in to ChatGPT again, then retry",
                                  })
                                : (0, s.jsx)(x.A, {
                                    id: "settings.remoteConnections.remoteControlClients.loadError.generic",
                                    defaultMessage: "Retry to load devices that can control this computer",
                                  }),
                              actions: (0, s.jsx)(N.$, {
                                color: "secondary",
                                size: "toolbar",
                                loading: ep.isFetching,
                                onClick: () => {
                                  Y.get(eC.y8).refetch()
                                },
                                children: (0, s.jsx)(x.A, {
                                  id: "settings.remoteConnections.remoteControlClients.loadError.retry",
                                  defaultMessage: "Retry",
                                }),
                              }),
                            })
                          : null,
                      ],
                    })
                  : (0, s.jsx)(e_, {
                      clients: eA,
                      leadingRow: Q ? (0, s.jsx)(eP, { oneToOnePairingInAppEnabled: !0 }) : void 0,
                      onRevoked: (e) => {
                        ;(eM.setData((t) => t?.filter((t) => t.clientId !== e)), eM.invalidate())
                      },
                      onRevokeResult: (e) => {
                        ;(0, P.yy)(Y, i.CodexRemoteControlClientRevokeResult, { result: e })
                      },
                    }),
            })),
            (K[68] = eV),
            (K[69] = eU),
            (K[70] = eh),
            (K[71] = B),
            (K[72] = Q),
            (K[73] = ei),
            (K[74] = eA),
            (K[75] = eL),
            (K[76] = ep.isFetching),
            (K[77] = eR),
            (K[78] = eE),
            (K[79] = eM),
            (K[80] = Y),
            (K[81] = eZ),
            (K[82] = eX),
            (K[83] = eq),
            (K[84] = ek),
            (K[85] = Z))
          : (Z = K[85]),
        K[86] !== ed?.step || K[87] !== eG || K[88] !== ek || K[89] !== eS
          ? (($ =
              null != eS
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      ed?.step === "mfa-required"
                        ? (0, s.jsx)(eH, {
                            onEnabled: () => {
                              ek.mutate("mfa-completion")
                            },
                          })
                        : null,
                      (0, s.jsx)(eo.h, {
                        open: !0,
                        showStartSetupError: !1,
                        setupInProgress: ek.isPending,
                        step: eS,
                        onOpenChange: (e) => {
                          e || eG()
                        },
                        onSkip: eG,
                        onStartSetup: eT,
                      }),
                    ],
                  })
                : null),
            (K[86] = ed?.step),
            (K[87] = eG),
            (K[88] = ek),
            (K[89] = eS),
            (K[90] = $))
          : ($ = K[90]),
        K[91] !== q || K[92] !== Z || K[93] !== $
          ? ((W = (0, s.jsxs)(F.X, { children: [q, Z, $] })), (K[91] = q), (K[92] = Z), (K[93] = $), (K[94] = W))
          : (W = K[94]),
        W
      )
    }
    function eT() {}
    function ez(e) {
      return e.clientId
    }
    function eH(e) {
      let t,
        n,
        s = (0, o.c)(5),
        { onEnabled: i } = e,
        l = (0, u.gh)(V.u),
        a = (0, h.useEffectEvent)(i)
      return (
        s[0] !== a || s[1] !== l
          ? ((t = () => {
              let e = !1
              return l.watch((t) => {
                let { get: n } = t,
                  s = !0 === n(w.L_).data
                ;(s && !e && a(), (e = s))
              })
            }),
            (s[0] = a),
            (s[1] = l),
            (s[2] = t))
          : (t = s[2]),
        s[3] !== l ? ((n = [l]), (s[3] = l), (s[4] = n)) : (n = s[4]),
        (0, h.useEffect)(t, n),
        null
      )
    }
    var eV = n("RqCy"),
      eU = n("PGrW"),
      eG = n("NXhR"),
      eF = n("fUne"),
      eq = n("mUDD"),
      eZ = n("bVeK"),
      eX = n("zLIa"),
      e$ = n("hXwB"),
      eW = n("cLiZ"),
      eK = n("LKEZ"),
      eB = n("WHIu"),
      eQ = n("Gigl"),
      eY = n("ndjw"),
      eJ = n("lT8Y"),
      e1 = n("FjhA")
    function e0() {
      let e,
        t = (0, o.c)(2),
        n = (0, u.Ul)(eB.Ii)
      return (
        t[0] !== n
          ? ((e = null == n ? (0, s.jsx)(q.j, {}) : (0, s.jsx)(e2, { identity: n }, JSON.stringify(n))),
            (t[0] = n),
            (t[1] = e))
          : (e = t[1]),
        e
      )
    }
    function e2(e) {
      let t,
        n,
        i,
        l,
        a,
        c,
        d,
        m,
        g,
        f,
        p,
        v,
        j,
        b,
        y,
        S,
        M,
        A,
        _,
        I,
        w,
        E,
        R,
        O,
        D,
        P,
        k,
        T,
        z,
        H,
        U,
        q,
        Z,
        $,
        W,
        K,
        B,
        Q,
        Y,
        J,
        ee,
        et,
        en = (0, o.c)(118),
        { identity: es } = e,
        eo = (0, u.gh)(V.u),
        ei = (0, C.A)(),
        [el, ea] = (0, h.useState)(""),
        [ec, ed] = (0, h.useState)(null),
        [eu, em] = (0, h.useState)(""),
        [eg, eh] = (0, h.useState)(null),
        ef = (0, u._U)(eW.FD, (0, u.Ul)(eY.Gt)),
        { data: eC, isError: ex, isLoading: ev, isRefetching: ej, refetch: eb } = (0, u.Ul)(eK.v)
      en[0] !== eC ? ((t = eC ?? []), (en[0] = eC), (en[1] = t)) : (t = en[1])
      let ey = t,
        eS = (0, u.Ul)(eB.aJ)
      ;(en[2] !== es ? ((n = (e) => (0, e$.sn)(es, e)), (en[2] = es), (en[3] = n)) : (n = en[3]),
        en[4] !== ei || en[5] !== eS || en[6] !== eb || en[7] !== eo || en[8] !== ef
          ? ((i = async (e) => {
              ;(ea(""),
                (0, eW.RG)(eo, [...(eS ? ef : []), e.environmentId], eo.get(eY.Gt)),
                await eb(),
                eo
                  .get(L.Id)
                  .success(
                    ei.formatMessage({ id: "settings.chatGpt.remotes.createSuccess", defaultMessage: "Remote added" }),
                  ))
            }),
            (en[4] = ei),
            (en[5] = eS),
            (en[6] = eb),
            (en[7] = eo),
            (en[8] = ef),
            (en[9] = i))
          : (i = en[9]))
      let eM = (0, r.n)({ mutationFn: n, onSuccess: i, onError: () => eN("create") })
      ;(en[10] !== es ? ((l = (e) => (0, e$.uP)(es, e)), (en[10] = es), (en[11] = l)) : (l = en[11]),
        en[12] !== ei || en[13] !== eb || en[14] !== eo
          ? ((a = async () => {
              ;(ed(null),
                await eb(),
                eo
                  .get(L.Id)
                  .success(
                    ei.formatMessage({
                      id: "settings.chatGpt.remotes.renameSuccess",
                      defaultMessage: "Remote renamed",
                    }),
                  ))
            }),
            (en[12] = ei),
            (en[13] = eb),
            (en[14] = eo),
            (en[15] = a))
          : (a = en[15]))
      let eA = (0, r.n)({ mutationFn: l, onSuccess: a, onError: () => eN("rename") })
      ;(en[16] !== es ? ((c = (e) => (0, e$.vQ)(es, e.installationId)), (en[16] = es), (en[17] = c)) : (c = en[17]),
        en[18] !== ei || en[19] !== eb || en[20] !== eo || en[21] !== ef
          ? ((d = async (e, t) => {
              let { environmentId: n } = t
              ;((0, eQ.Bs)(eo, n, null),
                ef.includes(n) &&
                  (0, eW.RG)(
                    eo,
                    ef.filter((e) => e !== n),
                    eo.get(eY.Gt),
                  ),
                eh(null),
                await eb(),
                eo
                  .get(L.Id)
                  .success(
                    ei.formatMessage({
                      id: "settings.chatGpt.remotes.deleteSuccess",
                      defaultMessage: "Remote deleted",
                    }),
                  ))
            }),
            (en[18] = ei),
            (en[19] = eb),
            (en[20] = eo),
            (en[21] = ef),
            (en[22] = d))
          : (d = en[22]))
      let e_ = (0, r.n)({ mutationFn: c, onSuccess: d, onError: () => eN("delete") })
      en[23] !== ey || en[24] !== ef
        ? ((m = ey.length > 0 && ey.every((e) => ef.includes(e.environmentId))),
          (en[23] = ey),
          (en[24] = ef),
          (en[25] = m))
        : (m = en[25])
      let eI = m
      if (en[26] !== ey || en[27] !== ef) {
        let e
        ;(en[29] !== ef ? ((e = (e) => ef.includes(e.environmentId)), (en[29] = ef), (en[30] = e)) : (e = en[30]),
          (g = ey.some(e)),
          (en[26] = ey),
          (en[27] = ef),
          (en[28] = g))
      } else g = en[28]
      let ew = g
      function eN(e) {
        eo.get(L.Id).danger(
          ei.formatMessage(
            {
              create: {
                id: "settings.chatGpt.remotes.createError",
                defaultMessage: "Could not add the remote",
                description: "Error toast when adding a ChatGPT remote computer fails",
              },
              delete: {
                id: "settings.chatGpt.remotes.deleteError",
                defaultMessage: "Could not delete the remote",
                description: "Error toast when deleting a ChatGPT remote computer fails",
              },
              rename: {
                id: "settings.chatGpt.remotes.renameError",
                defaultMessage: "Could not rename the remote",
                description: "Error toast when renaming a ChatGPT remote computer fails",
              },
            }[e],
          ),
          { errorAnalytics: { toastId: "chatgptRemotesSettings.showError" } },
        )
      }
      ;(en[31] !== eI || en[32] !== ew
        ? ((f = !1), eI ? (f = !0) : ew && (f = "indeterminate"), (en[31] = eI), (en[32] = ew), (en[33] = f))
        : (f = en[33]),
        en[34] !== ei || en[35] !== eo
          ? ((p = async function (e) {
              try {
                ;(await navigator.clipboard.writeText(e.execServerCommand),
                  eo
                    .get(L.Id)
                    .success(
                      ei.formatMessage({
                        id: "settings.chatGpt.remotes.copySuccess",
                        defaultMessage: "Connection command copied",
                      }),
                    ))
              } catch {
                eo.get(L.Id).danger(
                  ei.formatMessage({
                    id: "settings.chatGpt.remotes.copyError",
                    defaultMessage: "Could not copy the connection command",
                  }),
                  { errorAnalytics: { toastId: "settings.chatGpt.remotes.copyError" } },
                )
              }
            }),
            (en[34] = ei),
            (en[35] = eo),
            (en[36] = p))
          : (p = en[36]))
      let eE = p
      ;(en[37] === Symbol.for("react.memo_cache_sentinel")
        ? ((v = (0, s.jsx)(G.Ct, { title: eJ.Ef.title })),
          (j = (0, s.jsx)(x.A, { ...eJ.Ef.description })),
          (en[37] = v),
          (en[38] = j))
        : ((v = en[37]), (j = en[38])),
        en[39] !== eb ? ((b = () => void eb()), (en[39] = eb), (en[40] = b)) : (b = en[40]),
        en[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, s.jsx)(x.A, { id: "settings.chatGpt.remotes.refresh", defaultMessage: "Refresh" })), (en[41] = y))
          : (y = en[41]),
        en[42] !== ej || en[43] !== b
          ? ((S = (0, s.jsx)(F.X.Header, {
              showDivider: !1,
              title: v,
              subtitle: j,
              actions: (0, s.jsx)(N.$, { color: "secondary", loading: ej, size: "toolbar", onClick: b, children: y }),
            })),
            (en[42] = ej),
            (en[43] = b),
            (en[44] = S))
          : (S = en[44]),
        en[45] !== eM || en[46] !== el
          ? ((M = (e) => {
              e.preventDefault()
              let t = el.trim()
              t.length > 0 && eM.mutate(t)
            }),
            (en[45] = eM),
            (en[46] = el),
            (en[47] = M))
          : (M = en[47]),
        en[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, s.jsx)("label", {
              className: "sr-only",
              htmlFor: "chatgpt-remote-name",
              children: (0, s.jsx)(G.Ct, { title: eJ.ju.title }),
            })),
            (en[48] = A))
          : (A = en[48]),
        en[49] !== ei
          ? ((_ = ei.formatMessage({
              id: "settings.chatGpt.remotes.namePlaceholder",
              defaultMessage: "e.g. Work laptop",
            })),
            (en[49] = ei),
            (en[50] = _))
          : (_ = en[50]),
        en[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (e) => ea(e.currentTarget.value)), (en[51] = I))
          : (I = en[51]),
        en[52] !== el || en[53] !== _
          ? ((w = (0, s.jsxs)(G.ek, {
              entry: eJ.ju,
              className: "min-w-0 flex-1",
              children: [
                A,
                (0, s.jsx)(eX.pd, {
                  id: "chatgpt-remote-name",
                  maxLength: 100,
                  placeholder: _,
                  value: el,
                  onChange: I,
                }),
              ],
            })),
            (en[52] = el),
            (en[53] = _),
            (en[54] = w))
          : (w = en[54]),
        en[55] !== el ? ((E = el.trim()), (en[55] = el), (en[56] = E)) : (E = en[56]))
      let eR = 0 === E.length
      ;(en[57] === Symbol.for("react.memo_cache_sentinel")
        ? ((R = (0, s.jsx)(G.Ct, { title: eJ.Hk.title })), (en[57] = R))
        : (R = en[57]),
        en[58] !== eM.isPending || en[59] !== eR
          ? ((O = (0, s.jsx)(G.ek, {
              entry: eJ.Hk,
              children: (0, s.jsx)(N.$, { disabled: eR, loading: eM.isPending, type: "submit", children: R }),
            })),
            (en[58] = eM.isPending),
            (en[59] = eR),
            (en[60] = O))
          : (O = en[60]),
        en[61] !== M || en[62] !== w || en[63] !== O
          ? ((D = (0, s.jsxs)("form", { className: "flex items-center gap-2", onSubmit: M, children: [w, O] })),
            (en[61] = M),
            (en[62] = w),
            (en[63] = O),
            (en[64] = D))
          : (D = en[64]),
        en[65] !== ev
          ? ((P =
              ev &&
              (0, s.jsxs)("div", {
                className: "flex items-center justify-center gap-2 py-10 text-sm text-secondary",
                role: "status",
                children: [
                  (0, s.jsx)(er.y, { className: "icon-xxs" }),
                  (0, s.jsx)(x.A, {
                    id: "settings.chatGpt.remotes.loading",
                    defaultMessage: "Loading your remotes\u2026",
                  }),
                ],
              })),
            (en[65] = ev),
            (en[66] = P))
          : (P = en[66]),
        en[67] !== ex || en[68] !== ev
          ? ((k =
              !ev &&
              ex &&
              (0, s.jsx)("p", {
                className: "py-4 text-sm text-danger",
                role: "alert",
                children: (0, s.jsx)(x.A, {
                  id: "settings.chatGpt.remotes.loadError",
                  defaultMessage: "Could not load your remotes. Please try again.",
                }),
              })),
            (en[67] = ex),
            (en[68] = ev),
            (en[69] = k))
          : (k = en[69]),
        en[70] !== ex || en[71] !== ev || en[72] !== ey.length
          ? ((T =
              !ev &&
              !ex &&
              0 === ey.length &&
              (0, s.jsx)(X.t, {
                children: (0, s.jsx)(ep.ic, {
                  label: (0, s.jsx)(x.A, {
                    id: "settings.chatGpt.remotes.emptyTitle",
                    defaultMessage: "No remotes yet",
                  }),
                  description: (0, s.jsx)(x.A, {
                    id: "settings.chatGpt.remotes.emptyDescription",
                    defaultMessage: "Add a remote, then run its connection command on your computer.",
                  }),
                  control: null,
                }),
              })),
            (en[70] = ex),
            (en[71] = ev),
            (en[72] = ey.length),
            (en[73] = T))
          : (T = en[73]),
        en[74] !== eE ||
        en[75] !== ec ||
        en[76] !== eu ||
        en[77] !== ex ||
        en[78] !== ev ||
        en[79] !== eS ||
        en[80] !== ey ||
        en[81] !== eA ||
        en[82] !== eo ||
        en[83] !== f ||
        en[84] !== ef
          ? ((z =
              !ev &&
              !ex &&
              ey.length > 0 &&
              (0, s.jsxs)(X.t, {
                contentOverflow: "visible",
                children: [
                  eS &&
                    (0, s.jsx)(ep.ic, {
                      label: (0, s.jsx)(x.A, {
                        id: "settings.chatGpt.remotes.selectAll",
                        defaultMessage: "Select all",
                      }),
                      control: (e) =>
                        (0, s.jsx)("div", {
                          className: "relative flex items-center",
                          children: (0, s.jsx)(eG.S, {
                            ...e,
                            checked: f,
                            onCheckedChange: (e) => (0, eW.RG)(eo, e ? ey.map(e3) : [], eo.get(eY.Gt)),
                          }),
                        }),
                    }),
                  ey.map((e) => {
                    let t = ec === e.installationId
                    return (0, s.jsx)(
                      ep.ic,
                      {
                        icon: (0, s.jsx)(e4, { environment: e }),
                        label: t
                          ? (0, s.jsxs)("form", {
                              className: "flex items-center gap-2",
                              onSubmit: (t) => {
                                t.preventDefault()
                                let n = eu.trim()
                                n.length > 0 && eA.mutate({ displayName: n, installationId: e.installationId })
                              },
                              children: [
                                (0, s.jsx)("label", {
                                  className: "sr-only",
                                  htmlFor: `chatgpt-remote-${e.installationId}`,
                                  children: (0, s.jsx)(x.A, {
                                    id: "settings.chatGpt.remotes.renameLabel",
                                    defaultMessage: "New remote name",
                                  }),
                                }),
                                (0, s.jsx)(eX.pd, {
                                  id: `chatgpt-remote-${e.installationId}`,
                                  maxLength: 100,
                                  value: eu,
                                  onChange: (e) => em(e.currentTarget.value),
                                }),
                                (0, s.jsx)(N.$, {
                                  color: "secondary",
                                  disabled: 0 === eu.trim().length,
                                  loading: eA.isPending,
                                  size: "toolbar",
                                  type: "submit",
                                  children: (0, s.jsx)(x.A, {
                                    id: "settings.chatGpt.remotes.save",
                                    defaultMessage: "Save",
                                  }),
                                }),
                                (0, s.jsx)(N.$, {
                                  color: "ghost",
                                  size: "toolbar",
                                  onClick: () => ed(null),
                                  children: (0, s.jsx)(x.A, {
                                    id: "settings.chatGpt.remotes.cancel",
                                    defaultMessage: "Cancel",
                                  }),
                                }),
                              ],
                            })
                          : e.displayName,
                        description: t
                          ? void 0
                          : (0, s.jsxs)("span", {
                              className: "flex flex-col gap-1",
                              children: [
                                (0, s.jsx)("span", {
                                  className: "text-secondary",
                                  children: (0, s.jsx)(e5, { status: e.status }),
                                }),
                                (0, s.jsx)("code", {
                                  className:
                                    "max-w-full overflow-x-auto font-mono text-xs whitespace-nowrap text-secondary",
                                  children: e.execServerCommand,
                                }),
                              ],
                            }),
                        control: t
                          ? null
                          : (0, s.jsxs)("div", {
                              className: "flex items-center gap-1",
                              children: [
                                (0, s.jsx)("div", {
                                  className: "relative flex items-center",
                                  children: (0, s.jsx)(eG.S, {
                                    checked: ef.includes(e.environmentId),
                                    onCheckedChange: (t) =>
                                      (0, eW.RG)(
                                        eo,
                                        t
                                          ? [...(eS ? ef : []), e.environmentId]
                                          : ef.filter((t) => t !== e.environmentId),
                                        eo.get(eY.Gt),
                                      ),
                                  }),
                                }),
                                (0, s.jsx)(N.$, {
                                  color: "secondary",
                                  size: "toolbar",
                                  onClick: () => void eE(e),
                                  children: (0, s.jsx)(x.A, {
                                    id: "settings.chatGpt.remotes.copy",
                                    defaultMessage: "Copy",
                                  }),
                                }),
                                (0, s.jsx)(N.$, {
                                  color: "secondary",
                                  size: "toolbar",
                                  onClick: () => {
                                    ;(ed(e.installationId), em(e.displayName))
                                  },
                                  children: (0, s.jsx)(x.A, {
                                    id: "settings.chatGpt.remotes.rename",
                                    defaultMessage: "Rename",
                                  }),
                                }),
                                (0, s.jsx)(N.$, {
                                  color: "danger",
                                  size: "toolbar",
                                  onClick: () => eh(e),
                                  children: (0, s.jsx)(x.A, {
                                    id: "settings.chatGpt.remotes.delete",
                                    defaultMessage: "Delete",
                                  }),
                                }),
                              ],
                            }),
                      },
                      e.installationId,
                    )
                  }),
                ],
              })),
            (en[74] = eE),
            (en[75] = ec),
            (en[76] = eu),
            (en[77] = ex),
            (en[78] = ev),
            (en[79] = eS),
            (en[80] = ey),
            (en[81] = eA),
            (en[82] = eo),
            (en[83] = f),
            (en[84] = ef),
            (en[85] = z))
          : (z = en[85]),
        en[86] !== D || en[87] !== P || en[88] !== k || en[89] !== T || en[90] !== z
          ? ((H = (0, s.jsxs)(F.X.Content, { children: [D, P, k, T, z] })),
            (en[86] = D),
            (en[87] = P),
            (en[88] = k),
            (en[89] = T),
            (en[90] = z),
            (en[91] = H))
          : (H = en[91]),
        en[92] !== S || en[93] !== H
          ? ((U = (0, s.jsxs)(F.X, { children: [S, H] })), (en[92] = S), (en[93] = H), (en[94] = U))
          : (U = en[94]))
      let eO = null != eg
      ;(en[95] === Symbol.for("react.memo_cache_sentinel")
        ? ((q = (e) => {
            e || eh(null)
          }),
          (en[95] = q))
        : (q = en[95]),
        en[96] !== e_ || en[97] !== eg
          ? ((Z = (e) => {
              ;(e.preventDefault(), null != eg && e_.mutate(eg))
            }),
            (en[96] = e_),
            (en[97] = eg),
            (en[98] = Z))
          : (Z = en[98]))
      let eL = eg?.displayName ?? ""
      return (
        en[99] !== eL
          ? (($ = (0, s.jsx)(eF.L3, {
              children: (0, s.jsx)(x.A, {
                id: "settings.chatGpt.remotes.deleteTitle",
                defaultMessage: "Delete {remoteName}?",
                values: { remoteName: eL },
              }),
            })),
            (en[99] = eL),
            (en[100] = $))
          : ($ = en[100]),
        en[101] === Symbol.for("react.memo_cache_sentinel")
          ? ((W = (0, s.jsx)(eF.rr, {
              children: (0, s.jsx)(x.A, {
                id: "settings.chatGpt.remotes.deleteDescription",
                defaultMessage: "This remote will be disconnected and removed from your account.",
              }),
            })),
            (en[101] = W))
          : (W = en[101]),
        en[102] !== $
          ? ((K = (0, s.jsx)(eq.OO, { children: (0, s.jsx)(eq.c7, { title: $, subtitle: W }) })),
            (en[102] = $),
            (en[103] = K))
          : (K = en[103]),
        en[104] === Symbol.for("react.memo_cache_sentinel")
          ? ((B = (0, s.jsx)(N.$, {
              color: "outline",
              onClick: () => eh(null),
              children: (0, s.jsx)(x.A, { id: "settings.chatGpt.remotes.cancel", defaultMessage: "Cancel" }),
            })),
            (en[104] = B))
          : (B = en[104]),
        en[105] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (0, s.jsx)(x.A, { id: "settings.chatGpt.remotes.deleteConfirm", defaultMessage: "Delete remote" })),
            (en[105] = Q))
          : (Q = en[105]),
        en[106] !== e_.isPending
          ? ((Y = (0, s.jsx)(eq.OO, {
              children: (0, s.jsxs)(eq.Es, {
                children: [B, (0, s.jsx)(N.$, { color: "danger", loading: e_.isPending, type: "submit", children: Q })],
              }),
            })),
            (en[106] = e_.isPending),
            (en[107] = Y))
          : (Y = en[107]),
        en[108] !== Z || en[109] !== K || en[110] !== Y
          ? ((J = (0, s.jsxs)(eq.R4, { as: "form", onSubmit: Z, children: [K, Y] })),
            (en[108] = Z),
            (en[109] = K),
            (en[110] = Y),
            (en[111] = J))
          : (J = en[111]),
        en[112] !== eO || en[113] !== J
          ? ((ee = (0, s.jsx)(eF.lG, { open: eO, onOpenChange: q, children: J })),
            (en[112] = eO),
            (en[113] = J),
            (en[114] = ee))
          : (ee = en[114]),
        en[115] !== U || en[116] !== ee
          ? ((et = (0, s.jsxs)(G.ek, { entry: eJ.Ef, children: [U, ee] })),
            (en[115] = U),
            (en[116] = ee),
            (en[117] = et))
          : (et = en[117]),
        et
      )
    }
    function e3(e) {
      return e.environmentId
    }
    function e4(e) {
      let t,
        n,
        i,
        l = (0, o.c)(11),
        { environment: a } = e,
        r = (0, u.gh)(V.u),
        c = (0, C.A)(),
        d = (0, eU.L7)((0, eV.WT)(eQ.LD, a.environmentId)),
        m = (0, eU.L7)((0, eV.WT)(eQ.qY, a.environmentId))
      l[0] !== a.displayName || l[1] !== c
        ? ((t = c.formatMessage(
            { id: "settings.chatGpt.remotes.changeColor", defaultMessage: "Change color for {name}" },
            { name: a.displayName },
          )),
          (l[0] = a.displayName),
          (l[1] = c),
          (l[2] = t))
        : (t = l[2])
      let g = d ?? null
      return (
        l[3] !== a.environmentId || l[4] !== r
          ? ((n = (e) => (0, eQ.Bs)(r, a.environmentId, e)), (l[3] = a.environmentId), (l[4] = r), (l[5] = n))
          : (n = l[5]),
        l[6] !== m || l[7] !== t || l[8] !== g || l[9] !== n
          ? ((i = (0, s.jsx)(e1.a0, {
              align: "start",
              icon: eZ.zYJ,
              label: t,
              color: g,
              defaultColor: m,
              onChange: n,
            })),
            (l[6] = m),
            (l[7] = t),
            (l[8] = g),
            (l[9] = n),
            (l[10] = i))
          : (i = l[10]),
        i
      )
    }
    function e5(e) {
      let t = (0, o.c)(3),
        { status: n } = e
      switch (n) {
        case "connected": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(x.A, { id: "settings.chatGpt.remotes.online", defaultMessage: "Online" })), (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "offline": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(x.A, { id: "settings.chatGpt.remotes.offline", defaultMessage: "Offline" })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "unknown": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(x.A, { id: "settings.chatGpt.remotes.unknown", defaultMessage: "Status unknown" })),
                (t[2] = e))
              : (e = t[2]),
            e
          )
        }
      }
    }
    var e6 = n("HAL8"),
      e8 = n("qMoS"),
      e7 = n("evwP")
    function e9(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c = (0, o.c)(19),
        { emptyState: d, footer: u, list: m, open: g, title: h, onOpenChange: f, onSubmit: C } = e
      c[0] !== h
        ? ((t = (0, s.jsx)(eq.OO, { children: (0, s.jsx)(eq.c7, { title: (0, s.jsx)(eF.L3, { children: h }) }) })),
          (c[0] = h),
          (c[1] = t))
        : (t = c[1])
      let x = null == m ? "h-full" : "max-h-full overflow-y-auto"
      return (
        c[2] !== d || c[3] !== m
          ? ((n = m ?? (0, s.jsx)(e7.W, { className: "h-full", children: d })), (c[2] = d), (c[3] = m), (c[4] = n))
          : (n = c[4]),
        c[5] !== x || c[6] !== n
          ? ((i = (0, s.jsx)(eq.OO, {
              children: (0, s.jsx)("div", {
                className: "h-[300px]",
                children: (0, s.jsx)(X.t, { className: x, children: n }),
              }),
            })),
            (c[5] = x),
            (c[6] = n),
            (c[7] = i))
          : (i = c[7]),
        c[8] !== u ? ((l = (0, s.jsx)(eq.OO, { children: u })), (c[8] = u), (c[9] = l)) : (l = c[9]),
        c[10] !== C || c[11] !== t || c[12] !== i || c[13] !== l
          ? ((a = (0, s.jsxs)(eq.R4, { as: "form", onSubmit: C, children: [t, i, l] })),
            (c[10] = C),
            (c[11] = t),
            (c[12] = i),
            (c[13] = l),
            (c[14] = a))
          : (a = c[14]),
        c[15] !== f || c[16] !== g || c[17] !== a
          ? ((r = (0, s.jsx)(eF.lG, { open: g, onOpenChange: f, children: a })),
            (c[15] = f),
            (c[16] = g),
            (c[17] = a),
            (c[18] = r))
          : (r = c[18]),
        r
      )
    }
    function te(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        u,
        m,
        g,
        h,
        f,
        p,
        v = (0, o.c)(38),
        {
          sshAliases: j,
          isSaving: b,
          open: y,
          refreshing: S,
          onAddManually: M,
          onOpenChange: A,
          onRefresh: _,
          onSave: I,
          onToggleAlias: w,
          selectedAliases: R,
        } = e,
        O = (0, C.A)()
      v[0] !== I
        ? ((t = (e) => {
            ;(e.preventDefault(), I())
          }),
          (v[0] = I),
          (v[1] = t))
        : (t = v[1])
      let L = t
      ;(v[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, s.jsx)("span", {
            className: "select-none",
            children: (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.discoveryDialog.empty",
              defaultMessage: "No SSH connections found",
            }),
          })),
          (v[2] = n))
        : (n = v[2]),
        v[3] !== O
          ? ((i = O.formatMessage({
              id: "settings.remoteConnections.discoveryDialog.refresh",
              defaultMessage: "Refresh",
            })),
            (v[3] = O),
            (v[4] = i))
          : (i = v[4]))
      let D = S || b
      return (
        v[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)("span", {
              className: "inline-flex shrink-0",
              children: (0, s.jsx)(E.I, { "aria-hidden": !1, asset: e8.p }),
            })),
            (v[5] = l))
          : (l = v[5]),
        v[6] !== _ || v[7] !== S || v[8] !== i || v[9] !== D
          ? ((a = (0, s.jsx)(N.$, {
              "aria-label": i,
              color: "ghost",
              size: "icon",
              disabled: D,
              loading: S,
              onClick: _,
              children: l,
            })),
            (v[6] = _),
            (v[7] = S),
            (v[8] = i),
            (v[9] = D),
            (v[10] = a))
          : (a = v[10]),
        v[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)("span", {
              className: "min-w-0 whitespace-normal",
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.discoveryDialog.addManually",
                defaultMessage: "Add manually",
              }),
            })),
            (v[11] = r))
          : (r = v[11]),
        v[12] !== M
          ? ((c = (0, s.jsx)(N.$, {
              className: "min-w-0 flex-1 text-start text-sm",
              color: "ghostMuted",
              size: "inline",
              onClick: M,
              children: r,
            })),
            (v[12] = M),
            (v[13] = c))
          : (c = v[13]),
        v[14] !== b || v[15] !== R || v[16] !== j
          ? ((d = b || !j.some((e) => R.includes(e))), (v[14] = b), (v[15] = R), (v[16] = j), (v[17] = d))
          : (d = v[17]),
        v[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(x.A, { id: "settings.remoteConnections.discoveryDialog.save", defaultMessage: "Add" })),
            (v[18] = u))
          : (u = v[18]),
        v[19] !== d
          ? ((m = (0, s.jsx)(N.$, { type: "submit", size: "large", disabled: d, children: u })),
            (v[19] = d),
            (v[20] = m))
          : (m = v[20]),
        v[21] !== m || v[22] !== a || v[23] !== c
          ? ((g = (0, s.jsxs)("div", { className: "flex items-center gap-3", children: [a, c, m] })),
            (v[21] = m),
            (v[22] = a),
            (v[23] = c),
            (v[24] = g))
          : (g = v[24]),
        v[25] !== O || v[26] !== b || v[27] !== w || v[28] !== R || v[29] !== j
          ? ((h =
              0 === j.length
                ? null
                : j.map((e) => {
                    let t = R.includes(e)
                    return (0, s.jsx)(
                      "div",
                      {
                        role: "presentation",
                        className: b ? "cursor-not-allowed" : "cursor-interaction",
                        onClick: b
                          ? void 0
                          : () => {
                              w(e)
                            },
                        children: (0, s.jsx)(ep.ic, {
                          icon: (0, s.jsx)(eb.A, { className: "icon-sm" }),
                          label: e,
                          control: (0, s.jsx)("div", {
                            className: "relative flex items-center",
                            role: "presentation",
                            onClick: tt,
                            children: (0, s.jsx)(eG.S, {
                              "aria-label": O.formatMessage(
                                {
                                  id: "settings.remoteConnections.discoveryDialog.toggleSelection",
                                  defaultMessage: "Select {connectionName}",
                                },
                                { connectionName: e },
                              ),
                              className: "data-[state=unchecked]:border-strong data-[state=unchecked]:bg-text/5",
                              checked: t,
                              disabled: b,
                              onCheckedChange: () => {
                                w(e)
                              },
                            }),
                          }),
                        }),
                      },
                      e,
                    )
                  })),
            (v[25] = O),
            (v[26] = b),
            (v[27] = w),
            (v[28] = R),
            (v[29] = j),
            (v[30] = h))
          : (h = v[30]),
        v[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.discoveryDialog.title",
              defaultMessage: "Add SSH Connection",
            })),
            (v[31] = f))
          : (f = v[31]),
        v[32] !== L || v[33] !== A || v[34] !== y || v[35] !== g || v[36] !== h
          ? ((p = (0, s.jsx)(e9, {
              emptyState: n,
              footer: g,
              list: h,
              open: y,
              title: f,
              onOpenChange: A,
              onSubmit: L,
            })),
            (v[32] = L),
            (v[33] = A),
            (v[34] = y),
            (v[35] = g),
            (v[36] = h),
            (v[37] = p))
          : (p = v[37]),
        p
      )
    }
    function tt(e) {
      e.stopPropagation()
    }
    var tn = n("lofq"),
      ts = n("RNqs"),
      to = n("PIwo"),
      ti = n("on57"),
      tl = n("nc24"),
      ta = (e) =>
        (0, s.jsxs)("svg", {
          width: 20,
          height: 17,
          viewBox: "0 0 20 17",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, s.jsx)("path", {
              d: "M15.249 2.12305C15.5937 2.12349 15.8739 2.40328 15.874 2.74805C15.874 3.09295 15.5938 3.37261 15.249 3.37305H13.582C13.2369 3.37305 12.957 3.09322 12.957 2.74805C12.9572 2.40301 13.237 2.12305 13.582 2.12305H15.249Z",
              fill: "currentColor",
            }),
            (0, s.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M16.6055 0C18.0772 0.000106171 19.2705 1.19327 19.2705 2.66504V13.665C19.2705 15.1368 18.0772 16.33 16.6055 16.3301H11.665C10.1932 16.3301 9 15.1369 9 13.665V2.66504C9 1.1932 10.1932 0 11.665 0H16.6055ZM11.665 1.33008C10.9277 1.33008 10.3301 1.92774 10.3301 2.66504V13.665C10.3301 14.4023 10.9277 15 11.665 15H16.6055C17.3427 14.9999 17.9404 14.4023 17.9404 13.665V2.66504C17.9404 1.9278 17.3427 1.33018 16.6055 1.33008H11.665Z",
              fill: "currentColor",
            }),
            (0, s.jsx)("path", {
              d: "M7.01172 2.42871C7.37613 2.43246 7.66968 2.72836 7.66992 3.09277C7.66992 3.4626 7.36785 3.76144 6.99805 3.75781L5.16797 3.74023C4.69057 3.74023 4.37242 3.74078 4.12793 3.76074C3.95074 3.77522 3.8451 3.79797 3.77441 3.82324L3.71387 3.84961C3.57265 3.92156 3.45081 4.0254 3.3584 4.15234L3.27539 4.28711C3.24032 4.35598 3.20684 4.46466 3.1875 4.70117C3.16752 4.94573 3.16699 5.2645 3.16699 5.74219V11.9932L7.00781 12.0137C7.37397 12.0157 7.66992 12.3135 7.66992 12.6797C7.66991 13.0482 7.37043 13.347 7.00195 13.3457L1.33008 13.3232V13.9082C1.33008 14.4614 1.77883 14.9102 2.33203 14.9102H7.73438C8.10163 14.9102 8.39941 15.2079 8.39941 15.5752C8.39941 15.9425 8.10163 16.2402 7.73438 16.2402H2.33203C1.04429 16.2402 0 15.1959 0 13.9082V12.6582L0.0136719 12.5244C0.0757242 12.2214 0.343718 11.9932 0.665039 11.9932H1.83691V5.74219C1.83691 5.28645 1.8359 4.90405 1.86133 4.59277C1.8874 4.27389 1.94437 3.9711 2.09082 3.68359L2.18066 3.52246C2.40467 3.15734 2.7256 2.85963 3.10938 2.66406L3.21777 2.61328C3.47293 2.50382 3.74025 2.45836 4.01953 2.43555C4.33074 2.41013 4.71239 2.41016 5.16797 2.41016L7.01172 2.42871Z",
              fill: "currentColor",
            }),
          ],
        }),
      tr = n("pZGG"),
      tc = n("KxVC"),
      td = n("sMz9")
    function tu(e) {
      let t,
        n,
        i,
        a = (0, o.c)(9),
        { value: r, placeholder: c } = e
      a[0] !== r ? ((t = r?.trim() ?? ""), (a[0] = r), (a[1] = t)) : (t = a[1])
      let d = t
      if ("" === d) {
        let e,
          t = c ?? "\u2014"
        return (
          a[2] !== t
            ? ((e = (0, s.jsx)("div", { className: "truncate", children: t })), (a[2] = t), (a[3] = e))
            : (e = a[3]),
          e
        )
      }
      return (
        a[4] !== d
          ? ((n = (0, s.jsx)("div", { className: "truncate", children: d })), (a[4] = d), (a[5] = n))
          : (n = a[5]),
        a[6] !== n || a[7] !== d
          ? ((i = (0, s.jsx)(l.m, { content: d, enabledWhen: "target-overflows", children: n })),
            (a[6] = n),
            (a[7] = d),
            (a[8] = i))
          : (i = a[8]),
        i
      )
    }
    var tm = n("TDVu"),
      tg = n("hdtQ"),
      th = n("s3Uq"),
      tf = n("i7fz"),
      tC = n("EOPZ"),
      tx = n("Q2Lg"),
      tp = n("D8DZ"),
      tv = n("MrQ5"),
      tj = n("f38C"),
      tb = n("rGeA")
    function ty(e) {
      let t,
        n,
        i,
        l,
        r,
        c,
        d,
        u = (0, o.c)(25),
        {
          actionsLabel: m,
          deleteDisabled: g,
          deleteLabel: h,
          deleteTooltip: f,
          DetailsIcon: C,
          detailsLabel: p,
          editAction: v,
          onDelete: j,
          onDetails: b,
          onLogout: y,
          onRestart: S,
          restartLabel: M,
        } = e,
        A = void 0 === C ? tb.A : C
      return (
        u[0] !== m ? ((t = (0, s.jsx)(tj.p, { label: m, size: "toolbar" })), (u[0] = m), (u[1] = t)) : (t = u[1]),
        u[2] !== A || u[3] !== p || u[4] !== b
          ? ((n = (0, s.jsx)(tv.ms.Item, { LeftIcon: A, onSelect: b, children: p })),
            (u[2] = A),
            (u[3] = p),
            (u[4] = b),
            (u[5] = n))
          : (n = u[5]),
        u[6] !== v
          ? ((i =
              null != v
                ? (0, s.jsx)(tv.ms.Item, {
                    leftIconAsset: tx.h,
                    disabled: v.disabled,
                    onSelect: v.onSelect,
                    tooltipText: v.disabled ? v.tooltip : null,
                    children: v.label,
                  })
                : null),
            (u[6] = v),
            (u[7] = i))
          : (i = u[7]),
        u[8] !== S || u[9] !== M
          ? ((l =
              null != M && null != S ? (0, s.jsx)(tv.ms.Item, { leftIconAsset: a.S, onSelect: S, children: M }) : null),
            (u[8] = S),
            (u[9] = M),
            (u[10] = l))
          : (l = u[10]),
        u[11] !== y
          ? ((r =
              null != y
                ? (0, s.jsx)(tv.ms.Item, {
                    leftIconAsset: tC.z,
                    onSelect: y,
                    children: (0, s.jsx)(x.A, { id: "settings.remoteConnections.logout", defaultMessage: "Logout" }),
                  })
                : null),
            (u[11] = y),
            (u[12] = r))
          : (r = u[12]),
        u[13] !== g || u[14] !== h || u[15] !== f || u[16] !== j
          ? ((c =
              null != h && null != j
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)(tv.ms.Separator, {}),
                      (0, s.jsx)(tv.ms.Item, {
                        tone: "destructive",
                        leftIconAsset: tp.c,
                        disabled: g,
                        onSelect: j,
                        tooltipText: g ? (f ?? null) : null,
                        children: h,
                      }),
                    ],
                  })
                : null),
            (u[13] = g),
            (u[14] = h),
            (u[15] = f),
            (u[16] = j),
            (u[17] = c))
          : (c = u[17]),
        u[18] !== t || u[19] !== n || u[20] !== i || u[21] !== l || u[22] !== r || u[23] !== c
          ? ((d = (0, s.jsxs)(tv.Ab, {
              align: "end",
              contentWidth: "menu",
              triggerButton: t,
              children: [n, i, l, r, c],
            })),
            (u[18] = t),
            (u[19] = n),
            (u[20] = i),
            (u[21] = l),
            (u[22] = r),
            (u[23] = c),
            (u[24] = d))
          : (d = u[24]),
        d
      )
    }
    function tS(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        u = (0, o.c)(25),
        { className: m, control: g, description: h, displayName: f, hostId: C, icon: x, label: p, status: v } = e
      u[0] !== f || u[1] !== p
        ? ((t = p ?? (0, s.jsx)(tu, { value: f })), (u[0] = f), (u[1] = p), (u[2] = t))
        : (t = u[2])
      let j = t,
        b = x ?? v
      return (
        u[3] !== C
          ? ((n = (0, s.jsx)("span", {
              className: "inline-flex size-3.5 shrink-0 items-center justify-center",
              children: (0, s.jsx)(tc.z, { className: "icon-2xs", hostId: C }),
            })),
            (u[3] = C),
            (u[4] = n))
          : (n = u[4]),
        u[5] !== j
          ? ((i = (0, s.jsx)("div", { className: "min-w-0", children: j })), (u[5] = j), (u[6] = i))
          : (i = u[6]),
        u[7] !== n || u[8] !== i
          ? ((l = (0, s.jsxs)("div", { className: "flex min-w-0 items-center gap-1.5", children: [n, i] })),
            (u[7] = n),
            (u[8] = i),
            (u[9] = l))
          : (l = u[9]),
        u[10] !== x || u[11] !== v
          ? ((a =
              null != x && null != v
                ? (0, s.jsx)("span", {
                    className: "inline-flex size-3.5 shrink-0 items-center justify-center",
                    children: v,
                  })
                : null),
            (u[10] = x),
            (u[11] = v),
            (u[12] = a))
          : (a = u[12]),
        u[13] !== h || u[14] !== a
          ? ((r = (0, s.jsxs)("div", { className: "flex min-w-0 items-center gap-1", children: [a, h] })),
            (u[13] = h),
            (u[14] = a),
            (u[15] = r))
          : (r = u[15]),
        u[16] !== m || u[17] !== g || u[18] !== b || u[19] !== l || u[20] !== r
          ? ((c = (0, s.jsx)(ep.ic, {
              className: m,
              icon: b,
              label: l,
              description: r,
              controlSizing: "content",
              control: g,
            })),
            (u[16] = m),
            (u[17] = g),
            (u[18] = b),
            (u[19] = l),
            (u[20] = r),
            (u[21] = c))
          : (c = u[21]),
        u[22] !== f || u[23] !== c
          ? ((d = (0, s.jsx)("div", { "aria-label": f, role: "group", children: c })),
            (u[22] = f),
            (u[23] = c),
            (u[24] = d))
          : (d = u[24]),
        d
      )
    }
    function tM(e) {
      let t,
        n,
        i,
        a,
        r,
        c,
        d,
        g,
        p,
        v,
        j,
        b,
        y,
        S,
        A,
        _,
        I,
        w,
        R,
        O,
        L,
        D,
        P,
        k = (0, o.c)(94),
        {
          connection: T,
          clientAuthorized: z,
          disabled: H,
          isEditing: V,
          isRenamePending: U,
          isSaving: G,
          onCancelEditing: F,
          onLogoutConnection: q,
          onRequestDelete: Z,
          onSave: X,
          onShowDetails: $,
          onStartEditing: W,
          onToggleConnection: K,
        } = e,
        B = (0, C.A)(),
        [Q, Y] = (0, h.useState)(T.displayName),
        { error: J, state: ee } = (0, tl.R)(T.hostId),
        et = (0, u._U)(M.OL, T.hostId)
      k[0] !== z || k[1] !== T.appServerVersion || k[2] !== T.online || k[3] !== et || k[4] !== ee
        ? ((n = (0, m.dlm)(T.appServerVersion)),
          (t = z && T.online && n),
          (i = (function (e, t, n, s, o) {
            if (!e && !t) return t_.signedInDeviceAuthorizationRequiredOfflineSubtitle
            if (!e) return t_.signedInDeviceAuthorizationRequiredSubtitle
            if (!t) return t_.signedInDeviceOfflineSubtitle
            if (!n) return t_.remoteCodexUpdateRequiredSubtitle
            if ("connecting" === o && null != s)
              switch (s) {
                case "initializing":
                  return (0, f.zR)({
                    id: "settings.remoteConnections.deviceConnections.signedInDeviceInitializingSubtitle",
                    defaultMessage: "Initializing secure connection",
                  })
                case "waiting-for-device":
                  return (0, f.zR)({
                    id: "settings.remoteConnections.deviceConnections.signedInDeviceWaitingForDeviceSubtitle",
                    defaultMessage: "Waiting for device",
                  })
                case "confirming-connection":
                  return (0, f.zR)({
                    id: "settings.remoteConnections.deviceConnections.signedInDeviceConfirmingConnectionSubtitle",
                    defaultMessage: "Confirming connection",
                  })
              }
            return "connecting" === o || "restarting" === o
              ? t_.signedInDeviceConnectingSubtitle
              : "error" === o
                ? t_.signedInDeviceConnectionFailedSubtitle
                : "connected" !== o
                  ? t_.signedInDeviceDisconnectedSubtitle
                  : t_.signedInDeviceOnlineSubtitle
          })(z, T.online, n, et, ee)),
          (k[0] = z),
          (k[1] = T.appServerVersion),
          (k[2] = T.online),
          (k[3] = et),
          (k[4] = ee),
          (k[5] = t),
          (k[6] = n),
          (k[7] = i))
        : ((t = k[5]), (n = k[6]), (i = k[7]))
      let en = i,
        es = "error" === ee && J?.code === "connection-failed" ? J.message : null
      k[8] !== Q ? ((a = Q.trim()), (k[8] = Q), (k[9] = a)) : (a = k[9])
      let eo = a
      k[10] !== B
        ? ((r = B.formatMessage({
            id: "settings.remoteControlConnections.rename.inputLabel",
            defaultMessage: "Display name",
          })),
          (k[10] = B),
          (k[11] = r))
        : (r = k[11])
      let ei = r
      k[12] !== B
        ? ((c = B.formatMessage({ id: "settings.remoteControlConnections.rename.save", defaultMessage: "Save" })),
          (k[12] = B),
          (k[13] = c))
        : (c = k[13])
      let el = c
      k[14] !== B
        ? ((d = B.formatMessage({ id: "settings.remoteControlConnections.rename.cancel", defaultMessage: "Cancel" })),
          (k[14] = B),
          (k[15] = d))
        : (d = k[15])
      let ea = d
      k[16] !== B
        ? ((g = B.formatMessage({ id: "settings.remoteControlConnections.rename", defaultMessage: "Rename" })),
          (k[16] = B),
          (k[17] = g))
        : (g = k[17])
      let er = g
      k[18] !== B
        ? ((p = B.formatMessage({ id: "settings.remoteConnections.deleteConnection", defaultMessage: "Delete" })),
          (k[18] = B),
          (k[19] = p))
        : (p = k[19])
      let ed = p
      k[20] !== B
        ? ((v = B.formatMessage({
            id: "settings.remoteControlConnections.delete.offlineOnly",
            defaultMessage: "Only offline environments can be deleted",
          })),
          (k[20] = B),
          (k[21] = v))
        : (v = k[21])
      let eu = v
      k[22] !== B
        ? ((j = B.formatMessage({ id: "settings.remoteConnections.detailsMenu", defaultMessage: "Details" })),
          (k[22] = B),
          (k[23] = j))
        : (j = k[23])
      let em = j,
        eg = H || U || V || T.online,
        eh = T.online ? eu : ed
      k[24] !== T.displayName || k[25] !== F
        ? ((b = () => {
            ;(Y(T.displayName), F())
          }),
          (k[24] = T.displayName),
          (k[25] = F),
          (k[26] = b))
        : (b = k[26])
      let ef = b
      k[27] !== ef || k[28] !== T || k[29] !== U || k[30] !== X || k[31] !== eo
        ? ((y = async () => {
            if (0 !== eo.length && !U) {
              if (eo === T.displayName) return void ef()
              await X(T, eo)
            }
          }),
          (k[27] = ef),
          (k[28] = T),
          (k[29] = U),
          (k[30] = X),
          (k[31] = eo),
          (k[32] = y))
        : (y = k[32])
      let eC = y,
        ex = T.displayName,
        ep = T.hostId
      return (
        k[33] !== T ? ((S = eM(T)), (k[33] = T), (k[34] = S)) : (S = k[34]),
        k[35] !== en ? ((A = (0, s.jsx)(x.A, { ...en })), (k[35] = en), (k[36] = A)) : (A = k[36]),
        k[37] !== z || k[38] !== T.appServerVersion || k[39] !== T.online || k[40] !== B || k[41] !== n
          ? ((_ =
              z && T.online && !n
                ? (0, s.jsx)(l.m, {
                    side: "bottom",
                    content: (0, s.jsx)(x.A, {
                      id: "settings.remoteControlConnections.updateRequired.versionTooltip",
                      defaultMessage:
                        "Current app-server version: {currentVersion}. Minimum required app-server version: {minRequiredVersion}",
                      values: { currentVersion: T.appServerVersion, minRequiredVersion: m.MjT },
                    }),
                    children: (0, s.jsx)(l.m.TriggerDecorator, {
                      unstyled: !0,
                      children: (0, s.jsx)("span", {
                        className: "text-secondary",
                        role: "img",
                        "aria-label": B.formatMessage({
                          id: "settings.remoteControlConnections.updateRequired.versionDetails",
                          defaultMessage: "Version details",
                        }),
                        children: (0, s.jsx)(E.I, { className: "shrink-0", asset: tg.c }),
                      }),
                    }),
                  })
                : null),
            (k[37] = z),
            (k[38] = T.appServerVersion),
            (k[39] = T.online),
            (k[40] = B),
            (k[41] = n),
            (k[42] = _))
          : (_ = k[42]),
        k[43] !== A || k[44] !== _
          ? ((I = (0, s.jsxs)("span", { className: "inline-flex min-w-0 items-center gap-1", children: [A, _] })),
            (k[43] = A),
            (k[44] = _),
            (k[45] = I))
          : (I = k[45]),
        k[46] !== es
          ? ((w =
              null != es
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)("span", { "aria-hidden": !0, children: "\xb7" }),
                      (0, s.jsx)("span", { className: "min-w-0 break-words", children: es }),
                    ],
                  })
                : null),
            (k[46] = es),
            (k[47] = w))
          : (w = k[47]),
        k[48] !== I || k[49] !== w
          ? ((R = (0, s.jsxs)(s.Fragment, { children: [I, w] })), (k[48] = I), (k[49] = w), (k[50] = R))
          : (R = k[50]),
        k[51] !== ef || k[52] !== H || k[53] !== Q || k[54] !== V || k[55] !== G || k[56] !== ei || k[57] !== eC
          ? ((O = V
              ? (0, s.jsx)(eX.pd, {
                  "aria-label": ei,
                  value: Q,
                  disabled: H || G,
                  onChange: (e) => {
                    Y(e.target.value)
                  },
                  onKeyDown: (e) => {
                    ;(0, tf.X)(e.nativeEvent) ||
                      ("Enter" === e.key
                        ? (e.preventDefault(), eC())
                        : "Escape" === e.key && (e.preventDefault(), ef()))
                  },
                  autoFocus: !0,
                })
              : void 0),
            (k[51] = ef),
            (k[52] = H),
            (k[53] = Q),
            (k[54] = V),
            (k[55] = G),
            (k[56] = ei),
            (k[57] = eC),
            (k[58] = O))
          : (O = k[58]),
        k[59] !== T || k[60] !== ee
          ? ((L = (0, s.jsx)(tA, { connection: T, state: ee })), (k[59] = T), (k[60] = ee), (k[61] = L))
          : (L = k[61]),
        k[62] !== t ||
        k[63] !== ef ||
        k[64] !== ea ||
        k[65] !== T ||
        k[66] !== eg ||
        k[67] !== ed ||
        k[68] !== eh ||
        k[69] !== em ||
        k[70] !== H ||
        k[71] !== er ||
        k[72] !== B ||
        k[73] !== V ||
        k[74] !== U ||
        k[75] !== G ||
        k[76] !== q ||
        k[77] !== Z ||
        k[78] !== $ ||
        k[79] !== W ||
        k[80] !== K ||
        k[81] !== eC ||
        k[82] !== el ||
        k[83] !== ee ||
        k[84] !== eo.length
          ? ((D = V
              ? (0, s.jsxs)("div", {
                  className: "flex items-center gap-1",
                  children: [
                    (0, s.jsx)(l.m, {
                      content: el,
                      children: (0, s.jsx)(N.$, {
                        "aria-label": el,
                        color: "ghost",
                        size: "toolbar",
                        uniform: !0,
                        loading: G,
                        disabled: H || 0 === eo.length || U,
                        onClick: () => {
                          eC()
                        },
                        children: (0, s.jsx)(E.I, { "aria-hidden": !1, asset: tm.G }),
                      }),
                    }),
                    (0, s.jsx)(l.m, {
                      content: ea,
                      children: (0, s.jsx)(N.$, {
                        "aria-label": ea,
                        color: "ghost",
                        size: "toolbar",
                        uniform: !0,
                        disabled: H || G,
                        onClick: ef,
                        children: (0, s.jsx)(E.I, { "aria-hidden": !1, asset: th.Q }),
                      }),
                    }),
                  ],
                })
              : (0, s.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, s.jsx)(ty, {
                      actionsLabel: B.formatMessage(
                        {
                          id: "settings.remoteConnections.table.actions.ariaLabel",
                          defaultMessage: "{connectionName} actions",
                        },
                        { connectionName: T.displayName },
                      ),
                      editAction: {
                        disabled: H || U || V,
                        label: er,
                        onSelect: () => {
                          ;(Y(T.displayName), W())
                        },
                        tooltip: er,
                      },
                      detailsLabel: em,
                      onDetails: () => $(T),
                      onLogout: "connected" === ee ? () => q(T.hostId) : void 0,
                      deleteLabel: ed,
                      deleteTooltip: eh,
                      deleteDisabled: eg,
                      onDelete: () => Z(T),
                    }),
                    T.online
                      ? (0, s.jsx)(ec.l, {
                          checked: T.autoConnect,
                          disabled: !t,
                          onChange: (e) => K(T.hostId, e),
                          ariaLabel: B.formatMessage(
                            {
                              id: "settings.remoteControlConnections.table.connect.ariaLabel",
                              defaultMessage: "Connect {connectionName}",
                            },
                            { connectionName: T.displayName },
                          ),
                        })
                      : (0, s.jsx)(l.m, {
                          content: (0, s.jsx)(x.A, {
                            id: "settings.remoteControlConnections.connect.offlineTooltip",
                            defaultMessage: "This device is offline. Refresh to check again",
                          }),
                          children: (0, s.jsx)("span", {
                            className: "inline-flex",
                            children: (0, s.jsx)(ec.l, {
                              checked: T.autoConnect,
                              disabled: !0,
                              onChange: (e) => K(T.hostId, e),
                              ariaLabel: B.formatMessage(
                                {
                                  id: "settings.remoteControlConnections.table.connect.ariaLabel",
                                  defaultMessage: "Connect {connectionName}",
                                },
                                { connectionName: T.displayName },
                              ),
                            }),
                          }),
                        }),
                  ],
                })),
            (k[62] = t),
            (k[63] = ef),
            (k[64] = ea),
            (k[65] = T),
            (k[66] = eg),
            (k[67] = ed),
            (k[68] = eh),
            (k[69] = em),
            (k[70] = H),
            (k[71] = er),
            (k[72] = B),
            (k[73] = V),
            (k[74] = U),
            (k[75] = G),
            (k[76] = q),
            (k[77] = Z),
            (k[78] = $),
            (k[79] = W),
            (k[80] = K),
            (k[81] = eC),
            (k[82] = el),
            (k[83] = ee),
            (k[84] = eo.length),
            (k[85] = D))
          : (D = k[85]),
        k[86] !== T.displayName ||
        k[87] !== T.hostId ||
        k[88] !== S ||
        k[89] !== R ||
        k[90] !== O ||
        k[91] !== L ||
        k[92] !== D
          ? ((P = (0, s.jsx)(tS, {
              displayName: ex,
              hostId: ep,
              icon: S,
              description: R,
              label: O,
              status: L,
              control: D,
            })),
            (k[86] = T.displayName),
            (k[87] = T.hostId),
            (k[88] = S),
            (k[89] = R),
            (k[90] = O),
            (k[91] = L),
            (k[92] = D),
            (k[93] = P))
          : (P = k[93]),
        P
      )
    }
    function tA(e) {
      let t,
        n,
        i,
        a,
        r = (0, o.c)(13),
        { connection: c, state: d } = e,
        u = (0, C.A)()
      r[0] !== c || r[1] !== u || r[2] !== d
        ? ((t = c.online
            ? (0, m.dlm)(c.appServerVersion)
              ? "connecting" === d || "restarting" === d
                ? u.formatMessage({
                    id: "settings.remoteControlConnections.availability.connecting",
                    defaultMessage: "Connecting",
                  })
                : "error" === d
                  ? u.formatMessage({
                      id: "settings.remoteControlConnections.availability.connectionFailed",
                      defaultMessage: "Connection failed",
                    })
                  : "connected" !== d
                    ? u.formatMessage({
                        id: "threadPage.remoteConnectionStatusBadge.disconnected",
                        defaultMessage: "Disconnected",
                      })
                    : c.busy
                      ? u.formatMessage({
                          id: "settings.remoteControlConnections.availability.busy",
                          defaultMessage: "busy",
                        })
                      : u.formatMessage({
                          id: "settings.remoteControlConnections.availability.online",
                          defaultMessage: "online",
                        })
              : u.formatMessage({
                  id: "settings.remoteControlConnections.availability.remoteCodexUpdateRequired",
                  defaultMessage: "Please update ChatGPT on the remote device to the latest version",
                })
            : u.formatMessage({
                id: "settings.remoteControlConnections.availability.offline",
                defaultMessage: "offline",
              })),
          (r[0] = c),
          (r[1] = u),
          (r[2] = d),
          (r[3] = t))
        : (t = r[3])
      let g = t
      return (
        r[4] !== c || r[5] !== d
          ? ((n =
              c.online && (0, m.dlm)(c.appServerVersion)
                ? "error" === d
                  ? "block size-2 rounded-full bg-chart-red"
                  : "connected" !== d
                    ? "block size-2 rounded-full bg-codex-description"
                    : c.busy
                      ? "block size-2 rounded-full bg-chart-yellow"
                      : "block size-2 rounded-full bg-chart-green"
                : "block size-2 rounded-full bg-codex-description"),
            (r[4] = c),
            (r[5] = d),
            (r[6] = n))
          : (n = r[6]),
        r[7] !== g || r[8] !== n
          ? ((i = (0, s.jsx)("span", { "aria-label": g, className: n, role: "img" })),
            (r[7] = g),
            (r[8] = n),
            (r[9] = i))
          : (i = r[9]),
        r[10] !== g || r[11] !== i
          ? ((a = (0, s.jsx)(l.m, { content: g, children: i })), (r[10] = g), (r[11] = i), (r[12] = a))
          : (a = r[12]),
        a
      )
    }
    let t_ = (0, f.YK)({
      signedInDeviceAuthorizationRequiredOfflineSubtitle: {
        id: "settings.remoteConnections.deviceConnections.signedInDeviceAuthorizationRequiredOfflineSubtitle",
        defaultMessage: "Requires authorization \xb7 Offline",
      },
      signedInDeviceAuthorizationRequiredSubtitle: {
        id: "settings.remoteConnections.deviceConnections.signedInDeviceAuthorizationRequiredSubtitle",
        defaultMessage: "Requires authorization",
      },
      signedInDeviceOfflineSubtitle: {
        id: "settings.remoteConnections.deviceConnections.signedInDeviceOfflineSubtitle",
        defaultMessage: "Offline",
      },
      remoteCodexUpdateRequiredSubtitle: {
        id: "settings.remoteConnections.deviceConnections.remoteCodexUpdateRequiredSubtitle",
        defaultMessage: "Please update ChatGPT on the remote device to the latest version",
      },
      signedInDeviceConnectingSubtitle: {
        id: "settings.remoteConnections.deviceConnections.signedInDeviceConnectingSubtitle",
        defaultMessage: "Connecting",
      },
      signedInDeviceConnectionFailedSubtitle: {
        id: "settings.remoteConnections.deviceConnections.signedInDeviceConnectionFailedSubtitle",
        defaultMessage: "Connection failed",
      },
      signedInDeviceDisconnectedSubtitle: {
        id: "settings.remoteConnections.deviceConnections.signedInDeviceDisconnectedSubtitle",
        defaultMessage: "Disconnected",
      },
      signedInDeviceOnlineSubtitle: {
        id: "settings.remoteConnections.deviceConnections.signedInDeviceOnlineSubtitle",
        defaultMessage: "Connected",
      },
    })
    var tI = n.p + "assets/dialog-artwork-ssh-remote-control-allow.cc420a604b.png"
    function tw(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        u,
        m = (0, o.c)(19),
        { allowing: g, open: h, onAllow: f, onOpenChange: p } = e,
        v = (0, C.A)()
      return (
        m[0] !== f
          ? ((t = (e) => {
              ;(e.preventDefault(), f())
            }),
            (m[0] = f),
            (m[1] = t))
          : (t = m[1]),
        m[2] !== v
          ? ((n = v.formatMessage({
              id: "settings.remoteConnections.details.allowSignedInDevicesDialog.artworkAlt",
              defaultMessage: "iPhone Pro and Samsung Galaxy devices connected to ChatGPT on a computer",
            })),
            (m[2] = v),
            (m[3] = n))
          : (n = m[3]),
        m[4] !== n
          ? ((i = (0, s.jsx)("div", {
              className: "relative aspect-[1440/642] overflow-hidden",
              children: (0, s.jsx)("img", { alt: n, className: "h-full w-full object-cover", src: tI }),
            })),
            (m[4] = n),
            (m[5] = i))
          : (i = m[5]),
        m[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(eF.L3, {
              className: "heading-dialog font-semibold text-pretty",
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.details.allowSignedInDevicesDialog.title",
                defaultMessage: "Allow devices to control this connection?",
              }),
            })),
            (m[6] = l))
          : (l = m[6]),
        m[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsxs)("div", {
              className: "flex flex-col gap-2",
              children: [
                l,
                (0, s.jsx)(eF.rr, {
                  className: "text-base leading-normal tracking-normal text-pretty text-codex-description",
                  children: (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.details.allowSignedInDevicesDialog.description",
                    defaultMessage:
                      "This will allow authorized devices like your phone to discover and control ChatGPT on this connection",
                  }),
                }),
              ],
            })),
            (m[7] = a))
          : (a = m[7]),
        m[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.details.allowSignedInDevicesDialog.allow",
              defaultMessage: "Allow",
            })),
            (m[8] = r))
          : (r = m[8]),
        m[9] !== g
          ? ((c = (0, s.jsxs)("div", {
              className: "flex flex-col items-center gap-6 px-8 py-7 text-center",
              children: [
                a,
                (0, s.jsx)(N.$, {
                  type: "submit",
                  size: "large",
                  className: "justify-center",
                  loading: g,
                  children: r,
                }),
              ],
            })),
            (m[9] = g),
            (m[10] = c))
          : (c = m[10]),
        m[11] !== t || m[12] !== i || m[13] !== c
          ? ((d = (0, s.jsxs)("form", {
              className: "pointer-events-auto flex flex-col overflow-hidden",
              onSubmit: t,
              children: [i, c],
            })),
            (m[11] = t),
            (m[12] = i),
            (m[13] = c),
            (m[14] = d))
          : (d = m[14]),
        m[15] !== p || m[16] !== h || m[17] !== d
          ? ((u = (0, s.jsx)(eF.lG, {
              open: h,
              onOpenChange: p,
              contentClassName: "w-[420px]",
              dialogCloseClassName: "[&>svg]:icon-sm",
              size: "feature",
              children: d,
            })),
            (m[15] = p),
            (m[16] = h),
            (m[17] = d),
            (m[18] = u))
          : (u = m[18]),
        u
      )
    }
    var tN = n("fHsr"),
      tE = n("uq3k"),
      tR = n("U9LK"),
      tO = n("B55N"),
      tL = n("jsiH"),
      tD = (e) =>
        (0, s.jsx)("svg", {
          width: 18,
          height: 18,
          viewBox: "0 0 18 18",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, s.jsx)("path", {
            d: "M13.6835 15.7501V14.0986H12.0321C11.7015 14.0986 11.4335 13.8306 11.4335 13.5001C11.4335 13.1695 11.7015 12.9015 12.0321 12.9015H13.6835V11.2501C13.6835 10.9195 13.9515 10.6515 14.2821 10.6515C14.6124 10.6518 14.8797 10.9197 14.8797 11.2501V12.9015H16.5321C16.8624 12.9018 17.1297 13.1697 17.1297 13.5001C17.1297 13.8304 16.8624 14.0983 16.5321 14.0986H14.8797V15.7501C14.8797 16.0804 14.6124 16.3483 14.2821 16.3486C13.9515 16.3486 13.6835 16.0806 13.6835 15.7501ZM1.90796 11.4302V6.56988C1.90796 5.98128 1.90715 5.50346 1.93872 5.11704C1.97087 4.72385 2.03942 4.37253 2.20591 4.04566L2.31138 3.85669C2.57426 3.42813 2.95166 3.07898 3.4021 2.84946L3.52603 2.79146C3.81758 2.66646 4.12951 2.6104 4.47349 2.58228C4.85991 2.55071 5.33772 2.55152 5.92632 2.55152H6.5521C6.68097 2.55152 6.7706 2.55136 6.85884 2.55679L7.08736 2.58052C7.61505 2.65783 8.11055 2.88791 8.51118 3.24497L8.73179 3.4603C8.83268 3.56206 8.8658 3.59515 8.8979 3.62378L8.9981 3.70552C9.23801 3.88571 9.52644 3.99279 9.82779 4.01138L10.0616 4.01402H12.3221C12.8248 4.01402 13.2325 4.01367 13.564 4.03687C13.9011 4.06047 14.2044 4.1102 14.4921 4.23286L14.7294 4.348C15.2673 4.6414 15.6939 5.10866 15.9362 5.67691L16.0144 5.89488C16.0811 6.11589 16.1135 6.3479 16.1313 6.59888C16.1547 6.92815 16.155 7.33277 16.155 7.83023C16.155 7.98873 16.0921 8.14082 15.9801 8.25298C15.8679 8.36522 15.7152 8.42876 15.5565 8.42876H3.10503V11.4302C3.10503 12.0386 3.10561 12.4591 3.13228 12.7855C3.15838 13.1047 3.20659 13.2811 3.2729 13.4113L3.33179 13.5176C3.47964 13.7586 3.69197 13.9546 3.94527 14.0836L4.05337 14.1302C4.17281 14.1729 4.33182 14.2047 4.57105 14.2243C4.89742 14.2509 5.31798 14.2515 5.92632 14.2515H8.46812L8.58941 14.2638C8.86198 14.3197 9.06665 14.5609 9.06665 14.8501C9.06665 15.1392 8.86198 15.3804 8.58941 15.4363L8.46812 15.4486H5.92632C5.33772 15.4486 4.85991 15.4494 4.47349 15.4178C4.12951 15.3897 3.81758 15.3336 3.52603 15.2086L3.4021 15.1506C2.95166 14.9211 2.57426 14.572 2.31138 14.1434L2.20591 13.9544C2.03943 13.6276 1.97087 13.2763 1.93872 12.8831C1.90715 12.4966 1.90796 12.0188 1.90796 11.4302ZM3.10503 7.23169H14.9553C14.953 7.01598 14.9487 6.83804 14.9377 6.68413C14.9233 6.48053 14.8995 6.34366 14.8683 6.24029L14.8349 6.14624C14.6987 5.82675 14.4588 5.56421 14.1564 5.39917L14.0228 5.33413C13.9089 5.28556 13.755 5.25052 13.4805 5.2313C13.2005 5.2117 12.8416 5.21109 12.3221 5.21109H10.0616L9.75396 5.20581C9.21821 5.17277 8.70567 4.98302 8.27915 4.66265L8.10161 4.51763C8.03549 4.45868 7.97286 4.39405 7.88189 4.3023L7.71489 4.13882C7.48938 3.93777 7.21043 3.80782 6.91333 3.76441L6.78589 3.75122C6.74288 3.74857 6.69573 3.74859 6.5521 3.74859H5.92632C5.31798 3.74859 4.89742 3.74917 4.57105 3.77583C4.33182 3.79539 4.17281 3.82718 4.05337 3.86988L3.94527 3.91646C3.69197 4.04554 3.47964 4.24149 3.33179 4.48247L3.2729 4.58882C3.20659 4.71897 3.15838 4.89536 3.13228 5.2146C3.10561 5.54098 3.10503 5.96154 3.10503 6.56988V7.23169Z",
            fill: "currentColor",
          }),
        }),
      tP = n("JSKx"),
      tk = n("pki7")
    function tT(e) {
      let t,
        n,
        i,
        a,
        r,
        c = (0, o.c)(38),
        {
          action: d,
          connectionKind: u,
          error: m,
          isRestartAvailableNotice: g,
          restartAvailableNotice: h,
          statusMessage: f,
        } = e,
        p = (0, C.A)(),
        v = null != d && (g || m?.code === "restart-required"),
        j = f
      if (v) {
        let e
        if (
          (c[0] !== d
            ? ((e = (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.restartNotice.message",
                defaultMessage: "<restart>Restart</restart> to update your CLI version",
                values: {
                  restart: (e) =>
                    (0, s.jsx)(
                      "button",
                      {
                        className: "cursor-interaction border-0 bg-transparent p-0 text-link-primary hover:underline",
                        type: "button",
                        onClick: d.onClick,
                        children: e,
                      },
                      "restart",
                    ),
                },
              })),
              (c[0] = d),
              (c[1] = e))
            : (e = c[1]),
          (j = e),
          null != h)
        ) {
          let e, n, o
          ;(c[2] !== h.currentVersion || c[3] !== h.installedVersion
            ? ((e = (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.restartNotice.tooltip",
                defaultMessage: "Update available: {installedVersion}. Currently running {currentVersion}",
                values: { currentVersion: h.currentVersion, installedVersion: h.installedVersion },
              })),
              (c[2] = h.currentVersion),
              (c[3] = h.installedVersion),
              (c[4] = e))
            : (e = c[4]),
            c[5] !== p
              ? ((n = p.formatMessage({
                  id: "settings.remoteConnections.restartNotice.details",
                  defaultMessage: "Update details",
                })),
                (c[5] = p),
                (c[6] = n))
              : (n = c[6]),
            c[7] !== e || c[8] !== n
              ? ((o = { content: e, label: n }), (c[7] = e), (c[8] = n), (c[9] = o))
              : (o = c[9]),
            (t = o))
        }
      } else if (null == m || null == f) return null
      else if ("connection-failed" === m.code) {
        let e
        if (
          (c[10] !== u
            ? ((e =
                "wsl" === u
                  ? (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.genericWslError",
                      defaultMessage: "WSL connection failed",
                    })
                  : (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.genericSshError",
                      defaultMessage: "SSH connection failed",
                    })),
              (c[10] = u),
              (c[11] = e))
            : (e = c[11]),
          (j = e),
          f.trim().length > 0)
        ) {
          let e, n
          ;(c[12] !== u || c[13] !== p
            ? ((e =
                "wsl" === u
                  ? p.formatMessage({
                      id: "settings.remoteConnections.genericWslError.details",
                      defaultMessage: "Error details",
                    })
                  : p.formatMessage({
                      id: "settings.remoteConnections.genericSshError.details",
                      defaultMessage: "Error details",
                    })),
              (c[12] = u),
              (c[13] = p),
              (c[14] = e))
            : (e = c[14]),
            c[15] !== f || c[16] !== e
              ? ((n = { content: f, label: e }), (c[15] = f), (c[16] = e), (c[17] = n))
              : (n = c[17]),
            (t = n))
        }
      } else if ("update-required" === m.code) {
        let e, n, o, i
        ;(c[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.updateRequiredInline",
              defaultMessage: "Update your CLI version",
            })),
            (c[18] = e))
          : (e = c[18]),
          (j = e),
          c[19] !== u || c[20] !== m.currentVersion || c[21] !== m.minRequiredVersion
            ? ((n =
                "wsl" === u
                  ? (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.updateRequiredInline.wslTooltip",
                      defaultMessage:
                        "Open your WSL distro and update the Codex CLI to {minRequiredVersion} or newer. Currently installed: {currentVersion}",
                      values: { currentVersion: m.currentVersion, minRequiredVersion: m.minRequiredVersion },
                    })
                  : (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.updateRequiredInline.tooltip",
                      defaultMessage: "Minimum required: {minRequiredVersion}. Currently installed: {currentVersion}",
                      values: { currentVersion: m.currentVersion, minRequiredVersion: m.minRequiredVersion },
                    })),
              (c[19] = u),
              (c[20] = m.currentVersion),
              (c[21] = m.minRequiredVersion),
              (c[22] = n))
            : (n = c[22]),
          c[23] !== p
            ? ((o = p.formatMessage({
                id: "settings.remoteConnections.updateRequiredInline.details",
                defaultMessage: "Update details",
              })),
              (c[23] = p),
              (c[24] = o))
            : (o = c[24]),
          c[25] !== n || c[26] !== o
            ? ((i = { content: n, label: o }), (c[25] = n), (c[26] = o), (c[27] = i))
            : (i = c[27]),
          (t = i))
      }
      return (
        c[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)("span", { "aria-hidden": !0, children: "\xb7" })), (c[28] = n))
          : (n = c[28]),
        c[29] !== t
          ? ((i =
              null != t
                ? (0, s.jsx)(l.m, {
                    side: "bottom",
                    content: t.content,
                    children: (0, s.jsx)(l.m.TriggerDecorator, {
                      unstyled: !0,
                      children: (0, s.jsx)("span", {
                        "aria-label": t.label,
                        className: "ms-1 inline-flex align-middle text-secondary",
                        role: "img",
                        children: (0, s.jsx)(E.I, { asset: tg.c }),
                      }),
                    }),
                  })
                : null),
            (c[29] = t),
            (c[30] = i))
          : (i = c[30]),
        c[31] !== d || c[32] !== v
          ? ((a = v || null == d ? null : (0, s.jsx)(tz, { action: d })), (c[31] = d), (c[32] = v), (c[33] = a))
          : (a = c[33]),
        c[34] !== j || c[35] !== i || c[36] !== a
          ? ((r = (0, s.jsxs)(s.Fragment, {
              children: [n, (0, s.jsxs)("span", { className: "min-w-0 break-words", children: [j, i, a] })],
            })),
            (c[34] = j),
            (c[35] = i),
            (c[36] = a),
            (c[37] = r))
          : (r = c[37]),
        r
      )
    }
    function tz(e) {
      let t,
        n,
        i = (0, o.c)(6),
        { action: a } = e
      i[0] !== a.label || i[1] !== a.onClick
        ? ((t = (0, s.jsx)("button", {
            type: "button",
            className: "ms-1 cursor-interaction border-0 bg-transparent p-0 text-link-primary hover:underline",
            onClick: a.onClick,
            children: a.label,
          })),
          (i[0] = a.label),
          (i[1] = a.onClick),
          (i[2] = t))
        : (t = i[2])
      let r = t
      return (
        i[3] !== a.tooltipText || i[4] !== r
          ? ((n = null != a.tooltipText ? (0, s.jsx)(l.m, { content: a.tooltipText, children: r }) : r),
            (i[3] = a.tooltipText),
            (i[4] = r),
            (i[5] = n))
          : (n = i[5]),
        n
      )
    }
    var tH = n("kdqP")
    function tV(e) {
      let t,
        n,
        i,
        a,
        r = (0, o.c)(8),
        { hostId: c } = e,
        d = (0, C.A)(),
        m = (0, u._U)(tH.eE, c)
      return null == m
        ? null
        : (r[0] !== d
            ? ((t = d.formatMessage({
                id: "settings.remoteConnections.newChatsDisabled",
                defaultMessage: "New chats disabled",
              })),
              (r[0] = d),
              (r[1] = t))
            : (t = r[1]),
          r[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, s.jsx)(eZ.Ko7, { className: "text-warning" })), (r[2] = n))
            : (n = r[2]),
          r[3] !== t
            ? ((i = (0, s.jsx)("span", {
                className:
                  "inline-flex shrink-0 rounded-sm select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                "aria-label": t,
                role: "img",
                tabIndex: 0,
                children: n,
              })),
              (r[3] = t),
              (r[4] = i))
            : (i = r[4]),
          r[5] !== m || r[6] !== i
            ? ((a = (0, s.jsx)(l.m, { content: m, children: i })), (r[5] = m), (r[6] = i), (r[7] = a))
            : (a = r[7]),
          a)
    }
    let tU = "icon-2xs inline-flex shrink-0 items-center justify-center"
    function tG(e) {
      let t,
        n,
        i,
        a,
        r,
        c,
        d,
        g,
        h,
        f,
        p,
        v,
        j,
        b,
        y,
        S,
        M,
        A,
        _,
        I,
        w,
        E,
        R,
        O,
        L,
        D = (0, o.c)(102),
        {
          connection: P,
          disabled: k,
          oneToOnePairingInAppEnabled: T,
          onAuthenticate: z,
          onLogoutConnection: H,
          onManageRemoteControlDevices: U,
          onRemove: G,
          onShowDetails: F,
          onStartRemoteControlPairing: q,
          onToggleConnection: Z,
        } = e,
        X = (0, u.gh)(V.u),
        $ = (0, C.A)(),
        { appServerVersion: W, error: K, installedCodexVersion: B, state: Q } = (0, tl.R)(P.hostId),
        Y = P.displayName
      D[0] !== P ? ((t = (0, m.$24)(P)), (D[0] = P), (D[1] = t)) : (t = D[1])
      let J = t,
        ee = (0, to.mC)(),
        et = $.formatMessage({ id: "settings.remoteConnections.deleteConnection", defaultMessage: "Delete" })
      D[2] !== $
        ? ((n = $.formatMessage({ id: "settings.remoteConnections.settingsMenu", defaultMessage: "Settings" })),
          (D[2] = $),
          (D[3] = n))
        : (n = D[3])
      let es = n
      D[4] !== $
        ? ((i = $.formatMessage({
            id: "settings.remoteConnections.restartConnection",
            defaultMessage: "Restart connection",
          })),
          (D[4] = $),
          (D[5] = i))
        : (i = D[5])
      let eo = i
      D[6] !== Y || D[7] !== $
        ? ((a = $.formatMessage(
            {
              id: "settings.remoteConnections.manageRemoteControlDevices",
              defaultMessage: "Manage devices for {connectionName}",
            },
            { connectionName: Y },
          )),
          (D[6] = Y),
          (D[7] = $),
          (D[8] = a))
        : (a = D[8])
      let ei = a
      D[9] !== Y || D[10] !== $
        ? ((r = $.formatMessage(
            {
              id: "settings.remoteConnections.addRemoteProject",
              defaultMessage: "Add remote project for {connectionName}",
            },
            { connectionName: Y },
          )),
          (D[9] = Y),
          (D[10] = $),
          (D[11] = r))
        : (r = D[11])
      let el = r,
        ea = (function ({ appServerVersion: e, installedCodexVersion: t, state: n }) {
          return null != n && null != e && null != t && (0, m.WLw)({ appServerVersion: e, installedCodexVersion: t })
            ? { currentVersion: e, installedVersion: t }
            : null
        })({ appServerVersion: W, installedCodexVersion: B, state: Q })
      D[12] !== P.displayName || D[13] !== $
        ? ((c = $.formatMessage(
            {
              id: "settings.remoteConnections.table.sshRemoteControlPairing.ariaLabel",
              defaultMessage: "Connect {connectionName} remotely",
            },
            { connectionName: P.displayName },
          )),
          (D[12] = P.displayName),
          (D[13] = $),
          (D[14] = c))
        : (c = D[14])
      let er = c,
        ed =
          "connected" === Q ||
          K?.code === "login-required" ||
          K?.code === "update-required" ||
          K?.code === "restart-required",
        eu = (function ({ notice: e, connection: t, error: n, restartAvailableNotice: s, state: o }) {
          return e &&
            t.autoConnect &&
            !(0, m.$24)(t) &&
            (null == n || "remote-codex-not-found" === n.code) &&
            null == s &&
            ("connecting" === o || "disconnected" === o)
            ? { code: "remote-codex-not-found" }
            : null
        })({ notice: (0, u._U)(tO.ys, P.hostId), connection: P, error: K, restartAvailableNotice: ea, state: Q }),
        em = eu ?? K,
        eg = eu ? "error" : Q,
        {
          statusError: eh,
          isRestartAvailableNotice: ef,
          statusState: eC,
        } = (function ({ error: e, restartAvailableNotice: t, state: n }) {
          return "restarting" === n
            ? { statusError: null, isRestartAvailableNotice: !1, statusState: n }
            : null != e || "error" === n
              ? {
                  statusError: e ?? (null == t ? null : (0, m.tg6)(t)),
                  isRestartAvailableNotice: !1,
                  statusState: "error",
                }
              : null != t
                ? { statusError: (0, m.tg6)(t), isRestartAvailableNotice: !0, statusState: "error" }
                : { statusError: null, isRestartAvailableNotice: !1, statusState: n }
        })({ error: em, restartAvailableNotice: ea, state: Q }),
        ex = J ? { host: m.PAg, connection: "wsl" } : { host: "ssh", connection: "ssh", removeLabel: et },
        ep = (0, tE.J)($, {
          canLogin: !1,
          error: em,
          hostKind: ex.host,
          state: eg ?? "disconnected",
          surface: "connections-row",
        }).label,
        ev =
          null == eC
            ? null
            : (0, tE.J)($, { canLogin: !0, error: eh, hostKind: ex.host, state: eC, surface: "connections-row" })
      D[15] !== P.hostId || D[16] !== X
        ? ((d = function () {
            ;(0, tR.LX)({
              hostId: P.hostId,
              intent: "restart",
              killCodexProcess: !0,
              remoteControlEnabled: X.get(en.Zg, P.hostId),
            })
          }),
          (D[15] = P.hostId),
          (D[16] = X),
          (D[17] = d))
        : (d = D[17])
      let ej = d
      D[18] !== P.hostId || D[19] !== X
        ? ((g = function () {
            ;(0, tR.LX)({ hostId: P.hostId, intent: "reconnect", remoteControlEnabled: X.get(en.Zg, P.hostId) })
          }),
          (D[18] = P.hostId),
          (D[19] = X),
          (D[20] = g))
        : (g = D[20])
      let eb = g,
        ey =
          null == ev || (ev.action?.kind === "reconnect" && "error" !== Q)
            ? null
            : (function ({ action: e, hostId: t, onAuthenticate: n, onReconnect: s, onRestart: o }) {
                if (null == e) return null
                switch (e.kind) {
                  case "install-codex":
                  case "settings":
                    return null
                  case "login":
                    return { label: e.label, onClick: () => n(t) }
                  case "restart":
                    if (null != e.tooltipText) return { label: e.label, tooltipText: e.tooltipText, onClick: o }
                    return { label: e.label, onClick: o }
                  case "reconnect":
                    return { label: e.label, onClick: s }
                }
              })({ action: ev.action, hostId: P.hostId, onReconnect: eb, onRestart: ej, onAuthenticate: z })
      D[21] !== ed || D[22] !== ej || D[23] !== eo
        ? ((h = ed ? { label: eo, handle: ej } : {}), (D[21] = ed), (D[22] = ej), (D[23] = eo), (D[24] = h))
        : (h = D[24])
      let eS = h,
        eM = P.hostId,
        eA = P.autoConnect
      ;(D[25] !== P.hostId || D[26] !== Z
        ? ((f = (e) => Z(P.hostId, e)), (D[25] = P.hostId), (D[26] = Z), (D[27] = f))
        : (f = D[27]),
        D[28] !== P.displayName || D[29] !== $
          ? ((p = $.formatMessage(
              {
                id: "settings.remoteConnections.table.autoConnect.ariaLabel",
                defaultMessage: "Connect {connectionName}",
              },
              { connectionName: P.displayName },
            )),
            (D[28] = P.displayName),
            (D[29] = $),
            (D[30] = p))
          : (p = D[30]),
        D[31] !== P.autoConnect || D[32] !== f || D[33] !== p
          ? ((v = (0, s.jsx)(ec.l, { checked: eA, size: "sm", onChange: f, ariaLabel: p })),
            (D[31] = P.autoConnect),
            (D[32] = f),
            (D[33] = p),
            (D[34] = v))
          : (v = D[34]),
        D[35] !== P.hostId || D[36] !== J
          ? ((j = J ? null : (0, s.jsx)(tV, { hostId: P.hostId })), (D[35] = P.hostId), (D[36] = J), (D[37] = j))
          : (j = D[37]))
      let e_ = ev?.message ?? null
      return (
        D[38] !== ex.connection || D[39] !== ef || D[40] !== ea || D[41] !== ey || D[42] !== eh || D[43] !== e_
          ? ((b = (0, s.jsx)(tT, {
              action: ey,
              connectionKind: ex.connection,
              error: eh,
              isRestartAvailableNotice: ef,
              restartAvailableNotice: ea,
              statusMessage: e_,
            })),
            (D[38] = ex.connection),
            (D[39] = ef),
            (D[40] = ea),
            (D[41] = ey),
            (D[42] = eh),
            (D[43] = e_),
            (D[44] = b))
          : (b = D[44]),
        D[45] !== ep || D[46] !== j || D[47] !== b
          ? ((y = (0, s.jsxs)(s.Fragment, { children: [ep, j, b] })),
            (D[45] = ep),
            (D[46] = j),
            (D[47] = b),
            (D[48] = y))
          : (y = D[48]),
        D[49] !== P || D[50] !== em || D[51] !== eg
          ? ((S = (0, s.jsx)(tF, { connection: P, error: em, state: eg })),
            (D[49] = P),
            (D[50] = em),
            (D[51] = eg),
            (D[52] = S))
          : (S = D[52]),
        D[53] !== Y || D[54] !== $
          ? ((M = $.formatMessage(
              { id: "settings.remoteConnections.table.actions.ariaLabel", defaultMessage: "{connectionName} actions" },
              { connectionName: Y },
            )),
            (D[53] = Y),
            (D[54] = $),
            (D[55] = M))
          : (M = D[55]),
        D[56] !== P || D[57] !== F ? ((A = () => F(P)), (D[56] = P), (D[57] = F), (D[58] = A)) : (A = D[58]),
        D[59] !== P.hostId || D[60] !== H || D[61] !== Q
          ? ((_ = "connected" === Q ? () => H(P.hostId) : void 0),
            (D[59] = P.hostId),
            (D[60] = H),
            (D[61] = Q),
            (D[62] = _))
          : (_ = D[62]),
        D[63] !== P.hostId || D[64] !== J || D[65] !== G
          ? ((I = J ? void 0 : () => G(P.hostId)), (D[63] = P.hostId), (D[64] = J), (D[65] = G), (D[66] = I))
          : (I = D[66]),
        D[67] !== ex.removeLabel ||
        D[68] !== k ||
        D[69] !== eS.handle ||
        D[70] !== eS.label ||
        D[71] !== es ||
        D[72] !== M ||
        D[73] !== A ||
        D[74] !== _ ||
        D[75] !== I
          ? ((w = (0, s.jsx)(ty, {
              actionsLabel: M,
              DetailsIcon: tP.A,
              detailsLabel: es,
              onDetails: A,
              restartLabel: eS.label,
              onRestart: eS.handle,
              onLogout: _,
              deleteLabel: ex.removeLabel,
              deleteTooltip: ex.removeLabel,
              deleteDisabled: k,
              onDelete: I,
            })),
            (D[67] = ex.removeLabel),
            (D[68] = k),
            (D[69] = eS.handle),
            (D[70] = eS.label),
            (D[71] = es),
            (D[72] = M),
            (D[73] = A),
            (D[74] = _),
            (D[75] = I),
            (D[76] = w))
          : (w = D[76]),
        D[77] !== el || D[78] !== P.hostId || D[79] !== J || D[80] !== Q
          ? ((E =
              J || "connected" !== Q
                ? null
                : (0, s.jsx)(l.m, {
                    content: (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.addRemoteProject.tooltip",
                      defaultMessage: "Add a remote project",
                    }),
                    children: (0, s.jsx)(N.$, {
                      "aria-label": el,
                      color: "ghost",
                      size: "toolbar",
                      uniform: !0,
                      onClick: (e) => {
                        ;(e.stopPropagation(), (0, tk.vd)({ hostId: P.hostId }))
                      },
                      children: (0, s.jsx)(tD, { className: "icon-sm" }),
                    }),
                  })),
            (D[77] = el),
            (D[78] = P.hostId),
            (D[79] = J),
            (D[80] = Q),
            (D[81] = E))
          : (E = D[81]),
        D[82] !== P.hostId ||
        D[83] !== ei ||
        D[84] !== U ||
        D[85] !== q ||
        D[86] !== T ||
        D[87] !== er ||
        D[88] !== ee ||
        D[89] !== Q
          ? ((R =
              (ee || T) && "connected" === Q
                ? (0, s.jsx)(l.m, {
                    content: T
                      ? (0, s.jsx)(x.A, {
                          id: "settings.remoteConnections.table.sshRemoteControlPairing.tooltip",
                          defaultMessage: "Control from your phone or other device",
                        })
                      : ei,
                    children: (0, s.jsx)(N.$, {
                      "aria-label": T ? er : ei,
                      color: "ghost",
                      size: "toolbar",
                      uniform: !0,
                      onClick: (e) => {
                        ;(e.stopPropagation(), T ? q(P.hostId) : U(P.hostId))
                      },
                      children: (0, s.jsx)(ta, { className: "icon-sm" }),
                    }),
                  })
                : null),
            (D[82] = P.hostId),
            (D[83] = ei),
            (D[84] = U),
            (D[85] = q),
            (D[86] = T),
            (D[87] = er),
            (D[88] = ee),
            (D[89] = Q),
            (D[90] = R))
          : (R = D[90]),
        D[91] !== w || D[92] !== E || D[93] !== R
          ? ((O = (0, s.jsxs)("div", { className: "flex items-center gap-1.5", children: [w, E, R] })),
            (D[91] = w),
            (D[92] = E),
            (D[93] = R),
            (D[94] = O))
          : (O = D[94]),
        D[95] !== P.hostId || D[96] !== Y || D[97] !== v || D[98] !== y || D[99] !== S || D[100] !== O
          ? ((L = (0, s.jsx)(tS, { displayName: Y, hostId: eM, icon: v, description: y, status: S, control: O })),
            (D[95] = P.hostId),
            (D[96] = Y),
            (D[97] = v),
            (D[98] = y),
            (D[99] = S),
            (D[100] = O),
            (D[101] = L))
          : (L = D[101]),
        L
      )
    }
    function tF(e) {
      let t,
        n,
        i,
        a,
        r = (0, o.c)(15),
        { connection: c, error: d, state: u } = e,
        g = (0, C.A)()
      if (null != u && "error" !== u) {
        let e
        return (
          r[0] !== c.hostId
            ? ((e = (0, s.jsx)("span", { className: tU, children: (0, s.jsx)(tN.r0, { hostId: c.hostId }) })),
              (r[0] = c.hostId),
              (r[1] = e))
            : (e = r[1]),
          e
        )
      }
      let h = (0, m.$24)(c) ? m.PAg : "ssh",
        f = u ?? "disconnected"
      r[2] !== d || r[3] !== g || r[4] !== h || r[5] !== f
        ? ((t = (0, tE.J)(g, { canLogin: !1, error: d, hostKind: h, state: f, surface: "connections-row" })),
          (r[2] = d),
          (r[3] = g),
          (r[4] = h),
          (r[5] = f),
          (r[6] = t))
        : (t = r[6])
      let { label: x, message: p } = t,
        v = "error" === u ? "bg-chart-red" : "bg-codex-description"
      return (
        r[7] !== v ? ((n = (0, s.jsx)(tL.m, { className: v })), (r[7] = v), (r[8] = n)) : (n = r[8]),
        r[9] !== x || r[10] !== n
          ? ((i = (0, s.jsx)("span", { "aria-label": x, className: tU, role: "img", children: n })),
            (r[9] = x),
            (r[10] = n),
            (r[11] = i))
          : (i = r[11]),
        r[12] !== p || r[13] !== i
          ? ((a = (0, s.jsx)(l.m, { content: p, children: i })), (r[12] = p), (r[13] = i), (r[14] = a))
          : (a = r[14]),
        a
      )
    }
    function tq(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        g,
        f,
        p,
        v,
        j,
        b,
        y = (0, o.c)(78),
        {
          connections: S,
          clientAuthorized: M,
          disabled: A,
          showEmptyState: _,
          emptyState: I,
          remoteControlAllowedHostIds: N,
          onEditSshConnection: E,
          onLogoutConnection: R,
          onRemoveSshConnection: O,
          onRenameRemoteControlConnection: D,
          onRequestDeleteRemoteControlConnection: P,
          onToggleConnection: k,
          onRemoteControlAllowedForHost: T,
          onAuthenticate: H,
        } = e,
        U = (0, u.gh)(V.u),
        G = (0, C.A)(),
        [F, q] = (0, h.useState)(null),
        [Z, X] = (0, h.useState)(null),
        [$, B] = (0, h.useState)(null),
        [Q, Y] = (0, h.useState)(null),
        [J, ee] = (0, h.useState)(null),
        et = J?.existingClientIds ?? null,
        es = J?.hostId ?? null,
        ei = J?.existingClientIds != null
      y[0] !== et || y[1] !== es || y[2] !== ei
        ? ((t = { existingClientIds: et, hostId: es, localRemoteControlClientId: null, waiting: ei }),
          (y[0] = et),
          (y[1] = es),
          (y[2] = ei),
          (y[3] = t))
        : (t = y[3])
      let { data: el } = (0, u._U)(eC.BW, t),
        ea = (0, W.Zj)(w.Qg),
        er = el ? (J?.hostId ?? null) : $
      y[4] !== S || y[5] !== er
        ? ((n = null == er ? null : (S.find((e) => e.hostId === er) ?? null)), (y[4] = S), (y[5] = er), (y[6] = n))
        : (n = y[6])
      let ec = n
      y[7] !== D || y[8] !== Z
        ? ((i = async (e, t) => {
            null == Z &&
              (X(e.envId),
              await (async () => {
                try {
                  ;(await D(e.envId, t), q(null))
                } catch {
                  return
                }
              })().finally(() => {
                X(null)
              }))
          }),
          (y[7] = D),
          (y[8] = Z),
          (y[9] = i))
        : (i = y[9])
      let ed = i
      y[10] !== ea
        ? ((l = (e) => {
            ;(B(null), Y({ hostId: e, startPairingAfterAllow: ea }))
          }),
          (y[10] = ea),
          (y[11] = l))
        : (l = y[11])
      let eu = l
      y[12] !== S || y[13] !== G || y[14] !== U
        ? ((a = async (e) => {
            let t = S.find((t) => t.hostId === e)
            null != t &&
              (0, m.$24)(t) &&
              (await (async function ({ connection: e, environmentId: t }) {
                let n = z.appServices.remoteControlEnvironments
                if (null != t && null != n)
                  try {
                    await n.renameIfDefault({ envId: t, name: e.displayName })
                  } catch (e) {
                    K.v.warning("wsl_remote_control_environment_auto_rename_failed", {
                      safe: {},
                      sensitive: { error: e },
                    })
                  }
              })({ connection: t, environmentId: U.get(en.AP, e)?.environmentId ?? null }))
            let n = { existingClientIds: null, hostId: e }
            ;(B(null), ee(n))
            let s = U.query.snapshot(eC.MN, e),
              o = s.getOptions().enabled
                ? await s
                    .invalidate({ exact: !0, refetchType: "none" })
                    .then(() => s.fetch())
                    .catch(t$)
                : (s.getData() ?? [])
            if (null == o) {
              ;(ee((e) => (e === n ? null : e)),
                U.get(L.Id).danger(
                  G.formatMessage({
                    id: "settings.remoteConnections.details.sshRemoteControlPairing.deviceListError",
                    defaultMessage: "Could not load devices for pairing",
                  }),
                  {
                    errorAnalytics: {
                      toastId: "settings.remoteConnections.details.sshRemoteControlPairing.deviceListError",
                    },
                  },
                ))
              return
            }
            ee((t) => (t === n ? { existingClientIds: new Set(o.map(tX)), hostId: e } : t))
          }),
          (y[12] = S),
          (y[13] = G),
          (y[14] = U),
          (y[15] = a))
        : (a = y[15])
      let em = a
      y[16] !== N || y[17] !== U || y[18] !== em
        ? ((r = (e) => {
            N.includes(e) && U.get(en.Zg, e) ? em(e) : Y({ hostId: e, startPairingAfterAllow: !0 })
          }),
          (y[16] = N),
          (y[17] = U),
          (y[18] = em),
          (y[19] = r))
        : (r = y[19])
      let eg = r
      if (
        (y[20] !== S.length || y[21] !== I || y[22] !== _
          ? ((c =
              0 === S.length && _
                ? (0, s.jsx)(e7.W, {
                    layout: "settings-row",
                    children:
                      I ??
                      (0, s.jsx)(x.A, {
                        id: "settings.remoteConnections.deviceConnections.empty",
                        defaultMessage: "No device connections found. Add a new connection to get started",
                      }),
                  })
                : null),
            (y[20] = S.length),
            (y[21] = I),
            (y[22] = _),
            (y[23] = c))
          : (c = y[23]),
        y[24] !== M ||
          y[25] !== S ||
          y[26] !== A ||
          y[27] !== F ||
          y[28] !== eu ||
          y[29] !== eg ||
          y[30] !== H ||
          y[31] !== R ||
          y[32] !== O ||
          y[33] !== P ||
          y[34] !== k ||
          y[35] !== ea ||
          y[36] !== N ||
          y[37] !== ed ||
          y[38] !== Z)
      ) {
        let e
        ;(y[40] !== M ||
        y[41] !== A ||
        y[42] !== F ||
        y[43] !== eu ||
        y[44] !== eg ||
        y[45] !== H ||
        y[46] !== R ||
        y[47] !== O ||
        y[48] !== P ||
        y[49] !== k ||
        y[50] !== ea ||
        y[51] !== N ||
        y[52] !== ed ||
        y[53] !== Z
          ? ((e = (e) =>
              "remote-control" === e.source
                ? (0, s.jsx)(
                    tM,
                    {
                      connection: e,
                      clientAuthorized: M,
                      disabled: A,
                      isEditing: F === e.envId,
                      isRenamePending: null != Z,
                      isSaving: Z === e.envId,
                      onCancelEditing: () => {
                        q(null)
                      },
                      onLogoutConnection: R,
                      onRequestDelete: P,
                      onSave: ed,
                      onShowDetails: (e) => {
                        B(e.hostId)
                      },
                      onStartEditing: () => {
                        q(e.envId)
                      },
                      onToggleConnection: k,
                    },
                    e.hostId,
                  )
                : (0, s.jsx)(
                    tG,
                    {
                      connection: e,
                      disabled: A,
                      oneToOnePairingInAppEnabled: ea,
                      onAuthenticate: H,
                      onLogoutConnection: R,
                      onManageRemoteControlDevices: (e) => {
                        if (N.includes(e)) {
                          ;(Y(null), B(e))
                          return
                        }
                        eu(e)
                      },
                      onRemove: O,
                      onShowDetails: (e) => {
                        B(e.hostId)
                      },
                      onStartRemoteControlPairing: eg,
                      onToggleConnection: k,
                    },
                    e.hostId,
                  )),
            (y[40] = M),
            (y[41] = A),
            (y[42] = F),
            (y[43] = eu),
            (y[44] = eg),
            (y[45] = H),
            (y[46] = R),
            (y[47] = O),
            (y[48] = P),
            (y[49] = k),
            (y[50] = ea),
            (y[51] = N),
            (y[52] = ed),
            (y[53] = Z),
            (y[54] = e))
          : (e = y[54]),
          (d = S.map(e)),
          (y[24] = M),
          (y[25] = S),
          (y[26] = A),
          (y[27] = F),
          (y[28] = eu),
          (y[29] = eg),
          (y[30] = H),
          (y[31] = R),
          (y[32] = O),
          (y[33] = P),
          (y[34] = k),
          (y[35] = ea),
          (y[36] = N),
          (y[37] = ed),
          (y[38] = Z),
          (y[39] = d))
      } else d = y[39]
      return (
        y[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (e) => {
              ;(B(e), ee(null))
            }),
            (y[55] = g))
          : (g = y[55]),
        y[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (e) => {
              e || (B(null), ee(null))
            }),
            (y[56] = f))
          : (f = y[56]),
        y[57] !== ec || y[58] !== A || y[59] !== eu || y[60] !== eg || y[61] !== E || y[62] !== ea || y[63] !== N
          ? ((p = (0, s.jsx)(tW, {
              connection: ec,
              editDisabled: A,
              oneToOnePairingInAppEnabled: ea,
              remoteControlAllowedHostIds: N,
              onDisableRemoteControl: g,
              onRequestRemoteControlAllow: eu,
              onStartRemoteControlPairing: eg,
              onEditSshConnection: E,
              onOpenChange: f,
            })),
            (y[57] = ec),
            (y[58] = A),
            (y[59] = eu),
            (y[60] = eg),
            (y[61] = E),
            (y[62] = ea),
            (y[63] = N),
            (y[64] = p))
          : (p = y[64]),
        y[65] !== T || y[66] !== Q || y[67] !== em
          ? ((v =
              null != Q
                ? (0, s.jsx)(t1, {
                    hostId: Q.hostId,
                    onRemoteControlAllowedForHost: T,
                    onAllowed: (e) => {
                      ;(Y(null), Q.startPairingAfterAllow ? em(e) : B(e))
                    },
                    onOpenChange: (e) => {
                      e || Y(null)
                    },
                  })
                : null),
            (y[65] = T),
            (y[66] = Q),
            (y[67] = em),
            (y[68] = v))
          : (v = y[68]),
        y[69] !== J || y[70] !== el
          ? ((j =
              J?.existingClientIds == null || el
                ? null
                : (0, s.jsx)(eo.h, {
                    hostId: J.hostId,
                    open: !0,
                    showStartSetupError: !1,
                    setupInProgress: !1,
                    step: "waiting",
                    waitingHeading: (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.details.sshRemoteControlPairing.heading",
                      defaultMessage: "Approve on your device to use this connection remotely",
                    }),
                    onOpenChange: (e) => {
                      e || ee(null)
                    },
                    onSkip: () => {
                      ee(null)
                    },
                    onStartSetup: tZ,
                  })),
            (y[69] = J),
            (y[70] = el),
            (y[71] = j))
          : (j = y[71]),
        y[72] !== c || y[73] !== d || y[74] !== p || y[75] !== v || y[76] !== j
          ? ((b = (0, s.jsxs)(s.Fragment, { children: [c, d, p, v, j] })),
            (y[72] = c),
            (y[73] = d),
            (y[74] = p),
            (y[75] = v),
            (y[76] = j),
            (y[77] = b))
          : (b = y[77]),
        b
      )
    }
    function tZ() {}
    function tX(e) {
      return e.clientId
    }
    function t$() {
      return null
    }
    function tW(e) {
      let t,
        n,
        i,
        a,
        r = (0, o.c)(20),
        {
          connection: c,
          editDisabled: d,
          oneToOnePairingInAppEnabled: u,
          remoteControlAllowedHostIds: g,
          onDisableRemoteControl: h,
          onEditSshConnection: f,
          onRequestRemoteControlAllow: x,
          onStartRemoteControlPairing: p,
          onOpenChange: v,
        } = e,
        j = (0, C.A)()
      r[0] !== j
        ? ((t = j.formatMessage({
            id: "settings.remoteConnections.editConnection",
            defaultMessage: "Edit connection",
          })),
          (r[0] = j),
          (r[1] = t))
        : (t = r[1])
      let b = t,
        y = null != c
      return (
        r[2] !== c || r[3] !== d || r[4] !== b || r[5] !== f || r[6] !== v
          ? ((n =
              null != c && (0, m.tPs)(c)
                ? (0, s.jsx)(l.m, {
                    content: b,
                    children: (0, s.jsx)(N.$, {
                      "aria-label": b,
                      color: "ghost",
                      disabled: d,
                      size: "toolbar",
                      uniform: !0,
                      onClick: () => {
                        ;(v(!1), f(c.hostId))
                      },
                      children: (0, s.jsx)(tr.A, { "aria-hidden": !0, className: "icon-sm" }),
                    }),
                  })
                : null),
            (r[2] = c),
            (r[3] = d),
            (r[4] = b),
            (r[5] = f),
            (r[6] = v),
            (r[7] = n))
          : (n = r[7]),
        r[8] !== c || r[9] !== h || r[10] !== x || r[11] !== p || r[12] !== u || r[13] !== g
          ? ((i =
              null != c
                ? (0, s.jsx)(tK, {
                    connection: c,
                    oneToOnePairingInAppEnabled: u,
                    remoteControlAllowedHostIds: g,
                    onDisableRemoteControl: h,
                    onRequestRemoteControlAllow: x,
                    onStartRemoteControlPairing: p,
                  })
                : null),
            (r[8] = c),
            (r[9] = h),
            (r[10] = x),
            (r[11] = p),
            (r[12] = u),
            (r[13] = g),
            (r[14] = i))
          : (i = r[14]),
        r[15] !== v || r[16] !== y || r[17] !== n || r[18] !== i
          ? ((a = (0, s.jsx)(eF.lG, { open: y, onOpenChange: v, headerActions: n, children: i })),
            (r[15] = v),
            (r[16] = y),
            (r[17] = n),
            (r[18] = i),
            (r[19] = a))
          : (a = r[19]),
        a
      )
    }
    function tK(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        m,
        g,
        h,
        f,
        C = (0, o.c)(50),
        {
          connection: p,
          oneToOnePairingInAppEnabled: v,
          remoteControlAllowedHostIds: j,
          onDisableRemoteControl: b,
          onRequestRemoteControlAllow: y,
          onStartRemoteControlPairing: S,
        } = e,
        { appServerVersion: M, error: A, state: _ } = (0, tl.R)(p.hostId),
        I = (0, to.mC)(),
        w = "remote-control" === p.source
      C[0] !== p.hostId || C[1] !== j
        ? ((t = j.includes(p.hostId)), (C[0] = p.hostId), (C[1] = j), (C[2] = t))
        : (t = C[2])
      let N = t,
        E = (0, u._U)(en.Zg, p.hostId),
        R = v && "connected" === _
      ;(C[3] !== p.hostId
        ? ((n = (0, s.jsx)(tc.z, { className: "icon-sm shrink-0", hostId: p.hostId })), (C[3] = p.hostId), (C[4] = n))
        : (n = C[4]),
        C[5] !== p.displayName
          ? ((i = (0, s.jsx)("span", { className: "min-w-0 break-words", children: p.displayName })),
            (C[5] = p.displayName),
            (C[6] = i))
          : (i = C[6]),
        C[7] !== n || C[8] !== i
          ? ((l = (0, s.jsx)(eF.L3, {
              children: (0, s.jsxs)("span", { className: "flex min-w-0 items-center gap-1.5", children: [n, i] }),
            })),
            (C[7] = n),
            (C[8] = i),
            (C[9] = l))
          : (l = C[9]))
      let O = w ? "pe-8" : "pe-16"
      return (
        C[10] !== O ? ((a = (0, ti.A)("text-lg leading-snug", O)), (C[10] = O), (C[11] = a)) : (a = C[11]),
        C[12] !== p || C[13] !== A || C[14] !== w || C[15] !== _
          ? ((r = (0, s.jsx)(eF.rr, {
              children: w
                ? (0, s.jsxs)(tB, {
                    children: [
                      (0, s.jsx)("span", {
                        className: "icon-2xs inline-flex shrink-0 items-center justify-center",
                        children: (0, s.jsx)(tA, { connection: p, state: _ }),
                      }),
                      (0, s.jsx)(x.A, {
                        id: "settings.remoteConnections.deviceConnections.signedInDeviceSubtitle",
                        defaultMessage: "Signed in device",
                      }),
                    ],
                  })
                : (0, s.jsx)(tQ, { connection: p, error: A, state: _ }),
            })),
            (C[12] = p),
            (C[13] = A),
            (C[14] = w),
            (C[15] = _),
            (C[16] = r))
          : (r = C[16]),
        C[17] !== l || C[18] !== a || C[19] !== r
          ? ((c = (0, s.jsx)(eq.OO, {
              children: (0, s.jsx)(eq.c7, { title: l, titleClassName: a, className: "gap-2", subtitle: r }),
            })),
            (C[17] = l),
            (C[18] = a),
            (C[19] = r),
            (C[20] = c))
          : (c = C[20]),
        C[21] !== M || C[22] !== p || C[23] !== _
          ? ((d = (0, s.jsx)(eq.OO, {
              className: "pt-0",
              children: (0, s.jsx)(t0, { connection: p, state: _, appServerVersion: M }),
            })),
            (C[21] = M),
            (C[22] = p),
            (C[23] = _),
            (C[24] = d))
          : (d = C[24]),
        C[25] === Symbol.for("react.memo_cache_sentinel") ? ((m = null), (C[25] = m)) : (m = C[25]),
        C[26] !== p ||
        C[27] !== w ||
        C[28] !== b ||
        C[29] !== S ||
        C[30] !== v ||
        C[31] !== N ||
        C[32] !== E ||
        C[33] !== R ||
        C[34] !== _
          ? ((g =
              w || (v && "connected" !== _)
                ? null
                : (0, s.jsx)(tY, {
                    connection: p,
                    showAvailabilityOnly: R && (!N || !E),
                    leadingRow: R
                      ? (0, s.jsx)(tJ, {
                          connection: p,
                          oneToOnePairingInAppEnabled: !0,
                          showConnectButton: !N,
                          onDisableRemoteControl: b,
                          onConnect: S,
                        })
                      : void 0,
                    remoteControlAllowed: N,
                    onAdd: () => S(p.hostId),
                  })),
            (C[26] = p),
            (C[27] = w),
            (C[28] = b),
            (C[29] = S),
            (C[30] = v),
            (C[31] = N),
            (C[32] = E),
            (C[33] = R),
            (C[34] = _),
            (C[35] = g))
          : (g = C[35]),
        C[36] !== p ||
        C[37] !== w ||
        C[38] !== b ||
        C[39] !== y ||
        C[40] !== v ||
        C[41] !== N ||
        C[42] !== I ||
        C[43] !== _
          ? ((h =
              w || v || !I || "connected" !== _
                ? null
                : (0, s.jsx)(eq.OO, {
                    className: "pt-0",
                    children: (0, s.jsx)(X.t, {
                      children: (0, s.jsx)(tJ, {
                        connection: p,
                        oneToOnePairingInAppEnabled: !1,
                        showConnectButton: !N,
                        onDisableRemoteControl: b,
                        onConnect: y,
                      }),
                    }),
                  })),
            (C[36] = p),
            (C[37] = w),
            (C[38] = b),
            (C[39] = y),
            (C[40] = v),
            (C[41] = N),
            (C[42] = I),
            (C[43] = _),
            (C[44] = h))
          : (h = C[44]),
        C[45] !== g || C[46] !== h || C[47] !== c || C[48] !== d
          ? ((f = (0, s.jsxs)(eq.R4, { className: "gap-2 px-6 py-5", children: [c, d, m, g, h] })),
            (C[45] = g),
            (C[46] = h),
            (C[47] = c),
            (C[48] = d),
            (C[49] = f))
          : (f = C[49]),
        f
      )
    }
    function tB(e) {
      let t,
        n = (0, o.c)(2),
        { children: i } = e
      return (
        n[0] !== i
          ? ((t = (0, s.jsx)("span", {
              className:
                "inline-flex h-5 items-center gap-1 rounded-full bg-text/10 ps-0.75 pe-2 text-xs font-medium text-default",
              children: i,
            })),
            (n[0] = i),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function tQ(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c = (0, o.c)(16),
        { connection: d, error: u, state: g } = e
      c[0] !== d ? ((t = (0, m.$24)(d)), (c[0] = d), (c[1] = t)) : (t = c[1])
      let h = t
      ;(c[2] !== d || c[3] !== u || c[4] !== g
        ? ((n = (0, s.jsx)(tF, { connection: d, error: u, state: g })), (c[2] = d), (c[3] = u), (c[4] = g), (c[5] = n))
        : (n = c[5]),
        c[6] !== h
          ? ((i = h
              ? (0, s.jsx)(x.A, {
                  id: "settings.remoteConnections.deviceConnections.wslSubtitle",
                  defaultMessage: "WSL",
                })
              : (0, s.jsx)(x.A, {
                  id: "settings.remoteConnections.deviceConnections.sshSubtitle",
                  defaultMessage: "SSH",
                })),
            (c[6] = h),
            (c[7] = i))
          : (i = c[7]),
        c[8] !== n || c[9] !== i
          ? ((l = (0, s.jsxs)(tB, { children: [n, i] })), (c[8] = n), (c[9] = i), (c[10] = l))
          : (l = c[10]))
      let f = l
      return h
        ? f
        : (c[11] !== d.hostId
            ? ((a = (0, s.jsx)(tV, { hostId: d.hostId })), (c[11] = d.hostId), (c[12] = a))
            : (a = c[12]),
          c[13] !== f || c[14] !== a
            ? ((r = (0, s.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-1.5", children: [f, a] })),
              (c[13] = f),
              (c[14] = a),
              (c[15] = r))
            : (r = c[15]),
          r)
    }
    function tY(e) {
      let t,
        n,
        i,
        r,
        c,
        d,
        m,
        g = (0, o.c)(27),
        { connection: h, leadingRow: f, remoteControlAllowed: p, showAvailabilityOnly: v, onAdd: j } = e,
        b = (0, u.gh)(V.u),
        y = (0, C.A)()
      g[0] !== y
        ? ((t = y.formatMessage({ id: "settings.remoteConnections.refresh", defaultMessage: "Refresh" })),
          (g[0] = y),
          (g[1] = t))
        : (t = g[1])
      let S = t,
        M = (0, u._U)(eC.MN, h.hostId)
      g[2] !== h.hostId || g[3] !== b.query
        ? ((n = b.query.snapshot(eC.MN, h.hostId)), (g[2] = h.hostId), (g[3] = b.query), (g[4] = n))
        : (n = g[4])
      let A = n,
        _ = M.data,
        I = (_?.length ?? 0) > 0
      return (
        g[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.remoteControlClients.devices.title.ssh",
              defaultMessage: "Devices that can control this connection",
            })),
            (g[5] = i))
          : (i = g[5]),
        g[6] !== I || g[7] !== j || g[8] !== S || g[9] !== p || g[10] !== M || g[11] !== v
          ? ((r = v
              ? null
              : (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(l.m, {
                      content: S,
                      children: (0, s.jsx)(N.$, {
                        "aria-label": S,
                        color: "ghost",
                        size: "toolbar",
                        uniform: !0,
                        disabled: M.isFetching,
                        onClick: () => {
                          M.refetch()
                        },
                        children: (0, s.jsx)(E.I, { "aria-hidden": !1, asset: a.S }),
                      }),
                    }),
                    p && I
                      ? (0, s.jsx)(N.$, {
                          size: "toolbar",
                          onClick: j,
                          children: (0, s.jsx)(x.A, {
                            id: "settings.remoteConnections.add.short",
                            defaultMessage: "Add",
                          }),
                        })
                      : null,
                  ],
                })),
            (g[6] = I),
            (g[7] = j),
            (g[8] = S),
            (g[9] = p),
            (g[10] = M),
            (g[11] = v),
            (g[12] = r))
          : (r = g[12]),
        g[13] !== r ? ((c = (0, s.jsx)(F.X.Header, { title: i, actions: r })), (g[13] = r), (g[14] = c)) : (c = g[14]),
        g[15] !== I ||
        g[16] !== f ||
        g[17] !== j ||
        g[18] !== p ||
        g[19] !== _ ||
        g[20] !== M ||
        g[21] !== A ||
        g[22] !== v
          ? ((d = (0, s.jsx)(F.X.Content, {
              children: v
                ? (0, s.jsx)(X.t, { children: f })
                : I && null != _
                  ? (0, s.jsx)(e_, {
                      clients: _,
                      leadingRow: f,
                      scrollAfterThreeRows: !0,
                      onRevoked: (e) => {
                        ;(A.setData((t) => t?.filter((t) => t.clientId !== e)), A.invalidate())
                      },
                    })
                  : (0, s.jsxs)(X.t, {
                      children: [
                        f,
                        M.isLoading
                          ? (0, s.jsxs)("div", {
                              className:
                                "flex min-h-[62px] items-center justify-center gap-2 px-4 text-sm text-secondary",
                              children: [
                                (0, s.jsx)(er.y, { className: "icon-xs" }),
                                (0, s.jsx)(x.A, {
                                  id: "settings.remoteConnections.remoteControlClients.loading",
                                  defaultMessage: "Loading device list",
                                }),
                              ],
                            })
                          : M.isError
                            ? (0, s.jsx)(R.A, {
                                spacing: "compact",
                                title: (0, s.jsx)(x.A, {
                                  id: "settings.remoteConnections.remoteControlClients.loadError.title",
                                  defaultMessage: "Couldn\u2019t load device list",
                                }),
                                description: (0, s.jsx)(x.A, {
                                  id: "settings.remoteConnections.remoteControlClients.loadError.generic",
                                  defaultMessage: "Retry to load devices that can control this computer",
                                }),
                                actions: (0, s.jsx)(N.$, {
                                  color: "secondary",
                                  size: "toolbar",
                                  loading: M.isFetching,
                                  onClick: () => {
                                    M.refetch()
                                  },
                                  children: (0, s.jsx)(x.A, {
                                    id: "settings.remoteConnections.remoteControlClients.loadError.retry",
                                    defaultMessage: "Retry",
                                  }),
                                }),
                              })
                            : (0, s.jsx)(R.A, {
                                spacing: "compact",
                                title: null,
                                description: (0, s.jsx)(x.A, {
                                  id: "settings.remoteConnections.remoteControlClients.empty.ssh",
                                  defaultMessage: "Add a device to control this connection remotely",
                                }),
                                illustration: (0, s.jsx)(ta, { className: "h-6 w-auto text-default" }),
                                actions: p
                                  ? (0, s.jsx)(N.$, {
                                      size: "toolbar",
                                      onClick: j,
                                      children: (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.add.short",
                                        defaultMessage: "Add",
                                      }),
                                    })
                                  : null,
                              }),
                      ],
                    }),
            })),
            (g[15] = I),
            (g[16] = f),
            (g[17] = j),
            (g[18] = p),
            (g[19] = _),
            (g[20] = M),
            (g[21] = A),
            (g[22] = v),
            (g[23] = d))
          : (d = g[23]),
        g[24] !== c || g[25] !== d
          ? ((m = (0, s.jsx)(eq.OO, { className: "pt-0", children: (0, s.jsxs)(F.X, { children: [c, d] }) })),
            (g[24] = c),
            (g[25] = d),
            (g[26] = m))
          : (m = g[26]),
        m
      )
    }
    function tJ(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c = (0, o.c)(25),
        {
          connection: d,
          oneToOnePairingInAppEnabled: m,
          showConnectButton: g,
          onDisableRemoteControl: h,
          onConnect: f,
        } = e,
        p = (0, u.gh)(V.u),
        v = (0, C.A)(),
        j = (0, u._U)(en.Zg, d.hostId)
      c[0] !== d.hostId ? ((t = { hostId: d.hostId }), (c[0] = d.hostId), (c[1] = t)) : (t = c[1])
      let b = eO(t)
      c[2] !== v || c[3] !== p || c[4] !== b
        ? ((n = async (e) => {
            try {
              await b.mutateAsync(e)
            } catch (e) {
              if ((0, ew.l)(p, e)) return
              p.get(L.Id).danger(
                v.formatMessage({
                  id: "settings.remoteConnections.details.availableFromSignedInDevicesUpdateError",
                  defaultMessage: "Couldn\u2019t update signed-in device availability",
                }),
                {
                  errorAnalytics: {
                    toastId: "settings.remoteConnections.details.availableFromSignedInDevicesUpdateError",
                  },
                },
              )
            }
          }),
          (c[2] = v),
          (c[3] = p),
          (c[4] = b),
          (c[5] = n))
        : (n = c[5])
      let y = n
      return (
        c[6] !== m || c[7] !== g
          ? ((i = m
              ? (0, s.jsx)(x.A, {
                  id: "settings.remoteConnections.details.allowConnections",
                  defaultMessage: "Allow connections",
                })
              : g
                ? (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.details.controlFromPhoneOrOtherDevice",
                    defaultMessage: "Control from phone or other device",
                  })
                : (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.details.availableFromSignedInDevices",
                    defaultMessage: "Available from signed-in devices",
                  })),
            (c[6] = m),
            (c[7] = g),
            (c[8] = i))
          : (i = c[8]),
        c[9] !== m
          ? ((l = m
              ? void 0
              : (0, s.jsx)(x.A, {
                  id: "settings.remoteConnections.details.availableFromSignedInDevicesDescription",
                  defaultMessage: "Allow ChatGPT apps signed into your account to use this device",
                })),
            (c[9] = m),
            (c[10] = l))
          : (l = c[10]),
        c[11] !== d.hostId ||
        c[12] !== y ||
        c[13] !== v ||
        c[14] !== f ||
        c[15] !== h ||
        c[16] !== m ||
        c[17] !== j ||
        c[18] !== b ||
        c[19] !== g
          ? ((a = g
              ? (0, s.jsx)(N.$, {
                  color: "secondary",
                  size: "toolbar",
                  onClick: () => f(d.hostId),
                  children: (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.details.availableFromSignedInDevicesConnect",
                    defaultMessage: "Connect",
                  }),
                })
              : (0, s.jsx)(ec.l, {
                  checked: j,
                  disabled: b.isPending,
                  onChange: (e) => {
                    ;(e || h(d.hostId), y(e))
                  },
                  ariaLabel: m
                    ? v.formatMessage({
                        id: "settings.remoteConnections.details.allowConnections",
                        defaultMessage: "Allow connections",
                      })
                    : v.formatMessage({
                        id: "settings.remoteConnections.details.availableFromSignedInDevices",
                        defaultMessage: "Available from signed-in devices",
                      }),
                })),
            (c[11] = d.hostId),
            (c[12] = y),
            (c[13] = v),
            (c[14] = f),
            (c[15] = h),
            (c[16] = m),
            (c[17] = j),
            (c[18] = b),
            (c[19] = g),
            (c[20] = a))
          : (a = c[20]),
        c[21] !== i || c[22] !== l || c[23] !== a
          ? ((r = (0, s.jsx)(ep.ic, { label: i, description: l, control: a })),
            (c[21] = i),
            (c[22] = l),
            (c[23] = a),
            (c[24] = r))
          : (r = c[24]),
        r
      )
    }
    function t1(e) {
      let t,
        n,
        i,
        l,
        a = (0, o.c)(16),
        { hostId: r, onRemoteControlAllowedForHost: c, onAllowed: d, onOpenChange: m } = e,
        g = (0, u.gh)(V.u),
        f = (0, C.A)(),
        [x, p] = (0, h.useState)(!1)
      a[0] !== r ? ((t = { hostId: r }), (a[0] = r), (a[1] = t)) : (t = a[1])
      let v = eO(t)
      a[2] !== x || a[3] !== r || a[4] !== f || a[5] !== d || a[6] !== c || a[7] !== g || a[8] !== v
        ? ((n = async () => {
            if (!x) {
              p(!0)
              try {
                ;(await c(r), await v.mutateAsync(!0))
              } catch (e) {
                if ((p(!1), (0, ew.l)(g, e))) return
                g.get(L.Id).danger(
                  f.formatMessage({
                    id: "settings.remoteConnections.details.availableFromSignedInDevicesUpdateError",
                    defaultMessage: "Couldn\u2019t update signed-in device availability",
                  }),
                  {
                    errorAnalytics: {
                      toastId: "settings.remoteConnections.details.availableFromSignedInDevicesUpdateError",
                    },
                  },
                )
                return
              }
              d(r)
            }
          }),
          (a[2] = x),
          (a[3] = r),
          (a[4] = f),
          (a[5] = d),
          (a[6] = c),
          (a[7] = g),
          (a[8] = v),
          (a[9] = n))
        : (n = a[9])
      let j = n
      return (
        a[10] !== j
          ? ((i = () => {
              j()
            }),
            (a[10] = j),
            (a[11] = i))
          : (i = a[11]),
        a[12] !== x || a[13] !== m || a[14] !== i
          ? ((l = (0, s.jsx)(tw, { allowing: x, open: !0, onAllow: i, onOpenChange: m })),
            (a[12] = x),
            (a[13] = m),
            (a[14] = i),
            (a[15] = l))
          : (l = a[15]),
        l
      )
    }
    function t0(e) {
      let t,
        n,
        i,
        l = (0, o.c)(15),
        { appServerVersion: a, connection: r, state: c } = e,
        d = (0, u.gh)(V.u),
        g = (0, C.A)()
      if (l[0] !== a || l[1] !== r || l[2] !== g || l[3] !== d || l[4] !== c) {
        let e,
          o,
          i = (function (e, t, n) {
            if ("remote-control" === e.source) {
              var o
              let t,
                n = e.hostName || "\u2014",
                i = (t = [(o = e).os, o.arch].filter((e) => e.trim().length > 0)).length > 0 ? t.join(" / ") : "\u2014",
                l = e.appServerVersion || "\u2014"
              return [
                {
                  copyValue: e.hostName || null,
                  id: "host",
                  label: (0, s.jsx)(x.A, {
                    id: "settings.remoteControlConnections.details.host",
                    defaultMessage: "Host",
                  }),
                  value: n,
                },
                {
                  copyValue: "\u2014" === i ? null : i,
                  id: "platform",
                  label: (0, s.jsx)(x.A, {
                    id: "settings.remoteControlConnections.details.platform",
                    defaultMessage: "OS / arch",
                  }),
                  value: i,
                },
                {
                  copyValue: e.appServerVersion || null,
                  id: "version",
                  label: (0, s.jsx)(x.A, {
                    id: "settings.remoteControlConnections.details.version",
                    defaultMessage: "Version",
                  }),
                  value: l,
                },
                {
                  copyValue: e.lastSeenAt,
                  id: "lastSeen",
                  label: (0, s.jsx)(x.A, {
                    id: "settings.remoteControlConnections.details.lastSeen",
                    defaultMessage: "Last seen",
                  }),
                  value: null == e.lastSeenAt ? "\u2014" : (0, s.jsx)(ex.A, { dateString: e.lastSeenAt }),
                },
              ]
            }
            if ((0, m.$24)(e)) {
              let o = [
                  {
                    copyValue: e.distro,
                    id: "distro",
                    label: (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.details.wslDistro",
                      defaultMessage: "Distro",
                    }),
                    value: e.distro,
                  },
                ],
                i = n?.trim()
              return (
                "connected" === t &&
                  null != i &&
                  i.length > 0 &&
                  o.push({
                    copyValue: i,
                    id: "version",
                    label: (0, s.jsx)(x.A, {
                      id: "settings.remoteConnections.details.version",
                      defaultMessage: "Version",
                    }),
                    value: i,
                  }),
                o
              )
            }
            let i = [],
              l = e.sshAlias?.trim()
            ;("discovered" === e.source &&
              l &&
              i.push({
                copyValue: l,
                id: "alias",
                label: (0, s.jsx)(x.A, { id: "settings.remoteConnections.details.alias", defaultMessage: "Alias" }),
                value: l,
              }),
              i.push(
                {
                  copyValue: e.sshHost,
                  id: "host",
                  label: (0, s.jsx)(x.A, { id: "settings.remoteConnections.details.host", defaultMessage: "Host" }),
                  value: e.sshHost,
                },
                {
                  copyValue: null == e.sshPort ? null : String(e.sshPort),
                  id: "port",
                  label: (0, s.jsx)(x.A, { id: "settings.remoteConnections.details.port", defaultMessage: "Port" }),
                  value: null == e.sshPort ? "\u2014" : String(e.sshPort),
                },
                {
                  copyValue: e.identity,
                  id: "identity",
                  label: (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.details.identity",
                    defaultMessage: "Identity",
                  }),
                  value: e.identity ?? "\u2014",
                },
              ))
            let a = n?.trim()
            return (
              "connected" === t &&
                null != a &&
                a.length > 0 &&
                i.push({
                  copyValue: a,
                  id: "version",
                  label: (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.details.version",
                    defaultMessage: "Version",
                  }),
                  value: a,
                }),
              i
            )
          })(r, c, a)
        l[7] !== g || l[8] !== d
          ? ((e = (e, t) => {
              ;(0, td.lW)(e, t).then((e) => {
                e &&
                  d
                    .get(L.Id)
                    .info(
                      g.formatMessage({
                        id: "settings.remoteConnections.details.copySuccess",
                        defaultMessage: "Copied to clipboard",
                      }),
                    )
              })
            }),
            (l[7] = g),
            (l[8] = d),
            (l[9] = e))
          : (e = l[9])
        let u = e
        ;((t = "overflow-hidden rounded-xl border border-default"),
          l[10] !== u
            ? ((o = (e) => {
                let t = e.copyValue,
                  n = "string" == typeof e.value ? (0, s.jsx)(tu, { value: e.value }) : e.value
                return (0, s.jsxs)(
                  "div",
                  {
                    className:
                      "flex min-h-9 items-center justify-between gap-3 border-t border-default px-3 py-2 first:border-t-0",
                    children: [
                      (0, s.jsx)("div", { className: "shrink-0 text-sm text-secondary", children: e.label }),
                      (0, s.jsx)("div", {
                        className: "max-w-[80%] min-w-0 text-end text-sm text-default",
                        children:
                          null == t
                            ? n
                            : (0, s.jsx)(N.$, {
                                className: "max-w-full min-w-0 text-end",
                                color: "ghostMuted",
                                size: "inline",
                                onClick: (e) => {
                                  u(t, e)
                                },
                                children: n,
                              }),
                      }),
                    ],
                  },
                  e.id,
                )
              }),
              (l[10] = u),
              (l[11] = o))
            : (o = l[11]),
          (n = i.map(o)),
          (l[0] = a),
          (l[1] = r),
          (l[2] = g),
          (l[3] = d),
          (l[4] = c),
          (l[5] = t),
          (l[6] = n))
      } else ((t = l[5]), (n = l[6]))
      return (
        l[12] !== t || l[13] !== n
          ? ((i = (0, s.jsx)("div", { className: t, children: n })), (l[12] = t), (l[13] = n), (l[14] = i))
          : (i = l[14]),
        i
      )
    }
    var t2 = n("jPTz"),
      t3 = n.p + "assets/remote-control-authorization-dialog-artwork.d38f97710e.png",
      t4 = n("DEpn")
    let t5 = (0, f.YK)({
        devicesTitle: {
          id: "settings.remoteConnections.accessOtherDevices.header.title",
          defaultMessage: "Devices you can control from this Mac",
        },
        authorizationTitle: {
          id: "settings.remoteConnections.authorizationDialog.heading",
          defaultMessage: "Control other devices from this Mac",
        },
        authorizationDescription: {
          id: "settings.remoteConnections.authorizationDialog.description",
          defaultMessage: "Authorize this Mac to control other devices signed in to your ChatGPT account",
        },
      }),
      t6 = (0, f.YK)({
        devicesTitle: {
          id: "settings.remoteConnections.accessOtherDevices.header.title.windows",
          defaultMessage: "Devices you can control from this PC",
        },
        authorizationTitle: {
          id: "settings.remoteConnections.authorizationDialog.heading.windows",
          defaultMessage: "Control other devices from this PC",
        },
        authorizationDescription: {
          id: "settings.remoteConnections.authorizationDialog.description.windows",
          defaultMessage: "Authorize this PC to control other devices signed in to your ChatGPT account",
        },
      })
    function t8(e) {
      return "macOS" === e ? t5 : t6
    }
    function t7(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        u,
        m,
        g,
        h = (0, o.c)(23),
        { authorizing: f, open: C, onAuthorize: p, onOpenChange: v } = e,
        { platform: j } = (0, D.V)()
      h[0] !== j ? ((t = t8(j)), (h[0] = j), (h[1] = t)) : (t = h[1])
      let b = t
      return (
        h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = { "aria-describedby": void 0 }), (h[2] = n))
          : (n = h[2]),
        h[3] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, s.jsx)(t9, {})), (h[3] = i)) : (i = h[3]),
        h[4] !== b.authorizationTitle
          ? ((l = (0, s.jsx)(eF.L3, {
              className: "heading-dialog font-semibold",
              children: (0, s.jsx)(x.A, { ...b.authorizationTitle }),
            })),
            (h[4] = b.authorizationTitle),
            (h[5] = l))
          : (l = h[5]),
        h[6] !== b.authorizationDescription
          ? ((a = (0, s.jsx)("div", {
              className: "text-base leading-normal tracking-normal text-codex-description",
              children: (0, s.jsx)(x.A, { ...b.authorizationDescription }),
            })),
            (h[6] = b.authorizationDescription),
            (h[7] = a))
          : (a = h[7]),
        h[8] !== l || h[9] !== a
          ? ((r = (0, s.jsxs)("div", { className: "flex flex-col gap-2 text-center", children: [l, a] })),
            (h[8] = l),
            (h[9] = a),
            (h[10] = r))
          : (r = h[10]),
        h[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(t4.hD, { variant: "dialog" })), (h[11] = c))
          : (c = h[11]),
        h[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.authorizationDialog.authorize",
              defaultMessage: "Authorize on chatgpt.com",
            })),
            (h[12] = d))
          : (d = h[12]),
        h[13] !== f || h[14] !== p
          ? ((u = (0, s.jsx)(N.$, { size: "large", loading: f, onClick: p, children: d })),
            (h[13] = f),
            (h[14] = p),
            (h[15] = u))
          : (u = h[15]),
        h[16] !== r || h[17] !== u
          ? ((m = (0, s.jsxs)("div", {
              className: "pointer-events-auto flex flex-col overflow-hidden",
              children: [
                i,
                (0, s.jsxs)("div", { className: "flex flex-col items-center gap-6 px-8 py-6", children: [r, c, u] }),
              ],
            })),
            (h[16] = r),
            (h[17] = u),
            (h[18] = m))
          : (m = h[18]),
        h[19] !== v || h[20] !== C || h[21] !== m
          ? ((g = (0, s.jsx)(eF.lG, {
              open: C,
              onOpenChange: v,
              contentProps: n,
              contentClassName: "w-[460px]",
              size: "feature",
              children: m,
            })),
            (h[19] = v),
            (h[20] = C),
            (h[21] = m),
            (h[22] = g))
          : (g = h[22]),
        g
      )
    }
    function t9() {
      let e,
        t = (0, o.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("div", {
              className: "relative h-[214px] overflow-hidden",
              children: (0, s.jsx)("img", {
                alt: "",
                "aria-hidden": !0,
                className: "h-full w-full object-cover",
                src: t3,
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    var ne = n("eShZ")
    function nt(e) {
      let t,
        n,
        i,
        a,
        r,
        c,
        d,
        u,
        m,
        g,
        h,
        f,
        p,
        v = (0, o.c)(32),
        {
          connections: j,
          refreshing: b,
          isSaving: y,
          open: S,
          onOpenChange: M,
          onRefresh: A,
          onSave: _,
          onToggleConnection: I,
          selectedEnvIds: w,
        } = e,
        R = (0, C.A)()
      v[0] !== _
        ? ((t = (e) => {
            ;(e.preventDefault(), _())
          }),
          (v[0] = _),
          (v[1] = t))
        : (t = v[1])
      let O = t
      ;(v[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, s.jsx)(x.A, {
            id: "settings.remoteConnections.remoteControlDiscoveryDialog.empty",
            defaultMessage: "No signed-in devices available",
          })),
          (v[2] = n))
        : (n = v[2]),
        v[3] !== R
          ? ((i = R.formatMessage({
              id: "settings.remoteConnections.remoteControlDiscoveryDialog.refresh",
              defaultMessage: "Refresh",
            })),
            (v[3] = R),
            (v[4] = i))
          : (i = v[4]))
      let L = b || y
      ;(v[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)("span", {
            className: "inline-flex shrink-0",
            children: (0, s.jsx)(E.I, { "aria-hidden": !1, asset: e8.p }),
          })),
          (v[5] = a))
        : (a = v[5]),
        v[6] !== A || v[7] !== b || v[8] !== i || v[9] !== L
          ? ((r = (0, s.jsx)(N.$, {
              "aria-label": i,
              color: "ghost",
              size: "icon",
              disabled: L,
              loading: b,
              onClick: A,
              children: a,
            })),
            (v[6] = A),
            (v[7] = b),
            (v[8] = i),
            (v[9] = L),
            (v[10] = r))
          : (r = v[10]),
        v[11] === Symbol.for("react.memo_cache_sentinel") ? ((c = (0, s.jsx)(no, {})), (v[11] = c)) : (c = v[11]),
        v[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(l.m, {
              interactive: !0,
              side: "top",
              content: c,
              children: (0, s.jsx)(l.m.TriggerDecorator, {
                unstyled: !0,
                className: "min-w-0 flex-1 text-start text-sm",
                children: (0, s.jsx)("span", {
                  className: "min-w-0 whitespace-normal",
                  children: (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.remoteControlDiscoveryDialog.missingDevice",
                    defaultMessage: "Don\u2019t see your device here?",
                  }),
                }),
              }),
            })),
            (v[12] = d))
          : (d = v[12]))
      let D = 0 === j.length || y
      return (
        v[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.remoteControlDiscoveryDialog.save",
              defaultMessage: "Add",
            })),
            (v[13] = u))
          : (u = v[13]),
        v[14] !== D
          ? ((m = (0, s.jsx)(N.$, { type: "submit", size: "large", disabled: D, children: u })),
            (v[14] = D),
            (v[15] = m))
          : (m = v[15]),
        v[16] !== m || v[17] !== r
          ? ((g = (0, s.jsxs)("div", { className: "flex items-center gap-3", children: [r, d, m] })),
            (v[16] = m),
            (v[17] = r),
            (v[18] = g))
          : (g = v[18]),
        v[19] !== j || v[20] !== R || v[21] !== y || v[22] !== I || v[23] !== w
          ? ((h =
              0 === j.length
                ? null
                : j.map((e) => {
                    let t = w.includes(e.envId)
                    return (0, s.jsx)(
                      "div",
                      {
                        role: "presentation",
                        className: y ? "cursor-not-allowed" : "cursor-interaction",
                        onClick: y
                          ? void 0
                          : () => {
                              I(e.envId)
                            },
                        children: (0, s.jsx)(ep.ic, {
                          icon: eM(e),
                          label: e.displayName,
                          description: (0, s.jsx)(ns, { connection: e }),
                          control: (0, s.jsx)("div", {
                            className: "relative flex items-center",
                            role: "presentation",
                            onClick: nn,
                            children: (0, s.jsx)(eG.S, {
                              "aria-label": R.formatMessage(
                                {
                                  id: "settings.remoteConnections.remoteControlDiscoveryDialog.toggleSelection",
                                  defaultMessage: "Select {connectionName}",
                                },
                                { connectionName: e.displayName },
                              ),
                              checked: t,
                              disabled: y,
                              onCheckedChange: () => {
                                I(e.envId)
                              },
                            }),
                          }),
                        }),
                      },
                      e.envId,
                    )
                  })),
            (v[19] = j),
            (v[20] = R),
            (v[21] = y),
            (v[22] = I),
            (v[23] = w),
            (v[24] = h))
          : (h = v[24]),
        v[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)(x.A, {
              id: "settings.remoteConnections.remoteControlDiscoveryDialog.title",
              defaultMessage: "Add device",
            })),
            (v[25] = f))
          : (f = v[25]),
        v[26] !== O || v[27] !== M || v[28] !== S || v[29] !== g || v[30] !== h
          ? ((p = (0, s.jsx)(e9, {
              emptyState: n,
              footer: g,
              list: h,
              open: S,
              title: f,
              onOpenChange: M,
              onSubmit: O,
            })),
            (v[26] = O),
            (v[27] = M),
            (v[28] = S),
            (v[29] = g),
            (v[30] = h),
            (v[31] = p))
          : (p = v[31]),
        p
      )
    }
    function nn(e) {
      e.stopPropagation()
    }
    function ns(e) {
      let t,
        n,
        i,
        l = (0, o.c)(8),
        { connection: a } = e,
        r = a.online ? "block size-2 rounded-full bg-chart-green" : "block size-2 rounded-full bg-codex-description"
      return (
        l[0] !== r ? ((t = (0, s.jsx)("span", { className: r })), (l[0] = r), (l[1] = t)) : (t = l[1]),
        l[2] !== a.lastSeenAt || l[3] !== a.online
          ? ((n = a.online
              ? (0, s.jsx)(x.A, {
                  id: "settings.remoteConnections.remoteControlDiscoveryDialog.online",
                  defaultMessage: "Online",
                })
              : null != a.lastSeenAt
                ? (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.remoteControlDiscoveryDialog.lastUsed",
                    defaultMessage: "Last used {date}",
                    values: { date: (0, s.jsx)(ex.A, { dateString: a.lastSeenAt }, "last-used-at") },
                  })
                : (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.remoteControlDiscoveryDialog.offline",
                    defaultMessage: "Offline",
                  })),
            (l[2] = a.lastSeenAt),
            (l[3] = a.online),
            (l[4] = n))
          : (n = l[4]),
        l[5] !== t || l[6] !== n
          ? ((i = (0, s.jsxs)("div", { className: "flex items-center gap-2", children: [t, n] })),
            (l[5] = t),
            (l[6] = n),
            (l[7] = i))
          : (i = l[7]),
        i
      )
    }
    function no() {
      let e,
        t,
        n,
        i,
        l = (0, o.c)(5),
        { platform: a } = (0, D.V)()
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("li", {
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.openApp",
                defaultMessage: "Go to the ChatGPT app on your device",
              }),
            })),
            (t = (0, s.jsx)("li", {
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.openConnections",
                defaultMessage: "Open Connections tab",
              }),
            })),
            (l[0] = e),
            (l[1] = t))
          : ((e = l[0]), (t = l[1])),
        l[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsxs)("ol", {
              className: "list-decimal space-y-0 ps-4",
              children: [
                e,
                t,
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.clickSetup",
                    defaultMessage: "Click \u201C{setupLabel}\u201D to make your device discoverable",
                    values: {
                      setupLabel: (0, s.jsx)("strong", {
                        children: (0, s.jsx)(x.A, {
                          id: "settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.setupLabel",
                          defaultMessage: "Set up",
                        }),
                      }),
                    },
                  }),
                }),
              ],
            })),
            (l[2] = n))
          : (n = l[2]),
        l[3] !== a
          ? ((i = (0, s.jsxs)("div", {
              className: "space-y-4 text-start",
              children: [
                n,
                (0, s.jsx)("div", {
                  children: (0, s.jsx)(x.A, {
                    id: "settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.enableHost",
                    defaultMessage: "Or turn on {settingLabel} if the device is already set up",
                    values: {
                      settingLabel: (0, s.jsx)("strong", {
                        children:
                          "macOS" !== a
                            ? (0, s.jsx)(x.A, {
                                id: "settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.settingLabel.windows",
                                defaultMessage: "Allow this PC to be discovered and controlled",
                              })
                            : (0, s.jsx)(x.A, {
                                id: "settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.settingLabel",
                                defaultMessage: "Allow this Mac to be discovered and controlled",
                              }),
                      }),
                    },
                  }),
                }),
              ],
            })),
            (l[3] = a),
            (l[4] = i))
          : (i = l[4]),
        i
      )
    }
    var ni = n("uodG")
    function nl(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        u,
        m,
        g,
        h,
        f = (0, o.c)(27),
        { connection: C, open: p, isDeleting: v, onOpenChange: j, onConfirm: b } = e
      f[0] !== b
        ? ((t = (e) => {
            ;(e.preventDefault(), b())
          }),
          (f[0] = b),
          (f[1] = t))
        : (t = f[1])
      let y = t,
        S = C?.displayName ?? ""
      return (
        f[2] !== S
          ? ((n = (0, s.jsx)(eF.L3, {
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteControlConnections.deleteDialog.title",
                defaultMessage: "Delete {connectionName}?",
                values: { connectionName: S },
              }),
            })),
            (f[2] = S),
            (f[3] = n))
          : (n = f[3]),
        f[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)(eF.rr, {
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteControlConnections.deleteDialog.subtitle",
                defaultMessage:
                  "This removes the environment and its remote control chats from ChatGPT. This cannot be undone.",
              }),
            })),
            (f[4] = i))
          : (i = f[4]),
        f[5] !== n
          ? ((l = (0, s.jsx)(eq.OO, { children: (0, s.jsx)(eq.c7, { title: n, subtitle: i }) })),
            (f[5] = n),
            (f[6] = l))
          : (l = f[6]),
        f[7] !== j ? ((a = () => j(!1)), (f[7] = j), (f[8] = a)) : (a = f[8]),
        f[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(x.A, {
              id: "settings.remoteControlConnections.deleteDialog.cancel",
              defaultMessage: "Cancel",
            })),
            (f[9] = r))
          : (r = f[9]),
        f[10] !== v || f[11] !== a
          ? ((c = (0, s.jsx)(N.$, { color: "ghost", disabled: v, type: "button", onClick: a, children: r })),
            (f[10] = v),
            (f[11] = a),
            (f[12] = c))
          : (c = f[12]),
        f[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(x.A, {
              id: "settings.remoteControlConnections.deleteDialog.confirm",
              defaultMessage: "Delete",
            })),
            (f[13] = d))
          : (d = f[13]),
        f[14] !== v
          ? ((u = (0, s.jsx)(N.$, { color: "danger", loading: v, type: "submit", children: d })),
            (f[14] = v),
            (f[15] = u))
          : (u = f[15]),
        f[16] !== u || f[17] !== c
          ? ((m = (0, s.jsx)(eq.OO, { children: (0, s.jsxs)(eq.Es, { children: [c, u] }) })),
            (f[16] = u),
            (f[17] = c),
            (f[18] = m))
          : (m = f[18]),
        f[19] !== y || f[20] !== m || f[21] !== l
          ? ((g = (0, s.jsxs)(eq.R4, { as: "form", onSubmit: y, children: [l, m] })),
            (f[19] = y),
            (f[20] = m),
            (f[21] = l),
            (f[22] = g))
          : (g = f[22]),
        f[23] !== j || f[24] !== p || f[25] !== g
          ? ((h = (0, s.jsx)(eF.lG, { open: p, onOpenChange: j, size: "compact", children: g })),
            (f[23] = j),
            (f[24] = p),
            (f[25] = g),
            (f[26] = h))
          : (h = f[26]),
        h
      )
    }
    var na = n("ZtSy")
    function nr(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c,
        d,
        u,
        m,
        g,
        f,
        C,
        p,
        v,
        j,
        b,
        y = (0, o.c)(29),
        { isPairingCodeDisabled: S, onOpenChange: M, onPairingCodeEntered: A, open: _ } = e,
        [I, w] = (0, h.useState)("")
      y[0] !== S || y[1] !== A
        ? ((t = (e) => {
            var t
            ;(w(e), 8 !== e.length || S || A(((t = e), `${t.slice(0, 4)}-${t.slice(4)}`)))
          }),
          (y[0] = S),
          (y[1] = A),
          (y[2] = t))
        : (t = y[2])
      let N = t
      y[3] !== N || y[4] !== I
        ? ((n = (e) => {
            ;(e.preventDefault(), N(I))
          }),
          (y[3] = N),
          (y[4] = I),
          (y[5] = n))
        : (n = y[5])
      let E = n
      return (
        y[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)(eF.L3, {
              className: "sr-only",
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.manualPairingDialog.title",
                defaultMessage: "Add a device",
              }),
            })),
            (y[6] = i))
          : (i = y[6]),
        y[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)("div", {
              className: "relative h-[214px] overflow-hidden",
              children: (0, s.jsx)("img", {
                className: "h-full w-full object-cover",
                alt: "",
                "aria-hidden": !0,
                src: t3,
              }),
            })),
            (y[7] = l))
          : (l = y[7]),
        y[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)("div", {
              className: "heading-dialog text-center font-semibold",
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.manualPairingDialog.heading",
                defaultMessage: "Add a device",
              }),
            })),
            (y[8] = a))
          : (a = y[8]),
        y[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)("li", {
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.manualPairingDialog.instructions.openCodex",
                defaultMessage:
                  "Open the ChatGPT app on the computer you want to control, or <a>connect to it over SSH</a>",
                values: { a: nc },
              }),
            })),
            (y[9] = r))
          : (r = y[9]),
        y[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = nd("settings")),
            (g = nd("connections")),
            (f = nd("control-mac")),
            (c = nd("pc")),
            (d = nd("add")),
            (u = nd("ssh")),
            (y[10] = c),
            (y[11] = d),
            (y[12] = u),
            (y[13] = m),
            (y[14] = g),
            (y[15] = f))
          : ((c = y[10]), (d = y[11]), (u = y[12]), (m = y[13]), (g = y[14]), (f = y[15])),
        y[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, s.jsx)(ta, { "aria-hidden": !0, className: "h-3.5 w-auto stroke-current stroke-[0.5]" })),
            (y[16] = C))
          : (C = y[16]),
        y[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsxs)("div", {
              className: "flex w-full flex-col gap-3",
              children: [
                a,
                (0, s.jsx)(eF.rr, {
                  asChild: !0,
                  children: (0, s.jsxs)("ol", {
                    className:
                      "flex list-decimal flex-col gap-3 ps-5 text-base leading-normal tracking-normal text-default",
                    children: [
                      r,
                      (0, s.jsx)("li", {
                        children: (0, s.jsx)(x.A, {
                          id: "settings.remoteConnections.manualPairingDialog.instructions.openConnections",
                          defaultMessage:
                            "Go to <settings>Settings</settings> > <connections>Connections</connections> > <controlMac>Control this Mac</controlMac> or <pc>PC</pc>, then click <add>Add</add>. For SSH connections, select the <ssh>SSH</ssh> tab and click {icon}.",
                          values: {
                            settings: m,
                            connections: g,
                            controlMac: f,
                            pc: c,
                            add: d,
                            ssh: u,
                            icon: (0, s.jsxs)(
                              "strong",
                              {
                                className: "inline-flex items-center align-[-2px] font-semibold",
                                children: [
                                  C,
                                  (0, s.jsx)("span", {
                                    className: "sr-only",
                                    children: (0, s.jsx)(x.A, {
                                      id: "settings.remoteConnections.manualPairingDialog.instructions.remoteControlIcon",
                                      defaultMessage: "Remote control",
                                    }),
                                  }),
                                ],
                              },
                              "remote-control-icon",
                            ),
                          },
                        }),
                      }),
                      (0, s.jsx)("li", {
                        children: (0, s.jsx)(x.A, {
                          id: "settings.remoteConnections.manualPairingDialog.instructions.enterPin",
                          defaultMessage: "Enter the 8-digit PIN below:",
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            })),
            (y[17] = p))
          : (p = y[17]),
        y[18] !== N || y[19] !== S || y[20] !== I
          ? ((v = (0, s.jsx)(nu, { disabled: S, pairingCode: I, onPairingCodeChange: N })),
            (y[18] = N),
            (y[19] = S),
            (y[20] = I),
            (y[21] = v))
          : (v = y[21]),
        y[22] !== E || y[23] !== v
          ? ((j = (0, s.jsxs)("div", {
              className: "pointer-events-auto flex flex-col overflow-hidden",
              children: [
                i,
                l,
                (0, s.jsxs)("form", {
                  className: "flex flex-col items-center gap-6 px-8 pt-6 pb-12",
                  onSubmit: E,
                  children: [p, v],
                }),
              ],
            })),
            (y[22] = E),
            (y[23] = v),
            (y[24] = j))
          : (j = y[24]),
        y[25] !== M || y[26] !== _ || y[27] !== j
          ? ((b = (0, s.jsx)(eF.lG, { open: _, onOpenChange: M, children: j })),
            (y[25] = M),
            (y[26] = _),
            (y[27] = j),
            (y[28] = b))
          : (b = y[28]),
        b
      )
    }
    function nc(e) {
      return (0, s.jsx)(
        na.G,
        {
          className: "cursor-interaction underline underline-offset-2",
          href: "https://developers.openai.com/codex/remote-connections#connect-to-an-ssh-host",
          initiator: "open_in_browser_bridge",
          isBrowserEnabled: !1,
          openTarget: "external-browser",
          children: h.Children.toArray(e),
        },
        "ssh-instructions-link",
      )
    }
    function nd(e) {
      return (t) => (0, s.jsx)("strong", { className: "font-semibold", children: h.Children.toArray(t) }, e)
    }
    function nu(e) {
      let t,
        n,
        i,
        l,
        a,
        r,
        c = (0, o.c)(16),
        { disabled: d, onPairingCodeChange: u, pairingCode: m } = e,
        g = (0, C.A)()
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)("legend", {
              className: "sr-only",
              children: (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.manualPairingDialog.codeLabel",
                defaultMessage: "Pairing code",
              }),
            })),
            (c[0] = t))
          : (t = c[0]),
        c[1] !== g
          ? ((n = g.formatMessage({
              id: "settings.remoteConnections.manualPairingDialog.codeInput",
              defaultMessage: "Pairing code",
            })),
            (c[1] = g),
            (c[2] = n))
          : (n = c[2]),
        c[3] !== u
          ? ((i = (e) => {
              u(
                e.currentTarget.value
                  .replace(/[^a-z0-9]/giu, "")
                  .toUpperCase()
                  .slice(0, 8),
              )
            }),
            (c[3] = u),
            (c[4] = i))
          : (i = c[4]),
        c[5] !== d || c[6] !== m || c[7] !== n || c[8] !== i
          ? ((l = (0, s.jsx)("input", {
              className: "absolute inset-0 z-10 cursor-interaction opacity-0 outline-none disabled:cursor-not-allowed",
              "aria-label": n,
              autoCapitalize: "characters",
              autoComplete: "one-time-code",
              autoCorrect: "off",
              autoFocus: !0,
              disabled: d,
              inputMode: "text",
              spellCheck: !1,
              type: "text",
              value: m,
              onChange: i,
            })),
            (c[5] = d),
            (c[6] = m),
            (c[7] = n),
            (c[8] = i),
            (c[9] = l))
          : (l = c[9]),
        c[10] !== d || c[11] !== m
          ? ((a = Array.from({ length: 8 }, (e, t) =>
              (0, s.jsxs)(
                "div",
                {
                  className: "contents",
                  children: [
                    4 === t
                      ? (0, s.jsx)("span", {
                          "aria-hidden": !0,
                          className: "px-1 text-2xl text-codex-description",
                          children: "-",
                        })
                      : null,
                    (0, s.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, ti.A)(
                        "flex h-[72px] w-12 items-center justify-center rounded-2xl border border-default bg-primary-soft text-xl font-medium text-default group-has-[:disabled]:cursor-not-allowed group-has-[:disabled]:opacity-40",
                        !d && t === Math.min(m.length, 7) && "group-focus-within:border-ring",
                      ),
                      children: m[t],
                    }),
                  ],
                },
                `manual-pairing-code-character-${t}`,
              ),
            )),
            (c[10] = d),
            (c[11] = m),
            (c[12] = a))
          : (a = c[12]),
        c[13] !== l || c[14] !== a
          ? ((r = (0, s.jsxs)("fieldset", {
              className: "m-0 flex items-center justify-center border-0 p-0",
              children: [
                t,
                (0, s.jsxs)("label", {
                  className: "group relative flex items-center justify-center gap-2",
                  dir: "ltr",
                  children: [l, a],
                }),
              ],
            })),
            (c[13] = l),
            (c[14] = a),
            (c[15] = r))
          : (r = c[15]),
        r
      )
    }
    var nm = n("eVBw")
    let ng = {
        rename: (0, f.YK)({
          success: {
            id: "settings.remoteControlConnections.rename.success",
            defaultMessage: "Renamed remote control environment",
          },
          error: {
            id: "settings.remoteControlConnections.rename.error",
            defaultMessage: "Failed to rename remote control environment",
          },
        }),
        delete: (0, f.YK)({
          success: {
            id: "settings.remoteControlConnections.delete.success",
            defaultMessage: "Deleted remote control environment",
          },
          error: {
            id: "settings.remoteControlConnections.delete.error",
            defaultMessage: "Failed to delete remote control environment",
          },
        }),
      },
      nh = [],
      nf = [],
      nC = []
    function nx() {
      let e,
        t = (0, o.c)(3),
        n = (0, u._U)(ee.m, "page"),
        { connectionsAction: i } = (0, p.g)(),
        l = (0, W.XR)(),
        a = (0, u.Ul)(to.gi)
      if ("add" === i && (l || "loading" === a)) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(q.j, {})), (t[0] = e)) : (e = t[0]),
          e
        )
      }
      return (t[1] !== n ? ((e = (0, s.jsx)(np, { tabs: n })), (t[1] = n), (t[2] = e)) : (e = t[2]), e)
    }
    function np(e) {
      let t,
        n = (0, o.c)(14),
        { tabs: i } = e,
        l = (0, p.zy)(),
        { connectionsAction: a, connectionsTab: r } = (0, p.g)(),
        c = (function (e) {
          switch (e) {
            case "computer":
              return "control-this-mac"
            case "devices":
            case "remoteControl":
              return "access-other-devices"
            case "ssh":
            case "wsl":
            case "remotes":
              return e
            default:
              return null
          }
        })(r),
        d = (0, u.Ul)("wsl" === c && i.includes("ssh") ? k.K : null),
        m = null != a && ("add" !== a || ("remoteControl" !== r && "ssh" !== r) || null == c || !i.includes(c))
      if ((null != r && null == c) || m) {
        let e
        return (
          n[0] !== l.state
            ? ((e = (0, s.jsx)(p.C5, { to: "/settings", replace: !0, state: l.state })), (n[0] = l.state), (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      if ("wsl" === c && !i.includes("wsl") && i.includes("ssh")) {
        let e
        return (
          n[2] !== l || n[3] !== d
            ? ((e =
                null == d
                  ? (0, s.jsx)(q.j, {})
                  : (0, s.jsx)(p.C5, { to: (0, t2.A)("ssh"), replace: !0, state: l.state })),
              (n[2] = l),
              (n[3] = d),
              (n[4] = e))
            : (e = n[4]),
          e
        )
      }
      let g = null != c && i.includes(c) ? c : i[0]
      if (null == g) {
        let e
        return (
          n[5] !== l.state
            ? ((e = (0, s.jsx)(p.C5, { to: "/settings", replace: !0, state: l.state })), (n[5] = l.state), (n[6] = e))
            : (e = n[6]),
          e
        )
      }
      if ("remotes" === g) {
        let e, t
        return (
          n[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(e0, {})), (n[7] = e)) : (e = n[7]),
          n[8] !== g || n[9] !== i
            ? ((t = (0, s.jsx)(nv, { tabs: i, activeTab: g, children: e })), (n[8] = g), (n[9] = i), (n[10] = t))
            : (t = n[10]),
          t
        )
      }
      return (
        n[11] !== g || n[12] !== i
          ? ((t = (0, s.jsx)(nj, { tabs: i, activeConnectionsTab: g })), (n[11] = g), (n[12] = i), (n[13] = t))
          : (t = n[13]),
        t
      )
    }
    function nv(e) {
      let t,
        n,
        i,
        l,
        a = (0, o.c)(15),
        { tabs: r, activeTab: c, children: d } = e,
        u = (0, C.A)(),
        m = (0, p.Zp)(),
        g = (0, p.zy)(),
        { platform: h } = (0, D.V)()
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(Z.s, { slug: "connections" })), (a[0] = t))
          : (t = a[0]),
        a[1] !== c || a[2] !== r.length ? ((n = null), (a[1] = c), (a[2] = r.length), (a[3] = n)) : (n = a[3]),
        a[4] !== c || a[5] !== u || a[6] !== g || a[7] !== m || a[8] !== h || a[9] !== r
          ? ((i =
              r.length > 1
                ? (0, s.jsx)(O.T, {
                    ariaLabel: u.formatMessage({
                      id: "settings.remoteConnections.tabs.ariaLabel",
                      defaultMessage: "Connections view",
                    }),
                    options: r.map((e) => ({ id: e, label: (0, s.jsx)(G.Ct, { title: (0, eN.CL)(e, h).title }) })),
                    selectedId: c,
                    size: "toolbar",
                    onSelect: (e) => {
                      m((0, t2.A)(e), { replace: !0, state: g.state })
                    },
                  })
                : null),
            (a[4] = c),
            (a[5] = u),
            (a[6] = g),
            (a[7] = m),
            (a[8] = h),
            (a[9] = r),
            (a[10] = i))
          : (i = a[10]),
        a[11] !== d || a[12] !== n || a[13] !== i
          ? ((l = (0, s.jsxs)(U.P, { title: t, subtitle: n, children: [i, d] })),
            (a[11] = d),
            (a[12] = n),
            (a[13] = i),
            (a[14] = l))
          : (l = a[14]),
        l
      )
    }
    function nj(e) {
      let t,
        n,
        c,
        f,
        O,
        U,
        Z,
        $,
        ee,
        et,
        en,
        es,
        eo,
        ei,
        el,
        ea,
        er,
        ec,
        ed,
        eu,
        eg,
        eh,
        ef,
        eC,
        ex,
        ep,
        ev,
        ej,
        eb,
        ey,
        eS,
        eM,
        eA,
        e_,
        eI,
        ew,
        eE,
        eR,
        eO,
        eD,
        eP,
        ek,
        eT,
        ez,
        eH,
        eV,
        eU,
        eG,
        eF,
        eq,
        eZ,
        eX,
        e$,
        eW,
        eK,
        eB,
        eQ,
        eY,
        eJ,
        e1,
        e0,
        e2,
        e3,
        e4,
        e5,
        e8,
        e7,
        e9,
        tt,
        to,
        ti,
        tl,
        ta,
        tr,
        tc,
        td,
        tu,
        tm,
        tg,
        th,
        tf,
        tC,
        tx,
        tp,
        tv = (0, o.c)(339),
        { tabs: tj, activeConnectionsTab: tb } = e,
        ty = (0, u.gh)(V.u),
        tS = (0, u.Ul)(P.YV),
        tM = (0, u.Ul)(T.R),
        tA = (0, C.A)(),
        t_ = (0, p.zy)(),
        tI = (0, p.Zp)(),
        { connectionsAction: tw, connectionsTab: tN } = (0, p.g)(),
        { platform: tE } = (0, D.V)(),
        tR = (0, W.Zj)(w.Qg)
      tv[0] !== tA
        ? ((t = tA.formatMessage({ id: "settings.remoteConnections.refresh", defaultMessage: "Refresh" })),
          (tv[0] = tA),
          (tv[1] = t))
        : (t = tv[1])
      let tO = t,
        tL = (0, u.Ul)(k.EP),
        tD = (0, u.Ul)(k.K),
        tP = (0, u.Ul)(em._),
        tk = (0, u.Ul)(k.Zr),
        tT = (0, u.Ul)(k.dZ),
        tz = (0, u.Ul)(k.h9),
        [tH, tV] = (0, h.useState)(null),
        tU = (0, u.Ul)(nm.r1)
      tv[2] !== tH || tv[3] !== tM
        ? ((n = tH ?? (null != tM && null == tM.hostId ? { mode: "add", draft: tM.draft } : null)),
          (tv[2] = tH),
          (tv[3] = tM),
          (tv[4] = n))
        : (n = tv[4])
      let tG = n
      tv[5] === Symbol.for("react.memo_cache_sentinel") ? ((c = []), (tv[5] = c)) : (c = tv[5])
      let [tF, tZ] = (0, h.useState)(c)
      tv[6] === Symbol.for("react.memo_cache_sentinel") ? ((f = []), (tv[6] = f)) : (f = tv[6])
      let [tX, t$] = (0, h.useState)(f)
      tv[7] === Symbol.for("react.memo_cache_sentinel") ? ((O = []), (tv[7] = O)) : (O = tv[7])
      let [tW, tK] = (0, h.useState)(O),
        [tB, tQ] = (0, h.useState)(!1),
        [tY, tJ] = (0, h.useState)(!1),
        [t1, t0] = (0, h.useState)(!1),
        [t3, t4] = (0, h.useState)(!1),
        t5 = (0, h.useRef)(null),
        t6 = (e) => {
          t5.current?.hostId === e && (t5.current.controller.abort(), tI((0, t2.A)(n2), { replace: !0 }))
        },
        [t9, nn] = (0, h.useState)(null),
        [ns, no] = (0, h.useState)(null)
      tv[8] !== tj ? ((U = tj.includes("ssh")), (tv[8] = tj), (tv[9] = U)) : (U = tv[9])
      let na = U,
        nc = (0, ni.w)()
      tv[10] !== tj ? ((Z = tj.includes("access-other-devices")), (tv[10] = tj), (tv[11] = Z)) : (Z = tv[11])
      let nd = Z,
        nu = na && null == tL,
        nx = null == tD,
        np = (0, u.Ul)(em.li),
        nj = nc && (null == tk || null == np)
      if (
        tv[12] !== np ||
        tv[13] !== tR ||
        tv[14] !== tP ||
        tv[15] !== tk ||
        tv[16] !== tz?.authRequired ||
        tv[17] !== tz?.clientAuthorized ||
        tv[18] !== tL ||
        tv[19] !== tD ||
        tv[20] !== nc ||
        tv[21] !== na
      ) {
        let e, t, n, s
        if (
          ((el = na ? [...(tL ?? nh)].sort(n$) : nh),
          tv[35] !== tD ? ((e = null == tD ? void 0 : [...tD].sort(n$)), (tv[35] = tD), (tv[36] = e)) : (e = tv[36]),
          (ea = e),
          tv[37] !== np || tv[38] !== tR || tv[39] !== tP || tv[40] !== tk)
        ) {
          let e = [...(tk ?? nf)].sort((e, t) =>
            e.online && t.online
              ? n$(e, t)
              : e.online !== t.online
                ? e.online
                  ? -1
                  : 1
                : null != e.lastSeenAt && null == t.lastSeenAt
                  ? -1
                  : null == e.lastSeenAt && null != t.lastSeenAt
                    ? 1
                    : null != e.lastSeenAt && null != t.lastSeenAt && e.lastSeenAt !== t.lastSeenAt
                      ? t.lastSeenAt.localeCompare(e.lastSeenAt)
                      : n$(e, t),
          )
          ;((en = (0, g.M)({
            addedRemoteControlEnvIds: np,
            oneToOnePairingInAppEnabled: tR,
            remoteControlConnections: e,
          })),
            (es = tP ?? nC),
            (t = tR ? nf : (0, g.Gj)({ addedRemoteControlEnvIds: np, remoteControlConnections: e })),
            (tv[37] = np),
            (tv[38] = tR),
            (tv[39] = tP),
            (tv[40] = tk),
            (tv[41] = en),
            (tv[42] = es),
            (tv[43] = t))
        } else ((en = tv[41]), (es = tv[42]), (t = tv[43]))
        ;(($ = t),
          (et = en.length > 0),
          (eo = tz?.authRequired === !0),
          (ei = tz?.clientAuthorized === !0),
          tv[44] !== eo || tv[45] !== ei || tv[46] !== nc
            ? ((n = (function ({
                remoteControlConnectionsAuthorized: e,
                remoteControlConnectionsAuthRequired: t,
                showRemoteControlConnectionsSection: n,
              }) {
                return n && !t && !e
              })({
                remoteControlConnectionsAuthorized: ei,
                remoteControlConnectionsAuthRequired: eo,
                showRemoteControlConnectionsSection: nc,
              })),
              (tv[44] = eo),
              (tv[45] = ei),
              (tv[46] = nc),
              (tv[47] = n))
            : (n = tv[47]),
          (ed = n),
          (ec = !et && ei && !eo),
          tv[48] !== $ || tv[49] !== tR
            ? ((s = () => {
                tR ? t0(!0) : (tK($.map(nZ)), tJ(!0))
              }),
              (tv[48] = $),
              (tv[49] = tR),
              (tv[50] = s))
            : (s = tv[50]),
          (ee = s),
          (eu = new Set((er = el.map(nq)).map(nF))),
          (tv[12] = np),
          (tv[13] = tR),
          (tv[14] = tP),
          (tv[15] = tk),
          (tv[16] = tz?.authRequired),
          (tv[17] = tz?.clientAuthorized),
          (tv[18] = tL),
          (tv[19] = tD),
          (tv[20] = nc),
          (tv[21] = na),
          (tv[22] = $),
          (tv[23] = ee),
          (tv[24] = et),
          (tv[25] = en),
          (tv[26] = es),
          (tv[27] = eo),
          (tv[28] = ei),
          (tv[29] = el),
          (tv[30] = ea),
          (tv[31] = er),
          (tv[32] = ec),
          (tv[33] = ed),
          (tv[34] = eu))
      } else
        (($ = tv[22]),
          (ee = tv[23]),
          (et = tv[24]),
          (en = tv[25]),
          (es = tv[26]),
          (eo = tv[27]),
          (ei = tv[28]),
          (el = tv[29]),
          (ea = tv[30]),
          (er = tv[31]),
          (ec = tv[32]),
          (ed = tv[33]),
          (eu = tv[34]))
      let nW = eu
      if (tv[51] !== tF || tv[52] !== nW) {
        let e
        ;(tv[54] !== nW ? ((e = (e) => !nW.has(e)), (tv[54] = nW), (tv[55] = e)) : (e = tv[55]),
          (eg = tF.filter(e)),
          (tv[51] = tF),
          (tv[52] = nW),
          (tv[53] = eg))
      } else eg = tv[53]
      let nK = eg
      tv[56] !== tw || tv[57] !== tN || tv[58] !== t_.search
        ? ((eh = (function ({ routeAction: e, routeSlug: t, search: n }) {
            if ("ssh" !== t || "add" !== e) return null
            let s = new URLSearchParams(n),
              o = s.get("name")?.trim() ?? s.get("alias")?.trim()
            return null == o || 0 === o.length ? null : o
          })({ routeAction: tw, routeSlug: tN, search: t_.search })),
          (tv[56] = tw),
          (tv[57] = tN),
          (tv[58] = t_.search),
          (tv[59] = eh))
        : (eh = tv[59])
      let nB = eh,
        nQ = "remoteControl" === tN && "add" === tw
      tv[60] !== nQ || tv[61] !== t_.search
        ? ((ef = nQ ? new URLSearchParams(t_.search).get("pairingCode") : null),
          (tv[60] = nQ),
          (tv[61] = t_.search),
          (tv[62] = ef))
        : (ef = tv[62])
      let nY = ef
      tv[63] !== tw || tv[64] !== t_.search
        ? ((eC = "add" === tw ? (new URLSearchParams(t_.search).get("projectPath")?.trim() ?? null) : null),
          (tv[63] = tw),
          (tv[64] = t_.search),
          (tv[65] = eC))
        : (eC = tv[65])
      let nJ = eC
      tv[66] !== tw || tv[67] !== nQ || tv[68] !== t_.search
        ? ((ex = nQ || ("add" === tw && "true" === new URLSearchParams(t_.search).get("enabled"))),
          (tv[66] = tw),
          (tv[67] = nQ),
          (tv[68] = t_.search),
          (tv[69] = ex))
        : (ex = tv[69])
      let n1 = ex
      tv[70] !== nQ || tv[71] !== t_.search
        ? ((ep =
            "true" === new URLSearchParams(t_.search).get("activate") ||
            (!nQ && !new URLSearchParams(t_.search).has("activate"))),
          (tv[70] = nQ),
          (tv[71] = t_.search),
          (tv[72] = ep))
        : (ep = tv[72])
      let n0 = ep,
        n2 = nQ ? "access-other-devices" : "ssh",
        n3 = "wsl" === tb ? ea : el,
        n4 = "wsl" === tb ? nx : nu
      tv[73] !== tA || tv[74] !== ty
        ? ((ev = () => {
            ty.get(L.Id).success(
              tA.formatMessage({
                id: "settings.remoteConnections.refresh.success",
                defaultMessage: "Refreshed remote connections",
              }),
              { id: "remote-connections-refresh-success" },
            )
          }),
          (tv[73] = tA),
          (tv[74] = ty),
          (tv[75] = ev))
        : (ev = tv[75])
      let n5 = ev
      tv[76] !== tA || tv[77] !== ty
        ? ((ej = (e) => {
            ;(K.v.warning("[remote-connections/settings] refresh_failed", { safe: {}, sensitive: { error: e } }),
              ty
                .get(L.Id)
                .danger(
                  e instanceof Error
                    ? e.message
                    : tA.formatMessage({
                        id: "settings.remoteConnections.refresh.error",
                        defaultMessage: "Failed to refresh remote connections",
                      }),
                  {
                    errorAnalytics: { toastId: "settings.remoteConnections.refresh.error" },
                    id: "remote-connections-refresh-error",
                  },
                ))
          }),
          (tv[76] = tA),
          (tv[77] = ty),
          (tv[78] = ej))
        : (ej = tv[78])
      let n6 = ej
      tv[79] === Symbol.for("react.memo_cache_sentinel")
        ? ((eb = { mutationFn: nG, networkMode: "always" }), (tv[79] = eb))
        : (eb = tv[79])
      let n8 = (0, r.n)(eb)
      tv[80] === Symbol.for("react.memo_cache_sentinel")
        ? ((ey = { mutationFn: nU, networkMode: "always" }), (tv[80] = ey))
        : (ey = tv[80])
      let n7 = (0, r.n)(ey)
      tv[81] === Symbol.for("react.memo_cache_sentinel") ? ((eS = { mutationFn: nV }), (tv[81] = eS)) : (eS = tv[81])
      let n9 = (0, r.n)(eS)
      ;(tv[82] !== ee || tv[83] !== tA || tv[84] !== nQ || tv[85] !== ty
        ? ((eM = () => {
            ;((0, P.yy)(ty, i.CodexRemoteControlAuthorizationResult, { result: "succeeded" }),
              ty
                .get(L.Id)
                .success(
                  tA.formatMessage({
                    id: "settings.remoteControlConnections.authorize.success",
                    defaultMessage: "Remote control authorized",
                  }),
                  { id: "remote-control-authorize-success" },
                ),
              t4(!1),
              nQ || ee())
          }),
          (tv[82] = ee),
          (tv[83] = tA),
          (tv[84] = nQ),
          (tv[85] = ty),
          (tv[86] = eM))
        : (eM = tv[86]),
        tv[87] !== tA || tv[88] !== ty
          ? ((eA = (e) => {
              ;((0, P.yy)(ty, i.CodexRemoteControlAuthorizationResult, { result: "failed" }),
                K.v.warning("[remote-connections/settings] remote_control_authorize_failed", {
                  safe: { deviceKeyErrorCode: (0, m.U6b)(e) },
                  sensitive: { error: e },
                }),
                ty.get(L.Id).danger(
                  (function (e, t) {
                    if (e instanceof ne.FetchError && e.errorCode === m.O3u)
                      return t.formatMessage({
                        id: "settings.remoteControlConnections.authorize.accountMismatch",
                        defaultMessage: "Remote control authorization used a different account",
                      })
                    switch ((0, m.U6b)(e)) {
                      case "remote_control_device_key_tpm_permission_denied":
                        return t.formatMessage(
                          {
                            id: "settings.remoteControlConnections.authorize.tpmPermissionDenied",
                            defaultMessage:
                              "Linux denied Codex access to the TPM. Check that your account has read and write access to {device}, then try again.",
                          },
                          { device: "/dev/tpmrm0" },
                        )
                      case "remote_control_device_key_tpm_device_missing":
                        return t.formatMessage(
                          {
                            id: "settings.remoteControlConnections.authorize.tpmDeviceMissing",
                            defaultMessage:
                              "Codex couldn\u2019t find {device}. Check that TPM 2.0 is enabled and available to Linux.",
                          },
                          { device: "/dev/tpmrm0" },
                        )
                      case "remote_control_device_key_tpm_busy":
                        return t.formatMessage({
                          id: "settings.remoteControlConnections.authorize.tpmBusy",
                          defaultMessage: "The TPM is busy. Wait a moment and try again.",
                        })
                      case "remote_control_device_key_tpm_unavailable":
                        return t.formatMessage({
                          id: "settings.remoteControlConnections.authorize.tpmUnavailable",
                          defaultMessage:
                            "Remote control requires a usable TPM 2.0; ask your administrator to check TPM availability and access",
                        })
                      case "remote_control_device_key_tpm_configuration":
                        return t.formatMessage({
                          id: "settings.remoteControlConnections.authorize.tpmConfiguration",
                          defaultMessage:
                            "Remote control cannot use this device's TPM configuration; ask your administrator to check it",
                        })
                      case "remote_control_device_key_store_unavailable":
                        return t.formatMessage({
                          id: "settings.remoteControlConnections.authorize.keyStoreUnavailable",
                          defaultMessage:
                            "Remote control cannot access its secure device-key store; ask your administrator to check access",
                        })
                      case "remote_control_device_key_unusable":
                        return t.formatMessage({
                          id: "settings.remoteControlConnections.authorize.deviceKeyUnusable",
                          defaultMessage:
                            "Remote control cannot use its existing device identity; contact your administrator for recovery",
                        })
                    }
                    return t.formatMessage({
                      id: "settings.remoteControlConnections.authorize.error",
                      defaultMessage: "Failed to authorize remote control",
                    })
                  })(e, tA),
                  {
                    errorAnalytics: { toastId: "remoteConnectionsSettings.onError" },
                    id: "remote-control-authorize-error",
                  },
                ))
            }),
            (tv[87] = tA),
            (tv[88] = ty),
            (tv[89] = eA))
          : (eA = tv[89]),
        tv[90] !== eM || tv[91] !== eA
          ? ((e_ = { mutationFn: nH, onSuccess: eM, onError: eA }), (tv[90] = eM), (tv[91] = eA), (tv[92] = e_))
          : (e_ = tv[92]))
      let se = (0, r.n)(e_)
      tv[93] !== tA || tv[94] !== ty
        ? ((eI = {
            mutationFn: nz,
            networkMode: "always",
            onSuccess: () => {
              ty.get(L.Id).success(
                tA.formatMessage({
                  id: "settings.remoteConnections.save.success",
                  defaultMessage: "Saved remote connections",
                }),
                { id: "remote-connections-save-success" },
              )
            },
            onError: (e) => {
              ;(K.v.warning("[remote-connections/settings] save_failed", { safe: {}, sensitive: { error: e } }),
                ty
                  .get(L.Id)
                  .danger(
                    tA.formatMessage({
                      id: "settings.remoteConnections.save.error",
                      defaultMessage: "Failed to save remote connections",
                    }),
                    {
                      errorAnalytics: { toastId: "settings.remoteConnections.save.error" },
                      id: "remote-connections-save-error",
                    },
                  ))
            },
          }),
          (tv[93] = tA),
          (tv[94] = ty),
          (tv[95] = eI))
        : (eI = tv[95])
      let st = (0, r.n)(eI)
      tv[96] !== ty ? ((ew = { mutationFn: (e) => (0, em.nf)(ty, e) }), (tv[96] = ty), (tv[97] = ew)) : (ew = tv[97])
      let sn = (0, r.n)(ew)
      ;(tv[98] !== tA || tv[99] !== ty
        ? ((eE = (e) => {
            ;(K.v.warning("[remote-connections/settings] remote_control_pairing_failed", {
              safe: {},
              sensitive: { error: e },
            }),
              ty
                .get(L.Id)
                .danger(
                  tA.formatMessage({
                    id: "settings.remoteConnections.manualPairingDialog.error",
                    defaultMessage: "Failed to add device",
                  }),
                  {
                    errorAnalytics: { toastId: "settings.remoteConnections.manualPairingDialog.error" },
                    id: "remote-control-pairing-error",
                  },
                ))
          }),
          (tv[98] = tA),
          (tv[99] = ty),
          (tv[100] = eE))
        : (eE = tv[100]),
        tv[101] === Symbol.for("react.memo_cache_sentinel")
          ? ((eR = () => {
              t0(!1)
            }),
            (tv[101] = eR))
          : (eR = tv[101]))
      let ss = (0, r.n)({
        mutationFn: y.KY,
        onSuccess: (e, t) => {
          let { environment_id: n } = e,
            { pairing_code: s } = t
          null == s &&
            sv()
              .then(() => {
                sw((0, m.xOp)(n), !0)
              })
              .catch(n6)
        },
        onError: eE,
        onSettled: eR,
      })
      tv[102] !== tA || tv[103] !== tS || tv[104] !== el || tv[105] !== ty
        ? ((eO = {
            networkMode: "always",
            mutationFn: nT,
            onError: (e, t) => {
              let n,
                { autoConnect: s, hostId: o, savedSshConnectionName: l } = t,
                a = el.find((e) => e.hostId === o)
              ;(s &&
                null != a &&
                (0, j._)(tS, {
                  action: i.CodexRemoteSshConnectionAction.CODEX_REMOTE_SSH_CONNECTION_ACTION_CONNECT,
                  result: i.CodexRemoteSshConnectionResult.CODEX_REMOTE_SSH_CONNECTION_RESULT_FAILED,
                  source: i.CodexRemoteSshConnectionEventSource.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_SETTINGS,
                  connection: a,
                  errorCategory:
                    i.CodexRemoteSshConnectionErrorCategory
                      .CODEX_REMOTE_SSH_CONNECTION_ERROR_CATEGORY_CONNECTION_FAILED,
                }),
                K.v.warning("[remote-connections/settings] connect_toggle_failed", {
                  safe: { autoConnect: s },
                  sensitive: { error: e, hostId: o },
                }),
                (n =
                  null != l
                    ? tA.formatMessage(
                        {
                          id: "settings.remoteConnections.connectAfterSave.error",
                          defaultMessage: "Saved {name}, but couldn\u2019t connect over SSH",
                        },
                        { name: l },
                      )
                    : s
                      ? tA.formatMessage({
                          id: "settings.remoteConnections.connect.error",
                          defaultMessage: "Couldn\u2019t connect to the remote device",
                        })
                      : tA.formatMessage({
                          id: "settings.remoteConnections.disconnect.error",
                          defaultMessage: "Couldn\u2019t disconnect from the remote device",
                        })),
                ty
                  .get(L.Id)
                  .danger(n, {
                    errorAnalytics: { toastId: "settings.remoteConnections.connectToggle.error" },
                    id: "remote-connections-connect-toggle-error",
                  }))
            },
          }),
          (tv[102] = tA),
          (tv[103] = tS),
          (tv[104] = el),
          (tv[105] = ty),
          (tv[106] = eO))
        : (eO = tv[106])
      let so = (0, r.n)(eO)
      tv[107] !== tA || tv[108] !== ty
        ? ((eD = function (e) {
            let t = ng[e],
              n = `remote-control-environment-${e}`
            return {
              onSuccess: () => {
                ty.get(L.Id).success(tA.formatMessage(t.success), { id: `${n}-success` })
              },
              onError: (s, o) => {
                let { envId: i } = o,
                  l = { safe: {}, sensitive: { envId: i, error: s } }
                ;("rename" === e
                  ? K.v.warning("[remote-connections/settings] remote_control_rename_failed", l)
                  : K.v.warning("[remote-connections/settings] remote_control_delete_failed", l),
                  ty
                    .get(L.Id)
                    .danger(tA.formatMessage(t.error), { errorAnalytics: { toastId: t.error.id }, id: `${n}-error` }))
              },
            }
          }),
          (tv[107] = tA),
          (tv[108] = ty),
          (tv[109] = eD))
        : (eD = tv[109])
      let si = eD
      tv[110] !== si ? ((eP = { mutationFn: nk, ...si("rename") }), (tv[110] = si), (tv[111] = eP)) : (eP = tv[111])
      let sl = (0, r.n)(eP)
      tv[112] !== si ? ((ek = { mutationFn: nP, ...si("delete") }), (tv[112] = si), (tv[113] = ek)) : (ek = tv[113])
      let sa = (0, r.n)(ek),
        sr = st.isPending,
        sc =
          n8.isPending ||
          n7.isPending ||
          n9.isPending ||
          se.isPending ||
          st.isPending ||
          sn.isPending ||
          ss.isPending ||
          so.isPending ||
          sl.isPending ||
          sa.isPending,
        sd = sc || eo || (tR && null == tT)
      tv[114] !== sd || tv[115] !== sc || tv[116] !== tT || tv[117] !== tR || tv[118] !== eo
        ? ((eT = sd ? (0, s.jsx)(nX, { authRequired: eo, refreshRequired: tR && null == tT, updating: sc }) : null),
          (tv[114] = sd),
          (tv[115] = sc),
          (tv[116] = tT),
          (tv[117] = tR),
          (tv[118] = eo),
          (tv[119] = eT))
        : (eT = tv[119])
      let su = eT,
        sm = async () => {
          try {
            let e = []
            ;((0, j._)(tS, {
              action: i.CodexRemoteSshConnectionAction.CODEX_REMOTE_SSH_CONNECTION_ACTION_REFRESH,
              result: i.CodexRemoteSshConnectionResult.CODEX_REMOTE_SSH_CONNECTION_RESULT_STARTED,
              source: i.CodexRemoteSshConnectionEventSource.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_SETTINGS,
            }),
              e.push(
                n8
                  .mutateAsync(void 0)
                  .then((e) => {
                    let { remoteConnections: t } = e
                    tS.logProductEvent(i.CodexRemoteSshConnectionEvent, (0, v.u1)(t.filter(m.tPs)))
                  })
                  .catch((e) => {
                    throw (
                      (0, j._)(tS, {
                        action: i.CodexRemoteSshConnectionAction.CODEX_REMOTE_SSH_CONNECTION_ACTION_REFRESH,
                        result: i.CodexRemoteSshConnectionResult.CODEX_REMOTE_SSH_CONNECTION_RESULT_FAILED,
                        source: i.CodexRemoteSshConnectionEventSource.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_SETTINGS,
                        errorCategory:
                          i.CodexRemoteSshConnectionErrorCategory.CODEX_REMOTE_SSH_CONNECTION_ERROR_CATEGORY_UNKNOWN,
                      }),
                      e
                    )
                  }),
              ),
              nc && e.push(sv()),
              await Promise.all(e),
              n5())
          } catch (e) {
            n6(e)
          }
        }
      tv[120] !== n7
        ? ((ez = async () => {
            let { sshAliases: e } = await n7.mutateAsync(void 0)
            tZ([...e].sort(nD))
          }),
          (tv[120] = n7),
          (tv[121] = ez))
        : (ez = tv[121])
      let sg = ez
      tv[122] !== sg || tv[123] !== n6
        ? ((eH = async () => {
            try {
              ;(await sg(), t$([]), tQ(!0))
            } catch (e) {
              n6(e)
            }
          }),
          (tv[122] = sg),
          (tv[123] = n6),
          (tv[124] = eH))
        : (eH = tv[124])
      let sh = eH
      tv[125] === Symbol.for("react.memo_cache_sentinel")
        ? ((eV = (e) => {
            tK((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]))
          }),
          (tv[125] = eV))
        : (eV = tv[125])
      let sf = eV,
        sC = () => {
          if (sn.isPending) return
          let e = $.filter((e) => tW.includes(e.envId))
          0 === e.length
            ? tJ(!1)
            : ((0, P.yy)(ty, i.CodexRemoteControlEnvironmentAddClicked, {
                addableConnectionCount: $.length,
                existingConnectionCount: en.length,
              }),
              sn.mutate(e.map(nL), {
                onSuccess: () => {
                  ;(e.forEach((e) => {
                    sw(e.hostId, !0)
                  }),
                    tK([]),
                    tJ(!1))
                },
              }))
        }
      tv[126] !== ss || tv[127] !== tT
        ? ((eU = (e) => {
            null == tT || ss.isPending || ss.mutate({ client_id: tT, manual_pairing_code: e })
          }),
          (tv[126] = ss),
          (tv[127] = tT),
          (tv[128] = eU))
        : (eU = tv[128])
      let sx = eU
      tv[129] !== se || tv[130] !== ty
        ? ((eG = () => {
            ;((0, P.yy)(ty, i.CodexRemoteControlAuthorizationResult, { result: "started" }), se.mutate(void 0))
          }),
          (tv[129] = se),
          (tv[130] = ty),
          (tv[131] = eG))
        : (eG = tv[131])
      let sp = eG,
        sv = async () => {
          let { remoteControlConnections: e } = await n9.mutateAsync(void 0)
          return (
            tS.logProductEvent(i.CodexRemoteControlConnectionsRefreshed, {
              refreshSource: i.CodexRemoteControlRefreshSource.CODEX_REMOTE_CONTROL_REFRESH_SOURCE_SETTINGS,
              connectionCount: e.length,
              onlineConnectionCount: e.filter((e) => e.online).length,
              busyConnectionCount: e.filter((e) => e.busy).length,
              autoConnectConnectionCount: e.filter((e) => e.autoConnect).length,
              unsupportedAppServerVersionConnectionCount: e.filter((e) => !(0, m.dlm)(e.appServerVersion)).length,
            }),
            e
          )
        }
      tv[132] !== sc || tv[133] !== nc
        ? ((eF = async (e) => {
            if (!sc)
              try {
                let t = []
                if (
                  (e.aborted || z.appServices?.sshConnections == null || t.push(z.appServices.sshConnections.refresh()),
                  nc)
                ) {
                  let n = z.appServices.remoteConnections
                  null != n && t.push((0, H.P)(n.refreshRemoteControl(), e))
                }
                await Promise.all(t)
              } catch (e) {
                if (e instanceof DOMException && "AbortError" === e.name) return
                K.v.debug("[remote-connections/settings] auto_refresh_failed", { safe: {}, sensitive: { error: e } })
              }
          }),
          (tv[132] = sc),
          (tv[133] = nc),
          (tv[134] = eF))
        : (eF = tv[134])
      let sj = (0, h.useEffectEvent)(eF)
      ;(tv[135] !== sj
        ? ((eq = () => {
            let e = null,
              t = !1,
              n = window.setInterval(() => {
                ;(async () => {
                  t ||
                    ((t = !0),
                    (e = new AbortController()),
                    await (async () => {
                      await sj(e.signal)
                    })().finally(() => {
                      ;((e = null), (t = !1))
                    }))
                })()
              }, 15e3)
            return () => {
              ;(e?.abort(), window.clearInterval(n))
            }
          }),
          (tv[135] = sj),
          (tv[136] = eq))
        : (eq = tv[136]),
        tv[137] === Symbol.for("react.memo_cache_sentinel") ? ((eZ = []), (tv[137] = eZ)) : (eZ = tv[137]),
        (0, h.useEffect)(eq, eZ),
        tv[138] !== sa || tv[139] !== ns || tv[140] !== no
          ? ((eX = async () => {
              if (null != ns)
                try {
                  ;(await sa.mutateAsync({ envId: ns.envId }), no(null))
                } catch {}
            }),
            (tv[138] = sa),
            (tv[139] = ns),
            (tv[140] = no),
            (tv[141] = eX))
          : (eX = tv[141]))
      let sb = eX
      tv[142] !== ty
        ? ((e$ = (e, t, n) => {
            ;((0, A.Q_)(ty, e),
              ty.get(S.Rv, e) ||
                (0, M.ah)(ty, {
                  error: n,
                  hostId: e,
                  source: "settings_sync_remote_connection_state",
                  state: t ?? "disconnected",
                }))
          }),
          (tv[142] = ty),
          (tv[143] = e$))
        : (e$ = tv[143])
      let sy = e$,
        sS = (e, t) => {
          if (null == tG || sr) return
          let n = "edit" === tG.mode ? (el.find((e) => e.hostId === tG.hostId) ?? null) : null,
            s = "add" === tG.mode || (n?.autoConnect ?? m.shR),
            o = (0, ts.AV)(e, n),
            l =
              "add" === tG.mode
                ? [...er, o]
                : er
                    .filter((e) => e.hostId !== tG.hostId)
                    .concat(o)
                    .sort(n$)
          ;("edit" === tG.mode && tG.hostId !== o.hostId && t6(tG.hostId),
            st.mutate(
              { remoteConnections: l },
              {
                onSuccess: (e) => {
                  let { remoteConnections: n } = e,
                    l = n.find((e) => e.hostId === o.hostId) ?? o
                  ;((0, j._)(tS, {
                    action: i.CodexRemoteSshConnectionAction.CODEX_REMOTE_SSH_CONNECTION_ACTION_SAVE_CONNECTION,
                    result: i.CodexRemoteSshConnectionResult.CODEX_REMOTE_SSH_CONNECTION_RESULT_SUCCEEDED,
                    source: i.CodexRemoteSshConnectionEventSource.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_SETTINGS,
                    connection: l,
                  }),
                    void 0 !== t && (0, nm.Mi)(ty, l.hostId, t),
                    tV(null))
                  let a = ty.get(T.R)
                  if ("add" === tG.mode && null != a) {
                    ty.set(T.R, { ...a, hostId: o.hostId })
                    let e = nO
                    e = ty.watch((t) => {
                      let { get: n } = t,
                        s = n(T.R)
                      if (s?.hostId !== o.hostId) {
                        null == s && e()
                        return
                      }
                      n(S.LH, o.hostId)?.code === "login-required"
                        ? nn(o.hostId)
                        : "connected" === n(M.y2, o.hostId) && (e(), s.onConnected(o.hostId))
                    })
                  }
                  s && sw(l.hostId, !0, l.displayName)
                },
                onError: () => {
                  ;(0, j._)(tS, {
                    action: i.CodexRemoteSshConnectionAction.CODEX_REMOTE_SSH_CONNECTION_ACTION_SAVE_CONNECTION,
                    result: i.CodexRemoteSshConnectionResult.CODEX_REMOTE_SSH_CONNECTION_RESULT_FAILED,
                    source: i.CodexRemoteSshConnectionEventSource.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_SETTINGS,
                    connection: o,
                    errorCategory:
                      i.CodexRemoteSshConnectionErrorCategory.CODEX_REMOTE_SSH_CONNECTION_ERROR_CATEGORY_UNKNOWN,
                  })
                },
              },
            ))
        }
      tv[144] !== t6 || tv[145] !== sr || tv[146] !== st || tv[147] !== er
        ? ((eW = (e) => {
            sr || (t6(e), st.mutate({ remoteConnections: er.filter((t) => t.hostId !== e) }))
          }),
          (tv[144] = t6),
          (tv[145] = sr),
          (tv[146] = st),
          (tv[147] = er),
          (tv[148] = eW))
        : (eW = tv[148])
      let sM = eW
      tv[149] === Symbol.for("react.memo_cache_sentinel")
        ? ((eK = (e) => {
            t$((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]))
          }),
          (tv[149] = eK))
        : (eK = tv[149])
      let sA = eK,
        s_ = () => {
          if (sr) return
          let e = nK.filter((e) => tX.includes(e))
          if (0 === e.length) return void tQ(!1)
          let t = e.map(nR)
          st.mutate(
            { remoteConnections: [...er, ...t].sort(n$) },
            {
              onSuccess: () => {
                ;(t.forEach((e) => {
                  sw(e.hostId, !0, e.displayName)
                }),
                  t$([]),
                  tQ(!1))
              },
            },
          )
        }
      tv[150] !== tS || tv[151] !== ty || tv[152] !== so || tv[153] !== sy
        ? ((eB = async (e, t, n) => {
            ;(0, A.Q_)(ty, e)
            let s = 0,
              o = ty.watch((t) => {
                let { get: n } = t
                ;(n(M.y2, e), n(S.LH, e), (s += 1))
              })
            await so
              .mutateAsync({ hostId: e, autoConnect: t, savedSshConnectionName: n })
              .then((n) => {
                let { remoteConnections: o, state: l, error: a } = n
                ;(1 === s || "connecting" === ty.get(M.y2, e)) && sy(e, l, a)
                let r = o.find((t) => t.hostId === e && (0, m.tPs)(t))
                if (t && null != r) {
                  let e = "connected" === l && null == a
                  ;(0, j._)(tS, {
                    action: i.CodexRemoteSshConnectionAction.CODEX_REMOTE_SSH_CONNECTION_ACTION_CONNECT,
                    result: e
                      ? i.CodexRemoteSshConnectionResult.CODEX_REMOTE_SSH_CONNECTION_RESULT_SUCCEEDED
                      : i.CodexRemoteSshConnectionResult.CODEX_REMOTE_SSH_CONNECTION_RESULT_FAILED,
                    source: i.CodexRemoteSshConnectionEventSource.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_SETTINGS,
                    connection: r,
                    connectionState: l,
                    ...(e
                      ? {}
                      : null == a
                        ? {
                            errorCategory:
                              i.CodexRemoteSshConnectionErrorCategory
                                .CODEX_REMOTE_SSH_CONNECTION_ERROR_CATEGORY_UNKNOWN,
                          }
                        : { connectionError: a }),
                  })
                }
              })
              .finally(o)
          }),
          (tv[150] = tS),
          (tv[151] = ty),
          (tv[152] = so),
          (tv[153] = sy),
          (tv[154] = eB))
        : (eB = tv[154])
      let sI = eB,
        sw = (e, t, n) => {
          sr || (t || t6(e), sI(e, t, n).catch(nE))
        }
      tv[155] !== n2 ||
      tv[156] !== ss ||
      tv[157] !== tA ||
      tv[158] !== nQ ||
      tv[159] !== tT ||
      tv[160] !== t_.state ||
      tv[161] !== tI ||
      tv[162] !== tR ||
      tv[163] !== nY ||
      tv[164] !== nJ ||
      tv[165] !== sv ||
      tv[166] !== eo ||
      tv[167] !== ei ||
      tv[168] !== ty ||
      tv[169] !== nn ||
      tv[170] !== sI ||
      tv[171] !== n0 ||
      tv[172] !== n1 ||
      tv[173] !== nd ||
      tv[174] !== n6 ||
      tv[175] !== nc ||
      tv[176] !== nB
        ? ((eQ = async (e) => {
            let { signal: t } = e,
              n = z.appServices.sshConnections
            if (
              (!nQ && (null == n || null == nB)) ||
              (nQ && (!nc || !nd || !tR || !ei || eo || null == tT || null == nY))
            )
              return
            let s = null == nJ ? null : (0, m.GGi)(nJ)
            if (null != s && !(0, m.cxl)(s)) {
              ;(n6(
                Error(
                  tA.formatMessage({
                    id: "settings.remoteConnections.remoteProjectPath.invalid",
                    defaultMessage: "Remote project folder must be an absolute path",
                  }),
                ),
              ),
                tI((0, t2.A)(n2), { replace: !0 }))
              return
            }
            let o = { controller: e, hostId: null, authenticated: !1 }
            t5.current = o
            let i = () => {
              nn((e) => (e === o.hostId ? null : e))
            }
            ;(t.addEventListener("abort", i, { once: !0 }),
              await (async () => {
                try {
                  let e
                  if (nQ && null != tT && null != nY) {
                    let n = await ss
                      .mutateAsync({ client_id: tT, pairing_code: nY })
                      .catch(() => (t.aborted || tI((0, t2.A)(n2), { replace: !0 }), null))
                    if (null == n || t.aborted) return
                    ;(await sv(), (e = (0, m.xOp)(n.environment_id)))
                  } else {
                    if (null == n || null == nB) return
                    let { hostId: t } = await n.add({
                      sshAlias: nB,
                      autoConnect: !1,
                      waitForMetadata: null != s && !n1,
                    })
                    e = t
                  }
                  if (t.aborted) return
                  if (((o.hostId = e), null == s)) {
                    ;(n1 && sI(e, !0).catch(nN), tI(n1 && n0 ? "/" : (0, t2.A)(n2), { replace: !0, state: t_.state }))
                    return
                  }
                  if (n1)
                    try {
                      await sI(e, !0)
                    } catch {
                      t.aborted || tI((0, t2.A)(n2), { replace: !0 })
                      return
                    }
                  if (t.aborted) return
                  let i = await (async function ({
                    scope: e,
                    hostId: t,
                    projectPath: n,
                    signal: s,
                    requireConnection: o,
                    activate: i,
                    onLoginRequired: l,
                    onConnectionRequired: a,
                  }) {
                    await e.query.snapshot(B.Mo, m.Q2Y.REMOTE_PROJECTS).getOrFetch()
                    let r = (0, J.UT)((0, B.F6)(e.get, m.Q2Y.REMOTE_PROJECTS) ?? [], t, n)
                    if (s.aborted) return null
                    if (o || null == r) {
                      if (
                        (o || "connected" === e.get(M.y2, t) || a(),
                        !(await (async function (e, t, n, s) {
                          if (n.aborted) return !1
                          let o = () => {},
                            i = () => {}
                          try {
                            return await new Promise((l) => {
                              ;((i = () => l(!1)),
                                n.addEventListener("abort", i, { once: !0 }),
                                (o = e.watch(({ get: e }) => {
                                  let n = e(M.y2, t),
                                    o = e(S.LH, t)
                                  o?.code === "login-required" ? s() : "connected" === n && null == o && l(!0)
                                })))
                            })
                          } finally {
                            ;(o(), n.removeEventListener("abort", i))
                          }
                        })(e, t, s, l)) || s.aborted)
                      )
                        return null
                      r = await (0, Y.y)().createRemote({
                        appearance: null,
                        hostId: t,
                        label: (0, m.OMH)(n),
                        remotePath: n,
                        reuseExisting: !0,
                      })
                    }
                    if (null == r || s.aborted) return null
                    let c = { type: "remote", projectId: (0, m.Np8)(r.id) }
                    return (i && (0, Q.yN)(e, { projectKind: "remote", projectId: r.id }), c)
                  })({
                    scope: ty,
                    hostId: e,
                    projectPath: s,
                    signal: t,
                    requireConnection: n1,
                    activate: n0,
                    onLoginRequired: () => {
                      ;((o.authenticated = !1), nn(e))
                    },
                    onConnectionRequired: () => {
                      ty.get(L.Id).info(
                        tA.formatMessage({
                          id: "settings.remoteConnections.remoteProjectPath.connectFirst",
                          defaultMessage: "Connect to the SSH host to finish adding this project",
                        }),
                      )
                    },
                  })
                  if (t.aborted) return
                  if (null == i) return void tI((0, t2.A)(n2), { replace: !0 })
                  n0 ||
                    ty
                      .get(L.Id)
                      .success(
                        tA.formatMessage({
                          id: "settings.remoteConnections.projectAdded",
                          defaultMessage: "Project added",
                        }),
                      )
                  let l = {
                    codexAppMode: "codex",
                    focusComposerNonce: Date.now(),
                    prefillComposerMode: "local",
                    prefillRemoteExecutionHostId: e,
                    project: i,
                  }
                  tI(n1 && n0 ? "/" : (0, t2.A)(n2), { replace: !0, state: n0 ? l : t_.state })
                } catch (e) {
                  t.aborted || (n6(e), tI((0, t2.A)(n2), { replace: !0 }))
                }
              })().finally(() => {
                ;(t.removeEventListener("abort", i), t5.current === o && (t5.current = null))
              }))
          }),
          (tv[155] = n2),
          (tv[156] = ss),
          (tv[157] = tA),
          (tv[158] = nQ),
          (tv[159] = tT),
          (tv[160] = t_.state),
          (tv[161] = tI),
          (tv[162] = tR),
          (tv[163] = nY),
          (tv[164] = nJ),
          (tv[165] = sv),
          (tv[166] = eo),
          (tv[167] = ei),
          (tv[168] = ty),
          (tv[169] = nn),
          (tv[170] = sI),
          (tv[171] = n0),
          (tv[172] = n1),
          (tv[173] = nd),
          (tv[174] = n6),
          (tv[175] = nc),
          (tv[176] = nB),
          (tv[177] = eQ))
        : (eQ = tv[177])
      let sN = (0, h.useEffectEvent)(eQ)
      tv[178] !== nQ ||
      tv[179] !== tT ||
      tv[180] !== nY ||
      tv[181] !== nJ ||
      tv[182] !== n0 ||
      tv[183] !== n1 ||
      tv[184] !== nB
        ? ((eY = JSON.stringify([nB, nY, null == nJ ? null : (0, m.GGi)(nJ), n1, n0, nQ ? tT : null])),
          (tv[178] = nQ),
          (tv[179] = tT),
          (tv[180] = nY),
          (tv[181] = nJ),
          (tv[182] = n0),
          (tv[183] = n1),
          (tv[184] = nB),
          (tv[185] = eY))
        : (eY = tv[185])
      let sE = eY,
        sR = !nQ || (nc && nd && tR && ei && !eo && null != tT)
      ;(tv[186] !== sN || tv[187] !== nu || tv[188] !== sR
        ? ((eJ = () => {
            if (nu || !sR) return
            let e = new AbortController()
            return (
              queueMicrotask(() => {
                e.signal.aborted || sN(e)
              }),
              () => e.abort()
            )
          }),
          (tv[186] = sN),
          (tv[187] = nu),
          (tv[188] = sR),
          (tv[189] = eJ))
        : (eJ = tv[189]),
        tv[190] !== sE || tv[191] !== nu || tv[192] !== sR
          ? ((e1 = [nu, sE, sR]), (tv[190] = sE), (tv[191] = nu), (tv[192] = sR), (tv[193] = e1))
          : (e1 = tv[193]),
        (0, h.useEffect)(eJ, e1),
        tv[194] !== es || tv[195] !== ty
          ? ((e0 = async (e) => {
              es.includes(e) || (await (0, em.VP)(ty, e))
            }),
            (tv[194] = es),
            (tv[195] = ty),
            (tv[196] = e0))
          : (e0 = tv[196]))
      let sO = e0
      tv[197] !== sh
        ? ((e2 = () => {
            sh()
          }),
          (tv[197] = sh),
          (tv[198] = e2))
        : (e2 = tv[198])
      let sL = e2
      tv[199] !== tA || tv[200] !== ty || tv[201] !== sy
        ? ((e3 = async (e) => {
            try {
              ;(await (0, b.V)(ty, e).logout(), sy(e, "error", { code: "login-required" }))
            } catch (t) {
              ;(K.v.warning("[remote-connections/settings] logout_failed", {
                safe: {},
                sensitive: { error: t, hostId: e },
              }),
                ty
                  .get(L.Id)
                  .danger(
                    tA.formatMessage({
                      id: "settings.remoteConnections.logout.error",
                      defaultMessage: "Failed to log out of connection",
                    }),
                    {
                      errorAnalytics: { toastId: "settings.remoteConnections.logout.error" },
                      id: "remote-connections-logout-error",
                    },
                  ))
            }
          }),
          (tv[199] = tA),
          (tv[200] = ty),
          (tv[201] = sy),
          (tv[202] = e3))
        : (e3 = tv[202])
      let sD = e3
      ;(tv[203] !== tE ? ((e4 = t8(tE)), (tv[203] = tE), (tv[204] = e4)) : (e4 = tv[204]),
        tv[205] !== e4.devicesTitle
          ? ((e5 = (0, s.jsx)(x.A, { ...e4.devicesTitle })), (tv[205] = e4.devicesTitle), (tv[206] = e5))
          : (e5 = tv[206]))
      let sP = e5
      tv[207] === Symbol.for("react.memo_cache_sentinel")
        ? ((e8 = (0, s.jsx)(x.A, { id: "settings.remoteConnections.add.short", defaultMessage: "Add" })),
          (tv[207] = e8))
        : (e8 = tv[207])
      let sk = e8
      ;(tv[208] !== ee || tv[209] !== sd
        ? ((e7 = (0, s.jsx)("span", {
            className: "inline-flex",
            children: (0, s.jsx)(N.$, { size: "toolbar", disabled: sd, onClick: ee, children: sk }),
          })),
          (tv[208] = ee),
          (tv[209] = sd),
          (tv[210] = e7))
        : (e7 = tv[210]),
        tv[211] !== su || tv[212] !== e7
          ? ((e9 = (0, s.jsx)(l.m, { content: su, children: e7 })), (tv[211] = su), (tv[212] = e7), (tv[213] = e9))
          : (e9 = tv[213]))
      let sT = e9
      tv[214] !== sL || tv[215] !== sr
        ? ((tt = (0, s.jsx)(N.$, { size: "toolbar", disabled: sr, onClick: sL, children: sk })),
          (tv[214] = sL),
          (tv[215] = sr),
          (tv[216] = tt))
        : (tt = tv[216])
      let sz = tt
      ;(tv[217] !== tb
        ? ((to = "control-this-mac" === tb ? (0, s.jsx)(s.Fragment, { children: (0, s.jsx)(eL, {}) }) : null),
          (tv[217] = tb),
          (tv[218] = to))
        : (to = tv[218]),
        tv[219] !== tb || tv[220] !== sP || tv[221] !== sc || tv[222] !== tE || tv[223] !== nd || tv[224] !== ed
          ? ((ti =
              nd && "access-other-devices" === tb && ed
                ? (0, s.jsxs)(F.X, {
                    children: [
                      (0, s.jsx)(G.ek, {
                        entry: (0, eN.CL)("access-other-devices", tE),
                        children: (0, s.jsx)(F.X.Header, { title: sP }),
                      }),
                      (0, s.jsx)(F.X.Content, {
                        children: (0, s.jsx)(X.t, {
                          children: (0, s.jsx)(R.A, {
                            spacing: "compact",
                            title: null,
                            description: (0, s.jsx)(x.A, {
                              id: "settings.remoteConnections.accessOtherDevices.setup.description",
                              defaultMessage: "Access and control other devices from this computer",
                            }),
                            illustration: (0, s.jsx)(_, { className: "h-6 w-auto text-default" }),
                            actions: (0, s.jsx)(N.$, {
                              color: "secondary",
                              size: "toolbar",
                              disabled: sc,
                              onClick: () => {
                                t4(!0)
                              },
                              children: (0, s.jsx)(x.A, {
                                id: "settings.remoteConnections.accessOtherDevices.setup.action",
                                defaultMessage: "Set up",
                              }),
                            }),
                          }),
                        }),
                      }),
                    ],
                  })
                : null),
            (tv[219] = tb),
            (tv[220] = sP),
            (tv[221] = sc),
            (tv[222] = tE),
            (tv[223] = nd),
            (tv[224] = ed),
            (tv[225] = ti))
          : (ti = tv[225]),
        tv[226] !== tb ||
        tv[227] !== sT ||
        tv[228] !== sP ||
        tv[229] !== sw ||
        tv[230] !== sD ||
        tv[231] !== sm ||
        tv[232] !== et ||
        tv[233] !== sc ||
        tv[234] !== nj ||
        tv[235] !== en ||
        tv[236] !== tE ||
        tv[237] !== tO ||
        tv[238] !== es ||
        tv[239] !== eo ||
        tv[240] !== ei ||
        tv[241] !== tz?.accessRequired ||
        tv[242] !== sl ||
        tv[243] !== no ||
        tv[244] !== ec ||
        !1 !== tv[245] ||
        tv[246] !== nd ||
        tv[247] !== ed
          ? ((tl =
              nd && "access-other-devices" === tb && !ed
                ? (0, s.jsxs)(F.X, {
                    children: [
                      (0, s.jsx)(G.ek, {
                        entry: (0, eN.CL)("access-other-devices", tE),
                        children: (0, s.jsx)(F.X.Header, {
                          title: sP,
                          actions: (0, s.jsxs)(s.Fragment, {
                            children: [
                              (0, s.jsx)(l.m, {
                                content: tO,
                                children: (0, s.jsx)(N.$, {
                                  "aria-label": tO,
                                  color: "ghost",
                                  size: "toolbar",
                                  uniform: !0,
                                  disabled: sc,
                                  onClick: () => {
                                    sm()
                                  },
                                  children: (0, s.jsx)(E.I, { "aria-hidden": !1, asset: a.S }),
                                }),
                              }),
                              et ? sT : null,
                            ],
                          }),
                        }),
                      }),
                      (0, s.jsxs)(F.X.Content, {
                        children: [
                          null,
                          nj
                            ? (0, s.jsx)(q.j, {
                                children: (0, s.jsx)(x.A, {
                                  id: "settings.remoteConnections.accessOtherDevices.loading",
                                  defaultMessage: "Loading devices\u2026",
                                }),
                              })
                            : null,
                          nj
                            ? null
                            : (0, s.jsx)(X.t, {
                                children: (0, s.jsxs)(s.Fragment, {
                                  children: [
                                    ec
                                      ? (0, s.jsx)(R.A, {
                                          spacing: "compact",
                                          title: null,
                                          description: (0, s.jsx)(x.A, {
                                            id: "settings.remoteConnections.accessOtherDevices.empty",
                                            defaultMessage: "No devices added yet",
                                          }),
                                          illustration: (0, s.jsx)(_, { className: "h-6 w-auto text-default" }),
                                          actions: sT,
                                        })
                                      : (0, s.jsx)(tq, {
                                          connections: en,
                                          disabled: sc,
                                          clientAuthorized: ei,
                                          showEmptyState: !1,
                                          remoteControlAllowedHostIds: es,
                                          onEditSshConnection: nw,
                                          onRemoveSshConnection: nI,
                                          onRenameRemoteControlConnection: async (e, t) => {
                                            await sl.mutateAsync({ envId: e, name: t })
                                          },
                                          onRequestDeleteRemoteControlConnection: no,
                                          onToggleConnection: sw,
                                          onRemoteControlAllowedForHost: n_,
                                          onLogoutConnection: (e) => {
                                            sD(e)
                                          },
                                          onAuthenticate: nA,
                                        }),
                                    eo
                                      ? (0, s.jsx)("div", {
                                          className: "p-3 text-sm text-secondary",
                                          children: (0, s.jsx)(x.A, {
                                            id: "settings.remoteControlConnections.authRequired",
                                            defaultMessage:
                                              "Sign in to ChatGPT, then refresh to load remote control environments",
                                          }),
                                        })
                                      : null,
                                  ],
                                }),
                              }),
                        ],
                      }),
                    ],
                  })
                : null),
            (tv[226] = tb),
            (tv[227] = sT),
            (tv[228] = sP),
            (tv[229] = sw),
            (tv[230] = sD),
            (tv[231] = sm),
            (tv[232] = et),
            (tv[233] = sc),
            (tv[234] = nj),
            (tv[235] = en),
            (tv[236] = tE),
            (tv[237] = tO),
            (tv[238] = es),
            (tv[239] = eo),
            (tv[240] = ei),
            (tv[241] = tz?.accessRequired),
            (tv[242] = sl),
            (tv[243] = no),
            (tv[244] = ec),
            (tv[245] = !1),
            (tv[246] = nd),
            (tv[247] = ed),
            (tv[248] = tl))
          : (tl = tv[248]),
        tv[249] !== tb ||
        tv[250] !== sz ||
        tv[251] !== sw ||
        tv[252] !== sD ||
        tv[253] !== sO ||
        tv[254] !== sM ||
        tv[255] !== sc ||
        tv[256] !== n4 ||
        tv[257] !== tE ||
        tv[258] !== es ||
        tv[259] !== ei ||
        tv[260] !== n3 ||
        tv[261] !== el ||
        tv[262] !== ty ||
        tv[263] !== nn
          ? ((ta =
              "ssh" === tb || "wsl" === tb
                ? (0, s.jsxs)(F.X, {
                    children: [
                      (0, s.jsx)(G.ek, {
                        entry: (0, eN.CL)(tb, tE),
                        children: (0, s.jsx)(F.X.Header, {
                          title:
                            "wsl" === tb
                              ? (0, s.jsx)(x.A, {
                                  id: "settings.remoteConnections.wsl.header.title",
                                  defaultMessage: "WSL connections",
                                })
                              : "macOS" !== tE
                                ? (0, s.jsx)(x.A, {
                                    id: "settings.remoteConnections.ssh.header.title.windows",
                                    defaultMessage: "SSH connections from this PC",
                                  })
                                : (0, s.jsx)(x.A, {
                                    id: "settings.remoteConnections.ssh.header.title",
                                    defaultMessage: "SSH connections from this Mac",
                                  }),
                          actions: "ssh" === tb && null != n3 && n3.length > 0 ? sz : null,
                        }),
                      }),
                      (0, s.jsx)(F.X.Content, {
                        children:
                          n4 || null == n3
                            ? (0, s.jsx)(q.j, {
                                children:
                                  "wsl" === tb
                                    ? (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.wsl.loading",
                                        defaultMessage: "Loading WSL connections\u2026",
                                      })
                                    : (0, s.jsx)(x.A, {
                                        id: "settings.remoteConnections.ssh.loading",
                                        defaultMessage: "Loading SSH connections\u2026",
                                      }),
                              })
                            : (0, s.jsx)(X.t, {
                                children:
                                  0 === n3.length
                                    ? (0, s.jsx)(R.A, {
                                        spacing: "compact",
                                        title: null,
                                        description: (0, s.jsx)(x.A, {
                                          id: "settings.remoteConnections.ssh.empty",
                                          defaultMessage: "Connect to a remote device through SSH connection",
                                        }),
                                        illustration: (0, s.jsx)(I, { className: "h-6 w-auto text-default" }),
                                        actions: sz,
                                      })
                                    : (0, s.jsx)(tq, {
                                        connections: n3,
                                        disabled: sc,
                                        clientAuthorized: ei,
                                        showEmptyState: !1,
                                        remoteControlAllowedHostIds: es,
                                        onEditSshConnection: (e) => {
                                          let t = el.find((t) => t.hostId === e)
                                          null != t && tV({ mode: "edit", hostId: e, draft: (0, ts.D0)(t) })
                                        },
                                        onRemoveSshConnection: sM,
                                        onRenameRemoteControlConnection: nM,
                                        onRequestDeleteRemoteControlConnection: nS,
                                        onToggleConnection: sw,
                                        onRemoteControlAllowedForHost: sO,
                                        onLogoutConnection: (e) => {
                                          sD(e)
                                        },
                                        onAuthenticate: (e) => {
                                          ;((0, A.Q_)(ty, e), nn(e))
                                        },
                                      }),
                              }),
                      }),
                    ],
                  })
                : null),
            (tv[249] = tb),
            (tv[250] = sz),
            (tv[251] = sw),
            (tv[252] = sD),
            (tv[253] = sO),
            (tv[254] = sM),
            (tv[255] = sc),
            (tv[256] = n4),
            (tv[257] = tE),
            (tv[258] = es),
            (tv[259] = ei),
            (tv[260] = n3),
            (tv[261] = el),
            (tv[262] = ty),
            (tv[263] = nn),
            (tv[264] = ta))
          : (ta = tv[264]),
        tv[265] !== tb || tv[266] !== to || tv[267] !== ti || tv[268] !== tl || tv[269] !== ta || tv[270] !== tj
          ? ((tr = (0, s.jsxs)(nv, { tabs: tj, activeTab: tb, children: [to, ti, tl, ta] })),
            (tv[265] = tb),
            (tv[266] = to),
            (tv[267] = ti),
            (tv[268] = tl),
            (tv[269] = ta),
            (tv[270] = tj),
            (tv[271] = tr))
          : (tr = tv[271]),
        tv[272] !== tG ||
        tv[273] !== tU ||
        tv[274] !== sS ||
        tv[275] !== el ||
        tv[276] !== st.isPending ||
        tv[277] !== ty
          ? ((tc =
              null != tG
                ? (0, s.jsx)(tn.U, {
                    open: !0,
                    draft: tG.draft,
                    existingConnections: el,
                    editingHostId: "edit" === tG.mode ? tG.hostId : null,
                    color: "edit" === tG.mode ? (tU?.[tG.hostId] ?? null) : null,
                    onOpenChange: (e) => {
                      e || (tV(null), ty.get(T.R)?.onCancel())
                    },
                    onSubmit: sS,
                    isSaving: st.isPending,
                  })
                : null),
            (tv[272] = tG),
            (tv[273] = tU),
            (tv[274] = sS),
            (tv[275] = el),
            (tv[276] = st.isPending),
            (tv[277] = ty),
            (tv[278] = tc))
          : (tc = tv[278]),
        tv[279] !== nK ||
        tv[280] !== n7.isPending ||
        tv[281] !== s_ ||
        tv[282] !== sA ||
        tv[283] !== sg ||
        tv[284] !== st.isPending ||
        tv[285] !== tX ||
        tv[286] !== tB ||
        tv[287] !== n6
          ? ((td = tB
              ? (0, s.jsx)(te, {
                  sshAliases: nK,
                  isSaving: st.isPending,
                  open: !0,
                  refreshing: n7.isPending,
                  onAddManually: () => {
                    ;(tQ(!1), tV({ mode: "add", draft: (0, ts.X1)() }))
                  },
                  onOpenChange: tQ,
                  onRefresh: () => {
                    sg().catch(n6)
                  },
                  onSave: s_,
                  onToggleAlias: sA,
                  selectedAliases: tX,
                })
              : null),
            (tv[279] = nK),
            (tv[280] = n7.isPending),
            (tv[281] = s_),
            (tv[282] = sA),
            (tv[283] = sg),
            (tv[284] = st.isPending),
            (tv[285] = tX),
            (tv[286] = tB),
            (tv[287] = n6),
            (tv[288] = td))
          : (td = tv[288]),
        tv[289] !== sn.isPending ||
        tv[290] !== $ ||
        tv[291] !== np ||
        tv[292] !== sC ||
        tv[293] !== sf ||
        tv[294] !== tR ||
        tv[295] !== sv ||
        tv[296] !== n9 ||
        tv[297] !== tW ||
        tv[298] !== nd ||
        tv[299] !== n6 ||
        tv[300] !== tY
          ? ((tu =
              nd && !tR && tY
                ? (0, s.jsx)(nt, {
                    connections: $,
                    refreshing: n9.isPending,
                    isSaving: sn.isPending,
                    open: !0,
                    onOpenChange: (e) => {
                      ;(tJ(e), e || tK([]))
                    },
                    onRefresh: () => {
                      let e = new Set($.map(ny))
                      sv()
                        .then((t) => {
                          let n = (0, g.Gj)({ addedRemoteControlEnvIds: np, remoteControlConnections: t })
                            .map(nb)
                            .filter((t) => !e.has(t))
                          tK((e) => d()([...e, ...n]))
                        })
                        .catch(n6)
                    },
                    onSave: sC,
                    onToggleConnection: sf,
                    selectedEnvIds: tW,
                  })
                : null),
            (tv[289] = sn.isPending),
            (tv[290] = $),
            (tv[291] = np),
            (tv[292] = sC),
            (tv[293] = sf),
            (tv[294] = tR),
            (tv[295] = sv),
            (tv[296] = n9),
            (tv[297] = tW),
            (tv[298] = nd),
            (tv[299] = n6),
            (tv[300] = tY),
            (tv[301] = tu))
          : (tu = tv[301]),
        tv[302] !== ss || tv[303] !== sx || tv[304] !== tT || tv[305] !== tR || tv[306] !== nd || tv[307] !== t1
          ? ((tm =
              nd && tR && t1 && null != tT
                ? (0, s.jsx)(nr, {
                    isPairingCodeDisabled: ss.isPending,
                    open: !0,
                    onOpenChange: t0,
                    onPairingCodeEntered: sx,
                  })
                : null),
            (tv[302] = ss),
            (tv[303] = sx),
            (tv[304] = tT),
            (tv[305] = tR),
            (tv[306] = nd),
            (tv[307] = t1),
            (tv[308] = tm))
          : (tm = tv[308]),
        tv[309] !== se.isPending || tv[310] !== sp || tv[311] !== nd || tv[312] !== t3
          ? ((tg =
              nd && t3
                ? (0, s.jsx)(t7, { authorizing: se.isPending, open: !0, onAuthorize: sp, onOpenChange: t4 })
                : null),
            (tv[309] = se.isPending),
            (tv[310] = sp),
            (tv[311] = nd),
            (tv[312] = t3),
            (tv[313] = tg))
          : (tg = tv[313]))
      let sH = null != t9
      return (
        tv[314] === Symbol.for("react.memo_cache_sentinel")
          ? ((th = (e) => {
              t5.current?.hostId === e && (t5.current.authenticated = !0)
            }),
            (tv[314] = th))
          : (th = tv[314]),
        tv[315] !== t9 || tv[316] !== t6 || tv[317] !== ty || tv[318] !== nn
          ? ((tf = (e) => {
              if (!e) {
                ;(null == t9 || t5.current?.authenticated || t6(t9), nn(null))
                let e = ty.get(T.R)
                e?.hostId === t9 && e.onCancel()
              }
            }),
            (tv[315] = t9),
            (tv[316] = t6),
            (tv[317] = ty),
            (tv[318] = nn),
            (tv[319] = tf))
          : (tf = tv[319]),
        tv[320] !== t9 || tv[321] !== sH || tv[322] !== tf
          ? ((tC = (0, s.jsx)(e6.$, { hostId: t9, open: sH, onAuthenticated: th, onOpenChange: tf })),
            (tv[320] = t9),
            (tv[321] = sH),
            (tv[322] = tf),
            (tv[323] = tC))
          : (tC = tv[323]),
        tv[324] !== sa || tv[325] !== ns || tv[326] !== sb || tv[327] !== no || tv[328] !== nd
          ? ((tx = nd
              ? (0, s.jsx)(nl, {
                  connection: ns,
                  open: null != ns,
                  isDeleting: sa.isPending,
                  onOpenChange: (e) => {
                    e || no(null)
                  },
                  onConfirm: () => {
                    sb()
                  },
                })
              : null),
            (tv[324] = sa),
            (tv[325] = ns),
            (tv[326] = sb),
            (tv[327] = no),
            (tv[328] = nd),
            (tv[329] = tx))
          : (tx = tv[329]),
        tv[330] !== tr ||
        tv[331] !== tc ||
        tv[332] !== td ||
        tv[333] !== tu ||
        tv[334] !== tm ||
        tv[335] !== tg ||
        tv[336] !== tC ||
        tv[337] !== tx
          ? ((tp = (0, s.jsxs)(s.Fragment, { children: [tr, tc, td, tu, tm, tg, tC, tx] })),
            (tv[330] = tr),
            (tv[331] = tc),
            (tv[332] = td),
            (tv[333] = tu),
            (tv[334] = tm),
            (tv[335] = tg),
            (tv[336] = tC),
            (tv[337] = tx),
            (tv[338] = tp))
          : (tp = tv[338]),
        tp
      )
    }
    function nb(e) {
      return e.envId
    }
    function ny(e) {
      return e.envId
    }
    function nS() {}
    async function nM() {}
    function nA() {}
    async function n_() {}
    function nI() {}
    function nw() {}
    function nN() {}
    function nE() {}
    function nR(e) {
      return (0, ts.AV)({ ...(0, ts.X1)(), targetKind: "alias", displayName: e, sshHost: e }, null)
    }
    function nO() {}
    function nL(e) {
      return e.envId
    }
    function nD(e, t) {
      return e.localeCompare(t)
    }
    async function nP(e) {
      return nW().deleteRemoteControlEnvironment(e)
    }
    async function nk(e) {
      return nW().renameRemoteControlEnvironment(e)
    }
    async function nT(e) {
      let { hostId: t, autoConnect: n } = e,
        s = z.appServices.remoteConnections
      if (null == s) throw Error("Remote connections are unavailable")
      return s.setAutoConnect({ hostId: t, autoConnect: n })
    }
    function nz(e) {
      return (0, $.P)().save(e)
    }
    async function nH() {
      return nW().authorizeRemoteControl()
    }
    async function nV() {
      return nW().refreshRemoteControl()
    }
    function nU() {
      return (0, $.P)().discover()
    }
    function nG() {
      return (0, $.P)().refresh()
    }
    function nF(e) {
      return e.alias
    }
    function nq(e) {
      return (0, ts.AV)((0, ts.D0)(e), e)
    }
    function nZ(e) {
      return e.envId
    }
    function nX(e) {
      let t = (0, o.c)(3),
        { authRequired: n, refreshRequired: i, updating: l } = e
      if (l) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.add.disabled.updating",
                defaultMessage: "Wait for the current connection update to finish",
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
            ? ((e = (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.add.disabled.authRequired",
                defaultMessage: "Sign in to ChatGPT, then refresh to add a device",
              })),
              (t[1] = e))
            : (e = t[1]),
          e
        )
      }
      if (i) {
        let e
        return (
          t[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(x.A, {
                id: "settings.remoteConnections.add.disabled.refreshRequired",
                defaultMessage: "Refresh connections before adding a device",
              })),
              (t[2] = e))
            : (e = t[2]),
          e
        )
      }
      return null
    }
    function n$(e, t) {
      return e.displayName.localeCompare(t.displayName, void 0, { numeric: !0 })
    }
    function nW() {
      let e = z.appServices.remoteConnections
      if (null == e) throw Error("Remote control connections are unavailable")
      return e
    }
  },
  FjhA(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      i = n("JyQW"),
      l = n("fo2r"),
      a = n("AApV"),
      r = n("Uokk"),
      c = n("VsZQ"),
      d = n("ygO2"),
      u = n("bVeK"),
      m = n("nzx4"),
      g = n("H2L8"),
      h = n("punB"),
      f = n("dDkj"),
      C = n("lT8Y"),
      x = n("O68I")
    function p(e) {
      let t,
        n,
        i,
        a,
        r = (0, o.c)(10)
      r[0] !== e ? (({ hostId: t, ...n } = e), (r[0] = e), (r[1] = t), (r[2] = n)) : ((t = r[1]), (n = r[2]))
      let d = (0, c.A)(),
        m = (0, l._U)(x.o, t),
        g = n.embedded ? "start" : "end"
      return (
        r[3] !== d
          ? ((i = d.formatMessage({
              id: "codex.remoteHostColorPicker.pickerAriaLabel",
              defaultMessage: "Change connection color",
            })),
            (r[3] = d),
            (r[4] = i))
          : (i = r[4]),
        r[5] !== m || r[6] !== n || r[7] !== g || r[8] !== i
          ? ((a = (0, s.jsx)(v, { ...n, align: g, label: i, icon: u.ZEl, defaultColor: m })),
            (r[5] = m),
            (r[6] = n),
            (r[7] = g),
            (r[8] = i),
            (r[9] = a))
          : (a = r[9]),
        a
      )
    }
    function v(e) {
      let t,
        n,
        l,
        u,
        x,
        p,
        v,
        j,
        b,
        y,
        S,
        M,
        A,
        _,
        I = (0, o.c)(45),
        { align: w, icon: N, label: E, color: R, defaultColor: O, disabled: L, embedded: D, onChange: P } = e,
        k = void 0 !== L && L,
        T = void 0 !== D && D,
        z = (0, c.A)(),
        H = (0, f.P)(),
        V = (0, f._)(H)
      I[0] !== O || I[1] !== V ? ((t = (0, g.uG)(O, V) ?? void 0), (I[0] = O), (I[1] = V), (I[2] = t)) : (t = I[2])
      let U = t,
        [G, F] = (0, a.useState)(!1),
        q = T ? "ghostActive" : "secondary",
        Z = T ? "inputSegment" : "settingsSelect",
        X = !T
      return (
        I[3] !== R || I[4] !== U || I[5] !== V
          ? ((n = (0, g.uG)(R, V) ?? U), (I[3] = R), (I[4] = U), (I[5] = V), (I[6] = n))
          : (n = I[6]),
        I[7] !== n ? ((l = { color: n }), (I[7] = n), (I[8] = l)) : (l = I[8]),
        I[9] !== N || I[10] !== l
          ? ((u = (0, s.jsx)(N, { style: l })), (I[9] = N), (I[10] = l), (I[11] = u))
          : (u = I[11]),
        I[12] !== k || I[13] !== E || I[14] !== q || I[15] !== Z || I[16] !== X || I[17] !== u
          ? ((x = (0, s.jsx)(d.$, {
              color: q,
              size: Z,
              uniform: X,
              type: "button",
              disabled: k,
              "aria-label": E,
              children: u,
            })),
            (I[12] = k),
            (I[13] = E),
            (I[14] = q),
            (I[15] = Z),
            (I[16] = X),
            (I[17] = u),
            (I[18] = x))
          : (x = I[18]),
        I[19] !== E || I[20] !== G || I[21] !== x
          ? ((p = (0, s.jsx)(m.Wv, {
              asChild: !0,
              children: (0, s.jsx)(i.m, { disabled: G, content: E, children: x }),
            })),
            (I[19] = E),
            (I[20] = G),
            (I[21] = x),
            (I[22] = p))
          : (p = I[22]),
        I[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, s.jsx)(m.eO, {
              className: "px-2 py-1 text-sm text-default select-none",
              children: (0, s.jsx)(r.A, { ...C.Wn }),
            })),
            (I[23] = v))
          : (v = I[23]),
        I[24] !== R ? ((j = (0, g.sj)(R) ?? void 0), (I[24] = R), (I[25] = j)) : (j = I[25]),
        I[26] !== z
          ? ((b = z.formatMessage({
              id: "codex.remoteHostColorPicker.reset",
              defaultMessage: "Reset to default connection color",
            })),
            (I[26] = z),
            (I[27] = b))
          : (b = I[27]),
        I[28] !== z
          ? ((y = z.formatMessage({ id: "codex.remoteHostColorPicker.colors", defaultMessage: "Connection colors" })),
            (I[28] = z),
            (I[29] = y))
          : (y = I[29]),
        I[30] !== P
          ? ((S = (e) => {
              ;(P((0, g.AH)(e)), F(!1))
            }),
            (I[30] = P),
            (I[31] = S))
          : (S = I[31]),
        I[32] !== U || I[33] !== j || I[34] !== b || I[35] !== y || I[36] !== S
          ? ((M = (0, s.jsx)(h.L, {
              color: j,
              defaultSwatchColor: U,
              defaultSwatchLabel: b,
              groupAriaLabel: y,
              onColorChange: S,
            })),
            (I[32] = U),
            (I[33] = j),
            (I[34] = b),
            (I[35] = y),
            (I[36] = S),
            (I[37] = M))
          : (M = I[37]),
        I[38] !== w || I[39] !== M
          ? ((A = (0, s.jsxs)(m.hl, { align: w, size: "content", className: "gap-1 p-2", children: [v, M] })),
            (I[38] = w),
            (I[39] = M),
            (I[40] = A))
          : (A = I[40]),
        I[41] !== G || I[42] !== p || I[43] !== A
          ? ((_ = (0, s.jsxs)(m.AM, { modal: !0, open: G, onOpenChange: F, children: [p, A] })),
            (I[41] = G),
            (I[42] = p),
            (I[43] = A),
            (I[44] = _))
          : (_ = I[44]),
        _
      )
    }
    n.d(
      t,
      {},
      {
        IN: p,
        UX: function (e) {
          let t,
            n,
            i = (0, o.c)(6),
            { hostId: l, color: a, disabled: c, onChange: d } = e
          return (
            i[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)("span", {
                  className: "text-xs font-medium text-default select-none",
                  children: (0, s.jsx)(r.A, { id: "codex.remoteConnectionEditor.color", defaultMessage: "Color" }),
                })),
                (i[0] = t))
              : (t = i[0]),
            i[1] !== a || i[2] !== c || i[3] !== l || i[4] !== d
              ? ((n = (0, s.jsxs)("div", {
                  className: "flex items-center justify-between gap-2",
                  children: [t, (0, s.jsx)(p, { hostId: l, color: a, disabled: c, onChange: d })],
                })),
                (i[1] = a),
                (i[2] = c),
                (i[3] = l),
                (i[4] = d),
                (i[5] = n))
              : (n = i[5]),
            n
          )
        },
        a0: v,
      },
    )
  },
  kTQn(e, t, n) {
    var s = n("fo2r"),
      o = n("H5Qk"),
      i = n("mUEW"),
      l = n("wLMK"),
      a = n("XYHU"),
      r = n("OWtl"),
      c = n("jBHQ"),
      d = n("xS4d"),
      u = n("h6i7"),
      m = n("lT8Y"),
      g = n("PIwo"),
      h = n("jPTz"),
      f = n("uodG")
    let C = (0, o.YK)({
        otherDevices: {
          id: "settings.remoteConnections.tabs.accessOtherDevices",
          defaultMessage: "Control other devices",
        },
        thisMac: { id: "settings.remoteConnections.tabs.controlThisMac", defaultMessage: "Control this Mac" },
        thisPc: { id: "settings.remoteConnections.tabs.controlThisMac.windows", defaultMessage: "Control this PC" },
        ssh: { id: "settings.remoteConnections.tabs.ssh", defaultMessage: "SSH" },
        wsl: { id: "settings.remoteConnections.tabs.wsl", defaultMessage: "WSL" },
        keepLiveMac: {
          id: "settings.remoteConnections.localHost.keepLive.label",
          defaultMessage: "Keep this Mac awake",
        },
        keepLivePc: {
          id: "settings.remoteConnections.localHost.keepLive.label.windows",
          defaultMessage: "Keep this PC awake",
        },
        keepLiveDescription: {
          id: "settings.remoteConnections.localHost.keepLive.description",
          defaultMessage: "Prevent sleep when computer is plugged in and remote access is enabled",
        },
        allowConnections: {
          id: "settings.remoteConnections.localHost.remoteControl.label.oneToOnePairing",
          defaultMessage: "Allow connections",
        },
        allowDiscovery: {
          id: "settings.remoteConnections.localHost.remoteControl.label",
          defaultMessage: "Allow this device to be discovered and controlled",
        },
        allowDiscoveryDescription: {
          id: "settings.remoteConnections.localHost.remoteControl.description",
          defaultMessage: "Authorized devices on your ChatGPT account can discover and control this device",
        },
      }),
      x = (0, s.i1)(r.u, (e, { get: t }) => {
        let n = (0, a.tR)(t(l.V, { enabled: !1 }).data?.platform),
          s = []
        if (e.includes("remotes")) {
          let e = (0, h.A)("remotes")
          s.push({ ...m.Ef, path: e }, { ...m.ju, path: e }, { ...m.Hk, path: e })
        }
        for (let o of e) {
          if ("access-other-devices" === o) {
            let e = t(d.h9)
            if (null == e || !(0, f.Z)({ remoteControlConnectionsState: e, slingshotEnabled: t(c.P, g.i2) })) continue
          }
          "remotes" !== o && "control-this-mac" !== o && s.push(p(o, n))
        }
        if (e.includes("control-this-mac")) {
          let e = t(u.n5, { enabled: !1 }).data?.mobileSetupCompleted
          ;(void 0 !== e && s.push(p("control-this-mac", n)), !0 === e && s.push(v(n), j(t(c.P, i.Qg))))
        }
        return s
      })
    function p(e, t) {
      let n = {
        "access-other-devices": C.otherDevices,
        "control-this-mac": "macOS" === t ? C.thisMac : C.thisPc,
        remotes: m.Ef.title,
        ssh: C.ssh,
        wsl: C.wsl,
      }
      return { section: "connections", path: (0, h.A)(e), id: `connections-${e}`, title: n[e] }
    }
    function v(e) {
      return {
        section: "connections",
        path: (0, h.A)("control-this-mac"),
        id: "connections-keep-computer-awake",
        title: "macOS" === e ? C.keepLiveMac : C.keepLivePc,
        description: C.keepLiveDescription,
      }
    }
    function j(e) {
      return {
        section: "connections",
        path: (0, h.A)("control-this-mac"),
        id: "connections-allow-device-connections",
        title: e ? C.allowConnections : C.allowDiscovery,
        description: e ? void 0 : C.allowDiscoveryDescription,
      }
    }
    n.d(t, {}, { CL: p, V4: x, XZ: j, Yi: v })
  },
  pO0d(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      i = n("VsZQ"),
      l = n("Uokk"),
      a = n("AWNZ"),
      r = n("DDOY")
    function c(e, t) {
      return void 0 !== t || null == e.description ? t : (0, s.jsx)(d, { title: e.description })
    }
    function d(e) {
      let t,
        n = (0, o.c)(2),
        { title: i } = e
      return (
        n[0] !== i
          ? ((t =
              "localizedText" in i ? (0, s.jsx)(s.Fragment, { children: i.localizedText }) : (0, s.jsx)(l.A, { ...i })),
            (n[0] = i),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    n.d(
      t,
      {},
      {
        Ct: d,
        GC: function (e) {
          let t,
            n,
            i,
            l,
            r,
            u,
            m,
            g,
            h,
            f = (0, o.c)(19)
          f[0] !== e
            ? (({ entry: n, anchored: r, description: t, renderLabel: l, ...i } = e),
              (f[0] = e),
              (f[1] = t),
              (f[2] = n),
              (f[3] = i),
              (f[4] = l),
              (f[5] = r))
            : ((t = f[1]), (n = f[2]), (i = f[3]), (l = f[4]), (r = f[5]))
          let C = void 0 === r || r
          f[6] !== n.title ? ((u = (0, s.jsx)(d, { title: n.title })), (f[6] = n.title), (f[7] = u)) : (u = f[7])
          let x = u,
            p = C ? n.id : void 0
          return (
            f[8] !== x || f[9] !== l ? ((m = null == l ? x : l(x)), (f[8] = x), (f[9] = l), (f[10] = m)) : (m = f[10]),
            f[11] !== t || f[12] !== n ? ((g = c(n, t)), (f[11] = t), (f[12] = n), (f[13] = g)) : (g = f[13]),
            f[14] !== i || f[15] !== p || f[16] !== m || f[17] !== g
              ? ((h = (0, s.jsx)(a.ic, { ...i, searchAnchor: p, label: m, description: g })),
                (f[14] = i),
                (f[15] = p),
                (f[16] = m),
                (f[17] = g),
                (f[18] = h))
              : (h = f[18]),
            h
          )
        },
        ek: function (e) {
          let t,
            n,
            l = (0, o.c)(8),
            { entry: a, anchored: c, className: d, children: u } = e,
            m = void 0 === c || c,
            g = (0, i.A)()
          return (
            l[0] !== m || l[1] !== a || l[2] !== g
              ? ((t = m && {
                  id: a.id,
                  "data-settings-search-entry": a.id,
                  tabIndex: -1,
                  role: "group",
                  "aria-label": (0, r.hz)(g, a.title),
                }),
                (l[0] = m),
                (l[1] = a),
                (l[2] = g),
                (l[3] = t))
              : (t = l[3]),
            l[4] !== u || l[5] !== d || l[6] !== t
              ? ((n = (0, s.jsx)("div", { ...t, className: d, children: u })),
                (l[4] = u),
                (l[5] = d),
                (l[6] = t),
                (l[7] = n))
              : (n = l[7]),
            n
          )
        },
        iu: function (e) {
          let t,
            n,
            i,
            l = (0, o.c)(6)
          return (
            l[0] !== e ? (({ action: t, ...n } = e), (l[0] = e), (l[1] = t), (l[2] = n)) : ((t = l[1]), (n = l[2])),
            l[3] !== t || l[4] !== n
              ? ((i = (0, s.jsx)(a.ic, { ...n, control: t })), (l[3] = t), (l[4] = n), (l[5] = i))
              : (i = l[5]),
            i
          )
        },
        kk: function (e) {
          let t,
            n,
            i,
            l,
            r,
            u,
            m,
            g,
            h,
            f = (0, o.c)(19)
          f[0] !== e
            ? (({ entry: n, anchored: r, description: t, renderLabel: l, ...i } = e),
              (f[0] = e),
              (f[1] = t),
              (f[2] = n),
              (f[3] = i),
              (f[4] = l),
              (f[5] = r))
            : ((t = f[1]), (n = f[2]), (i = f[3]), (l = f[4]), (r = f[5]))
          let C = void 0 === r || r
          f[6] !== n.title ? ((u = (0, s.jsx)(d, { title: n.title })), (f[6] = n.title), (f[7] = u)) : (u = f[7])
          let x = u,
            p = C ? n.id : void 0
          return (
            f[8] !== x || f[9] !== l ? ((m = null == l ? x : l(x)), (f[8] = x), (f[9] = l), (f[10] = m)) : (m = f[10]),
            f[11] !== t || f[12] !== n ? ((g = c(n, t)), (f[11] = t), (f[12] = n), (f[13] = g)) : (g = f[13]),
            f[14] !== i || f[15] !== p || f[16] !== m || f[17] !== g
              ? ((h = (0, s.jsx)(a.kG, { ...i, searchAnchor: p, label: m, description: g })),
                (f[14] = i),
                (f[15] = p),
                (f[16] = m),
                (f[17] = g),
                (f[18] = h))
              : (h = f[18]),
            h
          )
        },
      },
    )
  },
  BSnr(e, t, n) {
    n.d(t, { X: () => l })
    var s = n("alUj"),
      o = n("niyd"),
      i = n("on57")
    let l = Object.assign(
      function (e) {
        let t,
          n,
          l = (0, o.c)(6),
          { children: a, id: r, className: c } = e
        return (
          l[0] !== c ? ((t = (0, i.A)("flex flex-col", c)), (l[0] = c), (l[1] = t)) : (t = l[1]),
          l[2] !== a || l[3] !== r || l[4] !== t
            ? ((n = (0, s.jsx)("section", { id: r, className: t, children: a })),
              (l[2] = a),
              (l[3] = r),
              (l[4] = t),
              (l[5] = n))
            : (n = l[5]),
          n
        )
      },
      {
        Header: function (e) {
          let t,
            n,
            l,
            a,
            r,
            c,
            d,
            u = (0, o.c)(36),
            {
              title: m,
              subtitle: g,
              actions: h,
              actionsAlignment: f,
              className: C,
              size: x,
              showDivider: p,
              titleGap: v,
              spacing: j,
              subtitlePlacement: b,
              subtitleWrap: y,
            } = e,
            S = void 0 === x ? "default" : x,
            M = void 0 === j ? "default" : j,
            A = void 0 === b ? "below-title" : b,
            _ = void 0 === y ? "balance" : y,
            I = null != m,
            w = null != g,
            N = null != h,
            E = "compact" === S
          u[0] !== E || u[1] !== S || u[2] !== g || u[3] !== A || u[4] !== _
            ? ((t = g
                ? (0, s.jsx)("div", {
                    className: (0, i.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === _ ? "text-balance" : "text-wrap",
                      E && "text-xs leading-4",
                      "overview" === S && "text-settings-overview-subtitle",
                      !E && "overview" !== S && "text-sm leading-[18px]",
                      "below-header" === A && "w-full",
                    ),
                    children: g,
                  })
                : null),
              (u[0] = E),
              (u[1] = S),
              (u[2] = g),
              (u[3] = A),
              (u[4] = _),
              (u[5] = t))
            : (t = u[5])
          let R = t
          if (!I && !w && !N) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(s.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let O =
              I &&
              (void 0 === p || p) &&
              "overview" !== S &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            L = "below-header" === A ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            D = w && "compact" === M && "pb-2",
            P = w && "compact" !== M && "pb-3",
            k = !w && "overview" === S && "items-center pb-3"
          u[7] !== C ||
          u[8] !== w ||
          u[9] !== E ||
          u[10] !== S ||
          u[11] !== M ||
          u[12] !== D ||
          u[13] !== P ||
          u[14] !== k ||
          u[15] !== O ||
          u[16] !== L
            ? ((n = (0, i.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                O,
                L,
                D,
                P,
                k,
                !w &&
                  "overview" !== S &&
                  (0, i.A)("items-center pb-1.5", "compact" === M ? "min-h-8" : "min-h-toolbar"),
                w && E && "items-center",
                w && !E && "items-start",
                C,
              )),
              (u[7] = C),
              (u[8] = w),
              (u[9] = E),
              (u[10] = S),
              (u[11] = M),
              (u[12] = D),
              (u[13] = P),
              (u[14] = k),
              (u[15] = O),
              (u[16] = L),
              (u[17] = n))
            : (n = u[17])
          let T =
            "none" === (void 0 === v ? "default" : v)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== T ? ((l = (0, i.A)("flex min-w-0 flex-1 flex-col", T)), (u[18] = T), (u[19] = l)) : (l = u[19]),
            u[20] !== w || u[21] !== S || u[22] !== m
              ? ((a = m
                  ? (0, s.jsx)("div", {
                      className: (0, i.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === S ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === S && "text-sm leading-[18px]",
                        ("large" === S || ("default" === S && w)) && "text-lg",
                        ("base" === S || ("default" === S && !w)) && "text-base",
                      ),
                      children: m,
                    })
                  : null),
                (u[20] = w),
                (u[21] = S),
                (u[22] = m),
                (u[23] = a))
              : (a = u[23]))
          let z = "below-title" === A ? R : null
          ;(u[24] !== l || u[25] !== a || u[26] !== z
            ? ((r = (0, s.jsxs)("div", { className: l, children: [a, z] })),
              (u[24] = l),
              (u[25] = a),
              (u[26] = z),
              (u[27] = r))
            : (r = u[27]),
            u[28] !== h || u[29] !== f
              ? ((c = h
                  ? (0, s.jsx)("div", {
                      className: (0, i.A)("flex items-center gap-2", "end" === f && "self-end"),
                      children: h,
                    })
                  : null),
                (u[28] = h),
                (u[29] = f),
                (u[30] = c))
              : (c = u[30]))
          let H = "below-header" === A ? R : null
          return (
            u[31] !== n || u[32] !== r || u[33] !== c || u[34] !== H
              ? ((d = (0, s.jsxs)("div", { className: n, children: [r, c, H] })),
                (u[31] = n),
                (u[32] = r),
                (u[33] = c),
                (u[34] = H),
                (u[35] = d))
              : (d = u[35]),
            d
          )
        },
        Content: function (e) {
          let t,
            n,
            l = (0, o.c)(5),
            { children: a, className: r } = e
          return (
            l[0] !== r ? ((t = (0, i.A)("flex flex-col gap-1.5", r)), (l[0] = r), (l[1] = t)) : (t = l[1]),
            l[2] !== a || l[3] !== t
              ? ((n = (0, s.jsx)("div", { className: t, children: a })), (l[2] = a), (l[3] = t), (l[4] = n))
              : (n = l[4]),
            n
          )
        },
        Footer: function (e) {
          let t,
            n,
            l = (0, o.c)(6),
            { children: a, className: r, variant: c } = e,
            d =
              "action" === (void 0 === c ? "description" : c)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            l[0] !== r || l[1] !== d
              ? ((t = (0, i.A)("text-balance text-secondary", d, r)), (l[0] = r), (l[1] = d), (l[2] = t))
              : (t = l[2]),
            l[3] !== a || l[4] !== t
              ? ((n = (0, s.jsx)("div", { className: t, children: a })), (l[3] = a), (l[4] = t), (l[5] = n))
              : (n = l[5]),
            n
          )
        },
      },
    )
  },
  DDOY(e, t, n) {
    var s = n("To5n"),
      o = n("iiZm")
    function i(e, t, n) {
      return "localizedText" in t ? t.localizedText : e.formatMessage(t, n ?? t.values)
    }
    function l(e) {
      let t = (0, o.WE)(e.replaceAll("\u2013", "-"))
      return (e) => t(e.replaceAll("\u2013", "-"))
    }
    n.d(
      t,
      {},
      {
        Xl: function (e, t, n) {
          let o = (0, s.Rr)(e),
            i = new URLSearchParams(o.search)
          for (let [e, t] of Object.entries(n ?? {})) i.set(e, t)
          return (0, s.AO)({ ...o, search: i.toString(), hash: t })
        },
        aM: l,
        hr: function (e) {
          return e.join("")
        },
        hz: i,
        s9: function (e, t, n) {
          let s = n.trim()
          if (0 === s.length) return []
          let o = l(s),
            a = s.toLocaleLowerCase(t.locale)
          return e
            .flatMap((e) => {
              let n = i(t, e.title),
                s = o(n),
                l =
                  null != e.description &&
                  i(t, e.description, e.descriptionSearchValues).toLocaleLowerCase(t.locale).includes(a),
                r = [...(e.options ?? []), ...(e.keywords ?? [])].some((e) => o(i(t, e)) > 0)
              return 0 !== s || l || r
                ? [
                    {
                      id: e.id,
                      label: n,
                      score: s,
                      sectionSlug: e.section,
                      ...(null != e.path && { path: e.path }),
                      searchParams: e.searchParams,
                    },
                  ]
                : []
            })
            .sort((e, t) => t.score - e.score)
            .map(({ score: e, ...t }) => t)
        },
      },
    )
  },
  D1V6(e, t, n) {
    var s = n("oiJW"),
      o = n("ReGc"),
      i = n("AAtN")
    let l = "/codex/desktop-auth",
      a = "codex_streamlined_login"
    function r(e, t, n, s, o, i, l) {
      ;(t && e.searchParams.set("allowed_workspace_id", t),
        n && e.searchParams.set("codex_app_version", n),
        s && e.searchParams.set("current_workspace_id", s),
        o && e.searchParams.set("login_hint", o),
        i && (e.searchParams.set("source_surface_stable_id", i), l && e.searchParams.set("codex_origin_stable_id", i)))
    }
    n.d(
      t,
      {},
      {
        Z: function ({
          allowedWorkspaceId: e,
          authUrl: t,
          codexAppVersion: n,
          currentWorkspaceId: o,
          desktopAuthOrigin: c,
          loginHint: d,
          sourceSurfaceStableId: u = s.StableID.get(i.E),
          includeCodexOriginStableId: m = !1,
          useDesktopAuth: g,
          useStreamlinedLoginUx: h,
        }) {
          let f = !!(e || n || o || d || u)
          if (!f && !g && !h) return t
          try {
            let s = new URL(t)
            if (s.pathname === l) {
              let t = s.searchParams.get("authorize_url")
              if (f && t) {
                let i = new URL(t)
                ;(r(i, e, n, o, d, u, m), s.searchParams.set("authorize_url", i.toString()))
              }
              return (h && s.searchParams.set(a, "true"), s.toString())
            }
            if ((f && r(s, e, n, o, d, u, m), h && s.searchParams.set(a, "true"), !g)) return s.toString()
            let i = new URL(l, c?.trim() || "https://chatgpt.com")
            return (i.searchParams.set("authorize_url", s.toString()), h && i.searchParams.set(a, "true"), i.toString())
          } catch {
            return t
          }
        },
        y: function (e) {
          return e.get(o.a).data?.version
        },
      },
    )
  },
  lJwT(e, t, n) {
    var s = n("GaA7")
    n.d(
      t,
      {},
      {
        P: function () {
          let e = s.appServices?.sshConnections
          if (null == e) throw Error("SSH connections are unavailable on this host")
          return e
        },
      },
    )
  },
  punB(e, t, n) {
    var s = n("alUj"),
      o = n("niyd"),
      i = n("on57"),
      l = n("VsZQ"),
      a = n("ygO2"),
      r = n("SVco"),
      c = n("H2L8")
    n.d(
      t,
      {},
      {
        L: function (e) {
          let t,
            n,
            d,
            u = (0, o.c)(13),
            {
              color: m,
              defaultSwatchColor: g,
              defaultSwatchLabel: h,
              disabled: f,
              groupAriaLabel: C,
              onColorChange: x,
            } = e,
            p = void 0 !== f && f,
            v = (0, l.A)()
          return (
            u[0] !== C || u[1] !== v
              ? ((t = C ?? v.formatMessage({ id: "symbolPicker.icons.colors", defaultMessage: "Icon colors" })),
                (u[0] = C),
                (u[1] = v),
                (u[2] = t))
              : (t = u[2]),
            u[3] !== m || u[4] !== g || u[5] !== h || u[6] !== p || u[7] !== v || u[8] !== x
              ? ((n = r.K.map((e) =>
                  (0, s.jsx)(
                    a.$,
                    {
                      color: m === e ? "secondary" : "ghost",
                      size: "iconCircle",
                      radius: "full",
                      disabled: p,
                      "aria-label":
                        "black" === e && null != h
                          ? h
                          : v.formatMessage(
                              {
                                id: "codex.projectAppearance.color.option.aria_label",
                                defaultMessage: "Use {colorName}",
                              },
                              { colorName: (0, r.E)(v, e) },
                            ),
                      "aria-pressed": m === e,
                      onClick: () => x(e),
                      children: (0, s.jsx)("span", {
                        className: (0, i.A)(
                          "size-6 rounded-full",
                          "black" === e && null != g ? void 0 : c.Fi[e].swatchClassName,
                        ),
                        style: "black" === e && null != g ? { backgroundColor: g } : void 0,
                        "aria-hidden": !0,
                      }),
                    },
                    e,
                  ),
                )),
                (u[3] = m),
                (u[4] = g),
                (u[5] = h),
                (u[6] = p),
                (u[7] = v),
                (u[8] = x),
                (u[9] = n))
              : (n = u[9]),
            u[10] !== t || u[11] !== n
              ? ((d = (0, s.jsx)("div", {
                  className: "flex items-center justify-between gap-1 select-none",
                  role: "group",
                  "aria-label": t,
                  children: n,
                })),
                (u[10] = t),
                (u[11] = n),
                (u[12] = d))
              : (d = u[12]),
            d
          )
        },
      },
    )
  },
}
//# sourceMappingURL=961101.d68d0658d6.js.map
