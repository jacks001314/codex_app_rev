export const __rspack_esm_ids = [735794]
export const __webpack_modules__ = {
  QoeD(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      s = n("RqCy"),
      o = n("PGrW"),
      l = n("AApV"),
      i = n("ho10"),
      c = n("VsZQ"),
      u = n("Uokk"),
      d = n("SPnB"),
      p = n("MM0V"),
      m = n("ygO2"),
      f = n("fUne"),
      h = n("mUDD"),
      g = n("zLIa"),
      y = n("OWtl"),
      v = n("odCE"),
      x = n("VDGE"),
      _ = n("gczs"),
      q = n("LBQ7"),
      b = n("nhrr")
    function w(e) {
      let t,
        n,
        d,
        q,
        w,
        A,
        j,
        D,
        k,
        S,
        R,
        M,
        N,
        O,
        C,
        E = (0, a.c)(118),
        { target: U, pluginId: T, pluginName: P, picker: z, onBack: L, onSavingChange: W, userId: F } = e,
        K = (0, s.gh)(y.u),
        G = (0, c.A)(),
        Y = (0, l.useId)(),
        Q = (0, o.L7)((0, s.WT)(_.jO, U.accountId)),
        B = null != z
      E[0] !== T || E[1] !== B || E[2] !== U.accountId || E[3] !== U.serviceAccountId || E[4] !== F
        ? ((t = {
            accountId: U.accountId,
            dotServiceAccountId: U.serviceAccountId,
            userId: F,
            pluginId: T,
            useFreshCache: B,
          }),
          (E[0] = T),
          (E[1] = B),
          (E[2] = U.accountId),
          (E[3] = U.serviceAccountId),
          (E[4] = F),
          (E[5] = t))
        : (t = E[5])
      let { data: $, isStale: Z, isFetchedAfterMount: X, error: V, refetch: H, isFetching: J } = (0, s.S2)(_.XR, t),
        [ee, et] = (0, l.useState)(),
        [en, er] = (0, l.useState)("editing"),
        ea = (0, l.useRef)(null)
      !ee && $ && !V && (X || (z && !Z)) && et(I($, U.serviceAccountId))
      let es = "saving" === en,
        eo = (Q || !1) && null != ee && "saved" !== en
      E[6] !== ee || E[7] !== eo || E[8] !== es || E[9] !== en
        ? ((n = eo && !es && "conflict" !== en && "" !== ee.reason.trim()),
          (E[6] = ee),
          (E[7] = eo),
          (E[8] = es),
          (E[9] = en),
          (E[10] = n))
        : (n = E[10])
      let el = n
      E[11] !== el || E[12] !== ee || E[13] !== W || E[14] !== T || E[15] !== K || E[16] !== U || E[17] !== F
        ? ((d = function (e) {
            ;(e.preventDefault(),
              e.stopPropagation(),
              el &&
                F &&
                ((ea.current = ea.current ?? crypto.randomUUID()),
                W?.(!0),
                er("saving"),
                (0, _.DT)(K, {
                  target: U,
                  pluginId: T,
                  userId: F,
                  pending: ee.pending,
                  reason: ee.reason,
                  audience: ee.audience,
                  idempotencyKey: ea.current,
                })
                  .then((e) => er(e ? "saved" : "conflict"))
                  .catch((e) => er(e instanceof x.fk && 409 === e.status ? "conflict" : "error"))
                  .finally(() => W?.(!1))))
          }),
          (E[11] = el),
          (E[12] = ee),
          (E[13] = W),
          (E[14] = T),
          (E[15] = K),
          (E[16] = U),
          (E[17] = F),
          (E[18] = d))
        : (d = E[18])
      let ei = d
      E[19] !== H || E[20] !== U.serviceAccountId
        ? ((q = async function () {
            let e = await H()
            e.isSuccess && (et(I(e.data, U.serviceAccountId)), (ea.current = null), er("editing"))
          }),
          (E[19] = H),
          (E[20] = U.serviceAccountId),
          (E[21] = q))
        : (q = E[21])
      let ec = q
      if (Q)
        if (ee)
          if ("saved" === en) {
            let e,
              t = ee.pending ? "update" : "send"
            ;(E[27] !== t
              ? ((e = (0, r.jsx)(p.l, {
                  type: "success",
                  role: "status",
                  content: (0, r.jsx)(u.A, {
                    id: "sharedDot.connectionRequest.saved",
                    defaultMessage:
                      "{action, select, update {Your request has been updated} other {Request sent to your workspace admins}}",
                    values: { action: t },
                  }),
                })),
                (E[27] = t),
                (E[28] = e))
              : (e = E[28]),
              (w = e))
          } else {
            let e, t, n, a, s, o, l, i, c, d, m
            ;(E[29] !== ee.original || E[30] !== ee.pending
              ? ((e =
                  ee.original &&
                  (0, r.jsx)(p.l, {
                    content: (0, r.jsx)(u.A, {
                      id: "sharedDot.connectionRequest.previous",
                      defaultMessage:
                        "{state, select, pending {You already have a pending request for this connection. You can update it below} fulfilled {Your previous request was fulfilled. You can request another connection below} other {Your previous request was closed. You can request another connection below}}",
                      values: { state: ee.pending ? "pending" : ee.original.resolution },
                    }),
                  })),
                (E[29] = ee.original),
                (E[30] = ee.pending),
                (E[31] = e))
              : (e = E[31]),
              E[32] !== ee.original
                ? ((t =
                    ee.original?.closing_note &&
                    (0, r.jsx)("p", {
                      className: "text-sm whitespace-pre-wrap select-text",
                      children: ee.original.closing_note,
                    })),
                  (E[32] = ee.original),
                  (E[33] = t))
                : (t = E[33]))
            let f = z ? "picker" : "dialog"
            E[34] !== f
              ? ((n = (0, r.jsx)(u.A, {
                  id: "sharedDot.connectionRequest.reason",
                  defaultMessage:
                    "{view, select, picker {What access does this {dot} need?} other {Why do you need this connection?}}",
                  values: { view: f, dot: "dot" },
                })),
                (E[34] = f),
                (E[35] = n))
              : (n = E[35])
            let h = !z
            ;(E[36] !== G || E[37] !== z
              ? ((a = z
                  ? void 0
                  : G.formatMessage({ id: "sharedDot.connectionRequest.placeholder", defaultMessage: "Add a reason" })),
                (E[36] = G),
                (E[37] = z),
                (E[38] = a))
              : (a = E[38]),
              E[39] !== ee
                ? ((s = (e) => et({ ...ee, reason: e.target.value })), (E[39] = ee), (E[40] = s))
                : (s = E[40]),
              E[41] !== ee.reason || E[42] !== es || E[43] !== h || E[44] !== a || E[45] !== s
                ? ((o = (0, r.jsx)(g.TM, {
                    autoFocus: h,
                    required: !0,
                    rows: 4,
                    maxLength: 4e3,
                    disabled: es,
                    value: ee.reason,
                    placeholder: a,
                    onChange: s,
                  })),
                  (E[41] = ee.reason),
                  (E[42] = es),
                  (E[43] = h),
                  (E[44] = a),
                  (E[45] = s),
                  (E[46] = o))
                : (o = E[46]),
              E[47] !== o || E[48] !== n
                ? ((l = (0, r.jsxs)("label", {
                    className: "flex flex-col gap-2 text-sm font-medium text-default",
                    children: [n, o],
                  })),
                  (E[47] = o),
                  (E[48] = n),
                  (E[49] = l))
                : (l = E[49]),
              E[50] !== ee || E[51] !== es || E[52] !== U.accountId
                ? ((i =
                    ee.audience &&
                    (0, r.jsx)(
                      b.f,
                      {
                        accountId: U.accountId,
                        disabled: es,
                        value: ee.audience,
                        onChange: (e) => et({ ...ee, audience: e }),
                      },
                      ee.original?.revision,
                    )),
                  (E[50] = ee),
                  (E[51] = es),
                  (E[52] = U.accountId),
                  (E[53] = i))
                : (i = E[53]),
              E[54] !== J || E[55] !== ec || E[56] !== en
                ? ((c =
                    "conflict" === en &&
                    (0, r.jsx)(p.l, {
                      type: "error",
                      role: "alert",
                      content: (0, r.jsx)(u.A, {
                        id: "sharedDot.connectionRequest.conflict",
                        defaultMessage:
                          "This request changed while you were editing. Reloading will discard your edits.",
                      }),
                      primaryCtaText: (0, r.jsx)(u.A, {
                        id: "sharedDot.connectionRequest.reload",
                        defaultMessage: "Reload request",
                      }),
                      isPrimaryCtaDisabled: J,
                      onPrimaryCtaClick: () => void ec(),
                    })),
                  (E[54] = J),
                  (E[55] = ec),
                  (E[56] = en),
                  (E[57] = c))
                : (c = E[57]),
              E[58] !== en
                ? ((d =
                    "error" === en &&
                    (0, r.jsx)(p.l, {
                      type: "error",
                      role: "alert",
                      content: (0, r.jsx)(u.A, {
                        id: "sharedDot.connectionRequest.error",
                        defaultMessage: "Couldn't save your request. Please try again",
                      }),
                    })),
                  (E[58] = en),
                  (E[59] = d))
                : (d = E[59]),
              E[60] !== l || E[61] !== i || E[62] !== c || E[63] !== d || E[64] !== e || E[65] !== t
                ? ((m = (0, r.jsxs)(r.Fragment, { children: [e, t, l, i, c, d] })),
                  (E[60] = l),
                  (E[61] = i),
                  (E[62] = c),
                  (E[63] = d),
                  (E[64] = e),
                  (E[65] = t),
                  (E[66] = m))
                : (m = E[66]),
              (w = m))
          }
        else {
          let e
          ;(E[23] !== V || E[24] !== J || E[25] !== H
            ? ((e = V
                ? (0, r.jsx)(p.l, {
                    type: "error",
                    role: "alert",
                    content: (0, r.jsx)(u.A, {
                      id: "sharedDot.workspaceDraft.loadError",
                      defaultMessage: "Couldn\u2019t load your request",
                    }),
                    primaryCtaText: (0, r.jsx)(u.A, { id: "sharedDot.workspaceDraft.retry", defaultMessage: "Retry" }),
                    isPrimaryCtaDisabled: J,
                    onPrimaryCtaClick: () => void H(),
                  })
                : (0, r.jsx)(v.j, {})),
              (E[23] = V),
              (E[24] = J),
              (E[25] = H),
              (E[26] = e))
            : (e = E[26]),
            (w = e))
        }
      else {
        let e
        ;(E[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(u.A, {
              id: "sharedDot.workspaceDraft.unavailable",
              defaultMessage: "Workspace connection requests are unavailable.",
            })),
            (E[22] = e))
          : (e = E[22]),
          (w = e))
      }
      let eu = z ? "back" : "cancel",
        ed = z ? "outline" : "secondary",
        ep = z ? "catalogAction" : void 0,
        em = "saved" === en ? "done" : eu
      ;(E[67] !== em
        ? ((A = (0, r.jsx)(u.A, {
            id: "sharedDot.connectionRequest.back",
            defaultMessage: "{action, select, done {Done} back {Back} other {Cancel}}",
            values: { action: em },
          })),
          (E[67] = em),
          (E[68] = A))
        : (A = E[68]),
        E[69] !== L || E[70] !== es || E[71] !== ed || E[72] !== ep || E[73] !== A
          ? ((j = (0, r.jsx)(m.$, { type: "button", disabled: es, onClick: L, color: ed, size: ep, children: A })),
            (E[69] = L),
            (E[70] = es),
            (E[71] = ed),
            (E[72] = ep),
            (E[73] = A),
            (E[74] = j))
          : (j = E[74]),
        E[75] !== el || E[76] !== ee || E[77] !== eo || E[78] !== Y || E[79] !== z || E[80] !== es
          ? ((D =
              eo &&
              (0, r.jsx)(m.$, {
                type: "submit",
                form: Y,
                color: "primary",
                disabled: !el,
                loading: es,
                size: z ? "catalogAction" : void 0,
                className: z ? "flex-1 justify-center" : void 0,
                children: z
                  ? (0, r.jsx)(u.A, {
                      id: "sharedDot.connectionRequest.pickerSubmit",
                      defaultMessage: "{action, select, update {Update request} other {Send request}}",
                      values: { action: ee.pending ? "update" : "send" },
                    })
                  : (0, r.jsx)(u.A, {
                      id: "sharedDot.connectionRequest.dialogSubmit",
                      defaultMessage: "{action, select, update {Save changes} other {Send}}",
                      values: { action: ee.pending ? "update" : "send" },
                    }),
              })),
            (E[75] = el),
            (E[76] = ee),
            (E[77] = eo),
            (E[78] = Y),
            (E[79] = z),
            (E[80] = es),
            (E[81] = D))
          : (D = E[81]),
        E[82] !== j || E[83] !== D
          ? ((k = (0, r.jsxs)(r.Fragment, { children: [j, D] })), (E[82] = j), (E[83] = D), (E[84] = k))
          : (k = E[84]))
      let ef = k,
        eh = String(!!z?.dotName),
        eg = z?.dotName ?? ""
      E[85] !== P || E[86] !== eh || E[87] !== eg
        ? ((S = (0, r.jsx)(u.A, {
            id: "sharedDot.connectionRequest.description",
            defaultMessage:
              "Ask a workspace admin to set up a {pluginName} connection for {hasDotName, select, true {{dotName}} other {this {dot}}}",
            values: { pluginName: P, hasDotName: eh, dotName: eg, dot: "dot" },
          })),
          (E[85] = P),
          (E[86] = eh),
          (E[87] = eg),
          (E[88] = S))
        : (S = E[88])
      let ey = S
      if (z) {
        let e, t, n, a, s, o
        E[89] !== ef
          ? ((e = (0, r.jsx)("div", {
              className: "-mx-5 flex items-center gap-3 border-t border-subtle px-5 pt-3",
              children: ef,
            })),
            (E[89] = ef),
            (E[90] = e))
          : (e = E[90])
        let l = e
        return (
          E[91] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, r.jsx)("h3", {
                className: "text-base font-medium text-default",
                "data-connection-request-heading": !0,
                tabIndex: -1,
                children: (0, r.jsx)(u.A, {
                  id: "sharedDot.connectionRequest.title",
                  defaultMessage: "Request a connection",
                }),
              })),
              (E[91] = t))
            : (t = E[91]),
          E[92] !== ey
            ? ((n = (0, r.jsxs)("div", {
                children: [t, (0, r.jsx)("p", { className: "mt-1 text-sm text-secondary", children: ey })],
              })),
              (E[92] = ey),
              (E[93] = n))
            : (n = E[93]),
          E[94] !== w || E[95] !== Y || E[96] !== ei || E[97] !== n
            ? ((a = (0, r.jsxs)("form", { id: Y, onSubmit: ei, className: "flex flex-col gap-4", children: [n, w] })),
              (E[94] = w),
              (E[95] = Y),
              (E[96] = ei),
              (E[97] = n),
              (E[98] = a))
            : (a = E[98]),
          E[99] !== l || E[100] !== z.footer
            ? ((s = z.footer ? (0, i.createPortal)(l, z.footer) : l), (E[99] = l), (E[100] = z.footer), (E[101] = s))
            : (s = E[101]),
          E[102] !== a || E[103] !== s
            ? ((o = (0, r.jsxs)(r.Fragment, { children: [a, s] })), (E[102] = a), (E[103] = s), (E[104] = o))
            : (o = E[104]),
          o
        )
      }
      return (
        E[105] === Symbol.for("react.memo_cache_sentinel")
          ? ((R = (0, r.jsx)(f.L3, {
              children: (0, r.jsx)(u.A, {
                id: "sharedDot.connectionRequest.dialogTitle",
                defaultMessage: "Request workspace connection",
              }),
            })),
            (E[105] = R))
          : (R = E[105]),
        E[106] !== ey
          ? ((M = (0, r.jsx)(h.OO, {
              children: (0, r.jsx)(h.c7, {
                titleSize: "base",
                subtitleSize: "sm",
                title: R,
                subtitle: (0, r.jsx)(f.rr, { children: ey }),
              }),
            })),
            (E[106] = ey),
            (E[107] = M))
          : (M = E[107]),
        E[108] !== w
          ? ((N = (0, r.jsx)(h.OO, { children: (0, r.jsx)("div", { className: "flex flex-col gap-4", children: w }) })),
            (E[108] = w),
            (E[109] = N))
          : (N = E[109]),
        E[110] !== ef
          ? ((O = (0, r.jsx)(h.OO, { children: (0, r.jsx)(h.Es, { children: ef }) })), (E[110] = ef), (E[111] = O))
          : (O = E[111]),
        E[112] !== Y || E[113] !== ei || E[114] !== M || E[115] !== N || E[116] !== O
          ? ((C = (0, r.jsxs)(h.R4, { as: "form", id: Y, size: "viewport", onSubmit: ei, children: [M, N, O] })),
            (E[112] = Y),
            (E[113] = ei),
            (E[114] = M),
            (E[115] = N),
            (E[116] = O),
            (E[117] = C))
          : (C = E[117]),
        C
      )
    }
    function I(e, t) {
      let n = e.request,
        r = n?.status === "open" ? n : null
      return { original: n, pending: r, reason: r?.reason ?? "", audience: (0, q.mc)(r, t, e.requested_people_enabled) }
    }
    n.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            n,
            l = (0, a.c)(10),
            i = (0, o.L7)((0, s.yv)(d.o8)),
            { accountId: c, dotId: u, serviceAccountId: p } = e.target
          return (
            l[0] !== c || l[1] !== u || l[2] !== e.pluginId || l[3] !== p || l[4] !== i
              ? ((t = JSON.stringify([c, i, u, p, e.pluginId])),
                (l[0] = c),
                (l[1] = u),
                (l[2] = e.pluginId),
                (l[3] = p),
                (l[4] = i),
                (l[5] = t))
              : (t = l[5]),
            l[6] !== e || l[7] !== t || l[8] !== i
              ? ((n = (0, r.jsx)(w, { ...e, userId: i }, t)), (l[6] = e), (l[7] = t), (l[8] = i), (l[9] = n))
              : (n = l[9]),
            n
          )
        },
      },
    )
  },
  gczs(e, t, n) {
    var r = n("RqCy"),
      a = n("SPnB"),
      s = n("Kwur"),
      o = n("LBQ7"),
      l = n("liTb"),
      i = n("OWtl"),
      c = n("OMIV"),
      u = n("rvFo")
    let d = (0, r.Q8)(i.u, (e, t, { get: n }) =>
      e.derived$(null, () => {
        let e = n(a.PO)
        return (
          n(c.JW, "853110088") &&
          "allowed" === n(a.m0).status &&
          !e.accountLoading &&
          "workspace" === e.accountStructure &&
          e.accountId === t &&
          n(a.chatGptAuthenticatedAccountId$) === t &&
          null != n(a.o8) &&
          n(c.JW, "971852422") &&
          n(c.JW, "2653599419")
        )
      }),
    )
    function p(e, { accountId: t, userId: n }) {
      if (null == n || e.get(a.o8) !== n || !e.get(d, t))
        throw Error("Authenticated request identity changed or is unavailable")
      return n
    }
    function m(e) {
      if (!e.dotServiceAccountId) throw Error("A Dot service account is required")
      return {
        request_type: "workspace_connection",
        target_id: e.pluginId,
        dot_service_account_id: e.dotServiceAccountId,
      }
    }
    let f = (0, r.vU)(i.u, (e, { get: t, scope: n }) => ({
      enabled: t(d, e.accountId) && null != e.userId && t(a.o8) === e.userId,
      queryKey: ["dot-workspace-connection-request", e.accountId, e.pluginId, e.userId, e.dotServiceAccountId],
      queryFn: async ({ signal: t }) => {
        let r = () => p(n, e),
          a = await s.Request.safePost("/admin-requests", {
            additionalHeaders: { "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: e.accountId, userId: r() },
            requestBody: { request: { operation: "get_latest", subject: m(e) } },
            signal: t,
            retry: !1,
            assertRequestCurrent: r,
          })
        return (t.throwIfAborted(), r(), a)
      },
      refetchOnMount: !!e.useFreshCache || "always",
      refetchOnWindowFocus: "always",
      retry: !1,
      staleTime: u.D.ONE_MINUTE,
    }))
    n.d(
      t,
      {},
      {
        DT: async function (e, t) {
          let { target: n, pluginId: r, userId: a, pending: i, audience: c } = t,
            u = { accountId: n.accountId, dotServiceAccountId: n.serviceAccountId, pluginId: r, userId: a },
            d = () => {
              ;(t.assertCurrent?.(), p(e, u))
            },
            h = m(u),
            g = t.reason.trim(),
            y = (0, o.p6)(c, i)
          d()
          let v = await s.Request.safePost("/admin-requests", {
            additionalHeaders: { "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: n.accountId, userId: a },
            assertRequestCurrent: d,
            retry: !1,
            requestBody: {
              request: i
                ? { operation: "update", request_id: i.id, revision: i.revision, reason: g, ...y }
                : {
                    operation: "create",
                    subject: h,
                    idempotency_key: t.idempotencyKey,
                    origin_url: `https://chatgpt.com${(0, l.xP)(n.dotId)}`,
                    reason: g,
                    ...y,
                  },
            },
          })
          if ((d(), !v.request)) throw Error("Request response is missing")
          return (await e.query.cancel(f, u), d(), e.query.setData(f, u, v), (0, o.Qz)(v.request, g, c))
        },
        Es: p,
        XR: f,
        jO: d,
      },
    )
  },
  nhrr(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      s = n("RqCy"),
      o = n("PGrW"),
      l = n("AApV"),
      i = n("VsZQ"),
      c = n("Uokk"),
      u = n("SPnB"),
      d = n("ygO2"),
      p = n("bVeK"),
      m = n("NRR1"),
      f = n("rTPf"),
      h = n("OWtl"),
      g = n("Z1L7"),
      y = n("ENs9"),
      v = n("wuZu"),
      x = n("IZAr")
    let _ = (0, s.Q8)(h.u, (e, t, { get: n }) =>
      e.derived$(null, () => t.map(({ id: e, label: t }) => t ?? n(f.xW, e))),
    )
    function q(e) {
      return { ...(0, g.xP)(e), id: e.account_user_id }
    }
    function b(e) {
      let { id: t } = e
      return t
    }
    n.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            n,
            h,
            g,
            w,
            I,
            A,
            j,
            D,
            k,
            S,
            R,
            M,
            N = (0, a.c)(52),
            { accountId: O, value: C, onChange: E, disabled: U } = e,
            T = (0, i.A)(),
            [P, z] = (0, l.useState)(C.length > 0),
            [L, W] = (0, l.useState)(""),
            F = (0, o.L7)((0, s.yv)(u.Kw)),
            K = (0, o.L7)((0, s.yv)(u.o8)),
            G = (0, o.L7)((0, s.yv)(m.DO)) === O,
            Y = C.length >= 20
          N[0] !== G || N[1] !== Y || N[2] !== U || N[3] !== L
            ? ((t = !G || Y || U ? "" : L.trim()), (N[0] = G), (N[1] = Y), (N[2] = U), (N[3] = L), (N[4] = t))
            : (t = N[4])
          let { data: Q, isEnabled: B, isError: $ } = (0, s.S2)(f.DC, t)
          N[5] !== G || N[6] !== C ? ((n = G ? C : []), (N[5] = G), (N[6] = C), (N[7] = n)) : (n = N[7])
          let Z = (0, o.L7)((0, s.WT)(_, n))
          if (!P) {
            let e, t, n, a
            return (
              N[8] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = () => z(!0)),
                  (t = (0, r.jsx)(p.D_h, {})),
                  (n = (0, r.jsx)(c.A, {
                    id: "sharedDot.connectionRequest.addAudience",
                    defaultMessage: "Add people",
                  })),
                  (N[8] = e),
                  (N[9] = t),
                  (N[10] = n))
                : ((e = N[8]), (t = N[9]), (n = N[10])),
              N[11] !== U
                ? ((a = (0, r.jsxs)(d.$, {
                    type: "button",
                    color: "ghostSecondary",
                    className: "self-start",
                    disabled: U,
                    onClick: e,
                    children: [t, n],
                  })),
                  (N[11] = U),
                  (N[12] = a))
                : (a = N[12]),
              a
            )
          }
          N[13] !== T
            ? ((h = T.formatMessage({
                id: "sharedDot.connectionRequest.people",
                defaultMessage: "Who else might need access?",
              })),
              (N[13] = T),
              (N[14] = h))
            : (h = N[14])
          let X = h
          N[15] !== C ? ((g = new Set(C.map(b))), (N[15] = C), (N[16] = g)) : (g = N[16])
          let V = g,
            H = !G || !B || $
          N[17] !== F || N[18] !== Q || N[19] !== K || N[20] !== V || N[21] !== H
            ? ((w = H
                ? []
                : Q?.filter((e) => e.id !== K && e.account_user_id !== F && !V.has(e.account_user_id)).map(q)),
              (N[17] = F),
              (N[18] = Q),
              (N[19] = K),
              (N[20] = V),
              (N[21] = H),
              (N[22] = w))
            : (w = N[22])
          let J = w,
            ee = H ? "error" : "empty"
          ;(N[23] !== X
            ? ((I = (0, r.jsx)("span", { className: "font-medium text-default", children: X })),
              (N[23] = X),
              (N[24] = I))
            : (I = N[24]),
            N[25] !== T
              ? ((A = T.formatMessage({
                  id: "sharedDot.connectionRequest.peoplePlaceholder",
                  defaultMessage: "Search by name or email",
                })),
                (N[25] = T),
                (N[26] = A))
              : (A = N[26]))
          let et = Y ? "limit" : ee
          return (
            N[27] !== et
              ? ((j = (0, r.jsx)(c.A, {
                  id: "sharedDot.connectionRequest.searchStatus",
                  defaultMessage:
                    "{status, select, limit {You can add up to {limit} people.} error {Couldn\u2019t search workspace members.} other {No matching workspace members}}",
                  values: { status: et, limit: 20 },
                })),
                (N[27] = et),
                (N[28] = j))
              : (j = N[28]),
            N[29] !== E || N[30] !== C
              ? ((D = (e) => {
                  let { id: t, label: n } = e
                  return E([...C, { id: t, label: n }])
                }),
                (N[29] = E),
                (N[30] = C),
                (N[31] = D))
              : (D = N[31]),
            N[32] !== U || N[33] !== J || N[34] !== X || N[35] !== L || N[36] !== D || N[37] !== A || N[38] !== j
              ? ((k = (0, r.jsx)(y.X, {
                  ariaLabel: X,
                  disabled: U,
                  loadingSize: "compact",
                  query: L,
                  onQueryChange: W,
                  placeholder: A,
                  options: J,
                  emptyMessage: j,
                  onSelectOption: D,
                })),
                (N[32] = U),
                (N[33] = J),
                (N[34] = X),
                (N[35] = L),
                (N[36] = D),
                (N[37] = A),
                (N[38] = j),
                (N[39] = k))
              : (k = N[39]),
            N[40] !== U || N[41] !== T || N[42] !== Z || N[43] !== E || N[44] !== X || N[45] !== C
              ? ((S =
                  C.length > 0 &&
                  (0, r.jsx)(x.p, {
                    variant: "selection",
                    title: X,
                    children: C.map((e, t) => {
                      let { id: n, label: a } = e,
                        s =
                          Z[t] ??
                          a ??
                          T.formatMessage(
                            { id: "sharedDot.connectionRequest.unavailablePerson", defaultMessage: "Member {number}" },
                            { number: t + 1 },
                          )
                      return (0, r.jsx)(
                        v.h,
                        {
                          size: "compact",
                          label: s,
                          colorKey: n,
                          trailingContent: (0, r.jsx)(d.$, {
                            type: "button",
                            color: "ghostSecondary",
                            size: "icon",
                            disabled: U,
                            "aria-label": T.formatMessage(
                              { id: "sharedDot.connectionRequest.removePerson", defaultMessage: "Remove {name}" },
                              { name: s },
                            ),
                            onClick: () => E(C.filter((e) => e.id !== n)),
                            children: (0, r.jsx)(p.Gmf, {}),
                          }),
                        },
                        n,
                      )
                    }),
                  })),
                (N[40] = U),
                (N[41] = T),
                (N[42] = Z),
                (N[43] = E),
                (N[44] = X),
                (N[45] = C),
                (N[46] = S))
              : (S = N[46]),
            N[47] === Symbol.for("react.memo_cache_sentinel")
              ? ((R = (0, r.jsx)("p", {
                  className: "text-secondary",
                  children: (0, r.jsx)(c.A, {
                    id: "sharedDot.connectionRequest.audienceHelp",
                    defaultMessage: "You\u2019re already included. Admins decide who gets access.",
                  }),
                })),
                (N[47] = R))
              : (R = N[47]),
            N[48] !== k || N[49] !== S || N[50] !== I
              ? ((M = (0, r.jsxs)("div", { className: "flex min-w-0 flex-col gap-2 text-sm", children: [I, k, S, R] })),
                (N[48] = k),
                (N[49] = S),
                (N[50] = I),
                (N[51] = M))
              : (M = N[51]),
            M
          )
        },
      },
    )
  },
  LBQ7(e, t, n) {
    var r = n("SZCv"),
      a = n.n(r)
    function s(e, t) {
      if (null == e) return null
      let n = e.map(({ id: e }) => e)
      return a()(n, t?.requested_account_user_ids ?? []) ? null : { requested_account_user_ids: n }
    }
    n.d(
      t,
      {},
      {
        Qz: function (e, t, n) {
          return "open" === e.status && e.reason === t && null == s(n, e)
        },
        mc: function (e, t, n) {
          return t && !0 === n ? (e?.requested_account_user_ids ?? []).map((e) => ({ id: e })) : null
        },
        p6: s,
      },
    )
  },
  sxce(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      s = n("VsZQ"),
      o = n("X3K1"),
      l = n("AWNZ"),
      i = n("ZEx5")
    function c(e) {
      return (0, r.jsx)(
        l.ic,
        {
          size: "compact",
          inset: !1,
          icon: (0, r.jsx)(o.X, { size: "custom", className: "size-8 rounded-full" }),
          label: (0, r.jsx)(o.X, { as: "span", size: "sm", className: "block", widthPercent: e }),
          description: (0, r.jsx)(o.X, { as: "span", size: "sm", className: "block", widthPercent: 38 }),
          controlSizing: "content",
          control: (0, r.jsx)(o.X, { size: "custom", className: "h-5 w-8 rounded-full" }),
        },
        e,
      )
    }
    n.d(
      t,
      {},
      {
        p: function () {
          let e,
            t,
            n,
            o = (0, a.c)(5),
            l = (0, s.A)()
          return (
            o[0] !== l
              ? ((e = l.formatMessage({ id: "sharedDot.connections.loading", defaultMessage: "Loading connections" })),
                (o[0] = l),
                (o[1] = e))
              : (e = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, r.jsx)(i.t, { variant: "rows", children: [56, 68, 44].map(c) })), (o[2] = t))
              : (t = o[2]),
            o[3] !== e
              ? ((n = (0, r.jsx)("div", { role: "status", "aria-label": e, children: t })), (o[3] = e), (o[4] = n))
              : (n = o[4]),
            n
          )
        },
      },
    )
  },
  zdp0(e, t, n) {
    var r = n("u2dk")
    n.d(
      t,
      {},
      {
        p: function (e) {
          return e && null == (0, r.kk)(e) ? e : void 0
        },
      },
    )
  },
  hYFa(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      s = n("FvYa"),
      o = n("bVeK"),
      l = n("E6P3"),
      i = n("a6Zv"),
      c = n("zdp0")
    n.d(
      t,
      {},
      {
        z: function (e) {
          let t,
            n,
            u,
            d,
            p,
            m = (0, a.c)(15),
            { className: f, connectorId: h, name: g, logoUrl: y, logoDarkUrl: v } = e,
            x = (0, i.Y)()
          m[0] !== y ? ((t = (0, c.p)(y)), (m[0] = y), (m[1] = t)) : (t = m[1])
          let _ = t
          m[2] !== v ? ((n = (0, c.p)(v)), (m[2] = v), (m[3] = n)) : (n = m[3])
          let q = n,
            b = x ? (q ?? _) : (_ ?? q),
            w = null == h ? void 0 : g
          ;(m[4] === Symbol.for("react.memo_cache_sentinel") ? ((u = (0, r.jsx)(o.wdY, {})), (m[4] = u)) : (u = m[4]),
            m[5] !== f || m[6] !== h || m[7] !== v || m[8] !== y || m[9] !== w
              ? ((d = (0, r.jsx)(s.R, {
                  alt: "",
                  className: f,
                  connectorId: h,
                  knownAppId: w,
                  logoUrl: y,
                  logoDarkUrl: v,
                  loadRemote: !1,
                  fallback: u,
                })),
                (m[5] = f),
                (m[6] = h),
                (m[7] = v),
                (m[8] = y),
                (m[9] = w),
                (m[10] = d))
              : (d = m[10]))
          let I = d
          return (
            m[11] !== f || m[12] !== I || m[13] !== b
              ? ((p = null == b ? I : (0, r.jsx)(l.R, { alt: "", className: f, src: b, fallback: I })),
                (m[11] = f),
                (m[12] = I),
                (m[13] = b),
                (m[14] = p))
              : (p = m[14]),
            p
          )
        },
      },
    )
  },
  KOIp(e, t, n) {
    var r = n("fo2r"),
      a = n("H5Qk"),
      s = n("OH43"),
      o = n("SPnB"),
      l = n("Kwur"),
      i = n("gczs"),
      c = n("OWtl"),
      u = n("rvFo")
    let d = (0, r.vU)(c.u, ({ accountId: e, dotId: t }, { get: n, scope: r }) => {
        let a = { accountId: e, userId: n(o.o8) }
        return {
          queryKey: ["pending-dot-plugin-ids", e, a.userId, t],
          queryFn: async ({ signal: n }) => {
            let s = (0, i.Es)(r, a),
              o = await l.Request.safePost("/admin-requests", {
                additionalHeaders: { "x-openai-use-sheep": "1" },
                expectedIdentity: { accountId: e, userId: s },
                requestBody: { request: { operation: "list_pending_plugins_for_dot", dot_id: t } },
                signal: n,
                retry: !1,
                assertRequestCurrent: () => (0, i.Es)(r, a),
              })
            return (n.throwIfAborted(), (0, i.Es)(r, a), o.pending_plugin_ids ?? null)
          },
          retry: !1,
          refetchOnMount: "always",
          staleTime: u.D.ONE_MINUTE,
        }
      }),
      p = (0, a.zR)({ id: "sharedDot.connections.editPendingRequest", defaultMessage: "Edit pending request" }),
      m = (0, r.i1)(c.u, (e, { get: t }) => {
        if (!e || !t(i.jO, e.accountId)) return !1
        let { data: n } = t(i.XR, { ...e, userId: t(o.o8), useFreshCache: !0 })
        return n?.request?.status === "open"
      }),
      f = (0, r.bD)(c.u, (e) => new Set(), void 0, { autoDispose: u.D.ONE_MINUTE }),
      h = (0, r.i1)(c.u, (e, { get: t }) => {
        if (e?.serviceAccountId == null || !t(i.jO, e.accountId)) return new Set()
        let n = t(d, e),
          r = new Set(n.data),
          a = t(o.o8)
        for (let s of t(f, { target: e, userId: a })) {
          let o = t(
              i.XR,
              { accountId: e.accountId, dotServiceAccountId: e.serviceAccountId, userId: a, pluginId: s },
              { enabled: !1 },
            ),
            l = null != n.data && n.dataUpdatedAt >= o.dataUpdatedAt + u.D.ONE_MINUTE
          o.data?.request?.status !== "open" || l || r.add(s)
        }
        return r
      })
    function g(e) {
      return null != e && (0, s.Y)(e.replace(/^plugin_/, ""))
    }
    n.d(
      t,
      {},
      {
        _d: m,
        _t: g,
        aU: function (e) {
          return null != e.id && null != e.connectorId && ![e.id, e.connectorId, e.connectionAppId].some(g)
        },
        g7: function (e, t, n) {
          let r = e.get(o.o8)
          e.set(f, { target: t, userId: r }, (e) => new Set(e).add(n))
        },
        nX: p,
        tf: h,
      },
    )
  },
  rTPf(e, t, n) {
    var r = n("CpsU"),
      a = n.n(r),
      s = n("fo2r"),
      o = n("meUz"),
      l = n("SPnB"),
      i = n("Kwur"),
      c = n("hlkZ"),
      u = n("AOG7"),
      d = n("OWtl"),
      p = n("Wuyk"),
      m = n("rvFo")
    let f = (0, s.T1)(d.u, ({ accountId: e, userId: t, namesOnly: n = !1 }, { scope: r }) => {
        let s = null
        return (l, u) => {
          u.throwIfAborted()
          let d = (0, o.udX)()
          if (s?.account?.signal.aborted || null == s) {
            let o = { lookups: [{ accountUserId: l, signal: u, result: d }] }
            s = o
            let p = (0, c.hI)(r, e, t)
            ;((o.account = p),
              setTimeout(() => {
                s === o && (s = null)
                let t = o.lookups.filter((e) => !e.signal.aborted || (e.result.reject(e.signal.reason), !1))
                Promise.all(
                  a()(t, 50).map(async (t) => {
                    try {
                      p.signal.throwIfAborted()
                      let r = await i.Request.safeGet("/spaces/people", {
                        parameters: {
                          query: {
                            account_id: e,
                            ...(n ? { names_only: !0 } : { include_profile_details: !0 }),
                            account_user_ids: t.map((e) => e.accountUserId),
                            limit: t.length,
                          },
                        },
                        signal: p.signal,
                      })
                      for (let e of (p.signal.throwIfAborted(), t))
                        e.result.resolve(r.items.find((t) => t.account_user_id === e.accountUserId) ?? null)
                    } catch (e) {
                      for (let n of t) n.result.reject(e)
                    }
                  }),
                ).finally(p.stop)
              }, 0))
          } else s.lookups.push({ accountUserId: l, signal: u, result: d })
          return d.promise
        }
      }),
      h = (0, s.vU)(d.u, (e, { get: t }) => {
        let n = t(c.DO),
          r = t(l.chatGptAuthenticatedUserId$),
          a = t(l.kf),
          s = null == n ? null : t(f, { accountId: n, userId: r })
        return {
          enabled: null != n && null != r && "loaded" === a.status && "workspace" === a.structure,
          queryKey: ["space-person", n, r, e],
          staleTime: 3e5,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (null == s) throw Error("account id is required")
            let n = await s(e, t)
            return (t.throwIfAborted(), n)
          },
        }
      }),
      g = (0, s.vU)(d.u, (e, { get: t }) => {
        let n = t(c.DO),
          r = t(l.chatGptAuthenticatedUserId$),
          a = t(l.kf),
          s =
            "loaded" === a.status
              ? "workspace" === a.structure
              : "workspace" === a.structureAtLogin && n === t(l.chatGptAuthenticatedAccountId$)
        return {
          enabled: null != n && null != r && s,
          queryKey: ["space-person-name", n, r, e],
          staleTime: 3e5,
          retry: !1,
          queryFn: async ({ signal: a }) => {
            if (null == n) return null
            let s = t(f, { accountId: n, userId: r, namesOnly: !0 }),
              o = await s(e, a)
            return (a.throwIfAborted(), o?.name?.trim() || null)
          },
        }
      }),
      y = (0, s.i1)(d.u, (e, { get: t }) => {
        if (null == e) return null
        let n = t(h, e, { enabled: !1 }).data?.name?.trim()
        if (n) return n
        let r = t(g, e)
        return r.isError ? t(h, e).data?.name?.trim() || null : (r.data ?? null)
      }),
      v = (0, s.vU)(d.u, (e, { get: t, scope: n }) => {
        let r = t(c.DO),
          a = t(l.chatGptAuthenticatedUserId$)
        return {
          enabled: null != r && r === t(l.Ys) && e.length > 0,
          queryKey: ["space-people", r, a, e],
          staleTime: m.D.THIRTY_SECONDS,
          gcTime: m.D.ONE_MINUTE,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (
              (await new Promise((e, n) => {
                let r = () => {
                    ;(clearTimeout(a), n(new DOMException("Aborted", "AbortError")))
                  },
                  a = setTimeout(() => {
                    ;(t.removeEventListener("abort", r), e())
                  }, 150)
                ;(t.addEventListener("abort", r, { once: !0 }), t.aborted && r())
              }),
              null == r)
            )
              throw Error("account id is required")
            let s = (0, c.hI)(n, r, a),
              o = AbortSignal.any([t, s.signal])
            try {
              o.throwIfAborted()
              let t = await (0, u.We)(r, e, o)
              for (let e of (o.throwIfAborted(), t)) {
                let t = n.query.snapshot(h, e.account_user_id),
                  r = t.getData(),
                  a = e.profile_username === r?.profile_username,
                  s = {
                    ...r,
                    ...e,
                    name: e.name ?? r?.name ?? null,
                    profile_username: a ? r?.profile_username : null,
                    profile_url: a ? r?.profile_url : null,
                  }
                ;((s.avatar_url = s.avatar_url ?? r?.avatar_url),
                  t.setData(s, { updatedAt: a ? (n.queryClient.getQueryState(t.queryKey)?.dataUpdatedAt ?? 0) : 0 }))
              }
              return t.map((e) => ({ ...e, name: e.name ?? null }))
            } finally {
              s.stop()
            }
          },
        }
      }),
      x = (0, s.i1)(d.u, (e, { get: t }) => (null == e || null == t(c.DO) ? null : (t(h, e).data?.avatar_url ?? null))),
      _ = (0, s.i1)(d.u, (e, { get: t }) => (null == e ? null : t(h, e).data?.name?.trim() || null))
    n.d(t, {}, { DC: v, Ks: h, ik: _, tg: x, xW: y })
  },
  AOG7(e, t, n) {
    var r = n("niyd"),
      a = n("Qj3r"),
      s = n("jwbD"),
      o = n("h6fL"),
      l = n("rvFo"),
      i = n("kK7d"),
      c = n("GEsy"),
      u = n("eShZ")
    async function d(e, t, n, { includeProfilePhotos: r = !1, includeTotal: a, limit: s = 10 } = {}) {
      return (
        await i.CodexRequest.safeGet("/accounts/{account_id}/users", {
          parameters: {
            path: { account_id: e },
            query: { limit: s, offset: 0, query: t, include_profile_photos: r, include_total: a },
          },
          signal: n,
        })
      ).items
    }
    n.d(
      t,
      {},
      {
        AB: d,
        C4: async function (e, t, n) {
          let r = t.trim().toLowerCase(),
            a = await d(e, r, n)
          return a.find((e) => e.email?.trim().toLowerCase() === r)?.account_user_id
        },
        Nc: function (e, t) {
          let n,
            u,
            d,
            p,
            m,
            f,
            h,
            g = (0, r.c)(23)
          g[0] !== t ? ((n = void 0 === t ? {} : t), (g[0] = t), (g[1] = n)) : (n = g[1])
          let { includeMemberCounts: y } = n,
            v = void 0 !== y && y,
            { accountId: x, authMethod: _ } = (0, o.As)()
          g[2] !== e ? ((u = e.trim()), (g[2] = e), (g[3] = u)) : (u = g[3])
          let q = u,
            b = (0, c.o)(q, 150)
          return (
            g[4] !== v ? ((d = v ? ["member-counts"] : []), (g[4] = v), (g[5] = d)) : (d = g[5]),
            g[6] !== x || g[7] !== q || g[8] !== d
              ? ((p = ["workspace-groups", x, q, ...d]), (g[6] = x), (g[7] = q), (g[8] = d), (g[9] = p))
              : (p = g[9]),
            g[10] !== x || g[11] !== _ || g[12] !== b || g[13] !== q
              ? ((m = (0, s.TE)(_) && null != x && q.length > 0 && q === b),
                (g[10] = x),
                (g[11] = _),
                (g[12] = b),
                (g[13] = q),
                (g[14] = m))
              : (m = g[14]),
            g[15] !== x || g[16] !== v || g[17] !== q
              ? ((f = async (e) => {
                  let { signal: t } = e
                  if (null == x) throw Error("account id is required")
                  return (
                    await i.CodexRequest.safeGet("/accounts/{account_id}/groups", {
                      parameters: {
                        path: { account_id: x },
                        query: { limit: 10, offset: 0, query: q, include_member_counts: v, include_total: !1 },
                      },
                      signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
                    })
                  ).items
                }),
                (g[15] = x),
                (g[16] = v),
                (g[17] = q),
                (g[18] = f))
              : (f = g[18]),
            g[19] !== p || g[20] !== m || g[21] !== f
              ? ((h = {
                  queryKey: p,
                  enabled: m,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: f,
                  staleTime: l.D.ONE_MINUTE,
                }),
                (g[19] = p),
                (g[20] = m),
                (g[21] = f),
                (g[22] = h))
              : (h = g[22]),
            (0, a.I)(h)
          )
        },
        Nv: function (e, t) {
          let n,
            i,
            u,
            p,
            m,
            f,
            h,
            g = (0, r.c)(23)
          g[0] !== t ? ((n = void 0 === t ? {} : t), (g[0] = t), (g[1] = n)) : (n = g[1])
          let { includeProfilePhotos: y } = n,
            v = void 0 !== y && y,
            { accountId: x, authMethod: _ } = (0, o.As)()
          g[2] !== e ? ((i = e.trim()), (g[2] = e), (g[3] = i)) : (i = g[3])
          let q = i,
            b = (0, c.o)(q, 150)
          return (
            g[4] !== v ? ((u = v ? ["profile-photos"] : []), (g[4] = v), (g[5] = u)) : (u = g[5]),
            g[6] !== x || g[7] !== q || g[8] !== u
              ? ((p = ["workspace-users", x, q, ...u]), (g[6] = x), (g[7] = q), (g[8] = u), (g[9] = p))
              : (p = g[9]),
            g[10] !== x || g[11] !== _ || g[12] !== b || g[13] !== q
              ? ((m = (0, s.TE)(_) && null != x && q.length > 0 && q === b),
                (g[10] = x),
                (g[11] = _),
                (g[12] = b),
                (g[13] = q),
                (g[14] = m))
              : (m = g[14]),
            g[15] !== x || g[16] !== v || g[17] !== q
              ? ((f = (e) => {
                  let { signal: t } = e
                  if (null == x) throw Error("account id is required")
                  return d(x, q, AbortSignal.any([t, AbortSignal.timeout(15e3)]), { includeProfilePhotos: v })
                }),
                (g[15] = x),
                (g[16] = v),
                (g[17] = q),
                (g[18] = f))
              : (f = g[18]),
            g[19] !== p || g[20] !== m || g[21] !== f
              ? ((h = {
                  queryKey: p,
                  enabled: m,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: f,
                  staleTime: l.D.ONE_MINUTE,
                }),
                (g[19] = p),
                (g[20] = m),
                (g[21] = f),
                (g[22] = h))
              : (h = g[22]),
            (0, a.I)(h)
          )
        },
        We: async function (e, t, n) {
          try {
            return (
              await i.CodexRequest.safeGet("/spaces/people", {
                parameters: { query: { account_id: e, query: t, limit: 10, offset: 0 } },
                signal: n,
              })
            ).items
          } catch (e) {
            if (!(e instanceof u.FetchError && 404 === e.status)) throw e
          }
          return d(e, t, n)
        },
      },
    )
  },
  Z1L7(e, t, n) {
    function r(e) {
      return e.name ?? e.email ?? e.id
    }
    n.d(
      t,
      {},
      {
        $4: r,
        BM: function ({
          currentAccountUserId: e,
          existingAccountUserIds: t,
          selectedAccountUserIds: n,
          workspaceUsers: r,
        }) {
          let a = new Set(t),
            s = new Set(n)
          return r?.filter((t) => t.account_user_id !== e && !a.has(t.account_user_id) && !s.has(t.account_user_id))
        },
        xP: function (e) {
          return {
            chipLabel: e.email ?? void 0,
            colorKey: e.account_user_id,
            id: `user:${e.account_user_id}`,
            label: r(e),
            secondaryLabel: e.email ?? void 0,
          }
        },
      },
    )
  },
}
//# sourceMappingURL=735794.8ee1bb8fbe.js.map
