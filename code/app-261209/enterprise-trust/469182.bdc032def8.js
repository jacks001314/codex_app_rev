export const __rspack_esm_ids = [469182]
export const __webpack_modules__ = {
  ins6(e, t, n) {
    var a = n("alUj"),
      s = n("niyd"),
      l = n("AApV"),
      i = n("ygO2"),
      r = n("MrQ5"),
      o = n("bVeK")
    n.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            n,
            c,
            d,
            u,
            m,
            p = (0, s.c)(19),
            { label: f, value: h, disabled: g, matchTriggerWidth: y, children: x } = e,
            _ = (0, l.useId)(),
            b = (0, l.useId)()
          p[0] !== f || p[1] !== _
            ? ((t = (0, a.jsx)("span", { id: _, className: "px-2.5 text-sm text-secondary", children: f })),
              (p[0] = f),
              (p[1] = _),
              (p[2] = t))
            : (t = p[2])
          let j = `${_} ${b}`
          return (
            p[3] !== h || p[4] !== b
              ? ((n = (0, a.jsx)("span", { id: b, className: "min-w-0 truncate", children: h })),
                (p[3] = h),
                (p[4] = b),
                (p[5] = n))
              : (n = p[5]),
            p[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = (0, a.jsx)(o.Aq_, { className: "shrink-0 text-tertiary" })), (p[6] = c))
              : (c = p[6]),
            p[7] !== j || p[8] !== n
              ? ((d = (0, a.jsxs)(i.$, {
                  unstyled: !0,
                  type: "button",
                  "aria-labelledby": j,
                  className:
                    "h-10 w-full justify-between gap-2 rounded-xl bg-text/5 px-3 text-sm text-default hover:bg-secondary-ghost-hover",
                  children: [n, c],
                })),
                (p[7] = j),
                (p[8] = n),
                (p[9] = d))
              : (d = p[9]),
            p[10] !== x || p[11] !== g || p[12] !== _ || p[13] !== y || p[14] !== d
              ? ((u = (0, a.jsx)(r.Ab, {
                  disabled: g,
                  align: "end",
                  side: "bottom",
                  sideOffset: 4,
                  matchTriggerWidth: y,
                  contentAriaLabelledBy: _,
                  triggerButton: d,
                  children: x,
                })),
                (p[10] = x),
                (p[11] = g),
                (p[12] = _),
                (p[13] = y),
                (p[14] = d),
                (p[15] = u))
              : (u = p[15]),
            p[16] !== t || p[17] !== u
              ? ((m = (0, a.jsxs)("div", { className: "flex w-full min-w-0 flex-col gap-2", children: [t, u] })),
                (p[16] = t),
                (p[17] = u),
                (p[18] = m))
              : (m = p[18]),
            m
          )
        },
      },
    )
  },
  t24D(e, t, n) {
    n.d(t, { TeamsSetupDialog: () => en })
    var a = n("alUj"),
      s = n("niyd"),
      l = n("Qp2d"),
      i = n("V6y6"),
      r = n("Qj3r"),
      o = n("kjzf"),
      c = n("wBBm"),
      d = n("fo2r"),
      u = n("meUz"),
      m = n("AApV"),
      p = n("VsZQ"),
      f = n("Uokk"),
      h = n("H5Qk"),
      g = n("oo2L"),
      y = n("JAom"),
      x = n("pxeg"),
      _ = n("hOO0"),
      b = n("uc7r"),
      j = n("yxN2"),
      A = n("SPnB"),
      w = n("YJm0"),
      M = n("AOHi"),
      S = n("ygO2"),
      v = n("fUne"),
      T = n("mUDD"),
      I = n("MrQ5"),
      k = n("Ot7V"),
      N = n("HOLv"),
      C = n("bVeK"),
      U = n("zLIa"),
      q = n("XcNx"),
      K = n("qlCY"),
      D = n("MX3C"),
      F = n("OWtl"),
      z = n("LH8k"),
      E = n("eShZ"),
      P = n("q3j5"),
      O = n("TYK1"),
      Q = n("ins6"),
      R = n("CPf1"),
      $ = n("fu3W"),
      B = n("PlnU"),
      G = n("YFAr"),
      W = n("S7fj"),
      L = n("Sbyb"),
      V = n("pDRe"),
      Y = n("E6P3"),
      H = n("a22I")
    function X(e) {
      let t,
        n,
        l,
        i,
        o,
        p,
        h,
        g = (0, s.c)(27),
        { conversationId: y, destination: _, recipientName: b, sharePointConnected: j, onConnected: w } = e,
        M = (0, d.gh)(F.u),
        v = (0, d.Ul)(A.chatGptAuthenticatedAccountId$),
        T = (0, d.Ul)(A.chatGptAuthenticatedUserId$),
        I = (0, m.useRef)(null)
      g[0] !== v || g[1] !== j || g[2] !== T
        ? ((t = (0, V.ps)({ accountId: v, userId: T, appIds: [x.oI], enabled: !0 !== j })),
          (g[0] = v),
          (g[1] = j),
          (g[2] = T),
          (g[3] = t))
        : (t = g[3])
      let k = t,
        { data: N } = (0, r.I)(k)
      g[4] !== N ? ((n = (0, W.k)(N).has(x.oI)), (g[4] = N), (g[5] = n)) : (n = g[5])
      let U = n
      ;(g[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = () => () => {
            I.current?.abort()
          }),
          (g[6] = l))
        : (l = g[6]),
        g[7] !== v || g[8] !== T ? ((i = [v, T]), (g[7] = v), (g[8] = T), (g[9] = i)) : (i = g[9]),
        (0, m.useEffect)(l, i),
        g[10] !== v || g[11] !== U || g[12] !== w || g[13] !== M || g[14] !== T
          ? ((o = {
              mutationFn: async () => {
                if (null != I.current || !U) return
                let e = new AbortController()
                I.current = e
                let t = () =>
                  !e.signal.aborted &&
                  M.get(A.chatGptAuthenticatedAccountId$) === v &&
                  M.get(A.chatGptAuthenticatedUserId$) === T
                ;(
                  await (0, L.requestMcpConnectSheet)(M, {
                    connectorId: x.oI,
                    hostId: u.iwv,
                    payload: { requireAuth: !0 },
                    oauthPresentation: "popup",
                    oauthReferrer: "dot_connector_auth",
                    signal: e.signal,
                    beforeConnect: async () => t(),
                  }).finally(() => {
                    I.current = null
                  })
                ).didConnect &&
                  t() &&
                  (await w())
              },
            }),
            (g[10] = v),
            (g[11] = U),
            (g[12] = w),
            (g[13] = M),
            (g[14] = T),
            (g[15] = o))
          : (o = g[15]))
      let { mutate: q, isPending: K, isError: D } = (0, c.n)(o)
      return (
        g[16] !== U || g[17] !== q || g[18] !== D || g[19] !== K || g[20] !== j
          ? ((p =
              !1 === j && U
                ? (0, a.jsx)(R.kQ, {
                    description: (0, a.jsxs)("div", {
                      className: "flex flex-col gap-3 select-none",
                      children: [
                        (0, a.jsx)("p", {
                          className: "text-sm text-secondary",
                          children: (0, a.jsx)(f.A, {
                            id: "restricted.aeon.teams.sharepoint.description.dot",
                            defaultMessage: "Connect SharePoint to let your dot send and receive files in Teams",
                          }),
                        }),
                        D
                          ? (0, a.jsx)("p", {
                              role: "alert",
                              className: "text-sm text-danger",
                              children: (0, a.jsx)(f.A, {
                                id: "restricted.aeon.teams.sharepoint.error",
                                defaultMessage:
                                  "Could not connect SharePoint. Try again, or open Teams to start chatting",
                              }),
                            })
                          : null,
                      ],
                    }),
                    children: (0, a.jsxs)("div", {
                      className:
                        "flex w-full min-w-0 items-center gap-3 rounded-xl border border-default bg-surface p-4 shadow-sm select-none",
                      children: [
                        (0, a.jsx)(Y.R, {
                          className: "size-6 shrink-0",
                          src: "/images/ecosystem/apps/microsoft_sharepoint/icon.png",
                          alt: "",
                          fallback: (0, a.jsx)(C.o_G, {}),
                        }),
                        (0, a.jsx)("span", {
                          className: "min-w-0 flex-1 text-start font-medium",
                          children: (0, a.jsx)(f.A, {
                            id: "restricted.aeon.teams.sharepoint.name",
                            defaultMessage: "SharePoint",
                          }),
                        }),
                        (0, a.jsx)(S.$, {
                          color: "accent",
                          loading: K,
                          disabled: K,
                          onClick: () => q(),
                          children: (0, a.jsx)(f.A, {
                            id: "restricted.aeon.teams.sharepoint.connect",
                            defaultMessage: "Connect",
                          }),
                        }),
                      ],
                    }),
                  })
                : void 0),
            (g[16] = U),
            (g[17] = q),
            (g[18] = D),
            (g[19] = K),
            (g[20] = j),
            (g[21] = p))
          : (p = g[21]),
        g[22] !== y || g[23] !== _ || g[24] !== b || g[25] !== p
          ? ((h = (0, a.jsx)(H.g, {
              conversationId: y,
              method: "teams",
              destination: _,
              recipientName: b,
              preview: p,
            })),
            (g[22] = y),
            (g[23] = _),
            (g[24] = b),
            (g[25] = p),
            (g[26] = h))
          : (h = g[26]),
        h
      )
    }
    let Z = ["User.Read", "AgentIdUser.ReadWrite.IdentityParentedBy"],
      J = [
        "User.Read",
        "TeamsAppInstallation.ReadWriteAndConsentForUser",
        "TeamsAppInstallation.ReadWriteAndConsentForTeam",
        "TeamsAppInstallation.ReadWriteAndConsentForChat",
      ],
      ee = (0, d.bD)(F.u, (e) => void 0),
      et = (0, d.A4)(
        F.u,
        (e) => (e ?? 0) > Date.now(),
        (e, { set: t }) => {
          let n = (e ?? 0) - Date.now()
          if ((t(n > 0), n <= 0)) return
          let a = setTimeout(() => t(!1), n)
          return () => clearTimeout(a)
        },
        { autoDispose: !0 },
      )
    function en(e) {
      let t,
        n,
        h,
        I,
        k,
        C,
        q,
        Q,
        W,
        L,
        V,
        Y,
        H,
        en,
        em,
        ef,
        eh,
        eg,
        ey,
        ex,
        e_,
        eb,
        ej,
        eA,
        ew,
        eM,
        eS,
        ev,
        eT,
        eI,
        ek,
        eN,
        eC,
        eU,
        eq,
        eK,
        eD,
        eF,
        ez,
        eE,
        eP,
        eO,
        eQ,
        eR,
        e$,
        eB,
        eG,
        eW,
        eL,
        eV,
        eY,
        eH,
        eX,
        eZ = (0, s.c)(312),
        {
          api: eJ,
          dotDisplayName: e1,
          agentUserEnabled: e2,
          initialLinkId: e0,
          initialDisplayName: e3,
          initialOriginalDisplayName: e4,
          mode: e6,
          onConnected: e5,
          onClose: e7,
        } = e,
        e9 = void 0 === e6 ? "dialog" : e6,
        e8 = (0, d.gh)(F.u),
        { accountId: te, userId: tt, threadId: tn } = eJ,
        ta = (0, p.A)(),
        ts = (0, d.Ul)(A.kf),
        tl = (0, d.Ul)(A.Kw),
        ti = (0, d.Ul)(A.o8)
      eZ[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (eZ[0] = t)) : (t = eZ[0])
      let { isFetching: tr, refetch: to } = (0, d._U)(w.f, te, t),
        tc = (0, i.jE)(),
        [td, tu] = (0, m.useState)(e0 ?? ""),
        [tm, tp] = (0, m.useState)(e4 ?? e3),
        tf = (0, m.useRef)(!0),
        th = (0, m.useRef)(!1),
        tg = (0, m.useRef)(null)
      ;(eZ[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => (
            (tf.current = !0),
            () => {
              ;((tf.current = !1), tg.current?.())
            }
          )),
          (h = []),
          (eZ[1] = n),
          (eZ[2] = h))
        : ((n = eZ[1]), (h = eZ[2])),
        (0, m.useEffect)(n, h))
      let [ty, tx] = (0, m.useState)(""),
        [t_, tb] = (0, m.useState)("idle"),
        tj = "idle" !== t_,
        [tA, tw] = (0, m.useState)(null)
      ;(eZ[3] !== tA
        ? ((I = () => {
            if (null == tA) return
            let e = setTimeout(() => tw(null), 3e4)
            return () => clearTimeout(e)
          }),
          (k = [tA]),
          (eZ[3] = tA),
          (eZ[4] = I),
          (eZ[5] = k))
        : ((I = eZ[4]), (k = eZ[5])),
        (0, m.useEffect)(I, k))
      let [tM, tS] = (0, m.useState)(null)
      eZ[6] === Symbol.for("react.memo_cache_sentinel") ? ((C = { hostId: u.iwv }), (eZ[6] = C)) : (C = eZ[6])
      let { handleAppConnectOAuthStarted: tv, isAppConnectPending: tT } = (0, j.t)(C),
        { openPendingAppConnectPopup: tI, clearPendingAppConnect: tk } = (0, y.ZN)()
      eZ[7] !== tM || eZ[8] !== tT
        ? ((q =
            null != tM && tT(tM.connectorId, { kind: "return-to-location-state", successState: {}, failureState: {} })),
          (eZ[7] = tM),
          (eZ[8] = tT),
          (eZ[9] = q))
        : (q = eZ[9])
      let tN = q,
        tC = null != te && null != tt,
        tU = tC && !tN
      eZ[10] !== te || eZ[11] !== tt
        ? ((Q = (0, b.dZ)({ accountId: te, userId: tt })), (eZ[10] = te), (eZ[11] = tt), (eZ[12] = Q))
        : (Q = eZ[12])
      let tq = Q
      eZ[13] !== tq || eZ[14] !== tU
        ? ((W = { ...tq, enabled: tU, staleTime: tq.staleTime }), (eZ[13] = tq), (eZ[14] = tU), (eZ[15] = W))
        : (W = eZ[15])
      let { data: tK, isFetching: tD, error: tF } = (0, r.I)(W),
        tz = null
      "loaded" === ts.status && (tz = "personal" === ts.structure ? ti : tl)
      let tE = eJ.queryKey,
        tP = "shared" === eJ.kind,
        tO = (0, d._U)(ee, tE),
        tQ = null != tO,
        tR = (0, d._U)(et, tO),
        t$ = tM?.attemptId,
        tB = tj && ty,
        tG = !!(tB || t$)
      eZ[16] !== tB || eZ[17] !== t$ || eZ[18] !== tE || eZ[19] !== tG
        ? ((L = tG ? [...tE, "setup", tB || null, t$ ?? null] : tE),
          (eZ[16] = tB),
          (eZ[17] = t$),
          (eZ[18] = tE),
          (eZ[19] = tG),
          (eZ[20] = L))
        : (L = eZ[20])
      let tW = L
      eZ[21] !== tA || eZ[22] !== tj
        ? ((V = (e) => {
            let t = e.state.data
            return (
              !(
                !tj ||
                null == tA ||
                "error" === e.state.status ||
                t?.personal_installation === "failed" ||
                t?.personal_installation === "reconnect" ||
                t?.connections?.some(ec)
              ) && 2e3
            )
          }),
          (eZ[21] = tA),
          (eZ[22] = tj),
          (eZ[23] = V))
        : (V = eZ[23])
      let {
        data: tL,
        isFetching: tV,
        error: tY,
      } = (0, r.I)({
        queryKey: tW,
        queryFn: async (e) => {
          let { signal: t } = e,
            n = await eJ.status(t, tB || void 0)
          return (
            tG && n.connections?.some(ed) && (tc.setQueryData(tE, n), tB && "submitted" === t_ && !t.aborted && nk(n)),
            n
          )
        },
        enabled: tU,
        placeholderData: o.rX,
        staleTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchInterval: V,
      })
      eZ[24] !== tL ? ((Y = tL ?? {}), (eZ[24] = tL), (eZ[25] = Y)) : (Y = eZ[25])
      let {
        installation: tH,
        personal_installation: tX,
        agent_user_connected: tZ,
        authorization_connector_id: tJ,
        messaging_authorization_connector_id: t1,
        connections: t2,
        agent_user_chat_url: t0,
        messaging_connection_available: t3,
        aeon_id: t4,
      } = Y
      eZ[26] !== tL?.user_connections
        ? ((H = tL?.user_connections ?? []), (eZ[26] = tL?.user_connections), (eZ[27] = H))
        : (H = eZ[27])
      let t6 = H,
        t5 = (function (e, t, n) {
          if (null != e && null != t)
            return [
              ...(0, D.Tm)(e, B.Ty).filter(
                (e) => "OAUTH" === e.auth_type && e.owners.some((e) => "USER" === e.type && e.id === t),
              ),
              ...n
                .filter((t) => !t.link_id.startsWith("implicit_link::") && !e.some((e) => e.id === t.link_id))
                .map((e) => ({ id: e.link_id, name: e.name, auth_status: "ACTIVE", scopes: [] })),
            ]
        })(tK, tz, t6),
        t7 = null != tL && !tZ && !t2?.length && null == tH,
        t9 = t7 && !tX && !tj && e2
      eZ[28] !== eJ || eZ[29] !== t4
        ? ((en = (0, $.UG)(eJ, t4)), (eZ[28] = eJ), (eZ[29] = t4), (eZ[30] = en))
        : (en = eZ[30])
      let t8 = en,
        ne = t9 && !!te && !!ti && !!t4
      ;(eZ[31] !== t8 || eZ[32] !== e5
        ? ((em = async (e) => {
            let t = await t8.queryFn(e)
            return ("ready" === t && !e.signal.aborted && th.current && tf.current && ((th.current = !1), e5()), t)
          }),
          (eZ[31] = t8),
          (eZ[32] = e5),
          (eZ[33] = em))
        : (em = eZ[33]),
        eZ[34] !== t8 || eZ[35] !== ne || eZ[36] !== em
          ? ((ef = { ...t8, enabled: ne, staleTime: 0, queryFn: em }),
            (eZ[34] = t8),
            (eZ[35] = ne),
            (eZ[36] = em),
            (eZ[37] = ef))
          : (ef = eZ[37]))
      let nt = (0, r.I)(ef),
        nn = t9 && !nt.isError && "provisioning" === nt.data,
        na = "failed" === tX,
        ns = (t9 || "setup" === e9) && t7 && "accepted" !== tX,
        nl = t9 ? "agent-user" : "personal",
        ni = tU && ns && null != tJ
      eZ[38] !== te || eZ[39] !== tJ || eZ[40] !== nl || eZ[41] !== ni || eZ[42] !== tt
        ? ((eh = (0, G.y0)(te, tt, tJ, nl, ni)),
          (eZ[38] = te),
          (eZ[39] = tJ),
          (eZ[40] = nl),
          (eZ[41] = ni),
          (eZ[42] = tt),
          (eZ[43] = eh))
        : (eh = eZ[43])
      let { data: nr, status: no, error: nc, isFetching: nd, refetch: nu } = (0, r.I)(eh),
        nm = ns && (null == tJ || ("success" === no && !nr)),
        np = ns ? nc : null,
        nf = ns && !nm && ("pending" === no || nd),
        nh = tH?.team_id == null ? tH : null,
        ng = t5 ?? [],
        ny = t5?.length === 0,
        nx = ng.find((e) => e.id === td)?.id ?? ""
      ;(td || 1 !== ng.length || (nx = ng[0].id),
        eZ[44] !== tL ? ((eg = (0, G.ou)(tL)), (eZ[44] = tL), (eZ[45] = eg)) : (eg = eZ[45]))
      let n_ = eg,
        nb = n_?.teams_url ?? t0
      eZ[46] !== t2 || eZ[47] !== n_
        ? ((ey = n_ ?? t2?.find(eo)), (eZ[46] = t2), (eZ[47] = n_), (eZ[48] = ey))
        : (ey = eZ[48])
      let nj = ey,
        nA = null != nj || !0 === tZ,
        nw = nh?.user_link_id ?? nj?.user_link_id ?? nx,
        nM = ng.find((e) => e.id === nw),
        nS = nM?.auth_status === "REAUTH_REQUIRED" || "reconnect" === tX,
        nv = null != nj && !t3 && ((null != t5 && null == nM) || nS)
      eZ[49] !== te || eZ[50] !== e8 || eZ[51] !== tt
        ? ((ex = function () {
            return e8.get(A.chatGptAuthenticatedAccountId$) === te && e8.get(A.chatGptAuthenticatedUserId$) === tt
          }),
          (eZ[49] = te),
          (eZ[50] = e8),
          (eZ[51] = tt),
          (eZ[52] = ex))
        : (ex = eZ[52])
      let nT = ex
      eZ[53] !== nT
        ? ((e_ = function () {
            return tf.current && nT()
          }),
          (eZ[53] = nT),
          (eZ[54] = e_))
        : (e_ = eZ[54])
      let nI = e_
      function nk(e) {
        ;(0, G.ou)(e) && nI() && (tb("connected"), e5())
      }
      let nN = t6.find((e) => e.link_id === nw),
        nC = nN?.suggested_display_name
      null == tm && null != nC && tp(nC)
      let nU = nC ?? tm ?? void 0,
        nq = nU?.trim() || tm,
        nK = nU ?? (nw ? void 0 : t6.find((e) => e.link_id === ng[0]?.id)?.suggested_display_name),
        nD = !nA && !na,
        nF = nD && null != t5 && null != nh && null == nN && !nS,
        nz = t9
          ? (tP || null != nN) &&
            nM?.auth_status === "ACTIVE" &&
            ((eX = new Set(
              nM.scopes.map((e) =>
                e
                  .trim()
                  .toLowerCase()
                  .replace(/^https:\/\/graph\.microsoft\.com\//, ""),
              ),
            )),
            Z.every((e) => eX.has(e.toLowerCase())))
          : nN?.personal_installation_ready,
        nE = ng.length > 0 && (ng.length > 1 || (!!td && !nx)) && null == nj && null == nh,
        nP = nE && !nw,
        nO = null != tL && null != t5,
        nQ = nO && !nP && !nF && !na && !nz
      eZ[55] !== te ||
      eZ[56] !== tq.queryKey ||
      eZ[57] !== eJ.dotId ||
      eZ[58] !== tk ||
      eZ[59] !== tE ||
      eZ[60] !== tv ||
      eZ[61] !== tJ ||
      eZ[62] !== nI ||
      eZ[63] !== tP ||
      eZ[64] !== t1 ||
      eZ[65] !== e9 ||
      eZ[66] !== tI ||
      eZ[67] !== tm ||
      eZ[68] !== nM ||
      eZ[69] !== nw ||
      eZ[70] !== tc ||
      eZ[71] !== e8 ||
      eZ[72] !== nq ||
      eZ[73] !== tn ||
      eZ[74] !== tt ||
      eZ[75] !== t9
        ? ((eb = {
            mutationFn: async (e) => {
              let t,
                n,
                a = "messaging" === e
              if (!nI()) throw new DOMException("Account changed", "AbortError")
              let s = a ? t1 : tJ
              if (!s) return
              if (
                (await Promise.all([tc.cancelQueries({ queryKey: tE }), tc.cancelQueries({ queryKey: tq.queryKey })]),
                !nI())
              )
                throw new DOMException("Account changed", "AbortError")
              let l =
                  a && !t9
                    ? void 0
                    : { connectorId: s, productSku: "AEON", oauthPresentation: "new-account" === e ? "popup" : void 0 },
                i = {
                  scope: e8,
                  app: { id: s, name: "Microsoft Teams", installUrl: null },
                  appConnectOptions: l,
                  queryClient: tc,
                  allowBrowserFallback: !1,
                  onOAuthStarted: (n, a) => {
                    if (!nI()) {
                      ;(a?.preventNavigation(), a?.preopenedPopup?.close())
                      return
                    }
                    ;(tc.invalidateQueries({ queryKey: tq.queryKey, refetchType: "none" }),
                      tS({ connectorId: s, attemptId: crypto.randomUUID() }))
                    let i = {
                        orbitTeamsSetup: {
                          accountId: te,
                          userId: tt,
                          threadId: tn,
                          ...(tP ? { sharedDotId: eJ.dotId } : {}),
                          ...(null != nq ? { displayName: nq } : {}),
                          ...(null != tm ? { originalDisplayName: tm } : {}),
                          ...("new-account" !== e && nw ? { linkId: nw } : {}),
                        },
                        ...("setup" === e9 && !tP ? { orbitContactSetup: !0 } : {}),
                      },
                      r = tv({
                        app: { id: s, name: "Microsoft Teams" },
                        appConnectOptions: l,
                        redirectUrl: n,
                        resumeTarget: { kind: "return-to-location-state", successState: i, failureState: i },
                      })
                    "new-account" === e &&
                      null != r &&
                      (t = new Promise((e, t) => {
                        let l = tI(
                          n,
                          (n) => {
                            ;((tg.current = null), tk({ oauthState: r }), nI())
                              ? (tS(null),
                                "success" === n.kind && (0, _.$)(n.appId) === (0, _.$)(s)
                                  ? (tu(n.linkId ?? ""),
                                    Promise.all([
                                      tc.invalidateQueries({ queryKey: tq.queryKey }),
                                      tc.invalidateQueries({ queryKey: tE }),
                                    ]).then(() => e(), t))
                                  : "cancelled" === n.kind
                                    ? e()
                                    : t(Error("Teams authorization failed")))
                              : e()
                          },
                          a?.preopenedPopup,
                        )
                        null == l
                          ? e()
                          : (a?.preventNavigation(),
                            (tg.current = () => {
                              ;(l(), tk({ oauthState: r }), e())
                            }))
                      }))
                  },
                  openInBrowser: er,
                }
              if ("new-account" !== e && nw && (!a || null != nM)) {
                let e = t9 ? Z : J
                n = await (0, g.NY)({
                  ...i,
                  linkId: nw,
                  requestedScopes: a && !t9 ? ["User.Read"] : e,
                  fallbackUrl: "",
                })
              } else n = await (0, g.CI)({ ...i, linkParams: { orbit_setup: !0 } })
              if ("failed" === n.kind) throw n.error ?? Error("Teams authorization could not be started")
              ;("connected-directly" === n.kind &&
                (await Promise.all([
                  tc.invalidateQueries({ queryKey: tq.queryKey }),
                  tc.invalidateQueries({ queryKey: tE }),
                ])),
                await t)
            },
          }),
          (eZ[55] = te),
          (eZ[56] = tq.queryKey),
          (eZ[57] = eJ.dotId),
          (eZ[58] = tk),
          (eZ[59] = tE),
          (eZ[60] = tv),
          (eZ[61] = tJ),
          (eZ[62] = nI),
          (eZ[63] = tP),
          (eZ[64] = t1),
          (eZ[65] = e9),
          (eZ[66] = tI),
          (eZ[67] = tm),
          (eZ[68] = nM),
          (eZ[69] = nw),
          (eZ[70] = tc),
          (eZ[71] = e8),
          (eZ[72] = nq),
          (eZ[73] = tn),
          (eZ[74] = tt),
          (eZ[75] = t9),
          (eZ[76] = eb))
        : (eb = eZ[76])
      let { mutate: nR, isPending: n$, error: nB, variables: nG } = (0, c.n)(eb)
      eZ[77] !== eJ || eZ[78] !== nT
        ? ((ej = async (e) => {
            let t = await eJ.status()
            if (!nT()) throw new DOMException("Account changed", "AbortError")
            let n = t.connections?.find((t) => t.binding_id === e)
            n && "personal" === eJ.kind && (await eJ.disconnectNamedApp(n.binding_id, n.binding_version))
          }),
          (eZ[77] = eJ),
          (eZ[78] = nT),
          (eZ[79] = ej))
        : (ej = eZ[79])
      let {
        mutate: nW,
        isPending: nL,
        error: nV,
      } = (0, c.n)({
        mutationFn: ej,
        onSuccess: () => {
          ;(tx(""),
            tb("idle"),
            tw(null),
            nJ(),
            tc.invalidateQueries({ queryKey: tE, exact: !0 }),
            tc.invalidateQueries({ queryKey: [...tE, "setup"] }))
        },
      })
      ;(eZ[80] !== eJ ||
      eZ[81] !== tE ||
      eZ[82] !== t4 ||
      eZ[83] !== nT ||
      eZ[84] !== ty ||
      eZ[85] !== nh?.install_attempt_id ||
      eZ[86] !== nw ||
      eZ[87] !== e8 ||
      eZ[88] !== nq ||
      eZ[89] !== t9
        ? ((eA = async () => {
            if (!nT()) throw new DOMException("Account changed", "AbortError")
            if (t9 || "shared" === eJ.kind) return eJ.connectAgentUser(nw, t4)
            let e = nh?.install_attempt_id || ty || crypto.randomUUID()
            return (
              tx(e),
              e8.set(ee, tE, void 0),
              eJ.installNamedApp({ target: "personal", user_link_id: nw, install_attempt_id: e, display_name: nq })
            )
          }),
          (eZ[80] = eJ),
          (eZ[81] = tE),
          (eZ[82] = t4),
          (eZ[83] = nT),
          (eZ[84] = ty),
          (eZ[85] = nh?.install_attempt_id),
          (eZ[86] = nw),
          (eZ[87] = e8),
          (eZ[88] = nq),
          (eZ[89] = t9),
          (eZ[90] = eA))
        : (eA = eZ[90]),
        eZ[91] !== t8 ||
        eZ[92] !== eJ ||
        eZ[93] !== nk ||
        eZ[94] !== tE ||
        eZ[95] !== e7 ||
        eZ[96] !== e5 ||
        eZ[97] !== tc ||
        eZ[98] !== tW
          ? ((ew = async (e) => {
              if ("string" == typeof e) {
                ;(await tc.cancelQueries({ queryKey: t8.queryKey, exact: !0 }), (th.current = "provisioning" === e))
                let t = "status_unavailable" === e ? "expired" : e
                ;(tc.setQueryData(t8.queryKey, t), "ready" === e && ((0, $.x5)(tc, eJ), tf.current && (e5(), e7())))
                return
              }
              ;(tb("submitted"), tw(ei), tc.setQueryData(tW, e), tc.setQueryData(tE, e), nk(e))
            }),
            (eZ[91] = t8),
            (eZ[92] = eJ),
            (eZ[93] = nk),
            (eZ[94] = tE),
            (eZ[95] = e7),
            (eZ[96] = e5),
            (eZ[97] = tc),
            (eZ[98] = tW),
            (eZ[99] = ew))
          : (ew = eZ[99]),
        eZ[100] !== tE || eZ[101] !== tc || eZ[102] !== e8 || eZ[103] !== t9
          ? ((eM = (e) => {
              if (e instanceof E.FetchError && 429 === e.status) {
                let t = Date.now() + 6e4,
                  n = Math.min(e.retryAtMs ?? t, t)
                e8.set(ee, tE, (e) => Math.max(e ?? 0, n))
              }
              t9 || tc.invalidateQueries({ queryKey: tE })
            }),
            (eZ[100] = tE),
            (eZ[101] = tc),
            (eZ[102] = e8),
            (eZ[103] = t9),
            (eZ[104] = eM))
          : (eM = eZ[104]),
        eZ[105] !== tE || eZ[106] !== eA || eZ[107] !== ew || eZ[108] !== eM
          ? ((eS = { mutationKey: tE, mutationFn: eA, onSuccess: ew, onError: eM }),
            (eZ[105] = tE),
            (eZ[106] = eA),
            (eZ[107] = ew),
            (eZ[108] = eM),
            (eZ[109] = eS))
          : (eS = eZ[109]))
      let { mutate: nY, isPending: nH, error: nX, reset: nZ } = (0, c.n)(eS),
        nJ = nZ,
        n1 = n$ || tN,
        n2 = n1 || nL || nH,
        n0 = !tC || nm || nf,
        n3 = n2 || n0 || null != np,
        n4 = !nA && (null != tF || "unavailable" === ts.status),
        n6 = null != tY || n4 || null != np,
        n5 = nh?.status,
        n7 = nD && "accepted" === n5,
        n9 = !na && "unknown" === n5,
        n8 = !n7 && nD,
        ae = n6 || (null != nj && !nv && !n_) || nF || na || (n8 && null != nh && "pending" !== n5 && !n9 && !nQ),
        at = n4 || (tY ?? np ?? nX ?? nB ?? nV),
        an = n7 && !nQ,
        aa = an && (null != tA || tV),
        as = ae && (tV || tD || tr || nd),
        al = n2 || as || (aa && !n6)
      ;(eZ[110] !== nn ||
      eZ[111] !== tZ ||
      eZ[112] !== tR ||
      eZ[113] !== tD ||
      eZ[114] !== tJ ||
      eZ[115] !== tV ||
      eZ[116] !== tP ||
      eZ[117] !== t1 ||
      eZ[118] !== nF ||
      eZ[119] !== nQ ||
      eZ[120] !== nv ||
      eZ[121] !== n8 ||
      eZ[122] !== nw ||
      eZ[123] !== n6 ||
      eZ[124] !== n0 ||
      eZ[125] !== nO ||
      eZ[126] !== al
        ? ((ev = al || n0 || nn || !0 === tZ || tR),
          !n6 && nv && (ev = ev || !t1),
          !n6 && n8 && (ev = ev || !nO || (tP && tD) || (!nQ && (tV || tD)) || (nQ ? !tJ : !nw && !nF)),
          (eZ[110] = nn),
          (eZ[111] = tZ),
          (eZ[112] = tR),
          (eZ[113] = tD),
          (eZ[114] = tJ),
          (eZ[115] = tV),
          (eZ[116] = tP),
          (eZ[117] = t1),
          (eZ[118] = nF),
          (eZ[119] = nQ),
          (eZ[120] = nv),
          (eZ[121] = n8),
          (eZ[122] = nw),
          (eZ[123] = n6),
          (eZ[124] = n0),
          (eZ[125] = nO),
          (eZ[126] = al),
          (eZ[127] = ev))
        : (ev = eZ[127]),
        eZ[128] === Symbol.for("react.memo_cache_sentinel")
          ? ((eT = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.error",
              defaultMessage: "Could not complete the request. Try again",
            })),
            (eZ[128] = eT))
          : (eT = eZ[128]))
      let ai = eT
      if (tY || n4 || np) {
        let e
        ;(eZ[129] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.loadFailed",
              defaultMessage: "Could not load Teams setup. Try again",
            })),
            (eZ[129] = e))
          : (e = eZ[129]),
          (ai = e))
      } else if (tQ) {
        let e
        ;(eZ[130] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.rateLimited",
              defaultMessage:
                "Microsoft Teams is receiving too many app-creation requests. Please wait before trying again",
            })),
            (eZ[130] = e))
          : (e = eZ[130]),
          (ai = e))
      } else if (n9) {
        let e
        ;(eZ[131] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.retryIncomplete",
              defaultMessage: "We couldn\u2019t finish connecting your {dot} to Teams",
              values: { dot: "dot" },
            })),
            (eZ[131] = e))
          : (e = eZ[131]),
          (ai = e))
      } else if (nX) {
        let e
        ;(eZ[132] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.userUploadFailed",
              defaultMessage: "Could not confirm the installation for your account. Check Teams before trying again",
            })),
            (eZ[132] = e))
          : (e = eZ[132]),
          (ai = e))
      } else if (
        nm ||
        ("messaging" !== nG &&
          nB instanceof E.FetchError &&
          403 === nB.status &&
          (0, z.d)(nB)?.message === "Selected OAuth action is disabled for this workspace")
      ) {
        let e
        ;(eZ[133] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.installationDisabledByAdmin.dot",
              defaultMessage:
                "Your ChatGPT workspace admin hasn't enabled dot installation in Teams. Contact them to enable it.",
            })),
            (eZ[133] = e))
          : (e = eZ[133]),
          (ai = e))
      } else if (na) {
        let e
        ;(eZ[134] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.installationFailed",
              defaultMessage: "Teams setup is incomplete. Check its status again in a moment",
            })),
            (eZ[134] = e))
          : (e = eZ[134]),
          (ai = e))
      }
      ;(eZ[135] !== n4 ||
      eZ[136] !== an ||
      eZ[137] !== aa ||
      eZ[138] !== n1 ||
      eZ[139] !== nH ||
      eZ[140] !== e9 ||
      eZ[141] !== nQ ||
      eZ[142] !== ny ||
      eZ[143] !== nv ||
      eZ[144] !== n7 ||
      eZ[145] !== nw ||
      eZ[146] !== n9 ||
      eZ[147] !== ae
        ? ((eN = (function ({
            mode: e,
            needsMessagingConnection: t,
            needsFirstAccount: n,
            personalAccepted: a,
            needsAuthorization: s,
            hasPersonalLink: l,
          }) {
            if (t)
              return {
                action: ep.reconnect,
                title: ep.reconnectTitle,
                description: ep.reconnectDescription,
                cancel: ep.notNow,
              }
            let i = n ? ep.personalAuthorization : ep.handleAccountDescription,
              r = ep.installForUser
            return (
              s && (r = l ? ep.reauthorizeInstallation : ep.authorizeInstallation),
              {
                action: r,
                title: ep.title,
                description: "setup" === e ? i : ep.personalSubtitle,
                cancel: a ? ep.close : ep.cancel,
              }
            )
          })({
            mode: e9,
            needsMessagingConnection: nv,
            needsFirstAccount: ny,
            personalAccepted: n7,
            needsAuthorization: nQ,
            hasPersonalLink: !!nw,
          })),
          (ek = (0, a.jsx)(f.A, { ...eN.description })),
          (eI = f.A),
          (eC = (function () {
            if ("setup" === e9) {
              if (n1) return ep.connecting
              if (nH) return ep.installing
            }
            return n4 || (n9 && !nQ)
              ? ep.refresh
              : ae
                ? ep.checkSetupStatus
                : !nv && an
                  ? aa
                    ? ep.confirmingInstallation
                    : ep.checkPersonalInstallation
                  : "setup" === e9
                    ? ep.add
                    : eN.action
          })()),
          (eZ[135] = n4),
          (eZ[136] = an),
          (eZ[137] = aa),
          (eZ[138] = n1),
          (eZ[139] = nH),
          (eZ[140] = e9),
          (eZ[141] = nQ),
          (eZ[142] = ny),
          (eZ[143] = nv),
          (eZ[144] = n7),
          (eZ[145] = nw),
          (eZ[146] = n9),
          (eZ[147] = ae),
          (eZ[148] = eI),
          (eZ[149] = ek),
          (eZ[150] = eN),
          (eZ[151] = eC))
        : ((eI = eZ[148]), (ek = eZ[149]), (eN = eZ[150]), (eC = eZ[151])),
        eZ[152] !== eI || eZ[153] !== eC
          ? ((eU = (0, a.jsx)(eI, { ...eC })), (eZ[152] = eI), (eZ[153] = eC), (eZ[154] = eU))
          : (eU = eZ[154]))
      let ar = eU
      eZ[155] !== tq.queryKey ||
      eZ[156] !== n4 ||
      eZ[157] !== ts.status ||
      eZ[158] !== nR ||
      eZ[159] !== an ||
      eZ[160] !== ev ||
      eZ[161] !== tE ||
      eZ[162] !== nY ||
      eZ[163] !== np ||
      eZ[164] !== nQ ||
      eZ[165] !== nv ||
      eZ[166] !== tc ||
      eZ[167] !== n_ ||
      eZ[168] !== to ||
      eZ[169] !== nu ||
      eZ[170] !== ae
        ? ((eq = (e) => {
            ;(e.preventDefault(),
              !ev &&
                (!n_ || ae) &&
                (ae || an
                  ? (n4 && "unavailable" === ts.status && to(),
                    np && nu(),
                    tc.invalidateQueries({ queryKey: tq.queryKey }),
                    tc.invalidateQueries({ queryKey: tE }))
                  : nv
                    ? nR("messaging")
                    : nQ
                      ? nR("personal")
                      : tc.isMutating({ mutationKey: tE, exact: !0 }) || nY()))
          }),
          (eZ[155] = tq.queryKey),
          (eZ[156] = n4),
          (eZ[157] = ts.status),
          (eZ[158] = nR),
          (eZ[159] = an),
          (eZ[160] = ev),
          (eZ[161] = tE),
          (eZ[162] = nY),
          (eZ[163] = np),
          (eZ[164] = nQ),
          (eZ[165] = nv),
          (eZ[166] = tc),
          (eZ[167] = n_),
          (eZ[168] = to),
          (eZ[169] = nu),
          (eZ[170] = ae),
          (eZ[171] = eq))
        : (eq = eZ[171])
      let ao = eq,
        ac = tC && (null == tL || (!nA && null == t5) || (nf && "pending" === no)) && !n6
      eZ[172] !== nJ
        ? ((eK = function (e) {
            ;(nJ(), tx(""), tb("idle"), tw(null), tu(e), tp(void 0))
          }),
          (eZ[172] = nJ),
          (eZ[173] = eK))
        : (eK = eZ[173])
      let ad = eK
      ;(eZ[174] !== tP
        ? ((eD = tP
            ? (0, a.jsx)(f.A, { id: "orbit.teams.customize.account", defaultMessage: "Microsoft account" })
            : void 0),
          (eZ[174] = tP),
          (eZ[175] = eD))
        : (eD = eZ[175]),
        eZ[176] === Symbol.for("react.memo_cache_sentinel")
          ? ((eF = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.selectAccount",
              defaultMessage: "Select account",
            })),
            (eZ[176] = eF))
          : (eF = eZ[176]))
      let au = n3 || ac || null != nh,
        am = !tJ
      ;(eZ[177] !== nR ? ((ez = () => nR("new-account")), (eZ[177] = nR), (eZ[178] = ez)) : (ez = eZ[178]),
        eZ[179] !== ng ||
        eZ[180] !== nw ||
        eZ[181] !== ad ||
        eZ[182] !== eD ||
        eZ[183] !== au ||
        eZ[184] !== am ||
        eZ[185] !== ez
          ? ((eE = (0, a.jsx)(
              eu,
              {
                mode: "setup",
                fieldLabel: eD,
                label: eF,
                value: nw,
                items: ng,
                disabled: au,
                addAccountDisabled: am,
                onChange: ad,
                onAddAccount: ez,
              },
              "account",
            )),
            (eZ[179] = ng),
            (eZ[180] = nw),
            (eZ[181] = ad),
            (eZ[182] = eD),
            (eZ[183] = au),
            (eZ[184] = am),
            (eZ[185] = ez),
            (eZ[186] = eE))
          : (eE = eZ[186]))
      let ap = eE,
        af = tQ || nm || na || n9,
        ah = "setup" === e9 && (!tC || af || n7 || nA || nv || ny || (null != at && !nO)),
        ag = "connect"
      at || af
        ? (ag = "failed")
        : nF || nv
          ? (ag = "reconnect")
          : nn || n7
            ? (ag = "pending")
            : nA && (ag = "installed")
      let ay = "setup" === e9 && "pending" === ag && (nn || !nQ)
      ;(eZ[187] !== tn ? ((eP = (0, u.JXB)(tn)), (eZ[187] = tn), (eZ[188] = eP)) : (eP = eZ[188]),
        eZ[189] === Symbol.for("react.memo_cache_sentinel") ? ((eO = { enabled: !1 }), (eZ[189] = eO)) : (eO = eZ[189]))
      let ax = (0, d._U)(ay && !tP ? O.cloudAeonByThreadId$ : null, eP, eO)
      eZ[190] !== ai || eZ[191] !== nX || eZ[192] !== t9
        ? ((eQ = t9 && nX ? ((0, M.pZ)(nX) ?? ai) : null),
          (eZ[190] = ai),
          (eZ[191] = nX),
          (eZ[192] = t9),
          (eZ[193] = eQ))
        : (eQ = eZ[193])
      let a_ = eQ,
        ab = null
      if (nn) {
        let e
        ;(eZ[194] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.agentUser.pending",
              defaultMessage: "Setting up in Teams. You can close this dialog.",
            })),
            (eZ[194] = e))
          : (e = eZ[194]),
          (ab = e))
      } else if ("admin_action_required" === nt.data) {
        let e
        ;(eZ[195] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.agentUser.license",
              defaultMessage: "Ask your Microsoft admin to assign a Teams Enterprise seat.",
            })),
            (eZ[195] = e))
          : (e = eZ[195]),
          (ab = e))
      } else if ("failed" === nt.data) ab = ai
      else if ("expired" === nt.data || (nt.isError && "provisioning" === nt.data)) {
        let e
        ;(eZ[196] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.agentUser.unavailable",
              defaultMessage: "Teams setup could not be confirmed. Select Add to Teams to try again.",
            })),
            (eZ[196] = e))
          : (e = eZ[196]),
          (ab = e))
      }
      let aj = "setup" === e9 && !ah,
        aA = aj && a_,
        aw = ah ? "text-sm text-secondary select-none" : "text-sm text-danger select-none",
        aM =
          !nv || at || nF
            ? (0, a.jsxs)(a.Fragment, {
                children: [
                  t9 && ab ? (0, a.jsx)("p", { role: "status", children: ab }) : null,
                  tC
                    ? null
                    : (0, a.jsx)("p", {
                        role: "alert",
                        className: "text-sm text-secondary select-none",
                        children: (0, a.jsx)(f.A, {
                          id: "restricted.aeon.teams.setup.accountRequired.dot",
                          defaultMessage: "Sign in and select a ChatGPT workspace before adding your dot to Teams",
                        }),
                      }),
                  ac && "setup" !== e9
                    ? (0, a.jsx)("p", {
                        role: "status",
                        className: "text-sm text-secondary select-none",
                        children: (0, a.jsx)(f.A, {
                          id: "restricted.aeon.teams.setup.loading",
                          defaultMessage: "Loading Teams setup\u2026",
                        }),
                      })
                    : null,
                  "failed" !== ag || aA ? null : (0, a.jsx)("p", { role: "alert", className: aw, children: a_ ?? ai }),
                  nF
                    ? (0, a.jsx)("p", {
                        role: "alert",
                        className: aw,
                        children: (0, a.jsx)(f.A, {
                          id: "restricted.aeon.teams.setup.installationAccountConnectionMissing",
                          defaultMessage: "No connected Microsoft account matches this Teams installation",
                        }),
                      })
                    : null,
                  n7
                    ? (0, a.jsx)("p", {
                        role: "status",
                        className: "text-sm text-secondary select-none",
                        children: aa
                          ? (0, a.jsx)(f.A, {
                              id: "restricted.aeon.teams.setup.waitingForPersonalInstallation",
                              defaultMessage:
                                "Microsoft accepted the upload. Waiting for Teams to confirm the installation",
                            })
                          : (0, a.jsx)(f.A, {
                              id: "restricted.aeon.teams.setup.personalInstallationPending",
                              defaultMessage:
                                "Microsoft accepted the upload but has not confirmed the installation yet. Check its status in a moment",
                            }),
                      })
                    : null,
                  aj && (ac || nO)
                    ? (0, a.jsx)("div", {
                        className: "flex w-full min-w-0 flex-wrap items-center justify-center gap-2",
                        children:
                          null == nK || tP
                            ? ap
                            : (0, a.jsx)(f.A, {
                                id: "restricted.aeon.teams.setup.identityInAccountGroup",
                                defaultMessage:
                                  "{identity} <destination><preposition>in</preposition> {account}</destination>",
                                values: {
                                  identity: (0, a.jsx)(
                                    U.pd,
                                    {
                                      variant: "inline",
                                      autoSize: !0,
                                      readOnly: !0,
                                      value: nK,
                                      "aria-label": ta.formatMessage({
                                        id: "restricted.aeon.teams.setup.handle.label",
                                        defaultMessage: "Teams handle",
                                      }),
                                    },
                                    "identity",
                                  ),
                                  destination: el,
                                  preposition: es,
                                  account: ap,
                                },
                              }),
                      })
                    : null,
                  "dialog" === e9 && null != t5 && n8
                    ? (0, a.jsxs)(a.Fragment, {
                        children: [
                          nE
                            ? (0, a.jsx)(eu, {
                                label: (0, a.jsx)(f.A, {
                                  id: "restricted.aeon.teams.setup.account",
                                  defaultMessage: "Teams account",
                                }),
                                value: nx,
                                items: ng,
                                disabled: n3,
                                addAccountDisabled: !tJ,
                                onChange: ad,
                                onAddAccount: () => nR("new-account"),
                              })
                            : null,
                          nE || (null == nM && null == nN)
                            ? null
                            : (0, a.jsxs)("div", {
                                className: "flex min-w-0 items-center justify-between gap-3",
                                children: [
                                  (0, a.jsx)("p", {
                                    className: "min-w-0 truncate text-sm text-secondary select-text",
                                    children: nM?.name ?? nN?.name,
                                  }),
                                  null == nh
                                    ? (0, a.jsx)(S.$, {
                                        type: "button",
                                        color: "ghostSecondary",
                                        disabled: n3 || !tJ,
                                        onClick: () => nR("new-account"),
                                        children: (0, a.jsx)(f.A, {
                                          id: "restricted.aeon.teams.setup.useAnotherAccount",
                                          defaultMessage: "Use another account",
                                        }),
                                      })
                                    : null,
                                ],
                              }),
                        ],
                      })
                    : null,
                  nA && !nv
                    ? (0, a.jsx)("p", {
                        role: "status",
                        className: "text-sm text-secondary select-none",
                        children: (0, a.jsx)(f.A, {
                          id: "restricted.aeon.teams.setup.channelInstalled.dot",
                          defaultMessage: "Your dot is installed in Teams",
                        }),
                      })
                    : null,
                ],
              })
            : null,
        aS = "setup" === e9 ? "detailAction" : "dialogAction",
        av = null
      if (nj) {
        let e, t, n
        ;(eZ[197] !== nj.binding_id || eZ[198] !== nW
          ? ((e = () => nW(nj.binding_id)), (eZ[197] = nj.binding_id), (eZ[198] = nW), (eZ[199] = e))
          : (e = eZ[199]),
          eZ[200] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(f.A, { id: "restricted.aeon.teams.setup.disconnect", defaultMessage: "Disconnect" })),
              (eZ[200] = t))
            : (t = eZ[200]),
          eZ[201] !== aS || eZ[202] !== n2 || eZ[203] !== e
            ? ((n = (0, a.jsx)(S.$, {
                type: "button",
                color: "ghostSecondary",
                size: aS,
                disabled: n2,
                onClick: e,
                children: t,
              })),
              (eZ[201] = aS),
              (eZ[202] = n2),
              (eZ[203] = e),
              (eZ[204] = n))
            : (n = eZ[204]),
          (av = n))
      } else if ("dialog" === e9) {
        let e, t
        ;(eZ[205] !== eN.cancel
          ? ((e = (0, a.jsx)(f.A, { ...eN.cancel })), (eZ[205] = eN.cancel), (eZ[206] = e))
          : (e = eZ[206]),
          eZ[207] !== n2 || eZ[208] !== e7 || eZ[209] !== e
            ? ((t = (0, a.jsx)(S.$, {
                type: "button",
                color: "secondary",
                size: "dialogAction",
                disabled: n2,
                onClick: e7,
                children: e,
              })),
              (eZ[207] = n2),
              (eZ[208] = e7),
              (eZ[209] = e),
              (eZ[210] = t))
            : (t = eZ[210]),
          (av = t))
      }
      eZ[211] !== aS ||
      eZ[212] !== tZ ||
      eZ[213] !== ev ||
      eZ[214] !== nm ||
      eZ[215] !== e9 ||
      eZ[216] !== ar ||
      eZ[217] !== al
        ? ((eR =
            tZ || (nm && "setup" !== e9)
              ? null
              : (0, a.jsx)(S.$, {
                  type: "submit",
                  color: "primary",
                  size: aS,
                  loading: al,
                  disabled: ev,
                  children: ar,
                })),
          (eZ[211] = aS),
          (eZ[212] = tZ),
          (eZ[213] = ev),
          (eZ[214] = nm),
          (eZ[215] = e9),
          (eZ[216] = ar),
          (eZ[217] = al),
          (eZ[218] = eR))
        : (eR = eZ[218])
      let aT = eR
      if ("setup" === e9) {
        let e, t, n, s
        if (ac && !n2 && null == nh) {
          let e
          return (
            eZ[219] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(R.MV, {})), (eZ[219] = e))
              : (e = eZ[219]),
            e
          )
        }
        if (nb && !ae) {
          let e, t, n, s, l, i, r
          ;(eZ[220] !== tn ? ((e = (0, u.JXB)(tn)), (eZ[220] = tn), (eZ[221] = e)) : (e = eZ[221]),
            eZ[222] !== tK || eZ[223] !== tz
              ? ((t = null == tK || null == tz ? void 0 : (0, D.Yv)(tK, x.oI, tz)),
                (eZ[222] = tK),
                (eZ[223] = tz),
                (eZ[224] = t))
              : (t = eZ[224]),
            eZ[225] !== tq.queryKey || eZ[226] !== tc
              ? ((n = () => tc.invalidateQueries({ queryKey: tq.queryKey })),
                (eZ[225] = tq.queryKey),
                (eZ[226] = tc),
                (eZ[227] = n))
              : (n = eZ[227]),
            eZ[228] !== nb || eZ[229] !== e || eZ[230] !== t || eZ[231] !== n
              ? ((s = { conversationId: e, destination: nb, sharePointConnected: t, onConnected: n }),
                (eZ[228] = nb),
                (eZ[229] = e),
                (eZ[230] = t),
                (eZ[231] = n),
                (eZ[232] = s))
              : (s = eZ[232]))
          let o = s
          eZ[233] !== e1 || eZ[234] !== tj || eZ[235] !== n_ || eZ[236] !== o || eZ[237] !== nq
            ? ((l =
                null == n_
                  ? (0, a.jsx)(X, { ...o, recipientName: e1 })
                  : (0, a.jsx)(X, { ...o, recipientName: n_.orbit_display_name ?? (tj ? nq : null) })),
              (eZ[233] = e1),
              (eZ[234] = tj),
              (eZ[235] = n_),
              (eZ[236] = o),
              (eZ[237] = nq),
              (eZ[238] = l))
            : (l = eZ[238])
          let c = l
          return (
            eZ[239] !== ai || eZ[240] !== at
              ? ((i = at
                  ? (0, a.jsx)("p", { role: "alert", className: "text-sm text-danger select-none", children: ai })
                  : null),
                (eZ[239] = ai),
                (eZ[240] = at),
                (eZ[241] = i))
              : (i = eZ[241]),
            eZ[242] !== c || eZ[243] !== i
              ? ((r = (0, a.jsxs)("div", { className: "flex flex-col gap-6", children: [c, i] })),
                (eZ[242] = c),
                (eZ[243] = i),
                (eZ[244] = r))
              : (r = eZ[244]),
            r
          )
        }
        if (ay) {
          let e, t, n, s, l, i, r
          eZ[245] !== e1 || eZ[246] !== ax?.data?.display_name
            ? ((e = (e1 ?? ax?.data?.display_name)?.trim()),
              (t = (0, P.x)(e)),
              (eZ[245] = e1),
              (eZ[246] = ax?.data?.display_name),
              (eZ[247] = e),
              (eZ[248] = t))
            : ((e = eZ[247]), (t = eZ[248]))
          let o = !t
          eZ[249] !== o || eZ[250] !== e
            ? ((n = (0, a.jsx)(f.A, {
                id: "orbit.teams.setup.waiting.title",
                defaultMessage: "Adding {hasName, select, true {{name}} other {your {dot}}} to Teams",
                values: { hasName: o, name: e, dot: "dot" },
              })),
              (eZ[249] = o),
              (eZ[250] = e),
              (eZ[251] = n))
            : (n = eZ[251])
          let c = nN?.tenant_name?.trim() || "Teams"
          return (
            eZ[252] !== o || eZ[253] !== e || eZ[254] !== c
              ? ((s = (0, a.jsx)(f.A, {
                  id: "orbit.teams.setup.waiting.description",
                  defaultMessage:
                    "Once connected, {hasName, select, true {<strong>{name}</strong>} other {your {dot}}} will send you a DM in <strong>{destination}</strong>",
                  values: { hasName: o, name: e, dot: "dot", destination: c, strong: ea },
                })),
                (eZ[252] = o),
                (eZ[253] = e),
                (eZ[254] = c),
                (eZ[255] = s))
              : (s = eZ[255]),
            eZ[256] !== ev || eZ[257] !== aa || eZ[258] !== n7 || eZ[259] !== ar
              ? ((l =
                  n7 && !aa ? (0, a.jsx)(S.$, { type: "submit", color: "ghost", disabled: ev, children: ar }) : null),
                (eZ[256] = ev),
                (eZ[257] = aa),
                (eZ[258] = n7),
                (eZ[259] = ar),
                (eZ[260] = l))
              : (l = eZ[260]),
            eZ[261] !== e7 || eZ[262] !== n || eZ[263] !== s || eZ[264] !== l
              ? ((i = (0, a.jsx)(R.vI, { onClose: e7, title: n, description: s, secondaryAction: l })),
                (eZ[261] = e7),
                (eZ[262] = n),
                (eZ[263] = s),
                (eZ[264] = l),
                (eZ[265] = i))
              : (i = eZ[265]),
            eZ[266] !== ao || eZ[267] !== i
              ? ((r = (0, a.jsx)("form", { className: "flex flex-col", onSubmit: ao, children: i })),
                (eZ[266] = ao),
                (eZ[267] = i),
                (eZ[268] = r))
              : (r = eZ[268]),
            r
          )
        }
        if ("pending" === ag) {
          let t
          ;(eZ[269] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(N.I, { asset: l.G, className: "text-info" })), (eZ[269] = t))
            : (t = eZ[269]),
            (e = t))
        } else if ("connect" === ag || "reconnect" === ag) {
          let t
          ;(eZ[270] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)("img", { src: K, alt: "", width: 32, height: 32 })), (eZ[270] = t))
            : (t = eZ[270]),
            (e = t))
        }
        eZ[271] !== ek || eZ[272] !== aA || eZ[273] !== nF || eZ[274] !== na
          ? ((t =
              na || nF
                ? null
                : (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)("p", { className: "text-sm text-secondary select-none", children: ek }),
                      aA &&
                        (0, a.jsx)("p", {
                          role: "alert",
                          className: "mt-3 text-sm text-danger select-none",
                          children: aA,
                        }),
                    ],
                  })),
            (eZ[271] = ek),
            (eZ[272] = aA),
            (eZ[273] = nF),
            (eZ[274] = na),
            (eZ[275] = t))
          : (t = eZ[275])
        let i = t
        return (
          eZ[276] !== ek ||
          eZ[277] !== ag ||
          eZ[278] !== e ||
          eZ[279] !== i ||
          eZ[280] !== tC ||
          eZ[281] !== av ||
          eZ[282] !== ah ||
          eZ[283] !== aM
            ? ((n = ah
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(R.mz, {
                        icon: e,
                        title: (0, a.jsx)(f.A, {
                          id: "restricted.aeon.teams.setup.emptyStateTitle",
                          defaultMessage:
                            "{state, select, failed {Couldn\u2019t set up Teams} reconnect {Reconnect Teams} pending {Waiting for Teams} installed {Teams is installed} other {Connect Teams}}",
                          values: { state: ag },
                        }),
                        description: (0, a.jsxs)("div", {
                          className: "flex flex-col gap-3",
                          children: [aM, tC && "connect" === ag ? ek : null],
                        }),
                      }),
                      av,
                    ],
                  })
                : (0, a.jsxs)(R.kQ, { description: i, children: [aM, av] })),
              (eZ[276] = ek),
              (eZ[277] = ag),
              (eZ[278] = e),
              (eZ[279] = i),
              (eZ[280] = tC),
              (eZ[281] = av),
              (eZ[282] = ah),
              (eZ[283] = aM),
              (eZ[284] = n))
            : (n = eZ[284]),
          eZ[285] !== ao || eZ[286] !== ac || eZ[287] !== aT || eZ[288] !== n
            ? ((s = (0, a.jsxs)("form", {
                className: "flex flex-col gap-6",
                "aria-busy": ac,
                onSubmit: ao,
                children: [n, aT],
              })),
              (eZ[285] = ao),
              (eZ[286] = ac),
              (eZ[287] = aT),
              (eZ[288] = n),
              (eZ[289] = s))
            : (s = eZ[289]),
          s
        )
      }
      return (
        eZ[290] !== e7
          ? ((e$ = (e) => {
              e || e7()
            }),
            (eZ[290] = e7),
            (eZ[291] = e$))
          : (e$ = eZ[291]),
        eZ[292] !== eN.title
          ? ((eB = (0, a.jsx)(v.L3, { children: (0, a.jsx)(f.A, { ...eN.title }) })),
            (eZ[292] = eN.title),
            (eZ[293] = eB))
          : (eB = eZ[293]),
        eZ[294] !== ek
          ? ((eG = (0, a.jsx)(v.rr, { className: "select-none", children: ek })), (eZ[294] = ek), (eZ[295] = eG))
          : (eG = eZ[295]),
        eZ[296] !== eB || eZ[297] !== eG
          ? ((eW = (0, a.jsx)(T.OO, { children: (0, a.jsx)(T.c7, { title: eB, subtitle: eG }) })),
            (eZ[296] = eB),
            (eZ[297] = eG),
            (eZ[298] = eW))
          : (eW = eZ[298]),
        eZ[299] !== aM
          ? ((eL = null == aM ? null : (0, a.jsx)(T.OO, { className: "gap-3", children: aM })),
            (eZ[299] = aM),
            (eZ[300] = eL))
          : (eL = eZ[300]),
        eZ[301] !== aT || eZ[302] !== av
          ? ((eV = (0, a.jsx)(T.OO, { children: (0, a.jsxs)(T.Es, { expandSingleButton: !1, children: [av, aT] }) })),
            (eZ[301] = aT),
            (eZ[302] = av),
            (eZ[303] = eV))
          : (eV = eZ[303]),
        eZ[304] !== ao || eZ[305] !== eW || eZ[306] !== eL || eZ[307] !== eV
          ? ((eY = (0, a.jsxs)(T.R4, { as: "form", onSubmit: ao, children: [eW, eL, eV] })),
            (eZ[304] = ao),
            (eZ[305] = eW),
            (eZ[306] = eL),
            (eZ[307] = eV),
            (eZ[308] = eY))
          : (eY = eZ[308]),
        eZ[309] !== e$ || eZ[310] !== eY
          ? ((eH = (0, a.jsx)(v.lG, { open: !0, size: "compact", onOpenChange: e$, children: eY })),
            (eZ[309] = e$),
            (eZ[310] = eY),
            (eZ[311] = eH))
          : (eH = eZ[311]),
        eH
      )
    }
    function ea(e) {
      return (0, a.jsx)("strong", { className: "font-medium text-default", children: e })
    }
    function es(e) {
      return (0, a.jsx)("span", { className: "text-heading-lg text-tertiary select-none", children: e }, "preposition")
    }
    function el(e) {
      return (0, a.jsx)(
        "span",
        { className: "inline-flex max-w-full min-w-0 items-center gap-2", children: e },
        "destination",
      )
    }
    function ei(e) {
      return (e ?? 0) + 1
    }
    function er(e) {
      ;(0, k.E0)({
        disposition: (0, q.x)({ browser: !0 }) ? "current-tab" : void 0,
        href: e,
        initiator: "side_panel_menu",
        openTarget: "external-browser",
      })
    }
    function eo(e) {
      return null == e.team_id && e.personal_chat_connected
    }
    function ec(e) {
      return e.personal_chat_connected
    }
    function ed(e) {
      return e.personal_chat_connected
    }
    function eu(e) {
      let t,
        n,
        l,
        i,
        r,
        o,
        c,
        d,
        u,
        p,
        h,
        g,
        y,
        x,
        _,
        b,
        j = (0, s.c)(50),
        {
          label: A,
          value: w,
          items: M,
          disabled: v,
          addAccountDisabled: T,
          fieldLabel: k,
          mode: N,
          onChange: U,
          onAddAccount: q,
        } = e,
        D = void 0 === N ? "dialog" : N,
        F = (0, m.useId)()
      ;(j[0] !== M ? ((t = M.map(em)), (j[0] = M), (j[1] = t)) : (t = j[1]),
        j[2] !== U || j[3] !== t || j[4] !== w
          ? ((n = (0, a.jsx)(I.ms.RadioGroup, { value: w, onValueChange: U, children: t })),
            (j[2] = U),
            (j[3] = t),
            (j[4] = w),
            (j[5] = n))
          : (n = j[5]),
        j[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(I.ms.Separator, {})), (j[6] = l))
          : (l = j[6]),
        j[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(f.A, {
              id: "restricted.aeon.teams.setup.addAnotherAccount",
              defaultMessage: "Add another account",
            })),
            (j[7] = i))
          : (i = j[7]),
        j[8] !== T || j[9] !== q
          ? ((r = (0, a.jsx)(I.ms.Item, { disabled: T, onSelect: q, children: i })),
            (j[8] = T),
            (j[9] = q),
            (j[10] = r))
          : (r = j[10]),
        j[11] !== n || j[12] !== r
          ? ((o = (0, a.jsxs)(a.Fragment, { children: [n, l, r] })), (j[11] = n), (j[12] = r), (j[13] = o))
          : (o = j[13]))
      let z = o
      j[14] !== M || j[15] !== w
        ? ((c = M.find((e) => e.id === w)?.name), (j[14] = M), (j[15] = w), (j[16] = c))
        : (c = j[16])
      let E = c
      if (k) {
        let e,
          t = E || A
        return (
          j[17] !== v || j[18] !== k || j[19] !== z || j[20] !== t
            ? ((e = (0, a.jsx)(Q.H, { label: k, matchTriggerWidth: !0, value: t, disabled: v, children: z })),
              (j[17] = v),
              (j[18] = k),
              (j[19] = z),
              (j[20] = t),
              (j[21] = e))
            : (e = j[21]),
          e
        )
      }
      j[22] !== A || j[23] !== D || j[24] !== w
        ? ((d =
            "setup" === D
              ? { container: "max-w-full min-w-0", button: "max-w-full", size: "settingsSelect", label: A }
              : { container: "min-w-0 flex-1", button: "w-full justify-between", size: "dialogAction", label: w || A }),
          (j[22] = A),
          (j[23] = D),
          (j[24] = w),
          (j[25] = d))
        : (d = j[25])
      let P = d
      ;(j[26] !== A || j[27] !== F
        ? ((u = (0, a.jsx)("span", { id: F, className: "sr-only", children: A })),
          (j[26] = A),
          (j[27] = F),
          (j[28] = u))
        : (u = j[28]),
        j[29] !== D
          ? ((p = "setup" === D ? (0, a.jsx)("img", { src: K, alt: "", width: 16, height: 16 }) : null),
            (j[29] = D),
            (j[30] = p))
          : (p = j[30]))
      let O = E || P.label
      return (
        j[31] !== O
          ? ((h = (0, a.jsx)("span", { className: "truncate", children: O })), (j[31] = O), (j[32] = h))
          : (h = j[32]),
        j[33] !== p || j[34] !== h
          ? ((g = (0, a.jsxs)("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [p, h] })),
            (j[33] = p),
            (j[34] = h),
            (j[35] = g))
          : (g = j[35]),
        j[36] === Symbol.for("react.memo_cache_sentinel") ? ((y = (0, a.jsx)(C.Aq_, {})), (j[36] = y)) : (y = j[36]),
        j[37] !== v || j[38] !== F || j[39] !== P.button || j[40] !== P.size || j[41] !== g
          ? ((x = (0, a.jsxs)(S.$, {
              className: P.button,
              "aria-labelledby": F,
              allowShrink: !0,
              color: "outlineSurface",
              type: "button",
              size: P.size,
              disabled: v,
              children: [g, y],
            })),
            (j[37] = v),
            (j[38] = F),
            (j[39] = P.button),
            (j[40] = P.size),
            (j[41] = g),
            (j[42] = x))
          : (x = j[42]),
        j[43] !== z || j[44] !== x
          ? ((_ = (0, a.jsx)(I.Ab, { align: "start", contentWidth: "menu", triggerButton: x, children: z })),
            (j[43] = z),
            (j[44] = x),
            (j[45] = _))
          : (_ = j[45]),
        j[46] !== P.container || j[47] !== u || j[48] !== _
          ? ((b = (0, a.jsxs)("div", { className: P.container, children: [u, _] })),
            (j[46] = P.container),
            (j[47] = u),
            (j[48] = _),
            (j[49] = b))
          : (b = j[49]),
        b
      )
    }
    function em(e) {
      return (0, a.jsx)(I.ms.RadioItem, { value: e.id, children: e.name }, e.id)
    }
    let ep = (0, h.YK)({
      installForUser: { id: "restricted.aeon.teams.setup.installForUser", defaultMessage: "Install for me" },
      reauthorizeInstallation: {
        id: "restricted.aeon.teams.setup.reauthorizeInstallation",
        defaultMessage: "Reconnect with Microsoft",
      },
      authorizeInstallation: {
        id: "restricted.aeon.teams.setup.authorizeInstallation",
        defaultMessage: "Continue with Microsoft",
      },
      add: { id: "restricted.aeon.teams.add", defaultMessage: "Add to Teams" },
      reconnect: { id: "restricted.aeon.teams.setup.reconnect", defaultMessage: "Reconnect Microsoft Teams" },
      confirmingInstallation: {
        id: "restricted.aeon.teams.setup.confirmingInstallation",
        defaultMessage: "Finishing setup\u2026",
      },
      checkPersonalInstallation: {
        id: "restricted.aeon.teams.setup.checkPersonalInstallation",
        defaultMessage: "Check status",
      },
      checkSetupStatus: { id: "restricted.aeon.teams.setup.checkSetupStatus", defaultMessage: "Check status" },
      refresh: { id: "restricted.aeon.teams.setup.refresh", defaultMessage: "Try again" },
      connecting: { id: "restricted.aeon.teams.setup.connecting", defaultMessage: "Connecting\u2026" },
      installing: { id: "restricted.aeon.teams.setup.installing", defaultMessage: "Adding to Teams\u2026" },
      cancel: { id: "restricted.aeon.teams.setup.cancel", defaultMessage: "Cancel" },
      notNow: { id: "restricted.aeon.teams.setup.notNow", defaultMessage: "Not now" },
      close: { id: "restricted.aeon.teams.setup.close", defaultMessage: "Close" },
      personalSubtitle: {
        id: "restricted.aeon.teams.setup.personalSubtitle.dot",
        defaultMessage: "Add your dot to your personal Teams apps",
      },
      reconnectDescription: {
        id: "restricted.aeon.teams.setup.reconnectDescription.dot",
        defaultMessage: "Your dot is still installed. Reconnect your Teams account to keep chatting with it.",
      },
      personalAuthorization: {
        id: "restricted.aeon.teams.setup.personalAuthorization.dot",
        defaultMessage: "Sign in to Microsoft to install your dot",
      },
      handleAccountDescription: {
        id: "restricted.aeon.teams.setup.handleAccountDescription.dot",
        defaultMessage: "Choose the account to add your dot to Teams",
      },
      reconnectTitle: { id: "restricted.aeon.teams.setup.reconnectTitle", defaultMessage: "Reconnect Microsoft Teams" },
      title: { id: "restricted.aeon.teams.setup.title", defaultMessage: "Add to Teams" },
    })
  },
}
//# sourceMappingURL=469182.bdc032def8.js.map
