export const __rspack_esm_ids = [904323]
export const __webpack_modules__ = {
  yzhe(e, t, a) {
    var n = a("alUj"),
      s = a("niyd"),
      i = a("RqCy"),
      r = a("V6y6"),
      o = a("Qj3r"),
      l = a("wBBm"),
      d = a("meUz"),
      c = a("AApV"),
      u = a("VsZQ"),
      g = a("Uokk"),
      p = a("ygO2"),
      m = a("NXhR"),
      f = a("fUne"),
      h = a("mUDD"),
      x = a("bVeK"),
      y = a("evwP"),
      b = a("RNul"),
      v = a("zLIa"),
      w = a("SGsN"),
      j = a("JAPD"),
      k = a("OWtl"),
      A = a("RxZZ"),
      _ = a("AWNZ"),
      N = a("ZEx5"),
      S = a("eShZ"),
      M = a("MW7d")
    function C(e) {
      let t,
        a,
        i,
        r,
        o = (0, s.c)(13),
        { words: l, search: d, isSaving: c, deletingId: m, onDelete: f } = e,
        h = (0, u.A)(),
        v = z
      o[0] !== d || o[1] !== l
        ? ((t = (a = v(d.trim())) ? l.filter((e) => v(e.text).includes(a)) : l),
          (o[0] = d),
          (o[1] = l),
          (o[2] = t),
          (o[3] = a))
        : ((t = o[2]), (a = o[3]))
      let w = t
      return (
        o[4] !== m || o[5] !== h || o[6] !== c || o[7] !== f || o[8] !== w || o[9] !== a
          ? ((i =
              0 === w.length
                ? (0, n.jsx)(y.W, {
                    layout: "settings-row",
                    children: a
                      ? (0, n.jsx)(g.A, {
                          id: "speechSettings.content.customDictionary.emptySearch",
                          defaultMessage: "No matching words",
                        })
                      : (0, n.jsx)(g.A, {
                          id: "speechSettings.content.customDictionary.empty",
                          defaultMessage: "No words yet",
                        }),
                  })
                : w.map((e) =>
                    (0, n.jsx)(
                      _.ic,
                      {
                        size: "compact",
                        label: (0, n.jsx)("span", { className: "break-words select-text", children: e.text }),
                        control: (0, n.jsx)(p.$, {
                          type: "button",
                          color: "ghost",
                          size: "icon",
                          disabled: c,
                          "aria-label": h.formatMessage(
                            {
                              id: "speechSettings.content.customDictionary.button.remove.ariaLabel",
                              defaultMessage: "Remove {word}",
                            },
                            { word: e.text },
                          ),
                          onClick: () => f(e.id),
                          children: c && m === e.id ? (0, n.jsx)(b.y, { className: "icon-xs" }) : (0, n.jsx)(x.cSG, {}),
                        }),
                      },
                      e.id,
                    ),
                  )),
            (o[4] = m),
            (o[5] = h),
            (o[6] = c),
            (o[7] = f),
            (o[8] = w),
            (o[9] = a),
            (o[10] = i))
          : (i = o[10]),
        o[11] !== i ? ((r = (0, n.jsx)(N.t, { children: i })), (o[11] = i), (o[12] = r)) : (r = o[12]),
        r
      )
    }
    function z(e) {
      return e.normalize().toLocaleLowerCase().normalize()
    }
    a.d(
      t,
      {},
      {
        DictionaryDialog: function (e) {
          let t,
            a,
            x,
            b,
            z,
            D,
            E,
            W,
            I,
            R,
            L,
            F,
            O,
            $,
            Z,
            V,
            P,
            U,
            G,
            T = (0, s.c)(69),
            { accountId: K, userId: Q, onClose: q } = e,
            Y = (0, i.gh)(k.u),
            B = (0, u.A)(),
            X = (0, r.jE)(),
            H = (0, A.iK)(d.Szl.dictationDictionary),
            [J, ee] = (0, c.useState)(""),
            [et, ea] = (0, c.useState)(null),
            [en, es] = (0, c.useState)(""),
            [ei, er] = (0, c.useState)(null),
            eo = (0, c.useRef)(null)
          ;(T[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = () => () => eo.current?.abort()), (a = []), (T[0] = t), (T[1] = a))
            : ((t = T[0]), (a = T[1])),
            (0, c.useEffect)(t, a),
            T[2] !== K || T[3] !== Q
              ? ((x = (0, M.$W)({ accountId: K, userId: Q })), (T[2] = K), (T[3] = Q), (T[4] = x))
              : (x = T[4]))
          let el = x,
            ed = el.queryKey,
            { data: ec, isPending: eu, isError: eg, isFetching: ep, refetch: em } = (0, o.I)(el)
          ;(T[5] !== K || T[6] !== X || T[7] !== Y || T[8] !== Q
            ? ((b = async (e) => {
                "add" === e.type && ea(null)
                let t = new AbortController()
                eo.current = t
                let a = t.signal
                "delete" === e.type
                  ? await (0, M.sQ)(K, e.id, a)
                  : "add" === e.type
                    ? await (0, j._)({
                        queryClient: X,
                        accountId: K,
                        userId: Q,
                        text: e.text,
                        signal: a,
                        surface: "settings",
                        onSuccess: () => ee(""),
                      })
                    : (await (0, M.Fo)(Y, K, e.words, a), er(null))
              }),
              (T[5] = K),
              (T[6] = X),
              (T[7] = Y),
              (T[8] = Q),
              (T[9] = b))
            : (b = T[9]),
            T[10] !== X || T[11] !== ed
              ? ((z = async (e, t, a) => {
                  ;(await X.invalidateQueries({ queryKey: ed }, { cancelRefetch: "add" !== a.type || null != t }),
                    (eo.current = null))
                }),
                (T[10] = X),
                (T[11] = ed),
                (T[12] = z))
              : (z = T[12]),
            T[13] !== B || T[14] !== Y
              ? ((D = (e, t) => {
                  let a
                  if (!("AbortError" === e.name || eo.current?.signal.aborted)) {
                    if (
                      ((a =
                        e instanceof S.FetchError && "account_changed" !== e.errorCode && 409 === e.status
                          ? B.formatMessage({
                              id: "settings.voice.dictionary.duplicateError",
                              defaultMessage: "This word is already in your dictionary",
                            })
                          : S.FetchError.hasStatus(e, 422)
                            ? B.formatMessage({
                                id: "settings.voice.dictionary.capacityError",
                                defaultMessage:
                                  "Your dictionary is full. Remove a saved word before adding more. Words from this device are kept for retry",
                              })
                            : S.FetchError.hasStatus(e, 400) && "dictionary_entry_too_long" === e.errorCode
                              ? B.formatMessage({
                                  id: "settings.voice.dictionary.serverTooLong",
                                  defaultMessage:
                                    "This word is too long after text normalization. Shorten it to the current limit shown above",
                                })
                              : S.FetchError.hasStatus(e, 400)
                                ? B.formatMessage({
                                    id: "settings.voice.dictionary.invalidEntryError",
                                    defaultMessage:
                                      "Check the word\u2019s length and remove any line breaks or attachments.",
                                  })
                                : B.formatMessage({
                                    id: "settings.voice.dictionary.saveError",
                                    defaultMessage:
                                      "Couldn\u2019t save dictionary changes. Check the words and try again",
                                  })),
                      "add" === t.type)
                    )
                      return void ea(a)
                    Y.get(w.Id).danger(a, { errorAnalytics: { toastId: "settings.voice.dictionary.saveError" } })
                  }
                }),
                (T[13] = B),
                (T[14] = Y),
                (T[15] = D))
              : (D = T[15]),
            T[16] !== b || T[17] !== z || T[18] !== D
              ? ((E = { mutationFn: b, onSettled: z, onError: D }), (T[16] = b), (T[17] = z), (T[18] = D), (T[19] = E))
              : (E = T[19]))
          let { mutate: ef, isPending: eh, variables: ex } = (0, l.n)(E),
            ey = null != ec && ec.words.length >= ec.max_words,
            eb = eu || eg,
            ev = eb || eh
          T[20] !== ef
            ? ((W = function (e) {
                ef({ type: "delete", id: e })
              }),
              (T[20] = ef),
              (T[21] = W))
            : (W = T[21])
          let ew = W,
            ej = ev || ey
          return (
            T[22] !== q
              ? ((I = (e) => {
                  e || q()
                }),
                (T[22] = q),
                (T[23] = I))
              : (I = T[23]),
            T[24] === Symbol.for("react.memo_cache_sentinel")
              ? ((R = { "aria-describedby": void 0 }), (T[24] = R))
              : (R = T[24]),
            T[25] !== ey || T[26] !== ev || T[27] !== ei || T[28] !== ef || T[29] !== J
              ? ((L = (e) => {
                  ;(e.preventDefault(),
                    !ev &&
                      (null != ei
                        ? ei.length > 0 && ef({ type: "import", words: ei })
                        : "" === J || ey || ef({ type: "add", text: J })))
                }),
                (T[25] = ey),
                (T[26] = ev),
                (T[27] = ei),
                (T[28] = ef),
                (T[29] = J),
                (T[30] = L))
              : (L = T[30]),
            T[31] === Symbol.for("react.memo_cache_sentinel")
              ? ((F = (0, n.jsx)(h.c7, {
                  title: (0, n.jsx)(f.L3, {
                    children: (0, n.jsx)(g.A, {
                      id: "speechSettings.content.customDictionary.page.title",
                      defaultMessage: "Voice dictionary",
                    }),
                  }),
                })),
                (T[31] = F))
              : (F = T[31]),
            T[32] !== ec
              ? ((O =
                  null != ec
                    ? (0, n.jsx)("p", {
                        id: "dictionary-limits",
                        className: "text-sm text-secondary",
                        children: (0, n.jsx)(g.A, {
                          id: "settings.voice.dictionary.limits",
                          defaultMessage:
                            "Dictionary capacity: {maxWords, number}. Each word can contain up to {maxLength, plural, one {# character} other {# characters}} after text normalization. Some characters, including emoji, count as two or more",
                          values: { maxWords: ec.max_words, maxLength: ec.max_entry_utf16_units },
                        }),
                      })
                    : null),
                (T[32] = ec),
                (T[33] = O))
              : (O = T[33]),
            T[34] !== ey
              ? (($ = ey
                  ? (0, n.jsx)("p", {
                      role: "status",
                      className: "text-sm text-secondary",
                      children: (0, n.jsx)(g.A, {
                        id: "settings.voice.dictionary.atCapacity",
                        defaultMessage:
                          "Your dictionary is full. Your saved words are kept. Remove words to make room for new ones",
                      }),
                    })
                  : null),
                (T[34] = ey),
                (T[35] = $))
              : ($ = T[35]),
            T[36] !== O || T[37] !== $
              ? ((Z = (0, n.jsxs)(h.OO, { className: "gap-3", children: [F, O, $] })),
                (T[36] = O),
                (T[37] = $),
                (T[38] = Z))
              : (Z = T[38]),
            T[39] !== ej ||
            T[40] !== ew ||
            T[41] !== ec ||
            T[42] !== ev ||
            T[43] !== eb ||
            T[44] !== et ||
            T[45] !== ei ||
            T[46] !== B ||
            T[47] !== eg ||
            T[48] !== ep ||
            T[49] !== eu ||
            T[50] !== eh ||
            T[51] !== H ||
            T[52] !== J ||
            T[53] !== em ||
            T[54] !== en ||
            T[55] !== ex
              ? ((V =
                  null != ei
                    ? (0, n.jsxs)(h.OO, {
                        className: "gap-3",
                        children: [
                          (0, n.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, n.jsx)(g.A, {
                              id: "settings.voice.dictionary.importDescription",
                              defaultMessage:
                                "Import these words from this device into your current account and workspace. Saved words will be available on your other devices",
                            }),
                          }),
                          (0, n.jsx)(N.t, {
                            children: [...new Set(H)].map((e) =>
                              (0, n.jsx)(
                                _.ic,
                                {
                                  label: (0, n.jsx)("span", { className: "break-words select-text", children: e }),
                                  control: (0, n.jsx)("div", {
                                    className: "relative",
                                    children: (0, n.jsx)(m.S, {
                                      "aria-label": e,
                                      checked: ei.includes(e),
                                      disabled: eh,
                                      onCheckedChange: (t) => er(t ? [...ei, e] : ei.filter((t) => t !== e)),
                                    }),
                                  }),
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      })
                    : (0, n.jsxs)(h.OO, {
                        className: "gap-3",
                        children: [
                          eg
                            ? (0, n.jsxs)(y.W, {
                                children: [
                                  (0, n.jsx)(g.A, {
                                    id: "speechSettings.content.customDictionary.loadError",
                                    defaultMessage: "We couldn\u2019t load your saved words",
                                  }),
                                  (0, n.jsx)(p.$, {
                                    type: "button",
                                    color: "secondary",
                                    loading: ep,
                                    onClick: () => void em(),
                                    children: (0, n.jsx)(g.A, {
                                      id: "speechSettings.content.customDictionary.button.retry",
                                      defaultMessage: "Retry",
                                    }),
                                  }),
                                ],
                              })
                            : null,
                          (0, n.jsx)("label", {
                            className: "text-sm font-medium",
                            htmlFor: "dictionary-new-word",
                            children: (0, n.jsx)(g.A, {
                              id: "speechSettings.content.customDictionary.addWord.heading",
                              defaultMessage: "Add word",
                            }),
                          }),
                          (0, n.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              (0, n.jsx)(v.pd, {
                                id: "dictionary-new-word",
                                autoFocus: !0,
                                name: "dictation-custom-dictionary-new-word",
                                value: J,
                                "aria-describedby": "dictionary-limits dictionary-entry-error",
                                "aria-invalid": null != et,
                                disabled: ej,
                                onChange: (e) => {
                                  ;(ee(e.target.value), ea(null))
                                },
                                placeholder: B.formatMessage({
                                  id: "speechSettings.content.customDictionary.input.add.placeholder",
                                  defaultMessage: "Word ChatGPT should recognize when spoken",
                                }),
                              }),
                              (0, n.jsx)(p.$, {
                                type: "submit",
                                disabled: ej || "" === J,
                                loading: eh && ex?.type === "add",
                                children: (0, n.jsx)(g.A, {
                                  id: "speechSettings.content.customDictionary.button.add",
                                  defaultMessage: "Add",
                                }),
                              }),
                            ],
                          }),
                          null != et
                            ? (0, n.jsx)("p", {
                                id: "dictionary-entry-error",
                                role: "alert",
                                className: "text-sm text-secondary",
                                children: et,
                              })
                            : null,
                          (0, n.jsx)(_.ic, {
                            label: (0, n.jsx)(g.A, {
                              id: "speechSettings.content.customDictionary.savedWords.heading",
                              defaultMessage: "Words",
                            }),
                            control:
                              null == ec
                                ? null
                                : (0, n.jsx)(g.A, {
                                    id: "speechSettings.content.customDictionary.wordCount",
                                    defaultMessage: "{wordCount}/{maxWords}",
                                    values: { wordCount: ec.words.length, maxWords: ec.max_words },
                                  }),
                          }),
                          (0, n.jsx)(v.pd, {
                            "aria-label": B.formatMessage({
                              id: "speechSettings.content.customDictionary.input.search.ariaLabel",
                              defaultMessage: "Search words",
                            }),
                            name: "dictation-custom-dictionary-search",
                            placeholder: B.formatMessage({
                              id: "speechSettings.content.customDictionary.input.search.placeholder",
                              defaultMessage: "Search",
                            }),
                            value: en,
                            onChange: (e) => es(e.target.value),
                            disabled: eb,
                          }),
                          eu
                            ? (0, n.jsx)(y.W, {
                                children: (0, n.jsx)(g.A, {
                                  id: "settings.voice.dictionary.loading",
                                  defaultMessage: "Loading words\u2026",
                                }),
                              })
                            : null,
                          eu || eg || null == ec
                            ? null
                            : (0, n.jsx)(C, {
                                words: ec.words,
                                search: en,
                                isSaving: eh,
                                deletingId: ex?.type === "delete" ? ex.id : null,
                                onDelete: ew,
                              }),
                          null != H && H.length > 0
                            ? (0, n.jsx)(p.$, {
                                type: "button",
                                color: "secondary",
                                disabled: ev,
                                onClick: () => er([...new Set(H)]),
                                children: (0, n.jsx)(g.A, {
                                  id: "settings.voice.dictionary.reviewImport",
                                  defaultMessage: "Import words from this device\u2026",
                                }),
                              })
                            : null,
                        ],
                      })),
                (T[39] = ej),
                (T[40] = ew),
                (T[41] = ec),
                (T[42] = ev),
                (T[43] = eb),
                (T[44] = et),
                (T[45] = ei),
                (T[46] = B),
                (T[47] = eg),
                (T[48] = ep),
                (T[49] = eu),
                (T[50] = eh),
                (T[51] = H),
                (T[52] = J),
                (T[53] = em),
                (T[54] = en),
                (T[55] = ex),
                (T[56] = V))
              : (V = T[56]),
            T[57] !== ev || T[58] !== ei || T[59] !== eh
              ? ((P =
                  null != ei
                    ? (0, n.jsx)(h.OO, {
                        className: "gap-3",
                        children: (0, n.jsxs)(h.Es, {
                          children: [
                            (0, n.jsx)(p.$, {
                              type: "button",
                              color: "secondary",
                              disabled: eh,
                              onClick: () => er(null),
                              children: (0, n.jsx)(g.A, {
                                id: "settings.voice.dictionary.cancelImport",
                                defaultMessage: "Cancel",
                              }),
                            }),
                            (0, n.jsx)(p.$, {
                              type: "submit",
                              loading: eh,
                              disabled: ev || 0 === ei.length,
                              children: (0, n.jsx)(g.A, {
                                id: "settings.voice.dictionary.confirmImport",
                                defaultMessage: "Import words",
                              }),
                            }),
                          ],
                        }),
                      })
                    : null),
                (T[57] = ev),
                (T[58] = ei),
                (T[59] = eh),
                (T[60] = P))
              : (P = T[60]),
            T[61] !== L || T[62] !== Z || T[63] !== V || T[64] !== P
              ? ((U = (0, n.jsxs)(h.R4, {
                  as: "form",
                  size: "viewport",
                  className: "select-none",
                  onSubmit: L,
                  children: [Z, V, P],
                })),
                (T[61] = L),
                (T[62] = Z),
                (T[63] = V),
                (T[64] = P),
                (T[65] = U))
              : (U = T[65]),
            T[66] !== U || T[67] !== I
              ? ((G = (0, n.jsx)(f.lG, { open: !0, onOpenChange: I, size: "wide", contentProps: R, children: U })),
                (T[66] = U),
                (T[67] = I),
                (T[68] = G))
              : (G = T[68]),
            G
          )
        },
      },
    )
  },
  bZug(e, t, a) {
    a.d(
      t,
      {},
      {
        r: "flex flex-col [&>*:not(:last-child)]:relative [&>*:not(:last-child)]:after:pointer-events-none [&>*:not(:last-child)]:after:absolute [&>*:not(:last-child)]:after:inset-x-4 [&>*:not(:last-child)]:after:bottom-0 [&>*:not(:last-child)]:after:h-px [&>*:not(:last-child)]:after:bg-border [&>*:not(:last-child)]:after:content-['']",
        s: "flex flex-col [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-border",
      },
    )
  },
  AWNZ(e, t, a) {
    var n = a("alUj"),
      s = a("niyd"),
      i = a("on57"),
      r = a("AApV"),
      o = a("To5n"),
      l = a("bVeK")
    let d = { start: "items-start", center: "items-center" },
      c = {
        default: "text-sm",
        nested: "text-sm",
        stacked: "text-sm",
        featured: "text-base [[data-settings-standard-rows]_&]:text-sm",
        recommendation: "text-[13px] leading-[18.571429px]",
      },
      u = {
        default: { padding: "py-3", gap: "gap-6" },
        large: { padding: "py-4", gap: "gap-6" },
        nested: { padding: "min-h-10 py-0.5", gap: "gap-3" },
      },
      g = {
        compact: {
          regular: "gap-4 py-2",
          featured:
            "gap-6 min-h-11 py-2 [[data-settings-standard-rows]_&]:min-h-0 [[data-settings-standard-rows]_&]:gap-4",
        },
        default: { regular: "gap-6 py-3", featured: "gap-6 py-4 [[data-settings-standard-rows]_&]:py-3" },
      }
    function p(e) {
      return e.preventDefault()
    }
    function m(e) {
      let t,
        a,
        r,
        o,
        l,
        u,
        g,
        p,
        m = (0, s.c)(27),
        {
          label: f,
          labelId: h,
          labelSizing: x,
          description: y,
          descriptionId: b,
          icon: v,
          labelWeight: w,
          variant: j,
          verticalAlignment: k,
        } = e,
        A = d[k],
        _ = "grow" === (void 0 === x ? "grow" : x) && "flex-1"
      ;(m[0] !== A || m[1] !== _
        ? ((t = (0, i.A)("flex min-w-0 gap-3", A, _)), (m[0] = A), (m[1] = _), (m[2] = t))
        : (t = m[2]),
        m[3] !== v
          ? ((a = null != v ? (0, n.jsx)("span", { className: "flex shrink-0", children: v }) : null),
            (m[3] = v),
            (m[4] = a))
          : (a = m[4]))
      let N =
          y &&
          "recommendation" !== j &&
          "[[data-settings-panel]_&]:not-in-data-[typography=overview]:gap-1 [[data-settings-panel]_&]:not-in-data-[typography=overview]:py-0.5",
        S = c[j]
      m[5] !== N || m[6] !== S
        ? ((r = (0, i.A)(
            "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[density=compact]/settings:leading-4.5",
            N,
            S,
          )),
          (m[5] = N),
          (m[6] = S),
          (m[7] = r))
        : (r = m[7])
      let M = ("medium" === w || (null == w && "nested" !== j)) && "font-medium",
        C = null == w && "nested" === j && y && "[[data-settings-panel]_&]:font-medium"
      return (
        m[8] !== C || m[9] !== M
          ? ((o = (0, i.A)(
              "min-w-0 break-words text-default",
              M,
              C,
              "group-data-[typography=overview]/settings-surface:text-settings-overview-label group-data-[typography=overview]/settings-surface:font-settings-overview",
            )),
            (m[8] = C),
            (m[9] = M),
            (m[10] = o))
          : (o = m[10]),
        m[11] !== f || m[12] !== h || m[13] !== o
          ? ((l = (0, n.jsx)("div", { id: h, className: o, children: f })),
            (m[11] = f),
            (m[12] = h),
            (m[13] = o),
            (m[14] = l))
          : (l = m[14]),
        m[15] !== y || m[16] !== b || m[17] !== j
          ? ((u = y
              ? (0, n.jsx)("div", {
                  id: b,
                  className: (0, i.A)(
                    "min-w-0 text-xs leading-4 text-wrap break-words text-secondary group-data-[typography=overview]/settings-surface:font-normal",
                    "recommendation" !== j &&
                      "[[data-settings-panel]_&]:font-normal [[data-settings-panel]_&]:not-in-data-[typography=overview]:[font-size:inherit] [[data-settings-panel]_&]:not-in-data-[typography=overview]:[line-height:inherit]",
                  ),
                  children: y,
                })
              : null),
            (m[15] = y),
            (m[16] = b),
            (m[17] = j),
            (m[18] = u))
          : (u = m[18]),
        m[19] !== l || m[20] !== u || m[21] !== r
          ? ((g = (0, n.jsxs)("div", { className: r, children: [l, u] })),
            (m[19] = l),
            (m[20] = u),
            (m[21] = r),
            (m[22] = g))
          : (g = m[22]),
        m[23] !== g || m[24] !== t || m[25] !== a
          ? ((p = (0, n.jsxs)("div", { className: t, children: [a, g] })),
            (m[23] = g),
            (m[24] = t),
            (m[25] = a),
            (m[26] = p))
          : (p = m[26]),
        p
      )
    }
    a.d(
      t,
      {},
      {
        $5: function (e) {
          let t,
            a,
            r,
            o,
            l,
            d,
            c = (0, s.c)(18),
            { children: u, compactLabelInset: g, label: p, valueAlignment: m, variant: f } = e,
            h = void 0 === g || g,
            x = void 0 === m ? "start" : m,
            y = void 0 === f ? "default" : f,
            b =
              "compact" === y
                ? "h-[1.875rem] w-full grid-cols-[auto_minmax(0,1fr)] gap-x-6 overflow-x-hidden rounded-lg text-base leading-[18px] text-default electron:opacity-75"
                : "min-h-14 gap-1 py-2 ps-[var(--settings-line-item-inset,--spacing(4))] pe-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-[var(--settings-line-item-gap,--spacing(6))]"
          return (
            c[0] !== b ? ((t = (0, i.A)("grid items-center", b)), (c[0] = b), (c[1] = t)) : (t = c[1]),
            c[2] !== h || c[3] !== y
              ? ((a = (0, i.A)(
                  "min-w-0",
                  "compact" === y
                    ? (0, i.A)("flex items-center pe-2 text-start", h && "ps-1")
                    : "text-sm text-secondary",
                )),
                (c[2] = h),
                (c[3] = y),
                (c[4] = a))
              : (a = c[4]),
            c[5] !== p || c[6] !== a
              ? ((r = (0, n.jsx)("div", { className: a, children: p })), (c[5] = p), (c[6] = a), (c[7] = r))
              : (r = c[7]),
            c[8] !== x || c[9] !== y
              ? ((o = (0, i.A)(
                  "min-w-0",
                  "compact" === y
                    ? "flex items-center justify-end justify-self-stretch overflow-hidden"
                    : (0, i.A)("break-words whitespace-normal text-sm text-default", "end" === x && "text-end"),
                )),
                (c[8] = x),
                (c[9] = y),
                (c[10] = o))
              : (o = c[10]),
            c[11] !== u || c[12] !== o
              ? ((l = (0, n.jsx)("div", { className: o, children: u })), (c[11] = u), (c[12] = o), (c[13] = l))
              : (l = c[13]),
            c[14] !== t || c[15] !== r || c[16] !== l
              ? ((d = (0, n.jsxs)("div", { className: t, children: [r, l] })),
                (c[14] = t),
                (c[15] = r),
                (c[16] = l),
                (c[17] = d))
              : (d = c[17]),
            d
          )
        },
        ic: function (e) {
          let t,
            a,
            o,
            l,
            c = (0, s.c)(39),
            {
              label: u,
              labelSizing: p,
              labelWeight: f,
              layout: h,
              description: x,
              control: y,
              controlSizing: b,
              icon: v,
              className: w,
              id: j,
              inset: k,
              ref: A,
              size: _,
              searchAnchor: N,
              variant: S,
              verticalAlignment: M,
            } = e,
            C = void 0 === p ? "grow" : p,
            z = void 0 === h ? "default" : h,
            D = void 0 === b ? "minimum" : b,
            E = void 0 === k || k,
            W = void 0 === _ ? "default" : _,
            I = void 0 === S ? "default" : S,
            R = void 0 === M ? "center" : M,
            L = (0, r.useId)(),
            F = "split" === z && "default" === I,
            O = "default" === z && ("default" === I || "featured" === I || "recommendation" === I),
            $ = null != u || null != x || null != v,
            Z = "function" == typeof y,
            V = Z && null != u ? `${L}-label` : void 0,
            P = Z && x ? `${L}-description` : void 0,
            U = N ?? j,
            G = null == N ? void 0 : -1,
            T = E && !F && "px-[var(--settings-row-padding-inline,--spacing(4))]",
            K =
              E &&
              "nested" === I &&
              "group-data-[density=form]/settings:px-[var(--settings-row-padding-inline,--spacing(5))]",
            Q =
              "stacked" === I &&
              "flex flex-col items-stretch gap-1 py-3 group-data-[density=compact]/settings:gap-0.5 group-data-[density=compact]/settings:py-2.5 group-data-[density=compact]/settings:first:pt-3.5 group-data-[density=compact]/settings:last:pb-4",
            q =
              "nested" === I &&
              "flex min-h-10 justify-between gap-3 py-2 max-sm:min-h-0 max-sm:flex-col max-sm:items-stretch group-data-[density=form]/settings:min-h-12 sm:group-data-[density=form]/settings:py-0",
            Y = "stacked" !== I && d[R],
            B = F && "grid grid-cols-1 gap-2 px-0 py-4 sm:grid-cols-3"
          return (
            c[0] !== w ||
            c[1] !== O ||
            c[2] !== W ||
            c[3] !== T ||
            c[4] !== K ||
            c[5] !== Q ||
            c[6] !== q ||
            c[7] !== Y ||
            c[8] !== B ||
            c[9] !== I
              ? ((t = (0, i.A)(
                  "@container/settings-row",
                  T,
                  K,
                  Q,
                  q,
                  Y,
                  B,
                  O && ["flex justify-between", "featured" === I ? g[W].featured : g[W].regular],
                  "recommendation" === I && "dark:bg-secondary-ghost-hover",
                  w,
                )),
                (c[0] = w),
                (c[1] = O),
                (c[2] = W),
                (c[3] = T),
                (c[4] = K),
                (c[5] = Q),
                (c[6] = q),
                (c[7] = Y),
                (c[8] = B),
                (c[9] = I),
                (c[10] = t))
              : (t = c[10]),
            c[11] !== x ||
            c[12] !== P ||
            c[13] !== $ ||
            c[14] !== v ||
            c[15] !== u ||
            c[16] !== V ||
            c[17] !== C ||
            c[18] !== f ||
            c[19] !== I ||
            c[20] !== R
              ? ((a = $
                  ? (0, n.jsx)(m, {
                      label: u,
                      labelId: V,
                      labelSizing: C,
                      labelWeight: f,
                      description: x,
                      descriptionId: P,
                      icon: v,
                      variant: I,
                      verticalAlignment: R,
                    })
                  : null),
                (c[11] = x),
                (c[12] = P),
                (c[13] = $),
                (c[14] = v),
                (c[15] = u),
                (c[16] = V),
                (c[17] = C),
                (c[18] = f),
                (c[19] = I),
                (c[20] = R),
                (c[21] = a))
              : (a = c[21]),
            c[22] !== y ||
            c[23] !== D ||
            c[24] !== P ||
            c[25] !== Z ||
            c[26] !== O ||
            c[27] !== V ||
            c[28] !== F ||
            c[29] !== I
              ? ((o =
                  null != y && !1 !== y
                    ? (0, n.jsx)("div", {
                        className: (0, i.A)(
                          "stacked" === I && "w-full",
                          "nested" === I && "flex min-w-0 flex-1 items-center justify-end max-sm:justify-stretch",
                          F &&
                            (0, i.A)(
                              "flex min-w-0 max-w-full items-center justify-end gap-2",
                              "sm:col-span-2",
                              "grow" === D && "w-full",
                            ),
                          O &&
                            (0, i.A)(
                              "flex max-w-full items-center justify-end gap-2",
                              "grow" === D ? "min-w-0 flex-1" : "shrink-0",
                              "minimum" === D &&
                                "min-w-[min(--spacing(40),40cqw)] empty:min-w-0 group-data-[typography=overview]/settings-surface:min-w-0",
                            ),
                        ),
                        children: Z ? y({ "aria-labelledby": V, "aria-describedby": P }) : y,
                      })
                    : null),
                (c[22] = y),
                (c[23] = D),
                (c[24] = P),
                (c[25] = Z),
                (c[26] = O),
                (c[27] = V),
                (c[28] = F),
                (c[29] = I),
                (c[30] = o))
              : (o = c[30]),
            c[31] !== A || c[32] !== N || c[33] !== t || c[34] !== a || c[35] !== o || c[36] !== U || c[37] !== G
              ? ((l = (0, n.jsxs)("div", {
                  ref: A,
                  id: U,
                  "data-settings-search-entry": N,
                  tabIndex: G,
                  className: t,
                  children: [a, o],
                })),
                (c[31] = A),
                (c[32] = N),
                (c[33] = t),
                (c[34] = a),
                (c[35] = o),
                (c[36] = U),
                (c[37] = G),
                (c[38] = l))
              : (l = c[38]),
            l
          )
        },
        jj: function (e) {
          let t,
            a = (0, s.c)(2),
            { children: i } = e
          return (
            a[0] !== i
              ? ((t = (0, n.jsx)("span", { className: "text-xs text-secondary", children: i })), (a[0] = i), (a[1] = t))
              : (t = a[1]),
            t
          )
        },
        kG: function (e) {
          let t,
            a,
            r,
            l,
            d,
            c,
            g,
            f,
            h,
            x,
            y,
            b,
            v,
            w,
            j,
            k,
            A,
            _,
            N,
            S,
            M,
            C,
            z,
            D,
            E,
            W,
            I = (0, s.c)(64)
          I[0] !== e
            ? (({
                actions: t,
                actionsPlacement: b,
                ariaControls: a,
                ariaExpanded: r,
                ariaLabel: l,
                className: d,
                description: c,
                disabled: g,
                edgeRounding: v,
                highlightOnFocus: w,
                icon: f,
                label: x,
                searchAnchor: y,
                size: j,
                trailing: _,
                variant: k,
                wrapActions: A,
                ...h
              } = e),
              (I[0] = e),
              (I[1] = t),
              (I[2] = a),
              (I[3] = r),
              (I[4] = l),
              (I[5] = d),
              (I[6] = c),
              (I[7] = g),
              (I[8] = f),
              (I[9] = h),
              (I[10] = x),
              (I[11] = y),
              (I[12] = b),
              (I[13] = v),
              (I[14] = w),
              (I[15] = j),
              (I[16] = k),
              (I[17] = A),
              (I[18] = _))
            : ((t = I[1]),
              (a = I[2]),
              (r = I[3]),
              (l = I[4]),
              (d = I[5]),
              (c = I[6]),
              (g = I[7]),
              (f = I[8]),
              (h = I[9]),
              (x = I[10]),
              (y = I[11]),
              (b = I[12]),
              (v = I[13]),
              (w = I[14]),
              (j = I[15]),
              (k = I[16]),
              (A = I[17]),
              (_ = I[18]))
          let R = void 0 === v ? "row" : v,
            L = void 0 === w || w,
            F = void 0 === j ? "default" : j,
            O = void 0 === k ? "default" : k,
            $ = "recommendation" === O,
            Z = !g && L,
            V = !g && null != t,
            P = "before-trailing" === (void 0 === b ? "end" : b) && V && null != _,
            U = void 0 !== A && A && V && !P,
            G = u["nested" === O ? "nested" : F],
            T = U && "basis-64",
            K = P ? "col-span-full row-start-1 grid grid-cols-subgrid" : "flex"
          I[19] !== d || I[20] !== P || I[21] !== G || I[22] !== T || I[23] !== K || I[24] !== O
            ? ((N = (0, i.A)(
                "min-w-0 flex-1 cursor-interaction items-center rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:cursor-default disabled:opacity-60",
                T,
                K,
                "empty" === O
                  ? "flex-col justify-center gap-4 px-6 py-10 text-center text-base text-tertiary select-none"
                  : (0, i.A)(
                      "px-[var(--settings-row-padding-inline,--spacing(4))] text-start",
                      G.padding,
                      P ? "gap-2" : G.gap,
                    ),
                d,
              )),
              (I[19] = d),
              (I[20] = P),
              (I[21] = G),
              (I[22] = T),
              (I[23] = K),
              (I[24] = O),
              (I[25] = N))
            : (N = I[25])
          let Q = N
          ;(I[26] !== c || I[27] !== f || I[28] !== x || I[29] !== O
            ? ((S =
                "empty" === O
                  ? (0, n.jsxs)(n.Fragment, { children: [f, x] })
                  : (0, n.jsx)(m, { label: x, description: c, icon: f, variant: O, verticalAlignment: "center" })),
              (I[26] = c),
              (I[27] = f),
              (I[28] = x),
              (I[29] = O),
              (I[30] = S))
            : (S = I[30]),
            I[31] !== _
              ? ((M =
                  null != _
                    ? (0, n.jsx)("div", { className: "col-start-3 flex shrink-0 items-center gap-2", children: _ })
                    : null),
                (I[31] = _),
                (I[32] = M))
              : (M = I[32]),
            I[33] !== S || I[34] !== M
              ? ((C = (0, n.jsxs)(n.Fragment, { children: [S, M] })), (I[33] = S), (I[34] = M), (I[35] = C))
              : (C = I[35]))
          let q = C,
            Y = null == y ? void 0 : -1,
            B = P ? "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-2" : "flex",
            X = "row" === R,
            H = !g,
            J = !g && $,
            ee = Z && $
          return (
            I[36] !== U ||
            I[37] !== Z ||
            I[38] !== $ ||
            I[39] !== B ||
            I[40] !== X ||
            I[41] !== H ||
            I[42] !== J ||
            I[43] !== ee
              ? ((z = (0, i.A)("group w-full items-center", B, {
                  "flex-wrap": U,
                  "first:rounded-t-2xl last:rounded-b-2xl": X,
                  "dark:bg-secondary-ghost-hover": $,
                  "hover:bg-secondary-ghost-hover": H,
                  "focus-within:bg-secondary-ghost-hover": Z,
                  "dark:hover:bg-background-secondary-soft-alpha": J,
                  "dark:focus-within:bg-background-secondary-soft-alpha": ee,
                })),
                (I[36] = U),
                (I[37] = Z),
                (I[38] = $),
                (I[39] = B),
                (I[40] = X),
                (I[41] = H),
                (I[42] = J),
                (I[43] = ee),
                (I[44] = z))
              : (z = I[44]),
            I[45] !== a || I[46] !== r || I[47] !== l || I[48] !== q || I[49] !== g || I[50] !== h || I[51] !== Q
              ? ((D =
                  null != h.to
                    ? (0, n.jsx)(o.N_, {
                        ...h,
                        className: Q,
                        "aria-controls": a,
                        "aria-expanded": r,
                        "aria-label": l,
                        "aria-disabled": g || void 0,
                        tabIndex: g ? -1 : void 0,
                        onClick: g ? p : h.onClick,
                        children: q,
                      })
                    : (0, n.jsx)("button", {
                        ...h,
                        className: Q,
                        "aria-controls": a,
                        "aria-expanded": r,
                        "aria-label": l,
                        disabled: g,
                        type: "button",
                        children: q,
                      })),
                (I[45] = a),
                (I[46] = r),
                (I[47] = l),
                (I[48] = q),
                (I[49] = g),
                (I[50] = h),
                (I[51] = Q),
                (I[52] = D))
              : (D = I[52]),
            I[53] !== t || I[54] !== U || I[55] !== P || I[56] !== V
              ? ((E = V
                  ? (0, n.jsx)("div", {
                      className: (0, i.A)(
                        "flex shrink-0 items-center gap-1",
                        U && "ms-auto max-w-full py-2",
                        P ? "relative col-start-2 row-start-1" : "pe-[var(--settings-row-padding-inline,--spacing(4))]",
                      ),
                      children: t,
                    })
                  : null),
                (I[53] = t),
                (I[54] = U),
                (I[55] = P),
                (I[56] = V),
                (I[57] = E))
              : (E = I[57]),
            I[58] !== y || I[59] !== Y || I[60] !== z || I[61] !== D || I[62] !== E
              ? ((W = (0, n.jsxs)("div", {
                  id: y,
                  "data-settings-search-entry": y,
                  tabIndex: Y,
                  className: z,
                  children: [D, E],
                })),
                (I[58] = y),
                (I[59] = Y),
                (I[60] = z),
                (I[61] = D),
                (I[62] = E),
                (I[63] = W))
              : (W = I[63]),
            W
          )
        },
        kf: function (e) {
          let t,
            a = (0, s.c)(2),
            { children: i } = e
          return (
            a[0] !== i
              ? ((t = (0, n.jsx)("span", { className: "text-tertiary", children: i })), (a[0] = i), (a[1] = t))
              : (t = a[1]),
            t
          )
        },
        lu: function (e) {
          let t,
            a,
            r,
            o,
            d,
            c,
            u,
            g,
            p,
            m,
            f = (0, s.c)(43),
            {
              id: h,
              ariaLabel: x,
              autoFocus: y,
              checked: b,
              description: v,
              highlightSelected: w,
              indicator: j,
              label: k,
              name: A,
              onChange: _,
              onClick: N,
              value: S,
              variant: M,
            } = e,
            C = void 0 === w || w,
            z = void 0 === j ? "radio" : j,
            D = void 0 === M ? "default" : M
          ;(f[0] !== b || f[1] !== v || f[2] !== C || f[3] !== z || f[4] !== D
            ? ((t = (0, i.A)(
                "relative flex has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-ring",
                "default" === D && [
                  "gap-3 px-[var(--settings-row-padding-inline,--spacing(4))] py-3 hover:bg-secondary-ghost-hover",
                  null != v ? "min-h-16 items-start" : "items-center",
                  { "bg-background-neutral-soft-alpha": b && C && "radio" === z },
                ],
                {
                  "items-center gap-4 px-4 py-4 hover:bg-secondary-ghost-hover": "form" === D,
                  "items-center gap-2": "inline" === D,
                  "after:ms-7": "checkmark" === z,
                },
              )),
              (f[0] = b),
              (f[1] = v),
              (f[2] = C),
              (f[3] = z),
              (f[4] = D),
              (f[5] = t))
            : (t = f[5]),
            f[6] !== x || f[7] !== h
              ? ((a = (0, n.jsx)("label", {
                  className: "absolute inset-0 cursor-interaction",
                  "aria-label": x,
                  htmlFor: h,
                })),
                (f[6] = x),
                (f[7] = h),
                (f[8] = a))
              : (a = f[8]),
            f[9] !== z || f[10] !== D
              ? ((r = (0, i.A)(
                  "z-10 cursor-interaction",
                  "checkmark" === z
                    ? "absolute inset-0 size-full opacity-0"
                    : (0, i.A)(
                        "relative shrink-0 appearance-auto accent-current",
                        "default" === D ? "mt-1 size-4" : "size-5",
                      ),
                )),
                (f[9] = z),
                (f[10] = D),
                (f[11] = r))
              : (r = f[11]))
          let E = null != v ? `${h}-description` : void 0
          ;(f[12] !== x ||
          f[13] !== y ||
          f[14] !== b ||
          f[15] !== h ||
          f[16] !== A ||
          f[17] !== _ ||
          f[18] !== N ||
          f[19] !== r ||
          f[20] !== E ||
          f[21] !== S
            ? ((o = (0, n.jsx)("input", {
                id: h,
                className: r,
                "aria-label": x,
                "aria-describedby": E,
                autoFocus: y,
                type: "radio",
                name: A,
                value: S,
                checked: b,
                onChange: _,
                onClick: N,
              })),
              (f[12] = x),
              (f[13] = y),
              (f[14] = b),
              (f[15] = h),
              (f[16] = A),
              (f[17] = _),
              (f[18] = N),
              (f[19] = r),
              (f[20] = E),
              (f[21] = S),
              (f[22] = o))
            : (o = f[22]),
            f[23] !== b || f[24] !== z
              ? ((d = "checkmark" === z ? (0, n.jsx)(l.ALZ, { className: (0, i.A)(!b && "invisible") }) : null),
                (f[23] = b),
                (f[24] = z),
                (f[25] = d))
              : (d = f[25]))
          let W = "default" === D ? "text-sm font-medium" : "text-base"
          return (
            f[26] !== W ? ((c = (0, i.A)("text-default", W)), (f[26] = W), (f[27] = c)) : (c = f[27]),
            f[28] !== k || f[29] !== c
              ? ((u = (0, n.jsx)("span", { className: c, children: k })), (f[28] = k), (f[29] = c), (f[30] = u))
              : (u = f[30]),
            f[31] !== v || f[32] !== h
              ? ((g =
                  null != v
                    ? (0, n.jsx)("span", {
                        id: `${h}-description`,
                        className: "text-sm leading-5 text-secondary",
                        children: v,
                      })
                    : null),
                (f[31] = v),
                (f[32] = h),
                (f[33] = g))
              : (g = f[33]),
            f[34] !== u || f[35] !== g
              ? ((p = (0, n.jsxs)("span", {
                  className: "pointer-events-none relative flex min-w-0 flex-col gap-0.5",
                  children: [u, g],
                })),
                (f[34] = u),
                (f[35] = g),
                (f[36] = p))
              : (p = f[36]),
            f[37] !== p || f[38] !== t || f[39] !== a || f[40] !== o || f[41] !== d
              ? ((m = (0, n.jsxs)("div", { className: t, children: [a, o, d, p] })),
                (f[37] = p),
                (f[38] = t),
                (f[39] = a),
                (f[40] = o),
                (f[41] = d),
                (f[42] = m))
              : (m = f[42]),
            m
          )
        },
      },
    )
  },
  ZEx5(e, t, a) {
    a.d(t, { t: () => o })
    var n = a("alUj"),
      s = a("niyd"),
      i = a("on57"),
      r = a("bZug")
    function o(e) {
      let t,
        a,
        o,
        l = (0, s.c)(18),
        {
          children: d,
          className: c,
          contentOverflow: u,
          extendPanelRows: g,
          dividers: p,
          variant: m,
          decoration: f,
        } = e,
        h = void 0 !== g && g,
        x = void 0 === p || p,
        y = void 0 === m ? "default" : m,
        b = "overview" === y || "overviewRecommendation" === y,
        v = "default" === y || "boxed" === y,
        w = "flat" === y || "rows" === y ? r.s : r.r,
        j = b ? "overview" : void 0
      return (
        l[0] !== c ||
        l[1] !== u ||
        l[2] !== f ||
        l[3] !== x ||
        l[4] !== h ||
        l[5] !== v ||
        l[6] !== b ||
        l[7] !== w ||
        l[8] !== y
          ? ((t = (0, i.A)(
              x ? w : "flex flex-col",
              "[--settings-row-padding-inline:initial]",
              (b || "recommendation" === y) && "rounded-[20px]",
              !b && "recommendation" !== y && "flat" !== y && "rows" !== y && "outlinedLarge" !== y && "rounded-2xl",
              "outlinedLarge" === y && "rounded-[30px] border border-default bg-transparent",
              "daybreak" === f && "daybreak-VsXdEH",
              "visible" === u ? "overflow-visible" : "overflow-hidden",
              v &&
                "border border-default [--settings-surface-background:initial] group-data-[density=compact]/settings:border-0 group-data-[density=compact]/settings:ring-1 group-data-[density=compact]/settings:ring-inset group-data-[density=compact]/settings:ring-border",
              "default" === y && [
                "[[data-settings-panel]_&]:rounded-none [[data-settings-panel]_&]:border-0 [[data-settings-panel]_&]:ring-0 [[data-settings-panel]_&]:[--settings-surface-background:transparent]",
                h
                  ? "[[data-settings-panel]_&]:-mx-4 [[data-settings-panel]_&>*]:rounded-xl"
                  : "[[data-settings-panel]_&]:[--settings-row-padding-inline:0px]",
                null == u && "[[data-settings-panel]_&]:overflow-visible",
                !h && x && "[[data-settings-panel]_&>*:not(:last-child)]:after:inset-x-0",
              ],
              b && [
                "group/settings-surface ring-1 ring-inset ring-border/80",
                x &&
                  "[&>*:not(:last-child)]:after:origin-bottom [&>*:not(:last-child)]:after:scale-y-50 [&>*:not(:last-child)]:after:opacity-80",
              ],
              "overview" === y && "bg-surface-card",
              "overviewRecommendation" === y &&
                "light:bg-[var(--color-background-security-recommendation,var(--color-surface-secondary))] dark:bg-transparent",
              "metered" === y && "ring-1 ring-inset ring-border-subtle",
              "secondary" === y && "bg-surface-secondary/92",
              "muted" === y && "bg-(--color-background-neutral-soft-alpha)/50 dark:bg-background-neutral-soft-alpha",
              "form" === y &&
                "border border-subtle bg-surface dark:bg-surface-secondary/92 group-data-[density=form]/settings:border-default group-data-[density=form]/settings:bg-transparent dark:group-data-[density=form]/settings:bg-transparent group-data-[density=form]/settings:[&>*:not(:last-child)]:after:inset-x-5 group-data-[density=form]/settings:[&>*:not(:last-child)]:after:h-px group-data-[density=form]/settings:[&>*:not(:last-child)]:after:bg-border-subtle",
              "outlined" === y && "border border-subtle bg-transparent",
              "flat" === y &&
                "relative bg-transparent before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-border before:content-[''] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border after:content-['']",
              "input" === y && "border border-primary-outline bg-primary-soft",
              "recommendation" === y && "border border-default bg-secondary-soft dark:bg-transparent",
              c,
            )),
            (l[0] = c),
            (l[1] = u),
            (l[2] = f),
            (l[3] = x),
            (l[4] = h),
            (l[5] = v),
            (l[6] = b),
            (l[7] = w),
            (l[8] = y),
            (l[9] = t))
          : (t = l[9]),
        l[10] !== v || l[11] !== y
          ? ((a =
              v || "metered" === y
                ? {
                    backgroundColor: v
                      ? "var(--settings-surface-background, var(--color-background-panel, var(--color-background-neutral-soft-alpha)))"
                      : "var(--color-background-panel, var(--color-background-neutral-soft-alpha))",
                  }
                : void 0),
            (l[10] = v),
            (l[11] = y),
            (l[12] = a))
          : (a = l[12]),
        l[13] !== d || l[14] !== j || l[15] !== t || l[16] !== a
          ? ((o = (0, n.jsx)("div", { "data-typography": j, className: t, style: a, children: d })),
            (l[13] = d),
            (l[14] = j),
            (l[15] = t),
            (l[16] = a),
            (l[17] = o))
          : (o = l[17]),
        o
      )
    }
  },
}
//# sourceMappingURL=904323.e1f1d1a994.js.map
