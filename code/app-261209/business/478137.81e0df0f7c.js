export const __rspack_esm_ids = [478137]
export const __webpack_modules__ = {
  f5qf(e, t) {
    t.A = { verificationDialog: "verificationDialog-b6NzCf", previewCard: "previewCard-idwZCK" }
  },
  piij(e, t, i) {
    e.exports = i.p + "assets/space-recovery.105d9c61fe.png"
  },
  QS9J(e, t, i) {
    function s(e) {
      let t = [0, 0.04 + 0.05 * e, 0.25 + 0.05 * e, 1]
      return {
        initial: { opacity: 0, transform: "translateY(16px)" },
        animate: { opacity: [0, 0, 1, 1], transform: ["translateY(16px)", "translateY(16px)", "none", "none"] },
        transition: {
          opacity: { duration: 2, times: t, ease: ["linear", "easeOut", "linear"] },
          transform: { duration: 2, times: t, ease: ["linear", n, "linear"] },
        },
      }
    }
    function n(e) {
      return 1 - Math.exp(-(7.956 * e)) * (Math.cos(4.2942 * e) + 1.8527 * Math.sin(4.2942 * e))
    }
    i.d(
      t,
      {},
      {
        E: function (e, t) {
          let i = Array.from(e.querySelectorAll(":scope > :not(form), :scope > form > *"), (e, i) => {
            let n = s(Math.min(i, 3))
            return t(e, n.animate, n.transition)
          })
          return () => i.forEach((e) => e.complete())
        },
        Y: s,
      },
    )
  },
  bEwS(e, t, i) {
    var s = i("cW80"),
      n = i("M0sY"),
      r = i("rNs6"),
      a = i("bDwj")
    i.d(
      t,
      {},
      {
        Cy: function ({
          operations: e,
          openGeneratedDraft: t,
          getErrorCode: i,
          getErrorStatus: o,
          getErrorResponse: l,
          isNetworkFailure: d,
          acceptSnapshot: c,
        }) {
          let u = null,
            f = null,
            p = !1,
            m = 0,
            h = 0
          function g() {
            ;((f = null), (p = !1), (m += 1))
          }
          function _() {
            ;((u = null), (h += 1))
          }
          function v(e) {
            return u?.businessAgentId === e.businessAgentId && u.adAccountId === e.adAccountId
          }
          function y(e) {
            return ((null != e && v(e)) || (h += 1), (u = e), e)
          }
          function b(e) {
            g()
            let t = null == e.productFeedIds ? e : { ...e, draft: { ...e.draft, productFeedIds: e.productFeedIds } }
            try {
              c?.(t)
            } catch (e) {
              throw (_(), e)
            }
            return (y((0, n.sI)(t)), (f = t), t)
          }
          async function x(e, t, s) {
            if ((t.throwIfAborted(), !v(e))) throw new n.Bz()
            let r = h
            try {
              let i = await s()
              if ((t.throwIfAborted(), r !== h || !v(e))) throw new n.Bz()
              return i
            } catch (d) {
              if ((t.throwIfAborted(), r !== h || !v(e))) throw new n.Bz({ cause: d })
              let s = i(d),
                a = o?.(d)
              if (
                401 === a ||
                403 === a ||
                d instanceof n.Bz ||
                ((d instanceof Error || d instanceof DOMException) && "AbortError" === d.name) ||
                "business_profile_agent_insights_agent_changed" === s ||
                "business_agent_access_denied" === s ||
                "business_agent_actor_required" === s ||
                "business_agent_bridge_admission_denied" === s ||
                "business_agent_profile_unavailable" === s
              )
                throw (_(), new n.Bz({ cause: d }))
              let l = (0, n.wc)(a, s)
              if (l) throw new n.zx(l, { cause: d })
              if ("business_profile_agent_insights_not_enabled" === s) throw new n.zx("not-enabled", { cause: d })
              throw d
            }
          }
          async function w(e, t, s, r) {
            t?.throwIfAborted()
            let l = h,
              d = "insights-target" === r
            try {
              let i = await e()
              if ((t?.throwIfAborted(), d && l !== h)) throw new n.Bz()
              return s ? s(i) : i
            } catch (u) {
              t?.throwIfAborted()
              let e = i(u),
                s = o?.(u),
                c = 401 === s || 403 === s
              if ((c && ("publish" !== r || 403 !== s || "business_verification_required" !== e) && g(), d && l !== h))
                throw new n.Bz({ cause: u })
              if ((l === h && (d || c) && _(), "business_profile_fields_changed" === e)) throw new a.C_({ cause: u })
              if ("business_agent_revision_conflict" === e) throw new a.HM({ cause: u })
              if ("business_profile_agent_catalog_archived" === e) throw new a.Ze({ cause: u })
              if ("business_profile_agent_state_conflict" === e) throw new a.TS({ cause: u })
              if ("agent_not_configured" === e || "business_agent_preparation_available" === e)
                throw (
                  g(),
                  new a.Qj("missing-agent", {
                    cause: u,
                    preparationAvailable: "business_agent_preparation_available" === e,
                  })
                )
              if ("business_agent_setup_incomplete" === e) throw new a.Qj("incomplete-agent", { cause: u })
              if ("business_agent_existing_setup_required" === e) throw new a.Qj("legacy-setup-required", { cause: u })
              if ("business_agent_catalog_required" === e) throw new a.Qj("catalog-required", { cause: u })
              if ("business_agent_catalog_unavailable" === e) throw new a.Qj("catalog-unavailable", { cause: u })
              if ("business_profile_agent_catalog_selection_required" === e)
                throw new a.Qj("catalog-selection-required", { cause: u })
              if ("business_verification_required" === e) throw new a.Qj("verification-required", { cause: u })
              if (403 === s && "business_agent_local_unavailable" === e) throw new a.qD("local_business", { cause: u })
              if (403 === s && "business_agent_region_unavailable" === e) throw new a.qD("region", { cause: u })
              if (403 === s && "business_agent_industry_denied" === e) throw new a.qD("industry", { cause: u })
              if (d && 403 === s && "business_profile_agent_insights_residency_unsupported" === e)
                throw new n.zx("unsupported-residency", { cause: u })
              if (d && c) throw new n.Bz({ cause: u })
              if (
                401 === s ||
                403 === s ||
                "business_agent_actor_required" === e ||
                "business_agent_access_denied" === e ||
                "business_agent_bridge_admission_denied" === e ||
                "business_agent_profile_unavailable" === e ||
                "business_agent_feature_unavailable" === e
              )
                throw new a.Qj("access-unavailable", { cause: u })
              if ("business_agent_account_selection_required" === e)
                throw new a.Qj("account-selection-required", { cause: u })
              if ("business_agent_selection_required" === e) throw new a.Qj("multiple-agents", { cause: u })
              if ("business_profile_changes_pending" === e) throw new a.Qj("pending-business-info", { cause: u })
              throw u
            }
          }
          async function j(e, t) {
            try {
              return await w(t, void 0, b, e)
            } catch (t) {
              if (o?.(t) === 422 && (0, s.vR)(l?.(t))) throw new s.k$(e)
              if ("save" === e) {
                let e = o?.(t),
                  s = i(t)
                if (
                  ((502 === e || 504 === e || 524 === e) &&
                    (!s || "not_json_response" === s || "gateway_timeout" === s)) ||
                  ((502 === e || 503 === e || 504 === e) &&
                    ("business_agent_backend_unavailable" === s ||
                      "business_agent_authoring_transport_unavailable" === s)) ||
                  ((null == e || 0 === e || e >= 500) && d?.(t)) ||
                  (null == e && t instanceof Error && "TimeoutError" === t.name)
                )
                  throw new a.qt(t)
              }
              throw t
            }
          }
          let k = {
              load: (t, i) =>
                w(
                  () => e.load(t),
                  t,
                  (e) => {
                    if (i?.confirmSave && !(0, r.u)(e)) throw new a.TS()
                    return b(e)
                  },
                ),
              save: (...t) => j("save", () => e.save(...t)),
              publish: (...t) => j("publish", () => e.publish(...t)),
              discard: (...t) => w(() => e.discard(...t), void 0, b),
              preview: (...t) => w(() => e.preview(...t)),
              createChatGPTPreview: (...t) => w(() => e.createChatGPTPreview(...t)),
            },
            A = e.disable
          A && (k.disable = (...t) => w(() => A.call(e, ...t), void 0, b))
          let P = e.loadInsightsTarget
          P && (k.loadInsightsTarget = (t) => w(() => P.call(e, t), t, y, "insights-target"))
          let S = e.loadInsights,
            I = e.listCatalogs
          function M(e) {
            let t = i(e),
              s = o?.(e)
            if (422 === s && "business_profile_agent_preparation_website_required" === t)
              throw new a.nh("website-required", { cause: e })
            if (503 === s && "business_profile_agent_preparation_insufficient_evidence" === t)
              throw new a.nh("insufficient-evidence", { cause: e })
            if (503 === s && "business_profile_agent_preparation_invalid_result" === t)
              throw new a.nh("invalid-result", { cause: e })
            throw e
          }
          ;((k.listCatalogs = (t, i) =>
            w(async () => {
              let s = f,
                n = m
              if (p || (s?.catalogOwner === "business-profile" && !0 === s.capabilities.editCatalog)) {
                if (!I) throw Error("Catalog listing is unavailable")
                let s = await I.call(e, t, i)
                if (n !== m) throw Error("Profile catalog ownership changed")
                return s
              }
              if (s?.capabilities.editCatalog !== !0) throw Error("Catalog editing is unavailable")
              let r = await e.load(i)
              if ((i.throwIfAborted(), n !== m)) throw Error("Catalog selection changed or is unavailable")
              if (
                null !== t ||
                "business-profile" === r.catalogOwner ||
                r.businessAgentId !== s.businessAgentId ||
                !0 !== r.capabilities.editCatalog ||
                null == r.catalogOptions
              )
                throw (g(), Error("Catalog selection changed or is unavailable"))
              return (b(r), { items: r.catalogOptions, nextCursor: null })
            }, i)),
            t &&
              ((k.openStarterDraft = (e) => w(() => t(e, { generate: !1 }), e, b)),
              (k.openForEditing = (s, n, r) =>
                w(
                  async () => {
                    try {
                      return await e.load(s, { offerPrivateDraft: !0 })
                    } catch (e) {
                      if ((s.throwIfAborted(), o?.(e) !== 409 || "business_agent_generated_draft_available" !== i(e)))
                        throw e
                    }
                    if (r?.generate === !1) return t(s, r)
                    n?.()
                    try {
                      return await t(s)
                    } catch (e) {
                      M(e)
                    }
                  },
                  s,
                  b,
                ))))
          let C = e.prepare
          C &&
            (k.prepare = async (t, i) => {
              try {
                let s = m,
                  n = await w(() => C.call(e, t, i), i),
                  r = n.agentFields?.productFeedIds != null && null == n.agentFields.adAccountId
                return (null == f && s === m && p !== r && ((p = r), (m += 1)), n)
              } catch (e) {
                M(e)
              }
            })
          let T = e.create
          ;(T &&
            (k.create = async (t, s) => {
              try {
                return await w(() => T.call(e, t, s), s, b)
              } catch (e) {
                if (o?.(e) === 422 && "business_profile_agent_invalid_name" === i(e))
                  throw new a.Qj("business-name-required", { cause: e })
                throw e
              }
            }),
            S && (k.loadInsights = (t, i) => w(() => S.call(e, t, i), i)))
          let E = e.insights
          return (
            E &&
              (k.insights = {
                overview: (e, t, i) =>
                  x(e, i, async () => {
                    let s = await E.overview(e, t, i)
                    if (s.business_agent_id !== e.businessAgentId) throw new n.Bz()
                    return s
                  }),
                quality: (e, t, i) => x(e, i, () => E.quality(e, t, i)),
                intents: (e, t, i) => x(e, i, () => E.intents(e, t, i)),
                improvements: (e, t) =>
                  x(e, t, async () => {
                    let i = await E.improvements(e, t)
                    if (i.business_agent_id !== e.businessAgentId) throw new n.Bz()
                    return i
                  }),
              }),
            k
          )
        },
        ER: function (e) {
          let t
          return (i) => {
            let s
            if ("business-profile" === i.catalogOwner) {
              if (null != i.adAccountId) throw Error("Agent catalog ownership is inconsistent")
              s = { owner: "business-profile", adAccountId: null }
            } else {
              if (null != i.catalogOwner && "ad-account" !== i.catalogOwner)
                throw Error("Agent catalog ownership is unavailable")
              let n = i.adAccountId ?? (void 0 === t ? e : t.adAccountId)
              if (!n) throw Error("Agent account is unavailable")
              s = { owner: "ad-account", adAccountId: n }
            }
            if (void 0 !== t && (t.owner !== s.owner || t.adAccountId !== s.adAccountId))
              throw new a.Qj("catalog-changed")
            return ((t = s), s.adAccountId)
          }
        },
        Q5: function (e, t = "read", i) {
          return {
            ...e,
            additionalHeaders: {
              ...e.additionalHeaders,
              "X-OpenAI-Ads-Draft-Version": t,
              ...(i && { "X-OpenAI-Business-Profile-Agent-Expected-Id": i }),
            },
          }
        },
      },
    )
  },
  VWJe(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("AApV")
    function a() {
      let e,
        t,
        i = !1
      return (s, n, r) => {
        let { businessProfileId: a, viewerRole: o, section: l } = n
        if (a && "visible" === document.visibilityState)
          try {
            let d
            ;(e?.businessProfileId !== a || e.viewerRole !== o) &&
              ((e = { businessProfileId: a, viewerRole: o, visitId: crypto.randomUUID() }), (t = void 0))
            let { visitId: c } = e
            if (e.section !== l) {
              let r = null == e.section ? n.entryType : "tab_selection"
              ;((e.section = l),
                (i = "insights" === l && null != t),
                s.onHubViewed({ businessProfileId: a, visitId: c, viewerRole: o, section: l, entryType: r }))
            }
            if ("insights" !== l || !r) return
            if (t)
              if (i || t.reportType !== r.reportType) d = "tab_change"
              else if (t.refreshKey !== r.refreshKey) d = "refresh"
              else if (t.reportingWindowDays !== r.reportingWindowDays || t.periodKey !== r.periodKey)
                d = "period_change"
              else {
                if (t.reportStatus === r.reportStatus) return
                d = "refresh"
              }
            else d = "initial_render"
            ;((t = r), (i = !1))
            let { periodKey: u, refreshKey: f, ...p } = r
            s.onInsightsRendered({ businessProfileId: a, visitId: c, trigger: d, ...p })
          } catch {}
      }
    }
    let o = (0, r.createContext)(null),
      l = (0, r.createContext)(null),
      d = (0, r.createContext)(null)
    function c(e, t) {
      let i,
        s = !0
      function n() {
        ;((s = !1), i?.disconnect(), document.removeEventListener("visibilitychange", a))
      }
      function r() {
        s && "visible" === document.visibilityState && (n(), e())
      }
      function a() {
        ;(i?.disconnect(), "visible" === document.visibilityState && (t && i ? i.observe(t) : r()))
      }
      return (
        t &&
          "u" > typeof IntersectionObserver &&
          (i = new IntersectionObserver(([e]) => {
            e?.isIntersecting && t.isConnected && !t.hidden && r()
          })),
        document.addEventListener("visibilitychange", a),
        a(),
        n
      )
    }
    i.d(
      t,
      {},
      {
        GC: function (e) {
          return e &&
            "object" == typeof e &&
            "businessProfileEntry" in e &&
            ("default_landing" === e.businessProfileEntry || "profile_switch" === e.businessProfileEntry)
            ? e.businessProfileEntry
            : "direct_navigation"
        },
        _P: function (e) {
          if (!e.access_revoked) {
            if ("admin_view" === e.relationship && !1 === e.can_manage) return "internal_admin"
            if (e.can_manage) {
              if ("owner" === e.relationship) return "owner"
              if ("admin" === e.relationship) return "authorized_member"
            }
          }
        },
        nU: function (e) {
          let t,
            i,
            a,
            l,
            u,
            f,
            p,
            m,
            h = (0, n.c)(17)
          h[0] !== e
            ? (({ children: t, entryType: a, ...i } = e), (h[0] = e), (h[1] = t), (h[2] = i), (h[3] = a))
            : ((t = h[1]), (i = h[2]), (a = h[3]))
          let g = void 0 === a ? "direct_navigation" : a,
            _ = (0, r.useContext)(o)
          h[4] !== g || h[5] !== i ? ((l = { ...i, entryType: g }), (h[4] = g), (h[5] = i), (h[6] = l)) : (l = h[6])
          let v = l
          return (
            h[7] !== _ || h[8] !== v
              ? ((u = () => {
                  if (_) return c(() => _(v))
                }),
                (f = [_, v]),
                (h[7] = _),
                (h[8] = v),
                (h[9] = u),
                (h[10] = f))
              : ((u = h[9]), (f = h[10])),
            (0, r.useEffect)(u, f),
            h[11] !== _ || h[12] !== v
              ? ((p = _ && "insights" === v.section ? (e) => _(v, e) : null), (h[11] = _), (h[12] = v), (h[13] = p))
              : (p = h[13]),
            h[14] !== t || h[15] !== p
              ? ((m = (0, s.jsx)(d, { value: p, children: t })), (h[14] = t), (h[15] = p), (h[16] = m))
              : (m = h[16]),
            m
          )
        },
        pk: function (e) {
          let t,
            i,
            l,
            d,
            c = (0, n.c)(9)
          c[0] !== e ? (({ children: t, ...i } = e), (c[0] = e), (c[1] = t), (c[2] = i)) : ((t = c[1]), (i = c[2]))
          let [u] = (0, r.useState)(a)
          return (
            c[3] !== i || c[4] !== u ? ((l = (e, t) => u(i, e, t)), (c[3] = i), (c[4] = u), (c[5] = l)) : (l = c[5]),
            c[6] !== t || c[7] !== l
              ? ((d = (0, s.jsx)(o, { value: l, children: t })), (c[6] = t), (c[7] = l), (c[8] = d))
              : (d = c[8]),
            d
          )
        },
        t2: function (e) {
          let t,
            i,
            s = (0, n.c)(8),
            a = (0, r.useContext)(d),
            o = (0, r.useContext)(l)
          return (
            s[0] !== a || s[1] !== o?.current || s[2] !== e
              ? ((t = () => {
                  if (a) return c(() => a(e), o?.current)
                }),
                (s[0] = a),
                (s[1] = o?.current),
                (s[2] = e),
                (s[3] = t))
              : (t = s[3]),
            s[4] !== a || s[5] !== o || s[6] !== e
              ? ((i = [a, o, e]), (s[4] = a), (s[5] = o), (s[6] = e), (s[7] = i))
              : (i = s[7]),
            (0, r.useEffect)(t, i),
            null
          )
        },
        uv: function (e) {
          let t,
            i,
            a,
            o,
            d = (0, n.c)(8)
          d[0] !== e ? (({ children: t, ...i } = e), (d[0] = e), (d[1] = t), (d[2] = i)) : ((t = d[1]), (i = d[2]))
          let c = (0, r.useRef)(null)
          return (
            d[3] !== t ? ((a = (0, s.jsx)(l, { value: c, children: t })), (d[3] = t), (d[4] = a)) : (a = d[4]),
            d[5] !== i || d[6] !== a
              ? ((o = (0, s.jsx)("div", { ...i, ref: c, children: a })), (d[5] = i), (d[6] = a), (d[7] = o))
              : (o = d[7]),
            o
          )
        },
        wW: function (e) {
          if (null != e && Number.isSafeInteger(e) && !(e < 0))
            return 0 === e ? "0" : e < 15 ? "1-14" : e < 100 ? "15-99" : e < 1e3 ? "100-999" : "1000+"
        },
      },
    )
  },
  M0sY(e, t, i) {
    i.d(
      t,
      {},
      {
        $t: function (e) {
          if ("partial_observed_facts" !== e.coverage || "all" !== e.traffic_scope)
            throw Error("Unsupported agent activity coverage")
          return { ...e, coverage: e.coverage, traffic_scope: e.traffic_scope }
        },
        Bz: class extends Error {
          constructor(e) {
            ;(super("Agent insights access or ownership changed", e), (this.name = "BusinessAgentInsightsScopeError"))
          }
        },
        HP: function (e, t) {
          let i = t.available_end_date,
            s = new Date(Date.parse(`${i}T00:00:00Z`) - (e - 1) * 864e5).toISOString().slice(0, 10)
          return {
            start_date: t.available_start_date && t.available_start_date > s ? t.available_start_date : s,
            end_date: i,
          }
        },
        LK: function (e) {
          return [e.businessAgentId, e.adAccountId]
        },
        NT: function (e, t) {
          if (
            e.window_days !== t ||
            ("complete" !== e.coverage_status && "incomplete" !== e.coverage_status) ||
            "partial_observed_conversations" !== e.capture_coverage
          )
            throw Error("Unsupported agent report coverage or period")
          return { ...e, window_days: t, coverage_status: e.coverage_status, capture_coverage: e.capture_coverage }
        },
        Pt: function (e) {
          if ("partial" !== e.coverage) throw Error("Unsupported agent quality coverage")
          return { ...e, coverage: e.coverage }
        },
        ly: function (e) {
          if (!e) return null
          let t = Date.parse(e.window_start),
            i = Date.parse(e.window_end)
          return t < i
            ? {
                start_date: new Date(t).toISOString().slice(0, 10),
                end_date: new Date(i - 1).toISOString().slice(0, 10),
              }
            : null
        },
        sI: function (e) {
          return e.businessAgentId?.trim()
            ? "business-profile" === e.catalogOwner
              ? null === e.adAccountId && !0 === e.canEdit
                ? { businessAgentId: e.businessAgentId, adAccountId: null }
                : null
              : e.adAccountId?.trim()
                ? { businessAgentId: e.businessAgentId, adAccountId: e.adAccountId }
                : null
            : null
        },
        tA: function (e) {
          return {
            ...e,
            report_date: e.report_date ?? null,
            window_start: e.window_start ?? null,
            window_end: e.window_end ?? null,
            expires_at: e.expires_at ?? null,
          }
        },
        wc: function (e, t) {
          if (422 === e) {
            if ("agent_quality_no_assessments" === t) return "no-assessments"
            if ("agent_topics_not_published" === t) return "topics-not-published"
          }
        },
        xf: [1, 7, 14, 30],
        zx: class extends Error {
          reason
          constructor(e, t) {
            ;(super("This agent report is unavailable", t),
              (this.reason = e),
              (this.name = "BusinessAgentInsightsUnavailable"))
          }
        },
      },
    )
  },
  cW80(e, t, i) {
    i.d(
      t,
      {},
      {
        at: "https://openai.com/policies/business-agents-policy/",
        k$: class extends Error {
          operation
          constructor(e) {
            ;(super("Business Agent changes are required before publishing."),
              (this.name = "BusinessAgentPublicationReviewError"),
              (this.operation = e))
          }
        },
        vR: function (e) {
          if ("object" != typeof e || null === e) return !1
          let t = "error" in e ? e.error : "detail" in e ? e.detail : null
          return (
            "object" == typeof t && null !== t && "code" in t && "business_agent_publication_review_required" === t.code
          )
        },
      },
    )
  },
  TjQQ(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("AApV")
    let a = (0, r.createContext)(null)
    i.d(
      t,
      {},
      {
        h: function (e) {
          let t,
            i = (0, n.c)(3),
            { getRuntime: r, children: o } = e
          return (
            i[0] !== o || i[1] !== r
              ? ((t = (0, s.jsx)(a.Provider, { value: r, children: o })), (i[0] = o), (i[1] = r), (i[2] = t))
              : (t = i[2]),
            t
          )
        },
        n: function (e) {
          let t,
            i = (0, n.c)(3),
            s = (0, r.useContext)(a)
          return (i[0] !== s || i[1] !== e ? ((t = s?.(e) ?? null), (i[0] = s), (i[1] = e), (i[2] = t)) : (t = i[2]), t)
        },
      },
    )
  },
  bDwj(e, t, i) {
    function s(e) {
      let t = e.adsDraftVersion
      return t?.startsWith("clean:") ? void 0 : t
    }
    class n extends Error {
      reason
      preparationAvailable
      constructor(e, t) {
        ;(super("Business agent setup is required", t),
          (this.reason = e),
          (this.name = "BusinessAgentSetupRequired"),
          (this.preparationAvailable = t?.preparationAvailable === !0))
      }
    }
    i.d(
      t,
      {},
      {
        C_: class extends Error {
          constructor(e) {
            ;(super("Business Profile details changed", e), (this.name = "BusinessAgentProfileFieldsChanged"))
          }
        },
        HM: class extends Error {
          constructor(e) {
            ;(super("Business agent revision changed", e), (this.name = "BusinessAgentRevisionConflict"))
          }
        },
        Qj: n,
        TS: class extends Error {
          constructor(e) {
            ;(super("Business Profile agent state could not be confirmed", e),
              (this.name = "BusinessAgentStateConflict"))
          }
        },
        Vf: s,
        Ze: class extends Error {
          constructor(e) {
            ;(super("The selected product feed was archived", e), (this.name = "BusinessAgentCatalogArchived"))
          }
        },
        nh: class extends Error {
          reason
          constructor(e, t) {
            ;(super("Business agent suggestions are unavailable", t),
              (this.reason = e),
              (this.name = "BusinessAgentPreparationFailure"))
          }
        },
        oP: function (e, t) {
          let i = "publish" === t ? e.adsDraftVersion : s(e),
            n = e.businessAgentId
          if (n && ("save" === t || "publish" === t || "discard" === t)) {
            let s = "business-profile" === e.catalogOwner && "save" !== t ? `profile:${n}` : i
            return [e.revision, s ?? void 0, n]
          }
          return i ? [e.revision, i] : [e.revision]
        },
        qD: class extends n {
          policy
          constructor(e, t) {
            ;(super("access-unavailable", t), (this.policy = e))
          }
        },
        qt: class extends Error {
          constructor(e) {
            ;(super("The saved Business Agent draft could not be confirmed", { cause: e }),
              (this.name = "BusinessAgentSaveResultUnknown"))
          }
        },
      },
    )
  },
  rNs6(e, t, i) {
    function s(e, t) {
      return null == e || null == t ? null == e && null == t : e.length === t.length && e.every((e, i) => e === t[i])
    }
    function n(e) {
      return null == e.productFeedIds || null == e.draft.productFeedIds || s(e.productFeedIds, e.draft.productFeedIds)
    }
    function r(e) {
      return "string" == typeof e ? e.toLowerCase() : e
    }
    i.d(
      t,
      {},
      {
        $: function (e, t, i) {
          let a = e.catalogOwner ?? (e.adAccountId ? "ad-account" : void 0),
            o = e.status ?? (e.published ? "published" : void 0),
            l = i.status ?? (i.published ? "published" : void 0)
          if (
            !e.businessAgentId ||
            i.businessAgentId !== e.businessAgentId ||
            !a ||
            (i.catalogOwner ?? (i.adAccountId ? "ad-account" : void 0)) !== a ||
            ("ad-account" === a ? !e.adAccountId : null != e.adAccountId) ||
            (i.adAccountId ?? null) !== (e.adAccountId ?? null) ||
            !n(e) ||
            !n(i) ||
            !e.canEdit ||
            !i.canEdit ||
            i.revision !== e.revision + 1 ||
            !(o && (l === o || ("business-profile" === a && "disabled" === o && "draft" === l))) ||
            i.published !== e.published ||
            !i.hasUnpublishedChanges ||
            i.factsRevision !== e.factsRevision ||
            i.catalogNeedsSave
          )
            return !1
          let d = e.draft,
            c = i.draft,
            u = void 0 === t.headerColor ? d.headerColor : t.headerColor,
            f = t.productFeedIds ?? e.productFeedIds ?? d.productFeedIds
          if (null == f && ("no-catalog" !== e.eligibility.status || "no-catalog" !== i.eligibility.status)) return !1
          let p =
              null == t.productFeedIds
                ? e.productSetFeedIds
                : e.productSetFeedIds?.filter((e) => t.productFeedIds?.includes(e)),
            m = e.capabilities.editBusinessInfo ? t.aboutBusiness.trim() : d.aboutBusiness
          return (
            (void 0 === t.headerColor || i.capabilities.editAccentColor) &&
            (null == t.productFeedIds || !0 === i.capabilities.editCatalog) &&
            (t.aboutBusiness === d.aboutBusiness ||
              (e.capabilities.editBusinessInfo && i.capabilities.editBusinessInfo)) &&
            t.name.trim() === d.name &&
            c.name === d.name &&
            c.instructions === t.instructions.trim() &&
            c.description === t.description.trim() &&
            s(c.conversationStarters, t.conversationStarters) &&
            c.aboutBusiness === m &&
            c.privacyPolicyUrl === t.privacyPolicyUrl.trim() &&
            r(c.headerColor) === r(u) &&
            r(c.accentColor) === r(t.accentColor) &&
            s(i.productFeedIds ?? c.productFeedIds, f) &&
            s(i.productSetFeedIds, p)
          )
        },
        u: n,
      },
    )
  },
  ylLY(e, t, i) {
    let s = (0, i("AApV").createContext)(null)
    i.d(t, {}, { t: s })
  },
  PecX(e, t, i) {
    var s = i("ASxG")
    let n = s
      .rej({
        project_id: s.YjP().regex(/^[A-Za-z0-9_-]{1,256}$/),
        snapshot_id: s.YjP().regex(/^[A-Za-z0-9_-]{1,256}$/),
        mode: s.k5n(["chat", "phone"]).default("chat"),
        autostart: s.k5n(["true", "false"]).default("false"),
      })
      .refine((e) => "phone" === e.mode || "true" !== e.autostart)
      .transform((e) => ({
        projectId: e.project_id,
        snapshotId: e.snapshot_id,
        mode: e.mode,
        autostart: "true" === e.autostart,
      }))
    i.d(
      t,
      {},
      {
        s: function (e) {
          let t = "string" == typeof e ? URL.parse(e) : e
          if (
            null == t ||
            ("codex:" !== t.protocol && (t.protocol, 1)) ||
            "presence" !== t.hostname ||
            "/playground" !== t.pathname ||
            "" !== t.username ||
            "" !== t.password ||
            "" !== t.port ||
            t.href.includes("#") ||
            new Set(t.searchParams.keys()).size !== t.searchParams.size
          )
            return null
          let i = n.safeParse(Object.fromEntries(t.searchParams))
          return i.success ? i.data : null
        },
      },
    )
  },
  Dlb7(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57")
    i.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            i,
            a,
            o,
            l,
            d,
            c,
            u = (0, n.c)(15)
          u[0] !== e
            ? (({ className: t, divider: i, height: a, placement: o, ...l } = e),
              (u[0] = e),
              (u[1] = t),
              (u[2] = i),
              (u[3] = a),
              (u[4] = o),
              (u[5] = l))
            : ((t = u[1]), (i = u[2]), (a = u[3]), (o = u[4]), (l = u[5]))
          let f = "content" === a || "overlay" === o ? "flex" : "h-toolbar-pane",
            p = i ?? ("content" !== a && "overlay" !== o),
            m = "overlay" === o
          return (
            u[6] !== t || u[7] !== f || u[8] !== p || u[9] !== m
              ? ((d = (0, r.A)(
                  "relative z-10 min-w-0 shrink-0",
                  f,
                  { "border-b border-default": p, "pointer-events-none h-0": m },
                  t,
                )),
                (u[6] = t),
                (u[7] = f),
                (u[8] = p),
                (u[9] = m),
                (u[10] = d))
              : (d = u[10]),
            u[11] !== o || u[12] !== l || u[13] !== d
              ? ((c = (0, s.jsx)("div", { className: d, "data-pane-header-placement": o, ...l })),
                (u[11] = o),
                (u[12] = l),
                (u[13] = d),
                (u[14] = c))
              : (c = u[14]),
            c
          )
        },
      },
    )
  },
  yXmW(e, t, i) {
    var s = i("VtPR")
    i.d(t, { E: () => s.E })
  },
  vpCL(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57"),
      a = i("Dlb7")
    function o(e) {
      return (0, s.jsx)(
        a.U,
        {
          divider: e.divider,
          height: e.height,
          placement: e.placement,
          children: (0, s.jsx)("div", {
            className: (0, r.A)(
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
    i.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            i,
            r,
            a = (0, n.c)(7),
            { headerRows: l, content: d } = e
          return (
            a[0] !== l ? ((t = l.map(o)), (a[0] = l), (a[1] = t)) : (t = a[1]),
            a[2] !== d
              ? ((i = (0, s.jsx)(
                  "div",
                  {
                    className: "relative min-h-0 min-w-0 flex-1 overflow-hidden",
                    "data-app-shell-pane-content-viewport": !0,
                    children: (0, s.jsx)("div", {
                      className: "absolute inset-y-0 left-0 min-h-0 w-full min-w-0",
                      children: d,
                    }),
                  },
                  "content",
                )),
                (a[2] = d),
                (a[3] = i))
              : (i = a[3]),
            a[4] !== t || a[5] !== i
              ? ((r = (0, s.jsxs)("div", { className: "flex h-full min-h-0 min-w-0 flex-col", children: [t, i] })),
                (a[4] = t),
                (a[5] = i),
                (a[6] = r))
              : (r = a[6]),
            r
          )
        },
      },
    )
  },
  VtPR(e, t, i) {
    var s = i("alUj"),
      n = i("vpCL")
    i.d(
      t,
      {},
      {
        E: function (e) {
          return (0, s.jsx)(n.Z, { ...e })
        },
      },
    )
  },
  MeAu(e, t, i) {
    i.d(t, { oE: () => o, hq: () => l, Ow: () => d })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57"),
      a = i("v2mk")
    function o(e) {
      let t,
        i,
        o,
        l = (0, n.c)(10),
        { brandColor: d, className: c, children: u, inset: f, size: p } = e,
        m = void 0 === f || f,
        h = void 0 === p ? "header" : p
      return (
        l[0] !== d || l[1] !== c || l[2] !== m || l[3] !== h
          ? ((t = d && /^#[0-9a-f]{6}$/iu.test(d) ? { "--app-shell-header-brand-color": d } : void 0),
            (i = (0, r.A)(
              "Toolbar-w4tLPD",
              c,
              t && "Branded-wQOB6e",
              "@container/app-shell-header-toolbar flex w-full min-w-0 items-center justify-between gap-2",
              "pane" === h
                ? "h-toolbar-pane"
                : "electron:h-[var(--app-shell-header-height,var(--height-toolbar))] extension:py-row-y",
              !0 === m && "DefaultInset-_kR2Iv",
              "page" === m && "PageInset-YLtCuh",
              (0, a.E)(m, "primary-title", "tab-strip", "tab-strip-flush-start") && "TabStripInset-s7NayL",
              (0, a.E)(m, "tab-strip-flush-start", "primary-title") && "TabStripFlushStart-C9qRZk",
              "primary-title" === m && "PrimaryTitleInset-EuZD5G",
            )),
            (l[0] = d),
            (l[1] = c),
            (l[2] = m),
            (l[3] = h),
            (l[4] = t),
            (l[5] = i))
          : ((t = l[4]), (i = l[5])),
        l[6] !== t || l[7] !== u || l[8] !== i
          ? ((o = (0, s.jsx)("div", { className: i, "data-app-shell-header-toolbar": !0, style: t, children: u })),
            (l[6] = t),
            (l[7] = u),
            (l[8] = i),
            (l[9] = o))
          : (o = l[9]),
        o
      )
    }
    function l(e) {
      let t,
        i,
        a,
        o = (0, n.c)(9),
        { children: l, compact: d, allowShrink: c, secondary: u } = e,
        f = void 0 !== c && c ? "min-w-0" : "shrink-0",
        p = void 0 !== d && d ? "gap-px" : "gap-toolbar-action"
      return (
        o[0] !== f || o[1] !== p
          ? ((t = (0, r.A)("ms-auto flex items-center justify-end", f, p)), (o[0] = f), (o[1] = p), (o[2] = t))
          : (t = o[2]),
        o[3] !== u
          ? ((i =
              null != u
                ? (0, s.jsx)("div", { className: "hidden @2xl/app-shell-header-toolbar:contents", children: u })
                : null),
            (o[3] = u),
            (o[4] = i))
          : (i = o[4]),
        o[5] !== l || o[6] !== t || o[7] !== i
          ? ((a = (0, s.jsxs)("div", { className: t, children: [i, l] })),
            (o[5] = l),
            (o[6] = t),
            (o[7] = i),
            (o[8] = a))
          : (a = o[8]),
        a
      )
    }
    function d(e) {
      let t,
        i,
        a,
        o = (0, n.c)(5),
        { visible: l } = e,
        d = !(void 0 === l || l) && "invisible"
      return (
        o[0] !== d
          ? ((t = (0, r.A)("pointer-events-none flex shrink-0 py-1.5", d)), (o[0] = d), (o[1] = t))
          : (t = o[1]),
        o[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)("div", { className: "h-4 w-px bg-border" })), (o[2] = i))
          : (i = o[2]),
        o[3] !== t
          ? ((a = (0, s.jsx)("div", { "aria-hidden": !0, className: t, children: i })), (o[3] = t), (o[4] = a))
          : (a = o[4]),
        a
      )
    }
  },
  FHYD(e, t, i) {
    i.d(t, { $: () => m })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57"),
      a = i("AApV"),
      o = i("wD9O"),
      l = i("i7gm"),
      d = i("TNWb"),
      c = i("jZDY")
    let u = {
        left: { axis: "x", sign: -1, grow: "ArrowLeft", shrink: "ArrowRight" },
        right: { axis: "x", sign: 1, grow: "ArrowRight", shrink: "ArrowLeft" },
        top: { axis: "y", sign: -1, grow: "ArrowUp", shrink: "ArrowDown" },
        bottom: { axis: "y", sign: 1, grow: "ArrowDown", shrink: "ArrowUp" },
      },
      f = {
        left: { position: "z-40 bottom-0 left-0 w-4", offset: "-translate-x-2", outside: "after:right-1/2" },
        right: { position: "z-20 right-0 bottom-0 w-4", offset: "translate-x-2", outside: "after:left-1/2" },
        top: { position: "z-20 top-0 right-0 left-0 h-4", offset: "-translate-y-2", outside: "after:bottom-1/2" },
        bottom: { position: "z-20 right-0 bottom-0 left-0 h-4", offset: "translate-y-2", outside: "after:top-1/2" },
      },
      p = {
        x: {
          orientation: "vertical",
          cursor: "cursor-col-resize active:cursor-col-resize",
          padding: "py-2",
          after: "after:inset-y-0 after:start-1/2 after:-ms-px after:w-full",
          line: "m-auto h-full w-px",
          inset: "mx-auto my-(--radius-2xl-base) w-px",
          gradient: "bg-gradient-to-b from-transparent via-text/25 to-transparent",
        },
        y: {
          orientation: "horizontal",
          cursor: "cursor-row-resize active:cursor-row-resize",
          padding: "px-2",
          after: "after:inset-0 after:translate-y-1/2",
          line: "m-auto h-px w-full",
          inset: "mx-(--radius-2xl-base) my-auto h-px flex-1",
          gradient: "bg-gradient-to-r from-transparent via-text/25 to-transparent",
        },
      }
    function m(e) {
      let t,
        i,
        r,
        l,
        c,
        f,
        p,
        m,
        v,
        y,
        b = (0, n.c)(61),
        {
          allowPointerOverflow: x,
          ariaLabel: w,
          currentSize: j,
          edge: k,
          defaultSize: A,
          extendIntoToolbar: P,
          getCurrentSize: S,
          hitArea: I,
          indicator: M,
          indicatorVisibility: C,
          keyboardStep: T,
          maximumSize: E,
          minimumSize: N,
          observePointerResize: D,
          onResizeEnd: q,
          onResizingChange: F,
          pointerHoverDelay: R,
          layer: O,
          resizeFromCenter: U,
          setSize: z,
        } = e,
        L = void 0 !== x && x,
        B = void 0 === k ? "right" : k,
        W = void 0 === P || P,
        G = void 0 === I ? "centered" : I,
        K = void 0 === M ? "gradient" : M,
        Q = void 0 === C ? "hover" : C,
        V = void 0 === T ? 10 : T,
        H = void 0 === O ? "local" : O,
        Y = void 0 !== U && U,
        $ = (0, o.dz)(),
        [J, Z] = (0, a.useState)(!1),
        X = (0, a.useRef)(null),
        ee = (0, a.useRef)(void 0)
      ;(b[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => ee.current?.cancel()), (i = []), (b[0] = t), (b[1] = i))
        : ((t = b[0]), (i = b[1])),
        (0, a.useEffect)(t, i))
      let et = "x" === u[B].axis,
        ei = null != w && null != N && null != E
      ;(b[2] !== L ||
      b[3] !== B ||
      b[4] !== J ||
      b[5] !== H ||
      b[6] !== E ||
      b[7] !== N ||
      b[8] !== q ||
      b[9] !== F ||
      b[10] !== Y ||
      b[11] !== et ||
      b[12] !== z ||
      b[13] !== $
        ? ((r = () => {
            if (!J) return
            let e = (e) => ({ x: e.clientX / $, y: e.clientY / $ }),
              t = (t) => {
                let i = X.current
                if (null == i || i.pointerId !== t.pointerId) return
                t.preventDefault()
                let s = e(t)
                if (
                  ((et ? s.x !== i.startPointer.x : s.y !== i.startPointer.y) && (i.didMove = !0),
                  (i.lastSize = g(h(B, s, i, Y), L ? void 0 : N, L ? void 0 : E)),
                  z(i.lastSize),
                  null == i.firstMove || g(i.lastSize, N, E) === g(i.startSize, N, E))
                )
                  return
                let n = t.getCoalescedEvents?.().find((t) => g(h(B, e(t), i, Y), N, E) !== g(i.startSize, N, E))
                ;(i.firstMove(n?.timeStamp ?? t.timeStamp), (i.firstMove = void 0))
              },
              i = () => {
                let e = X.current
                null != e &&
                  ((X.current = null),
                  e.didMove && q?.(e.lastSize),
                  e.captureTarget.hasPointerCapture?.(e.pointerId) &&
                    e.captureTarget.releasePointerCapture(e.pointerId),
                  Z(!1),
                  F?.(!1))
              },
              s = (t) => {
                let s = X.current
                null != s &&
                  s.pointerId === t.pointerId &&
                  (t.preventDefault(),
                  s.didMove && ((s.lastSize = g(h(B, e(t), s, Y), L ? void 0 : N, L ? void 0 : E)), z(s.lastSize)),
                  null != ee.current &&
                    (null != s.firstMove || g(s.lastSize, N, E) === g(s.startSize, N, E)
                      ? ee.current.cancel()
                      : ee.current.end()),
                  i())
              },
              n = (e) => {
                X.current?.pointerId === e.pointerId && (ee.current?.cancel(), i())
              },
              r = (e) => {
                e.target === X.current?.captureTarget && n(e)
              },
              a =
                "document" === H
                  ? (0, d.QZ)(() => {
                      ;(0, d.MH)() && (ee.current?.cancel(), i())
                    })
                  : void 0
            return (
              window.addEventListener("pointermove", t),
              window.addEventListener("pointerup", s),
              window.addEventListener("pointercancel", n),
              window.addEventListener("lostpointercapture", r),
              () => {
                ;(window.removeEventListener("pointermove", t),
                  window.removeEventListener("pointerup", s),
                  window.removeEventListener("pointercancel", n),
                  window.removeEventListener("lostpointercapture", r),
                  a?.())
              }
            )
          }),
          (l = [L, B, et, J, E, N, q, F, H, Y, z, $]),
          (b[2] = L),
          (b[3] = B),
          (b[4] = J),
          (b[5] = H),
          (b[6] = E),
          (b[7] = N),
          (b[8] = q),
          (b[9] = F),
          (b[10] = Y),
          (b[11] = et),
          (b[12] = z),
          (b[13] = $),
          (b[14] = r),
          (b[15] = l))
        : ((r = b[14]), (l = b[15])),
        (0, a.useEffect)(r, l),
        b[16] !== S || b[17] !== D || b[18] !== F || b[19] !== $
          ? ((c = (e) => {
              if (0 !== e.button || null != X.current) return
              ;(e.preventDefault(), e.currentTarget.setPointerCapture?.(e.pointerId))
              let t = S()
              if (
                (ee.current?.cancel(),
                (X.current = {
                  captureTarget: e.currentTarget,
                  didMove: !1,
                  lastSize: t,
                  pointerId: e.pointerId,
                  startPointer: { x: e.clientX / $, y: e.clientY / $ },
                  startSize: t,
                }),
                Z(!0),
                F?.(!0),
                null != D)
              )
                try {
                  ;((ee.current = D(e.currentTarget)), (X.current.firstMove = ee.current?.firstMove))
                } catch {
                  ee.current = void 0
                }
            }),
            (b[16] = S),
            (b[17] = D),
            (b[18] = F),
            (b[19] = $),
            (b[20] = c))
          : (c = b[20]))
      let es = c
      b[21] !== A || b[22] !== E || b[23] !== N || b[24] !== q || b[25] !== F || b[26] !== z
        ? ((f = (e) => {
            if (2 !== e.detail) return
            ;(e.preventDefault(), ee.current?.cancel(), (X.current = null), Z(!1), F?.(!1))
            let t = g("function" == typeof A ? A() : A, N, E)
            ;(z(t), q?.(t))
          }),
          (b[21] = A),
          (b[22] = E),
          (b[23] = N),
          (b[24] = q),
          (b[25] = F),
          (b[26] = z),
          (b[27] = f))
        : (f = b[27])
      let en = f
      b[28] !== B ||
      b[29] !== S ||
      b[30] !== V ||
      b[31] !== E ||
      b[32] !== N ||
      b[33] !== q ||
      b[34] !== Y ||
      b[35] !== z
        ? ((p = (e) => {
            let t = (function ({ currentSize: e, edge: t, key: i, keyboardStep: s, maximumSize: n, minimumSize: r }) {
              if ("Home" === i) return r ?? null
              if ("End" === i) return n ?? null
              let { grow: a, shrink: o } = u[t]
              return i !== a && i !== o ? null : g(i === a ? e + s : e - s, r, n)
            })({ currentSize: S(), edge: B, key: e.key, keyboardStep: Y ? 2 * V : V, maximumSize: E, minimumSize: N })
            null != t && (ee.current?.cancel(), e.preventDefault(), e.stopPropagation(), z(t), q?.(t))
          }),
          (b[28] = B),
          (b[29] = S),
          (b[30] = V),
          (b[31] = E),
          (b[32] = N),
          (b[33] = q),
          (b[34] = Y),
          (b[35] = z),
          (b[36] = p))
        : (p = b[36])
      let er = p
      return (
        b[37] !== j || b[38] !== S ? ((m = j ?? S()), (b[37] = j), (b[38] = S), (b[39] = m)) : (m = b[39]),
        b[40] !== E || b[41] !== N || b[42] !== m
          ? ((v = g(m, N, E)), (b[40] = E), (b[41] = N), (b[42] = m), (b[43] = v))
          : (v = b[43]),
        b[44] !== w ||
        b[45] !== B ||
        b[46] !== W ||
        b[47] !== en ||
        b[48] !== er ||
        b[49] !== es ||
        b[50] !== G ||
        b[51] !== K ||
        b[52] !== Q ||
        b[53] !== ei ||
        b[54] !== J ||
        b[55] !== H ||
        b[56] !== E ||
        b[57] !== N ||
        b[58] !== R ||
        b[59] !== v
          ? ((y = (0, s.jsx)(_, {
              ariaLabel: w,
              currentSize: v,
              edge: B,
              extendIntoToolbar: W,
              hitArea: G,
              indicator: K,
              indicatorVisibility: Q,
              isKeyboardResizable: ei,
              isResizing: J,
              maximumSize: E,
              minimumSize: N,
              layer: H,
              onClick: en,
              onKeyDown: er,
              onPointerDown: es,
              pointerHoverDelay: R,
            })),
            (b[44] = w),
            (b[45] = B),
            (b[46] = W),
            (b[47] = en),
            (b[48] = er),
            (b[49] = es),
            (b[50] = G),
            (b[51] = K),
            (b[52] = Q),
            (b[53] = ei),
            (b[54] = J),
            (b[55] = H),
            (b[56] = E),
            (b[57] = N),
            (b[58] = R),
            (b[59] = v),
            (b[60] = y))
          : (y = b[60]),
        y
      )
    }
    function h(e, t, i, s) {
      let { axis: n, sign: r } = u[e]
      return i.startSize + r * (s ? 2 : 1) * (t[n] - i.startPointer[n])
    }
    function g(e, t, i) {
      return Math.min(Math.max(e, t ?? -1 / 0), i ?? 1 / 0)
    }
    function _(e) {
      let t,
        i,
        d,
        m,
        h,
        g,
        _,
        y,
        b,
        x,
        w,
        j,
        k,
        A,
        P,
        S,
        I,
        M,
        C,
        T,
        E = (0, n.c)(81),
        {
          ariaLabel: N,
          currentSize: D,
          edge: q,
          extendIntoToolbar: F,
          hitArea: R,
          indicator: O,
          indicatorVisibility: U,
          isKeyboardResizable: z,
          isResizing: L,
          maximumSize: B,
          minimumSize: W,
          onClick: G,
          onKeyDown: K,
          onPointerDown: Q,
          pointerHoverDelay: V,
          layer: H,
        } = e,
        Y = `--panel-resizer-${(0, a.useId)()}`,
        $ = (0, o.dz)(),
        J = (0, c.I)(),
        [Z, X] = (0, a.useState)(!1),
        [ee, et] = (0, a.useState)(!1),
        ei = (0, a.useRef)(void 0)
      ;(E[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => window.clearTimeout(ei.current)), (i = []), (E[0] = t), (E[1] = i))
        : ((t = E[0]), (i = E[1])),
        (0, a.useEffect)(t, i))
      let es = null == V || ee,
        en = p[u[q].axis],
        er = f[q],
        ea = "outside" === R || "after" === R
      E[2] !== N || E[3] !== D || E[4] !== z || E[5] !== B || E[6] !== W || E[7] !== K
        ? ((d = z ? { ariaLabel: N, minimumSize: W, maximumSize: B, currentSize: D, onKeyDown: K, tabIndex: 0 } : {}),
          (E[2] = N),
          (E[3] = D),
          (E[4] = z),
          (E[5] = B),
          (E[6] = W),
          (E[7] = K),
          (E[8] = d))
        : (d = E[8])
      let eo = d
      E[9] !== Z ||
      E[10] !== R ||
      E[11] !== es ||
      E[12] !== L ||
      E[13] !== er.outside ||
      E[14] !== en.after ||
      E[15] !== en.cursor ||
      E[16] !== en.padding
        ? ((m = (0, r.A)(
            "absolute inset-0 flex no-drag",
            L && "pointer-events-auto",
            "inside" === R && en.padding,
            (es || L) && en.cursor,
            Z && "ring-2 ring-ring ring-inset",
            "outside" === R && ["after:pointer-events-auto after:absolute after:inset-0", er.outside],
            "after" === R && ["after:pointer-events-auto after:absolute", en.after],
          )),
          (E[9] = Z),
          (E[10] = R),
          (E[11] = es),
          (E[12] = L),
          (E[13] = er.outside),
          (E[14] = en.after),
          (E[15] = en.cursor),
          (E[16] = en.padding),
          (E[17] = m))
        : (m = E[17])
      let el = null != V && "motion-safe:transition-opacity motion-safe:duration-basic",
        ed = "inset-solid" === O ? en.inset : en.line,
        ec = "gradient" === O ? en.gradient : "bg-border-strong"
      ;(E[18] !== Z || E[19] !== U || E[20] !== es || E[21] !== L || E[22] !== el || E[23] !== ed || E[24] !== ec
        ? ((h = (0, r.A)(
            "sidebar-resize-handle-line pointer-events-none",
            el,
            ed,
            ec,
            L || Z
              ? "opacity-100"
              : [
                  "always" === U ? "opacity-50" : "opacity-0",
                  es && "group-hover/panel-resizer:opacity-100 group-active/panel-resizer:opacity-100",
                ],
          )),
          (E[18] = Z),
          (E[19] = U),
          (E[20] = es),
          (E[21] = L),
          (E[22] = el),
          (E[23] = ed),
          (E[24] = ec),
          (E[25] = h))
        : (h = E[25]),
        E[26] !== h ? ((g = (0, s.jsx)("div", { className: h })), (E[26] = h), (E[27] = g)) : (g = E[27]),
        E[28] !== m || E[29] !== g
          ? ((_ = (0, s.jsx)("div", { "aria-hidden": "true", className: m, children: g })),
            (E[28] = m),
            (E[29] = g),
            (E[30] = _))
          : (_ = E[30]))
      let eu = _,
        ef = ea ? "pointer-events-none" : "pointer-events-auto"
      ;(E[31] !== ef
        ? ((y = (0, r.A)(
            "group/panel-resizer fixed z-30 touch-none overflow-visible no-drag select-none",
            ef,
            "overlay-rWTixT",
          )),
          (E[31] = ef),
          (E[32] = y))
        : (y = E[32]),
        E[33] !== Y || E[34] !== $
          ? ((b = { positionAnchor: Y, zoom: $ }), (E[33] = Y), (E[34] = $), (E[35] = b))
          : (b = E[35]),
        E[36] !== eu || E[37] !== y || E[38] !== b
          ? ((x = (0, s.jsx)("div", { className: y, style: b, children: eu })),
            (E[36] = eu),
            (E[37] = y),
            (E[38] = b),
            (E[39] = x))
          : (x = E[39]))
      let ep = x,
        em = "document" === H ? v : void 0,
        eh = eo.ariaLabel,
        eg = en.orientation,
        e_ = eo.maximumSize,
        ev = eo.minimumSize,
        ey = eo.currentSize,
        eb = ea && "pointer-events-none",
        ex = "inside" !== R && er.offset
      ;(E[40] !== q || E[41] !== F || E[42] !== er.position || E[43] !== eb || E[44] !== ex
        ? ((w = (0, r.A)(
            "group/panel-resizer absolute flex touch-none select-none focus:outline-none",
            eb,
            er.position,
            ex,
            (function (e, t) {
              if ("x" === u[e].axis)
                return "titlebar" === t ? "extendsIntoTitlebar-AOn9Dr" : "right" === e && t ? "-top-toolbar" : "top-0"
            })(q, F),
          )),
          (E[40] = q),
          (E[41] = F),
          (E[42] = er.position),
          (E[43] = eb),
          (E[44] = ex),
          (E[45] = w))
        : (w = E[45]),
        E[46] === Symbol.for("react.memo_cache_sentinel") ? ((j = () => X(!1)), (E[46] = j)) : (j = E[46]),
        E[47] !== es || E[48] !== G
          ? ((k = (e) => {
              ;(es || (e.nativeEvent instanceof PointerEvent && "mouse" !== e.nativeEvent.pointerType)) && G(e)
            }),
            (E[47] = es),
            (E[48] = G),
            (E[49] = k))
          : (k = E[49]),
        E[50] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (e) => X(e.currentTarget.matches(":focus-visible"))), (E[50] = A))
          : (A = E[50]),
        E[51] !== es || E[52] !== Q
          ? ((P = (e) => {
              ;(es || "mouse" !== e.pointerType) && Q(e)
            }),
            (E[51] = es),
            (E[52] = Q),
            (E[53] = P))
          : (P = E[53]),
        E[54] !== V
          ? ((S =
              null == V
                ? void 0
                : (e) => {
                    "mouse" === e.pointerType &&
                      (ei.current = window.setTimeout(() => {
                        et(!0)
                      }, V))
                  }),
            (E[54] = V),
            (E[55] = S))
          : (S = E[55]),
        E[56] !== V
          ? ((I =
              null == V
                ? void 0
                : (e) => {
                    "mouse" === e.pointerType && (window.clearTimeout(ei.current), et(!1))
                  }),
            (E[56] = V),
            (E[57] = I))
          : (I = E[57]))
      let ew = "local" === H ? void 0 : Y
      return (
        E[58] !== ew ? ((M = { anchorName: ew }), (E[58] = ew), (E[59] = M)) : (M = E[59]),
        E[60] !== eu || E[61] !== J || E[62] !== H || E[63] !== ep
          ? ((C = "document" === H ? J && (0, s.jsx)(l.s, { container: document.body, children: ep }) : eu),
            (E[60] = eu),
            (E[61] = J),
            (E[62] = H),
            (E[63] = ep),
            (E[64] = C))
          : (C = E[64]),
        E[65] !== eo.ariaLabel ||
        E[66] !== eo.currentSize ||
        E[67] !== eo.maximumSize ||
        E[68] !== eo.minimumSize ||
        E[69] !== eo.onKeyDown ||
        E[70] !== eo.tabIndex ||
        E[71] !== en.orientation ||
        E[72] !== em ||
        E[73] !== w ||
        E[74] !== k ||
        E[75] !== P ||
        E[76] !== S ||
        E[77] !== I ||
        E[78] !== M ||
        E[79] !== C
          ? ((T = (0, s.jsx)("div", {
              ref: em,
              role: "separator",
              "aria-label": eh,
              "aria-orientation": eg,
              "aria-valuemax": e_,
              "aria-valuemin": ev,
              "aria-valuenow": ey,
              className: w,
              onBlur: j,
              onClick: k,
              onFocus: A,
              onKeyDown: eo.onKeyDown,
              onPointerDown: P,
              onPointerEnter: S,
              onPointerLeave: I,
              tabIndex: eo.tabIndex,
              style: M,
              children: C,
            })),
            (E[65] = eo.ariaLabel),
            (E[66] = eo.currentSize),
            (E[67] = eo.maximumSize),
            (E[68] = eo.minimumSize),
            (E[69] = eo.onKeyDown),
            (E[70] = eo.tabIndex),
            (E[71] = en.orientation),
            (E[72] = em),
            (E[73] = w),
            (E[74] = k),
            (E[75] = P),
            (E[76] = S),
            (E[77] = I),
            (E[78] = M),
            (E[79] = C),
            (E[80] = T))
          : (T = E[80]),
        T
      )
    }
    function v(e) {
      if (null == e) return
      let t = () => {
          let t = (0, d.MH)() ? "hidden" : ""
          e.style.visibility !== t && (e.style.visibility = t)
        },
        i = (0, d.QZ)(t)
      return (
        t(),
        () => {
          ;(i(), (e.style.visibility = ""))
        }
      )
    }
  },
  Pxmh(e, t, i) {
    var s = i("AApV"),
      n = i("wD9O")
    function r() {
      return globalThis.devicePixelRatio || 1
    }
    function a(e) {
      let t
      if ("function" != typeof globalThis.matchMedia) return () => {}
      let i = () => {
          ;(t = globalThis.matchMedia(`(resolution: ${r()}dppx)`)).addEventListener("change", s, { once: !0 })
        },
        s = () => {
          ;(i(), e())
        }
      return (i(), () => t.removeEventListener("change", s))
    }
    function o() {
      return 1
    }
    i.d(
      t,
      {},
      {
        O: a,
        Y: function () {
          return (0, s.useSyncExternalStore)(a, r, o) * (0, n.dz)()
        },
      },
    )
  },
  rwk8(e, t, i) {
    var s = i("fo2r"),
      n = i("To5n"),
      r = i("rkZ2"),
      a = i("liTb"),
      o = i("tSEg"),
      l = i("OMIV")
    let d = (0, s.un)(o.GD, ({ get: e, scope: t }) => (0, a.lf)(t.value.pathname) || e(r.SU)),
      c = (0, s.un)(o.GD, ({ get: e }) => !e(d)),
      u = (0, s.un)(
        o.GD,
        ({ get: e, scope: t }) => !e(d) || (null == (0, n.B6)(a.a, t.value.pathname) && e(l.JW, "451195040")),
      )
    i.d(t, {}, { K: c, i: u })
  },
  aTDO(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57"),
      a = i("fo2r"),
      o = i("AApV"),
      l = i("fzVa"),
      d = i("TUMj"),
      c = i("rxj0"),
      u = i("Tlio"),
      f = i("zSQm"),
      p = i("WAdu"),
      m = i("WsQn"),
      h = i("f5qf")
    function g(e) {
      let t,
        i,
        a,
        o,
        l = (0, n.c)(10),
        { business: d, children: c } = e
      ;(l[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, r.A)("w-full max-w-sm overflow-hidden rounded-3xl bg-surface", h.A.previewCard)), (l[0] = t))
        : (t = l[0]),
        l[1] !== d.businessType || l[2] !== d.photoUrl
          ? ((i = "ecommerce" !== d.businessType && (0, s.jsx)(_, { url: d.photoUrl }, d.photoUrl)),
            (l[1] = d.businessType),
            (l[2] = d.photoUrl),
            (l[3] = i))
          : (i = l[3]))
      let u = "ecommerce" === d.businessType ? "p-6" : void 0
      return (
        l[4] !== c || l[5] !== u
          ? ((a = (0, s.jsx)("div", { className: u, children: c })), (l[4] = c), (l[5] = u), (l[6] = a))
          : (a = l[6]),
        l[7] !== i || l[8] !== a
          ? ((o = (0, s.jsxs)("div", { className: t, children: [i, a] })), (l[7] = i), (l[8] = a), (l[9] = o))
          : (o = l[9]),
        o
      )
    }
    function _(e) {
      let t,
        i,
        u,
        h = (0, n.c)(10),
        { url: g } = e,
        _ = (0, o.useContext)(p.c),
        v = (0, d.Rn)(),
        y = (0, a.Ul)(c.chatGptConsumerLockdownAccountState$),
        b = (0, o.useContext)(m.W),
        x =
          void 0 === b
            ? (v?.shouldBlockExternalEgress ?? "disabled" !== y)
            : b !== g || v?.shouldBlockExternalEgress === !0
      h[0] !== x || h[1] !== _ || h[2] !== g
        ? ((t = "restricted" !== _ && !x && g && URL.parse(g)?.protocol === "https:" ? (0, f.ex)(g) : void 0),
          (h[0] = x),
          (h[1] = _),
          (h[2] = g),
          (h[3] = t))
        : (t = h[3])
      let w = t,
        j = (0, a.Ul)(l.HD, { enabled: null != w }).data?.age_status,
        [k, A] = (0, o.useState)(!1)
      return (
        h[4] !== j || h[5] !== k || h[6] !== w
          ? ((i =
              w &&
              ("over_18" === j || "unsure" === j) &&
              (0, s.jsx)("img", {
                alt: "",
                src: w,
                referrerPolicy: "no-referrer",
                className: (0, r.A)("size-full object-cover", !k && "invisible"),
                onLoad: (e) => {
                  let { currentTarget: t } = e
                  A(t.naturalWidth >= t.width && t.naturalHeight >= t.height)
                },
                onError: () => A(!1),
              })),
            (h[4] = j),
            (h[5] = k),
            (h[6] = w),
            (h[7] = i))
          : (i = h[7]),
        h[8] !== i
          ? ((u = (0, s.jsx)("div", { "aria-hidden": "true", className: "h-56 w-full bg-text/10", children: i })),
            (h[8] = i),
            (h[9] = u))
          : (u = h[9]),
        u
      )
    }
    function v(e) {
      let t,
        i,
        r = (0, n.c)(9),
        { business: a, details: o, claimLayout: l, verified: d } = e,
        c = a.address ?? o?.address,
        f = a.website_url ?? o?.website_url
      r[0] !== a || r[1] !== o || r[2] !== c || r[3] !== f
        ? ((t = { ...o, ...a, address: c, website_url: f }), (r[0] = a), (r[1] = o), (r[2] = c), (r[3] = f), (r[4] = t))
        : (t = r[4])
      let p = "ecommerce" !== a.businessType && l ? "claim-preview" : "sidebar"
      return (
        r[5] !== t || r[6] !== p || r[7] !== d
          ? ((i = (0, s.jsx)(u._J, { business: t, layout: p, verified: d, readOnly: !0 })),
            (r[5] = t),
            (r[6] = p),
            (r[7] = d),
            (r[8] = i))
          : (i = r[8]),
        i
      )
    }
    i.d(
      t,
      {},
      {
        MK: function (e) {
          let t,
            i,
            r = (0, n.c)(7),
            { business: a, details: o, verified: l } = e
          return (
            r[0] !== a || r[1] !== o || r[2] !== l
              ? ((t = (0, s.jsx)(v, { business: a, details: o, verified: l, claimLayout: !0 })),
                (r[0] = a),
                (r[1] = o),
                (r[2] = l),
                (r[3] = t))
              : (t = r[3]),
            r[4] !== a || r[5] !== t
              ? ((i = (0, s.jsx)(g, { business: a, children: t })), (r[4] = a), (r[5] = t), (r[6] = i))
              : (i = r[6]),
            i
          )
        },
        PV: g,
        gE: v,
      },
    )
  },
  dfl0(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("Uokk"),
      a = i("VsZQ"),
      o = i("fUne"),
      l = i("DcH0"),
      d = i("RNul"),
      c = i("aTDO"),
      u = i("R2Ax"),
      f = i("IIpH")
    function p() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsxs)(s.Fragment, {
              children: [
                (0, s.jsx)(o.L3, {
                  className: "sr-only",
                  children: (0, s.jsx)(r.A, {
                    id: "businessProfiles.savedVerification.loading",
                    defaultMessage: "Loading verification status",
                  }),
                }),
                (0, s.jsx)(d.y, {}),
              ],
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function m(e) {
      let t,
        i,
        r,
        o,
        d,
        c = (0, n.c)(12),
        { onClose: u, preview: m } = e,
        h = (0, a.A)()
      return (
        c[0] !== h
          ? ((t = h.formatMessage({ id: "chatgpt.localBusiness.claim.backToChat", defaultMessage: "Back to ChatGPT" })),
            (c[0] = h),
            (c[1] = t))
          : (t = c[1]),
        c[2] !== m
          ? ((i =
              m ??
              (0, s.jsxs)("div", {
                "aria-hidden": "true",
                className: "w-full max-w-sm rounded-3xl bg-surface p-6",
                children: [
                  (0, s.jsx)(l._, { className: "h-5 w-1/2 rounded-md" }),
                  (0, s.jsx)(l._, { className: "mt-4 h-4 w-3/4 rounded-md" }),
                ],
              })),
            (c[2] = m),
            (c[3] = i))
          : (i = c[3]),
        c[4] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, s.jsx)(p, {})), (c[4] = r)) : (r = c[4]),
        c[5] !== u || c[6] !== t || c[7] !== i
          ? ((o = (0, s.jsx)("div", {
              className: "relative h-full overflow-y-auto bg-surface text-base text-default",
              children: (0, s.jsx)(f.YV, {
                backLabel: t,
                onBack: u,
                busy: !1,
                contentFirstOnMobile: !0,
                hidePreviewOnMobile: !0,
                preview: i,
                content: r,
              }),
            })),
            (c[5] = u),
            (c[6] = t),
            (c[7] = i),
            (c[8] = o))
          : (o = c[8]),
        c[9] !== u || c[10] !== o
          ? ((d = (0, s.jsx)(f.dT, { modal: !0, personaActive: !1, closeDisabled: !1, onClose: u, children: o })),
            (c[9] = u),
            (c[10] = o),
            (c[11] = d))
          : (d = c[11]),
        d
      )
    }
    i.d(
      t,
      {},
      {
        nO: function (e) {
          let t,
            i,
            r = (0, n.c)(6),
            { profileId: a, entryRequest: o, publicEntryBusiness: l, onClose: d } = e
          return o && o.business_profile_id === a && (0, u.Q)(o)
            ? (r[0] !== o || r[1] !== l
                ? ((t = l && (0, s.jsx)(c.MK, { business: l, verified: "dispute" === o.kind })),
                  (r[0] = o),
                  (r[1] = l),
                  (r[2] = t))
                : (t = r[2]),
              r[3] !== d || r[4] !== t
                ? ((i = (0, s.jsx)(m, { preview: t, onClose: d })), (r[3] = d), (r[4] = t), (r[5] = i))
                : (i = r[5]),
              i)
            : null
        },
        p2: p,
        xz: m,
      },
    )
  },
  R2Ax(e, t, i) {
    i.d(
      t,
      {},
      {
        Q: function (e) {
          return e?.verification_workflow_id != null && !e.shopify_verification
        },
      },
    )
  },
  WsQn(e, t, i) {
    let s = (0, i("AApV").createContext)(void 0)
    i.d(t, {}, { W: s })
  },
  IIpH(e, t, i) {
    i.d(t, { Mt: () => y, dT: () => g, YV: () => v, kB: () => b })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("QS9J"),
      a = i("RHhg")
    let o = (0, i("xvF4").a)({
      name: "chevron-left-md-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 7.957275, y: 5.25, width: 7.292725, height: 13.5 },
        visualBounds: { x: 7.957275, y: 5.25, width: 7.292725, height: 13.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 7.957275, y: 5.25, width: 7.292725, height: 13.5 },
        center: { x: 11.603638, y: 12 },
        insets: { top: 5.25, right: 8.75, bottom: 5.25, left: 7.957275 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 11.603638, y: 12 }, foreground: { x: 11.603638, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M15.0375 17.475c0.28125 0.28125 0.28125 0.76875 0 1.05-0.3 0.3-0.76875 0.3-1.06875 0l-5.64375-5.64375c-0.4875-0.4875-0.4875-1.275 0-1.7625l5.64375-5.64375c0.3-0.3 0.76875-0.3 1.06875 0 0.28125 0.28125 0.28125 0.76875 0 1.05l-5.475 5.475 5.475 5.475z" fill="currentColor"/>',
      ],
    })
    var l = i("nucZ"),
      d = i("Uokk"),
      c = i("ygO2"),
      u = i("fUne"),
      f = i("HOLv"),
      p = i("bVeK"),
      m = i("T1PX"),
      h = i("f5qf")
    function g(e) {
      let t,
        i,
        r,
        a = (0, n.c)(12),
        { children: o, modal: l, personaActive: d, closeDisabled: c, onClose: f, contentProps: p } = e,
        m = !d,
        g = !!d || void 0
      return (
        a[0] !== p || a[1] !== m || a[2] !== g
          ? ((t = { ...p, "aria-describedby": void 0, "aria-modal": m, inert: g, onInteractOutside: _ }),
            (a[0] = p),
            (a[1] = m),
            (a[2] = g),
            (a[3] = t))
          : (t = a[3]),
        a[4] !== c || a[5] !== f
          ? ((i = (e) => {
              e || c || f()
            }),
            (a[4] = c),
            (a[5] = f),
            (a[6] = i))
          : (i = a[6]),
        a[7] !== o || a[8] !== l || a[9] !== t || a[10] !== i
          ? ((r = (0, s.jsx)(u.lG, {
              open: !0,
              modal: l,
              unstyledContent: !0,
              contentClassName: h.A.verificationDialog,
              viewportSized: !0,
              showDialogClose: !1,
              contentProps: t,
              onOpenChange: i,
              children: o,
            })),
            (a[7] = o),
            (a[8] = l),
            (a[9] = t),
            (a[10] = i),
            (a[11] = r))
          : (r = a[11]),
        r
      )
    }
    function _(e) {
      return e.preventDefault()
    }
    function v(e) {
      let t,
        i,
        r,
        a,
        o,
        l,
        d,
        u,
        f = (0, n.c)(31),
        {
          backButtonRef: m,
          showBackLabel: h,
          backLabel: g,
          onBack: _,
          busy: v,
          preview: b,
          previewLabel: x,
          content: w,
          contentFirstOnMobile: j,
          mobileConfirmation: k,
          hidePreviewOnMobile: A,
        } = e,
        P = void 0 !== j && j,
        S = void 0 !== k && k,
        I = void 0 === A ? S : A,
        M = null == x ? "div" : "aside",
        C = `flex items-center justify-center bg-surface-tertiary px-6 py-20 md:order-2 md:px-12 ${I ? "max-md:hidden" : ""}`
      f[0] !== M || f[1] !== b || f[2] !== x || f[3] !== C
        ? ((t = (0, s.jsx)(M, { className: C, "aria-label": x, children: b }, "preview")),
          (f[0] = M),
          (f[1] = b),
          (f[2] = x),
          (f[3] = C),
          (f[4] = t))
        : (t = f[4])
      let T = t,
        E = `flex items-center justify-center px-6 py-12 md:order-1 md:px-12 lg:px-20 ${S ? "max-md:pt-20 max-md:pb-6" : ""}`
      f[5] !== w || f[6] !== E
        ? ((i = (0, s.jsx)("div", { className: E, children: w }, "content")), (f[5] = w), (f[6] = E), (f[7] = i))
        : (i = f[7])
      let N = i
      f[8] !== g || f[9] !== S || f[10] !== _
        ? ((r =
            S &&
            (0, s.jsx)(c.$, {
              size: "iconCircle",
              color: "secondary",
              className: "size-11 rounded-full bg-surface/80 md:hidden",
              "aria-label": g,
              onClick: _,
              children: (0, s.jsx)(p.pgK, {}),
            })),
          (f[8] = g),
          (f[9] = S),
          (f[10] = _),
          (f[11] = r))
        : (r = f[11])
      let D = `text-sm leading-5 font-normal ${S ? "max-md:hidden" : ""}`,
        q = void 0 !== h && h ? g : void 0
      return (
        f[12] !== q
          ? ((a = (0, s.jsx)(y, { variant: "createOrClaim", label: q })), (f[12] = q), (f[13] = a))
          : (a = f[13]),
        f[14] !== m || f[15] !== g || f[16] !== v || f[17] !== _ || f[18] !== D || f[19] !== a
          ? ((o = (0, s.jsx)(c.$, {
              ref: m,
              type: "button",
              size: "inline",
              className: D,
              color: "ghostActive",
              disabled: v,
              onClick: _,
              "aria-label": g,
              children: a,
            })),
            (f[14] = m),
            (f[15] = g),
            (f[16] = v),
            (f[17] = _),
            (f[18] = D),
            (f[19] = a),
            (f[20] = o))
          : (o = f[20]),
        f[21] !== o || f[22] !== r
          ? ((l = (0, s.jsxs)("div", { className: "absolute start-6 top-6 z-10", children: [r, o] })),
            (f[21] = o),
            (f[22] = r),
            (f[23] = l))
          : (l = f[23]),
        f[24] !== P || f[25] !== N || f[26] !== T
          ? ((d = (0, s.jsx)("div", {
              className: "grid min-h-full grid-cols-1 md:grid-cols-2",
              children: P ? [N, T] : [T, N],
            })),
            (f[24] = P),
            (f[25] = N),
            (f[26] = T),
            (f[27] = d))
          : (d = f[27]),
        f[28] !== l || f[29] !== d
          ? ((u = (0, s.jsxs)(s.Fragment, { children: [l, d] })), (f[28] = l), (f[29] = d), (f[30] = u))
          : (u = f[30]),
        u
      )
    }
    function y(e) {
      let t,
        i,
        r,
        l = (0, n.c)(8),
        { variant: c, label: u } = e,
        p = "createEntry" === c ? o : a.Y
      return (
        l[0] !== p
          ? ((t = (0, s.jsx)(f.I, { asset: p, className: "shrink-0 rtl:rotate-180" })), (l[0] = p), (l[1] = t))
          : (t = l[1]),
        l[2] !== u || l[3] !== c
          ? ((i =
              u ??
              ("edit" === c
                ? (0, s.jsx)(d.A, { id: "businessProfiles.editor.back", defaultMessage: "Back" })
                : (0, s.jsx)(d.A, { id: "chatgpt.localBusiness.claim.chatgpt", defaultMessage: "ChatGPT" }))),
            (l[2] = u),
            (l[3] = c),
            (l[4] = i))
          : (i = l[4]),
        l[5] !== t || l[6] !== i
          ? ((r = (0, s.jsxs)("span", { className: "inline-flex items-center gap-1", children: [t, i] })),
            (l[5] = t),
            (l[6] = i),
            (l[7] = r))
          : (r = l[7]),
        r
      )
    }
    function b(e) {
      let t,
        i,
        a = (0, n.c)(9),
        { className: o, order: d, children: c } = e
      if ((0, m.I)()) {
        let e
        return (
          a[0] !== c || a[1] !== o
            ? ((e = (0, s.jsx)("div", { className: o, children: c })), (a[0] = c), (a[1] = o), (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      return (
        a[3] !== d ? ((t = (0, r.Y)(d)), (a[3] = d), (a[4] = t)) : (t = a[4]),
        a[5] !== c || a[6] !== o || a[7] !== t
          ? ((i = (0, s.jsx)(l.P.div, { className: o, ...t, children: c })),
            (a[5] = c),
            (a[6] = o),
            (a[7] = t),
            (a[8] = i))
          : (i = a[8]),
        i
      )
    }
  },
  xtkq(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("fo2r"),
      a = i("AApV"),
      o = i("Q2Qp"),
      l = i("tSEg"),
      d = i("JCJj"),
      c = i("DV3c")
    function u(e) {
      return null != e
    }
    i.d(
      t,
      {},
      {
        R: function (e) {
          let t,
            i,
            f,
            p = (0, n.c)(7),
            { getContentKey: m, openingPanel: h } = e,
            g = (0, r.gh)(l.GD),
            _ = (0, r.Ul)(d.$n) ?? h,
            v = (0, a.useContext)(o.Hi)
          return (
            p[0] !== g
              ? ((t = () => (
                  g.set(d.hc, !0),
                  () => {
                    ;(g.set(d.hc, !1), (0, d.$H)(g))
                  }
                )),
                (i = [g]),
                (p[0] = g),
                (p[1] = t),
                (p[2] = i))
              : ((t = p[1]), (i = p[2])),
            (0, a.useLayoutEffect)(t, i),
            p[3] !== m || p[4] !== v || p[5] !== _
              ? ((f =
                  null == _
                    ? null
                    : (0, s.jsx)(s.Fragment, {
                        children: [...(0, d.V1)(_), _.overlay]
                          .filter(u)
                          .map((e) =>
                            (0, s.jsx)(
                              c.x.Root,
                              {
                                animateOnMount: e.animateOnMount ?? !0,
                                fillHeight: !0,
                                fullWidth: e.isFullWidth,
                                fullWidthTransition: e.fullWidthTransition,
                                isPIPObstacle: !1,
                                portalContainer: v,
                                reserveToolbarSpace: e.reserveToolbarSpace ?? !0,
                                shouldHideInlineImmediately: e !== _ && e !== _.overlay,
                                shouldShow: !0,
                                width: e.width ?? 420,
                                children: (0, s.jsx)(c.x.Content, {
                                  className: "h-full",
                                  "aria-label": e.label,
                                  role: "complementary",
                                  scrollable: !1,
                                  children: e.content,
                                }),
                              },
                              m?.(e.content) ?? e.renderKey,
                            ),
                          ),
                      })),
                (p[3] = m),
                (p[4] = v),
                (p[5] = _),
                (p[6] = f))
              : (f = p[6]),
            f
          )
        },
      },
    )
  },
  j4oR(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("RHhg"),
      a = i("on57"),
      o = i("VsZQ"),
      l = i("ygO2"),
      d = i("psL3"),
      c = i("HOLv"),
      u = i("bVeK")
    function f(e) {
      e?.focus({ preventScroll: !0 })
    }
    i.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            i,
            p,
            m,
            h,
            g,
            _,
            v,
            y,
            b,
            x,
            w,
            j,
            k = (0, n.c)(47),
            {
              actions: A,
              leadingAction: P,
              title: S,
              isTransparent: I,
              border: M,
              onBack: C,
              onClose: T,
              closeLabel: E,
              autoFocusClose: N,
              financeDetail: D,
            } = e,
            q = void 0 !== N && N,
            F = void 0 !== D && D,
            R = (0, o.A)(),
            O = I && !F && "bg-surface/80 backdrop-blur"
          k[0] !== O
            ? ((t = (0, a.A)("pointer-events-auto flex shrink-0 items-center rounded-xl select-none", O)),
              (k[0] = O),
              (k[1] = t))
            : (t = k[1])
          let U = t,
            z = F ? "min-h-[68px] items-start px-4" : "h-14 items-center px-3",
            L = I ? "pointer-events-none bg-transparent" : "pointer-events-auto bg-surface",
            B =
              !I &&
              "visible" === (void 0 === M ? "visible" : M) &&
              "after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:border-b after:border-default"
          k[2] !== z || k[3] !== L || k[4] !== B
            ? ((i = (0, a.A)("group/entity-header relative flex w-full shrink-0 gap-2.5 py-2", z, L, B)),
              (k[2] = z),
              (k[3] = L),
              (k[4] = B),
              (k[5] = i))
            : (i = k[5])
          let W = F && "h-9 ps-2"
          ;(k[6] !== W
            ? ((p = (0, a.A)("flex min-w-0 flex-1 items-center select-text", W)), (k[6] = W), (k[7] = p))
            : (p = k[7]),
            k[8] !== U || k[9] !== R || k[10] !== C
              ? ((m =
                  null != C &&
                  (0, s.jsx)("div", {
                    className: U,
                    children: (0, s.jsx)(l.$, {
                      "aria-label": R.formatMessage({ id: "entity.sidebar.back", defaultMessage: "Back" }),
                      color: "ghostActive",
                      size: "entityHeader",
                      onClick: C,
                      children: (0, s.jsx)(c.I, { asset: r.Y, className: "rtl:rotate-180" }),
                    }),
                  })),
                (k[8] = U),
                (k[9] = R),
                (k[10] = C),
                (k[11] = m))
              : (m = k[11]),
            k[12] !== U || k[13] !== P
              ? ((h = null != P ? (0, s.jsx)("div", { className: U, children: P }) : null),
                (k[12] = U),
                (k[13] = P),
                (k[14] = h))
              : (h = k[14]))
          let G = I ? null : S
          k[15] !== p || k[16] !== m || k[17] !== h || k[18] !== G
            ? ((g = (0, s.jsxs)("div", { className: p, children: [m, h, G] })),
              (k[15] = p),
              (k[16] = m),
              (k[17] = h),
              (k[18] = G),
              (k[19] = g))
            : (g = k[19])
          let K = I && "gap-3"
          return (
            k[20] !== K
              ? ((_ = (0, a.A)("pointer-events-auto flex shrink-0 items-center", K)), (k[20] = K), (k[21] = _))
              : (_ = k[21]),
            k[22] !== U || k[23] !== A || k[24] !== I
              ? ((v = (0, s.jsx)(d.e, { className: U, joined: I, children: A })),
                (k[22] = U),
                (k[23] = A),
                (k[24] = I),
                (k[25] = v))
              : (v = k[25]),
            k[26] !== I || k[27] !== T
              ? ((y =
                  I || null == T
                    ? null
                    : (0, s.jsx)("div", {
                        "aria-hidden": "true",
                        className: "flex w-3 shrink-0 justify-center",
                        children: (0, s.jsx)("div", { className: "h-5 w-px bg-border" }),
                      })),
                (k[26] = I),
                (k[27] = T),
                (k[28] = y))
              : (y = k[28]),
            k[29] !== v || k[30] !== y
              ? ((b = (0, s.jsxs)("div", {
                  className: "flex shrink-0 items-center not-has-[button]:hidden",
                  children: [v, y],
                })),
                (k[29] = v),
                (k[30] = y),
                (k[31] = b))
              : (b = k[31]),
            k[32] !== U || k[33] !== q || k[34] !== E || k[35] !== R || k[36] !== T
              ? ((x =
                  null != T
                    ? (0, s.jsx)("div", {
                        className: U,
                        children: (0, s.jsx)(l.$, {
                          ref: q ? f : void 0,
                          "aria-label":
                            E ?? R.formatMessage({ id: "chatgpt.entitySheet.close", defaultMessage: "Close details" }),
                          color: "ghostActive",
                          onClick: T,
                          size: "entityHeader",
                          children: (0, s.jsx)(u.pgK, {}),
                        }),
                      })
                    : null),
                (k[32] = U),
                (k[33] = q),
                (k[34] = E),
                (k[35] = R),
                (k[36] = T),
                (k[37] = x))
              : (x = k[37]),
            k[38] !== _ || k[39] !== b || k[40] !== x
              ? ((w = (0, s.jsxs)("div", { className: _, children: [b, x] })),
                (k[38] = _),
                (k[39] = b),
                (k[40] = x),
                (k[41] = w))
              : (w = k[41]),
            k[42] !== I || k[43] !== g || k[44] !== w || k[45] !== i
              ? ((j = (0, s.jsxs)("header", { className: i, "data-transparent": I, children: [g, w] })),
                (k[42] = I),
                (k[43] = g),
                (k[44] = w),
                (k[45] = i),
                (k[46] = j))
              : (j = k[46]),
            j
          )
        },
      },
    )
  },
  IDHB(e, t, i) {
    var s = i("ASxG"),
      n = i("Kktf")
    let r = s.Ikc({
      branching_from_conversation_id: s.YjP().min(1),
      branching_from_conversation_owner: s.YjP().nullish(),
    })
    i.d(
      t,
      {},
      {
        i: function (e, t, i) {
          let s
          if (
            null == t ||
            ("sandbox" !== i.type && "download-url" !== i.type) ||
            null == i.messageId ||
            null == i.sandboxPath ||
            null != i.sandboxSource
          )
            return i
          let a = e.get(n.N4, t)
          if (a?.kind === "conversation" || a?.kind === "post") return i
          let o = e.get(n.zn, t)
          if (a?.kind === "project")
            return { ...i, sandboxSource: { conversationId: a.id, gizmoId: o, ownerUserId: a.ownerUserId } }
          let l = e.get(n.Jv, t),
            d = e.get(n.Od, t),
            c = new Set()
          for (; null != d && !c.has(d);) {
            let e = l?.[d]
            if (null == e) break
            c.add(d)
            let t = r.safeParse(e.message?.metadata)
            if (
              (t.success &&
                (s = {
                  conversationId: t.data.branching_from_conversation_id,
                  gizmoId: o,
                  ownerUserId: t.data.branching_from_conversation_owner,
                }),
              e.id === i.messageId || e.message?.id === i.messageId)
            )
              return null == s ? i : { ...i, sandboxSource: s }
            d = e.parent ?? null
          }
          return i
        },
      },
    )
  },
  TJEh(e, t, i) {
    var s = i("KUdL"),
      n = i.n(s),
      r = i("fDDa"),
      a = i("whGw"),
      o = i("ASxG"),
      l = i("OMIV")
    let d = new Set(["local_business", "restaurant", "hotel", "point_of_interest"]),
      c = new Set(["local_business", "restaurant", "hotel"]),
      u = o.YjP().nullable().optional(),
      f = o
        .Ikc({ launcherPayload: o.g1P(o.YjP(), o.L5J()).nullable().optional(), provider_reservation_url: u })
        .loose(),
      p = o
        .Ikc({
          address: u,
          categories: o.YOg(o.YjP()).nullable().optional(),
          id: o.YjP().min(1),
          entity_lookup_id: u,
          entity_key: u,
          hours: o
            .YOg(o.Ikc({ day: o.aig(), start: o.YjP(), end: o.YjP() }).loose())
            .nullable()
            .optional()
            .catch(void 0),
          image_url: u,
          image_urls: o.YOg(o.YjP()).nullable().optional(),
          is_closed_permanently: o.zMY().nullable().optional(),
          is_open: o.zMY().nullable().optional(),
          latitude: o.aig().nullable().optional(),
          local_day: o.aig().nullable().optional(),
          longitude: o.aig().nullable().optional(),
          name: o.YjP().trim().min(1),
          next_open_hour: o.Ikc({ day: o.aig(), end: o.YjP(), start: o.YjP() }).loose().nullable().optional(),
          phone: u,
          price_str: u,
          profile_id: u.catch(void 0),
          provider: u,
          provider_images: o
            .YOg(o.Ikc({ label: u, original_url: u, large_url: u, medium_url: u, url: u }).loose())
            .nullable()
            .optional(),
          provider_logo_dark_url: u,
          provider_logo_dark_url_short: u,
          provider_logo_url: u,
          provider_logo_url_short: u,
          provider_url: u,
          rating: o.aig().nullable().optional(),
          reconciled_thumbnails: o
            .YOg(o.Ikc({ image_url: u, obfuscated_provider: u }).loose())
            .nullable()
            .optional(),
          reservation_providers: o.YOg(f).nullable().optional(),
          review_count: o.aig().nullable().optional(),
          selected_images: o
            .YOg(o.Ikc({ image_url: u }).loose())
            .nullable()
            .optional()
            .catch(void 0),
          service_providers: o.YOg(a.Rr).nullable().optional(),
          website_url: u,
        })
        .loose()
    function m(e) {
      let t = new Set()
      return (e ?? []).filter((e) => {
        let i = e.launcherPayload?.appUri
        if ("request_a_quote" !== e.action_type || "string" != typeof i || 0 === i.trim().length) return !1
        let s = e.provider?.trim().toLowerCase() || i.trim()
        return !t.has(s) && (t.add(s), !0)
      })
    }
    let h = p.omit({ id: !0 }),
      g = h.pick({ reconciled_thumbnails: !0, image_urls: !0, image_url: !0 })
    function _(e) {
      if ("entity_metadata" !== e.type || "string" != typeof e.entity_type || !c.has(e.entity_type)) return null
      let t = p.safeParse(e.entity_data)
      return t.success ? t.data : null
    }
    function v(e, t, i) {
      return void 0 === e
        ? t?.length
          ? t
          : e
        : t?.length && null != e
          ? e.map((e) => {
              if (void 0 !== e.launcherPayload) return e
              let s = t.find((t) => i(e, t))
              return s?.launcherPayload ? { ...e, launcherPayload: s.launcherPayload } : e
            })
          : e
    }
    function y(e, t, i) {
      let s = (e) => {
        let t = x(e)
        return "claim" !== i || t?.startsWith("https://") ? t : null
      }
      for (let [e, n] of t?.entries() ?? [])
        if ("image_group" === n.type && ("full_width" === n.layout || ("claim" === i && 0 === n.start_idx)))
          for (let t of (0, a.Vp)(n, e)) {
            if ("claim" === i && t.thumbnailOnly) continue
            let e = s(t.src)
            if (null != e) return e
          }
      var r = e,
        o = s
      let l = { outside: 0, interior: 1, food: 2, drink: 2 }
      for (let e of n()(r?.provider_images, (e) => (e.label ? (Object.hasOwn(l, e.label) ? l[e.label] : 4) : 3)))
        for (let t of [e.original_url, e.large_url, e.medium_url, e.url]) {
          let e = o(t)
          if (null != e) return e
        }
      return null
    }
    function b(e) {
      let t = e.reconciled_thumbnails
      return (
        t?.find((e) => e.image_url && "image-places" === e.obfuscated_provider)?.image_url ??
        t?.find((e) => e.image_url && "image-places" !== e.obfuscated_provider && "yelp-feed" !== e.obfuscated_provider)
          ?.image_url ??
        e.image_urls?.find((e) => e.length > 0) ??
        t?.find((e) => e.image_url && "yelp-feed" === e.obfuscated_provider)?.image_url ??
        e.image_url ??
        null
      )
    }
    function x(e) {
      let t = e?.trim()
      return t && (0, r.q$)(t) ? t : null
    }
    function w(e) {
      return null != e && d.has(e)
    }
    i.d(
      t,
      {},
      {
        De: g,
        HW: function (e, t) {
          return (
            y(e, t, "claim") ??
            e?.selected_images?.find((e) => e.image_url?.startsWith("https://"))?.image_url ??
            e?.reconciled_thumbnails?.find(
              (e) => "image-places" === e.obfuscated_provider && e.image_url?.startsWith("https://"),
            )?.image_url ??
            void 0
          )
        },
        I8: function (e) {
          let t = e.address?.trim(),
            i = null
          if (
            (t
              ? (i = `${e.name}, ${t}`)
              : null != e.latitude && null != e.longitude && (i = `${String(e.latitude)},${String(e.longitude)}`),
            null == i)
          )
            return null
          let s = new URL("https://www.google.com/maps/dir/")
          return (
            (s.search = new URLSearchParams({ api: "1", destination: i, utm_source: "chatgpt.com" })
              .toString()
              .replaceAll("%7E", "~")
              .replaceAll("*", "%2A")),
            s.toString()
          )
        },
        KL: b,
        PN: w,
        Pz: function (e, t) {
          return y(e, t, "hero") ?? x(b(e))
        },
        Q3: function (e, t) {
          let i = _(e)
          if (
            !i ||
            (t.entity_lookup_id && i.entity_lookup_id
              ? t.entity_lookup_id !== i.entity_lookup_id
              : t.entity_key && i.entity_key
                ? t.entity_key !== i.entity_key
                : t !== i &&
                  ("string" != typeof t.id || !(t.id.length > 0) || t.id !== i.id || t.provider !== i.provider))
          )
            return e
          let s = v(
              i.reservation_providers,
              t.reservation_providers?.filter((e) => null != e.launcherPayload || !!e.provider_reservation_url?.trim()),
              (e, t) =>
                !!e.provider &&
                e.provider === t.provider &&
                "string" == typeof e.provider_restaurant_id &&
                "" !== e.provider_restaurant_id &&
                e.provider_restaurant_id === t.provider_restaurant_id,
            ),
            n = v(
              i.service_providers,
              m(t.service_providers),
              (e, t) =>
                !!e.provider &&
                e.provider === t.provider &&
                e.action_type === t.action_type &&
                !!e.provider_business_id &&
                e.provider_business_id === t.provider_business_id,
            )
          return {
            ...e,
            entity_data: {
              ...i,
              ...(s !== i.reservation_providers && { reservation_providers: s }),
              ...(n !== i.service_providers && { service_providers: n }),
            },
          }
        },
        aR: p,
        bU: function (e, t) {
          if ("done" !== e.status || !w(t)) return null
          let i = p.safeParse(e.entity_data)
          return i.success ? i.data : null
        },
        e8: m,
        ng: function (e, t, i) {
          if (null == t || !w(i)) return !1
          if (t.reservation_providers?.some((e) => null != e.launcherPayload) || m(t.service_providers).length > 0)
            return !0
          let s = e.get(l.M9)
          return (
            s?.checkGate("183193904") === !0 ||
            s?.getLayer("4107938382").get("enable-instant-local-business-sidebar", !1) === !0
          )
        },
        q8: h,
        y6: function (e) {
          let t = e.reservation_providers ?? []
          return t.some((e) => null != e.launcherPayload)
            ? null
            : (t.map((e) => e.provider_reservation_url?.trim()).find((e) => null != e && e.length > 0) ?? null)
        },
        zH: _,
      },
    )
  },
  brfW(e, t, i) {
    var s = i("ASxG")
    class n extends Error {
      connectorId
      authType
      reauthLinkId
      requestedScopes
      authReason
      retryable = !1
      constructor(e, t, i, s, n, r) {
        ;(super(i || "Connect this app before opening it"),
          (this.connectorId = e),
          (this.authType = t),
          (this.reauthLinkId = s),
          (this.requestedScopes = n),
          (this.authReason = r))
      }
    }
    let r = s.Ikc({
      isError: s.euz(!0),
      _meta: s.Ikc({
        _codex_apps: s.Ikc({
          connector_auth_failure: s.Ikc({
            is_auth_failure: s.euz(!0),
            connector_id: s.YjP().min(1),
            link_id: s.YjP().min(1),
            auth_reason: s.k5n(["missing_link", "oauth_upgrade_required", "reauthentication_required"]).optional(),
            requested_scopes: s.YOg(s.YjP()).optional(),
            connection_consent: s.ZmZ().optional(),
          }),
        }),
      }),
    })
    function a(e, t) {
      let i = r.safeParse(e).data?._meta._codex_apps.connector_auth_failure
      return "input_required" !== e.resultType && i?.connector_id === t.connectorId && i.link_id === t.targetId
        ? i
        : void 0
    }
    i.d(
      t,
      {},
      {
        WV: a,
        ef: n,
        iY: function (e, t) {
          let i = a(e, t)
          if (null != i) return new n(i.connector_id, "OAUTH", void 0, i.link_id, i.requested_scopes, i.auth_reason)
        },
      },
    )
  },
  sDcm(e, t, i) {
    var s = i("kSHG"),
      n = i("meUz"),
      r = i("ASxG"),
      a = i("sS8e"),
      o = i("xSzB"),
      l = i("brfW")
    i.d(
      t,
      {},
      {
        G: async function (
          e,
          {
            request: t,
            target: d,
            conversationId: c,
            attribution: u,
            signal: f,
            assertRequestCurrent: p,
            sendRequest: m,
            recipientThreadId: h,
            getInteractionSignal: g,
            allowHostFilePicker: _ = !1,
          },
        ) {
          let v,
            y,
            b = d.connectorId,
            x = !1
          for (let w = 0; w < 32; w++) {
            p()
            let j = await m({
                method: t.method,
                params: {
                  ...t.params,
                  _meta: {
                    ...t.params?._meta,
                    "io.modelcontextprotocol/protocolVersion": "2026-07-28",
                    "io.modelcontextprotocol/clientCapabilities": {
                      elicitation: { form: {} },
                      extensions: { "openai/elicitation": { form: {} }, [n.JXP]: (0, n.ESg)({ isDilEnabled: !1 }) },
                    },
                  },
                  requestState: v,
                  inputResponses: y,
                },
              }),
              k = s.Jh.parse((0, o.lP)(j, { preserveStructuredContentNull: !0 }))
            null != k._meta &&
              (delete k._meta["openai/connector_auth"],
              "input_required" === k.resultType &&
                (delete k._meta["openai/http_status"], delete k._meta["openai/tool_error_kind"]))
            let A = (0, l.WV)(k, d)
            if (
              (null != A &&
                (k._meta = {
                  ...k._meta,
                  "openai/tool_error_kind": "connector_auth_required",
                  "openai/connector_auth": {
                    connector_id: A.connector_id,
                    link_id: A.link_id,
                    auth_reason: A.auth_reason,
                    requested_scopes: A.requested_scopes,
                  },
                }),
              "input_required" !== k.resultType)
            )
              return k
            if (31 === w) break
            let P = Object.entries(r.g1P(r.YjP(), r.Pq9()).nullish().parse(k.inputRequests) ?? {})
            if (null == k.requestState && 0 === P.length)
              throw (0, a.zF)("Empty MCP input request", s.O4.InvalidRequest)
            0 === P.length &&
              (await (async function (e) {
                e.throwIfAborted()
                let t = (0, n.udX)(),
                  i = setTimeout(() => t.resolve(void 0), 1e3)
                try {
                  await (0, n._qC)(t.promise, e)
                } finally {
                  clearTimeout(i)
                }
              })(f))
            let { presentEcosystemMcpElicitation: S } = await Promise.all([i.e(183046), i.e(901950)]).then(() =>
                i("lHph"),
              ),
              I = new Map()
            for (let [i, s] of P) {
              p()
              let n = { action: "cancel" }
              if (!x)
                for (;;) {
                  let r = await g?.()
                  try {
                    n = await S(e, {
                      input: s,
                      id: i,
                      conversationId: c,
                      recipientThreadId: h,
                      serverName: b,
                      allowHostFilePicker: _ && "tools/call" === t.method,
                      attribution: { ...u, connectorId: b },
                      signal: null == r ? f : AbortSignal.any([f, r]),
                    })
                    break
                  } catch (e) {
                    if ((f.throwIfAborted(), r?.aborted !== !0)) throw e
                  }
                }
              ;((x = x || "cancel" === n.action), I.set(i, n))
            }
            ;((v = r.YjP().nullish().parse(k.requestState)), (y = Object.fromEntries(I)))
          }
          throw (0, a.zF)("MCP tool exceeded the continuation limit", s.O4.RequestTimeout)
        },
      },
    )
  },
  jqSg(e, t, i) {
    let s = (0, i("H5Qk").zR)({ id: "composer.placeholder.working", defaultMessage: "Working\u2026" })
    function n(e, t, { isFollowUp: i = !1, workspaceAgentName: s } = {}) {
      switch (t) {
        case "chat":
          if (null != s)
            return e.formatMessage(
              { id: "workspaceAgents.detail.composerPlaceholder", defaultMessage: "Ask {agentName}" },
              { agentName: s },
            )
          return e.formatMessage({ id: "chatgptConversations.composer.placeholder", defaultMessage: "Ask ChatGPT" })
        case "codex":
          if (i) return e.formatMessage({ id: "composer.placeholder.workWithCodex", defaultMessage: "Work with Codex" })
          return e.formatMessage({ id: "homePage.composer.placeholder.askAnything.v2", defaultMessage: "Do anything" })
        case "work":
          return e.formatMessage({ id: "composer.placeholder.workWithChatGPT", defaultMessage: "Work with ChatGPT" })
      }
    }
    i.d(
      t,
      {},
      {
        Zo: function ({
          intl: e,
          followUpType: t,
          isBackgroundSubagentsPanelVisible: i,
          isCompactFloatingComposer: r = !1,
          isGoalModeActive: a,
          isImageMarkupActive: o = !1,
          isPlanModeActive: l,
          isResponseInProgress: d = !1,
          placeholderText: c,
          productMode: u,
        }) {
          return o
            ? e.formatMessage({ id: "imageMarkup.instructions", defaultMessage: "Add instructions\u2026" })
            : r && d
              ? e.formatMessage(s)
              : a
                ? e.formatMessage({
                    id: "composer.placeholder.goal",
                    defaultMessage: "Describe your goal, define measurable outcomes for best results",
                  })
                : l
                  ? e.formatMessage({
                      id: "composer.placeholder.plan",
                      defaultMessage: "Describe your task to generate a plan...",
                    })
                  : null != c
                    ? c
                    : n(e, u, { isFollowUp: null != t })
        },
        gq: function ({
          intl: e,
          placeholder: t,
          defaultPlaceholder: i,
          integratedVoiceModeActive: r,
          isCompactFloatingComposer: a,
          isStreaming: o,
          composerKind: l,
          isFollowUp: d,
          workspaceAgentName: c,
        }) {
          return null != t
            ? t
            : r
              ? e.formatMessage({ id: "PromptTextarea.integratedVoiceModeTypePlaceholder", defaultMessage: "Type" })
              : a && o
                ? e.formatMessage(s)
                : (i ?? n(e, l, { isFollowUp: d, workspaceAgentName: c }))
        },
        wd: n,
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
  YULJ(e, t, i) {
    var s = i("fo2r"),
      n = i("dbK8"),
      r = i("OWtl"),
      a = i("OMIV")
    let o = (0, s.i1)(r.u, (e, { get: t }) => !(0, n.C)(e) && t(a.JW, "4226282475"))
    i.d(t, {}, { a: o })
  },
  NvK2(e, t, i) {
    i.d(t, {
      Oi: () => s.Oi9,
      $3: () => a,
      rh: () => r,
      mW: () => o,
      R9: () => l,
      P4: () => c,
      Ru: () => u,
      ol: () => d,
    })
    var s = i("meUz")
    i("kpIY")
    var n = i("Nwp9")
    let r = "preferred-non-full-access-agent-mode-by-host-id",
      a = "config-derived-agent-mode-by-host-id",
      o = (0, n.m3)(s.Oi9, {}),
      l = (0, n.m3)(a, {}),
      d = (0, n.m3)(r, {})
    function c(e) {
      return {}
    }
    function u(e, t) {
      return t[e] ?? null
    }
  },
  dMTK(e, t, i) {
    function s(e, t) {
      return (
        (Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) - Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) /
        864e5
      )
    }
    function n(e, t) {
      let i = e.formatRelativeTime(t, "day", { numeric: "auto" })
      return e.locale.startsWith("en") ? i.charAt(0).toUpperCase() + i.slice(1) : i
    }
    i.d(
      t,
      {},
      {
        AR: function (e, t = Date.now()) {
          let i = null,
            s = !1
          return e.map((e) => {
            if (null == e) return ((i = null), (s = !0), null)
            let n = null
            for (let r of e)
              (r.breaksPreviousAdjacency && (i = null),
                null == n &&
                  (function ({ current: e, previous: t, isFirstUserTurn: i, nowMs: s }) {
                    return (
                      !1 !== e.opensExchange &&
                      null != e.sentAtMs &&
                      !!Number.isFinite(e.sentAtMs) &&
                      ((!!i && s - e.sentAtMs > 36e5) ||
                        (t?.role === "assistant" &&
                          null != t.sentAtMs &&
                          Number.isFinite(t.sentAtMs) &&
                          e.sentAtMs - t.sentAtMs > ("user" === e.role ? 36e5 : 6e5)))
                    )
                  })({ current: r, previous: i, isFirstUserTurn: "user" === r.role && !s, nowMs: t }) &&
                  (n = r.sentAtMs),
                (s = s || "user" === r.role),
                (i = r))
            return n
          })
        },
        a7: function (e, t, i) {
          let r = Math.max(s(i, t), 0),
            a = r >= 7
          return {
            date:
              r <= 1
                ? n(e, -r)
                : a
                  ? r <= 365
                    ? e.formatDate(t, { weekday: "short", month: "short", day: "numeric" })
                    : e.formatDate(t, { month: "short", day: "numeric", year: "numeric" })
                  : e.formatDate(t, { weekday: "long" }),
            time: e.formatTime(t, { hour: "numeric", minute: "2-digit" }),
            includeAt: a,
          }
        },
        f$: s,
        gE: n,
        mF: function (e) {
          return new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime()
        },
      },
    )
  },
  fd5U(e, t, i) {
    i.d(t, { o: () => a })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57")
    function a(e) {
      let t,
        i,
        a,
        o,
        l,
        d = (0, n.c)(21),
        { children: c, color: u, borderColor: f, badgeEnabled: p, position: m, variant: h } = e,
        g = void 0 === u ? "bg-accent" : u,
        _ = void 0 === m ? "top-right" : m
      if (!(void 0 === p || p)) {
        let e
        return (d[0] !== c ? ((e = (0, s.jsx)(s.Fragment, { children: c })), (d[0] = c), (d[1] = e)) : (e = d[1]), e)
      }
      let v = "overlap" === (void 0 === h ? "notification" : h),
        y = v && "overlap-eEMnS6"
      ;(d[2] !== y ? ((t = (0, r.A)("relative", y)), (d[2] = y), (d[3] = t)) : (t = d[3]),
        d[4] !== c || d[5] !== v || d[6] !== _
          ? ((i = v
              ? (0, s.jsx)("div", {
                  className: "bottom-right" === _ ? "cutoutBottom-LPQlXk" : "cutoutTop-E5xXfm",
                  children: c,
                })
              : c),
            (d[4] = c),
            (d[5] = v),
            (d[6] = _),
            (d[7] = i))
          : (i = d[7]))
      let b = v ? "border-2" : "size-[7px] translate-x-[2px] border-[1px]",
        x = v && "overlapBadge-n5WFH3"
      return (
        d[8] !== f || d[9] !== g || d[10] !== v || d[11] !== _ || d[12] !== b || d[13] !== x
          ? ((a = (0, r.A)(
              "absolute right-0 rounded-full",
              b,
              x,
              "bottom-right" === _
                ? (0, r.A)("bottom-0", v ? "overlapBottom-zpIcSG" : "translate-y-[2px]")
                : (0, r.A)("top-0", v ? "overlapTop-pWfSWH" : "translate-y-[-2px]"),
              v ? "border-transparent bg-clip-padding" : "border-surface-secondary",
              f,
              g,
            )),
            (d[8] = f),
            (d[9] = g),
            (d[10] = v),
            (d[11] = _),
            (d[12] = b),
            (d[13] = x),
            (d[14] = a))
          : (a = d[14]),
        d[15] !== a ? ((o = (0, s.jsx)("div", { className: a })), (d[15] = a), (d[16] = o)) : (o = d[16]),
        d[17] !== o || d[18] !== t || d[19] !== i
          ? ((l = (0, s.jsxs)("div", { className: t, children: [i, o] })),
            (d[17] = o),
            (d[18] = t),
            (d[19] = i),
            (d[20] = l))
          : (l = d[20]),
        l
      )
    }
  },
  fm7L(e, t, i) {
    i.d(t, { i: () => v })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("O5ge"),
      a = i("tILS"),
      o = i("on57"),
      l = i("AApV"),
      d = i("wD9O"),
      c = i("i7gm"),
      u = i("bVeK"),
      f = i("e2yU"),
      p = i("giDA"),
      m = i("YJkW"),
      h = "accentTheme-yfB7RC"
    let g = "codex:dismiss-tooltips",
      _ = { bottom: 0, height: 0, left: 0, right: 0, top: 0, width: 0, x: 0, y: 0, toJSON: () => ({}) }
    function v(e) {
      let t,
        i = (0, n.c)(5)
      if (e.disabled || null == e.tooltipContent) {
        let t
        return (
          i[0] !== e.children
            ? ((t = (0, s.jsx)(s.Fragment, { children: e.children })), (i[0] = e.children), (i[1] = t))
            : (t = i[1]),
          t
        )
      }
      let r = e.delayDuration ?? 200
      return (
        i[2] !== e || i[3] !== r
          ? ((t = (0, s.jsx)(y, { ...e, delayDuration: r })), (i[2] = e), (i[3] = r), (i[4] = t))
          : (t = i[4]),
        t
      )
    }
    function y({
      children: e,
      delayOpen: t,
      open: i,
      defaultOpen: n,
      disableHoverOpen: r = !1,
      onOpenChange: a,
      onBeforeOpen: d,
      tooltipContent: c,
      shortcut: h,
      sideOffset: _,
      side: v,
      unstyled: I = !1,
      arrowStyle: M = "default",
      align: C = "center",
      alignOffset: T,
      flipAlignment: E = !0,
      flipSide: N = !0,
      disablePadding: D = !1,
      disabled: q,
      forceMount: F = !1,
      triggerAsChild: R = !0,
      cloneCustomTrigger: O = !1,
      triggerRef: U,
      closeOnTriggerClick: z,
      openOnClick: L = !1,
      dialogLabel: B,
      openOnFocusWithin: W = !1,
      closeOnTriggerBlur: G = !0,
      closeOnPointerLeave: K = !0,
      closeOnWindowBlur: Q = !0,
      closeOnInteractOutside: V = !1,
      closeButtonLabel: H,
      onDismiss: Y,
      delayDuration: $,
      getDelayDuration: J,
      selectable: Z = !1,
      scrollable: X = !1,
      interactive: ee,
      keyboardNavigation: et,
      scaleAvailableSizeWithZoom: ei = !1,
      color: es = "default",
      tooltipClassName: en,
      tooltipBodyClassName: er,
      tooltipId: ea,
      tooltipMaxWidth: eo,
      openWhen: el = "always",
      portalContainer: ed,
      positioningElement: ec,
      triggerElement: eu,
      className: ef,
      ref: ep,
      ...em
    }) {
      var eh, eg, e_, ev, ey
      let eb,
        ex = ee ?? (Z || null != H),
        ew = et ?? null != H,
        ej = (0, l.useId)(),
        ek = ea ?? ej,
        [eA, eP] = (0, l.useState)(!0 === n),
        eS = void 0 !== i,
        eI = z ?? !1,
        eM = (0, l.useRef)(eu ?? null),
        eC = (0, l.useRef)(null),
        eT = (0, l.useRef)(v ?? "top"),
        eE = (0, l.useRef)(null),
        eN = (0, l.useRef)(null),
        eD = (0, l.useRef)(!1),
        eq = (0, l.useRef)(null),
        eF = i ?? eA,
        eR = (0, l.useContext)(p.J),
        eO = eR?.retainInteractiveTooltips ? eR.registerOpen : void 0
      ;(0, l.useLayoutEffect)(() => {
        if (eF && ex) return eO?.()
      }, [ex, eF, eO])
      let eU = (0, l.useRef)(eF),
        ez = (0, l.useCallback)(() => {
          ;(eq.current?.(), (eq.current = null))
        }, []),
        eL = (0, l.useCallback)(() => {
          null != eE.current && "u" > typeof window && (window.clearTimeout(eE.current), (eE.current = null))
        }, []),
        eB = (0, l.useCallback)(() => {
          null != eN.current && "u" > typeof window && (window.clearTimeout(eN.current), (eN.current = null))
        }, []),
        eW = (0, l.useCallback)(
          (e) => {
            ;(eU.current === e && (!eS || eF === e)) || (e && d?.() === !1) || ((eU.current = e), eS || eP(e), a?.(e))
          },
          [eS, eF, d, a],
        )
      ;((0, l.useLayoutEffect)(() => {
        ;((eU.current = eF), eL(), eF || (eB(), ez()))
      }, [eB, eL, ez, r, eS, eF]),
        (0, l.useEffect)(
          () => () => {
            ;(eL(), eB(), ez())
          },
          [eB, eL, ez],
        ))
      let eG = (e) => {
          if ((eB(), ez(), !eF && !eU.current)) {
            if (null != eE.current) {
              if (0 !== e) return
              eL()
            }
            if (A(eM.current, el)) {
              if (0 === e || "u" < typeof window) return void eW(!0)
              eE.current = window.setTimeout(() => {
                ;((eE.current = null), A(eM.current, el) && eW(!0))
              }, e)
            }
          }
        },
        eK = (0, l.useCallback)(() => {
          ;(eL(), eB(), ez(), eW(!1))
        }, [eB, eL, ez, eW]),
        eQ = (0, l.useEffectEvent)(eK)
      ;((0, l.useEffect)(() => {
        let e = eM.current?.ownerDocument.defaultView
        if (null == e) return
        let t = !0,
          i = () => eQ(),
          s = () => {
            Q && eQ()
          },
          n = (e) => {
            "Escape" !== e.key ||
              (e.target instanceof Element && e.target.closest("[data-tooltip-keyboard-navigation]")) ||
              queueMicrotask(() => {
                t && eQ()
              })
          }
        return (
          e.addEventListener(g, i),
          e.addEventListener("blur", s),
          e.addEventListener("keydown", n, !0),
          () => {
            ;((t = !1),
              e.removeEventListener(g, i),
              e.removeEventListener("blur", s),
              e.removeEventListener("keydown", n, !0))
          }
        )
      }, [Q, eu]),
        (0, l.useEffect)(() => {
          if (!eF || !V) return
          let e = eM.current?.ownerDocument
          if (null == e) return
          let t = (e) => {
            j(eM.current, e.target) || j(eC.current, e.target) || eK()
          }
          return (
            e.addEventListener("pointerdown", t, !0),
            e.addEventListener("click", t, !0),
            e.addEventListener("focusin", t, !0),
            () => {
              ;(e.removeEventListener("pointerdown", t, !0),
                e.removeEventListener("click", t, !0),
                e.removeEventListener("focusin", t, !0))
            }
          )
        }, [V, eK, eF]))
      let eV = () => {
          ;(eB(), ez())
        },
        eH = () => {
          let e = eC.current
          if (ew && ex && e?.contains(e.ownerDocument.activeElement)) return
          let t = Z ? e?.ownerDocument.getSelection() : null
          ;(t?.isCollapsed === !1 && (e?.contains(t.anchorNode) || e?.contains(t.focusNode))) || eK()
        },
        eY = (e, t = "content") => {
          if ((eL(), eB(), ez(), "u" < typeof window)) return void eK()
          let i = (e) => {
              ;(eB(),
                (eN.current = window.setTimeout(() => {
                  eN.current = null
                  let t = eM.current,
                    i = eC.current,
                    s = t?.ownerDocument,
                    n = null != s && "function" == typeof s.elementFromPoint ? s.elementFromPoint(e.x, e.y) : null
                  if (t?.contains(n) === !0 || i?.contains(n) === !0) {
                    null == eq.current && eV()
                    return
                  }
                  eH()
                }, 100)))
            },
            s = eC.current,
            n = eM.current,
            r = { x: e.clientX, y: e.clientY }
          if (null == s || null == n) return void i(r)
          let a = "reference" === t,
            o = (0, m.A)({
              destinationElement: a ? n : s,
              destinationSide: a ? x(eT.current) : eT.current,
              onEnterDestination: eV,
              onMoveInsideTriangle: i,
              onMoveOutsideTriangle: eH,
              pointer: r,
              sourceElement: a ? s : n,
            })
          ;(null != o && (eq.current = o), i(r))
        },
        e$ = (e) => {
          if (r || !j(eM.current, e.target) || (eI && eD.current) || "touch" === e.pointerType) return
          let i = $ ?? 0
          ;(t && (i = 250), eG((i = J?.(e, i) ?? i)))
        },
        eJ = (e) => {
          let t
          if (!ew) {
            "Escape" === e.key && eK()
            return
          }
          if (e.defaultPrevented) return
          let i = eC.current,
            s = eM.current,
            n = null == s || s.tabIndex >= 0 ? s : w(s)[0],
            r = j(i, e.target)
          if ("Escape" === e.key) {
            ;(ex &&
              r &&
              j(i, i?.ownerDocument.activeElement ?? null) &&
              (e.preventDefault(), e.stopPropagation(), n?.focus({ preventScroll: !0 })),
              eK())
            return
          }
          if ("Tab" !== e.key || e.altKey || e.ctrlKey || e.metaKey || !ex || !eF || null == i || null == s) return
          let a = w(i)
          if (r || e.shiftKey) {
            if (r && e.shiftKey && e.target === a[0]) t = n ?? void 0
            else if (r && !e.shiftKey && e.target === a.at(-1)) {
              let e = w(s.ownerDocument.body).filter((e) => !i.contains(e)),
                r = e.findIndex((e) => e === n)
              null != (t = r < 0 ? void 0 : e[r + 1]) && G && eK()
            }
          } else t = a[0]
          null != t && (e.preventDefault(), t.focus({ preventScroll: !0 }))
        },
        eZ = eF ? "delayed-open" : "closed",
        eX = {
          "aria-describedby": eF && null == B ? ek : void 0,
          ...(null != B ? { "aria-controls": eF ? ek : void 0, "aria-haspopup": "dialog", "aria-expanded": eF } : {}),
          "data-state": eZ,
          onClick(e) {
            L && !e.defaultPrevented ? eG(0) : eI && j(eM.current, e.target) && ((eD.current = !0), eK())
          },
          onBlur(e) {
            !G || (ex && j(eC.current, e.relatedTarget)) || eK()
          },
          onContextMenu() {
            ;(eL(), eK())
          },
          onFocus(e) {
            let t = "nativeEvent" in e ? e.currentTarget : (eu ?? null)
            if (
              (eI && (t = eM.current), W && e.target instanceof HTMLElement && (t = e.target), eI && e.defaultPrevented)
            ) {
              r || ((eD.current = !0), eK())
              return
            }
            !e.defaultPrevented &&
              (!eI || j(eM.current, e.target)) &&
              (function (e) {
                try {
                  return e?.matches(":focus-visible") === !0
                } catch {
                  return !1
                }
              })(t) &&
              ((eD.current = !1), eG(0))
          },
          onKeyDown: eJ,
          onPointerEnter(e) {
            ;(j(eM.current, e.target) && ((eD.current = !1), ex && eF && eV()), e$(e))
          },
          onPointerLeave(e) {
            if ((eL(), K)) {
              if (ex) return void eY(e)
              eK()
            }
          },
          onPointerMove: e$,
        },
        e0 = (0, l.useEffectEvent)(() => eX)
      ;((0, l.useEffect)(() => {
        if (!ew || !ex || !eF) return
        let e = (e) => {
          "Escape" === e.key && j(eC.current, e.target) && e0().onKeyDown(e)
        }
        return (window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0))
      }, [ex, eF, ew]),
        (0, l.useEffect)(() => {
          if (null == eu) return
          eM.current = eu
          let e = new AbortController(),
            t = (t, i) => {
              eu.addEventListener(t, i, { signal: e.signal })
            }
          return (
            t("click", (e) => e0().onClick(e)),
            t("focusout", (e) => e0().onBlur(e)),
            t("focusin", (e) => e0().onFocus(e)),
            t("contextmenu", () => e0().onContextMenu()),
            t("keydown", (e) => e0().onKeyDown(e)),
            t("pointerover", (e) => {
              j(eu, e.relatedTarget) || e0().onPointerEnter(e)
            }),
            t("pointerout", (e) => {
              j(eu, e.relatedTarget) || e0().onPointerLeave(e)
            }),
            t("pointermove", (e) => e0().onPointerMove(e)),
            () => {
              ;(e.abort(), eL(), eB(), ez())
            }
          )
        }, [eB, eL, ez, eu]))
      let e1 = {
          ...eX,
          ...em,
          "aria-describedby": k(em["aria-describedby"], eF && null == B ? ek : void 0),
          className: ef,
          onClick:
            eI || L
              ? (e) => {
                  ;(em.onClick?.(e), eX.onClick(e))
                }
              : em.onClick,
          onBlur(e) {
            ;(em.onBlur?.(e), eX.onBlur?.(e))
          },
          onContextMenu(e) {
            ;(em.onContextMenu?.(e), eX.onContextMenu?.())
          },
          onFocus(e) {
            ;(em.onFocus?.(e), eX.onFocus?.(e))
          },
          onKeyDown(e) {
            ;(em.onKeyDown?.(e), eX.onKeyDown?.(e))
          },
          onPointerEnter(e) {
            ;(em.onPointerEnter?.(e), eX.onPointerEnter?.(e))
          },
          onPointerLeave(e) {
            ;(em.onPointerLeave?.(e), eX.onPointerLeave?.(e))
          },
          onPointerMove(e) {
            ;(em.onPointerMove?.(e), eX.onPointerMove?.(e))
          },
        },
        e2 = (e) => {
          ;((eM.current = e), P(ep, e))
        },
        e5 = (0, l.isValidElement)(e) ? e.props.ref : void 0,
        e3 = (0, l.useCallback)(
          (e) => {
            ;((eM.current = e), P(ep, e), P(e5, e), S(U, e))
          },
          [e5, ep, U],
        )
      return (
        (eb =
          null != eu
            ? e
            : R
              ? (0, l.isValidElement)(e)
                ? "string" == typeof e.type || O
                  ? ((eh = e),
                    (eg = e1),
                    (e_ = e1["aria-describedby"]),
                    (ev = eI || L),
                    (ey = e3),
                    (0, l.cloneElement)(eh, {
                      ...eg,
                      "aria-describedby": k(eh.props["aria-describedby"], e_),
                      className: (0, o.A)(eh.props.className, eg.className),
                      style: { ...eg.style, ...eh.props.style },
                      ref: ey,
                      onClick: ev
                        ? (e) => {
                            ;(eh.props.onClick?.(e), eg.onClick?.(e))
                          }
                        : (eg.onClick ?? eh.props.onClick),
                      onBlur: (e) => {
                        ;(eh.props.onBlur?.(e), eg.onBlur?.(e))
                      },
                      onContextMenu: (e) => {
                        ;(eh.props.onContextMenu?.(e), eg.onContextMenu?.(e))
                      },
                      onFocus: (e) => {
                        ;(eh.props.onFocus?.(e), eg.onFocus?.(e))
                      },
                      onKeyDown: (e) => {
                        ;(eh.props.onKeyDown?.(e), eg.onKeyDown?.(e))
                      },
                      onPointerEnter: (e) => {
                        ;(eh.props.onPointerEnter?.(e), eg.onPointerEnter?.(e))
                      },
                      onPointerLeave: (e) => {
                        ;(eh.props.onPointerLeave?.(e), eg.onPointerLeave?.(e))
                      },
                      onPointerMove: (e) => {
                        ;(eh.props.onPointerMove?.(e), eg.onPointerMove?.(e))
                      },
                    }))
                  : (0, s.jsx)("span", {
                      ref: (e) => {
                        var t
                        let i,
                          s = e?.firstElementChild ?? null
                        e2(
                          ((t = s),
                          null == (i = t?.ownerDocument.defaultView)
                            ? t instanceof HTMLElement
                            : t instanceof i.HTMLElement)
                            ? s
                            : e,
                        )
                      },
                      ...e1,
                      className: (0, o.A)("contents", ef),
                      children: e,
                    })
                : (0, s.jsx)("span", { ref: e2, ...e1, children: e })
              : (0, s.jsx)("button", {
                  ref: (e) => {
                    ;(e2(e), S(U, e))
                  },
                  type: "button",
                  ...e1,
                  children: e,
                })),
        (0, s.jsxs)(s.Fragment, {
          children: [
            eb,
            eF || F
              ? (0, s.jsx)(b, {
                  id: ek,
                  className: en,
                  align: C,
                  alignOffset: T,
                  flipAlignment: E,
                  flipSide: N,
                  contentRef: eC,
                  dialogLabel: B,
                  color: es,
                  arrowStyle: M,
                  keyboardNavigation: ew && ex,
                  maxWidth: eo,
                  open: eF,
                  onBlur:
                    ex && G
                      ? (e) => {
                          j(e.currentTarget, e.relatedTarget) || j(eM.current, e.relatedTarget) || eK()
                        }
                      : void 0,
                  onKeyDown: ex ? eJ : void 0,
                  onPointerEnter: ex ? eV : void 0,
                  onPointerLeave:
                    ex && K
                      ? (e) => {
                          eY(e, "reference")
                        }
                      : void 0,
                  placementSideRef: eT,
                  portalContainer: ed,
                  positioningElement: ec ?? eu,
                  referenceElementRef: eM,
                  scaleAvailableSizeWithZoom: ei,
                  selectable: Z,
                  scrollable: X,
                  side: v,
                  sideOffset: _,
                  unstyled: I,
                  children: (0, s.jsxs)("div", {
                    className: (0, o.A)("flex gap-2", "items-stretch min-h-0 flex-1"),
                    children: [
                      (0, s.jsx)("div", {
                        className: (0, o.A)(
                          "min-w-0",
                          "flex min-h-0 w-full",
                          { "overflow-y-auto": !I, "px-4 py-3": !I && !D, "flex items-start gap-2": null != H },
                          er,
                        ),
                        children:
                          null == H
                            ? c
                            : (0, s.jsxs)(s.Fragment, {
                                children: [
                                  c,
                                  (0, s.jsx)("button", {
                                    className:
                                      "relative flex size-4 shrink-0 cursor-interaction items-center justify-center rounded-sm before:absolute before:-inset-1 focus-visible:outline-2 focus-visible:outline-current",
                                    "aria-label": H,
                                    onClick: (e) => {
                                      ;(e.stopPropagation(), eM.current?.focus({ preventScroll: !0 }), eK(), Y?.())
                                    },
                                    type: "button",
                                    children: (0, s.jsx)(u.Gmf, {}),
                                  }),
                                ],
                              }),
                      }),
                      h ? (0, s.jsx)(f.x, { keysLabel: h, variant: "default" }) : null,
                    ],
                  }),
                })
              : null,
          ],
        })
      )
    }
    function b({
      align: e,
      alignOffset: t,
      flipAlignment: i,
      flipSide: n,
      children: u,
      className: f,
      color: m,
      arrowStyle: g,
      contentRef: v,
      dialogLabel: y,
      id: w,
      keyboardNavigation: j,
      maxWidth: k,
      open: A,
      onBlur: S,
      onKeyDown: I,
      onPointerEnter: M,
      onPointerLeave: C,
      placementSideRef: T,
      portalContainer: E,
      positioningElement: N,
      referenceElementRef: D,
      scaleAvailableSizeWithZoom: q,
      selectable: F,
      scrollable: R,
      side: O,
      sideOffset: U,
      unstyled: z,
    }) {
      var L, B, W
      let G = (0, l.useContext)(p.J),
        K = (0, d.dz)(),
        Q = (0, l.useRef)(N),
        [V, H] = (0, l.useState)(null),
        [Y] = (0, l.useState)(() => ({
          get contextElement() {
            return Q.current ?? D.current ?? void 0
          },
          getBoundingClientRect: () => Q.current?.getBoundingClientRect() ?? D.current?.getBoundingClientRect() ?? _,
        }))
      ;(0, l.useLayoutEffect)(() => {
        Q.current = N
      }, [N])
      let $ = null == E && 1 !== K,
        J = $ ? K : 1,
        Z = z ? 1 : J,
        X = q ? J : Z,
        ee = "curved" === g,
        et = "left" === O || "right" === O,
        ei = 12,
        es = 12
      ee && ((ei = et ? 14 : 36), (es = et ? 36 : 14))
      let en = N?.closest("[data-tooltip-boundary]") ?? void 0,
        er = (0, r.we)({
          elements: { reference: N ?? Y },
          open: !0,
          placement: ((L = O ?? "top"), null == (B = e) || "center" === B ? L : `${L}-${B}`),
          middleware: [
            (0, r.cY)({ mainAxis: (U ?? 2) * Z, crossAxis: (t ?? 0) * Z }),
            n &&
              (0, r.UU)({
                boundary: en,
                padding: 8,
                flipAlignment: i,
                crossAxis: i,
                fallbackAxisSideDirection: "none",
              }),
            (0, r.BN)({ boundary: en, padding: 8 }),
            (0, r.Ej)({
              boundary: en,
              padding: 8,
              apply({ availableWidth: e, availableHeight: t, elements: i, rects: s }) {
                ;(i.floating.style.setProperty("--radix-tooltip-trigger-width", `${Math.max(0, s.reference.width)}px`),
                  i.floating.style.setProperty("--radix-tooltip-content-available-width", `${Math.max(0, e) / X}px`),
                  i.floating.style.setProperty("--radix-tooltip-content-available-height", `${Math.max(0, t) / X}px`))
              },
            }),
            !z && (0, r.UE)({ element: V, padding: 16 * Z }),
          ],
          whileElementsMounted: a.ll,
        }),
        ea =
          "top" === (W = er.placement) || W.startsWith("top-")
            ? "top"
            : "right" === W || W.startsWith("right-")
              ? "right"
              : "bottom" === W || W.startsWith("bottom-")
                ? "bottom"
                : "left",
        eo = er.refs.setFloating,
        el = (0, l.useCallback)(
          (e) => {
            ;($ || eo(e), P(v, e), null != e && (T.current = ea))
          },
          [v, ea, T, eo, $],
        )
      if ("u" < typeof document) return null
      let ed = z
          ? null
          : (0, s.jsx)("div", {
              ref: H,
              className: (0, o.A)(
                "pointer-events-none absolute",
                "accent" === m && h,
                !ee && ["rotate-45 rounded-2xs", "surface" === m ? "bg-surface-elevated-secondary" : "bg-coachmark"],
              ),
              style: {
                width: ei * Z,
                height: es * Z,
                left: er.middlewareData.arrow?.x,
                top: er.middlewareData.arrow?.y,
                [x(ea)]: -(ee ? 14 : 6) * Z,
              },
              children:
                ee &&
                (0, s.jsx)("svg", {
                  className: et ? void 0 : "rtl:-scale-x-100",
                  "aria-hidden": "true",
                  width: "100%",
                  height: "100%",
                  viewBox: `0 0 ${ei} ${es}`,
                  fill:
                    "surface" === m ? "var(--color-surface-elevated-secondary)" : "var(--color-background-coachmark)",
                  children: (0, s.jsx)("path", {
                    d: "M0 0C4 0 6.5 1.2963 8 4.40741C9.5 7.77778 9 10.8889 11 12.7037C12.25 13.7407 13.75 13.7407 15 12.4444C19.25 7.51852 25.5 2.59259 32 0.777778C33.75 0.259259 34.75 0 36 0H0Z",
                    transform: {
                      top: void 0,
                      bottom: "translate(0 14) scale(1 -1)",
                      left: "matrix(0 -1 1 0 0 36)",
                      right: "matrix(0 1 -1 0 14 0)",
                    }[ea],
                  }),
                }),
            }),
        ec = (0, s.jsxs)("div", {
          id: w,
          ref: el,
          "data-overlay-owner": G?.id,
          "data-side": ea,
          "data-tooltip-keyboard-navigation": j ? "" : void 0,
          "aria-hidden": A ? void 0 : "true",
          hidden: !A && !z,
          role: null == y ? "tooltip" : "dialog",
          "aria-label": y,
          className: (0, o.A)(
            "w-fit text-sm whitespace-normal break-words",
            "accent" === m && h,
            R && "overflow-y-auto",
            F ? "select-text" : "select-none",
            "z-50 flex flex-col",
            z
              ? "m-px"
              : (0, o.A)(
                  "relative rounded-2xl shadow-lg",
                  "surface" === m ? "bg-surface-elevated-secondary text-default" : "bg-coachmark text-coachmark",
                ),
            A && (null != M || null != C) ? "pointer-events-auto" : "pointer-events-none",
            f,
          ),
          style: {
            ...($ ? void 0 : er.floatingStyles),
            zoom: $ ? K : void 0,
            maxWidth: k ?? "min(20rem, var(--radix-tooltip-content-available-width), calc(100vw - 16px))",
            maxHeight: "min(var(--radix-tooltip-content-available-height), calc(100vh - 16px))",
          },
          onBlur: S,
          onKeyDown: I,
          onPointerEnter: M,
          onPointerLeave: C,
          children: [u, !$ && ed],
        })
      return (0, s.jsx)(c.s, {
        container: E ?? document.body,
        children: $
          ? (0, s.jsxs)("div", {
              ref: eo,
              className: "pointer-events-none z-50",
              "data-overlay-owner": G?.id,
              style: er.floatingStyles,
              children: [ec, ed],
            })
          : ec,
      })
    }
    function x(e) {
      switch (e) {
        case "top":
          return "bottom"
        case "right":
          return "left"
        case "bottom":
          return "top"
        case "left":
          return "right"
      }
    }
    function w(e) {
      return Array.from(e.querySelectorAll("a[href], button, input, select, textarea, [tabindex], [contenteditable]"))
        .filter((e) => {
          if (
            (e.tabIndex < 0 &&
              (e.hasAttribute("tabindex") ||
                !e.matches('[contenteditable="true"], [contenteditable=""], [contenteditable="plaintext-only"]'))) ||
            e.matches(":disabled") ||
            null != e.closest("[inert], [hidden]") ||
            "hidden" === getComputedStyle(e).visibility
          )
            return !1
          for (let t = e; t; t = t.parentElement) if ("none" === getComputedStyle(t).display) return !1
          return !0
        })
        .sort((e, t) => (e.tabIndex > 0 ? e.tabIndex : 1 / 0) - (t.tabIndex > 0 ? t.tabIndex : 1 / 0))
    }
    function j(e, t) {
      return t instanceof (e?.ownerDocument.defaultView?.Node ?? Node) && e?.contains(t) === !0
    }
    function k(e, t) {
      return null == e ? t : null == t ? e : `${e} ${t}`
    }
    function A(e, t) {
      switch (t) {
        case "always":
          return !0
        case "trigger-overflows":
          let i
          return (
            null != (i = e?.querySelector("[data-tooltip-overflow-target]") ?? e) &&
            (i.scrollWidth > i.clientWidth || i.scrollHeight > i.clientHeight)
          )
        case "visibility-target-hidden": {
          let t = e?.querySelector("[data-tooltip-visibility-target]")
          return null != t && "none" === getComputedStyle(t).display
        }
      }
    }
    function P(e, t) {
      if (null != e) {
        if ("function" == typeof e) return void e(t)
        e.current = t
      }
    }
    function S(e, t) {
      if (null != e) {
        var i
        let s
        if (
          null == t ||
          ((i = t),
          null == (s = i?.ownerDocument.defaultView)
            ? i instanceof HTMLButtonElement
            : i instanceof s.HTMLButtonElement)
        ) {
          if ("function" == typeof e) return void e(t)
          e.current = t
        }
      }
    }
  },
  wZQ4(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("AApV"),
      a = i("RNul")
    function o(e) {
      return e.isIntersecting
    }
    i.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            i,
            l,
            d,
            c,
            u = (0, n.c)(21),
            {
              loadingPlaceholder: f,
              hasNextPage: p,
              isFetchingNextPage: m,
              showLoadingIndicator: h,
              onLoadNextPage: g,
              rootMargin: _,
              rootRef: v,
            } = e,
            y = void 0 === h ? m : h,
            b = (0, r.useRef)(null)
          u[0] !== p || u[1] !== m || u[2] !== g
            ? ((t = () => {
                p && !m && g()
              }),
              (u[0] = p),
              (u[1] = m),
              (u[2] = g),
              (u[3] = t))
            : (t = u[3])
          let x = (0, r.useEffectEvent)(t)
          if (
            (u[4] !== p || u[5] !== m || u[6] !== x || u[7] !== _ || u[8] !== v
              ? ((i = () => {
                  let e = b.current
                  if (null == e || !p || m) return
                  if ("u" < typeof IntersectionObserver) return void x()
                  let t = new IntersectionObserver(
                    (e) => {
                      e.some(o) && (t.disconnect(), x())
                    },
                    { root: v?.current, rootMargin: _ },
                  )
                  return (
                    t.observe(e),
                    () => {
                      t.disconnect()
                    }
                  )
                }),
                (u[4] = p),
                (u[5] = m),
                (u[6] = x),
                (u[7] = _),
                (u[8] = v),
                (u[9] = i))
              : (i = u[9]),
            u[10] !== p || u[11] !== m || u[12] !== _ || u[13] !== v
              ? ((l = [p, m, _, v]), (u[10] = p), (u[11] = m), (u[12] = _), (u[13] = v), (u[14] = l))
              : (l = u[14]),
            (0, r.useEffect)(i, l),
            !p && !m)
          )
            return null
          if (!y) {
            let e
            return (
              u[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)("div", { ref: b, className: "min-h-px w-full" })), (u[15] = e))
                : (e = u[15]),
              e
            )
          }
          if (void 0 !== f) {
            let e,
              t = !m
            return (
              u[16] !== f || u[17] !== t
                ? ((e = (0, s.jsx)("div", { ref: b, "aria-hidden": t, className: "min-h-px w-full", children: f })),
                  (u[16] = f),
                  (u[17] = t),
                  (u[18] = e))
                : (e = u[18]),
              e
            )
          }
          u[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, s.jsx)("div", {
                ref: b,
                className: "flex w-full justify-center py-3",
                children: (0, s.jsx)(a.y, { className: "icon-xs text-secondary" }),
              })),
              (u[19] = d))
            : (d = u[19])
          let w = d
          return (
            u[20] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = (0, s.jsxs)(s.Fragment, { children: [null, (0, s.jsx)(s.Fragment, { children: w })] })),
                (u[20] = c))
              : (c = u[20]),
            c
          )
        },
      },
    )
  },
  ZEpF(e, t, i) {
    var s = i("fo2r"),
      n = i("OWtl"),
      r = i("OMIV")
    let a = (0, s.un)(n.u, ({ get: e }) => e(r.JW, "3292594718")),
      o = (0, s.un)(n.u, ({ get: e }) => e(r.JW, "2557480670"))
    i.d(t, {}, { F: o, H: a })
  },
  iCsM(e, t, i) {
    var s = i("SZCv"),
      n = i.n(s),
      r = i("fo2r"),
      a = i("SPnB"),
      o = i("gBBO"),
      l = i("svjy"),
      d = i("gBBC"),
      c = i("OWtl"),
      u = i("cLiZ"),
      f = i("OM3m")
    let p = (0, r.i1)(c.u, (e, { get: t }) => {
      if (!t(a.cj) || t(u.FD, e).length > 1 || t(u.IC, e) || null != t(u.y_, e)) return null
      let i = t(u.LI, e),
        s = t(a.chatGptAuthenticatedAccountId$),
        n = t(a.chatGptAuthenticatedUserId$)
      if (i?.status !== "connected" || !1 === i.canUseForTasks || null == s || null == n) return null
      let r = i.environmentId,
        o = t(f._E, t(f.eG, { project: e, environmentId: r }))
      return { name: i.displayName, location: { accountId: s, userId: n, environmentId: r, folder: o } }
    })
    i.d(
      t,
      {},
      {
        H: p,
        S: async function (e, t, i, s) {
          let r = (0, d.av)(i ?? null),
            a = () => e.get(p, r)?.location,
            c = a(),
            f = () =>
              Error(
                e
                  .get(l.g)
                  .formatMessage({
                    id: "composer.executorSkill.computerChanged",
                    defaultMessage: "The computer or folder changed. Choose the skill again before sending.",
                    description: "Error when the selected skill no longer belongs to the cloud task's workspace",
                  }),
              )
          if (c?.environmentId !== s.environmentId || !(0, o.s)(c, s) || ("folder" in s && c.folder !== s.folder))
            throw f()
          let m = "cwd" in s ? "critical" : "interactive",
            { environments: h, usesDeferredEnvironment: g } = await (0, u.vV)(
              e,
              {
                readEnvironmentInfo: (e) => t.sendRequest("environment/info", e, { priority: m }),
                executeCommand: (e) => t.sendRequest("command/exec", e, { priority: m }),
              },
              { projectAssignment: i, allowDisconnectedEnvironment: !1 },
            ),
            _ = h[0]
          if (
            !n()(c, a()) ||
            g ||
            1 !== h.length ||
            _?.environmentId !== s.environmentId ||
            null == _.runtimeWorkspaceRoots ||
            ("cwd" in s && (_.cwd !== s.cwd || !n()(_.runtimeWorkspaceRoots, s.runtimeWorkspaceRoots)))
          )
            throw f()
          return { environmentId: _.environmentId, cwd: _.cwd, runtimeWorkspaceRoots: _.runtimeWorkspaceRoots }
        },
      },
    )
  },
  Gehy(e, t, i) {
    i.d(t, { J0: () => f, VJ: () => u, bx: () => c, tg: () => d })
    var s = i("fo2r"),
      n = i("OWtl"),
      r = i("v2mk"),
      a = i("e7F0")
    let o = {
      elevated: a.CodexWindowsSandboxSetupMode.CODEX_WINDOWS_SANDBOX_SETUP_MODE_ELEVATED,
      unelevated: a.CodexWindowsSandboxSetupMode.CODEX_WINDOWS_SANDBOX_SETUP_MODE_UNELEVATED,
    }
    function l(e, t, i, s, n) {
      let r = a.CodexWindowsSandboxSetupStage.CODEX_WINDOWS_SANDBOX_SETUP_STAGE_FAILED
      null == i
        ? (r =
            null == n
              ? a.CodexWindowsSandboxSetupStage.CODEX_WINDOWS_SANDBOX_SETUP_STAGE_ATTEMPTED
              : a.CodexWindowsSandboxSetupStage.CODEX_WINDOWS_SANDBOX_SETUP_STAGE_SUCCEEDED)
        : "uac_canceled" === i && (r = a.CodexWindowsSandboxSetupStage.CODEX_WINDOWS_SANDBOX_SETUP_STAGE_CANCELED)
      try {
        e.logProductEvent(a.CodexWindowsSandboxSetupLifecycle, {
          sandboxMode: o[t],
          stage: r,
          ...s,
          durationMs: n,
          failureReason: "uac_canceled" === i ? void 0 : (i ?? void 0),
        })
      } catch {}
    }
    let d = (0, s.T1)(n.u, (e, { signal: t }) => {
        let i, s
        return {
          analytics: {
            get completedId() {
              return s
            },
            start(e, t, n) {
              let r = { setupAttemptId: crypto.randomUUID(), protectedCoreSelected: n }
              ;((s = void 0), (i = { mode: t, start: performance.now(), attempt: r }), l(e, t, null, r))
            },
            finish(e, t, n) {
              if (!i) {
                n && l(e, t, n)
                return
              }
              if (i.mode !== t) return
              let { start: r, attempt: a } = i
              ;((i = void 0), (s = a.setupAttemptId), l(e, t, n, a, Math.round(performance.now() - r)))
            },
          },
          errorCode$: t(null),
          phase$: t("idle"),
        }
      }),
      c = (0, s.i1)(n.u, (e, { get: t }) => f(t(t(d, e).phase$))),
      u = (0, s.vP)(n.u, !1)
    function f(e) {
      return (0, r.E)(e, "startingElevated", "waitingElevated", "startingUnelevated", "waitingUnelevated")
    }
  },
  p4am(e, t, i) {
    var s = i("fo2r"),
      n = i("meUz"),
      r = i("UrCy"),
      a = i("OWtl"),
      o = i("RxZZ"),
      l = i("kfGJ"),
      d = i("wLMK")
    let c = { hasError: !1, isPending: !1, isRequired: !1, requirement: null },
      u = (0, s.i1)(a.u, (e, { get: t }) => {
        if (null == e || e !== l.fI) return c
        let i = t(d.V)
        if (i.isPending) return { hasError: !1, isPending: !0, isRequired: !1, requirement: null }
        let s = i.data
        if (!(
          s?.platform === "win32" &&
          !s.isVsCodeRunningInsideWsl &&
          !s.isCodexRunningInsideWsl &&
          !0 !== (0, o.CN)(t, n.Szl.runCodexInWsl)
        ))
          return c
        let a = t(r.J, e)
        if (a.isError) return { hasError: !0, isPending: !1, isRequired: !1, requirement: null }
        if (a.isPending) return { hasError: !1, isPending: !0, isRequired: !1, requirement: null }
        let u = null
        return (
          "notConfigured" === a.data ? (u = "setup") : "updateRequired" === a.data && (u = "update"),
          { hasError: !1, isPending: !1, isRequired: null != u, requirement: u }
        )
      })
    i.d(t, {}, { E: u })
  },
  xjn7(e, t, i) {
    var s = i("SZCv"),
      n = i.n(s),
      r = i("fo2r"),
      a = i("ASxG"),
      o = i("SPnB"),
      l = i("OWtl"),
      d = i("kpIY"),
      c = i("Nwp9")
    let u = a.Ikc({
        savedSearches: a
          .YOg(
            a.Ikc({
              id: a.YjP().optional(),
              href: a.YjP().regex(/^\/space(?:\/d\/library%3Acollection%3Ashared-with-me)?\?/u),
              name: a.YjP().optional(),
              customName: a.YjP().optional(),
            }),
          )
          .catch([]),
        viewMode: a
          .k5n(["grid", "list"])
          .optional()
          .catch(void 0),
        hiddenProviders: a
          .YOg(
            a.k5n(["native", "native_shared", "google_drive", "box", "dropbox", "sharepoint", "onedrive", "imanage"]),
          )
          .catch([]),
        accountVisibility: a.g1P(a.YjP(), a.zMY()).catch({}),
        lastTab: a.k5n(["suggested", "folders", "images", "all", "favorites"]).catch("suggested"),
      }),
      f = u.parse({}),
      p = (0, c.Kn)(g, void 0),
      m = (0, r.i1)(l.u, (e, { get: t }) => u.safeParse(t(p, e)).data ?? f, { isEqual: n() })
    function h({ accountId: e, userId: t }) {
      return null == t ? null : JSON.stringify([e, t])
    }
    function g(e) {
      return `library-display-preferences:${e}`
    }
    i.d(
      t,
      {},
      {
        Nf: function (e) {
          let t = e.get(o.chatGptAuthenticatedAccountId$)
          if (null == t || "allowed" !== e.get(o.qz)) return "/library"
          let i = h({ accountId: t, userId: e.get(o.chatGptAuthenticatedUserId$) }),
            s = null == i ? void 0 : e.get(m, i).lastTab
          return null == s || "suggested" === s ? "/library" : `/library?tab=${s}`
        },
        XS: h,
        by: m,
        j$: f,
        pV: function (e, t, i) {
          let s = g(t)
          ;((0, d.EG)(s, { entries: Object.fromEntries(Object.entries(i).map(([e, t]) => [e, { value: t }])) }),
            e.set(p, t, (0, d.TB)(s, void 0)))
        },
      },
    )
  },
  wHLp(e, t, i) {
    var s = i("To5n")
    let n = i("ASxG").k5n(["sidebar", "banner", "settings", "deep_link", "global_search"]),
      r = {
        sidebar: "CHATGPT_FILE_LIBRARY_ENTRY_POINT_SIDEBAR",
        banner: "CHATGPT_FILE_LIBRARY_ENTRY_POINT_BANNER",
        settings: "CHATGPT_FILE_LIBRARY_ENTRY_POINT_SETTINGS",
        deep_link: "CHATGPT_FILE_LIBRARY_ENTRY_POINT_DEEP_LINK",
        global_search: "CHATGPT_FILE_LIBRARY_ENTRY_POINT_GLOBAL_SEARCH",
      }
    i.d(
      t,
      {},
      {
        G: function (e) {
          let t = new URLSearchParams(e).get("entry_point")
          return r[n.catch("deep_link").parse(t)]
        },
        h: function (e, t) {
          let i = (0, s.Rr)(e),
            n = new URLSearchParams(i.search)
          return (n.set("entry_point", t), (0, s.AO)({ ...i, search: n.toString() }))
        },
      },
    )
  },
  jCsa(e, t, i) {
    var s = i("v2mk"),
      n = i("UxLW")
    i.d(
      t,
      {},
      {
        M: function ({ fileName: e, libraryArtifactType: t, mimeType: i, mountedLibraryFileId: r, provider: a }) {
          if ("flashcards" === t) return !1
          let o = (0, n.AG)(r) ?? a,
            l = i?.split(";")[0]?.trim().toLowerCase(),
            d = l?.startsWith("application/vnd.google-apps.") === !0
          return "box" === o
            ? !d &&
                "application/vnd.box.note" !== l &&
                !/\.(boxnote|boxcanvas|gdoc|gsheet|gslide|gslides)$/iu.test(e.trimEnd())
            : "google_drive" !== o ||
                !d ||
                (0, s.E)(
                  l,
                  "application/vnd.google-apps.document",
                  "application/vnd.google-apps.spreadsheet",
                  "application/vnd.google-apps.presentation",
                )
        },
      },
    )
  },
  f4th(e, t, i) {
    var s = i("meUz"),
      n = i("Wbxh"),
      r = i("NF58"),
      a = i("bnxy")
    i.d(
      t,
      {},
      {
        q: async function ({ projectId: e, rootPath: t, prompt: i }) {
          let { value: a } = await (0, n.Ts)(s.Q2Y.LOCAL_PROJECTS),
            o = (0, s.b9)(a)[e]
          if (null == o || (null != t && !o.rootPaths.includes(t))) return null
          let l = await (0, r.OR)({ project: null == t ? o : { rootPaths: [t] }, prompt: i })
          return {
            cwd: l.cwd,
            projectlessOutputDirectory: l.generatedWorkspace?.outputDirectory ?? null,
            workspaceRoots: l.workspaceRoots,
            projectAssignment: { projectKind: "local", projectId: e },
          }
        },
        w: function (e) {
          let t = new Set(),
            i = []
          for (let s of e) {
            let e = (0, a.XH)(s)
            t.has(e) || (t.add(e), i.push(s))
          }
          return i
        },
      },
    )
  },
  zSQm(e, t, i) {
    var s = i("meUz"),
      n = i("soyF")
    i("PecX")
    var r = i("YWcr"),
      a = i("FqCE"),
      o = i("Klk8"),
      l = i("Zsk8")
    let d = /^data:(?:audio|image|video)\//i,
      c = /^data:image\/(?:png|jpeg|jpg|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i
    i.d(
      t,
      {},
      {
        N5: function (e) {
          return c.test(e)
        },
        av: function (e, t = "") {
          let i = (0, a.IV)(e)
          if (null != i && null != (0, a.Ms)(i)) return e
          let d = (0, n.cQ)(e),
            c = (0, n.n)(e),
            u = (0, o.Be)(c)
          return (u && null != (0, l.G)(c.path)) ||
            null != d ||
            (0, r.XX)(e) ||
            (0, r.$U)(e) ||
            (0, r.r6)(e) ||
            (0, r.hD)(e) ||
            null != (0, r.vU)(e) ||
            null != (0, r.zh)(e) ||
            null != (0, r.QK)(e) ||
            null != (0, r.__)(e) ||
            null != (0, s.Lwn)(e) ||
            "page-reference" === (0, r.$K)({ href: e, label: "" })
            ? u || /^file:/i.test(e) || ((0, o.gt)(e) && "text" === (0, r.$K)({ href: e, label: t }))
              ? e
              : (d ?? e)
            : (0, l.G)(e)
        },
        ex: function (e) {
          let t = (0, n.cQ)(e)
          return d.test(e) || null != t ? (t ?? e) : (0, l.G)(e)
        },
      },
    )
  },
  iIHp(e, t, i) {
    var s = i("niyd"),
      n = i("AApV")
    class r {
      errors
      pendingRequest = null
      listeners = new Set()
      constructor(e) {
        this.errors = e
      }
      getSnapshot = () => (null == this.pendingRequest ? null : this.pendingRequest.confirmation)
      subscribe = (e) => (
        this.listeners.add(e),
        () => {
          ;(this.listeners.delete(e), 0 === this.listeners.size && this.cancel())
        }
      )
      request = (e) =>
        null != this.pendingRequest
          ? Promise.reject(this.errors.createAlreadyPendingError())
          : new Promise((t, i) => {
              ;((this.pendingRequest = { confirmation: e, reject: i, resolve: t }), this.notify())
            })
      confirm = (e) => {
        this.takePendingRequest()?.resolve(e)
      }
      cancel = () => {
        this.takePendingRequest()?.reject(this.errors.createCanceledError())
      }
      notify() {
        for (let e of this.listeners) e()
      }
      takePendingRequest() {
        let e = this.pendingRequest
        return ((this.pendingRequest = null), null != e && this.notify(), e)
      }
    }
    i.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            i,
            a = (0, s.c)(7)
          a[0] !== e ? ((t = () => new r(e)), (a[0] = e), (a[1] = t)) : (t = a[1])
          let [o] = (0, n.useState)(t),
            l = (0, n.useSyncExternalStore)(o.subscribe, o.getSnapshot, o.getSnapshot)
          return (
            a[2] !== l || a[3] !== o.cancel || a[4] !== o.confirm || a[5] !== o.request
              ? ((i = { cancel: o.cancel, confirmation: l, confirm: o.confirm, request: o.request }),
                (a[2] = l),
                (a[3] = o.cancel),
                (a[4] = o.confirm),
                (a[5] = o.request),
                (a[6] = i))
              : (i = a[6]),
            i
          )
        },
      },
    )
  },
  v7ut(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("AApV"),
      a = i("VsZQ"),
      o = i("Uokk"),
      l = i("hL9c"),
      d = i("osar"),
      c = i("OVyJ"),
      u = i("W2tE"),
      f = i("v5fl"),
      p = i("ygO2"),
      m = i("fUne"),
      h = i("mUDD"),
      g = i("zLIa"),
      _ = i("sF0J"),
      v = i("E1V6")
    function y(e) {
      let t,
        i,
        l,
        y,
        k,
        A,
        P,
        S = (0, n.c)(31),
        { canConfirm: I, context: M, description: C, imageUrls: T, onCancel: E, onConfirm: N, prompt: D, title: q } = e,
        F = void 0 === I || I,
        R = (0, a.A)()
      S[0] !== D
        ? ((t = () => {
            let e = (0, c.zI)(D, {
              defaultTextKind: "prompt",
              enableFileMentions: !1,
              enableSkillMentions: !1,
              enableSlashCommands: !1,
              enterBehavior: "newline",
            })
            return { controller: e, destroy: () => e.destroy() }
          }),
          (S[0] = D),
          (S[1] = t))
        : (t = S[1])
      let [O] = (0, r.useState)(t),
        { controller: U, destroy: z } = O
      ;(0, v.f)(z, U)
      let L = (0, f.lD)(U, x, "document"),
        [B, W] = (0, r.useState)(M)
      S[2] !== M ? ((i = j(M)), (S[2] = M), (S[3] = i)) : (i = S[3])
      let G = i,
        [K, Q] = (0, r.useState)(G),
        [V, H] = (0, r.useState)("prompt")
      S[4] !== K
        ? ((l = (function (e) {
            try {
              return (0, _.PC)(JSON.parse(e))
            } catch {
              return
            }
          })(K)),
          (S[4] = K),
          (S[5] = l))
        : (l = S[5])
      let Y = l
      S[6] !== F || S[7] !== B || S[8] !== U || S[9] !== N
        ? ((y = () => {
            let e = U.getText().trim()
            F && e.length > 0 && N((0, _.qY)({ context: B, prompt: e }))
          }),
          (S[6] = F),
          (S[7] = B),
          (S[8] = U),
          (S[9] = N),
          (S[10] = y))
        : (y = S[10])
      let $ = y
      return (
        S[11] !== E
          ? ((k = (e) => {
              e || E()
            }),
            (S[11] = E),
            (S[12] = k))
          : (k = S[12]),
        S[13] !== F ||
        S[14] !== $ ||
        S[15] !== B ||
        S[16] !== K ||
        S[17] !== U ||
        S[18] !== C ||
        S[19] !== L ||
        S[20] !== T ||
        S[21] !== G ||
        S[22] !== R ||
        S[23] !== E ||
        S[24] !== Y ||
        S[25] !== q ||
        S[26] !== V
          ? ((A =
              "prompt" === V
                ? (0, s.jsxs)(h.R4, {
                    className: "gap-4",
                    as: "form",
                    onSubmit: (e) => {
                      ;(e.preventDefault(), $())
                    },
                    children: [
                      (0, s.jsx)(w, { description: C, title: q }),
                      (0, s.jsx)(d.r, {
                        paddingVariant: "inset",
                        children: (0, s.jsx)(d.r.Body, {
                          children: (0, s.jsx)(u.k, {
                            ariaLabel: R.formatMessage({
                              id: "codex.mcpTool.confirmFollowUp.promptAriaLabel",
                              defaultMessage: "Prompt",
                            }),
                            composerController: U,
                            linkOpenTarget: "external-browser",
                            minHeight: "1lh",
                            placeholder: "",
                            onSubmit: $,
                          }),
                        }),
                      }),
                      null != T && T.length > 0
                        ? (0, s.jsx)("div", { className: "flex flex-wrap gap-2", children: T.map(b) })
                        : null,
                      null != B
                        ? (0, s.jsx)("button", {
                            className:
                              "w-fit cursor-interaction border-0 bg-transparent p-0 text-sm text-link-primary underline-offset-2 hover:underline",
                            type: "button",
                            onClick: () => {
                              ;(Q(j(B)), H("widget-state"))
                            },
                            children: (0, s.jsx)(o.A, {
                              id: "codex.mcpTool.confirmFollowUp.viewWidgetState",
                              defaultMessage: "View widget state",
                            }),
                          })
                        : null,
                      (0, s.jsxs)(h.Es, {
                        className: "justify-start gap-2",
                        children: [
                          (0, s.jsx)("div", { className: "flex-1" }),
                          (0, s.jsx)(p.$, {
                            className: "ms-auto",
                            color: "secondary",
                            type: "button",
                            onClick: E,
                            children: (0, s.jsx)(o.A, {
                              id: "codex.mcpTool.confirmFollowUp.cancel",
                              defaultMessage: "Cancel",
                            }),
                          }),
                          (0, s.jsx)(p.$, {
                            disabled: !F || !L,
                            type: "submit",
                            children: (0, s.jsx)(o.A, {
                              id: "codex.mcpTool.confirmFollowUp.confirm",
                              defaultMessage: "Send",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })
                : (0, s.jsxs)(h.R4, {
                    className: "gap-4",
                    children: [
                      (0, s.jsx)(h.c7, {
                        title: (0, s.jsx)(m.L3, {
                          children: (0, s.jsx)(o.A, {
                            id: "codex.mcpTool.confirmFollowUp.widgetStateTitle",
                            defaultMessage: "Widget state",
                          }),
                        }),
                        subtitle: (0, s.jsx)(m.rr, {
                          className: "text-secondary",
                          children: (0, s.jsx)(o.A, {
                            id: "codex.mcpTool.confirmFollowUp.widgetStateDescription",
                            defaultMessage:
                              "This JSON will be included with the prompt. Editing it won't change the widget.",
                          }),
                        }),
                      }),
                      (0, s.jsx)(g.TM, {
                        variant: "code",
                        rows: 10,
                        "aria-invalid": null == Y,
                        "aria-label": R.formatMessage({
                          id: "codex.mcpTool.confirmFollowUp.widgetStateAriaLabel",
                          defaultMessage: "Widget state JSON",
                        }),
                        autoFocus: !0,
                        spellCheck: !1,
                        value: K,
                        onChange: (e) => {
                          Q(e.target.value)
                        },
                      }),
                      null == Y
                        ? (0, s.jsx)("p", {
                            className: "text-sm text-danger",
                            role: "alert",
                            children: (0, s.jsx)(o.A, {
                              id: "codex.mcpTool.confirmFollowUp.invalidWidgetState",
                              defaultMessage: "Enter a valid JSON object under 32 KB",
                            }),
                          })
                        : null,
                      (0, s.jsxs)(h.Es, {
                        className: "justify-start gap-2",
                        children: [
                          (0, s.jsx)(p.$, {
                            color: "ghost",
                            disabled: K === G,
                            type: "button",
                            onClick: () => {
                              Q(G)
                            },
                            children: (0, s.jsx)(o.A, {
                              id: "codex.mcpTool.confirmFollowUp.resetWidgetState",
                              defaultMessage: "Reset",
                            }),
                          }),
                          (0, s.jsx)("div", { className: "flex-1" }),
                          (0, s.jsx)(p.$, {
                            color: "secondary",
                            type: "button",
                            onClick: () => {
                              ;(Q(j(B)), H("prompt"))
                            },
                            children: (0, s.jsx)(o.A, {
                              id: "codex.mcpTool.confirmFollowUp.backToPrompt",
                              defaultMessage: "Back",
                            }),
                          }),
                          (0, s.jsx)(p.$, {
                            disabled: null == Y,
                            type: "button",
                            onClick: () => {
                              null != Y && (W(Y), H("prompt"))
                            },
                            children: (0, s.jsx)(o.A, {
                              id: "codex.mcpTool.confirmFollowUp.applyWidgetState",
                              defaultMessage: "Apply",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })),
            (S[13] = F),
            (S[14] = $),
            (S[15] = B),
            (S[16] = K),
            (S[17] = U),
            (S[18] = C),
            (S[19] = L),
            (S[20] = T),
            (S[21] = G),
            (S[22] = R),
            (S[23] = E),
            (S[24] = Y),
            (S[25] = q),
            (S[26] = V),
            (S[27] = A))
          : (A = S[27]),
        S[28] !== k || S[29] !== A
          ? ((P = (0, s.jsx)(m.lG, { open: !0, onOpenChange: k, size: "wide", children: A })),
            (S[28] = k),
            (S[29] = A),
            (S[30] = P))
          : (P = S[30]),
        P
      )
    }
    function b(e, t) {
      return (0, s.jsx)(l.x, { src: e }, t)
    }
    function x(e) {
      return e.getText().trim().length > 0
    }
    function w(e) {
      let t,
        i,
        r,
        a,
        l,
        d = (0, n.c)(11),
        { description: c, title: u } = e
      return (
        d[0] !== u
          ? ((t =
              u ?? (0, s.jsx)(o.A, { id: "codex.mcpTool.confirmFollowUp.title", defaultMessage: "Send follow-up?" })),
            (d[0] = u),
            (d[1] = t))
          : (t = d[1]),
        d[2] !== t ? ((i = (0, s.jsx)(m.L3, { children: t })), (d[2] = t), (d[3] = i)) : (i = d[3]),
        d[4] !== c
          ? ((r =
              c ??
              (0, s.jsx)(o.A, {
                id: "codex.mcpTool.confirmFollowUp.description",
                defaultMessage: "An app wants to send this prompt",
              })),
            (d[4] = c),
            (d[5] = r))
          : (r = d[5]),
        d[6] !== r
          ? ((a = (0, s.jsx)(m.rr, { className: "text-secondary", children: r })), (d[6] = r), (d[7] = a))
          : (a = d[7]),
        d[8] !== i || d[9] !== a
          ? ((l = (0, s.jsx)(h.c7, { title: i, subtitle: a })), (d[8] = i), (d[9] = a), (d[10] = l))
          : (l = d[10]),
        l
      )
    }
    function j(e) {
      return null == e ? "" : (0, _.pc)(e)
    }
    i.d(
      t,
      {},
      {
        McpAppFollowUpConfirmationDialog: function (e) {
          let t,
            i = (0, n.c)(2),
            { confirmation: r } = e
          return null == r
            ? null
            : (i[0] !== r ? ((t = (0, s.jsx)(y, { ...r })), (i[0] = r), (i[1] = t)) : (t = i[1]), t)
        },
      },
    )
  },
  sF0J(e, t, i) {
    var s = i("SKgO"),
      n = i("ASxG"),
      r = i("sS8e")
    let a = n
      .Ikc({
        context: s.B7.optional(),
        isVisible: n.zMY().optional(),
        prompt: n.YjP().trim().min(1),
        title: n.YjP().trim().min(1).max(250).optional(),
      })
      .strip()
    i.d(
      t,
      { Bt: () => 32768, PC: () => s.PC, pc: () => s.pc },
      {
        qY: function (e) {
          let { context: t, prompt: i } = e
          return null == t
            ? i
            : `${i}

Current widget context (JSON):
${(0, s.pc)(t)}`
        },
        tu: function (e) {
          let t = a.safeParse(e)
          if (!t.success) throw (0, r.zF)("Invalid follow-up message", -32602)
          return t.data
        },
      },
    )
  },
  Yshm(e, t, i) {
    var s = i("ASxG")
    let n = s.YjP().regex(/^[A-Za-z0-9_-]{1,128}$/),
      r = s
        .Ikc({ connectedPluginIds: s.YOg(s.YjP()).optional(), declinedPluginIds: s.YOg(s.YjP()).optional() })
        .catchall(s.Pq9()),
      a = s.Ikc({ pluginId: s.YjP().min(1), suggestionId: n.optional() }),
      o = s.Ikc({
        type: s.euz("event"),
        label: s.euz("chatgpt_plugin_management_suggestion_impression"),
        payload: s.Ikc({
          remote_plugin_id: s.YjP().min(1).max(256),
          plugin_ids: s
            .YOg(s.YjP().min(1).max(256))
            .min(1)
            .max(10)
            .optional()
            .catch(void 0),
          suggestion_id: n,
        }),
      }),
      l = o.extend({
        label: s.euz("chatgpt_plugin_management_suggestion_shown"),
        payload: o.shape.payload.extend({
          suggestion_id: n.optional(),
          plugin_ids: s.YOg(s.YjP().min(1).max(256)).min(1).max(10),
        }),
      }),
      d = s.gMt("label", [o, l]),
      c = s.Ikc({
        kind: s.euz("plugin_suggestions"),
        version: s.euz(1),
        suggestions: s.YOg(s.Ikc({ plugin_id: s.YjP().min(1), display_name: s.YjP().min(1) })),
      }),
      u = s.Ikc({
        "openai/plugin_suggestion_id": n.optional(),
        "openai/plugin_suggestion_connector_ids": s
          .g1P(s.YjP(), s.YjP().min(1))
          .optional()
          .catch(void 0),
      })
    i.d(t, {}, { H2: u, Jq: c, Jt: a, Yn: r, gt: d })
  },
  LGZt(e, t, i) {
    var s = i("meUz")
    i.d(
      t,
      {},
      {
        A: function (e, t, i = (0, s.t$5)(t)) {
          let n = document.createElement(e)
          if (n instanceof HTMLIFrameElement)
            (n.setAttribute("sandbox", "allow-scripts allow-same-origin"),
              n.setAttribute("referrerpolicy", "no-referrer"))
          else {
            let e = document.createElement("style")
            ;((e.textContent = "iframe { border-radius: inherit; }"), n.shadowRoot?.append(e))
          }
          return (n.setAttribute("partition", i), n)
        },
      },
    )
  },
  fj7z(e, t, i) {
    var s = i("fo2r"),
      n = i("OWtl"),
      r = i("BVdX")
    let a = (0, s.vP)(n.u, () => null),
      o = (0, s.bD)(n.u, (e) => null),
      l = (0, s.bD)(n.u, (e) => null)
    function d(e, t, i) {
      ;(e.set(o, t, i.generateMemories), e.set(l, t, i.useMemories))
    }
    i.d(
      t,
      {},
      {
        C1: o,
        To: function (e, t, i, s, n) {
          ;(d(e, t, i ?? (0, r.Y)(s)), (void 0 === n || e.get(a) === n) && e.set(a, null))
        },
        Wk: l,
        a9: d,
        bz: a,
      },
    )
  },
  TxRk(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57"),
      a = i("AApV"),
      o = i("HgLj"),
      l = i("g04e"),
      d = i("GEfM")
    let c = (0, a.memo)(function ({ className: e, icon: t, iconSizing: i = "slot" }) {
      let s = (0, r.A)(d.A.Icon, "slot" === i && d.A.SlotSizedIcon, e)
      return (0, a.isValidElement)(t)
        ? (0, a.cloneElement)(t, { className: (0, r.A)(s, t.props.className) })
        : (0, a.createElement)(t, { className: s })
    })
    i.d(
      t,
      {},
      {
        OQ: c,
        hG: function ({ appearance: e, children: t }) {
          return "underlined-text" === e
            ? (0, a.cloneElement)(t, { className: (0, r.A)(t.props.className, d.A.UnderlinedText) })
            : t
        },
        q3: function (e) {
          let t,
            i,
            u,
            f,
            p,
            m,
            h,
            g,
            _,
            v,
            y,
            b,
            x,
            w,
            j,
            k,
            A,
            P,
            S,
            I,
            M,
            C,
            T,
            E,
            N,
            D,
            q,
            F = (0, n.c)(58)
          F[0] !== e
            ? (({
                className: u,
                children: i,
                appearance: b,
                brandColor: t,
                dataAttributes: f,
                fontWeight: x,
                icon: p,
                iconClassName: m,
                iconSizing: w,
                iconSlotProps: h,
                interactive: j,
                labelClassName: g,
                layout: k,
                ref: _,
                style: y,
                tone: A,
                underlineOnHover: P,
                ...v
              } = e),
              (F[0] = e),
              (F[1] = t),
              (F[2] = i),
              (F[3] = u),
              (F[4] = f),
              (F[5] = p),
              (F[6] = m),
              (F[7] = h),
              (F[8] = g),
              (F[9] = _),
              (F[10] = v),
              (F[11] = y),
              (F[12] = b),
              (F[13] = x),
              (F[14] = w),
              (F[15] = j),
              (F[16] = k),
              (F[17] = A),
              (F[18] = P))
            : ((t = F[1]),
              (i = F[2]),
              (u = F[3]),
              (f = F[4]),
              (p = F[5]),
              (m = F[6]),
              (h = F[7]),
              (g = F[8]),
              (_ = F[9]),
              (v = F[10]),
              (y = F[11]),
              (b = F[12]),
              (x = F[13]),
              (w = F[14]),
              (j = F[15]),
              (k = F[16]),
              (A = F[17]),
              (P = F[18]))
          let R = void 0 === b ? "inline-mention" : b,
            O = void 0 === x ? "medium" : x,
            U = void 0 === w ? "slot" : w,
            z = void 0 !== j && j,
            L = void 0 === k ? "inline-flow" : k,
            B = void 0 === A ? "accent" : A,
            W = void 0 === P ? z : P,
            G = (0, a.useRef)(null)
          ;(F[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((S = () => {
                ;(0, l.t)(G.current)
              }),
              (F[19] = S))
            : (S = F[19]),
            F[20] !== i ? ((I = [i]), (F[20] = i), (F[21] = I)) : (I = F[21]),
            (0, a.useLayoutEffect)(S, I),
            F[22] !== _ ? ((M = (0, o.P)(_, G)), (F[22] = _), (F[23] = M)) : (M = F[23]))
          let K = "thumbnail" === L && "inline-flex px-1 py-0 align-middle"
          F[24] !== u || F[25] !== K
            ? ((C = (0, r.A)(d.A.Mention, K, u)), (F[24] = u), (F[25] = K), (F[26] = C))
            : (C = F[26])
          let Q = null == t ? void 0 : "",
            V = z ? "" : void 0,
            H = z ? "" : void 0,
            Y = W ? "" : void 0
          ;(F[27] !== t || F[28] !== y
            ? ((T = (function ({ brandColor: e, style: t }) {
                return null == e && t?.color == null
                  ? t
                  : { ...t, color: void 0, "--inline-mention-base-color": e, "--inline-mention-color": t?.color }
              })({ brandColor: t, style: y })),
              (F[27] = t),
              (F[28] = y),
              (F[29] = T))
            : (T = F[29]),
            F[30] !== p || F[31] !== m || F[32] !== U || F[33] !== h || F[34] !== L
              ? ((E =
                  null == p
                    ? null
                    : (0, s.jsx)("span", {
                        ...h,
                        className: (0, r.A)(
                          d.A.IconContainer,
                          "slot" === U && "thumbnail" !== L && d.A.SlotSizedIconContainer,
                          "thumbnail" === L && "inline-flex size-8 overflow-hidden rounded-full",
                        ),
                        children: (0, s.jsx)(c, { className: m, icon: p, iconSizing: U }),
                      })),
                (F[30] = p),
                (F[31] = m),
                (F[32] = U),
                (F[33] = h),
                (F[34] = L),
                (F[35] = E))
              : (E = F[35]))
          let $ = "thumbnail" === L && "hidden"
          return (
            F[36] !== g || F[37] !== $
              ? ((N = (0, r.A)(d.A.Label, $, g)), (F[36] = g), (F[37] = $), (F[38] = N))
              : (N = F[38]),
            F[39] !== i || F[40] !== N
              ? ((D = (0, s.jsx)("span", { className: N, children: i })), (F[39] = i), (F[40] = N), (F[41] = D))
              : (D = F[41]),
            F[42] !== R ||
            F[43] !== f ||
            F[44] !== O ||
            F[45] !== L ||
            F[46] !== v ||
            F[47] !== M ||
            F[48] !== C ||
            F[49] !== Q ||
            F[50] !== V ||
            F[51] !== H ||
            F[52] !== Y ||
            F[53] !== T ||
            F[54] !== E ||
            F[55] !== D ||
            F[56] !== B
              ? ((q = (0, s.jsxs)("span", {
                  ...v,
                  ...f,
                  ref: M,
                  className: C,
                  "data-appearance": R,
                  "data-brand-color": Q,
                  "data-font-weight": O,
                  "data-layout": L,
                  "data-interactive": V,
                  "data-inline-mention-interactive": H,
                  "data-tone": B,
                  "data-underline-on-hover": Y,
                  style: T,
                  children: [E, D],
                })),
                (F[42] = R),
                (F[43] = f),
                (F[44] = O),
                (F[45] = L),
                (F[46] = v),
                (F[47] = M),
                (F[48] = C),
                (F[49] = Q),
                (F[50] = V),
                (F[51] = H),
                (F[52] = Y),
                (F[53] = T),
                (F[54] = E),
                (F[55] = D),
                (F[56] = B),
                (F[57] = q))
              : (q = F[57]),
            q
          )
        },
        vt: function (e) {
          let t,
            i,
            r,
            o = (0, n.c)(5),
            { children: c } = e,
            u = (0, a.useRef)(null)
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = () => {
                  ;(0, l.t)(u.current)
                }),
                (o[0] = t))
              : (t = o[0]),
            o[1] !== c ? ((i = [c]), (o[1] = c), (o[2] = i)) : (i = o[2]),
            (0, a.useLayoutEffect)(t, i),
            o[3] !== c
              ? ((r = (0, s.jsx)("span", { ref: u, className: d.A.Text, children: c })), (o[3] = c), (o[4] = r))
              : (r = o[4]),
            r
          )
        },
      },
    )
  },
  g04e(e, t, i) {
    let s = "mention-content-change"
    i.d(
      t,
      {},
      {
        R: s,
        t: function (e) {
          e?.dispatchEvent(new Event(s, { bubbles: !0 }))
        },
      },
    )
  },
  GlQn(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("Uokk")
    function a(e) {
      let t,
        i = (0, n.c)(6),
        { reason: a, field: o, part: l, showLabel: d, endWithPeriod: c } = e,
        u = void 0 === d || d,
        f = void 0 !== c && c,
        p = a ?? "unknown"
      return (
        "invalid_url" === a &&
          ["image_url", "image_link", "additional_image_urls", "additional_image_link"].includes(o.split(".")[0]) &&
          (p = "unsupported_image_url"),
        "currency_mismatch" === a &&
          ["price", "price_currency", "currency", "shop_currency"].includes(o) &&
          (p = "processing_currency_mismatch"),
        "type" === a &&
          (["title", "name", "brand", "description", "seller_name"].includes(o)
            ? (p = "text_type")
            : ["price", "sale_price", "shipping_price"].includes(o)
              ? (p = "price_type")
              : "item_id" === o && (p = "identifier_type")),
        "unsupported_value" === a && "availability" === o && (p = "gmc_availability"),
        "too_long" === a &&
          ["title", "description"].includes(o) &&
          (p = "title" === o ? "title_too_long" : "description_too_long"),
        i[0] !== f || i[1] !== o || i[2] !== p || i[3] !== l || i[4] !== u
          ? ((t =
              "cause" === l
                ? (0, s.jsx)(r.A, {
                    id: "businessProfiles.activity.examples.reasonCausePunctuation",
                    defaultMessage:
                      "<strong>Why:</strong> {reason, select, unverified_product_domain {The domain in {field} was not verified for this profile when this row was checked} product_domain_outside_profile {The domain in {field} was outside this profile's allowed domains when this row was checked} invalid_landing_page_url {{field} is not a valid product page URL} invalid_url {{field} is not a valid URL} unsupported_image_url {{field} contains an invalid or unsupported image URL} missing {A required value for {field} is missing} none {{field} has no value} text_type {{field} must contain text} price_type {{field} has the wrong data type for a price} identifier_type {{field} has the wrong data type for a product identifier} type {{field} has the wrong data type} gmc_availability {{field} is not a supported Google Merchant Center availability value} unsupported_value {{field} contains a value that is not supported} invalid_condition {{field} is not a supported product condition} invalid_price {{field} is not a valid price} invalid_availability {{field} is not a supported availability value} invalid_bool {{field} is not a valid true/false value} expected_price_with_currency {{field} is missing a valid amount or currency} expected_google_iso_8601 {{field} is not a supported date and time} expected_iso_8601 {{field} contains an invalid date or time} expected_start_end_range {{field} must contain both a start and an end date} start_must_precede_end {The start date in {field} is not earlier than the end date} requires_sale_price {{field} was supplied without a sale_price} required_for_preorder_or_backorder {{field} is required for products on preorder or backorder} requires_gtin_or_mpn {A product identifier is required because identifier_exists is not false} invalid_dimensions {{field} does not match the required dimensions structure} title_too_long {{field} exceeds the 150-character limit} description_too_long {{field} exceeds the 5,000-character limit} too_long {{field} exceeds its character limit} invalid_amount {{field} contains an invalid price amount} non_positive_amount {{field} contains a price amount that is zero or negative} currency_mismatch {{field} uses a different currency from the regular price} must_be_less_than_price {{field} is equal to or higher than the regular price} conflicting_alias {Multiple fields provide conflicting values for {field}} conflicting_target_country {target_country is not included in target_countries} userinfo_not_allowed {{field} contains a URL with a username or password} invalid_country {{field} contains an invalid country code} invalid_country_list {{field} does not contain a supported list of country codes} unsupported_country {Product targeting does not match the countries allowed for this feed} processing_currency_mismatch {{field} uses a currency that is not allowed for this feed} no_eligible_products {No eligible products could be read from this row} skip_file {This product sample could not be processed} invalid {{field} failed validation, but no more specific reason was saved} other {No specific validation reason was saved for {field}}}{endWithPeriod, select, yes {. } other {}}",
                    values: {
                      endWithPeriod: f ? "yes" : "no",
                      reason: p,
                      field: o,
                      strong: (e) => (u ? (0, s.jsx)("strong", { children: e }, "strong") : null),
                    },
                  })
                : (0, s.jsx)(r.A, {
                    id: "businessProfiles.activity.examples.reasonAction",
                    defaultMessage:
                      '<strong>How to fix:</strong> {reason, select, unverified_product_domain {Review the selected profile and its website. If they match your product URLs, contact support to resolve domain verification before trying again} product_domain_outside_profile {Use product URLs belonging to the selected profile, or upload to the matching profile} invalid_landing_page_url {Use a complete HTTP or HTTPS product page URL without credentials, spaces or invalid characters} invalid_url {Use a complete URL such as https://example.com/products/item. Replace spaces with %20} unsupported_image_url {Use a direct HTTP or HTTPS image URL, such as https://example.com/images/item%201.jpg. Replace spaces with %20} missing {Supply a value for {field}} none {Supply a non-empty value for {field}} text_type {Use text for {field}. In JSONL, put the text in a quoted string instead of an object or array} price_type {Use an amount with a currency, such as 12.99 USD. In JSONL, write it as a quoted string} identifier_type {Use a product identifier such as SKU-123. In JSONL, put a text identifier in a quoted string} type {Use the data type specified for {field} in the file requirements} gmc_availability {Use in_stock, out_of_stock, preorder or backorder for Google Merchant Center feeds} unsupported_value {Choose one of the allowed values for {field} in the file requirements} invalid_condition {Use new, refurbished or used} invalid_price {Enter an amount and currency, such as 12.99 USD} invalid_availability {Use in_stock, out_of_stock, pre_order, backorder or unknown} invalid_bool {Use true or false} expected_price_with_currency {Enter an amount and currency, such as 12.99 USD} expected_google_iso_8601 {Use an ISO 8601 date and time with a timezone, such as 2026-10-06T12:00:00Z} expected_iso_8601 {Use a valid ISO 8601 date and time, such as 2026-10-06T12:00:00Z} expected_start_end_range {Separate the start and end with a slash, such as 2026-10-06T12:00:00Z/2026-10-07T12:00:00Z} start_must_precede_end {Set the end date later than the start date} requires_sale_price {Add a valid sale_price, or remove sale_price_effective_date} required_for_preorder_or_backorder {Add availability_date with the expected availability date, such as 2026-10-06T12:00:00Z} requires_gtin_or_mpn {Supply a valid gtin or mpn. Set identifier_exists to false only if the product has neither identifier} invalid_dimensions {Supply at least two positive numeric dimensions: length, width or height. Set unit to in, cm, ft, m or mm, and remove extra keys} title_too_long {Shorten title to 150 characters or fewer} description_too_long {Shorten description to 5,000 characters or fewer} too_long {Shorten {field} to the character limit in the field requirements} invalid_amount {Enter a finite numeric amount, such as 12.99} non_positive_amount {Enter a price amount greater than zero} currency_mismatch {Use the same currency for the sale price and regular price} must_be_less_than_price {Set the sale price below the regular price} conflicting_alias {Keep one field name, or give the alias fields the same value} conflicting_target_country {Set target_country to a country listed in target_countries, or remove target_country to use the declared list. Use only countries allowed by this feed} userinfo_not_allowed {Remove the username and password from the URL} invalid_country {Use an uppercase two-letter country code supported by this feed, such as CA or GB. Use GB, not UK, for the United Kingdom} invalid_country_list {Use an array such as ["CA", "GB"] in JSONL, or CA,GB in a quoted CSV cell. Use only country codes supported by this feed} unsupported_country {Check target_countries and any overriding target_country against this feed\u2019s allowed countries. Use the intended market, for example CA for Canada. If they already match, ask OpenAI to check the feed configuration} processing_currency_mismatch {Use a currency allowed by this feed. If you change currencies, convert the amount too. If the source currency is correct, ask OpenAI to verify the feed configuration} no_eligible_products {Check the required fields and format. If they are correct, contact OpenAI to check the feed configuration} skip_file {Check the file format and required fields, then validate again} other {Check {field} against the linked file requirements. If its value is already valid, share the available feed details with OpenAI support}}',
                    values: {
                      reason: p,
                      field: o,
                      strong: (e) => (u ? (0, s.jsx)("strong", { children: e }, "strong") : null),
                    },
                  })),
            (i[0] = f),
            (i[1] = o),
            (i[2] = p),
            (i[3] = l),
            (i[4] = u),
            (i[5] = t))
          : (t = i[5]),
        t
      )
    }
    i.d(
      t,
      {},
      {
        P: a,
        s: function (e) {
          let t,
            i = (0, n.c)(2)
          return (
            i[0] !== e
              ? ((t = (0, s.jsxs)("ul", {
                  className: "flex list-disc flex-col gap-2 ps-5 text-sm text-secondary select-text",
                  children: [
                    (0, s.jsx)("li", { children: (0, s.jsx)(a, { ...e, part: "cause" }) }),
                    (0, s.jsx)("li", { children: (0, s.jsx)(a, { ...e, part: "action" }) }),
                  ],
                })),
                (i[0] = e),
                (i[1] = t))
              : (t = i[1]),
            t
          )
        },
      },
    )
  },
  JYBD(e, t, i) {
    var s = i("niyd"),
      n = i("fo2r"),
      r = i("AApV"),
      a = i("ASxG"),
      o = i("OWtl"),
      l = i("AzgD"),
      d = i("UbDh")
    let c = "business-profiles:ad-account-lifecycle:v1",
      u = "bp_connection_lifecycle",
      f = a.Ikc({
        authority: a.Ikc({ accountId: a.YjP().min(1), userId: a.YjP().min(1), profileId: a.YjP().min(1) }),
        adAccountId: a.YjP().min(1).max(2304),
        action: a.k5n(["disconnect", "reconnect"]),
        operationId: a.uRe(),
        expectedPrimaryRevision: a.YjP().min(1).max(256),
        expiresAt: a.aig(),
        path: a.YjP().min(1),
      }),
      p = a.YOg(f).max(20),
      m = (0, n.vP)(o.u, k, { getServerSnapshot: () => [] })
    function h(e, t) {
      return e?.business_profile_id === t.profileId &&
        "business-profile-ad-account-lifecycle-v1" === e.connection_lifecycle_protocol
        ? e.ad_account_lifecycle
        : void 0
    }
    function g(e, t, i) {
      return h(e, t)?.[i]
    }
    function _(e, t) {
      let i = f.parse({ ...t, path: window.location.pathname, expiresAt: Date.now() + 6e5 })
      ;(e.set(m, (e) => [...e.filter((e) => !j(e, t)).slice(-19), i]), A(e))
    }
    function v(e) {
      return [e.adAccountId, e]
    }
    function y(e) {
      return e.expiresAt
    }
    function b() {
      return Date.now()
    }
    function x(e, t) {
      return (
        "reconnect" === e.action &&
        "connected" === t.state &&
        t.completed_reconnect_operation_id === e.operationId &&
        t.completed_reconnect_expected_primary_revision === e.expectedPrimaryRevision
      )
    }
    function w(e, t) {
      let i = "disconnect" === e.action ? "connected" : "disconnected",
        s = "disconnect" === e.action ? "disconnecting" : "reconnecting"
      return t.state === s && t.operation_id === e.operationId
        ? t.expected_primary_revision === e.expectedPrimaryRevision ||
            ("disconnect" === e.action && e.expectedPrimaryRevision === `confirm-v1:${t.expected_primary_revision}`)
        : x(e, t) ||
            (t.state === i && null == t.operation_id && t.expected_primary_revision === e.expectedPrimaryRevision)
    }
    function j(e, t) {
      return (0, d.Kk)(e.authority, t.authority) && e.adAccountId === t.adAccountId
    }
    function k() {
      try {
        let e = window.sessionStorage.getItem(c),
          t = null == e ? void 0 : p.safeParse(JSON.parse(e))
        return t?.success ? t.data.filter((e) => e.expiresAt > Date.now() && e.expiresAt <= Date.now() + 6e5) : []
      } catch {
        return []
      }
    }
    function A(e) {
      try {
        return (window.sessionStorage.setItem(c, JSON.stringify(e.get(m))), !0)
      } catch {
        return !1
      }
    }
    i.d(
      t,
      {},
      {
        Cv: function (e, t) {
          if ((_(e, t), !A(e))) return null
          let i = new URL(window.location.href)
          return (i.searchParams.set(u, t.operationId), `${i.pathname}${i.search}${i.hash}`)
        },
        Eq: function (e, t) {
          return e
            .get(m)
            .some(
              (e) =>
                j(e, t) &&
                e.action === t.action &&
                e.operationId === t.operationId &&
                e.expectedPrimaryRevision === t.expectedPrimaryRevision &&
                e.expiresAt > Date.now(),
            )
        },
        Gk: _,
        Hy: function (e, t) {
          ;(e.set(m, (e) => (0, l.Z)(e, (e) => !j(e, t) || e.operationId !== t.operationId)), A(e))
        },
        Q1: function (e, t) {
          let i,
            a,
            o,
            l = (0, s.c)(7),
            c = (0, n.Ul)(m),
            [u, f] = (0, r.useState)(b)
          l[0] !== e || l[1] !== u || l[2] !== t
            ? ((i = (i) =>
                "disconnect" === i.action &&
                i.expiresAt > u &&
                (0, d.Kk)(i.authority, e) &&
                g(t, e, i.adAccountId)?.state === "disconnected"),
              (l[0] = e),
              (l[1] = u),
              (l[2] = t),
              (l[3] = i))
            : (i = l[3])
          let p = c.filter(i),
            h = Math.min(...p.map(y))
          return (
            l[4] !== h
              ? ((a = () => {
                  if (!Number.isFinite(h)) return
                  let e = window.setTimeout(() => f(Date.now()), Math.max(0, h - Date.now()))
                  return () => window.clearTimeout(e)
                }),
                (o = [h]),
                (l[4] = h),
                (l[5] = a),
                (l[6] = o))
              : ((a = l[5]), (o = l[6])),
            (0, r.useEffect)(a, o),
            new Map(p.map(v))
          )
        },
        Qw: g,
        S0: function (e, t, i) {
          let r,
            a = (0, s.c)(9),
            o = (0, n.Ul)(m)
          if (a[0] !== t || a[1] !== e || a[2] !== i || a[3] !== o) {
            let s
            ;(a[5] !== t || a[6] !== e || a[7] !== i
              ? ((s = (s) => (0, d.Kk)(s.authority, e) && s.adAccountId === t && null != i && x(s, i)),
                (a[5] = t),
                (a[6] = e),
                (a[7] = i),
                (a[8] = s))
              : (s = a[8]),
              (r = o.find(s)),
              (a[0] = t),
              (a[1] = e),
              (a[2] = i),
              (a[3] = o),
              (a[4] = r))
          } else r = a[4]
          return r
        },
        dS: function (e, t) {
          return 1 !== t.getAll(u).length
            ? null
            : (k().find(
                (i) => i.operationId === t.get(u) && i.path === window.location.pathname && (0, d.Kk)(i.authority, e),
              ) ?? null)
        },
        iK: x,
        o3: w,
        ok: h,
        pK: function (e, t, i, s) {
          let n = e
            .get(m)
            .find(
              (e) =>
                (0, d.Kk)(e.authority, t) && e.adAccountId === i && e.expiresAt > Date.now() && w(e, s) && !x(e, s),
            )
          return null != n
            ? n
            : {
                authority: { ...t },
                adAccountId: i,
                action: "connected" === s.state || "disconnecting" === s.state ? "disconnect" : "reconnect",
                operationId: s.operation_id ?? crypto.randomUUID(),
                expectedPrimaryRevision: s.expected_primary_revision,
              }
        },
        rc: u,
      },
    )
  },
  VNnP(e, t, i) {
    var s = i("LrxN"),
      n = i("yGJW")
    function r(e, t, i, r, a) {
      if (null != i && i.userId === t.userId && (null == t.profileId || i.businessProfileId === t.profileId))
        try {
          ;(0, n.yy)(
            e,
            s.E5,
            {
              flowId: i.flowId,
              adAccountId: i.adAccountId,
              businessProfileId: i.businessProfileId ?? void 0,
              step: r,
              outcome: a,
            },
            void 0,
            void 0,
            { expectedUserId: t.userId, expectedAccountId: t.accountId },
          )
        } catch {}
    }
    i.d(t, { DN: () => r, He: () => s.ew, p9: () => s.k4 })
  },
  kvmP(e, t, i) {
    var s = i("kjzf"),
      n = i("fo2r"),
      r = i("meUz"),
      a = i("Kwur"),
      o = i("OWtl"),
      l = i("W7Gu"),
      d = i("FQ6U")
    function c({ accountId: e, profileId: t, userId: i }) {
      return ["business-profiles", e, t, "linked-ad-account", i]
    }
    let u = (0, n.vU)(o.u, (e) => {
      let { accountId: t, profileId: i, userId: n } = e
      return {
        queryKey: c(e),
        queryFn:
          null == n
            ? s.hT
            : ({ signal: e }) =>
                (async function ({ accountId: e, profileId: t, userId: i }, s) {
                  let n = await a.Request.safeGet(
                    "/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts",
                    {
                      parameters: { path: { business_profile_id: t }, query: { view: "linked" } },
                      additionalHeaders: { "ChatGPT-Account-ID": e, [r.zBc]: e, "x-openai-use-sheep": "1" },
                      expectedIdentity: { accountId: e, userId: i },
                      expectedErrorStatuses: [401, 403, 404, 422, 503],
                      authRecovery: "passive",
                      signal: s,
                    },
                  )
                  if (n.business_profile_id !== t) throw Error("Linked ad account belongs to a different profile")
                  return n.accounts[0]?.id ?? null
                })({ accountId: t, profileId: i, userId: n }, e),
        ...l.I,
        staleTime: 3e5,
        gcTime: 9e5,
        retry: !1,
      }
    })
    i.d(
      t,
      {},
      {
        Rb: function (e, t) {
          return e.can_manage && ("public" === e.scope || ("internal_only" === e.scope && (0, r.DX9)(t)))
        },
        VX: c,
        Zp: u,
        oC: async function ({ accountId: e, profileId: t, userId: i }, s) {
          let n = new Map(),
            o = new Set(),
            l = !1
          for (let c of ["linked", "candidates"]) {
            let u,
              f = new Set()
            do {
              let p = (n) =>
                  a.Request.safeGet("/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts", {
                    parameters: {
                      path: { business_profile_id: t },
                      query: { view: c, ...(n ? { pagination: !0, cursor: u } : {}) },
                    },
                    additionalHeaders: { "ChatGPT-Account-ID": e, [r.zBc]: e, "x-openai-use-sheep": "1" },
                    expectedIdentity: { accountId: e, userId: i },
                    expectedErrorStatuses: [400, 401, 403, 404, 422, 503],
                    authRecovery: "passive",
                    cache: "no-store",
                    signal: s,
                  }),
                m = await ("linked" === c ? p(!1) : (0, d.wc)(u, p))
              if (m.business_profile_id !== t) throw Error("Ad accounts belong to a different profile")
              for (let e of m.secondary_ad_account_ids ?? []) (o.add(e), n.delete(e) && (l = !0))
              if ("candidates" === c && !m.can_connect) {
                if (!u && n.size > 0) return [...n.values()]
                throw Error("Ad account connection is unavailable")
              }
              for (let e of m.accounts) {
                if (o.has(e.id) || e.connection_pending || e.admin_enrollment_pending) {
                  ;(o.add(e.id), n.delete(e.id), (l = !0))
                  continue
                }
                n.has(e.id) || n.set(e.id, { id: e.id, name: e.name ?? e.id, linked: "linked" === c })
              }
              if ((u = m.next_cursor ?? void 0) && ("linked" === c || f.has(u) || f.size >= 99))
                throw Error("Ad account list is incomplete")
              u && f.add(u)
            } while (u)
          }
          if (!n.size && l) throw Error("No eligible primary ad account")
          return [...n.values()]
        },
      },
    )
  },
  FQ6U(e, t, i) {
    var s = i("fo2r"),
      n = i("meUz"),
      r = i("ASxG"),
      a = i("SPnB"),
      o = i("Kwur"),
      l = i("OWtl"),
      d = i("eShZ"),
      c = i("W7Gu"),
      u = i("JYBD"),
      f = i("UbDh")
    function p(e) {
      return e?.connection_pending === !0 || e?.admin_enrollment_pending === !0
    }
    let m = (0, s.vU)(
        l.u,
        ({
          authority: { accountId: e, userId: t, profileId: i },
          separateConnectionRecovery: s,
          passive: r,
          selectedAdAccountId: a,
          handoffFlowId: l,
        }) => ({
          queryKey: [
            "business-profiles",
            e,
            i,
            "ad-accounts",
            t,
            ...(s ? ["separate-recovery"] : []),
            "connection-lifecycle-v1",
            ...(r ? ["passive"] : []),
            ...(null == a ? [] : [a]),
            ...(null == l ? [] : ["ads-manager-handoff", l]),
          ],
          queryFn: ({ signal: l }) =>
            v(
              (d, c) =>
                o.Request.safeGet("/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts", {
                  parameters: {
                    path: { business_profile_id: i },
                    query: {
                      ...(s ? { include_connection_recovery: !1 } : {}),
                      ...(c ? { include_admin_enrollment_recovery: !0 } : {}),
                      ...(d ? { include_connection_lifecycle: !0, ...(null == a ? {} : { ad_account_id: a }) } : {}),
                    },
                  },
                  additionalHeaders: { "ChatGPT-Account-ID": e, [n.zBc]: e, "x-openai-use-sheep": "1" },
                  expectedIdentity: { accountId: e, userId: t },
                  expectedErrorStatuses: [400, 401, 403, 404, 503],
                  ...(r ? { authRecovery: "passive" } : {}),
                  signal: l,
                }),
              { selectedAdAccountId: a, includeEnrollmentRecovery: !s && !r },
            ),
          ...c.I,
          staleTime: 3e5,
          gcTime: 9e5,
          retry: !1,
        }),
      ),
      h = (0, s.vU)(
        l.u,
        ({
          authority: { accountId: e, userId: t, profileId: i },
          separateConnectionRecovery: s,
          handoffFlowId: r,
        }) => ({
          queryKey: [
            "business-profiles",
            e,
            i,
            "ad-account-recovery",
            t,
            ...(s ? ["separate-recovery"] : []),
            "connection-lifecycle-v1",
            ...(null == r ? [] : ["ads-manager-handoff", r]),
          ],
          queryFn: async ({ signal: s }) => {
            let r = await v(
              (r, a) =>
                o.Request.safeGet("/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts", {
                  parameters: {
                    path: { business_profile_id: i },
                    query: {
                      view: "recovery",
                      include_connection_recovery: !0,
                      ...(a ? { include_admin_enrollment_recovery: !0 } : {}),
                      ...(r ? { include_connection_lifecycle: !0 } : {}),
                    },
                  },
                  additionalHeaders: { "ChatGPT-Account-ID": e, [n.zBc]: e, "x-openai-use-sheep": "1" },
                  expectedIdentity: { accountId: e, userId: t },
                  expectedErrorStatuses: [400, 401, 403, 404, 422, 503],
                  signal: s,
                }),
              { includeEnrollmentRecovery: !0 },
            )
            if (!0 !== r.connection_recovery_included)
              throw new d.FetchError("Connection recovery could not be confirmed. Try again.", 503)
            return r
          },
          ...c.I,
          staleTime: 3e5,
          gcTime: 9e5,
          retry: !1,
        }),
      ),
      g = (0, s.N3)(l.u, ({ authority: { accountId: e, userId: t, profileId: i }, separateConnectionRecovery: s }) => ({
        queryKey: [
          "business-profiles",
          e,
          i,
          "ad-account-candidates",
          t,
          ...(s ? ["separate-recovery"] : []),
          "connection-lifecycle-v1",
        ],
        initialPageParam: void 0,
        getNextPageParam: (e) => e.next_cursor ?? void 0,
        queryFn: async ({ pageParam: r, signal: a }) => {
          let l = {
            parameters: { path: { business_profile_id: i } },
            additionalHeaders: { "ChatGPT-Account-ID": e, [n.zBc]: e, "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: e, userId: t },
            expectedErrorStatuses: [400, 401, 403, 404, 422, 503],
            signal: a,
          }
          return _(r, (e) =>
            v(
              (t, i) =>
                o.Request.safeGet("/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts", {
                  ...l,
                  parameters: {
                    path: l.parameters.path,
                    query: {
                      view: "candidates",
                      ...(e ? { pagination: !0, cursor: r } : {}),
                      ...(i ? { include_admin_enrollment_recovery: !0 } : {}),
                      ...(t ? { include_connection_lifecycle: !0 } : {}),
                      ...(s ? { include_connection_recovery: !1 } : {}),
                    },
                  },
                }),
              { includeEnrollmentRecovery: !s },
            ),
          )
        },
        ...c.I,
        staleTime: 3e5,
        gcTime: 9e5,
        retry: !1,
      }))
    async function _(e, t) {
      try {
        return await t(!0)
      } catch (i) {
        if (null != e || !y(i, ["pagination", "cursor"])) throw i
        return t(!1)
      }
    }
    async function v(e, { selectedAdAccountId: t, includeEnrollmentRecovery: i = !1 } = {}) {
      let s = async (i, n) => {
        try {
          return await e(i, n)
        } catch (e) {
          if (n && y(e, ["include_admin_enrollment_recovery"])) return s(i, !1)
          if (i && y(e, ["include_connection_lifecycle", ...(null == t ? [] : ["ad_account_id"])])) return s(!1, n)
          throw e
        }
      }
      return s(!0, i)
    }
    function y(e, t) {
      let i
      if (!d.FetchError.hasStatus(e, 400) || "unknown_parameter" !== e.errorCode) return !1
      try {
        i = JSON.parse(e.message)
      } catch {
        return !1
      }
      let s = r.Ikc({ error: r.Ikc({ code: r.euz("unknown_parameter"), param: r.YjP() }) }).safeParse(i)
      return s.success && t.includes(s.data.error.param)
    }
    i.d(
      t,
      {},
      {
        MQ: function (e, t, i) {
          return (
            !(e?.business_profile_id !== t.profileId || e.accounts.some((e) => e.id === i && p(e))) &&
            ((0, u.Qw)(e, t, i)?.state === "disconnected" ||
              e.ad_account_admin_enrollment_completed_ids?.includes(i) === !0)
          )
        },
        Tw: function (e, t) {
          let { authority: i } = t,
            s = !1,
            n = e.watch(({ get: n }) => {
              let r = n(a.PO),
                { data: o, error: l, hasNextPage: d, isFetching: c } = n(g, t)
              !(0, f.yD)(r, i) &&
                !c &&
                null == l &&
                d &&
                o?.pages.every(
                  (e) => e.business_profile_id === i.profileId && (e.can_connect || !0 === e.can_connect_secondary),
                ) &&
                queueMicrotask(() => {
                  if (s || (0, f.yD)(e.get(a.PO), i)) return
                  let n = e.get(g, t)
                  !n.isFetching && null == n.error && n.hasNextPage && n.fetchNextPage({ cancelRefetch: !1 })
                })
            })
          return () => {
            s || ((s = !0), n(), e.query.cancel(g, t))
          }
        },
        c6: h,
        fI: m,
        kT: p,
        wc: _,
        xP: g,
      },
    )
  },
  HwNs(e, t, i) {
    var s = i("bEwS"),
      n = i("M0sY"),
      r = i("fo2r"),
      a = i("GECF"),
      o = i("Kwur"),
      l = i("w5lF"),
      d = i("eShZ"),
      c = i("C1dV"),
      u = i("nOZk"),
      f = i("YNKM")
    let p = (0, r.z8)("BusinessProfileAgentApiScope", { parent: c.kM }),
      m = (0, r.un)(p, ({ scope: e }) => {
        let t = e.getOwnValue(p),
          i = e.queryClient
        return t.enabled
          ? (function ({ accountId: e, userId: t, profileId: i }, n, r) {
              let a, c
              if (null == t) return null
              let u = { ...(a ? { "OpenAI-Ad-Account": a } : {}), ...(c ? { "OpenAI-Business-Account": c } : {}) },
                p = { path: { business_profile_id: encodeURIComponent(i) }, header: u },
                m = { "ChatGPT-Account-ID": e, ...u },
                h = (0, s.ER)(a),
                g = !1,
                _ = {
                  additionalHeaders: { "ChatGPT-Account-ID": e },
                  expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429],
                  expectedIdentity: { accountId: e, userId: t },
                  retry: "never",
                },
                v = { ..._, additionalHeaders: m },
                y = (e, ...t) => (0, s.Q5)({ ...v, parameters: p, requestBody: e }, ...t),
                b = (0, s.Cy)({
                  getErrorCode: (e) => (e instanceof d.FetchError ? e.errorCode : void 0),
                  getErrorStatus: (e) => (e instanceof d.FetchError ? e.status : void 0),
                  isNetworkFailure: (e) =>
                    e instanceof d.FetchError && "network" === e.errorKind && null == e.responseStatus,
                  getErrorResponse: (e) =>
                    e instanceof d.FetchError && e.diagnosticError instanceof l.rX ? e.diagnosticError.json : void 0,
                  acceptSnapshot(e) {
                    let t = h(e)
                    ;(null == t
                      ? (delete u["OpenAI-Ad-Account"],
                        delete u["OpenAI-Business-Account"],
                        delete m["OpenAI-Ad-Account"],
                        delete m["OpenAI-Business-Account"])
                      : ((u["OpenAI-Ad-Account"] = t), (m["OpenAI-Ad-Account"] = t)),
                      n?.(e))
                  },
                  openGeneratedDraft: (e, t) =>
                    o.Request.safePost(
                      "/shopping/business-profiles/{business_profile_id}/agent-builder/v2/open-generated-draft",
                      { ...v, parameters: p, signal: e, requestBody: t ?? {} },
                    ),
                  operations: {
                    async listCatalogs(e, t) {
                      let s = await o.Request.safeGet("/shopping/business-profiles/{business_profile_id}/feeds", {
                        ...v,
                        parameters: { path: p.path, query: { cursor: e ?? void 0, limit: 100 } },
                        signal: t,
                      })
                      if (s.items.some((e) => e.business_profile_id !== i))
                        throw Error("Profile catalog ownership changed")
                      return {
                        items: s.items.map((e) => ({
                          id: e.feed_id,
                          name: e.display_name ?? "",
                          archived: e.archived,
                        })),
                        nextCursor: s.next_cursor,
                      }
                    },
                    insights: (0, f.i)(i, _, c),
                    async loadInsightsTarget(e) {
                      let t = await o.Request.safeGet(
                        "/shopping/business-profiles/{business_profile_id}/agent-builder/insights/target",
                        { ...v, expectedErrorStatuses: f.a, parameters: p, signal: e },
                      )
                      return null == t.business_agent_id
                        ? null
                        : { businessAgentId: t.business_agent_id, adAccountId: t.ad_account_id ?? null }
                    },
                    load: (e, t) => {
                      let i = () =>
                        o.Request.safeGet("/shopping/business-profiles/{business_profile_id}/agent-builder/v2", {
                          ...(0, s.Q5)({
                            ...v,
                            additionalHeaders: {
                              ...m,
                              ...(t?.offerPrivateDraft && {
                                "X-OpenAI-Business-Profile-Agent-Private-Draft-Version": "1",
                              }),
                            },
                          }),
                          parameters: { ...p, query: { include_preparation: !0 } },
                          signal: e,
                        })
                      if (null == r || g) return i()
                      let n = r(i)
                      return (
                        n.then(
                          () => {
                            g = !0
                          },
                          () => {},
                        ),
                        n
                      )
                    },
                    prepare: (e, t) =>
                      o.Request.safePost("/shopping/business-profiles/{business_profile_id}/agent-builder/v2/prepare", {
                        ...v,
                        additionalHeaders: { ...m, "X-OpenAI-Business-Profile-Agent-Generated-Fields-Version": "1" },
                        parameters: p,
                        signal: t,
                        requestBody: e,
                      }),
                    create: (e, t) =>
                      o.Request.safePost("/shopping/business-profiles/{business_profile_id}/agent-builder/v2/create", {
                        ...(0, s.Q5)(v),
                        parameters: p,
                        signal: t,
                        requestBody: e,
                      }),
                    save: (e, t, ...i) =>
                      o.Request.safePut(
                        "/shopping/business-profiles/{business_profile_id}/agent-builder/v2",
                        y({ draft: e, expectedRevision: t }, ...i),
                      ),
                    publish: (e, ...t) =>
                      o.Request.safePost(
                        "/shopping/business-profiles/{business_profile_id}/agent-builder/v2/publish",
                        y({ expectedRevision: e }, ...t),
                      ),
                    discard: (e, ...t) =>
                      o.Request.safePost(
                        "/shopping/business-profiles/{business_profile_id}/agent-builder/v2/discard",
                        y({ expectedRevision: e }, ...t),
                      ),
                    disable: (e, t) =>
                      o.Request.safePost(
                        "/shopping/business-profiles/{business_profile_id}/agent-builder/v2/disable",
                        y({ expectedRevision: e }, t),
                      ),
                    preview: (e, t, i, s) =>
                      o.Request.safePost(
                        "/shopping/business-profiles/{business_profile_id}/agent-builder/preview",
                        y({ message: e, expectedRevision: t, sessionId: i }, s),
                      ),
                    createChatGPTPreview: (e, t) =>
                      o.Request.safePost(
                        "/shopping/business-profiles/{business_profile_id}/agent-builder/chatgpt-preview",
                        y({ expectedRevision: e }, t),
                      ),
                  },
                })
              return {
                claimDraft:
                  a || c
                    ? void 0
                    : {
                        key: ["business-profiles", e, t, i, "claim-agent-draft"],
                        async read(e) {
                          try {
                            return await o.Request.safeGet(
                              "/shopping/business-profiles/{business_profile_id}/agent-builder/claim-draft",
                              { ..._, parameters: { path: p.path }, signal: e },
                            )
                          } catch (e) {
                            if (
                              d.FetchError.hasStatus(e, 404) &&
                              !e.errorCode &&
                              e.diagnosticError instanceof l.rX &&
                              "Not Found" === e.diagnosticError.detail
                            )
                              return { status: null }
                            throw e
                          }
                        },
                        update: (e) =>
                          o.Request.safePost(
                            "/shopping/business-profiles/{business_profile_id}/agent-builder/claim-draft",
                            { ..._, parameters: { path: p.path }, requestBody: { command: e } },
                          ),
                      },
                usesDevelopmentVerification: !1,
                getRuntime: (e) => (e === i ? b : null),
                verificationQueryKey: [
                  "business-profiles",
                  e,
                  i,
                  "business-agent-verification",
                  t,
                  a ?? null,
                  c ?? null,
                ],
                loadIndustryEligibility: (e) =>
                  o.Request.safeGet(
                    "/shopping/business-profiles/{business_profile_id}/agent-builder/industry-eligibility",
                    { ...v, parameters: p, signal: e },
                  ),
                loadVerification: async (e) => {
                  let t = await o.Request.safeGet(
                    "/shopping/business-profiles/{business_profile_id}/agent-builder/verification",
                    { ...v, parameters: p, signal: e },
                  )
                  return { ...t, challenge_id: t.challenge_id ?? null, url: t.url ?? null }
                },
              }
            })(
              t,
              (s) => {
                ;(e.set(u.A1, s.published && !s.hasUnpublishedChanges),
                  i.setQueryData(
                    ["business-profiles", t.accountId, t.userId, t.profileId, "agent-insights", "snapshot"],
                    (0, n.sI)(s),
                  ))
              },
              (t) => (0, a.gG)(e, "agent_builder", t),
            )
          : null
      })
    i.d(t, {}, { F8: p, XJ: m })
  },
  etIn(e, t, i) {
    i.d(t, { H: () => K })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("pMWZ")
    let a = (0, i("xvF4").a)({
      name: "person-2-badge-plus-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 0.312012, y: 2.54248, width: 19.512085, height: 16.37207 },
        visualBounds: { x: 0.312012, y: 2.54248, width: 19.512085, height: 16.37207 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.312012, y: 2.54248, width: 19.512085, height: 16.37207 },
        center: { x: 10.068054, y: 10.728515 },
        insets: { top: 2.54248, right: 0.175903, bottom: 1.08545, left: 0.312012 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.068054, y: 10.728515 },
          foreground: { x: 10.068054, y: 10.728515 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16.45313 12.17188c0.48437 0 0.875 0.39062 0.875 0.875v1.625h1.625c0.48437 0 0.875 0.39062 0.875 0.875 0 0.46875-0.39063 0.875-0.875 0.875h-1.625v1.625c0 0.46875-0.39063 0.875-0.875 0.875-0.48438 0-0.875-0.40625-0.875-0.875v-1.625h-1.625c-0.48438 0-0.875-0.40625-0.875-0.875 0-0.48438 0.39062-0.875 0.875-0.875h1.625v-1.625c0-0.48438 0.39062-0.875 0.875-0.875z" fill="currentColor"/> <path d="M13.25 10.53125c0.46875 0 0.875 0.39063 0.875 0.875 0 0.48438-0.40625 0.875-0.875 0.875-2.45312 0-4.45312 1.875-4.65625 4.26563-0.04687 0.46875-0.46875 0.82812-0.95312 0.79687-0.46875-0.04687-0.82813-0.46875-0.79688-0.95312 0.29688-3.28125 3.04688-5.85938 6.40625-5.85938z" fill="currentColor"/> <path d="M5.78125 10.42188c0.375 0 0.73438 0.03125 1.07813 0.10937 0.46875 0.09375 0.76562 0.5625 0.67187 1.03125-0.09375 0.46875-0.5625 0.78125-1.03125 0.67188-0.23437-0.04688-0.46875-0.0625-0.71875-0.0625-1.95312 0-3.5625 1.5-3.71875 3.40625-0.04687 0.48437-0.46875 0.84375-0.95312 0.79687-0.48438-0.04687-0.82813-0.46875-0.79688-0.95312 0.25-2.79688 2.60938-5 5.46875-5z" fill="currentColor"/> <path d="M13.25 2.54688c2.04688 0 3.71875 1.67187 3.71875 3.73437 0 2.0625-1.67187 3.71875-3.71875 3.71875-2.0625 0-3.73437-1.65625-3.73437-3.71875 0-2.0625 1.67187-3.73437 3.73437-3.73437zM13.25 4.29688c-1.10937 0-1.98437 0.89062-1.98437 1.98437 0 1.09375 0.875 1.96875 1.98437 1.96875 1.09375 0 1.96875-0.875 1.96875-1.96875 0-1.09375-0.875-1.98437-1.96875-1.98437z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M5.60938 3.28125c1.79687 0 3.26562 1.45313 3.26562 3.25 0 1.79688-1.46875 3.26563-3.26562 3.26563-1.79688 0-3.25-1.46875-3.25-3.26563 0-1.79687 1.45312-3.25 3.25-3.25zM5.60938 5.03125c-0.82813 0-1.5 0.67188-1.5 1.5 0 0.82813 0.67187 1.51563 1.5 1.51563 0.82812 0 1.51562-0.6875 1.51562-1.51563 0-0.82812-0.67187-1.5-1.51562-1.5z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var o = i("V6y6"),
      l = i("zoXj"),
      d = i("Qj3r"),
      c = i("wBBm"),
      u = i("fo2r"),
      f = i("meUz"),
      p = i("AApV"),
      m = i("H5Qk"),
      h = i("VsZQ"),
      g = i("Uokk"),
      _ = i("To5n"),
      v = i("CLax"),
      y = i("h6fL"),
      b = i("bRUC"),
      x = i("Kwur"),
      w = i("fd5U"),
      j = i("ygO2"),
      k = i("fUne"),
      A = i("mUDD"),
      P = i("MrQ5"),
      S = i("ZtSy"),
      I = i("HOLv"),
      M = i("bVeK"),
      C = i("RNul"),
      T = i("SGsN"),
      E = i("bAhY"),
      N = i("nsuH"),
      D = i("OWtl"),
      q = i("rvFo"),
      F = i("eShZ"),
      R = i("iC84"),
      O = i("KPxr"),
      U = i("mRB3"),
      z = i("tIVW"),
      L = i("hxkE"),
      B = i("hZoE"),
      W = i("jwaH")
    let G = (0, m.YK)({
      deleteDraft: { id: "businessProfiles.actions.deleteDraft", defaultMessage: "Delete draft" },
      confirmTitle: { id: "businessProfiles.actions.deleteDraft.confirmTitle", defaultMessage: "Delete this draft?" },
      confirmDescription: {
        id: "businessProfiles.actions.deleteDraft.confirmDescription",
        defaultMessage: "If you decide to create this business in ChatGPT again later, you\u2019ll need to start over.",
      },
      confirmDelete: { id: "businessProfiles.actions.deleteDraft.confirmDelete", defaultMessage: "Yes, delete draft" },
      cancelDelete: { id: "businessProfiles.actions.deleteDraft.cancelDelete", defaultMessage: "Cancel" },
      deletingDraft: { id: "businessProfiles.actions.deletingDraft", defaultMessage: "Deleting draft\u2026" },
      deleteError: {
        id: "businessProfiles.actions.deleteDraft.errorReason",
        defaultMessage:
          "{reason, select, changed {This draft has changed. Refresh the page and try again.} unavailable {Please try again later.} missing {This draft is no longer available. Refresh the page.} signedOut {Sign in again to delete this draft.} forbidden {You don\u2019t have access to delete this draft.} rateLimited {Too many requests. Wait a moment and try again.} timedOut {The request timed out. Please try again.} unconfirmed {Couldn\u2019t confirm whether this draft was deleted. Check your connection and try again.} other {Please try again.}}",
      },
      deleteErrorTitle: {
        id: "businessProfiles.actions.deleteDraft.errorTitle",
        defaultMessage: "Couldn\u2019t delete draft",
      },
    })
    function K(e) {
      let t,
        i,
        f,
        m,
        v,
        q,
        W,
        K,
        Z,
        X,
        ee,
        et,
        ei,
        es,
        en,
        er,
        ea,
        eo,
        el,
        ed,
        ec,
        eu,
        ef,
        ep,
        em,
        eh,
        eg,
        e_,
        ev,
        ey,
        eb,
        ex,
        ew,
        ej,
        ek,
        eA,
        eP,
        eS,
        eI,
        eM,
        eC,
        eT,
        eE,
        eN,
        eD,
        eq,
        eF,
        eR,
        eO,
        eU,
        ez,
        eL,
        eB,
        eW,
        eG,
        eK,
        eQ,
        eV,
        eH,
        eY,
        e$,
        eJ,
        eZ,
        eX,
        e0 = (0, n.c)(235),
        {
          profileId: e1,
          checkDraft: e2,
          onInvite: e5,
          onManageAdAccounts: e3,
          triggerRef: e4,
          shareAction: e7,
          canLinkWorkspace: e6,
          workspaceSetup: e8,
          workspaceLinked: e9,
          pendingWorkspaceId: te,
          canTransferWorkspace: tt,
          temporalWorkspaceTransferAvailable: ti,
          temporalWorkspaceLinkAvailable: ts,
          pendingTransfer: tn,
          workspaceLinkAvailable: tr,
          requestedLink: ta,
          manualSetup: to,
          onManualSetup: tl,
          onResumeWorkspace: td,
        } = e,
        tc = void 0 !== e9 && e9,
        tu = void 0 !== tt && tt,
        tf = void 0 !== ti && ti,
        tp = void 0 !== tr && tr,
        tm = (0, u.gh)(D.u),
        { accountId: th, userId: tg } = (0, y.As)(),
        t_ = (0, h.A)(),
        tv = (0, _.Zp)(),
        ty = (0, o.jE)(),
        [tb, tx] = (0, p.useState)(!1),
        [tw, tj] = (0, p.useState)(!1)
      e0[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            let { contentRect: t } = e
            return tj(t.width > 0)
          }),
          (e0[0] = t))
        : (t = e0[0])
      let tk = (0, N.wY)(t),
        [tA, tP] = (0, p.useState)()
      e0[1] !== th || e0[2] !== tu || e0[3] !== to || e0[4] !== tn || e0[5] !== e1 || e0[6] !== tg || e0[7] !== tp
        ? ((i = tp
            ? (tn ??
              (to?.kind === "transfer" ? to.intent : void 0) ??
              (tu && null != th && null != tg ? (0, B.H0)({ userId: tg, profileId: e1 }) : void 0))
            : void 0),
          (e0[1] = th),
          (e0[2] = tu),
          (e0[3] = to),
          (e0[4] = tn),
          (e0[5] = e1),
          (e0[6] = tg),
          (e0[7] = tp),
          (e0[8] = i))
        : (i = e0[8])
      let tS = i,
        tI = to?.kind === "link" ? to.intent : void 0
      e0[9] !== th ||
      e0[10] !== tu ||
      e0[11] !== te ||
      e0[12] !== e1 ||
      e0[13] !== tS ||
      e0[14] !== tI ||
      e0[15] !== tg ||
      e0[16] !== tp
        ? ((f = (function ({
            accountId: e,
            userId: t,
            profileId: i,
            workspaceLinkAvailable: s,
            canTransferWorkspace: n,
            resumableTransfer: r,
            submittedLink: a,
            pendingWorkspaceId: o,
          }) {
            if (!s || n || null != r || null == e || null == t) return { workspaceId: o }
            let l = a ?? (0, B.aM)({ accountId: e, userId: t, profileId: i })
            return { workspaceId: o ?? l?.workspaceId, intent: l }
          })({
            accountId: th,
            userId: tg,
            profileId: e1,
            workspaceLinkAvailable: tp,
            canTransferWorkspace: tu,
            resumableTransfer: tS,
            submittedLink: tI,
            pendingWorkspaceId: te,
          })),
          (e0[9] = th),
          (e0[10] = tu),
          (e0[11] = te),
          (e0[12] = e1),
          (e0[13] = tS),
          (e0[14] = tI),
          (e0[15] = tg),
          (e0[16] = tp),
          (e0[17] = f))
        : (f = e0[17])
      let tM = f,
        tC = tc && tM.intent?.initiatorAccessAcknowledged === !0 ? tM.intent.intentId : void 0
      ;(e0[18] !== th || e0[19] !== tC || e0[20] !== e1 || e0[21] !== tg
        ? ((m = () => {
            null != tC && null != th && null != tg && (0, B.D3)({ accountId: th, userId: tg, profileId: e1 }, tC)
          }),
          (v = [th, tC, e1, tg]),
          (e0[18] = th),
          (e0[19] = tC),
          (e0[20] = e1),
          (e0[21] = tg),
          (e0[22] = m),
          (e0[23] = v))
        : ((m = e0[22]), (v = e0[23])),
        (0, p.useEffect)(m, v))
      let tT = (void 0 !== e6 && e6) || null != tM.workspaceId || tu || null != tS,
        tE = tp && (tc || (tT && to?.kind === "linked")) && null != th && null != tg,
        tN = tT && !tE && null != th && null != tg,
        [tD, tq] = (0, p.useState)(!1),
        tF = (0, p.useRef)(null),
        tR = e4 ?? tF,
        tO = (0, p.useRef)(null),
        tU = (0, p.useRef)(null),
        tz = (0, p.useRef)(!1)
      ;(e0[24] !== th || e0[25] !== e1 || e0[26] !== ty || e0[27] !== tg
        ? ((q = () => () => {
            tz.current && queueMicrotask(() => (0, O.NZ)(ty, th, tg, e1, !0))
          }),
          (W = [th, e1, ty, tg]),
          (e0[24] = th),
          (e0[25] = e1),
          (e0[26] = ty),
          (e0[27] = tg),
          (e0[28] = q),
          (e0[29] = W))
        : ((q = e0[28]), (W = e0[29])),
        (0, p.useEffect)(q, W),
        e0[30] !== th || e0[31] !== e1 || e0[32] !== tg
          ? ((K = ["business-profiles", th, "creation", tg, e1]),
            (e0[30] = th),
            (e0[31] = e1),
            (e0[32] = tg),
            (e0[33] = K))
          : (K = e0[33]))
      let tL = K
      if (e0[34] !== th || e0[35] !== e2 || e0[36] !== tb || e0[37] !== e1 || e0[38] !== ty || e0[39] !== tg) {
        let e, t
        ;((X = (0, O.dL)(th, tg, e1)),
          (ee = function () {
            ty.invalidateQueries({ queryKey: X, exact: !0, refetchType: "none" })
          }),
          e0[45] !== th || e0[46] !== e1 || e0[47] !== tg
            ? ((e = function (e, t) {
                let { signal: i, checkEligibility: s } = void 0 === t ? {} : t
                if (null == th || null == tg) throw Error("Missing business account")
                return x.Request.safePost("/chat/frontend/v1/business-profiles/creation", {
                  additionalHeaders: {
                    "ChatGPT-Account-ID": th,
                    "X-OpenAI-Expected-Account-Id": th,
                    "x-openai-use-sheep": "1",
                    ...(void 0 !== s && s ? { "x-openai-business-profile-delete-eligibility": "1" } : {}),
                  },
                  expectedIdentity: { accountId: th, userId: tg },
                  requestBody: { action: e, business_profile_id: e1 },
                  signal: i,
                  expectedErrorStatuses: [400, 401, 403, 404, 408, 409, 422, 429, 503, 504],
                })
              }),
              (e0[45] = th),
              (e0[46] = e1),
              (e0[47] = tg),
              (e0[48] = e))
            : (e = e0[48]),
          (et = e),
          (Z = e2 && null != th && null != tg),
          e0[49] !== et
            ? ((t = (e) => {
                let { signal: t } = e
                return et("get", { signal: t, checkEligibility: !0 })
              }),
              (e0[49] = et),
              (e0[50] = t))
            : (t = e0[50]),
          (ei = (0, l.j)({
            queryKey: X,
            queryFn: t,
            enabled: Z && tb,
            notifyOnChangeProps: tb ? void 0 : [],
            staleTime: Y,
            refetchOnWindowFocus: !1,
            retry: !1,
          })),
          (e0[34] = th),
          (e0[35] = e2),
          (e0[36] = tb),
          (e0[37] = e1),
          (e0[38] = ty),
          (e0[39] = tg),
          (e0[40] = Z),
          (e0[41] = X),
          (e0[42] = ee),
          (e0[43] = et),
          (e0[44] = ei))
      } else ((Z = e0[40]), (X = e0[41]), (ee = e0[42]), (et = e0[43]), (ei = e0[44]))
      let tB = ei
      e0[51] !== tB || e0[52] !== tb || e0[53] !== ty
        ? ((es = () => {
            tb || ty.prefetchQuery(tB)
          }),
          (e0[51] = tB),
          (e0[52] = tb),
          (e0[53] = ty),
          (e0[54] = es))
        : (es = e0[54])
      let tW = (0, p.useEffectEvent)(es)
      ;(e0[55] !== Z || e0[56] !== tW
        ? ((en = () => {
            if (Z) return (0, E.n)(window, () => tW())
          }),
          (e0[55] = Z),
          (e0[56] = tW),
          (e0[57] = en))
        : (en = e0[57]),
        e0[58] !== th || e0[59] !== Z || e0[60] !== e1 || e0[61] !== tg
          ? ((er = [th, Z, e1, tg]), (e0[58] = th), (e0[59] = Z), (e0[60] = e1), (e0[61] = tg), (e0[62] = er))
          : (er = e0[62]),
        (0, p.useEffect)(en, er))
      let { data: tG, isSuccess: tK, fetchStatus: tQ, refetch: tV } = (0, d.I)(tB)
      ;(e0[63] !== tL ? ((ea = [...tL, "delete-draft"]), (e0[63] = tL), (e0[64] = ea)) : (ea = e0[64]),
        e0[65] !== th ||
        e0[66] !== X ||
        e0[67] !== ee ||
        e0[68] !== e1 ||
        e0[69] !== ty ||
        e0[70] !== et ||
        e0[71] !== tm ||
        e0[72] !== tg
          ? ((eo = async (e) => {
              if (!e)
                try {
                  await et("delete_draft")
                } catch (t) {
                  if (!J(t)) throw t
                  let e = await et("get", { checkEligibility: !0 }).catch(H)
                  if (e?.draft_deletion_completed !== !0)
                    throw (e?.can_delete_draft === !1 ? ty.setQueriesData({ queryKey: X, exact: !0 }, e) : ee(), t)
                }
              ;((tz.current = !0), (0, O.NZ)(ty, th, tg, e1, !0))
              let t = (0, U.m6)(th, tg),
                i = { accountId: th, landing: !0 },
                s = tm.query.getOptions(b.K2, i),
                n = ty.getQueryState(s.queryKey),
                r = ty.getQueryState(t.queryKey),
                [a, o] = await Promise.allSettled([
                  tm.query.getData(b.K2, i) ?? tm.query.getOrFetch(b.K2, i),
                  ty.ensureInfiniteQueryData(t),
                ]),
                l =
                  "fulfilled" === a.status &&
                  null == s.initialData &&
                  n?.data == null &&
                  (n?.fetchStatus ?? "idle") === "idle",
                d = "fulfilled" === o.status && r?.data == null && (r?.fetchStatus ?? "idle") === "idle"
              await Promise.all([tm.query.cancel(b.K2, i), ty.cancelQueries({ queryKey: t.queryKey, exact: !0 })])
              let c = tm.query.setData(
                  b.K2,
                  i,
                  (e) =>
                    e && {
                      ...e,
                      pages: e.pages.map((e) => ({
                        ...e,
                        businesses: e.businesses.filter((e) => e.business_profile_id !== e1),
                      })),
                    },
                ),
                u = ty.setQueryData(
                  t.queryKey,
                  (e) =>
                    e && {
                      ...e,
                      pages: e.pages.map((e) => ({
                        ...e,
                        creations: e.creations.filter((e) => e.business_profile_id !== e1),
                      })),
                    },
                )
              return (
                l || tm.query.invalidate(b.K2, i, { refetchType: "none" }),
                c?.pages.every(V) &&
                  c.pages.at(-1)?.next_cursor == null &&
                  u?.pages.every(Q) &&
                  u.pages.at(-1)?.next_cursor == null &&
                  (await L.Y.prefetch()),
                d
              )
            }),
            (e0[65] = th),
            (e0[66] = X),
            (e0[67] = ee),
            (e0[68] = e1),
            (e0[69] = ty),
            (e0[70] = et),
            (e0[71] = tm),
            (e0[72] = tg),
            (e0[73] = eo))
          : (eo = e0[73]),
        e0[74] !== t_ || e0[75] !== ee || e0[76] !== tm
          ? ((el = (e) => {
              ;(tx(!1), tq(!1))
              let t = (function (e) {
                if (!(e instanceof F.FetchError)) return "unknown"
                switch (e.responseStatus) {
                  case 401:
                    return "signedOut"
                  case 403:
                    return "forbidden"
                  case 404:
                    return "missing"
                  case 409:
                    return "changed"
                  case 429:
                    return "rateLimited"
                  case 503:
                    return "unavailable"
                  case 408:
                  case 504:
                    return "timedOut"
                  case null:
                    return "unconfirmed"
                  default:
                    return "unknown"
                }
              })(e)
              ;(("changed" === t || "forbidden" === t || "missing" === t || "signedOut" === t) && ee(),
                tm
                  .get(T.Id)
                  .danger(t_.formatMessage(G.deleteErrorTitle), {
                    description: t_.formatMessage(G.deleteError, { reason: t }),
                    position: "top-center",
                    variant: "dangerSolid",
                    hasCloseButton: !0,
                    errorAnalytics: {
                      toastId: "business_profile_delete_draft_failed",
                      operation: "delete_business_profile_draft",
                      retryable: "missing" !== t && "forbidden" !== t,
                    },
                  }))
            }),
            (e0[74] = t_),
            (e0[75] = ee),
            (e0[76] = tm),
            (e0[77] = el))
          : (el = e0[77]),
        e0[78] !== ea || e0[79] !== eo || e0[80] !== el
          ? ((ed = { mutationKey: ea, mutationFn: eo, onError: el }),
            (e0[78] = ea),
            (e0[79] = eo),
            (e0[80] = el),
            (e0[81] = ed))
          : (ed = e0[81]))
      let { mutate: tH, error: tY, isPending: t$, isSuccess: tJ } = (0, c.n)(ed),
        tZ = t$ || tJ,
        tX = Z && tG?.can_delete_draft === !0 && tK && "idle" === tQ && !tZ
      e0[82] !== th || e0[83] !== tH || e0[84] !== tv || e0[85] !== e1 || e0[86] !== tm || e0[87] !== tg
        ? ((ec = (e) => {
            null != th &&
              null != tg &&
              tH(e, {
                onSuccess: (e) => {
                  ;(tm.set(O.bQ, { accountId: th, userId: tg, profileId: e1, reuseCreationList: e }),
                    tv(R.CM, { replace: !0, state: { deletedDraftProfileId: e1 } }))
                },
              })
          }),
          (e0[82] = th),
          (e0[83] = tH),
          (e0[84] = tv),
          (e0[85] = e1),
          (e0[86] = tm),
          (e0[87] = tg),
          (e0[88] = ec))
        : (ec = e0[88])
      let t0 = ec
      e0[89] !== Z || e0[90] !== t0 || e0[91] !== tZ || e0[92] !== tY || e0[93] !== tV
        ? ((eu = (e) => {
            ;(tx(e),
              e &&
                Z &&
                !tZ &&
                J(tY) &&
                tV({ cancelRefetch: !1 }).then((e) => {
                  let { data: t, isSuccess: i } = e
                  !tz.current && i && t?.draft_deletion_completed === !0 && ((tz.current = !0), t0(!0))
                }))
          }),
          (e0[89] = Z),
          (e0[90] = t0),
          (e0[91] = tZ),
          (e0[92] = tY),
          (e0[93] = tV),
          (e0[94] = eu))
        : (eu = e0[94])
      let t1 = eu
      e0[95] !== t_
        ? ((ef = t_.formatMessage({ id: "businessProfiles.members.header.invite", defaultMessage: "Invite" })),
          (e0[95] = t_),
          (e0[96] = ef))
        : (ef = e0[96])
      let t2 = ef
      e0[97] !== t_
        ? ((ep = t_.formatMessage({
            id: "businessProfiles.adAccounts.manageTitle",
            defaultMessage: "Manage ad accounts",
          })),
          (e0[97] = t_),
          (e0[98] = ep))
        : (ep = e0[98])
      let t5 = ep
      e0[99] === Symbol.for("react.memo_cache_sentinel") ? ((eh = (0, s.jsx)(M.e4G, {})), (e0[99] = eh)) : (eh = e0[99])
      let t3 = eh
      e0[100] === Symbol.for("react.memo_cache_sentinel")
        ? ((eg = (0, s.jsx)(M.TGw, {})), (e0[100] = eg))
        : (eg = e0[100])
      let t4 = eg
      e0[101] === Symbol.for("react.memo_cache_sentinel")
        ? ((e_ = (0, s.jsx)(g.A, { id: "businessProfiles.workspaceLink.action", defaultMessage: "Link workspace" })),
          (e0[101] = e_))
        : (e_ = e0[101])
      let t7 = e_
      if (e8?.failed === !1) {
        let e, t, i, n
        ;(e0[102] !== t_
          ? ((e = t_.formatMessage({
              id: "businessProfiles.moreActions.linking",
              defaultMessage: "Workspace link in progress",
            })),
            (e0[102] = t_),
            (e0[103] = e))
          : (e = e0[103]),
          (em = e),
          e0[104] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsxs)("span", {
                className: "relative inline-flex",
                "aria-hidden": !0,
                children: [
                  (0, s.jsx)(M.e4G, {}),
                  (0, s.jsx)(C.y, {
                    as: "span",
                    containerClassName: "absolute -top-1 -right-1",
                    className: "size-2.5",
                  }),
                ],
              })),
              (e0[104] = t))
            : (t = e0[104]),
          (t3 = t),
          e0[105] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, s.jsx)(C.y, { as: "span", className: "icon-sm" })), (e0[105] = i))
            : (i = e0[105]),
          (t4 = i),
          e0[106] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, s.jsx)(g.A, {
                id: "businessProfiles.workspaceLink.inProgressAction",
                defaultMessage: "Linking workspace\u2026",
              })),
              (e0[106] = n))
            : (n = e0[106]),
          (t7 = n))
      } else if (e8?.failed || (tN && null != tM.workspaceId && null == tS)) {
        let e, t, i
        ;(e0[107] !== t_
          ? ((e = t_.formatMessage({
              id: "businessProfiles.moreActions.linkNeedsAttention",
              defaultMessage: "Workspace link needs attention",
            })),
            (e0[107] = t_),
            (e0[108] = e))
          : (e = e0[108]),
          (em = e),
          e0[109] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(w.o, { color: "bg-orange", children: (0, s.jsx)(M.e4G, {}) })), (e0[109] = t))
            : (t = e0[109]),
          (t3 = t),
          e0[110] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, s.jsx)(g.A, {
                id: "businessProfiles.workspaceLink.resumeAction",
                defaultMessage: "Resume workspace link",
              })),
              (e0[110] = i))
            : (i = e0[110]),
          (t7 = i))
      } else if (tE) {
        let e
        ;(e0[111] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(g.A, {
              id: "businessProfiles.actions.linkedWorkspace",
              defaultMessage: "Linked workspace",
            })),
            (e0[111] = e))
          : (e = e0[111]),
          (t7 = e))
      } else if (null != tS) {
        let e
        ;(e0[112] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(g.A, {
              id: "businessProfiles.workspaceTransfer.resumeAction",
              defaultMessage: "Resume workspace transfer",
            })),
            (e0[112] = e))
          : (e = e0[112]),
          (t7 = e))
      }
      ;(e0[113] !== t2 || e0[114] !== e5
        ? ((ev =
            null != e5 &&
            (0, s.jsxs)(j.$, {
              type: "button",
              color: "ghostActive",
              size: "dialog",
              className: "gap-1.5 text-[14px] leading-5 tracking-[-0.15px]",
              radius: "full",
              "aria-haspopup": "dialog",
              onClick: (e) => e5(e.currentTarget),
              children: [(0, s.jsx)(I.I, { asset: a }), t2],
            })),
          (e0[113] = t2),
          (e0[114] = e5),
          (e0[115] = ev))
        : (ev = e0[115]),
        e0[116] !== t5 || e0[117] !== e3
          ? ((ey =
              null != e3 &&
              (0, s.jsxs)(j.$, {
                type: "button",
                color: "ghostActive",
                size: "entityRowAction",
                "aria-haspopup": "dialog",
                onClick: (e) => e3(e.currentTarget),
                children: [(0, s.jsx)(I.I, { asset: r.T }), t5],
              })),
            (e0[116] = t5),
            (e0[117] = e3),
            (e0[118] = ey))
          : (ey = e0[118]),
        e0[119] !== tk || e0[120] !== ev || e0[121] !== ey
          ? ((eb = (0, s.jsxs)("div", {
              ref: tk,
              className: "hidden items-center gap-2 empty:hidden @2xl/app-shell-header-toolbar:flex",
              children: [ev, ey],
            })),
            (e0[119] = tk),
            (e0[120] = ev),
            (e0[121] = ey),
            (e0[122] = eb))
          : (eb = e0[122]),
        e0[123] !== tD || e0[124] !== tR || e0[125] !== tA
          ? ((ex = (e) => {
              let t = tO.current
              ;((tO.current = null),
                null != t && null != tR.current
                  ? (e.preventDefault(), tR.current.focus(), t(tR.current))
                  : (tD || null != tA) && e.preventDefault())
            }),
            (e0[123] = tD),
            (e0[124] = tR),
            (e0[125] = tA),
            (e0[126] = ex))
          : (ex = e0[126]),
        e0[127] !== t_
          ? ((ew = t_.formatMessage({ id: "businessProfiles.moreActions", defaultMessage: "More business actions" })),
            (e0[127] = t_),
            (e0[128] = ew))
          : (ew = e0[128]),
        e0[129] !== em || e0[130] !== t3 || e0[131] !== tR || e0[132] !== ew
          ? ((ej = (0, s.jsx)(j.$, {
              ref: tR,
              color: "ghost",
              size: "entityHeader",
              "aria-label": ew,
              "aria-description": em,
              children: t3,
            })),
            (e0[129] = em),
            (e0[130] = t3),
            (e0[131] = tR),
            (e0[132] = ew),
            (e0[133] = ej))
          : (ej = e0[133]),
        e0[134] !== tw || e0[135] !== t2 || e0[136] !== e5
          ? ((ek =
              !tw &&
              null != e5 &&
              (0, s.jsx)(P.ms.Item, {
                leftIconAsset: a,
                "aria-haspopup": "dialog",
                onSelect: () => {
                  tO.current = e5
                },
                children: t2,
              })),
            (e0[134] = tw),
            (e0[135] = t2),
            (e0[136] = e5),
            (e0[137] = ek))
          : (ek = e0[137]),
        e0[138] !== tw || e0[139] !== t5 || e0[140] !== e3
          ? ((eA =
              !tw &&
              null != e3 &&
              (0, s.jsx)(P.ms.Item, {
                leftIconAsset: r.T,
                "aria-haspopup": "dialog",
                onSelect: () => {
                  tO.current = e3
                },
                children: t5,
              })),
            (e0[138] = tw),
            (e0[139] = t5),
            (e0[140] = e3),
            (e0[141] = eA))
          : (eA = e0[141]),
        e0[142] !== td || e0[143] !== tE || e0[144] !== tN || e0[145] !== t4 || e0[146] !== t7 || e0[147] !== e8
          ? ((eP =
              (null != e8 || tN || tE) &&
              (0, s.jsx)(P.ms.Item, {
                leftIcon: t4,
                "aria-haspopup": "dialog",
                onSelect: () => {
                  null != e8
                    ? (tO.current = e8.open)
                    : tN && null != td
                      ? (tO.current = td)
                      : tP(tE ? "linked" : "link")
                },
                children: t7,
              })),
            (e0[142] = td),
            (e0[143] = tE),
            (e0[144] = tN),
            (e0[145] = t4),
            (e0[146] = t7),
            (e0[147] = e8),
            (e0[148] = eP))
          : (eP = e0[148]),
        e0[149] === Symbol.for("react.memo_cache_sentinel")
          ? ((eS = (0, s.jsx)(M.ONy, {})), (e0[149] = eS))
          : (eS = e0[149]),
        e0[150] !== tv ? ((eI = () => void tv(`${R.CM}?create=1`)), (e0[150] = tv), (e0[151] = eI)) : (eI = e0[151]),
        e0[152] === Symbol.for("react.memo_cache_sentinel")
          ? ((eM = (0, s.jsx)(g.A, { id: "businessProfiles.addBusiness", defaultMessage: "Add business" })),
            (e0[152] = eM))
          : (eM = e0[152]),
        e0[153] !== eI
          ? ((eC = (0, s.jsx)(P.ms.Item, { leftIcon: eS, onSelect: eI, children: eM })), (e0[153] = eI), (e0[154] = eC))
          : (eC = e0[154]),
        e0[155] === Symbol.for("react.memo_cache_sentinel")
          ? ((eT = (0, s.jsx)(M.izo, {})), (e0[155] = eT))
          : (eT = e0[155]),
        e0[156] === Symbol.for("react.memo_cache_sentinel")
          ? ((eE = (0, s.jsx)(P.ms.Item, {
              asChild: !0,
              leftIcon: eT,
              children: (0, s.jsx)(S.G, {
                href: R.t2,
                initiator: "external_link",
                openAsWebsite: !0,
                underline: "none",
                children: (0, s.jsx)(g.A, {
                  id: "businessProfiles.actions.feedback",
                  defaultMessage: "Provide feedback",
                }),
              }),
            })),
            (e0[156] = eE))
          : (eE = e0[156]),
        e0[157] !== tX || e0[158] !== tN
          ? ((eN =
              !tN &&
              tX &&
              (0, s.jsx)(P.ms.Item, {
                leftIcon: (0, s.jsx)(M.zwW, {}),
                tone: "destructive",
                onSelect: () => tq(!0),
                children: (0, s.jsx)(g.A, { ...G.deleteDraft }),
              })),
            (e0[157] = tX),
            (e0[158] = tN),
            (e0[159] = eN))
          : (eN = e0[159]),
        e0[160] !== t1 ||
        e0[161] !== tb ||
        e0[162] !== ex ||
        e0[163] !== ej ||
        e0[164] !== ek ||
        e0[165] !== eA ||
        e0[166] !== eP ||
        e0[167] !== eC ||
        e0[168] !== eN
          ? ((eD = (0, s.jsxs)(P.Ab, {
              align: "end",
              open: tb,
              onOpenChange: t1,
              onCloseAutoFocus: ex,
              triggerButton: ej,
              children: [ek, eA, eP, eC, eE, eN],
            })),
            (e0[160] = t1),
            (e0[161] = tb),
            (e0[162] = ex),
            (e0[163] = ej),
            (e0[164] = ek),
            (e0[165] = eA),
            (e0[166] = eP),
            (e0[167] = eC),
            (e0[168] = eN),
            (e0[169] = eD))
          : (eD = e0[169]),
        e0[170] !== th ||
        e0[171] !== tR ||
        e0[172] !== e1 ||
        e0[173] !== tE ||
        e0[174] !== tg ||
        e0[175] !== tA ||
        e0[176] !== t7
          ? ((eq =
              tE &&
              "linked" === tA &&
              (0, s.jsx)(k.lG, {
                open: !0,
                variant: "centeredText",
                size: "feature",
                onOpenChange: (e) => {
                  e || tP(void 0)
                },
                contentProps: {
                  onCloseAutoFocus: (e) => {
                    ;(e.preventDefault(), tP(void 0), tR.current?.focus())
                  },
                },
                children: (0, s.jsx)(A.R4, {
                  variant: "chatgpt",
                  children: (0, s.jsx)($, {
                    title: t7,
                    accountId: th,
                    userId: tg,
                    profileId: e1,
                    onClose: () => tP(void 0),
                  }),
                }),
              })),
            (e0[170] = th),
            (e0[171] = tR),
            (e0[172] = e1),
            (e0[173] = tE),
            (e0[174] = tg),
            (e0[175] = tA),
            (e0[176] = t7),
            (e0[177] = eq))
          : (eq = e0[177]),
        e0[178] !== th ||
        e0[179] !== tu ||
        e0[180] !== tM ||
        e0[181] !== tR ||
        e0[182] !== tl ||
        e0[183] !== te ||
        e0[184] !== e1 ||
        e0[185] !== ta ||
        e0[186] !== tS ||
        e0[187] !== tN ||
        e0[188] !== ts ||
        e0[189] !== tf ||
        e0[190] !== tg ||
        e0[191] !== tA
          ? ((eF =
              tN &&
              ("link" === tA || null != ta) &&
              (0, s.jsx)(z.O, {
                accountId: th,
                userId: tg,
                profileId: e1,
                pendingWorkspaceId: te,
                canTransferWorkspace: tu,
                temporalWorkspaceTransferAvailable: tf,
                temporalWorkspaceLinkAvailable: ts,
                pendingLink: tM.intent,
                onLinkStarted: (e) => tl?.({ kind: "link", intent: e }),
                onLinkCleared: () => tl?.(),
                pendingTransfer: tS,
                onTransferStarted: (e) => tl?.({ kind: "transfer", intent: e }),
                onTransferCleared: () => tl?.(),
                onClose: () => {
                  ;(ta?.close(), tP(void 0))
                },
                onLinked: () => {
                  ;(ta?.close(), tP(void 0), tl?.({ kind: "linked" }))
                },
                restoreFocus: () => {
                  let e = ta?.trigger
                  ;(e?.focus(), document.activeElement !== e && tR.current?.focus())
                },
              })),
            (e0[178] = th),
            (e0[179] = tu),
            (e0[180] = tM),
            (e0[181] = tR),
            (e0[182] = tl),
            (e0[183] = te),
            (e0[184] = e1),
            (e0[185] = ta),
            (e0[186] = tS),
            (e0[187] = tN),
            (e0[188] = ts),
            (e0[189] = tf),
            (e0[190] = tg),
            (e0[191] = tA),
            (e0[192] = eF))
          : (eF = e0[192]))
      let t6 = !tZ
      return (
        e0[193] !== tZ
          ? ((eR = (e) => {
              tZ || tq(e)
            }),
            (e0[193] = tZ),
            (e0[194] = eR))
          : (eR = e0[194]),
        e0[195] === Symbol.for("react.memo_cache_sentinel")
          ? ((eO = (e) => {
              ;(e.preventDefault(), tU.current?.focus())
            }),
            (e0[195] = eO))
          : (eO = e0[195]),
        e0[196] !== tR
          ? ((eU = {
              onOpenAutoFocus: eO,
              onCloseAutoFocus: (e) => {
                ;(e.preventDefault(), tR.current?.focus())
              },
            }),
            (e0[196] = tR),
            (e0[197] = eU))
          : (eU = e0[197]),
        e0[198] !== t0 || e0[199] !== tZ
          ? ((ez = (e) => {
              ;(e.preventDefault(), tZ || t0(!1))
            }),
            (e0[198] = t0),
            (e0[199] = tZ),
            (e0[200] = ez))
          : (ez = e0[200]),
        e0[201] === Symbol.for("react.memo_cache_sentinel")
          ? ((eL = (0, s.jsx)(k.L3, {
              className: "text-heading-lg leading-7 font-semibold wrap-anywhere select-none",
              variant: "promotional",
              children: (0, s.jsx)(g.A, { ...G.confirmTitle }),
            })),
            (e0[201] = eL))
          : (eL = e0[201]),
        e0[202] === Symbol.for("react.memo_cache_sentinel")
          ? ((eB = (0, s.jsxs)("div", {
              className: "flex flex-col gap-4",
              children: [
                eL,
                (0, s.jsx)(k.rr, {
                  className: "text-onboarding-body text-secondary select-none",
                  children: (0, s.jsx)(g.A, { ...G.confirmDescription }),
                }),
              ],
            })),
            (e0[202] = eB))
          : (eB = e0[202]),
        e0[203] === Symbol.for("react.memo_cache_sentinel")
          ? ((eW = (0, s.jsx)(g.A, { ...G.confirmDelete })), (e0[203] = eW))
          : (eW = e0[203]),
        e0[204] !== tZ
          ? ((eG = (0, s.jsx)(j.$, {
              className: "w-full",
              color: "dangerSolid",
              size: "promotionalAction",
              loading: tZ,
              type: "submit",
              children: eW,
            })),
            (e0[204] = tZ),
            (e0[205] = eG))
          : (eG = e0[205]),
        e0[206] === Symbol.for("react.memo_cache_sentinel")
          ? ((eK = () => tq(!1)), (eQ = (0, s.jsx)(g.A, { ...G.cancelDelete })), (e0[206] = eK), (e0[207] = eQ))
          : ((eK = e0[206]), (eQ = e0[207])),
        e0[208] !== tZ
          ? ((eV = (0, s.jsx)(j.$, {
              ref: tU,
              className: "w-full",
              color: "ghostSecondary",
              size: "promotionalLink",
              type: "button",
              disabled: tZ,
              onClick: eK,
              children: eQ,
            })),
            (e0[208] = tZ),
            (e0[209] = eV))
          : (eV = e0[209]),
        e0[210] !== eG || e0[211] !== eV
          ? ((eH = (0, s.jsxs)("div", {
              className: "flex flex-col gap-8 px-6 pt-14 pb-6 text-center sm:px-10 sm:py-10",
              children: [eB, (0, s.jsxs)(A.Es, { className: "flex-col", children: [eG, eV] })],
            })),
            (e0[210] = eG),
            (e0[211] = eV),
            (e0[212] = eH))
          : (eH = e0[212]),
        e0[213] !== tZ
          ? ((eY = tZ && (0, s.jsx)(g.A, { ...G.deletingDraft })), (e0[213] = tZ), (e0[214] = eY))
          : (eY = e0[214]),
        e0[215] !== eY
          ? ((e$ = (0, s.jsx)("span", { className: "sr-only", role: "status", children: eY })),
            (e0[215] = eY),
            (e0[216] = e$))
          : (e$ = e0[216]),
        e0[217] !== ez || e0[218] !== eH || e0[219] !== e$
          ? ((eJ = (0, s.jsxs)(A.R4, { as: "form", variant: "chatgpt", onSubmit: ez, children: [eH, e$] })),
            (e0[217] = ez),
            (e0[218] = eH),
            (e0[219] = e$),
            (e0[220] = eJ))
          : (eJ = e0[220]),
        e0[221] !== tD || e0[222] !== tZ || e0[223] !== t6 || e0[224] !== eR || e0[225] !== eU || e0[226] !== eJ
          ? ((eZ = (0, s.jsx)(k.lG, {
              open: tD,
              variant: "centeredText",
              size: "feature",
              showDialogClose: t6,
              shouldIgnoreClickOutside: tZ,
              onOpenChange: eR,
              contentProps: eU,
              children: eJ,
            })),
            (e0[221] = tD),
            (e0[222] = tZ),
            (e0[223] = t6),
            (e0[224] = eR),
            (e0[225] = eU),
            (e0[226] = eJ),
            (e0[227] = eZ))
          : (eZ = e0[227]),
        e0[228] !== e7 || e0[229] !== eb || e0[230] !== eD || e0[231] !== eq || e0[232] !== eF || e0[233] !== eZ
          ? ((eX = (0, s.jsxs)(s.Fragment, { children: [eb, e7, eD, eq, eF, eZ] })),
            (e0[228] = e7),
            (e0[229] = eb),
            (e0[230] = eD),
            (e0[231] = eq),
            (e0[232] = eF),
            (e0[233] = eZ),
            (e0[234] = eX))
          : (eX = e0[234]),
        eX
      )
    }
    function Q(e) {
      return 0 === e.creations.length
    }
    function V(e) {
      return 0 === e.businesses.length
    }
    function H() {}
    function Y(e) {
      return e.state.data?.can_delete_draft === !0 ? q.D.FIVE_MINUTES : q.D.THIRTY_SECONDS
    }
    function $(e) {
      let t,
        i,
        r,
        a,
        o,
        l,
        c,
        p,
        m,
        h,
        _,
        y = (0, n.c)(37),
        { title: b, accountId: w, userId: k, profileId: P, onClose: S } = e
      y[0] !== w || y[1] !== P || y[2] !== k
        ? ((t = {
            queryKey: ["business-profiles", w, P, "linked-workspace", k],
            queryFn: (e) => {
              let { signal: t } = e
              return x.Request.safeGet("/chat/frontend/v1/business-profiles/{business_profile_id}/link-workspace", {
                parameters: { path: { business_profile_id: P }, query: { include_linked_workspace: !0 } },
                additionalHeaders: { "ChatGPT-Account-ID": w, [f.zBc]: w, "x-openai-use-sheep": "1" },
                expectedIdentity: { accountId: w, userId: k },
                expectedErrorStatuses: [401, 403, 404, 409, 503],
                cache: "no-store",
                signal: t,
                retry: "never",
              })
            },
            staleTime: 0,
            gcTime: 0,
            retry: !1,
            refetchOnMount: "always",
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
          }),
          (y[0] = w),
          (y[1] = P),
          (y[2] = k),
          (y[3] = t))
        : (t = y[3])
      let { data: I, error: T, isFetchedAfterMount: E, isFetching: N, refetch: D } = (0, d.I)(t),
        { data: q, error: R, isPending: O, refetch: U } = (0, u._U)(v.sE, w),
        z = E && !N && null == T ? I?.linked_workspace_id : void 0
      y[4] !== q || y[5] !== z
        ? ((i = q?.account_ordering.find((e) => {
            let t = q.accounts[e]
            return (
              null != t &&
              (t.account.account_id ?? e) === z &&
              "workspace" === t.account.structure &&
              !t.account.is_deactivated &&
              !t.account.is_view_only &&
              !1 !== t.can_access_with_session
            )
          })),
          (y[4] = q),
          (y[5] = z),
          (y[6] = i))
        : (i = y[6])
      let L = i
      y[7] !== q || y[8] !== R || y[9] !== L
        ? ((r = null == L || null != R ? null : q?.accounts[L]?.account.name?.trim()),
          (y[7] = q),
          (y[8] = R),
          (y[9] = L),
          (y[10] = r))
        : (r = y[10])
      let B = r,
        G = N || !E || (null != z && O),
        K = null == z ? T : R
      y[11] !== K || y[12] !== G
        ? ((a = !G && null != K && !F.FetchError.hasStatus(K, 401, 403, 404)), (y[11] = K), (y[12] = G), (y[13] = a))
        : (a = y[13])
      let Q = a
      if (G) {
        let e
        ;(y[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsxs)("span", {
              role: "status",
              className: "flex items-center justify-center gap-2",
              children: [
                (0, s.jsx)(C.y, { as: "span", className: "icon-sm" }),
                (0, s.jsx)(g.A, {
                  id: "businessProfiles.workspaceLink.loadingLinked",
                  defaultMessage: "Loading workspace\u2026",
                }),
              ],
            })),
            (y[14] = e))
          : (e = y[14]),
          (o = e))
      } else if (Q) {
        let e
        ;(y[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(g.A, {
              id: "businessProfiles.workspaceLink.loadLinkedError",
              defaultMessage: "Couldn\u2019t load the linked workspace",
            })),
            (y[15] = e))
          : (e = y[15]),
          (o = e))
      } else if (B) {
        let e
        ;(y[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(g.A, {
              id: "businessProfiles.workspaceLink.linkedOwnership",
              defaultMessage: "This workspace\u2019s organization owns your business profile.",
            })),
            (y[17] = e))
          : (e = y[17]),
          (o = e))
      } else {
        let e
        ;(y[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(g.A, {
              id: "businessProfiles.workspaceLink.nameUnavailable",
              defaultMessage: "Workspace name unavailable",
            })),
            (y[16] = e))
          : (e = y[16]),
          (o = e))
      }
      let V = Q ? "alert" : void 0
      return (
        y[18] !== B
          ? ((l =
              B &&
              (0, s.jsxs)("div", {
                role: "status",
                className:
                  "flex items-center gap-4 rounded-2xl border border-default py-4 ps-4 pe-5 text-start text-sm text-default",
                children: [
                  (0, s.jsx)(M.hEG, { className: "text-success" }),
                  (0, s.jsx)("bdi", { className: "min-w-0 font-medium wrap-anywhere", children: B }),
                ],
              })),
            (y[18] = B),
            (y[19] = l))
          : (l = y[19]),
        y[20] !== Q || y[21] !== T || y[22] !== D || y[23] !== U
          ? ((c =
              Q &&
              (0, s.jsx)(j.$, {
                className: "w-full",
                type: "button",
                color: "outlineGhost",
                size: "promotionalAction",
                onClick: () => void (null == T ? U() : D()),
                children: (0, s.jsx)(g.A, {
                  id: "businessProfiles.workspaceLink.retryLinked",
                  defaultMessage: "Retry",
                }),
              })),
            (y[20] = Q),
            (y[21] = T),
            (y[22] = D),
            (y[23] = U),
            (y[24] = c))
          : (c = y[24]),
        y[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(g.A, { id: "businessProfiles.workspaceLink.done", defaultMessage: "Done" })), (y[25] = p))
          : (p = y[25]),
        y[26] !== S
          ? ((m = (0, s.jsx)(j.$, {
              className: "w-full",
              type: "button",
              color: "primary",
              size: "promotionalAction",
              onClick: S,
              children: p,
            })),
            (y[26] = S),
            (y[27] = m))
          : (m = y[27]),
        y[28] !== c || y[29] !== m
          ? ((h = (0, s.jsxs)(A.Es, { children: [c, m] })), (y[28] = c), (y[29] = m), (y[30] = h))
          : (h = y[30]),
        y[31] !== o || y[32] !== h || y[33] !== V || y[34] !== l || y[35] !== b
          ? ((_ = (0, s.jsxs)(W.j, { title: b, description: o, descriptionRole: V, children: [l, h] })),
            (y[31] = o),
            (y[32] = h),
            (y[33] = V),
            (y[34] = l),
            (y[35] = b),
            (y[36] = _))
          : (_ = y[36]),
        _
      )
    }
    function J(e) {
      return e instanceof F.FetchError && [null, 200, 408, 503, 504].includes(e.responseStatus)
    }
  },
  C7pe(e, t, i) {
    var s = i("zoXj"),
      n = i("Kwur"),
      r = i("Wuyk"),
      a = i("rvFo")
    i.d(
      t,
      {},
      {
        d: function (e, t, i, o) {
          let l = ["business-profiles", e, t, "business-verification"]
          return (0, s.j)({
            queryKey: null == i ? l : [...l, i.key],
            queryFn: ({ signal: i }) =>
              n.Request.safeGet(
                "/chat/frontend/v1/business-profiles/{business_profile_id}/manager/business-verification",
                {
                  additionalHeaders: { "ChatGPT-Account-ID": e, "x-openai-use-sheep": "1" },
                  parameters: { path: { business_profile_id: t } },
                  expectedErrorStatuses: [401, 403, 404, 409, 426, 429],
                  signal: i,
                },
              ),
            staleTime: (e) =>
              null == i || null != e.state.error
                ? 0
                : "add-products" === o
                  ? e.state.data?.status === "approved"
                    ? a.D.FIVE_MINUTES
                    : 0
                  : e.state.data?.status === "approved"
                    ? 1 / 0
                    : 5e3,
            gcTime: 0,
            refetchOnMount: null != i || "always",
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
            retry: r.kh,
          })
        },
      },
    )
  },
  HqVX(e, t, i) {
    i.d(t, { Zz: () => u, i0: () => d, Qo: () => o, bX: () => c })
    var s = i("ASxG"),
      n = i("nBtg"),
      r = i("Gnfq"),
      a = i("S0c4")
    let o = s
        .YjP()
        .trim()
        .max(2048)
        .refine((e) => !/^https?:\/\/[^/?#]*\s/i.test(e))
        .pipe(s.OZ5({ protocol: /^https?$/ }))
        .refine((e) => {
          try {
            let t = new URL(e)
            return (
              /^https?:\/\//i.test(e) &&
              "" === t.username &&
              "" === t.password &&
              !e.split("").some((e) => 32 > e.charCodeAt(0))
            )
          } catch {
            return !1
          }
        }),
      l = o
        .refine((e) => /^https:\/\//i.test(e))
        .refine(function (e) {
          try {
            let t = new URL(e).hostname.replace(/\.+$/, ""),
              i = t.split(".")
            return (
              `openai-business-profile.${t}`.length <= 253 &&
              i.length >= 2 &&
              i.every((e) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(e)) &&
              !/^\d+$/.test(i[i.length - 1] ?? "")
            )
          } catch {
            return !1
          }
        }),
      d = { phone: s.YjP().regex(/^\+[1-9]\d{7,14}$/), email: s.YjP().trim().max(320).pipe(s.Rpp()), website: l }
    function c(e, t) {
      return (0, r.Oq)(e) ? "website" === t : "phone" === t
    }
    let u = n.Tq.extend({
      line1: s.YjP().trim().min(1).max(300),
      line2: s.YjP().trim().max(300),
      city: s.YjP().trim().min(1).max(120),
      region: s.YjP().trim().max(120),
      postal_code: s.YjP().trim().max(32),
      country_code: s.YjP().regex(/^[A-Z]{2}$/),
    }).refine((e) => "US" !== e.country_code || null != (0, a.q)(e.region))
  },
  KPxr(e, t, i) {
    var s = i("fo2r"),
      n = i("OWtl")
    let r = (0, s.vP)(n.u, null)
    function a(e, t, i) {
      return ["business-profiles", e, "draft-delete-eligibility", t, i]
    }
    i.d(
      t,
      {},
      {
        NZ: function (e, t, i, s, n = !1) {
          for (let r of [["business-profiles", t, "creation", i, s], ["business-profiles", t, s], a(t, i, s)])
            e.removeQueries({ queryKey: r, predicate: (e) => !n || 0 === e.getObserversCount() })
        },
        bQ: r,
        dL: a,
      },
    )
  },
  Fo5J(e, t, i) {
    var s = i("pmIL"),
      n = i("QWg5"),
      r = i("v1r0"),
      a = i("hPKv"),
      o = i("HqVX"),
      l = i("nBtg")
    function d(e) {
      return { mediaPolicy: e.media_policy, media: e.details.media, mediaPreviews: e.media_previews }
    }
    function c(e, t, i) {
      return null != t
        ? !0 === t.contact_verification_required
        : e?.contactVerificationRequired === !0 || (e?.profileId == null && i)
    }
    function u(e, t, i, s = !1) {
      return (
        e?.contact_verifications?.some(
          (e) =>
            e.field === t &&
            "verified" === e.status &&
            e.target === b(t, i) &&
            (!s || (null != e.expires_at && Date.parse(e.expires_at) > Date.now())),
        ) === !0
      )
    }
    function f() {
      return JSON.stringify({
        time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        days: l.OI.shape.days.element.shape.day.options.map((e, t) => ({
          day: e,
          closed: t >= 5,
          intervals: t >= 5 ? [] : [{ opens: "09:00", closes: "17:00" }],
        })),
      })
    }
    function p(e) {
      return "business_images_v2" === e.mediaPolicy
    }
    function m(e, t) {
      return (
        t &&
        "ecommerce" === e.businessType &&
        (e.interactionTypes?.some((e) => "local_business" === e || "service" === e) ?? null != e.savedEcommerceHours)
      )
    }
    function h(e, t) {
      return t && "ecommerce" === e.businessType && e.interactionTypes?.includes("service") === !0
    }
    function g(e, t) {
      return h(e, t) && ((!e.confirmedEcommerceHours && null == e.savedEcommerceHours) || !y("hours", e))
    }
    function _(e) {
      return (
        "ecommerce" === e.businessType ||
        ("local_business" === e.businessType && e.interactionTypes?.includes("ecommerce") === !0)
      )
    }
    function v(e) {
      let t = e.trim()
      return "" === t || /^[a-z][a-z\d+.-]*:/i.test(t) ? t : `https://${t}`
    }
    function y(e, t, i = !1) {
      let s = (e) => t.values[e] ?? null
      function n(e, t) {
        let i = s(e)
        return (t && !i) || o.i0[e].safeParse(i).success
      }
      switch (e) {
        case "images":
          let d
          return (
            (c = t),
            (0 === (d = c.media?.gallery_upload_ids ?? []).length || d.length >= 3) &&
              d.length <= 50 &&
              new Set(d).size === d.length
          )
        case "type":
          return null != t.businessType
        case "website": {
          let e = v(s("website") ?? "")
          if (!e) return !_(t)
          return o.i0.website.safeParse(e).success
        }
        case "category": {
          let e = (0, l.oR)(s("category"), l.BD)
          return (
            Array.from(s("description") ?? "").length <= 300 &&
            (i || (e?.length === 1 && (0, a.E)(void 0).includes(e[0] ?? "")))
          )
        }
        case "hours":
          var c,
            u,
            f = s("hours")
          let p = (0, l.Cd)(f)
          if (p?.days.length !== 7 || 7 !== new Set(p.days.map(({ day: e }) => e)).size || !p.time_zone) return !1
          try {
            new Intl.DateTimeFormat("en", { timeZone: p.time_zone })
          } catch {
            return !1
          }
          let m = /^(?:[01]\d|2[0-3]):[0-5]\d$/
          return (
            !(0, l.U6)(p) &&
            p.days.every(({ closed: e, intervals: t }) =>
              e
                ? 0 === t.length
                : t.length > 0 &&
                  t.length <= 7 &&
                  t.every(({ opens: e, closes: t }) => m.test(e) && m.test(t) && e !== t),
            )
          )
        case "address":
          return null != (0, l.oR)(s("address"), o.Zz)
        case "phone":
          return n("phone", "ecommerce" === t.businessType) && n("email", !0)
        case "delivery":
          let h
          return (
            (u = s("delivery_policy")),
            null != (h = (0, l.oR)(u, r.Z8)) &&
              ("free" !== h.delivery ||
                "minimum_order" !== h.scope ||
                /^(?:0|[1-9][0-9]{0,8})(?:\.[0-9]{1,2})?$/.test(h.minimum_order_amount))
          )
        case "returns":
          return null != (0, l.oR)(s("returns_policy"), r.KH)
      }
    }
    function b(e, t) {
      let i = t.trim()
      if ("phone" === e) return (0, s.l)(i)?.number ?? i
      let r = i.lastIndexOf("@") + 1,
        a = i.slice(r).toLowerCase(),
        o = Array.from(a).some((e) => e.charCodeAt(0) > 127)
          ? ((0, n.toASCII)(a, { transitionalProcessing: !0 }) ?? a)
          : a
      return i.slice(0, r) + o
    }
    i.d(
      t,
      {},
      {
        Ah: h,
        B: function (e, t = "type", i = !1) {
          return "review" === t && i && !e.values.category
            ? "category"
            : ["phone", "images", "delivery", "returns", "review"].includes(t) && g(e, i)
              ? "hours"
              : "hours" !== t || "ecommerce" !== e.businessType || m(e, i)
                ? "local_business" === e.businessType &&
                  ["category", "phone", "hours", "images", "review"].includes(t) &&
                  !(i && "category" === t) &&
                  !y("address", e)
                  ? "address"
                  : p(e) &&
                      ("review" === t || ("ecommerce" === e.businessType && ("delivery" === t || "returns" === t))) &&
                      !y("images", e)
                    ? "images"
                    : t
                : "returns"
        },
        CW: f,
        Cu: function (e, t = !1) {
          let i = p(e) ? ["images"] : [],
            s = h(e, t),
            n =
              "ecommerce" === e.businessType
                ? [
                    "website",
                    ...(s ? ["hours"] : []),
                    "category",
                    ...(e.contactVerificationRequired ? ["phone"] : []),
                    ...i,
                    "delivery",
                    "returns",
                  ]
                : ["website", "address", "phone", "category", "hours", ...i]
          return t
            ? (!s && m(e, t) && n.push("hours"), ["type", "category", ...n.filter((e) => "category" !== e)])
            : ["type", ...n]
        },
        DX: v,
        Gk: function (e, t = !1) {
          var i, s, n
          let d,
            c = "ecommerce" === e.businessType,
            u =
              ((i = c),
              (s = e.contactVerificationRequired),
              (n = t),
              (d = [
                ["name", "about"],
                ["category", "about"],
                ["description", "about"],
                ["website", "contact"],
              ]),
              (!i || s) && d.push(["phone", "contact"]),
              s && d.push(["email", "contact"]),
              d.push(["photos", "photos"], ["logo", "photos"], ["cover", "photos"]),
              i
                ? (d.push(["delivery_policy", "delivery"], ["returns_policy", "returns"]),
                  n && d.push(["hours", "hours"]))
                : d.push(["hours", "hours"], ["address", "location"]),
              d),
            { gallery: f, logo: p, cover: m } = e.mediaPreviews ?? {},
            h = {
              ...e.values,
              name: e.name,
              photos: f?.length ? JSON.stringify(f) : null,
              logo: null == p ? null : JSON.stringify(p),
              cover: null == m ? null : JSON.stringify(m),
            },
            g = e.hoursAreSuggested ? null : h.hours
          c && !e.confirmedEcommerceHours && (g = e.savedEcommerceHours)
          let y = {
            ...h,
            website: c ? o.i0.website.safeParse(v(e.values.website ?? "")).data : e.values.website,
            hours: g,
          }
          return {
            requiresWebsite: _(e),
            skippedPolicyFields: c
              ? e.skippedPolicyFields?.filter((e) =>
                  "delivery_policy" === e
                    ? (0, l.oR)(h.delivery_policy ?? null, r.Z8)?.delivery === "none"
                    : (0, l.oR)(h.returns_policy ?? null, r.KH)?.returns === "none",
                )
              : void 0,
            profile: {
              business_profile_id: "",
              display_name: e.name,
              business_type: c ? null : "local_business",
              profile_type: e.businessType,
              logo_url: null,
              relationship: "claim_pending",
              can_manage: !1,
              scope: "internal_only",
            },
            snapshot_revision: 0,
            timezone: (0, l.Cd)(h.hours ?? null)?.time_zone ?? null,
            policy_currency: "USD",
            last_submitted_at: null,
            last_applied_at: null,
            category_options: (0, a.E)(void 0),
            capabilities: { editable_sections: [] },
            fields: u.map(([e, t]) => ({
              field_key: e,
              section: t,
              revision: "",
              item_key: null,
              current_revision: null,
              approved_revision: null,
              discovered_value: null,
              editor_value: h[e] ?? null,
              preview_value: y[e] ?? null,
              can_edit: !0,
              can_clear: !1,
              verification_requirement: null,
              required_actions: [],
              verification_flow_id: null,
              verification_actions: [],
              latest_failure: null,
              last_submitted_at: null,
            })),
          }
        },
        J5: y,
        QB: function (e, t) {
          return e?.workspace_selection_made ? (e.workspace_id ?? null) : t
        },
        Re: b,
        Rw: function (e, t, i, s = !1) {
          if ((s || null == t || !0 === t.is_draft) && c(e, t, i))
            return ["phone", "email"].find((i) => {
              let n = e.values[i]?.trim()
              return n && !u(t, i, n, s)
            })
        },
        Tu: function (e, t) {
          return null == t || e.shopifyAppFunnel?.id === t
            ? e
            : { ...e, shopifyAppFunnel: { id: t, method: e.shopifyAppFunnel?.method } }
        },
        XB: _,
        fC: g,
        fo: function (e, t) {
          if (
            null == t ||
            t.business_profile_id !== e.profileId ||
            "ecommerce" !== t.details.business_type ||
            "ecommerce" !== e.businessType
          )
            return e
          let i = t.details.values.hours ?? void 0
          return {
            ...e,
            savedEcommerceHours: i,
            hoursAreSuggested: null == i ? e.hoursAreSuggested : void 0,
            values: null != i && (e.hoursAreSuggested || null == e.values.hours) ? { ...e.values, hours: i } : e.values,
          }
        },
        gZ: d,
        j9: function (e) {
          return { name: e.details.name, businessType: e.details.business_type, ...d(e), values: e.details.values }
        },
        l4: m,
        mL: u,
        rm: c,
        vm: function (e, t = !1) {
          return {
            name: e,
            contactVerificationRequired: t,
            businessType: null,
            hoursAreSuggested: !0,
            values: {
              hours: f(),
              address: JSON.stringify({
                line1: "",
                line2: "",
                city: "",
                region: "",
                postal_code: "",
                country_code: "US",
              }),
            },
          }
        },
      },
    )
  },
  mRB3(e, t, i) {
    var s = i("niyd"),
      n = i("kjzf"),
      r = i("aIId"),
      a = i("JOAf"),
      o = i("fo2r"),
      l = i("AApV"),
      d = i("h6fL"),
      c = i("Kwur"),
      u = i("OMIV"),
      f = i("v2mk"),
      p = i("iC84"),
      m = i("nlaw")
    function h(e) {
      let { draftId: t, sessionId: i, draft: s } = e
      return null == i && null != s ? [{ ...s, draftId: t }] : []
    }
    function g() {
      return Date.now()
    }
    function _(e) {
      return null != e.sessionId
    }
    function v(e) {
      let t = e.canonical_target?.disposition !== "existing_profile"
      return !e.is_draft && (0, f.E)(e.status, "pending", "under_review") && t ? e.business_profile_id : null
    }
    function y(e, t, i) {
      return c.Request.safePost("/chat/frontend/v1/business-profiles/creation", {
        additionalHeaders: {
          "ChatGPT-Account-ID": e.accountId,
          "X-OpenAI-Expected-Account-Id": e.accountId,
          "x-openai-use-sheep": "1",
        },
        requestBody: { action: "list", cursor: t, limit: 20 },
        expectedIdentity: e,
        signal: i,
        expectedErrorStatuses: [401, 403, 404],
      })
    }
    function b(e, t) {
      return {
        queryKey: ["business-profiles", e, "creations", t],
        initialPageParam: null,
        queryFn: null == e || null == t ? n.hT : ({ pageParam: i, signal: s }) => y({ accountId: e, userId: t }, i, s),
        getNextPageParam: (e) => e.next_cursor ?? void 0,
        retry: !1,
        staleTime: 1e4,
        refetchOnMount: "always",
      }
    }
    function x(e) {
      let { business_profile_id: t, details: i } = e
      return [t, i.name]
    }
    function w(e) {
      return null != e
    }
    function j(e) {
      return e.creations
    }
    i.d(
      t,
      {},
      {
        L9: function (e, t) {
          let i,
            a,
            d,
            f,
            v,
            y,
            b = (0, s.c)(20),
            x = (0, o._U)(null != e && u.JW, p.eA),
            w = (0, o._U)(!!x && u.JW, "4046009702"),
            j = w && null != e && null != t ? (0, m.Y3)(e, t) : [],
            k = j.filter(_)
          b[0] !== e || b[1] !== t
            ? ((i = (i) => {
                let { sessionId: s, submitting: r } = i,
                  a = void 0 !== r && r
                return {
                  queryKey: ["business-profiles", e, "landing-draft", t, s, a],
                  queryFn:
                    null == e || null == t
                      ? n.hT
                      : (i) => {
                          let { signal: n } = i
                          return c.Request.safePost("/chat/frontend/v1/business-profiles/creation", {
                            additionalHeaders: {
                              "ChatGPT-Account-ID": e,
                              "X-OpenAI-Expected-Account-Id": e,
                              "x-openai-use-sheep": "1",
                            },
                            requestBody: { action: "get_session", session_id: s },
                            expectedIdentity: { accountId: e, userId: t },
                            expectedErrorStatuses: [401, 403, 404, 410],
                            signal: n,
                          })
                        },
                  retry: !1,
                  staleTime: 6e4 * !a,
                  ...(a && { refetchOnMount: !0 }),
                  refetchOnWindowFocus: !1,
                }
              }),
              (b[0] = e),
              (b[1] = t),
              (b[2] = i))
            : (i = b[2])
          let A = (0, r.E)({ queries: k.map(i) }),
            [P, S] = (0, l.useState)(g)
          ;(b[3] !== e || b[4] !== w || b[5] !== S || b[6] !== t
            ? ((a = () => {
                if (!w || null == e || null == t) return
                let i = `${(0, m.y4)(e, t)}:dns`,
                  s = (e) => {
                    ;(null == e.key || e.key === i || e.key.startsWith(`${i}:`)) && S(Date.now())
                  }
                return (window.addEventListener("storage", s), () => window.removeEventListener("storage", s))
              }),
              (b[3] = e),
              (b[4] = w),
              (b[5] = S),
              (b[6] = t),
              (b[7] = a))
            : (a = b[7]),
            b[8] !== e || b[9] !== w || b[10] !== t
              ? ((d = [e, t, w]), (b[8] = e), (b[9] = w), (b[10] = t), (b[11] = d))
              : (d = b[11]),
            (0, l.useEffect)(a, d))
          let I = j.flatMap(h),
            M = !1,
            C = 1 / 0
          for (let [e, t] of A.entries()) {
            let i = k[e]
            if (null == i) continue
            if (t.isPending || (i.submitting && t.isFetching)) {
              M = !0
              continue
            }
            let s = t.data?.session ?? t.data?.name_first_session
            if (t.isError || null == s || s.session_id !== i.sessionId) continue
            let n = Date.parse(s.expires_at),
              r = n - P
            if (!Number.isFinite(n) || r <= 0) continue
            let a = "neutral"
            r < 36e5 ? (a = "danger") : r <= 432e5 && (a = "warning")
            let o = t.data?.session?.website_verification,
              l = Date.parse(o?.expires_at ?? ""),
              d = o?.status === "pending" && l > P,
              c = new Date(P).setHours(24, 0, 0, 0)
            ;((C = Math.min(C, n, c, r >= 36e5 ? n - 36e5 + 1 : 1 / 0, r > 432e5 ? n - 432e5 : 1 / 0, d ? l : 1 / 0)),
              I.push({
                draftId: i.draftId,
                name: i.draft?.name || s.details.name,
                businessType: s.details.business_type ?? null,
                domainVerificationPending: d,
                expiration: { deadline: n, observedAt: P, tone: a },
              }))
          }
          ;(b[12] !== C || b[13] !== S
            ? ((f = () => {
                let e
                if (!Number.isFinite(C)) return
                function t() {
                  ;(window.clearTimeout(e),
                    document.hidden ||
                      (e = window.setTimeout(
                        () => {
                          let e = Date.now()
                          ;(S(e), e < C && t())
                        },
                        Math.max(0, C - Date.now()),
                      )))
                }
                let i = function () {
                  ;(document.hidden || S(Date.now()), t())
                }
                return (
                  t(),
                  document.addEventListener("visibilitychange", i),
                  window.addEventListener("focus", i),
                  () => {
                    ;(document.removeEventListener("visibilitychange", i),
                      window.removeEventListener("focus", i),
                      window.clearTimeout(e))
                  }
                )
              }),
              (b[12] = C),
              (b[13] = S),
              (b[14] = f))
            : (f = b[14]),
            b[15] !== C ? ((v = [C]), (b[15] = C), (b[16] = v)) : (v = b[16]),
            (0, l.useEffect)(f, v))
          let T = M && 0 === I.length
          return (
            b[17] !== I || b[18] !== T
              ? ((y = { drafts: I, loading: T }), (b[17] = I), (b[18] = T), (b[19] = y))
              : (y = b[19]),
            y
          )
        },
        U0: function (e) {
          return new Set(
            e
              .filter((e) => e.can_manage && !e.access_revoked && !(0, f.E)(e.relationship, "viewer", "claim_pending"))
              .map((e) => e.business_profile_id),
          )
        },
        V_: y,
        jp: function (e) {
          return (
            v(e) ??
            (e.is_draft || "approved" !== e.status || e.canonical_target?.disposition === "existing_profile"
              ? null
              : e.business_profile_id)
          )
        },
        m6: b,
        nx: function (e, t, i, n) {
          let r,
            c,
            f,
            m,
            h,
            g,
            _,
            y,
            k,
            A,
            P,
            S = (0, s.c)(55)
          S[0] !== n ? ((r = void 0 === n ? { hideApproved: !1 } : n), (S[0] = n), (S[1] = r)) : (r = S[1])
          let { hideApproved: I, browseManagedProfileIds: M, reusePrefetchedList: C } = r,
            { userId: T } = (0, d.As)(),
            E = (0, o._U)(null != e && u.JW, p.eA),
            N = (0, o._U)(null != e && u.dx, p.eA),
            D = null != e && null != T && E
          S[2] !== e || S[3] !== T ? ((c = b(e, T)), (S[2] = e), (S[3] = T), (S[4] = c)) : (c = S[4])
          let q = c,
            F = !!C || q.refetchOnMount
          S[5] !== t || S[6] !== D || S[7] !== q || S[8] !== F
            ? ((f = { ...q, staleTime: q.staleTime, refetchOnMount: F, refetchOnWindowFocus: t, enabled: D }),
              (S[5] = t),
              (S[6] = D),
              (S[7] = q),
              (S[8] = F),
              (S[9] = f))
            : (f = S[9])
          let {
              data: R,
              fetchNextPage: O,
              hasNextPage: U,
              isError: z,
              isFetchNextPageError: L,
              isFetched: B,
              isFetching: W,
              isPending: G,
              refetch: K,
            } = (0, a.q)(f),
            Q = D ? (R?.pages.flatMap(j) ?? []) : [],
            V = new Set(Q.map(v).filter(w)).size >= 3
          S[10] !== M || S[11] !== I || S[12] !== i
            ? ((m = (e) => {
                var t
                return (
                  (t = M ?? i?.managedProfileIds),
                  !t?.has(e.business_profile_id) &&
                    (!i?.resolvingManagedProfiles || i.managedProfileIds.size > 0 || "approved" !== e.status)
                )
              }),
              (S[10] = M),
              (S[11] = I),
              (S[12] = i),
              (S[13] = m))
            : (m = S[13])
          let H = Q.filter(m),
            Y = H.length > 0,
            $ = null != M && U && !Y
          S[14] !== V || S[15] !== t || S[16] !== R || S[17] !== D || S[18] !== $ || S[19] !== z
            ? ((h = D && !z && ((t && !V) || ($ && (R?.pages.length ?? 0) < 3)) ? R?.pages.at(-1)?.next_cursor : null),
              (S[14] = V),
              (S[15] = t),
              (S[16] = R),
              (S[17] = D),
              (S[18] = $),
              (S[19] = z),
              (S[20] = h))
            : (h = S[20])
          let J = h
          ;(S[21] !== J || S[22] !== O || S[23] !== W
            ? ((g = () => {
                null == J || W || O({ cancelRefetch: !1 })
              }),
              (_ = [J, O, W]),
              (S[21] = J),
              (S[22] = O),
              (S[23] = W),
              (S[24] = g),
              (S[25] = _))
            : ((g = S[24]), (_ = S[25])),
            (0, l.useEffect)(g, _),
            S[26] !== V ||
            S[27] !== J ||
            S[28] !== M ||
            S[29] !== D ||
            S[30] !== N ||
            S[31] !== $ ||
            S[32] !== U ||
            S[33] !== Y ||
            S[34] !== z ||
            S[35] !== B ||
            S[36] !== W ||
            S[37] !== G
              ? ((y = function () {
                  return N || null != J || (D && !B && G)
                    ? "loading"
                    : D
                      ? $ && !z
                        ? "moreAvailable"
                        : V
                          ? "atDraftLimit"
                          : Y || (null == M && U)
                            ? "present"
                            : W
                              ? "refreshing"
                              : z
                                ? "unknown"
                                : "empty"
                      : "empty"
                }),
                (S[26] = V),
                (S[27] = J),
                (S[28] = M),
                (S[29] = D),
                (S[30] = N),
                (S[31] = $),
                (S[32] = U),
                (S[33] = Y),
                (S[34] = z),
                (S[35] = B),
                (S[36] = W),
                (S[37] = G),
                (S[38] = y))
              : (y = S[38]))
          let Z = y(),
            X = M?.size ? new Map(Q.filter((e) => M.has(e.business_profile_id)).map(x)) : void 0,
            ee = D && !z && U,
            et = D && W
          return (
            S[39] !== O ? ((k = () => void O({ cancelRefetch: !1 })), (S[39] = O), (S[40] = k)) : (k = S[40]),
            S[41] !== D || S[42] !== O || S[43] !== z || S[44] !== L || S[45] !== K
              ? ((A = D && z ? () => void (L ? O() : K()) : void 0),
                (S[41] = D),
                (S[42] = O),
                (S[43] = z),
                (S[44] = L),
                (S[45] = K),
                (S[46] = A))
              : (A = S[46]),
            S[47] !== Z || S[48] !== X || S[49] !== ee || S[50] !== et || S[51] !== k || S[52] !== A || S[53] !== H
              ? ((P = {
                  status: Z,
                  visibleCreations: H,
                  managedProfileNames: X,
                  hasNextPage: ee,
                  isFetching: et,
                  loadNextPage: k,
                  retry: A,
                }),
                (S[47] = Z),
                (S[48] = X),
                (S[49] = ee),
                (S[50] = et),
                (S[51] = k),
                (S[52] = A),
                (S[53] = H),
                (S[54] = P))
              : (P = S[54]),
            P
          )
        },
      },
    )
  },
  qHOU(e, t, i) {
    var s = i("IVLR"),
      n = i("wlzZ"),
      r = i("cteK"),
      a = i("SZCv"),
      o = i.n(a),
      l = i("Kwur"),
      d = i("OHD8"),
      c = i("eShZ"),
      u = i("kArL"),
      f = i("SFXr"),
      p = i("NmG1"),
      m = i("AW7I"),
      h = i("OwXb"),
      g = i("Fo5J"),
      _ = i("Ga5b"),
      v = i("Ha7K")
    function y(e) {
      return (
        ((e instanceof Error || e instanceof DOMException) && "TimeoutError" === e.name) ||
        (0, m.isTransientRequestError)(e)
      )
    }
    function b(e) {
      if (
        e?.inquiry_id != null &&
        !0 !== e.is_draft &&
        null == e.canonical_target &&
        ("pending" === e.status || "under_review" === e.status)
      )
        return e.persona_requires_action ?? "pending" === e.status
    }
    function x(e, t, i) {
      let { businessType: s, values: n } = e
      if (null == s) throw Error("A business type is required")
      let r = "ecommerce" === s,
        { delivery_policy: a, returns_policy: o } = r ? n : {}
      return {
        name: e.name,
        business_type: s,
        values: {
          category: n.category,
          description: n.description?.trim() ? n.description : void 0,
          website: n.website || void 0,
          ...("submit" === i
            ? { phone: r ? void 0 : n.phone }
            : { phone: n.phone || void 0, email: n.email || void 0 }),
          address: r ? void 0 : n.address,
          hours:
            "ecommerce" !== e.businessType
              ? e.values.hours
              : (0, g.l4)(e, t)
                ? e.confirmedEcommerceHours
                  ? e.values.hours
                  : e.savedEcommerceHours
                : void 0,
          delivery_policy: a,
          returns_policy: o,
        },
      }
    }
    i.d(
      t,
      {},
      {
        YH: function (e) {
          let t,
            i,
            a,
            w,
            j = new AbortController(),
            k = crypto.randomUUID(),
            A = new Map(),
            P = null,
            S = 0,
            I = 0,
            M = null
          function C(e, t, i, s = !1) {
            var n, r, a, o
            let l,
              d = t.creation
            if (
              P?.business_profile_id === e &&
              ((n = P),
              (r = d),
              (a = i !== I),
              (o = w === e),
              (l = n.inquiry_id === r?.inquiry_id),
              (o && a && !l) ||
                (null != b(r) &&
                  ((l && (a || "rejected" === n.status)) ||
                    "approved" === n.status ||
                    "cancelled" === n.status ||
                    n.canonical_target?.disposition === "existing_profile")) ||
                (n.published && r?.status === "approved" && !r.published))
            )
              return { ...t, creation: P }
            if ((I++, null != M && d?.inquiry_id === M)) {
              if (!0 === b(d))
                return ((P = { ...d, status: "under_review", persona_requires_action: !1 }), { ...t, creation: P })
              M = null
            }
            return s ||
              null == d ||
              null != d.persona_requires_action ||
              P?.persona_requires_action == null ||
              P.business_profile_id !== e ||
              P.inquiry_id !== d.inquiry_id ||
              null == b(d)
              ? ((P = d), t)
              : ((P = { ...d, persona_requires_action: P.persona_requires_action }), { ...t, creation: P })
          }
          let T = (0, s.Kf)({ accountId: e, subjectId: k, flowId: "creation", revision: k }),
            E = (t, i) => {
              let s = i?.signal == null ? j.signal : AbortSignal.any([j.signal, i.signal])
              return (
                s.throwIfAborted(),
                l.Request.safePost("/chat/frontend/v1/business-profiles/creation", {
                  additionalHeaders: {
                    ...(i?.statusOnly ? p.M : {}),
                    ...(0, n.LJ)("submit" === t.action ? "hub_create" : void 0),
                    "ChatGPT-Account-ID": e,
                    "X-OpenAI-Expected-Account-Id": e,
                    "x-openai-use-sheep": "1",
                  },
                  requestBody: t,
                  signal: s,
                  expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429, 503],
                }).then((e) => (s.throwIfAborted(), e))
              )
            },
            N = (e, t = j.signal) => (0, r.cA)({ signal: t, run: (t) => E(e, { signal: t }) }),
            D = (e, t, i, s = !1) =>
              (0, r.ck)({
                signal: t,
                maxAttempts: i,
                timeoutMs: 3e4,
                read: async (t) => {
                  let i = await E({ action: "get", business_profile_id: e }, { signal: t, statusOnly: s })
                  if (null != i.creation && i.creation.business_profile_id !== e)
                    throw Error("Business profile verification response did not match")
                  return i
                },
                isTransient: y,
              })
          function q(e, t, i, s = !1) {
            let n = JSON.stringify([e.profileId, e.field])
            if (A.get(n) !== e || e.current !== t || i.creation?.business_profile_id !== e.profileId) return
            let r = i.creation.contact_verifications?.find((t) => t.field === e.field)
            ;(s && (r?.challenge_id == null || e.receipt?.challengeId !== r.challenge_id)) ||
              (r?.status === "pending"
                ? null != r.challenge_id &&
                  (e.receipt = { idempotencyKey: t.idempotencyKey, challengeId: r.challenge_id })
                : A.delete(n))
          }
          async function F(e, t = j.signal, i) {
            let s = e.creation?.business_profile_id
            return null == s
              ? e
              : (
                  await (0, r.re)({
                    initial: e,
                    signal: t,
                    isPending: (e) =>
                      e.creation?.contact_verifications?.some(
                        (e) => "pending" === e.status && (null == i || e.field === i),
                      ) ?? !1,
                    read: "email" === i ? (0, _.K)((e) => D(s, e, 1)) : (e) => D(s, e),
                    intervalMs: 1e3,
                    maxReads: 30,
                    timeoutMs: 3e4,
                  })
                ).value
          }
          function R(e) {
            return E(e).catch((t) => {
              throw (((0, v.xp)(t) || (0, u.$)(t)) && a === e && (a = void 0), t)
            })
          }
          return {
            submissionKey: k,
            getPhoneDeliveryChannels: (e, t) =>
              E({ action: "get_phone_delivery_channels", session_value: e }, { signal: t }),
            recoverPendingSubmission: () =>
              a?.defer_verification === !0
                ? R(a).catch((e) => {
                    if (!((0, v.xp)(e) || (0, u.$)(e))) throw e
                  })
                : Promise.resolve(void 0),
            attach: () => {
              j.signal.aborted && (j = new AbortController())
              let e = j
              return () => e.abort()
            },
            throwIfAborted: () => j.signal.throwIfAborted(),
            async findVerificationMatch(t, i) {
              let s = j.signal,
                n = null
              try {
                return await (0, r.A6)({
                  signal: s,
                  isTransient: (e) => e instanceof Error && "AbortError" !== e.name && (0, d.$)(e),
                  lookup: async (s) => {
                    let { duplicate_lookup: r } = await s((e) =>
                      E({ action: "check_session_duplicate", business_profile_id: t }, { signal: e }),
                    )
                    if (r?.status !== "match" || !r.target_id || r.target_id === t) return null
                    let a = r.target_id,
                      o = await s((t) =>
                        (0, m.readProfileClaimPreparation)(a, { accountId: e, getAbortSignal: () => t }),
                      )
                    if (!(0, m.canSuggestProfileClaim)(o, !0)) return null
                    n = { profile: o, localContext: { businessEntityId: null } }
                    let l = await s((t) => (0, f.F)({ profile: o, accountId: e, locale: i, signal: t }))
                    return { profile: o, localContext: l }
                  },
                })
              } catch (e) {
                if (
                  (s.throwIfAborted(),
                  (e instanceof Error && "AbortError" === e.name) || c.FetchError.hasStatus(e, 401, 403))
                )
                  throw e
                return n
              }
            },
            read: (e, t) => {
              let i = I,
                s = S,
                n = null == t ? j.signal : AbortSignal.any([j.signal, t]),
                r = []
              for (let t of A.values())
                t?.profileId === e && null != t.current && r.push({ contact: t, attempt: t.current })
              return D(e, n)
                .then((e) => {
                  if (s !== S) throw new DOMException("Contact verification changed", "AbortError")
                  return F(e, n)
                })
                .then((t) => {
                  if (s !== S) throw new DOMException("Contact verification changed", "AbortError")
                  for (let { contact: e, attempt: i } of r) q(e, i, t, !0)
                  return (S++, C(e, t, i))
                })
            },
            cancel: (e) => E({ action: "cancel", business_profile_id: e }),
            async readSavedStatus(e, t) {
              let i = t ? AbortSignal.any([j.signal, t]) : j.signal,
                s = I
              ;(await Promise.resolve(), i.throwIfAborted())
              let n = await D(e, i, 1, !0)
              if (null == n.creation) throw Error("Missing business profile creation")
              return C(e, n.creation.is_draft ? await F(n, i) : n, s, !0)
            },
            submittedPersonaCreation: (e, t) =>
              ("pending" === e.status || "under_review" === e.status) && e.inquiry_id === t
                ? ((M = t), (P = { ...e, status: "under_review", persona_requires_action: !1 }))
                : e,
            async retryPersona(e, t) {
              let i = I,
                s = await E({ action: "retry_persona", business_profile_id: e, inquiry_id: t }),
                n = s.creation
              if (
                n?.business_profile_id !== e ||
                (null != s.launch_url &&
                  (null == n.inquiry_id ||
                    n.inquiry_id === t ||
                    new URL(s.launch_url).searchParams.get("inquiry-id") !== n.inquiry_id))
              )
                throw Error("Business profile Persona retry response did not match")
              w = e
              let r = C(e, s, P?.status === "rejected" && P.inquiry_id === t ? I : i)
              if (null == s.launch_url) return r
              if (r.creation?.status === "pending" && null == r.creation.inquiry_id) {
                let t = I,
                  i = await D(e, j.signal, 1, !0)
                r = C(e, i, t, !0)
              }
              return {
                ...r,
                launch_url: r.creation?.inquiry_id === n.inquiry_id && !0 === b(r.creation) ? s.launch_url : null,
              }
            },
            async resume(e, t) {
              let i = await E({ action: "resume", business_profile_id: e }, { statusOnly: "status" === t })
              if ("launch" === t) return i
              if (i.creation?.business_profile_id !== e)
                throw Error("Business profile verification response did not match")
              return { ...i, launch_url: null }
            },
            save: async function e(s, n, r = !1) {
              let a = x(s, r, "save_draft"),
                l = n ?? t ?? s.profileId,
                d = {
                  action: "save_draft",
                  ...(0, h.qK)(s.workspaceId),
                  business_profile_id: l,
                  idempotency_key: null == l ? k : void 0,
                  details: a,
                }
              null == l && null == i && (i = d)
              let f = null == l ? (i ?? d) : d,
                p = P,
                m = new Map(),
                _ = P?.business_profile_id === l ? P?.details.values : void 0
              for (let e of ["phone", "email"])
                if (null == _ || (0, g.Re)(e, _[e] ?? "") !== (0, g.Re)(e, a.values[e] ?? "")) {
                  for (let [t, i] of (T.cancel(JSON.stringify([l, e])), A))
                    i?.profileId === l && i?.field === e && (m.set(t, i), A.set(t, null))
                  P = null
                }
              let y = ++S,
                b = await E(f).catch((e) => {
                  if (
                    ((0, h.Wn)(e) || (0, u.$)(e) || (0, v.er)(e) || c.FetchError.hasStatus(e, 400, 422)) &&
                    ((i = void 0), S === y)
                  )
                    for (let [e, t] of ((P = p), m)) A.has(e) && null == A.get(e) && A.set(e, t)
                  throw e
                })
              return ((t = b.creation?.business_profile_id),
              (P = b.creation),
              (i = void 0),
              null == t || (o()(f.details, a) && f.workspace_id === d.workspace_id))
                ? b
                : e(s, t, r)
            },
            send: (e, t, i) => {
              let n = JSON.stringify([e, t]),
                r = "phone" === t ? i : "email"
              return T.execute({
                selection: { checkKey: n, target: e, channel: r, challengeId: null, challengeStatus: null },
                operation: "send_contact_otp",
                signal: j.signal,
                coalesce: !0,
                run: ({ signal: n }) =>
                  (async function (e, t, i, n) {
                    let r = "phone" === t ? i : void 0,
                      a = JSON.stringify([e, t]),
                      o = A.get(a)
                    null == o && ((o = { profileId: e, field: t, current: void 0, receipt: void 0 }), A.set(a, o))
                    let l = o.current,
                      d = l?.channel === (r ?? "email"),
                      u = {
                        channel: r ?? "email",
                        idempotencyKey: d && null != l ? l.idempotencyKey : crypto.randomUUID(),
                      },
                      f = o.current,
                      p = o.receipt
                    ;((o.current = u), o.receipt?.idempotencyKey !== u.idempotencyKey && (o.receipt = void 0))
                    let m = await (0, s.sA)({
                        recovering: d,
                        throwIfStale: () => n.throwIfAborted(),
                        send: async (i) => {
                          ;(i &&
                            ((f = u),
                            (p = o.receipt),
                            (u = { ...u, idempotencyKey: crypto.randomUUID() }),
                            (o.current = u),
                            (o.receipt = void 0),
                            A.set(a, o)),
                            S++)
                          let s = await N(
                            {
                              action: "send_contact_otp",
                              business_profile_id: e,
                              field: t,
                              channel: r,
                              idempotency_key: u.idempotencyKey,
                            },
                            n,
                          ).catch((e) => {
                            throw (
                              c.FetchError.hasStatus(e, 400, 422) &&
                                !n.aborted &&
                                A.get(a) === o &&
                                o.current === u &&
                                ((o.current = f), (o.receipt = p)),
                              e
                            )
                          })
                          return (n.throwIfAborted(), q(o, u, s), s)
                        },
                        getRetryDeadline: (i) => {
                          let s = i.creation?.contact_verifications?.find((e) => e.field === t)
                          return i.creation?.business_profile_id === e &&
                            s?.status === "pending" &&
                            null != s.challenge_id &&
                            (0, g.Re)(t, s.target) === (0, g.Re)(t, i.creation.details.values[t] ?? "")
                            ? s.resend_available_at
                            : void 0
                        },
                      }),
                      h = await F(m, n, t)
                    return (n.throwIfAborted(), q(o, u, h), h)
                  })(e, t, i, n),
                onSettled: () => {
                  S++
                },
              })
            },
            verify: (e, t, i, s) =>
              N({ action: "verify_contact_otp", business_profile_id: e, field: t, challenge_id: i, code: s }),
            launchLegacy: async (e, t, i, s = !1, n) => {
              if (null != n) {
                if (n.business_profile_id !== t) throw Error("The saved draft did not match the profile")
                ;(S++, (P = n))
              }
              if (null != t) {
                if (
                  "defer_persona" === i &&
                  P?.business_profile_id === t &&
                  P.is_draft &&
                  "ecommerce" === P.details.business_type &&
                  null != P.details.values.hours &&
                  !(0, g.l4)({ ...e, savedEcommerceHours: P.details.values.hours }, s)
                ) {
                  let { creation: e } = await E({
                    action: "save_draft",
                    business_profile_id: t,
                    details: { ...P.details, values: { ...P.details.values, hours: null } },
                  })
                  if (e?.business_profile_id !== t || null != e.details.values.hours)
                    throw Error("The saved business hours were not cleared")
                  P = e
                }
                return "defer_persona" === i
                  ? E({ action: "submit", business_profile_id: t, defer_verification: !0, ...(0, h.qK)(e.workspaceId) })
                  : E({ action: "resume", business_profile_id: t })
              }
              return (
                null == a &&
                  (a = {
                    action: "submit",
                    ...(0, h.qK)(e.workspaceId),
                    ...("defer_persona" === i ? { defer_verification: !0 } : {}),
                    idempotency_key: k,
                    details: x(e, s, "submit"),
                  }),
                R(a)
              )
            },
            launch: (e, t) => E({ action: t ? "submit" : "resume", business_profile_id: e }),
          }
        },
        Z0: b,
        b: function (e) {
          return e?.status === "under_review" && null == e.persona_requires_action
        },
      },
    )
  },
  c4T0(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("Uokk"),
      a = i("ygO2"),
      o = i("fUne"),
      l = i("mUDD")
    i.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            i,
            d,
            c,
            u,
            f,
            p,
            m,
            h,
            g,
            _ = (0, n.c)(18),
            { onBack: v, onRetry: y } = e
          return (
            _[0] !== v ? ((t = (e) => !e && v()), (_[0] = v), (_[1] = t)) : (t = _[1]),
            _[2] !== y
              ? ((i = (e) => {
                  ;(e.preventDefault(), e.stopPropagation(), y())
                }),
                (_[2] = y),
                (_[3] = i))
              : (i = _[3]),
            _[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, s.jsx)(l.c7, {
                  title: (0, s.jsx)(o.L3, {
                    children: (0, s.jsx)(r.A, {
                      id: "businessProfiles.entry.title",
                      defaultMessage: "Business Profile",
                    }),
                  }),
                })),
                (_[4] = d))
              : (d = _[4]),
            _[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = (0, s.jsxs)(l.OO, {
                  children: [
                    d,
                    (0, s.jsx)(o.rr, {
                      "aria-live": "polite",
                      children: (0, s.jsx)(r.A, {
                        id: "businessProfiles.entry.checkFailed",
                        defaultMessage: "Couldn\u2019t check access. Try again",
                      }),
                    }),
                  ],
                })),
                (_[5] = c))
              : (c = _[5]),
            _[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((u = (0, s.jsx)(r.A, { id: "businessProfiles.entry.back", defaultMessage: "Back" })), (_[6] = u))
              : (u = _[6]),
            _[7] !== v
              ? ((f = (0, s.jsx)(a.$, {
                  type: "button",
                  color: "outlineGhost",
                  size: "beaconAction",
                  onClick: v,
                  children: u,
                })),
                (_[7] = v),
                (_[8] = f))
              : (f = _[8]),
            _[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((p = (0, s.jsx)(a.$, {
                  type: "submit",
                  color: "primary",
                  size: "beaconAction",
                  children: (0, s.jsx)(r.A, { id: "businessProfiles.entry.retry", defaultMessage: "Retry" }),
                })),
                (_[9] = p))
              : (p = _[9]),
            _[10] !== f
              ? ((m = (0, s.jsx)(l.OO, { children: (0, s.jsxs)(l.Es, { children: [f, p] }) })),
                (_[10] = f),
                (_[11] = m))
              : (m = _[11]),
            _[12] !== i || _[13] !== m
              ? ((h = (0, s.jsxs)(l.R4, { as: "form", onSubmit: i, children: [c, m] })),
                (_[12] = i),
                (_[13] = m),
                (_[14] = h))
              : (h = _[14]),
            _[15] !== t || _[16] !== h
              ? ((g = (0, s.jsx)(o.lG, { open: !0, onOpenChange: t, children: h })),
                (_[15] = t),
                (_[16] = h),
                (_[17] = g))
              : (g = _[17]),
            g
          )
        },
      },
    )
  },
  erDK(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("JyQW"),
      a = i("Uokk"),
      o = i("To5n")
    i.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            i,
            l,
            d,
            c,
            u,
            f,
            p,
            m,
            h,
            g,
            _ = (0, n.c)(27),
            { feedId: v, uploadId: y, uploadedAt: b, status: x } = e,
            w = void 0 === x ? "failed" : x,
            [j] = (0, o.ok)()
          if (_[0] !== v || _[1] !== j || _[2] !== y || _[3] !== b) {
            let e = new URLSearchParams(j)
            e.set("activity", "issues")
            let n = new URLSearchParams({ feed: v })
            ;(null != y ? n.set("upload", y) : null != b && n.set("at", b),
              (i = r.m),
              (u = "top"),
              _[11] === Symbol.for("react.memo_cache_sentinel")
                ? ((f = (0, s.jsx)(a.A, { id: "businessProfiles.activity.viewIssue", defaultMessage: "View issue" })),
                  (_[11] = f))
                : (f = _[11]),
              (t = o.N_),
              (c = "cursor-interaction text-inherit hover:underline focus-visible:underline"),
              (l = e.toString()),
              (d = n.toString()),
              (_[0] = v),
              (_[1] = j),
              (_[2] = y),
              (_[3] = b),
              (_[4] = t),
              (_[5] = i),
              (_[6] = l),
              (_[7] = d),
              (_[8] = c),
              (_[9] = u),
              (_[10] = f))
          } else ((t = _[4]), (i = _[5]), (l = _[6]), (d = _[7]), (c = _[8]), (u = _[9]), (f = _[10]))
          return (
            _[12] !== l || _[13] !== d
              ? ((p = { search: l, hash: d }), (_[12] = l), (_[13] = d), (_[14] = p))
              : (p = _[14]),
            _[15] !== w
              ? ((m =
                  "completed_with_errors" === w
                    ? (0, s.jsx)(a.A, {
                        id: "businessProfiles.activity.processedWithIssues",
                        defaultMessage: "Processed with issues",
                      })
                    : (0, s.jsx)(a.A, { id: "businessProfiles.activity.failed", defaultMessage: "Failed" })),
                (_[15] = w),
                (_[16] = m))
              : (m = _[16]),
            _[17] !== t || _[18] !== c || _[19] !== p || _[20] !== m
              ? ((h = (0, s.jsx)(t, { className: c, to: p, children: m })),
                (_[17] = t),
                (_[18] = c),
                (_[19] = p),
                (_[20] = m),
                (_[21] = h))
              : (h = _[21]),
            _[22] !== i || _[23] !== u || _[24] !== f || _[25] !== h
              ? ((g = (0, s.jsx)(i, { side: u, content: f, children: h })),
                (_[22] = i),
                (_[23] = u),
                (_[24] = f),
                (_[25] = h),
                (_[26] = g))
              : (g = _[26]),
            g
          )
        },
      },
    )
  },
  X16R(e, t, i) {
    i.d(t, { n: () => ef })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("JyQW"),
      a = i("UNil"),
      o = i("V6y6"),
      l = i("aIId"),
      d = i("Qj3r"),
      c = i("kjzf"),
      u = i("on57"),
      f = i("AApV"),
      p = i("VsZQ"),
      m = i("Uokk"),
      h = i("H5Qk"),
      g = i("To5n"),
      _ = i("Kwur"),
      v = i("ygO2"),
      y = i("xs0e"),
      b = i("HOLv"),
      x = i("bVeK"),
      w = i("wZQ4"),
      j = i("BrP7"),
      k = i("ZEx5"),
      A = i("OHD8"),
      P = i("eShZ"),
      S = i("C1dV"),
      I = i("XEoY"),
      M = i("erDK"),
      C = i("GHUh"),
      T = i("fUne"),
      E = i("mUDD"),
      N = i("v2mk"),
      D = i("X7jl"),
      q = i("neoc"),
      F = i("G6H4"),
      R = i("Gnfq"),
      O = i("hdtQ"),
      U = i("fDDa"),
      z = i("RNul"),
      L = i("GlQn")
    function B(e) {
      let t,
        i = (0, n.c)(5),
        { reason: r, field: a } = e
      if (null == r || "unknown" === r || "other" === r) {
        let e
        return (
          i[0] !== a
            ? ((e = (0, s.jsx)("p", {
                className: "text-sm text-secondary select-text",
                children: (0, s.jsx)(m.A, {
                  id: "businessProfiles.activity.examples.noSavedReason",
                  defaultMessage:
                    "No specific validation reason was saved for {field}. Check {field} against the linked file requirements, correct it and upload again",
                  values: { field: a },
                }),
              })),
              (i[0] = a),
              (i[1] = e))
            : (e = i[1]),
          e
        )
      }
      return (
        i[2] !== a || i[3] !== r
          ? ((t = (0, s.jsxs)("p", {
              className: "text-sm text-secondary select-text",
              children: [
                (0, s.jsx)(L.P, { reason: r, field: a, part: "cause", endWithPeriod: !0, showLabel: !1 }),
                (0, s.jsx)(L.P, { reason: r, field: a, part: "action", showLabel: !1 }),
              ],
            })),
            (i[2] = a),
            (i[3] = r),
            (i[4] = t))
          : (t = i[4]),
        t
      )
    }
    var W = i("Tox4")
    function G(e) {
      let t,
        i,
        a,
        o,
        l,
        d,
        c,
        f = (0, n.c)(37),
        { data: h, error: g, isFetching: _, onRetry: y, diagnostics: x, profileWebsite: w } = e,
        j = (0, p.A)()
      if (f[0] !== h || f[1] !== x || f[2] !== g || f[3] !== j || f[4] !== _ || f[5] !== y || f[6] !== w) {
        let e,
          n,
          r = X(w)
        ;(f[10] !== h?.examples || f[11] !== g
          ? ((e = null == g ? (h?.examples ?? []) : []), (f[10] = h?.examples), (f[11] = g), (f[12] = e))
          : (e = f[12]),
          (i = e))
        let o = [...new Set([...(x ?? []).flatMap(Z), ...i.map(J)])]
        ;(f[13] !== i ? ((n = i.some($)), (f[13] = i), (f[14] = n)) : (n = f[14]), (a = n))
        let l = new Set(i.map(Y)).size > 1
        if (_ && null == h) {
          let e, i, n
          ;(f[15] !== j
            ? ((e = j.formatMessage({
                id: "businessProfiles.activity.examples.loading",
                defaultMessage: "Loading row details",
              })),
              (f[15] = j),
              (f[16] = e))
            : (e = f[16]),
            f[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, s.jsx)(z.y, { className: "size-4.5 text-secondary" })), (f[17] = i))
              : (i = f[17]),
            f[18] !== e
              ? ((n = (0, s.jsx)("div", { role: "status", "aria-label": e, children: i })), (f[18] = e), (f[19] = n))
              : (n = f[19]),
            (t = n))
        } else if (null != g) {
          let e, i, n
          ;(f[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                role: "alert",
                children: (0, s.jsx)(m.A, {
                  id: "businessProfiles.activity.examples.error",
                  defaultMessage: "Could not load row details",
                }),
              })),
              (f[20] = e))
            : (e = f[20]),
            f[21] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, s.jsx)(m.A, { id: "businessProfiles.activity.examples.retry", defaultMessage: "Retry" })),
                (f[21] = i))
              : (i = f[21]),
            f[22] !== y
              ? ((n = (0, s.jsxs)("div", {
                  className: "flex flex-col gap-3",
                  children: [e, (0, s.jsx)(v.$, { color: "outlineGhost", size: "compact", onClick: y, children: i })],
                })),
                (f[22] = y),
                (f[23] = n))
              : (n = f[23]),
            (t = n))
        } else if (null != h && 0 === i.length) {
          let e
          ;(f[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, s.jsx)(m.A, {
                  id: "businessProfiles.activity.examples.emptyGuidance",
                  defaultMessage:
                    "Row details are not available for this upload. Check the affected fields against the feed requirements before uploading again",
                }),
              })),
              (f[24] = e))
            : (e = f[24]),
            (t = e))
        } else
          t = o.map((e) => {
            let t = i.filter((t) => t.field === e),
              n = [...new Set(t.map(H))],
              a = x?.find((t) => t.field === e),
              o = a?.rows_affected
            return (0, s.jsxs)(
              "div",
              {
                className: (0, u.A)("flex flex-col gap-4 p-4", "fieldCard-y7rCNK"),
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex items-baseline justify-between gap-4",
                    children: [
                      (0, s.jsx)("h4", {
                        className: "min-w-0 font-mono text-sm font-medium break-all select-text",
                        children: e,
                      }),
                      a?.code === "missing_required_column"
                        ? (0, s.jsx)("span", {
                            className: "shrink-0 text-xs text-tertiary",
                            children: (0, s.jsx)(m.A, {
                              id: "businessProfiles.activity.required",
                              defaultMessage: "Required",
                            }),
                          })
                        : null,
                      a?.code !== "missing_required_column" && null != o
                        ? (0, s.jsx)("span", {
                            className: "shrink-0 text-xs text-tertiary",
                            children: (0, s.jsx)(m.A, {
                              id: "businessProfiles.activity.affectedRows",
                              defaultMessage: "{rows, plural, one {# row} other {# rows}}",
                              values: { rows: o },
                            }),
                          })
                        : null,
                    ],
                  }),
                  0 === n.length
                    ? (0, s.jsx)("div", {
                        className: "text-sm text-secondary select-text",
                        children: (0, s.jsx)(W.g, { field: e }),
                      })
                    : null,
                  n.map((i, n) => {
                    let a = t.filter((e) => (e.reason ?? null) === i),
                      o =
                        "url" === e &&
                        null != r &&
                        (0, N.E)(i, "unverified_product_domain", "product_domain_outside_profile")
                          ? [
                              ...new Set(
                                a.flatMap((e) => {
                                  if (e.value_redacted || e.value_truncated) return []
                                  let t = X(e.failed_value)
                                  return null != t && t !== r ? [t] : []
                                }),
                              ),
                            ]
                          : [],
                      d = [...new Set(a.map(V))]
                    return (0, s.jsxs)(
                      "div",
                      {
                        className: (0, u.A)("flex flex-col", n > 0 && "border-t border-subtle pt-4"),
                        children: [
                          (0, s.jsx)("div", {
                            className: "mb-3",
                            children:
                              null != r && o.length > 0
                                ? (0, s.jsx)("p", {
                                    className: "text-sm wrap-anywhere text-secondary select-text",
                                    children: (0, s.jsx)(m.A, {
                                      id: "businessProfiles.activity.examples.productUrlDomainMismatchWithBoldDomains",
                                      defaultMessage:
                                        "Expected <strong>\u201C{expectedDomain}\u201D</strong>, but got <strong>{actualDomains}</strong>. Use the website domain in Contact for your product URLs and upload the feed again",
                                      values: { expectedDomain: r, actualDomains: j.formatList(o.map(Q)), strong: K },
                                    }),
                                  })
                                : (0, s.jsx)(B, { reason: i, field: e }),
                          }),
                          d.flatMap((e) =>
                            [!0, !1].map((t) => {
                              let i = a.filter((i) => i.source_file === e && ei(i) === t)
                              return 0 === i.length
                                ? null
                                : (0, s.jsx)(ee, { examples: i, hasProductId: t, showFile: l }, JSON.stringify([e, t]))
                            }),
                          ),
                        ],
                      },
                      JSON.stringify([i]),
                    )
                  }),
                ],
              },
              e,
            )
          })
        ;((f[0] = h),
          (f[1] = x),
          (f[2] = g),
          (f[3] = j),
          (f[4] = _),
          (f[5] = y),
          (f[6] = w),
          (f[7] = t),
          (f[8] = i),
          (f[9] = a))
      } else ((t = f[7]), (i = f[8]), (a = f[9]))
      return (
        f[25] !== i.length
          ? ((o = (0, s.jsx)("h3", {
              className: "text-base leading-6.5 font-normal select-none",
              children:
                i.length > 0
                  ? (0, s.jsx)(m.A, {
                      id: "businessProfiles.activity.examples.valuesToFix",
                      defaultMessage: "Values to fix",
                    })
                  : (0, s.jsx)(m.A, {
                      id: "businessProfiles.activity.examples.rowDetails",
                      defaultMessage: "Row details",
                    }),
            })),
            (f[25] = i.length),
            (f[26] = o))
          : (o = f[26]),
        f[27] !== i.length || f[28] !== a || f[29] !== j
          ? ((l =
              i.length > 0
                ? (0, s.jsx)(r.m, {
                    content: (0, s.jsxs)("div", {
                      className: "flex flex-col gap-2",
                      children: [
                        (0, s.jsx)("p", {
                          children: (0, s.jsx)(m.A, {
                            id: "businessProfiles.activity.examples.sampleHelp",
                            defaultMessage:
                              "We show up to 5 examples for each detail that needs fixing, like price or availability. There may be more in your file. A product can have more than one problem.",
                          }),
                        }),
                        a
                          ? (0, s.jsx)("p", {
                              children: (0, s.jsx)(m.A, {
                                id: "businessProfiles.activity.examples.filePositionHelp",
                                defaultMessage:
                                  "File position is where we found the item when reading your file. It may differ from the row number in your spreadsheet.",
                              }),
                            })
                          : null,
                      ],
                    }),
                    children: (0, s.jsx)(v.$, {
                      type: "button",
                      color: "ghostSecondary",
                      size: "icon",
                      "aria-label": j.formatMessage({
                        id: "businessProfiles.activity.examples.sampleHelpLabel",
                        defaultMessage: "About these samples",
                      }),
                      children: (0, s.jsx)(b.I, { asset: O.c, className: "shrink-0" }),
                    }),
                  })
                : null),
            (f[27] = i.length),
            (f[28] = a),
            (f[29] = j),
            (f[30] = l))
          : (l = f[30]),
        f[31] !== o || f[32] !== l
          ? ((d = (0, s.jsxs)("div", { className: "flex items-center gap-1", children: [o, l] })),
            (f[31] = o),
            (f[32] = l),
            (f[33] = d))
          : (d = f[33]),
        f[34] !== t || f[35] !== d
          ? ((c = (0, s.jsxs)("section", {
              className: "flex flex-col gap-4 border-t border-subtle pt-6",
              children: [d, t],
            })),
            (f[34] = t),
            (f[35] = d),
            (f[36] = c))
          : (c = f[36]),
        c
      )
    }
    function K(e) {
      return (0, s.jsx)("strong", { className: "font-semibold", children: e })
    }
    function Q(e) {
      return `\u{201C}${e}\u{201D}`
    }
    function V(e) {
      return e.source_file
    }
    function H(e) {
      return e.reason ?? null
    }
    function Y(e) {
      return e.source_file
    }
    function $(e) {
      return !ei(e)
    }
    function J(e) {
      return e.field
    }
    function Z(e) {
      return null == e.field ? [] : [e.field]
    }
    function X(e) {
      return (0, U.f$)(e)?.hostname.replace(/\.+$/, "")
    }
    function ee(e) {
      let t,
        i,
        r,
        a,
        o,
        l,
        d,
        c,
        g,
        _,
        y,
        b = (0, n.c)(35),
        { examples: x, hasProductId: w, showFile: j } = e,
        k = (0, p.A)(),
        [A, P] = (0, f.useState)(!1)
      b[0] !== x || b[1] !== A ? ((t = A ? x : x.slice(0, 2)), (b[0] = x), (b[1] = A), (b[2] = t)) : (t = b[2])
      let S = t,
        I = x[0].source_file
      if (
        (b[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, u.A)("w-full table-fixed border-collapse text-start text-sm select-text", "samples-e_Vl1r")),
            (b[3] = i))
          : (i = b[3]),
        b[4] !== x[0].field || b[5] !== x[0].source_file
          ? ((r = (0, s.jsx)("caption", {
              className: "sr-only",
              children: (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.examples.tableCaption",
                defaultMessage: "Examples for {field} in {file}",
                values: { field: x[0].field, file: x[0].source_file },
              }),
            })),
            (b[4] = x[0].field),
            (b[5] = x[0].source_file),
            (b[6] = r))
          : (r = b[6]),
        b[7] !== w
          ? ((a = (0, s.jsx)("th", {
              scope: "col",
              className: "py-3 pe-2 text-start text-xs font-normal text-tertiary",
              children: w
                ? (0, s.jsx)(m.A, {
                    id: "businessProfiles.activity.examples.productIdHeading",
                    defaultMessage: "Product ID",
                  })
                : (0, s.jsx)(m.A, {
                    id: "businessProfiles.activity.examples.filePosition",
                    defaultMessage: "File position",
                  }),
            })),
            (b[7] = w),
            (b[8] = a))
          : (a = b[8]),
        b[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)("th", {
              scope: "col",
              className: "py-3 ps-2 pe-3 text-start text-xs font-normal text-tertiary",
              children: (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.examples.currentValue",
                defaultMessage: "Current value",
              }),
            })),
            (b[9] = o))
          : (o = b[9]),
        b[10] !== a
          ? ((l = (0, s.jsx)("thead", {
              children: (0, s.jsxs)("tr", { className: "border-b border-subtle", children: [a, o] }),
            })),
            (b[10] = a),
            (b[11] = l))
          : (l = b[11]),
        b[12] !== w || b[13] !== j || b[14] !== S)
      ) {
        let e
        ;(b[16] !== w || b[17] !== j
          ? ((e = (e, t) =>
              (0, s.jsxs)(
                "tr",
                {
                  className: "border-b border-subtle last:border-0",
                  children: [
                    (0, s.jsx)("td", {
                      className: "py-3 pe-2 align-top break-all",
                      children: w
                        ? e.product_id
                        : (0, s.jsxs)(s.Fragment, {
                            children: [
                              (0, s.jsx)(h.Gr, { value: e.row_number }),
                              j ? " " : null,
                              j
                                ? (0, s.jsx)("span", {
                                    className: "block text-xs text-secondary",
                                    children: e.source_file,
                                  })
                                : null,
                            ],
                          }),
                    }),
                    (0, s.jsxs)("td", {
                      className: "py-3 ps-2 pe-3 align-top break-all whitespace-pre-wrap",
                      children: [
                        (0, s.jsx)(et, { example: e }),
                        e.value_truncated
                          ? (0, s.jsx)("span", {
                              className: "mt-1 block text-xs text-tertiary",
                              children: (0, s.jsx)(m.A, {
                                id: "businessProfiles.activity.examples.truncated",
                                defaultMessage: "Long value shortened",
                              }),
                            })
                          : null,
                      ],
                    }),
                  ],
                },
                JSON.stringify([e.row_number, t]),
              )),
            (b[16] = w),
            (b[17] = j),
            (b[18] = e))
          : (e = b[18]),
          (d = S.map(e)),
          (b[12] = w),
          (b[13] = j),
          (b[14] = S),
          (b[15] = d))
      } else d = b[15]
      return (
        b[19] !== d ? ((c = (0, s.jsx)("tbody", { children: d })), (b[19] = d), (b[20] = c)) : (c = b[20]),
        b[21] !== x[0].source_file || b[22] !== r || b[23] !== l || b[24] !== c
          ? ((g = (0, s.jsxs)("table", { title: I, className: i, children: [r, l, c] })),
            (b[21] = x[0].source_file),
            (b[22] = r),
            (b[23] = l),
            (b[24] = c),
            (b[25] = g))
          : (g = b[25]),
        b[26] !== x[0].field || b[27] !== x[0].source_file || b[28] !== x.length || b[29] !== A || b[30] !== k
          ? ((_ =
              x.length > 2
                ? (0, s.jsx)("div", {
                    className: "mt-1 self-start py-2",
                    children: (0, s.jsx)(v.$, {
                      color: "ghostAccent",
                      size: "inline",
                      className: "hover:underline",
                      "aria-expanded": A,
                      "aria-label": A
                        ? k.formatMessage(
                            {
                              id: "businessProfiles.activity.examples.showFewerLabel",
                              defaultMessage: "Show fewer {field} examples in {file}",
                            },
                            { field: x[0].field, file: x[0].source_file },
                          )
                        : k.formatMessage(
                            {
                              id: "businessProfiles.activity.examples.showMoreLabel",
                              defaultMessage:
                                "{count, plural, one {Show # more {field} example in {file}} other {Show # more {field} examples in {file}}}",
                            },
                            { count: x.length - 2, field: x[0].field, file: x[0].source_file },
                          ),
                      onClick: () => P(!A),
                      children: A
                        ? (0, s.jsx)(m.A, {
                            id: "businessProfiles.activity.examples.showFewer",
                            defaultMessage: "Show fewer examples",
                          })
                        : (0, s.jsx)(m.A, {
                            id: "businessProfiles.activity.examples.showMore",
                            defaultMessage: "{count, plural, one {Show # more example} other {Show # more examples}}",
                            values: { count: x.length - 2 },
                          }),
                    }),
                  })
                : null),
            (b[26] = x[0].field),
            (b[27] = x[0].source_file),
            (b[28] = x.length),
            (b[29] = A),
            (b[30] = k),
            (b[31] = _))
          : (_ = b[31]),
        b[32] !== g || b[33] !== _
          ? ((y = (0, s.jsxs)("div", { className: "flex flex-col", children: [g, _] })),
            (b[32] = g),
            (b[33] = _),
            (b[34] = y))
          : (y = b[34]),
        y
      )
    }
    function et(e) {
      let t,
        i,
        r = (0, n.c)(7),
        { example: a } = e
      if (a.value_redacted) {
        let e
        return (
          r[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("span", {
                className: "text-secondary",
                children: (0, s.jsx)(m.A, {
                  id: "businessProfiles.activity.examples.redacted",
                  defaultMessage: "Hidden: URL contains credentials",
                }),
              })),
              (r[0] = e))
            : (e = r[0]),
          e
        )
      }
      if (null == a.failed_value && (0, N.E)(a.reason, "missing", "none")) {
        let e
        return (
          r[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("span", {
                className: "text-secondary",
                children: (0, s.jsx)(m.A, {
                  id: "businessProfiles.activity.examples.missingValue",
                  defaultMessage: "No value supplied",
                }),
              })),
              (r[1] = e))
            : (e = r[1]),
          e
        )
      }
      if (null == a.failed_value) {
        let e
        return (
          r[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("span", {
                className: "text-secondary",
                children: (0, s.jsx)(m.A, {
                  id: "businessProfiles.activity.examples.unavailableValue",
                  defaultMessage: "Value not available",
                }),
              })),
              (r[2] = e))
            : (e = r[2]),
          e
        )
      }
      return (
        r[3] !== a.failed_value
          ? ((t = JSON.stringify(a.failed_value)), (r[3] = a.failed_value), (r[4] = t))
          : (t = r[4]),
        r[5] !== t ? ((i = (0, s.jsx)("span", { children: t })), (r[5] = t), (r[6] = i)) : (i = r[6]),
        i
      )
    }
    function ei(e) {
      return null != e.product_id && "" !== e.product_id.trim()
    }
    function es(e) {
      let t,
        i,
        r,
        a,
        o = (0, n.c)(27),
        { code: l, upload: d, panel: c } = e
      if ("manual_upload_not_started" === l) {
        let e
        return (
          o[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.manualUploadNotStarted",
                defaultMessage: "File processing did not start",
              })),
              (o[0] = e))
            : (e = o[0]),
          e
        )
      }
      if ("hosted_upload_failed" === l) {
        let e
        return (
          o[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.hostedUploadFailed",
                defaultMessage: "Hosted URL upload failed",
              })),
              (o[1] = e))
            : (e = o[1]),
          e
        )
      }
      if (void 0 !== c && c) {
        let e
        return (
          o[2] !== l
            ? ((e = (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.panelTitle",
                defaultMessage:
                  "{code, select, invalid_value {Invalid product values} missing_required_column {Missing required field} invalid_gzip {Invalid gzip file} unsupported_file_type {File format issue} invalid_sftp_directory_layout {SFTP directory layout} other {Unclassified issue}}",
                values: { code: l },
              })),
              (o[2] = l),
              (o[3] = e))
            : (e = o[3]),
          e
        )
      }
      if ("unsupported_file_type" === l) {
        let e, t
        o[4] !== l || o[5] !== d.diagnostics
          ? ((e = d.diagnostics?.find((e) => e.code === l)?.format_reason),
            (o[4] = l),
            (o[5] = d.diagnostics),
            (o[6] = e))
          : (e = o[6])
        let i = "hosted_url" === d.source
        return (
          o[7] !== e || o[8] !== i
            ? ((t = (0, s.jsx)(q.Z, { reason: e, hosted: i })), (o[7] = e), (o[8] = i), (o[9] = t))
            : (t = o[9]),
          t
        )
      }
      if (
        (o[10] !== d.diagnostics ? ((t = d.diagnostics ?? []), (o[10] = d.diagnostics), (o[11] = t)) : (t = o[11]),
        o[12] !== l || o[13] !== t)
      ) {
        let e
        ;(o[15] !== l
          ? ((e = (e) => (e.code === l && e.field ? [e.field] : [])), (o[15] = l), (o[16] = e))
          : (e = o[16]),
          (i = new Set(t.flatMap(e))),
          (o[12] = l),
          (o[13] = t),
          (o[14] = i))
      } else i = o[14]
      o[17] !== i ? ((r = [...i]), (o[17] = i), (o[18] = r)) : (r = o[18])
      let u = r
      if ("missing_required_column" === l && u.length > 0) {
        let e,
          t = u.length,
          i = u.join(", ")
        return (
          o[19] !== u.length || o[20] !== i
            ? ((e = (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.missingRequiredFieldsTitle",
                defaultMessage:
                  "{count, plural, one {Missing required field: {fields}} other {Missing required fields: {fields}}}",
                values: { count: t, fields: i },
              })),
              (o[19] = u.length),
              (o[20] = i),
              (o[21] = e))
            : (e = o[21]),
          e
        )
      }
      if ("invalid_value" === l && u.length > 0) {
        let e,
          t = u.length,
          i = u.join(", ")
        return (
          o[22] !== u.length || o[23] !== i
            ? ((e = (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.invalidFieldsTitle",
                defaultMessage: "{count, plural, one {Invalid value for {fields}} other {Invalid values for {fields}}}",
                values: { count: t, fields: i },
              })),
              (o[22] = u.length),
              (o[23] = i),
              (o[24] = e))
            : (e = o[24]),
          e
        )
      }
      return (
        o[25] !== l
          ? ((a = (0, s.jsx)(m.A, {
              id: "businessProfiles.activity.issueTitleWithFields",
              defaultMessage:
                "{code, select, missing_required_column {Missing required field} invalid_value {Product validation issue} invalid_gzip {Invalid gzip file} unsupported_file_type {File format issue} invalid_sftp_directory_layout {SFTP directory layout} other {Unclassified issue}}",
              values: { code: l },
            })),
            (o[25] = l),
            (o[26] = a))
          : (a = o[26]),
        a
      )
    }
    function en(e) {
      let t,
        i,
        r,
        a,
        o,
        l,
        c,
        f,
        v,
        y,
        b,
        x,
        w,
        j,
        k,
        A,
        P,
        I,
        M,
        C,
        O,
        U,
        z,
        L,
        B,
        W,
        K,
        Q,
        V,
        H,
        Y,
        $,
        J,
        Z,
        X,
        ee,
        et,
        ei,
        en,
        eo,
        el,
        ed,
        ec = (0, n.c)(149),
        {
          accountId: eu,
          profileId: ef,
          feedId: ep,
          profileWebsite: em,
          upload: eh,
          code: eg,
          latestHosted: e_,
          onOpenFeed: ev,
          onClose: ey,
          onRestoreFocus: eb,
          adminView: ex,
        } = e,
        ew = (0, p.A)()
      ec[0] !== ew
        ? ((t = ew.formatMessage({ id: "businessProfiles.feeds.noValue", defaultMessage: "\u2014" })),
          (ec[0] = ew),
          (ec[1] = t))
        : (t = ec[1])
      let ej = t
      ec[2] !== eh.diagnostics
        ? ((i = eh.diagnostics?.find(er)?.format_reason), (ec[2] = eh.diagnostics), (ec[3] = i))
        : (i = ec[3])
      let ek = i
      ec[4] !== eg || ec[5] !== eh.diagnostics
        ? ((r = eh.diagnostics?.filter((e) => e.code === eg && null != e.field)),
          (ec[4] = eg),
          (ec[5] = eh.diagnostics),
          (ec[6] = r))
        : (r = ec[6])
      let eA = r
      ec[7] !== eg
        ? ((a = (0, N.E)(eg, "invalid_value", "missing_required_column")), (ec[7] = eg), (ec[8] = a))
        : (a = ec[8])
      let eP = a
      ec[9] !== eu || ec[10] !== ex || ec[11] !== ep || ec[12] !== ef || ec[13] !== eh.upload_id
        ? ((o = ["business-profiles", eu, ef, ep, "hosted-failure", eh.upload_id, ...(0, S.Ot)(ex)]),
          (l = (e) => {
            let { signal: t } = e
            return _.Request.safeGet(
              "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/uploads/{upload_id}",
              {
                additionalHeaders: { "ChatGPT-Account-ID": eu },
                parameters: {
                  path: { business_profile_id: ef, feed_id: ep, upload_id: eh.upload_id },
                  query: { ...(0, S.C0)(ex), include_hosted_failure: !0 },
                },
                expectedIdentity: ex,
                expectedErrorStatuses: [400, 401, 403, 404, 409, 429, 503],
                signal: t,
              },
            )
          }),
          (ec[9] = eu),
          (ec[10] = ex),
          (ec[11] = ep),
          (ec[12] = ef),
          (ec[13] = eh.upload_id),
          (ec[14] = o),
          (ec[15] = l))
        : ((o = ec[14]), (l = ec[15]))
      let eS = "hosted_upload_failed" === eg
      ec[16] !== o || ec[17] !== l || ec[18] !== eS
        ? ((c = { queryKey: o, queryFn: l, enabled: eS, staleTime: 0, retry: !1, gcTime: 0 }),
          (ec[16] = o),
          (ec[17] = l),
          (ec[18] = eS),
          (ec[19] = c))
        : (c = ec[19])
      let { data: eI, status: eM } = (0, d.I)(c),
        eC = "success" === eM ? (eI.hosted_failure ?? "unknown") : eM
      ;(ec[20] !== eu || ec[21] !== ex || ec[22] !== eg || ec[23] !== ep || ec[24] !== ef || ec[25] !== eh.upload_id
        ? ((v = ["business-profiles", eu, ef, ep, "upload-diagnostics", eh.upload_id, eg, ...(0, S.Ot)(ex)]),
          (f = (e) => {
            let { signal: t } = e
            return _.Request.safeGet("/shopping/feeds/{feed_id}/uploads/{upload_id}/diagnostics", {
              additionalHeaders: { "ChatGPT-Account-ID": eu },
              parameters: {
                path: { feed_id: ep, upload_id: eh.upload_id },
                query: {
                  ...(0, S.C0)(ex),
                  business_profile_id: ef,
                  code: "missing_required_column" === eg ? eg : "invalid_value",
                },
              },
              signal: t,
              expectedIdentity: ex,
              expectedErrorStatuses: [400, 401, 403, 404, 409, 429, 503],
            })
          }),
          (ec[20] = eu),
          (ec[21] = ex),
          (ec[22] = eg),
          (ec[23] = ep),
          (ec[24] = ef),
          (ec[25] = eh.upload_id),
          (ec[26] = f),
          (ec[27] = v))
        : ((f = ec[26]), (v = ec[27])),
        ec[28] !== eP || ec[29] !== f || ec[30] !== v
          ? ((y = { queryKey: v, queryFn: f, enabled: eP, staleTime: 0, gcTime: 0, retry: !1 }),
            (ec[28] = eP),
            (ec[29] = f),
            (ec[30] = v),
            (ec[31] = y))
          : (y = ec[31]))
      let { data: eT, error: eE, isFetching: eN, refetch: eD } = (0, d.I)(y)
      ec[32] !== eT?.examples || ec[33] !== eE || ec[34] !== eP
        ? ((b = eP && null == eE ? (eT?.examples ?? []) : []),
          (ec[32] = eT?.examples),
          (ec[33] = eE),
          (ec[34] = eP),
          (ec[35] = b))
        : (b = ec[35])
      let eq = b
      if ("hosted_upload_failed" === eg) {
        let e, t
        ;(ec[36] !== eC
          ? ((e = (0, s.jsx)(m.A, {
              id: "businessProfiles.activity.hostedFailureReason",
              defaultMessage:
                "{reason, select, pending {Checking why this upload failed\u2026} hosted_proxy_connection_reset {While connecting to OpenAI\u2019s outbound gateway, the feed downloader received a connection reset (ECONNRESET). It stopped before it could read your feed file.} hosted_proxy_unavailable {The feed downloader could not open a network connection to OpenAI\u2019s outbound gateway to fetch your URL. It stopped before reading the file.} hosted_download_failed {The download step failed before ChatGPT could check any product rows.} error {The failure details couldn\u2019t be loaded.} other {The upload failed, and the exact cause is unavailable for this run.}}",
              values: { reason: eC },
            })),
            (ec[36] = eC),
            (ec[37] = e))
          : (e = ec[37]),
          (x = e),
          ec[38] !== eC || ec[39] !== e_ || ec[40] !== ev
            ? ((t = (0, s.jsx)(ea, { reason: eC, latest: e_, onOpenFeed: ev })),
              (ec[38] = eC),
              (ec[39] = e_),
              (ec[40] = ev),
              (ec[41] = t))
            : (t = ec[41]),
          (w = t))
      } else if ("manual_upload_not_started" === eg) {
        let e, t, i, n
        ;(ec[42] !== eh.manual_failure
          ? ((e = (0, s.jsx)(m.A, {
              id: "businessProfiles.activity.manualUploadFailureReason",
              defaultMessage:
                "{reason, select, prepare_interrupted {The upload was interrupted before the feed service could receive your file.} prepare_unavailable {The feed service could not accept your file for upload.} submit_interrupted {The request to process your file was interrupted before processing started.} other {The feed service could not start processing your file.}}",
              values: { reason: eh.manual_failure },
            })),
            (ec[42] = eh.manual_failure),
            (ec[43] = e))
          : (e = ec[43]),
          (x = e),
          ec[44] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.manualUploadRecovery",
                defaultMessage:
                  "Select the same file and upload it again to this feed. If it fails again, contact support with the upload ID below.",
              })),
              (ec[44] = t))
            : (t = ec[44]),
          ec[45] !== ex || ec[46] !== ep || ec[47] !== ey || ec[48] !== ev || ec[49] !== ef
            ? ((i =
                null != ev && null == ex
                  ? (0, s.jsx)(g.N_, {
                      className: "text-sm text-link-primary!",
                      to: {
                        pathname: (0, R.Ds)(ef, "products"),
                        search: new URLSearchParams({ feed: ep, upload: "file" }).toString(),
                      },
                      onClick: ey,
                      children: (0, s.jsx)(m.A, {
                        id: "businessProfiles.activity.retryManualUpload",
                        defaultMessage: "Retry upload",
                      }),
                    })
                  : null),
              (ec[45] = ex),
              (ec[46] = ep),
              (ec[47] = ey),
              (ec[48] = ev),
              (ec[49] = ef),
              (ec[50] = i))
            : (i = ec[50]),
          ec[51] !== i
            ? ((n = (0, s.jsxs)("div", { className: "flex flex-col items-start gap-2", children: [t, i] })),
              (ec[51] = i),
              (ec[52] = n))
            : (n = ec[52]),
          (w = n))
      } else if ("unsupported_file_type" === eg && null != ek) {
        let e,
          t = "hosted_url" === eh.source
        ;(ec[53] !== ek || ec[54] !== t
          ? ((e = (0, s.jsx)(q.Z, { action: !0, reason: ek, hosted: t })), (ec[53] = ek), (ec[54] = t), (ec[55] = e))
          : (e = ec[55]),
          (x = e),
          (w = null))
      } else {
        let e, t
        ;(ec[56] !== eg
          ? ((e = (0, s.jsx)(m.A, {
              id: "businessProfiles.activity.issueDescriptionWithFields",
              defaultMessage:
                "{code, select, missing_required_column {The feed could not be processed because a required field is missing} invalid_value {Some product values could not be accepted} invalid_gzip {The uploaded file could not be decompressed as gzip} unsupported_file_type {The uploaded file format is unsupported or could not be read} invalid_sftp_directory_layout {The uploaded files use an unsupported SFTP directory layout} other {This upload encountered an issue, but a specific cause was not saved}}",
              values: { code: eg },
            })),
            (ec[56] = eg),
            (ec[57] = e))
          : (e = ec[57]),
          (x = e),
          ec[58] !== eg || ec[59] !== eq.length
            ? ((t =
                "unsupported_file_type" === eg
                  ? (0, s.jsx)(F.a3, {})
                  : (0, s.jsx)(D.E, { code: eg, issuePanel: !0, hasExamples: eq.length > 0 })),
              (ec[58] = eg),
              (ec[59] = eq.length),
              (ec[60] = t))
            : (t = ec[60]),
          (w = t))
      }
      if ("invalid_value" === eg && null != eh.rows_rejected)
        if (eh.rows_rejected + (eh.rows_accepted ?? 0) === 1 && null != eh.rows_accepted) {
          let e,
            t = eh.rows_rejected + eh.rows_accepted
          ;(ec[61] !== t || ec[62] !== eh.rows_rejected
            ? ((e = (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.rejectedOnlyRow",
                defaultMessage:
                  "{rows, plural, one {# of {total, number} row was rejected because it contains invalid values} other {# of {total, number} row were rejected because they contain invalid values}}",
                values: { rows: eh.rows_rejected, total: t },
              })),
              (ec[61] = t),
              (ec[62] = eh.rows_rejected),
              (ec[63] = e))
            : (e = ec[63]),
            (x = e))
        } else {
          let e
          ;(ec[64] !== eh.rows_accepted || ec[65] !== eh.rows_rejected
            ? ((e =
                null != eh.rows_accepted
                  ? (0, s.jsx)(m.A, {
                      id: "businessProfiles.activity.rejectedOfTotalRowsWithReason",
                      defaultMessage:
                        "{rows, plural, one {# of {total, number} rows was rejected because it contains invalid values} other {# of {total, number} rows were rejected because they contain invalid values}}",
                      values: { rows: eh.rows_rejected, total: eh.rows_rejected + eh.rows_accepted },
                    })
                  : (0, s.jsx)(m.A, {
                      id: "businessProfiles.activity.rejectedRows",
                      defaultMessage:
                        "{rows, plural, one {# row was rejected because it contains invalid values} other {# rows were rejected because they contain invalid values}}",
                      values: { rows: eh.rows_rejected },
                    })),
              (ec[64] = eh.rows_accepted),
              (ec[65] = eh.rows_rejected),
              (ec[66] = e))
            : (e = ec[66]),
            (x = e))
        }
      ec[67] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = (0, s.jsx)(m.A, { id: "businessProfiles.activity.fix", defaultMessage: "How to fix" })), (ec[67] = j))
        : (j = ec[67])
      let eF = j
      if ("hosted_upload_failed" === eg) {
        let e
        ;(ec[68] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(m.A, {
              id: "businessProfiles.activity.hostedNextStep",
              defaultMessage: "What to do now",
            })),
            (ec[68] = e))
          : (e = ec[68]),
          (eF = e))
      } else if ("missing_required_column" === eg && 0 === eq.length) {
        let e
        ;(ec[69] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(m.A, {
              id: "businessProfiles.activity.addMissingFields",
              defaultMessage: "Add the missing fields",
            })),
            (ec[69] = e))
          : (e = ec[69]),
          (eF = e))
      }
      ec[70] !== eT ||
      ec[71] !== eA ||
      ec[72] !== eE ||
      ec[73] !== eP ||
      ec[74] !== eN ||
      ec[75] !== em ||
      ec[76] !== eD
        ? ((k = eP
            ? (0, s.jsx)(G, {
                data: eT,
                diagnostics: eA,
                profileWebsite: em,
                error: eE,
                isFetching: eN,
                onRetry: () => void eD(),
              })
            : null),
          (ec[70] = eT),
          (ec[71] = eA),
          (ec[72] = eE),
          (ec[73] = eP),
          (ec[74] = eN),
          (ec[75] = em),
          (ec[76] = eD),
          (ec[77] = k))
        : (k = ec[77])
      let eR = k
      ;(ec[78] !== ey
        ? ((A = (e) => {
            e || ey()
          }),
          (ec[78] = ey),
          (ec[79] = A))
        : (A = ec[79]),
        ec[80] !== eb
          ? ((P = {
              onCloseAutoFocus: (e) => {
                null != eb && (e.preventDefault(), eb())
              },
            }),
            (ec[80] = eb),
            (ec[81] = P))
          : (P = ec[81]),
        ec[82] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, u.A)(
              "inset-y-4 right-4 flex h-[calc(100dvh/var(--codex-window-zoom)-2rem)] w-100 max-w-[92vw] flex-col overflow-hidden text-default",
              "panel-JejhJd",
              "enter-bHpWNJ",
            )),
            (ec[82] = I))
          : (I = ec[82]),
        ec[83] !== eg || ec[84] !== eC || ec[85] !== eh
          ? ((M = (0, s.jsx)(T.L3, {
              className: "pe-4 text-lg leading-6.5 font-semibold wrap-anywhere select-none",
              children:
                "hosted_upload_failed" === eg &&
                (0, N.E)(eC, "hosted_proxy_connection_reset", "hosted_proxy_unavailable")
                  ? (0, s.jsx)(m.A, {
                      id: "businessProfiles.activity.hostedGatewayTitle",
                      defaultMessage:
                        "{reason, select, hosted_proxy_connection_reset {Connection reset at OpenAI\u2019s download gateway} other {OpenAI\u2019s download gateway was unreachable}}",
                      values: { reason: eC },
                    })
                  : (0, s.jsx)(es, { code: eg, upload: eh, panel: !0 }),
            })),
            (ec[83] = eg),
            (ec[84] = eC),
            (ec[85] = eh),
            (ec[86] = M))
          : (M = ec[86]),
        ec[87] !== x
          ? ((C = (0, s.jsx)(T.rr, { className: "text-sm text-secondary", children: x })), (ec[87] = x), (ec[88] = C))
          : (C = ec[88]),
        ec[89] !== M || ec[90] !== C
          ? ((O = (0, s.jsxs)("div", { className: "flex flex-col gap-4", children: [M, C] })),
            (ec[89] = M),
            (ec[90] = C),
            (ec[91] = O))
          : (O = ec[91]),
        ec[92] !== eg || ec[93] !== eA || ec[94] !== eq.length || ec[95] !== ej
          ? ((U =
              null != eA && eA.length > 0 && 0 === eq.length
                ? (0, s.jsxs)("section", {
                    className: "flex flex-col gap-2 border-t border-subtle pt-6",
                    children: [
                      (0, s.jsx)("h3", {
                        className: "text-base leading-6.5 font-normal select-none",
                        children: (0, s.jsx)(m.A, {
                          id: "businessProfiles.activity.fieldsByIssue",
                          defaultMessage:
                            "{code, select, missing_required_column {Missing fields} invalid_value {Invalid fields} other {Affected fields}}",
                          values: { code: eg },
                        }),
                      }),
                      (0, s.jsx)("dl", {
                        className: "flex flex-col gap-2 text-sm",
                        children: eA.map((e, t) =>
                          (0, s.jsxs)(
                            "div",
                            {
                              className:
                                "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 rounded-full border border-default px-4 py-3",
                              children: [
                                (0, s.jsx)("dt", {
                                  className: "min-w-0 break-all select-text",
                                  children: e.field ?? ej,
                                }),
                                (0, s.jsxs)("dd", {
                                  className: "shrink-0 text-xs text-tertiary",
                                  children: [
                                    null != e.rows_affected && "missing_required_column" !== eg
                                      ? (0, s.jsx)(m.A, {
                                          id: "businessProfiles.activity.affectedRows",
                                          defaultMessage: "{rows, plural, one {# row} other {# rows}}",
                                          values: { rows: e.rows_affected },
                                        })
                                      : null,
                                    "missing_required_column" === eg
                                      ? (0, s.jsx)(m.A, {
                                          id: "businessProfiles.activity.required",
                                          defaultMessage: "Required",
                                        })
                                      : null,
                                    null == e.rows_affected && "missing_required_column" !== eg ? ej : null,
                                  ],
                                }),
                              ],
                            },
                            t,
                          ),
                        ),
                      }),
                    ],
                  })
                : null),
            (ec[92] = eg),
            (ec[93] = eA),
            (ec[94] = eq.length),
            (ec[95] = ej),
            (ec[96] = U))
          : (U = ec[96]))
      let eO = eq.length > 0 ? eR : null
      ec[97] !== eq.length || ec[98] !== w || ec[99] !== eF
        ? ((z =
            null != w
              ? (0, s.jsxs)("section", {
                  className: (0, u.A)("flex flex-col gap-2", 0 === eq.length && "border-t border-subtle pt-6"),
                  children: [
                    (0, s.jsx)("h3", { className: "text-base leading-6.5 font-normal select-none", children: eF }),
                    (0, s.jsx)("div", { className: "text-sm text-secondary", children: w }),
                  ],
                })
              : null),
          (ec[97] = eq.length),
          (ec[98] = w),
          (ec[99] = eF),
          (ec[100] = z))
        : (z = ec[100])
      let eU = 0 === eq.length ? eR : null
      return (
        ec[101] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (0, s.jsx)("h3", {
              className: "text-base leading-6.5 font-normal select-none",
              children: (0, s.jsx)(m.A, {
                id: "businessProfiles.feeds.issue.uploadDetails",
                defaultMessage: "Upload details",
              }),
            })),
            (B = (0, u.A)("grid items-start gap-x-4 gap-y-3 text-sm select-text", "metadata-FWyhWy")),
            (ec[101] = L),
            (ec[102] = B))
          : ((L = ec[101]), (B = ec[102])),
        ec[103] === Symbol.for("react.memo_cache_sentinel")
          ? ((W = (0, s.jsx)("dt", {
              className: "text-xs text-tertiary",
              children: (0, s.jsx)(m.A, { id: "businessProfiles.activity.source", defaultMessage: "Source" }),
            })),
            (ec[103] = W))
          : (W = ec[103]),
        ec[104] !== eh.source
          ? ((K = (0, s.jsx)("dd", {
              className: "min-w-0 break-words",
              children: (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.sourceValue",
                defaultMessage:
                  "{source, select, file_upload {File upload} hosted_url {Hosted URL} sftp {SFTP} other {Unknown}}",
                values: { source: eh.source },
              }),
            })),
            (ec[104] = eh.source),
            (ec[105] = K))
          : (K = ec[105]),
        ec[106] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (0, s.jsx)("dt", {
              className: "text-xs text-tertiary",
              children: (0, s.jsx)(m.A, { id: "businessProfiles.activity.feedId", defaultMessage: "Feed ID" }),
            })),
            (ec[106] = Q))
          : (Q = ec[106]),
        ec[107] !== ep
          ? ((V = (0, s.jsx)("dd", { className: "min-w-0 break-all", children: ep })), (ec[107] = ep), (ec[108] = V))
          : (V = ec[108]),
        ec[109] !== eh.manual_failure
          ? ((H = (0, s.jsx)("dt", {
              className: "text-xs text-tertiary",
              children:
                null != eh.manual_failure
                  ? (0, s.jsx)(m.A, { id: "businessProfiles.activity.attempted", defaultMessage: "Attempted" })
                  : (0, s.jsx)(m.A, { id: "businessProfiles.activity.uploaded", defaultMessage: "Uploaded" }),
            })),
            (ec[109] = eh.manual_failure),
            (ec[110] = H))
          : (H = ec[110]),
        ec[111] !== eh.uploaded_at
          ? ((Y = (0, s.jsx)("dd", {
              className: "min-w-0 break-words",
              children: (0, s.jsx)(h.XU, { value: eh.uploaded_at, dateStyle: "medium", timeStyle: "short" }),
            })),
            (ec[111] = eh.uploaded_at),
            (ec[112] = Y))
          : (Y = ec[112]),
        ec[113] !== eh.manual_failure
          ? (($ = (0, s.jsx)("dt", {
              className: "text-xs text-tertiary",
              children:
                null != eh.manual_failure
                  ? (0, s.jsx)(m.A, { id: "businessProfiles.activity.failedAt", defaultMessage: "Failed at" })
                  : (0, s.jsx)(m.A, { id: "businessProfiles.activity.ended", defaultMessage: "Processing ended" }),
            })),
            (ec[113] = eh.manual_failure),
            (ec[114] = $))
          : ($ = ec[114]),
        ec[115] !== ej || ec[116] !== eh.completed_at
          ? ((J =
              null == eh.completed_at
                ? ej
                : (0, s.jsx)(h.XU, { value: eh.completed_at, dateStyle: "medium", timeStyle: "short" })),
            (ec[115] = ej),
            (ec[116] = eh.completed_at),
            (ec[117] = J))
          : (J = ec[117]),
        ec[118] !== J
          ? ((Z = (0, s.jsx)("dd", { className: "min-w-0 break-words", children: J })), (ec[118] = J), (ec[119] = Z))
          : (Z = ec[119]),
        ec[120] === Symbol.for("react.memo_cache_sentinel")
          ? ((X = (0, s.jsx)("dt", {
              className: "text-xs text-tertiary",
              children: (0, s.jsx)(m.A, { id: "businessProfiles.activity.uploadId", defaultMessage: "Upload ID" }),
            })),
            (ec[120] = X))
          : (X = ec[120]),
        ec[121] !== eh.upload_id
          ? ((ee = (0, s.jsx)("dd", { className: "min-w-0 break-all", children: eh.upload_id })),
            (ec[121] = eh.upload_id),
            (ec[122] = ee))
          : (ee = ec[122]),
        ec[123] === Symbol.for("react.memo_cache_sentinel")
          ? ((et = (0, s.jsx)("dt", {
              className: "text-xs text-tertiary",
              children: (0, s.jsx)(m.A, { id: "businessProfiles.activity.accepted", defaultMessage: "Accepted rows" }),
            })),
            (ec[123] = et))
          : (et = ec[123]),
        ec[124] !== ej || ec[125] !== eh.rows_accepted
          ? ((ei = null == eh.rows_accepted ? ej : (0, s.jsx)(h.Gr, { value: eh.rows_accepted })),
            (ec[124] = ej),
            (ec[125] = eh.rows_accepted),
            (ec[126] = ei))
          : (ei = ec[126]),
        ec[127] !== ei
          ? ((en = (0, s.jsx)("dd", { className: "min-w-0 break-words", children: ei })),
            (ec[127] = ei),
            (ec[128] = en))
          : (en = ec[128]),
        ec[129] !== K ||
        ec[130] !== V ||
        ec[131] !== H ||
        ec[132] !== Y ||
        ec[133] !== $ ||
        ec[134] !== Z ||
        ec[135] !== ee ||
        ec[136] !== en
          ? ((eo = (0, s.jsxs)("section", {
              className: "flex flex-col gap-3 border-t border-subtle pt-6",
              children: [L, (0, s.jsxs)("dl", { className: B, children: [W, K, Q, V, H, Y, $, Z, X, ee, et, en] })],
            })),
            (ec[129] = K),
            (ec[130] = V),
            (ec[131] = H),
            (ec[132] = Y),
            (ec[133] = $),
            (ec[134] = Z),
            (ec[135] = ee),
            (ec[136] = en),
            (ec[137] = eo))
          : (eo = ec[137]),
        ec[138] !== O || ec[139] !== U || ec[140] !== eO || ec[141] !== z || ec[142] !== eU || ec[143] !== eo
          ? ((el = (0, s.jsx)(E.R4, {
              variant: "chatgpt",
              size: "viewport",
              className: "hide-scrollbar",
              children: (0, s.jsxs)("div", {
                className: "flex flex-col gap-6 px-8 py-10 max-[680px]:px-6",
                children: [O, U, eO, z, eU, eo],
              }),
            })),
            (ec[138] = O),
            (ec[139] = U),
            (ec[140] = eO),
            (ec[141] = z),
            (ec[142] = eU),
            (ec[143] = eo),
            (ec[144] = el))
          : (el = ec[144]),
        ec[145] !== A || ec[146] !== P || ec[147] !== el
          ? ((ed = (0, s.jsx)(T.lG, {
              open: !0,
              autoFocusCloseButton: !0,
              onOpenChange: A,
              contentProps: P,
              variant: "detailPanel",
              unstyledContent: !0,
              size: "feature",
              contentPosition: "anchored",
              contentClassName: I,
              children: el,
            })),
            (ec[145] = A),
            (ec[146] = P),
            (ec[147] = el),
            (ec[148] = ed))
          : (ed = ec[148]),
        ed
      )
    }
    function er(e) {
      return "unsupported_file_type" === e.code
    }
    function ea(e) {
      let t,
        i,
        r,
        a = (0, n.c)(24),
        { reason: o, latest: l, onOpenFeed: d } = e,
        c = (0, p.A)()
      if ((0, N.E)(l?.status, "completed", "completed_with_errors")) {
        let e,
          t,
          i,
          n,
          r,
          o = "completed_with_errors" === l.status || (l.rows_rejected ?? 0) > 0,
          d = l.completed_at ?? l.uploaded_at,
          u = o ? "yes" : "no"
        return (
          a[0] !== c || a[1] !== d
            ? ((e = c.formatDate(d, { dateStyle: "medium" })), (a[0] = c), (a[1] = d), (a[2] = e))
            : (e = a[2]),
          a[3] !== c || a[4] !== d ? ((t = c.formatTime(d)), (a[3] = c), (a[4] = d), (a[5] = t)) : (t = a[5]),
          a[6] !== u || a[7] !== e || a[8] !== t
            ? ((i = (0, s.jsx)("p", {
                children: (0, s.jsx)(m.A, {
                  id: "businessProfiles.activity.hostedRunRecovered",
                  defaultMessage:
                    "{hasErrors, select, yes {A later run downloaded the file on {date} at {time}. Open that run in Upload history to review its processing issues.} other {No action needed. A later Hosted URL run for this feed succeeded on {date} at {time}.}}",
                  values: { hasErrors: u, date: e, time: t },
                }),
              })),
              (a[6] = u),
              (a[7] = e),
              (a[8] = t),
              (a[9] = i))
            : (i = a[9]),
          a[10] !== l.rows_accepted || a[11] !== l.rows_rejected
            ? ((n =
                null != l.rows_accepted && null != l.rows_rejected
                  ? (0, s.jsx)("p", {
                      children: (0, s.jsx)(m.A, {
                        id: "businessProfiles.activity.hostedRecoveredCounts",
                        defaultMessage: "Accepted rows: {accepted, number}. Rejected rows: {rejected, number}.",
                        values: { accepted: l.rows_accepted, rejected: l.rows_rejected },
                      }),
                    })
                  : null),
              (a[10] = l.rows_accepted),
              (a[11] = l.rows_rejected),
              (a[12] = n))
            : (n = a[12]),
          a[13] !== i || a[14] !== n
            ? ((r = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [i, n] })),
              (a[13] = i),
              (a[14] = n),
              (a[15] = r))
            : (r = a[15]),
          r
        )
      }
      if ((0, N.E)(l?.status, "received", "scanning", "processing")) {
        let e
        return (
          a[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.hostedRetryInProgress",
                defaultMessage:
                  "A newer Hosted URL run is already in progress for this feed. Check Upload history for its result.",
              })),
              (a[16] = e))
            : (e = a[16]),
          e
        )
      }
      let u = "hosted_proxy_connection_reset" === o ? "hosted_proxy_unavailable" : o
      return (
        a[17] !== u
          ? ((t = (0, s.jsx)("p", {
              children: (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.hostedFailureFix",
                defaultMessage:
                  "{reason, select, hosted_proxy_unavailable {Your URL and file can stay as they are. Open this feed and select Run now to retry. If the gateway error returns, contact support with the Upload ID below so OpenAI can investigate the connection.} hosted_download_failed {Check that the hosted URL points directly to the feed file and that any saved credentials are current. Then open the feed and select Run now.} error {Close and reopen this issue to try loading its details. If they are still unavailable, contact support with the Upload ID below.} other {Check Upload history for a later successful run. If the feed still needs updating, open it and select Run now. If it fails again, contact support with the Upload ID below.}}",
                values: { reason: u },
              }),
            })),
            (a[17] = u),
            (a[18] = t))
          : (t = a[18]),
        a[19] !== d
          ? ((i =
              null != d
                ? (0, s.jsx)(v.$, {
                    color: "outlineGhost",
                    size: "compact",
                    onClick: d,
                    children: (0, s.jsx)(m.A, {
                      id: "businessProfiles.activity.openHostedFeed",
                      defaultMessage: "Open feed",
                    }),
                  })
                : null),
            (a[19] = d),
            (a[20] = i))
          : (i = a[20]),
        a[21] !== t || a[22] !== i
          ? ((r = (0, s.jsxs)("div", { className: "flex flex-col items-start gap-3", children: [t, i] })),
            (a[21] = t),
            (a[22] = i),
            (a[23] = r))
          : (r = a[23]),
        r
      )
    }
    var eo = i("e5OY")
    let el = {
        issueHeader: "w-60 ps-4 pe-3",
        sourceHeader: "ps-4 pe-3",
        countHeader: "text-start",
        actionHeader: "w-14",
        source: "py-2.5 ps-4 pe-3",
        count: "text-start text-secondary",
        issue: "py-2 ps-4 pe-3",
        issueDate: "py-2 text-secondary",
        action: "px-4 py-3",
        secondaryText: "text-secondary",
      },
      ed = {
        issueHeader: "px-3",
        sourceHeader: "px-3",
        countHeader: "text-end",
        actionHeader: void 0,
        source: "px-3 py-2.5",
        count: "text-end",
        issue: "px-3 py-2.5",
        issueDate: "py-2.5",
        action: "px-3 py-2.5",
        secondaryText: void 0,
      },
      ec = { Icon: x.JZN, color: "text-tertiary" },
      eu = new Map([
        ["received", ec],
        ["scanning", ec],
        ["processing", ec],
        ["completed", { Icon: x.jFs, color: "text-success" }],
        ["failed", { Icon: x.pgK, color: "text-danger" }],
        ["completed_with_errors", { Icon: x.dGN, color: "text-warning" }],
      ])
    function ef(e) {
      let t,
        i,
        I,
        T,
        E,
        N,
        D,
        q,
        F,
        R,
        O,
        U,
        z,
        L,
        B,
        W,
        G,
        K,
        Q,
        V,
        H,
        Y,
        $,
        J = (0, n.c)(93),
        {
          accountId: Z,
          feeds: X,
          profileWebsites: ee,
          onOpenFeed: et,
          layout: ei,
          showTabs: er,
          emptyState: ea,
          adminView: ec,
        } = e,
        eu = void 0 === ei ? "card" : ei,
        ef = void 0 === er || er,
        ek = (0, p.A)()
      J[0] !== ek
        ? ((t = ek.formatMessage({ id: "businessProfiles.feeds.noValue", defaultMessage: "\u2014" })),
          (J[0] = ek),
          (J[1] = t))
        : (t = J[1])
      let eA = t,
        [eP, eS] = (0, g.ok)(),
        eI = "issues" === eP.get("activity") ? "issues" : "history"
      J[2] === Symbol.for("react.memo_cache_sentinel") ? ((i = { history: 0, issues: 0 }), (J[2] = i)) : (i = J[2])
      let [eM, eC] = (0, f.useState)(i),
        [eT, eE] = (0, f.useState)(null),
        eN = (0, o.jE)()
      if (J[3] !== Z || J[4] !== ec || J[5] !== X || J[6] !== eN) {
        let e
        ;(J[8] !== Z || J[9] !== ec || J[10] !== eN
          ? ((e = (e) => (0, eo.e)(Z, e, ec, 90, null == ec ? eN : void 0)),
            (J[8] = Z),
            (J[9] = ec),
            (J[10] = eN),
            (J[11] = e))
          : (e = J[11]),
          (I = X.map(e)),
          (J[3] = Z),
          (J[4] = ec),
          (J[5] = X),
          (J[6] = eN),
          (J[7] = I))
      } else I = J[7]
      J[12] !== I ? ((T = { queries: I }), (J[12] = I), (J[13] = T)) : (T = J[13])
      let eD = (0, l.E)(T)
      J[14] !== X
        ? ((E = (e, t) => {
            let { data: i, error: s } = e
            return null == s ? (i?.uploads.map((e) => ({ feed: X[t], upload: e })) ?? []) : []
          }),
          (J[14] = X),
          (J[15] = E))
        : (E = J[15])
      let eq = eD.flatMap(E).sort(e_),
        eF = eq.flatMap(eb),
        { hash: eR } = (0, g.zy)(),
        eO = new URLSearchParams(eR.slice(1)),
        eU = "products" === eu && "issues" === eI ? eO.get("feed") : null,
        ez = X.findIndex((e) => e.feed_id === eU),
        eL = eD[ez],
        eB = eO.get("upload") || null,
        eW = eO.get("at"),
        eG = eL?.isSuccess ? eL.data : void 0,
        eK = eG?.uploads.filter(
          (e) =>
            ew(e.status) &&
            (null != eB
              ? e.upload_id === eB
              : null != eW && e.uploaded_at.replace(/Z$/, "+00:00") === eW.replace(/Z$/, "+00:00")),
        ),
        eQ = eK?.length === 1 ? eK[0] : void 0,
        eV = X[ez],
        eH = eB?.replace(/^snapshot_(\d{8}T\d{9}Z)$/, "$1"),
        eY = eL?.isSuccess || (eL?.isError && ((0, A.$)(eL.error) || "TimeoutError" === eL.error.name)),
        e$ = (0, d.I)({
          queryKey: ["business-profiles", Z, eV?.business_profile_id, eU, "linked-upload", eH, ...(0, S.Ot)(ec)],
          queryFn:
            null != eV && eH && eY && null == eQ
              ? (e) => {
                  let { signal: t } = e
                  return _.Request.safeGet(
                    "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/uploads/{upload_id}",
                    {
                      additionalHeaders: { "ChatGPT-Account-ID": Z },
                      parameters: {
                        path: { business_profile_id: eV.business_profile_id, feed_id: eV.feed_id, upload_id: eH },
                        query: (0, S.C0)(ec),
                      },
                      expectedIdentity: ec,
                      expectedErrorStatuses: [400, 401, 403, 404, 409, 429, 503],
                      signal: t,
                    },
                  )
                }
              : c.hT,
          staleTime: 3e5,
          retry: !1,
        }),
        eJ = eY && e$.isSuccess ? e$.data : null,
        eZ =
          eQ ??
          (null != eJ && ew(eJ.status) && null != eB
            ? { ...eJ, status: eJ.status, source: eJ.source ?? "unknown", upload_id: eB }
            : void 0),
        eX = null != eV && null != eZ ? eb({ feed: eV, upload: eZ })[0] : void 0,
        e0 = null == eT ? eX : eF.find((e) => ex(e) === eT.key),
        e1 = (0, f.useRef)(null),
        e2 = function () {
          ;(eE(null), null != eU && eS(eP, { replace: !0 }))
        },
        e5 =
          e0?.code === "hosted_upload_failed"
            ? eq.find((e) => {
                let { feed: t, upload: i } = e
                return (
                  t.feed_id === e0.feed.feed_id &&
                  t.business_profile_id === e0.feed.business_profile_id &&
                  "hosted_url" === i.source &&
                  Date.parse(i.uploaded_at) > Date.parse(e0.upload.uploaded_at)
                )
              })?.upload
            : void 0,
        e3 = "history" === eI ? eq.length : eF.length,
        e4 = Math.max(1, Math.ceil(e3 / 10)),
        e7 = Math.min(eM[eI], e4 - 1)
      J[16] !== eD ? ((N = eD.some(eg)), (J[16] = eD), (J[17] = N)) : (N = J[17])
      let e6 = N
      J[18] !== e$.error ? ((D = P.FetchError.hasStatus(e$.error, 404)), (J[18] = e$.error), (J[19] = D)) : (D = J[19])
      let e8 = D
      J[20] !== e$ || J[21] !== e8 || J[22] !== eD
        ? ((F = (q = [...eD, ...(e$.isError && !e8 ? [e$] : [])].filter(eh)).some(em)),
          (J[20] = e$),
          (J[21] = e8),
          (J[22] = eD),
          (J[23] = q),
          (J[24] = F))
        : ((q = J[23]), (F = J[24]))
      let e9 = F,
        te = "products" === eu ? 0 : 10 * e7,
        tt = Math.min((e7 + 1) * 10, e3)
      J[25] !== eI
        ? ((R = () => {
            eC((e) => ({ ...e, [eI]: e[eI] + 1 }))
          }),
          (J[25] = eI),
          (J[26] = R))
        : (R = J[26])
      let ti = R,
        ts = "products" === eu ? el : ed,
        tn = "products" === eu ? "div" : k.t
      J[27] !== eu
        ? ((O = "card" === eu ? { className: "mx-auto w-full max-w-3xl", variant: "outlinedLarge", dividers: !1 } : {}),
          (J[27] = eu),
          (J[28] = O))
        : (O = J[28])
      let tr = "products" === eu ? "gap-8" : "gap-4 p-6"
      ;(J[29] !== tr ? ((U = (0, u.A)("flex flex-col", tr)), (J[29] = tr), (J[30] = U)) : (U = J[30]),
        J[31] !== eu
          ? ((z =
              "card" === eu
                ? (0, s.jsx)("h2", {
                    className: "text-card-title select-none",
                    children: (0, s.jsx)(m.A, {
                      id: "businessProfiles.activity.title",
                      defaultMessage: "Upload activity",
                    }),
                  })
                : null),
            (J[31] = eu),
            (J[32] = z))
          : (z = J[32]),
        J[33] !== ek || J[34] !== eu || J[35] !== eS || J[36] !== ef || J[37] !== eI
          ? ((L =
              ef &&
              (0, s.jsx)(j.t, {
                variant: "segmentedPill",
                selectedKey: eI,
                onSelect: (e) =>
                  eS((t) => {
                    let i = new URLSearchParams(t)
                    return (i.set("activity", e), i)
                  }),
                ariaLabel: ek.formatMessage({
                  id: "businessProfiles.activity.tabs",
                  defaultMessage: "Upload activity view",
                }),
                tabs: [
                  {
                    key: "history",
                    name: (0, s.jsx)(ev, {
                      children:
                        "products" === eu
                          ? (0, s.jsx)(m.A, {
                              id: "businessProfiles.activity.productFeeds",
                              defaultMessage: "Upload history",
                            })
                          : (0, s.jsx)(m.A, { id: "businessProfiles.activity.history", defaultMessage: "History" }),
                    }),
                  },
                  {
                    key: "issues",
                    name: (0, s.jsx)(ev, {
                      children: (0, s.jsx)(m.A, { id: "businessProfiles.activity.issues", defaultMessage: "Issues" }),
                    }),
                  },
                ],
              })),
            (J[33] = ek),
            (J[34] = eu),
            (J[35] = eS),
            (J[36] = ef),
            (J[37] = eI),
            (J[38] = L))
          : (L = J[38]),
        J[39] !== e9 || J[40] !== q
          ? ((B =
              q.length > 0
                ? (0, s.jsxs)("div", {
                    role: "alert",
                    className: "flex items-center justify-between gap-4",
                    children: [
                      e9
                        ? (0, s.jsx)(m.A, {
                            id: "businessProfiles.feeds.list.unavailable",
                            defaultMessage: "This feed is no longer available",
                          })
                        : (0, s.jsx)(m.A, {
                            id: "businessProfiles.activity.error",
                            defaultMessage: "Some upload activity couldn\u2019t be loaded",
                          }),
                      (0, s.jsx)(v.$, {
                        color: "secondary",
                        size: "compact",
                        onClick: () => {
                          for (let { refetch: e } of q) e({ cancelRefetch: !1 })
                        },
                        children: (0, s.jsx)(m.A, { id: "businessProfiles.retry", defaultMessage: "Try again" }),
                      }),
                    ],
                  })
                : null),
            (J[39] = e9),
            (J[40] = q),
            (J[41] = B))
          : (B = J[41]))
      let ta =
        null != eU && null == e0 && (null == eL || (eL.isSuccess && null == eB) || (eY && (e$.isSuccess || e8)))
          ? (0, s.jsx)("p", {
              role: "status",
              className: "text-sm text-secondary",
              children: (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.linkedIssueUnavailable",
                defaultMessage: "Issue details are unavailable for this upload",
              }),
            })
          : null
      ;(J[42] !== eD
        ? ((W = eD.some(ep)
            ? (0, s.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, s.jsx)(m.A, {
                  id: "businessProfiles.activity.truncated",
                  defaultMessage: "Showing partial results; older uploads may not be included",
                }),
              })
            : null),
          (J[42] = eD),
          (J[43] = W))
        : (W = J[43]),
        J[44] !== e6
          ? ((G = e6
              ? (0, s.jsx)("div", {
                  role: "status",
                  className: "sr-only",
                  children: (0, s.jsx)(m.A, {
                    id: "businessProfiles.activity.loading",
                    defaultMessage: "Loading upload activity\u2026",
                  }),
                })
              : null),
            (J[44] = e6),
            (J[45] = G))
          : (G = J[45]))
      let to =
        ea ??
        (0, s.jsx)("div", {
          className: "overflow-x-auto",
          children: (0, s.jsxs)("table", {
            ref: e1,
            tabIndex: -1,
            className: "w-full min-w-xl table-fixed border-collapse text-start text-sm",
            "aria-label": ek.formatMessage({
              id: "businessProfiles.activity.table",
              defaultMessage: "Upload activity",
            }),
            children: [
              (0, s.jsx)("thead", {
                className: "text-control-label text-tertiary select-none",
                children: (0, s.jsxs)("tr", {
                  children: [
                    "issues" === eI
                      ? (0, s.jsx)("th", {
                          scope: "col",
                          className: (0, u.A)("py-3 text-start font-normal", ts.issueHeader),
                          children: (0, s.jsx)(m.A, { id: "businessProfiles.activity.issue", defaultMessage: "Issue" }),
                        })
                      : null,
                    (0, s.jsx)("th", {
                      scope: "col",
                      className: (0, u.A)(
                        "py-3 text-start font-normal",
                        ts.sourceHeader,
                        ("card" === eu || "history" === eI) && "w-2/5",
                      ),
                      children:
                        "products" === eu
                          ? (0, s.jsx)(m.A, { id: "businessProfiles.activity.feedColumn", defaultMessage: "Feed" })
                          : (0, s.jsx)(m.A, { id: "businessProfiles.feeds.name", defaultMessage: "Product feed" }),
                    }),
                    (0, s.jsx)("th", {
                      scope: "col",
                      className: (0, u.A)(
                        "px-3 py-3 text-start font-normal",
                        "products" === eu && "history" === eI && "w-1/5",
                      ),
                      children: (0, s.jsx)(m.A, { id: "businessProfiles.activity.time", defaultMessage: "Time" }),
                    }),
                    "history" === eI
                      ? (0, s.jsxs)(s.Fragment, {
                          children: [
                            (0, s.jsx)("th", {
                              scope: "col",
                              className: "px-3 py-3 text-start font-normal",
                              children: (0, s.jsx)(m.A, {
                                id: "businessProfiles.feeds.status",
                                defaultMessage: "Status",
                              }),
                            }),
                            (0, s.jsx)("th", {
                              scope: "col",
                              className: (0, u.A)("px-3 py-3 font-normal", ts.countHeader),
                              children: (0, s.jsx)(m.A, {
                                id: "businessProfiles.activity.products",
                                defaultMessage: "Products",
                              }),
                            }),
                          ],
                        })
                      : null,
                    "issues" === eI
                      ? (0, s.jsx)("th", {
                          scope: "col",
                          className: ts.actionHeader,
                          children: (0, s.jsx)("span", {
                            className: "sr-only",
                            children: (0, s.jsx)(m.A, {
                              id: "businessProfiles.activity.details",
                              defaultMessage: "Details",
                            }),
                          }),
                        })
                      : null,
                  ],
                }),
              }),
              (0, s.jsxs)("tbody", {
                "aria-busy": e6,
                children: [
                  "history" === eI
                    ? eq.slice(te, tt).map((e) => {
                        let { feed: t, upload: i } = e
                        return (0, s.jsxs)(
                          "tr",
                          {
                            className: "h-16 border-t border-subtle",
                            children: [
                              (0, s.jsx)("td", {
                                className: ts.source,
                                children: (0, s.jsx)(ey, {
                                  feed: t,
                                  upload: i,
                                  onOpen:
                                    "products" === eu || t.archived
                                      ? void 0
                                      : () => et(t.business_profile_id, t.feed_id),
                                }),
                              }),
                              (0, s.jsx)("td", {
                                className: (0, u.A)("px-3 py-2.5 whitespace-nowrap", ts.secondaryText),
                                children: (0, s.jsx)(y.A, { dateString: i.uploaded_at, format: "relative" }),
                              }),
                              (0, s.jsx)("td", {
                                className: (0, u.A)(
                                  "px-3 py-2.5",
                                  ts.secondaryText,
                                  "card" === eu && ("failed" === i.status ? "text-danger" : "text-default"),
                                ),
                                children: (0, s.jsxs)("span", {
                                  className: "flex items-center gap-1.5",
                                  children: [
                                    (0, s.jsx)(ej, { status: i.status, dot: "products" === eu }),
                                    "products" === eu && ew(i.status)
                                      ? (0, s.jsx)(M.B, { feedId: t.feed_id, uploadId: i.upload_id, status: i.status })
                                      : (0, s.jsx)(r.m, {
                                          disabled: "scanning" !== i.status,
                                          preventDismissOnFastClick: !0,
                                          content: (0, s.jsx)(m.A, {
                                            id: "businessProfiles.feeds.sftp.processingDelay",
                                            defaultMessage: "Your upload may take about 5 minutes to start processing.",
                                          }),
                                          children: (0, s.jsx)("span", {
                                            tabIndex: "scanning" === i.status ? 0 : void 0,
                                            className:
                                              "scanning" === i.status
                                                ? "cursor-help underline decoration-dotted underline-offset-4"
                                                : void 0,
                                            children: (0, s.jsx)(m.A, {
                                              id: "businessProfiles.activity.processingStatus",
                                              defaultMessage:
                                                "{status, select, scanning {Waiting for processing} received {In progress} processing {In progress} completed {Processed} completed_with_errors {Processed with issues} failed {Failed} skipped {Skipped} other {Status unavailable}}",
                                              values: { status: i.status },
                                            }),
                                          }),
                                        }),
                                    "card" === eu && null != i.manual_failure
                                      ? (0, s.jsx)(v.$, {
                                          color: "ghost",
                                          size: "compact",
                                          onClick: (e) =>
                                            eE({
                                              key: ex({ feed: t, upload: i, code: "manual_upload_not_started" }),
                                              trigger: e.currentTarget,
                                            }),
                                          children: (0, s.jsx)(m.A, {
                                            id: "businessProfiles.activity.viewUploadError",
                                            defaultMessage: "View error",
                                          }),
                                        })
                                      : null,
                                  ],
                                }),
                              }),
                              (0, s.jsx)("td", {
                                className: (0, u.A)("px-3 py-2.5", ts.count),
                                children: null == i.rows_accepted ? eA : (0, s.jsx)(h.Gr, { value: i.rows_accepted }),
                              }),
                            ],
                          },
                          JSON.stringify([t.feed_id, i.upload_id]),
                        )
                      })
                    : eF
                        .slice(te, tt)
                        .map((e) =>
                          (0, s.jsxs)(
                            "tr",
                            {
                              className: (0, u.A)(
                                "h-16 border-t border-subtle",
                                "products" === eu &&
                                  "relative isolate transform-[translate(0)] hover:bg-secondary-ghost-hover focus-within:bg-secondary-ghost-hover",
                              ),
                              children: [
                                (0, s.jsx)("td", {
                                  className: ts.issue,
                                  children: (0, s.jsx)("button", {
                                    type: "button",
                                    className: (0, u.A)(
                                      "cursor-interaction text-start wrap-anywhere text-default",
                                      "products" === eu
                                        ? "select-none after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
                                        : "hover:underline",
                                    ),
                                    onClick: (t) => eE({ key: ex(e), trigger: t.currentTarget }),
                                    children: (0, s.jsx)(es, { code: e.code, upload: e.upload }),
                                  }),
                                }),
                                (0, s.jsx)("td", {
                                  className: ts.source,
                                  children: (0, s.jsx)(ey, { feed: e.feed, upload: e.upload }),
                                }),
                                (0, s.jsx)("td", {
                                  className: (0, u.A)("px-3 whitespace-nowrap", ts.issueDate),
                                  children: (0, s.jsx)(y.A, { dateString: e.upload.uploaded_at, format: "relative" }),
                                }),
                                (0, s.jsx)("td", {
                                  className: ts.action,
                                  children:
                                    "products" === eu
                                      ? (0, s.jsx)("span", {
                                          className: "flex size-6 items-center justify-center text-tertiary",
                                          "aria-hidden": !0,
                                          children: (0, s.jsx)(b.I, { asset: a.R }),
                                        })
                                      : (0, s.jsx)(v.$, {
                                          color: "ghost",
                                          size: "compact",
                                          uniform: !0,
                                          "aria-label": ek.formatMessage({
                                            id: "businessProfiles.activity.openIssue",
                                            defaultMessage: "View issue details",
                                          }),
                                          onClick: (t) => eE({ key: ex(e), trigger: t.currentTarget }),
                                          children: (0, s.jsx)(x.j1b, {}),
                                        }),
                                }),
                              ],
                            },
                            ex(e),
                          ),
                        ),
                  e6 ? (0, s.jsx)(C.b, { tab: eI, layout: eu }) : null,
                ],
              }),
            ],
          }),
        })
      return (
        J[46] !== e3 || J[47] !== ea || J[48] !== q.length || J[49] !== eU || J[50] !== e6 || J[51] !== eI
          ? ((K =
              null != ea || null != eU || e6 || 0 !== q.length || 0 !== e3
                ? null
                : (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children:
                      "history" === eI
                        ? (0, s.jsx)(m.A, {
                            id: "businessProfiles.activity.noRecordedStatus",
                            defaultMessage: "No upload status is available yet. Recent uploads may take time to appear",
                          })
                        : (0, s.jsx)(m.A, {
                            id: "businessProfiles.activity.noIssues",
                            defaultMessage: "No issues in the loaded upload history",
                          }),
                  })),
            (J[46] = e3),
            (J[47] = ea),
            (J[48] = q.length),
            (J[49] = eU),
            (J[50] = e6),
            (J[51] = eI),
            (J[52] = K))
          : (K = J[52]),
        J[53] !== e3 || J[54] !== ea || J[55] !== tt || J[56] !== eu || J[57] !== ti || J[58] !== eI
          ? ((Q =
              "products" === eu && null == ea && tt < e3
                ? (0, s.jsxs)("div", {
                    className: "flex flex-col gap-3",
                    children: [
                      (0, s.jsx)(
                        w.D,
                        { hasNextPage: tt < e3, isFetchingNextPage: !1, onLoadNextPage: ti },
                        `${eI}:${tt}`,
                      ),
                      tt < e3
                        ? (0, s.jsx)("div", {
                            className: "sr-only focus-within:not-sr-only",
                            children: (0, s.jsx)(v.$, {
                              color: "ghost",
                              size: "compact",
                              onClick: ti,
                              children: (0, s.jsx)(m.A, {
                                id: "businessProfiles.activity.loadMore",
                                defaultMessage: "Load more",
                              }),
                            }),
                          })
                        : null,
                    ],
                  })
                : null),
            (J[53] = e3),
            (J[54] = ea),
            (J[55] = tt),
            (J[56] = eu),
            (J[57] = ti),
            (J[58] = eI),
            (J[59] = Q))
          : (Q = J[59]),
        J[60] !== e3 || J[61] !== eu || J[62] !== e7 || J[63] !== e4 || J[64] !== eM || J[65] !== eI
          ? ((V =
              "card" === eu && e3 > 10
                ? (0, s.jsxs)("div", {
                    className: "flex items-center justify-end gap-3 select-none",
                    children: [
                      (0, s.jsx)(v.$, {
                        color: "ghost",
                        size: "compact",
                        disabled: 0 === e7,
                        onClick: () => eC({ ...eM, [eI]: e7 - 1 }),
                        children: (0, s.jsx)(m.A, {
                          id: "businessProfiles.activity.previous",
                          defaultMessage: "Previous",
                        }),
                      }),
                      (0, s.jsx)("span", {
                        className: "text-sm text-secondary",
                        children: (0, s.jsx)(m.A, {
                          id: "businessProfiles.activity.page",
                          defaultMessage: "Page {page} of {pages}",
                          values: { page: e7 + 1, pages: e4 },
                        }),
                      }),
                      (0, s.jsx)(v.$, {
                        color: "ghost",
                        size: "compact",
                        disabled: e7 + 1 === e4,
                        onClick: () => eC({ ...eM, [eI]: e7 + 1 }),
                        children: (0, s.jsx)(m.A, { id: "businessProfiles.activity.next", defaultMessage: "Next" }),
                      }),
                    ],
                  })
                : null),
            (J[60] = e3),
            (J[61] = eu),
            (J[62] = e7),
            (J[63] = e4),
            (J[64] = eM),
            (J[65] = eI),
            (J[66] = V))
          : (V = J[66]),
        J[67] !== U ||
        J[68] !== z ||
        J[69] !== L ||
        J[70] !== B ||
        J[71] !== ta ||
        J[72] !== W ||
        J[73] !== G ||
        J[74] !== to ||
        J[75] !== K ||
        J[76] !== Q ||
        J[77] !== V
          ? ((H = (0, s.jsxs)("div", { className: U, children: [z, L, B, ta, W, G, to, K, Q, V] })),
            (J[67] = U),
            (J[68] = z),
            (J[69] = L),
            (J[70] = B),
            (J[71] = ta),
            (J[72] = W),
            (J[73] = G),
            (J[74] = to),
            (J[75] = K),
            (J[76] = Q),
            (J[77] = V),
            (J[78] = H))
          : (H = J[78]),
        J[79] !== Z ||
        J[80] !== ec ||
        J[81] !== e2 ||
        J[82] !== e5 ||
        J[83] !== et ||
        J[84] !== ee ||
        J[85] !== e0 ||
        J[86] !== eT?.trigger
          ? ((Y =
              null != e0
                ? (0, s.jsx)(en, {
                    adminView: ec,
                    accountId: Z,
                    profileId: e0.feed.business_profile_id,
                    profileWebsite: ee?.[e0.feed.business_profile_id],
                    feedId: e0.feed.feed_id,
                    upload: e0.upload,
                    code: e0.code,
                    latestHosted: e5,
                    onOpenFeed:
                      null != ec || e0.feed.archived
                        ? void 0
                        : () => {
                            ;(eE(null), et(e0.feed.business_profile_id, e0.feed.feed_id))
                          },
                    onClose: e2,
                    onRestoreFocus: () => (eT?.trigger ?? e1.current)?.focus(),
                  })
                : null),
            (J[79] = Z),
            (J[80] = ec),
            (J[81] = e2),
            (J[82] = e5),
            (J[83] = et),
            (J[84] = ee),
            (J[85] = e0),
            (J[86] = eT?.trigger),
            (J[87] = Y))
          : (Y = J[87]),
        J[88] !== tn || J[89] !== O || J[90] !== H || J[91] !== Y
          ? (($ = (0, s.jsxs)(tn, { ...O, children: [H, Y] })),
            (J[88] = tn),
            (J[89] = O),
            (J[90] = H),
            (J[91] = Y),
            (J[92] = $))
          : ($ = J[92]),
        $
      )
    }
    function ep(e) {
      let { data: t } = e
      return t?.truncated
    }
    function em(e) {
      let { error: t } = e
      return (0, I.a)(t)
    }
    function eh(e) {
      let { error: t } = e
      return null != t
    }
    function eg(e) {
      let { isLoading: t } = e
      return t
    }
    function e_(e, t) {
      return (
        Date.parse(t.upload.uploaded_at) - Date.parse(e.upload.uploaded_at) ||
        e.feed.feed_id.localeCompare(t.feed.feed_id) ||
        e.upload.upload_id.localeCompare(t.upload.upload_id)
      )
    }
    function ev(e) {
      let t,
        i = (0, n.c)(2),
        { children: r } = e
      return (
        i[0] !== r
          ? ((t = (0, s.jsxs)("span", {
              className: "inline-grid",
              children: [
                (0, s.jsx)("span", {
                  "aria-hidden": !0,
                  className: "invisible col-start-1 row-start-1 font-medium",
                  children: r,
                }),
                (0, s.jsx)("span", { className: "col-start-1 row-start-1", children: r }),
              ],
            })),
            (i[0] = r),
            (i[1] = t))
          : (t = i[1]),
        t
      )
    }
    function ey(e) {
      let t,
        i,
        a,
        o,
        l,
        d = (0, n.c)(13),
        { feed: c, upload: u, onOpen: f } = e,
        p = c.display_name ?? c.feed_id
      return (
        d[0] !== p
          ? ((t = (0, s.jsx)("span", { className: "select-text", children: p })), (d[0] = p), (d[1] = t))
          : (t = d[1]),
        d[2] !== p || d[3] !== f
          ? ((i =
              null == f
                ? (0, s.jsx)("span", { className: "block truncate select-text", children: p })
                : (0, s.jsx)("button", {
                    className:
                      "block w-full cursor-interaction truncate text-start text-default select-none hover:underline",
                    type: "button",
                    onClick: f,
                    children: p,
                  })),
            (d[2] = p),
            (d[3] = f),
            (d[4] = i))
          : (i = d[4]),
        d[5] !== t || d[6] !== i
          ? ((a = (0, s.jsx)(r.m, {
              interactive: !0,
              side: "top",
              enabledWhen: "target-overflows",
              content: t,
              children: i,
            })),
            (d[5] = t),
            (d[6] = i),
            (d[7] = a))
          : (a = d[7]),
        d[8] !== u.source
          ? ((o = (0, s.jsx)("p", {
              className: "text-xs text-tertiary",
              children: (0, s.jsx)(m.A, {
                id: "businessProfiles.activity.sourceSubtitle",
                defaultMessage:
                  "{source, select, file_upload {File upload} hosted_url {Hosted URL} sftp {SFTP upload} other {Unknown source}}",
                values: { source: u.source },
              }),
            })),
            (d[8] = u.source),
            (d[9] = o))
          : (o = d[9]),
        d[10] !== a || d[11] !== o
          ? ((l = (0, s.jsxs)("div", { className: "min-w-0", children: [a, o] })),
            (d[10] = a),
            (d[11] = o),
            (d[12] = l))
          : (l = d[12]),
        l
      )
    }
    function eb(e) {
      if (!ew(e.upload.status)) return []
      if (null != e.upload.manual_failure) return [{ ...e, code: "manual_upload_not_started" }]
      let t = new Set(e.upload.diagnostics?.map((e) => e.code))
      return t.size > 0
        ? Array.from(t, (t) => ({ ...e, code: t }))
        : [
            {
              ...e,
              code:
                "hosted_url" === e.upload.source && "failed" === e.upload.status
                  ? "hosted_upload_failed"
                  : "unclassified",
            },
          ]
    }
    function ex({ feed: e, upload: t, code: i }) {
      return JSON.stringify([e.feed_id, t.upload_id, i])
    }
    function ew(e) {
      return "failed" === e || "completed_with_errors" === e
    }
    function ej(e) {
      let t,
        i,
        r,
        a,
        o = (0, n.c)(8),
        { status: l, dot: d } = e
      if (o[0] !== d || o[1] !== l) {
        r = Symbol.for("react.early_return_sentinel")
        e: if ((({ Icon: t, color: i } = eu.get(l) ?? { Icon: null, color: "text-tertiary" }), d)) {
          r = (0, s.jsx)("span", {
            "aria-hidden": !0,
            className: (0, u.A)("size-1.5 shrink-0 rounded-full bg-current", i),
          })
          break e
        }
        ;((o[0] = d), (o[1] = l), (o[2] = t), (o[3] = i), (o[4] = r))
      } else ((t = o[2]), (i = o[3]), (r = o[4]))
      return r !== Symbol.for("react.early_return_sentinel")
        ? r
        : (o[5] !== t || o[6] !== i
            ? ((a = null == t ? null : (0, s.jsx)(t, { className: i })), (o[5] = t), (o[6] = i), (o[7] = a))
            : (a = o[7]),
          a)
    }
  },
  e5OY(e, t, i) {
    var s = i("zoXj"),
      n = i("Kwur"),
      r = i("eShZ"),
      a = i("C1dV"),
      o = i("W7Gu")
    let l = 0,
      d = new Set()
    function c(e, t, i) {
      return ["business-profiles", e, t, i, "accepted-hosted-upload"]
    }
    i.d(
      t,
      {},
      {
        e: function (e, t, i, u = 90, f) {
          return (0, s.j)({
            queryKey: ["business-profiles", e, t.business_profile_id, t.feed_id, "uploads", u, ...(0, a.Ot)(i)],
            queryFn: ({ signal: s }) =>
              (async function (e, t) {
                await new Promise((e, i) => {
                  t.throwIfAborted()
                  let s = () => {
                      ;(d.delete(n), i(new DOMException("Aborted", "AbortError")))
                    },
                    n = () => {
                      ;(t.removeEventListener("abort", s), l++, e())
                    }
                  l < 8 ? n() : (d.add(n), t.addEventListener("abort", s, { once: !0 }))
                })
                try {
                  return (t.throwIfAborted(), await e())
                } finally {
                  l--
                  let e = d.values().next().value
                  null != e && (d.delete(e), e())
                }
              })(
                () =>
                  n.Request.safeGet("/shopping/feeds/{feed_id}/uploads", {
                    additionalHeaders: { "ChatGPT-Account-ID": e },
                    parameters: {
                      path: { feed_id: t.feed_id },
                      query: {
                        ...(0, a.C0)(i),
                        business_profile_id: t.business_profile_id,
                        lookback_days: u ?? void 0,
                      },
                    },
                    expectedIdentity: i,
                    expectedErrorStatuses: [401, 403, 404, 409, 429],
                    signal: AbortSignal.any([s, AbortSignal.timeout(3e4)]),
                  }),
                s,
              ),
            ...o.I,
            staleTime: 3e5,
            gcTime: 9e5,
            refetchInterval: (i) => {
              if (t.archived || null != i.state.error) return !1
              let s = i.state.data?.uploads,
                n = f?.getQueryState(c(e, t.business_profile_id, t.feed_id))
              return n?.data && Date.now() - n.dataUpdatedAt < 6e4 && !s?.some((e) => e.upload_id === n.data)
                ? 3e3
                : !!s?.some(({ status: e }) => ["received", "scanning", "processing"].includes(e)) && 3e4
            },
            refetchIntervalInBackground: !1,
            retry: (e, t) => r.FetchError.hasStatus(t, 429) && e < 2,
            retryDelay: (e) => 1e3 * 2 ** e,
          })
        },
        t: c,
      },
    )
  },
  VMws(e, t, i) {
    var s = i("niyd"),
      n = i("wGok"),
      r = i("Lghe"),
      a = i("fo2r"),
      o = i("AApV"),
      l = i("h6fL"),
      d = i("yGJW"),
      c = i("OWtl")
    let u = new Set([
        "ads_offer",
        "ads_intro",
        "ads_creative",
        "ads_account",
        "ads_billing",
        "ads_review",
        "ads_confirmation",
        "hub_profiles_list",
        "hub_directory_search",
        "hub_directory_results",
        "hub_directory_no_results",
        "waitlist_invitation",
        "waitlist_already_joined",
        "waitlist_join_confirmation",
        "waitlist_join_error",
        "create_onboarding",
        "name",
        "business_type",
        "website",
        "website_options",
        "website_dns",
        "address",
        "phone",
        "phone_delivery",
        "phone_pending",
        "phone_code",
        "email_request",
        "email_pending",
        "email_code",
        "category",
        "hours",
        "delivery_policy",
        "returns_policy",
        "protected_website",
        "existing_profile_match",
        "review_details",
        "submit_failed",
        "saved_draft",
        "persona_verification",
        "under_review",
        "approved",
        "rejected",
        "cancelled",
        "restore_failed",
        "session_expired",
      ]),
      f = new Set(["dns", "shopify", "phone", "email", "persona"])
    function p(
      e,
      { accountId: t, userId: i },
      {
        flow: s,
        screen: a,
        action: o,
        journeyId: l,
        businessType: c,
        method: m,
        interestType: h,
        entryPoint: g,
        verificationAttemptId: _,
      },
    ) {
      if (null == t || null == i || !u.has(a)) return
      let v = null != l && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(l) ? l : void 0,
        y = { expectedUserId: i, expectedAccountId: t }
      try {
        if ("ads_upsell" === s)
          return void (0, d.yy)(
            e,
            n.BusinessProfileAdsUpsellProgress,
            { screen: a, action: o, telemetryJourneyId: v, entryPoint: g },
            void 0,
            void 0,
            y,
          )
        let t = "local" === c ? "local_business" : c,
          i = "domain" === m ? "dns" : m
        ;(0, d.yy)(
          e,
          r.J8,
          {
            flow: s,
            screen: a,
            action: o,
            telemetryJourneyId: v,
            verificationAttemptId: _,
            businessType: "local_business" === t || "ecommerce" === t ? t : void 0,
            method: null != i && f.has(i) ? i : void 0,
            interestType: h,
          },
          void 0,
          void 0,
          y,
        )
      } catch {}
    }
    i.d(
      t,
      {},
      {
        IN: function (e) {
          let t,
            i,
            n = (0, s.c)(14),
            {
              flow: r,
              screen: d,
              journeyId: u,
              businessType: f,
              method: m,
              interestType: h,
              entryPoint: g,
              onViewed: _,
            } = e,
            v = (0, a.gh)(c.u),
            { accountId: y, userId: b, isLoading: x } = (0, l.As)(),
            w = (0, o.useRef)(null)
          return (
            n[0] !== y ||
            n[1] !== f ||
            n[2] !== g ||
            n[3] !== r ||
            n[4] !== h ||
            n[5] !== x ||
            n[6] !== u ||
            n[7] !== m ||
            n[8] !== _ ||
            n[9] !== v ||
            n[10] !== d ||
            n[11] !== b
              ? ((t = () => {
                  if (x || null == y || null == b) {
                    w.current = null
                    return
                  }
                  if (null == d) return
                  let e = JSON.stringify([y, b, r, d, u, f, m, h, g]),
                    t = () => {
                      "visible" !== document.visibilityState ||
                        (document.removeEventListener("visibilitychange", t),
                        _?.(),
                        w.current !== e &&
                          ((w.current = e),
                          p(
                            v,
                            { accountId: y, userId: b },
                            {
                              flow: r,
                              screen: d,
                              action: "step_viewed",
                              journeyId: u,
                              businessType: f,
                              method: m,
                              interestType: h,
                              entryPoint: g,
                            },
                          )))
                    }
                  return (
                    document.addEventListener("visibilitychange", t),
                    t(),
                    () => document.removeEventListener("visibilitychange", t)
                  )
                }),
                (i = [v, y, b, x, r, d, u, f, m, h, g, _]),
                (n[0] = y),
                (n[1] = f),
                (n[2] = g),
                (n[3] = r),
                (n[4] = h),
                (n[5] = x),
                (n[6] = u),
                (n[7] = m),
                (n[8] = _),
                (n[9] = v),
                (n[10] = d),
                (n[11] = b),
                (n[12] = t),
                (n[13] = i))
              : ((t = n[12]), (i = n[13])),
            (0, o.useEffect)(t, i),
            null
          )
        },
        mn: function (e, t, i) {
          p(e, t, i)
        },
      },
    )
  },
  nOZk(e, t, i) {
    var s = i("fo2r"),
      n = i("SPnB"),
      r = i("OWtl"),
      a = i("UR81"),
      o = i("C1dV")
    let l = (0, s.un)(r.u, ({ get: e }) => {
        let t = e(n.e0)
        return (0, a.Hw)(t) || (0, a.J8)(t)
      }),
      d = (0, s.vP)(o.kM, () => void 0),
      c = (0, s.SZ)(
        o.kM,
        ({ scope: e, get: t }) => u(e.queryClient, t(o.wE)),
        ({ scope: e, get: t, set: i }) => {
          let s = t(o.wE),
            n = () => i(u(e.queryClient, s))
          return (
            n(),
            e.queryClient.getQueryCache().subscribe(({ query: e }) => {
              let t = e.queryKey
              s?.mode === "owner" &&
                5 === t.length &&
                "business-profiles" === t[0] &&
                t[1] === s.accountId &&
                t[2] === s.profileId &&
                ("feed-connection-summaries" === t[3] || "product-feeds" === t[3]) &&
                n()
            })
          )
        },
      )
    function u(e, t) {
      if (t?.mode !== "owner") return
      let i = ["business-profiles", t.accountId, t.profileId],
        s = e.getQueryData([...i, "product-feeds", null]),
        n = new Map()
      for (let t of e
        .getQueryCache()
        .findAll({ queryKey: [...i, "feed-connection-summaries"], predicate: (e) => 5 === e.queryKey.length })
        .toSorted((e, t) => e.state.dataUpdatedAt - t.state.dataUpdatedAt))
        for (let i of e.getQueryData(t.queryKey) ?? []) i.archived || n.set(i.feed_id, i.product_count)
      let r = s?.items.filter((e) => !e.archived),
        a = r?.map((e) => (n.has(e.feed_id) ? n.get(e.feed_id) : e.product_count)) ?? [...n.values()]
      return (
        !!a.some((e) => null != e && e > 0) ||
        (!(null != s && null == s.next_cursor && a.every((e) => 0 === e)) && void 0)
      )
    }
    i.d(
      t,
      {},
      {
        A1: d,
        Sp: c,
        e3: function (e) {
          if (null == e) return e
          let { hostname: t } = window.location,
            i = new URL(
              "/manage/campaigns",
              "chatgpt-staging.com" === t || t.endsWith(".chatgpt-staging.com")
                ? "https://ads.openai-staging.com"
                : "https://ads.openai.com",
            )
          return (i.searchParams.set("act", e), i.href)
        },
        hp: l,
      },
    )
  },
  YNKM(e, t, i) {
    var s = i("M0sY"),
      n = i("Kwur"),
      r = i("eShZ"),
      a = i("C1dV")
    let o = [400, 401, 403, 404, 409, 422, 429, 503]
    i.d(
      t,
      {},
      {
        a: o,
        i: function (e, t, i, l) {
          function d(s, n, r) {
            let d =
              null != l || null == s.adAccountId
                ? {}
                : { "OpenAI-Ad-Account": s.adAccountId, ...(i ? { "OpenAI-Business-Account": i } : {}) }
            return {
              ...t,
              expectedErrorStatuses: o,
              additionalHeaders: { ...t.additionalHeaders, ...d },
              signal: r,
              parameters: {
                path: { business_profile_id: encodeURIComponent(e) },
                ...(null == l ? { header: d } : {}),
                query: { ...n, ...(0, a.C0)(l), business_agent_id: s.businessAgentId },
              },
            }
          }
          return {
            overview: (e, t, i) =>
              c(i, async () => {
                let r = (0, s.$t)(
                  await n.Request.safeGet(
                    "/shopping/business-profiles/{business_profile_id}/agent-builder/insights",
                    d(e, t, i),
                  ),
                )
                if (r.business_agent_id !== e.businessAgentId) throw new s.Bz()
                return r
              }),
            quality: (e, t, i) =>
              c(i, async () =>
                (0, s.Pt)(
                  await n.Request.safeGet(
                    "/shopping/business-profiles/{business_profile_id}/agent-builder/insights/quality",
                    d(e, t, i),
                  ),
                ),
              ),
            intents: (e, t, i) =>
              c(i, async () =>
                (0, s.NT)(
                  await n.Request.safeGet(
                    "/shopping/business-profiles/{business_profile_id}/agent-builder/insights/intents",
                    d(e, t, i),
                  ),
                  t.window_days,
                ),
              ),
            improvements: (e, t) =>
              c(t, async () => {
                let i = (0, s.tA)(
                  await n.Request.safeGet(
                    "/shopping/business-profiles/{business_profile_id}/agent-builder/insights/improvements",
                    d(e, {}, t),
                  ),
                )
                if (i.business_agent_id !== e.businessAgentId) throw new s.Bz()
                return i
              }),
          }
          async function c(e, t) {
            e.throwIfAborted()
            try {
              let i = await t()
              return (e.throwIfAborted(), i)
            } catch (t) {
              if ((e.throwIfAborted(), null != l && t instanceof r.FetchError)) {
                let e = (0, s.wc)(t.status, t.errorCode)
                if (e) throw new s.zx(e, { cause: t })
                if (404 === t.status && "business_profile_agent_insights_not_enabled" === t.errorCode)
                  throw new s.zx("not-enabled", { cause: t })
                if ([401, 403, 404, 409].includes(t.status)) throw new s.Bz({ cause: t })
              }
              throw t
            }
          }
        },
      },
    )
  },
  tIVW(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("sfaI"),
      a = i("V6y6"),
      o = i("wBBm"),
      l = i("fo2r"),
      d = i("AApV"),
      c = i("H5Qk"),
      u = i("VsZQ"),
      f = i("Uokk"),
      p = i("CLax"),
      m = i("SPnB"),
      h = i("ygO2"),
      g = i("fUne"),
      _ = i("mUDD"),
      v = i("RNul"),
      y = i("SGsN"),
      b = i("OWtl"),
      x = i("TzfR"),
      w = i("eShZ"),
      j = i("UbDh"),
      k = i("XpF1"),
      A = i("KQ1R"),
      P = i("hZoE"),
      S = i("dHlw"),
      I = i("jwaH"),
      M = i("z60z"),
      C = i("DcMS"),
      T = i("EDPb"),
      E = i("WZyN")
    let N = (0, c.YK)({
      temporalPaused: {
        id: "businessProfiles.workspaceTransfer.temporalPaused",
        defaultMessage: "Background transfer is paused. Continue to finish the saved transfer.",
      },
      temporalLinkPaused: {
        id: "businessProfiles.workspaceLink.temporalPaused",
        defaultMessage: "Background linking is temporarily paused. Your request is saved. Try again later.",
      },
      workspaces: { id: "businessProfiles.workspaceLink.workspaces", defaultMessage: "Eligible workspaces" },
      linked: {
        id: "businessProfiles.workspaceLink.linkedToWorkspace",
        defaultMessage: "Linked profile to {workspaceName}",
      },
      linkedWithAdmins: {
        id: "businessProfiles.workspaceLink.linkedToWorkspaceWithAdmins",
        defaultMessage:
          "Linked profile to {workspaceName}. {adminCount, plural, one {# admin granted access.} other {# admins granted access.}}",
      },
      completedLink: {
        id: "businessProfiles.workspaceLink.completedLink",
        defaultMessage:
          "{adminCount, plural, =0 {Workspace linked} one {Workspace linked. # admin granted access.} other {Workspace linked. # admins granted access.}}",
      },
      cancelled: {
        id: "businessProfiles.workspaceTransfer.cancelled",
        defaultMessage: "The move was cancelled. Your ad account is still primary.",
      },
      transferForbidden: {
        id: "businessProfiles.workspaceTransfer.startPermissions",
        defaultMessage:
          "You must be an admin of this profile and its primary ad account. You must also be an admin or owner of the destination workspace.",
      },
      transferRetryForbidden: {
        id: "businessProfiles.workspaceTransfer.retryPermissions",
        defaultMessage:
          "To start a transfer, you must be an admin of this profile and its primary ad account and an admin or owner of the destination workspace. If the transfer has already started, ask the person who started it to try again.",
      },
      transferResumeForbidden: {
        id: "businessProfiles.workspaceTransfer.resumePermissions",
        defaultMessage:
          "Ask the person who started the transfer to try again. If the profile has already moved, an eligible admin or owner of the destination workspace can also finish the transfer.",
      },
      destinationRejected: {
        id: "businessProfiles.workspaceTransfer.destinationRejected",
        defaultMessage: "This workspace can\u2019t receive the profile. Choose another workspace.",
      },
      signIn: { id: "businessProfiles.workspaceLink.signIn", defaultMessage: "Sign in again to link this profile." },
      forbidden: {
        id: "businessProfiles.workspaceLink.forbidden",
        defaultMessage: "You don\u2019t have access to link this profile to that workspace.",
      },
      conflict: {
        id: "businessProfiles.workspaceLink.conflict",
        defaultMessage: "This profile can\u2019t be moved. Refresh the page to check its current connections.",
      },
      adminEnrollmentLimit: {
        id: "businessProfiles.workspaceLink.combinedAdminLimit",
        defaultMessage:
          "Choose a workspace with 100 or fewer people across both admin groups. Each person counts once.",
      },
      pendingAdminEnrollmentLimit: {
        id: "businessProfiles.workspaceLink.pendingCombinedAdminLimit",
        defaultMessage:
          "The two admin groups can include up to 100 people in total. Each person counts once. Ask an organization admin to review access before you finish linking.",
      },
      transferAdminCapacity: {
        id: "businessProfiles.workspaceTransfer.adminCapacity",
        defaultMessage:
          "Ask a destination workspace admin to free space in this profile's admin list, then finish the transfer.",
      },
      workspaceUnavailable: {
        id: "businessProfiles.workspaceLink.workspaceUnavailable",
        defaultMessage: "This workspace is unavailable. Choose another workspace or try again later.",
      },
      destinationSignIn: {
        id: "businessProfiles.workspaceTransfer.destinationSignIn",
        defaultMessage: "Sign in to the selected workspace, then return to finish this transfer.",
      },
      signInToDestination: {
        id: "businessProfiles.workspaceTransfer.signInToDestination",
        defaultMessage: "Sign in to workspace",
      },
      destinationSignInFailed: {
        id: "businessProfiles.workspaceTransfer.destinationSignInFailed",
        defaultMessage: "Couldn\u2019t start workspace sign-in. Try again.",
      },
      organizationSignIn: {
        id: "businessProfiles.workspaceTransfer.organizationSignIn",
        defaultMessage:
          "Your sign-in no longer meets the organization\u2019s requirements. Check your SSO settings or contact your administrator, then finish the transfer.",
      },
      savedLink: {
        id: "businessProfiles.workspaceLink.savedLink",
        defaultMessage: "Your request is saved. Select Finish linking to try again.",
      },
      initiatorAccessEnrollmentNeedsAttention: {
        id: "businessProfiles.workspaceLink.initiatorAccessEnrollmentNeedsAttention",
        defaultMessage: "Your profile moved to the workspace. Reopen the workspace link to finish adding admins.",
      },
      adminEnrollmentNeedsAttention: {
        id: "businessProfiles.workspaceLink.adminEnrollmentNeedsAttention",
        defaultMessage: "Your profile has moved. Select Finish linking to retry adding the remaining admins.",
      },
      linkDestinationSignIn: {
        id: "businessProfiles.workspaceLink.destinationSignIn",
        defaultMessage: "This link needs a different sign-in. The request is saved on the account where you started.",
      },
      failed: {
        id: "businessProfiles.workspaceLink.failed",
        defaultMessage: "Couldn\u2019t link the workspace. Try again.",
      },
    })
    function D(e) {
      var t, c, k, D, L, B, W
      let G,
        K,
        Q,
        V,
        H,
        Y,
        $,
        J,
        Z,
        X,
        ee,
        et,
        ei,
        es,
        en,
        er,
        ea,
        eo,
        el,
        ed,
        ec,
        eu,
        ef = (0, n.c)(116),
        {
          accountId: ep,
          userId: em,
          profileId: eh,
          pendingWorkspaceId: eg,
          canTransferWorkspace: e_,
          temporalWorkspaceTransferAvailable: ev,
          temporalWorkspaceLinkAvailable: ey,
          pendingLink: eb,
          onLinkStarted: ex,
          onLinkCleared: ew,
          pendingTransfer: ej,
          onTransferStarted: ek,
          onTransferCleared: eA,
          onClose: eP,
          onLinked: eS,
          restoreFocus: eI,
        } = e,
        eM = void 0 !== ev && ev,
        eC = (0, l.gh)(b.u),
        eT = (0, u.A)(),
        eE = (0, a.jE)(),
        [eN, eD] = (0, d.useState)(""),
        [eq, eF] = (0, d.useState)(null),
        [eR, eO] = (0, d.useState)("choice"),
        eU = (0, d.useRef)(void 0),
        ez = (0, d.useRef)(void 0),
        eL = (0, d.useRef)(null)
      ;(ef[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((G = () => () => eL.current?.abort()), (K = []), (ef[0] = G), (ef[1] = K))
        : ((G = ef[0]), (K = ef[1])),
        (0, d.useEffect)(G, K))
      let [eB, eW] = (0, d.useState)(!1),
        [eG, eK] = (0, d.useState)(N.forbidden),
        { transfer: eQ, isTransfer: eV } =
          ((t = ej),
          (c = e_),
          null != eq ? { transfer: void 0, isTransfer: !1 } : { transfer: t, isTransfer: null != t || !0 === c }),
        eH = eV && null == eQ && "choice" === eR,
        eY = eV && null == eQ && "confirm" === eR,
        { data: e$, isPending: eJ, isError: eZ, refetch: eX } = (0, l._U)(p.sE, ep),
        e0 = (0, E.L)(e$),
        e1 = eV && null == eQ ? e0.filter(q) : e0,
        { savedWorkspace: e2, selectedWorkspace: e5 } = (function (
          e,
          t,
          { transfer: i, pendingLink: s, pendingWorkspaceId: n, recoveredWorkspaceId: r },
        ) {
          let a = i?.workspaceId ?? s?.workspaceId ?? n ?? r,
            o = null == a ? void 0 : { id: a, name: null }
          return { savedWorkspace: o, selectedWorkspace: e.find(({ id: e }) => e === (a ?? t)) ?? o }
        })(e1, eN, { transfer: eQ, pendingLink: eb, pendingWorkspaceId: eg, recoveredWorkspaceId: eq }),
        e3 = null == e2 && eZ
      ef[2] !== ep || ef[3] !== eP || ef[4] !== eA || ef[5] !== eh || ef[6] !== eE
        ? ((Q = function (e) {
            ;(eA?.(), F(eE, ep, eh, e), eP())
          }),
          (ef[2] = ep),
          (ef[3] = eP),
          (ef[4] = eA),
          (ef[5] = eh),
          (ef[6] = eE),
          (ef[7] = Q))
        : (Q = ef[7])
      let e4 = Q
      ;(ef[8] !== ep || ef[9] !== eh || ef[10] !== eC || ef[11] !== eM || ef[12] !== em
        ? ((V = async (e) => {
            let { workspace: t, transfer: i, link: s, resumeOnly: n, confirmWorkspaceAdmins: r } = e
            eL.current?.abort()
            let a = new AbortController()
            eL.current = a
            let o = ez.current,
              l = !0 === n && null != i && o?.intentId === i.intentId && o.workspaceId === i.workspaceId
            l && (ez.current = void 0)
            let d = (function ({ link: e, transfer: t }, i, s) {
              return null != e
                ? { intent: e, operationKind: "link_standalone" }
                : null != t && !s && (i || !0 === t.temporalTransfer)
                  ? { intent: t }
                  : void 0
            })({ link: s, transfer: i }, eM, l)
            return (null == i
              ? eK(N.forbidden)
              : n
                ? null != d || l
                  ? eK(N.transferResumeForbidden)
                  : eK(N.transferRetryForbidden)
                : eK(N.transferForbidden),
            null != d)
              ? (0, S.y8)(
                  eC,
                  {
                    accountId: ep,
                    userId: em,
                    profileId: eh,
                    ...d,
                    confirmWorkspaceAdmins: r,
                    initiatorAccessAcknowledged: s?.initiatorAccessAcknowledged,
                  },
                  a.signal,
                  !0 === n,
                  () => {
                    ;(eW(!0), null != i && eK(N.transferResumeForbidden))
                  },
                  null == i ? void 0 : () => eK(N.transferForbidden),
                )
              : (0, C.v)({
                  accountId: ep,
                  userId: em,
                  profileId: eh,
                  workspaceId: t.id,
                  transfer: i,
                  confirmWorkspaceAdmins: r,
                  resumeFromTemporal: l,
                  signal: a.signal,
                })
          }),
          (ef[8] = ep),
          (ef[9] = eh),
          (ef[10] = eC),
          (ef[11] = eM),
          (ef[12] = em),
          (ef[13] = V))
        : (V = ef[13]),
        ef[14] !== ep ||
        ef[15] !== eT ||
        ef[16] !== eP ||
        ef[17] !== ex ||
        ef[18] !== eS ||
        ef[19] !== eA ||
        ef[20] !== eh ||
        ef[21] !== eE ||
        ef[22] !== eC ||
        ef[23] !== em
          ? ((H = (e, t) => {
              let { workspace: i, transfer: n, link: r } = t
              if ((0, j.yD)(eC.get(m.PO), { accountId: ep, userId: em })) return
              if ("initiatorAccessReady" in e) {
                if (null == r) return
                let t = { ...r, initiatorAccessAcknowledged: !0 }
                ;((0, P.f7)({ accountId: ep, userId: em, profileId: eh }, t), ex?.(t), eP(), F(eE, ep, eh, i.id))
                let n = eC.get(y.Id),
                  a = { id: "business-profile-workspace-linked" }
                e.adminEnrollmentNeedsAttention
                  ? n.warning(eT.formatMessage(N.initiatorAccessEnrollmentNeedsAttention), a)
                  : n.success((0, s.jsx)(I.E, {}), a)
                return
              }
              if ("pending" === e.transfer_status) return void eW(!0)
              let a = e.granted_admin_count ?? 0
              if (
                (null != n && (0, P.ok)({ userId: em, profileId: eh }, n.intentId),
                null != r && (0, P.D3)({ accountId: ep, userId: em, profileId: eh }, r.intentId),
                "cancelled" === e.transfer_status ? (eA?.(), eP()) : eS(),
                F(eE, ep, eh, i.id),
                !(0, j.yD)(eC.get(m.PO), { accountId: ep, userId: em }))
              ) {
                if ("cancelled" === e.transfer_status)
                  return void eC
                    .get(y.Id)
                    .warning(eT.formatMessage(N.cancelled), { id: "business-profile-workspace-transfer-cancelled" })
                let t = a > 0 ? N.linkedWithAdmins : N.linked,
                  r = null == i.name ? N.completedLink : t
                eC.get(y.Id).success(
                  (0, s.jsxs)(s.Fragment, {
                    children: [
                      null == n && (0, s.jsx)(M.H, { state: "success", surface: "manual" }),
                      eT.formatMessage(r, { workspaceName: i.name ?? "", adminCount: a }),
                    ],
                  }),
                  { id: "business-profile-workspace-linked" },
                )
              }
            }),
            (ef[14] = ep),
            (ef[15] = eT),
            (ef[16] = eP),
            (ef[17] = ex),
            (ef[18] = eS),
            (ef[19] = eA),
            (ef[20] = eh),
            (ef[21] = eE),
            (ef[22] = eC),
            (ef[23] = em),
            (ef[24] = H))
          : (H = ef[24]))
      let {
          mutate: e7,
          variables: e6,
          isPending: e8,
          error: e9,
          reset: te,
        } = (0, o.n)({
          retry: !1,
          mutationFn: V,
          onError: async (e, t) => {
            let { transfer: i, link: s } = t
            if ("AbortError" === e.name) return
            let n = { accountId: ep, userId: em }
            if ((0, j.yD)(eC.get(m.PO), n)) return
            if (null != i && O(e)) {
              ez.current = i
              return
            }
            if (null != i && U(e)) {
              ;((0, P.ok)({ userId: em, profileId: eh }, i.intentId),
                (eU.current = void 0),
                eD(""),
                eO("workspace"),
                eW(!1),
                eA?.())
              return
            }
            if (null != s) {
              !0 !== s.initiatorAccessAcknowledged &&
                z(e) &&
                ((0, P.D3)({ accountId: ep, userId: em, profileId: eh }, s.intentId), eD(""), eW(!1), ew?.())
              return
            }
            if (null != e2 && null == i) return
            let r = await (async function (e, t, i, s, n) {
              if (
                null == s ||
                e instanceof S.kv ||
                (e instanceof w.FetchError &&
                  "network" !== e.errorKind &&
                  e.status < 500 &&
                  !w.FetchError.hasStatus(e, 408, 409) &&
                  (null == n || 403 !== e.status))
              )
                return
              let r = await (0, A.v)(
                i,
                { mode: "owner", ...t, authRecovery: "passive", cache: "no-store", query: { projection: "dashboard" } },
                s,
              ).catch(() => void 0)
              if (s.aborted || r?.profile.business_profile_id !== i) return
              let a = r.capabilities
              if (null != a.pending_transfer_intent_id) return
              if (null != n && a.workspace_linked) return { linked: !0, workspaceId: null }
              let o = a.pending_workspace_id
              if (null != o && (null == n || n.workspaceId === o)) return { linked: !1, workspaceId: o }
            })(e, n, eh, eL.current?.signal, i)
            if (!(null == r || (0, j.yD)(eC.get(m.PO), n))) {
              if (
                null != i &&
                ((0, P.ok)({ userId: em, profileId: eh }, i.intentId), (eU.current = void 0), eW(!1), r.linked)
              )
                return void e4(i.workspaceId)
              eF(r.workspaceId)
            }
          },
          onSuccess: H,
        }),
        tt = (function ({ error: e, profileId: t, intent: i }) {})({
          error: e9,
          profileId: eh,
          intent: eQ ?? e6?.transfer,
        })
      ef[25] !== ep || ef[26] !== e$ || ef[27] !== eh || ef[28] !== eC || ef[29] !== eM || ef[30] !== em
        ? ((Y = {
            retry: !1,
            mutationFn: async (e) => {
              let t = eL.current,
                s = { accountId: ep, userId: em },
                n = () => null != t && t === eL.current && !t.signal.aborted && !(0, j.yD)(eC.get(m.PO), s)
              if (!n() || null == e$) throw Error("The workspace sign-in is no longer current")
              let r = (0, x.w)((0, p.GJ)(e$, ep)).find(
                (t) => t.workspaceAccountId === e.workspaceId && !1 === t.isPersonalWorkspace && !t.isDeactivated,
              )
              if (null == r) throw Error("The saved destination workspace is unavailable")
              let a = window.location.pathname + window.location.search + window.location.hash,
                { reauthenticateBrowserWorkspace: o } = await Promise.all([i.e(673156), i.e(836862), i.e(308059)]).then(
                  () => i("iPqE"),
                )
              if (!n() || a !== window.location.pathname + window.location.search + window.location.hash)
                throw Error("The workspace sign-in is no longer current")
              ;((0, P.m9)({ userId: em, profileId: eh }, eM ? { ...e, temporalTransfer: !0 } : e),
                await o(r, "document-bootstrap", a))
            },
          }),
          (ef[25] = ep),
          (ef[26] = e$),
          (ef[27] = eh),
          (ef[28] = eC),
          (ef[29] = eM),
          (ef[30] = em),
          (ef[31] = Y))
        : (Y = ef[31])
      let { mutate: ti, isPending: ts, isSuccess: tn, isError: tr } = (0, o.n)(Y),
        ta = ts || tn
      if (eH || eY) $ = null
      else if (null != e2)
        $ = (0, s.jsx)("p", {
          className: "text-center text-sm text-secondary",
          children: (0, s.jsx)(f.A, {
            id: "businessProfiles.workspaceLink.resumeDestination",
            defaultMessage: "Workspace: {workspaceName}",
            values: { workspaceName: e5?.name ?? e2.id },
          }),
        })
      else if (eJ) {
        let e, t
        ;(ef[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(v.y, { as: "span", className: "icon-sm" })), (ef[32] = e))
          : (e = ef[32]),
          ef[33] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsxs)("div", {
                className: "flex justify-center py-4",
                role: "status",
                children: [
                  e,
                  (0, s.jsx)("span", {
                    className: "sr-only",
                    children: (0, s.jsx)(f.A, {
                      id: "businessProfiles.workspaceLink.loading",
                      defaultMessage: "Loading workspaces",
                    }),
                  }),
                ],
              })),
              (ef[33] = t))
            : (t = ef[33]),
          ($ = t))
      } else if (eZ) {
        let e, t, i, n
        ;(ef[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              role: "alert",
              className: "text-sm text-danger",
              children: (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceLink.inventoryFailed",
                defaultMessage: "Couldn\u2019t load your workspaces.",
              }),
            })),
            (ef[34] = e))
          : (e = ef[34]),
          ef[35] !== eX ? ((t = () => void eX()), (ef[35] = eX), (ef[36] = t)) : (t = ef[36]),
          ef[37] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, s.jsx)(f.A, { id: "businessProfiles.workspaceLink.retry", defaultMessage: "Try again" })),
              (ef[37] = i))
            : (i = ef[37]),
          ef[38] !== t
            ? ((n = (0, s.jsxs)("div", {
                className: "flex flex-col items-center gap-2",
                children: [
                  e,
                  (0, s.jsx)(h.$, { type: "button", color: "outlineGhost", size: "dialog", onClick: t, children: i }),
                ],
              })),
              (ef[38] = t),
              (ef[39] = n))
            : (n = ef[39]),
          ($ = n))
      } else if (0 === e1.length) {
        let e,
          t = eV
            ? (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceTransfer.noAdminWorkspace",
                defaultMessage:
                  "Sign in to an eligible ChatGPT Business, Enterprise, or Edu workspace where you\u2019re an admin or owner",
              })
            : (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceLink.empty",
                defaultMessage:
                  "To move this profile, sign in to an eligible ChatGPT Business, Enterprise, or Edu workspace",
              })
        ;(ef[40] !== t
          ? ((e = (0, s.jsx)("p", { className: "py-2 text-center text-sm text-secondary", children: t })),
            (ef[40] = t),
            (ef[41] = e))
          : (e = ef[41]),
          ($ = e))
      } else {
        let e, t
        ;(ef[42] !== eT ? ((e = eT.formatMessage(N.workspaces)), (ef[42] = eT), (ef[43] = e)) : (e = ef[43]),
          ef[44] !== te
            ? ((t = (e) => {
                ;(eD(e), te())
              }),
              (ef[44] = te),
              (ef[45] = t))
            : (t = ef[45]),
          ($ = (0, s.jsx)(r.z, {
            variant: "list",
            className: "max-h-52 overflow-y-auto rounded-2xl border border-default",
            "aria-label": e,
            value: e5?.id ?? "",
            onChange: t,
            disabled: e8,
            children: e1.map((e) =>
              (0, s.jsx)(
                r.z.Item,
                {
                  value: e.id,
                  block: !0,
                  children: (0, s.jsx)("span", {
                    className: "min-w-0 wrap-anywhere",
                    children: (0, s.jsx)(T.N, { workspace: e, workspaces: e1 }),
                  }),
                },
                e.id,
              ),
            ),
          })))
      }
      ef[46] === Symbol.for("react.memo_cache_sentinel")
        ? ((J = (0, s.jsx)(f.A, { id: "businessProfiles.workspaceLink.finish", defaultMessage: "Finish linking" })),
          (ef[46] = J))
        : (J = ef[46])
      let to = J
      ef[47] === Symbol.for("react.memo_cache_sentinel")
        ? ((Z = (0, s.jsx)(f.A, {
            id: "businessProfiles.workspaceTransfer.chooseWorkspace",
            defaultMessage: "Choose workspace",
          })),
          (ef[47] = Z))
        : (Z = ef[47])
      let tl = Z
      ef[48] === Symbol.for("react.memo_cache_sentinel")
        ? ((X = (0, s.jsx)(f.A, {
            id: "businessProfiles.workspaceLink.title",
            defaultMessage: "Link your profile to a workspace",
          })),
          (ef[48] = X))
        : (X = ef[48])
      let td = X
      ef[49] === Symbol.for("react.memo_cache_sentinel")
        ? ((ee = (0, s.jsx)(f.A, {
            id: "businessProfiles.workspaceLink.organizationAndWorkspaceAdminAccess",
            defaultMessage:
              "The workspace\u2019s organization will own your profile. Active global admins and workspace admins and owners without view-only seats become profile admins. We\u2019ll email new admins.",
          })),
          (ef[49] = ee))
        : (ee = ef[49])
      let tc = ee
      ef[50] === Symbol.for("react.memo_cache_sentinel")
        ? ((et = (0, s.jsx)(f.A, { id: "businessProfiles.workspaceLink.connect", defaultMessage: "Connect" })),
          (ef[50] = et))
        : (et = ef[50])
      let tu = et,
        tf = null
      if (eV) {
        let e, t, i
        ;(ef[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(f.A, {
              id: "businessProfiles.workspaceTransfer.adAccountRoleByOrganization",
              defaultMessage:
                "Your ad account keeps sharing your Business Agent. It stays primary in the same organization and becomes secondary in another.",
            })),
            (ef[51] = e))
          : (e = ef[51]),
          (tc = e),
          ef[52] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(f.A, { id: "businessProfiles.workspaceTransfer.continue", defaultMessage: "Continue" })),
              (ef[52] = t))
            : (t = ef[52]),
          (tu = t),
          ef[53] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceTransfer.confirmLinkByOrganization",
                defaultMessage:
                  "Eligible admins and owners get admin access. If the ad account and workspace belong to different organizations, the workspace\u2019s organization takes ownership. Others may lose access. You can\u2019t undo the transfer in Business Hub.",
              })),
              (ef[53] = i))
            : (i = ef[53]))
        let n = i
        if (eH) {
          let e, t, i, n
          ;(ef[54] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceTransfer.linkWorkspaceTitle",
                defaultMessage: "Link a workspace?",
              })),
              (ef[54] = e))
            : (e = ef[54]),
            (td = e),
            ef[55] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(f.A, {
                  id: "businessProfiles.workspaceTransfer.linkWorkspaceDescription",
                  defaultMessage: "Give eligible workspace admins and owners access to this profile.",
                })),
                (ef[55] = t))
              : (t = ef[55]),
            (tc = t),
            (tu = tl),
            ef[56] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, s.jsx)(f.A, { id: "businessProfiles.workspaceTransfer.cancel", defaultMessage: "Cancel" })),
                (ef[56] = i))
              : (i = ef[56]),
            ef[57] !== eP
              ? ((n = (0, s.jsx)(h.$, {
                  className: "w-full",
                  type: "button",
                  color: "outlineGhost",
                  size: "promotionalAction",
                  onClick: eP,
                  children: i,
                })),
                (ef[57] = eP),
                (ef[58] = n))
              : (n = ef[58]),
            (tf = n))
        } else if (eY) {
          let e
          ;(ef[59] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceTransfer.linkConfirmationTitle",
                defaultMessage: "Link this workspace?",
              })),
              (ef[59] = e))
            : (e = ef[59]),
            (td = e),
            (tc = n),
            (tu = (0, s.jsx)("span", {
              className: "min-w-0 wrap-anywhere whitespace-normal",
              children: (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceTransfer.confirmWorkspaceLink",
                defaultMessage: "Link to {workspaceName}",
                values: { workspaceName: e5?.name ?? (0, s.jsx)(T.W, {}) },
              }),
            })))
        } else if (null != eQ) {
          let e
          ;((tc = n),
            ef[60] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(f.A, {
                  id: "businessProfiles.workspaceTransfer.resumeLinkTitle",
                  defaultMessage: "Finish linking your profile",
                })),
                (ef[60] = e))
              : (e = ef[60]),
            (td = e),
            (tu = to))
        }
      } else if (null != e2) {
        let e, t
        ;(ef[61] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(f.A, {
              id: "businessProfiles.workspaceLink.resumeTitle",
              defaultMessage: "Finish linking your profile",
            })),
            (ef[61] = e))
          : (e = ef[61]),
          (td = e))
        let i = null != eb
        ;(ef[62] !== i ? ((t = (0, s.jsx)(R, { background: i })), (ef[62] = i), (ef[63] = t)) : (t = ef[63]),
          (tc = t),
          (tu = to))
      }
      let tp = !e8 || (eB && e6?.transfer != null) || e6?.link?.initiatorAccessAcknowledged === !0,
        tm = g.lG,
        th = !tp
      ;(ef[64] !== tp || ef[65] !== e4 || ef[66] !== eP || ef[67] !== ej || ef[68] !== eq
        ? ((ei = (e) => {
            if (!e && tp) {
              if (null != eq && null != ej) return void e4(eq)
              eP()
            }
          }),
          (ef[64] = tp),
          (ef[65] = e4),
          (ef[66] = eP),
          (ef[67] = ej),
          (ef[68] = eq),
          (ef[69] = ei))
        : (ei = ef[69]),
        ef[70] !== eI
          ? ((es = {
              onCloseAutoFocus: (e) => {
                ;(e.preventDefault(), eI())
              },
            }),
            (ef[70] = eI),
            (ef[71] = es))
          : (es = ef[71]))
      let tg = _.R4,
        t_ = (e) => {
          if ((e.preventDefault(), e8 || ta)) return
          if (eH) return void eO("workspace")
          if (e3 || null == e5) return
          if (eV && !eY && null == eQ) return void eO("confirm")
          if (!eV) {
            var t, i
            return void e7({
              ...(function ({
                accountId: e,
                userId: t,
                profileId: i,
                workspace: s,
                pendingLink: n,
                savedWorkspace: r,
                temporalWorkspaceLinkAvailable: a,
                workspaceHasSsoConnection: o,
                onLinkStarted: l,
              }) {
                if (null != n) {
                  let r = (0, P.aM)({ accountId: e, userId: t, profileId: i })
                  return {
                    workspace: s,
                    link: r?.intentId === n.intentId && r.workspaceId === n.workspaceId ? r : n,
                    resumeOnly: !0,
                  }
                }
                if (!a || null != r || o) return { workspace: s }
                let d = { workspaceId: s.id, intentId: crypto.randomUUID() }
                return ((0, P.f7)({ accountId: e, userId: t, profileId: i }, d), l?.(d), { workspace: s, link: d })
              })({
                accountId: ep,
                userId: em,
                profileId: eh,
                workspace: e5,
                pendingLink: eb,
                savedWorkspace: e2,
                temporalWorkspaceLinkAvailable: ey,
                workspaceHasSsoConnection:
                  ((t = e$),
                  (i = e5.id),
                  Object.entries(t?.accounts ?? {}).some(
                    ([e, { account: t, sso_connection_name: s }]) => (t.account_id ?? e) === i && !!s,
                  )),
                onLinkStarted: ex,
              }),
              confirmWorkspaceAdmins: !0,
            })
          }
          let s = null != eQ || null != eU.current,
            n = eQ ??
              eU.current ?? { workspaceId: e5.id, intentId: crypto.randomUUID(), retainExistingProfileAdmins: !1 },
            r = { userId: em, profileId: eh },
            a = (0, P.H0)(r),
            o =
              eM || (a?.temporalTransfer === !0 && a.intentId === n.intentId && a.workspaceId === n.workspaceId)
                ? { ...n, temporalTransfer: !0 }
                : n
          ;((eU.current = o),
            (0, P.m9)(r, o),
            ek?.(o),
            e7({ workspace: e5, transfer: o, confirmWorkspaceAdmins: !0, resumeOnly: s }))
        },
        tv = I.j,
        ty =
          !eV &&
          (0, s.jsxs)(s.Fragment, {
            children: [
              null == e2 && (0, s.jsx)(M.H, { state: "picker", surface: "manual" }),
              e8 && (0, s.jsx)(M.H, { state: "in_progress", surface: "manual" }),
              (e3 || null != e9) && (0, s.jsx)(M.H, { state: "error", surface: "manual" }),
            ],
          }),
        tb =
          (eY || null != eQ) &&
          (0, s.jsxs)("details", {
            className: "text-sm text-secondary",
            children: [
              (0, s.jsx)("summary", {
                className: "cursor-interaction text-center font-medium text-default",
                children: (0, s.jsx)(f.A, {
                  id: "businessProfiles.workspaceTransfer.accessDetails",
                  defaultMessage: "Who gets admin access?",
                }),
              }),
              (0, s.jsx)("p", {
                className: "mt-2",
                children: (0, s.jsx)(f.A, {
                  id: "businessProfiles.workspaceTransfer.adminGrantDetails",
                  defaultMessage:
                    "We\u2019ll grant profile admin access once to the organization\u2019s active global admins and the workspace\u2019s admins and owners, excluding view-only workspace seats. We\u2019ll email anyone newly added.",
                }),
              }),
            ],
          })
      ef[72] !== e9 || ef[73] !== e8 || ef[74] !== eB
        ? ((en =
            eB &&
            null == e9 &&
            !e8 &&
            (0, s.jsx)("p", {
              role: "status",
              className: "text-sm text-secondary",
              children: (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceTransfer.pending",
                defaultMessage: "Your transfer is in progress. Check again to finish.",
              }),
            })),
          (ef[72] = e9),
          (ef[73] = e8),
          (ef[74] = eB),
          (ef[75] = en))
        : (en = ef[75])
      let tx =
        null != e9 &&
        (0, s.jsx)("p", {
          role: "alert",
          className: "text-sm text-danger",
          children: (0, s.jsx)(f.A, {
            ...((k = e9),
            (D = eV),
            (L = null != e2),
            (B = e6?.link != null),
            (W = eG),
            k instanceof S.kv
              ? (function (e, t) {
                  if (!t && z(e)) return N.destinationRejected
                  switch (e.operation.reason) {
                    case "workspace_authentication_required":
                      return t ? N.destinationSignIn : N.linkDestinationSignIn
                    case "tenant_authentication_required":
                      return t ? N.organizationSignIn : N.linkDestinationSignIn
                    case "access_denied":
                      return t ? N.transferResumeForbidden : N.forbidden
                    case "workspace_transfer_profile_admin_capacity":
                      return N.transferAdminCapacity
                  }
                  return t || !0 !== e.operation.initiator_access_ready ? N.savedLink : N.adminEnrollmentNeedsAttention
                })(k, D)
              : k instanceof w.FetchError
                ? (function (e, { isTransfer: t, isResuming: i, isBackgroundLink: s, forbidden: n }) {
                    if (U(e)) return N.destinationRejected
                    if ((t || s) && O(e)) return t ? N.temporalPaused : N.temporalLinkPaused
                    switch (e.status) {
                      case 401:
                        return N.signIn
                      case 403:
                        return n
                      case 409:
                        if ("workspace_adoption_admin_enrollment_limit" === e.errorCode)
                          return i ? N.pendingAdminEnrollmentLimit : N.adminEnrollmentLimit
                        return i ? N.failed : N.conflict
                      case 404:
                      case 422:
                        return N.workspaceUnavailable
                      default:
                        return N.failed
                    }
                  })(k, { isTransfer: D, isResuming: L, isBackgroundLink: B, forbidden: W })
                : N.failed),
          }),
        })
      ef[76] !== e$ ||
      ef[77] !== e8 ||
      ef[78] !== ti ||
      ef[79] !== ts ||
      ef[80] !== tt ||
      ef[81] !== tr ||
      ef[82] !== tn
        ? ((er =
            null != tt &&
            (0, s.jsxs)("div", {
              className: "flex flex-col gap-2",
              children: [
                (0, s.jsx)(h.$, {
                  type: "button",
                  color: "secondary",
                  disabled: e8 || null == e$ || tn,
                  loading: ts,
                  onClick: () => ti(tt),
                  children: (0, s.jsx)(f.A, { ...N.signInToDestination }),
                }),
                tr &&
                  (0, s.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children: (0, s.jsx)(f.A, { ...N.destinationSignInFailed }),
                  }),
              ],
            })),
          (ef[76] = e$),
          (ef[77] = e8),
          (ef[78] = ti),
          (ef[79] = ts),
          (ef[80] = tt),
          (ef[81] = tr),
          (ef[82] = tn),
          (ef[83] = er))
        : (er = ef[83])
      let tw = ta || (!eH && (e3 || null == e5))
      return (
        ef[84] !== e8 || ef[85] !== tu || ef[86] !== tw
          ? ((ea = (0, s.jsx)(h.$, {
              className: "w-full",
              type: "submit",
              color: "primary",
              size: "promotionalAction",
              disabled: tw,
              loading: e8,
              children: tu,
            })),
            (ef[84] = e8),
            (ef[85] = tu),
            (ef[86] = tw),
            (ef[87] = ea))
          : (ea = ef[87]),
        ef[88] !== tf || ef[89] !== ea
          ? ((eo = (0, s.jsxs)(_.Es, { children: [tf, ea] })), (ef[88] = tf), (ef[89] = ea), (ef[90] = eo))
          : (eo = ef[90]),
        ef[91] !== e8
          ? ((el =
              e8 &&
              (0, s.jsx)("span", {
                className: "sr-only",
                role: "status",
                children: (0, s.jsx)(f.A, {
                  id: "businessProfiles.workspaceLink.linkingWorkspace",
                  defaultMessage: "Linking workspace\u2026",
                }),
              })),
            (ef[91] = e8),
            (ef[92] = el))
          : (el = ef[92]),
        ef[93] !== tv ||
        ef[94] !== tc ||
        ef[95] !== ty ||
        ef[96] !== tb ||
        ef[97] !== en ||
        ef[98] !== tx ||
        ef[99] !== er ||
        ef[100] !== eo ||
        ef[101] !== el ||
        ef[102] !== td ||
        ef[103] !== $
          ? ((ed = (0, s.jsxs)(tv, { title: td, description: tc, children: [ty, tb, $, en, tx, er, eo, el] })),
            (ef[93] = tv),
            (ef[94] = tc),
            (ef[95] = ty),
            (ef[96] = tb),
            (ef[97] = en),
            (ef[98] = tx),
            (ef[99] = er),
            (ef[100] = eo),
            (ef[101] = el),
            (ef[102] = td),
            (ef[103] = $),
            (ef[104] = ed))
          : (ed = ef[104]),
        ef[105] !== tg || ef[106] !== t_ || ef[107] !== ed
          ? ((ec = (0, s.jsx)(tg, { as: "form", variant: "chatgpt", onSubmit: t_, children: ed })),
            (ef[105] = tg),
            (ef[106] = t_),
            (ef[107] = ed),
            (ef[108] = ec))
          : (ec = ef[108]),
        ef[109] !== tm || ef[110] !== tp || ef[111] !== th || ef[112] !== ei || ef[113] !== es || ef[114] !== ec
          ? ((eu = (0, s.jsx)(tm, {
              open: !0,
              variant: "centeredText",
              size: "feature",
              showDialogClose: tp,
              shouldIgnoreClickOutside: th,
              onOpenChange: ei,
              contentProps: es,
              children: ec,
            })),
            (ef[109] = tm),
            (ef[110] = tp),
            (ef[111] = th),
            (ef[112] = ei),
            (ef[113] = es),
            (ef[114] = ec),
            (ef[115] = eu))
          : (eu = ef[115]),
        eu
      )
    }
    function q(e) {
      return e.isAdmin
    }
    function F(e, t, i, s) {
      for (let n of new Set([t, s]))
        ((0, k.xz)(e, n, i),
          e.invalidateQueries({ queryKey: ["business-profiles", n, "list"] }),
          e.invalidateQueries({ queryKey: ["business-profiles", n, i, "members"] }))
    }
    function R(e) {
      let t,
        i = (0, n.c)(2),
        { background: r } = e
      if (r) {
        let e
        return (
          i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(f.A, {
                id: "businessProfiles.workspaceLink.resumeBackgroundAccessScope",
                defaultMessage:
                  "Continue linking your profile to the workspace you selected. We\u2019ll grant Business Profile admin access to the organization\u2019s active global admins. Depending on the original request, this one-time grant may also include the selected workspace\u2019s admins and owners, except those with view-only seats.",
              })),
              (i[0] = e))
            : (e = i[0]),
          e
        )
      }
      return (
        i[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(f.A, {
              id: "businessProfiles.workspaceLink.resumeAdminAccess",
              defaultMessage:
                "We\u2019ll grant Business Profile admin access to the organization\u2019s active global admins. Depending on the original request, this one-time grant may also include the selected workspace\u2019s admins and owners, except those with view-only seats.",
            })),
            (i[1] = t))
          : (t = i[1]),
        t
      )
    }
    function O(e) {
      return w.FetchError.hasStatus(e, 409) && "workspace_transfer_temporal_disabled" === e.errorCode
    }
    function U(e) {
      return w.FetchError.hasStatus(e, 403) && "workspace_transfer_destination_rejected" === e.errorCode
    }
    function z(e) {
      return (
        U(e) ||
        (e instanceof S.kv &&
          "cancelled" === e.operation.status &&
          "conflict" === e.operation.reason &&
          !0 !== e.operation.initiator_access_ready)
      )
    }
    i.d(
      t,
      {},
      {
        O: D,
        WorkspaceTransferRecoveryAction: function (e) {
          let t,
            i,
            r,
            a,
            o = (0, n.c)(15),
            {
              accountId: l,
              userId: c,
              profileId: u,
              intent: p,
              pendingLink: m,
              temporalWorkspaceTransferAvailable: g,
              onLinked: _,
            } = e,
            [v, y] = (0, d.useState)(!1),
            [b, x] = (0, d.useState)(!1),
            w = (0, d.useRef)(null)
          return b
            ? null
            : (o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = () => y(!0)), (o[0] = t)) : (t = o[0]),
              o[1] !== m
                ? ((i = (0, s.jsx)(h.$, {
                    ref: w,
                    color: "secondary",
                    onClick: t,
                    children:
                      null != m
                        ? (0, s.jsx)(f.A, {
                            id: "businessProfiles.workspaceLink.resumeFromError",
                            defaultMessage: "Resume workspace link",
                          })
                        : (0, s.jsx)(f.A, {
                            id: "businessProfiles.workspaceTransfer.resumeFromError",
                            defaultMessage: "Resume workspace transfer",
                          }),
                  })),
                  (o[1] = m),
                  (o[2] = i))
                : (i = o[2]),
              o[3] !== l ||
              o[4] !== p ||
              o[5] !== _ ||
              o[6] !== v ||
              o[7] !== m ||
              o[8] !== u ||
              o[9] !== g ||
              o[10] !== c
                ? ((r =
                    v &&
                    (0, s.jsx)(D, {
                      accountId: l,
                      userId: c,
                      profileId: u,
                      pendingTransfer: p,
                      pendingLink: m,
                      temporalWorkspaceTransferAvailable: g,
                      onClose: () => y(!1),
                      onTransferCleared: () => {
                        ;(x(!0), _())
                      },
                      onLinkCleared: () => {
                        ;(x(!0), _())
                      },
                      onLinked: () => {
                        ;(y(!1), x(!0), _())
                      },
                      restoreFocus: () => w.current?.focus(),
                    })),
                  (o[3] = l),
                  (o[4] = p),
                  (o[5] = _),
                  (o[6] = v),
                  (o[7] = m),
                  (o[8] = u),
                  (o[9] = g),
                  (o[10] = c),
                  (o[11] = r))
                : (r = o[11]),
              o[12] !== i || o[13] !== r
                ? ((a = (0, s.jsxs)(s.Fragment, { children: [i, r] })), (o[12] = i), (o[13] = r), (o[14] = a))
                : (a = o[14]),
              a)
        },
      },
    )
  },
  g5Mm(e, t, i) {
    var s = i("zoXj"),
      n = i("kjzf"),
      r = i("Wuyk"),
      a = i("eShZ"),
      o = i("DcBU"),
      l = i("bOSa"),
      d = i("XpF1"),
      c = i("KQ1R"),
      u = i("Uvab"),
      f = i("W7Gu"),
      p = i("y4HA")
    function m(e, t, i, n, p, h, g, _ = !1) {
      let v = (0, d.M6)(t, i),
        y = ["business-profiles", t, i, "manager"],
        b = (e, t = null) => [...v, e, t, h?.key ?? null],
        x = b("complete"),
        w = p ?? null,
        j = b(n, w),
        k = _ ? [...j, "shopify-products-presence"] : j,
        A = ["business-profiles", t, i, "business-verification"],
        P = "section" === n && "photos" === p ? 6e5 : 1 / 0,
        S = _ ? 3e5 : P,
        I = (e) => {
          if ("dashboard" !== n || _) return
          let t = e.state.data
          return t?.places_publication_paused === !0
            ? 0
            : t?.places_publication_paused == null &&
                t?.profile.can_manage &&
                "local_business" === t.profile.business_type &&
                "public" === t.profile.scope
              ? 3e5
              : void 0
        },
        M = { queryKey: v, predicate: (e) => e.queryKey[4] !== n || e.queryKey[5] !== w || e.queryKey[7] !== k[7] }
      return (0, s.j)({
        queryKey: k,
        placeholderData: _
          ? () => {
              let t = e.getQueryData(j) ?? e.getQueryData(x)
              return null == t ? void 0 : { ...t, shopify_products_connection_present: void 0 }
            }
          : void 0,
        initialData: () => (_ || "agent-setup" === n || null == e.getQueryData(x) ? void 0 : e.getQueryData(y)),
        initialDataUpdatedAt: () => e.getQueryState(x)?.dataUpdatedAt,
        queryFn: async ({ signal: s }) => {
          let r = null == h || h.initialized ? e.getQueryData(y) : void 0,
            f = await (0, c.v)(
              i,
              {
                mode: "owner",
                accountId: t,
                userId: h?.userId ?? void 0,
                query:
                  "agent-setup" === n
                    ? { projection: "complete", include_brand_color: !0, include_pending_creation: !0 }
                    : {
                        projection: n,
                        section: p,
                        include_pending_creation: !0,
                        include_shopify_products_presence: _ || void 0,
                      },
              },
              s,
            ).catch((n) => {
              s.throwIfAborted()
              let r = (0, l.qd)() ? (0, o.ID)(n, i) : null
              throw (
                (null != r || (n instanceof a.FetchError && [401, 403, 404, 426].includes(n.status))) &&
                  (e.cancelQueries(M),
                  e.removeQueries(M),
                  (0, d.It)(e, t, i),
                  e.removeQueries({ queryKey: x, exact: !0 }),
                  e.cancelQueries({ queryKey: A }),
                  e.invalidateQueries({ queryKey: A, refetchType: "none" }),
                  null == r &&
                    (e.setQueryData(["business-profiles", t, i, "accepted-fields"], {}),
                    e.setQueryData(["business-profiles", t, i, "verification-drafts"], {})),
                  e.setQueryData(y, (e) =>
                    null == e
                      ? e
                      : { ...e, profile: { ...e.profile, can_manage: !1, creation_status: null }, fields: [] },
                  )),
                null != r && g?.(r),
                n
              )
            })
          s.throwIfAborted()
          let m = null == f.projection || "complete" === f.projection
          if (
            f.profile.business_profile_id !== i ||
            (!m && f.projection !== n) ||
            ("section" === f.projection && f.section !== p)
          )
            throw Error("Business profile response does not match the requested profile section")
          if (f.profile.access_revoked) {
            let s = {
              queryKey: ["business-profiles", t],
              predicate: (e) =>
                "list" === e.queryKey[2] ||
                "landing-details" === e.queryKey[2] ||
                "product-feeds" === e.queryKey[2] ||
                (e.queryKey[3] === i && "agent-insights" === e.queryKey[4]) ||
                (e.queryKey[2] === i &&
                  !["manager", "read-session", "accepted-fields", "settled-flows", "verification-drafts"].includes(
                    String(e.queryKey[3]),
                  ) &&
                  ("manager-read" !== e.queryKey[3] ||
                    e.queryKey[4] !== n ||
                    e.queryKey[5] !== w ||
                    e.queryKey[6] !== (h?.key ?? null) ||
                    e.queryKey[7] !== k[7])),
            }
            for (let n of (e.cancelQueries(s),
            e.removeQueries(s),
            ["accepted-fields", "settled-flows", "verification-drafts"]))
              e.setQueryData(["business-profiles", t, i, n], {})
            return (e.setQueryData(y, f), f)
          }
          let v = null != e.getQueryData(x) || null != e.getQueryData(b("agent-setup"))
          if (
            ((f.profile.can_manage &&
              (null == r ||
                (r.profile.can_manage &&
                  r.capabilities.requires_business_verification === f.capabilities.requires_business_verification))) ||
              (e.cancelQueries({ queryKey: A }), e.invalidateQueries({ queryKey: A, refetchType: "none" })),
            m || e.removeQueries({ queryKey: x, exact: !0 }),
            (f.profile.can_manage && e.getQueryData(y)?.profile.can_manage !== !1) ||
              (e.cancelQueries(M),
              e.removeQueries(M),
              f.profile.can_manage || (0, d.It)(e, t, i),
              e.removeQueries({ queryKey: x, exact: !0 })),
            null != h && !h.initialized)
          ) {
            for (let s of ((h.initialized = !0),
            e.setQueryData(["business-profiles", t, i, "read-session"], h),
            ["accepted-fields", "settled-flows", "verification-drafts"]))
              e.setQueryData(["business-profiles", t, i, s], {})
            e.setQueryData(y, { ...f, fields: [] })
          }
          if ("preview" !== n || m || !f.profile.can_manage) {
            let s = e.getQueryData(y),
              a = null != r && null != s && s !== r,
              o = a
                ? f.capabilities.editable_sections.filter((e) => s.capabilities.editable_sections.includes(e))
                : f.capabilities.editable_sections,
              l = (e) => (e.can_edit && !o.includes(e.section) ? { ...e, can_edit: !1 } : e),
              c = m ? f : (s ?? f),
              g = (0, u.xU)(e, t, i, r, {
                ...f,
                profile:
                  a && !1 === s.profile.can_manage_members ? { ...f.profile, can_manage_members: !1 } : f.profile,
                capabilities: { ...f.capabilities, editable_sections: o },
                fields: f.fields.map(l),
                category_options: "about" === p ? f.category_options : (c.category_options ?? f.category_options),
                timezone: "hours" === p ? f.timezone : (c.timezone ?? f.timezone),
                policy_currency:
                  "delivery" === p || "returns" === p ? f.policy_currency : (c.policy_currency ?? f.policy_currency),
              }),
              w = g.fields.map((t) => {
                let i = b("section", t.section),
                  r = v || null != e.getQueryData(i),
                  a = s?.fields.find((e) => e.field_key === t.field_key)
                if (m || "dashboard" !== n || !r || null == a) return t
                let o = f.fields.find((e) => e.field_key === t.field_key),
                  l = "phone" === t.field_key || "email" === t.field_key
                return (
                  null != o &&
                    (o.revision !== a.revision ||
                      (l && o.preview_value !== a.preview_value) ||
                      o.can_edit !== a.can_edit ||
                      o.pending_revision_id !== a.pending_revision_id ||
                      o.latest_failure?.event_id !== a.latest_failure?.event_id) &&
                    e.invalidateQueries({ queryKey: i, exact: !0, refetchType: "none" }),
                  f.profile.can_manage
                    ? { ...a, can_edit: a.can_edit && t.can_edit, preview_value: l ? t.preview_value : a.preview_value }
                    : t
                )
              }),
              k =
                m || !f.profile.can_manage
                  ? w
                  : [...(s?.fields.filter((e) => !w.some((t) => t.field_key === e.field_key)) ?? []), ...w],
              A = {
                ...g,
                ...("section" === f.projection && null != s && f.profile.can_manage
                  ? {
                      workspace_adoption: s.workspace_adoption,
                      capabilities: {
                        ...s.capabilities,
                        editable_sections: g.capabilities.editable_sections,
                        requires_business_verification: g.capabilities.requires_business_verification,
                        can_manage_ad_accounts: g.capabilities.can_manage_ad_accounts,
                      },
                    }
                  : {}),
                fields: k.map(l),
              }
            if ((e.setQueryData(y, A), "dashboard" === n)) {
              let t = b("preview"),
                i = e.getQueryState(t)
              i?.data != null &&
                (e.setQueryData(
                  t,
                  {
                    ...i.data,
                    fields: i.data.fields.map((e) => {
                      let t = g.fields.find(
                        (t) => ("phone" === t.field_key || "email" === t.field_key) && t.field_key === e.field_key,
                      )
                      return null == t ? e : { ...e, preview_value: t.preview_value }
                    }),
                  },
                  { updatedAt: i.dataUpdatedAt },
                ),
                i.isInvalidated && e.invalidateQueries({ queryKey: t, exact: !0, refetchType: "none" }))
            }
            ;((0, d.pS)(e, t, A.profile, h?.userId),
              m && e.setQueryData(x, A),
              _ &&
                f.profile.can_manage &&
                null == e.getQueryData(j) &&
                e.setQueryData(j, { ...f, shopify_products_connection_present: void 0 }))
          }
          return f
        },
        ...f.I,
        staleTime: (e) => I(e) ?? S,
        refetchOnWindowFocus: (e) => null != I(e),
        gcTime: 1 / 0,
        retry: r.kh,
      })
    }
    function h(e, t, i, s, n) {
      return m(e, t, i, "agent-setup" === s ? "agent-setup" : "section", "agent-setup" === s ? void 0 : s, n)
    }
    i.d(
      t,
      {},
      {
        Cc: function (e, t, i) {
          return (0, s.j)({
            queryKey: ["business-profiles", e, t, "logo-save", i],
            queryFn: n.hT,
            initialData: null,
            staleTime: 1 / 0,
            gcTime: 0,
          })
        },
        cu: async function (e, t, i, s, n, { conflictedField: r, retry: a } = {}) {
          null != r &&
            e.setQueryData(["business-profiles", t, i, "accepted-fields"], (e) => {
              let t = { ...e }
              return (delete t[r], t)
            })
          let o = h(e, t, i, s, n)
          return (
            await e.cancelQueries({ queryKey: o.queryKey, exact: !0 }),
            await e.fetchQuery({ ...o, staleTime: 0, ...(!1 === a ? { retry: a } : {}) }),
            e.getQueryData(["business-profiles", t, i, "manager"])
          )
        },
        fQ: function (e, t, i, s) {
          return (
            !!i &&
            !!e?.profile.can_manage &&
            !!e.fields.some((e) => {
              if (
                (s?.section != null && e.section !== s.section) ||
                (s?.flowId != null && e.verification_flow_id !== s.flowId)
              )
                return !1
              let i = t?.fields.find((t) => t.field_key === e.field_key) ?? e
              return (
                null == (0, p.Gi)(i) &&
                !(0, p.Em)(i) &&
                (null != i.pending_revision_id ||
                  (void 0 === i.pending_revision_id &&
                    null != i.current_revision &&
                    i.current_revision.id !== i.approved_revision?.id &&
                    null == i.latest_failure))
              )
            }) &&
            2e3
          )
        },
        xs: m,
        z7: h,
      },
    )
  },
  tVSU(e, t, i) {
    i.d(t, { n: () => U })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("V6y6"),
      a = i("Qj3r"),
      o = i("kjzf"),
      l = i("fo2r"),
      d = i("meUz"),
      c = i("AApV"),
      u = i("Uokk"),
      f = i("To5n"),
      p = i("RU3e"),
      m = i("h6fL"),
      h = i("GECF"),
      g = i("Kwur"),
      _ = i("MM0V"),
      v = i("Bbed"),
      y = i("OWtl"),
      b = i("tSEg"),
      x = i("eShZ"),
      w = i("i4z1"),
      j = i("kvmP"),
      k = i("viaZ"),
      A = i("C7pe")
    ;(i("OMIV"), i("etIn"))
    var P = i("Oklx"),
      S = i("vjY3")
    let I = (0, v._)(
      () =>
        Promise.all([
          i.e(673131),
          i.e(621070),
          i.e(587936),
          i.e(210706),
          i.e(318917),
          i.e(357381),
          i.e(627363),
          i.e(873725),
          i.e(962824),
          i.e(297898),
          i.e(201283),
          i.e(517752),
          i.e(52939),
          i.e(324890),
        ])
          .then(() => i("sZYA"))
          .then((e) => e.BusinessProfileManagerView),
      {
        fallback: (0, s.jsx)(P.v4, { variant: "dashboard" }),
        errorFallback: (0, s.jsx)(S.iM, { error: null, onRetry: () => window.location.reload() }),
      },
    )
    ;(i("g2zx"), i("Fo5J"), i("l4He"), i("qHOU"))
    var M = i("nBtg"),
      C = i("XpF1"),
      T = i("g5Mm"),
      E = i("oXx6"),
      N = i("rxm1"),
      D = i("y4HA"),
      q = i("hZoE"),
      F = i("OwXb")
    let R = (0, v._)(() =>
        Promise.resolve()
          .then(() => i("tIVW"))
          .then((e) => e.WorkspaceTransferRecoveryAction),
      ),
      O = (0, v._)(
        () =>
          i
            .e(184162)
            .then(() => i("lc7p"))
            .then((e) => e.BusinessProfileWorkspaceAdoptionRecovery),
        { fallback: null },
      )
    function U(e) {
      let t,
        i,
        u,
        _,
        v,
        M,
        U,
        L,
        G,
        K,
        Q,
        V,
        H,
        Y,
        $,
        J,
        Z,
        X,
        ee,
        et,
        ei,
        es,
        en,
        er,
        ea,
        eo,
        el,
        ed,
        ec,
        eu,
        ef,
        ep,
        em,
        eh,
        eg,
        e_,
        ev,
        ey,
        eb,
        ex,
        ew,
        ej,
        ek,
        eA,
        eP,
        eS,
        eI,
        eM = (0, n.c)(257),
        { accountId: eC, profileId: eT, pendingSection: eE, children: eN, fallbackAction: eD } = e,
        eq = (0, l.gh)(y.u),
        eF = (0, l.gh)(b.GD)
      ;(0, f.Zp)()
      let { accountId: eR, userId: eO, email: eU } = (0, m.As)(),
        ez = null == eN,
        [eL, eB] = (0, c.useState)(null),
        [eW, eG] = (0, c.useState)(!1)
      ;((0, c.useRef)(null),
        eM[0] !== ez
          ? ((t = () => {
              ez && I.prefetch()
            }),
            (i = [ez]),
            (eM[0] = ez),
            (eM[1] = t),
            (eM[2] = i))
          : ((t = eM[1]), (i = eM[2])),
        (0, c.useEffect)(t, i))
      let eK = (0, f.RQ)("/business-hub/:profileId/insights"),
        eQ = (0, f.RQ)("/business-hub/:profileId/products"),
        [eV] = (0, f.ok)(),
        eH = (0, r.jE)(),
        eY = (0, l.Ul)(p.$O)
      eM[3] !== eO
        ? ((u = () => ({ key: crypto.randomUUID(), initialized: !1, userId: eO })), (eM[3] = eO), (eM[4] = u))
        : (u = eM[4])
      let [e$] = (0, c.useState)(u)
      eM[5] !== eC || eM[6] !== eT
        ? ((_ = ["business-profiles", eC, eT, "manager"]), (eM[5] = eC), (eM[6] = eT), (eM[7] = _))
        : (_ = eM[7])
      let eJ = _
      eM[8] !== eC || eM[9] !== eT || eM[10] !== e$
        ? ((v = (0, A.d)(eC, eT, e$)), (eM[8] = eC), (eM[9] = eT), (eM[10] = e$), (eM[11] = v))
        : (v = eM[11])
      let eZ = v
      ;(eM[12] !== eZ
        ? ((M = { ...eZ, staleTime: eZ.staleTime, enabled: !1 }), (eM[12] = eZ), (eM[13] = M))
        : (M = eM[13]),
        (0, a.I)(M),
        eM[14] !== eC || eM[15] !== eT
          ? ((U = {
              queryKey: ["business-profiles", eC, eT, "read-session"],
              queryFn: o.hT,
              staleTime: 1 / 0,
              gcTime: 0,
            }),
            (eM[14] = eC),
            (eM[15] = eT),
            (eM[16] = U))
          : (U = eM[16]),
        (0, a.I)(U),
        eM[17] !== eC || eM[18] !== eT || eM[19] !== eO
          ? ((L = (0, T.Cc)(eC, eT, eO)), (eM[17] = eC), (eM[18] = eT), (eM[19] = eO), (eM[20] = L))
          : (L = eM[20]),
        (0, a.I)(L),
        eM[21] !== eC || eM[22] !== eT
          ? ((G = ["business-profiles", eC, eT, "accepted-fields"]), (eM[21] = eC), (eM[22] = eT), (eM[23] = G))
          : (G = eM[23]),
        eM[24] === Symbol.for("react.memo_cache_sentinel") ? ((K = {}), (eM[24] = K)) : (K = eM[24]),
        eM[25] !== G
          ? ((Q = { queryKey: G, queryFn: o.hT, initialData: K, staleTime: 1 / 0, gcTime: 0 }),
            (eM[25] = G),
            (eM[26] = Q))
          : (Q = eM[26]),
        (0, a.I)(Q),
        eM[27] !== eC || eM[28] !== eT
          ? ((V = ["business-profiles", eC, eT, "settled-flows"]), (eM[27] = eC), (eM[28] = eT), (eM[29] = V))
          : (V = eM[29]),
        eM[30] === Symbol.for("react.memo_cache_sentinel") ? ((H = {}), (eM[30] = H)) : (H = eM[30]),
        eM[31] !== V
          ? ((Y = { queryKey: V, queryFn: o.hT, initialData: H, staleTime: 1 / 0, gcTime: 0 }),
            (eM[31] = V),
            (eM[32] = Y))
          : (Y = eM[32]),
        (0, a.I)(Y),
        eM[33] !== eC || eM[34] !== eT
          ? (($ = ["business-profiles", eC, eT, "verification-drafts"]), (eM[33] = eC), (eM[34] = eT), (eM[35] = $))
          : ($ = eM[35]),
        eM[36] === Symbol.for("react.memo_cache_sentinel") ? ((J = {}), (eM[36] = J)) : (J = eM[36]),
        eM[37] !== $
          ? ((Z = { queryKey: $, queryFn: o.hT, initialData: J, staleTime: 1 / 0, gcTime: 0 }),
            (eM[37] = $),
            (eM[38] = Z))
          : (Z = eM[38]),
        (0, a.I)(Z))
      let eX = (0, f.RQ)("/business-hub/:profileId/edit/:section")?.params.section
      eM[39] !== eX ? ((X = (e) => e === eX), (eM[39] = eX), (eM[40] = X)) : (X = eM[40])
      let e0 = w._I.find(X),
        e1 = (0, f.RQ)("/business-hub/:profileId/agent"),
        e2 = (0, f.RQ)("/business-hub/:profileId/verification/:flowId")
      eM[41] !== eJ
        ? ((ee = { queryKey: eJ, queryFn: o.hT, staleTime: 1 / 0, gcTime: 0 }), (eM[41] = eJ), (eM[42] = ee))
        : (ee = eM[42])
      let { data: e5 } = (0, a.I)(ee),
        e3 = null == e0 ? "profile_overview" : "profile_edit"
      eM[43] !== eC || eM[44] !== ez || eM[45] !== eT || eM[46] !== eF || eM[47] !== eq || eM[48] !== eO
        ? ((et = ez && null != eO ? (e) => (0, k.Hg)(eq, eF, eT, { accountId: eC, userId: eO }, e) : void 0),
          (eM[43] = eC),
          (eM[44] = ez),
          (eM[45] = eT),
          (eM[46] = eF),
          (eM[47] = eq),
          (eM[48] = eO),
          (eM[49] = et))
        : (et = eM[49])
      let e4 = (0, h.W3)(
        eq,
        null != e0 || null != eK ? e3 : null,
        (0, T.xs)(eH, eC, eT, null == e0 ? "dashboard" : "section", e0, e$, et, ez && null != eQ),
      )
      ;(eM[50] !== eH || eM[51] !== eJ || eM[52] !== e0 || eM[53] !== e2 || eM[54] !== eY
        ? ((ei = (e) =>
            (0, T.fQ)(e.state.data, eH.getQueryData(eJ), !0 === eY && (null != e0 || null != e2), {
              section: e0,
              flowId: e2?.params.flowId,
            })),
          (eM[50] = eH),
          (eM[51] = eJ),
          (eM[52] = e0),
          (eM[53] = e2),
          (eM[54] = eY),
          (eM[55] = ei))
        : (ei = eM[55]),
        eM[56] !== e4 || eM[57] !== ei
          ? ((es = { ...e4, staleTime: e4.staleTime, refetchInterval: ei }),
            (eM[56] = e4),
            (eM[57] = ei),
            (eM[58] = es))
          : (es = eM[58]))
      let { data: e7, error: e6, isError: e8, refetch: e9 } = (0, a.I)(es)
      ;(eM[59] !== e5 || eM[60] !== e0
        ? ((en = "photos" === e0 && e5?.profile.can_manage === !0 && !e5.profile.access_revoked && e5.fields.some(z)),
          (eM[59] = e5),
          (eM[60] = e0),
          (eM[61] = en))
        : (en = eM[61]),
        eM[62] !== e4 || eM[63] !== en
          ? ((er = { ...e4, enabled: en, staleTime: 0, refetchOnWindowFocus: !0, refetchOnReconnect: !0 }),
            (eM[62] = e4),
            (eM[63] = en),
            (eM[64] = er))
          : (er = eM[64]),
        (0, a.I)(er),
        eM[65] !== eC || eM[66] !== eT || eM[67] !== eO
          ? ((ea = { accountId: eC, profileId: eT, userId: eO }),
            (eM[65] = eC),
            (eM[66] = eT),
            (eM[67] = eO),
            (eM[68] = ea))
          : (ea = eM[68]),
        eM[69] !== e5 || eM[70] !== eU || eM[71] !== e8 || eM[72] !== ez || eM[73] !== eK || eM[74] !== eO
          ? ((eo =
              ez &&
              null != eK &&
              null != eO &&
              !e8 &&
              (null == e5 ||
                (!0 === e5.capabilities.can_manage_ad_accounts &&
                  !e5.profile.access_revoked &&
                  !(0, N.o)(e5.profile) &&
                  (0, j.Rb)(e5.profile, eU)))),
            (eM[69] = e5),
            (eM[70] = eU),
            (eM[71] = e8),
            (eM[72] = ez),
            (eM[73] = eK),
            (eM[74] = eO),
            (eM[75] = eo))
          : (eo = eM[75]),
        eM[76] !== eo ? ((el = { enabled: eo }), (eM[76] = eo), (eM[77] = el)) : (el = eM[77]))
      let { data: te, isSuccess: tt } = (0, l._U)(j.Zp, ea, el)
      if (
        (eM[78] !== eC || eM[79] !== eT || eM[80] !== eH || eM[81] !== e$.key || eM[82] !== e$.userId
          ? ((ed = () => () => {
              let e = (0, C.M6)(eC, eT)
              ;(eH.cancelQueries({ queryKey: e, predicate: (e) => e.queryKey[6] === e$.key }),
                eH.removeQueries({ queryKey: e, predicate: (e) => e.queryKey[6] === e$.key }),
                eH.removeQueries({
                  queryKey: ["business-profiles", eC, e$.userId, eT, "agent-insights", "snapshot"],
                  exact: !0,
                }))
            }),
            (eM[78] = eC),
            (eM[79] = eT),
            (eM[80] = eH),
            (eM[81] = e$.key),
            (eM[82] = e$.userId),
            (eM[83] = ed))
          : (ed = eM[83]),
        eM[84] !== eC || eM[85] !== eT || eM[86] !== eH || eM[87] !== e$
          ? ((ec = [eC, eT, eH, e$]), (eM[84] = eC), (eM[85] = eT), (eM[86] = eH), (eM[87] = e$), (eM[88] = ec))
          : (ec = eM[88]),
        (0, c.useEffect)(ed, ec),
        eM[89] !== eC ||
          eM[90] !== e1 ||
          eM[91] !== e5 ||
          eM[92] !== eN ||
          eM[93] !== eT ||
          eM[94] !== eH ||
          eM[95] !== e7 ||
          eM[96] !== e$.initialized ||
          eM[97] !== e0 ||
          eM[98] !== e2)
      ) {
        let e,
          t = eH.getQueryData(["business-profiles", eC, eT, "accepted-fields"]),
          i = e7?.profile,
          s = e5?.profile
        ;(eM[101] !== i || eM[102] !== s
          ? ((e = [i, s].every(N.o)), (eM[101] = i), (eM[102] = s), (eM[103] = e))
          : (e = eM[103]),
          (ef = e),
          null == e7
            ? (null != e0 || null != e2) && e$.initialized && (eu = e5)
            : (eu = ef
                ? e7
                : null != e0 || null != e1 || null != e2 || null != eN
                  ? e5
                  : {
                      ...e7,
                      profile: e5?.profile ?? e7.profile,
                      capabilities: e5?.capabilities ?? e7.capabilities,
                      workspace_adoption: null == e5 ? e7.workspace_adoption : e5.workspace_adoption,
                      fields: e7.fields.map((e) => t?.[e.field_key] ?? e),
                    }),
          (eM[89] = eC),
          (eM[90] = e1),
          (eM[91] = e5),
          (eM[92] = eN),
          (eM[93] = eT),
          (eM[94] = eH),
          (eM[95] = e7),
          (eM[96] = e$.initialized),
          (eM[97] = e0),
          (eM[98] = e2),
          (eM[99] = eu),
          (eM[100] = ef))
      } else ((eu = eM[99]), (ef = eM[100]))
      eM[104] !== e6 ? ((ep = x.FetchError.hasStatus(e6, 403, 404)), (eM[104] = e6), (eM[105] = ep)) : (ep = eM[105])
      let ti = ep || eu?.profile.can_manage === !1,
        ts
      eM[106] !== ti || eM[107] !== eT || eM[108] !== ts
        ? ((em = null != ts && ti ? (0, q.H0)({ userId: ts, profileId: eT }) : void 0),
          (eM[106] = ti),
          (eM[107] = eT),
          (eM[108] = ts),
          (eM[109] = em))
        : (em = eM[109])
      let tn = em
      eM[110] !== eC || eM[111] !== ti || eM[112] !== eT || eM[113] !== ts
        ? ((eh = null != ts && ti ? (0, q.aM)({ accountId: eC, userId: ts, profileId: eT }) : void 0),
          (eM[110] = eC),
          (eM[111] = ti),
          (eM[112] = eT),
          (eM[113] = ts),
          (eM[114] = eh))
        : (eh = eM[114])
      let tr = eh,
        ta = ti && null != ts
      ;(eM[115] !== eC || eM[116] !== eT || eM[117] !== e$.key || eM[118] !== ts
        ? ((eg = ["business-profiles", eC, ts, eT, "workspace-transfer-recovery", e$.key]),
          (eM[115] = eC),
          (eM[116] = eT),
          (eM[117] = e$.key),
          (eM[118] = ts),
          (eM[119] = eg))
        : (eg = eM[119]),
        eM[120] !== eC || eM[121] !== ta || eM[122] !== eT || eM[123] !== ts
          ? ((e_ = ta
              ? (e) => {
                  let { signal: t } = e
                  return g.Request.safeGet(
                    "/chat/frontend/v1/business-profiles/{business_profile_id}/workspace-transfer-recovery",
                    {
                      parameters: { path: { business_profile_id: eT } },
                      additionalHeaders: { "ChatGPT-Account-ID": eC, [d.zBc]: eC, "x-openai-use-sheep": "1" },
                      expectedIdentity: { accountId: eC, userId: ts },
                      signal: t,
                      expectedErrorStatuses: [403, 404],
                      retry: "never",
                    },
                  )
                }
              : o.hT),
            (eM[120] = eC),
            (eM[121] = ta),
            (eM[122] = eT),
            (eM[123] = ts),
            (eM[124] = e_))
          : (e_ = eM[124]),
        eM[125] !== eg || eM[126] !== e_
          ? ((ev = { queryKey: eg, queryFn: e_, staleTime: 0, retry: !1, gcTime: 0 }),
            (eM[125] = eg),
            (eM[126] = e_),
            (eM[127] = ev))
          : (ev = eM[127]))
      let { data: to, isPending: tl } = (0, a.I)(ev)
      eM[128] !== ta || eM[129] !== tn || eM[130] !== to
        ? ((ey =
            tn ??
            (ta && to?.workspace_id && to.intent_id
              ? { workspaceId: to.workspace_id, intentId: to.intent_id }
              : void 0)),
          (eM[128] = ta),
          (eM[129] = tn),
          (eM[130] = to),
          (eM[131] = ey))
        : (ey = eM[131])
      let td = ey,
        tc =
          null != td && to?.workspace_id === td.workspaceId && to?.intent_id === td.intentId
            ? to?.temporal_transfer_available === !0
            : tn?.temporalTransfer === !0,
        tu = null
      if (null == td || null == eO || (ta && tl)) {
        if (null != tr && null != eO) {
          let e, t
          ;(eM[141] !== e9 ? ((e = () => void e9()), (eM[141] = e9), (eM[142] = e)) : (e = eM[142]),
            eM[143] !== eC || eM[144] !== tr || eM[145] !== eT || eM[146] !== e || eM[147] !== eO
              ? ((t = (0, s.jsx)(R, { accountId: eC, profileId: eT, userId: eO, pendingLink: tr, onLinked: e })),
                (eM[143] = eC),
                (eM[144] = tr),
                (eM[145] = eT),
                (eM[146] = e),
                (eM[147] = eO),
                (eM[148] = t))
              : (t = eM[148]),
            (tu = t))
        }
      } else {
        let e, t
        ;(eM[132] !== e9 ? ((e = () => void e9()), (eM[132] = e9), (eM[133] = e)) : (e = eM[133]),
          eM[134] !== eC || eM[135] !== eT || eM[136] !== td || eM[137] !== e || eM[138] !== tc || eM[139] !== eO
            ? ((t = (0, s.jsx)(R, {
                accountId: eC,
                profileId: eT,
                userId: eO,
                intent: td,
                temporalWorkspaceTransferAvailable: tc,
                onLinked: e,
              })),
              (eM[134] = eC),
              (eM[135] = eT),
              (eM[136] = td),
              (eM[137] = e),
              (eM[138] = tc),
              (eM[139] = eO),
              (eM[140] = t))
            : (t = eM[140]),
          (tu = t))
      }
      if (e8 && (null == eu || x.FetchError.hasStatus(e6, 401, 403, 404, 426))) {
        let e, t, i
        return (
          eM[149] !== e9 ? ((e = () => void e9()), (eM[149] = e9), (eM[150] = e)) : (e = eM[150]),
          eM[151] !== e6 || eM[152] !== tu || eM[153] !== e
            ? ((t = (0, s.jsx)(S.iM, { error: e6, onRetry: e, additionalAction: tu })),
              (eM[151] = e6),
              (eM[152] = tu),
              (eM[153] = e),
              (eM[154] = t))
            : (t = eM[154]),
          eM[155] !== eD || eM[156] !== t
            ? ((i = (0, s.jsxs)(s.Fragment, { children: [eD, t] })), (eM[155] = eD), (eM[156] = t), (eM[157] = i))
            : (i = eM[157]),
          i
        )
      }
      eM[179] !== eC ||
      eM[180] !== e5 ||
      eM[181] !== ez ||
      eM[182] !== eV ||
      eM[183] !== eQ ||
      eM[184] !== eT ||
      eM[185] !== eO
        ? ((eb =
            !ez ||
            null == eQ ||
            eV.has("feed") ||
            null == eO ||
            e5?.profile.can_manage === !1 ||
            e5?.profile.access_revoked ||
            (0, N.o)(e5?.profile)
              ? null
              : (0, s.jsx)(E.Mn, { accountId: eC, userId: eO, profileId: eT, cursor: eV.get("cursor") })),
          (eM[179] = eC),
          (eM[180] = e5),
          (eM[181] = ez),
          (eM[182] = eV),
          (eM[183] = eQ),
          (eM[184] = eT),
          (eM[185] = eO),
          (eM[186] = eb))
        : (eb = eM[186])
      let tf = eb
      if (null == eu) {
        let e, t
        return (
          eM[187] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(P.v4, { variant: "dashboard" })), (eM[187] = e))
            : (e = eM[187]),
          eM[188] !== eD || eM[189] !== tf
            ? ((t = (0, s.jsxs)(s.Fragment, { children: [tf, eD, e] })), (eM[188] = eD), (eM[189] = tf), (eM[190] = t))
            : (t = eM[190]),
          t
        )
      }
      let tp = e5?.profile ?? eu.profile
      if (tp.access_revoked) {
        let e, t
        return (
          eM[191] !== tp ? ((e = (0, s.jsx)(S.l4, { profile: tp })), (eM[191] = tp), (eM[192] = e)) : (e = eM[192]),
          eM[193] !== eD || eM[194] !== e
            ? ((t = (0, s.jsxs)(s.Fragment, { children: [eD, e] })), (eM[193] = eD), (eM[194] = e), (eM[195] = t))
            : (t = eM[195]),
          t
        )
      }
      if (!ef && (!eu.profile.can_manage || e5?.profile.can_manage === !1)) {
        let e, t
        return (
          eM[196] !== tu
            ? ((e = (0, s.jsx)(S.CV, { additionalAction: tu })), (eM[196] = tu), (eM[197] = e))
            : (e = eM[197]),
          eM[198] !== eD || eM[199] !== e
            ? ((t = (0, s.jsxs)(s.Fragment, { children: [eD, e] })), (eM[198] = eD), (eM[199] = e), (eM[200] = t))
            : (t = eM[200]),
          t
        )
      }
      eM[201] !== ef || eM[202] !== tp.relationship || eM[203] !== e7?.workspace_adoption || eM[204] !== eO
        ? ((ex =
            ((0, F.y1)() || e7?.workspace_adoption != null) &&
            null != eO &&
            !ef &&
            ("owner" === tp.relationship || "admin" === tp.relationship)),
          (eM[201] = ef),
          (eM[202] = tp.relationship),
          (eM[203] = e7?.workspace_adoption),
          (eM[204] = eO),
          (eM[205] = ex))
        : (ex = eM[205])
      let tm = ex,
        th =
          tm &&
          e7?.workspace_adoption == null &&
          e7?.capabilities.can_link_workspace !== !0 &&
          e7?.capabilities.can_transfer_workspace !== !0 &&
          e7?.capabilities.pending_workspace_id == null &&
          e7?.capabilities.workspace_linked !== !0
      if (
        (eM[206] !== e5?.fields || eM[207] !== eu || eM[208] !== ef
          ? ((ew = ef ? [] : (e5?.fields ?? eu.fields)),
            (eM[206] = e5?.fields),
            (eM[207] = eu),
            (eM[208] = ef),
            (eM[209] = ew))
          : (ew = eM[209]),
        eM[210] !== eC ||
          eM[211] !== e1 ||
          eM[212] !== tf ||
          eM[213] !== th ||
          eM[214] !== ez ||
          eM[215] !== eK ||
          eM[216] !== eT ||
          eM[217] !== e7 ||
          eM[218] !== tm ||
          eM[219] !== e0 ||
          eM[220] !== ew ||
          eM[221] !== eO ||
          eM[222] !== e2)
      ) {
        let e = ew.filter((e) =>
          null != e0
            ? e.section === e0
            : null != e2
              ? (0, D.Gi)(e) === e2.params.flowId
              : "logo" === e.field_key && (null != eK || null != e1),
        )
        ;((ej = tf),
          eM[226] !== eC ||
          eM[227] !== th ||
          eM[228] !== ez ||
          eM[229] !== eK ||
          eM[230] !== eT ||
          eM[231] !== e7 ||
          eM[232] !== tm ||
          eM[233] !== eO
            ? ((ek =
                tm &&
                (0, s.jsx)(
                  O,
                  {
                    accountId: eC,
                    userId: eO,
                    profileId: eT,
                    adoption: e7?.workspace_adoption,
                    temporalLinkAvailable: e7?.capabilities.temporal_link_available,
                    menuActionRef: ez && null != eK ? eB : void 0,
                    checkStatus: th,
                    className: "px-6 pt-4 empty:hidden md:px-12",
                  },
                  `${eC}:${eO}:${eT}`,
                )),
              (eM[226] = eC),
              (eM[227] = th),
              (eM[228] = ez),
              (eM[229] = eK),
              (eM[230] = eT),
              (eM[231] = e7),
              (eM[232] = tm),
              (eM[233] = eO),
              (eM[234] = ek))
            : (ek = eM[234]),
          (eA = Array.from(new Set(e.map(D.Gi))).map((t) =>
            null == t
              ? null
              : (0, s.jsx)(B, { accountId: eC, profileId: eT, flowId: t, field: e.find((e) => (0, D.Gi)(e) === t) }, t),
          )),
          (eM[210] = eC),
          (eM[211] = e1),
          (eM[212] = tf),
          (eM[213] = th),
          (eM[214] = ez),
          (eM[215] = eK),
          (eM[216] = eT),
          (eM[217] = e7),
          (eM[218] = tm),
          (eM[219] = e0),
          (eM[220] = ew),
          (eM[221] = eO),
          (eM[222] = e2),
          (eM[223] = ej),
          (eM[224] = ek),
          (eM[225] = eA))
      } else ((ej = eM[223]), (ek = eM[224]), (eA = eM[225]))
      return (
        eM[235] !== e8 || eM[236] !== e9
          ? ((eP = e8 ? (0, s.jsx)(W, { onRetry: () => void e9() }) : null),
            (eM[235] = e8),
            (eM[236] = e9),
            (eM[237] = eP))
          : (eP = eM[237]),
        eM[238] !== eN ||
        eM[239] !== eu ||
        eM[240] !== tf ||
        eM[241] !== tt ||
        eM[242] !== te ||
        eM[243] !== th ||
        eM[244] !== ef ||
        eM[245] !== eE ||
        eM[246] !== e7 ||
        eM[247] !== eW ||
        eM[248] !== e0 ||
        eM[249] !== eL
          ? ((eS =
              null == eN || ef
                ? (0, s.jsx)(I, {
                    manager: eu,
                    workspaceSetup: eL,
                    needsAdoptionCheck: th,
                    returnedFromRetry: eW,
                    linkedAdAccountId: tt ? te : void 0,
                    pendingSection: eE,
                    loadingSection: null != e0 && null == e7,
                    managerReadsFeedList: null != tf,
                  })
                : eN(eu)),
            (eM[238] = eN),
            (eM[239] = eu),
            (eM[240] = tf),
            (eM[241] = tt),
            (eM[242] = te),
            (eM[243] = th),
            (eM[244] = ef),
            (eM[245] = eE),
            (eM[246] = e7),
            (eM[247] = eW),
            (eM[248] = e0),
            (eM[249] = eL),
            (eM[250] = eS))
          : (eS = eM[250]),
        eM[251] !== ej || eM[252] !== ek || eM[253] !== eA || eM[254] !== eP || eM[255] !== eS
          ? ((eI = (0, s.jsxs)(s.Fragment, { children: [ej, ek, eA, eP, eS] })),
            (eM[251] = ej),
            (eM[252] = ek),
            (eM[253] = eA),
            (eM[254] = eP),
            (eM[255] = eS),
            (eM[256] = eI))
          : (eI = eM[256]),
        eI
      )
    }
    function z(e) {
      return "photos" === e.field_key && (0, M.So)(e.editor_value, e.field_key)?.some(L)
    }
    function L(e) {
      return "owner" === e.source && "" === e.url && "unavailable" === e.scan_status
    }
    function B(e) {
      let t,
        i,
        l,
        d,
        c,
        u,
        f,
        p = (0, n.c)(22),
        { accountId: m, profileId: h, flowId: g, field: _ } = e,
        v = (0, r.jE)()
      ;(p[0] !== m || p[1] !== g || p[2] !== h
        ? ((t = ["business-profiles", m, h, "verification-recovery", g]),
          (p[0] = m),
          (p[1] = g),
          (p[2] = h),
          (p[3] = t))
        : (t = p[3]),
        p[4] === Symbol.for("react.memo_cache_sentinel") ? ((i = {}), (p[4] = i)) : (i = p[4]),
        p[5] !== t
          ? ((l = { queryKey: t, queryFn: o.hT, initialData: i, staleTime: 1 / 0, gcTime: 0 }), (p[5] = t), (p[6] = l))
          : (l = p[6]))
      let { data: y } = (0, a.I)(l)
      p[7] !== m || p[8] !== g || p[9] !== h || p[10] !== v
        ? ((d = (0, D.hS)(v, m, h, g)), (p[7] = m), (p[8] = g), (p[9] = h), (p[10] = v), (p[11] = d))
        : (d = p[11])
      let b = d
      ;(p[12] !== _ || p[13] !== b || p[14] !== y
        ? ((c = (e) =>
            !(null == _ || ((0, D.Em)(_) && 0 === Object.keys(y ?? {}).length)) &&
            (null == e.state.data || !!(0, D.pM)(e.state.data)) &&
            (null != e.state.error
              ? !!((0, D.wj)(_) && "function" == typeof b.retry && b.retry(0, e.state.error)) && 3e4
              : 3e3)),
          (p[12] = _),
          (p[13] = b),
          (p[14] = y),
          (p[15] = c))
        : (c = p[15]),
        p[16] !== b || p[17] !== c
          ? ((u = {
              ...b,
              staleTime: 3e3,
              refetchOnWindowFocus: "always",
              refetchOnReconnect: "always",
              refetchIntervalInBackground: !1,
              refetchInterval: c,
            }),
            (p[16] = b),
            (p[17] = c),
            (p[18] = u))
          : (u = p[18]))
      let { isError: x, refetch: w } = (0, a.I)(u)
      return (
        p[19] !== x || p[20] !== w
          ? ((f = x ? (0, s.jsx)(W, { onRetry: () => void w() }) : null), (p[19] = x), (p[20] = w), (p[21] = f))
          : (f = p[21]),
        f
      )
    }
    function W(e) {
      let t,
        i,
        r,
        a = (0, n.c)(4),
        { onRetry: o } = e
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(u.A, {
              id: "businessProfiles.refreshError",
              defaultMessage: "Couldn\u2019t refresh your profile. Your unsaved edits are still here",
            })),
            (i = (0, s.jsx)(u.A, { id: "businessProfiles.refreshRetry", defaultMessage: "Try again" })),
            (a[0] = t),
            (a[1] = i))
          : ((t = a[0]), (i = a[1])),
        a[2] !== o
          ? ((r = (0, s.jsx)(_.l, {
              role: "alert",
              type: "warning",
              density: "compact",
              stackOnNarrow: !0,
              content: t,
              primaryCtaText: i,
              onPrimaryCtaClick: o,
            })),
            (a[2] = o),
            (a[3] = r))
          : (r = a[3]),
        r
      )
    }
  },
  Uvab(e, t, i) {
    var s = i("SZCv"),
      n = i.n(s),
      r = i("YdA6"),
      a = i.n(r),
      o = i("eShZ"),
      l = i("nBtg"),
      d = i("XpF1")
    let c = l.I_.element.partial({ url: !0, alt: !0 }).strict()
    function u(e) {
      return ["pending", "in_progress", "needs_information", "under_review"].includes(e)
    }
    function f(e, t) {
      let i = e.current_revision
      if (i?.flow_id === t.id && ["approved", "partially_approved"].includes(t.status))
        return t.content_items.find(
          (e) =>
            e.item_key === i.item_key &&
            e.kind === i.kind &&
            ((e.approved_revision?.id === i.id && e.approved_revision.flow_id === t.id) ||
              ("set_preferred" === i.operation &&
                e.current_revision?.id === i.id &&
                e.current_revision.flow_id === t.id &&
                "approved" === e.current_status)),
        )
    }
    function p(e, t, i, s, n, { failure: r = null, discardRetryDraft: a = !1, flow: o } = {}) {
      u(n) ||
        (e.setQueryData(["business-profiles", t, i, "settled-flows"], (e) => ({ ...e, [s]: !0 })),
        e.setQueryData(["business-profiles", t, i, "verification-drafts"], (e) => {
          if (e?.[s] == null) return e
          let t = { ...e }
          return (
            a ||
            "superseded" !== n ||
            o?.id !== s ||
            o.business_profile_id !== i ||
            "superseded" !== o.status ||
            null == e[s].localSubmission
              ? !a &&
                (["rejected", "expired", "withdrawn", "conflicted"].includes(n) || ("cancelled" === n && null != r))
                ? (t[s] = { ...e[s], retry: !0 })
                : delete t[s]
              : (t[s] = { ...e[s], localSubmission: "conflict", retry: !0 }),
            t
          )
        }),
        e.setQueryData(["business-profiles", t, i, "accepted-fields"], (e) =>
          Object.fromEntries(Object.entries(e ?? {}).map(([e, t]) => [e, null == t ? t : d(t)])),
        ),
        e.setQueryData(["business-profiles", t, i, "manager"], (e) =>
          null == e ? e : { ...e, fields: e.fields.map(d) },
        ))
      function d(e) {
        if (e.current_revision?.flow_id !== s || (null == e.pending_revision_id && null == e.verification_flow_id))
          return e
        let t = o?.id === s && o.business_profile_id === i ? f(e, o) : null,
          n = {
            ...e,
            pending_revision_id: null,
            can_cancel_pending: !1,
            verification_flow_id: null,
            verification_actions: [],
          }
        if (null == t) return n
        let r = (0, l.An)({
          ...e,
          approved_revision:
            "set_preferred" === e.current_revision.operation ? t.approved_revision : e.approved_revision,
        })
        return { ...n, approved_revision: t.approved_revision, editor_value: r, preview_value: r, latest_failure: null }
      }
    }
    function m(e, t, i, s) {
      let n = s.current_revision
      null != n &&
        (0, l.bD)(s) &&
        e.setQueryData(["business-profiles", t, i, "verification-drafts"], (e) =>
          e?.[n.flow_id] != null
            ? e
            : {
                ...e,
                [n.flow_id]: {
                  fieldKey: s.field_key,
                  request: {
                    expected_revision: s.revision,
                    idempotency_key: crypto.randomUUID(),
                    confirmed: !0,
                    operation: "delete" === n.operation ? "clear" : "upsert",
                    value: "delete" === n.operation ? null : (0, l.An)(s),
                  },
                },
              },
        )
    }
    function h(e, t) {
      return void 0 === t.pending_revision_id &&
        null != e &&
        null != t.current_revision &&
        e.current_revision?.id === t.current_revision.id &&
        e.revision === t.revision &&
        t.current_revision.id !== t.approved_revision?.id &&
        null == t.latest_failure
        ? { ...t, editor_value: e.editor_value }
        : t
    }
    function g(e) {
      let t = e.current_revision
      if (null == t || !["photos", "logo", "cover"].includes(e.field_key)) return t
      let i = "photos" === e.field_key ? (0, l.oR)(t.value, c.array()) : (0, l.oR)(t.value, c)
      return null == i
        ? t
        : {
            ...t,
            value: JSON.stringify(
              (Array.isArray(i) ? i : [i]).map((e) =>
                "owner" !== e.source || e.id.startsWith("legacy-logo:")
                  ? { id: e.id, source: e.source, url: e.url, alt: e.alt ?? "" }
                  : { id: e.id, source: e.source },
              ),
            ),
          }
    }
    function _(e, t, i) {
      if (e.revision !== t.revision || !n()(g(e), g(t))) return !1
      if (void 0 !== t.pending_revision_id && e.pending_revision_id !== t.pending_revision_id)
        return a()(e.pending_revision_id)
      if (n()(e.verification_actions, t.verification_actions)) return !0
      let s = t.current_revision
      return (
        null != s &&
        (!!(
          e.approved_revision?.id === s.id ||
          (i?.id === s.flow_id &&
            [
              "approved",
              "rejected",
              "conflicted",
              "withdrawn",
              "expired",
              "cancelled",
              "superseded",
              "partially_approved",
            ].includes(i.status))
        ) ||
          t.verification_actions.every((t) => {
            if (
              i?.id === s.flow_id &&
              i.checks.some(
                (e) =>
                  e.check_key === t.check_key &&
                  e.content_revision_id === t.content_revision_id &&
                  null != e.satisfied_by_verification_id,
              )
            )
              return !0
            let r = e.verification_actions.find(
              (e) => e.check_key === t.check_key && e.content_revision_id === t.content_revision_id,
            )
            return (
              n()(r, t) ||
              (null == t.challenge && r?.challenge != null) ||
              (null != t.challenge &&
                r?.challenge?.id === t.challenge.id &&
                (("verified" === t.challenge.status && "failed" === r.challenge.status) ||
                  (!["verified", "failed"].includes(t.challenge.status) &&
                    (["verified", "failed"].includes(r.challenge.status) ||
                      ("submitted" === t.challenge.status &&
                        "awaiting_response" === r.challenge.status &&
                        ("phone_otp" === t.kind || "email_otp" === t.kind))))))
            )
          }))
      )
    }
    i.d(
      t,
      {},
      {
        Hf: p,
        M0: function (e, t, i, s = !1) {
          if (!1 !== e.media_urls_included) return e
          let n = e.field
          if (!["photos", "logo", "cover"].includes(n.field_key)) return e
          if (!u(e.flow.status) || a()(n.pending_revision_id)) return
          let r = new Map()
          for (let e of [
            t?.approved_revision?.value,
            t?.editor_value,
            t?.preview_value,
            t?.current_revision?.value,
            i,
          ]) {
            let t = "photos" === n.field_key ? (0, l.oR)(e ?? null, l.I_) : (0, l.oR)(e ?? null, l.I_.element)
            if (null != t) for (let e of Array.isArray(t) ? t : [t]) "owner" === e.source && r.set(e.id, e)
          }
          let o = !1
          function d(e) {
            if (null == e) return e
            let t = "photos" === n.field_key ? (0, l.oR)(e, c.array()) : (0, l.oR)(e, c)
            if (null == t) return ("photos" === n.field_key && (o = !0), e)
            let i = (Array.isArray(t) ? t : [t]).map((e) => {
              if ("owner" !== e.source) return e
              let t = r.get(e.id)
              return null == t
                ? s
                  ? { ...e, url: "", alt: e.alt ?? "" }
                  : ((o = !0), e)
                : { ...e, url: t.url, alt: t.alt, scan_status: t.scan_status }
            })
            return JSON.stringify(Array.isArray(t) ? i : i[0])
          }
          let f = {
            ...n,
            editor_value: d(n.editor_value),
            preview_value: d(n.preview_value),
            current_revision:
              null == n.current_revision ? null : { ...n.current_revision, value: d(n.current_revision.value) },
            approved_revision:
              null == n.approved_revision ? null : { ...n.approved_revision, value: d(n.approved_revision.value) },
          }
          if (!o)
            return {
              ...e,
              field: f,
              manager: { ...e.manager, fields: e.manager.fields.map((e) => (e.field_key === n.field_key ? f : e)) },
            }
        },
        f8: f,
        pB: function (
          { queryClient: e },
          t,
          i,
          s,
          r,
          c,
          { refreshGalleryMetadata: g, scheduleManagerRefresh: v } = {},
        ) {
          let y = ["business-profiles", t, i, "manager"],
            b = e.getQueryState(y)?.error
          if (
            (b instanceof o.FetchError && [401, 403, 404, 426].includes(b.status)) ||
            s.flow.business_profile_id !== i ||
            s.manager.profile.business_profile_id !== i
          )
            return
          let x = e.getQueryData(["business-profiles", t, i, "settled-flows"])
          if (x?.[s.flow.id] && u(s.flow.status)) return
          let w = e.getQueryData(y),
            j = w?.fields.find((e) => e.field_key === s.field.field_key)
          if (
            null == w ||
            !w.profile.can_manage ||
            null == j ||
            j.revision !== r ||
            (u(s.flow.status) &&
              a()(j.pending_revision_id) &&
              null != s.field.pending_revision_id &&
              j.current_revision?.flow_id === s.flow.id) ||
            ("mutation" !== c &&
              null != j.current_revision &&
              j.current_revision.flow_id !== s.flow.id &&
              s.field.current_revision?.flow_id === s.flow.id)
          )
            return
          let k =
              "mutation" === c && s.field.revision !== r
                ? e.getQueryData(["business-profiles", t, i, "verification", s.flow.id])
                : void 0,
            A =
              k?.flow.id === s.flow.id &&
              k.flow.business_profile_id === i &&
              k.field.field_key === s.field.field_key &&
              s.field.current_revision?.flow_id === s.flow.id &&
              _(k.field, s.field, k.flow) &&
              s.field.verification_actions.some(
                (e) =>
                  null == e.challenge &&
                  k.field.verification_actions.some(
                    (t) =>
                      t.check_key === e.check_key &&
                      t.content_revision_id === e.content_revision_id &&
                      null != t.challenge,
                  ),
              )
                ? k
                : s
          if ("accepted-field" === A.manager.projection && "approved" !== A.flow.status)
            A = {
              ...A,
              field: {
                ...A.field,
                approved_revision: j.approved_revision,
                discovered_value: j.discovered_value,
                editor_value: j.editor_value,
                preview_value: j.preview_value,
                can_clear: j.can_clear,
              },
            }
          else if ("accepted-field" === A.manager.projection) {
            let e = A.field.current_revision?.operation === "delete"
            A = {
              ...A,
              field: {
                ...A.field,
                discovered_value: j.discovered_value,
                editor_value: e ? j.discovered_value : A.field.editor_value,
                preview_value: e ? j.discovered_value : A.field.preview_value,
              },
            }
          } else
            [
              "approved",
              "rejected",
              "conflicted",
              "withdrawn",
              "expired",
              "cancelled",
              "superseded",
              "partially_approved",
            ].includes(A.flow.status) || (A = { ...A, field: h(j, A.field) })
          !j.can_edit && A.field.can_edit && (A = { ...A, field: { ...A.field, can_edit: !1 } })
          let P = ["business-profiles", t, i, "accepted-fields"],
            S = e.getQueryData(P),
            I = null != S && Object.hasOwn(S, s.field.field_key) ? S[s.field.field_key] : void 0
          if (
            "mutation" === c ||
            null == I ||
            _(s.field, I, s.flow) ||
            (null != I.current_revision &&
              I.current_revision.flow_id === s.flow.id &&
              ("superseded" === s.flow.status ||
                ("approved" === s.flow.status &&
                  null != s.field.current_revision &&
                  s.field.current_revision.submission_revision > I.current_revision.submission_revision)))
          ) {
            if (
              (e.setQueryData(P, (e) => {
                let t = { ...e }
                return ("mutation" === c ? (t[A.field.field_key] = A.field) : delete t[s.field.field_key], t)
              }),
              e.setQueryData(y, {
                ...w,
                last_applied_at:
                  "accepted-field" !== A.manager.projection &&
                  null != A.manager.last_applied_at &&
                  (null == w.last_applied_at || Date.parse(A.manager.last_applied_at) > Date.parse(w.last_applied_at))
                    ? A.manager.last_applied_at
                    : w.last_applied_at,
                fields: w.fields.map((e) => (e.field_key === A.field.field_key ? A.field : e)),
              }),
              null != j.current_revision &&
                j.current_revision.flow_id !== A.flow.id &&
                j.current_revision.flow_id !== A.field.current_revision?.flow_id &&
                p(e, t, i, j.current_revision.flow_id, "superseded"),
              m(e, t, i, A.field),
              p(e, t, i, s.flow.id, A.flow.status, { failure: A.field.latest_failure, flow: A.flow }),
              "mutation" === c &&
                null != g &&
                (function (e) {
                  let { field: t, flow: i } = e,
                    s = t.current_revision
                  if (
                    "approved" !== i.status ||
                    "photos" !== t.field_key ||
                    s?.operation !== "upsert" ||
                    t.approved_revision?.id !== s.id ||
                    null != t.pending_revision_id ||
                    (null != t.verification_flow_id && t.verification_flow_id !== i.id) ||
                    !1 === e.media_urls_included ||
                    f(t, i)?.current_revision?.id !== s.id
                  )
                    return !1
                  let n = (0, l.oR)(t.editor_value, l.I_)
                  return n?.every((e) => e.url.trim().length > 0) === !0
                })(A))
            ) {
              let s = (0, d.M6)(t, i),
                n = { queryKey: [...s, "section", "photos"] }
              return (
                "accepted-field" === A.manager.projection && e.cancelQueries({ queryKey: [...s, "dashboard"] }),
                e.cancelQueries(n),
                e.invalidateQueries({ ...n, refetchType: "none" }),
                (0, d.wz)(e, t, i),
                "accepted-field" === A.manager.projection && g(),
                A
              )
            }
            if (
              ("mutation" === c && "approved" === A.flow.status) ||
              (!x?.[A.flow.id] &&
                "accepted-field" !== A.manager.projection &&
                j.current_revision?.flow_id === A.flow.id &&
                (null != j.pending_revision_id ||
                  (void 0 === j.pending_revision_id &&
                    j.current_revision.id !== j.approved_revision?.id &&
                    null == j.latest_failure)) &&
                ["name", "logo", "address", "website", "hours", "delivery_policy"].includes(A.field.field_key) &&
                null != f(A.field, A.flow))
            ) {
              let s = () => {
                ;(0, d.vs)(e, t, i, A.field)
              }
              null != v ? v(s) : s()
            } else if (
              "mutation" === c ||
              !u(A.flow.status) ||
              j.editor_value !== A.field.editor_value ||
              j.preview_value !== A.field.preview_value ||
              j.latest_failure?.event_id !== A.field.latest_failure?.event_id ||
              j.latest_failure?.content_revision_id !== A.field.latest_failure?.content_revision_id ||
              j.current_revision?.id !== A.field.current_revision?.id ||
              j.pending_revision_id !== A.field.pending_revision_id ||
              j.can_edit !== A.field.can_edit
            ) {
              let s =
                "mutation" === c &&
                ("accepted-field" === A.manager.projection ||
                  ("field" === A.manager.projection &&
                    A.manager.snapshot_revision === w.snapshot_revision &&
                    A.manager.last_applied_at === w.last_applied_at &&
                    A.manager.capabilities.requires_business_verification ===
                      w.capabilities.requires_business_verification &&
                    A.manager.profile.relationship === w.profile.relationship &&
                    A.manager.profile.can_manage_members === w.profile.can_manage_members)) &&
                u(A.flow.status) &&
                ("phone" === j.field_key || "email" === j.field_key || "website" === j.field_key) &&
                j.current_revision?.flow_id === A.flow.id &&
                j.pending_revision_id === j.current_revision.id &&
                n()({ ...A.field, verification_actions: j.verification_actions }, j)
              ;(0, d.wz)(e, t, i, s ? "none" : "active")
            }
            return A
          }
        },
        xU: function (e, t, i, s, n) {
          let r = ["business-profiles", t, i, "accepted-fields"]
          if (!n.profile.can_manage)
            return (e.setQueryData(r, {}), e.setQueryData(["business-profiles", t, i, "verification-drafts"], {}), n)
          let o = e.getQueryData(["business-profiles", t, i, "manager"]),
            l = { ...e.getQueryData(r) },
            d = e.getQueryData(["business-profiles", t, i, "settled-flows"]),
            c = n.fields.map((e) => {
              let t = s?.fields.find((t) => t.field_key === e.field_key),
                i = o?.fields.find((t) => t.field_key === e.field_key),
                n = null != i && i !== t ? i.can_edit && e.can_edit : e.can_edit,
                r = (e) => (e.can_edit === n ? e : { ...e, can_edit: n }),
                a = Object.hasOwn(l, e.field_key) ? l[e.field_key] : void 0
              if ((null != a && (l[e.field_key] = r(a)), null != i && i !== t)) return r(i)
              let c = e.current_revision?.flow_id
              if (
                null != c &&
                d?.[c] &&
                e.current_revision?.id !== e.approved_revision?.id &&
                (null != e.pending_revision_id || (void 0 === e.pending_revision_id && null == e.latest_failure))
              )
                return r(
                  i ?? {
                    ...e,
                    pending_revision_id: null,
                    can_cancel_pending: !1,
                    verification_flow_id: null,
                    verification_actions: [],
                  },
                )
              let u = Object.hasOwn(l, e.field_key) ? l[e.field_key] : void 0
              return null == u ? h(i, e) : _(e, u) ? (delete l[e.field_key], h(u, e)) : u
            })
          for (let e of Object.values(l)) null == e || c.some((t) => t.field_key === e.field_key) || c.push(e)
          for (let s of (e.setQueryData(r, l), c))
            (m(e, t, i, s),
              null != s.current_revision &&
                (s.current_revision.id === s.approved_revision?.id ||
                  (a()(s.pending_revision_id) && null != s.latest_failure)) &&
                p(
                  e,
                  t,
                  i,
                  s.current_revision.flow_id,
                  s.current_revision.id === s.approved_revision?.id ? "approved" : "rejected",
                ))
          return {
            ...n,
            fields: c,
            last_applied_at:
              o?.last_applied_at != null &&
              (null == n.last_applied_at || Date.parse(o.last_applied_at) > Date.parse(n.last_applied_at))
                ? o.last_applied_at
                : n.last_applied_at,
          }
        },
        yt: u,
      },
    )
  },
  ntZH(e, t, i) {
    var s = i("eShZ")
    i.d(
      t,
      {},
      {
        O: function (e) {
          return s.FetchError.hasStatus(e, 403) && "business_profile_onboarding_cohort_required" === e.errorCode
        },
      },
    )
  },
  ZkSK(e, t, i) {
    i.d(t, { BusinessProfilesPage: () => tv })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("V6y6"),
      a = i("fo2r"),
      o = i("AApV"),
      l = i("VsZQ"),
      d = i("To5n"),
      c = i("h6fL"),
      u = i("Bbed"),
      f = i("SGsN"),
      p = i("OWtl"),
      m = i("OMIV"),
      h = i("eShZ"),
      g = i("iC84"),
      _ = i("i4z1"),
      v = i("zPtR"),
      y = i("LrxN"),
      b = i("VWJe"),
      x = i("yGJW"),
      w = i("C1dV")
    function j(e) {
      let t,
        i,
        r,
        o,
        l,
        d,
        c = (0, n.c)(15),
        { value: u, children: f } = e,
        m = void 0 === u ? null : u,
        h = (0, a.gh)(p.u)
      c[0] !== m ? ((t = null), (c[0] = m), (c[1] = t)) : (t = c[1])
      let g = t
      return (
        c[2] !== m ? ((i = { access: m }), (c[2] = m), (c[3] = i)) : (i = c[3]),
        c[4] !== g || c[5] !== h
          ? ((r = (e) => {
              g && (0, x.yy)(h, y.K1, e, void 0, void 0, g)
            }),
            (o = (e) => {
              g &&
                (0, x.yy)(
                  h,
                  y.PY,
                  {
                    ...e,
                    reportingWindowDays: (0, v.At)(e.reportingWindowDays),
                    discoveryTopicsCount: (0, v.At)(e.discoveryTopicsCount),
                  },
                  void 0,
                  void 0,
                  g,
                )
            }),
            (c[4] = g),
            (c[5] = h),
            (c[6] = r),
            (c[7] = o))
          : ((r = c[6]), (o = c[7])),
        c[8] !== f || c[9] !== r || c[10] !== o
          ? ((l = (0, s.jsx)(b.pk, { onHubViewed: r, onInsightsRendered: o, children: f })),
            (c[8] = f),
            (c[9] = r),
            (c[10] = o),
            (c[11] = l))
          : (l = c[11]),
        c[12] !== i || c[13] !== l
          ? ((d = (0, s.jsx)(a.Ui, { scope: w.kM, value: i, children: l })), (c[12] = i), (c[13] = l), (c[14] = d))
          : (d = c[14]),
        d
      )
    }
    var k = i("JYBD"),
      A = i("TjJt"),
      P = i("VNnP"),
      S = i("uXqn"),
      I = i("UbDh"),
      M = i("ASxG"),
      C = i("gBBO")
    let T = "business-profiles:connect-reauth:v1",
      E = "bp_connect_reauth",
      N = M.Ikc({
        token: M.uRe(),
        path: M.YjP().min(1),
        accountId: M.YjP().min(1),
        userId: M.YjP().min(1),
        profileId: M.YjP().min(1),
        adAccountId: M.YjP().min(1).max(512),
        addAdAccountAdmins: M.euz(!0).optional(),
        connectSecondary: M.euz(!0).optional(),
        action: M.euz("connect").optional(),
        submission: M.k5n(["draft", "submitted"]).optional(),
        attemptId: M.YjP().min(1).max(128).optional(),
        adsManagerFlowId: M.uRe()
          .optional()
          .catch(void 0),
        expiresAt: M.aig(),
      })
    var D = i("TjQQ"),
      q = i("HwNs")
    function F(e) {
      let t,
        i,
        r,
        o,
        l,
        d,
        c = (0, n.c)(23),
        { accountId: u, userId: f, profileId: p, children: h } = e
      return (
        (0, D.n)(p),
        (0, a._U)(m.JW, g.iL),
        c[0] !== u || c[1] !== p || c[2] !== f
          ? ((t = { mode: "owner", accountId: u, userId: f, profileId: p }),
            (c[0] = u),
            (c[1] = p),
            (c[2] = f),
            (c[3] = t))
          : (t = c[3]),
        c[4] !== u || !1 !== c[5] || c[6] !== p || c[7] !== f
          ? ((i = { accountId: u, userId: f, profileId: p, enabled: !1 }),
            (c[4] = u),
            (c[5] = !1),
            (c[6] = p),
            (c[7] = f),
            (c[8] = i))
          : (i = c[8]),
        c[9] !== u || !1 !== c[10] || c[11] !== p || c[12] !== f
          ? ((r = JSON.stringify([u, f, p, !1])), (c[9] = u), (c[10] = !1), (c[11] = p), (c[12] = f), (c[13] = r))
          : (r = c[13]),
        c[14] !== h || c[15] !== r
          ? ((o = (0, s.jsx)(R, { children: h }, r)), (c[14] = h), (c[15] = r), (c[16] = o))
          : (o = c[16]),
        c[17] !== i || c[18] !== o
          ? ((l = (0, s.jsx)(a.Ui, { scope: q.F8, value: i, children: o })), (c[17] = i), (c[18] = o), (c[19] = l))
          : (l = c[19]),
        c[20] !== t || c[21] !== l
          ? ((d = (0, s.jsx)(j, { value: t, children: l })), (c[20] = t), (c[21] = l), (c[22] = d))
          : (d = c[22]),
        d
      )
    }
    function R(e) {
      let t,
        i = (0, n.c)(5),
        { children: r } = e,
        l = (0, a.Ul)(q.XJ),
        [d] = (0, o.useState)(l)
      if (null == d) {
        let e
        return (i[0] !== r ? ((e = (0, s.jsx)(s.Fragment, { children: r })), (i[0] = r), (i[1] = e)) : (e = i[1]), e)
      }
      return (
        i[2] !== d.getRuntime || i[3] !== r
          ? ((t = (0, s.jsx)(D.h, { getRuntime: d.getRuntime, children: r })),
            (i[2] = d.getRuntime),
            (i[3] = r),
            (i[4] = t))
          : (t = i[4]),
        t
      )
    }
    var O = i("siVb"),
      U = i("FQ4k"),
      z = i("KPxr"),
      L = i("mRB3"),
      B = i("kjzf"),
      W = i("aIId"),
      G = i("JOAf"),
      K = i("Uokk"),
      Q = i("Kwur"),
      V = i("MrQ5"),
      H = i("bVeK"),
      Y = i("FrrB"),
      $ = i("eosp"),
      J = i("ty20"),
      Z = i("Oklx"),
      X = i("XEoY"),
      ee = i("tzGG"),
      et = i("W7Gu"),
      ei = i.p + "assets/bag.ea6e4091a0.png",
      es = i.p + "assets/cap.7d27231325.png",
      en = i.p + "assets/coffee.58e9d6eec8.png",
      er = i.p + "assets/keyboard.a310c0e0be.png",
      ea = i.p + "assets/pillow.bbec75409d.png",
      eo = i.p + "assets/tag.9cd9ff0f45.png",
      el = i.p + "assets/teddy.e91bb999bb.png"
    function ed(e) {
      let t,
        i,
        r,
        a,
        o,
        l,
        d,
        c = (0, n.c)(7)
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)("g", {
              transform: "rotate(-15.195 176.515 109.935)",
              children: (0, s.jsx)("image", { href: el, x: "142.7", y: "76.1", width: "67.5", height: "67.5" }),
            })),
            (c[0] = t))
          : (t = c[0]),
        c[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)("g", {
              transform: "rotate(14.805 251.309 138.229)",
              children: (0, s.jsx)("image", { href: ei, x: "218.9", y: "105.8", width: "64.7", height: "64.7" }),
            })),
            (c[1] = i))
          : (i = c[1]),
        c[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)("g", {
              transform: "rotate(29.805 290.647 73.747)",
              children: (0, s.jsx)("image", { href: es, x: "251.4", y: "31.2", width: "70.6", height: "70.6" }),
            })),
            (c[2] = r))
          : (r = c[2]),
        c[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)("g", {
              transform: "rotate(14.805 409.573 75.953)",
              children: (0, s.jsx)("image", { href: en, x: "373.7", y: "34.3", width: "67.9", height: "67.9" }),
            })),
            (c[3] = a))
          : (a = c[3]),
        c[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)("g", {
              transform: "rotate(-15.195 454.719 144.279)",
              children: (0, s.jsx)("image", { href: ea, x: "420.3", y: "109.8", width: "68.2", height: "68.2" }),
            })),
            (l = (0, s.jsx)("image", { href: er, x: "483.5", y: "56.9", width: "74", height: "74" })),
            (c[4] = o),
            (c[5] = l))
          : ((o = c[4]), (l = c[5])),
        c[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsxs)("svg", {
              className: "w-full max-w-lg",
              width: "512",
              height: "245",
              viewBox: "120 0 460 220",
              "aria-hidden": "true",
              focusable: "false",
              children: [
                t,
                i,
                r,
                a,
                o,
                l,
                (0, s.jsx)("g", {
                  transform: "rotate(14.805 351.423 125.083)",
                  children: (0, s.jsx)("image", { href: eo, x: "325", y: "104.2", width: "55.9", height: "55.9" }),
                }),
              ],
            })),
            (c[6] = d))
          : (d = c[6]),
        d
      )
    }
    var ec = i("X16R")
    let eu = { profileId: null, cursor: null },
      ef = (0, u._)(() =>
        Promise.all([i.e(587936), i.e(357381), i.e(627363), i.e(962824), i.e(297898), i.e(201283), i.e(952124)])
          .then(() => i("AD2B"))
          .then((e) => e.FeedSetup),
      )
    function ep(e) {
      let t,
        i,
        a,
        c,
        u,
        f,
        p,
        m,
        g,
        _,
        v,
        y,
        b,
        x,
        w,
        j,
        k,
        A,
        P,
        S,
        I,
        M,
        C = (0, n.c)(71),
        {
          accountId: T,
          businesses: E,
          hasMoreBusinesses: N,
          loadingBusinesses: D,
          businessesError: q,
          onLoadBusinesses: F,
        } = e,
        R = (0, l.A)(),
        [O, U] = (0, d.ok)(),
        z = (0, r.jE)()
      C[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (C[0] = t)) : (t = C[0])
      let [L, ei] = (0, o.useState)(t),
        es = E.filter(ew)
      C[1] !== T
        ? ((i = (e) => ({
            queryKey: ["business-profiles", T, e.business_profile_id, "manager"],
            queryFn: B.hT,
            select: ex,
            staleTime: 1 / 0,
            gcTime: 0,
          })),
          (C[1] = T),
          (C[2] = i))
        : (i = C[2])
      let en = (0, W.E)({ queries: es.map(i) })
      C[3] !== en ? ((a = (e, t) => !1 !== en[t].data), (C[3] = en), (C[4] = a)) : (a = C[4])
      let er = es.filter(a),
        {
          data: ea,
          error: eo,
          isFetchingNextPage: el,
          isFetchNextPageError: ep,
          hasNextPage: ej,
          fetchNextPage: ek,
          refetch: eA,
        } = (0, G.q)({
          queryKey: ["business-profiles", T, "product-feeds"],
          initialPageParam: eu,
          queryFn: async (e) => {
            let { pageParam: t, signal: i } = e,
              s = null == t.profileId ? er[0] : er.find((e) => e.business_profile_id === t.profileId)
            if (null == s) return { items: [], profileId: t.profileId, nextCursor: null, accessDenied: !1 }
            try {
              let e = await Q.Request.safeGet("/shopping/business-profiles/{business_profile_id}/feeds", {
                additionalHeaders: { "ChatGPT-Account-ID": T },
                parameters: {
                  path: { business_profile_id: s.business_profile_id },
                  query: { limit: 20, cursor: t.cursor },
                },
                expectedErrorStatuses: [401, 403, 404, 409, 429],
                signal: i,
              })
              return { items: e.items, profileId: s.business_profile_id, nextCursor: e.next_cursor, accessDenied: !1 }
            } catch (e) {
              if (h.FetchError.hasStatus(e, 403, 404))
                return { items: [], profileId: s.business_profile_id, nextCursor: null, accessDenied: !0 }
              throw e
            }
          },
          getNextPageParam: (e, t) => {
            if (null != e.nextCursor && er.some((t) => t.business_profile_id === e.profileId))
              return { profileId: e.profileId, cursor: e.nextCursor }
            let i = new Set(t.map(eb)),
              s = er.find((e) => !i.has(e.business_profile_id))
            return null == s ? void 0 : { profileId: s.business_profile_id, cursor: null }
          },
          ...et.I,
          staleTime: 3e5,
          gcTime: 9e5,
          retry: !1,
        })
      C[5] !== ea?.pages || C[6] !== ea?.pages.filter
        ? ((c = new Set(ea?.pages.filter(ey).map(ev))), (C[5] = ea?.pages), (C[6] = ea?.pages.filter), (C[7] = c))
        : (c = C[7])
      let eP = c
      C[8] !== eP ? ((u = (e) => !eP.has(e.business_profile_id)), (C[8] = eP), (C[9] = u)) : (u = C[9])
      let eS = er.filter(u),
        eI = Array.from(new Map([...L, ...(ea?.pages.flatMap(e_) ?? [])].map(eg)).values()).flatMap((e) => {
          let t = eS.find((t) => t.business_profile_id === e.business_profile_id)
          return null == t || e.archived ? [] : [{ feed: e, business: t }]
        })
      C[10] !== eo ? ((f = (0, X.a)(eo)), (C[10] = eo), (C[11] = f)) : (f = C[11])
      let eM = f,
        eC = ej || N,
        eT = O.get("profile")
      C[12] !== O ? ((p = O.get("feed")), (C[12] = O), (C[13] = p)) : (p = C[13])
      let eE = p,
        eN = eS.find((e) => e.business_profile_id === eT),
        eD = function () {
          let e = eS[0]
          null != e && U({ tab: "products", profile: e.business_profile_id, add: "1" })
        },
        eq = null
      if (null != eT && (null != eE || "1" === O.get("add"))) {
        let e, t
        ;(C[14] !== eE || C[15] !== O
          ? ((e = "1" === O.get("add") ? "new" : eE), (C[14] = eE), (C[15] = O), (C[16] = e))
          : (e = C[16]),
          C[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (e) => ei((t) => [...t.filter((t) => t.feed_id !== e.feed_id), e])), (C[17] = t))
            : (t = C[17]),
          (eq = (0, s.jsx)(
            ef,
            {
              accountId: T,
              profileId: eT,
              feedId: eE,
              onCreated: t,
              profilePicker:
                null == eE && eS.length > 1
                  ? (0, s.jsx)(V.Ab, {
                      triggerButton: (0, s.jsx)(J.d, {
                        color: "outlineGhost",
                        "aria-label": R.formatMessage(
                          {
                            id: "businessProfiles.createFeed.selectedProfile",
                            defaultMessage: "Business profile: {name}",
                          },
                          { name: eN?.display_name ?? eT },
                        ),
                        children: eN?.display_name ?? eT,
                      }),
                      children: eS.map((e) =>
                        (0, s.jsx)(
                          V.ms.Item,
                          {
                            onSelect: () => U({ tab: "products", profile: e.business_profile_id, add: "1" }),
                            children: e.display_name,
                          },
                          e.business_profile_id,
                        ),
                      ),
                    })
                  : void 0,
              onExit: () => {
                ;(z.invalidateQueries({ queryKey: ["business-profiles", T, eT] }),
                  z.invalidateQueries({ queryKey: ["business-profiles", T, "product-feeds"] }),
                  U({ tab: "products" }))
              },
            },
            `${eT}:${e}`,
          )))
      }
      if (null != eq && "1" !== O.get("add")) return eq
      ;(C[18] !== R
        ? ((m = R.formatMessage({ id: "businessProfiles.createMenu", defaultMessage: "Create" })),
          (C[18] = R),
          (C[19] = m))
        : (m = C[19]),
        C[20] === Symbol.for("react.memo_cache_sentinel") ? ((g = (0, s.jsx)(H.ONy, {})), (C[20] = g)) : (g = C[20]),
        C[21] !== m
          ? ((_ = (0, s.jsx)(J.d, {
              color: "outlineGhost",
              radius: "full",
              size: "dialog",
              uniform: !0,
              "aria-label": m,
              children: g,
            })),
            (C[21] = m),
            (C[22] = _))
          : (_ = C[22]),
        C[23] !== R
          ? ((v = R.formatMessage({
              id: "businessProfiles.createProfileUnavailable",
              defaultMessage: "Find your business on ChatGPT to claim its profile",
            })),
            (C[23] = R),
            (C[24] = v))
          : (v = C[24]),
        C[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, s.jsx)(K.A, { id: "businessProfiles.createProfile", defaultMessage: "Create profile" })),
            (C[25] = y))
          : (y = C[25]),
        C[26] !== v
          ? ((b = (0, s.jsx)(V.ms.Item, { disabled: !0, tooltipText: v, children: y })), (C[26] = v), (C[27] = b))
          : (b = C[27]),
        C[28] === Symbol.for("react.memo_cache_sentinel") ? ((x = (0, s.jsx)(H.A32, {})), (C[28] = x)) : (x = C[28]))
      let eF = 0 === eS.length
      return (
        C[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, s.jsx)(K.A, { id: "businessProfiles.feeds.addProducts", defaultMessage: "Add products" })),
            (C[29] = w))
          : (w = C[29]),
        C[30] !== eD || C[31] !== eF
          ? ((j = (0, s.jsx)(V.ms.Item, { leftIcon: x, disabled: eF, onSelect: eD, children: w })),
            (C[30] = eD),
            (C[31] = eF),
            (C[32] = j))
          : (j = C[32]),
        C[33] !== _ || C[34] !== b || C[35] !== j
          ? ((k = (0, s.jsxs)(V.Ab, { triggerButton: _, children: [b, j] })),
            (C[33] = _),
            (C[34] = b),
            (C[35] = j),
            (C[36] = k))
          : (k = C[36]),
        C[37] !== q || C[38] !== eo || C[39] !== ek || C[40] !== ep || C[41] !== F || C[42] !== eA || C[43] !== eP
          ? ((A =
              null != eo || q || eP.size > 0
                ? (0, s.jsxs)("div", {
                    role: "alert",
                    className: "flex items-center justify-between gap-4",
                    children: [
                      null != eo || q
                        ? (0, s.jsx)(K.A, {
                            id: "businessProfiles.feeds.loadError",
                            defaultMessage: "Couldn\u2019t load product feeds",
                          })
                        : (0, s.jsx)(K.A, {
                            id: "businessProfiles.feeds.businessUnavailable",
                            defaultMessage: "Some businesses are no longer available",
                          }),
                      (0, s.jsx)(J.d, {
                        color: "secondary",
                        onClick: () => {
                          null == eo && q ? F() : ep ? ek() : eA()
                        },
                        children: (0, s.jsx)(K.A, { id: "businessProfiles.retry", defaultMessage: "Try again" }),
                      }),
                    ],
                  })
                : null),
            (C[37] = q),
            (C[38] = eo),
            (C[39] = ek),
            (C[40] = ep),
            (C[41] = F),
            (C[42] = eA),
            (C[43] = eP),
            (C[44] = A))
          : (A = C[44]),
        C[45] !== ea || C[46] !== eM || C[47] !== eo
          ? ((P = eM || null != eo || null != ea ? null : (0, s.jsx)(Z.Bz, { variant: "table" })),
            (C[45] = ea),
            (C[46] = eM),
            (C[47] = eo),
            (C[48] = P))
          : (P = C[48]),
        C[49] !== T ||
        C[50] !== eS ||
        C[51] !== ea ||
        C[52] !== eM ||
        C[53] !== ek ||
        C[54] !== eC ||
        C[55] !== ej ||
        C[56] !== el ||
        C[57] !== D ||
        C[58] !== F ||
        C[59] !== U ||
        C[60] !== eD ||
        C[61] !== eI
          ? ((S =
              eM || null == ea
                ? null
                : (0, s.jsxs)(s.Fragment, {
                    children: [
                      null != eI && eI.length > 0
                        ? (0, s.jsx)(
                            ec.n,
                            {
                              accountId: T,
                              feeds: eI.map(eh),
                              profileWebsites: Object.fromEntries(eS.map(em)),
                              onOpenFeed: (e, t) => U({ tab: "products", profile: e, feed: t }),
                            },
                            T,
                          )
                        : (0, s.jsx)(Y.A, {
                            layout: "page",
                            illustration: (0, s.jsx)(ed, {}),
                            actions:
                              eS.length > 0
                                ? (0, s.jsx)(J.d, {
                                    color: "primary",
                                    size: "beaconAction",
                                    onClick: eD,
                                    children: (0, s.jsx)(K.A, {
                                      id: "businessProfiles.feeds.addProducts",
                                      defaultMessage: "Add products",
                                    }),
                                  })
                                : void 0,
                            title: (0, s.jsx)(K.A, {
                              id: "businessProfiles.feeds.list.empty",
                              defaultMessage: "Show your products on ChatGPT",
                            }),
                            description: (0, s.jsx)(K.A, {
                              id: "businessProfiles.feeds.emptyDescription",
                              defaultMessage: "Add your products to one or more business profiles",
                            }),
                          }),
                      eC
                        ? (0, s.jsx)("div", {
                            className: "flex justify-center",
                            children: (0, s.jsx)(ee.gh, {
                              color: "secondary",
                              disabled: el || D,
                              refresh: ej ? ek : F,
                              children: (0, s.jsx)(K.A, {
                                id: "businessProfiles.list.loadMore",
                                defaultMessage: "Load more",
                              }),
                            }),
                          })
                        : null,
                    ],
                  })),
            (C[49] = T),
            (C[50] = eS),
            (C[51] = ea),
            (C[52] = eM),
            (C[53] = ek),
            (C[54] = eC),
            (C[55] = ej),
            (C[56] = el),
            (C[57] = D),
            (C[58] = F),
            (C[59] = U),
            (C[60] = eD),
            (C[61] = eI),
            (C[62] = S))
          : (S = C[62]),
        C[63] !== A || C[64] !== P || C[65] !== S
          ? ((I = (0, s.jsxs)("div", { className: "flex flex-col gap-4", children: [A, P, S] })),
            (C[63] = A),
            (C[64] = P),
            (C[65] = S),
            (C[66] = I))
          : (I = C[66]),
        C[67] !== eq || C[68] !== k || C[69] !== I
          ? ((M = (0, s.jsxs)($.p, { action: k, children: [I, eq] })),
            (C[67] = eq),
            (C[68] = k),
            (C[69] = I),
            (C[70] = M))
          : (M = C[70]),
        M
      )
    }
    function em(e) {
      return [e.business_profile_id, e.website_url]
    }
    function eh(e) {
      let { feed: t } = e
      return t
    }
    function eg(e) {
      return [e.feed_id, e]
    }
    function e_(e) {
      return e.items
    }
    function ev(e) {
      return e.profileId
    }
    function ey(e) {
      return e.accessDenied
    }
    function eb(e) {
      return e.profileId
    }
    function ex(e) {
      return e.profile.can_manage
    }
    function ew(e) {
      return e.can_manage
    }
    var ej = i("VMws"),
      ek = i("v4XU"),
      eA = i("cteK"),
      eP = i("qXUA"),
      eS = i("I3dv"),
      eI = i("wBBm"),
      eM = i("Qj3r"),
      eC = i("xtkq"),
      eT = i("dMTK"),
      eE = i("HOLv"),
      eN = i("wZQ4"),
      eD = i("RNul"),
      eq = i("tSEg"),
      eF = i("JCJj"),
      eR = i("HTR2"),
      eO = i("UF7O"),
      eU = i("IYwh"),
      ez = i("V8St"),
      eL = i("nBtg"),
      eB = i("UNil"),
      eW = i("awoV"),
      eG = i("on57"),
      eK = i("LhhH"),
      eQ = i("TjgH"),
      eV = i("fm7L"),
      eH = i("zkPp"),
      eY = i.p + "assets/866164aa67df.svg",
      e$ = i("ZEZM")
    function eJ(e) {
      let t,
        i,
        r,
        a,
        l,
        d,
        c,
        u,
        f,
        p,
        m,
        h,
        g,
        _,
        v,
        y,
        b,
        x,
        w,
        j,
        k = (0, n.c)(69),
        {
          name: A,
          businessType: P,
          address: S,
          website: I,
          logoUrl: M,
          status: C,
          statusTone: T,
          statusTooltip: E,
          description: N,
          actions: D,
          disabled: q,
          onOpen: F,
        } = e,
        R = void 0 !== q && q,
        O = (0, o.useId)(),
        U = `${O}-secondary`,
        z = `${O}-details`,
        L = `${O}-tooltip`,
        B = !!(C && E),
        [W, G] = (0, o.useState)(!1),
        K = "ecommerce" === P ? I || S : S || I
      k[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, s.jsx)(H.A32, {})), (k[0] = t)) : (t = k[0])
      let Q = t
      if ("local_business" === P) {
        let e
        ;(k[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("img", { alt: "", src: eY, width: 20, height: 20 })), (k[1] = e))
          : (e = k[1]),
          (Q = e))
      } else if ("ecommerce" === P) {
        let e
        ;(k[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(eE.I, { asset: eW.j })), (k[2] = e))
          : (e = k[2]),
          (Q = e))
      }
      let V = (B || null != N) && K ? U : void 0,
        Y = N ? z : void 0,
        $ = C ? O : void 0,
        J = B ? L : void 0
      k[3] !== V || k[4] !== Y || k[5] !== $ || k[6] !== J
        ? ((i = [V, Y, $, J].filter(Boolean)), (k[3] = V), (k[4] = Y), (k[5] = $), (k[6] = J), (k[7] = i))
        : (i = k[7])
      let Z = i.join(" ")
      k[8] !== C || k[9] !== T
        ? ((r = C
            ? (0, s.jsx)(eQ.E, {
                variant: null == T ? "outline" : "outlinePill",
                className: (0, eG.A)(
                  "gap-1",
                  null != T && "h-6.5! px-2.5! font-normal!",
                  "neutral" === T && "border-default! text-default!",
                  "warning" === T && e$.A.warningStatus,
                  "danger" === T && e$.A.dangerStatus,
                ),
                children: C,
              })
            : null),
          (k[8] = C),
          (k[9] = T),
          (k[10] = r))
        : (r = k[10])
      let X = r,
        ee = Z || void 0,
        et = R || void 0
      ;(k[11] !== B
        ? ((a = (e) => {
            B && e.currentTarget.matches(":focus-visible") && G(!0)
          }),
          (k[11] = B),
          (k[12] = a))
        : (a = k[12]),
        k[13] === Symbol.for("react.memo_cache_sentinel") ? ((l = () => G(!1)), (k[13] = l)) : (l = k[13]),
        k[14] !== F
          ? ((d = () => {
              ;(G(!1), F())
            }),
            (k[14] = F),
            (k[15] = d))
          : (d = k[15]),
        k[16] !== et || k[17] !== a || k[18] !== d
          ? ((c = { "aria-disabled": et, onFocus: a, onBlur: l, onClick: d }),
            (k[16] = et),
            (k[17] = a),
            (k[18] = d),
            (k[19] = c))
          : (c = k[19]))
      let ei = M || null
      return (
        k[20] !== Q
          ? ((u = (0, s.jsx)("span", {
              className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-callout-surface",
              children: Q,
            })),
            (k[20] = Q),
            (k[21] = u))
          : (u = k[21]),
        k[22] !== A || k[23] !== ei || k[24] !== u
          ? ((f = (0, s.jsx)(eK.e, { alt: "", name: A, size: "row", src: ei, fallback: u })),
            (k[22] = A),
            (k[23] = ei),
            (k[24] = u),
            (k[25] = f))
          : (f = k[25]),
        k[26] !== A
          ? ((p = (0, s.jsx)("span", {
              className: "truncate text-sm leading-5 font-normal tracking-[-0.18px] text-default",
              children: A,
            })),
            (k[26] = A),
            (k[27] = p))
          : (p = k[27]),
        k[28] !== K || k[29] !== U
          ? ((m = K
              ? (0, s.jsx)("span", { id: U, className: "truncate text-xs leading-5 text-secondary", children: K })
              : null),
            (k[28] = K),
            (k[29] = U),
            (k[30] = m))
          : (m = k[30]),
        k[31] !== N || k[32] !== z
          ? ((h = N ? (0, s.jsx)("span", { id: z, className: "text-xs leading-4 text-secondary", children: N }) : null),
            (k[31] = N),
            (k[32] = z),
            (k[33] = h))
          : (h = k[33]),
        k[34] !== p || k[35] !== m || k[36] !== h
          ? ((g = (0, s.jsxs)("div", {
              className: "flex min-h-10 min-w-0 flex-1 flex-col justify-center",
              children: [p, m, h],
            })),
            (k[34] = p),
            (k[35] = m),
            (k[36] = h),
            (k[37] = g))
          : (g = k[37]),
        k[38] !== X || k[39] !== B || k[40] !== O || k[41] !== E || k[42] !== L || k[43] !== W
          ? ((_ = B
              ? (0, s.jsx)(eV.i, {
                  tooltipContent: E,
                  open: W,
                  onOpenChange: G,
                  interactive: !0,
                  openOnClick: !W,
                  closeOnTriggerClick: !0,
                  closeOnInteractOutside: !0,
                  side: "top",
                  sideOffset: 10,
                  tooltipMaxWidth: "min(272px, var(--radix-tooltip-content-available-width, 272px))",
                  disablePadding: !0,
                  tooltipClassName: e$.A.statusTooltip,
                  tooltipBodyClassName: "p-2",
                  children: (0, s.jsx)("button", {
                    id: O,
                    type: "button",
                    tabIndex: -1,
                    "aria-describedby": W ? void 0 : L,
                    className: "pointer-events-auto inline-flex shrink-0 cursor-interaction rounded-full",
                    children: X,
                  }),
                })
              : X && (0, s.jsx)("span", { id: O, className: "inline-flex shrink-0", children: X })),
            (k[38] = X),
            (k[39] = B),
            (k[40] = O),
            (k[41] = E),
            (k[42] = L),
            (k[43] = W),
            (k[44] = _))
          : (_ = k[44]),
        k[45] !== D
          ? ((v = null != D ? (0, s.jsx)("span", { className: "pointer-events-auto shrink-0", children: D }) : null),
            (k[45] = D),
            (k[46] = v))
          : (v = k[46]),
        k[47] !== D || k[48] !== R
          ? ((y =
              null != D || R ? null : (0, s.jsx)(eE.I, { className: "text-secondary rtl:rotate-180", asset: eB.R })),
            (k[47] = D),
            (k[48] = R),
            (k[49] = y))
          : (y = k[49]),
        k[50] !== f || k[51] !== g || k[52] !== _ || k[53] !== v || k[54] !== y
          ? ((b = (0, s.jsxs)("div", { className: "flex min-w-0 items-center gap-4", children: [f, g, _, v, y] })),
            (k[50] = f),
            (k[51] = g),
            (k[52] = _),
            (k[53] = v),
            (k[54] = y),
            (k[55] = b))
          : (b = k[55]),
        k[56] !== R || k[57] !== A || k[58] !== c || k[59] !== b || k[60] !== ee
          ? ((x = (0, s.jsx)(eH.fy, {
              density: "profile",
              showDivider: !1,
              title: A,
              ariaDescribedBy: ee,
              ariaLabel: A,
              isSelected: !1,
              isDisabled: R,
              hasInteractiveContent: !0,
              buttonProps: c,
              children: b,
            })),
            (k[56] = R),
            (k[57] = A),
            (k[58] = c),
            (k[59] = b),
            (k[60] = ee),
            (k[61] = x))
          : (x = k[61]),
        k[62] !== B || k[63] !== E || k[64] !== L
          ? ((w = B && (0, s.jsx)("span", { hidden: !0, id: L, children: E })),
            (k[62] = B),
            (k[63] = E),
            (k[64] = L),
            (k[65] = w))
          : (w = k[65]),
        k[66] !== x || k[67] !== w
          ? ((j = (0, s.jsxs)("div", { className: "border-b border-subtle", children: [x, w] })),
            (k[66] = x),
            (k[67] = w),
            (k[68] = j))
          : (j = k[68]),
        j
      )
    }
    var eZ = i("Gnfq"),
      eX = i("l4He")
    function e0(e) {
      let t,
        i,
        r,
        a = (0, n.c)(12),
        { creations: o, onRetry: c, onCreate: u } = e,
        f = (0, l.A)(),
        [p, m] = (0, d.ok)(),
        h = (0, d.Zp)()
      return 0 === o.length && null == c
        ? null
        : (a[0] !== o || a[1] !== f || a[2] !== h || a[3] !== u || a[4] !== p || a[5] !== m
            ? ((t =
                o.length > 0
                  ? (0, s.jsx)("ul", {
                      className: "flex list-none flex-col p-0",
                      children: o.map((e) => {
                        let t,
                          i = (0, eL.oR)(e.details.values.address ?? null, eL.Tq),
                          n = !0 === e.is_draft,
                          r = "pending" === e.status && !n
                        r &&
                          (t =
                            !0 === e.persona_requires_action
                              ? f.formatMessage({
                                  id: "businessProfiles.creation.list.personaDraftTooltip",
                                  defaultMessage:
                                    "Complete verification with a government-issued ID before publishing.",
                                })
                              : f.formatMessage({
                                  id: "businessProfiles.creation.list.submittedDraftTooltip",
                                  defaultMessage: "Open your draft to check your verification status.",
                                }))
                        let a =
                          "under_review" === e.status && e.canonical_target?.disposition === "existing_profile"
                            ? "matched_existing"
                            : e.status
                        return (0, s.jsx)(
                          "li",
                          {
                            children: (0, s.jsx)(eJ, {
                              name: e.details.name,
                              businessType: e.details.business_type,
                              address: null == i ? void 0 : (0, eL.dT)(i),
                              website: e.details.values.website,
                              status:
                                n || r
                                  ? (0, s.jsx)(K.A, {
                                      id: "businessProfiles.creation.list.personaDraft",
                                      defaultMessage: "Draft",
                                    })
                                  : void 0,
                              statusTone: "neutral",
                              statusTooltip: t,
                              onOpen: () => {
                                let t = (0, L.jp)(e)
                                if (null != t) return void h((0, eZ.Ds)(t))
                                u?.()
                                let i = new URLSearchParams(p)
                                ;(i.delete("claim"),
                                  i.set("create", "1"),
                                  i.set("creation", e.business_profile_id),
                                  m(i))
                              },
                              description:
                                !r &&
                                (0, s.jsx)(K.A, {
                                  id: "businessProfiles.creation.list.status",
                                  defaultMessage:
                                    "{status, select, pending {Continue verification} under_review {Review in progress} matched_existing {Continue with existing business} rejected {Review and try again} other {Continue setup}}",
                                  values: { status: n ? "draft" : a },
                                }),
                            }),
                          },
                          e.business_profile_id,
                        )
                      }),
                    })
                  : null),
              (a[0] = o),
              (a[1] = f),
              (a[2] = h),
              (a[3] = u),
              (a[4] = p),
              (a[5] = m),
              (a[6] = t))
            : (t = a[6]),
          a[7] !== c
            ? ((i =
                null != c
                  ? (0, s.jsxs)(s.Fragment, {
                      children: [
                        (0, s.jsx)("p", {
                          role: "alert",
                          className: "text-sm text-danger",
                          children: (0, s.jsx)(K.A, { ...eX.W.error }),
                        }),
                        (0, s.jsx)(J.d, {
                          color: "secondary",
                          onClick: c,
                          children: (0, s.jsx)(K.A, { ...eX.W.retry }),
                        }),
                      ],
                    })
                  : null),
              (a[7] = c),
              (a[8] = i))
            : (i = a[8]),
          a[9] !== t || a[10] !== i
            ? ((r = (0, s.jsxs)("div", { className: "flex flex-col gap-3", children: [t, i] })),
              (a[9] = t),
              (a[10] = i),
              (a[11] = r))
            : (r = a[11]),
          r)
    }
    var e1 = i("c4T0"),
      e2 = i("ygO2"),
      e5 = i("soaw")
    function e3(e) {
      let t,
        i,
        o,
        d,
        c,
        u,
        m,
        h,
        g,
        _,
        v = (0, n.c)(29),
        { accountId: y, business: b } = e,
        x = (0, a.gh)(p.u),
        w = (0, l.A)(),
        j = (0, r.jE)(),
        k = (0, e5.a)()
      ;(v[0] !== y ||
      v[1] !== b.access_revoked ||
      v[2] !== b.access_revoked_at ||
      v[3] !== b.business_profile_id ||
      v[4] !== b.can_manage ||
      v[5] !== j
        ? ((t = async () => {
            if (!b.access_revoked || b.can_manage || null == b.access_revoked_at) return
            await Q.Request.safePost("/chat/frontend/v1/business-profiles/{business_profile_id}/hide", {
              additionalHeaders: { "ChatGPT-Account-ID": y, "x-openai-use-sheep": "1" },
              parameters: { path: { business_profile_id: b.business_profile_id } },
              requestBody: { expected_access_revoked_at: b.access_revoked_at },
              expectedErrorStatuses: [401, 403, 404, 409, 422],
            })
            let e = { queryKey: ["business-profiles", y, "list"] },
              t = { queryKey: ["business-profiles", y, "presence"] }
            ;(await Promise.all([j.cancelQueries(e), j.cancelQueries(t)]),
              j.setQueriesData(e, (e) =>
                null == e
                  ? e
                  : {
                      ...e,
                      pages: e.pages.map((e) => ({
                        ...e,
                        businesses: e.businesses.filter(
                          (e) =>
                            !(
                              e.business_profile_id === b.business_profile_id &&
                              e.access_revoked &&
                              !e.can_manage &&
                              e.access_revoked_at === b.access_revoked_at
                            ),
                        ),
                      })),
                    },
              ),
              await Promise.all([j.invalidateQueries(e), j.invalidateQueries(t)]))
          }),
          (v[0] = y),
          (v[1] = b.access_revoked),
          (v[2] = b.access_revoked_at),
          (v[3] = b.business_profile_id),
          (v[4] = b.can_manage),
          (v[5] = j),
          (v[6] = t))
        : (t = v[6]),
        v[7] !== k || v[8] !== x
          ? ((i = () => {
              k() &&
                x
                  .get(f.Id)
                  .danger(
                    (0, s.jsx)(K.A, {
                      id: "businessProfiles.list.hideError",
                      defaultMessage: "Couldn\u2019t hide business",
                    }),
                    { errorAnalytics: { toastId: "businessProfiles.hideBusinessFailed" } },
                  )
            }),
            (v[7] = k),
            (v[8] = x),
            (v[9] = i))
          : (i = v[9]),
        v[10] !== t || v[11] !== i
          ? ((o = { mutationFn: t, onError: i }), (v[10] = t), (v[11] = i), (v[12] = o))
          : (o = v[12]))
      let A = (0, eI.n)(o),
        P = A.isPending
      return (
        v[13] !== b.display_name || v[14] !== w
          ? ((d = w.formatMessage(
              { id: "businessProfiles.list.actionsForBusiness", defaultMessage: "Business actions for {business}" },
              { business: b.display_name },
            )),
            (v[13] = b.display_name),
            (v[14] = w),
            (v[15] = d))
          : (d = v[15]),
        v[16] === Symbol.for("react.memo_cache_sentinel") ? ((c = (0, s.jsx)(H.e4G, {})), (v[16] = c)) : (c = v[16]),
        v[17] !== A.isPending || v[18] !== d
          ? ((u = (0, s.jsx)(e2.$, { type: "button", color: "ghost", disabled: P, "aria-label": d, children: c })),
            (v[17] = A.isPending),
            (v[18] = d),
            (v[19] = u))
          : (u = v[19]),
        v[20] !== A
          ? ((m = () => {
              A.isPending || A.mutate()
            }),
            (v[20] = A),
            (v[21] = m))
          : (m = v[21]),
        v[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, s.jsx)(K.A, { id: "businessProfiles.list.hideBusiness", defaultMessage: "Hide business" })),
            (v[22] = h))
          : (h = v[22]),
        v[23] !== A.isPending || v[24] !== m
          ? ((g = (0, s.jsx)(V.ms.Item, { disabled: A.isPending, onSelect: m, children: h })),
            (v[23] = A.isPending),
            (v[24] = m),
            (v[25] = g))
          : (g = v[25]),
        v[26] !== g || v[27] !== u
          ? ((_ = (0, s.jsx)(V.Ab, { triggerButton: u, children: g })), (v[26] = g), (v[27] = u), (v[28] = _))
          : (_ = v[28]),
        _
      )
    }
    var e4 = i("bRUC"),
      e7 = i("v2mk"),
      e6 = i("dRwO")
    function e8(e) {
      let t,
        i,
        r,
        a,
        o = (0, n.c)(19),
        { businesses: l, isBusy: d, renderRow: c, pages: u, accountId: f, userId: p } = e
      o[0] !== f || o[1] !== p
        ? ((t =
            null == f
              ? null
              : (function (e, t) {
                  let i = !0,
                    { fetch: s } = (0, e6.M)({
                      maxBatchSize: 20,
                      windowMs: 0,
                      fetcher: async (s) => {
                        ;(i || (await new Promise((e) => setTimeout(e, 40))), (i = !1))
                        let n = s.filter(({ signal: e }) => !e.aborted)
                        if (0 === n.length) return []
                        let r = new AbortController(),
                          a = () => {
                            n.every(({ signal: e }) => e.aborted) && r.abort()
                          }
                        for (let { signal: e } of n) e.addEventListener("abort", a)
                        try {
                          return (
                            await (0, e4.f1)(
                              e,
                              r.signal,
                              {
                                view: "landing_details",
                                profile_ids: n.map(({ row: e }) => e.business_profile_id).join(","),
                                include_pending_details: !1,
                              },
                              t ?? void 0,
                            )
                          ).businesses
                        } finally {
                          for (let { signal: e } of n) e.removeEventListener("abort", a)
                        }
                      },
                      resolver: (e, { row: t }) => ({
                        businesses: e.filter(
                          (e) =>
                            e.business_profile_id === t.business_profile_id &&
                            e.scope === t.scope &&
                            e.relationship === t.relationship &&
                            e.can_manage === t.can_manage &&
                            !e.access_revoked,
                        ),
                        next_cursor: null,
                      }),
                    })
                  return { key: ["business-profiles", e, "landing-details", t], fetch: s }
                })(f, p)),
          (o[0] = f),
          (o[1] = p),
          (o[2] = t))
        : (t = o[2])
      let m = t
      o[3] !== u ? ((i = new Set(u?.filter(tt).flatMap(e9))), (o[3] = u), (o[4] = i)) : (i = o[4])
      let h = i
      if (o[5] !== m || o[6] !== l || o[7] !== h || o[8] !== c || o[9] !== p) {
        let e
        ;(o[11] !== m || o[12] !== h || o[13] !== c || o[14] !== p
          ? ((e = (e) => {
              let t = e.business_profile_id,
                i = h.has(t) && (0, e7.E)(e.relationship, "owner", "claim_pending")
              return null == m ||
                "viewer" === e.relationship ||
                e.access_revoked ||
                (!i &&
                  (null == p ||
                    !(function (e) {
                      if ("admin" !== e.relationship || !e.can_manage || "standalone" === e.discoverySource) return !1
                      let t = e.profile_type ?? e.business_type
                      return (
                        ("local_business" === t && null == e.creation_publication_paused) ||
                        ((0, e7.E)(t, "local_business", "ecommerce") && !ti(e))
                      )
                    })(e)))
                ? c(e)
                : (0, s.jsx)(ts, { row: e, compact: i, batch: m, renderRow: c }, t)
            }),
            (o[11] = m),
            (o[12] = h),
            (o[13] = c),
            (o[14] = p),
            (o[15] = e))
          : (e = o[15]),
          (r = l.map(e)),
          (o[5] = m),
          (o[6] = l),
          (o[7] = h),
          (o[8] = c),
          (o[9] = p),
          (o[10] = r))
      } else r = o[10]
      return (
        o[16] !== d || o[17] !== r
          ? ((a = (0, s.jsx)("ul", { "aria-busy": d, className: "flex list-none flex-col p-0", children: r })),
            (o[16] = d),
            (o[17] = r),
            (o[18] = a))
          : (a = o[18]),
        a
      )
    }
    function e9(e) {
      return e.businesses.map(te)
    }
    function te(e) {
      return e.business_profile_id
    }
    function tt(e) {
      return e.landing_details_deferred
    }
    function ti(e) {
      return !!(e.display_address?.trim() || e.website_url?.trim())
    }
    function ts(e) {
      let t,
        i,
        s,
        r,
        a,
        l,
        d,
        c,
        u,
        f = (0, n.c)(41),
        { row: p, compact: m, batch: h, renderRow: g } = e,
        [_, v] = (0, o.useState)(!1)
      f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => (e) => {
            if (null == e || "u" < typeof IntersectionObserver) return
            let t = new IntersectionObserver(
              (e) => {
                let t = e.at(-1)
                v(null != t && t.isIntersecting && t.intersectionRatio > 0)
              },
              { threshold: 0.001 },
            )
            return (t.observe(e), () => t.disconnect())
          }),
          (f[0] = t))
        : (t = f[0])
      let [y] = (0, o.useState)(t)
      f[1] !== p.business_profile_id
        ? ((i = [p.business_profile_id]), (f[1] = p.business_profile_id), (f[2] = i))
        : (i = f[2])
      let b = m ? "compact" : p.discoverySource
      ;(f[3] !== h.key ||
      f[4] !== p.can_manage ||
      f[5] !== p.relationship ||
      f[6] !== p.scope ||
      f[7] !== i ||
      f[8] !== b
        ? ((s = [...h.key, i, p.relationship, p.scope, p.can_manage, b]),
          (f[3] = h.key),
          (f[4] = p.can_manage),
          (f[5] = p.relationship),
          (f[6] = p.scope),
          (f[7] = i),
          (f[8] = b),
          (f[9] = s))
        : (s = f[9]),
        f[10] !== h || f[11] !== p
          ? ((r = (e) => {
              let { signal: t } = e
              return h.fetch({ row: p, signal: t })
            }),
            (f[10] = h),
            (f[11] = p),
            (f[12] = r))
          : (r = f[12]),
        f[13] !== m || f[14] !== p
          ? ((a = (e) => {
              let t = e.state.data?.businesses[0]
              return null != t && (m || ti(p) || ti(t)) ? 3e5 : 0
            }),
            (f[13] = m),
            (f[14] = p),
            (f[15] = a))
          : (a = f[15]),
        f[16] !== s || f[17] !== r || f[18] !== a || f[19] !== _
          ? ((l = { queryKey: s, queryFn: r, subscribed: _, ...et.I, staleTime: a, retry: !1 }),
            (f[16] = s),
            (f[17] = r),
            (f[18] = a),
            (f[19] = _),
            (f[20] = l))
          : (l = f[20]))
      let { data: x, isError: w, isFetching: j, isStale: k } = (0, eM.I)(l),
        A = x?.businesses[0]
      if (null == A || (!_ && k) || w || j) {
        let e
        return (
          f[21] !== y || f[22] !== g || f[23] !== p
            ? ((e = g(p, y)), (f[21] = y), (f[22] = g), (f[23] = p), (f[24] = e))
            : (e = f[24]),
          e
        )
      }
      ;(f[25] !== m || f[26] !== A.display_name || f[27] !== A.logo_url
        ? ((d = m && { display_name: A.display_name, logo_url: A.logo_url }),
          (f[25] = m),
          (f[26] = A.display_name),
          (f[27] = A.logo_url),
          (f[28] = d))
        : (d = f[28]),
        f[29] !== m || f[30] !== A.display_address || f[31] !== A.website_url || f[32] !== p
          ? ((c = (m || !ti(p)) && { display_address: A.display_address, website_url: A.website_url }),
            (f[29] = m),
            (f[30] = A.display_address),
            (f[31] = A.website_url),
            (f[32] = p),
            (f[33] = c))
          : (c = f[33]))
      let P = A.creation_publication_paused ?? p.creation_publication_paused
      return (
        f[34] !== y || f[35] !== g || f[36] !== p || f[37] !== P || f[38] !== d || f[39] !== c
          ? ((u = g({ ...p, ...d, ...c, creation_publication_paused: P }, y)),
            (f[34] = y),
            (f[35] = g),
            (f[36] = p),
            (f[37] = P),
            (f[38] = d),
            (f[39] = c),
            (f[40] = u))
          : (u = f[40]),
        u
      )
    }
    var tn = i("j4oR"),
      tr = i("ZA8N"),
      ta = i("Ls9F")
    function to(e) {
      let t,
        i,
        r,
        a,
        o,
        d = (0, n.c)(41),
        { profileId: u, profileType: f, entityLookupId: p, onClose: m, onResume: h } = e,
        { accountId: g, userId: _ } = (0, c.As)(),
        v = (0, l.A)()
      d[0] !== g || d[1] !== p || d[2] !== v.locale || d[3] !== u || d[4] !== f || d[5] !== _
        ? ((t = (0, ta.S8)({
            accountId: g,
            userId: _,
            locale: v.locale,
            profileId: u,
            profileType: f,
            entityLookupId: p,
          })),
          (d[0] = g),
          (d[1] = p),
          (d[2] = v.locale),
          (d[3] = u),
          (d[4] = f),
          (d[5] = _),
          (d[6] = t))
        : (t = d[6])
      let { data: y, error: b, isError: x, isFetching: w, isFetchedAfterMount: j, refetch: k } = (0, eM.I)(t)
      if (x) {
        let e, t
        ;(d[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(K.A, {
              id: "businessProfiles.pending.loadError",
              defaultMessage: "Couldn\u2019t load this business",
            })),
            (d[7] = e))
          : (e = d[7]),
          d[8] !== b || d[9] !== m || d[10] !== k
            ? ((t = (0, s.jsxs)("div", {
                role: "alert",
                className: "flex flex-col items-start gap-4",
                children: [
                  e,
                  b instanceof ta.iY
                    ? (0, s.jsx)(e2.$, {
                        color: "secondary",
                        onClick: m,
                        children: (0, s.jsx)(K.A, {
                          id: "businessProfiles.pending.refreshBusinesses",
                          defaultMessage: "Refresh businesses",
                        }),
                      })
                    : (0, s.jsx)(e2.$, {
                        color: "secondary",
                        onClick: () => void k(),
                        children: (0, s.jsx)(K.A, { id: "businessProfiles.retry", defaultMessage: "Try again" }),
                      }),
                ],
              })),
              (d[8] = b),
              (d[9] = m),
              (d[10] = k),
              (d[11] = t))
            : (t = d[11]),
          (i = t))
      } else if (null == y || (!j && w)) {
        let e
        ;(d[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsxs)("div", {
              role: "status",
              className: "flex items-center gap-2",
              children: [
                (0, s.jsx)(eD.y, {}),
                (0, s.jsx)(K.A, { id: "businessProfiles.loading", defaultMessage: "Loading\u2026" }),
              ],
            })),
            (d[12] = e))
          : (e = d[12]),
          (i = e))
      } else {
        let e,
          t,
          n,
          r,
          a,
          o = y.localBusiness?.name ?? y.preparation.display_name,
          l = y.localBusiness?.address ?? y.preparation.display_address ?? void 0,
          c = y.localBusiness?.website_url ?? y.preparation.website_url ?? void 0
        ;(d[13] !== y.localBusiness || d[14] !== o || d[15] !== l || d[16] !== c
          ? ((e = (0, s.jsx)(tr.ChatGptLocalBusinessMetadata, {
              business: { ...y.localBusiness, name: o, address: l, website_url: c },
              readOnly: !0,
            })),
            (d[13] = y.localBusiness),
            (d[14] = o),
            (d[15] = l),
            (d[16] = c),
            (d[17] = e))
          : (e = d[17]),
          d[18] !== y.localBusiness?.name ||
          d[19] !== y.preparation.display_name ||
          d[20] !== y.preparation.ownership.current_request ||
          d[21] !== p ||
          d[22] !== h ||
          d[23] !== u ||
          d[24] !== f
            ? ((t = () =>
                h({
                  business_profile_id: u,
                  profile_type: f,
                  entity_lookup_id: p,
                  display_name: y.localBusiness?.name ?? y.preparation.display_name,
                  logo_url: null,
                  relationship: "claim_pending",
                  can_manage: !1,
                  scope: "internal_only",
                  current_request: y.preparation.ownership.current_request,
                })),
              (d[18] = y.localBusiness?.name),
              (d[19] = y.preparation.display_name),
              (d[20] = y.preparation.ownership.current_request),
              (d[21] = p),
              (d[22] = h),
              (d[23] = u),
              (d[24] = f),
              (d[25] = t))
            : (t = d[25]),
          d[26] !== y.preparation.ownership.current_request?.kind
            ? ((n =
                y.preparation.ownership.current_request?.kind === "dispute"
                  ? (0, s.jsx)(K.A, {
                      id: "businessProfiles.pending.resumeSavedDispute",
                      defaultMessage: "Resume dispute",
                    })
                  : (0, s.jsx)(K.A, {
                      id: "businessProfiles.pending.resumeSavedClaim",
                      defaultMessage: "Claim started",
                    })),
              (d[26] = y.preparation.ownership.current_request?.kind),
              (d[27] = n))
            : (n = d[27]),
          d[28] !== t || d[29] !== n
            ? ((r = (0, s.jsx)(e2.$, { color: "secondary", onClick: t, children: n })),
              (d[28] = t),
              (d[29] = n),
              (d[30] = r))
            : (r = d[30]),
          d[31] !== e || d[32] !== r
            ? ((a = (0, s.jsxs)(s.Fragment, { children: [e, r] })), (d[31] = e), (d[32] = r), (d[33] = a))
            : (a = d[33]),
          (i = a))
      }
      return (
        d[34] !== m
          ? ((r = (0, s.jsx)(tn.H, { isTransparent: !1, onClose: m, autoFocusClose: !0 })), (d[34] = m), (d[35] = r))
          : (r = d[35]),
        d[36] !== i
          ? ((a = (0, s.jsx)("div", { className: "min-h-0 flex-1 overflow-y-auto p-6", children: i })),
            (d[36] = i),
            (d[37] = a))
          : (a = d[37]),
        d[38] !== r || d[39] !== a
          ? ((o = (0, s.jsxs)("div", {
              className: "flex h-full min-h-0 flex-col bg-surface text-default",
              children: [r, a],
            })),
            (d[38] = r),
            (d[39] = a),
            (d[40] = o))
          : (o = d[40]),
        o
      )
    }
    let tl = (0, u._)(
      () =>
        Promise.all([i.e(962824), i.e(376378), i.e(414784)])
          .then(() => i("rngS"))
          .then((e) => e.PendingBusinessClaim),
      {
        fallback: ({ business: e, returnCase: t, onClose: i }) =>
          t || (0, eO.Qj)(e.current_request)
            ? (0, s.jsx)(ez.x, {
                preview: (0, s.jsx)(eU.Y0, {
                  business: e,
                  verified: t?.kind === "dispute" || e.current_request?.kind === "dispute",
                }),
                onClose: i,
              })
            : null,
      },
    )
    function td(e) {
      let t,
        u,
        f,
        p,
        m,
        h,
        g,
        _,
        v,
        y,
        b,
        x,
        w,
        j,
        k,
        P,
        S,
        I,
        M,
        C,
        T,
        E,
        N,
        D,
        q,
        F,
        R,
        O,
        U,
        z,
        L = (0, n.c)(150),
        {
          businesses: B,
          pages: W,
          localDrafts: G,
          onCreate: Q,
          destination: V,
          hasMore: Y,
          autoLoadMoreKey: X,
          showProfileSkeleton: ee,
          setups: et,
          isLoadingMore: ei,
          isRefreshing: es,
          loadError: en,
          tenantLoadError: er,
          onLoadMore: ea,
          onRetry: eo,
        } = e
      L[0] !== G ? ((t = void 0 === G ? [] : G), (L[0] = G), (L[1] = t)) : (t = L[1])
      let el = t,
        ed = void 0 !== ee && ee,
        ec = void 0 !== es && es,
        eu = (0, a.gh)(eq.GD),
        ef = (0, l.A)()
      L[2] !== eo ? ((u = { mutationFn: async () => eo() }), (L[2] = eo), (L[3] = u)) : (u = L[3])
      let { mutate: ep, isPending: em } = (0, eI.n)(u),
        eh = en || (void 0 !== er && er) || em,
        eg = null != X,
        e_ = Y && !en && !eg,
        ev = et?.hasNextPage === !0 && (et.visibleCreations.length > 0 || ("moreAvailable" === et.status && !ed)),
        ey = !e_ || ei || ec ? void 0 : ea,
        eb = ev && !et.isFetching ? et.loadNextPage : void 0,
        { accountId: ex, userId: ew } = (0, c.As)(),
        ej = (0, r.jE)(),
        ek = (0, d.Zp)(),
        [eO, eL] = (0, d.ok)(),
        [eB, eW] = (0, o.useState)(null),
        eG = (0, d.zy)()
      L[4] !== ex || L[5] !== ew ? ((f = JSON.stringify([ex, ew])), (L[4] = ex), (L[5] = ew), (L[6] = f)) : (f = L[6])
      let eK = f,
        eQ = eO.has("claim_flow") ? "claim" : "dispute"
      L[7] !== eQ || L[8] !== eO ? ((p = eO.get(`${eQ}_profile`)), (L[7] = eQ), (L[8] = eO), (L[9] = p)) : (p = L[9])
      let eV = p
      L[10] !== eQ || L[11] !== eO ? ((m = eO.get(`${eQ}_flow`)), (L[10] = eQ), (L[11] = eO), (L[12] = m)) : (m = L[12])
      let eH = m,
        eY =
          eB?.viewer !== eK ||
          (eB.returnCase &&
            (eB.business.business_profile_id !== eV || eB.returnCase.kind !== eQ || eB.returnCase.flowId !== eH))
            ? null
            : eB.business
      L[13] !== ex || L[14] !== eH || L[15] !== eQ || L[16] !== eV || L[17] !== ew
        ? ((h = ["business-profiles", ex, "ownership-case-return", eQ, ew, eV, eH]),
          (L[13] = ex),
          (L[14] = eH),
          (L[15] = eQ),
          (L[16] = eV),
          (L[17] = ew),
          (L[18] = h))
        : (h = L[18])
      let e$ = h,
        eX = eG.state?.ownershipViewer ?? eG.state?.disputeViewer,
        e2 = null == eY && null != ex && null != eV && null != eH && (null == eX || eX === eK)
      L[19] !== B || L[20] !== eV
        ? ((g = eV ? B.find((e) => e.business_profile_id === eV) : void 0), (L[19] = B), (L[20] = eV), (L[21] = g))
        : (g = L[21])
      let e5 = g
      ;(L[22] !== ex ||
      L[23] !== ef ||
      L[24] !== e5 ||
      L[25] !== ej ||
      L[26] !== eH ||
      L[27] !== eQ ||
      L[28] !== eV ||
      L[29] !== eO ||
      L[30] !== ew ||
      L[31] !== eK
        ? ((_ = async (e) => {
            let t,
              { signal: s } = e
            if (null == ex || !eV || !eH) return null
            let n = e5,
              r = e5?.relationship !== "claim_pending" || e5.can_manage || e5.access_revoked ? null : e5.current_request
            if (!e5 || ("claim_pending" === e5.relationship && !r?.verification_workflow_id)) {
              let { readProfileClaimPreparation: e } = await Promise.resolve().then(() => i("AW7I"))
              ;((t = await (0, eA.cA)({ signal: s, run: (t) => e(eV, { accountId: ex, getAbortSignal: () => t }) })),
                s.throwIfAborted(),
                (r =
                  t.can_manage || "view_request" !== t.ownership.available_action ? null : t.ownership.current_request),
                n ||
                  (n = {
                    business_profile_id: t.business_profile_id,
                    display_name: t.display_name,
                    display_address: t.display_address,
                    website_url: t.website_url,
                  }))
            }
            if (n) {
              let e = r?.kind === eQ && r.business_profile_id === eV && r.verification_workflow_id === eH ? r : null
              if ((e && (0, A.Tk)(ew, (0, A.dk)(eO), eV), e && t)) {
                let { queryKey: e } = (0, ta.S8)({
                  accountId: ex,
                  userId: ew,
                  locale: ef.locale,
                  profileId: eV,
                  entityLookupId: n.entity_lookup_id,
                  profileType: n.profile_type ?? n.business_type,
                })
                ej.setQueryData(e, { preparation: t })
              }
              eW({
                business: { ...n, current_request: e },
                viewer: eK,
                reuseDetails: null != t,
                returnCase: { kind: eQ, flowId: eH },
              })
            }
            return null
          }),
          (L[22] = ex),
          (L[23] = ef),
          (L[24] = e5),
          (L[25] = ej),
          (L[26] = eH),
          (L[27] = eQ),
          (L[28] = eV),
          (L[29] = eO),
          (L[30] = ew),
          (L[31] = eK),
          (L[32] = _))
        : (_ = L[32]),
        L[33] !== e2 || L[34] !== e$ || L[35] !== _
          ? ((v = {
              queryKey: e$,
              enabled: e2,
              queryFn: _,
              retry: !1,
              staleTime: 0,
              refetchOnWindowFocus: !1,
              refetchOnReconnect: !1,
            }),
            (L[33] = e2),
            (L[34] = e$),
            (L[35] = _),
            (L[36] = v))
          : (v = L[36]))
      let { isError: e4, isFetching: e7, refetch: e6 } = (0, eM.I)(v)
      L[37] !== eG.state || L[38] !== eO || L[39] !== eL || L[40] !== eK
        ? ((y = function (e, t) {
            eW(null == e ? null : { business: e, viewer: eK, reuseDetails: void 0 !== t && t })
            let i = new URLSearchParams(eO),
              s = e?.current_request
            for (let t of ["claim", "dispute"])
              e && s?.kind === t && s.verification_workflow_id
                ? (i.set(`${t}_profile`, e.business_profile_id), i.set(`${t}_flow`, s.verification_workflow_id))
                : (i.delete(`${t}_profile`), i.delete(`${t}_flow`))
            eL(i, { replace: !0, state: { ...eG.state, ownershipViewer: eK } })
          }),
          (L[37] = eG.state),
          (L[38] = eO),
          (L[39] = eL),
          (L[40] = eK),
          (L[41] = y))
        : (y = L[41])
      let e9 = y
      L[42] !== ex || L[43] !== ej || L[44] !== e2 || L[45] !== e$ || L[46] !== e9
        ? ((b = function () {
            ;(e2 && ej.cancelQueries({ queryKey: e$, exact: !0 }),
              e9(null),
              ej.invalidateQueries({ queryKey: ["business-profiles", ex, "list"] }))
          }),
          (L[42] = ex),
          (L[43] = ej),
          (L[44] = e2),
          (L[45] = e$),
          (L[46] = e9),
          (L[47] = b))
        : (b = L[47])
      let te = b
      if (
        (L[48] !== ex || L[49] !== Q || L[50] !== ej || L[51] !== eO || L[52] !== eL || L[53] !== ew
          ? ((x = () => {
              ;(Q?.(), ej.invalidateQueries({ queryKey: ["business-profiles", ex, "creations", ew] }))
              let e = new URLSearchParams(eO)
              ;(e.set("create", "1"), e.delete("q"), eL(e))
            }),
            (L[48] = ex),
            (L[49] = Q),
            (L[50] = ej),
            (L[51] = eO),
            (L[52] = eL),
            (L[53] = ew),
            (L[54] = x))
          : (x = L[54]),
        L[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, s.jsx)(eE.I, { asset: eS.M })),
            (j = (0, s.jsx)(K.A, { id: "businessProfiles.list.create", defaultMessage: "Add" })),
            (L[55] = w),
            (L[56] = j))
          : ((w = L[55]), (j = L[56])),
        L[57] !== x
          ? ((k = (0, s.jsxs)(J.d, {
              color: "primary",
              size: "addAction",
              radius: "full",
              onClick: x,
              children: [w, j],
            })),
            (L[57] = x),
            (L[58] = k))
          : (k = L[58]),
        L[59] === Symbol.for("react.memo_cache_sentinel") ? ((P = (0, s.jsx)(eC.R, {})), (L[59] = P)) : (P = L[59]),
        L[60] !== te || L[61] !== e5 || L[62] !== e7 || L[63] !== e2 || L[64] !== e6 || L[65] !== e4 || L[66] !== eQ
          ? ((S =
              e2 &&
              (e7 || e4) &&
              (e4 && !e7
                ? (0, s.jsx)(e1.W, { onBack: te, onRetry: () => void e6() })
                : (0, s.jsx)(ez.x, {
                    preview: e5 && (0, s.jsx)(eU.Y0, { business: e5, verified: "dispute" === eQ }),
                    onClose: te,
                  }))),
            (L[60] = te),
            (L[61] = e5),
            (L[62] = e7),
            (L[63] = e2),
            (L[64] = e6),
            (L[65] = e4),
            (L[66] = eQ),
            (L[67] = S))
          : (S = L[67]),
        L[68] !== ex ||
        L[69] !== te ||
        L[70] !== eY ||
        L[71] !== eB?.returnCase ||
        L[72] !== eB?.reuseDetails ||
        L[73] !== ew
          ? ((I =
              eY &&
              (0, s.jsx)(eR.U, {
                claim: !0,
                profileId: eY.business_profile_id,
                onClose: te,
                children: (0, s.jsx)(
                  tl,
                  { business: eY, reuseDetails: eB?.reuseDetails, returnCase: eB?.returnCase, onClose: te },
                  `${ex}:${ew}:${eY.business_profile_id}:${eB?.returnCase?.flowId ?? eY.current_request?.verification_workflow_id}`,
                ),
              })),
            (L[68] = ex),
            (L[69] = te),
            (L[70] = eY),
            (L[71] = eB?.returnCase),
            (L[72] = eB?.reuseDetails),
            (L[73] = ew),
            (L[74] = I))
          : (I = L[74]),
        L[75] !== X || L[76] !== Y || L[77] !== eg || L[78] !== ei || L[79] !== ec || L[80] !== en || L[81] !== ea
          ? ((M =
              !eg || ec || ei || en
                ? null
                : (0, s.jsx)(
                    eN.D,
                    { hasNextPage: Y, isFetchingNextPage: ei, loadingPlaceholder: null, onLoadNextPage: ea },
                    X,
                  )),
            (L[75] = X),
            (L[76] = Y),
            (L[77] = eg),
            (L[78] = ei),
            (L[79] = ec),
            (L[80] = en),
            (L[81] = ea),
            (L[82] = M))
          : (M = L[82]),
        L[83] !== M
          ? ((C = (0, s.jsx)("div", { className: "sticky top-0", children: M })), (L[83] = M), (L[84] = C))
          : (C = L[84]),
        L[85] !== ef || L[86] !== el || L[87] !== Q || L[88] !== eO || L[89] !== eL)
      ) {
        let e
        ;(L[91] !== ef || L[92] !== Q || L[93] !== eO || L[94] !== eL
          ? ((e = (e) => {
              let { draftId: t, name: i, businessType: n, expiration: r, domainVerificationPending: a } = e
              return (0, s.jsx)(
                eJ,
                {
                  name:
                    i ||
                    ef.formatMessage({
                      id: "businessProfiles.list.untitledDraft",
                      defaultMessage: "Business profile draft",
                    }),
                  businessType: n,
                  description: a
                    ? (0, s.jsx)(K.A, {
                        id: "businessProfiles.list.domainVerificationPending",
                        defaultMessage: "Domain verification pending",
                      })
                    : void 0,
                  status: (0, s.jsxs)(s.Fragment, {
                    children: [
                      r
                        ? (0, s.jsx)(eE.I, {
                            asset: eP.G,
                            className: "neutral" === r.tone ? "shrink-0 text-secondary" : "shrink-0",
                            "aria-hidden": !0,
                          })
                        : null,
                      (0, s.jsx)(K.A, { id: "businessProfiles.list.localDraft", defaultMessage: "Draft" }),
                    ],
                  }),
                  statusTone: r?.tone ?? "neutral",
                  statusTooltip: r
                    ? (function (e, { deadline: t, observedAt: i }) {
                        let s = (0, eT.f$)(new Date(t), new Date(i)),
                          n = Intl.DateTimeFormat().resolvedOptions().timeZone,
                          r = e.formatTime(t, { hour: "numeric", minute: "2-digit", timeZone: n }),
                          a =
                            s <= 1
                              ? e.formatMessage(
                                  {
                                    id: "businessProfiles.list.creationSessionRelativeDeadline",
                                    defaultMessage: "{time} {day}",
                                  },
                                  { time: r, day: e.formatRelativeTime(s, "day", { numeric: "auto" }) },
                                )
                              : e.formatMessage(
                                  {
                                    id: "businessProfiles.list.creationSessionCalendarDeadline",
                                    defaultMessage: "{time} on {date}",
                                  },
                                  { time: r, date: e.formatDate(t, { month: "short", day: "numeric", timeZone: n }) },
                                )
                        return e.formatMessage(
                          {
                            id: "businessProfiles.list.creationSessionExpiryTooltip",
                            defaultMessage:
                              "Finish creating your business by {deadline}, or you\u2019ll need to start again.",
                          },
                          { deadline: a },
                        )
                      })(ef, r)
                    : void 0,
                  onOpen: () => {
                    Q?.()
                    let e = new URLSearchParams(eO)
                    ;(e.set("create", "1"), e.set("creation_session", "1"), e.set("creation_draft", t), eL(e))
                  },
                },
                t,
              )
            }),
            (L[91] = ef),
            (L[92] = Q),
            (L[93] = eO),
            (L[94] = eL),
            (L[95] = e))
          : (e = L[95]),
          (T = el.map(e)),
          (L[85] = ef),
          (L[86] = el),
          (L[87] = Q),
          (L[88] = eO),
          (L[89] = eL),
          (L[90] = T))
      } else T = L[90]
      ;(L[96] !== Q || L[97] !== et
        ? ((E = et && (0, s.jsx)(e0, { creations: et.visibleCreations, onRetry: et.retry, onCreate: Q })),
          (L[96] = Q),
          (L[97] = et),
          (L[98] = E))
        : (E = L[98]),
        L[99] !== ed ? ((N = ed ? (0, s.jsx)(Z.Bz, {}) : null), (L[99] = ed), (L[100] = N)) : (N = L[100]))
      let tt = ei || ec
      return (
        L[101] !== ex ||
        L[102] !== V ||
        L[103] !== ef ||
        L[104] !== ek ||
        L[105] !== eY ||
        L[106] !== ej ||
        L[107] !== eu ||
        L[108] !== eO ||
        L[109] !== e9 ||
        L[110] !== et?.managedProfileNames ||
        L[111] !== ew
          ? ((D = (e, t) => {
              let i,
                n,
                r = "viewer" !== e.relationship && e.can_manage,
                a = r || !0 === e.access_revoked || "claim_pending" === e.relationship,
                o = e.profile_type ?? e.business_type,
                l =
                  ("Business profile draft" === e.display_name &&
                    et?.managedProfileNames?.get(e.business_profile_id)) ||
                  e.display_name,
                d = null
              if (e.access_revoked)
                d = (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(H.$Rp, {}),
                    (0, s.jsx)(K.A, { id: "businessProfiles.list.accessRemoved", defaultMessage: "Access removed" }),
                  ],
                })
              else if ("viewer" === e.relationship)
                d = (0, s.jsx)(K.A, { id: "businessProfiles.list.readOnly", defaultMessage: "Read-only" })
              else if (r || "claim_pending" !== e.relationship)
                r
                  ? !0 === e.creation_publication_paused &&
                    ((i = "neutral"),
                    (d = (0, s.jsx)(K.A, { id: "businessProfiles.list.unpublishedDraft", defaultMessage: "Draft" })))
                  : (d = (0, s.jsx)(K.A, { id: "businessProfiles.list.unavailable", defaultMessage: "Unavailable" }))
              else {
                i = "neutral"
                let t = e.current_request
                t?.kind === "claim" && "under_review" === t.status
                  ? ((d = (0, s.jsx)(K.A, {
                      id: "businessProfiles.list.claimUnderReview",
                      defaultMessage: "Claim under review",
                    })),
                    (n = ef.formatMessage({
                      id: "businessProfiles.list.claimUnderReviewTooltip",
                      defaultMessage: "OpenAI is reviewing your claim. No action is needed.",
                    })))
                  : t?.kind === "dispute" && "under_review" === t.status
                    ? (d = (0, s.jsx)(K.A, {
                        id: "businessProfiles.list.disputeUnderReview",
                        defaultMessage: "Dispute under review",
                      }))
                    : t?.kind === "claim"
                      ? ((d = (0, s.jsx)(K.A, {
                          id: "businessProfiles.list.claimInProgress",
                          defaultMessage: "Claim in progress",
                        })),
                        t?.status !== "needs_information" &&
                          (n = ef.formatMessage({
                            id: "businessProfiles.list.claimInProgressTooltip",
                            defaultMessage: "Open your claim to check its status or continue verification.",
                          })))
                      : (d = (0, s.jsx)(K.A, { id: "businessProfiles.list.pending", defaultMessage: "Pending" }))
              }
              return (0, s.jsx)(
                "li",
                {
                  ref: t,
                  children: (0, s.jsx)(eJ, {
                    name: l,
                    businessType: o,
                    address: e.display_address,
                    website: e.website_url,
                    logoUrl: e.logo_url,
                    statusTone: i,
                    statusTooltip: n,
                    disabled: !a,
                    actions:
                      !r && e.access_revoked && null != e.access_revoked_at && null != ex
                        ? (0, s.jsx)(e3, { accountId: ex, business: e }, `${ex}:${ew}:${e.business_profile_id}`)
                        : void 0,
                    status: d,
                    onOpen: () => {
                      if ("viewer" === e.relationship) return
                      let t = (0, A.dk)(eO)
                      if (
                        ((r || "claim_pending" === e.relationship) && (0, A.Tk)(ew, t, e.business_profile_id),
                        r || e.access_revoked)
                      )
                        ek((0, eZ.Ds)(e.business_profile_id, V, "owner", t), {
                          state: { businessProfileEntry: "profile_switch" },
                        })
                      else if (
                        a &&
                        e.current_request?.business_profile_id != null &&
                        null != e.current_request.verification_workflow_id
                      )
                        e9(e)
                      else if (a) {
                        eY && e9(null)
                        let t = (0, eF.Jf)(eu, {
                          label: e.display_name,
                          content: (0, s.jsx)(eR.U, {
                            claim: !0,
                            profileId: e.business_profile_id,
                            onClose: () => t(),
                            children: (0, s.jsx)(
                              to,
                              {
                                profileId: e.business_profile_id,
                                profileType: o,
                                entityLookupId: e.entity_lookup_id,
                                onClose: () => t(),
                                onResume: (e) => {
                                  ;(t(), e9(e, !0))
                                },
                              },
                              e.business_profile_id,
                            ),
                          }),
                          onClose: () => {
                            ej.invalidateQueries({ queryKey: ["business-profiles", ex, "list"] })
                          },
                        })
                      }
                    },
                  }),
                },
                e.business_profile_id,
              )
            }),
            (L[101] = ex),
            (L[102] = V),
            (L[103] = ef),
            (L[104] = ek),
            (L[105] = eY),
            (L[106] = ej),
            (L[107] = eu),
            (L[108] = eO),
            (L[109] = e9),
            (L[110] = et?.managedProfileNames),
            (L[111] = ew),
            (L[112] = D))
          : (D = L[112]),
        L[113] !== ex || L[114] !== B || L[115] !== W || L[116] !== tt || L[117] !== D || L[118] !== ew
          ? ((q = (0, s.jsx)(e8, { accountId: ex, userId: ew, businesses: B, pages: W, isBusy: tt, renderRow: D })),
            (L[113] = ex),
            (L[114] = B),
            (L[115] = W),
            (L[116] = tt),
            (L[117] = D),
            (L[118] = ew),
            (L[119] = q))
          : (q = L[119]),
        L[120] !== ei || L[121] !== ep || L[122] !== em || L[123] !== eh
          ? ((F = eh
              ? (0, s.jsxs)("div", {
                  role: "alert",
                  className: "mt-4 flex items-center justify-between gap-4",
                  children: [
                    (0, s.jsx)(K.A, {
                      id: "businessProfiles.list.loadMoreError",
                      defaultMessage: "Couldn\u2019t load more businesses",
                    }),
                    (0, s.jsx)(J.d, {
                      color: "secondary",
                      loading: em || ei,
                      disabledAppearance: "unchanged",
                      onClick: () => ep(),
                      children: (0, s.jsx)(K.A, { id: "businessProfiles.retry", defaultMessage: "Try again" }),
                    }),
                  ],
                })
              : null),
            (L[120] = ei),
            (L[121] = ep),
            (L[122] = em),
            (L[123] = eh),
            (L[124] = F))
          : (F = L[124]),
        L[125] !== Y || L[126] !== eg || L[127] !== ei || L[128] !== en || L[129] !== ed
          ? ((R =
              Y && !en && !ed && eg && ei
                ? (0, s.jsx)("div", {
                    className: "mt-4 flex justify-center",
                    children: (0, s.jsx)(eD.y, { className: "icon-xs text-secondary" }),
                  })
                : null),
            (L[125] = Y),
            (L[126] = eg),
            (L[127] = ei),
            (L[128] = en),
            (L[129] = ed),
            (L[130] = R))
          : (R = L[130]),
        L[131] !== e_ || L[132] !== ev || L[133] !== ey || L[134] !== eb
          ? ((O =
              e_ || ev
                ? (0, s.jsx)("div", {
                    className: "mt-4 flex justify-center",
                    children: (0, s.jsx)(J.d, {
                      color: "secondary",
                      loading: null == ey && null == eb,
                      onClick: () => {
                        ;(ey?.(), eb?.())
                      },
                      children: (0, s.jsx)(K.A, { id: "businessProfiles.list.loadMore", defaultMessage: "Load more" }),
                    }),
                  })
                : null),
            (L[131] = e_),
            (L[132] = ev),
            (L[133] = ey),
            (L[134] = eb),
            (L[135] = O))
          : (O = L[135]),
        L[136] !== C ||
        L[137] !== T ||
        L[138] !== E ||
        L[139] !== N ||
        L[140] !== q ||
        L[141] !== F ||
        L[142] !== R ||
        L[143] !== O
          ? ((U = (0, s.jsxs)("div", { className: "flex flex-col", children: [C, T, E, N, q, F, R, O] })),
            (L[136] = C),
            (L[137] = T),
            (L[138] = E),
            (L[139] = N),
            (L[140] = q),
            (L[141] = F),
            (L[142] = R),
            (L[143] = O),
            (L[144] = U))
          : (U = L[144]),
        L[145] !== k || L[146] !== S || L[147] !== I || L[148] !== U
          ? ((z = (0, s.jsxs)($.p, { action: k, children: [P, S, I, U] })),
            (L[145] = k),
            (L[146] = S),
            (L[147] = I),
            (L[148] = U),
            (L[149] = z))
          : (z = L[149]),
        z
      )
    }
    var tc = i("tVSU"),
      tu = i("ntZH"),
      tf = i("vjY3"),
      tp = i("hxkE")
    ;(i("Fo5J"), i("DUzD"), i("kArL"), i("meUz"), i("sqUo"), i("BOYr"))
    var tm = i("oZQC"),
      th = i("ho5V")
    function tg(e) {
      let t,
        i,
        r,
        a = (0, n.c)(7)
      return (
        a[0] !== e.canGoBack
          ? ((t =
              !e.canGoBack && (0, s.jsx)("div", { className: "shrink-0 px-3 pt-3", children: (0, s.jsx)(ek.G, {}) })),
            (a[0] = e.canGoBack),
            (a[1] = t))
          : (t = a[1]),
        a[2] !== e ? ((i = (0, s.jsx)(tp.Y, { ...e })), (a[2] = e), (a[3] = i)) : (i = a[3]),
        a[4] !== t || a[5] !== i
          ? ((r = (0, s.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col", children: [t, i] })),
            (a[4] = t),
            (a[5] = i),
            (a[6] = r))
          : (r = a[6]),
        r
      )
    }
    let t_ = (0, u._)(() =>
      Promise.all([
        i.e(673131),
        i.e(621070),
        i.e(587936),
        i.e(210706),
        i.e(318917),
        i.e(357381),
        i.e(627363),
        i.e(873725),
        i.e(962824),
        i.e(297898),
        i.e(201283),
        i.e(517752),
        i.e(52939),
        i.e(367603),
      ])
        .then(() => i("U89L"))
        .then((e) => e.BusinessProfileReadOnlyManager),
    )
    function tv(e) {
      let t,
        i,
        r,
        l,
        u,
        f,
        h,
        _,
        v,
        y,
        b,
        x = (0, n.c)(63),
        { pendingSection: w } = e,
        S = (0, a.gh)(p.u),
        { accountId: M, userId: D, isLoading: q } = (0, c.As)(),
        { profileId: R } = (0, d.g)(),
        [O] = (0, d.ok)(),
        z = (0, d.Zp)(),
        L = (0, d.zy)()
      x[0] !== O ? ((t = (0, eZ.x1)(O)), (x[0] = O), (x[1] = t)) : (t = x[1])
      let B = t,
        W = "admin_view" === B,
        G = (0, d.RQ)(`${g.CM}/shopify/connect`),
        K = (0, d.RQ)("/business-profiles/shopify/connect"),
        Q = (0, d.RQ)(`${g.CM}/:profileId/agent`),
        V = (0, d.RQ)(`${g.CM}/:profileId/chats`),
        H = (0, a._U)(m.JW, g.BQ),
        Y = (0, a._U)(m.dx, g.BQ),
        $ = (0, a._U)(m.JW, g.iL),
        J = (0, a._U)(m.dx, g.iL),
        X = W ? g.uc : g.uu,
        ee = (0, a._U)(m.JW, X),
        et = (0, a._U)(m.dx, X),
        ei = (0, a.Ul)(m.RS)
      ;(x[2] !== S
        ? ((i = () => (0, th.rD)(S)), (r = [S]), (x[2] = S), (x[3] = i), (x[4] = r))
        : ((i = x[3]), (r = x[4])),
        (0, o.useEffect)(i, r),
        x[5] !== O ? ((l = O.toString()), (x[5] = O), (x[6] = l)) : (l = x[6]))
      let es = l
      if (
        (x[7] !== M ||
        x[8] !== q ||
        x[9] !== es ||
        x[10] !== L.hash ||
        x[11] !== L.pathname ||
        x[12] !== z ||
        x[13] !== R ||
        x[14] !== S ||
        x[15] !== D
          ? ((u = () => {
              let e = new URLSearchParams(es)
              if (q || null == M || null == D || null == R || !e.has(E)) return
              let t = { accountId: M, userId: D, profileId: R },
                i = (function (e, t) {
                  if (!t.has(E)) return null
                  try {
                    let i = window.sessionStorage.getItem(T)
                    if (null == i || 1 !== t.getAll(E).length) return null
                    let s = N.safeParse(JSON.parse(i))
                    if (!s.success) return null
                    let n = s.data
                    if (n.token !== t.get(E)) return null
                    return (
                      window.sessionStorage.removeItem(T),
                      n.path === window.location.pathname &&
                      n.expiresAt > Date.now() &&
                      n.expiresAt <= Date.now() + 6e5 &&
                      (0, C.s)(n, e) &&
                      n.profileId === e.profileId
                        ? {
                            adAccountId: n.adAccountId,
                            ...(!0 === n.addAdAccountAdmins ? { addAdAccountAdmins: !0 } : {}),
                            ...(!0 === n.connectSecondary ? { connectSecondary: !0 } : {}),
                            ...(null == n.action ? {} : { action: n.action }),
                            ...(null == n.submission ? {} : { submission: n.submission }),
                            ...(null == n.attemptId ? {} : { attemptId: n.attemptId }),
                            ...(null == n.adsManagerFlowId ? {} : { adsManagerFlowId: n.adsManagerFlowId }),
                          }
                        : null
                    )
                  } catch {
                    return (
                      !(function () {
                        try {
                          window.sessionStorage.removeItem(T)
                        } catch {}
                      })(),
                      null
                    )
                  }
                })(t, e),
                s = i?.adAccountId
              if (null != s && (i?.addAdAccountAdmins === !0 || i?.connectSecondary === !0))
                try {
                  ;(0, I.Eg)(S, t, s, i.addAdAccountAdmins, i)
                } catch {}
              ;(e.delete(E),
                z({ pathname: L.pathname, search: e.toString(), hash: L.hash }, { replace: !0 }),
                null != s &&
                  (0, U.s)(S, t, { operation: "sign_in", outcome: "returned", surface: "connect", ad_account_id: s }),
                null != s &&
                  null == S.get(I.Vq) &&
                  S.set(I.Vq, {
                    authority: t,
                    confirming: !0,
                    preferredAdAccountId: s,
                    resumedFromSignIn: !0,
                    handoff: i?.adsManagerFlowId == null ? void 0 : (0, A.N5)(D, R, i.adsManagerFlowId),
                  }))
            }),
            (f = [q, M, D, R, es, S, z, L.pathname, L.hash]),
            (x[7] = M),
            (x[8] = q),
            (x[9] = es),
            (x[10] = L.hash),
            (x[11] = L.pathname),
            (x[12] = z),
            (x[13] = R),
            (x[14] = S),
            (x[15] = D),
            (x[16] = u),
            (x[17] = f))
          : ((u = x[16]), (f = x[17])),
        (0, o.useEffect)(u, f),
        x[18] !== M ||
        x[19] !== q ||
        x[20] !== es ||
        x[21] !== L.hash ||
        x[22] !== L.pathname ||
        x[23] !== z ||
        x[24] !== R ||
        x[25] !== S ||
        x[26] !== D
          ? ((h = () => {
              let e = new URLSearchParams(es)
              if (q || null == M || null == D || null == R || !e.has(k.rc)) return
              let t = { accountId: M, userId: D, profileId: R },
                i = (0, k.dS)(t, e)
              ;(e.delete(k.rc),
                z({ pathname: L.pathname, search: e.toString(), hash: L.hash }, { replace: !0 }),
                null != i && null == S.get(I.Vq) && S.set(I.Vq, { authority: t, confirming: !1, lifecycle: i }))
            }),
            (_ = [q, M, D, R, es, S, z, L.pathname, L.hash]),
            (x[18] = M),
            (x[19] = q),
            (x[20] = es),
            (x[21] = L.hash),
            (x[22] = L.pathname),
            (x[23] = z),
            (x[24] = R),
            (x[25] = S),
            (x[26] = D),
            (x[27] = h),
            (x[28] = _))
          : ((h = x[27]), (_ = x[28])),
        (0, o.useEffect)(h, _),
        x[29] !== M ||
        x[30] !== W ||
        x[31] !== q ||
        x[32] !== ee ||
        x[33] !== et ||
        x[34] !== es ||
        x[35] !== S ||
        x[36] !== D
          ? ((y = () => {
              if (!q && ee && !et && !W && null != D && null != M) {
                let e = (0, A.UW)(D, new URLSearchParams(es))
                ;(0, P.DN)(
                  S,
                  { userId: D, accountId: M },
                  e,
                  "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_HUB_ARRIVED",
                )
              }
            }),
            (v = [q, ee, et, W, D, M, es, S]),
            (x[29] = M),
            (x[30] = W),
            (x[31] = q),
            (x[32] = ee),
            (x[33] = et),
            (x[34] = es),
            (x[35] = S),
            (x[36] = D),
            (x[37] = v),
            (x[38] = y))
          : ((v = x[37]), (y = x[38])),
        (0, o.useEffect)(y, v),
        q || et || (!ee && ei) || (null != V && !W && (Y || (!H && ei))) || (!W && null != Q && (J || (!$ && ei))))
      ) {
        let e,
          t = null == R ? "list" : "dashboard"
        return (x[39] !== t ? ((e = (0, s.jsx)(Z.v4, { variant: t })), (x[39] = t), (x[40] = e)) : (e = x[40]), e)
      }
      if (!ee || null == M) {
        let e
        return (x[41] !== W ? ((e = (0, s.jsx)(tf.CV, { readOnly: W })), (x[41] = W), (x[42] = e)) : (e = x[42]), e)
      }
      if (W) {
        let e
        return (
          x[43] !== B || x[44] !== M || x[45] !== W || x[46] !== w || x[47] !== R || x[48] !== D
            ? ((e =
                null == D || null == R
                  ? (0, s.jsx)(tf.CV, { readOnly: W })
                  : (0, s.jsx)(
                      j,
                      {
                        value: { mode: B, accountId: M, userId: D, profileId: R },
                        children: (0, s.jsx)(t_, {
                          access: { accountId: M, userId: D },
                          profileId: R,
                          pendingSection: w,
                        }),
                      },
                      `${B}:${M}:${D}:${R}`,
                    )),
              (x[43] = B),
              (x[44] = M),
              (x[45] = W),
              (x[46] = w),
              (x[47] = R),
              (x[48] = D),
              (x[49] = e))
            : (e = x[49]),
          e
        )
      }
      if (null != Q && !$ && null != R) {
        let e, t, i
        return (
          x[50] !== R ? ((e = (0, eZ.Ds)(R)), (x[50] = R), (x[51] = e)) : (e = x[51]),
          x[52] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = { businessProfileEntry: "default_landing" }), (x[52] = t))
            : (t = x[52]),
          x[53] !== e
            ? ((i = (0, s.jsx)(d.C5, { replace: !0, to: e, state: t })), (x[53] = e), (x[54] = i))
            : (i = x[54]),
          i
        )
      }
      if (null != G || null != K) {
        let e
        return (x[55] !== W ? ((e = (0, s.jsx)(tf.CV, { readOnly: W })), (x[55] = W), (x[56] = e)) : (e = x[56]), e)
      }
      return (
        x[57] !== B || x[58] !== M || x[59] !== w || x[60] !== R || x[61] !== D
          ? ((b =
              null == R
                ? (0, s.jsx)(ty, { accountId: M, userId: D }, `${M}:${D}`)
                : (0, s.jsx)(
                    F,
                    {
                      accountId: M,
                      userId: D,
                      profileId: R,
                      children: (0, s.jsx)(tc.n, { accountId: M, profileId: R, pendingSection: w }),
                    },
                    `${B}:${M}:${D}:${R}`,
                  )),
            (x[57] = B),
            (x[58] = M),
            (x[59] = w),
            (x[60] = R),
            (x[61] = D),
            (x[62] = b))
          : (b = x[62]),
        b
      )
    }
    function ty(e) {
      let t,
        i,
        c,
        u,
        m,
        v,
        y,
        b,
        x,
        w,
        j,
        k,
        P,
        I,
        M,
        C,
        T,
        E,
        N,
        D,
        q,
        F,
        R,
        U,
        B,
        W,
        G,
        K,
        Q,
        V,
        H = (0, n.c)(171),
        { accountId: Y, userId: $ } = e,
        J = (0, a.gh)(p.u),
        X = (0, r.jE)(),
        ee = (0, l.A)(),
        { key: et, state: ei } = (0, d.zy)(),
        es = ei?.deletedDraftProfileId
      H[0] !== Y || H[1] !== es || H[2] !== et || H[3] !== J || H[4] !== $
        ? ((t = () => {
            let e = J.get(z.bQ)
            return null != e && e.profileId === es && e.accountId === Y && e.userId === $
              ? { deletion: e, locationKey: et }
              : null
          }),
          (H[0] = Y),
          (H[1] = es),
          (H[2] = et),
          (H[3] = J),
          (H[4] = $),
          (H[5] = t))
        : (t = H[5])
      let [en] = (0, o.useState)(t),
        er = en?.locationKey === et ? en.deletion : null
      ;(H[6] !== Y || H[7] !== er || H[8] !== ee || H[9] !== X || H[10] !== J || H[11] !== $
        ? ((i = () => {
            null != er &&
              J.get(z.bQ) === er &&
              (J.set(z.bQ, null),
              (0, z.NZ)(X, Y, $, er.profileId),
              J.get(f.Id).success(
                ee.formatMessage({
                  id: "businessProfiles.actions.deleteDraft.success",
                  defaultMessage: "Draft deleted",
                }),
                { position: "top-center", variant: "chatgptSuccess", hasCloseButton: !0 },
              ))
          }),
          (c = [Y, er, ee, X, J, $]),
          (H[6] = Y),
          (H[7] = er),
          (H[8] = ee),
          (H[9] = X),
          (H[10] = J),
          (H[11] = $),
          (H[12] = i),
          (H[13] = c))
        : ((i = H[12]), (c = H[13])),
        (0, o.useEffect)(i, c))
      let [ea] = (0, d.ok)()
      H[14] !== ea ? ((u = (0, A.dk)(ea)), (H[14] = ea), (H[15] = u)) : (u = H[15])
      let eo = u
      H[16] !== ea ? ((m = ea.get("tab")), (H[16] = ea), (H[17] = m)) : (m = H[17])
      let el = "products" === m
      H[18] !== ea ? ((v = ea.get("entry")), (H[18] = ea), (H[19] = v)) : (v = H[19])
      let ed = "rail" === v
      H[20] !== ea ? ((y = (0, _.Bl)(ea)), (H[20] = ea), (H[21] = y)) : (y = H[21])
      let ec = y
      H[22] !== ea ? ((b = (0, tm.l)(ea)), (H[22] = ea), (H[23] = b)) : (b = H[23])
      let eu = b
      H[24] !== Y || H[25] !== ec || H[26] !== $
        ? ((x = { accountId: Y, userId: $, landing: ec }), (H[24] = Y), (H[25] = ec), (H[26] = $), (H[27] = x))
        : (x = H[27])
      let ef = (0, a._U)(S.v, x)
      H[28] !== Y || H[29] !== ec || H[30] !== eu
        ? ((w = { accountId: Y, landing: ec, parallel: eu }), (H[28] = Y), (H[29] = ec), (H[30] = eu), (H[31] = w))
        : (w = H[31])
      let { query: em, tenant: eh, businesses: eg, soleBusiness: e_, needsNextPage: ev } = (0, a._U)(O.t, w)
      H[32] !== eg ? ((j = eg ?? []), (H[32] = eg), (H[33] = j)) : (j = H[33])
      let ey = j,
        {
          data: eb,
          error: ex,
          isError: ew,
          isFetching: ek,
          isFetchNextPageError: eA,
          isFetchingNextPage: eP,
          hasNextPage: eS,
          fetchNextPage: eI,
          refetch: eM,
        } = em,
        eC = eh?.isPending === !0,
        eT = eh?.isError === !0,
        eE = eh?.hasNextPage === !0
      H[34] === Symbol.for("react.memo_cache_sentinel") ? ((k = (0, tm.t)()), (H[34] = k)) : (k = H[34])
      let eN = k,
        [eD, eq] = (0, o.useState)(),
        [eF, eR] = (0, o.useState)(!1)
      H[35] !== ea
        ? ((P =
            "1" === ea.get("create") || ea.has("creation") || "1" === ea.get("creation_session") || ea.has("claim")),
          (H[35] = ea),
          (H[36] = P))
        : (P = H[36])
      let eO = P,
        eU = !ed && !el && !eO,
        [ez, eL] = (0, o.useState)(),
        eB = em.isPending && eO && ez?.claimId === ea.get("claim") ? ez : void 0,
        eW =
          null != $ &&
          (eF || eB?.publicOnly === !0 || (ew && (0, tu.O)(ex))) &&
          !ea.has("tab") &&
          !ea.has("section") &&
          !ea.has("select")
      ;(H[37] !== ey || H[38] !== ew || H[39] !== ek || H[40] !== eg || H[41] !== ev || H[42] !== ed
        ? ((I = ed
            ? { managedProfileIds: (0, L.U0)(ey), resolvingManagedProfiles: !ew && (null == eg || ek || ev) }
            : void 0),
          (H[37] = ey),
          (H[38] = ew),
          (H[39] = ek),
          (H[40] = eg),
          (H[41] = ev),
          (H[42] = ed),
          (H[43] = I))
        : (I = H[43]),
        H[44] !== eU || H[45] !== ey
          ? ((M = eU ? (0, L.U0)(ey) : void 0), (H[44] = eU), (H[45] = ey), (H[46] = M))
          : (M = H[46]))
      let eG = er?.reuseCreationList
      H[47] !== eu || H[48] !== M || H[49] !== eG
        ? ((C = { hideApproved: eu, browseManagedProfileIds: M, reusePrefetchedList: eG }),
          (H[47] = eu),
          (H[48] = M),
          (H[49] = eG),
          (H[50] = C))
        : (C = H[50])
      let eK = (0, L.nx)(el || eW ? null : Y, eO && !ed, I, C),
        { drafts: eQ, loading: eV } = (0, L.L9)(ec && !eW ? Y : null, $),
        eH = eQ.length > 0 || "present" === eK.status || "atDraftLimit" === eK.status
      H[51] !== ey || H[52] !== eH
        ? ((T = eH || ey.length >= 2 || ey.some(tw)), (H[51] = ey), (H[52] = eH), (H[53] = T))
        : (T = H[53])
      let eY = T
      H[54] !== ey || H[55] !== eo || H[56] !== ef.ready || H[57] !== ef.records || H[58] !== ec
        ? ((E = ec
            ? ef.ready
            : ef.records.filter(
                (e) =>
                  (null == eo || e.flowId === eo) &&
                  ey.some(
                    (t) =>
                      t.business_profile_id === e.businessProfileId &&
                      "viewer" !== t.relationship &&
                      t.can_manage &&
                      !t.access_revoked &&
                      "claim_pending" !== t.relationship,
                  ),
              )),
          (H[54] = ey),
          (H[55] = eo),
          (H[56] = ef.ready),
          (H[57] = ef.records),
          (H[58] = ec),
          (H[59] = E))
        : (E = H[59])
      let e$ = E,
        eJ = ef.loading || 1 === e$.length
      if (
        (H[60] !== eI || H[61] !== ew || H[62] !== ek || H[63] !== eY || H[64] !== ev || H[65] !== ed || H[66] !== eJ
          ? ((N = () => {
              !ed || eN || eJ || eY || !ev || ek || ew || eI()
            }),
            (D = [eI, ew, ek, eY, ev, ed, eN, eJ]),
            (H[60] = eI),
            (H[61] = ew),
            (H[62] = ek),
            (H[63] = eY),
            (H[64] = ev),
            (H[65] = ed),
            (H[66] = eJ),
            (H[67] = N),
            (H[68] = D))
          : ((N = H[67]), (D = H[68])),
        (0, o.useEffect)(N, D),
        eW)
      ) {
        let e, t
        return (
          H[69] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (e) => eL({ claimId: e, publicOnly: !0 })), (H[69] = e))
            : (e = H[69]),
          H[70] !== eM
            ? ((t = (0, s.jsx)(tg, {
                canGoBack: !1,
                onSearchNavigation: e,
                recheckPrivateAccess: async () => {
                  ;(eR(!0),
                    await eM({ throwOnError: !0 }).finally(() => {
                      eR(!1)
                    }))
                },
                useCanonicalSearch: !0,
              })),
              (H[70] = eM),
              (H[71] = t))
            : (t = H[71]),
          t
        )
      }
      let eX = ew || eT,
        e0 = null != eh && eS && !ew,
        e1 = ey.length > 0 || eH || e0,
        e2 =
          eU &&
          (em.isSuccess || eh?.isSuccess === !0) &&
          ("unknown" === eK.status || "refreshing" === eK.status || "moreAvailable" === eK.status),
        e5 = null != eh && (em.isPending || eC || (eE && !eT))
      H[72] !== ey.length || H[73] !== eb || H[74] !== eS || H[75] !== ew || H[76] !== em.dataUpdatedAt || H[77] !== eh
        ? ((q =
            null != eb && eS && (null == eh ? ey.length : eb.pages.reduce(tx, 0)) < 10 && eb.pages.length < 3 && !ew
              ? em.dataUpdatedAt
              : void 0),
          (H[72] = ey.length),
          (H[73] = eb),
          (H[74] = eS),
          (H[75] = ew),
          (H[76] = em.dataUpdatedAt),
          (H[77] = eh),
          (H[78] = q))
        : (q = H[78])
      let e3 = q,
        e4 = eU && 0 === ey.length && (em.isPending || e5 || null != e3)
      H[79] !== eI || H[80] !== ew || H[81] !== eA || H[82] !== eM || H[83] !== eh || H[84] !== eT
        ? ((F = () => {
            let e = eA ? eI : eM
            if (null == eh) return e()
            let t = eh.isFetchNextPageError ? eh.fetchNextPage : eh.refetch
            return Promise.all([ew ? e() : void 0, eT ? t() : void 0])
          }),
          (H[79] = eI),
          (H[80] = ew),
          (H[81] = eA),
          (H[82] = eM),
          (H[83] = eh),
          (H[84] = eT),
          (H[85] = F))
        : (F = H[85])
      let e7 = F
      if (
        null == eh ? ew && ((!eA && null == eb) || h.FetchError.hasStatus(ex, 401, 403, 404)) : eX && !e5 && !e1 && !e2
      ) {
        let e,
          t,
          i = ex ?? eh?.error ?? null
        return (
          H[86] !== eM || H[87] !== e7 || H[88] !== eh
            ? ((e = () => void (null == eh ? eM() : e7())), (H[86] = eM), (H[87] = e7), (H[88] = eh), (H[89] = e))
            : (e = H[89]),
          H[90] !== i || H[91] !== e
            ? ((t = (0, s.jsx)(tf.iM, { error: i, onRetry: e })), (H[90] = i), (H[91] = e), (H[92] = t))
            : (t = H[92]),
          t
        )
      }
      if (e5 && !e1) {
        let e
        return (
          H[93] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(Z.v4, {})), (H[93] = e)) : (e = H[93]),
          e
        )
      }
      if (null == eg && null == eh && !(ec && eH) && eB?.publicOnly !== !1) {
        let e
        return (
          H[94] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(Z.v4, {})), (H[94] = e)) : (e = H[94]),
          e
        )
      }
      if (el) {
        let e, t
        return (
          H[95] !== ey ? ((e = ey.filter(tb)), (H[95] = ey), (H[96] = e)) : (e = H[96]),
          H[97] !== Y || H[98] !== eI || H[99] !== eS || H[100] !== ew || H[101] !== eP || H[102] !== e
            ? ((t = (0, s.jsx)(ep, {
                accountId: Y,
                businesses: e,
                hasMoreBusinesses: eS,
                loadingBusinesses: eP,
                businessesError: ew,
                onLoadBusinesses: eI,
              })),
              (H[97] = Y),
              (H[98] = eI),
              (H[99] = eS),
              (H[100] = ew),
              (H[101] = eP),
              (H[102] = e),
              (H[103] = t))
            : (t = H[103]),
          t
        )
      }
      if (
        !eN &&
        !eO &&
        "1" !== ea.get("select") &&
        !ew &&
        em.isSuccess &&
        (!ea.has("flow_id") || null != eo) &&
        1 === e$.length &&
        null != e$[0]
      ) {
        let e, t, i
        return (
          H[104] !== e$[0].businessProfileId || H[105] !== e$[0].flowId
            ? ((e = (0, eZ.Ds)(e$[0].businessProfileId, "insights", "owner", e$[0].flowId)),
              (H[104] = e$[0].businessProfileId),
              (H[105] = e$[0].flowId),
              (H[106] = e))
            : (e = H[106]),
          H[107] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = { businessProfileEntry: "default_landing" }), (H[107] = t))
            : (t = H[107]),
          H[108] !== e
            ? ((i = (0, s.jsx)(d.C5, { replace: !0, to: e, state: t })), (H[108] = e), (H[109] = i))
            : (i = H[109]),
          i
        )
      }
      if (ed && eN) {
        let e
        return (
          H[110] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(d.C5, { replace: !0, to: g.CM })), (H[110] = e))
            : (e = H[110]),
          e
        )
      }
      if (ed && ef.loading) {
        let e
        return (
          H[111] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(Z.v4, {})), (H[111] = e))
            : (e = H[111]),
          e
        )
      }
      if (!eO && !eY && !e0 && !e4 && ("loading" === eK.status || eV) && (0 === ey.length || (ed && 1 === ey.length))) {
        let e
        return (
          H[112] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(Z.v4, {})), (H[112] = e))
            : (e = H[112]),
          e
        )
      }
      H[113] !== er || H[114] !== ea || H[115] !== eD
        ? ((R = null != er || eD === ea.toString()), (H[113] = er), (H[114] = ea), (H[115] = eD), (H[116] = R))
        : (R = H[116])
      let e6 = R,
        e8 = eQ.length > 0 || ("empty" !== eK.status && (!e6 || "refreshing" !== eK.status))
      if (ed) {
        let e
        if (eY) {
          let e
          return (
            H[117] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(d.C5, { replace: !0, to: g.CM })), (H[117] = e))
              : (e = H[117]),
            e
          )
        }
        if ("refreshing" === eK.status || (!ew && (ek || ev))) {
          let e
          return (
            H[118] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(Z.v4, {})), (H[118] = e))
              : (e = H[118]),
            e
          )
        }
        return (
          H[119] !== e8 || H[120] !== e_
            ? ((e =
                e8 || null == e_
                  ? (0, s.jsx)(d.C5, { replace: !0, to: g.CM })
                  : (0, s.jsx)(d.C5, {
                      replace: !0,
                      to: (0, eZ.Ds)(e_.business_profile_id),
                      state: { businessProfileEntry: "default_landing" },
                    })),
              (H[119] = e8),
              (H[120] = e_),
              (H[121] = e))
            : (e = H[121]),
          e
        )
      }
      let e9 = ey.length > 0 || eS || eX || e8
      H[122] !== er ||
      H[123] !== e9 ||
      H[124] !== ek ||
      H[125] !== ec ||
      H[126] !== em.isSuccess ||
      H[127] !== eJ ||
      H[128] !== ea ||
      H[129] !== eK ||
      H[130] !== eh?.isFetching ||
      H[131] !== $
        ? ((U = function () {
            return (
              !(e9 || "empty" !== eK.status || !em.isSuccess || ek || eh?.isFetching) &&
              !eJ &&
              null == er &&
              (ec
                ? "invitations" !== ea.get("tab")
                : null != $ && !ea.has("claim") && !ea.has("creation") && !ea.has("creation_session"))
            )
          }),
          (H[122] = er),
          (H[123] = e9),
          (H[124] = ek),
          (H[125] = ec),
          (H[126] = em.isSuccess),
          (H[127] = eJ),
          (H[128] = ea),
          (H[129] = eK),
          (H[130] = eh?.isFetching),
          (H[131] = $),
          (H[132] = U))
        : (U = H[132])
      let te = U
      if (!e9 || eO) {
        let e,
          t,
          i,
          n = te()
        ;(H[133] !== ea ? ((e = () => eq(ea.toString())), (H[133] = ea), (H[134] = e)) : (e = H[134]),
          H[135] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (e) => eL({ claimId: e, publicOnly: !1 })), (H[135] = t))
            : (t = H[135]))
        let r = "loading" === eK.status,
          a = "atDraftLimit" === eK.status
        return (
          H[136] !== ey || H[137] !== e9 || H[138] !== n || H[139] !== e || H[140] !== r || H[141] !== a
            ? ((i = (0, s.jsx)(tg, {
                canGoBack: e9,
                welcomeEligible: n,
                onWelcomeShown: e,
                onSearchNavigation: t,
                businesses: ey,
                checkingDraftLimit: r,
                draftLimitReached: a,
                useCanonicalSearch: !0,
              })),
              (H[136] = ey),
              (H[137] = e9),
              (H[138] = n),
              (H[139] = e),
              (H[140] = r),
              (H[141] = a),
              (H[142] = i))
            : (i = H[142]),
          i
        )
      }
      H[143] !== ea ? ((B = (0, eZ.Uv)(ea.get("section"))), (H[143] = ea), (H[144] = B)) : (B = H[144])
      let tt = B
      ;(H[145] !== $
        ? ((W = null != $ && (0, s.jsx)(ej.IN, { flow: "hub", screen: "hub_profiles_list" })),
          (H[145] = $),
          (H[146] = W))
        : (W = H[146]),
        H[147] !== em.isSuccess || H[148] !== eh?.isSuccess
          ? ((G = em.isSuccess || eh?.isSuccess ? () => eL({ claimId: null, publicOnly: !1 }) : void 0),
            (H[147] = em.isSuccess),
            (H[148] = eh?.isSuccess),
            (H[149] = G))
          : (G = H[149]))
      let ti = ec ? eb?.pages : void 0,
        ts = ek && !eP
      return (
        H[150] !== eI ? ((K = () => void eI({ cancelRefetch: !1 })), (H[150] = eI), (H[151] = K)) : (K = H[151]),
        H[152] !== e3 ||
        H[153] !== ey ||
        H[154] !== tt ||
        H[155] !== eS ||
        H[156] !== ew ||
        H[157] !== eP ||
        H[158] !== eQ ||
        H[159] !== e7 ||
        H[160] !== eK ||
        H[161] !== e4 ||
        H[162] !== G ||
        H[163] !== ti ||
        H[164] !== ts ||
        H[165] !== K ||
        H[166] !== eT
          ? ((Q = (0, s.jsx)(td, {
              businesses: ey,
              localDrafts: eQ,
              onCreate: G,
              pages: ti,
              destination: tt,
              hasMore: eS,
              autoLoadMoreKey: e3,
              showProfileSkeleton: e4,
              setups: eK,
              isLoadingMore: eP,
              isRefreshing: ts,
              loadError: ew,
              tenantLoadError: eT,
              onLoadMore: K,
              onRetry: e7,
            })),
            (H[152] = e3),
            (H[153] = ey),
            (H[154] = tt),
            (H[155] = eS),
            (H[156] = ew),
            (H[157] = eP),
            (H[158] = eQ),
            (H[159] = e7),
            (H[160] = eK),
            (H[161] = e4),
            (H[162] = G),
            (H[163] = ti),
            (H[164] = ts),
            (H[165] = K),
            (H[166] = eT),
            (H[167] = Q))
          : (Q = H[167]),
        H[168] !== W || H[169] !== Q
          ? ((V = (0, s.jsxs)(s.Fragment, { children: [W, Q] })), (H[168] = W), (H[169] = Q), (H[170] = V))
          : (V = H[170]),
        V
      )
    }
    function tb(e) {
      return "viewer" !== e.relationship
    }
    function tx(e, t) {
      return e + t.businesses.length
    }
    function tw(e) {
      return !e.can_manage || e.access_revoked || "viewer" === e.relationship || "claim_pending" === e.relationship
    }
  },
  XEoY(e, t, i) {
    var s = i("eShZ")
    i.d(
      t,
      {},
      {
        a: function (e) {
          return s.FetchError.hasStatus(e, 401, 403, 404)
        },
      },
    )
  },
  X7jl(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("Uokk"),
      a = i("G6H4")
    i.d(
      t,
      {},
      {
        E: function (e) {
          let t,
            i,
            o,
            l,
            d,
            c,
            u,
            f,
            p = (0, n.c)(27),
            { code: m, issuePanel: h, hasExamples: g } = e,
            _ = void 0 !== h && h
          p[0] !== m
            ? ((t = (0, s.jsx)(r.A, {
                id: "businessProfiles.feeds.recovery.action",
                defaultMessage:
                  "{code, select, missing_required_column {Add each listed missing field and provide its value for each affected product. Use the input field names for your feed format} invalid_value {Use the guidance for each field to fix your file} invalid_gzip {Compress the original feed with gzip, confirm that it decompresses, then upload it again. Renaming a file to .gz does not compress it} invalid_sftp_directory_layout {Move the feed files directly into the SFTP root directory, without subfolders, then upload them again} other {Retry the upload. If it fails again, contact support with the upload ID}}",
                values: { code: m },
              })),
              (p[0] = m),
              (p[1] = t))
            : (t = p[1])
          let v = t,
            y = _ && void 0 !== g && g
          if (y) {
            let e
            ;(p[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(r.A, {
                  id: "businessProfiles.feeds.recovery.groupedExamples",
                  defaultMessage: "Use the guidance above to fix each detail in your file",
                })),
                (p[2] = e))
              : (e = p[2]),
              (v = e))
          } else if (_ && "missing_required_column" === m) {
            let e
            ;(p[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(r.A, {
                  id: "businessProfiles.feeds.recovery.missingFieldsPanel",
                  defaultMessage: "Add the fields listed as missing, using each field name exactly as shown",
                })),
                (p[3] = e))
              : (e = p[3]),
              (v = e))
          }
          let b = _ ? "flex list-disc flex-col gap-2 ps-5" : "flex list-disc flex-col gap-1 ps-5"
          ;(p[4] !== v ? ((i = (0, s.jsx)("li", { children: v })), (p[4] = v), (p[5] = i)) : (i = p[5]),
            p[6] !== m || p[7] !== y
              ? ((o =
                  "missing_required_column" !== m || y
                    ? null
                    : (0, s.jsx)("li", {
                        children: (0, s.jsx)(r.A, {
                          id: "businessProfiles.feeds.recovery.missingFieldFormats",
                          defaultMessage:
                            "For CSV or TSV, add a header column and fill in its product values. For JSONL, add the key and value to each product object, then upload again",
                        }),
                      })),
                (p[6] = m),
                (p[7] = y),
                (p[8] = o))
              : (o = p[8]),
            p[9] !== m || p[10] !== y
              ? ((l =
                  "invalid_value" === m || y
                    ? (0, s.jsx)("li", {
                        children: (0, s.jsx)(r.A, {
                          id: "businessProfiles.feeds.recovery.unavailableReasons",
                          defaultMessage:
                            "If an explanation is missing, check the product feed format for what to enter",
                        }),
                      })
                    : null),
                (p[9] = m),
                (p[10] = y),
                (p[11] = l))
              : (l = p[11]),
            p[12] !== m || p[13] !== y
              ? ((d =
                  "invalid_value" === m || y
                    ? (0, s.jsx)("li", {
                        children: (0, s.jsx)(r.A, {
                          id: "businessProfiles.feeds.recovery.uploadAgain",
                          defaultMessage: "Save your changes, then upload the file again",
                        }),
                      })
                    : null),
                (p[12] = m),
                (p[13] = y),
                (p[14] = d))
              : (d = p[14]),
            p[15] !== b || p[16] !== i || p[17] !== o || p[18] !== l || p[19] !== d
              ? ((c = (0, s.jsxs)("ul", { className: b, children: [i, o, l, d] })),
                (p[15] = b),
                (p[16] = i),
                (p[17] = o),
                (p[18] = l),
                (p[19] = d),
                (p[20] = c))
              : (c = p[20]))
          let x = "missing_required_column" === m || "invalid_value" === m,
            w = _ ? "accent" : "secondary"
          return (
            p[21] !== x || p[22] !== w
              ? ((u = (0, s.jsx)(a.$$, { fields: x, appearance: w })), (p[21] = x), (p[22] = w), (p[23] = u))
              : (u = p[23]),
            p[24] !== u || p[25] !== c
              ? ((f = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [c, u] })),
                (p[24] = u),
                (p[25] = c),
                (p[26] = f))
              : (f = p[26]),
            f
          )
        },
      },
    )
  },
  Tox4(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("H5Qk"),
      a = i("Uokk")
    let o = (0, r.YK)({
        identifier: {
          id: "businessProfiles.feedField.format.identifier",
          defaultMessage:
            "Enter a stable product or variant identifier, such as <code>{example}</code>. Use the same ID on future uploads. In JSONL, quote text IDs to preserve leading zeros. Google Merchant Center calls the product ID column id.",
        },
        otherId: {
          id: "businessProfiles.feedField.format.otherId",
          defaultMessage:
            "Enter the stable identifier for this field, for example <code>{example}</code>. Keep leading zeros and use a quoted string in JSONL.",
        },
        title: {
          id: "businessProfiles.feedField.format.title",
          defaultMessage:
            "Enter the product name as non-empty text, such as <code>{example}</code>. Google Merchant Center titles can contain up to 150 characters.",
        },
        description: {
          id: "businessProfiles.feedField.format.description",
          defaultMessage:
            "Describe the product in non-empty text, such as <code>{example}</code>. Google Merchant Center descriptions can contain up to 5,000 characters. Double-quote CSV text containing commas or line breaks.",
        },
        group: {
          id: "businessProfiles.feedField.format.group",
          defaultMessage:
            "Give related variants the same parent identifier, such as <code>{example}</code>. Keep each variant's own product ID distinct. Google Merchant Center uses item_group_id.",
        },
        text: {
          id: "businessProfiles.feedField.format.text",
          defaultMessage:
            "Enter non-empty text, for example <code>{example}</code>. In JSONL use a quoted string. In CSV, enclose text containing commas or line breaks in double quotes.",
        },
        productUrl: {
          id: "businessProfiles.feedField.format.productUrl",
          defaultMessage:
            "Enter the complete public product page URL, such as <code>{example}</code>. Include https://, encode spaces as %20, and remove any username or password. Google Merchant Center calls this field link.",
        },
        image: {
          id: "businessProfiles.feedField.format.image",
          defaultMessage:
            "Use a direct HTTP or HTTPS URL for the product image, such as <code>{example}</code>. Opening it should return the image. Google Merchant Center uses image_link for the main image.",
        },
        extraImages: {
          id: "businessProfiles.feedField.format.extraImages",
          defaultMessage:
            "Supply complete direct image URLs. Start with a single image such as <code>{example}</code>. In Google Merchant Center use additional_image_link.",
        },
        url: {
          id: "businessProfiles.feedField.format.url",
          defaultMessage:
            "Enter a complete HTTP or HTTPS URL for this resource, such as <code>{example}</code>. Remove embedded credentials and encode spaces as %20.",
        },
        amount: {
          id: "businessProfiles.feedField.format.amount",
          defaultMessage:
            "Enter a decimal amount, a space and a three-letter currency code, such as <code>{example}</code>. Use a period for the decimal point. In JSONL, this form is a quoted string.",
        },
        sale: {
          id: "businessProfiles.feedField.format.sale",
          defaultMessage:
            "Enter the sale amount and the same currency as the regular price, for example <code>{example}</code> for a regular price of 29.99 USD. Use a positive sale price below the regular price.",
        },
        stock: {
          id: "businessProfiles.feedField.format.stock",
          defaultMessage:
            "Use in_stock, out_of_stock or backorder as applicable. For preorders, use pre_order in an OpenAI feed or preorder in a Google Merchant Center feed. For Google Merchant Center preorder and backorder items, also set availability_date, for example 2027-01-15T09:00:00Z. OpenAI feeds also accept unknown. For example, use <code>{example}</code>.",
        },
        condition: {
          id: "businessProfiles.feedField.format.condition",
          defaultMessage: "Use new, refurbished or used. For example, use <code>{example}</code>.",
        },
        date: {
          id: "businessProfiles.feedField.format.date",
          defaultMessage:
            "Use an ISO 8601 date and time with a timezone, such as <code>{example}</code>. For Google Merchant Center preorder or backorder items, supply the expected availability_date.",
        },
        timestamp: {
          id: "businessProfiles.feedField.format.timestamp",
          defaultMessage: "Use an ISO 8601 date and time with a timezone, such as <code>{example}</code>.",
        },
        interval: {
          id: "businessProfiles.feedField.format.interval",
          defaultMessage:
            "Supply start and end timestamps with timezones, separated by a slash. The start must be earlier than the end. Include sale_price when you supply this range. For example, use <code>{example}</code>.",
        },
        country: {
          id: "businessProfiles.feedField.format.country",
          defaultMessage:
            "Enter the two-letter country code for the intended market, such as <code>{example}</code>. Use a country configured for this feed.",
        },
        countries: {
          id: "businessProfiles.feedField.format.countries",
          defaultMessage:
            "List the intended two-letter country codes. In JSONL use an array such as <code>{example}</code>. In CSV, put a comma-separated list such as CA,GB inside one double-quoted cell.",
        },
        bool: {
          id: "businessProfiles.feedField.format.bool",
          defaultMessage: "Use true or false. In JSONL use a Boolean, for example <code>{example}</code>.",
        },
        hasId: {
          id: "businessProfiles.feedField.format.hasId",
          defaultMessage:
            "Use true or false. When an identifier exists, supply the manufacturer's gtin or mpn. Use <code>{example}</code> only when the product has neither identifier.",
        },
        gtin: {
          id: "businessProfiles.feedField.format.gtin",
          defaultMessage:
            "Use the manufacturer's assigned GTIN as a string of digits, such as <code>{example}</code>. Preserve leading zeros and omit spaces or hyphens.",
        },
        mpn: {
          id: "businessProfiles.feedField.format.mpn",
          defaultMessage: "Enter the manufacturer's part number as text, such as <code>{example}</code>.",
        },
        dimensions: {
          id: "businessProfiles.feedField.format.dimensions",
          defaultMessage:
            "Provide at least two positive dimensions (length, width, height) and one unit: in, cm, ft, m or mm. A JSONL example is <code>{example}</code>. For CSV use one cell containing the JSON object, with CSV quoting.",
        },
        axis: {
          id: "businessProfiles.feedField.format.axis",
          defaultMessage:
            "Enter a positive number and supply dimensions_unit (in, cm, ft, m or mm). In JSONL, use a quoted string, for example <code>{example}</code>.",
        },
        dimensionUnit: {
          id: "businessProfiles.feedField.format.dimensionUnit",
          defaultMessage:
            "Use in, cm, ft, m or mm for the unit used by the product dimensions, for example <code>{example}</code>.",
        },
        weight: {
          id: "businessProfiles.feedField.format.weight",
          defaultMessage:
            "Enter the weight and supply item_weight_unit. In JSONL, use a quoted string, for example <code>{example}</code>.",
        },
        weightUnit: {
          id: "businessProfiles.feedField.format.weightUnit",
          defaultMessage:
            "Give the unit used for the product weight as text, for example <code>{example}</code> for kilograms.",
        },
        integer: {
          id: "businessProfiles.feedField.format.integer",
          defaultMessage:
            "Enter a whole non-negative number, such as <code>{example}</code>. Leave out units, commas and explanatory text.",
        },
        rating: {
          id: "businessProfiles.feedField.format.rating",
          defaultMessage: "Enter a numeric rating using a decimal point, such as <code>{example}</code>.",
        },
        category: {
          id: "businessProfiles.feedField.format.category",
          defaultMessage:
            "Supply the product category as text, for example <code>{example}</code>. Google Merchant Center uses product_type or google_product_category.",
        },
        age: {
          id: "businessProfiles.feedField.format.age",
          defaultMessage:
            "Use an age group such as newborn, infant, toddler, kids or adult. For example, use <code>{example}</code>.",
        },
        gender: {
          id: "businessProfiles.feedField.format.gender",
          defaultMessage: "Use male, female or unisex, for example <code>{example}</code>.",
        },
        pickup: {
          id: "businessProfiles.feedField.format.pickup",
          defaultMessage:
            "Use a supported pickup method such as <code>{example}</code>. Enter the pickup time separately in pickup_sla.",
        },
        duration: {
          id: "businessProfiles.feedField.format.duration",
          defaultMessage:
            "Enter the pickup time as a duration such as <code>{example}</code> and supply pickup_method for the same product.",
        },
        object: {
          id: "businessProfiles.feedField.format.object",
          defaultMessage:
            "Use a JSON object with text keys and values, such as <code>{example}</code>. In CSV or TSV, put the serialized object in a single cell and apply the file's quoting rules.",
        },
      }),
      l = {
        accepts_exchanges: ["bool", "true"],
        accepts_returns: ["bool", "true"],
        additional_image_link: ["extraImages", "https://example.com/images/blue-shirt-back.jpg"],
        additional_image_urls: ["extraImages", "https://example.com/images/blue-shirt-back.jpg"],
        ads_metadata: ["object", '{"season":"summer"}'],
        age_group: ["age", "adult"],
        age_restriction: ["text", "16+"],
        availability: ["stock", "in_stock"],
        availability_date: ["date", "2027-01-15T09:00:00Z"],
        brand: ["text", "Acme"],
        color: ["text", "Blue"],
        condition: ["condition", "new"],
        custom_variant1_category: ["text", "Color"],
        custom_variant1_option: ["text", "Blue"],
        custom_variant2_category: ["text", "Color"],
        custom_variant2_option: ["text", "Blue"],
        custom_variant3_category: ["text", "Color"],
        custom_variant3_option: ["text", "Blue"],
        description: ["description", "Soft blue cotton T-shirt with a crew neck."],
        dimensions: ["dimensions", '{"length":30,"width":20,"unit":"cm"}'],
        dimensions_unit: ["dimensionUnit", "cm"],
        enable_checkout: ["bool", "true"],
        enable_search: ["bool", "true"],
        expiration_date: ["timestamp", "2027-01-15T09:00:00Z"],
        gender: ["gender", "unisex"],
        google_product_category: ["category", "Apparel & Accessories > Clothing"],
        group_id: ["group", "TSHIRT-100"],
        gtin: ["gtin", "09506000134352"],
        height: ["axis", '"height": "30"'],
        id: ["identifier", "SKU-123"],
        identifier_exists: ["hasId", "false"],
        image_link: ["image", "https://example.com/images/blue-shirt.jpg"],
        image_url: ["image", "https://example.com/images/blue-shirt.jpg"],
        is_ads_eligible: ["bool", "true"],
        is_digital: ["bool", "true"],
        is_eligible_ads: ["bool", "true"],
        is_eligible_checkout: ["bool", "true"],
        is_eligible_search: ["bool", "true"],
        item_group_id: ["group", "TSHIRT-100"],
        item_group_title: ["text", "Cotton crewneck T-shirt"],
        item_id: ["identifier", "SKU-123"],
        item_weight_unit: ["weightUnit", "kg"],
        length: ["axis", '"length": "30"'],
        link: ["productUrl", "https://example.com/products/blue-shirt"],
        listing_has_variations: ["bool", "true"],
        marketplace_seller: ["text", "Example Shop"],
        material: ["text", "Cotton"],
        model_3d_url: ["url", "https://example.com/models/shirt.glb"],
        mpn: ["mpn", "ACME-100-BL"],
        name: ["text", "Cotton crewneck T-shirt"],
        offer_id: ["otherId", "SKU-123"],
        pattern: ["text", "Striped"],
        pickup_method: ["pickup", "in_store"],
        pickup_sla: ["duration", "2 days"],
        price: ["amount", "29.99 USD"],
        product_category: ["category", "Apparel & Accessories > Clothing"],
        product_type: ["category", "Apparel & Accessories > Clothing"],
        related_product_id: ["otherId", "SKU-123"],
        relationship_type: ["text", "variant"],
        return_deadline_in_days: ["integer", "30"],
        return_policy: ["url", "https://example.com/returns"],
        return_window: ["integer", "30"],
        review_count: ["integer", "12"],
        sale_price: ["sale", "19.99 USD"],
        sale_price_effective_date: ["interval", "2027-01-01T00:00:00Z/2027-01-15T00:00:00Z"],
        sale_price_end_date: ["timestamp", "2027-01-15T09:00:00Z"],
        sale_price_start_date: ["timestamp", "2027-01-15T09:00:00Z"],
        seller_name: ["text", "Example Shop"],
        seller_privacy_policy: ["url", "https://example.com/privacy"],
        seller_tos: ["url", "https://example.com/terms"],
        seller_url: ["url", "https://example.com"],
        shipping_price: ["amount", "4.99 USD"],
        size: ["text", "M"],
        size_system: ["text", "US"],
        size_type: ["text", "regular"],
        sku: ["identifier", "SKU-123"],
        star_rating: ["rating", "4.5"],
        store_country: ["country", "GB"],
        store_name: ["text", "Example Shop"],
        store_review_count: ["integer", "12"],
        store_star_rating: ["rating", "4.5"],
        target_countries: ["countries", '["CA","GB"]'],
        target_country: ["country", "GB"],
        title: ["title", "Cotton crewneck T-shirt"],
        url: ["productUrl", "https://example.com/products/blue-shirt"],
        variant_dict: ["object", '{"color":"Blue","size":"M"}'],
        variant_id: ["otherId", "SKU-123"],
        video_link: ["url", "https://example.com/videos/shirt.mp4"],
        video_url: ["url", "https://example.com/videos/shirt.mp4"],
        virtual_model_link: ["url", "https://example.com/models/shirt.glb"],
        warning_string_url: ["url", "https://example.com/safety"],
        weight: ["weight", '"weight": "0.5"'],
        width: ["axis", '"width": "30"'],
      }
    function d(e) {
      return (0, s.jsx)("code", { className: "break-words", children: e }, "example")
    }
    i.d(
      t,
      {},
      {
        g: function (e) {
          let t,
            i,
            r = (0, n.c)(7),
            { field: c } = e,
            u = c.toLowerCase().replace(/(?:\.\d+|\[\d+\])$/, ""),
            f = Object.hasOwn(l, u) ? l[u] : void 0
          if (null == f) {
            let e
            return (
              r[0] !== c
                ? ((e = (0, s.jsx)(a.A, {
                    id: "businessProfiles.feedField.format.unknown",
                    defaultMessage:
                      "Check the required type and allowed values for {field} in your feed specification, then correct this field in the affected products.",
                    values: { field: c },
                  })),
                  (r[0] = c),
                  (r[1] = e))
                : (e = r[1]),
              e
            )
          }
          let [p, m] = f,
            h = o[p]
          return (
            r[2] !== m ? ((t = { example: m, code: d }), (r[2] = m), (r[3] = t)) : (t = r[3]),
            r[4] !== h || r[5] !== t
              ? ((i = (0, s.jsx)(a.A, { ...h, values: t })), (r[4] = h), (r[5] = t), (r[6] = i))
              : (i = r[6]),
            i
          )
        },
      },
    )
  },
  neoc(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("H5Qk"),
      a = i("Uokk")
    let o = (0, r.YK)({
        html_page: {
          id: "businessProfiles.feedFormat.html_page.title",
          defaultMessage: "The Hosted URL returned an HTML web page",
        },
        empty_file: {
          id: "businessProfiles.feedFormat.empty_file.title",
          defaultMessage: "The feed has no readable data",
        },
        invalid_utf8: {
          id: "businessProfiles.feedFormat.invalid_utf8.title",
          defaultMessage: "The text feed has an unsupported encoding",
        },
        invalid_gzip: {
          id: "businessProfiles.feedFormat.invalid_gzip.title",
          defaultMessage: "The feed could not be decompressed",
        },
        gzip_expected: {
          id: "businessProfiles.feedFormat.gzip_expected.title",
          defaultMessage: "The file is missing the gzip header declared by its filename",
        },
        unexpected_gzip: {
          id: "businessProfiles.feedFormat.unexpected_gzip.title",
          defaultMessage: "The contents are gzip-compressed but the filename is not",
        },
        nested_gzip: {
          id: "businessProfiles.feedFormat.nested_gzip.title",
          defaultMessage: "The feed was compressed with gzip more than once",
        },
        json_array: {
          id: "businessProfiles.feedFormat.json_array.title",
          defaultMessage: "The feed contains a JSON array",
        },
        jsonl_requires_gzip: {
          id: "businessProfiles.feedFormat.jsonl_requires_gzip.title",
          defaultMessage: "The JSON feed is uncompressed",
        },
        jsonl_extension: {
          id: "businessProfiles.feedFormat.jsonl_extension.title",
          defaultMessage: "The JSON contents do not match the feed filename",
        },
        invalid_jsonl: {
          id: "businessProfiles.feedFormat.invalid_jsonl.title",
          defaultMessage: "The file does not start with a JSON product object",
        },
        invalid_parquet: {
          id: "businessProfiles.feedFormat.invalid_parquet.title",
          defaultMessage: "The file is not readable as Parquet",
        },
        invalid_csv: {
          id: "businessProfiles.feedFormat.invalid_csv.title",
          defaultMessage: "The CSV header could not be read",
        },
        invalid_tsv: {
          id: "businessProfiles.feedFormat.invalid_tsv.title",
          defaultMessage: "The text feed needs tab-separated columns",
        },
        unsupported_extension: {
          id: "businessProfiles.feedFormat.unsupported_extension.title",
          defaultMessage: "The feed filename has an unsupported extension",
        },
        unrecognized_format: {
          id: "businessProfiles.feedFormat.unrecognized_format.title",
          defaultMessage: "The feed file type could not be identified",
        },
      }),
      l = (0, r.YK)({
        html_page: {
          id: "businessProfiles.feedFormat.html_page.fix",
          defaultMessage:
            "Replace this URL with a direct download link to your product feed file, or choose File upload and upload a CSV. A storefront, product, collection, or sign-in page cannot be used as the feed.",
        },
        empty_file: {
          id: "businessProfiles.feedFormat.empty_file.fix",
          defaultMessage:
            "Export a file with a header and at least one product row for CSV or TSV, or one product object per line for JSONL. Open the exported file to check it contains products, then submit it again.",
        },
        invalid_utf8: {
          id: "businessProfiles.feedFormat.invalid_utf8.fix",
          defaultMessage:
            "Export the text file as UTF-8 with tabs between columns. If it is compressed, convert the text to UTF-8 before compressing it again.",
        },
        invalid_gzip: {
          id: "businessProfiles.feedFormat.invalid_gzip.fix",
          defaultMessage:
            "Start with the uncompressed feed, compress it once with gzip, and check that it opens with a gzip reader before submitting it again.",
        },
        gzip_expected: {
          id: "businessProfiles.feedFormat.gzip_expected.fix",
          defaultMessage:
            "Compress the original file with gzip. For an uncompressed CSV, TSV or Parquet feed, use the matching filename without .gz. JSONL feeds require gzip.",
        },
        unexpected_gzip: {
          id: "businessProfiles.feedFormat.unexpected_gzip.fix",
          defaultMessage:
            "Give the compressed file its matching extension, such as .csv.gz or .tsv.gz, or decompress it and use the uncompressed filename.",
        },
        nested_gzip: {
          id: "businessProfiles.feedFormat.nested_gzip.fix",
          defaultMessage:
            "Decompress the file until you reach the original product data. Compress it once with gzip and use the matching extension, such as .csv.gz.",
        },
        json_array: {
          id: "businessProfiles.feedFormat.json_array.fix",
          defaultMessage:
            "Export one product object per line without outer square brackets or commas between records. Compress the result with gzip and use a .jsonl.gz filename.",
        },
        jsonl_requires_gzip: {
          id: "businessProfiles.feedFormat.jsonl_requires_gzip.fix",
          defaultMessage:
            "Write one product object per line, gzip the file, and serve it with a .jsonl.gz filename. Changing the filename alone does not compress the data.",
        },
        jsonl_extension: {
          id: "businessProfiles.feedFormat.jsonl_extension.fix",
          defaultMessage:
            "Use a .jsonl.gz filename for gzipped JSON Lines. If you intend to send CSV or TSV, export a delimited file with a header row.",
        },
        invalid_jsonl: {
          id: "businessProfiles.feedFormat.invalid_jsonl.fix",
          defaultMessage:
            "Check the decompressed file. Write one JSON object per line without a header or outer array. Gzip the result and use a .jsonl.gz filename.",
        },
        invalid_parquet: {
          id: "businessProfiles.feedFormat.invalid_parquet.fix",
          defaultMessage:
            "Export a new file with a Parquet writer and use a .parquet filename. If the source contains CSV or TSV, keep its actual format and extension.",
        },
        invalid_csv: {
          id: "businessProfiles.feedFormat.invalid_csv.fix",
          defaultMessage:
            "Export a CSV with one header row and commas between columns. Use the same columns in every row and enclose values containing commas in double quotes.",
        },
        invalid_tsv: {
          id: "businessProfiles.feedFormat.invalid_tsv.fix",
          defaultMessage:
            "Export a TSV with one header row and a tab between columns. Google Merchant text feeds using .txt must also be tab-delimited and encoded as UTF-8.",
        },
        unsupported_extension: {
          id: "businessProfiles.feedFormat.unsupported_extension.fix",
          defaultMessage:
            "Export CSV, TSV, gzipped JSON Lines, or Parquet and use a matching filename such as products.csv, products.tsv, products.jsonl.gz, or products.parquet.",
        },
        unrecognized_format: {
          id: "businessProfiles.feedFormat.unrecognized_format.fix",
          defaultMessage:
            "Check that the URL downloads the feed file itself. Export a supported file, give it an extension that matches its contents, and provide its direct link or upload a CSV.",
        },
      })
    i.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            i = (0, n.c)(6),
            { reason: r, action: d, hosted: c } = e,
            u = void 0 !== d && d
          if (null != r && Object.hasOwn(o, r)) {
            let e,
              t = u ? l[r] : o[r]
            return (i[0] !== t ? ((e = (0, s.jsx)(a.A, { ...t })), (i[0] = t), (i[1] = e)) : (e = i[1]), e)
          }
          if (c) {
            let e
            return (
              i[2] !== u
                ? ((e = u
                    ? (0, s.jsx)(a.A, {
                        id: "businessProfiles.feedFormat.hosted.fix",
                        defaultMessage:
                          "Open the Hosted URL and check what it downloads. If it opens a web page, replace it with a direct download link to the feed file, or upload a CSV. If it downloads a file, check that its contents and compression match the filename.",
                      })
                    : (0, s.jsx)(a.A, {
                        id: "businessProfiles.feedFormat.hosted.title",
                        defaultMessage: "The Hosted URL could not be read as a feed file",
                      })),
                  (i[2] = u),
                  (i[3] = e))
                : (e = i[3]),
              e
            )
          }
          return (
            i[4] !== u
              ? ((t = u
                  ? (0, s.jsx)(a.A, {
                      id: "businessProfiles.feedFormat.file.fix",
                      defaultMessage:
                        "Open the file, check that its contents match the filename and compression, and export CSV, TSV, gzipped JSON Lines, or Parquet.",
                    })
                  : (0, s.jsx)(a.A, {
                      id: "businessProfiles.feedFormat.file.title",
                      defaultMessage: "Unsupported or unreadable feed file",
                    })),
                (i[4] = u),
                (i[5] = t))
              : (t = i[5]),
            t
          )
        },
      },
    )
  },
  G6H4(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57"),
      a = i("Uokk"),
      o = i("ZtSy"),
      l = i("bVeK")
    function d(e) {
      return (0, s.jsx)("strong", { children: e }, "strong")
    }
    function c(e) {
      let t,
        i,
        r,
        d = (0, n.c)(5),
        { fields: c, appearance: u } = e,
        f = void 0 === u ? "secondary" : u,
        p =
          void 0 !== c && c
            ? "https://developers.openai.com/commerce/specs/file-upload/products"
            : "https://developers.openai.com/commerce/specs/file-upload/overview"
      return (
        d[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)("span", {
              className: "underline decoration-dotted underline-offset-4",
              children: (0, s.jsx)(a.A, {
                id: "businessProfiles.feeds.fileRequirements",
                defaultMessage: "View product feed format",
              }),
            })),
            (i = (0, s.jsx)(l.Ldb, {})),
            (d[0] = t),
            (d[1] = i))
          : ((t = d[0]), (i = d[1])),
        d[2] !== f || d[3] !== p
          ? ((r = (0, s.jsx)("span", {
              className: "text-suggestion-description font-normal text-secondary",
              children: (0, s.jsxs)(o.G, {
                className: "inline-flex items-center gap-0.5",
                appearance: f,
                underline: "none",
                href: p,
                initiator: "open_in_browser_bridge",
                openTarget: "external-browser",
                children: [t, i],
              }),
            })),
            (d[2] = f),
            (d[3] = p),
            (d[4] = r))
          : (r = d[4]),
        r
      )
    }
    function u(e) {
      return (0, s.jsx)("strong", { children: e }, "strong")
    }
    function f(e) {
      return (0, s.jsx)("strong", { children: e }, "strong")
    }
    function p(e) {
      return (0, s.jsx)("strong", { children: e }, "strong")
    }
    function m(e) {
      return (0, s.jsx)("strong", { children: e }, "strong")
    }
    i.d(
      t,
      {},
      {
        $$: c,
        Hf: function () {
          let e,
            t = (0, n.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(a.A, {
                  id: "businessProfiles.feeds.gzippedParquet",
                  defaultMessage: "Gzip-wrapped Parquet is unsupported. Decompress the file and use the .parquet file.",
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
        a3: function () {
          let e,
            t,
            i,
            r,
            o,
            l = (0, n.c)(5)
          return (
            l[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)("p", {
                  children: (0, s.jsx)(a.A, {
                    id: "businessProfiles.feeds.issueFormats.intro",
                    defaultMessage: "Export your feed in one of these formats, then upload it again",
                  }),
                })),
                (l[0] = e))
              : (e = l[0]),
            l[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)("li", {
                  children: (0, s.jsx)(a.A, {
                    id: "businessProfiles.feeds.issueFormats.delimited",
                    defaultMessage:
                      "<strong>CSV / TSV / TXT:</strong> Start with a header row, then one product per row. Use commas for CSV and tabs for TSV or TXT",
                    values: { strong: m },
                  }),
                })),
                (l[1] = t))
              : (t = l[1]),
            l[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, s.jsx)("li", {
                  children: (0, s.jsx)(a.A, {
                    id: "businessProfiles.feeds.issueFormats.jsonl",
                    defaultMessage:
                      "<strong>JSONL:</strong> Put one product object on each line, with no outer array. Compress with gzip and save as .jsonl.gz",
                    values: { strong: p },
                  }),
                })),
                (l[2] = i))
              : (i = l[2]),
            l[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, s.jsx)("li", {
                  children: (0, s.jsx)(a.A, {
                    id: "businessProfiles.feeds.issueFormats.parquet",
                    defaultMessage: "<strong>Parquet:</strong> Export a .parquet file",
                    values: { strong: f },
                  }),
                })),
                (l[3] = r))
              : (r = l[3]),
            l[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((o = (0, s.jsxs)("div", {
                  className: "flex flex-col gap-2 text-sm text-secondary select-text",
                  children: [
                    e,
                    (0, s.jsxs)("ul", {
                      className: "flex list-disc flex-col gap-2 ps-5",
                      children: [
                        t,
                        i,
                        r,
                        (0, s.jsx)("li", {
                          children: (0, s.jsx)(a.A, {
                            id: "businessProfiles.feeds.issueFormats.compression",
                            defaultMessage:
                              "<strong>Compression:</strong> CSV and TSV also support gzip (.csv.gz, .tsv.gz). Use gzip to compress the file, not just rename it",
                            values: { strong: u },
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsx)(c, { appearance: "accent" }),
                  ],
                })),
                (l[4] = o))
              : (o = l[4]),
            o
          )
        },
        zQ: function (e) {
          let t,
            i,
            o,
            l,
            u,
            f,
            p,
            m,
            h = (0, n.c)(15),
            { manualUpload: g, inErrorBanner: _ } = e,
            v = void 0 !== g && g,
            y = void 0 !== _ && _,
            b = !y && "text-secondary"
          return (
            h[0] !== b
              ? ((t = (0, r.A)("flex flex-col gap-2 text-sm select-text", b)), (h[0] = b), (h[1] = t))
              : (t = h[1]),
            h[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, s.jsx)("li", {
                  children: (0, s.jsx)(a.A, {
                    id: "businessProfiles.feeds.requirements.formats",
                    defaultMessage:
                      "Use .parquet (preferred), .jsonl.gz, .csv.gz, or .tsv.gz. Parquet supports internal compression such as Zstandard.",
                  }),
                })),
                (o = (0, s.jsx)("li", {
                  children: (0, s.jsx)(a.A, {
                    id: "businessProfiles.feeds.requirements.textLayout",
                    defaultMessage:
                      "Use UTF-8 for text files. In JSONL, put one product object on each line. In CSV or TSV, start with a header row and put one product on each following row.",
                  }),
                })),
                (l = (0, s.jsx)("li", {
                  children: (0, s.jsx)(a.A, {
                    id: "businessProfiles.feeds.requirements.compatibleText",
                    defaultMessage: "Uncompressed .csv, .tsv, and tab-separated .txt files are also accepted.",
                  }),
                })),
                (h[2] = i),
                (h[3] = o),
                (h[4] = l))
              : ((i = h[2]), (o = h[3]), (l = h[4])),
            h[5] !== v
              ? ((u = v
                  ? (0, s.jsx)("li", {
                      children: (0, s.jsx)(a.A, {
                        id: "businessProfiles.feeds.requirements.manualLimit",
                        defaultMessage:
                          "<strong>Choose a file up to 20 MiB.</strong> Gzip files must also be 20 MiB or smaller after decompression. Use Hosted URL or SFTP for larger files.",
                        values: { strong: d },
                      }),
                    })
                  : null),
                (h[5] = v),
                (h[6] = u))
              : (u = h[6]),
            h[7] !== u
              ? ((f = (0, s.jsxs)("ul", { className: "flex list-disc flex-col gap-1 ps-5", children: [i, o, l, u] })),
                (h[7] = u),
                (h[8] = f))
              : (f = h[8]),
            h[9] !== y ? ((p = y ? null : (0, s.jsx)(c, {})), (h[9] = y), (h[10] = p)) : (p = h[10]),
            h[11] !== p || h[12] !== t || h[13] !== f
              ? ((m = (0, s.jsxs)("div", { className: t, children: [f, p] })),
                (h[11] = p),
                (h[12] = t),
                (h[13] = f),
                (h[14] = m))
              : (m = h[14]),
            m
          )
        },
      },
    )
  },
  oXx6(e, t, i) {
    var s = i("niyd"),
      n = i("Qj3r"),
      r = i("zoXj"),
      a = i("kjzf"),
      o = i("fo2r"),
      l = i("GECF"),
      d = i("Kwur"),
      c = i("OWtl"),
      u = i("C1dV"),
      f = i("W7Gu"),
      p = i("Fl1P")
    function m(e, t, i, s, n) {
      let a = ["business-profiles", e, i, "product-feeds", s, ...(0, u.Ot)(n)]
      return (0, r.j)({
        queryKey: a,
        placeholderData: (e, t) =>
          t?.queryKey.length === a.length && t.queryKey.every((e, t) => 4 === t || e === a[t]) ? e : void 0,
        queryFn: ({ signal: r }) =>
          d.Request.safeGet("/shopping/business-profiles/{business_profile_id}/feeds", {
            additionalHeaders: { "ChatGPT-Account-ID": e },
            parameters: { path: { business_profile_id: i }, query: { cursor: s ?? void 0, ...(0, u.C0)(n) } },
            expectedIdentity: n ?? (null == t ? void 0 : { accountId: e, userId: t }),
            expectedErrorStatuses: [401, 403, 404],
            signal: r,
          }).catch((s) => {
            throw (
              null != n || r.aborted || (0, p.Nd)({ accountId: e, userId: t, profileId: i }, "merchant_list", s),
              s
            )
          }),
        ...f.I,
        staleTime: 3e5,
        gcTime: 9e5,
        retry: !1,
      })
    }
    i.d(
      t,
      {},
      {
        Mn: function (e) {
          let t,
            i = (0, s.c)(7),
            { accountId: r, userId: a, profileId: d, cursor: u } = e,
            f = (0, o.gh)(c.u),
            p = null == u ? "products" : null
          return (
            i[0] !== r || i[1] !== u || i[2] !== d || i[3] !== f || i[4] !== p || i[5] !== a
              ? ((t = (0, l.W3)(f, p, m(r, a, d, u))),
                (i[0] = r),
                (i[1] = u),
                (i[2] = d),
                (i[3] = f),
                (i[4] = p),
                (i[5] = a),
                (i[6] = t))
              : (t = i[6]),
            (0, n.I)(t),
            null
          )
        },
        u$: m,
        wW: function (e, t, i, s) {
          return (0, r.j)({
            queryKey: ["business-profiles", e, t, "feed", i, ...(0, u.Ot)(s)],
            queryFn:
              null == i
                ? a.hT
                : ({ signal: n }) =>
                    d.Request.safeGet("/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}", {
                      additionalHeaders: { "ChatGPT-Account-ID": e },
                      parameters: { path: { business_profile_id: t, feed_id: i }, query: (0, u.C0)(s) },
                      expectedIdentity: s,
                      expectedErrorStatuses: [401, 403, 404],
                      signal: n,
                    }),
            ...f.I,
            staleTime: 3e5,
            gcTime: 9e5,
            retry: !1,
          })
        },
      },
    )
  },
  Fl1P(e, t, i) {
    var s = i("Kwur"),
      n = i("eShZ")
    let r = new Map()
    function a(e, t, i) {
      if (null == e.accountId || null == e.userId) return
      let { accountId: n, userId: a, profileId: o, feedId: l } = e,
        d = JSON.stringify([n, a, o, l, t]),
        c = async () => {
          await s.Request.safePost("/shopping/onboarding/observations", {
            expectedIdentity: { accountId: n, userId: a },
            requestBody: {
              business_profile_id: o,
              operation: t,
              outcome: null == i ? "succeeded" : "failed",
              ...(null == i ? {} : { reason: i }),
              ...(l ? { feed_id: l } : {}),
            },
            retry: "never",
            isExpectedError: () => !0,
            signal: AbortSignal.timeout(5e3),
          }).catch(() => {})
        },
        u = r.get(d),
        f = null == u ? c() : u.then(c)
      ;(r.set(d, f),
        f.finally(() => {
          r.get(d) === f && r.delete(d)
        }))
    }
    function o(e, t, i) {
      i instanceof n.FetchError && "network" === i.errorKind && null == i.responseStatus && a(e, t, "network")
    }
    i.d(
      t,
      {},
      {
        Nd: o,
        Rq: a,
        Z: function (e, t, i) {
          return (s) => {
            throw (i?.aborted || o(e, t, s), s)
          }
        },
      },
    )
  },
  tzGG(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("Bzbu"),
      a = i("AApV"),
      o = i("Uokk"),
      l = i("MM0V"),
      d = i("HOLv"),
      c = i("eShZ"),
      u = i("ty20"),
      f = i("G6H4")
    i.d(
      t,
      {},
      {
        AB: function (e) {
          let t,
            i,
            a,
            p,
            m,
            h,
            g = (0, n.c)(18),
            { error: _, isTransferError: v, onRetry: y, title: b } = e
          if (_ instanceof c.FetchError && "business_profile_gzipped_parquet" === _.errorCode) {
            let e, t, i
            return (
              g[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(d.I, { asset: r.b, className: "text-danger" })),
                  (t = (0, s.jsx)(f.Hf, {})),
                  (g[0] = e),
                  (g[1] = t))
                : ((e = g[0]), (t = g[1])),
              g[2] !== b
                ? ((i = (0, s.jsx)(l.l, {
                    role: "alert",
                    type: "error",
                    variant: "settings",
                    layout: "verticalIcon",
                    title: b,
                    icon: e,
                    content: t,
                  })),
                  (g[2] = b),
                  (g[3] = i))
                : (i = g[3]),
              i
            )
          }
          let x = _ instanceof c.FetchError ? _.status : null,
            w = null == x ? "unknown" : String(x)
          return (
            void 0 !== v && v
              ? (w = 401 === x || 403 === x ? "transfer_denied" : "transfer")
              : _ instanceof c.FetchError &&
                ("business_profile_verification_required" === _.errorCode
                  ? (w = "verification")
                  : "business_profile_merchant_agreement_required" === _.errorCode
                    ? (w = "agreement")
                    : 403 === _.status && "hosted_url_domain_not_approved" === _.errorCode && (w = "hosted_domain")),
            g[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(d.I, { asset: r.b, className: "text-danger" })), (g[4] = t))
              : (t = g[4]),
            g[5] !== w
              ? ((i = (0, s.jsx)("p", {
                  children: (0, s.jsx)(o.A, {
                    id: "businessProfiles.feeds.requestError.cause",
                    defaultMessage:
                      "{reason, select, verification {The business owner needs to complete verification before this feed can be added} agreement {The merchant agreement has not been accepted for this profile} hosted_domain {The source URL\u2019s domain isn\u2019t approved for scheduled product feed updates} transfer_denied {The upload service rejected the file transfer} transfer {The file transfer could not be completed} 401 {Your session could not be verified} 403 {Access to this feed or action was denied} 404 {The requested feed or upload could not be found} 409 {The request conflicts with the feed\u2019s current state} 413 {The upload exceeds the service\u2019s size limit} 429 {Too many feed requests were made} 400 {The request was rejected without a field-specific explanation} 422 {The request was rejected without a field-specific explanation} 500 {The feed service could not complete this request} 502 {The feed service is temporarily unavailable} 503 {The feed service is temporarily unavailable} 504 {The feed request timed out} other {The request could not be completed}}",
                    values: { reason: w },
                  }),
                })),
                (g[5] = w),
                (g[6] = i))
              : (i = g[6]),
            g[7] !== w
              ? ((a = (0, s.jsx)("ul", {
                  className: "flex list-disc flex-col gap-1 ps-5",
                  children: (0, s.jsx)("li", {
                    children: (0, s.jsx)(o.A, {
                      id: "businessProfiles.feeds.requestError.action",
                      defaultMessage:
                        "{reason, select, verification {Return to Products and select Add products to check verification, then retry after the owner is approved} agreement {Return to Products, select Add products, and accept the merchant agreement before retrying} hosted_domain {Contact support with the source URL\u2019s domain and ask for approval for scheduled updates, then retry} transfer_denied {Try again to request a new upload link. If the transfer is still rejected, contact support with the feed ID} transfer {Check your connection, then try again to transfer the file using a new upload link} 401 {Sign in again, reopen this profile, and retry} 403 {Check the selected account and business profile. Ask a profile owner to confirm your access before retrying} 404 {Refresh Products and select the feed or upload again} 409 {Refresh Products, check the latest settings and upload history, then try again} 413 {Use a smaller file, or upload the feed through Hosted URL or SFTP} 429 {Wait a few minutes, then try again} 400 {Check the submitted form fields against the file requirements, correct any errors, then try again} 422 {Check the submitted form fields against the file requirements, correct any errors, then try again} 500 {Wait a few minutes and try again. If it keeps failing, contact support with the feed ID} 502 {Wait a few minutes, then try again} 503 {Wait a few minutes, then try again} 504 {Check upload history before retrying so you don\u2019t submit the same feed twice} other {Check your connection and try again. If it keeps failing, contact support with the feed ID}}",
                      values: { reason: w },
                    }),
                  }),
                })),
                (g[7] = w),
                (g[8] = a))
              : (a = g[8]),
            g[9] !== i || g[10] !== a
              ? ((p = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [i, a] })),
                (g[9] = i),
                (g[10] = a),
                (g[11] = p))
              : (p = g[11]),
            g[12] !== y
              ? ((m =
                  null != y
                    ? (0, s.jsx)(u.d, {
                        color: "outlineGhost",
                        size: "formAction",
                        radius: "full",
                        onClick: y,
                        children: (0, s.jsx)(o.A, { id: "businessProfiles.feeds.retry", defaultMessage: "Try again" }),
                      })
                    : null),
                (g[12] = y),
                (g[13] = m))
              : (m = g[13]),
            g[14] !== p || g[15] !== m || g[16] !== b
              ? ((h = (0, s.jsx)(l.l, {
                  role: "alert",
                  type: "error",
                  variant: "settings",
                  layout: "verticalIcon",
                  title: b,
                  icon: t,
                  content: p,
                  customCtas: m,
                })),
                (g[14] = p),
                (g[15] = m),
                (g[16] = b),
                (g[17] = h))
              : (h = g[17]),
            h
          )
        },
        gh: function (e) {
          let t,
            i,
            r,
            o,
            l = (0, n.c)(11)
          l[0] !== e ? (({ refresh: i, ...t } = e), (l[0] = e), (l[1] = t), (l[2] = i)) : ((t = l[1]), (i = l[2]))
          let [d, c] = (0, a.useState)(!1)
          return (
            l[3] !== t || l[4] !== i || l[5] !== d
              ? ((r = () => {
                  !0 === t["aria-disabled"] ||
                    "true" === t["aria-disabled"] ||
                    d ||
                    (c(!0),
                    Promise.resolve()
                      .then(i)
                      .finally(() => c(!1)))
                }),
                (l[3] = t),
                (l[4] = i),
                (l[5] = d),
                (l[6] = r))
              : (r = l[6]),
            l[7] !== t || l[8] !== d || l[9] !== r
              ? ((o = (0, s.jsx)(u.d, { ...t, loading: d, onClick: r })),
                (l[7] = t),
                (l[8] = d),
                (l[9] = r),
                (l[10] = o))
              : (o = l[10]),
            o
          )
        },
        ly: function (e) {
          let t,
            i,
            r,
            l,
            d = (0, n.c)(18),
            { cursor: c, nextCursor: f, isFetching: p, isPlaceholderData: m, onNavigate: h } = e,
            [g, _] = (0, a.useState)(null),
            v = null != g && (c === g.from || (c === g.to && m))
          null == g || v || _(null)
          let y = v ? g.from : c
          d[0] !== c || d[1] !== h
            ? ((t = function (e) {
                e !== c && (_({ from: c, to: e }), h(e))
              }),
              (d[0] = c),
              (d[1] = h),
              (d[2] = t))
            : (t = d[2])
          let b = t
          return (
            d[3] !== p || d[4] !== b || d[5] !== v || d[6] !== g?.to || d[7] !== y
              ? ((i =
                  null != y
                    ? (0, s.jsx)(u.d, {
                        color: "secondary",
                        disabled: p || v,
                        loading: v && g?.to == null,
                        onClick: () => b(null),
                        children: (0, s.jsx)(o.A, {
                          id: "businessProfiles.feeds.firstPage",
                          defaultMessage: "First page",
                        }),
                      })
                    : null),
                (d[3] = p),
                (d[4] = b),
                (d[5] = v),
                (d[6] = g?.to),
                (d[7] = y),
                (d[8] = i))
              : (i = d[8]),
            d[9] !== p || d[10] !== b || d[11] !== v || d[12] !== f || d[13] !== g?.to
              ? ((r =
                  null != f
                    ? (0, s.jsx)(u.d, {
                        color: "secondary",
                        disabled: p || v,
                        loading: v && g?.to != null,
                        onClick: () => b(f),
                        children: (0, s.jsx)(o.A, {
                          id: "businessProfiles.feeds.nextPage",
                          defaultMessage: "Next page",
                        }),
                      })
                    : null),
                (d[9] = p),
                (d[10] = b),
                (d[11] = v),
                (d[12] = f),
                (d[13] = g?.to),
                (d[14] = r))
              : (r = d[14]),
            d[15] !== i || d[16] !== r
              ? ((l = (0, s.jsxs)("div", { className: "flex items-center gap-2", children: [i, r] })),
                (d[15] = i),
                (d[16] = r),
                (d[17] = l))
              : (l = d[17]),
            l
          )
        },
      },
    )
  },
  vjY3(e, t, i) {
    i.d(t, { CV: () => k, l4: () => A, iM: () => j })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("chQh"),
      a = i("AnQr")
    let o = (0, i("xvF4").a)({
      name: "xmark-lg-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 4.750061, y: 4.750122, width: 14.499817, height: 14.499817 },
        visualBounds: { x: 4.750061, y: 4.750122, width: 14.499817, height: 14.499817 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.750061, y: 4.750122, width: 14.499817, height: 14.499817 },
        center: { x: 11.999969, y: 12.000031 },
        insets: { top: 4.750122, right: 4.750122, bottom: 4.750061, left: 4.750061 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 11.999969, y: 12.000031 },
          foreground: { x: 11.999969, y: 12.000031 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M17.55 5.04375c0.375-0.39375 1.0125-0.39375 1.40625 0 0.39375 0.39375 0.39375 1.03125 0 1.40625l-5.55 5.55 5.55 5.55c0.39375 0.375 0.39375 1.0125 0 1.40625-0.39375 0.39375-1.03125 0.39375-1.40625 0l-5.55-5.55-5.55 5.55c-0.375 0.39375-1.0125 0.39375-1.40625 0-0.39375-0.39375-0.39375-1.03125 0-1.40625l5.55-5.55-5.55-5.55c-0.39375-0.375-0.39375-1.0125 0-1.40625 0.39375-0.39375 1.03125-0.39375 1.40625 0l5.55 5.55 5.55-5.55z" fill="currentColor"/>',
      ],
    })
    var l = i("fo2r"),
      d = i("Uokk"),
      c = i("VsZQ"),
      u = i("To5n"),
      f = i("ygO2"),
      p = i("fUne"),
      m = i("HOLv"),
      h = i("FrrB"),
      g = i("YhpF"),
      _ = i("OWtl"),
      v = i("eShZ"),
      y = i("iC84"),
      b = i("ZmGv"),
      x = i("m6S6"),
      w = i("uAf3")
    function j(e) {
      let t,
        i,
        r,
        a = (0, n.c)(19),
        { error: o, onRetry: l, readOnly: c, additionalAction: u } = e,
        f = void 0 !== c && c
      if (v.FetchError.hasStatus(o, 426)) {
        let e, t, i
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(d.A, {
                id: "businessProfiles.updateRequired.title",
                defaultMessage: "Refresh Business to continue",
              })),
              (t = (0, s.jsx)(d.A, {
                id: "businessProfiles.updateRequired.description",
                defaultMessage: "Refresh this page or update your app, then reopen your business",
              })),
              (a[0] = e),
              (a[1] = t))
            : ((e = a[0]), (t = a[1])),
          a[2] !== u || a[3] !== f
            ? ((i = (0, s.jsx)(P, { readOnly: f, additionalAction: u, title: e, description: t })),
              (a[2] = u),
              (a[3] = f),
              (a[4] = i))
            : (i = a[4]),
          i
        )
      }
      if (v.FetchError.hasStatus(o, 401, 403)) {
        let e
        return (
          a[5] !== u || a[6] !== f
            ? ((e = (0, s.jsx)(k, { readOnly: f, additionalAction: u })), (a[5] = u), (a[6] = f), (a[7] = e))
            : (e = a[7]),
          e
        )
      }
      if (v.FetchError.hasStatus(o, 404)) {
        let e, t, i
        return (
          a[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(d.A, { id: "businessProfiles.notFound.title", defaultMessage: "Business not found" })),
              (t = (0, s.jsx)(d.A, {
                id: "businessProfiles.notFound.description",
                defaultMessage: "This business may no longer be available to you",
              })),
              (a[8] = e),
              (a[9] = t))
            : ((e = a[8]), (t = a[9])),
          a[10] !== u || a[11] !== f
            ? ((i = (0, s.jsx)(P, { readOnly: f, additionalAction: u, title: e, description: t })),
              (a[10] = u),
              (a[11] = f),
              (a[12] = i))
            : (i = a[12]),
          i
        )
      }
      return (
        a[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(d.A, {
              id: "businessProfiles.loadError.title",
              defaultMessage: "Couldn\u2019t load Business",
            })),
            (i = (0, s.jsx)(d.A, {
              id: "businessProfiles.loadError.description",
              defaultMessage: "Try again to see your businesses",
            })),
            (a[13] = t),
            (a[14] = i))
          : ((t = a[13]), (i = a[14])),
        a[15] !== u || a[16] !== l || a[17] !== f
          ? ((r = (0, s.jsx)(P, { readOnly: f, additionalAction: u, title: t, description: i, onRetry: l })),
            (a[15] = u),
            (a[16] = l),
            (a[17] = f),
            (a[18] = r))
          : (r = a[18]),
        r
      )
    }
    function k(e) {
      let t,
        i,
        r,
        a = (0, n.c)(5),
        { readOnly: o, additionalAction: l } = e,
        c = void 0 !== o && o
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(d.A, {
              id: "businessProfiles.access.title",
              defaultMessage: "Business isn\u2019t available",
            })),
            (i = (0, s.jsx)(d.A, {
              id: "businessProfiles.access.description",
              defaultMessage: "You need access to this business to manage its profile",
            })),
            (a[0] = t),
            (a[1] = i))
          : ((t = a[0]), (i = a[1])),
        a[2] !== l || a[3] !== c
          ? ((r = (0, s.jsx)(P, { readOnly: c, additionalAction: l, title: t, description: i })),
            (a[2] = l),
            (a[3] = c),
            (a[4] = r))
          : (r = a[4]),
        r
      )
    }
    function A(e) {
      let t,
        i,
        l,
        h,
        g,
        _,
        v,
        x,
        j,
        k,
        A,
        P,
        S,
        I,
        M,
        C,
        T,
        E,
        N,
        D = (0, n.c)(42),
        { profile: q } = e,
        F = (0, u.Zp)(),
        R = (0, c.A)()
      D[0] !== F ? ((t = () => void F("/")), (D[0] = F), (D[1] = t)) : (t = D[1])
      let O = t
      return (
        D[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = { className: "overflow-y-auto bg-surface text-default" }), (D[2] = i))
          : (i = D[2]),
        D[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(m.I, { asset: r.E })),
            (h = (0, s.jsx)(d.A, { id: "chatgpt.localBusiness.claim.chatgpt", defaultMessage: "ChatGPT" })),
            (D[3] = l),
            (D[4] = h))
          : ((l = D[3]), (h = D[4])),
        D[5] !== O
          ? ((g = (0, s.jsxs)(f.$, {
              size: "recoveryAction",
              color: "ghostActive",
              className: "hidden gap-1 font-normal md:flex",
              onClick: O,
              children: [l, h],
            })),
            (D[5] = O),
            (D[6] = g))
          : (g = D[6]),
        D[7] !== R
          ? ((_ = R.formatMessage({ id: "businessProfiles.accessRemoved.close", defaultMessage: "Close" })),
            (D[7] = R),
            (D[8] = _))
          : (_ = D[8]),
        D[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, s.jsx)(m.I, { asset: o })), (D[9] = v))
          : (v = D[9]),
        D[10] !== O || D[11] !== _
          ? ((x = (0, s.jsx)(f.$, {
              size: "iconTouch",
              color: "ghostActive",
              className: "md:hidden",
              "aria-label": _,
              onClick: O,
              children: v,
            })),
            (D[10] = O),
            (D[11] = _),
            (D[12] = x))
          : (x = D[12]),
        D[13] !== g || D[14] !== x
          ? ((j = (0, s.jsxs)("div", { className: "absolute start-3 top-3", children: [g, x] })),
            (D[13] = g),
            (D[14] = x),
            (D[15] = j))
          : (j = D[15]),
        D[16] !== q.business_profile_id || D[17] !== q.logo_url
          ? ((k = q.logo_url
              ? (0, s.jsx)(b.i, {
                  className: "size-18 shrink-0 rounded-2xl object-contain",
                  profileId: q.business_profile_id,
                  photo: { id: q.business_profile_id, url: q.logo_url, alt: "" },
                })
              : (0, s.jsx)("span", {
                  "aria-hidden": "true",
                  className:
                    "flex size-18 shrink-0 items-center justify-center rounded-2xl bg-background-secondary-soft",
                  children: (0, s.jsx)(m.I, { asset: a.A }),
                })),
            (D[16] = q.business_profile_id),
            (D[17] = q.logo_url),
            (D[18] = k))
          : (k = D[18]),
        D[19] !== q.display_name
          ? ((A = (0, s.jsx)(p.L3, {
              className:
                "text-[22px] leading-7 font-normal tracking-[-0.26px] wrap-anywhere text-default md:text-heading-app md:leading-8.5 md:tracking-[0.38px]",
              children: (0, s.jsx)(d.A, {
                id: "businessProfiles.accessRemoved.businessHeading",
                defaultMessage: "You can no longer manage {name}",
                values: { name: q.display_name },
              }),
            })),
            (D[19] = q.display_name),
            (D[20] = A))
          : (A = D[20]),
        D[21] !== q.access_revoked_at
          ? ((P = (0, s.jsx)(p.rr, {
              className: "text-onboarding-label text-secondary",
              children:
                null != q.access_revoked_at
                  ? (0, s.jsx)(d.A, {
                      id: "businessProfiles.accessRemoved.datedReason",
                      defaultMessage:
                        "An ownership dispute for this business profile was approved. Your management access was removed on {date, date, long}.",
                      values: { date: new Date(q.access_revoked_at) },
                    })
                  : (0, s.jsx)(d.A, {
                      id: "businessProfiles.accessRemoved.undatedReason",
                      defaultMessage:
                        "An ownership dispute for this business profile was approved. Your management access was removed.",
                    }),
            })),
            (D[21] = q.access_revoked_at),
            (D[22] = P))
          : (P = D[22]),
        D[23] !== A || D[24] !== P
          ? ((S = (0, s.jsxs)("div", { className: "flex flex-col gap-1.5 text-center", children: [A, P] })),
            (D[23] = A),
            (D[24] = P),
            (D[25] = S))
          : (S = D[25]),
        D[26] !== k || D[27] !== S
          ? ((I = (0, s.jsxs)("div", {
              className: "flex flex-1 flex-col items-center justify-center gap-6 md:flex-none",
              children: [k, S],
            })),
            (D[26] = k),
            (D[27] = S),
            (D[28] = I))
          : (I = D[28]),
        D[29] !== F || D[30] !== q.business_profile_id
          ? ((M = () => void F(`${y.CM}?${new URLSearchParams({ claim: q.business_profile_id })}`)),
            (D[29] = F),
            (D[30] = q.business_profile_id),
            (D[31] = M))
          : (M = D[31]),
        D[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, s.jsx)(d.A, {
              id: "businessProfiles.accessRemoved.dispute",
              defaultMessage: "Dispute this decision",
            })),
            (D[32] = C))
          : (C = D[32]),
        D[33] !== M
          ? ((T = (0, s.jsx)("div", {
              className: "flex flex-col gap-4 md:flex-row",
              children: (0, s.jsx)(f.$, {
                className:
                  "min-h-13.5 w-full text-base font-semibold md:min-h-10.5 md:flex-1 md:text-sm md:font-medium",
                color: "outlineGhost",
                size: "formAction",
                onClick: M,
                children: C,
              }),
            })),
            (D[33] = M),
            (D[34] = T))
          : (T = D[34]),
        D[35] !== I || D[36] !== T
          ? ((E = (0, s.jsx)("div", {
              className: "flex min-h-full flex-col items-center px-6 pt-20 pb-6 md:justify-center md:py-20",
              children: (0, s.jsxs)("div", {
                className: "flex w-full max-w-lg flex-1 flex-col gap-10 md:flex-none",
                children: [I, T],
              }),
            })),
            (D[35] = I),
            (D[36] = T),
            (D[37] = E))
          : (E = D[37]),
        D[38] !== O || D[39] !== E || D[40] !== j
          ? ((N = (0, s.jsxs)(w.d, {
              modal: !0,
              personaActive: !1,
              closeDisabled: !1,
              onClose: O,
              contentProps: i,
              children: [j, E],
            })),
            (D[38] = O),
            (D[39] = E),
            (D[40] = j),
            (D[41] = N))
          : (N = D[41]),
        N
      )
    }
    function P(e) {
      let t,
        i,
        r,
        a,
        o,
        c = (0, n.c)(16),
        { title: p, description: m, onRetry: v, readOnly: b, additionalAction: w } = e,
        j = void 0 !== b && b,
        k = (0, l.gh)(_.u),
        A = (0, u.Zp)(),
        { profileId: P } = (0, u.g)()
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(d.A, { ...x.v.business })), (c[0] = t))
          : (t = c[0]),
        c[1] !== v
          ? ((i =
              null != v
                ? (0, s.jsx)(f.$, { color: "secondary", onClick: v, children: (0, s.jsx)(d.A, { ...x.v.retry }) })
                : null),
            (c[1] = v),
            (c[2] = i))
          : (i = c[2]),
        c[3] !== A || c[4] !== P || c[5] !== j || c[6] !== k
          ? ((r =
              null == P || j
                ? null
                : (0, s.jsx)(f.$, {
                    color: "secondary",
                    onClick: () => {
                      j || A(`${y.CM}?select=1`)
                    },
                    children: (0, s.jsx)(d.A, { ...x.v.businesses }),
                  })),
            (c[3] = A),
            (c[4] = P),
            (c[5] = j),
            (c[6] = k),
            (c[7] = r))
          : (r = c[7]),
        c[8] !== w || c[9] !== i || c[10] !== r
          ? ((a = (0, s.jsxs)(s.Fragment, { children: [w, i, r] })), (c[8] = w), (c[9] = i), (c[10] = r), (c[11] = a))
          : (a = c[11]),
        c[12] !== m || c[13] !== a || c[14] !== p
          ? ((o = (0, s.jsx)(g.d, { title: t, children: (0, s.jsx)(h.A, { title: p, description: m, actions: a }) })),
            (c[12] = m),
            (c[13] = a),
            (c[14] = p),
            (c[15] = o))
          : (o = c[15]),
        o
      )
    }
  },
  hxkE(e, t, i) {
    var s = i("alUj"),
      n = i("Bbed"),
      r = i("Oklx"),
      a = i("vjY3")
    let o = (0, n._)(
      () =>
        Promise.all([
          i.e(587936),
          i.e(357381),
          i.e(627363),
          i.e(962824),
          i.e(376378),
          i.e(297898),
          i.e(501401),
          i.e(337371),
        ])
          .then(() => i("M7Ig"))
          .then((e) => e.BusinessProfilesSearchView),
      {
        fallback: (0, s.jsx)(r.bk, {}),
        errorFallback: (0, s.jsx)(a.iM, { error: null, onRetry: () => window.location.reload() }),
      },
    )
    i.d(t, {}, { Y: o })
  },
  S0c4(e, t, i) {
    let s = [
      ["AL", "Alabama"],
      ["AK", "Alaska"],
      ["AZ", "Arizona"],
      ["AR", "Arkansas"],
      ["CA", "California"],
      ["CO", "Colorado"],
      ["CT", "Connecticut"],
      ["DE", "Delaware"],
      ["DC", "District of Columbia"],
      ["FL", "Florida"],
      ["GA", "Georgia"],
      ["HI", "Hawaii"],
      ["ID", "Idaho"],
      ["IL", "Illinois"],
      ["IN", "Indiana"],
      ["IA", "Iowa"],
      ["KS", "Kansas"],
      ["KY", "Kentucky"],
      ["LA", "Louisiana"],
      ["ME", "Maine"],
      ["MD", "Maryland"],
      ["MA", "Massachusetts"],
      ["MI", "Michigan"],
      ["MN", "Minnesota"],
      ["MS", "Mississippi"],
      ["MO", "Missouri"],
      ["MT", "Montana"],
      ["NE", "Nebraska"],
      ["NV", "Nevada"],
      ["NH", "New Hampshire"],
      ["NJ", "New Jersey"],
      ["NM", "New Mexico"],
      ["NY", "New York"],
      ["NC", "North Carolina"],
      ["ND", "North Dakota"],
      ["OH", "Ohio"],
      ["OK", "Oklahoma"],
      ["OR", "Oregon"],
      ["PA", "Pennsylvania"],
      ["RI", "Rhode Island"],
      ["SC", "South Carolina"],
      ["SD", "South Dakota"],
      ["TN", "Tennessee"],
      ["TX", "Texas"],
      ["UT", "Utah"],
      ["VT", "Vermont"],
      ["VA", "Virginia"],
      ["WA", "Washington"],
      ["WV", "West Virginia"],
      ["WI", "Wisconsin"],
      ["WY", "Wyoming"],
    ]
    i.d(
      t,
      {},
      {
        q: function (e) {
          let t = e.trim().toLowerCase()
          return s.find(([e, i]) => e.toLowerCase() === t || i.toLowerCase() === t)?.[0]
        },
      },
    )
  },
  y4HA(e, t, i) {
    var s = i("WI8D"),
      n = i("Z5jE"),
      r = i("zoXj"),
      a = i("YdA6"),
      o = i.n(a),
      l = i("Kwur"),
      d = i("eShZ"),
      c = i("DcBU"),
      u = i("bOSa"),
      f = i("nBtg"),
      p = i("XpF1"),
      m = i("Uvab")
    let h = new WeakMap()
    function g(e) {
      return ["photos", "logo", "cover"].includes(e.field_key)
    }
    function _(e) {
      return (
        (!(e instanceof d.FetchError) ||
          429 !== e.status ||
          ("business_profile_verification_cooldown" !== e.errorCode &&
            "business_profile_verification_limit_reached" !== e.errorCode)) &&
        e instanceof d.FetchError &&
        ("network" === e.errorKind || [408, 425, 429].includes(e.status) || (e.status >= 500 && e.status < 600))
      )
    }
    function v(e) {
      return (
        (0, m.yt)(e.flow.status) &&
        !o()(e.field.pending_revision_id) &&
        !(void 0 === e.field.pending_revision_id && e.field.latest_failure?.verification_unavailable)
      )
    }
    function y(e) {
      if (
        !o()(e.pending_revision_id) &&
        null != e.current_revision &&
        (void 0 !== e.pending_revision_id ||
          (e.current_revision.id !== e.approved_revision?.id && null == e.latest_failure))
      )
        return void 0 === e.pending_revision_id ||
          (e.pending_revision_id === e.current_revision.id && e.verification_flow_id === e.current_revision.flow_id)
          ? e.current_revision.flow_id
          : void 0
    }
    class b extends Error {}
    i.d(
      t,
      {},
      {
        Em: function (e) {
          return (
            e.can_edit &&
            e.verification_actions.some(
              (t) =>
                t.content_revision_id === e.current_revision?.id &&
                t.challenge?.status !== "verified" &&
                t.challenge?.status !== "submitted",
            )
          )
        },
        Gi: y,
        XF: function (e) {
          let t = new Map()
          return {
            forAction(i) {
              let r = t.get(i.check_key)
              if (r?.revision === i.content_revision_id) return r
              ;(r?.requests.cancel(), r?.attempts.clear())
              let a = { ...e, revision: i.content_revision_id },
                o = { revision: i.content_revision_id, attempts: (0, s.a)(a), requests: (0, n.u)(a) }
              return (t.set(i.check_key, o), o)
            },
            retireRequests() {
              for (let e of t.values()) e.requests.cancel()
            },
            cancel() {
              for (let e of t.values()) (e.requests.cancel(), e.attempts.clear())
              t.clear()
            },
          }
        },
        hQ: function (e, t, i, s, n) {
          e.setQueryData(["business-profiles", t, i, "verification-recovery", s], (e) =>
            null == e ? void 0 : Object.fromEntries(Object.entries(e).filter(([e]) => e !== n)),
          )
        },
        hS: function (e, t, i, s) {
          let n = ["business-profiles", t, i, "manager"],
            a = ["business-profiles", t, i, "verification", s]
          return (0, r.j)({
            queryKey: a,
            queryFn: async ({ signal: r }) => {
              let o = e.getQueryData(n),
                f = e.getQueryCache().find({ queryKey: a, exact: !0 }),
                _ = null == f ? void 0 : h.get(f),
                x = Date.now(),
                w = o?.fields.some((e) => g(e) && y(e) === s)
              try {
                let n = (e) =>
                    l.Request.safeGet(
                      "/chat/frontend/v1/business-profiles/{business_profile_id}/manager/verification-flows/{flow_id}",
                      {
                        additionalHeaders: { "ChatGPT-Account-ID": t, "x-openai-use-sheep": "1" },
                        parameters: {
                          path: { business_profile_id: i, flow_id: s },
                          query: { consistency: "relaxed-v1", projection: "field", include_media_urls: e },
                        },
                        expectedErrorStatuses: [401, 403, 404, 426],
                        signal: r,
                      },
                    ),
                  d = await n(!0 === w && (null == _ || x - _ >= 6e5)),
                  c =
                    (0, m.M0)(
                      d,
                      o?.fields.find((e) => e.field_key === d.field.field_key),
                    ) ?? (await n(!0))
                if ((r.throwIfAborted(), c.flow.id !== s))
                  throw Error("Verification response does not match the requested flow")
                let u = (function (e, t, i, s, n) {
                  let r = n?.fields.find((e) => e.field_key === s.field.field_key),
                    a = ["business-profiles", t, i, "manager"],
                    o = e.getQueryData(a),
                    l = o?.fields.find((e) => e.field_key === s.field.field_key)
                  if (
                    l !== r ||
                    ((0, m.yt)(s.flow.status) &&
                      s.flow.content_revisions.some(
                        (e) =>
                          e.flow_id === s.flow.id &&
                          (null == s.field.current_revision ||
                            s.field.current_revision.submission_revision < e.submission_revision),
                      ))
                  )
                    return
                  let d = r?.revision
                  null == l &&
                    o?.profile.can_manage &&
                    s.manager.profile.can_manage &&
                    s.manager.profile.business_profile_id === i &&
                    s.flow.business_profile_id === i &&
                    (null == s.manager.projection ||
                      "field" === s.manager.projection ||
                      "complete" === s.manager.projection) &&
                    (e.setQueryData(a, {
                      ...o,
                      fields: [
                        ...o.fields,
                        {
                          ...s.field,
                          can_edit: s.field.can_edit && o.capabilities.editable_sections.includes(s.field.section),
                        },
                      ],
                    }),
                    (d = s.field.revision))
                  let c = (0, m.pB)({ queryClient: e }, t, i, s, d, "read")
                  return (
                    null != c &&
                      e.setQueryData(["business-profiles", t, i, "verification-recovery", s.flow.id], (e) =>
                        null == e
                          ? void 0
                          : Object.fromEntries(
                              Object.entries(e).filter(([, e]) => {
                                let t = c.field.verification_actions.find(
                                  (t) => t.check_key === e.check_key && t.content_revision_id === e.content_revision_id,
                                )
                                return (
                                  v(c) &&
                                  c.field.current_revision?.id === e.content_revision_id &&
                                  null != t &&
                                  t.challenge?.id === e.challenge?.id &&
                                  t.challenge?.status === e.challenge?.status
                                )
                              }),
                            ),
                      ),
                    c
                  )
                })(e, t, i, c, o)
                if (null != u) return (null != f && !1 !== c.media_urls_included && h.set(f, x), u)
                let p = e.getQueryData(a)
                if (null != p) return p
                throw new b("Verification state changed during the read")
              } catch (s) {
                if ((0, u.qd)() && null != (0, c.ID)(s, i)) throw s
                throw (s instanceof d.FetchError && [401, 403, 426].includes(s.status) && (0, p.xz)(e, t, i), s)
              }
            },
            gcTime: 0,
            retry: (t, i) => {
              if (t >= 2) return !1
              if (!(i instanceof d.FetchError) || 409 !== i.status) return i instanceof b || _(i)
              let r = e.getQueryData(n)
              return (
                r?.profile.can_manage === !0 &&
                !r.profile.access_revoked &&
                r.fields.some((e) => g(e) && e.verification_flow_id === s && (0, f.bD)(e))
              )
            },
          })
        },
        iS: _,
        pM: v,
        wj: g,
        zl: function (e, t, i, s, n) {
          let r = e
            .getQueryData(["business-profiles", t, i, "manager"])
            ?.fields.find((e) => e.current_revision?.flow_id === s && e.current_revision.id === n.content_revision_id)
          null == r ||
            o()(r.pending_revision_id) ||
            (e.setQueryData(["business-profiles", t, i, "verification-recovery", s], (e) => ({
              ...e,
              [n.check_key]: n,
            })),
            e.invalidateQueries({ queryKey: ["business-profiles", t, i, "verification", s], exact: !0 }))
        },
      },
    )
  },
  u0X2(e, t, i) {
    var s = i("iRMi"),
      n = i("meUz"),
      r = i("To5n"),
      a = i("KJ1J"),
      o = i("Epxj"),
      l = i("yGJW"),
      d = i("Wv1R")
    function c(e, t) {
      return {
        connectorId: t.connectorId ?? t.identity?.connectorId,
        pluginId:
          t.identity?.pluginId ??
          ((0, a.fI)(t.server) || null == t.pluginId ? void 0 : (0, o.$A)(e, t.hostId, t.pluginId)),
      }
    }
    function u(e, t) {
      return null != t.source ? c(e, t.source) : { connectorId: t.hostedEntrypoint.app_id, pluginId: t.remotePluginId }
    }
    function f(e, t) {
      if (!(0, r.B6)(n.RNG, t)) return null
      let i = e.get(d.jT)?.entries?.find((e) => e.path === t)
      return null == i ? {} : u(e, i)
    }
    i.d(
      t,
      {},
      {
        Aj: c,
        E5: f,
        Oc: function (e) {
          let t = f(e, e.value.pathname)
          null != t &&
            (0, l.yy)(e, s.CodexMcpExtensionAction, { ...t, feature: "global_entrypoint", action: "tab_requested" })
        },
        nm: u,
        zD: function (e, t) {
          return c(e, { ...t, connectorId: "appId" in t ? t.appId : ((0, a.Nt)(t) ?? void 0) })
        },
      },
    )
  },
  N0Xk(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57"),
      a = i("fo2r"),
      o = i("FvYa"),
      l = i("E6P3"),
      d = i("w31X"),
      c = i("a6Zv"),
      u = i("mwaw")
    i.d(
      t,
      {},
      {
        X: function (e) {
          let t,
            i,
            f,
            p = (0, n.c)(17),
            { icon: m, className: h, fallback: g, monochrome: _ } = e,
            v = void 0 === h ? "icon-xs" : h,
            y = void 0 !== _ && _,
            b = (0, a._U)(m?.connectorId != null && void 0 === m.logoUrl ? u.I : null, m) ?? m,
            x = (0, c.Y)()
          p[0] !== v || p[1] !== g
            ? ((t = g ?? (0, s.jsx)(d.A, { className: v })), (p[0] = v), (p[1] = g), (p[2] = t))
            : (t = p[2])
          let w = t
          if (b?.connectorId != null) {
            let e
            return (
              p[3] !== v ||
              p[4] !== w ||
              p[5] !== b.connectorId ||
              p[6] !== b.logoDarkUrl ||
              p[7] !== b.logoUrl ||
              p[8] !== y
                ? ((e = (0, s.jsx)(o.R, {
                    className: v,
                    alt: "",
                    fallback: w,
                    knownAppId: b.connectorId,
                    logoDarkUrl: b.logoDarkUrl,
                    logoUrl: b.logoUrl,
                    monochrome: y,
                  })),
                  (p[3] = v),
                  (p[4] = w),
                  (p[5] = b.connectorId),
                  (p[6] = b.logoDarkUrl),
                  (p[7] = b.logoUrl),
                  (p[8] = y),
                  (p[9] = e))
                : (e = p[9]),
              e
            )
          }
          if (b?.logoUrl == null) return w
          let j = x ? b.logoDarkUrl : b.logoUrl
          return (
            p[10] !== v ? ((i = (0, r.A)("rounded-2xs", v)), (p[10] = v), (p[11] = i)) : (i = p[11]),
            p[12] !== w || p[13] !== y || p[14] !== j || p[15] !== i
              ? ((f = (0, s.jsx)(l.R, { className: i, alt: "", fallback: w, src: j, monochrome: y }, j)),
                (p[12] = w),
                (p[13] = y),
                (p[14] = j),
                (p[15] = i),
                (p[16] = f))
              : (f = p[16]),
            f
          )
        },
      },
    )
  },
  H7Ld(e, t, i) {
    var s = i("YWcr"),
      n = i("rS3J"),
      r = i("tQpF")
    function a({ defaultPrompt: e, pluginDisplayName: t, pluginId: i }) {
      let r = `[@${t}](${(0, n.b4)((0, s.vt)(i))})`
      return `${r} ${e?.trim() ?? ""}`
    }
    function o(e, t) {
      let i = (0, s.kI)(e)
      return i ? { path: t, iconSmall: i } : void 0
    }
    i.d(
      t,
      {},
      {
        D3: function ({ defaultPrompt: e, plugin: t, pluginDisplayName: i }) {
          let n = t.plugin.id
          return {
            prefillPrompt: a({ defaultPrompt: e, pluginDisplayName: i, pluginId: n }),
            prefillPluginMentionIcon: o(t, (0, s.vt)(n)),
          }
        },
        Dy: function (e) {
          return e?.map((e) => e.trim()).find((e) => e.length > 0) ?? null
        },
        KH: a,
        h0: "deep-research-workflow@openai-curated-remote",
        zg: function (e, t, i = "") {
          let s = (0, r.Pr)(t),
            a = (0, n.xR)(`@${e.name ?? t.displayName}`, s)
          return {
            activeProject: null,
            codexAppMode: "chat",
            prefillPrompt: `${a} ${i}`,
            prefillPluginMentionIcon: o(t, s),
            startInSidebar: !0,
          }
        },
      },
    )
  },
  Hhl4(e, t, i) {
    var s = i("fo2r"),
      n = i("XnTj"),
      r = i("Dgwo"),
      a = i("rWpV"),
      o = i("l00C"),
      l = i("OWtl"),
      d = i("rvFo")
    let c = ":workspace",
      u = ["permission-profiles", "list"]
    async function f(e, t, i, s) {
      let o = [],
        l = null
      try {
        do {
          let n = await (0, r.V)(e, t).sendRequest(
            "permissionProfile/list",
            { cursor: l, limit: 100, cwd: i },
            { ...(0, a.V)(), ...s },
          )
          ;(o.push(...n.data), (l = n.nextCursor))
        } while (null != l)
      } catch (e) {
        if ((0, n.Rg)(e, "permissionProfile/list")) return []
        throw e
      }
      return o
    }
    let p = (0, s.vU)(l.u, ({ hostId: e, cwd: t }, { get: i, scope: s }) => ({
      queryKey: [...u, e, t ?? "no-cwd"],
      enabled: i(o.n6, e),
      queryFn: () => f(s, e, t),
      staleTime: d.D.ONE_MINUTE,
      refetchOnMount: (e) => e.state.isInvalidated,
    }))
    i.d(
      t,
      {},
      {
        EJ: function (e, t, i) {
          let s = t?.allowedPermissionProfiles,
            n = e.filter(({ allowed: e, id: t }) => e && (null == s || !0 === s[t])),
            r = n.some(({ id: e }) => e === i) ? i : null,
            a = t?.defaultPermissions ?? r ?? (s?.[":read-only"] === !0 && !0 === s[c] ? c : null),
            o = null != a && n.some(({ id: e }) => e === a) ? a : null
          return { profiles: n, defaultProfileId: o }
        },
        gW: u,
        wY: f,
        yL: p,
      },
    )
  },
  UrCy(e, t, i) {
    var s = i("niyd"),
      n = i("iRMi"),
      r = i("V6y6"),
      a = i("wBBm"),
      o = i("fo2r"),
      l = i("Dgwo"),
      d = i("Biv6"),
      c = i("Gehy"),
      u = i("yGJW"),
      f = i("sLlu"),
      p = i("OWtl")
    i("G5p6")
    var m = i("WFY2"),
      h = i("rvFo")
    let g = ["windows-sandbox", "mode"],
      _ = ["windows-sandbox", "readiness"],
      v = {
        ready: n.CodexWindowsSandboxReadiness.CODEX_WINDOWS_SANDBOX_READINESS_READY,
        notConfigured: n.CodexWindowsSandboxReadiness.CODEX_WINDOWS_SANDBOX_READINESS_NOT_CONFIGURED,
        updateRequired: n.CodexWindowsSandboxReadiness.CODEX_WINDOWS_SANDBOX_READINESS_UPDATE_REQUIRED,
        checkFailed: n.CodexWindowsSandboxReadiness.CODEX_WINDOWS_SANDBOX_READINESS_CHECK_FAILED,
      },
      y = (0, o.vU)(p.u, (e, { scope: t }) => ({
        queryKey: x(e),
        queryFn: () =>
          (async function (e, t) {
            let i = "local" === t,
              s = i ? e.get(c.tg, t).analytics.completedId : void 0,
              r = (t) => {
                ;(0, u.yy)(e, n.CodexWindowsSandboxStateObserved, {
                  readiness: v[t],
                  localHost: i,
                  afterSetupAttemptId: s,
                })
              }
            try {
              let i = await (0, l.V)(e, t).sendRequest("windowsSandbox/readiness", void 0)
              return (r(i.status), i.status)
            } catch (e) {
              throw (
                r("checkFailed"),
                m.v.error("Failed to load Windows sandbox readiness", { safe: {}, sensitive: { error: e } }),
                e
              )
            }
          })(t, e),
        staleTime: h.D.INFINITE,
        retry: !1,
        retryOnMount: !1,
      }))
    function b(e) {
      return [...g, e]
    }
    function x(e) {
      return [..._, e]
    }
    i.d(
      t,
      {},
      {
        J: y,
        TO: b,
        Y: x,
        bi: function (e) {
          let t,
            i,
            n,
            c,
            u,
            h,
            g = (0, s.c)(17),
            _ = (0, o.gh)(p.u),
            v = (0, o.Ul)(d.Dc),
            y = e ?? v,
            x = (0, r.jE)(),
            w = (0, f.B)()
          g[0] !== y ? ((t = b(y)), (g[0] = y), (g[1] = t)) : (t = g[1])
          let j = t
          return (
            g[2] !== y || g[3] !== _
              ? ((i = (e) =>
                  (0, l.V)(_, y).sendRequest("config/batchWrite", {
                    edits: [{ keyPath: "windows.sandbox", value: e, mergeStrategy: null == e ? "replace" : "upsert" }],
                    filePath: null,
                    expectedVersion: null,
                  })),
                (g[2] = y),
                (g[3] = _),
                (g[4] = i))
              : (i = g[4]),
            g[5] !== x || g[6] !== j
              ? ((n = (e) => {
                  let t = x.getQueryData(j)
                  return (x.setQueryData(j, e), { previousMode: t })
                }),
                (c = (e, t, i) => {
                  ;(m.v.error("Failed to update Windows sandbox mode", { safe: { error: String(e) }, sensitive: {} }),
                    i?.previousMode !== void 0 && x.setQueryData(j, i.previousMode))
                }),
                (g[5] = x),
                (g[6] = j),
                (g[7] = n),
                (g[8] = c))
              : ((n = g[7]), (c = g[8])),
            g[9] !== w || g[10] !== j ? ((u = () => w(j)), (g[9] = w), (g[10] = j), (g[11] = u)) : (u = g[11]),
            g[12] !== i || g[13] !== n || g[14] !== c || g[15] !== u
              ? ((h = { mutationFn: i, onMutate: n, onError: c, onSettled: u }),
                (g[12] = i),
                (g[13] = n),
                (g[14] = c),
                (g[15] = u),
                (g[16] = h))
              : (h = g[16]),
            (0, a.n)(h)
          )
        },
        xV: function (e, t) {
          null != t && e.query.invalidate(y, t)
        },
      },
    )
  },
  TzfR(e, t, i) {
    var s = i("ASxG")
    let n = s._H3({
      account_residency_region: s.YjP().optional(),
      can_access_with_session: s.zMY().optional(),
      is_deactivated: s.zMY().optional(),
      is_fedramp_compliant_workspace: s.zMY().optional(),
      sso_connection_name: s.YjP().nullable().optional(),
    })
    function r(e) {
      let t = n.safeParse(e)
      return {
        accountResidencyRegion: t.success ? (t.data.account_residency_region ?? "no_constraint") : "no_constraint",
        canAccessWithSession: !t.success || !1 !== t.data.can_access_with_session,
        isDeactivated: t.success && !0 === t.data.is_deactivated,
        isFedrampCompliantWorkspace: t.success && !0 === t.data.is_fedramp_compliant_workspace,
        ssoConnectionName: t.success ? (t.data.sso_connection_name ?? null) : null,
      }
    }
    i.d(
      t,
      {},
      {
        Q: r,
        w: function (e, t) {
          let i = e?.accounts ?? [],
            s = new Map(i.map((e) => [e.id, e])),
            n = new Set([...(t ?? []), ...(e?.account_ordering ?? [])]),
            a = [
              ...Array.from(n).flatMap((e) => {
                let t = s.get(e)
                return null == t ? [] : [t]
              }),
              ...i.filter((e) => !n.has(e.id)),
            ],
            o = new Set(),
            l = !1,
            d = [],
            c = []
          for (let e of a) {
            if (o.has(e.id)) continue
            o.add(e.id)
            let t = "personal" === e.structure.toLowerCase()
            if (t && l) continue
            let i = {
              ...r(e),
              isPersonalWorkspace: t,
              workspaceAccountId: e.id,
              workspaceImageUrl: e.profile_picture_url ?? null,
              workspaceName: e.name?.trim() || null,
            }
            t ? ((l = !0), d.push(i)) : c.push(i)
          }
          return [...c, ...d]
        },
      },
    )
  },
  GEvD(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("JyQW"),
      a = i("f8Gx"),
      o = i("aEDv"),
      l = i("DXes"),
      d = i("AIpF"),
      c = i("fo2r"),
      u = i("QcW8"),
      f = i("ZU27"),
      p = i("n5iL"),
      m = i("HOLv"),
      h = i("tSEg"),
      g = i("dt6g"),
      _ = i("jZDY"),
      v = i("qsTb"),
      y = i("pZMh"),
      b = i("XbTJ"),
      x = i("Xfch")
    i.d(
      t,
      {},
      {
        o: function (e) {
          let t,
            i,
            w,
            j,
            k,
            A,
            P = (0, n.c)(22),
            { bubbled: S, surface: I } = e,
            M = void 0 !== S && S,
            C = void 0 === I ? "toolbar" : I,
            T = (0, c.gh)(h.GD),
            E = (0, c.Ul)(x.nq),
            N = (0, _.I)(),
            D = (0, c.Ul)(u.eN) && N,
            q = (0, c.Ul)(x._y),
            F = (0, c.Ul)(u.Rl),
            R = (0, c.Ul)(y.FI),
            O = F || "full" === R,
            U = (0, c._U)(p.X1, "showWorkspaceTabView")
          if (D || !E) return null
          let z = "viewer" === C ? d.n : l.E,
            L = "viewer" === C ? o.V : a.K,
            B = !O
          P[0] !== T
            ? ((t = (e) => {
                let t = () => {
                    ;(0, g.$)(T, "layout_button", () => (0, b.Ui)(T, "full"))
                  },
                  i = T.get(f.It.activeTab$)
                e.detail > 0 && !T.get(f.im) && T.get(y.dS) && i?.tabType.transitionFullView != null
                  ? i.tabType.transitionFullView(T, i.props, t)
                  : t()
              }),
              (P[0] = T),
              (P[1] = t))
            : (t = P[1])
          let W = O ? L : z
          P[2] !== W
            ? ((i = (0, s.jsx)(m.I, { className: "shrink-0", asset: W, focusable: "false" })), (P[2] = W), (P[3] = i))
            : (i = P[3])
          let G = O && q
          ;(P[4] !== i || P[5] !== G
            ? ((w = (0, s.jsxs)(s.Fragment, { children: [i, G] })), (P[4] = i), (P[5] = G), (P[6] = w))
            : (w = P[6]),
            P[7] !== O || P[8] !== q || P[9] !== B || P[10] !== t || P[11] !== w
              ? ((j = {
                  "aria-label": q,
                  "aria-pressed": O,
                  "data-app-shell-focus-area": "right-panel",
                  "data-app-shell-workspace-layout-toggle": "right-panel",
                  uniform: B,
                  onClick: t,
                  children: w,
                }),
                (P[7] = O),
                (P[8] = q),
                (P[9] = B),
                (P[10] = t),
                (P[11] = w),
                (P[12] = j))
              : (j = P[12]))
          let K = j
          return (
            P[13] !== M || P[14] !== K || P[15] !== O || P[16] !== C
              ? ((k =
                  "viewer" === C
                    ? (0, s.jsx)(v.DW, { ...K })
                    : (0, s.jsx)(v.J5.Button, {
                        ...K,
                        className: M ? "conversation-header-control" : void 0,
                        size: O ? "toolbarLabel" : "toolbar",
                      })),
                (P[13] = M),
                (P[14] = K),
                (P[15] = O),
                (P[16] = C),
                (P[17] = k))
              : (k = P[17]),
            P[18] !== q || P[19] !== U || P[20] !== k
              ? ((A = (0, s.jsx)(r.m, { openDelay: 250, shortcut: U, content: q, children: k })),
                (P[18] = q),
                (P[19] = U),
                (P[20] = k),
                (P[21] = A))
              : (A = P[21]),
            A
          )
        },
      },
    )
  },
  Xfch(e, t, i) {
    var s = i("fo2r"),
      n = i("QcW8"),
      r = i("ZU27"),
      a = i("gbrq"),
      o = i("svjy"),
      l = i("tSEg"),
      d = i("moBM"),
      c = i("AkAe"),
      u = i("pZMh")
    let f = (0, s.un)(
        l.GD,
        ({ get: e }) => !e(c.o6) && !e(l.Rj) && ("full" === e(u.FI) || e(n.dX) || e(u.BH).length > 0 || e(d.qJ)),
      ),
      p = (0, s.un)(
        l.GD,
        ({ get: e }) =>
          !e(l.Rj) && (e(n.Rl) || (e(r.It.activeTab$)?.tabType.allowFullWidth !== !1 && (e(n.af) ? e(f) : e(a.SZ)))),
      ),
      m = (0, s.un)(l.GD, ({ get: e }) => "full" === e(u.FI) && (e(r.It.tabs$).length > 0 || e(d.qJ))),
      h = (0, s.un)(l.GD, ({ get: e }) => {
        let t = e(o.g),
          i = e(u.FI)
        return e(d.Nz) && "split" === i
          ? e(g)
          : e(m)
            ? t.formatMessage({
                id: "threadWorkspace.layout.splitView",
                defaultMessage: "Enter split view",
                description: "Shows Chat beside the content tabs",
              })
            : "chat" !== i
              ? t.formatMessage({
                  id: "threadWorkspace.layout.hideTabs",
                  defaultMessage: "Hide tabs",
                  description: "Hides the content tabs and leaves Chat visible",
                })
              : t.formatMessage({
                  id: "threadWorkspace.layout.showTabs",
                  defaultMessage: "Show tabs",
                  description: "Shows retained content tabs beside Chat in split view",
                })
      }),
      g = (0, s.un)(l.GD, ({ get: e }) => {
        let t = e(o.g)
        return e(n.Rl) || "full" === e(u.FI)
          ? t.formatMessage({
              id: "threadWorkspace.layout.exitFullView",
              defaultMessage: "Exit full view",
              description: "Button label for restoring the previous layout when a tab or panel fills the workspace",
            })
          : e(n.af) && 0 === e(r.It.tabs$).length
            ? t.formatMessage({
                id: "threadWorkspace.layout.newTabInFullView",
                defaultMessage: "New tab in full view",
                description: "Creates a content tab that fills the workspace",
              })
            : t.formatMessage({
                id: "threadWorkspace.layout.enterFullView",
                defaultMessage: "Enter full view",
                description: "Expands the active content tab to fill the workspace",
              })
      })
    i.d(t, {}, { PW: f, Sq: h, _y: g, nq: p })
  },
  Eq25(e, t, i) {
    i.d(
      t,
      {},
      {
        x: function (e) {
          let t, i
          return (...s) => {
            let n = t
            return (
              (n && n.length === s.length && s.every((e, t) => Object.is(e, n[t]))) || ((i = e(...s)), (t = s)),
              i
            )
          }
        },
      },
    )
  },
  dS6X(e, t, i) {
    var s = i("UP8A"),
      n = i("v5Cs"),
      r = TypeError
    e.exports = function (e) {
      if (s(e)) return e
      throw new r(n(e) + " is not a function")
    }
  },
  aRew(e, t, i) {
    var s = i("dBSE"),
      n = String,
      r = TypeError
    e.exports = function (e) {
      if (s(e)) return e
      throw new r(n(e) + " is not an object")
    }
  },
  M4Rs(e, t, i) {
    var s = i("lbJk"),
      n = s({}.toString),
      r = s("".slice)
    e.exports = function (e) {
      return r(n(e), 8, -1)
    }
  },
  Szsi(e) {
    e.exports = function (e, t) {
      return { enumerable: !(1 & e), configurable: !(2 & e), writable: !(4 & e), value: t }
    }
  },
  FgJi(e, t, i) {
    var s = i("vlAc"),
      n = Object.defineProperty
    e.exports = function (e, t) {
      try {
        n(s, e, { value: t, configurable: !0, writable: !0 })
      } catch (i) {
        s[e] = t
      }
      return t
    }
  },
  ritu(e, t, i) {
    e.exports = !i("MGoG")(function () {
      return (
        7 !==
        Object.defineProperty({}, 1, {
          get: function () {
            return 7
          },
        })[1]
      )
    })
  },
  be5s(e, t, i) {
    var s = i("vlAc"),
      n = i("dBSE"),
      r = s.document,
      a = n(r) && n(r.createElement)
    e.exports = function (e) {
      return a ? r.createElement(e) : {}
    }
  },
  RpEq(e, t, i) {
    var s = i("vlAc").navigator,
      n = s && s.userAgent
    e.exports = n ? String(n) : ""
  },
  cOJA(e, t, i) {
    var s,
      n,
      r = i("vlAc"),
      a = i("RpEq"),
      o = r.process,
      l = r.Deno,
      d = (o && o.versions) || (l && l.version),
      c = d && d.v8
    ;(c && (n = (s = c.split("."))[0] > 0 && s[0] < 4 ? 1 : +(s[0] + s[1])),
      !n && a && (!(s = a.match(/Edge\/(\d+)/)) || s[1] >= 74) && (s = a.match(/Chrome\/(\d+)/)) && (n = +s[1]),
      (e.exports = n))
  },
  MGoG(e) {
    e.exports = function (e) {
      try {
        return !!e()
      } catch (e) {
        return !0
      }
    }
  },
  kRXN(e, t, i) {
    e.exports = !i("MGoG")(function () {
      var e = function () {}.bind()
      return "function" != typeof e || e.hasOwnProperty("prototype")
    })
  },
  z7cn(e, t, i) {
    var s = i("kRXN"),
      n = Function.prototype.call
    e.exports = s
      ? n.bind(n)
      : function () {
          return n.apply(n, arguments)
        }
  },
  lbJk(e, t, i) {
    var s = i("kRXN"),
      n = Function.prototype,
      r = n.call,
      a = s && n.bind.bind(r, r)
    e.exports = s
      ? a
      : function (e) {
          return function () {
            return r.apply(e, arguments)
          }
        }
  },
  lcaZ(e, t, i) {
    var s = i("vlAc"),
      n = i("UP8A")
    e.exports = function (e, t) {
      var i
      return arguments.length < 2 ? (n((i = s[e])) ? i : void 0) : s[e] && s[e][t]
    }
  },
  Dg3G(e, t, i) {
    var s = i("dS6X"),
      n = i("sFRP")
    e.exports = function (e, t) {
      var i = e[t]
      return n(i) ? void 0 : s(i)
    }
  },
  vlAc(e, t, i) {
    var s = function (e) {
      return e && e.Math === Math && e
    }
    e.exports =
      s("object" == typeof globalThis && globalThis) ||
      s("object" == typeof window && window) ||
      s("object" == typeof self && self) ||
      s("object" == typeof i.g && i.g) ||
      s("object" == typeof this && this) ||
      (function () {
        return this
      })() ||
      Function("return this")()
  },
  QKnk(e, t, i) {
    var s = i("lbJk"),
      n = i("fuV1"),
      r = s({}.hasOwnProperty)
    e.exports =
      Object.hasOwn ||
      function (e, t) {
        return r(n(e), t)
      }
  },
  QqHG(e, t, i) {
    var s = i("ritu"),
      n = i("MGoG"),
      r = i("be5s")
    e.exports =
      !s &&
      !n(function () {
        return (
          7 !==
          Object.defineProperty(r("div"), "a", {
            get: function () {
              return 7
            },
          }).a
        )
      })
  },
  EzAB(e, t, i) {
    var s = i("lbJk"),
      n = i("MGoG"),
      r = i("M4Rs"),
      a = Object,
      o = s("".split)
    e.exports = n(function () {
      return !a("z").propertyIsEnumerable(0)
    })
      ? function (e) {
          return "String" === r(e) ? o(e, "") : a(e)
        }
      : a
  },
  UP8A(e) {
    var t = "object" == typeof document && document.all
    e.exports =
      void 0 === t && void 0 !== t
        ? function (e) {
            return "function" == typeof e || e === t
          }
        : function (e) {
            return "function" == typeof e
          }
  },
  sFRP(e) {
    e.exports = function (e) {
      return null == e
    }
  },
  dBSE(e, t, i) {
    var s = i("UP8A")
    e.exports = function (e) {
      return "object" == typeof e ? null !== e : s(e)
    }
  },
  kPrk(e) {
    e.exports = !1
  },
  vJHk(e, t, i) {
    var s = i("lcaZ"),
      n = i("UP8A"),
      r = i("RmRk"),
      a = i("pyD8"),
      o = Object
    e.exports = a
      ? function (e) {
          return "symbol" == typeof e
        }
      : function (e) {
          var t = s("Symbol")
          return n(t) && r(t.prototype, o(e))
        }
  },
  oP4q(e, t, i) {
    var s = i("ritu"),
      n = i("QqHG"),
      r = i("Q5Uw"),
      a = i("aRew"),
      o = i("Quqj"),
      l = TypeError,
      d = Object.defineProperty,
      c = Object.getOwnPropertyDescriptor,
      u = "enumerable",
      f = "configurable",
      p = "writable"
    t.f = s
      ? r
        ? function (e, t, i) {
            if (
              (a(e), (t = o(t)), a(i), "function" == typeof e && "prototype" === t && "value" in i && p in i && !i[p])
            ) {
              var s = c(e, t)
              s &&
                s[p] &&
                ((e[t] = i.value),
                (i = { configurable: f in i ? i[f] : s[f], enumerable: u in i ? i[u] : s[u], writable: !1 }))
            }
            return d(e, t, i)
          }
        : d
      : function (e, t, i) {
          if ((a(e), (t = o(t)), a(i), n))
            try {
              return d(e, t, i)
            } catch (e) {}
          if ("get" in i || "set" in i) throw new l("Accessors not supported")
          return ("value" in i && (e[t] = i.value), e)
        }
  },
  aNGg(e, t, i) {
    var s = i("ritu"),
      n = i("z7cn"),
      r = i("cyXn"),
      a = i("Szsi"),
      o = i("MV5a"),
      l = i("Quqj"),
      d = i("QKnk"),
      c = i("QqHG"),
      u = Object.getOwnPropertyDescriptor
    t.f = s
      ? u
      : function (e, t) {
          if (((e = o(e)), (t = l(t)), c))
            try {
              return u(e, t)
            } catch (e) {}
          if (d(e, t)) return a(!n(r.f, e, t), e[t])
        }
  },
  RmRk(e, t, i) {
    e.exports = i("lbJk")({}.isPrototypeOf)
  },
  cyXn(e, t) {
    var i = {}.propertyIsEnumerable,
      s = Object.getOwnPropertyDescriptor
    t.f =
      s && !i.call({ 1: 2 }, 1)
        ? function (e) {
            var t = s(this, e)
            return !!t && t.enumerable
          }
        : i
  },
  mGId(e, t, i) {
    var s = i("z7cn"),
      n = i("UP8A"),
      r = i("dBSE"),
      a = TypeError
    e.exports = function (e, t) {
      var i, o
      if (
        ("string" === t && n((i = e.toString)) && !r((o = s(i, e)))) ||
        (n((i = e.valueOf)) && !r((o = s(i, e)))) ||
        ("string" !== t && n((i = e.toString)) && !r((o = s(i, e))))
      )
        return o
      throw new a("Can't convert object to primitive value")
    }
  },
  Rim5(e, t, i) {
    var s = i("sFRP"),
      n = TypeError
    e.exports = function (e) {
      if (s(e)) throw new n("Can't call method on " + e)
      return e
    }
  },
  r60i(e, t, i) {
    var s = i("kPrk"),
      n = i("vlAc"),
      r = i("FgJi"),
      a = "__core-js_shared__",
      o = (e.exports = n[a] || r(a, {}))
    ;(o.versions || (o.versions = [])).push({
      version: "3.46.0",
      mode: s ? "pure" : "global",
      copyright: "\xa9 2014-2025 Denis Pushkarev (zloirock.ru), 2025 CoreJS Company (core-js.io)",
      license: "https://github.com/zloirock/core-js/blob/v3.46.0/LICENSE",
      source: "https://github.com/zloirock/core-js",
    })
  },
  AGIv(e, t, i) {
    var s = i("r60i")
    e.exports = function (e, t) {
      return s[e] || (s[e] = t || {})
    }
  },
  mPJy(e, t, i) {
    var s = i("cOJA"),
      n = i("MGoG"),
      r = i("vlAc").String
    e.exports =
      !!Object.getOwnPropertySymbols &&
      !n(function () {
        var e = Symbol("symbol detection")
        return !r(e) || !(Object(e) instanceof Symbol) || (!Symbol.sham && s && s < 41)
      })
  },
  MV5a(e, t, i) {
    var s = i("EzAB"),
      n = i("Rim5")
    e.exports = function (e) {
      return s(n(e))
    }
  },
  fuV1(e, t, i) {
    var s = i("Rim5"),
      n = Object
    e.exports = function (e) {
      return n(s(e))
    }
  },
  NuUD(e, t, i) {
    var s = i("z7cn"),
      n = i("dBSE"),
      r = i("vJHk"),
      a = i("Dg3G"),
      o = i("mGId"),
      l = i("eUVA"),
      d = TypeError,
      c = l("toPrimitive")
    e.exports = function (e, t) {
      if (!n(e) || r(e)) return e
      var i,
        l = a(e, c)
      if (l) {
        if ((void 0 === t && (t = "default"), !n((i = s(l, e, t))) || r(i))) return i
        throw new d("Can't convert object to primitive value")
      }
      return (void 0 === t && (t = "number"), o(e, t))
    }
  },
  Quqj(e, t, i) {
    var s = i("NuUD"),
      n = i("vJHk")
    e.exports = function (e) {
      var t = s(e, "string")
      return n(t) ? t : t + ""
    }
  },
  v5Cs(e) {
    var t = String
    e.exports = function (e) {
      try {
        return t(e)
      } catch (e) {
        return "Object"
      }
    }
  },
  JZZs(e, t, i) {
    var s = i("lbJk"),
      n = 0,
      r = Math.random(),
      a = s((1.1).toString)
    e.exports = function (e) {
      return "Symbol(" + (void 0 === e ? "" : e) + ")_" + a(++n + r, 36)
    }
  },
  pyD8(e, t, i) {
    e.exports = i("mPJy") && !Symbol.sham && "symbol" == typeof Symbol.iterator
  },
  Q5Uw(e, t, i) {
    var s = i("ritu"),
      n = i("MGoG")
    e.exports =
      s &&
      n(function () {
        return 42 !== Object.defineProperty(function () {}, "prototype", { value: 42, writable: !1 }).prototype
      })
  },
  eUVA(e, t, i) {
    var s = i("vlAc"),
      n = i("AGIv"),
      r = i("QKnk"),
      a = i("JZZs"),
      o = i("mPJy"),
      l = i("pyD8"),
      d = s.Symbol,
      c = n("wks"),
      u = l ? d.for || d : (d && d.withoutSetter) || a
    e.exports = function (e) {
      return (r(c, e) || (c[e] = o && r(d, e) ? d[e] : u("Symbol." + e)), c[e])
    }
  },
  f8Gx(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "chevron-down-left-chevron-up-right-sm-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.459961, y: 3.500977, width: 9.080078, height: 8.998047 },
        visualBounds: { x: 3.459961, y: 3.500977, width: 9.080078, height: 8.998047 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.459961, y: 3.500977, width: 9.080078, height: 8.998047 },
        center: { x: 8, y: 8 },
        insets: { top: 3.500977, right: 3.459961, bottom: 3.500976, left: 3.459961 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.75 8.4875c0.4375 0 0.775 0.35 0.775 0.775v2.7125c0 0.2875-0.225 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-2.4375h-2.4875c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h2.7625z" fill="currentColor"/> <path d="M9 3.5c0.2875 0 0.525 0.2375 0.525 0.525v2.4375h2.4875c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-2.7625c-0.4375 0-0.775-0.35-0.775-0.775v-2.7125c0-0.2875 0.225-0.525 0.525-0.525z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { K: s })
  },
  aEDv(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "chevron-down-left-chevron-up-right-sm-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 4.316406, y: 4.368164, width: 11.367188, height: 11.263672 },
        visualBounds: { x: 4.316406, y: 4.368164, width: 11.367188, height: 11.263672 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.316406, y: 4.368164, width: 11.367188, height: 11.263672 },
        center: { x: 10, y: 10 },
        insets: { top: 4.368164, right: 4.316406, bottom: 4.368164, left: 4.316406 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.5 10.60938c0.51563 0 0.92188 0.40625 0.92188 0.90625v3.45312c0 0.35938-0.29688 0.65625-0.67188 0.65625-0.35937 0-0.65625-0.29687-0.65625-0.65625v-3.03125h-3.10937c-0.375 0-0.67188-0.29687-0.67188-0.67187 0-0.35938 0.29688-0.65625 0.67188-0.65625h3.51562z" fill="currentColor"/> <path d="M11.25 4.375c0.35938 0 0.65625 0.29688 0.65625 0.65625v3.03125h3.10938c0.375 0 0.67187 0.29688 0.67187 0.67188 0 0.35937-0.29687 0.65625-0.67187 0.67187h-3.51563c-0.51562 0-0.92187-0.42187-0.92187-0.92187v-3.45313c0-0.35937 0.29687-0.65625 0.67187-0.65625z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { V: s })
  },
  chQh(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "chevron-left-md-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 6.297607, y: 4.124512, width: 6.577881, height: 11.750977 },
        visualBounds: { x: 6.297607, y: 4.124512, width: 6.577881, height: 11.750977 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 6.297607, y: 4.124512, width: 6.577881, height: 11.750977 },
        center: { x: 9.586548, y: 10.000001 },
        insets: { top: 4.124512, right: 7.124512, bottom: 4.124511, left: 6.297607 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.586548, y: 10.000001 },
          foreground: { x: 9.586548, y: 10.000001 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.625 14.375c0.32813 0.34375 0.32813 0.90625 0 1.25-0.34375 0.32813-0.90625 0.32813-1.25 0l-4.70312-4.71875c-0.5-0.5-0.5-1.3125 0-1.8125l4.70312-4.71875c0.34375-0.32812 0.90625-0.32812 1.25 0 0.32813 0.34375 0.32813 0.90625 0 1.25l-4.39062 4.375 4.39062 4.375z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { E: s })
  },
  DXes(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "chevron-up-right-chevron-down-left-sm-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 4.132813, y: 4.149414, width: 7.734375, height: 7.701172 },
        visualBounds: { x: 4.132813, y: 4.149414, width: 7.734375, height: 7.701172 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.132813, y: 4.149414, width: 7.734375, height: 7.701172 },
        center: { x: 8, y: 8 },
        insets: { top: 4.149414, right: 4.132812, bottom: 4.149414, left: 4.132813 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.6625 7.8375c0.2875 0 0.525 0.2375 0.525 0.525v2.4375h2.4875c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-2.7625c-0.4375 0-0.775-0.35-0.775-0.775v-2.7125c0-0.2875 0.225-0.525 0.525-0.525z" fill="currentColor"/> <path d="M11.0875 4.15c0.4375 0 0.775 0.35 0.775 0.775v2.7125c0 0.2875-0.225 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-2.4375h-2.4875c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h2.7625z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { E: s })
  },
  AIpF(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "chevron-up-right-chevron-down-left-sm-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 5.157715, y: 5.178223, width: 9.68457, height: 9.643555 },
        visualBounds: { x: 5.157715, y: 5.178223, width: 9.68457, height: 9.643555 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 5.157715, y: 5.178223, width: 9.68457, height: 9.643555 },
        center: { x: 10, y: 10 },
        insets: { top: 5.178223, right: 5.157715, bottom: 5.178222, left: 5.157715 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M5.82813 9.79688c0.35937 0 0.65625 0.29687 0.65625 0.65625v3.03125h3.10937c0.375 0 0.67188 0.3125 0.67188 0.67187 0 0.375-0.29688 0.67188-0.67188 0.67188h-3.51562c-0.51563 0-0.92188-0.42188-0.92188-0.92188v-3.45312c0-0.35938 0.29688-0.65625 0.67188-0.65625z" fill="currentColor"/> <path d="M13.92188 5.17188c0.51562 0 0.92187 0.42187 0.92187 0.92187v3.45313c0 0.35937-0.29687 0.65625-0.67187 0.65625-0.35938 0-0.65625-0.29688-0.65625-0.65625v-3.03125h-3.10938c-0.375 0-0.67187-0.3125-0.67187-0.67188 0-0.375 0.29687-0.67187 0.67187-0.67187h3.51563z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { n: s })
  },
  Bzbu(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "circle-info-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        visualBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        center: { x: 12, y: 12 },
        insets: { top: 2.25, right: 2.25, bottom: 2.25, left: 2.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12 11.25c0.4125 0 0.75 0.3375 0.75 0.75v3.99375c0 0.4125-0.3375 0.75-0.75 0.75-0.4125 0-0.75-0.3375-0.75-0.75v-3.99375c0-0.4125 0.3375-0.75 0.75-0.75z" fill="currentColor"/> <path d="M12.09375 7.425c0.4875 0.05625 0.8625 0.46875 0.8625 0.95625 0 0.54375-0.43125 0.975-0.95625 0.975-0.50625 0-0.9-0.39375-0.95625-0.8625l0-0.1125 0-0.09375c0.05625-0.4875 0.45-0.8625 0.95625-0.8625l0.09375 0z" fill="currentColor"/> <path d="M12 2.25c5.38125 0 9.75 4.36875 9.75 9.75 0 5.38125-4.36875 9.75-9.75 9.75-5.38125 0-9.75-4.36875-9.75-9.75 0-5.38125 4.36875-9.75 9.75-9.75zM12 3.75c-4.55625 0-8.25 3.69375-8.25 8.25 0 4.55625 3.69375 8.25 8.25 8.25 4.55625 0 8.25-3.69375 8.25-8.25 0-4.55625-3.69375-8.25-8.25-8.25z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { b: s })
  },
  qXUA(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "clock-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
        visualBounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
        center: { x: 6, y: 6 },
        insets: { top: 1.099609, right: 1.09961, bottom: 1.09961, left: 1.099609 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6 }, foreground: { x: 6, y: 6 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6 3.103125c0.225 0 0.403125 0.178125 0.403125 0.39375v2.4c0 0.16875-0.075 0.3375-0.196875 0.459375l-1.171875 1.18125c-0.075 0.075-0.178125 0.1125-0.28125 0.1125-0.225 0-0.403125-0.178125-0.403125-0.403125 0-0.103125 0.0375-0.20625 0.1125-0.28125l1.134375-1.134375v-2.334375c0-0.215625 0.178125-0.39375 0.403125-0.39375z" fill="currentColor"/> <path d="M6 1.096875c2.709375 0 4.903125 2.19375 4.903125 4.903125 0 2.709375-2.19375 4.903125-4.903125 4.903125-2.709375 0-4.903125-2.19375-4.903125-4.903125 0-2.709375 2.19375-4.903125 4.903125-4.903125zM6 1.903125c-2.26875 0-4.096875 1.828125-4.096875 4.096875 0 2.26875 1.828125 4.096875 4.096875 4.096875 2.26875 0 4.096875-1.828125 4.096875-4.096875 0-2.26875-1.828125-4.096875-4.096875-4.096875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { G: s })
  },
  pMWZ(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "megaphone-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.208496, y: 2.350342, width: 17.166992, height: 16.024658 },
        visualBounds: { x: 1.208496, y: 2.350342, width: 17.166992, height: 16.024658 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.208496, y: 2.350342, width: 17.166992, height: 16.024658 },
        center: { x: 9.791992, y: 10.362671 },
        insets: { top: 2.350342, right: 1.624512, bottom: 1.625, left: 1.208496 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.791992, y: 10.362671 },
          foreground: { x: 9.791992, y: 10.362671 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M14.95313 2.51563c1.65625-0.625 3.42187 0.60937 3.42187 2.375v9.04687c0 1.73438-1.70312 2.95313-3.34375 2.40625l-2.90625-0.96875v0.04688c0 0.79687-0.23437 1.54687-0.78125 2.10937-0.5625 0.57813-1.32812 0.84375-2.17187 0.84375-0.85938 0-1.625-0.26562-2.17188-0.84375-0.54687-0.5625-0.79687-1.3125-0.79687-2.10937v-2.01563c-0.0625-0.01562-0.14063-0.03125-0.21875-0.03125h-2.23438c-1.40625 0-2.54687-1.14062-2.54687-2.54687v-2.5c0-1.40625 1.14062-2.53125 2.54687-2.53125h2.20313c0.09375 0 0.1875-0.01563 0.26562-0.0625l8.73438-3.21875zM7.95313 15.42188c0 0.45312 0.14062 0.73437 0.29687 0.89062 0.15625 0.17188 0.4375 0.3125 0.92188 0.3125 0.46875 0 0.75-0.14062 0.90625-0.3125 0.15625-0.15625 0.29687-0.4375 0.29687-0.89062v-0.625l-2.42187-0.8125v1.4375zM16.625 4.89063c0-0.54688-0.54687-0.9375-1.0625-0.73438l-8.64062 3.1875v4.45313l8.65625 2.89062c0.51562 0.17188 1.04687-0.20312 1.04687-0.75v-9.04687zM3.75 7.54688c-0.4375 0-0.79687 0.34375-0.79687 0.78125v2.5c0 0.4375 0.35937 0.79687 0.79687 0.79687h1.42188v-4.07812h-1.42188z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { T: s })
  },
  awoV(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "multicolor-app-window-pointer-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2, y: 3, width: 21.437073, height: 20.260254 },
        visualBounds: { x: 2, y: 3, width: 21.437073, height: 20.260254 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#DFDFDF",
            bounds: { x: 2, y: 3, width: 20, height: 18 },
            wideGamut: "color(display-p3 0.8733 0.8733 0.8733)",
          },
          {
            role: "fixed",
            color: "#009EEA",
            bounds: { x: 2, y: 3, width: 21.437073, height: 20.260254 },
            wideGamut: "color(display-p3 0.0000 0.6196 0.9176)",
          },
          {
            role: "fixed",
            color: "#A5E1FF",
            bounds: { x: 5, y: 5, width: 13.5, height: 2 },
            wideGamut: "color(display-p3 0.6471 0.8824 1.0000)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 2, y: 3, width: 21.437073, height: 20.260254 },
        center: { x: 12.718537, y: 13.130127 },
        insets: { top: 3, right: 0.562927, bottom: 0.739746, left: 2 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12.718537, y: 13.130127 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6 21c-0.775 0-1.4625-0.1625-2.075-0.5-0.6125-0.3375-1.0875-0.8125-1.425-1.425-0.3375-0.6125-0.5-1.3-0.5-2.075v-10c0-0.775 0.1625-1.4625 0.5-2.075 0.3375-0.6125 0.8125-1.075 1.425-1.4125 0.6125-0.3375 1.3-0.5125 2.075-0.5125h12c0.775 0 1.4625 0.175 2.075 0.5125 0.6125 0.3375 1.075 0.8 1.4125 1.4125 0.3375 0.6125 0.5125 1.3 0.5125 2.075v9l-5 5h-11z" fill="#DFDFDF"/> <path d="M18 3c0.775 0 1.4625 0.175 2.075 0.5125 0.6125 0.3375 1.075 0.8 1.4125 1.4125 0.3375 0.6125 0.5125 1.3 0.5125 2.075v2h-20v-2c0-0.775 0.1625-1.4625 0.5-2.075 0.3375-0.6125 0.8125-1.075 1.425-1.4125 0.6125-0.3375 1.3-0.5125 2.075-0.5125h12z" fill="#009EEA"/> <path d="M9.5 6c0-0.55 0.45-1 1-1h7c0.55 0 1 0.45 1 1 0 0.55-0.45 1-1 1h-7c-0.55 0-1-0.45-1-1z" fill="#A5E1FF"/> <path d="M5.2875 6.7125c0.2 0.1875 0.4375 0.2875 0.7125 0.2875 0.275 0 0.5125-0.1 0.7-0.2875 0.2-0.2 0.3-0.4375 0.3-0.7125 0-0.275-0.1-0.5125-0.3-0.7-0.1875-0.2-0.425-0.3-0.7-0.3-0.275 0-0.5125 0.1-0.7125 0.3-0.1875 0.1875-0.2875 0.425-0.2875 0.7 0 0.275 0.1 0.5125 0.2875 0.7125z" fill="#A5E1FF"/> <path d="M16.15 23.075c-0.35-0.1875-0.5875-0.4875-0.725-0.8875l-2.825-7.9c-0.1-0.3-0.125-0.5875-0.075-0.8625 0.0625-0.275 0.1875-0.5125 0.375-0.7 0.1875-0.1875 0.425-0.3125 0.7-0.3625 0.275-0.0625 0.5625-0.0375 0.8625 0.075l7.9 2.825c0.4 0.1375 0.7 0.3875 0.8875 0.7375 0.2 0.3375 0.2375 0.6875 0.125 1.0625-0.1 0.35-0.35 0.6375-0.7625 0.8375l-3.0125 1.525-1.5125 3.0125c-0.2125 0.4125-0.5 0.6625-0.8625 0.7625-0.375 0.1125-0.725 0.0625-1.075-0.125z" fill="#009EEA"/>',
      ],
    })
    i.d(t, {}, { j: s })
  },
  I3dv(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "plus-md-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 3.125, y: 3.125, width: 13.75, height: 13.75 },
        visualBounds: { x: 3.125, y: 3.125, width: 13.75, height: 13.75 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.125, y: 3.125, width: 13.75, height: 13.75 },
        center: { x: 10, y: 10 },
        insets: { top: 3.125, right: 3.125, bottom: 3.125, left: 3.125 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 3.125c0.48438 0 0.875 0.39063 0.875 0.875v5.125h5.125c0.48438 0 0.875 0.39063 0.875 0.875 0 0.48438-0.39062 0.875-0.875 0.875h-5.125v5.125c0 0.48438-0.39062 0.875-0.875 0.875-0.48437 0-0.875-0.39062-0.875-0.875v-5.125h-5.125c-0.48437 0-0.875-0.39062-0.875-0.875 0-0.48437 0.39063-0.875 0.875-0.875h5.125v-5.125c0-0.48437 0.39063-0.875 0.875-0.875z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { M: s })
  },
  pUwf(e, t, i) {
    var s = i("alUj"),
      n = i("AApV"),
      r = i("Qoj2"),
      a = i("r5zX"),
      o = i("zJHV"),
      l = i("emwQ")
    i.d(
      t,
      {},
      {
        x: function ({ children: e, isValidProp: t, ...i }) {
          t && (0, o.D)(t)
          let d = (0, n.useContext)(a.Q)
          ;(((i = { ...d, ...i }).transition = (0, r.K)(i.transition, d.transition)),
            (i.isStatic = (0, l.M)(() => i.isStatic)))
          let c = (0, n.useMemo)(
            () => i,
            [JSON.stringify(i.transition), i.transformPagePoint, i.reducedMotion, i.skipAnimations],
          )
          return (0, s.jsx)(a.Q.Provider, { value: c, children: e })
        },
      },
    )
  },
}
//# sourceMappingURL=478137.81e0df0f7c.js.map
