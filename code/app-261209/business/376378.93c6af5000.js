export const __rspack_esm_ids = [376378]
export const __webpack_modules__ = {
  FTY8(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("RqCy"),
      l = i("mBJV"),
      r = i("rs75"),
      o = i("Ca3c"),
      c = i("Qj3r"),
      d = i("PGrW"),
      u = i("AApV"),
      f = i("Uokk"),
      m = i("CLax"),
      h = i("SPnB"),
      p = i("Kwur"),
      g = i("MM0V"),
      x = i("ygO2"),
      v = i("ZtSy"),
      y = i("HOLv"),
      b = i("AKNp"),
      w = i("yGJW"),
      j = i("OWtl"),
      A = i("hZax"),
      k = i("rvFo"),
      _ = i("a6Zv"),
      S = i("f0dk"),
      M = i("KQ1R"),
      P = i("ho5V")
    let N = {
        invite_sent: "business_hub_invite_admins",
        claim_pending: "business_hub_claim_pending",
        claim_verified: "business_hub_claim_verified",
      },
      C = "https://chatgpt.com/team-sign-up",
      D = (0, n.vU)(j.u, (e) => ({
        queryKey: ["offer-configuration", e],
        queryFn: ({ signal: s }) => p.Request.safeGet("/v1/offer-configuration", { expectedIdentity: e, signal: s }),
        staleTime: k.D.FIVE_MINUTES,
        retry: !1,
      }))
    function I(e) {
      let s,
        i,
        l,
        r,
        o,
        f,
        h,
        p = (0, a.c)(21),
        { identity: g, profileId: x, creation: v } = e,
        y = (0, n.gh)(j.u),
        b = (0, u.useRef)(null),
        { accountId: w, userId: A } = g,
        k = (0, d.L7)((0, n.yv)(P.O9))
      p[0] !== w || p[1] !== y.query
        ? ((s = y.query.getOptions(m._k, w)), (p[0] = w), (p[1] = y.query), (p[2] = s))
        : (s = p[2])
      let _ = s
      p[3] !== _
        ? ((i = { ..._, staleTime: _.staleTime, retryOnMount: !1, refetchOnMount: T }), (p[3] = _), (p[4] = i))
        : (i = p[4])
      let { isFetchedAfterMount: S } = (0, c.I)(i)
      p[5] !== w || p[6] !== x || p[7] !== A
        ? ((l = { accountId: w, userId: A, profileId: x }), (p[5] = w), (p[6] = x), (p[7] = A), (p[8] = l))
        : (l = p[8])
      let { data: N, isFetching: C, isError: D } = (0, n.S2)(P.mK, l),
        I = C || D || N?.workspace_adoption != null,
        R = S && !I && k?.personal === !0 && !k.hasDestination
      p[9] !== w || p[10] !== x || p[11] !== A
        ? ((r = ["business-profiles", w, x, "workspace-offer", A]),
          (o = (e) => {
            let { signal: s } = e
            return (0, M.v)(
              x,
              {
                mode: "owner",
                accountId: w,
                userId: A,
                authRecovery: "passive",
                cache: "no-store",
                query: { projection: "dashboard" },
              },
              s,
            )
          }),
          (p[9] = w),
          (p[10] = x),
          (p[11] = A),
          (p[12] = r),
          (p[13] = o))
        : ((r = p[12]), (o = p[13]))
      let F = R && !1
      p[14] !== r || p[15] !== o || p[16] !== F
        ? ((f = {
            queryKey: r,
            queryFn: o,
            enabled: F,
            staleTime: 1 / 0,
            retry: !1,
            gcTime: 0,
            refetchOnWindowFocus: !1,
          }),
          (p[14] = r),
          (p[15] = o),
          (p[16] = F),
          (p[17] = f))
        : (f = p[17])
      let { data: V, isSuccess: U, isFetching: L } = (0, c.I)(f)
      return R
        ? (p[18] !== v || p[19] !== g
            ? ((h = v
                ? (0, t.jsx)(B, {})
                : (0, t.jsx)(E, { lastPresentationRef: b, identity: g, placement: "claim_verified" })),
              (p[18] = v),
              (p[19] = g),
              (p[20] = h))
            : (h = p[20]),
          h)
        : null
    }
    function T(e) {
      return "error" !== e.state.status && "always"
    }
    function B() {
      let e,
        s = (0, a.c)(2),
        i = (0, n.gh)(j.u)
      return (
        s[0] !== i ? ((e = (0, t.jsx)(R, { onActivate: () => (0, P.jC)(i) })), (s[0] = i), (s[1] = e)) : (e = s[1]),
        e
      )
    }
    function E(e) {
      let s,
        i,
        c,
        d,
        m,
        h,
        p,
        b,
        A,
        k,
        S,
        M,
        I,
        T,
        B = (0, a.c)(35),
        { lastPresentationRef: E, identity: F, placement: V } = e,
        U = (0, n.gh)(j.u),
        L = (0, _.Y)(),
        O = N[V],
        { data: W, isSuccess: z } = (0, n.S2)(D, F),
        G = z && W.offer?.id === "chatgptteamplan"
      B[0] !== U || B[1] !== O
        ? ((s = (e) => {
            ;(0, w.yy)(U, l.Yvh, {
              action: e,
              sourceLocation: O,
              ctaVariant: "CHATGPT_SUBSCRIPTION_UPSELL_CTA_VARIANT_TRY_BUSINESS",
              ctaTargetPlan: "CHATGPT_SUBSCRIPTION_UPSELL_CTA_TARGET_PLAN_TEAM",
            })
          }),
          (B[0] = U),
          (B[1] = O),
          (B[2] = s))
        : (s = B[2])
      let q = s
      B[3] !== q ? ((i = () => q("CHATGPT_SUBSCRIPTION_UPSELL_ACTION_PRESENTED")), (B[3] = q), (B[4] = i)) : (i = B[4])
      let Y = (0, u.useEffectEvent)(i)
      B[5] !== F || B[6] !== V || B[7] !== G
        ? ((c = G ? JSON.stringify([F.accountId, F.userId, V]) : null), (B[5] = F), (B[6] = V), (B[7] = G), (B[8] = c))
        : (c = B[8])
      let $ = c
      if (
        (B[9] !== E || B[10] !== Y || B[11] !== $
          ? ((d = () => {
              ;(null != $ && E.current !== $ && Y(), (E.current = $))
            }),
            (B[9] = E),
            (B[10] = Y),
            (B[11] = $),
            (B[12] = d))
          : (d = B[12]),
        B[13] !== E || B[14] !== $ ? ((m = [E, $]), (B[13] = E), (B[14] = $), (B[15] = m)) : (m = B[15]),
        (0, u.useEffect)(d, m),
        !G)
      )
        return null
      B[16] !== q || B[17] !== U
        ? ((h = () => {
            ;((0, P.jC)(U), q("CHATGPT_SUBSCRIPTION_UPSELL_ACTION_ACTIVATED"))
          }),
          (B[16] = q),
          (B[17] = U),
          (B[18] = h))
        : (h = B[18])
      let K = h
      if ("claim_verified" === V) {
        let e
        return (B[19] !== K ? ((e = (0, t.jsx)(R, { onActivate: K })), (B[19] = K), (B[20] = e)) : (e = B[20]), e)
      }
      let H = L ? r.C : o.K
      return (
        B[21] !== H
          ? ((p = (0, t.jsx)(y.I, { asset: H, className: "size-8 shrink-0" })), (B[21] = H), (B[22] = p))
          : (p = B[22]),
        B[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, t.jsx)("h3", {
              className: "font-medium text-default",
              children: (0, t.jsx)(f.A, {
                id: "businessProfiles.members.businessUpsell.title",
                defaultMessage: "Doing work as a team?",
              }),
            })),
            (B[23] = b))
          : (b = B[23]),
        B[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                b,
                (0, t.jsx)("p", {
                  className: "mt-1 text-secondary",
                  children: (0, t.jsx)(f.A, {
                    id: "businessProfiles.members.businessUpsell.description",
                    defaultMessage: "Switch to ChatGPT Business to share company context and tools.",
                  }),
                }),
              ],
            })),
            (B[24] = A))
          : (A = B[24]),
        B[25] !== p
          ? ((k = (0, t.jsxs)("div", {
              className: "flex min-w-0 flex-1 basis-52 items-center gap-4",
              children: [p, A],
            })),
            (B[25] = p),
            (B[26] = k))
          : (k = B[26]),
        B[27] !== K
          ? ((S = (e) =>
              (0, t.jsx)(v.G, {
                ...e,
                appearance: "button",
                href: C,
                initiator: "external_link",
                openTarget: "external-browser",
                onActivate: K,
              })),
            (B[27] = K),
            (B[28] = S))
          : (S = B[28]),
        B[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, t.jsx)(f.A, {
              id: "businessProfiles.members.businessUpsell.cta",
              defaultMessage: "Try Business",
            })),
            (B[29] = M))
          : (M = B[29]),
        B[30] !== S
          ? ((I = (0, t.jsx)(x.z, {
              color: "primary",
              size: "dialogAction",
              radius: "full",
              href: C,
              renderLink: S,
              children: M,
            })),
            (B[30] = S),
            (B[31] = I))
          : (I = B[31]),
        B[32] !== k || B[33] !== I
          ? ((T = (0, t.jsx)(g.l, {
              variant: "insetNotice",
              content: (0, t.jsxs)("div", { className: "flex flex-wrap items-center gap-4", children: [k, I] }),
            })),
            (B[32] = k),
            (B[33] = I),
            (B[34] = T))
          : (T = B[34]),
        T
      )
    }
    function R(e) {
      let s,
        i,
        n,
        l = (0, a.c)(4),
        { onActivate: r } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)(f.A, {
              id: "businessProfiles.claimSuccess.businessPlan",
              defaultMessage: "Upgrade to a ChatGPT Business plan",
            })),
            (i = (0, t.jsx)(f.A, {
              id: "businessProfiles.claimSuccess.businessPlanSubtitle",
              defaultMessage: "Work with your team and manage billing in a secure workspace.",
            })),
            (l[0] = s),
            (l[1] = i))
          : ((s = l[0]), (i = l[1])),
        l[2] !== r
          ? ((n = (0, t.jsx)(S.Oj, { href: C, onActivate: r, title: s, subtitle: i })), (l[2] = r), (l[3] = n))
          : (n = l[3]),
        n
      )
    }
    i.d(
      s,
      {},
      {
        D: function (e) {
          let s,
            i = (0, a.c)(16),
            { placement: l, profileId: r } = e,
            o = (0, d.L7)((0, n.yv)(h.chatGptAuthenticatedAccountId$)),
            c = (0, d.L7)((0, n.yv)(h.chatGptAuthenticatedUserId$)),
            f = (0, u.useRef)(null),
            m = (0, d.L7)((0, n.yv)(h.MS)),
            p = (0, A.cn)(),
            g = (0, d.No)((0, n.yv)(null == r ? P.O9 : null))
          if (
            null == o ||
            null == c ||
            !m ||
            p.isLoading ||
            !(0, b.ku)(p, "creation" === l ? "business_hub_creation" : N[l])
          )
            return null
          if (null != r) {
            let e, s, a
            ;(i[0] !== o || i[1] !== r || i[2] !== c
              ? ((e = JSON.stringify([o, c, r])), (i[0] = o), (i[1] = r), (i[2] = c), (i[3] = e))
              : (e = i[3]),
              i[4] !== o || i[5] !== c
                ? ((s = { accountId: o, userId: c }), (i[4] = o), (i[5] = c), (i[6] = s))
                : (s = i[6]))
            let n = "creation" === l
            return (
              i[7] !== r || i[8] !== e || i[9] !== s || i[10] !== n
                ? ((a = (0, t.jsx)(I, { identity: s, profileId: r, creation: n }, e)),
                  (i[7] = r),
                  (i[8] = e),
                  (i[9] = s),
                  (i[10] = n),
                  (i[11] = a))
                : (a = i[11]),
              a
            )
          }
          return "upgrade" !== (0, P.kr)(g, void 0)
            ? null
            : (i[12] !== o || i[13] !== l || i[14] !== c
                ? ((s =
                    "creation" === l
                      ? (0, t.jsx)(B, {})
                      : (0, t.jsx)(E, { lastPresentationRef: f, identity: { accountId: o, userId: c }, placement: l })),
                  (i[12] = o),
                  (i[13] = l),
                  (i[14] = c),
                  (i[15] = s))
                : (s = i[15]),
              s)
        },
        Z: function (e) {
          let s,
            i,
            l,
            r,
            o,
            c = (0, a.c)(13),
            { offer: m, onLeaveInvite: p } = e,
            v = (0, d.L7)((0, n.yv)(h.chatGptAuthenticatedAccountId$)),
            y = (0, d.L7)((0, n.yv)(h.chatGptAuthenticatedUserId$)),
            w = (0, d.L7)((0, n.yv)(h.MS)),
            j = (0, A.cn)(),
            k = (0, u.useRef)(null)
          if (null == v || null == y || null == m) return null
          if ("upgrade" === m) {
            let e
            return (
              c[0] !== v || c[1] !== w || c[2] !== j || c[3] !== y
                ? ((e =
                    w && !j.isLoading && (0, b.ku)(j, N.invite_sent)
                      ? (0, t.jsx)(E, {
                          lastPresentationRef: k,
                          identity: { accountId: v, userId: y },
                          placement: "invite_sent",
                        })
                      : null),
                  (c[0] = v),
                  (c[1] = w),
                  (c[2] = j),
                  (c[3] = y),
                  (c[4] = e))
                : (e = c[4]),
              e
            )
          }
          return (
            c[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, t.jsx)("h3", {
                  className: "font-medium text-default",
                  children: (0, t.jsx)(f.A, { ...P.UZ.title }),
                })),
                (c[5] = s))
              : (s = c[5]),
            c[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, t.jsxs)("div", {
                  className: "min-w-0 flex-1 basis-52",
                  children: [
                    s,
                    (0, t.jsx)("p", {
                      className: "mt-1 text-secondary",
                      children: (0, t.jsx)(f.A, {
                        id: "businessProfiles.members.moveWorkspace.description",
                        defaultMessage:
                          "Workspace admins will get access to your profile. Anyone who hasn\u2019t accepted an invitation may need a new one after the move.",
                      }),
                    }),
                  ],
                })),
                (c[6] = i))
              : (i = c[6]),
            c[7] !== m || c[8] !== p
              ? ((l = () => {
                  ;(p(), m.connect())
                }),
                (c[7] = m),
                (c[8] = p),
                (c[9] = l))
              : (l = c[9]),
            c[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, t.jsx)(f.A, {
                  id: "businessProfiles.members.moveWorkspace.action",
                  defaultMessage: "Choose workspace",
                })),
                (c[10] = r))
              : (r = c[10]),
            c[11] !== l
              ? ((o = (0, t.jsx)(g.l, {
                  variant: "insetNotice",
                  content: (0, t.jsxs)("div", {
                    className: "flex flex-wrap items-center gap-4",
                    children: [
                      i,
                      (0, t.jsx)(x.$, {
                        color: "primary",
                        size: "dialogAction",
                        radius: "full",
                        "aria-haspopup": "dialog",
                        onClick: l,
                        children: r,
                      }),
                    ],
                  }),
                })),
                (c[11] = l),
                (c[12] = o))
              : (o = c[12]),
            o
          )
        },
      },
    )
  },
  aSrT(e, s, i) {
    i.d(s, { pi: () => eI, BusinessClaimFlowWithRecovery: () => eD, PV: () => eb.PV })
    var t = i("alUj"),
      a = i("niyd"),
      n = i("IVLR"),
      l = i("v7Fs"),
      r = i("XmbV"),
      o = i("sfaI"),
      c = i("U9dx"),
      d = i("qLqu"),
      u = i("V6y6"),
      f = i("Qj3r"),
      m = i("grs9"),
      h = i("on57"),
      p = i("fo2r"),
      g = i("AApV"),
      x = i("Uokk"),
      v = i("VsZQ"),
      y = i("To5n"),
      b = i("ASxG"),
      w = i("h6fL"),
      j = i("BaOq"),
      A = i("ygO2"),
      k = i("fUne"),
      _ = i("mUDD"),
      S = i("HOLv"),
      M = i("bVeK"),
      P = i("RNul"),
      N = i("XcNx"),
      C = i("OWtl"),
      D = i("cX6x"),
      I = i("eShZ"),
      T = i("iC84"),
      B = i("TjJt"),
      E = i("viaZ"),
      R = i("HTR2"),
      F = i("zCGz"),
      V = i("FTY8"),
      U = i("OAFn"),
      L = i("Qsgo")
    function O(e) {
      let s,
        i = (0, a.c)(11),
        { step: n, name: l } = e
      if ("method" === n) {
        let e
        return (
          i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(x.A, {
                id: "businessProfiles.dispute.connection.title",
                defaultMessage: "Verify your connection to this business",
              })),
              (i[0] = e))
            : (e = i[0]),
          e
        )
      }
      if ("persona" === n) {
        let e
        return (
          i[1] !== l
            ? ((e = (0, t.jsx)(x.A, {
                id: "chatgpt.localBusiness.dispute.persona.title",
                defaultMessage: "Verify that you\u2019re authorized to manage {name}",
                values: { name: l },
              })),
              (i[1] = l),
              (i[2] = e))
            : (e = i[2]),
          e
        )
      }
      if ("review" === n) {
        let e
        return (
          i[3] !== l
            ? ((e = (0, t.jsx)(x.A, {
                id: "chatgpt.localBusiness.dispute.review.title",
                defaultMessage: "We\u2019re reviewing your dispute for {name}",
                values: { name: l },
              })),
              (i[3] = l),
              (i[4] = e))
            : (e = i[4]),
          e
        )
      }
      if ("cancelled" === n) {
        let e
        return (
          i[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(x.A, {
                id: "businessProfiles.dispute.withdrawn.title",
                defaultMessage: "Your dispute has been withdrawn",
              })),
              (i[5] = e))
            : (e = i[5]),
          e
        )
      }
      if ("failed" === n) {
        let e
        return (
          i[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(x.A, {
                id: "chatgpt.localBusiness.dispute.failed.title",
                defaultMessage: "This dispute could not be approved",
              })),
              (i[6] = e))
            : (e = i[6]),
          e
        )
      }
      if ("success" === n) {
        let e
        return (
          i[7] !== l
            ? ((e = (0, t.jsx)(x.A, {
                id: "businessProfiles.dispute.approved.title",
                defaultMessage: "Your dispute for {name} has been approved",
                values: { name: l },
              })),
              (i[7] = l),
              (i[8] = e))
            : (e = i[8]),
          e
        )
      }
      return (
        i[9] !== l
          ? ((s = (0, t.jsx)(x.A, {
              id: "chatgpt.localBusiness.dispute.account.title",
              defaultMessage: "Dispute ownership of {name}",
              values: { name: l },
            })),
            (i[9] = l),
            (i[10] = s))
          : (s = i[10]),
        s
      )
    }
    function W(e) {
      let s,
        i,
        n,
        l,
        r = (0, a.c)(5),
        { name: o } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)("p", {
              children: (0, t.jsx)(x.A, {
                id: "chatgpt.localBusiness.dispute.persona.requirements",
                defaultMessage: "You may need:",
              }),
            })),
            (r[0] = s))
          : (s = r[0]),
        r[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, t.jsx)("li", {
              children: (0, t.jsx)(x.A, {
                id: "chatgpt.localBusiness.dispute.persona.id",
                defaultMessage: "Government-issued ID",
              }),
            })),
            (n = (0, t.jsx)("li", {
              children: (0, t.jsx)(x.A, {
                id: "chatgpt.localBusiness.dispute.persona.registration",
                defaultMessage: "Business registration information",
              }),
            })),
            (r[1] = i),
            (r[2] = n))
          : ((i = r[1]), (n = r[2])),
        r[3] !== o
          ? ((l = (0, t.jsxs)(t.Fragment, {
              children: [
                s,
                (0, t.jsxs)("ul", {
                  className: "list-disc ps-6",
                  children: [
                    i,
                    n,
                    (0, t.jsx)("li", {
                      children: (0, t.jsx)(x.A, {
                        id: "chatgpt.localBusiness.dispute.persona.authorization",
                        defaultMessage: "Proof that you\u2019re authorized to represent {name}",
                        values: { name: o },
                      }),
                    }),
                  ],
                }),
              ],
            })),
            (r[3] = o),
            (r[4] = l))
          : (l = r[4]),
        l
      )
    }
    var z = i("py8O"),
      G = i("v7Di"),
      q = i("LhV4"),
      Y = i("Sr1T"),
      $ = i("kArL"),
      K = i("bKwc"),
      H = i("AW7I"),
      Q = i("A1JU"),
      Z = i("kSYk"),
      J = i("M05Q"),
      X = i("z2PK"),
      ee = i("fi0l"),
      es = i("u9lE"),
      ei = i("uAf3"),
      et = i("nhlW"),
      ea = i("AE0M"),
      en = i("lc7p"),
      el = i("b2Ns"),
      er = i("ho5V"),
      eo = i("OwXb"),
      ec = i("R8Ag")
    function ed(e) {
      let s,
        i,
        n,
        l = (0, a.c)(9),
        { verification: r, dispute: o } = e
      return (
        l[0] !== o || l[1] !== r?.test_override
          ? ((s =
              r?.test_override &&
              (0, t.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: o
                  ? (0, t.jsx)(x.A, {
                      id: "chatgpt.localBusiness.dispute.dns.testOverride",
                      defaultMessage:
                        "Internal DNS test: this uses a real DNS lookup with test inputs. It does not prove ownership of this business.",
                    })
                  : (0, t.jsx)(x.A, {
                      id: "chatgpt.localBusiness.claim.dns.test_override",
                      defaultMessage:
                        "Internal DNS test: this uses a real DNS lookup with test inputs. It does not prove ownership of this business. Production claims require review; staging can complete the test claim.",
                    }),
              })),
            (l[0] = o),
            (l[1] = r?.test_override),
            (l[2] = s))
          : (s = l[2]),
        l[3] !== o || l[4] !== r?.status
          ? ((i =
              r?.status === "passed" &&
              (0, t.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: o
                  ? (0, t.jsx)(x.A, {
                      id: "chatgpt.localBusiness.dispute.dns.ready",
                      defaultMessage: "Your DNS record is verified. Finish this step to continue your dispute.",
                    })
                  : (0, t.jsx)(x.A, {
                      id: "chatgpt.localBusiness.claim.dns.ready",
                      defaultMessage: "Your DNS record is verified. Finish verification to complete your claim.",
                    }),
              })),
            (l[3] = o),
            (l[4] = r?.status),
            (l[5] = i))
          : (i = l[5]),
        l[6] !== s || l[7] !== i
          ? ((n = (0, t.jsxs)(t.Fragment, { children: [s, i] })), (l[6] = s), (l[7] = i), (l[8] = n))
          : (n = l[8]),
        n
      )
    }
    function eu(e) {
      let s,
        i,
        n,
        l = (0, a.c)(6),
        { telemetry: r } = e,
        o = (0, p.gh)(C.u),
        c = r?.lastError ?? "unknown"
      return (
        l[0] !== c || l[1] !== o || l[2] !== r
          ? ((s = () => {
              let e = (0, ec.dA)(o, r, "domain", c)
              return () => {
                ;(e(), (0, ec.dA)(o, r, "domain", void 0)())
              }
            }),
            (i = [o, r, c]),
            (l[0] = c),
            (l[1] = o),
            (l[2] = r),
            (l[3] = s),
            (l[4] = i))
          : ((s = l[3]), (i = l[4])),
        (0, g.useEffect)(s, i),
        l[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, t.jsx)(x.A, {
              id: "chatgpt.localBusiness.claim.error.request",
              defaultMessage: "Something went wrong. Please try again.",
            })),
            (l[5] = n))
          : (n = l[5]),
        n
      )
    }
    var ef = i("H5Qk")
    let em = (0, ef.YK)({
        shopifyDesktop: {
          id: "chatgpt.localBusiness.claim.shopify.webOnly.body",
          defaultMessage: "Finish this Shopify verification in the ChatGPT browser tab where you started",
        },
        shopifyOriginalTab: {
          id: "businessProfiles.claim.shopify.browser.originalTab",
          defaultMessage:
            "Finish verification in the browser tab where you started Shopify verification, using the same ChatGPT account",
        },
        shopifyTitle: {
          id: "businessProfiles.claim.shopify.browser.title",
          defaultMessage: "Verify your claim with Shopify",
        },
        phoneAttemptEnded: {
          id: "chatgpt.localBusiness.claim.phoneAttemptUnavailable",
          defaultMessage: "This phone verification attempt has ended without completing your claim",
        },
        saveProgressDescription: {
          id: "businessProfiles.claim.saveProgress.description",
          defaultMessage:
            "You can finish claiming {name} later. If you discard your progress, you\u2019ll need to start over.",
        },
        withdrawTitle: { id: "chatgpt.localBusiness.claim.cancel.title", defaultMessage: "Cancel your claim?" },
        withdrawDescription: {
          id: "businessProfiles.claim.cancel.businessDescription",
          defaultMessage: "If you decide to claim {name} again, you\u2019ll need to start over.",
        },
        withdrawError: {
          id: "chatgpt.localBusiness.claim.error.cancel",
          defaultMessage: "We couldn\u2019t withdraw your claim. Please try again",
        },
        withdrawConfirm: { id: "chatgpt.localBusiness.claim.cancel.confirm", defaultMessage: "Yes, cancel claim" },
        shopifyRecovery: {
          id: "businessProfiles.claim.shopify.error.changed",
          defaultMessage: "Shopify verification has changed or may have expired",
        },
      }),
      eh = (0, ef.YK)({
        shopifyDesktop: {
          id: "businessProfiles.dispute.shopify.desktopInstructions",
          defaultMessage: "Finish this Shopify verification in the ChatGPT browser tab where you started",
        },
        shopifyOriginalTab: {
          id: "businessProfiles.dispute.shopify.originalTab",
          defaultMessage:
            "Finish verification in the browser tab where you started Shopify verification, using the same ChatGPT account",
        },
        shopifyTitle: {
          id: "businessProfiles.dispute.shopify.title",
          defaultMessage: "Verify your connection to this business with Shopify",
        },
        phoneAttemptEnded: {
          id: "businessProfiles.dispute.phoneAttemptEnded",
          defaultMessage: "This phone verification attempt has ended",
        },
        saveProgressDescription: {
          id: "businessProfiles.dispute.saveProgress.description",
          defaultMessage:
            "You can finish disputing {name} later. If you discard your progress, you\u2019ll need to start over.",
        },
        withdrawTitle: { id: "businessProfiles.dispute.withdraw.title", defaultMessage: "Cancel your dispute?" },
        withdrawDescription: {
          id: "businessProfiles.dispute.cancel.businessDescription",
          defaultMessage: "If you decide to dispute {name} again, you\u2019ll need to start over.",
        },
        withdrawError: {
          id: "businessProfiles.dispute.withdraw.error",
          defaultMessage: "We couldn\u2019t withdraw your dispute. Please try again",
        },
        withdrawConfirm: { id: "businessProfiles.dispute.withdraw.confirm", defaultMessage: "Yes, cancel dispute" },
        shopifyRecovery: {
          id: "businessProfiles.dispute.shopify.restart",
          defaultMessage: "Shopify verification has changed or may have expired",
        },
      }),
      ep = (0, ef.YK)({
        title: { id: "businessProfiles.claim.saveProgress.title", defaultMessage: "Save your progress?" },
        save: { id: "businessProfiles.claim.saveProgress.saveAndExit", defaultMessage: "Save and exit" },
        discard: { id: "businessProfiles.claim.saveProgress.discard", defaultMessage: "Discard progress" },
        dismiss: { id: "businessProfiles.claim.cancel.notNow", defaultMessage: "Not now" },
      }),
      eg = (0, ef.YK)({
        shopify: { id: "businessProfiles.claim.method.shopify", defaultMessage: "Shopify store" },
        phone: { id: "chatgpt.localBusiness.claim.method.phone", defaultMessage: "Business phone" },
        email: { id: "chatgpt.localBusiness.claim.method.email", defaultMessage: "Business email" },
        domain: { id: "chatgpt.localBusiness.claim.method.domain", defaultMessage: "Website domain" },
        persona: { id: "businessProfiles.claim.method.persona", defaultMessage: "Verify with a government-issued ID" },
      }),
      ex = (0, ef.YK)({
        shopify: {
          id: "businessProfiles.claim.method.shopifyDescription",
          defaultMessage: "Connect your Shopify store to verify your claim",
        },
        phone: {
          id: "chatgpt.localBusiness.claim.method.phone.description",
          defaultMessage: "Get a code at your business phone number",
        },
        email: { id: "chatgpt.localBusiness.claim.email.method.description", defaultMessage: "Get a code at {email}" },
        domain: {
          id: "chatgpt.localBusiness.claim.domain.ownership_help",
          defaultMessage: "Use DNS or your website to verify that you control {domain}",
        },
        persona: {
          id: "businessProfiles.claim.method.persona.description",
          defaultMessage: "Verify your identity and connection to the business",
        },
        noDomain: {
          id: "chatgpt.localBusiness.claim.dns.unavailable",
          defaultMessage: "Unavailable for this business",
        },
      }),
      ev = (0, ef.YK)({
        pending: {
          id: "chatgpt.localBusiness.claim.status.pending",
          defaultMessage: "Your claim is pending verification",
        },
        in_progress: {
          id: "chatgpt.localBusiness.claim.status.inProgress",
          defaultMessage: "Your claim verification is in progress",
        },
        needs_information: {
          id: "chatgpt.localBusiness.claim.status.needsInformation",
          defaultMessage: "Your claim needs more information",
        },
      }),
      ey = (0, ef.YK)({
        send: {
          id: "chatgpt.localBusiness.claim.error.send",
          defaultMessage: "We couldn\u2019t send your code. Please try again.",
        },
        resend: {
          id: "chatgpt.localBusiness.claim.error.resend",
          defaultMessage: "We couldn\u2019t request another code. Please try again later.",
        },
        request: {
          id: "chatgpt.localBusiness.claim.error.request",
          defaultMessage: "Something went wrong. Please try again.",
        },
        verify: {
          id: "chatgpt.localBusiness.claim.error.verifyRetry",
          defaultMessage: "We couldn\u2019t verify that code. Check the code and try again",
        },
        phoneUnavailable: {
          id: "chatgpt.localBusiness.claim.error.phoneVerificationUnavailable",
          defaultMessage: "Phone verification is not available",
        },
      })
    var eb = i("IYwh"),
      ew = i("V8St"),
      ej = i("JB4k"),
      eA = i("f0dk"),
      ek = i("Fpmo")
    function e_(e) {
      let s,
        i,
        n,
        l,
        r,
        o = (0, a.c)(26),
        {
          domain: c,
          businessName: d,
          tagEnabled: u,
          fileEnabled: f,
          fileReceipt: m,
          cloudflareEnabled: h,
          returnToMethods: p,
          outerBack: g,
          onDns: v,
          onChallenge: y,
          onContinueTag: b,
          onContinueDispute: w,
          onPreparation: j,
        } = e,
        A = null != m
      return (
        o[0] !== w
          ? ((s = w
              ? (0, t.jsx)(x.A, {
                  id: "businessProfiles.dispute.website.verified",
                  defaultMessage: "Continue to identity verification for your ownership dispute",
                })
              : (0, t.jsx)(x.A, {
                  id: "businessProfiles.claim.website.verified.description",
                  defaultMessage: "Continue to verify your identity and manage this business profile.",
                })),
            (o[0] = w),
            (o[1] = s))
          : (s = o[1]),
        o[2] !== y || o[3] !== j
          ? ((i = async (e, s) => {
              let { response: i, preparation: t } = await y({
                  action: "tag" === e ? "start_meta_tag" : "start_html_file",
                  idempotency_key: s,
                }),
                a = eS(e, i)
              if ("file" === a.kind && "pending" === a.status) {
                let e =
                  i.html_file_download ??
                  (await y({ action: "download_html_file", challenge_id: a.challengeId })).response.html_file_download
                if (!e) throw Error("The verification file could not be downloaded")
                a = { ...a, download: e }
              }
              return (j(t), a)
            }),
            (o[2] = y),
            (o[3] = j),
            (o[4] = i))
          : (i = o[4]),
        o[5] !== y
          ? ((n = async (e) => {
              let { response: s } = await y(
                  "tag" === e.kind
                    ? { action: "check_meta_tag", idempotency_key: crypto.randomUUID(), challenge_id: e.challengeId }
                    : { action: "check_html_file", challenge_id: e.challengeId },
                ),
                i = { ...eS(e.kind, s), issue: s.proof_issue }
              if (i.challengeId !== e.challengeId) throw Error("The website challenge changed")
              return "file" === e.kind && "file" === i.kind ? { ...i, download: e.download } : i
            }),
            (o[5] = y),
            (o[6] = n))
          : (n = o[6]),
        o[7] !== y || o[8] !== w || o[9] !== b || o[10] !== j
          ? ((l = async (e) => {
              let s
              if (null == e.updatedAt) throw Error("Verification revision is unavailable")
              ;(w
                ? (s = await w())
                : "tag" === e.kind
                  ? (s = await b?.(e.updatedAt))
                  : ({ preparation: s } = await y({
                      action: "continue_html_file",
                      challenge_id: e.challengeId,
                      expected_updated_at: e.updatedAt,
                    })),
                s && j(s))
            }),
            (o[7] = y),
            (o[8] = w),
            (o[9] = b),
            (o[10] = j),
            (o[11] = l))
          : (l = o[11]),
        o[12] !== d ||
        o[13] !== h ||
        o[14] !== c ||
        o[15] !== f ||
        o[16] !== v ||
        o[17] !== g ||
        o[18] !== p ||
        o[19] !== A ||
        o[20] !== s ||
        o[21] !== i ||
        o[22] !== n ||
        o[23] !== l ||
        o[24] !== u
          ? ((r = (0, t.jsx)(ek.vJ, {
              dialogTitle: !0,
              domain: c,
              businessName: d,
              tagEnabled: u,
              fileEnabled: f,
              fileOnly: A,
              returnToMethods: p,
              cloudflareEnabled: h,
              outerBack: g,
              onDns: v,
              verifiedDescription: s,
              onStart: i,
              onCheck: n,
              onContinue: l,
            })),
            (o[12] = d),
            (o[13] = h),
            (o[14] = c),
            (o[15] = f),
            (o[16] = v),
            (o[17] = g),
            (o[18] = p),
            (o[19] = A),
            (o[20] = s),
            (o[21] = i),
            (o[22] = n),
            (o[23] = l),
            (o[24] = u),
            (o[25] = r))
          : (r = o[25]),
        r
      )
    }
    function eS(e, s) {
      if ("tag" === e && s.meta_tag_verification) {
        let i = s.meta_tag_verification
        return {
          kind: e,
          challengeId: i.challenge_id,
          status: "verified" === i.status || "expired" === i.status ? i.status : "pending",
          expiresAt: i.expires_at,
          checkAvailableAt: i.check_available_at,
          updatedAt: s.flow.updated_at,
          website: i.website,
          tag: i.tag,
        }
      }
      let i = s.flow.html_file_verification
      if ("file" === e && i?.challenge_id) {
        let t = "passed" === i.status ? "verified" : i.status
        return {
          kind: e,
          challengeId: i.challenge_id,
          status: "not_started" === t ? "pending" : t,
          expiresAt: i.expires_at,
          checkAvailableAt: i.check_available_at,
          updatedAt: s.flow.updated_at,
        }
      }
      throw Error("The claim did not return a website proof")
    }
    let eM = "Phone verification is not available.",
      eP = {
        account: null,
        method: null,
        cancelled: null,
        success: null,
        failed: null,
        delivery: "started",
        code: "started",
        domain: "started",
        web_verification: "active",
        delivery_pending: "active",
        persona: "active",
        pending: "active",
        in_progress: "active",
        needs_information: "active",
        review: "active",
      }
    function eN(e) {
      let s,
        i,
        n,
        l = (0, a.c)(9),
        { profileId: r, onClose: o } = e,
        c = (0, p.gh)(C.u),
        d = (0, y.Zp)(),
        [u] = (0, y.ok)()
      return (
        l[0] !== d || l[1] !== o || l[2] !== u || l[3] !== r || l[4] !== c
          ? ((s = () => {
              let e = new URLSearchParams({ claim: r }),
                s = (0, B.dk)(u)
              ;(null != s && e.set("flow_id", s), o(), (0, Y.$)(c, d, `${T.CM}?${e}`))
            }),
            (l[0] = d),
            (l[1] = o),
            (l[2] = u),
            (l[3] = r),
            (l[4] = c),
            (l[5] = s))
          : (s = l[5]),
        l[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, t.jsx)(x.A, { id: "businessProfiles.claim.failed.retry", defaultMessage: "Try again" })),
            (l[6] = i))
          : (i = l[6]),
        l[7] !== s
          ? ((n = (0, t.jsx)(A.$, { type: "button", color: "primary", size: "formAction", onClick: s, children: i })),
            (l[7] = s),
            (l[8] = n))
          : (n = l[8]),
        n
      )
    }
    function eC(e, s, i) {
      if (s && i?.status === "pending" && i.challenge_id && !i.test_override)
        return { ...s, journey: e, challenge_id: i.challenge_id }
    }
    function eD(e) {
      let s,
        i = (0, a.c)(2)
      return (
        i[0] !== e
          ? ((s = (0, t.jsx)(R.b, { claim: !0, children: (0, t.jsx)(eI, { ...e }) })), (i[0] = e), (i[1] = s))
          : (s = i[1]),
        s
      )
    }
    function eI(e) {
      var s, i, y, T
      let B,
        R,
        Y,
        ef,
        eS,
        eP,
        eD,
        eI,
        eq,
        eY,
        e$,
        eK,
        eH,
        eQ,
        eZ,
        eJ,
        eX,
        e0,
        e1,
        e2,
        e3,
        e5,
        e6,
        e4,
        e7,
        e8,
        e9,
        se,
        ss,
        si,
        st,
        sa,
        sn,
        sl,
        sr,
        so,
        sc,
        sd,
        su,
        sf,
        sm,
        sh,
        sp,
        sg,
        sx,
        sv,
        sy,
        sb,
        sw,
        sj,
        sA,
        sk,
        s_,
        sS,
        sM,
        sP,
        sN,
        sC,
        sD,
        sI,
        sT,
        sB,
        sE,
        sR,
        sF,
        sV,
        sU,
        sL,
        sO,
        sW,
        sz,
        sG,
        sq,
        sY,
        s$ = (0, a.c)(326),
        {
          flowType: sK,
          creationMatchDispute: sH,
          business: sQ,
          verificationPhoneHint: sZ,
          businessPreview: sJ,
          previewStatus: sX,
          actions: s0,
          initialStep: s1,
          initialPreparation: s2,
          openingSavedRequest: s3,
          checkRestoredWorkspace: s5,
          telemetryJourney: s6,
          onClose: s4,
          onRedeemClaim: s7,
          requireOwnerAgentStart: s8,
          canSelectWorkspace: s9,
          initialWorkspaceId: ie,
          onBackToMatchPicker: is,
        } = e,
        ii = void 0 === sK ? "claim" : sK,
        it = void 0 !== sH && sH,
        ia = void 0 !== s3 && s3,
        il = void 0 !== s5 && s5,
        ir = void 0 !== s8 && s8,
        io = void 0 === s9 || s9,
        ic = (0, p.gh)(C.u),
        { accountId: id, userId: iu } = (0, w.As)()
      ;(s$[0] !== ic
        ? ((R = () => (0, er.rD)(ic)), (Y = [ic]), (s$[0] = ic), (s$[1] = R), (s$[2] = Y))
        : ((R = s$[1]), (Y = s$[2])),
        (0, g.useEffect)(R, Y))
      let [im, ih] = (0, g.useState)(ie),
        [ip, ig] = (0, g.useState)(!1),
        ix = null != (0, p.Ul)(E.Zv)
      s$[3] !== ic
        ? ((ef = function () {
            if (null != ic.get(E.Zv)) throw new DOMException("Business profile authentication required", "AbortError")
          }),
          (s$[3] = ic),
          (s$[4] = ef))
        : (ef = s$[4])
      let iv = ef,
        iy = "dispute" === ii,
        ib = iy ? eh : em,
        iw = sZ ?? sQ.phone,
        ij = iy ? void 0 : s6
      s$[5] !== s4 || s$[6] !== ic || s$[7] !== ij
        ? ((eS = () => {
            ;((0, ec.wj)(ic, ij), s4())
          }),
          (s$[5] = s4),
          (s$[6] = ic),
          (s$[7] = ij),
          (s$[8] = eS))
        : (eS = s$[8])
      let iA = eS,
        { email: ik } = s0,
        i_ = "preparing" in s0 ? void 0 : s0
      s$[9] !== i_ ? ((eP = i_ ?? {}), (s$[9] = i_), (s$[10] = eP)) : (eP = s$[10])
      let {
          onStartVerification: iS,
          onChangeVerificationMethod: iM,
          onPrepareMethodPicker: iP,
          onStartEmailVerification: iN,
          onSendEmailCode: iC,
          onPrepareVerification: iD,
          onCheckDomain: iI,
          onWebsiteChallenge: iT,
          onResumeClaim: iB,
          onCheckClaim: iE,
          onCancelClaim: iR,
          onManageProfile: iF,
          onSelectWorkspace: iV,
          marketingEmailChoice: iU,
        } = eP,
        iL = (0, v.A)(),
        [iO, iW] = (0, g.useState)(null),
        iz = (0, N.x)({ browser: !0 }),
        [iG, iq] = (0, g.useState)(null),
        iY = (0, g.useId)(),
        i$ = s2?.step ?? (void 0 === s1 ? "account" : s1),
        [iK, iH] = (0, g.useState)(i$)
      s$[11] !== s2 || s$[12] !== iK
        ? ((eD = s2 ?? { step: iK }), (s$[11] = s2), (s$[12] = iK), (s$[13] = eD))
        : (eD = s$[13])
      let iQ = eD,
        iZ = iy && (null != s2 || !iB)
      s$[14] !== iQ || s$[15] !== iZ ? ((eI = eU(iQ, iZ)), (s$[14] = iQ), (s$[15] = iZ), (s$[16] = eI)) : (eI = s$[16])
      let [iJ, iX] = (0, g.useState)(eI),
        [i0, i1] = (0, g.useState)(iQ.disputeAccessVerification),
        [i2, i3] = (0, g.useState)(void 0 !== iQ.claimDomain ? iQ.claimDomain : iQ.domainVerification?.domain),
        [i5, i6] = (0, g.useState)(iQ.shopifyShopDomain),
        [i4, i7] = (0, g.useState)(
          iQ.method ?? ("domain" === i$ ? "domain" : (iQ.eligibleMethods?.[0] ?? (iw ? "phone" : "domain"))),
        ),
        [i8, i9] = (0, g.useState)(iQ.eligibleMethods),
        [te, ts] = (0, g.useState)(iQ.emailDestination)
      s$[17] !== i8 || s$[18] !== iw
        ? ((eq = i8 ?? (iw ? ["phone", "domain", "shopify"] : ["domain", "shopify"])),
          (s$[17] = i8),
          (s$[18] = iw),
          (s$[19] = eq))
        : (eq = s$[19])
      let ti = eq,
        tt = ti.includes("phone"),
        ta = ti.includes("email") && !!te && !!iN && !!iC,
        tn = ti.includes("domain") && !!i2,
        [tl, tr] = (0, g.useState)(),
        [to, tc] = (0, g.useState)(iQ.dnsFlow),
        [td, tu] = (0, g.useState)(iQ.domainVerification),
        [tf, tm] = (0, g.useState)(iQ.htmlFileEligible),
        [th, tp] = (0, g.useState)(iQ.htmlFileDomain),
        [tg, tx] = (0, g.useState)(iQ.metaTagEligible),
        [tv, ty] = (0, g.useState)(iQ.htmlFileVerification),
        [tb, tw] = (0, g.useState)(),
        [tj, tA] = (0, g.useState)(iQ.personaVerification),
        [tk] = (0, g.useState)(j.Pr),
        [t_, tS] = (0, g.useState)(iQ.delivery)
      s$[20] !== iQ.availableDeliveries
        ? ((eY = iQ.availableDeliveries ?? ["sms", "call"]), (s$[20] = iQ.availableDeliveries), (s$[21] = eY))
        : (eY = s$[21])
      let [tM, tP] = (0, g.useState)(eY),
        [tN, tC] = (0, g.useState)(iQ.destination),
        [tD, tI] = (0, g.useState)("")
      s$[22] === Symbol.for("react.memo_cache_sentinel") ? ((e$ = []), (s$[22] = e$)) : (e$ = s$[22])
      let [tT, tB] = (0, g.useState)(e$),
        [tE, tR] = (0, g.useState)(!1),
        [tF, tV] = (0, g.useState)(),
        [tU, tL] = (0, g.useState)(null),
        [tO, tW] = (0, g.useState)(),
        [tz, tG] = (0, g.useState)(),
        [tq, tY] = (0, g.useState)(!1),
        [t$, tK] = (0, g.useState)(!1),
        [tH, tQ] = (0, g.useState)(!1),
        [tZ, tJ] = (0, g.useState)(!1)
      ;(s$[23] === Symbol.for("react.memo_cache_sentinel")
        ? ((eK = () => {
            let e = (e) => {
              e.persisted && tJ(!1)
            }
            return (window.addEventListener("pageshow", e), () => window.removeEventListener("pageshow", e))
          }),
          (eH = []),
          (s$[23] = eK),
          (s$[24] = eH))
        : ((eK = s$[23]), (eH = s$[24])),
        (0, g.useEffect)(eK, eH),
        s$[25] !== tZ
          ? ((eQ = () => {
              if (!tZ) return
              let e = window.setTimeout(() => tJ(!1), 3e4),
                s = () => window.clearTimeout(e)
              return (
                window.addEventListener("pagehide", s, { once: !0 }),
                () => {
                  ;(s(), window.removeEventListener("pagehide", s))
                }
              )
            }),
            (eZ = [tZ]),
            (s$[25] = tZ),
            (s$[26] = eQ),
            (s$[27] = eZ))
          : ((eQ = s$[26]), (eZ = s$[27])),
        (0, g.useEffect)(eQ, eZ))
      let tX = (0, g.useRef)(!1),
        t0 = (0, g.useRef)(0),
        t1 = (0, g.useRef)(void 0)
      ;(s$[28] === Symbol.for("react.memo_cache_sentinel")
        ? ((eJ = () => () => {
            ;((t0.current = t0.current + 1), tG(void 0))
          }),
          (s$[28] = eJ))
        : (eJ = s$[28]),
        s$[29] !== iR || s$[30] !== iE || s$[31] !== iD || s$[32] !== iC || s$[33] !== iN || s$[34] !== iS
          ? ((eX = [iE, iD, iS, iN, iC, iR]),
            (s$[29] = iR),
            (s$[30] = iE),
            (s$[31] = iD),
            (s$[32] = iC),
            (s$[33] = iN),
            (s$[34] = iS),
            (s$[35] = eX))
          : (eX = s$[35]),
        (0, g.useLayoutEffect)(eJ, eX))
      let [t2, t3] = (0, g.useState)(eF)
      s$[36] !== iQ ? ((e0 = eO(iQ)), (s$[36] = iQ), (s$[37] = e0)) : (e0 = s$[37])
      let [t5, t6] = (0, g.useState)(e0),
        [t4, t7] = (0, g.useState)(eR),
        [t8, t9] = (0, g.useState)(null),
        ae = "withdraw" === t8,
        as = tq && ae,
        ai = tq || ae,
        at = tq || null != t8,
        aa = "leave" === t8,
        [an, al] = (0, g.useState)(!1),
        ar = (0, g.useRef)(null),
        ao = (0, g.useRef)(null),
        [ac, ad] = (0, g.useState)(!0 === iQ.phoneAttemptUnavailable),
        au = iy && !iJ,
        af = !au
      s$[38] !== ac || s$[39] !== af || s$[40] !== iK
        ? ((e1 = af && (eV(iK) || ("delivery" === iK && ac))),
          (s$[38] = ac),
          (s$[39] = af),
          (s$[40] = iK),
          (s$[41] = e1))
        : (e1 = s$[41])
      let am = e1,
        [ah, ap] = (0, g.useState)(iQ.verificationIssue),
        ag = (0, u.jE)()
      s$[42] !== iy || s$[43] !== i$ || s$[44] !== iQ.strongVerification || s$[45] !== iB
        ? ((e2 =
            null != iB &&
            (!0 === iQ.strongVerification ||
              ["pending", "in_progress", "needs_information", "persona"].includes(i$) ||
              (iy && "review" === i$))),
          (s$[42] = iy),
          (s$[43] = i$),
          (s$[44] = iQ.strongVerification),
          (s$[45] = iB),
          (s$[46] = e2))
        : (e2 = s$[46])
      let ax = (0, g.useRef)(e2),
        av = (0, g.useRef)(null),
        ay = (0, g.useRef)(s2),
        ab = ["business-claim-preview", iY],
        aw = async function (e) {
          iv()
          let s = e.destination ?? e.emailDestination
          return "email" === e.method &&
            "delivery" === e.step &&
            null == e.verificationIssue &&
            (0, n.P$)(e.resendAvailableAt, Date.now()).available &&
            s &&
            iC &&
            t1.current !== s
            ? ((t1.current = s), (await iC(e.verificationId)) ?? e)
            : e
        }
      ;(s$[47] !== tT ||
      s$[48] !== s2 ||
      s$[49] !== at ||
      s$[50] !== iE ||
      s$[51] !== am ||
      s$[52] !== ix ||
      s$[53] !== tZ ||
      s$[54] !== iK
        ? ((e3 = (e) =>
            !ix &&
            !(e.state.data?.strongVerification && e.state.data.pauseStatusPolling) &&
            ((am && null != iE) || ("delivery" === iK && s2?.method === "email" && "delivery" === s2.step)) &&
            (0 === tT.length || e.state.data?.step === "review") &&
            !at &&
            !tZ),
          (s$[47] = tT),
          (s$[48] = s2),
          (s$[49] = at),
          (s$[50] = iE),
          (s$[51] = am),
          (s$[52] = ix),
          (s$[53] = tZ),
          (s$[54] = iK),
          (s$[55] = e3))
        : (e3 = s$[55]),
        s$[56] !== ia
          ? ((e5 = (e) =>
              !(ia && null == e.state.data && "error" === e.state.status) && !e.state.data?.pauseStatusPolling),
            (s$[56] = ia),
            (s$[57] = e5))
          : (e5 = s$[57]),
        s$[58] !== t2 || s$[59] !== ix
          ? ((e6 = (e) => {
              let { state: s } = e,
                { data: i, status: t } = s
              if (
                ix ||
                "error" === t ||
                i?.verificationIssue != null ||
                (i?.step === "delivery_pending" && Date.now() >= t2) ||
                (null != i && !eV(i.step) && !i.phoneAttemptUnavailable)
              )
                return !1
              if (i?.automaticReviewStartedAt != null) {
                let e = i.automaticReviewStartedAt + 15e4
                return Date.now() + 15e3 <= e && 15e3
              }
              return !i?.pauseStatusPolling && 3e3
            }),
            (s$[58] = t2),
            (s$[59] = ix),
            (s$[60] = e6))
          : (e6 = s$[60]))
      let {
          data: aj,
          isError: aA,
          isFetching: ak,
          refetch: a_,
        } = (0, f.I)({
          queryKey: ab,
          queryFn: async (e) => {
            let { signal: s } = e
            if ((s.throwIfAborted(), iv(), ay.current?.method === "email" && "delivery" === ay.current.step)) {
              let e = ay.current
              return (await Promise.resolve(), s.throwIfAborted(), iv(), (ay.current = void 0), aw(e))
            }
            let i = (e) => {
              ;(s.throwIfAborted(), iv(), (ax.current = !1), ag.setQueryData(ab, e))
            }
            if (ax.current && iB) {
              let e = await iB(void 0, i)
              return (s.throwIfAborted(), (ax.current = !1), aw(e))
            }
            let t = await (iE?.(i) ?? { step: "review" })
            return (s.throwIfAborted(),
            av.current && "persona" === t.step && eL(t.personaVerification?.verification_url) === av.current.id)
              ? av.current.receipt
              : ((av.current = null), t)
          },
          enabled: e3,
          staleTime: 0,
          refetchIntervalInBackground: !1,
          refetchOnWindowFocus: eE,
          refetchOnReconnect: e5,
          refetchInterval: e6,
          retry: (e, s) => {
            let i = ag.getQueryData(ab)
            return (
              null == ic.get(E.Zv) &&
              e < 2 &&
              !i?.strongVerification &&
              i?.automaticReviewStartedAt == null &&
              ((0, H.isTransientRequestError)(s) || (ax.current && (0, H.isConflictResponse)(s)))
            )
          },
        }),
        aS = (am || ("delivery" === iK && "email" === i4)) && null == t8 ? aj : void 0
      s$[61] !== ac || s$[62] !== to || s$[63] !== ah || s$[64] !== tj || s$[65] !== aS || s$[66] !== iK
        ? ((e4 = aS ?? {
            step: iK,
            dnsFlow: to,
            personaVerification: tj,
            phoneAttemptUnavailable: ac,
            verificationIssue: ah,
          }),
          (s$[61] = ac),
          (s$[62] = to),
          (s$[63] = ah),
          (s$[64] = tj),
          (s$[65] = aS),
          (s$[66] = iK),
          (s$[67] = e4))
        : (e4 = s$[67])
      let aM = e4,
        aP = aM.step
      s$[68] !== iy || s$[69] !== aS || s$[70] !== iJ
        ? ((e7 = aS ? eU(aS, iy) : iJ), (s$[68] = iy), (s$[69] = aS), (s$[70] = iJ), (s$[71] = e7))
        : (e7 = s$[71])
      let aN = e7,
        aC = aN && "review" !== aP
      s$[72] !== tT || s$[73] !== aC
        ? ((e8 = aC ? tT.at(-1) : void 0), (s$[72] = tT), (s$[73] = aC), (s$[74] = e8))
        : (e8 = s$[74])
      let aD = e8,
        aI = aj ?? iQ,
        aT = aD ?? aP,
        aB = "method" === aD && null != tF,
        aE = tq && null == t8,
        aR = tq || (aN && !aB),
        aF = aM.disputeAccessVerification ?? i0,
        aV = iy && null != aF,
        aU = iy && !aV,
        aL = iy && "verified" === aF,
        aO = aV && !aL,
        aW = aM.shopifyShopDomain ?? i5,
        az = iz && null != aW,
        aG = ti.includes("shopify") && az && null != iS,
        aq = aM.domainVerification ?? td,
        aY = aM.dnsFlow,
        a$ = aq?.domain ?? i2,
        aK = tn && !!iI && !aq?.test_override && (0, ea.w)(),
        aH = aM.htmlFileVerification ?? tv,
        aQ = iz && !aU && null != iT,
        aZ =
          aQ &&
          (aM.metaTagEligible ?? tg) === !0 &&
          (iy ? null != iD : null != iM) &&
          (0, D.wc)("1162718520")?.value === !0,
        aJ = aQ && (0, D.wc)("945357466")?.value === !0 && (null != aH || (!iJ && (aM.htmlFileEligible ?? tf) === !0)),
        aX = aH?.domain ?? a$ ?? (aJ ? (aM.htmlFileDomain ?? th) : void 0),
        {
          dns: a0,
          canStart: a1,
          showPicker: a2,
          canReturnFromDns: a3,
        } = (function ({
          visibleStep: e,
          websiteStep: s,
          domain: i,
          hasFileReceipt: t,
          tagEnabled: a,
          fileEnabled: n,
          cloudflareEnabled: l,
          canStartProof: r,
        }) {
          let o = "object" != typeof s || t ? void 0 : s,
            c = a || l,
            d = r && (n || (!t && c)),
            u = o?.screen,
            f = "picker" === s || "methods" === u,
            m = "domain" === e && d,
            h = null == s ? i?.status : void 0
          return {
            dns: o,
            canStart: d,
            showPicker: (m && (f || t || (c && "not_started" === h))) || (d && "method" === e && f),
            canReturnFromDns: m && ("dns" === u || (!t && "pending" === h)),
          }
        })({
          visibleStep: aT,
          websiteStep: tb,
          domain: aq,
          hasFileReceipt: null != aH,
          tagEnabled: aZ,
          fileEnabled: aJ,
          cloudflareEnabled: aK,
          canStartProof: !!aX && null != iT,
        }),
        a5 = a0?.method,
        a6 = tn || (aJ && !!aX),
        a4 = !aV && ti.includes("persona"),
        a7 = { phone: tt, email: ta, domain: a6, persona: a4 && null != iS, shopify: aG },
        a8 = "method" === aT && !aN,
        a9 = ["shopify", "phone", "email", "persona", "domain"].filter((e) => a7[e]),
        ne = a8 && !a7[i4] ? (a9[0] ?? i4) : i4,
        ns = void 0 === ie && void 0 !== im,
        ni = ns || (null != is && "method" === i$) ? "method" : "account"
      s$[75] !== iy || s$[76] !== ni || s$[77] !== ne || s$[78] !== ia
        ? ((e9 = function () {
            return "method" === ni || "shopify" === ne || ia || iy
          }),
          (s$[75] = iy),
          (s$[76] = ni),
          (s$[77] = ne),
          (s$[78] = ia),
          (s$[79] = e9))
        : (e9 = s$[79])
      let nt = e9
      s$[80] !== a9 || s$[81] !== tq || s$[82] !== i_ || s$[83] !== nt || s$[84] !== a8 || s$[85] !== tE
        ? ((se = a8 && !nt() && null != i_ && 1 === a9.length && (!tE || tq)),
          (s$[80] = a9),
          (s$[81] = tq),
          (s$[82] = i_),
          (s$[83] = nt),
          (s$[84] = a8),
          (s$[85] = tE),
          (s$[86] = se))
        : (se = s$[86])
      let na = se,
        nn = aN ? ne : null
      s$[87] !== af || s$[88] !== aT
        ? ((ss = af && eV(aT)), (s$[87] = af), (s$[88] = aT), (s$[89] = ss))
        : (ss = s$[89])
      let nl = ss,
        nr = aM.personaVerification,
        no = nr?.verification_url,
        nc = iy || null != iB,
        nd = nc ? iY : no,
        nu = aM.destination ?? tN,
        nf = nu ?? te
      s$[90] !== t8 || s$[91] !== aI.strongVerification || s$[92] !== aD || s$[93] !== aT
        ? ((si = !0 === aI.strongVerification && eV(aT) && null == aD && !t8),
          (s$[90] = t8),
          (s$[91] = aI.strongVerification),
          (s$[92] = aD),
          (s$[93] = aT),
          (s$[94] = si))
        : (si = s$[94])
      let nm = si,
        nh = aI.retryClaimProfileId,
        np = !iy && "failed" === aT,
        ng = np && aI.industryIneligible,
        nx = "method" === aP || "delivery" === aP ? tk?.phoneNumber : void 0,
        nv = "email" === aI.method ? void 0 : aI.destination
      s$[95] !== nv || s$[96] !== nx
        ? ((st = null != nx ? (0, j.di)(nx) : nv), (s$[95] = nv), (s$[96] = nx), (s$[97] = st))
        : (st = s$[97])
      let ny = st,
        nb = aM.method ?? ne,
        nw = "email" === nb,
        { emailStep: nj, phoneStep: nA } =
          ((s = aT),
          (i = nw),
          "delivery" === s
            ? i
              ? { emailStep: "delivery_pending" }
              : { phoneStep: "delivery" }
            : ez(s)
              ? i
                ? { emailStep: "code" }
                : { phoneStep: "code" }
              : {}),
        nk = nj ?? nA,
        n_ = "code" === nk,
        nS = null != nk,
        nM = "delivery" === nA,
        nP = nx ?? nu ?? iw,
        nN = aM.availableDeliveries ?? tM,
        nC = ("delivery" === aD ? (aM.delivery ?? t_) : (t_ ?? aM.delivery)) ?? "sms",
        nD = !0 === aM.phoneAttemptUnavailable,
        nI = "delivery" !== aT || nD || null != aD ? void 0 : nN
      s$[98] !== nC || s$[99] !== nI
        ? ((sa = nI && !nI.includes(nC) ? (nI[0] ?? nC) : nC), (s$[98] = nC), (s$[99] = nI), (s$[100] = sa))
        : (sa = s$[100])
      let nT = sa
      s$[101] !== aI.failedPhoneVerification || s$[102] !== aD
        ? ((sn = null == aD ? (0, Q.z)(aI.failedPhoneVerification) : void 0),
          (s$[101] = aI.failedPhoneVerification),
          (s$[102] = aD),
          (s$[103] = sn))
        : (sn = s$[103])
      let nB = sn,
        nE = aM.verificationIssue,
        nR = "send_limit_reached" === nE,
        nF = aj?.telemetryJourneyId ?? iQ.telemetryJourneyId
      ;(s$[104] !== ic || s$[105] !== nF || s$[106] !== na || s$[107] !== ij || s$[108] !== nb || s$[109] !== aT
        ? ((sl = () => {
            if ((null != nF && (0, ec.yX)(ic, ij, nF), !na)) return (0, ec.fY)(ic, ij, aT, nb)
          }),
          (sr = [na, ic, ij, aT, nb, nF]),
          (s$[104] = ic),
          (s$[105] = nF),
          (s$[106] = na),
          (s$[107] = ij),
          (s$[108] = nb),
          (s$[109] = aT),
          (s$[110] = sl),
          (s$[111] = sr))
        : ((sl = s$[110]), (sr = s$[111])),
        (0, g.useEffect)(sl, sr))
      let nV = null == aD && !n_ && (nl || nD || "delivery_pending" === nj) && aA && !nm && !ae,
        nU =
          !aA &&
          "web_verification" === aT &&
          !0 === aM.shopifyStartConflict &&
          tz?.onCheckClaim === iE &&
          tz?.onStartVerification === iS &&
          tz?.onCancelClaim === iR,
        nL = (null == aD || aB) && null != tU && (null != nj || n_ || (("shopify" !== tU || nU) && !ae))
      s$[112] !== an ||
      s$[113] !== t8 ||
      s$[114] !== tU ||
      s$[115] !== nR ||
      s$[116] !== nL ||
      s$[117] !== nV ||
      s$[118] !== ij?.lastError ||
      s$[119] !== nE ||
      s$[120] !== aT
        ? ((so =
            "failed" === aT
              ? "unknown"
              : "incorrectCode" === tU
                ? "validation"
                : nR
                  ? "rate_limited"
                  : null != nE || nL || (null != t8 && an) || nV
                    ? (ij?.lastError ?? "unknown")
                    : void 0),
          (s$[112] = an),
          (s$[113] = t8),
          (s$[114] = tU),
          (s$[115] = nR),
          (s$[116] = nL),
          (s$[117] = nV),
          (s$[118] = ij?.lastError),
          (s$[119] = nE),
          (s$[120] = aT),
          (s$[121] = so))
        : (so = s$[121])
      let nO = so
      ;(s$[122] !== ic || s$[123] !== ij || s$[124] !== nO || s$[125] !== aT
        ? ((sc = () => (0, ec.dA)(ic, ij, aT, nO)),
          (sd = [ic, ij, aT, nO]),
          (s$[122] = ic),
          (s$[123] = ij),
          (s$[124] = nO),
          (s$[125] = aT),
          (s$[126] = sc),
          (s$[127] = sd))
        : ((sc = s$[126]), (sd = s$[127])),
        (0, g.useEffect)(sc, sd),
        s$[128] !== aM ? ((su = eO(aM)), (s$[128] = aM), (s$[129] = su)) : (su = s$[129]))
      let nW = Math.max(t5, su)
      s$[130] !== t4 || s$[131] !== nW
        ? ((sf = nW > 0 ? new Date(nW).toISOString() : void 0),
          (sm = (0, n.P$)(sf, t4)),
          (s$[130] = t4),
          (s$[131] = nW),
          (s$[132] = sf),
          (s$[133] = sm))
        : ((sf = s$[132]), (sm = s$[133]))
      let nz = sm,
        nG = nz.seconds,
        nq = a7[ne],
        nY = aB && ne === tF.method
      s$[134] !== iw
        ? ((sh = function (e, s, i) {
            return null == e
              ? iw || s || i
                ? void 0
                : "phone"
              : 1 === e.length && "persona" === e[0]
                ? "persona"
                : void 0
          }),
          (s$[134] = iw),
          (s$[135] = sh))
        : (sh = s$[135])
      let n$ = sh
      s$[136] !== n$ || s$[137] !== i2 || s$[138] !== i8 || s$[139] !== is || s$[140] !== i5
        ? ((sp = null != is && "phone" === n$(i8, i2, i5)),
          (s$[136] = n$),
          (s$[137] = i2),
          (s$[138] = i8),
          (s$[139] = is),
          (s$[140] = i5),
          (s$[141] = sp))
        : (sp = s$[141])
      let nK = sp,
        nH = "method" === aT && !nK
      ;(s$[142] !== sf
        ? ((sg = () => {
            if (null != sf) return (0, l.x)(sf, () => t7(Date.now()))
          }),
          (sx = [sf]),
          (s$[142] = sf),
          (s$[143] = sg),
          (s$[144] = sx))
        : ((sg = s$[143]), (sx = s$[144])),
        (0, g.useEffect)(sg, sx))
      let nQ = function (e) {
          let s = e.eligibleMethods
          ;(("method" === e.step || null != s) && (i9(s), null != s && !s.includes(ne) && s[0] && i7(s[0])),
            (null != s || null != e.emailDestination) && ts(e.emailDestination),
            null != e.method
              ? i7(e.method)
              : "domain" === e.step
                ? i7("domain")
                : ["delivery", "code", "delivery_pending"].includes(e.step) && i7("phone"),
            void 0 !== e.shopifyShopDomain && i6(e.shopifyShopDomain),
            "web_verification" === e.step && iz && i7("shopify"))
        },
        nZ = (e) => {
          let { shopifyRedirecting: s, ...i } = e
          ;(tJ(!0 === s),
            "domain" !== e.step && "method" !== e.step && tw(void 0),
            (null != e.disputeAccessVerification || "persona" === e.step) && i1(e.disputeAccessVerification),
            iX(eU(e, iy)),
            nQ(e),
            void 0 !== e.claimDomain
              ? i3(e.claimDomain)
              : e.domainVerification?.domain && i3(e.domainVerification.domain),
            tc(e.dnsFlow),
            tu(e.domainVerification),
            ("method" === e.step || null != e.htmlFileEligible) && (tm(e.htmlFileEligible), tp(e.htmlFileDomain)),
            ("method" === e.step || null != e.metaTagEligible) && tx(e.metaTagEligible),
            ty(e.htmlFileVerification),
            tA(e.personaVerification),
            t9(null),
            ad(!0 === e.phoneAttemptUnavailable),
            ap(e.verificationIssue),
            tC(e.destination),
            e.availableDeliveries && tP(e.availableDeliveries),
            e.delivery && tS(e.delivery),
            t6(Math.max(nW, eO(e))),
            t7(Date.now()),
            t3(Date.now() + 6e4),
            ag.setQueryData(ab, i),
            iH(e.step))
        },
        nJ = async function (e) {
          let s = await iE?.().catch(eB)
          s && e === t0.current && nZ(s)
        },
        nX = async function (e, s) {
          let { value: i, startMethod: t, selectedWorkspaceId: a } = void 0 === s ? {} : s,
            l = void 0 === i ? tD : i,
            o = void 0 === t ? ne : t,
            c = void 0 === a ? im : a,
            d = "send" === e || "resend" === e
          if (tX.current || (null != t8 && "cancel" !== e) || (d && !(0, n.P$)(sf, Date.now()).available)) return
          tX.current = !0
          let u = (t0.current = t0.current + 1),
            f = ("start" === e || ("change" === e && o !== tF?.method)) && "email" === o,
            m = "prepare" === e || f || ("send" === e && nw)
          f && (t1.current = void 0)
          let h = ag.getQueryData(ab),
            p = () => m && u !== t0.current,
            g = "start" === e || "change" === e
          tY(!0)
          let x = (0, ec.x$)(
              ic,
              ij,
              aT,
              {
                send: "send",
                resend: "resend",
                verify: "verify_code",
                cancel: "cancel",
                start: "submit",
                change: "submit",
                shopify: "connect_shopify",
                prepare: "prepare",
                redeem: "submit",
                domain: "verify_domain",
              }[e],
              g ? o : nb,
            ),
            v = "start" === e,
            y = function (e) {
              return ((0, ec.BR)(ic, ij, x, "succeeded", void 0), e)
            },
            w = function () {
              ;(tL("send"), (0, ec.BR)(ic, ij, x, "failed", "unavailable"))
            }
          return (
            "cancel" === e ? al(!1) : (tL(null), tW(void 0)),
            (async function () {
              let s
              if (null == i_ || (eV(iK) && (await ag.cancelQueries({ queryKey: ab })), p())) return
              if ("redeem" === e) return (await s7?.(io ? c : void 0), nZ({ step: "success" }), y())
              if ("cancel" === e)
                return (await i_.onCancelClaim(), tL(null), tW(void 0), t9(null), iX(!1), tB([]), iH("cancelled"), y())
              if (d) {
                let s
                if ("resend" === e) s = await i_.onResendCode(aI.verificationId)
                else if (nw) {
                  if (((t1.current = nf), (s = await iC?.(aI.verificationId)), u !== t0.current)) return
                } else s = await i_.onSendCode(nT, nx)
                return s
                  ? (tI(""),
                    nZ(
                      ez(s.step)
                        ? { ...s, resendAvailableAt: s.resendAvailableAt ?? new Date(Date.now() + 3e4).toISOString() }
                        : s,
                    ),
                    y())
                  : w()
              }
              if ("verify" === e) {
                let e = await i_.onVerifyCode(l, aI.verificationId)
                return (nZ(e), "delivery_pending" === e.step ? tL("verify") : tI(""), y())
              }
              if ("prepare" === e) {
                if (((s = await iD?.()), u !== t0.current)) return
                let e = iy || s?.step !== "method" ? void 0 : n$(s.eligibleMethods, s.claimDomain, s.shopifyShopDomain)
                e && iS && ((v = !0), (s = await iS(e)))
              } else if ("change" === e) {
                if (!tF || !iM) return
                let e = o === tF.method
                if (((s = e ? await iE?.() : await iM(o, tF.updatedAt)), u !== t0.current)) return
                if ((tV(void 0), e && !s)) return void tB(tT.slice(0, -1))
                ;(tB([]), (e && s?.method === tF.method) || (tI(""), tr(void 0), tS(void 0), (t1.current = void 0)))
              } else
                s = await ("domain" === e
                  ? iI?.()
                  : "shopify" === e
                    ? iS?.("shopify")
                    : "email" === o
                      ? iN?.()
                      : iS?.(o))
              if (!s) {
                if ("domain" === e) throw Error("Domain verification is unavailable")
                return w()
              }
              if (p()) return
              ;((v = !1), nZ(s))
              let i = "prepare" === e && s.shopifyMethodChangeAvailable && iM ? eG(s) : void 0
              if (i) (tV(i), tB(["method"]), i7("shopify"))
              else if ("prepare" === e || f) {
                let e = await aw(s)
                if (u !== t0.current) return
                e !== s && nZ(e)
              }
              return "domain" === e && s.domainVerification?.status === "pending"
                ? y({
                    pendingChallengeId: s.domainVerification.challenge_id ?? null,
                    skipped: s.domainCheckSkipped,
                    cloudflareTarget: eC(ii, s.dnsFlow ?? aY, s.domainVerification),
                  })
                : y()
            })()
              .catch(async function (s) {
                var i, t
                let a,
                  n = (0, ec._3)(s)
                if (((0, ec.BR)(ic, ij, x, n.outcome, n.errorCategory), null != c && (0, eo.Wn)(s))) return void tK(!0)
                if ("domain" === e) throw s
                if (p()) return
                if ((0, $.$)(s)) return void (0, K.H)(ic)
                let l = !aU && ("shopify" === e || ("start" === e && "shopify" === o)) && (0, H.isConflictResponse)(s)
                if (l) {
                  let e = () => u !== t0.current || ag.getQueryData(ab) !== h
                  if (e()) return
                  let s = await iE?.().catch(eT)
                  if (e()) return
                  if (s) {
                    ;(nZ(s),
                      !0 === s.shopifyStartConflict && tG(i_),
                      tL(
                        !1 === (i = s).shopifyStartConflict ||
                          ["review", "success", "cancelled", "failed", "account", "method"].includes(i.step)
                          ? null
                          : !0 === i.shopifyStartConflict
                            ? "shopify"
                            : "request",
                      ))
                    return
                  }
                }
                let f = "start" === e && ("domain" === o || "shopify" === o)
                !l && ((v && (0, H.isTransientRequestError)(s)) || f) && (await nJ(u))
                let m = "prepare" === e || "redeem" === e || "shopify" === e
                ;((d || "start" === e || m) &&
                  tW(
                    (function (e) {
                      if ((0, H.isConflictResponse)(e))
                        try {
                          return b
                            .Ikc({
                              error: b.Ikc({
                                message: b.k5n([
                                  eM,
                                  "[Internal Only] Set a test phone number in Debug (Ctrl+D) \u2192 Local search \u2192 Business verification override.",
                                ]),
                              }),
                            })
                            .safeParse(JSON.parse(e.message)).data?.error.message
                        } catch {
                          return
                        }
                    })(s),
                  ),
                  m || "change" === e || f || ("start" === e && iy)
                    ? tL("request")
                    : "cancel" === e
                      ? al(!0)
                      : "verify" === e
                        ? tL(
                            ((a = (t = s) instanceof I.FetchError ? t : void 0),
                            "incorrectCode" === (0, r.h)(a?.status, a?.diagnosticError?.message, "verify") ||
                            (t instanceof Error && "OTP not accepted" === t.message)
                              ? "incorrectCode"
                              : "verify"),
                          )
                        : tL("start" === e ? "send" : e))
              })
              .finally(() => {
                ;((tX.current = !1), tY(!1))
              })
          )
        },
        n0 = async function (e) {
          s7
            ? await nX("redeem", { selectedWorkspaceId: e })
            : iD
              ? await nX("prepare", { selectedWorkspaceId: e })
              : iH(iy ? "persona" : "method")
        },
        n1 = function () {
          if (null == i_ || at) return
          let e = "domain" === ne && a1
          if ((1 === tT.length && "domain" === aP && e && tw("picker"), aB)) (nY || nq) && nX("change")
          else if (null != aD) tB(tT.slice(0, -1))
          else if ("account" === aT) n0(im)
          else if ("method" === aT) {
            if (nK) return void nX("prepare")
            if (!nq) return
            if (e) return void tw("picker")
            ;(i7(ne), "email" === ne || iS ? nX("start") : iH("delivery"))
          } else
            "delivery" === aT && !nD && (nw || nN.includes(nT))
              ? nX("send")
              : n_ && 6 === tD.length && (nw || "incorrectCode" !== tU) && nX("verify")
        }
      s$[145] !== ic || s$[146] !== ij
        ? ((sv = function () {
            let e = (0, ec.x$)(ic, ij, "persona", "open_persona", "persona")
            if (!e) return
            let s = !1,
              i = !1
            return {
              onReady() {
                e.finished || ((s = !0), (0, ec.BR)(ic, ij, e, "succeeded"))
              },
              onSdkCompleted() {
                ;(0, ec.IP)(ic, ij, e)
              },
              onCancelled() {
                if (s) {
                  if (!i) {
                    i = !0
                    let e = (0, ec.x$)(ic, ij, "persona", "close", "persona")
                    ;(0, ec.BR)(ic, ij, e, "succeeded")
                  }
                } else (0, ec.BR)(ic, ij, e, "cancelled")
              },
              onFailed(i) {
                s || (0, ec.BR)(ic, ij, e, "failed", i)
              },
              onErrorPresented: (e) => (0, ec.dA)(ic, ij, "persona", e),
              onUnconfirmed() {
                s || (0, ec.BR)(ic, ij, e, "unknown")
              },
            }
          }),
          (s$[145] = ic),
          (s$[146] = ij),
          (s$[147] = sv))
        : (sv = s$[147])
      let n2 = sv,
        n3 = async function (e, s) {
          if (null != ic.get(E.Zv) || tX.current || null != t8 || aO) return !1
          ;((tX.current = !0), tY(!0))
          let i = (0, ec.x$)(ic, ij, aT, "continue", "persona")
          return (async () => {
            let s
            if ((await ag.cancelQueries({ queryKey: ["business-claim-preview", iY] }), iv(), iJ && iB))
              s = await iB("launch_persona")
            else if (aU) {
              let e = t0.current
              try {
                s = await iS?.(void 0, "launch_persona")
              } catch (s) {
                throw ((0, H.isTransientRequestError)(s) && (await nJ(e)), s)
              }
            }
            if (!s) throw Error("Verification is not ready")
            ;(iv(), (ax.current = !1))
            let i = s.personaVerification?.verification_url
            return iJ && s.strongVerification && s.personaVerification?.status === "pending" && !i
              ? (await a_({ cancelRefetch: !1 }), !1)
              : (nZ(s),
                "persona" === s.step && !!i && (!aV || "verified" === s.disputeAccessVerification) && (await e(i), !0))
          })()
            .then(
              (e) => ((0, ec.BR)(ic, ij, i, e ? "succeeded" : "unknown"), e),
              (e) => {
                s?.()
                let t = (0, ec._3)(e)
                if (((0, ec.BR)(ic, ij, i, t.outcome, t.errorCategory), (0, $.$)(e))) return ((0, K.H)(ic), !1)
                throw e
              },
            )
            .finally(() => {
              ;((tX.current = !1), tY(!1))
            })
        },
        n5 = "persona" === aT && null == t8 && null != iG && iG === nd
      ;(null == iG || n5 || iq(null),
        s$[148] !== aj ||
        s$[149] !== at ||
        s$[150] !== ia ||
        s$[151] !== n5 ||
        s$[152] !== am ||
        s$[153] !== aI.pauseStatusPolling ||
        s$[154] !== aD ||
        s$[155] !== a_ ||
        s$[156] !== ic ||
        s$[157] !== aA ||
        s$[158] !== aT
          ? ((sy = () => {
              null == ic.get(E.Zv) &&
                am &&
                (!ia || null != aj || !aA) &&
                null == aD &&
                !at &&
                !n5 &&
                eV(aT) &&
                ("persona" === aT || aI.pauseStatusPolling || a_({ cancelRefetch: !1 }))
            }),
            (s$[148] = aj),
            (s$[149] = at),
            (s$[150] = ia),
            (s$[151] = n5),
            (s$[152] = am),
            (s$[153] = aI.pauseStatusPolling),
            (s$[154] = aD),
            (s$[155] = a_),
            (s$[156] = ic),
            (s$[157] = aA),
            (s$[158] = aT),
            (s$[159] = sy))
          : (sy = s$[159]))
      let n6 = (0, g.useEffectEvent)(sy)
      ;(s$[160] !== iY || s$[161] !== ag || s$[162] !== ix
        ? ((sb = [ix, ag, iY]), (s$[160] = iY), (s$[161] = ag), (s$[162] = ix), (s$[163] = sb))
        : (sb = s$[163]),
        (0, g.useEffect)(() => {
          if (ix) {
            ;((ax.current = !1), (ay.current = void 0), ag.cancelQueries({ queryKey: ["business-claim-preview", iY] }))
            return
          }
          return m.m.subscribe((e) => e && n6())
        }, sb),
        (0, g.useLayoutEffect)(() => {
          let e = iO?.closest('[role="dialog"]')
          if (iz && e instanceof HTMLElement) return (0, L.$)(e)
        }, [iz, iO]))
      let n4 = function () {
          ;(aS && nZ(aS), al(!1), t9("withdraw"))
        },
        n7 = function () {
          if (!tH && !tX.current && !tZ && !n5 && null == t8) {
            if (aC) {
              ;(aS && nZ(aS), t9("leave"))
              return
            }
            iA()
          }
        },
        n8 = iz && !iy && null != iM,
        n9 = "account" === ni ? "account" : void 0,
        le = function () {
          if (aU && aN && (aj ?? s2)?.step === "persona" && "persona" === aT) return
          if (
            n8 &&
            aI.methodUpdatedAt &&
            ["web_verification", "persona", "needs_information", "pending", "in_progress"].includes(aT)
          )
            return "method"
          let e = nw || nD ? "method" : "delivery"
          return {
            account: void 0,
            method: n9,
            delivery: "method",
            code: e,
            delivery_pending: e,
            domain: "method",
            web_verification: aG ? "method" : ni,
            persona: !iy && a7.persona && (i8?.length ?? 0) > 1 ? "method" : ni,
            pending: ni,
            in_progress: ni,
            needs_information: ni,
            review: void 0,
            success: void 0,
            failed: void 0,
            cancelled: void 0,
          }[aT]
        }
      s$[164] !== le ? ((sw = le()), (s$[164] = le), (s$[165] = sw)) : (sw = s$[165])
      let ls = sw,
        li = tE && "method" === ls ? n9 : ls
      s$[166] !== i_ || s$[167] !== aT
        ? ((sj = "success" === aT ? i_?.getApprovedProfileId?.() : void 0),
          (s$[166] = i_),
          (s$[167] = aT),
          (s$[168] = sj))
        : (sj = s$[168])
      let lt = sj
      s$[169] !== io || s$[170] !== il || s$[171] !== s7 || s$[172] !== im
        ? ((sA = null == im ? void 0 === im && (il || (!s7 && (0, eo.y1)())) : !s7 || io || il),
          (s$[169] = io),
          (s$[170] = il),
          (s$[171] = s7),
          (s$[172] = im),
          (s$[173] = sA))
        : (sA = s$[173])
      let la = sA,
        ln = "account" === aT || "method" === aT
      s$[174] !== id ||
      s$[175] !== aN ||
      s$[176] !== io ||
      s$[177] !== iy ||
      s$[178] !== ie ||
      s$[179] !== iV ||
      s$[180] !== ia ||
      s$[181] !== i_ ||
      s$[182] !== ln
        ? ((sk =
            (0, eo.y1)() && io && void 0 === ie && !iy && !aN && null != id && ln && !ia && (null == i_ || null != iV)),
          (s$[174] = id),
          (s$[175] = aN),
          (s$[176] = io),
          (s$[177] = iy),
          (s$[178] = ie),
          (s$[179] = iV),
          (s$[180] = ia),
          (s$[181] = i_),
          (s$[182] = ln),
          (s$[183] = sk))
        : (sk = s$[183])
      let ll = sk,
        lr = ll && ("account" === aT || void 0 === im || ip),
        lo = (0, g.useEffectEvent)(() => {
          ;(tR(!0), n1())
        })
      ;(s$[184] !== lo || s$[185] !== at || s$[186] !== ix || s$[187] !== lr || s$[188] !== na || s$[189] !== t$
        ? ((s_ = () => {
            if (!na || at || lr || t$ || ix) return
            let e = !0
            return (
              queueMicrotask(() => {
                e && lo()
              }),
              () => {
                e = !1
              }
            )
          }),
          (s$[184] = lo),
          (s$[185] = at),
          (s$[186] = ix),
          (s$[187] = lr),
          (s$[188] = na),
          (s$[189] = t$),
          (s$[190] = s_))
        : (s_ = s$[190]),
        s$[191] !== at || s$[192] !== ix || s$[193] !== lr || s$[194] !== na || s$[195] !== t$
          ? ((sS = [na, at, lr, t$, ix]),
            (s$[191] = at),
            (s$[192] = ix),
            (s$[193] = lr),
            (s$[194] = na),
            (s$[195] = t$),
            (s$[196] = sS))
          : (sS = s$[196]),
        (0, g.useEffect)(s_, sS))
      let lc = ll && ns && "method" === aT,
        ld = aT !== ni || aN ? void 0 : is,
        lu = async function () {
          if (!tX.current && null == t8 && !n5) {
            if (a3) return void tw({ screen: "methods", method: a5 ?? "manual" })
            if ((tw(void 0), !a2 || "method" !== aT || tE)) {
              if (lc) {
                ;(tR(!1), ig(!0))
                return
              }
              if (null != ld) {
                ;((0, ec.wj)(ic, ij), ld())
                return
              }
              if (null != li) {
                if (
                  ("domain" === aT || "persona" === aT
                    ? i7(aT)
                    : "web_verification" === aT
                      ? i7("shopify")
                      : nS && i7(nw ? "email" : "phone"),
                  !aN)
                ) {
                  ;(tR(!1), tL(null), tW(void 0), iH(li))
                  return
                }
                if ("method" === li && n8 && aI.method && aI.methodUpdatedAt) {
                  let e = aI
                  if (iP) {
                    let s
                    ;((tX.current = !0), tY(!0))
                    try {
                      s = await iP()
                    } catch {
                      tL("request")
                    }
                    if (((tX.current = !1), tY(!1), !s)) return
                    nZ((e = s))
                  }
                  let s = eG(e)
                  if (!s) return
                  ;(tV(s), i7(s.method), tL(null))
                } else aB && i7(tF.method)
                tB([...tT, li])
              }
            }
          }
        },
        lf =
          null != li || null != ld || lc || a3
            ? (0, t.jsx)(A.$, {
                type: "button",
                size: "formAction",
                radius: "full",
                color: "outlineGhost",
                disabled: at || n5,
                onClick: () => void lu(),
                children: (0, t.jsx)(x.A, { id: "chatgpt.localBusiness.claim.back", defaultMessage: "Back" }),
              })
            : null
      s$[197] === Symbol.for("react.memo_cache_sentinel")
        ? ((sM = (0, t.jsx)(x.A, { id: "chatgpt.localBusiness.claim.continue", defaultMessage: "Continue" })),
          (s$[197] = sM))
        : (sM = s$[197])
      let lm = sM
      s$[198] === Symbol.for("react.memo_cache_sentinel")
        ? ((sP = (0, t.jsx)(x.A, { id: "businessProfiles.claim.shopify.continue", defaultMessage: "Connect Shopify" })),
          (s$[198] = sP))
        : (sP = s$[198])
      let lh = sP,
        lp =
          "delivery" === aD
            ? (0, t.jsx)(et.C, {
                type: "button",
                size: "formAction",
                radius: "full",
                color: "primary",
                pending: aE,
                disabled: at,
                onClick: n1,
                children: lm,
              })
            : void 0
      ;(s$[199] !== tU || s$[200] !== tO
        ? ((sN =
            null == tU || "shopify" === tU
              ? null
              : null != tO && ("send" === tU || "resend" === tU)
                ? tO === eM
                  ? (0, t.jsx)(x.A, { ...ey.phoneUnavailable })
                  : tO
                : (0, t.jsx)(x.A, { ...("incorrectCode" === tU ? z.f.rejected : ey[tU]) })),
          (s$[199] = tU),
          (s$[200] = tO),
          (s$[201] = sN))
        : (sN = s$[201]),
        s$[202] !== sN
          ? ((sC = (0, t.jsx)(t.Fragment, { children: sN })), (s$[202] = sN), (s$[203] = sC))
          : (sC = s$[203]))
      let lg = sC,
        lx = "account" === aT && it
      s$[204] !== lx || s$[205] !== ne || s$[206] !== a8
        ? ((sD = lm),
          a8 && "shopify" === ne
            ? (sD = lh)
            : lx &&
              (sD = (0, t.jsx)(x.A, {
                id: "businessProfiles.creation.dispute.start",
                defaultMessage: "Dispute ownership",
              })),
          (s$[204] = lx),
          (s$[205] = ne),
          (s$[206] = a8),
          (s$[207] = sD))
        : (sD = s$[207])
      let lv = !iy && null == im,
        ly = "verify" === tU || "incorrectCode" === tU,
        lb = ak || !iE,
        lw = "web_verification" === aT && aG,
        lj = !iy && "cancelled" === aT
      s$[208] !== aT ? ((sI = Object.hasOwn(ev, aT)), (s$[208] = aT), (s$[209] = sI)) : (sI = s$[209])
      let lA = sI,
        lk = !iy && (lA || "web_verification" === aT),
        l_ = "account" === aT || lk || (!iy && "persona" === aT),
        lS = aE && (ln || nM || (iz && "code" === nA) || "domain" === aT || lw || n5)
      s$[210] !== aL || s$[211] !== aV || s$[212] !== aT
        ? ((sT =
            aV &&
            !["account", "review", "success", "failed", "cancelled"].includes(aT) &&
            (0, t.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, t.jsx)(x.A, {
                id: "businessProfiles.dispute.verification.step",
                defaultMessage: "Step {step} of 2",
                values: { step: aL ? 2 : 1 },
              }),
            })),
          (s$[210] = aL),
          (s$[211] = aV),
          (s$[212] = aT),
          (s$[213] = sT))
        : (sT = s$[213])
      let lM = sT
      if (tZ) {
        let e, s
        return (
          s$[214] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(k.L3, {
                className: "sr-only",
                children: (0, t.jsx)(x.A, {
                  id: "chatgpt.localBusiness.claim.pending",
                  defaultMessage: "Working\u2026",
                }),
              })),
              (s$[214] = e))
            : (e = s$[214]),
          s$[215] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, t.jsxs)("div", {
                ref: iW,
                className: "relative h-full overflow-y-auto bg-surface-card text-base text-default",
                children: [e, (0, t.jsx)(_.R4, { children: (0, t.jsx)(J.gv, {}) })],
              })),
              (s$[215] = s))
            : (s = s$[215]),
          (0, t.jsx)(ei.d, { modal: !iz, personaActive: n5, closeDisabled: !0, onClose: n7, children: s })
        )
      }
      s$[216] !== sQ || s$[217] !== sJ || s$[218] !== iy || s$[219] !== sX || s$[220] !== aT
        ? ((sB = sX ?? (0, t.jsx)(eb.PV, { business: sQ, children: sJ(iy || "success" === aT) })),
          (s$[216] = sQ),
          (s$[217] = sJ),
          (s$[218] = iy),
          (s$[219] = sX),
          (s$[220] = aT),
          (s$[221] = sB))
        : (sB = s$[221])
      let lP = sB,
        lN = ia && am && null == s2 && null == aj
      s$[222] !== iy || s$[223] !== lN || s$[224] !== a_ || s$[225] !== nV || s$[226] !== aA
        ? ((sE =
            (nV || (lN && aA)) &&
            (0, t.jsxs)("div", {
              className: (0, h.A)(
                "flex flex-col gap-3 text-sm leading-5",
                lN ? "items-center text-center" : "items-start",
              ),
              children: [
                (0, t.jsx)("p", {
                  role: "alert",
                  children: iy
                    ? (0, t.jsx)(x.A, {
                        id: "chatgpt.localBusiness.dispute.review.error",
                        defaultMessage: "We couldn\u2019t refresh your dispute status",
                      })
                    : (0, t.jsx)(x.A, {
                        id: "chatgpt.localBusiness.claim.review.error",
                        defaultMessage: "We couldn\u2019t refresh your claim status",
                      }),
                }),
                (0, t.jsxs)(A.$, {
                  color: "outlineGhost",
                  size: "recoveryAction",
                  className: "gap-1.5",
                  onClick: () => void a_(),
                  children: [
                    (0, t.jsx)(S.I, { asset: c.$ }),
                    (0, t.jsx)(x.A, { id: "chatgpt.localBusiness.claim.review.retry", defaultMessage: "Try again" }),
                  ],
                }),
              ],
            })),
          (s$[222] = iy),
          (s$[223] = lN),
          (s$[224] = a_),
          (s$[225] = nV),
          (s$[226] = aA),
          (s$[227] = sE))
        : (sE = s$[227])
      let lC = sE
      s$[228] !== lN || s$[229] !== na || s$[230] !== lC
        ? ((sR = lN || na ? lC || (0, t.jsx)(ew.p, {}) : void 0),
          (s$[228] = lN),
          (s$[229] = na),
          (s$[230] = lC),
          (s$[231] = sR))
        : (sR = s$[231])
      let lD = sR,
        lI = nL && !nS
      s$[232] !== iy || s$[233] !== tU || s$[234] !== lg || s$[235] !== iY || s$[236] !== lI
        ? ((sF =
            lI &&
            ("shopify" === tU
              ? (0, t.jsx)(eW, { id: `${iY}-error`, dispute: iy })
              : (0, t.jsx)("p", { id: `${iY}-error`, role: "alert", className: "text-danger", children: lg }))),
          (s$[232] = iy),
          (s$[233] = tU),
          (s$[234] = lg),
          (s$[235] = iY),
          (s$[236] = lI),
          (s$[237] = sF))
        : (sF = s$[237])
      let lT = aE && null == nj && (0, t.jsx)(J.gv, { visuallyHidden: lS })
      s$[238] !== sF || s$[239] !== lT
        ? ((sV = (0, t.jsxs)(t.Fragment, { children: [sF, lT] })), (s$[238] = sF), (s$[239] = lT), (s$[240] = sV))
        : (sV = s$[240])
      let lB = sV
      s$[241] !== id ||
      s$[242] !== sQ.businessType ||
      s$[243] !== sQ.name ||
      s$[244] !== lv ||
      s$[245] !== la ||
      s$[246] !== ns ||
      s$[247] !== lt ||
      s$[248] !== iy ||
      s$[249] !== iU ||
      s$[250] !== iF ||
      s$[251] !== ir ||
      s$[252] !== iu ||
      s$[253] !== im
        ? ((sU = function () {
            let e = (0, t.jsx)(eA.Um, {
              profileId: lt,
              agentCompletion: iy || ir || "ecommerce" !== sQ.businessType ? void 0 : "claim",
              marketingEmailChoice: !iy && (iU ? (0, t.jsx)(q.m, { ...iU }) : (0, t.jsx)(q.O, {})),
              onManageProfile: iF,
              children: lv && (0, t.jsx)(V.D, { placement: "claim_verified", profileId: lt }),
            })
            return null != lt && la && null != id && null != iu
              ? (0, t.jsx)(
                  en.BusinessProfileWorkspaceAdoptionRecovery,
                  {
                    accountId: id,
                    userId: iu,
                    profileId: lt,
                    silentCheck: !(0, eo.y1)() && void 0 === im,
                    inlineReceipt: {
                      acquisition: "claim",
                      confirmedWorkspaceId: ns ? im : void 0,
                      businessName: sQ.name,
                      actions: e,
                      onBlockExit: tQ,
                    },
                  },
                  JSON.stringify([id, iu, lt]),
                )
              : e
          }),
          (s$[241] = id),
          (s$[242] = sQ.businessType),
          (s$[243] = sQ.name),
          (s$[244] = lv),
          (s$[245] = la),
          (s$[246] = ns),
          (s$[247] = lt),
          (s$[248] = iy),
          (s$[249] = iU),
          (s$[250] = iF),
          (s$[251] = ir),
          (s$[252] = iu),
          (s$[253] = im),
          (s$[254] = sU))
        : (sU = s$[254])
      let lE = sU,
        lR = lN ? iA : n7,
        lF = tq || tH
      s$[255] === Symbol.for("react.memo_cache_sentinel")
        ? ((sL = function (e) {
            ;(tI(e), tL(null))
          }),
          (s$[255] = sL))
        : (sL = s$[255])
      let lV = sL
      s$[256] !== iy || s$[257] !== nR || s$[258] !== nE
        ? ((sO = function () {
            return nR
              ? (0, t.jsx)(x.A, { ...z.f.limitReached })
              : iy
                ? (0, t.jsx)(x.A, {
                    id: "businessProfiles.dispute.verificationIssue.withdraw",
                    defaultMessage: "We couldn\u2019t complete your verification",
                  })
                : (0, t.jsx)(x.A, {
                    id: "chatgpt.localBusiness.claim.verificationRecovery",
                    defaultMessage:
                      "{issue, select, setup_failed {We couldn\u2019t prepare verification} other {We couldn\u2019t complete verification for your claim}}",
                    values: { issue: nE },
                  })
          }),
          (s$[256] = iy),
          (s$[257] = nR),
          (s$[258] = nE),
          (s$[259] = sO))
        : (sO = s$[259])
      let lU = sO
      s$[260] !== ib || s$[261] !== nD || s$[262] !== nB || s$[263] !== lU || s$[264] !== nE || s$[265] !== aT
        ? ((sW = function () {
            return (0, t.jsxs)(t.Fragment, {
              children: [
                "cancelled" !== aT &&
                  (nD || null != nB) &&
                  (0, t.jsx)("p", {
                    role: "status",
                    className: "text-secondary",
                    children: (0, t.jsx)(x.A, { ...(nB ?? ib.phoneAttemptEnded) }),
                  }),
                nE &&
                  null == nB &&
                  (0, t.jsx)("p", { role: "status", className: "text-secondary select-none", children: lU() }),
              ],
            })
          }),
          (s$[260] = ib),
          (s$[261] = nD),
          (s$[262] = nB),
          (s$[263] = lU),
          (s$[264] = nE),
          (s$[265] = aT),
          (s$[266] = sW))
        : (sW = s$[266])
      let lL = sW,
        lO = !!n5 || void 0,
        lW = ei.Y
      s$[267] !== iL
        ? ((sz = iL.formatMessage({ id: "chatgpt.localBusiness.claim.backToChat", defaultMessage: "Back to ChatGPT" })),
          (s$[267] = iL),
          (s$[268] = sz))
        : (sz = s$[268])
      let lz = null == sX,
        lG =
          lD ??
          (a2 && aX && iT
            ? (0, t.jsx)(e_, {
                domain: aX,
                businessName: sQ.name,
                tagEnabled: aZ,
                fileEnabled: aJ,
                fileReceipt: aH,
                returnToMethods: a5,
                cloudflareEnabled: aK,
                onChallenge: iT,
                onPreparation: nZ,
                onContinueDispute: iy ? iD : void 0,
                onContinueTag: iM && ((e) => iM("persona", e)),
                onDns:
                  tn && iI
                    ? (e) => {
                        ;(tw({ screen: "dns", method: e }), "method" === aT && nX("start"))
                      }
                    : void 0,
                outerBack: aH && null == tb ? null : lf,
              })
            : "domain" !== aT
              ? null
              : aH
                ? (0, t.jsx)(k.L3, {
                    children: (0, t.jsx)(x.A, {
                      id: "businessProfiles.claim.website.file.unavailable",
                      defaultMessage: "Verification file unavailable",
                    }),
                  })
                : ((B = () => nX("domain")),
                  (0, t.jsx)(
                    "div",
                    {
                      "aria-busy": tq,
                      className: "w-full",
                      children: (0, t.jsx)(X.B, {
                        challenge: aq,
                        provider:
                          "cloudflare" === a5 && aK
                            ? {
                                scopeKey: JSON.stringify([ii, iY, aX]),
                                resolveTarget: async () => eC(ii, aY, aq) ?? (await nX("domain"))?.cloudflareTarget,
                              }
                            : void 0,
                        lastCheck: tl,
                        onChecked: tr,
                        domain: aq?.domain,
                        busy: tq,
                        fallbackCooldownMs: 3e4,
                        disabled: !iI || null != t8,
                        onStart: B,
                        onCheck: B,
                        onFinish: B,
                        errorMessage: (0, t.jsx)(eu, { telemetry: ij }),
                        beforeRecord: (0, t.jsxs)(t.Fragment, {
                          children: [lM, (0, t.jsx)(ed, { verification: aq, dispute: iy })],
                        }),
                        afterRecord: (0, t.jsxs)(t.Fragment, {
                          children: [
                            "handoff" === a5 &&
                              aq?.status === "pending" &&
                              aq.record_name &&
                              aq.record_value &&
                              (0, t.jsx)(ek.Ax, {
                                businessName: sQ.name,
                                domain: aq.domain,
                                name: aq.record_name,
                                value: aq.record_value,
                              }),
                            lC,
                            lB,
                          ],
                        }),
                        secondaryAction: lf,
                      }),
                    },
                    "domain",
                  ))) ??
          (0, t.jsxs)(
            "form",
            {
              className: (0, h.A)("flex w-full flex-col gap-6", "success" === aT ? "max-w-lg" : "max-w-125"),
              onSubmit: function (e) {
                ;(e.preventDefault(), n1())
              },
              "aria-busy": tq,
              children: [
                "success" === aT &&
                  (0, t.jsx)(ej.k, {
                    order: 0,
                    children: (0, t.jsx)("div", {
                      className: "flex justify-center",
                      "aria-hidden": "true",
                      children: (0, t.jsx)(S.I, { asset: d.E, className: "size-20" }),
                    }),
                  }),
                (0, t.jsxs)(ej.k, {
                  className: (0, h.A)(
                    "flex flex-col gap-1.5",
                    "method" === aT && "max-md:mt-12 max-md:mb-1 max-md:gap-3",
                  ),
                  order: 0,
                  children: [
                    lM,
                    (0, t.jsxs)(k.L3, {
                      className: (0, h.A)("text-heading-app leading-tight font-normal wrap-anywhere", {
                        "max-md:text-heading-lg max-md:text-balance": "method" === aT,
                        "text-center": "success" === aT,
                      }),
                      children: [
                        null != nj
                          ? (0, t.jsx)(ee.k, { step: nj, destination: nf })
                          : null != nA
                            ? nM
                              ? (0, t.jsx)(x.A, {
                                  id: "chatgpt.localBusiness.claim.delivery.title",
                                  defaultMessage: "How would you like to receive a verification code at {phone}?",
                                  values: { phone: nP },
                                })
                              : (0, t.jsx)(x.A, {
                                  id: "chatgpt.localBusiness.claim.code.title",
                                  defaultMessage: "Enter the verification code sent to {phone}",
                                  values: { phone: nu ?? iw },
                                })
                            : "web_verification" === aT
                              ? iz
                                ? (0, t.jsx)(x.A, { ...ib.shopifyTitle })
                                : (0, t.jsx)(x.A, {
                                    id: "chatgpt.localBusiness.claim.shopify.webOnly.title",
                                    defaultMessage: "Continue verification in ChatGPT",
                                  })
                              : iy
                                ? lx
                                  ? (0, t.jsx)(x.A, {
                                      id: "businessProfiles.creation.dispute.claimed",
                                      defaultMessage: "{name} is already claimed",
                                      values: { name: sQ.name },
                                    })
                                  : (0, t.jsx)(O, { step: aT, name: sQ.name })
                                : l_
                                  ? "preparing" in s0 && s0.unknownOwnership
                                    ? (0, t.jsx)(x.A, {
                                        id: "businessProfiles.claim.account.confirmUnknown",
                                        defaultMessage: "Continue with this account for {business}?",
                                        values: { business: sQ.name },
                                      })
                                    : (0, t.jsx)(x.A, {
                                        id: "chatgpt.localBusiness.claim.account.title",
                                        defaultMessage: "Claim {name} in ChatGPT",
                                        values: { name: sQ.name },
                                      })
                                  : nH
                                    ? aB
                                      ? (0, t.jsx)(x.A, {
                                          id: "businessProfiles.claim.method.changeTitle",
                                          defaultMessage: "Choose another way to verify your claim for {name}",
                                          values: { name: sQ.name },
                                        })
                                      : (0, t.jsx)(x.A, {
                                          id: "chatgpt.localBusiness.claim.method.title",
                                          defaultMessage: "Choose how to verify your claim",
                                        })
                                    : "review" === aT
                                      ? (0, t.jsx)(x.A, {
                                          id: "chatgpt.localBusiness.claim.review.title",
                                          defaultMessage: "We\u2019re reviewing your claim for {name}",
                                          values: { name: sQ.name },
                                        })
                                      : "success" === aT
                                        ? (0, t.jsx)(eA.Cm, { completion: "claim", name: sQ.name })
                                        : "failed" === aT
                                          ? ng
                                            ? (0, t.jsx)(x.A, {
                                                id: "chatgpt.localBusiness.claim.industryIneligible.title",
                                                defaultMessage: "You can\u2019t claim this business",
                                              })
                                            : (0, t.jsx)(x.A, {
                                                id: "chatgpt.localBusiness.claim.failed.title",
                                                defaultMessage: "This claim could not be approved",
                                              })
                                          : "cancelled" === aT
                                            ? (0, t.jsx)(x.A, {
                                                id: "chatgpt.localBusiness.claim.cancelled.title",
                                                defaultMessage: "Your claim has been withdrawn",
                                              })
                                            : null,
                        "method" === aT &&
                          nK &&
                          (0, t.jsx)(x.A, {
                            id: "businessProfiles.claim.verifyOwnership",
                            defaultMessage: "Verify ownership of {name}",
                            values: { name: sQ.name },
                          }),
                      ],
                    }),
                    ng &&
                      (0, t.jsx)("p", {
                        className: "text-sm leading-5 text-secondary",
                        children: (0, t.jsx)(x.A, {
                          id: "chatgpt.localBusiness.claim.industryIneligible.description",
                          defaultMessage: "Businesses in this category aren\u2019t eligible to be claimed in ChatGPT.",
                        }),
                      }),
                    lj &&
                      (0, t.jsx)("p", {
                        className: "text-sm leading-5 text-secondary",
                        children: (0, t.jsx)(x.A, {
                          id: "businessProfiles.claim.cancelled.description",
                          defaultMessage:
                            "Withdrawing your claim will stop the verification process. You can claim this business again at any time.",
                        }),
                      }),
                    "account" === aT &&
                      (0, t.jsxs)("p", {
                        className: "text-sm text-secondary",
                        children: [
                          iy &&
                            (it
                              ? (0, t.jsx)(x.A, {
                                  id: "businessProfiles.creation.dispute.explanation",
                                  defaultMessage:
                                    "Someone else manages this business in ChatGPT. You can dispute ownership if you believe you should have access instead. If your dispute is approved, you\u2019ll use the account below to manage {name}.",
                                  values: { name: sQ.name },
                                })
                              : (0, t.jsx)(x.A, {
                                  id: "chatgpt.localBusiness.dispute.account.description",
                                  defaultMessage:
                                    "If your dispute is approved, the account you use to submit this dispute will also be used to manage {name} in ChatGPT.",
                                  values: { name: sQ.name },
                                })),
                          !iy &&
                            (0, t.jsx)(x.A, {
                              id: "chatgpt.localBusiness.claim.account.currentAccountDescription",
                              defaultMessage: "You can manage this profile with your current account",
                            }),
                        ],
                      }),
                  ],
                }),
                l_ &&
                  (0, t.jsxs)(t.Fragment, {
                    children: [
                      null != ik &&
                        (0, t.jsxs)(ej.k, {
                          className:
                            "flex w-fit max-w-full items-center gap-3 rounded-xl border border-default p-4 font-medium",
                          order: 1,
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-secondary",
                              children: (0, t.jsx)(M.CVn, {}),
                            }),
                            (0, t.jsx)("span", { className: "break-all", children: ik }),
                          ],
                        }),
                      "account" === aT &&
                        (0, t.jsx)(ej.k, {
                          order: 2,
                          children: (0, t.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, t.jsx)(G.Rt, {
                              initiator: "markdown_link_click",
                              openTarget: "external-browser",
                            }),
                          }),
                        }),
                    ],
                  }),
                iy &&
                  nl &&
                  lA &&
                  !nE &&
                  (0, t.jsx)("p", {
                    role: "status",
                    className: "text-secondary",
                    children: (0, t.jsx)(x.A, {
                      id: "chatgpt.localBusiness.dispute.preparing",
                      defaultMessage: "We\u2019re preparing your ownership verification",
                    }),
                  }),
                lk &&
                  !nE &&
                  (0, t.jsx)(ej.k, {
                    order: 2,
                    children: (0, t.jsx)("p", {
                      role: "status",
                      className: "text-secondary",
                      children: lA && (0, t.jsx)(x.A, { ...ev[aT] }),
                    }),
                  }),
                nH
                  ? (0, t.jsxs)(ej.k, {
                      className: "rounded-2xl border border-default pb-1",
                      order: 1,
                      children: [
                        (0, t.jsx)(o.z, {
                          value: ne,
                          onChange: (e) => {
                            ;(i7(e), aB || "email" !== e || nX("start", { startMethod: e }))
                          },
                          onClickCapture: (e) => {
                            !aB &&
                              "email" === ne &&
                              e.target instanceof Element &&
                              e.target.closest('button[role="radio"][value="email"]:enabled') &&
                              nX("start", { startMethod: "email" })
                          },
                          variant: "list",
                          "aria-label": iL.formatMessage({
                            id: "chatgpt.localBusiness.claim.method.label",
                            defaultMessage: "Verification method",
                          }),
                          children: [
                            { value: "shopify", visible: az, description: (0, t.jsx)(x.A, { ...ex.shopify }) },
                            {
                              value: "phone",
                              visible: tt || "phone" === nn,
                              description: (0, t.jsx)(x.A, { ...ex.phone }),
                            },
                            {
                              value: "email",
                              visible: ta || "email" === nn,
                              description: (0, t.jsx)(x.A, { ...ex.email, values: { email: te ?? nu } }),
                            },
                            {
                              value: "domain",
                              visible: a6 || "domain" === nn,
                              description: aX
                                ? (0, t.jsx)(x.A, { ...ex.domain, values: { domain: aX } })
                                : (0, t.jsx)(x.A, { ...ex.noDomain }),
                            },
                            { value: "persona", visible: a4, description: (0, t.jsx)(x.A, { ...ex.persona }) },
                          ].map((e) => {
                            let { value: s, visible: i, description: a } = e
                            return (
                              i &&
                              (0, t.jsx)(
                                o.z.Item,
                                {
                                  value: s,
                                  block: !0,
                                  disabled: aR || ("email" !== s && !a7[s]),
                                  children: (0, t.jsxs)("span", {
                                    className: "flex min-w-0 flex-col text-base",
                                    children: [
                                      (0, t.jsx)(x.A, { ...eg[s] }),
                                      "phone" === s &&
                                        null != ny &&
                                        (0, t.jsx)("span", { className: "text-sm text-secondary", children: ny }),
                                      (0, t.jsx)("span", { className: "text-sm text-secondary", children: a }),
                                    ],
                                  }),
                                },
                                s,
                              )
                            )
                          }),
                        }),
                        !aN &&
                          i8?.length === 0 &&
                          (0, t.jsx)("p", {
                            role: "status",
                            className: "px-4 pb-4 text-sm text-secondary",
                            children: (0, t.jsx)(x.A, {
                              id: "chatgpt.localBusiness.claim.method.unavailable",
                              defaultMessage:
                                "Verification is unavailable for this business because no eligible verification methods are available",
                            }),
                          }),
                      ],
                    })
                  : "web_verification" === aT
                    ? (0, t.jsx)(ej.k, {
                        order: 1,
                        children: (0, t.jsx)("p", {
                          className: "text-secondary select-none",
                          children: iz
                            ? aG
                              ? (0, t.jsx)(x.A, {
                                  id: "businessProfiles.claim.shopify.browser.continue",
                                  defaultMessage:
                                    "Connect {name}\u2019s Shopify store to verify you\u2019re authorized to represent {name}.",
                                  values: { name: sQ.name },
                                })
                              : (0, t.jsx)(x.A, { ...ib.shopifyOriginalTab })
                            : (0, t.jsx)(x.A, { ...ib.shopifyDesktop }),
                        }),
                      })
                    : "persona" === aT
                      ? (0, t.jsxs)(ej.k, {
                          order: 2,
                          children: [
                            (0, t.jsxs)("div", {
                              role: "status",
                              className: "text-secondary",
                              children: [
                                iy
                                  ? (0, t.jsx)(W, { name: sQ.name })
                                  : (0, t.jsx)(t.Fragment, {
                                      children: no
                                        ? (0, t.jsx)(x.A, {
                                            id: "chatgpt.localBusiness.claim.persona.verificationReady",
                                            defaultMessage:
                                              "Verify your identity with a government-issued ID to continue claiming this business. Your claim status will update here.",
                                          })
                                        : (0, t.jsx)(x.A, {
                                            id: "chatgpt.localBusiness.claim.persona.verificationPreparing",
                                            defaultMessage: "We\u2019re getting verification ready.",
                                          }),
                                    }),
                                !no &&
                                  !aL &&
                                  af &&
                                  (0, t.jsx)(P.y, { as: "span", containerClassName: "ms-2 align-middle" }),
                              ],
                            }),
                            !ae &&
                              (0, t.jsxs)("div", {
                                className: "mt-6 flex flex-wrap items-start gap-2",
                                children: [
                                  lf,
                                  !aO &&
                                    (no || aL || au) &&
                                    (0, t.jsx)(
                                      F.t,
                                      {
                                        size: "formAction",
                                        radius: "full",
                                        endIcon: iy ? (0, t.jsx)(M.gXS, {}) : void 0,
                                        label: (0, t.jsx)(x.A, {
                                          id: "businessProfiles.claim.openPersona",
                                          defaultMessage: "Continue to ID verification",
                                        }),
                                        verificationUrl: no ?? void 0,
                                        onLaunch: nc ? n3 : void 0,
                                        onLaunchStart: n2,
                                        onComplete: (e) => {
                                          let s = ag.getQueryData(ab),
                                            i = (s?.personaVerification ?? nr)?.verification_url
                                          if ((null == s || "persona" === s.step) && i && eL(i) === e) {
                                            let i = {
                                              ...s,
                                              step: "review",
                                              pauseStatusPolling: !0,
                                              personaVerification: null,
                                            }
                                            ;((av.current = { id: e, receipt: i }), nZ(i))
                                          }
                                        },
                                        onActiveChange: (e) => iq(e ? (nd ?? null) : null),
                                      },
                                      nd,
                                    ),
                                ],
                              }),
                          ],
                        })
                      : null != nj
                        ? ((y = nj),
                          (0, t.jsx)(ej.k, {
                            order: 1,
                            children: (0, t.jsx)(ee.S, {
                              step: y,
                              backAction: lf,
                              code: tD,
                              disabled: ai || ("delivery" === aT && (nD || !nf)),
                              pending: aE,
                              invalid: ly,
                              error: null == tU || ae ? void 0 : lg,
                              resendDisabled: ai || ak || !nz.available || nR,
                              cooldownSeconds: nG,
                              checkDisabled: ai || lb,
                              onChange: lV,
                              onVerify: (e) => void nX("verify", { value: e }),
                              onSend: () => nX("delivery" === aT ? "send" : "resend"),
                              onCheck: () => (tL(null), a_({ cancelRefetch: !1 })),
                            }),
                          }))
                        : null != nA
                          ? ((T = nA),
                            (0, t.jsx)(ej.k, {
                              order: 1,
                              children: (0, t.jsx)(Z.A, {
                                phase: T,
                                busy: tq,
                                disabled: null != t8,
                                delivery: nT,
                                availableDeliveries: nN,
                                unavailableDeliveryMessages: (0, Q.J)(nI),
                                deliveryDisabled: nD || "delivery" === aD,
                                deliveryContinueAction: lp,
                                sendDisabled: nM && (!nP || "delivery" === aD),
                                canResend: nz.available && ("code" !== T || !nR),
                                cooldownSeconds: nG,
                                code: tD,
                                invalid: ly,
                                retryable: "verify" === tU,
                                error: nL && !ae ? lg : void 0,
                                onCodeChange: lV,
                                onDeliveryChange: tS,
                                onSend: async () => {
                                  await nX("send")
                                },
                                onResend: async () => {
                                  await nX("resend")
                                },
                                onVerify: (e) => nX("verify", { value: e }),
                                onCheck: () => void a_(),
                                checkDisabled: lb,
                                hidePendingActions: ae,
                                hidePendingStatus: null != nE || aU,
                                hideProgress: !0,
                                inForm: !0,
                                backAction: lf,
                              }),
                            }))
                          : null,
                lL(),
                "review" === aT &&
                  (0, t.jsxs)(ej.k, {
                    className: "flex flex-col gap-6",
                    order: 1,
                    children: [
                      (0, t.jsx)(es.hp, {
                        showReviewSpinner: !as,
                        receivedTitle: iy
                          ? (0, t.jsx)(x.A, {
                              id: "chatgpt.localBusiness.dispute.review.received",
                              defaultMessage: "Dispute received",
                            })
                          : (0, t.jsx)(x.A, {
                              id: "chatgpt.localBusiness.claim.review.received",
                              defaultMessage: "Claim received",
                            }),
                        receivedDescription: (0, t.jsx)(es.Vj, {
                          actionRef: ar,
                          disabled: ai,
                          kind: ii,
                          name: sQ.name,
                          onWithdraw: n4,
                        }),
                        reviewTitle: (0, t.jsx)(x.A, {
                          id: "chatgpt.localBusiness.claim.review.progress",
                          defaultMessage: "Review in progress",
                        }),
                        reviewDescription: (0, t.jsxs)(t.Fragment, {
                          children: [
                            (0, t.jsx)("span", {
                              className: "hidden md:inline",
                              children: (0, t.jsx)(x.A, {
                                id: "chatgpt.localBusiness.claim.review.progress.description",
                                defaultMessage: "We\u2019re reviewing your business information.",
                              }),
                            }),
                            (0, t.jsx)("span", {
                              className: "md:hidden",
                              children: (0, t.jsx)(x.A, {
                                id: "businessProfiles.review.withdrawWindow",
                                defaultMessage:
                                  "We\u2019re reviewing your business information. You can withdraw your {kind, select, dispute {dispute} other {claim}} at any time during the review.",
                                values: { kind: ii },
                              }),
                            }),
                          ],
                        }),
                        decisionTitle: (0, t.jsx)(x.A, {
                          id: "chatgpt.localBusiness.claim.review.decision",
                          defaultMessage: "Decision reached",
                        }),
                        decisionDescription: ik?.trim()
                          ? (0, t.jsx)(x.A, {
                              id: "businessProfiles.review.emailNotification.recipient",
                              defaultMessage:
                                "We\u2019ll email {email} with our decision or if we need more information.",
                              values: { email: ik },
                            })
                          : void 0,
                      }),
                      lv && (0, t.jsx)(V.D, { placement: "claim_pending" }),
                    ],
                  }),
                lC,
                "success" === aT && lE(),
                lB,
                (0, t.jsxs)(ej.k, {
                  className: "flex flex-wrap gap-2",
                  order: "account" === aT || "code" === aT || nl ? 3 : 2,
                  children: [
                    !nS && "persona" !== aT && lf,
                    np
                      ? (0, t.jsxs)(t.Fragment, {
                          children: [
                            (0, t.jsx)(A.$, {
                              type: "button",
                              color: "outlineGhost",
                              size: "formAction",
                              onClick: iA,
                              children: (0, t.jsx)(x.A, {
                                id: "businessProfiles.claim.failed.back",
                                defaultMessage: "Back to business",
                              }),
                            }),
                            nh && (0, t.jsx)(eN, { profileId: nh, onClose: iA }),
                          ],
                        })
                      : "review" === aT
                        ? (0, t.jsx)(A.$, {
                            type: "button",
                            color: "primary",
                            size: "formAction",
                            radius: "full",
                            onClick: iA,
                            children: (0, t.jsx)(x.A, { id: "businessProfiles.review.done", defaultMessage: "Done" }),
                          })
                        : lj
                          ? (0, t.jsx)(A.$, {
                              type: "button",
                              size: "formAction",
                              color: "primary",
                              onClick: iA,
                              children: (0, t.jsx)(x.A, {
                                id: "businessProfiles.claim.cancelled.backToChatGPT",
                                defaultMessage: "Back to ChatGPT",
                              }),
                            })
                          : ln
                            ? (0, t.jsx)(et.C, {
                                size: "formAction",
                                radius: "full",
                                color: "primary",
                                type: "submit",
                                pending: null == i_ || lS,
                                disabled: tq || (nH && !nq && (!aN || (aB && !nY))),
                                children: sD,
                              })
                            : lw
                              ? (0, t.jsx)(et.C, {
                                  type: "button",
                                  size: "formAction",
                                  radius: "full",
                                  color: "primary",
                                  pending: lS,
                                  disabled: ai,
                                  onClick: () => void nX("shopify"),
                                  children: lh,
                                })
                              : null,
                  ],
                }),
              ],
            },
            aT,
          )
      ;(s$[269] !== lW ||
      s$[270] !== lR ||
      s$[271] !== lF ||
      s$[272] !== lP ||
      s$[273] !== sz ||
      s$[274] !== lz ||
      s$[275] !== lG
        ? ((sG = (0, t.jsx)(lW, {
            backButtonRef: ao,
            backLabel: sz,
            onBack: lR,
            busy: lF,
            contentFirstOnMobile: !0,
            hidePreviewOnMobile: lz,
            preview: lP,
            content: lG,
          })),
          (s$[269] = lW),
          (s$[270] = lR),
          (s$[271] = lF),
          (s$[272] = lP),
          (s$[273] = sz),
          (s$[274] = lz),
          (s$[275] = lG),
          (s$[276] = sG))
        : (sG = s$[276]),
        s$[277] !== lO || s$[278] !== sG
          ? ((sq = (0, t.jsx)("div", {
              ref: iW,
              className: "relative h-full overflow-y-auto bg-surface text-base text-default",
              inert: lO,
              children: sG,
            })),
            (s$[277] = lO),
            (s$[278] = sG),
            (s$[279] = sq))
          : (sq = s$[279]))
      let lq = sq
      if (t$ && null != iV) {
        let e, s
        return (
          s$[280] !== n0 || s$[281] !== iV || s$[282] !== tK || s$[283] !== aT
            ? ((e = () => {
                ;(iV(null), ih(null), tK(!1), "account" === aT && n0(null))
              }),
              (s$[280] = n0),
              (s$[281] = iV),
              (s$[282] = tK),
              (s$[283] = aT),
              (s$[284] = e))
            : (e = s$[284]),
          s$[285] !== tq || s$[286] !== n7 || s$[287] !== e
            ? ((s = (0, t.jsx)(U.C, {
                kind: "workspaceUnavailable",
                workspaceSurface: "claim",
                busy: tq,
                onClose: n7,
                onConfirm: e,
              })),
              (s$[285] = tq),
              (s$[286] = n7),
              (s$[287] = e),
              (s$[288] = s))
            : (s = s$[288]),
          s
        )
      }
      if (lr) {
        let e,
          s,
          i = is ?? (ip ? n7 : void 0)
        return (
          s$[289] !== n0 || s$[290] !== iV || s$[291] !== aT
            ? ((e =
                iV &&
                (async (e) => {
                  ;(iV(e), ih(e), ig(!1), "account" === aT && (await n0(e)))
                })),
              (s$[289] = n0),
              (s$[290] = iV),
              (s$[291] = aT),
              (s$[292] = e))
            : (e = s$[292]),
          s$[293] !== id ||
          s$[294] !== sQ.name ||
          s$[295] !== lB ||
          s$[296] !== n7 ||
          s$[297] !== lI ||
          s$[298] !== i ||
          s$[299] !== e
            ? ((s = (0, t.jsx)(el.n, {
                acquisition: "claim",
                accountId: id,
                businessName: sQ.name,
                feedback: lB,
                showingError: lI,
                onBack: n7,
                onPrevious: i,
                onSelect: e,
              })),
              (s$[293] = id),
              (s$[294] = sQ.name),
              (s$[295] = lB),
              (s$[296] = n7),
              (s$[297] = lI),
              (s$[298] = i),
              (s$[299] = e),
              (s$[300] = s))
            : (s = s$[300]),
          s
        )
      }
      if (
        s$[301] !== iz ||
        s$[302] !== sQ.name ||
        s$[303] !== aN ||
        s$[304] !== an ||
        s$[305] !== lR ||
        s$[306] !== ae ||
        s$[307] !== aa ||
        s$[308] !== lF ||
        s$[309] !== iA ||
        s$[310] !== ib.saveProgressDescription ||
        s$[311] !== ib.withdrawConfirm ||
        s$[312] !== ib.withdrawDescription ||
        s$[313] !== ib.withdrawError ||
        s$[314] !== ib.withdrawTitle ||
        s$[315] !== lq ||
        s$[316] !== tq ||
        s$[317] !== nX ||
        s$[318] !== n5 ||
        s$[319] !== n4 ||
        s$[320] !== al ||
        s$[321] !== t9 ||
        s$[322] !== as
      ) {
        let e, s
        ;(s$[324] !== n5
          ? ((e = {
              onEscapeKeyDown: (e) => {
                n5 && e.preventDefault()
              },
            }),
            (s$[324] = n5),
            (s$[325] = e))
          : (e = s$[325]),
          (sY = (0, t.jsxs)(ei.d, {
            modal: !iz,
            personaActive: n5,
            closeDisabled: lF || n5,
            onClose: lR,
            contentProps: e,
            children: [
              lq,
              ((ae && aN) || aa) &&
                ((s = aa
                  ? {
                      title: ep.title,
                      description: ib.saveProgressDescription,
                      primary: ep.save,
                      secondary: ep.discard,
                      buttonColor: "primary",
                      padding: "gap-6 pt-12 pb-8",
                      gap: "gap-1",
                    }
                  : {
                      title: ib.withdrawTitle,
                      description: ib.withdrawDescription,
                      primary: ib.withdrawConfirm,
                      secondary: ep.dismiss,
                      buttonColor: "dangerSolid",
                      padding: "gap-8 pt-14 pb-6 sm:py-10",
                      gap: "gap-4",
                    }),
                (0, t.jsx)(k.lG, {
                  open: !0,
                  variant: "centeredText",
                  size: "feature",
                  showDialogClose: !tq,
                  shouldIgnoreClickOutside: tq,
                  onOpenChange: (e) => {
                    e || tX.current || (t9(null), al(!1))
                  },
                  contentProps: {
                    onCloseAutoFocus: (e) => {
                      ;(e.preventDefault(), (ar.current ?? ao.current)?.focus())
                    },
                  },
                  children: (0, t.jsx)(_.R4, {
                    as: "form",
                    variant: "chatgpt",
                    onSubmit: (e) => {
                      ;(e.preventDefault(), e.stopPropagation(), tX.current || (aa ? iA() : nX("cancel")))
                    },
                    children: (0, t.jsxs)("div", {
                      className: (0, h.A)("flex flex-col px-6 text-center sm:px-10", s.padding),
                      children: [
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsxs)("div", {
                              "aria-live": "polite",
                              className: (0, h.A)("flex flex-col", s.gap),
                              children: [
                                (0, t.jsx)(k.L3, {
                                  className: "text-heading-lg leading-7 font-semibold wrap-anywhere select-none",
                                  variant: "promotional",
                                  children: (0, t.jsx)(x.A, { ...s.title }),
                                }),
                                (0, t.jsx)(k.rr, {
                                  className: "text-onboarding-body text-secondary select-none",
                                  children: (0, t.jsx)(x.A, { ...s.description, values: { name: sQ.name } }),
                                }),
                              ],
                            }),
                            an &&
                              (0, t.jsx)("p", {
                                role: "alert",
                                className: "mt-4 text-danger",
                                children: (0, t.jsx)(x.A, { ...ib.withdrawError }),
                              }),
                          ],
                        }),
                        (0, t.jsxs)(_.Es, {
                          className: "flex-col",
                          children: [
                            (0, t.jsx)(et.C, {
                              className: "w-full",
                              color: s.buttonColor,
                              size: "promotionalAction",
                              type: "submit",
                              pending: as,
                              disabled: tq,
                              children: (0, t.jsx)(x.A, { ...s.primary }),
                            }),
                            (0, t.jsx)(A.$, {
                              className: "w-full",
                              color: "ghostSecondary",
                              size: "promotionalLink",
                              type: "button",
                              disabled: tq,
                              onClick: (e) => {
                                aa ? (e.currentTarget.focus(), n4()) : (t9(null), al(!1))
                              },
                              children: (0, t.jsx)(x.A, { ...s.secondary }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                })),
            ],
          })),
          (s$[301] = iz),
          (s$[302] = sQ.name),
          (s$[303] = aN),
          (s$[304] = an),
          (s$[305] = lR),
          (s$[306] = ae),
          (s$[307] = aa),
          (s$[308] = lF),
          (s$[309] = iA),
          (s$[310] = ib.saveProgressDescription),
          (s$[311] = ib.withdrawConfirm),
          (s$[312] = ib.withdrawDescription),
          (s$[313] = ib.withdrawError),
          (s$[314] = ib.withdrawTitle),
          (s$[315] = lq),
          (s$[316] = tq),
          (s$[317] = nX),
          (s$[318] = n5),
          (s$[319] = n4),
          (s$[320] = al),
          (s$[321] = t9),
          (s$[322] = as),
          (s$[323] = sY))
      } else sY = s$[323]
      return sY
    }
    function eT() {}
    function eB() {}
    function eE(e) {
      let { state: s } = e,
        { data: i, status: t } = s
      return "error" !== t && i?.automaticReviewStartedAt != null && Date.now() < i.automaticReviewStartedAt + 15e4
    }
    function eR() {
      return Date.now()
    }
    function eF() {
      return Date.now() + 6e4
    }
    function eV(e) {
      return "active" === eP[e]
    }
    function eU(e, s) {
      return "persona" === e.step
        ? !s || null != e.disputeAccessVerification || "personaVerification" in e
        : null != eP[e.step]
    }
    function eL(e) {
      return e ? new URL(e).searchParams.get("inquiry-id") : null
    }
    function eO(e) {
      return Date.parse(e.resendAvailableAt ?? "") || 0
    }
    function eW(e) {
      let s,
        i,
        n = (0, a.c)(5),
        { id: l, dispute: r } = e,
        o = void 0 !== r && r ? eh : em
      return (
        n[0] !== o.shopifyRecovery
          ? ((s = (0, t.jsx)(x.A, { ...o.shopifyRecovery })), (n[0] = o.shopifyRecovery), (n[1] = s))
          : (s = n[1]),
        n[2] !== l || n[3] !== s
          ? ((i = (0, t.jsx)("p", { id: l, role: "alert", className: "text-danger", children: s })),
            (n[2] = l),
            (n[3] = s),
            (n[4] = i))
          : (i = n[4]),
        i
      )
    }
    function ez(e) {
      return "delivery_pending" === e || "code" === e
    }
    function eG({ method: e, methodUpdatedAt: s }) {
      return e && s ? { method: e, updatedAt: s } : void 0
    }
  },
  JB4k(e, s, i) {
    var t = i("IIpH")
    i.d(s, { k: () => t.kB })
  },
  f0dk(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("qLqu"),
      l = i("fo2r"),
      r = i("AApV"),
      o = i("Uokk"),
      c = i("CWeU"),
      d = i("ygO2"),
      u = i("fUne"),
      f = i("ZtSy"),
      m = i("HOLv"),
      h = i("bVeK"),
      p = i("Qg7S"),
      g = i("OMIV"),
      x = i("iC84"),
      v = i("Gnfq"),
      y = i("JB4k")
    function b(e) {
      let s,
        i,
        n = (0, a.c)(10),
        { href: l, onActivate: o, title: c, subtitle: d } = e,
        u = (0, r.useId)(),
        m = `${u}-subtitle`
      return (
        n[0] !== u || n[1] !== d || n[2] !== c
          ? ((s = (0, t.jsx)(w, { id: u, title: c, subtitle: d })), (n[0] = u), (n[1] = d), (n[2] = c), (n[3] = s))
          : (s = n[3]),
        n[4] !== l || n[5] !== u || n[6] !== o || n[7] !== m || n[8] !== s
          ? ((i = (0, t.jsx)(f.G, {
              "aria-labelledby": u,
              "aria-describedby": m,
              href: l,
              initiator: "external_link",
              openTarget: "external-browser",
              appearance: "inherit",
              underline: "none",
              className:
                "flex w-full cursor-interaction items-center justify-between gap-4 py-4 text-start focus-visible:outline-ring",
              onActivate: o,
              children: s,
            })),
            (n[4] = l),
            (n[5] = u),
            (n[6] = o),
            (n[7] = m),
            (n[8] = s),
            (n[9] = i))
          : (i = n[9]),
        i
      )
    }
    function w(e) {
      let s,
        i,
        n,
        l,
        r,
        o = (0, a.c)(12),
        { id: c, title: d, subtitle: u } = e
      o[0] !== c || o[1] !== d
        ? ((s = (0, t.jsx)("span", { id: c, children: d })), (o[0] = c), (o[1] = d), (o[2] = s))
        : (s = o[2])
      let f = `${c}-subtitle`
      return (
        o[3] !== u || o[4] !== f
          ? ((i = (0, t.jsx)("span", { id: f, className: "text-sm leading-5 text-secondary", children: u })),
            (o[3] = u),
            (o[4] = f),
            (o[5] = i))
          : (i = o[5]),
        o[6] !== s || o[7] !== i
          ? ((n = (0, t.jsxs)("span", { className: "flex min-w-0 flex-col", children: [s, i] })),
            (o[6] = s),
            (o[7] = i),
            (o[8] = n))
          : (n = o[8]),
        o[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, t.jsx)(h.j1b, { className: "shrink-0" })), (o[9] = l))
          : (l = o[9]),
        o[10] !== n ? ((r = (0, t.jsxs)(t.Fragment, { children: [n, l] })), (o[10] = n), (o[11] = r)) : (r = o[11]),
        r
      )
    }
    i.d(
      s,
      {},
      {
        Cm: function (e) {
          let s,
            i = (0, a.c)(3),
            { completion: n, name: l } = e
          return (
            i[0] !== n || i[1] !== l
              ? ((s =
                  "claim" === n
                    ? (0, t.jsx)(o.A, {
                        id: "businessProfiles.claimSuccess.title",
                        defaultMessage: "You\u2019ve claimed {name}",
                        values: { name: l },
                      })
                    : (0, t.jsx)(o.A, {
                        id: "businessProfiles.creation.completed.title",
                        defaultMessage: "You\u2019ve created {name}",
                        values: { name: l },
                      })),
                (i[0] = n),
                (i[1] = l),
                (i[2] = s))
              : (s = i[2]),
            s
          )
        },
        Oj: b,
        UM: function (e) {
          let s,
            i,
            l,
            r,
            o = (0, a.c)(8),
            { title: c, description: d } = e
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, t.jsx)(y.k, {
                  order: 0,
                  children: (0, t.jsx)("div", {
                    className: "flex justify-center",
                    "aria-hidden": "true",
                    children: (0, t.jsx)(m.I, { asset: n.E, className: "size-20" }),
                  }),
                })),
                (o[0] = s))
              : (s = o[0]),
            o[1] !== c
              ? ((i = (0, t.jsx)(u.L3, {
                  tabIndex: -1,
                  className: "text-center text-heading-app leading-tight font-normal",
                  children: c,
                })),
                (o[1] = c),
                (o[2] = i))
              : (i = o[2]),
            o[3] !== d
              ? ((l = d && (0, t.jsx)(u.rr, { className: "text-center text-base text-secondary", children: d })),
                (o[3] = d),
                (o[4] = l))
              : (l = o[4]),
            o[5] !== i || o[6] !== l
              ? ((r = (0, t.jsxs)(t.Fragment, {
                  children: [s, (0, t.jsxs)(y.k, { className: "flex flex-col gap-1.5", order: 0, children: [i, l] })],
                })),
                (o[5] = i),
                (o[6] = l),
                (o[7] = r))
              : (r = o[7]),
            r
          )
        },
        Um: function (e) {
          let s,
            i,
            n,
            u,
            f,
            m,
            h,
            j,
            A,
            k,
            _,
            S,
            M,
            P,
            N,
            C,
            D,
            I,
            T,
            B,
            E = (0, a.c)(55),
            {
              children: R,
              marketingEmailChoice: F,
              onManageProfile: V,
              profileId: U,
              pendingCreation: L,
              agentCompletion: O,
            } = e,
            W = void 0 !== L && L,
            z = (0, l._U)(g.JW, x.iL) && !W,
            G = (0, l.Ul)(g.M9),
            q = (0, l.Ul)(g.RS),
            Y = (0, l.Ul)(c.PO),
            $ = (0, r.useRef)(!1),
            [K, H] = (0, r.useState)(!1)
          ;(E[0] !== z || E[1] !== O || E[2] !== Y || E[3] !== G || E[4] !== q || E[5] !== V
            ? ((s = () => {
                if (
                  !z ||
                  !O ||
                  !V ||
                  !G ||
                  q ||
                  Y.authLoading ||
                  "chatgpt" !== Y.authMethod ||
                  !0 !== Y.hasChatGptToken ||
                  !Y.authenticatedUserId ||
                  !Y.authenticatedAccountId
                )
                  return
                let e = () => {
                  let { user: e } = G.getContext()
                  !$.current &&
                    "Ready" === G.loadingStatus &&
                    e.userID === Y.authenticatedUserId &&
                    e.custom?.account_id === Y.authenticatedAccountId &&
                    (0, p.z)(G) &&
                    (($.current = !0),
                    !0 === G.getLayer("907495264").get("skip_confirmation", !1) && (H(!0), V("agent", O)))
                }
                return (
                  e(),
                  G.on("values_updated", e),
                  () => {
                    G.off("values_updated", e)
                  }
                )
              }),
              (i = [z, O, Y, G, q, V]),
              (E[0] = z),
              (E[1] = O),
              (E[2] = Y),
              (E[3] = G),
              (E[4] = q),
              (E[5] = V),
              (E[6] = s),
              (E[7] = i))
            : ((s = E[6]), (i = E[7])),
            (0, r.useLayoutEffect)(s, i))
          let Q = (0, r.useId)(),
            Z = (0, r.useId)()
          if (K) return null
          E[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, t.jsx)(o.A, {
                id: "businessProfiles.claimSuccess.manage",
                defaultMessage: "Manage your business",
              })),
              (E[8] = n))
            : (n = E[8])
          let J = n
          E[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (0, t.jsx)(o.A, {
                id: "businessProfiles.claimSuccess.agent",
                defaultMessage: "Get ready to chat with customers",
              })),
              (E[9] = u))
            : (u = E[9])
          let X = u
          E[10] !== z
            ? ((f = z
                ? (0, t.jsx)(o.A, {
                    id: "businessProfiles.claimSuccess.reviewAgent",
                    defaultMessage: "Review your business agent",
                  })
                : (0, t.jsx)(o.A, {
                    id: "businessProfiles.claimSuccess.goToProfile",
                    defaultMessage: "Go to business overview",
                  })),
              (E[10] = z),
              (E[11] = f))
            : (f = E[11])
          let ee = f
          E[12] !== z || E[13] !== Q || E[14] !== V
            ? ((m =
                z &&
                (0, t.jsx)("button", {
                  "aria-labelledby": Q,
                  "aria-describedby": `${Q}-subtitle`,
                  type: "button",
                  className:
                    "flex w-full cursor-interaction items-center justify-between gap-4 py-4 text-start focus-visible:outline-ring",
                  disabled: !V,
                  onClick: () => V?.("agent"),
                  children: (0, t.jsx)(w, {
                    id: Q,
                    title: X,
                    subtitle: (0, t.jsx)(o.A, {
                      id: "businessProfiles.claimSuccess.agentSubtitle",
                      defaultMessage: "Review your business agent before it goes live.",
                    }),
                  }),
                })),
              (E[12] = z),
              (E[13] = Q),
              (E[14] = V),
              (E[15] = m))
            : (m = E[15])
          let es = `${Z}-subtitle`,
            ei = !V
          ;(E[16] !== V ? ((h = () => V?.("insights")), (E[16] = V), (E[17] = h)) : (h = E[17]),
            E[18] === Symbol.for("react.memo_cache_sentinel")
              ? ((j = (0, t.jsx)(o.A, {
                  id: "businessProfiles.claimSuccess.manageSubtitle",
                  defaultMessage: "View insights, add products, and keep your info up to date.",
                })),
                (E[18] = j))
              : (j = E[18]),
            E[19] !== Z
              ? ((A = (0, t.jsx)(w, { id: Z, title: J, subtitle: j })), (E[19] = Z), (E[20] = A))
              : (A = E[20]),
            E[21] !== Z || E[22] !== h || E[23] !== A || E[24] !== es || E[25] !== ei
              ? ((k = (0, t.jsx)("button", {
                  "aria-labelledby": Z,
                  "aria-describedby": es,
                  type: "button",
                  className:
                    "flex w-full cursor-interaction items-center justify-between gap-4 py-4 text-start focus-visible:outline-ring",
                  disabled: ei,
                  onClick: h,
                  children: A,
                })),
                (E[21] = Z),
                (E[22] = h),
                (E[23] = A),
                (E[24] = es),
                (E[25] = ei),
                (E[26] = k))
              : (k = E[26]),
            E[27] !== U
              ? ((_ = U ? (0, v.ND)(U, !0) : "https://ads.openai.com/#ad-credit"), (E[27] = U), (E[28] = _))
              : (_ = E[28]),
            E[29] === Symbol.for("react.memo_cache_sentinel")
              ? ((S = (0, t.jsx)(o.A, {
                  id: "businessProfiles.claimSuccess.advertisingCredit",
                  defaultMessage: "Get $500 in advertising credit",
                })),
                (M = (0, t.jsx)(o.A, {
                  id: "businessProfiles.claimSuccess.adsSubtitle",
                  defaultMessage: "Start advertising with ChatGPT Ads.",
                })),
                (E[29] = S),
                (E[30] = M))
              : ((S = E[29]), (M = E[30])),
            E[31] !== _
              ? ((P = (0, t.jsx)(b, { href: _, title: S, subtitle: M })), (E[31] = _), (E[32] = P))
              : (P = E[32]),
            E[33] !== R || E[34] !== k || E[35] !== P || E[36] !== m
              ? ((N = (0, t.jsxs)(y.k, {
                  className: "flex flex-col divide-y divide-border rounded-2xl border border-default px-4",
                  order: 1,
                  children: [m, k, P, R],
                })),
                (E[33] = R),
                (E[34] = k),
                (E[35] = P),
                (E[36] = m),
                (E[37] = N))
              : (N = E[37]))
          let et = W ? "mt-auto md:mt-0" : void 0,
            ea = !V
          return (
            E[38] !== z || E[39] !== V
              ? ((C = () => V?.(z ? "agent" : "insights")), (E[38] = z), (E[39] = V), (E[40] = C))
              : (C = E[40]),
            E[41] !== ee || E[42] !== W
              ? ((D = W
                  ? (0, t.jsx)(o.A, {
                      id: "businessProfiles.creation.completed.goToOverview",
                      defaultMessage: "Go to business overview",
                    })
                  : ee),
                (E[41] = ee),
                (E[42] = W),
                (E[43] = D))
              : (D = E[43]),
            E[44] !== ea || E[45] !== C || E[46] !== D
              ? ((I = (0, t.jsx)(d.$, {
                  className: "w-full",
                  color: "primary",
                  size: "formAction",
                  radius: "full",
                  disabled: ea,
                  onClick: C,
                  children: D,
                })),
                (E[44] = ea),
                (E[45] = C),
                (E[46] = D),
                (E[47] = I))
              : (I = E[47]),
            E[48] !== F || E[49] !== et || E[50] !== I
              ? ((T = (0, t.jsxs)(y.k, { order: 2, className: et, children: [F, I] })),
                (E[48] = F),
                (E[49] = et),
                (E[50] = I),
                (E[51] = T))
              : (T = E[51]),
            E[52] !== N || E[53] !== T
              ? ((B = (0, t.jsxs)(t.Fragment, { children: [N, T] })), (E[52] = N), (E[53] = T), (E[54] = B))
              : (B = E[54]),
            B
          )
        },
      },
    )
  },
  Cauy(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("QS9J"),
      l = i("on57"),
      r = i("LQE8"),
      o = i("AApV"),
      c = i("VsZQ"),
      d = i("Uokk"),
      u = i("ygO2"),
      f = i("fUne"),
      m = i("bVeK"),
      h = i("T1PX"),
      p = i("jUt5"),
      g = i("JB4k"),
      x = i("Qsgo"),
      v = i("g2zx"),
      y = i("uAf3"),
      b = i("l4He"),
      w = i("ZEZM")
    function j(e) {
      return e.preventDefault()
    }
    function A(e) {
      return e.preventDefault()
    }
    i.d(
      s,
      {},
      {
        t: function (e) {
          let s,
            i,
            k,
            _,
            S,
            M,
            P,
            N,
            C,
            D,
            I,
            T,
            B,
            E,
            R,
            F,
            V,
            U,
            L,
            O = (0, a.c)(83),
            {
              manager: W,
              stepKey: z,
              title: G,
              description: q,
              leading: Y,
              header: $,
              children: K,
              footer: H,
              onCancel: Q,
              exitLabel: Z,
              cancelButtonRef: J,
              showPreview: X,
              hideEmptyPolicyRows: ee,
              busy: es,
              isDraft: ei,
              personaActive: et,
              pendingVerification: ea,
              showHeading: en,
              outcome: el,
              contentLayout: er,
            } = e,
            eo = void 0 !== es && es,
            ec = void 0 === ei || ei,
            ed = void 0 !== et && et,
            eu = void 0 !== ea && ea,
            ef = void 0 === en || en,
            em = void 0 !== el && el,
            eh = void 0 === er ? "form" : er,
            ep = "complete" === z,
            eg = (0, c.A)(),
            ex = "loading" === z,
            ev = "phone" === z && W?.profile.profile_type === "local_business"
          O[0] !== Z || O[1] !== eg || O[2] !== ex
            ? ((s = Z ?? eg.formatMessage(ex ? b.W.backToChat : b.W.close)),
              (O[0] = Z),
              (O[1] = eg),
              (O[2] = ex),
              (O[3] = s))
            : (s = O[3])
          let ey = s,
            eb =
              "images" === z &&
              "@max-5xl/business-creation:size-11 @max-5xl/business-creation:justify-center @max-5xl/business-creation:rounded-full @max-5xl/business-creation:bg-surface-card/65 @max-5xl/business-creation:p-0 @max-5xl/business-creation:shadow-[0_4px_36px_rgba(0,0,0,0.15)]",
            ew = (void 0 === X || X) && null != W,
            [ej, eA] = (0, o.useState)(!1),
            [ek, e_] = (0, o.useState)(null),
            eS = (0, o.useRef)(null),
            eM = (0, h.I)()
          ;(O[4] !== ek || O[5] !== eM || O[6] !== z
            ? ((i = () => {
                if (null != ek && "loading" !== z && !eM && null != eS.current) return (0, n.E)(eS.current, r.i)
              }),
              (O[4] = ek),
              (O[5] = eM),
              (O[6] = z),
              (O[7] = i))
            : (i = O[7]),
            O[8] !== ek || O[9] !== em || O[10] !== eu || O[11] !== eM || O[12] !== z
              ? ((k = [ek, em, eu, eM, z]),
                (O[8] = ek),
                (O[9] = em),
                (O[10] = eu),
                (O[11] = eM),
                (O[12] = z),
                (O[13] = k))
              : (k = O[13]),
            (0, o.useLayoutEffect)(i, k))
          let eP = (0, o.useRef)(null),
            eN = (0, o.useRef)(null)
          ;(O[14] !== z
            ? ((_ = () => {
                ;("code" !== z && (eP.current ?? eN.current?.querySelector("h1, h2"))?.focus({ preventScroll: !0 }),
                  null != eN.current && (eN.current.scrollTop = 0))
              }),
              (O[14] = z),
              (O[15] = _))
            : (_ = O[15]),
            O[16] !== ek || O[17] !== em || O[18] !== eu || O[19] !== z
              ? ((S = [ek, eu, em, z]), (O[16] = ek), (O[17] = em), (O[18] = eu), (O[19] = z), (O[20] = S))
              : (S = O[20]),
            (0, o.useLayoutEffect)(_, S),
            O[21] !== ek
              ? ((M = () => {
                  let e = ek?.closest('[role="dialog"]')
                  if (e instanceof HTMLElement) return (0, x.$)(e)
                }),
                (P = [ek]),
                (O[21] = ek),
                (O[22] = M),
                (O[23] = P))
              : ((M = O[22]), (P = O[23])),
            (0, o.useLayoutEffect)(M, P),
            O[24] !== ee || O[25] !== ec || O[26] !== W || O[27] !== z
              ? ((N = function (e) {
                  return null == W
                    ? null
                    : (0, t.jsx)(v.G, {
                        manager: W,
                        isDraft: ec,
                        showDetailPlaceholders: ec && "images" !== z,
                        showWebsitePlaceholder: W.requiresWebsite,
                        hideEmptyPolicyRows: ee,
                        hiddenPolicyFields: W.skippedPolicyFields,
                        inDialog: void 0 !== e && e,
                        isCreationPreview: !0,
                      })
                }),
                (O[24] = ee),
                (O[25] = ec),
                (O[26] = W),
                (O[27] = z),
                (O[28] = N))
              : (N = O[28]))
          let eC = N
          if (
            O[29] !== eo ||
            O[30] !== J ||
            O[31] !== K ||
            O[32] !== ep ||
            O[33] !== eh ||
            O[34] !== q ||
            O[35] !== H ||
            O[36] !== $ ||
            O[37] !== eg ||
            O[38] !== ec ||
            O[39] !== ex ||
            O[40] !== Y ||
            O[41] !== ev ||
            O[42] !== eb ||
            O[43] !== ey ||
            O[44] !== Q ||
            O[45] !== em ||
            O[46] !== eu ||
            O[47] !== ed ||
            O[48] !== ej ||
            O[49] !== eC ||
            O[50] !== ef ||
            O[51] !== ew ||
            O[52] !== z ||
            O[53] !== G
          ) {
            let e,
              s = "summary" === eh ? { form: "gap-8", field: "gap-3" } : { form: "gap-6", field: "gap-1.5" }
            O[63] !== ev || O[64] !== ey
              ? ((e = ev ? { description: ey } : { label: ey }), (O[63] = ev), (O[64] = ey), (O[65] = e))
              : (e = O[65])
            let i = e,
              a = em ? "bg-surface" : "bg-surface-card"
            ;((C = y.d),
              (B = !1),
              (E = ed),
              (R = eo),
              (F = Q),
              O[66] !== eo
                ? ((V = {
                    onEscapeKeyDown: (e) => {
                      eo && e.preventDefault()
                    },
                    onOpenAutoFocus: A,
                    onCloseAutoFocus: j,
                  }),
                  (O[66] = eo),
                  (O[67] = V))
                : (V = O[67]),
              (D = e_))
            let n = ep && w.A.confirmationSky
            ;(O[68] !== a || O[69] !== n
              ? ((I = (0, l.A)(
                  "@container/business-creation flex h-full min-h-0 min-w-0 flex-1 overflow-hidden text-default",
                  a,
                  n,
                )),
                (O[68] = a),
                (O[69] = n),
                (O[70] = I))
              : (I = O[70]),
              (T =
                eu || em
                  ? (0, t.jsx)("div", {
                      ref: eN,
                      className: "relative h-full w-full overflow-y-auto text-base",
                      children: (0, t.jsx)(y.Y, {
                        mobileConfirmation: ep,
                        backButtonRef: J,
                        backLabel: eg.formatMessage(b.W.close),
                        onBack: Q,
                        busy: eo,
                        previewLabel: eg.formatMessage(b.W.preview),
                        preview: (0, t.jsx)("div", {
                          className: (0, l.A)("w-full max-w-sm overflow-hidden rounded-3xl", a),
                          children: eC(),
                        }),
                        content: (0, t.jsxs)("div", {
                          className: (0, l.A)(
                            "flex w-full flex-col gap-6",
                            em && null == $ ? "max-w-125" : "max-w-lg",
                            ep && "max-md:min-h-[calc(100dvh-7rem)] max-md:pt-[clamp(1rem,12vh,8rem)]",
                          ),
                          children: [
                            $ ??
                              (0, t.jsxs)(t.Fragment, {
                                children: [
                                  null != Y ? (0, t.jsx)(g.k, { order: 0, children: Y }) : null,
                                  ef &&
                                    (0, t.jsxs)(g.k, {
                                      className: "flex flex-col gap-1.5",
                                      order: 0,
                                      children: [
                                        (0, t.jsx)(f.L3, {
                                          asChild: !0,
                                          children: (0, t.jsx)("h1", {
                                            ref: eP,
                                            tabIndex: -1,
                                            className: "text-heading-app leading-tight font-normal outline-none",
                                            children: G,
                                          }),
                                        }),
                                        q,
                                      ],
                                    }),
                                ],
                              }),
                            K,
                          ],
                        }),
                      }),
                    })
                  : (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsxs)("div", {
                          ref: eN,
                          className: "relative flex min-w-0 flex-1 flex-col overflow-y-auto",
                          children: [
                            (0, t.jsxs)("div", {
                              className: "flex items-center justify-between p-3 sm:absolute sm:inset-x-0 sm:top-0",
                              children: [
                                (0, t.jsx)(u.$, {
                                  ref: J,
                                  type: "button",
                                  disabled: eo,
                                  color: "ghostActive",
                                  size: "dialogGhost",
                                  className: (0, l.A)("gap-x-1 font-normal", eb),
                                  "aria-label": i.label,
                                  "aria-description": i.description,
                                  onClick: Q,
                                  children: (0, t.jsx)(p.M, { variant: "createOrClaim" }),
                                }),
                                ew
                                  ? (0, t.jsx)(f.lG, {
                                      open: ej,
                                      onOpenChange: eA,
                                      triggerContent: (0, t.jsx)(u.$, {
                                        type: "button",
                                        color: "ghostActive",
                                        size: "dialogGhost",
                                        className: (0, l.A)("@5xl/business-creation:hidden", eb),
                                        "aria-label": eg.formatMessage(b.W.preview),
                                        children: (0, t.jsx)(m.Q1h, {}),
                                      }),
                                      showDialogClose: !1,
                                      unstyledContent: !0,
                                      viewportSized: !0,
                                      contentProps: { "aria-describedby": void 0 },
                                      children: (0, t.jsxs)("div", {
                                        className: "flex h-full min-h-0 flex-col bg-surface-card text-default",
                                        children: [
                                          (0, t.jsxs)("div", {
                                            className: "flex items-center gap-3 p-3 select-none",
                                            children: [
                                              (0, t.jsx)(u.$, {
                                                type: "button",
                                                color: "ghostActive",
                                                size: "dialogGhost",
                                                className: "gap-x-1 font-normal",
                                                onClick: () => eA(!1),
                                                children: (0, t.jsx)(p.M, { variant: "createOrClaim" }),
                                              }),
                                              (0, t.jsx)(f.L3, {
                                                className: "text-base font-medium",
                                                children: (0, t.jsx)(d.A, { ...b.W.preview }),
                                              }),
                                            ],
                                          }),
                                          (0, t.jsx)("div", {
                                            className: "min-h-0 flex-1 overflow-y-auto",
                                            children: eC(!0),
                                          }),
                                        ],
                                      }),
                                    })
                                  : null,
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              ref: eS,
                              className: ex
                                ? "mx-auto w-full max-w-3xl px-5 py-8 sm:pt-16"
                                : (0, l.A)(
                                    "mx-auto flex w-full max-w-lg flex-1 flex-col px-6 pt-20 pb-8 sm:my-auto sm:max-w-xl sm:flex-none sm:px-8 sm:py-16",
                                    s.form,
                                    { "max-sm:pt-[42px]": "images" === z, "text-center": !ec },
                                  ),
                              children: [
                                Y,
                                ef &&
                                  (0, t.jsxs)("div", {
                                    className: (0, l.A)(ex ? "sr-only" : "flex flex-col", s.field),
                                    children: [
                                      (0, t.jsx)(f.L3, {
                                        asChild: !0,
                                        children: (0, t.jsx)("h1", {
                                          ref: eP,
                                          tabIndex: -1,
                                          className: (0, l.A)(
                                            "text-heading-lg leading-7 font-normal outline-none sm:text-heading-app sm:leading-8.5",
                                            "images" === z && "max-sm:text-[22px] max-sm:tracking-[-0.26px]",
                                            "category" === z ? "wrap-anywhere" : "type" !== z && "text-balance",
                                          ),
                                          children: G,
                                        }),
                                      }),
                                      q,
                                    ],
                                  }),
                                K,
                              ],
                            }),
                            null != H ? (0, t.jsx)("div", { className: "shrink-0 px-6 pb-6", children: H }) : null,
                          ],
                        }),
                        ew
                          ? (0, t.jsxs)("aside", {
                              className: (0, l.A)(
                                "hidden min-h-0 overflow-y-auto @5xl/business-creation:flex",
                                ec
                                  ? "my-4 me-4 w-105 shrink-0 flex-col rounded-2xl border border-default bg-surface-card shadow-card"
                                  : "w-1/2 shrink-0 items-center justify-center bg-surface-tertiary p-12",
                              ),
                              "aria-label": eg.formatMessage(b.W.preview),
                              children: [
                                (0, t.jsx)("div", {
                                  className: ec
                                    ? void 0
                                    : "w-full max-w-sm overflow-hidden rounded-2xl bg-surface-card",
                                  children: eC(),
                                }),
                                ec
                                  ? (0, t.jsx)("p", {
                                      className:
                                        "mt-auto shrink-0 p-6 text-center text-control-label font-normal text-secondary",
                                      children: (0, t.jsx)(d.A, {
                                        id: "businessProfiles.creation.previewDisclaimer",
                                        defaultMessage:
                                          "This is a preview. What customers see may vary based on what\u2019s most relevant to their conversation.",
                                      }),
                                    })
                                  : null,
                              ],
                            })
                          : null,
                      ],
                    })),
              (O[29] = eo),
              (O[30] = J),
              (O[31] = K),
              (O[32] = ep),
              (O[33] = eh),
              (O[34] = q),
              (O[35] = H),
              (O[36] = $),
              (O[37] = eg),
              (O[38] = ec),
              (O[39] = ex),
              (O[40] = Y),
              (O[41] = ev),
              (O[42] = eb),
              (O[43] = ey),
              (O[44] = Q),
              (O[45] = em),
              (O[46] = eu),
              (O[47] = ed),
              (O[48] = ej),
              (O[49] = eC),
              (O[50] = ef),
              (O[51] = ew),
              (O[52] = z),
              (O[53] = G),
              (O[54] = C),
              (O[55] = D),
              (O[56] = I),
              (O[57] = T),
              (O[58] = B),
              (O[59] = E),
              (O[60] = R),
              (O[61] = F),
              (O[62] = V))
          } else
            ((C = O[54]),
              (D = O[55]),
              (I = O[56]),
              (T = O[57]),
              (B = O[58]),
              (E = O[59]),
              (R = O[60]),
              (F = O[61]),
              (V = O[62]))
          return (
            O[71] !== D || O[72] !== I || O[73] !== T
              ? ((U = (0, t.jsx)("main", { ref: D, className: I, children: T })),
                (O[71] = D),
                (O[72] = I),
                (O[73] = T),
                (O[74] = U))
              : (U = O[74]),
            O[75] !== C || O[76] !== B || O[77] !== E || O[78] !== R || O[79] !== F || O[80] !== V || O[81] !== U
              ? ((L = (0, t.jsx)(C, {
                  modal: B,
                  personaActive: E,
                  closeDisabled: R,
                  onClose: F,
                  contentProps: V,
                  children: U,
                })),
                (O[75] = C),
                (O[76] = B),
                (O[77] = E),
                (O[78] = R),
                (O[79] = F),
                (O[80] = V),
                (O[81] = U),
                (O[82] = L))
              : (L = O[82]),
            L
          )
        },
      },
    )
  },
  LhV4(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("wBBm"),
      l = i("fo2r"),
      r = i("AApV"),
      o = i("VsZQ"),
      c = i("Uokk"),
      d = i("g2p6"),
      u = i("NXhR"),
      f = i("SGsN"),
      m = i("OWtl"),
      h = i("U7TT")
    function p(e) {
      let s,
        i,
        n,
        l,
        o = (0, a.c)(11),
        { checked: d, disabled: f, onCheckedChange: m } = e,
        h = (0, r.useId)()
      return (
        o[0] !== d || o[1] !== f || o[2] !== h || o[3] !== m
          ? ((s = (0, t.jsx)(u.S, {
              id: h,
              variant: "choice",
              size: "sm",
              checked: d,
              disabled: f,
              onCheckedChange: m,
            })),
            (o[0] = d),
            (o[1] = f),
            (o[2] = h),
            (o[3] = m),
            (o[4] = s))
          : (s = o[4]),
        o[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, t.jsx)(c.A, {
              id: "businessProfiles.claimSuccess.marketingEmailChoice",
              defaultMessage: "Email me updates and offers about OpenAI\u2019s business tools and advertising.",
            })),
            (o[5] = i))
          : (i = o[5]),
        o[6] !== h ? ((n = (0, t.jsx)("label", { htmlFor: h, children: i })), (o[6] = h), (o[7] = n)) : (n = o[7]),
        o[8] !== s || o[9] !== n
          ? ((l = (0, t.jsxs)("div", {
              className: "mb-6 flex items-center gap-3 text-sm text-secondary",
              children: [s, n],
            })),
            (o[8] = s),
            (o[9] = n),
            (o[10] = l))
          : (l = o[10]),
        l
      )
    }
    i.d(
      s,
      {},
      {
        O: function () {
          let e,
            s,
            i,
            r,
            c,
            u = (0, a.c)(15),
            g = (0, l.gh)(m.u),
            x = (0, l.Ul)(d.Sk),
            { data: v } = (0, l.Ul)(d.s6),
            y = (0, o.A)()
          ;(u[0] !== g
            ? ((e = (e) => {
                let { accountId: s, checked: i } = e
                return (0, h.H)(g, s, "business_profile_marketing_email_opt_in", i)
              }),
              (u[0] = g),
              (u[1] = e))
            : (e = u[1]),
            u[2] !== y || u[3] !== g
              ? ((s = () =>
                  g
                    .get(f.Id)
                    .danger(
                      y.formatMessage({
                        id: "businessProfiles.marketingEmail.saveError",
                        defaultMessage: "Couldn\u2019t save your email preference. Please try again.",
                      }),
                      { errorAnalytics: { toastId: "businessProfiles.marketingEmail.saveError" } },
                    )),
                (u[2] = y),
                (u[3] = g),
                (u[4] = s))
              : (s = u[4]),
            u[5] !== e || u[6] !== s
              ? ((i = { mutationFn: e, onError: s }), (u[5] = e), (u[6] = s), (u[7] = i))
              : (i = u[7]))
          let b = (0, n.n)(i)
          if (null == x || !v) return null
          let w = !0 === v.businessProfileMarketingEmailOptIn
          return (
            u[8] !== x || u[9] !== b
              ? ((r = (e) => b.mutate({ accountId: x, checked: e })), (u[8] = x), (u[9] = b), (u[10] = r))
              : (r = u[10]),
            u[11] !== b.isPending || u[12] !== w || u[13] !== r
              ? ((c = (0, t.jsx)(p, { checked: w, disabled: b.isPending, onCheckedChange: r })),
                (u[11] = b.isPending),
                (u[12] = w),
                (u[13] = r),
                (u[14] = c))
              : (c = u[14]),
            c
          )
        },
        m: p,
      },
    )
  },
  Sr1T(e, s, i) {
    var t = i("meUz"),
      a = i("Ot7V"),
      n = i("XcNx"),
      l = i("ReGc")
    i.d(
      s,
      {},
      {
        $: async function (e, s, i) {
          if ((0, n.x)({ browser: !0 })) return void (await s(i))
          let r = (0, n.x)({ electron: !0 })
            ? await e.query.fetch(l.a).then(
                (e) => e.chatGptDesktopAuthOrigin ?? t.WaA,
                () => t.WaA,
              )
            : t.WaA
          ;(0, a.E0)({ href: new URL(i, r).href, initiator: "open_in_browser_bridge", openAsWebsite: !0 })
        },
      },
    )
  },
  LEwB(e, s, i) {
    i.d(s, { K: () => w, H: () => b })
    var t = i("alUj"),
      a = i("niyd")
    let n = (0, i("xvF4").a)({
      name: "arrow-up-right-md-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 4.964355, y: 5.791504, width: 9.251221, height: 9.246582 },
        visualBounds: { x: 4.964355, y: 5.791504, width: 9.251221, height: 9.246582 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.964355, y: 5.791504, width: 9.251221, height: 9.246582 },
        center: { x: 9.589966, y: 10.414795 },
        insets: { top: 5.791504, right: 5.784424, bottom: 4.961914, left: 4.964355 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.589966, y: 10.414795 },
          foreground: { x: 9.589966, y: 10.414795 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.34375 5.79688c0.03125 0 0.0625 0.01562 0.09375 0.01562 0.1875 0.03125 0.35938 0.10938 0.5 0.25 0.125 0.125 0.20313 0.26563 0.23438 0.42188 0.01562 0.0625 0.03125 0.125 0.03125 0.1875l0.01562 0.09375v5.79687c0 0.48438-0.39062 0.875-0.875 0.875-0.48437 0-0.875-0.39062-0.875-0.875v-3.78125l-6.01562 6c-0.34375 0.34375-0.89063 0.34375-1.23438 0-0.34375-0.34375-0.34375-0.89062 0-1.23437l6-6h-3.76562c-0.48438 0-0.875-0.39063-0.875-0.875 0-0.48438 0.39062-0.875 0.875-0.875l5.78125 0 0.10937 0z" fill="currentColor"/>',
      ],
    })
    var l = i("AApV"),
      r = i("H5Qk"),
      o = i("Uokk"),
      c = i("ny3N"),
      d = i("h6fL"),
      u = i("Kwur"),
      f = i("fUne"),
      m = i("HOLv"),
      h = i("eShZ"),
      p = i("ty20"),
      g = i("AE0M"),
      x = i.p + "assets/404893f8eae1.svg"
    let v = "/chat/frontend/v1/business-profiles/cloudflare",
      y = (0, r.YK)({
        error: {
          id: "businessProfiles.cloudflare.retry",
          defaultMessage: "Cloudflare setup didn\u2019t finish. Try again or add the TXT record manually.",
        },
        checkAccount: {
          id: "businessProfiles.cloudflare.checkAccount",
          defaultMessage:
            "This domain uses Cloudflare DNS. Sign in to the Cloudflare account that manages it and grant access to the domain.",
        },
        manualDns: {
          id: "businessProfiles.cloudflare.manualDns",
          defaultMessage:
            "Go back and choose \u201CAdd a DNS record\u201D, then add the TXT record at your primary DNS provider.",
        },
        zoneUnknown: {
          id: "businessProfiles.cloudflare.zoneUnknown",
          defaultMessage:
            "Cloudflare couldn\u2019t find this domain. Check which account manages its DNS, or go back and choose \u201CAdd a DNS record\u201D.",
        },
      })
    function b() {
      let e,
        s = (0, a.c)(1)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(o.A, {
              id: "businessProfiles.website.providers.verify",
              defaultMessage: "Verify website",
            })),
            (s[0] = e))
          : (e = s[0]),
        e
      )
    }
    function w(e) {
      let s,
        i,
        n,
        l,
        r,
        c,
        u,
        m,
        h,
        p,
        x = (0, a.c)(30),
        {
          resolveTarget: v,
          disabled: y,
          actions: b,
          feedback: w,
          headingRef: A,
          scopeKey: k,
          currentChallengeId: _,
          dialogTitle: S,
        } = e,
        M = void 0 !== S && S,
        { accountId: P, userId: N } = (0, d.As)(),
        C = M ? "h1" : "h2"
      ;(x[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, t.jsx)(o.A, {
            id: "businessProfiles.website.providers.title",
            defaultMessage: "Connect with domain provider",
          })),
          (x[0] = s))
        : (s = x[0]),
        x[1] !== C || x[2] !== A
          ? ((i = (0, t.jsx)(C, {
              ref: A,
              tabIndex: -1,
              className: "text-heading-lg font-normal outline-none lg:text-heading-app",
              children: s,
            })),
            (x[1] = C),
            (x[2] = A),
            (x[3] = i))
          : (i = x[3]))
      let D = i
      return (
        x[4] !== M || x[5] !== D
          ? ((n = M ? (0, t.jsx)(f.L3, { asChild: !0, children: D }) : D), (x[4] = M), (x[5] = D), (x[6] = n))
          : (n = x[6]),
        x[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, t.jsxs)("ol", {
              className: "list-outside list-decimal space-y-2 ps-5 text-sm leading-5 text-secondary",
              children: [
                (0, t.jsx)("li", {
                  children: (0, t.jsx)(o.A, {
                    id: "businessProfiles.website.providers.approve",
                    defaultMessage: "Sign in to your domain provider to approve website verification.",
                  }),
                }),
                (0, t.jsx)("li", {
                  children: (0, t.jsx)(o.A, {
                    id: "businessProfiles.website.providers.confirm",
                    defaultMessage: "Select Verify website to confirm approval worked.",
                  }),
                }),
              ],
            })),
            (x[7] = l))
          : (l = x[7]),
        x[8] !== P || x[9] !== k || x[10] !== N
          ? ((r = JSON.stringify([k, P, N])), (x[8] = P), (x[9] = k), (x[10] = N), (x[11] = r))
          : (r = x[11]),
        x[12] !== P || x[13] !== N
          ? ((c = P && N ? { accountId: P, userId: N } : void 0), (x[12] = P), (x[13] = N), (x[14] = c))
          : (c = x[14]),
        x[15] !== y ? ((u = y || !(0, g.w)()), (x[15] = y), (x[16] = u)) : (u = x[16]),
        x[17] !== _ || x[18] !== v || x[19] !== r || x[20] !== c || x[21] !== u
          ? ((m = (0, t.jsx)(j, { currentChallengeId: _, identity: c, disabled: u, resolveTarget: v }, r)),
            (x[17] = _),
            (x[18] = v),
            (x[19] = r),
            (x[20] = c),
            (x[21] = u),
            (x[22] = m))
          : (m = x[22]),
        x[23] !== b
          ? ((h = (0, t.jsx)("div", { className: "flex flex-wrap items-center gap-2", children: b })),
            (x[23] = b),
            (x[24] = h))
          : (h = x[24]),
        x[25] !== w || x[26] !== h || x[27] !== n || x[28] !== m
          ? ((p = (0, t.jsxs)("div", {
              className: "mx-auto flex w-full max-w-125 flex-col gap-6",
              children: [n, l, m, w, h],
            })),
            (x[25] = w),
            (x[26] = h),
            (x[27] = n),
            (x[28] = m),
            (x[29] = p))
          : (p = x[29]),
        p
      )
    }
    function j(e) {
      let s,
        i,
        r,
        d,
        f,
        g,
        b,
        w,
        j = (0, a.c)(22),
        { identity: A, disabled: k, resolveTarget: _, currentChallengeId: S } = e,
        [M, P] = (0, l.useState)("idle"),
        [N, C] = (0, l.useState)(),
        D = (0, l.useRef)(null)
      ;(j[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = () => () => {
            ;(D.current?.abort(), (D.current = null))
          }),
          (i = []),
          (j[0] = s),
          (j[1] = i))
        : ((s = j[0]), (i = j[1])),
        (0, l.useEffect)(s, i),
        j[2] !== k || j[3] !== A || j[4] !== _
          ? ((r = async function () {
              let e
              if (D.current || !A || k) return
              let s = (0, c.pU)("popup")
              if (!s) return void P("error")
              s.opener = null
              let i = new AbortController()
              ;((D.current = i), P("waiting"), i.signal.addEventListener("abort", () => s.close(), { once: !0 }))
              let t = "error"
              try {
                let a = await _()
                ;(i.signal.throwIfAborted(),
                  a &&
                    ((e = a.challenge_id),
                    await (async function (e, { accountId: s, userId: i }, t, a) {
                      let n,
                        l = {
                          additionalHeaders: { "ChatGPT-Account-ID": s, "x-openai-use-sheep": "1" },
                          expectedIdentity: { accountId: s, userId: i },
                          signal: a.signal,
                        },
                        r = window.setTimeout(() => a.abort(), 6e5)
                      try {
                        let s = await u.Request.safeRequest("post", v, {
                            ...l,
                            requestBody: { ...e, action: "start" },
                          }),
                          i = new URL(s.authorization_url ?? ""),
                          r = s.state
                        if (
                          !r ||
                          "https://dash.cloudflare.com" !== i.origin ||
                          "/oauth2/auth" !== i.pathname ||
                          i.searchParams.get("redirect_uri") !==
                            window.location.origin + "/oauth/cloudflare/callback" ||
                          i.searchParams.get("state") !== r
                        )
                          throw Error("Invalid Cloudflare authorization response")
                        let o = new BroadcastChannel("business-profile-cloudflare:" + r)
                        n = o
                        let c = await new Promise((e, s) => {
                          ;(a.signal.throwIfAborted(),
                            a.signal.addEventListener("abort", () => s(Error()), { once: !0 }),
                            (o.onmessage = (i) => {
                              let t = i.data
                              "object" == typeof t &&
                              null != t &&
                              "code" in t &&
                              "string" == typeof t.code &&
                              t.code.length > 0 &&
                              t.code.length <= 4096
                                ? e(t.code)
                                : s(Error("Cloudflare authorization did not return a code"))
                            }),
                            t.location.replace(i.href))
                        })
                        await u.Request.safeRequest("post", v, {
                          ...l,
                          requestBody: { ...e, action: "publish", state: r, code: c },
                        })
                      } finally {
                        ;(n?.close(), window.clearTimeout(r))
                      }
                    })(a, A, s, i),
                    (t = "added")))
              } catch (e) {
                t = (function (e) {
                  if (!h.FetchError.hasStatus(e, 409)) return "error"
                  switch (e.errorCode) {
                    case "business_profile_cloudflare_check_account":
                      return "checkAccount"
                    case "business_profile_cloudflare_manual_dns":
                      return "manualDns"
                    case "business_profile_cloudflare_zone_unknown":
                      return "zoneUnknown"
                    default:
                      return "error"
                  }
                })(e)
              }
              ;(s.close(), D.current === i && ((D.current = null), C(e), P(i.signal.aborted ? "error" : t)))
            }),
            (j[2] = k),
            (j[3] = A),
            (j[4] = _),
            (j[5] = r))
          : (r = j[5]))
      let I = r
      return (
        j[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, t.jsx)("img", { src: x, alt: "", className: "h-[25px] w-6 shrink-0" })), (j[6] = d))
          : (d = j[6]),
        j[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, t.jsx)("span", {
              className: "flex-1 text-base",
              translate: "no",
              children: (0, t.jsx)(o.A, {
                id: "businessProfiles.website.providers.cloudflare",
                defaultMessage: "Cloudflare",
              }),
            })),
            (j[7] = f))
          : (f = j[7]),
        j[8] !== N || j[9] !== I || j[10] !== S || j[11] !== k || j[12] !== A || j[13] !== M
          ? ((g = (0, t.jsxs)("div", {
              className: "flex w-full items-center gap-2 rounded-2xl border border-default px-4 py-4",
              children: [
                d,
                f,
                "added" === M && N === S
                  ? (0, t.jsx)("span", {
                      role: "status",
                      className: "text-sm text-secondary",
                      children: (0, t.jsx)(o.A, {
                        id: "businessProfiles.website.providers.added",
                        defaultMessage: "Record added",
                      }),
                    })
                  : (0, t.jsxs)(p.d, {
                      type: "button",
                      color: "outlineGhost",
                      radius: "full",
                      disabled: !A || k || "waiting" === M,
                      onClick: () => void I(),
                      children: [
                        (0, t.jsx)(o.A, { id: "businessProfiles.website.providers.signIn", defaultMessage: "Sign in" }),
                        (0, t.jsx)(m.I, { asset: n, "aria-hidden": "true" }),
                      ],
                    }),
              ],
            })),
            (j[8] = N),
            (j[9] = I),
            (j[10] = S),
            (j[11] = k),
            (j[12] = A),
            (j[13] = M),
            (j[14] = g))
          : (g = j[14]),
        j[15] !== N || j[16] !== S || j[17] !== M
          ? ((b =
              "idle" !== M &&
              "waiting" !== M &&
              "added" !== M &&
              ("error" === M || N === S) &&
              (0, t.jsx)("p", { role: "status", children: (0, t.jsx)(o.A, { ...y[M] }) })),
            (j[15] = N),
            (j[16] = S),
            (j[17] = M),
            (j[18] = b))
          : (b = j[18]),
        j[19] !== g || j[20] !== b
          ? ((w = (0, t.jsxs)("div", { className: "flex flex-col items-start gap-2", children: [g, b] })),
            (j[19] = g),
            (j[20] = b),
            (j[21] = w))
          : (w = j[21]),
        w
      )
    }
  },
  z2PK(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("IVLR"),
      l = i("v7Fs"),
      r = i("AApV"),
      o = i("Uokk"),
      c = i("fUne"),
      d = i("LEwB"),
      u = i("B5UP"),
      f = i("nhlW")
    function m(e) {
      let s,
        i,
        n,
        l,
        r = (0, a.c)(15),
        { recordType: c, recordName: d, recordValue: f, pending: m, expired: h, checked: p } = e,
        g = void 0 === c ? "TXT" : c
      return (
        r[0] !== m || r[1] !== d || r[2] !== g || r[3] !== f
          ? ((s = m && d && f && (0, t.jsx)(u.m, { recordType: g, recordName: d, recordValue: f })),
            (r[0] = m),
            (r[1] = d),
            (r[2] = g),
            (r[3] = f),
            (r[4] = s))
          : (s = r[4]),
        r[5] !== h
          ? ((i =
              h &&
              (0, t.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, t.jsx)(o.A, {
                  id: "businessProfiles.verification.dns.expired",
                  defaultMessage:
                    "This record has expired. Get a new record and replace the previous value in your DNS settings.",
                }),
              })),
            (r[5] = h),
            (r[6] = i))
          : (i = r[6]),
        r[7] !== p || r[8] !== h || r[9] !== m
          ? ((n =
              !h &&
              p &&
              m &&
              (0, t.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, t.jsx)(o.A, {
                  id: "businessProfiles.verification.dns.notFound",
                  defaultMessage:
                    "We haven\u2019t verified the record yet. Check the name and value, then try again after your DNS changes appear.",
                }),
              })),
            (r[7] = p),
            (r[8] = h),
            (r[9] = m),
            (r[10] = n))
          : (n = r[10]),
        r[11] !== s || r[12] !== i || r[13] !== n
          ? ((l = (0, t.jsxs)(t.Fragment, { children: [s, i, n] })), (r[11] = s), (r[12] = i), (r[13] = n), (r[14] = l))
          : (l = r[14]),
        l
      )
    }
    function h(e) {
      let s,
        i = (0, a.c)(2)
      return (
        i[0] !== e
          ? ((s = (0, t.jsx)(f.C, { ...e, size: "formAction", radius: "full" })), (i[0] = e), (i[1] = s))
          : (s = i[1]),
        s
      )
    }
    function p(e) {
      let s,
        i,
        c,
        d,
        u,
        f,
        m,
        p,
        g,
        x,
        v,
        y,
        b = (0, a.c)(26)
      b[0] !== e
        ? (({ checkAvailableAt: i, disabled: d, children: c, onClick: u, ...s } = e),
          (b[0] = e),
          (b[1] = s),
          (b[2] = i),
          (b[3] = c),
          (b[4] = d),
          (b[5] = u))
        : ((s = b[1]), (i = b[2]), (c = b[3]), (d = b[4]), (u = b[5]))
      let [w, j] = (0, r.useState)(null)
      b[6] !== i || b[7] !== w
        ? ((f = null != i && w?.deadline === i ? w.cooldown : (0, n.P$)(i, 0 / 0)), (b[6] = i), (b[7] = w), (b[8] = f))
        : (f = b[8])
      let A = f
      ;(b[9] !== i
        ? ((m = () => {
            if (null != i) return (0, l.x)(i, (e) => j({ deadline: i, cooldown: e }))
          }),
          (p = [i]),
          (b[9] = i),
          (b[10] = m),
          (b[11] = p))
        : ((m = b[10]), (p = b[11])),
        (0, r.useEffect)(m, p),
        b[12] !== c
          ? ((g =
              r.Children.toArray(c).length > 0
                ? c
                : (0, t.jsx)(o.A, { id: "businessProfiles.verification.dns.check", defaultMessage: "Verify domain" })),
            (b[12] = c),
            (b[13] = g))
          : (g = b[13]))
      let k = g,
        _ = d || !A.available
      return (
        b[14] !== i || b[15] !== d || b[16] !== u
          ? ((x = (e) => {
              d || !(0, n.P$)(i, Date.now()).available ? e.preventDefault() : u?.(e)
            }),
            (b[14] = i),
            (b[15] = d),
            (b[16] = u),
            (b[17] = x))
          : (x = b[17]),
        b[18] !== A.seconds || b[19] !== k
          ? ((v =
              A.seconds > 0
                ? (0, t.jsx)(o.A, {
                    id: "businessProfiles.verification.dns.checkCooldown",
                    defaultMessage: "Check again in {seconds, plural, one {# second} other {# seconds}}",
                    values: { seconds: A.seconds },
                  })
                : k),
            (b[18] = A.seconds),
            (b[19] = k),
            (b[20] = v))
          : (v = b[20]),
        b[21] !== s || b[22] !== _ || b[23] !== x || b[24] !== v
          ? ((y = (0, t.jsx)(h, { ...s, disabled: _, onClick: x, children: v })),
            (b[21] = s),
            (b[22] = _),
            (b[23] = x),
            (b[24] = v),
            (b[25] = y))
          : (y = b[25]),
        y
      )
    }
    i.d(
      s,
      {},
      {
        B: function (e) {
          let s,
            i,
            n,
            l,
            u = (0, a.c)(34),
            {
              challenge: f,
              domain: h,
              headingRef: g,
              provider: x,
              beforeRecord: v,
              afterRecord: y,
              secondaryAction: b,
              busy: w,
              disabled: j,
              fallbackCooldownMs: A,
              lastCheck: k,
              onChecked: _,
              onCheck: S,
              onStart: M,
              onFinish: P,
              errorMessage: N,
            } = e,
            {
              id: C,
              exhausted: D,
              pending: I,
              expiration: T,
              expired: B,
              finish: E,
              needsRecord: R,
            } = (function (e) {
              let { challenge_id: s = null, status: i, expires_at: t } = e ?? {},
                a = "pending" === i && null != e && "checks_exhausted" in e && !0 === e.checks_exhausted,
                n = Date.parse(t ?? ""),
                l = "expired" === i
              return {
                id: s,
                exhausted: a,
                pending: "pending" === i && !a,
                expiration: n,
                expired: l,
                finish: "passed" === i,
                needsRecord: null == i || "not_started" === i || l || a,
              }
            })(f),
            F = f?.test_override,
            V = I && h && !F,
            U = E ? P : S,
            L = R ? M : U,
            [O, W] = (0, r.useState)(),
            [z, G] = (0, r.useState)(!1),
            q = (0, r.useRef)(!1),
            Y = k?.id === C ? k : void 0,
            $ = I ? (f?.check_available_at ?? Y?.fallbackDeadline) : void 0,
            K = O === C,
            H = w || j,
            Q = async function () {
              if (!H && !q.current && L) {
                ;((q.current = !0), G(!0), W(void 0))
                try {
                  let e = await L()
                  if (e && (e.skipped || (I && e.pendingChallengeId === C))) {
                    let s = null == A ? void 0 : new Date(Date.now() + A).toISOString()
                    _({
                      id: e.pendingChallengeId,
                      checked: !e.skipped || (k?.id === e.pendingChallengeId && k.checked),
                      fallbackDeadline: s,
                    })
                  }
                } catch {
                  W(C)
                }
                ;((q.current = !1), G(!1))
              }
            }
          if (x && !E) {
            let e, s, i, a, n
            u[0] !== N || u[1] !== K
              ? ((e =
                  K &&
                  (0, t.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children:
                      N ??
                      (0, t.jsx)(o.A, {
                        id: "chatgpt.localBusiness.claim.error.request",
                        defaultMessage: "Something went wrong. Please try again.",
                      }),
                  })),
                (u[0] = N),
                (u[1] = K),
                (u[2] = e))
              : (e = u[2])
            let l = !I || H || !S
            return (
              u[3] !== Q ? ((s = () => void Q()), (u[3] = Q), (u[4] = s)) : (s = u[4]),
              u[5] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, t.jsx)(d.H, {})), (u[5] = i)) : (i = u[5]),
              u[6] !== $ || u[7] !== l || u[8] !== s || u[9] !== z
                ? ((a = (0, t.jsx)(p, {
                    type: "button",
                    color: "primary",
                    disabled: l,
                    pending: z,
                    checkAvailableAt: $,
                    onClick: s,
                    children: i,
                  })),
                  (u[6] = $),
                  (u[7] = l),
                  (u[8] = s),
                  (u[9] = z),
                  (u[10] = a))
                : (a = u[10]),
              u[11] !== b || u[12] !== a
                ? ((n = (0, t.jsxs)(t.Fragment, { children: [b, a] })), (u[11] = b), (u[12] = a), (u[13] = n))
                : (n = u[13]),
              (0, t.jsx)(d.K, {
                ...x,
                dialogTitle: !0,
                currentChallengeId: I ? C : null,
                headingRef: g,
                disabled: H,
                feedback: (0, t.jsxs)(t.Fragment, {
                  children: [
                    v,
                    y,
                    e,
                    !K &&
                      I &&
                      Y?.checked &&
                      (0, t.jsx)("p", {
                        role: "status",
                        className: "text-sm text-secondary",
                        children: (0, t.jsx)(o.A, {
                          id: "businessProfiles.website.providers.notFound",
                          defaultMessage:
                            "We haven\u2019t found the verification record yet. Give it a moment and try again.",
                        }),
                      }),
                  ],
                }),
                actions: n,
              })
            )
          }
          let Z = I || B,
            J = V
              ? (0, t.jsx)(o.A, {
                  id: "businessProfiles.verification.dns.controlTitle",
                  defaultMessage: "Verify that you control {domain}",
                  values: { domain: (0, t.jsx)("bdi", { className: "wrap-anywhere", children: h }, "domain") },
                })
              : (0, t.jsx)(o.A, {
                  id: "chatgpt.localBusiness.claim.dns.title",
                  defaultMessage: "Verify your website domain",
                })
          return (
            u[14] !== g || u[15] !== J
              ? ((s = (0, t.jsx)(c.L3, {
                  asChild: !0,
                  children: (0, t.jsx)("h1", {
                    ref: g,
                    tabIndex: -1,
                    className: "text-heading-lg leading-7 font-normal outline-none lg:text-heading-app lg:leading-8.5",
                    children: J,
                  }),
                })),
                (u[14] = g),
                (u[15] = J),
                (u[16] = s))
              : (s = u[16]),
            u[17] !== N || u[18] !== K || u[19] !== I
              ? ((i =
                  K &&
                  (0, t.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children:
                      N ??
                      (I
                        ? (0, t.jsx)(o.A, {
                            id: "businessProfiles.creation.website.checkUnavailable",
                            defaultMessage:
                              "We couldn\u2019t check your DNS record. Keep the record shown above and try again.",
                          })
                        : (0, t.jsx)(o.A, {
                            id: "chatgpt.localBusiness.claim.error.request",
                            defaultMessage: "Something went wrong. Please try again.",
                          })),
                  })),
                (u[17] = N),
                (u[18] = K),
                (u[19] = I),
                (u[20] = i))
              : (i = u[20]),
            u[21] !== L ||
            u[22] !== H ||
            u[23] !== $ ||
            u[24] !== E ||
            u[25] !== R ||
            u[26] !== P ||
            u[27] !== I ||
            u[28] !== Q ||
            u[29] !== z
              ? ((n =
                  (I || R || (E && P)) &&
                  (0, t.jsxs)(p, {
                    type: "button",
                    color: "primary",
                    disabled: H || !L,
                    pending: z,
                    checkAvailableAt: $,
                    onClick: () => void Q(),
                    children: [
                      E &&
                        (0, t.jsx)(o.A, {
                          id: "chatgpt.localBusiness.claim.dns.finish",
                          defaultMessage: "Finish verification",
                        }),
                      !I &&
                        !E &&
                        (0, t.jsx)(o.A, {
                          id: "chatgpt.localBusiness.claim.dns.new_record",
                          defaultMessage: "Get a new record",
                        }),
                    ],
                  })),
                (u[21] = L),
                (u[22] = H),
                (u[23] = $),
                (u[24] = E),
                (u[25] = R),
                (u[26] = P),
                (u[27] = I),
                (u[28] = Q),
                (u[29] = z),
                (u[30] = n))
              : (n = u[30]),
            u[31] !== b || u[32] !== n
              ? ((l = (0, t.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [b, n] })),
                (u[31] = b),
                (u[32] = n),
                (u[33] = l))
              : (l = u[33]),
            (0, t.jsxs)("div", {
              className: "mx-auto flex w-full max-w-lg flex-col gap-6",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex flex-col gap-1.5",
                  children: [
                    s,
                    V &&
                      (0, t.jsx)("p", {
                        className: "text-sm leading-5 text-secondary",
                        children: (0, t.jsx)(o.A, {
                          id: "businessProfiles.verification.dns.recordInstructions",
                          defaultMessage:
                            "Add this TXT record to the DNS settings for {domain} through your domain provider. Changes may take time to appear.",
                          values: { domain: (0, t.jsx)("bdi", { className: "wrap-anywhere", children: h }) },
                        }),
                      }),
                  ],
                }),
                D &&
                  (0, t.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, t.jsx)(o.A, {
                      id: "businessProfiles.verification.dns.checksExhausted",
                      defaultMessage:
                        "This record reached the verification limit. Get a new record and replace the previous value in your DNS settings.",
                    }),
                  }),
                v,
                F &&
                  Z &&
                  (0, t.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, t.jsx)(o.A, {
                      id: "chatgpt.localBusiness.claim.dns.test_instructions",
                      defaultMessage:
                        "Check the TXT record shown below for {domain}. If you chose your own domain, publish the new record first. Existing-record tests need no DNS changes.",
                      values: { domain: h },
                    }),
                  }),
                f &&
                  Z &&
                  (0, t.jsx)(m, {
                    recordType: "record_type" in f ? f.record_type : void 0,
                    recordName: f.record_name,
                    recordValue: f.record_value,
                    pending: I,
                    expired: B,
                    checked: !K && !z && Y?.checked === !0,
                  }),
                I &&
                  Number.isFinite(T) &&
                  (0, t.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, t.jsx)(o.A, {
                      id: "businessProfiles.verification.dns.recordExpiration",
                      defaultMessage: "Record expires {expiration, date, medium} at {expiration, time, short}",
                      values: { expiration: T },
                    }),
                  }),
                i,
                y,
                l,
              ],
            })
          )
        },
        U: h,
      },
    )
  },
  B5UP(e, s, i) {
    i.d(s, { m: () => y })
    var t = i("alUj"),
      a = i("niyd"),
      n = i("VsZQ"),
      l = i("Uokk"),
      r = i("RZi8"),
      o = i("ZEx5"),
      c = i("JyQW"),
      d = i("AApV"),
      u = i("uuN8"),
      f = i("bVeK"),
      m = i("nzx4"),
      h = i("AWNZ"),
      p = i("sMz9"),
      g = i("ty20")
    function x(e) {
      let s,
        i,
        l,
        r,
        o,
        x,
        y,
        b,
        w,
        j = (0, a.c)(23),
        { label: A, value: k, help: _, copyLabel: S } = e,
        M = (0, n.A)(),
        P = (0, d.useId)()
      j[0] !== _ || j[1] !== P || j[2] !== A
        ? ((s =
            null == _
              ? A
              : (0, t.jsxs)("span", {
                  className: "flex items-center gap-1",
                  children: [
                    A,
                    (0, t.jsxs)(m.AM, {
                      children: [
                        (0, t.jsx)(m.Wv, {
                          asChild: !0,
                          children: (0, t.jsx)(c.m, {
                            content: (0, t.jsx)("div", {
                              className: "text-start text-sm leading-5 font-normal",
                              children: _.content,
                            }),
                            children: (0, t.jsx)(g.d, {
                              "aria-label": _.label,
                              color: "ghostTertiary",
                              size: "inline",
                              children: (0, t.jsx)(f.ehD, {}),
                            }),
                          }),
                        }),
                        (0, t.jsx)(m.hl, {
                          "aria-label": _.label,
                          "aria-describedby": P,
                          size: "large",
                          variant: "menu",
                          children: (0, t.jsx)("div", { id: P, className: "text-sm select-text", children: _.content }),
                        }),
                      ],
                    }),
                  ],
                })),
          (j[0] = _),
          (j[1] = P),
          (j[2] = A),
          (j[3] = s))
        : (s = j[3])
      let N = s
      return (
        j[4] !== N
          ? ((i = (0, t.jsx)("dt", { className: "text-xs leading-4 text-secondary", children: N })),
            (j[4] = N),
            (j[5] = i))
          : (i = j[5]),
        j[6] !== k
          ? ((l = (0, t.jsx)("dd", {
              className: "text-base leading-6.5 break-all text-default select-text",
              children: k,
            })),
            (j[6] = k),
            (j[7] = l))
          : (l = j[7]),
        j[8] !== i || j[9] !== l
          ? ((r = (0, t.jsxs)("dl", { children: [i, l] })), (j[8] = i), (j[9] = l), (j[10] = r))
          : (r = j[10]),
        j[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = { copy: (0, t.jsx)(f.Gn, {}), copied: (0, t.jsx)(f.jFs, {}) }), (j[11] = o))
          : (o = j[11]),
        j[12] !== S || j[13] !== M
          ? ((x =
              S ??
              M.formatMessage({
                id: "businessProfiles.verification.copyDns",
                defaultMessage: "Copy DNS record detail",
              })),
            (j[12] = S),
            (j[13] = M),
            (j[14] = x))
          : (x = j[14]),
        j[15] !== k ? ((y = (e) => (0, p.lW)(k, e)), (j[15] = k), (j[16] = y)) : (y = j[16]),
        j[17] !== x || j[18] !== y
          ? ((b = (0, t.jsx)(u.i, {
              renderButton: v,
              iconOnly: !0,
              variant: "codeBlock",
              icons: o,
              ariaLabel: x,
              onCopy: y,
            })),
            (j[17] = x),
            (j[18] = y),
            (j[19] = b))
          : (b = j[19]),
        j[20] !== r || j[21] !== b
          ? ((w = (0, t.jsx)(h.ic, {
              variant: "featured",
              labelWeight: "normal",
              controlSizing: "content",
              label: r,
              control: b,
            })),
            (j[20] = r),
            (j[21] = b),
            (j[22] = w))
          : (w = j[22]),
        w
      )
    }
    function v(e) {
      return (0, t.jsx)(g.d, { ...e, color: "ghost", size: "composerSm", uniform: !0, loading: !0 === e["aria-busy"] })
    }
    function y(e) {
      let s,
        i,
        c,
        d = (0, a.c)(12),
        { recordType: u, recordName: f, recordValue: m, variant: h, nameHelp: p, valueHelp: g } = e,
        v = void 0 === u ? "TXT" : u,
        y = void 0 === h ? "challenge" : h,
        b = (0, n.A)()
      if (d[0] !== f || d[1] !== y) {
        let e = f.replace(/\.$/, ""),
          i = "challenge" === y ? (0, r.FB)(e, { allowPrivateDomains: !0 }) : null
        ;((s = null == i ? f : e.slice(0, -i.length).replace(/\.$/, "") || "@"), (d[0] = f), (d[1] = y), (d[2] = s))
      } else s = d[2]
      let w = s
      return (
        d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, t.jsx)(l.A, { id: "businessProfiles.verification.dnsType", defaultMessage: "Type" })), (d[3] = i))
          : (i = d[3]),
        d[4] !== w || d[5] !== b || d[6] !== p || d[7] !== v || d[8] !== m || d[9] !== g || d[10] !== y
          ? ((c = (0, t.jsx)(o.t, {
              variant: "form",
              children: [
                { key: "type", value: v, help: void 0, label: i },
                {
                  key: "name",
                  value: w,
                  help: p,
                  label: (0, t.jsx)(l.A, {
                    id: "businessProfiles.verification.dnsHost",
                    defaultMessage: "Name or host",
                  }),
                },
                {
                  key: "value",
                  value: m,
                  help: g,
                  label: (0, t.jsx)(l.A, {
                    id: "businessProfiles.verification.dnsValue",
                    defaultMessage: "Value or content",
                  }),
                },
              ].map((e) => {
                let { key: s, value: i, help: a, label: n } = e
                return (0, t.jsx)(
                  x,
                  {
                    label: n,
                    value: i,
                    help: a,
                    copyLabel:
                      "manager" === y
                        ? void 0
                        : b.formatMessage(
                            {
                              id: "businessProfiles.verification.dns.copy",
                              defaultMessage:
                                "{field, select, type {Copy DNS record type} name {Copy DNS record name} other {Copy DNS record value}}",
                            },
                            { field: s },
                          ),
                  },
                  s,
                )
              }),
            })),
            (d[4] = w),
            (d[5] = b),
            (d[6] = p),
            (d[7] = v),
            (d[8] = m),
            (d[9] = g),
            (d[10] = y),
            (d[11] = c))
          : (c = d[11]),
        c
      )
    }
  },
  u9lE(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("qLqu"),
      l = i("Uokk"),
      r = i("ygO2"),
      o = i("HOLv"),
      c = i("bVeK"),
      d = i("RNul"),
      u = i("JB4k"),
      f = i("LhV4")
    i.d(
      s,
      {},
      {
        EQ: function () {
          let e,
            s = (0, a.c)(1)
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)("div", {
                  className: "flex justify-center",
                  "aria-hidden": "true",
                  children: (0, t.jsx)(o.I, { asset: n.E }),
                })),
                (s[0] = e))
              : (e = s[0]),
            e
          )
        },
        Um: function (e) {
          let s,
            i,
            n,
            l,
            o,
            c = (0, a.c)(12),
            { children: d, manageLabel: m, onManage: h } = e
          ;(c[0] !== d
            ? ((s = (0, t.jsx)(u.k, {
                className: "flex flex-col divide-y divide-border rounded-2xl border border-default px-4",
                order: 1,
                children: d,
              })),
              (c[0] = d),
              (c[1] = s))
            : (s = c[1]),
            c[2] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, t.jsx)(f.O, {})), (c[2] = i)) : (i = c[2]))
          let p = null == h
          return (
            c[3] !== h ? ((n = () => h?.()), (c[3] = h), (c[4] = n)) : (n = c[4]),
            c[5] !== m || c[6] !== p || c[7] !== n
              ? ((l = (0, t.jsxs)(u.k, {
                  className: "flex flex-col",
                  order: 2,
                  children: [
                    i,
                    (0, t.jsx)(r.$, {
                      color: "primary",
                      size: "formAction",
                      radius: "full",
                      disabled: p,
                      onClick: n,
                      children: m,
                    }),
                  ],
                })),
                (c[5] = m),
                (c[6] = p),
                (c[7] = n),
                (c[8] = l))
              : (l = c[8]),
            c[9] !== s || c[10] !== l
              ? ((o = (0, t.jsxs)(t.Fragment, { children: [s, l] })), (c[9] = s), (c[10] = l), (c[11] = o))
              : (o = c[11]),
            o
          )
        },
        Vj: function (e) {
          let s,
            i,
            n = (0, a.c)(7),
            { kind: o, name: c, onWithdraw: d, disabled: u, actionRef: f } = e
          if (n[0] !== f || n[1] !== u || n[2] !== o || n[3] !== c || n[4] !== d) {
            i = Symbol.for("react.early_return_sentinel")
            e: {
              let e = (e) =>
                (0, t.jsx)(
                  r.$,
                  {
                    ref: f,
                    className: "inline-flex underline decoration-dotted",
                    color: "ghostSecondary",
                    size: "inline",
                    type: "button",
                    disabled: u,
                    onClick: d,
                    children: e,
                  },
                  "withdraw",
                )
              if ("dispute" === o) {
                i = (0, t.jsx)(l.A, {
                  id: "businessProfiles.dispute.review.received.withWithdrawal",
                  defaultMessage:
                    "We received your dispute for {name}. You can <withdraw>withdraw your dispute</withdraw> at any time during the review.",
                  values: { name: c, withdraw: e },
                })
                break e
              }
              s =
                "claim" === o
                  ? (0, t.jsx)(l.A, {
                      id: "businessProfiles.claim.review.received.withWithdrawal",
                      defaultMessage:
                        "We received your claim for {name}. You can <withdraw>withdraw your claim</withdraw> at any time during the review.",
                      values: { name: c, withdraw: e },
                    })
                  : (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)(l.A, {
                          id: "businessProfiles.creation.pending.received",
                          defaultMessage: "We received your submission for {name}.",
                          values: { name: c },
                        }),
                        " ",
                        e(
                          (0, t.jsx)(l.A, {
                            id: "businessProfiles.creation.pending.cancelAction",
                            defaultMessage: "Cancel submission",
                          }),
                        ),
                      ],
                    })
            }
            ;((n[0] = f), (n[1] = u), (n[2] = o), (n[3] = c), (n[4] = d), (n[5] = s), (n[6] = i))
          } else ((s = n[5]), (i = n[6]))
          return i !== Symbol.for("react.early_return_sentinel") ? i : s
        },
        hp: function (e) {
          let s,
            i,
            n,
            l,
            r,
            o,
            u,
            f,
            m,
            h,
            p,
            g,
            x,
            v,
            y = (0, a.c)(32),
            {
              receivedTitle: b,
              receivedDescription: w,
              reviewTitle: j,
              reviewDescription: A,
              showReviewSpinner: k,
              decisionTitle: _,
              decisionDescription: S,
            } = e,
            M = void 0 === k || k
          return (
            y[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, t.jsx)(c.hEG, { className: "text-info" })), (y[0] = s))
              : (s = y[0]),
            y[1] !== b
              ? ((i = (0, t.jsx)("h2", { className: "font-normal", children: b })), (y[1] = b), (y[2] = i))
              : (i = y[2]),
            y[3] !== w
              ? ((n = (0, t.jsx)("p", { className: "text-sm text-secondary", children: w })), (y[3] = w), (y[4] = n))
              : (n = y[4]),
            y[5] !== i || y[6] !== n
              ? ((l = (0, t.jsxs)("div", {
                  className: "flex items-center gap-4 py-5",
                  children: [s, (0, t.jsxs)("div", { className: "flex flex-col gap-1.5", children: [i, n] })],
                })),
                (y[5] = i),
                (y[6] = n),
                (y[7] = l))
              : (l = y[7]),
            y[8] !== M
              ? ((r = M
                  ? (0, t.jsx)(d.y, {})
                  : (0, t.jsx)("span", { "aria-hidden": "true", className: "size-5 shrink-0" })),
                (y[8] = M),
                (y[9] = r))
              : (r = y[9]),
            y[10] !== j
              ? ((o = (0, t.jsx)("h2", { className: "font-normal", children: j })), (y[10] = j), (y[11] = o))
              : (o = y[11]),
            y[12] !== A
              ? ((u = (0, t.jsx)("p", { className: "text-sm text-secondary", children: A })), (y[12] = A), (y[13] = u))
              : (u = y[13]),
            y[14] !== o || y[15] !== u
              ? ((f = (0, t.jsxs)("div", { className: "flex flex-col gap-1.5", children: [o, u] })),
                (y[14] = o),
                (y[15] = u),
                (y[16] = f))
              : (f = y[16]),
            y[17] !== r || y[18] !== f
              ? ((m = (0, t.jsxs)("div", { className: "flex items-center gap-4 py-5", children: [r, f] })),
                (y[17] = r),
                (y[18] = f),
                (y[19] = m))
              : (m = y[19]),
            y[20] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, t.jsx)("span", {
                  "aria-hidden": "true",
                  className: "size-5 shrink-0 rounded-full border-2 border-default",
                })),
                (y[20] = h))
              : (h = y[20]),
            y[21] !== _
              ? ((p = (0, t.jsx)("h2", { className: "font-normal", children: _ })), (y[21] = _), (y[22] = p))
              : (p = y[22]),
            y[23] !== S
              ? ((g = null != S ? (0, t.jsx)("p", { className: "text-sm", children: S }) : null),
                (y[23] = S),
                (y[24] = g))
              : (g = y[24]),
            y[25] !== p || y[26] !== g
              ? ((x = (0, t.jsxs)("div", {
                  className: "flex items-center gap-4 py-5 text-tertiary",
                  children: [h, (0, t.jsxs)("div", { className: "flex flex-col gap-1.5", children: [p, g] })],
                })),
                (y[25] = p),
                (y[26] = g),
                (y[27] = x))
              : (x = y[27]),
            y[28] !== m || y[29] !== x || y[30] !== l
              ? ((v = (0, t.jsxs)("div", {
                  className: "flex flex-col divide-y divide-border rounded-2xl border border-default px-4",
                  role: "status",
                  children: [l, m, x],
                })),
                (y[28] = m),
                (y[29] = x),
                (y[30] = l),
                (y[31] = v))
              : (v = y[31]),
            v
          )
        },
        xK: function (e) {
          let s,
            i,
            n,
            l,
            r = (0, a.c)(10),
            { label: o, description: d, onClick: u } = e,
            f = null == u
          return (
            r[0] !== d
              ? ((s = null != d ? (0, t.jsx)("span", { className: "text-sm text-secondary", children: d }) : null),
                (r[0] = d),
                (r[1] = s))
              : (s = r[1]),
            r[2] !== o || r[3] !== s
              ? ((i = (0, t.jsxs)("span", { className: "flex flex-col", children: [o, s] })),
                (r[2] = o),
                (r[3] = s),
                (r[4] = i))
              : (i = r[4]),
            r[5] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, t.jsx)(c.j1b, {})), (r[5] = n)) : (n = r[5]),
            r[6] !== u || r[7] !== f || r[8] !== i
              ? ((l = (0, t.jsxs)("button", {
                  type: "button",
                  className:
                    "flex w-full cursor-interaction items-center justify-between gap-4 py-5 text-start focus-visible:outline-ring",
                  disabled: f,
                  onClick: u,
                  children: [i, n],
                })),
                (r[6] = u),
                (r[7] = f),
                (r[8] = i),
                (r[9] = l))
              : (l = r[9]),
            l
          )
        },
      },
    )
  },
  lc7p(e, s, i) {
    i.d(s, { BusinessProfileWorkspaceAdoptionRecovery: () => W })
    var t = i("alUj"),
      a = i("niyd"),
      n = i("Qj3r"),
      l = i("VsZQ"),
      r = i("Uokk"),
      o = i("RNul"),
      c = i("eShZ"),
      d = i("Oklx"),
      u = i("N1y6"),
      f = i("V6y6"),
      m = i("kjzf"),
      h = i("LAjl"),
      p = i("wBBm"),
      g = i("fo2r"),
      x = i("AApV"),
      v = i("CLax"),
      y = i("CWXw"),
      b = i("SPnB"),
      w = i("MM0V"),
      j = i("fUne"),
      A = i("mUDD"),
      k = i("SGsN"),
      _ = i("OWtl"),
      S = i("UbDh"),
      M = i("ty20"),
      P = i("XpF1"),
      N = i("dHlw"),
      C = i("jwaH"),
      D = i("z60z"),
      I = i("DcMS"),
      T = i("WZyN")
    function B(e) {
      return {
        workspaceId: e.options.mutationKey?.at(-2),
        requestId: e.options.mutationKey?.at(-1),
        id: e.mutationId,
        status: e.state.status,
        temporal: "sync" !== e.state.variables,
        pollingMutation: "polling" === e.state.data || "ready" === e.state.data ? e : void 0,
        ready: "retryAfterAccess" === e.state.variables || "ready" === e.state.data || (0, N.rr)(e.state.error),
        submittedAt: e.state.submittedAt,
      }
    }
    function E(e) {
      let s,
        i,
        n,
        l,
        o,
        c,
        d = (0, a.c)(29),
        { accountId: f, userId: m, profileId: h, adoption: p } = e
      d[0] !== f || d[1] !== h || d[2] !== m
        ? ((s = ["workspace-adoption", f, m, h]), (d[0] = f), (d[1] = h), (d[2] = m), (d[3] = s))
        : (s = d[3])
      let g = s
      d[4] !== g ? ((i = { filters: { mutationKey: g }, select: B }), (d[4] = g), (d[5] = i)) : (i = d[5])
      let x = (0, u.S)(i)
      if (d[6] !== p || d[7] !== x) {
        let e
        ;(d[9] !== p
          ? ((e = (e) => null == p || (e.requestId === p.request_id && e.workspaceId === p.workspace_id)),
            (d[9] = p),
            (d[10] = e))
          : (e = d[10]),
          (n = x.findLast(e)),
          (d[6] = p),
          (d[7] = x),
          (d[8] = n))
      } else n = d[8]
      let v = n,
        y = p?.workspace_id ?? v?.workspaceId,
        b = p?.request_id ?? v?.requestId
      if ("string" != typeof y || "string" != typeof b || (v?.status === "success" && !v.pollingMutation)) {
        let s
        return (
          d[11] !== e.fallback
            ? ((s = (0, t.jsx)(t.Fragment, { children: e.fallback })), (d[11] = e.fallback), (d[12] = s))
            : (s = d[12]),
          s
        )
      }
      if (p?.status === "awaiting_verification" && null == v) {
        let s, i
        d[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)(w.l, {
              role: "status",
              type: "info",
              content: (0, t.jsx)(r.A, {
                id: "businessProfiles.workspaceAdoption.savedSelectionReview",
                defaultMessage: "Your workspace choice is saved. You can finish setup once your profile is verified.",
              }),
            })),
            (d[13] = s))
          : (s = d[13])
        let a = e.inlineReceipt?.actions
        return (
          d[14] !== a ? ((i = (0, t.jsxs)(t.Fragment, { children: [s, a] })), (d[14] = a), (d[15] = i)) : (i = d[15]),
          i
        )
      }
      let j = e.inlineReceipt ? "flex flex-col gap-6" : e.className
      return (
        d[16] !== b || d[17] !== g || d[18] !== y
          ? ((l = [...g, y, b]), (d[16] = b), (d[17] = g), (d[18] = y), (d[19] = l))
          : (l = d[19]),
        d[20] !== v || d[21] !== e || d[22] !== b || d[23] !== l || d[24] !== y
          ? ((o = (0, t.jsx)(R, { ...e, workspaceId: y, requestId: b, mutationKey: l, attempt: v }, b)),
            (d[20] = v),
            (d[21] = e),
            (d[22] = b),
            (d[23] = l),
            (d[24] = y),
            (d[25] = o))
          : (o = d[25]),
        d[26] !== j || d[27] !== o
          ? ((c = (0, t.jsx)("div", { className: j, children: o })), (d[26] = j), (d[27] = o), (d[28] = c))
          : (c = d[28]),
        c
      )
    }
    function R({
      accountId: e,
      userId: s,
      profileId: i,
      workspaceId: a,
      requestId: c,
      mutationKey: d,
      temporalLinkAvailable: u,
      attempt: v,
      fallback: B,
      inlineReceipt: E,
      menuActionRef: O,
      onLinked: W,
      onAccessReady: z,
      onBackToBusinesses: G,
    }) {
      let q,
        Y,
        $ = (0, g.gh)(_.u),
        K = (0, l.A)(),
        H = (0, f.jE)(),
        Q = (0, x.useId)(),
        Z = E?.acquisition ?? "recovery",
        J = JSON.stringify(d),
        { data: X } = (0, n.I)({ queryKey: ["workspace-setup-dialogs", J], queryFn: m.hT, staleTime: 1 / 0, gcTime: 0 })
      ;(0, x.useEffect)(() => {
        let e = ["workspace-setup-dialogs", J]
        return (
          H.setQueryData(e, (e = []) => [...e, { id: Q, kind: Z }]),
          () => {
            H.setQueryData(e, (e) => e?.filter(({ id: e }) => e !== Q))
          }
        )
      }, [H, J, Q, Z])
      let [ee, es] = (0, x.useState)(),
        [ei, et] = (0, x.useState)(),
        ea = (0, x.useRef)(null),
        [en, el] = (0, x.useState)(),
        er = v?.id,
        eo = v?.submittedAt ?? 0,
        ec = v?.temporal ?? !0 === u,
        ed = F(X)?.id,
        eu = {
          accountId: e,
          userId: s,
          profileId: i,
          intent: { workspaceId: a, intentId: c },
          operationKind: "link_saved",
          confirmWorkspaceAdmins: !0,
        },
        ef = v?.pollingMutation
      ;(0, x.useEffect)(() => {
        if (!ef) return
        let e = new h._(H, {})
        return (ef.addObserver(e), () => ef.removeObserver(e))
      }, [ef, H])
      let { data: em, error: eh } = (0, n.I)({ ...(0, N.v2)(eu, er), staleTime: 3e3, enabled: !1 }),
        ep = em?.status === "completed",
        eg = v?.status === "error" || null != eh,
        ex = v?.status === "pending" || (null != ef && !eg && !ep),
        ev = v?.ready || (0, N.rr)(eh, em),
        ey = ev && !eg,
        eb = eg && ev ? G : void 0,
        ew = eg && ev && !eb && ei !== er,
        ej = null != eb || (null == ee && !ew),
        { mutate: eA } = (0, p.n)({
          mutationKey: d,
          mutationFn: async (t) =>
            "sync" !== t
              ? (0, N.t$)("retryAfterAccess" === t ? { ...eu, initiatorAccessAcknowledged: !0 } : eu, "start" !== t)
              : (await (0, I.v)({
                  accountId: e,
                  userId: s,
                  profileId: i,
                  workspaceId: a,
                  adoptionRequestId: c,
                  confirmWorkspaceAdmins: !0,
                }),
                "completed"),
          onSuccess: (e) => {
            "completed" === e ? e_() : "ready" === e && eM()
          },
          onError: (e) => {
            ;(0, N.rr)(e) && eM()
          },
        })
      async function ek(e) {
        let s = ["business-profiles", e, i, "members"]
        ;(await H.cancelQueries({ queryKey: s, fetchStatus: "fetching", predicate: (e) => void 0 === e.state.data }),
          await H.invalidateQueries({ queryKey: s }))
      }
      function e_() {
        for (let s of new Set([e, a]))
          ((0, P.xz)(H, s, i), H.invalidateQueries({ queryKey: ["business-profiles", s, "list"] }), ek(s))
        let s = eD()
        null != s &&
          (W?.(),
          $.get(k.Id).success(
            (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)(D.H, { state: "success", surface: s.kind }),
                K.formatMessage({
                  id: "businessProfiles.workspaceAdoption.completed",
                  defaultMessage: "Profile added to your workspace",
                }),
              ],
            }),
            { id: "business-profile-workspace-linked" },
          ))
      }
      let eS = (0, x.useRef)(!1)
      function eM() {
        if (!eS.current && eD()?.id === Q) {
          for (let s of ((eS.current = !0), new Set([e, a]))) ek(s)
          z?.(c)
        }
      }
      let eP = (0, x.useEffectEvent)((e) => {
          "ready" === e ? eM() : eD()?.id === Q && e_()
        }),
        eN = (0, x.useEffectEvent)((e, s) =>
          (0, N.JN)(H, eu, e, { poll: s && null != ef, accessReady: v?.ready === !0, onResult: eP }),
        ),
        eC = v?.status === "pending" ? void 0 : er
      function eD() {
        let i = $.get(b.PO)
        if (
          !i.authLoading &&
          !i.accountLoading &&
          i.accountId === e &&
          i.userId === s &&
          (null == i.authenticatedUserId || i.authenticatedUserId === s) &&
          !(0, S.yD)(i, { accountId: e, userId: s })
        )
          return F(H.getQueryData(["workspace-setup-dialogs", J]))
      }
      ;(0, x.useEffect)(() => {
        if (null != eC) return eN(eC, ed === Q)
      }, [ed, Q, eC])
      let eI = E?.confirmedWorkspaceId === a,
        eT = !eI && null == v
      ;((0, x.useEffect)(() => {
        if (!eI) return
        let e = !0
        return (
          queueMicrotask(() => {
            e && null == H.getMutationCache().find({ mutationKey: d, exact: !0 }) && eA(ec ? "start" : "sync")
          }),
          () => {
            e = !1
          }
        )
      }, [eI, eA, d, H, ec]),
        (0, x.useEffect)(() => {
          if (!ex) return
          let e = window.setTimeout(() => el(eo), Math.max(0, eo + 6e4 - Date.now()))
          return () => window.clearTimeout(e)
        }, [ex, eo]))
      let eB = !eT && !(ep || ev) && !eg && en !== eo
      function eE(e) {
        ;(et(e), es(void 0))
      }
      let eR = (0, x.useEffectEvent)(() => {
        if (null != eD())
          return $.get(k.Id).danger(
            (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)(D.H, { state: "error", surface: "recovery" }),
                K.formatMessage({
                  id: "businessProfiles.workspaceAdoption.backgroundFailure",
                  defaultMessage: "Couldn\u2019t finish linking your workspace",
                }),
              ],
            }),
            {
              errorAnalytics: { toastId: "businessProfiles.workspaceAdoption.backgroundFailure", retryable: !0 },
              actionPlacement: "inline",
              secondaryAction: {
                label: K.formatMessage({ id: "businessProfiles.workspaceAdoption.review", defaultMessage: "Review" }),
                onClick: () => {
                  eD()?.id === Q && eE(er)
                },
              },
            },
          ).close
      })
      ;((0, x.useEffect)(() => {
        if (ed === Q && ee?.pending && ee.submittedAt === eo && !ej && eg) return eR()
      }, [ed, ee, eg, ej, eo, Q]),
        (0, x.useImperativeHandle)(
          ed !== Q || ej || ep || ey ? void 0 : O,
          () => ({
            failed: eg || eT,
            open(e) {
              ;((ea.current = e), eE(eg ? er : void 0))
            },
          }),
          [eg, eT, er],
        ))
      let eF = E?.onBlockExit
      if (
        ((0, x.useLayoutEffect)(() => {
          if (ed === Q && eB && eF) return (eF(!0), () => eF(!1))
        }, [ed, Q, eB, eF]),
        ep)
      )
        return (0, t.jsx)(t.Fragment, { children: B })
      if (ed !== Q) return null
      if (ey) return (0, t.jsx)(t.Fragment, { children: null == E ? B : E.actions })
      function eV() {
        if (!(eD()?.id !== Q || H.isMutating({ mutationKey: d, exact: !0 }))) {
          if (eT) return void eA(ec ? "start" : "sync")
          if (!ec) return void eA("sync")
          eA(ev ? "retryAfterAccess" : "retry")
        }
      }
      function eU() {
        eb ? eb() : eB || es({ submittedAt: eo, pending: ex })
      }
      let eL = (0, t.jsx)(V, {
          accountId: e,
          workspaceId: a,
          isError: eg,
          needsConfirmation: eT,
          backToBusinesses: null != eb,
        }),
        eO = (0, t.jsx)(M.d, {
          type: E ? "button" : "submit",
          color: "primary",
          size: "setupAction",
          onClick: E ? eV : void 0,
          children: (0, t.jsx)(r.A, {
            id: "businessProfiles.workspaceAdoption.confirmLink",
            defaultMessage: "Confirm workspace link",
          }),
        }),
        eW = (0, t.jsx)(r.A, {
          id: "businessProfiles.workspaceAdoption.automaticFailedAccessScope",
          defaultMessage:
            "We couldn\u2019t finish setting up your profile in the selected workspace. We\u2019ll grant Business Profile admin access to the organization\u2019s active global admins. For new links, this one-time grant also includes the selected workspace\u2019s admins and owners, except those with view-only seats. Older requests may be limited to global admins. You can try again later.",
        })
      if (eg && (null != E || ew))
        return (0, t.jsxs)(t.Fragment, {
          children: [(0, t.jsx)(L, { surface: Z, message: eW, onRetry: eV }, er), E?.actions],
        })
      if (null != E) {
        if (eT)
          return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(w.l, { type: "info", content: eL, footer: eO }), E.actions],
          })
        let i = (0, T.L)(H.getQueryData((0, y.kJ)(e, s))).find((e) => e.id === a)?.name
        return (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)(D.H, { state: "in_progress", surface: E.acquisition }),
            (0, t.jsxs)("div", {
              role: "status",
              className: "flex items-center justify-center gap-2 text-base text-secondary",
              children: [
                (0, t.jsx)(o.y, { as: "span", className: "icon-sm" }),
                (0, t.jsx)(r.A, {
                  id: "businessProfiles.workspaceAdoption.claimReceiptProgress",
                  defaultMessage:
                    "Adding {business} to {hasName, select, yes {{workspace}} other {the selected workspace}}\u2026",
                  values: { business: E.businessName, hasName: i ? "yes" : "no", workspace: i },
                }),
              ],
            }),
            !eB && E.actions,
          ],
        })
      }
      eT
        ? ((q = (0, t.jsx)(r.A, {
            id: "businessProfiles.workspaceAdoption.reviewLink",
            defaultMessage: "Review your workspace link",
          })),
          (Y = eO))
        : eg
          ? ((q = (0, t.jsx)(r.A, {
              id: "businessProfiles.workspaceAdoption.incompleteTitle",
              defaultMessage: "Workspace setup incomplete",
            })),
            (Y = (0, t.jsx)(U, { onRetry: eV, onDismiss: eU, backToBusinesses: null != eb })))
          : ((q = (0, t.jsx)(r.A, {
              id: "businessProfiles.workspaceAdoption.linkingTitle",
              defaultMessage: "Linking your profile",
            })),
            (Y = (0, t.jsxs)("div", {
              role: "status",
              className: "flex min-h-10.5 items-center justify-center gap-2 text-sm text-secondary",
              children: [
                (0, t.jsx)(o.y, { as: "span", className: "icon-sm" }),
                (0, t.jsx)(r.A, {
                  id: "businessProfiles.workspaceAdoption.movingStatus",
                  defaultMessage: "Moving your profile\u2026 This may take a few minutes.",
                }),
              ],
            })))
      let ez = eg ? { state: "error", role: "alert" } : { state: "in_progress" }
      return (0, t.jsxs)(t.Fragment, {
        children: [
          !ej &&
            null == O &&
            (0, t.jsx)(M.d, {
              type: "button",
              color: "outlineGhost",
              onClick: () => eE(eg ? er : void 0),
              children: (0, t.jsx)(r.A, {
                id: "businessProfiles.workspaceAdoption.move",
                defaultMessage: "Move to workspace",
              }),
            }),
          (0, t.jsx)(j.lG, {
            open: ej,
            variant: "centeredText",
            size: "feature",
            showDialogClose: !eB && !eg,
            shouldIgnoreClickOutside: eB,
            contentProps: {
              onCloseAutoFocus: (e) => {
                ea.current?.isConnected && (e.preventDefault(), ea.current.focus())
              },
            },
            onOpenChange: (e) => {
              e || eU()
            },
            children: (0, t.jsxs)(A.R4, {
              as: "form",
              variant: "chatgpt",
              onSubmit: (e) => {
                ;(e.preventDefault(), eT && eV())
              },
              children: [
                ej && !eT && (0, t.jsx)(D.H, { state: ez.state, surface: "recovery" }),
                (0, t.jsxs)(C.j, {
                  title: q,
                  description: (0, t.jsx)("span", { className: "wrap-anywhere", children: eL }),
                  descriptionRole: ez.role,
                  children: [
                    Y,
                    !eB &&
                      ex &&
                      (0, t.jsx)("p", {
                        className: "text-center text-sm text-secondary",
                        children: (0, t.jsx)(r.A, {
                          id: "businessProfiles.workspaceAdoption.checkLater",
                          defaultMessage: "You can close this window and check the move later",
                        }),
                      }),
                  ],
                }),
              ],
            }),
          }),
        ],
      })
    }
    function F(e) {
      return e?.findLast(({ kind: e }) => "recovery" !== e) ?? e?.at(-1)
    }
    function V(e) {
      let s,
        i,
        n = (0, a.c)(12),
        { accountId: l, workspaceId: o, isError: c, needsConfirmation: d, backToBusinesses: u } = e,
        { data: f } = (0, g._U)(v.sE, l)
      n[0] !== f || n[1] !== o
        ? ((s = (0, T.L)(f).find((e) => e.id === o)?.name), (n[0] = f), (n[1] = o), (n[2] = s))
        : (s = n[2])
      let m = s
      if (d) {
        let e,
          s = m || o
        return (
          n[3] !== s
            ? ((e = (0, t.jsx)(r.A, {
                id: "businessProfiles.workspaceAdoption.confirmAccessScope",
                defaultMessage:
                  "The organization for {workspace} will own this profile. We\u2019ll grant Business Profile admin access to the organization\u2019s active global admins. For new links, this one-time grant also includes the selected workspace\u2019s admins and owners, except those with view-only seats. Older requests may be limited to global admins.",
                values: { workspace: s },
              })),
              (n[3] = s),
              (n[4] = e))
            : (e = n[4]),
          e
        )
      }
      let h = m ? "yes" : "no"
      if (u) {
        let e
        return (
          n[5] !== h || n[6] !== m
            ? ((e = (0, t.jsx)(r.A, {
                id: "businessProfiles.workspaceAdoption.retryOrReturnAccessScope",
                defaultMessage:
                  "We couldn\u2019t finish setting up your profile in {hasName, select, yes {{workspace}} other {the selected workspace}}. We\u2019ll grant Business Profile admin access to the organization\u2019s active global admins. For new links, this one-time grant also includes the selected workspace\u2019s admins and owners, except those with view-only seats. Older requests may be limited to global admins. You can retry now or go back to your businesses.",
                values: { hasName: h, workspace: m },
              })),
              (n[5] = h),
              (n[6] = m),
              (n[7] = e))
            : (e = n[7]),
          e
        )
      }
      return (
        n[8] !== h || n[9] !== c || n[10] !== m
          ? ((i = c
              ? (0, t.jsx)(r.A, {
                  id: "businessProfiles.workspaceAdoption.retryAccessScope",
                  defaultMessage:
                    "We couldn\u2019t finish {hasName, select, yes {setting up your profile in {workspace}} other {workspace setup}}. We\u2019ll grant Business Profile admin access to the organization\u2019s active global admins. For new links, this one-time grant also includes the selected workspace\u2019s admins and owners, except those with view-only seats. Older requests may be limited to global admins. You can retry now or close this window and try again later.",
                  values: { hasName: h, workspace: m },
                })
              : (0, t.jsx)(r.A, {
                  id: "businessProfiles.workspaceAdoption.linkingToWorkspace",
                  defaultMessage:
                    "We\u2019re adding your business profile to {hasName, select, yes {{workspace}} other {the workspace you chose}} and setting up access",
                  values: { hasName: h, workspace: m },
                })),
            (n[8] = h),
            (n[9] = c),
            (n[10] = m),
            (n[11] = i))
          : (i = n[11]),
        i
      )
    }
    function U(e) {
      let s,
        i,
        n,
        l,
        o,
        c = (0, a.c)(13),
        { onRetry: d, onDismiss: u, retryDisabled: f, backToBusinesses: m } = e,
        h = void 0 !== m && m
      ;(c[0] !== h
        ? ((s = h
            ? (0, t.jsx)(r.A, {
                id: "businessProfiles.workspaceAdoption.backToBusinesses",
                defaultMessage: "Back to businesses",
              })
            : (0, t.jsx)(r.A, { id: "businessProfiles.workspaceAdoption.dismissStatus", defaultMessage: "Dismiss" })),
          (c[0] = h),
          (c[1] = s))
        : (s = c[1]),
        c[2] !== u || c[3] !== s
          ? ((i = (0, t.jsx)(M.d, {
              type: "button",
              color: "outlineGhost",
              size: "setupAction",
              className: "flex-1",
              onClick: u,
              children: s,
            })),
            (c[2] = u),
            (c[3] = s),
            (c[4] = i))
          : (i = c[4]))
      let p = i,
        g = h && p
      ;(c[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, t.jsx)(r.A, { id: "businessProfiles.workspaceAdoption.retry", defaultMessage: "Retry" })),
          (c[5] = n))
        : (n = c[5]),
        c[6] !== d || c[7] !== f
          ? ((l = (0, t.jsx)(M.d, {
              type: "button",
              color: "primary",
              size: "setupAction",
              className: "flex-1",
              onClick: d,
              disabled: f,
              children: n,
            })),
            (c[6] = d),
            (c[7] = f),
            (c[8] = l))
          : (l = c[8]))
      let x = !h && p
      return (
        c[9] !== g || c[10] !== l || c[11] !== x
          ? ((o = (0, t.jsxs)("div", { className: "flex flex-wrap gap-2", children: [g, l, x] })),
            (c[9] = g),
            (c[10] = l),
            (c[11] = x),
            (c[12] = o))
          : (o = c[12]),
        o
      )
    }
    function L(e) {
      let s,
        i = (0, a.c)(6),
        { surface: n, message: l, onRetry: r, retryDisabled: o } = e,
        [c, d] = (0, x.useState)(!1)
      return (
        i[0] !== c || i[1] !== l || i[2] !== r || i[3] !== o || i[4] !== n
          ? ((s = c
              ? null
              : (0, t.jsx)(w.l, {
                  role: "alert",
                  type: "warning",
                  content: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(D.H, { state: "error", surface: n }), l] }),
                  footer: (0, t.jsx)(U, { onRetry: r, onDismiss: () => d(!0), retryDisabled: o }),
                })),
            (i[0] = c),
            (i[1] = l),
            (i[2] = r),
            (i[3] = o),
            (i[4] = n),
            (i[5] = s))
          : (s = i[5]),
        s
      )
    }
    var O = i("zGEx")
    function W(e) {
      let s,
        i,
        u,
        f,
        m,
        h,
        p,
        g = (0, a.c)(42),
        {
          accountId: x,
          userId: v,
          profileId: y,
          fallback: b,
          adoption: w,
          temporalLinkAvailable: j,
          onAccessReady: A,
          onBackToBusinesses: k,
          checkStatus: _,
          silentCheck: S,
          inlineReceipt: M,
          menuActionRef: P,
          className: N,
        } = e,
        C = void 0 === _ || _,
        D = void 0 !== S && S,
        I = (0, l.A)()
      ;(g[0] !== x || g[1] !== y || g[2] !== v
        ? ((s = (0, O.c)(x, v, y)), (g[0] = x), (g[1] = y), (g[2] = v), (g[3] = s))
        : (s = g[3]),
        g[4] !== C || g[5] !== s
          ? ((i = {
              enabled: C,
              ...s,
              retry: !1,
              staleTime: 0,
              refetchOnMount: "always",
              refetchOnWindowFocus: !1,
              refetchOnReconnect: !1,
            }),
            (g[4] = C),
            (g[5] = s),
            (g[6] = i))
          : (i = g[6]))
      let { data: T, isFetchedAfterMount: B, isFetching: R, error: F, errorUpdatedAt: V, refetch: U } = (0, n.I)(i)
      g[7] !== C || g[8] !== F || g[9] !== D
        ? ((u = C && !D && null != F && !c.FetchError.hasStatus(F, 401, 403, 404)),
          (g[7] = C),
          (g[8] = F),
          (g[9] = D),
          (g[10] = u))
        : (u = g[10])
      let W = u,
        z = M?.actions ?? b
      if (C && !D && !B && R) {
        if (null != M) {
          let e, s, i
          ;(g[11] !== I
            ? ((e = I.formatMessage({
                id: "businessProfiles.workspaceAdoption.checkingStatus",
                defaultMessage: "Checking workspace setup\u2026",
              })),
              (g[11] = I),
              (g[12] = e))
            : (e = g[12]),
            g[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, t.jsx)(o.y, { as: "span", className: "icon-sm" })), (g[13] = s))
              : (s = g[13]),
            g[14] !== e
              ? ((i = (0, t.jsx)("div", {
                  role: "status",
                  className: "flex justify-center",
                  "aria-label": e,
                  children: s,
                })),
                (g[14] = e),
                (g[15] = i))
              : (i = g[15]),
            (z = i))
        } else if (null != b) {
          let e
          ;(g[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(d.v4, { variant: "dashboard" })), (g[16] = e))
            : (e = g[16]),
            (z = e))
        }
      }
      let G = w ?? (C && B && null == F ? T?.workspace_adoption : void 0),
        q = null != w ? j : T?.temporal_link_available === !0
      return (
        g[17] !== C || g[18] !== U
          ? ((f = C ? () => void U() : void 0), (g[17] = C), (g[18] = U), (g[19] = f))
          : (f = g[19]),
        g[20] !== V || g[21] !== M?.acquisition || g[22] !== R || g[23] !== W || g[24] !== U
          ? ((m =
              W &&
              (0, t.jsx)(
                L,
                {
                  surface: M?.acquisition ?? "recovery",
                  message: (0, t.jsx)(r.A, {
                    id: "businessProfiles.workspaceAdoption.statusUnavailable",
                    defaultMessage: "Couldn\u2019t check workspace setup",
                  }),
                  onRetry: () => void U(),
                  retryDisabled: R,
                },
                V,
              )),
            (g[20] = V),
            (g[21] = M?.acquisition),
            (g[22] = R),
            (g[23] = W),
            (g[24] = U),
            (g[25] = m))
          : (m = g[25]),
        g[26] !== z || g[27] !== m
          ? ((h = (0, t.jsxs)(t.Fragment, { children: [m, z] })), (g[26] = z), (g[27] = m), (g[28] = h))
          : (h = g[28]),
        g[29] !== x ||
        g[30] !== N ||
        g[31] !== M ||
        g[32] !== P ||
        g[33] !== A ||
        g[34] !== k ||
        g[35] !== y ||
        g[36] !== h ||
        g[37] !== G ||
        g[38] !== q ||
        g[39] !== f ||
        g[40] !== v
          ? ((p = (0, t.jsx)(E, {
              accountId: x,
              userId: v,
              profileId: y,
              adoption: G,
              temporalLinkAvailable: q,
              onAccessReady: A,
              onBackToBusinesses: k,
              inlineReceipt: M,
              menuActionRef: P,
              onLinked: f,
              fallback: h,
              className: N,
            })),
            (g[29] = x),
            (g[30] = N),
            (g[31] = M),
            (g[32] = P),
            (g[33] = A),
            (g[34] = k),
            (g[35] = y),
            (g[36] = h),
            (g[37] = G),
            (g[38] = q),
            (g[39] = f),
            (g[40] = v),
            (g[41] = p))
          : (p = g[41]),
        p
      )
    }
  },
  b2Ns(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("Ym17"),
      l = i("fo2r"),
      r = i("AApV"),
      o = i("Uokk"),
      c = i("CLax"),
      d = i("h6fL"),
      u = i("tvcH"),
      f = i("LhhH"),
      m = i("ygO2"),
      h = i("HOLv"),
      p = i("bVeK"),
      g = i("DcH0"),
      x = i("RNul"),
      v = i("ZEx5"),
      y = i("ty20"),
      b = i("Cauy"),
      w = i("l4He"),
      j = i("v7Di"),
      A = i("z60z"),
      k = i("EDPb"),
      _ = i("WZyN")
    function S() {
      let e,
        s,
        i,
        n,
        l = (0, a.c)(6),
        [c, d] = (0, r.useState)(!1)
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = () => {
              let e = window.setTimeout(() => d(!0), 250)
              return () => window.clearTimeout(e)
            }),
            (s = []),
            (l[0] = e),
            (l[1] = s))
          : ((e = l[0]), (s = l[1])),
        (0, r.useEffect)(e, s),
        l[2] !== c
          ? ((i =
              c &&
              (0, t.jsxs)(t.Fragment, {
                children: [
                  (0, t.jsx)(x.y, { as: "span", className: "icon-sm" }),
                  (0, t.jsx)(o.A, {
                    id: "businessProfiles.workspaceDestination.preparingClaim",
                    defaultMessage: "Preparing your claim\u2026",
                  }),
                ],
              })),
            (l[2] = c),
            (l[3] = i))
          : (i = l[3]),
        l[4] !== i
          ? ((n = (0, t.jsx)("span", {
              role: "status",
              className: "flex items-center gap-2 text-sm text-secondary",
              children: i,
            })),
            (l[4] = i),
            (l[5] = n))
          : (n = l[5]),
        n
      )
    }
    i.d(
      s,
      {},
      {
        n: function (e) {
          let s,
            i,
            M,
            P,
            N,
            C,
            D,
            I,
            T,
            B,
            E,
            R,
            F,
            V,
            U,
            L,
            O,
            W,
            z,
            G,
            q,
            Y,
            $,
            K,
            H,
            Q,
            Z,
            J,
            X,
            ee,
            es,
            ei = (0, a.c)(98),
            {
              accountId: et,
              businessName: ea,
              acquisition: en,
              onSelect: el,
              onBack: er,
              onPrevious: eo,
              feedback: ec,
              showingError: ed,
            } = e,
            { userId: eu, email: ef, nameAtLogin: em, profilePictureUrlAtLogin: eh } = (0, d.As)()
          ei[0] !== et || ei[1] !== eu
            ? ((s = { accountId: et, userId: eu }), (ei[0] = et), (ei[1] = eu), (ei[2] = s))
            : (s = ei[2])
          let { data: ep } = (0, l._U)(u.km, s),
            { data: eg, isPending: ex, isError: ev, refetch: ey } = (0, l._U)(c.sE, et),
            [eb, ew] = (0, r.useState)(),
            [ej, eA] = (0, r.useState)(!1)
          if (
            ei[3] !== en ||
            ei[4] !== eg ||
            ei[5] !== ef ||
            ei[6] !== ev ||
            ei[7] !== ex ||
            ei[8] !== em ||
            ei[9] !== el ||
            ei[10] !== ey ||
            ei[11] !== eb ||
            ei[12] !== ep?.name
          ) {
            let e
            if (
              ((D = (0, _.L)(eg)),
              (i = ep?.name || em || ef || ""),
              (M = "claim" === en && null == el),
              (N = null == el || void 0 !== eb),
              ei[19] !== el || ei[20] !== N
                ? ((e = function (e) {
                    N ||
                      (ew(e),
                      eA(!1),
                      Promise.resolve()
                        .then(() => el(e))
                        .catch(() => eA(!0))
                        .finally(() => ew(void 0)))
                  }),
                  (ei[19] = el),
                  (ei[20] = N),
                  (ei[21] = e))
                : (e = ei[21]),
              (P = e),
              ex)
            ) {
              let e
              ;(ei[22] !== M
                ? ((e = M
                    ? (0, t.jsx)(g._, {
                        "aria-hidden": "true",
                        variant: "solid",
                        animate: !1,
                        className: "h-14 rounded-2xl",
                      })
                    : (0, t.jsx)(x.y, { as: "span", className: "icon-sm" })),
                  (ei[22] = M),
                  (ei[23] = e))
                : (e = ei[23]),
                (C = e))
            } else if (ev) {
              let e, s, i, a
              ;(ei[24] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, t.jsx)(o.A, {
                    id: "businessProfiles.workspaceDestination.loadFailed",
                    defaultMessage: "Couldn\u2019t load your workspaces. You can try again or continue with Personal.",
                  })),
                  (ei[24] = e))
                : (e = ei[24]),
                ei[25] !== ey ? ((s = () => void ey()), (ei[25] = ey), (ei[26] = s)) : (s = ei[26]),
                ei[27] === Symbol.for("react.memo_cache_sentinel")
                  ? ((i = (0, t.jsx)(o.A, {
                      id: "businessProfiles.workspaceDestination.retry",
                      defaultMessage: "Try again",
                    })),
                    (ei[27] = i))
                  : (i = ei[27]),
                ei[28] !== s
                  ? ((a = (0, t.jsxs)("div", {
                      role: "alert",
                      className: "flex flex-col items-start gap-2",
                      children: [e, (0, t.jsx)(m.$, { color: "outlineGhost", onClick: s, children: i })],
                    })),
                    (ei[28] = s),
                    (ei[29] = a))
                  : (a = ei[29]),
                (C = a))
            } else if (0 === D.length) {
              let e
              ;(ei[30] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, t.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, t.jsx)(o.A, {
                      id: "businessProfiles.workspaceDestination.empty",
                      defaultMessage:
                        "You don\u2019t have an eligible ChatGPT Business, Enterprise, or Edu workspace. Continue with Personal to manage this profile.",
                    }),
                  })),
                  (ei[30] = e))
                : (e = ei[30]),
                (C = e))
            } else
              C = (0, t.jsx)(v.t, {
                variant: "outlined",
                dividers: !1,
                children: D.map((e) =>
                  (0, t.jsx)(
                    y.d,
                    {
                      type: "button",
                      unstyled: !0,
                      focusRing: "native",
                      disabledAppearance: "unchanged",
                      className:
                        "relative flex w-full items-center gap-4 px-4 py-4 text-start after:pointer-events-none after:absolute after:start-14 after:end-4 after:bottom-0 after:h-px after:bg-border-subtle last:after:hidden hover:bg-secondary-ghost-hover disabled:cursor-default disabled:opacity-50 [&>span]:w-full",
                      disabled: N,
                      loading: eb === e.id,
                      onClick: () => P(e.id),
                      children: (0, t.jsxs)("span", {
                        className: "flex w-full items-center gap-3",
                        children: [
                          (0, t.jsx)(h.I, { asset: n.q }),
                          (0, t.jsx)("span", {
                            className: "min-w-0 flex-1 truncate text-base font-medium",
                            children: (0, t.jsx)(k.N, { workspace: e, workspaces: D }),
                          }),
                          (0, t.jsx)(p.uM3, {}),
                        ],
                      }),
                    },
                    e.id,
                  ),
                ),
              })
            ;((ei[3] = en),
              (ei[4] = eg),
              (ei[5] = ef),
              (ei[6] = ev),
              (ei[7] = ex),
              (ei[8] = em),
              (ei[9] = el),
              (ei[10] = ey),
              (ei[11] = eb),
              (ei[12] = ep?.name),
              (ei[13] = i),
              (ei[14] = M),
              (ei[15] = P),
              (ei[16] = N),
              (ei[17] = C),
              (ei[18] = D))
          } else ((i = ei[13]), (M = ei[14]), (P = ei[15]), (N = ei[16]), (C = ei[17]), (D = ei[18]))
          let ek = void 0 !== eb
          ;(ei[31] !== ea
            ? ((I = (0, t.jsx)("span", {
                className: "text-heading-app leading-8.5",
                children: (0, t.jsx)(o.A, {
                  id: "businessProfiles.workspaceDestination.title",
                  defaultMessage: "Where do you want to manage {name}?",
                  values: { name: ea },
                }),
              })),
              (ei[31] = ea),
              (ei[32] = I))
            : (I = ei[32]),
            ei[33] !== en
              ? ((T = (0, t.jsx)(A.H, { state: "picker", surface: en })), (ei[33] = en), (ei[34] = T))
              : (T = ei[34]),
            ei[35] !== en || ei[36] !== ej || ei[37] !== ev || ei[38] !== ed
              ? ((B = (ev || ej || ed) && (0, t.jsx)(A.H, { state: "error", surface: en })),
                (ei[35] = en),
                (ei[36] = ej),
                (ei[37] = ev),
                (ei[38] = ed),
                (ei[39] = B))
              : (B = ei[39]),
            ei[40] === Symbol.for("react.memo_cache_sentinel")
              ? ((E = (0, t.jsx)("h3", {
                  className: "text-sm font-medium",
                  children: (0, t.jsx)(o.A, {
                    id: "businessProfiles.workspaceDestination.workspaces",
                    defaultMessage: "In a shared workspace",
                  }),
                })),
                (ei[40] = E))
              : (E = ei[40]),
            ei[41] !== ev || ei[42] !== ex || ei[43] !== D
              ? ((R =
                  !ex &&
                  !ev &&
                  D.length > 0 &&
                  (0, t.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, t.jsx)(o.A, {
                      id: "businessProfiles.workspaceDestination.organizationAndWorkspaceAdminAccess",
                      defaultMessage: "Admins of the workspace you choose will also be able to manage this business",
                    }),
                  })),
                (ei[41] = ev),
                (ei[42] = ex),
                (ei[43] = D),
                (ei[44] = R))
              : (R = ei[44]),
            ei[45] !== R
              ? ((F = (0, t.jsxs)("div", { className: "flex flex-col gap-0.5", children: [E, R] })),
                (ei[45] = R),
                (ei[46] = F))
              : (F = ei[46]),
            ei[47] !== F || ei[48] !== C
              ? ((V = (0, t.jsxs)("section", { className: "flex flex-col gap-2", children: [F, C] })),
                (ei[47] = F),
                (ei[48] = C),
                (ei[49] = V))
              : (V = ei[49]),
            ei[50] === Symbol.for("react.memo_cache_sentinel")
              ? ((U = (0, t.jsx)("h3", {
                  className: "text-sm font-medium",
                  children: (0, t.jsx)(o.A, {
                    id: "businessProfiles.workspaceDestination.personal",
                    defaultMessage: "In your personal workspace",
                  }),
                })),
                (ei[50] = U))
              : (U = ei[50]),
            ei[51] !== M ? ((L = M && (0, t.jsx)(S, {})), (ei[51] = M), (ei[52] = L)) : (L = ei[52]),
            ei[53] !== L
              ? ((O = (0, t.jsxs)("div", {
                  className: "flex flex-wrap items-center justify-between gap-x-3 gap-y-1",
                  children: [U, L],
                })),
                (ei[53] = L),
                (ei[54] = O))
              : (O = ei[54]))
          let e_ = void 0 !== eb && null == eb
          ei[55] !== P ? ((W = () => P(null)), (ei[55] = P), (ei[56] = W)) : (W = ei[56])
          let eS = eh ?? null
          return (
            ei[57] !== i || ei[58] !== eS
              ? ((z = (0, t.jsx)(f.e, { alt: "", size: "md", name: i, src: eS })),
                (ei[57] = i),
                (ei[58] = eS),
                (ei[59] = z))
              : (z = ei[59]),
            ei[60] !== i
              ? ((G = (0, t.jsx)("span", { className: "truncate text-base font-medium", children: i })),
                (ei[60] = i),
                (ei[61] = G))
              : (G = ei[61]),
            ei[62] !== ef
              ? ((q = (0, t.jsx)("span", { className: "truncate text-sm font-normal text-secondary", children: ef })),
                (ei[62] = ef),
                (ei[63] = q))
              : (q = ei[63]),
            ei[64] !== G || ei[65] !== q
              ? ((Y = (0, t.jsxs)("span", { className: "flex min-w-0 flex-1 flex-col", children: [G, q] })),
                (ei[64] = G),
                (ei[65] = q),
                (ei[66] = Y))
              : (Y = ei[66]),
            ei[67] === Symbol.for("react.memo_cache_sentinel")
              ? (($ = (0, t.jsx)(p.uM3, {})), (ei[67] = $))
              : ($ = ei[67]),
            ei[68] !== z || ei[69] !== Y
              ? ((K = (0, t.jsxs)("span", { className: "flex w-full items-center gap-3", children: [z, Y, $] })),
                (ei[68] = z),
                (ei[69] = Y),
                (ei[70] = K))
              : (K = ei[70]),
            ei[71] !== N || ei[72] !== e_ || ei[73] !== W || ei[74] !== K
              ? ((H = (0, t.jsx)(v.t, {
                  variant: "outlined",
                  dividers: !1,
                  children: (0, t.jsx)(y.d, {
                    type: "button",
                    unstyled: !0,
                    focusRing: "native",
                    disabledAppearance: "unchanged",
                    className:
                      "relative flex w-full items-center gap-4 px-4 py-4 text-start hover:bg-secondary-ghost-hover disabled:cursor-default disabled:opacity-50 [&>span]:w-full",
                    disabled: N,
                    loading: e_,
                    onClick: W,
                    children: K,
                  }),
                })),
                (ei[71] = N),
                (ei[72] = e_),
                (ei[73] = W),
                (ei[74] = K),
                (ei[75] = H))
              : (H = ei[75]),
            ei[76] !== O || ei[77] !== H
              ? ((Q = (0, t.jsxs)("section", { className: "flex flex-col gap-3", children: [O, H] })),
                (ei[76] = O),
                (ei[77] = H),
                (ei[78] = Q))
              : (Q = ei[78]),
            ei[79] !== ej
              ? ((Z =
                  ej &&
                  (0, t.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children: (0, t.jsx)(o.A, {
                      id: "businessProfiles.workspaceDestination.saveFailed",
                      defaultMessage: "Couldn\u2019t save your choice. Select it again to retry.",
                    }),
                  })),
                (ei[79] = ej),
                (ei[80] = Z))
              : (Z = ei[80]),
            ei[81] !== eo || ei[82] !== eb
              ? ((J =
                  null != eo &&
                  (0, t.jsx)(m.$, {
                    color: "outlineGhost",
                    size: "formAction",
                    className: "self-start",
                    disabled: void 0 !== eb,
                    onClick: eo,
                    children: (0, t.jsx)(o.A, { ...w.W.back }),
                  })),
                (ei[81] = eo),
                (ei[82] = eb),
                (ei[83] = J))
              : (J = ei[83]),
            ei[84] === Symbol.for("react.memo_cache_sentinel")
              ? ((X = (0, t.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, t.jsx)(j.Rt, { initiator: "markdown_link_click", openTarget: "external-browser" }),
                })),
                (ei[84] = X))
              : (X = ei[84]),
            ei[85] !== ec ||
            ei[86] !== Q ||
            ei[87] !== Z ||
            ei[88] !== J ||
            ei[89] !== T ||
            ei[90] !== B ||
            ei[91] !== V
              ? ((ee = (0, t.jsxs)("div", {
                  className: "flex min-w-0 flex-col gap-6",
                  children: [T, B, V, Q, Z, ec, J, X],
                })),
                (ei[85] = ec),
                (ei[86] = Q),
                (ei[87] = Z),
                (ei[88] = J),
                (ei[89] = T),
                (ei[90] = B),
                (ei[91] = V),
                (ei[92] = ee))
              : (ee = ei[92]),
            ei[93] !== er || ei[94] !== ek || ei[95] !== ee || ei[96] !== I
              ? ((es = (0, t.jsx)(b.t, {
                  manager: null,
                  stepKey: "workspace",
                  showPreview: !1,
                  busy: ek,
                  onCancel: er,
                  title: I,
                  children: ee,
                })),
                (ei[93] = er),
                (ei[94] = ek),
                (ei[95] = ee),
                (ei[96] = I),
                (ei[97] = es))
              : (es = ei[97]),
            es
          )
        },
      },
    )
  },
  U7TT(e, s, i) {
    var t = i("SPnB"),
      a = i("Kwur"),
      n = i("g2p6")
    let l = {
      business_profile_marketing_email_opt_in: "businessProfileMarketingEmailOptIn",
      image_gen_enabled: "imageGenEnabled",
      instant_answers_enabled: "instantAnswersEnabled",
      task_suggestions_enabled: "taskSuggestionsEnabled",
      m3m: "m3mEnabled",
      m3m_opted_out: "m3mOptedOut",
      memory_in_search: "memoryInSearchEnabled",
      moonshine: "moonshineEnabled",
      sunshine: "sunshineEnabled",
      hive_referenced_in_internal_knowledge: "hiveReferencedInInternalKnowledge",
      voice_enabled: "voiceEnabled",
      file_library_auto_reference: "fileLibraryAutoReferenceEnabled",
      connector_search_enabled: "connectorSearchEnabled",
    }
    async function r(e, s, i, r, o) {
      if (e.get(n.Sk) !== s) return
      let c = e.get(t.chatGptAuthenticatedUserId$),
        d = e.query.snapshot(n.s6)
      if ((await d.cancel(), e.get(n.Sk) !== s || e.get(t.chatGptAuthenticatedUserId$) !== c)) return
      let u = l[i],
        f = d.getData()?.[u]
      ;(d.setData((e) => (null == e ? e : { ...e, [u]: r })),
        o?.refetchType === "none" && (await d.invalidate({ refetchType: "none" })))
      try {
        await a.Request.safePatch("/settings/account_user_setting", {
          additionalHeaders: { "ChatGPT-Account-ID": s },
          parameters: { query: { feature: i, value: r } },
        })
      } catch (e) {
        throw (
          d.setData((e) => (e?.[u] === r ? { ...e, [u]: f } : e)),
          o?.refetchType === "none" && (await d.invalidate({ refetchType: "none" })),
          e
        )
      }
      ;(e.get(n.Sk) === s && e.get(t.chatGptAuthenticatedUserId$) === c && o?.onSuccess?.(),
        await d.invalidate({ refetchType: o?.refetchType ?? "active" }))
    }
    i.d(
      s,
      {},
      {
        H: r,
        Y: async function (e, s, i) {
          ;(await r(e, s, "m3m", !1),
            i && (await r(e, s, "memory_in_search", !1)),
            await a.Request.safePost("/memories/about_you/summary/cache/delete", {
              additionalHeaders: { "ChatGPT-Account-ID": s },
              requestBody: { disableMemory: !0 },
            }))
        },
      },
    )
  },
  rs75(e, s, i) {
    let t = (0, i("xvF4").a)({
      name: "multicolor-briefcase-dark-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 2.666504, y: 2.678345, width: 26.666504, height: 25.333374 },
        visualBounds: { x: 2.666504, y: 2.678345, width: 26.666504, height: 25.333374 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#04BB9F",
            bounds: { x: 2.666504, y: 2.678345, width: 26.666504, height: 25.333374 },
            wideGamut: "color(display-p3 0.0157 0.7333 0.6235)",
          },
          {
            role: "fixed",
            color: "#FFE18A",
            bounds: { x: 13.333496, y: 18.713501, width: 5.333496, height: 3.291626 },
            wideGamut: "color(display-p3 1.0000 0.8824 0.5412)",
          },
          {
            role: "fixed",
            color: "#62D9C5",
            bounds: { x: 2.666504, y: 8.019531, width: 26.666504, height: 10.693848 },
            wideGamut: "color(display-p3 0.3843 0.8510 0.7725)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.666504, y: 2.678345, width: 26.666504, height: 25.333374 },
        center: { x: 15.999756, y: 15.345032 },
        insets: { top: 2.678345, right: 2.666992, bottom: 3.988281, left: 2.666504 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 15.999756, y: 15.345032 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.33333 8.01667c0-3 2.33334-5.33334 5.33334-5.33334h2.66666c3 0 5.33334 2.33334 5.33334 5.33334v1.33333h-2.66667v-1.33333c0-1.5-1.16667-2.66667-2.66667-2.66667h-2.66666c-1.5 0-2.66667 1.16667-2.66667 2.66667v1.33333h-2.66667v-1.33333z" fill="#04BB9F"/> <path d="M29.33333 14.4v8.28333c0 2.95-2.38333 5.33334-5.33333 5.33334h-16c-2.95 0-5.33333-2.38334-5.33333-5.33334v-8.28333h26.66666z" fill-rule="evenodd" clip-rule="evenodd" fill="#04BB9F"/> <path d="M18.66667 20.66667v-1.95h-5.33334v1.95c0 0.81666 0.51667 1.33333 1.33334 1.33333h2.66666c0.81667 0 1.33334-0.51667 1.33334-1.33333z" fill="#FFE18A"/> <path d="M5.91667 18.71667c-1.83334 0-3.25-1.3-3.25-2.95v-2.41667c0-2.98333 2.33333-5.33333 5.33333-5.33333h16c3 0 5.33333 2.35 5.33333 5.33333v2.41667c0 1.65-1.41666 2.95-3.25 2.95h-20.16666z" fill="#62D9C5"/>',
      ],
    })
    i.d(s, {}, { C: t })
  },
  Ca3c(e, s, i) {
    let t = (0, i("xvF4").a)({
      name: "multicolor-briefcase-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 2.666504, y: 2.678345, width: 26.666504, height: 25.333374 },
        visualBounds: { x: 2.666504, y: 2.678345, width: 26.666504, height: 25.333374 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#04BB9F",
            bounds: { x: 2.666504, y: 2.678345, width: 26.666504, height: 25.333374 },
            wideGamut: "color(display-p3 0.0157 0.7333 0.6235)",
          },
          {
            role: "fixed",
            color: "#FFEAA0",
            bounds: { x: 13.333496, y: 18.713501, width: 5.333496, height: 3.291626 },
            wideGamut: "color(display-p3 1.0000 0.9176 0.6275)",
          },
          {
            role: "fixed",
            color: "#77DAC8",
            bounds: { x: 2.666504, y: 8.019531, width: 26.666504, height: 10.693848 },
            wideGamut: "color(display-p3 0.4667 0.8549 0.7843)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.666504, y: 2.678345, width: 26.666504, height: 25.333374 },
        center: { x: 15.999756, y: 15.345032 },
        insets: { top: 2.678345, right: 2.666992, bottom: 3.988281, left: 2.666504 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 15.999756, y: 15.345032 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.33333 8.01667c0-3 2.33334-5.33334 5.33334-5.33334h2.66666c3 0 5.33334 2.33334 5.33334 5.33334v1.33333h-2.66667v-1.33333c0-1.5-1.16667-2.66667-2.66667-2.66667h-2.66666c-1.5 0-2.66667 1.16667-2.66667 2.66667v1.33333h-2.66667v-1.33333z" fill="#04BB9F"/> <path d="M29.33333 14.4v8.28333c0 2.95-2.38333 5.33334-5.33333 5.33334h-16c-2.95 0-5.33333-2.38334-5.33333-5.33334v-8.28333h26.66666z" fill-rule="evenodd" clip-rule="evenodd" fill="#04BB9F"/> <path d="M18.66667 20.66667v-1.95h-5.33334v1.95c0 0.81666 0.51667 1.33333 1.33334 1.33333h2.66666c0.81667 0 1.33334-0.51667 1.33334-1.33333z" fill="#FFEAA0"/> <path d="M5.91667 18.71667c-1.83334 0-3.25-1.3-3.25-2.95v-2.41667c0-2.98333 2.33333-5.33333 5.33333-5.33333h16c3 0 5.33333 2.35 5.33333 5.33333v2.41667c0 1.65-1.41666 2.95-3.25 2.95h-20.16666z" fill="#77DAC8"/>',
      ],
    })
    i.d(s, {}, { K: t })
  },
  qLqu(e, s, i) {
    let t = (0, i("xvF4").a)({
      name: "multicolor-verified-checkmark-light-48",
      canvas: {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        frame: { x: 0, y: 0, width: 48, height: 48 },
        inkBounds: { x: 5.367676, y: 3.996582, width: 37.264648, height: 40.007324 },
        visualBounds: { x: 5.367676, y: 3.996582, width: 37.264648, height: 40.007324 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#00B1FF",
            bounds: { x: 5.367676, y: 3.996582, width: 37.264648, height: 40.007324 },
            wideGamut: "color(display-p3 0.0000 0.6941 1.0000)",
          },
          {
            role: "fixed",
            color: "#FFFFFF",
            bounds: { x: 15.838867, y: 16.153809, width: 16.076172, height: 15.692871 },
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 5.367676, y: 3.996582, width: 37.264648, height: 40.007324 },
        center: { x: 24, y: 24.000244 },
        insets: { top: 3.996582, right: 5.367676, bottom: 3.996094, left: 5.367676 },
        anchors: { frame: { x: 24, y: 24 }, ink: { x: 24, y: 24.000244 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M24 4c3.7 0 6.95 2.075 8.6 5.125 3.45-0.1 6.875 1.65 8.725 4.875 1.85 3.225 1.675 7.05-0.15 10 1.825 2.95 2 6.775 0.15 10-1.85 3.225-5.275 4.975-8.725 4.875-1.65 3.05-4.875 5.125-8.6 5.125-3.725 0-6.95-2.075-8.6-5.125-3.45 0.1-6.875-1.65-8.725-4.875-1.85-3.225-1.675-7.05 0.15-10-1.825-2.95-2-6.775-0.15-10 1.85-3.225 5.275-4.975 8.725-4.875 1.65-3.05 4.9-5.125 8.6-5.125z" fill="#00B1FF"/> <path d="M28.225 17.075c0.6-0.925 1.825-1.2 2.75-0.6 0.95 0.575 1.225 1.825 0.625 2.75l-7.05 11.125c-0.075 0.125-0.2 0.325-0.325 0.5-0.15 0.175-0.425 0.5-0.9 0.75-0.55 0.275-1.175 0.325-1.775 0.15-0.5-0.15-0.85-0.425-1-0.575-0.175-0.15-0.325-0.325-0.425-0.425l-3.75-4.075c-0.75-0.825-0.7-2.1 0.1-2.825 0.825-0.75 2.1-0.7 2.825 0.1l2.725 2.95 6.2-9.825z" fill="white"/>',
      ],
    })
    i.d(s, {}, { E: t })
  },
}
//# sourceMappingURL=376378.93c6af5000.js.map
