export const __rspack_esm_ids = [101248]
export const __webpack_modules__ = {
  BgpX(e, t, a) {
    var r = a("fo2r"),
      s = a("SPnB"),
      i = a("OWtl")
    function n(e, t) {
      return null == e || null == t
        ? e === t
        : e.accountId === t.accountId && e.userId === t.userId && e.accountUserId === t.accountUserId
    }
    a.d(
      t,
      {},
      {
        B: n,
        u: function () {
          let e = (0, r.un)(
            i.u,
            ({ get: e }) => {
              let t = e(s.PO),
                a = e(s.chatGptAuthenticatedAccountId$),
                r = e(s.o8),
                i = e(s.Kw)
              return !t.authLoading &&
                "chatgpt" === t.authMethod &&
                !0 === t.hasChatGptToken &&
                e(s.MS) &&
                null != a &&
                null != r &&
                null != i
                ? { accountId: a, userId: r, accountUserId: i }
                : null
            },
            { isEqual: n },
          )
          return { identity$: e, isCurrent: (t, a) => n(t.get(e), a) }
        },
      },
    )
  },
  dMvT(e, t, a) {
    var r = a("NwSQ"),
      s = a("meUz"),
      i = a("T5JX"),
      n = a("Kwur"),
      o = a("ilGw")
    a.d(
      t,
      {},
      {
        M: async function ({
          accountId: e,
          requestBody: t,
          appearance: a,
          cancelUrl: c,
          purchaseAttemptId: l,
          isSitesPurchase: d,
          signal: u,
          expectedIdentity: m,
          assertCurrent: f,
          isExpectedError: h,
        }) {
          ;(u.throwIfAborted(), f?.())
          let p = new URLSearchParams(window.location.search),
            v = (0, o.f)(p),
            [_, b] = await Promise.all([t, (0, i.Xn)("chatgpt_checkout")])
          ;(u.throwIfAborted(), f?.())
          let y = _.checkout_source ?? ("unknown" === v ? null : v),
            x = await n.Request.safePost("/payments/checkout", {
              additionalHeaders: { ...b, "ChatGPT-Account-ID": e, [s.zBc]: e },
              signal: u,
              expectedIdentity: m,
              assertRequestCurrent: f,
              isExpectedError: h,
              requestBody: { ..._, checkout_source: y, checkout_appearance: a, cancel_url: c, purchase_attempt_id: l },
            })
          return (
            u.throwIfAborted(),
            f?.(),
            "checkout_session_id" in x && (0, r.FU)(x.checkout_session_id, y, p.get("checkout_from"), _, d),
            x
          )
        },
      },
    )
  },
  fnSa(e, t, a) {
    a.d(t, { VeteransPromotionPage: () => B })
    var r = a("alUj"),
      s = a("niyd"),
      i = a("fo2r")
    a("AApV")
    var n = a("Uokk")
    ;(a("SPnB"), a("h6fL"), a("OAko"))
    var o = a("ygO2"),
      c = a("ZtSy")
    ;(a("smwl"), a("vV6o"))
    var l = a("OWtl")
    a("iPqE")
    var d = a("hZax")
    a("a6Zv")
    var u = a("meUz"),
      m = a("ASxG"),
      f = a("BgpX"),
      h = a("Kwur"),
      p = a("laUo"),
      v = a("eShZ"),
      _ = a("B2b6"),
      b = a("heGF"),
      y = a("mBJV"),
      x = a("xL4V"),
      g = a("CLax"),
      w = a("dMvT"),
      j = a("yGJW")
    let { identity$: A, isCurrent: q } = (0, f.u)()
    var N = a("uDXB")
    let P = {
      logDisabledAccess(e) {
        N.Qe.count("students", "veterans.web.disabled", { reason: e })
      },
      logLandingPageImpression() {
        N.Qe.count("students", "veterans.web.landingPageImpression", {})
      },
      logClickLoginButton(e) {
        N.Qe.count("students", "veterans.web.clickLoginButton", { key: "source", value: e })
      },
      logClickVerifyButton(e) {
        N.Qe.count("students", "veterans.web.clickVerifyButton", { key: "source", value: e })
      },
      logClickCheckoutButton(e) {
        N.Qe.count("students", "veterans.web.clickCheckoutButton", { key: "source", value: e })
      },
      logError(e) {
        N.Qe.count("students", "veterans.web.error", { key: "errorType", value: e })
      },
    }
    function I(e, t) {
      return e?.account.account_id !== t.accountId ||
        e.account.account_user_id !== t.accountUserId ||
        "personal" !== e.account.structure ||
        e.account.is_deactivated
        ? "account"
        : e.entitlement.has_active_subscription &&
            null != (0, p.q8)(e.last_active_subscription.purchase_origin_platform)
          ? "mobile-subscription"
          : e.entitlement.is_delinquent || e.sso_connection_name || !1 === e.can_access_with_session
            ? "disqualified"
            : null
    }
    async function k(e, t, a) {
      ;(a(), await e.query.cancel(g.sE, t.accountId), a())
      let r = await e.queryClient.fetchQuery({ ...e.query.getOptions(g.sE, t.accountId), staleTime: 0, retry: !1 })
      return (a(), r.accounts[t.accountId])
    }
    function S(e) {
      if (
        !0 === e.verificationBlockedByAccount ||
        e.metadata?.can_retry === !1 ||
        e.metadata?.attempts_remaining === 0 ||
        e.metadata?.block_reason === "provider_user_uuid_conflict"
      )
        return !1
      switch (e.name) {
        case "ineligible":
          return e.metadata?.can_retry === !0
        case "needs-verification":
        case "error":
        case "needs-service-end-date":
          return !0
        case "disqualified":
        case "enrolled":
        case "loading":
        case "mobile-subscription":
        case "verified":
          return !1
      }
    }
    let M = new Set([
        "service_end_date_out_of_window",
        "provider_user_uuid_conflict",
        "military_subgroup_not_eligible",
      ]),
      C = m.Ikc({
        metadata: m
          .Ikc({
            verification_id: m.YjP().refine((e) => "" !== e.trim()),
            verification_status: m.k5n(["none", "pending", "verified", "enrolled", "ineligible", "error"]),
            program_id: m.YjP(),
            military_subgroup: m.YjP().nullable().optional(),
            service_end_date: m.YjP().nullable().optional(),
            promo_expires_at: m.YjP().nullable().optional(),
            block_reason: m.YjP().nullable().optional(),
            requires_service_end_date_input: m.zMY().optional(),
            can_retry: m.zMY().optional(),
            attempts_remaining: m.aig().int().nonnegative().optional(),
          })
          .nullable()
          .optional(),
      })
    ;(0, i.A4)(
      l.u,
      (e) => null,
      (e, { get: t, scope: a, set: r }) => {
        if (!(0, f.B)(t(A), e.identity)) return void r(null)
        let s = !1,
          i = null,
          n = { name: "loading" },
          o = null,
          c = null,
          l = () => !s && q(a, e.identity),
          m = {
            additionalHeaders: { "ChatGPT-Account-ID": e.identity.accountId, [u.zBc]: e.identity.accountId },
            expectedIdentity: e.identity,
          },
          g = () => {
            l() &&
              r({
                state: n,
                error: o,
                isMutating: "mutation" === c,
                isRefreshing: "refresh" === c,
                refresh: R,
                createVerification: T,
                resetVerification: G,
                submitServiceEndDate: B,
                claim: D,
              })
          }
        async function N(e, t, a, r, s) {
          let d
          if (!l() || null != c) return a
          let u = new AbortController()
          ;((i = u), (c = e), (o = null), g())
          let m = () => {
              if ((u.signal.throwIfAborted(), !l()))
                throw new DOMException("Veterans enrollment account changed", "AbortError")
            },
            f = setTimeout(() => u.abort(), 3e4),
            h = new Promise((e, t) => {
              ;((d = () => t(new DOMException("Veterans request canceled", "AbortError"))),
                u.signal.addEventListener("abort", d, { once: !0 }))
            })
          try {
            let e = await Promise.race([s(u.signal, m), h])
            return (m(), e)
          } catch (s) {
            if (!l()) return a
            if (
              ((o = s instanceof v.FetchError && 429 === s.status ? "rate-limit" : t),
              ("verification" === t || "service-end-date" === t) &&
                P.logError("verification" === t ? "verification" : "submitServiceEndDate"),
              "verification" === t && s instanceof v.FetchError && 409 === s.status)
            )
              try {
                ;(await Promise.race([E(u.signal, m), h]), m(), (o = "verification-unavailable"))
              } catch {
                if (!l()) return a
                ;((o = "refresh"), (n = { name: "error" }))
              }
            else "refresh" === e && (n = { name: "error" })
            return r
          } finally {
            ;(clearTimeout(f),
              null != d && u.signal.removeEventListener("abort", d),
              i === u && ((i = null), (c = null), g()))
          }
        }
        async function E(t, r) {
          r()
          let [s, i] = await Promise.all([
            h.Request.safePost("/veterans/refresh_enrollment_status", {
              ...m,
              signal: t,
              assertRequestCurrent: r,
              retry: "never",
            }),
            k(a, e.identity, r),
          ])
          return (
            r(),
            C.parse(s),
            (n = (function (e, t, a) {
              let r = I(t, a)
              if ("account" === r) return { name: "disqualified" }
              if (
                e?.verification_status === "ineligible" ||
                (e?.verification_status === "error" && M.has(e.block_reason ?? ""))
              )
                return { name: "ineligible", metadata: e, verificationBlockedByAccount: null != r }
              if ("mobile-subscription" === r)
                return {
                  name: "mobile-subscription",
                  store: (0, p.q8)(t?.last_active_subscription.purchase_origin_platform) ?? void 0,
                  metadata: e,
                  disabledReason: "mobile_subscription",
                }
              if ("disqualified" === r)
                return t?.entitlement.is_delinquent
                  ? { name: "disqualified", metadata: e, disabledReason: "delinquent" }
                  : t?.sso_connection_name
                    ? { name: "disqualified", metadata: e, disabledReason: "sso" }
                    : { name: "disqualified", metadata: e }
              if (e?.requires_service_end_date_input) return { name: "needs-service-end-date", metadata: e }
              switch (e?.verification_status) {
                case "verified":
                case "enrolled":
                case "error":
                  return { name: e.verification_status, metadata: e }
                case void 0:
                case "none":
                case "pending":
                  return { name: "needs-verification", metadata: e }
              }
            })(s.metadata ?? null, i, e.identity)),
            g(),
            n
          )
        }
        async function R() {
          await N("refresh", "refresh", void 0, void 0, async (e, t) => {
            await E(e, t)
          })
        }
        async function T(e) {
          return N("mutation", "verification", { status: "canceled" }, { status: "error" }, async (t, a) => {
            var r
            if (!("needs-service-end-date" !== (r = await E(t, a)).name && S(r))) return { status: "blocked" }
            let s = { ...m, signal: t, assertRequestCurrent: a, retry: "never" }
            e?.restart && (await h.Request.safePost("/veterans/reset_verification", s), a())
            let i = await h.Request.safePost("/veterans/create_verification", {
              ...s,
              requestBody: { program_id: "690415d58971e73ca187d8c9" },
            })
            if ((a(), !i.redirect_url?.trim())) throw Error("Missing ID.me redirect URL")
            let n = new URL(i.redirect_url)
            if ("https:" !== n.protocol || "" !== n.username || "" !== n.password)
              throw Error("Invalid ID.me redirect URL")
            return { status: "created", redirectUrl: n.href }
          })
        }
        async function G() {
          await N("mutation", "verification", void 0, void 0, async (e, t) => {
            S(await E(e, t)) &&
              (await h.Request.safePost("/veterans/reset_verification", {
                ...m,
                signal: e,
                assertRequestCurrent: t,
                retry: "never",
              }),
              t(),
              await E(e, t))
          })
        }
        async function B(e) {
          await N("mutation", "service-end-date", void 0, void 0, async (t, a) => {
            "needs-service-end-date" === (await E(t, a)).name &&
              (await h.Request.safePost("/veterans/submit_service_end_date", {
                ...m,
                signal: t,
                assertRequestCurrent: a,
                retry: "never",
                requestBody: { service_end_date: e },
              }),
              a(),
              await E(t, a))
          })
        }
        async function D(t) {
          return N("mutation", "claim", { status: "canceled" }, { status: "error" }, async (r, s) => {
            let i = await E(r, s)
            if ("verified" !== i.name || null == i.metadata) return { status: "blocked" }
            let c = await (async function (
              e,
              {
                identity: t,
                metadata: a,
                signal: r,
                appearance: s,
                statsig: i,
                purchaseAttemptId: n,
                getBillingDetails: o,
              },
            ) {
              let c = () => {
                if ((r.throwIfAborted(), !q(e, t)))
                  throw new DOMException("Veterans claim account changed", "AbortError")
              }
              if (
                (c(),
                "verified" !== a.verification_status || !a.verification_id.trim() || a.requires_service_end_date_input)
              )
                return { status: "blocked" }
              let l = await k(e, t, c)
              if (null == l || null != I(l, t)) return { status: "blocked" }
              if ("plus" === l.account.plan_type && l.entitlement.has_active_subscription) {
                try {
                  await h.Request.safePost("/veterans/apply_discount", {
                    additionalHeaders: { "ChatGPT-Account-ID": t.accountId, [u.zBc]: t.accountId },
                    expectedIdentity: t,
                    assertRequestCurrent: c,
                    signal: r,
                    retry: "never",
                    requestBody: { account_id: t.accountId },
                  })
                } catch (e) {
                  if (
                    (c(),
                    e instanceof v.FetchError && 409 === e.status && "verification_attempt_changed" === e.errorCode)
                  )
                    return { status: "blocked" }
                  throw (P.logError("applyDiscount"), e)
                }
                return (c(), { status: "applied" })
              }
              let m = await o()
              if ((c(), null == m)) return (P.logError("checkout"), { status: "error" })
              ;(0, j.yy)(e, y.gPu, {
                metricValue: "plus",
                entryPoint: "CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_VETERANS_CHECKOUT",
              })
              let f = {
                entry_point: b.Ki.REFERRAL_REDIRECT,
                plan_name: "chatgptplusplan",
                billing_details: m,
                veterans_verification_id: a.verification_id,
              }
              f.checkout_ui_mode = (0, _.kc)(f, {
                isServerOwnedModeEnabled: () => i.checkGate("2065253865"),
                isCustomModeEnabled: (e) => (0, d.XM)(i, "3950229590").get(e, !0),
              })
              let p = await (0, w.M)({
                accountId: t.accountId,
                requestBody: f,
                appearance: s,
                cancelUrl: new URL("/veterans-claim", window.location.origin).href,
                purchaseAttemptId: n,
                signal: r,
                expectedIdentity: t,
                assertCurrent: c,
              }).catch((e) => {
                throw (c(), P.logError("checkout"), e)
              })
              return (
                c(),
                (0, j.yy)(e, x.I1, {
                  actionType: "CHATGPT_PRICING_CHECKOUT_ACTION_TYPE_PREPARED",
                  selectedPlan: "plus",
                  checkoutId:
                    "checkout_session_id" in p ? p.checkout_session_id : p.url?.match(/cs_[A-Za-z0-9_]+/)?.[0],
                }),
                { status: "checkout", session: p, request: f }
              )
            })(a, { ...t, identity: e.identity, metadata: i.metadata, signal: r })
            return (
              s(),
              "applied" === c.status
                ? (n = { name: "enrolled", metadata: { ...i.metadata, verification_status: "enrolled" } })
                : "error" === c.status
                  ? (o = "claim")
                  : "blocked" === c.status && (await E(r, s)),
              c
            )
          })
        }
        return (
          g(),
          R(),
          () => {
            ;((s = !0), i?.abort(), r(null))
          }
        )
      },
      { autoDispose: !0 },
    )
    var E = a("uhyx")
    function R(e) {
      let t,
        a,
        i,
        c,
        l,
        d,
        u,
        m,
        f,
        h,
        p,
        v,
        _,
        b,
        y,
        x,
        g,
        w,
        j,
        A,
        q,
        N,
        P,
        I,
        k,
        S,
        M,
        C,
        R,
        T,
        B,
        D,
        U,
        O,
        L = (0, s.c)(40),
        { children: z, reset: V, busy: Y } = e,
        F = void 0 !== Y && Y
      return (
        L[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)(E.A, { className: "h-5 w-auto", "aria-hidden": "true" })), (L[0] = t))
          : (t = L[0]),
        L[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, r.jsx)("header", {
              className: "border-b border-default px-6 py-4",
              children: (0, r.jsx)("div", {
                className: "mx-auto max-w-5xl",
                children: (0, r.jsxs)(o.z, {
                  color: "ghostSubtle",
                  size: "dialogGhost",
                  to: "/",
                  children: [
                    t,
                    (0, r.jsx)("span", {
                      className: "sr-only",
                      children: (0, r.jsx)(n.A, { id: "veterans.promotion.home", defaultMessage: "ChatGPT" }),
                    }),
                  ],
                }),
              }),
            })),
            (L[1] = a))
          : (a = L[1]),
        L[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, r.jsx)("h1", {
              className: "text-2xl font-semibold",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.title",
                defaultMessage: "Get one year of ChatGPT Plus free for transitioning military members",
              }),
            })),
            (L[2] = i))
          : (i = L[2]),
        L[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, r.jsx)("p", {
              className: "text-base text-secondary",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.description",
                defaultMessage:
                  "Offer valid for veterans, service members, or retirees who transitioned within the past year or will transition within the next year",
              }),
            })),
            (L[3] = c))
          : (c = L[3]),
        L[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, r.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.terms",
                defaultMessage: "See the <terms>offer terms</terms> for eligibility and details",
                values: { terms: G },
              }),
            })),
            (L[4] = l))
          : (l = L[4]),
        L[5] !== z
          ? ((d = (0, r.jsxs)("section", { className: "flex flex-col gap-4", children: [i, c, z, l] })),
            (L[5] = z),
            (L[6] = d))
          : (d = L[6]),
        L[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, r.jsx)("h2", {
              className: "text-xl font-semibold",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.benefits.title",
                defaultMessage: "ChatGPT Plus for your next mission",
              }),
            })),
            (L[7] = u))
          : (u = L[7]),
        L[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, r.jsx)("p", {
              className: "text-secondary",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.benefits.description",
                defaultMessage:
                  "Get increased file uploads, expanded messaging limits, advanced voice mode, deep research, and more with Plus",
              }),
            })),
            (L[8] = m))
          : (m = L[8]),
        L[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)("dt", {
              className: "font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.benefit.docs.title",
                defaultMessage: "Summarize docs",
              }),
            })),
            (L[9] = f))
          : (f = L[9]),
        L[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, r.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [
                f,
                (0, r.jsx)("dd", {
                  className: "text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.benefit.docs.body",
                    defaultMessage:
                      "Upload dozens of docs, PDFs, and images and ask ChatGPT for a content summary or a quiz",
                  }),
                }),
              ],
            })),
            (L[10] = h))
          : (h = L[10]),
        L[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, r.jsx)("dt", {
              className: "font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.benefit.research.title",
                defaultMessage: "Research assistance",
              }),
            })),
            (L[11] = p))
          : (p = L[11]),
        L[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, r.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [
                p,
                (0, r.jsx)("dd", {
                  className: "text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.benefit.research.body",
                    defaultMessage:
                      "Ask ChatGPT to do detailed online research that helps you deliver a well-cited report",
                  }),
                }),
              ],
            })),
            (L[12] = v))
          : (v = L[12]),
        L[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, r.jsx)("dt", {
              className: "font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.benefit.writing.title",
                defaultMessage: "Writing help",
              }),
            })),
            (L[13] = _))
          : (_ = L[13]),
        L[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, r.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [
                _,
                (0, r.jsx)("dd", {
                  className: "text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.benefit.writing.body",
                    defaultMessage: "Brainstorm ideas with ChatGPT and get edits and writing tips",
                  }),
                }),
              ],
            })),
            (L[14] = b))
          : (b = L[14]),
        L[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, r.jsx)("dt", {
              className: "font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.benefit.images.title",
                defaultMessage: "Image creation",
              }),
            })),
            (L[15] = y))
          : (y = L[15]),
        L[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, r.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [
                y,
                (0, r.jsx)("dd", {
                  className: "text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.benefit.images.body",
                    defaultMessage:
                      "Create images and videos for your presentations and reports, or for your own creative projects",
                  }),
                }),
              ],
            })),
            (L[16] = x))
          : (x = L[16]),
        L[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, r.jsx)("dt", {
              className: "font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.benefit.conversation.title",
                defaultMessage: "Real-time conversations",
              }),
            })),
            (L[17] = g))
          : (g = L[17]),
        L[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, r.jsxs)("section", {
              className: "flex flex-col gap-4 border-t border-default pt-8",
              children: [
                u,
                m,
                (0, r.jsxs)("dl", {
                  className: "grid gap-4 sm:grid-cols-2",
                  children: [
                    h,
                    v,
                    b,
                    x,
                    (0, r.jsxs)("div", {
                      className: "flex flex-col gap-1",
                      children: [
                        g,
                        (0, r.jsx)("dd", {
                          className: "text-secondary",
                          children: (0, r.jsx)(n.A, {
                            id: "veterans.promotion.benefit.conversation.body",
                            defaultMessage:
                              "Practice speaking foreign languages or prepare for interviews with longer real-time conversations in ChatGPT",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })),
            (L[18] = w))
          : (w = L[18]),
        L[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, r.jsx)("h2", {
              className: "text-xl font-semibold",
              children: (0, r.jsx)(n.A, { id: "veterans.promotion.faq.title", defaultMessage: "FAQs" }),
            })),
            (L[19] = j))
          : (j = L[19]),
        L[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, r.jsx)("summary", {
              className: "cursor-interaction font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.faq.veteran.question",
                defaultMessage: "Am I eligible as a veteran?",
              }),
            })),
            (L[20] = A))
          : (A = L[20]),
        L[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (0, r.jsxs)("details", {
              className: "border-b border-default pb-4",
              children: [
                A,
                (0, r.jsx)("p", {
                  className: "pt-3 text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.faq.veteran.answer",
                    defaultMessage:
                      "Veterans who have discharged from active duty service within the last 12 months are eligible for this offer. Specific requirements vary by program. See the <terms>offer terms</terms> for more information.",
                    values: { terms: G },
                  }),
                }),
              ],
            })),
            (L[21] = q))
          : (q = L[21]),
        L[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((N = (0, r.jsx)("summary", {
              className: "cursor-interaction font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.faq.retiree.question",
                defaultMessage: "Am I eligible as a retiree?",
              }),
            })),
            (L[22] = N))
          : (N = L[22]),
        L[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (0, r.jsxs)("details", {
              className: "border-b border-default pb-4",
              children: [
                N,
                (0, r.jsx)("p", {
                  className: "pt-3 text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.faq.retiree.answer",
                    defaultMessage:
                      "Retirees who have discharged from active duty service within the last 12 months are eligible for this offer. Specific requirements vary by program. See the <terms>offer terms</terms> for more information.",
                    values: { terms: G },
                  }),
                }),
              ],
            })),
            (L[23] = P))
          : (P = L[23]),
        L[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, r.jsx)("summary", {
              className: "cursor-interaction font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.faq.active.question",
                defaultMessage: "Am I eligible on active duty?",
              }),
            })),
            (L[24] = I))
          : (I = L[24]),
        L[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, r.jsxs)("details", {
              className: "border-b border-default pb-4",
              children: [
                I,
                (0, r.jsx)("p", {
                  className: "pt-3 text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.faq.active.answer",
                    defaultMessage:
                      "Active duty service members who are within 12 months of their discharge date are eligible for this offer. Specific requirements vary by program. See the <terms>offer terms</terms> for more information.",
                    values: { terms: G },
                  }),
                }),
              ],
            })),
            (L[25] = k))
          : (k = L[25]),
        L[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, r.jsx)("summary", {
              className: "cursor-interaction font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.faq.verification.question",
                defaultMessage: "How do you know I\u2019m eligible?",
              }),
            })),
            (L[26] = S))
          : (S = L[26]),
        L[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, r.jsxs)("details", {
              className: "border-b border-default pb-4",
              children: [
                S,
                (0, r.jsx)("p", {
                  className: "pt-3 text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.faq.verification.answer",
                    defaultMessage:
                      "We verify eligibility using ID.me\u2019s secure verification system, which verifies your military status through multiple methods",
                  }),
                }),
              ],
            })),
            (L[27] = M))
          : (M = L[27]),
        L[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, r.jsx)("summary", {
              className: "cursor-interaction font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.faq.plus.question",
                defaultMessage: "I already have ChatGPT Plus. How do I get this offer?",
              }),
            })),
            (L[28] = C))
          : (C = L[28]),
        L[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((R = (0, r.jsxs)("details", {
              className: "border-b border-default pb-4",
              children: [
                C,
                (0, r.jsx)("p", {
                  className: "pt-3 text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.faq.plus.answer",
                    defaultMessage:
                      "Existing ChatGPT Plus users can access this offer by verifying eligibility through ID.me. Once verified, select Claim offer to apply the free year to your account.",
                  }),
                }),
              ],
            })),
            (L[29] = R))
          : (R = L[29]),
        L[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, r.jsx)("summary", {
              className: "cursor-interaction font-medium",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.faq.mobile.question",
                defaultMessage: "What if I have a subscription through Apple or Google Play?",
              }),
            })),
            (L[30] = T))
          : (T = L[30]),
        L[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((B = (0, r.jsxs)("details", {
              className: "border-b border-default pb-4",
              children: [
                T,
                (0, r.jsx)("p", {
                  className: "pt-3 text-secondary",
                  children: (0, r.jsx)(n.A, {
                    id: "veterans.promotion.faq.mobile.answer",
                    defaultMessage:
                      "This offer cannot be claimed while you have an active subscription with the Apple App Store or Google Play. To claim the offer, cancel your mobile subscription and wait until it expires, then return to this page. You can then redeem through verification with ID.me.",
                  }),
                }),
              ],
            })),
            (L[31] = B))
          : (B = L[31]),
        L[32] !== F || L[33] !== V
          ? ((D =
              null != V
                ? (0, r.jsxs)("details", {
                    className: "border-b border-default pb-4",
                    children: [
                      (0, r.jsx)("summary", {
                        className: "cursor-interaction font-medium",
                        children: (0, r.jsx)(n.A, {
                          id: "veterans.promotion.faq.restart.question",
                          defaultMessage: "How do I restart verification?",
                        }),
                      }),
                      (0, r.jsxs)("div", {
                        className: "flex flex-col items-start gap-3 pt-3",
                        children: [
                          (0, r.jsx)("p", {
                            className: "text-secondary",
                            children: (0, r.jsx)(n.A, {
                              id: "veterans.promotion.faq.restart.answer",
                              defaultMessage:
                                "If you need to update your information or have trouble with ID.me, you can restart the verification process",
                            }),
                          }),
                          (0, r.jsx)(o.$, {
                            size: "onboardingAction",
                            color: "outlineSurface",
                            disabled: F,
                            onClick: V,
                            children: (0, r.jsx)(n.A, {
                              id: "veterans.promotion.restart",
                              defaultMessage: "Restart verification",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })
                : null),
            (L[32] = F),
            (L[33] = V),
            (L[34] = D))
          : (D = L[34]),
        L[35] !== D
          ? ((U = (0, r.jsxs)("section", {
              className: "flex flex-col gap-4 border-t border-default pt-8",
              children: [j, q, P, k, M, R, B, D],
            })),
            (L[35] = D),
            (L[36] = U))
          : (U = L[36]),
        L[37] !== U || L[38] !== d
          ? ((O = (0, r.jsxs)("div", {
              className: "min-h-svh overflow-y-auto bg-surface text-default",
              children: [
                a,
                (0, r.jsxs)("main", {
                  className: "mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-8",
                  children: [d, w, U],
                }),
              ],
            })),
            (L[37] = U),
            (L[38] = d),
            (L[39] = O))
          : (O = L[39]),
        O
      )
    }
    function T(e) {
      let t,
        a,
        i = (0, s.c)(5),
        { title: n, children: o } = e
      return (
        i[0] !== n
          ? ((t = (0, r.jsx)("h2", { className: "text-xl font-semibold", "aria-live": "polite", children: n })),
            (i[0] = n),
            (i[1] = t))
          : (t = i[1]),
        i[2] !== o || i[3] !== t
          ? ((a = (0, r.jsxs)("section", {
              className: "flex flex-col items-start gap-4 rounded-xl border border-default p-6",
              children: [t, o],
            })),
            (i[2] = o),
            (i[3] = t),
            (i[4] = a))
          : (a = i[4]),
        a
      )
    }
    function G(e) {
      return (0, r.jsx)(
        c.G,
        {
          appearance: "primary",
          underline: "always",
          href: "https://help.openai.com/en/articles/12803158-chatgpt-plus-for-servicemembers-veterans-terms-of-service",
          initiator: "external_link",
          openAsWebsite: !0,
          children: e,
        },
        "terms",
      )
    }
    function B() {
      let e,
        t,
        a,
        i = (0, s.c)(3)
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(n.A, {
              id: "veterans.promotion.browser.title",
              defaultMessage: "Continue in your browser",
            })),
            (i[0] = e))
          : (e = i[0]),
        i[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)("p", {
              className: "text-secondary",
              children: (0, r.jsx)(n.A, {
                id: "veterans.promotion.browser.body",
                defaultMessage: "Verify your military status and claim your offer on the ChatGPT website",
              }),
            })),
            (i[1] = t))
          : (t = i[1]),
        i[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, r.jsxs)(r.Fragment, {
              children: [
                null,
                (0, r.jsx)(r.Fragment, {
                  children: (0, r.jsx)(R, {
                    children: (0, r.jsxs)(T, {
                      title: e,
                      children: [
                        t,
                        (0, r.jsx)(c.G, {
                          appearance: "primary",
                          underline: "always",
                          href: "https://chatgpt.com/veterans-claim",
                          initiator: "external_link",
                          openAsWebsite: !0,
                          children: (0, r.jsx)(n.A, {
                            id: "veterans.promotion.browser.link",
                            defaultMessage: "Open veterans offer",
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
              ],
            })),
            (i[2] = a))
          : (a = i[2]),
        a
      )
    }
    ;(a("zLIa"), a.p)
  },
}
//# sourceMappingURL=101248.19fef51e97.js.map
