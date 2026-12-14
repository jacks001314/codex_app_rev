export const __rspack_esm_ids = [775803]
export const __webpack_modules__ = {
  yIgO(e, t, n) {
    let a = {
      invalid_or_unavailable: "generic",
      redemption_attempt_limit_exceeded: "attempt_limit",
      serial_number_required: "serial_number_required",
      account_ineligible: "generic",
      currency_ineligible: "currency_ineligible",
      customer_balance_limit_exceeded: "daily_limit",
      temporarily_unavailable: "temporarily_unavailable",
    }
    function s(e, t) {
      let n = e.get(t)
      return null != n && /^[\w-]{1,128}$/.test(n) ? n : void 0
    }
    function l(e) {
      for (let [t, n] of [
        ["selected_chatgpt_account_id", "chatgpt"],
        ["selected_api_organization_id", "api"],
      ]) {
        let a = s(e, t)
        if (null != a) return { product: n, id: a }
      }
    }
    n.d(
      t,
      {},
      {
        $v: function (e, t, n) {
          if (null == e) return !1
          if (!n.enabled) return !0
          let a = t && "api" === e.product
          return (
            !n.accounts.isFetching &&
            ("success" === n.accounts.status || a) &&
            !n.apiOrganizations.isFetching &&
            ("api" !== e.product ||
              "success" === n.apiOrganizations.status ||
              ("error" === n.apiOrganizations.status && a))
          )
        },
        Eb: function (e) {
          let t = l(e)
          if (null != t) return t
          let n = s(e, "api_organization_id")
          return null == n ? void 0 : { product: "api", id: n }
        },
        Fn: function (e) {
          return "string" == typeof e && Object.hasOwn(a, e)
        },
        YE: function (e, t = l(e)) {
          let n = new URLSearchParams(),
            a = e.get("entry_point")
          null != a &&
            ["billing", "business_billing", "profile_menu", "api_billing"].includes(a) &&
            n.set("entry_point", a)
          let i = s(e, "api_organization_id")
          return (
            null != i && n.set("api_organization_id", i),
            null != t &&
              /^[\w-]{1,128}$/.test(t.id) &&
              n.set("api" === t.product ? "selected_api_organization_id" : "selected_chatgpt_account_id", t.id),
            n
          )
        },
        Z7: function (e, t) {
          return "api" === t && "account_ineligible" === e ? "api_account_ineligible" : null == e ? "generic" : a[e]
        },
        pK: function (e, t, n) {
          let a = (t?.currency ?? e?.billingCurrency)?.trim().toLowerCase(),
            s = e?.hasCustomerObject === !0,
            l = s && "usd" === a,
            i = null != e && !s && !e.hasPaidSubscription,
            r = s && null != t && 0 === t.balance && null == a,
            o = t?.balances?.usd ?? (t?.currency?.toLowerCase() === "usd" ? t.balance : 0),
            c = o < 0,
            u = !n.countryRestrictionsEnabled || (n.isCountryEligible && (l || i || r)),
            d = u || (t?.has_redeemed_gift_card !== !1 && (c || (t?.has_redeemed_gift_card === !0 && l)))
          return {
            isUsdCustomer: l,
            isUnprovisioned: i,
            usdBalance: o,
            hasUsdWalletCredit: c,
            canRedeemGiftCard: u,
            shouldShowWallet: d,
          }
        },
        y4: function ({
          destinations: e,
          selection: t,
          activeAccountId: n,
          policy: a,
          apiAccountIneligible: s,
          defaultChatgptDestination: l,
        }) {
          let i = e.filter(
              (e) =>
                a.apiEnabled ||
                ("chatgpt" === e.product &&
                  ((a.countryEligible && e.id === n) || (t?.target.product === "chatgpt" && e.id === t.target.id))),
            ),
            r = t?.destination
          r?.product !== "api" || s || i.some((e) => "api" === e.product && e.id === r.id) || i.push(r)
          let o =
            null != t
              ? r
              : a.apiEnabled || null == l
                ? 1 === i.length
                  ? i[0]
                  : i.find((e) => "chatgpt" === e.product && e.id === n)
                : l
          return { options: i, destination: o }
        },
      },
    )
  },
  yTh6(e, t, n) {
    var a = n("heGF")
    let s = [
        "finances blank slate",
        "gift_card_redemption",
        "sidebar profile",
        "tiny bar",
        "Upper right settings menu",
        "homepage_pricing_entrypoint",
        "thread_header_generic_upgrade_pill_button",
        "thread_header_generic_free_trial_upgrade_pill_button",
        "File upload drag-and-drop rate limit modal",
        "File upload drag-and-drop rate limit toast",
        "Rate limited file upload menu item",
        "file_attachment_size_limit_eyebrow",
        "projects file upsell banner",
        "Prompt textarea rate limit banner",
        "fast_tools_file_upload_limit_menu",
        "Library storage limit modal",
        "Library storage limit downgrade modal",
        "Library storage limit toast",
        "library_storage_limit_banner",
        "library_storage_usage_settings",
        "Delayed image generation card",
        "Image generation rate limit card row",
        "Memory Full Banner",
        "Plus upsell banner",
        "plugin_directory_paid_home",
        "invoice_expensing",
        "memory_settings_upgrade_link",
        "chatgpt_memories_upgrade_button",
        "Voice Rate Limit Markdown Pricing Link",
        "Voice Mode Upgrade To Plus Modal",
        "Voice Mode Upgrade To Pro Modal",
        "tpp work toggle upsell",
        "tpp pet creation upsell",
        "tpp branch into work mode upsell",
        "fullscreen-workspace-switcher",
        "ads-about-modal",
        "ad-feedback",
        "ads-onboarding",
        "ads_controls_change_plan",
      ],
      l = [
        ...s,
        "genui-plan-questions",
        "home_upgrade_cta",
        "File storage upgrade blocked",
        "Model picker",
        "dot_plan_required",
        "rate_limit_upsell_banner",
      ],
      i = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    n.d(
      t,
      {},
      {
        SD: function (e) {
          let t,
            n = l.find((t) => t === e.codex_upgrade_location),
            s = e.codex_checkout_origin,
            r = e.codex_upsell_context,
            o = e.codex_source_thread,
            c = e.codex_promo_handoff
          if (
            null == n ||
            (void 0 !== s && "work" !== s) ||
            (void 0 !== r && "file_upload" !== r && "work" !== r) ||
            (void 0 !== o && !i.test(o)) ||
            (void 0 !== c && "plus-1-month-free-for-go" !== c)
          )
            return null
          let u = null
          switch (n) {
            case "finances blank slate":
              t = "personal_finance"
              break
            case "File upload drag-and-drop rate limit modal":
            case "File upload drag-and-drop rate limit toast":
            case "file_attachment_size_limit_eyebrow":
              ;((t = r), (u = o ?? null))
              break
            case "tpp work toggle upsell":
            case "tpp pet creation upsell":
              ;((t = "work"), (u = o ?? null))
          }
          let d =
            "tpp work toggle upsell" === n || "tpp pet creation upsell" === n || "fullscreen-workspace-switcher" === n
          return {
            openModalLocation: n,
            checkoutEntryPoint: "ads_controls_change_plan" === n ? a.Ki.ADS_BANNER_UPSELL : void 0,
            checkoutOriginProvenance: {
              checkoutOriginProductExperience:
                d ||
                ([
                  "Prompt textarea rate limit banner",
                  "homepage_pricing_entrypoint",
                  "home_upgrade_cta",
                  "tpp branch into work mode upsell",
                  "thread_header_generic_free_trial_upgrade_pill_button",
                ].includes(n) &&
                  "work" === s)
                  ? "work"
                  : "chat",
              checkoutOriginDeliverySurface: "web",
            },
            upsellContextId: t,
            sourceThreadId: u,
            promoCampaignHandoffId:
              "thread_header_generic_free_trial_upgrade_pill_button" === n ||
              "sidebar profile" === n ||
              "tiny bar" === n ||
              "Upper right settings menu" === n ||
              "tpp work toggle upsell" === n
                ? c
                : void 0,
          }
        },
        ZV: s,
        bl: [
          "codex_upgrade_location",
          "codex_checkout_origin",
          "codex_upsell_context",
          "codex_source_thread",
          "codex_promo_handoff",
        ],
      },
    )
  },
  Dlb7(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("on57")
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n,
            i,
            r,
            o,
            c,
            u,
            d = (0, s.c)(15)
          d[0] !== e
            ? (({ className: t, divider: n, height: i, placement: r, ...o } = e),
              (d[0] = e),
              (d[1] = t),
              (d[2] = n),
              (d[3] = i),
              (d[4] = r),
              (d[5] = o))
            : ((t = d[1]), (n = d[2]), (i = d[3]), (r = d[4]), (o = d[5]))
          let p = "content" === i || "overlay" === r ? "flex" : "h-toolbar-pane",
            g = n ?? ("content" !== i && "overlay" !== r),
            m = "overlay" === r
          return (
            d[6] !== t || d[7] !== p || d[8] !== g || d[9] !== m
              ? ((c = (0, l.A)(
                  "relative z-10 min-w-0 shrink-0",
                  p,
                  { "border-b border-default": g, "pointer-events-none h-0": m },
                  t,
                )),
                (d[6] = t),
                (d[7] = p),
                (d[8] = g),
                (d[9] = m),
                (d[10] = c))
              : (c = d[10]),
            d[11] !== r || d[12] !== o || d[13] !== c
              ? ((u = (0, a.jsx)("div", { className: c, "data-pane-header-placement": r, ...o })),
                (d[11] = r),
                (d[12] = o),
                (d[13] = c),
                (d[14] = u))
              : (u = d[14]),
            u
          )
        },
      },
    )
  },
  yXmW(e, t, n) {
    var a = n("VtPR")
    n.d(t, { E: () => a.E })
  },
  vpCL(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("on57"),
      i = n("Dlb7")
    function r(e) {
      return (0, a.jsx)(
        i.U,
        {
          divider: e.divider,
          height: e.height,
          placement: e.placement,
          children: (0, a.jsx)("div", {
            className: (0, l.A)(
              "min-h-0 min-w-0 w-full",
              "content" === e.height || "overlay" === e.placement
                ? "relative shrink-0 self-start"
                : "absolute inset-y-0 left-0",
            ),
            children: e.content,
          }),
        },
        `header:${e.id}`,
      )
    }
    n.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            n,
            l,
            i = (0, s.c)(7),
            { headerRows: o, content: c } = e
          return (
            i[0] !== o ? ((t = o.map(r)), (i[0] = o), (i[1] = t)) : (t = i[1]),
            i[2] !== c
              ? ((n = (0, a.jsx)(
                  "div",
                  {
                    className: "relative min-h-0 min-w-0 flex-1 overflow-hidden",
                    "data-app-shell-pane-content-viewport": !0,
                    children: (0, a.jsx)("div", {
                      className: "absolute inset-y-0 left-0 min-h-0 w-full min-w-0",
                      children: c,
                    }),
                  },
                  "content",
                )),
                (i[2] = c),
                (i[3] = n))
              : (n = i[3]),
            i[4] !== t || i[5] !== n
              ? ((l = (0, a.jsxs)("div", { className: "flex h-full min-h-0 min-w-0 flex-col", children: [t, n] })),
                (i[4] = t),
                (i[5] = n),
                (i[6] = l))
              : (l = i[6]),
            l
          )
        },
      },
    )
  },
  VtPR(e, t, n) {
    var a = n("alUj"),
      s = n("vpCL")
    n.d(
      t,
      {},
      {
        E: function (e) {
          return (0, a.jsx)(s.Z, { ...e })
        },
      },
    )
  },
  MeAu(e, t, n) {
    n.d(t, { oE: () => r, hq: () => o, Ow: () => c })
    var a = n("alUj"),
      s = n("niyd"),
      l = n("on57"),
      i = n("v2mk")
    function r(e) {
      let t,
        n,
        r,
        o = (0, s.c)(10),
        { brandColor: c, className: u, children: d, inset: p, size: g } = e,
        m = void 0 === p || p,
        _ = void 0 === g ? "header" : g
      return (
        o[0] !== c || o[1] !== u || o[2] !== m || o[3] !== _
          ? ((t = c && /^#[0-9a-f]{6}$/iu.test(c) ? { "--app-shell-header-brand-color": c } : void 0),
            (n = (0, l.A)(
              "Toolbar-w4tLPD",
              u,
              t && "Branded-wQOB6e",
              "@container/app-shell-header-toolbar flex w-full min-w-0 items-center justify-between gap-2",
              "pane" === _
                ? "h-toolbar-pane"
                : "electron:h-[var(--app-shell-header-height,var(--height-toolbar))] extension:py-row-y",
              !0 === m && "DefaultInset-_kR2Iv",
              "page" === m && "PageInset-YLtCuh",
              (0, i.E)(m, "primary-title", "tab-strip", "tab-strip-flush-start") && "TabStripInset-s7NayL",
              (0, i.E)(m, "tab-strip-flush-start", "primary-title") && "TabStripFlushStart-C9qRZk",
              "primary-title" === m && "PrimaryTitleInset-EuZD5G",
            )),
            (o[0] = c),
            (o[1] = u),
            (o[2] = m),
            (o[3] = _),
            (o[4] = t),
            (o[5] = n))
          : ((t = o[4]), (n = o[5])),
        o[6] !== t || o[7] !== d || o[8] !== n
          ? ((r = (0, a.jsx)("div", { className: n, "data-app-shell-header-toolbar": !0, style: t, children: d })),
            (o[6] = t),
            (o[7] = d),
            (o[8] = n),
            (o[9] = r))
          : (r = o[9]),
        r
      )
    }
    function o(e) {
      let t,
        n,
        i,
        r = (0, s.c)(9),
        { children: o, compact: c, allowShrink: u, secondary: d } = e,
        p = void 0 !== u && u ? "min-w-0" : "shrink-0",
        g = void 0 !== c && c ? "gap-px" : "gap-toolbar-action"
      return (
        r[0] !== p || r[1] !== g
          ? ((t = (0, l.A)("ms-auto flex items-center justify-end", p, g)), (r[0] = p), (r[1] = g), (r[2] = t))
          : (t = r[2]),
        r[3] !== d
          ? ((n =
              null != d
                ? (0, a.jsx)("div", { className: "hidden @2xl/app-shell-header-toolbar:contents", children: d })
                : null),
            (r[3] = d),
            (r[4] = n))
          : (n = r[4]),
        r[5] !== o || r[6] !== t || r[7] !== n
          ? ((i = (0, a.jsxs)("div", { className: t, children: [n, o] })),
            (r[5] = o),
            (r[6] = t),
            (r[7] = n),
            (r[8] = i))
          : (i = r[8]),
        i
      )
    }
    function c(e) {
      let t,
        n,
        i,
        r = (0, s.c)(5),
        { visible: o } = e,
        c = !(void 0 === o || o) && "invisible"
      return (
        r[0] !== c
          ? ((t = (0, l.A)("pointer-events-none flex shrink-0 py-1.5", c)), (r[0] = c), (r[1] = t))
          : (t = r[1]),
        r[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)("div", { className: "h-4 w-px bg-border" })), (r[2] = n))
          : (n = r[2]),
        r[3] !== t
          ? ((i = (0, a.jsx)("div", { "aria-hidden": !0, className: t, children: n })), (r[3] = t), (r[4] = i))
          : (i = r[4]),
        i
      )
    }
  },
  Q7WN(e, t, n) {
    var a = n("gbzJ"),
      s = n("GaA7")
    n.d(
      t,
      {},
      {
        A: function () {
          return (0, a.iE)() && null != s.appServices.applicationMenu
        },
      },
    )
  },
  Pxmh(e, t, n) {
    var a = n("AApV"),
      s = n("wD9O")
    function l() {
      return globalThis.devicePixelRatio || 1
    }
    function i(e) {
      let t
      if ("function" != typeof globalThis.matchMedia) return () => {}
      let n = () => {
          ;(t = globalThis.matchMedia(`(resolution: ${l()}dppx)`)).addEventListener("change", a, { once: !0 })
        },
        a = () => {
          ;(n(), e())
        }
      return (n(), () => t.removeEventListener("change", a))
    }
    function r() {
      return 1
    }
    n.d(
      t,
      {},
      {
        O: i,
        Y: function () {
          return (0, a.useSyncExternalStore)(i, l, r) * (0, s.dz)()
        },
      },
    )
  },
  vTAO(e, t, n) {
    n.d(
      t,
      {},
      {
        So: "#team-pricing-seat-selection-direct",
        hZ: function (e) {
          return !1
        },
        oM: "/workspace/deactivated",
        rn: "reactivate_workspace_email",
        uI: function (e) {
          return new URLSearchParams(
            [...e].filter(([e]) => ["reactivateWorkspaceId", "numSeats", "selectedPlan", "referrer"].includes(e)),
          )
        },
      },
    )
  },
  YfZW(e, t, n) {
    var a = n("ASxG")
    a.Ikc({
      enabled: a.zMY().nullish(),
      always_merge: a.YOg(a.YjP()).nullish(),
      always_classic: a.YOg(a.YjP()).nullish(),
      logged_in_classic: a.YOg(a.YjP()).nullish(),
      logged_out_classic: a.YOg(a.YjP()).nullish(),
      logged_out_merge: a.YOg(a.YjP()).nullish(),
    })
    let s =
      /^\/(?:am|ar|bg|bn|bs|ca|cs|da|de|el|en|es|et|fa|fi|fil|fr|gu|hi|hr|hu|hy|id|is|it|ja|ka|kk|kn|ko|lt|lv|mk|ml|mn|mr|ms|my|nb|nl|pa|pl|pt|ro|ru|sk|sl|so|sq|sr|sv|sw|ta|te|th|tl|tr|uk|ur|vi|zh)(?:-[A-Za-z0-9]{2,4}){0,2}\//
    ;(RegExp(s, "i"), n.d(t, {}, { f: s }))
  },
  z3Js(e, t, n) {
    var a = n("vTAO"),
      s = n("MFJq"),
      l = n("DVML"),
      i = n("YfZW")
    let r = /^\/(?:[a-z]{2}(?:-[A-Za-z]{2,4})?\/)?(?:codex\/)?pricing\/?$/
    function o(e) {
      let t
      try {
        t = decodeURIComponent(e)
      } catch {
        return !1
      }
      return /^\/(?:codex\/)?pricing\/?$/.test(t.replace(i.f, "/"))
    }
    let c =
      /^\/(?:auth|api|checkout|payments|paypal|create-workspace|pricing\/(?:offers|credits)|(?:codex\/)?purchase|(?:codex\/)?p|rf|up|load-page-with-auth|connector)(?:\/|$)/
    function u(e) {
      return "#pricing" === e.hash && !(0, l.RJ)(e.pathname) && !o(e.pathname) && !p(e)
    }
    function d(e, { allowMarketingFallback: t = !1 } = {}) {
      if ("/" === e.pathname && e.hash === a.So && !p(e)) {
        let t = new URLSearchParams(e.search)
        if (t.has("reactivateWorkspaceId")) {
          let n = (0, a.uI)(t)
          return (n.set("source", a.rn), { pathname: a.oM, search: `?${n}`, hash: e.hash })
        }
      }
      let n = o(e.pathname)
      if (!t && n) return null
      let i = n || r.test(e.pathname)
      if ("#team-pricing" === e.hash && !p(e)) {
        let t = new URLSearchParams(e.search)
        return (
          t.set("cta_tab", "business"),
          t.set("highlight_plan", "team"),
          {
            pathname: e.pathname === l.rk || "/pricing/upgrade" === e.pathname || i ? "/" : e.pathname,
            search: `?${t}`,
            hash: (0, l.RJ)(e.pathname) ? "" : "#pricing",
          }
        )
      }
      if (e.pathname !== l.rk && "/pricing/upgrade" !== e.pathname && !i) return null
      let c = e.search,
        u = new URLSearchParams(c)
      return (
        i &&
          null == (0, s.S)(c).defaultTab &&
          ("team" === u.get("type") || "#business" === e.hash || "#enterprise" === e.hash) &&
          (u.set("cta_tab", "business"), (c = `?${u}`)),
        { pathname: "/", search: c, hash: "#pricing" }
      )
    }
    function p(e) {
      let t = new URLSearchParams(e.search)
      return c.test(e.pathname) || ("/" === e.pathname && "true" === t.get("credit_grant") && !!t.get("promoCode"))
    }
    n.d(
      t,
      {},
      {
        Q7: u,
        _X: function (e, { allowMarketingFallback: t = !1 } = {}) {
          let n
          try {
            n = new URL(e, window.location.href)
          } catch {
            return null
          }
          if (
            ![window.location.origin, "https://chatgpt.com", "https://chatgpt-staging.com"].includes(n.origin) ||
            "" !== n.username ||
            "" !== n.password
          )
            return null
          let a = (document.documentElement.dataset.routerBasename ?? "/").replace(/\/$/, ""),
            s = "" !== a && (n.pathname === a || n.pathname.startsWith(a + "/"))
          s && (n.pathname = n.pathname.slice(a.length) || "/")
          let l = d(n, { allowMarketingFallback: t || s }) ?? (u(n) ? n : null)
          return null == l ? null : new URL(a + l.pathname + l.search + l.hash, window.location.origin).href
        },
        h8: d,
      },
    )
  },
  RRpo(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      creatorMicro: { id: "codexMicro.deviceName.creatorMicro", defaultMessage: "Creator Micro" },
    })
    n.d(t, {}, { b: a })
  },
  jqSg(e, t, n) {
    let a = (0, n("H5Qk").zR)({ id: "composer.placeholder.working", defaultMessage: "Working\u2026" })
    function s(e, t, { isFollowUp: n = !1, workspaceAgentName: a } = {}) {
      switch (t) {
        case "chat":
          if (null != a)
            return e.formatMessage(
              { id: "workspaceAgents.detail.composerPlaceholder", defaultMessage: "Ask {agentName}" },
              { agentName: a },
            )
          return e.formatMessage({ id: "chatgptConversations.composer.placeholder", defaultMessage: "Ask ChatGPT" })
        case "codex":
          if (n) return e.formatMessage({ id: "composer.placeholder.workWithCodex", defaultMessage: "Work with Codex" })
          return e.formatMessage({ id: "homePage.composer.placeholder.askAnything.v2", defaultMessage: "Do anything" })
        case "work":
          return e.formatMessage({ id: "composer.placeholder.workWithChatGPT", defaultMessage: "Work with ChatGPT" })
      }
    }
    n.d(
      t,
      {},
      {
        Zo: function ({
          intl: e,
          followUpType: t,
          isBackgroundSubagentsPanelVisible: n,
          isCompactFloatingComposer: l = !1,
          isGoalModeActive: i,
          isImageMarkupActive: r = !1,
          isPlanModeActive: o,
          isResponseInProgress: c = !1,
          placeholderText: u,
          productMode: d,
        }) {
          return r
            ? e.formatMessage({ id: "imageMarkup.instructions", defaultMessage: "Add instructions\u2026" })
            : l && c
              ? e.formatMessage(a)
              : i
                ? e.formatMessage({
                    id: "composer.placeholder.goal",
                    defaultMessage: "Describe your goal, define measurable outcomes for best results",
                  })
                : o
                  ? e.formatMessage({
                      id: "composer.placeholder.plan",
                      defaultMessage: "Describe your task to generate a plan...",
                    })
                  : null != u
                    ? u
                    : s(e, d, { isFollowUp: null != t })
        },
        gq: function ({
          intl: e,
          placeholder: t,
          defaultPlaceholder: n,
          integratedVoiceModeActive: l,
          isCompactFloatingComposer: i,
          isStreaming: r,
          composerKind: o,
          isFollowUp: c,
          workspaceAgentName: u,
        }) {
          return null != t
            ? t
            : l
              ? e.formatMessage({ id: "PromptTextarea.integratedVoiceModeTypePlaceholder", defaultMessage: "Type" })
              : i && r
                ? e.formatMessage(a)
                : (n ?? s(e, o, { isFollowUp: c, workspaceAgentName: u }))
        },
        wd: s,
        xS: function (e, t) {
          return null == t
            ? e.formatMessage({
                id: "chatgptProjectHome.composer.placeholderWithoutName",
                defaultMessage: "New chat in this project",
              })
            : e.formatMessage(
                { id: "chatgptProjectHome.composer.placeholder", defaultMessage: "New chat in {projectName}" },
                { projectName: t },
              )
        },
      },
    )
  },
  zjpG(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("on57"),
      i = n("Uokk")
    n.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            n,
            r,
            o = (0, s.c)(5),
            { className: c } = e
          return (
            o[0] !== c ? ((t = (0, l.A)("last:hidden", c)), (o[0] = c), (o[1] = t)) : (t = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, a.jsx)(i.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (o[2] = n))
              : (n = o[2]),
            o[3] !== t
              ? ((r = (0, a.jsx)("span", { "aria-hidden": !0, className: t, children: n })), (o[3] = t), (o[4] = r))
              : (r = o[4]),
            r
          )
        },
      },
    )
  },
  GK7D(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("on57")
    let i = new Map([
      ["settings", "heading-lg font-normal"],
      ["settingsCompact", "heading-lg font-semibold leading-7"],
      ["page", "heading-lg electron:heading-xl"],
      ["default", "heading-base electron:heading-lg"],
    ])
    n.d(
      t,
      {},
      {
        z: function (e) {
          let t,
            n,
            r,
            o,
            c,
            u,
            d,
            p,
            g,
            m,
            _ = (0, s.c)(27),
            { actions: h, asset: f, subtitle: y, subtitleClassName: x, title: b, variant: v } = e,
            A = void 0 === v ? "default" : v
          _[0] !== f
            ? ((t = null == f ? null : (0, a.jsx)("div", { className: "flex", children: f })), (_[0] = f), (_[1] = t))
            : (t = _[1])
          let T = "page" === A ? "flex-nowrap" : "flex-wrap"
          _[2] !== T
            ? ((n = (0, l.A)("flex min-w-0 items-start justify-between gap-4", T)), (_[2] = T), (_[3] = n))
            : (n = _[3])
          let E = "settingsCompact" === A ? "gap-1.25" : "gap-1.5"
          return (
            _[4] !== E
              ? ((r = (0, l.A)("flex min-w-0 flex-1 basis-64 flex-col", E)), (_[4] = E), (_[5] = r))
              : (r = _[5]),
            _[6] !== A
              ? ((o = (0, l.A)("min-w-0 break-words text-default", i.get(A))), (_[6] = A), (_[7] = o))
              : (o = _[7]),
            _[8] !== o || _[9] !== b
              ? ((c = (0, a.jsx)("h1", { className: o, children: b })), (_[8] = o), (_[9] = b), (_[10] = c))
              : (c = _[10]),
            _[11] !== y || _[12] !== x
              ? ((u =
                  null == y
                    ? null
                    : (0, a.jsx)("div", { className: (0, l.A)("text-base text-secondary", x), children: y })),
                (_[11] = y),
                (_[12] = x),
                (_[13] = u))
              : (u = _[13]),
            _[14] !== r || _[15] !== c || _[16] !== u
              ? ((d = (0, a.jsxs)("div", { className: r, children: [c, u] })),
                (_[14] = r),
                (_[15] = c),
                (_[16] = u),
                (_[17] = d))
              : (d = _[17]),
            _[18] !== h
              ? ((p =
                  null == h
                    ? null
                    : (0, a.jsx)("div", { className: "flex max-w-full shrink-0 items-center gap-2", children: h })),
                (_[18] = h),
                (_[19] = p))
              : (p = _[19]),
            _[20] !== d || _[21] !== p || _[22] !== n
              ? ((g = (0, a.jsxs)("div", { className: n, children: [d, p] })),
                (_[20] = d),
                (_[21] = p),
                (_[22] = n),
                (_[23] = g))
              : (g = _[23]),
            _[24] !== g || _[25] !== t
              ? ((m = (0, a.jsxs)("header", {
                  className: "flex flex-col gap-4 px-[var(--detail-page-inline-inset,0px)]",
                  children: [t, g],
                })),
                (_[24] = g),
                (_[25] = t),
                (_[26] = m))
              : (m = _[26]),
            m
          )
        },
      },
    )
  },
  okCa(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("on57"),
      i = n("AApV"),
      r = n("VsZQ"),
      o = n("wUG1"),
      c = n("BrXf"),
      u = n("bVeK"),
      d = n("UxN3")
    n.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            n,
            p,
            g,
            m,
            _,
            h,
            f,
            y,
            x = (0, s.c)(74),
            {
              id: b,
              inputRef: v,
              className: A,
              "aria-activedescendant": T,
              "aria-autocomplete": E,
              "aria-controls": I,
              "aria-expanded": j,
              autoFocus: w,
              clearLabel: N,
              disabled: C,
              inputKey: S,
              inputRole: P,
              isClearable: M,
              label: L,
              maxLength: O,
              onFocus: k,
              onInput: G,
              onKeyDown: R,
              onSearchQueryChange: B,
              placeholder: D,
              readOnly: U,
              searchQuery: H,
              toolbarIconTone: W,
              statusIndicator: F,
              trailingControl: Y,
              variant: z,
            } = e,
            q = void 0 === M || M,
            V = void 0 === W ? "secondary" : W,
            K = void 0 === z ? "default" : z,
            Z = (0, r.A)(),
            $ = (0, i.useRef)(null),
            X = v ?? $,
            Q = "plugin-search" === K,
            J =
              "settings-dialog" === K ||
              "catalog-compact" === K ||
              "toolbar" === K ||
              "toolbar-action" === K ||
              "toolbar-compact" === K,
            ee = Q && "rounded-full border border-primary-outline",
            et = Q && "h-8 bg-transparent text-sm leading-5 browser:h-9",
            en =
              ("default" === K || "settings" === K) &&
              "h-page-search gap-2 border border-primary-outline bg-page-search px-2.5",
            ea = "default" === K && "rounded-full",
            es = "settings" === K && "rounded-button-toolbar",
            el = J && "gap-2 border border-primary-outline bg-transparent text-sm leading-5",
            ei = J && "catalog-compact" !== K && "rounded-full px-3",
            er = "catalog-compact" === K && "h-9 rounded-xl px-2",
            eo = "toolbar" === K && "h-9",
            ec = "settings-dialog" === K && "h-10",
            eu = "toolbar-action" === K && "h-token-button-composer",
            ed = "toolbar-compact" === K && "h-8 browser:h-9",
            ep =
              "sidebar" === K &&
              "sidebar-item h-[var(--height-token-row)] bg-background-secondary-soft-alpha pe-[var(--padding-row-cell-x,var(--padding-row-x))]",
            eg = "sidebar-header" === K && "h-9 shrink-0 gap-2 rounded-full bg-background-secondary-soft-alpha px-3",
            em = "catalog" === K && "h-14 gap-3 rounded-xl border border-primary-outline bg-surface px-5",
            e_ =
              "catalog-filter" === K && "h-12 gap-3 rounded-xl border border-primary-outline bg-surface-secondary px-4",
            eh =
              "discovery" === K &&
              "h-12.5 gap-2 rounded-full border border-primary-outline bg-surface-card px-3 text-sm leading-5"
          x[0] !== A ||
          x[1] !== ei ||
          x[2] !== er ||
          x[3] !== eo ||
          x[4] !== ec ||
          x[5] !== eu ||
          x[6] !== ed ||
          x[7] !== ep ||
          x[8] !== eg ||
          x[9] !== em ||
          x[10] !== e_ ||
          x[11] !== eh ||
          x[12] !== ee ||
          x[13] !== et ||
          x[14] !== en ||
          x[15] !== ea ||
          x[16] !== es ||
          x[17] !== el
            ? ((t = (0, l.A)(
                "no-drag flex items-center py-0 text-base leading-[18px]",
                ee,
                et,
                en,
                ea,
                es,
                el,
                ei,
                er,
                eo,
                ec,
                eu,
                ed,
                ep,
                eg,
                em,
                e_,
                eh,
                A,
              )),
              (x[0] = A),
              (x[1] = ei),
              (x[2] = er),
              (x[3] = eo),
              (x[4] = ec),
              (x[5] = eu),
              (x[6] = ed),
              (x[7] = ep),
              (x[8] = eg),
              (x[9] = em),
              (x[10] = e_),
              (x[11] = eh),
              (x[12] = ee),
              (x[13] = et),
              (x[14] = en),
              (x[15] = ea),
              (x[16] = es),
              (x[17] = el),
              (x[18] = t))
            : (t = x[18])
          let ef = "sidebar-header" === K || void 0
          ;(x[19] !== Q || x[20] !== J || x[21] !== V || x[22] !== K
            ? ((n =
                "sidebar" === K
                  ? (0, a.jsx)(c.B, { icon: (0, a.jsx)(o.A, { className: "icon-sm text-secondary" }) })
                  : (0, a.jsxs)("span", {
                      className: (0, l.A)("flex shrink-0 items-center justify-center", Q && "aspect-square h-full"),
                      children: [
                        J &&
                          (0, a.jsx)(d.b5, {
                            icon: { 16: u.QmT, 20: u.zcw },
                            className: "tertiary" === V ? "text-tertiary" : "text-secondary",
                          }),
                        "discovery" === K && (0, a.jsx)(u.zcw, {}),
                        !J &&
                          "discovery" !== K &&
                          ("sidebar-header" === K || Q
                            ? (0, a.jsx)(u.QmT, { className: "text-secondary" })
                            : (0, a.jsx)(o.A, { className: "icon-sm text-secondary" })),
                      ],
                    })),
              (x[19] = Q),
              (x[20] = J),
              (x[21] = V),
              (x[22] = K),
              (x[23] = n))
            : (n = x[23]),
            x[24] !== b || x[25] !== L
              ? ((p = (0, a.jsx)("label", { className: "sr-only", htmlFor: b, children: L })),
                (x[24] = b),
                (x[25] = L),
                (x[26] = p))
              : (p = x[26]))
          let ey = "discovery" === K ? "placeholder:text-default" : "placeholder:text-tertiary",
            ex = J || Q || "discovery" === K ? "text-sm leading-5" : "text-base leading-[18px]",
            eb = "discovery" === K && "tracking-[-0.15px] max-md:text-base"
          return (
            x[27] !== ey || x[28] !== ex || x[29] !== eb
              ? ((g = (0, l.A)(
                  "min-w-0 flex-1 bg-transparent text-default outline-none select-text [&::placeholder]:select-none",
                  ey,
                  ex,
                  eb,
                )),
                (x[27] = ey),
                (x[28] = ex),
                (x[29] = eb),
                (x[30] = g))
              : (g = x[30]),
            x[31] !== B
              ? ((m = (e) => {
                  B(e.target.value)
                }),
                (x[31] = B),
                (x[32] = m))
              : (m = x[32]),
            x[33] !== T ||
            x[34] !== E ||
            x[35] !== I ||
            x[36] !== j ||
            x[37] !== w ||
            x[38] !== C ||
            x[39] !== b ||
            x[40] !== S ||
            x[41] !== P ||
            x[42] !== O ||
            x[43] !== k ||
            x[44] !== G ||
            x[45] !== R ||
            x[46] !== D ||
            x[47] !== U ||
            x[48] !== X ||
            x[49] !== H ||
            x[50] !== g ||
            x[51] !== m
              ? ((_ = (0, a.jsx)(
                  "input",
                  {
                    "aria-activedescendant": T,
                    "aria-autocomplete": E,
                    "aria-controls": I,
                    "aria-expanded": j,
                    autoFocus: w,
                    id: b,
                    ref: X,
                    className: g,
                    autoComplete: "off",
                    disabled: C,
                    maxLength: O,
                    readOnly: U,
                    role: P,
                    type: "text",
                    value: H,
                    onChange: m,
                    onFocus: k,
                    onInput: G,
                    onKeyDown: R,
                    placeholder: D,
                  },
                  S,
                )),
                (x[33] = T),
                (x[34] = E),
                (x[35] = I),
                (x[36] = j),
                (x[37] = w),
                (x[38] = C),
                (x[39] = b),
                (x[40] = S),
                (x[41] = P),
                (x[42] = O),
                (x[43] = k),
                (x[44] = G),
                (x[45] = R),
                (x[46] = D),
                (x[47] = U),
                (x[48] = X),
                (x[49] = H),
                (x[50] = g),
                (x[51] = m),
                (x[52] = _))
              : (_ = x[52]),
            x[53] !== N ||
            x[54] !== C ||
            x[55] !== Z ||
            x[56] !== q ||
            x[57] !== Q ||
            x[58] !== B ||
            x[59] !== X ||
            x[60] !== H ||
            x[61] !== K
              ? ((h =
                  q && H.length > 0
                    ? (0, a.jsx)("button", {
                        disabled: C,
                        "aria-label":
                          N ?? Z.formatMessage({ id: "skills.pageSearchInput.clear", defaultMessage: "Clear search" }),
                        className: (0, l.A)(
                          "flex shrink-0 cursor-interaction items-center justify-center text-secondary hover:text-default",
                          "sidebar" === K && "size-6",
                          Q && "aspect-square h-full rounded-full",
                        ),
                        type: "button",
                        onClick: () => {
                          ;(X.current?.focus(), B(""))
                        },
                        children: (0, a.jsx)(u.YwO, {}),
                      })
                    : null),
                (x[53] = N),
                (x[54] = C),
                (x[55] = Z),
                (x[56] = q),
                (x[57] = Q),
                (x[58] = B),
                (x[59] = X),
                (x[60] = H),
                (x[61] = K),
                (x[62] = h))
              : (h = x[62]),
            x[63] !== Y
              ? ((f = null == Y ? null : (0, a.jsx)("div", { className: "flex shrink-0 items-center", children: Y })),
                (x[63] = Y),
                (x[64] = f))
              : (f = x[64]),
            x[65] !== F ||
            x[66] !== t ||
            x[67] !== ef ||
            x[68] !== n ||
            x[69] !== p ||
            x[70] !== _ ||
            x[71] !== h ||
            x[72] !== f
              ? ((y = (0, a.jsxs)("div", {
                  className: t,
                  "data-sidebar-header-search": ef,
                  children: [n, p, _, F, h, f],
                })),
                (x[65] = F),
                (x[66] = t),
                (x[67] = ef),
                (x[68] = n),
                (x[69] = p),
                (x[70] = _),
                (x[71] = h),
                (x[72] = f),
                (x[73] = y))
              : (y = x[73]),
            y
          )
        },
      },
    )
  },
  Ssp7(e, t, n) {
    var a = n("yIgO"),
      s = n("ASxG")
    n.d(
      t,
      {},
      {
        k: function (e, t, n) {
          let {
            canRedeemGiftCard: s,
            shouldShowWallet: l,
            usdBalance: i,
          } = (0, a.pK)(
            null == e
              ? void 0
              : {
                  hasCustomerObject: e.account.processor?.a001?.has_customer_object === !0,
                  hasPaidSubscription: !0 === e.entitlement.has_active_subscription,
                  billingCurrency: e.entitlement.billing_currency,
                },
            t,
            { countryRestrictionsEnabled: n.restrictionsEnabled, isCountryEligible: n.countryEligible },
          )
          return { canRedeem: s, showWallet: l, usdBalance: i }
        },
        x: function (e) {
          let t = e.getLayer("225453312"),
            n = t.get("redemption_country_restrictions_enabled", !1),
            a = e.getContext().user?.country?.trim().toUpperCase(),
            l = s
              .YOg(s.YjP().catch(""))
              .catch([])
              .parse(t.get("redemption_eligible_countries", ["US"]))
              .map((e) => e.trim().toUpperCase())
          return {
            restrictionsEnabled: n,
            countryEligible: !n || (null != a && l.includes(a)),
            usOnly: l.length > 0 && l.every((e) => "US" === e),
          }
        },
      },
    )
  },
  qpTs(e, t, n) {
    var a = n("fo2r"),
      s = n("SPnB"),
      l = n("CSxw"),
      i = n("OWtl"),
      r = n("hZax"),
      o = n("OMIV"),
      c = n("fEjy")
    let u = (0, a.SZ)(
      i.u,
      ({ get: e }) => d(e(s.PO), e(o.M9), e(o.RS)),
      ({ get: e, set: t }) => {
        let n = e(o.M9),
          a = e(s.PO),
          l = e(o.RS)
        if (null == n) return
        let i = () => t(d(a, n, l))
        return (n.on("values_updated", i), () => n.off("values_updated", i))
      },
    )
    function d(e, t, n, a = !0) {
      if (
        (0, l.$t)() ||
        null == t ||
        n ||
        e.authLoading ||
        e.accountLoading ||
        "chatgpt" !== e.authMethod ||
        !0 !== e.hasChatGptToken ||
        null == e.accountId ||
        null == e.userId ||
        e.authenticatedAccountId !== e.accountId ||
        e.authenticatedUserId !== e.userId
      )
        return !1
      let s = t.getContext().user
      return (
        s.userID === e.userId &&
        (s.customIDs?.account_id ?? s.custom?.account_id) === e.accountId &&
        (0, r.XM)(t, "1112993408", { disableExposureLog: !0 }).get("use_embedded_checkout", !1) &&
        t.checkGate(c.S7, { disableExposureLog: a }) &&
        (0, r.XM)(t, c.b5, { disableExposureLog: a }).get("use_in_app_pricing", !1)
      )
    }
    n.d(
      t,
      {},
      {
        B: u,
        S: function (e, { disableExposureLog: t = !0 } = {}) {
          return d(e.get(s.PO), e.get(o.M9), e.get(o.RS), t)
        },
      },
    )
  },
  MFJq(e, t, n) {
    var a = n("ASxG"),
      s = n("LjYy")
    let l = "best_plan_view_plans",
      i = a.k5n(["personal", "business"]),
      r = a.k5n(["go", "plus", "pro", "prolite", "promax", "team"])
    n.d(
      t,
      {},
      {
        S: function (e) {
          let t,
            n,
            a = new URLSearchParams(e),
            o = r.safeParse(a.get("highlight_plan") ?? a.get("plan")).data
          return (
            null != o && (t = "team" === o ? "business" : "personal"),
            "promax" === o
              ? (n = s.x.PROMAX)
              : "pro" === a.get("highlight_plan") && "2x" === a.get("pro_variant") && (n = s.x.PRO),
            {
              defaultTab: i.safeParse(a.get("cta_tab")).data ?? t ?? i.safeParse(a.get("default_tab")).data,
              expandPersonalComparison: a.get("source") === l && "personal" === a.get("cta_tab") && null == o,
              highlightPlan: "prolite" === o || "promax" === o ? "pro" : o,
              defaultProPlan: n,
            }
          )
        },
        x: l,
      },
    )
  },
  LwKq(e, t, n) {
    var a = n("SmRD")
    n.d(
      t,
      {},
      {
        U: async function ({ controllerOnly: e = !1 } = {}) {
          let [t] = await Promise.all([
            Promise.all([n.e(967847), n.e(883809), n.e(81037)]).then(() => n("k8Aj")),
            e ? void 0 : a.h.preload(),
          ])
          return t
        },
      },
    )
  },
  SmRD(e, t, n) {
    let a = (0, n("Bbed")._)(
      async () =>
        (await Promise.all([n.e(260379), n.e(701470), n.e(229152)]).then(() => n("Yrys"))).PricingPlanComparison,
      { suspendToParent: !0, propagateLoadError: !0 },
    )
    n.d(t, {}, { h: a })
  },
  H5SE(e, t, n) {
    n.d(t, { j: () => C })
    var a = n("niyd"),
      s = n("NwSQ"),
      l = n("Qiwg"),
      i = n("yTh6"),
      r = n("V6y6"),
      o = n("fo2r"),
      c = n("AApV"),
      u = n("To5n"),
      d = n("O0M0"),
      p = n("SPnB"),
      g = n("z3Js"),
      m = n("Ot7V"),
      _ = n("QpGz"),
      h = n("Cm1Y"),
      f = n("AleY")
    n("LwKq")
    var y = n("SXZ1"),
      x = n("OWtl"),
      b = n("hZax"),
      v = n("ilGw"),
      A = n("LjYy"),
      T = n("AKNp"),
      E = n("qpTs"),
      I = n("laUo"),
      j = n("MFJq"),
      w = n("DVML"),
      N = n("jUaO")
    function C() {
      let e,
        t,
        n = (0, a.c)(11),
        C = (0, u.zy)(),
        P = (0, u.Zp)(),
        M = (0, c.useContext)(u.hf)?.router,
        L = (0, c.useContext)(d.c),
        O = (0, c.useContext)(r.v4),
        k = (0, o.gh)(x.u),
        G = (0, b.cn)(),
        R = (0, h.b6)()
      n[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = { logExposure: !0 }), (n[0] = e)) : (e = n[0])
      let B = (0, _.q)(e)
      return (
        n[1] !== L ||
        n[2] !== M ||
        n[3] !== B ||
        n[4] !== C ||
        n[5] !== P ||
        n[6] !== O ||
        n[7] !== k ||
        n[8] !== G ||
        n[9] !== R
          ? ((t = (e) => {
              let {
                  awaitNavigation: t,
                  chatGptContext: n,
                  clearPromoCampaign: a,
                  clearPromotionalCodes: r,
                  currentPlan: o,
                  clearPlanSelection: c,
                  contextualUpsellId: d,
                  defaultTab: _,
                  targetPlan: h,
                  preferredProTier: x,
                  planComparison: O,
                  rejoinProVariant: D,
                  goRejoinPlus: U,
                  event: H,
                  getPricingUrl: W,
                  nativeSurfaceTabOverride: F,
                  returnLocation: Y,
                  source: z,
                } = e,
                q = void 0 !== r && r,
                V = void 0 === Y ? C : Y,
                { authMethod: K, accountId: Z, userId: $, isLoading: X } = L ?? {},
                Q = "chatgpt" === K && null != Z && null != $,
                J = null != H && (H.ctrlKey || H.metaKey || H.shiftKey || H.altKey || 1 === H.button),
                ee = null == D ? null : (0, N.bA)(k.get(p.PO), Z),
                et =
                  o === A.x.PLUS && null != ee && null != D && n?.promoCampaignId == null && n?.view == null
                    ? (0, N.Bu)({ variant: D, ...ee })
                    : void 0,
                en = null == et ? h : "pro"
              q && (0, l.dI)()
              let ea = null
              if (!J && Q && !X && !G.isLoading) {
                let e = k.get(p.PO)
                if (e.accountId === Z && e.userId === $) {
                  let e = null == n ? S(W()) : (0, T.K5)(n)
                  null != e &&
                    (0, E.S)(k, { disableExposureLog: !1 }) &&
                    ((0, b.XM)(G.client, "1112993408").get("use_embedded_checkout", !1),
                    e.set("source", "codex_app_embedded"),
                    (ea = e))
                }
              }
              if ("genui-plan-questions" === z && null != x && null == ea) return
              if (null != ea) {
                let e = null == ea && null == n ? W() : null,
                  l = null == e ? null : (0, g._X)(e, { allowMarketingFallback: null != en }),
                  r = ea
                if (
                  (null == r && null != n ? (r = (0, T.K5)(n)) : null != l && (r = new URL(l).searchParams), null != r)
                ) {
                  null != en &&
                    (r.set("highlight_plan", "prolite" === en ? "pro" : en),
                    r.set("cta_tab", "team" === en ? "business" : "personal"))
                  let e = new URLSearchParams(V.search)
                  if ((e.delete("plus_checkout_rerun_return"), c))
                    for (let t of ["default_tab", "highlight_plan", "plan", "pro_variant"]) e.delete(t)
                  if (
                    (void 0 !== a &&
                      a &&
                      (e.delete("promo_campaign"), e.delete("require_promo"), e.delete("codex_promo_handoff")),
                    q && (e.delete("promoCode"), e.delete("referralCode")),
                    null != n)
                  )
                    for (let t of [
                      "account-payment-modal-view",
                      "gift_modal_plan",
                      "codex_checkout_origin",
                      "codex_upsell_context",
                      "codex_source_thread",
                      "codex_promo_handoff",
                    ])
                      e.delete(t)
                  for (let t of new Set(r.keys())) for (let n of (e.delete(t), r.getAll(t))) e.append(t, n)
                  let p = en ?? n?.targetPlan
                  "pro" === p && "genui-plan-questions" !== z
                    ? e.set("pro_variant", "2x")
                    : "prolite" === p && e.delete("pro_variant")
                  let h = (function ({
                      params: e,
                      requestedSearch: t,
                      defaultTab: n,
                      planComparison: a,
                      currentPlan: s,
                      isDesktopPricing: l,
                      nativeSurfaceTabOverride: i,
                    }) {
                      let r = (0, j.S)(t.toString()).defaultTab ?? n
                      if (
                        ("personal" === a || "business" === a ? (r = a) : "general" === a && (r = void 0),
                        null != s &&
                          s !== A.x.FREE &&
                          ((s !== A.x.PLUS && s !== A.x.GO) || l || null != i) &&
                          (r = i ?? r ?? (s === A.x.FREE_WORKSPACE ? "business" : "personal")),
                        null != a)
                      )
                        (e.delete("cta_tab"), e.get("source") === j.x && e.delete("source"))
                      else if (null != r) e.set("cta_tab", r)
                      else for (let t of ["cta_tab", "default_tab", "highlight_plan", "plan"]) e.delete(t)
                      return r
                    })({
                      params: e,
                      requestedSearch: r,
                      defaultTab: _,
                      planComparison: O,
                      currentPlan: o,
                      isDesktopPricing: null != ea,
                      nativeSurfaceTabOverride: F,
                    }),
                    f = (0, g.Q7)({ ...V, hash: "#pricing" }),
                    b = (0, w.sh)({ pathname: f ? V.pathname : "/", search: `?${e}` })
                  if (J) {
                    let e = (0, g._X)((0, u.AO)(b)) ?? l ?? (0, g._X)((0, u.AO)((0, w.sh)()))
                    null != e && (0, m.PQ)({ event: H, href: e, initiator: "open_in_browser_bridge" })
                  } else {
                    H?.preventDefault()
                    let n = V.state ?? null,
                      a = {
                        state: {
                          ...(null == d ? {} : { contextualUpsellId: d }),
                          ...(null == et ? {} : { rejoinPro: et }),
                          defaultTab: h,
                          ...(null == O ? {} : { planComparison: O }),
                          returnPath:
                            "#pricing" === V.hash || V.pathname === w.rk
                              ? (n?.returnPath ?? `${V.pathname}${V.search}`)
                              : (0, u.AO)(V),
                          source: z,
                          ...(null == U ? {} : { goRejoinPlus: U }),
                        },
                      }
                    if (Q) {
                      ;("genui-plan-questions" === z &&
                        "pro" === p &&
                        null != x &&
                        (a.state.proReview = { accountId: Z, userId: $, tier: x }),
                        null != ea && (a.state.desktopCheckout = { accountId: Z, userId: $ }))
                      let t = (0, i.SD)(Object.fromEntries(e))
                      if (null != t) {
                        for (let n of ((a.state.upgradeContext = {
                          accountId: Z,
                          userId: $,
                          context: t,
                          search: b.search,
                        }),
                        i.bl))
                          e.delete(n)
                        let n = e.toString()
                        n === new URLSearchParams(V.search).toString()
                          ? (b.search = V.search)
                          : (b.search = "" === n ? "" : `?${n}`)
                      }
                    }
                    if (
                      (null != ea ||
                        !f ||
                        "#pricing" === V.hash ||
                        !Q ||
                        X ||
                        null != U ||
                        null != k.get(y.UP) ||
                        (0, s._$)(e) ||
                        (e.has("promo_campaign") && "team-1-month-free" !== e.get("promo_campaign")) ||
                        [
                          "from_webview",
                          "promoCode",
                          "referralCode",
                          "seat_offer",
                          "account-payment-modal-view",
                          "gift_modal_plan",
                        ].some((t) => e.has(t)) ||
                        (a.state.upgradeEntry = { accountId: Z, userId: $ }),
                      t)
                    )
                      return null != M ? M.navigate(b, a) : P(b, a)
                    P(b, a)
                  }
                  return
                }
                if (null == e) return
                null != H
                  ? (0, m.PQ)({ event: H, href: e, initiator: "open_in_browser_bridge" })
                  : (0, m.E0)({ href: e, initiator: "open_in_browser_bridge" })
                return
              }
              let es = (e) => {
                let t = k.get(f.f)
                if (!t || null == S(e)) return e
                let n = new URL(e)
                return ((0, f.s)(n, t), n.href)
              }
              if (null != n) {
                let e = () => es((0, v.E)((0, T.XN)(n)))
                !J && R({ currentPlan: (0, I.m6)(o)?.pricePlan, getUrl: e, state: { returnPath: (0, u.AO)(V) } })
                  ? H?.preventDefault()
                  : null != H
                    ? (0, m.PQ)({ event: H, href: e(), initiator: "open_in_browser_bridge" })
                    : (0, m.E0)({ href: e(), initiator: "open_in_browser_bridge" })
                return
              }
              if (
                R({
                  currentPlan: (0, I.m6)(o)?.pricePlan,
                  getUrl: () => es(c ? W() : B()),
                  state: { returnPath: (0, u.AO)(V) },
                })
              )
                return void H?.preventDefault()
              let el = es((0, v.E)(W()))
              null != H
                ? (0, m.PQ)({ event: H, href: el, initiator: "open_in_browser_bridge" })
                : (0, m.E0)({ href: el, initiator: "open_in_browser_bridge" })
            }),
            (n[1] = L),
            (n[2] = M),
            (n[3] = B),
            (n[4] = C),
            (n[5] = P),
            (n[6] = O),
            (n[7] = k),
            (n[8] = G),
            (n[9] = R),
            (n[10] = t))
          : (t = n[10]),
        t
      )
    }
    function S(e) {
      let t
      try {
        t = new URL(e, "https://chatgpt.com")
      } catch {
        return null
      }
      if (
        !["https://chatgpt.com", "https://chatgpt-staging.com"].includes(t.origin) ||
        "" !== t.username ||
        "" !== t.password
      )
        return null
      let n = (0, g.h8)(t, { allowMarketingFallback: !0 }) ?? ((0, g.Q7)(t) ? t : null)
      return n?.hash === "#pricing" ? new URLSearchParams(n.search) : null
    }
  },
  QpGz(e, t, n) {
    var a = n("aTcy"),
      s = n("ilGw")
    n.d(
      t,
      {},
      {
        q: function (e) {
          return () => (0, s.E)(a.Wf)
        },
      },
    )
  },
  Cm1Y(e, t, n) {
    var a = n("niyd"),
      s = n("OAko"),
      l = n("CSxw"),
      i = n("TL6G"),
      r = n("hZax"),
      o = n("vV6o")
    function c(e, t, n) {
      let s,
        l = (0, a.c)(5),
        i = void 0 === t ? "use_embedded_checkout" : t,
        o = void 0 !== n && n,
        c = (0, r.AS)()
      return (
        l[0] !== e || l[1] !== i || l[2] !== o || l[3] !== c
          ? ((s = (t) => u({ ...t, accountId: e, layerParameter: i, skipExperimentGate: o, statsigClient: c })),
            (l[0] = e),
            (l[1] = i),
            (l[2] = o),
            (l[3] = c),
            (l[4] = s))
          : (s = l[4]),
        s
      )
    }
    function u({
      accountId: e,
      currentPlan: t,
      getUrl: n,
      layerParameter: a = "use_embedded_checkout",
      skipExperimentGate: s = !1,
      state: c,
      statsigClient: d,
    }) {
      if ((0, l.$t)() || (!s && !(0, r.XM)(d, "1112993408").get(a, !1))) return !1
      let p = new URL(n())
      return (
        p.searchParams.set("source", "codex_app_embedded"),
        i.O1.dispatchHostMessage({
          type: "navigate-to-route",
          path: (0, o.Nn)({ accountId: e, currentPlan: t, url: p.toString() }),
          replace: !0,
          state: c,
        }),
        !0
      )
    }
    n.d(
      t,
      {},
      {
        Bl: u,
        ai: c,
        b6: function () {
          let { data: e } = (0, s.YL)()
          return c(e?.structure === "personal" ? "personal" : e?.id)
        },
      },
    )
  },
  MkSs(e, t, n) {
    n.d(t, { ConsumerBillingSettings: () => th })
    var a = n("alUj"),
      s = n("niyd"),
      l = n("GaEn"),
      i = n("Qj3r"),
      r = n("fo2r"),
      o = n("AApV"),
      c = n("Uokk"),
      u = n("To5n"),
      d = n("h6fL"),
      p = n("OAko"),
      g = n("JGV6"),
      m = n("laUo"),
      _ = n("On09"),
      h = n("OWtl"),
      f = n("jxU8"),
      y = n("QyE3"),
      x = n("hZax"),
      b = n("evRn"),
      v = n("XQoA"),
      A = n("V6y6"),
      T = n("wBBm"),
      E = n("VsZQ"),
      I = n("quHO"),
      j = n("Kwur"),
      w = n("MM0V"),
      N = n("ygO2"),
      C = n("NXhR"),
      S = n("fUne"),
      P = n("mUDD"),
      M = n("zLIa"),
      L = n("SGsN"),
      O = n("F0xz"),
      k = n("AKNp"),
      G = n("H5SE"),
      R = n("pO0d"),
      B = n("BSnr"),
      D = n("AWNZ"),
      U = n("ZEx5"),
      H = n("UgZO"),
      W = n("bIvi"),
      F = n("eShZ"),
      Y = n("FU68"),
      z = n("YoTg"),
      q = n("Mu1y"),
      V = n("J8AE"),
      K = n("hWuQ"),
      Z = (e) =>
        (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 24,
          height: 24,
          fill: "none",
          viewBox: "0 0 24 24",
          ...e,
          children: [
            (0, a.jsx)("path", {
              fill: "#00B194",
              d: "M7 6.009c0-2.245 1.756-4 4-4h2c2.244 0 4 1.755 4 4v1h-2v-1c0-1.122-.878-2-2-2h-2c-1.122 0-2 .878-2 2v1H7v-1Z",
            }),
            (0, a.jsx)("path", {
              fill: "#00B194",
              fillRule: "evenodd",
              d: "M22 10.8v6.209c0 2.21-1.789 4-4 4H6c-2.211 0-4-1.79-4-4v-6.21h20Z",
              clipRule: "evenodd",
            }),
            (0, a.jsx)("path", {
              fill: "#FFEFA0",
              d: "M14 15.504v-1.469h-4v1.469c0 .611.389 1 1 1h2c.611 0 1-.389 1-1Z",
            }),
            (0, a.jsx)("path", {
              fill: "#2EC9B0",
              d: "M4.433 14.035c-1.366 0-2.433-.978-2.433-2.21v-1.81c0-2.245 1.756-4 4-4h12c2.244 0 4 1.755 4 4v1.81c0 1.232-1.067 2.21-2.433 2.21H4.433Z",
            }),
          ],
        })
    function $(e) {
      let t,
        n,
        l,
        i,
        r,
        d,
        p,
        g,
        m,
        _,
        h,
        f,
        y,
        x,
        b,
        v,
        A,
        T,
        E = (0, s.c)(45),
        { workspaceRequest: I, receipt: j } = e,
        N = (0, u.Zp)(),
        [C, M] = (0, o.useState)(!1),
        L = j ? "receipt_sent" : "receipt_settings"
      E[0] !== C || E[1] !== j?.onClose || E[2] !== I
        ? ((t = C
            ? (0, a.jsx)(V.BusinessWorkspaceRequestModal, { ...I, onDismiss: j?.onClose ?? (() => M(!1)) })
            : null),
          (E[0] = C),
          (E[1] = j?.onClose),
          (E[2] = I),
          (E[3] = t))
        : (t = E[3])
      let O = t,
        k = `business_workspace_buy_${L}`,
        G = j ? "primary" : "outline"
      ;(E[4] !== N ? ((n = () => void N("/buy-business")), (E[4] = N), (E[5] = n)) : (n = E[5]),
        E[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(c.A, { id: "settings.invoiceExpensing.buyForTeam", defaultMessage: "Buy for your team" })),
            (E[6] = l))
          : (l = E[6]),
        E[7] !== k || E[8] !== G || E[9] !== n
          ? ((i = (0, a.jsx)(K.g, {
              sourceLocation: k,
              color: G,
              size: "actionSm",
              radius: "full",
              onClick: n,
              children: l,
            })),
            (E[7] = k),
            (E[8] = G),
            (E[9] = n),
            (E[10] = i))
          : (i = E[10]))
      let R = `business_workspace_request_${L}`,
        B = j ? "outline" : "ghost"
      ;(E[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = () => M(!0)),
          (r = (0, a.jsx)(c.A, { id: "settings.invoiceExpensing.askToBuy", defaultMessage: "Ask someone to buy" })),
          (E[11] = r),
          (E[12] = d))
        : ((r = E[11]), (d = E[12])),
        E[13] !== R || E[14] !== B
          ? ((p = (0, a.jsx)(K.g, {
              sourceLocation: R,
              color: B,
              size: "actionSm",
              radius: "full",
              onClick: d,
              children: r,
            })),
            (E[13] = R),
            (E[14] = B),
            (E[15] = p))
          : (p = E[15]),
        E[16] !== p || E[17] !== i
          ? ((g = (0, a.jsxs)("div", { className: "flex flex-wrap gap-2", children: [i, p] })),
            (E[16] = p),
            (E[17] = i),
            (E[18] = g))
          : (g = E[18]))
      let D = g
      if (!j) {
        let e, t, n
        return (
          E[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(c.A, {
                id: "settings.invoiceExpensing.businessName",
                defaultMessage: "ChatGPT Business",
              })),
              (E[19] = e))
            : (e = E[19]),
          E[20] !== D
            ? ((t = (0, a.jsx)(w.l, { variant: "settings", wrapCtas: !0, content: e, customCtas: D })),
              (E[20] = D),
              (E[21] = t))
            : (t = E[21]),
          E[22] !== O || E[23] !== t
            ? ((n = (0, a.jsxs)(a.Fragment, { children: [t, O] })), (E[22] = O), (E[23] = t), (E[24] = n))
            : (n = E[24]),
          n
        )
      }
      if (O) return O
      E[25] !== j.email
        ? ((m = (0, a.jsx)("strong", { className: "font-medium wrap-anywhere text-default", children: j.email })),
          (E[25] = j.email),
          (E[26] = m))
        : (m = E[26])
      let U = m
      return (
        E[27] !== j.onCloseAutoFocus
          ? ((_ = { onCloseAutoFocus: j.onCloseAutoFocus }), (E[27] = j.onCloseAutoFocus), (E[28] = _))
          : (_ = E[28]),
        E[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, a.jsx)(S.L3, {
              children: (0, a.jsx)(c.A, {
                id: "settings.invoiceExpensing.receiptSent",
                defaultMessage: "Receipt sent!",
              }),
            })),
            (E[29] = h))
          : (h = E[29]),
        E[30] !== U || E[31] !== j.autoForward
          ? ((f = (0, a.jsx)(P.c7, {
              title: h,
              subtitleTone: "secondary",
              subtitle: (0, a.jsx)(S.rr, {
                children: j.autoForward
                  ? (0, a.jsx)(c.A, {
                      id: "settings.invoiceExpensing.sentAndEnrolled",
                      defaultMessage: "This receipt and all future receipts will be sent to {email}.",
                      values: { email: U },
                    })
                  : (0, a.jsx)(c.A, {
                      id: "settings.invoiceExpensing.sentOnce",
                      defaultMessage: "This receipt will be sent to {email}.",
                      values: { email: U },
                    }),
              }),
            })),
            (E[30] = U),
            (E[31] = j.autoForward),
            (E[32] = f))
          : (f = E[32]),
        E[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, a.jsx)(Z, { "aria-hidden": !0, className: "size-8 shrink-0" })), (E[33] = y))
          : (y = E[33]),
        E[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)("h3", {
              children: (0, a.jsx)(c.A, {
                id: "settings.invoiceExpensing.getBusiness",
                defaultMessage: "Get ChatGPT Business",
              }),
            })),
            (E[34] = x))
          : (x = E[34]),
        E[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)("p", {
              className: "mt-1 mb-3 text-secondary",
              children: (0, a.jsx)(c.A, {
                id: "settings.invoiceExpensing.secureWorkspace",
                defaultMessage: "Work with your team in a secure workspace with company context.",
              }),
            })),
            (E[35] = b))
          : (b = E[35]),
        E[36] !== D
          ? ((v = (0, a.jsx)(P.OO, {
              spacing: "large",
              children: (0, a.jsxs)("aside", {
                className: "flex gap-4 rounded-2xl bg-secondary-soft-alpha p-4 text-sm",
                children: [y, (0, a.jsxs)("div", { className: "min-w-0", children: [x, b, D] })],
              }),
            })),
            (E[36] = D),
            (E[37] = v))
          : (v = E[37]),
        E[38] !== f || E[39] !== v
          ? ((A = (0, a.jsxs)(P.R4, { variant: "checkoutConfirmation", children: [f, v] })),
            (E[38] = f),
            (E[39] = v),
            (E[40] = A))
          : (A = E[40]),
        E[41] !== j.onClose || E[42] !== _ || E[43] !== A
          ? ((T = (0, a.jsx)(S.lG, { open: !0, size: "large", onOpenChange: j.onClose, contentProps: _, children: A })),
            (E[41] = j.onClose),
            (E[42] = _),
            (E[43] = A),
            (E[44] = T))
          : (T = E[44]),
        T
      )
    }
    var X = n("JeFr")
    class Q extends Error {}
    function J(e, t) {
      return t && e("3467508283").get("enabled", !1) ? t : null
    }
    function ee(e) {
      let t,
        n,
        l,
        u,
        d,
        p,
        g,
        m,
        _,
        f,
        y,
        b,
        v,
        j,
        C,
        S,
        P,
        M,
        W,
        F,
        V,
        K,
        Z = (0, s.c)(82),
        { accountId: Q, scrollToExpense: ee, onScrolled: en } = e,
        ea = (0, r.gh)(h.u),
        es = (0, E.A)()
      Z[0] !== Q ? ((t = (0, z.Z)(Q)), (Z[0] = Q), (Z[1] = t)) : (t = Z[1])
      let { data: el, isLoadingError: ei, refetch: er } = (0, i.I)(t)
      Z[2] !== el ? ((n = (0, X.canShowInvoiceExpensing)(el)), (Z[2] = el), (Z[3] = n)) : (n = Z[3])
      let eo = n,
        ec = (0, o.useRef)(null)
      ;(Z[4] !== en || Z[5] !== ee
        ? ((l = () => {
            ee && ec.current && (ec.current.scrollIntoView({ block: "center", behavior: "instant" }), en())
          }),
          (Z[4] = en),
          (Z[5] = ee),
          (Z[6] = l))
        : (l = Z[6]),
        Z[7] !== en || Z[8] !== ee || Z[9] !== eo
          ? ((u = [ee, eo, en]), (Z[7] = en), (Z[8] = ee), (Z[9] = eo), (Z[10] = u))
          : (u = Z[10]),
        (0, o.useEffect)(l, u))
      let eu = (0, o.useRef)(!1)
      ;(Z[11] !== ea || Z[12] !== eo
        ? ((d = () => {
            eo &&
              !eu.current &&
              ((eu.current = !0), (0, Y.A)(ea, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_SHOWN"))
          }),
          (p = [ea, eo]),
          (Z[11] = ea),
          (Z[12] = eo),
          (Z[13] = d),
          (Z[14] = p))
        : ((d = Z[13]), (p = Z[14])),
        (0, o.useEffect)(d, p))
      let [ed, ep] = (0, o.useState)(!1),
        eg = (0, o.useRef)(null),
        em = (0, G.j)(),
        { client: e_, getLayer: eh } = (0, x.cn)()
      Z[15] !== e_ || Z[16] !== el
        ? ((g = el?.enabled === !0 && null != el.destination && el.eligible && (0, k.ku)(e_, "invoice_expensing")),
          (Z[15] = e_),
          (Z[16] = el),
          (Z[17] = g))
        : (g = Z[17])
      let ef = g,
        ey = (0, r._U)(ef && (0, H.I)() ? I.N : null, "expense_receipts")
      Z[18] !== ey || Z[19] !== eh
        ? ((m = ey?.isSuccess ? J(eh, ey.data) : null), (Z[18] = ey), (Z[19] = eh), (Z[20] = m))
        : (m = Z[20])
      let ex = m,
        eb = (0, A.jE)(),
        ev = (0, o.useRef)(null)
      ;(Z[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = () => () => ev.current?.abort()), (_ = []), (Z[21] = _), (Z[22] = f))
        : ((_ = Z[21]), (f = Z[22])),
        (0, o.useEffect)(f, _),
        Z[23] !== Q || Z[24] !== ed || Z[25] !== es || Z[26] !== el?.enabled || Z[27] !== eb || Z[28] !== ea
          ? ((y = {
              networkMode: "always",
              mutationFn: async (e) => {
                let t = new AbortController()
                ev.current = t
                let n = await (0, z.S)(eb, Q, e, t.signal)
                !t.signal.aborted &&
                  ((0, Y.A)(ea, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_PREFERENCES_SAVED"),
                  el?.enabled &&
                    !n.enabled &&
                    (0, Y.A)(ea, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_RECURRING_DISABLED"),
                  ed &&
                    (ea
                      .get(L.Id)
                      .success(
                        es.formatMessage({
                          id: "settings.invoiceExpensing.saved",
                          defaultMessage: "Receipt email preferences saved",
                        }),
                      ),
                    ep(!1)))
              },
              retry: !1,
            }),
            (Z[23] = Q),
            (Z[24] = ed),
            (Z[25] = es),
            (Z[26] = el?.enabled),
            (Z[27] = eb),
            (Z[28] = ea),
            (Z[29] = y))
          : (y = Z[29]))
      let { mutate: eA, isPending: eT, isError: eE, reset: eI } = (0, T.n)(y)
      if (ei) {
        let e
        return (
          Z[30] !== er ? ((e = (0, a.jsx)(q.E, { onRetry: () => void er() })), (Z[30] = er), (Z[31] = e)) : (e = Z[31]),
          e
        )
      }
      return eo
        ? (Z[32] === Symbol.for("react.memo_cache_sentinel")
            ? ((b = (0, a.jsx)(B.X.Header, {
                title: (0, a.jsx)("span", {
                  ref: ec,
                  children: (0, a.jsx)(c.A, { ...X.billingSearchMessages.expense }),
                }),
              })),
              (Z[32] = b))
            : (b = Z[32]),
          Z[33] !== ed ||
          Z[34] !== eT ||
          Z[35] !== eA ||
          Z[36] !== el.destination ||
          Z[37] !== el.eligible ||
          Z[38] !== el.enabled ||
          Z[39] !== eI ||
          Z[40] !== ea
            ? ((v = (0, a.jsx)(R.GC, {
                entry: X.invoiceExpensingEntry,
                controlSizing: "content",
                control: (e) =>
                  (0, a.jsx)(O.l, {
                    ...e,
                    checked: !0 === el.enabled,
                    disabled: eT || ed || (!el.eligible && !el.enabled),
                    onClick: (e) => {
                      eg.current = e.currentTarget
                    },
                    onChange: (e) => {
                      e && null == el.destination
                        ? (eI(),
                          (0, Y.A)(ea, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_OPENED"),
                          ep(!0))
                        : eA({ destination: el.destination ?? null, enabled: e })
                    },
                  }),
              })),
              (Z[33] = ed),
              (Z[34] = eT),
              (Z[35] = eA),
              (Z[36] = el.destination),
              (Z[37] = el.eligible),
              (Z[38] = el.enabled),
              (Z[39] = eI),
              (Z[40] = ea),
              (Z[41] = v))
            : (v = Z[41]),
          Z[42] !== eT ||
          Z[43] !== el.destination ||
          Z[44] !== el.eligible ||
          Z[45] !== el.enabled ||
          Z[46] !== eI ||
          Z[47] !== ea
            ? ((j = el.enabled
                ? (0, a.jsx)(D.ic, {
                    label: (0, a.jsx)(c.A, { id: "settings.invoiceExpensing.workEmail", defaultMessage: "Work email" }),
                    description: (0, a.jsx)("span", {
                      className: "block truncate select-text",
                      title: el.destination ?? void 0,
                      children: el.destination,
                    }),
                    controlSizing: "content",
                    control: (0, a.jsx)(N.$, {
                      color: "secondary",
                      size: "toolbar",
                      disabled: eT || !el.eligible,
                      onClick: (e) => {
                        ;((eg.current = e.currentTarget),
                          eI(),
                          (0, Y.A)(ea, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_OPENED"),
                          ep(!0))
                      },
                      children: (0, a.jsx)(c.A, { id: "settings.invoiceExpensing.edit", defaultMessage: "Edit" }),
                    }),
                  })
                : null),
              (Z[42] = eT),
              (Z[43] = el.destination),
              (Z[44] = el.eligible),
              (Z[45] = el.enabled),
              (Z[46] = eI),
              (Z[47] = ea),
              (Z[48] = j))
            : (j = Z[48]),
          Z[49] !== v || Z[50] !== j
            ? ((C = (0, a.jsxs)(U.t, { children: [v, j] })), (Z[49] = v), (Z[50] = j), (Z[51] = C))
            : (C = Z[51]),
          Z[52] !== el.eligible || Z[53] !== el.enabled
            ? ((S =
                el.enabled && !el.eligible
                  ? (0, a.jsx)(B.X.Footer, {
                      children: (0, a.jsx)(c.A, {
                        id: "settings.invoiceExpensing.paused",
                        defaultMessage: "Automatic emails are paused for your current plan",
                      }),
                    })
                  : null),
              (Z[52] = el.eligible),
              (Z[53] = el.enabled),
              (Z[54] = S))
            : (S = Z[54]),
          Z[55] !== ed || Z[56] !== eE
            ? ((P =
                eE && !ed
                  ? (0, a.jsx)("p", {
                      role: "alert",
                      className: "text-sm text-warning",
                      children: (0, a.jsx)(c.A, {
                        id: "settings.invoiceExpensing.toggleFailed",
                        defaultMessage: "We couldn\u2019t confirm your preference was saved. Please try again.",
                      }),
                    })
                  : null),
              (Z[55] = ed),
              (Z[56] = eE),
              (Z[57] = P))
            : (P = Z[57]),
          Z[58] !== ex ? ((M = ex && (0, a.jsx)($, { workspaceRequest: ex })), (Z[58] = ex), (Z[59] = M)) : (M = Z[59]),
          Z[60] !== em || Z[61] !== ea || Z[62] !== ef || Z[63] !== ex
            ? ((W =
                ef && !ex
                  ? (0, a.jsx)(w.l, {
                      variant: "settings",
                      content: (0, a.jsx)(c.A, {
                        id: "settings.invoiceExpensing.businessPrompt",
                        defaultMessage: "Using ChatGPT with your team?",
                      }),
                      primaryCtaText: (0, a.jsx)(c.A, {
                        id: "settings.invoiceExpensing.exploreBusiness",
                        defaultMessage: "Explore Business",
                      }),
                      onPrimaryCtaClick: (e) => {
                        ;((0, Y.A)(
                          ea,
                          "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_EXPLORE_BUSINESS_CLICKED",
                        ),
                          em({
                            currentPlan: null,
                            chatGptContext: { openModalLocation: "invoice_expensing", targetPlan: "team" },
                            defaultTab: "business",
                            nativeSurfaceTabOverride: "business",
                            targetPlan: "team",
                            source: "consumer_billing_invoice_expensing",
                            event: e,
                          }))
                      },
                    })
                  : null),
              (Z[60] = em),
              (Z[61] = ea),
              (Z[62] = ef),
              (Z[63] = ex),
              (Z[64] = W))
            : (W = Z[64]),
          Z[65] !== C || Z[66] !== S || Z[67] !== P || Z[68] !== M || Z[69] !== W
            ? ((F = (0, a.jsxs)(B.X.Content, { children: [C, S, P, M, W] })),
              (Z[65] = C),
              (Z[66] = S),
              (Z[67] = P),
              (Z[68] = M),
              (Z[69] = W),
              (Z[70] = F))
            : (F = Z[70]),
          Z[71] !== ed ||
          Z[72] !== eE ||
          Z[73] !== eT ||
          Z[74] !== eA ||
          Z[75] !== el.destination ||
          Z[76] !== el.eligible ||
          Z[77] !== eI
            ? ((V = ed
                ? (0, a.jsx)(et, {
                    initialDestination: el.destination ?? "",
                    isPending: eT,
                    isError: eE,
                    onSave: (e) => eA({ destination: e, enabled: !0 }),
                    eligible: el.eligible,
                    onEdit: eI,
                    onClose: () => ep(!1),
                    onCloseAutoFocus: (e) => {
                      eg.current?.isConnected && (e.preventDefault(), eg.current.focus())
                    },
                  })
                : null),
              (Z[71] = ed),
              (Z[72] = eE),
              (Z[73] = eT),
              (Z[74] = eA),
              (Z[75] = el.destination),
              (Z[76] = el.eligible),
              (Z[77] = eI),
              (Z[78] = V))
            : (V = Z[78]),
          Z[79] !== F || Z[80] !== V
            ? ((K = (0, a.jsxs)(B.X, { children: [b, F, V] })), (Z[79] = F), (Z[80] = V), (Z[81] = K))
            : (K = Z[81]),
          K)
        : null
    }
    function et(e) {
      let t,
        n,
        l,
        i,
        r,
        u,
        d,
        p,
        g,
        m,
        _,
        h,
        f = (0, s.c)(37),
        {
          initialDestination: y,
          isPending: x,
          isError: b,
          eligible: v,
          onEdit: A,
          onSave: T,
          onClose: E,
          onCloseAutoFocus: I,
        } = e,
        [j, w] = (0, o.useState)(y),
        C = !x
      ;(f[0] !== I ? ((t = { "aria-describedby": void 0, onCloseAutoFocus: I }), (f[0] = I), (f[1] = t)) : (t = f[1]),
        f[2] !== x || f[3] !== E
          ? ((n = (e) => {
              e || x || E()
            }),
            (f[2] = x),
            (f[3] = E),
            (f[4] = n))
          : (n = f[4]),
        f[5] !== j || f[6] !== v || f[7] !== x || f[8] !== T
          ? ((l = (e) => {
              ;(e.preventDefault(), !x && v && T(j.trim()))
            }),
            (f[5] = j),
            (f[6] = v),
            (f[7] = x),
            (f[8] = T),
            (f[9] = l))
          : (l = f[9]),
        f[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(P.c7, {
              title: (0, a.jsx)(S.L3, {
                children: (0, a.jsx)(c.A, {
                  id: "settings.invoiceExpensing.workEmailDialogTitle",
                  defaultMessage: "Work email",
                }),
              }),
            })),
            (f[10] = i))
          : (i = f[10]))
      let M = x || !v
      return (
        f[11] !== A
          ? ((r = (e) => {
              ;(w(e), A())
            }),
            (f[11] = A),
            (f[12] = r))
          : (r = f[12]),
        f[13] !== j || f[14] !== M || f[15] !== r
          ? ((u = (0, a.jsx)(ea, { destination: j, disabled: M, onChange: r })),
            (f[13] = j),
            (f[14] = M),
            (f[15] = r),
            (f[16] = u))
          : (u = f[16]),
        f[17] !== b
          ? ((d = b
              ? (0, a.jsx)(P.OO, {
                  children: (0, a.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-warning",
                    children: (0, a.jsx)(c.A, {
                      id: "settings.invoiceExpensing.toggleFailed",
                      defaultMessage: "We couldn\u2019t confirm your preference was saved. Please try again.",
                    }),
                  }),
                })
              : null),
            (f[17] = b),
            (f[18] = d))
          : (d = f[18]),
        f[19] !== j || f[20] !== v || f[21] !== x
          ? ((p = x || !v || !j.trim()), (f[19] = j), (f[20] = v), (f[21] = x), (f[22] = p))
          : (p = f[22]),
        f[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, a.jsx)(c.A, { id: "settings.invoiceExpensing.save", defaultMessage: "Save" })), (f[23] = g))
          : (g = f[23]),
        f[24] !== x || f[25] !== p
          ? ((m = (0, a.jsx)(P.Es, {
              children: (0, a.jsx)(N.$, { color: "primary", type: "submit", disabled: p, loading: x, children: g }),
            })),
            (f[24] = x),
            (f[25] = p),
            (f[26] = m))
          : (m = f[26]),
        f[27] !== m || f[28] !== l || f[29] !== u || f[30] !== d
          ? ((_ = (0, a.jsxs)(P.R4, { as: "form", onSubmit: l, children: [i, u, d, m] })),
            (f[27] = m),
            (f[28] = l),
            (f[29] = u),
            (f[30] = d),
            (f[31] = _))
          : (_ = f[31]),
        f[32] !== C || f[33] !== _ || f[34] !== t || f[35] !== n
          ? ((h = (0, a.jsx)(S.lG, {
              open: !0,
              size: "compact",
              showDialogClose: C,
              contentProps: t,
              onOpenChange: n,
              children: _,
            })),
            (f[32] = C),
            (f[33] = _),
            (f[34] = t),
            (f[35] = n),
            (f[36] = h))
          : (h = f[36]),
        h
      )
    }
    function en(e) {
      let t,
        n,
        l,
        i,
        u,
        d,
        p,
        g,
        m,
        _,
        f,
        y,
        b,
        v,
        w,
        M,
        O,
        G,
        R,
        B,
        D,
        U,
        q,
        V = (0, s.c)(91),
        { accountId: K, invoiceId: Z, preferences: X, onClose: ee, onCloseAutoFocus: et } = e,
        en = (0, r.gh)(h.u),
        es = (0, E.A)(),
        el = (0, A.jE)(),
        { client: ei, getLayer: er } = (0, x.cn)(),
        eo = X.eligible && (0, H.I)() && (0, k.ku)(ei, "invoice_expensing") ? I.N : null
      ;((0, r._U)(eo, "expense_receipts"),
        V[0] !== eo || V[1] !== er || V[2] !== en
          ? ((t = () => {
              let e = eo && en.get(eo, "expense_receipts")
              return e?.isSuccess && "idle" === e.fetchStatus ? J(er, e.data) : null
            }),
            (V[0] = eo),
            (V[1] = er),
            (V[2] = en),
            (V[3] = t))
          : (t = V[3]))
      let ec = (0, W.K)(t),
        [eu] = (0, o.useState)(X),
        [ed, ep] = (0, o.useState)(!1),
        eg = (0, o.useId)(),
        [em, e_] = (0, o.useState)(X.destination ?? ""),
        [eh, ef] = (0, o.useState)(null == eu.destination),
        ey = !eu.enabled && !ed,
        ex = (0, o.useRef)(null)
      ;(V[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => () => ex.current?.abort()), (l = []), (V[4] = n), (V[5] = l))
        : ((n = V[4]), (l = V[5])),
        (0, o.useEffect)(n, l),
        V[6] !== K ||
        V[7] !== ey ||
        V[8] !== em ||
        V[9] !== eh ||
        V[10] !== ec ||
        V[11] !== Z ||
        V[12] !== el ||
        V[13] !== en
          ? ((i = async () => {
              let e = new AbortController()
              ex.current = e
              let t = e.signal,
                n = em.trim()
              if (ey && eh)
                try {
                  let e = await (0, z.S)(el, K, { destination: n, enabled: !0 }, t)
                  ;(t.throwIfAborted(),
                    e_(e.destination ?? n),
                    ep(!0),
                    (0, Y.A)(en, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_PREFERENCES_SAVED"))
                } catch (e) {
                  throw new Q("Could not save forwarding settings", { cause: e })
                }
              return (
                await j.Request.safePost("/payments/invoice-expensing/{invoice_id}/send", {
                  parameters: { path: { invoice_id: Z } },
                  requestBody: { destination: n },
                  signal: t,
                  retry: "never",
                }),
                t.throwIfAborted(),
                { email: n, workspaceRequest: ec() }
              )
            }),
            (V[6] = K),
            (V[7] = ey),
            (V[8] = em),
            (V[9] = eh),
            (V[10] = ec),
            (V[11] = Z),
            (V[12] = el),
            (V[13] = en),
            (V[14] = i))
          : (i = V[14]),
        V[15] !== en
          ? ((u = (e) => {
              ex.current?.signal.aborted ||
                e instanceof Q ||
                (0, Y.A)(en, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_SEND_FAILED")
            }),
            (V[15] = en),
            (V[16] = u))
          : (u = V[16]),
        V[17] !== es || V[18] !== ee || V[19] !== en
          ? ((d = (e) => {
              let { email: t, workspaceRequest: n } = e
              ex.current?.signal.aborted ||
                ((0, Y.A)(en, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_SEND_SUCCEEDED"),
                n ||
                  (en
                    .get(L.Id)
                    .success(
                      es.formatMessage(
                        { id: "settings.invoiceExpensing.sent", defaultMessage: "Receipt sent to {email}" },
                        { email: t },
                      ),
                    ),
                  ee()))
            }),
            (V[17] = es),
            (V[18] = ee),
            (V[19] = en),
            (V[20] = d))
          : (d = V[20]),
        V[21] !== i || V[22] !== u || V[23] !== d
          ? ((p = { networkMode: "always", mutationFn: i, onError: u, onSuccess: d, retry: !1 }),
            (V[21] = i),
            (V[22] = u),
            (V[23] = d),
            (V[24] = p))
          : (p = V[24]))
      let { data: eb, mutate: ev, isPending: eA, error: eT, reset: eE } = (0, T.n)(p)
      if (eb?.workspaceRequest) {
        let e, t, n
        return (
          V[25] !== X.destination || V[26] !== X.enabled || V[27] !== eb.email
            ? ((e = !0 === X.enabled && X.destination?.toLowerCase() === eb.email.toLowerCase()),
              (V[25] = X.destination),
              (V[26] = X.enabled),
              (V[27] = eb.email),
              (V[28] = e))
            : (e = V[28]),
          V[29] !== ee || V[30] !== et || V[31] !== eb.email || V[32] !== e
            ? ((t = { email: eb.email, autoForward: e, onClose: ee, onCloseAutoFocus: et }),
              (V[29] = ee),
              (V[30] = et),
              (V[31] = eb.email),
              (V[32] = e),
              (V[33] = t))
            : (t = V[33]),
          V[34] !== eb.workspaceRequest || V[35] !== t
            ? ((n = (0, a.jsx)($, { workspaceRequest: eb.workspaceRequest, receipt: t })),
              (V[34] = eb.workspaceRequest),
              (V[35] = t),
              (V[36] = n))
            : (n = V[36]),
          n
        )
      }
      if (V[37] !== eT)
        ((g = eT
          ? eT instanceof Q
            ? "save_failed"
            : eT instanceof F.FetchError &&
                ("invoice_expensing_not_submitted" === eT.errorCode ||
                  (eT.status >= 400 && eT.status < 500 && 408 !== eT.status))
              ? "send_rejected"
              : "send_unconfirmed"
          : null),
          (V[37] = eT),
          (V[38] = g))
      else g = V[38]
      let eI = g,
        ej = !eA
      ;(V[39] !== et ? ((m = { onCloseAutoFocus: et }), (V[39] = et), (V[40] = m)) : (m = V[40]),
        V[41] !== eA || V[42] !== ee
          ? ((_ = (e) => {
              e || eA || ee()
            }),
            (V[41] = eA),
            (V[42] = ee),
            (V[43] = _))
          : (_ = V[43]),
        V[44] !== eA || V[45] !== ev
          ? ((f = (e) => {
              ;(e.preventDefault(), eA || ev())
            }),
            (V[44] = eA),
            (V[45] = ev),
            (V[46] = f))
          : (f = V[46]),
        V[47] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, a.jsx)(S.L3, {
              children: (0, a.jsx)(c.A, {
                id: "settings.invoiceExpensing.dialogTitle",
                defaultMessage: "Expense ChatGPT to your company",
              }),
            })),
            (V[47] = y))
          : (y = V[47]),
        V[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)(P.c7, {
              subtitleSize: "sm",
              subtitleTone: "secondary",
              title: y,
              subtitle: (0, a.jsx)(S.rr, {
                children: (0, a.jsx)(c.A, {
                  id: "settings.invoiceExpensing.dialog.subtitle",
                  defaultMessage: "Send this receipt to your work email for easy expensing.",
                }),
              }),
            })),
            (V[48] = b))
          : (b = V[48]))
      let ew = eA || !X.eligible
      ;(V[49] !== eE || V[50] !== eI
        ? ((v = (e) => {
            ;(e_(e), "send_unconfirmed" !== eI && eE())
          }),
          (V[49] = eE),
          (V[50] = eI),
          (V[51] = v))
        : (v = V[51]),
        V[52] !== em || V[53] !== ew || V[54] !== v
          ? ((w = (0, a.jsx)(ea, { destination: em, disabled: ew, onChange: v })),
            (V[52] = em),
            (V[53] = ew),
            (V[54] = v),
            (V[55] = w))
          : (w = V[55]),
        V[56] !== ey ||
        V[57] !== eg ||
        V[58] !== eh ||
        V[59] !== eA ||
        V[60] !== X.eligible ||
        V[61] !== eE ||
        V[62] !== eI
          ? ((M = ey
              ? (0, a.jsx)(P.OO, {
                  spacing: "large",
                  children: (0, a.jsx)(P.RW, {
                    children: (0, a.jsxs)(P.fh, {
                      children: [
                        (0, a.jsx)(C.S, {
                          id: eg,
                          checked: eh,
                          disabled: eA || !X.eligible,
                          onCheckedChange: (e) => {
                            ;(ef(e), "send_unconfirmed" !== eI && eE())
                          },
                        }),
                        (0, a.jsx)("label", {
                          className: "text-sm font-medium text-default select-none",
                          htmlFor: eg,
                          children: (0, a.jsx)(c.A, {
                            id: "settings.invoiceExpensing.recurring",
                            defaultMessage: "Send future receipts here too",
                          }),
                        }),
                      ],
                    }),
                  }),
                })
              : null),
            (V[56] = ey),
            (V[57] = eg),
            (V[58] = eh),
            (V[59] = eA),
            (V[60] = X.eligible),
            (V[61] = eE),
            (V[62] = eI),
            (V[63] = M))
          : (M = V[63]),
        V[64] !== eI
          ? ((O =
              "save_failed" === eI
                ? (0, a.jsx)(P.OO, {
                    children: (0, a.jsx)("p", {
                      role: "alert",
                      className: "text-sm text-warning",
                      children: (0, a.jsx)(c.A, {
                        id: "settings.invoiceExpensing.saveFailed",
                        defaultMessage:
                          "We couldn\u2019t confirm your preferences were saved. No receipt was sent. Please try again.",
                      }),
                    }),
                  })
                : null),
            (V[64] = eI),
            (V[65] = O))
          : (O = V[65]),
        V[66] !== ed || V[67] !== eI
          ? ((G =
              "send_rejected" === eI || "send_unconfirmed" === eI
                ? (0, a.jsx)(P.OO, {
                    children: (0, a.jsxs)("p", {
                      role: "alert",
                      className: "text-sm text-warning",
                      children: [
                        ed
                          ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                (0, a.jsx)(c.A, {
                                  id: "settings.invoiceExpensing.confirmSaved",
                                  defaultMessage: "Your forwarding preferences were saved.",
                                }),
                                " ",
                              ],
                            })
                          : null,
                        "send_unconfirmed" === eI
                          ? (0, a.jsx)(c.A, {
                              id: "settings.invoiceExpensing.sendUnconfirmed",
                              defaultMessage: "This receipt may already have been sent.",
                            })
                          : (0, a.jsx)(c.A, {
                              id: "settings.invoiceExpensing.sendRejected",
                              defaultMessage: "The receipt could not be sent. Please try again.",
                            }),
                      ],
                    }),
                  })
                : null),
            (V[66] = ed),
            (V[67] = eI),
            (V[68] = G))
          : (G = V[68]),
        V[69] !== em || V[70] !== eA || V[71] !== X.eligible
          ? ((R = eA || !X.eligible || !em.trim()), (V[69] = em), (V[70] = eA), (V[71] = X.eligible), (V[72] = R))
          : (R = V[72]))
      let eN = eI ?? "initial"
      return (
        V[73] !== eN
          ? ((B = (0, a.jsx)(c.A, {
              id: "settings.invoiceExpensing.sendReceiptAction",
              defaultMessage:
                "{outcome, select, send_unconfirmed {Send another copy} send_rejected {Try again} other {Send receipt}}",
              values: { outcome: eN },
            })),
            (V[73] = eN),
            (V[74] = B))
          : (B = V[74]),
        V[75] !== eA || V[76] !== R || V[77] !== B
          ? ((D = (0, a.jsx)(P.Es, {
              children: (0, a.jsx)(N.$, { color: "primary", type: "submit", disabled: R, loading: eA, children: B }),
            })),
            (V[75] = eA),
            (V[76] = R),
            (V[77] = B),
            (V[78] = D))
          : (D = V[78]),
        V[79] !== f || V[80] !== w || V[81] !== M || V[82] !== O || V[83] !== G || V[84] !== D
          ? ((U = (0, a.jsxs)(P.R4, { as: "form", onSubmit: f, children: [b, w, M, O, G, D] })),
            (V[79] = f),
            (V[80] = w),
            (V[81] = M),
            (V[82] = O),
            (V[83] = G),
            (V[84] = D),
            (V[85] = U))
          : (U = V[85]),
        V[86] !== m || V[87] !== _ || V[88] !== U || V[89] !== ej
          ? ((q = (0, a.jsx)(S.lG, {
              open: !0,
              size: "compact",
              showDialogClose: ej,
              contentProps: m,
              onOpenChange: _,
              children: U,
            })),
            (V[86] = m),
            (V[87] = _),
            (V[88] = U),
            (V[89] = ej),
            (V[90] = q))
          : (q = V[90]),
        q
      )
    }
    function ea(e) {
      let t,
        n,
        l,
        i,
        r,
        u = (0, s.c)(13),
        { destination: d, disabled: p, onChange: g } = e,
        m = (0, o.useId)()
      return (
        u[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(c.A, { id: "settings.invoiceExpensing.workEmail", defaultMessage: "Work email" })),
            (u[0] = t))
          : (t = u[0]),
        u[1] !== m
          ? ((n = (0, a.jsx)("label", {
              className: "text-sm font-medium text-default select-none",
              htmlFor: m,
              children: t,
            })),
            (u[1] = m),
            (u[2] = n))
          : (n = u[2]),
        u[3] !== g ? ((l = (e) => g(e.target.value)), (u[3] = g), (u[4] = l)) : (l = u[4]),
        u[5] !== d || u[6] !== p || u[7] !== m || u[8] !== l
          ? ((i = (0, a.jsx)(M.pd, {
              id: m,
              autoFocus: !0,
              autoComplete: "email",
              type: "email",
              maxLength: 254,
              required: !0,
              disabled: p,
              value: d,
              onChange: l,
            })),
            (u[5] = d),
            (u[6] = p),
            (u[7] = m),
            (u[8] = l),
            (u[9] = i))
          : (i = u[9]),
        u[10] !== n || u[11] !== i
          ? ((r = (0, a.jsx)(P.OO, { spacing: "large", children: (0, a.jsxs)(P.RW, { children: [n, i] }) })),
            (u[10] = n),
            (u[11] = i),
            (u[12] = r))
          : (r = u[12]),
        r
      )
    }
    var es = n("mvEA"),
      el = n("v89U"),
      ei = n("bVeK"),
      er = n("soaw"),
      eo = n("u0mh"),
      ec = n("mXrZ")
    function eu(e) {
      let t,
        n,
        l,
        i,
        r,
        o,
        u,
        d,
        p,
        g,
        m,
        _,
        h,
        f = (0, s.c)(49),
        { authorization: y, busy: x, failed: b, termsChanged: v, onConfirm: A, onClose: T } = e,
        I = (0, E.A)(),
        j = y?.mandate_terms,
        w = y?.status === "requires_confirmation" || y?.status === "requires_action",
        C = y?.status === "verified",
        M = y?.status === "awaiting_stripe_migration"
      f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, a.jsx)(c.A, {
            id: "settings.consumerBilling.mandate.title",
            defaultMessage: "Authorize recurring payments",
          })),
          (f[0] = t))
        : (t = f[0])
      let L = t
      if (C) {
        let e
        ;(f[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.authorizedTitle",
              defaultMessage: "Card authorized",
            })),
            (f[1] = e))
          : (e = f[1]),
          (L = e))
      } else if (M) {
        let e
        ;(f[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.receivedTitle",
              defaultMessage: "Bank authorization received",
            })),
            (f[2] = e))
          : (e = f[2]),
          (L = e))
      }
      let O = null
      if (b) {
        let e
        ;(f[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.failed",
              defaultMessage:
                "Authorization is not confirmed. Try again to check its status or complete bank approval.",
            })),
            (f[3] = e))
          : (e = f[3]),
          (O = e))
      } else if (v) {
        let e
        ;(f[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.changed",
              defaultMessage: "Your authorization details changed. Review the updated terms and authorize again.",
            })),
            (f[4] = e))
          : (e = f[4]),
          (O = e))
      } else if (x) {
        let e
        ;(f[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.checking",
              defaultMessage: "Checking authorization\u2026",
            })),
            (f[5] = e))
          : (e = f[5]),
          (O = e))
      } else if (C) {
        let e
        ;(f[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.verified",
              defaultMessage: "Your saved card is authorized for recurring subscription payments",
            })),
            (f[6] = e))
          : (e = f[6]),
          (O = e))
      } else if (M) {
        let e
        ;(f[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.awaitingStripe",
              defaultMessage:
                "Your bank authorization was received. We\u2019re finishing setup for future subscription payments.",
            })),
            (f[7] = e))
          : (e = f[7]),
          (O = e))
      } else if (!w) {
        let e
        ;(f[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.unconfirmed",
              defaultMessage: "Recurring payments are not confirmed yet. Check again, or return to Billing later.",
            })),
            (f[8] = e))
          : (e = f[8]),
          (O = e))
      }
      let k = !x
      return (
        f[9] !== x || f[10] !== T
          ? ((n = (e) => {
              e || x || T()
            }),
            (f[9] = x),
            (f[10] = T),
            (f[11] = n))
          : (n = f[11]),
        f[12] !== x || f[13] !== A
          ? ((l = (e) => {
              ;(e.preventDefault(), x || A())
            }),
            (f[12] = x),
            (f[13] = A),
            (f[14] = l))
          : (l = f[14]),
        f[15] !== L
          ? ((i = (0, a.jsx)(P.c7, { title: (0, a.jsx)(S.L3, { children: L }) })), (f[15] = L), (f[16] = i))
          : (i = f[16]),
        f[17] !== w || f[18] !== I || f[19] !== j
          ? ((r =
              w && null != j
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)("p", {
                        children: (0, a.jsx)(c.A, {
                          id: "settings.consumerBilling.mandate.terms",
                          defaultMessage:
                            "Authorize {amountType, select, maximum {up to {amount}} other {{amount}}} every {interval, select, day {{intervalCount, plural, one {day} other {# days}}} week {{intervalCount, plural, one {week} other {# weeks}}} month {{intervalCount, plural, one {month} other {# months}}} other {{intervalCount, plural, one {year} other {# years}}}} for your subscription",
                          values: {
                            amount: (0, ec.J)(I, j.amount, j.currency),
                            amountType: j.amount_type,
                            interval: j.interval,
                            intervalCount: j.interval_count,
                          },
                        }),
                      }),
                      (0, a.jsx)("p", {
                        className: "text-secondary",
                        children: (0, a.jsx)(c.A, {
                          id: "settings.consumerBilling.mandate.bankPrompt",
                          defaultMessage: "Your bank may ask you to approve these recurring payments",
                        }),
                      }),
                    ],
                  })
                : null),
            (f[17] = w),
            (f[18] = I),
            (f[19] = j),
            (f[20] = r))
          : (r = f[20]),
        f[21] !== O
          ? ((o = (0, a.jsx)("div", { role: "status", "aria-live": "polite", children: O })), (f[21] = O), (f[22] = o))
          : (o = f[22]),
        f[23] !== r || f[24] !== o
          ? ((u = (0, a.jsx)(P.OO, {
              children: (0, a.jsx)(S.rr, { asChild: !0, children: (0, a.jsxs)("div", { children: [r, o] }) }),
            })),
            (f[23] = r),
            (f[24] = o),
            (f[25] = u))
          : (u = f[25]),
        f[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)(c.A, { id: "settings.consumerBilling.mandate.close", defaultMessage: "Back to Billing" })),
            (f[26] = d))
          : (d = f[26]),
        f[27] !== x || f[28] !== T
          ? ((p = (0, a.jsx)(N.$, { color: "secondary", disabled: x, onClick: T, children: d })),
            (f[27] = x),
            (f[28] = T),
            (f[29] = p))
          : (p = f[29]),
        f[30] !== w || f[31] !== M || f[32] !== x || f[33] !== j || f[34] !== C
          ? ((g =
              C || M
                ? null
                : (0, a.jsx)(N.$, {
                    color: "primary",
                    type: "submit",
                    disabled: x,
                    children:
                      w && null != j
                        ? (0, a.jsx)(c.A, {
                            id: "settings.consumerBilling.mandate.confirm",
                            defaultMessage: "Authorize card",
                          })
                        : (0, a.jsx)(c.A, {
                            id: "settings.consumerBilling.mandate.checkAgain",
                            defaultMessage: "Check again",
                          }),
                  })),
            (f[30] = w),
            (f[31] = M),
            (f[32] = x),
            (f[33] = j),
            (f[34] = C),
            (f[35] = g))
          : (g = f[35]),
        f[36] !== p || f[37] !== g
          ? ((m = (0, a.jsxs)(P.Es, { children: [p, g] })), (f[36] = p), (f[37] = g), (f[38] = m))
          : (m = f[38]),
        f[39] !== x || f[40] !== m || f[41] !== l || f[42] !== i || f[43] !== u
          ? ((_ = (0, a.jsxs)(P.R4, {
              as: "form",
              className: "select-none",
              "aria-busy": x,
              onSubmit: l,
              children: [i, u, m],
            })),
            (f[39] = x),
            (f[40] = m),
            (f[41] = l),
            (f[42] = i),
            (f[43] = u),
            (f[44] = _))
          : (_ = f[44]),
        f[45] !== _ || f[46] !== k || f[47] !== n
          ? ((h = (0, a.jsx)(S.lG, { open: !0, showDialogClose: k, onOpenChange: n, children: _ })),
            (f[45] = _),
            (f[46] = k),
            (f[47] = n),
            (f[48] = h))
          : (h = f[48]),
        h
      )
    }
    var ed = n("MVHH"),
      ep = n("yGJW")
    let eg = {
      not_required: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_STATUS_NOT_REQUIRED",
      unavailable: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_STATUS_UNAVAILABLE",
      requires_confirmation: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_STATUS_REQUIRES_CONFIRMATION",
      requires_action: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_STATUS_REQUIRES_ACTION",
      processing: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_STATUS_PROCESSING",
      verified: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_STATUS_VERIFIED",
      awaiting_stripe_migration: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_STATUS_AWAITING_STRIPE_MIGRATION",
    }
    function em(e, { actionType: t, status: n, operation: a, providerResult: s }) {
      try {
        ;(0, ep.yy)(e, ed.qD, {
          actionType: t,
          location: "CHATGPT_WEB_BILLING_SETTINGS_LOCATION_CONSUMER_BILLING_PAGE",
          status: null == n ? void 0 : eg[n],
          operation: a,
          providerResult: s,
        })
      } catch {}
    }
    function e_(e) {
      let t,
        n,
        l,
        d,
        p,
        g,
        m,
        _,
        f,
        y,
        b,
        v,
        A,
        T,
        I,
        N,
        C,
        S,
        P = (0, s.c)(80),
        { accountId: M } = e,
        L = (0, r.gh)(h.u),
        O = (0, u.zy)(),
        k = (0, u.Zp)()
      P[0] !== O.search
        ? ((t = new URLSearchParams(O.search).has("billing_mandate_authorization")), (P[0] = O.search), (P[1] = t))
        : (t = P[1])
      let G = t,
        [R, B] = (0, o.useState)(!1),
        [D, U] = (0, o.useState)(),
        [H, W] = (0, o.useState)(!1),
        [F, Y] = (0, o.useState)(!1),
        [z, q] = (0, o.useState)(!1),
        V = (0, o.useRef)(!1)
      P[2] !== M ? ((n = { accountId: M, bannerShown: !1, dialogOpen: !1 }), (P[2] = M), (P[3] = n)) : (n = P[3])
      let K = (0, o.useRef)(n),
        Z = (0, o.useRef)("CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_OPERATION_INITIAL_LOAD"),
        $ = (0, er.a)()
      ;(P[4] !== M ? ((l = ["consumer-billing", M, "mandate-authorization"]), (P[4] = M), (P[5] = l)) : (l = P[5]),
        P[6] !== M || P[7] !== L
          ? ((d = async (e) => {
              let { signal: t } = e,
                n = Z.current
              Z.current = "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_OPERATION_INITIAL_LOAD"
              try {
                let e = await j.Request.safePost("/payments/billing/mandate-authorization", {
                  requestBody: { account_id: M, supports_saved_card_retry: !0 },
                  signal: t,
                })
                return (
                  t.aborted ||
                    em(L, {
                      actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_STATUS_RECEIVED",
                      operation: n,
                      status: e.status,
                    }),
                  e
                )
              } catch (e) {
                throw (
                  t.aborted ||
                    em(L, {
                      actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_OPERATION_FAILED",
                      operation: n,
                    }),
                  e
                )
              }
            }),
            (P[6] = M),
            (P[7] = L),
            (P[8] = d))
          : (d = P[8]),
        P[9] !== l || P[10] !== d
          ? ((p = { queryKey: l, queryFn: d, staleTime: 0, gcTime: 0, retry: !1, refetchOnWindowFocus: !1 }),
            (P[9] = l),
            (P[10] = d),
            (P[11] = p))
          : (p = P[11]))
      let { data: X, isError: Q, isFetching: J, refetch: ee } = (0, i.I)(p),
        et = D ?? X,
        en = !J && !Q && et?.status === "not_required",
        ea = (R || G) && !en,
        es = et?.status === "requires_confirmation" || et?.status === "requires_action",
        ec = et?.status === "awaiting_stripe_migration",
        ed = es || et?.status === "processing" || ec,
        ep = ed && (ea || !Q)
      P[12] !== M || P[13] !== et?.status || P[14] !== ep || P[15] !== ea || P[16] !== L
        ? ((g = () => {
            ;(K.current.accountId !== M && (K.current = { accountId: M, bannerShown: !1, dialogOpen: !1 }),
              ep &&
                !K.current.bannerShown &&
                ((K.current.bannerShown = !0),
                em(L, {
                  actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_BANNER_SHOWN",
                  status: et?.status,
                })),
              ea &&
                !K.current.dialogOpen &&
                em(L, {
                  actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_DIALOG_OPENED",
                  status: et?.status,
                }),
              (K.current.dialogOpen = ea))
          }),
          (P[12] = M),
          (P[13] = et?.status),
          (P[14] = ep),
          (P[15] = ea),
          (P[16] = L),
          (P[17] = g))
        : (g = P[17])
      let eg = (0, o.useEffectEvent)(g)
      ;(P[18] !== eg
        ? ((m = () => {
            eg()
          }),
          (P[18] = eg),
          (P[19] = m))
        : (m = P[19]),
        P[20] !== M || P[21] !== ep || P[22] !== ea
          ? ((_ = [M, ep, ea]), (P[20] = M), (P[21] = ep), (P[22] = ea), (P[23] = _))
          : (_ = P[23]),
        (0, o.useEffect)(m, _),
        P[24] !== O.hash || P[25] !== O.pathname || P[26] !== O.search || P[27] !== k || P[28] !== en
          ? ((y = () => {
              let e = new URLSearchParams(O.search)
              !e.has("billing_mandate_authorization") ||
                ((["setup_intent", "setup_intent_client_secret", "redirect_status"].some((t) => e.has(t)) || en) &&
                  (e.delete("setup_intent"),
                  e.delete("setup_intent_client_secret"),
                  e.delete("redirect_status"),
                  en && e.delete("billing_mandate_authorization"),
                  k({ pathname: O.pathname, search: e.toString(), hash: O.hash }, { replace: !0 })))
            }),
            (f = [O.hash, O.pathname, O.search, k, en]),
            (P[24] = O.hash),
            (P[25] = O.pathname),
            (P[26] = O.search),
            (P[27] = k),
            (P[28] = en),
            (P[29] = f),
            (P[30] = y))
          : ((f = P[29]), (y = P[30])),
        (0, o.useEffect)(y, f),
        P[31] !== O.hash || P[32] !== O.pathname || P[33] !== O.search || P[34] !== k
          ? ((b = function () {
              B(!1)
              let e = new URLSearchParams(O.search)
              ;(e.delete("billing_mandate_authorization"),
                k({ pathname: O.pathname, search: e.toString(), hash: O.hash }, { replace: !0 }))
            }),
            (P[31] = O.hash),
            (P[32] = O.pathname),
            (P[33] = O.search),
            (P[34] = k),
            (P[35] = b))
          : (b = P[35]))
      let e_ = b,
        eh = (0, E.A)(),
        ef = (0, x.AS)()
      P[36] !== et?.mandate_terms ||
      P[37] !== e_ ||
      P[38] !== X ||
      P[39] !== eh ||
      P[40] !== $ ||
      P[41] !== ef ||
      P[42] !== ee ||
      P[43] !== D ||
      P[44] !== L
        ? ((v = async function (e) {
            ;(Y(!1), q(!1))
            let t =
              e && et?.mandate_terms != null
                ? "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_OPERATION_CONFIRMATION_PREFLIGHT"
                : "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_OPERATION_DIALOG_REFRESH"
            try {
              var n, a
              let s, l
              Z.current = t
              let i = await ee()
              if (!$()) return
              if (i.isError || null == i.data) return void Y(!0)
              let r = i.data,
                o = D ?? X
              if ((U(r), "not_required" === r.status)) return void e_()
              if (!e || ("requires_confirmation" !== r.status && "requires_action" !== r.status)) return
              if (null == r.client_secret || null == r.publishable_key || null == r.mandate_terms) {
                ;(em(L, {
                  actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_OPERATION_FAILED",
                  operation: t,
                }),
                  Y(!0))
                return
              }
              if (
                ((n = o),
                (a = r),
                (n?.original_payment_method_id ?? null) !== (a.original_payment_method_id ?? null) ||
                  n?.client_secret !== a.client_secret ||
                  n?.publishable_key !== a.publishable_key ||
                  n?.processor_entity !== a.processor_entity ||
                  n?.mandate_terms?.amount !== a.mandate_terms?.amount ||
                  n?.mandate_terms?.currency !== a.mandate_terms?.currency ||
                  n?.mandate_terms?.amount_type !== a.mandate_terms?.amount_type ||
                  n?.mandate_terms?.interval !== a.mandate_terms?.interval ||
                  n?.mandate_terms?.interval_count !== a.mandate_terms?.interval_count)
              )
                return void q(!0)
              let c = await (0, eo.Q)(r.publishable_key, {
                locale: (0, el.eI)(eh.locale, "elements", (0, el.EG)(ef.getLayer(el.Sd.personal))),
              })
              if (!$()) return
              if (null == c) {
                ;(em(L, {
                  actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_OPERATION_FAILED",
                  operation: t,
                }),
                  Y(!0))
                return
              }
              let u = new URL(window.location.href)
              ;(u.searchParams.delete("setup_intent"),
                u.searchParams.delete("setup_intent_client_secret"),
                u.searchParams.delete("redirect_status"),
                u.searchParams.set("billing_mandate_authorization", "1"),
                (t = "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_OPERATION_PROVIDER_CONFIRMATION"),
                em(L, {
                  actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_CONFIRMATION_STARTED",
                  operation: t,
                  status: r.status,
                }))
              try {
                let e = await c.confirmCardSetup(r.client_secret, {
                  return_url: u.toString(),
                  ...(r.original_payment_method_id ? { payment_method: r.original_payment_method_id } : {}),
                })
                l = (s = null != e.error)
                  ? "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_PROVIDER_RESULT_ERROR"
                  : "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_PROVIDER_RESULT_NO_ERROR"
              } catch {
                ;((s = !0), (l = "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_PROVIDER_RESULT_THREW"))
              }
              if (!$()) return
              ;(em(L, {
                actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_PROVIDER_RETURNED",
                operation: t,
                providerResult: l,
              }),
                (Z.current = t = "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_OPERATION_POST_CONFIRMATION_REFRESH"))
              let d = await ee()
              if (!$()) return
              d.isError || null == d.data
                ? Y(!0)
                : (U(d.data),
                  Y(
                    s &&
                      "verified" !== d.data.status &&
                      "awaiting_stripe_migration" !== d.data.status &&
                      "not_required" !== d.data.status,
                  ),
                  "not_required" === d.data.status && e_())
            } catch {
              $() &&
                (em(L, {
                  actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_OPERATION_FAILED",
                  operation: t,
                }),
                Y(!0))
            }
          }),
          (P[36] = et?.mandate_terms),
          (P[37] = e_),
          (P[38] = X),
          (P[39] = eh),
          (P[40] = $),
          (P[41] = ef),
          (P[42] = ee),
          (P[43] = D),
          (P[44] = L),
          (P[45] = v))
        : (v = P[45])
      let ey = v
      P[46] !== ey || P[47] !== $
        ? ((A = function (e) {
            V.current ||
              ((V.current = !0),
              W(!0),
              ey(e).finally(() => {
                ;((V.current = !1), $() && W(!1))
              }))
          }),
          (P[46] = ey),
          (P[47] = $),
          (P[48] = A))
        : (A = P[48])
      let ex = A
      if (!ea && (Q || !ed)) return null
      if (ec) {
        let e
        ;(P[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.bannerAuthorized",
              defaultMessage: "Bank authorization received",
            })),
            (P[49] = e))
          : (e = P[49]),
          (T = e))
      } else if (et?.status === "processing") {
        let e
        ;(P[50] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.bannerProcessing",
              defaultMessage: "Authorization processing",
            })),
            (P[50] = e))
          : (e = P[50]),
          (T = e))
      } else {
        let e
        ;(P[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.bannerTitle",
              defaultMessage: "Authorization required",
            })),
            (P[51] = e))
          : (e = P[51]),
          (T = e))
      }
      if (ec) {
        let e
        ;(P[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.bannerPending",
              defaultMessage:
                "Bank authorization received. We\u2019re finishing setup for future subscription payments.",
            })),
            (P[52] = e))
          : (e = P[52]),
          (I = e))
      } else if (et?.status === "processing") {
        let e
        ;(P[53] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.bannerProcessingBody",
              defaultMessage: "Your bank authorization is still processing. Check its status before trying again.",
            })),
            (P[53] = e))
          : (e = P[53]),
          (I = e))
      } else {
        let e
        ;(P[54] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.mandate.bannerBody",
              defaultMessage: "Authorize your card to enable future subscription payments",
            })),
            (P[54] = e))
          : (e = P[54]),
          (I = e))
      }
      return (
        P[55] !== es ||
        P[56] !== et?.status ||
        P[57] !== ex ||
        P[58] !== I ||
        P[59] !== X ||
        P[60] !== L ||
        P[61] !== ed ||
        P[62] !== T
          ? ((N = ed
              ? (0, a.jsx)(w.l, {
                  variant: "settings",
                  type: "normal",
                  layout: "horizontal",
                  icon: (0, a.jsx)(ei.Ko7, { className: "text-warning" }),
                  title: T,
                  content: I,
                  primaryCtaColor: "primary",
                  primaryCtaText: es
                    ? (0, a.jsx)(c.A, {
                        id: "settings.consumerBilling.mandate.confirm",
                        defaultMessage: "Authorize card",
                      })
                    : (0, a.jsx)(c.A, {
                        id: "settings.consumerBilling.mandate.viewStatus",
                        defaultMessage: "Check status",
                      }),
                  onPrimaryCtaClick: () => {
                    ;(em(L, {
                      actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_BANNER_CTA_CLICKED",
                      status: et?.status,
                    }),
                      U(X),
                      B(!0),
                      es || ex(!1))
                  },
                })
              : null),
            (P[55] = es),
            (P[56] = et?.status),
            (P[57] = ex),
            (P[58] = I),
            (P[59] = X),
            (P[60] = L),
            (P[61] = ed),
            (P[62] = T),
            (P[63] = N))
          : (N = P[63]),
        P[64] !== es ||
        P[65] !== et ||
        P[66] !== H ||
        P[67] !== ex ||
        P[68] !== e_ ||
        P[69] !== ea ||
        P[70] !== F ||
        P[71] !== Q ||
        P[72] !== J ||
        P[73] !== G ||
        P[74] !== L ||
        P[75] !== z
          ? ((C = ea
              ? (0, a.jsx)(eu, {
                  authorization: et,
                  busy: H || (G && J),
                  failed: F || Q,
                  termsChanged: z,
                  onConfirm: () => {
                    ;(es &&
                      et?.mandate_terms != null &&
                      em(L, {
                        actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_CONFIRM_CLICKED",
                        status: et.status,
                      }),
                      ex(es))
                  },
                  onClose: () => {
                    ;(K.current.dialogOpen &&
                      ((K.current.dialogOpen = !1),
                      em(L, {
                        actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_DIALOG_CLOSED",
                        status: et?.status,
                      })),
                      e_())
                  },
                })
              : null),
            (P[64] = es),
            (P[65] = et),
            (P[66] = H),
            (P[67] = ex),
            (P[68] = e_),
            (P[69] = ea),
            (P[70] = F),
            (P[71] = Q),
            (P[72] = J),
            (P[73] = G),
            (P[74] = L),
            (P[75] = z),
            (P[76] = C))
          : (C = P[76]),
        P[77] !== N || P[78] !== C
          ? ((S = (0, a.jsxs)(a.Fragment, { children: [N, C] })), (P[77] = N), (P[78] = C), (P[79] = S))
          : (S = P[79]),
        S
      )
    }
    var eh = n("H5Qk"),
      ef = n("TjgH"),
      ey = n("MrQ5"),
      ex = n("RNul"),
      eb = n("smwl"),
      ev = n("kK7d"),
      eA = n("i3p7"),
      eT = n("kv3R"),
      eE = n("db0t"),
      eI = n("jQyB"),
      ej = n("wbWw")
    function ew(e) {
      let t,
        n,
        l,
        d,
        p,
        g,
        m,
        _,
        f,
        y,
        x,
        b,
        v,
        A,
        I,
        j,
        w,
        C,
        S,
        P,
        M,
        L = (0, s.c)(82),
        { accountId: k } = e,
        G = (0, r.gh)(h.u),
        H = (0, E.A)(),
        W = (0, u.Zp)(),
        F = (0, o.useId)()
      L[0] !== k ? ((t = (0, ej.r_)(k)), (L[0] = k), (L[1] = t)) : (t = L[1])
      let { data: z, isPending: q, isError: V, refetch: K } = (0, i.I)(t)
      L[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = { enabled: !0, includePaymentMethod: !0, refetchOnWindowFocus: "always" }), (L[2] = n))
        : (n = L[2])
      let { data: Z, isSuccess: $, isFetching: Q, refetch: J } = (0, eb.q7)(n),
        [ee, et] = (0, o.useState)(null),
        [en, ea] = (0, o.useState)(!1),
        el = (0, o.useRef)(null),
        er = (0, o.useRef)(null)
      L[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = () => {
            el.current?.isConnected ? el.current.focus() : er.current?.focus()
          }),
          (L[3] = l))
        : (l = L[3])
      let eo = l,
        ec = Z?.isEnabled ? Z.paymentMethod?.payment_method_id : null
      ;(L[4] !== k || L[5] !== K || L[6] !== J
        ? ((d = async (e) => {
            switch (e.type) {
              case "default":
                await ev.CodexRequest.safePost("/payments/payment_method/default", {
                  requestBody: { account_id: k, payment_method_id: e.id },
                })
                break
              case "backup":
                await ev.CodexRequest.safePost("/payments/payment_method/backup", {
                  requestBody: { account_id: k, enabled: e.enabled },
                })
                break
              case "remove": {
                let [t, n] = await Promise.all([K(), J()]),
                  a = t.data?.payment_methods.find((t) => t.id === e.id)
                if (
                  t.isError ||
                  null == a ||
                  !(0, eA.Kq)({
                    paymentMethod: a,
                    defaultPaymentMethodId: t.data?.default_payment_method_id,
                    defaultPaymentMethods: t.data?.default_payment_methods,
                    autoReloadPaymentMethodId: n.data?.isEnabled ? n.data.paymentMethod?.payment_method_id : null,
                    autoReloadResolved: n.isSuccess,
                  })
                )
                  throw Error("Payment method is required by billing")
                await ev.CodexRequest.safeDelete("/payments/payment_method/{payment_method_id}", {
                  parameters: { path: { payment_method_id: e.id }, query: { account_id: k } },
                })
              }
            }
          }),
          (L[4] = k),
          (L[5] = K),
          (L[6] = J),
          (L[7] = d))
        : (d = L[7]),
        L[8] === Symbol.for("react.memo_cache_sentinel") ? ((p = () => ea(!1)), (L[8] = p)) : (p = L[8]),
        L[9] !== k || L[10] !== G
          ? ((g = async (e, t) => {
              ;(await (0, ej.fI)(G, k), "remove" === t.type && er.current?.focus())
            }),
            (L[9] = k),
            (L[10] = G),
            (L[11] = g))
          : (g = L[11]),
        L[12] !== d || L[13] !== g
          ? ((m = { mutationFn: d, onMutate: p, onSuccess: g }), (L[12] = d), (L[13] = g), (L[14] = m))
          : (m = L[14]))
      let { mutate: eu, isPending: ed, isError: ep, variables: eg, reset: em } = (0, T.n)(m)
      L[15] !== z?.payment_methods || L[16] !== z?.payment_methods.filter
        ? ((_ = z?.payment_methods.filter(eN)),
          (L[15] = z?.payment_methods),
          (L[16] = z?.payment_methods.filter),
          (L[17] = _))
        : (_ = L[17])
      let e_ = _,
        eh = (e_?.length ?? 0) > 1
      if (q) {
        let e
        ;(L[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(es.L, {
              children: (0, a.jsx)(c.A, {
                id: "settings.consumerBilling.loadingPaymentMethods",
                defaultMessage: "Loading payment methods",
              }),
            })),
            (L[18] = e))
          : (e = L[18]),
          (f = e))
      } else if (V) {
        let e
        ;(L[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("p", {
              role: "alert",
              className: "text-sm text-warning",
              children: (0, a.jsx)(c.A, {
                id: "settings.consumerBilling.loadPaymentMethodsError",
                defaultMessage: "Unable to load payment methods. Please try again.",
              }),
            })),
            (L[19] = e))
          : (e = L[19]),
          (f = e))
      } else {
        let e, t, n, s
        ;(L[20] !== ed ||
        L[21] !== eg ||
        L[22] !== Q ||
        L[23] !== ec ||
        L[24] !== $ ||
        L[25] !== z.default_payment_method_id ||
        L[26] !== z.default_payment_methods ||
        L[27] !== z.payment_methods ||
        L[28] !== H ||
        L[29] !== eu ||
        L[30] !== W ||
        L[31] !== J ||
        L[32] !== F ||
        L[33] !== em ||
        L[34] !== G
          ? ((e = z.payment_methods.map((e, t) => {
              let n = e.id === z.default_payment_method_id,
                s = ed && eg?.type === "remove" && eg.id === e.id,
                l = (0, eA.JY)(e),
                i = e.id === ec,
                r = !(0, eA.Kq)({
                  paymentMethod: e,
                  defaultPaymentMethodId: z.default_payment_method_id,
                  defaultPaymentMethods: z.default_payment_methods,
                  autoReloadPaymentMethodId: ec,
                  autoReloadResolved: $,
                }),
                o = "card" === e.type || !n
              return (0, a.jsx)(
                D.ic,
                {
                  size: "compact",
                  icon: (0, a.jsx)(ei.Y5G, {}),
                  ...(0, eE.G)(e),
                  control: (0, a.jsxs)(a.Fragment, {
                    children: [
                      l ? (0, a.jsx)(ef.E, { variant: "warning", children: (0, a.jsx)(c.A, { ...eC.expired }) }) : null,
                      n ? (0, a.jsx)(ef.E, { children: (0, a.jsx)(c.A, { ...eC.default }) }) : null,
                      o
                        ? (0, a.jsxs)(ey.Ab, {
                            triggerButton: (0, a.jsx)(N.$, {
                              color: "ghost",
                              radius: "large",
                              size: "inputIcon",
                              "aria-busy": s,
                              "aria-label": H.formatMessage({
                                id: "settings.consumerBilling.paymentActions",
                                defaultMessage: "Open payment method actions",
                              }),
                              disabled: ed,
                              onFocus: (e) => {
                                el.current = e.currentTarget
                              },
                              onPointerDown: (e) => {
                                el.current = e.currentTarget
                              },
                              children: s ? (0, a.jsx)(ex.y, { className: "icon-xs" }) : (0, a.jsx)(ei.e4G, {}),
                            }),
                            children: [
                              n || "custom" === e.type
                                ? null
                                : (0, a.jsx)(ey.ms.Item, {
                                    disabled: ed,
                                    onSelect: () => {
                                      ;((0, Y.A)(
                                        G,
                                        "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_SET_DEFAULT_PAYMENT_METHOD_CLICKED",
                                      ),
                                        eu({ type: "default", id: e.id }))
                                    },
                                    children: (0, a.jsx)(c.A, {
                                      id: "settings.consumerBilling.setDefault",
                                      defaultMessage: "Set as default",
                                    }),
                                  }),
                              "card" === e.type
                                ? (0, a.jsx)(ey.ms.Item, {
                                    disabled: ed,
                                    onSelect: () => {
                                      ;(em(),
                                        ea(!1),
                                        (0, Y.A)(
                                          G,
                                          "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_EDIT_PAYMENT_METHOD_CLICKED",
                                        ),
                                        et({ type: "edit", method: e }))
                                    },
                                    children: (0, a.jsx)(c.A, {
                                      id: "settings.consumerBilling.editCard",
                                      defaultMessage: "Edit",
                                    }),
                                  })
                                : null,
                              n
                                ? null
                                : (0, a.jsx)(ey.ms.Item, {
                                    tone: "danger",
                                    disabled: ed || Q || r,
                                    focusableWhenDisabled: i && !ed,
                                    "aria-describedby": i ? `${F}-${t}` : void 0,
                                    onSelect: () => {
                                      ;((0, Y.A)(
                                        G,
                                        "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_REMOVE_PAYMENT_METHOD_CLICKED",
                                      ),
                                        eu({ type: "remove", id: e.id }))
                                    },
                                    children: (0, a.jsx)(c.A, {
                                      id: "settings.consumerBilling.removeCard",
                                      defaultMessage: "Remove",
                                    }),
                                  }),
                              !n && i
                                ? (0, a.jsxs)(a.Fragment, {
                                    children: [
                                      (0, a.jsx)(ey.ms.Message, {
                                        compact: !0,
                                        children: (0, a.jsx)("span", {
                                          id: `${F}-${t}`,
                                          children: (0, a.jsx)(c.A, {
                                            id: "settings.consumerBilling.autoReloadRemovalHelp",
                                            defaultMessage:
                                              "This card can\u2019t be removed because it\u2019s selected for auto-reload",
                                          }),
                                        }),
                                      }),
                                      (0, a.jsx)(ey.ms.Item, {
                                        onSelect: () => {
                                          W("/settings/usage")
                                        },
                                        children: (0, a.jsx)(c.A, {
                                          id: "settings.consumerBilling.manageAutoReload",
                                          defaultMessage: "Manage auto-reload",
                                        }),
                                      }),
                                    ],
                                  })
                                : null,
                              n || $ || Q
                                ? null
                                : (0, a.jsx)(ey.ms.Item, {
                                    onSelect: () => void J(),
                                    children: (0, a.jsx)(c.A, {
                                      id: "settings.consumerBilling.retryRemovalProtection",
                                      defaultMessage: "Retry",
                                    }),
                                  }),
                            ],
                          })
                        : null,
                    ],
                  }),
                },
                e.id,
              )
            })),
            (L[20] = ed),
            (L[21] = eg),
            (L[22] = Q),
            (L[23] = ec),
            (L[24] = $),
            (L[25] = z.default_payment_method_id),
            (L[26] = z.default_payment_methods),
            (L[27] = z.payment_methods),
            (L[28] = H),
            (L[29] = eu),
            (L[30] = W),
            (L[31] = J),
            (L[32] = F),
            (L[33] = em),
            (L[34] = G),
            (L[35] = e))
          : (e = L[35]),
          L[36] !== z.payment_methods.length
            ? ((t =
                0 === z.payment_methods.length
                  ? (0, a.jsx)(D.ic, {
                      size: "compact",
                      label: (0, a.jsx)("span", {
                        className: "font-normal text-secondary",
                        children: (0, a.jsx)(c.A, {
                          id: "settings.consumerBilling.noPaymentMethods",
                          defaultMessage: "No payment methods available",
                        }),
                      }),
                      control: null,
                    })
                  : null),
              (L[36] = z.payment_methods.length),
              (L[37] = t))
            : (t = L[37]),
          L[38] !== ed || L[39] !== eh || L[40] !== z.backup_payment_method_enabled || L[41] !== H || L[42] !== eu
            ? ((n =
                null != z.backup_payment_method_enabled && eh
                  ? (0, a.jsx)(D.ic, {
                      label: (0, a.jsx)(c.A, { ...eC.backup }),
                      description: (0, a.jsx)(c.A, {
                        id: "settings.consumerBilling.backupDescription",
                        defaultMessage: "Use another payment method if your default payment method fails",
                      }),
                      control: (0, a.jsx)(O.l, {
                        checked: z.backup_payment_method_enabled,
                        disabled: ed,
                        ariaLabel: H.formatMessage(eC.backup),
                        onChange: (e) => eu({ type: "backup", enabled: e }),
                      }),
                    })
                  : null),
              (L[38] = ed),
              (L[39] = eh),
              (L[40] = z.backup_payment_method_enabled),
              (L[41] = H),
              (L[42] = eu),
              (L[43] = n))
            : (n = L[43]),
          L[44] !== t || L[45] !== n || L[46] !== e
            ? ((s = (0, a.jsxs)(U.t, { children: [e, t, n] })), (L[44] = t), (L[45] = n), (L[46] = e), (L[47] = s))
            : (s = L[47]),
          (f = s))
      }
      return (
        L[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, a.jsx)(c.A, { ...X.billingSearchMessages.paymentMethods })), (L[48] = y))
          : (y = L[48]),
        L[49] !== em || L[50] !== G
          ? ((x = (e) => {
              ;((el.current = e.currentTarget),
                em(),
                ea(!1),
                (0, Y.A)(G, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_ADD_PAYMENT_METHOD_CLICKED"),
                et({ type: "add" }))
            }),
            (L[49] = em),
            (L[50] = G),
            (L[51] = x))
          : (x = L[51]),
        L[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)(c.A, { ...X.billingSearchMessages.addPaymentMethod })), (L[52] = b))
          : (b = L[52]),
        L[53] !== ed || L[54] !== x
          ? ((v = (0, a.jsx)(R.ek, {
              entry: X.paymentMethodsEntry,
              children: (0, a.jsx)(B.X.Header, {
                title: y,
                actions: (0, a.jsx)(N.$, {
                  ref: er,
                  color: "secondary",
                  size: "toolbar",
                  disabled: ed,
                  onClick: x,
                  children: b,
                }),
              }),
            })),
            (L[53] = ed),
            (L[54] = x),
            (L[55] = v))
          : (v = L[55]),
        L[56] !== ed || L[57] !== eg?.type
          ? ((A =
              ed && eg?.type === "remove"
                ? (0, a.jsx)(c.A, {
                    id: "settings.consumerBilling.updatingPaymentMethods",
                    defaultMessage: "Updating payment methods\u2026",
                  })
                : null),
            (L[56] = ed),
            (L[57] = eg?.type),
            (L[58] = A))
          : (A = L[58]),
        L[59] !== A
          ? ((I = (0, a.jsx)("p", { role: "status", className: "sr-only", children: A })), (L[59] = A), (L[60] = I))
          : (I = L[60]),
        L[61] !== en
          ? ((j = en
              ? (0, a.jsx)("p", {
                  role: "status",
                  className: "text-sm text-secondary",
                  children: (0, a.jsx)(c.A, {
                    id: "settings.consumerBilling.paymentMethodAlreadySaved",
                    defaultMessage: "This card is already saved",
                  }),
                })
              : null),
            (L[61] = en),
            (L[62] = j))
          : (j = L[62]),
        L[63] !== ep || L[64] !== eg
          ? ((w =
              ep && null != eg
                ? (0, a.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-warning",
                    children: (0, a.jsx)(c.A, { ...eC[`${eg.type}Error`] }),
                  })
                : null),
            (L[63] = ep),
            (L[64] = eg),
            (L[65] = w))
          : (w = L[65]),
        L[66] !== f || L[67] !== I || L[68] !== j || L[69] !== w
          ? ((C = (0, a.jsxs)(B.X.Content, { children: [I, j, w, f] })),
            (L[66] = f),
            (L[67] = I),
            (L[68] = j),
            (L[69] = w),
            (L[70] = C))
          : (C = L[70]),
        L[71] !== k || L[72] !== ee?.type
          ? ((S =
              ee?.type === "add"
                ? (0, a.jsx)(eT.AddPaymentMethodDialog, {
                    accountId: k,
                    allowLocalPaymentMethods: !0,
                    callerSurface: "consumer_billing_settings",
                    onCloseAutoFocus: eo,
                    onClose: () => et(null),
                    onSuccess: (e) => {
                      let { status: t } = e
                      return ea("already_saved" === t)
                    },
                  })
                : null),
            (L[71] = k),
            (L[72] = ee?.type),
            (L[73] = S))
          : (S = L[73]),
        L[74] !== k || L[75] !== ee
          ? ((P =
              ee?.type === "edit"
                ? (0, a.jsx)(eI.I, {
                    accountId: k,
                    methodId: ee.method.id,
                    onCloseAutoFocus: eo,
                    onClose: () => et(null),
                  })
                : null),
            (L[74] = k),
            (L[75] = ee),
            (L[76] = P))
          : (P = L[76]),
        L[77] !== v || L[78] !== C || L[79] !== S || L[80] !== P
          ? ((M = (0, a.jsxs)(B.X, { children: [v, C, S, P] })),
            (L[77] = v),
            (L[78] = C),
            (L[79] = S),
            (L[80] = P),
            (L[81] = M))
          : (M = L[81]),
        M
      )
    }
    function eN(e) {
      return "card" === e.type && !(0, eA.JY)(e)
    }
    let eC = (0, eh.YK)({
      default: { id: "settings.consumerBilling.defaultCard", defaultMessage: "Default" },
      expired: { id: "settings.consumerBilling.expiredCard", defaultMessage: "Expired" },
      backup: { id: "settings.consumerBilling.backupMethods", defaultMessage: "Backup payment methods" },
      defaultError: {
        id: "settings.consumerBilling.setDefaultPaymentMethodError",
        defaultMessage: "Unable to set default payment method. Please try again.",
      },
      backupError: {
        id: "settings.consumerBilling.backupPaymentMethodsError",
        defaultMessage: "Unable to update backup payment methods setting. Please try again.",
      },
      removeError: {
        id: "settings.consumerBilling.removePaymentMethodError",
        defaultMessage: "Unable to remove payment method. Please try again.",
      },
    })
    var eS = n("mBJV"),
      eP = n("QpGz"),
      eM = n("IzuK"),
      eL = n("XP4n"),
      eO = n("tRqc"),
      ek = n("Y01V"),
      eG = n("QG3v")
    let eR = (0, o.lazy)(async () => ({
        default: (await n.e(461991).then(() => n("jCCd"))).SubscriptionPlatformDialog,
      })),
      eB = (0, o.lazy)(async () => ({ default: (await n.e(607673).then(() => n("GbPM"))).SubscriptionRenewalDialog })),
      eD = (0, o.lazy)(async () => ({
        default: (await Promise.all([n.e(482985), n.e(104953)]).then(() => n("xaC3"))).PlanDowngradeDialog,
      })),
      eU = (0, o.lazy)(async () => ({ default: (await n.e(531265).then(() => n("ychY"))).BillingCadenceDialog }))
    function eH(e) {
      let t,
        n,
        l,
        d,
        p,
        g,
        _,
        f,
        y,
        b,
        A,
        T,
        I,
        j,
        w,
        C,
        S,
        P,
        M,
        L,
        O,
        k,
        R,
        B,
        H,
        W,
        F,
        z,
        q,
        V,
        K,
        Z,
        $,
        X,
        Q,
        J,
        ee,
        et,
        en,
        ea,
        es,
        el,
        er = (0, s.c)(140),
        { account: eo, accountId: ec, hasRecoveryBanner: eu } = e,
        ed = void 0 !== eu && eu,
        eg = (0, r.gh)(h.u),
        em = (0, E.A)(),
        e_ = (0, G.j)()
      er[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { logExposure: !0 }), (er[0] = t)) : (t = er[0])
      let eh = (0, eP.q)(t),
        { client: ex, getLayer: eb } = (0, x.cn)()
      er[1] !== eo.account.plan_type
        ? ((n = (0, m.m6)(eo.account.plan_type)), (er[1] = eo.account.plan_type), (er[2] = n))
        : (n = er[2])
      let ev = n
      er[3] !== eo ? ((l = (0, v.d)(eo)), (er[3] = eo), (er[4] = l)) : (l = er[4])
      let eT = l,
        eE = "undo_downgrade" === eT ? "renew" : eT
      er[5] !== eb
        ? ((d = (e) => eb("24265633", { disableExposureLog: e }).get("scheduled_downgrade_keep_plan_copy_enabled", !1)),
          (er[5] = eb),
          (er[6] = d))
        : (d = er[6])
      let eI = d
      !1 !== er[7] || er[8] !== eI ? ((p = !1), (er[7] = !1), (er[8] = eI), (er[9] = p)) : (p = er[9])
      let ej = p
      er[10] !== eI ? ((g = () => eI(!1)), (er[10] = eI), (er[11] = g)) : (g = er[11])
      let ew = (0, o.useEffectEvent)(g)
      ;(!1 !== er[12] || er[13] !== ew ? ((_ = () => {}), (er[12] = !1), (er[13] = ew), (er[14] = _)) : (_ = er[14]),
        er[15] !== ec || !1 !== er[16] || er[17] !== eb
          ? ((f = [ec, !1, eb]), (er[15] = ec), (er[16] = !1), (er[17] = eb), (er[18] = f))
          : (f = er[18]),
        (0, o.useEffect)(_, f))
      let eN = (0, u.zy)(),
        eC = (0, u.Zp)()
      er[19] !== eo ||
      er[20] !== ec ||
      er[21] !== eE ||
      er[22] !== eN.state?.subscriptionDowngradeAccountId ||
      er[23] !== eN.state?.subscriptionRenewalAccountId ||
      er[24] !== ex
        ? ((y = () => {
            if ("renew" !== eE) return null
            if (
              eN.state?.subscriptionDowngradeAccountId === ec &&
              !0 === eo.entitlement.has_active_subscription &&
              !eo.entitlement.is_delinquent &&
              null == eo.entitlement.scheduled_plan_change
            ) {
              let e = (0, m.y_)((0, eM.wN)(eo), {
                checkGate: (e) => ex.checkGate(e),
                isPro200PurchaseAvailable: eo.is_pro_200_purchase_available,
              })
              if (null != e) return { targetPlan: e }
            }
            return eN.state?.subscriptionRenewalAccountId === ec ? "renewal" : null
          }),
          (er[19] = eo),
          (er[20] = ec),
          (er[21] = eE),
          (er[22] = eN.state?.subscriptionDowngradeAccountId),
          (er[23] = eN.state?.subscriptionRenewalAccountId),
          (er[24] = ex),
          (er[25] = y))
        : (y = er[25])
      let [eH, eW] = (0, o.useState)(y)
      ;(er[26] !== eN || er[27] !== eC
        ? ((b = () => {
            if (eN.state?.subscriptionRenewalAccountId == null && eN.state?.subscriptionDowngradeAccountId == null)
              return
            let e = { ...eN.state }
            ;(delete e.subscriptionRenewalAccountId,
              delete e.subscriptionDowngradeAccountId,
              eC(eN, { replace: !0, state: e }))
          }),
          (A = [eN, eC]),
          (er[26] = eN),
          (er[27] = eC),
          (er[28] = b),
          (er[29] = A))
        : ((b = er[28]), (A = er[29])),
        (0, o.useEffect)(b, A),
        er[30] !== eo ? ((T = (0, eA.Ah)(eo)), (er[30] = eo), (er[31] = T)) : (T = er[31]))
      let eY = T
      er[32] !== eE || er[33] !== ex
        ? ((I =
            "external_manage" !== eE &&
            "renew" !== eE &&
            "compare_plans" === (0, x.XM)(ex, "1450647191").get("manage_plan_cta_copy_variant", "control")),
          (er[32] = eE),
          (er[33] = ex),
          (er[34] = I))
        : (I = er[34])
      let ez = I
      ;(er[35] !== ec ? ((j = (0, ek.Ie)(ec)), (er[35] = ec), (er[36] = j)) : (j = er[36]),
        er[37] !== eo
          ? ((w = (0, eL.F9)(eo) || ("free" !== eo.account.plan_type && null != eo.entitlement.discount)),
            (er[37] = eo),
            (er[38] = w))
          : (w = er[38]),
        er[39] !== j || er[40] !== w
          ? ((C = { ...j, staleTime: 0, enabled: w }), (er[39] = j), (er[40] = w), (er[41] = C))
          : (C = er[41]))
      let { data: eq } = (0, i.I)(C)
      ;(er[42] !== ex
        ? ((S = (e) => (0, x.XM)(ex, "3768341700").get(e, !1)), (er[42] = ex), (er[43] = S))
        : (S = er[43]),
        er[44] !== ec || er[45] !== eq || er[46] !== S
          ? ((P = (0, ek.gN)(ec, eq, S)), (er[44] = ec), (er[45] = eq), (er[46] = S), (er[47] = P))
          : (P = er[47]))
      let { data: eV } = (0, i.I)(P)
      if (
        er[48] !== eo ||
        er[49] !== ec ||
        er[50] !== eH ||
        er[51] !== ed ||
        er[52] !== ej ||
        er[53] !== eY ||
        er[54] !== eV ||
        er[55] !== eg ||
        er[56] !== ex ||
        er[57] !== eq ||
        er[58] !== ev
      ) {
        q = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            t =
              null != (W = (0, eL._N)(eo, eq, eV)) &&
              (W.isAcquisitionCandidate || W.isRetentionCandidate) &&
              (0, x.XM)(ex, "2160290604").get("is_yearly_plus_existing_user_subscription_enabled", !1)
          ;((k = W?.isAcquisitionCandidate === !0 && t), (R = W?.isRetentionCandidate === !0 && t))
          let n = null != W && ("yearly" === W.currentCadence || "yearly" === W.scheduledCadence || k)
          if (
            ((H =
              null != W &&
              n &&
              (("monthly" === W.currentCadence && "yearly" === W.scheduledCadence) ||
                ("yearly" === W.currentCadence && null == W.scheduledCadence) ||
                k ||
                R)),
            null == ev)
          ) {
            q = null
            break e
          }
          if (
            ((B = (e) => {
              null != W && ((0, eO.x)(eg, { accountId: ec, state: W, entryPoint: e }), eW({ state: W, entryPoint: e }))
            }),
            (O = null),
            "platform" === eH && null != eY)
          ) {
            let e, t
            ;(er[70] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => eW(null)), (er[70] = e)) : (e = er[70]),
              er[71] !== eo || er[72] !== eY
                ? ((t = (0, a.jsx)(eR, { account: eo, managementSource: eY, onClose: e })),
                  (er[71] = eo),
                  (er[72] = eY),
                  (er[73] = t))
                : (t = er[73]),
              (O = t))
          } else if ("renewal" === eH) {
            let e, t
            ;(er[74] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => eW(null)), (er[74] = e)) : (e = er[74]),
              er[75] !== eo || er[76] !== ec || er[77] !== ej
                ? ((t = (0, a.jsx)(eB, { keepPlanCopy: ej, account: eo, accountId: ec, onClose: e })),
                  (er[75] = eo),
                  (er[76] = ec),
                  (er[77] = ej),
                  (er[78] = t))
                : (t = er[78]),
              (O = t))
          } else if ("object" == typeof eH && null != eH) {
            let e
            ;(er[79] !== eo || er[80] !== ec || er[81] !== eH
              ? ((e =
                  "targetPlan" in eH
                    ? (0, a.jsx)(eD, { account: eo, accountId: ec, targetPlan: eH.targetPlan, onClose: () => eW(null) })
                    : (0, a.jsx)(eU, {
                        accountId: ec,
                        state: eH.state,
                        entryPoint: eH.entryPoint,
                        onClose: () => eW(null),
                      })),
                (er[79] = eo),
                (er[80] = ec),
                (er[81] = eH),
                (er[82] = e))
              : (e = er[82]),
              (O = e))
          }
          ;((L = U.t),
            (M = D.ic),
            er[83] !== ev.pricePlan
              ? ((e = (0, a.jsx)(eG.u, { plan: ev.pricePlan })), (er[83] = ev.pricePlan), (er[84] = e))
              : (e = er[84]))
          let s =
            n && null != W
              ? (0, a.jsx)(ef.E, {
                  variant: "outline",
                  children: (0, a.jsx)(c.A, {
                    id: "settings.consumerBilling.cadenceBadge",
                    defaultMessage: "{period, select, yearly {Annual} other {Monthly}}",
                    values: { period: W.currentCadence },
                  }),
                })
              : null
          ;(er[85] !== e || er[86] !== s
            ? ((F = (0, a.jsxs)("div", { className: "flex items-center gap-2", children: [e, s] })),
              (er[85] = e),
              (er[86] = s),
              (er[87] = F))
            : (F = er[87]),
            (z =
              ed && eo.entitlement.is_delinquent
                ? null
                : (0, a.jsx)(eG.R, {
                    account: eo,
                    renewalPrice: (0, ek.T)(eo, eq, eV),
                    scheduledCadence:
                      n && W?.scheduledCadence != null
                        ? { period: W.scheduledCadence, date: W.renewalDate.toISOString() }
                        : void 0,
                  })))
        }
        ;((er[48] = eo),
          (er[49] = ec),
          (er[50] = eH),
          (er[51] = ed),
          (er[52] = ej),
          (er[53] = eY),
          (er[54] = eV),
          (er[55] = eg),
          (er[56] = ex),
          (er[57] = eq),
          (er[58] = ev),
          (er[59] = M),
          (er[60] = L),
          (er[61] = O),
          (er[62] = k),
          (er[63] = R),
          (er[64] = B),
          (er[65] = H),
          (er[66] = W),
          (er[67] = F),
          (er[68] = z),
          (er[69] = q))
      } else
        ((M = er[59]),
          (L = er[60]),
          (O = er[61]),
          (k = er[62]),
          (R = er[63]),
          (B = er[64]),
          (H = er[65]),
          (W = er[66]),
          (F = er[67]),
          (z = er[68]),
          (q = er[69]))
      if (q !== Symbol.for("react.early_return_sentinel")) return q
      let eK = "upgrade" === eE ? "upgrade" : "secondary"
      return (
        er[88] !== eo.account.plan_type ||
        er[89] !== eE ||
        er[90] !== eh ||
        er[91] !== eY ||
        er[92] !== e_ ||
        er[93] !== eg ||
        er[94] !== ev.pricePlan
          ? ((V = (e) => {
              "external_manage" === eE && null != eY
                ? ("partner_managed" !== eY &&
                    (0, Y.A)(
                      eg,
                      "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_MOBILE_MANAGE_CLICKED",
                      "app_store" === eY
                        ? "CHATGPT_WEB_BILLING_SETTINGS_MOBILE_STORE_APP_STORE"
                        : "CHATGPT_WEB_BILLING_SETTINGS_MOBILE_STORE_GOOGLE_PLAY_STORE",
                    ),
                  eW("platform"))
                : "renew" === eE
                  ? ((0, Y.A)(eg, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_RENEW_PLAN_CLICKED"), eW("renewal"))
                  : ("free" === eo.account.plan_type &&
                      (0, ep.yy)(eg, eS.Yvh, {
                        action: "CHATGPT_SUBSCRIPTION_UPSELL_ACTION_ACTIVATED",
                        entryPoint: "CHATGPT_SUBSCRIPTION_UPSELL_ENTRY_POINT_SUBSCRIPTION_SETTINGS",
                        productExperience: "CHATGPT_RATE_LIMIT_BANNER_PRODUCT_EXPERIENCE_CHAT",
                      }),
                    (0, Y.A)(eg, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_CHANGE_PLAN_CLICKED"),
                    e_({
                      currentPlan: ev.pricePlan,
                      event: e,
                      getPricingUrl: eh,
                      nativeSurfaceTabOverride: "personal",
                      source: "consumer_billing_settings_plan_row",
                    }))
            }),
            (er[88] = eo.account.plan_type),
            (er[89] = eE),
            (er[90] = eh),
            (er[91] = eY),
            (er[92] = e_),
            (er[93] = eg),
            (er[94] = ev.pricePlan),
            (er[95] = V))
          : (V = er[95]),
        er[96] !== eE
          ? ((K = "upgrade" === eE ? (0, a.jsx)(ei.JRA, {}) : null), (er[96] = eE), (er[97] = K))
          : (K = er[97]),
        er[98] !== eE || er[99] !== ez || er[100] !== ej
          ? ((Z = ej
              ? (0, a.jsx)(c.A, {
                  id: "settings.consumerBilling.keepExistingPlan",
                  defaultMessage: "Keep current plan",
                })
              : (0, a.jsx)(c.A, {
                  id: "settings.consumerBilling.planAction.genericRenewal",
                  defaultMessage:
                    "{action, select, external_manage {Manage} renew {Renew plan} upgrade {{compare, select, true {Compare plans} other {Upgrade}}} change {{compare, select, true {Compare plans} other {Change plan}}} other {{compare, select, true {Compare plans} other {View plans}}}}",
                  values: { action: eE, compare: String(ez) },
                })),
            (er[98] = eE),
            (er[99] = ez),
            (er[100] = ej),
            (er[101] = Z))
          : (Z = er[101]),
        er[102] !== eK || er[103] !== V || er[104] !== K || er[105] !== Z
          ? (($ = (0, a.jsxs)(N.$, { color: eK, size: "toolbar", type: "button", onClick: V, children: [K, Z] })),
            (er[102] = eK),
            (er[103] = V),
            (er[104] = K),
            (er[105] = Z),
            (er[106] = $))
          : ($ = er[106]),
        er[107] !== em || er[108] !== B || er[109] !== H
          ? ((X = H
              ? (0, a.jsx)(ey.Ab, {
                  align: "end",
                  triggerButton: (0, a.jsx)(N.$, {
                    color: "secondary",
                    size: "inputIcon",
                    type: "button",
                    "aria-label": em.formatMessage({
                      id: "settings.consumerBilling.cadenceActionsLabel",
                      defaultMessage: "Billing schedule options",
                    }),
                    children: (0, a.jsx)(ei.l0Y, {}),
                  }),
                  children: (0, a.jsx)(ey.ms.Item, {
                    onClick: () => B("manage_billing_schedule"),
                    children: (0, a.jsx)(c.A, {
                      id: "settings.consumerBilling.manageCadence",
                      defaultMessage: "Manage billing schedule",
                    }),
                  }),
                })
              : null),
            (er[107] = em),
            (er[108] = B),
            (er[109] = H),
            (er[110] = X))
          : (X = er[110]),
        er[111] !== $ || er[112] !== X
          ? ((Q = (0, a.jsxs)(a.Fragment, { children: [$, X] })), (er[111] = $), (er[112] = X), (er[113] = Q))
          : (Q = er[113]),
        er[114] !== M || er[115] !== F || er[116] !== z || er[117] !== Q
          ? ((J = (0, a.jsx)(M, { label: F, description: z, control: Q })),
            (er[114] = M),
            (er[115] = F),
            (er[116] = z),
            (er[117] = Q),
            (er[118] = J))
          : (J = er[118]),
        er[119] !== W
          ? ((ee =
              W?.currentCadence === "yearly" && null == W.scheduledCadence && W.annualSavingsAmount > 0
                ? (0, a.jsx)(eF, { state: W })
                : null),
            (er[119] = W),
            (er[120] = ee))
          : (ee = er[120]),
        er[121] !== k || er[122] !== B || er[123] !== W
          ? ((et =
              null != W && k
                ? (0, a.jsx)(eF, { state: W, offer: "annual_offer", onOpen: () => B("annual_offer") })
                : null),
            (er[121] = k),
            (er[122] = B),
            (er[123] = W),
            (er[124] = et))
          : (et = er[124]),
        er[125] !== R || er[126] !== B || er[127] !== W
          ? ((en =
              null != W && R
                ? (0, a.jsx)(eF, { state: W, offer: "keep_saving", onOpen: () => B("keep_saving") })
                : null),
            (er[125] = R),
            (er[126] = B),
            (er[127] = W),
            (er[128] = en))
          : (en = er[128]),
        er[129] !== L || er[130] !== J || er[131] !== ee || er[132] !== et || er[133] !== en
          ? ((ea = (0, a.jsxs)(L, { children: [J, ee, et, en] })),
            (er[129] = L),
            (er[130] = J),
            (er[131] = ee),
            (er[132] = et),
            (er[133] = en),
            (er[134] = ea))
          : (ea = er[134]),
        er[135] !== O
          ? ((es = (0, a.jsx)(o.Suspense, { fallback: null, children: O })), (er[135] = O), (er[136] = es))
          : (es = er[136]),
        er[137] !== ea || er[138] !== es
          ? ((el = (0, a.jsxs)(a.Fragment, { children: [ea, es] })), (er[137] = ea), (er[138] = es), (er[139] = el))
          : (el = er[139]),
        el
      )
    }
    function eW(e) {
      let t,
        n,
        l,
        i,
        u,
        d,
        p,
        g,
        m,
        _ = (0, s.c)(25),
        { account: f, buttonColor: y, onCancelSubscriptionClick: b } = e,
        A = void 0 === y ? "danger" : y,
        T = (0, r.gh)(h.u),
        E = (0, x.AS)(),
        [I, j] = (0, o.useState)(!1)
      _[0] !== f ? ((t = (0, eA.Ah)(f)), (_[0] = f), (_[1] = t)) : (t = _[1])
      let w = t
      if (!(0, v.n)(f)) return null
      _[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, a.jsx)(c.A, { id: "settings.consumerBilling.cancelPlanTitle", defaultMessage: "Cancel plan" })),
          (_[2] = n))
        : (n = _[2])
      let C = n
      return (
        _[3] !== f.entitlement.is_active_subscription_gratis
          ? ((l = f.entitlement.is_active_subscription_gratis
              ? (0, a.jsx)(c.A, {
                  id: "settings.consumerBilling.cancelGratisPlanDescription",
                  defaultMessage: "If you cancel, access to your plan features will end immediately",
                })
              : (0, a.jsx)(c.A, {
                  id: "settings.consumerBilling.cancelPlanDescription",
                  defaultMessage:
                    "If you cancel, you'll keep full access to your plan features until the end of your billing period",
                })),
            (_[3] = f.entitlement.is_active_subscription_gratis),
            (_[4] = l))
          : (l = _[4]),
        _[5] !== w || _[6] !== b || _[7] !== T
          ? ((i = () => {
              ;((0, Y.A)(T, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_CANCEL_SUBSCRIPTION_CLICKED"),
                null != w ? j(!0) : b())
            }),
            (_[5] = w),
            (_[6] = b),
            (_[7] = T),
            (_[8] = i))
          : (i = _[8]),
        _[9] !== E
          ? ((u =
              "explicit" === (0, x.hW)(E, "1779238992").get("cancel_plan_cta_copy_variant", "control")
                ? C
                : (0, a.jsx)(c.A, { id: "settings.consumerBilling.cancelPlanButton", defaultMessage: "Cancel" })),
            (_[9] = E),
            (_[10] = u))
          : (u = _[10]),
        _[11] !== A || _[12] !== i || _[13] !== u
          ? ((d = (0, a.jsx)(N.$, { color: A, size: "toolbar", type: "button", onClick: i, children: u })),
            (_[11] = A),
            (_[12] = i),
            (_[13] = u),
            (_[14] = d))
          : (d = _[14]),
        _[15] !== l || _[16] !== d
          ? ((p = (0, a.jsx)(U.t, { children: (0, a.jsx)(D.ic, { label: C, description: l, control: d }) })),
            (_[15] = l),
            (_[16] = d),
            (_[17] = p))
          : (p = _[17]),
        _[18] !== f || _[19] !== I || _[20] !== w
          ? ((g =
              I && null != w
                ? (0, a.jsx)(o.Suspense, {
                    fallback: null,
                    children: (0, a.jsx)(eR, { account: f, managementSource: w, onClose: () => j(!1) }),
                  })
                : null),
            (_[18] = f),
            (_[19] = I),
            (_[20] = w),
            (_[21] = g))
          : (g = _[21]),
        _[22] !== p || _[23] !== g
          ? ((m = (0, a.jsxs)(a.Fragment, { children: [p, g] })), (_[22] = p), (_[23] = g), (_[24] = m))
          : (m = _[24]),
        m
      )
    }
    function eF(e) {
      let t,
        n,
        l,
        i,
        r = (0, s.c)(13),
        { state: o, offer: u, onOpen: d } = e,
        p = (0, E.A)(),
        g = u ?? "current"
      return (
        r[0] !== p || r[1] !== o.annualSavingsAmount || r[2] !== o.billingCurrency
          ? ((t = p.formatNumber(Math.round(o.annualSavingsAmount), {
              style: "currency",
              currency: o.billingCurrency,
              currencyDisplay: "narrowSymbol",
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })),
            (r[0] = p),
            (r[1] = o.annualSavingsAmount),
            (r[2] = o.billingCurrency),
            (r[3] = t))
          : (t = r[3]),
        r[4] !== g || r[5] !== t
          ? ((n = (0, a.jsx)(c.A, {
              id: "settings.consumerBilling.annualSavings",
              defaultMessage:
                "{offer, select, annual_offer {Save {amount}/year with annual billing} other {Annual billing saves you {amount}/year}}",
              values: { offer: g, amount: t },
            })),
            (r[4] = g),
            (r[5] = t),
            (r[6] = n))
          : (n = r[6]),
        r[7] !== u || r[8] !== d
          ? ((l =
              null == u
                ? null
                : (0, a.jsx)(N.$, {
                    color: "secondary",
                    size: "toolbar",
                    type: "button",
                    onClick: d,
                    children: (0, a.jsx)(c.A, {
                      id: "settings.consumerBilling.annualOfferAction",
                      defaultMessage: "{offer, select, keep_saving {Keep saving} other {View offer}}",
                      values: { offer: u },
                    }),
                  })),
            (r[7] = u),
            (r[8] = d),
            (r[9] = l))
          : (l = r[9]),
        r[10] !== n || r[11] !== l
          ? ((i = (0, a.jsx)(D.ic, { label: n, control: l })), (r[10] = n), (r[11] = l), (r[12] = i))
          : (i = r[12]),
        i
      )
    }
    let eY = (0, n("xvF4").a)({
      name: "triangle-exclamationmark-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 1.812012, y: 3.085938, width: 20.375488, height: 17.664673 },
        visualBounds: { x: 1.812012, y: 3.085938, width: 20.375488, height: 17.664673 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.812012, y: 3.085938, width: 20.375488, height: 17.664673 },
        center: { x: 11.999756, y: 11.918275 },
        insets: { top: 3.085938, right: 1.8125, bottom: 3.249389, left: 1.812012 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 11.999756, y: 11.918275 },
          foreground: { x: 11.999756, y: 11.918275 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.1125 15.1125c0.6 0.075 1.06875 0.58125 1.06875 1.18125 0 0.65625-0.525 1.2-1.18125 1.2-0.61875 0-1.125-0.46875-1.18125-1.06875l0-0.13125 0-0.1125c0.05625-0.6 0.5625-1.06875 1.18125-1.06875l0.1125 0z" fill="currentColor"/> <path d="M12 8.75625c0.4125 0 0.75 0.3375 0.75 0.75v3.24375c0 0.4125-0.3375 0.75-0.75 0.75-0.4125 0-0.75-0.3375-0.75-0.75v-3.24375c0-0.4125 0.3375-0.75 0.75-0.75z" fill="currentColor"/> <path d="M9.65625 4.40625c1.06875-1.7625 3.61875-1.7625 4.6875 0l7.44375 12.16875c1.10625 1.81875-0.20625 4.18125-2.3625 4.18125h-14.85c-2.15625 0-3.46875-2.3625-2.3625-4.18125l7.44375-12.16875zM13.06875 5.175c-0.4875-0.7875-1.65-0.7875-2.1375 0l-7.425 12.16875c-0.50625 0.84375 0.075 1.9125 1.06875 1.9125h14.85c0.975 0 1.575-1.06875 1.06875-1.9125l-7.425-12.16875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var ez = n("SPnB"),
      eq = n("HOLv"),
      eV = n("X6Vn"),
      eK = n("KIKs"),
      eZ = n("sZbR"),
      e$ = n("DWiF")
    let eX = "460591113",
      eQ = "payment_recovery_settings"
    function eJ(e) {
      let t,
        n,
        l,
        i,
        o,
        u,
        d,
        p,
        g,
        m,
        _,
        f,
        y,
        b = (0, s.c)(38),
        { accountId: v, userId: A, enabled: T, children: E } = e,
        I = (0, r.gh)(h.u),
        j = (0, r.Ul)(ez.o8),
        { getLayer: w, isLoading: C } = (0, x.cn)(),
        S = (0, x.cB)()
      b[0] !== v || b[1] !== T || b[2] !== w || b[3] !== C || b[4] !== S || b[5] !== A
        ? ((t = T && !C && S.userID === A && S.custom?.account_id === v ? w(eX, { disableExposureLog: !0 }) : null),
          (n = t?.get(eQ, "disabled")),
          (b[0] = v),
          (b[1] = T),
          (b[2] = w),
          (b[3] = C),
          (b[4] = S),
          (b[5] = A),
          (b[6] = t),
          (b[7] = n))
        : ((t = b[6]), (n = b[7]))
      let P = n,
        M = j === A && ("control" === P || "treatment" === P || t?.__evaluation != null)
      b[8] !== M ? ((l = { enabled: M }), (b[8] = M), (b[9] = l)) : (l = b[9])
      let L = (0, r._U)(e$.Pn, v, l)
      b[10] !== L.data
        ? ((i = L.data?.grace_period_end_timestamp == null ? null : Date.parse(L.data.grace_period_end_timestamp)),
          (b[10] = L.data),
          (b[11] = i))
        : (i = b[11])
      let O = (0, eK.Oc)(i)
      b[12] !== M || b[13] !== O || b[14] !== L.data || b[15] !== L.isError
        ? ((o = M && !L.isError && (0, e$.pT)(L.data, O)),
          (b[12] = M),
          (b[13] = O),
          (b[14] = L.data),
          (b[15] = L.isError),
          (b[16] = o))
        : (o = b[16])
      let k = o
      ;(b[17] !== v || b[18] !== A
        ? ((u = { accountId: v, userId: A }), (b[17] = v), (b[18] = A), (b[19] = u))
        : (u = b[19]),
        b[20] !== k ? ((d = { enabled: k }), (b[20] = k), (b[21] = d)) : (d = b[21]))
      let G = (0, r._U)(e$.R_, u, d),
        R = k && !G.isError && G.data?.recovery_surface === "payment_recovery_modal"
      b[22] !== v || b[23] !== R || b[24] !== I || b[25] !== L.data || b[26] !== A
        ? ((p = () => {
            R &&
              I.get(ez.chatGptAuthenticatedAccountId$) === v &&
              I.get(ez.chatGptAuthenticatedUserId$) === A &&
              I.get(ez.o8) === A &&
              (0, e$.pT)(L.data, new Date()) &&
              !(0, eV.oY)(I, eZ.t) &&
              (0, eV.qf)(I, eZ.t, {
                accountId: v,
                userId: A,
                planName: (0, e$.Sm)(L.data?.plan_type),
                entryPoint: "billing_settings",
              })
          }),
          (b[22] = v),
          (b[23] = R),
          (b[24] = I),
          (b[25] = L.data),
          (b[26] = A),
          (b[27] = p))
        : (p = b[27])
      let B = p
      if (!R || "treatment" !== w(eX).get(eQ, "disabled")) {
        let e
        return (b[28] !== E ? ((e = E(null)), (b[28] = E), (b[29] = e)) : (e = b[29]), e)
      }
      return (
        b[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, a.jsx)(eq.I, { "aria-hidden": !0, asset: eY, className: "shrink-0" })), (b[30] = g))
          : (g = b[30]),
        b[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsxs)("div", {
              className: "flex min-w-0 flex-1 flex-col gap-1.5 wrap-break-word",
              children: [
                (0, a.jsx)("h3", {
                  className: "font-semibold",
                  children: (0, a.jsx)(c.A, {
                    id: "codex.subscriptionPaymentRecovery.settings.title",
                    defaultMessage: "Your subscription renewal failed",
                  }),
                }),
                (0, a.jsx)("p", {
                  children: (0, a.jsx)(c.A, {
                    id: "codex.subscriptionPaymentRecovery.settings.description",
                    defaultMessage: "Review your payment method and try again to keep your plan active.",
                  }),
                }),
              ],
            })),
            (b[31] = m))
          : (m = b[31]),
        b[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, a.jsx)(c.A, {
              id: "codex.subscriptionPaymentRecovery.settings.update",
              defaultMessage: "Review payment",
            })),
            (b[32] = _))
          : (_ = b[32]),
        b[33] !== B
          ? ((f = (0, a.jsx)("div", {
              className: "@container",
              children: (0, a.jsxs)("aside", {
                className:
                  "flex items-start gap-3 rounded-2xl border border-warning-surface bg-warning-surface p-4 text-sm/5 text-warning-surface @min-[560px]:items-center",
                children: [
                  g,
                  (0, a.jsxs)("div", {
                    className:
                      "flex min-w-0 flex-1 flex-col items-start gap-3 pt-0.5 @min-[560px]:flex-row @min-[560px]:items-center",
                    children: [
                      m,
                      (0, a.jsx)(N.$, {
                        type: "button",
                        color: "chatgptPrimary",
                        size: "headerUpsell",
                        radius: "full",
                        className: "shrink-0",
                        onClick: B,
                        children: _,
                      }),
                    ],
                  }),
                ],
              }),
            })),
            (b[33] = B),
            (b[34] = f))
          : (f = b[34]),
        b[35] !== E || b[36] !== f ? ((y = E(f)), (b[35] = E), (b[36] = f), (b[37] = y)) : (y = b[37]),
        y
      )
    }
    var e0 = n("zoXj"),
      e1 = n("meUz"),
      e2 = n("JyQW"),
      e3 = n("on57"),
      e5 = n("ZtSy")
    function e4(e) {
      let t,
        n,
        l,
        u,
        d,
        p,
        g,
        m,
        _,
        f,
        y,
        x,
        b,
        v,
        A = (0, s.c)(29),
        { accountId: T, transactions: I, onViewInvoice: j } = e,
        w = (0, r.gh)(h.u),
        C = (0, E.A)()
      A[0] !== T || A[1] !== I
        ? ((t = I.some(e6)), (n = (0, z.Z)(T, t)), (A[0] = T), (A[1] = I), (A[2] = t), (A[3] = n))
        : ((t = A[2]), (n = A[3]))
      let S = n,
        { data: P } = (0, i.I)(S),
        [M, L] = (0, o.useState)(null),
        O = (0, o.useRef)(null),
        k = (0, o.useRef)(!1),
        G = t && P?.eligible === !0
      ;(A[4] !== G || A[5] !== w
        ? ((l = () => {
            G &&
              !k.current &&
              ((k.current = !0), (0, Y.A)(w, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_SHOWN"))
          }),
          (u = [G, w]),
          (A[4] = G),
          (A[5] = w),
          (A[6] = l),
          (A[7] = u))
        : ((l = A[6]), (u = A[7])),
        (0, o.useEffect)(l, u),
        A[8] !== C ? ((d = C.formatMessage(te.transactionHistoryTitle)), (A[8] = C), (A[9] = d)) : (d = A[9]),
        A[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)("th", { scope: "col", children: (0, a.jsx)(c.A, { ...te.transactionTypeHeader }) })),
            (A[10] = p))
          : (p = A[10]),
        A[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, a.jsx)("th", { scope: "col", children: (0, a.jsx)(c.A, { ...te.transactionDateHeader }) })),
            (A[11] = g))
          : (g = A[11]),
        A[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)("th", { scope: "col", children: (0, a.jsx)(c.A, { ...te.transactionStatusHeader }) })),
            (A[12] = m))
          : (m = A[12]),
        A[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, a.jsx)("th", { scope: "col", children: (0, a.jsx)(c.A, { ...te.transactionAmountHeader }) })),
            (A[13] = _))
          : (_ = A[13]),
        A[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)("thead", {
              className: "sr-only",
              children: (0, a.jsxs)("tr", {
                children: [
                  p,
                  g,
                  m,
                  _,
                  (0, a.jsx)("th", {
                    scope: "col",
                    children: (0, a.jsx)(c.A, {
                      id: "settings.consumerBilling.transactionActions",
                      defaultMessage: "Actions",
                    }),
                  }),
                ],
              }),
            })),
            (A[14] = f))
          : (f = A[14]))
      let R = I.map((e) =>
        (0, a.jsx)(
          e7,
          {
            transaction: e,
            expenseAction:
              G && "invoice" === e.type && e.invoice_expensing_eligible
                ? (0, a.jsx)(N.$, {
                    className: "relative z-10",
                    color: "secondary",
                    size: "toolbar",
                    onClick: (t) => {
                      ;((O.current = t.currentTarget),
                        (0, Y.A)(w, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_OPENED"),
                        L(e.id))
                    },
                    children: (0, a.jsx)(c.A, {
                      id: "settings.invoiceExpensing.button.sendForExpensing",
                      defaultMessage: "Expense this",
                    }),
                  })
                : null,
            onViewInvoice: j,
          },
          e.type + e.id,
        ),
      )
      return (
        A[15] !== R ? ((y = (0, a.jsx)("tbody", { children: R })), (A[15] = R), (A[16] = y)) : (y = A[16]),
        A[17] !== f || A[18] !== y || A[19] !== d
          ? ((x = (0, a.jsxs)("table", {
              "aria-label": d,
              className: "w-full border-collapse text-start text-sm",
              children: [f, y],
            })),
            (A[17] = f),
            (A[18] = y),
            (A[19] = d),
            (A[20] = x))
          : (x = A[20]),
        A[21] !== T || A[22] !== M || A[23] !== P || A[24] !== O
          ? ((b =
              null != M && P?.eligible
                ? (0, a.jsx)(en, {
                    accountId: T,
                    invoiceId: M,
                    preferences: P,
                    onClose: () => L(null),
                    onCloseAutoFocus: (e) => {
                      O.current?.isConnected && (e.preventDefault(), O.current.focus())
                    },
                  })
                : null),
            (A[21] = T),
            (A[22] = M),
            (A[23] = P),
            (A[24] = O),
            (A[25] = b))
          : (b = A[25]),
        A[26] !== x || A[27] !== b
          ? ((v = (0, a.jsxs)("div", { className: "overflow-x-auto", children: [x, b] })),
            (A[26] = x),
            (A[27] = b),
            (A[28] = v))
          : (v = A[28]),
        v
      )
    }
    function e6(e) {
      return "invoice" === e.type && e.invoice_expensing_eligible
    }
    function e7(e) {
      let t,
        n,
        l,
        i,
        r,
        o,
        u,
        d,
        p,
        g,
        m,
        _,
        h,
        f,
        y,
        x,
        b,
        v = (0, s.c)(50),
        { transaction: A, expenseAction: T, onViewInvoice: I } = e,
        j = (0, E.A)()
      v[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = {
            added: te.transactionStatusCredit,
            removed: te.transactionStatusDebit,
            paid: te.invoiceStatusPaid,
            due: te.invoiceStatusDue,
            void: te.invoiceStatusVoid,
            uncollectible: te.invoiceStatusUncollectible,
            draft: te.invoiceStatusDraft,
          }),
          (v[0] = t))
        : (t = v[0])
      let w = t,
        C = "default"
      "added" === A.status
        ? (C = "success")
        : "due" === A.status
          ? (C = "warning")
          : "uncollectible" === A.status && (C = "danger")
      let S = "invoice" === A.type && A.product?.type === "subscription" ? A.product.seat_quantities : null,
        P = "invoice" === A.type ? A.invoice_url : null,
        M =
          P &&
          "relative isolate transform-[translate(0)] hover:bg-secondary-ghost-hover focus-within:bg-secondary-ghost-hover"
      ;(v[1] !== M
        ? ((n = (0, e3.A)("border-b border-default last:border-b-0", M)), (v[1] = M), (v[2] = n))
        : (n = v[2]),
        v[3] !== A
          ? ((l = (0, a.jsx)("span", {
              className: "min-w-0 break-words",
              children: (0, a.jsx)(e9, { transaction: A }),
            })),
            (v[3] = A),
            (v[4] = l))
          : (l = v[4]),
        v[5] !== j || v[6] !== A.type
          ? ((i =
              "wallet" === A.type
                ? (0, a.jsx)(e2.m, {
                    content: (0, a.jsx)(c.A, { ...te.walletAdjustmentTooltip }),
                    children: (0, a.jsx)(N.$, {
                      "aria-label": j.formatMessage(te.walletAdjustmentTooltipTrigger),
                      color: "ghost",
                      size: "iconCircleSm",
                      children: (0, a.jsx)(ei.zOs, {}),
                    }),
                  })
                : null),
            (v[5] = j),
            (v[6] = A.type),
            (v[7] = i))
          : (i = v[7]),
        v[8] !== l || v[9] !== i
          ? ((r = (0, a.jsxs)("div", { className: "flex min-w-0 items-center gap-1", children: [l, i] })),
            (v[8] = l),
            (v[9] = i),
            (v[10] = r))
          : (r = v[10]),
        v[11] !== S
          ? ((o =
              null != S
                ? (0, a.jsx)("span", {
                    className: "block truncate text-xs text-secondary",
                    children: (0, a.jsx)(eh.dT, { type: "unit", style: "short", value: S.map(e8) }),
                  })
                : null),
            (v[11] = S),
            (v[12] = o))
          : (o = v[12]),
        v[13] !== r || v[14] !== o
          ? ((u = (0, a.jsxs)("td", { className: "w-1/3 max-w-0 px-3 py-2 text-secondary", children: [r, o] })),
            (v[13] = r),
            (v[14] = o),
            (v[15] = u))
          : (u = v[15]),
        v[16] !== A.created_at
          ? ((d = (0, a.jsx)("td", {
              className: "px-3 py-2 whitespace-nowrap text-secondary",
              children: (0, a.jsx)(eh.XU, { value: A.created_at, month: "numeric", day: "numeric", year: "numeric" }),
            })),
            (v[16] = A.created_at),
            (v[17] = d))
          : (d = v[17]))
      let L = w[A.status]
      ;(v[18] !== L ? ((p = (0, a.jsx)(c.A, { ...L })), (v[18] = L), (v[19] = p)) : (p = v[19]),
        v[20] !== C || v[21] !== p
          ? ((g = (0, a.jsx)("td", {
              className: "px-3 py-2 text-center",
              children: (0, a.jsx)(ef.E, { variant: C, children: p }),
            })),
            (v[20] = C),
            (v[21] = p),
            (v[22] = g))
          : (g = v[22]))
      let O =
          "added" === A.status
            ? "px-3 py-2 text-end whitespace-nowrap text-chart-green tabular-nums select-text"
            : "px-3 py-2 text-end whitespace-nowrap text-secondary tabular-nums select-text",
        k = P && "relative z-10"
      return (
        v[23] !== k ? ((m = (0, e3.A)(k)), (v[23] = k), (v[24] = m)) : (m = v[24]),
        v[25] !== j || v[26] !== A.amount || v[27] !== A.currency
          ? ((_ = (0, ec.J)(j, A.amount, A.currency)),
            (v[25] = j),
            (v[26] = A.amount),
            (v[27] = A.currency),
            (v[28] = _))
          : (_ = v[28]),
        v[29] !== m || v[30] !== _
          ? ((h = (0, a.jsx)("span", { className: m, children: _ })), (v[29] = m), (v[30] = _), (v[31] = h))
          : (h = v[31]),
        v[32] !== O || v[33] !== h
          ? ((f = (0, a.jsx)("td", { className: O, children: h })), (v[32] = O), (v[33] = h), (v[34] = f))
          : (f = v[34]),
        v[35] !== j || v[36] !== P || v[37] !== I || v[38] !== A.created_at
          ? ((y = P
              ? (0, a.jsx)(e5.G, {
                  appearance: "secondary",
                  "aria-label": j.formatMessage(te.openInvoiceLinkAriaLabel, { createdDate: new Date(A.created_at) }),
                  className:
                    "after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring",
                  href: P,
                  initiator: "open_in_browser_bridge",
                  isBrowserEnabled: !1,
                  onClick: I,
                  children: (0, a.jsx)(ei.uM3, {}),
                })
              : null),
            (v[35] = j),
            (v[36] = P),
            (v[37] = I),
            (v[38] = A.created_at),
            (v[39] = y))
          : (y = v[39]),
        v[40] !== T || v[41] !== y
          ? ((x = (0, a.jsx)("td", {
              className: "px-3 py-2 text-end",
              children: (0, a.jsxs)("div", { className: "flex items-center justify-end gap-2", children: [T, y] }),
            })),
            (v[40] = T),
            (v[41] = y),
            (v[42] = x))
          : (x = v[42]),
        v[43] !== g || v[44] !== f || v[45] !== x || v[46] !== n || v[47] !== u || v[48] !== d
          ? ((b = (0, a.jsxs)("tr", { className: n, children: [u, d, g, f, x] })),
            (v[43] = g),
            (v[44] = f),
            (v[45] = x),
            (v[46] = n),
            (v[47] = u),
            (v[48] = d),
            (v[49] = b))
          : (b = v[49]),
        b
      )
    }
    function e8(e) {
      return (0, a.jsx)(
        c.A,
        {
          ...("default" === e.seat_type ? te.standardSeatQuantityDelta : te.premiumSeatQuantityDelta),
          values: { quantityDelta: (0, a.jsx)(eh.Gr, { value: e.quantity_delta, signDisplay: "always" }) },
        },
        e.seat_type,
      )
    }
    function e9(e) {
      let t,
        n = (0, s.c)(13),
        { transaction: l } = e
      if ("gift_card" === l.type) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(c.A, { ...te.giftCardTransactionType })), (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if ("wallet" === l.type) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(c.A, { ...te.walletAdjustmentTransactionType })), (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      switch (l.product?.type) {
        case "credits": {
          let e,
            t = l.product.is_gifted ? te.giftedCreditsTransactionType : te.creditsTransactionType
          return (n[2] !== t ? ((e = (0, a.jsx)(c.A, { ...t })), (n[2] = t), (n[3] = e)) : (e = n[3]), e)
        }
        case "credits_top_up": {
          let e
          return (
            n[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(c.A, { ...te.creditsAutoReloadTransactionType })), (n[4] = e))
              : (e = n[4]),
            e
          )
        }
        case "subscription":
          if (l.product.is_seat_purchase) {
            let e
            return (
              n[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { ...te.businessSeatsTransactionType })), (n[5] = e))
                : (e = n[5]),
              e
            )
          }
          if (
            ["chatgptteamplan", "self_serve_business_prolite", "chatgptbusiness_usage_based"].includes(l.product.plan)
          ) {
            let e
            return (
              n[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { ...te.businessPlanTransactionType })), (n[6] = e))
                : (e = n[6]),
              e
            )
          }
          if (
            ["chatgptgoplan", "chatgptgo_partner_managed", "chatgptgofreeplan_with_expiration"].includes(l.product.plan)
          ) {
            let e
            return (
              n[7] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { ...te.chatGptGoTransactionType })), (n[7] = e))
                : (e = n[7]),
              e
            )
          }
          if (
            [
              "chatgptplusplan",
              "chatgptplus_partner_managed",
              "chatgptplusfreeplan",
              "chatgptplusfreeplan_with_expiration",
              "chatgptplus_sponsored_with_expiration",
            ].includes(l.product.plan)
          ) {
            let e
            return (
              n[8] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { ...te.chatGptPlusTransactionType })), (n[8] = e))
                : (e = n[8]),
              e
            )
          }
          if ("chatgptpromax" === l.product.plan || "chatgptpromaxfreeplan_with_expiration" === l.product.plan) {
            let e
            return (
              n[9] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { ...te.chatGptProTierTransactionType, values: { plan: "promax" } })),
                  (n[9] = e))
                : (e = n[9]),
              e
            )
          }
          if (
            [
              "chatgptpro",
              "chatgptproplan",
              "chatgptpro_partner_managed",
              "chatgptprofreeplan",
              "chatgptprofreeplan_with_expiration",
            ].includes(l.product.plan)
          ) {
            let e
            return (
              n[10] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { ...te.chatGptProTierTransactionType, values: { plan: "pro" } })), (n[10] = e))
                : (e = n[10]),
              e
            )
          }
          if (
            ["chatgptprolite", "chatgptprolite_partner_managed", "chatgptprolitefreeplan_with_expiration"].includes(
              l.product.plan,
            )
          ) {
            let e
            return (
              n[11] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(c.A, { ...te.chatGptProTierTransactionType, values: { plan: "prolite" } })),
                  (n[11] = e))
                : (e = n[11]),
              e
            )
          }
      }
      return (
        n[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(c.A, { ...te.invoiceTransactionType })), (n[12] = t))
          : (t = n[12]),
        t
      )
    }
    let te = (0, eh.YK)({
      transactionHistoryTitle: { id: "settingsModal.transactionHistory.title", defaultMessage: "Transaction history" },
      transactionTypeHeader: { id: "settingsModal.transactionHistory.typeHeader", defaultMessage: "Type" },
      transactionDateHeader: { id: "settingsModal.transactionHistory.dateHeader", defaultMessage: "Date" },
      transactionStatusHeader: { id: "settingsModal.transactionHistory.statusHeader", defaultMessage: "Status" },
      transactionAmountHeader: { id: "settingsModal.transactionHistory.amountHeader", defaultMessage: "Amount" },
      giftCardTransactionType: { id: "settingsModal.transactionHistory.product.giftCard", defaultMessage: "Gift card" },
      walletAdjustmentTransactionType: {
        id: "settingsModal.transactionHistory.product.walletAdjustment",
        defaultMessage: "Adjustment",
      },
      walletAdjustmentTooltip: {
        id: "settingsModal.transactionHistory.product.walletAdjustment.tooltip",
        defaultMessage: "A change to your account balance, such as a refund, credit, or billing correction",
      },
      walletAdjustmentTooltipTrigger: {
        id: "settingsModal.transactionHistory.product.walletAdjustment.tooltipTrigger",
        defaultMessage: "More information about this adjustment",
      },
      creditsTransactionType: { id: "settingsModal.transactionHistory.product.credits", defaultMessage: "Credits" },
      giftedCreditsTransactionType: {
        id: "settingsModal.transactionHistory.product.giftedCredits",
        defaultMessage: "Gifted credits",
      },
      creditsAutoReloadTransactionType: {
        id: "settingsModal.transactionHistory.product.creditsAutoReload",
        defaultMessage: "Credits auto-reload",
      },
      businessPlanTransactionType: {
        id: "settingsModal.transactionHistory.product.businessPlan",
        defaultMessage: "Business plan",
      },
      businessSeatsTransactionType: {
        id: "settingsModal.transactionHistory.product.additionalBusinessSeats",
        defaultMessage: "Seat change",
      },
      chatGptGoTransactionType: {
        id: "settingsModal.transactionHistory.product.chatGptGo",
        defaultMessage: "ChatGPT Go",
      },
      chatGptPlusTransactionType: {
        id: "settingsModal.transactionHistory.product.chatGptPlus",
        defaultMessage: "ChatGPT Plus",
      },
      chatGptProTierTransactionType: {
        id: "settingsModal.transactionHistory.product.chatGptProNumberedTier",
        defaultMessage: "ChatGPT {plan, select, prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}",
      },
      invoiceTransactionType: { id: "settingsModal.transactionHistory.product.invoice", defaultMessage: "Invoice" },
      transactionStatusCredit: { id: "settingsModal.transactionHistory.status.credit", defaultMessage: "Credit" },
      transactionStatusDebit: { id: "settingsModal.transactionHistory.status.debit", defaultMessage: "Debit" },
      invoiceStatusPaid: { id: "settingsModal.invoiceStatusPaid", defaultMessage: "Paid" },
      invoiceStatusDue: { id: "settingsModal.invoiceStatusDue", defaultMessage: "Due" },
      invoiceStatusVoid: { id: "settingsModal.invoiceStatusVoid", defaultMessage: "Void" },
      invoiceStatusUncollectible: { id: "settingsModal.invoiceStatusUncollectible", defaultMessage: "Failed" },
      invoiceStatusDraft: { id: "settingsModal.invoiceStatusDraft", defaultMessage: "Draft" },
      openInvoiceLinkAriaLabel: {
        id: "settingsModal.openInvoiceLinkAriaLabel",
        defaultMessage: "Open invoice from {createdDate, date, long}",
      },
      standardSeatQuantityDelta: {
        id: "settingsModal.transactionHistory.product.standardSeatQuantityDelta",
        defaultMessage: "Standard {quantityDelta}",
      },
      premiumSeatQuantityDelta: {
        id: "settingsModal.transactionHistory.product.premiumSeatQuantityDelta",
        defaultMessage: "Premium {quantityDelta}",
      },
    })
    function tt(e) {
      let t,
        n,
        l,
        d,
        p,
        g,
        m,
        _,
        f,
        y,
        x,
        b,
        v,
        A,
        T,
        E,
        I,
        j = (0, s.c)(60),
        { accountId: w, onViewAll: C, userId: S, onNoExpenseableInvoice: P } = e,
        M = (0, r.gh)(h.u)
      j[0] !== w ? ((t = to(w, 4, null)), (j[0] = w), (j[1] = t)) : (t = j[1])
      let { data: L, isPending: O, isError: k, refetch: G } = (0, i.I)(t),
        [R, D] = (0, u.ok)(),
        U = (0, u.zy)(),
        H = U.state?.invoiceExpensingOwner,
        W = null == H || (H.accountId === w && H.userId === S)
      j[2] !== R ? ((n = R.get("expense_invoice")), (j[2] = R), (j[3] = n)) : (n = j[3])
      let F = "latest" === n,
        V = (0, o.useRef)(!1),
        K = F && W
      j[4] !== w || j[5] !== K ? ((l = (0, z.Z)(w, K)), (j[4] = w), (j[5] = K), (j[6] = l)) : (l = j[6])
      let { data: Z, isPending: $, isLoadingError: X } = (0, i.I)(l)
      j[7] !== L?.transactions || j[8] !== L?.transactions.find
        ? ((d = L?.transactions.find(ta)), (j[7] = L?.transactions), (j[8] = L?.transactions.find), (j[9] = d))
        : (d = j[9])
      let Q = d,
        J = L?.next_cursor ?? null,
        ee = F && W && Z?.eligible === !0 && null == Q && null != J
      ;(j[10] !== w || j[11] !== J
        ? ((p = ["consumer-billing", w, "latest-expenseable-invoice", J]), (j[10] = w), (j[11] = J), (j[12] = p))
        : (p = j[12]),
        j[13] !== w || j[14] !== J
          ? ((g = async (e) => {
              let { signal: t } = e,
                n = J
              for (; null != n;) {
                let e = await tc(w, 10, n, t),
                  a = e.transactions.find(tn)
                if (a) return a.id
                n = e.next_cursor ?? null
              }
              return null
            }),
            (j[13] = w),
            (j[14] = J),
            (j[15] = g))
          : (g = j[15]),
        j[16] !== ee || j[17] !== p || j[18] !== g
          ? ((m = { queryKey: p, enabled: ee, queryFn: g, staleTime: 0, retry: !1, gcTime: 0 }),
            (j[16] = ee),
            (j[17] = p),
            (j[18] = g),
            (j[19] = m))
          : (m = j[19]))
      let { data: et, isPending: ea, isError: es, refetch: el } = (0, i.I)(m),
        ei = F && W && (k || (ee && es)),
        er = F && (!W || (!O && !$ && !X && !ei && (!ee || !ea))),
        eo = W && Z?.eligible === !0 && null != L,
        ec = er && eo ? (Q?.id ?? (ee ? et : null)) : null,
        [eu, ed] = (0, o.useState)(null),
        ep = F && W
      ep || null == eu ? null == eu && null != ec && ed(ec) : ed(null)
      let eg = ep ? eu : null
      return (j[20] !== eo || j[21] !== er || j[22] !== F || j[23] !== eg || j[24] !== P || j[25] !== M || j[26] !== D
        ? ((f = () => {
            if (!F) {
              V.current = !1
              return
            }
            if (er && !V.current) {
              if (((V.current = !0), null != eg))
                return void (0, Y.A)(M, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_INVOICE_EXPENSING_OPENED")
              ;(eo && P(), D(ts, { replace: !0, preventScrollReset: !0 }))
            }
          }),
          (_ = [F, er, eg, eo, M, P, D]),
          (j[20] = eo),
          (j[21] = er),
          (j[22] = F),
          (j[23] = eg),
          (j[24] = P),
          (j[25] = M),
          (j[26] = D),
          (j[27] = _),
          (j[28] = f))
        : ((_ = j[27]), (f = j[28])),
      (0, o.useEffect)(f, _),
      null != eg || ei || O || k || L?.transactions.length !== 0)
        ? (j[29] !== w || j[30] !== eg || j[31] !== Z || j[32] !== D
            ? ((y =
                null != eg &&
                Z?.eligible &&
                (0, a.jsx)(en, {
                  accountId: w,
                  invoiceId: eg,
                  preferences: Z,
                  onClose: () => D(ts, { replace: !0, preventScrollReset: !0 }),
                })),
              (j[29] = w),
              (j[30] = eg),
              (j[31] = Z),
              (j[32] = D),
              (j[33] = y))
            : (y = j[33]),
          j[34] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = (0, a.jsx)(c.A, {
                id: "settingsModal.transactionHistory.title",
                defaultMessage: "Transaction history",
              })),
              (j[34] = x))
            : (x = j[34]),
          j[35] !== L?.next_cursor || j[36] !== C || j[37] !== M
            ? ((b =
                L?.next_cursor != null
                  ? (0, a.jsx)(N.$, {
                      color: "secondary",
                      size: "toolbar",
                      onClick: () => {
                        ;((0, Y.A)(M, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_VIEW_ALL_INVOICES_CLICKED"), C())
                      },
                      children: (0, a.jsx)(c.A, {
                        id: "settingsModal.transactionHistory.viewAll",
                        defaultMessage: "View all",
                      }),
                    })
                  : null),
              (j[35] = L?.next_cursor),
              (j[36] = C),
              (j[37] = M),
              (j[38] = b))
            : (b = j[38]),
          j[39] !== b
            ? ((v = (0, a.jsx)(B.X.Header, { title: x, actions: b })), (j[39] = b), (j[40] = v))
            : (v = j[40]),
          j[41] !== ei || j[42] !== k || j[43] !== G || j[44] !== el
            ? ((A =
                ei &&
                (0, a.jsx)(q.E, {
                  onRetry: () => {
                    k ? G() : el()
                  },
                })),
              (j[41] = ei),
              (j[42] = k),
              (j[43] = G),
              (j[44] = el),
              (j[45] = A))
            : (A = j[45]),
          j[46] !== w || j[47] !== L || j[48] !== ei || j[49] !== k || j[50] !== O || j[51] !== M
            ? ((T =
                (!ei || !k) &&
                (0, a.jsx)(tr, {
                  accountId: w,
                  data: L,
                  isPending: O,
                  isError: k,
                  onViewInvoice: () => (0, Y.A)(M, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_VIEW_INVOICE_CLICKED"),
                })),
              (j[46] = w),
              (j[47] = L),
              (j[48] = ei),
              (j[49] = k),
              (j[50] = O),
              (j[51] = M),
              (j[52] = T))
            : (T = j[52]),
          j[53] !== A || j[54] !== T
            ? ((E = (0, a.jsxs)(B.X.Content, { children: [A, T] })), (j[53] = A), (j[54] = T), (j[55] = E))
            : (E = j[55]),
          j[56] !== y || j[57] !== v || j[58] !== E
            ? ((I = (0, a.jsxs)(B.X, { children: [y, v, E] })), (j[56] = y), (j[57] = v), (j[58] = E), (j[59] = I))
            : (I = j[59]),
          I)
        : null
    }
    function tn(e) {
      return "invoice" === e.type && e.invoice_expensing_eligible
    }
    function ta(e) {
      return "invoice" === e.type && e.invoice_expensing_eligible
    }
    function ts(e) {
      let t = new URLSearchParams(e)
      return (t.delete("expense_invoice"), t)
    }
    function tl(e) {
      let t,
        n = (0, s.c)(3),
        { accountId: l, onBack: i } = e
      return (
        n[0] !== l || n[1] !== i
          ? ((t = (0, a.jsx)(ti, { accountId: l, onBack: i }, l)), (n[0] = l), (n[1] = i), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function ti(e) {
      let t,
        n,
        l,
        r,
        u,
        d,
        p,
        g,
        m = (0, s.c)(25),
        { accountId: _, onBack: h } = e
      m[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = [null]), (m[0] = t)) : (t = m[0])
      let [f, y] = (0, o.useState)(t),
        x = f[f.length - 1] ?? null
      m[1] !== _ || m[2] !== x ? ((n = to(_, 10, x)), (m[1] = _), (m[2] = x), (m[3] = n)) : (n = m[3])
      let { data: b, isPending: v, isError: A, isFetching: T } = (0, i.I)(n),
        E = f.length > 1,
        I = b?.next_cursor
      return (
        m[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(ei.z_d, {})),
            (r = (0, a.jsx)(c.A, { id: "settingsModal.back", defaultMessage: "Back" })),
            (m[4] = l),
            (m[5] = r))
          : ((l = m[4]), (r = m[5])),
        m[6] !== h
          ? ((u = (0, a.jsx)("div", {
              children: (0, a.jsxs)(N.$, { color: "ghost", size: "toolbar", onClick: h, children: [l, r] }),
            })),
            (m[6] = h),
            (m[7] = u))
          : (u = m[7]),
        m[8] !== _ || m[9] !== b || m[10] !== A || m[11] !== v
          ? ((d = (0, a.jsx)(tr, { accountId: _, data: b, isPending: v, isError: A })),
            (m[8] = _),
            (m[9] = b),
            (m[10] = A),
            (m[11] = v),
            (m[12] = d))
          : (d = m[12]),
        m[13] !== f || m[14] !== b || m[15] !== E || m[16] !== A || m[17] !== T || m[18] !== v || m[19] !== I
          ? ((p =
              !v && !A && null != b && b.transactions.length > 0 && (E || null != I)
                ? (0, a.jsxs)("div", {
                    className: "flex items-center justify-between",
                    children: [
                      (0, a.jsxs)(N.$, {
                        color: "secondary",
                        size: "toolbar",
                        disabled: !E || T,
                        onClick: () => y(f.slice(0, -1)),
                        children: [
                          (0, a.jsx)(ei.z_d, {}),
                          (0, a.jsx)(c.A, {
                            id: "settingsModal.transactionHistory.pagination.previous",
                            defaultMessage: "Previous",
                          }),
                        ],
                      }),
                      (0, a.jsxs)(N.$, {
                        color: "secondary",
                        size: "toolbar",
                        disabled: null == I || T,
                        onClick: () => {
                          null != I && y([...f, I])
                        },
                        children: [
                          (0, a.jsx)(c.A, {
                            id: "settingsModal.transactionHistory.pagination.next",
                            defaultMessage: "Next",
                          }),
                          (0, a.jsx)(ei.uM3, {}),
                        ],
                      }),
                    ],
                  })
                : null),
            (m[13] = f),
            (m[14] = b),
            (m[15] = E),
            (m[16] = A),
            (m[17] = T),
            (m[18] = v),
            (m[19] = I),
            (m[20] = p))
          : (p = m[20]),
        m[21] !== u || m[22] !== d || m[23] !== p
          ? ((g = (0, a.jsxs)(a.Fragment, { children: [u, d, p] })), (m[21] = u), (m[22] = d), (m[23] = p), (m[24] = g))
          : (g = m[24]),
        g
      )
    }
    function tr(e) {
      let t,
        n = (0, s.c)(6),
        { accountId: l, data: i, isPending: r, isError: o, onViewInvoice: u } = e
      if (r) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(es.L, {
                children: (0, a.jsx)(c.A, {
                  id: "settingsModal.transactionHistory.loading",
                  defaultMessage: "Loading transactions",
                }),
              })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if (o) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("p", {
                role: "alert",
                className: "text-sm text-warning",
                children: (0, a.jsx)(c.A, {
                  id: "settingsModal.transactionHistory.loadError",
                  defaultMessage: "Unable to load transactions. Please try again.",
                }),
              })),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      return (
        n[2] !== l || n[3] !== i || n[4] !== u
          ? ((t =
              null != i && i.transactions.length > 0
                ? (0, a.jsx)(U.t, {
                    children: (0, a.jsx)(e4, { accountId: l, transactions: i.transactions, onViewInvoice: u }),
                  })
                : (0, a.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, a.jsx)(c.A, {
                      id: "settingsModal.transactionHistory.empty",
                      defaultMessage: "No transactions available",
                    }),
                  })),
            (n[2] = l),
            (n[3] = i),
            (n[4] = u),
            (n[5] = t))
          : (t = n[5]),
        t
      )
    }
    function to(e, t, n) {
      return (0, e0.j)({
        queryKey: ["consumer-billing", e, "transactions", t, n],
        queryFn: ({ signal: a }) => tc(e, t, n, a),
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: "always",
        refetchOnWindowFocus: "always",
        refetchOnReconnect: "always",
      })
    }
    function tc(e, t, n, a) {
      return ev.CodexRequest.safeGet("/payments/transaction-history", {
        parameters: { query: { account_id: e, limit: t, cursor: n ?? void 0 } },
        additionalHeaders: { [e1.zBc]: e },
        signal: a,
      })
    }
    var tu = n("Ssp7"),
      td = n("bNMl"),
      tp = n("dT9t")
    function tg(e) {
      let t,
        n,
        l,
        d,
        p,
        m,
        _,
        f,
        y,
        b,
        v,
        A,
        T,
        I,
        j,
        w,
        C = (0, s.c)(65),
        { account: S, accountId: P } = e,
        M = (0, r.gh)(h.u)
      C[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Set()), (C[0] = t)) : (t = C[0])
      let L = (0, o.useRef)(t),
        O = (0, E.A)(),
        k = (0, u.Zp)(),
        { data: G, isPending: R, isFetching: H, isError: W, refetch: F } = (0, r._U)(g.kL, P),
        { client: z } = (0, x.cn)()
      C[1] !== z ? ((n = z.getContext().user?.country?.trim().toUpperCase()), (C[1] = z), (C[2] = n)) : (n = C[2])
      let q = n
      C[3] !== S || C[4] !== G || C[5] !== z
        ? ((l = (0, tu.k)(S, G, (0, tu.x)(z))), (C[3] = S), (C[4] = G), (C[5] = z), (C[6] = l))
        : (l = C[6])
      let { canRedeem: V, showWallet: K, usdBalance: Z } = l,
        $ = 0 !== Z ? Z : G?.balance,
        X = !H && !W && G?.balance === 0 && null == G.currency && V
      ;(C[7] !== P || C[8] !== q
        ? ((d = ["consumer-billing", P, "wallet-currency", q]), (C[7] = P), (C[8] = q), (C[9] = d))
        : (d = C[9]),
        C[10] !== z || C[11] !== q
          ? ((p = (e) => {
              let { signal: t } = e
              return (0, tp.e)({
                country: q ?? "US",
                signal: t,
                isPricingEnabled: (e) => z.getLayer("3768341700").get(e, !1),
              })
            }),
            (C[10] = z),
            (C[11] = q),
            (C[12] = p))
          : (p = C[12]),
        C[13] !== X || C[14] !== d || C[15] !== p
          ? ((m = { queryKey: d, queryFn: p, enabled: X, staleTime: 0, retry: !1 }),
            (C[13] = X),
            (C[14] = d),
            (C[15] = p),
            (C[16] = m))
          : (m = C[16]))
      let { data: Q, isLoading: J, isError: ee, refetch: et } = (0, i.I)(m),
        en = 0 !== Z ? "usd" : (G?.currency ?? (X ? Q?.currency_config.symbol_code : null)),
        ea = R || H || (X && J)
      if (
        (C[17] !== en || C[18] !== W || C[19] !== X || C[20] !== ee
          ? (W
              ? (_ = "CHATGPT_WEB_CONSUMER_WALLET_BALANCE_UNAVAILABLE_REASON_BALANCE_FETCH_FAILED")
              : X && ee
                ? (_ = "CHATGPT_WEB_CONSUMER_WALLET_BALANCE_UNAVAILABLE_REASON_PRICING_FAILED")
                : null == en && (_ = "CHATGPT_WEB_CONSUMER_WALLET_BALANCE_UNAVAILABLE_REASON_MISSING_CURRENCY"),
            (C[17] = en),
            (C[18] = W),
            (C[19] = X),
            (C[20] = ee),
            (C[21] = _))
          : (_ = C[21]),
        C[22] !== P || C[23] !== W || C[24] !== ea || C[25] !== _ || C[26] !== M || C[27] !== K
          ? ((f = () => {
              ea ||
                (!W && !K) ||
                L.current.has(P) ||
                (M.get(td.YV).logProductEvent(ed.h3, {
                  result:
                    null == _
                      ? "CHATGPT_WEB_CONSUMER_WALLET_BALANCE_RESULT_READY"
                      : "CHATGPT_WEB_CONSUMER_WALLET_BALANCE_RESULT_UNAVAILABLE",
                  reason: _,
                }),
                L.current.add(P))
            }),
            (C[22] = P),
            (C[23] = W),
            (C[24] = ea),
            (C[25] = _),
            (C[26] = M),
            (C[27] = K),
            (C[28] = f))
          : (f = C[28]),
        C[29] !== P || C[30] !== W || C[31] !== ea || C[32] !== _ || C[33] !== M || C[34] !== K
          ? ((y = [P, W, ea, _, M, K]),
            (C[29] = P),
            (C[30] = W),
            (C[31] = ea),
            (C[32] = _),
            (C[33] = M),
            (C[34] = K),
            (C[35] = y))
          : (y = C[35]),
        (0, o.useEffect)(f, y),
        R || (!W && !K))
      )
        return null
      if (ea) {
        let e
        ;(C[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsxs)("div", {
              role: "status",
              className: "flex items-center gap-2 text-sm text-secondary",
              children: [
                (0, a.jsx)(ex.y, { className: "icon-xs shrink-0 text-secondary" }),
                (0, a.jsx)(c.A, { id: "settingsModal.walletBalance.loading", defaultMessage: "Loading balance\u2026" }),
              ],
            })),
            (C[36] = e))
          : (e = C[36]),
          (b = e))
      } else if (null != _ || null == en || null == $) {
        let e, t, n, s
        ;(C[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(c.A, { id: "settingsModal.walletBalance.unavailable", defaultMessage: "Not available" })),
            (C[37] = e))
          : (e = C[37]),
          C[38] !== X || C[39] !== F || C[40] !== et
            ? ((t = () => {
                ;(F(), X && et())
              }),
              (C[38] = X),
              (C[39] = F),
              (C[40] = et),
              (C[41] = t))
            : (t = C[41]),
          C[42] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(c.A, { id: "settings.consumerBilling.retry", defaultMessage: "Retry" })), (C[42] = n))
            : (n = C[42]),
          C[43] !== t
            ? ((s = (0, a.jsxs)("div", {
                role: "alert",
                className: "flex items-center gap-2 text-sm text-warning",
                children: [e, (0, a.jsx)(N.$, { color: "secondary", size: "toolbar", onClick: t, children: n })],
              })),
              (C[43] = t),
              (C[44] = s))
            : (s = C[44]),
          (b = s))
      } else {
        let e,
          t,
          n = G?.has_redeemed_gift_card === !0 ? -$ : Math.max(0, -$)
        ;(C[45] !== en || C[46] !== O || C[47] !== n
          ? ((e = (0, ec.J)(O, n, en)), (C[45] = en), (C[46] = O), (C[47] = n), (C[48] = e))
          : (e = C[48]),
          C[49] !== e
            ? ((t = (0, a.jsx)("p", { className: "text-sm text-default select-text", children: e })),
              (C[49] = e),
              (C[50] = t))
            : (t = C[50]),
          (b = t))
      }
      return (
        C[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, a.jsx)(c.A, { id: "settingsModal.walletBalance.title.v2", defaultMessage: "Balance" })),
            (C[51] = v))
          : (v = C[51]),
        C[52] !== V || C[53] !== k
          ? ((A = V
              ? (0, a.jsx)(N.$, {
                  color: "secondary",
                  size: "toolbar",
                  onClick: () => void k("/redeem?entry_point=billing"),
                  children: (0, a.jsx)(c.A, {
                    id: "settings.consumerBilling.redeem",
                    defaultMessage: "Redeem gift card",
                  }),
                })
              : null),
            (C[52] = V),
            (C[53] = k),
            (C[54] = A))
          : (A = C[54]),
        C[55] !== A ? ((T = (0, a.jsx)(B.X.Header, { title: v, actions: A })), (C[55] = A), (C[56] = T)) : (T = C[56]),
        C[57] !== M
          ? ((I = (0, a.jsx)("p", {
              children: (0, a.jsx)(c.A, {
                id: "settingsModal.walletBalance.fundingHelp.v2",
                defaultMessage:
                  "Your balance includes redeemed OpenAI gift cards and other account credits, like billing adjustments. It's automatically applied to eligible payments, including ChatGPT subscriptions and credit purchases. <helpCenterLink>Learn more</helpCenterLink>",
                values: {
                  helpCenterLink: (e) =>
                    (0, a.jsx)(e5.G, {
                      appearance: "secondary",
                      href: "https://help.openai.com/articles/20001508",
                      initiator: "open_in_browser_bridge",
                      onActivate: () => (0, Y.A)(M, "CHATGPT_WEB_BILLING_SETTINGS_ACTION_TYPE_BALANCE_HELP_OPENED"),
                      children: e,
                    }),
                },
              }),
            })),
            (C[57] = M),
            (C[58] = I))
          : (I = C[58]),
        C[59] !== b || C[60] !== I
          ? ((j = (0, a.jsx)(B.X.Content, {
              children: (0, a.jsx)(U.t, { children: (0, a.jsx)(D.ic, { label: b, description: I, control: null }) }),
            })),
            (C[59] = b),
            (C[60] = I),
            (C[61] = j))
          : (j = C[61]),
        C[62] !== T || C[63] !== j
          ? ((w = (0, a.jsxs)(B.X, { children: [T, j] })), (C[62] = T), (C[63] = j), (C[64] = w))
          : (w = C[64]),
        w
      )
    }
    let tm = (0, o.lazy)(async () => ({
        default: (await Promise.all([n.e(393623), n.e(332236), n.e(975295)]).then(() => n("FwPE"))).CancellationDialog,
      })),
      t_ = (0, o.lazy)(async () => ({
        default: (await Promise.all([n.e(393623), n.e(332236), n.e(633082)]).then(() => n("IpWz")))
          .GoPromotionSetupReturnReview,
      }))
    function th() {
      let e,
        t,
        n,
        l,
        i = (0, s.c)(16),
        [r] = (0, o.useState)(ty)
      ;(i[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = []), (i[0] = e)) : (e = i[0]), (0, o.useEffect)(tf, e))
      let { accountId: c, userId: u, authMethod: g, isLoading: m } = (0, d.As)(),
        { data: _, isLoading: h } = (0, p.YL)()
      if (!h && _?.structure === "personal" && _.id === c && null != u) {
        let e,
          t,
          n = c + u
        return (
          i[1] !== m || i[2] !== g || i[3] !== _
            ? ((e = !1), (i[1] = m), (i[2] = g), (i[3] = _), (i[4] = e))
            : (e = i[4]),
          i[5] !== c || i[6] !== r || i[7] !== n || i[8] !== e || i[9] !== u
            ? ((t = (0, a.jsx)(tx, { accountId: c, userId: u, recoveryEnabled: e, setupIntentId: r }, n)),
              (i[5] = c),
              (i[6] = r),
              (i[7] = n),
              (i[8] = e),
              (i[9] = u),
              (i[10] = t))
            : (t = i[10]),
          t
        )
      }
      return (
        i[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(y.s, { slug: "billing" })), (i[11] = t))
          : (t = i[11]),
        i[12] !== h ? ((n = h ? (0, a.jsx)(es.L, {}) : null), (i[12] = h), (i[13] = n)) : (n = i[13]),
        i[14] !== n
          ? ((l = (0, a.jsx)(f.P, { overview: tb, title: t, children: n })), (i[14] = n), (i[15] = l))
          : (l = i[15]),
        l
      )
    }
    function tf() {
      if ("u" < typeof window) return
      let e = new URL(window.location.href)
      if ("1" === e.searchParams.get(l.Cm)) {
        for (let t of l.zD) e.searchParams.delete(t)
        window.history.replaceState(window.history.state, "", e)
      }
    }
    function ty() {
      return "u" > typeof window && "1" === new URL(window.location.href).searchParams.get(l.Cm) ? (0, l.rN)() : null
    }
    function tx(e) {
      let t,
        n,
        d,
        p,
        m,
        v,
        A,
        T,
        E,
        I,
        j,
        w,
        N = (0, s.c)(37),
        { accountId: C, userId: S, recoveryEnabled: P, setupIntentId: M } = e,
        L = (0, r.gh)(h.u)
      N[0] !== C || N[1] !== M || N[2] !== S
        ? ((t = () => (0, l.fn)({ accountId: C, userId: S }, M)), (N[0] = C), (N[1] = M), (N[2] = S), (N[3] = t))
        : (t = N[3])
      let [O, k] = (0, o.useState)(t),
        [G, R] = (0, o.useState)(!1),
        B = (0, o.useRef)(!1)
      N[4] !== L
        ? ((n = () => {
            B.current ||
              ((B.current = !0),
              em(L, { actionType: "CHATGPT_WEB_BILLING_MANDATE_AUTHORIZATION_ACTION_TYPE_BILLING_VIEWED" }))
          }),
          (N[4] = L),
          (N[5] = n))
        : (n = N[5])
      let D = (0, o.useEffectEvent)(n)
      ;(N[6] !== D
        ? ((d = () => {
            D()
          }),
          (N[6] = D),
          (N[7] = d))
        : (d = N[7]),
        N[8] === Symbol.for("react.memo_cache_sentinel") ? ((p = []), (N[8] = p)) : (p = N[8]),
        (0, o.useEffect)(d, p))
      let { data: U, isPending: H, isError: W, refetch: F } = (0, r._U)(g.Bd, C),
        Y = (0, x.Zj)("200883286"),
        { client: z, getExperiment: V, isLoading: K } = (0, x.cn)(),
        Z = U?.entitlement.subscription_plan === "chatgptplus_no_payment_trial"
      ;(N[9] !== C ? ((m = (0, ek.Ie)(C)), (N[9] = C), (N[10] = m)) : (m = N[10]),
        N[11] !== Z || N[12] !== m
          ? ((v = { ...m, staleTime: 0, enabled: Z, refetchOnMount: "always" }), (N[11] = Z), (N[12] = m), (N[13] = v))
          : (v = N[13]))
      let { data: $, isFetching: Q, isError: J, isFetchedAfterMount: et, refetch: en } = (0, i.I)(v),
        ea = null == U ? null : (0, _.U)(U, $),
        [el, ei] = (0, u.ok)()
      N[14] !== el ? ((A = el.get("view")), (N[14] = el), (N[15] = A)) : (A = N[15])
      let er = "transactions" === A
      N[16] !== el || N[17] !== ei
        ? ((T = (e) => {
            let t = new URLSearchParams(el)
            ;(e ? t.set("view", "transactions") : t.delete("view"), ei(t))
          }),
          (N[16] = el),
          (N[17] = ei),
          (N[18] = T))
        : (T = N[18])
      let eo = T,
        [ec, eu] = (0, o.useState)(!1),
        ed = !1
      if (H) {
        let e
        ;(N[19] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(es.L, {})), (N[19] = e)) : (e = N[19]),
          (E = e))
      } else if (W || null == U || !1 === U.can_access_with_session) {
        let e
        ;(N[20] !== F ? ((e = (0, a.jsx)(q.E, { onRetry: () => void F() })), (N[20] = F), (N[21] = e)) : (e = N[21]),
          (E = e))
      } else {
        let e,
          t = Z && !et && Q,
          n = t || null == ea || (Z && (J || !et)) ? null : ea,
          { managementSource: s, showStripeSections: l } = (0, X.getBillingStripeAvailability)(U, n),
          i = ((ed = er) || K || z.getContext().user.userID, { buttonColor: "danger", placement: "bottom" }),
          r =
            null != n
              ? (0, a.jsx)(eW, { account: n, buttonColor: i.buttonColor, onCancelSubscriptionClick: () => eu(!0) })
              : null,
          c =
            !ed &&
            l &&
            null == s &&
            n?.entitlement.is_delinquent === !0 &&
            V("2990254994").get("prioritize_payment_methods", !1),
          u = l ? (0, a.jsx)(ew, { accountId: C }, "payment-methods") : null,
          d = (e) => {
            let s
            return (
              (s = t
                ? (0, a.jsx)(es.L, {})
                : null == n
                  ? (0, a.jsx)(q.E, { onRetry: () => void en() })
                  : (0, a.jsx)(
                      eH,
                      { hasRecoveryBanner: null != e, account: n, accountId: C },
                      n.entitlement.subscription_id,
                    )),
              (0, a.jsxs)(a.Fragment, {
                children: [
                  e,
                  null != M && null != n
                    ? (0, a.jsx)(o.Suspense, {
                        fallback: (0, a.jsx)(es.L, {}),
                        children: (0, a.jsx)(t_, {
                          accountId: C,
                          account: n,
                          returnedOwner: O,
                          onDismiss: () => k(null),
                        }),
                      })
                    : null,
                  c ? u : null,
                  l ? (0, a.jsx)(e_, { accountId: C }) : null,
                  s,
                  null,
                  Y ? (0, a.jsx)(tg, { account: U, accountId: C }) : null,
                  "middle" === i.placement ? r : null,
                  (0, a.jsx)(tt, {
                    accountId: C,
                    userId: S,
                    onViewAll: () => eo(!0),
                    onNoExpenseableInvoice: () => R(!0),
                  }),
                  (0, a.jsx)(ee, { accountId: C, scrollToExpense: G, onScrolled: () => R(!1) }),
                  l ? (0, a.jsx)(b.e, { accountId: C }) : null,
                  c ? null : u,
                  null != n
                    ? (0, a.jsxs)(a.Fragment, {
                        children: [
                          null,
                          "bottom" === i.placement ? r : null,
                          ec
                            ? (0, a.jsx)(o.Suspense, {
                                fallback: (0, a.jsx)(es.L, {}),
                                children: (0, a.jsx)(
                                  tm,
                                  { account: n, accountId: C, onClose: () => eu(!1) },
                                  n.entitlement.subscription_id,
                                ),
                              })
                            : null,
                        ],
                      })
                    : null,
                ],
              })
            )
          }
        ;(N[22] !== C || N[23] !== P || N[24] !== d || N[25] !== eo || N[26] !== ed || N[27] !== S
          ? ((e = ed
              ? (0, a.jsx)(tl, { accountId: C, onBack: () => eo(!1) })
              : (0, a.jsx)(eJ, { accountId: C, userId: S, enabled: P, children: d })),
            (N[22] = C),
            (N[23] = P),
            (N[24] = d),
            (N[25] = eo),
            (N[26] = ed),
            (N[27] = S),
            (N[28] = e))
          : (e = N[28]),
          (E = e))
      }
      return (
        N[29] !== ed
          ? ((I = ed
              ? (0, a.jsx)(c.A, {
                  id: "settings.billing.history.overview",
                  defaultMessage: "Review past transactions for your account",
                })
              : tb),
            (N[29] = ed),
            (N[30] = I))
          : (I = N[30]),
        N[31] !== ed
          ? ((j = ed
              ? (0, a.jsx)(c.A, { id: "settingsModal.transactionHistory.title", defaultMessage: "Transaction history" })
              : (0, a.jsx)(y.s, { slug: "billing" })),
            (N[31] = ed),
            (N[32] = j))
          : (j = N[32]),
        N[33] !== E || N[34] !== j || N[35] !== I
          ? ((w = (0, a.jsx)(f.P, { overview: I, title: j, children: E })),
            (N[33] = E),
            (N[34] = j),
            (N[35] = I),
            (N[36] = w))
          : (w = N[36]),
        w
      )
    }
    let tb = (0, a.jsx)(c.A, {
      id: "settings.overview.billing",
      defaultMessage: "Review your subscription and payment details",
    })
  },
  IzuK(e, t, n) {
    var a = n("ASxG"),
      s = n("Qg7S")
    n("XQoA")
    let l = a.k5n(["control", "refresh", "refresh_with_loss", "refresh_with_personalized_loss"]),
      i = "go-origin-plus-trial-return-request:"
    function r(e, t) {
      if (
        "plus" !== u(e) ||
        e.entitlement.is_active_subscription_gratis ||
        e.entitlement.discount?.promo_campaign_id === "students-2026-four-month-free" ||
        c(e) ||
        !t.checkGate("3600660324")
      )
        return null
      let n = l.safeParse(t.getLayer("3550013596").get("variant", "disabled"))
      if (!n.success) return null
      if ("refresh" !== n.data) return { variant: n.data }
      let a = t.getLayer("2302019720").get("variant", "disabled")
      return "remove_go" === a || "personalized" === a || "personalized_with_confirmation" === a
        ? { variant: n.data, refreshVariant: a }
        : { variant: n.data }
    }
    function o(e, t, n) {
      var a
      return "plus" === u(e) && n.getLayer("2090377145").get("show_plus_offer_else_go", !1)
        ? {
            page:
              null != (a = t) &&
              "percentage" in a.discount &&
              100 === a.discount.percentage &&
              (a.duration?.num_periods ?? 1) === 1
                ? "plus_offer"
                : "go_offer",
          }
        : { page: "confirm", skipPromotion: !1 }
    }
    function c(e, t = Date.now()) {
      let n = e.entitlement,
        a = n.trial
      return (
        "plus" === e.account.plan_type &&
        "chatgptplusplan" === n.subscription_plan &&
        "monthly" === n.billing_period &&
        !0 === e.last_active_subscription.will_renew &&
        a?.is_trialing === !0 &&
        "plus-1-month-free-for-go" === a.promo_campaign_id &&
        null != a.trial_ends_at &&
        Date.parse(a.trial_ends_at) >= t
      )
    }
    function u(e) {
      let t = d(e.entitlement.subscription_plan),
        n = e.eligible_offers?.offers?.some((t) => d(t.id) === e.account.plan_type)
      return null != t && !0 === n ? t : e.account.plan_type
    }
    function d(e) {
      if (null != e)
        switch (e) {
          case "chatgptgoplan":
            return "go"
          case "chatgptplusplan":
            return "plus"
          case "chatgptprolite":
            return "prolite"
          case "chatgptpro":
            return "pro"
          case "chatgptpromax":
            return "promax"
          default:
            return
        }
    }
    n.d(
      t,
      {},
      {
        B0: o,
        MT: function (e) {
          let t = u(e)
          return "prolite" === t
            ? "Pro 100"
            : "pro" === t
              ? "Pro 200"
              : "promax" === t
                ? "Pro 500"
                : "go" === t
                  ? "Go"
                  : "plus" === t
                    ? "Plus"
                    : "ChatGPT"
        },
        OC: function (e, t, n, a = r(e, n)) {
          let s = u(e)
          if (
            e.entitlement.is_active_subscription_gratis ||
            e.entitlement.discount?.promo_campaign_id === "students-2026-four-month-free"
          )
            return { page: "confirm", skipPromotion: !0 }
          if (c(e)) return { page: "go_trial" }
          if ("pro" === s && n.checkGate("2238071649")) return { page: "pro_offer" }
          if ("plus" === s && null != a) {
            let s = o(e, t, n),
              l = "plus_offer" === s.page || "go_offer" === s.page ? s.page : null,
              i = { ...a, offer: "go_offer" === l && null != a.refreshVariant ? "reconsider" : l }
            return null == i.offer
              ? { page: "confirm", skipPromotion: !1, flow: i }
              : "refresh_with_loss" === i.variant || "refresh_with_personalized_loss" === i.variant
                ? { page: "retention_loss", flow: i }
                : { page: i.offer, flow: i }
          }
          return o(e, t, n)
        },
        QR: function (e, t, n, a) {
          if (t || "Ready" !== e.loadingStatus || null == n) return !1
          let { user: l } = e.getContext()
          return l.userID === n && l.customIDs?.account_id === a && (0, s.z)(e)
        },
        W8: r,
        Wg: function (e, t, n = Date.now()) {
          try {
            let a = Number(t.getItem(i + e))
            if (!Number.isFinite(a) || a <= 0) return (t.removeItem(i + e), "none")
            return n - a >= 3e5 ? "expired" : "active"
          } catch {
            return "unavailable"
          }
        },
        _f: function (e) {
          let t = e.entitlement.discount
          return e.entitlement.is_active_subscription_gratis ||
            (t?.cancellation_policy === "immediate" && !t.discount_start_in_num_periods) ||
            c(e)
            ? "immediate"
            : !0 === e.entitlement.is_delinquent
              ? "unconfirmed"
              : "term_end"
        },
        cp: function (e) {
          return !1
        },
        f0: function (e, t, n = Date.now()) {
          try {
            return (t.setItem(i + e, String(n)), !0)
          } catch {
            return !1
          }
        },
        jq: c,
        vD: function (e, t) {
          t.removeItem(i + e)
        },
        wN: u,
      },
    )
  },
  mXrZ(e, t, n) {
    var a = n("ncoo")
    n.d(t, { J: () => a.I })
  },
  tRqc(e, t, n) {
    var a = n("MVHH"),
      s = n("bNMl"),
      l = n("XP4n")
    let i = {
        annual_offer: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ENTRY_POINT_ANNUAL_OFFER",
        keep_saving: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ENTRY_POINT_KEEP_SAVING",
        manage_billing_schedule: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ENTRY_POINT_MANAGE_BILLING_SCHEDULE",
      },
      r = {
        annual_offer: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_VIEW_OFFER_CLICKED",
        keep_saving: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_KEEP_SAVING_CLICKED",
        manage_billing_schedule: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_MANAGE_SCHEDULE_CLICKED",
        selected: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_CADENCE_SELECTED",
        succeeded: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_CADENCE_UPDATE_SUCCEEDED",
      },
      o = {
        monthly: a.hf.CHATGPT_WEB_SUBSCRIPTION_BILLING_INTERVAL_MONTH,
        yearly: a.hf.CHATGPT_WEB_SUBSCRIPTION_BILLING_INTERVAL_YEAR,
      },
      c = {
        monthly_will_continue: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_UPDATE_KIND_MONTHLY_WILL_CONTINUE",
        annual_will_continue: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_UPDATE_KIND_ANNUAL_WILL_CONTINUE",
        change_to_monthly: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_UPDATE_KIND_CHANGE_TO_MONTHLY",
        change_to_annual: "CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_UPDATE_KIND_CHANGE_TO_ANNUAL",
      }
    n.d(
      t,
      {},
      {
        x: function (e, { accountId: t, state: n, entryPoint: u, action: d = u, fromCadence: p, toCadence: g }) {
          e.get(s.YV).logProductEvent(a.Lk, {
            accountId: t,
            actionType: r[d],
            entryPoint: i[u],
            liveCadence: o[n.currentCadence],
            scheduledCadence: null == n.scheduledCadence ? void 0 : o[n.scheduledCadence],
            effectiveNextCadence: o[n.effectiveNextCadence],
            billingCurrency: n.billingCurrency,
            displayPricingSource: n.displayPricingSource,
            monthlyPrice: n.monthlyPrice.amount,
            annualMonthlyEquivalent: n.annualPrice.amount,
            annualSavingsAmount: n.annualSavingsAmount,
            renewalUtcDate: n.renewalDate.toISOString(),
            requiresReactivation: n.requiresReactivation,
            fromCadence: null == p ? void 0 : o[p],
            toCadence: null == g ? void 0 : o[g],
            updateKind: null == g ? void 0 : c[(0, l.ck)(n, g)],
          })
        },
      },
    )
  },
  XP4n(e, t, n) {
    var a = n("ASxG"),
      s = n("i3p7"),
      l = n("Y01V")
    function i(e) {
      return (
        "personal" === e.account.structure &&
        !0 === e.entitlement.has_active_subscription &&
        !e.entitlement.is_active_subscription_gratis &&
        "plus" === e.account.plan_type &&
        !e.entitlement.is_delinquent &&
        !e.entitlement.trial?.is_trialing &&
        !e.account.reseller_hosted_account &&
        null == e.entitlement.scheduled_plan_change &&
        null == (0, s.Ah)(e)
      )
    }
    let r = a.Ikc({
      status: a.aig().optional(),
      message: a.YjP().optional(),
      detail: a
        .KCZ([
          a.YjP(),
          a.Ikc({ error_type: a.YjP().optional(), message: a.YjP().optional(), description: a.YjP().optional() }),
        ])
        .optional(),
    })
    n.d(
      t,
      {},
      {
        F9: i,
        Rj: function (e, t) {
          let n = r.safeParse(e)
          if (!n.success) return "unknown"
          let { detail: a, status: s, message: l } = n.data
          if ("object" == typeof a && "subscription_update_pending" === a.error_type) return "update_processing"
          let i = ("string" == typeof a ? a : (a?.message ?? a?.description ?? l ?? "")).toLowerCase()
          return i.includes("matches the current subscription") || i.includes("matches the scheduled subscription")
            ? "stale_state"
            : i.includes("non-cadence future update") ||
                i.includes("another plan change") ||
                i.includes("future update scheduled")
              ? "conflicting_plan_change"
              : i.includes("not configured for this subscription") ||
                  i.includes("target price") ||
                  i.includes("target sku") ||
                  i.includes("unable to resolve")
                ? "missing_price_configuration"
                : "yearly" === t &&
                    (403 === s ||
                      i.includes("annual plus subscriptions are not enabled") ||
                      i.includes("trialing subscription") ||
                      i.includes("policy does not allow"))
                  ? "eligibility_changed"
                  : "unknown"
        },
        _N: function (e, t, n, a = Date.now()) {
          if (
            !i(e) ||
            null == t ||
            null == n ||
            "plus" !== t.plan_type ||
            t.is_delinquent ||
            !t.is_processor_stripe ||
            null == (0, l.hh)(t) ||
            t.billing_currency !== n.currency_config.symbol_code
          )
            return null
          let s = t.billing_period,
            r = t.scheduled_billing_period ?? null,
            o = new Date(t.active_until ?? ""),
            c = !t.will_renew
          if (null == s || r === s || !Number.isFinite(o.getTime()) || (c && o.getTime() <= a)) return null
          let u = n.currency_config.plus?.month,
            d = n.currency_config.plus?.year
          if (null == u || null == d || null == u.tax || null == d.tax || u.amount <= 0 || d.amount <= 0) return null
          let p = (u.amount - d.amount) * 12,
            g = p > 0 ? Math.floor(((u.amount - d.amount) / u.amount) * 100 + 1e-9) : 0
          return {
            currentCadence: s,
            scheduledCadence: r,
            effectiveNextCadence: r ?? s,
            renewalDate: o,
            requiresReactivation: c,
            billingCurrency: t.billing_currency,
            displayPricingSource: "checkout-pricing:" + n.country_code + ":" + t.billing_currency,
            monthlyPrice: { amount: u.amount, tax: u.tax },
            annualPrice: { amount: d.amount, tax: d.tax },
            annualSavingsAmount: p,
            annualSavingsPercentage: g,
            isAcquisitionCandidate:
              !0 === e.is_eligible_for_yearly_plus_existing_user_subscription && "monthly" === s && null == r && p > 0,
            isRetentionCandidate: "yearly" === s && "monthly" === r && p > 0,
          }
        },
        ck: function (e, t) {
          return e.currentCadence === t && null != e.scheduledCadence
            ? "monthly" === t
              ? "monthly_will_continue"
              : "annual_will_continue"
            : "monthly" === t
              ? "change_to_monthly"
              : "change_to_annual"
        },
        vV: function (e) {
          return e?.amount_due.amount === 0 && null != e.renewal_date && Number.isFinite(Date.parse(e.renewal_date))
        },
      },
    )
  },
  XQoA(e, t, n) {
    var a = n("laUo"),
      s = n("i3p7")
    n.d(
      t,
      {},
      {
        d: function (e) {
          if (null != (0, s.Ah)(e)) return "external_manage"
          if ("chatgptplus_no_payment_trial" === e.entitlement.subscription_plan) return "upgrade"
          let t = e.account.plan_type,
            n = (0, a.m6)(t),
            l = (0, a.m6)(e.entitlement.scheduled_plan_change?.plan_type),
            i =
              null != n && null != l && "downgrade" === (0, a.aL)({ currentPlan: n.pricePlan, targetPlan: l.pricePlan })
          if (!e.entitlement.is_active_subscription_gratis && "free" !== t) {
            if (!e.last_active_subscription.will_renew || null != e.entitlement.cancels_at) return "renew"
            if (i) return (0, a.gx)(l.pricePlan) ? "undo_downgrade" : "renew"
          }
          return "free" === t || "go" === t || "plus" === t
            ? "upgrade"
            : ("pro" === t || "promax" === t || "prolite" === t) && e.last_active_subscription.will_renew
              ? "change"
              : "view"
        },
        n: function (e) {
          return e.entitlement.is_active_subscription_gratis
            ? "personal" === e.account.structure &&
                !0 === e.entitlement.has_active_subscription &&
                (0, a.gx)(e.account.plan_type) &&
                e.features?.includes("gratis_subscription_cancellation") === !0
            : !0 === e.last_active_subscription.will_renew && null == e.entitlement.cancels_at
        },
      },
    )
  },
  QG3v(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("Uokk"),
      i = n("VsZQ")
    function r(e) {
      let t,
        n,
        r,
        o,
        c = (0, s.c)(28),
        { account: u, renewalPrice: d } = e,
        p = (0, i.A)(),
        g = u.entitlement.discount
      if (null == g) return null
      let m = u.account.plan_type,
        _ = g.discount_start_in_num_periods ?? 0,
        h = u.entitlement.billing_currency ?? "USD"
      c[0] !== h || c[1] !== g.amount || c[2] !== g.discount_type || c[3] !== p
        ? ((t =
            "percentage" === g.discount_type ? g.amount : p.formatNumber(g.amount, { style: "currency", currency: h })),
          (c[0] = h),
          (c[1] = g.amount),
          (c[2] = g.discount_type),
          (c[3] = p),
          (c[4] = t))
        : (t = c[4])
      let f = t
      c[5] !== g.discount_type || c[6] !== f || c[7] !== _ || c[8] !== m
        ? ((n = { plan: m, discountType: g.discount_type, discount: f, numPeriods: _ }),
          (c[5] = g.discount_type),
          (c[6] = f),
          (c[7] = _),
          (c[8] = m),
          (c[9] = n))
        : (n = c[9])
      let y = n
      if (_ > 0) {
        let e
        return (
          c[10] !== g.discount_type || c[11] !== f || c[12] !== _ || c[13] !== m
            ? ((e = (0, a.jsx)("p", {
                children: (0, a.jsx)(l.A, {
                  id: "settings.consumerBilling.futureDiscount.numberedTiers",
                  defaultMessage:
                    "Your {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}} discount will apply in {numPeriods, plural, one {the next billing period} other {# billing periods}}",
                  values: { plan: m, discountType: g.discount_type, discount: f, numPeriods: _ },
                }),
              })),
              (c[10] = g.discount_type),
              (c[11] = f),
              (c[12] = _),
              (c[13] = m),
              (c[14] = e))
            : (e = c[14]),
          e
        )
      }
      if (
        "plus" === m &&
        "students-2026-four-month-free" === g.promo_campaign_id &&
        "percentage" === g.discount_type &&
        100 === g.amount &&
        null != g.discount_expires_at &&
        Number.isFinite(Date.parse(g.discount_expires_at))
      ) {
        let e, t
        return (
          c[15] !== g.discount_expires_at || c[16] !== p
            ? ((e = p.formatDate(g.discount_expires_at, { year: "numeric", month: "short", day: "numeric" })),
              (c[15] = g.discount_expires_at),
              (c[16] = p),
              (c[17] = e))
            : (e = c[17]),
          c[18] !== e
            ? ((t = (0, a.jsx)("p", {
                children: (0, a.jsx)(l.A, {
                  id: "settings.consumerBilling.studentPlanEnd",
                  defaultMessage: "Your free student plan continues until {date}",
                  values: { date: e },
                }),
              })),
              (c[18] = e),
              (c[19] = t))
            : (t = c[19]),
          t
        )
      }
      c[20] !== u.entitlement.renews_at || c[21] !== p
        ? ((r =
            null == u.entitlement.renews_at
              ? null
              : p.formatDate(u.entitlement.renews_at, { year: "numeric", month: "short", day: "numeric" })),
          (c[20] = u.entitlement.renews_at),
          (c[21] = p),
          (c[22] = r))
        : (r = c[22])
      let x = r
      return (
        c[23] !== x || c[24] !== p || c[25] !== d || c[26] !== y
          ? ((o = (0, a.jsx)("p", {
              children:
                null == d
                  ? (0, a.jsx)(l.A, {
                      id: "settings.consumerBilling.activeDiscount.numberedTiers",
                      defaultMessage:
                        "You've got {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}. Your discounted plan renews on {hasDate, select, true {{date}} other {Not available}}.",
                      values: { ...y, date: x ?? "", hasDate: String(null != x) },
                    })
                  : (0, a.jsx)(l.A, {
                      id: "settings.consumerBilling.discountEndingAtRenewal.numberedTiers",
                      defaultMessage:
                        "You've got {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}. Your plan renews (at {price}/{period, select, yearly {year} other {month}}) on {hasDate, select, true {{date}} other {Not available}}.",
                      values: {
                        ...y,
                        date: x ?? "",
                        hasDate: String(null != x),
                        period: d.period,
                        price: p.formatNumber(d.amount, { style: "currency", currency: d.currency }),
                      },
                    }),
            })),
            (c[23] = x),
            (c[24] = p),
            (c[25] = d),
            (c[26] = y),
            (c[27] = o))
          : (o = c[27]),
        o
      )
    }
    n.d(
      t,
      {},
      {
        R: function (e) {
          let t,
            n,
            o,
            c,
            u,
            d = (0, s.c)(46),
            { account: p, renewalPrice: g, scheduledCadence: m } = e,
            _ = (0, i.A)(),
            h = p.account.plan_type,
            f = p.entitlement,
            y = p.last_active_subscription.will_renew
          d[0] !== _
            ? ((t = (e) => (null == e ? null : _.formatDate(e, { year: "numeric", month: "short", day: "numeric" }))),
              (d[0] = _),
              (d[1] = t))
            : (t = d[1])
          let x = t
          if ("free" === h) {
            let e
            return (
              d[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(l.A, {
                    id: "settings.consumerBilling.freePlanSubtitle",
                    defaultMessage: "Intelligence for everyday tasks",
                  })),
                  (d[2] = e))
                : (e = d[2]),
              e
            )
          }
          if (f.is_delinquent) {
            let e
            return (
              d[3] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(l.A, {
                    id: "settings.consumerBilling.paymentStatusUnconfirmed",
                    defaultMessage: "There may be an issue with your payment. Check your billing details.",
                  })),
                  (d[3] = e))
                : (e = d[3]),
              e
            )
          }
          if (null != f.scheduled_plan_change) {
            let e,
              t,
              n = f.scheduled_plan_change.plan_type
            return (
              d[4] !== f.scheduled_plan_change.changes_at || d[5] !== x
                ? ((e = x(f.scheduled_plan_change.changes_at)),
                  (d[4] = f.scheduled_plan_change.changes_at),
                  (d[5] = x),
                  (d[6] = e))
                : (e = d[6]),
              d[7] !== f.scheduled_plan_change.plan_type || d[8] !== e
                ? ((t = (0, a.jsx)(l.A, {
                    id: "settings.consumerBilling.scheduledPlanChange.numberedTiers",
                    defaultMessage:
                      "Your plan changes to {plan, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}} on {date}",
                    values: { plan: n, date: e },
                  })),
                  (d[7] = f.scheduled_plan_change.plan_type),
                  (d[8] = e),
                  (d[9] = t))
                : (t = d[9]),
              t
            )
          }
          let b = f.renews_at ?? f.cancels_at
          d[10] !== f.cancels_at || d[11] !== f.renews_at || d[12] !== y
            ? ((n =
                y &&
                null != f.renews_at &&
                null != f.cancels_at &&
                Date.parse(f.renews_at) !== Date.parse(f.cancels_at)),
              (d[10] = f.cancels_at),
              (d[11] = f.renews_at),
              (d[12] = y),
              (d[13] = n))
            : (n = d[13])
          let v = n,
            A = null
          if (y && null != f.discount) {
            let e
            ;(d[14] !== p || d[15] !== g
              ? ((e = (0, a.jsx)(r, { account: p, renewalPrice: g })), (d[14] = p), (d[15] = g), (d[16] = e))
              : (e = d[16]),
              (A = e))
          } else if (y && null == m) {
            let e, t
            d[17] !== f.renews_at || d[18] !== x
              ? ((e = x(f.renews_at) ?? ""), (d[17] = f.renews_at), (d[18] = x), (d[19] = e))
              : (e = d[19])
            let n = String(null != f.renews_at)
            ;(d[20] !== e || d[21] !== n
              ? ((t = (0, a.jsx)("p", {
                  children: (0, a.jsx)(l.A, {
                    id: "settings.consumerBilling.planAutoRenewal",
                    defaultMessage: "Your plan auto-renews on {hasDate, select, true {{date}} other {Not available}}",
                    values: { date: e, hasDate: n },
                  }),
                })),
                (d[20] = e),
                (d[21] = n),
                (d[22] = t))
              : (t = d[22]),
              (A = t))
          } else if (y || (null == f.renews_at && (null != f.expires_at || null == b))) {
            if (!y && null != f.expires_at) {
              let e, t
              ;(d[29] !== f.expires_at || d[30] !== x
                ? ((e = x(f.expires_at)), (d[29] = f.expires_at), (d[30] = x), (d[31] = e))
                : (e = d[31]),
                d[32] !== e
                  ? ((t = (0, a.jsx)("p", {
                      children: (0, a.jsx)(l.A, {
                        id: "settings.consumerBilling.planExpires",
                        defaultMessage: "Your plan will expire on {date}",
                        values: { date: e },
                      }),
                    })),
                    (d[32] = e),
                    (d[33] = t))
                  : (t = d[33]),
                (A = t))
            }
          } else {
            let e, t
            ;(d[23] !== b || d[24] !== x ? ((e = x(b)), (d[23] = b), (d[24] = x), (d[25] = e)) : (e = d[25]),
              d[26] !== h || d[27] !== e
                ? ((t = (0, a.jsx)("p", {
                    children: (0, a.jsx)(l.A, {
                      id: "settings.consumerBilling.planCanceledWithAccess.numberedTiers",
                      defaultMessage:
                        "Your plan is canceled and won't renew. You'll continue to have access to ChatGPT {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}} until {date}",
                      values: { plan: h, date: e },
                    }),
                  })),
                  (d[26] = h),
                  (d[27] = e),
                  (d[28] = t))
                : (t = d[28]),
              (A = t))
          }
          return (
            d[34] !== _ || d[35] !== m || d[36] !== y
              ? ((o =
                  null != m && y
                    ? (0, a.jsx)("p", {
                        children: (0, a.jsx)(l.A, {
                          id: "settings.consumerBilling.scheduledBillingCadence",
                          defaultMessage:
                            "Changes to {period, select, yearly {annual} other {monthly}} billing on {date}",
                          values: {
                            period: m.period,
                            date: _.formatDate(m.date, { year: "numeric", month: "long", day: "numeric" }),
                          },
                        }),
                      })
                    : null),
                (d[34] = _),
                (d[35] = m),
                (d[36] = y),
                (d[37] = o))
              : (o = d[37]),
            d[38] !== f.cancels_at || d[39] !== x || d[40] !== v
              ? ((c = v
                  ? (0, a.jsx)("p", {
                      children: (0, a.jsx)(l.A, {
                        id: "settings.consumerBilling.paidPlanScheduledCancellation",
                        defaultMessage: "Your paid plan will downgrade to ChatGPT free on {date}",
                        values: { date: x(f.cancels_at) },
                      }),
                    })
                  : null),
                (d[38] = f.cancels_at),
                (d[39] = x),
                (d[40] = v),
                (d[41] = c))
              : (c = d[41]),
            d[42] !== A || d[43] !== o || d[44] !== c
              ? ((u = (0, a.jsxs)(a.Fragment, { children: [o, A, c] })),
                (d[42] = A),
                (d[43] = o),
                (d[44] = c),
                (d[45] = u))
              : (u = d[45]),
            u
          )
        },
        u: function (e) {
          let t,
            n = (0, s.c)(2),
            { plan: i } = e
          return (
            n[0] !== i
              ? ((t = (0, a.jsx)(l.A, {
                  id: "settings.consumerBilling.planName.numberedTiers",
                  defaultMessage:
                    "ChatGPT {plan, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}",
                  values: { plan: i },
                })),
                (n[0] = i),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  sZbR(e, t, n) {
    n.d(t, { t: () => J, SubscriptionPaymentRecoveryEntrypoint: () => q, SubscriptionPaymentRecoveryHeader: () => z })
    var a = n("alUj"),
      s = n("niyd")
    let l = (0, n("xvF4").a)({
      name: "triangle-exclamationmark-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800415 },
        visualBounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800415 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800415 },
        center: { x: 10.000123, y: 9.931946 },
        insets: { top: 2.531738, right: 1.469726, bottom: 2.667847, left: 1.469971 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000123, y: 9.931946 },
          foreground: { x: 10.000123, y: 9.931946 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.10938 12.5625c0.51562 0.04688 0.92187 0.48438 0.92187 1.01563 0 0.57812-0.46875 1.03125-1.03125 1.03125-0.53125 0-0.96875-0.40625-1.03125-0.92188l0-0.10937 0-0.09375c0.0625-0.53125 0.5-0.92188 1.03125-0.92188l0.10938 0z" fill="currentColor"/> <path d="M10 7.25c0.375 0 0.67188 0.29688 0.67188 0.67188v2.70312c0 0.375-0.29688 0.67188-0.67188 0.67188-0.35937 0-0.67187-0.29688-0.67187-0.67188v-2.70312c0-0.375 0.3125-0.67188 0.67187-0.67188z" fill="currentColor"/> <path d="M8.01563 3.64063c0.90625-1.48438 3.0625-1.48438 3.96875 0l6.20312 10.14062c0.95313 1.5625-0.17187 3.54688-2 3.54688h-12.375c-1.82812 0-2.95312-1.98438-2-3.54688l6.20313-10.14062zM10.85938 4.34375c-0.39063-0.64062-1.32813-0.64062-1.71875 0l-6.1875 10.14063c-0.40625 0.65625 0.0625 1.51562 0.85937 1.51562h12.375c0.79688 0 1.26563-0.85937 0.85938-1.51562l-6.1875-10.14063z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var i = n("fo2r"),
      r = n("meUz"),
      o = n("AApV"),
      c = n("Uokk"),
      u = n("To5n"),
      d = n("OHD8k"),
      p = n("QcW8"),
      g = n("RU3e"),
      m = n("gbrq")
    n("CLax")
    var _ = n("SPnB"),
      h = n("h6fL"),
      f = n("Kwur"),
      y = n("OAko"),
      x = n("zjpG"),
      b = n("ygO2"),
      v = n("MrQ5"),
      A = n("HOLv"),
      T = n("bVeK"),
      E = n("X6Vn"),
      I = n("KIKs"),
      j = n("laUo")
    n("kErH")
    var w = n("OWtl"),
      N = n("hZax"),
      C = n("OMIV"),
      S = n("O666"),
      P = n("JCJj"),
      M = n("jZDY"),
      L = n("fUne"),
      O = n("mUDD")
    let k = (0, n("Bbed")._)(
      async () =>
        (await Promise.all([n.e(822815), n.e(9712), n.e(36498), n.e(247960), n.e(124061)]).then(() => n("rrdB")))
          .RecoveryDialog,
      {
        errorFallback: function (e) {
          let t,
            n,
            l,
            i,
            r = (0, s.c)(6),
            { onClose: o } = e
          return (
            r[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = { "aria-describedby": void 0 }), (r[0] = t))
              : (t = r[0]),
            r[1] !== o
              ? ((n = (e) => {
                  e || o()
                }),
                (r[1] = o),
                (r[2] = n))
              : (n = r[2]),
            r[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, a.jsx)(O.R4, {
                  children: (0, a.jsx)(O.OO, {
                    children: (0, a.jsx)(O.c7, {
                      title: (0, a.jsx)(L.L3, {
                        children: (0, a.jsx)(c.A, {
                          id: "codex.subscriptionPaymentRecovery.loadError.title",
                          defaultMessage: "Couldn\u2019t open payment recovery",
                        }),
                      }),
                      subtitle: (0, a.jsx)(c.A, {
                        id: "codex.subscriptionPaymentRecovery.loadError.reload",
                        defaultMessage: "Reload the app and try again",
                      }),
                    }),
                  }),
                })),
                (r[3] = l))
              : (l = r[3]),
            r[4] !== n
              ? ((i = (0, a.jsx)(L.lG, { open: !0, contentProps: t, onOpenChange: n, children: l })),
                (r[4] = n),
                (r[5] = i))
              : (i = r[5]),
            i
          )
        },
      },
    )
    function G(e) {
      let t,
        n = (0, s.c)(2)
      return (n[0] !== e ? ((t = (0, a.jsx)(k, { ...e })), (n[0] = e), (n[1] = t)) : (t = n[1]), t)
    }
    var R = n("DWiF")
    let B = "1897265139",
      D = "payment_recovery_entrypoints",
      U = "2679405192",
      H = (0, i.un)(w.u, ({ get: e }) => {
        let t = e(S.md, B),
          n = e(C.M9)?.getContext().user,
          a = e(_.chatGptAuthenticatedUserId$),
          s = e(_.chatGptAuthenticatedAccountId$)
        if (null == a || null == s || n?.userID !== a || n.custom?.account_id !== s) return null
        let l = t?.get(D, "disabled") ?? "disabled"
        return ("control" === l || Y(l)) && e(S.md, U)?.get("show_sidebar_payment_warning", !1) ? l : null
      }),
      W = (0, i.bD)(w.u, (e) => 0),
      F = (0, i.un)(w.u, ({ get: e }) => {
        let t = e(_.chatGptAuthenticatedAccountId$),
          n = e(_.chatGptAuthenticatedUserId$)
        return null == t || null == n || 0 === e(W, { accountId: t, userId: n }) ? null : e(H)
      })
    function Y(e) {
      return "sidebar_only" === e || "header_only" === e
    }
    function z(e) {
      let t,
        n = (0, s.c)(4),
        { children: l, placement: r } = e,
        o = void 0 === r ? "conversation" : r,
        { accountId: c, userId: u, authMethod: d, isLoading: m } = (0, h.As)(),
        f = (0, i.Ul)(_.o8),
        y = (0, i.Ul)(g.PT),
        x = (0, M.I)(),
        b = (0, i.Ul)(p.kF),
        v = (0, i.Ul)(p.SZ),
        A = (0, i.Ul)(p.eN),
        T = (0, i.Ul)(p.af),
        E = (0, i.Ul)("conversation" === o ? P.$n : null)?.isFullWidth,
        I = (0, N.cn)(),
        j =
          x &&
          y &&
          !(!0 === E || (!T && (b || (A && v)))) &&
          "chatgpt" === d &&
          !m &&
          null != u &&
          null != c &&
          f === u &&
          !I.isLoading,
        w = (0, i.Ul)(j ? H : null)
      return (
        n[0] !== w || n[1] !== l || n[2] !== o
          ? ((t = null != w ? (0, a.jsx)(q, { surface: "header", placement: o, children: l }) : l),
            (n[0] = w),
            (n[1] = l),
            (n[2] = o),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    function q(e) {
      let t,
        n,
        l,
        r = (0, s.c)(11),
        { accountId: o, userId: c, authMethod: u } = (0, h.As)()
      r[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (r[0] = t)) : (t = r[0])
      let { data: d } = (0, y.YL)(void 0, t),
        p = (0, i.Ul)("sidebar" === e.surface ? m.rV : null),
        g = (0, i.Ul)("header" === e.surface ? H : F)
      if (
        "chatgpt" !== u ||
        null == o ||
        null == c ||
        d?.id !== o ||
        "personal" !== d.structure ||
        !(0, j.gx)(d.plan_type) ||
        ("sidebar" === e.surface && !p) ||
        ("sidebar_button" === e.surface && "sidebar_only" !== g)
      ) {
        let t
        return (
          r[1] !== e.children
            ? ((t = (0, a.jsx)(a.Fragment, { children: e.children })), (r[1] = e.children), (r[2] = t))
            : (t = r[2]),
          t
        )
      }
      let _ = `${c}:${o}`
      return (
        r[3] !== g ? ((n = Y(g) ? g : null), (r[3] = g), (r[4] = n)) : (n = r[4]),
        r[5] !== o || r[6] !== e || r[7] !== _ || r[8] !== n || r[9] !== c
          ? ((l = (0, a.jsx)(V, { ...e, treatment: n, accountId: o, userId: c }, _)),
            (r[5] = o),
            (r[6] = e),
            (r[7] = _),
            (r[8] = n),
            (r[9] = c),
            (r[10] = l))
          : (l = r[10]),
        l
      )
    }
    function V(e) {
      let t,
        n,
        l,
        o,
        d,
        p,
        g,
        m,
        h,
        y,
        A,
        j,
        C,
        S = (0, s.c)(66)
      S[0] !== e
        ? (({ accountId: t, userId: d, children: n, treatment: o, ...l } = e),
          (S[0] = e),
          (S[1] = t),
          (S[2] = n),
          (S[3] = l),
          (S[4] = o),
          (S[5] = d))
        : ((t = S[1]), (n = S[2]), (l = S[3]), (o = S[4]), (d = S[5]))
      let P = (0, i.gh)(w.u),
        M = (0, u.Zp)(),
        L = (0, N.AS)(),
        { data: O, isPending: k } = (0, i._U)(R.Pn, t)
      S[6] !== O
        ? ((p = O?.grace_period_end_timestamp == null ? null : Date.parse(O.grace_period_end_timestamp)),
          (S[6] = O),
          (S[7] = p))
        : (p = S[7])
      let G = (0, I.Oc)(p)
      S[8] !== G || S[9] !== O ? ((g = (0, R.pT)(O, G)), (S[8] = G), (S[9] = O), (S[10] = g)) : (g = S[10])
      let H = g
      S[11] !== H ? ((m = { enabled: H }), (S[11] = H), (S[12] = m)) : (m = S[12])
      let { data: W, isPending: F } = (0, i._U)(R.R_, t, m),
        Y = H ? W : null,
        z = Y?.recovery_surface != null ? Y.profile_menu_entrypoint : null
      S[13] !== t || S[14] !== P || S[15] !== O?.plan_type || S[16] !== d
        ? ((h = (e) => {
            ;(0, E.qf)(P, J, { accountId: t, userId: d, planName: (0, R.Sm)(O?.plan_type), entryPoint: e })
          }),
          (S[13] = t),
          (S[14] = P),
          (S[15] = O?.plan_type),
          (S[16] = d),
          (S[17] = h))
        : (h = S[17])
      let q = h
      if ("header" === l.surface) {
        let e, s
        if (Y?.recovery_surface !== "payment_recovery_modal") {
          let e
          return (
            S[18] !== n ? ((e = (0, a.jsx)(a.Fragment, { children: n })), (S[18] = n), (S[19] = e)) : (e = S[19]),
            e
          )
        }
        return (
          (0, N.XM)(L, B).get(D, "disabled"),
          S[20] !== q || S[21] !== o
            ? ((e = "header_only" === o ? () => q("header") : null), (S[20] = q), (S[21] = o), (S[22] = e))
            : (e = S[22]),
          S[23] !== t || S[24] !== n || S[25] !== l.placement || S[26] !== e || S[27] !== d
            ? ((s = (0, a.jsx)(Z, { accountId: t, userId: d, placement: l.placement, onReview: e, children: n })),
              (S[23] = t),
              (S[24] = n),
              (S[25] = l.placement),
              (S[26] = e),
              (S[27] = d),
              (S[28] = s))
            : (s = S[28]),
          s
        )
      }
      if ("sidebar_button" === l.surface) {
        let e
        return (
          S[29] !== n || S[30] !== H || S[31] !== q
            ? ((e = H ? (0, a.jsx)(K, { onReview: () => q("sidebar") }) : (0, a.jsx)(a.Fragment, { children: n })),
              (S[29] = n),
              (S[30] = H),
              (S[31] = q),
              (S[32] = e))
            : (e = S[32]),
          e
        )
      }
      let V = k || (H && F)
      if ("sidebar" === l.surface) {
        let e, t, s, l, i, r
        S[33] !== V ? ((e = null), (S[33] = V), (S[34] = e)) : (e = S[34])
        let u = e
        if (
          !(
            (Y?.recovery_surface === "payment_recovery_modal" || Y?.recovery_surface === "payment_recovery_banner") &&
            (0, N.XM)(L, U).get("show_sidebar_payment_warning", !1)
          ) ||
          null != o
        ) {
          let e
          return (
            S[35] !== n || S[36] !== u
              ? ((e = (0, a.jsxs)(a.Fragment, { children: [u, n] })), (S[35] = n), (S[36] = u), (S[37] = e))
              : (e = S[37]),
            e
          )
        }
        return (
          S[38] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(x.a, { className: "shrink-0" })), (S[38] = t))
            : (t = S[38]),
          S[39] !== L || S[40] !== z || S[41] !== M || S[42] !== q
            ? ((s = () => {
                "payment_recovery_modal" === z &&
                (0, N.XM)(L, "2925981202").get("web_open_payment_recovery_modal_directly", !1)
                  ? q("sidebar")
                  : M("/settings/billing")
              }),
              (S[39] = L),
              (S[40] = z),
              (S[41] = M),
              (S[42] = q),
              (S[43] = s))
            : (s = S[43]),
          S[44] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, a.jsx)("span", {
                className: "truncate",
                children: (0, a.jsx)(c.A, {
                  id: "codex.subscriptionPaymentRecovery.sidebar.update",
                  defaultMessage: "Update payment",
                }),
              })),
              (S[44] = l))
            : (l = S[44]),
          S[45] !== s
            ? ((i = (0, a.jsx)(b.$, {
                className: "pointer-events-auto hover:underline",
                color: "ghostAccent",
                size: "inline",
                allowShrink: !0,
                onClick: s,
                children: l,
              })),
              (S[45] = s),
              (S[46] = i))
            : (i = S[46]),
          S[47] !== u || S[48] !== i
            ? ((r = (0, a.jsxs)(a.Fragment, { children: [u, t, i] })), (S[47] = u), (S[48] = i), (S[49] = r))
            : (r = S[49]),
          r
        )
      }
      if (V) return null
      if (null == z || null != o) {
        let e
        return (
          S[50] !== n ? ((e = (0, a.jsx)(a.Fragment, { children: n })), (S[50] = n), (S[51] = e)) : (e = S[51]),
          e
        )
      }
      return (
        S[52] === Symbol.for("react.memo_cache_sentinel") ? ((y = (0, a.jsx)(T.Ko7, {})), (S[52] = y)) : (y = S[52]),
        S[53] !== t || S[54] !== z || S[55] !== M || S[56] !== q || S[57] !== l || S[58] !== P || S[59] !== d
          ? ((A = () => {
              if ((l.onSelect?.(), "portal_redirect" === z)) {
                let e = () =>
                  P.get(_.chatGptAuthenticatedAccountId$) === t && P.get(_.chatGptAuthenticatedUserId$) === d
                f.Request.safeGet("/payments/customer_portal", { additionalHeaders: { [r.zBc]: t } }).then(
                  (t) => {
                    e() && location.assign(t.url)
                  },
                  () => {
                    e() &&
                      M({ pathname: "/account/subscription", search: `?${new URLSearchParams({ account_id: t })}` })
                  },
                )
              } else q("profile_menu")
            }),
            (S[53] = t),
            (S[54] = z),
            (S[55] = M),
            (S[56] = q),
            (S[57] = l),
            (S[58] = P),
            (S[59] = d),
            (S[60] = A))
          : (A = S[60]),
        S[61] !== z
          ? ((j =
              "portal_redirect" === z
                ? (0, a.jsx)(c.A, {
                    id: "codex.subscriptionPaymentRecovery.profile.update",
                    defaultMessage: "Update payment",
                  })
                : (0, a.jsx)(c.A, {
                    id: "codex.subscriptionPaymentRecovery.profile.review",
                    defaultMessage: "Review payment method",
                  })),
            (S[61] = z),
            (S[62] = j))
          : (j = S[62]),
        S[63] !== A || S[64] !== j
          ? ((C = (0, a.jsx)(v.tJ, { leftIcon: y, tone: "warning", onSelect: A, children: j })),
            (S[63] = A),
            (S[64] = j),
            (S[65] = C))
          : (C = S[65]),
        C
      )
    }
    function K(e) {
      let t,
        n,
        l = (0, s.c)(3),
        { onReview: i } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(Q, {})), (l[0] = t)) : (t = l[0]),
        l[1] !== i
          ? ((n = (0, a.jsx)("div", {
              className: "px-4 pb-4 text-warning-soft-alpha",
              children: (0, a.jsx)(b.$, {
                "aria-haspopup": "dialog",
                className: "w-full justify-center",
                color: "tinted",
                size: "large",
                onClick: i,
                children: t,
              }),
            })),
            (l[1] = i),
            (l[2] = n))
          : (n = l[2]),
        n
      )
    }
    function Z(e) {
      let t,
        n,
        l,
        r,
        c,
        u = (0, s.c)(13),
        { accountId: p, userId: g, placement: m, onReview: _, children: h } = e,
        f = (0, i.gh)(w.u)
      if (
        (u[0] !== p || u[1] !== f || u[2] !== g
          ? ((t = () => {
              let e = { accountId: p, userId: g }
              return (f.set(W, e, X), () => f.set(W, e, $))
            }),
            (n = [p, f, g]),
            (u[0] = p),
            (u[1] = f),
            (u[2] = g),
            (u[3] = t),
            (u[4] = n))
          : ((t = u[3]), (n = u[4])),
        (0, o.useLayoutEffect)(t, n),
        null == _)
      ) {
        let e
        return (u[5] !== h ? ((e = (0, a.jsx)(a.Fragment, { children: h })), (u[5] = h), (u[6] = e)) : (e = u[6]), e)
      }
      ;(u[7] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, a.jsx)(Q, {})), (u[7] = l)) : (l = u[7]),
        u[8] !== _
          ? ((r = (0, a.jsx)(b.$, {
              "aria-haspopup": "dialog",
              className:
                "[--color-background-header-upgrade-hover:var(--color-background-warning-soft-alpha)] [--color-text-header-upgrade:light-dark(var(--color-text-warning-soft-alpha),var(--app-color-text-warning))]",
              color: "headerUpgrade",
              size: "headerUpsell",
              onClick: _,
              children: l,
            })),
            (u[8] = _),
            (u[9] = r))
          : (r = u[9]))
      let y = r
      return (
        u[10] !== y || u[11] !== m
          ? ((c =
              "desktop_home" === m
                ? y
                : (0, a.jsx)(d.G.HeaderAction, {
                    actionId: "chatgpt-header-upgrade",
                    align: "end",
                    order: -100,
                    children: y,
                  })),
            (u[10] = y),
            (u[11] = m),
            (u[12] = c))
          : (c = u[12]),
        c
      )
    }
    function $(e) {
      return e - 1
    }
    function X(e) {
      return e + 1
    }
    function Q() {
      let e,
        t = (0, s.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsx)(A.I, { "aria-hidden": !0, asset: l, className: "shrink-0" }),
                (0, a.jsx)(c.A, {
                  id: "codex.subscriptionPaymentRecovery.experiment.update",
                  defaultMessage: "Review payment",
                }),
              ],
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function J(e) {
      let t,
        n,
        l,
        r = (0, s.c)(11),
        { accountId: c, userId: u, planName: d, workspace: p, entryPoint: g, onClose: m } = e,
        h = void 0 !== p && p,
        f = (0, i.gh)(w.u),
        y = (0, i.Ul)(_.chatGptAuthenticatedAccountId$),
        x = (0, i.Ul)(_.chatGptAuthenticatedUserId$),
        b = y === c && x === u
      return (
        r[0] !== b || r[1] !== f
          ? ((t = () => {
              b || (0, E.Oo)(f, J)
            }),
            (n = [b, f]),
            (r[0] = b),
            (r[1] = f),
            (r[2] = t),
            (r[3] = n))
          : ((t = r[2]), (n = r[3])),
        (0, o.useEffect)(t, n),
        r[4] !== c || r[5] !== b || r[6] !== g || r[7] !== m || r[8] !== d || r[9] !== h
          ? ((l = b
              ? (0, a.jsx)(G, {
                  accountId: c,
                  planName: d,
                  workspace: h,
                  entryPoint: g ?? (h ? "announcement" : "profile_menu"),
                  onClose: m,
                  onComplete: m,
                })
              : null),
            (r[4] = c),
            (r[5] = b),
            (r[6] = g),
            (r[7] = m),
            (r[8] = d),
            (r[9] = h),
            (r[10] = l))
          : (l = r[10]),
        l
      )
    }
  },
  DWiF(e, t, n) {
    var a = n("fo2r"),
      s = n("Kwur"),
      l = n("laUo"),
      i = n("OWtl"),
      r = n("Nwp9"),
      o = n("rvFo"),
      c = n("Y01V")
    let u = (0, r.m3)("subscription-payment-recovery-dismissed-at", null, {
      coerceStoredValue: (e) => ("number" == typeof e ? e : null),
    })
    ;(0, a.T1)(i.u, (e) =>
      "string" == typeof e
        ? u
        : (0, r.m3)(`workspace-payment-recovery-dismissed-at:${JSON.stringify([e.accountId, e.userId])}`, null, {
            coerceStoredValue: (e) => ("number" == typeof e ? e : null),
          }),
    )
    let d = (0, a.vU)(i.u, (e) => ({ ...(0, c.Ie)(e), staleTime: o.D.ONE_MINUTE })),
      p = (0, a.vU)(i.u, (e) => ({
        queryKey: ["subscription-complete-payment-recovery-assignment", e],
        queryFn: ({ signal: t }) =>
          s.Request.safePost("/subscriptions/complete_payment/recovery_assignment", {
            requestBody: { account_id: "string" == typeof e ? e : e.accountId },
            expectedIdentity: "string" == typeof e ? void 0 : e,
            signal: t,
          }),
        staleTime: o.D.ONE_MINUTE,
        retry: !1,
      }))
    n.d(
      t,
      {},
      {
        Pn: d,
        R_: p,
        Sm: function (e) {
          switch (e) {
            case "prolite":
              return "Pro 100"
            case "pro":
              return "Pro 200"
            case "promax":
              return "Pro 500"
            default: {
              let t = (0, l.m6)(e)?.displayPlan ?? "pro"
              return t.charAt(0).toUpperCase() + t.slice(1)
            }
          }
        },
        Wo: 864e5,
        pT: function (e, t) {
          return (
            e?.plan_type !== "team" &&
            e?.is_processor_stripe === !0 &&
            !0 === e.is_delinquent &&
            null != e.grace_period_end_timestamp &&
            Date.parse(e.grace_period_end_timestamp) > t.getTime()
          )
        },
        yh: u,
      },
    )
  },
  SXZ1(e, t, n) {
    var a = n("mBJV"),
      s = n("LVea"),
      l = n("fo2r"),
      i = n("ASxG"),
      r = n("CWeU")
    n("z3Js")
    var o = n("Kwur"),
      c = n("g2p6")
    n("X1mr")
    var u = n("nlNF"),
      d = n("yGJW"),
      p = n("OWtl"),
      g = n("o0ee"),
      m = n("ZhRn"),
      _ = n("HpCv"),
      h = n("WFY2"),
      f = n("C5iq")
    let y = "chatgpt-signup-pricing-handoff",
      x = i.Ikc({
        userId: i.YjP(),
        accountId: i.YjP(),
        url: i.YjP(),
        redirectConversationId: i.YjP().nullable().optional(),
      }),
      b = (0, l.vP)(
        p.u,
        () => {
          try {
            return x.nullable().parse(JSON.parse(sessionStorage.getItem(y) ?? "null"))
          } catch {
            return null
          }
        },
        { getServerSnapshot: () => null },
      ),
      v = (0, l.bD)(p.u, (e) => null),
      A = (0, l.i1)(p.u, (e, { get: t }) => {
        if (null == e) return "loading"
        let n = t(v, e)
        if ("complete" === n) return "ineligible"
        if ("viewing" === n) return "eligible"
        ;(t(u.x2), t(b))
        let { data: a, isError: s } = t(c.s6)
        if (s) return "ineligible"
        if (null == a) {
          let n
          return n?.eligible != null && n.accountId === e && n.userId === t(r.hp)
            ? n.eligible
              ? "eligible"
              : "ineligible"
            : "loading"
        }
        return a.eligibleAnnouncements?.includes(f.uR) ? "eligible" : "ineligible"
      })
    async function T(e, t) {
      try {
        if (e.get(c.Sk) !== t) return
        let n = e.get(r.hp)
        if ("viewing" === e.get(v, t)) {
          let t = e.get(g.Vn)
          t?.eligible != null && e.resolve(g.Pe).set(t)
        }
        let a = await o.Request.safePost("/settings/announcement_viewed", {
          parameters: { query: { announcement_id: f.uR } },
          additionalHeaders: { "ChatGPT-Account-ID": t },
        })
        e.get(r.hp) === n && e.get(c.Sk) === t && (0, _.r)(n, t, a)
      } catch {
        h.v.warning("Failed to mark ChatGPT onboarding as viewed")
      }
    }
    n.d(
      t,
      {},
      {
        S3: A,
        UP: b,
        Wu: function (e, t) {
          if (e.get(c.Sk) !== t || "viewing" !== e.get(v, t)) return
          ;(e.set(v, t, "complete"),
            e.resolve(g.Pe).set(null),
            (0, m.TV)("oai-scao", void 0),
            (0, m.TV)("oai-aytd-user", void 0))
          let n = e.get(d.YV)
          ;(n.logProductEvent(s.CodexChatgptOnboardingLifecycle, {
            action: s.CodexChatgptOnboardingLifecycleAction.CODEX_CHATGPT_ONBOARDING_LIFECYCLE_ACTION_ENDED,
            closeOnboardingModal: !0,
            isFinalStep: !0,
            markAsDone: !0,
            skipLifecycleLogging: !1,
            stepIndex: 0,
            userInfoReady: !0,
          }),
            n.logProductEvent(s.CodexChatgptOnboardingLifecycle, {
              action: s.CodexChatgptOnboardingLifecycleAction.CODEX_CHATGPT_ONBOARDING_LIFECYCLE_ACTION_FINISHED,
            }),
            T(e, t))
        },
        _x: v,
        cA: function (e, t, { replay: n = !1, showWrappingUp: s = !0 } = {}) {
          e.get(c.Sk) === t &&
            (n || null == e.get(v, t)) &&
            (e.get(r.hp),
            e.set(v, t, "viewing"),
            (0, d.yy)(e, a.kKj, {
              eventId: "new_user_onboarding_flow_modal_shown",
              type: "UPSELL_OR_MODAL_TYPE_CUSTOM_NUX_MODAL",
              flowType: "new_user_onboarding",
            }),
            s && (0, d.yy)(e, a.tIr, {}),
            T(e, t))
        },
        sU: function (e, t) {
          e.set(b, t)
          try {
            null == t ? sessionStorage.removeItem(y) : sessionStorage.setItem(y, JSON.stringify(t))
          } catch {}
        },
      },
    )
  },
  kErH(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("v8gE"),
      i = n("AApV"),
      r = n("To5n")
    n("uRcn")
    var o = n("YUHX"),
      c = n("qE1u")
    let u = () => null,
      d = (0, i.createContext)(null),
      p = l.tX
    n.d(
      t,
      {},
      {
        Dv: function (e) {
          let t,
            n,
            r,
            d,
            p = (0, s.c)(9),
            { destinationKey: g, children: m } = e
          p[0] !== g ? ((t = () => (0, c.l3)(g)), (p[0] = g), (p[1] = t)) : (t = p[1])
          let _ = t,
            h = (0, i.useContext)(o.HR),
            f = (0, i.useSyncExternalStore)(c.N8, _, u),
            y = f?.locationKey == null || h?.id === f.id ? f : null
          ;(p[2] !== y
            ? ((n = () => y?.commit()), (r = [y]), (p[2] = y), (p[3] = n), (p[4] = r))
            : ((n = p[3]), (r = p[4])),
            (0, i.useLayoutEffect)(n, r))
          let x = y?.tracer,
            b = null == g ? null : y?.id
          return (
            p[5] !== m || p[6] !== x || p[7] !== b
              ? ((d = (0, a.jsx)(l.hh, { tracer: x, interactionId: b, children: m })),
                (p[5] = m),
                (p[6] = x),
                (p[7] = b),
                (p[8] = d))
              : (d = p[8]),
            d
          )
        },
        FF: function (e) {
          let t,
            n,
            d,
            p,
            g,
            m = (0, s.c)(12),
            { children: _ } = e,
            { pathname: h, key: f } = (0, r.zy)()
          m[0] !== h ? ((t = () => (0, c.sl)(h)), (m[0] = h), (m[1] = t)) : (t = m[1])
          let y = (0, i.useSyncExternalStore)(c.N8, t, u),
            x = y?.locationKey == null || y.locationKey === f ? y : null,
            b = (0, i.useContext)(o.HR)?.id,
            v = x?.commitAtRoute && x.id !== b ? x : null
          ;(m[2] !== v
            ? ((n = () => v?.commit()), (d = [v]), (m[2] = v), (m[3] = n), (m[4] = d))
            : ((n = m[3]), (d = m[4])),
            (0, i.useLayoutEffect)(n, d))
          let A = v?.tracer,
            T = v?.id
          return (
            m[5] !== _ || m[6] !== A || m[7] !== T
              ? ((p = (0, a.jsx)(l.hh, { tracer: A, interactionId: T, children: _ })),
                (m[5] = _),
                (m[6] = A),
                (m[7] = T),
                (m[8] = p))
              : (p = m[8]),
            m[9] !== x || m[10] !== p
              ? ((g = (0, a.jsx)(o.HR.Provider, { value: x, children: p })), (m[9] = x), (m[10] = p), (m[11] = g))
              : (g = m[11]),
            g
          )
        },
        Fg: function (e) {
          let t,
            n,
            a = (0, s.c)(8),
            { element: r, editable: o } = e,
            c = (0, l.N3)()
          return (
            a[0] !== o || a[1] !== r || a[2] !== c?.interactionId
              ? ((t = () => {
                  c?.interactionId
                }),
                (a[0] = o),
                (a[1] = r),
                (a[2] = c?.interactionId),
                (a[3] = t))
              : (t = a[3]),
            a[4] !== o || a[5] !== r || a[6] !== c
              ? ((n = [c, r, o]), (a[4] = o), (a[5] = r), (a[6] = c), (a[7] = n))
              : (n = a[7]),
            (0, i.useLayoutEffect)(t, n),
            null
          )
        },
        GJ: function (e) {
          let t,
            n,
            i = (0, s.c)(3)
          return (
            i[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)(l.d$, { name: "route redirect" })), (i[0] = t))
              : (t = i[0]),
            i[1] !== e
              ? ((n = (0, a.jsxs)(a.Fragment, { children: [t, (0, a.jsx)(r.C5, { ...e })] })), (i[1] = e), (i[2] = n))
              : (n = i[2]),
            n
          )
        },
        Pi: function (e) {
          let t,
            n,
            a = (0, s.c)(6),
            { region: l, ready: r, failed: o } = e,
            c = void 0 !== o && o,
            u = (0, i.useContext)(d)?.id
          return (
            a[0] !== c || a[1] !== u || a[2] !== r || a[3] !== l
              ? ((t = () => {}),
                (n = [u, l, r, c]),
                (a[0] = c),
                (a[1] = u),
                (a[2] = r),
                (a[3] = l),
                (a[4] = t),
                (a[5] = n))
              : ((t = a[4]), (n = a[5])),
            (0, i.useLayoutEffect)(t, n),
            null
          )
        },
        Ri: p,
        TZ: function (e) {
          let t,
            n,
            a = (0, s.c)(5),
            { ready: l, failed: r } = e,
            o = (0, i.useContext)(d)?.id
          return (
            a[0] !== r || a[1] !== o || a[2] !== l
              ? ((t = () => {}), (n = [o, l, r]), (a[0] = r), (a[1] = o), (a[2] = l), (a[3] = t), (a[4] = n))
              : ((t = a[3]), (n = a[4])),
            (0, i.useLayoutEffect)(t, n),
            null
          )
        },
        Wf: function (e) {
          let t,
            n,
            r,
            o = (0, s.c)(9),
            { children: c, primary: u } = e,
            p = (0, i.useContext)(d),
            g = u ? p?.composerId : null,
            m,
            _ = u ? p : null
          return (
            o[0] !== c
              ? ((t = (0, a.jsx)(l.KE, { name: "composer", children: c })), (o[0] = c), (o[1] = t))
              : (t = o[1]),
            o[2] !== _ || o[3] !== t
              ? ((n = (0, a.jsx)(d.Provider, { value: _, children: t })), (o[2] = _), (o[3] = t), (o[4] = n))
              : (n = o[4]),
            o[5] !== g || o[6] !== m || o[7] !== n
              ? ((r = (0, a.jsx)(l.hh, { tracer: m, interactionId: g, children: n })),
                (o[5] = g),
                (o[6] = m),
                (o[7] = n),
                (o[8] = r))
              : (r = o[8]),
            r
          )
        },
      },
    )
  },
  S5NB(e, t, n) {
    let a = (0, n("H5Qk").YK)({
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
    n.d(t, {}, { P: a })
  },
  uxIz(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      title: { id: "restricted.passwords.title", defaultMessage: "Passwords" },
      search: { id: "restricted.passwords.search", defaultMessage: "Search passwords" },
    })
    n.d(t, {}, { $: "1675852838", N: a })
  },
  jxU8(e, t, n) {
    n.d(t, { P: () => x, Y: () => b })
    var a = n("alUj"),
      s = n("niyd"),
      l = n("on57"),
      i = n("AApV"),
      r = n("MCtJ"),
      o = n("MeAu"),
      c = n("Q7WN"),
      u = n("qbQ6"),
      d = n("GK7D"),
      p = n("PkPj"),
      g = n("DiyT"),
      m = n("ibLK"),
      _ = n("V8uZ"),
      h = n("eGPX"),
      f = n("oFmV"),
      y = n("rZ3C")
    function x(e) {
      let t,
        n,
        x,
        b,
        v,
        A,
        T,
        E,
        I,
        j,
        w,
        N,
        C,
        S,
        P,
        M,
        L,
        O,
        k,
        G,
        R,
        B,
        D,
        U,
        H,
        W,
        F,
        Y,
        z,
        q,
        V,
        K,
        Z,
        $,
        X,
        Q,
        J,
        ee,
        et,
        en,
        ea,
        es,
        el,
        ei,
        er,
        eo,
        ec,
        eu,
        ed,
        ep,
        eg,
        em,
        e_,
        eh,
        ef,
        ey,
        ex,
        eb,
        ev = (0, s.c)(174)
      ev[0] !== e
        ? (({
            title: R,
            asset: n,
            backSlot: x,
            subtitle: M,
            overview: I,
            children: b,
            fullWidth: O,
            contentClassName: A,
            scrollAreaClassName: N,
            subtitleClassName: L,
            action: t,
            toolbarActions: B,
            stickyControls: P,
            footer: E,
            embedded: k,
            density: T,
            variant: D,
            scrollPositionRef: C,
            scrollResetKey: S,
            containTouchOverscroll: G,
            ref: j,
            className: v,
            ...w
          } = e),
          (ev[0] = e),
          (ev[1] = t),
          (ev[2] = n),
          (ev[3] = x),
          (ev[4] = b),
          (ev[5] = v),
          (ev[6] = A),
          (ev[7] = T),
          (ev[8] = E),
          (ev[9] = I),
          (ev[10] = j),
          (ev[11] = w),
          (ev[12] = N),
          (ev[13] = C),
          (ev[14] = S),
          (ev[15] = P),
          (ev[16] = M),
          (ev[17] = L),
          (ev[18] = O),
          (ev[19] = k),
          (ev[20] = G),
          (ev[21] = R),
          (ev[22] = B),
          (ev[23] = D))
        : ((t = ev[1]),
          (n = ev[2]),
          (x = ev[3]),
          (b = ev[4]),
          (v = ev[5]),
          (A = ev[6]),
          (T = ev[7]),
          (E = ev[8]),
          (I = ev[9]),
          (j = ev[10]),
          (w = ev[11]),
          (N = ev[12]),
          (C = ev[13]),
          (S = ev[14]),
          (P = ev[15]),
          (M = ev[16]),
          (L = ev[17]),
          (O = ev[18]),
          (k = ev[19]),
          (G = ev[20]),
          (R = ev[21]),
          (B = ev[22]),
          (D = ev[23]))
      let eA = void 0 !== O && O,
        eT = void 0 !== k && k,
        eE = void 0 !== G && G,
        eI = T ?? "default",
        ej = (0, i.useRef)(null),
        ew = (0, i.useRef)(null),
        eN = eE && !eT && !1
      ;((ex = (0, s.c)(4)),
        (eb = (0, m.U)(eN ? "(pointer: coarse)" : null)),
        ex[0] !== eb || ex[1] !== ew
          ? ((ef = () => {
              let e = ew.current
              if (!eb || null == e) return
              let t = e.ownerDocument.documentElement
              t.dataset.containTouchOverscroll = String(Number(t.dataset.containTouchOverscroll ?? 0) + 1)
              let n = e.closest("[data-app-shell-frame]") ?? e,
                a = e.closest("[data-app-shell-main-surface]"),
                s = null,
                l = 0,
                i = () => {
                  s = null
                },
                r = (t) => {
                  let n = t.touches[0]
                  if (1 !== t.touches.length || null == n) return void i()
                  let r = t.composedPath().includes(e),
                    o = t.target,
                    c =
                      o instanceof Element &&
                      ((o.contains(e) && a?.contains(o)) || null != o.closest("[data-app-shell-main-titlebar]"))
                  r || c ? ((s = { x: n.clientX, y: n.clientY, inPanel: r }), (l = n.clientY)) : i()
                },
                o = (t) => {
                  let a = t.touches[0]
                  if (1 !== t.touches.length || null == a || null == s) return void i()
                  let r = a.clientY > l
                  if (
                    ((l = a.clientY),
                    !(!t.cancelable || !r || a.clientY - s.y <= Math.abs(a.clientX - s.x)) &&
                      (!s.inPanel || (!(e.scrollTop > 0) && !(e.scrollHeight <= e.clientHeight))))
                  ) {
                    for (let a of t.composedPath()) {
                      if (a === e || a === n) break
                      if (
                        a instanceof HTMLElement &&
                        a.scrollTop > 0 &&
                        /^(auto|scroll)$/.test(getComputedStyle(a).overflowY)
                      )
                        return
                    }
                    t.preventDefault()
                  }
                },
                c = { capture: !0, passive: !0 }
              return (
                n.addEventListener("touchstart", r, c),
                n.addEventListener("touchmove", o, { capture: !0, passive: !1 }),
                n.addEventListener("touchend", i, c),
                n.addEventListener("touchcancel", i, c),
                () => {
                  let e = Number(t.dataset.containTouchOverscroll) - 1
                  ;(e > 0 ? (t.dataset.containTouchOverscroll = String(e)) : delete t.dataset.containTouchOverscroll,
                    n.removeEventListener("touchstart", r, !0),
                    n.removeEventListener("touchmove", o, !0),
                    n.removeEventListener("touchend", i, !0),
                    n.removeEventListener("touchcancel", i, !0))
                }
              )
            }),
            (ey = [eb, ew]),
            (ex[0] = eb),
            (ex[1] = ew),
            (ex[2] = ef),
            (ex[3] = ey))
          : ((ef = ex[2]), (ey = ex[3])),
        (0, i.useEffect)(ef, ey))
      let [eC, eS] = (0, i.useState)(!1),
        eP = (0, i.useContext)(f.S),
        eM = null != (0, i.useContext)(y.x),
        eL = !!eP?.slateLayout && !eT
      ;(0, m.U)(u.mk)
      let eO = null != x || null != B,
        ek = eL && !eM && null != R,
        eG = ek && !1,
        eR = ek && !eG,
        eB = eR && "overview" === D,
        eD = M ?? I,
        eU = eP?.targetId ?? null,
        eH = eP?.navigationKey ?? null
      ;(ev[24] !== C
        ? ((U = () => {
            let e = ew.current
            if (null != C && null != e)
              return (
                (e.scrollTop = C.current),
                () => {
                  C.current = e.scrollTop
                }
              )
          }),
          (H = [C]),
          (ev[24] = C),
          (ev[25] = U),
          (ev[26] = H))
        : ((U = ev[25]), (H = ev[26])),
        (0, i.useLayoutEffect)(U, H),
        ev[27] !== S
          ? ((W = () => {
              null != S && null != ew.current && (ew.current.scrollTop = 0)
            }),
            (F = [S]),
            (ev[27] = S),
            (ev[28] = W),
            (ev[29] = F))
          : ((W = ev[28]), (F = ev[29])),
        (0, i.useLayoutEffect)(W, F),
        ev[30] !== eU
          ? ((Y = () => {
              let e, t
              if (null == eU) return
              let n = ej.current
              if (null == n) return
              let a = () =>
                  Array.from(
                    (n.closest("[data-settings-search-root]") ?? n.parentElement ?? n).querySelectorAll("[id]"),
                  ).find((e) => e.id === eU && null == e.closest('[hidden], [aria-hidden="true"]')) ?? null,
                s = null,
                l = (t) => {
                  var n
                  let a,
                    l,
                    i,
                    r = t.hasAttribute("data-settings-search-entry")
                  ;(t.scrollIntoView?.({ block: r ? "center" : "start" }),
                    t instanceof HTMLElement &&
                      r &&
                      s !== t &&
                      (t.focus({ preventScroll: !0 }),
                      (s = t),
                      e?.cancel(),
                      (l =
                        null == (a = (n = t).ownerDocument.documentElement.dataset.reducedMotion)
                          ? (0, h.Ly)()
                          : "true" === a),
                      (i = "var(--color-background-attribution-highlight)"),
                      (e = n.animate?.(
                        [
                          { backgroundColor: i },
                          {
                            backgroundColor: i,
                            offset: 0.35,
                            easing: l ? "step-end" : `cubic-bezier(${_.Wu.join(",")})`,
                          },
                          {},
                        ],
                        1400,
                      ))))
                },
                i = new ResizeObserver(() => {
                  let e = a()
                  null != e && l(e)
                }),
                r = () => {
                  for (let e of (t?.disconnect(), i.disconnect(), ["wheel", "pointerdown", "keydown"]))
                    n.ownerDocument.removeEventListener(e, r)
                }
              for (let e of (i.observe(n), ["wheel", "pointerdown", "keydown"]))
                n.ownerDocument.addEventListener(e, r, { passive: !0 })
              let o = a()
              return (
                null != o
                  ? l(o)
                  : (t = new MutationObserver(() => {
                      let e = a()
                      null != e && (l(e), t?.disconnect())
                    })).observe(document.body, { childList: !0, subtree: !0 }),
                () => {
                  ;(r(), e?.cancel())
                }
              )
            }),
            (ev[30] = eU),
            (ev[31] = Y))
          : (Y = ev[31]),
        ev[32] !== eH || ev[33] !== eU ? ((z = [eH, eU]), (ev[32] = eH), (ev[33] = eU), (ev[34] = z)) : (z = ev[34]),
        (0, i.useLayoutEffect)(Y, z),
        ev[35] !== B
          ? ((q =
              null == B
                ? null
                : (0, a.jsx)("div", {
                    className: "ms-auto flex min-w-0 items-center justify-end gap-2 no-drag",
                    children: B,
                  })),
            (ev[35] = B),
            (ev[36] = q))
          : (q = ev[36]),
        ev[37] !== x || ev[38] !== q
          ? ((V = (0, a.jsxs)(a.Fragment, { children: [x, q] })), (ev[37] = x), (ev[38] = q), (ev[39] = V))
          : (V = ev[39]))
      let eW = V,
        eF = "compact" === eI,
        eY = eT || eM ? "max-w-2xl" : "max-w-3xl electron:min-w-[min(100%,calc(320px*var(--codex-window-zoom)))]"
      ev[40] !== eT
        ? ((K = eT ? { variant: "default", padding: "pb-panel" } : { variant: "settings", padding: "pb-8" }),
          (ev[40] = eT),
          (ev[41] = K))
        : (K = ev[41])
      let ez = K,
        eq = eM && !eT
      ev[42] !== t ||
      ev[43] !== n ||
      ev[44] !== eF ||
      ev[45] !== eY ||
      ev[46] !== eI ||
      ev[47] !== eA ||
      ev[48] !== ek ||
      ev[49] !== eD ||
      ev[50] !== eM ||
      ev[51] !== ez ||
      ev[52] !== eq ||
      ev[53] !== L ||
      ev[54] !== R ||
      ev[55] !== eB
        ? ((Z =
            null == R || (ek && !eB)
              ? null
              : (0, a.jsx)("div", {
                  className: (0, l.A)({
                    "settings-dialog-panel-header mx-auto w-full px-panel": eq,
                    [eY]: eq && !eA,
                    "pb-5.5": !eM && eF,
                    [ez.padding]: !eM && "default" === eI,
                  }),
                  children: (0, a.jsx)(d.z, {
                    actions: t,
                    asset: n,
                    subtitle: eD,
                    subtitleClassName: (0, l.A)("text-balance", L),
                    title: R,
                    variant: eF ? "settingsCompact" : ez.variant,
                  }),
                })),
          (ev[42] = t),
          (ev[43] = n),
          (ev[44] = eF),
          (ev[45] = eY),
          (ev[46] = eI),
          (ev[47] = eA),
          (ev[48] = ek),
          (ev[49] = eD),
          (ev[50] = eM),
          (ev[51] = ez),
          (ev[52] = eq),
          (ev[53] = L),
          (ev[54] = R),
          (ev[55] = eB),
          (ev[56] = Z))
        : (Z = ev[56])
      let eV = Z
      ev[57] !== t ||
      ev[58] !== n ||
      ev[59] !== eF ||
      ev[60] !== eA ||
      ev[61] !== eD ||
      ev[62] !== eR ||
      ev[63] !== L ||
      ev[64] !== R ||
      ev[65] !== eB
        ? (($ =
            !eR || eB
              ? null
              : (0, a.jsx)(g.gX, {
                  className: eA ? void 0 : "max-w-3xl",
                  showDivider: !1,
                  sticky: !1,
                  title: (0, a.jsxs)(a.Fragment, {
                    children: [
                      null == n ? null : (0, a.jsx)("div", { className: "flex", children: n }),
                      (0, a.jsx)("h1", {
                        className: (0, l.A)("text-default", eF ? "heading-lg" : "heading-xl"),
                        children: R,
                      }),
                      null == eD
                        ? null
                        : (0, a.jsx)("div", {
                            className: (0, l.A)("text-base leading-6 text-balance text-secondary", L),
                            children: eD,
                          }),
                    ],
                  }),
                  actions: null == t ? null : (0, a.jsx)(g.Tz, { search: null, actions: t }),
                })),
          (ev[57] = t),
          (ev[58] = n),
          (ev[59] = eF),
          (ev[60] = eA),
          (ev[61] = eD),
          (ev[62] = eR),
          (ev[63] = L),
          (ev[64] = R),
          (ev[65] = eB),
          (ev[66] = $))
        : ($ = ev[66])
      let eK = $
      if (
        ev[67] !== eF ||
        ev[68] !== A ||
        ev[69] !== eY ||
        ev[70] !== eI ||
        ev[71] !== T ||
        ev[72] !== eT ||
        ev[73] !== eA ||
        ev[74] !== I ||
        ev[75] !== eV ||
        ev[76] !== eq ||
        ev[77] !== P ||
        ev[78] !== L ||
        ev[79] !== eG ||
        ev[80] !== eB ||
        ev[81] !== eL
      ) {
        let e,
          t =
            eT && !eA
              ? {
                  section: "[--settings-section-gap:var(--padding-panel)]",
                  body: "gap-[var(--settings-section-gap,var(--padding-panel))]",
                }
              : {
                  section: "[--settings-section-gap:--spacing(10)]",
                  body: "gap-[var(--settings-section-gap,--spacing(10))]",
                }
        ev[90] !== eB
          ? ((e = eB ? { panel: "pb-panel", top: "pt-8" } : { panel: "px-panel pb-panel", top: "pt-panel" }),
            (ev[90] = eB),
            (ev[91] = e))
          : (e = ev[91])
        let n = e
        ;((X = eL || eq), (J = ej))
        let s = "default" === T,
          i = !eA,
          r = X && null == P
        ;(ev[92] !== eF ||
        ev[93] !== A ||
        ev[94] !== eY ||
        ev[95] !== X ||
        ev[96] !== n.panel ||
        ev[97] !== n.top ||
        ev[98] !== t ||
        ev[99] !== s ||
        ev[100] !== i ||
        ev[101] !== r
          ? ((ee = (0, l.A)(
              "group/settings mx-auto flex w-full flex-col",
              { "[--settings-section-gap:--spacing(5.5)]": eF, [t.section]: s, [eY]: i, [n.panel]: X, [n.top]: r },
              A,
            )),
            (ev[92] = eF),
            (ev[93] = A),
            (ev[94] = eY),
            (ev[95] = X),
            (ev[96] = n.panel),
            (ev[97] = n.top),
            (ev[98] = t),
            (ev[99] = s),
            (ev[100] = i),
            (ev[101] = r),
            (ev[102] = ee))
          : (ee = ev[102]),
          (et = eI),
          (en = !eq && eV),
          ev[103] !== I || ev[104] !== L || ev[105] !== eG
            ? ((ea =
                eG && null != I
                  ? (0, a.jsx)("div", {
                      className: (0, l.A)("pb-panel text-base leading-6 text-balance text-secondary", L),
                      children: I,
                    })
                  : null),
              (ev[103] = I),
              (ev[104] = L),
              (ev[105] = eG),
              (ev[106] = ea))
            : (ea = ev[106]),
          ev[107] !== P
            ? ((es =
                null == P
                  ? null
                  : (0, a.jsx)(p.J1, { className: "-top-(--settings-scroll-padding,0px) pt-panel pb-2", children: P })),
              (ev[107] = P),
              (ev[108] = es))
            : (es = ev[108]),
          (Q = (0, l.A)("flex flex-col", t.body, null != P && "pt-5")),
          (ev[67] = eF),
          (ev[68] = A),
          (ev[69] = eY),
          (ev[70] = eI),
          (ev[71] = T),
          (ev[72] = eT),
          (ev[73] = eA),
          (ev[74] = I),
          (ev[75] = eV),
          (ev[76] = eq),
          (ev[77] = P),
          (ev[78] = L),
          (ev[79] = eG),
          (ev[80] = eB),
          (ev[81] = eL),
          (ev[82] = X),
          (ev[83] = Q),
          (ev[84] = J),
          (ev[85] = ee),
          (ev[86] = et),
          (ev[87] = en),
          (ev[88] = ea),
          (ev[89] = es))
      } else
        ((X = ev[82]),
          (Q = ev[83]),
          (J = ev[84]),
          (ee = ev[85]),
          (et = ev[86]),
          (en = ev[87]),
          (ea = ev[88]),
          (es = ev[89]))
      ;(ev[109] !== b || ev[110] !== Q
        ? ((el = (0, a.jsx)("div", { className: Q, children: b })), (ev[109] = b), (ev[110] = Q), (ev[111] = el))
        : (el = ev[111]),
        ev[112] !== J ||
        ev[113] !== ee ||
        ev[114] !== et ||
        ev[115] !== en ||
        ev[116] !== ea ||
        ev[117] !== es ||
        ev[118] !== el
          ? ((ei = (0, a.jsxs)("div", { ref: J, className: ee, "data-density": et, children: [en, ea, es, el] })),
            (ev[112] = J),
            (ev[113] = ee),
            (ev[114] = et),
            (ev[115] = en),
            (ev[116] = ea),
            (ev[117] = es),
            (ev[118] = el),
            (ev[119] = ei))
          : (ei = ev[119]))
      let eZ = ei
      if (eT) {
        let e, t, n
        return (
          ev[120] !== v ? ((e = (0, l.A)("flex min-h-0 flex-col", v)), (ev[120] = v), (ev[121] = e)) : (e = ev[121]),
          ev[122] !== eO || ev[123] !== eW
            ? ((t = eO ? (0, a.jsx)("div", { className: "flex items-center pb-panel", children: eW }) : null),
              (ev[122] = eO),
              (ev[123] = eW),
              (ev[124] = t))
            : (t = ev[124]),
          ev[125] !== eZ || ev[126] !== j || ev[127] !== w || ev[128] !== e || ev[129] !== t
            ? ((n = (0, a.jsxs)("div", { ref: j, className: e, ...w, children: [t, eZ] })),
              (ev[125] = eZ),
              (ev[126] = j),
              (ev[127] = w),
              (ev[128] = e),
              (ev[129] = t),
              (ev[130] = n))
            : (n = ev[130]),
          n
        )
      }
      ev[131] !== eO || ev[132] !== eM || ev[133] !== eL
        ? ((er = eO || (!eM && !eL && !(0, c.A)())), (ev[131] = eO), (ev[132] = eM), (ev[133] = eL), (ev[134] = er))
        : (er = ev[134])
      let e$ = er,
        eX = eM && "settings-dialog-content"
      ev[135] !== v || ev[136] !== eX
        ? ((eo = (0, l.A)(
            "flex h-full min-h-0 flex-col electron:overflow-hidden electron:bg-surface windows:rounded-tl-lg",
            eX,
            v,
          )),
          (ev[135] = v),
          (ev[136] = eX),
          (ev[137] = eo))
        : (eo = ev[137])
      let eQ = eG || (!eM && e$),
        eJ = eG ? "header" : void 0,
        e0 = eG && eC ? "window" : void 0
      ;(ev[138] !== R || ev[139] !== eG
        ? ((ec = eG
            ? (0, a.jsx)(r.FL, {
                divider: !1,
                children: (0, a.jsx)(o.oE, {
                  children: (0, a.jsx)("h1", {
                    className: "min-w-0 truncate text-lg font-medium text-default select-none",
                    children: R,
                  }),
                }),
              })
            : null),
          (ev[138] = R),
          (ev[139] = eG),
          (ev[140] = ec))
        : (ec = ev[140]),
        ev[141] !== e$ || ev[142] !== eM || ev[143] !== eW
          ? ((eu = e$
              ? (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsx)("div", {
                    className: (0, l.A)(
                      "flex items-center px-panel electron:h-toolbar extension:h-toolbar-sm",
                      !eM && "draggable",
                    ),
                    children: eW,
                  }),
                })
              : null),
            (ev[141] = e$),
            (ev[142] = eM),
            (ev[143] = eW),
            (ev[144] = eu))
          : (eu = ev[144]))
      let e1 = eM && eV,
        e2 = eN || void 0
      ev[145] !== eG
        ? ((ed = eG ? (e) => eS(e.currentTarget.scrollTop > 0) : void 0), (ev[145] = eG), (ev[146] = ed))
        : (ed = ev[146])
      let e3 = !X
      return (
        ev[147] !== N || ev[148] !== e3 || ev[149] !== eB
          ? ((ep = (0, l.A)(
              "flex-1 scrollbar-stable overflow-y-auto",
              {
                "windows:scrollbar-on-hover": !0,
                "p-panel [--settings-scroll-padding:var(--padding-panel)]": e3,
                "px-panel": eB,
              },
              N,
            )),
            (ev[147] = N),
            (ev[148] = e3),
            (ev[149] = eB),
            (ev[150] = ep))
          : (ep = ev[150]),
        ev[151] !== eZ || ev[152] !== eK || ev[153] !== e2 || ev[154] !== ed || ev[155] !== ep
          ? ((eg = (0, a.jsxs)("div", {
              ref: ew,
              "data-contain-touch-overscroll": e2,
              onScroll: ed,
              className: ep,
              children: [eK, eZ],
            })),
            (ev[151] = eZ),
            (ev[152] = eK),
            (ev[153] = e2),
            (ev[154] = ed),
            (ev[155] = ep),
            (ev[156] = eg))
          : (eg = ev[156]),
        ev[157] !== E
          ? ((em =
              null != E &&
              (0, a.jsx)("div", {
                className:
                  "flex flex-wrap items-center justify-end gap-2 border-t border-primary-outline bg-surface px-panel py-3",
                children: E,
              })),
            (ev[157] = E),
            (ev[158] = em))
          : (em = ev[158]),
        ev[159] !== eQ ||
        ev[160] !== eJ ||
        ev[161] !== e0 ||
        ev[162] !== ec ||
        ev[163] !== eu ||
        ev[164] !== e1 ||
        ev[165] !== eg ||
        ev[166] !== em ||
        ev[167] !== eG
          ? ((e_ = (0, a.jsxs)(r.bn, {
              enabled: eQ,
              contentInset: "default",
              background: eJ,
              divider: e0,
              hideContentFade: eG,
              children: [ec, eu, e1, eg, em],
            })),
            (ev[159] = eQ),
            (ev[160] = eJ),
            (ev[161] = e0),
            (ev[162] = ec),
            (ev[163] = eu),
            (ev[164] = e1),
            (ev[165] = eg),
            (ev[166] = em),
            (ev[167] = eG),
            (ev[168] = e_))
          : (e_ = ev[168]),
        ev[169] !== j || ev[170] !== w || ev[171] !== eo || ev[172] !== e_
          ? ((eh = (0, a.jsx)("div", { ref: j, className: eo, ...w, children: e_ })),
            (ev[169] = j),
            (ev[170] = w),
            (ev[171] = eo),
            (ev[172] = e_),
            (ev[173] = eh))
          : (eh = ev[173]),
        eh
      )
    }
    function b(e) {
      let t,
        n,
        l = (0, s.c)(7),
        { children: i, navigationKey: r, slateLayout: o, targetId: c } = e,
        u = void 0 !== o && o
      return (
        l[0] !== r || l[1] !== u || l[2] !== c
          ? ((t = null != c || u ? { navigationKey: r, slateLayout: u, targetId: c } : null),
            (l[0] = r),
            (l[1] = u),
            (l[2] = c),
            (l[3] = t))
          : (t = l[3]),
        l[4] !== i || l[5] !== t
          ? ((n = (0, a.jsx)(f.S.Provider, { value: t, children: i })), (l[4] = i), (l[5] = t), (l[6] = n))
          : (n = l[6]),
        n
      )
    }
  },
  oFmV(e, t, n) {
    let a = (0, n("AApV").createContext)(null)
    n.d(t, {}, { S: a })
  },
  rZ3C(e, t, n) {
    let a = (0, n("AApV").createContext)(null)
    n.d(
      t,
      {},
      {
        x: a,
        z: {
          "aria-describedby": void 0,
          onEscapeKeyDown(e) {
            e.target instanceof HTMLInputElement &&
              e.target.closest('[data-codex-shortcut-capture], [data-escape-clears-search="true"]') &&
              e.preventDefault()
          },
        },
      },
    )
  },
  Y6nA(e, t, n) {
    n.d(t, { G: () => p })
    var a = n("Vw6J"),
      s = n("H5Qk"),
      l = n("EZRW")
    let i = (0, s.YK)({ title: { id: "settings.nav.rosalind", defaultMessage: "GPT-Rosalind" } })
    var r = n("S5NB"),
      o = n("uxIz"),
      c = n("qaaZ")
    let u = (0, s.zR)({ id: "settings.nav.general-settings", defaultMessage: "General" }),
      d = (0, s.YK)({
        accessibility: { id: "settings.nav.accessibility", defaultMessage: "Accessibility" },
        "native-companion": u,
        family: u,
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
        "general-settings": u,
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
    function p(e, t = !1, n = !1) {
      if ("storage" === e) return d.deviceStorage
      if ("rosalind" === e) return i.title
      if ("extension" === e) {
        let e = (0, l.e)()
        return null != e ? { ...d.extension, values: { browserName: a.Yp[e].shortDisplayName } } : d.browserExtension
      }
      if ("usage" === e && t) return d.enterpriseUsage
      if ("passwords" === e) return o.N.title
      if ("cloud-computer" === e) return r.P.title
      if ("teams" === e) return c.T.title
      if (n) {
        if ("usage" === e) return d.enterpriseUsage
        if ("debug" === e) return d.chatGptInternalSettings
        if ("keyboard-shortcuts" === e) return d.chatGptKeyboard
        if ("security" === e) return d.chatGptSecurity
      }
      return d[e]
    }
  },
  QyE3(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("on57"),
      i = n("H5Qk"),
      r = n("Uokk"),
      o = n("RRpo"),
      c = n("ygO2"),
      u = n("PTWq"),
      d = n("Y6nA")
    let p = (0, i.YK)({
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
    n.d(
      t,
      {},
      {
        gl: function (e) {
          let t,
            n,
            l = (0, s.c)(7),
            { codexMicroDeviceModel: i, showChatGptDataControlsLabel: c, showUsageOnlyLabel: u, slug: p } = e,
            g = void 0 !== c && c,
            m = void 0 !== u && u
          if ("codex-micro" === p && "creator-micro-v2" === (void 0 === i ? null : i)) {
            let e
            return (
              l[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(r.A, { ...o.b.creatorMicro })), (l[0] = e))
                : (e = l[0]),
              e
            )
          }
          return (
            l[1] !== g || l[2] !== m || l[3] !== p
              ? ((t = (0, d.G)(p, m, g)), (l[1] = g), (l[2] = m), (l[3] = p), (l[4] = t))
              : (t = l[4]),
            l[5] !== t ? ((n = (0, a.jsx)(r.A, { ...t })), (l[5] = t), (l[6] = n)) : (n = l[6]),
            n
          )
        },
        s: function (e) {
          let t,
            n,
            l = (0, s.c)(8),
            { showChatGptDataControlsLabel: i, slug: o } = e
          if (
            void 0 !== i &&
            i &&
            ["browser-use", "data-controls", "debug", "keyboard-shortcuts", "security", "usage"].includes(o)
          ) {
            let e, t
            return (
              l[0] !== o ? ((e = (0, d.G)(o, !1, !0)), (l[0] = o), (l[1] = e)) : (e = l[1]),
              l[2] !== e ? ((t = (0, a.jsx)(r.A, { ...e })), (l[2] = e), (l[3] = t)) : (t = l[3]),
              t
            )
          }
          return (
            l[4] !== o ? ((t = p[o] ?? (0, d.G)(o)), (l[4] = o), (l[5] = t)) : (t = l[5]),
            l[6] !== t ? ((n = (0, a.jsx)(r.A, { ...t })), (l[6] = t), (l[7] = n)) : (n = l[7]),
            n
          )
        },
        vg: function (e) {
          let t,
            n,
            i,
            r,
            o,
            d,
            p,
            g,
            m,
            _,
            h,
            f,
            y,
            x,
            b = (0, s.c)(29)
          b[0] !== e
            ? (({
                children: n,
                className: i,
                contentClassName: r,
                chevronClassName: t,
                leadingVisual: o,
                color: p,
                size: g,
                ...d
              } = e),
              (b[0] = e),
              (b[1] = t),
              (b[2] = n),
              (b[3] = i),
              (b[4] = r),
              (b[5] = o),
              (b[6] = d),
              (b[7] = p),
              (b[8] = g))
            : ((t = b[1]), (n = b[2]), (i = b[3]), (r = b[4]), (o = b[5]), (d = b[6]), (p = b[7]), (g = b[8]))
          let v = void 0 === p ? "outline" : p,
            A = void 0 === g ? "toolbar" : g,
            T =
              "toolbar" === A &&
              (null != o ? "pe-3 ps-[calc((var(--spacing-token-button-composer)-var(--spacing)*5)/2-1px)]" : "px-3")
          return (
            b[9] !== i || b[10] !== T
              ? ((m = (0, l.A)("max-w-full justify-between", T, i)), (b[9] = i), (b[10] = T), (b[11] = m))
              : (m = b[11]),
            b[12] !== r
              ? ((_ = (0, l.A)("flex min-w-0 flex-1 items-center gap-1.5", r)), (b[12] = r), (b[13] = _))
              : (_ = b[13]),
            b[14] !== n || b[15] !== o || b[16] !== _
              ? ((h = (0, a.jsxs)("span", { className: _, children: [o, n] })),
                (b[14] = n),
                (b[15] = o),
                (b[16] = _),
                (b[17] = h))
              : (h = b[17]),
            b[18] !== t
              ? ((f = (0, l.A)("icon-2xs shrink-0 text-tertiary", t)), (b[18] = t), (b[19] = f))
              : (f = b[19]),
            b[20] !== f ? ((y = (0, a.jsx)(u.A, { className: f })), (b[20] = f), (b[21] = y)) : (y = b[21]),
            b[22] !== v || b[23] !== d || b[24] !== A || b[25] !== m || b[26] !== h || b[27] !== y
              ? ((x = (0, a.jsxs)(c.$, { color: v, size: A, className: m, ...d, children: [h, y] })),
                (b[22] = v),
                (b[23] = d),
                (b[24] = A),
                (b[25] = m),
                (b[26] = h),
                (b[27] = y),
                (b[28] = x))
              : (x = b[28]),
            x
          )
        },
      },
    )
  },
  rL0c(e, t, n) {
    function a({ intl: e, currencyCode: t }) {
      return (
        e.formatters.getNumberFormat(e.locale, { style: "currency", currency: t }).resolvedOptions()
          .maximumFractionDigits ?? 0
      )
    }
    n.d(
      t,
      {},
      {
        E: a,
        N: function ({ intl: e, amount: t, currencyCode: n, currencyFractionDigits: s }) {
          let l = s ?? a({ intl: e, currencyCode: n })
          return e.formatNumber(t, {
            style: "currency",
            currency: n,
            minimumFractionDigits: l,
            maximumFractionDigits: l,
          })
        },
      },
    )
  },
  ncoo(e, t, n) {
    var a = n("B2b6"),
      s = n("rL0c")
    n.d(
      t,
      {},
      {
        I: function (e, t, n) {
          let l = n.toUpperCase(),
            i = (0, a.OG)(l),
            r = Number.isFinite(i) ? i : (0, s.E)({ intl: e, currencyCode: l })
          return (0, s.N)({ intl: e, amount: t / 10 ** r, currencyCode: l, currencyFractionDigits: r })
        },
      },
    )
  },
  soaw(e, t, n) {
    var a = n("niyd"),
      s = n("AApV")
    n.d(
      t,
      {},
      {
        a: function () {
          let e,
            t,
            n,
            l = (0, a.c)(3),
            i = (0, s.useRef)(!1)
          return (
            l[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = () => (
                  (i.current = !0),
                  () => {
                    i.current = !1
                  }
                )),
                (t = []),
                (l[0] = e),
                (l[1] = t))
              : ((e = l[0]), (t = l[1])),
            (0, s.useEffect)(e, t),
            l[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = () => i.current), (l[2] = n)) : (n = l[2]),
            n
          )
        },
      },
    )
  },
}
//# sourceMappingURL=775803.126f5c0e58.js.map
