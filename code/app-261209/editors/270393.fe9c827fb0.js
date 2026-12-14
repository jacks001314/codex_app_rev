export const __rspack_esm_ids = [270393]
export const __webpack_modules__ = {
  VfBj(e, t, r) {
    var l = r("alUj"),
      i = r("niyd"),
      a = r("GDku"),
      n = r("Qj3r"),
      o = r("fo2r"),
      s = r("VsZQ"),
      d = r("Uokk"),
      c = r("H5Qk"),
      u = r("To5n"),
      f = r("SPnB"),
      p = r("jAnS"),
      m = r("ygO2"),
      y = r("bVeK"),
      h = r("Bbed"),
      _ = r("RNul"),
      x = r("hrTz"),
      b = r("ARVD"),
      v = r("MZ1a"),
      g = r("wxDG")
    function w(e) {
      let t,
        r,
        n,
        o,
        c,
        u,
        f,
        p,
        m,
        y = (0, i.c)(29),
        { details: h } = e,
        _ = (0, s.A)()
      y[0] !== h.fileExtension ? ((t = h.fileExtension?.trim()), (y[0] = h.fileExtension), (y[1] = t)) : (t = y[1])
      let x = t,
        v = x ? `file.${x}` : h.name,
        g = h.mimeType ?? void 0
      y[2] !== h.sourceUrl || y[3] !== v || y[4] !== g
        ? ((r = (0, a.Ze)({ fileName: v, mimeType: g, sourceUrl: h.sourceUrl })),
          (y[2] = h.sourceUrl),
          (y[3] = v),
          (y[4] = g),
          (y[5] = r))
        : (r = y[5])
      let w = r
      y[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.type", defaultMessage: "Type" })), (y[6] = n))
        : (n = y[6])
      let I = w.category
      y[7] !== v ? ((o = (0, a._5)(v)), (y[7] = v), (y[8] = o)) : (o = y[8])
      let k = null != o
      return (
        y[9] !== k || y[10] !== w.category || y[11] !== w.iconKey || y[12] !== w.key || y[13] !== w.label
          ? ((c = (0, l.jsx)(A, {
              label: n,
              children: (0, l.jsx)(F, {
                category: I,
                hasExtension: k,
                iconKey: w.iconKey,
                label: w.label,
                typeKey: w.key,
              }),
            })),
            (y[9] = k),
            (y[10] = w.category),
            (y[11] = w.iconKey),
            (y[12] = w.key),
            (y[13] = w.label),
            (y[14] = c))
          : (c = y[14]),
        y[15] !== h.updatedAt || y[16] !== h.updatedBy
          ? ((u =
              null == h.updatedAt
                ? null
                : (0, l.jsx)(j, {
                    author: h.updatedBy,
                    label: (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.updated", defaultMessage: "Updated" }),
                    value: h.updatedAt,
                  })),
            (y[15] = h.updatedAt),
            (y[16] = h.updatedBy),
            (y[17] = u))
          : (u = y[17]),
        y[18] !== h.createdAt || y[19] !== h.createdBy
          ? ((f =
              null == h.createdAt
                ? null
                : (0, l.jsx)(j, {
                    author: h.createdBy,
                    label: (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.created", defaultMessage: "Created" }),
                    value: h.createdAt,
                  })),
            (y[18] = h.createdAt),
            (y[19] = h.createdBy),
            (y[20] = f))
          : (f = y[20]),
        y[21] !== h.sizeBytes || y[22] !== _
          ? ((p =
              null == h.sizeBytes
                ? null
                : (0, l.jsx)(A, {
                    label: (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.size", defaultMessage: "Size" }),
                    children: (0, b.z)(h.sizeBytes, _),
                  })),
            (y[21] = h.sizeBytes),
            (y[22] = _),
            (y[23] = p))
          : (p = y[23]),
        y[24] !== f || y[25] !== p || y[26] !== c || y[27] !== u
          ? ((m = (0, l.jsxs)("dl", { className: "flex flex-col gap-3 text-sm", children: [c, u, f, p] })),
            (y[24] = f),
            (y[25] = p),
            (y[26] = c),
            (y[27] = u),
            (y[28] = m))
          : (m = y[28]),
        m
      )
    }
    function A(e) {
      let t,
        r,
        a,
        n = (0, i.c)(7),
        { children: o, label: s } = e
      return (
        n[0] !== s
          ? ((t = (0, l.jsx)("dt", { className: "w-28 max-w-1/2 shrink-0 wrap-anywhere text-secondary", children: s })),
            (n[0] = s),
            (n[1] = t))
          : (t = n[1]),
        n[2] !== o
          ? ((r = (0, l.jsx)("dd", { className: "min-w-0 flex-1 wrap-anywhere text-default", children: o })),
            (n[2] = o),
            (n[3] = r))
          : (r = n[3]),
        n[4] !== t || n[5] !== r
          ? ((a = (0, l.jsxs)("div", { className: "flex items-start gap-3", children: [t, r] })),
            (n[4] = t),
            (n[5] = r),
            (n[6] = a))
          : (a = n[6]),
        a
      )
    }
    function j(e) {
      let t,
        r,
        a,
        n,
        o = (0, i.c)(11),
        { author: s, label: u, value: f } = e
      return (
        o[0] !== f
          ? ((t = (0, l.jsx)(c.XU, {
              value: f,
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })),
            (o[0] = f),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== t || o[3] !== f
          ? ((r = (0, l.jsx)("time", { dateTime: f, children: t })), (o[2] = t), (o[3] = f), (o[4] = r))
          : (r = o[4]),
        o[5] !== s
          ? ((a =
              null == s
                ? null
                : (0, l.jsx)("span", {
                    className: "mt-0.5 block",
                    children: (0, l.jsx)(d.A, {
                      id: "chatgptFilePreview.fileInfo.byAuthor",
                      defaultMessage: "by {author}",
                      values: { author: (0, l.jsx)(I, { author: s }, "author") },
                    }),
                  })),
            (o[5] = s),
            (o[6] = a))
          : (a = o[6]),
        o[7] !== u || o[8] !== r || o[9] !== a
          ? ((n = (0, l.jsxs)(A, { label: u, children: [r, a] })), (o[7] = u), (o[8] = r), (o[9] = a), (o[10] = n))
          : (n = o[10]),
        n
      )
    }
    function I(e) {
      let t = (0, i.c)(3),
        { author: r } = e
      switch (r.kind) {
        case "person":
          return r.name
        case "chatgpt": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.chatgpt", defaultMessage: "ChatGPT" })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "collaborator": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.A, {
                  id: "chatgptFilePreview.fileInfo.collaborator",
                  defaultMessage: "a collaborator",
                })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "you": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.you", defaultMessage: "you" })), (t[2] = e))
              : (e = t[2]),
            e
          )
        }
      }
    }
    function F(e) {
      let t = (0, i.c)(8),
        { category: r, hasExtension: a, iconKey: n, label: o, typeKey: s } = e
      if ("ppt" === n) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(d.A, {
                id: "chatgptFilePreview.fileInfo.type.powerPoint",
                defaultMessage: "PowerPoint",
              })),
              (t[0] = e))
            : (e = t[0]),
          e
        )
      }
      if ("document" === n) {
        let e
        return (
          t[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(d.A, {
                id: "chatgptFilePreview.fileInfo.type.wordDocument",
                defaultMessage: "Word document",
              })),
              (t[1] = e))
            : (e = t[1]),
          e
        )
      }
      if ("xls" === n) {
        let e
        return (
          t[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(d.A, {
                id: "chatgptFilePreview.fileInfo.type.excelSpreadsheet",
                defaultMessage: "Excel spreadsheet",
              })),
              (t[2] = e))
            : (e = t[2]),
          e
        )
      }
      if ("google-docs" === n) {
        let e
        return (
          t[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(d.A, {
                id: "chatgptFilePreview.fileInfo.type.googleDocs",
                defaultMessage: "Google Docs",
              })),
              (t[3] = e))
            : (e = t[3]),
          e
        )
      }
      if ("google-sheets" === n) {
        let e
        return (
          t[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(d.A, {
                id: "chatgptFilePreview.fileInfo.type.googleSheets",
                defaultMessage: "Google Sheets",
              })),
              (t[4] = e))
            : (e = t[4]),
          e
        )
      }
      if ("google-slides" === n) {
        let e
        return (
          t[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(d.A, {
                id: "chatgptFilePreview.fileInfo.type.googleSlides",
                defaultMessage: "Google Slides",
              })),
              (t[5] = e))
            : (e = t[5]),
          e
        )
      }
      if (!a) {
        let e = null
        if (
          ("code" === r || "html" === r
            ? (e = "code")
            : "file" === s
              ? (e = "file")
              : "doc" === s && "text" === n
                ? (e = "text")
                : "sheet" === s
                  ? (e = "spreadsheet")
                  : "slides" === s
                    ? (e = "presentation")
                    : "audio" === s
                      ? (e = "audio")
                      : "video" === s
                        ? (e = "video")
                        : "image" === s && (e = "image"),
          null != e)
        ) {
          let r
          return (
            t[6] !== e
              ? ((r = (0, l.jsx)(d.A, {
                  id: "chatgptFilePreview.fileInfo.type.generic",
                  defaultMessage:
                    "{category, select, file {File} text {Text} code {Code} audio {Audio} video {Video} image {Image} spreadsheet {Spreadsheet} presentation {Presentation} other {File}}",
                  values: { category: e },
                })),
                (t[6] = e),
                (t[7] = r))
              : (r = t[7]),
            r
          )
        }
      }
      return o
    }
    function k(e) {
      let t,
        r = (0, i.c)(3),
        { access: a } = e
      if ("owner" === a) {
        let e
        return (
          r[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, l.jsx)(y.ZDC, {})), (r[0] = e)) : (e = r[0]),
          e
        )
      }
      if ("editor" === a) {
        let e
        return (
          r[1] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, l.jsx)(y.Npl, {})), (r[1] = e)) : (e = r[1]),
          e
        )
      }
      return (
        r[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, l.jsx)(y.X9D, {})), (r[2] = t)) : (t = r[2]),
        t
      )
    }
    function P(e) {
      let t,
        r = (0, i.c)(3),
        { access: a } = e
      if ("owner" === a) {
        let e
        return (
          r[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.owner", defaultMessage: "Owner" })), (r[0] = e))
            : (e = r[0]),
          e
        )
      }
      if ("editor" === a) {
        let e
        return (
          r[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.editor", defaultMessage: "Editor" })),
              (r[1] = e))
            : (e = r[1]),
          e
        )
      }
      return (
        r[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(d.A, { id: "chatgptFilePreview.fileInfo.viewer", defaultMessage: "Viewer" })), (r[2] = t))
          : (t = r[2]),
        t
      )
    }
    ;((0, h._)(async () => () => null),
      r.d(
        t,
        {},
        {
          FileInfoPanel: function (e) {
            let t,
              r,
              a,
              c,
              h,
              b,
              A,
              j,
              I,
              F,
              S,
              M,
              N,
              G,
              U,
              T,
              q,
              C = (0, i.c)(55),
              { accountId: D, onClose: E, source: z, userId: B } = e,
              K = (0, s.A)(),
              O = (0, o.Ul)(f.chatGptAuthenticatedAccountId$),
              R = (0, o.Ul)(f.chatGptAuthenticatedUserId$),
              H = D ?? O,
              W = (void 0 === B ? R : B) ?? null
            C[0] !== H || C[1] !== z || C[2] !== W
              ? ((t = (0, g.t)({ accountId: H, source: z, userId: W })), (C[0] = H), (C[1] = z), (C[2] = W), (C[3] = t))
              : (t = C[3])
            let { data: $, isError: L, isFetching: V, isPending: J, refetch: Q } = (0, n.I)(t)
            C[4] !== K
              ? ((r = K.formatMessage({ id: "chatgptFilePreview.fileInfo.title", defaultMessage: "File info" })),
                (C[4] = K),
                (C[5] = r))
              : (r = C[5])
            let Z = r
            C[6] !== $ ? ((a = $ ?? {}), (C[6] = $), (C[7] = a)) : (a = C[7])
            let { access: Y, conversation: X, externalAccount: ee, name: et, libraryFileId: er } = a,
              el = er ?? ("library" === z.identity.type ? z.identity.libraryFileId : null)
            ;(C[8] !== K
              ? ((c = K.formatMessage({ id: "chatgptFilePreview.fileInfo.close", defaultMessage: "Close file info" })),
                (C[8] = K),
                (C[9] = c))
              : (c = C[9]),
              C[10] !== E || C[11] !== c || C[12] !== Z
                ? ((h = (0, l.jsx)(v.xx, { closeLabel: c, title: Z, onClose: E })),
                  (C[10] = E),
                  (C[11] = c),
                  (C[12] = Z),
                  (C[13] = h))
                : (h = C[13]))
            let ei = et ?? z.name
            return (
              C[14] !== ei
                ? ((b = (0, l.jsx)("p", {
                    className: "text-base wrap-anywhere text-default select-text",
                    children: ei,
                  })),
                  (C[14] = ei),
                  (C[15] = b))
                : (b = C[15]),
              C[16] !== $ || C[17] !== ee || C[18] !== el || C[19] !== E || C[20] !== z
                ? ((A =
                    null == el
                      ? null
                      : (0, l.jsx)("p", {
                          className: "mt-1 truncate text-sm text-secondary",
                          children: (0, l.jsx)(x.x, {
                            externalAccount: ee ?? z.externalAccount,
                            libraryFileId: el,
                            parentDirectoryId: ($ ?? z).parentDirectoryId,
                            variant: "text",
                            onNavigate: E,
                          }),
                        })),
                  (C[16] = $),
                  (C[17] = ee),
                  (C[18] = el),
                  (C[19] = E),
                  (C[20] = z),
                  (C[21] = A))
                : (A = C[21]),
              C[22] !== b || C[23] !== A
                ? ((j = (0, l.jsxs)("div", { className: "px-1 pb-5", children: [b, A] })),
                  (C[22] = b),
                  (C[23] = A),
                  (C[24] = j))
                : (j = C[24]),
              C[25] !== J
                ? ((I = J
                    ? (0, l.jsxs)("div", {
                        className: "flex h-20 items-center justify-center",
                        role: "status",
                        children: [
                          (0, l.jsx)(_.y, {}),
                          (0, l.jsx)("span", {
                            className: "sr-only",
                            children: (0, l.jsx)(d.A, {
                              id: "chatgptFilePreview.fileInfo.loading",
                              defaultMessage: "Loading file info\u2026",
                            }),
                          }),
                        ],
                      })
                    : null),
                  (C[25] = J),
                  (C[26] = I))
                : (I = C[26]),
              C[27] !== L || C[28] !== V || C[29] !== Q
                ? ((F = L
                    ? (0, l.jsxs)("div", {
                        className: "flex items-center justify-between gap-3 py-2 text-sm text-tertiary",
                        children: [
                          (0, l.jsx)(d.A, {
                            id: "chatgptFilePreview.fileInfo.loadFailed",
                            defaultMessage: "Couldn\u2019t load file info",
                          }),
                          (0, l.jsx)(m.$, {
                            color: "secondary",
                            loading: V,
                            size: "compact",
                            onClick: () => void Q(),
                            children: (0, l.jsx)(d.A, {
                              id: "chatgptFilePreview.fileInfo.retry",
                              defaultMessage: "Retry",
                            }),
                          }),
                        ],
                      })
                    : null),
                  (C[27] = L),
                  (C[28] = V),
                  (C[29] = Q),
                  (C[30] = F))
                : (F = C[30]),
              C[31] !== $
                ? ((S = null == $ ? null : (0, l.jsx)(w, { details: $ })), (C[31] = $), (C[32] = S))
                : (S = C[32]),
              C[33] !== I || C[34] !== F || C[35] !== S
                ? ((M = (0, l.jsxs)("div", { className: "border-t border-subtle px-1 py-5", children: [I, F, S] })),
                  (C[33] = I),
                  (C[34] = F),
                  (C[35] = S),
                  (C[36] = M))
                : (M = C[36]),
              C[37] !== X || C[38] !== E || C[39] !== z
                ? ((N =
                    null == X
                      ? null
                      : (0, l.jsxs)("section", {
                          className: "border-t border-subtle px-1 py-5",
                          children: [
                            (0, l.jsx)("h3", {
                              className: "mb-3 text-sm text-secondary",
                              children: (0, l.jsx)(d.A, {
                                id: "chatgptFilePreview.fileInfo.relatedChats",
                                defaultMessage: "Related chats",
                              }),
                            }),
                            (0, l.jsxs)(u.N_, {
                              className:
                                "-mx-2 flex min-w-0 cursor-interaction items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-default hover:bg-secondary-ghost-hover focus-visible:outline-2 focus-visible:outline-ring",
                              to: (0, p.mv)(X.id, { gizmoId: z.gizmoId }),
                              onClick: E,
                              children: [
                                (0, l.jsx)(y.OHc, {}),
                                (0, l.jsx)("span", {
                                  className: "truncate",
                                  children:
                                    X.title?.trim() ||
                                    (0, l.jsx)(d.A, {
                                      id: "chatgptFilePreview.fileInfo.untitledChat",
                                      defaultMessage: "Untitled chat",
                                    }),
                                }),
                              ],
                            }),
                          ],
                        })),
                  (C[37] = X),
                  (C[38] = E),
                  (C[39] = z),
                  (C[40] = N))
                : (N = C[40]),
              C[41] !== Y
                ? ((G =
                    null == Y
                      ? null
                      : (0, l.jsxs)("section", {
                          className: "border-t border-subtle px-1 pt-5",
                          children: [
                            (0, l.jsx)("h3", {
                              className: "mb-3 text-sm text-secondary",
                              children: (0, l.jsx)(d.A, {
                                id: "chatgptFilePreview.fileInfo.yourAccess",
                                defaultMessage: "Your access",
                              }),
                            }),
                            (0, l.jsxs)("div", {
                              className: "flex items-center gap-2 text-sm text-default",
                              children: [(0, l.jsx)(k, { access: Y }), (0, l.jsx)(P, { access: Y })],
                            }),
                          ],
                        })),
                  (C[41] = Y),
                  (C[42] = G))
                : (G = C[42]),
              C[43] !== $ ? ((U = !1), (C[43] = $), (C[44] = U)) : (U = C[44]),
              C[45] !== V || C[46] !== j || C[47] !== M || C[48] !== N || C[49] !== G || C[50] !== U
                ? ((T = (0, l.jsxs)("div", {
                    "aria-busy": V,
                    className: "min-h-0 flex-1 overflow-y-auto px-3 py-4",
                    children: [j, M, N, G, U],
                  })),
                  (C[45] = V),
                  (C[46] = j),
                  (C[47] = M),
                  (C[48] = N),
                  (C[49] = G),
                  (C[50] = U),
                  (C[51] = T))
                : (T = C[51]),
              C[52] !== T || C[53] !== h
                ? ((q = (0, l.jsxs)(l.Fragment, { children: [h, T] })), (C[52] = T), (C[53] = h), (C[54] = q))
                : (q = C[54]),
              q
            )
          },
        },
      ))
  },
  wxDG(e, t, r) {
    r.d(t, { t: () => u })
    var l = r("Kwur"),
      i = r("heoH"),
      a = r("LhrG"),
      n = r("UxLW")
    function o(
      {
        createdAt: e = null,
        externalAccount: t = null,
        mimeType: r = null,
        name: l,
        parentDirectoryId: i = null,
        sizeBytes: a = null,
        sourceUrl: n,
        updatedAt: s = null,
      },
      d,
      c,
    ) {
      return {
        access: null,
        conversation: c,
        createdAt: e,
        createdBy: null,
        externalAccount: t,
        fileExtension: null,
        libraryFileId: d,
        mimeType: r,
        name: l,
        parentDirectoryId: i,
        sizeBytes: a,
        sourceUrl: n,
        updatedAt: s,
        updatedBy: null,
      }
    }
    async function s(e, t, r) {
      if (null == e) return null
      try {
        let l = await (0, i.fetchFullConversationForDisplay)(e, {
          additionalHeaders: { "ChatGPT-Account-ID": t },
          expectedErrorStatuses: [403, 404],
          signal: r,
        })
        return (r.throwIfAborted(), { id: e, title: l.title ?? null })
      } catch {
        return (r.throwIfAborted(), null)
      }
    }
    function d(e) {
      let t = e?.display_name?.trim() || e?.email?.trim()
      return null == t ? null : { kind: "person", name: t }
    }
    function c(e) {
      return "fulfilled" === e.status ? e.value : null
    }
    function u({ accountId: e, source: t, userId: r }) {
      return {
        enabled: null != e,
        queryFn: ({ signal: i }) => {
          if (null == e) throw Error("Cannot fetch file info without an account")
          return (async function (e, t, r, i) {
            if ("library" === e.identity.type) {
              let r = e.identity.libraryFileId
              return null != (0, n.AG)(r)
                ? o(e, r, await s(e.conversationId, t, i))
                : (async function (e, t, r, i) {
                    var n, u, f
                    let p = await (0, a.F)(t, r, i)
                    i.throwIfAborted()
                    let m = p.access_kind,
                      y = e.conversationId ?? p.origination_thread_id,
                      h = { "ChatGPT-Account-ID": r },
                      [_, x, b, v] = await Promise.allSettled([
                        "mounted" === m
                          ? Promise.resolve(null)
                          : l.Request.safeGet("/files/library/files/{library_file_id}/sharing-state", {
                              parameters: { path: { library_file_id: t }, query: { include_profile_photos: !1 } },
                              additionalHeaders: h,
                              expectedErrorStatuses: [403, 404],
                              signal: i,
                            }),
                        "mounted" === m
                          ? Promise.resolve(null)
                          : l.Request.safeGet("/files/library/files/{library_file_id}/versions", {
                              parameters: { path: { library_file_id: t }, query: { limit: 1 } },
                              additionalHeaders: h,
                              expectedErrorStatuses: [403, 404],
                              signal: i,
                            }),
                        "shared" === m
                          ? l.Request.safeGet("/files/library/shared/files/{library_file_id}/access", {
                              parameters: { path: { library_file_id: t } },
                              additionalHeaders: h,
                              expectedErrorStatuses: [403, 404],
                              signal: i,
                            })
                          : Promise.resolve(null),
                        s(y, r, i),
                      ])
                    i.throwIfAborted()
                    let g = c(_),
                      w = c(x)?.items[0] ?? null,
                      A = c(b),
                      j = d(g?.owner ?? null),
                      I = o(e, t, c(v))
                    return {
                      access:
                        ((n = m),
                        (u = g),
                        (f = A?.can_edit),
                        null != u &&
                        u.viewer.principal.principal_type === u.owner.principal.principal_type &&
                        u.viewer.principal.principal_id === u.owner.principal.principal_id
                          ? "owner"
                          : u?.viewer.role_id.includes("editor") || !0 === f
                            ? "editor"
                            : "owned" === n
                              ? "owner"
                              : "shared" !== n || (null == u && null == f)
                                ? null
                                : "viewer"),
                      conversation: I.conversation,
                      createdAt: p.record_creation_time ?? p.file_upload_time ?? I.createdAt,
                      createdBy: j,
                      externalAccount: p.external_account ?? I.externalAccount,
                      fileExtension: p.file_extension ?? null,
                      libraryFileMetadata: "image" === p.library_file_category ? p : void 0,
                      libraryFileId: t,
                      mimeType: p.mime_type ?? I.mimeType,
                      name: ("kind" in p ? p.name : p.file_name) || I.name,
                      parentDirectoryId: ("kind" in p ? p.parent_directory_id : p.directory_id) ?? null,
                      sizeBytes: p.file_size_bytes ?? I.sizeBytes,
                      sourceUrl: p.cloud_doc_url ?? I.sourceUrl,
                      updatedAt: w?.version_created_at ?? p.updated_at ?? p.file_upload_time ?? I.updatedAt,
                      updatedBy: (function (e, t, r) {
                        let l = e?.version_provenance
                        if (null == l) return null
                        if ("agent" === l.actor) return { kind: "chatgpt" }
                        let i = l.actor_id?.trim()
                        if (null != i && null != t) {
                          if (i === t.owner.principal.principal_id) return d(t.owner)
                          if (i === t.viewer.principal.principal_id) return d(t.viewer) ?? { kind: "you" }
                        }
                        let a = l.actor_display_name?.trim() || l.actor_email?.trim()
                        return null != a
                          ? { kind: "person", name: a }
                          : "create" === l.action && null != r
                            ? r
                            : { kind: "collaborator" }
                      })(w, g, j),
                    }
                  })(e, r, t, i)
            }
            let [u, f] = await Promise.all([
              l.Request.safeGet("/files/{file_id}", {
                parameters: { path: { file_id: e.identity.fileId }, query: { gizmo_id: e.gizmoId } },
                additionalHeaders: { "ChatGPT-Account-ID": t },
                signal: i,
              }).catch((t) => {
                if ((i.throwIfAborted(), null == e.sourceUrl && null == e.externalAccount)) throw t
                return null
              }),
              s(e.conversationId, t, i),
            ])
            i.throwIfAborted()
            let p = o(e, null, f)
            if (null == u) return p
            let m = null != r && u.owner_id === r,
              y = m ? { kind: "you" } : null
            return {
              ...p,
              access: m ? "owner" : "viewer",
              createdAt: u.creation_time,
              createdBy: y,
              fileExtension: u.file_extension,
              mimeType: u.mime_type ?? p.mimeType,
              name: u.name || p.name,
              sizeBytes: u.size ?? p.sizeBytes,
              updatedAt: u.ready_time ?? u.creation_time,
              updatedBy: y,
            }
          })(t, e, r, i)
        },
        queryKey: ["chatgpt-file-preview-file-info", e, r, t],
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 3e4,
      }
    }
  },
  LhrG(e, t, r) {
    var l = r("cIap"),
      i = r("kjzf"),
      a = r("Kwur"),
      n = r("eShZ"),
      o = r("jgEm"),
      s = r("MExO")
    async function d(e, t, r) {
      let i,
        d = (0, s.CN)(e)
      if (null != d) {
        r.throwIfAborted()
        let i = await a.Request.safePost("/files/library/mounted/{provider_key}/file_metadata", {
          parameters: { path: { provider_key: d.provider } },
          requestBody: { file_id: e },
          additionalHeaders: { "ChatGPT-Account-ID": t },
          expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429, 502, 503, 504],
          signal: r,
        })
        r.throwIfAborted()
        let n = (0, s.CN)(i.file_id)
        if (
          i.file_id !== e &&
          ((0, l.YO)(e)?.encodedAccountKey != null || n?.provider !== d.provider || n.nativeFileId !== d.nativeFileId)
        )
          throw Error("Provider file metadata does not match the requested file")
        return {
          id: i.file_id,
          kind: "file",
          name: i.name,
          parent_directory_id: null,
          access_kind: "mounted",
          mime_type: i.mime_type,
          file_size_bytes: i.file_size_bytes,
        }
      }
      let c = {
        parameters: { path: { library_file_id: e } },
        additionalHeaders: { "ChatGPT-Account-ID": t },
        expectedErrorStatuses: [403, 404],
        signal: r,
      }
      if ((r.throwIfAborted(), /^libfile_fde[123]_/.test(e))) {
        let t = await a.Request.safeGet("/files/library/files/{library_file_id}/node", c)
        return (r.throwIfAborted(), (0, o.U9)(t, e))
      }
      try {
        let e = await a.Request.safeGet("/files/library/files/{library_file_id}", c)
        return (r.throwIfAborted(), e)
      } catch (e) {
        if (!n.FetchError.hasStatus(e, 403, 404)) throw e
      }
      r.throwIfAborted()
      try {
        if (
          ((i = await a.Request.safeGet("/files/library/files/{library_file_id}/node", c)),
          r.throwIfAborted(),
          "owned" === i.access_kind && "image" === i.library_file_category && null == i.library_artifact_type)
        ) {
          let e = await a.Request.safeGet("/files/library/files/{library_file_id}/versions", {
            ...c,
            parameters: { ...c.parameters, query: { limit: 1 } },
          })
          return (
            r.throwIfAborted(),
            { ...i, library_artifact_type: e.items[0]?.library_artifact_type ?? i.library_artifact_type }
          )
        }
        return (0, o.U9)(i, e)
      } catch (s) {
        if (!n.FetchError.hasStatus(s, 403, 404)) throw s
        let t = null,
          l = new Set()
        do {
          r.throwIfAborted()
          let i = await a.Request.safePost("/files/library", {
            requestBody: { cursor: t, limit: 100, include_hidden_files: !0, include_saved_entities: !0 },
            additionalHeaders: c.additionalHeaders,
            expectedErrorStatuses: [403, 404],
            signal: r,
          })
          r.throwIfAborted()
          let n = i.items.find((t) => t.id === e)
          if (null != n) return n
          if (null == (t = i.cursor ?? null) || l.has(t)) break
          l.add(t)
        } while (null != t)
        if (null != i) return (0, o.U9)(i, e)
        throw s
      }
    }
    r.d(
      t,
      {},
      {
        F: d,
        h: function (e, t, r) {
          return {
            queryKey: ["library-api", e, t, "file", r],
            queryFn: null != r && null != e ? ({ signal: t }) => d(r, e, t) : i.hT,
            gcTime: 0,
            staleTime: 0,
            retry: !1,
            refetchOnWindowFocus: !1,
          }
        },
      },
    )
  },
  xicY(e, t, r) {
    var l = r("cIap"),
      i = r("fo2r"),
      a = r("Zpwo"),
      n = r("OWtl"),
      o = r("OMIV"),
      s = r("ncAw")
    let d = (0, i.un)(n.u, ({ get: e }) => {
      let t = new Set()
      return (
        e(o.JW, "283315982") && e(o.JW, "1760150231") && t.add("google_drive"),
        e(o.JW, "2148883851") && t.add("box"),
        e(o.JW, "1793241212") && t.add("dropbox"),
        e(o.JW, "2620175081") && t.add("sharepoint"),
        t
      )
    })
    r.d(
      t,
      {},
      {
        Ai: d,
        Jk: function (e, t, r) {
          let i = (function (e, t) {
            let r = new Map()
            for (let i of t) {
              if (i.connector_id !== (0, s.zk)(e) || "ACTIVE" !== i.auth_status) continue
              let t = (0, l.uL)(i.owner_profile?.id),
                a = r.get(t)
              ;(null == a ||
                Date.parse(i.auth_status_updated_at ?? i.created_at) >
                  Date.parse(a.auth_status_updated_at ?? a.created_at)) &&
                r.set(t, i)
            }
            return (r.size > 1 && r.delete(void 0), [...r.values()])
          })(e, t)
          if (!r || "onedrive" === e) {
            let t = i[0]
            return null == t ? [] : [{ id: e, provider: e, link: t }]
          }
          return i
            .filter((e) => null == e.unavailable_reason)
            .toSorted((e, t) => {
              let r = e.owner_profile?.id ?? "",
                l = t.owner_profile?.id ?? ""
              return r === l ? 0 : r < l ? -1 : 1
            })
            .map((t, r) => {
              let i = (0, l.uL)(t.owner_profile?.id)
              return {
                id: null == i ? e : `${e}:${i}`,
                provider: e,
                accountKey: i,
                accountLabel:
                  null == i
                    ? void 0
                    : ((0, a.Dr)(t, t.connector_name ?? "", void 0) ??
                      (t.owner_profile?.nickname?.trim() || (0, a.nA)(t))),
                accountNumber: null == i ? void 0 : r + 1,
                link: t,
              }
            })
        },
        t6: function (e, t) {
          let r = null == t ? e : e.filter(({ id: e }) => t.has(e)),
            l = {}
          if (null != t) {
            for (let t of e) null != t.accountKey && null == l[t.provider] && (l[t.provider] = [])
            for (let e of r) null != e.accountKey && l[e.provider]?.push(e.accountKey)
          }
          return { providers: [...new Set(r.map(({ provider: e }) => e))], externalAccountKeys: null == t ? void 0 : l }
        },
      },
    )
  },
  hrTz(e, t, r) {
    var l = r("alUj"),
      i = r("niyd"),
      a = r("V6y6"),
      n = r("Qj3r"),
      o = r("LPKZ"),
      s = r.n(o),
      d = r("fo2r"),
      c = r("AApV"),
      u = r("Uokk"),
      f = r("To5n"),
      p = r("SPnB"),
      m = r("Kwur"),
      y = r("MrQ5"),
      h = r("O8Pw"),
      _ = r("OMIV"),
      x = r("v2mk"),
      b = r("rvFo"),
      v = r("UxLW"),
      g = r("xicY"),
      w = r("P6OM"),
      A = r("vvmK"),
      j = r("Hd2W")
    let I = () => void 0
    function F(e) {
      let t,
        r,
        o,
        F,
        G,
        U,
        T,
        q,
        C,
        D,
        E,
        z,
        B,
        K,
        O = (0, i.c)(49),
        {
          externalAccount: R,
          libraryFileId: H,
          knownParentDirectories: W,
          parentDirectoryId: $,
          onNavigate: L,
          variant: V,
        } = e,
        J = (0, h.Tq)(),
        Q = (0, d.Ul)(p.chatGptAuthenticatedAccountId$),
        Z = (0, d.Ul)(p.chatGptAuthenticatedUserId$),
        Y = (0, a.jE)(),
        X = (0, v.AG)(H),
        ee = null != X,
        et = (0, d._U)(_.JW, "183402703"),
        er = (0, d.Ul)(g.Ai),
        el = (0, x.E)(X, "box", "dropbox", "sharepoint") && er.has(X) ? X : void 0,
        ei = (0, w.l)(H, $, R),
        ea = ee ? ei.cacheDirectoryId : $,
        en = (0, w.c)(Q, Z, ea),
        eo = null == ea ? null : Y.defaultQueryOptions({ queryKey: en }).queryHash
      O[0] !== Y ? ((t = Y.getQueryCache()), (O[0] = Y), (O[1] = t)) : (t = O[1])
      let es = t
      O[2] !== es || O[3] !== eo
        ? ((r = (e) =>
            null == eo
              ? s()
              : es.subscribe((t) => {
                  let { query: r } = t
                  r.queryHash === eo && e()
                })),
          (O[2] = es),
          (O[3] = eo),
          (O[4] = r))
        : (r = O[4])
      let ed = r
      O[5] !== es || O[6] !== eo
        ? ((o = () => (null == eo ? void 0 : es.get(eo)?.state)), (O[5] = es), (O[6] = eo), (O[7] = o))
        : (o = O[7])
      let ec = o,
        eu = (0, c.useSyncExternalStore)(ed, ec, I),
        ef = null != Q && !ee && null == W
      ;(O[8] !== Q || O[9] !== H || O[10] !== $
        ? ((F = async (e) => {
            let { signal: t } = e,
              r = $
            if (void 0 === r && null != Q) {
              let e = await (0, A.FW)(H, Q, t)
              r = "parent_directory_id" in e ? e.parent_directory_id : (e.directory_id ?? null)
            }
            return null == r || null == Q
              ? []
              : (
                  await m.Request.safeGet("/files/library/directories/path", {
                    additionalHeaders: { "ChatGPT-Account-ID": Q },
                    parameters: { query: { directory_id: r } },
                    signal: t,
                  })
                ).items.filter(N)
          }),
          (G = ["library-file-breadcrumb", Q, H, $]),
          (O[8] = Q),
          (O[9] = H),
          (O[10] = $),
          (O[11] = F),
          (O[12] = G))
        : ((F = O[11]), (G = O[12])),
        O[13] !== ef || O[14] !== F || O[15] !== G
          ? ((U = { enabled: ef, queryFn: F, queryKey: G, retry: !1, staleTime: b.D.ONE_MINUTE }),
            (O[13] = ef),
            (O[14] = F),
            (O[15] = G),
            (O[16] = U))
          : (U = O[16]))
      let { data: ep } = (0, n.I)(U)
      O[17] !== eu?.data?.items || O[18] !== eu?.data?.items.filter
        ? ((T = eu?.data?.items.filter(M)), (O[17] = eu?.data?.items), (O[18] = eu?.data?.items.filter), (O[19] = T))
        : (T = O[19])
      let em = T,
        ey =
          eu?.data != null &&
          (eu.dataUpdatedAt !== W?.browseRevision?.updatedAt || eu.dataUpdateCount !== W?.browseRevision?.updateCount),
        eh = null == W || ey ? (em ?? W?.directories) : W.directories,
        e_ = Q ?? "",
        ex = null != Q && null != el && et && null == eh
      ;(O[20] !== e_ || O[21] !== ex || O[22] !== Z
        ? ((q = (0, j.O)({ accountId: e_, userId: Z, enabled: ex, links: void 0 })),
          (O[20] = e_),
          (O[21] = ex),
          (O[22] = Z),
          (O[23] = q))
        : (q = O[23]),
        O[24] !== el || O[25] !== eh
          ? ((C = (e) => {
              if (null != eh) return
              let t = null == el ? void 0 : e.link_browsing?.[el]
              if (!(null == t || Object.values(t).some(S))) return Object.values(t).filter(P).length
            }),
            (O[24] = el),
            (O[25] = eh),
            (O[26] = C))
          : (C = O[26]),
        O[27] !== q || O[28] !== C ? ((D = { ...q, select: C }), (O[27] = q), (O[28] = C), (O[29] = D)) : (D = O[29]))
      let { data: eb, error: ev } = (0, n.I)(D),
        eg = et && null == ev ? eb : void 0,
        ew = null == W ? ep : eh
      if (ee) {
        let [e, t] = ei.directories
        ;((ew = eh ?? ei.directories),
          null == eh || null == e || eh.some((t) => t.id === e.id) || (ew = [e, ...eh]),
          null != e &&
            (ew = (ew ?? ei.directories).flatMap((r) => {
              var l
              let i
              return r !== t &&
                ((l = r.id), (i = l?.split(":")), i?.length !== 4 || "account" !== i[1] || "root" !== i[3])
                ? [r]
                : 1 === eg
                  ? []
                  : r.name !== e.name
                    ? [r]
                    : null != eg && eg > 1 && null != t && t.id === r.id
                      ? [t]
                      : []
            })))
      }
      O[30] !== J
        ? ((E = J
            ? (0, l.jsx)(u.A, { id: "viewerHeader.libraryBreadcrumb.space", defaultMessage: "Space" })
            : (0, l.jsx)(u.A, { id: "viewerHeader.libraryBreadcrumb", defaultMessage: "Library" })),
          (O[30] = J),
          (O[31] = E))
        : (E = O[31])
      let eA = E,
        ej = J ? "/space" : "/library"
      if ("text" === (void 0 === V ? "links" : V)) {
        let e, t, r
        return (
          O[32] !== ew ? ((e = ew?.map(k)), (O[32] = ew), (O[33] = e)) : (e = O[33]),
          O[34] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)("span", { "aria-hidden": !0, children: " /" })), (O[34] = t))
            : (t = O[34]),
          O[35] !== eA || O[36] !== e
            ? ((r = (0, l.jsxs)(l.Fragment, { children: [eA, e, t] })), (O[35] = eA), (O[36] = e), (O[37] = r))
            : (r = O[37]),
          r
        )
      }
      return (
        O[38] !== ej || O[39] !== eA || O[40] !== L
          ? ((z = (0, l.jsx)(y.ms.ItemSlot, {
              asChild: !0,
              children: (0, l.jsx)(f.N_, {
                className:
                  "inline-block max-w-full cursor-interaction align-bottom underline-offset-2 hover:text-default hover:underline",
                to: ej,
                onClick: L,
                children: eA,
              }),
            })),
            (O[38] = ej),
            (O[39] = eA),
            (O[40] = L),
            (O[41] = z))
          : (z = O[41]),
        O[42] !== ej || O[43] !== L || O[44] !== ew
          ? ((B = ew?.map((e, t) =>
              (0, l.jsxs)(
                "span",
                {
                  children: [
                    (0, l.jsx)("span", { "aria-hidden": !0, children: " / " }),
                    null == e.id
                      ? e.name
                      : (0, l.jsx)(y.ms.ItemSlot, {
                          asChild: !0,
                          children: (0, l.jsx)(f.N_, {
                            className:
                              "inline-block max-w-full cursor-interaction align-bottom underline-offset-2 hover:text-default hover:underline",
                            to: `${ej}/d/${encodeURIComponent(e.id)}`,
                            onClick: L,
                            children: e.name,
                          }),
                        }),
                  ],
                },
                e.id ?? `${t}:${e.name}`,
              ),
            )),
            (O[42] = ej),
            (O[43] = L),
            (O[44] = ew),
            (O[45] = B))
          : (B = O[45]),
        O[46] !== z || O[47] !== B
          ? ((K = (0, l.jsxs)(l.Fragment, { children: [z, B] })), (O[46] = z), (O[47] = B), (O[48] = K))
          : (K = O[48]),
        K
      )
    }
    function k(e, t) {
      return (0, l.jsxs)(
        "span",
        { children: [(0, l.jsx)("span", { "aria-hidden": !0, children: " / " }), e.name] },
        e.id ?? `${t}:${e.name}`,
      )
    }
    function P(e) {
      let { state: t } = e
      return "available" === t
    }
    function S(e) {
      let { state: t } = e
      return "unknown" === t
    }
    function M(e) {
      return !e.is_root
    }
    function N(e) {
      return !e.is_root
    }
    r.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            r,
            a,
            n = (0, i.c)(5)
          ;(n[0] !== e
            ? (({ showLinksOnDesktop: r, ...t } = e), (n[0] = e), (n[1] = t), (n[2] = r))
            : ((t = n[1]), (r = n[2])),
            n[3] !== t ? ((a = (0, l.jsx)(F, { ...t })), (n[3] = t), (n[4] = a)) : (a = n[4]))
          let o = a
          return "text" === t.variant || r ? o : null
        },
      },
    )
  },
  P6OM(e, t, r) {
    var l = r("cIap"),
      i = r("UxLW")
    r.d(
      t,
      {},
      {
        c: function (e, t, r) {
          return ["library-api", e, t, "path", r]
        },
        l: function (e, t, r) {
          let a = (0, i.AG)(e),
            n = (0, i.IN)(a)
          if (!(0, i.yn)(a) || null == n) return { directories: [] }
          let o = "google_drive" === a ? "gdrive" : a,
            s = `external-${o}:root`,
            d = (0, l.YO)(e),
            c = "onedrive" === a ? (0, l.Ei)(e, "file") : null,
            u = c?.externalAccountKey ?? (0, l._F)(e),
            f =
              "onedrive" !== a && d?.encodedAccountKey != null
                ? `external-${o}:account:${d.encodedAccountKey}:root`
                : void 0,
            p = null == c ? void 0 : `external-onedrive:folder:${e.split(":").slice(2, 6).join(":")}`,
            m = [{ id: s, name: n }],
            y = r?.nickname?.trim() || r?.email?.trim()
          y && (null == u || u === r?.key) && m.push({ id: f, name: y })
          let h = (0, i.n0)(t),
            _ = "onedrive" === a && null != t ? (0, l.Ei)(t, "folder") : null,
            x = _?.externalAccountKey ?? (0, l._F)(t),
            b = u ?? r?.key
          return {
            directories: m,
            cacheDirectoryId:
              null != t &&
              t !== s &&
              h?.provider === a &&
              "collection" !== h.kind &&
              (null == b || b === x) &&
              (null == c || (c.driveId === _?.driveId && c.driveType === _.driveType))
                ? t
                : (p ?? f),
          }
        },
      },
    )
  },
  ncAw(e, t, r) {
    var l = r("UxLW")
    let i = {
      box: "asdk_app_695bfc98071c8191bac7bc479aa27de7",
      dropbox: "asdk_app_69b31dc2110c8191b8b47dc98fe5a052",
      imanage: "asdk_app_6a7c5d8a6c508191893a34347001ed1c",
      google_drive: "connector_5f3c8c41a1e54ad7a76272c89e2554fa",
      sharepoint: "connector_1e4f6a44acf14e3ca1d96672f8c945bc",
      onedrive: "connector_1e4f6a44acf14e3ca1d96672f8c945bc",
    }
    function a(e) {
      return i[e]
    }
    function n(e, t, r = !1) {
      return e?.some((e) => e.connector_id === a(t) && (!r || "ACTIVE" === e.auth_status)) ?? !1
    }
    r.d(
      t,
      {},
      {
        MS: function (e, t) {
          let r = (0, l.AG)(e.id)
          return "unknown" !== r && t.includes(r ?? "native")
        },
        kS: n,
        rM: function ({
          connectorLinks: e,
          googleDriveEnabled: t,
          requireActiveGoogleDrive: r = !1,
          boxEnabled: l,
          dropboxEnabled: i,
          sharePointEnabled: a,
          oneDriveEnabled: o,
          imanageEnabled: s = !1,
        }) {
          let d = ["native"]
          if (!e?.length) return d
          for (let [c, u] of [
            ["google_drive", t],
            ["box", l],
            ["dropbox", i],
            ["sharepoint", a],
            ["onedrive", o],
            ["imanage", s],
          ]) {
            let t = "google_drive" !== c || r
            u && n(e, c, t) && d.push(c)
          }
          return d
        },
        zk: a,
      },
    )
  },
  Hd2W(e, t, r) {
    var l = r("zoXj"),
      i = r("Kwur"),
      a = r("UxLW")
    r.d(
      t,
      {},
      {
        O: function ({ accountId: e, userId: t, enabled: r, links: a, selection: n }) {
          return (0, l.j)({
            queryKey: [
              "library-api",
              e,
              t,
              "mounted-capabilities",
              n,
              null == n
                ? void 0
                : a?.map((e) => [
                    e.connector_id,
                    e.id,
                    e.auth_status,
                    e.auth_status_updated_at ?? e.created_at,
                    e.owner_profile?.id,
                    e.scopes.toSorted(),
                    e.auth_strategy_id,
                    e.callable_actions,
                    e.unavailable_reason,
                  ]),
            ],
            enabled: r && !!t && (null == n || null != a),
            staleTime: 3e4,
            refetchOnMount: !1,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: "always",
            queryFn: ({ signal: t }) =>
              i.Request.safeGet("/files/library/mounted/capabilities", {
                additionalHeaders: { "ChatGPT-Account-ID": e },
                parameters: { query: { provider: n?.provider, link_id: n?.linkId } },
                signal: t,
              }),
          })
        },
        j: function ({ provider: e, actionAccessEnabled: t, query: r }) {
          if ((0, a.OM)(e) || !t) return !0
          let l = "onedrive" === e ? "sharepoint" : e
          return r?.error == null && r?.data?.providers[l]?.capabilities.library_browsing.state === "available"
        },
      },
    )
  },
  ARVD(e, t, r) {
    r.d(
      t,
      {},
      {
        z: function (e, t) {
          if (!Number.isFinite(e) || e <= 0)
            return t.formatNumber(0, { style: "unit", unit: "byte", unitDisplay: "long" })
          if (e < 1024) return t.formatNumber(e, { style: "unit", unit: "byte", unitDisplay: "long" })
          let r = ["kilobyte", "megabyte", "gigabyte", "terabyte"],
            l = e / 1024,
            i = 0
          for (; l >= 1024 && i < r.length - 1;) ((l /= 1024), (i += 1))
          return t.formatNumber(l, { maximumFractionDigits: 1, style: "unit", unit: r[i], unitDisplay: "short" })
        },
      },
    )
  },
}
//# sourceMappingURL=270393.fe9c827fb0.js.map
