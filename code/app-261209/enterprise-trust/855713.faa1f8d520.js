export const __rspack_esm_ids = [855713]
export const __webpack_modules__ = {
  Wy3O(e, t, n) {
    var a = n("RqCy"),
      i = n("edPQ"),
      s = n("HVBu"),
      r = n.n(s),
      l = n("ASxG"),
      o = n("mRsi"),
      d = n("GaA7"),
      c = n("OWtl")
    let u = l.Ikc({ requestId: l.YjP(), sourceId: l.YjP().min(1), status: l.k5n(["open", "closed", "unknown"]) }),
      m = (0, a.A4)(
        c.u,
        (e) => "unknown",
        (e, { get: t, set: n }) => {
          let a
          if (null == e) return
          let s = !0,
            l = (e) => {
              s && n(e)
            }
          if ("iab" === e.backend) {
            let t = d.appServices?.browserHost
            if (null == t) return
            a = t.subscribeIabPreviewAvailability(e.providerTabId, l)
          } else {
            if (!Number.isSafeInteger(e.tabId) || e.tabId <= 0) return
            let s = d.appServices?.browserTabs
            if (null == s) {
              var c, m
              let a, s, l, d
              if (!t(o.BW)) return
              return (
                (c = e),
                (m = n),
                (s = crypto.randomUUID()),
                (l = (e) => {
                  if (!(e instanceof CustomEvent)) return
                  let t = u.safeParse(e.detail).data
                  t?.requestId === s &&
                    ("unknown" !== t.status && (a = t.sourceId),
                    t.sourceId === a && ("closed" === t.status && d(), m(t.status)))
                }),
                (d = r()(() => {
                  ;(window.removeEventListener(i.JI, l),
                    window.dispatchEvent(new CustomEvent(i.oP, { detail: { requestId: s } })))
                })),
                window.addEventListener(i.JI, l),
                window.dispatchEvent(
                  new CustomEvent(i.TS, { detail: { tabId: c.tabId, providerTabId: c.providerTabId, requestId: s } }),
                ),
                d
              )
            }
            a = s.subscribeChromePreviewAvailability({ tabId: e.tabId, providerTabId: e.providerTabId }, l)
          }
          let p = () => {
            s && ((s = !1), n("unknown"))
          }
          a.onRpcBroken(p)
          let g = a.then(
            (e) => (e.onRpcBroken(p), e),
            () => (p(), null),
          )
          return () => {
            ;((s = !1), a[Symbol.dispose](), g.then((e) => e?.[Symbol.dispose]()))
          }
        },
        { autoDispose: !0 },
      )
    n.d(t, {}, { S: m })
  },
  CweT(e, t, n) {
    n.d(t, { g: () => g })
    var a = n("niyd"),
      i = n("RqCy"),
      s = n("PGrW"),
      r = n("mRsi"),
      l = n("GaA7"),
      o = n("OWtl"),
      d = n("Wy3O"),
      c = n("edPQ"),
      u = n("ASxG")
    let m = u.Ikc({ requestId: u.YjP(), result: u.k5n(c.SL) })
    var p = n("C5Nw")
    function g(e) {
      let t,
        n,
        u = (0, a.c)(5),
        g = (0, i.gh)(o.u),
        w = l.appServices?.browserHost
      u[0] !== e
        ? ((t = e?.backend === "iab" && null != w ? { backend: "iab", providerTabId: e.providerTabId } : null),
          (u[0] = e),
          (u[1] = t))
        : (t = u[1])
      let b = (0, s.L7)((0, i.WT)(d.S, t)),
        x = (0, s.No)((0, i.yv)(e?.backend === "chrome" && null == w && r.BW))
      if (null != e && ("iab" === e.backend ? null != w && "open" === b : null != w || x))
        return (
          u[2] !== g || u[3] !== e
            ? ((n = (t) => {
                let n
                ;(w
                  ? w.focusBrowserPreview(e).then(h)
                  : ((n = crypto.randomUUID()),
                    new Promise((t) => {
                      let a = 0,
                        i = (e) => {
                          ;(window.clearTimeout(r), window.removeEventListener(c.XH, s), t(e))
                        },
                        s = (e) => {
                          if (!(e instanceof CustomEvent)) return
                          let t = m.safeParse(e.detail)
                          if (t.success && t.data.requestId === n)
                            switch (t.data.result) {
                              case "accepted":
                                a++
                                break
                              case "focused":
                                i("opened")
                                break
                              case "unavailable":
                                0 == --a && i("destination_unavailable")
                            }
                        },
                        r = window.setTimeout(() => i("failed"), 5e3)
                      ;(window.addEventListener(c.XH, s),
                        window.dispatchEvent(new CustomEvent(c.Xu, { detail: { ...e, requestId: n } })),
                        0 === a && i("unconfirmed"))
                    }))
                )
                  .catch(f)
                  .then((e) => {
                    ;(("destination_unavailable" === e || "failed" === e) && (0, p.U)(g), t?.(e))
                  })
              }),
              (u[2] = g),
              (u[3] = e),
              (u[4] = n))
            : (n = u[4]),
          n
        )
    }
    function f() {
      return "failed"
    }
    function h(e) {
      return e ? "opened" : "destination_unavailable"
    }
  },
  afBU(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      openBrowserTab: { id: "browserUse.handoff.openTab", defaultMessage: "Open browser tab" },
      openCloudBrowser: { id: "chatgptConversations.cloudBrowser.handoff.open", defaultMessage: "Open cloud browser" },
      completeSignIn: {
        id: "chatgptConversations.cloudBrowser.inline.completeSignIn",
        defaultMessage: "Complete sign-in",
      },
      completeVerification: {
        id: "chatgptConversations.cloudBrowser.inline.completeVerification",
        defaultMessage: "Complete verification",
      },
      takeOver: { id: "chatgptConversations.cloudBrowser.inline.takeOver", defaultMessage: "Take control" },
      cloudBrowserName: {
        id: "chatgptConversations.cloudBrowser.inline.provider",
        defaultMessage: "ChatGPT\u2019s browser",
      },
    })
    n.d(t, {}, { g: a })
  },
  C5Nw(e, t, n) {
    var a = n("alUj"),
      i = n("Uokk"),
      s = n("SGsN")
    n.d(
      t,
      {},
      {
        U: function (e) {
          e.get(s.Id).info(
            (0, a.jsx)(i.A, { id: "browserUseCard.tabUnavailable", defaultMessage: "This tab is no longer available" }),
          )
        },
      },
    )
  },
  QBSL(e, t, n) {
    var a = n("ASxG"),
      i = n("zx0p")
    let s = a
        .Ikc({
          responseMessageId: a.uRe().optional(),
          acknowledgement: a
            .Ikc({
              fingerprint: a.YjP(),
              externalUrlHostname: a.YjP().optional(),
              action: a.k5n(["accept", "decline", "cancel"]),
              persist: a.k5n(["session", "always"]).nullable(),
            })
            .nullable(),
          walletEnrollment: a
            .Ikc({
              fingerprint: a.YjP().min(1),
              registrationId: a.YjP().min(1),
              responseMessageId: a.uRe().optional(),
              telemetry: a
                .Ikc({
                  attemptId: a.gZm(),
                  enrollmentRequestId: a
                    .YjP()
                    .regex(/^[0-9a-f]{64}$/)
                    .optional(),
                  linkId: a.YjP().min(1),
                  entrypoint: a.k5n(["messaging", "browser"]).optional(),
                })
                .optional(),
            })
            .optional(),
        })
        .refine((e) => null == e.walletEnrollment || (null == e.acknowledgement && null == e.responseMessageId)),
      r = (0, i.g)("codex-orbit-elicitation-responses", "Elicitation history", s)
    n.d(
      t,
      {},
      {
        $A: async function (e, t, n = t?.responseMessageId) {
          let a = !1
          return (
            await r(e, (e) =>
              null != e &&
              (null == t ||
                e.walletEnrollment?.fingerprint !== t.fingerprint ||
                e.walletEnrollment.registrationId !== t.registrationId ||
                e.walletEnrollment.responseMessageId !== n)
                ? e
                : ((a = !0), { acknowledgement: null, ...(n && { responseMessageId: n }) }),
            ),
            a
          )
        },
        Hg: async function (e, t) {
          await r(e, (e) => {
            if (null == e || null != e.walletEnrollment) throw Error("Missing elicitation response attempt")
            return { acknowledgement: e.acknowledgement ?? t }
          })
        },
        dK: async function (e, t) {
          await r(e, (e) => {
            if (
              null != e &&
              (null == e.walletEnrollment ||
                e.walletEnrollment.fingerprint !== t.fingerprint ||
                e.walletEnrollment.registrationId !== t.registrationId ||
                e.walletEnrollment.responseMessageId !== t.responseMessageId)
            )
              throw Error("Elicitation request already has a response")
            return e ?? { acknowledgement: null, walletEnrollment: t }
          })
        },
        ss: async function (e) {
          return r(e)
        },
        uD: async function (e, t, n = t?.responseMessageId) {
          await r(e, (e) => {
            if (null == e || null != e.acknowledgement || null != e.walletEnrollment || e.responseMessageId !== n)
              throw Error("Missing unsent elicitation response claim")
            return null == t ? null : { acknowledgement: null, walletEnrollment: t }
          })
        },
      },
    )
  },
  fRky(e, t, n) {
    var a = n("fo2r"),
      i = n("H5Qk"),
      s = n("UhfC"),
      r = n("svjy"),
      l = n("tSEg"),
      o = n("xFOT"),
      d = n("hL0E")
    let c = (0, i.zR)({ id: "restricted.aeon.computer.handoffOpen", defaultMessage: "Open computer" }),
      u = (0, i.zR)({ id: "restricted.aeon.browser.handoffOpen", defaultMessage: "Open browser tab" }),
      m = (0, a.i1)(l.GD, ({ conversationId: e, orbitId: t }, { get: n, scope: a }) => {
        let i = "local-thread" === a.value.routeKind && a.value.conversationId === e,
          s = null != t && "other" === a.value.routeKind && a.value.orbitId === t
        return (!i && !s) || n(l.Rj) || !n(d.vL) ? null : n(r.g).formatMessage(n(o.J) ? u : c)
      })
    n.d(
      t,
      {},
      {
        q: function (e, { focusTab: t, handoff: n, onOpenResult: a, takeOver: i }) {
          let r = n ?? t,
            l =
              null == r
                ? void 0
                : { ...r, requestId: crypto.randomUUID(), onResult: null == a ? void 0 : (e, t) => a((0, s.w)(e, t)) }
          ;(0, d.tJ)(e, void 0, null == n ? { focusTab: l } : { handoff: l, takeOver: i })
            ? null == l && a?.("unconfirmed")
            : a?.("failed")
        },
        u: m,
      },
    )
  },
  beb0(e, t, n) {
    var a = n("meUz"),
      i = n("ASxG")
    let s = i
        .YjP()
        .regex(/^[1-9]\d*$/)
        .refine((e) => Number.isSafeInteger(Number(e))),
      r = i.YjP().refine((e) => e.trim().length > 0 && new TextEncoder().encode(e).length <= 128),
      l = i.Ikc({ cloud_browser_handoff: i.Ikc({ tab_id: s, browser_conversation_id: r, connection_thread_id: r }) })
    n.d(
      t,
      {},
      {
        M: function (e, t) {
          let n = l.safeParse(t)
          if (!n.success) return null
          let i = n.data.cloud_browser_handoff
          return {
            requestId: e,
            threadId: (0, a.JXB)(i.browser_conversation_id),
            connectionThreadId: (0, a.JXB)(i.connection_thread_id),
            tabId: i.tab_id,
          }
        },
      },
    )
  },
  pjkD(e, t, n) {
    var a = n("fo2r"),
      i = n("ASxG"),
      s = n("TjnS"),
      r = n("OWtl")
    n("OMIV")
    let l = i.k5n(["appearance", "contact", "plugins", "devices"]),
      o = (0, a.un)(r.u, ({ get: e }) => !1)
    n.d(
      t,
      {},
      {
        IY: function (e) {
          if ("customize" !== e.get("view")) return null
          if (!e.has("section")) return {}
          let t = l.safeParse(e.get("section")).data
          return null == t ? null : { section: t }
        },
        Ri: function (e, t, n, a, i) {
          return (
            e?.messaging_room_id === a &&
            [e, t].every(
              (e) =>
                (0, s.nI)(e, n, i) &&
                "active" === e.status &&
                !e.isSafetyFlagged &&
                null == e.safety_flag &&
                (null == e.messaging_room_id || e.messaging_room_id === a),
            )
          )
        },
        TG: l,
        rw: "340705438",
        x8: o,
      },
    )
  },
  Disi(e, t, n) {
    var a = n("Vw6J"),
      i = n("ASxG")
    let s = i.Ikc({
        status: i.k5n(["active", "idle", "handoff", "completed", "failed"]),
        provider: i.k5n(["cdp", "chrome", "iab"]).nullish(),
        preview_only: i.zMY().nullish(),
        completion_summary: i.YjP().nullish(),
        activity_title: i.YjP().nullish(),
      }),
      r = s.extend({
        browser_family: i
          .IeY((e) => "string" == typeof e && (0, a.rU)(e))
          .optional()
          .catch(void 0),
        frame: i.Ikc({
          browser_window_id: i.YjP().min(1),
          browser_conversation_id: i.YjP().nullish(),
          turn_id: i.YjP().nullish(),
        }),
        frame_tab: i.YjP().nullish(),
        provider_tab_id: i.YjP().nullish(),
      })
    n.d(
      t,
      {},
      {
        OD: function (e) {
          if (
            null == e.senderAeonId ||
            null != e.externalSource ||
            e.deletedAt ||
            e.messageMetadata?.browser_activity == null
          )
            return null
          let t = r.safeParse(e.messageMetadata.browser_activity).data
          return null == t ? null : { ...t, key: JSON.stringify([e.senderAeonId, t.frame.browser_window_id]) }
        },
        XU: s,
        ph: function (e) {
          return e?.preview_only === !0 && "handoff" !== e.status
        },
      },
    )
  },
  RFBX(e, t, n) {
    var a = n("fo2r"),
      i = n("OWtl"),
      s = n("ZHHN"),
      r = n("FR7A")
    function l({ accountId: e, userId: t, roomId: n }, a, i, s) {
      return ["messaging-browser-auth", e, t, n, a, i, s]
    }
    let o = (0, a.A4)(
      i.u,
      (e, { scope: t }) => d(t, e),
      (e, { scope: t, set: n }) => {
        let a = () => n(d(t, e)),
          { data: i } = t.get(r.U, (0, r.m)(e.accountId, e.userId)),
          s = i.subscribe(e.roomId, a),
          l = t.queryClient.getQueryCache().subscribe(({ type: t, query: n }) => {
            ;("updated" === t || "removed" === t) &&
              "messaging-browser-auth" === n.queryKey[0] &&
              n.queryKey[3] === e.roomId &&
              a()
          })
        return (
          a(),
          () => {
            ;(s(), l())
          }
        )
      },
      { autoDispose: !0 },
    )
    function d(e, t) {
      let { orbitId: n, threadId: a, tabId: i } = t,
        { data: o, elicitations: d } = e.get(r.U, (0, r.m)(t.accountId, t.userId))
      for (let [r, c] of d) {
        if (c.thread_id !== a || (null != c.status && "pending" !== c.status)) continue
        let d = o.storedMessage(t.roomId, r)
        if (d?.senderAeonId !== n || d.deletedAt) continue
        let u = (0, s.mD)(c)
        if (u?.kind !== "browserAuth" || u.targetTabId !== i) continue
        let m = e.queryClient.getQueryData([...l(t, r, c.request_id, u.challengeId), c.status])
        if (null == m || (m.can_respond && "pending" === m.runtime_status)) return r
      }
      return null
    }
    n.d(t, {}, { U4: d, fq: l, my: o })
  },
  yM7r(e, t, n) {
    n.d(t, { _: () => el })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("HbVK"),
      r = n("Qj3r"),
      l = n("JOAf"),
      o = n("LZjH"),
      d = n("fo2r"),
      c = n("meUz"),
      u = n("AApV"),
      m = n("VsZQ"),
      p = n("Uokk"),
      g = n("ChYf"),
      f = n("SPnB"),
      h = n("v7is"),
      w = n("psAB"),
      b = n("nQFn"),
      x = n("gAp7"),
      v = n("AF82"),
      y = n("BVlm"),
      _ = n("yCRA"),
      j = n("rRTQ"),
      I = n("Vhwr"),
      A = n("wOjB"),
      k = n("uDtu"),
      M = n("rN1E"),
      q = n("ShnJ"),
      C = n("ozy5"),
      S = n("FOvO"),
      R = n("VQfE"),
      T = n("g2p6"),
      N = n("rxj0"),
      D = n("ygO2"),
      E = n("tt6P"),
      P = n("bVeK"),
      U = n("SGsN"),
      O = n("UA8a"),
      $ = n("QBSL"),
      Y = n("b1ZL"),
      L = n("TYK1"),
      B = n("hL0E"),
      F = n("liTb"),
      z = n("tSEg"),
      V = n("hZax"),
      Q = n("ZHHN"),
      G = n("bqVn"),
      K = n("nLCn"),
      H = n("JyQW"),
      J = n("h67A"),
      W = n("HJhe")
    function Z(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c,
        u,
        m,
        p,
        g,
        f,
        h = (0, i.c)(44),
        { card: w, renderBrowser: b, checking: x, runAction: v } = e,
        { origin: y, loadRemote: _, title: j, accountUsername: I, primary: A, alternate: k, disabled: M, busy: q } = w,
        C = M || q || x
      ;(h[0] !== A.onSelect || h[1] !== v
        ? ((t = (e) => {
            e.detail <= 1 && v(e.currentTarget, A.onSelect)
          }),
          (h[0] = A.onSelect),
          (h[1] = v),
          (h[2] = t))
        : (t = h[2]),
        h[3] !== q || h[4] !== A.label || h[5] !== C || h[6] !== t
          ? ((n = (0, a.jsx)(K.TY, { type: "button", disabled: C, "aria-busy": q, onClick: t, children: A.label })),
            (h[3] = q),
            (h[4] = A.label),
            (h[5] = C),
            (h[6] = t),
            (h[7] = n))
          : (n = h[7]),
        h[8] !== A.tooltip || h[9] !== n
          ? ((s = (0, a.jsx)(H.m, { content: A.tooltip, children: n })), (h[8] = A.tooltip), (h[9] = n), (h[10] = s))
          : (s = h[10]),
        h[11] !== k || h[12] !== x || h[13] !== M || h[14] !== v
          ? ((r =
              null != k &&
              (0, a.jsx)(K.TY, {
                type: "button",
                disabled: M || x,
                onClick: (e) => void v(e.currentTarget, k.onSelect),
                children: k.label,
              })),
            (h[11] = k),
            (h[12] = x),
            (h[13] = M),
            (h[14] = v),
            (h[15] = r))
          : (r = h[15]),
        h[16] !== s || h[17] !== r
          ? ((l = (0, a.jsxs)(a.Fragment, { children: [s, r] })), (h[16] = s), (h[17] = r), (h[18] = l))
          : (l = h[18]))
      let S = l
      ;(h[19] !== _ || h[20] !== y
        ? ((o = (0, a.jsx)(J.t, { origin: y, className: "size-5", loadRemote: _ })),
          (h[19] = _),
          (h[20] = y),
          (h[21] = o))
        : (o = h[21]),
        h[22] !== j
          ? ((d = (0, a.jsx)("span", { "aria-live": "polite", children: j })), (h[22] = j), (h[23] = d))
          : (d = h[23]),
        h[24] !== y ? ((c = (0, a.jsx)(W.l, { origin: y })), (h[24] = y), (h[25] = c)) : (c = h[25]),
        h[26] !== I
          ? ((u = null != I && (0, a.jsx)("div", { "data-dd-privacy": "mask", children: I })), (h[26] = I), (h[27] = u))
          : (u = h[27]),
        h[28] !== u || h[29] !== c
          ? ((m = (0, a.jsxs)(a.Fragment, { children: [c, u] })), (h[28] = u), (h[29] = c), (h[30] = m))
          : (m = h[30]),
        h[31] !== m || h[32] !== o || h[33] !== d
          ? ((p = (0, a.jsx)(K.Uu, { icon: o, title: d, description: m })),
            (h[31] = m),
            (h[32] = o),
            (h[33] = d),
            (h[34] = p))
          : (p = h[34]),
        h[35] !== S || h[36] !== w.status || h[37] !== p
          ? ((g = (0, a.jsxs)(K.R9, { variant: "sign-in", children: [p, w.status, S] })),
            (h[35] = S),
            (h[36] = w.status),
            (h[37] = p),
            (h[38] = g))
          : (g = h[38]))
      let R = g
      return (
        h[39] !== S || h[40] !== w || h[41] !== b || h[42] !== R
          ? ((f = b?.({ card: { ...w, stackedActions: S }, fallback: R }) ?? R),
            (h[39] = S),
            (h[40] = w),
            (h[41] = b),
            (h[42] = R),
            (h[43] = f))
          : (f = h[43]),
        f
      )
    }
    var X = n("e9BQ"),
      ee = n("kpoE"),
      et = n("Y8Nq"),
      en = n("OWtl")
    function ea(e) {
      let t,
        n,
        s,
        r,
        l = (0, i.c)(21),
        {
          inCard: o,
          client: c,
          context: m,
          operation: g,
          onReconcile: f,
          onInspectBrowser: w,
          onSkip: b,
          analyticsContext: x,
        } = e,
        v = void 0 !== o && o,
        y = (0, d.gh)(en.u),
        [_, j] = (0, u.useState)(g),
        [I, A] = (0, u.useState)(!1)
      l[0] !== x || l[1] !== I || l[2] !== c || l[3] !== m || l[4] !== f || l[5] !== _ || l[6] !== y
        ? ((t = async () => {
            if (I) return
            let e = { id: crypto.randomUUID(), startedAt: performance.now() }
            ;(null != x &&
              (0, h.$e)(y, x, {
                action: "check_status",
                phase: "requested",
                attemptId: e.id,
                operationId: _.operation_id,
              }),
              A(!0))
            try {
              let t = await c.reconcile(m, _)
              ;(j(t),
                null != x &&
                  (0, h.$e)(y, x, {
                    action: "check_status",
                    phase: (0, h.R7)(t.fill_status),
                    outcome: (0, h.ei)(t.fill_status),
                    attemptId: e.id,
                    operationId: t.operation_id,
                    durationMs: performance.now() - e.startedAt,
                    result: t,
                  }),
                await f?.(t))
            } catch (t) {
              ;(null != x &&
                (0, h.$e)(y, x, {
                  action: "check_status",
                  phase: "failed",
                  outcome: "failed",
                  failureStage: "status_check",
                  attemptId: e.id,
                  operationId: _.operation_id,
                  durationMs: performance.now() - e.startedAt,
                }),
                (0, et.O2)(y, m) && (0, ee.z)(y, "recovery_reconcile", t, _.operation_id))
            }
            A(!1)
          }),
          (l[0] = x),
          (l[1] = I),
          (l[2] = c),
          (l[3] = m),
          (l[4] = f),
          (l[5] = _),
          (l[6] = y),
          (l[7] = t))
        : (t = l[7])
      let k = t,
        M = "submitted" === _.fill_status || "unknown" === _.fill_status ? _.fill_status : "not_submitted"
      return (
        l[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(p.A, {
              id: "browserAuth.savedCredentials.outcome.skipUnknownManual",
              defaultMessage: "Not now",
            })),
            (l[8] = n))
          : (n = l[8]),
        l[9] !== k || l[10] !== _.fill_status || l[11] !== _.statusAvailable
          ? ((s = "unknown" === _.fill_status || !1 === _.statusAvailable ? void 0 : () => void k()),
            (l[9] = k),
            (l[10] = _.fill_status),
            (l[11] = _.statusAvailable),
            (l[12] = s))
          : (s = l[12]),
        l[13] !== I ||
        l[14] !== v ||
        l[15] !== w ||
        l[16] !== b ||
        l[17] !== _.save_status ||
        l[18] !== M ||
        l[19] !== s
          ? ((r = (0, a.jsx)(X.s, {
              inCard: v,
              fillStatus: M,
              saveStatus: _.save_status,
              checking: I,
              onInspectBrowser: w,
              onDone: b,
              doneLabel: n,
              onCheckStatus: s,
            })),
            (l[13] = I),
            (l[14] = v),
            (l[15] = w),
            (l[16] = b),
            (l[17] = _.save_status),
            (l[18] = M),
            (l[19] = s),
            (l[20] = r))
          : (r = l[20]),
        r
      )
    }
    var ei = n("RFBX")
    let es = { sent: "accepted", declined: "declined", manual_done: "manual" }
    function er(e) {
      return "shared" === e.scope || null != e.service_account_account_user_id
    }
    function el(e) {
      let t,
        n,
        H,
        J,
        W,
        X,
        ee,
        et,
        en,
        el,
        eu,
        em,
        ep,
        eg,
        ef,
        eh,
        ew,
        eb,
        ex,
        ev,
        ey,
        e_,
        ej,
        eI,
        eA,
        ek,
        eM,
        eq,
        eC,
        eS,
        eR,
        eT,
        eN,
        eD,
        eE,
        eP,
        eU,
        eO,
        e$,
        eY,
        eL,
        eB,
        eF,
        ez,
        eV,
        eQ,
        eG,
        eK,
        eH,
        eJ,
        eW,
        eZ,
        eX,
        e0,
        e1,
        e2,
        e3,
        e4,
        e5,
        e6,
        e7,
        e8,
        e9,
        te,
        tt,
        tn = (0, i.c)(323),
        {
          client: ta,
          elicitations: ti,
          accountId: ts,
          userId: tr,
          hostId: tl,
          roomId: to,
          messageId: td,
          request: tc,
          auth: tu,
          presentation: tm,
          browser: tp,
        } = e,
        tg = void 0 === tm ? "message" : tm,
        tf = (0, d.gh)(z.GD),
        th = (0, m.A)(),
        tw = (0, d.Ul)(f.Kw)
      tn[0] !== tu.challengeId ? ((t = (0, j.F)(tu.challengeId)), (tn[0] = tu.challengeId), (tn[1] = t)) : (t = tn[1])
      let tb = t
      tn[2] !== tu.challengeId || tn[3] !== tc.thread_id
        ? ((n = { productExperience: "dots", challengeId: tu.challengeId, conversationId: tc.thread_id }),
          (tn[2] = tu.challengeId),
          (tn[3] = tc.thread_id),
          (tn[4] = n))
        : (n = tn[4])
      let tx = n,
        tv = (0, d.Ul)(B.vL),
        ty = (0, d.Ul)(z.Rj),
        t_ = (0, d.Ul)(N.chatGptConsumerLockdownAccountState$),
        tj = "credential_reference_v1" === tu.browserAuth.credentialUse,
        tI = "credential_reference_v1" === (0, d._U)(_.A, tu.browserAuth.credentialUse)
      tn[5] !== ts ||
      tn[6] !== tc.request_id ||
      tn[7] !== tc.thread_id ||
      tn[8] !== tc.turn_id ||
      tn[9] !== to ||
      tn[10] !== tr
        ? ((H = JSON.stringify([ts, tr, to, tc.thread_id, tc.turn_id, tc.request_id])),
          (tn[5] = ts),
          (tn[6] = tc.request_id),
          (tn[7] = tc.thread_id),
          (tn[8] = tc.turn_id),
          (tn[9] = to),
          (tn[10] = tr),
          (tn[11] = H))
        : (H = tn[11])
      let tA = H
      tn[12] !== tA ? ((J = ["messaging-elicitation-history", tA]), (tn[12] = tA), (tn[13] = J)) : (J = tn[13])
      let tk = J
      tn[14] !== tA ? ((W = () => (0, $.ss)(tA)), (tn[14] = tA), (tn[15] = W)) : (W = tn[15])
      let tM = tI || (tj && "resolved" === tc.status)
      tn[16] !== tk || tn[17] !== W || tn[18] !== tM
        ? ((X = { queryKey: tk, queryFn: W, enabled: tM, staleTime: 0, retry: !1 }),
          (tn[16] = tk),
          (tn[17] = W),
          (tn[18] = tM),
          (tn[19] = X))
        : (X = tn[19])
      let { data: tq, isError: tC, refetch: tS } = (0, r.I)(X)
      tn[20] !== ts ||
      tn[21] !== tj ||
      tn[22] !== tu.challengeId ||
      tn[23] !== tq?.acknowledgement ||
      tn[24] !== td ||
      tn[25] !== tc.request_id ||
      tn[26] !== tc.status ||
      tn[27] !== to ||
      tn[28] !== tr
        ? ((et = (0, ei.fq)({ accountId: ts, userId: tr, roomId: to }, td, tc.request_id, tu.challengeId)),
          (en = tq?.acknowledgement),
          (ee = tj && en?.action === "accept"),
          (el = [...et, tc.status]),
          (tn[20] = ts),
          (tn[21] = tj),
          (tn[22] = tu.challengeId),
          (tn[23] = tq?.acknowledgement),
          (tn[24] = td),
          (tn[25] = tc.request_id),
          (tn[26] = tc.status),
          (tn[27] = to),
          (tn[28] = tr),
          (tn[29] = ee),
          (tn[30] = et),
          (tn[31] = en),
          (tn[32] = el))
        : ((ee = tn[29]), (et = tn[30]), (en = tn[31]), (el = tn[32]))
      let tR = el
      ;(tn[33] !== ti || tn[34] !== td || tn[35] !== to
        ? ((eu = (e) => {
            let { signal: t } = e
            return ti.read(to, td, t)
          }),
          (tn[33] = ti),
          (tn[34] = td),
          (tn[35] = to),
          (tn[36] = eu))
        : (eu = tn[36]),
        tn[37] !== ee || tn[38] !== et
          ? ((em = (e, t) => (ee && et.every((e, n) => e === t?.queryKey[n]) ? e : void 0)),
            (tn[37] = ee),
            (tn[38] = et),
            (tn[39] = em))
          : (em = tn[39]))
      let tT = "expired" !== tc.status && ("resolved" !== tc.status || ee)
      tn[40] !== tR || tn[41] !== eu || tn[42] !== em || tn[43] !== tT
        ? ((ep = { queryKey: tR, queryFn: eu, placeholderData: em, enabled: tT, staleTime: 0, retry: !1 }),
          (tn[40] = tR),
          (tn[41] = eu),
          (tn[42] = em),
          (tn[43] = tT),
          (tn[44] = ep))
        : (ep = tn[44])
      let { data: tN, isFetching: tD, isError: tE, refetch: tP } = (0, r.I)(ep)
      tn[45] !== ts || tn[46] !== tu.challengeId || tn[47] !== tl || tn[48] !== tc.thread_id || tn[49] !== tr
        ? ((eg = { accountId: ts, userId: tr, hostId: tl, conversationId: tc.thread_id, challengeId: tu.challengeId }),
          (tn[45] = ts),
          (tn[46] = tu.challengeId),
          (tn[47] = tl),
          (tn[48] = tc.thread_id),
          (tn[49] = tr),
          (tn[50] = eg))
        : (eg = tn[50])
      let tU = eg
      ;(tn[51] !== tU ? ((ef = ["messaging-browser-auth-operation", tU]), (tn[51] = tU), (tn[52] = ef)) : (ef = tn[52]),
        tn[53] !== ta || tn[54] !== tU
          ? ((eh = () => ta.readOperation(tU)), (tn[53] = ta), (tn[54] = tU), (tn[55] = eh))
          : (eh = tn[55]),
        tn[56] !== ef || tn[57] !== eh
          ? ((ew = { queryKey: ef, queryFn: eh, staleTime: 0, gcTime: 0, retry: !1 }),
            (tn[56] = ef),
            (tn[57] = eh),
            (tn[58] = ew))
          : (ew = tn[58]))
      let { data: tO, isPending: t$, isError: tY } = (0, r.I)(ew),
        [tL, tB] = (0, u.useState)(),
        tF = (0, u.useRef)(!1),
        tz = (0, u.useRef)(0),
        tV = (0, u.useRef)("ready"),
        tQ = (0, u.useRef)(null),
        [tG, tK] = (0, u.useState)(!1),
        [tH, tJ] = (0, u.useState)(),
        [tW, tZ] = (0, u.useState)(!1),
        [tX, t0] = (0, u.useState)(!1),
        t1 = (0, u.useRef)(!1),
        t2 = (0, u.useRef)(void 0),
        [t3, t4] = (0, u.useState)("ready")
      tn[59] !== tu.challengeId || tn[60] !== tc.request_id || tn[61] !== tc.thread_id || tn[62] !== tc.turn_id
        ? ((eb = (e) => {
            let t = (0, Q.mD)(e)
            return t?.kind === "browserAuth" &&
              e.request_id === tc.request_id &&
              e.thread_id === tc.thread_id &&
              (e.turn_id ?? null) === (tc.turn_id ?? null) &&
              t.challengeId === tu.challengeId
              ? t
              : null
          }),
          (tn[59] = tu.challengeId),
          (tn[60] = tc.request_id),
          (tn[61] = tc.thread_id),
          (tn[62] = tc.turn_id),
          (tn[63] = eb))
        : (eb = tn[63])
      let t5 = eb,
        t6 = null == tN ? null : t5(tN.elicitation),
        t7 = (0, d._U)(_.A, t6?.browserAuth.credentialUse),
        t8 = null == t6 ? null : { ...t6, browserAuth: { ...t6.browserAuth, credentialUse: t7 } },
        t9 = ee && en.fingerprint === tN?.request_fingerprint,
        ne =
          (!tI || (!tC && void 0 !== tq && null == tq)) &&
          tN?.can_respond === !0 &&
          "pending" === tN.runtime_status &&
          null != t8,
        nt = ne && !tE,
        nn = ne ? tN.aeon_id : null,
        { data: na, isFetching: ni, isError: ns } = (0, d._U)(L.jC, nn)
      tn[64] !== na ? ((ex = null != na && er(na)), (tn[64] = na), (tn[65] = ex)) : (ex = tn[65])
      let nr = ex,
        nl = "page" === tg && nr
      ;(tn[66] === Symbol.for("react.memo_cache_sentinel") ? ((ev = { name: "orbit" }), (tn[66] = ev)) : (ev = tn[66]),
        (0, d._U)(null, ev))
      let no = void 0 === na && ni,
        nd = null == na || ns || nr,
        nc = !ty && "disabled" === t_,
        nu = t$ || tY,
        nm = nt && !nd && nc && !nu
      tn[67] !== tc.thread_id
        ? ((ey = (e) => "active" === e.status && e.active_root_thread_id === tc.thread_id),
          (tn[67] = tc.thread_id),
          (tn[68] = ey))
        : (ey = tn[68])
      let np = ey
      tn[69] !== np || tn[70] !== tc.thread_id || tn[71] !== tf.value
        ? ((e_ = (e) =>
            np(e) &&
            ("local-thread" === tf.value.routeKind
              ? tf.value.conversationId === tc.thread_id
              : tf.value.orbitId === e.id)),
          (tn[69] = np),
          (tn[70] = tc.thread_id),
          (tn[71] = tf.value),
          (tn[72] = e_))
        : (e_ = tn[72])
      let ng = e_,
        nf = nr && !ns && tv && nc && ng(na),
        nh = nl && !1,
        nw = new URLSearchParams({
          view: "computer",
          root_thread_id: tc.thread_id,
          expected_account_id: ts,
          expected_user_id: tr,
        })
      ;(t8?.targetTabId != null && nw.set("tab_id", t8.targetTabId),
        tn[73] !== ts ||
        tn[74] !== tu.challengeId ||
        tn[75] !== ta ||
        tn[76] !== tc.thread_id ||
        tn[77] !== tf ||
        tn[78] !== tr
          ? ((ej = (0, b.kD)({
              scope: tf,
              client: ta,
              accountId: ts,
              userId: tr,
              threadId: tc.thread_id,
              challengeId: tu.challengeId,
            })),
            (tn[73] = ts),
            (tn[74] = tu.challengeId),
            (tn[75] = ta),
            (tn[76] = tc.thread_id),
            (tn[77] = tf),
            (tn[78] = tr),
            (tn[79] = ej))
          : (ej = tn[79]))
      let nb = ej
      ;(tn[80] !== nm || tn[81] !== tL || tn[82] !== nb.enabled || tn[83] !== tO || tn[84] !== t3
        ? ((eI = (e) => nb.enabled && "error" !== e.state.status && nm && null == tL && null == tO && "ready" === t3),
          (tn[80] = nm),
          (tn[81] = tL),
          (tn[82] = nb.enabled),
          (tn[83] = tO),
          (tn[84] = t3),
          (tn[85] = eI))
        : (eI = tn[85]),
        tn[86] !== nb || tn[87] !== eI
          ? ((eA = { ...nb, staleTime: nb.staleTime, enabled: eI }), (tn[86] = nb), (tn[87] = eI), (tn[88] = eA))
          : (eA = tn[88]))
      let { data: nx } = (0, l.q)(eA, tf.queryClient),
        nv = (0, b.Zf)(nx),
        ny = tL ?? tO ?? nv?.operation,
        n_ = "expired" === tc.status || tN?.runtime_status === "expired",
        nj = nv?.browser_available === !1 && null == ny && !t$ && "submitting" !== t3 && "unconfirmed" !== t3
      tn[89] !== tu.targetTabId || tn[90] !== nt || tn[91] !== tc.thread_id || tn[92] !== tf || tn[93] !== t8
        ? ((ek = (e) => {
            let t = nt ? t8.targetTabId : tu.targetTabId
            return (0, B.tJ)(tf, void 0, {
              takeOver: !0,
              connectionThreadId: e,
              handoff:
                null == t
                  ? void 0
                  : {
                      requestId: crypto.randomUUID(),
                      threadId: (0, c.JXB)(tc.thread_id),
                      connectionThreadId: e,
                      tabId: t,
                    },
            })
          }),
          (tn[89] = tu.targetTabId),
          (tn[90] = nt),
          (tn[91] = tc.thread_id),
          (tn[92] = tf),
          (tn[93] = t8),
          (tn[94] = ek))
        : (ek = tn[94])
      let nI = ek
      ;(tn[95] !== tu.challengeId || tn[96] !== tb || tn[97] !== tc.thread_id || tn[98] !== tf
        ? ((eM = () => {
            tb.markShown() &&
              (0, h.k_)(
                tf,
                { productExperience: "dots", challengeId: tu.challengeId, conversationId: tc.thread_id },
                "shown",
              )
          }),
          (eq = [tu.challengeId, tb, tc.thread_id, tf]),
          (tn[95] = tu.challengeId),
          (tn[96] = tb),
          (tn[97] = tc.thread_id),
          (tn[98] = tf),
          (tn[99] = eM),
          (tn[100] = eq))
        : ((eM = tn[99]), (eq = tn[100])),
        (0, u.useEffect)(eM, eq))
      let nA = async () => {
          let e = { id: crypto.randomUUID(), startedAt: performance.now() }
          ;(0, h.$e)(tf, tx, {
            action: "check_status",
            phase: "requested",
            attemptId: e.id,
            operationId: ny?.operation_id,
          })
          let [t, n] = await Promise.all([tP(), tI ? tS() : void 0]),
            a = t.isError || n?.isError === !0,
            i = !a && t.data?.runtime_status === "pending",
            s = "completed",
            r = "succeeded"
          ;(a ? ((s = "failed"), (r = "failed")) : i && ((s = "observed"), (r = "unknown")),
            (0, h.$e)(tf, tx, {
              action: "check_status",
              phase: s,
              outcome: r,
              failureStage: a ? "status_check" : void 0,
              attemptId: e.id,
              operationId: ny?.operation_id,
              durationMs: performance.now() - e.startedAt,
            }))
        },
        nk = "resolved" === tc.status || tN?.runtime_status === "resolved",
        nM = t9 || n_ || nk
      ;(tn[101] !== ts ||
      tn[102] !== tu.challengeId ||
      tn[103] !== nM ||
      tn[104] !== tc.thread_id ||
      tn[105] !== tf.queryClient ||
      tn[106] !== tr
        ? ((eC = () => {
            nM && (0, q.q3)(tf.queryClient, tr, ts, tc.thread_id, tu.challengeId)
          }),
          (eS = [nM, tf.queryClient, tr, ts, tc.thread_id, tu.challengeId]),
          (tn[101] = ts),
          (tn[102] = tu.challengeId),
          (tn[103] = nM),
          (tn[104] = tc.thread_id),
          (tn[105] = tf.queryClient),
          (tn[106] = tr),
          (tn[107] = eC),
          (tn[108] = eS))
        : ((eC = tn[107]), (eS = tn[108])),
        (0, u.useEffect)(eC, eS),
        tn[109] !== tx || tn[110] !== ta || tn[111] !== tU || tn[112] !== tf
          ? ((eR = (e) => {
              ;((t1.current = !0),
                tf
                  .get(U.Id)
                  .info(
                    (0, a.jsx)(ea, {
                      analyticsContext: tx,
                      client: ta,
                      context: tU,
                      operation: e,
                      onReconcile: async (e) => eR(e),
                    }),
                    {
                      id: `browser-auth-credential:${e.operation_id}`,
                      duration: "unknown" === e.fill_status || "unknown" === e.save_status ? 1 / 0 : void 0,
                    },
                  ))
            }),
            (tn[109] = tx),
            (tn[110] = ta),
            (tn[111] = tU),
            (tn[112] = tf),
            (tn[113] = eR))
          : (eR = tn[113]),
        tn[114] !== eR
          ? ((eT = (e) => {
              t1.current || eR(e)
            }),
            (tn[114] = eR),
            (tn[115] = eT))
          : (eT = tn[115]))
      let nq = (0, u.useEffectEvent)(eT)
      ;(0, u.useEffect)(() => {
        nM && ny?.fill_status === "submitted" && "unknown" === ny.save_status && nq(ny)
      }, [nM, ny])
      let nC = async (e, t, n) => {
        let a = void 0 === t ? ny : t,
          { userTookOver: i } = void 0 === n ? {} : n,
          s = void 0 !== i && i
        if (null != tN && !nM && null != tQ.current) {
          a?.fill_status === "submitted" && (eR(a), t4("submitting"))
          try {
            let t = await ti.reply(to, td, {
              request_fingerprint: tN.request_fingerprint,
              result: { action: e, ...(s ? { _meta: { "openai/user_took_over": !0 } } : {}) },
            })
            if (null == tQ.current) return
            "applied" === t.status
              ? (null != a && "submitted" !== a.fill_status && eR(a),
                "accept" === e ? t4("sent") : t4(s ? "manual_done" : "declined"))
              : t4("unconfirmed")
          } catch {
            t4("unconfirmed")
          }
        }
      }
      tn[116] !== nn || tn[117] !== tf
        ? ((eN = () => {
            let e = tf.get(L.jC, nn)
            return null != e.data && !e.isError && !er(e.data) && tf.query.getData(T.s6)?.lockdownModeEnabled === !1
          }),
          (tn[116] = nn),
          (tn[117] = tf),
          (tn[118] = eN))
        : (eN = tn[118])
      let nS = eN
      tn[119] !== nS || tn[120] !== ne || tn[121] !== nb.queryKey || tn[122] !== tf
        ? ((eD = () =>
            null != tQ.current &&
            ne &&
            !tf.get(z.Rj) &&
            (0, b.KL)(tf.queryClient, nb.queryKey) &&
            "ended" !== tV.current &&
            "manual" !== tV.current &&
            nS()),
          (tn[119] = nS),
          (tn[120] = ne),
          (tn[121] = nb.queryKey),
          (tn[122] = tf),
          (tn[123] = eD))
        : (eD = tn[123])
      let nR = eD,
        nT = nt && !nM,
        nN = nT && !nj,
        nD = ny?.fill_status === "submitted",
        nE = t9 ? "sent" : t3
      tn[124] !== nE ? ((eE = Object.hasOwn(es, nE)), (tn[124] = nE), (tn[125] = eE)) : (eE = tn[125])
      let nP = eE,
        nU = nk || nP || nD,
        nO = tp?.message.senderAeonId,
        n$ =
          tp?.message.roomId === to &&
          null != nO &&
          (null == tN || (tN.aeon_id === nO && t8?.targetTabId === tu.targetTabId)),
        nY = n$
          ? (e) =>
              (0, a.jsx)(
                G.N,
                {
                  accountId: ts,
                  userId: tr,
                  conversationId: (0, z.Qm)(tf.value),
                  orbitId: nO,
                  message: tp.message,
                  rowRef: tQ,
                  reservePreviewOnMount: !1,
                  signIn: { messageId: td, claim: tp.claim, actions: e },
                },
                tp.message.id,
              )
          : void 0,
        nL = !nM && !nj && ((null == tN && tD) || (nt && no)) && null == ny && n$
      tn[126] !== nU ||
      tn[127] !== tu.browserAuth ||
      tn[128] !== nc ||
      tn[129] !== nL ||
      tn[130] !== nN ||
      tn[131] !== n$ ||
      tn[132] !== tg ||
      tn[133] !== nd ||
      tn[134] !== t8?.browserAuth
        ? ((eP =
            "message" === tg &&
            nc &&
            (nL || (nN && !nd) || (nU && n$)) &&
            (0, S.aq)(t8?.browserAuth ?? tu.browserAuth) &&
            "2525741812"),
          (tn[126] = nU),
          (tn[127] = tu.browserAuth),
          (tn[128] = nc),
          (tn[129] = nL),
          (tn[130] = nN),
          (tn[131] = n$),
          (tn[132] = tg),
          (tn[133] = nd),
          (tn[134] = t8?.browserAuth),
          (tn[135] = eP))
        : (eP = tn[135])
      let nB = (0, V.Zj)(eP),
        nF = nB && !nL && !nU,
        nz = (0, u.useId)(),
        nV = tN?.request_fingerprint,
        nQ = ne && !nd && ("page" === tg || tG || nF) ? tU : null,
        nG = t8?.browserAuth.origin ?? tu.browserAuth.origin,
        nK = t8?.browserAuth.credentialUse
      tn[136] !== nz || tn[137] !== nV || tn[138] !== nQ || tn[139] !== nG || tn[140] !== nK
        ? ((eU = { panelId: nz, requestFingerprint: nV, context: nQ, origin: nG, credentialUse: nK }),
          (tn[136] = nz),
          (tn[137] = nV),
          (tn[138] = nQ),
          (tn[139] = nG),
          (tn[140] = nK),
          (tn[141] = eU))
        : (eU = tn[141])
      let nH = (0, d.uO)(y.I, eU),
        nJ = (0, d.Ul)(nH.view$)
      tn[142] !== ta.storeCredential ||
      tn[143] !== ti ||
      tn[144] !== tA ||
      tn[145] !== tk ||
      tn[146] !== nR ||
      tn[147] !== td ||
      tn[148] !== tP ||
      tn[149] !== tR ||
      tn[150] !== to ||
      tn[151] !== tf.queryClient ||
      tn[152] !== tN?.request_fingerprint ||
      tn[153] !== nH
        ? ((eO = (e, t) =>
            nH.submit(
              e,
              t,
              () => nR() && (null == e || tf.queryClient.getQueryState(tR)?.status === "success"),
              async (e) => {
                let { credentialId: t, savedSelectionExpiresAt: n } = e,
                  { data: a } = await tP({ throwOnError: !0 })
                if (null == a) throw Error("Sign-in request unavailable")
                if (!nR() || "resolved" === a.runtime_status) return !1
                if ("expired" === a.runtime_status) throw new s.Tm()
                if (
                  "pending" !== a.runtime_status ||
                  !a.can_respond ||
                  a.request_fingerprint !== tN?.request_fingerprint
                )
                  throw Error("Sign-in request unavailable")
                if (null != n && 1e3 * n <= Date.now()) throw new s.xi()
                if (
                  "applied" !==
                  (
                    await ti.reply(to, td, {
                      request_fingerprint: a.request_fingerprint,
                      result: {
                        action: "accept",
                        content: { credential_id: t },
                        ...(null != n && { _meta: { "openai/browser_auth_saved_selection_expires_at": n } }),
                      },
                    })
                  ).status
                )
                  throw Error("Sign-in acknowledgement unavailable")
                return (
                  await (0, $.$A)(tA)
                    .then(async (e) => {
                      if (!e) return
                      let t = { fingerprint: a.request_fingerprint, action: "accept", persist: null }
                      ;(await (0, $.Hg)(tA, t), tf.queryClient.setQueryData(tk, { acknowledgement: t }))
                    })
                    .catch(ed),
                  t4("sent"),
                  !0
                )
              },
              ta.storeCredential,
            )),
          (tn[142] = ta.storeCredential),
          (tn[143] = ti),
          (tn[144] = tA),
          (tn[145] = tk),
          (tn[146] = nR),
          (tn[147] = td),
          (tn[148] = tP),
          (tn[149] = tR),
          (tn[150] = to),
          (tn[151] = tf.queryClient),
          (tn[152] = tN?.request_fingerprint),
          (tn[153] = nH),
          (tn[154] = eO))
        : (eO = tn[154])
      let nW = eO
      tn[155] !== tx || tn[156] !== tf
        ? ((e$ = (e) => {
            let t = t2.current
            null != t &&
              "unknown" !== e.fill_status &&
              ((t2.current = void 0),
              (0, h.$e)(tf, tx, {
                ...t.payload,
                phase: (0, h.R7)(e.fill_status),
                outcome: (0, h.ei)(e.fill_status),
                failureStage: "failed" === (0, h.ei)(e.fill_status) ? "fill" : void 0,
                durationMs: performance.now() - t.startedAt,
                result: e,
              }))
          }),
          (tn[155] = tx),
          (tn[156] = tf),
          (tn[157] = e$))
        : (e$ = tn[157])
      let nZ = e$
      tn[158] !== tx || tn[159] !== tf
        ? ((eY = () => {
            let e = t2.current
            null != e &&
              ((t2.current = void 0),
              (0, h.$e)(tf, tx, {
                ...e.payload,
                phase: "cancelled",
                outcome: "cancelled",
                durationMs: performance.now() - e.startedAt,
              }))
          }),
          (tn[158] = tx),
          (tn[159] = tf),
          (tn[160] = eY))
        : (eY = tn[160])
      let nX = eY
      tn[161] !== tx || tn[162] !== nX || tn[163] !== tb || tn[164] !== tf
        ? ((eL = (e) => {
            ;((tz.current = tz.current + 1),
              nX(),
              (void 0 === e || e) && tb.markTakeoverClicked() && (0, h.k_)(tf, tx, "takeover_clicked"),
              (0, h.$e)(tf, tx, { action: "enter_manually", phase: "completed", method: "manual" }),
              (tV.current = "manual"),
              t4("manual"),
              tK(!1))
          }),
          (tn[161] = tx),
          (tn[162] = nX),
          (tn[163] = tb),
          (tn[164] = tf),
          (tn[165] = eL))
        : (eL = tn[165])
      let n0 = eL
      tn[166] !== n0 || tn[167] !== nn || tn[168] !== ng || tn[169] !== tc.thread_id || tn[170] !== tf || tn[171] !== nI
        ? ((eB = () => {
            let e = tf.get(L.jC, nn),
              t = null != e.data && er(e.data)
            !(null == e.data || e.isError || (t && !ng(e.data)) || tf.get(z.Rj)) &&
              "disabled" === tf.get(N.chatGptConsumerLockdownAccountState$) &&
              ("ready" === tV.current || "preparing" === tV.current) &&
              nI(t ? (0, c.JXB)(tc.thread_id) : void 0) &&
              n0()
          }),
          (tn[166] = n0),
          (tn[167] = nn),
          (tn[168] = ng),
          (tn[169] = tc.thread_id),
          (tn[170] = tf),
          (tn[171] = nI),
          (tn[172] = eB))
        : (eB = tn[172])
      let n1 = eB
      tn[173] !== nn || tn[174] !== t5 || tn[175] !== nR || tn[176] !== tP || tn[177] !== tN?.request_fingerprint
        ? ((eF = async () => {
            let { data: e, isError: t } = await tP({ cancelRefetch: !1 })
            if (
              t ||
              e?.runtime_status !== "pending" ||
              !e.can_respond ||
              e.aeon_id !== nn ||
              null == t5(e.elicitation) ||
              e.request_fingerprint !== tN?.request_fingerprint ||
              !nR()
            )
              throw Error("Sign-in request unavailable")
          }),
          (tn[173] = nn),
          (tn[174] = t5),
          (tn[175] = nR),
          (tn[176] = tP),
          (tn[177] = tN?.request_fingerprint),
          (tn[178] = eF))
        : (eF = tn[178])
      let n2 = eF,
        n3 = async (e, t, n, a) => {
          if (
            !nt ||
            nJ.busy ||
            (null == e
              ? ("ready" !== t3 && "preparing" !== t3 && "manual" !== t3) ||
                (tF.current && "preparing" !== tV.current && "manual" !== tV.current)
              : tF.current || "ready" !== t3) ||
            (null != e && (nu || null != ny || !nS()))
          )
            return
          let i =
            nJ.prompt &&
            (n?.savedCredentialSelectionId == null
              ? (0, y.i)(t8.browserAuth, e, n)
              : { credentialId: n.savedCredentialSelectionId, savedSelectionExpiresAt: n.savedSelectionExpiresAt })
          if (null != i) {
            ;((tF.current = !0),
              await nW(i, (0, h.Lp)(tf, tx, t8.browserAuth, n, t)).finally(() => {
                tF.current = !1
              }))
            return
          }
          if (((tF.current = !0), null == e)) {
            let e = "manual" === tV.current
            ;((0, h.$e)(tf, tx, {
              action: e ? "manual_done" : "decline",
              phase: "completed",
              method: e ? "manual" : void 0,
            }),
              (tV.current = "ended"),
              (0, q.q3)(tf.queryClient, tr, ts, tc.thread_id, tu.challengeId),
              t4("submitting"),
              e && (0, B.TD)(tf),
              await nC("decline", ny, { userTookOver: e }))
          } else {
            let i = (tz.current = tz.current + 1),
              s = (0, h.sM)(t8.browserAuth, n, t)
            ;((t2.current = s),
              (0, h.$e)(tf, tx, { ...s.payload, phase: "requested", operationId: n?.operationId }),
              (tV.current = "preparing"),
              t4("preparing"))
            try {
              if (nF && n?.passwordManagerAccess != null && (await n2(), tz.current !== i)) return
              let r = await ta.fill(
                tU,
                e,
                () =>
                  null != tQ.current &&
                  "preparing" === tV.current &&
                  tz.current === i &&
                  (0, b.KL)(tf.queryClient, nb.queryKey) &&
                  nS(),
                () => {
                  ;((tV.current = "submitting"), t4("submitting"))
                },
                t,
                n,
                a,
              )
              if (tz.current !== i) return
              if (null == r) {
                if (null != tQ.current && "preparing" === tV.current) {
                  let e = await ta.readOperation(tU)
                  if (tz.current !== i) return
                  null != tQ.current &&
                    "preparing" === tV.current &&
                    ((t2.current = void 0),
                    (0, h.$e)(tf, tx, {
                      ...s.payload,
                      phase: "cancelled",
                      outcome: "cancelled",
                      durationMs: performance.now() - s.startedAt,
                    }),
                    tB(e ?? void 0),
                    (tV.current = "ready"),
                    t4("ready"))
                }
              } else
                null != tQ.current &&
                  ((tV.current = "ended"),
                  tB(r),
                  "unknown" !== r.fill_status
                    ? (nZ(r),
                      t0("submitted" === r.fill_status),
                      await nC("submitted" === r.fill_status ? "accept" : "decline", r).finally(() => {
                        t0(!1)
                      }))
                    : ((0, h.$e)(tf, tx, {
                        ...s.payload,
                        phase: "observed",
                        outcome: "unknown",
                        durationMs: performance.now() - s.startedAt,
                        result: r,
                      }),
                      t4("unconfirmed")))
            } catch {
              if (tz.current !== i) return
              null == tQ.current ||
                ["manual", "ended"].includes(tV.current) ||
                (t4("preparing" === tV.current ? "failed" : "unconfirmed"),
                "preparing" === tV.current
                  ? ((t2.current = void 0),
                    (0, h.$e)(tf, tx, {
                      ...s.payload,
                      phase: "failed",
                      outcome: "failed",
                      failureStage: "preparation",
                      durationMs: performance.now() - s.startedAt,
                    }))
                  : (0, h.$e)(tf, tx, {
                      ...s.payload,
                      phase: "observed",
                      outcome: "unknown",
                      durationMs: performance.now() - s.startedAt,
                    }),
                (tV.current = "ended"))
            }
          }
          tF.current = !1
        },
        n4 = nP || (null == ny && nk) || (nM && nD),
        n5 = "submitting" === t3 && nD
      ;(tn[179] !== nL ? ((ez = !nL && (0, a.jsx)(k.$, {})), (tn[179] = nL), (tn[180] = ez)) : (ez = tn[180]),
        tn[181] !== ez
          ? ((eV = (0, a.jsx)("div", { "data-orbit-sign-in-loading": !0, children: ez })),
            (tn[181] = ez),
            (tn[182] = eV))
          : (eV = tn[182]))
      let n6 = eV
      if (nL && nB) return n6
      if (n4 && "page" === tg) {
        let e
        if ("declined" === t3 && null != ny) {
          let e
          return (
            tn[183] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = async (e) => tB(e)), (tn[183] = e))
              : (e = tn[183]),
            (0, a.jsx)("div", {
              className: "my-auto",
              children: (0, a.jsx)(ea, {
                analyticsContext: tx,
                client: ta,
                context: tU,
                operation: ny,
                onReconcile: e,
              }),
            })
          )
        }
        return (
          tn[184] !== tu.browserAuth || tn[185] !== nP || tn[186] !== t_ || tn[187] !== nE
            ? ((e = nP
                ? (0, a.jsx)("div", {
                    role: "status",
                    className: "my-auto",
                    children: (0, a.jsx)(O._, {
                      browserAuth: tu.browserAuth,
                      status: es[nE],
                      loadRemote: "disabled" === t_,
                    }),
                  })
                : (0, a.jsx)(Y.i, { status: "unavailable" })),
              (tn[184] = tu.browserAuth),
              (tn[185] = nP),
              (tn[186] = t_),
              (tn[187] = nE),
              (tn[188] = e))
            : (e = tn[188]),
          e
        )
      }
      if (
        "page" === tg &&
        "ready" === t3 &&
        !nM &&
        ((null == tN && tD) || (nt && null == ny && (t$ || "loading" === t_)))
      ) {
        let e
        return (
          tn[189] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(Y.i, { status: "connecting" })), (tn[189] = e))
            : (e = tn[189]),
          e
        )
      }
      tn[190] === Symbol.for("react.memo_cache_sentinel")
        ? ((eQ = () => {
            ;((tz.current = tz.current + 1), (tF.current = !1), (tV.current = "ready"), t4("ready"))
          }),
          (tn[190] = eQ))
        : (eQ = tn[190])
      let n7 = eQ,
        n8 = "manual" === t3 && nN
      tn[191] !== n2
        ? ((eG = async (e, t) => {
            tZ(!0)
            try {
              await n2().finally(() => tZ(!1))
            } catch {
              return
            }
            e.isConnected && t(e)
          }),
          (tn[191] = n2),
          (tn[192] = eG))
        : (eG = tn[192])
      let n9 = eG
      tn[193] !== nA || tn[194] !== nM || tn[195] !== tD
        ? ((eK = nM
            ? null
            : (0, a.jsx)(D.$, {
                color: "secondary",
                size: "dialog",
                type: "button",
                disabled: tD,
                onClick: () => void nA(),
                children: (0, a.jsx)(p.A, { id: "aeon.messaging.browserAuth.inspect", defaultMessage: "Check status" }),
              })),
          (tn[193] = nA),
          (tn[194] = nM),
          (tn[195] = tD),
          (tn[196] = eK))
        : (eK = tn[196])
      let ae = eK
      if (n4 || (n5 && "page" !== tg)) eH = null
      else if (nM || nj || nd || null == nJ.recovery)
        if (null == ny || (n5 && tX))
          if (n_ || nj) eH = (0, a.jsx)(v.vN, { origin: tu.browserAuth.origin, loadRemote: "disabled" === t_ })
          else if (n8) {
            let e, t, n
            ;(tn[212] !== tx || tn[213] !== tG || tn[214] !== tg || tn[215] !== tf
              ? ((e =
                  "page" === tg || ("message" === tg && tG)
                    ? () => {
                        ;((0, h.$e)(tf, tx, { action: "back", phase: "completed", method: "manual" }), n7())
                      }
                    : void 0),
                (tn[212] = tx),
                (tn[213] = tG),
                (tn[214] = tg),
                (tn[215] = tf),
                (tn[216] = e))
              : (e = tn[216]),
              tn[217] !== nl || tn[218] !== n3
                ? ((t = () => {
                    ;(nl && (tV.current = "ready"), n3())
                  }),
                  (tn[217] = nl),
                  (tn[218] = n3),
                  (tn[219] = t))
                : (t = tn[219]),
              tn[220] !== tx || tn[221] !== tb || tn[222] !== nl || tn[223] !== n3 || tn[224] !== tf
                ? ((n = () => {
                    ;(nl && tb.markTakeoverClicked() && (0, h.k_)(tf, tx, "takeover_clicked"), n3())
                  }),
                  (tn[220] = tx),
                  (tn[221] = tb),
                  (tn[222] = nl),
                  (tn[223] = n3),
                  (tn[224] = tf),
                  (tn[225] = n))
                : (n = tn[225]),
              (eH = (0, a.jsx)(I.p, {
                browserAuth: t8.browserAuth,
                disabled: "disabled" !== t_,
                onBack: e,
                onSkip: t,
                onDone: n,
              })))
          } else if (nT && no) eH = (0, a.jsx)(Y.i, { status: "connecting" })
          else if (nT && nd && "ready" === t3) {
            let e,
              t,
              n = null
            if (nh) {
              let t, i, s
              ;(tn[226] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, a.jsx)(p.A, {
                    id: "aeon.messaging.browserAuth.sharedDotOpenComputer",
                    defaultMessage:
                      "This {dot}\u2019s browser session is shared. Open its computer in a new tab, take over, sign in, return control, then come back here and select Done.",
                    values: { dot: "dot" },
                  })),
                  (tn[226] = t))
                : (t = tn[226]),
                (e = t))
              let r = () => {
                let e = tf.get(L.jC, nn)
                if (
                  !nt ||
                  null == e.data ||
                  e.isError ||
                  "shared" !== e.data.scope ||
                  !np(e.data) ||
                  !tf.get(g.G, { name: "orbit" }).isCapable ||
                  "disabled" !== tf.get(N.chatGptConsumerLockdownAccountState$) ||
                  tf.get(z.Rj) ||
                  "ready" !== tV.current
                )
                  return
                let t = window.open("about:blank", "_blank", "")
                null != t && ((t.opener = null), t.location.replace(`${(0, F.xP)(na.id)}?${nw}`), n0(!1))
              }
              ;(tn[227] === Symbol.for("react.memo_cache_sentinel")
                ? ((i = (0, a.jsx)(p.A, {
                    id: "aeon.messaging.browserAuth.openDotComputer",
                    defaultMessage: "Open {dot} computer",
                    values: { dot: "dot" },
                  })),
                  (tn[227] = i))
                : (i = tn[227]),
                tn[228] !== r
                  ? ((s = (0, a.jsx)(D.$, { size: "dialog", type: "button", onClick: r, children: i })),
                    (tn[228] = r),
                    (tn[229] = s))
                  : (s = tn[229]),
                (n = s))
            } else if (nr) {
              let t
              if (
                (tn[230] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = (0, a.jsx)(p.A, {
                      id: "aeon.messaging.browserAuth.sharedDot",
                      defaultMessage: "This {dot}\u2019s browser session is shared",
                      values: { dot: "dot" },
                    })),
                    (tn[230] = t))
                  : (t = tn[230]),
                (e = t),
                nf)
              ) {
                let e, t
                ;(tn[231] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)(p.A, {
                      id: "aeon.messaging.browserAuth.sharedDotTakeover",
                      defaultMessage: "Take over",
                    })),
                    (tn[231] = e))
                  : (e = tn[231]),
                  tn[232] !== n1
                    ? ((t = (0, a.jsx)(D.$, { size: "dialog", type: "button", onClick: n1, children: e })),
                      (tn[232] = n1),
                      (tn[233] = t))
                    : (t = tn[233]),
                  (n = t))
              }
            } else {
              let t
              ;(tn[234] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, a.jsx)(p.A, {
                    id: "aeon.messaging.browserAuth.browserUnavailable",
                    defaultMessage: "Couldn\u2019t verify the browser for this sign-in request",
                  })),
                  (tn[234] = t))
                : (t = tn[234]),
                (e = t))
            }
            ;(tn[235] !== n3 ? ((t = () => void n3()), (tn[235] = n3), (tn[236] = t)) : (t = tn[236]),
              (eH = (0, a.jsx)(v.zS, {
                origin: t8.browserAuth.origin,
                loadRemote: "disabled" === t_,
                description: e,
                onSkip: t,
                actions: n,
              })))
          } else if (nT && !nd && ("ready" === t3 || "preparing" === t3 || "submitting" === t3)) {
            let e, t
            if ("page" === tg) {
              let t
              ;(tn[237] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, a.jsx)(Y.i, { status: "connecting" })), (tn[237] = t))
                : (t = tn[237]),
                (e = t))
            } else nF && n$ && (e = n6)
            ;(tn[238] !== n3 ? ((t = () => void n3()), (tn[238] = n3), (tn[239] = t)) : (t = tn[239]),
              (eH = (0, a.jsx)(
                w.i,
                {
                  inThread: nF,
                  retireExpiredSelections: nF,
                  hidePasswordManagerDecline: nF,
                  renderThreadCard: (e) => (0, a.jsx)(Z, { card: e, renderBrowser: nY, checking: tW, runAction: n9 }),
                  initialAction: nF ? void 0 : tH,
                  client: ta,
                  accountId: ts,
                  userId: tr,
                  threadId: tc.thread_id,
                  challengeId: tu.challengeId,
                  analyticsContext: tx,
                  browserAuth: t8.browserAuth,
                  busy: "submitting" === t3 || nJ.busy,
                  preparing: "preparing" === t3,
                  disabled: "disabled" !== t_,
                  submissionDisabled: nJ.busy || nu || "preparing" === t3,
                  recoveryUnavailable: tY,
                  loadingContent: e,
                  openHelpExternally: "message" === tg,
                  onSubmit: n3,
                  onDecline: t,
                  onManualSignIn: tv && !ty ? n1 : void 0,
                },
                tN.request_fingerprint,
              )))
          } else {
            let e, t
            ;(tn[240] !== nM || tn[241] !== tD || tn[242] !== nE
              ? ((e = (0, a.jsx)(ec, { state: nE, ended: nM, isFetching: tD })),
                (tn[240] = nM),
                (tn[241] = tD),
                (tn[242] = nE),
                (tn[243] = e))
              : (e = tn[243]),
              tn[244] !== tC || tn[245] !== tE || tn[246] !== tI
                ? ((t =
                    tE || (tI && tC)
                      ? (0, a.jsx)(p.A, {
                          id: "aeon.messaging.browserAuth.inspectError",
                          defaultMessage: "Couldn\u2019t check this request",
                        })
                      : void 0),
                  (tn[244] = tC),
                  (tn[245] = tE),
                  (tn[246] = tI),
                  (tn[247] = t))
                : (t = tn[247]),
              (eH = (0, a.jsx)(v.zS, {
                origin: tu.browserAuth.origin,
                loadRemote: "disabled" === t_,
                description: e,
                actions: ae,
                error: t,
              })))
          }
        else {
          let e,
            t,
            n = "unconfirmed" === t3 && "unknown" !== ny.fill_status
          ;(tn[201] !== tx || tn[202] !== nc || tn[203] !== tv || tn[204] !== tf || tn[205] !== nI
            ? ((e =
                tv && nc
                  ? () => {
                      ;((0, h.$e)(tf, tx, { action: "inspect_browser", phase: "completed" }), nI() && tK(!1))
                    }
                  : void 0),
              (tn[201] = tx),
              (tn[202] = nc),
              (tn[203] = tv),
              (tn[204] = tf),
              (tn[205] = nI),
              (tn[206] = e))
            : (e = tn[206]),
            tn[207] !== nM || tn[208] !== tD || tn[209] !== n || tn[210] !== nE
              ? ((t = n && !nM ? (0, a.jsx)(ec, { state: nE, ended: nM, isFetching: tD }) : null),
                (tn[207] = nM),
                (tn[208] = tD),
                (tn[209] = n),
                (tn[210] = nE),
                (tn[211] = t))
              : (t = tn[211]),
            (eH = (0, a.jsxs)(v.zS, {
              origin: tu.browserAuth.origin,
              loadRemote: "disabled" === t_,
              description: null,
              actions: n || (!nt && "unknown" === ny.fill_status && !1 === ny.statusAvailable) ? ae : null,
              children: [
                (0, a.jsx)(
                  ea,
                  {
                    analyticsContext: tx,
                    inCard: !0,
                    client: ta,
                    context: tU,
                    operation: ny,
                    onInspectBrowser: e,
                    onSkip:
                      nt && "unknown" === ny.fill_status && "submitting" !== t3
                        ? () => {
                            ;((0, h.$e)(tf, tx, { action: "decline", phase: "completed" }),
                              t4("submitting"),
                              nC("decline"))
                          }
                        : void 0,
                    onReconcile: async (e) => {
                      ;(tB(e),
                        nZ(e),
                        "unknown" === ny.fill_status &&
                          "unknown" !== e.fill_status &&
                          (await nC("submitted" === e.fill_status ? "accept" : "decline", e)))
                    },
                  },
                  ny.operation_id,
                ),
                nt && "ready" === t3 && "unknown" !== ny.fill_status
                  ? (0, a.jsx)(D.$, {
                      size: "dialog",
                      type: "button",
                      onClick: () => {
                        ;(t4("submitting"), nC("submitted" === ny.fill_status ? "accept" : "decline"))
                      },
                      children: (0, a.jsx)(p.A, {
                        id: "aeon.messaging.browserAuth.resume",
                        defaultMessage: "Continue task",
                      }),
                    })
                  : null,
                t,
              ],
            })))
        }
      else {
        let e, t
        ;(tn[197] !== nW ? ((e = () => void nW(null)), (tn[197] = nW), (tn[198] = e)) : (e = tn[198]),
          tn[199] !== n3 ? ((t = () => void n3()), (tn[199] = n3), (tn[200] = t)) : (t = tn[200]),
          (eH = (0, a.jsx)(x.$, {
            origin: tu.browserAuth.origin,
            loadRemote: "disabled" === t_,
            state: nJ.recovery,
            onAction: e,
            onSkip: t,
          })))
      }
      let at = nD || t9,
        an = n4 || nM || nj,
        { browserAuth: aa } = tu
      tn[248] !== aa
        ? ((eJ = !aa.options?.length && !aa.qrCode && null == (0, M.v_)(aa)), (tn[248] = aa), (tn[249] = eJ))
        : (eJ = tn[249])
      let ai = eJ
      tn[250] !== aa.fields || tn[251] !== aa.origin || tn[252] !== ai || tn[253] !== th
        ? ((eW = ai ? (0, R.i0)(th, aa.origin, aa.fields) : void 0),
          (tn[250] = aa.fields),
          (tn[251] = aa.origin),
          (tn[252] = ai),
          (tn[253] = th),
          (tn[254] = eW))
        : (eW = tn[254])
      let as = eW
      if (nD) {
        let e
        ;(tn[255] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(p.A, {
              id: "aeon.messaging.browserAuth.entered",
              defaultMessage: "Sign-in details entered",
            })),
            (tn[255] = e))
          : (e = tn[255]),
          (eZ = e))
      } else if (t9) {
        let e
        ;(tn[256] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(p.A, {
              id: "aeon.messaging.browserAuth.provided",
              defaultMessage: "Sign-in details provided",
            })),
            (tn[256] = e))
          : (e = tn[256]),
          (eZ = e))
      } else if (an) {
        let e
        ;(tn[257] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(p.A, {
              id: "aeon.messaging.browserAuth.closed",
              defaultMessage: "Sign-in request closed",
            })),
            (tn[257] = e))
          : (e = tn[257]),
          (eZ = e))
      } else if (null != as) eZ = as
      else {
        let e, t
        ;(tn[258] !== tu.browserAuth.origin
          ? ((e = new URL(tu.browserAuth.origin)), (tn[258] = tu.browserAuth.origin), (tn[259] = e))
          : (e = tn[259]),
          tn[260] !== e.hostname
            ? ((t = (0, a.jsx)(p.A, {
                id: "aeon.messaging.browserAuth.open",
                defaultMessage: "Sign in to {site}",
                values: { site: e.hostname },
              })),
              (tn[260] = e.hostname),
              (tn[261] = t))
            : (t = tn[261]),
          (eZ = t))
      }
      let ar = !at && !an,
        al = (0, A.w)(
          nv,
          ar &&
            nm &&
            null != tw &&
            null == as &&
            ai &&
            null != (0, o.dzw)(aa.fields, !1) &&
            nv?.default_password_manager !== "openai_passwords" &&
            !nv?.password_managers.some(eo),
        )
      if (null != al) {
        let e
        ;(tn[262] !== al.name
          ? ((e = (0, a.jsx)(p.A, {
              id: "browserAuth.passwordManager.fill",
              defaultMessage: "Fill with {passwordManager}",
              values: { passwordManager: al.name },
            })),
            (tn[262] = al.name),
            (tn[263] = e))
          : (e = tn[263]),
          (eX = e))
      } else {
        let e
        ;(tn[264] !== as
          ? ((e = as ?? (0, a.jsx)(p.A, { id: "aeon.messaging.browserAuth.signInAction", defaultMessage: "Sign in" })),
            (tn[264] = as),
            (tn[265] = e))
          : (e = tn[265]),
          (eX = e))
      }
      let ao = "disabled" === t_
      ;(tn[266] !== aa.origin || tn[267] !== ao
        ? ((e0 = (0, a.jsx)(E.a, { href: aa.origin, className: "size-6", loadRemote: ao })),
          (tn[266] = aa.origin),
          (tn[267] = ao),
          (tn[268] = e0))
        : (e0 = tn[268]),
        tn[269] !== eZ
          ? ((e1 = (0, a.jsx)("span", { "aria-live": "polite", children: eZ })), (tn[269] = eZ), (tn[270] = e1))
          : (e1 = tn[270]))
      let ad = !ar || void 0
      ;(tn[271] !== aa.origin ? ((e2 = new URL(aa.origin)), (tn[271] = aa.origin), (tn[272] = e2)) : (e2 = tn[272]),
        tn[273] !== ad || tn[274] !== e2.hostname
          ? ((e3 = (0, a.jsx)("span", { "aria-hidden": ad, dir: "ltr", children: e2.hostname })),
            (tn[273] = ad),
            (tn[274] = e2.hostname),
            (tn[275] = e3))
          : (e3 = tn[275]),
        tn[276] !== e0 || tn[277] !== e1 || tn[278] !== e3
          ? ((e4 = (0, a.jsx)(K.Uu, { icon: e0, title: e1, description: e3 })),
            (tn[276] = e0),
            (tn[277] = e1),
            (tn[278] = e3),
            (tn[279] = e4))
          : (e4 = tn[279]))
      let ac = e4
      tn[280] !== nj || tn[281] !== eH || tn[282] !== nN || tn[283] !== ny || tn[284] !== tP || tn[285] !== t3
        ? ((e5 = function (e) {
            ;(nj || "preparing" !== tV.current) &&
              (e && nN && null == ny && "ready" === t3 && (tZ(!0), tP({ cancelRefetch: !1 }).finally(() => tZ(!1))),
              tK(e && null != eH))
          }),
          (tn[280] = nj),
          (tn[281] = eH),
          (tn[282] = nN),
          (tn[283] = ny),
          (tn[284] = tP),
          (tn[285] = t3),
          (tn[286] = e5))
        : (e5 = tn[286])
      let au = e5,
        am = tG && null != eH,
        ap = as ?? aa.reason
      ;(tn[287] !== eX || tn[288] !== at || tn[289] !== eH || tn[290] !== ac || tn[291] !== al || tn[292] !== ar
        ? ((e6 = ar
            ? (0, a.jsx)(K.TY, {
                type: "button",
                "aria-disabled": null == eH,
                onClick: () => tJ(null == al ? void 0 : "password-manager"),
                children: eX,
              })
            : (0, a.jsxs)(D.$, {
                unstyled: !0,
                type: "button",
                className: "w-full items-center justify-between gap-3 pe-2 text-start",
                "aria-disabled": null == eH,
                children: [
                  (0, a.jsx)("div", { className: "min-w-0 whitespace-normal", children: ac }),
                  at && (0, a.jsx)(P.JwD, { className: "shrink-0 text-success" }),
                ],
              })),
          (tn[287] = eX),
          (tn[288] = at),
          (tn[289] = eH),
          (tn[290] = ac),
          (tn[291] = al),
          (tn[292] = ar),
          (tn[293] = e6))
        : (e6 = tn[293]),
        tn[294] !== tW || tn[295] !== eH
          ? ((e7 = tW ? (0, a.jsx)(Y.i, { status: "connecting" }) : eH), (tn[294] = tW), (tn[295] = eH), (tn[296] = e7))
          : (e7 = tn[296]),
        tn[297] !== au || tn[298] !== am || tn[299] !== ap || tn[300] !== e6 || tn[301] !== e7
          ? ((e8 = (0, a.jsx)(C.LW, { open: am, onOpenChange: au, title: ap, triggerContent: e6, children: e7 })),
            (tn[297] = au),
            (tn[298] = am),
            (tn[299] = ap),
            (tn[300] = e6),
            (tn[301] = e7),
            (tn[302] = e8))
          : (e8 = tn[302]))
      let ag = e8,
        af = "page" === tg ? "flex w-full max-w-lg min-w-0 flex-1 flex-col py-2" : "w-full max-w-lg min-w-0",
        ah = nU && nB && nY?.()
      return (
        tn[303] !== eH ||
        tn[304] !== ag ||
        tn[305] !== ac ||
        tn[306] !== nF ||
        tn[307] !== au ||
        tn[308] !== al ||
        tn[309] !== tg ||
        tn[310] !== ar ||
        tn[311] !== n8
          ? ((e9 =
              "page" === tg || (nF && ar && !n8)
                ? eH
                : (0, a.jsxs)(K.R9, {
                    className: "w-[301px] not-first:[anchor-name:--message-bubble]",
                    children: [
                      ar && ac,
                      ag,
                      null != al &&
                        (0, a.jsx)(K.TY, {
                          type: "button",
                          onClick: () => {
                            ;(tJ("alternatives"), au(!0))
                          },
                          children: (0, a.jsx)(p.A, {
                            id: "aeon.messaging.browserAuth.optionsAction",
                            defaultMessage: "Options",
                          }),
                        }),
                    ],
                  })),
            (tn[303] = eH),
            (tn[304] = ag),
            (tn[305] = ac),
            (tn[306] = nF),
            (tn[307] = au),
            (tn[308] = al),
            (tn[309] = tg),
            (tn[310] = ar),
            (tn[311] = n8),
            (tn[312] = e9))
          : (e9 = tn[312]),
        tn[313] !== eH || tn[314] !== tG || tn[315] !== tg || tn[316] !== n8
          ? ((te = "message" === tg && n8 && !tG && (0, a.jsx)("div", { className: "mt-2", children: eH })),
            (tn[313] = eH),
            (tn[314] = tG),
            (tn[315] = tg),
            (tn[316] = n8),
            (tn[317] = te))
          : (te = tn[317]),
        tn[318] !== af || tn[319] !== ah || tn[320] !== e9 || tn[321] !== te
          ? ((tt = (0, a.jsxs)("div", { ref: tQ, className: af, children: [ah, e9, te] })),
            (tn[318] = af),
            (tn[319] = ah),
            (tn[320] = e9),
            (tn[321] = te),
            (tn[322] = tt))
          : (tt = tn[322]),
        tt
      )
    }
    function eo(e) {
      return "inline" === e.interaction && e.items.length > 0
    }
    function ed() {}
    function ec(e) {
      let t,
        n = (0, i.c)(5),
        { state: s, ended: r, isFetching: l } = e
      if (r) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(v.EA, {})), (n[0] = e)) : (e = n[0]),
          e
        )
      }
      if ("unconfirmed" === s) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(p.A, {
                id: "aeon.messaging.browserAuth.unconfirmed",
                defaultMessage: "Couldn\u2019t confirm the response. Check its status before continuing.",
              })),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      if ("failed" === s) {
        let e
        return (
          n[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(p.A, {
                id: "aeon.messaging.browserAuth.failed",
                defaultMessage: "Couldn\u2019t start secure sign-in. Request a new sign-in to try again.",
              })),
              (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      if (l) {
        let e
        return (
          n[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(p.A, {
                id: "aeon.messaging.browserAuth.loading",
                defaultMessage: "Checking sign-in request\u2026",
              })),
              (n[3] = e))
            : (e = n[3]),
          e
        )
      }
      return (
        n[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(p.A, {
              id: "aeon.messaging.browserAuth.unavailable",
              defaultMessage: "This sign-in request is unavailable right now",
            })),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
  },
  C5tg(e, t, n) {
    n.d(t, { c: () => tb })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("V6y6"),
      r = n("Qj3r"),
      l = n("wBBm"),
      o = n("on57"),
      d = n("hXDn"),
      c = n("SZCv"),
      u = n.n(c),
      m = n("zMIV"),
      p = n.n(m),
      g = n("fo2r"),
      f = n("meUz"),
      h = n("I3F6"),
      w = n("EZpc"),
      b = n("AApV"),
      x = n("VsZQ"),
      v = n("Uokk"),
      y = n("ASxG"),
      _ = n("SPnB"),
      j = n("J0yZ"),
      I = n("KRWX"),
      A = n("ygO2"),
      k = n("Ot7V"),
      M = n("Bbed"),
      q = n("RNul"),
      C = n("SGsN"),
      S = n("QBSL"),
      R = n("fANd"),
      T = n("pxBP"),
      N = n("xthC"),
      D = n("FVmU"),
      E = n("nxd2"),
      P = n("q475"),
      U = n("K0rn"),
      O = n("pHQ8"),
      $ = n("v9CB"),
      Y = n("liTb"),
      L = n("OWtl"),
      B = n("hZax"),
      F = n("FDR1"),
      z = n("nLCn"),
      V = n("MdJ0"),
      Q = n("HOLv"),
      G = n("Gcgz"),
      K = n("O6fx"),
      H = n("JyQW"),
      J = n("MrQ5"),
      W = n("bVeK"),
      Z = n("RltM")
    function X(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c,
        u,
        m,
        p,
        g,
        f,
        h,
        w,
        b = (0, i.c)(43)
      b[0] !== e
        ? (({ body: n, actions: t, ...s } = e), (b[0] = e), (b[1] = t), (b[2] = n), (b[3] = s))
        : ((t = b[1]), (n = b[2]), (s = b[3]))
      let x = t.disabled || t.isLoading,
        y = t.leadingAction,
        _ = t.scopedApproveAction
      ;(b[4] !== s ? ((r = (0, a.jsx)(ee, { ...s, announce: !0 })), (b[4] = s), (b[5] = r)) : (r = b[5]),
        b[6] !== t || b[7] !== x
          ? ((l = (e) => {
              ;(e.preventDefault(), x || t.approveDisabled || t.onApprove(e.timeStamp))
            }),
            (b[6] = t),
            (b[7] = x),
            (b[8] = l))
          : (l = b[8]))
      let j = x || t.approveDisabled
      return (
        b[9] !== t.approveLabel
          ? ((o =
              t.approveLabel ?? (0, a.jsx)(v.A, { id: "approvalRequestCard.allowOnce", defaultMessage: "Allow once" })),
            (b[9] = t.approveLabel),
            (b[10] = o))
          : (o = b[10]),
        b[11] !== t.isLoading || b[12] !== j || b[13] !== o
          ? ((d = (0, a.jsx)(z.TY, { type: "submit", disabled: j, loading: t.isLoading, children: o })),
            (b[11] = t.isLoading),
            (b[12] = j),
            (b[13] = o),
            (b[14] = d))
          : (d = b[14]),
        b[15] !== x || b[16] !== _
          ? ((c =
              null != _ &&
              (0, a.jsx)(H.m, {
                content: _.infoTooltip,
                children: (0, a.jsx)(z.TY, {
                  type: "button",
                  disabled: x,
                  onClick: _.onClick,
                  children:
                    _.label ??
                    (0, a.jsx)(v.A, {
                      id: "approvalRequestCard.allowConversation",
                      defaultMessage: "Allow this conversation",
                    }),
                }),
              })),
            (b[15] = x),
            (b[16] = _),
            (b[17] = c))
          : (c = b[17]),
        b[18] !== x || b[19] !== y
          ? ((u =
              null != y &&
              "menu" in y &&
              (0, a.jsx)(J.Ab, {
                align: "start",
                side: "top",
                disabled: x,
                triggerButton: (0, a.jsxs)(z.TY, {
                  type: "button",
                  children: [y.label, (0, a.jsx)(W.HIf, { "aria-hidden": "true", className: "icon-sm" })],
                }),
                children: y.menu,
              })),
            (b[18] = x),
            (b[19] = y),
            (b[20] = u))
          : (u = b[20]),
        b[21] !== x || b[22] !== y
          ? ((m =
              null != y &&
              "onClick" in y &&
              (0, a.jsx)(H.m, {
                content: y.tooltipContent,
                children: (0, a.jsx)(z.TY, {
                  type: "button",
                  disabled: x,
                  onClick: (e) => y.onClick(e.timeStamp),
                  children:
                    y.label ??
                    (0, a.jsx)(v.A, { id: "approvalRequestCard.alwaysAllow", defaultMessage: "Always allow" }),
                }),
              })),
            (b[21] = x),
            (b[22] = y),
            (b[23] = m))
          : (m = b[23]),
        b[24] !== t ? ((p = (e) => t.onDeny(e.timeStamp)), (b[24] = t), (b[25] = p)) : (p = b[25]),
        b[26] !== t.denyLabel
          ? ((g = t.denyLabel ?? (0, a.jsx)(v.A, { id: "approvalRequestCard.deny", defaultMessage: "Deny" })),
            (b[26] = t.denyLabel),
            (b[27] = g))
          : (g = b[27]),
        b[28] !== x || b[29] !== g || b[30] !== p
          ? ((f = (0, a.jsx)(z.TY, { type: "button", disabled: x, onClick: p, children: g })),
            (b[28] = x),
            (b[29] = g),
            (b[30] = p),
            (b[31] = f))
          : (f = b[31]),
        b[32] !== f || b[33] !== l || b[34] !== d || b[35] !== c || b[36] !== u || b[37] !== m
          ? ((h = (0, a.jsxs)("form", {
              className: "flex min-w-0 flex-col gap-2",
              onSubmit: l,
              children: [d, c, u, m, f],
            })),
            (b[32] = f),
            (b[33] = l),
            (b[34] = d),
            (b[35] = c),
            (b[36] = u),
            (b[37] = m),
            (b[38] = h))
          : (h = b[38]),
        b[39] !== n || b[40] !== r || b[41] !== h
          ? ((w = (0, a.jsxs)(a.Fragment, { children: [r, n, h] })), (b[39] = n), (b[40] = r), (b[41] = h), (b[42] = w))
          : (w = b[42]),
        w
      )
    }
    function ee(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c = (0, i.c)(21),
        { headerContent: u, headingAction: m, title: p, subtitle: g, reason: f, details: h, announce: w } = e,
        b = void 0 !== w && w,
        x = b || void 0,
        y = b ? "alert" : void 0
      return (
        c[0] !== u
          ? ((t =
              null != u &&
              (0, a.jsx)("div", { className: "flex min-w-0 items-center gap-2 text-secondary", children: u })),
            (c[0] = u),
            (c[1] = t))
          : (t = c[1]),
        c[2] !== g
          ? ((n = g && (0, a.jsx)("div", { className: "pt-1", children: g })), (c[2] = g), (c[3] = n))
          : (n = c[3]),
        c[4] !== n || c[5] !== p
          ? ((s = (0, a.jsx)(z.Uu, { title: p, description: n })), (c[4] = n), (c[5] = p), (c[6] = s))
          : (s = c[6]),
        c[7] !== x || c[8] !== y || c[9] !== t || c[10] !== s
          ? ((r = (0, a.jsxs)("div", {
              className: "flex min-w-0 flex-1 flex-col gap-2",
              "aria-atomic": x,
              role: y,
              children: [t, s],
            })),
            (c[7] = x),
            (c[8] = y),
            (c[9] = t),
            (c[10] = s),
            (c[11] = r))
          : (r = c[11]),
        c[12] !== m || c[13] !== r
          ? ((l = (0, a.jsxs)("div", { className: "flex min-w-0 items-start gap-2", children: [r, m] })),
            (c[12] = m),
            (c[13] = r),
            (c[14] = l))
          : (l = c[14]),
        c[15] !== f
          ? ((o =
              null != f &&
              (0, a.jsx)(Z.S, {
                label: (0, a.jsx)(v.A, { id: "approvalRequestCard.reasonLabel", defaultMessage: "Reason" }),
                children: f,
              })),
            (c[15] = f),
            (c[16] = o))
          : (o = c[16]),
        c[17] !== h || c[18] !== l || c[19] !== o
          ? ((d = (0, a.jsxs)(a.Fragment, { children: [l, o, h] })), (c[17] = h), (c[18] = l), (c[19] = o), (c[20] = d))
          : (d = c[20]),
        d
      )
    }
    var et = n("BQbE"),
      en = n("FvYa"),
      ea = n("N1sE"),
      ei = n("fUne"),
      es = n("mUDD")
    function er(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c = (0, i.c)(18),
        { permission: u, icon: m, appName: p } = e,
        g = p ? "yes" : "no"
      ;(c[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, a.jsx)(ei.L3, {
            children: (0, a.jsx)(v.A, {
              id: "orbit.messaging.elicitation.workspacePermission.title",
              defaultMessage: "Managed by your admins",
            }),
          })),
          (c[0] = t))
        : (t = c[0]),
        c[1] !== p || c[2] !== g || c[3] !== u
          ? ((n = (0, a.jsx)(es.c7, {
              title: t,
              subtitle: (0, a.jsx)(ei.rr, {
                children:
                  "unknown" === u
                    ? (0, a.jsx)(v.A, {
                        id: "orbit.messaging.elicitation.workspacePermission.description.unknown",
                        defaultMessage:
                          "Your admins control when these requests appear. To change these settings, contact your workspace admins.",
                      })
                    : (0, a.jsx)(v.A, {
                        id: "orbit.messaging.elicitation.workspacePermission.description.known",
                        defaultMessage:
                          "Your admins have set {named, select, yes {{appName}} other {this app}} to {permission, select, always_ask {Ask always} ask_before_writes {Allow read actions} review_important_actions {Allow low-risk actions} other {Allow all actions}}. To change these settings, contact your workspace admins.",
                        values: { appName: p, named: g, permission: u },
                      }),
              }),
            })),
            (c[1] = p),
            (c[2] = g),
            (c[3] = u),
            (c[4] = n))
          : (n = c[4]),
        c[5] !== m || c[6] !== n
          ? ((s = (0, a.jsxs)(es.OO, { children: [m, n] })), (c[5] = m), (c[6] = n), (c[7] = s))
          : (s = c[7]),
        c[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(es.Es, {
              children: (0, a.jsx)(ei.HM, {
                asChild: !0,
                children: (0, a.jsx)(A.$, {
                  type: "button",
                  color: "primary",
                  children: (0, a.jsx)(v.A, {
                    id: "orbit.messaging.elicitation.workspacePermission.dismiss",
                    defaultMessage: "Got it",
                  }),
                }),
              }),
            })),
            (c[8] = r))
          : (r = c[8]),
        c[9] !== s ? ((l = (0, a.jsxs)(es.R4, { children: [s, r] })), (c[9] = s), (c[10] = l)) : (l = c[10]))
      let f = l
      return (
        c[11] !== f
          ? ((o = (e) =>
              (0, a.jsx)(ei.lG, {
                size: "narrow",
                showDialogClose: !1,
                triggerContent: (0, a.jsx)("button", {
                  type: "button",
                  className: "cursor-interaction text-start align-baseline underline hover:text-secondary",
                  children: e,
                }),
                children: f,
              })),
            (c[11] = f),
            (c[12] = o))
          : (o = c[12]),
        c[13] !== p || c[14] !== g || c[15] !== u || c[16] !== o
          ? ((d = (0, a.jsx)(v.A, {
              id: "orbit.messaging.elicitation.workspacePermission.attribution",
              defaultMessage:
                "{named, select, yes {{appName} \xb7 } other {}}<setting>{permission, select, always_ask {Ask always} ask_before_writes {Allow read actions} review_important_actions {Allow low-risk actions} full_access {Allow all actions} other {Approval required}}</setting>",
              values: { appName: p, named: g, permission: u, setting: o },
            })),
            (c[13] = p),
            (c[14] = g),
            (c[15] = u),
            (c[16] = o),
            (c[17] = d))
          : (d = c[17]),
        d
      )
    }
    function el(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d = (0, i.c)(14)
      d[0] !== e
        ? (({ workspacePermission: r, showFullCard: n, showDefaultSource: s, ...t } = e),
          (d[0] = e),
          (d[1] = t),
          (d[2] = n),
          (d[3] = s),
          (d[4] = r))
        : ((t = d[1]), (n = d[2]), (s = d[3]), (r = d[4]))
      let c = void 0 !== s && s,
        { elicitation: u } = t
      if (!(void 0 === n || n)) {
        let e
        return "mcpToolCall" === u.kind && (c || null != r)
          ? (d[5] !== u.approval || d[6] !== r
              ? ((e = (0, a.jsx)(eo, { approval: u.approval, workspacePermission: r })),
                (d[5] = u.approval),
                (d[6] = r),
                (d[7] = e))
              : (e = d[7]),
            e)
          : null
      }
      return (
        d[8] !== u || d[9] !== r
          ? ((l = (e) =>
              null != r && "mcpToolCall" === u.kind
                ? (0, a.jsx)(ed, { approval: u.approval, connector: e, workspacePermission: r })
                : null),
            (d[8] = u),
            (d[9] = r),
            (d[10] = l))
          : (l = d[10]),
        d[11] !== t || d[12] !== l
          ? ((o = (0, a.jsx)(G.j, { ...t, renderConnectorSource: l })), (d[11] = t), (d[12] = l), (d[13] = o))
          : (o = d[13]),
        o
      )
    }
    function eo(e) {
      let t,
        n,
        s,
        r = (0, i.c)(9),
        { approval: l, workspacePermission: o } = e
      r[0] !== l.connector_id
        ? ((t = { appIds: [l.connector_id], hostId: f.iwv }), (r[0] = l.connector_id), (r[1] = t))
        : (t = r[1])
      let { data: d } = (0, et.KA)(t)
      return (
        r[2] !== l.connector_id || r[3] !== d
          ? ((n = d?.find((e) => e.id === l.connector_id) ?? null), (r[2] = l.connector_id), (r[3] = d), (r[4] = n))
          : (n = r[4]),
        r[5] !== l || r[6] !== n || r[7] !== o
          ? ((s = (0, a.jsx)(ed, { approval: l, connector: n, workspacePermission: o })),
            (r[5] = l),
            (r[6] = n),
            (r[7] = o),
            (r[8] = s))
          : (s = r[8]),
        s
      )
    }
    function ed(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c,
        u = (0, i.c)(22),
        { approval: m, connector: p, workspacePermission: g } = e
      if (u[0] !== m || u[1] !== p || u[2] !== g) {
        s = Symbol.for("react.early_return_sentinel")
        e: {
          if (
            ((t = (0, ea.H)({ approval: m, connector: p, fallbackConnectorName: "" })), null == g && !t.name.trim())
          ) {
            s = null
            break e
          }
          n = t.name.trim() || m.connector_name?.trim()
        }
        ;((u[0] = m), (u[1] = p), (u[2] = g), (u[3] = t), (u[4] = n), (u[5] = s))
      } else ((t = u[3]), (n = u[4]), (s = u[5]))
      if (s !== Symbol.for("react.early_return_sentinel")) return s
      let f = n
      u[6] !== f || u[7] !== m.connector_id || u[8] !== t.logoDarkUrl || u[9] !== t.logoUrl
        ? ((r = {
            alt: "",
            connectorId: m.connector_id,
            knownAppId: f,
            logoUrl: t.logoUrl,
            logoDarkUrl: t.logoDarkUrl,
          }),
          (u[6] = f),
          (u[7] = m.connector_id),
          (u[8] = t.logoDarkUrl),
          (u[9] = t.logoUrl),
          (u[10] = r))
        : (r = u[10])
      let h = r
      return (
        u[11] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, a.jsx)(W.Dli, {})), (u[11] = l)) : (l = u[11]),
        u[12] !== h
          ? ((o = (0, a.jsx)(en.R, { ...h, className: "size-4 shrink-0 object-contain", fallback: l })),
            (u[12] = h),
            (u[13] = o))
          : (o = u[13]),
        u[14] !== f || u[15] !== h || u[16] !== t.name || u[17] !== g
          ? ((d =
              null != g
                ? (0, a.jsx)(er, {
                    permission: g,
                    icon: (0, a.jsx)(en.R, {
                      ...h,
                      className: "size-8 shrink-0 object-contain",
                      fallback: (0, a.jsx)(W.ZDh, {}),
                    }),
                    appName: f,
                  })
                : (0, a.jsx)(v.A, {
                    id: "orbit.messaging.elicitation.connectorPermission",
                    defaultMessage: "{name} requested permission",
                    values: { name: t.name },
                  })),
            (u[14] = f),
            (u[15] = h),
            (u[16] = t.name),
            (u[17] = g),
            (u[18] = d))
          : (d = u[18]),
        u[19] !== o || u[20] !== d
          ? ((c = (0, a.jsx)(ec, { icon: o, children: d })), (u[19] = o), (u[20] = d), (u[21] = c))
          : (c = u[21]),
        c
      )
    }
    function ec(e) {
      let t,
        n,
        s = (0, i.c)(5),
        { icon: r, children: l } = e
      return (
        s[0] !== l
          ? ((t = (0, a.jsx)("span", { className: "min-w-0 wrap-anywhere", children: l })), (s[0] = l), (s[1] = t))
          : (t = s[1]),
        s[2] !== r || s[3] !== t
          ? ((n = (0, a.jsxs)("div", {
              className: "flex min-w-0 items-center gap-1.5 px-0.75 text-xs/4.5 font-medium text-tertiary",
              children: [r, t],
            })),
            (s[2] = r),
            (s[3] = t),
            (s[4] = n))
          : (n = s[4]),
        n
      )
    }
    function eu(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c = (0, i.c)(31),
        {
          elicitation: u,
          disabled: m,
          conversationId: p,
          requestId: g,
          onReply: w,
          readOnly: x,
          workspacePermission: y,
        } = e,
        _ = void 0 !== x && x,
        j = "mcpToolCall" === u.kind,
        I = j ? u.approval : null
      c[0] !== I ? ((t = null != I && Object.keys(I.tool_params).length > 0), (c[0] = I), (c[1] = t)) : (t = c[1])
      let k = t,
        [M, q] = (0, b.useState)(k && !_),
        C = (0, b.useId)(),
        S = (0, b.useRef)(null),
        R = j ? eh : ew,
        T = !_ || void 0
      c[2] !== M
        ? ((n = (e) => {
            M && "Escape" === e.key && !e.defaultPrevented && (e.stopPropagation(), q(!1), S.current?.focus())
          }),
          (c[2] = M),
          (c[3] = n))
        : (n = c[3])
      let N = _ ? ee : R
      return (
        c[4] !== I || c[5] !== C || c[6] !== M || c[7] !== k
          ? ((s = k
              ? {
                  toggle: (0, a.jsxs)(A.$, {
                    ref: S,
                    type: "button",
                    color: "ghostSecondary",
                    size: "compact",
                    "aria-expanded": M,
                    "aria-controls": M ? C : void 0,
                    onClick: () => q(!M),
                    children: [
                      (0, a.jsx)(v.A, {
                        id: "restricted.aeon.messaging.elicitation.parameterDetails",
                        defaultMessage: "Details",
                      }),
                      (0, a.jsx)(Q.I, { asset: V.q, className: M ? "-rotate-90" : "rotate-90" }),
                    ],
                  }),
                  renderExpanded: M ? (e) => (0, a.jsx)(eg, { id: C, approval: I, summary: e }) : void 0,
                }
              : void 0),
            (c[4] = I),
            (c[5] = C),
            (c[6] = M),
            (c[7] = k),
            (c[8] = s))
          : (s = c[8]),
        c[9] !== w || c[10] !== j
          ? ((r = (e) =>
              w(j && "decline" === e.action ? (0, h.Se)("cancel", { codex_approval_cancellation_reason: "user" }) : e)),
            (c[9] = w),
            (c[10] = j),
            (c[11] = r))
          : (r = c[11]),
        c[12] !== p ||
        c[13] !== m ||
        c[14] !== u ||
        c[15] !== g ||
        c[16] !== N ||
        c[17] !== s ||
        c[18] !== r ||
        c[19] !== y
          ? ((l = (0, a.jsx)(el, {
              workspacePermission: y,
              ApprovalCard: N,
              parameterDisclosure: s,
              conversationId: p,
              hostId: f.iwv,
              requestId: g,
              elicitation: u,
              disabled: m,
              onReply: r,
            })),
            (c[12] = p),
            (c[13] = m),
            (c[14] = u),
            (c[15] = g),
            (c[16] = N),
            (c[17] = s),
            (c[18] = r),
            (c[19] = y),
            (c[20] = l))
          : (l = c[20]),
        c[21] !== m || c[22] !== w || c[23] !== _ || c[24] !== j
          ? ((o =
              !j &&
              !_ &&
              (0, a.jsx)(z.TY, {
                type: "button",
                disabled: m,
                onClick: () => void w((0, h.Se)("cancel")),
                children: (0, a.jsx)(eb, {}),
              })),
            (c[21] = m),
            (c[22] = w),
            (c[23] = _),
            (c[24] = j),
            (c[25] = o))
          : (o = c[25]),
        c[26] !== T || c[27] !== n || c[28] !== l || c[29] !== o
          ? ((d = (0, a.jsxs)(z.R9, { "data-codex-approval-surface": T, onKeyDown: n, children: [l, o] })),
            (c[26] = T),
            (c[27] = n),
            (c[28] = l),
            (c[29] = o),
            (c[30] = d))
          : (d = c[30]),
        d
      )
    }
    function em(e) {
      let t,
        n = (0, i.c)(2),
        { outcome: s } = e
      return (
        n[0] !== s
          ? ((t = (0, a.jsx)(v.A, {
              id: "restricted.aeon.messaging.elicitation.closedApproval",
              defaultMessage:
                "{outcome, select, accept {Allowed} confirm {Accepted} session {Allowed for this conversation} always {Always allowed} decline {Declined} cancel {Canceled} expired {Request expired} applied {Response sent} other {Request closed}}",
              values: { outcome: s },
            })),
            (n[0] = s),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function ep(e) {
      let t,
        n,
        s,
        r,
        l,
        o = (0, i.c)(12),
        { outcome: d, children: c } = e,
        [u, m] = (0, b.useState)(!1)
      ;(o[0] !== u ? ((t = () => m(!u)), (o[0] = u), (o[1] = t)) : (t = o[1]),
        o[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(Q.I, { className: "group-aria-expanded:rotate-90", asset: V.q })), (o[2] = n))
          : (n = o[2]),
        o[3] !== d ? ((s = (0, a.jsx)(em, { outcome: d })), (o[3] = d), (o[4] = s)) : (s = o[4]),
        o[5] !== u || o[6] !== t || o[7] !== s
          ? ((r = (0, a.jsxs)("button", {
              type: "button",
              "aria-expanded": u,
              className:
                "group flex cursor-interaction items-center gap-1 self-start rounded-sm py-0.5 text-sm text-secondary select-none hover:text-default",
              onClick: t,
              children: [n, s],
            })),
            (o[5] = u),
            (o[6] = t),
            (o[7] = s),
            (o[8] = r))
          : (r = o[8]))
      let p = u ? c : null
      return (
        o[9] !== r || o[10] !== p
          ? ((l = (0, a.jsxs)("div", { className: "flex min-w-0 flex-col gap-2", children: [r, p] })),
            (o[9] = r),
            (o[10] = p),
            (o[11] = l))
          : (l = o[11]),
        l
      )
    }
    function eg(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d = (0, i.c)(22),
        { id: c, approval: u, summary: m } = e,
        p = (0, x.A)(),
        [g, f] = (0, b.useState)(!1)
      d[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (d[0] = t)) : (t = d[0])
      let [h, w] = (0, b.useState)(t),
        y = u.tool_params
      d[1] !== m ? ((n = new Set(m.map(ef))), (d[1] = m), (d[2] = n)) : (n = d[2])
      let _ = n
      if (d[3] !== y || d[4] !== m || d[5] !== _) {
        let e
        ;(d[7] !== _
          ? ((e = (e) => {
              let { name: t } = e
              return !_.has(t)
            }),
            (d[7] = _),
            (d[8] = e))
          : (e = d[8]),
          (s = [...m, ...(0, K.y)(y).filter(e)]),
          (d[3] = y),
          (d[4] = m),
          (d[5] = _),
          (d[6] = s))
      } else s = d[6]
      let j = s
      return (
        d[9] !== u.connector_id || d[10] !== h || d[11] !== j || d[12] !== p || d[13] !== y || d[14] !== g
          ? ((r = g
              ? (0, a.jsx)("pre", {
                  className: "max-h-60 overflow-y-auto text-sm wrap-anywhere whitespace-pre-wrap select-text",
                  children: JSON.stringify(y, null, 2),
                })
              : j.map((e, t) => {
                  let { name: n, displayName: i, value: s } = e,
                    r = `${n}:${t}`
                  return (0, a.jsx)(
                    G.i,
                    {
                      label:
                        "app" === n && "computer-use" === u.connector_id && s === y.app
                          ? p.formatMessage({
                              id: "restricted.aeon.messaging.elicitation.appId",
                              defaultMessage: "App ID",
                            })
                          : i || n,
                      value: s,
                      isExpanded: !0 === h[r],
                      onToggle: () => w((e) => ({ ...e, [r]: !e[r] })),
                    },
                    r,
                  )
                })),
            (d[9] = u.connector_id),
            (d[10] = h),
            (d[11] = j),
            (d[12] = p),
            (d[13] = y),
            (d[14] = g),
            (d[15] = r))
          : (r = d[15]),
        d[16] !== g
          ? ((l = (0, a.jsx)(A.$, {
              type: "button",
              color: "ghostSecondary",
              size: "compact",
              className: "self-start",
              onClick: () => f(!g),
              children: g
                ? (0, a.jsx)(v.A, {
                    id: "restricted.aeon.messaging.elicitation.viewParameterFields",
                    defaultMessage: "View fields",
                  })
                : (0, a.jsx)(v.A, {
                    id: "restricted.aeon.messaging.elicitation.viewParameterJson",
                    defaultMessage: "View JSON",
                  }),
            })),
            (d[16] = g),
            (d[17] = l))
          : (l = d[17]),
        d[18] !== c || d[19] !== r || d[20] !== l
          ? ((o = (0, a.jsxs)("div", {
              id: c,
              className: "flex min-w-0 flex-col gap-1 wrap-anywhere select-text",
              children: [r, l],
            })),
            (d[18] = c),
            (d[19] = r),
            (d[20] = l),
            (d[21] = o))
          : (o = d[21]),
        o
      )
    }
    function ef(e) {
      let { name: t } = e
      return t
    }
    function eh(e) {
      let t,
        n,
        s,
        r = (0, i.c)(6)
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(eb, {})), (r[0] = t)) : (t = r[0]),
        r[1] !== e.actions ? ((n = { ...e.actions, denyLabel: t }), (r[1] = e.actions), (r[2] = n)) : (n = r[2]),
        r[3] !== e || r[4] !== n
          ? ((s = (0, a.jsx)(X, { ...e, actions: n })), (r[3] = e), (r[4] = n), (r[5] = s))
          : (s = r[5]),
        s
      )
    }
    function ew(e) {
      let t,
        n,
        s,
        r = (0, i.c)(6)
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(v.A, { id: "restricted.aeon.messaging.elicitation.allow", defaultMessage: "Allow" })),
            (r[0] = t))
          : (t = r[0]),
        r[1] !== e.actions ? ((n = { ...e.actions, approveLabel: t }), (r[1] = e.actions), (r[2] = n)) : (n = r[2]),
        r[3] !== e || r[4] !== n
          ? ((s = (0, a.jsx)(X, { ...e, actions: n })), (r[3] = e), (r[4] = n), (r[5] = s))
          : (s = r[5]),
        s
      )
    }
    function eb() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(v.A, { id: "restricted.aeon.messaging.elicitation.cancel", defaultMessage: "Cancel" })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    var ex = n("Mrfa")
    let ev = new Set(["computer-use", "cua_repl", "node_repl"])
    function ey(e, t) {
      let { connector_id: n, tool_name: a, tool_params: i } = e.approval
      return (
        "string" == typeof t &&
        ev.has(t) &&
        "computer-use" === n &&
        null == e.approvalPresentation &&
        ("start_audio_recording" === a || ("string" == typeof i.app && "" !== i.app.trim()))
      )
    }
    var e_ = n("oo2L"),
      ej = n("ny3N"),
      eI = n("Sbyb"),
      eA = n("hOO0"),
      ek = n("uc7r"),
      eM = n("hV6B"),
      eq = n("CSxw"),
      eC = n("sAQ3"),
      eS = n("Yewb"),
      eR = n("MX3C"),
      eT = n("ygu7"),
      eN = n("Epxj")
    n("G5p6")
    var eD = n("CMv2"),
      eE = n("pxeg")
    let eP = [
      eD._k.filter(({ kind: e }) => "gmail" === e || "google-calendar" === e).map(({ connectorId: e }) => e),
      eE.zd.filter(({ kind: e }) => "outlook-email" === e || "outlook-calendar" === e).map(({ connectorId: e }) => e),
    ]
    function eU(e) {
      let t,
        n,
        l,
        o,
        d,
        c,
        u,
        m,
        p,
        w,
        x,
        y,
        j,
        I,
        A,
        k,
        M,
        C,
        S,
        R,
        T,
        N,
        D,
        E,
        P,
        U = (0, i.c)(95),
        { connection: O, disabled: $, canRespond: Y, onReply: B } = e,
        F = (0, g.gh)(L.u),
        V = (0, g.Ul)(_.chatGptAuthenticatedAccountId$),
        Q = (0, g.Ul)(_.chatGptAuthenticatedUserId$),
        G = (0, s.jE)(),
        { auth: K } = O,
        [H, J] = (0, b.useState)(!1),
        [W, Z] = (0, b.useState)(null),
        [X, ee] = (0, b.useState)(!1),
        et = (0, b.useRef)(null)
      U[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Map()), (U[0] = t)) : (t = U[0])
      let ea = (0, b.useRef)(t),
        ei = (0, b.useRef)(!0),
        es = (0, b.useRef)(!1)
      ;(U[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => (
            (ei.current = !0),
            () => {
              ;((ei.current = !1), et.current?.abort())
            }
          )),
          (l = []),
          (U[1] = n),
          (U[2] = l))
        : ((n = U[1]), (l = U[2])),
        (0, b.useEffect)(n, l),
        U[3] !== V || U[4] !== F || U[5] !== Q
          ? ((o = () => ei.current && (0, _.MI)(F, { accountId: V, userId: Q })),
            (U[3] = V),
            (U[4] = F),
            (U[5] = Q),
            (U[6] = o))
          : (o = U[6]))
      let er = o
      ;(U[7] !== V || U[8] !== O || U[9] !== Q
        ? ((d = ["messaging-connection-services", V, Q, O]), (U[7] = V), (U[8] = O), (U[9] = Q), (U[10] = d))
        : (d = U[10]),
        U[11] !== V || U[12] !== O.connectorIds || U[13] !== O.pluginId || U[14] !== er || U[15] !== G
          ? ((c = () =>
              Promise.all(
                O.connectorIds.map(async (e) => {
                  let [t, n] = await Promise.all([
                    G.fetchQuery({ ...(0, e_.rJ)(e), staleTime: 0 }),
                    null == O.pluginId ? null : G.fetchQuery({ ...(0, eT.cO)(e, V), staleTime: 0 }),
                  ])
                  if (
                    !er() ||
                    !t.name.trim() ||
                    "DISABLED_BY_ADMIN" === t.status ||
                    (0, eA.$)(t.id) !== (0, eA.$)(e) ||
                    (null != O.pluginId && n?.plugin_id !== O.pluginId)
                  )
                    throw Error("Requested services do not match their catalog entries")
                  return t
                }),
              )),
            (U[11] = V),
            (U[12] = O.connectorIds),
            (U[13] = O.pluginId),
            (U[14] = er),
            (U[15] = G),
            (U[16] = c))
          : (c = U[16]),
        U[17] !== d || U[18] !== c
          ? ((u = { queryKey: d, queryFn: c, staleTime: 0, retry: !1 }), (U[17] = d), (U[18] = c), (U[19] = u))
          : (u = U[19]))
      let { data: el, isError: eo, refetch: ed } = (0, r.I)(u)
      U[20] !== V || U[21] !== O.connectorIds || U[22] !== er || U[23] !== G || U[24] !== Q
        ? ((m = async (e) => {
            let t = void 0 !== e && e,
              n = await G.fetchQuery({ ...(0, ek.dZ)({ accountId: V, userId: Q }), staleTime: 0 })
            if (!er()) throw Error("Messaging account changed")
            for (let [e, a] of ea.current)
              if (!n.some((t) => t.id === a && (0, eA.r)(t, e))) {
                if (t) {
                  ea.current.delete(e)
                  continue
                }
                throw Error("A consented connection could not be verified")
              }
            for (let e of eP) {
              if (!e.every((e) => O.connectorIds.some((t) => (0, eA.$)(t) === e))) continue
              let t = n.filter((e) => {
                let t = ea.current.get((0, eA.$)(e.connector_id))
                return null == t || t === e.id
              })
              if (
                e.every((e) => n.some((t) => (0, eA.r)(t, e))) &&
                !(function (e, t) {
                  let n = t.map((t) =>
                    e
                      .filter((e) => (0, eA.r)(e, t))
                      .map((e) => e.owner_profile?.email?.trim().toLowerCase())
                      .filter((e) => !!e),
                  )
                  return n.length > 0 && n[0].some((e) => n.every((t) => t.includes(e)))
                })(t, e)
              )
                throw Error("Email and calendar must use the same account")
            }
            return n
          }),
          (U[20] = V),
          (U[21] = O.connectorIds),
          (U[22] = er),
          (U[23] = G),
          (U[24] = Q),
          (U[25] = m))
        : (m = U[25])
      let ec = m
      U[26] !== O.pluginId || U[27] !== F
        ? ((p = async () =>
            null == O.pluginId ||
            (
              await (0, eN.yf)(F, {
                productContext: "CODEX" === (0, e_.MR)() ? "codex" : "chatgpt",
                surface: "connector_setup",
              })
            ).some((e) => e.plugin.remotePluginId === O.pluginId && e.plugin.installed && e.plugin.enabled)),
          (U[26] = O.pluginId),
          (U[27] = F),
          (U[28] = p))
        : (p = U[28])
      let eu = p
      U[29] !== Y || U[30] !== O.connectorIds || U[31] !== er || U[32] !== eu || U[33] !== B || U[34] !== ec
        ? ((w = async () => {
            if (!er() || !(await Y())) return
            let e = await ec()
            if (!O.connectorIds.every((t) => e.some((e) => (0, eA.r)(e, t))))
              throw Error("Requested connections are not ready")
            if (!(await eu())) throw Error("Requested plugin is not installed and enabled")
            er() && (await B((0, h.Se)("accept")))
          }),
          (U[29] = Y),
          (U[30] = O.connectorIds),
          (U[31] = er),
          (U[32] = eu),
          (U[33] = B),
          (U[34] = ec),
          (U[35] = w))
        : (w = U[35])
      let em = w
      U[36] !== V ||
      U[37] !== K ||
      U[38] !== Y ||
      U[39] !== O ||
      U[40] !== $ ||
      U[41] !== em ||
      U[42] !== er ||
      U[43] !== eu ||
      U[44] !== ec ||
      U[45] !== ed ||
      U[46] !== F ||
      U[47] !== Q
        ? ((x = async () => {
            if ($ || es.current || !er()) return
            let e = 1 === O.connectorIds.length ? (0, ej.pU)("popup") : void 0
            ;((es.current = !0),
              J(!0),
              Z(null),
              await (async () => {
                if (!(await Y())) return
                let { data: t } = await ed({ throwOnError: !0 })
                if (null == t || !er()) return
                let n = await ec(null != K)
                for (let a of (ee(null == K), t)) {
                  let t = (function ({ connection: e, connectorId: t, links: n, verified: a, userId: i }) {
                    let { auth: s } = e
                    if (null == s ? n.some((e) => (0, eA.r)(e, t)) : a) return null
                    let r = (0, eR.Tm)(n, t),
                      l = s ?? { reauthLinkId: r.find((e) => "REAUTH_REQUIRED" === e.auth_status)?.id }
                    if (s?.reauthLinkId != null) {
                      let e = r.find((e) => e.id === s.reauthLinkId)
                      if (null == e) throw Error("Requested connection is unavailable")
                      if ("API_KEY" === e.auth_type && null == (0, e_.H9)(e)) return "manageKey"
                    }
                    return {
                      direct:
                        1 === e.connectorIds.length &&
                        (0 === r.length || (null != l.reauthLinkId && null != i && (0, eR.Fe)(r, l.reauthLinkId, i))),
                      payload: l,
                    }
                  })({
                    connection: O,
                    connectorId: a.id,
                    links: n,
                    verified: ea.current.has((0, eA.$)(a.id)),
                    userId: Q,
                  })
                  if (null == t) continue
                  if ("manageKey" === t) return void Z(t)
                  if (!er() || !(await Y())) return
                  let { direct: i, payload: s } = t
                  i || e?.close()
                  let r = new AbortController()
                  et.current = r
                  let l = await (0, eI.requestMcpConnectSheet)(F, {
                    connectorId: a.id,
                    hostId: f.iwv,
                    oauthReferrer: "conversation_auth",
                    startOAuthDirectly: i && { popup: e },
                    oauthPresentation: i || null != K ? "popup" : void 0,
                    payload: s,
                    signal: r.signal,
                    beforeConnect: Y,
                  })
                  if (!l.didConnect || !er()) return
                  if (null == l.linkId || (K?.reauthLinkId != null && l.linkId !== K.reauthLinkId))
                    throw Error("Could not confirm the requested connection")
                  ;(ee(!0), ea.current.set((0, eA.$)(a.id), l.linkId), (n = await ec()))
                }
                if (null == O.pluginId || (await eu())) await em()
                else {
                  if (!er() || !(await Y())) return
                  let e = [f.iwv, "local"].find(eN.hE)
                  if (null == e) throw Error("Hosted plugin installation is unavailable")
                  if (
                    !(0, eS.installPlugin)(
                      F,
                      { displayName: t[0].name, remotePluginId: O.pluginId, remoteMarketplaceName: f.xiH },
                      {
                        hostId: e,
                        hostedAccountId: V ?? void 0,
                        origin: "in_conversation_elicitation",
                        elicitationOwnsConnectorRefresh: !0,
                        onSuccess: () =>
                          em().catch(() => {
                            er() && Z("verification")
                          }),
                      },
                    )
                  )
                    throw Error("Another plugin installation is already open")
                }
              })()
                .catch(() => {
                  er() && Z("verification")
                })
                .finally(() => {
                  ;(e?.close(), (es.current = !1), er() && J(!1))
                }))
          }),
          (U[36] = V),
          (U[37] = K),
          (U[38] = Y),
          (U[39] = O),
          (U[40] = $),
          (U[41] = em),
          (U[42] = er),
          (U[43] = eu),
          (U[44] = ec),
          (U[45] = ed),
          (U[46] = F),
          (U[47] = Q),
          (U[48] = x))
        : (x = U[48])
      let ep = x
      if (null == el) {
        let e, t
        U[49] !== eo || U[50] !== ed
          ? ((e = eo
              ? (0, a.jsx)(eC.g, {
                  color: "secondary",
                  allowShrink: !0,
                  onClick: () => void ed(),
                  children: (0, a.jsx)("span", {
                    className: "min-w-0 break-words whitespace-normal",
                    children: (0, a.jsx)(v.A, {
                      id: "restricted.aeon.messaging.elicitation.retryServices",
                      defaultMessage: "Retry loading services",
                    }),
                  }),
                })
              : (0, a.jsx)(q.y, {})),
            (U[49] = eo),
            (U[50] = ed),
            (U[51] = e))
          : (e = U[51])
        let n = e
        return (
          U[52] !== eo || U[53] !== n
            ? ((t = !eo && (0, eq.NN)() ? (0, a.jsx)(eM.yl, { variant: "transcript-chip", children: n }) : n),
              (U[52] = eo),
              (U[53] = n),
              (U[54] = t))
            : (t = U[54]),
          t
        )
      }
      U[55] !== K || U[56] !== X
        ? ((y = (function (e, t) {
            if (t)
              return {
                description: (0, a.jsx)(v.A, {
                  id: "orbit.messaging.connection.status.finish",
                  defaultMessage: "Finish connecting to continue",
                }),
                action: (0, a.jsx)(v.A, {
                  id: "restricted.aeon.messaging.elicitation.continueConnect",
                  defaultMessage: "Continue",
                }),
              }
            switch (e?.authReason) {
              case "oauth_upgrade_required":
                return {
                  description: (0, a.jsx)(v.A, {
                    id: "orbit.messaging.connection.status.upgrade",
                    defaultMessage: "Additional permissions needed",
                  }),
                  action: (0, a.jsx)(v.A, {
                    id: "orbit.messaging.connection.action.upgrade",
                    defaultMessage: "Update access",
                  }),
                }
              case "reauthentication_required":
                return {
                  description: (0, a.jsx)(v.A, {
                    id: "orbit.messaging.connection.status.reconnect",
                    defaultMessage: "Reconnect to continue",
                  }),
                  action: (0, a.jsx)(v.A, {
                    id: "orbit.messaging.connection.action.reconnect",
                    defaultMessage: "Reconnect",
                  }),
                }
              case void 0:
              case "missing_link":
                return {
                  description: (0, a.jsx)(v.A, {
                    id: "orbit.messaging.connection.status.notConnected",
                    defaultMessage: "Not connected",
                  }),
                  action: (0, a.jsx)(v.A, {
                    id: "restricted.aeon.messaging.elicitation.connect",
                    defaultMessage: "Connect",
                  }),
                }
            }
          })(K, X)),
          (U[55] = K),
          (U[56] = X),
          (U[57] = y))
        : (y = U[57])
      let eg = y
      U[58] === Symbol.for("react.memo_cache_sentinel") ? ((j = (0, a.jsx)("span", {})), (U[58] = j)) : (j = U[58])
      let ef = el[0].logo_url ?? el[0].logo_url_dark
      ;(U[59] !== el[0].id || U[60] !== el[0].name || U[61] !== ef
        ? ((I = (0, a.jsx)(en.R, {
            fallback: j,
            alt: el[0].name,
            className: "size-4 object-contain",
            knownAppId: el[0].id,
            logoUrl: ef,
          })),
          (U[59] = el[0].id),
          (U[60] = el[0].name),
          (U[61] = ef),
          (U[62] = I))
        : (I = U[62]),
        U[63] !== el ? ((A = el.map(eO).join(", ")), (U[63] = el), (U[64] = A)) : (A = U[64]),
        U[65] !== eg.description || U[66] !== I || U[67] !== A
          ? ((k = (0, a.jsx)(z.Uu, { icon: I, title: A, description: eg.description })),
            (U[65] = eg.description),
            (U[66] = I),
            (U[67] = A),
            (U[68] = k))
          : (k = U[68]))
      let eh = $ || H
      ;(U[69] !== ep ? ((M = () => void ep()), (U[69] = ep), (U[70] = M)) : (M = U[70]),
        U[71] !== eg.action
          ? ((C = (0, a.jsx)("span", { className: "min-w-0 break-words whitespace-normal", children: eg.action })),
            (U[71] = eg.action),
            (U[72] = C))
          : (C = U[72]),
        U[73] !== H || U[74] !== eh || U[75] !== M || U[76] !== C
          ? ((S = (0, a.jsx)(z.TY, { disabled: eh, loading: H, onClick: M, children: C })),
            (U[73] = H),
            (U[74] = eh),
            (U[75] = M),
            (U[76] = C),
            (U[77] = S))
          : (S = U[77]))
      let ew = $ || H
      return (
        U[78] !== $ || U[79] !== B
          ? ((R = () => {
              $ || B((0, h.Se)("decline"))
            }),
            (U[78] = $),
            (U[79] = B),
            (U[80] = R))
          : (R = U[80]),
        U[81] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, a.jsx)(v.A, { id: "orbit.messaging.connection.action.decline", defaultMessage: "Not now" })),
            (U[81] = T))
          : (T = U[81]),
        U[82] !== ew || U[83] !== R
          ? ((N = (0, a.jsx)(z.TY, { disabled: ew, onClick: R, children: T })), (U[82] = ew), (U[83] = R), (U[84] = N))
          : (N = U[84]),
        U[85] !== W
          ? ((D =
              "manageKey" === W
                ? (0, a.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, a.jsx)(v.A, {
                      id: "orbit.messaging.connection.manageApiKey",
                      defaultMessage: "Update your API key in Connections, then ask your dot to try again.",
                    }),
                  })
                : null),
            (U[85] = W),
            (U[86] = D))
          : (D = U[86]),
        U[87] !== W
          ? ((E =
              "verification" === W
                ? (0, a.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, a.jsx)(v.A, {
                      id: "restricted.aeon.messaging.elicitation.connectionFailed",
                      defaultMessage:
                        "Couldn\u2019t verify all requested connections. Finish connecting the services, then continue",
                    }),
                  })
                : null),
            (U[87] = W),
            (U[88] = E))
          : (E = U[88]),
        U[89] !== k || U[90] !== S || U[91] !== N || U[92] !== D || U[93] !== E
          ? ((P = (0, a.jsxs)(z.R9, { compact: !0, children: [k, S, N, D, E] })),
            (U[89] = k),
            (U[90] = S),
            (U[91] = N),
            (U[92] = D),
            (U[93] = E),
            (U[94] = P))
          : (P = U[94]),
        P
      )
    }
    function eO(e) {
      return e.name
    }
    var e$ = (e) =>
      (0, a.jsxs)("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, a.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M9.93164 1.71875C12.8109 1.71875 14.8478 3.8104 14.9276 6.80664C16.4338 7.13884 17.4316 8.38385 17.4316 10.0521V15.0627C17.4316 17.0209 16.0566 18.396 14.0983 18.396H5.76497C3.80668 18.396 2.43169 17.0209 2.43164 15.0627V10.0521C2.43166 8.38413 3.42909 7.1391 4.9349 6.80664C5.01464 3.81039 7.05241 1.71875 9.93164 1.71875ZM9.93164 3.38542C8.05806 3.38542 6.7197 4.74898 6.60726 6.71875H13.256C13.1436 4.74898 11.8052 3.38542 9.93164 3.38542Z",
            fill: "#8B72E5",
          }),
          (0, a.jsx)("path", {
            d: "M9.94206 10.0521C10.8586 10.0522 11.6087 10.8022 11.6087 11.7187C11.6087 12.3366 11.2677 12.8787 10.7648 13.1665V14.2187C10.7648 14.677 10.3898 15.052 9.93148 15.0521C9.47314 15.0521 9.09814 14.6771 9.09814 14.2187V13.1543C8.6067 12.8636 8.27539 12.3281 8.27539 11.7187C8.27542 10.8021 9.02541 10.0521 9.94206 10.0521Z",
            fill: "#CCCBFF",
          }),
        ],
      })
    function eY(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c,
        u,
        m,
        p,
        g,
        f,
        h,
        w,
        x,
        y,
        _,
        j,
        I,
        k = (0, i.c)(50),
        { origin: M, allowAlways: q, disabled: C, isSubmitting: S, succeeded: R, closed: T, onConfirm: N } = e,
        D = void 0 !== q && q,
        [E, P] = (0, b.useState)(!1),
        U = (0, b.useId)(),
        O = C || S || R || T
      ;(k[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, a.jsx)(e$, { "aria-hidden": "true" })), (k[0] = t))
        : (t = k[0]),
        k[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(v.A, {
              id: "aeon.messaging.browserEmailOtp.open",
              defaultMessage: "Use verification code from email",
            })),
            (k[1] = n))
          : (n = k[1]),
        k[2] !== U ? ((s = (0, a.jsx)("span", { id: U, children: n })), (k[2] = U), (k[3] = s)) : (s = k[3]),
        k[4] !== M || k[5] !== R
          ? ((r = R
              ? (0, a.jsxs)("span", {
                  className: "flex items-center gap-1 text-success",
                  role: "status",
                  children: [
                    (0, a.jsx)(v.A, {
                      id: "aeon.messaging.browserEmailOtp.approved",
                      defaultMessage: "Autofill approved",
                    }),
                    (0, a.jsx)(W.ALZ, {}),
                  ],
                })
              : new URL(M).host),
            (k[4] = M),
            (k[5] = R),
            (k[6] = r))
          : (r = k[6]),
        k[7] !== s || k[8] !== r
          ? ((l = (0, a.jsx)(z.Uu, { icon: t, title: s, description: r })), (k[7] = s), (k[8] = r), (k[9] = l))
          : (l = k[9]))
      let $ = E && !T && !R
      return (
        k[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = { "aria-describedby": void 0 }), (k[10] = o))
          : (o = k[10]),
        k[11] !== O || k[12] !== S || k[13] !== R || k[14] !== U
          ? ((d =
              !R &&
              (0, a.jsx)(z.TY, {
                type: "button",
                "aria-describedby": U,
                disabled: O,
                disabledAppearance: S ? "unchanged" : "dimmed",
                loading: S,
                children: (0, a.jsx)(v.A, { id: "aeon.messaging.browserEmailOtp.review", defaultMessage: "Review" }),
              })),
            (k[11] = O),
            (k[12] = S),
            (k[13] = R),
            (k[14] = U),
            (k[15] = d))
          : (d = k[15]),
        k[16] !== O || k[17] !== N
          ? ((c = (e) => {
              ;(e.preventDefault(), O || (N(), P(!1)))
            }),
            (k[16] = O),
            (k[17] = N),
            (k[18] = c))
          : (c = k[18]),
        k[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)("span", {
              className: "flex size-12 items-center justify-center rounded-xl border border-subtle bg-surface",
              children: (0, a.jsx)(e$, { "aria-hidden": "true" }),
            })),
            (k[19] = u))
          : (u = k[19]),
        k[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(ei.L3, {
              variant: "confirmation",
              children: (0, a.jsx)(v.A, {
                id: "aeon.messaging.browserEmailOtp.title",
                defaultMessage: "Use the code from your email?",
              }),
            })),
            (k[20] = m))
          : (m = k[20]),
        k[21] !== M ? ((p = new URL(M)), (k[21] = M), (k[22] = p)) : (p = k[22]),
        k[23] !== p.host
          ? ((g = (0, a.jsxs)("div", {
              className: "flex flex-col items-center gap-3 text-center",
              children: [
                u,
                m,
                (0, a.jsx)("p", {
                  className: "text-secondary",
                  children: (0, a.jsx)(v.A, {
                    id: "aeon.messaging.browserEmailOtp.description",
                    defaultMessage:
                      "Use the verification code sent to your connected email to sign in to {site}. ChatGPT cannot see the code.",
                    values: { site: p.host },
                  }),
                }),
              ],
            })),
            (k[23] = p.host),
            (k[24] = g))
          : (g = k[24]),
        k[25] !== D
          ? ((f = D
              ? (0, a.jsx)(v.A, { id: "aeon.messaging.browserEmailOtp.allowOnce", defaultMessage: "Allow once" })
              : (0, a.jsx)(v.A, { id: "aeon.messaging.browserEmailOtp.allow", defaultMessage: "Allow" })),
            (k[25] = D),
            (k[26] = f))
          : (f = k[26]),
        k[27] !== O || k[28] !== f
          ? ((h = (0, a.jsx)(es.Es, {
              children: (0, a.jsx)(A.$, {
                color: "primary",
                size: "modalPrimary",
                radius: "full",
                type: "submit",
                disabled: O,
                children: f,
              }),
            })),
            (k[27] = O),
            (k[28] = f),
            (k[29] = h))
          : (h = k[29]),
        k[30] !== D || k[31] !== O || k[32] !== N
          ? ((w =
              D &&
              (0, a.jsx)(es.Es, {
                children: (0, a.jsx)(A.$, {
                  color: "secondary",
                  size: "modalPrimary",
                  radius: "full",
                  type: "button",
                  disabled: O,
                  onClick: () => {
                    ;(N("always"), P(!1))
                  },
                  children: (0, a.jsx)(v.A, {
                    id: "aeon.messaging.browserEmailOtp.allowAlways",
                    defaultMessage: "Always allow for any website",
                  }),
                }),
              })),
            (k[30] = D),
            (k[31] = O),
            (k[32] = N),
            (k[33] = w))
          : (w = k[33]),
        k[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)(es.Es, {
              children: (0, a.jsx)(A.$, {
                color: "secondary",
                size: "modalPrimary",
                radius: "full",
                type: "button",
                onClick: () => P(!1),
                children: (0, a.jsx)(v.A, { id: "aeon.messaging.browserEmailOtp.cancel", defaultMessage: "Cancel" }),
              }),
            })),
            (k[34] = x))
          : (x = k[34]),
        k[35] !== h || k[36] !== w
          ? ((y = (0, a.jsxs)("div", { className: "flex flex-col gap-2", children: [h, w, x] })),
            (k[35] = h),
            (k[36] = w),
            (k[37] = y))
          : (y = k[37]),
        k[38] !== c || k[39] !== g || k[40] !== y
          ? ((_ = (0, a.jsxs)(es.R4, {
              as: "form",
              size: "viewport",
              variant: "confirmation",
              className: "select-none",
              onSubmit: c,
              children: [g, y],
            })),
            (k[38] = c),
            (k[39] = g),
            (k[40] = y),
            (k[41] = _))
          : (_ = k[41]),
        k[42] !== _ || k[43] !== $ || k[44] !== d
          ? ((j = (0, a.jsx)(ei.lG, {
              open: $,
              onOpenChange: P,
              size: "beacon",
              variant: "confirmation",
              closeButtonSize: "compact",
              contentProps: o,
              triggerContent: d,
              children: _,
            })),
            (k[42] = _),
            (k[43] = $),
            (k[44] = d),
            (k[45] = j))
          : (j = k[45]),
        k[46] !== j || k[47] !== l || k[48] !== U
          ? ((I = (0, a.jsxs)(z.R9, { role: "group", "aria-labelledby": U, children: [l, j] })),
            (k[46] = j),
            (k[47] = l),
            (k[48] = U),
            (k[49] = I))
          : (I = k[49]),
        I
      )
    }
    var eL = n("UHUF"),
      eB = n("GRFN"),
      eF = n("BY3t"),
      ez = n("QcTX")
    function eV(e) {
      let t,
        n = (0, i.c)(2)
      return (n[0] !== e ? ((t = (0, a.jsx)(ez.O, { ...e, components: eG })), (n[0] = e), (n[1] = t)) : (t = n[1]), t)
    }
    function eQ(e) {
      let t,
        n,
        s,
        r,
        l = (0, i.c)(8)
      return (
        l[0] !== e ? (({ surfaceRef: n, ...t } = e), (l[0] = e), (l[1] = t), (l[2] = n)) : ((t = l[1]), (n = l[2])),
        l[3] !== t ? ((s = (0, a.jsx)(z.TY, { ...t })), (l[3] = t), (l[4] = s)) : (s = l[4]),
        l[5] !== n || l[6] !== s
          ? ((r = (0, a.jsx)(z.R9, { ref: n, children: s })), (l[5] = n), (l[6] = s), (l[7] = r))
          : (r = l[7]),
        r
      )
    }
    let eG = {
      InputFrame: z.UX,
      Card: function (e) {
        let t,
          n,
          s,
          r,
          l = (0, i.c)(8)
        if (l[0] !== e) {
          let { className: a, variant: i, ...s } = e
          ;((t = a), (n = s), (l[0] = e), (l[1] = t), (l[2] = n))
        } else ((t = l[1]), (n = l[2]))
        return (
          l[3] !== t ? ((s = (0, o.A)("w-full max-w-lg", t)), (l[3] = t), (l[4] = s)) : (s = l[4]),
          l[5] !== n || l[6] !== s
            ? ((r = (0, a.jsx)(z.R9, { ...n, className: s })), (l[5] = n), (l[6] = s), (l[7] = r))
            : (r = l[7]),
          r
        )
      },
      Actions: function (e) {
        let t,
          n = (0, i.c)(2)
        return (
          n[0] !== e
            ? ((t = (0, a.jsx)(eF.l, { ...e, ButtonComponent: z.TY, stacked: !0 })), (n[0] = e), (n[1] = t))
            : (t = n[1]),
          t
        )
      },
      ConfirmationActions: function (e) {
        let t,
          n = (0, i.c)(2)
        return (
          n[0] !== e
            ? ((t = (0, a.jsx)(eB.B, { ...e, ButtonComponent: z.TY, stacked: !0 })), (n[0] = e), (n[1] = t))
            : (t = n[1]),
          t
        )
      },
      ConfirmationCard: function (e) {
        let t,
          n = (0, i.c)(2)
        return (
          n[0] !== e ? ((t = (0, a.jsx)(D.C, { ...e, TriggerComponent: eQ })), (n[0] = e), (n[1] = t)) : (t = n[1]),
          t
        )
      },
    }
    var eK = n("ITxD"),
      eH = n("IdsJ"),
      eJ = n("g8Tk")
    function eW(e) {
      let t,
        n,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        p,
        f = (0, i.c)(24),
        { message: w, disabled: x, isCurrent: y, onReply: _ } = e,
        j = (0, g.gh)(L.u),
        { enabled: I } = (0, g.Ul)(eK.d),
        A = (0, b.useRef)(null)
      ;(f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            let e = () => {
              "hidden" === document.visibilityState && A.current?.abort()
            }
            return (
              document.addEventListener("visibilitychange", e),
              () => {
                ;(A.current?.abort(), document.removeEventListener("visibilitychange", e))
              }
            )
          }),
          (f[0] = t))
        : (t = f[0]),
        f[1] !== I ? ((n = [I]), (f[1] = I), (f[2] = n)) : (n = f[2]),
        (0, b.useEffect)(t, n),
        f[3] !== y || f[4] !== _ || f[5] !== j
          ? ((s = {
              mutationFn: async () => {
                let e = new AbortController(),
                  t = (0, eH.ff)()
                A.current = e
                let n = () =>
                  !e.signal.aborted &&
                  (0, eH.ff)() === t &&
                  y() &&
                  "hidden" !== document.visibilityState &&
                  j.get(eK.d).enabled
                if (!(await (0, eJ.U)(n))) {
                  if (!e.signal.aborted) throw Error("Device location unavailable")
                  return
                }
                let a = (0, eH.Tj)()
                null != a && n() && (await _((0, h.Se)("accept"), { location: a, signal: e.signal, isCurrent: n }))
              },
              retry: !1,
            }),
            (f[3] = y),
            (f[4] = _),
            (f[5] = j),
            (f[6] = s))
          : (s = f[6]))
      let { mutate: k, isPending: M, isError: q } = (0, l.n)(s)
      f[7] !== I || f[8] !== q
        ? ((r =
            (q || !I) &&
            (0, a.jsx)(v.A, {
              id: "restricted.aeon.messaging.location.failed",
              defaultMessage: "Couldn\u2019t get your location. Check your settings or try again",
            })),
          (f[7] = I),
          (f[8] = q),
          (f[9] = r))
        : (r = f[9])
      let C = x || !I || M
      return (
        f[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(v.A, {
              id: "restricted.aeon.messaging.location.share",
              defaultMessage: "Share location",
            })),
            (d = (0, a.jsx)(v.A, { id: "restricted.aeon.messaging.location.cancel", defaultMessage: "Not now" })),
            (f[10] = o),
            (f[11] = d))
          : ((o = f[10]), (d = f[11])),
        f[12] !== k ? ((c = () => k()), (f[12] = k), (f[13] = c)) : (c = f[13]),
        f[14] !== _
          ? ((u = () => {
              ;(A.current?.abort(), _((0, h.Se)("cancel")))
            }),
            (f[14] = _),
            (f[15] = u))
          : (u = f[15]),
        f[16] !== C || f[17] !== c || f[18] !== u
          ? ((m = { disableHotkeys: !0, approveDisabled: C, approveLabel: o, denyLabel: d, onApprove: c, onDeny: u }),
            (f[16] = C),
            (f[17] = c),
            (f[18] = u),
            (f[19] = m))
          : (m = f[19]),
        f[20] !== w || f[21] !== m || f[22] !== r
          ? ((p = (0, a.jsx)(z.R9, {
              "data-codex-approval-surface": !0,
              children: (0, a.jsx)(X, { headerContent: null, title: w, subtitle: r, actions: m }),
            })),
            (f[20] = w),
            (f[21] = m),
            (f[22] = r),
            (f[23] = p))
          : (p = f[23]),
        p
      )
    }
    var eZ = n("ZHHN")
    function eX(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d = (0, i.c)(25),
        {
          ref: c,
          impressionId: u,
          icon: m,
          title: p,
          description: g,
          secondaryActionLabel: f,
          primaryActionLabel: h,
          isPrimaryActionLoading: w,
          isSecondaryActionLoading: b,
          onDecline: x,
          onPrimaryActionClick: y,
          onSubmit: _,
        } = e,
        j = void 0 !== b && b,
        I = w || j
      return (
        d[0] !== _
          ? ((t = (e) => {
              ;(e.preventDefault(), _())
            }),
            (d[0] = _),
            (d[1] = t))
          : (t = d[1]),
        d[2] !== g || d[3] !== m || d[4] !== p
          ? ((n = (0, a.jsx)(z.Uu, { icon: m, title: p, description: g })),
            (d[2] = g),
            (d[3] = m),
            (d[4] = p),
            (d[5] = n))
          : (n = d[5]),
        d[6] !== I || d[7] !== w || d[8] !== y || d[9] !== h
          ? ((s = (0, a.jsx)(z.TY, { type: "submit", disabled: I, loading: w, onClick: y, children: h })),
            (d[6] = I),
            (d[7] = w),
            (d[8] = y),
            (d[9] = h),
            (d[10] = s))
          : (s = d[10]),
        d[11] !== f
          ? ((r = f ?? (0, a.jsx)(v.A, { id: "composer.toolSuggestion.notNow", defaultMessage: "Not now" })),
            (d[11] = f),
            (d[12] = r))
          : (r = d[12]),
        d[13] !== I || d[14] !== j || d[15] !== x || d[16] !== r
          ? ((l = (0, a.jsx)(z.TY, { type: "button", disabled: I, loading: j, onClick: x, children: r })),
            (d[13] = I),
            (d[14] = j),
            (d[15] = x),
            (d[16] = r),
            (d[17] = l))
          : (l = d[17]),
        d[18] !== u || d[19] !== c || d[20] !== t || d[21] !== n || d[22] !== s || d[23] !== l
          ? ((o = (0, a.jsx)(z.R9, {
              children: (0, a.jsxs)("form", {
                ref: c,
                className: "flex min-w-0 flex-col gap-2",
                "data-plugin-impression-id": u,
                onSubmit: t,
                children: [n, s, l],
              }),
            })),
            (d[18] = u),
            (d[19] = c),
            (d[20] = t),
            (d[21] = n),
            (d[22] = s),
            (d[23] = l),
            (d[24] = o))
          : (o = d[24]),
        o
      )
    }
    var e0 = n("nHWN"),
      e1 = n("YQvr"),
      e2 = n("SOIp"),
      e3 = n("jTFC"),
      e4 = n("TYK1")
    function e5(e) {
      let t,
        n,
        s,
        r = (0, i.c)(7),
        { dotId: l } = e,
        { data: o, isError: d } = (0, g._U)(e4.jC, l)
      return d || o?.id !== l || !o.display_name?.trim()
        ? null
        : (r[0] !== o
            ? ((t = (0, a.jsx)("span", {
                "aria-hidden": "true",
                className: "flex size-8 shrink-0",
                children: (0, a.jsx)(e3.QR, { className: "size-8", profile: o }),
              })),
              (r[0] = o),
              (r[1] = t))
            : (t = r[1]),
          r[2] !== o.display_name
            ? ((n = (0, a.jsx)("span", {
                className: "min-w-0 wrap-anywhere",
                children: (0, a.jsx)(v.A, {
                  id: "restricted.aeon.messaging.elicitation.requestingDot",
                  defaultMessage: "Requested by {name}",
                  values: { name: o.display_name },
                }),
              })),
              (r[2] = o.display_name),
              (r[3] = n))
            : (n = r[3]),
          r[4] !== t || r[5] !== n
            ? ((s = (0, a.jsxs)("div", {
                className: "flex min-w-0 items-center gap-2 text-sm text-secondary",
                children: [t, n],
              })),
              (r[4] = t),
              (r[5] = n),
              (r[6] = s))
            : (s = r[6]),
          s)
    }
    function e6(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c,
        u,
        m,
        p,
        g,
        h = (0, i.c)(69),
        {
          actions: w,
          prompt: b,
          connectorApproval: y,
          workspacePermission: _,
          continueChoice: j,
          requestingDotId: I,
          standaloneReview: A,
          ended: k,
          showAlways: M,
          elicitation: q,
          selection: C,
          disabled: S,
          pendingAction: R,
          showDetails: T,
          conversationId: N,
          requestId: D,
          onReply: E,
        } = e,
        P = void 0 !== A && A,
        U = void 0 !== k && k,
        O = (0, x.A)()
      if (h[0] !== w || h[1] !== j || h[2] !== O || h[3] !== M) {
        let e = e0.UB.safeParse(w)
        t = []
        let a = []
        for (let n of e.data ?? []) {
          let e, i
          if ("allow" === n.type && null != n.allow) e = { type: "allow", target_message_id: n.allow.target_message_id }
          else if ("always_allow" === n.type && null != n.always_allow)
            ((e = { type: "always_allow", ...n.always_allow }),
              (i = O.formatMessage({ id: "approvalRequestCard.alwaysAllow", defaultMessage: "Always allow" })))
          else {
            if ("deny" !== n.type || null == n.deny) continue
            ;((e = { type: "deny", target_message_id: n.deny.target_message_id }),
              (i = O.formatMessage({ id: "approvalRequestCard.deny", defaultMessage: "Deny" })))
          }
          for (let s of ((M || "always_allow" !== e.type) &&
            ("deny" === e.type ? a : t).push({
              action: e,
              label: i,
              confirmTitle: n.confirm_title,
              confirmDescription: n.confirm_description,
            }),
          n.split_action_options ?? [])) {
            let { type: e } = s.action
            ;("allow" === e || "deny" === e || ("always_allow" === e && M)) &&
              ("deny" === e ? a : t).push({ action: { ...s.action, type: e }, label: s.label })
          }
        }
        if (null != j && (t.length > 0 || j.selected)) {
          let e, n
          ;(h[6] !== j.target
            ? ((e = { type: "external_url", target_message_id: j.target }), (h[6] = j.target), (h[7] = e))
            : (e = h[7]),
            h[8] !== j.label || h[9] !== e
              ? ((n = { action: e, label: j.label }), (h[8] = j.label), (h[9] = e), (h[10] = n))
              : (n = h[10]),
            t.push(n))
        }
        ;(t.push(...a), (n = t.find(e8)), (h[0] = w), (h[1] = j), (h[2] = O), (h[3] = M), (h[4] = t), (h[5] = n))
      } else ((t = h[4]), (n = h[5]))
      let $ = n
      h[11] !== t || h[12] !== $ ? ((s = $ ?? t.find(e7)), (h[11] = t), (h[12] = $), (h[13] = s)) : (s = h[13])
      let Y = s
      h[14] !== q || h[15] !== O || h[16] !== Y || h[17] !== $
        ? ((r =
            null == Y
              ? null
              : (function (e, t, n) {
                  let a = (function (e) {
                    if ("browser-use" !== e.connector_id || (null != e.file_transfer && "download" !== e.file_transfer))
                      return null
                    let t = e.tool_params.origin
                    if (null == e.file_transfer || "download_browser_files" !== e.tool_name) {
                      let n = e.tool_params.asset_origins
                      t = Array.isArray(n) && 1 === n.length ? n[0] : null
                    }
                    if ("string" != typeof t || (null != e.origin && e.origin !== t)) return null
                    let n = URL.parse(t)
                    return null != n && (0, f.jzc)(n.protocol) && n.origin === t ? n : null
                  })(e.approval)
                  if (null == a) return null
                  let { message: i } = e,
                    s = i === `I need your permission to download assets used by ${a.host}`,
                    r = "https:" === a.protocol ? a.host : a.origin,
                    l = "download_browser_files" === e.approval.tool_name && i.includes(a.origin)
                  return {
                    question: l
                      ? i.replace(a.origin, r)
                      : n.formatMessage(
                          {
                            id: "orbit.messaging.elicitation.browserDownload.question",
                            defaultMessage:
                              "{source, select, page {Can I download files used by {site}?} other {Can I download files from {site}?}}",
                          },
                          { site: r, source: s ? "page" : "other" },
                        ),
                    sessionLabel: t
                      ? n.formatMessage({
                          id: "orbit.messaging.elicitation.browserDownload.allowSession",
                          defaultMessage: "Allow for this session",
                        })
                      : void 0,
                    showOriginalQuestion:
                      !s && !l && i !== `I need your permission to download an asset from ${a.host}`,
                    hasAdditionalDetails:
                      null != e.subtitle ||
                      null != e.approvalPresentation ||
                      Object.keys(e.approval.tool_params).some((e) => "origin" !== e && "asset_origins" !== e) ||
                      e.toolParamsDisplay?.some(({ name: e, value: t }) => "asset_origins" !== e || t !== a.origin) ===
                        !0,
                  }
                })(q, null != $, O)),
          (h[14] = q),
          (h[15] = O),
          (h[16] = Y),
          (h[17] = $),
          (h[18] = r))
        : (r = h[18])
      let L = r,
        B = ee
      null != I ? (B = tn) : P && (B = tt)
      let F = "action"
      P ? (F = "review") : (null != b || null != L) && (F = "permission")
      let V = t.length > 0,
        Q = (L?.hasAdditionalDetails ?? T) || !V || "high" === q.riskLevel || !0 === q.approveDisabled,
        G = null == L && null != b && y
      ;(h[19] !== L || h[20] !== P
        ? ((l =
            P &&
            null != L &&
            (0, a.jsx)("h2", { className: "text-xl font-semibold wrap-anywhere", children: L.question })),
          (h[19] = L),
          (h[20] = P),
          (h[21] = l))
        : (l = h[21]),
        h[22] !== L?.showOriginalQuestion || h[23] !== q.message || h[24] !== b
          ? ((o =
              L?.showOriginalQuestion === !0 &&
              (b ?? (0, a.jsx)("p", { className: "text-sm whitespace-pre-line text-secondary", children: q.message }))),
            (h[22] = L?.showOriginalQuestion),
            (h[23] = q.message),
            (h[24] = b),
            (h[25] = o))
          : (o = h[25]))
      let K = V ? _ : void 0
      ;(h[26] !== B ||
      h[27] !== N ||
      h[28] !== q ||
      h[29] !== E ||
      h[30] !== D ||
      h[31] !== G ||
      h[32] !== Q ||
      h[33] !== K
        ? ((d = (0, a.jsx)(el, {
            ApprovalCard: B,
            workspacePermission: K,
            showFullCard: Q,
            showDefaultSource: G,
            elicitation: q,
            conversationId: N,
            hostId: f.iwv,
            requestId: D,
            disabled: !0,
            onReply: E,
          })),
          (h[26] = B),
          (h[27] = N),
          (h[28] = q),
          (h[29] = E),
          (h[30] = D),
          (h[31] = G),
          (h[32] = Q),
          (h[33] = K),
          (h[34] = d))
        : (d = h[34]),
        h[35] !== I ? ((c = null != I && (0, a.jsx)(e5, { dotId: I })), (h[35] = I), (h[36] = c)) : (c = h[36]),
        h[37] !== L || h[38] !== U || h[39] !== C || h[40] !== $
          ? ((u =
              null != L &&
              (0, a.jsx)(ec, {
                icon: (0, a.jsx)(e1.A, { "aria-hidden": "true", className: "size-4 shrink-0" }),
                children: (0, a.jsx)(v.A, {
                  id: "orbit.messaging.elicitation.browserDownload.attribution",
                  defaultMessage:
                    "{scope, select, session {Browser requested permission for this session} other {Browser requested permission}}",
                  values: { scope: null == $ || null != C || U ? "other" : "session" },
                }),
              })),
            (h[37] = L),
            (h[38] = U),
            (h[39] = C),
            (h[40] = $),
            (h[41] = u))
          : (u = h[41]))
      let H = !0 === q.approveDisabled,
        J = j?.selected === !0
      ;(h[42] !== t ||
      h[43] !== S ||
      h[44] !== L ||
      h[45] !== U ||
      h[46] !== E ||
      h[47] !== R ||
      h[48] !== Y ||
      h[49] !== C ||
      h[50] !== $ ||
      h[51] !== H ||
      h[52] !== J ||
      h[53] !== F
        ? ((m = (0, a.jsx)(e9, {
            choices: t,
            sessionChoice: $,
            primaryChoice: Y,
            download: L,
            variant: F,
            selection: C,
            disabled: S,
            ended: U,
            approveDisabled: H,
            continued: J,
            pendingAction: R,
            onReply: E,
          })),
          (h[42] = t),
          (h[43] = S),
          (h[44] = L),
          (h[45] = U),
          (h[46] = E),
          (h[47] = R),
          (h[48] = Y),
          (h[49] = C),
          (h[50] = $),
          (h[51] = H),
          (h[52] = J),
          (h[53] = F),
          (h[54] = m))
        : (m = h[54]),
        h[55] !== c || h[56] !== u || h[57] !== m || h[58] !== l || h[59] !== o || h[60] !== d
          ? ((p = (0, a.jsxs)(a.Fragment, { children: [l, o, d, c, u, m] })),
            (h[55] = c),
            (h[56] = u),
            (h[57] = m),
            (h[58] = l),
            (h[59] = o),
            (h[60] = d),
            (h[61] = p))
          : (p = h[61]))
      let W = p
      if (P) {
        let e
        return (
          h[62] !== W
            ? ((e = (0, a.jsx)("section", {
                className:
                  "flex min-w-0 flex-col gap-5 rounded-2xl border border-default bg-surface px-5 py-5 shadow-sm sm:px-6",
                children: W,
              })),
              (h[62] = W),
              (h[63] = e))
            : (e = h[63]),
          e
        )
      }
      let Z = L?.question ?? b,
        X = null != I ? "w-full gap-6" : void 0,
        et = null != I
      return (
        h[64] !== W || h[65] !== Z || h[66] !== X || h[67] !== et
          ? ((g = (0, a.jsx)(z.R9, { prompt: Z, className: X, embedded: et, children: W })),
            (h[64] = W),
            (h[65] = Z),
            (h[66] = X),
            (h[67] = et),
            (h[68] = g))
          : (g = h[68]),
        g
      )
    }
    function e7(e) {
      let { action: t } = e
      return "allow" === t.type
    }
    function e8(e) {
      let { action: t } = e
      return "allow" === t.type && !0 === t.remember_answer
    }
    function e9(e) {
      let t,
        n,
        s = (0, i.c)(38),
        {
          choices: r,
          sessionChoice: l,
          primaryChoice: o,
          download: d,
          variant: c,
          selection: m,
          disabled: p,
          ended: g,
          approveDisabled: f,
          continued: h,
          pendingAction: w,
          onReply: y,
        } = e,
        _ = (0, x.A)(),
        [j, I] = (0, b.useState)(null),
        [k, M] = (0, b.useState)(!1)
      s[0] !== r || s[1] !== l ? ((t = null != l || r.some(te)), (s[0] = r), (s[1] = l), (s[2] = t)) : (t = s[2])
      let q = t
      if (
        s[3] !== f ||
        s[4] !== r ||
        s[5] !== j ||
        s[6] !== h ||
        s[7] !== p ||
        s[8] !== d ||
        s[9] !== g ||
        s[10] !== q ||
        s[11] !== _ ||
        s[12] !== y ||
        s[13] !== k ||
        s[14] !== w ||
        s[15] !== o ||
        s[16] !== m ||
        s[17] !== l ||
        s[18] !== c
      ) {
        let e,
          t,
          i,
          b,
          x,
          C,
          S,
          R = _.formatMessage({ id: "restricted.aeon.messaging.elicitation.allow", defaultMessage: "Allow" }),
          T =
            q || null != d ? _.formatMessage({ id: "approvalRequestCard.allowOnce", defaultMessage: "Allow once" }) : R,
          N = null != d && null == m && !g
        s[20] !== h || s[21] !== m
          ? ((e = (e) => {
              let { action: t } = e
              if ("external_url" === t.type || h) return "external_url" === t.type && h
              let n = (0, eZ.E4)(t)
              return null != m && n.action === m.action && n.persist === (m.persist ?? null)
            }),
            (s[20] = h),
            (s[21] = m),
            (s[22] = e))
          : (e = s[22])
        let D = r.findIndex(e)
        s[23] !== j
          ? ((t = (e) => {
              let { action: t } = e
              return u()(t, j)
            }),
            (s[23] = j),
            (s[24] = t))
          : (t = s[24])
        let E = r.find(t)
        s[25] !== f || s[26] !== p || s[27] !== m
          ? ((i = (e) => p || null != m || (f && "deny" !== e.type)),
            (s[25] = f),
            (s[26] = p),
            (s[27] = m),
            (s[28] = i))
          : (i = s[28])
        let P = i
        s[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = () => {
              ;(M(!1), I(null))
            }),
            (s[29] = b))
          : (b = s[29])
        let U = b
        s[30] !== P || s[31] !== y
          ? ((x = async (e) => {
              P(e.action) || (e.confirmTitle || e.confirmDescription ? I(e.action) : (M(!1), await y(e.action)))
            }),
            (s[30] = P),
            (s[31] = y),
            (s[32] = x))
          : (x = s[32])
        let O = x
        s[33] !== _
          ? ((C = _.formatMessage({
              id: "restricted.aeon.messaging.elicitation.toolApproval.choices",
              defaultMessage: "Action approval",
            })),
            (s[33] = _),
            (s[34] = C))
          : (C = s[34])
        let $ = C,
          Y = (e) =>
            (0, a.jsx)(e2.E, {
              variant: e,
              label: $,
              options: r.map((e) => (e === l && d?.sessionLabel != null ? d.sessionLabel : (e.label ?? T))),
              disabled: p || null != m,
              disabledOptions: r.flatMap((e, t) => {
                let { action: n } = e
                return P(n) ? [t] : []
              }),
              selected: D < 0 ? void 0 : D,
              pending: r.findIndex((e) => {
                let { action: t } = e
                return u()(t, w)
              }),
              onChoose: async (e) => {
                let t = r[e]
                return (null != t && (await O(t)), !1)
              },
            })
        s[35] !== N || s[36] !== p
          ? ((S =
              N &&
              (0, a.jsx)(z.TY, {
                type: "button",
                variant: "permission",
                disabled: p,
                children: (0, a.jsx)(v.A, {
                  id: "orbit.messaging.elicitation.browserDownload.options",
                  defaultMessage: "Options",
                }),
              })),
            (s[35] = N),
            (s[36] = p),
            (s[37] = S))
          : (S = s[37])
        let L = S,
          B =
            L || null != E
              ? (0, a.jsx)(ei.lG, {
                  open: k || null != E,
                  variant: "confirmation",
                  triggerContent: L,
                  onOpenChange: (e) => {
                    e ? M(!0) : U()
                  },
                  children:
                    null == E
                      ? (0, a.jsx)(es.R4, {
                          children: (0, a.jsxs)(es.OO, {
                            children: [
                              (0, a.jsx)(es.c7, {
                                title: (0, a.jsx)(ei.L3, {
                                  children: (0, a.jsx)(v.A, {
                                    id: "orbit.messaging.elicitation.browserDownload.optionsTitle",
                                    defaultMessage: "Download permission options",
                                  }),
                                }),
                              }),
                              null != d && (0, a.jsx)(ei.rr, { children: d.question }),
                              Y("review"),
                            ],
                          }),
                        })
                      : (0, a.jsxs)(es.R4, {
                          as: "form",
                          onSubmit: (e) => {
                            ;(e.preventDefault(), U(), P(E.action) || y(E.action))
                          },
                          children: [
                            (0, a.jsxs)(es.OO, {
                              children: [
                                (0, a.jsx)(es.c7, {
                                  title: (0, a.jsx)(ei.L3, { children: E.confirmTitle ?? E.label ?? T }),
                                }),
                                E.confirmDescription && (0, a.jsx)(ei.rr, { children: E.confirmDescription }),
                              ],
                            }),
                            (0, a.jsxs)(es.Es, {
                              children: [
                                (0, a.jsx)(A.$, {
                                  type: "button",
                                  color: "secondary",
                                  autoFocus: k,
                                  onClick: U,
                                  children: (0, a.jsx)(v.A, { id: "common.cancel", defaultMessage: "Cancel" }),
                                }),
                                (0, a.jsx)(A.$, {
                                  type: "submit",
                                  color: "primary",
                                  disabled: P(E.action),
                                  children: E.label ?? T,
                                }),
                              ],
                            }),
                          ],
                        }),
                })
              : null
        ;((n = (0, a.jsx)(a.Fragment, {
          children:
            N && null != o
              ? (0, a.jsxs)("div", {
                  className: "grid w-full min-w-0 gap-1",
                  role: "group",
                  "aria-label": $,
                  children: [
                    (0, a.jsx)(z.TY, {
                      type: "button",
                      variant: "permission",
                      "aria-label": d.sessionLabel ?? T,
                      disabled: P(o.action),
                      loading: u()(o.action, w),
                      onClick: () => void O(o),
                      children: R,
                    }),
                    B,
                  ],
                })
              : (0, a.jsxs)(a.Fragment, { children: [!g && r.length > 0 && Y(c), B] }),
        })),
          (s[3] = f),
          (s[4] = r),
          (s[5] = j),
          (s[6] = h),
          (s[7] = p),
          (s[8] = d),
          (s[9] = g),
          (s[10] = q),
          (s[11] = _),
          (s[12] = y),
          (s[13] = k),
          (s[14] = w),
          (s[15] = o),
          (s[16] = m),
          (s[17] = l),
          (s[18] = c),
          (s[19] = n))
      } else n = s[19]
      return n
    }
    function te(e) {
      let { action: t } = e
      return "always_allow" === t.type
    }
    function tt(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c = (0, i.c)(20),
        { headerContent: u, headingAction: m, title: p, subtitle: g, reason: f, details: h, announce: w } = e,
        b = w ? "alert" : void 0
      return (
        c[0] !== u || c[1] !== m
          ? ((t = (0, a.jsxs)("div", {
              className: "flex items-center gap-2 text-sm font-medium text-secondary",
              children: [u, m],
            })),
            (c[0] = u),
            (c[1] = m),
            (c[2] = t))
          : (t = c[2]),
        c[3] !== p
          ? ((n = (0, a.jsx)("h2", { className: "text-xl leading-tight font-semibold tracking-tight", children: p })),
            (c[3] = p),
            (c[4] = n))
          : (n = c[4]),
        c[5] !== g
          ? ((s =
              g && (0, a.jsx)("p", { className: "text-sm leading-5 whitespace-pre-line text-secondary", children: g })),
            (c[5] = g),
            (c[6] = s))
          : (s = c[6]),
        c[7] !== f
          ? ((r = f && (0, a.jsx)("p", { className: "text-sm text-secondary", children: f })), (c[7] = f), (c[8] = r))
          : (r = c[8]),
        c[9] !== b || c[10] !== t || c[11] !== n || c[12] !== s || c[13] !== r
          ? ((l = (0, a.jsxs)("div", {
              className: "flex min-w-0 flex-col gap-2 wrap-anywhere",
              role: b,
              children: [t, n, s, r],
            })),
            (c[9] = b),
            (c[10] = t),
            (c[11] = n),
            (c[12] = s),
            (c[13] = r),
            (c[14] = l))
          : (l = c[14]),
        c[15] !== h
          ? ((o = h && (0, a.jsx)("div", { className: "border-t border-default pt-4", children: h })),
            (c[15] = h),
            (c[16] = o))
          : (o = c[16]),
        c[17] !== l || c[18] !== o
          ? ((d = (0, a.jsxs)(a.Fragment, { children: [l, o] })), (c[17] = l), (c[18] = o), (c[19] = d))
          : (d = c[19]),
        d
      )
    }
    function tn(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d = (0, i.c)(16),
        { headerContent: c, title: u, subtitle: m, reason: p, details: g } = e
      return (
        d[0] !== c
          ? ((t = (0, a.jsx)("div", { className: "flex items-center gap-2 text-sm text-secondary", children: c })),
            (d[0] = c),
            (d[1] = t))
          : (t = d[1]),
        d[2] !== u
          ? ((n = (0, a.jsx)("h1", {
              className: "text-[26px] leading-tight font-semibold tracking-tight wrap-anywhere",
              children: u,
            })),
            (d[2] = u),
            (d[3] = n))
          : (n = d[3]),
        d[4] !== m
          ? ((s =
              m && (0, a.jsx)("p", { className: "text-sm leading-5 whitespace-pre-line text-secondary", children: m })),
            (d[4] = m),
            (d[5] = s))
          : (s = d[5]),
        d[6] !== p
          ? ((r = p && (0, a.jsx)("p", { className: "text-sm leading-5 text-secondary", children: p })),
            (d[6] = p),
            (d[7] = r))
          : (r = d[7]),
        d[8] !== g
          ? ((l = g && (0, a.jsx)("div", { className: "flex flex-col gap-1 text-sm", children: g })),
            (d[8] = g),
            (d[9] = l))
          : (l = d[9]),
        d[10] !== t || d[11] !== n || d[12] !== s || d[13] !== r || d[14] !== l
          ? ((o = (0, a.jsxs)("div", { className: "flex flex-col gap-3", children: [t, n, s, r, l] })),
            (d[10] = t),
            (d[11] = n),
            (d[12] = s),
            (d[13] = r),
            (d[14] = l),
            (d[15] = o))
          : (o = d[15]),
        o
      )
    }
    var ta = n("TnUT"),
      ti = n("vteg"),
      ts = n("JFN0"),
      tr = n("Ftpb"),
      tl = n("xsLm"),
      to = n("h0IG"),
      td = n("mBzs")
    function tc(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c,
        u,
        m = (0, i.c)(20)
      m[0] !== e ? (({ elicitation: t, ...n } = e), (m[0] = e), (m[1] = t), (m[2] = n)) : ((t = m[1]), (n = m[2]))
      let p = (0, x.A)()
      if (m[3] !== t || m[4] !== p || m[5] !== n) {
        let e,
          i = (0, td.ro)(t)
        ;((r = z.R9),
          m[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(ts.V, { name: "wallet" })), (m[11] = e))
            : (e = m[11]),
          (d = (0, a.jsx)(z.Uu, {
            icon: e,
            title: null == i ? t.title : (0, to.I)(i, p).purchaseSummaryTitle,
            description: i?.merchant,
          })),
          (s = z.TY),
          (l = n),
          (o =
            null == i
              ? (0, a.jsx)(v.A, { id: "composer.walletRequest.reviewPurchase", defaultMessage: "Review purchase" })
              : (0, a.jsx)(v.A, {
                  id: "orbit.wallet.purchase.reviewAmount",
                  defaultMessage: "Review \xb7 {amount}",
                  values: { amount: (0, td.Vt)(i, p) },
                })),
          (m[3] = t),
          (m[4] = p),
          (m[5] = n),
          (m[6] = s),
          (m[7] = r),
          (m[8] = l),
          (m[9] = o),
          (m[10] = d))
      } else ((s = m[6]), (r = m[7]), (l = m[8]), (o = m[9]), (d = m[10]))
      return (
        m[12] !== s || m[13] !== l || m[14] !== o
          ? ((c = (0, a.jsx)(s, { ...l, children: o })), (m[12] = s), (m[13] = l), (m[14] = o), (m[15] = c))
          : (c = m[15]),
        m[16] !== r || m[17] !== d || m[18] !== c
          ? ((u = (0, a.jsxs)(r, { children: [d, c] })), (m[16] = r), (m[17] = d), (m[18] = c), (m[19] = u))
          : (u = m[19]),
        u
      )
    }
    function tu(e) {
      let t,
        n,
        s,
        r,
        l,
        d,
        c,
        u,
        m,
        p,
        g,
        f,
        h,
        w,
        y,
        _,
        j = (0, i.c)(55),
        I = (0, x.A)(),
        A = (0, b.useRef)(null),
        k = (0, b.useRef)(!1),
        M = "enrollment" === e.kind ? e.onShown : void 0
      if (
        (j[0] !== M
          ? ((t = () => {
              if (null != A.current && null != M && !k.current)
                return (0, tl.q)(A.current, () => !k.current && !!M() && ((k.current = !0), !0))
            }),
            (n = [M]),
            (j[0] = M),
            (j[1] = t),
            (j[2] = n))
          : ((t = j[1]), (n = j[2])),
        (0, b.useLayoutEffect)(t, n),
        "enrollment" === e.kind)
      ) {
        let t, n, i, s, r, l, o
        return (
          j[3] !== I || j[4] !== e.last4
            ? ((t =
                null == e.last4
                  ? I.formatMessage({ id: "restricted.wallet.enrollment.cardAdded", defaultMessage: "Card added" })
                  : I.formatMessage(
                      {
                        id: "wallet.enrollment.cardEndingAddedAccessible",
                        defaultMessage: "Card ending in {last4} added",
                      },
                      { last4: e.last4 },
                    )),
              (j[3] = I),
              (j[4] = e.last4),
              (j[5] = t))
            : (t = j[5]),
          j[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(ts.V, { name: "wallet" })),
              (i = (0, a.jsx)(v.A, { id: "orbit.wallet.title", defaultMessage: "Wallet" })),
              (j[6] = n),
              (j[7] = i))
            : ((n = j[6]), (i = j[7])),
          j[8] !== e.last4
            ? ((s = (0, a.jsx)("div", {
                className: "min-w-0 flex-1",
                children: (0, a.jsx)(z.Uu, {
                  icon: n,
                  title: i,
                  description:
                    null == e.last4
                      ? (0, a.jsx)(v.A, { id: "restricted.wallet.enrollment.cardAdded", defaultMessage: "Card added" })
                      : (0, a.jsx)(v.A, {
                          id: "wallet.enrollment.maskedCardAdded",
                          defaultMessage: "<card>\u2022\u2022\u2022\u2022 {last4}</card> added",
                          values: { last4: e.last4, card: tm },
                        }),
                }),
              })),
              (j[8] = e.last4),
              (j[9] = s))
            : (s = j[9]),
          j[10] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, a.jsx)(W.ALZ, {})), (j[10] = r)) : (r = j[10]),
          j[11] !== s
            ? ((l = (0, a.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [s, r] })),
              (j[11] = s),
              (j[12] = l))
            : (l = j[12]),
          j[13] !== t || j[14] !== l
            ? ((o = (0, a.jsx)(z.R9, { ref: A, role: "status", "aria-label": t, children: l })),
              (j[13] = t),
              (j[14] = l),
              (j[15] = o))
            : (o = j[15]),
          o
        )
      }
      if (j[16] !== I || j[17] !== e.elicitation || j[18] !== e.status) {
        let t,
          n,
          i = null == e.elicitation ? void 0 : (0, td.ro)(e.elicitation)
        j[29] !== e.elicitation
          ? ((t = null == e.elicitation || (0, tr.L)(e.elicitation)), (j[29] = e.elicitation), (j[30] = t))
          : (t = j[30])
        let h = t,
          w = "approved"
        null != e.status && (w = ["pending", "succeeded", "failed"].includes(e.status) ? e.status : "unconfirmed")
        let b = null != e.status && !["pending", "succeeded"].includes(e.status),
          x = "text-success"
        if (
          (j[31] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, a.jsx)(W.ALZ, {})), (j[31] = n)) : (n = j[31]),
          (l = n),
          "pending" === w)
        ) {
          let e
          ;((x = "text-tertiary"),
            j[32] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(q.y, { as: "span", className: "size-4" })), (j[32] = e))
              : (e = j[32]),
            (l = e))
        } else if (b) {
          let e
          ;((x = "text-danger"),
            j[33] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(W.dGN, {})), (j[33] = e))
              : (e = j[33]),
            (l = e))
        }
        ;((r = z.R9),
          (s = z.Uu),
          j[34] !== h
            ? ((g = h ? (0, a.jsx)(ts.V, { name: "wallet" }) : (0, a.jsx)(W._Zh, {})), (j[34] = h), (j[35] = g))
            : (g = j[35]),
          (f =
            null != i
              ? (0, to.I)(i, I).purchaseSummaryTitle
              : e.elicitation?.title || (0, a.jsx)(v.A, { id: "orbit.wallet.title", defaultMessage: "Wallet" })),
          j[36] !== x ? ((u = (0, o.A)("inline-flex items-center gap-1", x)), (j[36] = x), (j[37] = u)) : (u = j[37]),
          (m = "status"),
          (p = "pending" === w || void 0),
          (d = "min-w-0"),
          (c =
            null == i
              ? (0, a.jsx)(v.A, {
                  id: "orbit.wallet.purchase.outcome",
                  defaultMessage:
                    "{status, select, approved {Approved} pending {Finishing checkout} succeeded {Purchase completed} failed {Checkout failed} other {Purchase unconfirmed}}",
                  values: { status: w },
                })
              : (0, a.jsx)(v.A, {
                  id: "orbit.wallet.purchase.outcomeAmount",
                  defaultMessage:
                    "{status, select, approved {Approved} pending {Finishing checkout} succeeded {Purchase completed} failed {Checkout failed} other {Purchase unconfirmed}} \xb7 {amount}",
                  values: { status: w, amount: (0, td.Vt)(i, I) },
                })),
          (j[16] = I),
          (j[17] = e.elicitation),
          (j[18] = e.status),
          (j[19] = s),
          (j[20] = r),
          (j[21] = l),
          (j[22] = d),
          (j[23] = c),
          (j[24] = u),
          (j[25] = m),
          (j[26] = p),
          (j[27] = g),
          (j[28] = f))
      } else
        ((s = j[19]),
          (r = j[20]),
          (l = j[21]),
          (d = j[22]),
          (c = j[23]),
          (u = j[24]),
          (m = j[25]),
          (p = j[26]),
          (g = j[27]),
          (f = j[28]))
      return (
        j[38] !== d || j[39] !== c
          ? ((h = (0, a.jsx)("span", { className: d, children: c })), (j[38] = d), (j[39] = c), (j[40] = h))
          : (h = j[40]),
        j[41] !== l || j[42] !== u || j[43] !== m || j[44] !== p || j[45] !== h
          ? ((w = (0, a.jsxs)("span", { className: u, role: m, "aria-busy": p, children: [h, l] })),
            (j[41] = l),
            (j[42] = u),
            (j[43] = m),
            (j[44] = p),
            (j[45] = h),
            (j[46] = w))
          : (w = j[46]),
        j[47] !== s || j[48] !== w || j[49] !== g || j[50] !== f
          ? ((y = (0, a.jsx)(s, { icon: g, title: f, description: w })),
            (j[47] = s),
            (j[48] = w),
            (j[49] = g),
            (j[50] = f),
            (j[51] = y))
          : (y = j[51]),
        j[52] !== r || j[53] !== y
          ? ((_ = (0, a.jsx)(r, { children: y })), (j[52] = r), (j[53] = y), (j[54] = _))
          : (_ = j[54]),
        _
      )
    }
    function tm(e) {
      return (0, a.jsx)("bdi", { dir: "ltr", children: e }, "card")
    }
    function tp(e) {
      let t,
        n,
        s = (0, i.c)(5)
      return (
        s[0] !== e.elicitation
          ? ((t = (t) => (0, a.jsx)(tc, { ...t, elicitation: e.elicitation })), (s[0] = e.elicitation), (s[1] = t))
          : (t = s[1]),
        s[2] !== e || s[3] !== t
          ? ((n = (0, a.jsx)(ti.o, { ...e, RequestCard: tg, renderWalletReviewTrigger: t })),
            (s[2] = e),
            (s[3] = t),
            (s[4] = n))
          : (n = s[4]),
        n
      )
    }
    function tg(e) {
      let t,
        n,
        s,
        r,
        l,
        o,
        d,
        c,
        u,
        m,
        p,
        g,
        f,
        h = (0, i.c)(45),
        {
          available: w,
          checking: b,
          elicitation: x,
          waiting: y,
          onApprove: _,
          onCancel: j,
          onDismiss: I,
          secondaryAction: A,
          mobileHandoffUrl: k,
          mobileHandoffOpenTarget: M,
        } = e,
        q = void 0 !== b && b,
        C = void 0 === I ? j : I,
        S = void 0 === A ? "cancel" : A
      h[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, a.jsx)(v.A, {
            id: "composer.userVerification.explanation",
            defaultMessage: "Review this request before approving it with Touch ID",
          })),
          (h[0] = t))
        : (t = h[0])
      let R = t
      if (y) {
        let e
        ;(h[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(v.A, {
              id: "composer.userVerification.waiting",
              defaultMessage: "Waiting for Touch ID\u2026",
            })),
            (h[1] = e))
          : (e = h[1]),
          (R = e))
      } else if (q) {
        let e
        ;(h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(v.A, { id: "orbit.verification.checking", defaultMessage: "Checking request\u2026" })),
            (h[2] = e))
          : (e = h[2]),
          (R = e))
      } else if (!w) {
        let e
        ;(h[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(v.A, {
              id: "orbit.verification.unavailable",
              defaultMessage: "Verification is unavailable on this device",
            })),
            (h[3] = e))
          : (e = h[3]),
          (R = e))
      }
      ;(h[4] !== C
        ? ((n = (e) => {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), C())
          }),
          (h[4] = C),
          (h[5] = n))
        : (n = h[5]),
        h[6] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, a.jsx)(W._Zh, {})), (h[6] = s)) : (s = h[6]),
        h[7] !== x.serverName
          ? ((r = (0, a.jsx)(v.A, {
              id: "composer.userVerification.requestedBy",
              defaultMessage: "Identity verification requested by {serverName}",
              values: { serverName: x.serverName },
            })),
            (h[7] = x.serverName),
            (h[8] = r))
          : (r = h[8]),
        h[9] !== x.title || h[10] !== r
          ? ((l = (0, a.jsx)(z.Uu, { icon: s, title: x.title, description: r })),
            (h[9] = x.title),
            (h[10] = r),
            (h[11] = l))
          : (l = h[11]),
        h[12] !== x.description
          ? ((o = (0, a.jsx)("div", {
              className: "px-2 text-sm wrap-anywhere whitespace-pre-wrap text-secondary",
              children: x.description,
            })),
            (h[12] = x.description),
            (h[13] = o))
          : (o = h[13]),
        h[14] !== M || h[15] !== k || h[16] !== R
          ? ((d =
              null != k
                ? (0, a.jsx)(ta.b, { url: k, openTarget: M })
                : (0, a.jsx)("div", { className: "px-2 text-sm text-secondary", role: "status", children: R })),
            (h[14] = M),
            (h[15] = k),
            (h[16] = R),
            (h[17] = d))
          : (d = h[17]),
        h[18] !== w || h[19] !== q || h[20] !== k || h[21] !== _ || h[22] !== y
          ? ((c = (e) => {
              ;(e.preventDefault(), !w || y || q || null != k || _())
            }),
            (h[18] = w),
            (h[19] = q),
            (h[20] = k),
            (h[21] = _),
            (h[22] = y),
            (h[23] = c))
          : (c = h[23]),
        h[24] !== w || h[25] !== q || h[26] !== k || h[27] !== y
          ? ((u =
              null == k &&
              (0, a.jsx)(z.TY, {
                disabled: !w || y || q,
                type: "submit",
                children: (0, a.jsx)(v.A, {
                  id: "composer.userVerification.approve",
                  defaultMessage: "Approve with Touch ID",
                }),
              })),
            (h[24] = w),
            (h[25] = q),
            (h[26] = k),
            (h[27] = y),
            (h[28] = u))
          : (u = h[28]))
      let T = y && "deny" === S
      return (
        h[29] !== S
          ? ((m =
              "deny" === S
                ? (0, a.jsx)(v.A, { id: "composer.userVerification.deny", defaultMessage: "Deny" })
                : (0, a.jsx)(v.A, { id: "composer.userVerification.cancel", defaultMessage: "Cancel" })),
            (h[29] = S),
            (h[30] = m))
          : (m = h[30]),
        h[31] !== j || h[32] !== T || h[33] !== m
          ? ((p = (0, a.jsx)(z.TY, { disabled: T, type: "button", onClick: j, children: m })),
            (h[31] = j),
            (h[32] = T),
            (h[33] = m),
            (h[34] = p))
          : (p = h[34]),
        h[35] !== c || h[36] !== u || h[37] !== p
          ? ((g = (0, a.jsxs)("form", { className: "flex min-w-0 flex-col gap-2", onSubmit: c, children: [u, p] })),
            (h[35] = c),
            (h[36] = u),
            (h[37] = p),
            (h[38] = g))
          : (g = h[38]),
        h[39] !== d || h[40] !== g || h[41] !== n || h[42] !== l || h[43] !== o
          ? ((f = (0, a.jsxs)(z.R9, {
              className: "w-full max-w-sm",
              "data-codex-approval-surface": !0,
              onKeyDown: n,
              children: [l, o, d, g],
            })),
            (h[39] = d),
            (h[40] = g),
            (h[41] = n),
            (h[42] = l),
            (h[43] = o),
            (h[44] = f))
          : (f = h[44]),
        f
      )
    }
    let tf = (0, M._)(
        async () =>
          (
            await Promise.all([
              n.e(868961),
              n.e(442291),
              n.e(348103),
              n.e(358012),
              n.e(376195),
              n.e(330198),
              n.e(420425),
            ]).then(() => n("g6Be"))
          ).MessagingWalletCard,
      ),
      th = y.Ikc({
        action: y.k5n(["accept", "decline", "cancel"]),
        content: y.g1P(y.YjP(), y.Pq9()).nullable(),
        _meta: y.g1P(y.YjP(), y.Pq9()).nullable(),
      }),
      tw = y.Ikc({ purchase_attempt_id: y.YjP(), status: y.YjP() })
    function tb(e) {
      let t,
        n,
        s,
        r,
        l = (0, i.c)(16),
        o = (0, g.Ul)(_.chatGptAuthenticatedAccountId$),
        d = (0, g.Ul)(_.chatGptAuthenticatedUserId$),
        { request: c, roomId: u, messageId: m } = e
      return (
        l[0] !== o ||
        l[1] !== m ||
        l[2] !== c.params ||
        l[3] !== c.request_id ||
        l[4] !== c.thread_id ||
        l[5] !== c.turn_id ||
        l[6] !== u ||
        l[7] !== d
          ? ((n = JSON.stringify([o, d, u, c.thread_id, c.turn_id, c.request_id])),
            (t = tx),
            (s = JSON.stringify([m, n, c.params])),
            (l[0] = o),
            (l[1] = m),
            (l[2] = c.params),
            (l[3] = c.request_id),
            (l[4] = c.thread_id),
            (l[5] = c.turn_id),
            (l[6] = u),
            (l[7] = d),
            (l[8] = t),
            (l[9] = n),
            (l[10] = s))
          : ((t = l[8]), (n = l[9]), (s = l[10])),
        l[11] !== t || l[12] !== n || l[13] !== e || l[14] !== s
          ? ((r = (0, a.jsx)(t, { ...e, historyKey: n }, s)),
            (l[11] = t),
            (l[12] = n),
            (l[13] = e),
            (l[14] = s),
            (l[15] = r))
          : (r = l[15]),
        r
      )
    }
    function tx(e) {
      let t,
        n,
        c,
        m,
        M,
        P,
        U,
        V,
        Q,
        G,
        H,
        J,
        W,
        Z,
        X,
        ee,
        et,
        en,
        ea,
        ei,
        es,
        er,
        el,
        eo,
        ed,
        ec,
        eg,
        ef,
        eh = (0, i.c)(175),
        {
          client: ew,
          sendMessage: eb,
          roomId: ev,
          messageId: e_,
          message: ej,
          request: eI,
          standaloneDotId: eA,
          historyKey: ek,
          fallback: eM,
          isMessageContent: eq,
        } = e,
        eC = void 0 !== eq && eq,
        eS = (0, g.gh)(L.u),
        eR = (0, x.A)(),
        eT = null != eA,
        eN = (0, g.Ul)(_.chatGptAuthenticatedAccountId$),
        eD = (0, g.Ul)(_.Ys),
        eE = (0, g.Ul)(_.chatGptAuthenticatedUserId$),
        eP = (0, s.jE)()
      eh[0] !== eI ? ((t = (0, eZ.pD)(eI)), (eh[0] = eI), (eh[1] = t)) : (t = eh[1])
      let eO = t,
        e$ = (0, B.Zj)(!eO || "2337129610"),
        eB = (0, eZ.mD)(eI, { showAlways: e$ }),
        eF = eB?.kind,
        ez = eB?.kind === "generic" ? eB.browserEmailOtp : void 0,
        eQ = ("generic" === eF && null == ez) || "mcpToolCall" === eF,
        eG =
          null != eb &&
          eB?.kind === "mcpToolCall" &&
          ((ey(eB, eI.params.serverName) && "start_audio_recording" !== eB.approval.tool_name) ||
            ("browser-use" === eB.approval.connector_id &&
              ("upload_browser_files" === eB.approval.tool_name ||
                "download_browser_files" === eB.approval.tool_name))),
        eK = (0, b.useRef)(!1),
        eH = (0, b.useRef)(null),
        eJ = (0, b.useRef)(null)
      eh[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = new AbortController()), (eh[2] = n)) : (n = eh[2])
      let e0 = (0, b.useRef)(n)
      ;(eh[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = () => {
            let e = new AbortController()
            return ((e0.current = e), () => e.abort())
          }),
          (m = []),
          (eh[3] = c),
          (eh[4] = m))
        : ((c = eh[3]), (m = eh[4])),
        (0, b.useEffect)(c, m))
      let e1 = ["messaging-elicitation", ek, e_, eI.params],
        e2 = ["messaging-elicitation-history", ek]
      eh[5] !== ek ? ((M = () => (0, S.ss)(ek)), (eh[5] = ek), (eh[6] = M)) : (M = eh[6])
      let { data: e3, isError: e4, refetch: e5 } = (0, r.I)({ queryKey: e2, queryFn: M, staleTime: 0, retry: !1 })
      eh[7] !== eN || eh[8] !== eS || eh[9] !== eE
        ? ((P = () => (0, _.MI)(eS, { accountId: eN, userId: eE })),
          (eh[7] = eN),
          (eh[8] = eS),
          (eh[9] = eE),
          (eh[10] = P))
        : (P = eh[10])
      let e7 = P,
        e8 = () => !e0.current.signal.aborted && e7(),
        e9 = (e, t) =>
          e.request_id === eI.request_id &&
          e.thread_id === eI.thread_id &&
          (e.turn_id ?? null) === (eI.turn_id ?? null) &&
          ("mcpToolCall" === eF
            ? (void 0 === eI.params.actions || (0, eZ.w2)(eI.params.actions, e.params.actions, t)) &&
              u()(p()(e.params, "actions"), p()(eI.params, "actions"))
            : u()(e.params, eI.params)),
        te = async (e) => {
          if (!e8()) throw Error("Messaging account or request changed")
          let t = await ew.read(ev, e_, e0.current.signal)
          if (!e8() || !e9(t.elicitation, e) || !t.request_fingerprint) throw Error("Messaging request changed")
          return (eP.setQueryData(e1, t), t)
        },
        tt = async () => {
          let e = await te()
          return e.can_respond && "pending" === e.runtime_status && (await (0, S.ss)(ek)) == null && e8()
        },
        tn = async () => {
          try {
            if (
              !e8() ||
              null == tx ||
              !e9(tx.elicitation) ||
              tx.request_fingerprint !== eH.current ||
              !(await (0, S.$A)(ek))
            )
              return !1
            return !!e8() && { roomId: ev, messageId: e_, requestFingerprint: tx.request_fingerprint }
          } catch {
            return !1
          }
        },
        ta = async (e) => {
          let t = eH.current
          if ("accepted" === e && null != t) {
            let e = { fingerprint: t, action: "accept", persist: null }
            ;(eP.setQueryData(e2, { acknowledgement: null }),
              await (0, S.Hg)(ek, e)
                .then(() => {
                  eP.setQueryData(e2, { acknowledgement: e })
                })
                .catch(tk))
            return
          }
          await Promise.allSettled([tC(), e5()])
        },
        {
          data: ti,
          isError: ts,
          isIdle: tr,
          isPending: tl,
          variables: to,
          mutateAsync: td,
        } = (0, l.n)({
          mutationFn: async (e) => {
            let { result: t, location: n, walletTelemetry: i } = e,
              s = "type" in t ? { action: t } : { result: th.parse(t) },
              r = s.result,
              l =
                "walletEnrollment" === eF && r?.action === "accept"
                  ? {
                      fingerprint: tx?.request_fingerprint ?? "",
                      ...(i ? { telemetry: i } : {}),
                      registrationId: y.YjP().min(1).parse(r.content?.registration_id),
                    }
                  : void 0
            if (null != l) {
              if (null == tx || !e9(tx.elicitation) || !l.fingerprint)
                throw Error("Messaging account or request changed")
              ;(await (0, S.dK)(ek, l), eP.setQueryData(e2, { acknowledgement: null, walletEnrollment: l }))
            }
            if (t2) throw Error("Messaging request is not ready to be answered")
            let o = await te(s.action)
            if (null != n && !n.isCurrent()) return
            let d = o.elicitation.params.actions,
              c = s.action?.type === "external_url" ? (0, eZ.VS)(d, e_) : null
            if (
              !o.can_respond ||
              (null != s.action && !(0, eZ.w2)(tN, d, s.action)) ||
              (s.action?.type === "external_url" &&
                (null == c ||
                  c.url !== tP?.url ||
                  !u()(s.action, c.action) ||
                  null != o.elicitation.tool_approval_response ||
                  (null != o.elicitation.status && "pending" !== o.elicitation.status))) ||
              "pending" !== o.runtime_status ||
              (null != l && l.fingerprint !== o.request_fingerprint) ||
              !(await (0, S.$A)(ek, l))
            )
              throw Error("Messaging request can no longer be answered")
            if ((eP.setQueryData(e2, { acknowledgement: null }), null != n && (!e8() || !n.isCurrent()))) {
              ;(await (0, S.uD)(ek), eP.setQueryData(e2, null))
              return
            }
            if (!e8())
              throw (
                await (0, S.uD)(ek, l),
                eP.setQueryData(e2, null == l ? null : { acknowledgement: null, walletEnrollment: l }),
                Error("Messaging account or request changed")
              )
            let m = { request_fingerprint: o.request_fingerprint, ...s },
              p = n ?? (eQ || "formElicitation" === eF ? "approval" : void 0),
              g = await (null == p ? ew.reply(ev, e_, m) : ew.reply(ev, e_, m, p)).catch(async (e) => {
                if (!("approval" === p ? e instanceof eL.w : null != n && e instanceof $.Kr && !e.deliveryUnknown))
                  throw e
                ;(await (0, S.uD)(ek), eP.setQueryData(e2, null))
              })
            if (
              (null != ez &&
                g?.status === "resolved" &&
                "email_otp_unavailable" === g.rejection &&
                e8() &&
                eS
                  .get(C.Id)
                  .warning(
                    (0, a.jsx)(v.A, {
                      id: "orbit.emailOtp.unavailable",
                      defaultMessage: "We couldn\u2019t confirm autofill",
                    }),
                  ),
              g?.status === "applied")
            ) {
              let e = eS.get(_.o8)
              l?.telemetry != null &&
                null != eN &&
                null != e &&
                e7() &&
                ((eJ.current = { fingerprint: l.fingerprint, context: l.telemetry }),
                (0, F._O)({
                  accountId: eN,
                  userId: e,
                  context: l.telemetry,
                  assertRequestCurrent: () => {
                    if (!e7() || eS.get(_.o8) !== e) throw Error("Wallet enrollment account changed")
                  },
                }))
              let t = {
                fingerprint: o.request_fingerprint,
                ...(c && { externalUrlHostname: c.hostname }),
                ...(null != s.action
                  ? (0, eZ.E4)(s.action)
                  : {
                      action: s.result.action,
                      persist: y.k5n(["session", "always"]).safeParse(s.result._meta?.persist).data ?? null,
                    }),
              }
              ;(await (0, S.Hg)(ek, t)
                .then(() => {
                  eP.setQueryData(e2, { acknowledgement: t })
                })
                .catch(tA),
                null != c &&
                  e8() &&
                  (0, k.E0)({ href: c.url, initiator: "external_link", useExternalBrowser: !0, disposition: void 0 }))
            }
            return ("mcpToolCall" === eF && e8() && (await te().catch(tI)), g)
          },
          retry: !1,
        })
      eh[11] !== ew || eh[12] !== e_ || eh[13] !== ev
        ? ((U = (e) => {
            let { signal: t } = e
            return ew.read(ev, e_, t)
          }),
          (eh[11] = ew),
          (eh[12] = e_),
          (eh[13] = ev),
          (eh[14] = U))
        : (U = eh[14])
      let {
          data: tc,
          isError: tm,
          isFetching: tg,
          refetch: tb,
        } = (0, r.I)({
          queryKey: e1,
          queryFn: U,
          enabled:
            (null == ez || (null != e3 && tr)) &&
            !(
              ("resolved" === eI.status || "expired" === eI.status) &&
              eQ &&
              !("expired" === eI.status && eG) &&
              ("mcpToolCall" !== eF || (null != eI.tool_approval_response && void 0 !== eI.params.actions))
            ),
          staleTime: 0,
          retry: !1,
          refetchOnMount: "always",
        }),
        tx = tc,
        tC = tb,
        tS = null != tx && e9(tx.elicitation) ? tx : null,
        tR = null != tS && e3?.acknowledgement?.fingerprint === tS.request_fingerprint ? e3.acknowledgement : null,
        tT = tR?.action === "accept",
        tN = (tS?.elicitation ?? eI).params.actions,
        tD = eI.tool_approval_response ?? tS?.elicitation.tool_approval_response ?? null,
        tE =
          tD ??
          ("mcpToolCall" === eF && null != tR && "cancel" !== tR.action
            ? { action: tR.action, persist: tR.persist }
            : null),
        tP = "mcpToolCall" === eF ? (0, eZ.VS)(tN, e_) : null,
        tU =
          tE?.action === "decline"
            ? (y.YjP().trim().min(1).safeParse(tD?.external_url_hostname).data ?? tR?.externalUrlHostname)
            : void 0
      eh[15] !== tU || eh[16] !== eR
        ? ((V =
            null == tU
              ? void 0
              : eR.formatMessage(
                  {
                    id: "restricted.aeon.messaging.elicitation.toolApproval.continued",
                    defaultMessage: "Continued on {hostname}",
                  },
                  { hostname: tU },
                )),
          (eh[15] = tU),
          (eh[16] = eR),
          (eh[17] = V))
        : (V = eh[17])
      let tO = V,
        t$ = tO ?? tP?.label,
        tY = tl && null != to && "type" in to.result ? to.result : void 0,
        tL = tE?.persist === "always",
        tB = tL ? (0, eZ.mD)(eI) : eB
      null != tx && null == tS && (tB = null)
      let tF = tB?.kind,
        tz = "mcpToolCall" === tF && (null != tO || (Array.isArray(tN) && tN.length > 0)),
        tV =
          null != ej && "userVerification" === tF
            ? y.Ikc({ "openai/walletPurchaseAttemptId": y.YjP() }).safeParse(eI.params._meta).data?.[
                "openai/walletPurchaseAttemptId"
              ]
            : void 0,
        tQ = (0, B.Zj)(null != tV && "2852643988")
      eh[18] !== ej?.messageMetadata?.wallet_purchase || eh[19] !== tQ
        ? ((Q = tQ ? tw.safeParse(ej?.messageMetadata?.wallet_purchase).data : void 0),
          (eh[18] = ej?.messageMetadata?.wallet_purchase),
          (eh[19] = tQ),
          (eh[20] = Q))
        : (Q = eh[20])
      let tG = Q
      tQ && (null != tG && tG.purchase_attempt_id === tV ? (G = tG.status) : tT && (G = "pending"))
      let tK =
          "walletEnrollment" === tF && (null == eI.status || "pending" === eI.status)
            ? (tS?.elicitation.status ?? eI.status)
            : eI.status,
        tH = ti?.status,
        tJ = tH ?? tx?.runtime_status ?? eI.status
      ;(null != tK && "pending" !== tK && (tJ = tK),
        ("walletEnrollment" !== tF || "expired" !== tJ) &&
          ("applied" === tH || null != tR || null != tD) &&
          (tJ = "applied"))
      let tW = "resolved" === tJ || "expired" === tJ,
        tZ = "applied" === tJ || tW || null != G
      ;(eh[21] !== tZ || eh[22] !== e3 || eh[23] !== ek || eh[24] !== e5
        ? ((H = () => {
            tZ &&
              e3?.walletEnrollment != null &&
              (0, S.$A)(ek, e3.walletEnrollment)
                .then(() => e5())
                .catch(tj)
          }),
          (J = [tZ, e3, ek, e5]),
          (eh[21] = tZ),
          (eh[22] = e3),
          (eh[23] = ek),
          (eh[24] = e5),
          (eh[25] = H),
          (eh[26] = J))
        : ((H = eh[25]), (J = eh[26])),
        (0, b.useEffect)(H, J))
      let tX = e3?.walletEnrollment,
        t0 = tX?.fingerprint === tx?.request_fingerprint ? tX : void 0,
        t1 =
          !tZ &&
          !tl &&
          (ts || tm || e4 || (null != e3 && null == t0) || "unconfirmed" === tJ || (null != tx && null == tJ)),
        t2 = tZ || tl || t1 || void 0 === e3 || ((null == ez || null != tx) && tS?.can_respond !== !0),
        t3 =
          "walletEnrollment" === tF &&
          "pending" === eI.status &&
          tr &&
          !tZ &&
          void 0 !== e3 &&
          null == e3 &&
          !e4 &&
          null != tx &&
          ((tm && tx.can_respond) || "unconfirmed" === tJ),
        t4 = (t2 && !t3) || tg,
        t5 = null == eD || null == ej || t2 ? void 0 : (0, eZ.$V)(tB, eI.params.serverName)
      eh[27] !== tZ || eh[28] !== tl || eh[29] !== td
        ? ((W = async (e, t, n) => {
            if (eK.current || tZ || tl) throw Error("Messaging request is not ready to be answered")
            ;((eK.current = !0),
              await td({ result: e, location: t, walletTelemetry: n })
                .catch(t_)
                .finally(() => {
                  eK.current = !1
                }))
          }),
          (eh[27] = tZ),
          (eh[28] = tl),
          (eh[29] = td),
          (eh[30] = W))
        : (W = eh[30])
      let t6 = W,
        t7 = "formElicitation" === eF || "openaiForm" === eF || "legacyOpenAIForm" === eF ? eB : null,
        t8 = null == t7 ? null : (0, E._)(t7)
      eh[31] !== t4 || eh[32] !== t6
        ? ((Z = async (e, t) => {
            eK.current || t4 || (await t6(e, t))
          }),
          (eh[31] = t4),
          (eh[32] = t6),
          (eh[33] = Z))
        : (Z = eh[33])
      let t9 = Z,
        ne = "userVerification" === eF,
        nt = "custom_user_rules" === eI.params.serverName && ("applied" === tJ || "resolved" === tJ),
        nn = null
      ;(tZ &&
        !eT &&
        null != tB &&
        (eQ || (null != t8 && !nt)) &&
        ((nn = tR?.action ?? tJ), tT && (nn = tR.persist ?? (null == t8 ? "accept" : "confirm"))),
        eh[34] !== t3 || eh[35] !== t1 || eh[36] !== ne
          ? ((X =
              t1 && !t3
                ? (0, a.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: ne
                      ? (0, a.jsx)(v.A, {
                          id: "restricted.wallet.purchase.statusUnconfirmed",
                          defaultMessage: "Couldn\u2019t confirm this purchase\u2019s status",
                        })
                      : (0, a.jsx)(v.A, {
                          id: "restricted.aeon.messaging.elicitation.unconfirmed",
                          defaultMessage: "Couldn\u2019t confirm this request\u2019s status",
                        }),
                  })
                : null),
            (eh[34] = t3),
            (eh[35] = t1),
            (eh[36] = ne),
            (eh[37] = X))
          : (X = eh[37]))
      let na = X,
        ni = "walletEnrollment" === tF ? w.d.safeParse(ej?.messageMetadata?.wallet_enrollment).data : void 0,
        ns =
          tZ &&
          ("walletEnrollment" === tF
            ? "expired" !== tJ && (tT || (null == tR && "resolved" === tK && null != ni))
            : "userVerification" === tF && (null != G || tT)),
        nr = eT && tz,
        nl = nr && "applied" === tJ ? tE : null,
        no =
          eG && null != eb && "expired" === tJ && tS?.runtime_status === "expired" && tS.can_respond && null == tE
            ? (0, a.jsx)(tM, {
                onRequest: async () => {
                  let e = await te()
                  if (
                    !e.can_respond ||
                    "expired" !== e.runtime_status ||
                    null != e.elicitation.tool_approval_response ||
                    e.request_fingerprint !== tS.request_fingerprint
                  )
                    throw Error("The original approval changed")
                  let t = (0, d.sha256)(JSON.stringify([ev, e_, e.request_fingerprint]))
                  await eb({
                    roomId: ev,
                    replyToMessageId: e_,
                    requestId: `renew-approval-${t.slice(0, 32)}`,
                    text: eR.formatMessage({
                      id: "restricted.aeon.messaging.elicitation.renewTransferMessage",
                      defaultMessage: "Please request a new approval in the original task so I can review this action.",
                    }),
                  })
                },
              })
            : null,
        nd = "mcpToolCall" === tF && tW ? eA : void 0,
        nc = !1,
        nu = "existing"
      eh[38] !== eI.thread_id
        ? ((et = (0, f.JXB)(eI.thread_id)), (eh[38] = eI.thread_id), (eh[39] = et))
        : (et = eh[39])
      let nm = et
      eh[40] !== eI.request_id
        ? ((en = (0, f.DDP)(eI.request_id)), (eh[40] = eI.request_id), (eh[41] = en))
        : (en = eh[41])
      let np = en
      switch (tB?.kind) {
        case "location":
          ee = (0, a.jsx)("div", {
            className: "w-lg max-w-full min-w-0",
            children: (0, a.jsx)(eW, { message: tB.message, disabled: t4, isCurrent: e8, onReply: t9 }),
          })
          break
        case "walletEnrollment": {
          let e,
            t,
            n,
            i = tx?.aeon_id,
            s = t0?.registrationId,
            r = t0?.telemetry
          ;(eh[42] !== eN ||
          eh[43] !== eI.request_id ||
          eh[44] !== eI.thread_id ||
          eh[45] !== eI.turn_id ||
          eh[46] !== ev ||
          eh[47] !== eE
            ? ((e = {
                accountId: eN,
                userId: eE,
                roomId: ev,
                threadId: eI.thread_id,
                turnId: eI.turn_id,
                requestId: eI.request_id,
              }),
              (eh[42] = eN),
              (eh[43] = eI.request_id),
              (eh[44] = eI.thread_id),
              (eh[45] = eI.turn_id),
              (eh[46] = ev),
              (eh[47] = eE),
              (eh[48] = e))
            : (e = eh[48]),
            eh[49] !== t6 ? ((t = (e, t) => t6(e, void 0, t)), (eh[49] = t6), (eh[50] = t)) : (t = eh[50]),
            eh[51] !== tt ||
            eh[52] !== tZ ||
            eh[53] !== nm ||
            eh[54] !== t4 ||
            eh[55] !== i ||
            eh[56] !== s ||
            eh[57] !== r ||
            eh[58] !== e ||
            eh[59] !== t
              ? ((n = (0, a.jsx)(tf, {
                  conversationId: nm,
                  orbitId: i,
                  disabled: t4,
                  closed: tZ,
                  pendingRegistrationId: s,
                  pendingTelemetry: r,
                  requestScope: e,
                  canRespond: tt,
                  onReply: t,
                })),
                (eh[51] = tt),
                (eh[52] = tZ),
                (eh[53] = nm),
                (eh[54] = t4),
                (eh[55] = i),
                (eh[56] = s),
                (eh[57] = r),
                (eh[58] = e),
                (eh[59] = t),
                (eh[60] = n))
              : (n = eh[60]),
            (ee = n))
          break
        }
        case "connectorAuth":
        case "toolSuggestion": {
          if ("connectorAuth" === tB.kind && tZ) {
            let e, t
            ;(eh[61] !== tR?.action || eh[62] !== eT || eh[63] !== tJ
              ? ((e = !eT && (0, a.jsx)(em, { outcome: tR?.action === "decline" ? "decline" : (tJ ?? "resolved") })),
                (eh[61] = tR?.action),
                (eh[62] = eT),
                (eh[63] = tJ),
                (eh[64] = e))
              : (e = eh[64]),
              eh[65] !== eM || eh[66] !== e
                ? ((t = (0, a.jsxs)(a.Fragment, { children: [eM, e] })), (eh[65] = eM), (eh[66] = e), (eh[67] = t))
                : (t = eh[67]),
              (ee = t))
            break
          }
          let e = (0, eZ.aT)(tB)
          ee =
            null == e
              ? (0, a.jsx)(tq, { children: "connectorAuth" === tB.kind ? eM : null })
              : (0, a.jsx)(eU, { connection: e, disabled: t4, canRespond: tt, onReply: t9 })
          break
        }
        case "mcpToolCall": {
          let e,
            t,
            n = eC && (tz || void 0 === tN),
            i =
              eT || n
                ? (function (e, t, n, a) {
                    let i = e.approval
                    if (!ey(e, t)) return e
                    let s = (0, K.y)(i.tool_params, e.toolParamsDisplay)
                    if ("start_audio_recording" === i.tool_name)
                      return {
                        ...e,
                        toolParamsDisplay:
                          "computer-audio" === i.tool_params.app
                            ? s.filter(({ name: e }) => "app" !== e)
                            : e.toolParamsDisplay,
                        message: n.formatMessage(
                          {
                            id: "restricted.aeon.messaging.elicitation.computerUse.audioHeading",
                            defaultMessage:
                              "{decision, select, accept {You allowed ChatGPT to record audio playing on your computer.} decline {You denied ChatGPT permission to record audio playing on your computer.} other {Allow ChatGPT to record audio playing on your computer?}}",
                          },
                          { decision: a ?? "pending" },
                        ),
                      }
                    let r = (0, ex.B)(e)
                    return null == r
                      ? e
                      : {
                          ...e,
                          message: n.formatMessage(
                            {
                              id: "restricted.aeon.messaging.elicitation.computerUse.appHeading",
                              defaultMessage:
                                "{decision, select, accept {You allowed ChatGPT to use {appDisplayName} on your computer.} decline {You denied ChatGPT permission to use {appDisplayName} on your computer.} other {Allow ChatGPT to use {appDisplayName} on your computer?}}",
                            },
                            { decision: a ?? "pending", appDisplayName: r },
                          ),
                          toolParamsDisplay: s.filter(
                            ({ name: e, value: t }) => "app" !== e || "string" != typeof t || t.trim() !== r,
                          ),
                        }
                  })(tB, eI.params.serverName, eR, "applied" === tJ ? tE?.action : void 0)
                : tB,
            s = n && i !== tB
          ;(nc = nr && i !== tB && (null != nl || (!tZ && !t1 && tS?.can_respond !== !1)))
            ? (nu = "approval")
            : nr && (nu = "review")
          let r = !tz && "gap-2"
          eh[68] !== r ? ((e = (0, o.A)("flex min-w-0 flex-col", r)), (eh[68] = r), (eh[69] = e)) : (e = eh[69])
          let l = !eC || tz || s ? null : eM,
            d =
              void 0 === tN && null == tO
                ? (0, a.jsx)(eu, {
                    elicitation: i,
                    workspacePermission: t5,
                    disabled: t4,
                    readOnly: tZ,
                    conversationId: nm,
                    requestId: np,
                    onReply: t9,
                  })
                : (0, a.jsx)(e6, {
                    connectorApproval: eO,
                    workspacePermission: t5,
                    prompt: n && !s ? eM : void 0,
                    standaloneReview: "review" === nu,
                    ended: null != nd,
                    requestingDotId: nc ? eA : void 0,
                    actions: tN,
                    continueChoice:
                      null == t$
                        ? void 0
                        : { label: t$, target: tP?.action.target_message_id ?? e_, selected: null != tO },
                    showAlways: e$ || tL,
                    elicitation: i,
                    selection: tE,
                    disabled: t4,
                    pendingAction: tY,
                    showDetails: s || (null == ej && !eC),
                    conversationId: nm,
                    requestId: np,
                    onReply: t9,
                  })
          ;(eh[70] !== e || eh[71] !== l || eh[72] !== d
            ? ((t = (0, a.jsxs)("div", { className: e, children: [l, d] })),
              (eh[70] = e),
              (eh[71] = l),
              (eh[72] = d),
              (eh[73] = t))
            : (t = eh[73]),
            (ee = t))
          break
        }
        case "generic":
          ee =
            null != ez
              ? (0, a.jsx)(eY, {
                  origin: ez.origin,
                  allowAlways: "generic" === tB.kind && (0, T.D)(tB.persist).includes("always"),
                  disabled: t4,
                  isSubmitting: tl,
                  succeeded: "applied" === tH || tT,
                  closed: tZ,
                  onConfirm: (e) => void t9((0, h.Se)("accept", null == e ? null : { persist: e }, { approved: !0 })),
                })
              : (0, a.jsx)(eu, {
                  readOnly: null != nn,
                  disabled: t4,
                  elicitation: tB,
                  conversationId: nm,
                  requestId: np,
                  onReply: t9,
                })
          break
        case "formElicitation":
        case "legacyOpenAIForm":
        case "openaiForm":
          if (null != nn && null != t8) {
            ee = (0, a.jsxs)(z.R9, {
              className: "w-full max-w-lg",
              children: [
                null != t8.presentation && (0, a.jsx)(z.Uu, { title: t8.presentation.title }),
                (0, a.jsx)(D.m, { message: tB.message, presentation: t8.presentation }),
              ],
            })
            break
          }
          ee = (0, O.Wh)(tB.schema).some(ty)
            ? (0, a.jsx)(tq, { children: eM })
            : (0, a.jsx)("div", {
                className: t8?.presentation == null ? "w-lg max-w-full min-w-0" : void 0,
                children: (0, a.jsx)(eV, {
                  disabled: t4,
                  isSubmitting: tl,
                  confirmationCompleted: nt,
                  conversationId: nm,
                  hostId: f.iwv,
                  requestId: np,
                  elicitation: tB,
                  onReply: (e, t) => t9((0, h.Se)(e, null, t)),
                }),
              })
          break
        case "urlAction": {
          let e,
            t = tB
          ;(eh[74] !== nm || eh[75] !== t9 || eh[76] !== np || eh[77] !== t
            ? ((e = (0, a.jsx)(N.q, {
                Frame: eX,
                conversationId: nm,
                hostId: f.iwv,
                requestId: np,
                action: t,
                onReply: t9,
              })),
              (eh[74] = nm),
              (eh[75] = t9),
              (eh[76] = np),
              (eh[77] = t),
              (eh[78] = e))
            : (e = eh[78]),
            (ee = e))
          break
        }
        case "userVerification": {
          let e,
            t,
            n,
            i = eT ? "page" : "dialog",
            s = (e) =>
              e8() && null != tx && null != eN && null != eE && null != e.beginMessaging
                ? ((eH.current = tx.request_fingerprint),
                  e.beginMessaging({
                    accountId: eN,
                    userId: eE,
                    deviceId: (0, j.n)(),
                    request: tB,
                    response: { roomId: ev, messageId: e_, requestFingerprint: tx.request_fingerprint },
                  }))
                : Promise.reject(Error("Messaging verification is unavailable")),
            r = tB
          ;(eh[79] !== e_ || eh[80] !== ev
            ? ((e = { roomId: ev, messageId: e_ }), (eh[79] = e_), (eh[80] = ev), (eh[81] = e))
            : (e = eh[81]),
            eh[82] !== t9
              ? ((t = () => t9((0, h.Se)("decline", { "openai/userVerificationReason": "userDeclined" }))),
                (eh[82] = t9),
                (eh[83] = t))
              : (t = eh[83]),
            eh[84] !== tZ ||
            eh[85] !== nm ||
            eh[86] !== t4 ||
            eh[87] !== tn ||
            eh[88] !== ta ||
            eh[89] !== np ||
            eh[90] !== i ||
            eh[91] !== s ||
            eh[92] !== r ||
            eh[93] !== e ||
            eh[94] !== t
              ? ((n = (0, a.jsx)(tp, {
                  walletPresentation: i,
                  disabled: t4,
                  hidden: tZ,
                  beginVerification: s,
                  beforeAccept: tn,
                  conversationId: nm,
                  elicitation: r,
                  hostId: f.iwv,
                  messagingContext: e,
                  onDeny: t,
                  onOutcome: ta,
                  preserveRequestOnFailure: !0,
                  requestId: np,
                })),
                (eh[84] = tZ),
                (eh[85] = nm),
                (eh[86] = t4),
                (eh[87] = tn),
                (eh[88] = ta),
                (eh[89] = np),
                (eh[90] = i),
                (eh[91] = s),
                (eh[92] = r),
                (eh[93] = e),
                (eh[94] = t),
                (eh[95] = n))
              : (n = eh[95]),
            (ee = n))
          break
        }
        case void 0:
        case "browserAuth":
        case "unsupportedOpenAIForm": {
          let e
          ;(eh[96] !== eM ? ((e = (0, a.jsx)(tq, { children: eM })), (eh[96] = eM), (eh[97] = e)) : (e = eh[97]),
            (ee = e))
        }
      }
      if (null != nn && ("mcpToolCall" !== tF || (void 0 === tN && null == tO))) {
        let e,
          t,
          n,
          i = !eC && "mt-3"
        eh[98] !== i ? ((e = (0, o.A)("w-full min-w-0", i)), (eh[98] = i), (eh[99] = e)) : (e = eh[99])
        let s = eC ? eM : null,
          r = tD?.persist ?? tD?.action ?? nn
        return (
          eh[100] !== ee || eh[101] !== r
            ? ((t = (0, a.jsx)(ep, { outcome: r, children: ee })), (eh[100] = ee), (eh[101] = r), (eh[102] = t))
            : (t = eh[102]),
          eh[103] !== no || eh[104] !== e || eh[105] !== s || eh[106] !== t
            ? ((n = (0, a.jsxs)("div", { className: e, children: [s, t, no] })),
              (eh[103] = no),
              (eh[104] = e),
              (eh[105] = s),
              (eh[106] = t),
              (eh[107] = n))
            : (n = eh[107]),
          n
        )
      }
      eh[108] !== nl || eh[109] !== tO
        ? ((ea = null == nl ? void 0 : (tO ?? (0, a.jsx)(em, { outcome: nl.persist ?? nl.action }))),
          (eh[108] = nl),
          (eh[109] = tO),
          (eh[110] = ea))
        : (ea = eh[110])
      let ng = ea
      eh[111] !== nd || eh[112] !== eT || eh[113] !== ng || eh[114] !== nu || eh[115] !== tJ
        ? ((ei = function (e) {
            return eT
              ? (0, a.jsx)(R.n, {
                  presentation: nu,
                  title:
                    null != nd
                      ? (0, a.jsx)(v.A, {
                          id: "restricted.aeon.messaging.elicitation.closedApprovalTitle",
                          defaultMessage:
                            "{status, select, expired {This request has expired} other {This request has ended}}",
                          values: { status: tJ },
                        })
                      : ng,
                  children: e,
                })
              : e
          }),
          (eh[111] = nd),
          (eh[112] = eT),
          (eh[113] = ng),
          (eh[114] = nu),
          (eh[115] = tJ),
          (eh[116] = ei))
        : (ei = eh[116])
      let nf = ei
      if (!tZ && null != tx && !tx.can_respond && !t1) {
        let e, t
        return (
          eh[117] !== eM ? ((e = (0, a.jsx)(tq, { children: eM })), (eh[117] = eM), (eh[118] = e)) : (e = eh[118]),
          eh[119] !== nf || eh[120] !== e ? ((t = nf(e)), (eh[119] = nf), (eh[120] = e), (eh[121] = t)) : (t = eh[121]),
          t
        )
      }
      let nh = "review" === nu ? "gap-5" : "gap-2",
        nw = !eC && !tz && "mt-3"
      eh[122] !== nh || eh[123] !== nw
        ? ((es = (0, o.A)("flex w-full min-w-0 flex-col", nh, nw)), (eh[122] = nh), (eh[123] = nw), (eh[124] = es))
        : (es = eh[124])
      let nb = t4 && !nt && "generic" !== tF && "mcpToolCall" !== tF,
        nx = tZ && (ne || "walletEnrollment" === tF)
      return (
        eh[125] !== ee || eh[126] !== nb || eh[127] !== nx
          ? ((er = (0, a.jsx)("fieldset", { className: "min-w-0", disabled: nb, hidden: nx, children: ee })),
            (eh[125] = ee),
            (eh[126] = nb),
            (eh[127] = nx),
            (eh[128] = er))
          : (er = eh[128]),
        eh[129] !== ez || eh[130] !== tZ || eh[131] !== tz || eh[132] !== tm || eh[133] !== tx
          ? ((el = null != tx || tz || tm || tZ || null != ez ? null : (0, a.jsx)(q.y, {})),
            (eh[129] = ez),
            (eh[130] = tZ),
            (eh[131] = tz),
            (eh[132] = tm),
            (eh[133] = tx),
            (eh[134] = el))
          : (el = eh[134]),
        eh[135] !== eN ||
        eh[136] !== tF ||
        eh[137] !== eJ ||
        eh[138] !== tB ||
        eh[139] !== ni?.card?.last4 ||
        eh[140] !== e7 ||
        eh[141] !== G ||
        eh[142] !== eS ||
        eh[143] !== ns ||
        eh[144] !== tx
          ? ((eo =
              ns &&
              ("walletEnrollment" === tF
                ? (0, a.jsx)(tu, {
                    kind: "enrollment",
                    last4: ni?.card?.last4,
                    onShown: () => {
                      let e = eJ.current,
                        t = eS.get(_.o8)
                      return (
                        null != e &&
                        e.fingerprint === tx?.request_fingerprint &&
                        null != eN &&
                        null != t &&
                        !!e7() &&
                        ((0, F.P5)({
                          accountId: eN,
                          userId: t,
                          context: e.context,
                          assertRequestCurrent: () => {
                            if (!e7() || eS.get(_.o8) !== t) throw Error("Wallet enrollment account changed")
                          },
                        }),
                        !0)
                      )
                    },
                  })
                : (0, a.jsx)(tu, {
                    kind: "purchase",
                    status: G,
                    elicitation: tB?.kind === "userVerification" ? tB : void 0,
                  }))),
            (eh[135] = eN),
            (eh[136] = tF),
            (eh[137] = eJ),
            (eh[138] = tB),
            (eh[139] = ni?.card?.last4),
            (eh[140] = e7),
            (eh[141] = G),
            (eh[142] = eS),
            (eh[143] = ns),
            (eh[144] = tx),
            (eh[145] = eo))
          : (eo = eh[145]),
        eh[146] !== nc || eh[147] !== ng
          ? ((ed =
              nc &&
              (0, a.jsx)("p", {
                role: "status",
                className: "min-h-5 text-sm text-secondary",
                children:
                  null != ng &&
                  (0, a.jsx)(v.A, {
                    id: "restricted.aeon.messaging.elicitation.computerUse.responseSent",
                    defaultMessage: "<outcome>{decision}. </outcome>Response sent",
                    values: { decision: ng, outcome: tv },
                  }),
              })),
            (eh[146] = nc),
            (eh[147] = ng),
            (eh[148] = ed))
          : (ed = eh[148]),
        eh[149] !== tF ||
        eh[150] !== tZ ||
        eh[151] !== nd ||
        eh[152] !== nc ||
        eh[153] !== nl ||
        eh[154] !== tz ||
        eh[155] !== tg ||
        eh[156] !== tl ||
        eh[157] !== eT ||
        eh[158] !== no ||
        eh[159] !== tJ ||
        eh[160] !== tD ||
        eh[161] !== tE
          ? ((ec =
              nc ||
              !tZ ||
              (!eT && ("resolved" === tJ || "mcpToolCall" !== tF || null != tD || (tz && (null != tE || tl || tg))))
                ? null
                : (0, a.jsx)("p", {
                    role: "status",
                    className: null == nl ? "text-sm text-secondary" : "text-center text-base font-medium text-default",
                    children:
                      null != nd
                        ? (0, a.jsx)(A.z, {
                            color: null == no ? "primary" : "secondary",
                            size: "responsiveDialogAction",
                            to: (0, Y.xP)(nd),
                            children: (0, a.jsx)(v.A, {
                              id: "restricted.aeon.messaging.elicitation.returnToDot",
                              defaultMessage: "Return to your {dot}",
                              values: { dot: "dot" },
                            }),
                          })
                        : (0, a.jsx)(v.A, {
                            id: "restricted.aeon.messaging.elicitation.closedStatus",
                            defaultMessage:
                              "{status, select, applied {Your response was sent. You can return to your {dot}.} expired {This request has expired. Ask your {dot} for a new request.} other {This request has ended. Return to your {dot} for next steps.}}",
                            values: { status: tJ, dot: "dot" },
                          }),
                  })),
            (eh[149] = tF),
            (eh[150] = tZ),
            (eh[151] = nd),
            (eh[152] = nc),
            (eh[153] = nl),
            (eh[154] = tz),
            (eh[155] = tg),
            (eh[156] = tl),
            (eh[157] = eT),
            (eh[158] = no),
            (eh[159] = tJ),
            (eh[160] = tD),
            (eh[161] = tE),
            (eh[162] = ec))
          : (ec = eh[162]),
        eh[163] !== na ||
        eh[164] !== no ||
        eh[165] !== es ||
        eh[166] !== er ||
        eh[167] !== el ||
        eh[168] !== eo ||
        eh[169] !== ed ||
        eh[170] !== ec
          ? ((eg = (0, a.jsx)(I.i, {
              value: !1,
              children: (0, a.jsxs)("div", { className: es, children: [er, el, eo, ed, ec, no, na] }),
            })),
            (eh[163] = na),
            (eh[164] = no),
            (eh[165] = es),
            (eh[166] = er),
            (eh[167] = el),
            (eh[168] = eo),
            (eh[169] = ed),
            (eh[170] = ec),
            (eh[171] = eg))
          : (eg = eh[171]),
        eh[172] !== nf || eh[173] !== eg
          ? ((ef = nf(eg)), (eh[172] = nf), (eh[173] = eg), (eh[174] = ef))
          : (ef = eh[174]),
        ef
      )
    }
    function tv(e) {
      return (0, a.jsx)("span", { className: "sr-only", children: e })
    }
    function ty(e) {
      let { schema: t } = e
      return ((0, P.Hl)(t) && null != t["x-openai-input"].userOptions) || ((0, U.Pi)(t) && null != t.file)
    }
    function t_() {}
    function tj() {}
    function tI() {}
    function tA() {}
    function tk() {}
    function tM(e) {
      let t,
        n,
        s,
        r,
        o = (0, i.c)(11),
        { onRequest: d } = e
      o[0] !== d ? ((t = { mutationFn: d, retry: !1 }), (o[0] = d), (o[1] = t)) : (t = o[1])
      let { mutate: c, isPending: u, isSuccess: m, isError: p } = (0, l.n)(t)
      return (
        o[2] !== u || o[3] !== m || o[4] !== c
          ? ((n = m
              ? (0, a.jsx)("p", {
                  role: "status",
                  children: (0, a.jsx)(v.A, {
                    id: "restricted.aeon.messaging.elicitation.renewTransferSent",
                    defaultMessage: "Asked for a new approval",
                  }),
                })
              : (0, a.jsx)(A.$, {
                  color: "secondary",
                  disabled: u,
                  onClick: () => c(),
                  children: (0, a.jsx)(v.A, {
                    id: "restricted.aeon.messaging.elicitation.renewTransfer",
                    defaultMessage: "Request a new approval",
                  }),
                })),
            (o[2] = u),
            (o[3] = m),
            (o[4] = c),
            (o[5] = n))
          : (n = o[5]),
        o[6] !== p
          ? ((s =
              p &&
              (0, a.jsx)("p", {
                role: "status",
                children: (0, a.jsx)(v.A, {
                  id: "restricted.aeon.messaging.elicitation.renewTransferUnconfirmed",
                  defaultMessage: "Couldn\u2019t confirm the request. Check the task or try again.",
                }),
              })),
            (o[6] = p),
            (o[7] = s))
          : (s = o[7]),
        o[8] !== n || o[9] !== s
          ? ((r = (0, a.jsxs)("div", { children: [n, s] })), (o[8] = n), (o[9] = s), (o[10] = r))
          : (r = o[10]),
        r
      )
    }
    function tq(e) {
      let t,
        n,
        s = (0, i.c)(3),
        { children: r } = e
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)("p", {
              role: "status",
              className: "text-sm text-secondary",
              children: (0, a.jsx)(v.A, {
                id: "restricted.aeon.messaging.elicitation.unsupported",
                defaultMessage: "This request isn\u2019t supported in Messages yet",
              }),
            })),
            (s[0] = t))
          : (t = s[0]),
        s[1] !== r ? ((n = (0, a.jsxs)(a.Fragment, { children: [r, t] })), (s[1] = r), (s[2] = n)) : (n = s[2]),
        n
      )
    }
  },
  bqVn(e, t, n) {
    n.d(t, { N: () => H })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("RqCy"),
      r = n("Qj3r"),
      l = n("on57"),
      o = n("RmvK"),
      d = n("fo2r"),
      c = n("PGrW"),
      u = n("meUz"),
      m = n("AApV"),
      p = n("Uokk"),
      g = n("IDNd"),
      f = n("JaNR"),
      h = n("djpY"),
      w = n("NQxF"),
      b = n("Vqxd"),
      x = n("fCba"),
      v = n("aqd9"),
      y = n("RNul"),
      _ = n("TYK1"),
      j = n("fRky"),
      I = n("beb0"),
      A = n("hL0E"),
      k = n("tSEg"),
      M = n("hZax"),
      q = n("El6m"),
      C = n("bIvi"),
      S = n("zoXj"),
      R = n("QN5I"),
      T = n("ASxG"),
      N = n("Kwur"),
      D = n("bTKb"),
      E = n("OWtl"),
      P = n("VDGE"),
      U = n("Disi")
    let O = U.XU.extend({
        window_session_id: T.YjP().min(1),
        browser_window_id: T.YjP().min(1).optional(),
        browser_conversation_id: T.YjP().min(1),
        tab_id: T.YjP().min(1),
        provider_tab_id: T.YjP().min(1).nullish(),
        preview_url: T.OZ5({ protocol: /^https$/ }),
        handoff_reason: R.$v.shape.reason.nullish(),
        turn_ended: T.zMY(),
        cursor_turn_id: T.YjP().min(1).nullish(),
        cursor_sequence: T.aig().int().nonnegative().nullish(),
        cursor_position: T.Ikc({ x: T.aig(), y: T.aig() }).nullish(),
        viewport: T.Ikc({ width: T.aig().positive(), height: T.aig().positive() }).nullish(),
      }),
      $ = (0, d.T1)(
        E.u,
        (e, { externalSignal: t }) => {
          let n
          return null == e
            ? null
            : {
                target$: t(null, ({ set: t }) => {
                  let a,
                    i = 0
                  return (
                    (n = () => {
                      null == a &&
                        (a = (function (e, t, n) {
                          let { accountId: a, userId: i, roomId: s, messageId: r } = e
                          return N.Request.streamPost("/messaging/rooms/{room_id}/browser-activity/cursor", {
                            parameters: { path: { room_id: s }, query: { message_id: r } },
                            expectedIdentity: { accountId: a, userId: i },
                            additionalHeaders: { [u.zBc]: a, Accept: "application/x-ndjson" },
                            format: "ndjson",
                            onTransportClose: n,
                            onEvent: ({ data: n }) => {
                              let a = D.$i.safeParse(n).data?.payload
                              a?.conversation_id === e.conversationId &&
                                a.turn_id === e.turnId &&
                                a.tab_id === e.tabId &&
                                t(a)
                            },
                          })
                        })(
                          e,
                          (e) => {
                            e.sequence > i && ((i = e.sequence), t(e))
                          },
                          () => {
                            a = void 0
                          },
                        ))
                    })(),
                    () => {
                      ;((n = void 0), null != a && N.Request.cancelStream(a))
                    }
                  )
                }),
                onScreenshot: () => n?.(),
              }
        },
        { autoDispose: !0 },
      )
    var Y = n("RFBX"),
      L = n("AHrb"),
      B = n("q3j5")
    let F = (e) => {
      let t,
        n,
        s = (0, i.c)(8),
        { children: r, className: o, interactive: d, onClickCapture: c, ref: u } = e,
        m =
          d &&
          "isolate before:pointer-events-none before:absolute before:inset-0 before:-z-10 hover:before:bg-background-secondary-ghost-hover"
      return (
        s[0] !== o || s[1] !== m
          ? ((t = (0, l.A)(
              "incoming-message-surface flex max-w-full flex-col overflow-hidden font-sans",
              m,
              "frame-g671T4",
              o,
            )),
            (s[0] = o),
            (s[1] = m),
            (s[2] = t))
          : (t = s[2]),
        s[3] !== r || s[4] !== c || s[5] !== u || s[6] !== t
          ? ((n = (0, a.jsx)("div", { className: t, onClickCapture: c, ref: u, children: r })),
            (s[3] = r),
            (s[4] = c),
            (s[5] = u),
            (s[6] = t),
            (s[7] = n))
          : (n = s[7]),
        n
      )
    }
    function z(e) {
      let t,
        n,
        s,
        r,
        l = (0, i.c)(9)
      if (
        (l[0] !== e ? (({ dotName: t, ...n } = e), (l[0] = e), (l[1] = t), (l[2] = n)) : ((t = l[1]), (n = l[2])),
        "cdp" === n.provider)
      ) {
        let e
        ;(l[3] !== t || l[4] !== n.status
          ? ((e = (0, B.x)(t)
              ? (0, a.jsx)(p.A, {
                  id: "dots.browserUseCard.defaultSubtitle",
                  defaultMessage:
                    "{status, select, active {Using your {dot}\u2019s browser} other {Your {dot}\u2019s browser}}",
                  values: { status: n.status, dot: "dot" },
                })
              : (0, a.jsx)(p.A, {
                  id: "dots.browserUseCard.namedSubtitle",
                  defaultMessage:
                    "{status, select, active {Using {dotName}\u2019s browser} other {{dotName}\u2019s browser}}",
                  values: { status: n.status, dotName: t },
                })),
            (l[3] = t),
            (l[4] = n.status),
            (l[5] = e))
          : (e = l[5]),
          (s = e))
      }
      return (
        l[6] !== n || l[7] !== s
          ? ((r = (0, a.jsx)(L.Q, { ...n, Frame: F, subtitle: s })), (l[6] = n), (l[7] = s), (l[8] = r))
          : (r = l[8]),
        r
      )
    }
    var V = n("cJwP"),
      Q = n("zF9i")
    let G = (0, s.T1)(k.GD, (e) => ({ impression: { current: !1 }, source: (0, m.createRef)() }), { autoDispose: !0 }),
      K = (0, s.OP)(k.GD, (e, t, n) => e.signal$(null, null, { watched: n }), { autoDispose: !0 })
    function H(e) {
      var t, n, x, y, R, T, D, E, $, L
      let B,
        F,
        H,
        Z,
        X,
        ee,
        et,
        en,
        ea,
        ei,
        es,
        er,
        el,
        eo,
        ed,
        ec,
        eu,
        em,
        ep,
        eg,
        ef,
        eh = (0, i.c)(80),
        {
          accountId: ew,
          userId: eb,
          conversationId: ex,
          message: ev,
          orbitId: ey,
          reservePreviewOnMount: e_,
          rowRef: ej,
          signIn: eI,
        } = e,
        eA = (0, d.gh)(k.GD),
        ek = (0, M.Zj)("1806069734"),
        eM = (0, Q.M)(ej)
      eh[0] !== ew || eh[1] !== ev.id || eh[2] !== ev.roomId || eh[3] !== eb
        ? ((et = { accountId: ew, userId: eb, roomId: ev.roomId, messageId: ev.id }),
          (eh[0] = ew),
          (eh[1] = ev.id),
          (eh[2] = ev.roomId),
          (eh[3] = eb),
          (eh[4] = et))
        : (et = eh[4])
      let eq = et,
        { impression: eC, source: eS } = (0, s.uO)(G, eq),
        eR = (0, U.OD)(ev),
        eT = ev.messageMetadata?.browser_activity != null,
        {
          data: eN,
          isPending: eD,
          isPlaceholderData: eE,
        } = (0, r.I)({
          ...(function ({ accountId: e, userId: t, roomId: n, messageId: a, updatedAt: i, placement: s }) {
            let r = ["dot-browser-activity", e, t, n, s?.key ?? a, s?.provider_tab_id ?? void 0]
            return (0, S.j)({
              queryKey: [...r, a, i],
              placeholderData: (e, t) =>
                (s?.status === "handoff" || t?.queryKey[r.length] === a) && r.every((e, n) => e === t?.queryKey[n])
                  ? e
                  : void 0,
              queryFn: async ({ signal: s }) =>
                O.parse(
                  await N.Request.safeGet("/messaging/rooms/{room_id}/browser-activity", {
                    parameters: { path: { room_id: n }, query: { message_id: a, min_updated_at: i || void 0 } },
                    expectedIdentity: { accountId: e, userId: t },
                    additionalHeaders: { [u.zBc]: e },
                    signal: s,
                  }),
                ),
              retry: (e, t) => t instanceof P.fk && (409 === t.status ? e < 3 : 404 === t.status && 0 === e),
              gcTime: 0,
            })
          })({ ...eq, updatedAt: ev.updatedAt, placement: eR }),
          enabled: ek && eM && eT,
          staleTime: 3e5,
        }),
        eP = (0, I.M)(ev.id, ev.messageMetadata),
        {
          offer: eU,
          frame: eO,
          status: e$,
          turnEnded: eY,
          completedSignIn: eL,
          collapsed: eB,
        } = ((t = eN),
        (n = eE),
        (x = eP),
        (y = eR),
        (R = eI),
        (H =
          null == (F = (B = null == t || n) ? x : null) ||
          (null != t &&
            (null == t.provider || "cdp" === t.provider) &&
            F.connectionThreadId === t.window_session_id &&
            F.threadId === t.browser_conversation_id &&
            F.tabId === t.tab_id)
            ? t
            : void 0),
        (Z = B && (null != F || y?.status === "handoff") ? "handoff" : (H?.status ?? y?.status ?? "active")),
        (X = H?.turn_ended ?? ("active" !== Z && "handoff" !== Z)),
        (ee = R?.actions != null && y?.status === "completed" && "completed" === Z),
        { offer: F, frame: H, status: Z, turnEnded: X, completedSignIn: ee, collapsed: X && "handoff" !== Z && !ee }),
        eF = eO ?? (eB ? eR : null),
        ez = eF?.provider ?? "cdp",
        eV = "cdp" === ez,
        eQ = (0, d._U)(ek && eV ? _.jC : null, ey, { enabled: !1 })?.data?.display_name,
        eG = eO?.provider_tab_id ?? void 0,
        eK = (0, d.Ul)(eV && null != eO && !eB ? A.YA : null),
        eH = (0, d._U)("iab" === ez && null != eG ? !eB && w.z5 : void 0, { provider: ez, tabId: eG }),
        eJ = eV ? null != eK && eK === eO?.window_session_id : eH,
        eW =
          !eV || null == eO || (0, U.ph)(eO) || (eE && (0, U.ph)(eR))
            ? void 0
            : {
                threadId: (0, u.JXB)(eO.browser_conversation_id),
                connectionThreadId: (0, u.JXB)(eO.window_session_id),
                tabId: eO.tab_id,
                requestId: ev.id,
              },
        eZ = eU ?? eW,
        eX = null != eZ && (null != eU || eO?.status === "handoff")
      eh[5] !== ex || eh[6] !== ey
        ? ((en = { conversationId: ex, orbitId: ey }), (eh[5] = ex), (eh[6] = ey), (eh[7] = en))
        : (en = eh[7])
      let e0 = (0, d._U)(null == eZ ? null : j.u, en),
        e1 = (0, o.tF)(),
        e2 = (0, m.useContext)(g.Gc),
        { activeBrowserTabId: e3, isFloatingChatSurface: e4, isInsideOverlay: e5 } = (0, m.useContext)(q.zN),
        e6 = "iab" === ez && e4 && e5 && null != e3 && e3 === eG,
        [e7, e8] = (0, m.useState)(e2 && e_),
        [e9] = (0, m.useState)(e_),
        [te, tt] = (0, m.useState)(!1)
      eh[8] === Symbol.for("react.memo_cache_sentinel") ? ((ea = (e) => (0, v.d)(e, tt)), (eh[8] = ea)) : (ea = eh[8])
      let tn = (0, C.K)(ea),
        ta = eV && null != eO && "active" === e$,
        ti = ek && null != eW && ((ta && !eY) || eL),
        ts = (function (e, t, n) {
          let a,
            r,
            l,
            o = (0, i.c)(10),
            u = (0, d.gh)(k.GD)
          o[0] !== e || o[1] !== t?.browser_conversation_id || o[2] !== t?.tab_id
            ? ((a = JSON.stringify([e, t?.browser_conversation_id, t?.tab_id])),
              (o[0] = e),
              (o[1] = t?.browser_conversation_id),
              (o[2] = t?.tab_id),
              (o[3] = a))
            : (a = o[3])
          let m = a,
            p = (0, s.WT)(n ? K : null, m),
            g = (0, c.No)(p),
            f = null != g && g.pointer === t?.preview_url ? g : null
          if (null != p)
            return (
              o[4] !== m || o[5] !== u
                ? ((r = (e) => u.resolve(K, m).set(e)), (o[4] = m), (o[5] = u), (o[6] = r))
                : (r = o[6]),
              o[7] !== f || o[8] !== r
                ? ((l = { frame: f, remember: r }), (o[7] = f), (o[8] = r), (o[9] = l))
                : (l = o[9]),
              l
            )
        })(eq, eO, ti),
        tr = ts?.frame,
        tl = eO?.browser_conversation_id ?? "",
        to = eO?.tab_id ?? ""
      eh[9] !== ew || eh[10] !== ev.roomId || eh[11] !== ey || eh[12] !== tl || eh[13] !== to || eh[14] !== eb
        ? ((ei = { accountId: ew, userId: eb, roomId: ev.roomId, orbitId: ey, threadId: tl, tabId: to }),
          (eh[9] = ew),
          (eh[10] = ev.roomId),
          (eh[11] = ey),
          (eh[12] = tl),
          (eh[13] = to),
          (eh[14] = eb),
          (eh[15] = ei))
        : (ei = eh[15])
      let td = ei,
        tc = (0, d._U)(ti ? Y.my : null, td),
        tu = null != eI && null == eI.actions,
        tm = null != tc && !tu,
        tp = e9 ? eS : void 0
      eh[16] !== ev.id || eh[17] !== tu || eh[18] !== eA || eh[19] !== eI || eh[20] !== eS
        ? ((es = (e) => {
            if (null == e || null == eI) return
            let t = () => eI.claim(ev.id)
            return tu ? t() : (0, f.j)(eA, eS.current, e, t)
          }),
          (eh[16] = ev.id),
          (eh[17] = tu),
          (eh[18] = eA),
          (eh[19] = eI),
          (eh[20] = eS),
          (eh[21] = es))
        : (es = eh[21])
      let tg = (0, C.K)(es),
        tf = (0, d.Ul)(!!ek && !!ta && !tm && !!e1 && !!e2 && !!te && !eJ && b.ev)
      if (
        null != eI &&
        (null == eW ||
          "handoff" === e$ ||
          ((T = eI),
          (D = eR),
          (E = eO),
          ($ = tc),
          (L = eE),
          null == E ||
            D?.frame_tab !== E.tab_id ||
            D.frame.browser_conversation_id !== E.browser_conversation_id ||
            (null != E.browser_window_id && D.frame.browser_window_id !== E.browser_window_id) ||
            (null == T.actions ? null != $ && $ !== T.messageId : !!L || $ !== T.messageId)))
      )
        return eI.actions?.fallback ?? null
      if (!ek) return null == eP ? null : (0, a.jsx)(V.v, { conversationId: ex, message: ev, orbitId: ey })
      if (null == eO && null == eU && (null == eR || !eD || (!e9 && eB))) {
        let e
        return (
          eh[22] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("div", { className: "min-h-px" })), (eh[22] = e))
            : (e = eh[22]),
          e
        )
      }
      eh[23] !== ev.attachments || eh[24] !== ev.preview || eh[25] !== ev.text
        ? ((er = "" !== ev.text.trim() || "" !== ev.preview.trim() || ev.attachments.length > 0),
          (eh[23] = ev.attachments),
          (eh[24] = ev.preview),
          (eh[25] = ev.text),
          (eh[26] = er))
        : (er = eh[26])
      let th = er,
        tw = (e) => {
          if (null == eZ) return
          let t = eX || (!tu && null != (0, Y.U4)(eA, td))
          ;(0, j.q)(eA, t ? { handoff: eZ, takeOver: t, onOpenResult: e } : { focusTab: eZ, onOpenResult: e })
        },
        tb = "handoff" === e$ ? eF?.activity_title : (eF?.completion_summary ?? eF?.activity_title),
        tx = eB ? J : null,
        tv = null != eI ? tg : tp,
        ty = (!th && null == eI) || void 0,
        t_ = tu && "mb-1",
        tj = null == eI && th && (eR?.status === "handoff" || null != eP ? "mb-3" : "mt-3")
      eh[27] !== t_ || eh[28] !== tj
        ? ((el = (0, l.A)("w-fit max-w-full", t_, tj)), (eh[27] = t_), (eh[28] = tj), (eh[29] = el))
        : (el = eh[29])
      let tI = eI?.actions?.card,
        tA = null == eO ? void 0 : { productExperience: "dots" },
        tk = e7 && e2 && !eY && "handoff" !== e$
      eh[30] === Symbol.for("react.memo_cache_sentinel") ? ((eo = () => e8(!1)), (eh[30] = eo)) : (eo = eh[30])
      let tM =
          eR?.provider === "chrome" && (null == eO || eO.browser_window_id === eR.frame.browser_window_id)
            ? eR.browser_family
            : void 0,
        tq = eO?.tab_id,
        tC = tm ? "handoff" : e$
      ;(eh[31] !== e6
        ? ((ed = e6
            ? (0, a.jsx)(p.A, {
                id: "dots.browserUseCard.openInCurrentTab",
                defaultMessage: "Browser open in this tab",
              })
            : void 0),
          (eh[31] = e6),
          (eh[32] = ed))
        : (ed = eh[32]),
        eh[33] !== tb || eh[34] !== tm
          ? ((ec = tm
              ? (0, a.jsx)(p.A, { id: "orbit.browserActivity.pendingSignIn", defaultMessage: "Sign in to continue" })
              : tb),
            (eh[33] = tb),
            (eh[34] = tm),
            (eh[35] = ec))
          : (ec = eh[35]),
        eh[36] !== e0 || eh[37] !== tw
          ? ((eu = null == e0 ? null : { label: e0, onClick: tw }), (eh[36] = e0), (eh[37] = tw), (eh[38] = eu))
          : (eu = eh[38]),
        eh[39] !== eX || eh[40] !== eO?.handoff_reason || eh[41] !== eV || eh[42] !== e$
          ? ((em = "handoff" === e$ && (!eV || eX) ? { reason: eO?.handoff_reason ?? void 0 } : void 0),
            (eh[39] = eX),
            (eh[40] = eO?.handoff_reason),
            (eh[41] = eV),
            (eh[42] = e$),
            (eh[43] = em))
          : (em = eh[43]))
      let tS = ta ? tn : void 0,
        tR = null == tr ? void 0 : tr.width / tr.height
      return (
        eh[44] !== eq ||
        eh[45] !== eO ||
        eh[46] !== eJ ||
        eh[47] !== tx ||
        eh[48] !== ts ||
        eh[49] !== tf ||
        eh[50] !== eM
          ? ((ep =
              null == eO
                ? tx
                : (e) =>
                    (0, a.jsx)(h.BrowserUsePreview, {
                      pointer: eO.preview_url,
                      retention: ts,
                      imageSrc: eM && !eJ ? eO.preview_url : null,
                      isError: !1,
                      metadata: eO,
                      onAspectRatioChange: e,
                      renderOverlay: (e) => {
                        let { metadata: t, width: n, height: i, pointer: s } = e,
                          r = s === eO.preview_url ? eO : t
                        return tf &&
                          r?.cursor_sequence != null &&
                          r.browser_conversation_id === eO.browser_conversation_id &&
                          r.cursor_turn_id === eO.cursor_turn_id &&
                          r.tab_id === eO.tab_id &&
                          n > 0 &&
                          i > 0
                          ? (0, a.jsx)(
                              W,
                              { card: eq, frame: r, width: n, height: i },
                              JSON.stringify([r.browser_conversation_id, r.cursor_turn_id, r.tab_id]),
                            )
                          : null
                      },
                    })),
            (eh[44] = eq),
            (eh[45] = eO),
            (eh[46] = eJ),
            (eh[47] = tx),
            (eh[48] = ts),
            (eh[49] = tf),
            (eh[50] = eM),
            (eh[51] = ep))
          : (ep = eh[51]),
        eh[52] !== z ||
        eh[53] !== eB ||
        eh[54] !== eQ ||
        eh[55] !== eC ||
        eh[56] !== eJ ||
        eh[57] !== ez ||
        eh[58] !== eG ||
        eh[59] !== tI ||
        eh[60] !== tA ||
        eh[61] !== tk ||
        eh[62] !== eo ||
        eh[63] !== tM ||
        eh[64] !== tq ||
        eh[65] !== tC ||
        eh[66] !== ed ||
        eh[67] !== ec ||
        eh[68] !== eu ||
        eh[69] !== em ||
        eh[70] !== tS ||
        eh[71] !== tR ||
        eh[72] !== ep ||
        eh[73] !== eY
          ? ((eg = (0, a.jsx)(z, {
              signIn: tI,
              impressionReportedRef: eC,
              dotName: eQ,
              analytics: tA,
              animateEntrance: tk,
              onEntranceAnimationEnd: eo,
              provider: ez,
              browserFamily: tM,
              tabId: tq,
              providerTabId: eG,
              status: tC,
              turnEnded: eY,
              collapsed: eB,
              showPanelPlaceholder: eJ,
              panelPlaceholderLabel: ed,
              title: ec,
              action: eu,
              handoff: em,
              previewRef: tS,
              initialPreviewAspectRatio: tR,
              preview: ep,
            })),
            (eh[52] = z),
            (eh[53] = eB),
            (eh[54] = eQ),
            (eh[55] = eC),
            (eh[56] = eJ),
            (eh[57] = ez),
            (eh[58] = eG),
            (eh[59] = tI),
            (eh[60] = tA),
            (eh[61] = tk),
            (eh[62] = eo),
            (eh[63] = tM),
            (eh[64] = tq),
            (eh[65] = tC),
            (eh[66] = ed),
            (eh[67] = ec),
            (eh[68] = eu),
            (eh[69] = em),
            (eh[70] = tS),
            (eh[71] = tR),
            (eh[72] = ep),
            (eh[73] = eY),
            (eh[74] = eg))
          : (eg = eh[74]),
        eh[75] !== ty || eh[76] !== el || eh[77] !== eg || eh[78] !== tv
          ? ((ef = (0, a.jsx)("div", { ref: tv, "data-orbit-browser-only": ty, className: el, children: eg })),
            (eh[75] = ty),
            (eh[76] = el),
            (eh[77] = eg),
            (eh[78] = tv),
            (eh[79] = ef))
          : (ef = eh[79]),
        ef
      )
    }
    function J() {
      return (0, a.jsx)(y.y, { className: "icon-sm", containerClassName: "absolute inset-0 m-auto text-secondary" })
    }
    function W(e) {
      let t,
        n,
        r,
        l,
        o = (0, i.c)(17),
        { card: c, frame: u, width: p, height: g } = e
      o[0] !== c || o[1] !== u.browser_conversation_id || o[2] !== u.cursor_turn_id || o[3] !== u.tab_id
        ? ((t =
            null != u.cursor_turn_id
              ? { ...c, conversationId: u.browser_conversation_id, turnId: u.cursor_turn_id, tabId: u.tab_id }
              : null),
          (o[0] = c),
          (o[1] = u.browser_conversation_id),
          (o[2] = u.cursor_turn_id),
          (o[3] = u.tab_id),
          (o[4] = t))
        : (t = o[4])
      let f = t,
        h = (0, s.uO)($, f),
        w = (0, d.Ul)(h?.target$ ?? null)
      ;(o[5] !== h ? ((n = () => h?.onScreenshot()), (o[5] = h), (o[6] = n)) : (n = o[6]),
        o[7] !== h || o[8] !== u.preview_url
          ? ((r = [h, u.preview_url]), (o[7] = h), (o[8] = u.preview_url), (o[9] = r))
          : (r = o[9]),
        (0, m.useEffect)(n, r))
      let b = null != w && w.sequence >= (u.cursor_sequence ?? 0) ? w : (u.cursor_position ?? void 0),
        v = u.viewport?.width ?? p,
        y = u.viewport?.height ?? g
      return (
        o[10] !== u.browser_conversation_id || o[11] !== g || o[12] !== b || o[13] !== v || o[14] !== y || o[15] !== p
          ? ((l = (0, a.jsx)(x.U, {
              conversationId: u.browser_conversation_id,
              position: b,
              animate: !0,
              viewportWidth: v,
              viewportHeight: y,
              imageWidth: p,
              imageHeight: g,
            })),
            (o[10] = u.browser_conversation_id),
            (o[11] = g),
            (o[12] = b),
            (o[13] = v),
            (o[14] = y),
            (o[15] = p),
            (o[16] = l))
          : (l = o[16]),
        l
      )
    }
  },
  cJwP(e, t, n) {
    n.d(t, { v: () => p })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("fo2r"),
      r = n("ygO2"),
      l = n("bVeK"),
      o = n("tSEg"),
      d = n("xFOT"),
      c = n("fRky")
    function u(e) {
      let t,
        n,
        u,
        m,
        p,
        g,
        f = (0, i.c)(15),
        { conversationId: h, handoff: w, orbitId: b } = e,
        x = (0, s.gh)(o.GD)
      f[0] !== h || f[1] !== b
        ? ((t = { conversationId: h, orbitId: b }), (f[0] = h), (f[1] = b), (f[2] = t))
        : (t = f[2])
      let v = (0, s._U)(c.u, t),
        y = (0, s.Ul)(null != v ? d.J : null)
      return null == v
        ? null
        : (f[3] !== w || f[4] !== x
            ? ((n = () => (0, c.q)(x, { handoff: w })), (f[3] = w), (f[4] = x), (f[5] = n))
            : (n = f[5]),
          f[6] !== y ? ((u = y ? (0, a.jsx)(l.b1_, {}) : (0, a.jsx)(l.Som, {})), (f[6] = y), (f[7] = u)) : (u = f[7]),
          f[8] !== v
            ? ((m = (0, a.jsx)("span", {
                className: "flex-1 text-start wrap-anywhere whitespace-normal",
                children: v,
              })),
              (f[8] = v),
              (f[9] = m))
            : (m = f[9]),
          f[10] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, a.jsx)(l.uM3, {})), (f[10] = p)) : (p = f[10]),
          f[11] !== n || f[12] !== u || f[13] !== m
            ? ((g = (0, a.jsxs)(r.$, {
                className: "w-fit max-w-full gap-2",
                color: "secondary",
                radius: "full",
                size: "large",
                onClick: n,
                children: [u, m, p],
              })),
              (f[11] = n),
              (f[12] = u),
              (f[13] = m),
              (f[14] = g))
            : (g = f[14]),
          g)
    }
    var m = n("beb0")
    function p(e) {
      let t,
        n,
        s = (0, i.c)(7),
        { conversationId: r, message: l, orbitId: o } = e
      s[0] !== l.id || s[1] !== l.messageMetadata
        ? ((t = (0, m.M)(l.id, l.messageMetadata)), (s[0] = l.id), (s[1] = l.messageMetadata), (s[2] = t))
        : (t = s[2])
      let d = t
      return (
        s[3] !== r || s[4] !== d || s[5] !== o
          ? ((n =
              null == d
                ? null
                : (0, a.jsx)("div", {
                    className: "mt-3 empty:hidden",
                    children: (0, a.jsx)(u, { conversationId: r, handoff: d, orbitId: o }),
                  })),
            (s[3] = r),
            (s[4] = d),
            (s[5] = o),
            (s[6] = n))
          : (n = s[6]),
        n
      )
    }
  },
  SOIp(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("on57"),
      r = n("jEN2"),
      l = n("bVeK"),
      o = n("RNul"),
      d = n("nLCn")
    n.d(
      t,
      {},
      {
        E: function (e) {
          let t,
            n,
            c = (0, i.c)(20),
            {
              label: u,
              variant: m,
              options: p,
              disabled: g,
              disabledOptions: f,
              buttonDataAttributes: h,
              selected: w,
              pending: b,
              onChoose: x,
            } = e,
            v = void 0 === m ? "choice" : m
          if (
            c[0] !== h ||
            c[1] !== g ||
            c[2] !== f ||
            c[3] !== x ||
            c[4] !== p ||
            c[5] !== b ||
            c[6] !== w ||
            c[7] !== v
          ) {
            let e
            ;(c[9] !== h || c[10] !== g || c[11] !== f || c[12] !== x || c[13] !== b || c[14] !== w || c[15] !== v
              ? ((e = (e, t) => {
                  let n = w === t,
                    i = b === t && null == w,
                    c = n || i,
                    u = g || f?.includes(t) === !0
                  return (0, a.jsxs)(
                    d.TY,
                    {
                      align: "permission" === v ? "center" : "start",
                      variant: v,
                      disabled: u,
                      disabledAppearance: c ? "unchanged" : "dimmed",
                      "aria-pressed": n,
                      "aria-busy": i || void 0,
                      ...h?.[t],
                      "data-option-picker-choice": !0,
                      onClick: (e) => {
                        let n = e.currentTarget
                        x(t, n).then((e) => {
                          e && (document.activeElement === n || document.activeElement === document.body) && (0, r.xJ)()
                        })
                      },
                      children: [
                        "permission" === v && (0, a.jsx)("span", { className: "w-4 shrink-0", "aria-hidden": "true" }),
                        (0, a.jsx)("span", {
                          className: "message-bubble-label min-w-0 flex-1 wrap-anywhere whitespace-normal text-inherit",
                          children: e,
                        }),
                        (0, a.jsx)("span", {
                          className: (0, s.A)("flex shrink-0", !c && "invisible"),
                          "aria-hidden": "true",
                          children: i ? (0, a.jsx)(o.y, { as: "span", className: "size-4" }) : (0, a.jsx)(l.ALZ, {}),
                        }),
                      ],
                    },
                    t,
                  )
                }),
                (c[9] = h),
                (c[10] = g),
                (c[11] = f),
                (c[12] = x),
                (c[13] = b),
                (c[14] = w),
                (c[15] = v),
                (c[16] = e))
              : (e = c[16]),
              (t = p.map(e)),
              (c[0] = h),
              (c[1] = g),
              (c[2] = f),
              (c[3] = x),
              (c[4] = p),
              (c[5] = b),
              (c[6] = w),
              (c[7] = v),
              (c[8] = t))
          } else t = c[8]
          return (
            c[17] !== u || c[18] !== t
              ? ((n = (0, a.jsx)("div", {
                  className: "grid w-full min-w-0 gap-1",
                  role: "group",
                  "aria-label": u,
                  tabIndex: -1,
                  children: t,
                })),
                (c[17] = u),
                (c[18] = t),
                (c[19] = n))
              : (n = c[19]),
            n
          )
        },
      },
    )
  },
  nLCn(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("JyQW"),
      r = n("on57"),
      l = n("AApV"),
      o = n("hV6B"),
      d = n("CSxw"),
      c = n("IHfm"),
      u = n("Qr2V"),
      m = n("ygO2")
    let p = "w-full gap-2 bg-surface px-3 wrap-anywhere text-default dark:bg-text/5"
    function g(e) {
      let t,
        n,
        s,
        u,
        m,
        p,
        g,
        f,
        h,
        w,
        b,
        x,
        v,
        y,
        _ = (0, i.c)(30)
      _[0] !== e
        ? (({ children: t, className: n, embedded: u, widePrompt: f, compact: s, variant: g, prompt: m, ...p } = e),
          (_[0] = e),
          (_[1] = t),
          (_[2] = n),
          (_[3] = s),
          (_[4] = u),
          (_[5] = m),
          (_[6] = p),
          (_[7] = g),
          (_[8] = f))
        : ((t = _[1]), (n = _[2]), (s = _[3]), (u = _[4]), (m = _[5]), (p = _[6]), (g = _[7]), (f = _[8]))
      let j = (0, l.useContext)(c.r),
        I = u ?? j
      _[9] === Symbol.for("react.memo_cache_sentinel") ? ((h = (0, d.NN)()), (_[9] = h)) : (h = _[9])
      let A = h
      if (_[10] !== n || _[11] !== s || _[12] !== I || _[13] !== m || _[14] !== p || _[15] !== g || _[16] !== f) {
        let e = "w-64 gap-2 p-2"
        ;(null != m
          ? (e = (0, r.A)(f ? "w-100" : "w-75", "gap-2.5 p-2.5"))
          : s
            ? (e = "w-50 gap-2.5 p-2")
            : "sign-in" === g && (e = "w-[301px] gap-2 p-4"),
          (w = p),
          (b = (0, r.A)(
            "flex max-w-full min-w-0 flex-col rounded-[calc(var(--spacing)*4.5)] text-base text-default",
            e,
            !A && !I && "bg-text/5 dark:bg-text/8",
            n,
          )),
          (_[10] = n),
          (_[11] = s),
          (_[12] = I),
          (_[13] = m),
          (_[14] = p),
          (_[15] = g),
          (_[16] = f),
          (_[17] = w),
          (_[18] = b))
      } else ((w = _[17]), (b = _[18]))
      let k = s ? "compact" : (g ?? !0)
      ;(_[19] !== m
        ? ((x =
            null != m &&
            (0, a.jsx)("div", {
              className:
                "px-0.75 py-px wrap-anywhere [--codex-chat-font-size:var(--codex-chat-font-size-override,var(--text-base))]",
              children: m,
            })),
          (_[19] = m),
          (_[20] = x))
        : (x = _[20]),
        _[21] !== t || _[22] !== w || _[23] !== b || _[24] !== k || _[25] !== x
          ? ((v = (0, a.jsxs)("div", {
              ...w,
              className: b,
              "data-dot-request-card": k,
              "data-avatar-overlay-foreground": A || void 0,
              children: [x, t],
            })),
            (_[21] = t),
            (_[22] = w),
            (_[23] = b),
            (_[24] = k),
            (_[25] = x),
            (_[26] = v))
          : (v = _[26]))
      let M = v
      return (
        _[27] !== M || _[28] !== I
          ? ((y = A && !I ? (0, a.jsx)(o.yl, { variant: "transcript-card", children: M }) : M),
            (_[27] = M),
            (_[28] = I),
            (_[29] = y))
          : (y = _[29]),
        y
      )
    }
    function f(e) {
      let t,
        n,
        s,
        l,
        o,
        d,
        c = (0, i.c)(17),
        { icon: u, title: m, description: p, truncate: g } = e
      c[0] !== u
        ? ((t =
            null != u &&
            (0, a.jsx)("span", {
              className:
                "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand-logo-background text-brand-logo-foreground in-data-[dot-request-card=sign-in]:size-11",
              children: u,
            })),
          (c[0] = u),
          (c[1] = t))
        : (t = c[1])
      let f = g && "truncate"
      c[2] !== f
        ? ((n = (0, r.A)("in-data-[dot-request-card=compact]:font-medium", f)), (c[2] = f), (c[3] = n))
        : (n = c[3])
      let h = g || void 0
      return (
        c[4] !== n || c[5] !== h || c[6] !== m
          ? ((s = (0, a.jsx)("div", { className: n, "data-tooltip-enablement-target": h, children: m })),
            (c[4] = n),
            (c[5] = h),
            (c[6] = m),
            (c[7] = s))
          : (s = c[7]),
        c[8] !== p || c[9] !== g
          ? ((l =
              null != p &&
              (0, a.jsx)("div", {
                className: (0, r.A)(
                  "text-sm text-tertiary in-data-[dot-request-card=compact]:text-xs",
                  g && "truncate",
                ),
                children: p,
              })),
            (c[8] = p),
            (c[9] = g),
            (c[10] = l))
          : (l = c[10]),
        c[11] !== s || c[12] !== l
          ? ((o = (0, a.jsxs)("div", { className: "min-w-0 flex-1 break-words", children: [s, l] })),
            (c[11] = s),
            (c[12] = l),
            (c[13] = o))
          : (o = c[13]),
        c[14] !== t || c[15] !== o
          ? ((d = (0, a.jsxs)("div", {
              className:
                "flex min-w-0 items-center gap-2 in-data-[dot-request-card=sign-in]:mb-2 in-data-[dot-request-card=sign-in]:gap-3",
              children: [t, o],
            })),
            (c[14] = t),
            (c[15] = o),
            (c[16] = d))
          : (d = c[16]),
        d
      )
    }
    n.d(
      t,
      {},
      {
        K5: function (e) {
          let t,
            n,
            l,
            o,
            d,
            c,
            u,
            m,
            p,
            h,
            w,
            b,
            x,
            v,
            y,
            _,
            j = (0, i.c)(35)
          ;(j[0] !== e
            ? (({
                icon: l,
                title: u,
                subtitle: c,
                trailing: m,
                primaryAction: o,
                footer: n,
                truncate: p,
                className: t,
                ...d
              } = e),
              (j[0] = e),
              (j[1] = t),
              (j[2] = n),
              (j[3] = l),
              (j[4] = o),
              (j[5] = d),
              (j[6] = c),
              (j[7] = u),
              (j[8] = m),
              (j[9] = p))
            : ((t = j[1]),
              (n = j[2]),
              (l = j[3]),
              (o = j[4]),
              (d = j[5]),
              (c = j[6]),
              (u = j[7]),
              (m = j[8]),
              (p = j[9])),
            j[10] !== l || j[11] !== c || j[12] !== u || j[13] !== p
              ? ((h = (0, a.jsx)(f, { icon: l, title: u, description: c, truncate: p })),
                (j[10] = l),
                (j[11] = c),
                (j[12] = u),
                (j[13] = p),
                (j[14] = h))
              : (h = j[14]),
            j[15] !== o || j[16] !== h
              ? ((w = (0, a.jsxs)("div", {
                  className: "group/resource-card min-w-0 flex-1 rounded-[inherit]",
                  children: [o, h],
                })),
                (j[15] = o),
                (j[16] = h),
                (j[17] = w))
              : (w = j[17]))
          let I = w,
            A = null != o && "relative"
          return (
            j[18] !== t || j[19] !== A ? ((b = (0, r.A)(A, t)), (j[18] = t), (j[19] = A), (j[20] = b)) : (b = j[20]),
            j[21] !== I || j[22] !== u || j[23] !== p
              ? ((x = p ? (0, a.jsx)(s.m, { content: u, enabledWhen: "target-overflows", children: I }) : I),
                (j[21] = I),
                (j[22] = u),
                (j[23] = p),
                (j[24] = x))
              : (x = j[24]),
            j[25] !== m
              ? ((v =
                  null != m &&
                  (0, a.jsx)("div", { className: "flex min-w-8 shrink-0 items-center justify-center", children: m })),
                (j[25] = m),
                (j[26] = v))
              : (v = j[26]),
            j[27] !== x || j[28] !== v
              ? ((y = (0, a.jsxs)("div", {
                  className: "flex min-w-0 items-center gap-2 rounded-[inherit]",
                  children: [x, v],
                })),
                (j[27] = x),
                (j[28] = v),
                (j[29] = y))
              : (y = j[29]),
            j[30] !== n || j[31] !== d || j[32] !== b || j[33] !== y
              ? ((_ = (0, a.jsxs)(g, { ...d, className: b, children: [y, n] })),
                (j[30] = n),
                (j[31] = d),
                (j[32] = b),
                (j[33] = y),
                (j[34] = _))
              : (_ = j[34]),
            _
          )
        },
        R9: g,
        TY: function (e) {
          let t,
            n,
            s,
            l,
            o,
            d,
            c = (0, i.c)(14)
          c[0] !== e
            ? (({ align: s, variant: l, className: t, ...n } = e),
              (c[0] = e),
              (c[1] = t),
              (c[2] = n),
              (c[3] = s),
              (c[4] = l))
            : ((t = c[1]), (n = c[2]), (s = c[3]), (l = c[4]))
          let u = void 0 === l ? "action" : l,
            g = "review" === u && "border border-default",
            f = "choice" === u ? "rounded-[calc(var(--spacing)*2.5)]" : "rounded-xl",
            h =
              "choice" === u || "permission" === u
                ? "min-h-8 py-1"
                : "min-h-9 py-2 in-data-[dot-request-card=compact]:min-h-8 in-data-[dot-request-card=compact]:py-1",
            w = "start" === (void 0 === s ? "center" : s) ? "justify-start text-start" : "justify-center text-center"
          return (
            c[5] !== t || c[6] !== g || c[7] !== f || c[8] !== h || c[9] !== w
              ? ((o = (0, r.A)(p, g, f, h, "text-base enabled:hover:bg-text/10", w, t)),
                (c[5] = t),
                (c[6] = g),
                (c[7] = f),
                (c[8] = h),
                (c[9] = w),
                (c[10] = o))
              : (o = c[10]),
            c[11] !== n || c[12] !== o
              ? ((d = (0, a.jsx)(m.$, {
                  ...n,
                  unstyled: !0,
                  allowShrink: !0,
                  size: "conversationFollowupStacked",
                  className: o,
                })),
                (c[11] = n),
                (c[12] = o),
                (c[13] = d))
              : (d = c[13]),
            d
          )
        },
        UX: function (e) {
          let t,
            n,
            s = (0, i.c)(3)
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, r.A)(
                  p,
                  "group flex min-h-9 cursor-interaction items-center rounded-[calc(var(--spacing)*2.5)] py-2 text-start text-sm hover:bg-text/10 focus-within:ring-2 focus-within:ring-ring",
                )),
                (s[0] = t))
              : (t = s[0]),
            s[1] !== e ? ((n = (0, a.jsx)(u._v, { ...e, className: t })), (s[1] = e), (s[2] = n)) : (n = s[2]),
            n
          )
        },
        Uu: f,
      },
    )
  },
  zF9i(e, t, n) {
    var a = n("niyd"),
      i = n("AApV")
    function s() {
      return "function" != typeof IntersectionObserver
    }
    n.d(
      t,
      {},
      {
        M: function (e, t) {
          let n,
            r,
            l,
            o = (0, a.c)(6)
          o[0] !== t ? ((n = void 0 === t ? {} : t), (o[0] = t), (o[1] = n)) : (n = o[1])
          let { rootSelector: d } = n,
            [c, u] = (0, i.useState)(s)
          return (
            o[2] !== e || o[3] !== d
              ? ((r = () => {
                  let t = e.current
                  if (!t || "function" != typeof IntersectionObserver) return
                  let n = new IntersectionObserver(
                    (e) => {
                      u(e.at(-1)?.isIntersecting ?? !1)
                    },
                    { root: d ? t.closest(d) : null, rootMargin: "100% 0px" },
                  )
                  return (n.observe(t), () => n.disconnect())
                }),
                (l = [e, d]),
                (o[2] = e),
                (o[3] = d),
                (o[4] = r),
                (o[5] = l))
              : ((r = o[4]), (l = o[5])),
            (0, i.useEffect)(r, l),
            c
          )
        },
      },
    )
  },
  DiEz(e, t, n) {
    var a = n("yi0u"),
      i = n("G4E3"),
      s = n("NRIv"),
      r = n("vJOD"),
      l = n("H5Qk"),
      o = n("ASxG")
    let d = "<page-checkbox-context>\nYour owner saved an edit to a Page checkbox assigned to you.\n",
      c = "\n</page-checkbox-context>",
      u = `${c}

## Committed checkbox wording
`,
      m =
        /^Page block: \[Open on Page\]\((page:\/\/[^\s)]+)\)\nAssignment ID: ([\w-]+)\nStatus when saved: (open|done)(?:\n|$)/u,
      p = o.uRe(),
      g = (0, l.zR)({ id: "codex.pages.assigned.openOnPage", defaultMessage: "Open on Page" }),
      f = (0, l.YK)({
        open: {
          id: "codex.pages.assigned.dotMessage.openTaskUpdate",
          defaultMessage: "Your assigned Page task is open",
        },
        done: {
          id: "codex.pages.assigned.dotMessage.completedTaskUpdate",
          defaultMessage: "Your assigned Page task is marked done",
        },
      })
    n.d(
      t,
      {},
      {
        D1: function (e, t, n) {
          return `Do the user request below, using [this Page](page://${e}) and comment thread ${t} as context. The original comment message is ${n}.`
        },
        VM: function (e, t, n) {
          let a = `${s.l8}${e}${s.dW.trimEnd()}`,
            i =
              null == n
                ? a
                : `${a}

${s.Qf}

${(0, r.tL)(n, 1)}`
          return void 0 === t
            ? i
            : `${i}
${s.dt}${t}`
        },
        oC: function (e) {
          if (!e.startsWith(d)) return (0, s.TF)(e)
          let t = e.indexOf(c, d.length)
          if (-1 === t) return null
          let n = e.slice(d.length, t),
            r = m.exec(n)
          if (null == r) return null
          let [, l, o, h] = r,
            w = (0, i.I0)(l)
          if (w?.kind !== "page" || null == w.blockId || !p.safeParse(o).success || ("open" !== h && "done" !== h))
            return null
          if (t + c.length === e.length && r[0] === n) return `[${g.defaultMessage}](${(0, i.fM)(w.id, w.blockId)})`
          if (!e.startsWith(u, t)) return null
          let b = e.slice(t + u.length)
          if (!b.trim()) return null
          let x = f[h].defaultMessage,
            v = `[${g.defaultMessage}](${(0, i.fM)(w.id, w.blockId)})`
          return [
            x,
            (function (e) {
              let t = [],
                n = 0
              for (let { from: i, to: s } of (0, a.iKr)(e)) {
                let a = e.slice(i, s)
                ;(t.push(e.slice(n, i), a.slice(1, a.lastIndexOf("]("))), (n = s))
              }
              return (t.push(e.slice(n)), t.join("").replace(/^[ \t]*(?:[-*+]|\d+[.)])[ \t]+\[[ xX]\][ \t]*/u, ""))
            })(b),
            v,
          ].join("\n\n")
        },
      },
    )
  },
  zx0p(e, t, n) {
    n.d(
      t,
      {},
      {
        g: function (e, t, n) {
          return async (a, i) => {
            let s = await new Promise((n, a) => {
              let i = !1,
                s = indexedDB.open(e, 1)
              ;((s.onupgradeneeded = () => {
                s.result.createObjectStore("responses")
              }),
                (s.onerror = () => a(s.error ?? Error(`${t} is unavailable`))),
                (s.onblocked = () => {
                  ;((i = !0), a(Error(`${t} is unavailable`)))
                }),
                (s.onsuccess = () => {
                  i ? s.result.close() : n(s.result)
                }))
            })
            try {
              return await new Promise((e, r) => {
                let l = s.transaction("responses", null == i ? "readonly" : "readwrite", { durability: "strict" }),
                  o = l.objectStore("responses"),
                  d = o.get(a),
                  c = null
                ;((l.oncomplete = () => e(c)),
                  (l.onabort = () => r(l.error ?? Error(`${t} could not be saved`))),
                  (l.onerror = () => r(l.error ?? Error(`${t} transaction failed`))),
                  (d.onsuccess = () => {
                    try {
                      ;((c = void 0 === d.result ? null : n.parse(d.result)),
                        null != i && ((c = i(c)), null == c ? o.delete(a) : o.put(c, a)))
                    } catch (e) {
                      ;(l.abort(), r(e instanceof Error ? e : Error(`Invalid ${t.toLowerCase()}`)))
                    }
                  }))
              })
            } finally {
              s.close()
            }
          }
        },
      },
    )
  },
  FDR1(e, t, n) {
    var a = n("xwf6")
    function i({ accountId: e, userId: t, context: n, assertRequestCurrent: s }, r) {
      ;(0, a.ZB)({
        accountId: e,
        userId: t,
        linkId: n.linkId,
        productSku: "chat" === n.source ? "pineapple_tool" : "aeon",
        action: "log_wallet_enrollment_event",
        toolArguments: {
          attempt_id: n.attemptId,
          entrypoint: n.entrypoint ?? ("chat" === n.source ? "browser" : "messaging"),
          ...(n.enrollmentRequestId ? { enrollment_request_id: n.enrollmentRequestId } : {}),
          observation: r,
        },
        assertRequestCurrent: s,
      }).catch(() => {})
    }
    n.d(
      t,
      {},
      {
        P5: function (e) {
          i(e, "confirmation_shown")
        },
        _O: function (e) {
          i(e, "reply_applied")
        },
        c3: async function (e) {
          try {
            let t = await crypto.subtle.digest(
              "SHA-256",
              new TextEncoder().encode(
                JSON.stringify(
                  "chat" === e.source
                    ? ["chat", e.accountId, e.userId, e.conversationId, e.sourceMessageId, e.requestId]
                    : [e.accountId, e.userId, e.roomId, e.threadId, e.turnId, e.requestId],
                ),
              ),
            )
            return Array.from(new Uint8Array(t), (e) => e.toString(16).padStart(2, "0")).join("")
          } catch {
            return
          }
        },
      },
    )
  },
  h0IG(e, t, n) {
    var a = n("H5Qk"),
      i = n("mBzs")
    function s(e, t) {
      return { title: null == t ? void 0 : e, content: { text: t ?? e } }
    }
    let r = (0, a.YK)({
      approvePurchase: { id: "composer.walletRequest.approvePurchase", defaultMessage: "Approve" },
      retryTouchId: { id: "composer.walletRequest.retryTouchId", defaultMessage: "Try Touch ID again" },
      paymentDetails: { id: "composer.walletRequest.paymentDetails", defaultMessage: "Payment details" },
      items: { id: "composer.walletRequest.items", defaultMessage: "Items" },
      priceBreakdown: { id: "composer.walletRequest.priceBreakdown", defaultMessage: "Price breakdown" },
      paymentType: { id: "composer.walletRequest.paymentType", defaultMessage: "Type" },
      subscription: { id: "composer.walletRequest.subscription", defaultMessage: "Subscription" },
      freeTrial: { id: "composer.walletRequest.freeTrial", defaultMessage: "Free trial" },
      deposit: { id: "composer.walletRequest.deposit", defaultMessage: "Deposit" },
      payLater: { id: "composer.walletRequest.payLater", defaultMessage: "Pay later" },
      installment: { id: "composer.walletRequest.installment", defaultMessage: "1st installment" },
      recurringPayment: { id: "composer.walletRequest.recurringPayment", defaultMessage: "Recurring payment" },
      oneTimePayment: { id: "composer.walletRequest.oneTimePayment", defaultMessage: "One-time payment" },
      purchaseDetails: { id: "composer.walletRequest.purchaseDetails", defaultMessage: "Purchase details" },
      deliveryDetails: { id: "composer.walletRequest.deliveryDetails", defaultMessage: "Delivery" },
      productDetails: { id: "composer.walletRequest.productDetails", defaultMessage: "Item details" },
      returnDetails: { id: "composer.walletRequest.returnDetails", defaultMessage: "Returns" },
      sellerDetails: { id: "composer.walletRequest.sellerDetails", defaultMessage: "Seller details" },
      destinationDetails: { id: "composer.walletRequest.destinationDetails", defaultMessage: "Shipping address" },
      shipping: { id: "composer.walletRequest.shipping", defaultMessage: "Shipping" },
      condition: { id: "composer.walletRequest.condition", defaultMessage: "Condition" },
      seller: { id: "composer.walletRequest.seller", defaultMessage: "Sold by {seller}" },
      merchant: { id: "composer.walletRequest.merchant", defaultMessage: "Paying {merchant}" },
      total: { id: "composer.walletRequest.total", defaultMessage: "Total" },
      wallet: { id: "composer.walletRequest.wallet", defaultMessage: "Wallet" },
      cancel: { id: "composer.walletRequest.cancel", defaultMessage: "Cancel" },
      verifying: { id: "composer.walletRequest.verifying", defaultMessage: "Verifying\u2026" },
      termsAndConditions: { id: "composer.walletRequest.termsAndConditions", defaultMessage: "Terms and conditions" },
      viewOnSellersWebsite: {
        id: "composer.walletRequest.viewOnSellersWebsite",
        defaultMessage: "View on seller\u2019s website",
      },
      invalidRequest: {
        id: "composer.walletRequest.invalidRequest",
        defaultMessage: "This approval request couldn\u2019t be displayed",
      },
      unavailable: {
        id: "composer.walletRequest.unavailable",
        defaultMessage: "This purchase can\u2019t be approved right now",
      },
      estimatedTaxTitle: { id: "composer.walletRequest.estimatedTaxTitle", defaultMessage: "Tax is estimated" },
      closeTaxTooltip: { id: "composer.walletRequest.closeTaxTooltip", defaultMessage: "Close tax information" },
      estimatedTaxDescription: {
        id: "composer.walletRequest.estimatedTaxDescription",
        defaultMessage: "Final tax will be calculated at the moment of sale. May vary slightly.",
      },
      estimatedTaxInfo: { id: "composer.walletRequest.estimatedTaxInfo", defaultMessage: "About estimated tax" },
    })
    n.d(
      t,
      {},
      {
        I: function (e, t) {
          let { review: n, condition: a, returns: l, shipping: o, shippingAddress: d } = e,
            c = (function (e, t) {
              switch (e.review?.commitment.kind) {
                case "one_time":
                  return
                case "subscription":
                  return t.formatMessage(r.subscription)
                case "free_trial":
                  return t.formatMessage(r.freeTrial)
                case "deposit":
                  return t.formatMessage(r.deposit)
                case "pay_later":
                  return t.formatMessage(r.payLater)
                case "installment":
                  return t.formatMessage(r.installment)
                case void 0:
                  if (null == e.isRecurring) return
                  return e.isRecurring ? t.formatMessage(r.recurringPayment) : t.formatMessage(r.oneTimePayment)
              }
            })(e, t),
            u = []
          ;(c &&
            u.push({
              title: t.formatMessage(r.paymentDetails),
              content: {
                ...n?.commitment.details,
                rows: [{ title: t.formatMessage(r.paymentType), subtitle: c }, ...(n?.commitment.details?.rows ?? [])],
                text: [n?.commitment.summary, n?.commitment.details?.text].filter(Boolean).join("\n\n"),
              },
            }),
            e.cartLineItems &&
              u.push({
                title: t.formatMessage(r.items),
                content: {
                  rows: e.cartLineItems.map((e) => ({
                    title:
                      null == e.quantity
                        ? e.name
                        : t.formatMessage(
                            { id: "composer.walletRequest.itemQuantity", defaultMessage: "{name} \xd7 {quantity}" },
                            { name: e.name, quantity: e.quantity },
                          ),
                  })),
                },
              }),
            u.push({
              title: t.formatMessage(r.priceBreakdown),
              content: {
                rows: [
                  ...(n?.priceBreakdown.map((n) => ({
                    title: n.label,
                    isEstimatedTax: n.isEstimatedTax,
                    subtitle: (0, i.Vt)({ ...e, amount: n.amount }, t),
                  })) ?? []),
                ],
              },
              total: { title: t.formatMessage(r.total), subtitle: (0, i.Vt)(e, t) },
            }))
          let m = n?.commitment.kind === "one_time" ? n.commitment : void 0
          if (m || n?.agreement || e.termsAndConditionsUrl) {
            let a = new Map(
              [...(m?.details?.links ?? []), ...(n?.agreement?.details?.links ?? [])].map((e) => [e.url, e]),
            )
            ;(e.termsAndConditionsUrl &&
              a.set(e.termsAndConditionsUrl, {
                label: t.formatMessage(r.viewOnSellersWebsite),
                url: e.termsAndConditionsUrl,
              }),
              u.push({
                title: t.formatMessage(r.termsAndConditions),
                content: {
                  rows: [
                    ...(m?.details?.rows ?? []),
                    ...(n?.agreement ? [{ title: n.agreement.title, subtitle: n.agreement.subtitle }] : []),
                    ...(n?.agreement?.details?.rows ?? []),
                  ],
                  text: [m?.summary, m?.details?.text, n?.agreement?.details?.text].filter(Boolean).join("\n\n"),
                  links: Array.from(a.values()),
                },
              }))
          }
          for (let i of ((a || n?.productDetails) &&
            u.push({
              title: t.formatMessage(r.productDetails),
              content: {
                ...n?.productDetails,
                rows: [
                  ...(a ? [{ title: t.formatMessage(r.condition), subtitle: a.title }] : []),
                  ...(n?.productDetails?.rows ?? []),
                ],
                text: [a?.subtitle, n?.productDetails?.text].filter(Boolean).join("\n\n"),
              },
            }),
          (l || n?.returnDetails) &&
            u.push({
              title: t.formatMessage(r.returnDetails),
              content: {
                ...n?.returnDetails,
                rows: [...(l ? [{ title: l.title }] : []), ...(n?.returnDetails?.rows ?? [])],
                text: [l?.subtitle, n?.returnDetails?.text].filter(Boolean).join("\n\n"),
              },
            }),
          e.additionalDisclosures ?? []))
            u.push(s(i.title, i.subtitle))
          let p = e.sellerName !== e.merchant ? e.sellerName : void 0
          ;(p || n?.sellerDetails) &&
            u.push({
              title: t.formatMessage(r.sellerDetails),
              content: {
                ...n?.sellerDetails,
                rows: [
                  ...(p ? [{ title: t.formatMessage(r.seller, { seller: p }) }] : []),
                  ...(n?.sellerDetails?.rows ?? []),
                ],
              },
            })
          let g = {
              title: t.formatMessage(r.deliveryDetails),
              sections: [
                ...(o || n?.deliveryDetails
                  ? [
                      {
                        title: t.formatMessage(r.shipping),
                        content: {
                          ...n?.deliveryDetails,
                          rows: [...(o ? [o] : []), ...(n?.deliveryDetails?.rows ?? [])],
                        },
                      },
                    ]
                  : []),
                ...(d ? [{ title: t.formatMessage(r.destinationDetails), content: { text: d } }] : []),
              ],
            },
            f = n?.destinationDetails
          for (let e of f?.rows ?? []) g.sections.push(s(e.title, e.subtitle))
          ;(f?.text || f?.links?.length) &&
            g.sections.push({
              title: d || f.rows?.length || !f.text ? void 0 : t.formatMessage(r.destinationDetails),
              content: { text: f.text, links: f.links },
            })
          let h = n?.commitment.kind === "subscription" || n?.commitment.kind === "free_trial" || !0 === e.isRecurring,
            w = e.cartLineItems?.[0],
            b = t.formatMessage(r.purchaseDetails),
            x = w?.displayName ?? w?.name ?? b
          return {
            purchaseSummaryTitle:
              w?.quantity != null && 1 !== w.quantity
                ? t.formatMessage(
                    { id: "composer.walletRequest.summaryItemQuantity", defaultMessage: "{quantity} \xd7 {name}" },
                    { quantity: String(w.quantity), name: x },
                  )
                : x,
            deliverySummaryTitle: o?.title ?? (d ? t.formatMessage(r.shipping) : g.title),
            deliverySummaryAddress: d ? (e.shippingAddressSummary ?? d) : void 0,
            purchase: { title: b, sections: h ? [...u, ...g.sections] : u },
            delivery: g,
            billingStatus: c,
            isSubscription: h,
          }
        },
        S: r,
      },
    )
  },
  mBzs(e, t, n) {
    var a = n("H5Qk"),
      i = n("pk2R")
    let s = i.Ik({
        label: p(200),
        url: p(2048).refine((e) => /^https?:\/\/[^\s/@\\?#]+(?::[0-9]+)?(?:[/?#][^\s\\]*)?$/.test(e)),
      }),
      r = i.Ik({
        rows: i
          .YO(i.Ik({ title: p(200), subtitle: p(2e3).optional() }))
          .max(30)
          .optional(),
        text: p(6e3).optional(),
        links: i.YO(s).max(10).optional(),
      }),
      l = i.Ik({ title: p(200), subtitle: p(512).optional() }),
      o = i
        .Yj()
        .regex(/^-?[0-9]+(?:\.[0-9]{1,2})?$/)
        .refine((e) => Number.isFinite(Number(e))),
      d = i
        .Ik({
          merchant: p(120),
          amount: o.refine((e) => !e.startsWith("-")),
          currency: i
            .Yj()
            .regex(/^[A-Za-z]{3}$/)
            .transform((e) => e.toUpperCase()),
          cartLineItems: i
            .YO(i.Ik({ name: p(200), displayName: p(120).optional(), quantity: i.ai().finite().positive().optional() }))
            .min(1)
            .max(50)
            .optional(),
          sellerName: p(120).optional(),
          isRecurring: i.zM().optional(),
          shippingAddress: p(512).optional(),
          shippingAddressSummary: p(200).optional(),
          shipping: l.optional(),
          condition: l.optional(),
          returns: l.optional(),
          paymentMethod: i
            .Ik({
              last4: i
                .Yj()
                .regex(/^[0-9]{4}$/)
                .optional(),
              displayName: p(120).optional(),
              brand: p(32)
                .transform((e) => e.toLowerCase())
                .optional(),
            })
            .optional(),
          termsAndConditionsUrl: s.shape.url.optional(),
          additionalDisclosures: i.YO(i.Ik({ title: p(200), subtitle: p(2e3).optional() })).optional(),
          review: i
            .Ik({
              version: i.eu(1),
              priceBreakdown: i
                .YO(i.Ik({ label: p(200), amount: o, isEstimatedTax: i.zM().optional() }))
                .min(1)
                .max(30),
              commitment: i.Ik({
                kind: i.k5(["one_time", "subscription", "free_trial", "deposit", "pay_later", "installment"]),
                summary: p(4e3),
                details: r.optional(),
              }),
              sellerDetails: r.optional(),
              deliveryDetails: r.optional(),
              destinationDetails: r.optional(),
              agreement: i.Ik({ title: p(200), subtitle: p(4e3).optional(), details: r.optional() }).optional(),
              productDetails: r.optional(),
              returnDetails: r.optional(),
              blockingReasons: i.YO(p(1e3)).max(20).optional(),
            })
            .optional(),
        })
        .refine((e) => {
          let { review: t, amount: n } = e
          if (!t) return Number(n) > 0
          if (
            !e.cartLineItems?.every((e) => null != e.quantity) ||
            !e.paymentMethod?.last4 ||
            (0 === Number(n) && "free_trial" !== t.commitment.kind && "pay_later" !== t.commitment.kind) ||
            (e.isRecurring && "one_time" === t.commitment.kind)
          )
            return !1
          let a = 0
          for (let e of t.priceBreakdown) {
            let t = g(e.amount)
            if (((a += t), !Number.isSafeInteger(t) || !Number.isSafeInteger(a))) return !1
          }
          return Number.isSafeInteger(g(n)) && a === g(n)
        }),
      c = i.Ik({ challenge: i.Yj().trim().min(1), metadata: i.Ik({ "openai/transaction": d }) }),
      u = (0, a.zR)({
        id: "composer.walletRequest.amountWithCurrencyCode",
        defaultMessage: "{amount}\xa0{currencyCode}",
      })
    function m(e, t) {
      let { amount: n, currency: a } = e,
        [i, s = ""] = n.split("."),
        r = Number(n)
      if (r.toFixed(2) !== `${i.replace(/^0+(?=[0-9])/, "")}.${s.padEnd(2, "0")}`) return { amount: `${a} ${n}` }
      let l = { style: "currency", currency: a, minimumFractionDigits: 2, maximumFractionDigits: 2 },
        o = t.formatNumberToParts(r, l),
        d = o.map((e) => e.value).join(""),
        c = o.find((e) => "currency" === e.type)?.value
      if ("$" !== c && c?.includes("$")) {
        let e = t.formatNumber(r, { ...l, currencyDisplay: "narrowSymbol" })
        if (e !== d) return { amount: e, currencyCode: a }
      }
      return { amount: d }
    }
    function p(e) {
      return i
        .Yj()
        .trim()
        .min(1)
        .refine((t) => {
          let n = Array.from(t)
          return (
            n.length <= e &&
            !n.some((e) => {
              let t = e.charCodeAt(0)
              return (
                (t < 32 && 9 !== t && 10 !== t) || 127 === t || (t >= 8234 && t <= 8238) || (t >= 8294 && t <= 8297)
              )
            })
          )
        })
    }
    function g(e) {
      let [t, n = ""] = e.split(".")
      return Number(`${t}${n.padEnd(2, "0")}`)
    }
    n.d(
      t,
      {},
      {
        Vt: function (e, t) {
          let { amount: n, currencyCode: a } = m(e, t)
          return a ? t.formatMessage(u, { amount: n, currencyCode: a }) : n
        },
        Z$: m,
        ro: function (e) {
          let t = c.safeParse(e)
          return t.success ? t.data.metadata["openai/transaction"] : void 0
        },
        tb: u,
      },
    )
  },
}
//# sourceMappingURL=855713.faa1f8d520.js.map
