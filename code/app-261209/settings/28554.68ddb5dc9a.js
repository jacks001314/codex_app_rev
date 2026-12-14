export const __rspack_esm_ids = [28554]
export const __webpack_modules__ = {
  E2yB(e, t, a) {
    let s =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
    function n(e, t) {
      return (
        t?.allowExternal === !0 ||
        (t?.allowExternal === !1 && t.verifiedDomains?.some((t) => t.toLowerCase() === e.toLowerCase()) === !0)
      )
    }
    a.d(
      t,
      {},
      {
        H8: function (e, t) {
          let a = e?.trim() ?? "",
            n = a.length > 0 && s.test(a)
          return { checkoutEmail: a, hasCheckoutEmail: n, defaultEmail: n ? "" : (t ?? "") }
        },
        Ub: n,
        WL: s,
        ob: function (e, t, a) {
          if (!e || !s.test(e) || !t || !["professional", "education", "government", "unknown"].includes(t)) return
          let r = e.slice(e.lastIndexOf("@") + 1).toLowerCase()
          return n(r, a) ? r : void 0
        },
      },
    )
  },
  r6FN(e, t, a) {
    var s,
      n,
      r,
      i,
      o,
      l =
        (((s = {}).CHATGPT_LOCATION_AUTHORIZATION_STATUS_UNSPECIFIED =
          "CHATGPT_LOCATION_AUTHORIZATION_STATUS_UNSPECIFIED"),
        (s.CHATGPT_LOCATION_AUTHORIZATION_STATUS_NOT_DETERMINED =
          "CHATGPT_LOCATION_AUTHORIZATION_STATUS_NOT_DETERMINED"),
        (s.CHATGPT_LOCATION_AUTHORIZATION_STATUS_RESTRICTED = "CHATGPT_LOCATION_AUTHORIZATION_STATUS_RESTRICTED"),
        (s.CHATGPT_LOCATION_AUTHORIZATION_STATUS_DENIED = "CHATGPT_LOCATION_AUTHORIZATION_STATUS_DENIED"),
        (s.CHATGPT_LOCATION_AUTHORIZATION_STATUS_AUTHORIZED_WHEN_IN_USE =
          "CHATGPT_LOCATION_AUTHORIZATION_STATUS_AUTHORIZED_WHEN_IN_USE"),
        (s.CHATGPT_LOCATION_AUTHORIZATION_STATUS_UNKNOWN = "CHATGPT_LOCATION_AUTHORIZATION_STATUS_UNKNOWN"),
        (s.UNRECOGNIZED = "UNRECOGNIZED"),
        s),
      c =
        (((n = {}).CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_UNSPECIFIED =
          "CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_UNSPECIFIED"),
        (n.CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_FULL_ACCURACY =
          "CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_FULL_ACCURACY"),
        (n.CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_REDUCED_ACCURACY =
          "CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_REDUCED_ACCURACY"),
        (n.CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_UNKNOWN = "CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_UNKNOWN"),
        (n.UNRECOGNIZED = "UNRECOGNIZED"),
        n),
      d =
        (((r = {}).CHATGPT_PRECISE_LOCATION_ENTRY_POINT_UNSPECIFIED =
          "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_UNSPECIFIED"),
        (r.CHATGPT_PRECISE_LOCATION_ENTRY_POINT_BANNER = "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_BANNER"),
        (r.CHATGPT_PRECISE_LOCATION_ENTRY_POINT_MESSAGE_FOOTER = "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_MESSAGE_FOOTER"),
        (r.CHATGPT_PRECISE_LOCATION_ENTRY_POINT_SETTINGS = "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_SETTINGS"),
        (r.CHATGPT_PRECISE_LOCATION_ENTRY_POINT_ASK_USER_LOCATION_WIDGET =
          "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_ASK_USER_LOCATION_WIDGET"),
        (r.CHATGPT_PRECISE_LOCATION_ENTRY_POINT_WEATHER_WIDGET = "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_WEATHER_WIDGET"),
        (r.CHATGPT_PRECISE_LOCATION_ENTRY_POINT_FULLSCREEN_MAP = "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_FULLSCREEN_MAP"),
        (r.UNRECOGNIZED = "UNRECOGNIZED"),
        r),
      u =
        (((i = {}).CHATGPT_LOCATION_PERMISSION_INTERACTION_UNSPECIFIED =
          "CHATGPT_LOCATION_PERMISSION_INTERACTION_UNSPECIFIED"),
        (i.CHATGPT_LOCATION_PERMISSION_INTERACTION_STATUS_ROW = "CHATGPT_LOCATION_PERMISSION_INTERACTION_STATUS_ROW"),
        (i.CHATGPT_LOCATION_PERMISSION_INTERACTION_CALL_TO_ACTION_BUTTON =
          "CHATGPT_LOCATION_PERMISSION_INTERACTION_CALL_TO_ACTION_BUTTON"),
        (i.UNRECOGNIZED = "UNRECOGNIZED"),
        i),
      h =
        (((o = {}).CHATGPT_PRECISE_LOCATION_FAILURE_REASON_UNSPECIFIED =
          "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_UNSPECIFIED"),
        (o.CHATGPT_PRECISE_LOCATION_FAILURE_REASON_PERMISSION_DENIED =
          "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_PERMISSION_DENIED"),
        (o.CHATGPT_PRECISE_LOCATION_FAILURE_REASON_POSITION_UNAVAILABLE =
          "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_POSITION_UNAVAILABLE"),
        (o.CHATGPT_PRECISE_LOCATION_FAILURE_REASON_TIMEOUT = "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_TIMEOUT"),
        (o.CHATGPT_PRECISE_LOCATION_FAILURE_REASON_GEOLOCATION_UNAVAILABLE =
          "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_GEOLOCATION_UNAVAILABLE"),
        (o.CHATGPT_PRECISE_LOCATION_FAILURE_REASON_FEATURE_DISABLED =
          "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_FEATURE_DISABLED"),
        (o.CHATGPT_PRECISE_LOCATION_FAILURE_REASON_UNKNOWN_ERROR =
          "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_UNKNOWN_ERROR"),
        (o.CHATGPT_PRECISE_LOCATION_FAILURE_REASON_APP_PROMPT_DECLINED =
          "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_APP_PROMPT_DECLINED"),
        (o.UNRECOGNIZED = "UNRECOGNIZED"),
        o)
    a.d(
      t,
      {},
      {
        A1: d,
        MB: u,
        Mu: { $type: "protobuf_analytics_events.v1.ChatgptLocationBannerShown" },
        Uj: { $type: "protobuf_analytics_events.v1.ChatgptPreciseLocationLocationSharingRequest" },
        YZ: { $type: "protobuf_analytics_events.v1.ChatgptLocationPermissionDeniedAlertDismissed" },
        _j: { $type: "protobuf_analytics_events.v1.ChatgptPreciseLocationLocationSharingFailed" },
        eq: { $type: "protobuf_analytics_events.v1.ChatgptLocationPermissionDeniedAlertShown" },
        iH: l,
        jQ: { $type: "protobuf_analytics_events.v1.ChatgptLocationFooterCTAShown" },
        nB: { $type: "protobuf_analytics_events.v1.ChatgptPreciseLocationLastTurnRegenerated" },
        oI: { $type: "protobuf_analytics_events.v1.ChatgptPreciseLocationLocationSharingSuccess" },
        xD: c,
        yW: h,
      },
    )
  },
  i1S8(e, t, a) {
    var s = a("ASxG"),
      n = a("hZax")
    let r = s.g1P(s.YjP(), s.L5J()),
      i = "1648954249"
    a.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            a = (0, n.XM)(e, i),
            o = a.get("suppress_ads", !1)
          if (!o || a.details.reason.startsWith("LocalOverride") || null == a.details.receivedAt) return o
          let l = e.dataAdapter.getDataSync(e.getContextHandle().user)
          if (null == l || l.receivedAt !== a.details.receivedAt) return o
          try {
            JSON.parse(l.data, (e, a) => {
              if ("" !== e) return a
              let n = r.safeParse(a)
              if (!n.success) return a
              let o = r.safeParse(n.data.layer_configs)
              if (!o.success) return a
              let l = r.safeParse(
                o.data[i] ??
                  o.data[
                    (function (e) {
                      let t = 0
                      for (let a = 0; a < e.length; a += 1) ((t = (t << 5) - t + e.charCodeAt(a)), (t &= t))
                      return String(t >>> 0)
                    })(i)
                  ],
              )
              if (!l.success) return a
              let c = r.safeParse(n.data.values),
                d = l.data.v,
                u =
                  "init-v2" === n.data.response_format && ("number" == typeof d || "string" == typeof d) && c.success
                    ? c.data[String(d)]
                    : l.data.value,
                h = s.Ikc({ suppress_ads: s.zMY() }).safeParse(u)
              return (h.success && (t = h.data.suppress_ads), {})
            })
          } catch {
            return o
          }
          return !1 !== t && o
        },
      },
    )
  },
  EmRE(e, t, a) {
    var s = a("fo2r")
    a("IdsJ")
    var n = a("OWtl"),
      r = a("OMIV"),
      i = a("O666")
    let o = (0, s.un)(
      n.u,
      ({ get: e }) =>
        !e(i.H$, { layer: "4107938382", parameter: "disable_precise_location" }) &&
        (e(r.JW, "1957563541") || e(i.H$, { layer: "4107938382", parameter: "enable_precise_location" })),
    )
    a.d(t, {}, { a: o })
  },
  VMa7(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      r = a("Uokk"),
      i = a("fUne"),
      o = a("mUDD")
    a.d(
      t,
      {},
      {
        ChatGptLocationPermissionDeniedDialog: function (e) {
          let t,
            a,
            l,
            c,
            d = (0, n.c)(6),
            { onClose: u } = e
          return (
            d[0] !== u
              ? ((t = (e) => {
                  e || u()
                }),
                (d[0] = u),
                (d[1] = t))
              : (t = d[1]),
            d[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, s.jsx)(i.L3, {
                  children: (0, s.jsx)(r.A, {
                    id: "chatgptConversations.preciseLocation.permissionDenied.title",
                    defaultMessage: "Turn on location access",
                  }),
                })),
                (d[2] = a))
              : (a = d[2]),
            d[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, s.jsx)(o.R4, {
                  children: (0, s.jsx)(o.OO, {
                    children: (0, s.jsx)(o.c7, {
                      className: "select-none",
                      title: a,
                      subtitle: (0, s.jsx)(i.rr, {
                        children: (0, s.jsx)(r.A, {
                          id: "chatgptConversations.preciseLocation.permissionDenied.description",
                          defaultMessage:
                            "Open your browser's site settings from the icon beside the address bar and set Location to Allow. Also allow location access for your browser or app in your device's privacy settings, then refresh the page.",
                        }),
                      }),
                    }),
                  }),
                })),
                (d[3] = l))
              : (l = d[3]),
            d[4] !== t
              ? ((c = (0, s.jsx)(i.lG, { open: !0, size: "compact", onOpenChange: t, children: l })),
                (d[4] = t),
                (d[5] = c))
              : (c = d[5]),
            c
          )
        },
      },
    )
  },
  OX9U(e, t, a) {
    var s = a("fo2r"),
      n = a("IdsJ"),
      r = a("OWtl")
    let i = (0, s.SZ)(
      r.u,
      () => void 0,
      ({ set: e }) => (0, n.Lk)(e),
    )
    a.d(t, {}, { d: i })
  },
  SZLI(e, t, a) {
    var s = a("r6FN"),
      n = a("SPnB"),
      r = a("X6Vn"),
      i = a("SGsN"),
      o = a("IdsJ"),
      l = a("g8Tk"),
      c = a("svjy"),
      d = a("yGJW"),
      u = a("OMIV"),
      h = a("Kwur"),
      g = a("g2p6"),
      p = a("ITxD")
    function m(e) {
      f("/settings/precise_location/not_now", e.get(g.Sk), e.get(n.o8))
    }
    function f(e, t, a) {
      let s = null == t ? void 0 : { "ChatGPT-Account-ID": t },
        n = null != t && null != a ? { accountId: t, userId: a } : void 0
      h.Request.safePost(e, { additionalHeaders: s, expectedIdentity: n }).catch(() => void 0)
    }
    a.d(
      t,
      {},
      {
        X: m,
        Z: async function (e, t, h = "CHATGPT_LOCATION_PERMISSION_INTERACTION_CALL_TO_ACTION_BUTTON") {
          let _, A
          ;(0, d.yy)(e, s.Uj, { entryPoint: t, interaction: h })
          let x = (0, o.ff)(),
            y = e.get(g.Sk),
            C = e.get(n.chatGptAuthenticatedUserId$),
            T = e.get(n.o8),
            I = e.get(n.PO),
            O = null == I.authMethod || I.authLoading ? null : await e.query.fetch(g.s6).catch(() => null),
            E = (null == I.authMethod || O?.preciseLocationAllowed === !0) && e.get(p.d).enabled
          if ((0, o.ff)() !== x) return !1
          E || (0, o.q0)()
          let v = E
              ? await navigator.permissions
                  ?.query({ name: "geolocation" })
                  .then((e) => e.state)
                  .catch(() => null)
              : null,
            k =
              O?.preciseLocationAllowed === !1
                ? "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_FEATURE_DISABLED"
                : "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_UNKNOWN_ERROR",
            N = () =>
              e.get(g.Sk) === y &&
              e.get(n.chatGptAuthenticatedUserId$) === C &&
              e.get(n.o8) === T &&
              e.get(p.d).enabled,
            w =
              E &&
              (await (0, l.U)(
                () => (0, o.ff)() === x && N(),
                !0,
                (e, t) => {
                  ;((_ = t), (A = e))
                },
                "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_SETTINGS" === t ? "settings" : "widget",
              ))
          return (
            w && f("/settings/precise_location/permission_granted", y, T),
            null != A &&
              N() &&
              ("not_now" === A && m(e),
              (k = (function (e) {
                switch (e) {
                  case "not_now":
                    return "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_APP_PROMPT_DECLINED"
                  case 1:
                    return "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_PERMISSION_DENIED"
                  case 2:
                    return "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_POSITION_UNAVAILABLE"
                  case 3:
                    return "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_TIMEOUT"
                  case "geolocation_unavailable":
                    return "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_GEOLOCATION_UNAVAILABLE"
                  default:
                    return "CHATGPT_PRECISE_LOCATION_FAILURE_REASON_UNKNOWN_ERROR"
                }
              })(A))),
            await (async function (e, t, n, o, l, h, g) {
              if (t) {
                ;((0, d.yy)(e, s.oI, {
                  entryPoint: n,
                  interaction: l,
                  authorizationStatus: "CHATGPT_LOCATION_AUTHORIZATION_STATUS_AUTHORIZED_WHEN_IN_USE",
                  accuracyAuthorization: "CHATGPT_LOCATION_ACCURACY_AUTHORIZATION_FULL_ACCURACY",
                }),
                  e
                    .get(i.Id)
                    .success(
                      e
                        .get(c.g)
                        .formatMessage({
                          id: "chatgptConversations.preciseLocation.enabled",
                          defaultMessage: "Precise location sharing enabled",
                          description: "Confirmation after ChatGPT receives the location requested by the user",
                        }),
                    ))
                return
              }
              if (((0, d.yy)(e, s._j, { entryPoint: n, interaction: l, failureReason: g }), "cancelled" === h)) return
              if (
                "denied" === o &&
                ((0, u.ie)(e, "392607222") ||
                  e.get(u.M9)?.getLayer("4107938382").get("enable_location_sharing_failed_modal", !1))
              ) {
                let { ChatGptLocationPermissionDeniedDialog: t } = await a.e(831203).then(() => a("VMa7"))
                ;(0, r.qf)(e, t)
                return
              }
              ;(0, d.yy)(e, s.eq, { entryPoint: n })
              let p = e
                .get(c.g)
                .formatMessage({
                  id: "chatgptConversations.preciseLocation.notEnabled",
                  defaultMessage: "Location not enabled",
                  description: "Feedback when ChatGPT cannot get the location requested by the user",
                })
              ;(2 === h
                ? (p = e
                    .get(c.g)
                    .formatMessage({
                      id: "chatgptConversations.preciseLocation.positionUnavailable",
                      defaultMessage:
                        "Your device couldn't determine your location. Check your device's location settings and try again.",
                      description:
                        "Location failure notification when the browser cannot obtain coordinates, which can happen even when permission is allowed",
                    }))
                : 3 === h &&
                  (p = e
                    .get(c.g)
                    .formatMessage({
                      id: "chatgptConversations.preciseLocation.positionTimeout",
                      defaultMessage: "Getting your location timed out. Try again.",
                      description:
                        "Location failure notification when the browser did not obtain coordinates before the request deadline; this does not mean permission was denied",
                    })),
                e.get(i.Id).info(p, {
                  primaryAction:
                    "denied" === o || 1 === h
                      ? {
                          label: e
                            .get(c.g)
                            .formatMessage({
                              id: "chatgptConversations.preciseLocation.howToEnable",
                              defaultMessage: "How to enable",
                              description:
                                "Action on the location failure notification that opens instructions for changing the browser's location permission",
                            }),
                          onClick: async () => {
                            let { ChatGptLocationPermissionDeniedDialog: t } = await a.e(831203).then(() => a("VMa7"))
                            ;(0, r.qf)(e, t)
                          },
                        }
                      : void 0,
                  onRemove: () => {
                    ;(0, d.yy)(e, s.YZ, { entryPoint: n })
                  },
                }))
            })(e, w, t, v, h, _, k),
            w
          )
        },
      },
    )
  },
  Qn5g(e, t, a) {
    var s = a("fo2r"),
      n = a("SPnB"),
      r = a("i1S8"),
      i = a("g2p6"),
      o = a("OWtl"),
      l = a("OMIV")
    let c = (0, s.SZ)(
        o.u,
        ({ get: e }) => {
          let t = e(l.M9)
          return null == t || (0, r.H)(t)
        },
        ({ get: e, set: t }) => {
          let a = e(l.M9)
          if (null == a) return
          let s = () => t((0, r.H)(a))
          return (a.on("values_updated", s), () => a.off("values_updated", s))
        },
      ),
      d = (0, s.un)(o.u, ({ get: e }) => !1),
      u = (0, s.un)(o.u, ({ get: e }) => {
        let t = e(i.Sk)
        return (
          !e(d) &&
          null != t &&
          t === e(n.chatGptAuthenticatedAccountId$) &&
          e(n.f4) &&
          !e(l.RS) &&
          e(l.JW, "665873859") &&
          !e(c)
        )
      })
    a.d(t, {}, { u: u })
  },
  bER6(e, t, a) {
    var s = a("fo2r"),
      n = a("H5Qk"),
      r = a("g2p6"),
      i = a("OWtl"),
      o = a("OMIV"),
      l = a("jBHQ"),
      c = a("O666"),
      d = a("Qn5g")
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
      h = (0, n.zR)({
        id: "settings.ads.deleteDataDescriptionTopics",
        defaultMessage: "Clear all ads history and topics data. This won't affect your chats.",
      }),
      g = {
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
          keywords: [h],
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
      p = (0, s.i1)(i.u, (e, { get: t }) => {
        let a = "search" === e ? t(r.s6, { enabled: !1 }).data : t(r.s6).data,
          s = "search" === e ? l.P : o.JW,
          n = t(s, "1613860123"),
          i = t(s, "1174206456"),
          d = t("search" === e ? c.md : c.$Q, "1648954249"),
          u =
            !i &&
            (d?.get("suppress_upsell", !1) !== !0 ||
              d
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
      m = (0, s.un)(i.u, ({ get: e }) => e(p, "panel")),
      f = (0, s.un)(i.u, ({ get: e }) => {
        if (!e(d.u)) return []
        let { hasSettings: t, optedOut: a, unavailable: s, showChangePlan: n } = e(p, "search")
        if (a) return [g.turnOn]
        let r = [g.history]
        return (t && (r.push(g.delete, g.personalize), s || r.push(g.topics), n && r.push(g.plan)), r)
      })
    a.d(t, {}, { N1: h, Um: m, Vb: g, rz: f })
  },
  Rf83(e, t, a) {
    var s = a("fo2r"),
      n = a("H5Qk"),
      r = a("SPnB"),
      i = a("CWeU"),
      o = a("OFP1"),
      l = a("YJm0"),
      c = a("Qs18"),
      d = a("g2p6"),
      u = a("njS5"),
      h = a("EmRE"),
      g = a("OAko"),
      p = a("OWtl"),
      m = a("OMIV"),
      f = a("jBHQ"),
      _ = a("UR81"),
      A = a("Qn5g"),
      x = a("bER6"),
      y = a("uvj6")
    let C = (0, n.YK)({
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
          title: C.marketingMeasurement,
          searchParams: { view: "marketing-privacy" },
          description: (0, n.zR)({
            id: "settings.chatGpt.marketingPrivacy.measurement.description",
            defaultMessage: "These cookies help us measure the effectiveness of our marketing campaigns.",
          }),
        },
        marketingPersonalization: {
          section: "data-controls",
          id: "data-controls-marketing-personalization",
          title: C.marketingPersonalization,
          searchParams: { view: "marketing-privacy" },
          description: (0, n.zR)({
            id: "settings.chatGpt.marketingPrivacy.personalization.description",
            defaultMessage:
              "This helps us personalize and measure OpenAI\u2019s own marketing on third-party platforms.",
          }),
        },
        location: { section: "data-controls", id: "data-controls-location", title: C.location },
        workNetwork: {
          section: "data-controls",
          id: "data-controls-work-network",
          title: C.workNetwork,
          description: C.workNetworkHelp,
        },
        workReset: {
          section: "data-controls",
          id: "data-controls-work-reset",
          title: C.workReset,
          description: C.workResetHelp,
        },
        importConversations: {
          section: "data-controls",
          id: "data-controls-import-conversations",
          title: C.importConversations,
          description: C.importConversationsHelp,
        },
        sharedLinks: {
          section: "data-controls",
          id: "data-controls-shared-links",
          title: C.sharedLinks,
          description: C.sharedLinksHelp,
        },
        training: { section: "data-controls", id: "data-controls-training", title: C.training },
        informationSharing: {
          section: "data-controls",
          id: "data-controls-information-sharing",
          title: C.informationSharing,
          description: C.informationSharingHelp,
        },
        archivedChats: {
          section: "data-controls",
          id: "data-controls-archived-chats",
          title: C.archivedChats,
          description: C.archivedChatsHelp,
        },
        archiveAll: {
          section: "data-controls",
          id: "data-controls-archive-all",
          title: C.archiveAll,
          description: C.archiveAllHelp,
        },
        deleteAll: {
          section: "data-controls",
          id: "data-controls-delete-all",
          title: C.deleteAll,
          description: C.deleteAllHelp,
        },
        exportData: {
          section: "data-controls",
          id: "data-controls-export",
          title: C.exportData,
          description: C.exportDataHelp,
        },
        ads: { section: "data-controls", id: "data-controls-ads", title: C.ads, description: C.adsHelp },
        marketing: {
          section: "data-controls",
          id: "data-controls-marketing",
          title: C.marketing,
          description: C.marketingHelp,
        },
      },
      I = (0, s.i1)(p.u, (e, { get: t }) => {
        let a = "search" === e ? f.P : m.JW
        return {
          ads: t(A.u),
          importConversations: !1,
          workNetwork: !0,
          informationSharing: t(a, "1850361504"),
          marketing: t(a, "3157804138"),
        }
      }),
      O = (0, s.un)(p.u, ({ get: e }) => e(I, "panel")),
      E = (0, s.i1)(p.u, (e, { get: t }) => {
        let { authenticatedAccountId: a, userId: s, authLoading: n } = t(i.PO),
          r = "search" === e ? t(g.LI, { enabled: !1 }) : t(g.LI),
          c = (0, g.F7)(r.data)
        if (n || null == c || c.id !== a)
          return { sharedLinksAccountId: null, exportData: (!!n || !!r.isPending) && null }
        let d = "workspace" === c.structure,
          u =
            "quorum" !== c.plan_type &&
            (!d ||
              ("search" === e ? t(l.t, c.id, { enabled: !1 }) : t(l.t, c.id)).data?.features?.includes(
                "workspace_share_links",
              ) === !0),
          h = !1
        if (!r.isError && null != s) {
          if ("workspace" !== c.structure) h = !0
          else if ((0, _.V$)(c.plan_type)) {
            let a = "search" === e ? t(o.Jk, c.id, { enabled: !1 }) : t(o.Jk, c.id)
            h = a.isPending
              ? null
              : !a.isError && a.data?.permissions?.includes("chatgpt.workspace.feature.data-export.access") === !0
          }
        }
        return { sharedLinksAccountId: u ? c.id : null, exportData: h }
      }),
      v = (0, s.un)(p.u, ({ get: e }) => e(E, "panel")),
      k = (0, s.un)(p.u, ({ get: e }) => {
        let t = e(u.Je)
        if (null == t || e(d.Sk) !== t.accountId) return null
        let a = (0, g.F7)(e(g.LI).data)
        return a?.id === t.accountId && "personal" === a.structure ? t : null
      }),
      N = (0, s.i1)(p.u, (e, { get: t }) => {
        if (!t("search" === e ? f.P : m.JW, "1625797156")) return null
        let a = t(r.kf),
          s = t(r.chatGptAuthenticatedAccountId$),
          n = t(r.o8)
        if ("loaded" !== a.status || null == s || null == n) return null
        if ("personal" === a.structure) return { accountId: s, userId: n }
        if ("workspace" !== a.structure) return null
        let i = "search" === e ? t(l.t, s, { enabled: !1 }) : t(l.t, s)
        return i.data?.features?.includes("flora") === !0 ? { accountId: s, userId: n } : null
      }),
      w = (0, s.un)(p.u, ({ get: e }) => e(N, "panel")),
      j = (0, s.un)(p.u, ({ get: e }) => {
        if (null == e(d.Sk)) return []
        let t = [T.training, T.archivedChats, T.archiveAll, T.deleteAll],
          a = e(k)
        if (null != a) {
          let s = e(y.nL, a, { enabled: !1 })
          s.isSuccess && !s.isFetching && null != s.data && t.push(y.k5)
        }
        let s = e(E, "search")
        ;(null != s.sharedLinksAccountId && t.push(T.sharedLinks), s.exportData && t.push(T.exportData))
        let n = e(I, "search")
        return (
          n.ads && t.push(T.ads, ...e(x.rz)),
          n.informationSharing && t.push(T.informationSharing),
          n.workNetwork && t.push(T.workNetwork),
          n.importConversations && t.push(T.importConversations),
          e(h.a) && t.push(T.location),
          null != e(N, "search") && t.push(T.workReset),
          n.marketing &&
            (t.push(T.marketing),
            e(c.nk, { enabled: !1 }).isError || t.push(T.marketingMeasurement, T.marketingPersonalization)),
          t
        )
      })
    a.d(t, {}, { AW: T, Hu: v, Nz: w, cP: O, ec: k, zS: j })
  },
  HJxS(e, t, a) {
    a.d(t, { ChatGptDataControlsSettings: () => ep })
    var s = a("alUj"),
      n = a("niyd"),
      r = a("IM1j"),
      i = a("Qj3r"),
      o = a("V6y6"),
      l = a("wBBm"),
      c = a("fo2r"),
      d = a("AApV"),
      u = a("VsZQ"),
      h = a("Uokk"),
      g = a("To5n"),
      p = a("TDcV"),
      m = a("TjTj"),
      f = a("SPnB"),
      _ = a("h6fL"),
      A = a("Kwur"),
      x = a("Kktf"),
      y = a("g2p6"),
      C = a("xEZJ"),
      T = a("QmkR"),
      I = a("OAko"),
      O = a("ygO2"),
      E = a("fUne"),
      v = a("mUDD"),
      k = a("ZtSy"),
      N = a("bVeK"),
      w = a("Bbed"),
      j = a("SGsN"),
      S = a("F0xz"),
      R = a("IdsJ"),
      b = a("GaA7"),
      P = a("OWtl"),
      L = a("jxU8"),
      G = a("pO0d"),
      M = a("BSnr"),
      U = a("AWNZ"),
      D = a("QyE3"),
      H = a("ZEx5"),
      q = a("czB9"),
      F = a("hZax"),
      z = a("Rf83"),
      W = a("wjw7")
    ;(a("QdUF"), a("X1mr"))
    var $ = a("VDGE"),
      Z = a("Sg0s")
    function B(e) {
      let t,
        r,
        i,
        g,
        p,
        m,
        f,
        A,
        x,
        y,
        C,
        T,
        I,
        k,
        N,
        w,
        S,
        R,
        b,
        L,
        G,
        M,
        U,
        D,
        H,
        q,
        F,
        z,
        B,
        Y,
        K,
        V,
        Q = (0, n.c)(87),
        { open: J, onOpenChange: X, reauthentication: ee } = e,
        et = (0, c.gh)(P.u),
        ea = (0, u.A)(),
        es = (0, _.As)(),
        en = (0, o.jE)(),
        er = (0, d.useRef)(null),
        ei = (0, d.useRef)(null),
        eo = (0, d.useRef)(null),
        el = (0, d.useRef)(null),
        ec = (0, d.useRef)(null),
        ed = (0, d.useRef)(null),
        [eu, eh] = (0, d.useState)(!1),
        [eg, ep] = (0, d.useState)(null)
      ;(Q[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => {
            er.current = null
          }),
          (r = []),
          (Q[0] = t),
          (Q[1] = r))
        : ((t = Q[0]), (r = Q[1])),
        (0, d.useEffect)(t, r),
        Q[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = async function (e) {
              return er.current === e
            }),
            (Q[2] = i))
          : (i = Q[2]))
      let em = i
      ;(Q[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = (e) =>
            (async function (e, t, a) {
              try {
                return (await (0, W.Rr)(e, t)) ? "requested" : "cancelled"
              } catch (e) {
                throw e
              }
            })(e, () => em(e), ei.current)),
          (Q[3] = g))
        : (g = Q[3]),
        Q[4] !== ea || Q[5] !== X || Q[6] !== et
          ? ((p = async (e, t) => {
              "requested" === e &&
                (await em(t)) &&
                ((er.current = null),
                X(!1),
                et
                  .get(j.Id)
                  .success(
                    ea.formatMessage({
                      id: "settings.chatGpt.dataControls.export.success",
                      defaultMessage: "Data export requested. You\u2019ll receive an email when it\u2019s ready.",
                    }),
                  ))
            }),
            (Q[4] = ea),
            (Q[5] = X),
            (Q[6] = et),
            (Q[7] = p))
          : (p = Q[7]),
        Q[8] !== ea || Q[9] !== et
          ? ((m = async (e, t) => {
              if (!(await em(t))) return
              ;(e instanceof $.fk && e.errorCode, (er.current = null))
              let a = (0, W.m$)(e, !1)
              et.get(j.Id).danger(ea.formatMessage(a), { errorAnalytics: { toastId: a.id } })
            }),
            (Q[8] = ea),
            (Q[9] = et),
            (Q[10] = m))
          : (m = Q[10]),
        Q[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (e, t, a) => {
              ;("reauthenticating" !== e && eo.current === a && (eo.current = null),
                el.current === a && (el.current = null))
            }),
            (Q[11] = f))
          : (f = Q[11]),
        Q[12] !== p || Q[13] !== m
          ? ((A = { retry: !1, mutationFn: g, onSuccess: p, onError: m, onSettled: f }),
            (Q[12] = p),
            (Q[13] = m),
            (Q[14] = A))
          : (A = Q[14]))
      let ef = (0, l.n)(A),
        e_ = "account-changed" === ee,
        eA = ef.isPending || "reauthenticating" === ef.data || ("verified" === ee && ef.isIdle && !eu)
      Q[15] !== ef
        ? ((x = function (e) {
            er.current === e && null == el.current && ((el.current = e), ef.mutate(e))
          }),
          (Q[15] = ef),
          (Q[16] = x))
        : (x = Q[16])
      let ex = x
      Q[17] !== es.accountId || Q[18] !== es.userId || Q[19] !== X || Q[20] !== ex
        ? ((y = () => {
            if (null == es.userId || null == es.accountId) return void eh(!0)
            if (null != er.current) return
            X(!0)
            let e = { userId: es.userId, accountId: es.accountId }
            ;((er.current = e), (ei.current = e), ex(e))
          }),
          (Q[17] = es.accountId),
          (Q[18] = es.userId),
          (Q[19] = X),
          (Q[20] = ex),
          (Q[21] = y))
        : (y = Q[21])
      let ey = (0, d.useEffectEvent)(y)
      ;(Q[22] !== J || Q[23] !== ee || Q[24] !== ey
        ? ((C = () => {
            if (!J || "verified" !== ee) return
            let e = !0
            return (
              queueMicrotask(() => {
                e && ey()
              }),
              () => {
                e = !1
              }
            )
          }),
          (Q[22] = J),
          (Q[23] = ee),
          (Q[24] = ey),
          (Q[25] = C))
        : (C = Q[25]),
        Q[26] !== J || Q[27] !== ee ? ((T = [J, ee]), (Q[26] = J), (Q[27] = ee), (Q[28] = T)) : (T = Q[28]),
        (0, d.useEffect)(C, T),
        Q[29] !== ef
          ? ((I = (e) => {
              e.persisted &&
                null != eo.current &&
                ((eo.current = null),
                (er.current = null),
                (el.current = null),
                ef.reset(),
                eh(!0),
                (async function () {
                  ;(await a.e(112190).then(() => a("aKGA"))).discardDataExportReauthentication()
                })())
            }),
            (Q[29] = ef),
            (Q[30] = I))
          : (I = Q[30]))
      let eC = (0, d.useEffectEvent)(I)
      ;(Q[31] !== eC
        ? ((k = () => {
            let e = (e) => eC(e)
            return (window.addEventListener("pageshow", e), () => window.removeEventListener("pageshow", e))
          }),
          (Q[31] = eC),
          (Q[32] = k))
        : (k = Q[32]),
        Q[33] === Symbol.for("react.memo_cache_sentinel") ? ((N = []), (Q[33] = N)) : (N = Q[33]),
        (0, d.useEffect)(k, N),
        Q[34] !== X
          ? ((w = function () {
              ;((er.current = null), ep(null), X(!1))
            }),
            (Q[34] = X),
            (Q[35] = w))
          : (w = Q[35]))
      let eT = w
      Q[36] !== eT || Q[37] !== eg || Q[38] !== ea || Q[39] !== en || Q[40] !== et || Q[41] !== ex
        ? ((S = async function (e) {
            if (null == eg || er.current !== eg || ec.current === eg) return
            ec.current = eg
            let t = !1
            try {
              ;(await em(eg)) &&
                (t = await (0, Z.W)({ accountId: eg.accountId, email: e, queryClient: en, userId: eg.userId }))
            } catch {}
            if (!(await em(eg))) {
              er.current === eg && eT()
              return
            }
            if ((ep(null), !t)) {
              ;((er.current = null),
                et
                  .get(j.Id)
                  .danger(
                    ea.formatMessage({
                      id: "settings.chatGpt.dataControls.export.emailRefreshError",
                      defaultMessage: "Email verified. Sign in again, then retry your data export.",
                    }),
                    { errorAnalytics: { toastId: "settings.chatGpt.dataControls.export.emailRefreshError" } },
                  ))
              return
            }
            ;((ed.current = eg), ex(eg))
          }),
          (Q[36] = eT),
          (Q[37] = eg),
          (Q[38] = ea),
          (Q[39] = en),
          (Q[40] = et),
          (Q[41] = ex),
          (Q[42] = S))
        : (S = Q[42])
      let eI = S,
        eO = J && null == eg
      return (
        Q[43] !== eT || Q[44] !== eA
          ? ((R = (e) => {
              e || eA || eT()
            }),
            (Q[43] = eT),
            (Q[44] = eA),
            (Q[45] = R))
          : (R = Q[45]),
        Q[46] !== e_ || Q[47] !== es.accountId || Q[48] !== es.userId || Q[49] !== eA || Q[50] !== ex
          ? ((b = (e) => {
              if ((e.preventDefault(), !eA && !e_ && null == el.current && null != es.userId && null != es.accountId)) {
                let e = { userId: es.userId, accountId: es.accountId }
                ;(eh(!1), (er.current = e), ex(e))
              }
            }),
            (Q[46] = e_),
            (Q[47] = es.accountId),
            (Q[48] = es.userId),
            (Q[49] = eA),
            (Q[50] = ex),
            (Q[51] = b))
          : (b = Q[51]),
        Q[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (0, s.jsx)(v.c7, {
              title: (0, s.jsx)(E.L3, {
                children: (0, s.jsx)(h.A, {
                  id: "settings.chatGpt.dataControls.export.dialog.title",
                  defaultMessage: "Request data export?",
                }),
              }),
            })),
            (Q[52] = L))
          : (L = Q[52]),
        Q[53] === Symbol.for("react.memo_cache_sentinel")
          ? ((G = (0, s.jsx)(E.rr, {
              asChild: !0,
              children: (0, s.jsxs)("ul", {
                className: "flex list-disc flex-col gap-1 ps-5 text-sm text-secondary",
                children: [
                  (0, s.jsx)("li", {
                    children: (0, s.jsx)(h.A, {
                      id: "settings.chatGpt.dataControls.export.dialog.contents",
                      defaultMessage: "Your account details and chats will be included.",
                    }),
                  }),
                  (0, s.jsx)("li", {
                    children: (0, s.jsx)(h.A, {
                      id: "settings.chatGpt.dataControls.export.dialog.delivery",
                      defaultMessage: "We\u2019ll email a download link to your registered address.",
                    }),
                  }),
                  (0, s.jsx)("li", {
                    children: (0, s.jsx)(h.A, {
                      id: "settings.chatGpt.dataControls.export.dialog.expiration",
                      defaultMessage: "The download link expires after 24 hours.",
                    }),
                  }),
                  (0, s.jsx)("li", {
                    children: (0, s.jsx)(h.A, {
                      id: "settings.chatGpt.dataControls.export.dialog.processing",
                      defaultMessage: "Processing may take some time.",
                    }),
                  }),
                ],
              }),
            })),
            (Q[53] = G))
          : (G = Q[53]),
        Q[54] !== e_
          ? ((M = e_
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(h.A, {
                    id: "settings.chatGpt.dataControls.export.verificationAccountChanged",
                    defaultMessage:
                      "Your export hasn\u2019t started. Switch back to the original account or workspace and request the export again in Data controls.",
                  }),
                })
              : null),
            (Q[54] = e_),
            (Q[55] = M))
          : (M = Q[55]),
        Q[56] !== e_ || Q[57] !== ee || Q[58] !== eu
          ? ((U =
              !e_ && ("interrupted" === ee || eu)
                ? (0, s.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(h.A, { ...W.vG }),
                  })
                : null),
            (Q[56] = e_),
            (Q[57] = ee),
            (Q[58] = eu),
            (Q[59] = U))
          : (U = Q[59]),
        Q[60] !== M || Q[61] !== U
          ? ((D = (0, s.jsxs)(v.OO, { children: [G, M, U] })), (Q[60] = M), (Q[61] = U), (Q[62] = D))
          : (D = Q[62]),
        Q[63] === Symbol.for("react.memo_cache_sentinel")
          ? ((H = (0, s.jsx)(h.A, { id: "common.cancel", defaultMessage: "Cancel" })), (Q[63] = H))
          : (H = Q[63]),
        Q[64] !== eT || Q[65] !== eA
          ? ((q = (0, s.jsx)(O.$, { color: "secondary", disabled: eA, type: "button", onClick: eT, children: H })),
            (Q[64] = eT),
            (Q[65] = eA),
            (Q[66] = q))
          : (q = Q[66]),
        Q[67] !== e_ || Q[68] !== eA
          ? ((F = e_
              ? null
              : (0, s.jsx)(O.$, {
                  loading: eA,
                  type: "submit",
                  children: (0, s.jsx)(h.A, {
                    id: "settings.chatGpt.dataControls.export.dialog.confirm",
                    defaultMessage: "Confirm export",
                  }),
                })),
            (Q[67] = e_),
            (Q[68] = eA),
            (Q[69] = F))
          : (F = Q[69]),
        Q[70] !== q || Q[71] !== F
          ? ((z = (0, s.jsx)(v.OO, { children: (0, s.jsxs)(v.Es, { children: [q, F] }) })),
            (Q[70] = q),
            (Q[71] = F),
            (Q[72] = z))
          : (z = Q[72]),
        Q[73] !== b || Q[74] !== D || Q[75] !== z
          ? ((B = (0, s.jsxs)(v.R4, { as: "form", onSubmit: b, children: [L, D, z] })),
            (Q[73] = b),
            (Q[74] = D),
            (Q[75] = z),
            (Q[76] = B))
          : (B = Q[76]),
        Q[77] !== eO || Q[78] !== R || Q[79] !== B
          ? ((Y = (0, s.jsx)(E.lG, { open: eO, onOpenChange: R, children: B })),
            (Q[77] = eO),
            (Q[78] = R),
            (Q[79] = B),
            (Q[80] = Y))
          : (Y = Q[80]),
        Q[81] !== eI || Q[82] !== eg ? ((K = null), (Q[81] = eI), (Q[82] = eg), (Q[83] = K)) : (K = Q[83]),
        Q[84] !== Y || Q[85] !== K
          ? ((V = (0, s.jsxs)(s.Fragment, { children: [Y, K] })), (Q[84] = Y), (Q[85] = K), (Q[86] = V))
          : (V = Q[86]),
        V
      )
    }
    a("PkPC")
    var Y = a("uvj6")
    function K(e) {
      let t,
        a,
        r,
        c,
        d,
        u,
        g,
        p = (0, n.c)(26),
        { identity: m, onSaveError: f } = e,
        _ = (0, o.jE)(),
        x = (0, Y.cO)(m),
        { queryKey: y } = x,
        { data: C, isError: T, isFetching: I, isFetchedAfterMount: E, refetch: v } = (0, i.I)(x),
        k = JSON.stringify(y)
      ;(p[0] !== k ? ((t = { id: k }), (p[0] = k), (p[1] = t)) : (t = p[1]),
        p[2] !== m
          ? ((a = async (e) => {
              let t = await A.Request.safePatch(Y.qk, { ...(0, Y.LX)(m), requestBody: { enabled: e } })
              if (t.enabled !== e) throw Error("Daybreak safety training preference was not saved")
              return t
            }),
            (p[2] = m),
            (p[3] = a))
          : (a = p[3]),
        p[4] !== _ || p[5] !== y
          ? ((r = async (e) => {
              ;(await _.cancelQueries({ queryKey: y, exact: !0 }), _.setQueryData(y, e))
            }),
            (c = () => _.invalidateQueries({ queryKey: y, exact: !0 })),
            (p[4] = _),
            (p[5] = y),
            (p[6] = r),
            (p[7] = c))
          : ((r = p[6]), (c = p[7])),
        p[8] !== t || p[9] !== a || p[10] !== r || p[11] !== c
          ? ((d = { scope: t, mutationFn: a, onSuccess: r, onError: c }),
            (p[8] = t),
            (p[9] = a),
            (p[10] = r),
            (p[11] = c),
            (p[12] = d))
          : (d = p[12]))
      let N = (0, l.n)(d)
      if (T) {
        let e, t, a, n
        return (
          p[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("span", {
                role: "alert",
                children: (0, s.jsx)(h.A, {
                  id: "settings.chatGpt.dataControls.loadError",
                  defaultMessage: "Couldn\u2019t load all data controls",
                }),
              })),
              (p[13] = e))
            : (e = p[13]),
          p[14] !== v ? ((t = () => void v()), (p[14] = v), (p[15] = t)) : (t = p[15]),
          p[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(h.A, { id: "common.retry", defaultMessage: "Retry" })), (p[16] = a))
            : (a = p[16]),
          p[17] !== I || p[18] !== t
            ? ((n = (0, s.jsx)(U.ic, {
                label: e,
                control: (0, s.jsx)(O.$, { color: "secondary", size: "toolbar", loading: I, onClick: t, children: a }),
              })),
              (p[17] = I),
              (p[18] = t),
              (p[19] = n))
            : (n = p[19]),
          n
        )
      }
      return E && null != C
        ? (p[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (0, s.jsx)(h.A, { ...Y.k5.description, values: { link: V } })), (p[20] = u))
            : (u = p[20]),
          p[21] !== C.enabled || p[22] !== I || p[23] !== f || p[24] !== N
            ? ((g = (0, s.jsx)(G.GC, {
                entry: Y.k5,
                description: u,
                control: (e) =>
                  (0, s.jsx)(S.l, {
                    ...e,
                    checked: C.enabled,
                    disabled: I || N.isPending,
                    onChange: (e) => N.mutate(e, { onError: f }),
                  }),
              })),
              (p[21] = C.enabled),
              (p[22] = I),
              (p[23] = f),
              (p[24] = N),
              (p[25] = g))
            : (g = p[25]),
          g)
        : null
    }
    function V(e) {
      return (0, s.jsx)(k.G, {
        href: "https://help.openai.com/articles/7730893-data-controls-in-chatgpt",
        initiator: "external_link",
        underline: "always",
        children: e,
      })
    }
    var Q = a("Y5dp"),
      J = a("meUz"),
      X = a("Qs18"),
      ee = a("KtYA"),
      et = a("rSJp"),
      ea = a("HOLv")
    function es(e) {
      let t,
        a,
        r,
        i,
        o,
        d,
        g,
        p,
        m,
        _,
        x,
        C = (0, n.c)(29),
        { onBack: T } = e,
        I = (0, c.gh)(P.u),
        E = (0, u.A)(),
        v = (0, F.Zj)("500337272"),
        { data: k, isError: N, isFetching: w, isLoading: R, refetch: b } = (0, c.Ul)(X.nk)
      ;(C[0] !== v || C[1] !== I
        ? ((t = async (e) => {
            let { key: t, value: a } = e,
              s = I.get(y.Sk),
              n = I.get(f.chatGptAuthenticatedUserId$)
            if (null == s || null == n) return
            let r = I.query.snapshot(X.nk),
              i = (0, et.LF)(v) ? { analytics: !1, marketing: !1, personalization: !1 } : { [t]: a },
              o = (0, ee.D)(I, i, !0),
              l = !0,
              c = I.watch((e) => {
                let { get: t } = e
                ;(s !== t(y.Sk) || n !== t(f.chatGptAuthenticatedUserId$)) && (l = !1)
              }),
              d = () => {
                if (!l) return !1
                let e = o.getCurrentUpdate()
                if (0 === Object.keys(e).length) return !1
                let t = (0, et.LF)(v)
                return (
                  r.setData((a) =>
                    null == a
                      ? a
                      : {
                          ...a,
                          ...(t ? { analytics: !1, marketing: !1, personalization: !1 } : e),
                          isConsentRequired: t || a.isConsentRequired,
                        },
                  ),
                  !0
                )
              }
            return r
              .cancel()
              .then(async () => {
                if (!d()) return
                let e = async () => {
                  ;(await r.cancel(), d())
                }
                return A.Request.safePost("/user_granular_consent", {
                  requestBody: { granular_consent: i },
                  additionalHeaders: { "ChatGPT-Account-ID": s, [J.zBc]: s },
                  expectedIdentity: { userId: n, accountId: s },
                }).then(e, async (t) => {
                  throw (await e(), t)
                })
              })
              .finally(() => {
                ;(c(), o.finish())
              })
          }),
          (C[0] = v),
          (C[1] = I),
          (C[2] = t))
        : (t = C[2]),
        C[3] !== E || C[4] !== I
          ? ((a = () => {
              I.get(j.Id).danger(
                E.formatMessage({
                  id: "settings.chatGpt.marketingPrivacy.updateError",
                  defaultMessage: "Couldn\u2019t update marketing privacy settings",
                }),
                { errorAnalytics: { toastId: "settings.chatGpt.marketingPrivacy.updateError" } },
              )
            }),
            (C[3] = E),
            (C[4] = I),
            (C[5] = a))
          : (a = C[5]),
        C[6] !== t || C[7] !== a
          ? ((r = { mutationFn: t, onError: a }), (C[6] = t), (C[7] = a), (C[8] = r))
          : (r = C[8]))
      let D = (0, l.n)(r),
        q = !(k?.isConsentRequired ?? !0)
      ;(C[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (0, s.jsx)(h.A, {
            id: "settings.marketingPrivacy.overview",
            defaultMessage: "Choose how your data can be used for marketing",
          })),
          (o = (0, s.jsx)(h.A, { id: "settings.chatGpt.marketingPrivacy.title", defaultMessage: "Marketing privacy" })),
          (C[9] = i),
          (C[10] = o))
        : ((i = C[9]), (o = C[10])),
        C[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(ea.I, { className: "rtl:rotate-180", asset: Q.x })),
            (g = (0, s.jsx)(h.A, { id: "settings.chatGpt.marketingPrivacy.back", defaultMessage: "Back" })),
            (C[11] = d),
            (C[12] = g))
          : ((d = C[11]), (g = C[12])),
        C[13] !== T
          ? ((p = (0, s.jsxs)(O.$, { color: "ghostActive", size: "toolbar", onClick: T, children: [d, g] })),
            (C[13] = T),
            (C[14] = p))
          : (p = C[14]))
      let W = R || void 0
      return (
        C[15] !== k || C[16] !== q || C[17] !== E || C[18] !== N || C[19] !== w || C[20] !== b || C[21] !== D
          ? ((m = N
              ? (0, s.jsx)(U.ic, {
                  label: (0, s.jsx)(h.A, {
                    id: "settings.chatGpt.marketingPrivacy.loadError",
                    defaultMessage: "Couldn\u2019t load marketing privacy settings",
                  }),
                  control: (0, s.jsx)(O.$, {
                    color: "secondary",
                    loading: w,
                    size: "toolbar",
                    onClick: () => void b(),
                    children: (0, s.jsx)(h.A, { id: "common.retry", defaultMessage: "Retry" }),
                  }),
                })
              : (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(G.GC, {
                      entry: z.AW.marketingMeasurement,
                      control: (0, s.jsx)(S.l, {
                        ariaLabel: E.formatMessage({
                          id: "settings.chatGpt.marketingPrivacy.measurement.ariaLabel",
                          defaultMessage: "Allow marketing measurement",
                        }),
                        checked: k?.marketing ?? q,
                        disabled: null == k || D.isPending,
                        onChange: (e) => D.mutate({ key: "marketing", value: e }),
                      }),
                    }),
                    (0, s.jsx)(G.GC, {
                      entry: z.AW.marketingPersonalization,
                      control: (0, s.jsx)(S.l, {
                        ariaLabel: E.formatMessage({
                          id: "settings.chatGpt.marketingPrivacy.personalization.ariaLabel",
                          defaultMessage: "Allow personalized marketing",
                        }),
                        checked: k?.personalization ?? q,
                        disabled: null == k || D.isPending,
                        onChange: (e) => D.mutate({ key: "personalization", value: e }),
                      }),
                    }),
                  ],
                })),
            (C[15] = k),
            (C[16] = q),
            (C[17] = E),
            (C[18] = N),
            (C[19] = w),
            (C[20] = b),
            (C[21] = D),
            (C[22] = m))
          : (m = C[22]),
        C[23] !== m || C[24] !== W
          ? ((_ = (0, s.jsx)(M.X, {
              children: (0, s.jsx)(M.X.Content, { children: (0, s.jsx)(H.t, { "aria-busy": W, children: m }) }),
            })),
            (C[23] = m),
            (C[24] = W),
            (C[25] = _))
          : (_ = C[25]),
        C[26] !== _ || C[27] !== p
          ? ((x = (0, s.jsx)(L.P, { overview: i, title: o, backSlot: p, children: _ })),
            (C[26] = _),
            (C[27] = p),
            (C[28] = x))
          : (x = C[28]),
        x
      )
    }
    a("OMIV")
    var en = a("oBFw"),
      er = a("sPCu"),
      ei = a("MM0V")
    function eo() {
      let e,
        t = (0, n.c)(2),
        { workNetwork: a } = (0, c.Ul)(z.cP)
      return (t[0] !== a ? ((e = a ? (0, s.jsx)(el, {}) : null), (t[0] = a), (t[1] = e)) : (e = t[1]), e)
    }
    function el() {
      let e,
        t,
        a,
        r,
        i,
        o = (0, n.c)(16),
        l = (0, u.A)(),
        { data: d, isError: g, refetch: p } = (0, c.Ul)(y.s6),
        { mutate: m, isPending: f, error: _ } = (0, c.Ul)(y.wQ),
        A = d?.enableFloraNetworkAccess === !0,
        x = null == d || g || f || d.amphoraLocks?.enable_flora_network_access === !0
      return (
        o[0] !== m ? ((e = (e) => m(e)), (o[0] = m), (o[1] = e)) : (e = o[1]),
        o[2] !== l
          ? ((t = l.formatMessage({
              id: "settings.chatGpt.dataControls.networkAccess.ariaLabel",
              defaultMessage: "Allow Work network access",
            })),
            (o[2] = l),
            (o[3] = t))
          : (t = o[3]),
        o[4] !== A || o[5] !== x || o[6] !== e || o[7] !== t
          ? ((a = (0, s.jsx)(G.GC, {
              entry: z.AW.workNetwork,
              control: (0, s.jsx)(S.l, { checked: A, disabled: x, onChange: e, ariaLabel: t }),
            })),
            (o[4] = A),
            (o[5] = x),
            (o[6] = e),
            (o[7] = t),
            (o[8] = a))
          : (a = o[8]),
        o[9] !== _ || o[10] !== g || o[11] !== p
          ? ((r =
              g || null != _
                ? (0, s.jsx)(ei.l, {
                    type: "error",
                    role: "alert",
                    content: (0, s.jsx)(h.A, {
                      id: "settings.chatGpt.networkAccess.error",
                      defaultMessage: "Could not load or save Work network access. Reload and try again",
                    }),
                    primaryCtaText: (0, s.jsx)(h.A, {
                      id: "settings.chatGpt.networkAccess.reload",
                      defaultMessage: "Reload",
                    }),
                    onPrimaryCtaClick: () => {
                      p()
                    },
                  })
                : null),
            (o[9] = _),
            (o[10] = g),
            (o[11] = p),
            (o[12] = r))
          : (r = o[12]),
        o[13] !== a || o[14] !== r
          ? ((i = (0, s.jsxs)(s.Fragment, { children: [a, r] })), (o[13] = a), (o[14] = r), (o[15] = i))
          : (i = o[15]),
        i
      )
    }
    function ec(e) {
      let t,
        a,
        r,
        i,
        o,
        d,
        g,
        p,
        m,
        f,
        _,
        x,
        y,
        C = (0, n.c)(37),
        { accountId: T, userId: I, open: k, onOpenChange: N, triggerContent: w } = e,
        S = (0, c.gh)(P.u),
        R = (0, u.A)()
      C[0] !== T || C[1] !== I
        ? ((t = {
            mutationFn: () =>
              (async function ({ accountId: e, userId: t }) {
                await A.Request.safePost("/flora/workspace/reset", {
                  expectedIdentity: { accountId: e, userId: t },
                  additionalHeaders: { "ChatGPT-Account-ID": e, [J.zBc]: e },
                  retry: !1,
                })
              })({ accountId: T, userId: I }),
            retry: !1,
          }),
          (C[0] = T),
          (C[1] = I),
          (C[2] = t))
        : (t = C[2])
      let { mutate: b, isPending: L } = (0, l.n)(t)
      C[3] !== L || C[4] !== N
        ? ((a = (e) => {
            L || N(e)
          }),
          (C[3] = L),
          (C[4] = N),
          (C[5] = a))
        : (a = C[5])
      let G = !L
      return (
        C[6] !== R || C[7] !== L || C[8] !== b || C[9] !== N || C[10] !== S
          ? ((r = (e) => {
              ;(e.preventDefault(),
                L ||
                  b(void 0, {
                    onSuccess: () => {
                      ;(N(!1),
                        S.get(j.Id).success(
                          R.formatMessage({
                            id: "chatgpt.settings.data_controls.work_reset.toast.success",
                            defaultMessage: "Work reset",
                          }),
                        ))
                    },
                    onError: (e) => {
                      S.get(j.Id).danger(
                        R.formatMessage({
                          id: "chatgpt.settings.data_controls.work_reset.toast.error",
                          defaultMessage: "Failed to reset Work",
                        }),
                        {
                          description: e.message,
                          errorAnalytics: { toastId: "chatgpt.settings.data_controls.work_reset.toast.error" },
                        },
                      )
                    },
                  }))
            }),
            (C[6] = R),
            (C[7] = L),
            (C[8] = b),
            (C[9] = N),
            (C[10] = S),
            (C[11] = r))
          : (r = C[11]),
        C[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)(E.L3, {
              children: (0, s.jsx)(h.A, {
                id: "chatgpt.settings.data_controls.work_reset.modal.title",
                defaultMessage: "Reset ChatGPT Work?",
              }),
            })),
            (C[12] = i))
          : (i = C[12]),
        C[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(v.OO, {
              children: (0, s.jsx)(v.c7, {
                title: i,
                subtitle: (0, s.jsx)(E.rr, {
                  children: (0, s.jsx)(h.A, {
                    id: "chatgpt.settings.data_controls.work_reset.modal.description",
                    defaultMessage:
                      "This will delete files and other local data in your current work environment. Files saved to your Library will remain. A fresh environment will be created the next time you start working.",
                  }),
                }),
              }),
            })),
            (C[13] = o))
          : (o = C[13]),
        C[14] !== N ? ((d = () => N(!1)), (C[14] = N), (C[15] = d)) : (d = C[15]),
        C[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, s.jsx)(h.A, {
              id: "chatgpt.settings.data_controls.work_reset.modal.button.cancel",
              defaultMessage: "Cancel",
            })),
            (C[16] = g))
          : (g = C[16]),
        C[17] !== L || C[18] !== d
          ? ((p = (0, s.jsx)(O.$, { color: "secondary", disabled: L, type: "button", onClick: d, children: g })),
            (C[17] = L),
            (C[18] = d),
            (C[19] = p))
          : (p = C[19]),
        C[20] !== L
          ? ((m = L
              ? (0, s.jsx)(h.A, {
                  id: "chatgpt.settings.data_controls.work_reset.modal.button.pending",
                  defaultMessage: "Resetting\u2026",
                })
              : (0, s.jsx)(h.A, {
                  id: "chatgpt.settings.data_controls.work_reset.modal.button.confirm",
                  defaultMessage: "Reset",
                })),
            (C[20] = L),
            (C[21] = m))
          : (m = C[21]),
        C[22] !== L || C[23] !== m
          ? ((f = (0, s.jsx)(O.$, { color: "danger", loading: L, type: "submit", children: m })),
            (C[22] = L),
            (C[23] = m),
            (C[24] = f))
          : (f = C[24]),
        C[25] !== f || C[26] !== p
          ? ((_ = (0, s.jsx)(v.OO, { children: (0, s.jsxs)(v.Es, { children: [p, f] }) })),
            (C[25] = f),
            (C[26] = p),
            (C[27] = _))
          : (_ = C[27]),
        C[28] !== _ || C[29] !== r
          ? ((x = (0, s.jsxs)(v.R4, { as: "form", className: "select-none", onSubmit: r, children: [o, _] })),
            (C[28] = _),
            (C[29] = r),
            (C[30] = x))
          : (x = C[30]),
        C[31] !== k || C[32] !== x || C[33] !== a || C[34] !== G || C[35] !== w
          ? ((y = (0, s.jsx)(E.lG, {
              open: k,
              triggerContent: w,
              onOpenChange: a,
              showDialogClose: G,
              size: "compact",
              children: x,
            })),
            (C[31] = k),
            (C[32] = x),
            (C[33] = a),
            (C[34] = G),
            (C[35] = w),
            (C[36] = y))
          : (y = C[36]),
        y
      )
    }
    function ed() {
      let e,
        t = (0, n.c)(4),
        a = (0, c.Ul)(z.Nz)
      if (null == a) return null
      let { accountId: r, userId: i } = a,
        o = `${i}:${r}`
      return (
        t[0] !== r || t[1] !== o || t[2] !== i
          ? ((e = (0, s.jsx)(eu, { accountId: r, userId: i }, o)), (t[0] = r), (t[1] = o), (t[2] = i), (t[3] = e))
          : (e = t[3]),
        e
      )
    }
    function eu(e) {
      let t,
        a = (0, n.c)(4),
        { accountId: r, userId: i } = e,
        [o, l] = (0, d.useState)(!1)
      return (
        a[0] !== r || a[1] !== o || a[2] !== i
          ? ((t = (0, s.jsx)(G.GC, {
              className: "select-none",
              entry: z.AW.workReset,
              control: (e) =>
                (0, s.jsx)(ec, {
                  accountId: r,
                  userId: i,
                  open: o,
                  onOpenChange: l,
                  triggerContent: (0, s.jsx)(O.$, {
                    ...e,
                    color: "danger",
                    size: "toolbar",
                    children: (0, s.jsx)(h.A, {
                      id: "chatgpt.settings.data_controls.work_reset.row.button.label",
                      defaultMessage: "Reset",
                    }),
                  }),
                }),
            })),
            (a[0] = r),
            (a[1] = o),
            (a[2] = i),
            (a[3] = t))
          : (t = a[3]),
        t
      )
    }
    let eh = (0, w._)(async () => (await a.e(336624).then(() => a("PTJJ"))).AdsControlsSettings),
      eg = (0, w._)(async () => (await a.e(642456).then(() => a("ylb7"))).InformationSharingSettings)
    function ep() {
      let e,
        t,
        r,
        k,
        w,
        $,
        Z,
        Y,
        V,
        Q,
        J,
        X,
        ee,
        et,
        ea,
        ei,
        el,
        ec,
        eu,
        ep,
        ex,
        ey,
        eC,
        eT,
        eI,
        eO,
        eE,
        ev,
        ek,
        eN,
        ew,
        ej,
        eS,
        eR,
        eb,
        eP,
        eL,
        eG,
        eM,
        eU,
        eD,
        eH,
        eq,
        eF,
        ez,
        eW,
        e$,
        eZ,
        eB,
        eY,
        eK = (0, n.c)(173),
        eV = (0, c.gh)(P.u),
        eQ = (0, u.A)(),
        { userId: eJ, accountId: eX, isLoading: e0 } = (0, _.As)(),
        { data: e1, isError: e2, isFetching: e3 } = (0, c.Ul)(y.s6),
        { ads: e5, informationSharing: e4, marketing: e6 } = (0, c.Ul)(z.cP),
        e7 = (0, c.Ul)(y.Sk)
      eK[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = { preview: !1 }), (eK[0] = e)) : (e = eK[0])
      let { data: e8 } = (0, I.YL)(void 0, e),
        e9 = (0, c.Ul)(z.ec),
        te = e8?.structure === "workspace",
        tt = (0, F.Zj)("2502526155")
      eK[1] !== eX || eK[2] !== eJ
        ? ((t = ["training-disclosure-verified-access", eX, eJ]), (eK[1] = eX), (eK[2] = eJ), (eK[3] = t))
        : (t = eK[3])
      let ta = tt && null != eJ && null != eX && e8?.id === eX
      ;(eK[4] !== eX || eK[5] !== eJ
        ? ((r = (e) => {
            let { signal: t } = e
            return A.Request.safeGet("/accounts/verified_access", {
              signal: t,
              additionalHeaders: null == eX ? void 0 : { "ChatGPT-Account-ID": eX },
              expectedIdentity: null == eX || null == eJ ? void 0 : { accountId: eX, userId: eJ },
            })
          }),
          (eK[4] = eX),
          (eK[5] = eJ),
          (eK[6] = r))
        : (r = eK[6]),
        eK[7] !== t || eK[8] !== ta || eK[9] !== r
          ? ((k = { queryKey: t, enabled: ta, queryFn: r, staleTime: 6e4 }),
            (eK[7] = t),
            (eK[8] = ta),
            (eK[9] = r),
            (eK[10] = k))
          : (k = eK[10]))
      let { data: ts, isSuccess: tn } = (0, i.I)(k),
        tr = tt && e8?.id === eX && tn && ts.programs.some(eA),
        ti = (0, o.jE)()
      eK[11] !== e8 || eK[12] !== e7 || eK[13] !== eJ
        ? ((w = (0, q.U)({ account: e8, userId: eJ, settingsAccountId: e7 })),
          (eK[11] = e8),
          (eK[12] = e7),
          (eK[13] = eJ),
          (eK[14] = w))
        : (w = eK[14])
      let to = w,
        { data: tl, isError: tc, isFetching: td, refetch: tu } = (0, i.I)(to),
        th = te && tc,
        tg = te && tl?.data_usage_for_training === "disallowed",
        tp = (0, c.Ul)(z.Hu),
        tm = tp?.sharedLinksAccountId,
        tf = !0 === (null != eJ && null != eX && tp?.exportData) && e8?.id === eX,
        t_ = null == e8 ? null : `${eJ}:${eX}:${e8.id}`,
        tA = e8?.id
      eK[15] !== eX || eK[16] !== tf || eK[17] !== tA || eK[18] !== eJ
        ? (($ = ["chatgpt-data-export-reauth", eJ, eX, tA, tf]),
          (eK[15] = eX),
          (eK[16] = tf),
          (eK[17] = tA),
          (eK[18] = eJ),
          (eK[19] = $))
        : ($ = eK[19])
      let tx = $
      ;(eK[20] !== eX || eK[21] !== tf || eK[22] !== eJ
        ? ((Z = (e) => {
            let { signal: t } = e
            return (async function (e, t, s, n) {
              let { consumeDataExportReauthentication: r } = await a.e(112190).then(() => a("aKGA"))
              return r({ userId: e, accountId: t, signal: s, canExportData: n })
            })(eJ, eX, t, tf)
          }),
          (eK[20] = eX),
          (eK[21] = tf),
          (eK[22] = eJ),
          (eK[23] = Z))
        : (Z = eK[23]),
        eK[24] !== tx || eK[25] !== Z || !1 !== eK[26]
          ? ((Y = {
              queryKey: tx,
              queryFn: Z,
              enabled: !1,
              staleTime: 1 / 0,
              gcTime: 0,
              retry: !1,
              refetchOnWindowFocus: !1,
            }),
            (eK[24] = tx),
            (eK[25] = Z),
            (eK[26] = !1),
            (eK[27] = Y))
          : (Y = eK[27]))
      let { data: ty, isFetching: tC } = (0, i.I)(Y),
        [tT, tI] = (0, g.ok)(),
        tO = (0, d.useRef)(0),
        { state: tE } = (0, g.zy)()
      ;(eK[28] !== ty || eK[29] !== tT || eK[30] !== tI || eK[31] !== tE
        ? ((V = () => {
            if (void 0 !== ty && tT.has(W.LK) && !new URLSearchParams(window.location.search).has(W.LK)) {
              let e = new URLSearchParams(tT)
              ;(e.delete(W.LK), tI(e, { replace: !0, state: tE }))
            }
          }),
          (Q = [ty, tT, tI, tE]),
          (eK[28] = ty),
          (eK[29] = tT),
          (eK[30] = tI),
          (eK[31] = tE),
          (eK[32] = V),
          (eK[33] = Q))
        : ((V = eK[32]), (Q = eK[33])),
        (0, d.useEffect)(V, Q))
      let tv = tT.get("view"),
        [tk, tN] = (0, d.useState)(null),
        [tw, tj] = (0, d.useState)(!1),
        [tS, tR] = (0, d.useState)(null),
        tb = (0, d.useRef)(null)
      eK[34] === Symbol.for("react.memo_cache_sentinel")
        ? ((J = function () {
            ;((tb.current = null), tR(null))
          }),
          (eK[34] = J))
        : (J = eK[34])
      let tP = J
      eK[35] !== eV
        ? ((X = async function () {
            let e = tb.current
            if (null == e) throw Error("Delete confirmation is closed")
            let t = e.identity,
              a = function () {
                if (
                  tb.current !== e ||
                  eV.get(p.j) !== t.accountId ||
                  eV.get(f.chatGptAuthenticatedUserId$) !== t.userId
                )
                  throw Error("The account changed during delete confirmation")
              },
              s = {
                expectedIdentity: t,
                assertRequestCurrent: a,
                additionalHeaders: { "X-OpenAI-Bulk-Delete-Request-ID": e.requestId },
              }
            ;(a(),
              null == e.prepared &&
                (e.prepared = await A.Request.safePatch("/conversations", {
                  ...s,
                  requestBody: { delete_confirmation: "prepare" },
                })),
              a())
            let { delete_confirmation: n } = e.prepared
            return A.Request.safePatch("/conversations", {
              ...s,
              requestBody: null == n ? { is_visible: !1 } : { delete_confirmation: n },
            })
          }),
          (eK[35] = eV),
          (eK[36] = X))
        : (X = eK[36])
      let tL = X
      eK[37] !== tL || eK[38] !== ti || eK[39] !== eV
        ? ((ee = async (e) => {
            let t = eV.get(p.j),
              a = eV.get(f.chatGptAuthenticatedUserId$)
            if (
              !(
                "delete" === e
                  ? await tL()
                  : await A.Request.safePatch("/conversations", { requestBody: { is_archived: !0 } })
              ).success
            )
              throw Error("The bulk history change was not accepted")
            ;(b.appServices?.dictationHistoryRetention != null &&
              "delete" === e &&
              null != t &&
              null != a &&
              (await b.appServices.dictationHistoryRetention.deleteConversation({ accountId: t, userId: a }),
              await ti.invalidateQueries({ queryKey: ["dictation-history"] })),
              (0, m.bl)(eV, t),
              eV.get(p.j) === t && eV.set(x.mD, []),
              (0, T.g6)(eV),
              ti.invalidateQueries({ queryKey: [T.s5] }),
              await (0, C.R)({ includePersisted: !0 }).catch(e_))
          }),
          (eK[37] = tL),
          (eK[38] = ti),
          (eK[39] = eV),
          (eK[40] = ee))
        : (ee = eK[40])
      let tG = (0, l.n)({ mutationFn: ee, onSuccess: tP, onError: () => tM() })
      function tM() {
        eV.get(j.Id).danger(
          eQ.formatMessage({
            id: "settings.chatGpt.dataControls.updateError",
            defaultMessage: "Could not update data controls",
          }),
          { errorAnalytics: { toastId: "settings.chatGpt.dataControls.updateError" } },
        )
      }
      eK[41] !== e8 ||
      eK[42] !== te ||
      eK[43] !== ti ||
      eK[44] !== eV ||
      eK[45] !== e7 ||
      eK[46] !== tM ||
      eK[47] !== to
        ? ((et = async function (e, t) {
            "precise_location_allowed" !== e || t || (0, R.q0)()
            let a = eV.query.snapshot(y.s6),
              s = a.getData()
            if (
              "training_allowed" === e &&
              (null == s ||
                eV.get(y.s6).isError ||
                s.amphoraLocks?.training_allowed === !0 ||
                null == e8 ||
                e8.id !== e7 ||
                eV.get(y.Sk) !== e7 ||
                (te &&
                  (ti.getQueryState(to.queryKey)?.status === "error" ||
                    ti.getQueryData(to.queryKey)?.data_usage_for_training !== "permitted")))
            )
              return
            let n = eV.get(y.Sk)
            try {
              ;(await A.Request.safePatch("/settings/account_user_setting", {
                additionalHeaders: null == n ? void 0 : { "ChatGPT-Account-ID": n },
                parameters: { query: { feature: e, value: t } },
              }),
                "precise_location_allowed" !== e || t || (0, R.q0)(),
                "training_allowed" === e && a.setData((e) => (null == e ? e : { ...e, trainingAllowed: t })),
                await a.invalidate())
            } catch {
              eV.get(y.Sk) === n && tM()
            }
          }),
          (eK[41] = e8),
          (eK[42] = te),
          (eK[43] = ti),
          (eK[44] = eV),
          (eK[45] = e7),
          (eK[46] = tM),
          (eK[47] = to),
          (eK[48] = et))
        : (et = eK[48])
      let tU = et
      eK[49] !== tT || eK[50] !== tI
        ? ((ea = function (e) {
            let t = new URLSearchParams(tT)
            ;(t.set("view", e), tI(t))
          }),
          (eK[49] = tT),
          (eK[50] = tI),
          (eK[51] = ea))
        : (ea = eK[51])
      let tD = ea
      eK[52] !== tT || eK[53] !== tI
        ? ((ei = function () {
            let e = new URLSearchParams(tT)
            ;(e.delete("view"), tI(e))
          }),
          (eK[52] = tT),
          (eK[53] = tI),
          (eK[54] = ei))
        : (ei = eK[54])
      let tH = ei
      if (e5 && ["ads", "ads-history", "ads-topics"].includes(tv ?? "")) {
        let e
        return (
          eK[55] !== tT || eK[56] !== tI
            ? ((e = (0, s.jsx)(eh, {
                onBack: () => {
                  let e = new URLSearchParams(tT)
                  ;(e.delete("view"), e.delete("adsView"), tI(e))
                },
              })),
              (eK[55] = tT),
              (eK[56] = tI),
              (eK[57] = e))
            : (e = eK[57]),
          e
        )
      }
      if ("marketing-privacy" === tv && e6) {
        let e
        return (eK[58] !== tH ? ((e = (0, s.jsx)(es, { onBack: tH })), (eK[58] = tH), (eK[59] = e)) : (e = eK[59]), e)
      }
      if ("information-sharing" === tv && e4) {
        let e
        return (eK[60] !== tH ? ((e = (0, s.jsx)(eg, { onBack: tH })), (eK[60] = tH), (eK[61] = e)) : (e = eK[61]), e)
      }
      if (tr) {
        let e
        ;(eK[62] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(h.A, {
              id: "settings.chatGpt.dataControls.training.trustedAccess.description",
              defaultMessage:
                "Allow your content to be used to improve our models for you and other users. We take steps to protect your privacy. <strong>Eligible Trusted Access content may be used for safety training.</strong> <link>Learn more</link>",
              values: { strong: ef, link: em },
            })),
            (eK[62] = e))
          : (e = eK[62]),
          (el = e))
      } else if (tg) {
        let e
        ;(eK[63] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(h.A, {
              id: "settings.chatGpt.dataControls.training.unavailableDescription",
              defaultMessage:
                "By default, OpenAI does not use data from this workspace to train or improve its models. This plan does not offer an option to opt in to model training.",
            })),
            (eK[63] = e))
          : (e = eK[63]),
          (el = e))
      } else {
        let e
        ;(eK[64] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(h.A, {
              id: "settings.chatGpt.dataControls.training.description",
              defaultMessage: "Control whether your chats are used for model training",
            })),
            (eK[64] = e))
          : (e = eK[64]),
          (el = e))
      }
      ;(eK[65] === Symbol.for("react.memo_cache_sentinel")
        ? ((ec = (0, s.jsx)(h.A, {
            id: "settings.overview.data-controls",
            defaultMessage: "Manage your chat history and choose how ChatGPT uses your data",
          })),
          (eu = (0, s.jsx)(D.s, { showChatGptDataControlsLabel: !0, slug: "data-controls" })),
          (eK[65] = ec),
          (eK[66] = eu))
        : ((ec = eK[65]), (eu = eK[66])),
        eK[67] !== eQ || eK[68] !== tw || eK[69] !== tm
          ? ((ep =
              null != tm
                ? (0, s.jsx)(G.GC, {
                    entry: z.AW.sharedLinks,
                    control: (0, s.jsx)(er.V, {
                      accountId: tm,
                      open: tw,
                      onOpenChange: tj,
                      triggerContent: (0, s.jsx)(O.$, {
                        "aria-label": eQ.formatMessage({
                          id: "settings.chatGpt.dataControls.manageSharedLinks",
                          defaultMessage: "Manage shared links",
                        }),
                        color: "secondary",
                        size: "toolbar",
                        children: (0, s.jsx)(h.A, {
                          id: "settings.chatGpt.dataControls.manage",
                          defaultMessage: "Manage",
                        }),
                      }),
                    }),
                  })
                : null),
            (eK[67] = eQ),
            (eK[68] = tw),
            (eK[69] = tm),
            (eK[70] = ep))
          : (ep = eK[70]),
        eK[71] !== td || eK[72] !== e2 || eK[73] !== e3 || eK[74] !== th || eK[75] !== tu || eK[76] !== eV
          ? ((ex =
              e2 || th
                ? (0, s.jsx)(U.ic, {
                    label: (0, s.jsx)("span", {
                      role: "alert",
                      children: (0, s.jsx)(h.A, {
                        id: "settings.chatGpt.dataControls.training.loadError",
                        defaultMessage: "Couldn\u2019t load model improvement settings",
                      }),
                    }),
                    control: (0, s.jsx)(O.$, {
                      color: "secondary",
                      size: "toolbar",
                      loading: e3 || td,
                      onClick: () => {
                        ;(e2 && eV.query.snapshot(y.s6).invalidate(), th && tu())
                      },
                      children: (0, s.jsx)(h.A, { id: "common.retry", defaultMessage: "Retry" }),
                    }),
                  })
                : null),
            (eK[71] = td),
            (eK[72] = e2),
            (eK[73] = e3),
            (eK[74] = th),
            (eK[75] = tu),
            (eK[76] = eV),
            (eK[77] = ex))
          : (ex = eK[77]),
        eK[78] !== e8 ||
        eK[79] !== eQ ||
        eK[80] !== tc ||
        eK[81] !== te ||
        eK[82] !== e2 ||
        eK[83] !== tg ||
        eK[84] !== e7 ||
        eK[85] !== tl?.data_usage_for_training ||
        eK[86] !== tU ||
        eK[87] !== e1
          ? ((ey =
              e2 && null == e1
                ? null
                : (e) => {
                    let { "aria-describedby": t } = e
                    return (0, s.jsx)(S.l, {
                      "aria-describedby": t,
                      checked: !tg && e1?.trainingAllowed === !0,
                      disabled:
                        null == e1 ||
                        e2 ||
                        e1.amphoraLocks?.training_allowed === !0 ||
                        null == e8 ||
                        e8.id !== e7 ||
                        (te && (tc || tl?.data_usage_for_training !== "permitted")),
                      onChange: (e) => void tU("training_allowed", e),
                      ariaLabel: eQ.formatMessage({
                        id: "settings.chatGpt.dataControls.training.ariaLabel",
                        defaultMessage: "Allow chats to improve the model",
                      }),
                    })
                  }),
            (eK[78] = e8),
            (eK[79] = eQ),
            (eK[80] = tc),
            (eK[81] = te),
            (eK[82] = e2),
            (eK[83] = tg),
            (eK[84] = e7),
            (eK[85] = tl?.data_usage_for_training),
            (eK[86] = tU),
            (eK[87] = e1),
            (eK[88] = ey))
          : (ey = eK[88]),
        eK[89] !== ey || eK[90] !== el
          ? ((eC = (0, s.jsx)(G.GC, { entry: z.AW.training, description: el, control: ey })),
            (eK[89] = ey),
            (eK[90] = el),
            (eK[91] = eC))
          : (eC = eK[91]),
        eK[92] !== e9 || eK[93] !== tM
          ? ((eT =
              null != e9
                ? (0, s.jsx)(K, { identity: e9, onSaveError: tM }, JSON.stringify([e9.accountId, e9.userId]))
                : null),
            (eK[92] = e9),
            (eK[93] = tM),
            (eK[94] = eT))
          : (eT = eK[94]),
        eK[95] === Symbol.for("react.memo_cache_sentinel")
          ? ((eI = (0, s.jsx)(en.y, {})),
            (eO = (0, s.jsx)(eo, {})),
            (eE = (0, s.jsx)(ed, {})),
            (ev = !1),
            (eK[95] = eI),
            (eK[96] = eO),
            (eK[97] = eE),
            (eK[98] = ev))
          : ((eI = eK[95]), (eO = eK[96]), (eE = eK[97]), (ev = eK[98])),
        eK[99] !== e4 || eK[100] !== tD
          ? ((ek = e4
              ? (0, s.jsx)(G.kk, {
                  edgeRounding: "surface",
                  entry: z.AW.informationSharing,
                  onClick: () => tD("information-sharing"),
                  trailing: (0, s.jsx)(N.uM3, {}),
                })
              : null),
            (eK[99] = e4),
            (eK[100] = tD),
            (eK[101] = ek))
          : (ek = eK[101]),
        eK[102] === Symbol.for("react.memo_cache_sentinel")
          ? ((eN = (0, s.jsx)(G.kk, {
              edgeRounding: "surface",
              entry: z.AW.archivedChats,
              to: "/settings/archived-chats",
              trailing: (0, s.jsx)(N.uM3, {}),
            })),
            (eK[102] = eN))
          : (eN = eK[102]),
        eK[103] === Symbol.for("react.memo_cache_sentinel")
          ? ((ew = (0, s.jsx)(G.GC, {
              entry: z.AW.archiveAll,
              control: (0, s.jsx)(O.$, {
                color: "secondary",
                size: "toolbar",
                onClick: () => tR("archive"),
                children: (0, s.jsx)(h.A, {
                  id: "settings.chatGpt.dataControls.archive",
                  defaultMessage: "Archive all",
                }),
              }),
            })),
            (eK[103] = ew))
          : (ew = eK[103]),
        eK[104] !== eX || eK[105] !== tM || eK[106] !== eJ
          ? ((ej = () => {
              null == eX || null == eJ
                ? tM()
                : ((tb.current = { identity: { accountId: eX, userId: eJ }, requestId: crypto.randomUUID() }),
                  tR("delete"))
            }),
            (eK[104] = eX),
            (eK[105] = tM),
            (eK[106] = eJ),
            (eK[107] = ej))
          : (ej = eK[107]),
        eK[108] === Symbol.for("react.memo_cache_sentinel")
          ? ((eS = (0, s.jsx)(h.A, { id: "settings.chatGpt.dataControls.delete", defaultMessage: "Delete all" })),
            (eK[108] = eS))
          : (eS = eK[108]),
        eK[109] !== ej
          ? ((eR = (0, s.jsx)(G.GC, {
              entry: z.AW.deleteAll,
              control: (0, s.jsx)(O.$, { color: "danger", size: "toolbar", onClick: ej, children: eS }),
            })),
            (eK[109] = ej),
            (eK[110] = eR))
          : (eR = eK[110]),
        eK[111] !== tf || eK[112] !== t_ || eK[113] !== eQ || eK[114] !== tC || eK[115] !== tT
          ? ((eb = tf
              ? (0, s.jsx)(G.GC, {
                  entry: z.AW.exportData,
                  control: (0, s.jsx)(O.$, {
                    "aria-label": eQ.formatMessage({
                      id: "settings.chatGpt.dataControls.export.ariaLabel",
                      defaultMessage: "Export ChatGPT account data",
                    }),
                    color: "secondary",
                    size: "toolbar",
                    disabled: tC && tT.has(W.LK),
                    onClick: () => tN(t_),
                    children: (0, s.jsx)(h.A, {
                      id: "settings.chatGpt.dataControls.export.button",
                      defaultMessage: "Export",
                    }),
                  }),
                })
              : null),
            (eK[111] = tf),
            (eK[112] = t_),
            (eK[113] = eQ),
            (eK[114] = tC),
            (eK[115] = tT),
            (eK[116] = eb))
          : (eb = eK[116]),
        eK[117] !== tf || eK[118] !== ty
          ? ((eP =
              tf || "interrupted" !== ty
                ? null
                : (0, s.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(h.A, {
                      id: "settings.chatGpt.dataControls.export.unavailable",
                      defaultMessage:
                        "Your export hasn\u2019t started. Export is unavailable. Reload Data controls and check your account or workspace permissions before trying again.",
                    }),
                  })),
            (eK[117] = tf),
            (eK[118] = ty),
            (eK[119] = eP))
          : (eP = eK[119]),
        eK[120] !== tT || eK[121] !== tI || eK[122] !== e5
          ? ((eL = e5
              ? (0, s.jsx)(G.kk, {
                  edgeRounding: "surface",
                  entry: z.AW.ads,
                  onClick: () => {
                    let e = new URLSearchParams(tT)
                    ;(e.set("view", "ads"), e.delete("adsView"), tI(e))
                  },
                  trailing: (0, s.jsx)(N.uM3, {}),
                })
              : null),
            (eK[120] = tT),
            (eK[121] = tI),
            (eK[122] = e5),
            (eK[123] = eL))
          : (eL = eK[123]),
        eK[124] !== eQ || eK[125] !== e6 || eK[126] !== tD
          ? ((eG = e6
              ? (0, s.jsx)(G.kk, {
                  ariaLabel: eQ.formatMessage({
                    id: "settings.chatGpt.marketingPrivacy.open.ariaLabel",
                    defaultMessage: "Open marketing privacy settings",
                  }),
                  edgeRounding: "surface",
                  entry: z.AW.marketing,
                  onClick: () => tD("marketing-privacy"),
                  trailing: (0, s.jsx)(N.uM3, {}),
                })
              : null),
            (eK[124] = eQ),
            (eK[125] = e6),
            (eK[126] = tD),
            (eK[127] = eG))
          : (eG = eK[127]),
        eK[128] !== ep ||
        eK[129] !== ex ||
        eK[130] !== eC ||
        eK[131] !== eT ||
        eK[132] !== ek ||
        eK[133] !== eR ||
        eK[134] !== eb ||
        eK[135] !== eP ||
        eK[136] !== eL ||
        eK[137] !== eG
          ? ((eM = (0, s.jsx)(M.X, {
              children: (0, s.jsx)(M.X.Content, {
                children: (0, s.jsxs)(H.t, {
                  children: [ep, ex, eC, eT, eI, eO, eE, ev, ek, null, eN, ew, eR, eb, eP, eL, null, eG],
                }),
              }),
            })),
            (eK[128] = ep),
            (eK[129] = ex),
            (eK[130] = eC),
            (eK[131] = eT),
            (eK[132] = ek),
            (eK[133] = eR),
            (eK[134] = eb),
            (eK[135] = eP),
            (eK[136] = eL),
            (eK[137] = eG),
            (eK[138] = eM))
          : (eM = eK[138]),
        eK[139] !== tf || eK[140] !== t_ || eK[141] !== tk || eK[142] !== ty || eK[143] !== tx || eK[144] !== eV
          ? ((eU =
              (tf || "account-changed" === ty) && (tk === t_ || null != ty)
                ? (0, s.jsx)(
                    B,
                    {
                      open: !0,
                      reauthentication: ty,
                      onOpenChange: (e) => {
                        ;(e ? tN(t_) : tN((e) => (e === t_ ? null : e)), eV.queryClient.setQueryData(tx, null))
                      },
                    },
                    t_,
                  )
                : null),
            (eK[139] = tf),
            (eK[140] = t_),
            (eK[141] = tk),
            (eK[142] = ty),
            (eK[143] = tx),
            (eK[144] = eV),
            (eK[145] = eU))
          : (eU = eK[145]))
      let tq = null != tS
      ;(eK[146] === Symbol.for("react.memo_cache_sentinel")
        ? ((eD = (e) => {
            e || tP()
          }),
          (eK[146] = eD))
        : (eD = eK[146]),
        eK[147] !== tS || eK[148] !== tG
          ? ((eH = (e) => {
              ;(e.preventDefault(), null == tS || tG.isPending || tG.mutate(tS))
            }),
            (eK[147] = tS),
            (eK[148] = tG),
            (eK[149] = eH))
          : (eH = eK[149]),
        eK[150] !== tS
          ? ((eq = (0, s.jsx)(v.c7, {
              title: (0, s.jsx)(E.L3, {
                children:
                  "delete" === tS
                    ? (0, s.jsx)(h.A, {
                        id: "settings.chatGpt.dataControls.deleteConfirmTitle",
                        defaultMessage: "Delete all chats?",
                      })
                    : (0, s.jsx)(h.A, {
                        id: "settings.chatGpt.dataControls.archiveConfirmTitle",
                        defaultMessage: "Archive all chats?",
                      }),
              }),
            })),
            (eK[150] = tS),
            (eK[151] = eq))
          : (eq = eK[151]),
        eK[152] !== tS
          ? ((eF = (0, s.jsx)(E.rr, {
              asChild: !0,
              children: (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                children:
                  "delete" === tS
                    ? (0, s.jsx)(h.A, {
                        id: "settings.chatGpt.dataControls.deleteConfirmDescription",
                        defaultMessage: "This action cannot be undone.",
                      })
                    : (0, s.jsx)(h.A, {
                        id: "settings.chatGpt.dataControls.archiveConfirmDescription",
                        defaultMessage: "You can manage archived chats from Data controls.",
                      }),
              }),
            })),
            (eK[152] = tS),
            (eK[153] = eF))
          : (eF = eK[153]),
        eK[154] === Symbol.for("react.memo_cache_sentinel")
          ? ((ez = (0, s.jsx)(O.$, {
              color: "secondary",
              type: "button",
              onClick: tP,
              children: (0, s.jsx)(h.A, { id: "common.cancel", defaultMessage: "Cancel" }),
            })),
            (eK[154] = ez))
          : (ez = eK[154]))
      let tF = "delete" === tS ? "danger" : "primary"
      return (
        eK[155] !== tS
          ? ((eW =
              "delete" === tS
                ? (0, s.jsx)(h.A, { id: "settings.chatGpt.dataControls.delete", defaultMessage: "Delete all" })
                : (0, s.jsx)(h.A, { id: "settings.chatGpt.dataControls.archive", defaultMessage: "Archive all" })),
            (eK[155] = tS),
            (eK[156] = eW))
          : (eW = eK[156]),
        eK[157] !== tG.isPending || eK[158] !== tF || eK[159] !== eW
          ? ((e$ = (0, s.jsxs)(v.Es, {
              children: [ez, (0, s.jsx)(O.$, { color: tF, loading: tG.isPending, type: "submit", children: eW })],
            })),
            (eK[157] = tG.isPending),
            (eK[158] = tF),
            (eK[159] = eW),
            (eK[160] = e$))
          : (e$ = eK[160]),
        eK[161] !== eH || eK[162] !== eq || eK[163] !== eF || eK[164] !== e$
          ? ((eZ = (0, s.jsxs)(v.R4, { as: "form", onSubmit: eH, children: [eq, eF, e$] })),
            (eK[161] = eH),
            (eK[162] = eq),
            (eK[163] = eF),
            (eK[164] = e$),
            (eK[165] = eZ))
          : (eZ = eK[165]),
        eK[166] !== tq || eK[167] !== eZ
          ? ((eB = (0, s.jsx)(E.lG, { open: tq, onOpenChange: eD, children: eZ })),
            (eK[166] = tq),
            (eK[167] = eZ),
            (eK[168] = eB))
          : (eB = eK[168]),
        eK[169] !== eM || eK[170] !== eU || eK[171] !== eB
          ? ((eY = (0, s.jsxs)(L.P, { scrollPositionRef: tO, overview: ec, title: eu, children: [eM, null, eU, eB] })),
            (eK[169] = eM),
            (eK[170] = eU),
            (eK[171] = eB),
            (eK[172] = eY))
          : (eY = eK[172]),
        eY
      )
    }
    function em(e) {
      return (0, s.jsx)(k.G, {
        href: "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt",
        initiator: "external_link",
        underline: "always",
        children: e,
      })
    }
    function ef(e) {
      return (0, s.jsx)("strong", { children: e })
    }
    function e_() {}
    function eA(e) {
      return "active" === e.state && e.grants.length > 0
    }
    ;((0, w._)(r.A2),
      (0, w._)(async function () {
        return (await a.e(585811).then(() => a("ZJ6t"))).ClaudeImportDialog
      }))
  },
  wjw7(e, t, a) {
    var s = a("H5Qk"),
      n = a("ASxG"),
      r = a("T5JX"),
      i = a("Kwur"),
      o = a("VDGE")
    let l = n.Ikc({ status: n.euz("queued") }),
      c = (0, s.YK)({
        conflict: {
          id: "settings.chatGpt.dataControls.export.conflictError",
          defaultMessage:
            "Your existing export is still being processed. You\u2019ll receive an email when it\u2019s ready.",
        },
        reauthenticate: {
          id: "settings.chatGpt.dataControls.export.reauthError",
          defaultMessage: "Please sign in again, then retry your data export.",
        },
        email: {
          id: "settings.chatGpt.dataControls.export.emailError",
          defaultMessage: "Add and verify an email address in ChatGPT before requesting an export.",
        },
        error: {
          id: "settings.chatGpt.dataControls.export.error",
          defaultMessage: "Couldn\u2019t request your data export. Please try again later.",
        },
      }),
      d = (0, s.zR)({
        id: "settings.chatGpt.dataControls.export.verificationIncomplete",
        defaultMessage: "Your export hasn\u2019t started. Select Confirm export to try again.",
      })
    a.d(
      t,
      {},
      {
        LK: "data_export_reauth",
        Rr: async function (e, t) {
          let a = await (0, r.wl)("chatgpt_account_data_export")
          if (!(await t())) return !1
          let s = await i.Request.safePost("/accounts/data_export", { additionalHeaders: a, expectedIdentity: e })
          if (!l.safeParse(s).success) throw Error("Data export was not queued")
          return !0
        },
        m$: function (e, t) {
          if (e instanceof o.fk) {
            if (409 === e.status) return c.conflict
            if (
              401 === e.status &&
              ("reauth_required" === e.errorCode || "phone_verification_required" === e.errorCode)
            )
              return t ? d : c.reauthenticate
            if ("email_required" === e.errorCode) return c.email
          }
          return c.error
        },
        vG: d,
      },
    )
  },
  uvj6(e, t, a) {
    var s = a("zoXj"),
      n = a("fo2r"),
      r = a("meUz"),
      i = a("H5Qk"),
      o = a("Kwur"),
      l = a("OWtl"),
      c = a("DDOY"),
      d = a("rvFo"),
      u = a("eShZ")
    let h = "/settings/daybreak_safety_training",
      g = {
        section: "data-controls",
        id: "data-controls-daybreak-safety-training",
        title: (0, i.zR)({
          id: "settings.chatGpt.dataControls.daybreakModelImprovement.title",
          defaultMessage: "Improve the model using Daybreak interactions",
        }),
        description: (0, i.zR)({
          id: "settings.chatGpt.dataControls.daybreakModelImprovement.description",
          defaultMessage:
            "Control if Daybreak interactions are used for improving our models for everyone. Interactions triggering our safety classifiers can be used for safety purposes including improving our models\u2019 safeguards even if this setting is disabled. <link>Learn more</link>.",
        }),
        descriptionSearchValues: { link: c.hr },
      },
      p = (0, n.vU)(l.u, m)
    function m(e) {
      return (0, s.j)({
        queryKey: ["daybreak-safety-training", e.accountId, e.userId],
        staleTime: d.D.ONE_MINUTE,
        refetchOnMount: "always",
        retryOnMount: !0,
        refetchOnWindowFocus: !0,
        queryFn: async ({ signal: t }) => {
          try {
            return await o.Request.safeGet(h, { ...f(e), signal: t })
          } catch (e) {
            if (u.FetchError.hasStatus(e, 404)) return null
            throw e
          }
        },
      })
    }
    function f(e) {
      return { expectedIdentity: e, additionalHeaders: { "ChatGPT-Account-ID": e.accountId, [r.zBc]: e.accountId } }
    }
    a.d(t, {}, { LX: f, cO: m, k5: g, nL: p, qk: h })
  },
  PkPC(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      r = a("E2yB"),
      i = a("wBBm"),
      o = a("AApV"),
      l = a("Uokk"),
      c = a("Kwur"),
      d = a("MM0V"),
      u = a("ygO2"),
      h = a("fUne"),
      g = a("mUDD"),
      p = a("zLIa"),
      m = a("VDGE"),
      f = a("Y8yr")
    a.d(
      t,
      {},
      {
        EmailDialog: function (e) {
          let t,
            a,
            _,
            A,
            x,
            y,
            C,
            T,
            I,
            O,
            E,
            v,
            k,
            N,
            w,
            j,
            S,
            R,
            b,
            P,
            L,
            G,
            M,
            U,
            D,
            H,
            q,
            F,
            z,
            W,
            $,
            Z = (0, n.c)(124),
            {
              operation: B,
              socialUser: Y,
              initialEmail: K,
              initialStep: V,
              initialError: Q,
              addEmailTitle: J,
              addEmailDescription: X,
              auth0ClientId: ee,
              expectedIdentity: et,
              onClose: ea,
              onCloseAutoFocus: es,
              onSuccess: en,
              startChangeEmailReauth: er,
            } = e,
            [ei, eo] = (0, o.useState)(void 0 === K ? "" : K),
            [el, ec] = (0, o.useState)(void 0 === V ? "email" : V),
            [ed, eu] = (0, o.useState)(""),
            [eh, eg] = (0, o.useState)(Q ?? null),
            ep = (0, o.useId)()
          ;(Z[0] !== ee || Z[1] !== et || Z[2] !== B || Z[3] !== Y || Z[4] !== er
            ? ((t = async (e) => {
                let { email: t } = e
                try {
                  "add" === B
                    ? await c.Request.safePost("/accounts/add_email/begin", {
                        requestBody: { email: t, auth0_client_id: ee },
                        expectedIdentity: et,
                      })
                    : await c.Request.safePost("/accounts/change_email/begin", {
                        requestBody: { email: t, auth0_client_id: ee, remove_social_subs: !0 === Y || void 0 },
                        expectedIdentity: et,
                      })
                } catch (e) {
                  if ("change" === B && e instanceof m.fk && (401 === e.status || "reauth_required" === e.errorCode))
                    return (await er(t), !1)
                  throw e
                }
                return !0
              }),
              (Z[0] = ee),
              (Z[1] = et),
              (Z[2] = B),
              (Z[3] = Y),
              (Z[4] = er),
              (Z[5] = t))
            : (t = Z[5]),
            Z[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (e, t) => {
                  e && (eg(null), t.resend || (eo(t.email), eu(""), ec("otp")))
                }),
                (Z[6] = a))
              : (a = Z[6]),
            Z[7] !== B
              ? ((_ = (e, t) => {
                  "change" === B && e instanceof m.fk && "sensitive_action_cooldown" === e.errorCode
                    ? ec("cooldown")
                    : eg((0, f.I)(e, t.resend ? "resend" : "begin", t.email))
                }),
                (Z[7] = B),
                (Z[8] = _))
              : (_ = Z[8]),
            Z[9] !== t || Z[10] !== _
              ? ((A = { mutationFn: t, onSuccess: a, onError: _ }), (Z[9] = t), (Z[10] = _), (Z[11] = A))
              : (A = Z[11]))
          let em = (0, i.n)(A)
          ;(Z[12] !== ed || Z[13] !== ei || Z[14] !== et || Z[15] !== en || Z[16] !== B || Z[17] !== Y
            ? ((x = async () => {
                ;(await c.Request.safePost(
                  "add" === B ? "/accounts/add_email/verify" : "/accounts/change_email/verify",
                  {
                    requestBody: { email: ei, code: ed, remove_social_subs: ("change" === B && !0 === Y) || void 0 },
                    expectedIdentity: et,
                  },
                ),
                  await en(ei))
              }),
              (Z[12] = ed),
              (Z[13] = ei),
              (Z[14] = et),
              (Z[15] = en),
              (Z[16] = B),
              (Z[17] = Y),
              (Z[18] = x))
            : (x = Z[18]),
            Z[19] !== ei || Z[20] !== B
              ? ((y = (e) => {
                  "change" === B && e instanceof m.fk && "sensitive_action_cooldown" === e.errorCode
                    ? ec("cooldown")
                    : eg((0, f.I)(e, "verify", ei))
                }),
                (Z[19] = ei),
                (Z[20] = B),
                (Z[21] = y))
              : (y = Z[21]),
            Z[22] !== x || Z[23] !== y
              ? ((C = { mutationFn: x, onError: y }), (Z[22] = x), (Z[23] = y), (Z[24] = C))
              : (C = Z[24]))
          let ef = (0, i.n)(C),
            e_ = em.isPending || ef.isPending
          if ("cooldown" === el) {
            let e, t, a, n, r, i, o
            return (
              Z[25] !== ea ? ((e = (e) => !e && ea()), (Z[25] = ea), (Z[26] = e)) : (e = Z[26]),
              Z[27] !== es ? ((t = { onCloseAutoFocus: es }), (Z[27] = es), (Z[28] = t)) : (t = Z[28]),
              Z[29] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, s.jsx)(g.OO, {
                    children: (0, s.jsx)(g.c7, {
                      title: (0, s.jsx)(h.L3, {
                        className: "select-none",
                        children: (0, s.jsx)(l.A, {
                          id: "settings.chatGpt.email.cooldown.title",
                          defaultMessage: "You can\u2019t change your email yet",
                        }),
                      }),
                    }),
                  })),
                  (Z[29] = a))
                : (a = Z[29]),
              Z[30] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, s.jsx)(g.OO, {
                    spacing: "large",
                    children: (0, s.jsx)(h.rr, {
                      children: (0, s.jsx)(l.A, {
                        id: "settings.chatGpt.email.cooldown.description",
                        defaultMessage:
                          "For your security, you\u2019ll need to wait 24 hours before changing your email. Your email address hasn\u2019t changed.",
                      }),
                    }),
                  })),
                  (Z[30] = n))
                : (n = Z[30]),
              Z[31] === Symbol.for("react.memo_cache_sentinel")
                ? ((r = (0, s.jsx)(l.A, {
                    id: "settings.chatGpt.email.cooldown.home",
                    defaultMessage: "Go to ChatGPT",
                  })),
                  (Z[31] = r))
                : (r = Z[31]),
              Z[32] !== ea
                ? ((i = (0, s.jsxs)(g.R4, {
                    children: [
                      a,
                      n,
                      (0, s.jsx)(g.OO, {
                        spacing: "large",
                        children: (0, s.jsx)(g.Es, {
                          children: (0, s.jsx)(u.z, { color: "secondary", to: "/", onClick: ea, children: r }),
                        }),
                      }),
                    ],
                  })),
                  (Z[32] = ea),
                  (Z[33] = i))
                : (i = Z[33]),
              Z[34] !== e || Z[35] !== t || Z[36] !== i
                ? ((o = (0, s.jsx)(h.lG, { open: !0, onOpenChange: e, contentProps: t, children: i })),
                  (Z[34] = e),
                  (Z[35] = t),
                  (Z[36] = i),
                  (Z[37] = o))
                : (o = Z[37]),
              o
            )
          }
          ;(Z[38] !== ea ? ((T = (e) => !e && ea()), (Z[38] = ea), (Z[39] = T)) : (T = Z[39]),
            Z[40] !== es ? ((I = { onCloseAutoFocus: es }), (Z[40] = es), (Z[41] = I)) : (I = Z[41]),
            Z[42] !== ed || Z[43] !== ei || Z[44] !== e_ || Z[45] !== em || Z[46] !== el || Z[47] !== ef
              ? ((O = (e) => {
                  if ((e.preventDefault(), e_)) return
                  if ((eg(null), "otp" === el)) {
                    ;/^[0-9]{6}$/.test(ed) && ef.mutate()
                    return
                  }
                  let t = ei.trim()
                  "" === t
                    ? eg(
                        (0, s.jsx)(l.A, {
                          id: "settings.chatGpt.email.error.emptyEmail",
                          defaultMessage: "Please enter a valid email address to continue",
                        }),
                      )
                    : r.WL.test(t)
                      ? em.mutate({ email: t, resend: !1 })
                      : eg(
                          (0, s.jsx)(l.A, {
                            id: "settings.chatGpt.email.error.invalidEmail",
                            defaultMessage: 'The email address "{email}" is not formatted correctly',
                            values: { email: t },
                          }),
                        )
                }),
                (Z[42] = ed),
                (Z[43] = ei),
                (Z[44] = e_),
                (Z[45] = em),
                (Z[46] = el),
                (Z[47] = ef),
                (Z[48] = O))
              : (O = Z[48]),
            Z[49] !== el
              ? ((E =
                  "otp" === el
                    ? (0, s.jsx)(l.A, {
                        id: "settings.chatGpt.email.verify.confirmEmailTitle",
                        defaultMessage: "Verify email",
                      })
                    : null),
                (Z[49] = el),
                (Z[50] = E))
              : (E = Z[50]),
            Z[51] !== J || Z[52] !== B || Z[53] !== el
              ? ((v =
                  "email" === el &&
                  ("add" === B
                    ? (J ??
                      (0, s.jsx)(l.A, { id: "settings.chatGpt.email.add.title", defaultMessage: "Add your email" }))
                    : (0, s.jsx)(l.A, { id: "settings.chatGpt.email.change.title", defaultMessage: "Edit email" }))),
                (Z[51] = J),
                (Z[52] = B),
                (Z[53] = el),
                (Z[54] = v))
              : (v = Z[54]),
            Z[55] !== E || Z[56] !== v
              ? ((k = (0, s.jsx)(g.OO, {
                  children: (0, s.jsx)(g.c7, {
                    title: (0, s.jsxs)(h.L3, { className: "select-none", children: [E, v] }),
                  }),
                })),
                (Z[55] = E),
                (Z[56] = v),
                (Z[57] = k))
              : (k = Z[57]),
            Z[58] !== ei || Z[59] !== el
              ? ((N =
                  "otp" === el
                    ? (0, s.jsx)(l.A, {
                        id: "settings.chatGpt.email.verify.instruction",
                        defaultMessage: "Enter the 6-digit code we just sent to {email} to verify your email",
                        values: { email: ei },
                      })
                    : null),
                (Z[58] = ei),
                (Z[59] = el),
                (Z[60] = N))
              : (N = Z[60]),
            Z[61] !== X || Z[62] !== B || Z[63] !== el
              ? ((w =
                  "email" === el &&
                  ("add" === B
                    ? (X ??
                      (0, s.jsx)(l.A, {
                        id: "settings.chatGpt.email.add.instruction",
                        defaultMessage: "Enter your email address. We\u2019ll send a verification code to confirm it.",
                      }))
                    : (0, s.jsx)(l.A, {
                        id: "settings.chatGpt.email.change.instruction",
                        defaultMessage:
                          "Enter your new email address. We\u2019ll send a verification code to confirm the change.",
                      }))),
                (Z[61] = X),
                (Z[62] = B),
                (Z[63] = el),
                (Z[64] = w))
              : (w = Z[64]),
            Z[65] !== N || Z[66] !== w
              ? ((j = (0, s.jsxs)(h.rr, { className: "text-sm text-secondary select-text", children: [N, w] })),
                (Z[65] = N),
                (Z[66] = w),
                (Z[67] = j))
              : (j = Z[67]),
            Z[68] !== B || Z[69] !== el
              ? ((S =
                  "otp" === el && "change" === B
                    ? (0, s.jsx)(d.l, {
                        type: "warning",
                        content: (0, s.jsx)(l.A, {
                          id: "settings.chatGpt.email.verify.logoutWarning",
                          defaultMessage:
                            "Verifying this email will sign you out on all devices so we can finish updating your account. You'll need to sign back in afterward.",
                        }),
                      })
                    : null),
                (Z[68] = B),
                (Z[69] = el),
                (Z[70] = S))
              : (S = Z[70]),
            Z[71] !== el
              ? ((R = (0, s.jsx)("span", {
                  className: "select-none",
                  children:
                    "otp" === el
                      ? (0, s.jsx)(l.A, {
                          id: "settings.chatGpt.email.verify.codeLabel",
                          defaultMessage: "Verification code",
                        })
                      : (0, s.jsx)(l.A, { id: "settings.chatGpt.email.addressLabel", defaultMessage: "Email address" }),
                })),
                (Z[71] = el),
                (Z[72] = R))
              : (R = Z[72]),
            Z[73] !== ed || Z[74] !== ei || Z[75] !== eh || Z[76] !== ep || Z[77] !== e_ || Z[78] !== el
              ? ((b =
                  "otp" === el
                    ? (0, s.jsx)(
                        p.pd,
                        {
                          name: "verification_code",
                          inputMode: "numeric",
                          autoComplete: "one-time-code",
                          maxLength: 6,
                          autoFocus: !0,
                          value: ed,
                          onChange: (e) => {
                            ;(eu(e.target.value.replace(/\D/g, "").slice(0, 6)), eg(null))
                          },
                          disabled: e_,
                          "aria-invalid": null != eh,
                          "aria-describedby": null != eh ? ep : void 0,
                        },
                        "otp",
                      )
                    : (0, s.jsx)(
                        p.pd,
                        {
                          name: "email",
                          type: "email",
                          autoComplete: "email",
                          autoFocus: !0,
                          value: ei,
                          onChange: (e) => {
                            ;(eo(e.target.value), eg(null))
                          },
                          disabled: e_,
                          "aria-invalid": null != eh,
                          "aria-describedby": null != eh ? ep : void 0,
                        },
                        "email",
                      )),
                (Z[73] = ed),
                (Z[74] = ei),
                (Z[75] = eh),
                (Z[76] = ep),
                (Z[77] = e_),
                (Z[78] = el),
                (Z[79] = b))
              : (b = Z[79]),
            Z[80] !== R || Z[81] !== b
              ? ((P = (0, s.jsxs)("label", { className: "flex flex-col gap-2 text-sm", children: [R, b] })),
                (Z[80] = R),
                (Z[81] = b),
                (Z[82] = P))
              : (P = Z[82]),
            Z[83] !== eh || Z[84] !== ep
              ? ((L =
                  null != eh
                    ? (0, s.jsx)("div", { id: ep, role: "alert", className: "text-sm text-danger", children: eh })
                    : null),
                (Z[83] = eh),
                (Z[84] = ep),
                (Z[85] = L))
              : (L = Z[85]),
            Z[86] !== ei || Z[87] !== e_ || Z[88] !== em || Z[89] !== el
              ? ((G =
                  "otp" === el
                    ? (0, s.jsxs)("div", {
                        className: "flex items-center gap-2 text-sm select-none",
                        children: [
                          (0, s.jsx)(l.A, {
                            id: "settings.chatGpt.email.verify.resendPrompt",
                            defaultMessage: "Didn't get an email?",
                          }),
                          (0, s.jsx)(u.$, {
                            color: "ghost",
                            size: "toolbar",
                            type: "button",
                            disabled: e_,
                            loading: em.isPending,
                            onClick: () => em.mutate({ email: ei, resend: !0 }),
                            children: (0, s.jsx)(l.A, {
                              id: "settings.chatGpt.email.verify.resend",
                              defaultMessage: "Send again",
                            }),
                          }),
                        ],
                      })
                    : null),
                (Z[86] = ei),
                (Z[87] = e_),
                (Z[88] = em),
                (Z[89] = el),
                (Z[90] = G))
              : (G = Z[90]),
            Z[91] !== j || Z[92] !== S || Z[93] !== P || Z[94] !== L || Z[95] !== G
              ? ((M = (0, s.jsxs)(g.OO, { className: "gap-4", spacing: "large", children: [j, S, P, L, G] })),
                (Z[91] = j),
                (Z[92] = S),
                (Z[93] = P),
                (Z[94] = L),
                (Z[95] = G),
                (Z[96] = M))
              : (M = Z[96]),
            Z[97] !== ea || Z[98] !== el
              ? ((U = () => {
                  "otp" === el ? (ec("email"), eu(""), eg(null)) : ea()
                }),
                (Z[97] = ea),
                (Z[98] = el),
                (Z[99] = U))
              : (U = Z[99]),
            Z[100] !== el
              ? ((D =
                  "otp" === el
                    ? (0, s.jsx)(l.A, { id: "settings.chatGpt.email.verify.back", defaultMessage: "Back" })
                    : (0, s.jsx)(l.A, { id: "settings.chatGpt.email.cancel", defaultMessage: "Cancel" })),
                (Z[100] = el),
                (Z[101] = D))
              : (D = Z[101]),
            Z[102] !== e_ || Z[103] !== U || Z[104] !== D
              ? ((H = (0, s.jsx)(u.$, { color: "secondary", type: "button", disabled: e_, onClick: U, children: D })),
                (Z[102] = e_),
                (Z[103] = U),
                (Z[104] = D),
                (Z[105] = H))
              : (H = Z[105]))
          let eA = "otp" === el ? ef.isPending : em.isPending,
            ex = e_ || ("otp" === el && 6 !== ed.length)
          return (
            Z[106] !== el
              ? ((q =
                  "otp" === el
                    ? (0, s.jsx)(l.A, { id: "settings.chatGpt.email.verify.submit", defaultMessage: "Verify" })
                    : (0, s.jsx)(l.A, {
                        id: "settings.chatGpt.email.send",
                        defaultMessage: "Send verification email",
                      })),
                (Z[106] = el),
                (Z[107] = q))
              : (q = Z[107]),
            Z[108] !== eA || Z[109] !== ex || Z[110] !== q
              ? ((F = (0, s.jsx)(u.$, { type: "submit", color: "primary", loading: eA, disabled: ex, children: q })),
                (Z[108] = eA),
                (Z[109] = ex),
                (Z[110] = q),
                (Z[111] = F))
              : (F = Z[111]),
            Z[112] !== H || Z[113] !== F
              ? ((z = (0, s.jsx)(g.OO, { spacing: "large", children: (0, s.jsxs)(g.Es, { children: [H, F] }) })),
                (Z[112] = H),
                (Z[113] = F),
                (Z[114] = z))
              : (z = Z[114]),
            Z[115] !== O || Z[116] !== k || Z[117] !== M || Z[118] !== z
              ? ((W = (0, s.jsxs)(g.R4, { as: "form", noValidate: !0, onSubmit: O, children: [k, M, z] })),
                (Z[115] = O),
                (Z[116] = k),
                (Z[117] = M),
                (Z[118] = z),
                (Z[119] = W))
              : (W = Z[119]),
            Z[120] !== T || Z[121] !== I || Z[122] !== W
              ? (($ = (0, s.jsx)(h.lG, { open: !0, onOpenChange: T, contentProps: I, children: W })),
                (Z[120] = T),
                (Z[121] = I),
                (Z[122] = W),
                (Z[123] = $))
              : ($ = Z[123]),
            $
          )
        },
      },
    )
  },
  oBFw(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      r = a("fo2r"),
      i = a("meUz"),
      o = a("AApV"),
      l = a("VsZQ"),
      c = a("Uokk"),
      d = a("SPnB"),
      u = a("Kwur"),
      h = a("g2p6"),
      g = a("EmRE"),
      p = a("VMa7"),
      m = a("OX9U"),
      f = a("SZLI"),
      _ = a("ygO2"),
      A = a("ZtSy"),
      x = a("Ot7V"),
      y = a("bVeK"),
      C = a("X6Vn"),
      T = a("SGsN"),
      I = a("IdsJ"),
      O = a("OWtl"),
      E = a("pO0d"),
      v = a("Rf83")
    function k(e) {
      let t,
        a,
        m,
        k,
        w,
        j,
        S = (0, n.c)(29),
        { permission: R, allowed: b, locked: P, restrictedReason: L } = e,
        G = (0, r.gh)(O.u),
        M = (0, l.A)(),
        [U, D] = (0, o.useState)(!1),
        H = !1 === b && (!0 === P || !!L),
        q = !0 === b && "granted" === R,
        F = H
          ? "https://help.openai.com/en/articles/12315553-parental-controls-on-chatgpt-faq#location"
          : "https://help.openai.com/en/articles/9237897-chatgpt-search#location"
      S[0] !== F
        ? ((t = (e) =>
            (0, s.jsx)(A.G, {
              href: F,
              initiator: "external_link",
              appearance: "secondary",
              openTarget: "external-browser",
              children: e,
            })),
          (S[0] = F),
          (S[1] = t))
        : (t = S[1])
      let z = t
      if (H) {
        let e
        ;(S[2] !== z || S[3] !== L
          ? ((e = L
              ? (0, s.jsx)(c.A, {
                  id: "settings.chatGpt.dataControls.location.restrictedReason",
                  defaultMessage: "{reason} <link>Learn more</link>",
                  values: { reason: L, link: z },
                })
              : (0, s.jsx)(c.A, {
                  id: "settings.chatGpt.dataControls.location.restricted",
                  defaultMessage:
                    "Restricted by parental controls. ChatGPT won't use your device's location. <link>Learn more</link>",
                  values: { link: z },
                })),
            (S[2] = z),
            (S[3] = L),
            (S[4] = e))
          : (e = S[4]),
          (a = e))
      } else if (q) {
        let e
        ;(S[5] !== z
          ? ((e = (0, s.jsx)(c.A, {
              id: "settings.chatGpt.dataControls.location.granted",
              defaultMessage:
                "Allow ChatGPT to use your device's precise location when providing information. <link>Learn more</link>",
              values: { link: z },
            })),
            (S[5] = z),
            (S[6] = e))
          : (e = S[6]),
          (a = e))
      } else {
        let e
        ;(S[7] !== z
          ? ((e = (0, s.jsx)(c.A, {
              id: "settings.chatGpt.dataControls.location.promptOrDenied",
              defaultMessage:
                "When enabled, your location helps ChatGPT provide more relevant information, like local recommendations, news, and weather. <link>Learn more</link>",
              values: { link: z },
            })),
            (S[7] = z),
            (S[8] = e))
          : (e = S[8]),
          (a = e))
      }
      S[9] !== q
        ? ((m = q
            ? (0, s.jsx)(c.A, { id: "settings.chatGpt.dataControls.location.on", defaultMessage: "On" })
            : (0, s.jsx)(c.A, { id: "settings.chatGpt.dataControls.location.off", defaultMessage: "Off" })),
          (S[9] = q),
          (S[10] = m))
        : (m = S[10])
      let W = m
      S[11] !== b || S[12] !== M || S[13] !== G
        ? ((k = async function (e) {
            let t = G.get(h.Sk),
              a = G.get(d.chatGptAuthenticatedUserId$),
              s = G.get(d.o8),
              n = G.query.snapshot(h.s6),
              r = () => G.get(h.Sk) === t && G.get(d.chatGptAuthenticatedUserId$) === a && G.get(d.o8) === s
            try {
              let a = !e
              if (e && !1 === b) {
                let e = await n.fetch()
                if (
                  !r() ||
                  !G.get(g.a) ||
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
                  additionalHeaders: null == t ? void 0 : { "ChatGPT-Account-ID": t, [i.zBc]: t },
                  parameters: { query: { feature: "precise_location_allowed", value: e } },
                }),
                !e && (await n.cancel(), n.setData(N), r() && (0, I.q0)()),
                await n.invalidate()),
                e &&
                  r() &&
                  (await (0, f.Z)(
                    G,
                    "CHATGPT_PRECISE_LOCATION_ENTRY_POINT_SETTINGS",
                    "CHATGPT_LOCATION_PERMISSION_INTERACTION_STATUS_ROW",
                  )))
            } catch {
              r() &&
                G.get(T.Id).danger(
                  M.formatMessage({
                    id: "settings.chatGpt.dataControls.updateError",
                    defaultMessage: "Could not update data controls",
                  }),
                  { errorAnalytics: { toastId: "settings.chatGpt.dataControls.updateError" } },
                )
            }
          }),
          (S[11] = b),
          (S[12] = M),
          (S[13] = G),
          (S[14] = k))
        : (k = S[14])
      let $ = k
      return (
        S[15] !== b ||
        S[16] !== q ||
        S[17] !== F ||
        S[18] !== P ||
        S[19] !== U ||
        S[20] !== R ||
        S[21] !== H ||
        S[22] !== G ||
        S[23] !== W ||
        S[24] !== $
          ? ((w = (e) => {
              let { "aria-describedby": t } = e
              return H || q || (!0 === b && "denied" === R)
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsxs)(_.$, {
                        "aria-describedby": t,
                        color: "ghost",
                        size: "toolbar",
                        onClick: (e) => {
                          H || "denied" !== R
                            ? (0, x.PQ)({
                                event: e,
                                href: F,
                                initiator: "external_link",
                                openTarget: "external-browser",
                              })
                            : (0, C.qf)(G, p.ChatGptLocationPermissionDeniedDialog)
                        },
                        children: [W, (0, s.jsx)(y.uM3, {})],
                      }),
                      q &&
                        (0, s.jsx)(_.$, {
                          "aria-describedby": t,
                          color: "secondary",
                          size: "toolbar",
                          disabled: !0 === P || U,
                          loading: U,
                          onClick: () => {
                            ;(D(!0), $(!1).finally(() => D(!1)))
                          },
                          children: (0, s.jsx)(c.A, {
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
                    disabled: null == b || U,
                    loading: U,
                    onClick: () => {
                      ;(D(!0), $(!0).finally(() => D(!1)))
                    },
                    children: (0, s.jsx)(c.A, {
                      id: "chatgptConversations.preciseLocation.turnOn",
                      defaultMessage: "Turn on",
                    }),
                  })
            }),
            (S[15] = b),
            (S[16] = q),
            (S[17] = F),
            (S[18] = P),
            (S[19] = U),
            (S[20] = R),
            (S[21] = H),
            (S[22] = G),
            (S[23] = W),
            (S[24] = $),
            (S[25] = w))
          : (w = S[25]),
        S[26] !== a || S[27] !== w
          ? ((j = (0, s.jsx)(E.GC, { entry: v.AW.location, description: a, control: w })),
            (S[26] = a),
            (S[27] = w),
            (S[28] = j))
          : (j = S[28]),
        j
      )
    }
    function N(e) {
      return null == e ? e : { ...e, preciseLocationAllowed: !1 }
    }
    a.d(
      t,
      {},
      {
        y: function () {
          let e,
            t = (0, n.c)(5),
            a = (0, r.Ul)(g.a),
            { data: i } = (0, r.Ul)(h.s6),
            o = (0, r.Ul)(m.d)
          if (!a) return null
          let l = o ?? null,
            c = i?.preciseLocationAllowed,
            d = i?.amphoraLocks?.precise_location_allowed,
            u = i?.preciseLocationRestrictedReason
          return (
            t[0] !== l || t[1] !== c || t[2] !== d || t[3] !== u
              ? ((e = (0, s.jsx)(k, { permission: l, allowed: c, locked: d, restrictedReason: u })),
                (t[0] = l),
                (t[1] = c),
                (t[2] = d),
                (t[3] = u),
                (t[4] = e))
              : (e = t[4]),
            e
          )
        },
      },
    )
  },
  sPCu(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      r = a("V6y6"),
      i = a("Qj3r"),
      o = a("JOAf"),
      l = a("N1y6"),
      c = a("wBBm"),
      d = a("fo2r"),
      u = a("meUz"),
      h = a("AApV"),
      g = a("VsZQ"),
      p = a("Uokk"),
      m = a("H5Qk"),
      f = a("SPnB"),
      _ = a("Kwur"),
      A = a("jEN2"),
      x = a("ygO2"),
      y = a("fUne"),
      C = a("mUDD"),
      T = a("ZtSy"),
      I = a("bVeK"),
      O = a("wZQ4"),
      E = a("RNul"),
      v = a("SGsN"),
      k = a("OWtl"),
      N = a("rvFo")
    let w = new URL(u.WaA).origin
    function j(e) {
      let t,
        a,
        u,
        m,
        f,
        _,
        A,
        T,
        I,
        E,
        j,
        D,
        H,
        F,
        z,
        W,
        $,
        Z,
        B,
        Y,
        K,
        V,
        Q,
        J,
        X,
        ee,
        et,
        ea,
        es,
        en,
        er,
        ei,
        eo,
        el,
        ec,
        ed,
        eu,
        eh,
        eg,
        ep = (0, n.c)(121),
        { accountId: em, open: ef, onCloseAutoFocus: e_, onOpenChange: eA, triggerContent: ex } = e,
        ey = (0, d.gh)(k.u),
        eC = (0, g.A)(),
        eT = (0, r.jE)(),
        [eI, eO] = (0, h.useState)(!1),
        eE = (0, h.useRef)(null)
      ep[0] !== em ? ((t = ["chatgpt-shared-links", em]), (ep[0] = em), (ep[1] = t)) : (t = ep[1])
      let ev = t
      ;(ep[2] !== ev ? ((a = [...ev, "conversations"]), (ep[2] = ev), (ep[3] = a)) : (a = ep[3]),
        ep[4] !== ef || ep[5] !== a
          ? ((u = { enabled: ef, queryKey: a, queryFn: M, staleTime: N.D.ONE_MINUTE }),
            (ep[4] = ef),
            (ep[5] = a),
            (ep[6] = u))
          : (u = ep[6]))
      let ek = (0, i.I)(u)
      ;(ep[7] !== ev ? ((m = [...ev, "textdocs"]), (ep[7] = ev), (ep[8] = m)) : (m = ep[8]),
        ep[9] !== ef || ep[10] !== m
          ? ((f = { enabled: ef, queryKey: m, queryFn: G, staleTime: N.D.ONE_MINUTE }),
            (ep[9] = ef),
            (ep[10] = m),
            (ep[11] = f))
          : (f = ep[11]))
      let eN = (0, i.I)(f),
        ew = (0, h.useRef)(null)
      ;(ep[12] !== ev ? ((_ = [...ev, "posts"]), (ep[12] = ev), (ep[13] = _)) : (_ = ep[13]),
        ep[14] !== ef || ep[15] !== _
          ? ((A = {
              enabled: ef,
              queryKey: _,
              initialPageParam: void 0,
              queryFn: L,
              getNextPageParam: P,
              staleTime: N.D.ONE_MINUTE,
            }),
            (ep[14] = ef),
            (ep[15] = _),
            (ep[16] = A))
          : (A = ep[16]))
      let ej = (0, o.q)(A)
      ep[17] !== ev ? ((T = [...ev, "delete-all"]), (ep[17] = ev), (ep[18] = T)) : (T = ep[18])
      let eS = T
      ep[19] !== eS ? ((I = { mutationKey: eS, exact: !0 }), (ep[19] = eS), (ep[20] = I)) : (I = ep[20])
      let eR = (0, l.l)(I) > 0
      ;(ep[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((E = () => {
            eO(!1)
          }),
          (ep[21] = E))
        : (E = ep[21]),
        ep[22] !== eC || ep[23] !== ey
          ? ((j = () => {
              ey.get(v.Id).danger(
                eC.formatMessage({
                  id: "settings.chatGpt.sharedLinks.deleteAllError",
                  defaultMessage: "Could not delete shared links",
                }),
                { errorAnalytics: { toastId: "delete_all_shared_links_failed" } },
              )
            }),
            (ep[22] = eC),
            (ep[23] = ey),
            (ep[24] = j))
          : (j = ep[24]),
        ep[25] !== eT || ep[26] !== ev
          ? ((D = () => eT.invalidateQueries({ queryKey: ev })), (ep[25] = eT), (ep[26] = ev), (ep[27] = D))
          : (D = ep[27]),
        ep[28] !== eS || ep[29] !== j || ep[30] !== D
          ? ((H = { mutationKey: eS, mutationFn: q, onSuccess: E, onError: j, onSettled: D }),
            (ep[28] = eS),
            (ep[29] = j),
            (ep[30] = D),
            (ep[31] = H))
          : (H = ep[31]))
      let { mutate: eb } = (0, c.n)(H)
      if (ep[32] !== em || ep[33] !== ef || ep[34] !== ek || ep[35] !== ej || ep[36] !== eN) {
        let e,
          t,
          a = ej.data?.pages.flatMap(b) ?? [],
          n = ej.hasNextPage ? a.reduce(R, 1 / 0) : -1 / 0
        if (
          (ep[41] !== ek.data?.items
            ? ((e = ek.data?.items ?? []), (ep[41] = ek.data?.items), (ep[42] = e))
            : (e = ep[42]),
          ep[43] !== eN.data?.shared_textdocs
            ? ((t = eN.data?.shared_textdocs ?? []), (ep[43] = eN.data?.shared_textdocs), (ep[44] = t))
            : (t = ep[44]),
          ($ = (function ({ conversations: e, posts: t, textdocs: a }) {
            return [
              ...e.map((e) => ({
                href: `${w}/share/${null == e.workspace_id ? "" : "e/"}${encodeURIComponent(e.id)}`,
                id: e.id,
                kind: "conversation",
                sharedAt: null == e.create_time ? 0 : Date.parse(e.create_time),
                title: e.title ?? null,
                type: "chat",
              })),
              ...a.map((e) => ({
                href: `${w}/canvas/shared/${encodeURIComponent(e.shared_textdoc_id)}`,
                id: e.shared_textdoc_id,
                kind: "textdoc",
                sharedAt: Date.parse(e.created_at),
                title: e.name,
                type: "canvas",
              })),
              ...t.map((e) => {
                var t
                return {
                  href: e.permalink ?? `${w}/s/${encodeURIComponent(e.id)}`,
                  id: e.id,
                  kind: "post",
                  sharedAt: 1e3 * e.posted_at,
                  title: e.text,
                  type:
                    (t = e).id.startsWith("task_") || t.id.startsWith("shareauto_")
                      ? "task"
                      : t.attachments.some((e) => "media_generation" === e.kind)
                        ? "image"
                        : "post",
                }
              }),
            ].sort((e, t) => t.sharedAt - e.sharedAt)
          })({ conversations: e, posts: a, textdocs: t }).filter((e) => e.sharedAt >= n)),
          (W = ek.isLoading || eN.isLoading || ej.isLoading),
          (z = ek.isError || eN.isError || (ej.isError && !ej.isFetchNextPageError)),
          W)
        ) {
          let e
          ;(ep[45] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                className: "py-8 text-center text-sm text-secondary",
                role: "status",
                children: (0, s.jsx)(p.A, {
                  id: "settings.chatGpt.sharedLinks.loading",
                  defaultMessage: "Loading shared links\u2026",
                }),
              })),
              (ep[45] = e))
            : (e = ep[45]),
            (F = e))
        } else if (z) {
          let e, t, a, n
          ;(ep[46] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                role: "alert",
                children: (0, s.jsx)(p.A, {
                  id: "settings.chatGpt.sharedLinks.loadError",
                  defaultMessage: "Could not load shared links",
                }),
              })),
              (ep[46] = e))
            : (e = ep[46]),
            ep[47] !== ek || ep[48] !== ej || ep[49] !== eN
              ? ((t = () => {
                  Promise.all([ek.refetch(), eN.refetch(), ej.refetch()])
                }),
                (ep[47] = ek),
                (ep[48] = ej),
                (ep[49] = eN),
                (ep[50] = t))
              : (t = ep[50]),
            ep[51] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, s.jsx)(p.A, { id: "common.retry", defaultMessage: "Retry" })), (ep[51] = a))
              : (a = ep[51]),
            ep[52] !== t
              ? ((n = (0, s.jsxs)("div", {
                  className: "flex flex-col items-center gap-3 py-8 text-center",
                  children: [e, (0, s.jsx)(x.$, { color: "secondary", onClick: t, children: a })],
                })),
                (ep[52] = t),
                (ep[53] = n))
              : (n = ep[53]),
            (F = n))
        } else if (0 !== $.length || ej.hasNextPage) {
          let e, t, a, n, r, i, o, l
          ;(ep[55] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("th", {
                className: "px-3 py-2 text-start font-medium",
                scope: "col",
                children: (0, s.jsx)(p.A, { id: "settings.chatGpt.sharedLinks.name", defaultMessage: "Name" }),
              })),
              (ep[55] = e))
            : (e = ep[55]),
            ep[56] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)("th", {
                  className: "px-3 py-2 text-start font-medium",
                  scope: "col",
                  children: (0, s.jsx)(p.A, { id: "settings.chatGpt.sharedLinks.type", defaultMessage: "Type" }),
                })),
                (ep[56] = t))
              : (t = ep[56]),
            ep[57] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, s.jsx)("th", {
                  className: "px-3 py-2 text-start font-medium",
                  scope: "col",
                  children: (0, s.jsx)(p.A, {
                    id: "settings.chatGpt.sharedLinks.dateShared",
                    defaultMessage: "Date shared",
                  }),
                })),
                (ep[57] = a))
              : (a = ep[57]),
            ep[58] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, s.jsx)("thead", {
                  className:
                    "sticky top-0 border-b border-default bg-surface text-codex-description select-none max-sm:sr-only",
                  children: (0, s.jsxs)("tr", {
                    children: [
                      e,
                      t,
                      a,
                      (0, s.jsx)("th", {
                        className: "w-px px-3 py-2",
                        scope: "col",
                        children: (0, s.jsx)("span", {
                          className: "sr-only",
                          children: (0, s.jsx)(p.A, {
                            id: "settings.chatGpt.sharedLinks.actions",
                            defaultMessage: "Actions",
                          }),
                        }),
                      }),
                    ],
                  }),
                })),
                (ep[58] = n))
              : (n = ep[58]),
            ep[59] !== em
              ? ((r = (e) => (0, s.jsx)(U, { accountId: em, sharedLink: e }, `${em}:${e.kind}:${e.id}`)),
                (ep[59] = em),
                (ep[60] = r))
              : (r = ep[60]))
          let c = (0, s.jsx)("tbody", { className: "max-sm:block", children: $.map(r) })
          ;(ep[61] !== c
            ? ((i = (0, s.jsxs)("table", {
                className: "w-full border-collapse text-start text-sm max-sm:block",
                children: [n, c],
              })),
              (ep[61] = c),
              (ep[62] = i))
            : (i = ep[62]),
            ep[63] !== ef || ep[64] !== ej
              ? ((o = ej.isFetchNextPageError
                  ? (0, s.jsx)(x.$, {
                      color: "secondary",
                      onClick: () => void ej.fetchNextPage(),
                      children: (0, s.jsx)(p.A, { id: "common.retry", defaultMessage: "Retry" }),
                    })
                  : (0, s.jsx)(O.D, {
                      hasNextPage: ef && ej.hasNextPage,
                      isFetchingNextPage: ej.isFetchingNextPage,
                      onLoadNextPage: () => void ej.fetchNextPage({ cancelRefetch: !1 }),
                      rootRef: ew,
                    })),
                (ep[63] = ef),
                (ep[64] = ej),
                (ep[65] = o))
              : (o = ep[65]),
            ep[66] !== i || ep[67] !== o
              ? ((l = (0, s.jsxs)("div", {
                  ref: ew,
                  className: "scroll-py-2 overflow-auto rounded-xl border border-default sm:scroll-pt-16",
                  children: [i, o],
                })),
                (ep[66] = i),
                (ep[67] = o),
                (ep[68] = l))
              : (l = ep[68]),
            (F = l))
        } else {
          let e
          ;(ep[54] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                className: "py-8 text-center text-sm text-secondary",
                children: (0, s.jsx)(p.A, {
                  id: "settings.chatGpt.sharedLinks.empty",
                  defaultMessage: "You have no shared links",
                }),
              })),
              (ep[54] = e))
            : (e = ep[54]),
            (F = e))
        }
        ;((ep[32] = em),
          (ep[33] = ef),
          (ep[34] = ek),
          (ep[35] = ej),
          (ep[36] = eN),
          (ep[37] = F),
          (ep[38] = z),
          (ep[39] = W),
          (ep[40] = $))
      } else ((F = ep[37]), (z = ep[38]), (W = ep[39]), ($ = ep[40]))
      ;(ep[69] !== e_ ? ((Z = { onCloseAutoFocus: e_ }), (ep[69] = e_), (ep[70] = Z)) : (Z = ep[70]),
        ep[71] !== eR || ep[72] !== eA
          ? ((B = (e) => {
              eR || (e || eO(!1), eA(e))
            }),
            (ep[71] = eR),
            (ep[72] = eA),
            (ep[73] = B))
          : (B = ep[73]),
        ep[74] === Symbol.for("react.memo_cache_sentinel")
          ? ((Y = (0, s.jsx)(y.L3, {
              className: "heading-dialog mx-5 mt-5 shrink-0 font-semibold wrap-anywhere ltr:pe-7 rtl:ps-7",
              children: (0, s.jsx)(p.A, { id: "settings.chatGpt.sharedLinks.title", defaultMessage: "Shared links" }),
            })),
            (ep[74] = Y))
          : (Y = ep[74]),
        ep[75] === Symbol.for("react.memo_cache_sentinel")
          ? ((K = (0, s.jsx)(y.rr, {
              className: "text-codex-description",
              children: (0, s.jsx)(p.A, {
                id: "settings.chatGpt.sharedLinks.description",
                defaultMessage:
                  "Anyone with a shared link can view the shared image, message, chat, or scheduled task. Deleting a shared link stops others from viewing that shared content. It does not delete your original content. <link>Learn more</link>",
                values: { link: S },
              }),
            })),
            (ep[75] = K))
          : (K = ep[75]),
        ep[76] !== F
          ? ((V = (0, s.jsx)("div", { className: "mt-4 flex min-h-32 flex-1 flex-col", children: F })),
            (ep[76] = F),
            (ep[77] = V))
          : (V = ep[77]),
        ep[78] !== eR || ep[79] !== z || ep[80] !== W || ep[81] !== $
          ? ((Q =
              W || z || !($.length > 0)
                ? null
                : (0, s.jsx)(C.Es, {
                    expandSingleButton: !1,
                    children: (0, s.jsx)(x.$, {
                      ref: eE,
                      className: "max-w-full wrap-anywhere whitespace-normal!",
                      color: "danger",
                      disabled: eR,
                      onClick: () => eO(!0),
                      children: (0, s.jsx)(p.A, {
                        id: "settings.chatGpt.sharedLinks.deleteAll",
                        defaultMessage: "Delete all shared links",
                      }),
                    }),
                  })),
            (ep[78] = eR),
            (ep[79] = z),
            (ep[80] = W),
            (ep[81] = $),
            (ep[82] = Q))
          : (Q = ep[82]),
        ep[83] !== V || ep[84] !== Q
          ? ((J = (0, s.jsxs)(C.R4, { className: "flex-1 overflow-y-auto pt-1", children: [K, V, Q] })),
            (ep[83] = V),
            (ep[84] = Q),
            (ep[85] = J))
          : (J = ep[85]),
        ep[86] !== ef || ep[87] !== Z || ep[88] !== B || ep[89] !== J || ep[90] !== ex
          ? ((X = (0, s.jsxs)(y.lG, {
              open: ef,
              triggerContent: ex,
              contentProps: Z,
              onOpenChange: B,
              contentClassName: "flex flex-col",
              size: "xwideTall",
              variant: "chatgpt",
              children: [Y, J],
            })),
            (ep[86] = ef),
            (ep[87] = Z),
            (ep[88] = B),
            (ep[89] = J),
            (ep[90] = ex),
            (ep[91] = X))
          : (X = ep[91]))
      let eP = ef && (eI || eR)
      ep[92] !== eR
        ? ((ee = (e) => {
            eR || eO(e)
          }),
          (ep[92] = eR),
          (ep[93] = ee))
        : (ee = ep[93])
      let eL = !eR
      return (
        ep[94] === Symbol.for("react.memo_cache_sentinel")
          ? ((et = {
              onCloseAutoFocus: (e) => {
                ;(e.preventDefault(), document.activeElement === document.body && eE.current?.focus())
              },
            }),
            (ep[94] = et))
          : (et = ep[94]),
        ep[95] !== eb || ep[96] !== eR
          ? ((ea = (e) => {
              ;(e.preventDefault(), eR || (e.currentTarget.closest('[role="dialog"]')?.focus(), eb()))
            }),
            (ep[95] = eb),
            (ep[96] = eR),
            (ep[97] = ea))
          : (ea = ep[97]),
        ep[98] === Symbol.for("react.memo_cache_sentinel")
          ? ((es = (0, s.jsx)(C.c7, {
              title: (0, s.jsx)(y.L3, {
                children: (0, s.jsx)(p.A, {
                  id: "settings.chatGpt.sharedLinks.deleteAllConfirmTitle",
                  defaultMessage: "Delete all shared links?",
                }),
              }),
            })),
            (ep[98] = es))
          : (es = ep[98]),
        ep[99] === Symbol.for("react.memo_cache_sentinel")
          ? ((en = (0, s.jsx)(y.rr, {
              asChild: !0,
              children: (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, s.jsx)(p.A, {
                  id: "settings.chatGpt.sharedLinks.deleteAllConfirmDescription",
                  defaultMessage:
                    "People with these links will no longer be able to view the shared content. Your original content will not be deleted.",
                }),
              }),
            })),
            (ep[99] = en))
          : (en = ep[99]),
        ep[100] === Symbol.for("react.memo_cache_sentinel")
          ? ((er = () => eO(!1)),
            (ei = (0, s.jsx)(p.A, { id: "common.cancel", defaultMessage: "Cancel" })),
            (ep[100] = er),
            (ep[101] = ei))
          : ((er = ep[100]), (ei = ep[101])),
        ep[102] !== eR
          ? ((eo = (0, s.jsx)(x.$, { color: "secondary", disabled: eR, type: "button", onClick: er, children: ei })),
            (ep[102] = eR),
            (ep[103] = eo))
          : (eo = ep[103]),
        ep[104] === Symbol.for("react.memo_cache_sentinel")
          ? ((el = (0, s.jsx)(p.A, {
              id: "settings.chatGpt.sharedLinks.deleteAllConfirm",
              defaultMessage: "Delete all",
            })),
            (ep[104] = el))
          : (el = ep[104]),
        ep[105] !== eR
          ? ((ec = (0, s.jsx)(x.$, { color: "dangerSolid", loading: eR, type: "submit", children: el })),
            (ep[105] = eR),
            (ep[106] = ec))
          : (ec = ep[106]),
        ep[107] !== eo || ep[108] !== ec
          ? ((ed = (0, s.jsxs)(C.Es, { children: [eo, ec] })), (ep[107] = eo), (ep[108] = ec), (ep[109] = ed))
          : (ed = ep[109]),
        ep[110] !== ea || ep[111] !== ed
          ? ((eu = (0, s.jsxs)(C.R4, { as: "form", onSubmit: ea, children: [es, en, ed] })),
            (ep[110] = ea),
            (ep[111] = ed),
            (ep[112] = eu))
          : (eu = ep[112]),
        ep[113] !== eP || ep[114] !== ee || ep[115] !== eL || ep[116] !== eu
          ? ((eh = (0, s.jsx)(y.lG, {
              open: eP,
              onOpenChange: ee,
              showDialogClose: eL,
              contentProps: et,
              children: eu,
            })),
            (ep[113] = eP),
            (ep[114] = ee),
            (ep[115] = eL),
            (ep[116] = eu),
            (ep[117] = eh))
          : (eh = ep[117]),
        ep[118] !== X || ep[119] !== eh
          ? ((eg = (0, s.jsxs)(s.Fragment, { children: [X, eh] })), (ep[118] = X), (ep[119] = eh), (ep[120] = eg))
          : (eg = ep[120]),
        eg
      )
    }
    function S(e) {
      return (0, s.jsx)(
        T.G,
        {
          appearance: "secondary",
          href: "https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq",
          initiator: "open_in_browser_bridge",
          isBrowserEnabled: !1,
          openTarget: "external-browser",
          children: e,
        },
        "learn-more",
      )
    }
    function R(e, t) {
      return Math.min(e, 1e3 * t.posted_at)
    }
    function b(e) {
      return e.items
    }
    function P(e) {
      return e.cursor ?? void 0
    }
    function L(e) {
      let { pageParam: t, signal: a } = e
      return _.Request.safeGet("/share/posts/mine", { parameters: { query: { limit: 10, cursor: t } }, signal: a })
    }
    function G() {
      return _.Request.safeGet("/shared_textdocs")
    }
    function M() {
      return _.Request.safeGet("/shared_conversations", { parameters: { query: { order: "created" } } })
    }
    function U(e) {
      let t,
        a,
        i,
        o,
        u,
        h,
        f,
        A,
        y,
        C,
        O,
        N,
        w,
        j,
        S,
        R,
        b = (0, n.c)(49),
        { accountId: P, sharedLink: L } = e,
        G = (0, d.gh)(k.u),
        M = (0, g.A)(),
        U = (0, r.jE)()
      b[0] !== P || b[1] !== L.id || b[2] !== L.kind
        ? ((t = ["chatgpt-shared-links", P, "delete", L.kind, L.id]),
          (b[0] = P),
          (b[1] = L.id),
          (b[2] = L.kind),
          (b[3] = t))
        : (t = b[3])
      let D = t
      b[4] !== D ? ((a = { mutationKey: D, exact: !0 }), (b[4] = D), (b[5] = a)) : (a = b[5])
      let q = (0, l.l)(a) > 0
      ;(b[6] !== L.id || b[7] !== L.kind
        ? ((i = async () => {
            switch (L.kind) {
              case "conversation":
                await _.Request.safeDelete("/share/{shared_conversation_id}", {
                  parameters: { path: { shared_conversation_id: L.id } },
                })
                break
              case "textdoc":
                await _.Request.safeDelete("/textdoc/shared/{shared_textdoc_id}", {
                  parameters: { path: { shared_textdoc_id: L.id } },
                })
                break
              case "post":
                await _.Request.safeDelete("/share/post/{post_id}", { parameters: { path: { post_id: L.id } } })
            }
          }),
          (b[6] = L.id),
          (b[7] = L.kind),
          (b[8] = i))
        : (i = b[8]),
        b[9] !== P || b[10] !== U
          ? ((o = () => U.invalidateQueries({ queryKey: ["chatgpt-shared-links", P] })),
            (b[9] = P),
            (b[10] = U),
            (b[11] = o))
          : (o = b[11]),
        b[12] !== M || b[13] !== G || b[14] !== L.kind
          ? ((u = () => {
              G.get(v.Id).danger(
                M.formatMessage({
                  id: "settings.chatGpt.sharedLinks.deleteError",
                  defaultMessage: "Could not delete shared link",
                }),
                {
                  errorAnalytics: {
                    toastId: "post" === L.kind ? "delete_shared_post_failed" : "delete_shared_link_failed",
                  },
                },
              )
            }),
            (b[12] = M),
            (b[13] = G),
            (b[14] = L.kind),
            (b[15] = u))
          : (u = b[15]),
        b[16] !== D || b[17] !== i || b[18] !== o || b[19] !== u
          ? ((h = { mutationKey: D, mutationFn: i, onSuccess: o, onError: u }),
            (b[16] = D),
            (b[17] = i),
            (b[18] = o),
            (b[19] = u),
            (b[20] = h))
          : (h = b[20]))
      let { mutate: F } = (0, c.n)(h),
        z = L.title ?? L.href
      return (
        b[21] !== L.title
          ? ((f =
              L.title ??
              (0, s.jsx)(p.A, { id: "settings.chatGpt.sharedLinks.fallbackName", defaultMessage: "Shared link" })),
            (b[21] = L.title),
            (b[22] = f))
          : (f = b[22]),
        b[23] !== L.href || b[24] !== z || b[25] !== f
          ? ((A = (0, s.jsx)("td", {
              className: "w-1/2 px-3 py-2 max-sm:col-start-1 max-sm:w-auto max-sm:pb-0",
              children: (0, s.jsx)(T.G, {
                className: "block wrap-anywhere underline",
                href: L.href,
                initiator: "open_in_browser_bridge",
                isBrowserEnabled: !1,
                openTarget: "external-browser",
                title: z,
                children: f,
              }),
            })),
            (b[23] = L.href),
            (b[24] = z),
            (b[25] = f),
            (b[26] = A))
          : (A = b[26]),
        b[27] !== L.type
          ? ((y = (0, s.jsx)("td", {
              className: "px-3 py-2 text-secondary max-sm:col-start-1 max-sm:py-0",
              children: (0, s.jsx)(H, { type: L.type }),
            })),
            (b[27] = L.type),
            (b[28] = y))
          : (y = b[28]),
        b[29] !== L.sharedAt
          ? ((C =
              L.sharedAt > 0
                ? (0, s.jsx)(m.XU, { value: L.sharedAt, day: "numeric", month: "long", year: "numeric" })
                : null),
            (b[29] = L.sharedAt),
            (b[30] = C))
          : (C = b[30]),
        b[31] !== C
          ? ((O = (0, s.jsx)("td", {
              className: "px-3 py-2 text-secondary max-sm:col-start-1 max-sm:pt-0",
              children: C,
            })),
            (b[31] = C),
            (b[32] = O))
          : (O = b[32]),
        b[33] !== M
          ? ((N = M.formatMessage({ id: "settings.chatGpt.sharedLinks.delete", defaultMessage: "Delete shared link" })),
            (b[33] = M),
            (b[34] = N))
          : (N = b[34]),
        b[35] !== F ? ((w = () => F()), (b[35] = F), (b[36] = w)) : (w = b[36]),
        b[37] !== q
          ? ((j = q ? (0, s.jsx)(E.y, { className: "size-4" }) : (0, s.jsx)(I.cSG, {})), (b[37] = q), (b[38] = j))
          : (j = b[38]),
        b[39] !== q || b[40] !== N || b[41] !== w || b[42] !== j
          ? ((S = (0, s.jsx)("td", {
              className: "px-3 py-2 text-end max-sm:col-start-2 max-sm:row-span-3 max-sm:row-start-1 max-sm:self-start",
              children: (0, s.jsx)(x.$, {
                "aria-busy": q,
                "aria-label": N,
                color: "ghost",
                disabled: q,
                onClick: w,
                size: "icon",
                children: j,
              }),
            })),
            (b[39] = q),
            (b[40] = N),
            (b[41] = w),
            (b[42] = j),
            (b[43] = S))
          : (S = b[43]),
        b[44] !== y || b[45] !== O || b[46] !== S || b[47] !== A
          ? ((R = (0, s.jsxs)("tr", {
              className: "border-b border-default last:border-b-0 max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_auto]",
              children: [A, y, O, S],
            })),
            (b[44] = y),
            (b[45] = O),
            (b[46] = S),
            (b[47] = A),
            (b[48] = R))
          : (R = b[48]),
        R
      )
    }
    let D = (0, m.YK)({
      canvas: { id: "settings.chatGpt.sharedLinks.type.canvas", defaultMessage: "Canvas" },
      chat: { id: "settings.chatGpt.sharedLinks.type.chat", defaultMessage: "Chat" },
      image: { id: "settings.chatGpt.sharedLinks.type.image", defaultMessage: "Image" },
      post: { id: "settings.chatGpt.sharedLinks.type.post", defaultMessage: "Post" },
      task: { id: "settings.chatGpt.sharedLinks.type.task", defaultMessage: "Scheduled task" },
    })
    function H(e) {
      let t,
        a = (0, n.c)(2),
        { type: r } = e,
        i = D[r]
      return (a[0] !== i ? ((t = (0, s.jsx)(p.A, { ...i })), (a[0] = i), (a[1] = t)) : (t = a[1]), t)
    }
    async function q() {
      let e = (
        await Promise.allSettled([
          _.Request.safeDelete("/share/all", { requestBody: { confirm: !0 } }),
          _.Request.safeDelete("/shared_textdocs", {}),
          _.Request.safeDelete("/share/posts/mine", {}),
        ])
      ).find((e) => "rejected" === e.status)
      if (null != e) throw e.reason
    }
    a.d(
      t,
      {},
      {
        SharedLinksModal: function (e) {
          let t,
            a,
            r,
            i = (0, n.c)(9),
            { accountId: o, onClose: l } = e,
            c = (0, d.Ul)(f.chatGptAuthenticatedAccountId$) === o
          return (
            i[0] !== c
              ? ((t = (e) => {
                  ;(e.preventDefault(), c && document.activeElement === document.body && (0, A.xJ)())
                }),
                (i[0] = c),
                (i[1] = t))
              : (t = i[1]),
            i[2] !== l
              ? ((a = (e) => {
                  e || l()
                }),
                (i[2] = l),
                (i[3] = a))
              : (a = i[3]),
            i[4] !== o || i[5] !== c || i[6] !== t || i[7] !== a
              ? ((r = (0, s.jsx)(j, { accountId: o, open: c, onCloseAutoFocus: t, onOpenChange: a })),
                (i[4] = o),
                (i[5] = c),
                (i[6] = t),
                (i[7] = a),
                (i[8] = r))
              : (r = i[8]),
            r
          )
        },
        V: j,
      },
    )
  },
  pO0d(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      r = a("VsZQ"),
      i = a("Uokk"),
      o = a("AWNZ"),
      l = a("DDOY")
    function c(e, t) {
      return void 0 !== t || null == e.description ? t : (0, s.jsx)(d, { title: e.description })
    }
    function d(e) {
      let t,
        a = (0, n.c)(2),
        { title: r } = e
      return (
        a[0] !== r
          ? ((t =
              "localizedText" in r ? (0, s.jsx)(s.Fragment, { children: r.localizedText }) : (0, s.jsx)(i.A, { ...r })),
            (a[0] = r),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    a.d(
      t,
      {},
      {
        Ct: d,
        GC: function (e) {
          let t,
            a,
            r,
            i,
            l,
            u,
            h,
            g,
            p,
            m = (0, n.c)(19)
          m[0] !== e
            ? (({ entry: a, anchored: l, description: t, renderLabel: i, ...r } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = a),
              (m[3] = r),
              (m[4] = i),
              (m[5] = l))
            : ((t = m[1]), (a = m[2]), (r = m[3]), (i = m[4]), (l = m[5]))
          let f = void 0 === l || l
          m[6] !== a.title ? ((u = (0, s.jsx)(d, { title: a.title })), (m[6] = a.title), (m[7] = u)) : (u = m[7])
          let _ = u,
            A = f ? a.id : void 0
          return (
            m[8] !== _ || m[9] !== i ? ((h = null == i ? _ : i(_)), (m[8] = _), (m[9] = i), (m[10] = h)) : (h = m[10]),
            m[11] !== t || m[12] !== a ? ((g = c(a, t)), (m[11] = t), (m[12] = a), (m[13] = g)) : (g = m[13]),
            m[14] !== r || m[15] !== A || m[16] !== h || m[17] !== g
              ? ((p = (0, s.jsx)(o.ic, { ...r, searchAnchor: A, label: h, description: g })),
                (m[14] = r),
                (m[15] = A),
                (m[16] = h),
                (m[17] = g),
                (m[18] = p))
              : (p = m[18]),
            p
          )
        },
        ek: function (e) {
          let t,
            a,
            i = (0, n.c)(8),
            { entry: o, anchored: c, className: d, children: u } = e,
            h = void 0 === c || c,
            g = (0, r.A)()
          return (
            i[0] !== h || i[1] !== o || i[2] !== g
              ? ((t = h && {
                  id: o.id,
                  "data-settings-search-entry": o.id,
                  tabIndex: -1,
                  role: "group",
                  "aria-label": (0, l.hz)(g, o.title),
                }),
                (i[0] = h),
                (i[1] = o),
                (i[2] = g),
                (i[3] = t))
              : (t = i[3]),
            i[4] !== u || i[5] !== d || i[6] !== t
              ? ((a = (0, s.jsx)("div", { ...t, className: d, children: u })),
                (i[4] = u),
                (i[5] = d),
                (i[6] = t),
                (i[7] = a))
              : (a = i[7]),
            a
          )
        },
        iu: function (e) {
          let t,
            a,
            r,
            i = (0, n.c)(6)
          return (
            i[0] !== e ? (({ action: t, ...a } = e), (i[0] = e), (i[1] = t), (i[2] = a)) : ((t = i[1]), (a = i[2])),
            i[3] !== t || i[4] !== a
              ? ((r = (0, s.jsx)(o.ic, { ...a, control: t })), (i[3] = t), (i[4] = a), (i[5] = r))
              : (r = i[5]),
            r
          )
        },
        kk: function (e) {
          let t,
            a,
            r,
            i,
            l,
            u,
            h,
            g,
            p,
            m = (0, n.c)(19)
          m[0] !== e
            ? (({ entry: a, anchored: l, description: t, renderLabel: i, ...r } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = a),
              (m[3] = r),
              (m[4] = i),
              (m[5] = l))
            : ((t = m[1]), (a = m[2]), (r = m[3]), (i = m[4]), (l = m[5]))
          let f = void 0 === l || l
          m[6] !== a.title ? ((u = (0, s.jsx)(d, { title: a.title })), (m[6] = a.title), (m[7] = u)) : (u = m[7])
          let _ = u,
            A = f ? a.id : void 0
          return (
            m[8] !== _ || m[9] !== i ? ((h = null == i ? _ : i(_)), (m[8] = _), (m[9] = i), (m[10] = h)) : (h = m[10]),
            m[11] !== t || m[12] !== a ? ((g = c(a, t)), (m[11] = t), (m[12] = a), (m[13] = g)) : (g = m[13]),
            m[14] !== r || m[15] !== A || m[16] !== h || m[17] !== g
              ? ((p = (0, s.jsx)(o.kG, { ...r, searchAnchor: A, label: h, description: g })),
                (m[14] = r),
                (m[15] = A),
                (m[16] = h),
                (m[17] = g),
                (m[18] = p))
              : (p = m[18]),
            p
          )
        },
      },
    )
  },
  BSnr(e, t, a) {
    a.d(t, { X: () => i })
    var s = a("alUj"),
      n = a("niyd"),
      r = a("on57")
    let i = Object.assign(
      function (e) {
        let t,
          a,
          i = (0, n.c)(6),
          { children: o, id: l, className: c } = e
        return (
          i[0] !== c ? ((t = (0, r.A)("flex flex-col", c)), (i[0] = c), (i[1] = t)) : (t = i[1]),
          i[2] !== o || i[3] !== l || i[4] !== t
            ? ((a = (0, s.jsx)("section", { id: l, className: t, children: o })),
              (i[2] = o),
              (i[3] = l),
              (i[4] = t),
              (i[5] = a))
            : (a = i[5]),
          a
        )
      },
      {
        Header: function (e) {
          let t,
            a,
            i,
            o,
            l,
            c,
            d,
            u = (0, n.c)(36),
            {
              title: h,
              subtitle: g,
              actions: p,
              actionsAlignment: m,
              className: f,
              size: _,
              showDivider: A,
              titleGap: x,
              spacing: y,
              subtitlePlacement: C,
              subtitleWrap: T,
            } = e,
            I = void 0 === _ ? "default" : _,
            O = void 0 === y ? "default" : y,
            E = void 0 === C ? "below-title" : C,
            v = void 0 === T ? "balance" : T,
            k = null != h,
            N = null != g,
            w = null != p,
            j = "compact" === I
          u[0] !== j || u[1] !== I || u[2] !== g || u[3] !== E || u[4] !== v
            ? ((t = g
                ? (0, s.jsx)("div", {
                    className: (0, r.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === v ? "text-balance" : "text-wrap",
                      j && "text-xs leading-4",
                      "overview" === I && "text-settings-overview-subtitle",
                      !j && "overview" !== I && "text-sm leading-[18px]",
                      "below-header" === E && "w-full",
                    ),
                    children: g,
                  })
                : null),
              (u[0] = j),
              (u[1] = I),
              (u[2] = g),
              (u[3] = E),
              (u[4] = v),
              (u[5] = t))
            : (t = u[5])
          let S = t
          if (!k && !N && !w) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(s.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let R =
              k &&
              (void 0 === A || A) &&
              "overview" !== I &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            b = "below-header" === E ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            P = N && "compact" === O && "pb-2",
            L = N && "compact" !== O && "pb-3",
            G = !N && "overview" === I && "items-center pb-3"
          u[7] !== f ||
          u[8] !== N ||
          u[9] !== j ||
          u[10] !== I ||
          u[11] !== O ||
          u[12] !== P ||
          u[13] !== L ||
          u[14] !== G ||
          u[15] !== R ||
          u[16] !== b
            ? ((a = (0, r.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                R,
                b,
                P,
                L,
                G,
                !N &&
                  "overview" !== I &&
                  (0, r.A)("items-center pb-1.5", "compact" === O ? "min-h-8" : "min-h-toolbar"),
                N && j && "items-center",
                N && !j && "items-start",
                f,
              )),
              (u[7] = f),
              (u[8] = N),
              (u[9] = j),
              (u[10] = I),
              (u[11] = O),
              (u[12] = P),
              (u[13] = L),
              (u[14] = G),
              (u[15] = R),
              (u[16] = b),
              (u[17] = a))
            : (a = u[17])
          let M =
            "none" === (void 0 === x ? "default" : x)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== M ? ((i = (0, r.A)("flex min-w-0 flex-1 flex-col", M)), (u[18] = M), (u[19] = i)) : (i = u[19]),
            u[20] !== N || u[21] !== I || u[22] !== h
              ? ((o = h
                  ? (0, s.jsx)("div", {
                      className: (0, r.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === I ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === I && "text-sm leading-[18px]",
                        ("large" === I || ("default" === I && N)) && "text-lg",
                        ("base" === I || ("default" === I && !N)) && "text-base",
                      ),
                      children: h,
                    })
                  : null),
                (u[20] = N),
                (u[21] = I),
                (u[22] = h),
                (u[23] = o))
              : (o = u[23]))
          let U = "below-title" === E ? S : null
          ;(u[24] !== i || u[25] !== o || u[26] !== U
            ? ((l = (0, s.jsxs)("div", { className: i, children: [o, U] })),
              (u[24] = i),
              (u[25] = o),
              (u[26] = U),
              (u[27] = l))
            : (l = u[27]),
            u[28] !== p || u[29] !== m
              ? ((c = p
                  ? (0, s.jsx)("div", {
                      className: (0, r.A)("flex items-center gap-2", "end" === m && "self-end"),
                      children: p,
                    })
                  : null),
                (u[28] = p),
                (u[29] = m),
                (u[30] = c))
              : (c = u[30]))
          let D = "below-header" === E ? S : null
          return (
            u[31] !== a || u[32] !== l || u[33] !== c || u[34] !== D
              ? ((d = (0, s.jsxs)("div", { className: a, children: [l, c, D] })),
                (u[31] = a),
                (u[32] = l),
                (u[33] = c),
                (u[34] = D),
                (u[35] = d))
              : (d = u[35]),
            d
          )
        },
        Content: function (e) {
          let t,
            a,
            i = (0, n.c)(5),
            { children: o, className: l } = e
          return (
            i[0] !== l ? ((t = (0, r.A)("flex flex-col gap-1.5", l)), (i[0] = l), (i[1] = t)) : (t = i[1]),
            i[2] !== o || i[3] !== t
              ? ((a = (0, s.jsx)("div", { className: t, children: o })), (i[2] = o), (i[3] = t), (i[4] = a))
              : (a = i[4]),
            a
          )
        },
        Footer: function (e) {
          let t,
            a,
            i = (0, n.c)(6),
            { children: o, className: l, variant: c } = e,
            d =
              "action" === (void 0 === c ? "description" : c)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            i[0] !== l || i[1] !== d
              ? ((t = (0, r.A)("text-balance text-secondary", d, l)), (i[0] = l), (i[1] = d), (i[2] = t))
              : (t = i[2]),
            i[3] !== o || i[4] !== t
              ? ((a = (0, s.jsx)("div", { className: t, children: o })), (i[3] = o), (i[4] = t), (i[5] = a))
              : (a = i[5]),
            a
          )
        },
      },
    )
  },
  DDOY(e, t, a) {
    var s = a("To5n"),
      n = a("iiZm")
    function r(e, t, a) {
      return "localizedText" in t ? t.localizedText : e.formatMessage(t, a ?? t.values)
    }
    function i(e) {
      let t = (0, n.WE)(e.replaceAll("\u2013", "-"))
      return (e) => t(e.replaceAll("\u2013", "-"))
    }
    a.d(
      t,
      {},
      {
        Xl: function (e, t, a) {
          let n = (0, s.Rr)(e),
            r = new URLSearchParams(n.search)
          for (let [e, t] of Object.entries(a ?? {})) r.set(e, t)
          return (0, s.AO)({ ...n, search: r.toString(), hash: t })
        },
        aM: i,
        hr: function (e) {
          return e.join("")
        },
        hz: r,
        s9: function (e, t, a) {
          let s = a.trim()
          if (0 === s.length) return []
          let n = i(s),
            o = s.toLocaleLowerCase(t.locale)
          return e
            .flatMap((e) => {
              let a = r(t, e.title),
                s = n(a),
                i =
                  null != e.description &&
                  r(t, e.description, e.descriptionSearchValues).toLocaleLowerCase(t.locale).includes(o),
                l = [...(e.options ?? []), ...(e.keywords ?? [])].some((e) => n(r(t, e)) > 0)
              return 0 !== s || i || l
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
  czB9(e, t, a) {
    var s = a("kjzf"),
      n = a("Kwur")
    a.d(
      t,
      {},
      {
        U: function ({ account: e, userId: t, settingsAccountId: a, enabled: r = !0 }) {
          return {
            queryKey: ["chatgpt-training-eligibility", t, e?.id],
            queryFn:
              null == e
                ? s.hT
                : () =>
                    n.Request.safeGet("/accounts/data_usage_for_training", {
                      additionalHeaders: { "ChatGPT-Account-ID": e.id },
                    }),
            enabled: r && e?.structure === "workspace" && a === e.id,
            staleTime: 0,
          }
        },
      },
    )
  },
  Y5dp(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "arrow-left-md-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
        visualBounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
        center: { x: 8.10376, y: 8.000244 },
        insets: { top: 4.14209, right: 3.474731, bottom: 4.141601, left: 3.682251 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.10376, y: 8.000244 }, foreground: { x: 8.10376, y: 8.000244 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.9625 4.3c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-2.4375 2.4375h6.7375c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-6.7375l2.4375 2.4375c0.2125 0.2 0.2125 0.5375 0 0.7375-0.2 0.2125-0.5375 0.2125-0.7375 0l-2.975-2.975c-0.4-0.4-0.4-1.05 0-1.45l2.975-2.975z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { x: s })
  },
}
//# sourceMappingURL=28554.68ddb5dc9a.js.map
