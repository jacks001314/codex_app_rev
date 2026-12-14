export const __rspack_esm_ids = [526982]
export const __webpack_modules__ = {
  ofKc(e, t, n) {
    var l,
      a,
      o =
        (((l = {}).CHATGPT_ACCOUNT_ACTION_UNSPECIFIED = "CHATGPT_ACCOUNT_ACTION_UNSPECIFIED"),
        (l.CHATGPT_ACCOUNT_ACTION_SETTINGS_OPENED = "CHATGPT_ACCOUNT_ACTION_SETTINGS_OPENED"),
        (l.CHATGPT_ACCOUNT_ACTION_DEACTIVATION_REQUESTED = "CHATGPT_ACCOUNT_ACTION_DEACTIVATION_REQUESTED"),
        (l.CHATGPT_ACCOUNT_ACTION_LOGOUT_CONFIRMED = "CHATGPT_ACCOUNT_ACTION_LOGOUT_CONFIRMED"),
        (l.CHATGPT_ACCOUNT_ACTION_MFA_ENROLLMENT_NUX_CLICKED = "CHATGPT_ACCOUNT_ACTION_MFA_ENROLLMENT_NUX_CLICKED"),
        (l.CHATGPT_ACCOUNT_ACTION_CME_OPENED = "CHATGPT_ACCOUNT_ACTION_CME_OPENED"),
        (l.UNRECOGNIZED = "UNRECOGNIZED"),
        l),
      s =
        (((a = {}).CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_UNSPECIFIED =
          "CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_UNSPECIFIED"),
        (a.CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_SHOWN =
          "CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_SHOWN"),
        (a.CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_LOGOUT_ANYWAY =
          "CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_LOGOUT_ANYWAY"),
        (a.CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_STAY_LOGGED_IN =
          "CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_STAY_LOGGED_IN"),
        (a.CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_DISMISSED =
          "CHATGPT_DEVICE_RATE_LIMIT_LOGOUT_NOTICE_ACTION_DISMISSED"),
        (a.UNRECOGNIZED = "UNRECOGNIZED"),
        a)
    n.d(
      t,
      {},
      {
        Gt: { $type: "protobuf_analytics_events.v1.ChatgptAccountLinkCancelClicked" },
        LD: { $type: "protobuf_analytics_events.v1.ChatgptDeviceRateLimitLogoutNotice" },
        Pz: { $type: "protobuf_analytics_events.v1.ChatgptAccountLinkAllowClicked" },
        V$: s,
        cW: { $type: "protobuf_analytics_events.v1.ChatgptAccountLinkSuccess" },
        ck: { $type: "protobuf_analytics_events.v1.ChatgptAccountLinkRedirectAuthenticate" },
        h8: { $type: "protobuf_analytics_events.v1.ChatgptAccountInteraction" },
        hd: { $type: "protobuf_analytics_events.v1.ChatgptDeviceRateLimitLogoutNoticeSuppressed" },
        sz: { $type: "protobuf_analytics_events.v1.ChatgptAccountLinkConfirmUiShown" },
        vo: { $type: "protobuf_analytics_events.v1.ChatgptAccountLinkError" },
        z9: o,
      },
    )
  },
  W2xS(e, t, n) {
    n.d(
      t,
      {},
      {
        B: function (e) {
          if (!e.startsWith("---\n")) return e
          let t = e.indexOf("\n---", 4)
          if (-1 === t) return e
          let n = e.slice(t + 4)
          return n.startsWith("\n") ? n.slice(1) : n
        },
        v: function (e) {
          return e.find((e) => "SKILL.md" === e) ?? [...e].sort().find((e) => e.endsWith("/SKILL.md"))
        },
      },
    )
  },
  OuPJ(e, t, n) {
    let l = {
      document: ["document", "google-docs"],
      presentation: ["presentation", "google-slides"],
      spreadsheet: ["spreadsheet", "google-sheets"],
      site: ["site"],
    }
    function a(e) {
      return l[e]
    }
    n.d(
      t,
      {},
      {
        AH: function (e) {
          switch (e) {
            case "documents":
            case "documents-router":
            case "documents-router@openai-curated-remote":
            case "documents@openai-primary-runtime":
            case "connector_openai_documents":
            case "google-docs":
              return "document"
            case "presentations":
            case "presentations-router":
            case "presentations-router@openai-curated-remote":
            case "presentations@openai-primary-runtime":
            case "connector_openai_presentations":
            case "google-slides":
              return "presentation"
            case "spreadsheets":
            case "spreadsheets-router":
            case "spreadsheets-router@openai-curated-remote":
            case "spreadsheets@openai-primary-runtime":
            case "connector_openai_spreadsheets":
            case "google-sheets":
              return "spreadsheet"
            default:
              return null
          }
        },
        C$: function (e, t) {
          return e.filter((e) => t.includes(e.type))
        },
        IP: function (e, t) {
          let n = a(t),
            l = new Set()
          return e
            .filter(({ template: e, enabled: t }) => !(!t || !n.includes(e.type) || l.has(e.id)) && (l.add(e.id), !0))
            .toSorted((e, t) =>
              e.personal !== t.personal
                ? e.personal
                  ? -1
                  : 1
                : (e.personal && (t.template.createdAt ?? -1 / 0) - (e.template.createdAt ?? -1 / 0)) || 0,
            )
            .map(({ template: e }) => e)
        },
        K$: function e(t) {
          return "string" == typeof t ? "document" === t || "google-docs" === t : t.length > 0 && t.every(e)
        },
        Zk: function (e) {
          return Object.entries(l).find((t) => t[1].some((t) => t === e))?.[0] ?? null
        },
        qt: a,
      },
    )
  },
  tCkh(e, t, n) {
    let l = new Set(["team", "self_serve_business_prolite", "self_serve_business_usage_based"]),
      a = new Set([
        "free",
        "go",
        "plus",
        "pro",
        "promax",
        "prolite",
        "free_workspace",
        "sci",
        "rosalind_academic",
        "rosalind_academic_prolite",
        "education",
        "edu_plus",
        "edu_pro",
        "quorum",
        "edu",
        "deprecated_edu",
        "k12",
        "sci_plus",
      ])
    n.d(
      t,
      {},
      {
        R: "3605919906",
        h: function (e, t) {
          let n = e?.accounts
          return (
            !!n?.length &&
            (void 0 === t || !!n.some((e) => e.id === t)) &&
            n.every((e) => {
              if (l.has(e.plan_type)) {
                let t = e.self_serve_business_account_switching_enabled
                return null == t || !0 === t
              }
              return (
                !!a.has(e.plan_type) ||
                ("string" == typeof e.plan_type &&
                  !!e.plan_type &&
                  (e.enable_account_switching ?? e.enableAccountSwitching) === !0)
              )
            })
          )
        },
      },
    )
  },
  NWpa(e, t, n) {
    var l = n("fo2r"),
      a = n("OWtl")
    let o = (0, l.vP)(a.u, null)
    n.d(t, {}, { _: o })
  },
  N55g(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      o = n("AApV"),
      s = n("Uokk"),
      i = n("TUMj"),
      r = n("Fl60")
    n.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            n,
            c = (0, a.c)(6),
            { stage: d, errorClass: u } = e,
            p = (0, i.Rn)(),
            h = (0, o.useContext)(r.b),
            m = h ? "true" : void 0,
            f = h ? (d ?? "") : void 0,
            g = h ? u : void 0
          c[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)(s.A, {
                id: "dil.modelWrittenV2.responseFailure",
                defaultMessage: "This response couldn\u2019t load",
              })),
              (c[0] = t))
            : (t = c[0])
          let x = p?.dilFailureAction
          return (
            c[1] !== m || c[2] !== f || c[3] !== g || c[4] !== x
              ? ((n = (0, l.jsxs)("div", {
                  role: "status",
                  "data-dil-render-failed": "",
                  "data-internal-render-dil-render-failure": m,
                  "data-internal-render-dil-v2-failure-stage": f,
                  "data-internal-render-dil-v2-error-class": g,
                  children: [t, x],
                })),
                (c[1] = m),
                (c[2] = f),
                (c[3] = g),
                (c[4] = x),
                (c[5] = n))
              : (n = c[5]),
            n
          )
        },
      },
    )
  },
  Lcd6(e, t, n) {
    var l = n("alUj"),
      a = n("Uokk"),
      o = n("SGsN"),
      s = n("GaA7"),
      i = n("WFY2")
    n.d(
      t,
      {},
      {
        y: async function (e) {
          let t = s.appServices?.demoTools
          if (null == t) return
          let n = e.get(o.Id),
            r = (0, l.jsx)(a.A, {
              id: "demoBuild.openFailed",
              defaultMessage: "Couldn\u2019t launch clean demo profile",
            })
          try {
            let e = await t.openDemoBuild()
            "error" === e.status &&
              n.danger(r, { errorAnalytics: { toastId: "demoTools.openBuildFailed" }, description: e.message })
          } catch (e) {
            ;(i.v.warning("Failed to open demo build", { safe: {}, sensitive: { error: e } }),
              n.danger(r, { errorAnalytics: { toastId: "demoTools.openBuildFailed" } }))
          }
        },
      },
    )
  },
  zjpG(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      o = n("on57"),
      s = n("Uokk")
    n.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            n,
            i,
            r = (0, a.c)(5),
            { className: c } = e
          return (
            r[0] !== c ? ((t = (0, o.A)("last:hidden", c)), (r[0] = c), (r[1] = t)) : (t = r[1]),
            r[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, l.jsx)(s.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (r[2] = n))
              : (n = r[2]),
            r[3] !== t
              ? ((i = (0, l.jsx)("span", { "aria-hidden": !0, className: t, children: n })), (r[3] = t), (r[4] = i))
              : (i = r[4]),
            i
          )
        },
      },
    )
  },
  WMuf(e, t, n) {
    var l = n("niyd"),
      a = n("fo2r"),
      o = n("H5Qk"),
      s = n("CLax"),
      i = n("h6fL"),
      r = n("OAko"),
      c = n("laUo"),
      d = n("TSbq"),
      u = n("LjYy")
    let p = (0, o.YK)({ rejoinPlus: { id: "codex.plusResurrection.rejoinPlus", defaultMessage: "Rejoin Plus" } })
    n.d(
      t,
      {},
      {
        eB: p,
        we: function (e) {
          var t
          let n,
            o,
            p,
            h,
            m = (0, l.c)(17),
            { enabled: f, rateLimitStatus: g } = e,
            x = void 0 === f || f,
            { accountId: w, authMethod: _ } = (0, i.As)(),
            { data: y } = (0, r.oV)(),
            { data: v } = (0, r.YL)()
          m[0] !== v?.id || m[1] !== g
            ? ((n = null != g && g.account_id === v?.id && (0, c.m6)(g.plan_type)?.pricePlan === u.x.FREE),
              (m[0] = v?.id),
              (m[1] = g),
              (m[2] = n))
            : (n = m[2])
          let A = n,
            k = g?.promo != null
          m[3] !== y?.accounts || m[4] !== w || m[5] !== _ || m[6] !== v || m[7] !== x || m[8] !== k || m[9] !== A
            ? ((o =
                x &&
                A &&
                !k &&
                (function ({ authAccountId: e, authMethod: t, currentAccount: n, accounts: l }) {
                  return (
                    n?.plan_type === u.x.FREE &&
                    n.id === e &&
                    (0, d.ti)({ authMethod: t, plan: n.plan_type, currentAccount: n, accounts: l })
                  )
                })({ authAccountId: w, authMethod: _, currentAccount: v, accounts: y?.accounts })),
              (m[3] = y?.accounts),
              (m[4] = w),
              (m[5] = _),
              (m[6] = v),
              (m[7] = x),
              (m[8] = k),
              (m[9] = A),
              (m[10] = o))
            : (o = m[10])
          let I = o
          m[11] !== I ? ((p = { enabled: I }), (m[11] = I), (m[12] = p)) : (p = m[12])
          let { data: b } = (0, a._U)(s.sE, v?.id ?? null, p)
          return (
            m[13] !== b || m[14] !== v || m[15] !== I
              ? ((h =
                  I &&
                  null != v &&
                  ((t = b?.accounts[v.id]),
                  t?.account.has_previously_paid_subscription === !0 &&
                    !0 !== t.entitlement.has_active_subscription &&
                    "chatgptplusplan" === t.entitlement.subscription_plan &&
                    null != t.last_active_subscription.subscription_id)),
                (m[13] = b),
                (m[14] = v),
                (m[15] = I),
                (m[16] = h))
              : (h = m[16]),
            h
          )
        },
      },
    )
  },
  hXxx(e, t, n) {
    var l = n("H5Qk")
    let a = (0, l.zR)({ id: "pricing.comparison.title", defaultMessage: "Upgrade your plan" }),
      o = (0, l.YK)({
        free: { id: "pricingPlanConstants.free.name", defaultMessage: "Free" },
        plus: { id: "pricingPlanConstants.plus.name", defaultMessage: "Plus" },
        go: { id: "pricingPlanConstants.go.name", defaultMessage: "Go" },
        team: { id: "pricingPlanConstants.teams.teamPlanName", defaultMessage: "Business" },
        pro: { id: "pricingPlanConstants.pro.name", defaultMessage: "Pro" },
      })
    n.d(t, {}, { V: a, c: o })
  },
  XYwl(e, t, n) {
    var l = n("H5Qk"),
      a = n("UR81"),
      o = n("vw1R"),
      s = n("hXxx")
    let i = (0, l.YK)({
      clinicians: { id: "navigation.cfcLabel", defaultMessage: "ChatGPT for Clinicians" },
      academicResearchers: { id: "navigation.academicResearchersLabel", defaultMessage: "Academic Researchers" },
      businessFree: { id: "useWorkspaces.freeWorkspacePlanName", defaultMessage: "Business Free" },
      k12: { id: "useWorkspaces.k12PlanName", defaultMessage: "ChatGPT for Teachers" },
      education: { id: "navigation.eduLabel", defaultMessage: "EDU" },
      enterprise: { id: "navigation.enterpriseLabel", defaultMessage: "Enterprise" },
    })
    function r(e) {
      if (null == e) return null
      if ((0, a.R2)(e)) return i.academicResearchers
      switch (e) {
        case "quorum":
          return i.clinicians
        case "free_workspace":
          return i.businessFree
        case "k12":
          return i.k12
      }
      return (0, a.V$)(e) ? i.education : (0, o.o)(e) ? i.enterprise : (0, a.Hw)(e) ? s.c.team : null
    }
    n.d(
      t,
      {},
      {
        $: r,
        a: function (e) {
          return "workspace" !== e.structure.toLowerCase() ? null : r(e.plan_type)
        },
      },
    )
  },
  WXto(e, t, n) {
    var l = n("niyd"),
      a = n("fo2r"),
      o = n("AApV"),
      s = n("h6fL"),
      i = n("YitN"),
      r = n("Kwur"),
      c = n("OAko"),
      d = n("laUo"),
      u = n("smwl"),
      p = n("jdiu"),
      h = n("eFxf"),
      m = n("OWtl"),
      f = n("hZax"),
      g = n("UR81"),
      x = n("LjYy")
    let w = "3909937021",
      _ = "1014047933",
      y = (0, a.vU)(m.u, (e) => ({
        queryKey: ["usage-limits-page-configs", e],
        queryFn: ({ signal: e }) => r.Request.safeGet("/pageConfigs/usage_limits", { signal: e }),
        staleTime: 3e4,
      })),
      v = (0, a.vU)(m.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["student-codex-credit-enrollment", e, t],
        queryFn: ({ signal: e }) =>
          r.Request.safePost("/students/refresh_enrollment_status", {
            requestBody: { campaign_id: "student_codex_credits" },
            signal: e,
          }),
        staleTime: 6e4,
        retry: !1,
      }))
    function A({ authMethod: e, plan: t, statsigClient: n }) {
      let l = "chatgpt" === e && b(t) && null != n && (0, h.fV)(n, t)
      return { hasPlanCreditAccess: "chatgpt" === e && ((0, d.IH)(t) || l), isFreeOrGoCreditPurchaseEnabled: l }
    }
    function k({ identityReady: e, isStatsigLoading: t, isCurrentPersonalAccount: n, hasPlanCreditAccess: l }) {
      return !1
    }
    function I({
      authMethod: e,
      hasCreditBalance: t = !1,
      hasEnabledAutoReload: n = !1,
      isPersonalAccount: l = !1,
      plan: a,
      isFreeOrGoCreditPurchaseEnabled: o = !1,
      hasStudentCreditAccess: s = !1,
      isEnterpriseUsageSettingsEnabled: i = !1,
      isConsumerUsageAnalyticsEnabled: r = !1,
      isBusinessUsageDashboardEnabled: c = !1,
      canPurchaseBusinessCredits: u = !1,
      isBusinessWorkspaceOwner: p = !1,
    }) {
      let h = "chatgpt" === e,
        m = h && b(a) && o,
        f = h && ((0, d.IH)(a) || m || (l && s)),
        x = b(a),
        w = (0, g.uz)(a),
        _ = f || (h && (0, g.Hw)(a) && (u || p)) || (h && ((x && t) || (l && n)))
      return {
        canManageCreditSettings: f,
        canViewCreditSettings: _,
        isUsageSettingsVisible:
          _ || (h && x) || (h && (x || (0, g.Hw)(a)) && r) || (h && (0, g.Hw)(a) && c) || (h && w && i),
      }
    }
    function b(e) {
      return e === x.x.FREE || e === x.x.GO
    }
    n.d(
      t,
      {},
      {
        AH: function (e, t) {
          let n,
            r,
            d,
            h,
            m,
            x,
            j,
            C,
            T = (0, l.c)(27),
            { accountId: S, userId: N, authMethod: M, isLoading: P } = (0, s.As)(),
            O = (0, a.Ul)(null),
            E = "chatgpt" === M,
            U = (0, f.AS)(),
            D = (0, f.Zj)(w),
            L = (0, f.DR)(w),
            R = (0, f.XR)(),
            { data: z, isLoading: W, hasEverErrored: F } = (0, c.YL)(),
            { data: H, isLoading: G } = (0, i.Us)(),
            B =
              E &&
              z?.id === S &&
              z?.structure === "workspace" &&
              "account-owner" === z.account_user_role &&
              (0, g.Hw)(z.plan_type),
            Y = E && !R && (0, p.b0)({ accountId: S, currentAccount: z, statsigClient: U }),
            q = z?.plan_type ?? (!W || F ? H?.plan : void 0)
          T[0] !== E || T[1] !== q ? ((n = E && (0, g.Hw)(q)), (T[0] = E), (T[1] = q), (T[2] = n)) : (n = T[2])
          let V = n,
            J = (0, f.Zj)(!!V && _),
            K = (0, f.DR)(V ? _ : w)
          T[3] !== q ? ((r = b(q)), (T[3] = q), (T[4] = r)) : (r = T[4])
          let Q = r
          T[5] !== q ? ((d = (0, g.uz)(q)), (T[5] = q), (T[6] = d)) : (d = T[6])
          let Z = d,
            { hasPlanCreditAccess: $, isFreeOrGoCreditPurchaseEnabled: X } = A({
              authMethod: M,
              plan: q,
              statsigClient: R ? null : U,
            }),
            ee = z?.structure === "personal" && z.id === S
          !1 !== T[7] ? ((h = { enabled: !1 }), (T[7] = !1), (T[8] = h)) : (h = T[8])
          let { data: et, isLoading: en } = (0, a._U)(y, S ?? null, h),
            el = k({
              identityReady: E && !P && null != N,
              isStatsigLoading: R,
              isCurrentPersonalAccount: ee,
              hasPlanCreditAccess: $,
            }),
            ea = el && "usage" === t,
            eo = S ?? null,
            es = N ?? null
          T[9] !== eo || T[10] !== es
            ? ((m = { accountId: eo, userId: es }), (T[9] = eo), (T[10] = es), (T[11] = m))
            : (m = T[11])
          let { data: ei, isPending: er } = (0, a._U)(v, m, { enabled: ea }),
            ec = el && ei?.metadata?.enrollment_step === "enrolled",
            ed = $ || ec,
            eu = E && ee && !ed
          T[12] !== eu ? ((x = { enabled: eu }), (T[12] = eu), (T[13] = x)) : (x = T[13])
          let { data: ep, isLoading: eh } = (0, u.q7)(x),
            [em, ef] = (0, o.useState)(null),
            eg = eu && ep?.isEnabled === !0,
            ex = "usage" === t && eu && (eg || em === S) ? S : null
          em !== ex && ef(ex)
          let ew = eg || null != ex,
            e_ = E && Z && D,
            ey = E && !R && !("isNoop" in U),
            ev = V && !R && J,
            eA = E && W && !F,
            ek = E && Q && R,
            eI = E && Z && (R || L)
          T[14] !== E || T[15] !== Q || T[16] !== R || T[17] !== q
            ? ((j = E && (Q || (0, g.Hw)(q)) && R), (T[14] = E), (T[15] = Q), (T[16] = R), (T[17] = q), (T[18] = j))
            : (j = T[18])
          let eb = j,
            ej = V && (R || K),
            eC = I({
              authMethod: M,
              hasCreditBalance: void 0 !== e && e,
              hasEnabledAutoReload: ew,
              isPersonalAccount: ee,
              plan: q,
              isFreeOrGoCreditPurchaseEnabled: X,
              hasStudentCreditAccess: ec,
              isEnterpriseUsageSettingsEnabled: e_,
              isConsumerUsageAnalyticsEnabled: ey,
              isBusinessUsageDashboardEnabled: ev,
              canPurchaseBusinessCredits: Y,
              isBusinessWorkspaceOwner: B,
            }),
            eT = !0 === O || eC.isUsageSettingsVisible || !1,
            eS = ew ? ep : void 0,
            eN = P || (E && G) || eA || ek || eI || eb || ej || (ea && er) || (eu && eh && !eT)
          return (
            T[19] !== Y || T[20] !== B || T[21] !== eT || T[22] !== q || T[23] !== eS || T[24] !== eN || T[25] !== eC
              ? ((C = {
                  autoReloadSettings: eS,
                  ...eC,
                  canPurchaseBusinessCredits: Y,
                  isBusinessWorkspaceOwner: B,
                  isUsageSettingsVisible: eT,
                  isUsageSettingsAccessLoading: eN,
                  plan: q,
                }),
                (T[19] = Y),
                (T[20] = B),
                (T[21] = eT),
                (T[22] = q),
                (T[23] = eS),
                (T[24] = eN),
                (T[25] = eC),
                (T[26] = C))
              : (C = T[26]),
            C
          )
        },
        E2: k,
        M7: b,
        MQ: A,
        fQ: v,
        jJ: I,
        t$: y,
      },
    )
  },
  NGQf(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      o = n("MdJ0"),
      s = n("s4MD"),
      i = n("on57"),
      r = n("H5Qk"),
      c = n("Uokk"),
      d = n("aTcy"),
      u = n("zjpG"),
      p = n("MrQ5"),
      h = n("Ot7V"),
      m = n("aQvR"),
      f = n("RNul"),
      g = n("laUo"),
      x = n("F9Qp"),
      w = n("hQzs"),
      _ = n("LjYy"),
      y = n("MYLu")
    let v = "opacity-75 group-focus:opacity-100 group-hover:opacity-100",
      A = "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan#h_8dd84c836b",
      k = new Set([
        "team",
        "self_serve_business_prolite",
        "self_serve_business_usage_based",
        "business",
        "enterprise_cbp_automation",
        "enterprise_cbp_trial",
        "enterprise_cbp_view_only",
        "enterprise_cbp_usage_based",
        "ent26",
        "education",
        "edu_plus",
        "edu_pro",
        "quorum",
        "rosalind_academic",
        "rosalind_academic_prolite",
        "sci",
        "sci_plus",
        "sci_prolite",
        "sci_promax",
        "enterprise",
        "edu",
        "hc",
        "hc_consumption",
        "hc26",
        "finserv",
        "law",
      ]),
      I = (0, r.YK)({
        [_.x.PLUS]: { id: "composer.mode.upgradeToPlus", defaultMessage: "Upgrade to Plus" },
        [_.x.PROLITE]: { id: "composer.mode.upgradeToPro", defaultMessage: "Upgrade to Pro" },
        [_.x.PRO]: { id: "composer.mode.upgradeForMoreUsage", defaultMessage: "Upgrade for more usage" },
      })
    function b(e) {
      ;(0, h.PQ)({ event: e, href: A, initiator: "open_in_browser_bridge" })
    }
    function j(e) {
      let t,
        n,
        o,
        s,
        r,
        d,
        u = (0, a.c)(19),
        { rateLimit: p, limitName: h, compact: m } = e,
        f = p?.primary
      u[0] !== f ? ((t = (0, x._m)(f)), (u[0] = f), (u[1] = t)) : (t = u[1])
      let g = t,
        w = p?.secondary
      u[2] !== w ? ((n = (0, x._m)(w)), (u[2] = w), (u[3] = n)) : (n = u[3])
      let _ = n
      return g || _
        ? (u[4] !== m || u[5] !== h
            ? ((o =
                null != h &&
                (0, l.jsx)("span", {
                  title: T(h),
                  className: (0, i.A)("text-default col-span-2 min-w-0 truncate font-medium", m ? "mt-1" : "mt-2"),
                  children: (0, l.jsx)(c.A, {
                    id: "composer.mode.rateLimit.modelSectionLabel",
                    defaultMessage: "{modelName} limit:",
                    values: { modelName: T(h) },
                  }),
                })),
              (u[4] = m),
              (u[5] = h),
              (u[6] = o))
            : (o = u[6]),
          u[7] !== m || u[8] !== p || u[9] !== g
            ? ((s = g && (0, l.jsx)(C, { bucket: p.primary ?? null, compact: m })),
              (u[7] = m),
              (u[8] = p),
              (u[9] = g),
              (u[10] = s))
            : (s = u[10]),
          u[11] !== m || u[12] !== p || u[13] !== _
            ? ((r = _ && (0, l.jsx)(C, { bucket: p.secondary ?? null, compact: m })),
              (u[11] = m),
              (u[12] = p),
              (u[13] = _),
              (u[14] = r))
            : (r = u[14]),
          u[15] !== o || u[16] !== s || u[17] !== r
            ? ((d = (0, l.jsxs)(l.Fragment, { children: [o, s, r] })),
              (u[15] = o),
              (u[16] = s),
              (u[17] = r),
              (u[18] = d))
            : (d = u[18]),
          d)
        : null
    }
    function C(e) {
      let t,
        n,
        o,
        s,
        r,
        c,
        d,
        p,
        h,
        m = (0, a.c)(35),
        { bucket: f, compact: g } = e
      if (!(0, x._m)(f)) return null
      if (m[0] !== f.resetsAt) {
        let e = (0, x.tB)(f.resetsAt ?? null)
        ;((t = null == e ? null : (0, x.h6)(e)), (m[0] = f.resetsAt), (m[1] = t))
      } else t = m[1]
      let w = t
      if (m[2] !== f.usedPercent || m[3] !== f.windowDurationMins || m[4] !== g) {
        let e,
          t,
          a,
          c,
          d = (0, x.rU)(f.usedPercent ?? 0),
          u = g && "flex min-w-0 items-center gap-1"
        m[9] !== u ? ((e = (0, i.A)("text-default font-medium", u)), (m[9] = u), (m[10] = e)) : (e = m[10])
        let p = g && "shrink-0"
        m[11] !== p ? ((t = (0, i.A)(p)), (m[11] = p), (m[12] = t)) : (t = m[12])
        let h = f.windowDurationMins ?? null
        ;(m[13] !== h ? ((a = (0, l.jsx)(y.Y, { minutes: h })), (m[13] = h), (m[14] = a)) : (a = m[14]),
          m[15] !== a || m[16] !== t
            ? ((c = (0, l.jsx)("span", { className: t, children: a })), (m[15] = a), (m[16] = t), (m[17] = c))
            : (c = m[17]),
          m[18] !== c || m[19] !== e
            ? ((r = (0, l.jsx)("span", { className: e, children: c })), (m[18] = c), (m[19] = e), (m[20] = r))
            : (r = m[20]))
        let w = g ? "min-w-0 items-center justify-end" : "w-full min-w-0 items-center justify-end overflow-hidden"
        ;(m[21] !== w
          ? ((s = (0, i.A)("text-codex-description flex gap-1 text-end", w)), (m[21] = w), (m[22] = s))
          : (s = m[22]),
          (n = "shrink-0"),
          (o = (0, x.U7)(d)),
          (m[2] = f.usedPercent),
          (m[3] = f.windowDurationMins),
          (m[4] = g),
          (m[5] = n),
          (m[6] = o),
          (m[7] = s),
          (m[8] = r))
      } else ((n = m[5]), (o = m[6]), (s = m[7]), (r = m[8]))
      return (
        m[23] !== n || m[24] !== o
          ? ((c = (0, l.jsx)("span", { className: n, children: o })), (m[23] = n), (m[24] = o), (m[25] = c))
          : (c = m[25]),
        m[26] !== w
          ? ((d =
              w &&
              (0, l.jsxs)(l.Fragment, {
                children: [
                  (0, l.jsx)("span", { className: "shrink-0", children: (0, l.jsx)(u.a, {}) }),
                  (0, l.jsx)("span", {
                    title: w,
                    className: (0, i.A)("text-codex-description flex items-center gap-1", "min-w-0 truncate text-end"),
                    children: w,
                  }),
                ],
              })),
            (m[26] = w),
            (m[27] = d))
          : (d = m[27]),
        m[28] !== s || m[29] !== c || m[30] !== d
          ? ((p = (0, l.jsxs)("span", { className: s, children: [c, d] })),
            (m[28] = s),
            (m[29] = c),
            (m[30] = d),
            (m[31] = p))
          : (p = m[31]),
        m[32] !== r || m[33] !== p
          ? ((h = (0, l.jsxs)(l.Fragment, { children: [r, p] })), (m[32] = r), (m[33] = p), (m[34] = h))
          : (h = m[34]),
        h
      )
    }
    function T(e) {
      return e.replace(/_/g, "-")
    }
    function S(e) {
      let t,
        n,
        o,
        s,
        i,
        r,
        u,
        f = (0, a.c)(20),
        { planType: x, className: w, onPlanUpgradeClick: _ } = e
      if (null != x && k.has(x)) {
        let e, t
        return (
          f[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)("span", {
                className: "text-codex-description",
                children: (0, l.jsx)(c.A, {
                  id: "composer.mode.contactAdmin",
                  defaultMessage: "To get more access, contact your admin",
                }),
              })),
              (f[0] = e))
            : (e = f[0]),
          f[1] !== w
            ? ((t = (0, l.jsx)(p.ms.Item, { className: w, allowWrap: !0, children: e })), (f[1] = w), (f[2] = t))
            : (t = f[2]),
          t
        )
      }
      if (f[3] !== x) {
        n = Symbol.for("react.early_return_sentinel")
        e: {
          if (null == (o = (0, g.N8)(x))) {
            n = null
            break e
          }
          t = (0, d.LO)(o)
        }
        ;((f[3] = x), (f[4] = t), (f[5] = n), (f[6] = o))
      } else ((t = f[4]), (n = f[5]), (o = f[6]))
      if (n !== Symbol.for("react.early_return_sentinel")) return n
      let y = t
      ;(f[7] !== y
        ? ((s = (0, l.jsx)(m.g, { size: "secondary", className: v, href: y })), (f[7] = y), (f[8] = s))
        : (s = f[8]),
        f[9] !== _ || f[10] !== y
          ? ((i = (e) => {
              null != _ ? _(e, y) : (0, h.PQ)({ event: e, href: y, initiator: "open_in_browser_bridge" })
            }),
            (f[9] = _),
            (f[10] = y),
            (f[11] = i))
          : (i = f[11]))
      let A = I[o]
      return (
        f[12] !== A ? ((r = (0, l.jsx)(c.A, { ...A })), (f[12] = A), (f[13] = r)) : (r = f[13]),
        f[14] !== w || f[15] !== y || f[16] !== s || f[17] !== i || f[18] !== r
          ? ((u = (0, l.jsx)(p.ms.Item, { rightIcon: s, className: w, href: y, onClick: i, children: r })),
            (f[14] = w),
            (f[15] = y),
            (f[16] = s),
            (f[17] = i),
            (f[18] = r),
            (f[19] = u))
          : (u = f[19]),
        u
      )
    }
    n.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            n,
            r,
            d,
            u,
            h,
            g = (0, a.c)(34),
            {
              rateLimits: _,
              activeLimitName: y,
              planType: k,
              suppressUpsell: I,
              selectedModel: C,
              availableRateLimitResetCount: T,
              onRateLimitResetClick: N,
              onUsageSettingsClick: M,
              onPlanUpgradeClick: P,
              isLoading: O,
              showLearnMore: E,
              layout: U,
            } = e,
            D = void 0 === T ? 0 : T,
            L = void 0 !== O && O,
            R = void 0 === E || E,
            z = void 0 === U ? "default" : U
          if (!L && 0 === _.length && 0 === D) return null
          if (
            g[0] !== y ||
            g[1] !== D ||
            g[2] !== L ||
            g[3] !== z ||
            g[4] !== P ||
            g[5] !== N ||
            g[6] !== M ||
            g[7] !== k ||
            g[8] !== _ ||
            g[9] !== C ||
            g[10] !== R ||
            g[11] !== I
          ) {
            let e,
              a,
              u,
              h = (0, w.cd)(_, { activeLimitName: y, selectedModel: C })
            g[16] !== y || g[17] !== I ? ((e = I ?? !(0, w.YJ)(y)), (g[16] = y), (g[17] = I), (g[18] = e)) : (e = g[18])
            let T = e,
              O = "compact" === z
            if (g[19] !== O || g[20] !== _) {
              let e
              ;(g[22] !== O
                ? ((e = (e, t) => {
                    let n = (0, w.YJ)(e.limitName) ? null : e.limitName
                    return (0, l.jsx)(
                      j,
                      { rateLimit: e.snapshot, limitName: n, compact: O },
                      `${e.limitName ?? "default"}-${t}`,
                    )
                  }),
                  (g[22] = O),
                  (g[23] = e))
                : (e = g[23]),
                (a = _.map(e)),
                (g[19] = O),
                (g[20] = _),
                (g[21] = a))
            } else a = g[21]
            let E = a,
              U = (0, i.A)(
                "grid w-full items-center gap-y-1.5",
                O ? "grid-cols-[minmax(0,1fr)_auto] gap-x-3" : "grid-cols-[auto_1fr] gap-x-16",
              )
            ;((t = p.Qj),
              g[24] === Symbol.for("react.memo_cache_sentinel")
                ? ((u = (0, l.jsx)(c.A, { id: "composer.mode.rateLimit.heading", defaultMessage: "Usage remaining" })),
                  (g[24] = u))
                : (u = g[24]))
            let W =
              h &&
              (0, l.jsx)("span", {
                className: "whitespace-nowrap text-tertiary opacity-60",
                children: (0, x.U7)(h.remainingPercent),
              })
            ;(g[25] !== W
              ? ((d = (0, l.jsx)(p.ms.Item, {
                  leftIconAsset: s.n,
                  rightIconAsset: o.q,
                  tooltipSide: "left",
                  children: (0, l.jsxs)("span", { className: "flex items-center gap-1", children: [u, W] }),
                })),
                (g[25] = W),
                (g[26] = d))
              : (d = g[26]),
              (n = "flex flex-col text-sm"),
              (r = L
                ? (0, l.jsx)(p.ms.Item, {
                    LeftIcon: f.y,
                    className: (0, i.A)(O && "ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]"),
                    disabled: !0,
                    children: (0, l.jsx)(c.A, {
                      id: "composer.mode.rateLimit.loading",
                      defaultMessage: "Loading usage\u2026",
                    }),
                  })
                : (0, l.jsxs)(l.Fragment, {
                    children: [
                      null == M
                        ? (0, l.jsx)("div", {
                            className: (0, i.A)(
                              U,
                              "py-1",
                              O
                                ? "ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]"
                                : "px-[var(--padding-row-x)]",
                            ),
                            children: E,
                          })
                        : (0, l.jsxs)(p.ms.Item, {
                            allowWrap: !0,
                            className: (0, i.A)(
                              "py-1",
                              O
                                ? "ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]"
                                : "px-[var(--padding-row-x)]",
                            ),
                            onClick: M,
                            children: [
                              (0, l.jsx)("span", { className: U, children: E }),
                              (0, l.jsx)("span", {
                                className: "sr-only",
                                children: (0, l.jsx)(c.A, {
                                  id: "composer.mode.rateLimit.openUsageSettings",
                                  defaultMessage: "Open usage settings",
                                }),
                              }),
                            ],
                          }),
                      !T &&
                        (0, l.jsx)(S, {
                          planType: k,
                          className: (0, i.A)(O && "ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]"),
                          onPlanUpgradeClick: P,
                        }),
                      D > 0
                        ? (0, l.jsx)(p.ms.Item, {
                            rightIconAsset: o.q,
                            className: (0, i.A)(
                              O && "ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]",
                            ),
                            onClick: N,
                            children: (0, l.jsx)(c.A, {
                              id: "composer.mode.rateLimit.resetsAvailable",
                              defaultMessage:
                                "{availableRateLimitResetCount, plural, one {# available reset} other {# available resets}}",
                              values: { availableRateLimitResetCount: D },
                            }),
                          })
                        : null,
                      R &&
                        (0, l.jsx)(p.ms.Item, {
                          rightIcon: (0, l.jsx)(m.g, {
                            size: "secondary",
                            href: A,
                            className: (0, i.A)(v, O && "text-codex-description"),
                          }),
                          className: (0, i.A)(O && "ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]"),
                          href: A,
                          onClick: b,
                          children: (0, l.jsx)("span", {
                            className: (0, i.A)(O ? "text-default" : "text-codex-description"),
                            children: (0, l.jsx)(c.A, {
                              id: "composer.mode.local.learnMore",
                              defaultMessage: "Learn more",
                            }),
                          }),
                        }),
                    ],
                  })),
              (g[0] = y),
              (g[1] = D),
              (g[2] = L),
              (g[3] = z),
              (g[4] = P),
              (g[5] = N),
              (g[6] = M),
              (g[7] = k),
              (g[8] = _),
              (g[9] = C),
              (g[10] = R),
              (g[11] = I),
              (g[12] = t),
              (g[13] = n),
              (g[14] = r),
              (g[15] = d))
          } else ((t = g[12]), (n = g[13]), (r = g[14]), (d = g[15]))
          return (
            g[27] !== n || g[28] !== r
              ? ((u = (0, l.jsx)("div", { className: n, children: r })), (g[27] = n), (g[28] = r), (g[29] = u))
              : (u = g[29]),
            g[30] !== t || g[31] !== d || g[32] !== u
              ? ((h = (0, l.jsx)(t, { trigger: d, children: u })), (g[30] = t), (g[31] = d), (g[32] = u), (g[33] = h))
              : (h = g[33]),
            h
          )
        },
      },
    )
  },
  v2JJ(e, t, n) {
    var l = n("zPtR"),
      a = n("D1D5"),
      o = n("yGJW")
    n.d(
      t,
      {},
      {
        J: function (e, { failure: t, ...n }) {
          ;(0, o.yy)(e, a.CodexWorkspaceSettingsEvent, {
            ...n,
            failedAttemptCount: null == n.failedAttemptCount ? void 0 : (0, l.At)(n.failedAttemptCount),
            failureReason: t?.failureReason,
            navigationPhase: t?.navigationPhase,
            navigationErrorCode: t?.navigationErrorCode == null ? void 0 : (0, l.At)(t.navigationErrorCode),
          })
        },
      },
    )
  },
  W8BP(e, t, n) {
    var l = n("SPnB"),
      a = n("kpIY"),
      o = n("Nwp9")
    let s = "own-profile-visited-by-user",
      i = (0, o.m3)(s, {})
    n.d(
      t,
      {},
      {
        X: function (e) {
          let t = e.get(l.o8)
          if (null == t) return
          let n = Date.now()
          ;(0, a.EG)(s, { entries: { [t]: { value: n + 7776e6 } }, minNumericValue: n + 1, maxEntries: 5 })
        },
        u: i,
      },
    )
  },
  uodG(e, t, n) {
    var l = n("niyd"),
      a = n("fo2r"),
      o = n("xS4d"),
      s = n("PIwo")
    function i({ remoteControlConnectionsState: e, slingshotEnabled: t }) {
      return t && (e?.available ?? !0) && e?.accessRequired !== !0
    }
    n.d(
      t,
      {},
      {
        Z: i,
        w: function () {
          let e,
            t = (0, l.c)(3),
            n = (0, a.Ul)(o.h9),
            r = (0, s.mC)()
          return (
            t[0] !== n || t[1] !== r
              ? ((e = i({ remoteControlConnectionsState: n, slingshotEnabled: r })), (t[0] = n), (t[1] = r), (t[2] = e))
              : (e = t[2]),
            e
          )
        },
      },
    )
  },
  YXNO(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      o = n("Uokk"),
      s = n("JIuM"),
      i = n("LhhH"),
      r = n("MrQ5"),
      c = n("bVeK"),
      d = n("tnQ4"),
      u = n("hXxx"),
      p = n("XYwl"),
      h = n("r7VZ")
    n.d(
      t,
      {},
      {
        Xs: function (e) {
          let t,
            n,
            o,
            s,
            i,
            u,
            p = (0, a.c)(23),
            { children: h, disabled: m, open: f, onOpenChange: g, workspaceIdentity: x } = e
          if (void 0 !== m && m) {
            let e, t
            return (
              p[0] !== x.subtitle
                ? ((e = (0, l.jsx)(l.Fragment, { children: x.subtitle })), (p[0] = x.subtitle), (p[1] = e))
                : (e = p[1]),
              p[2] !== e || p[3] !== x.icon || p[4] !== x.label
                ? ((t = (0, l.jsx)(r.ms.Item, {
                    className: "opacity-100",
                    disabled: !0,
                    leftIcon: x.icon,
                    SubText: e,
                    children: x.label,
                  })),
                  (p[2] = e),
                  (p[3] = x.icon),
                  (p[4] = x.label),
                  (p[5] = t))
                : (t = p[5]),
              t
            )
          }
          return (
            p[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(c.uM3, { className: "text-tertiary", "data-rtl-flip": "" })), (p[6] = t))
              : (t = p[6]),
            p[7] !== x.label
              ? ((n = (0, l.jsx)("span", { className: "truncate", children: x.label })), (p[7] = x.label), (p[8] = n))
              : (n = p[8]),
            p[9] !== x.subtitle
              ? ((o = (0, l.jsx)("span", {
                  className: "min-w-0 truncate text-xs leading-dense text-tertiary",
                  children: x.subtitle,
                })),
                (p[9] = x.subtitle),
                (p[10] = o))
              : (o = p[10]),
            p[11] !== n || p[12] !== o
              ? ((s = (0, l.jsxs)("span", {
                  className: "flex min-w-0 flex-1 flex-col",
                  "data-testid": "workspace-switcher-trigger",
                  children: [n, o],
                })),
                (p[11] = n),
                (p[12] = o),
                (p[13] = s))
              : (s = p[13]),
            p[14] !== s || p[15] !== x.icon
              ? ((i = (0, l.jsx)(d.sW, { leftIcon: x.icon, trailingContent: t, children: s })),
                (p[14] = s),
                (p[15] = x.icon),
                (p[16] = i))
              : (i = p[16]),
            p[17] !== h || p[18] !== g || p[19] !== f || p[20] !== i || p[21] !== x.label
              ? ((u = (0, l.jsx)(r.ms.FlyoutSubmenuItem, {
                  align: "end",
                  contentSurface: "opaque",
                  contentWidth: "panel",
                  label: x.label,
                  open: f,
                  triggerContent: i,
                  onOpenChange: g,
                  children: h,
                })),
                (p[17] = h),
                (p[18] = g),
                (p[19] = f),
                (p[20] = i),
                (p[21] = x.label),
                (p[22] = u))
              : (u = p[22]),
            u
          )
        },
        Zr: function (e) {
          let t,
            n,
            s = (0, a.c)(9),
            { account: i, hasMultipleWorkspaces: r } = e
          if (null == i) return null
          if ("personal" === i.structure.toLowerCase()) {
            if (r) {
              let e
              return (
                s[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, l.jsx)(o.A, {
                      id: "navigation.switchAccounts.personalAccountWorkspaceName",
                      defaultMessage: "Personal account",
                    })),
                    (s[0] = e))
                  : (e = s[0]),
                e
              )
            }
            switch (i.plan_type) {
              case "free": {
                let e
                return (
                  s[1] === Symbol.for("react.memo_cache_sentinel")
                    ? ((e = (0, l.jsx)(o.A, { ...u.c.free })), (s[1] = e))
                    : (e = s[1]),
                  e
                )
              }
              case "go": {
                let e
                return (
                  s[2] === Symbol.for("react.memo_cache_sentinel")
                    ? ((e = (0, l.jsx)(o.A, { ...u.c.go })), (s[2] = e))
                    : (e = s[2]),
                  e
                )
              }
              case "plus": {
                let e
                return (
                  s[3] === Symbol.for("react.memo_cache_sentinel")
                    ? ((e = (0, l.jsx)(o.A, { ...u.c.plus })), (s[3] = e))
                    : (e = s[3]),
                  e
                )
              }
              case "pro":
              case "promax":
              case "prolite": {
                let e
                return (
                  s[4] === Symbol.for("react.memo_cache_sentinel")
                    ? ((e = (0, l.jsx)(o.A, { ...u.c.pro })), (s[4] = e))
                    : (e = s[4]),
                  e
                )
              }
              default:
                return null
            }
          }
          s[5] !== i ? ((t = (0, p.a)(i)), (s[5] = i), (s[6] = t)) : (t = s[6])
          let c = t
          return (
            s[7] !== c ? ((n = null == c ? null : (0, l.jsx)(o.A, { ...c })), (s[7] = c), (s[8] = n)) : (n = s[8]),
            n
          )
        },
        yF: function (e) {
          let t,
            n,
            o = (0, a.c)(7),
            { colorKey: r, imageUrl: c, isPersonalWorkspace: d, name: u } = e,
            p = (0, s.Dv)(c)
          return (
            o[0] !== d
              ? ((t = d ? void 0 : (0, l.jsx)(h.l, { size: "response" })), (o[0] = d), (o[1] = t))
              : (t = o[1]),
            o[2] !== r || o[3] !== u || o[4] !== p || o[5] !== t
              ? ((n = (0, l.jsx)("span", {
                  className: "flex size-5 shrink-0",
                  children: (0, l.jsx)(i.e, {
                    alt: "",
                    colorKey: r,
                    fallback: t,
                    name: u,
                    referrerPolicy: "no-referrer",
                    size: "response",
                    src: p,
                  }),
                })),
                (o[2] = r),
                (o[3] = u),
                (o[4] = p),
                (o[5] = t),
                (o[6] = n))
              : (n = o[6]),
            n
          )
        },
      },
    )
  },
  uAEM(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      o = n("TDVu"),
      s = n("e2eO"),
      i = n("Uokk"),
      r = n("MrQ5"),
      c = n("HOLv"),
      d = n("bVeK"),
      u = n("RNul"),
      p = n("YXNO")
    n.d(
      t,
      {},
      {
        A: function (e) {
          var t, n
          let h,
            m,
            f,
            g,
            x,
            w,
            _,
            y,
            v = (0, a.c)(38),
            {
              workspace: A,
              compactName: k,
              avatarName: I,
              userImageUrl: b,
              userId: j,
              current: C,
              switching: T,
              locked: S,
              type: N,
              disabled: M,
              className: P,
              compactAccountLabel: O,
              progressMessage: E,
              onSelect: U,
            } = e,
            D = void 0 === N ? "default" : N,
            L = !0 === A.isPersonalWorkspace
          v[0] !== k || v[1] !== L || v[2] !== A.workspaceName
            ? ((h = k?.trim() || (L ? null : A.workspaceName?.trim())),
              (v[0] = k),
              (v[1] = L),
              (v[2] = A.workspaceName),
              (v[3] = h))
            : (h = v[3])
          let R = h,
            z = !A.isDeactivated && !1 === A.canAccessWithSession
          v[4] !== O || v[5] !== E || v[6] !== D || v[7] !== A
            ? ((m =
                null == E
                  ? ((t = A),
                    (n = D),
                    (t.isDeactivated
                      ? "deactivated_reactivate_on_select" === n
                        ? (0, l.jsx)(i.A, {
                            id: "codex.profileDropdown.clickToReactivateWorkspace",
                            defaultMessage: "Click to Reactivate",
                          })
                        : (0, l.jsx)(i.A, {
                            id: "codex.profileDropdown.deactivatedWorkspace",
                            defaultMessage: "Deactivated",
                          })
                      : !1 === t.canAccessWithSession
                        ? t.ssoConnectionName
                          ? (0, l.jsx)(i.A, {
                              id: "codex.profileDropdown.inaccessibleWorkspaceWithSso",
                              defaultMessage: "Authenticate with SSO to access this workspace",
                            })
                          : (0, l.jsx)(i.A, {
                              id: "codex.profileDropdown.workspaceSignInRequired",
                              defaultMessage: "Sign in to switch to this workspace",
                            })
                        : null) ?? O)
                  : (0, l.jsx)("span", { role: "status", children: E })),
              (v[4] = O),
              (v[5] = E),
              (v[6] = D),
              (v[7] = A),
              (v[8] = m))
            : (m = v[8])
          let W = m
          if (T) {
            let e
            ;(v[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(u.y, { className: "icon-base" })), (v[9] = e))
              : (e = v[9]),
              (f = e))
          } else if (void 0 !== S && S) {
            let e
            ;(v[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.esp, {})), (v[10] = e))
              : (e = v[10]),
              (f = e))
          } else if (C) {
            let e
            ;(v[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(c.I, { asset: o.G })), (v[11] = e))
              : (e = v[11]),
              (f = e))
          } else if (z) {
            let e
            ;(v[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(c.I, { asset: s.X })), (v[12] = e))
              : (e = v[12]),
              (f = e))
          }
          let F = C ? "true" : void 0,
            H = M || "deactivated" === D
          return (
            v[13] !== I ||
            v[14] !== L ||
            v[15] !== j ||
            v[16] !== b ||
            v[17] !== A.isDeactivated ||
            v[18] !== A.workspaceAccountId ||
            v[19] !== A.workspaceImageUrl
              ? ((g = A.isDeactivated
                  ? (0, l.jsx)(d.esp, {})
                  : (0, l.jsx)(p.yF, {
                      colorKey: L ? (j ?? void 0) : A.workspaceAccountId,
                      imageUrl: L ? (A.workspaceImageUrl ?? b) : A.workspaceImageUrl,
                      isPersonalWorkspace: L,
                      name: I,
                    })),
                (v[13] = I),
                (v[14] = L),
                (v[15] = j),
                (v[16] = b),
                (v[17] = A.isDeactivated),
                (v[18] = A.workspaceAccountId),
                (v[19] = A.workspaceImageUrl),
                (v[20] = g))
              : (g = v[20]),
            v[21] !== W
              ? ((x = null == W ? void 0 : (0, l.jsx)(l.Fragment, { children: W })), (v[21] = W), (v[22] = x))
              : (x = v[22]),
            v[23] !== A.isPersonalWorkspace || v[24] !== R
              ? ((w =
                  R ||
                  (A.isPersonalWorkspace
                    ? (0, l.jsx)(i.A, {
                        id: "codex.profileDropdown.personalAccountTitle",
                        defaultMessage: "Personal account",
                      })
                    : (0, l.jsx)(i.A, {
                        id: "codex.profileDropdown.defaultAccountTitle",
                        defaultMessage: "Default account",
                      }))),
                (v[23] = A.isPersonalWorkspace),
                (v[24] = R),
                (v[25] = w))
              : (w = v[25]),
            v[26] !== w
              ? ((_ = (0, l.jsx)("span", { className: "whitespace-nowrap", children: w })), (v[26] = w), (v[27] = _))
              : (_ = v[27]),
            v[28] !== P ||
            v[29] !== z ||
            v[30] !== U ||
            v[31] !== _ ||
            v[32] !== F ||
            v[33] !== H ||
            v[34] !== g ||
            v[35] !== x ||
            v[36] !== f
              ? ((y = (0, l.jsx)(r.ms.Item, {
                  className: P,
                  "aria-current": F,
                  disabled: H,
                  leftIcon: g,
                  onSelect: U,
                  rightIcon: f,
                  SubText: x,
                  subTextAllowWrap: z,
                  children: _,
                })),
                (v[28] = P),
                (v[29] = z),
                (v[30] = U),
                (v[31] = _),
                (v[32] = F),
                (v[33] = H),
                (v[34] = g),
                (v[35] = x),
                (v[36] = f),
                (v[37] = y))
              : (y = v[37]),
            y
          )
        },
        L: function (e) {
          let t,
            n,
            o,
            s = (0, a.c)(5),
            { label: c } = e
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, l.jsx)(d.CHX, {})), (s[0] = t)) : (t = s[0]),
            s[1] !== c
              ? ((n = c || (0, l.jsx)(i.A, { id: "codex.profileDropdown.unnamedAccount", defaultMessage: "Account" })),
                (s[1] = c),
                (s[2] = n))
              : (n = s[2]),
            s[3] !== n
              ? ((o = (0, l.jsx)(r.ms.Item, { variant: "label", leftIcon: t, children: n })), (s[3] = n), (s[4] = o))
              : (o = s[4]),
            o
          )
        },
      },
    )
  },
  j3pa(e, t, n) {
    n.d(t, { FP: () => eg, Dz: () => ei, Cl: () => ef })
    var l = n("alUj"),
      a = n("niyd"),
      o = n("gv9R"),
      s = n("c2QW"),
      i = n("mBJV"),
      r = n("fo2r"),
      c = n("tCkh"),
      d = n("AApV"),
      u = n("Uokk"),
      p = n("VsZQ"),
      h = n("To5n"),
      m = n("ASxG"),
      f = n("CLax"),
      g = n("QdUF"),
      x = n("bX1J"),
      w = n("b7aK"),
      _ = n("h6fL"),
      y = n("NWpa"),
      v = n("JIuM"),
      A = n("RCjD"),
      k = n("f19s"),
      I = n("LhhH"),
      b = n("ygO2"),
      j = n("fUne"),
      C = n("mUDD"),
      T = n("MrQ5"),
      S = n("bVeK"),
      N = n("Bbed"),
      M = n("X6Vn"),
      P = n("f38C"),
      O = n("SGsN"),
      E = (e) =>
        (0, l.jsxs)("svg", {
          width: 36,
          height: 36,
          viewBox: "0 0 36 36",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, l.jsx)("circle", { cx: 18, cy: 18, r: 16, stroke: "currentColor", strokeWidth: 3 }),
            (0, l.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "m7.358 14.641 5.056-5.055A2 2 0 0 1 13.828 9h8.343a2 2 0 0 1 1.414.586l5.056 5.055a2 2 0 0 1 .055 2.771l-9.226 9.996a2 2 0 0 1-2.94 0l-9.227-9.996a2 2 0 0 1 .055-2.77Zm6.86-1.939-.426 1.281a2.07 2.07 0 0 1-1.31 1.31l-1.28.426a.296.296 0 0 0 0 .561l1.28.428a2.07 2.07 0 0 1 1.31 1.309l.427 1.28c.09.27.471.27.56 0l.428-1.28a2.07 2.07 0 0 1 1.309-1.31l1.281-.427a.296.296 0 0 0 0-.56l-1.281-.428a2.07 2.07 0 0 1-1.309-1.309l-.427-1.28a.296.296 0 0 0-.561 0z",
              fill: "currentColor",
            }),
          ],
        }),
      U = n("yGJW"),
      D = n("OWtl"),
      L = n("hZax"),
      R = n("WFY2"),
      z = n("UR81"),
      W = n("soPY"),
      F = n("YXNO"),
      H = n("uAEM"),
      G = n("jauv"),
      B = n("Noam"),
      Y = n("NOPk"),
      q = n("Lhm2"),
      V = n("iPqE")
    let J = "oai/apps/accountSwitchSessions",
      K = "/api/auth/session",
      Q = "/account-switch/switch",
      Z = "X-OpenAI-Target-Path",
      $ = "X-OpenAI-Target-Route",
      X = "__current_account_session__",
      ee = m._H3({
        isDeactivated: m.zMY().optional(),
        isPersonalWorkspace: m.zMY().optional(),
        workspaceAccountId: m.YjP().min(1),
        workspaceImageUrl: m.YjP().nullable().optional(),
        workspaceName: m.YjP().nullable().optional(),
      }),
      et = m.YjP().nullable().default(null),
      en = m
        ._H3({
          authProvider: et,
          email: et,
          lastLoggedInAt: m.aig().nullable().default(null),
          name: et,
          phoneNumber: et,
          sessionToken: m.YjP().min(1),
          userId: et,
          userImageUrl: et,
          workspaces: m.YOg(m.L5J()).optional(),
        })
        .transform((e) => ({
          ...e,
          email: eS(e.email),
          workspaces: (function (e, t) {
            if (!Array.isArray(e)) return []
            let n = new Set(),
              l = !1,
              a = [],
              o = []
            for (let s of e) {
              let e = ee.safeParse(s)
              if (!e.success || n.has(e.data.workspaceAccountId)) continue
              n.add(e.data.workspaceAccountId)
              let i =
                !0 === e.data.isPersonalWorkspace ||
                e.data.workspaceAccountId === V.PERSONAL_WORKSPACE_ACCOUNT_ID ||
                (null != t && e.data.workspaceAccountId === t)
              if (i && l) continue
              let r = {
                isDeactivated: !0 === e.data.isDeactivated,
                isPersonalWorkspace: i,
                workspaceAccountId: e.data.workspaceAccountId,
                workspaceImageUrl: e.data.workspaceImageUrl ?? null,
                workspaceName: e.data.workspaceName?.trim() || null,
              }
              i ? ((l = !0), a.push(r)) : o.push(r)
            }
            return [...o, ...a]
          })(e.workspaces, e.userId),
        })),
      el = m._H3({
        authProvider: m.YjP().nullable().optional(),
        error: m.YjP().optional(),
        sessionToken: m.YjP().min(1),
        user: m
          ._H3({
            email: m.YjP().nullable().optional(),
            id: m.YjP().optional(),
            image: m.YjP().nullable().optional(),
            name: m.YjP().nullable().optional(),
            phone_number: m.YjP().nullable().optional(),
          })
          .nullable()
          .optional(),
      }),
      ea = (0, N._)(o.ac),
      eo = (0, N._)(async () => (await n.e(186456).then(() => n("wHma"))).LeaveDeactivatedWorkspaceDialog)
    function es() {
      let e,
        t = (0, a.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(u.A, {
              id: "codex.profileDropdown.switchAccountFailed",
              defaultMessage: "Couldn\u2019t switch accounts. Try again",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function ei(e) {
      let t,
        n,
        o,
        s,
        i,
        m,
        x,
        b,
        j,
        C,
        N,
        U,
        G,
        Y = (0, a.c)(51),
        {
          currentAccount: q,
          currentAccountLabel: J,
          currentAccounts: K,
          currentEmail: ee,
          currentUserId: et,
          currentUserImageUrl: en,
          currentUserName: el,
          renderAccounts: ei,
          onCloseProfileMenu: ef,
          returnHref: ew,
          showWorkspaceManagement: eA,
        } = e,
        eM = void 0 === eA || eA,
        eP = (0, r.gh)(D.u),
        eO = (0, p.A)(),
        { accountId: eE, userId: eU } = (0, _.As)(),
        eD = (0, h.$P)("/"),
        eL = (0, h.$P)("/workspace/deactivated"),
        eR = q?.id ?? null
      Y[0] !== q?.structure ? ((t = q?.structure?.toLowerCase()), (Y[0] = q?.structure), (Y[1] = t)) : (t = Y[1])
      let ez = "personal" === t,
        eW = null == q || ez,
        eF = (0, v.Dv)(eW ? en : (q?.profile_picture_url ?? null)),
        eH = (0, L.AS)(),
        eG = (0, L.Zj)(c.R),
        eB = (0, L.XR)(),
        eY = !eB && !eG
      Y[2] !== eY ? ((n = () => (eY ? ey() : [])), (Y[2] = eY), (Y[3] = n)) : (n = Y[3])
      let [eq, eV] = (0, d.useState)(n),
        [eJ, eK] = (0, d.useState)(null),
        [eQ, eZ] = (0, d.useState)(!1),
        e$ = (0, d.useRef)(null),
        [eX, e0] = (0, d.useState)(!1),
        [e5, e1] = (0, d.useState)(!1),
        [e2, e3] = (0, d.useState)(null),
        [e7, e6] = (0, d.useState)(!1),
        [e8, e4] = (0, d.useState)(null),
        e9 = null != K,
        te = (0, V.getCurrentSessionWorkspaces)(K),
        tt = eM && eQ && te.some(em) && eH.getLayer("891114417").get("recovery_screen_enabled", !1),
        { data: tn } = (0, r._U)(f.sE, eE, { enabled: tt && null != eE && null != eU }),
        tl = eY && (0, c.h)(K),
        ta = e9
          ? (function ({
              canAddAccountSwitchSession: e,
              currentEmail: t,
              currentSessionToken: n,
              currentUserId: l,
              currentUserImageUrl: a,
              currentUserName: o,
              currentWorkspaces: s,
              sessions: i,
            }) {
              let r = i.find((e) => ej(e, n, l, t)),
                c = r
              s.length > 0 &&
                (c =
                  null == r
                    ? {
                        authProvider: null,
                        email: eS(t),
                        lastLoggedInAt: null,
                        name: o,
                        phoneNumber: null,
                        sessionToken: X,
                        userId: l,
                        userImageUrl: a,
                        workspaces: s,
                      }
                    : { ...r, name: o ?? r.name, userImageUrl: a ?? r.userImageUrl, sessionToken: X, workspaces: s })
              let d = i.filter((e) => e !== r)
              return e ? (null == c ? d : [c, ...d]) : null == c ? [] : [c]
            })({
              canAddAccountSwitchSession: tl,
              currentEmail: ee,
              currentSessionToken: eJ,
              currentUserId: et,
              currentUserImageUrl: en,
              currentUserName: el,
              currentWorkspaces: te,
              sessions: eq,
            })
          : [],
        to = () => tl && !eH.checkGate(c.R),
        ts = tl && (!(0, A.A)() || ta.length < 2),
        ti = (e, t) => {
          let n = void 0 === e ? te : e,
            l = void 0 === t ? tl : t
          return eY && e9
            ? (e1(!0),
              ex(n, l, { userId: et, imageUrl: en, name: el })
                .then((e) => (null != e && (eK(e.currentSessionToken), eV(e.sessions)), e))
                .catch(eh)
                .finally(() => {
                  e1(!1)
                }))
            : Promise.resolve(null)
        },
        tr = (0, d.useEffectEvent)(() => {
          queueMicrotask(() => {
            ti()
          })
        })
      ;(Y[4] !== K || Y[5] !== eY || Y[6] !== tr
        ? ((o = () => {
            eY && null != K && tr()
          }),
          (Y[4] = K),
          (Y[5] = eY),
          (Y[6] = tr),
          (Y[7] = o))
        : (o = Y[7]),
        Y[8] !== tl || Y[9] !== K || Y[10] !== eY
          ? ((s = [tl, K, eY]), (Y[8] = tl), (Y[9] = K), (Y[10] = eY), (Y[11] = s))
          : (s = Y[11]),
        (0, d.useEffect)(o, s),
        Y[12] !== q?.name ? ((i = q?.name?.trim() || null), (Y[12] = q?.name), (Y[13] = i)) : (i = Y[13]))
      let tc = i,
        td = (eW ? et : q?.id) ?? void 0
      Y[14] !== eW
        ? ((m = eW ? void 0 : (0, l.jsx)(E, { className: "size-5" })), (Y[14] = eW), (Y[15] = m))
        : (m = Y[15])
      let tu = eW ? el : tc
      Y[16] !== eF || Y[17] !== m || Y[18] !== tu || Y[19] !== td
        ? ((x = (0, l.jsx)(I.e, { alt: "", colorKey: td, fallback: m, name: tu, size: "response", src: eF })),
          (Y[16] = eF),
          (Y[17] = m),
          (Y[18] = tu),
          (Y[19] = td),
          (Y[20] = x))
        : (x = Y[20])
      let tp = x,
        th = q?.plan_type === "quorum" ? (el ?? tc) : tc,
        tm = eW ? (el ?? J) : (th ?? J),
        tf = (K?.accounts?.length ?? 0) > 1
      ;(Y[21] !== q || Y[22] !== tf
        ? ((b = (0, l.jsx)(F.Zr, { account: q, hasMultipleWorkspaces: tf })), (Y[21] = q), (Y[22] = tf), (Y[23] = b))
        : (b = Y[23]),
        Y[24] !== tm || Y[25] !== b || Y[26] !== tp
          ? ((j = { label: tm, subtitle: b, icon: tp }), (Y[24] = tm), (Y[25] = b), (Y[26] = tp), (Y[27] = j))
          : (j = Y[27]))
      let tg = j
      if (!eY && te.length < 2 && null == ei) return (0, l.jsx)(F.Xs, { disabled: !0, workspaceIdentity: tg })
      let tx = (e, t) => {
          let n = eb(e, t),
            a = ej(e, eJ, et, ee)
          if (
            null != e2 ||
            (!a && !to()) ||
            (!t.isDeactivated && !1 !== t.canAccessWithSession && eC(e, t, eJ, et, ee, eR, ez))
          )
            return Promise.resolve()
          ;(e6(!1), e4(null), e3(n))
          let o = a ? "workspace_switcher" : "account_switcher",
            s = (0, V.getWorkspaceSwitchRefreshUrl)(t.isDeactivated ? eL : (ew ?? eD))
          e_({ scope: eP, action: "triggered", session: e, switchFlow: o, workspace: t })
          let i = (0, g.beginBrowserWorkspaceSwitch)({ showLoadingScreen: !0 }),
            r = t.isDeactivated ? ef : void 0
          r?.()
          let c = (e) => {
            ;(null != r
              ? eP
                  .get(O.Id)
                  .danger(e ?? (0, l.jsx)(es, {}), {
                    errorAnalytics: { toastId: "reactivate-workspace-switch-failed" },
                  })
              : (e4(e ?? null), e6(!0)),
              e3(null))
          }
          if (a) {
            let n = (0, V.getWorkspaceRoutingOverride)(eH)
            return (0, V.setCurrentAccountForWorkspaceSwitch)(t, n, s)
              .then(async (n) => {
                let { willRedirect: l } = n
                ;(e_({ scope: eP, action: "succeeded", session: e, switchFlow: o, workspace: t }),
                  l || (await (0, V.handleBrowserAccountChangeAndRefresh)(s)))
              })
              .catch((e) => {
                ;(R.v.error("Browser workspace switch failed", { safe: { switchFlow: o }, sensitive: { error: e } }),
                  c(
                    e instanceof V.WorkspaceTokenExchangeError
                      ? `${e.message} Connect to an approved network or contact your workspace admin.`
                      : void 0,
                  ))
              })
              .finally(i)
          }
          return (async function (e, t = eT(e)[0]?.workspaceAccountId) {
            return (
              await (0, k.Jh)(),
              (0, g.runWithBrowserAuthSessionLock)(() =>
                (async function (e, t = eT(e)[0]?.workspaceAccountId) {
                  let n,
                    l = (0, w.Qk)()
                  try {
                    let a = await fetch(Q, {
                      method: "POST",
                      credentials: "include",
                      headers: {
                        ...(0, w.zQ)(l),
                        "Content-Type": "application/json",
                        "OAI-Account-Switch-Session-Token": e.sessionToken,
                        [Z]: Q,
                        [$]: Q,
                      },
                      body: JSON.stringify({ workspaceAccountId: t }),
                    })
                    if (!a.ok) {
                      n = (0, W.PT)(a.status)
                      let e = await a.text()
                      throw Error(e || "Failed to switch accounts.")
                    }
                    ;(0, w.QR)(l, {
                      operation: "account_switch",
                      flow: "ordinary_switch",
                      phase: "outcome",
                      outcome: "succeeded",
                      credential: "saved_account",
                      decision: "retain",
                    })
                  } catch (e) {
                    throw (
                      (0, w.QR)(l, {
                        ...(n ?? (0, W.md)(e)),
                        operation: "account_switch",
                        flow: "ordinary_switch",
                        phase: "decision",
                        outcome: "failed",
                        cause: "switch_failure",
                        credential: "saved_account",
                        decision: "retain",
                        failure_source: "account_switch",
                      }),
                      e
                    )
                  }
                })(e, t),
              )
            )
          })(e, t.workspaceAccountId)
            .then(
              () => (
                e_({ scope: eP, action: "succeeded", session: e, switchFlow: o, workspace: t }),
                (0, V.handleBrowserAccountChangeAndRefresh)(s)
              ),
            )
            .catch((e) => {
              ;(R.v.error("Browser saved account switch failed", { safe: { switchFlow: o }, sensitive: { error: e } }),
                eV(ey()),
                c())
            })
            .finally(i)
        },
        tw = (e) => {
          !eX &&
            to() &&
            (e0(!0),
            ti()
              .then(async (t) => {
                if (null == t) throw Error("Could not save the current login before adding another account")
                if (t.sessions.length < 2)
                  return void (await (async function (e, t = window.location.href, n) {
                    let l = new URL("/", window.location.origin)
                    try {
                      let e = new URL(t, window.location.origin)
                      e.origin === window.location.origin && (l = e)
                    } catch {}
                    ;(l.searchParams.set("account_switch", "true"),
                      l.searchParams.set("account_switch_login", "add_account"))
                    let a = (0, g.getBrowserAuthPageUrl)("login")
                    ;(null != n && a.searchParams.set("screen_hint", n),
                      a.searchParams.set("next", `${l.pathname}${l.search}${l.hash}`),
                      await (0, B.UO)(e),
                      window.location.assign(a.toString()))
                  })(eP, ew, e))
                if ((0, A.A)()) throw Error("The side panel cannot replace a saved account")
                ;(0, M.qf)(eP, eg, {
                  accounts: t.sessions,
                  currentSessionToken: t.currentSessionToken,
                  returnHref: ew,
                  screenHint: e,
                  onSessionsChanged: () => eV(ey()),
                })
              })
              .catch(() => {
                eP.get(O.Id).danger(
                  (0, l.jsx)(u.A, {
                    id: "codex.profileDropdown.addAccountFailed",
                    defaultMessage: "Couldn\u2019t add an account. Try again.",
                  }),
                  { errorAnalytics: { toastId: "saved-account-add-failed" } },
                )
              })
              .finally(() => {
                e0(!1)
              }))
        }
      if (null != ei)
        return ei({
          accounts: ta.map((e, t) => ({
            key: e.userId ?? `saved-account-${t}`,
            name: e.name,
            label: eN(e),
            imageUrl: e.userImageUrl,
            isCurrent: ej(e, eJ, et, ee),
            select: async () => {
              let t = eT(e),
                n = t.find(ep) ?? t.find(eu) ?? t[0]
              null != n && (await tx(e, n))
            },
          })),
          ready: e9,
          pending: eX || null != e2,
          error: e7,
          addAccount: ts ? tw : void 0,
        })
      let t_ = null
      if (null != e8) {
        let e
        ;(Y[28] !== e8
          ? ((e = (0, l.jsx)(T.ms.Item, { disabled: !0, children: e8 })), (Y[28] = e8), (Y[29] = e))
          : (e = Y[29]),
          (t_ = e))
      } else if (e7) {
        let e
        ;(Y[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(T.ms.Item, { disabled: !0, children: (0, l.jsx)(es, {}) })), (Y[30] = e))
          : (e = Y[30]),
          (t_ = e))
      }
      let ty = 2 === ta.length && ta.every(ed),
        tv = F.Xs,
        tA = (e) => {
          ;(eZ(e), e && ti())
        },
        tk = ta.map((e, t) =>
          (0, l.jsxs)(
            d.Fragment,
            {
              children: [
                !ty &&
                  (0, l.jsxs)(l.Fragment, {
                    children: [t > 0 && (0, l.jsx)(T.ms.Separator, {}), (0, l.jsx)(H.L, { label: eN(e) })],
                  }),
                eT(e).map((t) =>
                  ((e, t) => {
                    let n = eC(e, t, eJ, et, ee, eR, ez),
                      a = eb(e, t),
                      o = ej(e, eJ, et, ee) ? K?.accounts?.find((e) => e.id === t.workspaceAccountId) : void 0,
                      s =
                        !tt &&
                        !0 === t.isDeactivated &&
                        o?.structure === "workspace" &&
                        "account-owner" === o.account_user_role &&
                        (0, z.Hw)(o.plan_type) &&
                        !1 !== o.can_access_with_session,
                      i = tt && t.isDeactivated && null != o ? tn?.accounts[t.workspaceAccountId] : void 0,
                      r =
                        null != eU &&
                        i?.account.structure === "workspace" &&
                        !0 === i.account.is_deactivated &&
                        !0 === i.account.eligible_for_reactivation &&
                        null != i.account.account_user_role &&
                        (0, z.Hw)(i.account.plan_type) &&
                        !1 !== i.can_access_with_session,
                      c = !0 === t.isDeactivated && eM,
                      d = "default"
                    t.isDeactivated &&
                      !r &&
                      (d =
                        eQ && c && s && !eB && eH.getExperiment("1283717114").get("click_to_reactivate", !1)
                          ? "deactivated_reactivate_on_select"
                          : "deactivated")
                    let p = (0, l.jsx)(
                      H.A,
                      {
                        workspace: t,
                        compactName: ty ? e.name : null,
                        userId: e.userId,
                        userImageUrl: e.userImageUrl,
                        avatarName: e.name ?? t.workspaceName ?? eN(e),
                        current: n,
                        switching: e2 === a,
                        type: d,
                        disabled: null != e2,
                        className: c ? "min-w-0 flex-1" : void 0,
                        compactAccountLabel: ty ? eN(e) : null,
                        onSelect: () => {
                          if (r && "account-owner" !== i.account.account_user_role) {
                            ;(eP.set(y._, { accountId: t.workspaceAccountId, userId: eU }), ef?.())
                            return
                          }
                          tx(e, t)
                        },
                      },
                      a,
                    )
                    if (c) {
                      let i = te.find((e) => e.workspaceAccountId === eE),
                        r =
                          o?.structure.toLowerCase() === "workspace" &&
                          null != eE &&
                          eE === eR &&
                          null != eU &&
                          eU === et &&
                          null != i &&
                          !i.isDeactivated &&
                          !n,
                        c = t.workspaceName?.trim()
                          ? eO.formatMessage(
                              {
                                id: "codex.profileDropdown.deactivatedWorkspace.namedOptions",
                                defaultMessage: "Options for {workspaceName}",
                              },
                              { workspaceName: t.workspaceName.trim() },
                            )
                          : eO.formatMessage({
                              id: "codex.profileDropdown.deactivatedWorkspace.options",
                              defaultMessage: "Workspace options",
                            })
                      return (0, l.jsxs)(
                        "div",
                        {
                          className: "flex items-center pe-2.5",
                          children: [
                            p,
                            (0, l.jsxs)(T.Ab, {
                              align: "end",
                              alignOffset: -4,
                              contentWidth: "sm",
                              disabled: eX || null != e2,
                              modal: !0,
                              onCloseAutoFocus: (e) => {
                                e$.current === a && (e.preventDefault(), (e$.current = null))
                              },
                              onInteractOutside: (e) => {
                                "pointerdown" === e.detail.originalEvent.type && (e$.current = a)
                              },
                              onOpenChange: (e) => {
                                e && (e$.current = null)
                              },
                              side: "bottom",
                              triggerButton: (0, l.jsx)(T.ms.ItemSlot, {
                                asChild: !0,
                                onPointerMove: ec,
                                onSelect: er,
                                children: (0, l.jsx)(P.p, { label: c, opticallyAlign: "end", size: "sm" }),
                              }),
                              children: [
                                s
                                  ? (0, l.jsx)(T.ms.Item, {
                                      onSelect: () => {
                                        tx(e, t)
                                      },
                                      children: (0, l.jsx)(u.A, {
                                        id: "codex.profileDropdown.reactivateWorkspace",
                                        defaultMessage: "Reactivate workspace",
                                      }),
                                    })
                                  : null,
                                (0, l.jsx)(T.ms.Item, {
                                  disabled: !r,
                                  focusableWhenDisabled: !0,
                                  onSelect: () => {
                                    r &&
                                      null != o &&
                                      null != eE &&
                                      null != eU &&
                                      (0, M.qf)(eP, eo, {
                                        email: ee,
                                        expectedIdentity: { accountId: eE, userId: eU },
                                        onLeft: () => {
                                          var n, l
                                          return (
                                            (n = e),
                                            (l = t.workspaceAccountId),
                                            (0, g.runWithBrowserAuthSessionLock)(async () => {
                                              ev(
                                                ey().map((e) =>
                                                  ek(e, n)
                                                    ? {
                                                        ...e,
                                                        workspaces: e.workspaces.filter(
                                                          (e) => e.workspaceAccountId !== l,
                                                        ),
                                                      }
                                                    : e,
                                                ),
                                              )
                                            })
                                          )
                                        },
                                        workspace: o,
                                      })
                                  },
                                  tone: "destructive",
                                  tooltipText: r
                                    ? void 0
                                    : (0, l.jsx)(u.A, {
                                        id: "codex.profileDropdown.deactivatedWorkspace.leaveUnavailable",
                                        defaultMessage: "Switch to an active workspace in this account to leave",
                                      }),
                                  children: (0, l.jsx)(u.A, {
                                    id: "codex.profileDropdown.deactivatedWorkspace.leave",
                                    defaultMessage: "Leave workspace",
                                  }),
                                }),
                              ],
                            }),
                          ],
                        },
                        a,
                      )
                    }
                    return p
                  })(e, t),
                ),
              ],
            },
            eI(e),
          ),
        )
      return (
        Y[31] !== e9 || Y[32] !== e5 || Y[33] !== ta
          ? ((C =
              (e5 || !e9) && 0 === ta.length
                ? (0, l.jsx)(T.ms.Item, {
                    disabled: !0,
                    children: (0, l.jsx)(u.A, {
                      id: "codex.profileDropdown.loadingAccounts",
                      defaultMessage: "Loading accounts\u2026",
                    }),
                  })
                : null),
            (Y[31] = e9),
            (Y[32] = e5),
            (Y[33] = ta),
            (Y[34] = C))
          : (C = Y[34]),
        Y[35] !== eY || Y[36] !== eM
          ? ((N = eY && eM ? (0, l.jsx)(ea, { placement: "account" }) : null), (Y[35] = eY), (Y[36] = eM), (Y[37] = N))
          : (N = Y[37]),
        Y[38] !== tw || Y[39] !== ta || Y[40] !== ts
          ? ((U = ts
              ? (0, l.jsxs)(l.Fragment, {
                  children: [
                    ta.length > 0 ? (0, l.jsx)(T.ms.Separator, {}) : null,
                    (0, l.jsx)(T.ms.Item, {
                      leftIcon: (0, l.jsx)(S.ONy, {}),
                      onSelect: () => tw(),
                      children: (0, l.jsx)(u.A, {
                        id: "codex.profileDropdown.addAccount",
                        defaultMessage: "Add account",
                      }),
                    }),
                  ],
                })
              : null),
            (Y[38] = tw),
            (Y[39] = ta),
            (Y[40] = ts),
            (Y[41] = U))
          : (U = Y[41]),
        Y[42] !== tv ||
        Y[43] !== t_ ||
        Y[44] !== tA ||
        Y[45] !== tk ||
        Y[46] !== C ||
        Y[47] !== N ||
        Y[48] !== U ||
        Y[49] !== tg
          ? ((G = (0, l.jsxs)(tv, { workspaceIdentity: tg, onOpenChange: tA, children: [tk, C, t_, N, U] })),
            (Y[42] = tv),
            (Y[43] = t_),
            (Y[44] = tA),
            (Y[45] = tk),
            (Y[46] = C),
            (Y[47] = N),
            (Y[48] = U),
            (Y[49] = tg),
            (Y[50] = G))
          : (G = Y[50]),
        G
      )
    }
    function er(e) {
      return e.preventDefault()
    }
    function ec(e) {
      "mouse" === e.pointerType && e.preventDefault()
    }
    function ed(e) {
      return 1 === eT(e).length
    }
    function eu(e) {
      return !e.isDeactivated
    }
    function ep(e) {
      return e.isPersonalWorkspace && !e.isDeactivated
    }
    function eh() {
      return null
    }
    function em(e) {
      return e.isDeactivated
    }
    async function ef(e, t, n, a, o, s) {
      if ((0, A.A)()) return null
      let i = ey(),
        r = i.find((e) => ej(e, null, t, n))
      if (0 === i.length || (1 === i.length && null != r)) return null
      if (null == t && null == n) throw Error("Cannot verify the signed-in account before logout")
      let d = async () => {
          let e = await o().catch(() => null)
          if (null == e || !(0, c.h)(e)) return null
          let l = await ex((0, V.getCurrentSessionWorkspaces)(e), !0, {
            userId: t,
            email: n,
            name: null,
            imageUrl: null,
          })
          if (null == l) throw Error("The signed-in account changed before opening logout")
          return l
        },
        p = await d()
      if (null == p || p.sessions.length < 2) return null
      let h = !1
      return p.sessions.map((t, n) => ({
        id: t.userId ?? String(n),
        label: eN(t),
        imageUrl: t.userImageUrl,
        onSelect: () => {
          h ||
            ((h = !0),
            d()
              .then((e) => {
                let n = e?.sessions.find(
                  (e) => e.userId === t.userId && (null != t.userId || e.sessionToken === t.sessionToken),
                )
                if (!e || !n) throw Error("The selected account changed before logout")
                return ew({
                  currentSessionToken: e.currentSessionToken,
                  session: n,
                  returnHref: a,
                  pendingAction: G.Hl,
                  navigateToLogout: s,
                })
              })
              .catch(() => {
                ;((h = !1),
                  e
                    .get(O.Id)
                    .danger(
                      (0, l.jsx)(u.A, {
                        id: "codex.savedAccount.failed",
                        defaultMessage: "Couldn\u2019t log out this account. Try again.",
                      }),
                      { errorAnalytics: { toastId: "saved-account-logout-failed" } },
                    ))
              }))
        },
      }))
    }
    function eg(e) {
      let t,
        n,
        o,
        s,
        i,
        r,
        c,
        p,
        h,
        m,
        f,
        g,
        x,
        w,
        _,
        y,
        v,
        A = (0, a.c)(50),
        { accounts: k, currentSessionToken: I, onClose: T, onSessionsChanged: N, returnHref: M, screenHint: P } = e,
        [O, E] = (0, d.useState)(k[0]?.sessionToken ?? null),
        [U, D] = (0, d.useState)(!1),
        [L, R] = (0, d.useState)(!1)
      if (A[0] !== k || A[1] !== O) {
        let e
        ;(A[3] !== O ? ((e = (e) => e.sessionToken === O), (A[3] = O), (A[4] = e)) : (e = A[4]),
          (t = k.find(e)),
          (A[0] = k),
          (A[1] = O),
          (A[2] = t))
      } else t = A[2]
      let z = t
      A[5] !== I || A[6] !== U || A[7] !== N || A[8] !== M || A[9] !== P || A[10] !== z
        ? ((n = () =>
            null == z || U
              ? Promise.resolve()
              : (D(!0),
                R(!1),
                ew({
                  ...{ currentSessionToken: I, session: z, returnHref: M, screenHint: P },
                  pendingAction: G.I,
                }).catch(() => {
                  ;(N(), R(!0), D(!1))
                }))),
          (A[5] = I),
          (A[6] = U),
          (A[7] = N),
          (A[8] = M),
          (A[9] = P),
          (A[10] = z),
          (A[11] = n))
        : (n = A[11])
      let W = n
      if (
        (A[12] !== U || A[13] !== T
          ? ((o = (e) => {
              e || U || T()
            }),
            (A[12] = U),
            (A[13] = T),
            (A[14] = o))
          : (o = A[14]),
        A[15] !== W
          ? ((s = (e) => {
              ;(e.preventDefault(), W())
            }),
            (A[15] = W),
            (A[16] = s))
          : (s = A[16]),
        A[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(j.L3, {
              asChild: !0,
              children: (0, l.jsx)("span", {
                children: (0, l.jsx)(u.A, {
                  id: "codex.profileDropdown.accountSwitcherLogout.title",
                  defaultMessage: "Choose an account to log out",
                }),
              }),
            })),
            (A[17] = i))
          : (i = A[17]),
        A[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)(C.OO, {
              children: (0, l.jsx)(C.c7, {
                title: i,
                subtitle: (0, l.jsx)(j.rr, {
                  children: (0, l.jsx)(u.A, {
                    id: "codex.profileDropdown.accountSwitcherLogout.description",
                    defaultMessage:
                      "You\u2019re already logged in to two accounts. Log out of one to add a new account.",
                  }),
                }),
              }),
            })),
            (A[18] = r))
          : (r = A[18]),
        A[19] !== k || A[20] !== U || A[21] !== O)
      ) {
        let e
        ;(A[23] !== U || A[24] !== O
          ? ((e = (e) => {
              let t = e.sessionToken === O
              return (0, l.jsxs)(
                b.$,
                {
                  className: "w-full",
                  type: "button",
                  color: t ? "secondary" : "ghostActive",
                  size: "dialog",
                  "aria-pressed": t,
                  disabled: U,
                  onClick: () => {
                    E(e.sessionToken)
                  },
                  children: [
                    (0, l.jsx)(S.ALZ, { className: t ? void 0 : "invisible" }),
                    (0, l.jsx)("span", {
                      className: "min-w-0 truncate",
                      children:
                        eN(e) ??
                        (0, l.jsx)(u.A, { id: "codex.profileDropdown.unnamedAccount", defaultMessage: "Account" }),
                    }),
                  ],
                },
                eI(e),
              )
            }),
            (A[23] = U),
            (A[24] = O),
            (A[25] = e))
          : (e = A[25]),
          (c = k.map(e)),
          (A[19] = k),
          (A[20] = U),
          (A[21] = O),
          (A[22] = c))
      } else c = A[22]
      ;(A[26] !== c
        ? ((p = (0, l.jsx)("div", { className: "flex flex-col gap-1", children: c })), (A[26] = c), (A[27] = p))
        : (p = A[27]),
        A[28] !== L
          ? ((h = L
              ? (0, l.jsx)("p", {
                  role: "alert",
                  className: "mt-3 text-sm text-danger",
                  children: (0, l.jsx)(u.A, {
                    id: "codex.profileDropdown.accountSwitcherLogout.failed",
                    defaultMessage: "Couldn\u2019t log out this account. Try again",
                  }),
                })
              : null),
            (A[28] = L),
            (A[29] = h))
          : (h = A[29]),
        A[30] !== p || A[31] !== h
          ? ((m = (0, l.jsxs)(C.OO, { children: [p, h] })), (A[30] = p), (A[31] = h), (A[32] = m))
          : (m = A[32]),
        A[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, l.jsx)(u.A, {
              id: "codex.profileDropdown.accountSwitcherLogout.cancel",
              defaultMessage: "Cancel",
            })),
            (A[33] = f))
          : (f = A[33]),
        A[34] !== U || A[35] !== T
          ? ((g = (0, l.jsx)(b.$, { color: "ghost", type: "button", disabled: U, onClick: T, children: f })),
            (A[34] = U),
            (A[35] = T),
            (A[36] = g))
          : (g = A[36]))
      let F = U || null == z
      return (
        A[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, l.jsx)(u.A, {
              id: "codex.profileDropdown.accountSwitcherLogout.confirm",
              defaultMessage: "Log out and continue",
            })),
            (A[37] = x))
          : (x = A[37]),
        A[38] !== F
          ? ((w = (0, l.jsx)(b.$, { color: "danger", type: "submit", disabled: F, children: x })),
            (A[38] = F),
            (A[39] = w))
          : (w = A[39]),
        A[40] !== g || A[41] !== w
          ? ((_ = (0, l.jsx)(C.OO, { children: (0, l.jsxs)(C.Es, { children: [g, w] }) })),
            (A[40] = g),
            (A[41] = w),
            (A[42] = _))
          : (_ = A[42]),
        A[43] !== m || A[44] !== _ || A[45] !== s
          ? ((y = (0, l.jsxs)(C.R4, { as: "form", onSubmit: s, children: [r, m, _] })),
            (A[43] = m),
            (A[44] = _),
            (A[45] = s),
            (A[46] = y))
          : (y = A[46]),
        A[47] !== y || A[48] !== o
          ? ((v = (0, l.jsx)(j.lG, { open: !0, onOpenChange: o, size: "narrow", children: y })),
            (A[47] = y),
            (A[48] = o),
            (A[49] = v))
          : (v = A[49]),
        v
      )
    }
    function ex(e, t, n, l) {
      return (0, g.runWithBrowserAuthSessionLock)(async () => {
        var a, o, s, i, r, c, d
        let u,
          p,
          h,
          f,
          g = AbortSignal.timeout(1e4),
          x = await fetch(K, {
            cache: "no-store",
            credentials: "include",
            headers: { [Z]: K, [$]: K },
            signal: null == l ? g : AbortSignal.any([l, g]),
          })
        if (!x.ok) throw Error("Could not fetch account switch session")
        let w = await x.json()
        if (m.rej({ WARNING_BANNER: m.YjP().optional() }).safeParse(w).success) return null
        let _ = el.safeParse(w)
        if (!_.success) throw Error("Invalid account switch session response")
        if (
          null != _.data.error ||
          !(n?.userId != null && _.data.user?.id != null
            ? n.userId === _.data.user.id
            : n?.email == null || eS(n.email) === eS(_.data.user?.email))
        )
          return null
        l?.throwIfAborted()
        let y = ey(),
          v =
            ((a = y),
            (o = _.data),
            (s = e),
            (i = n?.imageUrl ?? null),
            (r = n?.name ?? null),
            (u = { email: eS(o.user?.email), sessionToken: o.sessionToken, userId: o.user?.id ?? null }),
            (h = {
              ...(p = a.find((e) => ek(e, u)) ?? en.parse({ sessionToken: o.sessionToken })),
              authProvider: o.authProvider ?? p.authProvider,
              email: u.email ?? p.email,
              lastLoggedInAt: Date.now(),
              name: r ?? o.user?.name ?? p.name,
              phoneNumber: o.user?.phone_number ?? p.phoneNumber,
              sessionToken: o.sessionToken,
              userId: u.userId ?? p.userId,
              userImageUrl: i ?? o.user?.image ?? p.userImageUrl,
              workspaces:
                s.length > 0
                  ? s.map((e) => ({
                      workspaceAccountId: e.workspaceAccountId,
                      workspaceName: e.workspaceName,
                      workspaceImageUrl: e.workspaceImageUrl,
                      isPersonalWorkspace: e.isPersonalWorkspace,
                      isDeactivated: e.isDeactivated,
                    }))
                  : p.workspaces,
            }),
            eA([...a.filter((e) => !ek(e, u)), h])),
          A = v.find((e) => e.sessionToken === _.data.sessionToken)
        if (null == A) throw Error("Could not find current account switch session")
        let k = t
          ? v
          : ((c = y),
            (d = _.data),
            (f = c.filter((e) => ej(e, d.sessionToken, d.user?.id ?? null, d.user?.email ?? null))).length !==
              c.length && ev(f),
            f)
        return (t && ev(k), { sessions: k, currentSession: A, currentSessionToken: _.data.sessionToken })
      })
    }
    function ew({
      pendingAction: e,
      currentSessionToken: t,
      session: n,
      returnHref: l,
      screenHint: a,
      navigateToLogout: o,
    }) {
      if ((0, A.A)()) return Promise.reject(Error("The side panel cannot log out a selected account"))
      let i = (0, g.beginBrowserWorkspaceSwitch)(),
        r = (function (e, t, n, l, a) {
          let o = t.sessionToken === X ? n : t.sessionToken
          if (null == o) return null
          let i = (function (e) {
              if (null != e.email) return e.email
              if (null == e.phoneNumber) return null
              let t = e.phoneNumber.replace(/\D/g, "")
              return t.length > 0 ? t : null
            })(t),
            r = window.crypto.randomUUID(),
            c = new URL(l ?? window.location.href, window.location.origin),
            d = {
              flowId: r,
              pendingResume: null == i ? "logout_switch" : "logout_switch_" + i,
              pendingAction: e,
              pendingCallbackUrl: c.pathname + c.search + c.hash,
              screenHint: a,
              storedSessionToken:
                t.sessionToken === X
                  ? (ey().find((e) => ej(e, null, t.userId, t.email))?.sessionToken ?? o)
                  : t.sessionToken,
              selectedSessionToken: o,
              logoutEvent: (0, Y.TV)({
                logoutCaller: "account_switch",
                reasonV2: s.Hf.ACCESS_LOGOUT_REASON_V2_INTENTIONAL_USER_INITIATED_ACCOUNT_SWITCH,
                preLogoutUserId: t.userId,
                authSessionLoggingId: o === n ? void 0 : null,
              }),
              selectedWorkspaceAccountId: eT(t)[0]?.workspaceAccountId,
            }
          return (0, G.tZ)(d) ? d : null
        })(e, n, t, l, a),
        c = (0, g.getBrowserChatGptAuthSnapshot)(),
        d = (0, q.lb)("account_switch", "account_switch", r?.logoutEvent, {
          userId: c?.userId ?? void 0,
          accountId: c?.accountId ?? void 0,
        })
      return (async () => {
        if (null == r) throw Error("Failed to stage add-account logout continuation.")
        if (
          !(0, G.mw)(r) ||
          (await (0, g.runWithBrowserAuthSessionLock)(async () => {
            if (!(0, G.Go)(r)) throw ((0, G.Rt)(r), Error("Add-account logout continuation was replaced."))
          }),
          !(0, G.u0)(r))
        )
          throw ((0, G.JY)(r), Error("Add-account logout continuation was replaced."))
        if (!(await (0, G.nz)(r, () => (0, x.v)(() => {}))))
          throw Error("Add-account logout continuation was replaced.")
        let e = (0, q.W3)("/auth/logout?account_switch_action=logout", d, r.logoutEvent)
        null != o ? (await o(e), i()) : window.location.assign(new URL(e, window.location.origin).href)
      })().catch((e) => {
        throw (i(), null != r && (0, G.JY)(r), e)
      })
    }
    function e_({ scope: e, action: t, session: n, switchFlow: l, workspace: a }) {
      ;(0, U.yy)(e, i.cJo, {
        actionType:
          "triggered" === t
            ? "CHATGPT_ACCOUNT_SWITCHER_ACTION_TYPE_SWITCH_TRIGGERED"
            : "CHATGPT_ACCOUNT_SWITCHER_ACTION_TYPE_SWITCH_SUCCEEDED",
        sourceType:
          "workspace_switcher" === l
            ? "CHATGPT_ACCOUNT_SWITCHER_SOURCE_TYPE_WORKSPACE_SWITCHER"
            : "CHATGPT_ACCOUNT_SWITCHER_SOURCE_TYPE_ACCOUNT_SWITCHER_MENU",
        switchFlowType:
          "workspace_switcher" === l
            ? "CHATGPT_ACCOUNT_SWITCHER_SWITCH_FLOW_TYPE_WORKSPACE_SWITCHER"
            : "CHATGPT_ACCOUNT_SWITCHER_SWITCH_FLOW_TYPE_ACCOUNT_SWITCHER",
        targetWorkspaceAccountId: a.workspaceAccountId,
        toUserId: n.userId ?? void 0,
      })
    }
    function ey() {
      try {
        let e = window.localStorage.getItem(J)
        if (null == e) return []
        let t = JSON.parse(e)
        if (!Array.isArray(t)) return []
        return eA(
          t.flatMap((e) => {
            let t = en.safeParse(e)
            return t.success ? [t.data] : []
          }),
        )
      } catch {
        return []
      }
    }
    function ev(e) {
      try {
        window.localStorage.setItem(J, JSON.stringify(eA(e)))
      } catch {}
    }
    function eA(e) {
      let t = [...e].sort((e, t) => (t.lastLoggedInAt ?? -1) - (e.lastLoggedInAt ?? -1)),
        n = []
      for (let e of t) if (!n.some((t) => ek(t, e)) && (n.push(e), 2 === n.length)) break
      return n
    }
    function ek(e, t) {
      return (
        e.sessionToken === t.sessionToken ||
        (null != e.userId && null != t.userId
          ? e.userId === t.userId
          : null != e.email && null != t.email && e.email === t.email)
      )
    }
    function eI(e) {
      return null != e.userId ? `user:${e.userId}` : null != e.email ? `email:${e.email}` : `token:${e.sessionToken}`
    }
    function eb(e, t) {
      return `${e.sessionToken}:${t.workspaceAccountId}`
    }
    function ej(e, t, n, l) {
      if (e.sessionToken === X) return !0
      if (null != n && null != e.userId) return e.userId === n
      if (null != t) return e.sessionToken === t
      let a = eS(l)
      return null != a && e.email === a
    }
    function eC(e, t, n, l, a, o, s) {
      return !!ej(e, n, l, a) && (null != o ? t.workspaceAccountId === o : s && !0 === t.isPersonalWorkspace)
    }
    function eT(e) {
      return e.workspaces.length > 0
        ? e.workspaces
        : [
            {
              canAccessWithSession: !0,
              isDeactivated: !1,
              isPersonalWorkspace: !0,
              workspaceAccountId: V.PERSONAL_WORKSPACE_ACCOUNT_ID,
              workspaceImageUrl: null,
              workspaceName: null,
            },
          ]
    }
    function eS(e) {
      return "string" == typeof e && e.trim().length > 0 ? e.trim().toLowerCase() : null
    }
    function eN(e) {
      if (null != e.email) return e.email
      let t = (function (e) {
        if (null == e) return null
        let t = e.replace(/\D/g, "")
        return 0 === t.length ? null : "***" + t.slice(-4).padStart(4, "*")
      })(e.phoneNumber)
      return null == t ? e.name : null == e.name ? t : e.name + " (" + t + ")"
    }
  },
  IVht(e, t, n) {
    n.d(t, { ProfileDropdownItems: () => nw })
    var l = n("alUj"),
      a = n("niyd"),
      o = n("XyTt"),
      s = n("gv9R"),
      i = n("c2QW"),
      r = n("iRMi"),
      c = n("iAmw"),
      d = n("EOPZ"),
      u = n("T2e4"),
      p = n("NEQx"),
      h = n("s4MD"),
      m = n("Qj3r"),
      f = n("on57"),
      g = n("fo2r"),
      x = n("tCkh"),
      w = n("AApV"),
      _ = n("H5Qk"),
      y = n("VsZQ"),
      v = n("Uokk"),
      A = n("To5n"),
      k = n("Biv6"),
      I = n("gbrq")
    n("MwLV")
    var b = n("OFP1"),
      j = n("xwbo"),
      C = n("h6fL"),
      T = n("YitN"),
      S = n("QLtS"),
      N = n("JIuM")
    n("X1mr")
    var M = n("OAko"),
      P = n("n5iL"),
      O = n("q3HK"),
      E = n("aTcy"),
      U = n("P5dP"),
      D = n("LhhH"),
      L = n("MrQ5"),
      R = n("Ot7V"),
      z = n("aQvR"),
      W = n("Bbed"),
      F = n("X6Vn"),
      H = n("SGsN"),
      G = n("laUo"),
      B = n("WMuf"),
      Y = n("H5SE"),
      q = n("QpGz"),
      V = n("smwl"),
      J = n("WXto"),
      K = n("hbT7"),
      Q = n("yB89"),
      Z = n("jn9r"),
      $ = n("gPv1"),
      X = n("NGQf"),
      ee = n("ZMoP"),
      et = n("zCum"),
      en = n("vO5o"),
      el = n("J3fE"),
      ea = n("DAA7"),
      eo = n("v2JJ"),
      es = n("pQXd"),
      ei = n("iYoe"),
      er = n("Yq5H"),
      ec = n("ReGc"),
      ed = n("IWSp"),
      eu = n("JSKx"),
      ep = n("TL6G"),
      eh = n("yGJW"),
      em = n("W8BP"),
      ef = n("GaA7"),
      eg = n("q77y"),
      ex = n("TpZC"),
      ew = n("OWtl"),
      e_ = n("pyyZ"),
      ey = n("gqQv"),
      ev = n("ISnp"),
      eA = n("wLYU"),
      ek = n("bVeK"),
      eI = n("jZDY"),
      eb = "icon-KOI0xX",
      ej = n("hZax"),
      eC = n("VSSi")
    n("WuIC")
    var eT = n("sMz9"),
      eS = n("F9Qp"),
      eN = n("x7EU"),
      eM = n("hQzs"),
      eP = n("UR81"),
      eO = n("vw1R"),
      eE = n("TSbq"),
      eU = n("j3pa"),
      eD = n("UxN3")
    function eL(e) {
      let t,
        n,
        o,
        s = (0, a.c)(4),
        { onClick: i } = e
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(eD.b5, { className: eb, icon: { 16: ek.$n1, 20: ek.sBI } })), (s[0] = t))
          : (t = s[0]),
        s[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(v.A, {
              id: "codex.profileDropdown.chatgptAnalytics",
              defaultMessage: "ChatGPT analytics",
            })),
            (s[1] = n))
          : (n = s[1]),
        s[2] !== i
          ? ((o = (0, l.jsx)(L.tJ, { leftIcon: t, onClick: i, children: n })), (s[2] = i), (s[3] = o))
          : (o = s[3]),
        o
      )
    }
    var eR = n("ofKc"),
      ez = n("zQm0")
    function eW() {
      let e,
        t,
        n,
        o = (0, a.c)(6),
        s = (0, g.gh)(ew.u),
        i = (0, A.Zp)()
      return (
        o[0] !== i || o[1] !== s
          ? ((e = () => {
              ;(i("/cme"), (0, eh.yy)(s, eR.h8, { action: "CHATGPT_ACCOUNT_ACTION_CME_OPENED" }))
            }),
            (o[0] = i),
            (o[1] = s),
            (o[2] = e))
          : (e = o[2]),
        o[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(v.A, { id: "cme.menuItem", defaultMessage: "CME" })), (o[3] = t))
          : (t = o[3]),
        o[4] !== e
          ? ((n = (0, l.jsx)(ez.m, {
              name: "chatgpt.cme",
              children: (0, l.jsx)(L.tJ, { LeftIcon: ek.Y35, onSelect: e, children: t }),
            })),
            (o[4] = e),
            (o[5] = n))
          : (n = o[5]),
        n
      )
    }
    var eF = n("wBBm"),
      eH = n("ZHMx"),
      eG = n("YXNO"),
      eB = n("uAEM"),
      eY = n("MUpg"),
      eq = n("TzfR")
    function eV(e) {
      let t,
        n,
        o,
        s,
        i,
        r,
        c,
        d,
        u,
        p,
        h,
        m,
        f = (0, a.c)(39),
        { userId: x, name: w, imageUrl: _ } = e,
        A = (0, g.gh)(ew.u),
        { accountId: k, email: I } = (0, C.As)(),
        b = (0, y.A)(),
        { data: j, isError: T, refetch: S } = (0, M.oV)(),
        N = (0, C.KD)(),
        P = (0, g.Ul)(eY.Pk),
        O = (0, g.Ul)(eY.c0),
        E = O?.status === "failed" ? null : O?.attempt,
        U = (0, eq.w)(j, P?.userId === x ? P.workspaceOrder : void 0),
        D = U.length > 1,
        z = j?.accounts?.find((e) => e.id === k)
      f[0] !== k
        ? ((t = (e) => e.workspaceAccountId === k && e.isFedrampCompliantWorkspace), (f[0] = k), (f[1] = t))
        : (t = f[1])
      let W = U.some(t),
        F = null == z || "personal" === z.structure.toLowerCase()
      ;(f[2] !== A || f[3] !== x
        ? ((n = async (e) => {
            let { destination: t } = e,
              n = ef.appServices?.workspaceSwitching
            if (null == n) throw Error("Workspace switching is unavailable")
            let l = await (0, eg.P)(n.listSessions()),
              a = l.sessions.find((e) => e.sessionId === l.activeSessionId && e.userId === x)
            if (null == a) throw Error("The signed-in user changed")
            let o = await (0, eg.P)(n.switchWorkspace(a.sessionId, t.accountId))
            if (null != o) {
              let e = await (0, eH.NR)({ scope: A, workspaceLogin: o, presentation: "banner" })
              if (!e.setBrowserUrl(e.authUrl)) throw Error("Workspace sign-in was canceled")
              if (
                ((0, R.E0)({ href: e.authUrl, initiator: "open_in_browser_bridge", openTarget: "external-browser" }),
                !(await e.completion).success)
              )
                throw Error("Workspace sign-in did not complete")
            }
          }),
          (f[2] = A),
          (f[3] = x),
          (f[4] = n))
        : (n = f[4]),
        f[5] !== N
          ? ((o = (e, t) => {
              ;(0, eY.Ll)()?.attempt === t && ((0, eY.ZS)({ status: "opening", attempt: t }), N())
            }),
            (f[5] = N),
            (f[6] = o))
          : (o = f[6]),
        f[7] !== n || f[8] !== o
          ? ((s = { mutationFn: n, onError: eK, onSuccess: o }), (f[7] = n), (f[8] = o), (f[9] = s))
          : (s = f[9]))
      let H = (0, eF.n)(s),
        G = function (e) {
          let t = (0, eY.Ll)()
          if (e === k || (null != t && "failed" !== t.status)) return
          let n = {
            sourceAccountId: k,
            destination: { userId: x, accountId: e, workspaceOrder: U.map(eJ) },
            message: b.formatMessage({
              id: "codex.workspaceSwitching.inProgress",
              defaultMessage: "Switching workspaces\u2026",
            }),
          }
          ;((0, eY.ZS)({ status: "switching", attempt: n }), H.mutate(n))
        },
        B = eG.Xs,
        Y = !D
      f[10] !== S
        ? ((i = (e) => {
            e && S()
          }),
          (f[10] = S),
          (f[11] = i))
        : (i = f[11])
      let q = F ? w : z.name
      f[12] !== z || f[13] !== D
        ? ((r = (0, l.jsx)(eG.Zr, { account: z, hasMultipleWorkspaces: D })), (f[12] = z), (f[13] = D), (f[14] = r))
        : (r = f[14])
      let V = F ? w : (z.name ?? null),
        J = F ? _ : (z.profile_picture_url ?? null)
      ;(f[15] !== F || f[16] !== J || f[17] !== V
        ? ((c = (0, l.jsx)(eG.yF, { isPersonalWorkspace: F, name: V, imageUrl: J })),
          (f[15] = F),
          (f[16] = J),
          (f[17] = V),
          (f[18] = c))
        : (c = f[18]),
        f[19] !== c || f[20] !== q || f[21] !== r
          ? ((d = { label: q, subtitle: r, icon: c }), (f[19] = c), (f[20] = q), (f[21] = r), (f[22] = d))
          : (d = f[22]))
      let K = I ?? w
      f[23] !== K ? ((u = (0, l.jsx)(eB.L, { label: K })), (f[23] = K), (f[24] = u)) : (u = f[24])
      let Q = U.map((e) => {
        let t = e.workspaceAccountId,
          n = t === k,
          a = W || !0 === e.isFedrampCompliantWorkspace,
          o = E?.destination.accountId === t
        return (0, l.jsx)(
          eB.A,
          {
            workspace: e,
            userId: x,
            userImageUrl: _,
            avatarName: e.isPersonalWorkspace ? w : e.workspaceName,
            current: n,
            switching: o,
            locked: !n && a,
            disabled: !n && (a || e.isDeactivated || null != E),
            progressMessage: o ? E.message : null,
            onSelect: (e) => {
              ;(e.preventDefault(), G(t))
            },
          },
          t,
        )
      })
      return (
        f[25] !== T || f[26] !== S
          ? ((p =
              T &&
              (0, l.jsx)(L.ms.Item, {
                onSelect: (e) => {
                  ;(e.preventDefault(), S())
                },
                children: (0, l.jsx)(v.A, {
                  id: "codex.profileDropdown.loadAccountsFailed",
                  defaultMessage: "Couldn\u2019t load accounts. Try again",
                }),
              })),
            (f[25] = T),
            (f[26] = S),
            (f[27] = p))
          : (p = f[27]),
        f[28] !== O?.status
          ? ((h =
              O?.status === "failed" &&
              (0, l.jsx)(L.ms.Item, {
                disabled: !0,
                children: (0, l.jsx)(v.A, {
                  id: "codex.workspaceSwitching.failed",
                  defaultMessage: "Couldn't switch workspaces",
                }),
              })),
            (f[28] = O?.status),
            (f[29] = h))
          : (h = f[29]),
        f[30] !== B ||
        f[31] !== d ||
        f[32] !== u ||
        f[33] !== Q ||
        f[34] !== p ||
        f[35] !== h ||
        f[36] !== Y ||
        f[37] !== i
          ? ((m = (0, l.jsxs)(B, { disabled: Y, onOpenChange: i, workspaceIdentity: d, children: [u, Q, p, h] })),
            (f[30] = B),
            (f[31] = d),
            (f[32] = u),
            (f[33] = Q),
            (f[34] = p),
            (f[35] = h),
            (f[36] = Y),
            (f[37] = i),
            (f[38] = m))
          : (m = f[38]),
        m
      )
    }
    function eJ(e) {
      return e.workspaceAccountId
    }
    function eK(e, t) {
      ;(0, eY.Ll)()?.attempt === t && (0, eY.ZS)({ status: "failed", attempt: t })
    }
    var eQ = n("xvF4")
    let eZ = (0, eQ.a)({
      name: "open-base-arrow-forward-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.668945, y: 2.668945, width: 14.490479, height: 14.663086 },
        visualBounds: { x: 2.668945, y: 2.668945, width: 14.490479, height: 14.663086 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.668945, y: 2.668945, width: 14.490479, height: 14.663086 },
        center: { x: 9.914185, y: 10.000488 },
        insets: { top: 2.668945, right: 2.840576, bottom: 2.667969, left: 2.668945 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.914185, y: 10.000488 },
          foreground: { x: 9.914185, y: 10.000488 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.17188 2.67188c0.35937 0 0.65625 0.29687 0.65625 0.65625 0 0.375-0.29688 0.67187-0.65625 0.67187h-3.375c-0.98438 0-1.79688 0.8125-1.79688 1.79688v8.40625c0 0.98437 0.8125 1.79687 1.79688 1.79687h3.375c0.35937 0 0.65625 0.29688 0.65625 0.67188 0 0.35937-0.29688 0.65625-0.65625 0.65625h-3.375c-1.71875 0-3.125-1.39063-3.125-3.125v-8.40625c0-1.71875 1.40625-3.125 3.125-3.125h3.375z" fill="currentColor"/> <path d="M12.65625 5.98438c0.26563-0.25 0.6875-0.25 0.9375 0l3.25 3.25 0.07813 0.07812c0.3125 0.40625 0.3125 0.96875 0 1.375l-0.07813 0.07813-3.25 3.25c-0.25 0.25-0.67187 0.25-0.9375 0-0.26562-0.26563-0.26562-0.6875 0-0.9375l2.40625-2.40625h-6.9375c-0.375 0-0.67187-0.29688-0.67187-0.67188 0-0.35937 0.29687-0.65625 0.67187-0.65625h6.9375l-2.40625-2.40625c-0.26562-0.26562-0.26562-0.6875 0-0.95312z" fill="currentColor"/>',
      ],
    })
    function e$(e) {
      let t,
        n,
        o,
        s,
        i,
        r,
        c,
        u = (0, a.c)(17),
        { accounts: p, disabled: h, onLogOut: m, onLogOutAll: f } = e,
        g = (0, y.A)()
      u[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, l.jsx)(v.A, { id: "codex.profileDropdown.logOut", defaultMessage: "Log out" })), (u[0] = t))
        : (t = u[0])
      let x = t
      u[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, l.jsx)(eD.b5, { className: eb, icon: { assets: { 16: d.z, 20: eZ }, ariaHidden: !0 } })),
          (u[1] = n))
        : (n = u[1])
      let w = n
      if (null == p || p.length < 2) {
        let e
        return (
          u[2] !== h || u[3] !== m
            ? ((e = (0, l.jsx)(L.tJ, { disabled: h, leftIcon: w, onClick: m, children: x })),
              (u[2] = h),
              (u[3] = m),
              (u[4] = e))
            : (e = u[4]),
          e
        )
      }
      if (u[5] !== p || u[6] !== g) {
        let e
        ;(u[8] !== g
          ? ((e = (e) => {
              let t =
                e.label ??
                g.formatMessage({ id: "codex.profileDropdown.unnamedLogoutAccount", defaultMessage: "Unnamed account" })
              return (0, l.jsx)(
                L.ms.Item,
                {
                  leftIcon: (0, l.jsx)(D.e, { alt: "", colorKey: e.id, name: t, size: "xs", src: e.imageUrl ?? null }),
                  onClick: e.onSelect,
                  children: (0, l.jsx)("span", {
                    className: "truncate",
                    children: (0, l.jsx)(v.A, {
                      id: "codex.profileDropdown.logOutOfAccount",
                      defaultMessage: "Log out of {account}",
                      values: { account: t },
                    }),
                  }),
                },
                e.id,
              )
            }),
            (u[8] = g),
            (u[9] = e))
          : (e = u[9]),
          (o = p.map(e)),
          (u[5] = p),
          (u[6] = g),
          (u[7] = o))
      } else o = u[7]
      return (
        u[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, l.jsx)(L.ms.Separator, {})), (u[10] = s))
          : (s = u[10]),
        u[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(v.A, { id: "codex.savedAccount.logOutAll", defaultMessage: "Log out of all accounts" })),
            (u[11] = i))
          : (i = u[11]),
        u[12] !== f
          ? ((r = (0, l.jsx)(L.ms.Item, { leftIcon: w, onClick: f, children: i })), (u[12] = f), (u[13] = r))
          : (r = u[13]),
        u[14] !== o || u[15] !== r
          ? ((c = (0, l.jsxs)(L.ms.FlyoutSubmenuItem, {
              alignToParentBottom: !0,
              contentSurface: "opaque",
              contentWidth: "panel",
              label: x,
              leftIcon: w,
              children: [o, s, r],
            })),
            (u[14] = o),
            (u[15] = r),
            (u[16] = c))
          : (c = u[16]),
        c
      )
    }
    let eX = (0, eQ.a)({
      name: "fire-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.599609, y: 1.1875, width: 8.808105, height: 10.201172 },
        visualBounds: { x: 1.599609, y: 1.1875, width: 8.808105, height: 10.201172 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.599609, y: 1.1875, width: 8.808105, height: 10.201172 },
        center: { x: 6.003662, y: 6.288086 },
        insets: { top: 1.1875, right: 1.592286, bottom: 0.611328, left: 1.599609 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6.003662, y: 6.288086 }, foreground: { x: 6.003662, y: 6.288086 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M5.30625 1.425c0.16875-0.24375 0.525-0.328125 0.7875-0.121875 1.246875 0.984375 1.8375 2.15625 1.9125 3.496875 0.234375-0.20625 0.478125-0.4125 0.609375-0.54375l0.084375-0.065625c0.20625-0.13125 0.515625-0.15 0.721875 0.075 0.590625 0.61875 0.84375 1.3875 0.9375 2.1375l0.0375 0.346875c0.1125 1.74375-0.684375 3.15-1.846875 4.35l0.009375 0.009375c-0.103125 0.09375-0.215625 0.178125-0.346875 0.234375-0.140625 0.046875-0.271875 0.05625-0.39375 0.028125-0.1125-0.01875-0.215625-0.065625-0.290625-0.103125-0.065625-0.028125-0.15-0.084375-0.20625-0.1125-0.95625-0.534375-1.490625-1.565625-1.659375-2.671875-0.43125 0.50625-0.665625 1.246875-0.609375 2.071875 0.01875 0.35625-0.31875 0.703125-0.721875 0.5625-1.51875-0.50625-2.728125-1.921875-2.728125-3.61875 0-1.509375 0.7125-2.371875 1.490625-3.16875 0.7875-0.796875 1.621875-1.509375 2.15625-2.803125l0.05625-0.103125zM2.4 7.5c0 1.18125 0.76875 2.221875 1.846875 2.728125 0.01875-1.096875 0.46875-2.128125 1.3125-2.71875 0.375-0.2625 0.778125 0.009375 0.84375 0.35625l0.009375 0.065625 0.01875 0.215625c0.09375 1.03125 0.553125 1.903125 1.284375 2.315625 0.0375 0.01875 0.075 0.0375 0.103125 0.05625 0.028125 0.01875 0.05625 0.028125 0.075 0.0375 0.01875 0.009375 0.0375 0.01875 0.046875 0.028125 0.009375-0.009375 0.01875-0.01875 0.0375-0.0375 1.14375-1.171875 1.8-2.465625 1.59375-4.040625l0 0c-0.075-0.571875-0.24375-1.0875-0.58125-1.51875-0.253125 0.24375-0.628125 0.5625-0.871875 0.76875-0.39375 0.3375-0.9375-0.009375-0.91875-0.459375l0.009375-0.24375c0-1.10625-0.403125-2.071875-1.359375-2.915625-0.609375 1.284375-1.5 2.0625-2.184375 2.75625-0.740625 0.75-1.265625 1.425-1.265625 2.60625z" fill="currentColor"/>',
      ],
    })
    var e0 = n("HOLv"),
      e5 = n("Lgz1"),
      e1 = n("p3OR")
    function e2(e) {
      let t,
        n = (0, a.c)(7),
        { open: o } = e,
        s = (0, g.Ul)(e5.oA),
        i = (0, g.Ul)(e1.gB)
      if (null != i) {
        let e
        return (
          n[0] !== s || n[1] !== o || n[2] !== i
            ? ((e = (0, l.jsx)(e3, { identity: i, positiveIdentity: s, open: o })),
              (n[0] = s),
              (n[1] = o),
              (n[2] = i),
              (n[3] = e))
            : (e = n[3]),
          e
        )
      }
      return (
        n[4] !== s || n[5] !== o
          ? ((t = null != s ? (0, l.jsx)(e7, { identity: s, open: o }) : null), (n[4] = s), (n[5] = o), (n[6] = t))
          : (t = n[6]),
        t
      )
    }
    function e3(e) {
      let t,
        n,
        o,
        s = (0, a.c)(15),
        { identity: i, positiveIdentity: r, open: c } = e,
        { data: d, dataUpdatedAt: u } = (0, g._U)(e5.kh, i),
        { data: p } = (0, g._U)(e1.i7, i),
        h = (0, g.Ul)(e1.FV)
      s[0] !== u || s[1] !== d || s[2] !== h || s[3] !== c || s[4] !== p
        ? ((t = c && !0 === p && (0, e1.R)(d, u, Math.max(h, u))),
          (s[0] = u),
          (s[1] = d),
          (s[2] = h),
          (s[3] = c),
          (s[4] = p),
          (s[5] = t))
        : (t = s[5])
      let m = t
      s[6] !== u || s[7] !== i || s[8] !== h
        ? ((n = { identity: i, fetchedAt: u, interactionTime: h }), (s[6] = u), (s[7] = i), (s[8] = h), (s[9] = n))
        : (n = s[9])
      let f = (0, g._U)(m ? e1.EE : null, n),
        x = (0, g._U)(c && null != d && d > 0 && null != r ? e5.gX : null, i)
      return (
        s[10] !== d || s[11] !== m || s[12] !== f || s[13] !== x
          ? ((o = (m && f) || x ? (0, l.jsx)(e6, { days: d ?? null }) : null),
            (s[10] = d),
            (s[11] = m),
            (s[12] = f),
            (s[13] = x),
            (s[14] = o))
          : (o = s[14]),
        o
      )
    }
    function e7(e) {
      let t,
        n = (0, a.c)(2),
        { identity: o, open: s } = e,
        { data: i } = (0, g._U)(e5.kh, o)
      return !(0, g._U)(s && null != i && i > 0 ? e5.gX : null, o) || null == i || i <= 0
        ? null
        : (n[0] !== i ? ((t = (0, l.jsx)(e6, { days: i })), (n[0] = i), (n[1] = t)) : (t = n[1]), t)
    }
    function e6(e) {
      let t,
        n,
        o,
        s,
        i,
        r = (0, a.c)(11),
        { days: c } = e,
        d = (0, y.A)()
      return null == c || c < 0
        ? null
        : (r[0] !== d
            ? ((t = d.formatMessage({
                id: "navigation.profile.streak.description",
                defaultMessage: "Consecutive days of Work/Codex activity",
              })),
              (r[0] = d),
              (r[1] = t))
            : (t = r[1]),
          r[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, l.jsx)(e0.I, { asset: eX })), (r[2] = n))
            : (n = r[2]),
          r[3] !== c
            ? ((o = (0, l.jsx)("span", {
                "aria-hidden": "true",
                className: "min-w-0 text-end",
                children: (0, l.jsx)(v.A, {
                  id: "navigation.profile.streak.compact_label",
                  defaultMessage: "{days, number}d",
                  values: { days: c },
                }),
              })),
              (r[3] = c),
              (r[4] = o))
            : (o = r[4]),
          r[5] !== c
            ? ((s = (0, l.jsx)("span", {
                className: "sr-only",
                children: (0, l.jsx)(v.A, {
                  id: "navigation.profile.streak.label",
                  defaultMessage: "{days, plural, one {#-day streak} other {#-day streak}}",
                  values: { days: c },
                }),
              })),
              (r[5] = c),
              (r[6] = s))
            : (s = r[6]),
          r[7] !== t || r[8] !== o || r[9] !== s
            ? ((i = (0, l.jsxs)("span", {
                className: "flex min-w-0 items-center gap-1 text-xs text-secondary select-none",
                title: t,
                children: [n, o, s],
              })),
              (r[7] = t),
              (r[8] = o),
              (r[9] = s),
              (r[10] = i))
            : (i = r[10]),
          i)
    }
    var e8 = n("dacT"),
      e4 = n("kCYE"),
      e9 = n("Ft6X"),
      te = n("UovX"),
      tt = n("wWZ8"),
      tn = n("iWKo")
    let tl = (0, eQ.a)({
      name: "window-mini-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.199219, y: 2.199707, width: 12.616211, height: 12.32959 },
        visualBounds: { x: 2.199219, y: 2.199707, width: 12.616211, height: 12.32959 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.199219, y: 2.199707, width: 12.616211, height: 12.32959 },
        center: { x: 8.507325, y: 8.364502 },
        insets: { top: 2.199707, right: 1.18457, bottom: 1.470703, left: 2.199219 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.507325, y: 8.364502 }, foreground: { x: 8.507325, y: 8.364502 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M5.95 5.5625c0 0.35-0.2875 0.6375-0.65 0.6375-0.35 0-0.6375-0.2875-0.6375-0.6375 0-0.3625 0.2875-0.65 0.6375-0.65 0.3625 0 0.65 0.2875 0.65 0.65z" fill="currentColor"/> <path d="M8.15 5.5625c0 0.35-0.3 0.6375-0.65 0.6375-0.35 0-0.65-0.2875-0.65-0.6375 0-0.3625 0.3-0.65 0.65-0.65 0.35 0 0.65 0.2875 0.65 0.65z" fill="currentColor"/> <path d="M10.3375 5.5625c0 0.35-0.2875 0.6375-0.6375 0.6375-0.3625 0-0.65-0.2875-0.65-0.6375 0-0.3625 0.2875-0.65 0.65-0.65 0.35 0 0.6375 0.2875 0.6375 0.65z" fill="currentColor"/> <path d="M12.8625 9.125v-2.725c0-0.6625 0-1.125-0.025-1.5-0.025-0.35-0.0875-0.575-0.175-0.75-0.175-0.35-0.4625-0.6375-0.8125-0.8125-0.175-0.0875-0.4-0.15-0.75-0.175-0.375-0.025-0.8375-0.025-1.5-0.025h-3.2c-0.6625 0-1.125 0-1.5 0.025-0.35 0.025-0.575 0.0875-0.75 0.175-0.35 0.175-0.6375 0.4625-0.8125 0.8125-0.0875 0.175-0.15 0.4-0.175 0.75-0.025 0.375-0.025 0.8375-0.025 1.5v3.2c0 0.6625 0 1.125 0.025 1.5 0.025 0.35 0.0875 0.575 0.175 0.75 0.175 0.35 0.4625 0.6375 0.8125 0.8125 0.175 0.0875 0.4 0.15 0.75 0.175 0.375 0.025 0.8375 0.025 1.5 0.025h0.5c0.25 0 0.4625 0.2125 0.4625 0.475 0 0.25-0.2125 0.4625-0.4625 0.4625h-0.5c-0.65 0-1.1625 0-1.575-0.0375-0.4125-0.025-0.775-0.1-1.1-0.2625-0.525-0.275-0.95-0.7-1.225-1.225-0.1625-0.325-0.2375-0.6875-0.2625-1.1-0.0375-0.4125-0.0375-0.925-0.0375-1.575v-3.2c0-0.65 0-1.1625 0.0375-1.575 0.025-0.4125 0.1-0.775 0.2625-1.1 0.275-0.525 0.7-0.95 1.225-1.225 0.325-0.1625 0.6875-0.2375 1.1-0.2625 0.4125-0.0375 0.925-0.0375 1.575-0.0375h3.2c0.65 0 1.1625 0 1.575 0.0375 0.4125 0.025 0.775 0.1 1.1 0.2625 0.525 0.275 0.95 0.7 1.225 1.225 0.1625 0.325 0.2375 0.6875 0.2625 1.1 0.0375 0.4125 0.0375 0.925 0.0375 1.575v2.725c0 0.25-0.2125 0.4625-0.4625 0.4625-0.2625 0-0.475-0.2125-0.475-0.4625z" fill="currentColor"/> <path d="M13.875 11.375c-0.0375-0.9625-0.8125-1.7375-1.775-1.775-0.0375 0-0.0875 0-0.2125 0h-2.925c-0.125 0-0.175 0-0.2125 0-0.9625 0.0375-1.7375 0.8125-1.775 1.775-0.0125 0.0375-0.0125 0.0875-0.0125 0.225 0 0.125 0 0.175 0.0125 0.2125 0.0375 0.9625 0.8125 1.7375 1.775 1.775 0.0375 0.0125 0.0875 0.0125 0.2125 0.0125h2.925c0.125 0 0.175 0 0.2125-0.0125 0.9625-0.0375 1.7375-0.8125 1.775-1.775 0.0125-0.0375 0.0125-0.0875 0.0125-0.2125 0-0.1375 0-0.1875-0.0125-0.225zM14.8125 11.85c-0.0625 1.45-1.225 2.6125-2.675 2.675-0.0625 0-0.1375 0-0.25 0h-2.925c-0.1125 0-0.1875 0-0.25 0-1.45-0.0625-2.6125-1.225-2.675-2.675 0-0.0625 0-0.1375 0-0.25 0-0.125 0-0.2 0-0.2625 0.0625-1.45 1.225-2.6125 2.675-2.675 0.0625 0 0.1375 0 0.25 0h2.925c0.1125 0 0.1875 0 0.25 0 1.45 0.0625 2.6125 1.225 2.675 2.675 0 0.0625 0 0.1375 0 0.2625 0 0.1125 0 0.1875 0 0.25z" fill="currentColor"/>',
      ],
    })
    var ta = n("meUz"),
      to = n("ASxG"),
      ts = n("YWOa"),
      ti = n("RxZZ"),
      tr = n("kfGJ"),
      tc = n("mBJV"),
      td = n("h6i7"),
      tu = n("uodG"),
      tp = n("TN7V")
    let th = (0, eQ.a)({
        name: "chrome-logo-light-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
          visualBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "circular",
          bounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
          center: { x: 8, y: 8 },
          insets: { top: 1.25, right: 1.25, bottom: 1.25, left: 1.25 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M8 1.25c3.725 0 6.75 3.025 6.75 6.75 0 3.725-3.025 6.75-6.75 6.75-3.725 0-6.75-3.025-6.75-6.75 0-3.725 3.025-6.75 6.75-6.75zM10.675 6.35c0.3 0.475 0.475 1.05 0.475 1.65 0 0.5-0.1125 0.9625-0.325 1.375-0.0125 0.0375-0.025 0.075-0.05 0.1125l-2.15 3.725c2.6125-0.3125 4.625-2.525 4.625-5.2125 0-0.575-0.1-1.125-0.2625-1.65h-2.3125zM3.175 5.9375c-0.275 0.6375-0.425 1.325-0.425 2.0625 0 2.5375 1.8 4.65 4.1875 5.1375l1.15-1.9875c-0.025 0-0.0625 0-0.0875 0-1.1 0-2.075-0.575-2.6375-1.4375-0.025-0.025-0.0375-0.05-0.05-0.075l-2.1375-3.7zM8 6.35c-0.9125 0-1.65 0.7375-1.65 1.65 0 0.9125 0.7375 1.65 1.65 1.65 0.9125 0 1.65-0.7375 1.65-1.65 0-0.9125-0.7375-1.65-1.65-1.65zM8 2.75c-1.5625 0-2.9625 0.675-3.925 1.7625l1.15 1.9875c0.5375-0.975 1.575-1.65 2.775-1.65h4.2c-0.9625-1.275-2.4875-2.1-4.2-2.1z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      tm = (0, eQ.a)({
        name: "help-light-16",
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
          '<path d="M8 1.475c1.6125 0 3.0875 0.5875 4.225 1.55l0.2375-0.225c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-0.225 0.2375c0.9625 1.1375 1.55 2.6125 1.55 4.225 0 1.6125-0.5875 3.0875-1.55 4.225l0.225 0.2375c0.2125 0.2 0.2125 0.5375 0 0.7375-0.2 0.2125-0.5375 0.2125-0.7375 0l-0.2375-0.225c-1.1375 0.9625-2.6125 1.55-4.225 1.55-1.6125 0-3.0875-0.5875-4.225-1.55l-0.2375 0.225c-0.2 0.2125-0.5375 0.2125-0.7375 0-0.2125-0.2-0.2125-0.5375 0-0.7375l0.225-0.2375c-0.9625-1.1375-1.55-2.6125-1.55-4.225 0-1.6125 0.5875-3.0875 1.55-4.225l-0.225-0.2375c-0.2125-0.2-0.2125-0.5375 0-0.7375 0.2-0.2125 0.5375-0.2125 0.7375 0l0.2375 0.225c1.1375-0.9625 2.6125-1.55 4.225-1.55zM9.85 10.6c-0.525 0.3625-1.1625 0.5875-1.85 0.5875-0.6875 0-1.325-0.2125-1.85-0.5875l-1.6375 1.625c0.95 0.775 2.1625 1.25 3.4875 1.25 1.325 0 2.5375-0.475 3.4875-1.25l-1.6375-1.625zM10.6 6.15c0.375 0.525 0.5875 1.1625 0.5875 1.85 0 0.6875-0.225 1.325-0.5875 1.85l1.625 1.6375c0.775-0.95 1.25-2.1625 1.25-3.4875 0-1.325-0.475-2.5375-1.25-3.4875l-1.625 1.6375zM3.775 4.5125c-0.775 0.95-1.25 2.1625-1.25 3.4875 0 1.325 0.475 2.5375 1.25 3.4875l1.625-1.6375c-0.375-0.525-0.5875-1.1625-0.5875-1.85 0-0.6875 0.2125-1.325 0.5875-1.85l-1.625-1.6375zM8 5.8625c-1.1875 0-2.1375 0.95-2.1375 2.1375 0 1.1875 0.95 2.1375 2.1375 2.1375 1.1875 0 2.1375-0.95 2.1375-2.1375 0-1.1875-0.95-2.1375-2.1375-2.1375zM8 2.525c-1.325 0-2.5375 0.475-3.4875 1.25l1.6375 1.625c0.525-0.375 1.1625-0.5875 1.85-0.5875 0.6875 0 1.325 0.2125 1.85 0.5875l1.6375-1.625c-0.95-0.775-2.1625-1.25-3.4875-1.25z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var tf = n("TBs8")
    let tg = (0, eQ.a)({
      name: "lock-and-shield-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.014404, y: 1.250977, width: 13.970703, height: 14.116211 },
        visualBounds: { x: 1.014404, y: 1.250977, width: 13.970703, height: 14.116211 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.014404, y: 1.250977, width: 13.970703, height: 14.116211 },
        center: { x: 7.999756, y: 8.309083 },
        insets: { top: 1.250977, right: 1.014893, bottom: 0.632812, left: 1.014404 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 8.309083 }, foreground: { x: 7.999756, y: 8.309083 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.3125 10.575c0.625 0 1.1375 0.5125 1.1375 1.15 0 0.6375-0.5125 1.15-1.1375 1.15-0.6375 0-1.15-0.5125-1.15-1.15 0-0.6375 0.5125-1.15 1.15-1.15z" fill="currentColor"/> <path d="M4.975 1.375c0.3875-0.1625 0.8375-0.1625 1.225 0l3.0375 1.3375c0.5625 0.2375 0.925 0.7875 0.925 1.4v0.8625c0.05 0 0.1 0 0.15 0 1.7125 0 3.1125 1.4 3.1125 3.1125v0.1375c0.9125 0.325 1.5625 1.1875 1.5625 2.2v2.6c0 1.2875-1.05 2.3375-2.35 2.3375h-4.6625c-1.3 0-2.35-1.0375-2.35-2.3375v-0.8625c-0.125 0-0.2625-0.0125-0.3875-0.0625-1.1-0.375-2.15-0.9375-2.925-1.7625-0.8-0.8375-1.3-1.9375-1.3-3.3375v-2.8875c0-0.6125 0.3625-1.1625 0.925-1.4l3.0375-1.3375zM7.975 9.1375c-0.725 0-1.3 0.575-1.3 1.2875v2.6c0 0.7125 0.575 1.2875 1.3 1.2875h4.6625c0.725 0 1.3-0.575 1.3-1.2875v-2.6c0-0.7125-0.575-1.2875-1.3-1.2875h-4.6625zM5.7875 2.3375c-0.125-0.05-0.275-0.05-0.4 0l-3.025 1.3375c-0.1875 0.075-0.3 0.25-0.3 0.4375v2.8875c0 1.125 0.3875 1.975 1.0125 2.625 0.55 0.575 1.2875 1.0125 2.15 1.35l0.375 0.1375 0 0c0.0125 0 0.0125 0 0.025 0v-0.6875c0-1.0125 0.65-1.875 1.5625-2.2v-0.1375c0-1.3 0.7875-2.4125 1.925-2.875v-1.1c0-0.1875-0.125-0.3625-0.3-0.4375l-3.025-1.3375zM10.3125 6.025c-1.15 0-2.075 0.925-2.075 2.0625h4.1375c0-1.1375-0.925-2.0625-2.0625-2.0625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var tx = n("Er0r")
    let tw = (0, eQ.a)({
      name: "square-bolt-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.807983, y: 1.807861, width: 12.383789, height: 12.383789 },
        visualBounds: { x: 1.807983, y: 1.807861, width: 12.383789, height: 12.383789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.807983, y: 1.807861, width: 12.383789, height: 12.383789 },
        center: { x: 7.999878, y: 7.999756 },
        insets: { top: 1.807861, right: 1.808228, bottom: 1.80835, left: 1.807983 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999878, y: 7.999756 }, foreground: { x: 7.999878, y: 7.999756 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.375 4.45c0.3875-0.45 1.125-0.075 0.9875 0.5l-0.4 1.6375h1.625c0.475 0 0.7375 0.5625 0.425 0.925l-3.3875 4.025c-0.3875 0.4625-1.125 0.0875-0.9875-0.4875l0.4-1.6375h-1.625c-0.475 0-0.7375-0.5625-0.425-0.925l3.3875-4.0375z" fill="currentColor"/> <path d="M11.6875 1.8125c1.375 0 2.5 1.125 2.5 2.5v7.375c0 1.375-1.125 2.5-2.5 2.5h-7.375c-1.375 0-2.5-1.125-2.5-2.5v-7.375c0-1.375 1.125-2.5 2.5-2.5h7.375zM4.3125 2.8625c-0.8 0-1.45 0.65-1.45 1.45v7.375c0 0.8 0.65 1.45 1.45 1.45h7.375c0.8 0 1.45-0.65 1.45-1.45v-7.375c0-0.8-0.65-1.45-1.45-1.45h-7.375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var t_ = n("fe4h"),
      ty = n("Lcd6")
    function tv() {
      let e,
        t,
        n,
        o = (0, a.c)(6),
        s = (0, g.gh)(ew.u),
        i = (0, A.Zp)()
      return (
        o[0] !== i || o[1] !== s
          ? ((e = () => {
              ;(i("/internal/demo-tools"),
                ef.appServices?.demoTools?.getSetup().then((e) => {
                  e?.installStatus === "installed" && (0, ty.y)(s)
                }, tA))
            }),
            (o[0] = i),
            (o[1] = s),
            (o[2] = e))
          : (e = o[2]),
        o[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(v.A, { id: "demoBuild.openMenuItem", defaultMessage: "Open demo build" })), (o[3] = t))
          : (t = o[3]),
        o[4] !== e
          ? ((n = (0, l.jsx)(L.ms.Item, { leftIconAsset: t_.i, onSelect: e, children: t })), (o[4] = e), (o[5] = n))
          : (n = o[5]),
        n
      )
    }
    function tA() {}
    var tk = n("AQyE"),
      tI = n("gLTP"),
      tb = n("nucZ"),
      tj = n("b6xv"),
      tC = n("IiJ5"),
      tT = n("xBg6"),
      tS = n("X3K1"),
      tN = n("T1PX"),
      tM = n("BhpD"),
      tP = n("q5qu"),
      tO = n("V8uZ")
    let tE = [80, 50, 65]
    function tU(e) {
      let t,
        n,
        o,
        s,
        i,
        r,
        c,
        d,
        u,
        p,
        h,
        m,
        f,
        x,
        w,
        _,
        A,
        k,
        I,
        b,
        j = (0, a.c)(55),
        { changelogHref: C, onOpenWhatsNew: T } = e,
        S = (0, g.gh)(ew.u),
        N = (0, y.A)(),
        M = (0, tN.I)(),
        { data: P } = (0, g.Ul)(tM.v),
        O = null != P
      j[0] !== N.locale || j[1] !== O
        ? ((t = (0, tC.FE)({ isLocaleInfoLoaded: O, locale: N.locale })), (j[0] = N.locale), (j[1] = O), (j[2] = t))
        : (t = j[2])
      let E = t
      j[3] !== E ? ((n = { enabled: E }), (j[3] = E), (j[4] = n)) : (n = j[4])
      let { data: U, isPending: D } = (0, g.Ul)(tT.j_, n),
        R = (0, g.Ul)(tT.OA)
      if (!E) {
        let e, t
        return (
          j[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(v.A, { id: "sidebarHelp.whatsNew", defaultMessage: "What's new" })), (j[5] = e))
            : (e = j[5]),
          j[6] !== T
            ? ((t = (0, l.jsx)(L.ms.Item, { leftIconAsset: tk.k, onClick: T, children: e })), (j[6] = T), (j[7] = t))
            : (t = j[7]),
          t
        )
      }
      if (j[8] !== U || j[9] !== N || j[10] !== D || j[11] !== R || j[12] !== S || j[13] !== M) {
        let e = D ? tE.map(tD) : U?.items.slice(0, 3)
        ;(j[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, l.jsx)(L.ms.SectionLabel, {
              children: (0, l.jsx)(v.A, { id: "sidebarHelp.whatsNew", defaultMessage: "What's new" }),
            })),
            (j[25] = c))
          : (c = j[25]),
          (s = tI.N),
          (i = !1),
          (r = "popLayout"),
          (o = tb.P.div),
          (d = D ? "loading" : "loaded"),
          j[26] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = { opacity: 1 }), (p = { opacity: 0 }), (h = { opacity: 0 }), (j[26] = u), (j[27] = p), (j[28] = h))
            : ((u = j[26]), (p = j[27]), (h = j[28])))
        let t = 0.15 * !M
        ;(j[29] !== t ? ((m = { duration: t, ease: tO.Wu }), (j[29] = t), (j[30] = m)) : (m = j[30]),
          (f = e?.map((e, t) => {
            let n = null == e ? null : (0, tC.WO)(e.version),
              a = null != n && null != R && (0, tC.D6)(n, R),
              o =
                null == e
                  ? null
                  : `${Number(e.date.slice(-2))} ${N.formatDate(new Date(`${e.date}T00:00:00Z`), { month: "short", timeZone: "UTC" })}`
            return (0, l.jsxs)(
              tP.D,
              {
                className: "relative",
                padding: "offset",
                children: [
                  (0, l.jsx)("span", {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute start-4 top-1/2 -bottom-1/2 my-2 -translate-x-1/2 border-s border-default rtl:translate-x-1/2",
                  }),
                  (0, l.jsxs)(L.ms.Item, {
                    disabled: null == e,
                    onSelect:
                      null == e
                        ? void 0
                        : () => {
                            ;(0, F.qf)(S, tj.y, { post: e })
                          },
                    rightIcon:
                      null == e
                        ? (0, l.jsx)("span", {
                            className: "w-6 shrink-0",
                            children: (0, l.jsx)(tS.P, { lines: 1, maxWidth: 100, minWidth: 100, size: "sm" }),
                          })
                        : (0, l.jsx)("time", {
                            className: "shrink-0 text-xs text-codex-description tabular-nums",
                            dateTime: e.date,
                            children: o,
                          }),
                    tooltipOpenWhen: "trigger-overflows",
                    tooltipText: e?.title,
                    children: [
                      (0, l.jsx)(L.ms.ItemIcon, {
                        className: a ? "text-accent" : "text-tertiary",
                        size: "xs",
                        children: (0, l.jsx)("span", {
                          className: a
                            ? "size-[7px] rounded-full bg-current"
                            : "size-[7px] rounded-full border-[1.33px] border-current",
                        }),
                      }),
                      null == e
                        ? (0, l.jsx)(tS.P, {
                            className: "h-lh justify-center",
                            lines: 1,
                            maxWidth: tE[t],
                            minWidth: tE[t],
                            size: "sm",
                          })
                        : e.title,
                    ],
                  }),
                ],
              },
              e?.id ?? `loading-${t}`,
            )
          })),
          (j[8] = U),
          (j[9] = N),
          (j[10] = D),
          (j[11] = R),
          (j[12] = S),
          (j[13] = M),
          (j[14] = o),
          (j[15] = s),
          (j[16] = i),
          (j[17] = r),
          (j[18] = c),
          (j[19] = d),
          (j[20] = u),
          (j[21] = p),
          (j[22] = h),
          (j[23] = m),
          (j[24] = f))
      } else
        ((o = j[14]),
          (s = j[15]),
          (i = j[16]),
          (r = j[17]),
          (c = j[18]),
          (d = j[19]),
          (u = j[20]),
          (p = j[21]),
          (h = j[22]),
          (m = j[23]),
          (f = j[24]))
      return (
        j[31] !== o || j[32] !== d || j[33] !== u || j[34] !== p || j[35] !== h || j[36] !== m || j[37] !== f
          ? ((x = (0, l.jsx)(o, { animate: u, exit: p, initial: h, transition: m, children: f }, d)),
            (j[31] = o),
            (j[32] = d),
            (j[33] = u),
            (j[34] = p),
            (j[35] = h),
            (j[36] = m),
            (j[37] = f),
            (j[38] = x))
          : (x = j[38]),
        j[39] !== s || j[40] !== i || j[41] !== r || j[42] !== x
          ? ((w = (0, l.jsx)(s, { initial: i, mode: r, children: x })),
            (j[39] = s),
            (j[40] = i),
            (j[41] = r),
            (j[42] = x),
            (j[43] = w))
          : (w = j[43]),
        j[44] !== C
          ? ((_ = (0, l.jsx)(z.g, { size: 16, className: "text-secondary opacity-50", href: C })),
            (j[44] = C),
            (j[45] = _))
          : (_ = j[45]),
        j[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, l.jsx)(L.ms.ItemIcon, {
              className: "text-tertiary",
              size: "xs",
              children: (0, l.jsx)("span", { className: "size-[7px] rounded-full border-[1.33px] border-current" }),
            })),
            (k = (0, l.jsx)(v.A, { id: "sidebarHelp.fullChangelog", defaultMessage: "Full changelog" })),
            (j[46] = A),
            (j[47] = k))
          : ((A = j[46]), (k = j[47])),
        j[48] !== T || j[49] !== _
          ? ((I = (0, l.jsx)(tP.D, {
              padding: "offset",
              children: (0, l.jsxs)(L.ms.Item, { onClick: T, rightIcon: _, children: [A, k] }),
            })),
            (j[48] = T),
            (j[49] = _),
            (j[50] = I))
          : (I = j[50]),
        j[51] !== c || j[52] !== w || j[53] !== I
          ? ((b = (0, l.jsxs)(l.Fragment, { children: [c, w, I] })), (j[51] = c), (j[52] = w), (j[53] = I), (j[54] = b))
          : (b = j[54]),
        b
      )
    }
    function tD() {
      return null
    }
    function tL(e) {
      let t,
        n,
        o,
        s,
        i,
        r,
        c,
        d,
        u,
        p,
        h,
        m,
        f,
        x,
        w,
        _,
        y = (0, a.c)(40),
        {
          changelogHref: k,
          docsHref: I,
          onOpenDocs: b,
          onOpenPrivacyCenter: j,
          onOpenWhatsNew: C,
          privacyCenterHref: T,
          showChromeExtensionSetup: S,
          showMobileSetup: N,
          showRemoteSetup: M,
        } = e
      ;(0, g.gh)(ew.u)
      let O = (0, A.Zp)(),
        E = (0, ej.Zj)("3959961672"),
        U = (0, g._U)(P.X1, "showKeyboardShortcuts"),
        D = (0, g._U)(P.X1, "toggleDebugModal")
      y[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, l.jsx)(v.A, { id: "sidebarHelp.submenu", defaultMessage: "Help" })), (y[0] = t))
        : (t = y[0])
      let R = t
      return (
        y[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(eD.b5, { className: eb, icon: { assets: { 16: tm, 20: tf.I } } })), (y[1] = n))
          : (n = y[1]),
        y[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(l.Fragment, {
              children: (0, l.jsx)(ez.m, {
                name: "demo-tools",
                children: (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(tv, {}), (0, l.jsx)(L.ms.Separator, {})] }),
              }),
            })),
            (y[2] = o))
          : (o = y[2]),
        y[3] !== k || y[4] !== C
          ? ((s = (0, l.jsx)(tU, { changelogHref: k, onOpenWhatsNew: C })), (y[3] = k), (y[4] = C), (y[5] = s))
          : (s = y[5]),
        y[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(L.ms.Separator, {})), (y[6] = i))
          : (i = y[6]),
        y[7] !== O || y[8] !== N
          ? ((r = N
              ? (0, l.jsx)(L.ms.Item, {
                  leftIconAsset: tx.f,
                  onSelect: () => {
                    O("/codex-mobile")
                  },
                  children: (0, l.jsx)(v.A, { id: "sidebarHelp.setUpMobile", defaultMessage: "Set up mobile" }),
                })
              : null),
            (y[7] = O),
            (y[8] = N),
            (y[9] = r))
          : (r = y[9]),
        y[10] !== O || y[11] !== S
          ? ((c = S
              ? (0, l.jsx)(L.ms.Item, {
                  leftIconAsset: th,
                  onSelect: () => {
                    O("/settings/computer-use")
                  },
                  children: (0, l.jsx)(v.A, {
                    id: "sidebarHelp.setUpChromeExtension",
                    defaultMessage: "Set up Chrome extension",
                  }),
                })
              : null),
            (y[10] = O),
            (y[11] = S),
            (y[12] = c))
          : (c = y[12]),
        y[13] !== O || y[14] !== M
          ? ((d = M
              ? (0, l.jsx)(L.ms.Item, {
                  leftIconAsset: tx.f,
                  onSelect: () => {
                    O("/codex-mobile")
                  },
                  children: (0, l.jsx)(v.A, { id: "sidebarHelp.setUpRemote", defaultMessage: "Set up remote" }),
                })
              : null),
            (y[13] = O),
            (y[14] = M),
            (y[15] = d))
          : (d = y[15]),
        y[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, l.jsx)(v.A, { id: "sidebarHelp.keyboardShortcuts", defaultMessage: "Keyboard shortcuts" })),
            (y[16] = u))
          : (u = y[16]),
        y[17] !== U
          ? ((p = (0, l.jsx)(L.ms.Item, { keyboardShortcut: U, leftIconAsset: tw, onSelect: tR, children: u })),
            (y[17] = U),
            (y[18] = p))
          : (p = y[18]),
        y[19] !== I
          ? ((h = (0, l.jsx)(z.g, { size: 16, className: "text-secondary opacity-50", href: I })),
            (y[19] = I),
            (y[20] = h))
          : (h = y[20]),
        y[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, l.jsx)(v.A, { id: "sidebarHelp.help", defaultMessage: "User guide" })), (y[21] = m))
          : (m = y[21]),
        y[22] !== b || y[23] !== h
          ? ((f = (0, l.jsx)(L.ms.Item, { leftIconAsset: tp.$, onClick: b, rightIcon: h, children: m })),
            (y[22] = b),
            (y[23] = h),
            (y[24] = f))
          : (f = y[24]),
        y[25] !== j || y[26] !== T || y[27] !== E
          ? ((x = E
              ? (0, l.jsx)(L.ms.Item, {
                  leftIconAsset: tg,
                  rightIcon: (0, l.jsx)(z.g, {
                    size: 16,
                    className: "text-secondary opacity-50",
                    href: T,
                    openTarget: "external-browser",
                  }),
                  onClick: j,
                  children: (0, l.jsx)(v.A, { id: "sidebarHelp.privacyCenter", defaultMessage: "Privacy center" }),
                })
              : null),
            (y[25] = j),
            (y[26] = T),
            (y[27] = E),
            (y[28] = x))
          : (x = y[28]),
        y[29] !== D ? ((w = null), (y[29] = D), (y[30] = w)) : (w = y[30]),
        y[31] !== p ||
        y[32] !== f ||
        y[33] !== x ||
        y[34] !== w ||
        y[35] !== s ||
        y[36] !== r ||
        y[37] !== c ||
        y[38] !== d
          ? ((_ = (0, l.jsxs)(L.ms.FlyoutSubmenuItem, {
              alignToParentBottom: !0,
              contentSurface: "opaque",
              contentWidth: "menu",
              label: R,
              leftIcon: n,
              children: [o, s, i, r, c, d, p, f, x, w],
            })),
            (y[31] = p),
            (y[32] = f),
            (y[33] = x),
            (y[34] = w),
            (y[35] = s),
            (y[36] = r),
            (y[37] = c),
            (y[38] = d),
            (y[39] = _))
          : (_ = y[39]),
        _
      )
    }
    function tR() {
      ;(0, O.d1)("showKeyboardShortcuts", "sidebar_help_menu")
    }
    let tz = "https://learn.chatgpt.com/docs/quickstart",
      tW = "https://developers.openai.com/codex/changelog",
      tF = "https://chatgpt.com/privacy-center"
    function tH() {
      let e,
        t = (0, a.c)(4),
        { authMethod: n } = (0, C.As)(),
        o = (0, tu.w)(),
        s = (0, ej.Zj)("410065390"),
        i = (0, g.Ul)(td.kP),
        r = "chatgpt" === n && o && void 0 !== i,
        c = r && !1 === i,
        d = r && !0 === i
      return (
        t[0] !== s || t[1] !== c || t[2] !== d
          ? ((e = (0, l.jsx)(tG, { showChromeExtensionSetup: s, showMobileSetup: c, showRemoteSetup: d })),
            (t[0] = s),
            (t[1] = c),
            (t[2] = d),
            (t[3] = e))
          : (e = t[3]),
        e
      )
    }
    function tG(e) {
      let t,
        n,
        o = (0, a.c)(7),
        { showChromeExtensionSetup: s, showMobileSetup: i, showRemoteSetup: r } = e,
        c = void 0 !== s && s,
        d = void 0 !== i && i,
        u = void 0 !== r && r,
        p = (0, g.gh)(ew.u)
      o[0] !== p
        ? ((t = (e) => {
            ;((0, eh.yy)(p, tc.Hch, {
              actionType: "CHATGPT_PRIVACY_CENTER_ACTION_TYPE_ENTRY_POINT_TAPPED",
              screen: "CHATGPT_PRIVACY_CENTER_SCREEN_SETTINGS",
              destinationScreen: "CHATGPT_PRIVACY_CENTER_SCREEN_HOME",
            }),
              (0, R.PQ)({ event: e, href: tF, initiator: "open_in_browser_bridge", openTarget: "external-browser" }))
          }),
          (o[0] = p),
          (o[1] = t))
        : (t = o[1])
      let h = t
      return (
        o[2] !== h || o[3] !== c || o[4] !== d || o[5] !== u
          ? ((n = (0, l.jsx)(tL, {
              changelogHref: tW,
              docsHref: tz,
              onOpenDocs: tY,
              onOpenPrivacyCenter: h,
              onOpenWhatsNew: tB,
              privacyCenterHref: tF,
              showChromeExtensionSetup: c,
              showMobileSetup: d,
              showRemoteSetup: u,
            })),
            (o[2] = h),
            (o[3] = c),
            (o[4] = d),
            (o[5] = u),
            (o[6] = n))
          : (n = o[6]),
        n
      )
    }
    function tB(e) {
      ;(0, R.PQ)({ event: e, href: tW, initiator: "open_in_browser_bridge" })
    }
    function tY(e) {
      ;(0, R.PQ)({ event: e, href: tz, initiator: "open_in_browser_bridge" })
    }
    var tq = n("XtJI"),
      tV = n("SPnB"),
      tJ = n("Kwur"),
      tK = n("OMIV"),
      tQ = n("O666"),
      tZ = n("pyOZ"),
      t$ = n("rvFo")
    let tX = (0, g.vU)(ew.u, (e) => ({
        queryKey: ["profile-discovery-self-view", e.userId, e.accountId],
        enabled: !0,
        staleTime: t$.D.FIVE_MINUTES,
        retry: !1,
        queryFn: async ({ signal: t }) => {
          let n = await tJ.Request.safeGet("/user_segments", {
              signal: t,
              retry: !1,
              expectedIdentity: e,
              additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
            }),
            l = n.segments?.has_recorded_self_profile_view
          return "boolean" == typeof l ? l : null
        },
      })),
      t0 = (0, g.un)(ew.u, ({ get: e }) => {
        let t = e(tV.o8)
        return null == t ? 0 : (e(em.u)[t] ?? 0)
      }),
      t5 = (0, g.un)(ew.u, ({ get: e }) => {
        let t = e(tV.o8),
          n = e(tV.chatGptAuthenticatedAccountId$)
        if (
          null == t ||
          !e(tV.f4) ||
          null == n ||
          null == e(tV.e0) ||
          !e(tZ.aJ) ||
          null == e(tK.M9) ||
          e(tK.RS) ||
          null != e(e5.jF) ||
          null != e(e1.nk)
        )
          return !1
        let l = e(tX, { userId: t, accountId: n })
        return !!l.isSuccess && !1 === l.data && e(tQ.H$, { layer: "1608379432", parameter: "profile_row_dot_enabled" })
      })
    function t1(e) {
      let t,
        n,
        o,
        s = (0, a.c)(5),
        { open: i } = e
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(v.A, { id: "codex.profileDropdown.profile", defaultMessage: "Profile" })), (s[0] = t))
          : (t = s[0]),
        s[1] !== i ? ((n = i && (0, l.jsx)(t2, {})), (s[1] = i), (s[2] = n)) : (n = s[2]),
        s[3] !== n
          ? ((o = (0, l.jsxs)("span", { className: "inline-flex items-center gap-2", children: [t, n] })),
            (s[3] = n),
            (s[4] = o))
          : (o = s[4]),
        o
      )
    }
    function t2() {
      let e,
        t = (0, a.c)(2),
        [n] = (0, w.useState)(Date.now),
        o = (0, g.Ul)(t0),
        s = (0, g.Ul)(!(o > n) && t5)
      return (
        t[0] !== s
          ? ((e = s
              ? (0, l.jsxs)(l.Fragment, {
                  children: [
                    (0, l.jsx)("span", {
                      "aria-hidden": "true",
                      className: "size-1.5 shrink-0 rounded-full bg-info-solid",
                    }),
                    (0, l.jsx)("span", {
                      className: "sr-only",
                      children: (0, l.jsx)(v.A, {
                        id: "codex.profileDropdown.discoveryDot",
                        defaultMessage: "New profile activity",
                      }),
                    }),
                  ],
                })
              : null),
            (t[0] = s),
            (t[1] = e))
          : (e = t[1]),
        e
      )
    }
    var t3 = n("StaQ")
    let t7 = (0, g.vU)(ew.u, (e) => ({
        queryKey: ["workspace-policy", e.accountId, e.userId, "content"],
        staleTime: t$.D.ONE_MINUTE,
        queryFn: () =>
          tJ.Request.safeGet("/accounts/{account_id}/workspace_policy", {
            parameters: { path: { account_id: e.accountId } },
          }),
      })),
      t6 = (0, g.un)(ew.u, ({ get: e }) => {
        let t = e(tV.chatGptAuthenticatedAccountId$),
          n = e(tV.chatGptAuthenticatedUserId$),
          l = e(tV.kf)
        if (null == t || null == n || "loaded" !== l.status || "workspace" !== l.structure || e(tV.mZ)) return null
        let { data: a } = e(b.Jk, t)
        if (!a?.beta_settings.workspace_policy) return null
        let o = { accountId: t, userId: n },
          { data: s } = e(t7, o),
          i = s?.workspace_policy
        return i?.trim() ? { identity: o, policyText: i } : null
      })
    function t8(e) {
      let t,
        n,
        o,
        s,
        i = (0, a.c)(7),
        { onSelect: r } = e,
        c = (0, g.gh)(ew.u)
      return null == (0, g.Ul)(t6)
        ? null
        : (i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)(eD.b5, { className: eb, icon: { 16: ek.Z1A, 20: ek.o_G } })), (i[0] = t))
            : (t = i[0]),
          i[1] !== r || i[2] !== c
            ? ((n = () => {
                let e = c.get(t6)
                null != e && ((0, F.qf)(c, t3.B, e), r())
              }),
              (i[1] = r),
              (i[2] = c),
              (i[3] = n))
            : (n = i[3]),
          i[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = (0, l.jsx)(v.A, { id: "codex.profileDropdown.aiPolicy", defaultMessage: "AI Policy" })), (i[4] = o))
            : (o = i[4]),
          i[5] !== n
            ? ((s = (0, l.jsx)(L.tJ, { leftIcon: t, onSelect: n, children: o })), (i[5] = n), (i[6] = s))
            : (s = i[6]),
          s)
    }
    let t4 = to.Ikc({
      model_provider: to.k5n(["amazon-bedrock", "amazon-bedrock-runtime"]),
      model_providers: to.g1P(
        to.YjP(),
        to.Ikc({ aws: to.Ikc({ region: to.YjP().trim().min(1).nullish() }).nullish() }),
      ),
    })
    function t9(e) {
      let t,
        n,
        o,
        s,
        i,
        r,
        c,
        d,
        u,
        p,
        h,
        m,
        x,
        w,
        _,
        y,
        A,
        k,
        I,
        b,
        j,
        C = (0, a.c)(84),
        {
          accountIcon: T,
          accountSwitcher: S,
          additionalItems: N,
          embeddedMenu: M,
          analyticsItem: P,
          displayName: O,
          showWorkspaceSettings: E,
          identityItems: U,
          isOverlayOpen: D,
          onCloseMenu: R,
          onCopyUserId: z,
          logoutItem: W,
          onOpenPersonalization: F,
          onOpenProfile: H,
          onOpenSettings: G,
          onOpenWorkspaceSettings: B,
          onTogglePet: Y,
          personalPlanLabel: q,
          profileTrailing: V,
          profileMenuOpen: J,
          petShortcut: K,
          settingsShortcut: Q,
          usageItems: Z,
          workspaceInviteItem: $,
          workspaceSettingsTrailing: X,
        } = e,
        ee = void 0 !== J && J
      ;((0, ej.Zj)(!1),
        C[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { hostId: tr.fI }), (C[0] = t)) : (t = C[0]))
      let { data: et } = (0, g._U)(ts.J, t)
      C[1] !== et ? ((n = (0, tq.a)(et)), (C[1] = et), (C[2] = n)) : (n = C[2])
      let en = n,
        el = O ?? en
      C[3] !== et ? ((o = t4.safeParse(et)), (C[3] = et), (C[4] = o)) : (o = C[4])
      let ea = o,
        eo = ea.success ? ea.data.model_providers[ea.data.model_provider]?.aws?.region : null,
        es = null != S || null != el || null != U || E,
        ei = null
      if (null != O && null != en) {
        let e, t
        ;(C[5] !== en
          ? ((e = (0, l.jsx)("span", { className: "block", children: en })), (C[5] = en), (C[6] = e))
          : (e = C[6]),
          C[7] !== q || C[8] !== e
            ? ((t = (0, l.jsxs)(l.Fragment, { children: [q, e] })), (C[7] = q), (C[8] = e), (C[9] = t))
            : (t = C[9]),
          (ei = t))
      } else if (null != q) {
        let e
        ;(C[10] !== q ? ((e = (0, l.jsx)(l.Fragment, { children: q })), (C[10] = q), (C[11] = e)) : (e = C[11]),
          (ei = e))
      }
      if (null != eo) {
        let e, t
        ;(C[12] !== eo
          ? ((e = (0, l.jsx)("span", { className: "block", children: eo })), (C[12] = eo), (C[13] = e))
          : (e = C[13]),
          C[14] !== ei || C[15] !== e
            ? ((t = (0, l.jsxs)(l.Fragment, { children: [ei, e] })), (C[14] = ei), (C[15] = e), (C[16] = t))
            : (t = C[16]),
          (ei = t))
      }
      C[17] !== z
        ? ((s = function (e) {
            return null != z && (!!e.metaKey || !!e.altKey) && (e.preventDefault(), z(), !0)
          }),
          (C[17] = z),
          (C[18] = s))
        : (s = C[18])
      let er = s
      C[19] !== B || C[20] !== E || C[21] !== X
        ? ((i = E
            ? (0, l.jsx)(nl, {
                className: null == B ? "opacity-100" : void 0,
                disabled: null == B,
                leftIcon: (0, l.jsx)(eD.b5, { className: eb, icon: { 16: ek.MEe, 20: ek.TGw } }),
                onClick: B,
                rightIcon: X,
              })
            : null),
          (C[19] = B),
          (C[20] = E),
          (C[21] = X),
          (C[22] = i))
        : (i = C[22])
      let ec = i
      ;(C[23] !== S || C[24] !== er
        ? ((r =
            null != S &&
            (0, l.jsx)("div", {
              className: "contents",
              role: "presentation",
              onClickCapture: (e) => {
                e.target instanceof Node && e.currentTarget.contains(e.target) && er(e) && e.stopPropagation()
              },
              children: S,
            })),
          (C[23] = S),
          (C[24] = er),
          (C[25] = r))
        : (r = C[25]),
        C[26] !== S || C[27] !== en
          ? ((c = null != S && null != en ? (0, l.jsx)(L.tJ, { variant: "label", children: en }) : null),
            (C[26] = S),
            (C[27] = en),
            (C[28] = c))
          : (c = C[28]),
        C[29] !== T ||
        C[30] !== S ||
        C[31] !== er ||
        C[32] !== en ||
        C[33] !== z ||
        C[34] !== H ||
        C[35] !== el ||
        C[36] !== ei ||
        C[37] !== V
          ? ((d =
              null != S || null == el
                ? null
                : (0, l.jsxs)(L.tJ, {
                    className: null == H ? "opacity-100" : void 0,
                    disabled: null == H && null == z,
                    subTextAllowWrap: null != en,
                    onClick: er,
                    onSelect: (e) => {
                      null != H ? H() : e.preventDefault()
                    },
                    SubText: ei,
                    rightIcon: null == H ? void 0 : V,
                    children: [null == T ? null : (0, l.jsx)(L.ms.ItemIcon, { size: "sm", children: T }), el],
                  })),
            (C[29] = T),
            (C[30] = S),
            (C[31] = er),
            (C[32] = en),
            (C[33] = z),
            (C[34] = H),
            (C[35] = el),
            (C[36] = ei),
            (C[37] = V),
            (C[38] = d))
          : (d = C[38]),
        C[39] !== es ? ((u = es ? (0, l.jsx)(L.ms.Separator, {}) : null), (C[39] = es), (C[40] = u)) : (u = C[40]),
        C[41] !== D || C[42] !== Y || C[43] !== K
          ? ((p = null == Y ? null : (0, l.jsx)(ne, { isOverlayOpen: D, onTogglePet: Y, petShortcut: K })),
            (C[41] = D),
            (C[42] = Y),
            (C[43] = K),
            (C[44] = p))
          : (p = C[44]),
        C[45] === Symbol.for("react.memo_cache_sentinel") ? ((h = !1), (C[45] = h)) : (h = C[45]),
        C[46] !== p ? ((m = (0, l.jsxs)(l.Fragment, { children: [p, h] })), (C[46] = p), (C[47] = m)) : (m = C[47]),
        C[48] !== R
          ? ((x = (0, l.jsx)(l.Fragment, { children: (0, l.jsx)(t8, { onSelect: R }) })), (C[48] = R), (C[49] = x))
          : (x = C[49]),
        C[50] !== F
          ? ((w =
              null == F
                ? null
                : (0, l.jsx)(L.tJ, {
                    leftIcon: (0, l.jsx)(eD.b5, {
                      className: (0, f.A)("shrink-0", eb),
                      icon: { assets: { 16: te.Q, 20: tt.Z }, ariaHidden: !1 },
                    }),
                    onClick: F,
                    children: (0, l.jsx)(v.A, {
                      id: "codex.profileDropdown.personalization",
                      defaultMessage: "Personalization",
                    }),
                  })),
            (C[50] = F),
            (C[51] = w))
          : (w = C[51]),
        C[52] !== w ? ((_ = (0, l.jsx)(l.Fragment, { children: w })), (C[52] = w), (C[53] = _)) : (_ = C[53]),
        C[54] !== S || C[55] !== er || C[56] !== H || C[57] !== ee || C[58] !== V
          ? ((y =
              null == S || null == H
                ? null
                : (0, l.jsx)(nt, {
                    leftIcon: (0, l.jsx)(eD.b5, { className: eb, icon: { 16: ek.ZDC, 20: ek.CHX } }),
                    rightIcon: V,
                    open: ee,
                    onClick: (e) => {
                      er(e) || H()
                    },
                  })),
            (C[54] = S),
            (C[55] = er),
            (C[56] = H),
            (C[57] = ee),
            (C[58] = V),
            (C[59] = y))
          : (y = C[59]),
        C[60] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, l.jsx)(eD.b5, {
              className: (0, f.A)("shrink-0", eb),
              icon: { assets: { 16: e4.T, 20: e9.w }, ariaHidden: !1 },
            })),
            (C[60] = A))
          : (A = C[60]),
        C[61] !== G || C[62] !== Q
          ? ((k = (0, l.jsx)(nn, { leftIcon: A, keyboardShortcut: Q, onClick: G })),
            (C[61] = G),
            (C[62] = Q),
            (C[63] = k))
          : (k = C[63]))
      let ed = M?.items
      return (
        C[64] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, l.jsx)(L.ms.Separator, {})), (C[64] = I))
          : (I = C[64]),
        C[65] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, l.jsxs)(l.Fragment, {
              children: [I, null, (0, l.jsx)(l.Fragment, { children: (0, l.jsx)(tH, {}) })],
            })),
            (C[65] = b))
          : (b = C[65]),
        C[66] !== N ||
        C[67] !== P ||
        C[68] !== U ||
        C[69] !== W ||
        C[70] !== u ||
        C[71] !== m ||
        C[72] !== x ||
        C[73] !== _ ||
        C[74] !== y ||
        C[75] !== k ||
        C[76] !== ed ||
        C[77] !== r ||
        C[78] !== c ||
        C[79] !== d ||
        C[80] !== Z ||
        C[81] !== $ ||
        C[82] !== ec
          ? ((j = (0, l.jsxs)("div", {
              className: "flex w-full min-w-0 flex-col",
              children: [r, c, d, U, u, Z, m, N, $, null, ec, null, x, P, _, null, y, k, ed, b, W],
            })),
            (C[66] = N),
            (C[67] = P),
            (C[68] = U),
            (C[69] = W),
            (C[70] = u),
            (C[71] = m),
            (C[72] = x),
            (C[73] = _),
            (C[74] = y),
            (C[75] = k),
            (C[76] = ed),
            (C[77] = r),
            (C[78] = c),
            (C[79] = d),
            (C[80] = Z),
            (C[81] = $),
            (C[82] = ec),
            (C[83] = j))
          : (j = C[83]),
        j
      )
    }
    function ne(e) {
      let t,
        n,
        o = (0, a.c)(9),
        { isOverlayOpen: s, onTogglePet: i, petShortcut: r } = e,
        c = (0, ti.iK)(ta.kWF.petVisible)
      if (c) {
        let e
        ;(o[0] !== s
          ? ((e = s
              ? (0, l.jsx)(v.A, { id: "codex.profileFooter.hidePet", defaultMessage: "Hide Pet" })
              : (0, l.jsx)(v.A, { id: "codex.profileFooter.showPet", defaultMessage: "Show Pet" })),
            (o[0] = s),
            (o[1] = e))
          : (e = o[1]),
          (t = e))
      } else {
        let e
        ;(o[2] !== s
          ? ((e = s
              ? (0, l.jsx)(v.A, { id: "codex.profileFooter.hideMini", defaultMessage: "Hide Mini" })
              : (0, l.jsx)(v.A, { id: "codex.profileFooter.showMini", defaultMessage: "Show Mini" })),
            (o[2] = s),
            (o[3] = e))
          : (e = o[3]),
          (t = e))
      }
      let d = c ? tn.O : tl,
        u = s ? null : r
      return (
        o[4] !== i || o[5] !== t || o[6] !== d || o[7] !== u
          ? ((n = (0, l.jsx)(L.tJ, { leftIconAsset: d, keyboardShortcut: u, onClick: i, children: t })),
            (o[4] = i),
            (o[5] = t),
            (o[6] = d),
            (o[7] = u),
            (o[8] = n))
          : (n = o[8]),
        n
      )
    }
    function nt(e) {
      let t,
        n,
        o,
        s,
        i = (0, a.c)(8)
      return (
        i[0] !== e ? (({ open: t, ...n } = e), (i[0] = e), (i[1] = t), (i[2] = n)) : ((t = i[1]), (n = i[2])),
        i[3] !== t ? ((o = (0, l.jsx)(t1, { open: t })), (i[3] = t), (i[4] = o)) : (o = i[4]),
        i[5] !== n || i[6] !== o
          ? ((s = (0, l.jsx)(L.tJ, { leftIconAsset: c.$, ...n, children: o })), (i[5] = n), (i[6] = o), (i[7] = s))
          : (s = i[7]),
        s
      )
    }
    function nn(e) {
      let t,
        n,
        o = (0, a.c)(3)
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(v.A, { id: "codex.profileDropdown.settingsPage", defaultMessage: "Settings" })),
            (o[0] = t))
          : (t = o[0]),
        o[1] !== e
          ? ((n = (0, l.jsx)(L.tJ, { leftIconAsset: e4.T, ...e, children: t })), (o[1] = e), (o[2] = n))
          : (n = o[2]),
        n
      )
    }
    function nl(e) {
      let t,
        n,
        o = (0, a.c)(3)
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(v.A, {
              id: "codex.profileDropdown.workspaceSettingsConsoleEntry",
              defaultMessage: "Workspace Settings",
            })),
            (o[0] = t))
          : (t = o[0]),
        o[1] !== e
          ? ((n = (0, l.jsx)(L.tJ, { leftIconAsset: e8.i, ...e, children: t })), (o[1] = e), (o[2] = n))
          : (n = o[2]),
        n
      )
    }
    var na = n("zPtR"),
      no = n("M6da"),
      ns = n("aeJc"),
      ni = n("zLxM"),
      nr = n("iN9M")
    function nc(e) {
      let t,
        n,
        o,
        s,
        i = (0, a.c)(9),
        { account: r, onSelect: c } = e,
        d = (0, g.gh)(ew.u),
        u = (0, ej.AS)()
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(eD.b5, { className: eb, icon: { assets: { 16: ns.s, 20: ni.P } } })), (i[0] = t))
          : (t = i[0]),
        i[1] !== r || i[2] !== c || i[3] !== d || i[4] !== u
          ? ((n = (e) => {
              ;((0, eh.yy)(d, no.we, {
                action: no.md.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_MODAL_OPEN_REQUESTED,
                entryPoint: "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_PROFILE_MENU",
                metricValue: (0, na.At)(0),
              }),
                c(),
                (0, nr.P)({
                  scope: d,
                  account: r,
                  statsigClient: u,
                  event: e,
                  surface: "CHATGPT_WEB_BUSINESS_SEAT_FLOW_SURFACE_PROFILE_MENU",
                }))
            }),
            (i[1] = r),
            (i[2] = c),
            (i[3] = d),
            (i[4] = u),
            (i[5] = n))
          : (n = i[5]),
        i[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(v.A, { id: "codex.profileDropdown.addTeammates", defaultMessage: "Add teammates" })),
            (i[6] = o))
          : (o = i[6]),
        i[7] !== n
          ? ((s = (0, l.jsx)(L.tJ, { leftIcon: t, onClick: n, children: o })), (i[7] = n), (i[8] = s))
          : (s = i[8]),
        s
      )
    }
    var nd = n("TjgH")
    function nu(e) {
      let t,
        n,
        o,
        s = (0, a.c)(9),
        { count: i, partial: r } = e,
        c = Math.min(i, 99),
        d = r || i > c
      return (
        s[0] !== c || s[1] !== d
          ? ((t = (0, l.jsx)("span", {
              "aria-hidden": "true",
              children: (0, l.jsx)(nd.E, {
                className: "min-w-5 justify-center !px-1 tabular-nums",
                variant: "warning",
                children: d
                  ? (0, l.jsx)(v.A, {
                      id: "codex.profileDropdown.workspaceSettings.pendingRequestsBadgeLowerBound",
                      defaultMessage: "{count, number}+",
                      values: { count: c },
                    })
                  : (0, l.jsx)(_.Gr, { value: c }),
              }),
            })),
            (s[0] = c),
            (s[1] = d),
            (s[2] = t))
          : (t = s[2]),
        s[3] !== i || s[4] !== d
          ? ((n = (0, l.jsx)("span", {
              className: "sr-only",
              children: d
                ? (0, l.jsx)(v.A, {
                    id: "codex.profileDropdown.workspaceSettings.pendingRequestsPartial",
                    defaultMessage: "At least {count, plural, one {# pending request} other {# pending requests}}",
                    values: { count: i },
                  })
                : (0, l.jsx)(v.A, {
                    id: "codex.profileDropdown.workspaceSettings.pendingRequests",
                    defaultMessage: "{count, plural, one {# pending request} other {# pending requests}}",
                    values: { count: i },
                  }),
            })),
            (s[3] = i),
            (s[4] = d),
            (s[5] = n))
          : (n = s[5]),
        s[6] !== t || s[7] !== n
          ? ((o = (0, l.jsxs)(l.Fragment, { children: [t, n] })), (s[6] = t), (s[7] = n), (s[8] = o))
          : (o = s[8]),
        o
      )
    }
    var np = n("kjzf"),
      nh = n("kK7d")
    let nm = (0, g.vU)(ew.u, (e) => ({
        queryKey: ["workspace-settings-pending-requests", e],
        queryFn:
          null == e
            ? np.hT
            : async ({ signal: t }) => {
                let n = await nh.Kd.safeGet("/accounts/{account_id}/admin/pending_request_count", {
                  parameters: { path: { account_id: e.accountId } },
                  expectedIdentity: e,
                  expectedErrorStatuses: [403, 404, 429],
                  cache: "no-store",
                  signal: t,
                })
                return n.workspace_id === e.accountId ? n : null
              },
        staleTime: 3 * t$.D.ONE_MINUTE,
        refetchOnMount: !0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        retry: !1,
      })),
      nf = (0, _.zR)({
        id: "codex.profileDropdown.loadAccountsFailed",
        defaultMessage: "Couldn\u2019t load accounts. Try again",
      }),
      ng = (0, _.YK)({
        apikey: { id: "codex.profileDropdown.apiKeyAuth", defaultMessage: "Logged in with API key" },
        amazonBedrock: {
          id: "codex.profileDropdown.amazonBedrockAuth",
          defaultMessage: "Logged in with Amazon Bedrock",
        },
        copilot: { id: "codex.profileDropdown.copilotAuth", defaultMessage: "Logged in with Copilot" },
      }),
      nx = (0, _.YK)({
        openai: { id: "codex.profileDropdown.switchToOpenAIAccount", defaultMessage: "Use OpenAI account" },
        copilot: { id: "codex.profileDropdown.switchToCopilotAccount", defaultMessage: "Use Copilot account" },
      })
    function nw(e) {
      var t
      let n,
        o,
        s,
        u,
        _,
        W,
        et,
        en,
        ek,
        eb,
        eD,
        eR,
        ez,
        eF,
        eH,
        eG,
        eB,
        eY,
        eq,
        eJ,
        eK,
        eQ,
        eZ,
        eX,
        e0,
        e5,
        e1,
        e3,
        e7,
        e6,
        e8,
        e4,
        e9,
        te,
        tt,
        tn,
        tl,
        ta,
        to,
        ts,
        ti,
        tr,
        tc,
        td,
        tu,
        tp,
        th,
        tm,
        tf,
        tg,
        tx,
        tw,
        t_,
        ty,
        tv,
        tA = (0, a.c)(388),
        {
          accountSwitchReturnHref: tk,
          sidebarFooter: tI,
          ambientUsage: tb,
          hideUsage: tj,
          getSettingsOpener: tC,
          open: tT,
          onClose: tS,
        } = e,
        tN = void 0 !== tj && tj,
        tM = (0, g.gh)(ew.u),
        tP = (0, g.Ul)(b.ph),
        tO = (0, g.Ul)(e_.Yz),
        tE = (0, g.Ul)(S.k),
        tU = (0, A.Zp)(),
        tD = (0, C.KD)(),
        tL = (0, C.As)(),
        {
          accountId: tR,
          email: tz,
          nameAtLogin: tW,
          profilePictureUrlAtLogin: tF,
          userId: tH,
          authMethod: tG,
          planAtLogin: tB,
          requiresAuth: tY,
          isCopilotApiAvailable: tq,
          openAIAuth: tV,
        } = tL,
        { data: tJ, isFetching: tK, refetch: tQ } = (0, M.oV)(),
        { data: tZ, isError: t$ } = (0, M.YL)(),
        tX = (0, ej.AS)(),
        t0 = (0, ej.XR)(),
        t5 = (0, g.Ul)(eC.Q)
      ;(0, ej.cB)()
      let t1 = (0, eI.I)(),
        t2 = "chatgpt" === tG,
        t3 = ef.appServices?.workspaceSwitching
      tA[0] !== t0 || tA[1] !== t2 || tA[2] !== tI || tA[3] !== tX || tA[4] !== tH
        ? ((o =
            t2 &&
            null != tH &&
            null != tI &&
            null != t3 &&
            !t0 &&
            (0, ej.XM)(tX, "codex_desktop_workspace_switching").get("enabled", !1)),
          (tA[0] = t0),
          (tA[1] = t2),
          (tA[2] = tI),
          (tA[3] = tX),
          (tA[4] = tH),
          (tA[5] = o))
        : (o = tA[5])
      let t7 = o
      tA[6] !== tR || tA[7] !== tH
        ? ((s = ["desktop-workspace-switching-session", tH, tR]), (tA[6] = tR), (tA[7] = tH), (tA[8] = s))
        : (s = tA[8])
      let t6 = tT && t7
      ;(tA[9] !== tH
        ? ((u = async (e) => {
            let { signal: t } = e
            if (null == t3) return !1
            let n = await (0, eg.P)(t3.listSessions(), t)
            return n.sessions.some((e) => e.sessionId === n.activeSessionId && e.userId === tH)
          }),
          (tA[9] = tH),
          (tA[10] = u))
        : (u = tA[10]),
        tA[11] !== s || tA[12] !== t6 || tA[13] !== u
          ? ((_ = { queryKey: s, enabled: t6, staleTime: 0, retry: !1, queryFn: u }),
            (tA[11] = s),
            (tA[12] = t6),
            (tA[13] = u),
            (tA[14] = _))
          : (_ = tA[14]))
      let { data: t8 } = (0, m.I)(_),
        t4 = "copilot" === tG,
        ne = "apikey" === tG,
        na = "personalAccessToken" === tG,
        no = "amazonBedrock" === tG,
        ns = tI?.modelProviderName != null
      tA[15] !== tZ ||
      tA[16] !== tR ||
      tA[17] !== t$ ||
      tA[18] !== t0 ||
      tA[19] !== t2 ||
      tA[20] !== ns ||
      tA[21] !== tT ||
      tA[22] !== t5 ||
      tA[23] !== tH
        ? ((W =
            tT &&
            t2 &&
            !ns &&
            !t$ &&
            null != tH &&
            tZ?.id === tR &&
            tZ?.structure === "workspace" &&
            (0, eP.Hw)(tZ.plan_type) &&
            "account-owner" === tZ.account_user_role &&
            !t0 &&
            t5 === tZ.id),
          (tA[15] = tZ),
          (tA[16] = tR),
          (tA[17] = t$),
          (tA[18] = t0),
          (tA[19] = t2),
          (tA[20] = ns),
          (tA[21] = tT),
          (tA[22] = t5),
          (tA[23] = tH),
          (tA[24] = W))
        : (W = tA[24])
      let ni = W
      tA[25] !== tZ || tA[26] !== ni || tA[27] !== tX || tA[28] !== tH
        ? ((et =
            ni && !0 === (0, ej.XM)(tX, "2891744336").get("enabled", !1) ? { accountId: tZ.id, userId: tH } : null),
          (tA[25] = tZ),
          (tA[26] = ni),
          (tA[27] = tX),
          (tA[28] = tH),
          (tA[29] = et))
        : (et = tA[29])
      let { data: nr, isSuccess: nd } = (0, g._U)(nm, et),
        np = nd && null != nr && nr.count > 0
      tA[30] !== np || tA[31] !== nr
        ? ((en = np ? (0, l.jsx)(nu, { count: nr.count, partial: nr.partial ?? !1 }) : null),
          (tA[30] = np),
          (tA[31] = nr),
          (tA[32] = en))
        : (en = tA[32])
      let nh = en
      tA[33] !== tZ ||
      tA[34] !== tR ||
      tA[35] !== t$ ||
      tA[36] !== t0 ||
      tA[37] !== t2 ||
      tA[38] !== ns ||
      tA[39] !== t5
        ? ((ek =
            t2 &&
            !ns &&
            !t$ &&
            tZ?.id === tR &&
            tZ?.structure === "workspace" &&
            "quorum" !== tZ.plan_type &&
            ((0, eO.o)(tZ.plan_type) || (0, eP.Hw)(tZ.plan_type)) &&
            ("account-owner" === tZ.account_user_role ||
              "account-admin" === tZ.account_user_role ||
              "analytics-viewer" === tZ.account_user_role) &&
            !t0 &&
            t5 === tZ.id),
          (tA[33] = tZ),
          (tA[34] = tR),
          (tA[35] = t$),
          (tA[36] = t0),
          (tA[37] = t2),
          (tA[38] = ns),
          (tA[39] = t5),
          (tA[40] = ek))
        : (ek = tA[40])
      let nw = ek,
        nk = (0, ej.Zj)(!!nw && "1423111652"),
        nI = nw && nk,
        nb = t2 || ne || na,
        { data: nj } = (0, T.Us)(),
        nC = tZ?.plan_type ?? nj?.plan ?? tB
      tA[41] !== tZ || tA[42] !== tR || tA[43] !== t$ || tA[44] !== nC
        ? ((eb = !1), (tA[41] = tZ), (tA[42] = tR), (tA[43] = t$), (tA[44] = nC), (tA[45] = eb))
        : (eb = tA[45])
      let nT = eb,
        nS = (0, g.Ul)(null)
      tA[46] !== t2 || tA[47] !== nC
        ? ((eD = t2 && (0, eP.uz)(nC)), (tA[46] = t2), (tA[47] = nC), (tA[48] = eD))
        : (eD = tA[48])
      let nN = eD,
        nM = tJ?.accounts,
        nP = null != nS
      tA[49] !== tZ || tA[50] !== tG || tA[51] !== nC || tA[52] !== nM || tA[53] !== nP
        ? ((eR = (0, eE.ti)({ authMethod: tG, plan: nC, currentAccount: tZ, accounts: nM, isPlanPreview: nP })),
          (tA[49] = tZ),
          (tA[50] = tG),
          (tA[51] = nC),
          (tA[52] = nM),
          (tA[53] = nP),
          (tA[54] = eR))
        : (eR = tA[54])
      let nO = eR
      tA[55] !== nC ? ((ez = (0, G.m6)(nC)?.pricePlan ?? null), (tA[55] = nC), (tA[56] = ez)) : (ez = tA[56])
      let nE = ez
      tA[57] !== tq || tA[58] !== t4 || tA[59] !== nb || tA[60] !== tV
        ? ((eF = null),
          nb || null == tV ? !t4 && tq && (eF = "copilot") : (eF = "openai"),
          (tA[57] = tq),
          (tA[58] = t4),
          (tA[59] = nb),
          (tA[60] = tV),
          (tA[61] = eF))
        : (eF = tA[61])
      let nU = !nb && null == tV && tY,
        nD = no || (!ns && (tY || !1)),
        { isProfileVisible: nL } = (0, ev.D)()
      tA[62] === Symbol.for("react.memo_cache_sentinel") ? ((eH = { logExposure: !1 }), (tA[62] = eH)) : (eH = tA[62])
      let nR = (0, q.q)(eH)
      tA[63] !== nR ? ((eG = nR()), (tA[63] = nR), (tA[64] = eG)) : (eG = tA[64])
      let nz = eG,
        nW = (0, ei.g)(),
        nF = (0, g._U)(k.JN, nW)
      tA[65] !== nF || tA[66] !== nW
        ? ((eB = null != nW ? { workspaceRoot: nF } : void 0), (tA[65] = nF), (tA[66] = nW), (tA[67] = eB))
        : (eB = tA[67])
      let nH = eB
      tA[68] === Symbol.for("react.memo_cache_sentinel")
        ? ((eY = { fetchModelCatalog: !1 }), (tA[68] = eY))
        : (eY = tA[68])
      let { modelSettings: nG } = (0, er.aU)(nW, eY),
        nB = nG.model,
        nY = (0, g._U)(P.X1, "settings"),
        nq = (0, g._U)(P.X1, "openAvatarOverlay"),
        nV = (0, y.A)(),
        { data: nJ, isLoading: nK } = (0, g.Ul)($.Ix),
        nQ = tT && tP && nO && !nK
      tA[69] !== nJ || tA[70] !== nQ
        ? ((eq = { enabled: nQ, rateLimitStatus: nJ }), (tA[69] = nJ), (tA[70] = nQ), (tA[71] = eq))
        : (eq = tA[71])
      let nZ = (0, B.we)(eq),
        n$ = (0, eM.mO)(nJ),
        nX = (0, eM.DS)(nJ),
        n0 = (0, eM._8)(n$, { activeLimitName: nX, selectedModel: nB }),
        n5 = (0, eM.Zn)(nJ, { activeLimitName: nX, selectedModel: nB }),
        n1 = nJ?.rate_limit_reset_credits?.available_count ?? 0,
        { isUsageSettingsVisible: n2, isUsageSettingsAccessLoading: n3 } = (0, J.AH)(),
        n7 = tP && tT && nN && n2 && !n3,
        n6 = tZ?.id ?? tR ?? nj?.accountId ?? null
      tA[72] !== n7 || tA[73] !== n6
        ? ((eJ = { accountId: n6, enabled: n7 }), (tA[72] = n7), (tA[73] = n6), (tA[74] = eJ))
        : (eJ = tA[74])
      let { data: n8 } = (0, V.Xb)(eJ),
        n4 =
          ((t = void 0 === n8 ? null : n8),
          null == (n = (0, eN.Li)(t))
            ? null
            : {
                limitName: null,
                snapshot: {
                  normalModelSlug: null,
                  limitId: null,
                  limitName: null,
                  primary: { usedPercent: n.usedPercent, windowDurationMins: 43200, resetsAt: null },
                  secondary: null,
                  credits: null,
                  individualLimit: null,
                  spendControlReached: null,
                  planType: null,
                  rateLimitReachedType: null,
                },
              }),
        n9 = null != n4,
        le = n0
      nN && ((le = []), null != n4 && (le = [n4]))
      let lt = nN ? null : nX,
        ln = nN ? 0 : n1,
        ll = le.some(nv) || ln > 0,
        la = nJ?.rate_limit?.primary_window,
        lo =
          !nN &&
          n2 &&
          null != la &&
          nJ?.rate_limit?.secondary_window == null &&
          60 >= Math.abs(la.limit_window_seconds - 604800),
        ls = !ll && t2 && lr() && n2 && (0, G.IH)(nC),
        li = (0, Y.j)()
      function lr() {
        return tZ?.structure?.toLowerCase() === "personal"
      }
      tA[75] !== tZ?.structure
        ? ((eK = function () {
            return tZ?.structure?.toLowerCase() === "workspace"
          }),
          (tA[75] = tZ?.structure),
          (tA[76] = eK))
        : (eK = tA[76])
      let lc = eK
      tA[77] !== tZ || tA[78] !== tR
        ? ((eQ = tZ?.id === tR ? (0, ee.Y)(tZ.structure) : null), (tA[77] = tZ), (tA[78] = tR), (tA[79] = eQ))
        : (eQ = tA[79])
      let ld = eQ,
        lu = lr()
          ? (0, l.jsx)(v.A, { id: "codex.profileDropdown.personalAccountTitle", defaultMessage: "Personal account" })
          : (tZ?.name ??
            (0, l.jsx)(v.A, { id: "codex.profileDropdown.defaultAccountTitle", defaultMessage: "Default account" })),
        lp = (0, N.Dv)(tZ?.profile_picture_url ?? null),
        lh = (0, N.Dv)(tI?.profileIdentity?.profileImageUrl ?? null),
        [lm, lf] = (0, w.useState)(null)
      tA[80] !== nV || tA[81] !== tM || tA[82] !== tH
        ? ((eZ = async () => {
            null != tH &&
              (await (0, eT.lW)(tH)) &&
              tM
                .get(H.Id)
                .success(
                  nV.formatMessage({ id: "codex.profileDropdown.copyUserIdSuccess", defaultMessage: "Copied user ID" }),
                )
          }),
          (tA[80] = nV),
          (tA[81] = tM),
          (tA[82] = tH),
          (tA[83] = eZ))
        : (eZ = tA[83])
      let lg = eZ,
        lx = tI?.embeddedMenu
      tA[84] !== tZ ||
      tA[85] !== tR ||
      tA[86] !== tJ?.accounts ||
      tA[87] !== tz ||
      tA[88] !== lx ||
      tA[89] !== np ||
      tA[90] !== t0 ||
      tA[91] !== tS ||
      tA[92] !== tM ||
      tA[93] !== tX
        ? ((eX = async (e) => {
            tS()
            let t = null
            if (
              tZ?.id != null &&
              tZ.id === tR &&
              !t0 &&
              tX.getContext().user.customIDs?.workspace_id === tZ.id &&
              (0, ea.hH)(tX)
            ) {
              let e = await tM.query.fetch(ec.a).then(ny, n_)
              null != e &&
                (t = new URL(
                  `/workspace/${encodeURIComponent(tZ.id)}`,
                  e ? "https://admin.api.openai.org" : "https://admin.openai.com",
                ))
            }
            if (null != t)
              (t.searchParams.set("redirectfrom", "chatgpt"), null != tz && t.searchParams.set("login_hint", tz))
            else if (
              tZ?.id != null &&
              !t0 &&
              tX.getContext().user.customIDs?.workspace_id === tZ.id &&
              (0, ej.XM)(tX, "2493655517", { disableExposureLog: !1 }).get("enable_workspace_settings_webview", !1)
            ) {
              ;(0, eo.J)(tM, { action: "open_requested", destination: "embedded_webview" })
              let e = new URLSearchParams({ accountId: tZ.id })
              ;(np && e.set("tab", "requests"),
                ep.O1.dispatchHostMessage({ type: "navigate-to-route", path: `${es.i}?${e.toString()}`, replace: !0 }))
              return
            } else if (np) {
              let e = tJ?.accounts?.find((e) => e.id === tR)?.workspace_backend_origin,
                n = null == e || "NO_CONSTRAINT" === e ? E.e : e
              ;((t = new URL(
                "/admin",
                (n = await tM.query.fetch(ec.a).then(
                  (e) => e.chatGptDesktopAuthOrigin ?? n,
                  () => n,
                )),
              )),
                null != tR && t.searchParams.set("account_id", tR))
            }
            ;(np && null != t && (0, es.F)(t),
            (0, eo.J)(tM, { action: "open_requested", destination: "browser_link" }),
            lx)
              ? lx.openPage(t ?? new URL(E.e))
              : (0, R.PQ)({
                  event: e,
                  href: t?.toString() ?? E.e,
                  initiator: "open_in_browser_bridge",
                  openTarget: "external-browser",
                })
          }),
          (tA[84] = tZ),
          (tA[85] = tR),
          (tA[86] = tJ?.accounts),
          (tA[87] = tz),
          (tA[88] = lx),
          (tA[89] = np),
          (tA[90] = t0),
          (tA[91] = tS),
          (tA[92] = tM),
          (tA[93] = tX),
          (tA[94] = eX))
        : (eX = tA[94])
      let lw = eX
      tA[95] !== tZ || tA[96] !== nI || tA[97] !== lx || tA[98] !== tS || tA[99] !== tM
        ? ((e0 = async (e) => {
            if (!nI || null == tZ) return
            tS()
            let t =
                null == tZ.workspace_backend_origin || "NO_CONSTRAINT" === tZ.workspace_backend_origin
                  ? E.e
                  : tZ.workspace_backend_origin,
              n = new URL(
                "/admin/usage",
                (t = await tM.query.fetch(ec.a).then(
                  (e) => e.chatGptDesktopAuthOrigin ?? t,
                  () => t,
                )),
              )
            n.searchParams.set("account_id", tZ.id)
            let l = n.toString(),
              a = (0, ea.lU)(tM, l, tZ.id),
              o = null == a ? null : await a
            lx
              ? lx.openPage(o ? new URL(o) : n)
              : (0, R.PQ)({
                  event: e,
                  href: o ?? l,
                  initiator: "open_in_browser_bridge",
                  openTarget: null == o ? void 0 : "external-browser",
                })
          }),
          (tA[95] = tZ),
          (tA[96] = nI),
          (tA[97] = lx),
          (tA[98] = tS),
          (tA[99] = tM),
          (tA[100] = e0))
        : (e0 = tA[100])
      let l_ = e0
      tA[101] !== lx || tA[102] !== tU || tA[103] !== tS || tA[104] !== tM
        ? ((e5 = () => {
            if (
              ((0, em.X)(tM),
              (0, eh.yy)(tM, r.CodexProfilePageEntrypointClicked, { source: "profile_dropdown" }),
              tS(),
              lx)
            )
              return lx.openPage("profile")
            tU("/profile")
          }),
          (tA[101] = lx),
          (tA[102] = tU),
          (tA[103] = tS),
          (tA[104] = tM),
          (tA[105] = e5))
        : (e5 = tA[105])
      let ly = e5
      tA[106] !== tU || tA[107] !== tS || tA[108] !== nH
        ? ((e1 = () => {
            ;(tS(), tU("/settings/usage", { state: nH }))
          }),
          (tA[106] = tU),
          (tA[107] = tS),
          (tA[108] = nH),
          (tA[109] = e1))
        : (e1 = tA[109])
      let lv = e1
      tA[110] !== lx || tA[111] !== tC || tA[112] !== tU || tA[113] !== tS || tA[114] !== tM || tA[115] !== nH
        ? ((e3 = () => {
            if ((tS(), lx)) return lx.openPage("settings")
            let e = `/settings/${(0, U.OY)()}`
            ;(0, eA._S)(tM, e, nH, tC) || tU(e, { state: nH })
          }),
          (tA[110] = lx),
          (tA[111] = tC),
          (tA[112] = tU),
          (tA[113] = tS),
          (tA[114] = tM),
          (tA[115] = nH),
          (tA[116] = e3))
        : (e3 = tA[116])
      let lA = e3
      tA[117] !== nW || tA[118] !== tS || tA[119] !== nJ || tA[120] !== tM || tA[121] !== ln
        ? ((e7 = () => {
            ;(tS(),
              (0, F.qf)(tM, Z.w, {
                defaultResetCreditsOpen: !0,
                initialAvailableCount: ln,
                isRateLimitReached: !1,
                onResetComplete: () => {
                  let e = null == nW ? null : tM.get(k.SG, nW)
                  null != nW &&
                    nJ?.account_id != null &&
                    null != e &&
                    (0, Q.Ue)(tM, { accountId: nJ.account_id, conversationId: nW, turnId: e })
                },
              }))
          }),
          (tA[117] = nW),
          (tA[118] = tS),
          (tA[119] = nJ),
          (tA[120] = tM),
          (tA[121] = ln),
          (tA[122] = e7))
        : (e7 = tA[122])
      let lk = e7
      tA[123] !== nV || tA[124] !== tM
        ? ((e6 = () => {
            tM.get(H.Id).danger(
              nV.formatMessage({
                id: "codex.profileDropdown.authSwitchError",
                defaultMessage: "Failed to switch authentication method",
              }),
              { errorAnalytics: { toastId: "codex.profileDropdown.authSwitchError" } },
            )
          }),
          (tA[123] = nV),
          (tA[124] = tM),
          (tA[125] = e6))
        : (e6 = tA[125])
      let lI = e6
      tA[126] !== tS || tA[127] !== tM || tA[128] !== lI || tA[129] !== tD
        ? ((e8 = (e) => {
            ;(tS(), (0, j.gZ)(tM, e).then(tD).catch(lI))
          }),
          (tA[126] = tS),
          (tA[127] = tM),
          (tA[128] = lI),
          (tA[129] = tD),
          (tA[130] = e8))
        : (e8 = tA[130])
      let lb = e8
      tA[131] !== lx || tA[132] !== t0 || tA[133] !== nD || tA[134] !== tX
        ? ((e4 = !lx && !1), (tA[131] = lx), (tA[132] = t0), (tA[133] = nD), (tA[134] = tX), (tA[135] = e4))
        : (e4 = tA[135])
      let lj = e4
      tA[136] !== tR || tA[137] !== tz || tA[138] !== tH
        ? ((e9 = ["browser-profile-logout-accounts", tH, tR, tz]),
          (tA[136] = tR),
          (tA[137] = tz),
          (tA[138] = tH),
          (tA[139] = e9))
        : (e9 = tA[139])
      let lC = tT && lj
      ;(tA[140] !== tz || tA[141] !== tU || tA[142] !== tQ || tA[143] !== tM || tA[144] !== tX || tA[145] !== tH
        ? ((te = () =>
            (0, eU.Cl)(
              tM,
              tH,
              tz,
              "/",
              async () => {
                let e = (await tQ({ throwOnError: !0 })).data
                return null == e || tX.checkGate(x.R) ? null : e
              },
              (e) => tU(e, { replace: !0 }),
            )),
          (tA[140] = tz),
          (tA[141] = tU),
          (tA[142] = tQ),
          (tA[143] = tM),
          (tA[144] = tX),
          (tA[145] = tH),
          (tA[146] = te))
        : (te = tA[146]),
        tA[147] !== e9 || tA[148] !== lC || tA[149] !== te
          ? ((tt = { queryKey: e9, enabled: lC, staleTime: 0, gcTime: 0, retry: !1, queryFn: te }),
            (tA[147] = e9),
            (tA[148] = lC),
            (tA[149] = te),
            (tA[150] = tt))
          : (tt = tA[150]))
      let lT = (0, m.I)(tt)
      tA[151] !== lT ||
      tA[152] !== lj ||
      tA[153] !== lx ||
      tA[154] !== nV ||
      tA[155] !== tU ||
      tA[156] !== tS ||
      tA[157] !== tM ||
      tA[158] !== nD
        ? ((tn = nD
            ? (0, l.jsx)(e$, {
                accounts: lj ? lT.data : null,
                disabled: lj && lT.isPending,
                onLogOut: () => {
                  if (lj && lT.isError) {
                    ;(lT.refetch(),
                      tM
                        .get(H.Id)
                        .danger(nV.formatMessage(nf), {
                          errorAnalytics: { toastId: "codex.profileDropdown.loadAccountsFailed" },
                        }))
                    return
                  }
                  if ((tS(), lx)) return lx.onLogOut()
                  ;(0, O.d1)("logOut", "profile_dropdown")
                },
                onLogOutAll: () => {
                  tU("/auth/logout", {
                    state: {
                      intent: "log-out-all-browser-accounts",
                      location: i.a4.ACCESS_LOGOUT_ACTION_LOCATION_PROFILE_DROP_DOWN,
                    },
                  })
                },
              })
            : null),
          (tA[151] = lT),
          (tA[152] = lj),
          (tA[153] = lx),
          (tA[154] = nV),
          (tA[155] = tU),
          (tA[156] = tS),
          (tA[157] = tM),
          (tA[158] = nD),
          (tA[159] = tn))
        : (tn = tA[159])
      let lS = tn
      tA[160] !== lp || tA[161] !== lm
        ? ((tl = function (e) {
            return lp && lp !== lm
              ? (0, l.jsx)("img", {
                  src: lp,
                  alt: "",
                  className: (0, f.A)("rounded-full", e.className),
                  onError: () => {
                    lf(lp)
                  },
                })
              : (0, l.jsx)(eu.A, { className: e.className })
          }),
          (tA[160] = lp),
          (tA[161] = lm),
          (tA[162] = tl))
        : (tl = tA[162])
      let lN = tl
      if (
        tA[163] !== lN ||
        tA[164] !== tZ ||
        tA[165] !== lp ||
        tA[166] !== lu ||
        tA[167] !== tk ||
        tA[168] !== tJ ||
        tA[169] !== t$ ||
        tA[170] !== tG ||
        tA[171] !== eF ||
        tA[172] !== t8 ||
        tA[173] !== tP ||
        tA[174] !== nz ||
        tA[175] !== nE ||
        tA[176] !== t7 ||
        tA[177] !== tz ||
        tA[178] !== lx ||
        tA[179] !== lg ||
        tA[180] !== nV ||
        tA[181] !== tK ||
        tA[182] !== t2 ||
        tA[183] !== tW ||
        tA[184] !== tU ||
        tA[185] !== tS ||
        tA[186] !== li ||
        tA[187] !== nC ||
        tA[188] !== tF ||
        tA[189] !== tQ ||
        tA[190] !== nU ||
        tA[191] !== nZ ||
        tA[192] !== nO ||
        tA[193] !== tI ||
        tA[194] !== lb ||
        tA[195] !== tH
      ) {
        let e
        if (((ti = []), (to = []), (tr = null), (ta = null), lx)) {
          if (tZ?.structure === "workspace" && lx.renderWorkspaceIdentity) {
            let e
            if (
              tA[201] !== tZ.name ||
              tA[202] !== lp ||
              tA[203] !== lu ||
              tA[204] !== tz ||
              tA[205] !== lx ||
              tA[206] !== nC
            ) {
              let t,
                n = tZ.name ?? ""
              ;(tA[208] !== lp || tA[209] !== n
                ? ((t = (0, l.jsx)(D.e, { alt: "", name: n, src: lp, size: "xs" })),
                  (tA[208] = lp),
                  (tA[209] = n),
                  (tA[210] = t))
                : (t = tA[210]),
                (e = lx.renderWorkspaceIdentity({ name: lu, avatar: t, plan: (0, ey._R)(nC), email: tz ?? null })),
                (tA[201] = tZ.name),
                (tA[202] = lp),
                (tA[203] = lu),
                (tA[204] = tz),
                (tA[205] = lx),
                (tA[206] = nC),
                (tA[207] = e))
            } else e = tA[207]
            ta = e
          }
        } else if (t7 && t8 && null != tI && null != tH) {
          let e,
            t = tI.profileIdentity?.displayName ?? tW ?? tz,
            n = tI.profileIdentity?.profileImageUrl ?? tF ?? null
          ;(tA[226] !== t || tA[227] !== n || tA[228] !== tH
            ? ((e = (0, l.jsx)(eV, { userId: tH, name: t, imageUrl: n }, tH)),
              (tA[226] = t),
              (tA[227] = n),
              (tA[228] = tH),
              (tA[229] = e))
            : (e = tA[229]),
            (ta = e))
        }
        if (t2) {
          let e
          if (tz) {
            let e, t, n
            tA[230] !== tz || tA[231] !== nV
              ? ((e = nV.formatMessage(
                  { id: "codex.profileDropdown.copyUserIdForEmail", defaultMessage: "Copy user ID for {email}" },
                  { email: tz },
                )),
                (tA[230] = tz),
                (tA[231] = nV),
                (tA[232] = e))
              : (e = tA[232])
            let a = null == tH
            ;(tA[233] !== lg
              ? ((t = (e) => {
                  ;(e.preventDefault(), lg())
                }),
                (tA[233] = lg),
                (tA[234] = t))
              : (t = tA[234]),
              tA[235] !== tz || tA[236] !== e || tA[237] !== a || tA[238] !== t
                ? ((n = (0, l.jsx)(
                    L.tJ,
                    {
                      leftIconAsset: c.$,
                      "aria-label": e,
                      className: "opacity-50",
                      disabled: a,
                      onSelect: t,
                      children: tz,
                    },
                    "email",
                  )),
                  (tA[235] = tz),
                  (tA[236] = e),
                  (tA[237] = a),
                  (tA[238] = t),
                  (tA[239] = n))
                : (n = tA[239]),
              ti.push(n))
          }
          if (null != ta) ti.push(ta)
          else if (!t$) {
            let e
            ;(tA[240] !== lN || tA[241] !== lu
              ? ((e = (0, l.jsx)(L.tJ, { LeftIcon: lN, disabled: !0, children: lu }, "account")),
                (tA[240] = lN),
                (tA[241] = lu),
                (tA[242] = e))
              : (e = tA[242]),
              ti.push(e))
          }
          let t = null
          if (tP && nO) {
            let e, n, a, o
            ;(tA[243] !== nz
              ? ((e = (0, l.jsx)(z.g, {
                  size: "secondary",
                  className: "opacity-75 group-focus:opacity-100 group-hover:opacity-100",
                  href: nz,
                })),
                (tA[243] = nz),
                (tA[244] = e))
              : (e = tA[244]),
              tA[245] !== nz || tA[246] !== nE || tA[247] !== tS || tA[248] !== li
                ? ((n = (e) => {
                    ;(tS(),
                      li({
                        currentPlan: nE,
                        event: e,
                        getPricingUrl: () => nz,
                        source: "profile_dropdown_upgrade_cta",
                      }))
                  }),
                  (tA[245] = nz),
                  (tA[246] = nE),
                  (tA[247] = tS),
                  (tA[248] = li),
                  (tA[249] = n))
                : (n = tA[249]),
              tA[250] !== nZ
                ? ((a = nZ
                    ? (0, l.jsx)(v.A, { ...B.eB.rejoinPlus })
                    : (0, l.jsx)(v.A, {
                        id: "codex.profileDropdown.getPlus",
                        defaultMessage: "Upgrade for higher limits",
                      })),
                  (tA[250] = nZ),
                  (tA[251] = a))
                : (a = tA[251]),
              tA[252] !== e || tA[253] !== n || tA[254] !== a
                ? ((o = (0, l.jsx)(
                    L.tJ,
                    { leftIconAsset: p.X, rightIcon: e, onClick: n, children: a },
                    "upgrade-account",
                  )),
                  (tA[252] = e),
                  (tA[253] = n),
                  (tA[254] = a),
                  (tA[255] = o))
                : (o = tA[255]),
              (t = o))
          }
          ;(tA[256] !== t
            ? ((e = (0, l.jsxs)(
                w.Fragment,
                { children: [null, (0, l.jsx)(l.Fragment, { children: t })] },
                "upgrade-account",
              )),
              (tA[256] = t),
              (tA[257] = e))
            : (e = tA[257]),
            (tr = e),
            ti.push(tr))
        }
        let t = null == tG ? void 0 : ng[tG]
        if (
          (tA[258] !== t
            ? ((e =
                null == t
                  ? null
                  : (0, l.jsx)(
                      L.tJ,
                      { leftIconAsset: c.$, disabled: !0, children: (0, l.jsx)(v.A, { ...t }) },
                      "auth",
                    )),
              (tA[258] = t),
              (tA[259] = e))
            : (e = tA[259]),
          null != (ts = e) && ti.push(ts),
          null != eF)
        ) {
          let e, t, n
          tA[260] !== eF || tA[261] !== lb
            ? ((e = () => lb("copilot" === eF)), (tA[260] = eF), (tA[261] = lb), (tA[262] = e))
            : (e = tA[262])
          let a = nx[eF]
          ;(tA[263] !== a ? ((t = (0, l.jsx)(v.A, { ...a })), (tA[263] = a), (tA[264] = t)) : (t = tA[264]),
            tA[265] !== e || tA[266] !== t
              ? ((n = (0, l.jsx)(L.tJ, { onClick: e, leftIconAsset: d.z, children: t }, "switch-auth")),
                (tA[265] = e),
                (tA[266] = t),
                (tA[267] = n))
              : (n = tA[267]),
            to.push(n))
        }
        if (nU) {
          let e, t, n
          ;(tA[268] !== tU || tA[269] !== tS
            ? ((e = () => {
                ;(tS(), tU("/login"))
              }),
              (tA[268] = tU),
              (tA[269] = tS),
              (tA[270] = e))
            : (e = tA[270]),
            tA[271] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(v.A, {
                  id: "codex.profileDropdown.signInWithOpenAI",
                  defaultMessage: "Sign in with ChatGPT",
                })),
                (tA[271] = t))
              : (t = tA[271]),
            tA[272] !== e
              ? ((n = (0, l.jsx)(L.tJ, { onClick: e, LeftIcon: ed.A, children: t }, "sign-in-openai")),
                (tA[272] = e),
                (tA[273] = n))
              : (n = tA[273]),
            to.push(n))
        }
        ;(ti.push(...to),
          (tA[163] = lN),
          (tA[164] = tZ),
          (tA[165] = lp),
          (tA[166] = lu),
          (tA[167] = tk),
          (tA[168] = tJ),
          (tA[169] = t$),
          (tA[170] = tG),
          (tA[171] = eF),
          (tA[172] = t8),
          (tA[173] = tP),
          (tA[174] = nz),
          (tA[175] = nE),
          (tA[176] = t7),
          (tA[177] = tz),
          (tA[178] = lx),
          (tA[179] = lg),
          (tA[180] = nV),
          (tA[181] = tK),
          (tA[182] = t2),
          (tA[183] = tW),
          (tA[184] = tU),
          (tA[185] = tS),
          (tA[186] = li),
          (tA[187] = nC),
          (tA[188] = tF),
          (tA[189] = tQ),
          (tA[190] = nU),
          (tA[191] = nZ),
          (tA[192] = nO),
          (tA[193] = tI),
          (tA[194] = lb),
          (tA[195] = tH),
          (tA[196] = ta),
          (tA[197] = to),
          (tA[198] = ts),
          (tA[199] = ti),
          (tA[200] = tr))
      } else ((ta = tA[196]), (to = tA[197]), (ts = tA[198]), (ti = tA[199]), (tr = tA[200]))
      tA[274] !== tZ ||
      tA[275] !== tL ||
      tA[276] !== lx ||
      tA[277] !== t1 ||
      tA[278] !== t0 ||
      tA[279] !== tS ||
      tA[280] !== tX ||
      tA[281] !== t5
        ? ((tc =
            !(lx && tZ?.account_user_role === "account-owner") &&
            (0, el.Ck)(tZ, {
              auth: tL,
              isRenderingOnClient: t1,
              isStatsigLoading: t0,
              statsigClient: tX,
              statsigWorkspaceId: t5,
            })
              ? (0, l.jsx)(nc, { account: tZ, onSelect: tS })
              : null),
          (tA[274] = tZ),
          (tA[275] = tL),
          (tA[276] = lx),
          (tA[277] = t1),
          (tA[278] = t0),
          (tA[279] = tS),
          (tA[280] = tX),
          (tA[281] = t5),
          (tA[282] = tc))
        : (tc = tA[282])
      let lM = tc
      tA[283] !== tP || tA[284] !== t2 || tA[285] !== tS || tA[286] !== ld || tA[287] !== lM
        ? ((td = null == lM && tP && t2 && null != ld ? (0, l.jsx)(nA, { context: ld, onSelect: tS }) : null),
          (tA[283] = tP),
          (tA[284] = t2),
          (tA[285] = tS),
          (tA[286] = ld),
          (tA[287] = lM),
          (tA[288] = td))
        : (td = tA[288])
      let lP = td,
        lO = tP
          ? (0, l.jsx)(l.Fragment, {
              children: (0, l.jsx)(K.M, {
                currentAccount: t$ ? void 0 : tZ,
                usage: tb,
                onAction: tS,
                fallback: (0, l.jsxs)(l.Fragment, {
                  children: [
                    ll && !lo
                      ? (0, l.jsx)(X.a, {
                          rateLimits: le,
                          activeLimitName: lt,
                          planType: nJ?.plan_type,
                          suppressUpsell: n9 || n5,
                          selectedModel: nB,
                          availableRateLimitResetCount: ln,
                          onRateLimitResetClick: lk,
                          onUsageSettingsClick: n9 ? lv : void 0,
                          layout: "compact",
                          showLearnMore: !n9,
                          onPlanUpgradeClick: (e, t) => {
                            ;(tS(),
                              li({
                                currentPlan: (0, G.m6)(nJ?.plan_type)?.pricePlan ?? null,
                                defaultTab: "personal",
                                event: e,
                                getPricingUrl: () => t,
                                source: "profile_dropdown_rate_limit_summary",
                              }))
                          },
                        })
                      : null,
                    ls || lo
                      ? (0, l.jsx)(L.tJ, {
                          leftIconAsset: h.n,
                          onClick: lo ? lv : lk,
                          rightIcon: lo
                            ? (0, l.jsx)("span", {
                                className: "whitespace-nowrap text-codex-description",
                                children: (0, l.jsx)(v.A, {
                                  id: "codex.profileDropdown.usageRemaining",
                                  defaultMessage: "{remainingPercent} left",
                                  values: { remainingPercent: (0, eS.U7)((0, eS.rU)(la?.used_percent ?? 0)) },
                                }),
                              })
                            : null,
                          children: (0, l.jsx)(v.A, { id: "codex.profileDropdown.usage", defaultMessage: "Usage" }),
                        })
                      : null,
                  ],
                }),
              }),
            })
          : null,
        lE = !ns && lc() && "quorum" !== nC,
        lU = lE && !nT
      tA[289] !== nI || tA[290] !== l_
        ? ((tu = nI ? (0, l.jsx)(eL, { onClick: (e) => void l_(e) }) : null),
          (tA[289] = nI),
          (tA[290] = l_),
          (tA[291] = tu))
        : (tu = tA[291])
      let lD = tu
      if (null != tI) {
        let e,
          t,
          n,
          a,
          o,
          s,
          i,
          r,
          c,
          d,
          u = tI.profileIdentity,
          p = u?.displayName,
          h = !ns && u?.isProfileAvailable === !0
        tA[292] !== nj?.userId || tA[293] !== u || tA[294] !== ns || tA[295] !== lh || tA[296] !== tH
          ? ((e =
              null == u || ns
                ? null
                : (0, l.jsx)(D.e, {
                    alt: "",
                    colorKey: tH ?? nj?.userId ?? void 0,
                    name: u.displayName,
                    size: "xs",
                    src: lh,
                  })),
            (tA[292] = nj?.userId),
            (tA[293] = u),
            (tA[294] = ns),
            (tA[295] = lh),
            (tA[296] = tH),
            (tA[297] = e))
          : (e = tA[297])
        let m = e,
          f = lE && t2,
          g = t2 && lr() ? (0, ey._R)(nC) : null
        ;(tA[298] !== to || tA[299] !== lx
          ? ((t = !lx && (0, l.jsxs)(l.Fragment, { children: [to, null] })),
            (tA[298] = to),
            (tA[299] = lx),
            (tA[300] = t))
          : (t = tA[300]),
          tA[301] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, l.jsx)(l.Fragment, { children: (0, l.jsx)(eW, {}) })), (tA[301] = n))
            : (n = tA[301]),
          tA[302] !== lP
            ? ((a = (0, l.jsx)(l.Fragment, { children: lP })), (tA[302] = lP), (tA[303] = a))
            : (a = tA[303]),
          tA[304] !== t || tA[305] !== a || tA[306] !== tr
            ? ((o = (0, l.jsxs)(l.Fragment, { children: [tr, t, n, a] })),
              (tA[304] = t),
              (tA[305] = a),
              (tA[306] = tr),
              (tA[307] = o))
            : (o = tA[307]))
        let x = p ?? null,
          w = ns ? null : ts,
          _ = h && t2 && null != tH ? lg : void 0,
          y = null == tG ? null : lS
        tA[308] !== lx ||
        tA[309] !== t2 ||
        tA[310] !== ns ||
        tA[311] !== tU ||
        tA[312] !== tS ||
        tA[313] !== tM ||
        tA[314] !== nH
          ? ((s =
              t2 && !ns
                ? () => {
                    if ((tS(), tM.set(I.Nb, !1), lx)) return lx.openPage("personalization")
                    tU("/settings/personalization", { state: nH })
                  }
                : void 0),
            (tA[308] = lx),
            (tA[309] = t2),
            (tA[310] = ns),
            (tA[311] = tU),
            (tA[312] = tS),
            (tA[313] = tM),
            (tA[314] = nH),
            (tA[315] = s))
          : (s = tA[315])
        let v = h && nL ? ly : void 0
        ;(tA[316] !== f || tA[317] !== lw
          ? ((i = f ? (e) => void lw(e) : void 0), (tA[316] = f), (tA[317] = lw), (tA[318] = i))
          : (i = tA[318]),
          tA[319] !== tT ? ((r = (0, l.jsx)(e2, { open: tT })), (tA[319] = tT), (tA[320] = r)) : (r = tA[320]),
          tA[321] !== tP || tA[322] !== tE || tA[323] !== tS || tA[324] !== tO
            ? ((c =
                tP && tO
                  ? () => {
                      ;(tS(), (0, ex.r)(ef.appServices?.avatarOverlay?.toggle({ open: !tE })))
                    }
                  : void 0),
              (tA[321] = tP),
              (tA[322] = tE),
              (tA[323] = tS),
              (tA[324] = tO),
              (tA[325] = c))
            : (c = tA[325]))
        let A = tN ? null : lO
        return (
          tA[326] !== m ||
          tA[327] !== ta ||
          tA[328] !== lD ||
          tA[329] !== lx ||
          tA[330] !== tE ||
          tA[331] !== tS ||
          tA[332] !== tT ||
          tA[333] !== lA ||
          tA[334] !== g ||
          tA[335] !== nq ||
          tA[336] !== nY ||
          tA[337] !== lU ||
          tA[338] !== o ||
          tA[339] !== x ||
          tA[340] !== w ||
          tA[341] !== _ ||
          tA[342] !== y ||
          tA[343] !== s ||
          tA[344] !== v ||
          tA[345] !== i ||
          tA[346] !== r ||
          tA[347] !== c ||
          tA[348] !== A ||
          tA[349] !== lM ||
          tA[350] !== nh
            ? ((d = (0, l.jsxs)(l.Fragment, {
                children: [
                  (0, l.jsx)(t9, {
                    embeddedMenu: lx,
                    accountIcon: m,
                    accountSwitcher: ta,
                    additionalItems: o,
                    analyticsItem: lD,
                    displayName: x,
                    showWorkspaceSettings: lU,
                    identityItems: w,
                    isOverlayOpen: tE,
                    onCloseMenu: tS,
                    onCopyUserId: _,
                    logoutItem: y,
                    onOpenPersonalization: s,
                    onOpenProfile: v,
                    onOpenSettings: lA,
                    onOpenWorkspaceSettings: i,
                    profileMenuOpen: tT,
                    profileTrailing: r,
                    personalPlanLabel: g,
                    onTogglePet: c,
                    petShortcut: nq,
                    settingsShortcut: nY,
                    usageItems: A,
                    workspaceInviteItem: lM,
                    workspaceSettingsTrailing: nh,
                  }),
                  null,
                ],
              })),
              (tA[326] = m),
              (tA[327] = ta),
              (tA[328] = lD),
              (tA[329] = lx),
              (tA[330] = tE),
              (tA[331] = tS),
              (tA[332] = tT),
              (tA[333] = lA),
              (tA[334] = g),
              (tA[335] = nq),
              (tA[336] = nY),
              (tA[337] = lU),
              (tA[338] = o),
              (tA[339] = x),
              (tA[340] = w),
              (tA[341] = _),
              (tA[342] = y),
              (tA[343] = s),
              (tA[344] = v),
              (tA[345] = i),
              (tA[346] = r),
              (tA[347] = c),
              (tA[348] = A),
              (tA[349] = lM),
              (tA[350] = nh),
              (tA[351] = d))
            : (d = tA[351]),
          d
        )
      }
      ;(tA[352] !== ti.length
        ? ((tp = ti.length > 0 && (0, l.jsx)(L.ms.Separator, {})), (tA[352] = ti.length), (tA[353] = tp))
        : (tp = tA[353]),
        tA[354] === Symbol.for("react.memo_cache_sentinel")
          ? ((th = (0, l.jsx)(eW, {})), (tA[354] = th))
          : (th = tA[354]),
        tA[355] !== nL || tA[356] !== tT || tA[357] !== ly
          ? ((tm = nL && (0, l.jsx)(nt, { open: tT, onClick: ly, rightIcon: (0, l.jsx)(e2, { open: tT }) })),
            (tA[355] = nL),
            (tA[356] = tT),
            (tA[357] = ly),
            (tA[358] = tm))
          : (tm = tA[358]),
        tA[359] !== lA || tA[360] !== nY
          ? ((tf = (0, l.jsx)(nn, { keyboardShortcut: nY, onClick: lA })),
            (tA[359] = lA),
            (tA[360] = nY),
            (tA[361] = tf))
          : (tf = tA[361]),
        tA[362] !== tm || tA[363] !== tf
          ? ((tg = (0, l.jsxs)(l.Fragment, { children: [th, tm, tf] })), (tA[362] = tm), (tA[363] = tf), (tA[364] = tg))
          : (tg = tA[364]),
        tA[365] !== t2 || tA[366] !== lw || tA[367] !== lU || tA[368] !== nh
          ? ((tx = t2 && lU ? (0, l.jsx)(nl, { onClick: (e) => void lw(e), rightIcon: nh }) : null),
            (tA[365] = t2),
            (tA[366] = lw),
            (tA[367] = lU),
            (tA[368] = nh),
            (tA[369] = tx))
          : (tx = tA[369]),
        tA[370] !== lP
          ? ((tw = (0, l.jsx)(l.Fragment, { children: lP })), (tA[370] = lP), (tA[371] = tw))
          : (tw = tA[371]),
        tA[372] !== tN || tA[373] !== ll
          ? ((t_ = ll && !tN ? (0, l.jsx)(L.ms.Separator, {}) : null), (tA[372] = tN), (tA[373] = ll), (tA[374] = t_))
          : (t_ = tA[374]),
        tA[375] !== t_
          ? ((ty = (0, l.jsx)(l.Fragment, { children: t_ })), (tA[375] = t_), (tA[376] = ty))
          : (ty = tA[376]))
      let lL = !tN && lO
      return (
        tA[377] !== lD ||
        tA[378] !== ti ||
        tA[379] !== lS ||
        tA[380] !== tp ||
        tA[381] !== tg ||
        tA[382] !== tx ||
        tA[383] !== tw ||
        tA[384] !== ty ||
        tA[385] !== lL ||
        tA[386] !== lM
          ? ((tv = (0, l.jsxs)("div", {
              className: "flex w-full min-w-0 flex-col gap-0",
              children: [ti, tp, tg, null, lM, tx, lD, null, null, tw, ty, lL, lS],
            })),
            (tA[377] = lD),
            (tA[378] = ti),
            (tA[379] = lS),
            (tA[380] = tp),
            (tA[381] = tg),
            (tA[382] = tx),
            (tA[383] = tw),
            (tA[384] = ty),
            (tA[385] = lL),
            (tA[386] = lM),
            (tA[387] = tv))
          : (tv = tA[387]),
        tv
      )
    }
    function n_() {
      return null
    }
    function ny(e) {
      return null != e.chatGptDesktopAuthOrigin
    }
    function nv(e) {
      return !!e.snapshot?.primary?.windowDurationMins || !!e.snapshot?.secondary?.windowDurationMins
    }
    function nA(e) {
      let t,
        n,
        o,
        s,
        i,
        r,
        c = (0, a.c)(22),
        { context: d, onSelect: p } = e,
        h = (0, g.gh)(ew.u),
        m = (0, y.A)(),
        { accountId: f, userId: x } = (0, C.As)()
      c[0] !== f || c[1] !== d || c[2] !== m.locale || c[3] !== x
        ? ((t = { accountId: f, context: d, locale: m.locale, userId: x }),
          (c[0] = f),
          (c[1] = d),
          (c[2] = m.locale),
          (c[3] = x),
          (c[4] = t))
        : (t = c[4])
      let _ = t
      c[5] === Symbol.for("react.memo_cache_sentinel") ? ((n = { enabled: !1 }), (c[5] = n)) : (n = c[5])
      let { data: A } = (0, g._U)(en.o0, _, n),
        { data: k, isError: I } = (0, g._U)(en.YK, _),
        b = I || k?.should_show !== !0 ? null : k
      c[6] !== b || c[7] !== k || c[8] !== I || c[9] !== A?.should_show
        ? ((o = () => null != b || (!I && null == k && A?.should_show === !0)),
          (c[6] = b),
          (c[7] = k),
          (c[8] = I),
          (c[9] = A?.should_show),
          (c[10] = o))
        : (o = c[10])
      let [j] = (0, w.useState)(o)
      if (!j) return null
      let T = "codex_referral_consumer" === d.programId,
        S = null == b
      return (
        c[11] !== b || c[12] !== d || c[13] !== p || c[14] !== h
          ? ((s = () => {
              null != b && (p(), (0, F.qf)(h, et.E, { context: d, eligibility: b }))
            }),
            (c[11] = b),
            (c[12] = d),
            (c[13] = p),
            (c[14] = h),
            (c[15] = s))
          : (s = c[15]),
        c[16] !== T
          ? ((i = T
              ? (0, l.jsx)(v.A, { id: "codex.profileDropdown.inviteFriend", defaultMessage: "Invite a friend" })
              : (0, l.jsx)(v.A, { id: "codex.profileDropdown.inviteCoworker", defaultMessage: "Invite a coworker" })),
            (c[16] = T),
            (c[17] = i))
          : (i = c[17]),
        c[18] !== S || c[19] !== s || c[20] !== i
          ? ((r = (0, l.jsx)(L.tJ, { disabled: S, leftIconAsset: u.S, onClick: s, children: i })),
            (c[18] = S),
            (c[19] = s),
            (c[20] = i),
            (c[21] = r))
          : (r = c[21]),
        r
      )
    }
    ;((0, W._)(s.ac), (0, W._)(o.Bh, { errorFallback: ({ children: e }) => e }))
  },
  r7VZ(e, t, n) {
    n.d(t, { l: () => u })
    var l = n("alUj"),
      a = n("niyd"),
      o = n("xvF4")
    let s = (0, o.a)({
        name: "diamond-sparkle-fill-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 0.507324, y: 1.916992, width: 14.984863, height: 12.557617 },
          visualBounds: { x: 0.507324, y: 1.916992, width: 14.984863, height: 12.557617 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 0.507324, y: 1.916992, width: 14.984863, height: 12.557617 },
          center: { x: 7.999756, y: 8.195801 },
          insets: { top: 1.916992, right: 0.507813, bottom: 1.525391, left: 0.507324 },
          anchors: {
            frame: { x: 8, y: 8 },
            ink: { x: 7.999756, y: 8.195801 },
            foreground: { x: 7.999756, y: 8.195801 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M10.475 1.9125c0.525 0 1.0375 0.2 1.4125 0.5625l2.9375 2.7c0.8625 0.8 0.9 2.1625 0.0625 3l-5.8875 5.8875c-0.55 0.55-1.45 0.55-2 0l-5.8875-5.8875c-0.8375-0.8375-0.8-2.2 0.0625-3l2.9375-2.7c0.375-0.3625 0.8875-0.5625 1.4125-0.5625h4.95zM6.325 4.4125c-0.15 0-0.2875 0.125-0.3125 0.275-0.1125 1-0.675 1.55-1.6625 1.6625-0.15 0.025-0.275 0.1625-0.275 0.3125 0 0.1625 0.125 0.3 0.275 0.3125 0.975 0.1125 1.575 0.675 1.6625 1.6625 0.0125 0.1625 0.15 0.2875 0.3125 0.2875 0.1625 0 0.3-0.125 0.3125-0.2875 0.0875-0.975 0.6875-1.575 1.6625-1.65 0.1625-0.025 0.2875-0.15 0.2875-0.3125 0-0.175-0.125-0.3-0.2875-0.325-0.9875-0.0875-1.55-0.675-1.6625-1.6625-0.0125-0.15-0.15-0.275-0.3125-0.275z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      i = (0, o.a)({
        name: "diamond-sparkle-fill-regular-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 1.265137, y: 4.083984, width: 29.469971, height: 24.614258 },
          visualBounds: { x: 1.265137, y: 4.083984, width: 29.469971, height: 24.614258 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.265137, y: 4.083984, width: 29.469971, height: 24.614258 },
          center: { x: 16.000123, y: 16.391113 },
          insets: { top: 4.083984, right: 1.264892, bottom: 3.301758, left: 1.265137 },
          anchors: {
            frame: { x: 16, y: 16 },
            ink: { x: 16.000123, y: 16.391113 },
            foreground: { x: 16.000123, y: 16.391113 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M20.95 4.075c1 0 1.95 0.375 2.675 1.05l5.85 5.4c1.625 1.525 1.675 4.075 0.125 5.65l-11.775 11.775c-1 1-2.65 1-3.65 0l-11.775-11.775c-1.55-1.575-1.5-4.125 0.125-5.65l5.85-5.4c0.725-0.675 1.675-1.05 2.675-1.05h9.9zM12.65 8.825c-0.3 0-0.575 0.25-0.625 0.55-0.225 2-1.35 3.1-3.325 3.325-0.3 0.05-0.55 0.325-0.55 0.625 0 0.325 0.25 0.6 0.55 0.625 1.95 0.225 3.15 1.35 3.325 3.325 0.025 0.325 0.3 0.575 0.625 0.575 0.325 0 0.6-0.25 0.625-0.575 0.175-1.95 1.375-3.15 3.325-3.3 0.325-0.05 0.575-0.3 0.575-0.625 0-0.35-0.25-0.6-0.575-0.65-1.975-0.175-3.1-1.35-3.325-3.325-0.025-0.3-0.3-0.55-0.625-0.55z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var r = n("on57"),
      c = n("HOLv")
    let d = new Map([
      ["response", "size-5"],
      ["sm", "size-6"],
      ["picker", "size-12"],
    ])
    function u(e) {
      let t,
        n,
        o,
        u = (0, a.c)(7),
        { size: p } = e
      u[0] !== p
        ? ((t = (0, r.A)(
            "flex shrink-0 items-center justify-center rounded-full bg-purple text-avatar-foreground",
            d.get(p),
          )),
          (u[0] = p),
          (u[1] = t))
        : (t = u[1])
      let h = "picker" === p ? i : s
      return (
        u[2] !== h ? ((n = (0, l.jsx)(c.I, { asset: h })), (u[2] = h), (u[3] = n)) : (n = u[3]),
        u[4] !== t || u[5] !== n
          ? ((o = (0, l.jsx)("span", { className: t, children: n })), (u[4] = t), (u[5] = n), (u[6] = o))
          : (o = u[6]),
        o
      )
    }
  },
  jvxw(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      o = n("on57"),
      s = n("VsZQ"),
      i = n("DcH0"),
      r = n("sDfK")
    function c(e) {
      let t,
        n,
        o = (0, a.c)(8),
        { animate: r, children: c, className: d, style: u } = e,
        p = (0, s.A)()
      return (
        o[0] !== p
          ? ((t = p.formatMessage({ id: "codex.visualization.loading", defaultMessage: "Loading visualization" })),
            (o[0] = p),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== r || o[3] !== c || o[4] !== d || o[5] !== u || o[6] !== t
          ? ((n = (0, l.jsx)(i._, {
              role: "status",
              "aria-label": t,
              className: d,
              animate: r,
              style: u,
              children: c,
            })),
            (o[2] = r),
            (o[3] = c),
            (o[4] = d),
            (o[5] = u),
            (o[6] = t),
            (o[7] = n))
          : (n = o[7]),
        n
      )
    }
    n.d(
      t,
      {},
      {
        EM: function (e) {
          let t,
            n,
            s,
            i,
            d,
            u = (0, a.c)(15),
            { height: p, isWide: h, variant: m } = e,
            f = void 0 === p ? 240 : p,
            g = void 0 !== h && h,
            x = void 0 === m ? "inline" : m,
            w = g && r.A.VisualizationWideBlock
          u[0] !== w ? ((t = (0, o.A)(r.A.VisualizationBlock, w)), (u[0] = w), (u[1] = t)) : (t = u[1])
          let _ = g ? "true" : void 0,
            y = g ? "visualization" : void 0,
            v = "inline" === x,
            A = "inline" === x && "rounded-lg border border-subtle"
          return (
            u[2] !== A ? ((n = (0, o.A)("w-full", A)), (u[2] = A), (u[3] = n)) : (n = u[3]),
            u[4] !== f ? ((s = { height: f }), (u[4] = f), (u[5] = s)) : (s = u[5]),
            u[6] !== n || u[7] !== s || u[8] !== v
              ? ((i = (0, l.jsx)(c, { animate: v, className: n, style: s })),
                (u[6] = n),
                (u[7] = s),
                (u[8] = v),
                (u[9] = i))
              : (i = u[9]),
            u[10] !== i || u[11] !== t || u[12] !== _ || u[13] !== y
              ? ((d = (0, l.jsx)("div", {
                  className: t,
                  "data-wide-markdown-block": _,
                  "data-wide-markdown-block-kind": y,
                  children: i,
                })),
                (u[10] = i),
                (u[11] = t),
                (u[12] = _),
                (u[13] = y),
                (u[14] = d))
              : (d = u[14]),
            d
          )
        },
        iJ: c,
        ql: function (e) {
          let t,
            n,
            s = (0, a.c)(7),
            { fallback: i, variant: r } = e
          if (null != i) {
            let e
            return (
              s[0] !== i
                ? ((e = (0, l.jsx)("div", { className: "absolute inset-0 z-10", children: i })), (s[0] = i), (s[1] = e))
                : (e = s[1]),
              e
            )
          }
          let d = "inline" === r,
            u = "live" === r ? "inset-0" : "inset-[var(--visualize-paint-gutter)] rounded-lg border border-subtle"
          return (
            s[2] !== u ? ((t = (0, o.A)("absolute z-10", u)), (s[2] = u), (s[3] = t)) : (t = s[3]),
            s[4] !== d || s[5] !== t
              ? ((n = (0, l.jsx)(c, { animate: d, className: t })), (s[4] = d), (s[5] = t), (s[6] = n))
              : (n = s[6]),
            n
          )
        },
      },
    )
  },
  ONXT(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      o = n("AApV"),
      s = n("Uokk"),
      i = n("JIuM"),
      r = n("LhhH"),
      c = n("ygO2"),
      d = n("fUne"),
      u = n("mUDD"),
      p = n("bVeK"),
      h = n("v0Gf"),
      m = n("V7Gd"),
      f = n("pPxA"),
      g = n("hZax")
    function x(e) {
      return e.preventDefault()
    }
    function w(e) {
      let t,
        n = (0, a.c)(3),
        { name: o, url: s } = e,
        c = (0, i.Dv)(s),
        d = o ?? null
      return (
        n[0] !== c || n[1] !== d
          ? ((t = (0, l.jsx)(r.e, { alt: "", name: d, src: c, size: "lg" })), (n[0] = c), (n[1] = d), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function _(e) {
      let t,
        n,
        i,
        r,
        d,
        m,
        g,
        x,
        w,
        _,
        v,
        A = (0, a.c)(31),
        { policyText: k, error: I, action: b, acknowledgeRef: j } = e,
        [C, T] = (0, o.useState)(!1),
        [S, N] = (0, o.useState)(!1),
        M = (0, o.useId)(),
        P = (0, o.useRef)(null),
        O = (0, o.useRef)(null),
        E = C ? "none" : "mask"
      A[0] !== j || A[1] !== C
        ? ((t = (e) => {
            C || (e || document.activeElement !== O.current || j.current?.focus(), N(e))
          }),
          (A[0] = j),
          (A[1] = C),
          (A[2] = t))
        : (t = A[2])
      let U = C ? "min-h-0 flex-1 overflow-y-auto" : "max-h-40 overflow-hidden"
      return (
        A[3] !== S
          ? ((n = () => {
              S && T(!0)
            }),
            (A[3] = S),
            (A[4] = n))
          : (n = A[4]),
        A[5] !== M || A[6] !== n
          ? ((i = { id: M, ref: P, onFocusCapture: n }), (A[5] = M), (A[6] = n), (A[7] = i))
          : (i = A[7]),
        A[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = { a: y }), (d = { kind: "inherit" }), (A[8] = r), (A[9] = d))
          : ((r = A[8]), (d = A[9])),
        A[10] !== k
          ? ((m = (0, l.jsx)(f.o, {
              components: r,
              textStyle: d,
              className: "[--markdown-font-size:var(--text-document)]! [--markdown-line-height:22px]!",
              children: k,
            })),
            (A[10] = k),
            (A[11] = m))
          : (m = A[11]),
        A[12] !== E || A[13] !== t || A[14] !== U || A[15] !== i || A[16] !== m
          ? ((g = (0, l.jsx)(u.OO, {
              spacing: "large",
              className: "min-h-0 flex-1",
              children: (0, l.jsx)(h.Q, {
                className: "relative flex min-h-0 flex-1 flex-col",
                fade: E,
                onOverflowChange: t,
                scrollClassName: U,
                scrollProps: i,
                children: m,
              }),
            })),
            (A[12] = E),
            (A[13] = t),
            (A[14] = U),
            (A[15] = i),
            (A[16] = m),
            (A[17] = g))
          : (g = A[17]),
        A[18] !== I
          ? ((x = null != I ? (0, l.jsx)(u.OO, { children: I }) : null), (A[18] = I), (A[19] = x))
          : (x = A[19]),
        A[20] !== M || A[21] !== C || A[22] !== S
          ? ((w = S
              ? (0, l.jsxs)(c.$, {
                  ref: O,
                  className: "me-auto",
                  size: "takeoverHeroAction",
                  color: "ghostSecondary",
                  type: "button",
                  "aria-controls": M,
                  "aria-expanded": C,
                  onClick: () => {
                    ;(null != P.current && (P.current.scrollTop = 0), T(!C))
                  },
                  children: [
                    (0, l.jsx)(p.HIf, { className: C ? "size-4 rotate-180" : "size-4", "aria-hidden": !0 }),
                    C
                      ? (0, l.jsx)(s.A, { id: "workspacePolicy.showLess", defaultMessage: "Show less" })
                      : (0, l.jsx)(s.A, { id: "workspacePolicy.showMore", defaultMessage: "Show more" }),
                  ],
                })
              : null),
            (A[20] = M),
            (A[21] = C),
            (A[22] = S),
            (A[23] = w))
          : (w = A[23]),
        A[24] !== b || A[25] !== w
          ? ((_ = (0, l.jsx)(u.OO, {
              spacing: "large",
              children: (0, l.jsxs)(u.Es, { expandSingleButton: !1, children: [w, b] }),
            })),
            (A[24] = b),
            (A[25] = w),
            (A[26] = _))
          : (_ = A[26]),
        A[27] !== x || A[28] !== _ || A[29] !== g
          ? ((v = (0, l.jsxs)(l.Fragment, { children: [g, x, _] })), (A[27] = x), (A[28] = _), (A[29] = g), (A[30] = v))
          : (v = A[30]),
        v
      )
    }
    function y(e) {
      let t,
        n = (0, a.c)(3),
        { children: o, href: s } = e
      return (
        n[0] !== o || n[1] !== s
          ? ((t = (0, l.jsx)(m.t, { href: s, openTarget: "external-browser", children: o })),
            (n[0] = o),
            (n[1] = s),
            (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    n.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            n,
            i,
            r,
            p,
            h,
            m,
            v,
            A,
            k,
            I,
            b,
            j = (0, a.c)(37),
            { workspaceName: C, workspaceLogoUrl: T, policyText: S, pending: N, error: M, onAcknowledge: P } = e,
            O = void 0 !== N && N,
            E = void 0 !== M && M,
            U = (0, o.useRef)(null),
            D = (0, g.Zj)("2469870962")
          j[0] !== E
            ? ((t = E
                ? (0, l.jsx)("p", {
                    role: "alert",
                    children: (0, l.jsx)(s.A, {
                      id: "workspacePolicy.error",
                      defaultMessage: "Couldn\u2019t complete the workspace policy acknowledgment. Please try again.",
                    }),
                  })
                : null),
              (j[0] = E),
              (j[1] = t))
            : (t = j[1])
          let L = t,
            R = D ? "takeoverHeroAction" : "default"
          ;(j[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, l.jsx)(s.A, { id: "workspacePolicy.acknowledge", defaultMessage: "Acknowledge" })), (j[2] = n))
            : (n = j[2]),
            j[3] !== O || j[4] !== D || j[5] !== R
              ? ((i = (0, l.jsx)(c.$, {
                  ref: U,
                  size: R,
                  autoFocus: D,
                  disabled: O,
                  loading: O,
                  type: "submit",
                  children: n,
                })),
                (j[3] = O),
                (j[4] = D),
                (j[5] = R),
                (j[6] = i))
              : (i = j[6]))
          let z = i,
            W = D ? "wide" : "xxxwideTall"
          j[7] === Symbol.for("react.memo_cache_sentinel") ? ((r = { onEscapeKeyDown: x }), (j[7] = r)) : (r = j[7])
          let F = D ? "scrollable" : "full"
          j[8] !== P || j[9] !== O
            ? ((p = (e) => {
                ;(e.preventDefault(), O || P())
              }),
              (j[8] = P),
              (j[9] = O),
              (j[10] = p))
            : (p = j[10])
          let H = D ? "gap-3" : void 0
          j[11] !== D || j[12] !== T || j[13] !== C
            ? ((h = D ? (0, l.jsx)(w, { name: C, url: T }) : null), (j[11] = D), (j[12] = T), (j[13] = C), (j[14] = h))
            : (h = j[14])
          let G = D ? "text-heading-sm leading-[26px] font-semibold sm:text-heading-md sm:leading-7" : void 0
          return (
            j[15] !== C
              ? ((m =
                  null != C
                    ? (0, l.jsx)(s.A, {
                        id: "workspacePolicy.welcome",
                        defaultMessage: "Welcome to the {workspaceName} workspace",
                        values: { workspaceName: C },
                      })
                    : (0, l.jsx)(s.A, { id: "workspacePolicy.title", defaultMessage: "Workspace policy" })),
                (j[15] = C),
                (j[16] = m))
              : (m = j[16]),
            j[17] !== G || j[18] !== m
              ? ((v = (0, l.jsx)(u.c7, {
                  className: "select-none",
                  title: (0, l.jsx)(d.L3, { className: G, children: m }),
                })),
                (j[17] = G),
                (j[18] = m),
                (j[19] = v))
              : (v = j[19]),
            j[20] !== H || j[21] !== h || j[22] !== v
              ? ((A = (0, l.jsxs)(u.OO, { className: H, children: [h, v] })),
                (j[20] = H),
                (j[21] = h),
                (j[22] = v),
                (j[23] = A))
              : (A = j[23]),
            j[24] !== z || j[25] !== S || j[26] !== D || j[27] !== L
              ? ((k = D
                  ? (0, l.jsx)(_, { policyText: S, error: L, action: z, acknowledgeRef: U }, S)
                  : (0, l.jsxs)(l.Fragment, {
                      children: [
                        (0, l.jsxs)(u.OO, {
                          className: "min-h-0 flex-1 overflow-y-auto",
                          children: [
                            (0, l.jsx)(f.o, { components: { a: y }, textStyle: { kind: "small" }, children: S }),
                            L,
                          ],
                        }),
                        (0, l.jsx)(u.OO, { children: (0, l.jsx)(u.Es, { expandSingleButton: !1, children: z }) }),
                      ],
                    })),
                (j[24] = z),
                (j[25] = S),
                (j[26] = D),
                (j[27] = L),
                (j[28] = k))
              : (k = j[28]),
            j[29] !== p || j[30] !== A || j[31] !== k || j[32] !== F
              ? ((I = (0, l.jsxs)(u.R4, { as: "form", size: F, onSubmit: p, children: [A, k] })),
                (j[29] = p),
                (j[30] = A),
                (j[31] = k),
                (j[32] = F),
                (j[33] = I))
              : (I = j[33]),
            j[34] !== I || j[35] !== W
              ? ((b = (0, l.jsx)(d.lG, {
                  open: !0,
                  shouldIgnoreClickOutside: !0,
                  showDialogClose: !1,
                  size: W,
                  contentProps: r,
                  children: I,
                })),
                (j[34] = I),
                (j[35] = W),
                (j[36] = b))
              : (b = j[36]),
            b
          )
        },
      },
    )
  },
  StaQ(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      o = n("fo2r"),
      s = n("AApV"),
      i = n("SPnB"),
      r = n("OAko"),
      c = n("OWtl"),
      d = n("ONXT"),
      u = n("CsbC")
    n.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            n,
            p,
            h,
            m,
            f = (0, a.c)(17),
            { identity: g, policyText: x, onClose: w } = e,
            _ = (0, o.gh)(c.u),
            y = (0, o.Ul)(i.chatGptAuthenticatedAccountId$),
            v = (0, o.Ul)(i.chatGptAuthenticatedUserId$)
          f[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (f[0] = t)) : (t = f[0])
          let { data: A } = (0, r.YL)(void 0, t),
            { isPending: k, isError: I } = (0, o._U)(u.CF, g),
            b = y === g.accountId && v === g.userId
          if (
            (f[1] !== b || f[2] !== w
              ? ((n = () => {
                  b || w()
                }),
                (p = [b, w]),
                (f[1] = b),
                (f[2] = w),
                (f[3] = n),
                (f[4] = p))
              : ((n = f[3]), (p = f[4])),
            (0, s.useEffect)(n, p),
            !b)
          )
            return null
          let j = A?.id === g.accountId ? A.name : void 0,
            C = A?.id === g.accountId ? A.profile_picture_url : void 0
          return (
            f[5] !== g || f[6] !== w || f[7] !== x || f[8] !== _
              ? ((h = () => {
                  let e = _.get(u.CF, g)
                  e.isPending ||
                    e.mutate(x, {
                      onSuccess: () => {
                        _.get(i.chatGptAuthenticatedAccountId$) === g.accountId &&
                          _.get(i.chatGptAuthenticatedUserId$) === g.userId &&
                          w()
                      },
                    })
                }),
                (f[5] = g),
                (f[6] = w),
                (f[7] = x),
                (f[8] = _),
                (f[9] = h))
              : (h = f[9]),
            f[10] !== I || f[11] !== k || f[12] !== x || f[13] !== j || f[14] !== C || f[15] !== h
              ? ((m = (0, l.jsx)(d.Q, {
                  workspaceName: j,
                  workspaceLogoUrl: C,
                  policyText: x,
                  pending: k,
                  error: I,
                  onAcknowledge: h,
                })),
                (f[10] = I),
                (f[11] = k),
                (f[12] = x),
                (f[13] = j),
                (f[14] = C),
                (f[15] = h),
                (f[16] = m))
              : (m = f[16]),
            m
          )
        },
      },
    )
  },
  iAmw(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "circle-person-light-16",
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
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 4.1375c1.4 0 2.525 1.1375 2.525 2.525 0 1.4-1.125 2.525-2.525 2.525-1.4 0-2.525-1.125-2.525-2.525 0-1.3875 1.125-2.525 2.525-2.525zM8 5.1875c-0.8125 0-1.475 0.6625-1.475 1.475 0 0.825 0.6625 1.475 1.475 1.475 0.8125 0 1.475-0.65 1.475-1.475 0-0.8125-0.6625-1.475-1.475-1.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 11.1875c-1.175 0-2.2125 0.5875-2.85 1.4875 0.8375 0.5125 1.8125 0.8 2.85 0.8 1.0375 0 2.0125-0.2875 2.85-0.8-0.6375-0.9-1.675-1.4875-2.85-1.4875zM8 2.525c-3.025 0-5.475 2.45-5.475 5.475 0 1.6 0.6875 3.05 1.7875 4.05 0.825-1.15 2.1625-1.9125 3.6875-1.9125 1.525 0 2.8625 0.7625 3.6875 1.9125 1.1-1 1.7875-2.45 1.7875-4.05 0-3.025-2.45-5.475-5.475-5.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { $: l })
  },
  e2eO(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "exclamation-mark-triangle-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
        visualBounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
        center: { x: 10.000123, y: 9.931884 },
        insets: { top: 2.531738, right: 1.469726, bottom: 2.667969, left: 1.469971 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000123, y: 9.931884 },
          foreground: { x: 10.000123, y: 9.931884 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.10938 12.5625c0.51562 0.04688 0.92187 0.48438 0.92187 1.01563 0 0.57812-0.46875 1.03125-1.03125 1.03125-0.53125 0-0.96875-0.40625-1.03125-0.92188l0-0.10937 0-0.09375c0.0625-0.53125 0.5-0.92188 1.03125-0.92188l0.10938 0z" fill="currentColor"/> <path d="M10 7.25c0.375 0 0.67188 0.29688 0.67188 0.67188v2.70312c0 0.375-0.29688 0.67188-0.67188 0.67188-0.35937 0-0.67187-0.29688-0.67187-0.67188v-2.70312c0-0.375 0.3125-0.67188 0.67187-0.67188z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M8.01563 3.64063c0.90625-1.48438 3.0625-1.48438 3.96875 0l6.20312 10.14062c0.95313 1.5625-0.17187 3.54688-2 3.54688h-12.375c-1.82812 0-2.95312-1.98438-2-3.54688l6.20313-10.14062zM10.85938 4.34375c-0.39063-0.64062-1.32813-0.64062-1.71875 0l-6.1875 10.14063c-0.40625 0.65625 0.0625 1.51562 0.85937 1.51562h12.375c0.79688 0 1.26563-0.85937 0.85938-1.51562l-6.1875-10.14063z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { X: l })
  },
  TBs8(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "help-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        visualBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        center: { x: 10, y: 10 },
        insets: { top: 1.834961, right: 1.834961, bottom: 1.834961, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 1.82813c2.01563 0 3.85938 0.73437 5.28125 1.95312l0.29688-0.29687c0.25-0.25 0.67187-0.25 0.9375 0 0.25 0.26562 0.25 0.6875 0 0.9375l-0.29688 0.29687c1.21875 1.42188 1.95313 3.26563 1.95313 5.28125 0 2.01563-0.73438 3.85938-1.95313 5.28125l0.29688 0.29688c0.25 0.25 0.25 0.67187 0 0.9375-0.26563 0.25-0.6875 0.25-0.9375 0l-0.29688-0.29688c-1.42187 1.21875-3.26562 1.95313-5.28125 1.95313-2.01562 0-3.85937-0.73438-5.28125-1.95313l-0.29687 0.29688c-0.25 0.25-0.67188 0.25-0.9375 0-0.25-0.26563-0.25-0.6875 0-0.9375l0.29687-0.29688c-1.21875-1.42187-1.95312-3.26562-1.95312-5.28125 0-2.01562 0.73437-3.85937 1.95312-5.28125l-0.29687-0.29687c-0.25-0.25-0.25-0.67188 0-0.9375 0.26562-0.25 0.6875-0.25 0.9375 0l0.29687 0.29687c1.42188-1.21875 3.26563-1.95312 5.28125-1.95312zM5.65625 15.28125c1.1875 0.96875 2.70313 1.54688 4.34375 1.54688 1.64063 0 3.15625-0.57813 4.34375-1.54688l-2.03125-2.03125c-0.65625 0.46875-1.45312 0.75-2.3125 0.75-0.85937 0-1.65625-0.28125-2.3125-0.75l-2.03125 2.03125zM13.25 7.6875c0.46875 0.65625 0.75 1.45313 0.75 2.3125 0 0.85938-0.28125 1.65625-0.75 2.3125l2.03125 2.03125c0.96875-1.1875 1.54688-2.70312 1.54688-4.34375 0-1.64062-0.57813-3.15625-1.54688-4.34375l-2.03125 2.03125zM4.71875 5.65625c-0.96875 1.1875-1.54687 2.70313-1.54687 4.34375 0 1.64063 0.57812 3.15625 1.54687 4.34375l2.03125-2.03125c-0.46875-0.65625-0.75-1.45312-0.75-2.3125 0-0.85937 0.28125-1.65625 0.75-2.3125l-2.03125-2.03125zM10 7.32813c-1.46875 0-2.67187 1.20312-2.67187 2.67187 0 1.46875 1.20312 2.67188 2.67187 2.67188 1.46875 0 2.67188-1.20313 2.67188-2.67188 0-1.46875-1.20313-2.67187-2.67188-2.67187zM10 3.17188c-1.64062 0-3.15625 0.57812-4.34375 1.54687l2.03125 2.03125c0.65625-0.46875 1.45313-0.75 2.3125-0.75 0.85938 0 1.65625 0.28125 2.3125 0.75l2.03125-2.03125c-1.1875-0.96875-2.70312-1.54687-4.34375-1.54687z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { I: l })
  },
  T2e4(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "paper-plane-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.303711, y: 1.51416, width: 13.313477, height: 13.247559 },
        visualBounds: { x: 1.303711, y: 1.51416, width: 13.313477, height: 13.247559 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.303711, y: 1.51416, width: 13.313477, height: 13.247559 },
        center: { x: 7.96045, y: 8.13794 },
        insets: { top: 1.51416, right: 1.382812, bottom: 1.238281, left: 1.303711 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.96045, y: 8.13794 }, foreground: { x: 7.96045, y: 8.13794 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.3375 1.6125c1.3375-0.4625 2.6375 0.8125 2.1875 2.1625l-3.1875 9.8c-0.475 1.4625-2.5 1.6125-3.1875 0.225l-2.0125-4.075c-0.0125-0.0125-0.0125-0.025-0.025-0.025-0.0125-0.0125-0.025-0.0125-0.0375-0.025l-3.6875-1.475c-1.4875-0.6-1.425-2.7125 0.0875-3.2375l9.8625-3.35zM13.5125 3.2625l-6.225 6.4125 1.8 3.6625c0.275 0.5375 1.0625 0.4875 1.25-0.0875l3.2-9.8c0.025-0.0875 0.025-0.175 0.025-0.25-0.0125 0.025-0.025 0.0375-0.05 0.0625zM12.675 2.6l-9.8625 3.3625c-0.6 0.2-0.6125 1.025-0.0375 1.2625l3.6875 1.475c0.05 0.025 0.125 0.05 0.2125 0.1l6.025-6.2c-0.0125 0-0.025 0-0.025 0z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { S: l })
  },
  UovX(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "personalization-light-16",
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
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.8 8.1625c0.275 0.0625 0.45 0.35 0.375 0.6375-0.1875 0.7625-0.5875 1.375-1.1625 1.7875-0.5625 0.4125-1.2625 0.6-2.0125 0.6-0.2875 0-0.525-0.225-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525 0.575 0 1.05-0.1375 1.4-0.4 0.35-0.25 0.6125-0.6375 0.7625-1.2 0.0625-0.275 0.35-0.45 0.6375-0.375z" fill="currentColor"/> <path d="M6.9 5.0375c0.1625-0.2375 0.4875-0.3 0.725-0.1375 0.25 0.1625 0.3 0.4875 0.1375 0.725l-1.375 2 1.0375 0.1875c0.2875 0.05 0.475 0.325 0.425 0.6125-0.05 0.2875-0.325 0.475-0.6125 0.425l-1.325-0.2375c-0.6125-0.1125-0.9-0.825-0.55-1.3375l1.5375-2.2375z" fill="currentColor"/> <path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 2.525c-3.025 0-5.475 2.45-5.475 5.475 0 3.025 2.45 5.475 5.475 5.475 3.025 0 5.475-2.45 5.475-5.475 0-3.025-2.45-5.475-5.475-5.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { Q: l })
  },
  wWZ8(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "personalization-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        visualBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        center: { x: 10, y: 10 },
        insets: { top: 1.834961, right: 1.834961, bottom: 1.834961, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.5 10.1875c0.34375 0.09375 0.5625 0.45313 0.48438 0.8125-0.25 0.95313-0.75 1.73438-1.45313 2.25-0.71875 0.51563-1.59375 0.75-2.53125 0.75-0.375 0-0.67187-0.29687-0.67187-0.67187 0-0.35938 0.3125-0.65625 0.67187-0.65625 0.71875 0 1.3125-0.1875 1.75-0.5 0.42188-0.3125 0.76563-0.79688 0.9375-1.5 0.09375-0.35938 0.45313-0.57813 0.8125-0.48438z" fill="currentColor"/> <path d="M8.625 6.29688c0.20313-0.3125 0.60938-0.39063 0.92188-0.17188 0.29687 0.20313 0.375 0.60938 0.17187 0.92188l-1.71875 2.48437 1.28125 0.23438c0.35938 0.0625 0.60938 0.40625 0.54688 0.76562-0.07813 0.35938-0.42188 0.60938-0.78125 0.54688l-1.65625-0.3125c-0.76563-0.14063-1.14063-1.03125-0.70313-1.67188l1.9375-2.79687z" fill="currentColor"/> <path d="M10 1.82813c4.51563 0 8.17188 3.65625 8.17188 8.17187 0 4.51563-3.65625 8.17188-8.17188 8.17188-4.51562 0-8.17187-3.65625-8.17187-8.17188 0-4.51562 3.65625-8.17187 8.17187-8.17187zM10 3.17188c-3.78125 0-6.82812 3.04687-6.82812 6.82812 0 3.78125 3.04687 6.82813 6.82812 6.82813 3.78125 0 6.82813-3.04688 6.82813-6.82813 0-3.78125-3.04688-6.82812-6.82813-6.82812z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { Z: l })
  },
  iWKo(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "pet-egg-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.474609, y: 1.140625, width: 11.050781, height: 13.716797 },
        visualBounds: { x: 2.474609, y: 1.140625, width: 11.050781, height: 13.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.474609, y: 1.140625, width: 11.050781, height: 13.716797 },
        center: { x: 8, y: 7.999024 },
        insets: { top: 1.140625, right: 2.47461, bottom: 1.142578, left: 2.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 7.999024 }, foreground: { x: 8, y: 7.999024 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.725 8.875v-0.9375c0-0.375 0.3125-0.6875 0.6875-0.6875 0.375 0 0.675 0.3125 0.675 0.6875v0.9375c0 0.375-0.3 0.6875-0.675 0.6875-0.375 0-0.6875-0.3125-0.6875-0.6875z" fill="currentColor"/> <path d="M5.9125 8.875v-0.9375c0-0.375 0.3-0.6875 0.675-0.6875 0.375 0 0.6875 0.3125 0.6875 0.6875v0.9375c0 0.375-0.3125 0.6875-0.6875 0.6875-0.375 0-0.675-0.3125-0.675-0.6875z" fill="currentColor"/> <path d="M12.475 9.2625c0-1.8625-0.6625-3.6625-1.5875-4.9875-0.4625-0.6625-0.9875-1.1875-1.4875-1.55-0.525-0.3625-1-0.5375-1.4-0.5375-0.4 0-0.875 0.175-1.4 0.5375-0.5 0.3625-1.025 0.8875-1.4875 1.55-0.925 1.325-1.5875 3.125-1.5875 4.9875 0 2.5 1.7375 4.55 4.475 4.55 2.7375 0 4.475-2.05 4.475-4.55zM13.525 9.2625c0 3.025-2.15 5.6-5.525 5.6-3.375 0-5.525-2.575-5.525-5.6 0-2.1 0.75-4.1 1.775-5.5875 0.525-0.7375 1.125-1.3625 1.75-1.8125 0.625-0.4375 1.3125-0.725 2-0.725 0.6875 0 1.375 0.2875 2 0.725 0.625 0.45 1.225 1.075 1.75 1.8125 1.025 1.4875 1.775 3.4875 1.775 5.5875z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { O: l })
  },
  fe4h(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "shield-checkmark-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.145996, y: 1.142578, width: 11.708008, height: 14.041992 },
        visualBounds: { x: 2.145996, y: 1.142578, width: 11.708008, height: 14.041992 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.145996, y: 1.142578, width: 11.708008, height: 14.041992 },
        center: { x: 8, y: 8.163574 },
        insets: { top: 1.142578, right: 2.145996, bottom: 0.81543, left: 2.145996 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8.163574 }, foreground: { x: 8, y: 8.163574 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.075 5.8c0.1625-0.2375 0.4875-0.3 0.725-0.1375 0.25 0.1625 0.3125 0.4875 0.15 0.725l-2.7125 4.05c-0.275 0.4125-0.875 0.4625-1.2125 0.1l-1.425-1.525c-0.1875-0.2125-0.1875-0.55 0.025-0.75 0.2125-0.2 0.55-0.1875 0.75 0.025l1.1875 1.275 2.5125-3.7625z" fill="currentColor"/> <path d="M7.2625 1.3c0.4625-0.2125 1.0125-0.2125 1.4875 0l3.9875 1.75c0.675 0.2875 1.1125 0.9625 1.1125 1.7v3.8c0 1.8-0.625 3.2-1.65 4.2875-1 1.0625-2.3625 1.7875-3.8 2.2875l0 0c-0.25 0.0875-0.5375 0.075-0.7875-0.0125-1.4375-0.5-2.8-1.2125-3.8125-2.275-1.0125-1.075-1.65-2.4875-1.65-4.2875v-3.8c0-0.7375 0.4375-1.4125 1.1125-1.7l4-1.75zM8.325 2.2625c-0.2-0.0875-0.4375-0.0875-0.65 0l-4 1.75c-0.2875 0.125-0.475 0.4125-0.475 0.7375v3.8c0 1.525 0.525 2.675 1.3625 3.5625 0.75 0.7875 1.7625 1.375 2.9 1.825l0.5 0.1875 0 0c0.0375 0.0125 0.075 0.0125 0.1 0 1.3375-0.4625 2.525-1.1125 3.375-2.0125 0.8375-0.8875 1.3625-2.0375 1.3625-3.5625v-3.8c0-0.325-0.1875-0.6125-0.475-0.7375l-4-1.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { i: l })
  },
  Er0r(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "smartphone-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.674561, y: 1.474609, width: 8.650391, height: 13.050781 },
        visualBounds: { x: 3.674561, y: 1.474609, width: 8.650391, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.674561, y: 1.474609, width: 8.650391, height: 13.050781 },
        center: { x: 7.999757, y: 8 },
        insets: { top: 1.474609, right: 3.675048, bottom: 1.47461, left: 3.674561 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999757, y: 8 }, foreground: { x: 7.999757, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.725 3.8c0.2875 0 0.525 0.225 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-1.3875c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.3 0.2375-0.525 0.525-0.525h1.3875z" fill="currentColor"/> <path d="M9.9375 1.475c1.3125 0 2.3875 1.075 2.3875 2.3875v8.275c0 1.3125-1.075 2.3875-2.3875 2.3875h-3.875c-1.3125 0-2.3875-1.075-2.3875-2.3875v-8.275c0-1.3125 1.075-2.3875 2.3875-2.3875h3.875zM6.0625 2.525c-0.7375 0-1.3375 0.6-1.3375 1.3375v8.275c0 0.7375 0.6 1.3375 1.3375 1.3375h3.875c0.7375 0 1.3375-0.6 1.3375-1.3375v-8.275c0-0.7375-0.6-1.3375-1.3375-1.3375h-3.875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { f: l })
  },
}
//# sourceMappingURL=526982.0decf4662a.js.map
