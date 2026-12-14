export const __rspack_esm_ids = [178936]
export const __webpack_modules__ = {
  A5cT(e, t, n) {
    var r = n("YG86"),
      i = n("f6KK")
    function o(e, t, n, o, a) {
      let l = (function (e, t, n) {
        let r = e.resolve(t)
        if (r.parent.inlineContent) return t
        let o = i.LN.findFrom(r, n, !0)
        return o ? (n < 0 ? o.to : o.from) : null
      })(e, o, a)
      if (null == l) throw Error("Unable to place selection marker.")
      let u = new r.Ji(r.FK.from(e.type.schema.text(n)), 0, 0),
        d = e.replace(l, l, u),
        s = t.serialize(d).indexOf(n)
      if (-1 === s) throw Error("Failed to locate selection marker in markdown.")
      return s
    }
    n.d(
      t,
      {},
      {
        KU: function ({ view: e, pmu: t, range: n }) {
          let r,
            i,
            { state: a } = e,
            l = a.doc,
            u =
              ((r = null),
              (i = null),
              (l.forEach((e, t) => {
                let o = t + e.nodeSize
                n.from <= o - 1 && n.to >= t + 1 && ((r ??= t), (i = o))
              }),
              null == r || null == i)
                ? { from: 0, to: l.content.size }
                : { from: r, to: i }),
            d = { from: Math.max(0, n.from - u.from), to: Math.max(0, n.to - u.from) },
            s = (function (e, t) {
              let n = e.slice(t.from, t.to),
                r = e.type.create(null, n.content)
              if (!r) throw Error("Failed to build document segment for magic edit selection.")
              return r
            })(l, u),
            c = s.content.size,
            f = t.serialize(s),
            m = d.from <= 0,
            g = d.to >= c,
            v = m ? 0 : o(s, t, "\u27E6MAGICSTART\u27E7", d.from, 1),
            h = g ? f.length : o(s, t, "\u27E6MAGICEND\u27E7", d.to, -1)
          if (v > h) throw Error("Failed to locate selection markers in markdown.")
          return { fullMarkdown: f, startIndex: v, endIndex: h, blockRange: u }
        },
        SY: function (e, t) {
          let n = (e.dom.ownerDocument ?? document).createRange(),
            r = e.domAtPos(t.from),
            i = e.domAtPos(t.to)
          return (n.setStart(r.node, r.offset), n.setEnd(i.node, i.offset), n)
        },
        z1: o,
      },
    )
  },
  J0q6(e, t, n) {
    var r = n("aVTP"),
      i = n("gEwc"),
      o = n("OWqD"),
      a = n("JV89")
    let l = (0, o.l)().use(i.A).freeze()
    n.d(
      t,
      {},
      {
        $0: function (e) {
          return e.replace(/\.md$/i, "")
        },
        EU: function (e) {
          let t,
            n = l.parse(e)
          return (
            (0, a.YR)(n, "heading", (e) => {
              if (e.depth > 3) return
              let n = (0, r.d)(e).trim()
              if ("" !== n) return ((t = n), !1)
            }),
            t
          )
        },
      },
    )
  },
  dlWg(e, t, n) {
    n.d(t, { CodexWritingBlockDirectiveRenderer: () => z })
    var r = n("alUj"),
      i = n("niyd"),
      o = n("BhZP"),
      a = n("Jaao"),
      l = n("yqKZ"),
      u = n("fo2r"),
      d = n("RF9q"),
      s = n("AApV"),
      c = n("VsZQ"),
      f = n("Uokk"),
      m = n("E8Sp"),
      g = n("SGsN"),
      v = n("geXJ"),
      h = n("pqpL"),
      p = n("OWtl"),
      S = n("tSEg"),
      b = n("hZax"),
      w = n("gWlg"),
      x = n("NSb9"),
      y = n("vNK1"),
      I = n("XN02"),
      M = n("hnOq"),
      P = n("GO1D"),
      _ = n("IQg5"),
      E = n("moQb"),
      j = n("yi0u"),
      k = n("J0q6"),
      T = n("ASxG"),
      D = n("SPnB"),
      A = n("NRR1"),
      R = n("rpnz"),
      C = n("izli")
    let U = T.Ikc({
        accountId: T.YjP().min(1),
        userId: T.YjP().min(1),
        requestUserId: T.YjP().min(1),
        pageId: T.YjP().min(1),
      }),
      B = (0, u.un)(
        p.u,
        ({ get: e }) => e(C.i, !1) && null != e(A.DO) && null != e(D.chatGptAuthenticatedUserId$) && null != e(A.$M),
      ),
      V = (0, u.i1)(p.u, (e, { get: t }) => {
        let n = U.safeParse(t(w._U, e)?.codex_page)
        if (
          n.success &&
          n.data.accountId === t(A.DO) &&
          n.data.userId === t(D.chatGptAuthenticatedUserId$) &&
          n.data.requestUserId === t(A.$M)
        )
          return n.data.pageId
      }),
      O = (0, u.i1)(p.u, (e, { get: t }) => {
        let n = t(V, e)
        return null == n || (0, R.sD)(n) ? void 0 : n
      })
    var K = n("zTAs")
    function z(e) {
      let t,
        n,
        o = (0, i.c)(8),
        { attributes: a, name: l, rawText: u } = e,
        d = (0, s.useContext)(E.U),
        c = d?.isStreaming ?? !1
      return (
        o[0] !== d
          ? ((t = (e) => {
              if (null == d) return null
              let t = (0, P.He)(e)
              return "slides" === e.variant
                ? (0, r.jsx)($, { id: t, context: d, directive: e })
                : (0, r.jsx)(F, { id: t, context: d, directive: e })
            }),
            (o[0] = d),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== a || o[3] !== l || o[4] !== u || o[5] !== c || o[6] !== t
          ? ((n = (0, r.jsx)(_.WritingBlockDirectiveRenderer, {
              attributes: a,
              isStreaming: c,
              name: l,
              rawText: u,
              renderPersisted: t,
              testId: "codex-writing-block",
            })),
            (o[2] = a),
            (o[3] = l),
            (o[4] = u),
            (o[5] = c),
            (o[6] = t),
            (o[7] = n))
          : (n = o[7]),
        n
      )
    }
    function $(e) {
      let t,
        n,
        o,
        a = (0, i.c)(10),
        { id: l, context: u, directive: d } = e,
        s = (0, b.Zj)("423161634"),
        c = (0, b.Ou)("2470976080")
      a[0] !== c || a[1] !== s ? ((t = s || c.get("enabled", !1)), (a[0] = c), (a[1] = s), (a[2] = t)) : (t = a[2])
      let f = t
      return (
        a[3] !== d || a[4] !== f
          ? ((n = f ? d : { ...d, variant: "standard" }), (a[3] = d), (a[4] = f), (a[5] = n))
          : (n = a[5]),
        a[6] !== u || a[7] !== l || a[8] !== n
          ? ((o = (0, r.jsx)(F, { id: l, context: u, directive: n })), (a[6] = u), (a[7] = l), (a[8] = n), (a[9] = o))
          : (o = a[9]),
        o
      )
    }
    function F(e) {
      let t,
        b,
        _,
        E,
        T,
        R,
        C,
        U,
        z,
        $,
        F = (0, i.c)(58),
        { context: q, directive: G, id: H } = e,
        N = (0, u.gh)(p.u),
        Y = (0, u.gh)(S.GD),
        Z = (0, c.A)()
      F[0] !== q.conversationId || F[1] !== q.turnId || F[2] !== H
        ? ((t = (0, d.Vu)(q.conversationId, q.turnId, H)),
          (F[0] = q.conversationId),
          (F[1] = q.turnId),
          (F[2] = H),
          (F[3] = t))
        : (t = F[3])
      let J = t,
        L = (0, u.Ul)(B),
        W = (0, u._U)(O, J),
        [X, Q] = (0, s.useState)(!1),
        ee = (0, u._U)(w.av, J),
        et = (0, u._U)(w._U, J),
        en = (0, u._U)(w.oo, J),
        er = (0, u._U)(w.bi, J),
        ei = (0, u._U)(w.lb, J),
        eo = (0, u._U)(w.Ud, J),
        ea = (0, u._U)(w.Jt, J),
        el = (0, P.D4)((0, K.Yn)(G.metadata, q), et, G.emailAction)
      F[4] !== q || F[5] !== G.bodyContent || F[6] !== ee
        ? ((b = ee ?? (0, K.Io)(G.bodyContent, q)), (F[4] = q), (F[5] = G.bodyContent), (F[6] = ee), (F[7] = b))
        : (b = F[7])
      let eu = b,
        [ed, es] = (0, s.useState)(null),
        ec = ed?.source === eu ? ed.value : eu,
        ef = (0, P.IA)({ content: ec, metadata: el, preserveEmptySections: !q.isStreaming }),
        em = ef?.[0]?.content ?? ec
      F[8] !== J
        ? ((_ = (e) => {
            ;(0, w.Yd)(J, e)
          }),
          (F[8] = J),
          (F[9] = _))
        : (_ = F[9])
      let eg = (0, y.J)({
          isPersistenceReady: !0,
          isStreaming: q.isStreaming,
          metadata: el,
          onPersistSelection: _,
          storedActiveToneSectionId: en,
          toneSections: ef,
        }),
        ev = (0, M.F7)(eg.displayedToneSections, eg.activeToneSectionId),
        eh = {
          metadata: (0, M.Te)({ ...el, subject: et?.subject ?? ea ?? el?.subject ?? G.emailMetadata.subject }, ef),
          title: G.title,
        }
      null != ea &&
        et?.subject == null &&
        0 === (0, o.I$)(et).length &&
        (eh.metadata = { ...eh.metadata, ...(0, a.tx)(eh, { isOriginal: !0 }, ea) })
      let ep = (0, a.Wu)(eh, ev),
        eS = `${J}
${eg.activeToneSectionId ?? ""}`,
        [eb, ew] = (0, s.useState)({ key: eS, value: ep }),
        ex = null == eg.activeToneSectionId || ef?.some((e) => e.id === eg.activeToneSectionId) === !0
      ex && (eb.key !== eS || eb.value !== ep) && ew({ key: eS, value: ep })
      let ey = er ?? G.emailMetadata.bcc,
        eI = ei ?? G.emailMetadata.cc,
        eM = eo ?? G.emailMetadata.recipient,
        eP = q.isStreaming && !ex && eb.key === eS ? eb.value : ep
      F[10] !== ey || F[11] !== eI || F[12] !== eM || F[13] !== eP || F[14] !== el
        ? ((E = { bcc: ey, cc: eI, recipient: eM, subject: eP, writingBlockMetadata: el }),
          (F[10] = ey),
          (F[11] = eI),
          (F[12] = eM),
          (F[13] = eP),
          (F[14] = el),
          (F[15] = E))
        : (E = F[15])
      let e_ = E
      if (null != W) {
        let e
        return (
          F[16] !== W
            ? ((e = (0, r.jsx)(v.Z, { name: h.DE, attributes: { page_id: W } })), (F[16] = W), (F[17] = e))
            : (e = F[17]),
          e
        )
      }
      let eE = !q.isStreaming && !X
      ;(F[18] !== J
        ? ((T = () => {
            ;(0, w.bZ)(J)
          }),
          (F[18] = J),
          (F[19] = T))
        : (T = F[19]),
        F[20] !== J || F[21] !== es || F[22] !== eu || F[23] !== ef
          ? ((R = (e, t) => {
              let n = (0, M.is)({ nextContent: e, toneSectionId: t, toneSections: ef }),
                r = null != n.activeToneSectionId && null != n.toneSections ? (0, l.n5)(n.toneSections) : n.content
              ;(es({ source: eu, value: r }), (0, w.Jd)(J, r))
            }),
            (F[20] = J),
            (F[21] = es),
            (F[22] = eu),
            (F[23] = ef),
            (F[24] = R))
          : (R = F[24]),
        F[25] !== J
          ? ((C = (e, t) => {
              ;(0, w.$V)(J, e, t)
            }),
            (F[25] = J),
            (F[26] = C))
          : (C = F[26]))
      let ej = (e) => {
        ;(ev.isOriginal && (0, w.iH)(J, e), (0, w.nM)(J, (0, a.tx)(eh, ev, e)))
      }
      return (
        F[27] !== q.conversationId ||
        F[28] !== q.isStreaming ||
        F[29] !== G.title ||
        F[30] !== G.variant ||
        F[31] !== J ||
        F[32] !== e_ ||
        F[33] !== H ||
        F[34] !== Z ||
        F[35] !== X ||
        F[36] !== L ||
        F[37] !== Y ||
        F[38] !== N
          ? ((U = (e) =>
              (0, r.jsx)(I.p, {
                conversationId: q.conversationId,
                context: e,
                editorKey: J,
                emailMetadata: e_,
                enableAiTools: !q.isStreaming,
                isStreaming: q.isStreaming,
                librarySaveControls: L
                  ? {
                      saveToPage: !0,
                      isSaving: X,
                      onSave: q.isStreaming
                        ? void 0
                        : (e) => {
                            if (X || "" === e.trim()) return Promise.resolve(!1)
                            let t = N.get(m.gM)
                            Q(!0)
                            let r = () => (
                              N.get(g.Id).danger(
                                Z.formatMessage({
                                  id: "codex.writingBlock.page.saveFailed",
                                  defaultMessage: "Couldn\u2019t create Page. Try again",
                                }),
                                { errorAnalytics: { toastId: "codex.writingBlock.page.saveFailed" } },
                              ),
                              !1
                            )
                            return (async function (e, { editKey: t, content: r, title: i }) {
                              if (null != e.get(O, t)) return !0
                              let o = e.get(A.DO),
                                a = e.get(D.chatGptAuthenticatedUserId$),
                                l = e.get(A.$M)
                              if (!e.get(B) || null == o || null == a || null == l || "" === r.trim()) return !1
                              let u = (0, A.hI)(e, o, a, e.get(A.jv), l)
                              try {
                                let { startSpacePageCreation: d, retrySpacePageCreation: s } =
                                    await Promise.resolve().then(() => n("n8vi")),
                                  { spacePageCreation$: c } = await Promise.resolve().then(() => n("hlkZ"))
                                if ((u.signal.throwIfAborted(), !e.get(B))) return !1
                                if (null != e.get(O, t)) return !0
                                ;(0, w.bZ)(t)
                                let f = { accountId: o, userId: a, requestUserId: l },
                                  m = (n, r) => {
                                    u.signal.throwIfAborted()
                                    let i = e.get(V, t)
                                    return (
                                      i === r || (i === n && ((0, w.nM)(t, { codex_page: { ...f, pageId: r } }), !0))
                                    )
                                  },
                                  g = e.get(V, t),
                                  v = null == g ? void 0 : e.get(c, g),
                                  h = i ?? (0, k.EU)(r) ?? "",
                                  p = (0, j.CyG)(r).map((e) => ({ kind: "markdown", markdown: e }))
                                if (null != g && null != v) {
                                  let { getRetainedPageRealtimeSession: r } = await Promise.resolve().then(() =>
                                      n("Z2k1"),
                                    ),
                                    {
                                      readPageDocument: i,
                                      updatePageDocument: o,
                                      updatePageTitle: a,
                                    } = await Promise.resolve().then(() => n("EU2T"))
                                  if ((u.signal.throwIfAborted(), null != e.get(O, t))) return !0
                                  let l = r(e, g)
                                  if (null == l) throw Error("page_creation_unavailable")
                                  let d = i(l.document)
                                  if (
                                    (d.markdown !== p.map(({ markdown: e }) => e).join("\n\n") || d.title !== h) &&
                                    !l.mutateDocument((e) => {
                                      ;(o(e, p), a(e, h))
                                    })
                                  )
                                    throw Error("page_creation_unavailable")
                                  let c = await s(e, g)
                                  return m(g, c.metadata.page_id)
                                }
                                let S = d(e, {
                                  title: h,
                                  initialDocument: p,
                                  initializePage: async (e, t) => {
                                    if (
                                      (await e.flush({ scope: "current", signal: t }), e.getSnapshot().hasRejectedEdits)
                                    )
                                      throw Error("writing_block_page_save_failed")
                                  },
                                })
                                ;(0, w.nM)(t, { codex_page: { ...f, pageId: S.pageId } })
                                let b = await S.completion
                                return m(S.pageId, b.metadata.page_id)
                              } finally {
                                u.stop()
                              }
                            })(N, { editKey: J, content: e, title: G.title })
                              .then(async (e) => {
                                if (!e) return r()
                                let { openSpacePageSidePanelTab: i } = await Promise.resolve().then(() => n("uqg3")),
                                  o = N.get(O, J),
                                  a = N.get(m.gM)
                                return (null != o && a.pathname === t.pathname && a.search === t.search && i(Y, o), !0)
                              })
                              .catch(r)
                              .finally(() => Q(!1))
                          },
                    }
                  : void 0,
                onEmailMetadataChange: (e) => {
                  ;(0, w.nM)(J, e)
                },
                showMagicEditAction: !q.isStreaming,
                title: G.title,
                variant: G.variant,
                writingBlockId: H,
              })),
            (F[27] = q.conversationId),
            (F[28] = q.isStreaming),
            (F[29] = G.title),
            (F[30] = G.variant),
            (F[31] = J),
            (F[32] = e_),
            (F[33] = H),
            (F[34] = Z),
            (F[35] = X),
            (F[36] = L),
            (F[37] = Y),
            (F[38] = N),
            (F[39] = U))
          : (U = F[39]),
        F[40] !== G.title || F[41] !== G.variant
          ? ((z =
              G.title ??
              ("slides" === G.variant
                ? (0, r.jsx)(f.A, {
                    id: "codex.writingBlock.slides.header.title.fallback",
                    defaultMessage: "Presentation outline",
                  })
                : void 0)),
            (F[40] = G.title),
            (F[41] = G.variant),
            (F[42] = z))
          : (z = F[42]),
        F[43] !== G.variant ||
        F[44] !== em ||
        F[45] !== J ||
        F[46] !== e_ ||
        F[47] !== T ||
        F[48] !== R ||
        F[49] !== C ||
        F[50] !== ej ||
        F[51] !== U ||
        F[52] !== z ||
        F[53] !== eE ||
        F[54] !== eg.activeToneSectionId ||
        F[55] !== eg.displayedToneSections ||
        F[56] !== eg.selectToneSection
          ? (($ = (0, r.jsx)(x.i, {
              activeToneSectionId: eg.activeToneSectionId,
              content: em,
              editorKey: J,
              emailMetadata: e_,
              isEditable: eE,
              onBlur: T,
              onContentChange: R,
              onRecipientChange: C,
              onSubjectChange: ej,
              onToneSectionSelect: eg.selectToneSection,
              render: U,
              testId: "codex-writing-block",
              title: z,
              toneSections: eg.displayedToneSections,
              variant: G.variant,
            })),
            (F[43] = G.variant),
            (F[44] = em),
            (F[45] = J),
            (F[46] = e_),
            (F[47] = T),
            (F[48] = R),
            (F[49] = C),
            (F[50] = ej),
            (F[51] = U),
            (F[52] = z),
            (F[53] = eE),
            (F[54] = eg.activeToneSectionId),
            (F[55] = eg.displayedToneSections),
            (F[56] = eg.selectToneSection),
            (F[57] = $))
          : ($ = F[57]),
        $
      )
    }
  },
  izli(e, t, n) {
    var r = n("fo2r"),
      i = n("e1xH"),
      o = n("OWtl"),
      a = n("OMIV"),
      l = n("O666")
    let u = (0, r.i1)(
      o.u,
      (e, { get: t }) =>
        t(i.pagesEnabled$) &&
        t(i._s) &&
        (!e || t(l.H$, { layer: "1915661407", parameter: "enabled" })) &&
        (t(a.JW, "4117608041") || t(l.H$, { layer: "3737772469", parameter: "page_upgrade_enabled" })),
    )
    n.d(t, {}, { i: u })
  },
  vNK1(e, t, n) {
    var r = n("niyd"),
      i = n("BhZP"),
      o = n("AApV")
    function a(e, t, n, r) {
      return null == n ||
        (e?.index === t &&
          e.section.content === n.content &&
          e.section.id === n.id &&
          e.section.tone === n.tone &&
          e.shouldPersist === r)
        ? e
        : { index: t, section: n, shouldPersist: r, token: e?.token ?? Symbol() }
    }
    function l(e, t) {
      return e?.findIndex((e) => e.id === t) ?? -1
    }
    function u(e, t) {
      return t < 0 ? void 0 : e?.[t]
    }
    n.d(
      t,
      {},
      {
        J: function (e) {
          var t
          let n,
            d,
            s,
            c,
            f,
            m,
            g,
            v,
            h,
            p = (0, r.c)(38),
            {
              isPersistenceReady: S,
              isStreaming: b,
              metadata: w,
              onPersistSelection: x,
              storedActiveToneSectionId: y,
              toneSections: I,
            } = e
          p[0] !== w || p[1] !== y
            ? ((n = y ?? ("string" == typeof (t = w?.[i.e4]) ? t : void 0)), (p[0] = w), (p[1] = y), (p[2] = n))
            : (n = p[2])
          let M = n,
            [P, _] = (0, o.useState)()
          if (p[3] !== M || p[4] !== I) {
            let e = l(I, M)
            ;((d = u(I, e)), (p[3] = M), (p[4] = I), (p[5] = d))
          } else d = p[5]
          let E = d
          p[6] !== S || p[7] !== b || p[8] !== P || p[9] !== M || p[10] !== I
            ? ((s = (function (e, t, n, r, i) {
                let o = e,
                  d = l(t, e?.section.id),
                  s = u(t, d)
                if (e?.shouldPersist === !0)
                  if (e.section.id === n)
                    if (r) return a(e, d, s, !1)
                    else o = void 0
                  else {
                    if (r || null != s) return a(e, d, s, !0)
                    o = void 0
                  }
                if (r && e?.shouldPersist === !1 && null == s) return e
                let c = l(t, n),
                  f = u(t, c)
                if (r) return null != f ? a(o, c, f, !1) : o?.section.id === n ? o : void 0
                let m = t?.[0]
                if (i && null != n && null == f && null != m) return a(void 0, 0, m, !0)
              })(P, I, M, b, S)),
              (p[6] = S),
              (p[7] = b),
              (p[8] = P),
              (p[9] = M),
              (p[10] = I),
              (p[11] = s))
            : (s = p[11])
          let j = s
          if ((j !== P && _(j), p[12] !== j?.section.id || p[13] !== I)) {
            let e = l(I, j?.section.id)
            ;((c = u(I, e)), (p[12] = j?.section.id), (p[13] = I), (p[14] = c))
          } else c = p[14]
          let k = c,
            T = null != j && (b || j.shouldPersist || j.section.id === M) ? j : void 0,
            D = null == T ? void 0 : k,
            A = b && null != T && null == D ? T : void 0
          p[15] !== A || p[16] !== I
            ? ((f = (function (e, t) {
                if (null == t) return e
                let n = [...(e ?? [])]
                return (n.splice(Math.min(Math.max(t.index, 0), 2, n.length), 0, t.section), n.slice(0, 3))
              })(I, A)),
              (p[15] = A),
              (p[16] = I),
              (p[17] = f))
            : (f = p[17])
          let R = f,
            C = D?.id ?? A?.section.id ?? E?.id ?? R?.[0]?.id,
            U = (0, o.useRef)(void 0),
            B = (0, o.useEffectEvent)(x)
          ;(p[18] !== S || p[19] !== b || p[20] !== k || p[21] !== B || p[22] !== M || p[23] !== j
            ? ((m = () => {
                !b &&
                  S &&
                  j?.shouldPersist === !0 &&
                  j.section.id !== M &&
                  null != k &&
                  U.current !== j.token &&
                  ((U.current = j.token), B(j.section.id))
              }),
              (p[18] = S),
              (p[19] = b),
              (p[20] = k),
              (p[21] = B),
              (p[22] = M),
              (p[23] = j),
              (p[24] = m))
            : (m = p[24]),
            p[25] !== S || p[26] !== b || p[27] !== k || p[28] !== M || p[29] !== j
              ? ((g = [S, b, k, M, j]), (p[25] = S), (p[26] = b), (p[27] = k), (p[28] = M), (p[29] = j), (p[30] = g))
              : (g = p[30]),
            (0, o.useEffect)(m, g),
            p[31] !== C || p[32] !== R
              ? ((v = (e) => {
                  if (e === C) return
                  let t = l(R, e),
                    n = u(R, t)
                  null != n && _({ index: t, section: n, shouldPersist: !0, token: Symbol() })
                }),
                (p[31] = C),
                (p[32] = R),
                (p[33] = v))
              : (v = p[33]))
          let V = v
          return (
            p[34] !== C || p[35] !== R || p[36] !== V
              ? ((h = { activeToneSectionId: C, displayedToneSections: R, selectToneSection: V }),
                (p[34] = C),
                (p[35] = R),
                (p[36] = V),
                (p[37] = h))
              : (h = p[37]),
            h
          )
        },
      },
    )
  },
  hnOq(e, t, n) {
    var r = n("BhZP")
    n.d(
      t,
      {},
      {
        F7: function (e, t) {
          let n = e?.findIndex((e) => e.id === t) ?? -1,
            r = e?.[n]
          return n > 0 && null != r ? { id: r.id, index: n, isOriginal: !1 } : { isOriginal: !0 }
        },
        Te: function (e, t) {
          return null == t || (0, r.I$)(e).length > 0
            ? e
            : { ...e, [r.CY]: t.map((e) => ({ content: e.content, id: e.id, label: e.tone })) }
        },
        is: function ({ nextContent: e, toneSectionId: t, toneSections: n }) {
          if (null == n || 0 === n.length || null == t || !n.some((e) => e.id === t))
            return { activeToneSectionId: void 0, content: e, toneSections: n }
          let r = n.map((n) => (n.id === t ? { ...n, content: e } : n))
          return { activeToneSectionId: t, content: r[0]?.content ?? e, toneSections: r }
        },
      },
    )
  },
  GO1D(e, t, n) {
    var r = n("AtEl"),
      i = n("BhZP"),
      o = n("yqKZ"),
      a = n("RF9q"),
      l = n("c3f5")
    function u(e, t, n) {
      if (null == t && null == n) return e
      let i = { ...e, ...t }
      return (null != n && (i[r.HM] = n), i)
    }
    function d({ content: e, metadata: t, preserveEmptySections: n = !1 }) {
      if (t?.[i.uV] === !0) return (0, i.I$)(t).map((e) => ({ content: e.content, id: e.id, tone: e.label }))
      let r = (0, o.b_)({ content: e, metadata: t, preserveEmptySections: n }),
        a = (0, o.b_)({ content: "", metadata: t })
      return null == r || null == a
        ? r
        : r.map((e, t) => {
            let n = a[t]
            return null == n || n.tone !== e.tone || n.id === e.id ? e : { ...e, id: n.id }
          })
    }
    n.d(
      t,
      {},
      {
        D4: u,
        He: function (e) {
          return (0, a.oz)({ ...e, metadata: e.sourceMetadata })
        },
        IA: d,
        Is: function ({ attributes: e, isStreaming: t, rawText: n }) {
          let i = (n ?? "").replace(/^\r?\n/, "").replace(/\r?\n$/, ""),
            o = (0, l.B)(e, "variant"),
            s = (0, a.q4)((0, l.B)(e, "metadata")),
            c =
              "email" === o
                ? (0, r.xi)({
                    type: e.email_action,
                    provider: e.email_provider,
                    referenceMessageId: e.reference_message_id,
                  })
                : void 0,
            f = u(s, void 0, c),
            m = d({ content: i, metadata: f, preserveEmptySections: !t })
          return {
            bodyContent: i,
            content: m?.[0]?.content ?? i,
            emailAction: c,
            emailMetadata: {
              bcc: (0, l.B)(e, "bcc"),
              cc: (0, l.B)(e, "cc"),
              recipient: (0, l.B)(e, "recipient"),
              subject: (0, l.B)(e, "subject"),
            },
            id: (0, l.B)(e, "id"),
            metadata: f,
            sourceMetadata: s,
            title: (0, l.B)(e, "title"),
            toneSections: m,
            variant: o,
          }
        },
      },
    )
  },
  IQg5(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      o = n("zTAs"),
      a = n("NSb9"),
      l = n("GO1D")
    n.d(
      t,
      {},
      {
        WritingBlockDirectiveRenderer: function (e) {
          let t,
            n,
            u,
            d,
            s,
            c,
            f,
            m,
            g,
            v,
            h,
            p,
            S = (0, i.c)(29),
            {
              attributes: b,
              contentReferences: w,
              isStreaming: x,
              rawText: y,
              renderExtension: I,
              renderPersisted: M,
              testId: P,
            } = e
          if (S[0] !== b || S[1] !== w || S[2] !== x || S[3] !== y || S[4] !== I || S[5] !== M || S[6] !== P) {
            h = Symbol.for("react.early_return_sentinel")
            e: {
              n = (0, l.Is)({ attributes: b, isStreaming: x, rawText: y })
              let e = M?.(n)
              if (null != e) {
                h = (0, r.jsx)(r.Fragment, { children: e })
                break e
              }
              ;((t = a.i),
                (u = (0, o.Io)(n.content, { contentReferences: w, isStreaming: x })),
                (d = void 0),
                (s = n.emailMetadata),
                (c = !1),
                (f = I?.(n)),
                (m = P),
                (g = n.title),
                (v =
                  n.toneSections?.map((e) => ({
                    ...e,
                    content: (0, o.Io)(e.content, { contentReferences: w, isStreaming: x }),
                  })) ?? null))
            }
            ;((S[0] = b),
              (S[1] = w),
              (S[2] = x),
              (S[3] = y),
              (S[4] = I),
              (S[5] = M),
              (S[6] = P),
              (S[7] = t),
              (S[8] = n),
              (S[9] = u),
              (S[10] = d),
              (S[11] = s),
              (S[12] = c),
              (S[13] = f),
              (S[14] = m),
              (S[15] = g),
              (S[16] = v),
              (S[17] = h))
          } else
            ((t = S[7]),
              (n = S[8]),
              (u = S[9]),
              (d = S[10]),
              (s = S[11]),
              (c = S[12]),
              (f = S[13]),
              (m = S[14]),
              (g = S[15]),
              (v = S[16]),
              (h = S[17]))
          return h !== Symbol.for("react.early_return_sentinel")
            ? h
            : (S[18] !== t ||
              S[19] !== n.variant ||
              S[20] !== u ||
              S[21] !== d ||
              S[22] !== s ||
              S[23] !== c ||
              S[24] !== f ||
              S[25] !== m ||
              S[26] !== g ||
              S[27] !== v
                ? ((p = (0, r.jsx)(t, {
                    content: u,
                    editorKey: d,
                    emailMetadata: s,
                    isEditable: c,
                    render: f,
                    testId: m,
                    title: g,
                    toneSections: v,
                    variant: n.variant,
                  })),
                  (S[18] = t),
                  (S[19] = n.variant),
                  (S[20] = u),
                  (S[21] = d),
                  (S[22] = s),
                  (S[23] = c),
                  (S[24] = f),
                  (S[25] = m),
                  (S[26] = g),
                  (S[27] = v),
                  (S[28] = p))
                : (p = S[28]),
              p)
        },
      },
    )
  },
  SQC0(e, t, n) {
    let r = (0, n("xvF4").a)({
      name: "clock-arrow-rotate-counterclockwise-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.043335, y: 2.042969, width: 15.913086, height: 15.913086 },
        visualBounds: { x: 2.043335, y: 2.042969, width: 15.913086, height: 15.913086 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.043335, y: 2.042969, width: 15.913086, height: 15.913086 },
        center: { x: 9.999878, y: 9.999512 },
        insets: { top: 2.042969, right: 2.043579, bottom: 2.043945, left: 2.043335 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.999878, y: 9.999512 },
          foreground: { x: 9.999878, y: 9.999512 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 2.04688c4.39063 0 7.95313 3.5625 7.95313 7.95312 0 4.39063-3.5625 7.95313-7.95313 7.95313-3.78125 0-6.95312-2.64063-7.76562-6.1875-0.07813-0.35938 0.15625-0.71875 0.5-0.79688 0.35937-0.07812 0.71875 0.14063 0.79687 0.5 0.67188 2.95313 3.3125 5.15625 6.46875 5.15625 3.65625 0 6.625-2.96875 6.625-6.625 0-3.65625-2.96875-6.625-6.625-6.625-2.54687 0-4.75 1.42188-5.85937 3.53125h1.8125c0.35937 0 0.65625 0.29688 0.65625 0.65625 0 0.375-0.29688 0.67188-0.65625 0.67188h-3.25c-0.35938 0-0.65625-0.29688-0.65625-0.67188v-3.64062c0-0.35938 0.29687-0.65625 0.65625-0.65625 0.375 0 0.67187 0.29687 0.67187 0.65625v1.67187c1.42188-2.14062 3.85938-3.54687 6.625-3.54687z" fill="currentColor"/> <path d="M10 5.28125c0.375 0 0.67188 0.29688 0.67188 0.67188v4.04687c0 0.17188-0.07813 0.34375-0.20313 0.46875l-2.01562 2.03125c-0.26563 0.25-0.6875 0.25-0.95313 0-0.25-0.26562-0.25-0.6875 0-0.9375l1.82813-1.84375v-3.76562c0-0.375 0.3125-0.67188 0.67187-0.67188z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { t: r })
  },
  duD4(e, t, n) {
    function r(e, [t, n]) {
      return Math.min(n, Math.max(t, e))
    }
    ;((0, Object.defineProperty)(r, "name", { value: "clamp", configurable: !0 }), n.d(t, {}, { q: r }))
  },
  Snxv(e, t, n) {
    n.d(t, { Q6: () => B, bL: () => j, zi: () => F, CC: () => C })
    var r = n("AApV"),
      i = n("duD4"),
      o = n("kUVq"),
      a = n("JIN0"),
      l = n("MX4S"),
      u = n("qAKv"),
      d = n("oo8q")
    function s(e) {
      let t = r.useRef({ value: e, previous: e })
      return r.useMemo(
        () => (
          t.current.value !== e && ((t.current.previous = t.current.value), (t.current.value = e)),
          t.current.previous
        ),
        [e],
      )
    }
    ;(0, Object.defineProperty)(s, "name", { value: "usePrevious", configurable: !0 })
    var c = n("CrIL"),
      f = n("JEaY"),
      m = n("amC3"),
      g = n("alUj"),
      v = Object.defineProperty,
      h = (e, t) => v(e, "name", { value: t, configurable: !0 }),
      p = ["PageUp", "PageDown"],
      S = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
      b = {
        "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
        "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"],
      },
      w = "Slider",
      [x, y, I] = (0, m.N)(w),
      [M, P] = (0, l.A)(w, [I]),
      [_, E] = M(w),
      j = r.forwardRef(
        h(function (e, t) {
          let {
              name: n,
              min: l = 0,
              max: d = 100,
              step: s = 1,
              orientation: c = "horizontal",
              disabled: f = !1,
              minStepsBetweenThumbs: m = 0,
              defaultValue: v = [l],
              value: b,
              onValueChange: w = h(() => {}, "onValueChange"),
              onValueCommit: y = h(() => {}, "onValueCommit"),
              inverted: I = !1,
              form: M,
              ...P
            } = e,
            E = r.useRef(new Set()),
            j = r.useRef(0),
            k = r.useRef(!1),
            T = "horizontal" === c,
            [R, C] = r.useState(null),
            U = (0, a.s)(t, C),
            [B = [], V] = (0, u.i)({
              prop: b,
              defaultProp: v,
              onChange: h((e) => {
                let t = [...E.current]
                ;(t[j.current]?.focus({ preventScroll: !0, focusVisible: k.current }), (k.current = !1), w(e))
              }, "onChange"),
            }),
            O = r.useRef(B),
            K = r.useRef(B)
          function z(e) {
            let t = Y(B, e)
            q(e, t)
          }
          function $(e) {
            q(e, j.current)
          }
          function F() {
            String(B) !== String(O.current) && y(B)
          }
          function q(e, t, { commit: n } = { commit: !1 }) {
            let r = X(s),
              o = Q(Math.round((e - l) / s) * s + l, r),
              a = (0, i.q)(o, [l, d])
            V((e = []) => {
              let r = G(e, a, t)
              if (!L(r, m * s)) return e
              {
                j.current = r.indexOf(a)
                let t = String(r) !== String(e)
                return (t && n && y(r), t ? r : e)
              }
            })
          }
          return (
            r.useEffect(() => {
              let e = M ? R?.ownerDocument.getElementById(M) : R?.closest("form")
              if (e instanceof HTMLFormElement) {
                let t = h(() => V(K.current), "reset")
                return (e.addEventListener("reset", t), () => e.removeEventListener("reset", t))
              }
            }, [R, M, V]),
            h(z, "handleSlideStart"),
            h($, "handleSlideMove"),
            h(F, "handleSlideEnd"),
            h(q, "updateValues"),
            (0, g.jsx)(_, {
              scope: e.__scopeSlider,
              name: n,
              disabled: f,
              min: l,
              max: d,
              valueIndexToChangeRef: j,
              thumbs: E.current,
              values: B,
              orientation: c,
              form: M,
              children: (0, g.jsx)(x.Provider, {
                scope: e.__scopeSlider,
                children: (0, g.jsx)(x.Slot, {
                  scope: e.__scopeSlider,
                  children: (0, g.jsx)(T ? D : A, {
                    "aria-disabled": f,
                    "data-disabled": f ? "" : void 0,
                    ...P,
                    ref: U,
                    onPointerDown: (0, o.mK)(P.onPointerDown, () => {
                      f || ((O.current = B), (k.current = !1))
                    }),
                    min: l,
                    max: d,
                    inverted: I,
                    onSlideStart: f ? void 0 : z,
                    onSlideMove: f ? void 0 : $,
                    onSlideEnd: f ? void 0 : F,
                    onHomeKeyDown: () => {
                      f || ((k.current = !0), q(l, 0, { commit: !0 }))
                    },
                    onEndKeyDown: () => {
                      f || ((k.current = !0), q(d, B.length - 1, { commit: !0 }))
                    },
                    onStepKeyDown: ({ event: e, direction: t }) => {
                      if (!f) {
                        k.current = !0
                        let n = p.includes(e.key) || (e.shiftKey && S.includes(e.key)),
                          r = j.current
                        q(ee(B[r], { min: l, step: s, direction: t, multiplier: n ? 10 : 1 }), r, { commit: !0 })
                      }
                    },
                  }),
                }),
              }),
            })
          )
        }, "Slider"),
      ),
      [k, T] = M(w, { startEdge: "left", endEdge: "right", size: "width", direction: 1 }),
      D = r.forwardRef(
        h(function (e, t) {
          let {
              min: n,
              max: i,
              dir: o,
              inverted: l,
              onSlideStart: u,
              onSlideMove: s,
              onSlideEnd: c,
              onStepKeyDown: f,
              ...m
            } = e,
            [v, p] = r.useState(null),
            S = (0, a.s)(t, p),
            w = r.useRef(void 0),
            x = (0, d.useDirection)(o),
            y = "ltr" === x,
            I = (y && !l) || (!y && l)
          function M(e) {
            let t = w.current || v.getBoundingClientRect(),
              r = W([0, t.width], I ? [n, i] : [i, n])
            return ((w.current = t), r(e - t.left))
          }
          return (
            h(M, "getValueFromPointer"),
            (0, g.jsx)(k, {
              scope: e.__scopeSlider,
              startEdge: I ? "left" : "right",
              endEdge: I ? "right" : "left",
              direction: I ? 1 : -1,
              size: "width",
              children: (0, g.jsx)(R, {
                dir: x,
                "data-orientation": "horizontal",
                ...m,
                ref: S,
                style: { ...m.style, "--radix-slider-thumb-transform": "translateX(-50%)" },
                onSlideStart: (e) => {
                  let t = M(e.clientX)
                  u?.(t)
                },
                onSlideMove: (e) => {
                  let t = M(e.clientX)
                  s?.(t)
                },
                onSlideEnd: () => {
                  ;((w.current = void 0), c?.())
                },
                onStepKeyDown: (e) => {
                  let t = b[I ? "from-left" : "from-right"].includes(e.key)
                  f?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderHorizontal"),
      ),
      A = r.forwardRef(
        h(function (e, t) {
          let {
              min: n,
              max: i,
              inverted: o,
              onSlideStart: l,
              onSlideMove: u,
              onSlideEnd: d,
              onStepKeyDown: s,
              ...c
            } = e,
            f = r.useRef(null),
            m = (0, a.s)(t, f),
            v = r.useRef(void 0),
            p = !o
          function S(e) {
            let t = v.current || f.current.getBoundingClientRect(),
              r = W([0, t.height], p ? [i, n] : [n, i])
            return ((v.current = t), r(e - t.top))
          }
          return (
            h(S, "getValueFromPointer"),
            (0, g.jsx)(k, {
              scope: e.__scopeSlider,
              startEdge: p ? "bottom" : "top",
              endEdge: p ? "top" : "bottom",
              size: "height",
              direction: p ? 1 : -1,
              children: (0, g.jsx)(R, {
                "data-orientation": "vertical",
                ...c,
                ref: m,
                style: { ...c.style, "--radix-slider-thumb-transform": "translateY(50%)" },
                onSlideStart: (e) => {
                  let t = S(e.clientY)
                  l?.(t)
                },
                onSlideMove: (e) => {
                  let t = S(e.clientY)
                  u?.(t)
                },
                onSlideEnd: () => {
                  ;((v.current = void 0), d?.())
                },
                onStepKeyDown: (e) => {
                  let t = b[p ? "from-bottom" : "from-top"].includes(e.key)
                  s?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderVertical"),
      ),
      R = r.forwardRef(
        h(function (e, t) {
          let {
              __scopeSlider: n,
              onSlideStart: r,
              onSlideMove: i,
              onSlideEnd: a,
              onHomeKeyDown: l,
              onEndKeyDown: u,
              onStepKeyDown: d,
              ...s
            } = e,
            c = E(w, n)
          return (0, g.jsx)(f.sG.span, {
            ...s,
            ref: t,
            onKeyDown: (0, o.mK)(e.onKeyDown, (e) => {
              "Home" === e.key
                ? (l(e), e.preventDefault())
                : "End" === e.key
                  ? (u(e), e.preventDefault())
                  : p.concat(S).includes(e.key) && (d(e), e.preventDefault())
            }),
            onPointerDown: (0, o.mK)(e.onPointerDown, (e) => {
              let t = e.target
              ;(t.setPointerCapture(e.pointerId),
                e.preventDefault(),
                c.thumbs.has(t) ? t.focus({ preventScroll: !0, focusVisible: !1 }) : r(e))
            }),
            onPointerMove: (0, o.mK)(e.onPointerMove, (e) => {
              e.target.hasPointerCapture(e.pointerId) && i(e)
            }),
            onPointerUp: (0, o.mK)(e.onPointerUp, (e) => {
              let t = e.target
              t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId), a(e))
            }),
          })
        }, "SliderImpl"),
      ),
      C = r.forwardRef(
        h(function (e, t) {
          let { __scopeSlider: n, ...r } = e,
            i = E("SliderTrack", n)
          return (0, g.jsx)(f.sG.span, {
            "data-disabled": i.disabled ? "" : void 0,
            "data-orientation": i.orientation,
            ...r,
            ref: t,
          })
        }, "SliderTrack"),
      ),
      U = "SliderRange",
      B = r.forwardRef(
        h(function (e, t) {
          let { __scopeSlider: n, ...i } = e,
            o = E(U, n),
            l = T(U, n),
            u = r.useRef(null),
            d = (0, a.s)(t, u),
            s = o.values.length,
            c = o.values.map((e) => H(e, o.min, o.max)),
            m = s > 1 ? Math.min(...c) : 0,
            v = 100 - Math.max(...c)
          return (0, g.jsx)(f.sG.span, {
            "data-orientation": o.orientation,
            "data-disabled": o.disabled ? "" : void 0,
            ...i,
            ref: d,
            style: { ...e.style, [l.startEdge]: m + "%", [l.endEdge]: v + "%" },
          })
        }, "SliderRange"),
      ),
      [V, O] = M("SliderThumb")
    function K(e) {
      let { __scopeSlider: t, name: n, children: i, internal_do_not_use_render: o } = e,
        a = E("SliderThumbProvider", t),
        l = y(t),
        [u, d] = r.useState(null),
        s = r.useMemo(() => (u ? l().findIndex((e) => e.ref.current === u) : -1), [l, u]),
        f = (0, c.X)(u),
        m = !u || !!a.form || !!u.closest("form"),
        v = a.values[s],
        h = n ?? (a.name ? a.name + (a.values.length > 1 ? "[]" : "") : void 0),
        p = void 0 === v ? 0 : H(v, a.min, a.max)
      r.useEffect(() => {
        if (u)
          return (
            a.thumbs.add(u),
            () => {
              a.thumbs.delete(u)
            }
          )
      }, [u, a.thumbs])
      let S = {
        value: v,
        name: h,
        form: a.form,
        isFormControl: m,
        index: s,
        thumb: u,
        onThumbChange: d,
        percent: p,
        size: f,
      }
      return (0, g.jsx)(V, { scope: t, ...S, children: et(o) ? o(S) : i })
    }
    h(K, "SliderThumbProvider")
    var z = "SliderThumbTrigger",
      $ = r.forwardRef(
        h(function (e, t) {
          let { __scopeSlider: n, ...r } = e,
            i = E(z, n),
            l = T(z, n),
            { index: u, value: d, percent: s, size: c, onThumbChange: m } = O(z, n),
            v = (0, a.s)(t, m),
            h = N(u, i.values.length),
            p = c?.[l.size],
            S = p ? Z(p, s, l.direction) : 0
          return (0, g.jsx)("span", {
            style: {
              transform: "var(--radix-slider-thumb-transform)",
              position: "absolute",
              [l.startEdge]: `calc(${s}% + ${S}px)`,
            },
            children: (0, g.jsx)(x.ItemSlot, {
              scope: n,
              children: (0, g.jsx)(f.sG.span, {
                role: "slider",
                "aria-label": e["aria-label"] || h,
                "aria-valuemin": i.min,
                "aria-valuenow": d,
                "aria-valuemax": i.max,
                "aria-orientation": i.orientation,
                "data-orientation": i.orientation,
                "data-disabled": i.disabled ? "" : void 0,
                tabIndex: i.disabled ? void 0 : 0,
                ...r,
                ref: v,
                style: void 0 === d ? { display: "none" } : e.style,
                onFocus: (0, o.mK)(e.onFocus, () => {
                  i.valueIndexToChangeRef.current = u
                }),
              }),
            }),
          })
        }, "SliderThumbTrigger"),
      ),
      F = r.forwardRef(
        h(function (e, t) {
          let { __scopeSlider: n, name: r, ...i } = e
          return (0, g.jsx)(K, {
            __scopeSlider: n,
            name: r,
            internal_do_not_use_render: ({ index: e, isFormControl: r }) =>
              (0, g.jsxs)(g.Fragment, {
                children: [
                  (0, g.jsx)($, { ...i, ref: t, __scopeSlider: n }),
                  r ? (0, g.jsx)(q, { __scopeSlider: n }, e) : null,
                ],
              }),
          })
        }, "SliderThumb"),
      ),
      q = r.forwardRef(
        h(function ({ __scopeSlider: e, ...t }, n) {
          let { value: i, name: o, form: l } = O("SliderBubbleInput", e),
            u = r.useRef(null),
            d = (0, a.s)(u, n),
            c = s(i)
          return (
            r.useEffect(() => {
              let e = u.current
              if (!e) return
              let t = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set
              if (c !== i && t) {
                let n = new Event("input", { bubbles: !0 })
                ;(t.call(e, i), e.dispatchEvent(n))
              }
            }, [c, i]),
            (0, g.jsx)(f.sG.input, { style: { display: "none" }, name: o, form: l, ...t, ref: d, defaultValue: i })
          )
        }, "SliderBubbleInput"),
      )
    function G(e = [], t, n) {
      let r = [...e]
      return ((r[n] = t), r.sort((e, t) => e - t))
    }
    function H(e, t, n) {
      return (0, i.q)((100 / (n - t)) * (e - t), [0, 100])
    }
    function N(e, t) {
      return t > 2 ? `Value ${e + 1} of ${t}` : 2 === t ? ["Minimum", "Maximum"][e] : void 0
    }
    function Y(e, t) {
      if (1 === e.length) return 0
      let n = e.map((e) => Math.abs(e - t)),
        r = Math.min(...n)
      return n.indexOf(r)
    }
    function Z(e, t, n) {
      let r = e / 2,
        i = W([0, 50], [0, r])
      return (r - i(t) * n) * n
    }
    function J(e) {
      return e.slice(0, -1).map((t, n) => e[n + 1] - t)
    }
    function L(e, t) {
      return !(t > 0) || Math.min(...J(e)) >= t
    }
    function W(e, t) {
      return (n) => {
        if (e[0] === e[1] || t[0] === t[1]) return t[0]
        let r = (t[1] - t[0]) / (e[1] - e[0])
        return t[0] + r * (n - e[0])
      }
    }
    function X(e) {
      if (!Number.isFinite(e)) return 0
      let t = e.toString()
      if (t.includes("e")) {
        let [e, n] = t.split("e"),
          r = e.split(".")[1] || "",
          i = Number(n)
        return Math.max(0, r.length - i)
      }
      let n = t.split(".")[1]
      return n ? n.length : 0
    }
    function Q(e, t) {
      let n = Math.pow(10, t)
      return Math.round(e * n) / n
    }
    function ee(e, { min: t, step: n, direction: r, multiplier: i }) {
      let o,
        a = X(n),
        l = (e - t) / n,
        u = Math.round(l)
      return ((o = Q(u * n + t, a) === Q(e, a) ? u + i * r : r > 0 ? Math.ceil(l) : Math.floor(l)), Q(o * n + t, a))
    }
    function et(e) {
      return "function" == typeof e
    }
    ;(h(G, "getNextSortedValues"),
      h(H, "convertValueToPercentage"),
      h(N, "getLabel"),
      h(Y, "getClosestValueIndex"),
      h(Z, "getThumbInBoundsOffset"),
      h(J, "getStepsBetweenValues"),
      h(L, "hasMinStepsBetweenValues"),
      h(W, "linearScale"),
      h(X, "getDecimalCount"),
      h(Q, "roundValue"),
      h(ee, "getNextStepValue"),
      h(et, "isFunction"))
  },
}
//# sourceMappingURL=178936.a660e8eac7.js.map
