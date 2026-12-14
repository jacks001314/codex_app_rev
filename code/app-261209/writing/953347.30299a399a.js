export const __rspack_esm_ids = [953347]
export const __webpack_modules__ = {
  Jaao(e, t, n) {
    var i = n("BhZP")
    let a =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/,
      r = ["recipient", "cc", "bcc"]
    function o(e) {
      return e?.variant?.type === "email" ? e.variant.subject : void 0
    }
    function l(e) {
      let t = e?.contacts
      return u(t)
        ? Object.fromEntries(
            r.flatMap((e) => {
              let n = t[e]
              return Array.isArray(n) ? [[e, n.filter(d)]] : []
            }),
          )
        : Object.fromEntries(
            r.flatMap((t) => {
              var n, i
              let a,
                r = ((n = e),
                (i = t),
                "string" != typeof (a = n?.[i])
                  ? []
                  : a
                      .split(/[;,\n]+/)
                      .map((e) => e.trim())
                      .filter((e) => e.length > 0)).map((e) => ({ email: e }))
              return r.length > 0 ? [[t, r]] : []
            }),
          )
    }
    function s(e) {
      return a.test(e)
    }
    function c(e, t) {
      let n = new Map(t.map((e) => [e.email.trim().toLowerCase(), e]))
      return e
        .split(",")
        .map((e) => e.trim())
        .filter((e) => e.length > 0)
        .map((e) => {
          let t = !s(e),
            i = n.get(e.toLowerCase())?.name?.trim()
          return { value: !t && null != i && i.length > 0 ? i : e, isInvalid: t }
        })
    }
    function d(e) {
      return (
        "object" == typeof e &&
        null != e &&
        "string" == typeof Reflect.get(e, "email") &&
        (null == Reflect.get(e, "id") || "string" == typeof Reflect.get(e, "id")) &&
        (null == Reflect.get(e, "name") || "string" == typeof Reflect.get(e, "name")) &&
        (null == Reflect.get(e, "avatar_url") || "string" == typeof Reflect.get(e, "avatar_url"))
      )
    }
    function u(e) {
      return "object" == typeof e && null != e && !Array.isArray(e)
    }
    n.d(
      t,
      {},
      {
        CB: function (e, t) {
          if (u(e?.contacts)) {
            let n
            return (!Array.isArray((n = l(e)[t])) ? [] : n.filter(d)).map((e) => e.email).join(", ")
          }
          return "string" == typeof e?.[t] ? e[t] : ""
        },
        DA: function (e, t = []) {
          let n = new Map(t.map((e) => [e.email.trim().toLowerCase(), e])),
            i = [],
            a = []
          for (let t of e
            .split(",")
            .map((e) => e.trim())
            .filter((e) => e.length > 0)) {
            if (!s(t)) {
              a.push(t)
              continue
            }
            let e = n.get(t.toLowerCase())
            i.push(null == e ? { email: t } : { ...e, email: t })
          }
          return { recipients: i, unfinishedValue: a.join(", ") }
        },
        SW: s,
        Wu: function (e, t) {
          let n = (0, i.I$)(e.metadata),
            a = t.isOriginal ? n[0] : (0, i.Xc)(e.metadata, t),
            r = n.find((e) => null != o(e))
          return String(o(a) ?? e.metadata?.subject ?? o(r) ?? e.title ?? "")
        },
        jy: function (e) {
          return e.flatMap((e) => {
            let t = e.email?.trim()
            return null == t || 0 === t.length
              ? []
              : [
                  {
                    email: t,
                    id: e.id?.trim() || void 0,
                    name: e.name?.trim() || void 0,
                    avatar_url: e.photo_url?.trim() || void 0,
                  },
                ]
          })
        },
        kJ: function (e, t) {
          let n = new Map(t.map((e) => [e.email.toLowerCase(), e]))
          return e
            .split(/[;,\n]+/)
            .map((e) => e.trim())
            .filter((e) => e.length > 0)
            .map((e) => {
              let t = n.get(e.toLowerCase())
              return null == t ? { email: e } : { ...t, email: e }
            })
        },
        m1: function (e, t) {
          let n = t?.ownerEmail?.trim().toLowerCase()
          if (null != n && 0 !== n.length) return e.find((e) => e.ownerEmail?.trim().toLowerCase() === n)?.id
        },
        mI: function (e, t) {
          let n = e.map((e) => e.email).join(", "),
            i = t.trim()
          return 0 === n.length ? i : 0 === i.length ? n : `${n}, ${i}`
        },
        py: function (e) {
          return Object.fromEntries(r.flatMap((t) => (e[t].length > 0 ? [[t, [...e[t]]]] : [])))
        },
        r6: l,
        tx: function (e, t, n) {
          let a = t.isOriginal ? (0, i.I$)(e.metadata)[0] : t,
            r = null == a ? void 0 : (0, i.k$)(e.metadata, { id: a.id, index: t.isOriginal ? 0 : t.index }, n)
          return { ...(t.isOriginal ? { subject: n } : {}), ...r }
        },
        vy: function ({ bcc: e, body: t, cc: n, includeCcAndBcc: i, provider: a, recipient: r, subject: o }) {
          let l = encodeURIComponent(t),
            s = encodeURIComponent(r),
            c = encodeURIComponent(o),
            d = i ? { encodedBcc: encodeURIComponent(e), encodedCc: encodeURIComponent(n) } : void 0
          switch (a) {
            case "gmail":
              return [
                "https://mail.google.com/mail/u/0/?tf=cm",
                `to=${s}`,
                ...(null == d ? [] : [`cc=${d.encodedCc}`, `bcc=${d.encodedBcc}`]),
                `su=${c}`,
                `body=${l}`,
              ].join("&")
            case "outlook": {
              let t = r
              return (
                null != d && n.length > 0 && (t += `?cc=${n}`),
                null != d && e.length > 0 && (t += `?bcc=${e}`),
                `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(t)}&subject=${c}&body=${l}`
              )
            }
            case "default":
              return `mailto:${r}?${null == d ? "" : `cc=${d.encodedCc}&bcc=${d.encodedBcc}&`}subject=${c}&body=${l}`
          }
        },
        yy: function ({ recipient: e, cc: t, bcc: n, contacts: i }) {
          let a = []
          for (let [n, r] of [
            [e, i.recipient ?? []],
            [t, i.cc ?? []],
          ])
            a.push(...c(n, r))
          let r = c(n, i.bcc ?? [])
          return (r.length > 0 && ((r[0] = { ...r[0], prefix: "Bcc: " }), a.push(...r)), a)
        },
      },
    )
  },
  g3YS(e, t, n) {
    var i = n("alUj"),
      a = n("on57"),
      r = n("AApV"),
      o = n("LSvd"),
      l = n("qcpr"),
      s = n("sSh9"),
      c = n("LpCf")
    let d = (e) => (0, o.v)(e),
      u = "u" < typeof window ? r.useEffect : r.useLayoutEffect,
      m = (0, r.forwardRef)(function (
        {
          editorKey: e,
          markdown: t,
          ariaLabel: n,
          className: o,
          createEditor: m = d,
          deferDisposal: p,
          editable: f = !0,
          editorClassName: g,
          newlineSelectionAppearance: b = "default",
          onBlur: v,
          onChange: h,
          placeholder: x,
          proseMirrorStore: w,
          tableSelectionAppearance: y = "default",
        },
        k,
      ) {
        let j = (0, r.useRef)(null),
          M = (0, r.useRef)(null),
          C = (0, r.useRef)(f),
          S = (0, r.useRef)(t),
          E = (0, r.useRef)(v),
          _ = (0, r.useRef)(h),
          A = (0, r.useRef)(null),
          N = (0, r.useMemo)(() => ({ dispose: void 0 }), [n, m, g, e, x, w])
        return (
          (C.current = f),
          (E.current = v),
          (_.current = h),
          (0, r.useImperativeHandle)(
            k,
            () => ({
              focus: () => M.current?.view.focus(),
              getMarkdown: () => M.current?.getMarkdown() ?? S.current ?? "",
              get view() {
                return M.current?.view ?? null
              },
            }),
            [e],
          ),
          u(() => {
            ;(N.cancelDisposal?.(), (N.cancelDisposal = void 0))
            let e = j.current
            if (null == e || null != N.dispose) return
            ;(A.current?.dispose?.(), (A.current = N))
            let t = m({
              attributes: {
                ...(null == n ? {} : { "aria-label": n }),
                "aria-multiline": "true",
                class: (0, a.A)("ProseMirror", s.p.content, g),
                role: "textbox",
              },
              editable: C.current,
              markdown: S.current,
              mount: e,
              onChange: ({ markdown: e }) => {
                e !== S.current && ((S.current = e), _.current?.(e))
              },
              placeholder: x,
              plugins: null == w ? void 0 : [(0, l.cD)(w)],
            })
            M.current = t
            let i = N.state
            ;(null != i &&
              (function e(t, n) {
                return (
                  t.eq(n) ||
                  (t.type === n.type &&
                    t.text === n.text &&
                    t.childCount === n.childCount &&
                    t.content.content.every((t, i) => e(t, n.child(i))))
                )
              })(i.doc, t.view.state.doc) &&
              t.view.dispatch(t.view.state.tr.setSelection(i.selection.getBookmark().resolve(t.view.state.doc))),
              (N.state = void 0),
              (null != S.current || null != _.current) && (S.current = t.getMarkdown()))
            let r = () => E.current?.()
            ;(t.view.dom.addEventListener("blur", r),
              (N.dispose = () => {
                ;(N.cancelDisposal?.(),
                  (N.cancelDisposal = void 0),
                  (N.state = t.view.state),
                  t.view.dom.removeEventListener("blur", r),
                  t.destroy(),
                  (M.current = null),
                  (N.dispose = void 0))
              }))
          }, [n, m, g, e, N, x, w]),
          (0, r.useEffect)(
            () => (
              N.cancelDisposal?.(),
              (N.cancelDisposal = void 0),
              () => {
                null == p ? N.dispose?.() : (N.cancelDisposal = p(() => N.dispose?.()))
              }
            ),
            [p, N],
          ),
          u(() => {
            M.current?.setEditable(f)
          }, [f]),
          (0, r.useEffect)(() => {
            let e = M.current
            if (null != e && null != t && t !== S.current) {
              if (f && e.getMarkdown() !== S.current) {
                S.current = e.getMarkdown()
                return
              }
              ;(e.setMarkdown(t), (S.current = e.getMarkdown()))
            }
          }, [f, t]),
          (0, i.jsx)("div", {
            className: (0, a.A)(s.p.root, "writing-block-editor", o),
            ref: j,
            "data-newline-selection-appearance": b,
            "data-table-selection-appearance": y,
            style: { ...c.w },
          })
        )
      })
    n.d(t, {}, { K: m })
  },
  ksPB(e, t, n) {
    var i,
      a =
        (((i = {}).CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_UNSPECIFIED =
          "CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_UNSPECIFIED"),
        (i.CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_SPACES = "CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_SPACES"),
        (i.CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_POWERPOINT = "CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_POWERPOINT"),
        (i.CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_GOOGLE_SLIDES =
          "CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_GOOGLE_SLIDES"),
        (i.UNRECOGNIZED = "UNRECOGNIZED"),
        i)
    n.d(
      t,
      {},
      {
        $H: a,
        Lq: { $type: "protobuf_analytics_events.v1.ChatgptWritingBlockSlidesCountChangeSubmitted" },
        Nw: { $type: "protobuf_analytics_events.v1.ChatgptWritingBlocksSaveAsPageButtonClicked" },
        kD: { $type: "protobuf_analytics_events.v1.ChatgptWritingBlockSlidesShown" },
        kV: { $type: "protobuf_analytics_events.v1.ChatgptWritingBlockSlidesCreateClicked" },
        lq: { $type: "protobuf_analytics_events.v1.ChatgptWritingBlockOptionSelected" },
      },
    )
  },
  sMeo(e, t, n) {
    var i = n("alUj"),
      a = n("niyd"),
      r = n("tCUD"),
      o = n("BibS")
    n.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            n = (0, a.c)(2)
          return (
            n[0] !== e
              ? ((t = (0, i.jsx)(o.W, { ...e, content: r.SymbolBrowser })), (n[0] = e), (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  hdt5(e, t, n) {
    var i = n("alUj"),
      a = n("niyd"),
      r = n("AApV"),
      o = n("sMeo")
    n.d(
      t,
      {},
      {
        c: function (e) {
          let t,
            n,
            l,
            s,
            c,
            d,
            u,
            m,
            p,
            f,
            g,
            b,
            v,
            h = (0, a.c)(31)
          h[0] !== e
            ? (({ query: t, keyboardTarget: n, onDismiss: l, ...s } = e),
              (h[0] = e),
              (h[1] = t),
              (h[2] = n),
              (h[3] = l),
              (h[4] = s))
            : ((t = h[1]), (n = h[2]), (l = h[3]), (s = h[4]))
          let x = (0, r.useRef)(null)
          h[5] !== t ? ((c = { inlineQuery: t, manualQuery: void 0 }), (h[5] = t), (h[6] = c)) : (c = h[6])
          let [w, y] = (0, r.useState)(c)
          ;(w.inlineQuery !== t && y({ inlineQuery: t, manualQuery: void 0 }),
            h[7] !== n || h[8] !== l
              ? ((d = (e) => {
                  e.target instanceof Node && !x.current?.contains(e.target) && !n.contains(e.target) && l()
                }),
                (h[7] = n),
                (h[8] = l),
                (h[9] = d))
              : (d = h[9]))
          let k = (0, r.useEffectEvent)(d)
          ;(h[10] !== k || h[11] !== n.ownerDocument
            ? ((u = () => {
                let e = n.ownerDocument,
                  t = (e) => k(e)
                return (e.addEventListener("pointerdown", t, !0), () => e.removeEventListener("pointerdown", t, !0))
              }),
              (h[10] = k),
              (h[11] = n.ownerDocument),
              (h[12] = u))
            : (u = h[12]),
            h[13] !== n ? ((m = [n]), (h[13] = n), (h[14] = m)) : (m = h[14]),
            (0, r.useEffect)(u, m),
            h[15] !== n || h[16] !== l
              ? ((p = (e) => {
                  !e.currentTarget.contains(e.relatedTarget) &&
                    !n.contains(e.relatedTarget) &&
                    n.ownerDocument.hasFocus() &&
                    l()
                }),
                (f = (e) => {
                  "Escape" !== e.key ||
                    e.nativeEvent.isComposing ||
                    (e.preventDefault(), e.stopPropagation(), l(), n.focus())
                }),
                (h[15] = n),
                (h[16] = l),
                (h[17] = p),
                (h[18] = f))
              : ((p = h[17]), (f = h[18])))
          let j = w.manualQuery ?? t,
            M = w.manualQuery ?? ""
          return (
            h[19] !== t ? ((g = (e) => y({ inlineQuery: t, manualQuery: e })), (h[19] = t), (h[20] = g)) : (g = h[20]),
            h[21] !== n || h[22] !== s || h[23] !== j || h[24] !== M || h[25] !== g
              ? ((b = (0, i.jsx)(o.s, {
                  ...s,
                  autoFocus: !1,
                  keyboardTarget: n,
                  query: j,
                  inputValue: M,
                  onQueryChange: g,
                })),
                (h[21] = n),
                (h[22] = s),
                (h[23] = j),
                (h[24] = M),
                (h[25] = g),
                (h[26] = b))
              : (b = h[26]),
            h[27] !== b || h[28] !== p || h[29] !== f
              ? ((v = (0, i.jsx)("div", { ref: x, role: "presentation", onBlur: p, onKeyDown: f, children: b })),
                (h[27] = b),
                (h[28] = p),
                (h[29] = f),
                (h[30] = v))
              : (v = h[30]),
            v
          )
        },
      },
    )
  },
  NSb9(e, t, n) {
    n.d(t, { i: () => tS })
    var i = n("alUj"),
      a = n("niyd"),
      r = n("qcpr"),
      o = n("AApV"),
      l = n("uGnf"),
      s = n("WuTo"),
      c = n("Kh9O"),
      d = n("BhZP"),
      u = n("sSh9"),
      m = n("dZHD"),
      p = n("on57"),
      f = n("fo2r"),
      g = n("YG86"),
      b = n("VsZQ"),
      v = n("Uokk"),
      h = n("TUMj"),
      x = n("UBr4")
    n("TZK2")
    var w = n("MrQ5"),
      y = n("g25Y"),
      k = n("Ot7V"),
      j = n("rDNg"),
      M = n("HOLv"),
      C = n("bVeK"),
      S = n("X6Vn"),
      E = n("ziRc"),
      _ = n("hrTz"),
      A = n("hSWQ"),
      N = n("xprp"),
      I = n("Zsk8"),
      D = n("WAdu"),
      L = n("OWtl"),
      B = n("sMz9"),
      R = n("MZ1a"),
      T = n("g3YS"),
      P = n("bIvi"),
      O = n("qqcG")
    function U(e) {
      let t,
        n,
        r,
        l,
        s,
        d,
        u,
        m,
        p,
        f,
        g,
        b,
        v,
        h,
        x,
        w = (0, a.c)(42)
      w[0] !== e
        ? (({ bufferStreamingContent: s, createEditor: t, onBeforeExternalContentUpdate: n, state: l, ...r } = e),
          (w[0] = e),
          (w[1] = t),
          (w[2] = n),
          (w[3] = r),
          (w[4] = l),
          (w[5] = s))
        : ((t = w[1]), (n = w[2]), (r = w[3]), (l = w[4]), (s = w[5]))
      let y = void 0 !== s && s
      if (w[6] !== l.displayedContent || w[7] !== l.externalContentUpdate) {
        let e = (0, c.o)()
        ;((d = null == l.externalContentUpdate ? l.displayedContent : e.serialize(e.parse(l.displayedContent))),
          (w[6] = l.displayedContent),
          (w[7] = l.externalContentUpdate),
          (w[8] = d))
      } else d = w[8]
      let k = d,
        j = l.editorView
      w[9] !== k || w[10] !== l
        ? ((u = (0, O.gK)(l, l.externalContentUpdate, k)), (w[9] = k), (w[10] = l), (w[11] = u))
        : (u = w[11])
      let M = u
      w[12] !== l.externalContentUpdate
        ? ((m = () => l.externalContentUpdate), (w[12] = l.externalContentUpdate), (w[13] = m))
        : (m = w[13])
      let C = (0, P.K)(m)
      w[14] !== n
        ? ((p = (e) => {
            n?.(e)
          }),
          (w[14] = n),
          (w[15] = p))
        : (p = w[15])
      let S = (0, P.K)(p),
        E = (0, o.useRef)(null)
      w[16] !== t || w[17] !== C || w[18] !== S || w[19] !== l.isProseMirrorStoreShared || w[20] !== l.proseMirrorStore
        ? ((f = (e) => {
            let n = t({
              ...e,
              getExternalContentUpdate: C,
              onBeforeExternalContentUpdate: S,
              proseMirrorStore: l.isProseMirrorStoreShared ? l.proseMirrorStore : void 0,
            })
            return (
              (E.current = n),
              {
                ...n,
                destroy() {
                  ;(E.current === n && (E.current = null), n.destroy())
                },
              }
            )
          }),
          (w[16] = t),
          (w[17] = C),
          (w[18] = S),
          (w[19] = l.isProseMirrorStoreShared),
          (w[20] = l.proseMirrorStore),
          (w[21] = f))
        : (f = w[21])
      let _ = (0, P.K)(f)
      w[22] !== j || w[23] !== k || w[24] !== l
        ? ((g = () => {
            let e = E.current
            e?.view === j && "unchanged" === (0, O.gK)(l, l.externalContentUpdate, k) && e.setMarkdown(k)
          }),
          (w[22] = j),
          (w[23] = k),
          (w[24] = l),
          (w[25] = g))
        : (g = w[25])
      let N = (0, o.useEffectEvent)(g)
      w[26] !== N
        ? ((b = () => {
            N()
          }),
          (w[26] = N),
          (w[27] = b))
        : (b = w[27])
      let I = l.externalContentUpdate?.key
      ;(w[28] !== j || w[29] !== k || w[30] !== I
        ? ((v = [k, j, I]), (w[28] = j), (w[29] = k), (w[30] = I), (w[31] = v))
        : (v = w[31]),
        (0, o.useEffect)(b, v))
      let D = y && null == l.externalContentUpdate,
        L = r.editorKey ?? ""
      return (
        w[32] !== _ || w[33] !== r || w[34] !== l.proseMirrorStore || w[35] !== M
          ? ((h = (e) =>
              (0, i.jsx)(T.K, {
                ...r,
                createEditor: _,
                editable: !1 !== r.editable && "changed" !== M,
                markdown: e,
                proseMirrorStore: l.proseMirrorStore,
              })),
            (w[32] = _),
            (w[33] = r),
            (w[34] = l.proseMirrorStore),
            (w[35] = M),
            (w[36] = h))
          : (h = w[36]),
        w[37] !== k || w[38] !== D || w[39] !== L || w[40] !== h
          ? ((x = (0, i.jsx)(A.r, { enabled: D, streamId: L, text: k, children: h })),
            (w[37] = k),
            (w[38] = D),
            (w[39] = L),
            (w[40] = h),
            (w[41] = x))
          : (x = w[41]),
        x
      )
    }
    var z = n("qOyO"),
      $ = n("AhlA"),
      V = n("v9AI")
    function F(e) {
      let t,
        n,
        i,
        r,
        l,
        s,
        c,
        d = (0, a.c)(24),
        { editorView: u, revision: m } = e,
        p = (0, f.gh)(L.u),
        g = (0, f.uO)(V.$, m.id),
        b = (0, f.Ul)(g.state$),
        v = (0, f.Ul)($.mL)
      d[0] !== g || d[1] !== m || d[2] !== v
        ? ((t = () => {
            g.update(m, v)
          }),
          (d[0] = g),
          (d[1] = m),
          (d[2] = v),
          (d[3] = t))
        : (t = d[3])
      let h = (0, o.useEffectEvent)(t)
      return (
        d[4] !== h
          ? ((n = () => {
              h()
            }),
            (d[4] = h),
            (d[5] = n))
          : (n = d[5]),
        d[6] !== g ||
        d[7] !== m.id ||
        d[8] !== m.isComplete ||
        d[9] !== m.isStreaming ||
        d[10] !== m.previousMarkdown ||
        d[11] !== m.receivedMarkdown ||
        d[12] !== v
          ? ((i = [g, m.id, m.previousMarkdown, m.receivedMarkdown, m.isStreaming, m.isComplete, v]),
            (d[6] = g),
            (d[7] = m.id),
            (d[8] = m.isComplete),
            (d[9] = m.isStreaming),
            (d[10] = m.previousMarkdown),
            (d[11] = m.receivedMarkdown),
            (d[12] = v),
            (d[13] = i))
          : (i = d[13]),
        (0, o.useEffect)(n, i),
        d[14] !== u || d[15] !== m.id || d[16] !== b
          ? ((r = () => {
              null == u || u.isDestroyed || null == b || (0, z.Y2)(u, m.id, b)
            }),
            (l = [u, m.id, b]),
            (d[14] = u),
            (d[15] = m.id),
            (d[16] = b),
            (d[17] = r),
            (d[18] = l))
          : ((r = d[17]), (l = d[18])),
        (0, o.useEffect)(r, l),
        d[19] !== u || d[20] !== m.id || d[21] !== p
          ? ((s = () => {
              if (null == u || u.isDestroyed) return
              let e = () => {
                u.state.selection.empty || (0, V.F)(p, m.id)
              }
              return (
                u.dom.addEventListener("copy", e),
                () => {
                  ;(u.dom.removeEventListener("copy", e), (0, z.dY)(u))
                }
              )
            }),
            (c = [u, m.id, p]),
            (d[19] = u),
            (d[20] = m.id),
            (d[21] = p),
            (d[22] = s),
            (d[23] = c))
          : ((s = d[22]), (c = d[23])),
        (0, o.useEffect)(s, c),
        null
      )
    }
    function W(e, t) {
      return (
        e?.write_like_me_offer_policy === "automatic" && ("email" === t || "chat_message" === t || "social_post" === t)
      )
    }
    var G = n("s1zV"),
      K = n("Or4D"),
      q = n("TDVu"),
      H = n("d0Hr"),
      Z = n("Jaao"),
      J = n("LpCf")
    function Q(e) {
      let t,
        n,
        r,
        l,
        s,
        c,
        d,
        u,
        m,
        f,
        g,
        b,
        v,
        h = (0, a.c)(48),
        {
          contacts: x,
          displayMode: w,
          isEditingDisabled: y,
          labels: k,
          renderRecipientRow: j,
          values: M,
          className: C,
          layout: S,
          renderSender: E,
        } = e,
        [_, A] = (0, o.useState)(!1),
        [N, I] = (0, o.useState)(!1),
        [D, L] = (0, o.useState)(!1),
        [B, R] = (0, o.useState)(!1),
        T = (0, o.useRef)(null),
        P = (0, o.useRef)(!1)
      h[0] !== w || h[1] !== _ || h[2] !== M.cc
        ? ((t = "plain_text" === w ? ei(M.cc) : _ || ei(M.cc)), (h[0] = w), (h[1] = _), (h[2] = M.cc), (h[3] = t))
        : (t = h[3])
      let O = t
      h[4] !== w || h[5] !== N || h[6] !== M.bcc
        ? ((n = "plain_text" === w ? ei(M.bcc) : N || ei(M.bcc)), (h[4] = w), (h[5] = N), (h[6] = M.bcc), (h[7] = n))
        : (n = h[7])
      let U = n,
        z = O || U,
        $ = "tokenized" === w && !D && !B
      ;(h[8] !== D
        ? ((r = () => {
            if (!D || !P.current) return
            let e = T.current?.ownerDocument.defaultView
            if (null != e)
              return ea(e, () => {
                ;((P.current = !1),
                  T.current
                    ?.querySelector("[data-writing-block-email-recipient-input], .react-select__input input, input")
                    ?.focus())
              })
          }),
          (l = [D]),
          (h[8] = D),
          (h[9] = r),
          (h[10] = l))
        : ((r = h[9]), (l = h[10])),
        (0, o.useEffect)(r, l),
        h[11] !== y
          ? ((s = () => {
              y || ((P.current = !0), L(!0))
            }),
            (h[11] = y),
            (h[12] = s))
          : (s = h[12]))
      let V = s
      h[13] !== w || h[14] !== B
        ? ((c = (e) => {
            let t = e.relatedTarget,
              n = e.currentTarget.ownerDocument,
              i = n.defaultView
            ;(null != i &&
              t instanceof i.Node &&
              (e.currentTarget.contains(t) ||
                (t instanceof i.Element && null != t.closest("[data-writing-block-email-recipient-popover]")))) ||
              P.current ||
              ea(i, () => {
                let e = n.activeElement
                T.current?.contains(e) ||
                  (null != i &&
                    e instanceof i.Element &&
                    null != e.closest("[data-writing-block-email-recipient-popover]")) ||
                  ("tokenized" !== w || B || (A(!1), I(!1)), L(!1))
              })
          }),
          (h[13] = w),
          (h[14] = B),
          (h[15] = c))
        : (c = h[15])
      let F = c
      h[16] !== x || h[17] !== w || h[18] !== y || h[19] !== j || h[20] !== M
        ? ((d = (e, t, n) =>
            j({
              contacts: x[e] ?? [],
              displayMode: w,
              field: e,
              isEditingDisabled: y,
              label: t,
              trailingContent: n,
              value: M[e],
            })),
          (h[16] = x),
          (h[17] = w),
          (h[18] = y),
          (h[19] = j),
          (h[20] = M),
          (h[21] = d))
        : (d = h[21])
      let W = d,
        G =
          "standalone" === (void 0 === S ? "standalone" : S) &&
          "mb-[calc(var(--oai-wb-spacing)*3)] border-b [border-color:var(--oai-wb-divider)]"
      return (
        h[22] !== C || h[23] !== G
          ? ((u = (0, p.A)(
              "flex flex-col divide-y-[0.5px] divide-[color:var(--oai-wb-divider)] [&>:not(:last-child)]:py-[calc(var(--oai-wb-spacing)*0.5)]",
              G,
              C,
            )),
            (h[22] = C),
            (h[23] = G),
            (h[24] = u))
          : (u = h[24]),
        h[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = () => L(!0)), (f = { ...J.w }), (h[25] = m), (h[26] = f))
          : ((m = h[25]), (f = h[26])),
        h[27] !== w || h[28] !== $ || h[29] !== E
          ? ((g = E?.({ displayMode: w, isCollapsed: $, onOpenChange: R })),
            (h[27] = w),
            (h[28] = $),
            (h[29] = E),
            (h[30] = g))
          : (g = h[30]),
        h[31] !== U ||
        h[32] !== O ||
        h[33] !== x ||
        h[34] !== w ||
        h[35] !== V ||
        h[36] !== $ ||
        h[37] !== y ||
        h[38] !== k ||
        h[39] !== z ||
        h[40] !== W ||
        h[41] !== M
          ? ((b = (0, i.jsx)("div", {
              className:
                "flex flex-col divide-y-[0.5px] divide-[color:var(--oai-wb-divider)] [&>*]:py-[calc(var(--oai-wb-spacing)*0.5)]",
              children: $
                ? (0, i.jsx)(et, {
                    isEditingDisabled: y,
                    onActivate: V,
                    placeholder: k.recipientsPlaceholder,
                    segments: (0, Z.yy)({ ...M, contacts: x }),
                  })
                : (0, i.jsxs)(i.Fragment, {
                    children: [
                      W(
                        "recipient",
                        k.recipient,
                        "plain_text" === w
                          ? null
                          : (0, i.jsx)(Y, {
                              className: "flex items-end gap-[calc(var(--oai-wb-spacing)*2)]",
                              disabled: z || y,
                              hidden: z,
                              labels: k,
                              onBccClick: () => I(!0),
                              onCcClick: () => A(!0),
                              showBcc: !0,
                              showCc: !0,
                            }),
                      ),
                      O
                        ? W(
                            "cc",
                            k.cc,
                            "plain_text" === w
                              ? null
                              : (0, i.jsx)(Y, {
                                  disabled: U || y,
                                  hidden: U,
                                  labels: k,
                                  onBccClick: () => I(!0),
                                  onCcClick: () => A(!0),
                                  showBcc: !0,
                                  showCc: !1,
                                }),
                          )
                        : null,
                      U
                        ? W(
                            "bcc",
                            k.bcc,
                            "plain_text" === w
                              ? null
                              : (0, i.jsx)(Y, {
                                  disabled: O || y,
                                  hidden: O,
                                  labels: k,
                                  onBccClick: () => I(!0),
                                  onCcClick: () => A(!0),
                                  showBcc: !1,
                                  showCc: !0,
                                }),
                          )
                        : null,
                    ],
                  }),
            })),
            (h[31] = U),
            (h[32] = O),
            (h[33] = x),
            (h[34] = w),
            (h[35] = V),
            (h[36] = $),
            (h[37] = y),
            (h[38] = k),
            (h[39] = z),
            (h[40] = W),
            (h[41] = M),
            (h[42] = b))
          : (b = h[42]),
        h[43] !== F || h[44] !== u || h[45] !== g || h[46] !== b
          ? ((v = (0, i.jsxs)("div", {
              ref: T,
              className: u,
              onBlurCapture: F,
              onFocusCapture: m,
              style: f,
              children: [g, b],
            })),
            (h[43] = F),
            (h[44] = u),
            (h[45] = g),
            (h[46] = b),
            (h[47] = v))
          : (v = h[47]),
        v
      )
    }
    function Y(e) {
      let t,
        n,
        r,
        o,
        l = (0, a.c)(18),
        { disabled: s, hidden: c, labels: d, onBccClick: u, onCcClick: m, showBcc: f, showCc: g, className: b } = e,
        v = !!c || void 0,
        h = c && "pointer-events-none invisible"
      return (
        l[0] !== b || l[1] !== h ? ((t = (0, p.A)(b, h)), (l[0] = b), (l[1] = h), (l[2] = t)) : (t = l[2]),
        l[3] !== s || l[4] !== d || l[5] !== m || l[6] !== g
          ? ((n = g
              ? (0, i.jsx)("button", {
                  className:
                    "disabled:cursor-default [color:var(--oai-wb-text-secondary)] hover:[color:var(--oai-wb-text-primary)] disabled:hover:[color:var(--oai-wb-text-secondary)]",
                  disabled: s,
                  onClick: m,
                  onPointerDown: ee,
                  onTouchEnd: (e) => {
                    ;(e.stopPropagation(), m())
                  },
                  type: "button",
                  children: d.ccToggle,
                })
              : null),
            (l[3] = s),
            (l[4] = d),
            (l[5] = m),
            (l[6] = g),
            (l[7] = n))
          : (n = l[7]),
        l[8] !== s || l[9] !== d || l[10] !== u || l[11] !== f
          ? ((r = f
              ? (0, i.jsx)("button", {
                  className:
                    "disabled:cursor-default [color:var(--oai-wb-text-secondary)] hover:[color:var(--oai-wb-text-primary)] disabled:hover:[color:var(--oai-wb-text-secondary)]",
                  disabled: s,
                  onClick: u,
                  onPointerDown: X,
                  onTouchEnd: (e) => {
                    ;(e.stopPropagation(), u())
                  },
                  type: "button",
                  children: d.bccToggle,
                })
              : null),
            (l[8] = s),
            (l[9] = d),
            (l[10] = u),
            (l[11] = f),
            (l[12] = r))
          : (r = l[12]),
        l[13] !== v || l[14] !== t || l[15] !== n || l[16] !== r
          ? ((o = (0, i.jsxs)("div", { "aria-hidden": v, className: t, children: [n, r] })),
            (l[13] = v),
            (l[14] = t),
            (l[15] = n),
            (l[16] = r),
            (l[17] = o))
          : (o = l[17]),
        o
      )
    }
    function X(e) {
      return e.preventDefault()
    }
    function ee(e) {
      return e.preventDefault()
    }
    function et(e) {
      let t,
        n,
        r,
        o,
        l = (0, a.c)(12),
        { isEditingDisabled: s, onActivate: c, placeholder: d, segments: u } = e
      l[0] !== d || l[1] !== u
        ? ((t =
            0 === u.length
              ? (0, i.jsx)("span", { className: "[color:var(--oai-wb-text-tertiary)]", children: d })
              : u.map(en)),
          (l[0] = d),
          (l[1] = u),
          (l[2] = t))
        : (t = l[2])
      let m = t
      if (s) {
        let e
        return (
          l[3] !== m
            ? ((e = (0, i.jsx)("div", {
                className:
                  "min-h-[calc(var(--oai-wb-spacing)*8)] w-full min-w-0 border-0 bg-transparent p-0 text-start text-base leading-[calc(var(--oai-wb-spacing)*8)] break-words [color:var(--oai-wb-text-primary)]",
                children: m,
              })),
              (l[3] = m),
              (l[4] = e))
            : (e = l[4]),
          e
        )
      }
      return (
        l[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, p.A)(
              "min-h-[calc(var(--oai-wb-spacing)*8)] w-full min-w-0 border-0 bg-transparent p-0 text-start text-base leading-[calc(var(--oai-wb-spacing)*8)] break-words [color:var(--oai-wb-text-primary)]",
              "cursor-text",
            )),
            (l[5] = n))
          : (n = l[5]),
        l[6] !== c
          ? ((r = (e) => {
              ;(e.preventDefault(), c())
            }),
            (l[6] = c),
            (l[7] = r))
          : (r = l[7]),
        l[8] !== m || l[9] !== c || l[10] !== r
          ? ((o = (0, i.jsx)("button", {
              className: n,
              onClick: c,
              onFocus: c,
              onMouseDown: r,
              type: "button",
              children: m,
            })),
            (l[8] = m),
            (l[9] = c),
            (l[10] = r),
            (l[11] = o))
          : (o = l[11]),
        o
      )
    }
    function en(e, t) {
      return (0, i.jsxs)(
        "span",
        {
          children: [
            t > 0 ? ", " : null,
            e.prefix,
            (0, i.jsx)("span", {
              className: (0, p.A)(
                e.isInvalid &&
                  "[text-decoration-color:var(--oai-wb-danger,var(--text-status-error))] [text-decoration-line:underline] [text-decoration-skip-ink:none] [text-decoration-style:wavy] [text-decoration-thickness:1px]",
              ),
              children: e.value,
            }),
          ],
        },
        `${e.prefix ?? ""}${e.value}-${t}`,
      )
    }
    function ei(e) {
      return e.trim().length > 0
    }
    function ea(e, t) {
      if (null == e) return () => void 0
      if ("function" == typeof e.requestAnimationFrame) {
        let n = e.requestAnimationFrame(t)
        return () => e.cancelAnimationFrame(n)
      }
      let n = e.setTimeout(t, 0)
      return () => e.clearTimeout(n)
    }
    var er = n("O5ge"),
      eo = n("tILS"),
      el = n("ho10")
    let es =
      "flex h-12 w-full cursor-pointer items-center gap-2 rounded-xl border-0 bg-transparent px-2 text-start aria-selected:[background:var(--oai-wb-interactive-secondary-hover)]"
    function ec(e) {
      let t,
        n,
        r,
        o,
        l,
        s,
        c,
        d = (0, a.c)(22)
      if (
        (d[0] !== e
          ? (({ displayMode: t, field: n, label: o, ...r } = e),
            (d[0] = e),
            (d[1] = t),
            (d[2] = n),
            (d[3] = r),
            (d[4] = o))
          : ((t = d[1]), (n = d[2]), (r = d[3]), (o = d[4])),
        "plain_text" === t)
      ) {
        let e, t, n, a
        return (
          d[5] !== o
            ? ((e = (0, i.jsx)("div", { className: "pt-0.5 leading-8 font-medium", children: o })),
              (d[5] = o),
              (d[6] = e))
            : (e = d[6]),
          d[7] !== r.value
            ? ((t = r.value.trim().length > 0 ? r.value : null), (d[7] = r.value), (d[8] = t))
            : (t = d[8]),
          d[9] !== t
            ? ((n = (0, i.jsx)("div", {
                className: "min-w-0 flex-1 pt-0.5 leading-8 break-words [color:var(--oai-wb-text-primary)]",
                children: t,
              })),
              (d[9] = t),
              (d[10] = n))
            : (n = d[10]),
          d[11] !== e || d[12] !== n
            ? ((a = (0, i.jsxs)("div", { className: "flex min-h-9 items-start gap-2", children: [e, n] })),
              (d[11] = e),
              (d[12] = n),
              (d[13] = a))
            : (a = d[13]),
          a
        )
      }
      return (
        d[14] !== o
          ? ((l = (0, i.jsx)("div", { className: "pt-0.5 leading-8 font-medium", children: o })),
            (d[14] = o),
            (d[15] = l))
          : (l = d[15]),
        d[16] !== n || d[17] !== r
          ? ((s = (0, i.jsx)(ed, { ...r, inputName: n })), (d[16] = n), (d[17] = r), (d[18] = s))
          : (s = d[18]),
        d[19] !== l || d[20] !== s
          ? ((c = (0, i.jsxs)("div", { className: "flex min-h-9 items-start gap-2", children: [l, s] })),
            (d[19] = l),
            (d[20] = s),
            (d[21] = c))
          : (c = d[21]),
        c
      )
    }
    function ed({
      avatarFallbackColors: e,
      connectContactsPrompt: t,
      contacts: n,
      copiedIcon: a,
      copyIcon: r,
      getContactsForQuery: l,
      getContactQueryStatus: s,
      inputName: c = "writing-block-email-recipient",
      isEditingDisabled: d,
      ariaLabels: u,
      loadingContacts: m,
      onCopyEmail: f,
      onMetadataChange: g,
      onContactSelected: b,
      onSearch: v,
      onValueChange: h,
      portalContainer: x,
      removeIcon: w,
      trailingContent: y,
      value: k,
    }) {
      let j = (0, o.useId)(),
        [M, C] = (0, o.useState)(() => ex(k, n)),
        [S, E] = (0, o.useState)(!1),
        [_, A] = (0, o.useState)(!1),
        [N, I] = (0, o.useState)(0),
        [D, L] = (0, o.useState)(null),
        [B, R] = (0, o.useState)(null),
        T = (0, o.useRef)(null),
        P = (0, o.useRef)(!1),
        O = (0, o.useRef)(null),
        U = (0, o.useRef)(g),
        z = (0, o.useRef)(h),
        { refs: $, floatingStyles: V } = (0, er.we)({
          middleware: [
            (0, er.cY)({ alignmentAxis: -14, mainAxis: 8 }),
            (0, er.UU)({ padding: 8 }),
            (0, er.BN)({ padding: 8 }),
            (0, er.Ej)({
              apply({ availableHeight: e, elements: t }) {
                t.floating.style.maxHeight = `${Math.max(0, e)}px`
              },
              padding: 8,
            }),
          ],
          placement: "bottom-start",
          strategy: "fixed",
          whileElementsMounted: eo.ll,
        }),
        F = $.reference
      ;((U.current = g), (z.current = h))
      let W = () => {
        null != O.current && (clearTimeout(O.current), (O.current = null))
      }
      ;((0, o.useEffect)(() => {
        P.current || C(ex(k, n))
      }, [n, k]),
        (0, o.useEffect)(() => W, []))
      let G = (e, t, n) => {
          let i,
            a,
            r = ew(e)
          ;(C({ tokens: r, inputValue: t }),
            (i = (0, Z.mI)(r, t)),
            (a = (0, Z.kJ)(
              i,
              r.map((e) => e.contact ?? { email: e.email }),
            )),
            W(),
            n
              ? z.current(i)
              : (O.current = setTimeout(() => {
                  ;((O.current = null), z.current(i))
                }, 300)),
            U.current(i, a, n))
        },
        K = () => {
          let e = ex(M.inputValue)
          ;(G([...M.tokens, ...e.tokens], e.inputValue, !0), E(!0))
        },
        q = null != t,
        H = (q ? [] : l(M.inputValue))
          .filter((e) => !M.tokens.some((t) => t.email.trim().toLowerCase() === e.email.trim().toLowerCase()))
          .slice(0, 7),
        Q = s?.(M.inputValue) ?? "idle",
        Y = ex(M.inputValue),
        X = "pending" === Q,
        ee = !d && _ && (q || H.length > 0 || X),
        et = { connect: `${j}-option-connect`, dismiss: `${j}-option-dismiss` },
        en = null != H[N] ? `${j}-option-${N}` : void 0,
        ei = q && null != D ? et[D] : en
      ;(0, o.useEffect)(() => {
        $.floating.current?.querySelector('[aria-selected="true"]')?.scrollIntoView?.({ block: "nearest" })
      }, [N, ee, H.length])
      let ea = q ? () => A(!1) : void 0,
        el = (e) => {
          let t = { id: e.id ?? e.email, email: e.email, contact: e }
          ;(G([...M.tokens, t], "", !0), b?.(), v(""), A(!1), eh(T.current, () => F.current?.focus()))
        },
        ec = F.current?.ownerDocument,
        em = (x !== ec?.body ? x : null) ?? F.current?.closest('dialog, [role="dialog"]') ?? ec?.body
      return (0, i.jsxs)("div", {
        ref: T,
        className: "relative min-h-9 min-w-0 flex-1 [color:var(--oai-wb-text-primary)]",
        onBlurCapture: (e) => {
          let t = e.relatedTarget,
            n = e.currentTarget.ownerDocument.defaultView
          ;(!(
            null != n &&
            t instanceof n.Node &&
            (e.currentTarget.contains(t) ||
              (t instanceof n.Element && null != t.closest("[data-writing-block-email-recipient-popover]")))
          ) ||
            (t instanceof n.Element && null != t.closest('[data-recipient-row-trailing="true"]'))) &&
            eh(T.current, () => {
              let e = T.current?.ownerDocument.activeElement
              T.current?.contains(e ?? null) ||
                (null != n &&
                  e instanceof n.Element &&
                  null != e.closest("[data-writing-block-email-recipient-popover]")) ||
                ((P.current = !1), A(!1), R(null), K())
            })
        },
        onFocusCapture: () => {
          P.current = !0
        },
        onPointerDown: (e) => {
          let t = e.currentTarget.ownerDocument.defaultView
          null != t &&
            e.target instanceof t.Element &&
            null ==
              e.target.closest(
                '[data-recipient-row-trailing="true"], button, [role="button"], [role="option"], input',
              ) &&
            (e.preventDefault(), F.current?.focus())
        },
        children: [
          (0, i.jsxs)("div", {
            className: "flex min-h-9 cursor-text flex-wrap items-start gap-y-1 overflow-y-auto",
            children: [
              M.tokens.map((t, n) =>
                (0, i.jsx)(
                  eg,
                  {
                    avatarFallbackColors: e,
                    copiedIcon: a,
                    copyIcon: r,
                    isEditingDisabled: d,
                    isOpen: !d && B === t.id,
                    ariaLabels: u,
                    onCopyEmail: f,
                    onOpenChange: (e) => R(e ? t.id : null),
                    onRemove: () => {
                      ;(G(
                        M.tokens.filter((e, t) => t !== n),
                        M.inputValue,
                        !0,
                      ),
                        eh(T.current, () => F.current?.focus()))
                    },
                    removeIcon: w,
                    token: t,
                  },
                  t.id,
                ),
              ),
              (0, i.jsx)("input", {
                ref: $.setReference,
                "aria-activedescendant": ee ? ei : void 0,
                "aria-autocomplete": "list",
                "aria-controls": j,
                "aria-expanded": ee,
                "aria-label": u.input,
                role: "combobox",
                autoComplete: "off",
                className: (0, p.A)(
                  "m-0 mt-0.5 min-w-[2px] flex-1 border-none bg-transparent p-0 text-base leading-8 shadow-none ring-0 outline-hidden focus:border-transparent focus:shadow-none focus:ring-0 focus:outline-hidden focus-visible:ring-0 focus-visible:outline-hidden",
                  M.tokens.length > 0 && "ms-2",
                  S &&
                    Y.inputValue.length > 0 &&
                    "[text-decoration-line:underline] [text-decoration-style:wavy] [text-decoration-thickness:1px] [text-decoration-color:var(--oai-wb-danger,var(--text-status-error))] [text-decoration-skip-ink:none]",
                ),
                disabled: d,
                name: c,
                onBlur: ea,
                onChange: (e) => {
                  let t = e.target.value
                  ;((P.current = !0), G(M.tokens, t, !1), v(t), A(!0), I(0), L(null))
                },
                onFocus: () => {
                  ;((P.current = !0), E(!1), A(!0), I(0), L(null), v(M.inputValue))
                },
                onKeyDown: (e) => {
                  if (!e.nativeEvent.isComposing) {
                    if (q) {
                      if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                        ;(e.preventDefault(), A(!0), L(_ && "ArrowDown" === e.key && null != D ? "dismiss" : "connect"))
                        return
                      }
                      if ("Enter" === e.key && _ && null != D) {
                        ;(e.preventDefault(), "dismiss" === D ? t.onDismiss() : t.onConnect())
                        return
                      }
                    }
                    if ("ArrowDown" === e.key && H.length > 0) {
                      ;(e.preventDefault(), A(!0), I((e) => Math.min(e + 1, H.length - 1)))
                      return
                    }
                    if ("ArrowUp" === e.key && H.length > 0) {
                      ;(e.preventDefault(), I((e) => Math.max(e - 1, 0)))
                      return
                    }
                    if ("Enter" === e.key && _ && null != H[N]) {
                      ;(e.preventDefault(), el(H[N]))
                      return
                    }
                    if (("," === e.key || "Enter" === e.key) && Y.tokens.length > 0) {
                      ;(e.preventDefault(), K(), v(""), A(!1))
                      return
                    }
                    if ("Backspace" === e.key && 0 === M.inputValue.length && M.tokens.length > 0)
                      return void G(M.tokens.slice(0, -1), "", !0)
                    "Escape" === e.key && (q && _ && (e.preventDefault(), e.stopPropagation(), L(null)), A(!1), R(null))
                  }
                },
                value: M.inputValue,
              }),
              null == y
                ? null
                : (0, i.jsx)("div", {
                    className: "flex min-h-9 items-start gap-2 pt-0.5",
                    "data-recipient-row-trailing": "true",
                    onPointerDown: ea,
                    children: y,
                  }),
            ],
          }),
          ee && null != em
            ? (0, i.jsx)(ef, {
                className:
                  "z-[var(--wb-menu-z-index,70)] w-80 max-w-full rounded-2xl [background:var(--oai-wb-surface-primary)] shadow-[0_0_0_1px_hsla(0,0%,0%,0.1),0_4px_11px_hsla(0,0%,0%,0.1)]",
                container: em,
                floatingRef: $.setFloating,
                style: { ...J.w, ...V },
                children: (0, i.jsx)("div", {
                  className: "max-h-[inherit] overflow-y-auto p-1",
                  "data-writing-block-email-recipient-popover": "",
                  id: j,
                  role: "listbox",
                  children: q
                    ? (0, i.jsx)(eu, { dismissIcon: w, highlightedAction: D, optionIds: et, prompt: t })
                    : X && 0 === H.length
                      ? (0, i.jsxs)("div", {
                          "aria-live": "polite",
                          className: "flex min-h-16 items-center gap-3 px-3 py-3 [color:var(--oai-wb-text-secondary)]",
                          role: "status",
                          children: [
                            (0, i.jsx)("span", {
                              "aria-hidden": "true",
                              className:
                                "size-5 animate-spin rounded-full border-2 border-current border-e-transparent",
                            }),
                            (0, i.jsx)("span", { children: m }),
                          ],
                        })
                      : H.map((t, n) =>
                          (0, i.jsxs)(
                            "button",
                            {
                              "aria-selected": n === N,
                              className: es,
                              id: `${j}-option-${n}`,
                              onClick: () => el(t),
                              onMouseEnter: () => I(n),
                              onPointerDown: (e) => e.preventDefault(),
                              role: "option",
                              type: "button",
                              children: [
                                (0, i.jsx)(eb, { colors: e, contact: t, label: u.recipientAvatar, size: "suggestion" }),
                                (0, i.jsxs)("span", {
                                  className: "flex min-w-0 flex-col justify-center leading-tight",
                                  children: [
                                    (0, i.jsx)("span", { className: "truncate text-sm", children: t.email }),
                                    t.name?.trim()
                                      ? (0, i.jsx)("span", {
                                          className: "truncate text-xs [color:var(--oai-wb-text-secondary)]",
                                          children: t.name,
                                        })
                                      : null,
                                  ],
                                }),
                              ],
                            },
                            t.id ?? t.email,
                          ),
                        ),
                }),
              })
            : null,
        ],
      })
    }
    function eu(e) {
      let t,
        n,
        r,
        o,
        l,
        s,
        c,
        d,
        u,
        m = (0, a.c)(28),
        { dismissIcon: f, highlightedAction: g, optionIds: b, prompt: v } = e,
        h = "connect" === g
      ;(m[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, p.A)(es, "group/connect min-w-0 flex-1")), (m[0] = t))
        : (t = m[0]),
        m[1] !== v.icon
          ? ((n = (0, i.jsx)("span", {
              "aria-hidden": "true",
              className:
                "flex size-7 shrink-0 items-center justify-center rounded-full border [border-color:var(--oai-wb-border)]",
              children: v.icon,
            })),
            (m[1] = v.icon),
            (m[2] = n))
          : (n = m[2]),
        m[3] !== v.title
          ? ((r = (0, i.jsx)("span", { className: "truncate text-sm", children: v.title })),
            (m[3] = v.title),
            (m[4] = r))
          : (r = m[4]),
        m[5] !== v.description
          ? ((o = (0, i.jsx)("span", {
              className: "truncate text-xs [color:var(--oai-wb-text-secondary)]",
              children: v.description,
            })),
            (m[5] = v.description),
            (m[6] = o))
          : (o = m[6]),
        m[7] !== r || m[8] !== o
          ? ((l = (0, i.jsxs)("span", {
              className: "flex min-w-0 flex-1 flex-col justify-center leading-tight",
              children: [r, o],
            })),
            (m[7] = r),
            (m[8] = o),
            (m[9] = l))
          : (l = m[9]),
        m[10] !== v.connectLabel
          ? ((s = (0, i.jsx)("span", {
              className:
                "shrink-0 rounded-full px-3 py-1.5 text-sm leading-5 font-medium [color:var(--oai-wb-surface-primary)] [background:var(--oai-wb-text-primary)] group-hover/connect:opacity-80",
              children: v.connectLabel,
            })),
            (m[10] = v.connectLabel),
            (m[11] = s))
          : (s = m[11]),
        m[12] !== b.connect || m[13] !== v.onConnect || m[14] !== h || m[15] !== n || m[16] !== l || m[17] !== s
          ? ((c = (0, i.jsxs)("button", {
              "aria-selected": h,
              className: t,
              id: b.connect,
              onClick: v.onConnect,
              onPointerDown: ep,
              role: "option",
              tabIndex: -1,
              type: "button",
              children: [n, l, s],
            })),
            (m[12] = b.connect),
            (m[13] = v.onConnect),
            (m[14] = h),
            (m[15] = n),
            (m[16] = l),
            (m[17] = s),
            (m[18] = c))
          : (c = m[18]))
      let x = "dismiss" === g
      return (
        m[19] !== f || m[20] !== b.dismiss || m[21] !== v.dismissLabel || m[22] !== v.onDismiss || m[23] !== x
          ? ((d = (0, i.jsx)("button", {
              "aria-label": v.dismissLabel,
              "aria-selected": x,
              className:
                "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent [color:var(--oai-wb-text-secondary)] hover:[background:var(--oai-wb-interactive-secondary-hover)] aria-selected:[background:var(--oai-wb-interactive-secondary-hover)]",
              id: b.dismiss,
              onClick: v.onDismiss,
              onPointerDown: em,
              role: "option",
              tabIndex: -1,
              type: "button",
              children: f,
            })),
            (m[19] = f),
            (m[20] = b.dismiss),
            (m[21] = v.dismissLabel),
            (m[22] = v.onDismiss),
            (m[23] = x),
            (m[24] = d))
          : (d = m[24]),
        m[25] !== d || m[26] !== c
          ? ((u = (0, i.jsxs)("div", { className: "flex items-center", children: [c, d] })),
            (m[25] = d),
            (m[26] = c),
            (m[27] = u))
          : (u = m[27]),
        u
      )
    }
    function em(e) {
      return e.preventDefault()
    }
    function ep(e) {
      return e.preventDefault()
    }
    function ef(e) {
      let t,
        n,
        r,
        o,
        l,
        s = (0, a.c)(10)
      return (
        s[0] !== e
          ? (({ container: t, floatingRef: n, ...r } = e), (s[0] = e), (s[1] = t), (s[2] = n), (s[3] = r))
          : ((t = s[1]), (n = s[2]), (r = s[3])),
        s[4] !== n || s[5] !== r
          ? ((o = (0, i.jsx)("div", { ...r, ref: n })), (s[4] = n), (s[5] = r), (s[6] = o))
          : (o = s[6]),
        s[7] !== t || s[8] !== o ? ((l = (0, el.createPortal)(o, t)), (s[7] = t), (s[8] = o), (s[9] = l)) : (l = s[9]),
        l
      )
    }
    function eg({
      avatarFallbackColors: e,
      copiedIcon: t,
      copyIcon: n,
      isEditingDisabled: a,
      isOpen: r,
      ariaLabels: l,
      onCopyEmail: s,
      onOpenChange: c,
      onRemove: d,
      removeIcon: u,
      token: m,
    }) {
      let [f, g] = (0, o.useState)(!1),
        b = (0, o.useRef)(null),
        v = (0, o.useRef)(null),
        h = (0, o.useRef)(null),
        x = (0, o.useRef)(c)
      x.current = c
      let w = m.contact ?? { email: m.email },
        y = "string" == typeof w.id && "string" == typeof w.name,
        k = (w.name?.trim() ? w.name : null) ?? m.email,
        { refs: j, floatingStyles: M } = (0, er.we)({
          middleware: [(0, er.cY)(4), (0, er.UU)(), (0, er.BN)({ padding: 8 })],
          placement: "bottom-start",
          whileElementsMounted: eo.ll,
        }),
        C = j.setReference,
        S = j.setFloating
      ;((0, o.useEffect)(
        () => () => {
          null != h.current && clearTimeout(h.current)
        },
        [],
      ),
        (0, o.useEffect)(() => {
          if (!r) return
          let e = b.current,
            t = v.current,
            n = e?.ownerDocument,
            i = n?.defaultView
          if (null == e || null == t || null == n || null == i) return
          let a = () => {
              x.current(!1)
            },
            o = (t) => {
              "Escape" === t.key && (t.preventDefault(), t.stopPropagation(), a(), e.focus())
            },
            l = (n) => {
              n.target instanceof i.Node && (e.contains(n.target) || t.contains(n.target) || a())
            }
          return (
            n.addEventListener("keydown", o),
            n.addEventListener("pointerdown", l, !0),
            () => {
              ;(n.removeEventListener("keydown", o), n.removeEventListener("pointerdown", l, !0))
            }
          )
        }, [r]))
      let E = (0, i.jsxs)("div", {
          className: "group/email flex min-w-0 items-center gap-1 [color:var(--oai-wb-text-secondary)]",
          children: [
            (0, i.jsx)("div", {
              className: (0, p.A)("min-w-0 truncate", y ? "text-lg" : "text-base"),
              children: m.email,
            }),
            null == s
              ? null
              : (0, i.jsx)("button", {
                  "aria-label": f ? l.copiedEmail : l.copyEmail,
                  className:
                    "shrink-0 rounded-md border-0 bg-transparent p-1 opacity-0 transition-opacity group-hover/email:opacity-100 focus-visible:opacity-100 hover:[background:var(--oai-wb-surface-secondary)] hover:[color:var(--oai-wb-text-primary)] focus-visible:[background:var(--oai-wb-surface-secondary)] focus-visible:[color:var(--oai-wb-text-primary)]",
                  onClick: (e) => {
                    null != s &&
                      (e.stopPropagation(),
                      Promise.resolve(s(m.email, e)).then(
                        () => {
                          ;(null != h.current && clearTimeout(h.current),
                            g(!0),
                            (h.current = setTimeout(() => {
                              ;((h.current = null), g(!1))
                            }, 2e3)))
                        },
                        () => void 0,
                      ))
                  },
                  type: "button",
                  children: f ? t : n,
                }),
          ],
        }),
        _ = b.current?.ownerDocument
      return (0, i.jsxs)("div", {
        className: (0, p.A)(
          "mx-0.5 mt-0.5 mb-0 inline-flex h-8 items-center gap-1 rounded-[24px] border bg-transparent pe-2 py-0 text-base [border-color:var(--oai-wb-divider)] data-[state=open]:[background:var(--oai-wb-divider)]",
          y ? "ps-1" : "ps-[9px]",
          a ? "cursor-default" : "cursor-pointer hover:[background:var(--oai-wb-interactive-secondary-hover)]",
        ),
        "data-state": r ? "open" : void 0,
        children: [
          (0, i.jsxs)("div", {
            ref: (e) => {
              ;((b.current = e), C(e))
            },
            "aria-disabled": a || void 0,
            "aria-expanded": r,
            "aria-haspopup": "dialog",
            "aria-label": k,
            className: (0, p.A)(
              "flex min-w-0 items-center",
              y ? "gap-1.5" : "gap-1",
              a ? "cursor-default" : "cursor-pointer",
            ),
            onClick: () => {
              a || c(!r)
            },
            onKeyDown: (e) => {
              a || ("Enter" !== e.key && " " !== e.key) || (e.preventDefault(), c(!r))
            },
            role: "button",
            tabIndex: a ? -1 : 0,
            children: [
              y ? (0, i.jsx)(eb, { colors: e, contact: w, label: l.recipientAvatar, size: "chip" }) : null,
              (0, i.jsx)("span", { className: "min-w-0 truncate leading-5", children: k }),
            ],
          }),
          (0, i.jsx)("button", {
            "aria-label": l.removeRecipient(k),
            className: "inline-flex cursor-pointer items-center border-0 bg-transparent p-0 disabled:cursor-default",
            disabled: a,
            onClick: (e) => {
              ;(e.stopPropagation(), a || d())
            },
            onPointerDown: (e) => e.stopPropagation(),
            type: "button",
            children: u,
          }),
          r && null != _
            ? (0, el.createPortal)(
                (0, i.jsx)("div", {
                  ref: (e) => {
                    ;((v.current = e), S(e))
                  },
                  "aria-label": k,
                  className: "z-[calc(var(--wb-menu-z-index,70)+1)] [font-family:var(--oai-wb-font-sans)]",
                  "data-writing-block-email-recipient-popover": "",
                  role: "dialog",
                  style: { ...J.w, ...M },
                  children: y
                    ? (0, i.jsxs)("div", {
                        className:
                          "flex w-[320px] items-center gap-4 rounded-2xl border p-5 [background:var(--oai-wb-surface-primary)] [border-color:var(--oai-wb-divider)] [box-shadow:0_8px_24px_rgba(0,0,0,0.08)]",
                        children: [
                          (0, i.jsx)(eb, { colors: e, contact: w, label: l.recipientAvatar, size: "large" }),
                          (0, i.jsxs)("div", {
                            className: "min-w-0",
                            children: [
                              (0, i.jsx)("div", { className: "truncate text-lg font-medium", children: w.name }),
                              E,
                            ],
                          }),
                        ],
                      })
                    : (0, i.jsx)("div", {
                        className:
                          "w-[260px] rounded-2xl border p-3 [background:var(--oai-wb-surface-primary)] [border-color:var(--oai-wb-divider)] [box-shadow:0_8px_24px_rgba(0,0,0,0.08)]",
                        children: E,
                      }),
                }),
                _.body,
              )
            : null,
        ],
      })
    }
    function eb(e) {
      let t,
        n,
        r,
        l,
        s,
        c = (0, a.c)(19),
        { colors: d, contact: u, label: m, size: f } = e,
        [g, b] = (0, o.useState)(!1),
        v = "large" === f ? "h-12 w-12 text-lg" : "suggestion" === f ? "h-7 w-7 text-sm" : "h-6 w-6 text-sm"
      if (null != u.avatar_url && !g) {
        let e, t, n
        return (
          c[0] !== v
            ? ((e = (0, p.A)("block shrink-0 rounded-full object-cover", v)), (c[0] = v), (c[1] = e))
            : (e = c[1]),
          c[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = () => b(!0)), (c[2] = t)) : (t = c[2]),
          c[3] !== u.avatar_url || c[4] !== e
            ? ((n = (0, i.jsx)("img", {
                alt: "",
                className: e,
                onError: t,
                referrerPolicy: "no-referrer",
                src: u.avatar_url,
              })),
              (c[3] = u.avatar_url),
              (c[4] = e),
              (c[5] = n))
            : (n = c[5]),
          n
        )
      }
      c[6] !== d ? ((t = d?.length ? d : ["var(--oai-wb-accent)"]), (c[6] = d), (c[7] = t)) : (t = c[7])
      let h = t,
        x = u.email,
        w = Array.from(x).reduce(ev, 0)
      c[8] !== v
        ? ((n = (0, p.A)("flex shrink-0 items-center justify-center rounded-full font-medium text-white", v)),
          (c[8] = v),
          (c[9] = n))
        : (n = c[9])
      let y = h[w % h.length]
      return (
        c[10] !== y ? ((r = { backgroundColor: y }), (c[10] = y), (c[11] = r)) : (r = c[11]),
        c[12] !== x ? ((l = x.trim().charAt(0).toUpperCase() || "?"), (c[12] = x), (c[13] = l)) : (l = c[13]),
        c[14] !== m || c[15] !== n || c[16] !== r || c[17] !== l
          ? ((s = (0, i.jsx)("span", { "aria-label": m, className: n, role: "img", style: r, children: l })),
            (c[14] = m),
            (c[15] = n),
            (c[16] = r),
            (c[17] = l),
            (c[18] = s))
          : (s = c[18]),
        s
      )
    }
    function ev(e, t) {
      return e + t.charCodeAt(0)
    }
    function eh(e, t) {
      let n = e?.ownerDocument.defaultView
      n?.requestAnimationFrame == null ? setTimeout(t, 0) : n.requestAnimationFrame(t)
    }
    function ex(e, t = []) {
      let { recipients: n, unfinishedValue: i } = (0, Z.DA)(e, t)
      return { inputValue: i, tokens: ew(n.map((e) => ({ id: e.email, email: e.email, contact: e }))) }
    }
    function ew(e) {
      return e.map((e, t) => ({ ...e, id: `${e.email}::${t}` }))
    }
    function ey(e) {
      let t,
        n,
        r = (0, a.c)(31),
        {
          ariaLabels: o,
          avatarFallbackColors: l,
          connectContactsPrompt: s,
          contacts: c,
          displayMode: d,
          getContactsForQuery: u,
          getContactQueryStatus: m,
          icons: p,
          isEditingDisabled: f,
          labels: g,
          onContactSelected: b,
          onCopyEmail: v,
          onMetadataChange: h,
          onSearch: x,
          onValueChange: w,
          portalContainer: y,
          renderSender: k,
          values: j,
        } = e
      return (
        r[0] !== o.bccInput ||
        r[1] !== o.ccInput ||
        r[2] !== o.copiedEmail ||
        r[3] !== o.copyEmail ||
        r[4] !== o.recipientAvatar ||
        r[5] !== o.recipientInput ||
        r[6] !== o.removeRecipient ||
        r[7] !== l ||
        r[8] !== s ||
        r[9] !== m ||
        r[10] !== u ||
        r[11] !== p.copied ||
        r[12] !== p.copy ||
        r[13] !== p.remove ||
        r[14] !== f ||
        r[15] !== g.loadingContacts ||
        r[16] !== b ||
        r[17] !== v ||
        r[18] !== h ||
        r[19] !== x ||
        r[20] !== w ||
        r[21] !== y
          ? ((t = (e) => {
              let { contacts: t, displayMode: n, field: a, label: r, trailingContent: c, value: d } = e
              return (0, i.jsx)(ec, {
                ariaLabels: {
                  copiedEmail: o.copiedEmail,
                  copyEmail: o.copyEmail,
                  input: "recipient" === a ? o.recipientInput : "cc" === a ? o.ccInput : o.bccInput,
                  recipientAvatar: o.recipientAvatar,
                  removeRecipient: o.removeRecipient,
                },
                avatarFallbackColors: l,
                connectContactsPrompt: s,
                contacts: t,
                copiedIcon: p.copied,
                copyIcon: p.copy,
                displayMode: n,
                field: a,
                getContactsForQuery: u,
                getContactQueryStatus: m,
                isEditingDisabled: f,
                label: r,
                loadingContacts: g.loadingContacts,
                onContactSelected: () => b?.(a),
                onCopyEmail: v,
                onMetadataChange: (e, t, n) => h(a, e, t, n),
                onSearch: x,
                onValueChange: (e) => w(a, e),
                portalContainer: y,
                removeIcon: p.remove,
                trailingContent: c,
                value: d,
              })
            }),
            (r[0] = o.bccInput),
            (r[1] = o.ccInput),
            (r[2] = o.copiedEmail),
            (r[3] = o.copyEmail),
            (r[4] = o.recipientAvatar),
            (r[5] = o.recipientInput),
            (r[6] = o.removeRecipient),
            (r[7] = l),
            (r[8] = s),
            (r[9] = m),
            (r[10] = u),
            (r[11] = p.copied),
            (r[12] = p.copy),
            (r[13] = p.remove),
            (r[14] = f),
            (r[15] = g.loadingContacts),
            (r[16] = b),
            (r[17] = v),
            (r[18] = h),
            (r[19] = x),
            (r[20] = w),
            (r[21] = y),
            (r[22] = t))
          : (t = r[22]),
        r[23] !== c || r[24] !== d || r[25] !== f || r[26] !== g || r[27] !== k || r[28] !== t || r[29] !== j
          ? ((n = (0, i.jsx)(Q, {
              contacts: c,
              displayMode: d,
              isEditingDisabled: f,
              labels: g,
              renderRecipientRow: t,
              renderSender: k,
              values: j,
            })),
            (r[23] = c),
            (r[24] = d),
            (r[25] = f),
            (r[26] = g),
            (r[27] = k),
            (r[28] = t),
            (r[29] = j),
            (r[30] = n))
          : (n = r[30]),
        n
      )
    }
    function ek(e) {
      let t,
        n,
        r,
        o,
        l,
        s,
        c,
        d,
        u,
        m,
        f,
        g,
        b = (0, a.c)(37),
        {
          isSubjectEditable: v,
          recipientFields: h,
          subject: x,
          subjectLabel: w,
          dividerClassName: y,
          recipientClassName: k,
          recipientStyle: j,
          subjectClassName: M,
          subjectPlaceholder: C,
          subjectStyle: S,
          onBlur: E,
          onSubjectChange: _,
        } = e
      b[0] !== _
        ? ((t = (e) => {
            _?.(e.target.value)
          }),
          (b[0] = _),
          (b[1] = t))
        : (t = b[1])
      let A = t,
        N = null != h
      b[2] !== N || b[3] !== k || b[4] !== h || b[5] !== j
        ? ((n = N
            ? (0, i.jsx)("div", {
                className: (0, p.A)("[&>:where(:not(:first-child))]:mt-0", k),
                style: { ...J.w, ...j },
                children: h,
              })
            : null),
          (b[2] = N),
          (b[3] = k),
          (b[4] = h),
          (b[5] = j),
          (b[6] = n))
        : (n = b[6])
      let I = N && "mt-1"
      ;(b[7] !== M || b[8] !== I
        ? ((r = (0, p.A)("pt-0 pb-3 leading-normal", I, M)), (b[7] = M), (b[8] = I), (b[9] = r))
        : (r = b[9]),
        b[10] !== S ? ((o = { ...J.w, ...S }), (b[10] = S), (b[11] = o)) : (o = b[11]))
      let D = !v
      b[12] !== A || b[13] !== E || b[14] !== x || b[15] !== w || b[16] !== C || b[17] !== D
        ? ((l = (0, i.jsx)("textarea", {
            "aria-label": w,
            className:
              "col-start-1 col-end-2 row-start-1 row-end-2 w-full min-w-0 resize-none overflow-hidden border-none bg-transparent p-0 break-words whitespace-pre-wrap placeholder:[color:var(--oai-wb-text-tertiary)] focus:border-transparent focus:ring-0 focus:outline-hidden",
            disabled: D,
            maxLength: 240,
            name: "subject",
            onBlur: E,
            onChange: A,
            onCopy: ej,
            placeholder: C,
            rows: 1,
            value: x,
          })),
          (b[12] = A),
          (b[13] = E),
          (b[14] = x),
          (b[15] = w),
          (b[16] = C),
          (b[17] = D),
          (b[18] = l))
        : (l = b[18])
      let L = `${x} `
      return (
        b[19] !== L
          ? ((s = (0, i.jsx)("span", {
              className:
                "invisible col-start-1 col-end-2 row-start-1 row-end-2 min-w-0 p-0 break-words whitespace-pre-wrap",
              children: L,
            })),
            (b[19] = L),
            (b[20] = s))
          : (s = b[20]),
        b[21] !== l || b[22] !== s
          ? ((c = (0, i.jsxs)("div", { className: "grid", children: [l, s] })), (b[21] = l), (b[22] = s), (b[23] = c))
          : (c = b[23]),
        b[24] !== c || b[25] !== r || b[26] !== o
          ? ((d = (0, i.jsx)("div", { className: r, style: o, children: c })),
            (b[24] = c),
            (b[25] = r),
            (b[26] = o),
            (b[27] = d))
          : (d = b[27]),
        b[28] !== y
          ? ((u = (0, p.A)("mx-4 my-0! border-t! [border-color:var(--oai-wb-divider)]! md:mx-5", y)),
            (b[28] = y),
            (b[29] = u))
          : (u = b[29]),
        b[30] === Symbol.for("react.memo_cache_sentinel") ? ((m = { ...J.w }), (b[30] = m)) : (m = b[30]),
        b[31] !== u ? ((f = (0, i.jsx)("hr", { className: u, style: m })), (b[31] = u), (b[32] = f)) : (f = b[32]),
        b[33] !== d || b[34] !== f || b[35] !== n
          ? ((g = (0, i.jsxs)(i.Fragment, { children: [n, d, f] })), (b[33] = d), (b[34] = f), (b[35] = n), (b[36] = g))
          : (g = b[36]),
        g
      )
    }
    function ej(e) {
      return e.stopPropagation()
    }
    var eM = n("L8Yo")
    let eC = [],
      eS = {},
      eE = [
        "var(--color-chart-blue)",
        "var(--color-chart-green)",
        "var(--color-chart-yellow)",
        "var(--color-chart-orange)",
        "var(--color-chart-purple)",
        "var(--color-chart-red)",
      ],
      e_ = () => void 0,
      eA = () => eC
    function eN(e) {
      let t,
        n,
        r,
        l,
        s,
        c,
        d,
        u,
        m,
        p,
        f,
        g,
        v,
        h,
        x,
        w,
        y,
        k,
        j,
        C,
        S,
        E,
        _,
        A,
        N,
        I,
        D = (0, a.c)(90),
        {
          connectContactsPrompt: L,
          contacts: B,
          getContactsForQuery: R,
          isRecipientEditable: T,
          isSubjectEditable: P,
          metadata: O,
          onBlur: U,
          onRecipientChange: z,
          onRecipientMetadataChange: $,
          onSearch: V,
          onSubjectChange: F,
          renderSender: W,
          subjectKey: G,
        } = e,
        K = void 0 === B ? eS : B,
        Z = void 0 === R ? eA : R,
        J = void 0 === V ? e_ : V,
        Q = (0, b.A)(),
        Y = O?.bcc ?? "",
        X = O?.cc ?? "",
        ee = O?.recipient ?? ""
      D[0] !== Y || D[1] !== X || D[2] !== ee
        ? ((t = { bcc: Y, cc: X, recipient: ee }), (D[0] = Y), (D[1] = X), (D[2] = ee), (D[3] = t))
        : (t = D[3])
      let et = t
      D[4] === Symbol.for("react.memo_cache_sentinel") ? ((n = {}), (D[4] = n)) : (n = D[4])
      let [en, ei] = (0, o.useState)(n),
        ea = en.bcc?.source === et.bcc ? en.bcc.value : et.bcc,
        er = en.cc?.source === et.cc ? en.cc.value : et.cc,
        eo = en.recipient?.source === et.recipient ? en.recipient.value : et.recipient
      D[5] !== er || D[6] !== eo || D[7] !== ea
        ? ((r = { bcc: ea, cc: er, recipient: eo }), (D[5] = er), (D[6] = eo), (D[7] = ea), (D[8] = r))
        : (r = D[8])
      let el = r
      D[9] !== et
        ? ((l = (e, t) => {
            ei((n) => ({ ...n, [e]: { source: et[e], value: t } }))
          }),
          (D[9] = et),
          (D[10] = l))
        : (l = D[10])
      let es = l,
        ec = O?.subject ?? "",
        [ed, eu] = (0, o.useState)(null),
        em = ed?.key === G && ed?.source === ec ? ed.value : ec
      D[11] !== F || D[12] !== ec || D[13] !== G
        ? ((s = (e) => {
            ;(eu({ key: G, source: ec, value: e }), F?.(e))
          }),
          (D[11] = F),
          (D[12] = ec),
          (D[13] = G),
          (D[14] = s))
        : (s = D[14])
      let ep = s
      ;(D[15] !== Q
        ? ((c = Q.formatMessage({ id: "codex.writingBlock.email.recipient.field.bcc.label", defaultMessage: "Bcc" })),
          (D[15] = Q),
          (D[16] = c))
        : (c = D[16]),
        D[17] !== Q
          ? ((d = Q.formatMessage({
              id: "codex.writingBlock.email.recipient.toggle.bcc.label",
              defaultMessage: "Bcc",
            })),
            (D[17] = Q),
            (D[18] = d))
          : (d = D[18]),
        D[19] !== Q
          ? ((u = Q.formatMessage({ id: "codex.writingBlock.email.recipient.field.cc.label", defaultMessage: "Cc" })),
            (D[19] = Q),
            (D[20] = u))
          : (u = D[20]),
        D[21] !== Q
          ? ((m = Q.formatMessage({ id: "codex.writingBlock.email.recipient.toggle.cc.label", defaultMessage: "Cc" })),
            (D[21] = Q),
            (D[22] = m))
          : (m = D[22]),
        D[23] !== Q
          ? ((p = Q.formatMessage({ id: "codex.writingBlock.email.recipient.field.to.label", defaultMessage: "To" })),
            (D[23] = Q),
            (D[24] = p))
          : (p = D[24]),
        D[25] !== Q
          ? ((f = Q.formatMessage({
              id: "codex.writingBlock.email.recipient.empty.placeholder",
              defaultMessage: "Recipients",
            })),
            (D[25] = Q),
            (D[26] = f))
          : (f = D[26]),
        D[27] !== c || D[28] !== d || D[29] !== u || D[30] !== m || D[31] !== p || D[32] !== f
          ? ((g = { bcc: c, bccToggle: d, cc: u, ccToggle: m, recipient: p, recipientsPlaceholder: f }),
            (D[27] = c),
            (D[28] = d),
            (D[29] = u),
            (D[30] = m),
            (D[31] = p),
            (D[32] = f),
            (D[33] = g))
          : (g = D[33]))
      let ef = g
      D[34] !== Q
        ? ((v = Q.formatMessage({ id: "codex.writingBlock.email.subject.field.label", defaultMessage: "Subject" })),
          (D[34] = Q),
          (D[35] = v))
        : (v = D[35])
      let eg = v
      ;(D[36] !== Q
        ? ((h = Q.formatMessage({
            id: "codex.writingBlock.email.recipient.input.ariaLabel.to",
            defaultMessage: "To recipients",
          })),
          (D[36] = Q),
          (D[37] = h))
        : (h = D[37]),
        D[38] !== Q
          ? ((x = Q.formatMessage({
              id: "codex.writingBlock.email.recipient.input.ariaLabel.cc",
              defaultMessage: "Cc recipients",
            })),
            (D[38] = Q),
            (D[39] = x))
          : (x = D[39]),
        D[40] !== Q
          ? ((w = Q.formatMessage({
              id: "codex.writingBlock.email.recipient.input.ariaLabel.bcc",
              defaultMessage: "Bcc recipients",
            })),
            (D[40] = Q),
            (D[41] = w))
          : (w = D[41]),
        D[42] !== Q
          ? ((y = Q.formatMessage({
              id: "codex.writingBlock.email.recipient.contact.copy.ariaLabel.copied",
              defaultMessage: "Copied email address",
            })),
            (D[42] = Q),
            (D[43] = y))
          : (y = D[43]),
        D[44] !== Q
          ? ((k = Q.formatMessage({
              id: "codex.writingBlock.email.recipient.contact.copy.ariaLabel.action",
              defaultMessage: "Copy email address",
            })),
            (D[44] = Q),
            (D[45] = k))
          : (k = D[45]),
        D[46] !== Q
          ? ((j = Q.formatMessage({
              id: "codex.writingBlock.email.recipient.contact.avatar.ariaLabel",
              defaultMessage: "Profile avatar",
            })),
            (D[46] = Q),
            (D[47] = j))
          : (j = D[47]),
        D[48] !== h || D[49] !== x || D[50] !== w || D[51] !== y || D[52] !== k || D[53] !== j
          ? ((C = { recipient: h, cc: x, bcc: w, copiedEmail: y, copyEmail: k, recipientAvatar: j }),
            (D[48] = h),
            (D[49] = x),
            (D[50] = w),
            (D[51] = y),
            (D[52] = k),
            (D[53] = j),
            (D[54] = C))
          : (C = D[54]))
      let eb = C
      ;(D[55] !== Q
        ? ((S = (e) =>
            Q.formatMessage(
              {
                id: "codex.writingBlock.email.recipient.contact.remove.ariaLabel",
                defaultMessage: "Remove {recipient}",
              },
              { recipient: e },
            )),
          (D[55] = Q),
          (D[56] = S))
        : (S = D[56]),
        D[57] !== eb.bcc ||
        D[58] !== eb.cc ||
        D[59] !== eb.copiedEmail ||
        D[60] !== eb.copyEmail ||
        D[61] !== eb.recipient ||
        D[62] !== eb.recipientAvatar ||
        D[63] !== S
          ? ((E = {
              bccInput: eb.bcc,
              ccInput: eb.cc,
              copiedEmail: eb.copiedEmail,
              copyEmail: eb.copyEmail,
              recipientAvatar: eb.recipientAvatar,
              recipientInput: eb.recipient,
              removeRecipient: S,
            }),
            (D[57] = eb.bcc),
            (D[58] = eb.cc),
            (D[59] = eb.copiedEmail),
            (D[60] = eb.copyEmail),
            (D[61] = eb.recipient),
            (D[62] = eb.recipientAvatar),
            (D[63] = S),
            (D[64] = E))
          : (E = D[64]))
      let ev = T ? "tokenized" : "plain_text"
      D[65] === Symbol.for("react.memo_cache_sentinel")
        ? ((_ = {
            copied: (0, i.jsx)(M.I, { "aria-hidden": !1, asset: q.G }),
            copy: (0, i.jsx)(M.I, { "aria-hidden": !1, asset: H.r }),
            remove: (0, i.jsx)(eM.A, { className: "icon-sm" }),
          }),
          (D[65] = _))
        : (_ = D[65])
      let eh = !T
      return (
        D[66] !== U || D[67] !== z || D[68] !== $
          ? ((A = (e, t, n, i) => {
              ;(i && z?.(e, t), $?.(e, t, n, i), i && U?.())
            }),
            (D[66] = U),
            (D[67] = z),
            (D[68] = $),
            (D[69] = A))
          : (A = D[69]),
        D[70] !== L ||
        D[71] !== K ||
        D[72] !== Z ||
        D[73] !== es ||
        D[74] !== J ||
        D[75] !== ef ||
        D[76] !== el ||
        D[77] !== W ||
        D[78] !== E ||
        D[79] !== ev ||
        D[80] !== eh ||
        D[81] !== A
          ? ((N = (0, i.jsx)(ey, {
              ariaLabels: E,
              avatarFallbackColors: eE,
              connectContactsPrompt: L,
              contacts: K,
              displayMode: ev,
              getContactsForQuery: Z,
              icons: _,
              isEditingDisabled: eh,
              labels: ef,
              onCopyEmail: eI,
              onMetadataChange: A,
              onSearch: J,
              onValueChange: es,
              renderSender: W,
              values: el,
            })),
            (D[70] = L),
            (D[71] = K),
            (D[72] = Z),
            (D[73] = es),
            (D[74] = J),
            (D[75] = ef),
            (D[76] = el),
            (D[77] = W),
            (D[78] = E),
            (D[79] = ev),
            (D[80] = eh),
            (D[81] = A),
            (D[82] = N))
          : (N = D[82]),
        D[83] !== ep || D[84] !== P || D[85] !== U || D[86] !== em || D[87] !== eg || D[88] !== N
          ? ((I = (0, i.jsx)(ek, {
              isSubjectEditable: P,
              onBlur: U,
              onSubjectChange: ep,
              recipientClassName: "ps-4 pe-4 sm:ps-5 md:pe-5",
              recipientFields: N,
              subject: em,
              subjectClassName: "ps-4 pe-3 sm:ps-5 sm:pe-2 md:pe-10",
              subjectLabel: eg,
              subjectPlaceholder: eg,
            })),
            (D[83] = ep),
            (D[84] = P),
            (D[85] = U),
            (D[86] = em),
            (D[87] = eg),
            (D[88] = N),
            (D[89] = I))
          : (I = D[89]),
        I
      )
    }
    function eI(e, t) {
      return (0, B.lW)(e, t)
    }
    var eD = n("ixaN"),
      eL = n("wD9O"),
      eB = n("hdt5")
    function eR(e) {
      let t,
        n,
        r,
        l,
        s,
        c,
        d,
        u,
        m,
        p,
        f,
        g,
        b,
        v,
        h,
        x,
        w,
        y,
        k = (0, a.c)(43),
        { editorView: j, suggestion: M } = e,
        C = (0, eL.dz)(),
        S = (0, o.useRef)(null)
      ;(k[0] !== M.mode
        ? ((t = () => {
            "picker" === M.mode && S.current?.focus()
          }),
          (n = [M.mode]),
          (k[0] = M.mode),
          (k[1] = t),
          (k[2] = n))
        : ((t = k[1]), (n = k[2])),
        (0, o.useEffect)(t, n),
        k[3] !== j || k[4] !== M.from
          ? ((r = {
              contextElement: j.dom,
              getBoundingClientRect() {
                if (!j.isDestroyed)
                  try {
                    let { left: e, bottom: t } = j.coordsAtPos(M.from)
                    return DOMRect.fromRect({ x: e, y: t })
                  } catch {}
                return j.dom.getBoundingClientRect()
              },
            }),
            (k[3] = j),
            (k[4] = M.from),
            (k[5] = r))
          : (r = k[5]))
      let E = r
      ;(k[6] !== E ? ((l = { reference: E }), (k[6] = E), (k[7] = l)) : (l = k[7]),
        k[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, er.cY)(8)),
            (c = (0, er.UU)({ padding: 8 })),
            (d = (0, er.BN)({ padding: 8 })),
            (k[8] = s),
            (k[9] = c),
            (k[10] = d))
          : ((s = k[8]), (c = k[9]), (d = k[10])),
        k[11] !== C
          ? ((u = (0, er.Ej)({
              padding: 8,
              apply(e) {
                let { availableHeight: t, availableWidth: n, elements: i } = e
                ;((i.floating.style.maxWidth = `${n}px`),
                  i.floating.style.setProperty("--autocomplete-overlay-available-height", `${t / C}px`))
              },
            })),
            (k[11] = C),
            (k[12] = u))
          : (u = k[12]),
        k[13] !== u ? ((m = [s, c, d, u]), (k[13] = u), (k[14] = m)) : (m = k[14]))
      let _ = !j.isDestroyed
      k[15] !== _ || k[16] !== l || k[17] !== m
        ? ((p = { elements: l, middleware: m, open: _, placement: "bottom-start", whileElementsMounted: eo.ll }),
          (k[15] = _),
          (k[16] = l),
          (k[17] = m),
          (k[18] = p))
        : (p = k[18])
      let { floatingStyles: A, refs: N } = (0, er.we)(p),
        { setFloating: I } = N
      if (j.isDestroyed) return null
      let D = 1 !== C ? C : void 0
      return (
        k[19] !== D ? ((f = { zoom: D }), (k[19] = D), (k[20] = f)) : (f = k[20]),
        k[21] === Symbol.for("react.memo_cache_sentinel") ? ((g = { emoji: {} }), (k[21] = g)) : (g = k[21]),
        k[22] !== j ? ((b = () => (0, eD.HU)(j)), (k[22] = j), (k[23] = b)) : (b = k[23]),
        k[24] !== j || k[25] !== M
          ? ((v = (e) => {
              "emoji" !== e.kind || j.isDestroyed || (j.focus(), (0, eD.te)(j, e.value, M))
            }),
            (k[24] = j),
            (k[25] = M),
            (k[26] = v))
          : (v = k[26]),
        k[27] !== j.dom || k[28] !== M.mode || k[29] !== M.query || k[30] !== b || k[31] !== v
          ? ((h = (0, i.jsx)(
              eB.c,
              { capabilities: g, keyboardTarget: j.dom, inputRef: S, query: M.query, onDismiss: b, onSelect: v },
              M.mode,
            )),
            (k[27] = j.dom),
            (k[28] = M.mode),
            (k[29] = M.query),
            (k[30] = b),
            (k[31] = v),
            (k[32] = h))
          : (h = k[32]),
        k[33] !== f || k[34] !== h
          ? ((x = (0, i.jsx)("div", { style: f, children: h })), (k[33] = f), (k[34] = h), (k[35] = x))
          : (x = k[35]),
        k[36] !== A || k[37] !== I || k[38] !== x
          ? ((w = (0, i.jsx)("div", {
              ref: I,
              className: "z-50",
              "data-writing-block-emoji-picker": !0,
              style: A,
              children: x,
            })),
            (k[36] = A),
            (k[37] = I),
            (k[38] = x),
            (k[39] = w))
          : (w = k[39]),
        k[40] !== j.dom.ownerDocument.body || k[41] !== w
          ? ((y = (0, el.createPortal)(w, j.dom.ownerDocument.body)),
            (k[40] = j.dom.ownerDocument.body),
            (k[41] = w),
            (k[42] = y))
          : (y = k[42]),
        y
      )
    }
    var eT = n("Vsx4"),
      eP = n("XB5P"),
      eO = n("f6KK"),
      eU = n("H5Qk"),
      ez = n("ygO2"),
      e$ = n("jqmc"),
      eV = n("RhJk"),
      eF = n("uuN8")
    function eW(e) {
      let t,
        n,
        r,
        o,
        l,
        s,
        c,
        d,
        u,
        m,
        p,
        f,
        g,
        h,
        x,
        w,
        y = (0, a.c)(50),
        { editorView: j, link: S, onEdit: E } = e,
        _ = (0, b.A)()
      ;(y[0] !== j.state.doc || y[1] !== S.from || y[2] !== S.to
        ? ((t = j.state.doc.textBetween(S.from, S.to)),
          (y[0] = j.state.doc),
          (y[1] = S.from),
          (y[2] = S.to),
          (y[3] = t))
        : (t = y[3]),
        y[4] !== j.state.doc || y[5] !== S.from || y[6] !== S.href || y[7] !== S.to || y[8] !== t
          ? ((n = t === S.href),
            j.state.doc.nodesBetween(S.from, S.to, (e) => {
              n = n || e.marks.some(eK)
            }),
            (y[4] = j.state.doc),
            (y[5] = S.from),
            (y[6] = S.href),
            (y[7] = S.to),
            (y[8] = t),
            (y[9] = n))
          : (n = y[9]),
        y[10] !== S.href
          ? ((r = S.href.length > 34 ? `${S.href.slice(0, 34)}\u{2026}` : S.href), (y[10] = S.href), (y[11] = r))
          : (r = y[11]))
      let A = r
      return (
        y[12] !== j ||
        y[13] !== _ ||
        y[14] !== n ||
        y[15] !== S.from ||
        y[16] !== S.href ||
        y[17] !== S.to ||
        y[18] !== A ||
        y[19] !== E
          ? ((o =
              !n &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)("span", {
                    className: "max-w-56 truncate px-2 text-xs text-secondary select-none",
                    title: S.href,
                    children: A,
                  }),
                  (0, i.jsx)(ez.$, {
                    color: "ghostActive",
                    size: "toolbar",
                    "aria-label": _.formatMessage({
                      id: "codex.writingBlock.format.editExistingLink",
                      defaultMessage: "Edit link",
                    }),
                    uniform: !0,
                    onClick: E,
                    children: (0, i.jsx)(C.Npl, {}),
                  }),
                  (0, i.jsx)(ez.$, {
                    color: "ghostActive",
                    size: "toolbar",
                    "aria-label": _.formatMessage({
                      id: "codex.writingBlock.format.removeLink",
                      defaultMessage: "Remove link",
                    }),
                    uniform: !0,
                    onClick: () => {
                      let e = j.state.schema.marks.link
                      null != e && (j.dispatch(j.state.tr.removeMark(S.from, S.to, e)), j.focus())
                    },
                    children: (0, i.jsx)(M.I, { asset: eV.P }),
                  }),
                  (0, i.jsx)("div", { "aria-hidden": !0, className: "mx-1 h-3 w-px shrink-0 bg-border" }),
                ],
              })),
            (y[12] = j),
            (y[13] = _),
            (y[14] = n),
            (y[15] = S.from),
            (y[16] = S.href),
            (y[17] = S.to),
            (y[18] = A),
            (y[19] = E),
            (y[20] = o))
          : (o = y[20]),
        y[21] !== S.from || y[22] !== S.href || y[23] !== S.to
          ? ((l = JSON.stringify([S.href, S.from, S.to])),
            (y[21] = S.from),
            (y[22] = S.href),
            (y[23] = S.to),
            (y[24] = l))
          : (l = y[24]),
        y[25] !== _
          ? ((s = _.formatMessage({ id: "codex.writingBlock.format.copyLink", defaultMessage: "Copy link" })),
            (y[25] = _),
            (y[26] = s))
          : (s = y[26]),
        y[27] !== _
          ? ((c = _.formatMessage({ id: "codex.writingBlock.format.copyLinkLabel", defaultMessage: "Copy" })),
            (y[27] = _),
            (y[28] = c))
          : (c = y[28]),
        y[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = { copy: (0, i.jsx)(C.R3B, {}), copied: (0, i.jsx)(C.ALZ, {}) }), (y[29] = d))
          : (d = y[29]),
        y[30] !== S.href ? ((u = (e) => (0, B.lW)(S.href, e)), (y[30] = S.href), (y[31] = u)) : (u = y[31]),
        y[32] !== l || y[33] !== s || y[34] !== c || y[35] !== u
          ? ((m = (0, i.jsx)(eF.i, { ariaLabel: s, buttonText: c, icons: d, onCopy: u, renderButton: eG }, l)),
            (y[32] = l),
            (y[33] = s),
            (y[34] = c),
            (y[35] = u),
            (y[36] = m))
          : (m = y[36]),
        y[37] !== _
          ? ((p = _.formatMessage({ id: "codex.writingBlock.format.openLink", defaultMessage: "Open link" })),
            (y[37] = _),
            (y[38] = p))
          : (p = y[38]),
        y[39] !== S.href
          ? ((f = (e) => {
              ;(0, k.PQ)({ event: e, href: S.href, initiator: "open_in_browser_bridge" })
            }),
            (y[39] = S.href),
            (y[40] = f))
          : (f = y[40]),
        y[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, i.jsx)(C.GRR, {})),
            (h = (0, i.jsx)(v.A, { id: "codex.writingBlock.format.openLinkLabel", defaultMessage: "Open" })),
            (y[41] = g),
            (y[42] = h))
          : ((g = y[41]), (h = y[42])),
        y[43] !== p || y[44] !== f
          ? ((x = (0, i.jsxs)(ez.$, {
              color: "ghostActive",
              size: "toolbar",
              "aria-label": p,
              onClick: f,
              children: [g, h],
            })),
            (y[43] = p),
            (y[44] = f),
            (y[45] = x))
          : (x = y[45]),
        y[46] !== x || y[47] !== o || y[48] !== m
          ? ((w = (0, i.jsxs)(i.Fragment, { children: [o, m, x] })), (y[46] = x), (y[47] = o), (y[48] = m), (y[49] = w))
          : (w = y[49]),
        w
      )
    }
    function eG(e) {
      return (0, i.jsx)(ez.$, { ...e, color: "ghostActive", size: "toolbar" })
    }
    function eK(e) {
      return "link" === e.type.name && !0 === e.attrs.isAutolink
    }
    function eq(e) {
      let t,
        n,
        l,
        s,
        c,
        d,
        u,
        p,
        f,
        g,
        h,
        x,
        y,
        k,
        j,
        M,
        S,
        E,
        _,
        A,
        N,
        I,
        D = (0, a.c)(92),
        {
          editable: L,
          editorView: B,
          isEditSelectionLoading: R,
          isOpenLinkModifierPressed: T,
          onAskForChanges: P,
          onCancelEditSelection: O,
          onEditSelection: U,
          onEditSelectionOpenChange: z,
          proseMirrorStore: $,
          trailingActions: V,
        } = e,
        F = void 0 === L || L,
        W = void 0 !== R && R,
        G = (0, b.A)(),
        K = (0, eL.dz)(),
        [H, Z] = (0, o.useState)("actions"),
        [J, Q] = (0, o.useState)(""),
        [Y, X] = (0, o.useState)(null),
        [ee, et] = (0, o.useState)(!0),
        en = (0, r.iJ)($) ?? null
      D[0] !== en ? ((t = (0, m.Bp)(en)), (D[0] = en), (D[1] = t)) : (t = D[1])
      let ei = t
      D[2] !== ei?.from || D[3] !== ei?.to || D[4] !== Y || D[5] !== en?.from || D[6] !== en?.to
        ? ((n = Y ?? { from: ei?.from ?? en?.from, to: ei?.to ?? en?.to }),
          (D[2] = ei?.from),
          (D[3] = ei?.to),
          (D[4] = Y),
          (D[5] = en?.from),
          (D[6] = en?.to),
          (D[7] = n))
        : (n = D[7])
      let { from: ea, to: es } = n,
        ec = null != ea && null != es,
        ed = ee && !B.isDestroyed && ec && ea !== es
      D[8] !== B || D[9] !== ea || D[10] !== ec || D[11] !== es
        ? ((l = {
            contextElement: B.dom,
            getBoundingClientRect() {
              if (ec && !B.isDestroyed)
                try {
                  let e = B.coordsAtPos(ea),
                    t = B.coordsAtPos(es),
                    n = Math.min(e.left, t.left),
                    i = Math.max(e.right, t.right),
                    a = Math.min(e.top, t.top),
                    r = Math.max(e.bottom, t.bottom)
                  return DOMRect.fromRect({ height: r - a, width: i - n, x: n, y: a })
                } catch {}
              return B.dom.getBoundingClientRect()
            },
          }),
          (D[8] = B),
          (D[9] = ea),
          (D[10] = ec),
          (D[11] = es),
          (D[12] = l))
        : (l = D[12])
      let eu = l
      ;(D[13] !== eu ? ((s = { reference: eu }), (D[13] = eu), (D[14] = s)) : (s = D[14]),
        D[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = [
              (0, er.cY)(8),
              (0, er.UU)({ padding: 8 }),
              (0, er.BN)({ padding: 8 }),
              (0, er.Ej)({
                padding: 8,
                apply(e) {
                  let { availableWidth: t, elements: n } = e
                  n.floating.style.maxWidth = `${t}px`
                },
              }),
            ]),
            (D[15] = c))
          : (c = D[15]),
        D[16] !== ed || D[17] !== s
          ? ((d = { elements: s, middleware: c, open: ed, placement: "top", whileElementsMounted: eo.ll }),
            (D[16] = ed),
            (D[17] = s),
            (D[18] = d))
          : (d = D[18]))
      let { floatingStyles: em, refs: ep } = (0, er.we)(d),
        { floating: ef, setFloating: eg } = ep
      D[19] !== B || D[20] !== H || D[21] !== z
        ? ((u = (e) => {
            ;("edit" === H && z?.(!1), X(null), Q(""), Z("actions"), (void 0 === e || e) && !B.isDestroyed && B.focus())
          }),
          (D[19] = B),
          (D[20] = H),
          (D[21] = z),
          (D[22] = u))
        : (u = D[22])
      let eb = u
      D[23] !== eb || D[24] !== H || D[25] !== O
        ? ((p = (e) => {
            ;("edit" === H && O?.(), eb(e))
          }),
          (D[23] = eb),
          (D[24] = H),
          (D[25] = O),
          (D[26] = p))
        : (p = D[26])
      let ev = p
      D[27] !== ef.current
        ? ((f = (e) => ef.current?.contains(e) === !0 || (e instanceof Element && null != e.closest('[role="menu"]'))),
          (D[27] = ef.current),
          (D[28] = f))
        : (f = D[28])
      let eh = f
      D[29] !== ev || D[30] !== B.dom || D[31] !== eh
        ? ((g = (e) => {
            ;(e instanceof Node && (B.dom.contains(e) || eh(e))) || (ev(!1), et(!1))
          }),
          (D[29] = ev),
          (D[30] = B.dom),
          (D[31] = eh),
          (D[32] = g))
        : (g = D[32])
      let ex = g
      D[33] !== ex
        ? ((h = (e) => {
            ex(e.relatedTarget)
          }),
          (D[33] = ex),
          (D[34] = h))
        : (h = D[34])
      let ew = (0, o.useEffectEvent)(h)
      D[35] !== ev || D[36] !== eh || D[37] !== H
        ? ((x = (e) => {
            "actions" === H || !(e.target instanceof Node) || eh(e.target) || ev(!1)
          }),
          (D[35] = ev),
          (D[36] = eh),
          (D[37] = H),
          (D[38] = x))
        : (x = D[38])
      let ey = (0, o.useEffectEvent)(x)
      if (
        (D[39] !== B.dom || D[40] !== ew || D[41] !== ey
          ? ((y = () => {
              let e = (e) => {
                  ew(e)
                },
                t = (e) => {
                  ey(e)
                },
                n = () => et(!0),
                i = B.dom.ownerDocument
              return (
                B.dom.addEventListener("focusout", e),
                B.dom.addEventListener("focusin", n),
                i.addEventListener("pointerdown", t),
                () => {
                  ;(B.dom.removeEventListener("focusout", e),
                    B.dom.removeEventListener("focusin", n),
                    i.removeEventListener("pointerdown", t))
                }
              )
            }),
            (D[39] = B.dom),
            (D[40] = ew),
            (D[41] = ey),
            (D[42] = y))
          : (y = D[42]),
        D[43] !== B ? ((k = [B]), (D[43] = B), (D[44] = k)) : (k = D[44]),
        (0, o.useEffect)(y, k),
        !ed || ("actions" === H && null != ei && void 0 !== T && T))
      )
        return null
      D[45] !== ei?.href || D[46] !== ea || D[47] !== z || D[48] !== es
        ? ((j = (e) => {
            ;(X({ from: ea, to: es }), Q("link" === e ? (ei?.href ?? "") : ""), Z(e), "edit" === e && z?.(!0))
          }),
          (D[45] = ei?.href),
          (D[46] = ea),
          (D[47] = z),
          (D[48] = es),
          (D[49] = j))
        : (j = D[49])
      let ek = j,
        ej = "link" === H,
        eM = ej ? eY : eQ,
        eC = !ej && W
      D[50] !== eM || D[51] !== G || D[52] !== eC
        ? ((M = G.formatMessage(eC ? eJ.cancelEdit : eM.submit)), (D[50] = eM), (D[51] = G), (D[52] = eC), (D[53] = M))
        : (M = D[53])
      let eS = M
      D[54] !== ex ? ((S = (e) => ex(e.relatedTarget)), (D[54] = ex), (D[55] = S)) : (S = D[55])
      let eE = 1 !== K ? K : void 0
      return (
        D[56] !== eE ? ((E = { zoom: eE }), (D[56] = eE), (D[57] = E)) : (E = D[57]),
        D[58] !== ei ||
        D[59] !== eb ||
        D[60] !== ev ||
        D[61] !== F ||
        D[62] !== B ||
        D[63] !== ea ||
        D[64] !== eM ||
        D[65] !== G ||
        D[66] !== W ||
        D[67] !== ej ||
        D[68] !== eC ||
        D[69] !== H ||
        D[70] !== P ||
        D[71] !== O ||
        D[72] !== U ||
        D[73] !== z ||
        D[74] !== ek ||
        D[75] !== en?.ranges ||
        D[76] !== eS ||
        D[77] !== es ||
        D[78] !== V ||
        D[79] !== J
          ? ((_ =
              "actions" !== H && F
                ? (0, i.jsxs)("form", {
                    "aria-busy": eC,
                    className:
                      "pointer-events-auto flex w-96 max-w-full items-center gap-1.5 rounded-full border border-default bg-surface p-1 ps-3.5 font-sans shadow-lg",
                    onKeyDown: (e) => {
                      ;(e.stopPropagation(),
                        "Escape" !== e.key || e.nativeEvent.isComposing || (e.preventDefault(), ev(!0)))
                    },
                    onSubmit: (e) => {
                      e.preventDefault()
                      let t = J.trim()
                      if (!t || eC) return
                      if (!ej) {
                        ;(z?.(!0),
                          U?.(t, { from: ea, to: es }).then((e) => {
                            e && !B.isDestroyed && eb()
                          }))
                        return
                      }
                      let n = (0, eT.xz)(t),
                        i = B.state.schema.marks.link
                      null != n &&
                        null != i &&
                        (B.dispatch(
                          B.state.tr
                            .setSelection(eO.U3.create(B.state.doc, ea, es))
                            .removeMark(ea, es, i)
                            .addMark(ea, es, i.create({ href: n })),
                        ),
                        eb())
                    },
                    children: [
                      (0, i.jsx)("input", {
                        "aria-label": G.formatMessage(eM.label),
                        autoComplete: "off",
                        autoFocus: !0,
                        className:
                          "min-w-0 flex-1 bg-transparent text-sm text-default outline-none placeholder:text-codex-description",
                        name: eM.name,
                        placeholder: G.formatMessage(eM.placeholder),
                        required: !0,
                        readOnly: eC,
                        value: J,
                        onChange: (e) => Q(e.target.value),
                      }),
                      (0, i.jsx)(ez.$, {
                        "aria-label": eS,
                        color: "primary",
                        disabled: !W && 0 === J.trim().length,
                        onClick: eC
                          ? (e) => {
                              ;(e.preventDefault(), O?.())
                            }
                          : void 0,
                        size: "composerSm",
                        type: eC ? "button" : "submit",
                        uniform: !0,
                        children: eC ? (0, i.jsx)(C.Gmf, {}) : (0, i.jsx)(C.npO, {}),
                      }),
                    ],
                  })
                : (0, i.jsxs)(e$.iU, {
                    variant: F ? "formatting" : "segmented",
                    children: [
                      !F && V,
                      F && null != ei && (0, i.jsx)(eW, { editorView: B, link: ei, onEdit: () => ek("link") }),
                      F &&
                        null == ei &&
                        (0, i.jsxs)(i.Fragment, {
                          children: [
                            null != P &&
                              (0, i.jsx)(ez.$, {
                                color: "ghostActive",
                                size: "formatToolbar",
                                onClick: () => {
                                  ;(B.dispatch(B.state.tr.setSelection(eO.U3.create(B.state.doc, ea, es))), P(B))
                                },
                                children: (0, i.jsx)(v.A, {
                                  id: "codex.writingBlock.format.askForChanges",
                                  defaultMessage: "Ask for changes",
                                }),
                              }),
                            null == P &&
                              null != U &&
                              (0, i.jsx)(ez.$, {
                                color: "ghostActive",
                                size: "formatToolbar",
                                onClick: () => ek("edit"),
                                children: (0, i.jsx)(v.A, {
                                  id: "codex.writingBlock.format.askForSelectionEdit",
                                  defaultMessage: "Ask for changes",
                                }),
                              }),
                            (null != P || null != U) &&
                              (0, i.jsx)("div", { "aria-hidden": !0, className: "mx-1 h-3 w-px shrink-0 bg-border" }),
                            (0, i.jsx)(m.uL, {
                              actions: ["link", "bold", "italic"],
                              editorView: B,
                              labels: {
                                bold: G.formatMessage({ id: "codex.writingBlock.format.bold", defaultMessage: "Bold" }),
                                code: G.formatMessage({ id: "codex.writingBlock.format.code", defaultMessage: "Code" }),
                                italic: G.formatMessage({
                                  id: "codex.writingBlock.format.italic",
                                  defaultMessage: "Italic",
                                }),
                                link: G.formatMessage({ id: "codex.writingBlock.format.link", defaultMessage: "Link" }),
                              },
                              onEditLink: () => ek("link"),
                              ranges: en?.ranges,
                              renderAction: eZ,
                              trailingActions: (0, i.jsxs)(i.Fragment, {
                                children: [
                                  (0, i.jsx)(m.ji, {
                                    editorView: B,
                                    labels: {
                                      checklist: G.formatMessage({
                                        id: "codex.writingBlock.format.textStyle.checklist",
                                        defaultMessage: "Checklist",
                                      }),
                                      heading1: G.formatMessage({
                                        id: "codex.writingBlock.format.textStyle.heading1",
                                        defaultMessage: "Heading 1",
                                      }),
                                      heading2: G.formatMessage({
                                        id: "codex.writingBlock.format.textStyle.heading2",
                                        defaultMessage: "Heading 2",
                                      }),
                                      heading3: G.formatMessage({
                                        id: "codex.writingBlock.format.textStyle.heading3",
                                        defaultMessage: "Heading 3",
                                      }),
                                      orderedList: G.formatMessage({
                                        id: "codex.writingBlock.format.textStyle.numberedList",
                                        defaultMessage: "Numbered list",
                                      }),
                                      paragraph: G.formatMessage({
                                        id: "codex.writingBlock.format.textStyle.text",
                                        defaultMessage: "Text",
                                      }),
                                      unorderedList: G.formatMessage({
                                        id: "codex.writingBlock.format.textStyle.bulletedList",
                                        defaultMessage: "Bulleted list",
                                      }),
                                    },
                                    renderMenu: (e) => {
                                      let { activeStyle: t, options: n } = e
                                      return (0, i.jsx)(w.Ab, {
                                        align: "start",
                                        contentWidth: "menuBounded",
                                        onOpenChange: (e) => {
                                          X(e ? { from: ea, to: es } : null)
                                        },
                                        triggerButton: (0, i.jsxs)(ez.$, {
                                          "aria-label": G.formatMessage({
                                            id: "codex.writingBlock.format.textStyles",
                                            defaultMessage: "Text styles",
                                          }),
                                          color: "ghostActive",
                                          size: "formatToolbar",
                                          onMouseDown: eH,
                                          children: [n.find((e) => e.style === t)?.label, (0, i.jsx)(C.IIN, {})],
                                        }),
                                        children: n.map((e) => {
                                          let { isActive: t, label: n, onSelect: a, style: r } = e
                                          return (0, i.jsx)(
                                            w.ms.Item,
                                            {
                                              "aria-checked": t,
                                              rightIconAsset: t ? q.G : void 0,
                                              role: "menuitemradio",
                                              onSelect: () => {
                                                ;(B.dispatch(
                                                  B.state.tr.setSelection(eO.U3.create(B.state.doc, ea, es)),
                                                ),
                                                  a())
                                              },
                                              children: n,
                                            },
                                            r,
                                          )
                                        }),
                                      })
                                    },
                                  }),
                                  V,
                                ],
                              }),
                            }),
                          ],
                        }),
                    ],
                  })),
            (D[58] = ei),
            (D[59] = eb),
            (D[60] = ev),
            (D[61] = F),
            (D[62] = B),
            (D[63] = ea),
            (D[64] = eM),
            (D[65] = G),
            (D[66] = W),
            (D[67] = ej),
            (D[68] = eC),
            (D[69] = H),
            (D[70] = P),
            (D[71] = O),
            (D[72] = U),
            (D[73] = z),
            (D[74] = ek),
            (D[75] = en?.ranges),
            (D[76] = eS),
            (D[77] = es),
            (D[78] = V),
            (D[79] = J),
            (D[80] = _))
          : (_ = D[80]),
        D[81] !== E || D[82] !== _
          ? ((A = (0, i.jsx)("div", { style: E, children: _ })), (D[81] = E), (D[82] = _), (D[83] = A))
          : (A = D[83]),
        D[84] !== em || D[85] !== eg || D[86] !== S || D[87] !== A
          ? ((N = (0, i.jsx)("div", { ref: eg, className: "z-50", style: em, onBlur: S, children: A })),
            (D[84] = em),
            (D[85] = eg),
            (D[86] = S),
            (D[87] = A),
            (D[88] = N))
          : (N = D[88]),
        D[89] !== B.dom.ownerDocument.body || D[90] !== N
          ? ((I = (0, el.createPortal)(N, B.dom.ownerDocument.body)),
            (D[89] = B.dom.ownerDocument.body),
            (D[90] = N),
            (D[91] = I))
          : (I = D[91]),
        I
      )
    }
    function eH(e) {
      return e.preventDefault()
    }
    function eZ(e) {
      let { action: t, isActive: n, label: a, onClick: r } = e
      return (0, i.jsxs)(ez.$, {
        "aria-label": a,
        "aria-pressed": n,
        color: n ? "accentSubtle" : "ghostActive",
        size: "formatToolbarIcon",
        onClick: r,
        children: [
          "link" === t && (0, i.jsx)(C.ibM, {}),
          "bold" === t && (0, i.jsx)(M.I, { asset: eP.a }),
          "italic" === t && (0, i.jsx)(C.rDm, {}),
        ],
      })
    }
    let eJ = (0, eU.YK)({
        saveLink: { id: "codex.writingBlock.format.saveLink", defaultMessage: "Save link" },
        cancelEdit: { id: "codex.writingBlock.format.cancelEdit", defaultMessage: "Cancel" },
        submitEdit: { id: "codex.writingBlock.format.submitEdit", defaultMessage: "Submit edit instruction" },
        linkInput: { id: "codex.writingBlock.format.linkInput", defaultMessage: "Link URL" },
        editInput: { id: "codex.writingBlock.format.editInput", defaultMessage: "Edit instruction" },
        linkPlaceholder: { id: "codex.writingBlock.format.linkPlaceholder", defaultMessage: "Paste a link\u2026" },
        editPlaceholder: { id: "codex.writingBlock.format.editPlaceholder", defaultMessage: "Describe the edit\u2026" },
      }),
      eQ = { name: "writing-block-edit", label: eJ.editInput, placeholder: eJ.editPlaceholder, submit: eJ.submitEdit },
      eY = { name: "writing-block-link", label: eJ.linkInput, placeholder: eJ.linkPlaceholder, submit: eJ.saveLink }
    var eX = n("jAmA"),
      e0 = n("hMk6")
    function e1(e) {
      let t,
        n,
        r,
        l,
        s,
        c,
        d,
        u,
        m,
        f,
        g,
        b,
        v,
        h,
        x,
        w = (0, a.c)(70),
        {
          dispatch: y,
          labels: k,
          state: j,
          classNames: M,
          disabledOptionIds: C,
          floatingRef: S,
          style: E,
          unstyled: _,
        } = e,
        A = void 0 !== _ && _,
        N = (0, o.useRef)(null)
      w[0] !== j ? ((t = (0, eX.D5)(j)), (w[0] = j), (w[1] = t)) : (t = w[1])
      let I = t
      ;(j?.visibleOptionIds,
        w[2] !== j?.visibleOptionIds
          ? ((n = j?.visibleOptionIds ?? []), (w[2] = j?.visibleOptionIds), (w[3] = n))
          : (n = w[3]))
      let D = n,
        L = j?.highlightedOptionId ?? null
      w[4] !== C ? ((r = new Set(C)), (w[4] = C), (w[5] = r)) : (r = w[5])
      let B = r
      w[6] === Symbol.for("react.memo_cache_sentinel") ? ((l = new Map((0, e0.Lc)().map(e5))), (w[6] = l)) : (l = w[6])
      let R = l
      w[7] !== L ? ((s = null == L ? null : R.get(L)), (w[7] = L), (w[8] = s)) : (s = w[8])
      let T = s
      w[9] !== B || w[10] !== T?.disabled || w[11] !== L || w[12] !== D
        ? ((c =
            null == L || T?.disabled === !0 || B.has(L)
              ? (D.find((e) => {
                  let t = R.get(e)
                  return t?.disabled !== !0 && !B.has(e)
                }) ?? null)
              : L),
          (w[9] = B),
          (w[10] = T?.disabled),
          (w[11] = L),
          (w[12] = D),
          (w[13] = c))
        : (c = w[13])
      let P = c
      if (w[14] !== D) {
        let e
        ;(w[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (e) => {
              let t = R.get(e)
              return null == t ? [] : [t]
            }),
            (w[16] = e))
          : (e = w[16]),
          (d = D.flatMap(e)),
          (w[14] = D),
          (w[15] = d))
      } else d = w[15]
      let O = d
      w[17] !== y
        ? ((u = () => {
            y({ type: "close" })
          }),
          (w[17] = y),
          (w[18] = u))
        : (u = w[18])
      let U = u
      w[19] !== y
        ? ((m = (e) => {
            y({ type: "highlight", commandId: e })
          }),
          (w[19] = y),
          (w[20] = m))
        : (m = w[20])
      let z = m
      w[21] !== y
        ? ((f = (e) => {
            y({ type: "execute", commandId: e })
          }),
          (w[21] = y),
          (w[22] = f))
        : (f = w[22])
      let $ = f
      if (
        (w[23] !== U || w[24] !== I || w[25] !== O.length
          ? ((g = () => {
              I && 0 === O.length && U()
            }),
            (b = [U, I, O.length]),
            (w[23] = U),
            (w[24] = I),
            (w[25] = O.length),
            (w[26] = g),
            (w[27] = b))
          : ((g = w[26]), (b = w[27])),
        (0, o.useEffect)(g, b),
        w[28] !== U ||
        w[29] !== B ||
        w[30] !== y ||
        w[31] !== $ ||
        w[32] !== z ||
        w[33] !== P ||
        w[34] !== I ||
        w[35] !== D
          ? ((v = () => {
              if (!I) return
              let e = N.current?.ownerDocument,
                t = e?.defaultView,
                n = t?.Node
              if (null == e || null == t || null == n) return
              let i = (e) => {
                  if (e.isComposing || 229 === e.keyCode) return
                  if ("Escape" === e.key) {
                    ;(e.preventDefault(), e.stopPropagation(), U())
                    return
                  }
                  if ("ArrowUp" === e.key || "ArrowDown" === e.key) {
                    ;(e.preventDefault(), e.stopPropagation())
                    let t = N.current
                    if (null != t && e.target instanceof n && t.contains(e.target)) {
                      let n = Array.from(t.querySelectorAll('button[role="menuitem"]:not(:disabled)')),
                        i = n.findIndex((t) => t.contains(e.target))
                      if (n.length > 0) {
                        let t = "ArrowUp" === e.key ? -1 : 1,
                          a = i >= 0 ? (i + t + n.length) % n.length : "ArrowUp" === e.key ? n.length - 1 : 0
                        n[a]?.focus()
                        return
                      }
                    }
                    let i = D.filter((e) => {
                      let t = R.get(e)
                      return t?.disabled !== !0 && !B.has(e)
                    })
                    if (i.length !== D.length) {
                      if (0 === i.length) return
                      let t = null == P ? -1 : i.indexOf(P),
                        n = "ArrowUp" === e.key ? -1 : 1,
                        a = t >= 0 ? (t + n + i.length) % i.length : "ArrowUp" === e.key ? i.length - 1 : 0
                      z(i[a])
                      return
                    }
                    y({ type: "navigate", direction: "ArrowUp" === e.key ? "previous" : "next" })
                    return
                  }
                  if ("Enter" !== e.key) return
                  let t = N.current
                  ;(null != t && e.target instanceof n && t.contains(e.target)) ||
                    (e.preventDefault(), e.stopPropagation(), null != P && $(P))
                },
                a = (e) => {
                  let t = N.current
                  null != t && e.target instanceof n && (t.contains(e.target) || U())
                },
                r = (e) => {
                  let t = N.current
                  ;(null != t && e.target instanceof n && t.contains(e.target)) || U()
                }
              return (
                e.addEventListener("keydown", i, !0),
                e.addEventListener("pointerdown", a, !0),
                e.addEventListener("focusin", r, !0),
                t.addEventListener("blur", U),
                () => {
                  ;(e.removeEventListener("keydown", i, !0),
                    e.removeEventListener("pointerdown", a, !0),
                    e.removeEventListener("focusin", r, !0),
                    t.removeEventListener("blur", U))
                }
              )
            }),
            (h = [U, B, y, $, z, P, I, R, D]),
            (w[28] = U),
            (w[29] = B),
            (w[30] = y),
            (w[31] = $),
            (w[32] = z),
            (w[33] = P),
            (w[34] = I),
            (w[35] = D),
            (w[36] = v),
            (w[37] = h))
          : ((v = w[36]), (h = w[37])),
        (0, o.useEffect)(v, h),
        !I)
      )
        return null
      if (
        w[38] !== M?.disabledItem ||
        w[39] !== M?.highlightedItem ||
        w[40] !== M?.item ||
        w[41] !== M?.menu ||
        w[42] !== M?.separator ||
        w[43] !== B ||
        w[44] !== $ ||
        w[45] !== S ||
        w[46] !== z ||
        w[47] !== P ||
        w[48] !== k ||
        w[49] !== E ||
        w[50] !== A ||
        w[51] !== O
      ) {
        let e,
          t,
          n,
          a,
          r = O.find(e3) ?? null,
          o = O.filter(e2)
        w[53] !== M?.disabledItem ||
        w[54] !== M?.highlightedItem ||
        w[55] !== M?.item ||
        w[56] !== B ||
        w[57] !== $ ||
        w[58] !== z ||
        w[59] !== P ||
        w[60] !== k ||
        w[61] !== A
          ? ((e = (e) => {
              let t = e.disabled || B.has(e.id),
                n = e.id === P,
                a = () => {
                  t || (z(e.id), $(e.id))
                }
              return (0, i.jsx)(
                "button",
                {
                  "aria-disabled": t ? "true" : void 0,
                  className: (0, p.A)(
                    !A &&
                      "rounded-[calc(var(--oai-wb-spacing)*2.5)] border-0 px-[calc(var(--oai-wb-spacing)*2.5)] py-[calc(var(--oai-wb-spacing)*1.5)] text-start [color:inherit] [font-family:inherit] [font-stretch:inherit] [font-style:inherit] [font-variant:inherit] [line-height:inherit] [font-size:var(--oai-wb-font-size)] focus-visible:[background:var(--oai-wb-surface-secondary)] focus-visible:[outline:none]",
                    !A &&
                      (n ? "[background:var(--oai-wb-surface-secondary)] [outline:none]" : "[background:transparent]"),
                    !A && !t && "hover:[background:var(--oai-wb-surface-secondary)] hover:[outline:none]",
                    !A && t && "cursor-not-allowed opacity-50",
                    M?.item,
                    t ? M?.disabledItem : void 0,
                    n ? M?.highlightedItem : void 0,
                  ),
                  "data-highlighted": n ? "true" : void 0,
                  disabled: t,
                  onClick: a,
                  onFocus: () => z(e.id),
                  onMouseEnter: () => z(e.id),
                  onPointerDown: (e) => {
                    ;(e.preventDefault(), e.stopPropagation(), a())
                  },
                  role: "menuitem",
                  type: "button",
                  children: k[e.id],
                },
                e.id,
              )
            }),
            (w[53] = M?.disabledItem),
            (w[54] = M?.highlightedItem),
            (w[55] = M?.item),
            (w[56] = B),
            (w[57] = $),
            (w[58] = z),
            (w[59] = P),
            (w[60] = k),
            (w[61] = A),
            (w[62] = e))
          : (e = w[62])
        let l = e,
          s = k.menu,
          c =
            !A &&
            "absolute z-[var(--wb-menu-z-index,70)] flex w-max min-w-[10rem] flex-col gap-[var(--oai-wb-spacing)] rounded-[calc(var(--oai-wb-spacing)*4)] p-[calc(var(--oai-wb-spacing)*1.5)] [background:var(--oai-wb-surface-primary)] [border:1px_solid_var(--oai-wb-divider)] [color:var(--oai-wb-text-primary)] [box-shadow:var(--oai-wb-shadow-lg)]",
          d = M?.menu
        ;(w[63] !== c || w[64] !== d ? ((t = (0, p.A)(c, d)), (w[63] = c), (w[64] = d), (w[65] = t)) : (t = w[65]),
          w[66] !== S
            ? ((n = (e) => {
                ;((N.current = e), S?.(e))
              }),
              (w[66] = S),
              (w[67] = n))
            : (n = w[67]),
          w[68] !== E ? ((a = { ...J.w, ...E }), (w[68] = E), (w[69] = a)) : (a = w[69]),
          (x = (0, i.jsxs)("div", {
            "aria-label": s,
            className: t,
            ref: n,
            role: "menu",
            style: a,
            tabIndex: -1,
            children: [
              null == r ? null : l(r),
              null != r && o.length > 0
                ? (0, i.jsx)("div", {
                    "aria-hidden": !0,
                    className: (0, p.A)(!A && "w-full [border-top:1px_solid_var(--oai-wb-divider)]", M?.separator),
                    role: "separator",
                  })
                : null,
              o.map(l),
            ],
          })),
          (w[38] = M?.disabledItem),
          (w[39] = M?.highlightedItem),
          (w[40] = M?.item),
          (w[41] = M?.menu),
          (w[42] = M?.separator),
          (w[43] = B),
          (w[44] = $),
          (w[45] = S),
          (w[46] = z),
          (w[47] = P),
          (w[48] = k),
          (w[49] = E),
          (w[50] = A),
          (w[51] = O),
          (w[52] = x))
      } else x = w[52]
      return x
    }
    function e2(e) {
      return "generate" !== e.id
    }
    function e3(e) {
      return "generate" === e.id
    }
    function e5(e) {
      return [e.id, e]
    }
    var e4 = n("Lhpx")
    function e6(e) {
      let t,
        n,
        r,
        o,
        l,
        s,
        c,
        d,
        u,
        m,
        p,
        f,
        g,
        v,
        h,
        x,
        w,
        y,
        k,
        j,
        M,
        C,
        S,
        E,
        _,
        A,
        N = (0, a.c)(74),
        { editorView: I, state: D, onExecute: L } = e,
        B = (0, b.A)(),
        R = (0, eL.dz)(),
        T = D?.anchorPos,
        P = !I.isDestroyed && D?.anchorPos != null && null != D.triggerPos,
        O = I.dom.ownerDocument
      N[0] !== T || N[1] !== I
        ? ((t = {
            contextElement: I.dom,
            getBoundingClientRect() {
              if (null != T && !I.isDestroyed)
                try {
                  let { bottom: e, left: t } = I.coordsAtPos(T)
                  return e7(t, e)
                } catch {}
              let e = I.dom.getBoundingClientRect()
              return e7(e.left, e.bottom)
            },
          }),
          (N[0] = T),
          (N[1] = I),
          (N[2] = t))
        : (t = N[2])
      let U = t
      ;(N[3] !== U ? ((n = { reference: U }), (N[3] = U), (N[4] = n)) : (n = N[4]),
        N[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = [(0, er.cY)(8), (0, er.UU)({ padding: 8 }), (0, er.BN)({ padding: 8 })]), (N[5] = r))
          : (r = N[5]),
        N[6] !== P || N[7] !== n
          ? ((o = { elements: n, middleware: r, open: P, placement: "bottom-start", whileElementsMounted: eo.ll }),
            (N[6] = P),
            (N[7] = n),
            (N[8] = o))
          : (o = N[8]))
      let { floatingStyles: z, refs: $ } = (0, er.we)(o),
        { setFloating: V } = $
      if (!P) return null
      ;(N[9] !== B
        ? ((l = B.formatMessage({
            id: "codex.writingBlock.slashMenu.option.checklist.label",
            defaultMessage: "Checklist",
          })),
          (N[9] = B),
          (N[10] = l))
        : (l = N[10]),
        N[11] !== B
          ? ((s = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.columnDelete.label",
              defaultMessage: "Delete column",
            })),
            (N[11] = B),
            (N[12] = s))
          : (s = N[12]),
        N[13] !== B
          ? ((c = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.columnLeft.label",
              defaultMessage: "Add column left",
            })),
            (N[13] = B),
            (N[14] = c))
          : (c = N[14]),
        N[15] !== B
          ? ((d = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.columnRight.label",
              defaultMessage: "Add column right",
            })),
            (N[15] = B),
            (N[16] = d))
          : (d = N[16]),
        N[17] !== B
          ? ((u = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.divider.label",
              defaultMessage: "Divider",
            })),
            (N[17] = B),
            (N[18] = u))
          : (u = N[18]),
        N[19] !== B
          ? ((m = B.formatMessage({ id: "codex.writingBlock.slashMenu.option.emoji.label", defaultMessage: "Emoji" })),
            (N[19] = B),
            (N[20] = m))
          : (m = N[20]),
        N[21] !== B
          ? ((p = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.generate.label",
              defaultMessage: "Generate text",
            })),
            (N[21] = B),
            (N[22] = p))
          : (p = N[22]),
        N[23] !== B
          ? ((f = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.heading1.label",
              defaultMessage: "Heading 1",
            })),
            (N[23] = B),
            (N[24] = f))
          : (f = N[24]),
        N[25] !== B
          ? ((g = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.heading2.label",
              defaultMessage: "Heading 2",
            })),
            (N[25] = B),
            (N[26] = g))
          : (g = N[26]),
        N[27] !== B
          ? ((v = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.heading3.label",
              defaultMessage: "Heading 3",
            })),
            (N[27] = B),
            (N[28] = v))
          : (v = N[28]),
        N[29] !== B
          ? ((h = B.formatMessage({
              id: "codex.writingBlock.slashMenu.menu.ariaLabel",
              defaultMessage: "Insert options",
            })),
            (N[29] = B),
            (N[30] = h))
          : (h = N[30]),
        N[31] !== B
          ? ((x = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.orderedList.label",
              defaultMessage: "Numbered list",
            })),
            (N[31] = B),
            (N[32] = x))
          : (x = N[32]),
        N[33] !== B
          ? ((w = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.paragraph.label",
              defaultMessage: "Text",
            })),
            (N[33] = B),
            (N[34] = w))
          : (w = N[34]),
        N[35] !== B
          ? ((y = B.formatMessage({ id: "codex.writingBlock.slashMenu.option.table.label", defaultMessage: "Table" })),
            (N[35] = B),
            (N[36] = y))
          : (y = N[36]),
        N[37] !== B
          ? ((k = B.formatMessage({
              id: "codex.writingBlock.slashMenu.option.unorderedList.label",
              defaultMessage: "Bulleted list",
            })),
            (N[37] = B),
            (N[38] = k))
          : (k = N[38]),
        N[39] !== u ||
        N[40] !== m ||
        N[41] !== p ||
        N[42] !== f ||
        N[43] !== g ||
        N[44] !== v ||
        N[45] !== h ||
        N[46] !== x ||
        N[47] !== w ||
        N[48] !== y ||
        N[49] !== k ||
        N[50] !== l ||
        N[51] !== s ||
        N[52] !== c ||
        N[53] !== d
          ? ((j = {
              checklist: l,
              columnDelete: s,
              columnLeft: c,
              columnRight: d,
              divider: u,
              emoji: m,
              generate: p,
              heading1: f,
              heading2: g,
              heading3: v,
              menu: h,
              orderedList: x,
              paragraph: w,
              table: y,
              unorderedList: k,
            }),
            (N[39] = u),
            (N[40] = m),
            (N[41] = p),
            (N[42] = f),
            (N[43] = g),
            (N[44] = v),
            (N[45] = h),
            (N[46] = x),
            (N[47] = w),
            (N[48] = y),
            (N[49] = k),
            (N[50] = l),
            (N[51] = s),
            (N[52] = c),
            (N[53] = d),
            (N[54] = j))
          : (j = N[54]))
      let F = j
      N[55] !== I || N[56] !== L || N[57] !== D
        ? ((M = (e) => {
            "execute" === e.type ? L(e.commandId, D.query) : I.dispatch(I.state.tr.setMeta(eX.FY, e))
          }),
          (N[55] = I),
          (N[56] = L),
          (N[57] = D),
          (N[58] = M))
        : (M = N[58])
      let W = M
      N[59] === Symbol.for("react.memo_cache_sentinel")
        ? ((C = {
            disabledItem: "cursor-default opacity-50",
            item: "no-drag cursor-interaction rounded-lg border-0 bg-transparent px-[var(--padding-row-x)] py-[var(--padding-row-y)] text-start text-sm text-default outline-hidden data-[highlighted]:bg-secondary-ghost-hover",
            menu: `z-50 m-px flex w-fit min-w-40 flex-col overflow-y-auto select-none browser:p-1 ${(0, e4.MX)("menu")}`,
            separator: "mx-[var(--padding-row-x)] my-1 h-px bg-border",
          }),
          (N[59] = C))
        : (C = N[59])
      let G = 1 !== R ? R : void 0
      return (
        N[60] !== G ? ((S = { position: "static", zoom: G }), (N[60] = G), (N[61] = S)) : (S = N[61]),
        N[62] !== W || N[63] !== F || N[64] !== D || N[65] !== S
          ? ((E = (0, i.jsx)(e1, { classNames: C, dispatch: W, labels: F, state: D, style: S, unstyled: !0 })),
            (N[62] = W),
            (N[63] = F),
            (N[64] = D),
            (N[65] = S),
            (N[66] = E))
          : (E = N[66]),
        N[67] !== z || N[68] !== V || N[69] !== E
          ? ((_ = (0, i.jsx)("div", { ref: V, className: "z-50", style: z, children: E })),
            (N[67] = z),
            (N[68] = V),
            (N[69] = E),
            (N[70] = _))
          : (_ = N[70]),
        N[71] !== O.body || N[72] !== _
          ? ((A = (0, el.createPortal)(_, O.body)), (N[71] = O.body), (N[72] = _), (N[73] = A))
          : (A = N[73]),
        A
      )
    }
    function e7(e, t) {
      return { bottom: t, height: 0, left: e, right: e, top: t, width: 0, x: e, y: t, toJSON: () => ({}) }
    }
    var e8 = n("JyQW"),
      e9 = n("XzO5"),
      te = n("olON")
    function tt(e) {
      let t,
        n,
        r,
        o = (0, a.c)(17),
        { controls: l, labels: s, renderButton: c } = e
      if (!l.hasSessionEdits || !0 === l.hasActivePreview) return null
      let d = !0 === l.isInteractionDisabled || !l.canUndo
      return (
        o[0] !== l.onUndo || o[1] !== s.undoButton || o[2] !== s.undoTooltip || o[3] !== c || o[4] !== d
          ? ((t = c({
              action: "undo",
              disabled: d,
              label: s.undoButton,
              onClick: l.onUndo,
              onMouseDown: tn,
              tooltip: s.undoTooltip,
            })),
            (o[0] = l.onUndo),
            (o[1] = s.undoButton),
            (o[2] = s.undoTooltip),
            (o[3] = c),
            (o[4] = d),
            (o[5] = t))
          : (t = o[5]),
        o[6] !== l.canRedo ||
        o[7] !== l.isInteractionDisabled ||
        o[8] !== l.onRedo ||
        o[9] !== l.showRedoButton ||
        o[10] !== s.redoButton ||
        o[11] !== s.redoTooltip ||
        o[12] !== c
          ? ((n = l.showRedoButton
              ? c({
                  action: "redo",
                  disabled: !0 === l.isInteractionDisabled || !l.canRedo,
                  label: s.redoButton,
                  onClick: l.onRedo,
                  onMouseDown: tn,
                  tooltip: s.redoTooltip,
                })
              : null),
            (o[6] = l.canRedo),
            (o[7] = l.isInteractionDisabled),
            (o[8] = l.onRedo),
            (o[9] = l.showRedoButton),
            (o[10] = s.redoButton),
            (o[11] = s.redoTooltip),
            (o[12] = c),
            (o[13] = n))
          : (n = o[13]),
        o[14] !== t || o[15] !== n
          ? ((r = (0, i.jsxs)(i.Fragment, { children: [t, n] })), (o[14] = t), (o[15] = n), (o[16] = r))
          : (r = o[16]),
        r
      )
    }
    function tn(e) {
      e.preventDefault()
    }
    function ti(e) {
      let t,
        n,
        r,
        l,
        s,
        c,
        d,
        u,
        m,
        p,
        f,
        g = (0, a.c)(41),
        { editorView: v, historySummary: h, isEditable: x, isInteractionDisabled: w, presentation: y } = e,
        k = (0, b.A)(),
        [j, M] = (0, o.useState)(null)
      g[0] !== k
        ? ((t = k.formatMessage({ id: "codex.writingBlock.history.undo.button.tooltip", defaultMessage: "Undo" })),
          (g[0] = k),
          (g[1] = t))
        : (t = g[1])
      let C = t
      g[2] !== k
        ? ((n = k.formatMessage({
            id: "codex.writingBlock.history.undo.button.ariaLabel",
            defaultMessage: "Undo last edit",
          })),
          (g[2] = k),
          (g[3] = n))
        : (n = g[3])
      let S = n
      g[4] !== k
        ? ((r = k.formatMessage({ id: "codex.writingBlock.history.redo.button.tooltip", defaultMessage: "Redo" })),
          (g[4] = k),
          (g[5] = r))
        : (r = g[5])
      let E = r
      g[6] !== k
        ? ((l = k.formatMessage({
            id: "codex.writingBlock.history.redo.button.ariaLabel",
            defaultMessage: "Redo last edit",
          })),
          (g[6] = k),
          (g[7] = l))
        : (l = g[7])
      let _ = l
      g[8] !== v || g[9] !== x || g[10] !== w
        ? ((s = () => {
            x && !w && null != v && !v.isDestroyed && (0, te.zT)(v.state, v.dispatch, v) && M(v)
          }),
          (g[8] = v),
          (g[9] = x),
          (g[10] = w),
          (g[11] = s))
        : (s = g[11])
      let A = s
      g[12] !== v || g[13] !== x || g[14] !== w
        ? ((c = () => {
            !x || w || null == v || v.isDestroyed || (0, te.ZF)(v.state, v.dispatch, v)
          }),
          (g[12] = v),
          (g[13] = x),
          (g[14] = w),
          (g[15] = c))
        : (c = g[15])
      let N = c
      if ("viewer" === (void 0 === y ? "inline" : y)) {
        let e,
          t = !x || w
        return (
          g[16] !== N || g[17] !== A || g[18] !== h.canRedo || g[19] !== h.canUndo || g[20] !== t
            ? ((e = (0, i.jsx)(R.vI, { canRedo: h.canRedo, canUndo: h.canUndo, disabled: t, onRedo: N, onUndo: A })),
              (g[16] = N),
              (g[17] = A),
              (g[18] = h.canRedo),
              (g[19] = h.canUndo),
              (g[20] = t),
              (g[21] = e))
            : (e = g[21]),
          e
        )
      }
      if (!h.canUndo && !h.canRedo) return null
      let I = h.canUndo || h.canRedo,
        D = !x || w,
        L = h.canRedo || (null != j && j === v)
      return (
        g[22] !== N ||
        g[23] !== A ||
        g[24] !== h.canRedo ||
        g[25] !== h.canUndo ||
        g[26] !== L ||
        g[27] !== I ||
        g[28] !== D
          ? ((d = {
              canRedo: h.canRedo,
              canUndo: h.canUndo,
              hasSessionEdits: I,
              isInteractionDisabled: D,
              onRedo: N,
              onUndo: A,
              showRedoButton: L,
            }),
            (g[22] = N),
            (g[23] = A),
            (g[24] = h.canRedo),
            (g[25] = h.canUndo),
            (g[26] = L),
            (g[27] = I),
            (g[28] = D),
            (g[29] = d))
          : (d = g[29]),
        g[30] !== _ || g[31] !== E || g[32] !== S || g[33] !== C
          ? ((u = { redoButton: _, redoTooltip: E, undoButton: S, undoTooltip: C }),
            (g[30] = _),
            (g[31] = E),
            (g[32] = S),
            (g[33] = C),
            (g[34] = u))
          : (u = g[34]),
        g[35] !== d || g[36] !== u
          ? ((m = (0, i.jsx)(tt, { controls: d, labels: u, renderButton: ta })), (g[35] = d), (g[36] = u), (g[37] = m))
          : (m = g[37]),
        g[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)("div", { "aria-hidden": "true", className: "mx-1.5 h-3.5 w-px shrink-0 bg-border" })),
            (g[38] = p))
          : (p = g[38]),
        g[39] !== m
          ? ((f = (0, i.jsxs)("div", { className: "flex items-center", children: [m, p] })), (g[39] = m), (g[40] = f))
          : (f = g[40]),
        f
      )
    }
    function ta(e) {
      let { action: t, disabled: n, label: a, onClick: r, onMouseDown: o, tooltip: l } = e
      return (0, i.jsx)(e8.m, {
        sideOffset: 0,
        content: l,
        children: (0, i.jsx)(ez.$, {
          "aria-label": a,
          color: "ghostActive",
          disabled: n,
          onClick: r,
          onMouseDown: o,
          size: "imageToolbar",
          uniform: !0,
          children: (0, i.jsx)(M.I, {
            className: (0, p.A)("redo" === t && "-scale-x-100"),
            "aria-hidden": !1,
            asset: e9.T,
          }),
        }),
      })
    }
    var tr = n("JIxO"),
      to = n("zPtR"),
      tl = n("ksPB")
    function ts({
      activeOptionId: e,
      ariaLabel: t,
      options: n,
      className: a,
      chevronIcon: r,
      disabled: l = !1,
      onOptionChange: s,
      placement: c = "body",
      renderMenu: d,
    }) {
      let u = (0, o.useRef)(null),
        m = (0, o.useId)(),
        f = (0, o.useRef)(null),
        g = (0, o.useRef)(!1),
        [b, v] = (0, o.useState)(!1),
        [h, x] = (0, o.useState)(!1),
        w = null != d,
        y = JSON.stringify(n.map((e) => e.id)),
        k = w && (b || h)
      if (
        ((0, o.useLayoutEffect)(() => {
          let e,
            t = u.current
          if (!w || null == t) return
          let n = () => {
            let n = t.scrollWidth > t.clientWidth
            n !== e &&
              ((e = n), (g.current = t.contains(document.activeElement) || f.current === document.activeElement), v(n))
          }
          if ((n(), "u" < typeof ResizeObserver)) return
          let i = new ResizeObserver(n)
          for (let e of (i.observe(t), t.children)) i.observe(e)
          return () => i.disconnect()
        }, [w, y]),
        (0, o.useLayoutEffect)(() => {
          if (!g.current) return
          g.current = !1
          let e = document.activeElement,
            t = requestAnimationFrame(() => {
              ;(document.activeElement === e || document.activeElement === document.body) &&
                (k ? f.current?.focus() : u.current?.querySelector('[aria-selected="true"]')?.focus())
            })
          return () => cancelAnimationFrame(t)
        }, [k]),
        0 === n.length)
      )
        return null
      let j = Math.max(
          0,
          n.findIndex((t) => t.id === e),
        ),
        M = n[j]
      return (0, i.jsxs)("div", {
        className: (0, p.A)(
          "relative min-w-0",
          "body" === c
            ? "px-[calc(var(--oai-wb-spacing)*4)] pt-[calc(var(--oai-wb-spacing)*2)] pb-0 [border-bottom:1px_solid_var(--oai-wb-divider)]"
            : "flex-[1_1_auto]",
          a,
        ),
        style: { ...J.w },
        children: [
          (0, i.jsx)("div", {
            "aria-label": t,
            "aria-hidden": k || void 0,
            className: (0, p.A)(
              "mx-[calc(var(--oai-wb-spacing)*-1)] flex min-w-0 gap-[var(--oai-wb-spacing)] overflow-x-auto overflow-y-hidden px-[var(--oai-wb-spacing)]",
              k && "invisible",
              "body" === c
                ? "mt-[calc(var(--oai-wb-spacing)*-1)] pt-[var(--oai-wb-spacing)] pb-[calc(var(--oai-wb-spacing)*2)]"
                : "my-[calc(var(--oai-wb-spacing)*-1)] py-[var(--oai-wb-spacing)]",
            ),
            inert: k || void 0,
            ref: u,
            role: "tablist",
            children: n.map((t, n) => {
              var a
              let r,
                o = t.id === e,
                d = l || !0 === t.disabled,
                u = !0 === t.isGenerating
              return (0, i.jsx)(
                "button",
                {
                  "aria-selected": o,
                  className: (0, p.A)(
                    "flex-[0_1_auto] rounded-full border-0 px-[calc(var(--oai-wb-spacing)*3)] whitespace-nowrap [font-family:inherit] [font-stretch:inherit] [font-style:inherit] [font-variant:inherit] font-medium first:ms-auto focus-visible:[outline:2px_solid_var(--oai-wb-focus)] focus-visible:[outline-offset:1px]",
                    "body" === c
                      ? "block h-[calc(var(--oai-wb-spacing)*7)] py-[calc(var(--oai-wb-spacing)*1.5)] text-[0.75rem] [align-items:normal]"
                      : "flex h-[calc(var(--oai-wb-spacing)*9)] items-center py-0 [font-size:var(--oai-wb-font-size)]",
                    "header" === c && 0 === n && "ms-auto",
                    d && u
                      ? "cursor-not-allowed [background:var(--oai-wb-surface-primary)] [color:var(--oai-wb-text-tertiary)]"
                      : (0, p.A)(
                          d ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                          o
                            ? "[background:var(--oai-wb-surface-secondary)] [color:var(--oai-wb-text-primary)]"
                            : (0, p.A)(
                                "[background:transparent] [color:var(--oai-wb-text-tertiary)]",
                                !d &&
                                  "hover:[background:var(--oai-wb-surface-secondary)] hover:[color:var(--oai-wb-text-primary)]",
                              ),
                        ),
                    t.className,
                  ),
                  "data-active": o ? "true" : void 0,
                  "data-generating": t.isGenerating ? "true" : void 0,
                  "data-loading": t.isLoading ? "true" : void 0,
                  disabled: d,
                  onClick: () => s(t.id),
                  role: "tab",
                  type: "button",
                  children: (0, i.jsxs)("span", {
                    className: (0, p.A)(
                      "inline-flex items-center gap-[var(--oai-wb-spacing)]",
                      u && "cursor-not-allowed",
                      t.labelClassName,
                    ),
                    "data-testid": "writing-block-option-tab-label",
                    children: [
                      (0, i.jsx)("span", {
                        className: "inline-flex items-center text-[1.2em] leading-none",
                        children: tc(n),
                      }),
                      " ",
                      "string" == typeof t.label
                        ? (r = Array.from((a = t.label))).length <= 24
                          ? a
                          : `${r.slice(0, 23).join("").trimEnd()}\u{2026}`
                        : t.label,
                    ],
                  }),
                },
                t.id,
              )
            }),
          }),
          k &&
            null != d &&
            (0, i.jsx)("div", {
              className: (0, p.A)(
                "absolute flex min-w-0 justify-end",
                "body" === c
                  ? "inset-x-[calc(var(--oai-wb-spacing)*4)] top-[calc(var(--oai-wb-spacing)*2)]"
                  : "inset-x-0 top-0",
              ),
              children: d({
                activeOptionId: e,
                disabled: l,
                options: n.map((e, t) => ({
                  ...e,
                  textValue: e.textValue ?? ("string" == typeof e.label ? e.label : void 0),
                  label: (0, i.jsxs)("span", {
                    className: "inline-flex max-w-full min-w-0 items-center gap-[var(--oai-wb-spacing)]",
                    style: J.w,
                    children: [
                      (0, i.jsx)("span", {
                        className: "inline-flex shrink-0 items-center text-[1.2em] leading-none",
                        children: tc(t),
                      }),
                      " ",
                      (0, i.jsx)("span", { className: "min-w-0 wrap-anywhere", children: e.label }),
                    ],
                  }),
                })),
                onOptionChange: s,
                onOpenChange: (e) => {
                  if (!e && !b) {
                    let e = document.activeElement
                    g.current = e === f.current || e?.closest('[role="menu"]') != null
                  }
                  x(e)
                },
                trigger: (0, i.jsxs)("button", {
                  "aria-label": t,
                  "aria-describedby": m,
                  "aria-busy": M?.isLoading,
                  className: (0, p.A)(
                    "flex max-w-full items-center gap-[var(--oai-wb-spacing)] rounded-full border-0 px-[calc(var(--oai-wb-spacing)*3)] [background:var(--oai-wb-surface-secondary)] [color:var(--oai-wb-text-primary)] [font-family:inherit] font-medium focus-visible:[outline:2px_solid_var(--oai-wb-focus)] focus-visible:[outline-offset:1px]",
                    "body" === c
                      ? "h-[calc(var(--oai-wb-spacing)*7)] text-[0.75rem]"
                      : "h-[calc(var(--oai-wb-spacing)*9)] [font-size:var(--oai-wb-font-size)]",
                    l ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                  ),
                  disabled: l,
                  "data-loading": M?.isLoading || void 0,
                  ref: f,
                  type: "button",
                  children: [
                    (0, i.jsxs)("span", {
                      className: (0, p.A)(
                        "inline-flex min-w-0 items-center gap-[var(--oai-wb-spacing)]",
                        M?.labelClassName,
                      ),
                      id: m,
                      children: [
                        (0, i.jsx)("span", {
                          className: "inline-flex shrink-0 items-center text-[1.2em] leading-none",
                          children: tc(j),
                        }),
                        " ",
                        (0, i.jsx)("span", { className: "truncate", children: M?.label }),
                      ],
                    }),
                    r,
                  ],
                }),
              }),
            }),
        ],
      })
    }
    function tc(e) {
      let t = e + 1
      return t > 20 ? `${t}.` : String.fromCodePoint(9312 + e)
    }
    let td = "__writing-block-original__"
    function tu(e) {
      let t,
        n,
        r,
        o,
        l,
        s,
        c,
        d = (0, a.c)(53),
        {
          actionOption: u,
          ariaLabel: m,
          className: p,
          chevronIcon: f,
          disabled: g,
          isLoadingOptions: b,
          loadingLabelClassName: v,
          loadingOptionLabel: h,
          onOptionClick: x,
          onSelectionChange: w,
          options: y,
          originalLabel: k,
          placement: j,
          primaryOptionLabel: M,
          selection: C,
          renderMenu: S,
        } = e,
        E = void 0 !== g && g,
        _ = void 0 !== b && b,
        A = void 0 === j ? "body" : j,
        N = M ?? y[0]?.label
      d[0] !== h || d[1] !== y || d[2] !== N
        ? ((t = null != h && (N === h || y.some((e) => e.label === h))), (d[0] = h), (d[1] = y), (d[2] = N), (d[3] = t))
        : (t = d[3])
      let I = t,
        D = _ && null != h && !I
      if (!(y.length > 0 || D || null != u || null != N)) return null
      d[4] !== _ || d[5] !== h || d[6] !== N
        ? ((n = tf(N, h, _)), (d[4] = _), (d[5] = h), (d[6] = N), (d[7] = n))
        : (n = d[7])
      let L = n,
        B = N ?? k,
        R = L ? v : void 0
      if (
        (d[8] !== L || d[9] !== B || d[10] !== R
          ? ((r = { id: td, isLoading: L, label: B, labelClassName: R }),
            (d[8] = L),
            (d[9] = B),
            (d[10] = R),
            (d[11] = r))
          : (r = d[11]),
        d[12] !== u || d[13] !== _ || d[14] !== v || d[15] !== h || d[16] !== y || d[17] !== D || d[18] !== r)
      ) {
        let e
        if (
          (d[20] !== _ || d[21] !== v || d[22] !== h
            ? ((e = (e, t) => {
                let n = tf(e.label, h, _)
                return { id: tm(e.id, t + 1), isLoading: n, label: e.label, labelClassName: n ? v : void 0 }
              }),
              (d[20] = _),
              (d[21] = v),
              (d[22] = h),
              (d[23] = e))
            : (e = d[23]),
          (o = [r, ...y.slice(1).map(e)]),
          D)
        ) {
          let e
          ;(d[24] !== v || d[25] !== h
            ? ((e = {
                disabled: !0,
                id: "__writing-block-generating__",
                isGenerating: !0,
                isLoading: !0,
                label: h,
                labelClassName: v,
              }),
              (d[24] = v),
              (d[25] = h),
              (d[26] = e))
            : (e = d[26]),
            o.push(e))
        }
        if (null != u) {
          let e,
            t,
            n = u.isLoading
          d[27] !== u.id ? ((e = tp(u.id)), (d[27] = u.id), (d[28] = e)) : (e = d[28])
          let i = u.isLoading ? v : void 0
          ;(d[29] !== u.isLoading || d[30] !== u.label || d[31] !== e || d[32] !== i
            ? ((t = {
                disabled: n,
                id: e,
                isGenerating: u.isLoading,
                isLoading: u.isLoading,
                label: u.label,
                labelClassName: i,
              }),
              (d[29] = u.isLoading),
              (d[30] = u.label),
              (d[31] = e),
              (d[32] = i),
              (d[33] = t))
            : (t = d[33]),
            o.push(t))
        }
        ;((d[12] = u), (d[13] = _), (d[14] = v), (d[15] = h), (d[16] = y), (d[17] = D), (d[18] = r), (d[19] = o))
      } else o = d[19]
      d[34] !== u || d[35] !== C
        ? ((l = u?.isActive === !0 ? tp(u.id) : C.isOriginal ? td : tm(C.id, C.index)),
          (d[34] = u),
          (d[35] = C),
          (d[36] = l))
        : (l = d[36])
      let T = l
      return (
        d[37] !== u || d[38] !== x || d[39] !== w || d[40] !== y || d[41] !== N
          ? ((s = (e) => {
              if (null != u && e === tp(u.id)) return void u.onAction()
              if (e === td) {
                let e = { isOriginal: !0 }
                ;(null != N && x?.({ index: 0, label: N, selection: e }), w(e))
                return
              }
              let t = y.findIndex((t, n) => tm(t.id, n) === e),
                n = y[t]
              if (null == n || t < 1) return
              let i = { id: n.id, index: t, isOriginal: !1 }
              ;(x?.({ index: t, label: n.label, selection: i }), w(i))
            }),
            (d[37] = u),
            (d[38] = x),
            (d[39] = w),
            (d[40] = y),
            (d[41] = N),
            (d[42] = s))
          : (s = d[42]),
        d[43] !== T ||
        d[44] !== m ||
        d[45] !== f ||
        d[46] !== p ||
        d[47] !== E ||
        d[48] !== A ||
        d[49] !== S ||
        d[50] !== s ||
        d[51] !== o
          ? ((c = (0, i.jsx)(ts, {
              activeOptionId: T,
              ariaLabel: m,
              className: p,
              chevronIcon: f,
              disabled: E,
              onOptionChange: s,
              options: o,
              placement: A,
              renderMenu: S,
            })),
            (d[43] = T),
            (d[44] = m),
            (d[45] = f),
            (d[46] = p),
            (d[47] = E),
            (d[48] = A),
            (d[49] = S),
            (d[50] = s),
            (d[51] = o),
            (d[52] = c))
          : (c = d[52]),
        c
      )
    }
    function tm(e, t) {
      return `${e}:${t}`
    }
    function tp(e) {
      return `__writing-block-action__:${e}`
    }
    function tf(e, t, n) {
      return n && null != e && null != t && t === e
    }
    var tg = n("yC2B"),
      tb = n("yGJW")
    function tv(e) {
      let t,
        n,
        r,
        o,
        l,
        s,
        c,
        u,
        m,
        g,
        v,
        h,
        x,
        y,
        k,
        j,
        M,
        S,
        E,
        _,
        A,
        N = (0, a.c)(68),
        {
          activeSectionId: I,
          disabled: D,
          isWriteLikeMeSubmitting: B,
          libraryFileId: R,
          metadata: T,
          onSelect: P,
          onWriteLikeMeAction: O,
          sections: U,
          content: z,
          variant: $,
        } = e,
        V = void 0 !== B && B,
        F = (0, f.gh)(L.u),
        G = (0, b.A)()
      if (N[0] !== I || N[1] !== G || N[2] !== T || N[3] !== U || N[4] !== $) {
        let e, i
        ;((t = (0, d.I$)(T)),
          N[14] !== T || N[15] !== $ ? ((e = W(T, $)), (N[14] = T), (N[15] = $), (N[16] = e)) : (e = N[16]),
          (n = e),
          (l = G.formatMessage({ id: "codex.writingBlock.toneVariants.original", defaultMessage: "Original" })),
          (m = t.findIndex(d.Vz)),
          (u = t[m]),
          (r = T?.[d.uV] === !0),
          (c = G.formatMessage({ id: "codex.writingBlock.toneVariants.writeLikeMe", defaultMessage: "Write Like Me" })),
          (o = (U ?? []).flatMap((e) => {
            let { id: t, tone: n } = e
            return t === d.LL
              ? [{ id: t, label: l }]
              : (0, d.Vz)({ id: t, label: n })
                ? r
                  ? [{ id: t, label: c }]
                  : []
                : [{ id: t, label: n }]
          })),
          N[17] !== I
            ? ((i = (e) => {
                let { id: t } = e
                return t === I
              }),
              (N[17] = I),
              (N[18] = i))
            : (i = N[18]),
          (s = o.findIndex(i)),
          (N[0] = I),
          (N[1] = G),
          (N[2] = T),
          (N[3] = U),
          (N[4] = $),
          (N[5] = t),
          (N[6] = n),
          (N[7] = r),
          (N[8] = o),
          (N[9] = l),
          (N[10] = s),
          (N[11] = c),
          (N[12] = u),
          (N[13] = m))
      } else
        ((t = N[5]), (n = N[6]), (r = N[7]), (o = N[8]), (l = N[9]), (s = N[10]), (c = N[11]), (u = N[12]), (m = N[13]))
      let K = s
      N[19] !== I || N[20] !== K
        ? ((g = K > 0 ? { id: I, index: K, isOriginal: !1 } : { isOriginal: !0 }),
          (N[19] = I),
          (N[20] = K),
          (N[21] = g))
        : (g = N[21])
      let q = g
      N[22] !== T ? ((v = (0, d.ie)(T)), (N[22] = T), (N[23] = v)) : (v = N[23])
      let H = v
      N[24] !== H || N[25] !== T
        ? ((h = (0, d.UI)(T)), (x = H && (0, d.AL)(h)), (N[24] = H), (N[25] = T), (N[26] = h), (N[27] = x))
        : ((h = N[26]), (x = N[27]))
      let Z = x
      N[28] !== t ||
      N[29] !== n ||
      N[30] !== z ||
      N[31] !== Z ||
      N[32] !== r ||
      N[33] !== V ||
      N[34] !== O ||
      N[35] !== c ||
      N[36] !== u ||
      N[37] !== m
        ? ((y =
            null != O && !r && (null != u || Z || n)
              ? {
                  id: d.GK,
                  isActive: V,
                  isLoading: V || Z,
                  label: c,
                  onAction: () => {
                    V ||
                      Z ||
                      (null != u
                        ? O({ id: u.id, index: m })
                        : n &&
                          null != z &&
                          O(
                            { id: d.GK, index: 0 === t.length ? 1 : t.length },
                            0 === t.length ? { primaryOption: { id: d.LL, label: "Original", content: z } } : {},
                          ))
                  },
                }
              : void 0),
          (N[28] = t),
          (N[29] = n),
          (N[30] = z),
          (N[31] = Z),
          (N[32] = r),
          (N[33] = V),
          (N[34] = O),
          (N[35] = c),
          (N[36] = u),
          (N[37] = m),
          (N[38] = y))
        : (y = N[38])
      let J = y
      if (o.length < 2 && null == J && !H) return null
      ;(N[39] !== G
        ? ((k = G.formatMessage({
            id: "codex.writingBlock.toneVariants.tabs.ariaLabel",
            defaultMessage: "Writing style variants",
          })),
          (N[39] = G),
          (N[40] = k))
        : (k = N[40]),
        N[41] === Symbol.for("react.memo_cache_sentinel") ? ((j = (0, i.jsx)(C.Aq_, {})), (N[41] = j)) : (j = N[41]))
      let Q = (void 0 !== D && D) || V,
        Y = Z ? void 0 : h
      ;(N[42] !== R || N[43] !== F
        ? ((M = (e) => {
            let { index: t, label: n } = e,
              i = F.get(tb.YV)
            i.isChatgptBrowserReplacement &&
              i.logProductEvent(tl.lq, { optionIndex: (0, to.At)(t), optionLabel: n, libraryFileId: R })
          }),
          (N[42] = R),
          (N[43] = F),
          (N[44] = M))
        : (M = N[44]),
        N[45] !== P || N[46] !== o
          ? ((S = (e) => {
              let t = o[e.isOriginal ? 0 : e.index]
              null != t && (e.isOriginal || t.id === e.id) && P(t.id)
            }),
            (N[45] = P),
            (N[46] = o),
            (N[47] = S))
          : (S = N[47]))
      let X = o[0]?.label ?? l
      return (
        N[48] !== n || N[49] !== T || N[50] !== o[0]?.id || N[51] !== l
          ? ((E = o[0]?.id === d.LL ? l : ((0, d.d2)(T) ?? (n ? l : void 0))),
            (N[48] = n),
            (N[49] = T),
            (N[50] = o[0]?.id),
            (N[51] = l),
            (N[52] = E))
          : (E = N[52]),
        N[53] !== G.locale
          ? ((_ = (e) => {
              let { activeOptionId: t, disabled: n, onOpenChange: a, onOptionChange: r, options: o, trigger: l } = e
              return (0, i.jsx)(w.Ab, {
                align: "end",
                contentWidth: "menuBounded",
                dir: (0, tg.b)(G.locale),
                disabled: n,
                onOpenChange: a,
                triggerButton: l,
                children: (0, i.jsx)(w.ms.RadioGroup, {
                  value: t,
                  children: o.map((e) =>
                    (0, i.jsx)(
                      w.ms.RadioItem,
                      {
                        "aria-busy": e.isLoading,
                        "data-generating": e.isGenerating || void 0,
                        "data-loading": e.isLoading || void 0,
                        disabled: n || e.disabled,
                        onSelect: () => r(e.id),
                        textValue: e.textValue,
                        value: e.id,
                        children: (0, i.jsx)("span", {
                          className: (0, p.A)(e.labelClassName, e.isLoading && "loading-shimmer-pure-text"),
                          children: e.label,
                        }),
                      },
                      e.id,
                    ),
                  ),
                }),
              })
            }),
            (N[53] = G.locale),
            (N[54] = _))
          : (_ = N[54]),
        N[55] !== H ||
        N[56] !== o ||
        N[57] !== q ||
        N[58] !== Q ||
        N[59] !== Y ||
        N[60] !== M ||
        N[61] !== S ||
        N[62] !== X ||
        N[63] !== E ||
        N[64] !== _ ||
        N[65] !== k ||
        N[66] !== J
          ? ((A = (0, i.jsx)(tu, {
              actionOption: J,
              ariaLabel: k,
              chevronIcon: j,
              className: "in-data-[conversation-print]:hidden",
              disabled: Q,
              isLoadingOptions: H,
              loadingOptionLabel: Y,
              onOptionClick: M,
              onSelectionChange: S,
              options: o,
              originalLabel: X,
              placement: "header",
              primaryOptionLabel: E,
              renderMenu: _,
              selection: q,
            })),
            (N[55] = H),
            (N[56] = o),
            (N[57] = q),
            (N[58] = Q),
            (N[59] = Y),
            (N[60] = M),
            (N[61] = S),
            (N[62] = X),
            (N[63] = E),
            (N[64] = _),
            (N[65] = k),
            (N[66] = J),
            (N[67] = A))
          : (A = N[67]),
        A
      )
    }
    let th = "writing-block-open-link-mode"
    function tx(e) {
      let t,
        n,
        g,
        h,
        y,
        k,
        j,
        S,
        I,
        D,
        L,
        T,
        P,
        O,
        z,
        $,
        V,
        q,
        H,
        Z,
        J = (0, a.c)(150),
        {
          placeholder: Q,
          state: Y,
          actionsBeforeHistory: X,
          actionsAfterHistory: ee,
          actionsAfterCopy: et,
          actionsPresentation: en,
          bufferStreamingContent: ei,
          viewerDownloadControl: ea,
          viewerVersionHistoryMenuItem: er,
          assistantRevision: eo,
          copyInteractionDisabled: el,
          createEditor: es,
          editorKey: ec,
          editorOverlays: ed,
          editorRootRef: eu,
          emailMetadata: em,
          emailCapabilities: ep,
          editorInteractionDisabled: ef,
          fillAvailableHeight: eg,
          hideFormatToolbar: eb,
          hideSlashMenu: ev,
          historyInteractionDisabled: eh,
          headerLeadingContent: ex,
          isEditable: ew,
          isEditSelectionLoading: ey,
          isHeaderComposerOpen: ek,
          isMagicEditSubmitting: ej,
          isWriteLikeMeSubmitting: eM,
          libraryFileId: eC,
          metadataInteractionDisabled: eS,
          onBlur: eE,
          onAskForChanges: e_,
          onBeforeExternalContentUpdate: eA,
          onCancelEditSelection: eI,
          onContentChange: eD,
          onCopy: eL,
          onCopySuccess: eB,
          onCopyContentPrepared: eT,
          onEditSelection: eP,
          onEditSelectionOpenChange: eO,
          onEditorEscape: eU,
          onEditorKeyDownCapture: ez,
          onEditorPointerDownCapture: e$,
          onRecipientChange: eV,
          onSlashMenuExecute: eF,
          onSubjectChange: eW,
          onToneSectionSelect: eG,
          onWriteLikeMeAction: eK,
          renderFrame: eH,
          renderViewerMenu: eZ,
          testId: eJ,
          title: eQ,
          variant: eY,
          writingBlockMetadata: eX,
        } = e,
        e0 = void 0 === en ? "inline" : en,
        e1 = void 0 !== el && el,
        e2 = void 0 === es ? K.P$ : es,
        e3 = void 0 !== ef && ef,
        e5 = void 0 !== eg && eg,
        e4 = void 0 !== eb && eb,
        e7 = void 0 !== ev && ev,
        e8 = void 0 !== eh && eh,
        e9 = void 0 !== ey && ey,
        te = void 0 !== ek && ek,
        tt = void 0 !== ej && ej,
        tn = void 0 !== eS && eS,
        ta = (0, b.A)(),
        to = (0, f.Ul)((0, s.k6)() ? E.RZ : E.nw) && !(0, s.j4)()
      J[0] !== ta || J[1] !== Q
        ? ((t =
            Q ?? ta.formatMessage({ id: "codex.writingBlock.editor.placeholder", defaultMessage: "Start writing" })),
          (J[0] = ta),
          (J[1] = Q),
          (J[2] = t))
        : (t = J[2])
      let tl = t,
        ts = Y.displayedContent,
        tc = `${ec ?? ""}
${Y.activeToneSectionId ?? ""}`,
        { editorView: td, proseMirrorStore: tu } = Y,
        tm = (0, r.iJ)(tu) ?? null
      ;(J[3] !== e3 || J[4] !== td || J[5] !== ew || J[6] !== to
        ? ((n = () => {
            if (null != td && !td.isDestroyed)
              return (td.dom.classList.toggle(th, !(0, s.j4)() && (to || !ew || e3)), () => td.dom.classList.remove(th))
          }),
          (g = [e3, td, ew, to]),
          (J[3] = e3),
          (J[4] = td),
          (J[5] = ew),
          (J[6] = to),
          (J[7] = n),
          (J[8] = g))
        : ((n = J[7]), (g = J[8])),
        (0, o.useEffect)(n, g),
        J[9] !== ei || J[10] !== td || J[11] !== ts || J[12] !== eL || J[13] !== eT || J[14] !== eB
          ? ((h = (e) => {
              var t
              let n, i
              e.stopPropagation()
              let a = (0, c.o)().parse(ts),
                r = tC(
                  e.currentTarget.ownerDocument.implementation.createHTMLDocument().body,
                  ei ? a : (td?.state.doc ?? a),
                ),
                o = (0, N.WW)(r)?.htmlText,
                l =
                  ((t = ts),
                  (n = ""),
                  (i = 0),
                  a.descendants((e) => {
                    if ("hard_break" !== e.type.name) return
                    let { start: a, end: r } = e.attrs
                    if ("number" != typeof a || "number" != typeof r) return
                    let o = t.slice(a, r)
                    ;("\\\n" === o || "\\\r\n" === o) && ((n += t.slice(i, a)), (i = a + 1))
                  }),
                  n + t.slice(i))
              ;(eL?.(l),
                eT?.(),
                (0, B.lW)(null == o ? l : { "text/plain": l, "text/html": o }, e).then((e) => {
                  e && eB?.()
                }))
            }),
            (J[9] = ei),
            (J[10] = td),
            (J[11] = ts),
            (J[12] = eL),
            (J[13] = eT),
            (J[14] = eB),
            (J[15] = h))
          : (h = J[15]))
      let tp = h,
        tf = "viewer" === e0
      J[16] !== e1 || J[17] !== tp || J[18] !== tf
        ? ((y = tf
            ? (0, i.jsx)(w.ms.Item, {
                disabled: e1,
                leftIcon: (0, i.jsx)(C.Gn, {}),
                onClick: tp,
                children: (0, i.jsx)(v.A, { id: "copyButton.copy", defaultMessage: "Copy" }),
              })
            : void 0),
          (J[16] = e1),
          (J[17] = tp),
          (J[18] = tf),
          (J[19] = y))
        : (y = J[19])
      let tg = y,
        tb = tf && "gap-2"
      ;(J[20] !== tb
        ? ((k = (0, p.A)("flex items-center in-data-[conversation-print]:hidden", tb)), (J[20] = tb), (J[21] = k))
        : (k = J[21]),
        J[22] !== e1 || J[23] !== tp || J[24] !== tf || J[25] !== eC
          ? ((j = tf && null == eC && (0, i.jsx)(G.B, { isDisabled: e1, onCopy: tp, renderButton: ty })),
            (J[22] = e1),
            (J[23] = tp),
            (J[24] = tf),
            (J[25] = eC),
            (J[26] = j))
          : (j = J[26]),
        J[27] !== e0 || J[28] !== td || J[29] !== e8 || J[30] !== ew || J[31] !== Y.historySummary
          ? ((S = (0, i.jsx)(ti, {
              presentation: e0,
              editorView: td,
              historySummary: Y.historySummary,
              isEditable: ew,
              isInteractionDisabled: e8,
            })),
            (J[27] = e0),
            (J[28] = td),
            (J[29] = e8),
            (J[30] = ew),
            (J[31] = Y.historySummary),
            (J[32] = S))
          : (S = J[32]),
        J[33] !== et || J[34] !== e1 || J[35] !== tp || J[36] !== tf
          ? ((I =
              !tf &&
              (0, i.jsxs)("div", {
                className: "flex items-center gap-1",
                children: [(0, i.jsx)(G.B, { isDisabled: e1, onCopy: tp }), et],
              })),
            (J[33] = et),
            (J[34] = e1),
            (J[35] = tp),
            (J[36] = tf),
            (J[37] = I))
          : (I = J[37]),
        J[38] !== ee || J[39] !== X || J[40] !== k || J[41] !== j || J[42] !== S || J[43] !== I
          ? ((D = (0, i.jsxs)("div", { className: k, children: [j, X, S, ee, I] })),
            (J[38] = ee),
            (J[39] = X),
            (J[40] = k),
            (J[41] = j),
            (J[42] = S),
            (J[43] = I),
            (J[44] = D))
          : (D = J[44]))
      let tx = null == ex ? void 0 : "!ps-0 !pe-2 !py-2"
      ;(J[45] !== ep?.isLocked ||
      J[46] !== eM ||
      J[47] !== eC ||
      J[48] !== eG ||
      J[49] !== eK ||
      J[50] !== Y.activeToneSectionId ||
      J[51] !== Y.displayedContent ||
      J[52] !== Y.selectToneSection ||
      J[53] !== Y.toneSections ||
      J[54] !== eY ||
      J[55] !== eX
        ? ((L =
            (null != Y.toneSections && Y.toneSections.length > 0) || (0, d.ie)(eX) || (null != eK && W(eX, eY))
              ? (0, i.jsx)(tv, {
                  activeSectionId: Y.activeToneSectionId ?? Y.toneSections?.[0]?.id ?? "",
                  disabled: ep?.isLocked,
                  isWriteLikeMeSubmitting: eM,
                  libraryFileId: eC,
                  metadata: eX,
                  onSelect: eG ?? Y.selectToneSection,
                  onWriteLikeMeAction: eK,
                  sections: Y.toneSections,
                  content: Y.displayedContent,
                  variant: eY,
                })
              : null),
          (J[45] = ep?.isLocked),
          (J[46] = eM),
          (J[47] = eC),
          (J[48] = eG),
          (J[49] = eK),
          (J[50] = Y.activeToneSectionId),
          (J[51] = Y.displayedContent),
          (J[52] = Y.selectToneSection),
          (J[53] = Y.toneSections),
          (J[54] = eY),
          (J[55] = eX),
          (J[56] = L))
        : (L = J[56]),
        J[57] !== et ||
        J[58] !== tg ||
        J[59] !== ex ||
        J[60] !== ta ||
        J[61] !== tf ||
        J[62] !== eC ||
        J[63] !== eZ ||
        J[64] !== eQ ||
        J[65] !== er
          ? ((T = tf
              ? (eZ?.(tg) ??
                (0, i.jsx)(R.jH, {
                  icon: (0, i.jsx)(M.I, { asset: l.g }),
                  libraryBreadcrumb: null == eC ? null : (0, i.jsx)(_.x, { libraryFileId: eC }),
                  tooltipBreadcrumb: null == eC ? null : (0, i.jsx)(_.x, { libraryFileId: eC, variant: "text" }),
                  title:
                    "string" == typeof eQ
                      ? eQ
                      : ta.formatMessage({ id: "codex.writingBlock.header.title.fallback", defaultMessage: "Writing" }),
                  children: (0, i.jsxs)(x.h, { libraryFileId: eC, versionHistoryAction: er, children: [et, tg] }),
                }))
              : ex),
            (J[57] = et),
            (J[58] = tg),
            (J[59] = ex),
            (J[60] = ta),
            (J[61] = tf),
            (J[62] = eC),
            (J[63] = eZ),
            (J[64] = eQ),
            (J[65] = er),
            (J[66] = T))
          : (T = J[66]))
      let tk = tf ? et : void 0,
        tj = tf ? er : void 0
      ;(J[67] !== eQ || J[68] !== eY
        ? ((P =
            eQ ??
            ("email" === eY
              ? (0, i.jsx)(v.A, { id: "codex.writingBlock.email.header.title.fallback", defaultMessage: "Email" })
              : (0, i.jsx)(v.A, { id: "codex.writingBlock.header.title.fallback", defaultMessage: "Writing" }))),
          (J[67] = eQ),
          (J[68] = eY),
          (J[69] = P))
        : (P = J[69]),
        J[70] !== tc ||
        J[71] !== ep?.emailRowsCapabilities ||
        J[72] !== em ||
        J[73] !== ew ||
        J[74] !== tn ||
        J[75] !== eE ||
        J[76] !== eV ||
        J[77] !== eW ||
        J[78] !== eY
          ? ((O =
              "email" === eY
                ? (0, i.jsx)(eN, {
                    ...ep?.emailRowsCapabilities,
                    isRecipientEditable: ew && !tn && null != eV,
                    isSubjectEditable: ew && !tn && null != eW,
                    metadata: em,
                    onBlur: eE,
                    onRecipientChange: eV,
                    onSubjectChange: eW,
                    subjectKey: tc,
                  })
                : null),
            (J[70] = tc),
            (J[71] = ep?.emailRowsCapabilities),
            (J[72] = em),
            (J[73] = ew),
            (J[74] = tn),
            (J[75] = eE),
            (J[76] = eV),
            (J[77] = eW),
            (J[78] = eY),
            (J[79] = O))
          : (O = J[79]),
        J[80] !== eo ||
        J[81] !== ei ||
        J[82] !== e2 ||
        J[83] !== tc ||
        J[84] !== e3 ||
        J[85] !== ec ||
        J[86] !== ed ||
        J[87] !== eu ||
        J[88] !== td ||
        J[89] !== e5 ||
        J[90] !== ew ||
        J[91] !== te ||
        J[92] !== tt ||
        J[93] !== eA ||
        J[94] !== eE ||
        J[95] !== eD ||
        J[96] !== eU ||
        J[97] !== ez ||
        J[98] !== e$ ||
        J[99] !== tl ||
        J[100] !== Y ||
        J[101] !== eY
          ? ((z =
              null == ec
                ? (0, i.jsx)("div", {
                    ref: N.KQ,
                    className: (0, p.A)(u.p.root, "text-size-chat text-default [unicode-bidi:plaintext]"),
                    "data-markdown-copy-content": !0,
                    dir: "auto",
                    children: (0, i.jsx)(A.r, {
                      enabled: !0 === ei,
                      streamId: Y.activeToneSectionId ?? "",
                      text: Y.displayedContent,
                      children: tw,
                    }),
                  })
                : (0, i.jsxs)("div", {
                    ref: eu,
                    className: (0, p.A)("relative", e5 && "flex grow flex-col"),
                    onKeyDownCapture: (e) => {
                      ;(ez?.(e),
                        "Escape" === e.key &&
                          !e.defaultPrevented &&
                          null != eU &&
                          null != td &&
                          (0, K.J)(td) &&
                          (e.preventDefault(), e.stopPropagation(), eU()))
                    },
                    onPointerDownCapture: e$,
                    children: [
                      (0, i.jsx)("div", {
                        className: (0, p.A)("content-mUPWP6", {
                          "flex grow flex-col": e5,
                          "opacity-40": "slides" === eY && tt,
                        }),
                        "aria-busy": ("slides" === eY && tt) || void 0,
                        "data-markdown-copy-content": !0,
                        dir: "auto",
                        children: (0, i.jsx)(U, {
                          bufferStreamingContent: ei,
                          ariaLabel: tl,
                          className: (0, p.A)("magic-edit-minimal", e5 && u.p.page, {
                            "header-magic-edit-composer-open": te,
                            "magic-edit-submitting": tt,
                          }),
                          createEditor: e2,
                          editable: ew && !e3,
                          editorClassName: "leading-relaxed",
                          editorKey: tc,
                          onBlur: eE,
                          onBeforeExternalContentUpdate: eA,
                          onChange: (e) => {
                            eD?.(e, Y.activeToneSectionId)
                          },
                          placeholder: tl,
                          state: Y,
                        }),
                      }),
                      null == eo ? null : (0, i.jsx)(F, { editorView: td, revision: eo }),
                      ed,
                    ],
                  })),
            (J[80] = eo),
            (J[81] = ei),
            (J[82] = e2),
            (J[83] = tc),
            (J[84] = e3),
            (J[85] = ec),
            (J[86] = ed),
            (J[87] = eu),
            (J[88] = td),
            (J[89] = e5),
            (J[90] = ew),
            (J[91] = te),
            (J[92] = tt),
            (J[93] = eA),
            (J[94] = eE),
            (J[95] = eD),
            (J[96] = eU),
            (J[97] = ez),
            (J[98] = e$),
            (J[99] = tl),
            (J[100] = Y),
            (J[101] = eY),
            (J[102] = z))
          : (z = J[102]),
        J[103] !== e3 || J[104] !== td || J[105] !== ew || J[106] !== Y.emojiSuggestionState
          ? (($ =
              ew && !e3 && null != td && null != Y.emojiSuggestionState
                ? (0, i.jsx)(eR, { editorView: td, suggestion: Y.emojiSuggestionState })
                : null),
            (J[103] = e3),
            (J[104] = td),
            (J[105] = ew),
            (J[106] = Y.emojiSuggestionState),
            (J[107] = $))
          : ($ = J[107]),
        J[108] !== e3 || J[109] !== td || J[110] !== e7 || J[111] !== ew || J[112] !== eF || J[113] !== Y.slashMenuState
          ? ((V =
              !ew || e3 || null == td || e7
                ? null
                : (0, i.jsx)(e6, {
                    editorView: td,
                    onExecute: (e, t) => {
                      let n = { commandId: e, query: t, view: td }
                      null == eF ? (0, K.r0)(n) : eF(n)
                    },
                    state: Y.slashMenuState,
                  })),
            (J[108] = e3),
            (J[109] = td),
            (J[110] = e7),
            (J[111] = ew),
            (J[112] = eF),
            (J[113] = Y.slashMenuState),
            (J[114] = V))
          : (V = J[114]),
        J[115] !== td ||
        J[116] !== e4 ||
        J[117] !== e9 ||
        J[118] !== ew ||
        J[119] !== to ||
        J[120] !== e_ ||
        J[121] !== eI ||
        J[122] !== eP ||
        J[123] !== eO ||
        J[124] !== tm ||
        J[125] !== Y.emojiSuggestionState ||
        J[126] !== Y.proseMirrorStore ||
        J[127] !== Y.selectionSummary
          ? ((q =
              !ew ||
              e4 ||
              null == td ||
              null != Y.emojiSuggestionState ||
              (Y.selectionSummary.isCollapsed && null == (0, m.Bp)(tm))
                ? null
                : (0, i.jsx)(eq, {
                    editorView: td,
                    isEditSelectionLoading: e9,
                    isOpenLinkModifierPressed: to,
                    onAskForChanges: e_,
                    onCancelEditSelection: eI,
                    onEditSelection: eP,
                    onEditSelectionOpenChange: eO,
                    proseMirrorStore: Y.proseMirrorStore,
                  })),
            (J[115] = td),
            (J[116] = e4),
            (J[117] = e9),
            (J[118] = ew),
            (J[119] = to),
            (J[120] = e_),
            (J[121] = eI),
            (J[122] = eP),
            (J[123] = eO),
            (J[124] = tm),
            (J[125] = Y.emojiSuggestionState),
            (J[126] = Y.proseMirrorStore),
            (J[127] = Y.selectionSummary),
            (J[128] = q))
          : (q = J[128]),
        J[129] !== tg ||
        J[130] !== ts ||
        J[131] !== D ||
        J[132] !== tx ||
        J[133] !== L ||
        J[134] !== T ||
        J[135] !== tk ||
        J[136] !== tj ||
        J[137] !== P ||
        J[138] !== O ||
        J[139] !== z ||
        J[140] !== $ ||
        J[141] !== V ||
        J[142] !== q ||
        J[143] !== eJ ||
        J[144] !== eY ||
        J[145] !== ea
          ? ((H = (0, i.jsxs)(tr.$7, {
              viewerDownloadControl: ea,
              actions: D,
              "data-markdown-copy": "rich-block",
              "data-markdown-copy-text": ts,
              "data-testid": eJ,
              "data-writing-block-variant": eY,
              headerClassName: tx,
              inlineContent: L,
              leadingContent: T,
              viewerMenuItems: tk,
              viewerVersionHistoryMenuItem: tj,
              viewerCopyMenuItem: tg,
              title: P,
              children: [O, z, $, V, q],
            })),
            (J[129] = tg),
            (J[130] = ts),
            (J[131] = D),
            (J[132] = tx),
            (J[133] = L),
            (J[134] = T),
            (J[135] = tk),
            (J[136] = tj),
            (J[137] = P),
            (J[138] = O),
            (J[139] = z),
            (J[140] = $),
            (J[141] = V),
            (J[142] = q),
            (J[143] = eJ),
            (J[144] = eY),
            (J[145] = ea),
            (J[146] = H))
          : (H = J[146]))
      let tM = H
      return (
        J[147] !== tM || J[148] !== eH
          ? ((Z = null == eH ? tM : eH(tM.props)), (J[147] = tM), (J[148] = eH), (J[149] = Z))
          : (Z = J[149]),
        Z
      )
    }
    function tw(e) {
      return (0, i.jsx)(tk, { text: e })
    }
    function ty(e) {
      return (0, i.jsx)(R.DW, { ...e, uniform: !0 })
    }
    function tk(e) {
      let t,
        n,
        r,
        l = (0, a.c)(7),
        { text: s } = e,
        d = (0, f.gh)(L.u),
        m = (0, h.Rn)(),
        g = (0, o.useContext)(D.c),
        b = m?.shouldBlockExternalEgress === !0 || "restricted" === g
      l[0] !== b || l[1] !== d || l[2] !== s
        ? ((t = (e) => {
            null != e &&
              tC(e, (0, c.o)().parse(s), (e, t) => {
                let n = (n) => {
                  n.defaultPrevented ||
                    n.button > 1 ||
                    (n.preventDefault(),
                    b && (0, j.i)(t)
                      ? (0, S.qf)(d, y.ExternalLinkConfirmationDialog, {
                          ...(0, k.kg)({
                            event: {
                              altKey: n.altKey,
                              button: n.button,
                              ctrlKey: n.ctrlKey,
                              currentTarget: e,
                              metaKey: n.metaKey,
                              shiftKey: n.shiftKey,
                              target: n.target,
                            },
                            href: t,
                            initiator: "open_in_browser_bridge",
                          }),
                          href: (0, j.f)(t),
                          initiator: "open_in_browser_bridge",
                        })
                      : (0, k.PQ)({ event: n, href: t, initiator: "open_in_browser_bridge" }))
                }
                ;(e.addEventListener("click", n),
                  e.addEventListener("auxclick", n),
                  b && (0, j.i)(t) && (e.addEventListener("contextmenu", tM), e.addEventListener("dragstart", tj)))
              })
          }),
          (l[0] = b),
          (l[1] = d),
          (l[2] = s),
          (l[3] = t))
        : (t = l[3])
      let v = t
      return (
        l[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, p.A)("ProseMirror", u.p.content, "leading-relaxed")), (l[4] = n))
          : (n = l[4]),
        l[5] !== v ? ((r = (0, i.jsx)("div", { ref: v, className: n })), (l[5] = v), (l[6] = r)) : (r = l[6]),
        r
      )
    }
    function tj(e) {
      return e.preventDefault()
    }
    function tM(e) {
      return e.preventDefault()
    }
    function tC(e, t, n) {
      let i = g.ZF.fromSchema(t.type.schema).serializeFragment(t.content, { document: e.ownerDocument })
      for (let e of i.querySelectorAll("a[href]")) {
        let t = (0, I.G)(e.getAttribute("href") ?? "")
        if (null == t) {
          e.replaceWith(...e.childNodes)
          continue
        }
        n?.(e, t)
      }
      for (let e of i.querySelectorAll('input[type="checkbox"]')) e.disabled = !0
      return (e.replaceChildren(i), e)
    }
    function tS(e) {
      let t,
        n,
        l,
        s,
        c,
        d,
        u,
        m,
        p,
        f,
        g,
        b = (0, a.c)(23)
      ;(b[0] !== e
        ? (({
            activeToneSectionId: t,
            content: n,
            externalContentUpdate: l,
            onToneSectionSelect: s,
            proseMirrorStore: c,
            render: d,
            toneSections: u,
            ...m
          } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = n),
          (b[3] = l),
          (b[4] = s),
          (b[5] = c),
          (b[6] = d),
          (b[7] = u),
          (b[8] = m))
        : ((t = b[1]), (n = b[2]), (l = b[3]), (s = b[4]), (c = b[5]), (d = b[6]), (u = b[7]), (m = b[8])),
        b[9] !== t || b[10] !== n || b[11] !== l || b[12] !== s || b[13] !== c || b[14] !== u
          ? ((p = {
              activeToneSectionId: t,
              content: n,
              externalContentUpdate: l,
              onToneSectionSelect: s,
              proseMirrorStore: c,
              toneSections: u,
            }),
            (b[9] = t),
            (b[10] = n),
            (b[11] = l),
            (b[12] = s),
            (b[13] = c),
            (b[14] = u),
            (b[15] = p))
          : (p = b[15]))
      let v = (function (e) {
        let t,
          n,
          i,
          l = (0, a.c)(18),
          {
            activeToneSectionId: s,
            content: c,
            externalContentUpdate: d,
            onToneSectionSelect: u,
            proseMirrorStore: m,
            toneSections: p,
          } = e,
          [f] = (0, o.useState)(r.Gi),
          g = m ?? f,
          b = (0, r.TP)(g),
          [v, h] = (0, o.useState)(p?.[0]?.id ?? null),
          x = s ?? v
        l[0] !== x || l[1] !== p
          ? ((t = p?.find((e) => e.id === x) ?? p?.[0]), (l[0] = x), (l[1] = p), (l[2] = t))
          : (t = l[2])
        let w = t,
          y = w?.id,
          k = w?.content ?? c,
          j = null != m
        return (
          l[3] !== w?.id || l[4] !== s || l[5] !== u || l[6] !== g
            ? ((n = (e) => {
                e !== w?.id && (g.setView(null), null == s && h(e), u?.(e))
              }),
              (l[3] = w?.id),
              (l[4] = s),
              (l[5] = u),
              (l[6] = g),
              (l[7] = n))
            : (n = l[7]),
          l[8] !== w ||
          l[9] !== d ||
          l[10] !== b ||
          l[11] !== g ||
          l[12] !== y ||
          l[13] !== k ||
          l[14] !== j ||
          l[15] !== n ||
          l[16] !== p
            ? ((i = {
                ...b,
                activeToneSection: w,
                activeToneSectionId: y,
                displayedContent: k,
                externalContentUpdate: d,
                isProseMirrorStoreShared: j,
                proseMirrorStore: g,
                selectToneSection: n,
                toneSections: p,
              }),
              (l[8] = w),
              (l[9] = d),
              (l[10] = b),
              (l[11] = g),
              (l[12] = y),
              (l[13] = k),
              (l[14] = j),
              (l[15] = n),
              (l[16] = p),
              (l[17] = i))
            : (i = l[17]),
          i
        )
      })(p)
      b[16] !== v || b[17] !== m
        ? ((f = (e) => (0, i.jsx)(tx, { ...m, ...e, state: v })), (b[16] = v), (b[17] = m), (b[18] = f))
        : (f = b[18])
      let h = f
      return (
        b[19] !== d || b[20] !== h || b[21] !== v
          ? ((g = d?.({ renderView: h, state: v }) ?? h()), (b[19] = d), (b[20] = h), (b[21] = v), (b[22] = g))
          : (g = b[22]),
        g
      )
    }
  },
  v9AI(e, t, n) {
    var i = n("Kh9O"),
      a = n("fo2r"),
      r = n("vNuC"),
      o = n("OWtl"),
      l = n("BUfb")
    let s = (0, a.T1)(o.u, (e, { signal: t, scope: n }) => {
      let a = t(null),
        o = null,
        s = null
      return {
        state$: a,
        update(e, t) {
          let c = n.get(a)
          if (c?.dismissed == null) {
            if (null != c && !c.isStreaming) {
              if (s !== e.receivedMarkdown && null != c.changes)
                try {
                  ;(e.receivedMarkdown.length > 2e4 ||
                    (0, l.$e)((0, i.o)().parse(e.receivedMarkdown)).text !== c.changes.text) &&
                    n.set(a, { ...c, dismissed: "error" })
                } catch {
                  n.set(a, { ...c, dismissed: "error" })
                }
              s = e.receivedMarkdown
              return
            }
            if (
              ((s = e.receivedMarkdown),
              (!e.isStreaming && !e.isComplete) || e.previousMarkdown.length + e.receivedMarkdown.length > 2e4)
            )
              return void n.set(a, {
                changes: null,
                isStreaming: !1,
                expiresAt: null,
                persistsUntilEdit: "until-first-edit" === t,
                dismissed: "error",
              })
            try {
              let s = (0, i.o)()
              o?.markdown !== e.previousMarkdown &&
                (o = { markdown: e.previousMarkdown, doc: s.parse(e.previousMarkdown) })
              let c = (0, l.Rn)({
                  previousDoc: o.doc,
                  receivedDoc: s.parse(e.isStreaming ? (0, r.J)(e.receivedMarkdown).markdown : e.receivedMarkdown),
                  isStreaming: e.isStreaming,
                  endsAtWordBoundary: /\s$/u.test(e.receivedMarkdown),
                }),
                d = e.isStreaming || null == c ? null : (0, l.V4)(c.text, t)
              n.set(a, {
                changes: c,
                isStreaming: e.isStreaming,
                expiresAt: null == d ? null : Date.now() + d,
                persistsUntilEdit: "until-first-edit" === t,
                dismissed: null,
              })
            } catch {
              n.set(a, {
                changes: null,
                isStreaming: !1,
                expiresAt: null,
                persistsUntilEdit: "until-first-edit" === t,
                dismissed: "error",
              })
            }
          }
        },
        dismiss(e) {
          let t = n.get(a)
          null != t && null == t.dismissed && n.set(a, { ...t, dismissed: e })
        },
      }
    })
    n.d(
      t,
      {},
      {
        $: s,
        F: function (e, t) {
          let n = e.get(s, t),
            i = e.get(n.state$)
          null == i || i.persistsUntilEdit || n.dismiss("copy")
        },
      },
    )
  },
  s1zV(e, t, n) {
    var i = n("alUj"),
      a = n("niyd"),
      r = n("uuN8"),
      o = n("bVeK")
    n.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            n,
            l = (0, a.c)(6),
            { className: s, isDisabled: c, onCopy: d, renderButton: u } = e
          return (
            l[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = { copy: (0, i.jsx)(o.Gn, {}), copied: (0, i.jsx)(o.jFs, {}) }), (l[0] = t))
              : (t = l[0]),
            l[1] !== s || l[2] !== c || l[3] !== d || l[4] !== u
              ? ((n = (0, i.jsx)(r.i, {
                  className: s,
                  icons: t,
                  isDisabled: c,
                  iconOnly: !0,
                  renderButton: u,
                  tooltipSideOffset: 0,
                  variant: "toolbar",
                  onCopy: d,
                })),
                (l[1] = s),
                (l[2] = c),
                (l[3] = d),
                (l[4] = u),
                (l[5] = n))
              : (n = l[5]),
            n
          )
        },
      },
    )
  },
  JIxO(e, t, n) {
    n.d(t, { $f: () => b, $7: () => p, JT: () => g })
    var i = n("alUj"),
      a = n("niyd"),
      r = n("on57"),
      o = n("AApV"),
      l = n("LpCf")
    let s = (0, o.forwardRef)(function (e, t) {
        let n,
          o,
          s,
          c,
          d,
          u,
          m,
          p,
          f,
          g,
          b,
          v,
          h,
          x,
          w,
          y,
          k,
          j,
          M,
          C,
          S,
          E,
          _,
          A,
          N,
          I,
          D = (0, a.c)(53)
        return (
          D[0] !== e
            ? (({
                className: u,
                backgroundProps: n,
                backgroundStyle: o,
                borderProps: s,
                borderStyle: c,
                children: d,
                style: p,
                ...m
              } = e),
              (D[0] = e),
              (D[1] = n),
              (D[2] = o),
              (D[3] = s),
              (D[4] = c),
              (D[5] = d),
              (D[6] = u),
              (D[7] = m),
              (D[8] = p))
            : ((n = D[1]), (o = D[2]), (s = D[3]), (c = D[4]), (d = D[5]), (u = D[6]), (m = D[7]), (p = D[8])),
          D[9] !== n ? ((f = n ?? {}), (D[9] = n), (D[10] = f)) : (f = D[10]),
          D[11] !== f
            ? (({ className: g, style: b, ...v } = f), (D[11] = f), (D[12] = g), (D[13] = b), (D[14] = v))
            : ((g = D[12]), (b = D[13]), (v = D[14])),
          D[15] !== s ? ((h = s ?? {}), (D[15] = s), (D[16] = h)) : (h = D[16]),
          D[17] !== h
            ? (({ className: x, style: w, ...y } = h), (D[17] = h), (D[18] = x), (D[19] = w), (D[20] = y))
            : ((x = D[18]), (w = D[19]), (y = D[20])),
          D[21] !== u
            ? ((k = (0, r.A)(
                "group/writing-block-surface relative isolate w-full min-w-0 overflow-clip rounded-[var(--oai-wb-radius)] [box-shadow:var(--oai-wb-shadow)] [color:var(--oai-wb-text-primary)] [contain:inline-size] [font-family:var(--oai-wb-font-sans)]",
                u,
              )),
              (D[21] = u),
              (D[22] = k))
            : (k = D[22]),
          D[23] !== p ? ((j = { ...l.w, ...p }), (D[23] = p), (D[24] = j)) : (j = D[24]),
          D[25] !== g
            ? ((M = (0, r.A)(
                "pointer-events-none absolute inset-0 rounded-[inherit]",
                "z-[-1] [background:var(--oai-wb-surface-primary)]",
                g,
              )),
              (D[25] = g),
              (D[26] = M))
            : (M = D[26]),
          D[27] !== b || D[28] !== o ? ((C = { ...b, ...o }), (D[27] = b), (D[28] = o), (D[29] = C)) : (C = D[29]),
          D[30] !== v || D[31] !== M || D[32] !== C
            ? ((S = (0, i.jsx)("div", { ...v, "aria-hidden": !0, className: M, style: C })),
              (D[30] = v),
              (D[31] = M),
              (D[32] = C),
              (D[33] = S))
            : (S = D[33]),
          D[34] !== d
            ? ((E = (0, i.jsx)("div", { className: "relative z-[1]", children: d })), (D[34] = d), (D[35] = E))
            : (E = D[35]),
          D[36] !== x
            ? ((_ = (0, r.A)(
                "pointer-events-none absolute inset-0 rounded-[inherit]",
                "z-[2] [box-shadow:inset_0_0_0_1px_var(--oai-wb-border)] group-hover/writing-block-surface:[box-shadow:inset_0_0_0_1px_var(--oai-wb-border-hover)]",
                x,
              )),
              (D[36] = x),
              (D[37] = _))
            : (_ = D[37]),
          D[38] !== w || D[39] !== c ? ((A = { ...w, ...c }), (D[38] = w), (D[39] = c), (D[40] = A)) : (A = D[40]),
          D[41] !== y || D[42] !== A || D[43] !== _
            ? ((N = (0, i.jsx)("div", { ...y, "aria-hidden": !0, className: _, style: A })),
              (D[41] = y),
              (D[42] = A),
              (D[43] = _),
              (D[44] = N))
            : (N = D[44]),
          D[45] !== m || D[46] !== t || D[47] !== N || D[48] !== k || D[49] !== j || D[50] !== S || D[51] !== E
            ? ((I = (0, i.jsxs)("div", {
                className: k,
                "data-oai-writing-block-surface": "",
                ref: t,
                style: j,
                ...m,
                children: [S, E, N],
              })),
              (D[45] = m),
              (D[46] = t),
              (D[47] = N),
              (D[48] = k),
              (D[49] = j),
              (D[50] = S),
              (D[51] = E),
              (D[52] = I))
            : (I = D[52]),
          I
        )
      }),
      c = (0, o.forwardRef)(function (e, t) {
        let n,
          o,
          s,
          c,
          d,
          u,
          m,
          p,
          f,
          g,
          b,
          v,
          h,
          x,
          w = (0, a.c)(29)
        return (
          w[0] !== e
            ? (({ className: o, actions: n, inlineContent: s, leadingContent: c, title: m, style: u, ...d } = e),
              (w[0] = e),
              (w[1] = n),
              (w[2] = o),
              (w[3] = s),
              (w[4] = c),
              (w[5] = d),
              (w[6] = u),
              (w[7] = m))
            : ((n = w[1]), (o = w[2]), (s = w[3]), (c = w[4]), (d = w[5]), (u = w[6]), (m = w[7])),
          w[8] !== o
            ? ((p = (0, r.A)(
                "flex min-w-0 select-none items-center gap-[calc(var(--oai-wb-spacing)*2)] px-[calc(var(--oai-wb-spacing)*4)] py-[calc(var(--oai-wb-spacing)*2.5)]",
                o,
              )),
              (w[8] = o),
              (w[9] = p))
            : (p = w[9]),
          w[10] !== u ? ((f = { ...l.w, ...u }), (w[10] = u), (w[11] = f)) : (f = w[11]),
          w[12] !== c || w[13] !== m
            ? ((g =
                c ??
                (0, i.jsx)("div", {
                  className:
                    "min-w-0 flex-[0_1_auto] overflow-hidden text-ellipsis whitespace-nowrap [color:var(--oai-wb-text-secondary)] [font-size:var(--oai-wb-font-size)] font-medium",
                  children: m,
                })),
              (w[12] = c),
              (w[13] = m),
              (w[14] = g))
            : (g = w[14]),
          w[15] !== s
            ? ((b = null == s ? null : (0, i.jsx)("div", { className: "min-w-0 flex-[1_1_auto]", children: s })),
              (w[15] = s),
              (w[16] = b))
            : (b = w[16]),
          w[17] !== g || w[18] !== b
            ? ((v = (0, i.jsxs)("div", {
                className: "flex min-w-0 flex-[1_1_auto] items-center gap-[calc(var(--oai-wb-spacing)*2)]",
                children: [g, b],
              })),
              (w[17] = g),
              (w[18] = b),
              (w[19] = v))
            : (v = w[19]),
          w[20] !== n
            ? ((h =
                null == n
                  ? null
                  : (0, i.jsx)("div", {
                      className: "flex flex-[0_0_auto] items-center gap-[var(--oai-wb-spacing)]",
                      children: n,
                    })),
              (w[20] = n),
              (w[21] = h))
            : (h = w[21]),
          w[22] !== d || w[23] !== t || w[24] !== p || w[25] !== f || w[26] !== v || w[27] !== h
            ? ((x = (0, i.jsxs)("header", { className: p, ref: t, style: f, ...d, children: [v, h] })),
              (w[22] = d),
              (w[23] = t),
              (w[24] = p),
              (w[25] = f),
              (w[26] = v),
              (w[27] = h),
              (w[28] = x))
            : (x = w[28]),
          x
        )
      }),
      d = (0, o.forwardRef)(function (e, t) {
        let n,
          r,
          o,
          l,
          d,
          u,
          m,
          p,
          f,
          g,
          b = (0, a.c)(21)
        return (
          b[0] !== e
            ? (({
                className: o,
                actions: n,
                children: r,
                headerClassName: l,
                inlineContent: d,
                leadingContent: u,
                title: p,
                ...m
              } = e),
              (b[0] = e),
              (b[1] = n),
              (b[2] = r),
              (b[3] = o),
              (b[4] = l),
              (b[5] = d),
              (b[6] = u),
              (b[7] = m),
              (b[8] = p))
            : ((n = b[1]), (r = b[2]), (o = b[3]), (l = b[4]), (d = b[5]), (u = b[6]), (m = b[7]), (p = b[8])),
          b[9] !== n || b[10] !== l || b[11] !== d || b[12] !== u || b[13] !== p
            ? ((f = (0, i.jsx)(c, { actions: n, className: l, inlineContent: d, leadingContent: u, title: p })),
              (b[9] = n),
              (b[10] = l),
              (b[11] = d),
              (b[12] = u),
              (b[13] = p),
              (b[14] = f))
            : (f = b[14]),
          b[15] !== r || b[16] !== o || b[17] !== m || b[18] !== t || b[19] !== f
            ? ((g = (0, i.jsxs)(s, { className: o, ref: t, ...m, children: [f, r] })),
              (b[15] = r),
              (b[16] = o),
              (b[17] = m),
              (b[18] = t),
              (b[19] = f),
              (b[20] = g))
            : (g = b[20]),
          g
        )
      })
    var u = "editorControls-fA0_fZ"
    let m =
      "[--wb-surface-primary:color-mix(in_srgb,var(--color-surface-elevated-secondary)_86%,var(--color-surface))] [--wb-accent:var(--color-accent)] [--wb-interactive-background:var(--color-background-secondary-ghost-hover)] [--wb-on-accent:var(--color-text-on-accent)] [--wb-selection:var(--color-background-text-selection)] [--wb-font-size:var(--codex-chat-font-size,0.875rem)]"
    function p(e) {
      let t,
        n,
        o,
        l,
        s,
        c,
        p,
        g,
        b,
        v,
        h,
        x,
        w,
        y = (0, a.c)(28)
      if (y[0] !== e) {
        let {
          actions: i,
          "data-writing-block-variant": a,
          className: r,
          headerActions: d,
          headerClassName: u,
          inlineContent: m,
          inlineControlsAppearance: f,
          status: b,
          viewerCopyMenuItem: v,
          viewerDownloadControl: h,
          viewerEditingControls: x,
          viewerMenuItems: w,
          viewerVersionHistoryMenuItem: k,
          viewerPrimaryAction: j,
          viewerTitleControl: M,
          ...C
        } = e
        ;((t = i),
          (g = a),
          (n = r),
          (o = d),
          (l = u),
          (s = m),
          (p = b),
          (c = C),
          (y[0] = e),
          (y[1] = t),
          (y[2] = n),
          (y[3] = o),
          (y[4] = l),
          (y[5] = s),
          (y[6] = c),
          (y[7] = p),
          (y[8] = g))
      } else ((t = y[1]), (n = y[2]), (o = y[3]), (l = y[4]), (s = y[5]), (c = y[6]), (p = y[7]), (g = y[8]))
      y[9] !== t || y[10] !== o ? ((b = t ?? o?.map(f)), (y[9] = t), (y[10] = o), (y[11] = b)) : (b = y[11])
      let k = "email" === g && "sm:[--wb-editor-default-padding-left-units:5]"
      y[12] !== n || y[13] !== k
        ? ((v = (0, r.A)("frame-aD2tvA", u, "z-10 clear-both my-4", k, m, n)), (y[12] = n), (y[13] = k), (y[14] = v))
        : (v = y[14])
      let j = null == c.leadingContent && ("email" === g ? "ps-4 sm:ps-5" : "ps-5")
      return (
        y[15] !== l || y[16] !== j
          ? ((h = (0, r.A)("header-rXCNwJ", "sticky z-10 pe-2 pt-2 pb-2 [--wb-font-size:var(--text-sm)]", j, l)),
            (y[15] = l),
            (y[16] = j),
            (y[17] = h))
          : (h = y[17]),
        y[18] !== s || y[19] !== p
          ? ((x = null == p ? s : (0, i.jsxs)(i.Fragment, { children: [p, s] })), (y[18] = s), (y[19] = p), (y[20] = x))
          : (x = y[20]),
        y[21] !== c || y[22] !== b || y[23] !== v || y[24] !== h || y[25] !== x || y[26] !== g
          ? ((w = (0, i.jsx)(d, {
              "data-writing-block-variant": g,
              actions: b,
              className: v,
              headerClassName: h,
              inlineContent: x,
              ...c,
            })),
            (y[21] = c),
            (y[22] = b),
            (y[23] = v),
            (y[24] = h),
            (y[25] = x),
            (y[26] = g),
            (y[27] = w))
          : (w = y[27]),
        w
      )
    }
    function f(e) {
      let { id: t, content: n } = e
      return (0, i.jsx)(o.Fragment, { children: n }, t)
    }
    function g(e) {
      let t,
        n,
        o,
        l,
        c = (0, a.c)(8)
      return (
        c[0] !== e ? (({ className: t, ...n } = e), (c[0] = e), (c[1] = t), (c[2] = n)) : ((t = c[1]), (n = c[2])),
        c[3] !== t ? ((o = (0, r.A)(u, m, t)), (c[3] = t), (c[4] = o)) : (o = c[4]),
        c[5] !== n || c[6] !== o
          ? ((l = (0, i.jsx)(s, { className: o, ...n })), (c[5] = n), (c[6] = o), (c[7] = l))
          : (l = c[7]),
        l
      )
    }
    function b(e) {
      let t,
        n,
        o,
        l,
        s = (0, a.c)(8)
      return (
        s[0] !== e ? (({ className: t, ...n } = e), (s[0] = e), (s[1] = t), (s[2] = n)) : ((t = s[1]), (n = s[2])),
        s[3] !== t ? ((o = (0, r.A)("editorRegion-y_pd0L", u, m, t)), (s[3] = t), (s[4] = o)) : (o = s[4]),
        s[5] !== n || s[6] !== o
          ? ((l = (0, i.jsx)("div", { className: o, ...n })), (s[5] = n), (s[6] = o), (s[7] = l))
          : (l = s[7]),
        l
      )
    }
  },
  XB5P(e, t, n) {
    let i = (0, n("xvF4").a)({
      name: "text-bold-sm-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 4.740234, y: 3.859375, width: 6.520508, height: 8.28125 },
        visualBounds: { x: 4.740234, y: 3.859375, width: 6.520508, height: 8.28125 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.740234, y: 3.859375, width: 6.520508, height: 8.28125 },
        center: { x: 8.000488, y: 8 },
        insets: { top: 3.859375, right: 4.739258, bottom: 3.859375, left: 4.740234 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000488, y: 8 }, foreground: { x: 8.000488, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M8.35 3.8625c0.7875 0 1.4125 0.2 1.8375 0.55 0.425 0.3375 0.6625 0.8375 0.6625 1.4625 0 0.875-0.65 1.6875-1.5125 1.825l-0.0875 0.0125v0.0875l0.1 0c1.1125 0.0875 1.9125 0.95 1.9125 2.0125 0 0.725-0.275 1.3-0.7625 1.7-0.475 0.4-1.1875 0.625-2.0875 0.625h-2.875c-0.2625 0-0.4625-0.075-0.5875-0.2125-0.1375-0.1375-0.2125-0.3375-0.2125-0.6125v-6.625c0-0.275 0.075-0.475 0.2125-0.6125 0.125-0.1375 0.325-0.2125 0.5875-0.2125h2.8125zM6.325 11.0125h1.6375c0.525 0 0.95-0.1 1.2375-0.3375 0.2875-0.225 0.4375-0.575 0.4375-1 0-0.425-0.15-0.7625-0.45-0.9875-0.3-0.225-0.7375-0.3375-1.275-0.3375h-1.5875v2.6625zM6.325 7.3875h1.375c0.4875 0 0.8875-0.1125 1.175-0.325 0.275-0.2125 0.425-0.525 0.425-0.9125 0-0.3625-0.125-0.6625-0.375-0.8625-0.25-0.2-0.6-0.3-1.0375-0.3h-1.5625v2.4z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { a: i })
  },
}
//# sourceMappingURL=953347.30299a399a.js.map
