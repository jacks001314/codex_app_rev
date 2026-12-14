export const __rspack_esm_ids = [844484]
export const __webpack_modules__ = {
  DCMz(e, t) {
    t.A = {
      slot: "slot-EAs2gD",
      fadeSlot: "fadeSlot-MzahRT",
      viewport: "viewport-LD1DvI",
      outgoing: "outgoing-cTXAGH",
      label: "label-YYrCRb",
      release: "release-llOnuN",
      releaseLabel: "releaseLabel-VV2mMZ",
      receive: "receive-DdTpOl",
      receiveLabel: "receiveLabel-SOfv_v",
      reveal: "reveal-ZVNLcQ",
      revealLabel: "revealLabel-vwkLfb",
      revealWithFade: "revealWithFade-u7PbVx reveal-ZVNLcQ",
      makeRoom: "makeRoom-Tv9Yuh",
      makeRoomRtl: "makeRoomRtl-fI7nPT",
      legacy: "legacy-CMKpRv",
    }
  },
  EELe(e, t) {
    t.A = { summary: "summary-fnAD_7 activity-EJOb_X" }
  },
  mg9G(e, t) {
    t.A = {
      commandRow: "commandRow-hLcPKd geometry-ZKjynT",
      line: "line-S25zNm geometry-ZKjynT",
      iconSlot: "iconSlot-Gx3CNo",
      hasIcon: "hasIcon-cZYcwa",
      glyph: "glyph-r80FNi",
      releaseIcon: "releaseIcon-kfWYM4",
      addIcon: "addIcon-FZ1sy2",
      makeRoom: "makeRoom-KXeka6",
      removeIcon: "removeIcon-dgWOR5",
      exit: "exit-heNVN1",
      outgoingAfterIcon: "outgoingAfterIcon-i8IRhq",
      outgoingBeforeIcon: "outgoingBeforeIcon-TzkQpN",
    }
  },
  SRfY(e, t) {
    t.A = {
      bubble: "bubble-vBnidZ",
      bubbleWithReaction: "bubbleWithReaction-OytMbJ",
      leadingBubble: "leadingBubble-cWMRcI",
      compactMessageReaction: "compactMessageReaction-eDrjpw",
      compactMessageBubble: "compactMessageBubble-Th2OJ3",
      otherUserMessage: "otherUserMessage-ybPhKI",
      accentedBubble: "accentedBubble-gDhvQY",
      compactMessageContainer: "compactMessageContainer-yKAwtr",
      temporaryBubble: "temporaryBubble-aTxSAp",
      temporaryOutline: "temporaryOutline-bbkcxS",
    }
  },
  XNHD(e, t) {
    t.A = {
      cadencedShimmer: "cadencedShimmer-uMTG1d",
      activity: "activity-EJOb_X",
      sweepTiming: "sweepTiming-ku_1aJ",
      cadencedShimmerHighlight: "cadencedShimmerHighlight-VcX29h",
      cadencedShimmerSweep: "cadencedShimmerSweep-ICUAVH",
      cadencedShimmerActive: "cadencedShimmerActive-DpK60y",
      cadencedLoadingShimmerSweep: "cadencedLoadingShimmerSweep-lzFXeT",
      cadencedLoadingShimmerHighlight: "cadencedLoadingShimmerHighlight-qNRRjT",
    }
  },
  IDma(e, t, n) {
    var a = n("SPnB")
    n.d(
      t,
      {},
      {
        t: function (e, t, n) {
          let r = e.get(a.PO)
          return (
            "chatgpt" === r.authMethod &&
            !r.authLoading &&
            !r.accountLoading &&
            r.accountId === t &&
            r.authenticatedAccountId === t &&
            r.userId === n
          )
        },
      },
    )
  },
  Xvoy(e, t, n) {
    var a = n("fo2r"),
      r = n("ho10"),
      i = n("OWtl")
    let l = (0, a.SZ)(
      i.u,
      () => !1,
      ({ set: e }) => {
        let t = () => (0, r.flushSync)(() => e(!0)),
          n = () => e(!1)
        return (
          window.addEventListener("beforeprint", t),
          window.addEventListener("afterprint", n),
          () => {
            ;(window.removeEventListener("beforeprint", t), window.removeEventListener("afterprint", n))
          }
        )
      },
    )
    n.d(t, {}, { a: l })
  },
  lSVy(e, t, n) {
    var a = n("fo2r"),
      r = n("AuIy"),
      i = n("ccwJ"),
      l = n("TDcV"),
      o = n("OWtl"),
      s = n("WFY2"),
      u = n("bzoy"),
      d = n("ISgP"),
      c = n("KW2R"),
      g = n("Kktf"),
      f = n("srYL"),
      m = n("oMAH"),
      p = n("NOye"),
      h = n("YCHf"),
      v = n("VnaB")
    let y = (0, a.bD)(o.u, (e) => null, {
      onMount: (e, t) => {
        let { key: n } = t
        if (null == n) return
        let a = null,
          o = null,
          y = [],
          b = 0,
          _ = null,
          x = !1,
          w = !1,
          I = null,
          k = new Set(),
          S = t.get(l.j),
          M = new AbortController(),
          A = (0, m.Q0)(t, n),
          j = () => {
            null != _ && (clearTimeout(_), (_ = null))
          },
          T = async () => {
            if (w || null == a || x || t.get(l.j) !== S) return
            if (Date.now() >= b) {
              let e = a
              if (((o = e), (a = null), y.length > 0)) {
                let a = y.map((t) => ({ accountId: S, conversationId: n, generationKey: e, messageId: t }))
                t.set(v.a, (e) => [...e, ...a].slice(-100))
              }
              s.v.warning("Stopped polling ChatGPT image generation after timeout", {
                safe: {},
                sensitive: { conversationId: n },
              })
              return
            }
            let e = a
            x = !0
            try {
              await (0, c.refetchChatGptConversation)(t, n, "image_generation_poll", { signal: M.signal })
            } finally {
              ;((x = !1),
                w ||
                  null == a ||
                  (a === e
                    ? (j(),
                      (_ = setTimeout(() => {
                        ;((_ = null), T())
                      }, 1e4)))
                    : T()))
            }
          },
          C = t.watch((e) => {
            var s
            let c,
              m,
              { get: _ } = e,
              x = _(g.Od, n),
              A = _(g.Jv, n),
              C = null != x && null != A ? (0, r.Ph)({ current_node: x, mapping: A }) : null
            if (null != C) {
              let t = C.find((e) => "user" === e.author.role)?.id ?? null
              ;(t !== I && (k.clear(), (I = t)), (0, p.Q)(e, n, C, k))
            }
            if (_(l.j) !== S) {
              ;((w = !0), M.abort(), j())
              return
            }
            let E = _(v.a),
              G = E.some((e) => e.accountId === S && e.conversationId === n),
              N = C?.some(
                (e) => null == (0, f.px)(e) && (0, i._o)(e, { isActiveTurn: !0, isStreaming: !1 }).length > 0,
              ),
              P = G || N ? _(d.Op, n) : null,
              L = P?.at(-1)
                ?.turn.items.flatMap((e) => ("chatgpt-reasoning-group" === e.type ? e.items : [e]))
                .flatMap((e) => ("generated-image" === e.type && "in_progress" === e.status ? [e] : []))
            if (G && null != C && null != P) {
              let e = P.at(-1),
                a = new Set(
                  L?.flatMap((e) => {
                    let t = (0, h.c)(C, e.chatGptMessageId)
                    return t?.isTimedOut && null != t.message.id ? [t.message.id] : []
                  }),
                ),
                r = E.filter((t) => {
                  if (t.accountId !== S || t.conversationId !== n) return !0
                  if (P.some((n) => n.id === t.generationKey && n !== e)) return !1
                  let r = (0, h.c)(C, t.messageId)?.message.id
                  return !C.some((e) => e.id === t.messageId) || (null != r && a.has(r))
                })
              r.length !== E.length && t.set(v.a, r)
            }
            let O = N ? P : null
            y = [
              ...new Set(
                L?.flatMap((e) =>
                  null != e.chatGptMessageId && null != C && (0, h.c)(C, e.chatGptMessageId)?.isTimedOut
                    ? [e.chatGptMessageId]
                    : [],
                ),
              ),
            ]
            let R =
              null == O
                ? null
                : ((s = _(g.r4, n)),
                  (c = O.at(-1)),
                  (m = c?.turn.items
                    .flatMap((e) => ("chatgpt-reasoning-group" === e.type ? e.items : [e]))
                    .filter((e) => "generated-image" === e.type)),
                  null != c &&
                  null != m &&
                  0 !== m.length &&
                  (s === u.iO.STREAMING || m.some((e) => "in_progress" === e.status))
                    ? c.id
                    : null)
            if (null == R) {
              ;(j(), (a = null), (o = null))
              return
            }
            let D = _(v.$, n)
            if (
              null != L &&
              L.length > 0 &&
              L.every((e) => D?.some((t) => t.generationKey === R && t.messageId === e.chatGptMessageId))
            ) {
              ;(j(), (a = null))
              return
            }
            R !== a && R !== o && (j(), (a = R), (o = null), (b = Date.now() + 9e5), T())
          })
        return () => {
          ;((w = !0), M.abort(), j(), C(), A())
        }
      },
    })
    n.d(t, {}, { X: y })
  },
  YYmx(e, t, n) {
    var a = n("fo2r"),
      r = n("H5Qk"),
      i = n("jEN2"),
      l = n("OWtl"),
      o = n("WFY2"),
      s = n("Kwur")
    let u = (0, a.bD)(l.u, (e) => null),
      d = (0, r.zR)({
        id: "chatgptConversations.composer.memoryCorrection.placeholder",
        defaultMessage: "Make a correction",
      }),
      c = (0, r.zR)({
        id: "chatgptConversations.composer.memoryCorrection.remove",
        defaultMessage: "Remove memory correction",
      })
    n.d(
      t,
      {},
      {
        HL: function (e, t, n) {
          let a = n.targetText.trim()
          0 !== a.length && (e.set(u, t, { ...n, targetText: a }), requestAnimationFrame(() => (0, i.xJ)()))
        },
        WS: function (e, t, n) {
          let a = t.citation,
            r = n.trim()
          null != e &&
            null != a &&
            0 !== r.length &&
            s.Request.safePost("/sidebar/conversation_context_citation_feedback", {
              requestBody: {
                citation_uuid: a.citationUuid,
                conversation_id: e,
                memory_correction: r,
                message_id: a.messageId,
              },
            }).catch((e) => {
              o.v.error("ChatGPT memory correction feedback submit failed", { safe: {}, sensitive: { error: e } })
            })
        },
        aT: function (e, t, n) {
          ;(null == n || e.get(u, t) === n) && e.set(u, t, null)
        },
        e5: d,
        iY: u,
        li: c,
      },
    )
  },
  rbvr(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl"),
      i = n("Elta"),
      l = n("eW0T")
    let o = (0, a.i1)(r.u, (e, { get: t }) => t(i.C, e) && 0 === t(l.HK).length)
    n.d(t, {}, { z: o })
  },
  NTPI(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("fo2r"),
      l = n("pxLk"),
      o = n("oTTK"),
      s = n("hdgA"),
      u = n("jmBh"),
      d = n("rbvr")
    n.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            n = (0, r.c)(3),
            { conversationId: c, isWorkConversation: g } = e,
            f = (0, u.D)(!g, "hosted")
          if ((0, i._U)(g ? d.z : null, c)) return null
          if (f) {
            let e
            return (
              n[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(s.FR, {})), (n[0] = e)) : (e = n[0]),
              e
            )
          }
          return (
            n[1] !== g ? ((t = g ? (0, a.jsx)(o.N, {}) : (0, a.jsx)(l.k, {})), (n[1] = g), (n[2] = t)) : (t = n[2]),
            t
          )
        },
      },
    )
  },
  iqKe(e, t, n) {
    n.d(t, { H: () => T, W: () => j })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("fo2r"),
      l = n("AApV"),
      o = n("FfG2"),
      s = n("B3ke"),
      u = n("K0yB"),
      d = n("vHM0"),
      c = n("Bbed"),
      g = n("Lfan"),
      f = n("OWtl"),
      m = n("LVH0"),
      p = n("NTPI"),
      h = n("VsZQ"),
      v = n("Uokk"),
      y = n("l9bO"),
      b = n("RNul"),
      _ = n("NwXu"),
      x = n("zHp1"),
      w = n("taWv"),
      I = n("Kktf")
    function k(e) {
      let t,
        n,
        l,
        o = (0, r.c)(8),
        { content: s, conversationId: u } = e,
        d = (0, i._U)(I.zn, s.images.length > 0 ? (u ?? null) : null)
      return (
        o[0] !== s.images || o[1] !== d
          ? ((t =
              s.images.length > 0
                ? (0, a.jsx)("div", {
                    className: "flex flex-wrap items-end justify-end gap-2 self-end",
                    children: s.images.map((e, t) =>
                      (0, a.jsx)(M, { image: e, projectId: d ?? void 0 }, `${e.src}-${String(t)}`),
                    ),
                  })
                : null),
            (o[0] = s.images),
            (o[1] = d),
            (o[2] = t))
          : (t = o[2]),
        o[3] !== s.attachments
          ? ((n =
              s.attachments.length > 0
                ? (0, a.jsx)("div", {
                    className: "flex w-full flex-wrap justify-end gap-2 self-end md:w-4/5",
                    children: s.attachments.map(S),
                  })
                : null),
            (o[3] = s.attachments),
            (o[4] = n))
          : (n = o[4]),
        o[5] !== t || o[6] !== n
          ? ((l = (0, a.jsxs)(a.Fragment, { children: [t, n] })), (o[5] = t), (o[6] = n), (o[7] = l))
          : (l = o[7]),
        l
      )
    }
    function S(e) {
      return (0, a.jsx)(
        y._,
        {
          title: e.name,
          variant: "thread",
          icon: (0, a.jsx)(_.B, { fileName: e.name, mimeType: e.mimeType ?? void 0 }),
        },
        e.fileId,
      )
    }
    function M(e) {
      let t,
        n,
        i,
        o,
        s = (0, r.c)(13),
        { image: u, projectId: d } = e,
        c = (0, h.A)(),
        [g] = (0, l.useState)(u.previewSrc),
        f = g ?? u.previewSrc,
        m = (0, x.fi)(u.src) ? u.src : ""
      s[0] !== d ? ((t = (0, w.W4)(d)), (s[0] = d), (s[1] = t)) : (t = s[1])
      let { src: p, isError: y } = (0, x.vM)(null == f ? m : "", t)
      s[2] !== u.name || s[3] !== c
        ? ((n =
            u.name ??
            c.formatMessage({ id: "codex.localConversation.userImageAttachment", defaultMessage: "User attachment" })),
          (s[2] = u.name),
          (s[3] = c),
          (s[4] = n))
        : (n = s[4])
      let _ = n,
        I = f ?? (m.length > 0 ? p : u.src)
      if (null != I) {
        let e
        return (
          s[5] !== _ || s[6] !== I
            ? ((e = (0, a.jsx)("div", {
                className: "size-20 rounded-lg border border-strong",
                children: (0, a.jsx)("img", {
                  src: I,
                  className: "h-full w-full rounded-md object-cover",
                  referrerPolicy: "no-referrer",
                  alt: _,
                }),
              })),
              (s[5] = _),
              (s[6] = I),
              (s[7] = e))
            : (e = s[7]),
          e
        )
      }
      return (
        s[8] !== y
          ? ((i = y
              ? (0, a.jsx)(v.A, {
                  id: "codex.localConversation.userImageAttachmentFailedShort",
                  defaultMessage: "Failed",
                })
              : (0, a.jsx)(b.y, { className: "icon-xs" })),
            (s[8] = y),
            (s[9] = i))
          : (i = s[9]),
        s[10] !== _ || s[11] !== i
          ? ((o = (0, a.jsx)("div", {
              className: "flex size-20 items-center justify-center rounded-lg border border-strong",
              role: "img",
              "aria-label": _,
              children: i,
            })),
            (s[10] = _),
            (s[11] = i),
            (s[12] = o))
          : (o = s[12]),
        o
      )
    }
    var A = n("hx97")
    n("Is12")
    let j = (0, c._)(
      async () =>
        (
          await Promise.all([
            n.e(490057),
            n.e(753841),
            n.e(281477),
            n.e(464686),
            n.e(389238),
            n.e(480801),
            n.e(48995),
            n.e(876224),
            n.e(819786),
            n.e(219272),
            n.e(434505),
            n.e(150734),
            n.e(6085),
            n.e(390843),
            n.e(243305),
            n.e(984698),
            n.e(544720),
            n.e(179632),
          ]).then(() => n("BB12"))
        ).ChatGptSubmittedPromptContent,
    )
    function T(e) {
      let t,
        n,
        l,
        c,
        h,
        v,
        y,
        b,
        _ = (0, r.c)(32),
        { openingChat: x, content: w, conversationId: S, isTemporaryChat: M } = e,
        T = void 0 !== x && x,
        C = (0, i.gh)(f.u)
      _[0] !== w.submittedMessageId || _[1] !== S || _[2] !== C
        ? ((t = (0, g.F_)(C, w.submittedMessageId, S)),
          (_[0] = w.submittedMessageId),
          (_[1] = S),
          (_[2] = C),
          (_[3] = t))
        : (t = _[3])
      let E = t,
        G,
        N = (0, i._U)(I.F1, S),
        P = (0, i._U)(I.uh, S),
        L = (0, i._U)(m.Mb, S),
        O = (0, i._U)(I.xZ, S),
        R = (0, i._U)(m.Hy, S),
        D = T ? "flex flex-col gap-4" : "flex flex-col gap-1.5"
      _[4] !== w.submittedMessageId
        ? ((n = (0, u.z)(w.submittedMessageId)), (_[4] = w.submittedMessageId), (_[5] = n))
        : (n = _[5])
      let U = T ? "flex flex-col gap-1 pb-8" : "flex flex-col gap-1.5"
      return (
        _[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(s.m, { speaker: "user" })), (_[6] = l))
          : (l = _[6]),
        _[7] !== w || _[8] !== S
          ? ((c = (0, a.jsx)(k, { content: w, conversationId: S })), (_[7] = w), (_[8] = S), (_[9] = c))
          : (c = _[9]),
        _[10] !== E || _[11] !== w || _[12] !== S || _[13] !== M || _[14] !== G
          ? ((h =
              w.prompt.trim().length > 0 &&
              ((0, m.rb)(w)
                ? (0, a.jsx)(d.a, {
                    ref: G,
                    bubbleRef: E,
                    isTemporaryChat: M,
                    children: (0, a.jsx)(o.S, {
                      previewFormat: "plain",
                      promptId: w.submittedMessageId,
                      text: w.prompt,
                      textTone: "user-message",
                    }),
                  })
                : (0, a.jsx)(j, { bubbleRef: E, content: w, conversationId: S, isTemporaryChat: M }))),
            (_[10] = E),
            (_[11] = w),
            (_[12] = S),
            (_[13] = M),
            (_[14] = G),
            (_[15] = h))
          : (h = _[15]),
        _[16] !== n || _[17] !== U || _[18] !== c || _[19] !== h
          ? ((v = (0, a.jsxs)("div", { ref: n, className: U, children: [l, c, h] })),
            (_[16] = n),
            (_[17] = U),
            (_[18] = c),
            (_[19] = h),
            (_[20] = v))
          : (v = _[20]),
        _[21] !== S || _[22] !== P || _[23] !== O || _[24] !== L || _[25] !== N || _[26] !== R
          ? ((y =
              null == O && null == R && (L || (0, I.QN)(N))
                ? (0, a.jsx)(p.T, { conversationId: S, isWorkConversation: (0, A.Hx)(P) })
                : null),
            (_[21] = S),
            (_[22] = P),
            (_[23] = O),
            (_[24] = L),
            (_[25] = N),
            (_[26] = R),
            (_[27] = y))
          : (y = _[27]),
        _[28] !== y || _[29] !== D || _[30] !== v
          ? ((b = (0, a.jsxs)("div", { className: D, children: [v, y] })),
            (_[28] = y),
            (_[29] = D),
            (_[30] = v),
            (_[31] = b))
          : (b = _[31]),
        b
      )
    }
  },
  sWz1(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl"),
      i = n("g2p6")
    let l = (0, a.bD)(r.u, (e) => null),
      o = (0, a.i1)(r.u, (e, { get: t }) => {
        let n = t(l, e)
        return n?.accountId === t(i.Sk) && n?.isCurrent?.(t) !== !1 ? n : null
      })
    n.d(
      t,
      {},
      {
        G: function (e, t, n) {
          e.set(l, t, n)
        },
        X: o,
      },
    )
  },
  CxPc(e, t, n) {
    var a = n("ZU27"),
      r = n("dt5v")
    n.d(
      t,
      {},
      {
        A: function (e) {
          switch (e.target.type) {
            case "sandbox":
              return e.target.sandboxPath
            case "file-id":
            case "page-file":
              return e.target.fileId
            case "mounted-library":
              return e.target.mountedLibraryFileId
          }
        },
        L: function (e, { conversationId: t, hostId: n, path: i }) {
          for (let l of (0, a.Om)(e)) {
            if (l.tabType.kind !== r.S || l.props.path !== i || (null != n && l.props.hostId !== n)) continue
            let e = l.props.chatGptFile
            if (e?.conversationId === t && null == e.sharedConversationId && !0 !== e.artifactInteractionExcluded)
              return e
          }
          return null
        },
      },
    )
  },
  oMAH(e, t, n) {
    n.d(t, { WW: () => I, dd: () => x, Q0: () => w })
    var a = n("fo2r"),
      r = n("TDcV"),
      i = n("SPnB"),
      l = n("SGsN"),
      o = n("svjy"),
      s = n("OWtl"),
      u = n("Kwur"),
      d = n("OOaz"),
      c = n("Kktf"),
      g = n("r5OT"),
      f = n("srYL"),
      m = n("xvF4")
    let p = (0, m.a)({
      name: "bell-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 4.060059, y: 2.766357, width: 23.880791, height: 26.466797 },
        visualBounds: { x: 4.060059, y: 2.766357, width: 23.880791, height: 26.466797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.060059, y: 2.766357, width: 23.880791, height: 26.466797 },
        center: { x: 16.000455, y: 15.999756 },
        insets: { top: 2.766357, right: 4.05915, bottom: 2.766846, left: 4.060059 },
        anchors: {
          frame: { x: 16, y: 16 },
          ink: { x: 16.000455, y: 15.999756 },
          foreground: { x: 16.000455, y: 15.999756 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16 2.775c2.85 0 5.2 0.975 6.875 2.625 1.65 1.675 2.55 3.95 2.675 6.425l0.25 4.9c0.025 0.25 0.075 0.475 0.2 0.7l1.65 3.2c0.325 0.625 0.425 1.425 0.075 2.125-0.375 0.75-1.125 1.15-2.075 1.15h-3.475c-0.45 3.025-3.05 5.325-6.175 5.325-3.125 0-5.725-2.3-6.175-5.325h-3.475c-0.95 0-1.7-0.4-2.075-1.15-0.35-0.7-0.25-1.5 0.075-2.125l1.65-3.2c0.125-0.225 0.175-0.45 0.2-0.7l0.25-4.9c0.125-2.475 1.025-4.75 2.675-6.425 1.675-1.65 4.025-2.625 6.875-2.625zM11.65 23.9c0.425 2.025 2.2 3.525 4.35 3.525 2.15 0 3.925-1.5 4.35-3.525h-8.7zM16 4.575c-2.425 0-4.3 0.825-5.6 2.1-1.275 1.3-2.05 3.15-2.175 5.25l-0.225 4.875c-0.025 0.5-0.175 1-0.4 1.45l-1.65 3.2c-0.125 0.25-0.1 0.425-0.05 0.5 0 0.025 0.025 0.05 0.075 0.075 0.05 0.025 0.15 0.075 0.375 0.075h19.3c0.225 0 0.325-0.05 0.375-0.075 0.05-0.025 0.075-0.05 0.075-0.075 0.05-0.075 0.075-0.25-0.05-0.5l-1.65-3.2c-0.225-0.45-0.375-0.95-0.4-1.45l-0.225-4.875c-0.125-2.1-0.875-3.95-2.175-5.25-1.3-1.275-3.175-2.1-5.6-2.1z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var h = n("IDma"),
      v = n("O666"),
      y = n("dvYj"),
      b = n("CTBG"),
      _ = n("MwEz")
    let x = (0, a.bD)(s.u, (e) => "idle")
    function w(e, t) {
      let n = e.get(r.j),
        a = !0
      return e.watch(({ get: i }) => {
        if (i(r.j) !== n || null != i(c.j8, t) || i(c.Wb, t) || (0, c.QN)(i(c.F1, t))) return
        let l = i(c.jS, t)
        if (null == l) return
        let o = i(g.dS, l),
          s = a
        if (((a = !1), !s && !Object.values(o).includes("waiting"))) return
        let u = e.get(c.Jv, t)
        if (null != u && 0 !== Object.keys(o).length)
          for (let [n, a] of ((0, g.TI)(e, l, { current_node: e.get(c.Od, t), mapping: u }),
          Object.entries(e.get(g.dS, l))))
            ("waiting" === a || s) &&
              (e.set(g.dS, l, { ...e.get(g.dS, l), [n]: "resumed" }), I(e, (0, d.createChatGptThreadId)(t), n))
      })
    }
    async function I(e, t, n) {
      let a = e.get(c.jS, t)
      if (null == a || null != e.get(c.j8, t) || "pending" === e.get(x, n)) return
      let s = e.get(r.j),
        d = e.get(i.Kw),
        g = () => {
          if (e.get(r.j) !== s) return null
          let a = (0, c.r7)(e.get, t, n),
            i = (0, f.px)(a)?.state
          return "offered" === i || "accepting" === i ? (a ?? null) : null
        }
      if (null != g()) {
        e.set(x, n, "pending")
        try {
          let l = await u.Request.safePost("/image-gen/delayed/accept", {
              requestBody: { conversation_id: a, message_id: n },
              signal: AbortSignal.timeout(3e4),
            }),
            w = g()
          ;(null != w && (0, c.p0)(e, t, { ...w, metadata: { ...w.metadata, image_gen_delayed: l } }),
            e.set(x, n, "idle"),
            e.get(r.j) === s &&
              e.get(i.Kw) === d &&
              (async function (e, t, n) {
                let a = e.get(v.$Q, "2023018368")?.get("delayed_gen_allowance", {}),
                  r = e.get(i.PO),
                  l = r.authenticatedAccountId,
                  s = r.authenticatedUserId,
                  d = r.accountUserId
                if (
                  null == a ||
                  !("enabled" in a) ||
                  !0 !== a.enabled ||
                  !("notification_beacon_enabled" in a) ||
                  !0 !== a.notification_beacon_enabled ||
                  !(0, _.Y7)() ||
                  e.get(i.mZ) ||
                  null == l ||
                  null == s ||
                  null == d ||
                  !(0, h.t)(e, l, r.userId)
                )
                  return
                try {
                  if (await (0, _.MR)()) {
                    let { settings: t } = await e.queryClient.fetchQuery({
                        queryKey: ["chatgpt-notification-settings", s, l],
                        queryFn: ({ signal: e }) =>
                          u.Request.safeGet("/notifications/settings", {
                            expectedIdentity: { accountId: l, userId: s },
                            signal: e,
                          }),
                        staleTime: 0,
                      }),
                      n = t.find((e) => "responses" === e.category)?.options.find((e) => "push" === e.channel)?.enabled
                    if (!1 !== n) return
                  }
                } catch {
                  return
                }
                let c = e.get(b.f0, t)?.find((e) => e.id === n),
                  g = (0, f.px)(c)
                if (
                  null == g ||
                  ("queued" !== g.state && "in_progress" !== g.state) ||
                  !(0, _.Y7)() ||
                  e.get(i.mZ) ||
                  !(0, h.t)(e, l, r.userId) ||
                  e.get(i.PO).accountUserId !== d
                )
                  return
                let x = e.get(o.g)
                ;(0, y.JR)(
                  e,
                  t,
                  {
                    type: "beacon_ui_response",
                    beacon_id: "delayed_image_gen_notification",
                    beacon_name: "Delayed Image Generation Notification",
                    show_timing: "immediate",
                    ui_info: {
                      type: "beacon_banner_info",
                      banner_design: "default",
                      banner_position: null,
                      dismiss_variant: "dismiss_on_send",
                      icon_image_size: "large",
                      icon_image_url: `data:image/svg+xml;base64,${btoa((0, m.c)(p, { attributes: { color: "#0d0d0d" } }))}`,
                      icon_image_url_dark: `data:image/svg+xml;base64,${btoa((0, m.c)(p, { attributes: { color: "#fff" } }))}`,
                      informational_link: null,
                      title: g.is_gif
                        ? x.formatMessage({
                            id: "chatgpt.image_gen.create_later.notification_banner.title.gif",
                            defaultMessage: "Get notified when your GIF is ready.",
                            description:
                              "Short headline in the banner above the ChatGPT composer after a signed-in web user schedules an animated GIF with Generate later. Invites the user to enable browser push notifications for completion of that GIF.",
                          })
                        : x.formatMessage({
                            id: "chatgpt.image_gen.create_later.notification_banner.title",
                            defaultMessage: "Get notified when your image is ready.",
                            description:
                              "Short headline in the banner above the ChatGPT composer after a signed-in web user successfully schedules an image with Generate later. It invites the user to enable browser push notifications for image completion.",
                          }),
                      description: g.is_gif
                        ? x.formatMessage({
                            id: "chatgpt.image_gen.create_later.notification_banner.description.gif",
                            defaultMessage: "We\u2019ll let you know when GIF generation finishes.",
                            description:
                              "Reassuring body text in the browser notification banner above the ChatGPT composer after a signed-in web user schedules an animated GIF with Generate later. Enabling notifications lets ChatGPT notify the user when that GIF is ready.",
                          })
                        : x.formatMessage({
                            id: "chatgpt.image_gen.create_later.notification_banner.description",
                            defaultMessage: "We\u2019ll let you know when image generation finishes.",
                            description:
                              "Reassuring body text in the browser notification banner above the ChatGPT composer after a signed-in web user schedules an image with Generate later. Enabling notifications lets ChatGPT notify the user when the scheduled image is ready.",
                          }),
                    },
                    action_items: [
                      {
                        id: "delayed_image_gen_notification_enable",
                        type: "primary",
                        text: x.formatMessage({
                          id: "chatgpt.image_gen.create_later.notification_banner.button.enable",
                          defaultMessage: "Notify me",
                          description:
                            "Short primary button label in the notification banner above the ChatGPT composer after a signed-in web user schedules an image with Generate later. Clicking it requests browser notification permission if needed, registers this browser for push notifications, and turns on Responses push notifications in ChatGPT settings.",
                        }),
                        action_v2: {
                          action_enum: "enable_web_push_and_responses_push",
                          account_id: l,
                          account_user_id: d,
                        },
                      },
                    ],
                  },
                  "chat",
                )
              })(e, t, n).catch(() => {}))
        } catch {
          let t = g()
          if (null == t) return void e.set(x, n, "idle")
          ;(e.set(x, n, "failed"),
            e
              .get(l.Id)
              .danger(
                (0, f.px)(t)?.is_gif
                  ? e
                      .get(o.g)
                      .formatMessage({
                        id: "chatgpt.image_gen.create_later.card.toast.action_failed.gif",
                        defaultMessage: "Couldn't update the scheduled GIF. Please try again.",
                        description:
                          "Error toast after a signed-in Free user tries to schedule or resume an animated GIF in the Create Later card and the action fails. Asks the user to retry the scheduling action.",
                      })
                  : e
                      .get(o.g)
                      .formatMessage({
                        id: "chatgpt.image_gen.create_later.card.toast.action_failed",
                        defaultMessage: "Couldn't update the scheduled image. Please try again.",
                        description:
                          "Error toast when scheduling or resuming a delayed image request fails or times out. Retrying safely uses the same request.",
                      }),
                { errorAnalytics: { toastId: "chatgpt.image_gen.create_later.card.toast.action_failed" } },
              ))
        }
      }
    }
  },
  oAoP(e, t, n) {
    var a = n("zPtR"),
      r = n("ETwP"),
      i = n("ylgz"),
      l = n("yGJW"),
      o = n("Kktf")
    function s(e, t, n) {
      let {
        generationId: a,
        parentGenerationId: r,
        model: i,
        imageIndex: l,
        sourceOperation: s,
      } = n.chatGptImageMetadata ?? {}
      return {
        mimeType: n.chatGptImageMetadata?.mimeType,
        conversationId: e.get(o.jS, t) ?? void 0,
        messageId: n.chatGptMessageId,
        generationId: a,
        parentGenerationId: r,
        model: i,
        imageIndex: l,
        sourceOperation: s,
        source: "chat",
        fileId: n.src?.match(/^(?:file-service|sediment):\/\/(.+)$/)?.[1],
      }
    }
    n.d(
      t,
      {},
      {
        E: function (e, t, n, a, i = !1, o) {
          n?.chatGptMessageId == null ||
            (0, l.yy)(e, r.G, {
              action: {
                annotation_enter: "CHATGPT_IMAGEGEN_EDITOR_ACTION_ANNOTATION_ENTERED",
                annotation_edit: "CHATGPT_IMAGEGEN_EDITOR_ACTION_ANNOTATION_EDITED",
              }[a],
              metadata: s(e, t, n),
              editorMode: i ? "CHATGPT_IMAGEGEN_EDITOR_MODE_MARKUP" : "CHATGPT_IMAGEGEN_EDITOR_MODE_ANNOTATION",
              surface: o,
            })
        },
        _: function (e, t, n, { editMode: o, annotationCount: u, document: d, surface: c, attribution: g }) {
          let f,
            m = d?.objects.filter((e) => "comment" === e.kind),
            p = o
          ;(null == d
            ? (f = (0, i.Xb)() ? "mobile" : "desktop")
            : (p = d.objects.length > 0 ? "markup" : "transformation"),
            (0, l.yy)(e, r.pE, {
              editMode: p,
              imageSource: g?.imageSource,
              editEntryPoint: g?.editEntryPoint,
              surface: c,
              annotationCount: (0, a.At)(m?.length ?? u),
              markupObjectCount:
                null == d
                  ? void 0
                  : (0, a.At)(d.objects.filter((e) => "comment" !== e.kind && "eraser" !== e.kind).length),
              device: f,
              metadata: null == d ? void 0 : s(e, t, n),
            }))
        },
      },
    )
  },
  YCHf(e, t, n) {
    var a = n("AuIy"),
      r = n("ccwJ"),
      i = n("Vi6J"),
      l = n("Wc42"),
      o = n("srYL"),
      s = n("YkoD")
    n.d(
      t,
      {},
      {
        c: function (e, t) {
          let n = new Map(),
            u = -1,
            d = -1
          for (let [t, o] of e.entries()) {
            let e = (0, r.DJ)(o),
              c = e || (0, s.g1)(o)
            e && (d = t)
            let g = c ? t : (n.get((0, l.g)(o.metadata?.parent_id) ?? "") ?? (u >= 0 ? u : t))
            ;(n.set((0, a.D2)(o), g), (c || (0, i.j_)(o.author.name)) && (u = g))
          }
          let c = (null == t ? void 0 : n.get(t)) ?? d,
            g = e[c]
          if (null == g) return null
          let f = e.filter((e) => !((0, o.o$)(e) || (0, o.PM)(e)) && n.get((0, a.D2)(e)) === c),
            m = null != t && f.some((e) => e.id === t)
          if (
            f.some(
              (e) =>
                (!m && e.metadata?.image_gen_async) ||
                (m && null != (0, o.px)(e)) ||
                e.metadata?.image_gen_multi_stream ||
                e.metadata?.image_gen_task_id ||
                e.metadata?.image_gen_skip_status === "skipped" ||
                null != (0, o.xs)(e) ||
                null != (0, s.SM)(e) ||
                (0, s.wD)(e) ||
                ("assistant" === e.author.role && (0, a.Lv)(e.metadata?.finish_details)?.type === "content_filter") ||
                (!m && (0, r._o)(e, { isActiveTurn: !0, isStreaming: !1 }).some((e) => null != e.src)),
            )
          )
            return null
          let p = f.filter((e) => (0, i.j_)(e.author.name))
          if (
            !m &&
            p.some(
              (e) =>
                "multimodal_text" === e.content.content_type ||
                "assistant" === e.recipient ||
                ("text" === e.content.content_type && e.metadata?.is_visually_hidden_from_conversation),
            )
          )
            return null
          let h = p.at(-1) ?? g,
            v = (0, a.Lv)(h.metadata?.finish_details)
          return {
            message: g,
            lastMessageId: h.id,
            isTimedOut: m,
            isStopped: v?.type === "interrupted" && ("client_stopped" === v.reason || "user_interrupted" === v.reason),
          }
        },
      },
    )
  },
  VnaB(e, t, n) {
    var a = n("SZCv"),
      r = n.n(a),
      i = n("fo2r"),
      l = n("AuIy"),
      o = n("ASxG"),
      s = n("TDcV"),
      u = n("OWtl"),
      d = n("Nwp9"),
      c = n("ISgP"),
      g = n("Kktf"),
      f = n("YCHf")
    let m = o
        .YOg(
          o.Ikc({ accountId: o.YjP().nullable(), conversationId: o.YjP(), generationKey: o.YjP(), messageId: o.YjP() }),
        )
        .max(100)
        .catch([]),
      p = (0, d.m3)("chatgpt-image-generation-poll-timeouts", m.parse(void 0), {
        coerceStoredValue: (e) => m.parse(e),
      }),
      h = (0, i.i1)(
        u.u,
        (e, { get: t }) => {
          let n = t(s.j),
            a = t(p).filter((t) => t.accountId === n && t.conversationId === e)
          if (0 === a.length) return a
          let r = t(c.Op, e)?.at(-1)
          if (null == r) return null
          let i = a.filter((e) => e.generationKey === r.id)
          if (0 === i.length) return i
          let o = t(g.Od, e),
            u = t(g.Jv, e)
          if (null == o || null == u) return null
          let d = (0, l.Ph)({ current_node: o, mapping: u }),
            m = new Map()
          for (let e of i) {
            let t = (0, f.c)(d, e.messageId)
            t?.isTimedOut && null != t.message.id && m.set(t.message.id, e)
          }
          return Array.from(
            new Set(
              r.turn.items
                .flatMap((e) => ("chatgpt-reasoning-group" === e.type ? e.items : [e]))
                .flatMap((e) =>
                  "generated-image" === e.type && "in_progress" === e.status && null != e.chatGptMessageId
                    ? [e.chatGptMessageId]
                    : [],
                ),
            ),
          ).flatMap((e) => {
            let t = (0, f.c)(d, e),
              n = t?.isTimedOut && null != t.message.id ? m.get(t.message.id) : null
            return null == n ? [] : [{ ...n, messageId: e }]
          })
        },
        { isEqual: r() },
      )
    n.d(t, {}, { $: h, a: p })
  },
  oIOX(e, t, n) {
    var a = n("fo2r"),
      r = n("AuIy"),
      i = n("ASxG"),
      l = n("SPnB"),
      o = n("OWtl"),
      s = n("CTBG"),
      u = n("Kktf")
    let d = i.Ikc({
        query: i.YjP().refine((e) => e.trim().length > 0),
        source: i.euz("conversational_onboarding_interactive_image"),
        onboarding_renderer: i.euz("dil"),
        onboarding_level: i.euz("l1"),
        onboarding_use_case: i.euz("create_an_image"),
        onboarding_action_id: i.euz("interactive.create_an_image"),
        onboarding_client_action: i.euz("open_image_generation_composer"),
      }),
      c = d.extend({
        source: i.euz("conversational_onboarding_configured_menu"),
        onboarding_use_case: i.euz("image").optional(),
        onboarding_action_id: i.YjP().min(1),
        onboarding_capability: i.euz("image"),
        onboarding_response_mode: i.euz("live").default("live"),
      }),
      g = i.Ikc({
        followups_v2_followup_clicked: i.euz(!0),
        followups_v2_followup_source: i.euz("conversational_onboarding_configured_menu"),
        onboarding_selected_action_id: i.YjP().min(1).optional(),
        onboarding_experience_offer: i.Ikc({ selected_action_id: i.YjP().min(1) }).optional(),
        source_message_id: i.YjP().min(1).optional(),
      }),
      f = i.Ikc({ actions: i.YOg(i.L5J()) }),
      m = i.Ikc({ content_type: i.euz("text"), parts: i.YOg(i.YjP()) }),
      p = i.YOg(i.L5J()),
      h = i.Ikc({
        type: i.euz("dil"),
        name: i.k5n(["follow_up_action_bar", "conversational_onboarding_follow_up_pills"]),
        dil: i.L5J(),
      }),
      v = (0, a.bD)(o.u, (e) => null),
      y = (0, a.i1)(o.u, ([e, t], { get: n }) => {
        if (
          null == t ||
          null == n(l.chatGptAuthenticatedAccountId$) ||
          null == n(l.chatGptAuthenticatedUserId$) ||
          (0, u.r7)(n, e, t)?.metadata?.followups_v2_followup_clicked !== !0
        )
          return !1
        let a = n(s.g4, e) ?? [],
          r = a.findIndex(({ id: e }) => e === t),
          i = a[r],
          o = m.safeParse(i?.content)
        return (
          i?.author.role === "user" &&
          o.success &&
          _(a.slice(0, r), i.metadata?.source_message_id, o.data.parts.join(""), i.metadata)
        )
      })
    function b(e, t, n) {
      if (e?.author.role !== "assistant" || "finished_successfully" !== e.status) return !1
      let a = p.safeParse(e.metadata?.content_references)
      if (!a.success) return !1
      let i = 0,
        l = 0
      for (let e of a.data) {
        let a = h.safeParse(e)
        if (!a.success || (null != n && "follow_up_action_bar" !== a.data.name)) continue
        let o = f.safeParse((0, r.Lv)(a.data.dil)?.initialState),
          s = o.success ? o : f.safeParse(a.data.dil)
        if (s.success)
          for (let e of s.data.actions)
            if (null != n) {
              let a = (0, r.Lv)(e),
                o = n.onboarding_selected_action_id ?? n.onboarding_experience_offer?.selected_action_id
              if (a?.query !== t || (null != o && a.onboarding_action_id !== o)) continue
              ;(i++, c.safeParse(e).success && l++)
            } else {
              let n = d.safeParse(e)
              n.success && n.data.query === t && (i++, l++)
            }
      }
      return 1 === i && 1 === l
    }
    function _(e, t, n, a) {
      let r = g.safeParse(a)
      if (
        !r.success ||
        "string" != typeof n ||
        "string" != typeof t ||
        (null != r.data.source_message_id && r.data.source_message_id !== t)
      )
        return !1
      let i = e.findIndex(({ id: e }) => e === t),
        l = e[i],
        o = e.slice(0, i).findLast(({ author: e }) => "user" === e.role)
      return (
        i >= 0 &&
        l?.metadata?.model_dil == null &&
        l?.metadata?.model_dil_v2 == null &&
        l?.metadata?.chatgpt_sdk == null &&
        o?.author.metadata?.real_author === "onboarding" &&
        o.metadata?.is_visually_hidden_from_conversation === !0 &&
        b(l, n, r.data)
      )
    }
    n.d(
      t,
      {},
      {
        Jy: function (e, t, n, a, i) {
          let o = e.get(l.chatGptAuthenticatedAccountId$),
            s = e.get(l.chatGptAuthenticatedUserId$),
            d = e.get(u.Jv, t)
          if (null == o || null == s || null == d) return
          let c = (0, r.UI)({ mapping: d, current_node: i }),
            g = c.at(-1),
            f = m.safeParse(g?.content),
            p = c.findIndex(({ id: e }) => e === n),
            h = c.slice(0, p).findLast(({ author: e }) => "user" === e.role)
          !(p < 0) &&
            g?.id === i &&
            "user" === g.author.role &&
            g.metadata?.followups_v2_followup_clicked === !0 &&
            f.success &&
            f.data.parts.join("") === a.trim() &&
            ("conversational_onboarding_interactive_image" === g.metadata.followups_v2_followup_source
              ? h?.author.metadata?.real_author === "onboarding" &&
                h.metadata?.is_visually_hidden_from_conversation === !0 &&
                b(c[p], a)
              : _(c.slice(0, -1), n, a, g.metadata)) &&
            e.set(v, t, { userMessageId: i, accountId: o, userId: s })
        },
        MO: y,
        bC: function (
          e,
          { conversationId: t, parentMessageId: n, systemHints: a, attachments: i, messageMetadata: o },
        ) {
          if (
            a.length > 0 ||
            i.length > 0 ||
            o?.image_prompt_id != null ||
            o?.image_feature != null ||
            o?.image_send_uuid != null ||
            null != e.get(u.j8, t)
          )
            return a
          let s = e.get(u.Jv, t)
          if (null == s) return a
          let d = (0, r.UI)({ mapping: s, current_node: n ?? e.get(u.Od, t) }),
            c = e.get(v, t)
          if (
            null != c &&
            c.accountId === e.get(l.chatGptAuthenticatedAccountId$) &&
            c.userId === e.get(l.chatGptAuthenticatedUserId$) &&
            d.some(({ id: e }) => e === c.userMessageId)
          )
            return ["onboarding"]
          let g = !1
          for (let [e, t] of d.entries()) {
            if ("user" !== t.author.role) continue
            let n = m.safeParse(t.content)
            if (
              t.author.metadata?.real_author === "onboarding" &&
              t.metadata?.is_visually_hidden_from_conversation === !0
            ) {
              g = !0
              continue
            }
            if (
              (t.metadata?.followups_v2_followup_clicked === !0 &&
                n.success &&
                _(d.slice(0, e), t.metadata?.source_message_id, n.data.parts.join(""), t.metadata)) ||
              (g &&
                t.metadata?.followups_v2_followup_clicked === !0 &&
                "conversational_onboarding_interactive_image" === t.metadata.followups_v2_followup_source &&
                n.success &&
                b(d[e - 1], n.data.parts.join("")))
            )
              return ["onboarding"]
            g = !1
          }
          return a
        },
        ro: function (e, t, n, a, i) {
          return (
            (0, r.Lv)(i)?.onboarding_selected_action_id != null &&
            null != e.get(l.chatGptAuthenticatedAccountId$) &&
            null != e.get(l.chatGptAuthenticatedUserId$) &&
            null == e.get(u.j8, t) &&
            _(e.get(s.g4, t) ?? [], n, a, i)
          )
        },
      },
    )
  },
  Is12(e, t, n) {
    ;(0, n("AApV").createContext)(null)
  },
  xEXG(e, t, n) {
    var a = n("niyd"),
      r = n("kjzf"),
      i = n("Qj3r"),
      l = n("fo2r"),
      o = n("Ietk"),
      s = n("SPnB"),
      u = n("h6fL"),
      d = n("wsqD"),
      c = n("GaA7"),
      g = n("OWtl"),
      f = n("rvFo")
    function m({
      isCurrentAccountLoading: e,
      isWorkspaceAccount: t,
      isWorkspaceSettingsError: n,
      isWorkspaceSettingsLoading: a,
      shouldCheckWorkspaceSettings: r,
      workspacePermissions: i,
    }) {
      return e
        ? "loading"
        : !1 !== t || r
          ? a
            ? "loading"
            : n || void 0 === i
              ? "unavailable"
              : null == i || i.includes("chatgpt.workspace.project.crud")
                ? "allowed"
                : "disabled_by_admin"
          : "allowed"
    }
    n.d(
      t,
      {},
      {
        d: m,
        e: function () {
          let e,
            t,
            n,
            p,
            h = (0, a.c)(17),
            v = (0, l.gh)(g.u),
            y = (0, l.Ul)(o.nw),
            { authMethod: b } = (0, u.As)(),
            _ = (0, l.Ul)(s.chatGptAuthenticatedAccountId$),
            x = (0, l.Ul)(s.kf),
            w = "loaded" === x.status ? "workspace" === x.structure : void 0,
            I = w ? _ : null,
            k = "chatgpt" === b && null != I
          ;(h[0] !== v || h[1] !== y || h[2] !== I
            ? ((e =
                null == I
                  ? r.hT
                  : async (e) => {
                      let { signal: t } = e
                      if (y) throw Error("Account input subscription unavailable")
                      return (await (0, o.uc)(v, t), (0, d.K)(I, { signal: t }))
                    }),
              (h[0] = v),
              (h[1] = y),
              (h[2] = I),
              (h[3] = e))
            : (e = h[3]),
            h[4] !== I ? ((t = ["accounts", "settings", I]), (h[4] = I), (h[5] = t)) : (t = h[5]),
            h[6] !== k || h[7] !== e || h[8] !== t
              ? ((n = {
                  enabled: k,
                  queryFn: e,
                  queryKey: t,
                  staleTime: c.appServices?.accessInputs == null ? f.D.ONE_MINUTE : 0,
                }),
                (h[6] = k),
                (h[7] = e),
                (h[8] = t),
                (h[9] = n))
              : (n = h[9]))
          let { data: S, isError: M, isLoading: A } = (0, i.I)(n),
            j = "loading" === x.status,
            T = null != I,
            C = S?.permissions
          return (
            h[10] !== w || h[11] !== M || h[12] !== A || h[13] !== j || h[14] !== T || h[15] !== C
              ? ((p = m({
                  isCurrentAccountLoading: j,
                  isWorkspaceAccount: w,
                  isWorkspaceSettingsError: M,
                  isWorkspaceSettingsLoading: A,
                  shouldCheckWorkspaceSettings: T,
                  workspacePermissions: C,
                })),
                (h[10] = w),
                (h[11] = M),
                (h[12] = A),
                (h[13] = j),
                (h[14] = T),
                (h[15] = C),
                (h[16] = p))
              : (p = h[16]),
            p
          )
        },
      },
    )
  },
  KMqT(e, t, n) {
    var a = n("H5Qk"),
      r = n("v2mk")
    let i = (0, a.YK)({
      "local-computer-disabled": {
        id: "chatgptConversations.work.localComputerDisabled",
        defaultMessage:
          "Your workspace doesn\u2019t allow Work on this computer. Choose an approved remote project or another Work location.",
      },
      "location-unavailable": {
        id: "chatgptConversations.work.locationUnavailable",
        defaultMessage:
          "The selected Work location is no longer available. Start a new chat to use your workspace default.",
      },
      "project-incompatible": {
        id: "chatgptConversations.workProject.unavailable",
        defaultMessage: "Work in the cloud isn't available for this project",
      },
      "project-only-memory": {
        id: "chatgptConversations.workProject.projectOnlyMemory",
        defaultMessage:
          "Work in the cloud isn't available in projects with project-only memory. Start a new project with default memory to use Work in the cloud.",
      },
      "shared-project": {
        id: "chatgptConversations.workProject.shared",
        defaultMessage:
          "Work in the cloud isn't available in shared projects. Use a private project with default memory or work outside a project.",
      },
      "unsupported-project-type": {
        id: "chatgptConversations.workProject.unsupportedType",
        defaultMessage:
          "Work in the cloud isn't available in this type of project. Use a standard private project or work outside a project.",
      },
    })
    n.d(
      t,
      {},
      {
        _: function (e) {
          if (
            (0, r.E)(
              e,
              "location-unavailable",
              "local-computer-disabled",
              "project-incompatible",
              "project-only-memory",
              "shared-project",
              "unsupported-project-type",
            )
          )
            return i[e]
        },
      },
    )
  },
  wsqD(e, t, n) {
    var a = n("Ietk"),
      r = n("GaA7"),
      i = n("q77y"),
      l = n("Kwur")
    n.d(
      t,
      {},
      {
        K: async function (e, t) {
          let n = r.appServices?.accessInputs
          if (null == n)
            return l.Request.safeGet("/accounts/{account_id}/settings", {
              parameters: { path: { account_id: e } },
              additionalHeaders: t?.includeAccountHeader ? { "ChatGPT-Account-ID": e } : void 0,
              signal: t?.signal,
            })
          let o = (0, l.Go)(t?.includeAccountHeader ? e : void 0)
          return (0, a.vX)(await (0, i.P)(n.readWorkspaceSettings({ accountId: e, profile: o }), t?.signal))
        },
      },
    )
  },
  qle4(e, t, n) {
    n.d(t, { bj: () => i, hJ: () => l, lg: () => o })
    var a = n("WSqI"),
      r = n("WFY2")
    let i = "closed_agent_send_failed"
    function l(e, t) {
      let n = t.trim()
      return 0 === n.length ? e : 0 === e.length || /\s$/.test(e) ? `${e}${n}` : `${e} ${n}`
    }
    async function o(e, t, n) {
      if (!t) return null
      try {
        return await (async function () {
          let e = { stack: [], error: void 0, hasError: !1 }
          try {
            throw Error("Client coordination service is unavailable")
          } catch (t) {
            ;((e.error = t), (e.hasError = !0))
          } finally {
            ;(0, a._)(e)
          }
        })()
      } catch (e) {
        return (r.v.error("[Composer] failed to fetch ide-context", { safe: {}, sensitive: { error: e } }), null)
      }
    }
  },
  P8HG(e, t, n) {
    var a = n("Nwp9")
    let r = (0, a.m3)("global-dictation-first-use-nudge-state-v1", "idle"),
      i = (0, a.m3)("global-dictation-nudge-successful-count-v1", 0)
    n.d(
      t,
      {},
      {
        Hy: function (e) {
          e.set(r, "dismissed")
        },
        VS: function (e) {
          "dismissed" === e.get(r) || e.get(i) >= 3 || (e.set(i, (e) => e + 1), 3 === e.get(i) && e.set(r, "eligible"))
        },
        aR: r,
        lN: function ({ hotkeyState: e, isGlobalDictationEnabled: t, nudgeState: n, successfulDictations: a }) {
          return (
            t &&
            "eligible" === n &&
            a >= 3 &&
            e?.supported === !0 &&
            null == e.configuredHotkey &&
            null == e.configuredToggleHotkey
          )
        },
        n1: i,
      },
    )
  },
  SKhr(e, t, n) {
    var a = n("qwal"),
      r = n("agQa")
    let i = "data-content-search-match-id",
      l = "codex-thread-find-shadow-style",
      o = `
mark[data-search-match] {
  background-color: var(--color-chart-yellow);
  color: var(--color-text);
  border-radius: var(--radius-2xs);
}

mark[data-search-match][data-active] {
  background-color: var(--color-chart-orange);
}
`
    function s(e, t) {
      return `${e}:${t}`
    }
    function u(e) {
      return `[${i}="${k(e)}"]`
    }
    function d(e, t, n) {
      let a = k(`${t}`),
        r = "additions" === n ? "[data-additions]" : "deletions" === n ? "[data-deletions]" : null
      for (let t of e) {
        if (null != r) {
          var i
          let e =
            c({
              root: t,
              selector: `[data-line="${a}"][data-line-type="${"additions" === n ? "change-addition" : "change-deletion"}"]`,
            }) ??
            c({ root: t, selector: `${r}[data-line="${a}"]` }) ??
            c({ root: t, selector: `${r} [data-line="${a}"]` }) ??
            c({ root: t, selector: `[data-line="${a}"] ${r}` })
          if (null != e) return e
          if (
            ((i = t) instanceof HTMLElement && (i.matches("[data-additions]") || i.matches("[data-deletions]"))) ||
            null != i.querySelector("[data-additions], [data-deletions]")
          )
            continue
        }
        let e = c({ root: t, selector: `[data-line="${a}"]` })
        if (null != e) return e
      }
      return null
    }
    function c({ root: e, selector: t }) {
      if (e instanceof HTMLElement && e.matches(t)) return e
      let n = e.querySelector(t)
      return null != n ? n : null
    }
    function g(e) {
      let t = e.ownerDocument.getSelection()
      return t?.rangeCount !== 1 || t.isCollapsed ? null : t
    }
    function f(e, t) {
      let n = e.parentNode
      if (null == n) return
      let a = t?.anchorNode === e || t?.focusNode === e ? Array.from(n.childNodes).indexOf(e) : 0
      ;(w(
        t,
        e,
        () => {
          for (; e.firstChild;) n.insertBefore(e.firstChild, e)
          n.removeChild(e)
        },
        (t, r) => (t === e ? { node: n, offset: a + r } : { node: t, offset: r }),
      ),
        n instanceof HTMLElement && null != n.closest(".katex-html") && n.normalize())
    }
    function m(e) {
      let t = e.trim(),
        n = (0, a.e)(t)
      return ({ roots: e, maxMatches: a, refresh: r, foldSpaces: i }) => {
        let l = []
        for (let o of e) {
          if (!t || l.length >= a) break
          let { text: e, segments: s } = v(h(o)),
            u = i ? y(e) : e,
            { offsets: d } = n(u, a - l.length)
          l.push(...x(s, b(e, u, d), r))
        }
        return l
      }
    }
    function p(e, t) {
      let n = [e]
      if (!t.includeShadowRoots) return n
      let a = [e]
      for (; a.length > 0;) {
        let e = a.pop()
        if (null == e) continue
        let t = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT),
          r = t.currentNode
        for (; null != r;)
          (r instanceof HTMLElement &&
            null != r.shadowRoot &&
            ((function (e) {
              if (null != e.getElementById(l)) return
              let t = document.createElement("style")
              ;((t.id = l), (t.textContent = o), e.append(t))
            })(r.shadowRoot),
            n.push(r.shadowRoot),
            a.push(r.shadowRoot)),
            (r = t.nextNode()))
      }
      return n
    }
    function* h(e) {
      let t = "script, style, textarea, [hidden], [inert], [contenteditable='true'], [data-thread-find-skip]"
      if (null != (e instanceof ShadowRoot ? e.host : e).closest(t)) return
      let n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode: (e) =>
          e instanceof Element
            ? e.matches(t)
              ? NodeFilter.FILTER_REJECT
              : e instanceof HTMLBRElement
                ? NodeFilter.FILTER_ACCEPT
                : NodeFilter.FILTER_SKIP
            : !(e instanceof Text) ||
                0 === e.data.length ||
                null == e.parentElement ||
                e.parentElement.matches(
                  "[data-column-number], [data-line-number-content], [data-line-num], [data-line-old-num], [data-line-new-num]",
                )
              ? NodeFilter.FILTER_REJECT
              : NodeFilter.FILTER_ACCEPT,
      })
      for (let e = n.nextNode(); null != e; e = n.nextNode())
        (e instanceof Text || e instanceof HTMLBRElement) && (yield e)
    }
    function v(e) {
      let t = "",
        n = null,
        a = !1,
        r = []
      for (let i of e) {
        if (i instanceof HTMLBRElement) {
          a = !0
          continue
        }
        let e =
            i.parentElement?.closest("p, li, td, th, pre, h1, h2, h3, h4, h5, h6, blockquote, div, fieldset") ?? null,
          l = i.data,
          o = r.at(-1)
        ;(null == o || (!a && e === n) || /\s$/.test(o.data) || /^\s/.test(l) || (t += " "), (n = e), (a = !1))
        let s = t.length
        ;((t += l), r.push({ node: i, start: s, end: t.length, data: l }))
      }
      return { text: t, segments: r }
    }
    function y(e) {
      return e.trim().replace(/\s{2,}|[^\S ]/g, " ")
    }
    function b(e, t, n) {
      if (e.length === t.length || 0 === n.length) return n
      let a = /\s{2,}/g,
        r = e.length - e.trimStart().length
      a.lastIndex = r
      let i = a.exec(e)
      function l(t) {
        for (; null != i && i.index < t + r;) ((r += i[0].length - 1), (i = a.exec(e)))
        return t + r
      }
      return n.map(({ start: e, end: t }) => ({ start: l(e), end: l(t) }))
    }
    function _() {
      let e = document.createElement("mark")
      return (
        (e.className = "rounded-2xs bg-chart-yellow text-default data-[active]:bg-chart-orange"),
        (e.dataset.searchMatch = ""),
        e
      )
    }
    function x(e, t, n) {
      let a = [],
        r = e.length
      for (let i = t.length - 1; i >= 0; i -= 1) {
        let { start: l, end: o } = t[i],
          s = []
        for (; r > 0 && e[r - 1].end > l;) r--
        for (let t = r; t < e.length && e[t].start < o; t++) {
          let { node: a, start: r } = e[t]
          s.push(
            (function (e, t, n, a) {
              let r = e.parentElement
              if (0 === t && n === e.length && r?.childNodes.length === 1 && a?.staleMarks.delete(r)) return r
              let i = document.createRange()
              ;(i.setStart(e, t), i.setEnd(e, n))
              let l = _()
              return (
                w(
                  a?.selection ?? null,
                  e,
                  () => i.surroundContents(l),
                  (e, a) => (l.firstChild && t <= a && a <= n ? { node: l.firstChild, offset: a - t } : null),
                ),
                l
              )
            })(a, Math.max(0, l - r), Math.min(a.length, o - r), n),
          )
        }
        a.push(s)
      }
      return a.reverse()
    }
    function w(e, t, n, a) {
      if (!e?.anchorNode || !e.focusNode) return void n()
      let { anchorNode: r, anchorOffset: i, focusNode: l, focusOffset: o } = e,
        s = t.contains(r),
        u = t.contains(l)
      n()
      let d = s ? a(r, i) : null,
        c = u ? a(l, o) : null
      ;(d || c) &&
        e.setBaseAndExtent(
          d?.node ?? e.anchorNode,
          d?.offset ?? e.anchorOffset,
          c?.node ?? e.focusNode,
          c?.offset ?? e.focusOffset,
        )
    }
    function I(e) {
      return e instanceof HTMLElement && e.matches("mark[data-search-match]")
    }
    function k(e) {
      return "u" > typeof CSS && "function" == typeof CSS.escape
        ? CSS.escape(e)
        : e.replace(/\\/g, "\\\\").replace(/"/g, '\\"')
    }
    n.d(
      t,
      {},
      {
        AG: function (e, t) {
          e.toggleAttribute("data-active", t)
        },
        Cc: function ({ container: e, lineNumber: t, side: n, includeShadowRoots: a }) {
          return d(p(e, { includeShadowRoots: a }), t, n)
        },
        EG: function (e) {
          let t = null == e.equationIndex ? `${e.matchIndex}` : `equation:${e.equationIndex}:${e.matchIndex}`
          return `conversation:${e.turnKey}:${e.sourceItemId ?? e.unitId}:${t}`
        },
        GL: m,
        H$: y,
        IF: function (e) {
          return v(h(e)).text
        },
        Rw: u,
        Si: function (e) {
          let t = g(e)
          e.querySelectorAll("mark[data-search-match]").forEach((e) => f(e, t))
        },
        Uw: function (e) {
          return `diff:${e.path}:${e.hunkId}:${e.start}`
        },
        Xs: function (e) {
          e.querySelectorAll("mark[data-search-match]").forEach((e) => f(e, null))
        },
        Y4: async function (e, t, n, i) {
          let l = e.flatMap(({ element: e, maxMatches: t }, n) => {
              if (0 === t) return []
              let a = (e) => {
                  let { text: t, segments: a } = v(e)
                  return { targetIndex: n, segments: a, text: y(t), sourceText: t }
                },
                r = h(e),
                i = "[data-math-source]"
              if (null == e.querySelector(i) && null == e.closest(i)) return [a(r)]
              let l = [[]],
                o = !1
              for (let e of r)
                e.parentElement?.closest(i) != null ? (o = !0) : (o && (l.push([]), (o = !1)), l[l.length - 1].push(e))
              return l.map(a)
            }),
            o =
              null == n || 0 === l.length
                ? null
                : await (0, r.O)({ query: n, texts: l.map(({ text: e }) => e), maxMatches: 250 }, i)
          if (i.aborted || o?.error) return () => []
          let s = e.map(({ maxMatches: e }) => e),
            u = (0, a.e)(t),
            d = l.map(({ text: e, sourceText: t, targetIndex: n }, a) => {
              let r = null == o ? u(e, s[n]).offsets : (o.offsets[a] ?? []).slice(0, s[n])
              return ((s[n] -= r.length), b(t, e, r))
            })
          return () => {
            let t = e.map(() => [])
            return (
              l.forEach(({ segments: e, targetIndex: n }, a) => {
                0 === d[a].length ||
                  e.some(({ node: e, data: t }) => !e.isConnected || e.data !== t) ||
                  t[n].push(...x(e, d[a]))
              }),
              t
            )
          }
        },
        _S: _,
        aU: p,
        ew: d,
        gN: function (e, t) {
          let n = s(t.turnKey, t.unitId),
            a = `[data-content-search-unit-key="${k(n)}"]`
          return e.some((e) =>
            Array.from(e.addedNodes).some((e) => e instanceof Element && (e.matches(a) || null != e.querySelector(a))),
          )
        },
        j6: s,
        ki: function (e, t, n) {
          let a = { staleMarks: new Set(e.querySelectorAll("mark[data-search-match]")), selection: g(e) },
            r = m(n),
            i = /^\S+(?: \S+)+$/.test(n.trim()),
            l = t.map(({ element: e, maxMatches: t }) => {
              let n = i && "true" === e.dataset.searchMarkdown
              return r({ roots: [e], maxMatches: t, refresh: a, foldSpaces: n })
            })
          return (a.staleMarks.forEach((e) => f(e, a.selection)), l)
        },
        ly: function ({ element: e, matchId: t }) {
          e.setAttribute(i, t)
        },
        tk: function ({ container: e, matchId: t, includeShadowRoots: n }) {
          let a = u(t)
          for (let t of p(e, { includeShadowRoots: n })) {
            let e = t.querySelector(a)
            if (null != e) return e
          }
          return null
        },
        x_: function (e) {
          for (let t of e)
            if (
              !(function (e) {
                if ("childList" !== e.type) return !1
                if (I(e.target)) return !0
                let t = [...e.addedNodes, ...e.removedNodes],
                  n = !1
                for (let e of t)
                  if (!(e instanceof Text)) {
                    if (I(e)) {
                      n = !0
                      continue
                    }
                    return !1
                  }
                return n
              })(t)
            )
              return !0
          return !1
        },
      },
    )
  },
  agQa(e, t, n) {
    n.d(
      t,
      {},
      {
        O: function (e, t) {
          return new Promise((a) => {
            let r,
              i = { offsets: [], totalMatches: 0 }
            if (t?.aborted) return void a(i)
            try {
              r = new Worker(new URL(n.p + n.u(266731), n.b), Object.assign({}, { type: "module" }, { type: "module" }))
            } catch {
              a({ ...i, error: "regex-unavailable" })
              return
            }
            let l = (e) => {
                ;(clearTimeout(s), t?.removeEventListener("abort", o), r.terminate(), a(e))
              },
              o = () => l(i),
              s = setTimeout(() => l({ ...i, error: "regex-timeout" }), 1e3)
            ;(t?.addEventListener("abort", o, { once: !0 }),
              (r.onmessage = (e) => {
                l(e.data)
              }),
              (r.onerror = (e) => {
                ;(e.preventDefault(), l({ ...i, error: "regex-unavailable" }))
              }))
            try {
              r.postMessage(e)
            } catch {
              l({ ...i, error: "regex-unavailable" })
            }
          })
        },
      },
    )
  },
  h8aU(e, t, n) {
    n.d(
      t,
      {},
      {
        et: function (e, t) {
          return null == e || null == t ? null : (e.matches[t] ?? null)
        },
        rG: function (e, t) {
          let { query: n, routeContextId: a, stateDomain: r, result: i } = e
          return 0 === n.length || r !== t || null == i || i.domain !== t || i.contextId !== a ? null : i
        },
      },
    )
  },
  TwSq(e, t, n) {
    var a = n("fo2r"),
      r = n("QcW8"),
      i = n("ZU27"),
      l = n("gbrq"),
      o = n("tSEg"),
      s = n("h8aU")
    let u = { activeMatchOrdinal: 0, matches: 0, query: "" },
      d = (0, a.vP)(o.GD, []),
      c = (0, a.vP)(o.GD, null),
      g = (0, a.vP)(o.GD, { domain: "conversation", orchestrationId: null }),
      f = (0, a.un)(o.GD, ({ get: e }) => {
        let t = e(g),
          n = e(d).findLast(
            (e) => e.orchestrationId === t.orchestrationId && null != e.orchestration.getSource(t.domain),
          )
        return "page" === t.domain || n?.isDefault === !1
          ? t.domain
          : ("right-panel" === e(r.yP) || e(r.kF)) && e(l.SZ) && e(i.It.activeTab$)?.tabId === "diff"
            ? "diff"
            : t.domain
      }),
      m = (0, a.vP)(o.GD, !1),
      p = (0, a.vP)(o.GD, null),
      h = (0, a.vP)(o.GD, () => `content-search-input-${crypto.randomUUID()}`),
      v = (0, a.vP)(o.GD, "conversation"),
      y = (0, a.un)(o.GD, ({ get: e }) =>
        (function ({ activeOrchestrationId: e, domain: t, registrations: n }) {
          let a = n.findLast((e) => e.isDefault),
            r = [e, a?.orchestrationId]
          for (let e of r) {
            let a = n.findLast((n) => n.orchestrationId === e && null != n.orchestration.getSource(t))
            if (null != a) return a.orchestration
          }
          let i = n.findLast((e) => null != e.orchestration.getSource(t))
          if (null != i) return i.orchestration
          for (let e of r) {
            let t = n.findLast((t) => t.orchestrationId === e)
            if (null != t) return t.orchestration
          }
          return a?.orchestration ?? null
        })({ activeOrchestrationId: e(c), domain: e(v), registrations: e(d) }),
      ),
      b = (0, a.vP)(o.GD, ""),
      _ = (0, a.vP)(o.GD, new Map()),
      x = (0, a.vP)(o.GD, null),
      w = (0, a.vP)(o.GD, !1),
      I = (0, a.vP)(o.GD, null),
      k = (0, a.vP)(o.GD, null),
      S = (0, a.vP)(o.GD, null),
      M = (0, a.vP)(o.GD, u),
      A = (0, a.vP)(o.GD, null),
      j = (0, a.vP)(o.GD, []),
      T = (0, a.vP)(o.GD, null),
      C = (0, a.un)(o.GD, ({ get: e }) => {
        let t = e(j),
          n = e(T)
        return null != n && t.includes(n) ? n : (t.at(-1) ?? null)
      }),
      E = { query: "", current: 0, total: 0, pending: !1 },
      G = (0, a.SZ)(o.GD, E, ({ get: e, set: t }) => {
        let n,
          a = e(C),
          r = e(m),
          i = e(v),
          l = e(b)
        if (null == a || !r || "file" !== i || 0 === l.trim().length) return void t(E)
        let o = !1,
          s = null
        return (
          t({ query: l, current: 0, total: 0, pending: !0 }),
          a
            .getController()
            .then((e) => {
              o || ((n = (s = e).subscribe(() => t(e.getSnapshot()))), s.find(l), t(s.getSnapshot()))
            })
            .catch(() => {
              o || t({ query: l, current: 0, total: 0, pending: !1 })
            }),
          () => {
            ;((o = !0), n?.(), s?.close())
          }
        )
      })
    function N(e, t) {
      ;(e.set(T, t), F(e, "file"))
    }
    function P(e, t) {
      let n = e.get(C)
      null != n &&
        n
          .getController()
          .then((a) => {
            e.get(m) && "file" === e.get(v) && e.get(C) === n && a.find(e.get(b), t)
          })
          .catch(() => {})
    }
    let L = (0, a.un)(o.GD, ({ get: e }) => e(y)?.getSource(e(v))),
      O = (0, a.un)(o.GD, ({ get: e }) => {
        let t = e(L)
        return t?.domain === "page" ? t.contextId : null
      }),
      R = (0, a.un)(o.GD, ({ get: e }) => e(b).trim().length > 0),
      D = (0, a.un)(o.GD, ({ get: e }) =>
        (0, s.rG)(
          { query: e(b).trim(), routeContextId: e(x)?.contextId ?? "unavailable", stateDomain: e(v), result: e(x) },
          "conversation",
        ),
      ),
      U = (0, a.un)(o.GD, ({ get: e }) =>
        (0, s.rG)(
          { query: e(b).trim(), routeContextId: e(x)?.contextId ?? "unavailable", stateDomain: e(v), result: e(x) },
          "diff",
        ),
      ),
      z = (0, a.un)(o.GD, ({ get: e }) => {
        let t = e(x)
        return "page" !== e(v) || 0 === e(b).trim().length || t?.domain !== "page" || t.contextId !== e(O) ? null : t
      }),
      W = (0, a.un)(o.GD, ({ get: e }) => (0, s.et)(e(x), e(I)))
    function B(e, { selectDefaultTarget: t = !0 } = {}) {
      let n = e.get(g).orchestrationId
      ;(t && null != n && Z(e, n), e.set(m, !0))
      let a = !0
      e.set(p, {
        consume() {
          let e = a
          return ((a = !1), e)
        },
      })
    }
    function F(e, t, n) {
      var a
      let r = n ?? ((a = e), a.get(d).findLast((e) => e.isDefault)?.orchestrationId ?? null)
      ;(e.set(g, (e) => (e.domain === t && e.orchestrationId === r ? e : { domain: t, orchestrationId: r })),
        (e.get(m) && ("page" === t || "page" === e.get(v))) || (null != r && Z(e, r)))
    }
    function q(e) {
      ;("file" === e.get(v) && e.get(C)?.focus(),
        en(e),
        e.set(m, !1),
        e.set(_, new Map()),
        e.set(b, ""),
        e.set(x, null),
        e.set(w, !1),
        e.set(I, null))
    }
    function H(e, t) {
      ;(en(e), e.set(v, t), e.set(x, null), e.set(w, !1), e.set(I, null))
    }
    function $(e, t) {
      ;(e.get(_).size && t.trim() !== e.get(b).trim() && e.set(_, new Map()), e.set(b, t))
    }
    function K(e, t) {
      let n = e.get(x)
      if (null == t || null == n || 0 === n.matches.length) return void e.set(I, null)
      "conversation" === n.domain && ee(e, n.contextId)
      let a = et(t, n.matches.length)
      e.get(I) === a ? ea(e)?.ensureVisibleActiveMatch() : e.set(I, a)
    }
    function V(e) {
      if ("file" === e.get(v)) return void P(e, "next")
      let t = e.get(x)
      null != t && 0 !== t.matches.length && K(e, (e.get(I) ?? -1) + 1)
    }
    function Y(e) {
      if ("file" === e.get(v)) return void P(e, "previous")
      let t = e.get(x)
      null != t && 0 !== t.matches.length && K(e, (e.get(I) ?? 0) - 1)
    }
    function J(e, t) {
      if (!e.get(m)) return
      let n = ea(e)
      ;(t?.source == null || n?.getSource(e.get(v)) === t.source) &&
        n?.runSearch({
          recheckLoaded: t?.recheckLoaded,
          selectFirstMatch: !1,
          scrollToMatch: t?.revealActiveMatch ?? !1,
          activeMatchId: t?.activeMatchId,
        })
    }
    function Z(e, t) {
      let n = ea(e)
      ;(e.set(c, t), ea(e) !== n && (n?.preserveScrollBeforeResultClear(), Q(e)))
    }
    function Q(e) {
      let t = e.get(x),
        n = e.get(W)
      if (t?.domain === "conversation" && t.query === e.get(b).trim() && n && !e.get(_).has(t.contextId)) {
        let a = new Map(e.get(_))
        ;(a.set(t.contextId, n), e.set(_, a))
      }
      ;(e.set(x, null), e.set(I, null), e.set(w, null != ea(e) && e.get(m) && e.get(b).trim().length > 0))
    }
    function X(e, t) {
      return t?.domain === "conversation" ? e.get(_).get(t.contextId) : void 0
    }
    function ee(e, t) {
      let n = e.get(_)
      if (n.has(t)) {
        let a = new Map(n)
        ;(a.delete(t), e.set(_, a))
      }
    }
    function et(e, t) {
      if (t <= 0) return 0
      let n = e % t
      return n < 0 ? n + t : n
    }
    function en(e) {
      null != e.get(x) && ea(e)?.preserveScrollBeforeResultClear()
    }
    function ea(e) {
      return e.get(y)
    }
    n.d(
      t,
      {},
      {
        $C: function (e, t) {
          e.set(A, t)
        },
        $m: A,
        BU: h,
        Dh: function (
          e,
          t = { conversationSource: null, diffSource: null },
          {
            orchestrationId: n = t.conversationSource?.contextId ??
              t.diffSource?.contextId ??
              t.pageSource?.contextId ??
              "unavailable",
            closeOnDispose: r = null != t.pageSource,
            isDefault: i = !0,
          } = {},
        ) {
          let l = e.get(w),
            o = 1,
            u = null,
            f = null,
            p = null,
            h = !1,
            _ = null,
            k = !1,
            S = null,
            M = (t = !1) => {
              k && C({ selectFirstMatch: !1, scrollToMatch: t && null == e.get(W), recheckLoaded: !0 })
            },
            A = () => {
              ;(p?.(), (p = null))
            },
            j = () => {
              ;(f?.abort(), (f = null))
            },
            T = () => !h && ea(e) === N,
            C = async ({
              recheckLoaded: t,
              selectFirstMatch: n,
              scrollToMatch: r = !0,
              detachedStep: i = 0,
              activeMatchId: l,
            }) => {
              if (!T() || (t && p)) return
              if (t && (u || f)) {
                k = !0
                return
              }
              if (i && X(e, e.get(L)) && ((S = (S ?? 0) + i), u)) return
              ;((k = !1), A(), r || j())
              let d = e.get(b).trim()
              if (0 === d.length) return void e.set(w, !1)
              u?.abort()
              let c = new AbortController()
              u = c
              let g = e.get(v),
                m = N.getSource(g),
                h = { domain: g, contextId: m?.contextId ?? "unavailable", query: d },
                y = o++
              t || e.set(w, !0)
              try {
                var C
                let i =
                  null == m
                    ? ((C = h),
                      {
                        runId: y,
                        domain: C.domain,
                        contextId: C.contextId,
                        query: C.query,
                        matches: [],
                        totalMatches: 0,
                        isCapped: !1,
                      })
                    : {
                        ...(await m.search(h, {
                          signal: c.signal,
                          recheckLoaded: t,
                          restoreMatch: t ? void 0 : X(e, m),
                          getActiveLocation: t ? () => e.get(W)?.location : void 0,
                        })),
                        runId: y,
                      }
                if (c.signal.aborted || !T()) return
                if (t && f) {
                  k = !0
                  return
                }
                let o = e.get(I),
                  u = null
                i.matches.length && (u = !n && null != o && i.matches[o] ? o : 0)
                let d = (function (e, t) {
                    let n = X(e, t)
                    if (!n) return
                    let a = t.matches.find((e) => e.id === n.id)
                    if (!a) {
                      t.searchedFullHistory && ee(e, t.contextId)
                      return
                    }
                    let r = null != a.unitVersion && null != n.unitVersion ? "unitVersion" : "snippetVersion"
                    if (null != a[r] && null != n[r]) return (ee(e, t.contextId), a[r] === n[r] ? a.id : void 0)
                  })(e, i),
                  g = null != d ? S : null
                if (i.isCapped && null != g) {
                  let e = i.matches.findIndex(({ id: e }) => e === d),
                    t = i.matches[e]?.location,
                    n = i.matches[e + g]?.location
                  ;(t?.domain !== "conversation" ||
                    n?.domain !== "conversation" ||
                    t.turnKey !== n.turnKey ||
                    t.unitId !== n.unitId) &&
                    (g = null)
                }
                let p = null != X(e, i)
                p || (S = null)
                let v = (r && !p) || null != g
                if (!v || null != l || null != d) {
                  if (0 === i.matches.length) u = null
                  else {
                    let t = l ?? d ?? (0, s.et)(e.get(x), o)?.id,
                      n = i.matches.findIndex((e) => e.id === t),
                      a = v ? 0 : Math.min(o ?? 0, i.matches.length - 1)
                    u = n < 0 ? a : et(n + (g ?? 0), i.matches.length)
                  }
                  v || (_ = `${i.runId}:${u}`)
                }
                ;(0, a.Y)(e, () => {
                  ;(e.set(x, i), e.set(I, u), e.set(w, !1))
                })
              } catch {
                if (c.signal.aborted || !T()) return
                ;((S = null), e.set(x, null), e.set(I, null), e.set(w, !1))
              } finally {
                u === c && ((u = null), M(r))
              }
            },
            E = async () => {
              if (!T()) return
              let t = e.get(x),
                n = e.get(W)
              if (null == t || null == n) return
              j()
              let a = new AbortController()
              f = a
              try {
                await N.getSource(n.location.domain)?.ensureVisible(n.location, { signal: a.signal, runId: t.runId })
              } finally {
                f === a && ((f = null), M())
              }
            },
            G = () => {
              let n = e.get(m) ? ea(e)?.getSource(e.get(v)) : null
              for (let e of new Set([t.conversationSource, t.diffSource, t.pageSource]))
                e !== n && e?.clearCachedData?.()
            },
            N = {
              getSource: (e) =>
                (function ({ domain: e, conversationSource: t, diffSource: n, pageSource: a }) {
                  switch (e) {
                    case "conversation":
                      return t
                    case "diff":
                      return n
                    case "page":
                      return a ?? null
                    case "browser":
                    case "file":
                      return null
                  }
                })({ domain: e, ...t }),
              clearDebouncedSearch: A,
              ensureVisibleActiveMatch: E,
              preserveScrollBeforeResultClear: () => {
                j()
                let t = e.get(x)
                null != t && N.getSource(t.domain)?.preserveScrollBeforeResultClear?.(e.get(W)?.location ?? null)
              },
              runSearch: C,
            },
            P = { isDefault: i, orchestration: N, orchestrationId: n },
            O = ea(e)
          ;(e.set(d, (e) => [...e, P]),
            ea(e) !== O && (O?.preserveScrollBeforeResultClear(), Q(e)),
            i && null != t.pageSource && e.set(g, { domain: "page", orchestrationId: n }))
          let R = e.get(m),
            D = !0,
            U = e.watch(({ get: t }) => {
              let n = t(m),
                a = t(b).trim(),
                i = t(v),
                o = t(y),
                s = !D || l || r
              D = !1
              let d = n && !R && "conversation" === i
              if (((R = n), A(), (S = null), (k = !1), u?.abort(), (u = null), j(), G(), o !== N)) return
              if (!n || !a || "browser" === i || "file" === i) return void e.set(w, !1)
              let c = (e) => {
                let t = window.setTimeout(() => {
                  C({ selectFirstMatch: !1, scrollToMatch: s })
                }, e)
                p = () => window.clearTimeout(t)
              }
              if (d) {
                let e = window.requestAnimationFrame(() => c(0))
                p = () => window.cancelAnimationFrame(e)
              } else c(150)
            }),
            z = e.watch((e) => {
              let t = e.get(x),
                n = e.get(I)
              if (null == t || null == n) {
                _ = null
                return
              }
              let a = `${t.runId}:${n}`
              a !== _ && ((_ = a), E())
            })
          return () => {
            h = !0
            let a = ea(e),
              l = a === N
            l && (r && null != e.get(L) ? q(e) : en(e))
            let o = e.get(g),
              s = null != t.pageSource && (o.orchestrationId === n || (null == o.orchestrationId && i))
            e.set(d, (e) => e.filter((e) => e !== P))
            let f = e.get(d).some((e) => e.orchestrationId === n)
            ;(e.get(c) !== n || f || e.set(c, null),
              o.orchestrationId !== n || f || e.set(g, { ...o, orchestrationId: null }),
              null != t.pageSource && l && e.set(v, "conversation"),
              s &&
                !f &&
                e.set(g, (t) => ({ ...t, domain: ea(e)?.getSource("page") == null ? "conversation" : "page" })))
            let m = ea(e)
            ;(m !== a && Q(e), U(), z(), A(), u?.abort(), j(), G(), l && null != m && J(e))
          }
        },
        F0: J,
        Gz: U,
        IC: z,
        JA: x,
        Jz: C,
        KE: function (e, t) {
          ;(null != t && N(e, t), null != e.get(C) && (H(e, "file"), B(e, { selectDefaultTarget: !1 })))
        },
        LD: Y,
        PR: L,
        SY: q,
        Sp: w,
        X0: function (e, t) {
          ;(e.set(M, t), "browser" === e.get(v) && ($(e, t.query), e.set(w, !1)))
        },
        Xl: V,
        YP: k,
        _d: function (e) {
          return e.get(j).findLast((e) => e.containsFocus()) ?? null
        },
        _l: function (e, t) {
          return (
            e.set(j, (e) => [...e, t]),
            () => {
              ;(e.set(j, (e) => e.filter((e) => e !== t)),
                e.get(T) === t && e.set(T, null),
                null == e.get(C) && "file" === e.get(v) && H(e, "conversation"))
            }
          )
        },
        aL: M,
        aM: function (e, t) {
          if (0 === t.trim().length) {
            ;(en(e), $(e, t), e.set(x, null), e.set(w, !1), e.set(I, null))
            return
          }
          ;($(e, t), e.set(w, !0))
        },
        e8: I,
        eb: m,
        fX: function (e, t) {
          ;(en(e),
            $(e, t),
            e.set(x, null),
            e.set(w, !1),
            e.set(I, null),
            e.set(M, { activeMatchOrdinal: 0, matches: 0, query: t }))
        },
        gb: F,
        hj: G,
        iz: function (e, t) {
          let n = e.get(b).trim()
          if (0 === n.length) return
          if ("file" === e.get(v)) return void P(e, t?.shift ? "previous" : "next")
          let a = e.get(x)
          a?.query === n && a.domain === e.get(v) && (a.matches.length > 0 || !X(e, a))
            ? t?.shift
              ? Y(e)
              : V(e)
            : ea(e)?.runSearch({ selectFirstMatch: !0, detachedStep: t?.shift ? -1 : 1 })
        },
        jO: W,
        kB: H,
        l0: S,
        lS: p,
        lZ: function (e) {
          e.set(A, null)
        },
        m$: D,
        m9: R,
        nf: function (e, t) {
          let n = e.get(S)
          ;(n?.conversationId !== t?.conversationId || n?.browserTabId !== t?.browserTabId) &&
            (e.set(S, t), e.set(M, u), null == t && "browser" === e.get(v) && H(e, "conversation"))
        },
        s_: u,
        sq: b,
        tz: O,
        uH: B,
        uj: f,
        vu: N,
        wo: v,
        x3: function ({ currentDomain: e, hasDiffSource: t, hasBrowserTarget: n, hasFileTarget: a = !1 }) {
          if ("page" === e) return "page"
          let r = ["conversation"]
          ;(t && r.push("diff"), a && r.push("file"), n && r.push("browser"))
          let i = r.indexOf(e)
          return r[(i + 1) % r.length] ?? "conversation"
        },
      },
    )
  },
  NkEl(e, t, n) {
    var a = n("SKhr")
    let r = new WeakMap(),
      i = "data-search-result-target"
    n.d(
      t,
      {},
      {
        KU: function (e) {
          return r.get(e)?.reveal != null
        },
        cS: function (e) {
          let t = e?.closest(`[${i}]`)
          return t ? r.get(t) : void 0
        },
        kB: function (e) {
          return [e, ...e.querySelectorAll(`[${i}]`)].flatMap((e) => {
            let t = r.get(e)
            return null == t ? [] : [{ element: e, target: t }]
          })
        },
        y4: function (e, t) {
          return (
            r.set(e, t),
            e.setAttribute(i, ""),
            () => {
              ;(r.delete(e), e.removeAttribute(i))
            }
          )
        },
        zN: function (e, t, n) {
          let i = r.get(e)
          if (!i?.reveal) return !1
          if (t) {
            if (!e.contains(t)) return !1
            let r = e.getBoundingClientRect()
            if (
              Array.from(e.querySelectorAll((0, a.Rw)(n))).every((e) => {
                let t = e.getBoundingClientRect()
                return t.top >= r.top && t.bottom <= r.bottom
              })
            )
              return !1
          } else if (!i.isTruncated) return !1
          return (i.reveal(), !0)
        },
      },
    )
  },
  FfG2(e, t, n) {
    n.d(t, { S: () => A, L: () => S })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      l = n("on57"),
      o = n("PGrW"),
      s = n("AApV"),
      u = n("Uokk"),
      d = n("Xvoy"),
      c = n("TwSq"),
      g = n("NkEl"),
      f = n("sUWK"),
      m = n("ygO2"),
      p = n("oQwr"),
      h = n("PTWq"),
      v = n("MgCe"),
      y = n("ZpGR"),
      b = n("hMRX"),
      _ = n("zODa"),
      x = n("V3rO")
    let w = (0, i.bD)(x.l7, (e) => !1, { retainOnWrite: (e) => e }, { autoDispose: !0 }),
      I = (0, i.Q8)(
        x.l7,
        (e, t, { get: n, scope: a }) =>
          e.derived$(null, () => ({
            state: n(w, t) ? "expanded" : "collapsed",
            toggle: () => a.resolve(w, t).set((e) => !e),
            reveal: () => a.resolve(w, t).set(!0),
          })),
        { autoDispose: !0 },
      ),
      k = /^\p{L}[\p{L}\p{M}\p{N} ,.!?'\u2019"\u201c\u201d();:/\u2013\u2014\u3001\u3002\uff0c\uff01\uff1f-]*$/u
    function S(e) {
      let t,
        n,
        i = (0, r.c)(6),
        { children: l, ref: o } = e,
        s = (0, f.QR)("string" == typeof l)?.PlainUserMessage
      return (
        i[0] !== s || i[1] !== l
          ? ((t =
              s && "string" == typeof l ? (0, a.jsx)(s, { parts: [{ kind: "text", key: "literal", text: l }] }) : l),
            (i[0] = s),
            (i[1] = l),
            (i[2] = t))
          : (t = i[2]),
        i[3] !== o || i[4] !== t
          ? ((n = (0, a.jsx)("div", {
              ref: o,
              className: "text-size-chat whitespace-pre-wrap",
              dir: "auto",
              children: t,
            })),
            (i[3] = o),
            (i[4] = t),
            (i[5] = n))
          : (n = i[5]),
        n
      )
    }
    function M(e) {
      return (0, a.jsx)(S, { children: e })
    }
    function A(e) {
      var t, n, f
      let x,
        w,
        S,
        A,
        j,
        T,
        C,
        E,
        G,
        N,
        P,
        L,
        O,
        R,
        D,
        U,
        z,
        W,
        B,
        F,
        q,
        H = (0, r.c)(61),
        {
          children: $,
          promptId: K,
          previewFormat: V,
          collapsedLineCount: Y,
          collapseIndicator: J,
          streamingPreview: Z,
          textTone: Q,
          text: X,
        } = e,
        ee = void 0 === $ ? M : $,
        et = void 0 === Y ? 20 : Y,
        en = void 0 === J ? "ellipsis" : J,
        ea = void 0 === Q ? "default" : Q,
        er = (0, o.L7)((0, i.yv)(d.a)),
        ei = Z?.id ?? X,
        el = null != Z,
        eo = !er && "function" == typeof ee
      H[0] !== eo || H[1] !== et || H[2] !== X
        ? ((T = eo ? X.slice(0, 512 * et) : X), (H[0] = eo), (H[1] = et), (H[2] = X), (H[3] = T))
        : (T = H[3])
      let es = T,
        [eu, ed] = (0, s.useState)(!1),
        ec =
          ((t = es),
          (n = !eo || el || eu ? void 0 : V),
          (S = (0, r.c)(7))[0] !== n || S[1] !== t
            ? ((x =
                null != n &&
                t.length >= 4096 &&
                ((f = t), "plain" === n ? !/[\r\n`[]/.test(f) : k.test(f) && !/www\.|:[a-z/]/i.test(f))),
              (S[0] = n),
              (S[1] = t),
              (S[2] = x))
            : (x = S[2]),
          (A = x),
          (j = (0, o.No)((0, i.yv)(!!A && c.eb))),
          S[3] !== A || S[4] !== j || S[5] !== t
            ? ((w = A && !j ? t.slice(0, 2048) : null), (S[3] = A), (S[4] = j), (S[5] = t), (S[6] = w))
            : (w = S[6]),
          w),
        eg = null == ec && es.length < X.length,
        ef = Z?.minExtraLines ?? (null == ec ? 1 : 2),
        em = (0, s.useRef)(null)
      H[4] === Symbol.for("react.memo_cache_sentinel") ? ((C = () => em.current?.()), (H[4] = C)) : (C = H[4])
      let ep = et + ef - 1,
        eh = null != ec || Z?.pending === !1
      H[5] !== ei || H[6] !== eg || H[7] !== ep || H[8] !== eh
        ? ((E = {
            onMeasure: C,
            text: ei,
            collapsedLineCount: ep,
            fallbackFontSizePx: 13,
            forceCollapsible: eg,
            initialCollapsible: eh,
          }),
          (H[5] = ei),
          (H[6] = eg),
          (H[7] = ep),
          (H[8] = eh),
          (H[9] = E))
        : (E = H[9])
      let { setTextContentMeasurementRef: ev, collapseState: ey, handleToggleExpansion: eb } = (0, p.ee)(E),
        e_ = (0, o.No)((0, i.WT)(K && "uncollapsible" !== ey ? I : null, K ?? "")),
        ex = e_?.state ?? ey,
        ew = e_?.toggle ?? eb
      null != ec && "uncollapsible" === ex && ed(!0)
      let eI = !er && ("collapsed" === ex || (Z?.pending === !0 && "uncollapsible" === ex)),
        ek = eI ? (ec ?? es) : X,
        eS = ek.length < X.length,
        eM = eI && "ellipsis" === en,
        eA = (0, o.No)((0, i.yv)("user-message" !== ea || eI || er ? "off" : y.Ou)),
        ej = (0, s.useRef)(null),
        eT = !eS && !el
      ;(H[10] !== et || H[11] !== eT || H[12] !== eI
        ? ((G = () => {
            let e = ej.current
            if (!eI || null == e) return
            if (!eT) return ((e.style.maxHeight = `${et}lh`), (0, _.E)(e))
            let t = (0, _.E)(e, () => {
              let t = e.querySelectorAll('[data-markdown-copy="code-block"]:not(pre)')
              t.length > 0
                ? ((em.current = () =>
                    (function (e, t, n) {
                      let a = Number.parseFloat(window.getComputedStyle(e).lineHeight)
                      if (!Number.isFinite(a)) return
                      let r = e.getBoundingClientRect(),
                        i = 0 === e.offsetHeight ? 1 : r.height / e.offsetHeight,
                        l = Math.ceil(n * a)
                      for (let e of t) {
                        let { top: t, bottom: n } = e.getBoundingClientRect(),
                          a = r.top + l * i
                        t < a && n > a && (l = Math.ceil((n - r.top) / i))
                      }
                      e.style.maxHeight = `${l}px`
                    })(e, t, et)),
                  em.current())
                : ((em.current = null), (e.style.maxHeight = `${et}lh`))
            })
            return () => {
              ;((em.current = null), t?.())
            }
          }),
          (H[10] = et),
          (H[11] = eT),
          (H[12] = eI),
          (H[13] = G))
        : (G = H[13]),
        H[14] !== et || H[15] !== ei || H[16] !== eT || H[17] !== eI
          ? ((N = [et, eT, eI, ei]), (H[14] = et), (H[15] = ei), (H[16] = eT), (H[17] = eI), (H[18] = N))
          : (N = H[18]),
        (0, s.useLayoutEffect)(G, N),
        H[19] !== ee || H[20] !== ek
          ? ((P = "function" == typeof ee ? ee(ek) : ee), (H[19] = ee), (H[20] = ek), (H[21] = P))
          : (P = H[21]))
      let eC = P,
        eE = !er
      H[22] !== e_?.reveal || H[23] !== eI || H[24] !== eS || H[25] !== X || H[26] !== eb
        ? ((L = (e) => {
            if (((ej.current = e), null != e))
              return (0, g.y4)(e, {
                highlight: "text",
                text: X,
                isTruncated: eS,
                reveal: eI ? (e_?.reveal ?? eb) : void 0,
              })
          }),
          (H[22] = e_?.reveal),
          (H[23] = eI),
          (H[24] = eS),
          (H[25] = X),
          (H[26] = eb),
          (H[27] = L))
        : (L = H[27])
      let eG = "collapsed" === ex && eI && "fade" === en
      ;(H[28] !== eI || H[29] !== eG
        ? ((O = (0, l.A)({
            "overflow-hidden in-data-[content-search-run-id]:overflow-clip": eI,
            "mask-b-from-80% mask-b-to-100%": eG,
          })),
          (H[28] = eI),
          (H[29] = eG),
          (H[30] = O))
        : (O = H[30]),
        H[31] !== et || H[32] !== eI
          ? ((R = eI ? { maxHeight: `${et}lh` } : void 0), (H[31] = et), (H[32] = eI), (H[33] = R))
          : (R = H[33]))
      let eN = eg ? void 0 : ev,
        eP = eM ? "line-clamp-1" : void 0
      return (
        H[34] !== et || H[35] !== eM
          ? ((D = eM ? { WebkitLineClamp: et } : void 0), (H[34] = et), (H[35] = eM), (H[36] = D))
          : (D = H[36]),
        H[37] !== eC || H[38] !== eA
          ? ((U = "off" !== eA ? (0, a.jsx)(v.x, { size: eA, speaker: "user", children: eC }) : eC),
            (H[37] = eC),
            (H[38] = eA),
            (H[39] = U))
          : (U = H[39]),
        H[40] !== eN || H[41] !== eP || H[42] !== D || H[43] !== U
          ? ((z = (0, a.jsx)("div", { ref: eN, className: eP, style: D, children: U })),
            (H[40] = eN),
            (H[41] = eP),
            (H[42] = D),
            (H[43] = U),
            (H[44] = z))
          : (z = H[44]),
        H[45] !== L || H[46] !== O || H[47] !== R || H[48] !== z
          ? ((W = (0, a.jsx)("div", { ref: L, className: O, style: R, children: z })),
            (H[45] = L),
            (H[46] = O),
            (H[47] = R),
            (H[48] = z),
            (H[49] = W))
          : (W = H[49]),
        H[50] !== eE || H[51] !== W
          ? ((B = (0, a.jsx)("div", {
              className: "relative w-full min-w-0 text-size-chat leading-relaxed",
              children: (0, a.jsx)(b.x.Provider, { value: eE, children: W }),
            })),
            (H[50] = eE),
            (H[51] = W),
            (H[52] = B))
          : (B = H[52]),
        H[53] !== ex || H[54] !== ew || H[55] !== er || H[56] !== ea
          ? ((F =
              er || "uncollapsible" === ex
                ? null
                : (0, a.jsxs)(m.$, {
                    className: (0, l.A)(
                      "mt-1.5 self-start text-size-chat",
                      "default" === ea && "text-codex-description",
                    ),
                    "aria-expanded": "expanded" === ex,
                    "data-thread-find-skip": !0,
                    "data-markdown-copy": "exclude",
                    color: "user-message" === ea ? "ghostUserMessage" : "disclosure",
                    onClick: ew,
                    size: "inline",
                    children: [
                      (0, a.jsx)("span", {
                        children:
                          "expanded" === ex
                            ? (0, a.jsx)(u.A, { id: "codex.userMessage.showLess", defaultMessage: "Show less" })
                            : (0, a.jsx)(u.A, { id: "codex.userMessage.showMore", defaultMessage: "Show more" }),
                      }),
                      (0, a.jsx)(h.A, { className: "expanded" === ex ? "icon-2xs rotate-180" : "icon-2xs" }),
                    ],
                  })),
            (H[53] = ex),
            (H[54] = ew),
            (H[55] = er),
            (H[56] = ea),
            (H[57] = F))
          : (F = H[57]),
        H[58] !== B || H[59] !== F
          ? ((q = (0, a.jsxs)("div", { className: "flex flex-col items-end gap-1", children: [B, F] })),
            (H[58] = B),
            (H[59] = F),
            (H[60] = q))
          : (q = H[60]),
        q
      )
    }
  },
  VGnG(e, t, n) {
    let a = (0, n("AApV").createContext)(!1)
    n.d(t, {}, { I: a })
  },
  PxlB(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      creating: { id: "localConversation.pendingProjectless.creating", defaultMessage: "Starting chat" },
      thinking: { id: "thinkingShimmer.default", defaultMessage: "Thinking" },
    })
    n.d(t, {}, { k: a })
  },
  pxLk(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57"),
      l = n("AApV"),
      o = n("VsZQ"),
      s = n("Uokk"),
      u = n("VGnG"),
      d = n("h30a"),
      c = n("wbOy"),
      g = n("PxlB"),
      f = n("DCMz"),
      m = n("EELe"),
      p = n("XNHD")
    n.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            n,
            h,
            v,
            y,
            b,
            _,
            x,
            w,
            I,
            k,
            S,
            M = (0, r.c)(37),
            { phase: A, variant: j, message: T, onVisibleLabel: C } = e,
            E = void 0 === A ? "responding" : A,
            G = (0, o.A)(),
            N = (0, l.useContext)(u.I)
          ;(M[0] !== G || M[1] !== T || M[2] !== E
            ? ((t = null),
              "creating" === E
                ? (t = G.formatMessage(g.k.creating))
                : null == T
                  ? (t = G.formatMessage(g.k.thinking))
                  : "string" == typeof T && (t = T),
              (M[0] = G),
              (M[1] = T),
              (M[2] = E),
              (M[3] = t))
            : (t = M[3]),
            M[4] !== C || M[5] !== t
              ? ((n = () => {
                  null != t && C?.(t)
                }),
                (M[4] = C),
                (M[5] = t),
                (M[6] = n))
              : (n = M[6]),
            M[7] !== C || M[8] !== t ? ((h = [C, t]), (M[7] = C), (M[8] = t), (M[9] = h)) : (h = M[9]),
            (0, l.useLayoutEffect)(n, h))
          let P = (0, l.useContext)(d.T),
            [L] = (0, l.useState)("creating" === E),
            [O, R] = (0, l.useState)(t),
            [D, U] = (0, l.useState)(null),
            [z, W] = (0, l.useState)(!1)
          if (O !== t) {
            R(t)
            let e = O === G.formatMessage(g.k.thinking),
              n = L && O === G.formatMessage(g.k.creating)
            ;(U(P && (e || n) ? O : null), W(P && e && null != t))
          }
          let B = N ? "off" : void 0,
            F = P && f.A.receive,
            q = "activity" === j ? m.A.summary : "text-text/60",
            H = L && "electron:transcript-description-color"
          ;(M[10] !== F || M[11] !== q || M[12] !== H
            ? ((v = (0, i.A)(
                f.A.legacy,
                f.A.slot,
                p.A.sweepTiming,
                F,
                "w-fit max-w-full text-size-chat select-none",
                q,
                H,
              )),
              (M[10] = F),
              (M[11] = q),
              (M[12] = H),
              (M[13] = v))
            : (v = M[13]),
            M[14] !== P || M[15] !== D
              ? ((y =
                  null != D &&
                  P &&
                  (0, a.jsx)("span", {
                    "aria-hidden": !0,
                    inert: !0,
                    className: f.A.outgoing,
                    onAnimationEnd: () => U(null),
                    children: D,
                  })),
                (M[14] = P),
                (M[15] = D),
                (M[16] = y))
              : (y = M[16]),
            M[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((b = (e) => {
                  e.target === e.currentTarget && W(!1)
                }),
                (M[17] = b))
              : (b = M[17]))
          let $ = z && f.A.reveal,
            K = !z && null != D && P && f.A.receive
          M[18] !== $ || M[19] !== K
            ? ((_ = (0, i.A)(f.A.viewport, $, K)), (M[18] = $), (M[19] = K), (M[20] = _))
            : (_ = M[20])
          let V = z && f.A.label
          return (
            M[21] !== V ? ((x = (0, i.A)("truncate", V)), (M[21] = V), (M[22] = x)) : (x = M[22]),
            M[23] !== T || M[24] !== E
              ? ((w =
                  "creating" === E
                    ? (0, a.jsx)(s.A, { ...g.k.creating })
                    : (T ?? (0, a.jsx)(s.A, { ...g.k.thinking }))),
                (M[23] = T),
                (M[24] = E),
                (M[25] = w))
              : (w = M[25]),
            M[26] !== x || M[27] !== w
              ? ((I = (0, a.jsx)(c.N, { className: x, children: w })), (M[26] = x), (M[27] = w), (M[28] = I))
              : (I = M[28]),
            M[29] !== _ || M[30] !== I
              ? ((k = (0, a.jsx)("span", { onAnimationEnd: b, className: _, children: I })),
                (M[29] = _),
                (M[30] = I),
                (M[31] = k))
              : (k = M[31]),
            M[32] !== k || M[33] !== B || M[34] !== v || M[35] !== y
              ? ((S = (0, a.jsxs)("span", {
                  "data-response-starting": "",
                  role: "status",
                  "aria-live": B,
                  className: v,
                  children: [y, k],
                })),
                (M[32] = k),
                (M[33] = B),
                (M[34] = v),
                (M[35] = y),
                (M[36] = S))
              : (S = M[36]),
            S
          )
        },
      },
    )
  },
  B3ke(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("Uokk")
    n.d(
      t,
      {},
      {
        m: function (e) {
          let t = (0, r.c)(6),
            { speaker: n, finalResponse: l } = e
          switch (n) {
            case "user": {
              let e, n
              return (
                t[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)("span", {
                      className: "print:group-data-[print-formatting]/conversation-print:sr-only",
                      children: (0, a.jsx)(i.A, {
                        id: "codex.conversation.roleHeading.user",
                        defaultMessage: "You said:",
                      }),
                    })),
                    (t[0] = e))
                  : (e = t[0]),
                t[1] === Symbol.for("react.memo_cache_sentinel")
                  ? ((n = (0, a.jsxs)("h4", {
                      className:
                        "sr-only m-0 select-none print:not-sr-only print:mt-4 print:mb-2 print:text-xs print:leading-normal print:font-bold print:group-data-[print-formatting]/conversation-print:mt-6 print:group-data-[print-formatting]/conversation-print:font-normal print:group-data-[print-formatting]/conversation-print:text-secondary",
                      "data-conversation-role": "user",
                      children: [
                        e,
                        (0, a.jsx)("span", {
                          className: "hidden print:group-data-[print-formatting]/conversation-print:inline",
                          "aria-hidden": "true",
                          children: (0, a.jsx)(i.A, {
                            id: "codex.conversation.roleHeading.printUser",
                            defaultMessage: "You",
                          }),
                        }),
                      ],
                    })),
                    (t[1] = n))
                  : (n = t[1]),
                n
              )
            }
            case "assistant": {
              let e,
                n,
                r,
                o = l ? "" : void 0
              return (
                t[2] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)("span", {
                      className: "print:group-data-[print-formatting]/conversation-print:sr-only",
                      children: (0, a.jsx)(i.A, {
                        id: "codex.conversation.roleHeading.assistant",
                        defaultMessage: "ChatGPT said:",
                      }),
                    })),
                    (t[2] = e))
                  : (e = t[2]),
                t[3] === Symbol.for("react.memo_cache_sentinel")
                  ? ((n = (0, a.jsx)("span", {
                      className: "hidden print:group-data-[print-formatting]/conversation-print:inline",
                      "aria-hidden": "true",
                      children: (0, a.jsx)(i.A, {
                        id: "codex.conversation.roleHeading.printAssistant",
                        defaultMessage: "ChatGPT",
                      }),
                    })),
                    (t[3] = n))
                  : (n = t[3]),
                t[4] !== o
                  ? ((r = (0, a.jsxs)("h4", {
                      className:
                        "sr-only m-0 select-none print:not-sr-only print:mt-4 print:mb-2 print:text-xs print:leading-normal print:font-bold print:group-data-[print-formatting]/conversation-print:mt-6 print:group-data-[print-formatting]/conversation-print:font-normal print:group-data-[print-formatting]/conversation-print:text-secondary",
                      "data-conversation-role": "assistant",
                      "data-final-response": o,
                      tabIndex: -1,
                      children: [e, n],
                    })),
                    (t[4] = o),
                    (t[5] = r))
                  : (r = t[5]),
                r
              )
            }
          }
        },
      },
    )
  },
  K0yB(e, t, n) {
    var a = n("VpTR"),
      r = n("jQxc"),
      i = n("OMIV")
    n("V8uZ")
    var l = n("lrLr")
    let o = new a.q({ max: 32, ttl: 1e4 })
    n.d(
      t,
      {},
      {
        s: function (e, t, n = "local") {
          e.get(i.JW, r.J[n]) && o.set(t, !0)
        },
        z: function (e, t = "rise") {
          if (null != e && o.has(e))
            return (n) => {
              if (null == n || n.checkVisibility?.({ visibilityProperty: !0 }) === !1) return
              let a = o.get(e)
              if (null == a) return
              let r =
                  !0 === a
                    ? (function (e, t) {
                        var n
                        let a,
                          r,
                          i,
                          o = e.ownerDocument
                        if (o.hidden || (0, l.B)(o) || !e.animate) return
                        let s =
                            "fade" === t
                              ? [{ opacity: 0 }, { opacity: 1 }]
                              : ((n = e),
                                (a = n
                                  .closest("[data-request-input-activity-root]")
                                  ?.querySelector("[data-thread-scroll-footer] [data-composer-surface-variant]")),
                                (r = n.currentCSSZoom || 1),
                                (i =
                                  null == a
                                    ? 16
                                    : Math.min(
                                        16,
                                        Math.max(
                                          0,
                                          (a.getBoundingClientRect().top - n.getBoundingClientRect().bottom) / r - 8,
                                        ),
                                      )),
                                [
                                  { opacity: 0, transform: `translateY(${i}px)` },
                                  { opacity: 1, transform: "translateY(0)" },
                                ]),
                          u = e.animate(s, { duration: 150, easing: "ease-out" })
                        if (null != u) {
                          let e = () => {
                            o.hidden && u.cancel()
                          }
                          o.addEventListener("visibilitychange", e)
                          let t = () => o.removeEventListener("visibilitychange", e)
                          u.finished.then(t, t)
                        }
                        return u
                      })(n, t)
                    : a,
                i = r?.effect
              if (null == r || "u" < typeof KeyframeEffect || !(i instanceof KeyframeEffect)) return void o.delete(e)
              if (((i.target = n), !0 === a)) {
                o.set(e, r)
                let t = () => {
                  o.peek(e) === r && o.delete(e)
                }
                r.finished.then(t, t)
              }
              return () => {
                i.target === n &&
                  ((i.target = null),
                  queueMicrotask(() => {
                    null == i.target && r.cancel()
                  }))
              }
            }
        },
      },
    )
  },
  ZPcX(e, t, n) {
    var a = n("PxlB")
    n.d(
      t,
      {},
      {
        Hn: function ({
          family: e,
          isRunning: t,
          isBlocked: n = !1,
          hasVisibleActivity: a = !1,
          hasUntitledReasoning: r = !1,
        }) {
          return t && !n && !a && ("chat" !== e || r)
        },
        fS: function (e) {
          return "context-compaction" === e.type && "inProgress" === e.status
        },
        iS: function (e, t) {
          if ("string" != typeof e) return !1
          let n = e.trim()
          return n === a.k.thinking.defaultMessage || n === t
        },
        p6: function (e) {
          return "standalone" === e.kind && "awaiting-fallback" === e.content.kind
        },
      },
    )
  },
  oTTK(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("AApV"),
      l = n("VsZQ"),
      o = n("pxLk"),
      s = n("PxlB"),
      u = n("ZPcX")
    n.d(
      t,
      {},
      {
        N: function (e) {
          let t,
            n,
            d,
            c,
            g,
            f,
            m = (0, r.c)(18),
            { phase: p, message: h, children: v, initialDisplay: y, onVisibleLabel: b } = e,
            _ = void 0 === p ? "responding" : p,
            x = (0, l.A)()
          m[0] !== x || m[1] !== h || m[2] !== _
            ? ((t = "responding" === _ && (null == h || (0, u.iS)(h, x.formatMessage(s.k.thinking)))),
              (m[0] = x),
              (m[1] = h),
              (m[2] = _),
              (m[3] = t))
            : (t = m[3])
          let w = t
          m[4] !== y || m[5] !== _
            ? ((n = () =>
                "creating" === _ || "starting-chat" === y ? "creating" : "thinking" === y ? "thinking" : "quiet"),
              (m[4] = y),
              (m[5] = _),
              (m[6] = n))
            : (n = m[6])
          let [I, k] = (0, i.useState)(n),
            S = "creating" === _ ? "creating" : "quiet"
          if (
            (w || I === S || k(S),
            m[7] !== w || m[8] !== I
              ? ((d = () => {
                  if (!w || "thinking" === I) return
                  let e = window.setTimeout(() => k("thinking"), 1e3)
                  return () => window.clearTimeout(e)
                }),
                (c = [w, I]),
                (m[7] = w),
                (m[8] = I),
                (m[9] = d),
                (m[10] = c))
              : ((d = m[9]), (c = m[10])),
            (0, i.useEffect)(d, c),
            w && "quiet" === I)
          )
            return null
          let M = "creating" === _ || (w && "creating" === I),
            A = M ? "creating" : "responding",
            j = w ? void 0 : h
          m[11] !== b || m[12] !== A || m[13] !== j
            ? ((g = (0, a.jsx)(o.k, { variant: "activity", onVisibleLabel: b, phase: A, message: j })),
              (m[11] = b),
              (m[12] = A),
              (m[13] = j),
              (m[14] = g))
            : (g = m[14])
          let T = !M && v
          return (
            m[15] !== g || m[16] !== T
              ? ((f = (0, a.jsxs)(a.Fragment, { children: [g, T] })), (m[15] = g), (m[16] = T), (m[17] = f))
              : (f = m[17]),
            f
          )
        },
      },
    )
  },
  hdgA(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57"),
      l = n("AApV"),
      o = n("Uokk"),
      s = n("h30a"),
      u = n("VGnG"),
      d = n("DCMz"),
      c = n("mg9G")
    function g() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("span", {
              "aria-hidden": !0,
              className: "size-3/4 pulsing-dot rounded-full bg-composer-primary",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function f() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("span", {
              className: "sr-only",
              children: (0, a.jsx)(o.A, {
                id: "chatgptConversations.loadingMessage",
                defaultMessage: "ChatGPT is responding",
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    n.d(
      t,
      {},
      {
        BD: f,
        FR: function () {
          let e,
            t,
            n,
            o,
            m = (0, r.c)(7),
            p = (0, l.useContext)(u.I),
            h = (0, l.useContext)(s.T),
            v = p ? "off" : void 0,
            y = h && d.A.receive
          return (
            m[0] !== y
              ? ((e = (0, i.A)(c.A.line, y, "flex w-fit items-center text-size-chat")), (m[0] = y), (m[1] = e))
              : (e = m[1]),
            m[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)("span", { className: c.A.glyph, children: (0, a.jsx)(g, {}) })),
                (n = (0, a.jsx)(f, {})),
                (m[2] = t),
                (m[3] = n))
              : ((t = m[2]), (n = m[3])),
            m[4] !== v || m[5] !== e
              ? ((o = (0, a.jsxs)("span", { role: "status", "aria-live": v, className: e, children: [t, n] })),
                (m[4] = v),
                (m[5] = e),
                (m[6] = o))
              : (o = m[6]),
            o
          )
        },
        a7: g,
      },
    )
  },
  jmBh(e, t, n) {
    var a = n("jQxc"),
      r = n("hZax")
    n.d(
      t,
      {},
      {
        D: function (e, t) {
          return (0, r.Zj)(e && a.J[void 0 === t ? "local" : t])
        },
      },
    )
  },
  vHM0(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57"),
      l = n("sUWK"),
      o = n("SRfY")
    function s(e) {
      let t,
        n,
        s,
        u,
        d = (0, r.c)(20),
        {
          ref: c,
          accentColor: g,
          alignment: f,
          children: m,
          hasPrompt: p,
          isAeonFormatted: h,
          isFromOtherUser: v,
          isTemporaryChat: y,
        } = e,
        b = void 0 === p || p,
        _ = void 0 !== h && h,
        x = void 0 !== y && y,
        w = (0, l.tE)()?.Layout ?? "div"
      d[0] !== g ? ((t = { "--user-message-accent-color": g }), (d[0] = g), (d[1] = t)) : (t = d[1])
      let I = t,
        k = b || void 0,
        S = "start" === (void 0 === f ? "end" : f) && o.A.leadingBubble,
        M = _ && o.A.compactMessageBubble,
        A = void 0 !== v && v && o.A.otherUserMessage,
        j = null != g && o.A.accentedBubble,
        T = _ ? "py-2" : "py-2.5",
        C = x ? o.A.temporaryBubble : "rounded-2xl",
        E = !b && "leading-none"
      return (
        d[2] !== A || d[3] !== j || d[4] !== T || d[5] !== C || d[6] !== E || d[7] !== S || d[8] !== M
          ? ((n = (0, i.A)(
              "bg-user-message text-user-message min-w-0 max-w-(--user-chat-width) overflow-hidden break-words px-(--thread-content-margin) [&_.contain-inline-size]:[contain:initial]",
              o.A.bubble,
              S,
              M,
              A,
              j,
              T,
              C,
              E,
              "relative text-start",
            )),
            (d[2] = A),
            (d[3] = j),
            (d[4] = T),
            (d[5] = C),
            (d[6] = E),
            (d[7] = S),
            (d[8] = M),
            (d[9] = n))
          : (n = d[9]),
        d[10] !== x
          ? ((s = x
              ? (0, a.jsx)("svg", {
                  "aria-hidden": "true",
                  className: (0, i.A)("pointer-events-none absolute inset-0 h-full w-full", o.A.temporaryOutline),
                  focusable: "false",
                  children: (0, a.jsx)("rect", {
                    x: "0.5",
                    y: "0.5",
                    width: "calc(100% - 1px)",
                    height: "calc(100% - 1px)",
                    fill: "none",
                    stroke: "currentColor",
                    strokeOpacity: "0.4",
                    strokeWidth: "1",
                    strokeDasharray: "8 8",
                    vectorEffect: "non-scaling-stroke",
                  }),
                })
              : null),
            (d[10] = x),
            (d[11] = s))
          : (s = d[11]),
        d[12] !== w || d[13] !== m || d[14] !== c || d[15] !== I || d[16] !== n || d[17] !== s || d[18] !== k
          ? ((u = (0, a.jsxs)(w, {
              ref: c,
              "data-user-message-bubble": !0,
              "data-user-message-has-prompt": k,
              className: n,
              style: I,
              children: [s, m],
            })),
            (d[12] = w),
            (d[13] = m),
            (d[14] = c),
            (d[15] = I),
            (d[16] = n),
            (d[17] = s),
            (d[18] = k),
            (d[19] = u))
          : (u = d[19]),
        u
      )
    }
    n.d(
      t,
      {},
      {
        Z: s,
        a: function (e) {
          let t,
            n,
            i = (0, r.c)(8),
            { bubbleRef: l, children: o, imageSettings: u, isTemporaryChat: d, ref: c } = e
          return (
            i[0] !== l || i[1] !== o || i[2] !== d
              ? ((t = (0, a.jsx)(s, { ref: l, isTemporaryChat: d, children: o })),
                (i[0] = l),
                (i[1] = o),
                (i[2] = d),
                (i[3] = t))
              : (t = i[3]),
            i[4] !== u || i[5] !== c || i[6] !== t
              ? ((n = (0, a.jsxs)("div", {
                  ref: c,
                  className: "flex w-full flex-col items-end gap-2",
                  children: [u, t],
                })),
                (i[4] = u),
                (i[5] = c),
                (i[6] = t),
                (i[7] = n))
              : (n = i[7]),
            n
          )
        },
      },
    )
  },
  sGpZ(e, t, n) {
    var a = n("Bbed")
    let r = (0, a._)(() =>
        n
          .e(578765)
          .then(() => n("qIkV"))
          .then(({ ReadingFocusMessage: e }) => e),
      ),
      i = (0, a._)(() =>
        n
          .e(738131)
          .then(() => n("dzXi"))
          .then(({ ReadingFocusCoordinator: e }) => e),
      ),
      l = (0, a._)(() =>
        n
          .e(803100)
          .then(() => n("gz93"))
          .then(({ ReadingControlsSurface: e }) => e),
      )
    n.d(t, {}, { BR: i, Ct: r, Gb: l })
  },
  MgCe(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("AApV"),
      l = n("sGpZ")
    n.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            n,
            o,
            s = (0, r.c)(8),
            { children: u, size: d, speaker: c } = e,
            g = void 0 === c ? "assistant" : c,
            f = (0, i.useRef)(null)
          return (
            s[0] !== u
              ? ((t = (0, a.jsx)("div", {
                  "data-reading-focus-content": "",
                  ref: f,
                  className: "flow-root min-w-0",
                  children: u,
                })),
                (s[0] = u),
                (s[1] = t))
              : (t = s[1]),
            s[2] !== d || s[3] !== g
              ? ((n = "off" !== d ? (0, a.jsx)(l.Ct, { contentRef: f, size: d, speaker: g }) : null),
                (s[2] = d),
                (s[3] = g),
                (s[4] = n))
              : (n = s[4]),
            s[5] !== t || s[6] !== n
              ? ((o = (0, a.jsxs)("div", { "data-reading-focus-message": "", children: [t, n] })),
                (s[5] = t),
                (s[6] = n),
                (s[7] = o))
              : (o = s[7]),
            o
          )
        },
      },
    )
  },
  gEBB(e, t, n) {
    let a = new WeakMap()
    function r(e) {
      a.get(e)?.forEach((e) => e())
    }
    n.d(
      t,
      {},
      {
        ch: r,
        d2: function (e, t) {
          let n = a.get(e) ?? new Set()
          return (
            a.set(e, n),
            n.add(t),
            () => {
              n.delete(t)
            }
          )
        },
        eH: function (e) {
          return (r(e), e.getPersistedText())
        },
      },
    )
  },
  dNzm(e, t, n) {
    var a = n("cIap"),
      r = n("fo2r"),
      i = n("AuIy"),
      l = n("OWtl"),
      o = n("OMIV"),
      s = n("UxLW")
    let u = (0, r.un)(l.u, ({ get: e }) => {
      let t = e(o.JW, "89600278"),
        n = e(o.JW, "3558392037")
      return {
        google_drive: t && e(o.JW, "3001618585"),
        box: t && e(o.JW, "3224986812"),
        dropbox: e(o.JW, "2561885426"),
        sharepoint: t && n && e(o.JW, "523386142"),
        onedrive: t && n && e(o.JW, "3583034603"),
      }
    })
    function d(e, t) {
      let n = (0, s.n0)(e),
        r = (0, a.YO)(e)?.nativeId
      if (
        null == n ||
        !t[n.provider] ||
        ("folder" !== n.kind && ("google_drive" !== n.provider || "shared-with-me" !== r))
      )
        return !1
      if ("sharepoint" === n.provider) {
        if (!r?.startsWith("v2:item:")) return !1
        let e = r
          .split(":")
          .slice(-2)
          .map((e) => atob(e.replaceAll("-", "+").replaceAll("_", "/")))
        return !e.some((e) => "." === e || ".." === e) && e[1]?.toLowerCase() !== "root"
      }
      return !0
    }
    n.d(
      t,
      {},
      {
        DI: function (e, t) {
          let n = (0, i.Lv)(t?.library_chat_usage)?.folder_entrypoints
          return (
            !Array.isArray(n) ||
            n.every((t) => {
              let n = (0, i.Lv)(t)
              if (n?.entrypoint !== "library_start_chat") return !0
              let a = n.directory_id
              return "string" == typeof a && (!a.startsWith("external-") || d(a, e.get(u)))
            })
          )
        },
        WL: u,
        ik: d,
      },
    )
  },
  Krtu(e, t, n) {
    var a = n("LVH0"),
      r = n("AzgD"),
      i = n("Fl0J"),
      l = n("tZ72")
    n.d(
      t,
      {},
      {
        i: function (e, { conversationId: t, conversationOrigin: n, isTemporaryChat: o, systemHints: s, uploads: u }) {
          let d = (0, i.WZ)({ scope: e, conversationOrigin: n, isTemporaryChat: o, systemHints: s, uploads: u }),
            c = d ? u.filter(i.xk).filter((e) => !0 === e.pendingRestoredMountedLibraryExperimentExposure) : [],
            g = new Set()
          for (let t of c)
            (0, i.AM)(e, {
              fileId: t.mountedLibraryFileId,
              mimeType: t.mountedLibraryMimeType ?? t.mimeType,
              name: t.name,
              size: t.size,
            }) && g.add(t.uploadId)
          let f = (e) =>
            g.has(e.uploadId) && "ready" === e.status
              ? { ...e, pendingRestoredMountedLibraryExperimentExposure: void 0 }
              : e
          g.size > 0 && e.set(a.sk, t, (e) => (0, r.R)(e, f))
          let m = g.size > 0 ? u.map(f) : u,
            p = m.filter(i.xk)
          return 0 === p.length || d
            ? m
            : Promise.all(
                p.map(async (e) => [
                  e.uploadId,
                  await (0, l.g)({
                    ...e,
                    id: e.mountedLibraryFileId,
                    mimeType: e.mountedLibraryMimeType ?? e.mimeType ?? "",
                  }),
                ]),
              ).then((n) => {
                let l = new Map(n),
                  o = (e) => {
                    let t = l.get(e.uploadId)
                    return null != t && (0, i.xk)(e) ? { ...e, ...t } : e
                  }
                return (e.set(a.sk, t, (e) => (0, r.R)(e, o)), m.map(o))
              })
        },
      },
    )
  },
  tZ72(e, t, n) {
    var a = n("meUz"),
      r = n("UxLW"),
      i = n("vvmK")
    n.d(
      t,
      {},
      {
        g: async function (e, t, { expectedIdentity: n, indexForRetrieval: l = !0 } = {}) {
          t?.throwIfAborted()
          let o =
              "fileId" in e
                ? {
                    height: e.height,
                    id: e.fileId,
                    libraryArtifactType: e.libraryArtifactType,
                    libraryFileId: e.libraryFileId,
                    libraryProvider: "native",
                    mimeType: e.mimeType,
                    name: e.name,
                    size: e.size,
                    source: "library",
                    sourceUrl: e.sourceUrl,
                    width: e.width,
                  }
                : e,
            s = ("fileId" in e ? [e.libraryFileId, e.fileId] : [e.id])
              .map((e) => ({ id: e, provider: (0, r.AG)(e) }))
              .find(({ provider: e }) => null != e)
          if (s?.provider != null) {
            let e = await (0, i.aI)(
              { file_id: s.id, file_name: o.name, mime_type: o.mimeType },
              { expectedIdentity: n, indexForRetrieval: l, signal: t },
            )
            o = {
              ...o,
              id: e.file_id,
              libraryFileId: void 0,
              libraryProvider: s.provider,
              mimeType: e.mime_type,
              mountedLibraryFileId: s.id,
              mountedLibraryMimeType: o.mimeType,
              name: e.file_name,
              size: e.file_size_bytes,
            }
          }
          return (
            t?.throwIfAborted(),
            (0, a.cb0)({ name: o.name, type: o.mimeType }) ? { ...o, imageReference: !0 } : o
          )
        },
      },
    )
  },
  h30a(e, t, n) {
    let a = (0, n("AApV").createContext)(!0)
    n.d(t, {}, { T: a })
  },
  wbOy(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57"),
      l = n("AApV"),
      o = n("Uokk"),
      s = n("aqd9"),
      u = n("h30a"),
      d = n("XNHD")
    function c(e) {
      let t,
        n,
        o,
        s,
        c,
        f,
        m,
        p,
        h,
        v = (0, r.c)(21)
      v[0] !== e
        ? (({ active: f, variant: m, startWithSweep: c, onSweepChange: o, className: n, children: t, ...s } = e),
          (v[0] = e),
          (v[1] = t),
          (v[2] = n),
          (v[3] = o),
          (v[4] = s),
          (v[5] = c),
          (v[6] = f),
          (v[7] = m))
        : ((t = v[1]), (n = v[2]), (o = v[3]), (s = v[4]), (c = v[5]), (f = v[6]), (m = v[7]))
      let y = void 0 === f || f,
        b = (0, l.useContext)(u.T)
      v[8] !== n || v[9] !== m
        ? ((p = "activity" === m ? (0, i.A)(d.A.activity, "text-tertiary", n) : n), (v[8] = n), (v[9] = m), (v[10] = p))
        : (p = v[10])
      let _ = p
      if (!y || !b) {
        let e
        return (
          v[11] !== t || v[12] !== s || v[13] !== _
            ? ((e = (0, a.jsx)("span", { className: _, ...s, children: t })),
              (v[11] = t),
              (v[12] = s),
              (v[13] = _),
              (v[14] = e))
            : (e = v[14]),
          e
        )
      }
      return (
        v[15] !== t || v[16] !== o || v[17] !== s || v[18] !== c || v[19] !== _
          ? ((h = (0, a.jsx)(g, { startWithSweep: c, onSweepChange: o, className: _, ...s, children: t })),
            (v[15] = t),
            (v[16] = o),
            (v[17] = s),
            (v[18] = c),
            (v[19] = _),
            (v[20] = h))
          : (h = v[20]),
        h
      )
    }
    function g(e) {
      let t,
        n,
        o,
        u,
        c,
        g,
        f,
        m,
        p,
        h,
        v = (0, r.c)(19)
      v[0] !== e
        ? (({ startWithSweep: c, onSweepChange: o, className: n, children: t, ...u } = e),
          (v[0] = e),
          (v[1] = t),
          (v[2] = n),
          (v[3] = o),
          (v[4] = u),
          (v[5] = c))
        : ((t = v[1]), (n = v[2]), (o = v[3]), (u = v[4]), (c = v[5]))
      let y = (0, l.useRef)(null)
      return (
        v[6] !== o || v[7] !== c
          ? ((g = () => {
              let e,
                t,
                n = y.current
              if (null == n) return
              let a = window.matchMedia?.("(prefers-reduced-motion: reduce)"),
                r = document.documentElement,
                i = () => {
                  null != e && (window.clearTimeout(e), (e = void 0))
                },
                l = () => {
                  ;(i(),
                    n.classList.remove(d.A.cadencedShimmerActive),
                    n.classList.add(d.A.cadencedShimmerActive),
                    o?.(!0),
                    (e = window.setTimeout(() => {
                      ;(n.classList.remove(d.A.cadencedShimmerActive), (e = void 0), o?.(!1))
                    }, 1e3)),
                    (t = window.setTimeout(l, 3e3)))
                },
                u = !1,
                g = !1,
                f = () => {
                  ;((g = !1), i(), window.clearTimeout(t), n.classList.remove(d.A.cadencedShimmerActive))
                },
                m = () => {
                  let n = r.dataset.reducedMotion,
                    i = null == n ? a?.matches : "true" === n,
                    s = u && !document.hidden && !i
                  if (s !== g) {
                    if (!s) {
                      ;(null != e && o?.(!1), f())
                      return
                    }
                    ;((g = !0), c ? l() : (t = window.setTimeout(l, 600)))
                  }
                },
                p = c ? (n.closest("[data-shimmer-visibility-root]") ?? n) : n,
                h = (0, s.d)(p, (e) => {
                  ;((u = e), m())
                })
              if (c && !u && !document.hidden) {
                let e = p.getBoundingClientRect()
                ;((u =
                  e.width > 0 &&
                  e.height > 0 &&
                  e.bottom > 0 &&
                  e.right > 0 &&
                  e.top < window.innerHeight &&
                  e.left < window.innerWidth),
                  m())
              }
              c && null == e && o?.(!1)
              let v = new MutationObserver(m)
              return (
                v.observe(r, { attributes: !0, attributeFilter: ["data-reduced-motion"] }),
                a?.addEventListener("change", m),
                document.addEventListener("visibilitychange", m),
                () => {
                  ;(h?.(),
                    v.disconnect(),
                    a?.removeEventListener("change", m),
                    document.removeEventListener("visibilitychange", m),
                    f())
                }
              )
            }),
            (f = [o, c]),
            (v[6] = o),
            (v[7] = c),
            (v[8] = g),
            (v[9] = f))
          : ((g = v[8]), (f = v[9])),
        (0, l.useLayoutEffect)(g, f),
        v[10] !== n
          ? ((m = (0, i.A)("relative inline-block align-top", d.A.cadencedShimmer, n)), (v[10] = n), (v[11] = m))
          : (m = v[11]),
        v[12] !== t
          ? ((p = (0, a.jsx)("span", {
              "aria-hidden": !0,
              className: d.A.cadencedShimmerSweep,
              children: (0, a.jsx)("span", { className: d.A.cadencedShimmerHighlight, children: t }),
            })),
            (v[12] = t),
            (v[13] = p))
          : (p = v[13]),
        v[14] !== t || v[15] !== u || v[16] !== m || v[17] !== p
          ? ((h = (0, a.jsxs)("span", { ref: y, className: m, ...u, children: [t, p] })),
            (v[14] = t),
            (v[15] = u),
            (v[16] = m),
            (v[17] = p),
            (v[18] = h))
          : (h = v[18]),
        h
      )
    }
    n.d(
      t,
      {},
      {
        N: c,
        g: function (e) {
          let t,
            n,
            l,
            s,
            u,
            d,
            g = (0, r.c)(12)
          return (
            g[0] !== e
              ? (({ className: t, message: n, ...l } = e), (g[0] = e), (g[1] = t), (g[2] = n), (g[3] = l))
              : ((t = g[1]), (n = g[2]), (l = g[3])),
            g[4] !== t
              ? ((s = (0, i.A)(
                  "text-size-chat leading-[calc(var(--codex-chat-font-size)_+_8px)] select-none truncate",
                  t,
                )),
                (g[4] = t),
                (g[5] = s))
              : (s = g[5]),
            g[6] !== n
              ? ((u = n ?? (0, a.jsx)(o.A, { id: "thinkingShimmer.default", defaultMessage: "Thinking" })),
                (g[6] = n),
                (g[7] = u))
              : (u = g[7]),
            g[8] !== l || g[9] !== s || g[10] !== u
              ? ((d = (0, a.jsx)(c, { className: s, ...l, children: u })),
                (g[8] = l),
                (g[9] = s),
                (g[10] = u),
                (g[11] = d))
              : (d = g[11]),
            d
          )
        },
      },
    )
  },
  hMRX(e, t, n) {
    let a = (0, n("AApV").createContext)(!1)
    n.d(t, {}, { x: a })
  },
  zODa(e, t, n) {
    let a = "a[href], area[href]",
      r =
        'a[href], area[href], button, input, select, textarea, summary, audio[controls], video[controls], iframe, [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"])'
    n.d(
      t,
      {},
      {
        E: function (e, t) {
          let n
          if (null == e) return
          let i = new Map(),
            l = (e, t) => {
              let n = i.get(e)
              void 0 !== n && (e.toggleAttribute("inert", t), (e.ariaHidden = t ? "true" : n))
            },
            o = (e) => {
              for (let { target: t, isIntersecting: n, intersectionRatio: r } of e) {
                let e = t.matches(a) ? 0 === r : r < 1
                l(t, !n || e)
              }
            },
            s = () => {
              for (let a of (t?.(), i.keys())) e.contains(a) || (n?.unobserve(a), l(a, !1), i.delete(a))
              for (let t of e.querySelectorAll(r))
                i.has(t) ||
                  t.hasAttribute("inert") ||
                  (i.set(t, t.ariaHidden),
                  null == n &&
                    "u" > typeof IntersectionObserver &&
                    (n = new IntersectionObserver(o, { root: e, threshold: [Number.EPSILON, 1] })),
                  l(
                    t,
                    (null != n && !t.contains(e.ownerDocument.activeElement)) ||
                      (function (e, t) {
                        let n = e.getBoundingClientRect(),
                          r = t.getBoundingClientRect(),
                          i = Math.min(n.right, r.right) - Math.max(n.left, r.left),
                          l = Math.min(n.bottom, r.bottom) - Math.max(n.top, r.top)
                        return e.matches(a) ? i <= 0 || l <= 0 : i < n.width || l < n.height
                      })(t, e),
                  ),
                  n?.observe(t))
            }
          s()
          let u = new MutationObserver(s)
          return (
            u.observe(e, { childList: !0, subtree: !0 }),
            () => {
              for (let e of (n?.disconnect(), u.disconnect(), i.keys())) l(e, !1)
              i.clear()
            }
          )
        },
        q: function (e) {
          let t = e.ownerDocument.activeElement
          if (null == t || t === e || !e.contains(t)) return
          let n = t.getBoundingClientRect().bottom
          for (let a = t.parentElement; null != a && a !== e; a = a.parentElement)
            a.matches(r) && (n = Math.max(n, a.getBoundingClientRect().bottom))
          return n
        },
      },
    )
  },
  ZO4S(e, t, n) {
    var a = n("fo2r"),
      r = n("SPnB"),
      i = n("CTBG"),
      l = n("ISgP"),
      o = n("lSVy"),
      s = n("Kktf"),
      u = n("srYL"),
      d = n("HooH"),
      c = n("VnaB"),
      g = n("OWtl"),
      f = n("RvQi"),
      m = n("Y9EN")
    let p = (0, a.i1)(g.u, (e, { get: t }) => {
      let n = t(s.i4, e)
      if (n?.result === "cancelled" || n?.result === "failed" || t(s.iI, e) || null != t(s.xZ, e)) return
      let a =
          t(l.Op, e)
            ?.at(-1)
            ?.turn.items.flatMap((e) => ("chatgpt-reasoning-group" === e.type ? e.items : [e])) ?? [],
        r = t(s.jS, e),
        i = null == r ? void 0 : t(c.$, r),
        u = a.some(
          (e) =>
            "generated-image" === e.type &&
            "in_progress" === e.status &&
            !i?.some((t) => t.messageId === e.chatGptMessageId),
        )
          ? a.find((e) => "user-message" === e.type)?.messageId
          : void 0
      return (null != u && null != r && t(o.X, r), u)
    })
    n.d(
      t,
      {},
      {
        r: p,
        w: async function (e, t, n) {
          let a = (e) =>
              JSON.stringify([e.get(r.chatGptAuthenticatedAccountId$), e.get(r.chatGptAuthenticatedUserId$)]) === n,
            o = e.get(d.tN, t),
            c = o?.history,
            g = e.get(m.G4, n).find((e) => e.conversationId === t),
            h = e.get(s.jS, t)
          null != h && a(e) && e.set(m.d6, h, null)
          let v = null != c && !c.refreshing && a(e) ? { ...c, refreshing: !0 } : void 0
          async function y(n) {
            ;(await e.when((e) => {
              if (!a(e)) return !0
              if (e.get(d.aN, t)) return !1
              let r = e.get(p, t)
              return null == r || (null != n && r !== n)
            }),
              a(e) && (null != h && e.query.invalidate(f.AT, h), await e.query.invalidate(f.im)))
          }
          function b() {
            null != g && e.set(m.G4, n, (e) => (e.includes(g) ? e.filter((e) => e !== g) : e))
          }
          null != v && null != o && e.set(d.tN, t, { ...o, history: v })
          let _ = !1
          try {
            if ((await y(v?.messageId), a(e))) {
              let r = e.get(s.jS, t),
                o = e.get(s.i4, t),
                f = e.get(l.Op, t)?.at(-1),
                p = f?.turn.items.flatMap((e) => ("chatgpt-reasoning-group" === e.type ? e.items : [e])) ?? [],
                h = p.find((e) => "chatgpt-delayed-image-gen" === e.type),
                x = h?.metadata.state === "offered" ? h.messageId : void 0
              if (null != h && ["accepting", "queued", "in_progress"].includes(h.metadata.state)) return
              let w = p.some((e) => "assistant-message" === e.type && "" !== e.content.trim()),
                I =
                  o?.result === "failed" ||
                  null != e.get(s.xZ, t) ||
                  e
                    .get(i.f0, t)
                    ?.some(
                      (e) =>
                        "assistant" === e.author.role &&
                        (e.metadata?.is_error === !0 || e.metadata?.image_gen_error_type != null),
                    ) === !0,
                k = null != v && e.get(d.tN, t)?.history === v,
                S = null != g && e.get(m.G4, n).includes(g),
                M = k ? v.startedAtMs : g?.startedAtMs,
                A = null != x && null == g && null == c
              if (
                a(e) &&
                null != r &&
                o?.result !== "cancelled" &&
                !e.get(s.iI, t) &&
                f?.turn.status !== "in_progress" &&
                (k || S || A) &&
                !p.some((e) => "generated-image" === e.type && "completed" === e.status && null != e.src) &&
                (null != x || w || I)
              ) {
                let t = { startedAtMs: M, failed: null == x && I, delayedOfferId: x }
                ;(e.set(m.d6, r, t), (_ = S))
                let n = (e) => e.get(m.d6, r) === t,
                  i = (e) => null != e.get(s.Jp, r)
                e.when((e) => {
                  if (!n(e) || i(e)) return !0
                  if (null == x) return !1
                  if (!a(e)) return !0
                  let t = (0, s.r7)(e.get, r, x),
                    l = (0, u.px)(t)?.state
                  return "offered" !== l && "accepting" !== l
                }).then(() => {
                  n(e) && (a(e) || null != x) && (e.set(m.d6, r, null), b(), (null == x || i(e)) && y())
                })
              }
            }
          } finally {
            null != v ? e.set(d.tN, t, (e) => (e?.history === v ? { ...e, history: void 0 } : e)) : _ || b()
          }
        },
      },
    )
  },
  fTrY(e, t, n) {
    n.d(t, { ImagePromptPreviewDialog: () => V })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("fo2r"),
      l = n("AApV"),
      o = n("VsZQ"),
      s = n("Uokk"),
      u = n("To5n"),
      d = n("SPnB"),
      c = n("X5Tu"),
      g = n("JVTP"),
      f = n("LVH0"),
      m = n("upa3"),
      p = n("DrWu"),
      h = n("zVr5"),
      v = n("yhFA"),
      y = n("krwX"),
      b = n("iqKe"),
      _ = n("U6kB"),
      x = n("KV28"),
      w = n("jAnS"),
      I = n("ygO2"),
      k = n("OWtl"),
      S = n("d2r5"),
      M = n("ZO4S"),
      A = n("Uzhn"),
      j = n("JyQW"),
      T = n("iqEK"),
      C = n("H5Qk"),
      E = n("ROi8"),
      G = n("iHfE"),
      N = n("t5e6"),
      P = n("bVeK"),
      L = n("DcH0"),
      O = n("JEWd"),
      R = n("pdPj"),
      D = n("Fj96"),
      U = n("eGPX"),
      z = n("soaw"),
      W = n("Bvpc")
    let B = (0, C.YK)({
      heading: { id: "images.preview.suggestedImages", defaultMessage: "Suggested images" },
      previous: { id: "images.preview.suggestedImages.previous", defaultMessage: "Previous suggested images" },
      next: { id: "images.preview.suggestedImages.next", defaultMessage: "Next suggested images" },
    })
    function F(e) {
      let t,
        n,
        u,
        d,
        c,
        g,
        f,
        m,
        h,
        v,
        y,
        b,
        _,
        x,
        w,
        k,
        M,
        A,
        C,
        F,
        $,
        K = (0, r.c)(120),
        {
          labels: V,
          uploads: Y,
          photosNeeded: J,
          selectedUploads: Z,
          hideWhenEmpty: Q,
          disabled: X,
          uploadDisabled: ee,
          selectionDisabled: et,
          onOpenPicker: en,
          onAddPhotos: ea,
          onSelectPhoto: er,
          onRemovePhoto: ei,
        } = e,
        el = void 0 === V ? B : V,
        eo = void 0 === J ? 0 : J,
        es = void 0 === Z ? Y : Z,
        eu = void 0 === et ? ee : et,
        ed = (0, o.A)(),
        ec = (0, z.a)()
      K[0] !== ed || K[1] !== ec || K[2] !== er
        ? ((t = (e, t) => {
            if (!ec() || null == e.asset_pointer) return
            let n = (0, T.V2)(e.asset_pointer)
            null != n &&
              er(
                {
                  id: n,
                  name: "self" === e.entity_type ? ed.formatMessage(D.T.entitySelf) : e.entity_name,
                  imageReference: !0,
                  referenceImageId: e.id,
                  mimeType: null,
                  source: "library",
                },
                void 0 === t ? "toggle" : t,
              )
          }),
          (K[0] = ed),
          (K[1] = ec),
          (K[2] = er),
          (K[3] = t))
        : (t = K[3])
      let eg = (0, S.m)(t),
        ef = (0, i.Ul)(U.x),
        em = (0, i.Ul)(R.l),
        ep = (0, l.useRef)(null),
        { data: eh, isPending: ev, isSuccess: ey, isError: eb, refetch: e_ } = (0, i._U)(E.U, !0)
      K[4] !== em ? ((n = { enabled: em }), (K[4] = em), (K[5] = n)) : (n = K[5])
      let { data: ex, isSuccess: ew, isError: eI, refetch: ek } = (0, i.Ul)(G.$4, n),
        eS = em ? ex : void 0
      K[6] !== eS ? ((u = new Set(eS?.map(H))), (K[6] = eS), (K[7] = u)) : (u = K[7])
      let eM = u,
        eA = eh?.items
      if (void 0 !== Q && Q && 0 === es.length && ![...eM].some(q) && !eA?.length) return null
      if (
        K[8] !== X ||
        K[9] !== ed ||
        K[10] !== ev ||
        K[11] !== ey ||
        K[12] !== el.heading ||
        K[13] !== el.next ||
        K[14] !== el.previous ||
        K[15] !== en ||
        K[16] !== ei ||
        K[17] !== er ||
        K[18] !== eo ||
        K[19] !== eA ||
        K[20] !== eM ||
        K[21] !== em ||
        K[22] !== eS ||
        K[23] !== ew ||
        K[24] !== eg ||
        K[25] !== es ||
        K[26] !== eu ||
        K[27] !== ef ||
        K[28] !== ee ||
        K[29] !== Y
      ) {
        let e, t, n, r, i, l, o
        K[42] !== eA || K[43] !== eM
          ? ((e = (e) =>
              "ready" !== e.status || (!eM.has(e.id) && (!e.imageReference || !eA?.some((t) => t.file_id === e.id)))),
            (K[42] = eA),
            (K[43] = eM),
            (K[44] = e))
          : (e = K[44])
        let u = Y.filter(e)
        K[45] !== ed ||
        K[46] !== ey ||
        K[47] !== el.heading ||
        K[48] !== eo ||
        K[49] !== eA?.length ||
        K[50] !== em ||
        K[51] !== eS?.length ||
        K[52] !== ew ||
        K[53] !== Y.length
          ? ((t =
              0 === eo && 0 === Y.length && ey && eA?.length === 0 && (!em || (ew && eS?.length === 0))
                ? ed.formatMessage({ id: "images.preview.uploadPhotoHeading", defaultMessage: "Upload photo" })
                : ed.formatMessage(el.heading)),
            (K[45] = ed),
            (K[46] = ey),
            (K[47] = el.heading),
            (K[48] = eo),
            (K[49] = eA?.length),
            (K[50] = em),
            (K[51] = eS?.length),
            (K[52] = ew),
            (K[53] = Y.length),
            (K[54] = t))
          : (t = K[54])
        let k = t
        if (0 === eo) n = k
        else if (es.some(p.nH)) {
          let e
          ;(K[55] !== eo
            ? ((e = (0, a.jsx)(s.A, {
                id: "images.preview.chooseMorePhotos",
                defaultMessage: "{count, plural, one {Choose one more photo} other {Choose # more photos}}",
                values: { count: eo },
              })),
              (K[55] = eo),
              (K[56] = e))
            : (e = K[56]),
            (n = e))
        } else {
          let e
          ;(K[57] !== eo
            ? ((e = (0, a.jsx)(s.A, {
                id: "images.preview.choosePhotos",
                defaultMessage: "{count, plural, one {Choose a photo} other {Choose # photos}}",
                values: { count: eo },
              })),
              (K[57] = eo),
              (K[58] = e))
            : (e = K[58]),
            (n = e))
        }
        ;((x = "flex w-full min-w-0 flex-col gap-3"),
          (d = O.i),
          (w = "compact"),
          (c = k),
          K[59] !== ed || K[60] !== el.previous
            ? ((g = ed.formatMessage(el.previous)), (K[59] = ed), (K[60] = el.previous), (K[61] = g))
            : (g = K[61]),
          K[62] !== ed || K[63] !== el.next
            ? ((f = ed.formatMessage(el.next)), (K[62] = ed), (K[63] = el.next), (K[64] = f))
            : (f = K[64]),
          (m = ef),
          K[65] !== n
            ? ((h = (0, a.jsx)("span", { className: "text-sm text-secondary select-none", children: n })),
              (K[65] = n),
              (K[66] = h))
            : (h = K[66]),
          K[67] !== ed
            ? ((r = ed.formatMessage({ id: "images.reference.upload", defaultMessage: "Upload a photo" })),
              (K[67] = ed),
              (K[68] = r))
            : (r = K[68]),
          K[69] !== en
            ? ((i = () => {
                null != en ? en() : ep.current?.click()
              }),
              (K[69] = en),
              (K[70] = i))
            : (i = K[70]),
          K[71] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, a.jsx)(P.sqn, {})), (K[71] = l)) : (l = K[71]),
          K[72] !== r || K[73] !== i || K[74] !== ee
            ? ((v = (0, a.jsx)("div", {
                className: "w-16 shrink-0",
                children: (0, a.jsx)(I.$, {
                  color: "selectionTile",
                  size: "imageTile",
                  "aria-label": r,
                  disabled: ee,
                  onClick: i,
                  children: l,
                }),
              })),
              (K[72] = r),
              (K[73] = i),
              (K[74] = ee),
              (K[75] = v))
            : (v = K[75]),
          K[76] !== X || K[77] !== ed || K[78] !== ei || K[79] !== er || K[80] !== es || K[81] !== eu
            ? ((o = (e) => {
                let t = es.some((t) => t.uploadId === e.uploadId)
                if (!t && !(0, p.nH)(e)) return null
                let n = (0, a.jsx)(P.pYT, {})
                return (
                  null != e.previewSrc &&
                    (n = (0, a.jsx)("img", { className: "size-full object-cover", src: e.previewSrc, alt: "" })),
                  (0, a.jsxs)(
                    "div",
                    {
                      className: "relative w-16 shrink-0",
                      children: [
                        (0, a.jsx)(I.$, {
                          color: "selectionTile",
                          size: "imageTile",
                          "aria-pressed": t,
                          disabled: X || (!t && eu),
                          loading: "uploading" === e.status,
                          "aria-label": e.name,
                          onClick: () => {
                            t ? ei(e.uploadId) : "ready" === e.status && er(e)
                          },
                          children: n,
                        }),
                        t &&
                          (0, a.jsx)("div", {
                            className: "absolute top-1 right-1",
                            children: (0, a.jsx)(I.$, {
                              color: "imageSurface",
                              size: "imageActionIcon",
                              disabled: X,
                              onClick: () => ei(e.uploadId),
                              "aria-label": ed.formatMessage(
                                { id: "images.preview.removePhoto", defaultMessage: "Remove {name}" },
                                { name: e.name },
                              ),
                              children: (0, a.jsx)(P.Gmf, {}),
                            }),
                          }),
                      ],
                    },
                    e.uploadId,
                  )
                )
              }),
              (K[76] = X),
              (K[77] = ed),
              (K[78] = ei),
              (K[79] = er),
              (K[80] = es),
              (K[81] = eu),
              (K[82] = o))
            : (o = K[82]),
          (y = u.map(o)),
          K[83] !== X || K[84] !== ed || K[85] !== eS || K[86] !== eg || K[87] !== es || K[88] !== eu
            ? ((b = eS?.map((e) => {
                let t = null == e.asset_pointer ? null : (0, T.V2)(e.asset_pointer),
                  n = es.some((e) => "ready" === e.status && e.id === t),
                  r = "self" === e.entity_type ? ed.formatMessage(D.T.entitySelf) : e.entity_name
                return (0, a.jsx)(
                  "div",
                  {
                    className: "w-16 shrink-0",
                    children: (0, a.jsx)(j.m, {
                      content: r,
                      children: (0, a.jsx)(I.$, {
                        color: "selectionTile",
                        size: "imageTile",
                        "aria-label": r,
                        "aria-pressed": n,
                        disabled: X || null == t || (!n && eu),
                        onClick: () => eg.current(e),
                        children: (0, a.jsx)(N.A, {
                          alt: "",
                          assetPointer: e.thumbnail_asset_pointer ?? e.asset_pointer,
                          fallbackUrl: e.thumbnail_url ?? e.content_url,
                          name: r,
                          size: "fill",
                          shape: "none",
                        }),
                      }),
                    }),
                  },
                  e.id,
                )
              })),
              (K[83] = X),
              (K[84] = ed),
              (K[85] = eS),
              (K[86] = eg),
              (K[87] = es),
              (K[88] = eu),
              (K[89] = b))
            : (b = K[89]),
          (_ = ev
            ? (0, a.jsx)(L._, { className: "h-16 w-16 shrink-0 rounded-xl" })
            : eA?.map((e, t) => {
                if (eM.has(e.file_id) || u.some((t) => "ready" === t.status && t.id === e.file_id)) return null
                let n = es.find((t) => "ready" === t.status && t.id === e.file_id),
                  r = ed.formatMessage(
                    { id: "images.preview.recentPhoto", defaultMessage: "Photo {index}" },
                    { index: t + 1 },
                  )
                return (0, a.jsx)(
                  "div",
                  {
                    className: "relative w-16 shrink-0",
                    children: (0, a.jsx)(I.$, {
                      color: "selectionTile",
                      size: "imageTile",
                      "aria-label": r,
                      "aria-pressed": null != n,
                      disabled: X || (null == n && eu),
                      onClick: () => er((0, E.W)(e, r)),
                      children: (0, a.jsx)(W.$, { image: e }),
                    }),
                  },
                  e.file_id,
                )
              })),
          (K[8] = X),
          (K[9] = ed),
          (K[10] = ev),
          (K[11] = ey),
          (K[12] = el.heading),
          (K[13] = el.next),
          (K[14] = el.previous),
          (K[15] = en),
          (K[16] = ei),
          (K[17] = er),
          (K[18] = eo),
          (K[19] = eA),
          (K[20] = eM),
          (K[21] = em),
          (K[22] = eS),
          (K[23] = ew),
          (K[24] = eg),
          (K[25] = es),
          (K[26] = eu),
          (K[27] = ef),
          (K[28] = ee),
          (K[29] = Y),
          (K[30] = d),
          (K[31] = c),
          (K[32] = g),
          (K[33] = f),
          (K[34] = m),
          (K[35] = h),
          (K[36] = v),
          (K[37] = y),
          (K[38] = b),
          (K[39] = _),
          (K[40] = x),
          (K[41] = w))
      } else
        ((d = K[30]),
          (c = K[31]),
          (g = K[32]),
          (f = K[33]),
          (m = K[34]),
          (h = K[35]),
          (v = K[36]),
          (y = K[37]),
          (b = K[38]),
          (_ = K[39]),
          (x = K[40]),
          (w = K[41]))
      return (
        K[90] !== d ||
        K[91] !== c ||
        K[92] !== g ||
        K[93] !== f ||
        K[94] !== m ||
        K[95] !== h ||
        K[96] !== v ||
        K[97] !== y ||
        K[98] !== b ||
        K[99] !== _ ||
        K[100] !== w
          ? ((k = (0, a.jsxs)(d, {
              layout: w,
              ariaLabel: c,
              backLabel: g,
              forwardLabel: f,
              shouldUseReducedMotion: m,
              header: h,
              children: [v, y, b, _],
            })),
            (K[90] = d),
            (K[91] = c),
            (K[92] = g),
            (K[93] = f),
            (K[94] = m),
            (K[95] = h),
            (K[96] = v),
            (K[97] = y),
            (K[98] = b),
            (K[99] = _),
            (K[100] = w),
            (K[101] = k))
          : (k = K[101]),
        K[102] !== em || K[103] !== eI || K[104] !== ek
          ? ((M =
              em && eI
                ? (0, a.jsxs)("div", {
                    role: "alert",
                    className: "text-sm text-secondary",
                    children: [
                      (0, a.jsx)(s.A, {
                        id: "images.preview.references.loadError",
                        defaultMessage: "Saved references couldn't be loaded",
                      }),
                      (0, a.jsx)(I.$, {
                        color: "ghostSecondary",
                        onClick: () => void ek(),
                        children: (0, a.jsx)(s.A, { id: "images.preview.retry", defaultMessage: "Retry" }),
                      }),
                    ],
                  })
                : null),
            (K[102] = em),
            (K[103] = eI),
            (K[104] = ek),
            (K[105] = M))
          : (M = K[105]),
        K[106] !== eb || K[107] !== e_
          ? ((A = eb
              ? (0, a.jsxs)("div", {
                  role: "alert",
                  className: "text-sm text-secondary",
                  children: [
                    (0, a.jsx)(s.A, {
                      id: "images.reference.loadError",
                      defaultMessage: "Recent photos couldn't be loaded",
                    }),
                    (0, a.jsx)(I.$, {
                      color: "ghostSecondary",
                      onClick: () => void e_(),
                      children: (0, a.jsx)(s.A, { id: "images.reference.retry", defaultMessage: "Retry" }),
                    }),
                  ],
                })
              : null),
            (K[106] = eb),
            (K[107] = e_),
            (K[108] = A))
          : (A = K[108]),
        K[109] !== ea
          ? ((C = (e) => {
              ;(ea(Array.from(e.currentTarget.files ?? [])), (e.currentTarget.value = ""))
            }),
            (K[109] = ea),
            (K[110] = C))
          : (C = K[110]),
        K[111] !== C || K[112] !== ee
          ? ((F = (0, a.jsx)("input", {
              ref: ep,
              className: "hidden",
              type: "file",
              accept: "image/*",
              multiple: !0,
              disabled: ee,
              onChange: C,
            })),
            (K[111] = C),
            (K[112] = ee),
            (K[113] = F))
          : (F = K[113]),
        K[114] !== x || K[115] !== k || K[116] !== M || K[117] !== A || K[118] !== F
          ? (($ = (0, a.jsxs)("div", { className: x, children: [k, M, A, F] })),
            (K[114] = x),
            (K[115] = k),
            (K[116] = M),
            (K[117] = A),
            (K[118] = F),
            (K[119] = $))
          : ($ = K[119]),
        $
      )
    }
    function q(e) {
      return null != e
    }
    function H(e) {
      return null == e.asset_pointer ? null : (0, T.V2)(e.asset_pointer)
    }
    var $ = n("IPT2")
    let K = {
      rail: "CHATGPT_FILE_SELECTION_SOURCE_MOUSE",
      picker: "CHATGPT_FILE_SELECTION_SOURCE_MOUSE",
      drop: "CHATGPT_FILE_SELECTION_SOURCE_DRAG",
      paste: "CHATGPT_FILE_SELECTION_SOURCE_PASTE",
    }
    function V(e) {
      let t,
        n,
        j,
        T,
        C,
        E,
        G,
        N,
        P,
        L,
        O,
        R,
        D,
        U,
        z,
        W,
        B,
        q,
        H,
        V,
        er,
        ei = (0, r.c)(100),
        {
          item: el,
          group: eo,
          conversationId: es,
          accountId: eu,
          userId: ed,
          fromTypedSuggestion: ec,
          logPromptSent: eg,
          disabled: ef,
          nova: em,
          sourceComposer: ep,
          signal: eh,
          onClose: ev,
          onRequestStarted: ey,
          onSubmitAccepted: eb,
        } = e,
        e_ = (0, i.gh)(k.u),
        ex = (0, i.Ul)(y.aW),
        ew = (0, o.A)(),
        eI = (0, u.Zp)(),
        ek = (0, l.useRef)(!1),
        [eS, eM] = (0, l.useState)(!1),
        [eA, ej] = (0, l.useState)(!1),
        [eT, eC] = (0, l.useState)(!1),
        [eE, eG] = (0, l.useState)(null),
        eN = eE ?? ep?.aspectRatio ?? "auto",
        eP = (0, i._U)(f.sk, es),
        eL = (0, i._U)(null == ep ? null : f.sk, ep?.conversationId ?? es)
      ei[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (ei[0] = t)) : (t = ei[0])
      let [eO, eR] = (0, l.useState)(t),
        [eD, eU] = (0, l.useState)(ea),
        ez = eL?.filter((e) => !eO.includes(e.uploadId)).map(ty),
        eW = [...(ez ?? []), ...eP],
        eB = (0, i._U)(c.Zy, es),
        eF = (0, i._U)(f.ch, es),
        eq = ep?.fileUploadLimitsQueryKey,
        eH = (0, i._U)(null == ep ? null : f.yS, ep?.conversationId ?? es),
        e$ = eH ?? void 0
      ei[1] !== el || ei[2] !== e$ ? ((n = (0, v.oq)(el, e$)), (ei[1] = el), (ei[2] = e$), (ei[3] = n)) : (n = ei[3])
      let eK = n,
        eV = eq?.conversationOrigin ?? null,
        eY = eq?.gizmoId ?? null,
        eJ = eq?.selectedCustomGptId,
        eZ = eq?.serverConversationId ?? null
      ei[4] !== eF.slug || ei[5] !== es || ei[6] !== eK || ei[7] !== eV || ei[8] !== eY || ei[9] !== eJ || ei[10] !== eZ
        ? ((j = {
            clientConversationId: es,
            conversationOrigin: eV,
            gizmoId: eY,
            selectedCustomGptId: eJ,
            requestedDefaultModel: eF.slug,
            serverConversationId: eZ,
            systemHints: eK,
          }),
          (ei[4] = eF.slug),
          (ei[5] = es),
          (ei[6] = eK),
          (ei[7] = eV),
          (ei[8] = eY),
          (ei[9] = eJ),
          (ei[10] = eZ),
          (ei[11] = j))
        : (j = ei[11])
      let eQ = j,
        eX = null == eq ? void 0 : eF
      ei[12] !== eQ || ei[13] !== es || ei[14] !== eX
        ? ((T = {
            conversationId: es,
            conversationOrigin: eQ.conversationOrigin,
            gizmoId: eQ.gizmoId,
            modelSelectionOverride: eX,
            hasModelGizmoOverride: !1,
            hasSavedModelGizmoOverride: !1,
            conversationDetailsTarget: eQ,
          }),
          (ei[12] = eQ),
          (ei[13] = es),
          (ei[14] = eX),
          (ei[15] = T))
        : (T = ei[15])
      let { selectedModel: e0, rateLimitState: e1, savedModelPending: e2 } = (0, i._U)(g.ek, T),
        { isPending: e5, isError: e3, refetch: e4 } = (0, i._U)(x.Dg, eQ),
        e6 = null == eq ? eu : eq.accountId
      ei[16] !== eQ.conversationOrigin ||
      ei[17] !== eQ.gizmoId ||
      ei[18] !== eQ.selectedCustomGptId ||
      ei[19] !== eQ.serverConversationId ||
      ei[20] !== es ||
      ei[21] !== e0.slug ||
      ei[22] !== eK ||
      ei[23] !== e6
        ? ((C = {
            accountId: e6,
            conversationId: es,
            conversationOrigin: eQ.conversationOrigin,
            gizmoId: eQ.gizmoId,
            selectedCustomGptId: eQ.selectedCustomGptId,
            model: e0.slug,
            serverConversationId: eQ.serverConversationId,
            systemHints: eK,
          }),
          (ei[16] = eQ.conversationOrigin),
          (ei[17] = eQ.gizmoId),
          (ei[18] = eQ.selectedCustomGptId),
          (ei[19] = eQ.serverConversationId),
          (ei[20] = es),
          (ei[21] = e0.slug),
          (ei[22] = eK),
          (ei[23] = e6),
          (ei[24] = C))
        : (C = ei[24])
      let e7 = C,
        { data: e8 } = (0, i._U)(c.bD, e7),
        { isError: e9, refetch: te } = (0, i._U)(c.C$, e7)
      ei[25] !== eo || ei[26] !== el
        ? ((E = (0, _.w)({ item: el, group: eo })), (ei[25] = eo), (ei[26] = el), (ei[27] = E))
        : (E = ei[27])
      let tt = E,
        tn = tt.input_requirements,
        ta = tn?.min_count ?? +(tn?.source != null && "prompt_only" !== tn.source)
      ei[28] !== e_ ? ((G = (0, c.mc)(e_)), (ei[28] = e_), (ei[29] = G)) : (G = ei[29])
      let tr = G,
        ti = Math.min(tn?.max_count ?? 1 / 0, tr),
        tl = Math.min(tr, ti + eW.filter(en).length),
        to = eW.filter(p.nH),
        ts = Math.max(0, ta - to.length),
        tu = eW.some(et),
        td = eW.some(ee)
      ei[30] !== ec || ei[31] !== eH
        ? ((N = ec && eH?.includes("picture_v2") === !1), (ei[30] = ec), (ei[31] = eH), (ei[32] = N))
        : (N = ei[32])
      let tc = N,
        tg = e1.sendBlocked || (e1.imageGenerationBlocked && !tc),
        tf = ef || e5 || e3 || e2 || tg,
        tm = tf || tu || td || to.length > ti,
        tp = (0, c.Ng)({ currentAttachmentCount: eW.length, requestedFileCount: 1, maxUploads: tl, metadata: e8 }),
        th = ef || eS || null == e8 || 0 === tp.acceptedCount,
        tv = (0, S.m)(tI)
      function ty(e) {
        if ("ready" !== e.status) return e
        let t = eD.get(e.uploadId)
        return null == t
          ? e
          : {
              ...e,
              referenceImageId: t.referenceImageId ?? e.referenceImageId,
              imageTemplateSource: t.imageTemplateSource,
              previewSrc: e.previewSrc ?? t.previewSrc,
            }
      }
      ei[33] !== eu || ei[34] !== e_ || ei[35] !== eh.aborted || ei[36] !== ep || ei[37] !== ed
        ? ((P = function () {
            return !eh.aborted && (ep?.isCurrent() ?? !0) && (0, d.MI)(e_, { accountId: eu, userId: ed })
          }),
          (ei[33] = eu),
          (ei[34] = e_),
          (ei[35] = eh.aborted),
          (ei[36] = ep),
          (ei[37] = ed),
          (ei[38] = P))
        : (P = ei[38])
      let tb = P
      ei[39] !== es ||
      ei[40] !== e7 ||
      ei[41] !== eo ||
      ei[42] !== tb ||
      ei[43] !== el ||
      ei[44] !== tl ||
      ei[45] !== ey ||
      ei[46] !== e_ ||
      ei[47] !== ez?.length ||
      ei[48] !== tv ||
      ei[49] !== th
        ? ((L = function (e, t) {
            let n = void 0 === t ? "rail" : t
            if (th || ek.current || !tb()) return
            let a = e_.get(f.sk, es),
              r = e.filter(X).slice(0, Math.max(0, tl - a.length - (ez?.length ?? 0)))
            ;(eC(r.length !== e.length), (0, c.cg)(e_, es, null))
            let i = []
            ey(
              (0, f.Jv)(e_, es, r, {
                fileUploadLimitsQueryKey: e7,
                selection: { source: K[n], recorded: !1 },
                onQueued: (e) => {
                  i = e
                },
              }).then(async (t) => {
                if (!tb()) return t
                for (let e of e_.get(f.sk, es))
                  i.includes(e.uploadId) &&
                    "ready" === e.status &&
                    (0, p.nH)(e) &&
                    (0, y.e4)(e_, el.id, eo.id, e, "selected")
                return ("picker" === n && t && r.length > 0 && r.length === e.length && (await tv.current()), t)
              }),
            )
          }),
          (ei[39] = es),
          (ei[40] = e7),
          (ei[41] = eo),
          (ei[42] = tb),
          (ei[43] = el),
          (ei[44] = tl),
          (ei[45] = ey),
          (ei[46] = e_),
          (ei[47] = ez?.length),
          (ei[48] = tv),
          (ei[49] = th),
          (ei[50] = L))
        : (L = ei[50])
      let t_ = L
      ei[51] !== es ||
      ei[52] !== eo ||
      ei[53] !== tb ||
      ei[54] !== el ||
      ei[55] !== e_ ||
      ei[56] !== ez ||
      ei[57] !== eL
        ? ((O = function (e) {
            if (!tb() || ek.current) return
            let t = [...(ez ?? []), ...e_.get(f.sk, es)].find((t) => t.uploadId === e)
            ;(t?.status === "ready" && (0, p.nH)(t) && (0, y.e4)(e_, el.id, eo.id, t, "deselected"),
              eL?.some((t) => t.uploadId === e) ? eR((t) => [...t, e]) : (0, f.K6)(e_, es, e, "chat"),
              eC(!1),
              (0, c.cg)(e_, es, null))
          }),
          (ei[51] = es),
          (ei[52] = eo),
          (ei[53] = tb),
          (ei[54] = el),
          (ei[55] = e_),
          (ei[56] = ez),
          (ei[57] = eL),
          (ei[58] = O))
        : (O = ei[58])
      let tx = O
      ei[59] !== es ||
      ei[60] !== eo ||
      ei[61] !== tb ||
      ei[62] !== el ||
      ei[63] !== tl ||
      ei[64] !== e8 ||
      ei[65] !== tx ||
      ei[66] !== e_ ||
      ei[67] !== ez ||
      ei[68] !== eL ||
      ei[69] !== th
        ? ((R = function (e, t) {
            if (!tb() || ek.current) return
            let n = e_.get(f.sk, es),
              a = [...(ez ?? []), ...n].find((t) => "ready" === t.status && t.id === e.id)
            if (null != a) {
              "toggle" === (void 0 === t ? "toggle" : t) && tx(a.uploadId)
              return
            }
            let r = eL?.find((t) => "ready" === t.status && t.id === e.id)
            if (
              th ||
              0 ===
                (0, c.Ng)({
                  currentAttachmentCount: n.length + (ez?.length ?? 0),
                  requestedFileCount: 1,
                  maxUploads: tl,
                  metadata: e8,
                }).acceptedCount
            )
              return
            let i = {
              ...e,
              referenceImageId: e.referenceImageId ?? (r?.status === "ready" ? r.referenceImageId : void 0),
            }
            ;(null != r
              ? (eU((e) => new Map(e).set(r.uploadId, i)), eR((e) => e.filter((e) => e !== r.uploadId)))
              : e_.set(f.sk, es, () => [
                  ...n,
                  { ...e, uploadId: `image-reference:${e.id}:${crypto.randomUUID()}`, status: "ready" },
                ]),
              (0, y.e4)(e_, el.id, eo.id, i, "selected"),
              eC(!1),
              (0, c.cg)(e_, es, null))
          }),
          (ei[59] = es),
          (ei[60] = eo),
          (ei[61] = tb),
          (ei[62] = el),
          (ei[63] = tl),
          (ei[64] = e8),
          (ei[65] = tx),
          (ei[66] = e_),
          (ei[67] = ez),
          (ei[68] = eL),
          (ei[69] = th),
          (ei[70] = R))
        : (R = ei[70])
      let tw = R
      async function tI() {
        if (!tb() || tf || ek.current) return
        let e = [
            ...(null == ep
              ? []
              : e_
                  .get(f.sk, ep.conversationId)
                  .filter((e) => !eO.includes(e.uploadId))
                  .map(ty)),
            ...e_.get(f.sk, es),
          ],
          t = e.filter(p.nH)
        if (e.some(Q) || t.length < ta || t.length > ti) return
        let n =
          "auto" === eN
            ? el.prompt_text
            : `${el.prompt_text}

${ew.formatMessage({ id: "images.preview.aspectRatioInstruction", defaultMessage: "Output aspect ratio: {aspectRatio}. Use this output ratio instead of any conflicting aspect ratio or framing instruction above." }, { aspectRatio: eN })}`
        if (null != ep) return void ep.submit(eE, e, n)
        ;((ek.current = !0), eM(!0), ej(!1))
        let a = Date.now(),
          r = crypto.randomUUID()
        try {
          let e = (0, m.submitChatGptConversationComposer)(e_, {
            conversationId: es,
            prepareSubmittedPrompt: b.W.preload,
            selectedModel: e0,
            prompt: n,
            systemHints: eK,
            draft: { kind: "current", selectedUploads: t },
            turnAttribution: { turn_trigger: "composer" },
            messageMetadata: {
              ...(null != em && { message_submission_source: "images_app" }),
              image_feature: "prompt",
              image_prompt_id: el.id,
              image_prompt_group_id: eo.id,
              image_prompt_group_presentation: eo.presentation,
              image_send_uuid: r,
            },
            signal: eh,
            isSubmissionCurrent: tb,
            isRequestCurrent: tb,
            requireDispatchAcceptance: !0,
            submitErrorFallback: ew.formatMessage({
              id: "images.preview.sendError",
              defaultMessage: "Couldn't start your image. Try again",
            }),
            onSubmitAccepted: () => {
              tb() &&
                ((0, y.Wf)(e_, el.id, eo.id, t.filter(Z), r),
                (eg ||
                  (tn?.source === "styles" && (tt.strategy ?? "auto_send") === "auto_send") ||
                  (1 === eK.length && "picture_v2" === eK[0])) &&
                  (0, h.S)(e_, el, eo, r, "images", {
                    aspectRatio: eN,
                    imageUploadCount: t.length,
                    referenceImageCount: t.filter(J).length,
                    promptPresentation: "suggestions_modal",
                  }),
                (0, v.S5)(e_, es),
                (0, c.cg)(e_, es, null),
                eb(),
                null != em
                  ? em.onGenerationStarted({
                      conversationId: es,
                      title: el.title,
                      prompt: n,
                      uploads: t,
                      startedAtMs: a,
                      previewSrc:
                        [el.image_url, ...(el.image_variant_urls ?? []), ...(el.image_variants ?? [])].find(Y) ??
                        void 0,
                      returnFocusTo: em.returnFocusTo,
                    })
                  : eI((0, w.mv)(es)))
            },
            onSubmitSuccess:
              null == em
                ? void 0
                : () => {
                    ;(0, M.w)(e_, es, JSON.stringify([eu, ed]))
                  },
          })
          ;(ey(e), !(await e) && tb() && (ej(!0), eM(!1)))
        } catch {
          tb() && (ej(!0), eM(!1))
        }
        ek.current = !1
      }
      let tk = null == em ? $.B : A.u
      return (
        ei[71] !== tI ? ((D = () => void tI()), (ei[71] = tI), (ei[72] = D)) : (D = ei[72]),
        ei[73] !== ex ? ((U = !1), (ei[73] = ex), (ei[74] = U)) : (U = ei[74]),
        ei[75] !== e3 || ei[76] !== e4 || ei[77] !== te || ei[78] !== e9
          ? ((z =
              e3 || e9
                ? (0, a.jsxs)("div", {
                    role: "alert",
                    children: [
                      (0, a.jsx)(s.A, {
                        id: "images.preview.availabilityError",
                        defaultMessage: "Couldn't check availability",
                      }),
                      (0, a.jsx)(I.$, {
                        color: "ghostSecondary",
                        onClick: () => {
                          ;(e4(), te())
                        },
                        children: (0, a.jsx)(s.A, { id: "images.preview.retry", defaultMessage: "Retry" }),
                      }),
                    ],
                  })
                : null),
            (ei[75] = e3),
            (ei[76] = e4),
            (ei[77] = te),
            (ei[78] = e9),
            (ei[79] = z))
          : (z = ei[79]),
        ei[80] !== tg
          ? ((W = tg
              ? (0, a.jsx)(s.A, {
                  id: "images.preview.rateLimited",
                  defaultMessage: "Image creation is currently unavailable. Please try again later",
                })
              : null),
            (ei[80] = tg),
            (ei[81] = W))
          : (W = ei[81]),
        ei[82] !== tp.banner?.kind
          ? ((B =
              tp.banner?.kind === "daily"
                ? (0, a.jsx)(s.A, {
                    id: "images.preview.photoLimitReached",
                    defaultMessage: "You've reached your photo limit. Try again later",
                  })
                : null),
            (ei[82] = tp.banner?.kind),
            (ei[83] = B))
          : (B = ei[83]),
        ei[84] !== tu
          ? ((q = tu
              ? (0, a.jsx)(s.A, { id: "images.preview.uploading", defaultMessage: "Uploading photos\u2026" })
              : null),
            (ei[84] = tu),
            (ei[85] = q))
          : (q = ei[85]),
        ei[86] !== eT || ei[87] !== td || ei[88] !== tp.banner?.kind || ei[89] !== eB
          ? ((H =
              eT || td || (null != eB && tp.banner?.kind !== "daily")
                ? (0, a.jsx)("span", {
                    role: "alert",
                    children: (0, a.jsx)(s.A, {
                      id: "images.preview.uploadError",
                      defaultMessage: "Couldn't add all photos. Remove any failed upload and add it again",
                    }),
                  })
                : null),
            (ei[86] = eT),
            (ei[87] = td),
            (ei[88] = tp.banner?.kind),
            (ei[89] = eB),
            (ei[90] = H))
          : (H = ei[90]),
        ei[91] !== eA
          ? ((V = eA
              ? (0, a.jsx)("span", {
                  role: "alert",
                  children: (0, a.jsx)(s.A, {
                    id: "images.preview.sendError",
                    defaultMessage: "Couldn't start your image. Try again",
                  }),
                })
              : null),
            (ei[91] = eA),
            (ei[92] = V))
          : (V = ei[92]),
        ei[93] !== z || ei[94] !== W || ei[95] !== B || ei[96] !== q || ei[97] !== H || ei[98] !== V
          ? ((er = (0, a.jsxs)("div", {
              className: "flex flex-col gap-2 text-sm text-secondary",
              "aria-live": "polite",
              children: [z, W, B, q, H, V],
            })),
            (ei[93] = z),
            (ei[94] = W),
            (ei[95] = B),
            (ei[96] = q),
            (ei[97] = H),
            (ei[98] = V),
            (ei[99] = er))
          : (er = ei[99]),
        (0, a.jsx)(tk, {
          transition: em,
          item: el,
          aspectRatio: eN,
          aspectRatios: ep?.aspectRatios,
          onAspectRatioChange: eG,
          disabled: tm || (ts > 0 && th),
          photosNeeded: ts,
          submitting: eS,
          uploadDisabled: th,
          onFilesSelected: t_,
          onClose: ev,
          onSubmit: D,
          subjects: (0, a.jsxs)("div", {
            className: "flex min-w-0 flex-col gap-3",
            children: [
              (0, a.jsx)(F, {
                labels: void 0,
                uploads: eW,
                selectedUploads: eW,
                photosNeeded: ts,
                disabled: eS,
                uploadDisabled: th,
                onAddPhotos: t_,
                onSelectPhoto: tw,
                onRemovePhoto: tx,
              }),
              U,
            ],
          }),
          status: er,
        })
      )
    }
    function Y(e) {
      return e?.trim()
    }
    function J(e) {
      return "ready" === e.status && null != e.referenceImageId
    }
    function Z(e) {
      return "ready" === e.status
    }
    function Q(e) {
      return "ready" !== e.status
    }
    function X(e) {
      return e.type.startsWith("image/")
    }
    function ee(e) {
      return "error" === e.status
    }
    function et(e) {
      return "uploading" === e.status
    }
    function en(e) {
      return "ready" === e.status && !(0, p.nH)(e)
    }
    function ea() {
      return new Map()
    }
  },
  Lfan(e, t, n) {
    var a = n("Biv6"),
      r = n("dbK8"),
      i = n("aFoA"),
      l = n("nlNF"),
      o = n("tSEg"),
      s = n("V3rO")
    n("G5p6")
    var u = n("bAhY"),
      d = n("mz2o"),
      c = n("ALPk")
    let g = new Map(),
      f = { threshold: Number.EPSILON }
    function m(e, t, n, a, r) {
      let m, p
      if ("visible" !== document.visibilityState) return
      let h = (0, d.A)(e, r)
      if (null == h) return
      let v = e.get(l.x2)
      if (null == v) return
      let y = new AbortController(),
        b = (e = "cancelled") => {
          ;(m?.finish("timeout" === e ? "failure" : "aborted", e), y.abort())
        },
        _ = a(y.signal)
      if (null == _) return
      let x = "string" == typeof _ ? _ : void 0,
        w = () => {
          null == x ||
            null == p ||
            y.signal.aborted ||
            (h.visible(x, I.threadKind, p - n), m ? m.mark("own_message_visible", p) : b())
        },
        I = {
          threadKind: r,
          threadId: t,
          startLocalThread(e, a) {
            "first" !== x || null != t || m || (m = (0, c.PI)(e, I, n, h.send, a, () => y.abort()))
          },
          observe: (e) =>
            (function (e, t, n) {
              let a, r
              if (null == e || t.aborted) return
              let i = !0,
                l = new IntersectionObserver((s) => {
                  a?.()
                  let d = s.at(-1)
                  if (i && !t.aborted && "visible" === document.visibilityState) {
                    if (
                      null == d ||
                      !d.isIntersecting ||
                      d.intersectionRect.width <= 0 ||
                      d.intersectionRect.height <= 0 ||
                      !e.isConnected
                    ) {
                      r = void 0
                      return
                    }
                    if (null != r) {
                      ;(o(), n(r))
                      return
                    }
                    a = (0, u.n)(window, () => {
                      i && !t.aborted && ((r = d.time), l.disconnect(), l.observe(e))
                    })
                  }
                }, f)
              l.observe(e)
              let o = () => {
                ;((i = !1), l.disconnect(), a?.(), t.removeEventListener("abort", o))
              }
              return (t.addEventListener("abort", o, { once: !0 }), o)
            })(e, y.signal, (e) => {
              ;(null == p && (p = e), w())
            }),
        }
      "string" != typeof _ &&
        _.then(
          (e) => {
            null == (x = e) ? b() : w()
          },
          () => b(),
        )
      let k = window.setTimeout(() => b("timeout"), 12e4),
        S = !1,
        M = e.watch(({ get: e }) => {
          let t = e(l.x2)
          if (S || t?.pathname !== v.pathname || t.search !== v.search) {
            if (((S = !0), null != t && null != I.threadId)) {
              let n = (0, o.VJ)({ ...t, routeTemplate: t.pathname })
              if ("cloud_tpp" === r) {
                if ("chatgpt-thread" === n.routeKind && (0, i.kc)(e, n.conversationId) === (0, i.kc)(e, I.threadId))
                  return
              } else if ("client-local-thread" === n.routeKind && n.clientThreadId === I.threadId) return
              else if (
                "local-thread" === n.routeKind &&
                (n.conversationId === I.threadId || e(s.oB, n.conversationId) === I.threadId)
              )
                return
            }
            b("navigation_away")
          }
        })
      return (
        document.addEventListener("visibilitychange", () => b("backgrounded"), { signal: y.signal }),
        window.addEventListener("pagehide", () => b("pagehide"), { signal: y.signal }),
        y.signal.addEventListener(
          "abort",
          () => {
            ;(window.clearTimeout(k), M(), null != I.messageId && g.get(I.messageId) === I && g.delete(I.messageId))
          },
          { once: !0 },
        ),
        {
          bind(e, n) {
            if (!y.signal.aborted && null == I.messageId) {
              if (g.has(e)) return void b()
              ;(g.set(e, I), (I.messageId = e), (I.threadId = n ?? t))
            }
          },
          cancel: b,
        }
      )
    }
    n.d(
      t,
      {},
      {
        F_: function (e, t, n) {
          let a = null == t ? void 0 : g.get(t)
          if (
            a?.threadKind === "cloud_tpp" &&
            null != a.threadId &&
            (0, i.kc)(e.get, n) === (0, i.kc)(e.get, a.threadId)
          )
            return a.observe
        },
        IW: function (e, t, n) {
          return m(e, t, n, () => {
            let n = null == t ? 0 : e.get(a.VT, t)
            if (null != n) return 0 === n ? "first" : "follow-up"
          })
        },
        Kk: function (e) {
          let t = !1
          return {
            retain() {
              t = !0
            },
            [Symbol.dispose]() {
              t || e.cancel()
            },
          }
        },
        LZ: function (e, t, n) {
          let a = null == t ? void 0 : g.get(t)
          if (
            a?.threadId != null &&
            "cloud_tpp" !== a.threadKind &&
            (n === a.threadId || e.get(s.oB, n) === a.threadId)
          )
            return a.observe
        },
        RS: function (e, t) {
          let n = g.get(e)
          null != n && null == n.threadId && (n.threadId = t)
        },
        T: function (e, t) {
          let n = g.get(e)
          null != n &&
            "cloud_tpp" !== n.threadKind &&
            ((0, r.C)(t) ? (n.threadKind = "cloud_asb") : (n.threadKind = "local" === t ? "local" : "remote"))
        },
        fQ: function (e, t, n, a) {
          return m(e, t, n, a, "cloud_tpp")
        },
        uG: function (e, t) {
          g.get(e)?.startLocalThread(e, t)
        },
      },
    )
  },
  Js4A(e, t, n) {
    var a = n("fo2r"),
      r = n("gBBO"),
      i = n("u4MG"),
      l = n("GaA7"),
      o = n("OWtl")
    let s = (0, a.bD)(o.u, (e) => 0)
    n.d(
      t,
      {},
      {
        Z: s,
        o: function (e, t, n) {
          let a = e?.chatGptBackingCreation
          return (
            "allowed" === n &&
            l.appServices?.projectChatGptProvisioning != null &&
            null != t &&
            null != e &&
            !(0, i.w7)(e.id) &&
            null == e.chatGptBacking &&
            null == e.retiredChatGptBacking &&
            !e.chatGptBackingRecoveryPending &&
            (null == a || (0, r.s)(a, t))
          )
        },
      },
    )
  },
  LulU(e, t, n) {
    var a = n("meUz"),
      r = n("iqEK"),
      i = n("Kwur"),
      l = n("aOfz"),
      o = n("WFY2"),
      s = n("kK7d"),
      u = n("VDGE")
    function d(e, t, n = "image/png") {
      let a = /^data:([^,#]*),([^#]+)/i.exec(e)
      if (!a) throw Error("Malformed data URL")
      let [, r, i] = a,
        o = r.split(";", 1)[0] || n,
        s = /; *base64$/i.test(r.trimEnd())
      return { file: new File([(0, l.u)(i, s)], c(t), { type: o }) }
    }
    function c(e) {
      return e.trim() || "image.png"
    }
    async function g(e) {
      return new Promise((t, n) => {
        let a = new Image()
        ;((a.onload = () => {
          t({ width: a.naturalWidth, height: a.naturalHeight })
        }),
          (a.onerror = () => {
            n(Error("Failed to load image"))
          }),
          (a.src = e))
      })
    }
    function f(e) {
      let t = e instanceof u.fk ? (e.responseStatus ?? void 0) : void 0
      return (e instanceof u.fk && "network" === e.errorKind) || e instanceof TypeError
        ? { errorType: "network" }
        : { errorType: null == t ? "unknown" : "http", httpStatusCode: t }
    }
    async function m(e, t, n, a) {
      if (null == t) return n()
      let r = performance.now()
      t({ step: e, status: "started", durationMs: 0, fileId: a })
      try {
        let i = await n()
        return (t({ step: e, status: "succeeded", durationMs: performance.now() - r, fileId: a }), i)
      } catch (n) {
        throw (t({ step: e, status: "failed", durationMs: performance.now() - r, fileId: a, ...f(n) }), n)
      }
    }
    n.d(
      t,
      {},
      {
        Kt: g,
        QT: async function (e, t, n, l) {
          let f,
            p = c(t)
          f =
            null == l
              ? d(e, t).file
              : l.name === p && "" !== l.type
                ? l
                : new File([l], p, { type: l.type || "application/octet-stream" })
          let { width: h, height: v } = await g(e),
            { file_id: y, upload_url: b } = await m("create-file-entry", n, () =>
              (async function (e, t) {
                let { file_id: n, upload_url: a } = await s.CodexRequest.safePost("/files", {
                  requestBody: {
                    file_name: e,
                    file_size: t,
                    use_case: "codex",
                    timezone_offset_min: new Date().getTimezoneOffset(),
                    reset_rate_limits: !1,
                  },
                })
                return { file_id: n, upload_url: a }
              })(f.name, f.size),
            ),
            _ = new URL(b, window.location.origin).pathname.endsWith("/estuary/upload_content_bytes"),
            x = _
              ? b
              : (function (e) {
                  if (!e.toLowerCase().includes("estuary")) return e
                  let t = (function (e) {
                    try {
                      return new URL(e, window.location.origin).searchParams.get("upload_url") ?? null
                    } catch {
                      return null
                    }
                  })(e)
                  if (!t) throw Error("Combined upload URL missing embedded Azure upload_url")
                  return t
                })(b)
          return (
            await m(
              "blob-upload",
              n,
              () =>
                _
                  ? (async function (e, t) {
                      let n = new FormData()
                      ;(n.append("file", t, t.name),
                        await u._n
                          .getInstance()
                          .upload("POST", (0, i.CP)(e) ?? e, { body: n, headers: { ...(0, i.Zj)(), [a.n1Q]: "1" } }))
                    })(x, f)
                  : (async function (e, t) {
                      try {
                        await u._n
                          .getInstance()
                          .upload("PUT", e, {
                            body: t,
                            headers: {
                              "Content-Type": t.type || "application/octet-stream",
                              "x-ms-blob-type": "BlockBlob",
                              "x-ms-version": "2020-04-08",
                              ...(t.type ? { "x-ms-blob-content-type": t.type } : {}),
                            },
                          })
                      } catch (t) {
                        let e = t?.status
                        if ("number" == typeof e && e >= 200 && e < 300) return
                        throw t
                      }
                    })(x, f),
              y,
            ),
            await (async function (e, t, n) {
              try {
                await m(
                  "mark-uploaded",
                  t,
                  () =>
                    s.CodexRequest.safePost("/files/{file_id}/uploaded", {
                      parameters: { path: { file_id: e } },
                      requestBody: {},
                    }),
                  e,
                )
              } catch (t) {
                if (n) throw t
                o.v.error("Finalize upload failed for file", { safe: { fileId: e }, sensitive: { error: t } })
              }
            })(y, n, _),
            { type: "image_asset_pointer", asset_pointer: (0, r.MS)(y), width: h, height: v, size_bytes: f.size }
          )
        },
        bX: d,
        kx: f,
      },
    )
  },
  lrLr(e, t, n) {
    n.d(
      t,
      {},
      {
        B: function (e) {
          let t = e.documentElement.dataset.reducedMotion
          return null != t
            ? "true" === t
            : (e.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches ?? !1)
        },
      },
    )
  },
  d2r5(e, t, n) {
    var a = n("niyd"),
      r = n("AApV")
    n.d(
      t,
      {},
      {
        m: function (e) {
          let t,
            n = (0, a.c)(2),
            i = (0, r.useRef)(e)
          return (
            n[0] !== e
              ? ((t = () => {
                  i.current = e
                }),
                (n[0] = e),
                (n[1] = t))
              : (t = n[1]),
            (0, r.useLayoutEffect)(t),
            i
          )
        },
      },
    )
  },
  Elta(e, t, n) {
    var a = n("fo2r"),
      r = n("Kktf"),
      i = n("Qu4l"),
      l = n("OWtl"),
      o = n("bgok")
    let s = (0, a.SZ)(
        l.u,
        () => null,
        ({ scope: e, set: t }) => (0, o.MH)(e).subscribe((e) => e.conversationId, t, { fireImmediately: !0 }),
      ),
      u = (0, a.i1)(l.u, (e, { get: t }) => {
        let n = t(i.H),
          a = null != e
        if (!n || !a) return !1
        let l = t(s)
        if (null == l) return !1
        if (l !== e) {
          let n = t(r.jS, l)
          if (null == n || n !== t(r.jS, e)) return !1
        }
        return !0
      })
    n.d(t, {}, { C: u })
  },
  eW0T(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl"),
      i = n("v2mk")
    let l = (0, a.vP)(r.u, () => []),
      o = (0, a.vP)(r.u, () => []),
      s = (0, a.vP)(r.u, 0),
      u = (0, a.T1)(r.u, (e, { scope: t }) => {
        let n = [],
          r = null,
          u = null
        function f() {
          ;((n = []), null != r && (clearTimeout(r), (r = null)))
        }
        function m(e) {
          let n = t.get(l),
            a = (function (e, t) {
              var n, a
              let r,
                l = e.findIndex((e) => e.spawnId === t.spawn_id),
                o = l >= 0 ? e[l] : void 0
              if ((0, i.E)(t.state, "cancel", "end")) return o ? e.filter((e) => e.spawnId !== t.spawn_id) : e
              let s = {
                spawnId: t.spawn_id,
                content:
                  ((n = o),
                  (r = (a = t).text ?? c(n ?? null)),
                  a.metadata?.type === "memory_saved"
                    ? {
                        type: "memory-saved",
                        text: r,
                        memoryCallMessageId: a.metadata.memory_call_message_id,
                        memoryResultMessageId: a.metadata.memory_result_message_id,
                      }
                    : null != a.progress
                      ? {
                          type: "cot-v5-progress",
                          fallbackText: r,
                          progress: { id: a.progress.id, texts: a.progress.texts, toolIcons: a.progress.tool_icons },
                        }
                      : void 0 === a.progress && n?.content.type === "cot-v5-progress"
                        ? { ...n.content, fallbackText: r }
                        : { type: "legacy-text", text: r }),
              }
              return l < 0 ? [...e, s] : e.map((e, t) => (t === l ? s : e))
            })(n, e),
            r = d(n),
            o = d(a)
          ;((r?.spawnId !== o?.spawnId || r?.content.type !== o?.content.type || c(r) !== c(o) || g(r) !== g(o)) &&
            (u = o ? Date.now() : null),
            t.set(l, a))
        }
        function p() {
          let e = n
          for (let t of (f(), e)) m(t)
        }
        return {
          apply(e, l) {
            ;(0, a.Y)(t, () => {
              if (
                (t.set(o, (t) =>
                  (0, i.E)(e.state, "cancel", "end")
                    ? t.filter((t) => t !== e.spawn_id)
                    : t.includes(e.spawn_id)
                      ? t
                      : [...t, e.spawn_id],
                ),
                "start" === e.state && t.set(s, (e) => e + 1),
                (0, i.E)(e.state, "update", "cancel"))
              ) {
                ;(p(), m(e))
                return
              }
              if (null != r) return void n.push(e)
              let d = null == u ? 0 : l - (Date.now() - u)
              d <= 0
                ? m(e)
                : (n.push(e),
                  (r = setTimeout(() => {
                    ;(0, a.Y)(t, p)
                  }, d)))
            })
          },
          clear() {
            ;(f(),
              (u = null),
              (0, a.Y)(t, () => {
                ;(t.set(l, (e) => (0 === e.length ? e : [])), t.set(o, (e) => (0 === e.length ? e : [])))
              }))
          },
        }
      })
    function d(e) {
      for (let t = e.length - 1; t >= 0; t -= 1) {
        let n = e[t]
        if (n && ("cot-v5-progress" === n.content.type ? n.content.progress.texts.length > 0 : null != n.content.text))
          return n
      }
      return null
    }
    function c(e) {
      return null == e ? null : "cot-v5-progress" === e.content.type ? e.content.fallbackText : e.content.text
    }
    function g(e) {
      return e?.content.type === "cot-v5-progress" ? e.content.progress.id : null
    }
    n.d(
      t,
      {},
      {
        Dh: function (e) {
          e.get(u, void 0).clear()
        },
        HK: o,
        OO: l,
        gE: s,
        yO: d,
        yg: function (e, t, n = 3e3) {
          e.get(u, void 0).apply(t, n)
        },
      },
    )
  },
}
//# sourceMappingURL=844484.84eb64d01d.js.map
