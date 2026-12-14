export const __rspack_esm_ids = [313967]
export const __webpack_modules__ = {
  d5o7(e, t, a) {
    e.exports = a.p + "assets/onepassword.7a2acf6c79.png"
  },
  WsLL(e, t, a) {
    var s,
      n,
      i =
        (((s = {}).WALLET_CARD_ENROLLMENT_ENTRYPOINT_UNSPECIFIED = "WALLET_CARD_ENROLLMENT_ENTRYPOINT_UNSPECIFIED"),
        (s.WALLET_CARD_ENROLLMENT_ENTRYPOINT_CUSTOMIZE = "WALLET_CARD_ENROLLMENT_ENTRYPOINT_CUSTOMIZE"),
        (s.WALLET_CARD_ENROLLMENT_ENTRYPOINT_CONVERSATION = "WALLET_CARD_ENROLLMENT_ENTRYPOINT_CONVERSATION"),
        (s.WALLET_CARD_ENROLLMENT_ENTRYPOINT_SETTINGS = "WALLET_CARD_ENROLLMENT_ENTRYPOINT_SETTINGS"),
        (s.UNRECOGNIZED = "UNRECOGNIZED"),
        s),
      o =
        (((n = {}).WALLET_ENROLLMENT_STAGE_UNSPECIFIED = "WALLET_ENROLLMENT_STAGE_UNSPECIFIED"),
        (n.WALLET_ENROLLMENT_STAGE_INTRO = "WALLET_ENROLLMENT_STAGE_INTRO"),
        (n.WALLET_ENROLLMENT_STAGE_OPENING = "WALLET_ENROLLMENT_STAGE_OPENING"),
        (n.WALLET_ENROLLMENT_STAGE_CARD_DETAILS = "WALLET_ENROLLMENT_STAGE_CARD_DETAILS"),
        (n.WALLET_ENROLLMENT_STAGE_CARD_SCANNER = "WALLET_ENROLLMENT_STAGE_CARD_SCANNER"),
        (n.WALLET_ENROLLMENT_STAGE_BILLING = "WALLET_ENROLLMENT_STAGE_BILLING"),
        (n.WALLET_ENROLLMENT_STAGE_SHIPPING = "WALLET_ENROLLMENT_STAGE_SHIPPING"),
        (n.WALLET_ENROLLMENT_STAGE_METHOD_PICKER = "WALLET_ENROLLMENT_STAGE_METHOD_PICKER"),
        (n.WALLET_ENROLLMENT_STAGE_CODE = "WALLET_ENROLLMENT_STAGE_CODE"),
        (n.WALLET_ENROLLMENT_STAGE_BANK = "WALLET_ENROLLMENT_STAGE_BANK"),
        (n.WALLET_ENROLLMENT_STAGE_FINISHING = "WALLET_ENROLLMENT_STAGE_FINISHING"),
        (n.UNRECOGNIZED = "UNRECOGNIZED"),
        n)
    a.d(
      t,
      {},
      {
        AS: { $type: "protobuf_analytics_events.v1.WalletAddCardIntroClicked" },
        Bz: { $type: "protobuf_analytics_events.v1.WalletAddCardPageShown" },
        H1: { $type: "protobuf_analytics_events.v1.WalletCardEnrollmentCancelled" },
        I_: o,
        UT: { $type: "protobuf_analytics_events.v1.WalletAddCardPromptShown" },
        cG: { $type: "protobuf_analytics_events.v1.WalletSetupButtonClicked" },
        mu: i,
        qC: { $type: "protobuf_analytics_events.v1.WalletAddCardPromptClicked" },
      },
    )
  },
  eCjp(e, t, a) {
    var s = a("fo2r"),
      n = a("meUz"),
      i = a("ASxG"),
      o = a("OiCI"),
      r = a("SPnB"),
      l = a("Kwur"),
      d = a("g2p6"),
      c = a("OWtl")
    let u = (0, s.aP)(c.u, ({ scope: e }) => ({
      mutationKey: ["default-password-manager"],
      scope: { id: "default-password-manager" },
      retry: !1,
      mutationFn: async ({ provider: t, accountId: a, userId: s }) => {
        let c = () => e.get(o.Sk) === a && e.get(r.chatGptAuthenticatedAccountId$) === a && e.get(r.o8) === s
        if (!c()) throw Error("Password manager workspace changed")
        let u = e.query.snapshot(d.s6),
          p = e.get(r.chatGptAuthenticatedUserId$)
        if ((await u.cancel(), !c())) throw Error("Password manager workspace changed")
        let h = await l.Request.safePatch("/settings/account_user_setting", {
          expectedIdentity: { accountId: a, userId: s },
          additionalHeaders: { "ChatGPT-Account-ID": a, [n.zBc]: a },
          parameters: { query: { feature: "default_password_manager", value: t } },
          retry: "never",
        })
        ;(i.Ikc({ default_password_manager: i.euz(t) }).parse(h),
          await u.cancel(),
          u.setData((e) => (null == e ? e : { ...e, defaultPasswordManager: t })),
          await e.queryClient.invalidateQueries({
            predicate: ({ queryKey: e }) =>
              ("browser-auth-preparation" === e[0] || "messaging-credential-preparation" === e[0]) &&
              (e[1] === p || e[1] === s) &&
              e[2] === a,
          }),
          await e.queryClient.invalidateQueries({ queryKey: u.queryKey, exact: !0, refetchType: "none" }))
      },
    }))
    a.d(t, {}, { Q: u })
  },
  RWpI(e, t, a) {
    a.d(t, { completeNativeOnePasswordEnrollment: () => x, oL: () => _, g$: () => f, UB: () => v })
    var s = a("fo2r"),
      n = a("meUz"),
      i = a("SPnB"),
      o = a("Kwur"),
      r = a("Ot7V"),
      l = a("svjy"),
      d = a("GaA7"),
      c = a("OWtl"),
      u = a("OMIV"),
      p = a("VDGE")
    let h = [
      "https://my.b5dev.eu/oauth/authorize",
      "https://my.b5dev.com/oauth/authorize",
      "https://my.1password.com/oauth/authorize",
      "https://start.b5dev.eu/sign-up/agent/individual",
      "https://start.b5dev.com/sign-up/agent/individual",
      "https://start.1password.com/sign-up/agent/individual",
    ]
    var g = a("kpoE")
    let m = {
        "codex://connector/oauth_callback": "codex_onepassword__",
        "codex-dev://connector/oauth_callback": "codex_dev_onepassword__",
      },
      f = (0, s.vP)(c.u, () => null)
    async function _(e, t) {
      if (null == e || null == t) throw Error("Missing authenticated identity")
      return o.Request.safeDelete("/password-managers/1password", {
        expectedIdentity: { accountId: e, userId: t },
        additionalHeaders: { "ChatGPT-Account-ID": e },
        retry: "never",
      })
    }
    async function v(e, t, a, s, n, i = {}) {
      let { resetPairing: r = !1, attemptId: l } = i,
        d = "enrollment"
      try {
        let i = e.get(f)
        r || i?.accountId !== t || i.userId !== s || (await _(t, s))
        let c = await o.Request.safePost("/password-managers/1password/enrollment", {
          expectedIdentity: { accountId: t, userId: s },
          additionalHeaders: { "ChatGPT-Account-ID": t, ...(l ? { "X-OnePassword-Setup-Attempt-Id": l } : {}) },
          requestBody: { expected_account_user_id: a, ...(r ? { reset_pairing: !0 } : {}) },
          retry: "never",
        })
        ;(y(e, t, s) && e.set(f, null),
          (d = "authorization_navigation"),
          await w(c.authorization_url, n, r || (0, u.ie)(e, "1937177189"), () => y(e, t, s)))
      } catch (t) {
        throw (n?.closed || (0, g.z)(e, d, t), n?.close(), t)
      }
    }
    async function x(e, t) {
      await e.when(({ get: e }) => e(i.cj))
      let a = e.get(i.chatGptAuthenticatedAccountId$),
        s = e.get(i.o8),
        o = e.get(i.Kw),
        r = () => y(e, a, s),
        d = "/oauth_callback/onepassword-staging" === t.pathname ? "https://chatgpt-staging.com" : "https://chatgpt.com"
      try {
        let i = t.searchParams.get("handoff")
        if (!i || i.length > 24576 || 1 !== t.searchParams.size) throw Error("Invalid 1Password callback")
        if (null == a || null == s) throw Error("Missing authenticated identity")
        let { body: c } = await p._n
          .getInstance()
          .sendRequest("POST", `${d}/onepassword/callback`, {
            headers: { [n.n1Q]: "1", "ChatGPT-Account-ID": a, "Content-Type": "application/json" },
            body: JSON.stringify({ handoff: i }),
            expectedIdentity: { accountId: a, userId: s },
            retry: "never",
          })
        if (!r()) return
        if (c.restart_authorization_url) return void (await w(c.restart_authorization_url, void 0, !0, r))
        if (
          "failed" === c.state &&
          null != o &&
          null != c.enrollment_url &&
          window.confirm(
            e
              .get(l.g)
              .formatMessage({
                id: "onepassword.native.resetConfirmation",
                defaultMessage:
                  "Reset and reconnect 1Password? This revokes the selected 1Password account\u2019s existing OpenAI tokens and item approvals across ChatGPT workspaces",
                description:
                  "Confirmation before resetting a 1Password account pairing, which revokes existing OpenAI tokens and item approvals across ChatGPT workspaces",
              }),
          )
        )
          return void (await v(e, a, o, s, void 0, { resetPairing: !0 }))
        if ("connected" !== c.state) throw Error("1Password enrollment did not complete")
      } catch (t) {
        ;((0, g.z)(e, "enrollment_completion", t), r() && e.set(f, { accountId: a, userId: s }))
      } finally {
        e.queryClient.invalidateQueries({
          predicate: ({ queryKey: e }) =>
            e[2] === a &&
            ("password-manager-connection" === e[0] ||
              "browser-auth-preparation" === e[0] ||
              "messaging-credential-preparation" === e[0]),
        })
      }
    }
    function y(e, t, a) {
      return e.get(i.chatGptAuthenticatedAccountId$) === t && e.get(i.o8) === a
    }
    async function w(e, t, a, s) {
      let n = new URL(e)
      if (n.username || n.password || !h.includes(n.origin + n.pathname))
        throw Error("Invalid 1Password authorization destination")
      if (!s()) return void t?.close()
      if (null != t) {
        if (t.closed) throw Error("1Password enrollment tab was closed")
        t.sessionStorage.clear()
        let e = t.document.createElement("meta")
        ;((e.name = "referrer"), (e.content = "no-referrer"), t.document.head.append(e), t.location.replace(n.href))
        return
      }
      if (a) {
        let e = m[(await d.appServices.connectorOAuth?.getCallbackUrl()) ?? ""],
          t = n.searchParams.get("state")
        if (null == e || !t || 1 !== n.searchParams.getAll("state").length)
          throw Error("Invalid 1Password native authorization")
        n.searchParams.set("state", e + t)
      }
      s() && (0, r.E0)({ href: n.href, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
    }
  },
  i1S8(e, t, a) {
    var s = a("ASxG"),
      n = a("hZax")
    let i = s.g1P(s.YjP(), s.L5J()),
      o = "1648954249"
    a.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            a = (0, n.XM)(e, o),
            r = a.get("suppress_ads", !1)
          if (!r || a.details.reason.startsWith("LocalOverride") || null == a.details.receivedAt) return r
          let l = e.dataAdapter.getDataSync(e.getContextHandle().user)
          if (null == l || l.receivedAt !== a.details.receivedAt) return r
          try {
            JSON.parse(l.data, (e, a) => {
              if ("" !== e) return a
              let n = i.safeParse(a)
              if (!n.success) return a
              let r = i.safeParse(n.data.layer_configs)
              if (!r.success) return a
              let l = i.safeParse(
                r.data[o] ??
                  r.data[
                    (function (e) {
                      let t = 0
                      for (let a = 0; a < e.length; a += 1) ((t = (t << 5) - t + e.charCodeAt(a)), (t &= t))
                      return String(t >>> 0)
                    })(o)
                  ],
              )
              if (!l.success) return a
              let d = i.safeParse(n.data.values),
                c = l.data.v,
                u =
                  "init-v2" === n.data.response_format && ("number" == typeof c || "string" == typeof c) && d.success
                    ? d.data[String(c)]
                    : l.data.value,
                p = s.Ikc({ suppress_ads: s.zMY() }).safeParse(u)
              return (p.success && (t = p.data.suppress_ads), {})
            })
          } catch {
            return r
          }
          return !1 !== t && r
        },
      },
    )
  },
  EmRE(e, t, a) {
    var s = a("fo2r")
    a("IdsJ")
    var n = a("OWtl"),
      i = a("OMIV"),
      o = a("O666")
    let r = (0, s.un)(
      n.u,
      ({ get: e }) =>
        !e(o.H$, { layer: "4107938382", parameter: "disable_precise_location" }) &&
        (e(i.JW, "1957563541") || e(o.H$, { layer: "4107938382", parameter: "enable_precise_location" })),
    )
    a.d(t, {}, { a: r })
  },
  VMa7(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      i = a("Uokk"),
      o = a("fUne"),
      r = a("mUDD")
    a.d(
      t,
      {},
      {
        ChatGptLocationPermissionDeniedDialog: function (e) {
          let t,
            a,
            l,
            d,
            c = (0, n.c)(6),
            { onClose: u } = e
          return (
            c[0] !== u
              ? ((t = (e) => {
                  e || u()
                }),
                (c[0] = u),
                (c[1] = t))
              : (t = c[1]),
            c[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, s.jsx)(o.L3, {
                  children: (0, s.jsx)(i.A, {
                    id: "chatgptConversations.preciseLocation.permissionDenied.title",
                    defaultMessage: "Turn on location access",
                  }),
                })),
                (c[2] = a))
              : (a = c[2]),
            c[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, s.jsx)(r.R4, {
                  children: (0, s.jsx)(r.OO, {
                    children: (0, s.jsx)(r.c7, {
                      className: "select-none",
                      title: a,
                      subtitle: (0, s.jsx)(o.rr, {
                        children: (0, s.jsx)(i.A, {
                          id: "chatgptConversations.preciseLocation.permissionDenied.description",
                          defaultMessage:
                            "Open your browser's site settings from the icon beside the address bar and set Location to Allow. Also allow location access for your browser or app in your device's privacy settings, then refresh the page.",
                        }),
                      }),
                    }),
                  }),
                })),
                (c[3] = l))
              : (l = c[3]),
            c[4] !== t
              ? ((d = (0, s.jsx)(o.lG, { open: !0, size: "compact", onOpenChange: t, children: l })),
                (c[4] = t),
                (c[5] = d))
              : (d = c[5]),
            d
          )
        },
      },
    )
  },
  RRpo(e, t, a) {
    let s = (0, a("H5Qk").YK)({
      creatorMicro: { id: "codexMicro.deviceName.creatorMicro", defaultMessage: "Creator Micro" },
    })
    a.d(t, {}, { b: s })
  },
  cXHv(e, t, a) {
    a.d(t, { CustomizeMenu: () => tb })
    var s = a("alUj"),
      n = a("niyd"),
      i = a("RqCy"),
      o = a("WsLL"),
      r = a("xvF4")
    let l = (0, r.a)({
      name: "blossie-eyes-internal-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.366699, y: 1.365234, width: 13.266113, height: 13.265625 },
        visualBounds: { x: 1.366699, y: 1.365234, width: 13.266113, height: 13.265625 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.366699, y: 1.365234, width: 13.266113, height: 13.265625 },
        center: { x: 7.999756, y: 7.998047 },
        insets: { top: 1.365234, right: 1.367188, bottom: 1.369141, left: 1.366699 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 7.998047 }, foreground: { x: 7.999756, y: 7.998047 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.5 6.1125c0.3 0 0.55 0.25 0.55 0.55v1.675c0 0.3-0.25 0.55-0.55 0.55-0.3 0-0.55-0.25-0.55-0.55v-1.675c0-0.3 0.25-0.55 0.55-0.55z" fill="currentColor"/> <path d="M9.8375 6.1125c0.3 0 0.55 0.25 0.55 0.55v1.675c0 0.3-0.25 0.55-0.55 0.55-0.3125 0-0.5625-0.25-0.5625-0.55v-1.675c0-0.3 0.25-0.55 0.5625-0.55z" fill="currentColor"/> <path d="M7.15 1.3625c0.85 0 1.6 0.3375 2.2125 0.9125 0.25-0.05 0.5125-0.075 0.775-0.075 0.95 0 1.9375 0.3375 2.625 1.0375 0.6875 0.6875 1.0375 1.5875 1.0375 2.4875 0 0.25-0.025 0.5-0.075 0.7375 0.575 0.6375 0.9125 1.4875 0.9125 2.3625 0 1.5375-0.9875 2.8875-2.45 3.3625-0.475 1.45-1.825 2.45-3.35 2.45-0.8875 0-1.725-0.3375-2.375-0.925-0.2375 0.0625-0.4875 0.0875-0.7375 0.0875-1.95 0-3.525-1.575-3.525-3.525 0-0.25 0.025-0.5 0.075-0.7375-0.575-0.65-0.9125-1.4875-0.9125-2.375 0-1.525 0.9875-2.875 2.45-3.35 0.4625-1.4375 1.8125-2.45 3.3375-2.45zM7.15 2.3c-0.2125 0-0.425 0.025-0.65 0.0875-0.95 0.25-1.6375 1.0125-1.8625 1.9125l-0.0625 0.275-0.275 0.0625c-1.175 0.2875-2 1.325-2 2.525 0 0.725 0.3 1.4125 0.8125 1.8875l0.2125 0.2-0.0875 0.275c-0.075 0.25-0.1 0.5-0.1 0.75 0 1.425 1.15 2.5875 2.5875 2.5875 0.3875 0 0.65-0.075 1.025-0.1875l0.2 0.2125c0.475 0.5125 1.1625 0.8125 1.875 0.8125 1.2 0 2.25-0.825 2.525-2l0.075-0.275 0.275-0.075c1.175-0.275 2-1.325 2-2.525 0-0.7125-0.3-1.4-0.8125-1.8875l-0.2125-0.1875c0.1125-0.375 0.1875-0.6375 0.1875-1.025 0-0.6625-0.25-1.325-0.75-1.8375-0.5125-0.5-1.2625-0.7625-1.975-0.7625-0.4 0-0.6625 0.0875-1.05 0.2l-0.2-0.2125c-0.4875-0.525-1.075-0.8125-1.7375-0.8125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var d = a("dgpN")
    let c = (0, r.a)({
      name: "credit-card-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 2.807617, width: 13.050781, height: 10.383789 },
        visualBounds: { x: 1.474609, y: 2.807617, width: 13.050781, height: 10.383789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.474609, y: 2.807617, width: 13.050781, height: 10.383789 },
        center: { x: 8, y: 7.999512 },
        insets: { top: 2.807617, right: 1.47461, bottom: 2.808594, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 7.999512 }, foreground: { x: 8, y: 7.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.3375 9.475c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-2c-0.3 0-0.525-0.2375-0.525-0.525 0-0.2875 0.225-0.525 0.525-0.525h2z" fill="currentColor"/> <path d="M12 2.8125c0.725 0 1.3625 0.225 1.825 0.6875 0.4625 0.4625 0.7 1.1125 0.7 1.8375v5.325c0 0.725-0.2375 1.375-0.7 1.8375-0.4625 0.4625-1.1 0.6875-1.825 0.6875h-8c-0.725 0-1.3625-0.225-1.825-0.6875-0.4625-0.4625-0.7-1.1125-0.7-1.8375v-5.325c0-0.725 0.2375-1.375 0.7-1.8375 0.4625-0.4625 1.1-0.6875 1.825-0.6875h8zM2.525 7.1875v3.475c0 0.5 0.1625 0.85 0.3875 1.0875 0.2375 0.2375 0.6 0.3875 1.0875 0.3875h8c0.4875 0 0.85-0.15 1.0875-0.3875 0.225-0.2375 0.3875-0.5875 0.3875-1.0875v-3.475h-10.95zM4 3.8625c-0.4875 0-0.85 0.15-1.0875 0.3875-0.225 0.2375-0.3875 0.5875-0.3875 1.0875v0.8h10.95v-0.8c0-0.5-0.1625-0.85-0.3875-1.0875-0.2375-0.2375-0.6-0.3875-1.0875-0.3875h-8z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var u = a("SAYX")
    let p = (0, r.a)({
      name: "menubar-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 2.474609, width: 13.050781, height: 11.050781 },
        visualBounds: { x: 1.474609, y: 2.474609, width: 13.050781, height: 11.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.474609, y: 2.474609, width: 13.050781, height: 11.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 2.474609, right: 1.47461, bottom: 2.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.1375 2.475c1.3125 0 2.3875 1.075 2.3875 2.3875v6.275c0 1.3125-1.075 2.3875-2.3875 2.3875h-8.275c-1.3125 0-2.3875-1.075-2.3875-2.3875v-6.275c0-1.3125 1.075-2.3875 2.3875-2.3875h8.275zM2.525 6.4v4.7375c0 0.7375 0.6 1.3375 1.3375 1.3375h8.275c0.7375 0 1.3375-0.6 1.3375-1.3375v-4.7375h-10.95zM3.8625 3.525c-0.7375 0-1.3375 0.6-1.3375 1.3375v0.4875h10.95v-0.4875c0-0.7375-0.6-1.3375-1.3375-1.3375h-8.275z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var h = a("dJDN"),
      g = a("lyoe"),
      m = a("Qj3r"),
      f = a("zMIV"),
      _ = a.n(f),
      v = a("fo2r"),
      x = a("PGrW"),
      y = a("meUz"),
      w = a("AApV"),
      T = a("H5Qk"),
      S = a("VsZQ"),
      E = a("Uokk"),
      b = a("To5n"),
      A = a("hOO0"),
      C = a("pDRe"),
      P = a("SPnB"),
      M = a("hTGv"),
      j = a("EmRE"),
      I = a("fUne"),
      N = a("HOLv"),
      k = a("bVeK"),
      R = a("Bbed"),
      O = a("KWWZ"),
      G = a("TjnS"),
      L = a("TYK1"),
      D = a("nhJp"),
      B = a("GkiV"),
      W = a("HFiL"),
      z = a("YsvR"),
      U = a("dGFA"),
      H = a("wufW"),
      K = a("KgPe"),
      q = a("co8k"),
      F = a("Sl7N"),
      Y = a("aaKh"),
      V = a("jiwy"),
      $ = a("ciq1"),
      Q = a("WL0J"),
      Z = a("LWGR"),
      J = a("Io1r"),
      X = a("YFAr"),
      ee = a("e1xH"),
      et = a("cuPz"),
      ea = a("QE3O"),
      es = a("Epxj"),
      en = a("yGJW"),
      ei = a("GaA7"),
      eo = a("OWtl"),
      er = a("Ycv9"),
      el = a("oBFw"),
      ed = a("ZEx5"),
      ec = a("hZax"),
      eu = a("DV3c"),
      ep = a("UR81"),
      eh = a("wBBm"),
      eg = a("KUdL"),
      em = a.n(eg),
      ef = a("Kwur"),
      e_ = a("ygO2"),
      ev = a("ZZgR"),
      ex = a("MrQ5"),
      ey = a("RNul"),
      ew = a("REfd"),
      eT = a("jAir"),
      eS = a("tKel"),
      eE = a("ELpK"),
      eb = a("hlkZ"),
      eA = a("NnV7"),
      eC = a("AWNZ"),
      eP = a("GEsy"),
      eM = a("eShZ"),
      ej = a("QssI"),
      eI = a("QK8d")
    function eN(e) {
      let t,
        a,
        i,
        o,
        r,
        l,
        d,
        c,
        u,
        p,
        h,
        g,
        m,
        f,
        _,
        x,
        T,
        b,
        A,
        C,
        M,
        j,
        N,
        R,
        O = (0, n.c)(74),
        { profile: G, onClose: D, returnFocus: B } = e,
        W = (0, v.gh)(eo.u),
        z = (0, S.A)(),
        U = (0, v.Ul)(P.chatGptAuthenticatedAccountId$),
        H = (0, v.Ul)(P.chatGptAuthenticatedUserId$),
        [K, q] = (0, w.useState)(!1),
        { data: F } = (0, v._U)(L.jC, G.id),
        Y = F ?? G,
        V = Y.activity_report_parent_page_id ?? null
      O[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (O[0] = t)) : (t = O[0])
      let { data: $ } = (0, v.Ul)(eb.sK, t)
      O[1] !== $?.items || O[2] !== $?.items.find || O[3] !== V
        ? ((a = $?.items.find((e) => e.root_page_id === V)),
          (O[1] = $?.items),
          (O[2] = $?.items.find),
          (O[3] = V),
          (O[4] = a))
        : (a = O[4])
      let Q = a
      O[5] !== V || O[6] !== Q
        ? ((i = null != V && null == Q ? { kind: "page", id: V } : null), (O[5] = V), (O[6] = Q), (O[7] = i))
        : (i = O[7])
      let Z = (0, v._U)(eS.qF, i)
      O[8] !== z || O[9] !== Z || O[10] !== Q
        ? ((o =
            null != Q || (Z?.access.can_read && null == Z.deleted_at)
              ? (Q?.name ?? Z?.title)?.trim() || z.formatMessage(eA.cl.untitled)
              : null),
          (O[8] = z),
          (O[9] = Z),
          (O[10] = Q),
          (O[11] = o))
        : (o = O[11])
      let J = o
      O[12] !== V || O[13] !== J
        ? ((r =
            J ??
            (null == V
              ? (0, s.jsx)(E.A, { ...eD.off })
              : (0, s.jsx)(E.A, {
                  id: "dotConfig.activityReports.configuredDestination",
                  defaultMessage: "Change destination",
                }))),
          (O[12] = V),
          (O[13] = J),
          (O[14] = r))
        : (r = O[14])
      let X = r
      O[15] !== U || O[16] !== Y || O[17] !== G.id || O[18] !== W || O[19] !== H
        ? ((l = {
            mutationFn: async (e) => {
              if (null == U || null == H) throw Error("Missing Dot profile identity")
              let t = () => W.get(P.chatGptAuthenticatedAccountId$) === U && W.get(P.chatGptAuthenticatedUserId$) === H
              try {
                let a = await ef.Request.safePatch("/tbo/{tbo_id}", {
                  parameters: { path: { tbo_id: G.id } },
                  expectedIdentity: { accountId: U, userId: H },
                  additionalHeaders: { [y.zBc]: U },
                  requestBody: { activity_report_parent_page_id: e, expected_updated_at: Y.updated_at },
                  retry: "never",
                })
                if (!t()) return
                null != a.active_root_thread_id
                  ? (0, ew.q)(W, (0, y.JXB)(a.active_root_thread_id), { ...Y, ...a }, { broadcast: !0 })
                  : await W.query.invalidate(L.jC, G.id)
              } catch (e) {
                throw (
                  t() && e instanceof eM.FetchError && 409 === e.status && (await W.query.invalidate(L.jC, G.id)),
                  e
                )
              }
            },
          }),
          (O[15] = U),
          (O[16] = Y),
          (O[17] = G.id),
          (O[18] = W),
          (O[19] = H),
          (O[20] = l))
        : (l = O[20])
      let { mutate: ee, error: et, variables: ea, isPending: es } = (0, eh.n)(l)
      ;(O[21] !== B
        ? ((d = {
            "aria-describedby": void 0,
            onCloseAutoFocus: (e) => {
              ;(e.preventDefault(), B())
            },
          }),
          (O[21] = B),
          (O[22] = d))
        : (d = O[22]),
        O[23] !== D
          ? ((c = (e) => {
              e || D()
            }),
            (O[23] = D),
            (O[24] = c))
          : (c = O[24]),
        O[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(I.L3, { className: eI.A.sectionTitle, children: (0, s.jsx)(E.A, { ...ej.V.advanced }) })),
            (O[25] = u))
          : (u = O[25]),
        O[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(E.A, { id: "dotConfig.activityReports.label", defaultMessage: "Activity reports" })),
            (h = (0, s.jsx)(E.A, {
              id: "dotConfig.activityReports.choosePageHelp",
              defaultMessage:
                "New reports are saved as child Pages and follow the selected Page\u2019s sharing settings.",
            })),
            (O[26] = p),
            (O[27] = h))
          : ((p = O[26]), (h = O[27])),
        O[28] !== es ? ((g = (e) => q(e && !es)), (O[28] = es), (O[29] = g)) : (g = O[29]))
      let en = null == U || null == H,
        ei = J ?? void 0
      return (
        O[30] !== es
          ? ((m = es && (0, s.jsx)(ey.y, { className: "icon-xxs" })), (O[30] = es), (O[31] = m))
          : (m = O[31]),
        O[32] !== es || O[33] !== J || O[34] !== Q
          ? ((f = !es && J && (Q ? (0, s.jsx)(k.HPc, {}) : (0, s.jsx)(k.oQS, {}))),
            (O[32] = es),
            (O[33] = J),
            (O[34] = Q),
            (O[35] = f))
          : (f = O[35]),
        O[36] !== X || O[37] !== es
          ? ((_ = es ? (0, s.jsx)(E.A, { id: "dotConfig.activityReports.saving", defaultMessage: "Saving\u2026" }) : X),
            (O[36] = X),
            (O[37] = es),
            (O[38] = _))
          : (_ = O[38]),
        O[39] !== _
          ? ((x = (0, s.jsx)("span", { className: "truncate", children: _ })), (O[39] = _), (O[40] = x))
          : (x = O[40]),
        O[41] !== es ? ((T = !es && (0, s.jsx)(k.HIf, {})), (O[41] = es), (O[42] = T)) : (T = O[42]),
        O[43] !== es || O[44] !== ei || O[45] !== m || O[46] !== f || O[47] !== x || O[48] !== T
          ? ((b = (0, s.jsxs)(e_.$, {
              className: "max-w-[40cqw]",
              color: "secondary",
              size: "compact",
              "aria-disabled": es,
              "aria-live": "polite",
              title: ei,
              type: "button",
              children: [m, f, x, T],
            })),
            (O[43] = es),
            (O[44] = ei),
            (O[45] = m),
            (O[46] = f),
            (O[47] = x),
            (O[48] = T),
            (O[49] = b))
          : (b = O[49]),
        O[50] !== ee || O[51] !== V
          ? ((A = (e) => {
              ;(q(!1), e !== V && ee(e))
            }),
            (O[50] = ee),
            (O[51] = V),
            (O[52] = A))
          : (A = O[52]),
        O[53] !== U || O[54] !== V || O[55] !== Z || O[56] !== A
          ? ((C = (0, s.jsx)(eR, { accountId: U, parentId: V, parentPage: Z, onSelect: A })),
            (O[53] = U),
            (O[54] = V),
            (O[55] = Z),
            (O[56] = A),
            (O[57] = C))
          : (C = O[57]),
        O[58] !== K || O[59] !== g || O[60] !== en || O[61] !== b || O[62] !== C
          ? ((M = (0, s.jsx)(eC.ic, {
              inset: !1,
              label: p,
              description: h,
              control: (0, s.jsx)(ev.A, {
                modal: !0,
                open: K,
                onOpenChange: g,
                align: "end",
                contentWidth: "panelWide",
                contentMaxHeight: "tall",
                scrollContent: !1,
                onEscapeKeyDown: ek,
                disabled: en,
                triggerButton: b,
                children: C,
              }),
            })),
            (O[58] = K),
            (O[59] = g),
            (O[60] = en),
            (O[61] = b),
            (O[62] = C),
            (O[63] = M))
          : (M = O[63]),
        O[64] !== ea || O[65] !== et
          ? ((j =
              null != et &&
              (0, s.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children:
                  null != ea && et instanceof eM.FetchError && 400 === et.status
                    ? (0, s.jsx)(E.A, {
                        id: "dotConfig.activityReports.invalidDestination",
                        defaultMessage:
                          "Couldn\u2019t save the destination. Check that the {dot} can edit the Page and try again.",
                        values: { dot: "Dot" },
                      })
                    : (0, s.jsx)(E.A, {
                        id: "dotConfig.activityReports.pageSaveError",
                        defaultMessage: "Couldn\u2019t save the destination. Try again.",
                      }),
              })),
            (O[64] = ea),
            (O[65] = et),
            (O[66] = j))
          : (j = O[66]),
        O[67] !== M || O[68] !== j
          ? ((N = (0, s.jsxs)("div", { className: eI.A.detailBody, children: [M, j] })),
            (O[67] = M),
            (O[68] = j),
            (O[69] = N))
          : (N = O[69]),
        O[70] !== N || O[71] !== d || O[72] !== c
          ? ((R = (0, s.jsxs)(I.lG, {
              open: !0,
              variant: "opaque",
              animateHeight: !1,
              showDialogClose: !0,
              contentClassName: `${eI.A.dialog} ${eI.A.appearanceDialog}`,
              contentProps: d,
              onOpenChange: c,
              children: [u, N],
            })),
            (O[70] = N),
            (O[71] = d),
            (O[72] = c),
            (O[73] = R))
          : (R = O[73]),
        R
      )
    }
    function ek(e) {
      return e.stopPropagation()
    }
    function eR(e) {
      let t,
        a,
        i,
        o,
        r,
        l,
        d,
        c,
        u,
        p,
        h,
        g,
        m,
        f,
        _,
        x = (0, n.c)(55),
        { accountId: y, parentId: T, parentPage: b, onSelect: A } = e,
        C = (0, v.gh)(eo.u),
        P = (0, S.A)(),
        [M, j] = (0, w.useState)("")
      x[0] !== M ? ((t = M.trim().toLocaleLowerCase()), (x[0] = M), (x[1] = t)) : (t = x[1])
      let I = t,
        N = I.length > 0,
        R = (0, eP.o)(I, 200),
        { data: O, isLoading: G, isError: L } = (0, v.Ul)(eb.sK),
        D = (0, v.Ul)(N ? eb.B9 : null),
        B = !0 === (0, v.Ul)(N ? eb.o9 : null),
        W = (0, v.Ul)(N ? eb.nt : null),
        z = (0, v._U)(B ? eE.BB : null, R)
      if (
        x[2] !== y ||
        x[3] !== W?.items ||
        x[4] !== I ||
        x[5] !== P ||
        x[6] !== T ||
        x[7] !== b ||
        x[8] !== z?.data?.items ||
        x[9] !== N ||
        x[10] !== O?.items ||
        x[11] !== O?.items.find ||
        x[12] !== O?.items.map
      ) {
        let e = b ? [b] : []
        N && (e = (0, eT.l)(W?.items ?? [], z?.data?.items ?? []))
        let t = new Set(O?.items.map(eL)),
          s = P.formatMessage({ id: "dotConfig.activityReports.spaceRoot", defaultMessage: "Space home" }),
          n = P.formatMessage(eA.cl.untitled)
        ;((a = [
          ...e
            .filter(
              (e) =>
                !t.has(e.page_id) &&
                e.access.can_read &&
                null == e.deleted_at &&
                null == e.site_project_id &&
                null != e.drive_scope &&
                e.owner_workspace_id === y,
            )
            .map((e) => {
              let t = O?.items.find((t) => t.id === e.drive_space_id),
                a =
                  null != e.parent && "title" in e.parent && e.parent.page_id !== t?.root_page_id
                    ? e.parent.title.trim() || n
                    : null
              return {
                id: e.page_id,
                title: e.title?.trim() || n,
                icon: k.oQS,
                location: [t?.name, a].filter(Boolean).join(" / "),
              }
            }),
          ...em()(O?.items ?? [], (e) => e.root_page_id !== T)
            .filter(eG)
            .map((e) => ({ id: e.root_page_id, title: e.name.trim() || n, location: s, icon: k.HPc })),
        ].filter((e) => {
          let { title: t, location: a } = e
          return t.toLocaleLowerCase().includes(I) || a.toLocaleLowerCase().includes(I)
        })),
          (x[2] = y),
          (x[3] = W?.items),
          (x[4] = I),
          (x[5] = P),
          (x[6] = T),
          (x[7] = b),
          (x[8] = z?.data?.items),
          (x[9] = N),
          (x[10] = O?.items),
          (x[11] = O?.items.find),
          (x[12] = O?.items.map),
          (x[13] = a))
      } else a = x[13]
      let U = a,
        H = G || D?.isFetching || (B && (I !== R || z?.isFetching)),
        K = L || D?.isError || z?.isError
      x[14] !== P
        ? ((i = P.formatMessage({ id: "dotConfig.activityReports.searchPages", defaultMessage: "Search Pages" })),
          (x[14] = P),
          (x[15] = i))
        : (i = x[15])
      let q = i,
        F = T ?? void 0
      x[16] !== M || x[17] !== q
        ? ((o = (0, s.jsx)(ev.G.Input, { alignWithItems: !0, placeholder: q, value: M, onValueChange: j })),
          (x[16] = M),
          (x[17] = q),
          (x[18] = o))
        : (o = x[18])
      let Y = null == T ? "true" : void 0
      return (
        x[19] !== A ? ((r = () => A(null)), (x[19] = A), (x[20] = r)) : (r = x[20]),
        x[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(E.A, { ...eD.off })), (x[21] = l))
          : (l = x[21]),
        x[22] !== T ? ((d = null == T && (0, s.jsx)(k.ALZ, {})), (x[22] = T), (x[23] = d)) : (d = x[23]),
        x[24] !== d
          ? ((c = (0, s.jsxs)("span", { className: "flex items-center justify-between", children: [l, d] })),
            (x[24] = d),
            (x[25] = c))
          : (c = x[25]),
        x[26] !== c || x[27] !== Y || x[28] !== r
          ? ((u = (0, s.jsx)(ev.G.Button, { LeftIcon: k.Gi5, "aria-current": Y, onClick: r, children: c })),
            (x[26] = c),
            (x[27] = Y),
            (x[28] = r),
            (x[29] = u))
          : (u = x[29]),
        x[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(ex.ms.Separator, {})), (x[30] = p))
          : (p = x[30]),
        x[31] !== A || x[32] !== U || x[33] !== T
          ? ((h = U.map((e) => {
              let { id: t, title: a, location: n, icon: i } = e
              return (0, s.jsxs)(
                ev.G.Item,
                {
                  value: t,
                  LeftIcon: i,
                  "aria-current": t === T ? "true" : void 0,
                  rightIcon: t === T ? (0, s.jsx)(k.ALZ, {}) : void 0,
                  onSelect: () => A(t),
                  children: [
                    (0, s.jsx)("span", { className: "block truncate", title: a, children: a }),
                    n &&
                      (0, s.jsx)("span", { className: "block truncate text-xs text-tertiary", title: n, children: n }),
                  ],
                },
                t,
              )
            })),
            (x[31] = A),
            (x[32] = U),
            (x[33] = T),
            (x[34] = h))
          : (h = x[34]),
        x[35] !== B || x[36] !== H || x[37] !== C
          ? ((g =
              B &&
              (0, s.jsx)(ev.G.Item, {
                value: "load-more",
                disabled: H,
                onSelect: () => {
                  ;(0, eb.QO)(C).catch(eO)
                },
                children: (0, s.jsx)(E.A, {
                  id: "dotConfig.activityReports.morePages",
                  defaultMessage: "Load more Pages",
                }),
              })),
            (x[35] = B),
            (x[36] = H),
            (x[37] = C),
            (x[38] = g))
          : (g = x[38]),
        x[39] !== B || x[40] !== K || x[41] !== H || x[42] !== U.length || x[43] !== N
          ? ((m =
              0 === U.length &&
              (H || K || (N && !B)) &&
              (0, s.jsxs)(ex.ms.Message, {
                compact: !0,
                role: "status",
                children: [
                  H &&
                    (0, s.jsx)(E.A, {
                      id: "dotConfig.activityReports.loadingPages",
                      defaultMessage: "Loading Pages\u2026",
                    }),
                  !H &&
                    K &&
                    (0, s.jsx)(E.A, {
                      id: "dotConfig.activityReports.pageCatalogError",
                      defaultMessage: "Couldn\u2019t load Pages",
                    }),
                  !H &&
                    !K &&
                    (0, s.jsx)(E.A, {
                      id: "dotConfig.activityReports.noPageMatches",
                      defaultMessage: "No matching Pages",
                    }),
                ],
              })),
            (x[39] = B),
            (x[40] = K),
            (x[41] = H),
            (x[42] = U.length),
            (x[43] = N),
            (x[44] = m))
          : (m = x[44]),
        x[45] !== h || x[46] !== g || x[47] !== m
          ? ((f = (0, s.jsxs)(ev.G.List, {
              scrollable: !0,
              className: "[--combobox-list-max-height:--spacing(60)]",
              children: [h, g, m],
            })),
            (x[45] = h),
            (x[46] = g),
            (x[47] = m),
            (x[48] = f))
          : (f = x[48]),
        x[49] !== q || x[50] !== u || x[51] !== f || x[52] !== F || x[53] !== o
          ? ((_ = (0, s.jsxs)(ev.G.Root, { label: q, scrollable: !0, defaultValue: F, children: [o, u, p, f] })),
            (x[49] = q),
            (x[50] = u),
            (x[51] = f),
            (x[52] = F),
            (x[53] = o),
            (x[54] = _))
          : (_ = x[54]),
        _
      )
    }
    function eO() {}
    function eG(e) {
      return "drive" === e.backing_type && null == e.deleted_at
    }
    function eL(e) {
      return e.root_page_id
    }
    let eD = (0, T.YK)({ off: { id: "dotConfig.activityReports.off", defaultMessage: "Off" } })
    var eB = a("Cd4f")
    let eW = (0, r.a)({
      name: "slack-logo-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.5, y: 1.5, width: 13, height: 13 },
        visualBounds: { x: 1.5, y: 1.5, width: 13, height: 13 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.5, y: 1.5, width: 13, height: 13 },
        center: { x: 8, y: 8 },
        insets: { top: 1.5, right: 1.5, bottom: 1.5, left: 1.5 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.2875 8.35c0.75 0 1.3625 0.6125 1.3625 1.3625v3.425c0 0.75-0.6125 1.3625-1.3625 1.3625-0.75 0-1.3625-0.6125-1.3625-1.3625v-3.425c0-0.75 0.6125-1.3625 1.3625-1.3625z" fill="currentColor"/> <path d="M9.7125 11.7625c0.75 0 1.3625 0.6125 1.3625 1.375 0 0.75-0.6125 1.3625-1.3625 1.3625-0.75 0-1.3625-0.6125-1.3625-1.3625v-1.375h1.3625z" fill="currentColor"/> <path d="M4.2375 9.7125c0 0.7625-0.6125 1.375-1.3625 1.375-0.75 0-1.3625-0.6125-1.3625-1.375 0-0.75 0.6125-1.3625 1.3625-1.3625h1.3625v1.3625z" fill="currentColor"/> <path d="M13.1375 8.35c0.75 0 1.3625 0.6125 1.3625 1.3625 0 0.7625-0.6125 1.375-1.3625 1.375h-3.425c-0.75 0-1.3625-0.6125-1.3625-1.375 0-0.75 0.6125-1.3625 1.3625-1.3625h3.425z" fill="currentColor"/> <path d="M6.2875 4.925c0.75 0 1.3625 0.6125 1.3625 1.3625 0 0.7625-0.6125 1.375-1.3625 1.375h-3.425c-0.75 0-1.3625-0.6125-1.3625-1.375 0-0.75 0.6125-1.3625 1.3625-1.3625h3.425z" fill="currentColor"/> <path d="M9.7125 1.5c0.75 0 1.3625 0.6125 1.3625 1.3625v3.425c0 0.7625-0.6125 1.375-1.3625 1.375-0.75 0-1.3625-0.6125-1.3625-1.375v-3.425c0-0.75 0.6125-1.3625 1.3625-1.3625z" fill="currentColor"/> <path d="M13.125 4.925c0.75 0 1.3625 0.6125 1.3625 1.3625 0 0.7625-0.6125 1.375-1.3625 1.375h-1.3625v-1.375c0-0.75 0.6125-1.3625 1.3625-1.3625z" fill="currentColor"/> <path d="M6.2875 1.5c0.75 0 1.3625 0.6125 1.3625 1.3625v1.375h-1.3625c-0.75 0-1.3625-0.6125-1.3625-1.375 0-0.75 0.6125-1.3625 1.3625-1.3625z" fill="currentColor"/>',
      ],
    })
    var ez = a("pkoC"),
      eU = a.n(ez),
      eH = a("vHop"),
      eK = a("FvYa"),
      eq = a("IZV1"),
      eF = a("KFso")
    function eY(e) {
      let t,
        a,
        i,
        o,
        r,
        l,
        d,
        c,
        u,
        p,
        h,
        g = (0, n.c)(24),
        { hasSlackInstallation: m, canSetUpSlack: f, onAdd: _, triggerRef: v } = e,
        x = (0, S.A)()
      if (!m) {
        let e
        ;(g[0] !== f
          ? ((e = f
              ? (0, s.jsx)(E.A, {
                  id: "dotIsland.automations.addMenu.connectSlackHint",
                  defaultMessage: "Connect Slack to monitor a channel",
                })
              : (0, s.jsx)(E.A, {
                  id: "dotIsland.automations.addMenu.slackUnavailableHint",
                  defaultMessage: "Slack monitoring is unavailable",
                })),
            (g[0] = f),
            (g[1] = e))
          : (e = g[1]),
          (t = e))
      }
      ;(g[2] !== x
        ? ((a = x.formatMessage({ id: "dotIsland.automations.add", defaultMessage: "Add automation" })),
          (g[2] = x),
          (g[3] = a))
        : (a = g[3]),
        g[4] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, s.jsx)(k.D_h, {})), (g[4] = i)) : (i = g[4]),
        g[5] !== a || g[6] !== v
          ? ((o = (0, s.jsx)(e_.$, {
              ref: v,
              color: "ghost",
              size: "formatToolbarIcon",
              "aria-label": a,
              children: i,
            })),
            (g[5] = a),
            (g[6] = v),
            (g[7] = o))
          : (o = g[7]))
      let y = !m
      return (
        g[8] !== _ ? ((r = () => _("slack")), (g[8] = _), (g[9] = r)) : (r = g[9]),
        g[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(E.A, {
              id: "dotIsland.automations.addMenu.monitorChannel",
              defaultMessage: "Monitor Slack channel",
            })),
            (g[10] = l))
          : (l = g[10]),
        g[11] !== t || g[12] !== y || g[13] !== r
          ? ((d = (0, s.jsx)(ex.ms.Item, {
              leftIconAsset: eW,
              disabled: y,
              focusableWhenDisabled: !0,
              tooltipText: t,
              onSelect: r,
              children: l,
            })),
            (g[11] = t),
            (g[12] = y),
            (g[13] = r),
            (g[14] = d))
          : (d = g[14]),
        g[15] !== _ ? ((c = () => _("scheduled")), (g[15] = _), (g[16] = c)) : (c = g[16]),
        g[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(E.A, {
              id: "dotIsland.automations.addMenu.scheduledTask",
              defaultMessage: "Scheduled task",
            })),
            (g[17] = u))
          : (u = g[17]),
        g[18] !== c
          ? ((p = (0, s.jsx)(ex.ms.Item, { leftIconAsset: eB.s, onSelect: c, children: u })), (g[18] = c), (g[19] = p))
          : (p = g[19]),
        g[20] !== p || g[21] !== o || g[22] !== d
          ? ((h = (0, s.jsxs)(ex.Ab, { align: "end", contentWidth: "menuNarrow", triggerButton: o, children: [d, p] })),
            (g[20] = p),
            (g[21] = o),
            (g[22] = d),
            (g[23] = h))
          : (h = g[23]),
        h
      )
    }
    var eV = a("krEH")
    function e$(e) {
      let t,
        a,
        i,
        o,
        r = (0, n.c)(32),
        {
          dotId: l,
          hasSlackInstallation: d,
          canSetUpSlack: c,
          onAdd: u,
          onSelect: p,
          showPaused: h,
          onShowPausedChange: g,
          addButtonRef: m,
        } = e,
        f = (0, v.gh)(eo.u),
        _ = (0, S.A)(),
        { data: x, isLoading: y, error: w } = (0, v._U)(eF.J, l)
      if (null != w) {
        let e, a, n
        ;(r[0] !== l || r[1] !== f.query
          ? ((e = () => void f.query.invalidate(eF.J, l)), (r[0] = l), (r[1] = f.query), (r[2] = e))
          : (e = r[2]),
          r[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(E.A, {
                id: "dotIsland.automations.retry",
                defaultMessage: "Retry loading automations",
              })),
              (r[3] = a))
            : (a = r[3]),
          r[4] !== e
            ? ((n = (0, s.jsx)(e_.$, { size: "actionSm", color: "ghost", onClick: e, children: a })),
              (r[4] = e),
              (r[5] = n))
            : (n = r[5]),
          (t = n))
      } else if (y) {
        let e
        ;(r[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              className: "py-1 text-sm text-tertiary",
              role: "status",
              children: (0, s.jsx)(E.A, {
                id: "dotIsland.automations.loading",
                defaultMessage: "Loading automations\u2026",
              }),
            })),
            (r[6] = e))
          : (e = r[6]),
          (t = e))
      } else if (null != x && x.length > 0) {
        let e, a, n, i
        if (r[7] !== _ || r[8] !== x || r[9] !== p || r[10] !== g || r[11] !== h) {
          let t,
            [i, o] = eU()(x, eQ)
          r[15] !== _ || r[16] !== p
            ? ((t = (e) => {
                let t,
                  { automation: a } = e,
                  n = (0, eH.OK)(e),
                  i = a.webhook_triggers?.[0],
                  o = i?.connector_type === "slack" && "message" === i.webhook_name,
                  r = (0, s.jsx)(N.I, { asset: eB.s, "aria-hidden": !0 })
                return (
                  o
                    ? (r = (0, s.jsx)(N.I, { asset: eW, "aria-hidden": !0 }))
                    : null != i
                      ? (r = (0, s.jsx)(eK.R, {
                          alt: "",
                          className: "size-4",
                          knownAppId: i.connector_type,
                          logoUrl: i.presentation?.icon_url,
                          fallback: (0, s.jsx)(N.I, { asset: eB.s, "aria-hidden": !0 }),
                        }))
                      : "condition_watch" === a.timing_mode && (r = (0, s.jsx)(k.h2I, { "aria-hidden": !0 })),
                  (t = a.is_enabled
                    ? null != i || "condition_watch" === a.timing_mode
                      ? (0, s.jsx)(E.A, { id: "dotIsland.automations.monitorStatus", defaultMessage: "Monitor" })
                      : (0, eV.bI)(e, _)
                    : (0, s.jsx)(E.A, { id: "inbox.automations.pausedRowStatus", defaultMessage: "Paused" })),
                  (0, s.jsxs)(
                    eu.x.ItemButton,
                    {
                      "data-automation-id": a.id,
                      onClick: () => p(e),
                      children: [
                        (0, s.jsx)(eu.x.ItemLeading, { variant: "intrinsic", children: r }),
                        (0, s.jsx)(eu.x.ItemLabel, {
                          truncate: !1,
                          children: (0, s.jsx)(eq.E, { animateOnGroupHover: !0, dir: "auto", title: n, children: n }),
                        }),
                        (0, s.jsx)(eu.x.ItemMeta, { className: "max-w-3/4 text-end wrap-anywhere", children: t }),
                      ],
                    },
                    a.id,
                  )
                )
              }),
              (r[15] = _),
              (r[16] = p),
              (r[17] = t))
            : (t = r[17])
          let l = t
          ;((e = i.map(l)),
            (a =
              o.length > 0 &&
              (0, s.jsx)(eu.x.ItemButton, {
                tone: "muted",
                showChevron: !1,
                "aria-expanded": h,
                onClick: () => g(!h),
                children: (0, s.jsx)(eu.x.ItemLabel, {
                  className: "text-xs!",
                  expanded: h,
                  children: h
                    ? (0, s.jsx)(E.A, {
                        id: "dotIsland.automations.hidePaused",
                        defaultMessage: "Hide paused ({count, number})",
                        values: { count: o.length },
                      })
                    : (0, s.jsx)(E.A, {
                        id: "dotIsland.automations.showPaused",
                        defaultMessage: "Show paused ({count, number})",
                        values: { count: o.length },
                      }),
                }),
              })),
            (n = h && o.map(l)),
            (r[7] = _),
            (r[8] = x),
            (r[9] = p),
            (r[10] = g),
            (r[11] = h),
            (r[12] = e),
            (r[13] = a),
            (r[14] = n))
        } else ((e = r[12]), (a = r[13]), (n = r[14]))
        ;(r[18] !== e || r[19] !== a || r[20] !== n
          ? ((i = (0, s.jsxs)(s.Fragment, { children: [e, a, n] })), (r[18] = e), (r[19] = a), (r[20] = n), (r[21] = i))
          : (i = r[21]),
          (t = i))
      } else {
        let e
        ;(r[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              className: "py-1 text-sm text-tertiary",
              children: (0, s.jsx)(E.A, { id: "dotIsland.automations.empty", defaultMessage: "No automations yet" }),
            })),
            (r[22] = e))
          : (e = r[22]),
          (t = e))
      }
      return (
        r[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(E.A, { id: "dotIsland.automations.heading", defaultMessage: "Automations" })), (r[23] = a))
          : (a = r[23]),
        r[24] !== m || r[25] !== c || r[26] !== d || r[27] !== u
          ? ((i = (0, s.jsx)(eY, { hasSlackInstallation: d, canSetUpSlack: c, triggerRef: m, onAdd: u })),
            (r[24] = m),
            (r[25] = c),
            (r[26] = d),
            (r[27] = u),
            (r[28] = i))
          : (i = r[28]),
        r[29] !== t || r[30] !== i
          ? ((o = (0, s.jsx)(eu.x.Section, {
              sectionKey: "dot-customize-automations",
              persistExpansion: !1,
              headingLevel: 3,
              title: a,
              after: i,
              children: t,
            })),
            (r[29] = t),
            (r[30] = i),
            (r[31] = o))
          : (o = r[31]),
        o
      )
    }
    function eQ(e) {
      return e.automation.is_enabled
    }
    var eZ = a("Jcrc"),
      eJ = a("yCfc"),
      eX = a("SXWr"),
      e0 = a("zE0W"),
      e5 = a("CPf1"),
      e1 = a("uQ1J"),
      e2 = a("Ky7P"),
      e3 = a("kvzF"),
      e7 = a("MZ1a"),
      e6 = a("on57")
    function e4() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("div", {
              className: "shrink-0 pt-2.5",
              children: (0, s.jsx)(eu.x.Section, {
                sectionKey: "dot-customize",
                mode: "heading",
                headingLevel: 2,
                title: (0, s.jsx)(E.A, { ...ej.V.customize }),
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function e8(e) {
      let t,
        a,
        i = (0, n.c)(6),
        { id: o, setup: r, children: l } = e,
        d = r ? "text-blue" : "text-tertiary"
      return (
        i[0] !== d ? ((t = (0, e6.A)("max-w-1/2 truncate text-sm", d)), (i[0] = d), (i[1] = t)) : (t = i[1]),
        i[2] !== l || i[3] !== o || i[4] !== t
          ? ((a = (0, s.jsx)("span", { id: o, className: t, children: l })),
            (i[2] = l),
            (i[3] = o),
            (i[4] = t),
            (i[5] = a))
          : (a = i[5]),
        a
      )
    }
    var e9 = a("MXad")
    let te = (0, w.lazy)(async () => ({ default: (await a.e(667516).then(() => a("KcYD"))).SharedDotSlackSetupPanel }))
    function tt(e) {
      let t,
        a,
        i,
        o,
        r,
        l,
        d,
        c,
        u,
        p,
        h,
        g,
        m,
        f,
        _,
        v,
        x = (0, n.c)(71),
        { profile: y, setup: T, teamsEnabled: b, onSetupChange: A, suggestedName: C } = e,
        P = (0, S.A)(),
        M = (0, w.useId)(),
        j = (0, w.useRef)(null),
        I = (0, w.useRef)(null),
        R = (0, w.useRef)(null),
        O = (0, w.useRef)(null),
        L = T?.method ?? null
      ;(x[0] !== L
        ? ((t = () => {
            if (L) j.current?.focus({ preventScroll: !0 })
            else if (O.current) {
              let e = "teams" === O.current ? R : I
              e.current?.querySelector("button")?.focus({ preventScroll: !0 })
            }
            O.current = L
          }),
          (a = [L]),
          (x[0] = L),
          (x[1] = t),
          (x[2] = a))
        : ((t = x[1]), (a = x[2])),
        (0, w.useLayoutEffect)(t, a))
      let D = "slack" === L
      x[3] !== y ? ((i = (0, G.bH)(y) && !(0, G.QU)(y)), (x[3] = y), (x[4] = i)) : (i = x[4])
      let B = i
      x[5] !== P || x[6] !== y ? ((o = (0, e1.k)(y, P, "size-5")), (x[5] = P), (x[6] = y), (x[7] = o)) : (o = x[7])
      let { title: W } = o
      x[8] !== y ? ((r = (0, G.iM)(y)), (x[8] = y), (x[9] = r)) : (r = x[9])
      let z = r
      x[10] !== C
        ? ((l = (e) => (0, s.jsx)(ta, { method: "slack", trigger: e, suggestedName: C })), (x[10] = C), (x[11] = l))
        : (l = x[11])
      let U = l,
        H = D ? "setup" : "shortcut",
        K = T?.method === "slack" ? T.resume : void 0
      x[12] !== A
        ? ((d = () => A({ method: "slack" })), (c = () => A(null)), (x[12] = A), (x[13] = d), (x[14] = c))
        : ((d = x[13]), (c = x[14]))
      let q = D ? void 0 : U
      x[15] !== q || x[16] !== K || x[17] !== d || x[18] !== c
        ? ((u = { isVisible: !0, setupResume: K, onSetup: d, onSetupClose: c, renderShortcut: q }),
          (x[15] = q),
          (x[16] = K),
          (x[17] = d),
          (x[18] = c),
          (x[19] = u))
        : (u = x[19])
      let F = u
      ;(x[20] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, s.jsx)(e5.MV, {})), (x[20] = p)) : (p = x[20]),
        x[21] !== B || x[22] !== y || x[23] !== D || x[24] !== z || x[25] !== H || x[26] !== F || x[27] !== W
          ? ((h =
              z &&
              (0, s.jsx)(
                e2.SharedDotSlackRow,
                {
                  setupPanel: D ? te : void 0,
                  ...F,
                  dotId: y.id,
                  displayName: W,
                  isProvisioned: null != y.service_account_account_user_id,
                  canManage: B,
                  unavailableFallback: (0, s.jsx)(ta, {
                    method: "slack",
                    trigger: {
                      disabled: !0,
                      loading: !1,
                      settingsValue: (0, s.jsx)(E.A, {
                        id: "dotIsland.contactInfo.slackUnavailable",
                        defaultMessage: "Unavailable",
                      }),
                    },
                  }),
                },
                H,
              )),
            (x[21] = B),
            (x[22] = y),
            (x[23] = D),
            (x[24] = z),
            (x[25] = H),
            (x[26] = F),
            (x[27] = W),
            (x[28] = h))
          : (h = x[28]),
        x[29] !== y || x[30] !== z || x[31] !== H || x[32] !== F
          ? ((g =
              !z &&
              null != y.active_root_thread_id &&
              (0, s.jsx)(e2.Um, { threadId: y.active_root_thread_id, mode: H, setupPanel: te, ...F }, H)),
            (x[29] = y),
            (x[30] = z),
            (x[31] = H),
            (x[32] = F),
            (x[33] = g))
          : (g = x[33]),
        x[34] !== h || x[35] !== g
          ? ((m = (0, s.jsx)("div", { ref: I, children: (0, s.jsxs)(w.Suspense, { fallback: p, children: [h, g] }) })),
            (x[34] = h),
            (x[35] = g),
            (x[36] = m))
          : (m = x[36]))
      let Y = m
      x[37] !== B || x[38] !== L || x[39] !== A || x[40] !== y || x[41] !== T || x[42] !== b
        ? ((f =
            b && B && null != y.service_account_account_user_id
              ? (0, s.jsx)("div", {
                  ref: R,
                  children: (0, s.jsx)(w.Suspense, {
                    fallback: (0, s.jsx)(e5.MV, {}),
                    children: (0, s.jsx)(e3.E, {
                      target: { kind: "shared", dot: y, resume: T?.method === "teams" ? T.resume : void 0 },
                      mode: "teams" === L ? "setup" : "shortcut",
                      onSetup: () => A({ method: "teams" }),
                      onClose: () => A(null),
                      renderShortcut: (e) =>
                        (0, s.jsx)(ta, { method: "teams", trigger: e, suggestedName: y.display_name?.trim() }),
                    }),
                  }),
                })
              : null),
          (x[37] = B),
          (x[38] = L),
          (x[39] = A),
          (x[40] = y),
          (x[41] = T),
          (x[42] = b),
          (x[43] = f))
        : (f = x[43])
      let V = f
      if (L) {
        let e, t, a, n, i, o, r, l
        ;(x[44] !== P
          ? ((e = P.formatMessage({ id: "dotIsland.slack.back", defaultMessage: "Back to Contact info" })),
            (x[44] = P),
            (x[45] = e))
          : (e = x[45]),
          x[46] !== A ? ((t = () => A(null)), (x[46] = A), (x[47] = t)) : (t = x[47]),
          x[48] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, s.jsx)(k.z_d, {})), (x[48] = a)) : (a = x[48]),
          x[49] !== e || x[50] !== t
            ? ((n = (0, s.jsx)(e7.DW, {
                ref: j,
                uniform: !0,
                type: "button",
                className: "size-8!",
                "aria-label": e,
                onClick: t,
                children: a,
              })),
              (x[49] = e),
              (x[50] = t),
              (x[51] = n))
            : (n = x[51]))
        let d = "slack" === L ? eJ.Q : eZ.f
        x[52] !== d
          ? ((i = (0, s.jsx)("div", {
              className: "mx-auto flex size-10 items-center justify-center rounded-xl bg-text/5",
              children: (0, s.jsx)(N.I, { asset: d }),
            })),
            (x[52] = d),
            (x[53] = i))
          : (i = x[53])
        let c = e9.D[L]
        ;(x[54] !== c ? ((o = (0, s.jsx)(E.A, { ...c })), (x[54] = c), (x[55] = o)) : (o = x[55]),
          x[56] !== M || x[57] !== o
            ? ((r = (0, s.jsx)("h2", { id: M, className: "mt-5 mb-1 text-center text-lg font-medium", children: o })),
              (x[56] = M),
              (x[57] = o),
              (x[58] = r))
            : (r = x[58]))
        let u = "slack" === L ? Y : V
        return (
          x[59] !== M || x[60] !== n || x[61] !== i || x[62] !== r || x[63] !== u
            ? ((l = (0, s.jsxs)("section", {
                "aria-labelledby": M,
                className: "relative p-4",
                children: [n, i, r, u],
              })),
              (x[59] = M),
              (x[60] = n),
              (x[61] = i),
              (x[62] = r),
              (x[63] = u),
              (x[64] = l))
            : (l = x[64]),
          l
        )
      }
      return (
        x[65] !== W
          ? ((_ = (0, s.jsx)(E.A, {
              id: "dotIsland.contactInfo.title",
              defaultMessage: "{name}\u2019s contact info",
              values: { name: W },
            })),
            (x[65] = W),
            (x[66] = _))
          : (_ = x[66]),
        x[67] !== Y || x[68] !== _ || x[69] !== V
          ? ((v = (0, s.jsxs)(eu.x.Section, {
              sectionKey: "dot-customize-contact",
              persistExpansion: !1,
              headingLevel: 3,
              title: _,
              children: [Y, V],
            })),
            (x[67] = Y),
            (x[68] = _),
            (x[69] = V),
            (x[70] = v))
          : (v = x[70]),
        v
      )
    }
    function ta(e) {
      let t,
        a,
        i,
        o,
        r,
        l,
        d,
        c,
        u,
        p,
        h = (0, n.c)(29),
        { method: g, trigger: m, suggestedName: f } = e
      h[0] !== m
        ? (({ loading: a, settingsValue: i, ...t } = m), (h[0] = m), (h[1] = t), (h[2] = a), (h[3] = i))
        : ((t = h[1]), (a = h[2]), (i = h[3]))
      let _ = "dialog" === t["aria-haspopup"],
        v = e9.D[g]
      h[4] !== v ? ((o = (0, s.jsx)(E.A, { ...v })), (h[4] = v), (h[5] = o)) : (o = h[5])
      let x = o,
        y = "string" == typeof i,
        w = _ && null == i && f ? `@${f}` : null,
        T = y ? i : w,
        S = _ && null == i && !t["aria-busy"] && !a,
        b = _ ? void 0 : t["aria-haspopup"],
        A = _ ? void 0 : t["aria-expanded"],
        C = y ? void 0 : "text-tertiary"
      return (
        h[6] !== g
          ? ((r = "slack" === g ? (0, s.jsx)(N.I, { asset: eX.I }) : (0, s.jsx)(e0.A, { "aria-hidden": "true" })),
            (h[6] = g),
            (h[7] = r))
          : (r = h[7]),
        h[8] !== C || h[9] !== r
          ? ((l = (0, s.jsx)(eu.x.ItemLeading, { variant: "intrinsic", className: C, children: r })),
            (h[8] = C),
            (h[9] = r),
            (h[10] = l))
          : (l = h[10]),
        h[11] !== y || h[12] !== T || h[13] !== x
          ? ((d = (0, s.jsx)(eu.x.ItemLabel, {
              children: T
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsxs)("span", { className: "sr-only", children: [x, " "] }),
                      (0, s.jsx)("bdi", { dir: "auto", className: y ? void 0 : "text-tertiary", children: T }),
                    ],
                  })
                : x,
            })),
            (h[11] = y),
            (h[12] = T),
            (h[13] = x),
            (h[14] = d))
          : (d = h[14]),
        h[15] !== y || h[16] !== i || h[17] !== S
          ? ((c = S
              ? (0, s.jsx)(E.A, { id: "multiDotSidebar.customize.contactSetup", defaultMessage: "Set up" })
              : !y && i),
            (h[15] = y),
            (h[16] = i),
            (h[17] = S),
            (h[18] = c))
          : (c = h[18]),
        h[19] !== S || h[20] !== c
          ? ((u = (0, s.jsx)(e8, { setup: S, children: c })), (h[19] = S), (h[20] = c), (h[21] = u))
          : (u = h[21]),
        h[22] !== t || h[23] !== u || h[24] !== b || h[25] !== A || h[26] !== l || h[27] !== d
          ? ((p = (0, s.jsxs)(eu.x.ItemButton, { ...t, "aria-haspopup": b, "aria-expanded": A, children: [l, d, u] })),
            (h[22] = t),
            (h[23] = u),
            (h[24] = b),
            (h[25] = A),
            (h[26] = l),
            (h[27] = d),
            (h[28] = p))
          : (p = h[28]),
        p
      )
    }
    var ts = a("aqjX"),
      tn = a("Dgsu"),
      ti = a("Szsk"),
      to = a("dGXi"),
      tr = a("c2O3"),
      tl = a("nGRg"),
      td = a("D8DZ"),
      tc = a("JOAf"),
      tu = a("MM0V"),
      tp = a("zLIa"),
      th = a("PSRz")
    function tg(e) {
      let t,
        a,
        i,
        o,
        r,
        l,
        d,
        c,
        u,
        p,
        h,
        g = (0, n.c)(49),
        { accountId: m, userId: f, dotId: _ } = e,
        {
          editor: v,
          removing: x,
          setRemoving: y,
          focusAfterEditing: T,
          busy: b,
          failed: A,
          deleteConflict: C,
          closeEditor: P,
          logins: M,
          listUnavailable: j,
          addPassword: k,
          savePassword: R,
          editPassword: O,
          removePassword: G,
        } = (function (e, t, a) {
          let s,
            i,
            o,
            r,
            l,
            d,
            c,
            u,
            p,
            h,
            g,
            m,
            f,
            _ = (0, n.c)(42)
          ;(_[0] !== e || _[1] !== t
            ? ((s = { accountId: e, userId: t }), (_[0] = e), (_[1] = t), (_[2] = s))
            : (s = _[2]),
            _[3] !== e ? ((i = { "ChatGPT-Account-ID": e }), (_[3] = e), (_[4] = i)) : (i = _[4]),
            _[5] !== s || _[6] !== i
              ? ((o = { expectedIdentity: s, additionalHeaders: i, retry: !1 }), (_[5] = s), (_[6] = i), (_[7] = o))
              : (o = _[7]))
          let v = o,
            [x, y] = (0, w.useState)(),
            [T, S] = (0, w.useState)(),
            E = (0, w.useRef)(null)
          _[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = function (e, t) {
                t && !t.disabled && E.current === e && ((E.current = null), t.focus({ preventScroll: !0 }))
              }),
              (_[8] = r))
            : (r = _[8])
          let b = r,
            [A, C] = (0, w.useState)(!1),
            [P, M] = (0, w.useState)(!1),
            [j, I] = (0, w.useState)(!1)
          _[9] !== x
            ? ((l = function () {
                ;((E.current = x?.login.version ? x.id : "add"), y(void 0), M(!1))
              }),
              (_[9] = x),
              (_[10] = l))
            : (l = _[10])
          let N = l
          _[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = async function (e) {
                ;(C(!0), M(!1), I(!1))
                try {
                  await e()
                } catch {
                  M(!0)
                }
                C(!1)
              }),
              (_[11] = d))
            : (d = _[11])
          let k = d
          _[12] !== a
            ? ((c = (e) => ({ path: { tbo_id: a, credential_id: e } })), (_[12] = a), (_[13] = c))
            : (c = _[13])
          let R = c,
            O = (function (e, t) {
              let a,
                s,
                i,
                o = (0, n.c)(10),
                { accountId: r, userId: l } = t.expectedIdentity
              return (
                o[0] !== r || o[1] !== e || o[2] !== l
                  ? ((a = ["team-dot-passwords", r, l, e]), (o[0] = r), (o[1] = e), (o[2] = l), (o[3] = a))
                  : (a = o[3]),
                o[4] !== e || o[5] !== t
                  ? ((s = (a) => {
                      let { pageParam: s, signal: n } = a
                      return ef.Request.safeGet("/tbo/{tbo_id}/passwords", {
                        ...t,
                        parameters: { path: { tbo_id: e }, query: { cursor: s } },
                        signal: n,
                      })
                    }),
                    (o[4] = e),
                    (o[5] = t),
                    (o[6] = s))
                  : (s = o[6]),
                o[7] !== a || o[8] !== s
                  ? ((i = {
                      queryKey: a,
                      queryFn: s,
                      initialPageParam: void 0,
                      getNextPageParam: tm,
                      retry: !1,
                      staleTime: 0,
                      gcTime: 0,
                    }),
                    (o[7] = a),
                    (o[8] = s),
                    (o[9] = i))
                  : (i = o[9]),
                (0, tc.q)(i)
              )
            })(a, v)
          _[14] !== O.data || _[15] !== O.error
            ? ((u = !O.data || (O.error instanceof eM.FetchError && [401, 403, 404].includes(O.error.status))),
              (_[14] = O.data),
              (_[15] = O.error),
              (_[16] = u))
            : (u = _[16])
          let G = u
          _[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((p = function () {
                ;(M(!1), y({ id: crypto.randomUUID(), login: { origin: "", username: "", password: "", version: 0 } }))
              }),
              (_[17] = p))
            : (p = _[17])
          let L = p
          _[18] !== N || _[19] !== v || _[20] !== O || _[21] !== R
            ? ((h = function (e, t) {
                k(async () => {
                  ;(await ef.Request.safePut("/tbo/{tbo_id}/passwords/{credential_id}", {
                    ...v,
                    parameters: R(e),
                    requestBody: t,
                  }),
                    await O.refetch(),
                    N())
                })
              }),
              (_[18] = N),
              (_[19] = v),
              (_[20] = O),
              (_[21] = R),
              (_[22] = h))
            : (h = _[22])
          let D = h
          _[23] !== v || _[24] !== R
            ? ((g = function (e) {
                k(async () => {
                  let t = await ef.Request.safePost("/tbo/{tbo_id}/passwords/{credential_id}/reveal", {
                    ...v,
                    parameters: R(e.credential_id),
                  })
                  y({ id: e.credential_id, login: t })
                })
              }),
              (_[23] = v),
              (_[24] = R),
              (_[25] = g))
            : (g = _[25])
          let B = g
          _[26] !== v || _[27] !== O || _[28] !== R
            ? ((m = function (e) {
                k(async () => {
                  try {
                    await ef.Request.safeDelete("/tbo/{tbo_id}/passwords/{credential_id}", {
                      ...v,
                      parameters: { ...R(e.credential_id), query: { version: e.version } },
                    })
                  } catch (e) {
                    if ((S(void 0), e instanceof eM.FetchError && 409 === e.status)) {
                      ;(I(!0), await O.refetch())
                      return
                    }
                    throw e
                  }
                  ;(await O.refetch(), (E.current = "add"), S(void 0))
                })
              }),
              (_[26] = v),
              (_[27] = O),
              (_[28] = R),
              (_[29] = m))
            : (m = _[29])
          let W = m
          return (
            _[30] !== A ||
            _[31] !== N ||
            _[32] !== j ||
            _[33] !== B ||
            _[34] !== x ||
            _[35] !== P ||
            _[36] !== G ||
            _[37] !== O ||
            _[38] !== W ||
            _[39] !== T ||
            _[40] !== D
              ? ((f = {
                  editor: x,
                  removing: T,
                  setRemoving: S,
                  focusAfterEditing: b,
                  busy: A,
                  failed: P,
                  deleteConflict: j,
                  closeEditor: N,
                  logins: O,
                  listUnavailable: G,
                  addPassword: L,
                  savePassword: D,
                  editPassword: B,
                  removePassword: W,
                }),
                (_[30] = A),
                (_[31] = N),
                (_[32] = j),
                (_[33] = B),
                (_[34] = x),
                (_[35] = P),
                (_[36] = G),
                (_[37] = O),
                (_[38] = W),
                (_[39] = T),
                (_[40] = D),
                (_[41] = f))
              : (f = _[41]),
            f
          )
        })(m, f, _),
        L = (0, S.A)()
      g[0] !== L
        ? ((t = L.formatMessage({ id: "teamDot.passwords.add", defaultMessage: "Add password" })),
          (g[0] = L),
          (g[1] = t))
        : (t = g[1])
      let D = t
      g[2] !== L
        ? ((a = L.formatMessage({ id: "dotIsland.passwords", defaultMessage: "Passwords" })), (g[2] = L), (g[3] = a))
        : (a = g[3])
      let B = a
      if (v) {
        let e
        ;(g[4] !== D || g[5] !== v.login.version || g[6] !== L
          ? ((e =
              0 === v.login.version
                ? D
                : L.formatMessage({ id: "teamDot.passwords.editTitle", defaultMessage: "Edit password" })),
            (g[4] = D),
            (g[5] = v.login.version),
            (g[6] = L),
            (g[7] = e))
          : (e = g[7]),
          (B = e))
      }
      return (
        g[8] !== B
          ? ((i = (0, s.jsx)(I.L3, { className: "text-base font-semibold tracking-tight", children: B })),
            (g[8] = B),
            (g[9] = i))
          : (i = g[9]),
        g[10] !== D || g[11] !== k || g[12] !== b || g[13] !== v || g[14] !== T || g[15] !== j
          ? ((o =
              !v &&
              !j &&
              (0, s.jsxs)(e_.$, {
                size: "actionSm",
                color: "secondary",
                ref: (e) => T("add", e),
                disabled: b,
                onClick: k,
                children: [(0, s.jsx)(N.I, { asset: tl.f, "aria-hidden": !0 }), D],
              })),
            (g[10] = D),
            (g[11] = k),
            (g[12] = b),
            (g[13] = v),
            (g[14] = T),
            (g[15] = j),
            (g[16] = o))
          : (o = g[16]),
        g[17] !== i || g[18] !== o
          ? ((r = (0, s.jsxs)("div", {
              className: "flex min-h-8 items-center justify-between gap-3 pe-9",
              children: [i, o],
            })),
            (g[17] = i),
            (g[18] = o),
            (g[19] = r))
          : (r = g[19]),
        g[20] !== A
          ? ((l =
              A &&
              (0, s.jsx)("p", {
                role: "alert",
                children: (0, s.jsx)(E.A, {
                  id: "teamDot.passwords.actionError",
                  defaultMessage: "Couldn\u2019t complete this action. Reopen the password to see its latest version.",
                }),
              })),
            (g[20] = A),
            (g[21] = l))
          : (l = g[21]),
        g[22] !== C
          ? ((d =
              C &&
              (0, s.jsx)("p", {
                role: "alert",
                children: (0, s.jsx)(E.A, {
                  id: "teamDot.passwords.deleteConflict",
                  defaultMessage: "This password changed. Review the updated entry before deleting it.",
                }),
              })),
            (g[22] = C),
            (g[23] = d))
          : (d = g[23]),
        g[24] !== b || g[25] !== P || g[26] !== v || g[27] !== R
          ? ((c = v && (0, s.jsx)(tv, { login: v.login, busy: b, onClose: P, onSave: (e) => R(v.id, e) })),
            (g[24] = b),
            (g[25] = P),
            (g[26] = v),
            (g[27] = R),
            (g[28] = c))
          : (c = g[28]),
        g[29] !== b || g[30] !== O || g[31] !== v || g[32] !== T || g[33] !== j || g[34] !== M || g[35] !== y
          ? ((u =
              !v &&
              (0, s.jsx)(tf, { logins: M, unavailable: j, busy: b, focusAfterEditing: T, onRemove: y, onEdit: O })),
            (g[29] = b),
            (g[30] = O),
            (g[31] = v),
            (g[32] = T),
            (g[33] = j),
            (g[34] = M),
            (g[35] = y),
            (g[36] = u))
          : (u = g[36]),
        g[37] !== b || g[38] !== G || g[39] !== x || g[40] !== y
          ? ((p =
              x && (0, s.jsx)(th.g, { password: x, isPending: b, onClose: () => y(void 0), onConfirm: () => G(x) })),
            (g[37] = b),
            (g[38] = G),
            (g[39] = x),
            (g[40] = y),
            (g[41] = p))
          : (p = g[41]),
        g[42] !== p || g[43] !== r || g[44] !== l || g[45] !== d || g[46] !== c || g[47] !== u
          ? ((h = (0, s.jsxs)("div", {
              className: "flex min-h-0 flex-1 flex-col gap-5 pt-4",
              "data-dd-privacy": "mask",
              children: [r, l, d, c, u, p],
            })),
            (g[42] = p),
            (g[43] = r),
            (g[44] = l),
            (g[45] = d),
            (g[46] = c),
            (g[47] = u),
            (g[48] = h))
          : (h = g[48]),
        h
      )
    }
    function tm(e) {
      return e.next_cursor ?? void 0
    }
    function tf(e) {
      let t,
        a,
        i,
        o,
        r,
        l = (0, n.c)(21),
        { logins: d, unavailable: c, busy: u, focusAfterEditing: p, onEdit: h, onRemove: g } = e,
        m = (0, S.A)()
      if (d.isPending) {
        let e
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(ey.y, {})), (l[0] = e)) : (e = l[0]),
          e
        )
      }
      if (c) {
        let e
        return (
          l[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                role: "alert",
                className: "text-sm text-secondary",
                children: (0, s.jsx)(E.A, {
                  id: "teamDot.passwords.loadError",
                  defaultMessage: "Couldn\u2019t load this Dot\u2019s passwords.",
                }),
              })),
              (l[1] = e))
            : (e = l[1]),
          e
        )
      }
      if (
        l[2] !== u ||
        l[3] !== p ||
        l[4] !== m ||
        l[5] !== d.data?.pages ||
        l[6] !== d.data?.pages.flatMap ||
        l[7] !== d.hasNextPage ||
        l[8] !== h ||
        l[9] !== g
      ) {
        let e = d.data?.pages.flatMap(t_) ?? []
        ;((t =
          0 === e.length &&
          !d.hasNextPage &&
          (0, s.jsx)("p", {
            className: "rounded-xl border border-subtle px-4 py-6 text-center text-sm text-secondary",
            children: (0, s.jsx)(E.A, {
              id: "teamDot.passwords.empty",
              defaultMessage: "This Dot has no saved passwords yet.",
            }),
          })),
          (a =
            e.length > 0 &&
            (0, s.jsx)("ul", {
              className: "rounded-xl border border-subtle",
              children: e.map((e) => {
                let t = e.origin.replace(/^https:\/\//, ""),
                  a = m.formatMessage(
                    {
                      id: "teamDot.passwords.deleteLogin",
                      defaultMessage: "Delete password for {account} on {website}",
                    },
                    { account: e.account_label, website: t },
                  )
                return (0, s.jsxs)(
                  "li",
                  {
                    className:
                      "flex items-center gap-1 border-b border-subtle pe-2 first:rounded-t-xl last:rounded-b-xl last:border-b-0 focus-within:bg-secondary-ghost-hover hover:bg-secondary-ghost-hover",
                    children: [
                      (0, s.jsxs)("button", {
                        type: "button",
                        className:
                          "flex min-w-0 flex-1 items-center gap-3 rounded-lg px-3 py-3 text-start focus-visible:outline-2 focus-visible:outline-ring",
                        disabled: u,
                        ref: (t) => p(e.credential_id, t),
                        onClick: () => h(e),
                        children: [
                          (0, s.jsx)("span", {
                            className:
                              "flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-secondary",
                            children: (0, s.jsx)(N.I, { asset: tr.U, "aria-hidden": !0 }),
                          }),
                          (0, s.jsxs)("span", {
                            className: "flex min-w-0 flex-col gap-0.5",
                            children: [
                              (0, s.jsx)("span", {
                                className: "truncate text-sm font-medium",
                                title: e.origin,
                                children: t,
                              }),
                              (0, s.jsx)("span", {
                                className: "truncate text-xs text-secondary",
                                children: e.account_label,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, s.jsx)(e_.$, {
                        type: "button",
                        color: "ghost",
                        size: "iconCircle",
                        "aria-label": a,
                        title: a,
                        disabled: u,
                        onClick: () => g(e),
                        children: (0, s.jsx)(N.I, { asset: td.c, "aria-hidden": !0 }),
                      }),
                    ],
                  },
                  e.credential_id,
                )
              }),
            })),
          (l[2] = u),
          (l[3] = p),
          (l[4] = m),
          (l[5] = d.data?.pages),
          (l[6] = d.data?.pages.flatMap),
          (l[7] = d.hasNextPage),
          (l[8] = h),
          (l[9] = g),
          (l[10] = t),
          (l[11] = a))
      } else ((t = l[10]), (a = l[11]))
      return (
        l[12] !== d.isFetchNextPageError
          ? ((i =
              d.isFetchNextPageError &&
              (0, s.jsx)("p", {
                role: "alert",
                children: (0, s.jsx)(E.A, {
                  id: "teamDot.passwords.pageError",
                  defaultMessage: "Couldn\u2019t load more passwords. Try again.",
                }),
              })),
            (l[12] = d.isFetchNextPageError),
            (l[13] = i))
          : (i = l[13]),
        l[14] !== d
          ? ((o =
              d.hasNextPage &&
              (0, s.jsx)("div", {
                className: "self-center",
                children: (0, s.jsx)(e_.$, {
                  color: "secondary",
                  disabled: d.isFetchingNextPage,
                  onClick: () => void d.fetchNextPage(),
                  children: (0, s.jsx)(E.A, { id: "teamDot.passwords.more", defaultMessage: "Load more" }),
                }),
              })),
            (l[14] = d),
            (l[15] = o))
          : (o = l[15]),
        l[16] !== t || l[17] !== a || l[18] !== i || l[19] !== o
          ? ((r = (0, s.jsxs)(s.Fragment, { children: [t, a, i, o] })),
            (l[16] = t),
            (l[17] = a),
            (l[18] = i),
            (l[19] = o),
            (l[20] = r))
          : (r = l[20]),
        r
      )
    }
    function t_(e) {
      return e.items
    }
    function tv(e) {
      let t,
        a,
        i,
        o,
        r,
        l,
        d,
        c,
        u,
        p,
        h,
        g,
        m,
        f,
        _,
        v,
        x,
        y,
        T,
        b,
        A,
        C,
        P,
        M,
        j,
        I,
        R = (0, n.c)(65),
        { login: O, busy: G, onSave: L, onClose: D } = e,
        B = (0, S.A)(),
        W = (0, w.useId)(),
        z = (0, w.useId)(),
        U = (0, w.useId)(),
        [H, K] = (0, w.useState)(!1)
      R[0] !== B
        ? ((t = function (e) {
            try {
              let t = new URL(e.value)
              if ("https:" === t.protocol && !t.username && !t.password) {
                ;((e.value = t.origin), e.setCustomValidity(""))
                return
              }
            } catch {}
            e.setCustomValidity(
              B.formatMessage({
                id: "teamDot.passwords.websiteError",
                defaultMessage: "Enter an HTTPS website without a username or password in its address.",
              }),
            )
          }),
          (R[0] = B),
          (R[1] = t))
        : (t = R[1])
      let q = t
      R[2] !== B || R[3] !== H
        ? ((a = H
            ? B.formatMessage({ id: "teamDot.passwords.hide", defaultMessage: "Hide password" })
            : B.formatMessage({ id: "teamDot.passwords.show", defaultMessage: "Show password" })),
          (R[2] = B),
          (R[3] = H),
          (R[4] = a))
        : (a = R[4])
      let F = a
      ;(R[5] !== O.version || R[6] !== q || R[7] !== L
        ? ((i = (e) => {
            e.preventDefault()
            let t = e.currentTarget,
              a = t.elements.namedItem("origin"),
              s = t.elements.namedItem("username"),
              n = t.elements.namedItem("password")
            a instanceof HTMLInputElement &&
              s instanceof HTMLInputElement &&
              n instanceof HTMLInputElement &&
              (q(a),
              t.reportValidity() &&
                L({ origin: a.value, username: s.value || null, password: n.value, version: O.version }))
          }),
          (R[5] = O.version),
          (R[6] = q),
          (R[7] = L),
          (R[8] = i))
        : (i = R[8]),
        R[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(tu.l, {
              type: "warning",
              variant: "callout",
              Icon: k.Ko7,
              content: (0, s.jsx)(E.A, {
                id: "teamDot.passwords.sharingWarning",
                defaultMessage:
                  "Anyone this {dot} is shared with can use this account through the {dot}. Only managers can view the password.",
                values: { dot: "Dot" },
              }),
            })),
            (R[9] = o))
          : (o = R[9]),
        R[10] !== z
          ? ((r = (0, s.jsx)("div", { id: z, className: "shrink-0", children: o })), (R[10] = z), (R[11] = r))
          : (r = R[11]),
        R[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(E.A, { id: "teamDot.passwords.website", defaultMessage: "Website" })), (R[12] = l))
          : (l = R[12]))
      let Y = `${z} ${U}`
      ;(R[13] !== q ? ((d = (e) => q(e.currentTarget)), (R[13] = q), (R[14] = d)) : (d = R[14]),
        R[15] !== O.origin || R[16] !== Y || R[17] !== d
          ? ((c = (0, s.jsxs)("label", {
              className: "flex flex-col gap-1.5 text-sm font-medium",
              children: [
                l,
                (0, s.jsx)(tp.pd, {
                  variant: "onboarding",
                  autoFocus: !0,
                  type: "url",
                  "aria-describedby": Y,
                  placeholder: "https://example.com",
                  required: !0,
                  maxLength: 512,
                  name: "origin",
                  defaultValue: O.origin,
                  onBlur: d,
                  onInput: tx,
                }),
              ],
            })),
            (R[15] = O.origin),
            (R[16] = Y),
            (R[17] = d),
            (R[18] = c))
          : (c = R[18]),
        R[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(E.A, {
              id: "teamDot.passwords.browserPermission",
              defaultMessage: "Saving makes this the login the Dot will use on this exact website.",
            })),
            (R[19] = u))
          : (u = R[19]),
        R[20] !== U
          ? ((p = (0, s.jsx)("p", { id: U, className: "text-xs leading-4 text-secondary", children: u })),
            (R[20] = U),
            (R[21] = p))
          : (p = R[21]),
        R[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, s.jsx)(E.A, { id: "teamDot.passwords.username", defaultMessage: "Username (optional)" })),
            (R[22] = h))
          : (h = R[22]))
      let V = O.username ?? ""
      ;(R[23] !== V
        ? ((g = (0, s.jsxs)("label", {
            className: "flex flex-col gap-1.5 text-sm font-medium",
            children: [
              h,
              (0, s.jsx)(tp.pd, {
                variant: "onboarding",
                autoComplete: "off",
                maxLength: 1024,
                name: "username",
                defaultValue: V,
              }),
            ],
          })),
          (R[23] = V),
          (R[24] = g))
        : (g = R[24]),
        R[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, s.jsx)(E.A, { id: "teamDot.passwords.password", defaultMessage: "Password" })), (R[25] = m))
          : (m = R[25]),
        R[26] !== W
          ? ((f = (0, s.jsx)("label", { htmlFor: W, className: "text-sm font-medium", children: m })),
            (R[26] = W),
            (R[27] = f))
          : (f = R[27]))
      let $ = H ? "text" : "password"
      R[28] !== H ? ((_ = () => K(!H)), (R[28] = H), (R[29] = _)) : (_ = R[29])
      let Q = H ? to.E : ti.B
      return (
        R[30] !== Q ? ((v = (0, s.jsx)(N.I, { asset: Q, "aria-hidden": !0 })), (R[30] = Q), (R[31] = v)) : (v = R[31]),
        R[32] !== _ || R[33] !== v || R[34] !== F
          ? ((x = (0, s.jsx)(e_.$, {
              type: "button",
              color: "ghost",
              size: "iconCircle",
              "aria-label": F,
              title: F,
              onClick: _,
              children: v,
            })),
            (R[32] = _),
            (R[33] = v),
            (R[34] = F),
            (R[35] = x))
          : (x = R[35]),
        R[36] !== O.password || R[37] !== W || R[38] !== $ || R[39] !== x
          ? ((y = (0, s.jsx)(tp.pd, {
              id: W,
              variant: "onboarding",
              type: $,
              autoComplete: "new-password",
              required: !0,
              maxLength: 4096,
              name: "password",
              defaultValue: O.password,
              trailingControl: x,
            })),
            (R[36] = O.password),
            (R[37] = W),
            (R[38] = $),
            (R[39] = x),
            (R[40] = y))
          : (y = R[40]),
        R[41] !== f || R[42] !== y
          ? ((T = (0, s.jsxs)("div", { className: "flex flex-col gap-1.5", children: [f, y] })),
            (R[41] = f),
            (R[42] = y),
            (R[43] = T))
          : (T = R[43]),
        R[44] !== G || R[45] !== p || R[46] !== g || R[47] !== T || R[48] !== r || R[49] !== c
          ? ((b = (0, s.jsxs)("fieldset", {
              disabled: G,
              className: "flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-y-auto",
              children: [r, c, p, g, T],
            })),
            (R[44] = G),
            (R[45] = p),
            (R[46] = g),
            (R[47] = T),
            (R[48] = r),
            (R[49] = c),
            (R[50] = b))
          : (b = R[50]),
        R[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, s.jsx)(E.A, { id: "teamDot.passwords.cancel", defaultMessage: "Cancel" })), (R[51] = A))
          : (A = R[51]),
        R[52] !== G || R[53] !== D
          ? ((C = (0, s.jsx)(e_.$, {
              type: "button",
              color: "ghost",
              size: "dialogAction",
              disabled: G,
              onClick: D,
              children: A,
            })),
            (R[52] = G),
            (R[53] = D),
            (R[54] = C))
          : (C = R[54]),
        R[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (0, s.jsx)(E.A, { id: "teamDot.passwords.save", defaultMessage: "Save" })), (R[55] = P))
          : (P = R[55]),
        R[56] !== G
          ? ((M = (0, s.jsx)(e_.$, {
              type: "submit",
              color: "primary",
              size: "dialogAction",
              disabled: G,
              children: P,
            })),
            (R[56] = G),
            (R[57] = M))
          : (M = R[57]),
        R[58] !== C || R[59] !== M
          ? ((j = (0, s.jsxs)("div", {
              className: "flex justify-end gap-2 border-t border-subtle pt-4",
              children: [C, M],
            })),
            (R[58] = C),
            (R[59] = M),
            (R[60] = j))
          : (j = R[60]),
        R[61] !== b || R[62] !== j || R[63] !== i
          ? ((I = (0, s.jsxs)("form", {
              className: "flex min-h-0 flex-1 flex-col gap-5",
              onSubmit: i,
              children: [b, j],
            })),
            (R[61] = b),
            (R[62] = j),
            (R[63] = i),
            (R[64] = I))
          : (I = R[64]),
        I
      )
    }
    function tx(e) {
      return e.currentTarget.setCustomValidity("")
    }
    var ty = a("vykC")
    let tw = (0, R._)(async () => (await a.e(724382).then(() => a("ebh5"))).ChatGptCloudBrowserSettings),
      tT = {
        ...F.Nx,
        advanced: ej.V.advanced,
        ...(0, T.YK)({
          bubbleColor: { id: "dotConfig.bubbleColor", defaultMessage: "Bubble color" },
          appearance: { id: "dotConfig.appearance", defaultMessage: "Appearance" },
          contact: { id: "dotConfig.contact", defaultMessage: "Contact info" },
          menuBar: { id: "dotConfig.menuBar", defaultMessage: "Menu bar" },
          instructions: { id: "dotIsland.instructions", defaultMessage: "Instructions" },
          plugins: { id: "dotConfig.plugins", defaultMessage: "Plugins" },
          devices: { id: "dotConfig.devices", defaultMessage: "Devices" },
          email: { id: "dotConfig.email", defaultMessage: "Email" },
          calendar: { id: "dotConfig.calendar", defaultMessage: "Calendar" },
          contacts: { id: "dotConfig.contacts", defaultMessage: "Contacts" },
          wallet: { id: "dotConfig.wallet", defaultMessage: "Wallet" },
          passwords: { id: "dotIsland.passwords", defaultMessage: "Passwords" },
          location: { id: "dotConfig.location", defaultMessage: "Location" },
          browser: { id: "dotConfig.browser", defaultMessage: "Browser" },
        }),
      },
      tS = {
        advanced: (0, s.jsx)(k.YWV, {}),
        bubbleColor: (0, s.jsx)(k.OHc, {}),
        appearance: (0, s.jsx)(N.I, { asset: l }),
        contact: (0, s.jsx)(N.I, { asset: h.I }),
        menuBar: (0, s.jsx)(N.I, { asset: p }),
        instructions: (0, s.jsx)(N.I, { asset: d.r }),
        plugins: (0, s.jsx)(k.Dli, {}),
        devices: (0, s.jsx)(k.gkn, {}),
        email: (0, s.jsx)(N.I, { asset: u.I }),
        calendar: (0, s.jsx)(k.KCO, {}),
        contacts: (0, s.jsx)(k.pYv, {}),
        wallet: (0, s.jsx)(N.I, { asset: c }),
        teamChat: (0, s.jsx)(k.OHc, {}),
        issueTracker: (0, s.jsx)(k.Z1A, {}),
        sourceControl: (0, s.jsx)(k.rOw, {}),
        documents: (0, s.jsx)(k.Z1A, {}),
        spreadsheets: (0, s.jsx)(k.on4, {}),
        designTools: (0, s.jsx)(k.Npl, {}),
        crm: (0, s.jsx)(k.pYv, {}),
        passwords: (0, s.jsx)(k.$Rp, {}),
        location: (0, s.jsx)(N.I, { asset: g.U }),
        browser: (0, s.jsx)(k.b1_, {}),
      },
      tE = Object.keys(F.Ry).filter(F.QP, F.Nx)
    function tb(e) {
      var t, a, r, l, d, c, u, p, h
      let g,
        f,
        T,
        N,
        k,
        R,
        ei,
        er,
        eh,
        eg,
        em,
        ef,
        e_,
        ev,
        ex,
        ey,
        ew,
        eT,
        eS,
        eE,
        eb,
        eA,
        eC,
        eP,
        eM,
        ej,
        ek,
        eR,
        eO,
        eG,
        eL,
        eD,
        eB,
        eW,
        ez = (0, n.c)(137),
        {
          SettingsPage: eU,
          showHeading: eH,
          profile: eK,
          isVisible: eq,
          initialSlackOpen: eF,
          slackRequested: eY,
          slackReturn: eV,
          teamsReturn: eQ,
          automations: eZ,
        } = e,
        eJ = void 0 === eH || eH,
        eX = void 0 !== eF && eF,
        e0 = void 0 !== eY && eY,
        e5 = void 0 === eV ? null : eV,
        e1 = void 0 === eQ ? null : eQ,
        e2 = (0, v.gh)(eo.u),
        e3 = (0, S.A)(),
        e7 = "shared" === eK.scope && !0 === eK.activity_reports_enabled && !(0, G.QU)(eK),
        e6 = !0 === (0, v.Ul)(e7 ? ee.pagesEnabled$ : null),
        e9 = (0, ec.Zj)("3398492218"),
        te = (0, ec.Zj)("2244853012"),
        ta = (0, v.Ul)(P.f4),
        ti = (0, v.Ul)(P.e0),
        to = (0, v.Ul)(j.a),
        tr = (0, ec.Zj)("3826323685"),
        tl = (0, ec.Zj)("1675852838"),
        [td, tc] = (0, w.useState)(null)
      ez[0] !== eX ? ((g = eX ? { method: "slack" } : null), (ez[0] = eX), (ez[1] = g)) : (g = ez[1])
      let [tu, tp] = (0, w.useState)(g),
        th = (0, v.Ul)("shared" === eK.scope && J.Ju),
        tm = (0, w.useRef)(null),
        tf = (0, v.Ul)(P.chatGptAuthenticatedAccountId$),
        t_ = (0, v.Ul)(P.chatGptAuthenticatedUserId$),
        tv = (0, v.Ul)(P.o8),
        tx = (0, v.Ul)(D.tQ),
        tb = (0, G.iM)(eK),
        tL = !0 === eK.is_primary && !tb
      ez[2] !== eK.active_root_thread_id
        ? ((f = null == eK.active_root_thread_id ? null : (0, y.JXB)(eK.active_root_thread_id)),
          (ez[2] = eK.active_root_thread_id),
          (ez[3] = f))
        : (f = ez[3])
      let tD = f,
        tB = null != tf && null != t_,
        tW = (0, x.L7)((0, i.yv)(O.KD))?.id === eK.id,
        tz = (0, x.L7)((0, i.yv)(O.Kz)) && tB && !tb,
        tU = tL && tB
      ;(ez[4] !== tf || ez[5] !== t_
        ? ((T = ["dot-menu-bar", tf, t_]), (ez[4] = tf), (ez[5] = t_), (ez[6] = T))
        : (T = ez[6]),
        !1 !== ez[7] || ez[8] !== T
          ? ((N = { queryKey: T, queryFn: tR, enabled: !1, staleTime: 0, gcTime: 0, networkMode: "always" }),
            (ez[7] = !1),
            (ez[8] = T),
            (ez[9] = N))
          : (N = ez[9]))
      let { data: tH, refetch: tK } = (0, m.I)(N),
        tq = tU && null != tH,
        tF = tU && ta,
        tY = tL && to
      ez[10] !== tL ? ((k = { hostId: es.h4, roots: void 0, enabled: tL }), (ez[10] = tL), (ez[11] = k)) : (k = ez[11])
      let tV = (0, es.Kj)(k)
      ez[12] !== tf || ez[13] !== tU || ez[14] !== t_
        ? ((R = (0, C.ps)({
            accountId: tf,
            userId: t_,
            productSku: "CODEX",
            accountOwnerId: t_,
            appIds: F.T5.flatMap(tk),
            enabled: tU,
          })),
          (ez[12] = tf),
          (ez[13] = tU),
          (ez[14] = t_),
          (ez[15] = R))
        : (R = ez[15])
      let t$ = (0, m.I)(R),
        tQ = (0, G.bH)(eK),
        tZ = tf ?? "",
        tJ = tQ ? (eK.service_account_account_user_id ?? null) : null
      ez[16] !== eK.id || ez[17] !== tZ || ez[18] !== tJ
        ? ((ei = { accountId: tZ, dotId: eK.id, serviceAccountId: tJ }),
          (ez[16] = eK.id),
          (ez[17] = tZ),
          (ez[18] = tJ),
          (ez[19] = ei))
        : (ei = ez[19])
      let tX = ei,
        t0 = tb && tB
      ;(0, v._U)(!!t0 && et.N6, tX)
      let t5 = (0, v._U)(t0 ? ea.k : null, tX),
        t1 = t5?.visibleInventoryLoaded ? t5.inventory : null,
        t2 = t1?.connections.items.filter((e) => !t5?.unavailableShareIds.has(e.linkId)),
        t3 = tQ && t5?.connectionsLoaded ? t2 : void 0,
        t7 = tL ? t$.data?.filter(tN).map(tI) : t3?.filter(et.el).map(tj),
        t6 = new Set(t2?.filter((e) => !t1?.listings.some((t) => (0, et.Yz)(t, e))).map(tM))
      ez[20] !== tV.data
        ? ((er = new Set(tV.data?.flatMap(tP).map(A.$))), (ez[20] = tV.data), (ez[21] = er))
        : (er = ez[21])
      let t4 = er,
        t8 = new Set(t7?.map(A.$).filter((e) => !t4.has(e)))
      if (tL) tV.data && t7 && (eh = tV.data.length + t8.size)
      else if (t1) {
        let e = t1.listings.length + t6.size
        ;(e > 0 || !t5?.hasUnresolvedInstalls) && (eh = e)
      }
      let t9 = (0, m.I)((0, Z.Rg)(tf, t_, eK.id, t0 ? (0, $.lH)(e2, tf, t_) : void 0)),
        ae = tL && !!tD
      ez[22] !== eK.id || ez[23] !== tD
        ? ((eg = tD ?? (0, y.JXB)(eK.id)), (ez[22] = eK.id), (ez[23] = tD), (ez[24] = eg))
        : (eg = ez[24])
      let at = eg,
        aa = (0, v._U)(ae ? H.q1 : void 0, at),
        as = (0, v.Ul)(W.U),
        an = (0, v._U)(ae && !eK.is_paused && !eK.is_admin_paused && as ? z.dk : null, eK.id),
        ai = an?.isSuccess && "linked" === an.data.status && 1 === an.data.narrow_email_consent_version,
        ao = (0, ec.Zj)("1329052020"),
        ar = ae && ao ? tf : null,
        al = tD ?? ""
      ez[25] !== ar || ez[26] !== al || ez[27] !== t_
        ? ((em = (0, X.v_)(ar, t_, al)), (ez[25] = ar), (ez[26] = al), (ez[27] = t_), (ez[28] = em))
        : (em = ez[28])
      let ad = (0, m.I)(em),
        ac = t9.data,
        au = ac?.status === "setup",
        ap = ac?.status === "connected" && ac.available,
        ah = !tb && null != tD && ((0, ep.Hw)(ti) || (0, ep.J8)(ti)),
        ag = (0, v.Ul)(eZ || ah ? V.Dj : null),
        am = (0, v._U)(ah ? U.q : void 0, at)
      if (ez[29] !== am || ez[30] !== eK || ez[31] !== ag?.isCapable || ez[32] !== ac) {
        ;((ef =
          !0 === am &&
          ((t = ag?.isCapable),
          ac?.status === "connected" ||
            (ac?.status !== "unavailable" &&
              !0 === t &&
              "active" === eK.status &&
              !eK.is_paused &&
              !eK.is_admin_paused))),
          (ez[29] = am),
          (ez[30] = eK),
          (ez[31] = ag?.isCapable),
          (ez[32] = ac),
          (ez[33] = ef))
      } else ef = ez[33]
      let af = ef,
        a_ = th || af,
        av = a_ && null != tu,
        ax = (0, b.zy)(),
        ay = (0, b.Zp)(),
        aw = (0, w.useRef)(null)
      ;(ez[34] !== ax || ez[35] !== ay || ez[36] !== a_ || ez[37] !== e0 || ez[38] !== e5 || ez[39] !== e1
        ? ((e_ = () => {
            a_ &&
              (e0 || null != e5 || null != e1) &&
              aw.current !== ax.key &&
              ((aw.current = ax.key),
              tc(null),
              tp(e1 ? { method: "teams", resume: e1 } : { method: "slack", resume: e5 ?? void 0 }),
              ay(ax.pathname + ax.search + ax.hash, {
                replace: !0,
                state: e1 ? _()(ax.state, "orbitTeamsSetup") : (0, tn.bS)(ax.state),
              }))
          }),
          (ev = [ax, ay, a_, e0, e5, e1]),
          (ez[34] = ax),
          (ez[35] = ay),
          (ez[36] = a_),
          (ez[37] = e0),
          (ez[38] = e5),
          (ez[39] = e1),
          (ez[40] = e_),
          (ez[41] = ev))
        : ((e_ = ez[40]), (ev = ez[41])),
        (0, w.useLayoutEffect)(e_, ev),
        ez[42] !== au || ez[43] !== eK || ez[44] !== ag?.isCapable || ez[45] !== ac
          ? ((ex =
              ag?.isCapable &&
              null != eK.service_account_account_user_id &&
              !(0, G.QU)(eK) &&
              au &&
              null == ac.scheduledApprovalParentLinkId),
            (ez[42] = au),
            (ez[43] = eK),
            (ez[44] = ag?.isCapable),
            (ez[45] = ac),
            (ez[46] = ex))
          : (ex = ez[46]))
      let aT = ex
      ez[47] !== ad || ez[48] !== ao
        ? ((ey = ao && null != (0, X.ou)(ad.data)), (ez[47] = ad), (ez[48] = ao), (ez[49] = ey))
        : (ey = ez[49])
      let aS = Number(ap) + Number("complete" === aa) + Number(!0 === ai) + Number(ey),
        aE = (0, v.Ul)(K.FA),
        { data: ab } = (0, m.I)((0, Y.V)(tf ?? "", t_ ?? "", eK.id, !1, t0 && null != tD)),
        aA = (0, v._U)(ae && aE.desktop ? q.ih : void 0, at),
        aC = (0, v._U)(ae && aE.cloud ? K.CQ : void 0, at),
        aP = t9.isLoading || "loading" === aa || an?.isLoading || ad.isLoading,
        aM = aA?.computers
      if (tb) null != ab && (ew = ab.devices.length + Number(aE.cloud))
      else if (
        ae &&
        (!aE.desktop || null != aM) &&
        (!aE.cloud || (aC?.status && ["ready", "starting", "offline", "failed"].includes(aC.status)))
      ) {
        let e
        ;(ez[50] !== aM ? ((e = aM?.filter(tC).length ?? 0), (ez[50] = aM), (ez[51] = e)) : (e = ez[51]),
          (ew = Number(aE.cloud) + e))
      }
      let aj = tQ ? (0, F.M3)(eK.description ?? "") : []
      ez[52] !== t1?.workspaceConnections
        ? ((eT = (e) =>
            t1?.workspaceConnections?.some((t) => t.canManage && !t.enabled && (0, F.hC)(e, t.connectorId))),
          (ez[52] = t1?.workspaceConnections),
          (ez[53] = eT))
        : (eT = ez[53])
      let aI = tE.filter(eT),
        aN = tL
          ? [...F.T5, "passwords"]
          : tE.filter((e) => t3?.some((t) => (0, F.hC)(e, t.connectorId)) || aj.includes(e) || aI.includes(e)),
        ak = tF && te && tl,
        aR =
          ((p = td),
          null ==
          (h =
            ((a = eK),
            (r = tQ),
            (l = tr),
            (d = ta),
            (c = tf),
            (u = tv),
            l && r && d && "shared" === a.scope && !a.is_managed_dot && null != c && null != u
              ? { accountId: c, userId: u, dotId: a.id }
              : null))
            ? { sections: [], panel: null }
            : {
                sections: ["passwords"],
                panel: "passwords" === p ? (0, s.jsx)(tg, { ...h }, JSON.stringify(h)) : null,
              })
      ;(aN.push(...aR.sections),
        ez[54] !== e3
          ? ((eS = e3.formatMessage({ id: "dotConfig.navSetUp", defaultMessage: "Set up" })),
            (ez[54] = e3),
            (ez[55] = eS))
          : (eS = ez[55]))
      let aO = eS
      ez[56] !== e3
        ? ((eE = e3.formatMessage({ id: "dotIsland.connected", defaultMessage: "Connected" })),
          (ez[56] = e3),
          (ez[57] = eE))
        : (eE = ez[57])
      let aG = eE
      ez[58] !== e3
        ? ((eb = (e) =>
            null == e
              ? void 0
              : e3.formatMessage(
                  { id: "dotConfig.addedAppCount", defaultMessage: "{count, number} added" },
                  { count: e },
                )),
          (ez[58] = e3),
          (ez[59] = eb))
        : (eb = ez[59])
      let aL = eb
      ;(ez[60] !== aL || ez[61] !== eh ? ((eA = aL(eh)), (ez[60] = aL), (ez[61] = eh), (ez[62] = eA)) : (eA = ez[62]),
        ez[63] !== aL || ez[64] !== ew ? ((eC = aL(ew)), (ez[63] = aL), (ez[64] = ew), (ez[65] = eC)) : (eC = ez[65]))
      let aD = { plugins: eA, devices: eC }
      if (!aP)
        if (aS > 0) {
          let e
          ;(ez[66] !== aL || ez[67] !== aS ? ((e = aL(aS)), (ez[66] = aL), (ez[67] = aS), (ez[68] = e)) : (e = ez[68]),
            (aD.contact = e))
        } else
          tL && ("incomplete" === aa || (an?.isSuccess && !ai) || (au && ac.workspaces.length > 0)) && (aD.contact = aO)
      for (let e of tE) {
        if (null == t7 || (tL && "wallet" === e && !e9)) continue
        let t = tL ? t$.data?.some((t) => (0, F.hC)(e, t.id) && t.can_install) : tQ && aI.includes(e)
        t7.some((t) => (0, F.hC)(e, t)) ? (aD[e] = aG) : t && (aD[e] = aO)
      }
      let aB = (e) => {
        let t = e3.formatMessage(tT[e]),
          a = "appearance" === e ? M.iE : void 0,
          n = `dot-setting-${eK.id}-${e}-status`
        return (0, s.jsxs)(
          eu.x.ItemButton,
          {
            "aria-label": t,
            "aria-describedby": aD[e] ? n : void 0,
            "aria-haspopup": "dialog",
            onFocus: a,
            onPointerEnter: a,
            onClick: (t) => {
              ;((tm.current = t.currentTarget),
                tL &&
                  "wallet" === e &&
                  e9 &&
                  aD.wallet === aO &&
                  (0, en.yy)(e2, o.cG, { entrypoint: "WALLET_CARD_ENROLLMENT_ENTRYPOINT_CUSTOMIZE" }),
                "menuBar" === e && tK(),
                tc(e))
            },
            children: [
              (0, s.jsx)(eu.x.ItemLeading, { variant: "intrinsic", children: tS[e] }),
              (0, s.jsx)(eu.x.ItemLabel, { children: t }),
              aD[e] && (0, s.jsx)(e8, { id: n, setup: aD[e] === aO, children: aD[e] }),
            ],
          },
          e,
        )
      }
      ez[69] === Symbol.for("react.memo_cache_sentinel")
        ? ((eP = function () {
            tc(null)
          }),
          (ez[69] = eP))
        : (eP = ez[69])
      let aW = eP,
        az = () => tm.current?.focus({ preventScroll: !0 })
      ez[70] !== td ? ((eM = null != td && (0, F.QP)(td)), (ez[70] = td), (ez[71] = eM)) : (eM = ez[71])
      let aU = eM,
        aH = tL && aU,
        aK = "menuBar" === td && tq,
        aq = "location" === td || "browser" === td
      ez[72] !== av || ez[73] !== eJ
        ? ((ej = eJ && !av && (0, s.jsx)(e4, {})), (ez[72] = av), (ez[73] = eJ), (ez[74] = ej))
        : (ej = ez[74])
      let aF = av ? void 0 : "navigation"
      ez[75] !== av || ez[76] !== e3
        ? ((ek = av ? void 0 : e3.formatMessage({ id: "dotIsland.settings", defaultMessage: "Dot settings" })),
          (ez[75] = av),
          (ez[76] = e3),
          (ez[77] = ek))
        : (ek = ez[77])
      let aY = av ? void 0 : ty.A.menu,
        aV =
          !av &&
          (0, s.jsxs)(s.Fragment, {
            children: [
              (0, s.jsxs)(tG, {
                sectionKey: "dot-customize-profile",
                label: e3.formatMessage({ id: "dotIsland.group.profile", defaultMessage: "Profile" }),
                children: [aB("appearance"), tz && aB("bubbleColor"), !th && aB("contact"), tq && aB("menuBar")],
              }),
              (0, s.jsxs)(tG, {
                sectionKey: "dot-customize-tools",
                label: e3.formatMessage({ id: "dotIsland.group.tools", defaultMessage: "Instructions and tools" }),
                children: [tx && tf && t_ && tD && (0, L.h2)(eK, tD) && aB("instructions"), aB("plugins")],
              }),
              aN.length > 0 &&
                (0, s.jsx)(tG, {
                  sectionKey: "dot-customize-connections",
                  label: e3.formatMessage({ id: "dotConfig.connections", defaultMessage: "Connections" }),
                  children: aN.map(aB),
                }),
              (0, s.jsxs)(tG, {
                sectionKey: "dot-customize-permissions",
                label: e3.formatMessage({ id: "dotIsland.group.permissions", defaultMessage: "Permissions" }),
                children: [tY && aB("location"), tD && aB("devices"), tF && aB("browser"), e6 && aB("advanced"), !1],
              }),
            ],
          })
      return (
        ez[78] !== tu || ez[79] !== au || ez[80] !== eK || ez[81] !== a_ || ez[82] !== ac || ez[83] !== ao
          ? ((eR =
              a_ &&
              (0, s.jsx)(tt, {
                profile: eK,
                setup: tu,
                teamsEnabled: ao,
                onSetupChange: tp,
                suggestedName: au ? (0, Q.fJ)(ac.workspaces)?.suggested_display_name : void 0,
              })),
            (ez[78] = tu),
            (ez[79] = au),
            (ez[80] = eK),
            (ez[81] = a_),
            (ez[82] = ac),
            (ez[83] = ao),
            (ez[84] = eR))
          : (eR = ez[84]),
        ez[85] !== eZ || ez[86] !== aT || ez[87] !== av || ez[88] !== ap || ez[89] !== eK.id
          ? ((eO =
              eZ &&
              (0, s.jsx)("div", {
                hidden: av,
                children: (0, s.jsx)(e$, { ...eZ, dotId: eK.id, hasSlackInstallation: ap, canSetUpSlack: aT }),
              })),
            (ez[85] = eZ),
            (ez[86] = aT),
            (ez[87] = av),
            (ez[88] = ap),
            (ez[89] = eK.id),
            (ez[90] = eO))
          : (eO = ez[90]),
        ez[91] !== aF || ez[92] !== ek || ez[93] !== aY || ez[94] !== aV || ez[95] !== eR || ez[96] !== eO
          ? ((eG = (0, s.jsx)("div", {
              className: "min-h-0 flex-1 overflow-y-auto",
              children: (0, s.jsxs)("div", { role: aF, "aria-label": ek, className: aY, children: [aV, eR, eO] }),
            })),
            (ez[91] = aF),
            (ez[92] = ek),
            (ez[93] = aY),
            (ez[94] = aV),
            (ez[95] = eR),
            (ez[96] = eO),
            (ez[97] = eG))
          : (eG = ez[97]),
        ez[98] !== e6 || ez[99] !== aW || ez[100] !== eK || ez[101] !== az || ez[102] !== td
          ? ((eL = "advanced" === td && e6 && (0, s.jsx)(eN, { profile: eK, onClose: aW, returnFocus: az })),
            (ez[98] = e6),
            (ez[99] = aW),
            (ez[100] = eK),
            (ez[101] = az),
            (ez[102] = td),
            (ez[103] = eL))
          : (eL = ez[103]),
        ez[104] !== eU ||
        ez[105] !== aW ||
        ez[106] !== aU ||
        ez[107] !== tL ||
        ez[108] !== eK ||
        ez[109] !== az ||
        ez[110] !== td
          ? ((eD =
              null != td &&
              ("appearance" === td ||
                "contact" === td ||
                "instructions" === td ||
                "plugins" === td ||
                "devices" === td ||
                (!tL && aU)) &&
              (0, s.jsx)(
                eU,
                {
                  profile: eK,
                  initialSection: "instructions" === td ? "behavior" : td,
                  onClose: (e) => {
                    ;(aW(), e?.())
                  },
                  returnFocus: az,
                },
                td,
              )),
            (ez[104] = eU),
            (ez[105] = aW),
            (ez[106] = aU),
            (ez[107] = tL),
            (ez[108] = eK),
            (ez[109] = az),
            (ez[110] = td),
            (ez[111] = eD))
          : (eD = ez[111]),
        ez[112] !== tf ||
        ez[113] !== tF ||
        ez[114] !== aW ||
        ez[115] !== e3 ||
        ez[116] !== aq ||
        ez[117] !== tY ||
        ez[118] !== aH ||
        ez[119] !== ak ||
        ez[120] !== tL ||
        ez[121] !== eK.display_name ||
        ez[122] !== eK.id ||
        ez[123] !== az ||
        ez[124] !== td ||
        ez[125] !== tz ||
        ez[126] !== aK ||
        ez[127] !== tW ||
        ez[128] !== aR ||
        ez[129] !== t_
          ? ((eB =
              null != td &&
              (aK || ("bubbleColor" === td && tz) || "passwords" === td || aq || aH) &&
              (0, s.jsxs)(I.lG, {
                open: !0,
                animateHeight: !1,
                onOpenChange: (e) => {
                  e || aW()
                },
                contentProps: {
                  "aria-describedby": void 0,
                  onOpenAutoFocus: tA,
                  onCloseAutoFocus: (e) => {
                    ;(e.preventDefault(), az())
                  },
                },
                showDialogClose: !0,
                variant: "opaque",
                contentClassName: "bubbleColor" === td ? "max-w-sm" : eI.A.dialog,
                children: [
                  null == aR.panel &&
                    (0, s.jsx)(I.L3, { className: eI.A.sectionTitle, children: e3.formatMessage(tT[td]) }),
                  (0, s.jsxs)("div", {
                    className: eI.A.detailBody,
                    children: [
                      !1,
                      "bubbleColor" === td &&
                        (0, s.jsxs)(s.Fragment, {
                          children: [
                            (0, s.jsx)("p", {
                              className: "text-sm text-secondary",
                              children: tW
                                ? (0, s.jsx)(E.A, {
                                    id: "dotConfig.syncedBubbleScope",
                                    defaultMessage: "Also changes your ChatGPT accent color on mobile.",
                                  })
                                : (0, s.jsx)(E.A, {
                                    id: "dotConfig.bubbleScope",
                                    defaultMessage: "Only changes your messages with {name} on this device.",
                                    values: { name: eK.display_name },
                                  }),
                            }),
                            (0, s.jsx)(B.e, { dotId: eK.id }),
                          ],
                        }),
                      (0, s.jsx)(tO, { section: td, primary: tL, available: ak }),
                      aR.panel,
                      "location" === td &&
                        tY &&
                        (0, s.jsx)(ed.t, { variant: "outlined", children: (0, s.jsx)(el.y, {}) }),
                      "browser" === td && tF && (0, s.jsx)(tw, { inline: !0 }),
                      aq &&
                        (0, s.jsx)("p", {
                          className: "px-4 text-xs text-secondary",
                          children: (0, s.jsx)(E.A, {
                            id: "dotConfig.accountSettingScope",
                            defaultMessage: "This setting applies to your ChatGPT account.",
                          }),
                        }),
                      aH &&
                        tf &&
                        t_ &&
                        (0, s.jsx)(
                          ts.f,
                          { accountId: tf, userId: t_, sectionName: e3.formatMessage(tT[td]), category: td },
                          JSON.stringify([tf, t_, td]),
                        ),
                    ],
                  }),
                ],
              })),
            (ez[112] = tf),
            (ez[113] = tF),
            (ez[114] = aW),
            (ez[115] = e3),
            (ez[116] = aq),
            (ez[117] = tY),
            (ez[118] = aH),
            (ez[119] = ak),
            (ez[120] = tL),
            (ez[121] = eK.display_name),
            (ez[122] = eK.id),
            (ez[123] = az),
            (ez[124] = td),
            (ez[125] = tz),
            (ez[126] = aK),
            (ez[127] = tW),
            (ez[128] = aR),
            (ez[129] = t_),
            (ez[130] = eB))
          : (eB = ez[130]),
        ez[131] !== ej || ez[132] !== eG || ez[133] !== eL || ez[134] !== eD || ez[135] !== eB
          ? ((eW = (0, s.jsxs)(s.Fragment, { children: [ej, eG, eL, eD, eB] })),
            (ez[131] = ej),
            (ez[132] = eG),
            (ez[133] = eL),
            (ez[134] = eD),
            (ez[135] = eB),
            (ez[136] = eW))
          : (eW = ez[136]),
        eW
      )
    }
    function tA(e) {
      ;(e.preventDefault(), e.currentTarget instanceof HTMLElement && e.currentTarget.focus({ preventScroll: !0 }))
    }
    function tC(e) {
      return e.is_attached
    }
    function tP(e) {
      return e.appIds ?? (e.canonicalAppId ? [e.canonicalAppId] : [])
    }
    function tM(e) {
      return (0, A.$)(e.connectorId)
    }
    function tj(e) {
      return e.connectorId
    }
    function tI(e) {
      return e.id
    }
    function tN(e) {
      return e.ready && e.connected
    }
    function tk(e) {
      return F.Ry[e]
    }
    async function tR() {
      return (await ei.appServices?.spot?.getEnabled()) ?? null
    }
    function tO(e) {
      let t,
        a = (0, n.c)(2),
        { section: i, primary: o, available: r } = e
      return "passwords" === i && o
        ? (a[0] !== r
            ? ((t = r
                ? (0, s.jsx)(er.X, {})
                : (0, s.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(E.A, {
                      id: "dotHub.passwords.unavailable",
                      defaultMessage: "Password manager setup is unavailable for this account.",
                    }),
                  })),
              (a[0] = r),
              (a[1] = t))
            : (t = a[1]),
          t)
        : null
    }
    function tG(e) {
      let t,
        a,
        i = (0, n.c)(6),
        { sectionKey: o, label: r, children: l } = e
      return (
        i[0] !== l || i[1] !== r
          ? ((t = (0, s.jsx)(eu.x.ItemGroup, {
              className: ty.A.settingsGroup,
              role: "group",
              "aria-label": r,
              children: l,
            })),
            (i[0] = l),
            (i[1] = r),
            (i[2] = t))
          : (t = i[2]),
        i[3] !== o || i[4] !== t
          ? ((a = (0, s.jsx)(eu.x.Section, { sectionKey: o, mode: "headerless", children: t })),
            (i[3] = o),
            (i[4] = t),
            (i[5] = a))
          : (a = i[5]),
        a
      )
    }
  },
  uQ1J(e, t, a) {
    a.d(t, { k: () => p })
    var s = a("alUj"),
      n = a("meUz"),
      i = a("amW0"),
      o = a("jTFC"),
      r = a("q3j5"),
      l = a("niyd"),
      d = a("fo2r"),
      c = a("oz6U")
    function u(e) {
      let t,
        a,
        n = (0, l.c)(8),
        { className: i, conversationId: r, profile: u } = e,
        p = (0, d._U)(c.Hx, r),
        h = p?.avatar ?? null
      return (
        n[0] !== i || n[1] !== u
          ? ((t = (0, s.jsx)(o.qv, { className: i, profile: u, loading: !0 })), (n[0] = i), (n[1] = u), (n[2] = t))
          : (t = n[2]),
        n[3] !== i || n[4] !== r || n[5] !== h || n[6] !== t
          ? ((a = (0, s.jsx)(o.Xm, { className: i, avatar: h, identity: r, animated: !1, loadingFallback: t })),
            (n[3] = i),
            (n[4] = r),
            (n[5] = h),
            (n[6] = t),
            (n[7] = a))
          : (a = n[7]),
        a
      )
    }
    function p(e, t, a) {
      let l,
        d = "shared" === e.scope || null == e.active_root_thread_id ? null : (0, n.JXB)(e.active_root_thread_id)
      return (
        (l =
          null == d
            ? (0, s.jsx)(o.QR, { className: a, profile: e })
            : (0, s.jsx)(u, { className: a, conversationId: d, profile: e })),
        { conversationId: d, title: (0, r.x)(e.display_name) ? t.formatMessage(i.z) : e.display_name, icon: l }
      )
    }
  },
  S5NB(e, t, a) {
    let s = (0, a("H5Qk").YK)({
      title: { id: "restricted.cloudComputer.title", defaultMessage: "Cloud computer" },
      cookies: { id: "restricted.cloudComputer.cookies", defaultMessage: "ChatGPT Work cookies" },
      cookiesDescription: {
        id: "restricted.cloudComputer.cookies.description",
        defaultMessage: "Remove cookies saved by ChatGPT Work",
      },
      approvalsDescription: {
        id: "restricted.cloudComputer.approvals.description",
        defaultMessage: "Choose whether ChatGPT Work asks before opening websites. Applies only to ChatGPT Work.",
      },
      approvals: { id: "restricted.cloudComputer.approvals", defaultMessage: "ChatGPT Work website approvals" },
    })
    a.d(t, {}, { P: s })
  },
  PSRz(e, t, a) {
    a.d(t, { q: () => m, g: () => f })
    var s = a("alUj"),
      n = a("niyd")
    let i = (0, a("xvF4").a)({
      name: "globe-regular-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
        visualBounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
        center: { x: 16, y: 16 },
        insets: { top: 2.75, right: 2.75, bottom: 2.75, left: 2.75 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16, y: 16 }, foreground: { x: 16, y: 16 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16 2.75c7.325 0 13.25 5.925 13.25 13.25 0 7.325-5.925 13.25-13.25 13.25-7.325 0-13.25-5.925-13.25-13.25 0-7.325 5.925-13.25 13.25-13.25zM11.95 17.25c0.125 2.675 0.65 5.025 1.425 6.725 0.425 1 0.925 1.725 1.4 2.175 0.475 0.45 0.9 0.6 1.225 0.6 0.325 0 0.75-0.15 1.225-0.6 0.475-0.45 0.975-1.175 1.4-2.175 0.775-1.7 1.3-4.05 1.425-6.725h-8.1zM5.325 17.25c0.425 3.775 2.825 6.95 6.125 8.5-0.125-0.25-0.25-0.5-0.375-0.75-0.9-2.075-1.5-4.8-1.625-7.75h-4.125zM22.55 17.25c-0.125 2.95-0.725 5.675-1.625 7.75-0.125 0.25-0.25 0.5-0.375 0.75 3.3-1.55 5.7-4.725 6.125-8.5h-4.125zM11.45 6.25c-3.3 1.55-5.7 4.725-6.125 8.5h4.125c0.125-2.95 0.725-5.675 1.625-7.75 0.125-0.25 0.25-0.5 0.375-0.75zM16 5.25c-0.325 0-0.75 0.15-1.225 0.6-0.475 0.45-0.975 1.175-1.4 2.175-0.775 1.7-1.3 4.05-1.425 6.725h8.1c-0.125-2.675-0.65-5.025-1.425-6.725-0.425-1-0.925-1.725-1.4-2.175-0.475-0.45-0.9-0.6-1.225-0.6zM20.55 6.25c0.125 0.25 0.25 0.5 0.375 0.75 0.9 2.075 1.5 4.8 1.625 7.75h4.125c-0.425-3.775-2.825-6.95-6.125-8.5z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var o = a("Uokk"),
      r = a("H5Qk"),
      l = a("ygO2"),
      d = a("fUne"),
      c = a("mUDD"),
      u = a("HOLv"),
      p = a("vwBs"),
      h = a("AWNZ"),
      g = a("ZEx5")
    function m(e) {
      let t,
        a,
        p,
        m,
        f,
        _,
        v,
        x,
        y,
        w,
        T,
        S,
        E,
        b,
        A,
        C,
        P,
        M = (0, n.c)(33),
        { password: j, onClose: I, onRemove: N } = e
      ;(M[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { "aria-describedby": void 0 }), (M[0] = t))
        : (t = M[0]),
        M[1] !== I
          ? ((a = (e) => {
              e || I()
            }),
            (M[1] = I),
            (M[2] = a))
          : (a = M[2]),
        M[3] !== j.origin ? ((p = new URL(j.origin)), (M[3] = j.origin), (M[4] = p)) : (p = M[4]),
        M[5] !== p.hostname
          ? ((m = (0, s.jsx)(d.L3, { children: p.hostname })), (M[5] = p.hostname), (M[6] = m))
          : (m = M[6]),
        M[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)(u.I, { asset: i })), (M[7] = f))
          : (f = M[7]),
        M[8] !== m
          ? ((_ = (0, s.jsx)(c.OO, { children: (0, s.jsx)(c.c7, { title: m, icon: f }) })), (M[8] = m), (M[9] = _))
          : (_ = M[9]),
        M[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, s.jsx)(o.A, { id: "restricted.passwords.account", defaultMessage: "Account" })), (M[10] = v))
          : (v = M[10]),
        M[11] !== j.account_label
          ? ((x = (0, s.jsx)(h.ic, {
              label: v,
              control: (0, s.jsx)("span", { className: "select-text", children: j.account_label }),
              controlSizing: "content",
            })),
            (M[11] = j.account_label),
            (M[12] = x))
          : (x = M[12]),
        M[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, s.jsx)(o.A, { id: "restricted.passwords.website", defaultMessage: "Website" })), (M[13] = y))
          : (y = M[13]),
        M[14] !== j.origin
          ? ((w = (0, s.jsx)(h.ic, {
              label: y,
              control: (0, s.jsx)("span", { className: "break-all select-text", children: j.origin }),
              controlSizing: "content",
            })),
            (M[14] = j.origin),
            (M[15] = w))
          : (w = M[15]),
        M[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, s.jsx)(o.A, { id: "restricted.passwords.savedAt", defaultMessage: "Saved" })), (M[16] = T))
          : (T = M[16]))
      let k = 1e3 * j.created_at
      return (
        M[17] !== k
          ? ((S = (0, s.jsx)(h.ic, {
              label: T,
              control: (0, s.jsx)(r.XU, { value: k, year: "numeric", month: "short", day: "numeric" }),
              controlSizing: "content",
            })),
            (M[17] = k),
            (M[18] = S))
          : (S = M[18]),
        M[19] !== w || M[20] !== S || M[21] !== x
          ? ((E = (0, s.jsx)(c.OO, { children: (0, s.jsxs)(g.t, { children: [x, w, S] }) })),
            (M[19] = w),
            (M[20] = S),
            (M[21] = x),
            (M[22] = E))
          : (E = M[22]),
        M[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, s.jsx)(o.A, { id: "restricted.passwords.delete", defaultMessage: "Delete password" })),
            (M[23] = b))
          : (b = M[23]),
        M[24] !== N
          ? ((A = (0, s.jsx)(c.OO, {
              children: (0, s.jsx)(c.Es, {
                children: (0, s.jsx)(l.$, { color: "danger", size: "toolbar", onClick: N, children: b }),
              }),
            })),
            (M[24] = N),
            (M[25] = A))
          : (A = M[25]),
        M[26] !== E || M[27] !== A || M[28] !== _
          ? ((C = (0, s.jsxs)(c.R4, { "data-dd-privacy": "mask", children: [_, E, A] })),
            (M[26] = E),
            (M[27] = A),
            (M[28] = _),
            (M[29] = C))
          : (C = M[29]),
        M[30] !== C || M[31] !== a
          ? ((P = (0, s.jsx)(d.lG, { open: !0, size: "compact", contentProps: t, onOpenChange: a, children: C })),
            (M[30] = C),
            (M[31] = a),
            (M[32] = P))
          : (P = M[32]),
        P
      )
    }
    function f(e) {
      let t,
        a,
        i,
        r,
        l,
        d,
        c = (0, n.c)(12),
        { password: u, isPending: h, onClose: g, onConfirm: m } = e
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(o.A, {
              id: "restricted.passwords.confirmTitle",
              defaultMessage: "Delete this password?",
            })),
            (c[0] = t))
          : (t = c[0]),
        c[1] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, s.jsx)("br", {})), (c[1] = a)) : (a = c[1]),
        c[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)("br", {})),
            (r = (0, s.jsx)(o.A, {
              id: "restricted.passwords.confirmDescription",
              defaultMessage: "This won\u2019t sign you out of the website",
            })),
            (c[2] = i),
            (c[3] = r))
          : ((i = c[2]), (r = c[3])),
        c[4] !== u.account_label || c[5] !== u.origin
          ? ((l = (0, s.jsxs)("span", {
              className: "break-all",
              "data-dd-privacy": "mask",
              children: [u.origin, a, u.account_label, i, r],
            })),
            (c[4] = u.account_label),
            (c[5] = u.origin),
            (c[6] = l))
          : (l = c[6]),
        c[7] !== h || c[8] !== g || c[9] !== m || c[10] !== l
          ? ((d = (0, s.jsx)(p.J, { title: t, description: l, pending: h, onClose: g, onConfirm: m })),
            (c[7] = h),
            (c[8] = g),
            (c[9] = m),
            (c[10] = l),
            (c[11] = d))
          : (d = c[11]),
        d
      )
    }
  },
  RrU9(e, t, a) {
    var s = a("fo2r"),
      n = a("H5Qk"),
      i = a("SPnB"),
      o = a("g2p6"),
      r = a("GaA7"),
      l = a("OWtl"),
      d = a("jBHQ"),
      c = a("uxIz"),
      u = a("v1ut"),
      p = a("xd6B")
    let h = (0, n.YK)({
        defaultManager: { id: "settings.passwords.default.label", defaultMessage: "Default password manager" },
        onePassword: { id: "settings.chatGpt.cloudBrowser.credentials.provider", defaultMessage: "1Password" },
      }),
      g = {
        defaultManager: { section: "passwords", id: "passwords-default-manager", title: h.defaultManager },
        onePassword: { section: "passwords", id: "passwords-one-password", title: h.onePassword },
      },
      m = { section: "passwords", id: "saved-password-search", title: c.N.title, keywords: [h.onePassword] },
      f = (0, s.un)(l.u, ({ get: e }) => {
        let t = []
        return (
          r.appServices?.passwordSync != null && e(d.P, "2736341695") && t.push(p.B),
          e(i.f4) &&
            null != e(o.Sk) &&
            e(d.P, c.$) &&
            ((0, u.hA)(e(u.yq, { enabled: !1 }).data)
              ? t.push(...Object.values(g))
              : (e(d.P, "2244853012") || e(d.P, "773593381")) && t.push(m)),
          t
        )
      })
    a.d(t, {}, { M5: m, bb: g, mQ: f })
  },
  xd6B(e, t, a) {
    let s = {
      section: "passwords",
      id: "passwords-native-sync",
      title: (0, a("H5Qk").zR)({ id: "settings.passwordSync.title", defaultMessage: "Password sync" }),
    }
    a.d(t, {}, { B: s })
  },
  Qn5g(e, t, a) {
    var s = a("fo2r"),
      n = a("SPnB"),
      i = a("i1S8"),
      o = a("g2p6"),
      r = a("OWtl"),
      l = a("OMIV")
    let d = (0, s.SZ)(
        r.u,
        ({ get: e }) => {
          let t = e(l.M9)
          return null == t || (0, i.H)(t)
        },
        ({ get: e, set: t }) => {
          let a = e(l.M9)
          if (null == a) return
          let s = () => t((0, i.H)(a))
          return (a.on("values_updated", s), () => a.off("values_updated", s))
        },
      ),
      c = (0, s.un)(r.u, ({ get: e }) => !1),
      u = (0, s.un)(r.u, ({ get: e }) => {
        let t = e(o.Sk)
        return (
          !e(c) &&
          null != t &&
          t === e(n.chatGptAuthenticatedAccountId$) &&
          e(n.f4) &&
          !e(l.RS) &&
          e(l.JW, "665873859") &&
          !e(d)
        )
      })
    a.d(t, {}, { u: u })
  },
  bER6(e, t, a) {
    var s = a("fo2r"),
      n = a("H5Qk"),
      i = a("g2p6"),
      o = a("OWtl"),
      r = a("OMIV"),
      l = a("jBHQ"),
      d = a("O666"),
      c = a("Qn5g")
    let u = (0, n.YK)({
        historyHelp: { id: "settings.ads.history.help", defaultMessage: "Review ads you\u2019ve seen or opened" },
        topicsHelp: { id: "settings.ads.topics.help", defaultMessage: "Review the topics used to personalize ads" },
        planHelp: { id: "settings.ads.plan.help", defaultMessage: "See plans that offer an ad-free experience" },
        history: { id: "settings.ads.historyLink", defaultMessage: "History" },
        topics: { id: "settings.ads.topicsLinkLabel", defaultMessage: "Topics" },
        delete: { id: "settings.ads.deleteDataLabel", defaultMessage: "Delete ads data" },
        personalize: { id: "settings.ads.personalize", defaultMessage: "Personalize ads" },
        plan: { id: "settings.ads.changePlanLabel", defaultMessage: "Change plan to go ad-free" },
        turnOn: { id: "settings.ads.turnOn", defaultMessage: "Turn on ads" },
      }),
      p = (0, n.zR)({
        id: "settings.ads.deleteDataDescriptionTopics",
        defaultMessage: "Clear all ads history and topics data. This won't affect your chats.",
      }),
      h = {
        history: {
          section: "data-controls",
          id: "ads-history",
          title: u.history,
          description: u.historyHelp,
          searchParams: { view: "ads" },
        },
        topics: {
          section: "data-controls",
          id: "ads-topics",
          title: u.topics,
          description: u.topicsHelp,
          searchParams: { view: "ads" },
        },
        delete: {
          section: "data-controls",
          id: "ads-delete-data",
          title: u.delete,
          searchParams: { view: "ads" },
          description: (0, n.zR)({
            id: "settings.ads.deleteDataDescriptionHistory",
            defaultMessage: "Delete your ad history associated with you. This won\u2019t delete or change your chats.",
          }),
          keywords: [p],
        },
        personalize: {
          section: "data-controls",
          id: "ads-personalize",
          title: u.personalize,
          searchParams: { view: "ads" },
          description: (0, n.zR)({
            id: "settings.ads.personalizeDescription",
            defaultMessage:
              "Allow ChatGPT to use your past chats, activity, and preferences to select ads. Ads may still be based on your current chat.",
          }),
        },
        plan: {
          section: "data-controls",
          id: "ads-plan",
          title: u.plan,
          description: u.planHelp,
          searchParams: { view: "ads" },
        },
        turnOn: { section: "data-controls", id: "ads-turn-on", title: u.turnOn, searchParams: { view: "ads" } },
      },
      g = (0, s.i1)(o.u, (e, { get: t }) => {
        let a = "search" === e ? t(i.s6, { enabled: !1 }).data : t(i.s6).data,
          s = "search" === e ? l.P : r.JW,
          n = t(s, "1613860123"),
          o = t(s, "1174206456"),
          c = t("search" === e ? d.md : d.$Q, "1648954249"),
          u =
            !o &&
            (c?.get("suppress_upsell", !1) !== !0 ||
              c
                .get("allowed_frontend_entry_point_locations_for_upsell_suppression", [])
                .includes("ads_controls_change_plan"))
        return {
          hasSettings: null != a,
          optOutEligible: n,
          optedOut: n && a?.freeAdsOptOut === !0,
          unavailable: a?.bazaarPersonalizationUnavailable === !0,
          showChangePlan: u,
        }
      }),
      m = (0, s.un)(o.u, ({ get: e }) => e(g, "panel")),
      f = (0, s.un)(o.u, ({ get: e }) => {
        if (!e(c.u)) return []
        let { hasSettings: t, optedOut: a, unavailable: s, showChangePlan: n } = e(g, "search")
        if (a) return [h.turnOn]
        let i = [h.history]
        return (t && (i.push(h.delete, h.personalize), s || i.push(h.topics), n && i.push(h.plan)), i)
      })
    a.d(t, {}, { N1: p, Um: m, Vb: h, rz: f })
  },
  jUpH(e, t, a) {
    var s = a("E1TB"),
      n = a("Kkk6"),
      i = a("yGJW")
    let o = {
        open_section: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_OPEN_SECTION",
        back: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_BACK",
        retry_load: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_RETRY_LOAD",
        open_add_site: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_OPEN_ADD_SITE",
        cancel_add_site: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_CANCEL_ADD_SITE",
        add_site: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_ADD_SITE",
        change_site_permission: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_CHANGE_SITE_PERMISSION",
        remove_site: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_REMOVE_SITE",
        change_default_permission: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_CHANGE_DEFAULT_PERMISSION",
        open_delete_confirmation: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_OPEN_DELETE_CONFIRMATION",
        cancel_delete: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_CANCEL_DELETE",
        delete_cookies: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_DELETE_COOKIES",
        delete_passkey: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_DELETE_PASSKEY",
        open_saved_credential: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_OPEN_SAVED_CREDENTIAL",
        delete_saved_credential: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_DELETE_SAVED_CREDENTIAL",
        load_more_credentials: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_LOAD_MORE_CREDENTIALS",
        connect_password_manager: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_CONNECT_PASSWORD_MANAGER",
        cancel_password_manager_setup: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_CANCEL_PASSWORD_MANAGER_SETUP",
        disconnect_password_manager: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_DISCONNECT_PASSWORD_MANAGER",
        refresh_password_manager: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_REFRESH_PASSWORD_MANAGER",
        toggle_cookie_group: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_TOGGLE_COOKIE_GROUP",
        search_saved_credentials: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_TYPE_SEARCH_SAVED_CREDENTIALS",
      },
      r = {
        permissions: "CHATGPT_TPP_BROWSER_SETTINGS_SECTION_PERMISSIONS",
        cookies: "CHATGPT_TPP_BROWSER_SETTINGS_SECTION_COOKIES",
        passkeys: "CHATGPT_TPP_BROWSER_SETTINGS_SECTION_PASSKEYS",
        password_managers: "CHATGPT_TPP_BROWSER_SETTINGS_SECTION_PASSWORD_MANAGERS",
        saved_credentials: "CHATGPT_TPP_BROWSER_SETTINGS_SECTION_SAVED_CREDENTIALS",
      },
      l = {
        site_permission: "CHATGPT_TPP_BROWSER_SETTINGS_RESOURCE_TYPE_SITE_PERMISSION",
        default_permission: "CHATGPT_TPP_BROWSER_SETTINGS_RESOURCE_TYPE_DEFAULT_PERMISSION",
        cookies: "CHATGPT_TPP_BROWSER_SETTINGS_RESOURCE_TYPE_COOKIES",
        passkey: "CHATGPT_TPP_BROWSER_SETTINGS_RESOURCE_TYPE_PASSKEY",
        password_manager: "CHATGPT_TPP_BROWSER_SETTINGS_RESOURCE_TYPE_PASSWORD_MANAGER",
        saved_credential: "CHATGPT_TPP_BROWSER_SETTINGS_RESOURCE_TYPE_SAVED_CREDENTIAL",
      },
      d = {
        allow: "CHATGPT_TPP_BROWSER_SETTINGS_PERMISSION_ALLOW",
        deny: "CHATGPT_TPP_BROWSER_SETTINGS_PERMISSION_DENY",
        unset: "CHATGPT_TPP_BROWSER_SETTINGS_PERMISSION_UNSET",
        always_allow: "CHATGPT_TPP_BROWSER_SETTINGS_PERMISSION_ALWAYS_ALLOW",
        always_ask: "CHATGPT_TPP_BROWSER_SETTINGS_PERMISSION_ALWAYS_ASK",
        auto_approve: "CHATGPT_TPP_BROWSER_SETTINGS_PERMISSION_AUTO_APPROVE",
      },
      c = {
        requested: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_PHASE_REQUESTED",
        completed: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_PHASE_COMPLETED",
        failed: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_PHASE_FAILED",
        cancelled: "CHATGPT_TPP_BROWSER_SETTINGS_ACTION_PHASE_CANCELLED",
      },
      u = { work: "CHATGPT_TPP_BROWSER_PRODUCT_EXPERIENCE_WORK", dots: "CHATGPT_TPP_BROWSER_PRODUCT_EXPERIENCE_DOTS" },
      p = {
        all: "CHATGPT_TPP_BROWSER_SETTINGS_DELETION_SCOPE_ALL",
        site: "CHATGPT_TPP_BROWSER_SETTINGS_DELETION_SCOPE_SITE",
        site_and_subdomains: "CHATGPT_TPP_BROWSER_SETTINGS_DELETION_SCOPE_SITE_AND_SUBDOMAINS",
      },
      h = {
        openai_passwords: "CHATGPT_TPP_BROWSER_SETTINGS_PROVIDER_OPENAI_PASSWORDS",
        onepassword: "CHATGPT_TPP_BROWSER_SETTINGS_PROVIDER_ONEPASSWORD",
      }
    a.d(
      t,
      {},
      {
        S: function (e, t, a) {
          try {
            ;(0, i.yy)(e, s.tH, {
              action: o[a.action],
              phase: c[a.phase],
              productExperience: u[t],
              surface: "CHATGPT_TPP_BROWSER_SURFACE_CODEX",
              section: null == a.section ? void 0 : r[a.section],
              resourceType: null == a.resourceType ? void 0 : l[a.resourceType],
              oldPermission: null == a.oldPermission ? void 0 : d[a.oldPermission],
              newPermission: null == a.newPermission ? void 0 : d[a.newPermission],
              deletionScope: null == a.deletionScope ? void 0 : p[a.deletionScope],
              provider: null == a.provider ? void 0 : h[a.provider],
              durationMs: (0, n.$)(a.durationMs),
              count: (0, n.$)(a.count, "trunc"),
              expanded: a.expanded,
              hasQuery: a.hasQuery,
              attemptId: a.attemptId,
            })
          } catch {}
        },
      },
    )
  },
  vwBs(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      i = a("AApV"),
      o = a("Uokk"),
      r = a("MM0V"),
      l = a("ygO2"),
      d = a("fUne"),
      c = a("mUDD")
    a.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            a,
            u,
            p,
            h,
            g,
            m,
            f,
            _,
            v,
            x,
            y,
            w,
            T,
            S = (0, n.c)(37),
            { title: E, description: b, pending: A, disabled: C, error: P, onConfirm: M, onClose: j } = e,
            I = void 0 !== C && C,
            N = (0, i.useRef)(null)
          ;(S[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = {
                onOpenAutoFocus: () => {
                  document.activeElement instanceof HTMLElement && (N.current = document.activeElement)
                },
                onCloseAutoFocus: (e) => {
                  N.current?.isConnected && (e.preventDefault(), N.current.focus())
                },
              }),
              (S[0] = t))
            : (t = S[0]),
            S[1] !== j || S[2] !== A
              ? ((a = (e) => {
                  e || A || j()
                }),
                (S[1] = j),
                (S[2] = A),
                (S[3] = a))
              : (a = S[3]))
          let k = !A
          ;(S[4] !== I || S[5] !== M || S[6] !== A
            ? ((u = (e) => {
                ;(e.preventDefault(), A || I || M())
              }),
              (S[4] = I),
              (S[5] = M),
              (S[6] = A),
              (S[7] = u))
            : (u = S[7]),
            S[8] !== E ? ((p = (0, s.jsx)(d.L3, { children: E })), (S[8] = E), (S[9] = p)) : (p = S[9]),
            S[10] !== b ? ((h = (0, s.jsx)(d.rr, { children: b })), (S[10] = b), (S[11] = h)) : (h = S[11]),
            S[12] !== p || S[13] !== h
              ? ((g = (0, s.jsx)(c.OO, { children: (0, s.jsx)(c.c7, { title: p, subtitle: h }) })),
                (S[12] = p),
                (S[13] = h),
                (S[14] = g))
              : (g = S[14]),
            S[15] !== P
              ? ((m =
                  null != P &&
                  (0, s.jsx)(c.OO, {
                    children: (0, s.jsx)(r.l, { type: "error", variant: "callout", role: "alert", content: P }),
                  })),
                (S[15] = P),
                (S[16] = m))
              : (m = S[16]),
            S[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = (0, s.jsx)(o.A, { id: "settings.chatGpt.cloudBrowser.delete.cancel", defaultMessage: "Cancel" })),
                (S[17] = f))
              : (f = S[17]),
            S[18] !== j || S[19] !== A
              ? ((_ = (0, s.jsx)(l.$, { type: "button", color: "secondary", disabled: A, onClick: j, children: f })),
                (S[18] = j),
                (S[19] = A),
                (S[20] = _))
              : (_ = S[20]))
          let R = A || I
          return (
            S[21] === Symbol.for("react.memo_cache_sentinel")
              ? ((v = (0, s.jsx)(o.A, {
                  id: "settings.chatGpt.cloudBrowser.delete.confirm",
                  defaultMessage: "Delete",
                })),
                (S[21] = v))
              : (v = S[21]),
            S[22] !== A || S[23] !== R
              ? ((x = (0, s.jsx)(l.$, { type: "submit", color: "danger", loading: A, disabled: R, children: v })),
                (S[22] = A),
                (S[23] = R),
                (S[24] = x))
              : (x = S[24]),
            S[25] !== _ || S[26] !== x
              ? ((y = (0, s.jsx)(c.OO, { children: (0, s.jsxs)(c.Es, { children: [_, x] }) })),
                (S[25] = _),
                (S[26] = x),
                (S[27] = y))
              : (y = S[27]),
            S[28] !== y || S[29] !== u || S[30] !== g || S[31] !== m
              ? ((w = (0, s.jsxs)(c.R4, { as: "form", onSubmit: u, children: [g, m, y] })),
                (S[28] = y),
                (S[29] = u),
                (S[30] = g),
                (S[31] = m),
                (S[32] = w))
              : (w = S[32]),
            S[33] !== w || S[34] !== a || S[35] !== k
              ? ((T = (0, s.jsx)(d.lG, {
                  open: !0,
                  contentProps: t,
                  onOpenChange: a,
                  showDialogClose: k,
                  size: "compact",
                  children: w,
                })),
                (S[33] = w),
                (S[34] = a),
                (S[35] = k),
                (S[36] = T))
              : (T = S[36]),
            T
          )
        },
      },
    )
  },
  Ycv9(e, t, a) {
    a.d(t, { X: () => B })
    var s = a("alUj"),
      n = a("niyd"),
      i = a("V6y6"),
      o = a("fo2r"),
      r = a("AApV"),
      l = a("Uokk"),
      d = a("To5n"),
      c = a("ASxG"),
      u = a("d5o7"),
      p = a("SPnB"),
      h = a("Qj3r"),
      g = a("wBBm"),
      m = a("v1ut"),
      f = a("kpoE"),
      _ = a("RWpI")
    function v() {}
    var x = a("MM0V"),
      y = a("ygO2"),
      w = a("fUne"),
      T = a("mUDD"),
      S = a("E6P3"),
      E = a("OWtl"),
      b = a("gBBO"),
      A = a("eCjp"),
      C = a("g2p6"),
      P = a("MrQ5"),
      M = a("pO0d"),
      j = a("QyE3"),
      I = a("RrU9")
    function N(e) {
      let t,
        a,
        i,
        r,
        d,
        c,
        u = (0, n.c)(20),
        { onePasswordConnected: h, disabled: g } = e,
        m = (0, o.Ul)(p.chatGptAuthenticatedAccountId$),
        f = (0, o.Ul)(p.o8),
        { data: _, isPending: v, isError: x, refetch: w } = (0, o.Ul)(C.s6),
        T = (0, o.Ul)(A.Q),
        S = T.isPending,
        E = T.isError && (0, b.s)(T.variables, { accountId: m, userId: f }),
        N = g || v || x || S || null == m || null == f
      ;(u[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = {
            value: "openai_passwords",
            label: (0, s.jsx)(l.A, { id: "settings.passwords.default.openai", defaultMessage: "ChatGPT Passwords" }),
            disabled: !1,
          }),
          (u[0] = t))
        : (t = u[0]),
        u[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(l.A, { id: "settings.passwords.default.onepassword", defaultMessage: "1Password" })),
            (u[1] = a))
          : (a = u[1]))
      let k = !h
      u[2] !== k ? ((i = [t, { value: "onepassword", label: a, disabled: k }]), (u[2] = k), (u[3] = i)) : (i = u[3])
      let R = i
      if (E) {
        let e
        ;(u[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("span", {
              role: "alert",
              children: (0, s.jsx)(l.A, {
                id: "settings.passwords.default.saveError",
                defaultMessage: "We couldn\u2019t save your choice. Try again",
              }),
            })),
            (u[4] = e))
          : (e = u[4]),
          (r = e))
      } else if (x) {
        let e
        ;(u[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("span", {
              role: "alert",
              children: (0, s.jsx)(l.A, {
                id: "settings.passwords.default.loadError",
                defaultMessage: "We couldn\u2019t load your default password manager",
              }),
            })),
            (u[5] = e))
          : (e = u[5]),
          (r = e))
      }
      return (
        u[6] !== m ||
        u[7] !== _?.defaultPasswordManager ||
        u[8] !== x ||
        u[9] !== v ||
        u[10] !== R ||
        u[11] !== w ||
        u[12] !== T ||
        u[13] !== S ||
        u[14] !== N ||
        u[15] !== f
          ? ((d = (e) =>
              x
                ? (0, s.jsx)(y.$, {
                    size: "toolbar",
                    color: "secondary",
                    onClick: () => {
                      w()
                    },
                    children: (0, s.jsx)(l.A, { id: "settings.passwords.default.retry", defaultMessage: "Retry" }),
                  })
                : (0, s.jsx)(P.Ab, {
                    align: "end",
                    disabled: N,
                    triggerButton: (0, s.jsx)(j.vg, {
                      ...e,
                      disabled: N,
                      loading: S,
                      children: v
                        ? (0, s.jsx)(l.A, { id: "settings.passwords.default.loading", defaultMessage: "Loading\u2026" })
                        : (R.find((e) => e.value === _?.defaultPasswordManager)?.label ??
                          (0, s.jsx)(l.A, { id: "settings.passwords.default.unset", defaultMessage: "Not set" })),
                    }),
                    children: (0, s.jsx)(P.ms.RadioGroup, {
                      value: _?.defaultPasswordManager ?? "",
                      children: R.map((e) =>
                        (0, s.jsx)(
                          P.ms.RadioItem,
                          {
                            value: e.value,
                            disabled: e.disabled,
                            onSelect: () => {
                              null != m && null != f && T.mutate({ provider: e.value, accountId: m, userId: f })
                            },
                            children: e.label,
                          },
                          e.value,
                        ),
                      ),
                    }),
                  })),
            (u[6] = m),
            (u[7] = _?.defaultPasswordManager),
            (u[8] = x),
            (u[9] = v),
            (u[10] = R),
            (u[11] = w),
            (u[12] = T),
            (u[13] = S),
            (u[14] = N),
            (u[15] = f),
            (u[16] = d))
          : (d = u[16]),
        u[17] !== r || u[18] !== d
          ? ((c = (0, s.jsx)(M.GC, { entry: I.bb.defaultManager, description: r, control: d })),
            (u[17] = r),
            (u[18] = d),
            (u[19] = c))
          : (c = u[19]),
        c
      )
    }
    var k = a("HZAq"),
      R = a("BSnr"),
      O = a("ZEx5"),
      G = a("hZax"),
      L = a("jUpH"),
      D = a("VL22")
    function B() {
      let e,
        t,
        a,
        b,
        A,
        C,
        P,
        j,
        B,
        W,
        z,
        U,
        H,
        K,
        q,
        F,
        Y,
        V,
        $,
        Q,
        Z,
        J,
        X,
        ee,
        et,
        ea,
        es,
        en,
        ei,
        eo = (0, n.c)(116),
        er = (0, o.gh)(E.u),
        el = (0, i.jE)(),
        ed = (0, G.Zj)("2244853012"),
        ec = (0, o.Ul)(p.chatGptAuthenticatedAccountId$),
        eu = (0, o.Ul)(p.Kw),
        ep = (0, o.Ul)(p.o8),
        eh = (0, d.zy)(),
        eg = (0, d.Zp)(),
        em = new URLSearchParams(eh.search),
        ef = c.uRe().safeParse(em.get("onepassword_account_id")).data,
        e_ = null != ef && ef !== ec,
        ev = "unconfirmed" === em.get("onepassword_result")
      eo[0] !== ec || eo[1] !== ep
        ? ((e = JSON.stringify([ec, ep])), (eo[0] = ec), (eo[1] = ep), (eo[2] = e))
        : (e = eo[2])
      let ex = e,
        [ey, ew] = (0, r.useState)(null),
        eT = ey === ex && !e_,
        eS = (0, r.useRef)(!1),
        eE = (0, r.useRef)(!1)
      ;(eo[3] !== ew ? ((t = () => ew(null)), (eo[3] = ew), (eo[4] = t)) : (t = eo[4]),
        eo[5] !== ec || eo[6] !== eu || eo[7] !== ev || eo[8] !== er || eo[9] !== t || eo[10] !== ep || eo[11] !== e_
          ? ((a = {
              scope: er,
              accountId: ec,
              accountUserId: eu,
              userId: ep,
              workspaceMismatch: e_,
              callbackUnconfirmed: ev,
              onSuccess: t,
            }),
            (eo[5] = ec),
            (eo[6] = eu),
            (eo[7] = ev),
            (eo[8] = er),
            (eo[9] = t),
            (eo[10] = ep),
            (eo[11] = e_),
            (eo[12] = a))
          : (a = eo[12]))
      let {
          data: eb,
          isFetching: eA,
          isError: eC,
          disconnect: eP,
          connect: eM,
          refresh: ej,
        } = (function (e) {
          let t,
            a,
            s,
            i,
            o,
            l,
            d,
            c,
            u,
            x,
            y,
            w,
            T,
            S,
            E,
            b,
            A,
            C = (0, n.c)(69),
            {
              scope: P,
              accountId: M,
              accountUserId: j,
              userId: I,
              workspaceMismatch: N,
              callbackUnconfirmed: k,
              onSuccess: R,
            } = e
          C[0] !== M || C[1] !== I ? ((t = JSON.stringify([M, I])), (C[0] = M), (C[1] = I), (C[2] = t)) : (t = C[2])
          let O = t,
            G = (0, r.useRef)(void 0),
            L = (0, r.useRef)(void 0)
          C[3] !== M || C[4] !== P || C[5] !== I
            ? ((a = () => P.get(p.chatGptAuthenticatedAccountId$) === M && P.get(p.o8) === I),
              (C[3] = M),
              (C[4] = P),
              (C[5] = I),
              (C[6] = a))
            : (a = C[6])
          let D = a
          C[7] !== D || C[8] !== N ? ((s = () => !N && D()), (C[7] = D), (C[8] = N), (C[9] = s)) : (s = C[9])
          let B = s
          C[10] !== M || C[11] !== I ? ((i = (0, m.k6)(M, I)), (C[10] = M), (C[11] = I), (C[12] = i)) : (i = C[12])
          let W = i
          ;(C[13] !== O || C[14] !== D || C[15] !== P || C[16] !== W
            ? ((o = async (e) => {
                let { signal: t } = e
                try {
                  let e = await W.queryFn({ signal: t })
                  return (G.current === O && (G.current = void 0), e)
                } catch (e) {
                  throw (
                    !t.aborted && D() && G.current !== O && ((G.current = O), (0, f.z)(P, "connection_status", e)),
                    e
                  )
                }
              }),
              (C[13] = O),
              (C[14] = D),
              (C[15] = P),
              (C[16] = W),
              (C[17] = o))
            : (o = C[17]),
            C[18] !== B || C[19] !== O || C[20] !== W.enabled
              ? ((l = () => W.enabled && B() && L.current !== O),
                (C[18] = B),
                (C[19] = O),
                (C[20] = W.enabled),
                (C[21] = l))
              : (l = C[21]),
            C[22] !== k
              ? ((d = (e) => !k && e.state.data?.state === "connecting" && 1500), (C[22] = k), (C[23] = d))
              : (d = C[23]),
            C[24] !== W || C[25] !== o || C[26] !== l || C[27] !== d
              ? ((c = {
                  ...W,
                  staleTime: W.staleTime,
                  queryFn: o,
                  refetchOnWindowFocus: "always",
                  enabled: l,
                  refetchInterval: d,
                }),
                (C[24] = W),
                (C[25] = o),
                (C[26] = l),
                (C[27] = d),
                (C[28] = c))
              : (c = C[28]))
          let { data: z, isFetching: U, isError: H, refetch: K } = (0, h.I)(c)
          ;(C[29] !== M ||
          C[30] !== B ||
          C[31] !== O ||
          C[32] !== D ||
          C[33] !== P ||
          C[34] !== W.queryKey ||
          C[35] !== I
            ? ((u = async () => {
                if (!B()) throw Error("1Password Settings access is unavailable")
                L.current = O
                let e = { queryKey: W.queryKey, exact: !0 },
                  t = P.queryClient.getQueryCache().find(e)
                if (
                  (t?.state.fetchStatus === "fetching" && (await t.promise?.catch(v)),
                  await P.queryClient.cancelQueries(e),
                  !B())
                )
                  throw Error("1Password Settings access is unavailable")
                try {
                  let e = await (0, _.oL)(M, I)
                  B() && P.queryClient.setQueryData(W.queryKey, e)
                } catch (e) {
                  throw (D() && (0, f.z)(P, "disconnect", e), e)
                }
              }),
              (C[29] = M),
              (C[30] = B),
              (C[31] = O),
              (C[32] = D),
              (C[33] = P),
              (C[34] = W.queryKey),
              (C[35] = I),
              (C[36] = u))
            : (u = C[36]),
            C[37] !== R || C[38] !== u
              ? ((x = { mutationFn: u, onSuccess: R }), (C[37] = R), (C[38] = u), (C[39] = x))
              : (x = C[39]))
          let q = (0, g.n)(x)
          ;(C[40] !== M || C[41] !== j || C[42] !== B || C[43] !== P || C[44] !== I
            ? ((y = (e) => {
                let { popup: t, attemptId: a } = e,
                  s = null === t
                if (null == M || null == j || null == I || !B() || s)
                  throw (
                    s && (0, f.z)(P, "enrollment", "popup_blocked"),
                    t?.close(),
                    Error("Unable to start 1Password enrollment")
                  )
                return (0, _.UB)(P, M, j, I, t, { attemptId: a })
              }),
              (C[40] = M),
              (C[41] = j),
              (C[42] = B),
              (C[43] = P),
              (C[44] = I),
              (C[45] = y))
            : (y = C[45]),
            C[46] !== B || C[47] !== K
              ? ((w = () => (B() ? K() : void 0)), (C[46] = B), (C[47] = K), (C[48] = w))
              : (w = C[48]),
            C[49] !== R || C[50] !== y || C[51] !== w
              ? ((T = { mutationFn: y, onSuccess: R, onSettled: w }),
                (C[49] = R),
                (C[50] = y),
                (C[51] = w),
                (C[52] = T))
              : (T = C[52]))
          let F = (0, g.n)(T)
          ;(C[53] !== B || C[54] !== K
            ? ((S = () => {
                if (!B()) throw Error("1Password Settings access is unavailable")
                return K()
              }),
              (C[53] = B),
              (C[54] = K),
              (C[55] = S))
            : (S = C[55]),
            C[56] !== F || C[57] !== q
              ? ((E = () => {
                  ;(q.reset(), F.reset())
                }),
                (C[56] = F),
                (C[57] = q),
                (C[58] = E))
              : (E = C[58]),
            C[59] !== S || C[60] !== E
              ? ((b = { mutationFn: S, onMutate: E }), (C[59] = S), (C[60] = E), (C[61] = b))
              : (b = C[61]))
          let Y = (0, g.n)(b)
          return (
            C[62] !== F || C[63] !== z || C[64] !== q || C[65] !== H || C[66] !== U || C[67] !== Y
              ? ((A = { data: z, isFetching: U, isError: H, disconnect: q, connect: F, refresh: Y }),
                (C[62] = F),
                (C[63] = z),
                (C[64] = q),
                (C[65] = H),
                (C[66] = U),
                (C[67] = Y),
                (C[68] = A))
              : (A = C[68]),
            A
          )
        })(a),
        eI = (null == eb && ed) || (0, m.hA)(eb) || null != ef || ev
      ;(eo[13] !== er || eo[14] !== eI
        ? ((b = () => {
            eI &&
              !eS.current &&
              ((eS.current = !0),
              (0, L.S)(er, "work", {
                action: "open_section",
                phase: "completed",
                section: "password_managers",
                resourceType: "password_manager",
              }))
          }),
          (A = [er, eI]),
          (eo[13] = er),
          (eo[14] = eI),
          (eo[15] = b),
          (eo[16] = A))
        : ((b = eo[15]), (A = eo[16])),
        (0, r.useEffect)(b, A),
        eo[17] !== er || eo[18] !== ew
          ? ((C = () => {
              ;(eE.current ||
                ((eE.current = !0),
                (0, L.S)(er, "work", {
                  action: "cancel_password_manager_setup",
                  phase: "completed",
                  section: "password_managers",
                  resourceType: "password_manager",
                  provider: "onepassword",
                })),
                ew(null))
            }),
            (eo[17] = er),
            (eo[18] = ew),
            (eo[19] = C))
          : (C = eo[19]))
      let eN = C,
        ek = eC || eP.isError || eM.isError,
        eR = eb?.state === "failed" || eb?.state === "reconnect_required",
        eO =
          !e_ &&
          eb?.available &&
          "connecting" !== eb.state &&
          "connected" !== eb.state &&
          null != eb.enrollment_url &&
          null != eu,
        eG = ek || !eO || !eR,
        eL = ej.isPending || eP.isPending || eM.isPending
      if (
        (eo[20] !== ec ||
        eo[21] !== eu ||
        eo[22] !== ex ||
        eo[23] !== eh.hash ||
        eo[24] !== eh.pathname ||
        eo[25] !== eh.search ||
        eo[26] !== eg ||
        eo[27] !== el ||
        eo[28] !== er ||
        eo[29] !== ew ||
        eo[30] !== ep ||
        eo[31] !== e_
          ? ((P = () => {
              if (eh.pathname + eh.search !== k.jQ || e_ || null == ec || null == eu || null == ep) return
              let e = !0,
                t = (t) => {
                  e &&
                    er.get(p.chatGptAuthenticatedAccountId$) === ec &&
                    er.get(p.o8) === ep &&
                    (t && ((eE.current = !1), ew(ex)), eg({ pathname: eh.pathname, hash: eh.hash }, { replace: !0 }))
                }
              return (
                el.fetchQuery((0, m.k6)(ec, ep)).then(
                  (e) => t("disconnected" === e.state && e.available && null != e.enrollment_url),
                  () => t(!1),
                ),
                () => {
                  e = !1
                }
              )
            }),
            (eo[20] = ec),
            (eo[21] = eu),
            (eo[22] = ex),
            (eo[23] = eh.hash),
            (eo[24] = eh.pathname),
            (eo[25] = eh.search),
            (eo[26] = eg),
            (eo[27] = el),
            (eo[28] = er),
            (eo[29] = ew),
            (eo[30] = ep),
            (eo[31] = e_),
            (eo[32] = P))
          : (P = eo[32]),
        eo[33] !== ec ||
        eo[34] !== eu ||
        eo[35] !== ex ||
        eo[36] !== eh.hash ||
        eo[37] !== eh.pathname ||
        eo[38] !== eh.search ||
        eo[39] !== eg ||
        eo[40] !== el ||
        eo[41] !== er ||
        eo[42] !== ep ||
        eo[43] !== e_
          ? ((j = [ec, eu, ex, eh.hash, eh.pathname, eh.search, eg, el, er, ep, e_]),
            (eo[33] = ec),
            (eo[34] = eu),
            (eo[35] = ex),
            (eo[36] = eh.hash),
            (eo[37] = eh.pathname),
            (eo[38] = eh.search),
            (eo[39] = eg),
            (eo[40] = el),
            (eo[41] = er),
            (eo[42] = ep),
            (eo[43] = e_),
            (eo[44] = j))
          : (j = eo[44]),
        (0, r.useEffect)(P, j),
        !e_ && (null != ef || ev) && ((eb?.state === "connected" && !eA && !eC) || eP.isSuccess))
      )
        return (
          em.delete("onepassword_account_id"),
          em.delete("onepassword_result"),
          (0, s.jsx)(d.C5, { to: { pathname: eh.pathname, search: em.toString(), hash: eh.hash }, replace: !0 })
        )
      if (!eI) return null
      if (e_) {
        let e
        ;(eo[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(l.A, {
              id: "settings.chatGpt.cloudBrowser.credentials.workspaceMismatch",
              defaultMessage: "Switch back to the workspace where you started connecting 1Password",
            })),
            (eo[45] = e))
          : (e = eo[45]),
          (B = e))
      } else if (ek) {
        let e
        ;(eo[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(l.A, {
              id: "settings.chatGpt.cloudBrowser.credentials.error",
              defaultMessage: "We couldn\u2019t confirm your connection. Refresh to try again",
            })),
            (eo[46] = e))
          : (e = eo[46]),
          (B = e))
      } else if (null == eb) {
        let e
        ;(eo[47] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(l.A, {
              id: "settings.chatGpt.cloudBrowser.credentials.loading",
              defaultMessage: "Checking connection\u2026",
            })),
            (eo[47] = e))
          : (e = eo[47]),
          (B = e))
      } else if ("connected" === eb.state) {
        let e
        ;(eo[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsxs)("span", {
              className: "inline-flex items-center gap-1.5",
              children: [
                (0, s.jsx)("span", { "aria-hidden": "true", className: "block size-2 rounded-full bg-green" }),
                (0, s.jsx)(l.A, {
                  id: "settings.chatGpt.cloudBrowser.credentials.connected",
                  defaultMessage: "Connected",
                }),
              ],
            })),
            (eo[48] = e))
          : (e = eo[48]),
          (B = e))
      } else if (eb.available && null != eb.enrollment_url)
        if (ev && "connecting" === eb.state) {
          let e
          ;(eo[50] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(l.A, {
                id: "settings.chatGpt.cloudBrowser.credentials.callbackPending",
                defaultMessage: "Setup is still pending. Refresh to check or cancel to try again",
              })),
              (eo[50] = e))
            : (e = eo[50]),
            (B = e))
        } else if (ev) {
          let e
          ;(eo[51] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(l.A, {
                id: "settings.chatGpt.cloudBrowser.credentials.callbackUnconfirmed",
                defaultMessage: "We couldn\u2019t confirm your connection. Connect again to retry",
              })),
              (eo[51] = e))
            : (e = eo[51]),
            (B = e))
        } else if ("connecting" === eb.state) {
          let e
          ;(eo[52] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(l.A, {
                id: "settings.chatGpt.cloudBrowser.credentials.connecting",
                defaultMessage: "Connecting\u2026 Complete authorization in your browser",
              })),
              (eo[52] = e))
            : (e = eo[52]),
            (B = e))
        } else if (eR) {
          let e
          ;(eo[53] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(l.A, {
                id: "settings.chatGpt.cloudBrowser.credentials.reconnect",
                defaultMessage: "Connection needs attention. Connect again to retry",
              })),
              (eo[53] = e))
            : (e = eo[53]),
            (B = e))
        } else {
          let e
          ;(eo[54] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(l.A, {
                id: "settings.chatGpt.cloudBrowser.credentials.disconnected",
                defaultMessage: "Use selected logins from 1Password when ChatGPT asks you to sign in",
              })),
              (eo[54] = e))
            : (e = eo[54]),
            (B = e))
        }
      else {
        let e
        ;(eo[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(l.A, {
              id: "settings.chatGpt.cloudBrowser.credentials.unavailable",
              defaultMessage: "1Password setup isn\u2019t available in this workspace yet",
            })),
            (eo[49] = e))
          : (e = eo[49]),
          (B = e))
      }
      if (eP.isError) {
        let e
        ;(eo[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(l.A, {
              id: "settings.chatGpt.cloudBrowser.credentials.disconnectError",
              defaultMessage: "We couldn\u2019t confirm whether 1Password was disconnected",
            })),
            (eo[55] = e))
          : (e = eo[55]),
          (W = e))
      } else if (eM.isError) {
        let e
        ;(eo[56] !== eM.variables?.popup
          ? ((e =
              eM.variables?.popup === null
                ? (0, s.jsx)(l.A, {
                    id: "settings.chatGpt.cloudBrowser.credentials.popupBlocked",
                    defaultMessage: "Allow popups to connect 1Password, then try again",
                  })
                : (0, s.jsx)(l.A, {
                    id: "settings.chatGpt.cloudBrowser.credentials.connectError",
                    defaultMessage: "We couldn\u2019t start the connection. Try again",
                  })),
            (eo[56] = eM.variables?.popup),
            (eo[57] = e))
          : (e = eo[57]),
          (W = e))
      }
      eo[58] !== eO || eo[59] !== eM || eo[60] !== eb?.state || eo[61] !== eP || eo[62] !== eR || eo[63] !== er
        ? ((z =
            eR || eb?.state === "connected" || eb?.state === "connecting"
              ? (0, s.jsx)(y.$, {
                  color: "secondary",
                  type: "button",
                  size: eO ? void 0 : "toolbar",
                  disabled: eP.isPending || eM.isPending,
                  loading: eP.isPending,
                  onClick: () => {
                    eM.reset()
                    let e = (0, D.M)(er, "work", {
                      action: "disconnect_password_manager",
                      section: "password_managers",
                      resourceType: "password_manager",
                      provider: "onepassword",
                    })
                    eP.mutate(void 0, {
                      onSuccess: () => {
                        e("completed")
                      },
                      onError: () => {
                        e("failed")
                      },
                    })
                  },
                  children:
                    eb?.state === "connecting"
                      ? (0, s.jsx)(l.A, {
                          id: "settings.chatGpt.cloudBrowser.credentials.cancelConnection",
                          defaultMessage: "Cancel",
                        })
                      : (0, s.jsx)(l.A, {
                          id: "settings.chatGpt.cloudBrowser.credentials.disconnect",
                          defaultMessage: "Disconnect",
                        }),
                })
              : null),
          (eo[58] = eO),
          (eo[59] = eM),
          (eo[60] = eb?.state),
          (eo[61] = eP),
          (eo[62] = eR),
          (eo[63] = er),
          (eo[64] = z))
        : (z = eo[64])
      let eD = z,
        eB = !eC && eb?.state === "connected",
        eW = e_ || eP.isPending || eM.isPending
      ;(eo[65] !== eW || eo[66] !== eB
        ? ((U = (0, s.jsx)(N, { onePasswordConnected: eB, disabled: eW })), (eo[65] = eW), (eo[66] = eB), (eo[67] = U))
        : (U = eo[67]),
        eo[68] === Symbol.for("react.memo_cache_sentinel")
          ? ((H = (0, s.jsx)(S.R, {
              className: "size-8 rounded-md",
              src: u,
              alt: "",
              fallback: (0, s.jsx)(s.Fragment, {}),
            })),
            (eo[68] = H))
          : (H = eo[68]),
        eo[69] !== eL ||
        eo[70] !== eO ||
        eo[71] !== eM ||
        eo[72] !== eD ||
        eo[73] !== ex ||
        eo[74] !== ej ||
        eo[75] !== er ||
        eo[76] !== ew ||
        eo[77] !== eG ||
        eo[78] !== e_
          ? ((K = e_
              ? void 0
              : (0, s.jsxs)("div", {
                  className: "flex flex-wrap items-center gap-2",
                  children: [
                    eO
                      ? (0, s.jsx)(y.$, {
                          color: "secondary",
                          size: "toolbar",
                          disabled: eL,
                          onClick: () => {
                            ;(eM.reset(), (eE.current = !1), ew(ex))
                          },
                          children: (0, s.jsx)(l.A, {
                            id: "settings.chatGpt.cloudBrowser.credentials.setUp",
                            defaultMessage: "Set up",
                          }),
                        })
                      : eD,
                    eG
                      ? (0, s.jsx)(y.$, {
                          color: "secondary",
                          size: "toolbar",
                          disabled: eL,
                          loading: ej.isPending,
                          onClick: () => {
                            let e = (0, D.M)(er, "work", {
                              action: "refresh_password_manager",
                              section: "password_managers",
                              resourceType: "password_manager",
                              provider: "onepassword",
                            })
                            ej.mutate(void 0, {
                              onSuccess: () => {
                                e("completed")
                              },
                              onError: () => {
                                e("failed")
                              },
                            })
                          },
                          children: (0, s.jsx)(l.A, {
                            id: "settings.chatGpt.cloudBrowser.credentials.refresh",
                            defaultMessage: "Refresh",
                          }),
                        })
                      : null,
                  ],
                })),
            (eo[69] = eL),
            (eo[70] = eO),
            (eo[71] = eM),
            (eo[72] = eD),
            (eo[73] = ex),
            (eo[74] = ej),
            (eo[75] = er),
            (eo[76] = ew),
            (eo[77] = eG),
            (eo[78] = e_),
            (eo[79] = K))
          : (K = eo[79]),
        eo[80] !== B || eo[81] !== K
          ? ((q = (0, s.jsx)(M.GC, { entry: I.bb.onePassword, icon: H, description: B, control: K })),
            (eo[80] = B),
            (eo[81] = K),
            (eo[82] = q))
          : (q = eo[82]),
        eo[83] !== U || eo[84] !== q
          ? ((F = (0, s.jsx)(R.X.Content, { children: (0, s.jsxs)(O.t, { children: [U, q] }) })),
            (eo[83] = U),
            (eo[84] = q),
            (eo[85] = F))
          : (F = eo[85]),
        eo[86] !== eN || eo[87] !== eT
          ? ((Y = (e) => {
              !e && eT && eN()
            }),
            (eo[86] = eN),
            (eo[87] = eT),
            (eo[88] = Y))
          : (Y = eo[88]))
      let ez = (e) => {
        if ((e.preventDefault(), eO && !eL)) {
          let e
          eP.reset()
          let t = crypto.randomUUID(),
            a = (0, D.M)(er, "work", {
              attemptId: t,
              action: "connect_password_manager",
              section: "password_managers",
              resourceType: "password_manager",
              provider: "onepassword",
            })
          ev &&
            (em.delete("onepassword_result"),
            eg({ pathname: eh.pathname, search: em.toString(), hash: eh.hash }, { replace: !0 }))
          ;(null != e && (e.opener = null),
            eM.mutate(
              { popup: e, attemptId: t },
              {
                onSuccess: () => {
                  a("completed")
                },
                onError: () => {
                  a("failed")
                },
              },
            ))
        }
      }
      ;(eo[89] === Symbol.for("react.memo_cache_sentinel")
        ? ((V = (0, s.jsx)(S.R, {
            className: "size-full rounded",
            src: u,
            alt: "",
            fallback: (0, s.jsx)(s.Fragment, {}),
          })),
          (eo[89] = V))
        : (V = eo[89]),
        eo[90] === Symbol.for("react.memo_cache_sentinel")
          ? (($ = (0, s.jsx)(w.L3, {
              children: (0, s.jsx)(l.A, {
                id: "settings.chatGpt.cloudBrowser.credentials.choose",
                defaultMessage: "Set up 1Password?",
              }),
            })),
            (eo[90] = $))
          : ($ = eo[90]),
        eo[91] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (0, s.jsx)(T.OO, {
              children: (0, s.jsx)(T.c7, {
                icon: V,
                title: $,
                subtitle: (0, s.jsx)(w.rr, {
                  children: (0, s.jsx)(l.A, {
                    id: "settings.chatGpt.cloudBrowser.credentials.setupDescription",
                    defaultMessage:
                      "Use selected logins from 1Password when ChatGPT asks you to sign in. You choose which login to share.",
                  }),
                }),
              }),
            })),
            (eo[91] = Q))
          : (Q = eo[91]),
        eo[92] !== W
          ? ((Z =
              null != W
                ? (0, s.jsx)(T.OO, {
                    children: (0, s.jsx)(x.l, { type: "error", variant: "callout", role: "alert", content: W }),
                  })
                : null),
            (eo[92] = W),
            (eo[93] = Z))
          : (Z = eo[93]),
        eo[94] === Symbol.for("react.memo_cache_sentinel")
          ? ((J = (0, s.jsx)(l.A, {
              id: "settings.chatGpt.cloudBrowser.credentials.cancelSetup",
              defaultMessage: "Cancel",
            })),
            (eo[94] = J))
          : (J = eo[94]),
        eo[95] !== eN
          ? ((X = (0, s.jsx)(y.$, { type: "button", color: "secondary", onClick: eN, children: J })),
            (eo[95] = eN),
            (eo[96] = X))
          : (X = eo[96]))
      let eU = eO ? eD : null,
        eH = !eO || eL
      return (
        eo[97] === Symbol.for("react.memo_cache_sentinel")
          ? ((ee = (0, s.jsx)(l.A, {
              id: "settings.chatGpt.cloudBrowser.credentials.startSetup",
              defaultMessage: "Set up 1Password",
            })),
            (eo[97] = ee))
          : (ee = eo[97]),
        eo[98] !== eM.isPending || eo[99] !== eH
          ? ((et = (0, s.jsx)(y.$, {
              color: "primary",
              disabled: eH,
              loading: eM.isPending,
              type: "submit",
              children: ee,
            })),
            (eo[98] = eM.isPending),
            (eo[99] = eH),
            (eo[100] = et))
          : (et = eo[100]),
        eo[101] !== X || eo[102] !== eU || eo[103] !== et
          ? ((ea = (0, s.jsxs)(T.Es, { children: [X, eU, et] })),
            (eo[101] = X),
            (eo[102] = eU),
            (eo[103] = et),
            (eo[104] = ea))
          : (ea = eo[104]),
        eo[105] !== ez || eo[106] !== Z || eo[107] !== ea
          ? ((es = (0, s.jsxs)(T.R4, { as: "form", onSubmit: ez, children: [Q, Z, ea] })),
            (eo[105] = ez),
            (eo[106] = Z),
            (eo[107] = ea),
            (eo[108] = es))
          : (es = eo[108]),
        eo[109] !== eT || eo[110] !== Y || eo[111] !== es
          ? ((en = (0, s.jsx)(w.lG, { open: eT, onOpenChange: Y, size: "compact", children: es })),
            (eo[109] = eT),
            (eo[110] = Y),
            (eo[111] = es),
            (eo[112] = en))
          : (en = eo[112]),
        eo[113] !== F || eo[114] !== en
          ? ((ei = (0, s.jsxs)(R.X, { children: [F, en] })), (eo[113] = F), (eo[114] = en), (eo[115] = ei))
          : (ei = eo[115]),
        ei
      )
    }
  },
  VL22(e, t, a) {
    var s = a("jUpH")
    a.d(
      t,
      {},
      {
        M: function (e, t, a) {
          let n = a.attemptId ?? crypto.randomUUID(),
            i = performance.now()
          return (
            (0, s.S)(e, t, { ...a, phase: "requested", attemptId: n }),
            (o) => {
              ;(0, s.S)(e, t, { ...a, phase: o, attemptId: n, durationMs: performance.now() - i })
            }
          )
        },
      },
    )
  },
  Rf83(e, t, a) {
    var s = a("fo2r"),
      n = a("H5Qk"),
      i = a("SPnB"),
      o = a("CWeU"),
      r = a("OFP1"),
      l = a("YJm0"),
      d = a("Qs18"),
      c = a("g2p6"),
      u = a("njS5"),
      p = a("EmRE"),
      h = a("OAko"),
      g = a("OWtl"),
      m = a("OMIV"),
      f = a("jBHQ"),
      _ = a("UR81"),
      v = a("Qn5g"),
      x = a("bER6"),
      y = a("uvj6")
    let w = (0, n.YK)({
        workNetworkHelp: {
          id: "settings.dataControls.workNetwork.help",
          defaultMessage: "Allow ChatGPT Work to access the internet while running tasks",
        },
        workResetHelp: {
          id: "settings.dataControls.workReset.help",
          defaultMessage: "Delete files and other data in your Work environment to start fresh",
        },
        importConversationsHelp: {
          id: "settings.dataControls.import.help",
          defaultMessage: "Bring conversations from another service into ChatGPT",
        },
        sharedLinksHelp: {
          id: "settings.dataControls.sharedLinks.help",
          defaultMessage: "Review links you\u2019ve created to share chats",
        },
        informationSharingHelp: {
          id: "settings.dataControls.appSharing.help",
          defaultMessage: "Review which apps can receive your contact information",
        },
        archivedChatsHelp: {
          id: "settings.dataControls.archivedChats.help",
          defaultMessage: "Review or restore chats you\u2019ve archived",
        },
        archiveAllHelp: {
          id: "settings.dataControls.archiveAll.help",
          defaultMessage: "Move your chats to Archived chats so you can restore them later",
        },
        deleteAllHelp: {
          id: "settings.dataControls.deleteAll.help",
          defaultMessage: "Permanently delete all your chats",
        },
        exportDataHelp: {
          id: "settings.dataControls.export.help",
          defaultMessage: "Request a copy of your chat history and account data",
        },
        adsHelp: { id: "settings.dataControls.ads.help", defaultMessage: "Review your ad preferences and activity" },
        marketingHelp: {
          id: "settings.dataControls.marketing.help",
          defaultMessage: "Choose how your data can be used for marketing",
        },
        marketingMeasurement: {
          id: "settings.chatGpt.marketingPrivacy.measurement.label",
          defaultMessage: "Marketing measurement",
        },
        marketingPersonalization: {
          id: "settings.chatGpt.marketingPrivacy.personalization.label",
          defaultMessage: "Personalized marketing",
        },
        location: { id: "settings.chatGpt.dataControls.location", defaultMessage: "Location" },
        workNetwork: { id: "settings.chatGpt.dataControls.networkAccess", defaultMessage: "Work network access" },
        workReset: { id: "chatgpt.settings.data_controls.work_reset.row.label", defaultMessage: "Reset ChatGPT Work" },
        importConversations: {
          id: "settings.chatGpt.dataControls.import.label",
          defaultMessage: "Import conversations",
        },
        sharedLinks: { id: "settings.chatGpt.dataControls.sharedLinks", defaultMessage: "Shared links" },
        training: { id: "settings.chatGpt.dataControls.training", defaultMessage: "Improve the model for everyone" },
        informationSharing: {
          id: "settings.informationSharing.rowTitle",
          defaultMessage: "App access to contact information",
        },
        archivedChats: { id: "settings.chatGpt.dataControls.archivedChats", defaultMessage: "Archived chats" },
        archiveAll: { id: "settings.chatGpt.dataControls.archiveAll", defaultMessage: "Archive all chats" },
        deleteAll: { id: "settings.chatGpt.dataControls.deleteAll", defaultMessage: "Delete all chats" },
        exportData: { id: "settings.chatGpt.dataControls.export.label", defaultMessage: "Export data" },
        ads: { id: "settings.ads.settings.title", defaultMessage: "Ads controls" },
        marketing: { id: "settings.chatGpt.marketingPrivacy.title", defaultMessage: "Marketing privacy" },
      }),
      T = {
        marketingMeasurement: {
          section: "data-controls",
          id: "data-controls-marketing-measurement",
          title: w.marketingMeasurement,
          searchParams: { view: "marketing-privacy" },
          description: (0, n.zR)({
            id: "settings.chatGpt.marketingPrivacy.measurement.description",
            defaultMessage: "These cookies help us measure the effectiveness of our marketing campaigns.",
          }),
        },
        marketingPersonalization: {
          section: "data-controls",
          id: "data-controls-marketing-personalization",
          title: w.marketingPersonalization,
          searchParams: { view: "marketing-privacy" },
          description: (0, n.zR)({
            id: "settings.chatGpt.marketingPrivacy.personalization.description",
            defaultMessage:
              "This helps us personalize and measure OpenAI\u2019s own marketing on third-party platforms.",
          }),
        },
        location: { section: "data-controls", id: "data-controls-location", title: w.location },
        workNetwork: {
          section: "data-controls",
          id: "data-controls-work-network",
          title: w.workNetwork,
          description: w.workNetworkHelp,
        },
        workReset: {
          section: "data-controls",
          id: "data-controls-work-reset",
          title: w.workReset,
          description: w.workResetHelp,
        },
        importConversations: {
          section: "data-controls",
          id: "data-controls-import-conversations",
          title: w.importConversations,
          description: w.importConversationsHelp,
        },
        sharedLinks: {
          section: "data-controls",
          id: "data-controls-shared-links",
          title: w.sharedLinks,
          description: w.sharedLinksHelp,
        },
        training: { section: "data-controls", id: "data-controls-training", title: w.training },
        informationSharing: {
          section: "data-controls",
          id: "data-controls-information-sharing",
          title: w.informationSharing,
          description: w.informationSharingHelp,
        },
        archivedChats: {
          section: "data-controls",
          id: "data-controls-archived-chats",
          title: w.archivedChats,
          description: w.archivedChatsHelp,
        },
        archiveAll: {
          section: "data-controls",
          id: "data-controls-archive-all",
          title: w.archiveAll,
          description: w.archiveAllHelp,
        },
        deleteAll: {
          section: "data-controls",
          id: "data-controls-delete-all",
          title: w.deleteAll,
          description: w.deleteAllHelp,
        },
        exportData: {
          section: "data-controls",
          id: "data-controls-export",
          title: w.exportData,
          description: w.exportDataHelp,
        },
        ads: { section: "data-controls", id: "data-controls-ads", title: w.ads, description: w.adsHelp },
        marketing: {
          section: "data-controls",
          id: "data-controls-marketing",
          title: w.marketing,
          description: w.marketingHelp,
        },
      },
      S = (0, s.i1)(g.u, (e, { get: t }) => {
        let a = "search" === e ? f.P : m.JW
        return {
          ads: t(v.u),
          importConversations: !1,
          workNetwork: !0,
          informationSharing: t(a, "1850361504"),
          marketing: t(a, "3157804138"),
        }
      }),
      E = (0, s.un)(g.u, ({ get: e }) => e(S, "panel")),
      b = (0, s.i1)(g.u, (e, { get: t }) => {
        let { authenticatedAccountId: a, userId: s, authLoading: n } = t(o.PO),
          i = "search" === e ? t(h.LI, { enabled: !1 }) : t(h.LI),
          d = (0, h.F7)(i.data)
        if (n || null == d || d.id !== a)
          return { sharedLinksAccountId: null, exportData: (!!n || !!i.isPending) && null }
        let c = "workspace" === d.structure,
          u =
            "quorum" !== d.plan_type &&
            (!c ||
              ("search" === e ? t(l.t, d.id, { enabled: !1 }) : t(l.t, d.id)).data?.features?.includes(
                "workspace_share_links",
              ) === !0),
          p = !1
        if (!i.isError && null != s) {
          if ("workspace" !== d.structure) p = !0
          else if ((0, _.V$)(d.plan_type)) {
            let a = "search" === e ? t(r.Jk, d.id, { enabled: !1 }) : t(r.Jk, d.id)
            p = a.isPending
              ? null
              : !a.isError && a.data?.permissions?.includes("chatgpt.workspace.feature.data-export.access") === !0
          }
        }
        return { sharedLinksAccountId: u ? d.id : null, exportData: p }
      }),
      A = (0, s.un)(g.u, ({ get: e }) => e(b, "panel")),
      C = (0, s.un)(g.u, ({ get: e }) => {
        let t = e(u.Je)
        if (null == t || e(c.Sk) !== t.accountId) return null
        let a = (0, h.F7)(e(h.LI).data)
        return a?.id === t.accountId && "personal" === a.structure ? t : null
      }),
      P = (0, s.i1)(g.u, (e, { get: t }) => {
        if (!t("search" === e ? f.P : m.JW, "1625797156")) return null
        let a = t(i.kf),
          s = t(i.chatGptAuthenticatedAccountId$),
          n = t(i.o8)
        if ("loaded" !== a.status || null == s || null == n) return null
        if ("personal" === a.structure) return { accountId: s, userId: n }
        if ("workspace" !== a.structure) return null
        let o = "search" === e ? t(l.t, s, { enabled: !1 }) : t(l.t, s)
        return o.data?.features?.includes("flora") === !0 ? { accountId: s, userId: n } : null
      }),
      M = (0, s.un)(g.u, ({ get: e }) => e(P, "panel")),
      j = (0, s.un)(g.u, ({ get: e }) => {
        if (null == e(c.Sk)) return []
        let t = [T.training, T.archivedChats, T.archiveAll, T.deleteAll],
          a = e(C)
        if (null != a) {
          let s = e(y.nL, a, { enabled: !1 })
          s.isSuccess && !s.isFetching && null != s.data && t.push(y.k5)
        }
        let s = e(b, "search")
        ;(null != s.sharedLinksAccountId && t.push(T.sharedLinks), s.exportData && t.push(T.exportData))
        let n = e(S, "search")
        return (
          n.ads && t.push(T.ads, ...e(x.rz)),
          n.informationSharing && t.push(T.informationSharing),
          n.workNetwork && t.push(T.workNetwork),
          n.importConversations && t.push(T.importConversations),
          e(p.a) && t.push(T.location),
          null != e(P, "search") && t.push(T.workReset),
          n.marketing &&
            (t.push(T.marketing),
            e(d.nk, { enabled: !1 }).isError || t.push(T.marketingMeasurement, T.marketingPersonalization)),
          t
        )
      })
    a.d(t, {}, { AW: T, Hu: A, Nz: M, cP: E, ec: C, zS: j })
  },
  uvj6(e, t, a) {
    var s = a("zoXj"),
      n = a("fo2r"),
      i = a("meUz"),
      o = a("H5Qk"),
      r = a("Kwur"),
      l = a("OWtl"),
      d = a("DDOY"),
      c = a("rvFo"),
      u = a("eShZ")
    let p = "/settings/daybreak_safety_training",
      h = {
        section: "data-controls",
        id: "data-controls-daybreak-safety-training",
        title: (0, o.zR)({
          id: "settings.chatGpt.dataControls.daybreakModelImprovement.title",
          defaultMessage: "Improve the model using Daybreak interactions",
        }),
        description: (0, o.zR)({
          id: "settings.chatGpt.dataControls.daybreakModelImprovement.description",
          defaultMessage:
            "Control if Daybreak interactions are used for improving our models for everyone. Interactions triggering our safety classifiers can be used for safety purposes including improving our models\u2019 safeguards even if this setting is disabled. <link>Learn more</link>.",
        }),
        descriptionSearchValues: { link: d.hr },
      },
      g = (0, n.vU)(l.u, m)
    function m(e) {
      return (0, s.j)({
        queryKey: ["daybreak-safety-training", e.accountId, e.userId],
        staleTime: c.D.ONE_MINUTE,
        refetchOnMount: "always",
        retryOnMount: !0,
        refetchOnWindowFocus: !0,
        queryFn: async ({ signal: t }) => {
          try {
            return await r.Request.safeGet(p, { ...f(e), signal: t })
          } catch (e) {
            if (u.FetchError.hasStatus(e, 404)) return null
            throw e
          }
        },
      })
    }
    function f(e) {
      return { expectedIdentity: e, additionalHeaders: { "ChatGPT-Account-ID": e.accountId, [i.zBc]: e.accountId } }
    }
    a.d(t, {}, { LX: f, cO: m, k5: h, nL: g, qk: p })
  },
  oBFw(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      i = a("fo2r"),
      o = a("meUz"),
      r = a("AApV"),
      l = a("VsZQ"),
      d = a("Uokk"),
      c = a("SPnB"),
      u = a("Kwur"),
      p = a("g2p6"),
      h = a("EmRE"),
      g = a("VMa7"),
      m = a("OX9U"),
      f = a("SZLI"),
      _ = a("ygO2"),
      v = a("ZtSy"),
      x = a("Ot7V"),
      y = a("bVeK"),
      w = a("X6Vn"),
      T = a("SGsN"),
      S = a("IdsJ"),
      E = a("OWtl"),
      b = a("pO0d"),
      A = a("Rf83")
    function C(e) {
      let t,
        a,
        m,
        C,
        M,
        j,
        I = (0, n.c)(29),
        { permission: N, allowed: k, locked: R, restrictedReason: O } = e,
        G = (0, i.gh)(E.u),
        L = (0, l.A)(),
        [D, B] = (0, r.useState)(!1),
        W = !1 === k && (!0 === R || !!O),
        z = !0 === k && "granted" === N,
        U = W
          ? "https://help.openai.com/en/articles/12315553-parental-controls-on-chatgpt-faq#location"
          : "https://help.openai.com/en/articles/9237897-chatgpt-search#location"
      I[0] !== U
        ? ((t = (e) =>
            (0, s.jsx)(v.G, {
              href: U,
              initiator: "external_link",
              appearance: "secondary",
              openTarget: "external-browser",
              children: e,
            })),
          (I[0] = U),
          (I[1] = t))
        : (t = I[1])
      let H = t
      if (W) {
        let e
        ;(I[2] !== H || I[3] !== O
          ? ((e = O
              ? (0, s.jsx)(d.A, {
                  id: "settings.chatGpt.dataControls.location.restrictedReason",
                  defaultMessage: "{reason} <link>Learn more</link>",
                  values: { reason: O, link: H },
                })
              : (0, s.jsx)(d.A, {
                  id: "settings.chatGpt.dataControls.location.restricted",
                  defaultMessage:
                    "Restricted by parental controls. ChatGPT won't use your device's location. <link>Learn more</link>",
                  values: { link: H },
                })),
            (I[2] = H),
            (I[3] = O),
            (I[4] = e))
          : (e = I[4]),
          (a = e))
      } else if (z) {
        let e
        ;(I[5] !== H
          ? ((e = (0, s.jsx)(d.A, {
              id: "settings.chatGpt.dataControls.location.granted",
              defaultMessage:
                "Allow ChatGPT to use your device's precise location when providing information. <link>Learn more</link>",
              values: { link: H },
            })),
            (I[5] = H),
            (I[6] = e))
          : (e = I[6]),
          (a = e))
      } else {
        let e
        ;(I[7] !== H
          ? ((e = (0, s.jsx)(d.A, {
              id: "settings.chatGpt.dataControls.location.promptOrDenied",
              defaultMessage:
                "When enabled, your location helps ChatGPT provide more relevant information, like local recommendations, news, and weather. <link>Learn more</link>",
              values: { link: H },
            })),
            (I[7] = H),
            (I[8] = e))
          : (e = I[8]),
          (a = e))
      }
      I[9] !== z
        ? ((m = z
            ? (0, s.jsx)(d.A, { id: "settings.chatGpt.dataControls.location.on", defaultMessage: "On" })
            : (0, s.jsx)(d.A, { id: "settings.chatGpt.dataControls.location.off", defaultMessage: "Off" })),
          (I[9] = z),
          (I[10] = m))
        : (m = I[10])
      let K = m
      I[11] !== k || I[12] !== L || I[13] !== G
        ? ((C = async function (e) {
            let t = G.get(p.Sk),
              a = G.get(c.chatGptAuthenticatedUserId$),
              s = G.get(c.o8),
              n = G.query.snapshot(p.s6),
              i = () => G.get(p.Sk) === t && G.get(c.chatGptAuthenticatedUserId$) === a && G.get(c.o8) === s
            try {
              let a = !e
              if (e && !1 === k) {
                let e = await n.fetch()
                if (
                  !i() ||
                  !G.get(h.a) ||
                  null == e.preciseLocationAllowed ||
                  e.amphoraLocks?.precise_location_allowed === !0 ||
                  e.preciseLocationRestrictedReason
                )
                  return
                a = !1 === e.preciseLocationAllowed
              }
              ;(a &&
                (await u.Request.safePatch("/settings/account_user_setting", {
                  expectedIdentity: null != t && null != s ? { accountId: t, userId: s } : void 0,
                  additionalHeaders: null == t ? void 0 : { "ChatGPT-Account-ID": t, [o.zBc]: t },
                  parameters: { query: { feature: "precise_location_allowed", value: e } },
                }),
                !e && (await n.cancel(), n.setData(P), i() && (0, S.q0)()),
                await n.invalidate()),
                e &&
                  i() &&
                  (await (0, f.Z)(
                    G,
                    "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_SETTINGS",
                    "CHATGPT_LOCATION_PERMISSION_INTERACTION_STATUS_ROW",
                  )))
            } catch {
              i() &&
                G.get(T.Id).danger(
                  L.formatMessage({
                    id: "settings.chatGpt.dataControls.updateError",
                    defaultMessage: "Could not update data controls",
                  }),
                  { errorAnalytics: { toastId: "settings.chatGpt.dataControls.updateError" } },
                )
            }
          }),
          (I[11] = k),
          (I[12] = L),
          (I[13] = G),
          (I[14] = C))
        : (C = I[14])
      let q = C
      return (
        I[15] !== k ||
        I[16] !== z ||
        I[17] !== U ||
        I[18] !== R ||
        I[19] !== D ||
        I[20] !== N ||
        I[21] !== W ||
        I[22] !== G ||
        I[23] !== K ||
        I[24] !== q
          ? ((M = (e) => {
              let { "aria-describedby": t } = e
              return W || z || (!0 === k && "denied" === N)
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsxs)(_.$, {
                        "aria-describedby": t,
                        color: "ghost",
                        size: "toolbar",
                        onClick: (e) => {
                          W || "denied" !== N
                            ? (0, x.PQ)({
                                event: e,
                                href: U,
                                initiator: "external_link",
                                openTarget: "external-browser",
                              })
                            : (0, w.qf)(G, g.ChatGptLocationPermissionDeniedDialog)
                        },
                        children: [K, (0, s.jsx)(y.uM3, {})],
                      }),
                      z &&
                        (0, s.jsx)(_.$, {
                          "aria-describedby": t,
                          color: "secondary",
                          size: "toolbar",
                          disabled: !0 === R || D,
                          loading: D,
                          onClick: () => {
                            ;(B(!0), q(!1).finally(() => B(!1)))
                          },
                          children: (0, s.jsx)(d.A, {
                            id: "settings.chatGpt.dataControls.location.turnOff",
                            defaultMessage: "Turn off",
                          }),
                        }),
                    ],
                  })
                : (0, s.jsx)(_.$, {
                    "aria-describedby": t,
                    color: "secondary",
                    size: "toolbar",
                    disabled: null == k || D,
                    loading: D,
                    onClick: () => {
                      ;(B(!0), q(!0).finally(() => B(!1)))
                    },
                    children: (0, s.jsx)(d.A, {
                      id: "chatgptConversations.preciseLocation.turnOn",
                      defaultMessage: "Turn on",
                    }),
                  })
            }),
            (I[15] = k),
            (I[16] = z),
            (I[17] = U),
            (I[18] = R),
            (I[19] = D),
            (I[20] = N),
            (I[21] = W),
            (I[22] = G),
            (I[23] = K),
            (I[24] = q),
            (I[25] = M))
          : (M = I[25]),
        I[26] !== a || I[27] !== M
          ? ((j = (0, s.jsx)(b.GC, { entry: A.AW.location, description: a, control: M })),
            (I[26] = a),
            (I[27] = M),
            (I[28] = j))
          : (j = I[28]),
        j
      )
    }
    function P(e) {
      return null == e ? e : { ...e, preciseLocationAllowed: !1 }
    }
    a.d(
      t,
      {},
      {
        y: function () {
          let e,
            t = (0, n.c)(5),
            a = (0, i.Ul)(h.a),
            { data: o } = (0, i.Ul)(p.s6),
            r = (0, i.Ul)(m.d)
          if (!a) return null
          let l = r ?? null,
            d = o?.preciseLocationAllowed,
            c = o?.amphoraLocks?.precise_location_allowed,
            u = o?.preciseLocationRestrictedReason
          return (
            t[0] !== l || t[1] !== d || t[2] !== c || t[3] !== u
              ? ((e = (0, s.jsx)(C, { permission: l, allowed: d, locked: c, restrictedReason: u })),
                (t[0] = l),
                (t[1] = d),
                (t[2] = c),
                (t[3] = u),
                (t[4] = e))
              : (e = t[4]),
            e
          )
        },
      },
    )
  },
  pO0d(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      i = a("VsZQ"),
      o = a("Uokk"),
      r = a("AWNZ"),
      l = a("DDOY")
    function d(e, t) {
      return void 0 !== t || null == e.description ? t : (0, s.jsx)(c, { title: e.description })
    }
    function c(e) {
      let t,
        a = (0, n.c)(2),
        { title: i } = e
      return (
        a[0] !== i
          ? ((t =
              "localizedText" in i ? (0, s.jsx)(s.Fragment, { children: i.localizedText }) : (0, s.jsx)(o.A, { ...i })),
            (a[0] = i),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    a.d(
      t,
      {},
      {
        Ct: c,
        GC: function (e) {
          let t,
            a,
            i,
            o,
            l,
            u,
            p,
            h,
            g,
            m = (0, n.c)(19)
          m[0] !== e
            ? (({ entry: a, anchored: l, description: t, renderLabel: o, ...i } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = a),
              (m[3] = i),
              (m[4] = o),
              (m[5] = l))
            : ((t = m[1]), (a = m[2]), (i = m[3]), (o = m[4]), (l = m[5]))
          let f = void 0 === l || l
          m[6] !== a.title ? ((u = (0, s.jsx)(c, { title: a.title })), (m[6] = a.title), (m[7] = u)) : (u = m[7])
          let _ = u,
            v = f ? a.id : void 0
          return (
            m[8] !== _ || m[9] !== o ? ((p = null == o ? _ : o(_)), (m[8] = _), (m[9] = o), (m[10] = p)) : (p = m[10]),
            m[11] !== t || m[12] !== a ? ((h = d(a, t)), (m[11] = t), (m[12] = a), (m[13] = h)) : (h = m[13]),
            m[14] !== i || m[15] !== v || m[16] !== p || m[17] !== h
              ? ((g = (0, s.jsx)(r.ic, { ...i, searchAnchor: v, label: p, description: h })),
                (m[14] = i),
                (m[15] = v),
                (m[16] = p),
                (m[17] = h),
                (m[18] = g))
              : (g = m[18]),
            g
          )
        },
        ek: function (e) {
          let t,
            a,
            o = (0, n.c)(8),
            { entry: r, anchored: d, className: c, children: u } = e,
            p = void 0 === d || d,
            h = (0, i.A)()
          return (
            o[0] !== p || o[1] !== r || o[2] !== h
              ? ((t = p && {
                  id: r.id,
                  "data-settings-search-entry": r.id,
                  tabIndex: -1,
                  role: "group",
                  "aria-label": (0, l.hz)(h, r.title),
                }),
                (o[0] = p),
                (o[1] = r),
                (o[2] = h),
                (o[3] = t))
              : (t = o[3]),
            o[4] !== u || o[5] !== c || o[6] !== t
              ? ((a = (0, s.jsx)("div", { ...t, className: c, children: u })),
                (o[4] = u),
                (o[5] = c),
                (o[6] = t),
                (o[7] = a))
              : (a = o[7]),
            a
          )
        },
        iu: function (e) {
          let t,
            a,
            i,
            o = (0, n.c)(6)
          return (
            o[0] !== e ? (({ action: t, ...a } = e), (o[0] = e), (o[1] = t), (o[2] = a)) : ((t = o[1]), (a = o[2])),
            o[3] !== t || o[4] !== a
              ? ((i = (0, s.jsx)(r.ic, { ...a, control: t })), (o[3] = t), (o[4] = a), (o[5] = i))
              : (i = o[5]),
            i
          )
        },
        kk: function (e) {
          let t,
            a,
            i,
            o,
            l,
            u,
            p,
            h,
            g,
            m = (0, n.c)(19)
          m[0] !== e
            ? (({ entry: a, anchored: l, description: t, renderLabel: o, ...i } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = a),
              (m[3] = i),
              (m[4] = o),
              (m[5] = l))
            : ((t = m[1]), (a = m[2]), (i = m[3]), (o = m[4]), (l = m[5]))
          let f = void 0 === l || l
          m[6] !== a.title ? ((u = (0, s.jsx)(c, { title: a.title })), (m[6] = a.title), (m[7] = u)) : (u = m[7])
          let _ = u,
            v = f ? a.id : void 0
          return (
            m[8] !== _ || m[9] !== o ? ((p = null == o ? _ : o(_)), (m[8] = _), (m[9] = o), (m[10] = p)) : (p = m[10]),
            m[11] !== t || m[12] !== a ? ((h = d(a, t)), (m[11] = t), (m[12] = a), (m[13] = h)) : (h = m[13]),
            m[14] !== i || m[15] !== v || m[16] !== p || m[17] !== h
              ? ((g = (0, s.jsx)(r.kG, { ...i, searchAnchor: v, label: p, description: h })),
                (m[14] = i),
                (m[15] = v),
                (m[16] = p),
                (m[17] = h),
                (m[18] = g))
              : (g = m[18]),
            g
          )
        },
      },
    )
  },
  Y6nA(e, t, a) {
    a.d(t, { G: () => p })
    var s = a("Vw6J"),
      n = a("H5Qk"),
      i = a("EZRW")
    let o = (0, n.YK)({ title: { id: "settings.nav.rosalind", defaultMessage: "GPT-Rosalind" } })
    var r = a("S5NB"),
      l = a("uxIz"),
      d = a("qaaZ")
    let c = (0, n.zR)({ id: "settings.nav.general-settings", defaultMessage: "General" }),
      u = (0, n.YK)({
        accessibility: { id: "settings.nav.accessibility", defaultMessage: "Accessibility" },
        "native-companion": c,
        family: c,
        billing: { id: "settings.nav.billing", defaultMessage: "Billing" },
        agreements: { id: "workspaceAgreements.title", defaultMessage: "Agreements" },
        age: { id: "settings.chatGpt.age.title", defaultMessage: "Age" },
        account: { id: "settings.nav.account", defaultMessage: "Account" },
        "parental-controls": { id: "settings.nav.parental-controls", defaultMessage: "Parental controls" },
        "trusted-contact": { id: "settingsModal.trustedContacts.sectionTitle", defaultMessage: "Trusted contact" },
        safety: { id: "settings.nav.safetyAndWellbeing", defaultMessage: "Safety & wellbeing" },
        "time-management": { id: "settings.nav.time-management", defaultMessage: "Time management" },
        appearance: { id: "settings.nav.appearance", defaultMessage: "Appearance" },
        voice: { id: "settings.nav.voice", defaultMessage: "Voice" },
        storage: { id: "settings.nav.storage", defaultMessage: "ChatGPT storage" },
        deviceStorage: { id: "settings.nav.deviceStorage", defaultMessage: "Device storage" },
        pets: { id: "settings.nav.miniAndPets", defaultMessage: "Mini & Pets" },
        chatGptPets: { id: "settings.nav.pets.v2", defaultMessage: "Pets" },
        "general-settings": c,
        notifications: { id: "settings.nav.notifications", defaultMessage: "Notifications" },
        import: { id: "settings.nav.import.v2", defaultMessage: "Import" },
        profile: { id: "settings.nav.profile", defaultMessage: "Profile" },
        security: { id: "settings.nav.security", defaultMessage: "Security" },
        "keyboard-shortcuts": { id: "settings.nav.keyboard-shortcuts", defaultMessage: "Keyboard shortcuts" },
        "codex-micro": { id: "settings.nav.codex-micro", defaultMessage: "Codex Micro" },
        appshots: { id: "settings.nav.appshots", defaultMessage: "Appshots" },
        agent: { id: "settings.nav.agent", defaultMessage: "Configuration" },
        "work-settings": { id: "settings.nav.workPreferences", defaultMessage: "Work preferences" },
        "git-settings": { id: "settings.nav.git-settings", defaultMessage: "Git" },
        "ads-controls": { id: "settings.nav.ads-controls", defaultMessage: "Ads controls" },
        "archived-chats": { id: "settings.nav.archived-chats", defaultMessage: "Archived chats" },
        "data-controls": { id: "settings.nav.chatGptDataControls", defaultMessage: "Data controls" },
        chatGptSecurity: { id: "settings.nav.chatGptSecurity", defaultMessage: "Security and login" },
        chatGptKeyboard: { id: "settings.nav.chatGptKeyboard", defaultMessage: "Keyboard" },
        chatGptInternalSettings: { id: "settings.nav.chatGptInternalSettings", defaultMessage: "Employee Only" },
        "code-review": { id: "settings.nav.codeReview", defaultMessage: "Code Review" },
        "usage-code-review": { id: "settings.nav.codeReviewAnalytics", defaultMessage: "Code review analytics" },
        "codex-cloud": { id: "settings.nav.codexCloud", defaultMessage: "Codex Cloud" },
        personalization: { id: "settings.nav.personalization", defaultMessage: "Personalization" },
        chronicle: { id: "settings.nav.chronicle", defaultMessage: "Computer history" },
        usage: { id: "settings.nav.usage", defaultMessage: "Usage & billing" },
        enterpriseUsage: { id: "settings.nav.enterpriseUsage", defaultMessage: "Usage" },
        analytics: { id: "settings.nav.analytics", defaultMessage: "Analytics" },
        "consumer-view": { id: "settings.nav.consumerView", defaultMessage: "Consumer analytics (internal)" },
        debug: { id: "settings.nav.debug", defaultMessage: "Debug" },
        "computer-use": { id: "settings.nav.computer-use", defaultMessage: "Computer use" },
        "browser-use": { id: "settings.nav.browser-use", defaultMessage: "Browser" },
        extension: { id: "settings.nav.namedBrowserExtension", defaultMessage: "{browserName} extension" },
        browserExtension: { id: "settings.nav.browser-extension", defaultMessage: "Browser extension" },
        "local-environments": { id: "settings.nav.local-environments", defaultMessage: "Environments" },
        worktrees: { id: "settings.nav.worktrees.v2", defaultMessage: "Worktrees" },
        "mcp-settings": { id: "settings.nav.mcp-settings", defaultMessage: "MCP servers" },
        gateways: { id: "settings.nav.gateways", defaultMessage: "Model Providers" },
        "hooks-settings": { id: "settings.nav.hooks-settings", defaultMessage: "Hooks" },
        connections: { id: "settings.nav.connections", defaultMessage: "Connections" },
        "plugins-settings": { id: "settings.nav.plugins-settings", defaultMessage: "Plugins" },
        "file-type-handlers": { id: "settings.nav.viewers", defaultMessage: "Viewers" },
        "skills-settings": { id: "settings.nav.skills-settings", defaultMessage: "Skills" },
      })
    function p(e, t = !1, a = !1) {
      if ("storage" === e) return u.deviceStorage
      if ("rosalind" === e) return o.title
      if ("extension" === e) {
        let e = (0, i.e)()
        return null != e ? { ...u.extension, values: { browserName: s.Yp[e].shortDisplayName } } : u.browserExtension
      }
      if ("usage" === e && t) return u.enterpriseUsage
      if ("passwords" === e) return l.N.title
      if ("cloud-computer" === e) return r.P.title
      if ("teams" === e) return d.T.title
      if (a) {
        if ("usage" === e) return u.enterpriseUsage
        if ("debug" === e) return u.chatGptInternalSettings
        if ("keyboard-shortcuts" === e) return u.chatGptKeyboard
        if ("security" === e) return u.chatGptSecurity
      }
      return u[e]
    }
  },
  DDOY(e, t, a) {
    var s = a("To5n"),
      n = a("iiZm")
    function i(e, t, a) {
      return "localizedText" in t ? t.localizedText : e.formatMessage(t, a ?? t.values)
    }
    function o(e) {
      let t = (0, n.WE)(e.replaceAll("\u2013", "-"))
      return (e) => t(e.replaceAll("\u2013", "-"))
    }
    a.d(
      t,
      {},
      {
        Xl: function (e, t, a) {
          let n = (0, s.Rr)(e),
            i = new URLSearchParams(n.search)
          for (let [e, t] of Object.entries(a ?? {})) i.set(e, t)
          return (0, s.AO)({ ...n, search: i.toString(), hash: t })
        },
        aM: o,
        hr: function (e) {
          return e.join("")
        },
        hz: i,
        s9: function (e, t, a) {
          let s = a.trim()
          if (0 === s.length) return []
          let n = o(s),
            r = s.toLocaleLowerCase(t.locale)
          return e
            .flatMap((e) => {
              let a = i(t, e.title),
                s = n(a),
                o =
                  null != e.description &&
                  i(t, e.description, e.descriptionSearchValues).toLocaleLowerCase(t.locale).includes(r),
                l = [...(e.options ?? []), ...(e.keywords ?? [])].some((e) => n(i(t, e)) > 0)
              return 0 !== s || o || l
                ? [
                    {
                      id: e.id,
                      label: a,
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
  QyE3(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      i = a("on57"),
      o = a("H5Qk"),
      r = a("Uokk"),
      l = a("RRpo"),
      d = a("ygO2"),
      c = a("PTWq"),
      u = a("Y6nA")
    let p = (0, o.YK)({
      appshots: { id: "settings.section.appshots", defaultMessage: "Appshots" },
      import: { id: "settings.section.import.v2", defaultMessage: "Import" },
      security: { id: "settings.section.security", defaultMessage: "Security and login" },
      "keyboard-shortcuts": { id: "settings.section.keyboard-shortcuts", defaultMessage: "Keyboard shortcuts" },
      "codex-micro": { id: "settings.section.codex-micro", defaultMessage: "Codex Micro" },
      "usage-code-review": { id: "settings.section.codeReview", defaultMessage: "Code review" },
      chronicle: { id: "settings.section.chronicle", defaultMessage: "Computer history" },
      usage: { id: "settings.section.usage", defaultMessage: "Usage & billing" },
      analytics: { id: "settings.section.analytics", defaultMessage: "Analytics" },
      "consumer-view": { id: "settings.section.consumerView", defaultMessage: "Consumer analytics (internal)" },
      debug: { id: "settings.section.debug", defaultMessage: "Debug" },
      "computer-use": { id: "computerUse.label", defaultMessage: "Computer use" },
      worktrees: { id: "settings.section.worktrees.v2", defaultMessage: "Worktrees" },
      gateways: { id: "settings.gateways.title", defaultMessage: "Model Providers & Gateways" },
      "hooks-settings": { id: "settings.section.hooks-settings", defaultMessage: "Hooks" },
      connections: { id: "settings.section.connections", defaultMessage: "Connections" },
      "plugins-settings": { id: "settings.section.plugins-settings", defaultMessage: "Plugins" },
    })
    a.d(
      t,
      {},
      {
        gl: function (e) {
          let t,
            a,
            i = (0, n.c)(7),
            { codexMicroDeviceModel: o, showChatGptDataControlsLabel: d, showUsageOnlyLabel: c, slug: p } = e,
            h = void 0 !== d && d,
            g = void 0 !== c && c
          if ("codex-micro" === p && "creator-micro-v2" === (void 0 === o ? null : o)) {
            let e
            return (
              i[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(r.A, { ...l.b.creatorMicro })), (i[0] = e))
                : (e = i[0]),
              e
            )
          }
          return (
            i[1] !== h || i[2] !== g || i[3] !== p
              ? ((t = (0, u.G)(p, g, h)), (i[1] = h), (i[2] = g), (i[3] = p), (i[4] = t))
              : (t = i[4]),
            i[5] !== t ? ((a = (0, s.jsx)(r.A, { ...t })), (i[5] = t), (i[6] = a)) : (a = i[6]),
            a
          )
        },
        s: function (e) {
          let t,
            a,
            i = (0, n.c)(8),
            { showChatGptDataControlsLabel: o, slug: l } = e
          if (
            void 0 !== o &&
            o &&
            ["browser-use", "data-controls", "debug", "keyboard-shortcuts", "security", "usage"].includes(l)
          ) {
            let e, t
            return (
              i[0] !== l ? ((e = (0, u.G)(l, !1, !0)), (i[0] = l), (i[1] = e)) : (e = i[1]),
              i[2] !== e ? ((t = (0, s.jsx)(r.A, { ...e })), (i[2] = e), (i[3] = t)) : (t = i[3]),
              t
            )
          }
          return (
            i[4] !== l ? ((t = p[l] ?? (0, u.G)(l)), (i[4] = l), (i[5] = t)) : (t = i[5]),
            i[6] !== t ? ((a = (0, s.jsx)(r.A, { ...t })), (i[6] = t), (i[7] = a)) : (a = i[7]),
            a
          )
        },
        vg: function (e) {
          let t,
            a,
            o,
            r,
            l,
            u,
            p,
            h,
            g,
            m,
            f,
            _,
            v,
            x,
            y = (0, n.c)(29)
          y[0] !== e
            ? (({
                children: a,
                className: o,
                contentClassName: r,
                chevronClassName: t,
                leadingVisual: l,
                color: p,
                size: h,
                ...u
              } = e),
              (y[0] = e),
              (y[1] = t),
              (y[2] = a),
              (y[3] = o),
              (y[4] = r),
              (y[5] = l),
              (y[6] = u),
              (y[7] = p),
              (y[8] = h))
            : ((t = y[1]), (a = y[2]), (o = y[3]), (r = y[4]), (l = y[5]), (u = y[6]), (p = y[7]), (h = y[8]))
          let w = void 0 === p ? "outline" : p,
            T = void 0 === h ? "toolbar" : h,
            S =
              "toolbar" === T &&
              (null != l ? "pe-3 ps-[calc((var(--spacing-token-button-composer)-var(--spacing)*5)/2-1px)]" : "px-3")
          return (
            y[9] !== o || y[10] !== S
              ? ((g = (0, i.A)("max-w-full justify-between", S, o)), (y[9] = o), (y[10] = S), (y[11] = g))
              : (g = y[11]),
            y[12] !== r
              ? ((m = (0, i.A)("flex min-w-0 flex-1 items-center gap-1.5", r)), (y[12] = r), (y[13] = m))
              : (m = y[13]),
            y[14] !== a || y[15] !== l || y[16] !== m
              ? ((f = (0, s.jsxs)("span", { className: m, children: [l, a] })),
                (y[14] = a),
                (y[15] = l),
                (y[16] = m),
                (y[17] = f))
              : (f = y[17]),
            y[18] !== t
              ? ((_ = (0, i.A)("icon-2xs shrink-0 text-tertiary", t)), (y[18] = t), (y[19] = _))
              : (_ = y[19]),
            y[20] !== _ ? ((v = (0, s.jsx)(c.A, { className: _ })), (y[20] = _), (y[21] = v)) : (v = y[21]),
            y[22] !== w || y[23] !== u || y[24] !== T || y[25] !== g || y[26] !== f || y[27] !== v
              ? ((x = (0, s.jsxs)(d.$, { color: w, size: T, className: g, ...u, children: [f, v] })),
                (y[22] = w),
                (y[23] = u),
                (y[24] = T),
                (y[25] = g),
                (y[26] = f),
                (y[27] = v),
                (y[28] = x))
              : (x = y[28]),
            x
          )
        },
      },
    )
  },
  dgpN(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "book-badge-pencil-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.808105, y: 1.474609, width: 12.09082, height: 13.577148 },
        visualBounds: { x: 2.808105, y: 1.474609, width: 12.09082, height: 13.577148 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.808105, y: 1.474609, width: 12.09082, height: 13.577148 },
        center: { x: 8.853515, y: 8.263183 },
        insets: { top: 1.474609, right: 1.101075, bottom: 0.948243, left: 2.808105 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.853515, y: 8.263183 }, foreground: { x: 8.853515, y: 8.263183 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.0625 8.425c0.65-0.65 1.7-0.6375 2.35 0.0125 0.65 0.65 0.65 1.7 0 2.35l-3.1875 3.225c-0.3625 0.3625-0.825 0.6125-1.325 0.725l-1.3875 0.3c-0.425 0.1-0.8125-0.2875-0.725-0.725l0.3125-1.3875c0.1125-0.5 0.3625-0.9625 0.725-1.325l3.2375-3.175zM13.6625 9.175c-0.2375-0.2375-0.625-0.2375-0.8625 0l-3.2375 3.175c-0.225 0.225-0.375 0.5-0.4375 0.8l-0.1625 0.7125 0.7125-0.1625c0.3-0.0625 0.5875-0.2125 0.8-0.4375l3.2-3.2125c0.2375-0.2375 0.2375-0.6375-0.0125-0.875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M12 1.475c0.6625 0 1.1875 0.5375 1.1875 1.1875v2.5375c0 0.2875-0.225 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-2.5375c0-0.075-0.0625-0.1375-0.1375-0.1375h-6.6625c-0.8125 0-1.475 0.6625-1.475 1.475v6.9875c0.2375-0.1125 0.5125-0.175 0.8-0.175l1.475-0.0125c0.2875 0 0.525 0.2375 0.525 0.525 0 0.3-0.2375 0.5375-0.525 0.5375h-1.475c-0.4375 0-0.8 0.3625-0.8 0.8 0 0.45 0.3625 0.8125 0.8 0.8125h0.8125c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.225 0.525-0.525 0.525h-0.8125c-1.025 0-1.85-0.8375-1.85-1.8625v-8.6625c0-1.4 1.125-2.525 2.525-2.525h6.6625z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { r: s })
  },
  SAYX(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "envelope-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 2.80835, width: 13.050781, height: 10.383789 },
        visualBounds: { x: 1.474609, y: 2.80835, width: 13.050781, height: 10.383789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.474609, y: 2.80835, width: 13.050781, height: 10.383789 },
        center: { x: 8, y: 8.000245 },
        insets: { top: 2.80835, right: 1.47461, bottom: 2.807861, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8.000245 }, foreground: { x: 8, y: 8.000245 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.1375 2.8125c1.3125 0 2.3875 1.0625 2.3875 2.3875v5.6c0 1.325-1.075 2.3875-2.3875 2.3875h-8.275c-1.3125 0-2.3875-1.0625-2.3875-2.3875v-5.6c0-1.325 1.075-2.3875 2.3875-2.3875h8.275zM9.075 9.2125c-0.6375 0.475-1.5 0.475-2.15 0.025l-4.4-3.05v4.6125c0 0.7375 0.6 1.3375 1.3375 1.3375h8.275c0.7375 0 1.3375-0.6 1.3375-1.3375v-4.8125l-4.4 3.225zM3.8625 3.8625c-0.6375 0-1.1875 0.45-1.3125 1.0625l4.9625 3.45c0.2875 0.2 0.6625 0.2 0.95-0.0125l4.7625-3.4875c0.0625-0.0375 0.125-0.075 0.1875-0.0875-0.175-0.5375-0.6875-0.925-1.275-0.925h-8.275z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { I: s })
  },
  lyoe(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "pin-location-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.7625 9.0625c1.025 0.2 1.925 0.5125 2.5875 0.9125 0.6375 0.3875 1.175 0.95 1.175 1.6875 0 0.525-0.275 0.9625-0.6375 1.3-0.375 0.3375-0.875 0.625-1.45 0.85-1.1625 0.45-2.7375 0.7125-4.4375 0.7125-1.7 0-3.275-0.2625-4.4375-0.7125-0.575-0.225-1.075-0.5125-1.45-0.85-0.3625-0.3375-0.6375-0.775-0.6375-1.3 0-0.7375 0.5375-1.3 1.175-1.6875 0.6625-0.4 1.5625-0.7125 2.5875-0.9125 0.275-0.0625 0.55 0.125 0.6125 0.4125 0.05 0.2875-0.1375 0.5625-0.4125 0.6125-0.95 0.1875-1.725 0.4625-2.2375 0.775-0.5375 0.3375-0.675 0.625-0.675 0.8 0 0.125 0.0625 0.3125 0.3 0.525 0.2375 0.225 0.6125 0.4375 1.125 0.6375 1.0125 0.4 2.4375 0.65 4.05 0.65 1.6125 0 3.0375-0.25 4.05-0.65 0.5125-0.2 0.8875-0.4125 1.125-0.6375 0.2375-0.2125 0.3-0.4 0.3-0.525 0-0.175-0.1375-0.4625-0.675-0.8-0.5125-0.3125-1.2875-0.5875-2.2375-0.775-0.275-0.05-0.4625-0.325-0.4125-0.6125 0.0625-0.2875 0.3375-0.475 0.6125-0.4125z" fill="currentColor"/> <path d="M8 1.475c1.4 0 2.525 1.125 2.525 2.525 0 1.2125-0.8625 2.225-2 2.475v4.8625c0 0.2875-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-4.8625c-1.1375-0.25-2-1.2625-2-2.475 0-1.4 1.125-2.525 2.525-2.525zM8 2.525c-0.8125 0-1.475 0.6625-1.475 1.475 0 0.8125 0.6625 1.475 1.475 1.475 0.8125 0 1.475-0.6625 1.475-1.475 0-0.8125-0.6625-1.475-1.475-1.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { U: s })
  },
}
//# sourceMappingURL=313967.69238c07cb.js.map
