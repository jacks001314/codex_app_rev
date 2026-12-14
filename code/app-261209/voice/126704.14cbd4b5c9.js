export const __rspack_esm_ids = [126704]
export const __webpack_modules__ = {
  ZhWf(e, t, r) {
    var o,
      a =
        (((o = {}).CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_UNSPECIFIED =
          "CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_UNSPECIFIED"),
        (o.CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_HOVER = "CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_HOVER"),
        (o.CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_STOP = "CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_STOP"),
        (o.CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_SEND = "CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_SEND"),
        (o.UNRECOGNIZED = "UNRECOGNIZED"),
        o)
    r.d(
      t,
      {},
      {
        BE: { $type: "protobuf_analytics_events.v1.ChatgptVoiceDictationInteraction" },
        Fv: { $type: "protobuf_analytics_events.v1.ChatgptVoiceDictationErrorObserved" },
        p1: a,
      },
    )
  },
  JAPD(e, t, r) {
    var o = r("MW7d"),
      a = r("Mq0M"),
      s = r("eShZ")
    function i(e, t, r, o) {
      let i = "unknown"
      null != r && (i = r <= 1 ? String(r) : r <= 5 ? "2-5" : r <= 20 ? "6-20" : "21-200")
      let n = { surface: e, word_count_bucket: i }
      ;(o instanceof s.FetchError
        ? ((n.error_type = "request_error"), (n.error_name = "RequestError"), (n.http_status = o.status))
        : void 0 !== o &&
          ((n.error_type = o instanceof Error ? "error" : typeof o),
          (n.error_name = o instanceof Error ? o.name : void 0)),
        (0, a.wb)(`dictation.custom_dictionary.word.add.${t}`, n))
    }
    r.d(
      t,
      {},
      {
        _: async function ({
          queryClient: e,
          accountId: t,
          userId: r,
          text: a,
          signal: s,
          surface: n,
          onSuccess: d,
          onError: c,
        }) {
          let { queryKey: l } = (0, o.$W)({ accountId: t, userId: r }),
            u = e.getQueryData(l)?.words.length
          i(n, "attempt", u)
          try {
            ;(await (0, o.Up)(t, a, s),
              i(n, "success", null == u ? void 0 : u + 1),
              s.throwIfAborted(),
              e.invalidateQueries({ queryKey: l }),
              d?.())
          } catch (e) {
            if ((s.aborted || i(n, "error", u, e), null != c)) c(e)
            else throw e
          }
        },
      },
    )
  },
  yzhe(e, t, r) {
    var o = r("alUj"),
      a = r("niyd"),
      s = r("RqCy"),
      i = r("V6y6"),
      n = r("Qj3r"),
      d = r("wBBm"),
      c = r("meUz"),
      l = r("AApV"),
      u = r("VsZQ"),
      _ = r("Uokk"),
      m = r("ygO2"),
      h = r("NXhR"),
      p = r("fUne"),
      y = r("mUDD"),
      g = r("bVeK"),
      f = r("evwP"),
      T = r("RNul"),
      I = r("zLIa"),
      A = r("SGsN"),
      C = r("JAPD"),
      x = r("OWtl"),
      v = r("RxZZ"),
      w = r("AWNZ"),
      E = r("ZEx5"),
      N = r("eShZ"),
      O = r("MW7d")
    function S(e) {
      let t,
        r,
        s,
        i,
        n = (0, a.c)(13),
        { words: d, search: c, isSaving: l, deletingId: h, onDelete: p } = e,
        y = (0, u.A)(),
        I = b
      n[0] !== c || n[1] !== d
        ? ((t = (r = I(c.trim())) ? d.filter((e) => I(e.text).includes(r)) : d),
          (n[0] = c),
          (n[1] = d),
          (n[2] = t),
          (n[3] = r))
        : ((t = n[2]), (r = n[3]))
      let A = t
      return (
        n[4] !== h || n[5] !== y || n[6] !== l || n[7] !== p || n[8] !== A || n[9] !== r
          ? ((s =
              0 === A.length
                ? (0, o.jsx)(f.W, {
                    layout: "settings-row",
                    children: r
                      ? (0, o.jsx)(_.A, {
                          id: "speechSettings.content.customDictionary.emptySearch",
                          defaultMessage: "No matching words",
                        })
                      : (0, o.jsx)(_.A, {
                          id: "speechSettings.content.customDictionary.empty",
                          defaultMessage: "No words yet",
                        }),
                  })
                : A.map((e) =>
                    (0, o.jsx)(
                      w.ic,
                      {
                        size: "compact",
                        label: (0, o.jsx)("span", { className: "break-words select-text", children: e.text }),
                        control: (0, o.jsx)(m.$, {
                          type: "button",
                          color: "ghost",
                          size: "icon",
                          disabled: l,
                          "aria-label": y.formatMessage(
                            {
                              id: "speechSettings.content.customDictionary.button.remove.ariaLabel",
                              defaultMessage: "Remove {word}",
                            },
                            { word: e.text },
                          ),
                          onClick: () => p(e.id),
                          children: l && h === e.id ? (0, o.jsx)(T.y, { className: "icon-xs" }) : (0, o.jsx)(g.cSG, {}),
                        }),
                      },
                      e.id,
                    ),
                  )),
            (n[4] = h),
            (n[5] = y),
            (n[6] = l),
            (n[7] = p),
            (n[8] = A),
            (n[9] = r),
            (n[10] = s))
          : (s = n[10]),
        n[11] !== s ? ((i = (0, o.jsx)(E.t, { children: s })), (n[11] = s), (n[12] = i)) : (i = n[12]),
        i
      )
    }
    function b(e) {
      return e.normalize().toLocaleLowerCase().normalize()
    }
    r.d(
      t,
      {},
      {
        DictionaryDialog: function (e) {
          let t,
            r,
            g,
            T,
            b,
            j,
            D,
            R,
            M,
            P,
            k,
            G,
            F,
            H,
            W,
            V,
            z,
            q,
            U,
            Z = (0, a.c)(69),
            { accountId: $, userId: L, onClose: K } = e,
            B = (0, s.gh)(x.u),
            Q = (0, u.A)(),
            X = (0, i.jE)(),
            Y = (0, v.iK)(c.Szl.dictationDictionary),
            [J, ee] = (0, l.useState)(""),
            [et, er] = (0, l.useState)(null),
            [eo, ea] = (0, l.useState)(""),
            [es, ei] = (0, l.useState)(null),
            en = (0, l.useRef)(null)
          ;(Z[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = () => () => en.current?.abort()), (r = []), (Z[0] = t), (Z[1] = r))
            : ((t = Z[0]), (r = Z[1])),
            (0, l.useEffect)(t, r),
            Z[2] !== $ || Z[3] !== L
              ? ((g = (0, O.$W)({ accountId: $, userId: L })), (Z[2] = $), (Z[3] = L), (Z[4] = g))
              : (g = Z[4]))
          let ed = g,
            ec = ed.queryKey,
            { data: el, isPending: eu, isError: e_, isFetching: em, refetch: eh } = (0, n.I)(ed)
          ;(Z[5] !== $ || Z[6] !== X || Z[7] !== B || Z[8] !== L
            ? ((T = async (e) => {
                "add" === e.type && er(null)
                let t = new AbortController()
                en.current = t
                let r = t.signal
                "delete" === e.type
                  ? await (0, O.sQ)($, e.id, r)
                  : "add" === e.type
                    ? await (0, C._)({
                        queryClient: X,
                        accountId: $,
                        userId: L,
                        text: e.text,
                        signal: r,
                        surface: "settings",
                        onSuccess: () => ee(""),
                      })
                    : (await (0, O.Fo)(B, $, e.words, r), ei(null))
              }),
              (Z[5] = $),
              (Z[6] = X),
              (Z[7] = B),
              (Z[8] = L),
              (Z[9] = T))
            : (T = Z[9]),
            Z[10] !== X || Z[11] !== ec
              ? ((b = async (e, t, r) => {
                  ;(await X.invalidateQueries({ queryKey: ec }, { cancelRefetch: "add" !== r.type || null != t }),
                    (en.current = null))
                }),
                (Z[10] = X),
                (Z[11] = ec),
                (Z[12] = b))
              : (b = Z[12]),
            Z[13] !== Q || Z[14] !== B
              ? ((j = (e, t) => {
                  let r
                  if (!("AbortError" === e.name || en.current?.signal.aborted)) {
                    if (
                      ((r =
                        e instanceof N.FetchError && "account_changed" !== e.errorCode && 409 === e.status
                          ? Q.formatMessage({
                              id: "settings.voice.dictionary.duplicateError",
                              defaultMessage: "This word is already in your dictionary",
                            })
                          : N.FetchError.hasStatus(e, 422)
                            ? Q.formatMessage({
                                id: "settings.voice.dictionary.capacityError",
                                defaultMessage:
                                  "Your dictionary is full. Remove a saved word before adding more. Words from this device are kept for retry",
                              })
                            : N.FetchError.hasStatus(e, 400) && "dictionary_entry_too_long" === e.errorCode
                              ? Q.formatMessage({
                                  id: "settings.voice.dictionary.serverTooLong",
                                  defaultMessage:
                                    "This word is too long after text normalization. Shorten it to the current limit shown above",
                                })
                              : N.FetchError.hasStatus(e, 400)
                                ? Q.formatMessage({
                                    id: "settings.voice.dictionary.invalidEntryError",
                                    defaultMessage:
                                      "Check the word\u2019s length and remove any line breaks or attachments.",
                                  })
                                : Q.formatMessage({
                                    id: "settings.voice.dictionary.saveError",
                                    defaultMessage:
                                      "Couldn\u2019t save dictionary changes. Check the words and try again",
                                  })),
                      "add" === t.type)
                    )
                      return void er(r)
                    B.get(A.Id).danger(r, { errorAnalytics: { toastId: "settings.voice.dictionary.saveError" } })
                  }
                }),
                (Z[13] = Q),
                (Z[14] = B),
                (Z[15] = j))
              : (j = Z[15]),
            Z[16] !== T || Z[17] !== b || Z[18] !== j
              ? ((D = { mutationFn: T, onSettled: b, onError: j }), (Z[16] = T), (Z[17] = b), (Z[18] = j), (Z[19] = D))
              : (D = Z[19]))
          let { mutate: ep, isPending: ey, variables: eg } = (0, d.n)(D),
            ef = null != el && el.words.length >= el.max_words,
            eT = eu || e_,
            eI = eT || ey
          Z[20] !== ep
            ? ((R = function (e) {
                ep({ type: "delete", id: e })
              }),
              (Z[20] = ep),
              (Z[21] = R))
            : (R = Z[21])
          let eA = R,
            eC = eI || ef
          return (
            Z[22] !== K
              ? ((M = (e) => {
                  e || K()
                }),
                (Z[22] = K),
                (Z[23] = M))
              : (M = Z[23]),
            Z[24] === Symbol.for("react.memo_cache_sentinel")
              ? ((P = { "aria-describedby": void 0 }), (Z[24] = P))
              : (P = Z[24]),
            Z[25] !== ef || Z[26] !== eI || Z[27] !== es || Z[28] !== ep || Z[29] !== J
              ? ((k = (e) => {
                  ;(e.preventDefault(),
                    !eI &&
                      (null != es
                        ? es.length > 0 && ep({ type: "import", words: es })
                        : "" === J || ef || ep({ type: "add", text: J })))
                }),
                (Z[25] = ef),
                (Z[26] = eI),
                (Z[27] = es),
                (Z[28] = ep),
                (Z[29] = J),
                (Z[30] = k))
              : (k = Z[30]),
            Z[31] === Symbol.for("react.memo_cache_sentinel")
              ? ((G = (0, o.jsx)(y.c7, {
                  title: (0, o.jsx)(p.L3, {
                    children: (0, o.jsx)(_.A, {
                      id: "speechSettings.content.customDictionary.page.title",
                      defaultMessage: "Voice dictionary",
                    }),
                  }),
                })),
                (Z[31] = G))
              : (G = Z[31]),
            Z[32] !== el
              ? ((F =
                  null != el
                    ? (0, o.jsx)("p", {
                        id: "dictionary-limits",
                        className: "text-sm text-secondary",
                        children: (0, o.jsx)(_.A, {
                          id: "settings.voice.dictionary.limits",
                          defaultMessage:
                            "Dictionary capacity: {maxWords, number}. Each word can contain up to {maxLength, plural, one {# character} other {# characters}} after text normalization. Some characters, including emoji, count as two or more",
                          values: { maxWords: el.max_words, maxLength: el.max_entry_utf16_units },
                        }),
                      })
                    : null),
                (Z[32] = el),
                (Z[33] = F))
              : (F = Z[33]),
            Z[34] !== ef
              ? ((H = ef
                  ? (0, o.jsx)("p", {
                      role: "status",
                      className: "text-sm text-secondary",
                      children: (0, o.jsx)(_.A, {
                        id: "settings.voice.dictionary.atCapacity",
                        defaultMessage:
                          "Your dictionary is full. Your saved words are kept. Remove words to make room for new ones",
                      }),
                    })
                  : null),
                (Z[34] = ef),
                (Z[35] = H))
              : (H = Z[35]),
            Z[36] !== F || Z[37] !== H
              ? ((W = (0, o.jsxs)(y.OO, { className: "gap-3", children: [G, F, H] })),
                (Z[36] = F),
                (Z[37] = H),
                (Z[38] = W))
              : (W = Z[38]),
            Z[39] !== eC ||
            Z[40] !== eA ||
            Z[41] !== el ||
            Z[42] !== eI ||
            Z[43] !== eT ||
            Z[44] !== et ||
            Z[45] !== es ||
            Z[46] !== Q ||
            Z[47] !== e_ ||
            Z[48] !== em ||
            Z[49] !== eu ||
            Z[50] !== ey ||
            Z[51] !== Y ||
            Z[52] !== J ||
            Z[53] !== eh ||
            Z[54] !== eo ||
            Z[55] !== eg
              ? ((V =
                  null != es
                    ? (0, o.jsxs)(y.OO, {
                        className: "gap-3",
                        children: [
                          (0, o.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, o.jsx)(_.A, {
                              id: "settings.voice.dictionary.importDescription",
                              defaultMessage:
                                "Import these words from this device into your current account and workspace. Saved words will be available on your other devices",
                            }),
                          }),
                          (0, o.jsx)(E.t, {
                            children: [...new Set(Y)].map((e) =>
                              (0, o.jsx)(
                                w.ic,
                                {
                                  label: (0, o.jsx)("span", { className: "break-words select-text", children: e }),
                                  control: (0, o.jsx)("div", {
                                    className: "relative",
                                    children: (0, o.jsx)(h.S, {
                                      "aria-label": e,
                                      checked: es.includes(e),
                                      disabled: ey,
                                      onCheckedChange: (t) => ei(t ? [...es, e] : es.filter((t) => t !== e)),
                                    }),
                                  }),
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      })
                    : (0, o.jsxs)(y.OO, {
                        className: "gap-3",
                        children: [
                          e_
                            ? (0, o.jsxs)(f.W, {
                                children: [
                                  (0, o.jsx)(_.A, {
                                    id: "speechSettings.content.customDictionary.loadError",
                                    defaultMessage: "We couldn\u2019t load your saved words",
                                  }),
                                  (0, o.jsx)(m.$, {
                                    type: "button",
                                    color: "secondary",
                                    loading: em,
                                    onClick: () => void eh(),
                                    children: (0, o.jsx)(_.A, {
                                      id: "speechSettings.content.customDictionary.button.retry",
                                      defaultMessage: "Retry",
                                    }),
                                  }),
                                ],
                              })
                            : null,
                          (0, o.jsx)("label", {
                            className: "text-sm font-medium",
                            htmlFor: "dictionary-new-word",
                            children: (0, o.jsx)(_.A, {
                              id: "speechSettings.content.customDictionary.addWord.heading",
                              defaultMessage: "Add word",
                            }),
                          }),
                          (0, o.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              (0, o.jsx)(I.pd, {
                                id: "dictionary-new-word",
                                autoFocus: !0,
                                name: "dictation-custom-dictionary-new-word",
                                value: J,
                                "aria-describedby": "dictionary-limits dictionary-entry-error",
                                "aria-invalid": null != et,
                                disabled: eC,
                                onChange: (e) => {
                                  ;(ee(e.target.value), er(null))
                                },
                                placeholder: Q.formatMessage({
                                  id: "speechSettings.content.customDictionary.input.add.placeholder",
                                  defaultMessage: "Word ChatGPT should recognize when spoken",
                                }),
                              }),
                              (0, o.jsx)(m.$, {
                                type: "submit",
                                disabled: eC || "" === J,
                                loading: ey && eg?.type === "add",
                                children: (0, o.jsx)(_.A, {
                                  id: "speechSettings.content.customDictionary.button.add",
                                  defaultMessage: "Add",
                                }),
                              }),
                            ],
                          }),
                          null != et
                            ? (0, o.jsx)("p", {
                                id: "dictionary-entry-error",
                                role: "alert",
                                className: "text-sm text-secondary",
                                children: et,
                              })
                            : null,
                          (0, o.jsx)(w.ic, {
                            label: (0, o.jsx)(_.A, {
                              id: "speechSettings.content.customDictionary.savedWords.heading",
                              defaultMessage: "Words",
                            }),
                            control:
                              null == el
                                ? null
                                : (0, o.jsx)(_.A, {
                                    id: "speechSettings.content.customDictionary.wordCount",
                                    defaultMessage: "{wordCount}/{maxWords}",
                                    values: { wordCount: el.words.length, maxWords: el.max_words },
                                  }),
                          }),
                          (0, o.jsx)(I.pd, {
                            "aria-label": Q.formatMessage({
                              id: "speechSettings.content.customDictionary.input.search.ariaLabel",
                              defaultMessage: "Search words",
                            }),
                            name: "dictation-custom-dictionary-search",
                            placeholder: Q.formatMessage({
                              id: "speechSettings.content.customDictionary.input.search.placeholder",
                              defaultMessage: "Search",
                            }),
                            value: eo,
                            onChange: (e) => ea(e.target.value),
                            disabled: eT,
                          }),
                          eu
                            ? (0, o.jsx)(f.W, {
                                children: (0, o.jsx)(_.A, {
                                  id: "settings.voice.dictionary.loading",
                                  defaultMessage: "Loading words\u2026",
                                }),
                              })
                            : null,
                          eu || e_ || null == el
                            ? null
                            : (0, o.jsx)(S, {
                                words: el.words,
                                search: eo,
                                isSaving: ey,
                                deletingId: eg?.type === "delete" ? eg.id : null,
                                onDelete: eA,
                              }),
                          null != Y && Y.length > 0
                            ? (0, o.jsx)(m.$, {
                                type: "button",
                                color: "secondary",
                                disabled: eI,
                                onClick: () => ei([...new Set(Y)]),
                                children: (0, o.jsx)(_.A, {
                                  id: "settings.voice.dictionary.reviewImport",
                                  defaultMessage: "Import words from this device\u2026",
                                }),
                              })
                            : null,
                        ],
                      })),
                (Z[39] = eC),
                (Z[40] = eA),
                (Z[41] = el),
                (Z[42] = eI),
                (Z[43] = eT),
                (Z[44] = et),
                (Z[45] = es),
                (Z[46] = Q),
                (Z[47] = e_),
                (Z[48] = em),
                (Z[49] = eu),
                (Z[50] = ey),
                (Z[51] = Y),
                (Z[52] = J),
                (Z[53] = eh),
                (Z[54] = eo),
                (Z[55] = eg),
                (Z[56] = V))
              : (V = Z[56]),
            Z[57] !== eI || Z[58] !== es || Z[59] !== ey
              ? ((z =
                  null != es
                    ? (0, o.jsx)(y.OO, {
                        className: "gap-3",
                        children: (0, o.jsxs)(y.Es, {
                          children: [
                            (0, o.jsx)(m.$, {
                              type: "button",
                              color: "secondary",
                              disabled: ey,
                              onClick: () => ei(null),
                              children: (0, o.jsx)(_.A, {
                                id: "settings.voice.dictionary.cancelImport",
                                defaultMessage: "Cancel",
                              }),
                            }),
                            (0, o.jsx)(m.$, {
                              type: "submit",
                              loading: ey,
                              disabled: eI || 0 === es.length,
                              children: (0, o.jsx)(_.A, {
                                id: "settings.voice.dictionary.confirmImport",
                                defaultMessage: "Import words",
                              }),
                            }),
                          ],
                        }),
                      })
                    : null),
                (Z[57] = eI),
                (Z[58] = es),
                (Z[59] = ey),
                (Z[60] = z))
              : (z = Z[60]),
            Z[61] !== k || Z[62] !== W || Z[63] !== V || Z[64] !== z
              ? ((q = (0, o.jsxs)(y.R4, {
                  as: "form",
                  size: "viewport",
                  className: "select-none",
                  onSubmit: k,
                  children: [W, V, z],
                })),
                (Z[61] = k),
                (Z[62] = W),
                (Z[63] = V),
                (Z[64] = z),
                (Z[65] = q))
              : (q = Z[65]),
            Z[66] !== q || Z[67] !== M
              ? ((U = (0, o.jsx)(p.lG, { open: !0, onOpenChange: M, size: "wide", contentProps: P, children: q })),
                (Z[66] = q),
                (Z[67] = M),
                (Z[68] = U))
              : (U = Z[68]),
            U
          )
        },
      },
    )
  },
  MW7d(e, t, r) {
    var o = r("zoXj"),
      a = r("meUz"),
      s = r("ASxG"),
      i = r("Kwur"),
      n = r("RxZZ"),
      d = r("eShZ")
    let c = s.aig().int().min(1).max(100).catch(50)
    async function l(e, t, r, o = "error", a) {
      try {
        await i.Request.safePost(
          null == a ? "/dictation/custom_dictionary/words" : "/dictation/custom_dictionary/learned_words",
          {
            requestBody: { text: t },
            additionalHeaders: u(e),
            expectedIdentity: a,
            signal: r,
            expectedErrorStatuses: [400, 403, 404, 409, 422],
          },
        )
      } catch (e) {
        if ("ignore" === o && d.FetchError.hasStatus(e, 409) && "account_changed" !== e.errorCode) return
        throw e
      }
    }
    function u(e) {
      return { "ChatGPT-Account-ID": e, [a.zBc]: e }
    }
    r.d(
      t,
      {},
      {
        $W: function ({ accountId: e, userId: t }, r) {
          return (0, o.j)({
            queryKey: ["dictation-custom-dictionary", e, t, ...(r ? [r.userId] : [])],
            queryFn: async ({ signal: t }) => {
              let o = await i.Request.safeGet("/dictation/custom_dictionary", {
                additionalHeaders: u(e),
                expectedIdentity: r,
                signal: t,
                expectedErrorStatuses: [404],
              })
              return { ...o, max_entry_utf16_units: c.parse(o.max_entry_utf16_units) }
            },
            staleTime: 5e3,
            refetchOnWindowFocus: "always",
            retry: !1,
          })
        },
        Fo: async function (e, t, r, o) {
          for (let e of r) (o.throwIfAborted(), await l(t, e, o, "ignore"))
          o.throwIfAborted()
          let s = await (0, n.LA)(a.Szl.dictationDictionary)
          ;(o.throwIfAborted(),
            null != s &&
              (await (0, n.gc)(
                e,
                a.Szl.dictationDictionary,
                s.filter((e) => !r.includes(e)),
                { optimistic: !1 },
              )))
        },
        Up: l,
        sQ: async function (e, t, r) {
          await i.Request.safeDelete("/dictation/custom_dictionary/words/{word_id}", {
            parameters: { path: { word_id: t } },
            additionalHeaders: u(e),
            signal: r,
            expectedErrorStatuses: [404],
          })
        },
      },
    )
  },
  Mq0M(e, t, r) {
    var o = r("mBJV"),
      a = r("lSdY"),
      s = r("ZhWf"),
      i = r("VDGE"),
      n = r("R9Ov")
    let d = "CHATGPT_DICTATION_PRODUCT_CHATGPT"
    r.d(
      t,
      {},
      {
        SE: function (e, t, r) {
          e.logProductEvent(s.Fv, {
            dictationSessionId: t,
            product: d,
            productExperience:
              null == r
                ? void 0
                : { chat: a.b.CHATGPT_PRODUCT_EXPERIENCE_CHAT, work: a.b.CHATGPT_PRODUCT_EXPERIENCE_WORK }[r],
          })
        },
        hV: function (e, t, r = "CHATGPT_DICTATION_RECORDING_SOURCE_MICROPHONE") {
          e.logProductEvent(o.wrl, {
            dictationSessionId: t.dictationSessionId,
            attemptId: t.attemptId,
            isRetry: t.isRetry,
            product: d,
            recordingSource: r,
            startGesture:
              null == t.startGesture
                ? void 0
                : {
                    tap: "CHATGPT_DICTATION_START_GESTURE_TAP",
                    "press-and-hold": "CHATGPT_DICTATION_START_GESTURE_PRESS_AND_HOLD",
                  }[t.startGesture],
          })
        },
        ih: function (e, t) {
          e.logProductEvent(s.BE, {
            product: d,
            action: {
              hover: "CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_HOVER",
              stop: "CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_STOP",
              send: "CHATGPT_VOICE_DICTATION_INTERACTION_ACTION_SEND",
            }[t],
          })
        },
        mk: function (e, t) {
          ;(e instanceof i.fk && "network" !== e.errorKind) || (0, n.S)(e)
        },
        wb: function (e, t = {}) {},
      },
    )
  },
  R9Ov(e, t, r) {
    var o = r("w5lF"),
      a = r("eShZ")
    let s =
        "Something went wrong. If this issue persists please contact us through our help center at help.openai.com.",
      i = "Audio too short",
      n = new Set([
        "ERR_TIMED_OUT",
        "ETIMEDOUT",
        "transcription_failed",
        "audio_too_short",
        "network_error",
        "not_json_response",
        "engine_overloaded",
        "file_above_max_size",
        "model_overloaded",
        "overloaded",
        "rate_limit_exceeded",
        "server_overloaded",
        "internal_server_error",
        "input_too_large",
        "model_not_found",
        "invalid_api_key",
        "insufficient_quota",
        "invalid_value",
        "unsupported_value",
        "invalid_parameter",
        "invalid_type",
        "invalid_json",
        "invalid_multipart_form_data",
        "missing_required_parameter",
        "missing_file_name",
        "unsupported_file_mimetype",
        "unsupported_content_type",
        "unknown",
        "request_account_access",
        "all_accounts_blocked",
        "unexpected_sso_login",
        "sso_mismatch",
        "require_sso_login",
        "trigger_account_transfer",
        "deactivated_workspace",
        "iran_web_rollout_blocked",
        "chatgpt_ip_workspace_restricted",
        "sa_server_service_me_error_status",
        "violence_auth_freeze",
        "expired_session_key",
        "token_expired",
        "token_invalidated",
        "token_revoked",
        "invalid_account_id_header",
      ])
    function d(e) {
      if (null != e)
        return /^(?:req|fake)_[0-9a-fA-F]{32}(?:\.[A-Za-z0-9]{6,8})?$/.test(e) ||
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(e) ||
          /^[0-9a-fA-F]{32}$/.test(e)
          ? e
          : void 0
    }
    r.d(
      t,
      {},
      {
        S: function (e) {
          var t
          if (!(e instanceof a.FetchError)) return Error(s)
          let r = e.diagnosticError instanceof o.rX ? e.diagnosticError : void 0,
            c = e.errorCode ?? r?.code,
            l = 400 === e.status && ("audio_too_short" === c || (r?.message ?? e.message) === i),
            u = l ? i : s,
            _ = "network" === e.errorKind ? "network_error" : "transcription_failed"
          return (
            l ? (_ = "audio_too_short") : null != c && n.has(c) && (_ = c),
            new a.FetchError(
              u,
              e.status,
              _,
              e.responseStatus,
              e.errorKind,
              e.retryAtMs,
              new o.rX(
                "/transcribe",
                e.status,
                { detail: { code: _, message: u } },
                d(r?.requestId),
                Error(u),
                null != (t = r?.cfRequestId) && /^[0-9a-fA-F]{16}(?:-[A-Za-z]{3})?$/.test(t) ? t : void 0,
                d(r?.xOaiRequestId),
              ),
            )
          )
        },
        e: d,
      },
    )
  },
}
//# sourceMappingURL=126704.14cbd4b5c9.js.map
