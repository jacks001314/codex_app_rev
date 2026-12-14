export const __rspack_esm_ids = [385541]
export const __webpack_modules__ = {
  FTY8(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      r = i("RqCy"),
      n = i("mBJV"),
      l = i("rs75"),
      o = i("Ca3c"),
      c = i("Qj3r"),
      d = i("PGrW"),
      u = i("AApV"),
      m = i("Uokk"),
      f = i("CLax"),
      b = i("SPnB"),
      h = i("Kwur"),
      p = i("MM0V"),
      x = i("ygO2"),
      v = i("ZtSy"),
      y = i("HOLv"),
      g = i("AKNp"),
      j = i("yGJW"),
      _ = i("OWtl"),
      A = i("hZax"),
      w = i("rvFo"),
      P = i("a6Zv"),
      S = i("f0dk"),
      M = i("KQ1R"),
      k = i("ho5V")
    let N = {
        invite_sent: "business_hub_invite_admins",
        claim_pending: "business_hub_claim_pending",
        claim_verified: "business_hub_claim_verified",
      },
      I = "https://chatgpt.com/team-sign-up",
      C = (0, r.vU)(_.u, (e) => ({
        queryKey: ["offer-configuration", e],
        queryFn: ({ signal: s }) => h.Request.safeGet("/v1/offer-configuration", { expectedIdentity: e, signal: s }),
        staleTime: w.D.FIVE_MINUTES,
        retry: !1,
      }))
    function E(e) {
      let s,
        i,
        n,
        l,
        o,
        m,
        b,
        h = (0, a.c)(21),
        { identity: p, profileId: x, creation: v } = e,
        y = (0, r.gh)(_.u),
        g = (0, u.useRef)(null),
        { accountId: j, userId: A } = p,
        w = (0, d.L7)((0, r.yv)(k.O9))
      h[0] !== j || h[1] !== y.query
        ? ((s = y.query.getOptions(f._k, j)), (h[0] = j), (h[1] = y.query), (h[2] = s))
        : (s = h[2])
      let P = s
      h[3] !== P
        ? ((i = { ...P, staleTime: P.staleTime, retryOnMount: !1, refetchOnMount: F }), (h[3] = P), (h[4] = i))
        : (i = h[4])
      let { isFetchedAfterMount: S } = (0, c.I)(i)
      h[5] !== j || h[6] !== x || h[7] !== A
        ? ((n = { accountId: j, userId: A, profileId: x }), (h[5] = j), (h[6] = x), (h[7] = A), (h[8] = n))
        : (n = h[8])
      let { data: N, isFetching: I, isError: C } = (0, r.S2)(k.mK, n),
        E = I || C || N?.workspace_adoption != null,
        B = S && !E && w?.personal === !0 && !w.hasDestination
      h[9] !== j || h[10] !== x || h[11] !== A
        ? ((l = ["business-profiles", j, x, "workspace-offer", A]),
          (o = (e) => {
            let { signal: s } = e
            return (0, M.v)(
              x,
              {
                mode: "owner",
                accountId: j,
                userId: A,
                authRecovery: "passive",
                cache: "no-store",
                query: { projection: "dashboard" },
              },
              s,
            )
          }),
          (h[9] = j),
          (h[10] = x),
          (h[11] = A),
          (h[12] = l),
          (h[13] = o))
        : ((l = h[12]), (o = h[13]))
      let G = B && !1
      h[14] !== l || h[15] !== o || h[16] !== G
        ? ((m = {
            queryKey: l,
            queryFn: o,
            enabled: G,
            staleTime: 1 / 0,
            retry: !1,
            gcTime: 0,
            refetchOnWindowFocus: !1,
          }),
          (h[14] = l),
          (h[15] = o),
          (h[16] = G),
          (h[17] = m))
        : (m = h[17])
      let { data: U, isSuccess: O, isFetching: z } = (0, c.I)(m)
      return B
        ? (h[18] !== v || h[19] !== p
            ? ((b = v
                ? (0, t.jsx)(T, {})
                : (0, t.jsx)(R, { lastPresentationRef: g, identity: p, placement: "claim_verified" })),
              (h[18] = v),
              (h[19] = p),
              (h[20] = b))
            : (b = h[20]),
          b)
        : null
    }
    function F(e) {
      return "error" !== e.state.status && "always"
    }
    function T() {
      let e,
        s = (0, a.c)(2),
        i = (0, r.gh)(_.u)
      return (
        s[0] !== i ? ((e = (0, t.jsx)(B, { onActivate: () => (0, k.jC)(i) })), (s[0] = i), (s[1] = e)) : (e = s[1]),
        e
      )
    }
    function R(e) {
      let s,
        i,
        c,
        d,
        f,
        b,
        h,
        g,
        A,
        w,
        S,
        M,
        E,
        F,
        T = (0, a.c)(35),
        { lastPresentationRef: R, identity: G, placement: U } = e,
        O = (0, r.gh)(_.u),
        z = (0, P.Y)(),
        L = N[U],
        { data: q, isSuccess: D } = (0, r.S2)(C, G),
        V = D && q.offer?.id === "chatgptteamplan"
      T[0] !== O || T[1] !== L
        ? ((s = (e) => {
            ;(0, j.yy)(O, n.Yvh, {
              action: e,
              sourceLocation: L,
              ctaVariant: "CHATGPT_SUBSCRIPTION_UPSELL_CTA_VARIANT_TRY_BUSINESS",
              ctaTargetPlan: "CHATGPT_SUBSCRIPTION_UPSELL_CTA_TARGET_PLAN_TEAM",
            })
          }),
          (T[0] = O),
          (T[1] = L),
          (T[2] = s))
        : (s = T[2])
      let K = s
      T[3] !== K ? ((i = () => K("CHATGPT_SUBSCRIPTION_UPSELL_ACTION_PRESENTED")), (T[3] = K), (T[4] = i)) : (i = T[4])
      let $ = (0, u.useEffectEvent)(i)
      T[5] !== G || T[6] !== U || T[7] !== V
        ? ((c = V ? JSON.stringify([G.accountId, G.userId, U]) : null), (T[5] = G), (T[6] = U), (T[7] = V), (T[8] = c))
        : (c = T[8])
      let W = c
      if (
        (T[9] !== R || T[10] !== $ || T[11] !== W
          ? ((d = () => {
              ;(null != W && R.current !== W && $(), (R.current = W))
            }),
            (T[9] = R),
            (T[10] = $),
            (T[11] = W),
            (T[12] = d))
          : (d = T[12]),
        T[13] !== R || T[14] !== W ? ((f = [R, W]), (T[13] = R), (T[14] = W), (T[15] = f)) : (f = T[15]),
        (0, u.useEffect)(d, f),
        !V)
      )
        return null
      T[16] !== K || T[17] !== O
        ? ((b = () => {
            ;((0, k.jC)(O), K("CHATGPT_SUBSCRIPTION_UPSELL_ACTION_ACTIVATED"))
          }),
          (T[16] = K),
          (T[17] = O),
          (T[18] = b))
        : (b = T[18])
      let Q = b
      if ("claim_verified" === U) {
        let e
        return (T[19] !== Q ? ((e = (0, t.jsx)(B, { onActivate: Q })), (T[19] = Q), (T[20] = e)) : (e = T[20]), e)
      }
      let Y = z ? l.C : o.K
      return (
        T[21] !== Y
          ? ((h = (0, t.jsx)(y.I, { asset: Y, className: "size-8 shrink-0" })), (T[21] = Y), (T[22] = h))
          : (h = T[22]),
        T[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, t.jsx)("h3", {
              className: "font-medium text-default",
              children: (0, t.jsx)(m.A, {
                id: "businessProfiles.members.businessUpsell.title",
                defaultMessage: "Doing work as a team?",
              }),
            })),
            (T[23] = g))
          : (g = T[23]),
        T[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                g,
                (0, t.jsx)("p", {
                  className: "mt-1 text-secondary",
                  children: (0, t.jsx)(m.A, {
                    id: "businessProfiles.members.businessUpsell.description",
                    defaultMessage: "Switch to ChatGPT Business to share company context and tools.",
                  }),
                }),
              ],
            })),
            (T[24] = A))
          : (A = T[24]),
        T[25] !== h
          ? ((w = (0, t.jsxs)("div", {
              className: "flex min-w-0 flex-1 basis-52 items-center gap-4",
              children: [h, A],
            })),
            (T[25] = h),
            (T[26] = w))
          : (w = T[26]),
        T[27] !== Q
          ? ((S = (e) =>
              (0, t.jsx)(v.G, {
                ...e,
                appearance: "button",
                href: I,
                initiator: "external_link",
                openTarget: "external-browser",
                onActivate: Q,
              })),
            (T[27] = Q),
            (T[28] = S))
          : (S = T[28]),
        T[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, t.jsx)(m.A, {
              id: "businessProfiles.members.businessUpsell.cta",
              defaultMessage: "Try Business",
            })),
            (T[29] = M))
          : (M = T[29]),
        T[30] !== S
          ? ((E = (0, t.jsx)(x.z, {
              color: "primary",
              size: "dialogAction",
              radius: "full",
              href: I,
              renderLink: S,
              children: M,
            })),
            (T[30] = S),
            (T[31] = E))
          : (E = T[31]),
        T[32] !== w || T[33] !== E
          ? ((F = (0, t.jsx)(p.l, {
              variant: "insetNotice",
              content: (0, t.jsxs)("div", { className: "flex flex-wrap items-center gap-4", children: [w, E] }),
            })),
            (T[32] = w),
            (T[33] = E),
            (T[34] = F))
          : (F = T[34]),
        F
      )
    }
    function B(e) {
      let s,
        i,
        r,
        n = (0, a.c)(4),
        { onActivate: l } = e
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)(m.A, {
              id: "businessProfiles.claimSuccess.businessPlan",
              defaultMessage: "Upgrade to a ChatGPT Business plan",
            })),
            (i = (0, t.jsx)(m.A, {
              id: "businessProfiles.claimSuccess.businessPlanSubtitle",
              defaultMessage: "Work with your team and manage billing in a secure workspace.",
            })),
            (n[0] = s),
            (n[1] = i))
          : ((s = n[0]), (i = n[1])),
        n[2] !== l
          ? ((r = (0, t.jsx)(S.Oj, { href: I, onActivate: l, title: s, subtitle: i })), (n[2] = l), (n[3] = r))
          : (r = n[3]),
        r
      )
    }
    i.d(
      s,
      {},
      {
        D: function (e) {
          let s,
            i = (0, a.c)(16),
            { placement: n, profileId: l } = e,
            o = (0, d.L7)((0, r.yv)(b.chatGptAuthenticatedAccountId$)),
            c = (0, d.L7)((0, r.yv)(b.chatGptAuthenticatedUserId$)),
            m = (0, u.useRef)(null),
            f = (0, d.L7)((0, r.yv)(b.MS)),
            h = (0, A.cn)(),
            p = (0, d.No)((0, r.yv)(null == l ? k.O9 : null))
          if (
            null == o ||
            null == c ||
            !f ||
            h.isLoading ||
            !(0, g.ku)(h, "creation" === n ? "business_hub_creation" : N[n])
          )
            return null
          if (null != l) {
            let e, s, a
            ;(i[0] !== o || i[1] !== l || i[2] !== c
              ? ((e = JSON.stringify([o, c, l])), (i[0] = o), (i[1] = l), (i[2] = c), (i[3] = e))
              : (e = i[3]),
              i[4] !== o || i[5] !== c
                ? ((s = { accountId: o, userId: c }), (i[4] = o), (i[5] = c), (i[6] = s))
                : (s = i[6]))
            let r = "creation" === n
            return (
              i[7] !== l || i[8] !== e || i[9] !== s || i[10] !== r
                ? ((a = (0, t.jsx)(E, { identity: s, profileId: l, creation: r }, e)),
                  (i[7] = l),
                  (i[8] = e),
                  (i[9] = s),
                  (i[10] = r),
                  (i[11] = a))
                : (a = i[11]),
              a
            )
          }
          return "upgrade" !== (0, k.kr)(p, void 0)
            ? null
            : (i[12] !== o || i[13] !== n || i[14] !== c
                ? ((s =
                    "creation" === n
                      ? (0, t.jsx)(T, {})
                      : (0, t.jsx)(R, { lastPresentationRef: m, identity: { accountId: o, userId: c }, placement: n })),
                  (i[12] = o),
                  (i[13] = n),
                  (i[14] = c),
                  (i[15] = s))
                : (s = i[15]),
              s)
        },
        Z: function (e) {
          let s,
            i,
            n,
            l,
            o,
            c = (0, a.c)(13),
            { offer: f, onLeaveInvite: h } = e,
            v = (0, d.L7)((0, r.yv)(b.chatGptAuthenticatedAccountId$)),
            y = (0, d.L7)((0, r.yv)(b.chatGptAuthenticatedUserId$)),
            j = (0, d.L7)((0, r.yv)(b.MS)),
            _ = (0, A.cn)(),
            w = (0, u.useRef)(null)
          if (null == v || null == y || null == f) return null
          if ("upgrade" === f) {
            let e
            return (
              c[0] !== v || c[1] !== j || c[2] !== _ || c[3] !== y
                ? ((e =
                    j && !_.isLoading && (0, g.ku)(_, N.invite_sent)
                      ? (0, t.jsx)(R, {
                          lastPresentationRef: w,
                          identity: { accountId: v, userId: y },
                          placement: "invite_sent",
                        })
                      : null),
                  (c[0] = v),
                  (c[1] = j),
                  (c[2] = _),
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
                  children: (0, t.jsx)(m.A, { ...k.UZ.title }),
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
                      children: (0, t.jsx)(m.A, {
                        id: "businessProfiles.members.moveWorkspace.description",
                        defaultMessage:
                          "Workspace admins will get access to your profile. Anyone who hasn\u2019t accepted an invitation may need a new one after the move.",
                      }),
                    }),
                  ],
                })),
                (c[6] = i))
              : (i = c[6]),
            c[7] !== f || c[8] !== h
              ? ((n = () => {
                  ;(h(), f.connect())
                }),
                (c[7] = f),
                (c[8] = h),
                (c[9] = n))
              : (n = c[9]),
            c[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, t.jsx)(m.A, {
                  id: "businessProfiles.members.moveWorkspace.action",
                  defaultMessage: "Choose workspace",
                })),
                (c[10] = l))
              : (l = c[10]),
            c[11] !== n
              ? ((o = (0, t.jsx)(p.l, {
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
                        onClick: n,
                        children: l,
                      }),
                    ],
                  }),
                })),
                (c[11] = n),
                (c[12] = o))
              : (o = c[12]),
            o
          )
        },
      },
    )
  },
  JB4k(e, s, i) {
    var t = i("IIpH")
    i.d(s, { k: () => t.kB })
  },
  f0dk(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      r = i("qLqu"),
      n = i("fo2r"),
      l = i("AApV"),
      o = i("Uokk"),
      c = i("CWeU"),
      d = i("ygO2"),
      u = i("fUne"),
      m = i("ZtSy"),
      f = i("HOLv"),
      b = i("bVeK"),
      h = i("Qg7S"),
      p = i("OMIV"),
      x = i("iC84"),
      v = i("Gnfq"),
      y = i("JB4k")
    function g(e) {
      let s,
        i,
        r = (0, a.c)(10),
        { href: n, onActivate: o, title: c, subtitle: d } = e,
        u = (0, l.useId)(),
        f = `${u}-subtitle`
      return (
        r[0] !== u || r[1] !== d || r[2] !== c
          ? ((s = (0, t.jsx)(j, { id: u, title: c, subtitle: d })), (r[0] = u), (r[1] = d), (r[2] = c), (r[3] = s))
          : (s = r[3]),
        r[4] !== n || r[5] !== u || r[6] !== o || r[7] !== f || r[8] !== s
          ? ((i = (0, t.jsx)(m.G, {
              "aria-labelledby": u,
              "aria-describedby": f,
              href: n,
              initiator: "external_link",
              openTarget: "external-browser",
              appearance: "inherit",
              underline: "none",
              className:
                "flex w-full cursor-interaction items-center justify-between gap-4 py-4 text-start focus-visible:outline-ring",
              onActivate: o,
              children: s,
            })),
            (r[4] = n),
            (r[5] = u),
            (r[6] = o),
            (r[7] = f),
            (r[8] = s),
            (r[9] = i))
          : (i = r[9]),
        i
      )
    }
    function j(e) {
      let s,
        i,
        r,
        n,
        l,
        o = (0, a.c)(12),
        { id: c, title: d, subtitle: u } = e
      o[0] !== c || o[1] !== d
        ? ((s = (0, t.jsx)("span", { id: c, children: d })), (o[0] = c), (o[1] = d), (o[2] = s))
        : (s = o[2])
      let m = `${c}-subtitle`
      return (
        o[3] !== u || o[4] !== m
          ? ((i = (0, t.jsx)("span", { id: m, className: "text-sm leading-5 text-secondary", children: u })),
            (o[3] = u),
            (o[4] = m),
            (o[5] = i))
          : (i = o[5]),
        o[6] !== s || o[7] !== i
          ? ((r = (0, t.jsxs)("span", { className: "flex min-w-0 flex-col", children: [s, i] })),
            (o[6] = s),
            (o[7] = i),
            (o[8] = r))
          : (r = o[8]),
        o[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, t.jsx)(b.j1b, { className: "shrink-0" })), (o[9] = n))
          : (n = o[9]),
        o[10] !== r ? ((l = (0, t.jsxs)(t.Fragment, { children: [r, n] })), (o[10] = r), (o[11] = l)) : (l = o[11]),
        l
      )
    }
    i.d(
      s,
      {},
      {
        Cm: function (e) {
          let s,
            i = (0, a.c)(3),
            { completion: r, name: n } = e
          return (
            i[0] !== r || i[1] !== n
              ? ((s =
                  "claim" === r
                    ? (0, t.jsx)(o.A, {
                        id: "businessProfiles.claimSuccess.title",
                        defaultMessage: "You\u2019ve claimed {name}",
                        values: { name: n },
                      })
                    : (0, t.jsx)(o.A, {
                        id: "businessProfiles.creation.completed.title",
                        defaultMessage: "You\u2019ve created {name}",
                        values: { name: n },
                      })),
                (i[0] = r),
                (i[1] = n),
                (i[2] = s))
              : (s = i[2]),
            s
          )
        },
        Oj: g,
        UM: function (e) {
          let s,
            i,
            n,
            l,
            o = (0, a.c)(8),
            { title: c, description: d } = e
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, t.jsx)(y.k, {
                  order: 0,
                  children: (0, t.jsx)("div", {
                    className: "flex justify-center",
                    "aria-hidden": "true",
                    children: (0, t.jsx)(f.I, { asset: r.E, className: "size-20" }),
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
              ? ((n = d && (0, t.jsx)(u.rr, { className: "text-center text-base text-secondary", children: d })),
                (o[3] = d),
                (o[4] = n))
              : (n = o[4]),
            o[5] !== i || o[6] !== n
              ? ((l = (0, t.jsxs)(t.Fragment, {
                  children: [s, (0, t.jsxs)(y.k, { className: "flex flex-col gap-1.5", order: 0, children: [i, n] })],
                })),
                (o[5] = i),
                (o[6] = n),
                (o[7] = l))
              : (l = o[7]),
            l
          )
        },
        Um: function (e) {
          let s,
            i,
            r,
            u,
            m,
            f,
            b,
            _,
            A,
            w,
            P,
            S,
            M,
            k,
            N,
            I,
            C,
            E,
            F,
            T,
            R = (0, a.c)(55),
            {
              children: B,
              marketingEmailChoice: G,
              onManageProfile: U,
              profileId: O,
              pendingCreation: z,
              agentCompletion: L,
            } = e,
            q = void 0 !== z && z,
            D = (0, n._U)(p.JW, x.iL) && !q,
            V = (0, n.Ul)(p.M9),
            K = (0, n.Ul)(p.RS),
            $ = (0, n.Ul)(c.PO),
            W = (0, l.useRef)(!1),
            [Q, Y] = (0, l.useState)(!1)
          ;(R[0] !== D || R[1] !== L || R[2] !== $ || R[3] !== V || R[4] !== K || R[5] !== U
            ? ((s = () => {
                if (
                  !D ||
                  !L ||
                  !U ||
                  !V ||
                  K ||
                  $.authLoading ||
                  "chatgpt" !== $.authMethod ||
                  !0 !== $.hasChatGptToken ||
                  !$.authenticatedUserId ||
                  !$.authenticatedAccountId
                )
                  return
                let e = () => {
                  let { user: e } = V.getContext()
                  !W.current &&
                    "Ready" === V.loadingStatus &&
                    e.userID === $.authenticatedUserId &&
                    e.custom?.account_id === $.authenticatedAccountId &&
                    (0, h.z)(V) &&
                    ((W.current = !0),
                    !0 === V.getLayer("907495264").get("skip_confirmation", !1) && (Y(!0), U("agent", L)))
                }
                return (
                  e(),
                  V.on("values_updated", e),
                  () => {
                    V.off("values_updated", e)
                  }
                )
              }),
              (i = [D, L, $, V, K, U]),
              (R[0] = D),
              (R[1] = L),
              (R[2] = $),
              (R[3] = V),
              (R[4] = K),
              (R[5] = U),
              (R[6] = s),
              (R[7] = i))
            : ((s = R[6]), (i = R[7])),
            (0, l.useLayoutEffect)(s, i))
          let J = (0, l.useId)(),
            Z = (0, l.useId)()
          if (Q) return null
          R[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, t.jsx)(o.A, {
                id: "businessProfiles.claimSuccess.manage",
                defaultMessage: "Manage your business",
              })),
              (R[8] = r))
            : (r = R[8])
          let H = r
          R[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (0, t.jsx)(o.A, {
                id: "businessProfiles.claimSuccess.agent",
                defaultMessage: "Get ready to chat with customers",
              })),
              (R[9] = u))
            : (u = R[9])
          let X = u
          R[10] !== D
            ? ((m = D
                ? (0, t.jsx)(o.A, {
                    id: "businessProfiles.claimSuccess.reviewAgent",
                    defaultMessage: "Review your business agent",
                  })
                : (0, t.jsx)(o.A, {
                    id: "businessProfiles.claimSuccess.goToProfile",
                    defaultMessage: "Go to business overview",
                  })),
              (R[10] = D),
              (R[11] = m))
            : (m = R[11])
          let ee = m
          R[12] !== D || R[13] !== J || R[14] !== U
            ? ((f =
                D &&
                (0, t.jsx)("button", {
                  "aria-labelledby": J,
                  "aria-describedby": `${J}-subtitle`,
                  type: "button",
                  className:
                    "flex w-full cursor-interaction items-center justify-between gap-4 py-4 text-start focus-visible:outline-ring",
                  disabled: !U,
                  onClick: () => U?.("agent"),
                  children: (0, t.jsx)(j, {
                    id: J,
                    title: X,
                    subtitle: (0, t.jsx)(o.A, {
                      id: "businessProfiles.claimSuccess.agentSubtitle",
                      defaultMessage: "Review your business agent before it goes live.",
                    }),
                  }),
                })),
              (R[12] = D),
              (R[13] = J),
              (R[14] = U),
              (R[15] = f))
            : (f = R[15])
          let es = `${Z}-subtitle`,
            ei = !U
          ;(R[16] !== U ? ((b = () => U?.("insights")), (R[16] = U), (R[17] = b)) : (b = R[17]),
            R[18] === Symbol.for("react.memo_cache_sentinel")
              ? ((_ = (0, t.jsx)(o.A, {
                  id: "businessProfiles.claimSuccess.manageSubtitle",
                  defaultMessage: "View insights, add products, and keep your info up to date.",
                })),
                (R[18] = _))
              : (_ = R[18]),
            R[19] !== Z
              ? ((A = (0, t.jsx)(j, { id: Z, title: H, subtitle: _ })), (R[19] = Z), (R[20] = A))
              : (A = R[20]),
            R[21] !== Z || R[22] !== b || R[23] !== A || R[24] !== es || R[25] !== ei
              ? ((w = (0, t.jsx)("button", {
                  "aria-labelledby": Z,
                  "aria-describedby": es,
                  type: "button",
                  className:
                    "flex w-full cursor-interaction items-center justify-between gap-4 py-4 text-start focus-visible:outline-ring",
                  disabled: ei,
                  onClick: b,
                  children: A,
                })),
                (R[21] = Z),
                (R[22] = b),
                (R[23] = A),
                (R[24] = es),
                (R[25] = ei),
                (R[26] = w))
              : (w = R[26]),
            R[27] !== O
              ? ((P = O ? (0, v.ND)(O, !0) : "https://ads.openai.com/#ad-credit"), (R[27] = O), (R[28] = P))
              : (P = R[28]),
            R[29] === Symbol.for("react.memo_cache_sentinel")
              ? ((S = (0, t.jsx)(o.A, {
                  id: "businessProfiles.claimSuccess.advertisingCredit",
                  defaultMessage: "Get $500 in advertising credit",
                })),
                (M = (0, t.jsx)(o.A, {
                  id: "businessProfiles.claimSuccess.adsSubtitle",
                  defaultMessage: "Start advertising with ChatGPT Ads.",
                })),
                (R[29] = S),
                (R[30] = M))
              : ((S = R[29]), (M = R[30])),
            R[31] !== P
              ? ((k = (0, t.jsx)(g, { href: P, title: S, subtitle: M })), (R[31] = P), (R[32] = k))
              : (k = R[32]),
            R[33] !== B || R[34] !== w || R[35] !== k || R[36] !== f
              ? ((N = (0, t.jsxs)(y.k, {
                  className: "flex flex-col divide-y divide-border rounded-2xl border border-default px-4",
                  order: 1,
                  children: [f, w, k, B],
                })),
                (R[33] = B),
                (R[34] = w),
                (R[35] = k),
                (R[36] = f),
                (R[37] = N))
              : (N = R[37]))
          let et = q ? "mt-auto md:mt-0" : void 0,
            ea = !U
          return (
            R[38] !== D || R[39] !== U
              ? ((I = () => U?.(D ? "agent" : "insights")), (R[38] = D), (R[39] = U), (R[40] = I))
              : (I = R[40]),
            R[41] !== ee || R[42] !== q
              ? ((C = q
                  ? (0, t.jsx)(o.A, {
                      id: "businessProfiles.creation.completed.goToOverview",
                      defaultMessage: "Go to business overview",
                    })
                  : ee),
                (R[41] = ee),
                (R[42] = q),
                (R[43] = C))
              : (C = R[43]),
            R[44] !== ea || R[45] !== I || R[46] !== C
              ? ((E = (0, t.jsx)(d.$, {
                  className: "w-full",
                  color: "primary",
                  size: "formAction",
                  radius: "full",
                  disabled: ea,
                  onClick: I,
                  children: C,
                })),
                (R[44] = ea),
                (R[45] = I),
                (R[46] = C),
                (R[47] = E))
              : (E = R[47]),
            R[48] !== G || R[49] !== et || R[50] !== E
              ? ((F = (0, t.jsxs)(y.k, { order: 2, className: et, children: [G, E] })),
                (R[48] = G),
                (R[49] = et),
                (R[50] = E),
                (R[51] = F))
              : (F = R[51]),
            R[52] !== N || R[53] !== F
              ? ((T = (0, t.jsxs)(t.Fragment, { children: [N, F] })), (R[52] = N), (R[53] = F), (R[54] = T))
              : (T = R[54]),
            T
          )
        },
      },
    )
  },
  yai7(e, s, i) {
    var t = i("zoXj"),
      a = i("meUz"),
      r = i("ASxG"),
      n = i("GECF"),
      l = i("Kwur"),
      o = i("eShZ"),
      c = i("C1dV"),
      d = i("W7Gu")
    let u = r.Ikc({ error: r.Ikc({ code: r.euz("unknown_parameter"), param: r.euz("tenant_management_capability") }) })
    i.d(
      s,
      {},
      {
        G: function (e, s, i, r, m) {
          return (0, t.j)({
            queryKey:
              null == r
                ? ["business-profiles", e, s, "members", i ? "v2" : "v1"]
                : [...(0, c.L)(r, s), "members", i ? "v2" : "v1"],
            queryFn: async (t) => {
              let { signal: d } = t,
                f = async (t) => {
                  let n = await l.Request.safeGet(
                    i
                      ? "/chat/frontend/v2/business-profiles/{business_profile_id}/members"
                      : "/chat/frontend/v1/business-profiles/{business_profile_id}/members",
                    {
                      additionalHeaders: {
                        "ChatGPT-Account-ID": e,
                        "x-openai-use-sheep": "1",
                        ...(null == r ? {} : { [a.zBc]: e }),
                      },
                      parameters: {
                        path: { business_profile_id: s },
                        ...(null != r && { query: (0, c.C0)(r) }),
                        ...(null == r && t && { query: { tenant_management_capability: "v1" } }),
                      },
                      expectedIdentity: r,
                      expectedErrorStatuses: [400, 401, 403, 404, 409, 422],
                      signal: d,
                    },
                  )
                  return { ...n, members: n.members.map((e) => ({ ...e, status: e.status ?? "active" })) }
                }
              try {
                try {
                  return await f(null == r)
                } catch (e) {
                  if (
                    null == r &&
                    (function (e) {
                      if (!o.FetchError.hasStatus(e, 400)) return !1
                      try {
                        return u.safeParse(JSON.parse(e.message)).success
                      } catch {
                        return !1
                      }
                    })(e)
                  )
                    return await f(!1)
                  throw e
                }
              } catch (e) {
                throw (o.FetchError.hasStatus(e, 401, 403, 404) && ((0, n.A9)(t), await m?.()), e)
              }
            },
            retry: !1,
            ...d.I,
            staleTime: 3e5,
            gcTime: 9e5,
          })
        },
        I: "335596214",
      },
    )
  },
  dwvY(e, s, i) {
    var t = i("alUj"),
      a = i("niyd"),
      r = i("Qj3r"),
      n = i("V6y6"),
      l = i("wBBm"),
      o = i("on57"),
      c = i("fo2r"),
      d = i("AApV"),
      u = i("VsZQ"),
      m = i("Uokk"),
      f = i("H5Qk"),
      b = i("To5n"),
      h = i("ASxG"),
      p = i("h6fL"),
      x = i("GECF"),
      v = i("Kwur"),
      y = i("LhhH"),
      g = i("MM0V"),
      j = i("fUne"),
      _ = i("mUDD"),
      A = i("MrQ5"),
      w = i("bVeK"),
      P = i("F0xz"),
      S = i("OWtl"),
      M = i("OMIV"),
      k = i("soaw"),
      N = i("eShZ"),
      I = i("iC84"),
      C = i("DcBU"),
      E = i("bOSa"),
      F = i("ty20"),
      T = i("FTY8"),
      R = i("Oklx"),
      B = i("yai7"),
      G = i("vjY3")
    let U = h.Ikc({ access_remains: h.zMY().nullable().optional() }),
      O = h.Ikc({ error: h.Ikc({ code: h.euz("unknown_parameter"), param: h.euz("expected_roster_revision") }) })
    function z(e) {
      return N.FetchError.hasStatus(e, 409) && "business_profile_members_last_effective_admin" === e.errorCode
    }
    function L(e) {
      let s,
        i,
        n,
        l,
        o,
        c = (0, a.c)(19),
        { adminView: d, profileId: m, membersV2Ready: f } = e,
        b = (0, u.A)()
      c[0] !== d || c[1] !== f || c[2] !== m
        ? ((s = (0, B.G)(d.accountId, m, f, d)), (c[0] = d), (c[1] = f), (c[2] = m), (c[3] = s))
        : (s = c[3])
      let { data: h, error: p, isError: x, refetch: v } = (0, r.I)(s)
      if (x) {
        let e, s
        return (
          c[4] !== v ? ((e = () => void v()), (c[4] = v), (c[5] = e)) : (e = c[5]),
          c[6] !== p || c[7] !== e
            ? ((s = (0, t.jsx)(G.iM, { readOnly: !0, error: p, onRetry: e })), (c[6] = p), (c[7] = e), (c[8] = s))
            : (s = c[8]),
          s
        )
      }
      if (null == h) {
        let e
        return (
          c[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(R.Bz, { variant: "members", readOnly: !0 })), (c[9] = e))
            : (e = c[9]),
          e
        )
      }
      return (
        c[10] !== b ? ((i = b.formatMessage(Q.members)), (c[10] = b), (c[11] = i)) : (i = c[11]),
        c[12] !== h.members ? ((n = h.members.map(q)), (c[12] = h.members), (c[13] = n)) : (n = c[13]),
        c[14] !== n ? ((l = (0, t.jsx)("ul", { children: n })), (c[14] = n), (c[15] = l)) : (l = c[15]),
        c[16] !== i || c[17] !== l
          ? ((o = (0, t.jsx)("section", { "aria-label": i, children: l })), (c[16] = i), (c[17] = l), (c[18] = o))
          : (o = c[18]),
        o
      )
    }
    function q(e) {
      return (0, t.jsx)(K, { member: e }, e.id)
    }
    function D(e) {
      let s,
        i,
        f,
        h,
        p,
        A,
        G,
        L,
        q,
        D,
        Y,
        J,
        Z,
        H,
        X,
        ee,
        es,
        ei,
        et,
        ea,
        er,
        en,
        el,
        eo = (0, a.c)(128),
        { accountId: ec, profileId: ed, membersV2Ready: eu, headerInvite: em, offer: ef, dialogOnly: eb } = e,
        eh = (0, c.gh)(S.u),
        ep = (0, u.A)(),
        ex = (0, c._U)(M.JW, "2104211191"),
        ev = (0, b.Zp)(),
        ey = (0, k.a)(),
        eg = (0, n.jE)(),
        ej = (0, d.useId)(),
        [e_, eA] = (0, d.useState)(!1),
        ew = e_ || null != em,
        [eP, eS] = (0, d.useState)(null),
        [eM, ek] = (0, d.useState)(""),
        [eN, eI] = (0, d.useState)(!1),
        [eC, eE] = (0, d.useState)(null)
      eo[0] === Symbol.for("react.memo_cache_sentinel") ? ((s = []), (eo[0] = s)) : (s = eo[0])
      let [eF, eT] = (0, d.useState)(s),
        [eR, eB] = (0, d.useState)(!1),
        [eG, eU] = (0, d.useState)(!1),
        eO = eu ? "v2" : "v1"
      eo[1] !== ec || eo[2] !== ed || eo[3] !== eO
        ? ((i = ["business-profiles", ec, ed, "members", eO]), (eo[1] = ec), (eo[2] = ed), (eo[3] = eO), (eo[4] = i))
        : (i = eo[4])
      let ez = i
      eo[5] !== ec
        ? ((f = { "ChatGPT-Account-ID": ec, "x-openai-use-sheep": "1" }), (eo[5] = ec), (eo[6] = f))
        : (f = eo[6])
      let eL = f
      eo[7] !== ec || eo[8] !== ey || eo[9] !== ev || eo[10] !== ed || eo[11] !== eg
        ? ((h = async () => {
            let e = { queryKey: ["business-profiles", ec, ed] }
            ;(await eg.cancelQueries(e),
              eg.removeQueries(e),
              ey() && ev(I.CM, { replace: !0 }),
              await eg.invalidateQueries({ queryKey: ["business-profiles", ec, "list"] }))
          }),
          (eo[7] = ec),
          (eo[8] = ey),
          (eo[9] = ev),
          (eo[10] = ed),
          (eo[11] = eg),
          (eo[12] = h))
        : (h = eo[12])
      let eq = h
      eo[13] !== ec || eo[14] !== eq || eo[15] !== eu || eo[16] !== ed || eo[17] !== eh
        ? ((p = (0, x.W3)(eh, "members", (0, B.G)(ec, ed, eu, void 0, eq))),
          (eo[13] = ec),
          (eo[14] = eq),
          (eo[15] = eu),
          (eo[16] = ed),
          (eo[17] = eh),
          (eo[18] = p))
        : (p = eo[18])
      let { data: eD, error: eV, refetch: eK, isFetching: e$ } = (0, r.I)(p),
        eW = null == eV ? eD : void 0
      ;(eo[19] !== eL || eo[20] !== ed || eo[21] !== eh
        ? ((A = async (e) => {
            let s = async (s) => {
                let i = { expected_profile_revision: e.revision, ...(null != s && { expected_roster_revision: s }) }
                if ("add" === e.type)
                  return {
                    inviteSent:
                      "pending" ===
                      (
                        await v.Request.safePost("/chat/frontend/v1/business-profiles/{business_profile_id}/members", {
                          additionalHeaders: eL,
                          parameters: { path: { business_profile_id: ed } },
                          requestBody: { email: e.email, ...i },
                          expectedErrorStatuses: [401, 403, 404, 409, 422],
                        })
                      ).status,
                  }
                {
                  let s = await v.Request.safePost(
                      "/chat/frontend/v1/business-profiles/{business_profile_id}/members/{member_id}/remove",
                      {
                        additionalHeaders: eL,
                        parameters: { path: { business_profile_id: ed, member_id: e.member.id } },
                        requestBody: {
                          ...i,
                          expected_membership_revision: e.member.membership_revision,
                          ...("pending" === e.member.status ? { status: "pending" } : {}),
                        },
                        expectedErrorStatuses: [401, 403, 404, 409, 422],
                      },
                    ),
                    t = U.safeParse(s)
                  return { accessRemains: t.success && !0 === t.data.access_remains }
                }
              },
              i = async () => {
                try {
                  return await s(e.rosterRevision)
                } catch (i) {
                  if (
                    null == e.rosterRevision ||
                    !(function (e) {
                      if (!N.FetchError.hasStatus(e, 400)) return !1
                      try {
                        return O.safeParse(JSON.parse(e.message)).success
                      } catch {
                        return !1
                      }
                    })(i)
                  )
                    throw i
                  return s()
                }
              }
            return "add" === e.type ? (0, x.gG)(eh, "add_member", i) : i()
          }),
          (eo[19] = eL),
          (eo[20] = ed),
          (eo[21] = eh),
          (eo[22] = A))
        : (A = eo[22]),
        eo[23] !== ec ||
        eo[24] !== eC ||
        eo[25] !== ey ||
        eo[26] !== eq ||
        eo[27] !== ed ||
        eo[28] !== eg ||
        eo[29] !== ez
          ? ((G = async (e, s) => {
              let { accessRemains: i } = e
              if (
                (eU(!0 === i),
                "add" === s.type ? null != eC && eB(!0) : eS(null),
                "remove" === s.type && s.member.is_current_user && !0 !== i && null != s.member.membership_revision)
              )
                return void (await eq())
              let t = { queryKey: ["business-profiles", ec, ed, "ad-account-candidates"] }
              ;(await eg.cancelQueries(t),
                await eg.invalidateQueries({ ...t, refetchType: "none" }),
                await eg.invalidateQueries({ queryKey: ez }),
                await eg.invalidateQueries({ queryKey: ["business-profiles", ec, "list"] }),
                "add" === s.type && null == eC && ey() && ek(""))
            }),
            (eo[23] = ec),
            (eo[24] = eC),
            (eo[25] = ey),
            (eo[26] = eq),
            (eo[27] = ed),
            (eo[28] = eg),
            (eo[29] = ez),
            (eo[30] = G))
          : (G = eo[30]))
      let eQ = (0, l.n)({
        mutationFn: A,
        onSuccess: G,
        onError: async (e, s) => {
          if (
            (!(0, E.qd)() || null == (0, C.ID)(e, ed)) &&
            e instanceof N.FetchError &&
            !("remove" === s.type && z(e))
          ) {
            if ([401, 403].includes(e.status)) await eq()
            else if ([404, 409].includes(e.status)) {
              "remove" === s.type && eS(null)
              let e = await eK()
              "remove" === s.type && e.isSuccess && eQ.reset()
            }
          }
        },
        retry: !1,
      })
      ;(eo[31] !== eL || eo[32] !== ed
        ? ((L = (e) =>
            v.Request.safePost("/chat/frontend/v1/business-profiles/{business_profile_id}/member-ad-accounts/preview", {
              additionalHeaders: eL,
              parameters: { path: { business_profile_id: ed } },
              requestBody: { email: e },
              expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 503],
            })),
          (eo[31] = eL),
          (eo[32] = ed),
          (eo[33] = L))
        : (L = eo[33]),
        eo[34] !== ey || eo[35] !== eQ || eo[36] !== eW
          ? ((q = (e, s) => {
              ey() &&
                null != eW &&
                (0 === e.accounts.length
                  ? eQ.mutate({
                      type: "add",
                      source: "email",
                      email: s,
                      revision: eW.profile_revision,
                      rosterRevision: eW.roster_revision,
                    })
                  : eE(e.accounts))
            }),
            (eo[34] = ey),
            (eo[35] = eQ),
            (eo[36] = eW),
            (eo[37] = q))
          : (q = eo[37]),
        eo[38] !== q || eo[39] !== L
          ? ((D = { mutationFn: L, onSuccess: q, retry: !1 }), (eo[38] = q), (eo[39] = L), (eo[40] = D))
          : (D = eo[40]))
      let eY = (0, l.n)(D)
      ;(eo[41] !== eL ||
      eo[42] !== eM ||
      eo[43] !== ey ||
      eo[44] !== eQ ||
      eo[45] !== ed ||
      eo[46] !== eW ||
      eo[47] !== eF
        ? ((Y = async (e) => {
            if (null == eW) return
            e ||
              (await eQ.mutateAsync({
                type: "add",
                source: "footer",
                email: eM.trim(),
                revision: eW.profile_revision,
                rosterRevision: eW.roster_revision,
              }))
            let s = []
            for (let e of eF) {
              if (!ey()) return
              try {
                await v.Request.safePost(
                  "/chat/frontend/v1/business-profiles/{business_profile_id}/ad-account-invitations",
                  {
                    additionalHeaders: eL,
                    parameters: { path: { business_profile_id: ed } },
                    requestBody: { email: eM.trim(), ad_account_id: e },
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 503],
                  },
                )
              } catch (e) {
                s.push(e)
                continue
              }
              ;(eT((s) => s.filter((s) => s !== e)), eE((s) => s?.filter((s) => s.id !== e) ?? null))
            }
            if (s.length > 0) throw s[0]
          }),
          (eo[41] = eL),
          (eo[42] = eM),
          (eo[43] = ey),
          (eo[44] = eQ),
          (eo[45] = ed),
          (eo[46] = eW),
          (eo[47] = eF),
          (eo[48] = Y))
        : (Y = eo[48]),
        eo[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((J = () => {
              ;(ek(""), eE(null), eB(!1))
            }),
            (eo[49] = J))
          : (J = eo[49]),
        eo[50] !== Y ? ((Z = { mutationFn: Y, onSuccess: J, retry: !1 }), (eo[50] = Y), (eo[51] = Z)) : (Z = eo[51]))
      let eJ = (0, l.n)(Z),
        eZ = eQ.isPending || eY.isPending || eJ.isPending || e$ || eN,
        eH = eQ.isPending && "add" === eQ.variables.type ? eQ.variables.source : null,
        eX = eN || "retry" === eH,
        e0 =
          null == eC && eQ.isSuccess && !0 === eQ.data.inviteSent && "add" === eQ.variables.type
            ? eQ.variables.email
            : null
      eo[52] !== eJ || eo[53] !== em || eo[54] !== eQ || eo[55] !== eY
        ? ((H = () => {
            ;(eQ.reset(), eY.reset(), eJ.reset(), eE(null), eT([]), eB(!1), eA(!1), ek(""), em?.onClose())
          }),
          (eo[52] = eJ),
          (eo[53] = em),
          (eo[54] = eQ),
          (eo[55] = eY),
          (eo[56] = H))
        : (H = eo[56])
      let e3 = H
      eo[57] !== eV || eo[58] !== eK || eo[59] !== eW
        ? ((X =
            null == eW &&
            (null == eV
              ? (0, t.jsx)(R.Bz, { variant: "members" })
              : (0, t.jsxs)("div", {
                  role: "alert",
                  className: "flex items-center justify-between gap-4",
                  children: [
                    (0, t.jsx)(m.A, {
                      id: "businessProfiles.members.loadError",
                      defaultMessage: "Couldn\u2019t load members. Your access may have changed",
                    }),
                    (0, t.jsx)(F.d, {
                      color: "secondary",
                      type: "button",
                      onClick: () => void eK(),
                      children: (0, t.jsx)(m.A, { id: "businessProfiles.retry", defaultMessage: "Try again" }),
                    }),
                  ],
                }))),
          (eo[57] = eV),
          (eo[58] = eK),
          (eo[59] = eW),
          (eo[60] = X))
        : (X = eo[60])
      let e1 = X
      if (null == eW && null == em && null == e0) {
        let e
        return (
          eo[61] !== e1 ? ((e = (0, t.jsx)(t.Fragment, { children: e1 })), (eo[61] = e1), (eo[62] = e)) : (e = eo[62]),
          e
        )
      }
      let e6 = eW?.tenant_managed === !0 && !eu,
        e2 = ex && eW?.tenant_managed == null,
        e5 = eW?.can_add === !0 && !e6 && !e2
      eo[63] !== eP ? ((ee = $(eP)), (eo[63] = eP), (eo[64] = ee)) : (ee = eo[64])
      let e4 = ee
      eo[65] !== eP?.email || eo[66] !== eP?.name
        ? ((es = eP?.name?.trim() || eP?.email?.trim() || ""), (eo[65] = eP?.email), (eo[66] = eP?.name), (eo[67] = es))
        : (es = eo[67])
      let e7 = es,
        e8 = eQ.variables?.type === "add" ? eQ.error : null,
        e9 = e8 instanceof N.FetchError ? e8.errorCode : void 0,
        se =
          "business_profile_members_invalid_email" === e9 ||
          "business_profile_members_ineligible_workspace" === e9 ||
          "business_profile_members_ineligible_personal" === e9
      eo[68] !== eQ
        ? ((ei = (e) => {
            ;(eU(!1), eQ.reset(), eS(e))
          }),
          (eo[68] = eQ),
          (eo[69] = ei))
        : (ei = eo[69])
      let ss = ei
      eo[70] !== eG
        ? ((et =
            eG &&
            (0, t.jsx)("p", {
              role: "status",
              className: "px-4 py-2 text-sm text-secondary",
              children: (0, t.jsx)(m.A, {
                id: "businessProfiles.members.accessRemains",
                defaultMessage: "Direct access removed. Access from other roles remains.",
              }),
            })),
          (eo[70] = eG),
          (eo[71] = et))
        : (et = eo[71])
      let si = et,
        st = eZ || !e5
      return (
        eo[72] !== si ||
        eo[73] !== eZ ||
        eo[74] !== e5 ||
        eo[75] !== e2 ||
        eo[76] !== eb ||
        eo[77] !== ep ||
        eo[78] !== ew ||
        eo[79] !== eQ ||
        eo[80] !== ss ||
        eo[81] !== eW ||
        eo[82] !== e6
          ? ((ea =
              !eb &&
              null != eW &&
              (0, t.jsxs)("section", {
                "aria-label": ep.formatMessage(Q.members),
                children: [
                  !ew && si,
                  (0, t.jsxs)("button", {
                    type: "button",
                    disabled: !e5 || eZ,
                    className:
                      "hover:bg-surface-hover focus-visible:outline-primary-outline flex w-full cursor-interaction items-center gap-4 border-b border-default p-4 text-start disabled:opacity-50",
                    onClick: () => {
                      ;(eQ.reset(), ek(""), eA(!0))
                    },
                    children: [
                      (0, t.jsx)("span", {
                        className:
                          "flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-secondary",
                        children: (0, t.jsx)(w.sqn, {}),
                      }),
                      (0, t.jsx)(m.A, { ...Q.add }),
                    ],
                  }),
                  !e5 &&
                    (0, t.jsx)("p", {
                      className: "px-4 py-2 text-sm text-secondary",
                      children: (0, t.jsx)(V, { capabilityUnconfirmed: e2, tenantManaged: e6 }),
                    }),
                  (0, t.jsx)("ul", {
                    children: eW.members.map((e) => (0, t.jsx)(K, { member: e, disabled: eZ, onRemove: ss }, e.id)),
                  }),
                ],
              })),
            (eo[72] = si),
            (eo[73] = eZ),
            (eo[74] = e5),
            (eo[75] = e2),
            (eo[76] = eb),
            (eo[77] = ep),
            (eo[78] = ew),
            (eo[79] = eQ),
            (eo[80] = ss),
            (eo[81] = eW),
            (eo[82] = e6),
            (eo[83] = ea))
          : (ea = eo[83]),
        eo[84] !== si ||
        eo[85] !== eJ ||
        eo[86] !== e8 ||
        eo[87] !== e9 ||
        eo[88] !== st ||
        eo[89] !== eZ ||
        eo[90] !== e5 ||
        eo[91] !== e2 ||
        eo[92] !== e3 ||
        eo[93] !== e0 ||
        eo[94] !== eM ||
        eo[95] !== ej ||
        eo[96] !== em?.onCloseAutoFocus ||
        eo[97] !== ep ||
        eo[98] !== se ||
        eo[99] !== eC ||
        eo[100] !== ew ||
        eo[101] !== eH ||
        eo[102] !== ey ||
        eo[103] !== eP ||
        eo[104] !== eQ ||
        eo[105] !== ef ||
        eo[106] !== eY ||
        eo[107] !== eR ||
        eo[108] !== eg ||
        eo[109] !== ez ||
        eo[110] !== eK ||
        eo[111] !== ss ||
        eo[112] !== eX ||
        eo[113] !== eW ||
        eo[114] !== e1 ||
        eo[115] !== eF ||
        eo[116] !== e6
          ? ((er =
              ew &&
              null == eP &&
              (0, t.jsxs)(j.lG, {
                open: !0,
                size: "large",
                variant: "chatgpt",
                showDialogClose: !eZ,
                contentProps: { onCloseAutoFocus: em?.onCloseAutoFocus },
                onOpenChange: (e) => {
                  e || eZ || e3()
                },
                children: [
                  null != e0 &&
                    (0, t.jsxs)(_.R4, {
                      size: "viewport",
                      variant: "chatgpt",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex flex-col gap-4 px-6 pt-4 pb-6",
                          children: [
                            (0, t.jsx)(_.c7, {
                              className: "pe-10",
                              title: (0, t.jsx)(j.L3, {
                                children: (0, t.jsx)(m.A, {
                                  id: "businessProfiles.members.inviteSent.title",
                                  defaultMessage: "Invite sent!",
                                }),
                              }),
                              subtitle: (0, t.jsx)(j.rr, {
                                className: "wrap-anywhere",
                                children: (0, t.jsx)(m.A, {
                                  id: "businessProfiles.members.inviteSent.description",
                                  defaultMessage: "Your invite to {email} has been sent",
                                  values: { email: e0 },
                                }),
                              }),
                              subtitleTone: "secondary",
                            }),
                            (0, t.jsx)(T.Z, { offer: ef, onLeaveInvite: e3 }),
                          ],
                        }),
                        (0, t.jsx)("div", {
                          className: "border-t border-default p-4",
                          children: (0, t.jsx)(_.Es, {
                            expandSingleButton: !1,
                            children: (0, t.jsx)(F.d, {
                              autoFocus: !0,
                              color: "primary",
                              size: "secondaryAction",
                              type: "button",
                              onClick: e3,
                              children: (0, t.jsx)(m.A, { ...Q.done }),
                            }),
                          }),
                        }),
                      ],
                    }),
                  null == e0 &&
                    null == eW &&
                    (0, t.jsxs)(_.R4, {
                      size: "viewport",
                      variant: "chatgpt",
                      children: [
                        (0, t.jsx)("div", {
                          className: "px-6 pe-16 pt-4",
                          children: (0, t.jsx)(_.c7, {
                            title: (0, t.jsx)(j.L3, { children: (0, t.jsx)(m.A, { ...Q.inviteBusinessAdmins }) }),
                          }),
                        }),
                        (0, t.jsx)("div", { className: "px-6 pt-4 pb-6", children: e1 }),
                      ],
                    }),
                  null == e0 &&
                    null != eW &&
                    (0, t.jsxs)(_.R4, {
                      as: "form",
                      size: null == eC ? "scrollable" : "viewport",
                      variant: "chatgpt",
                      onSubmit: (e) => {
                        if ((e.preventDefault(), !eZ && e.currentTarget.checkValidity())) {
                          if (null != eC) (e5 || eR) && eJ.mutate(eR)
                          else if (e5 && "" !== eM.trim()) {
                            if (!0 === eW.member_ad_account_access_available) return void eY.mutate(eM.trim())
                            eQ.mutate({
                              type: "add",
                              source: "email",
                              email: eM.trim(),
                              revision: eW.profile_revision,
                              rosterRevision: eW.roster_revision,
                            })
                          }
                        }
                      },
                      children: [
                        (0, t.jsx)("div", {
                          className: "shrink-0 px-6 pe-16 pt-4",
                          children: (0, t.jsx)(_.c7, {
                            title: (0, t.jsx)(j.L3, {
                              children:
                                null == eC
                                  ? (0, t.jsx)(m.A, { ...Q.inviteBusinessAdmins })
                                  : (0, t.jsx)(m.A, {
                                      id: "businessProfiles.members.adAccounts.title",
                                      defaultMessage: "Give access to connected ad accounts?",
                                    }),
                            }),
                          }),
                        }),
                        (0, t.jsxs)("div", {
                          className: (0, o.A)("px-6 pt-4 pb-6", null == eC && "flex min-h-0 flex-col overflow-y-auto"),
                          children: [
                            si,
                            null != eC
                              ? (0, t.jsxs)("div", {
                                  className: "flex flex-col gap-4",
                                  children: [
                                    (0, t.jsx)("ul", {
                                      className: "flex flex-col gap-2",
                                      children: eC.map((e) => {
                                        let s = e.name ?? ep.formatMessage(Q.adAccount)
                                        return (0, t.jsxs)(
                                          "li",
                                          {
                                            className: "flex min-h-11 items-center gap-3",
                                            children: [
                                              (0, t.jsx)(y.e, {
                                                alt: "",
                                                src: e.icon_url,
                                                name: s,
                                                size: "action",
                                                colorKey: e.id,
                                              }),
                                              (0, t.jsx)("label", {
                                                htmlFor: `${ej}-${e.id}`,
                                                className: "min-w-0 flex-1 truncate text-sm",
                                                children: s,
                                              }),
                                              (0, t.jsx)(P.l, {
                                                id: `${ej}-${e.id}`,
                                                ariaLabel: s,
                                                checked: eF.includes(e.id),
                                                disabled: eZ || eR,
                                                onChange: (s) =>
                                                  eT((i) => (s ? [...i, e.id] : i.filter((s) => s !== e.id))),
                                              }),
                                            ],
                                          },
                                          e.id,
                                        )
                                      }),
                                    }),
                                    eR &&
                                      eJ.isError &&
                                      (0, t.jsx)("p", {
                                        role: "alert",
                                        className: "text-sm text-danger",
                                        children: (0, t.jsx)(m.A, {
                                          id: "businessProfiles.members.adAccounts.partialFailure",
                                          defaultMessage:
                                            "The business invitation succeeded, but some ad account access could not be added. Retry to finish adding account access.",
                                        }),
                                      }),
                                    !eR &&
                                      null != e8 &&
                                      (0, t.jsx)("p", {
                                        role: "alert",
                                        className: "text-sm text-danger",
                                        children: (0, t.jsx)(W, { code: e9 }),
                                      }),
                                  ],
                                })
                              : (0, t.jsxs)("div", {
                                  className: "flex min-h-0 flex-col gap-4",
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className: "flex shrink-0 flex-col gap-2",
                                      children: [
                                        (0, t.jsx)("label", {
                                          className: "sr-only",
                                          htmlFor: ej,
                                          children: (0, t.jsx)(m.A, {
                                            id: "businessProfiles.members.email",
                                            defaultMessage: "Email",
                                          }),
                                        }),
                                        (0, t.jsxs)("div", {
                                          className: "flex flex-col gap-2",
                                          children: [
                                            (0, t.jsx)("input", {
                                              className:
                                                "h-9 min-w-0 rounded-xl border border-default bg-transparent px-3 text-sm text-default outline-none placeholder:text-tertiary focus:border-ring disabled:cursor-not-allowed disabled:text-secondary aria-invalid:border-text-danger",
                                              id: ej,
                                              name: "memberEmail",
                                              type: "email",
                                              autoComplete: "email",
                                              autoFocus: !0,
                                              required: !0,
                                              maxLength: 254,
                                              onKeyDown: (e) => {
                                                "Enter" !== e.key ||
                                                  e.nativeEvent.isComposing ||
                                                  (e.preventDefault(),
                                                  "" !== eM.trim() && e.currentTarget.form?.requestSubmit())
                                              },
                                              placeholder: ep.formatMessage({
                                                id: "businessProfiles.members.emailPlaceholder",
                                                defaultMessage: "Add email address",
                                              }),
                                              value: eM,
                                              disabled: st,
                                              "aria-invalid": se || void 0,
                                              "aria-describedby": se ? ej + "-error" : void 0,
                                              onChange: (e) => {
                                                ;(ek(e.target.value), eQ.reset(), eY.reset())
                                              },
                                            }),
                                            se &&
                                              (0, t.jsx)("div", {
                                                id: ej + "-error",
                                                children: (0, t.jsx)(g.l, {
                                                  type: "error",
                                                  variant: "callout",
                                                  layout: "verticalIcon",
                                                  icon: (0, t.jsx)(w.zOs, {}),
                                                  role: "alert",
                                                  title: (0, t.jsx)(m.A, {
                                                    id: "businessProfiles.members.addError.inviteTitle",
                                                    defaultMessage: "Unable to invite",
                                                  }),
                                                  content: (0, t.jsx)(W, { code: e9 }),
                                                }),
                                              }),
                                            "" !== eM.trim() &&
                                              !se &&
                                              (0, t.jsxs)(F.d, {
                                                unstyled: !0,
                                                className:
                                                  "hover:bg-surface-hover flex min-h-11 cursor-interaction items-center gap-3 rounded-xl p-2 text-start focus-visible:outline-ring disabled:opacity-50",
                                                type: "submit",
                                                loading: eY.isPending || "email" === eH,
                                                disabled: st,
                                                children: [
                                                  (0, t.jsx)(y.e, {
                                                    alt: "",
                                                    src: null,
                                                    name: eM.trim(),
                                                    size: "action",
                                                    colorKey: "pending-invite",
                                                  }),
                                                  (0, t.jsx)("span", {
                                                    className: "min-w-0 truncate text-sm",
                                                    children: eM.trim(),
                                                  }),
                                                ],
                                              }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (eY.isError || "skip" === eH) &&
                                      (0, t.jsxs)("div", {
                                        className: "flex flex-col items-start gap-2",
                                        children: [
                                          (0, t.jsx)("p", {
                                            role: "alert",
                                            className: "text-sm text-danger",
                                            children: (0, t.jsx)(m.A, {
                                              id: "businessProfiles.members.adAccounts.previewFailure",
                                              defaultMessage:
                                                "Couldn\u2019t check connected ad account access. Select the email to try again.",
                                            }),
                                          }),
                                          (0, t.jsx)(F.d, {
                                            type: "button",
                                            color: "secondary",
                                            size: "secondaryAction",
                                            disabled: st,
                                            loading: "skip" === eH,
                                            onClick: (e) => {
                                              e.currentTarget.form?.reportValidity() &&
                                                (eY.reset(),
                                                eQ.mutate({
                                                  type: "add",
                                                  source: "skip",
                                                  email: eM.trim(),
                                                  revision: eW.profile_revision,
                                                  rosterRevision: eW.roster_revision,
                                                }))
                                            },
                                            children: (0, t.jsx)(m.A, {
                                              id: "businessProfiles.members.adAccounts.skip",
                                              defaultMessage: "Invite without ad account access",
                                            }),
                                          }),
                                        ],
                                      }),
                                    null != e8 &&
                                      !se &&
                                      (0, t.jsx)(g.l, {
                                        type: "error",
                                        variant: "callout",
                                        layout: "verticalIcon",
                                        icon: (0, t.jsx)(w.zOs, {}),
                                        role: "alert",
                                        title: (0, t.jsx)(m.A, {
                                          id: "businessProfiles.members.addError.title",
                                          defaultMessage: "Couldn\u2019t add member",
                                        }),
                                        content: (0, t.jsx)(W, { code: e9 }),
                                      }),
                                    (eX || (eQ.isError && !se && eQ.variables?.type === "add")) &&
                                      (0, t.jsx)(F.d, {
                                        type: "button",
                                        color: "outlineGhost",
                                        size: "secondaryAction",
                                        className: "self-start",
                                        disabled: eZ,
                                        loading: eX,
                                        onClick: () => {
                                          let e = eQ.variables
                                          eZ ||
                                            eg.isFetching({ queryKey: ez }) > 0 ||
                                            e?.type !== "add" ||
                                            (eI(!0),
                                            eK()
                                              .then((s) => {
                                                ey() &&
                                                  s.isSuccess &&
                                                  eQ.mutate({
                                                    ...e,
                                                    source: "retry",
                                                    revision: s.data.profile_revision,
                                                    rosterRevision: s.data.roster_revision,
                                                  })
                                              })
                                              .finally(() => eI(!1)))
                                        },
                                        children: (0, t.jsx)(m.A, {
                                          id: "businessProfiles.members.addError.retry",
                                          defaultMessage: "Try again",
                                        }),
                                      }),
                                    !e5 &&
                                      null == e8 &&
                                      (0, t.jsx)("p", {
                                        className: "text-sm text-secondary",
                                        children: (0, t.jsx)(V, { capabilityUnconfirmed: e2, tenantManaged: e6 }),
                                      }),
                                    (0, t.jsxs)("div", {
                                      className: "flex min-h-0 flex-col gap-3",
                                      children: [
                                        (0, t.jsx)("h3", {
                                          className: "shrink-0 text-sm font-medium text-tertiary",
                                          children: (0, t.jsx)(m.A, {
                                            id: "businessProfiles.members.people",
                                            defaultMessage: "People",
                                          }),
                                        }),
                                        (0, t.jsx)("ul", {
                                          className: "flex min-h-11 flex-col gap-2 overflow-y-auto empty:min-h-0",
                                          children: eW.members.map((e) =>
                                            (0, t.jsx)(K, { member: e, compact: !0, disabled: eZ, onRemove: ss }, e.id),
                                          ),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                          ],
                        }),
                        (0, t.jsx)("div", {
                          className: "shrink-0 border-t border-default p-4",
                          children: (0, t.jsx)(_.Es, {
                            expandSingleButton: !1,
                            children: (0, t.jsx)(F.d, {
                              color: "primary",
                              size: "secondaryAction",
                              type: null == eC ? "button" : "submit",
                              disabled: eZ || (null != eC && !e5 && !eR),
                              loading: null != eC && eJ.isPending,
                              onClick: () => {
                                null == eC && e3()
                              },
                              children:
                                null == eC
                                  ? (0, t.jsx)(m.A, { ...Q.done })
                                  : (0, t.jsx)(m.A, {
                                      ...((eJ.isPending ? eJ.variables : eR) ? Q.retryAccountAccess : Q.invite),
                                    }),
                            }),
                          }),
                        }),
                      ],
                    }),
                ],
              })),
            (eo[84] = si),
            (eo[85] = eJ),
            (eo[86] = e8),
            (eo[87] = e9),
            (eo[88] = st),
            (eo[89] = eZ),
            (eo[90] = e5),
            (eo[91] = e2),
            (eo[92] = e3),
            (eo[93] = e0),
            (eo[94] = eM),
            (eo[95] = ej),
            (eo[96] = em?.onCloseAutoFocus),
            (eo[97] = ep),
            (eo[98] = se),
            (eo[99] = eC),
            (eo[100] = ew),
            (eo[101] = eH),
            (eo[102] = ey),
            (eo[103] = eP),
            (eo[104] = eQ),
            (eo[105] = ef),
            (eo[106] = eY),
            (eo[107] = eR),
            (eo[108] = eg),
            (eo[109] = ez),
            (eo[110] = eK),
            (eo[111] = ss),
            (eo[112] = eX),
            (eo[113] = eW),
            (eo[114] = e1),
            (eo[115] = eF),
            (eo[116] = e6),
            (eo[117] = er))
          : (er = eo[117]),
        eo[118] !== eP || eo[119] !== eQ || eo[120] !== e4 || eo[121] !== e7 || eo[122] !== eW
          ? ((en =
              null != eP &&
              null != eW &&
              (0, t.jsx)(j.lG, {
                open: !0,
                onOpenChange: (e) => {
                  e || eQ.isPending || (eQ.reset(), eS(null))
                },
                children: (0, t.jsxs)(_.R4, {
                  as: "form",
                  onSubmit: (e) => {
                    ;(e.preventDefault(),
                      eQ.isPending ||
                        eQ.mutate({
                          type: "remove",
                          member: eP,
                          revision: eW.profile_revision,
                          rosterRevision: eW.roster_revision,
                        }))
                  },
                  children: [
                    (0, t.jsx)(_.OO, {
                      children: (0, t.jsx)(_.c7, { title: (0, t.jsx)(j.L3, { children: (0, t.jsx)(m.A, { ...e4 }) }) }),
                    }),
                    (0, t.jsx)(_.OO, {
                      children: (0, t.jsxs)("div", {
                        className: "flex flex-col gap-5",
                        children: [
                          (0, t.jsxs)("p", {
                            className: "text-sm text-secondary",
                            children: [
                              "pending" === eP.status && (0, t.jsx)(m.A, { ...Q.cancelInvitationExplanation }),
                              "pending" !== eP.status &&
                                null == eP.membership_revision &&
                                (0, t.jsx)(m.A, { ...Q.removeDirectExplanation }),
                              "pending" !== eP.status &&
                                null != eP.membership_revision &&
                                (0, t.jsx)(m.A, {
                                  id: "businessProfiles.members.removeExplanation",
                                  defaultMessage:
                                    "{hasName, select, true {{name}} other {This member}} will lose access to this business immediately. Saved business details will remain",
                                  values: { name: e7, hasName: !!e7 },
                                }),
                            ],
                          }),
                          null != eQ.error &&
                            (0, t.jsx)("p", {
                              role: "alert",
                              className: "text-sm text-danger",
                              children:
                                eQ.variables?.type === "remove" && z(eQ.error)
                                  ? (0, t.jsx)(m.A, {
                                      id: "businessProfiles.members.lastEffectiveAdmin",
                                      defaultMessage: "Add another admin before removing this direct role.",
                                    })
                                  : (0, t.jsx)(m.A, {
                                      id: "businessProfiles.members.changeFailed",
                                      defaultMessage: "Members may have changed. Reload the list and try again",
                                    }),
                            }),
                        ],
                      }),
                    }),
                    (0, t.jsx)(_.OO, {
                      spacing: "large",
                      children: (0, t.jsxs)(_.Es, {
                        children: [
                          (0, t.jsx)(F.d, {
                            color: "secondary",
                            type: "button",
                            disabled: eQ.isPending,
                            onClick: () => {
                              ;(eQ.reset(), eS(null))
                            },
                            children: (0, t.jsx)(m.A, { ...Q.cancel }),
                          }),
                          (0, t.jsx)(F.d, {
                            color: "danger",
                            type: "submit",
                            loading: eQ.isPending && "remove" === eQ.variables.type,
                            disabled: eQ.isPending,
                            children: (0, t.jsx)(m.A, { ...e4 }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              })),
            (eo[118] = eP),
            (eo[119] = eQ),
            (eo[120] = e4),
            (eo[121] = e7),
            (eo[122] = eW),
            (eo[123] = en))
          : (en = eo[123]),
        eo[124] !== ea || eo[125] !== er || eo[126] !== en
          ? ((el = (0, t.jsxs)(t.Fragment, { children: [ea, er, en] })),
            (eo[124] = ea),
            (eo[125] = er),
            (eo[126] = en),
            (eo[127] = el))
          : (el = eo[127]),
        el
      )
    }
    function V(e) {
      let s,
        i = (0, a.c)(3),
        { capabilityUnconfirmed: r, tenantManaged: n } = e
      if (r) {
        let e
        return (
          i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(m.A, { ...Q.capabilityUnavailable })), (i[0] = e))
            : (e = i[0]),
          e
        )
      }
      if (n) {
        let e
        return (
          i[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(m.A, { ...Q.tenantManaged })), (i[1] = e))
            : (e = i[1]),
          e
        )
      }
      return (
        i[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)(m.A, { ...Q.limitReached })), (i[2] = s))
          : (s = i[2]),
        s
      )
    }
    function K(e) {
      let s,
        i,
        r,
        n,
        l,
        o,
        c,
        d,
        f,
        b = (0, a.c)(33),
        { member: h, compact: p, disabled: x, onRemove: v } = e,
        g = void 0 !== p && p,
        j = void 0 !== x && x,
        _ = (0, u.A)(),
        P = g
          ? "flex min-h-11 items-center gap-3"
          : "flex items-center gap-4 border-b border-default p-4 last:border-b-0"
      b[0] !== h.email || b[1] !== h.name
        ? ((s = h.name?.trim() || h.email?.trim() || null), (b[0] = h.email), (b[1] = h.name), (b[2] = s))
        : (s = b[2])
      let S = g ? "action" : "row"
      b[3] !== h.id || b[4] !== s || b[5] !== S
        ? ((i = (0, t.jsx)(y.e, { alt: "", src: null, name: s, size: S, colorKey: h.id })),
          (b[3] = h.id),
          (b[4] = s),
          (b[5] = S),
          (b[6] = i))
        : (i = b[6])
      let M = g ? "truncate text-sm" : "truncate text-base"
      return (
        b[7] !== h.email || b[8] !== h.name
          ? ((r = h.name?.trim() || h.email?.trim() || (0, t.jsx)(m.A, { ...Q.member })),
            (b[7] = h.email),
            (b[8] = h.name),
            (b[9] = r))
          : (r = b[9]),
        b[10] !== M || b[11] !== r
          ? ((n = (0, t.jsx)("p", { className: M, children: r })), (b[10] = M), (b[11] = r), (b[12] = n))
          : (n = b[12]),
        b[13] !== g || b[14] !== h.email || b[15] !== h.name
          ? ((l =
              !!h.name?.trim() &&
              !!h.email?.trim() &&
              (0, t.jsx)("p", {
                className: g ? "truncate text-xs text-tertiary" : "truncate text-sm text-tertiary",
                children: h.email.trim(),
              })),
            (b[13] = g),
            (b[14] = h.email),
            (b[15] = h.name),
            (b[16] = l))
          : (l = b[16]),
        b[17] !== h.status
          ? ((o =
              "pending" === h.status &&
              (0, t.jsx)("p", { className: "text-sm opacity-70", children: (0, t.jsx)(m.A, { ...Q.pending }) })),
            (b[17] = h.status),
            (b[18] = o))
          : (o = b[18]),
        b[19] !== l || b[20] !== o || b[21] !== n
          ? ((c = (0, t.jsxs)("div", { className: "min-w-0 flex-1 select-text", children: [n, l, o] })),
            (b[19] = l),
            (b[20] = o),
            (b[21] = n),
            (b[22] = c))
          : (c = b[22]),
        b[23] !== j || b[24] !== _ || b[25] !== h || b[26] !== v
          ? ((d =
              null != v &&
              h.can_remove &&
              (0, t.jsx)(A.Ab, {
                triggerButton: (0, t.jsx)(F.d, {
                  type: "button",
                  color: "ghost",
                  disabled: j,
                  "aria-label": _.formatMessage(
                    {
                      id: "businessProfiles.members.actionsForMember",
                      defaultMessage:
                        "{hasName, select, true {Member actions for {name}} other {Member actions for unknown member}}",
                    },
                    { name: h.email?.trim() || h.name?.trim() || "", hasName: !!(h.email?.trim() || h.name?.trim()) },
                  ),
                  children: (0, t.jsx)(w.e4G, {}),
                }),
                children: (0, t.jsx)(A.ms.Item, { onSelect: () => v(h), children: (0, t.jsx)(m.A, { ...$(h) }) }),
              })),
            (b[23] = j),
            (b[24] = _),
            (b[25] = h),
            (b[26] = v),
            (b[27] = d))
          : (d = b[27]),
        b[28] !== c || b[29] !== d || b[30] !== P || b[31] !== i
          ? ((f = (0, t.jsxs)("li", { className: P, children: [i, c, d] })),
            (b[28] = c),
            (b[29] = d),
            (b[30] = P),
            (b[31] = i),
            (b[32] = f))
          : (f = b[32]),
        f
      )
    }
    function $(e) {
      return e?.status === "pending"
        ? Q.cancelInvitation
        : e?.membership_revision == null
          ? Q.removeDirect
          : e.is_current_user
            ? Q.leave
            : Q.remove
    }
    function W(e) {
      let s = (0, a.c)(5),
        { code: i } = e
      switch (i) {
        case "business_profile_members_ineligible_workspace": {
          let e
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(m.A, {
                  id: "businessProfiles.members.addError.workspaceMembershipRequired",
                  defaultMessage:
                    "This business profile is managed in a ChatGPT workspace. Use the ChatGPT email of an active member of that workspace. If they haven\u2019t joined yet, ask a workspace admin to invite them, then try again once they\u2019ve joined.",
                })),
                (s[0] = e))
              : (e = s[0]),
            e
          )
        }
        case "business_profile_members_invalid_email":
        case "business_profile_members_ineligible_personal": {
          let e
          return (
            s[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(m.A, {
                  id: "businessProfiles.members.addError.validAccount",
                  defaultMessage: "Use the email of a valid ChatGPT account.",
                })),
                (s[1] = e))
              : (e = s[1]),
            e
          )
        }
        case "business_profile_members_member_limit": {
          let e
          return (
            s[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(m.A, { ...Q.limitReached })), (s[2] = e))
              : (e = s[2]),
            e
          )
        }
        case "business_profile_members_original_account_unavailable": {
          let e
          return (
            s[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(m.A, {
                  id: "businessProfiles.members.addError.originalAccountUnavailable",
                  defaultMessage: "This member\u2019s original account is no longer available",
                })),
                (s[3] = e))
              : (e = s[3]),
            e
          )
        }
        default: {
          let e
          return (
            s[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(m.A, {
                  id: "businessProfiles.members.addError.failed",
                  defaultMessage: "We couldn\u2019t add this member. Please try again",
                })),
                (s[4] = e))
              : (e = s[4]),
            e
          )
        }
      }
    }
    let Q = (0, f.YK)({
      done: { id: "businessProfiles.members.done", defaultMessage: "Done" },
      inviteBusinessAdmins: {
        id: "businessProfiles.members.inviteBusinessAdmins",
        defaultMessage: "Invite business admins",
      },
      adAccount: { id: "businessProfiles.members.adAccounts.account", defaultMessage: "Ad account" },
      invite: { id: "businessProfiles.members.adAccounts.invite", defaultMessage: "Invite" },
      retryAccountAccess: { id: "businessProfiles.members.adAccounts.retry", defaultMessage: "Retry account access" },
      cancelInvitationExplanation: {
        id: "businessProfiles.members.cancelInvitationExplanation",
        defaultMessage: "This invitation will be cancelled. Existing access from other roles will remain.",
      },
      removeDirectExplanation: {
        id: "businessProfiles.members.removeDirectExplanation",
        defaultMessage:
          "Direct admin access will be removed. Access through groups or other roles may remain. Saved business details will remain.",
      },
      pending: { id: "businessProfiles.members.pending", defaultMessage: "Invitation pending" },
      cancelInvitation: { id: "businessProfiles.members.cancelInvitation", defaultMessage: "Cancel invitation" },
      removeDirect: { id: "businessProfiles.members.removeDirect", defaultMessage: "Remove direct access" },
      capabilityUnavailable: {
        id: "businessProfiles.members.capabilityUnavailable",
        defaultMessage: "Adding members is temporarily unavailable",
      },
      tenantManaged: {
        id: "businessProfiles.members.tenantManaged",
        defaultMessage: "Adding members here is unavailable because this business is managed by an account",
      },
      limitReached: {
        id: "businessProfiles.members.limitReached",
        defaultMessage: "This business has reached its member limit",
      },
      members: { id: "businessProfiles.members.title", defaultMessage: "Members" },
      member: { id: "businessProfiles.members.unknown", defaultMessage: "Member" },
      add: { id: "businessProfiles.members.add", defaultMessage: "Add member" },
      remove: { id: "businessProfiles.members.remove", defaultMessage: "Remove member" },
      leave: { id: "businessProfiles.members.leave", defaultMessage: "Leave business" },
      cancel: { id: "businessProfiles.members.cancel", defaultMessage: "Cancel" },
    })
    i.d(
      s,
      {},
      {
        BusinessProfileMembers: function (e) {
          let s,
            i = (0, a.c)(13),
            { profileId: r, adminView: n, headerInvite: l, offer: o, dialogOnly: d } = e,
            u = void 0 !== d && d,
            { accountId: m } = (0, p.As)(),
            f = (0, c._U)(M.JW, B.I)
          if (null != n) {
            let e,
              s = `${n.accountId}:${n.userId}:${r}`
            return (
              i[0] !== n || i[1] !== f || i[2] !== r || i[3] !== s
                ? ((e = (0, t.jsx)(L, { adminView: n, profileId: r, membersV2Ready: f }, s)),
                  (i[0] = n),
                  (i[1] = f),
                  (i[2] = r),
                  (i[3] = s),
                  (i[4] = e))
                : (e = i[4]),
              e
            )
          }
          if (null == m) return null
          let b = `${m}:${r}`
          return (
            i[5] !== m || i[6] !== u || i[7] !== l || i[8] !== f || i[9] !== o || i[10] !== r || i[11] !== b
              ? ((s = (0, t.jsx)(
                  D,
                  { accountId: m, profileId: r, membersV2Ready: f, headerInvite: l, offer: o, dialogOnly: u },
                  b,
                )),
                (i[5] = m),
                (i[6] = u),
                (i[7] = l),
                (i[8] = f),
                (i[9] = o),
                (i[10] = r),
                (i[11] = b),
                (i[12] = s))
              : (s = i[12]),
            s
          )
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
//# sourceMappingURL=385541.2cbb2dcd03.js.map
