export const __rspack_esm_ids = [502203]
export const __webpack_modules__ = {
  hsJK(e, t, n) {
    var i = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, i.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 192,
          height: 192,
          fill: "none",
          viewBox: "0 0 192 192",
          ...e,
          children: [
            (0, i.jsx)("path", {
              fill: "url(#gmail-2026-a)",
              d: "M146 44h38v110c0 6.627-5.373 12-12 12h-20a6 6 0 0 1-6-6z",
            }),
            (0, i.jsx)("path", { fill: "#fc413d", d: "M46 44H8v110c0 6.627 5.373 12 12 12h20a6 6 0 0 0 6-6z" }),
            (0, i.jsx)("path", {
              fill: "url(#gmail-2026-b)",
              d: "M39.226 30.456c-8.033-6.752-20.018-5.714-26.77 2.319-6.752 8.032-5.714 20.017 2.319 26.77l76.078 63.949a8 8 0 0 0 10.295 0l76.078-63.95c8.032-6.752 9.07-18.737 2.318-26.77-6.752-8.032-18.737-9.07-26.769-2.318L96 78.18z",
            }),
            (0, i.jsxs)("defs", {
              children: [
                (0, i.jsxs)("linearGradient", {
                  id: "gmail-2026-a",
                  x1: 165,
                  x2: 165,
                  y1: 44,
                  y2: 166,
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, i.jsx)("stop", { stopColor: "#60d673" }),
                    (0, i.jsx)("stop", { offset: 0.17, stopColor: "#42c868" }),
                    (0, i.jsx)("stop", { offset: 0.39, stopColor: "#0ebc5f" }),
                    (0, i.jsx)("stop", { offset: 0.62, stopColor: "#00a9bb" }),
                    (0, i.jsx)("stop", { offset: 0.86, stopColor: "#3c90ff" }),
                    (0, i.jsx)("stop", { offset: 1, stopColor: "#3186ff" }),
                  ],
                }),
                (0, i.jsxs)("linearGradient", {
                  id: "gmail-2026-b",
                  x1: 8,
                  x2: 184,
                  y1: 46.13,
                  y2: 46.13,
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, i.jsx)("stop", { offset: 0.08, stopColor: "#ff63a0" }),
                    (0, i.jsx)("stop", { offset: 0.3, stopColor: "#fc413d" }),
                    (0, i.jsx)("stop", { offset: 0.5, stopColor: "#fc413d" }),
                    (0, i.jsx)("stop", { offset: 0.65, stopColor: "#fc413d" }),
                    (0, i.jsx)("stop", { offset: 0.72, stopColor: "#fc5c30" }),
                    (0, i.jsx)("stop", { offset: 0.86, stopColor: "#feb10c" }),
                    (0, i.jsx)("stop", { offset: 0.91, stopColor: "#fec700" }),
                    (0, i.jsx)("stop", { offset: 0.96, stopColor: "#ffdb0f" }),
                  ],
                }),
              ],
            }),
          ],
        })))
  },
  etOo(e, t, n) {
    var i = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, i.jsxs)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, i.jsx)("path", { d: "M3.25 3.25H11.25V11.25H3.25V3.25Z", fill: "#F35325" }),
            (0, i.jsx)("path", { d: "M12.75 3.25H20.75V11.25H12.75V3.25Z", fill: "#81BC06" }),
            (0, i.jsx)("path", { d: "M3.25 12.75H11.25V20.75H3.25V12.75Z", fill: "#05A6F0" }),
            (0, i.jsx)("path", { d: "M12.75 12.75H20.75V20.75H12.75V12.75Z", fill: "#FFBA08" }),
          ],
        })))
  },
  AtEl(e, t, n) {
    var i = n("Jaao")
    let l = "inProgressSendId",
      a = "senderLinkId",
      s = "emailAction",
      r = /<([^<>]+)>/
    function o(e) {
      let t = [],
        n = new Set()
      for (let l of m(e)) {
        let e = l.toLowerCase()
        !(0, i.SW)(l) || n.has(e) || (n.add(e), t.push(l))
      }
      return t
    }
    function d(e) {
      return m(e).some((e) => !(0, i.SW)(e))
    }
    function c(e) {
      return "sending_in_progress" === e.kind || "polling_final" === e.kind
    }
    function u(e) {
      if (null == e || "object" != typeof e) return
      let { type: t, referenceMessageId: n, provider: i } = e
      if ("reply" !== t || "string" != typeof n || "string" != typeof i) return
      let l = n.trim(),
        a = i.trim()
      if (0 !== l.length && ("gmail" === a || "outlook" === a)) return { type: t, referenceMessageId: l, provider: a }
    }
    function m(e) {
      let t = []
      for (let n of e.split(/[;,\n]+/)) {
        let e = n.trim()
        0 !== e.length && t.push(e.match(r)?.[1]?.trim() ?? e)
      }
      return t
    }
    n.d(
      t,
      {},
      {
        E3: function (e) {
          return e?.isSent === !0
        },
        Em: c,
        GF: function (e) {
          return e.flatMap(({ link: e, needsReconnect: t, provider: n }) => {
            if (null == e) return []
            let i = e.ownerEmail?.trim() || void 0,
              l = i || e.ownerName?.trim() || e.name.trim() || void 0
            return null == l ? [] : [{ id: e.id, label: l, needsReconnect: t, ownerEmail: i, provider: n }]
          })
        },
        HM: s,
        Hi: o,
        Rc: d,
        Uj: function (e) {
          return u(e?.[s])
        },
        aZ: function ({
          sendId: e,
          selectedSenderAccount: t,
          recipient: n,
          cc: i,
          bcc: l,
          subject: a,
          body: s,
          sourceId: r,
          sourceType: c,
          emailAction: u,
        }) {
          let m = o(n),
            f = o(i),
            p = o(l)
          return null != u && u.provider !== t.provider
            ? {
                status: "error",
                error: "provider_mismatch",
                errorMessage: `Selected ${t.provider} sender cannot reply to a ${u.provider} message.`,
              }
            : !(function ({ to: e, cc: t, bcc: n }) {
                  return d(e) || d(t) || d(n)
                })({ to: n, cc: i, bcc: l })
              ? !(function ({ to: e, cc: t, bcc: n }) {
                  return e.length > 0 || t.length > 0 || n.length > 0
                })({ to: m, cc: f, bcc: p })
                ? { status: "error", error: "missing_recipients" }
                : {
                    status: "success",
                    request: {
                      send_id: e,
                      link_id: t.id,
                      to: m,
                      cc: f,
                      bcc: p,
                      subject: a,
                      body: s,
                      ...(null == r ? {} : { source_id: r }),
                      ...(null == c ? {} : { source_type: c }),
                      ...(null == u ? {} : { email_action: u.type, reference_message_id: u.referenceMessageId }),
                    },
                  }
              : { status: "error", error: "invalid_recipients" }
        },
        eE: function (e) {
          return c(e) || "success_sent" === e.kind
        },
        fZ: function (e) {
          let t = e?.[l]
          return "string" == typeof t && t.length > 0 ? t : null
        },
        ry: a,
        te: l,
        w: function (e) {
          let t = e?.[a]
          return "string" == typeof t ? t : void 0
        },
        xi: u,
      },
    )
  },
  kmbx(e, t, n) {
    n.d(
      t,
      {},
      {
        K: function ({ currentMessageId: e, isLastNodeInMessage: t, mapping: n, messageId: i, writingBlockIndex: l }) {
          if (null == n || null == e) return "conversation_unavailable"
          if (null == i) return "missing_message_id"
          if (0 !== l) return "not_primary_writing_block"
          if (!t) return "not_last_node_in_message"
          let a = n[i]
          if (a?.message == null) return "message_not_found"
          if (a.message.author?.role !== "assistant") return "invalid_source_message"
          let s = e,
            r = new Set()
          for (; null != s && !r.has(s);) {
            if (s === i) return null
            r.add(s)
            let e = n[s],
              t = e?.message?.metadata?.writing_blocks
            if (e?.message?.author?.role === "user" || (null != t && Object.keys(t).length > 0)) break
            s = e?.parent ?? null
          }
          return "superseded_by_later_turn"
        },
        o: function (e) {
          let t = e?.suggested_followups
          if (!Array.isArray(t)) return []
          let n = []
          for (let [e, i] of t.entries()) {
            if (null == i || "object" != typeof i) continue
            let t = "prompt" in i && "string" == typeof i.prompt ? i.prompt.trim() : ""
            if (!t) continue
            let l = "title" in i && "string" == typeof i.title ? i.title.trim() : ""
            if ((n.push({ prompt: t, sourceIndex: e, title: l || t }), 3 === n.length)) break
          }
          return n
        },
      },
    )
  },
  wxDG(e, t, n) {
    n.d(t, { t: () => u })
    var i = n("Kwur"),
      l = n("heoH"),
      a = n("LhrG"),
      s = n("UxLW")
    function r(
      {
        createdAt: e = null,
        externalAccount: t = null,
        mimeType: n = null,
        name: i,
        parentDirectoryId: l = null,
        sizeBytes: a = null,
        sourceUrl: s,
        updatedAt: o = null,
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
        mimeType: n,
        name: i,
        parentDirectoryId: l,
        sizeBytes: a,
        sourceUrl: s,
        updatedAt: o,
        updatedBy: null,
      }
    }
    async function o(e, t, n) {
      if (null == e) return null
      try {
        let i = await (0, l.fetchFullConversationForDisplay)(e, {
          additionalHeaders: { "ChatGPT-Account-ID": t },
          expectedErrorStatuses: [403, 404],
          signal: n,
        })
        return (n.throwIfAborted(), { id: e, title: i.title ?? null })
      } catch {
        return (n.throwIfAborted(), null)
      }
    }
    function d(e) {
      let t = e?.display_name?.trim() || e?.email?.trim()
      return null == t ? null : { kind: "person", name: t }
    }
    function c(e) {
      return "fulfilled" === e.status ? e.value : null
    }
    function u({ accountId: e, source: t, userId: n }) {
      return {
        enabled: null != e,
        queryFn: ({ signal: l }) => {
          if (null == e) throw Error("Cannot fetch file info without an account")
          return (async function (e, t, n, l) {
            if ("library" === e.identity.type) {
              let n = e.identity.libraryFileId
              return null != (0, s.AG)(n)
                ? r(e, n, await o(e.conversationId, t, l))
                : (async function (e, t, n, l) {
                    var s, u, m
                    let f = await (0, a.F)(t, n, l)
                    l.throwIfAborted()
                    let p = f.access_kind,
                      g = e.conversationId ?? f.origination_thread_id,
                      h = { "ChatGPT-Account-ID": n },
                      [y, _, b, x] = await Promise.allSettled([
                        "mounted" === p
                          ? Promise.resolve(null)
                          : i.Request.safeGet("/files/library/files/{library_file_id}/sharing-state", {
                              parameters: { path: { library_file_id: t }, query: { include_profile_photos: !1 } },
                              additionalHeaders: h,
                              expectedErrorStatuses: [403, 404],
                              signal: l,
                            }),
                        "mounted" === p
                          ? Promise.resolve(null)
                          : i.Request.safeGet("/files/library/files/{library_file_id}/versions", {
                              parameters: { path: { library_file_id: t }, query: { limit: 1 } },
                              additionalHeaders: h,
                              expectedErrorStatuses: [403, 404],
                              signal: l,
                            }),
                        "shared" === p
                          ? i.Request.safeGet("/files/library/shared/files/{library_file_id}/access", {
                              parameters: { path: { library_file_id: t } },
                              additionalHeaders: h,
                              expectedErrorStatuses: [403, 404],
                              signal: l,
                            })
                          : Promise.resolve(null),
                        o(g, n, l),
                      ])
                    l.throwIfAborted()
                    let v = c(y),
                      w = c(_)?.items[0] ?? null,
                      S = c(b),
                      k = d(v?.owner ?? null),
                      I = r(e, t, c(x))
                    return {
                      access:
                        ((s = p),
                        (u = v),
                        (m = S?.can_edit),
                        null != u &&
                        u.viewer.principal.principal_type === u.owner.principal.principal_type &&
                        u.viewer.principal.principal_id === u.owner.principal.principal_id
                          ? "owner"
                          : u?.viewer.role_id.includes("editor") || !0 === m
                            ? "editor"
                            : "owned" === s
                              ? "owner"
                              : "shared" !== s || (null == u && null == m)
                                ? null
                                : "viewer"),
                      conversation: I.conversation,
                      createdAt: f.record_creation_time ?? f.file_upload_time ?? I.createdAt,
                      createdBy: k,
                      externalAccount: f.external_account ?? I.externalAccount,
                      fileExtension: f.file_extension ?? null,
                      libraryFileMetadata: "image" === f.library_file_category ? f : void 0,
                      libraryFileId: t,
                      mimeType: f.mime_type ?? I.mimeType,
                      name: ("kind" in f ? f.name : f.file_name) || I.name,
                      parentDirectoryId: ("kind" in f ? f.parent_directory_id : f.directory_id) ?? null,
                      sizeBytes: f.file_size_bytes ?? I.sizeBytes,
                      sourceUrl: f.cloud_doc_url ?? I.sourceUrl,
                      updatedAt: w?.version_created_at ?? f.updated_at ?? f.file_upload_time ?? I.updatedAt,
                      updatedBy: (function (e, t, n) {
                        let i = e?.version_provenance
                        if (null == i) return null
                        if ("agent" === i.actor) return { kind: "chatgpt" }
                        let l = i.actor_id?.trim()
                        if (null != l && null != t) {
                          if (l === t.owner.principal.principal_id) return d(t.owner)
                          if (l === t.viewer.principal.principal_id) return d(t.viewer) ?? { kind: "you" }
                        }
                        let a = i.actor_display_name?.trim() || i.actor_email?.trim()
                        return null != a
                          ? { kind: "person", name: a }
                          : "create" === i.action && null != n
                            ? n
                            : { kind: "collaborator" }
                      })(w, v, k),
                    }
                  })(e, n, t, l)
            }
            let [u, m] = await Promise.all([
              i.Request.safeGet("/files/{file_id}", {
                parameters: { path: { file_id: e.identity.fileId }, query: { gizmo_id: e.gizmoId } },
                additionalHeaders: { "ChatGPT-Account-ID": t },
                signal: l,
              }).catch((t) => {
                if ((l.throwIfAborted(), null == e.sourceUrl && null == e.externalAccount)) throw t
                return null
              }),
              o(e.conversationId, t, l),
            ])
            l.throwIfAborted()
            let f = r(e, null, m)
            if (null == u) return f
            let p = null != n && u.owner_id === n,
              g = p ? { kind: "you" } : null
            return {
              ...f,
              access: p ? "owner" : "viewer",
              createdAt: u.creation_time,
              createdBy: g,
              fileExtension: u.file_extension,
              mimeType: u.mime_type ?? f.mimeType,
              name: u.name || f.name,
              sizeBytes: u.size ?? f.sizeBytes,
              updatedAt: u.ready_time ?? u.creation_time,
              updatedBy: g,
            }
          })(t, e, n, l)
        },
        queryKey: ["chatgpt-file-preview-file-info", e, n, t],
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 3e4,
      }
    }
  },
  UBr4(e, t, n) {
    n.d(t, { h: () => C })
    var i = n("alUj"),
      l = n("niyd"),
      a = n("MrQ5"),
      s = n("Bbed"),
      r = n("VQXu"),
      o = n("NC1I"),
      d = n("jYUf"),
      c = n("fo2r"),
      u = n("Uokk"),
      m = n("SPnB"),
      f = n("UxN3"),
      p = n("OWtl"),
      g = n("Vc45"),
      h = n("wxDG")
    function y(e) {
      let t,
        n,
        s,
        d,
        m,
        h,
        y = (0, l.c)(12),
        { ownerId: b, source: x } = e,
        v = (0, c.gh)(p.u)
      return (
        y[0] !== x ? ((t = (0, i.jsx)(_, { source: x })), (y[0] = x), (y[1] = t)) : (t = y[1]),
        y[2] !== b || y[3] !== v
          ? ((n = () => {
              ;(0, g.hj)(v, b, "file-info")
            }),
            (y[2] = b),
            (y[3] = v),
            (y[4] = n))
          : (n = y[4]),
        y[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)(a.ms.ItemIcon, {
              children: (0, i.jsx)(f.b5, { icon: { assets: { 16: r.c, 20: o.b } } }),
            })),
            (d = (0, i.jsx)(u.A, { id: "chatgptFilePreview.fileInfo.menuItem", defaultMessage: "File info" })),
            (y[5] = s),
            (y[6] = d))
          : ((s = y[5]), (d = y[6])),
        y[7] !== n
          ? ((m = (0, i.jsxs)(a.ms.Item, { onSelect: n, children: [s, d] })), (y[7] = n), (y[8] = m))
          : (m = y[8]),
        y[9] !== t || y[10] !== m
          ? ((h = (0, i.jsxs)(i.Fragment, { children: [t, m] })), (y[9] = t), (y[10] = m), (y[11] = h))
          : (h = y[11]),
        h
      )
    }
    function _(e) {
      let t,
        n = (0, l.c)(4),
        { source: i } = e,
        a = (0, c.gh)(p.u),
        s = (0, c.Ul)(m.chatGptAuthenticatedAccountId$),
        r = (0, c.Ul)(m.chatGptAuthenticatedUserId$)
      return (
        n[0] !== s || n[1] !== i || n[2] !== r
          ? ((t = (0, h.t)({ accountId: s, source: i, userId: r })), (n[0] = s), (n[1] = i), (n[2] = r), (n[3] = t))
          : (t = n[3]),
        (0, d.f)(t, a.queryClient),
        null
      )
    }
    var b = n("u4xD"),
      x = n("JWKY"),
      v = n("E8Sp"),
      w = n("xmjg"),
      S = n("O8Pw"),
      k = n("tl2n"),
      I = n("Lowz")
    function j(e) {
      let t,
        n,
        s,
        r,
        o,
        d = (0, l.c)(16),
        { libraryFileId: m, disabled: g, onSelect: h } = e,
        y = (0, c.gh)(p.u),
        { pathname: _ } = (0, c.Ul)(v.gM),
        j = (0, S.Tq)(),
        A = (0, S.o0)()
      return !(0, c.Ul)(k.$7) ||
        "/library" === _ ||
        _?.startsWith("/library/") ||
        "/space" === _ ||
        _?.startsWith("/space/")
        ? null
        : (d[0] !== A ? ((t = A({ 16: b.Y, 20: x.V }, { 16: w.Z, 20: w.e })), (d[0] = A), (d[1] = t)) : (t = d[1]),
          d[2] !== t ? ((n = (0, i.jsx)(f.b5, { icon: { assets: t } })), (d[2] = t), (d[3] = n)) : (n = d[3]),
          d[4] !== m || d[5] !== A || d[6] !== h || d[7] !== y
            ? ((s = () => {
                ;(h?.(),
                  (0, I.v)(y, m, A(`/library/file/${encodeURIComponent(m)}`, `/space/file/${encodeURIComponent(m)}`)))
              }),
              (d[4] = m),
              (d[5] = A),
              (d[6] = h),
              (d[7] = y),
              (d[8] = s))
            : (s = d[8]),
          d[9] !== j
            ? ((r = j
                ? (0, i.jsx)(u.A, { id: "artifactViewer.openInLibrary.space", defaultMessage: "Open in Space" })
                : (0, i.jsx)(u.A, { id: "artifactViewer.openInLibrary", defaultMessage: "Open in Library" })),
              (d[9] = j),
              (d[10] = r))
            : (r = d[10]),
          d[11] !== g || d[12] !== n || d[13] !== s || d[14] !== r
            ? ((o = (0, i.jsx)(a.ms.Item, { disabled: g, leftIcon: n, onSelect: s, children: r })),
              (d[11] = g),
              (d[12] = n),
              (d[13] = s),
              (d[14] = r),
              (d[15] = o))
            : (o = d[15]),
          o)
    }
    let A = (0, s._)(async () => (await n.e(978294).then(() => n("FXCS"))).LibraryFilePreviewVersionHistory)
    function C(e) {
      let t,
        n,
        s,
        r,
        o,
        d,
        c = (0, l.c)(23),
        {
          children: u,
          favoriteAction: m,
          file: f,
          fileInfoOwnerId: p,
          fileInfoSource: h,
          libraryFileId: _,
          openInLibraryDisabled: b,
          onOpenLibrary: x,
          versionHistoryAction: v,
        } = e,
        w = _ ?? f?.libraryFileId
      c[0] !== p || c[1] !== h
        ? ((t = null == h ? void 0 : (p ?? (0, g.xd)(h))), (c[0] = p), (c[1] = h), (c[2] = t))
        : (t = c[2])
      let S = t,
        k = null != S || null != w || null != m || null != v || null != f
      return k || null != u
        ? (c[3] !== S || c[4] !== h
            ? ((n = null == S || null == h ? null : (0, i.jsx)(y, { ownerId: S, source: h })),
              (c[3] = S),
              (c[4] = h),
              (c[5] = n))
            : (n = c[5]),
          c[6] !== w || c[7] !== x || c[8] !== b
            ? ((s = null == w ? null : (0, i.jsx)(j, { disabled: b, libraryFileId: w, onSelect: x })),
              (c[6] = w),
              (c[7] = x),
              (c[8] = b),
              (c[9] = s))
            : (s = c[9]),
          c[10] !== f || c[11] !== v
            ? ((r = v ?? (null == f ? null : (0, i.jsx)(A, { file: f }))), (c[10] = f), (c[11] = v), (c[12] = r))
            : (r = c[12]),
          c[13] !== u || c[14] !== k
            ? ((o = k && null != u ? (0, i.jsx)(a.ms.Separator, { className: "last:hidden" }) : null),
              (c[13] = u),
              (c[14] = k),
              (c[15] = o))
            : (o = c[15]),
          c[16] !== u || c[17] !== m || c[18] !== n || c[19] !== s || c[20] !== r || c[21] !== o
            ? ((d = (0, i.jsxs)(i.Fragment, { children: [n, s, m, r, o, u] })),
              (c[16] = u),
              (c[17] = m),
              (c[18] = n),
              (c[19] = s),
              (c[20] = r),
              (c[21] = o),
              (c[22] = d))
            : (d = c[22]),
          d)
        : null
    }
  },
  YDoP(e, t, n) {
    var i = n("fo2r"),
      l = n("tSEg")
    let a = (0, i.z8)("LibraryFileVersionHistoryScope", { key: ({ id: e }) => e, parent: l.GD }),
      s = (0, i.vP)(a, null)
    n.d(
      t,
      {},
      {
        DO: function (e) {
          if (null != e.current_version_number)
            return {
              library_file_id: e.id,
              version_number: e.current_version_number,
              is_current: !0,
              file_id: e.file_id,
              file_name: e.file_name,
              mime_type: e.mime_type,
              file_extension: e.file_extension,
              file_size_bytes: e.file_size_bytes,
              library_file_category: e.library_file_category,
              version_created_at: e.updated_at,
              file_upload_time: e.file_upload_time,
              app_id: e.app_id,
              origination_message_id: e.origination_message_id,
              origination_thread_id: e.origination_thread_id,
              library_artifact_type: e.library_artifact_type,
              gizmo_id: e.gizmo_id,
              is_project: e.is_project,
            }
        },
        _$: s,
        sC: a,
      },
    )
  },
  D1oM(e, t, n) {
    var i = n("alUj"),
      l = n("niyd"),
      a = n("on57"),
      s = n("nucZ"),
      r = n("AApV"),
      o = n("bVeK"),
      d = n("T1PX"),
      c = n("nsuH")
    function u(e) {
      let { label: t } = e
      return t
    }
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n,
            m,
            f,
            p,
            g,
            h,
            y,
            _,
            b,
            x,
            v = (0, l.c)(40),
            { disabled: w, layout: S, onSelect: k, suggestions: I } = e,
            j = (0, r.useRef)(null),
            A = (0, r.useRef)(null),
            [C, M] = (0, r.useState)(null),
            E = (0, d.I)(),
            B = "responsive" === S
          v[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = () => {
                let e = j.current,
                  t = A.current
                if (null == e || null == t) return
                let n = e.getBoundingClientRect().width
                if (0 === n || "column" === getComputedStyle(e).flexDirection) return void M(null)
                let i = 1 / 0,
                  l = -1 / 0,
                  a = 0
                for (let e of t.children) {
                  let t = e.getBoundingClientRect()
                  if (((i = Math.min(i, t.left)), (l = Math.max(l, t.right)), a > 0 && l - i > n + 0.5)) break
                  a++
                }
                M(a)
              }),
              (v[0] = t))
            : (t = v[0])
          let N = t,
            T = (0, c.wY)(N),
            O = (0, c.wY)(N)
          v[1] !== T
            ? ((n = (e) => {
                ;((j.current = e), T(e), N())
              }),
              (v[1] = T),
              (v[2] = n))
            : (n = v[2])
          let L = B ? "flex-col items-start sm:flex-row sm:items-center sm:gap-3" : "items-center gap-3 text-sm"
          if (
            (v[3] !== L ? ((m = (0, a.A)("flex min-w-0 text-secondary", L)), (v[3] = L), (v[4] = m)) : (m = v[4]),
            v[5] !== w || v[6] !== k || v[7] !== E || v[8] !== B || v[9] !== I || v[10] !== C)
          ) {
            let e
            ;(v[12] !== w || v[13] !== k || v[14] !== E || v[15] !== B
              ? ((e = (e, t) => {
                  let { key: n, label: l } = e
                  return (0, i.jsxs)(
                    s.P.button,
                    {
                      className: (0, a.A)(
                        "relative flex min-w-0 max-w-full items-center gap-1 rounded-xs border-0 bg-transparent p-0 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text",
                        B
                          ? "min-h-11 w-full select-none after:absolute after:inset-x-0 after:top-1/2 after:h-full after:min-h-8 after:-translate-y-1/2 sm:min-h-0 sm:w-auto sm:shrink-0 sm:gap-1.5 pointer-coarse:after:min-h-11"
                          : "shrink-0",
                        w ? "cursor-default" : "group/suggested-followup cursor-interaction hover:text-default",
                      ),
                      animate: B ? { opacity: 1, y: 0 } : void 0,
                      "aria-disabled": w,
                      initial: !!B && !E && { opacity: 0, y: -4 },
                      layout: B && !E,
                      transition: { duration: 0.18 * !E, ease: "easeOut" },
                      type: "button",
                      onClick: () => {
                        w || k(t)
                      },
                      children: [
                        (0, i.jsx)(o.se0, {
                          "aria-hidden": "true",
                          "data-rtl-flip": B ? void 0 : "",
                          className: B
                            ? "shrink-0 motion-safe:group-hover/suggested-followup:translate-x-0.5"
                            : "icon-sm shrink-0",
                        }),
                        (0, i.jsx)("span", {
                          className: (0, a.A)("min-w-0 wrap-anywhere whitespace-normal", B && "sm:truncate"),
                          children: l,
                        }),
                      ],
                    },
                    n,
                  )
                }),
                (v[12] = w),
                (v[13] = k),
                (v[14] = E),
                (v[15] = B),
                (v[16] = e))
              : (e = v[16]),
              (f = I.slice(0, C ?? I.length).map(e)),
              (v[5] = w),
              (v[6] = k),
              (v[7] = E),
              (v[8] = B),
              (v[9] = I),
              (v[10] = C),
              (v[11] = f))
          } else f = v[11]
          ;(v[17] !== n || v[18] !== m || v[19] !== f
            ? ((p = (0, i.jsx)("div", { ref: n, className: m, children: f })),
              (v[17] = n),
              (v[18] = m),
              (v[19] = f),
              (v[20] = p))
            : (p = v[20]),
            v[21] !== I ? ((g = JSON.stringify(I.map(u))), (v[21] = I), (v[22] = g)) : (g = v[22]),
            v[23] !== O
              ? ((h = (e) => {
                  ;((A.current = e), O(e), N())
                }),
                (v[23] = O),
                (v[24] = h))
              : (h = v[24]))
          let P = B ? "hidden sm:flex" : "flex text-sm"
          if (
            (v[25] !== P
              ? ((y = (0, a.A)("pointer-events-none invisible absolute start-0 top-0 w-max items-center gap-3", P)),
                (v[25] = P),
                (v[26] = y))
              : (y = v[26]),
            v[27] !== B || v[28] !== I)
          ) {
            let e
            ;(v[30] !== B
              ? ((e = (e) => {
                  let { key: t, label: n } = e
                  return (0, i.jsxs)(
                    "div",
                    {
                      className: (0, a.A)("flex shrink-0 items-center", B ? "gap-1.5" : "gap-1"),
                      children: [
                        (0, i.jsx)(o.se0, { className: B ? void 0 : "icon-sm", "data-rtl-flip": B ? void 0 : "" }),
                        (0, i.jsx)("span", { className: "whitespace-nowrap", children: n }),
                      ],
                    },
                    t,
                  )
                }),
                (v[30] = B),
                (v[31] = e))
              : (e = v[31]),
              (_ = I.map(e)),
              (v[27] = B),
              (v[28] = I),
              (v[29] = _))
          } else _ = v[29]
          return (
            v[32] !== y || v[33] !== _ || v[34] !== g || v[35] !== h
              ? ((b = (0, i.jsx)("div", { ref: h, "aria-hidden": "true", className: y, children: _ }, g)),
                (v[32] = y),
                (v[33] = _),
                (v[34] = g),
                (v[35] = h),
                (v[36] = b))
              : (b = v[36]),
            v[37] !== b || v[38] !== p
              ? ((x = (0, i.jsxs)(i.Fragment, { children: [p, b] })), (v[37] = b), (v[38] = p), (v[39] = x))
              : (x = v[39]),
            x
          )
        },
      },
    )
  },
  LhrG(e, t, n) {
    var i = n("cIap"),
      l = n("kjzf"),
      a = n("Kwur"),
      s = n("eShZ"),
      r = n("jgEm"),
      o = n("MExO")
    async function d(e, t, n) {
      let l,
        d = (0, o.CN)(e)
      if (null != d) {
        n.throwIfAborted()
        let l = await a.Request.safePost("/files/library/mounted/{provider_key}/file_metadata", {
          parameters: { path: { provider_key: d.provider } },
          requestBody: { file_id: e },
          additionalHeaders: { "ChatGPT-Account-ID": t },
          expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429, 502, 503, 504],
          signal: n,
        })
        n.throwIfAborted()
        let s = (0, o.CN)(l.file_id)
        if (
          l.file_id !== e &&
          ((0, i.YO)(e)?.encodedAccountKey != null || s?.provider !== d.provider || s.nativeFileId !== d.nativeFileId)
        )
          throw Error("Provider file metadata does not match the requested file")
        return {
          id: l.file_id,
          kind: "file",
          name: l.name,
          parent_directory_id: null,
          access_kind: "mounted",
          mime_type: l.mime_type,
          file_size_bytes: l.file_size_bytes,
        }
      }
      let c = {
        parameters: { path: { library_file_id: e } },
        additionalHeaders: { "ChatGPT-Account-ID": t },
        expectedErrorStatuses: [403, 404],
        signal: n,
      }
      if ((n.throwIfAborted(), /^libfile_fde[123]_/.test(e))) {
        let t = await a.Request.safeGet("/files/library/files/{library_file_id}/node", c)
        return (n.throwIfAborted(), (0, r.U9)(t, e))
      }
      try {
        let e = await a.Request.safeGet("/files/library/files/{library_file_id}", c)
        return (n.throwIfAborted(), e)
      } catch (e) {
        if (!s.FetchError.hasStatus(e, 403, 404)) throw e
      }
      n.throwIfAborted()
      try {
        if (
          ((l = await a.Request.safeGet("/files/library/files/{library_file_id}/node", c)),
          n.throwIfAborted(),
          "owned" === l.access_kind && "image" === l.library_file_category && null == l.library_artifact_type)
        ) {
          let e = await a.Request.safeGet("/files/library/files/{library_file_id}/versions", {
            ...c,
            parameters: { ...c.parameters, query: { limit: 1 } },
          })
          return (
            n.throwIfAborted(),
            { ...l, library_artifact_type: e.items[0]?.library_artifact_type ?? l.library_artifact_type }
          )
        }
        return (0, r.U9)(l, e)
      } catch (o) {
        if (!s.FetchError.hasStatus(o, 403, 404)) throw o
        let t = null,
          i = new Set()
        do {
          n.throwIfAborted()
          let l = await a.Request.safePost("/files/library", {
            requestBody: { cursor: t, limit: 100, include_hidden_files: !0, include_saved_entities: !0 },
            additionalHeaders: c.additionalHeaders,
            expectedErrorStatuses: [403, 404],
            signal: n,
          })
          n.throwIfAborted()
          let s = l.items.find((t) => t.id === e)
          if (null != s) return s
          if (null == (t = l.cursor ?? null) || i.has(t)) break
          i.add(t)
        } while (null != t)
        if (null != l) return (0, r.U9)(l, e)
        throw o
      }
    }
    n.d(
      t,
      {},
      {
        F: d,
        h: function (e, t, n) {
          return {
            queryKey: ["library-api", e, t, "file", n],
            queryFn: null != n && null != e ? ({ signal: t }) => d(n, e, t) : l.hT,
            gcTime: 0,
            staleTime: 0,
            retry: !1,
            refetchOnWindowFocus: !1,
          }
        },
      },
    )
  },
  yCue(e, t, n) {
    n.d(
      t,
      {},
      {
        $D: async function () {
          return (await n.e(320972).then(() => n("D5ty"))).WritingStyleSettings
        },
        DP: async function () {
          return (await n.e(229600).then(() => n("sUty"))).WritingBlockSetupOffer
        },
        cT: async function () {
          return (await n.e(679758).then(() => n("QGLS"))).openWritingStyleDialog
        },
      },
    )
  },
  Lowz(e, t, n) {
    var i = n("SPnB"),
      l = n("nlNF"),
      a = n("GyF4"),
      s = n("atZq"),
      r = n("DUyD"),
      o = n("GZWF")
    function d(e, t, n, i) {
      let l = "string" == typeof t ? { kind: "library", id: t } : { kind: "library", id: t.node.id, file: t }
      ;(0, a.ud)(e, (e, t) => ((0, r.g4)(t) === l.id ? l : null), n, i)
    }
    n.d(
      t,
      {},
      {
        D: function (e, t, n) {
          if (!e.get(s.kJ) || null == e.get(i.chatGptAuthenticatedAccountId$)) return !1
          let a = (0, o.v_)(e, { kind: "library", libraryFileId: "string" == typeof t ? t : t.node.id })
          if (null == a) return !1
          let r = e.get(l.x2)
          return (
            d(e, t, a, {
              state: {
                ...(null == n ? r?.state : { sidebarPrimaryContent: !0 }),
                libraryPreview: void 0,
                sidebarArea: n ?? "space",
                spaceFileOpen: { returnLocation: r ?? void 0 },
              },
            }),
            !0
          )
        },
        v: d,
      },
    )
  },
  zTAs(e, t, n) {
    var i = n("BhZP"),
      l = n("CL6A"),
      a = n("wDWo"),
      s = n("ASxG")
    let r = s.YOg(s._H3({ content: s.YjP() }))
    function o(e, { contentReferences: t, isStreaming: n }) {
      return (0, a.EQ)(e, { content_references: t }, { isStreaming: n })
    }
    function d(e, t) {
      let n = e
      for (let i of ["options", "style_variants"]) {
        let l = r.safeParse(e?.[i])
        l.success && (n = { ...n, [i]: l.data.map((e) => ({ ...e, content: o(e.content, t) })) })
      }
      return n
    }
    n.d(
      t,
      {},
      {
        Io: o,
        Yn: d,
        _h: function (e, t, n) {
          let a = { ...e.metadata }
          return (
            null != e.options && (a.options = e.options),
            {
              content:
                (0, i.I$)(a)[0]?.content ??
                (function (e, t) {
                  if (t && "string" == typeof e?.matched_text)
                    return (0, l.vV)((0, l.PV)(e.matched_text, { isStreaming: !0 })) ?? void 0
                })(t, n) ??
                e.content ??
                "",
              metadata: a,
            }
          )
        },
        nm: function (e, t) {
          return e?.edited !== !1 || e.locallyEdited
            ? e
            : { ...e, content: o(e.content, t), metadata: d(e.metadata, t) }
        },
      },
    )
  },
  XN02(e, t, n) {
    n.d(t, { p: () => tV })
    var i = n("alUj"),
      l = n("niyd"),
      a = n("yCue"),
      s = n("zPtR"),
      r = n("mBJV"),
      o = n("ksPB"),
      d = n("nGRg"),
      c = n("Kh9O"),
      u = n("kmbx"),
      m = n("BhZP"),
      f = n("fo2r"),
      p = n("meUz"),
      g = n("AApV"),
      h = n("Uokk"),
      y = n("IDNd"),
      _ = n("Kwur"),
      b = n("TUMj"),
      x = n("FXCS"),
      v = n("jEN2"),
      w = n("HOLv"),
      S = n("Bbed"),
      k = n("O8Pw"),
      I = n("tl2n"),
      j = n("nlNF"),
      A = n("yGJW"),
      C = n("OWtl"),
      M = n("hZax"),
      E = n("bIvi"),
      B = n("MZ1a"),
      N = n("Or4D"),
      T = n("qirF"),
      O = n("JyQW"),
      L = n("M4by"),
      P = n("SQC0"),
      D = n("YpSM"),
      F = n("UrZe"),
      R = n("uGnf"),
      G = n("kjzf"),
      U = n("Qj3r"),
      q = n("on57"),
      W = n("VsZQ"),
      z = n("To5n"),
      V = n("SPnB"),
      H = n("ygO2"),
      $ = n("MrQ5"),
      K = n("bVeK"),
      Y = n("RNul"),
      Z = n("gLTP"),
      Q = n("nucZ"),
      J = n("hlVK"),
      X = n("RNtx"),
      ee = n("T1PX"),
      et = n("V8uZ"),
      en = n("ASxG"),
      ei = n("h6ff"),
      el = n("Nwp9"),
      ea = n("pyOZ")
    let es = "writing-block-save-as-page",
      er = "writing_block_save_as_page",
      eo = en.Ikc({ title: en.YjP().trim().min(1).max(200), description: en.YjP().trim().min(1).max(1e3) }),
      ed = (0, el.m3)("writing-block-save-as-page-beacon-seen-v1", {}),
      ec = (0, f.un)(C.u, ({ get: e }) => {
        let t = e(V.chatGptAuthenticatedAccountId$),
          n = e(V.o8)
        return null != t && null != n ? { accountId: t, userId: n, key: JSON.stringify([t, n]) } : null
      }),
      eu = (0, f.un)(C.u, ({ get: e }) => {
        let t = e(ec)
        return null != t && e(ea.aJ) ? !0 === e(ed)[t.key] : void 0
      }),
      em = (0, f.vU)(C.u, ({ identity: e, locale: t }, { get: n }) => ({
        queryKey: [es, e?.key, t],
        enabled: null != e && n(ea.aJ) && !n(ed)[e.key],
        staleTime: 0,
        retry: !1,
        refetchOnMount: "always",
        refetchOnWindowFocus: !1,
        queryFn: async ({ signal: t }) => {
          if (null == e) return null
          let n = window.electronBridge?.desktopUserAgent,
            i = await _.Request.safeGet("/beacons_v2", {
              signal: t,
              expectedIdentity: { accountId: e.accountId, userId: e.userId },
              additionalHeaders: {
                "Cache-Control": "no-store",
                "x-openai-use-sheep": "1",
                ...(null == n ? {} : { "User-Agent": n }),
              },
              parameters: { query: { surface: [es] } },
            }),
            l = ei.th.safeParse(i.surfaces[es])
          if (
            !l.success ||
            l.data.beacon_id !== er ||
            l.data.ui_info.container_id !== er ||
            0 !== l.data.action_items.length
          )
            return null
          let a = eo.safeParse(l.data.custom_fields)
          return a.success ? { beacon: l.data, ...a.data } : null
        },
      }))
    var ef = "reveal-DpiM90",
      ep = "title-Nx5xpW"
    function eg(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        c,
        u,
        m,
        f,
        p,
        h,
        y,
        _,
        b,
        x,
        v,
        S,
        k = (0, l.c)(58),
        { children: I, disabled: j, editorView: A, isSaving: C, onSave: M, saveLabel: E } = e,
        N = (0, ee.I)(),
        [T, L] = (0, g.useState)(null),
        [P, F] = (0, g.useState)(null)
      ;(k[0] !== T || k[1] !== A?.dom || k[2] !== P
        ? ((t = (e) => {
            let t = A?.dom,
              n = () => queueMicrotask(e)
            return (
              t?.addEventListener("focus", e),
              t?.addEventListener("blur", n),
              T?.addEventListener("mousedown", ey),
              T?.addEventListener("focus", e),
              T?.addEventListener("blur", n),
              P?.addEventListener("mousedown", ey),
              P?.addEventListener("focusin", e),
              P?.addEventListener("focusout", n),
              () => {
                ;(t?.removeEventListener("focus", e),
                  t?.removeEventListener("blur", n),
                  T?.removeEventListener("mousedown", ey),
                  T?.removeEventListener("focus", e),
                  T?.removeEventListener("blur", n),
                  P?.removeEventListener("mousedown", ey),
                  P?.removeEventListener("focusin", e),
                  P?.removeEventListener("focusout", n))
              }
            )
          }),
          (k[0] = T),
          (k[1] = A?.dom),
          (k[2] = P),
          (k[3] = t))
        : (t = k[3]),
        k[4] !== T || k[5] !== A || k[6] !== P
          ? ((n = () =>
              A?.hasFocus()
                ? "editor"
                : T?.ownerDocument.activeElement === T
                  ? "button"
                  : P?.contains(P.ownerDocument.activeElement)
                    ? "promo"
                    : null),
            (k[4] = T),
            (k[5] = A),
            (k[6] = P),
            (k[7] = n))
          : (n = k[7]),
        k[8] !== t || k[9] !== n
          ? ((a = { subscribe: t, getSnapshot: n }), (k[8] = t), (k[9] = n), (k[10] = a))
          : (a = k[10]))
      let R = a,
        G = (0, g.useSyncExternalStore)(R.subscribe, R.getSnapshot, eh),
        U = null != G || C,
        W = 0.15 * !N
      k[11] !== W ? ((s = { duration: W, ease: et.Wu }), (k[11] = W), (k[12] = s)) : (s = k[12])
      let z = s
      k[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, q.A)(ep, "min-w-0 overflow-hidden")), (k[13] = r))
        : (r = k[13])
      let V = C || void 0,
        H = j || C
      k[14] !== M ? ((o = (e) => M(0 === e.detail)), (k[14] = M), (k[15] = o)) : (o = k[15])
      let $ = U ? "default" : "ghost",
        K = U ? "save" : "title",
        Y = U && "gap-2"
      ;(k[16] !== Y ? ((c = (0, q.A)("flex min-w-0 items-center", Y)), (k[16] = Y), (k[17] = c)) : (c = k[17]),
        k[18] !== N ? ((u = !N && { opacity: 0 }), (k[18] = N), (k[19] = u)) : (u = k[19]),
        k[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = { opacity: 1 }), (f = { opacity: 0 }), (k[20] = m), (k[21] = f))
          : ((m = k[20]), (f = k[21])),
        k[22] !== C || k[23] !== U
          ? ((p = U && !C ? (0, i.jsx)(w.I, { asset: d.f }) : null), (k[22] = C), (k[23] = U), (k[24] = p))
          : (p = k[24]),
        k[25] !== j || k[26] !== U
          ? ((h = U
              ? null
              : (0, i.jsx)("span", {
                  className: (0, q.A)(ef, !j && "text-tertiary"),
                  children: (0, i.jsx)("span", {
                    className: "min-w-0 overflow-hidden",
                    children: (0, i.jsx)("span", {
                      className: "flex items-center pe-1.5",
                      children: (0, i.jsx)(w.I, { asset: D.i }),
                    }),
                  }),
                })),
            (k[25] = j),
            (k[26] = U),
            (k[27] = h))
          : (h = k[27]))
      let J = U ? E : I
      return (
        k[28] !== J
          ? ((y = (0, i.jsx)("span", { className: "min-w-0 truncate", children: J })), (k[28] = J), (k[29] = y))
          : (y = k[29]),
        k[30] !== K || k[31] !== c || k[32] !== u || k[33] !== p || k[34] !== h || k[35] !== y || k[36] !== z
          ? ((_ = (0, i.jsx)(Z.N, {
              initial: !1,
              mode: "popLayout",
              children: (0, i.jsxs)(
                Q.P.span,
                {
                  "aria-hidden": !0,
                  className: c,
                  initial: u,
                  animate: m,
                  exit: f,
                  transition: z,
                  children: [p, h, y],
                },
                K,
              ),
            })),
            (k[30] = K),
            (k[31] = c),
            (k[32] = u),
            (k[33] = p),
            (k[34] = h),
            (k[35] = y),
            (k[36] = z),
            (k[37] = _))
          : (_ = k[37]),
        k[38] !== C || k[39] !== E || k[40] !== $ || k[41] !== _ || k[42] !== V || k[43] !== H || k[44] !== o
          ? ((b = (0, i.jsx)(B.DW, {
              ref: L,
              className: r,
              "aria-label": E,
              "aria-busy": V,
              disabled: H,
              loading: C,
              onClick: o,
              variant: $,
              children: _,
            })),
            (k[38] = C),
            (k[39] = E),
            (k[40] = $),
            (k[41] = _),
            (k[42] = V),
            (k[43] = H),
            (k[44] = o),
            (k[45] = b))
          : (b = k[45]),
        k[46] !== E || k[47] !== U || k[48] !== b
          ? ((x = (0, i.jsx)(O.m, { disabled: U, content: E, children: b })),
            (k[46] = E),
            (k[47] = U),
            (k[48] = b),
            (k[49] = x))
          : (x = k[49]),
        k[50] !== T || k[51] !== j || k[52] !== G || k[53] !== C
          ? ((v =
              null == G || null == T || j || C
                ? null
                : (0, i.jsx)(e_, { button: T, isEditorFocused: "editor" === G, onDialogChange: F })),
            (k[50] = T),
            (k[51] = j),
            (k[52] = G),
            (k[53] = C),
            (k[54] = v))
          : (v = k[54]),
        k[55] !== x || k[56] !== v
          ? ((S = (0, i.jsxs)(i.Fragment, { children: [x, v] })), (k[55] = x), (k[56] = v), (k[57] = S))
          : (S = k[57]),
        S
      )
    }
    function eh() {
      return null
    }
    function ey(e) {
      0 === e.button && e.preventDefault()
    }
    function e_(e) {
      let t,
        n = (0, l.c)(5),
        { button: a, isEditorFocused: s, onDialogChange: r } = e,
        o = (0, f.Ul)(ec)
      return (
        n[0] !== a || n[1] !== o || n[2] !== s || n[3] !== r
          ? ((t =
              null == o
                ? null
                : (0, i.jsx)(eb, { button: a, identity: o, isEditorFocused: s, onDialogChange: r }, o.key)),
            (n[0] = a),
            (n[1] = o),
            (n[2] = s),
            (n[3] = r),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
    function eb(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d = (0, l.c)(25),
        { button: c, identity: u, isEditorFocused: m, onDialogChange: p } = e,
        h = (0, f.gh)(C.u),
        y = (0, g.useId)(),
        { locale: _ } = (0, W.A)(),
        [b, x] = (0, g.useState)(!1),
        [v, w] = (0, g.useState)(!1),
        S = (0, g.useRef)(!1),
        k = m || b
      ;(d[0] !== u || d[1] !== _ ? ((t = { identity: u, locale: _ }), (d[0] = u), (d[1] = _), (d[2] = t)) : (t = d[2]),
        d[3] !== k ? ((n = { enabled: k }), (d[3] = k), (d[4] = n)) : (n = d[4]))
      let { data: I, isFetching: j, isError: A } = (0, f._U)(em, t, n),
        M = (0, f.Ul)(eu)
      return !k || null == I || j || A || v || (!1 !== M && !b)
        ? null
        : (d[5] !== u || d[6] !== I.beacon || d[7] !== h
            ? ((a = () => {
                S.current ||
                  h.get(ec)?.key !== u.key ||
                  ((S.current = !0), w(!0), (0, J.Zy)({ beacon: I.beacon, eventType: "dismiss", expectedIdentity: u }))
              }),
              (d[5] = u),
              (d[6] = I.beacon),
              (d[7] = h),
              (d[8] = a))
            : (a = d[8]),
          d[9] !== c || d[10] !== u || d[11] !== p || d[12] !== I.beacon || d[13] !== h || d[14] !== b
            ? ((s = (e) => {
                if ((p(e?.closest('[role="dialog"]') ?? null), null == e)) return
                let t = (e) => {
                  e.defaultPrevented ||
                    S.current ||
                    h.get(ec)?.key !== u.key ||
                    ((S.current = !0), w(!0), (0, J.Zy)({ beacon: I.beacon, eventType: "click", expectedIdentity: u }))
                }
                if ((c.addEventListener("click", t), !b && !1 === h.get(eu))) {
                  var n
                  ;(x(!0),
                    (n = I.beacon),
                    h.get(ec)?.key === u.key &&
                      !1 === h.get(eu) &&
                      (h.set(ed, (e) => ({ ...e, [u.key]: !0 })),
                      (0, J.Zy)({ beacon: n, eventType: "view", expectedIdentity: u })))
                }
                return () => {
                  ;(c.removeEventListener("click", t), p(null))
                }
              }),
              (d[9] = c),
              (d[10] = u),
              (d[11] = p),
              (d[12] = I.beacon),
              (d[13] = h),
              (d[14] = b),
              (d[15] = s))
            : (s = d[15]),
          d[16] !== I.title || d[17] !== s
            ? ((r = (0, i.jsx)("span", { ref: s, children: I.title })), (d[16] = I.title), (d[17] = s), (d[18] = r))
            : (r = d[18]),
          d[19] !== c || d[20] !== y || d[21] !== I.description || d[22] !== a || d[23] !== r
            ? ((o = (0, i.jsx)(X.m, {
                id: y,
                align: "start",
                anchor: c,
                body: I.description,
                onDismiss: a,
                side: "top",
                title: r,
              })),
              (d[19] = c),
              (d[20] = y),
              (d[21] = I.description),
              (d[22] = a),
              (d[23] = r),
              (d[24] = o))
            : (o = d[24]),
          o)
    }
    function ex(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d = (0, l.c)(46),
        {
          children: c,
          disabled: u,
          downloadMenu: m,
          editorView: f,
          libraryFileId: p,
          onLibraryClick: g,
          onOpenVersionHistory: y,
          onSave: _,
          isSaving: b,
          saveConfirmation: x,
          saveToPage: v,
        } = e,
        S = void 0 === f ? null : f,
        I = (0, k.Tq)(),
        j = (0, W.A)()
      if (v) {
        let e
        ;(d[0] !== j || d[1] !== b
          ? ((e = b
              ? j.formatMessage({ id: "codex.writingBlock.page.saving", defaultMessage: "Creating Page" })
              : j.formatMessage({ id: "codex.writingBlock.page.save", defaultMessage: "Save as Page" })),
            (d[0] = j),
            (d[1] = b),
            (d[2] = e))
          : (e = d[2]),
          (t = e))
      } else if (b && I) {
        let e
        ;(d[3] !== j
          ? ((e = j.formatMessage({
              id: "codex.writingBlock.inlineLibrary.addingToLibrary.space",
              defaultMessage: "Adding to Space",
            })),
            (d[3] = j),
            (d[4] = e))
          : (e = d[4]),
          (t = e))
      } else if (b) {
        let e
        ;(d[5] !== j
          ? ((e = j.formatMessage({
              id: "codex.writingBlock.inlineLibrary.addingToLibrary",
              defaultMessage: "Adding to Library",
            })),
            (d[5] = j),
            (d[6] = e))
          : (e = d[6]),
          (t = e))
      } else if (I) {
        let e
        ;(d[7] !== j
          ? ((e = j.formatMessage({
              id: "codex.writingBlock.inlineLibrary.save.space",
              defaultMessage: "Add to Space",
            })),
            (d[7] = j),
            (d[8] = e))
          : (e = d[8]),
          (t = e))
      } else {
        let e
        ;(d[9] !== j
          ? ((e = j.formatMessage({ id: "codex.writingBlock.inlineLibrary.save", defaultMessage: "Add to Library" })),
            (d[9] = j),
            (d[10] = e))
          : (e = d[10]),
          (t = e))
      }
      return (
        d[11] !== c || d[12] !== u || d[13] !== m || d[14] !== p || d[15] !== g || d[16] !== y || d[17] !== x
          ? ((n = p
              ? (0, i.jsxs)($.Ab, {
                  align: "start",
                  contentWidth: "menuBounded",
                  triggerButton: (0, i.jsxs)(H.$, {
                    ref: (e) => {
                      "keyboard" === x &&
                        null != e &&
                        e.ownerDocument.activeElement === e.ownerDocument.body &&
                        e.focus({ preventScroll: !0 })
                    },
                    className: (0, q.A)(ep, "min-w-0"),
                    color: "ghostOutline",
                    radius: "full",
                    size: "dialogGhost",
                    children: [
                      (0, i.jsx)(w.I, { asset: R.g }),
                      (0, i.jsxs)("span", {
                        className: "flex min-w-0 items-center gap-0.5",
                        children: [
                          (0, i.jsx)("span", { className: "min-w-0 truncate", children: c }),
                          (0, i.jsx)(w.I, { className: "chevron-RGwrqT", asset: L.U }),
                        ],
                      }),
                    ],
                  }),
                  children: [
                    (0, i.jsx)(ev, { libraryFileId: p, onLibraryClick: g, children: c }),
                    m,
                    null != y
                      ? (0, i.jsx)($.ms.Item, {
                          disabled: u,
                          onSelect: y,
                          leftIconAsset: P.t,
                          children: (0, i.jsx)(h.A, {
                            id: "codex.writingBlock.inlineLibrary.versionHistory",
                            defaultMessage: "Version history",
                          }),
                        })
                      : null,
                  ],
                })
              : null),
            (d[11] = c),
            (d[12] = u),
            (d[13] = m),
            (d[14] = p),
            (d[15] = g),
            (d[16] = y),
            (d[17] = x),
            (d[18] = n))
          : (n = d[18]),
        d[19] !== c ||
        d[20] !== u ||
        d[21] !== S ||
        d[22] !== b ||
        d[23] !== p ||
        d[24] !== _ ||
        d[25] !== t ||
        d[26] !== v
          ? ((a =
              !p && null != _ && v
                ? (0, i.jsx)(eg, { disabled: u, editorView: S, isSaving: b, onSave: _, saveLabel: t, children: c })
                : null),
            (d[19] = c),
            (d[20] = u),
            (d[21] = S),
            (d[22] = b),
            (d[23] = p),
            (d[24] = _),
            (d[25] = t),
            (d[26] = v),
            (d[27] = a))
          : (a = d[27]),
        d[28] !== c ||
        d[29] !== u ||
        d[30] !== b ||
        d[31] !== I ||
        d[32] !== p ||
        d[33] !== _ ||
        d[34] !== t ||
        d[35] !== v
          ? ((s =
              p || null == _ || v
                ? null
                : (0, i.jsx)(O.m, {
                    content: (0, i.jsxs)("span", {
                      className: "flex items-center gap-1",
                      children: [I ? (0, i.jsx)(K.Mpc, {}) : (0, i.jsx)(K.baR, {}), t],
                    }),
                    children: (0, i.jsx)(H.$, {
                      className: (0, q.A)(ep, "min-w-0 px-3"),
                      "aria-label": t,
                      "aria-busy": b || void 0,
                      color: "ghost",
                      disabled: u || b,
                      radius: "full",
                      size: "imageToolbar",
                      onClick: (e) => _(0 === e.detail),
                      children: (0, i.jsxs)("span", {
                        className: "flex min-w-0 items-center",
                        children: [
                          (0, i.jsx)("span", {
                            className: ef,
                            children: (0, i.jsx)("span", {
                              className: "min-w-0 overflow-hidden",
                              children: (0, i.jsx)("span", {
                                className: "flex items-center pe-1.5",
                                children: b
                                  ? (0, i.jsx)(Y.y, { as: "span", className: "size-5" })
                                  : (0, i.jsx)(w.I, { asset: D.i }),
                              }),
                            }),
                          }),
                          (0, i.jsx)("span", { className: "min-w-0 truncate", children: c }),
                        ],
                      }),
                    }),
                  })),
            (d[28] = c),
            (d[29] = u),
            (d[30] = b),
            (d[31] = I),
            (d[32] = p),
            (d[33] = _),
            (d[34] = t),
            (d[35] = v),
            (d[36] = s))
          : (s = d[36]),
        d[37] !== c || d[38] !== p || d[39] !== _
          ? ((r =
              p || null != _
                ? null
                : (0, i.jsx)("span", { className: "min-w-0 truncate px-3 py-2 text-tertiary", children: c })),
            (d[37] = c),
            (d[38] = p),
            (d[39] = _),
            (d[40] = r))
          : (r = d[40]),
        d[41] !== n || d[42] !== a || d[43] !== s || d[44] !== r
          ? ((o = (0, i.jsxs)("div", {
              className: "ms-2 flex min-w-0 grow items-center text-sm font-normal select-none",
              children: [n, a, s, r],
            })),
            (d[41] = n),
            (d[42] = a),
            (d[43] = s),
            (d[44] = r),
            (d[45] = o))
          : (o = d[45]),
        o
      )
    }
    function ev(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        p,
        g,
        y,
        b = (0, l.c)(38),
        { children: x, libraryFileId: v, onLibraryClick: S } = e,
        I = (0, f.Ul)(V.chatGptAuthenticatedAccountId$),
        j = (0, f.Ul)(V.chatGptAuthenticatedUserId$),
        A = (0, k.Tq)(),
        C = A ? "/space/files" : "/library",
        M = (0, z.Zp)()
      ;(b[0] !== I || b[1] !== v || b[2] !== j
        ? ((t = ["library-api", I, j, "note-location", v]), (b[0] = I), (b[1] = v), (b[2] = j), (b[3] = t))
        : (t = b[3]),
        b[4] !== I || b[5] !== v
          ? ((n =
              null == I
                ? G.hT
                : async (e) => {
                    let { signal: t } = e,
                      n = {
                        additionalHeaders: { "ChatGPT-Account-ID": I },
                        expectedErrorStatuses: [403, 404],
                        signal: t,
                      },
                      i = await _.Request.safeGet("/files/library/files/{library_file_id}", {
                        ...n,
                        parameters: { path: { library_file_id: v } },
                      })
                    return null == i.directory_id
                      ? []
                      : (
                          await _.Request.safeGet("/files/library/directories/path", {
                            ...n,
                            parameters: { query: { directory_id: i.directory_id } },
                          })
                        ).items.filter(ew)
                  }),
            (b[4] = I),
            (b[5] = v),
            (b[6] = n))
          : (n = b[6]))
      let E = null != I && null != S
      b[7] !== t || b[8] !== n || b[9] !== E
        ? ((a = { queryKey: t, queryFn: n, enabled: E, staleTime: 0, retry: !1 }),
          (b[7] = t),
          (b[8] = n),
          (b[9] = E),
          (b[10] = a))
        : (a = b[10])
      let { data: B } = (0, U.I)(a)
      ;(b[11] !== A
        ? ((s = {
            id: null,
            name: A
              ? (0, i.jsx)(h.A, { id: "codex.writingBlock.inlineLibrary.location.space", defaultMessage: "Space" })
              : (0, i.jsx)(h.A, { id: "codex.writingBlock.inlineLibrary.location", defaultMessage: "Library" }),
          }),
          (b[11] = A),
          (b[12] = s))
        : (s = b[12]),
        b[13] !== B ? ((r = B ?? []), (b[13] = B), (b[14] = r)) : (r = b[14]),
        b[15] !== s || b[16] !== r ? ((o = [s, ...r]), (b[15] = s), (b[16] = r), (b[17] = o)) : (o = b[17]))
      let N = o
      return (
        b[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, i.jsx)("span", {
              className: "flex h-lh items-center",
              children: (0, i.jsx)(w.I, { asset: F.D }),
            })),
            (b[18] = d))
          : (d = b[18]),
        b[19] !== x
          ? ((c = (0, i.jsx)("span", { className: "truncate text-default", children: x })), (b[19] = x), (b[20] = c))
          : (c = b[20]),
        b[21] !== N || b[22] !== C || b[23] !== M || b[24] !== S
          ? ((u = (0, i.jsx)("div", {
              className: "flex flex-wrap items-center gap-1 text-xs leading-dense text-tertiary",
              children: N.map((e, t) =>
                (0, i.jsxs)(
                  "span",
                  {
                    className: "flex max-w-full min-w-0 items-start gap-1",
                    children: [
                      t > 0 ? (0, i.jsx)("span", { "aria-hidden": "true", children: "/" }) : null,
                      (0, i.jsx)($.ms.Item, {
                        className: "outline-hidden",
                        variant: "unstyled",
                        allowWrap: !0,
                        disabled: null == S,
                        onSelect: () => {
                          ;(S?.(), M(null == e.id ? C : `${C}/d/${encodeURIComponent(e.id)}`))
                        },
                        children: (0, i.jsx)("span", {
                          className: "wrap-anywhere text-tertiary group-hover:text-default group-focus:text-default",
                          children: e.name,
                        }),
                      }),
                    ],
                  },
                  e.id ?? "root",
                ),
              ),
            })),
            (b[21] = N),
            (b[22] = C),
            (b[23] = M),
            (b[24] = S),
            (b[25] = u))
          : (u = b[25]),
        b[26] !== u || b[27] !== c
          ? ((m = (0, i.jsxs)("div", {
              className: "flex min-w-0 gap-2 px-row-x py-row-y",
              children: [d, (0, i.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col", children: [c, u] })],
            })),
            (b[26] = u),
            (b[27] = c),
            (b[28] = m))
          : (m = b[28]),
        b[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)($.ms.Separator, {})), (b[29] = p))
          : (p = b[29]),
        b[30] !== A || b[31] !== C || b[32] !== M || b[33] !== S
          ? ((g =
              null != S
                ? (0, i.jsxs)($.ms.Item, {
                    onSelect: () => {
                      ;(S(), M(C))
                    },
                    children: [
                      (0, i.jsx)($.ms.ItemIcon, {
                        size: "md",
                        children: A ? (0, i.jsx)(K.Mpc, {}) : (0, i.jsx)(K.baR, {}),
                      }),
                      A
                        ? (0, i.jsx)(h.A, {
                            id: "codex.writingBlock.inlineLibrary.openLibrary.space",
                            defaultMessage: "Open in Space",
                          })
                        : (0, i.jsx)(h.A, {
                            id: "codex.writingBlock.inlineLibrary.openLibrary",
                            defaultMessage: "Open in Library",
                          }),
                    ],
                  })
                : null),
            (b[30] = A),
            (b[31] = C),
            (b[32] = M),
            (b[33] = S),
            (b[34] = g))
          : (g = b[34]),
        b[35] !== m || b[36] !== g
          ? ((y = (0, i.jsxs)(i.Fragment, { children: [m, p, g] })), (b[35] = m), (b[36] = g), (b[37] = y))
          : (y = b[37]),
        y
      )
    }
    function ew(e) {
      return !e.is_root
    }
    var eS = n("rhXx"),
      ek = n("psdj"),
      eI = n("Haiv"),
      ej = n("QhQG"),
      eA = n("AxFa"),
      eC = n("SGsN"),
      eM = n("rO8L"),
      eE = n("BA9i"),
      eB = n("H7Ld"),
      eN = n("Epxj"),
      eT = n("nf3G")
    let eO = (0, el.m3)("writing-block-presentation-format", "spaces", {
        coerceStoredValue: (e) => ("google-slides" === e || "powerpoint" === e ? e : "spaces"),
      }),
      eL = {
        spaces: "CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_SPACES",
        powerpoint: "CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_POWERPOINT",
        "google-slides": "CHATGPT_WRITING_BLOCK_SLIDES_DESTINATION_GOOGLE_SLIDES",
      }
    function eP(e) {
      let t,
        n,
        a,
        s,
        r,
        d,
        c,
        u,
        m,
        p,
        y,
        _,
        b,
        x,
        v,
        S,
        k,
        I,
        j,
        M,
        E,
        B,
        N,
        T = (0, l.c)(61),
        {
          analyticsConversationId: O,
          content: L,
          conversationId: P,
          disabled: D,
          onSubmittingChange: F,
          writingBlockId: R,
        } = e,
        G = (0, f.gh)(C.u),
        U = (0, W.A)(),
        q = (0, f.Ul)(eT.threadCwd$),
        z = (0, f.Ul)(eT.threadHostId$),
        V = (0, f.Ul)(eO)
      T[0] !== z ? ((t = { hostId: z }), (T[0] = z), (T[1] = t)) : (t = T[1])
      let H = (0, eM.J)(t)
      ;(T[2] !== q ? ((n = null == q ? void 0 : [q]), (T[2] = q), (T[3] = n)) : (n = T[3]),
        T[4] !== z || T[5] !== H || T[6] !== n
          ? ((a = { enabled: H, hostId: z, resolveActiveRoots: !0, roots: n }),
            (T[4] = z),
            (T[5] = H),
            (T[6] = n),
            (T[7] = a))
          : (a = T[7]))
      let { data: Z, isLoading: Q } = (0, eN.Kj)(a)
      T[8] !== Z || T[9] !== H ? ((s = H ? Z?.find(eD) : void 0), (T[8] = Z), (T[9] = H), (T[10] = s)) : (s = T[10])
      let J = s,
        [X, ee] = (0, g.useState)(!1)
      T[11] !== O ||
      T[12] !== P ||
      T[13] !== V ||
      T[14] !== U ||
      T[15] !== F ||
      T[16] !== V ||
      T[17] !== J ||
      T[18] !== G ||
      T[19] !== R
        ? ((r = () => {
            ;((0, A.yy)(G, o.kV, {
              conversationId: O,
              writingBlockId: R,
              selectedDestination: eL[V],
              destination: eL[V],
            }),
              ee(!0),
              F(!0))
            let e = U.formatMessage({
                id: "codex.writingBlock.slides.create.promptWithOutlineAbove",
                defaultMessage: "make a presentation with the outline above",
              }),
              t =
                null == J ? e : (0, eB.KH)({ defaultPrompt: e, pluginDisplayName: (0, eI.V)(J), pluginId: J.plugin.id })
            ;(0, ej.d)({
              scope: G,
              additionalContext: (0, ek.w1)({ slidesOutline: { writingBlockId: R, destination: V } }),
              turnTrigger: "slides_outline",
              model: void 0,
              prompt: t,
              threadId: P,
              thinking: void 0,
            })
              .catch(() => {
                G.get(eC.Id).danger(
                  U.formatMessage({
                    id: "codex.writingBlock.slides.create.error",
                    defaultMessage: "Couldn\u2019t create slides from the presentation outline",
                  }),
                  { errorAnalytics: { toastId: "codex.writingBlock.slides.create.error" } },
                )
              })
              .finally(() => {
                ;(ee(!1), F(!1))
              })
          }),
          (T[11] = O),
          (T[12] = P),
          (T[13] = V),
          (T[14] = U),
          (T[15] = F),
          (T[16] = V),
          (T[17] = J),
          (T[18] = G),
          (T[19] = R),
          (T[20] = r))
        : (r = T[20])
      let et = r
      T[21] !== L || T[22] !== D || T[23] !== Q || T[24] !== X
        ? ((d = D || X || Q || 0 === L.trim().length), (T[21] = L), (T[22] = D), (T[23] = Q), (T[24] = X), (T[25] = d))
        : (d = T[25])
      let en = d
      T[26] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = {
            spaces: (0, i.jsx)(h.A, {
              id: "codex.writingBlock.slides.create.spacesButton",
              defaultMessage: "Create presentation",
            }),
            "google-slides": (0, i.jsx)(h.A, {
              id: "codex.writingBlock.slides.create.googleSlidesButton",
              defaultMessage: "Create Google Slides",
            }),
            powerpoint: (0, i.jsx)(h.A, {
              id: "codex.writingBlock.slides.create.powerPointButton",
              defaultMessage: "Create PowerPoint",
            }),
          }),
          (T[26] = c))
        : (c = T[26])
      let ei = c[V]
      return (
        T[27] !== U
          ? ((u = U.formatMessage({
              id: "codex.writingBlock.slides.create.chooseFormat",
              defaultMessage: "Choose presentation format",
            })),
            (T[27] = U),
            (T[28] = u))
          : (u = T[28]),
        T[29] === Symbol.for("react.memo_cache_sentinel") ? ((m = (0, i.jsx)(K.AdV, {})), (T[29] = m)) : (m = T[29]),
        T[30] !== G ? ((p = () => G.set(eO, "spaces")), (T[30] = G), (T[31] = p)) : (p = T[31]),
        T[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, i.jsx)(h.A, { id: "codex.writingBlock.slides.create.spacesOption", defaultMessage: "Spaces" })),
            (T[32] = y))
          : (y = T[32]),
        T[33] !== p
          ? ((_ = (0, i.jsx)($.ms.RadioItem, { icon: m, onSelect: p, value: "spaces", children: y })),
            (T[33] = p),
            (T[34] = _))
          : (_ = T[34]),
        T[35] === Symbol.for("react.memo_cache_sentinel") ? ((b = (0, i.jsx)(K.xxq, {})), (T[35] = b)) : (b = T[35]),
        T[36] !== G ? ((x = () => G.set(eO, "powerpoint")), (T[36] = G), (T[37] = x)) : (x = T[37]),
        T[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, i.jsx)(h.A, {
              id: "codex.writingBlock.slides.create.powerPointOption",
              defaultMessage: "PowerPoint",
            })),
            (T[38] = v))
          : (v = T[38]),
        T[39] !== x
          ? ((S = (0, i.jsx)($.ms.RadioItem, { icon: b, onSelect: x, value: "powerpoint", children: v })),
            (T[39] = x),
            (T[40] = S))
          : (S = T[40]),
        T[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, i.jsx)(w.I, { asset: eS.m })), (T[41] = k))
          : (k = T[41]),
        T[42] !== G ? ((I = () => G.set(eO, "google-slides")), (T[42] = G), (T[43] = I)) : (I = T[43]),
        T[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, i.jsx)(h.A, {
              id: "codex.writingBlock.slides.create.googleSlidesOption",
              defaultMessage: "Google Slides",
            })),
            (T[44] = j))
          : (j = T[44]),
        T[45] !== I
          ? ((M = (0, i.jsx)($.ms.RadioItem, { icon: k, onSelect: I, value: "google-slides", children: j })),
            (T[45] = I),
            (T[46] = M))
          : (M = T[46]),
        T[47] !== V || T[48] !== _ || T[49] !== S || T[50] !== M
          ? ((E = (0, i.jsxs)($.ms.RadioGroup, { value: V, children: [_, S, M] })),
            (T[47] = V),
            (T[48] = _),
            (T[49] = S),
            (T[50] = M),
            (T[51] = E))
          : (E = T[51]),
        T[52] !== X ? ((B = X && (0, i.jsx)(Y.y, { className: "icon-xs" })), (T[52] = X), (T[53] = B)) : (B = T[53]),
        T[54] !== et || T[55] !== ei || T[56] !== en || T[57] !== E || T[58] !== B || T[59] !== u
          ? ((N = (0, i.jsxs)(eA._, {
              className: "my-auto",
              color: "composerPrimary",
              disabled: en,
              dropdownAlign: "end",
              dropdownContentWidth: "menuBounded",
              dropdownContentLayout: "custom",
              onClick: et,
              radius: "full",
              secondaryAriaLabel: u,
              size: "dialog",
              type: "button",
              dropdownContent: E,
              children: [B, ei],
            })),
            (T[54] = et),
            (T[55] = ei),
            (T[56] = en),
            (T[57] = E),
            (T[58] = B),
            (T[59] = u),
            (T[60] = N))
          : (N = T[60]),
        N
      )
    }
    function eD(e) {
      return e.plugin.enabled && "DISABLED_BY_ADMIN" !== e.plugin.availability && (0, eE.ho)(e)
    }
    function eF(e) {
      let t = e.replace(/^[ \t]{0,3}((`|~)\2{2,})[^\n]*(?:\n[\s\S]*?(?:^[ \t]{0,3}\1\2*[ \t]*$|(?![\s\S]))|$)/gmu, ""),
        n = t.match(/^[ \t]{0,3}(?:#{1,6}\s+)?(?:\*\*)?slide\s+#?\d+\b/gimu)
      if (null != n) return n.length
      let i = (e) => {
          let t = e.map((e) => e[1].replace(/\t/gu, "    ").length),
            n = Math.min(...t)
          return t.filter((e) => e === n).length
        },
        l = Array.from(t.matchAll(/^([ \t]*)\d+[.)]\s+\*\*/gmu))
      if (l.length > 0) return i(l)
      let a = new Map()
      for (let e of t.matchAll(/^[ \t]{0,3}(#{1,6})\s+.+$/gmu)) {
        let t = e[1].length
        a.set(t, (a.get(t) ?? 0) + 1)
      }
      for (let e = 1; e <= 6; e += 1) {
        let t = a.get(e) ?? 0
        if (t > 1) return t
      }
      if (a.size > 0) return 1
      let s = Array.from(t.matchAll(/^([ \t]*)(?:\d+[.)]|[-+*])\s+/gmu))
      return s.length > 0 ? i(s) : Number(t.trim().length > 0)
    }
    var eR = n("B1bV"),
      eG = n("Snxv"),
      eU = n("ho10"),
      eq = n("H5Qk"),
      eW = n("nsuH"),
      ez = n("HgLj")
    function eV(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        f,
        p,
        y,
        _,
        b,
        x,
        v,
        S,
        k,
        I,
        j,
        A,
        C,
        M,
        E,
        B,
        N,
        T,
        O,
        L,
        P,
        D,
        F = (0, l.c)(113),
        {
          disabled: R,
          isOpen: G,
          onOpenChange: U,
          onSubmittingChange: z,
          onSlideCountChange: V,
          onCancel: $,
          slideCount: J,
        } = e,
        X = (0, W.A)(),
        [en, ei] = (0, g.useState)(!1),
        [el, ea] = (0, g.useState)(!1),
        es = (0, ee.I)(),
        er = (0, g.useRef)(null),
        eo = (0, g.useRef)(null),
        ed = (0, g.useRef)(null),
        ec = (0, g.useRef)(!1),
        [eu, em] = (0, g.useState)()
      F[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e, t) => {
            em(t.clientWidth)
          }),
          (F[0] = t))
        : (t = F[0])
      let ef = (0, eW.wY)(t),
        ep = Math.max(1, J),
        [eg, eh] = (0, g.useState)(Math.max(20, ep + 10)),
        [ey, e_] = (0, g.useState)(!1),
        [eb, ex] = (0, g.useState)(ep),
        ev = en || el || (!R && (G ?? ey)),
        ew = 0.15 * !es
      if (el) {
        let e
        ;(F[1] !== X
          ? ((e = X.formatMessage({
              id: "codex.writingBlock.slides.slideCount.updated",
              defaultMessage: "Slide count updated",
            })),
            (F[1] = X),
            (F[2] = e))
          : (e = F[2]),
          (n = e))
      } else if (en) {
        let e
        ;(F[3] !== X
          ? ((e = X.formatMessage({
              id: "codex.writingBlock.slides.slideCount.cancel",
              defaultMessage: "Cancel slide count change",
            })),
            (F[3] = X),
            (F[4] = e))
          : (e = F[4]),
          (n = e))
      } else {
        let e
        ;(F[5] !== X
          ? ((e = X.formatMessage({
              id: "codex.writingBlock.slides.slideCount.confirm",
              defaultMessage: "Confirm slide count",
            })),
            (F[5] = X),
            (F[6] = e))
          : (e = F[6]),
          (n = e))
      }
      F[7] !== ep || F[8] !== G || F[9] !== U
        ? ((a = (e) => {
            ;(ea(!1), e && (eh(Math.max(20, ep + 10)), ex(ep)), null == G && e_(e), U?.(e))
          }),
          (F[7] = ep),
          (F[8] = G),
          (F[9] = U),
          (F[10] = a))
        : (a = F[10])
      let eS = a
      F[11] !== eS
        ? ((s = () => {
            let e = ec.current
            ;((0, eU.flushSync)(() => eS(!1)), e && eo.current?.focus())
          }),
          (F[11] = eS),
          (F[12] = s))
        : (s = F[12])
      let ek = s
      F[13] !== en || F[14] !== eS
        ? ((r = (e) => {
            null != er.current && !e.composedPath().includes(er.current) && ((ec.current = !1), en || eS(!1))
          }),
          (F[13] = en),
          (F[14] = eS),
          (F[15] = r))
        : (r = F[15])
      let eI = (0, g.useEffectEvent)(r)
      ;(F[16] !== eI || F[17] !== ev
        ? ((o = () => {
            if (!ev) return
            let e = er.current?.ownerDocument
            if (null == e) return
            let t = (e) => {
              ec.current = null != er.current && e.composedPath().includes(er.current)
            }
            return (
              e.addEventListener("focusin", t),
              e.addEventListener("pointerdown", eI, !0),
              () => {
                ;(e.removeEventListener("focusin", t), e.removeEventListener("pointerdown", eI, !0))
              }
            )
          }),
          (F[16] = eI),
          (F[17] = ev),
          (F[18] = o))
        : (o = F[18]),
        F[19] !== ev ? ((d = [ev]), (F[19] = ev), (F[20] = d)) : (d = F[20]),
        (0, g.useEffect)(o, d),
        F[21] !== eu || F[22] !== ew || F[23] !== ev
          ? ((c = ev
              ? { tabIndex: -1, width: eu, expandedOpacity: 1, delay: 0, collapsedOpacity: 0 }
              : { width: "100%", expandedOpacity: 0, delay: ew, collapsedOpacity: 1 }),
            (F[21] = eu),
            (F[22] = ew),
            (F[23] = ev),
            (F[24] = c))
          : (c = F[24]))
      let ej = c
      F[25] !== ef ? ((u = (0, ez.P)(er, ef)), (F[25] = ef), (F[26] = u)) : (u = F[26])
      let eA = (R || en) && "opacity-40"
      F[27] !== eA
        ? ((m = (0, q.A)("relative flex h-9 w-72 max-w-full min-w-0 items-center select-none sm:w-80", eA)),
          (F[27] = eA),
          (F[28] = m))
        : (m = F[28])
      let eC = ev && "pointer-events-none"
      F[29] !== eC
        ? ((f = (0, q.A)(
            "group/slide-count relative flex h-full min-w-0 shrink-0 cursor-interaction items-center rounded-full px-3 text-sm font-medium text-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default",
            eC,
          )),
          (F[29] = eC),
          (F[30] = f))
        : (f = F[30])
      let eM = ev || void 0,
        eE = R || en
      F[31] !== eS
        ? ((p = () => {
            ;((0, eU.flushSync)(() => eS(!0)), ed.current?.focus())
          }),
          (F[31] = eS),
          (F[32] = p))
        : (p = F[32])
      let eB = ej.tabIndex,
        eN = !ev && !R && "group-hover/slide-count:bg-secondary-ghost-hover"
      ;(F[33] !== eN
        ? ((y = (0, q.A)(
            "pointer-events-none absolute inset-y-0 start-0 rounded-full border border-default bg-surface",
            eN,
          )),
          (F[33] = eN),
          (F[34] = y))
        : (y = F[34]),
        F[35] !== ej.width ? ((_ = { width: ej.width }), (F[35] = ej.width), (F[36] = _)) : (_ = F[36]),
        F[37] !== es ? ((b = es ? { duration: 0 } : et.RH), (F[37] = es), (F[38] = b)) : (b = F[38]),
        F[39] !== y || F[40] !== _ || F[41] !== b
          ? ((x = (0, i.jsx)(Q.P.span, { className: y, animate: _, initial: !1, transition: b })),
            (F[39] = y),
            (F[40] = _),
            (F[41] = b),
            (F[42] = x))
          : (x = F[42]),
        F[43] === Symbol.for("react.memo_cache_sentinel") ? ((v = (0, i.jsx)(K.AdV, {})), (F[43] = v)) : (v = F[43]),
        F[44] !== eg || F[45] !== ev || F[46] !== J
          ? ((S = (0, i.jsx)("span", {
              "aria-hidden": !0,
              className: "invisible col-start-1 row-start-1",
              children: ev ? (0, i.jsx)(eq.Gr, { value: eg }) : (0, i.jsx)(h.A, { ...e$, values: { count: J } }),
            })),
            (F[44] = eg),
            (F[45] = ev),
            (F[46] = J),
            (F[47] = S))
          : (S = F[47]),
        F[48] !== ej.expandedOpacity
          ? ((k = { opacity: ej.expandedOpacity }), (F[48] = ej.expandedOpacity), (F[49] = k))
          : (k = F[49]),
        F[50] !== ej.delay || F[51] !== ew
          ? ((I = { duration: ew, delay: ej.delay }), (F[50] = ej.delay), (F[51] = ew), (F[52] = I))
          : (I = F[52]),
        F[53] !== eb ? ((j = (0, i.jsx)(eq.Gr, { value: eb })), (F[53] = eb), (F[54] = j)) : (j = F[54]),
        F[55] !== k || F[56] !== I || F[57] !== j
          ? ((A = (0, i.jsx)(Q.P.span, {
              className: "col-start-1 row-start-1",
              animate: k,
              initial: !1,
              transition: I,
              "aria-hidden": !0,
              children: j,
            })),
            (F[55] = k),
            (F[56] = I),
            (F[57] = j),
            (F[58] = A))
          : (A = F[58]),
        F[59] !== ej.collapsedOpacity
          ? ((C = { opacity: ej.collapsedOpacity }), (F[59] = ej.collapsedOpacity), (F[60] = C))
          : (C = F[60]),
        F[61] !== ej.delay || F[62] !== ew
          ? ((M = { duration: ew, delay: ej.delay }), (F[61] = ej.delay), (F[62] = ew), (F[63] = M))
          : (M = F[63]),
        F[64] !== J ? ((E = (0, i.jsx)(h.A, { ...e$, values: { count: J } })), (F[64] = J), (F[65] = E)) : (E = F[65]),
        F[66] !== ev || F[67] !== C || F[68] !== M || F[69] !== E
          ? ((B = (0, i.jsx)(Q.P.span, {
              className: "absolute inset-y-0 start-0 whitespace-nowrap",
              animate: C,
              initial: !1,
              transition: M,
              "aria-hidden": ev,
              children: E,
            })),
            (F[66] = ev),
            (F[67] = C),
            (F[68] = M),
            (F[69] = E),
            (F[70] = B))
          : (B = F[70]),
        F[71] !== S || F[72] !== A || F[73] !== B
          ? ((N = (0, i.jsxs)("span", {
              className: "relative flex items-center gap-1.5",
              children: [
                v,
                (0, i.jsxs)("span", { className: "relative grid text-start tabular-nums", children: [S, A, B] }),
              ],
            })),
            (F[71] = S),
            (F[72] = A),
            (F[73] = B),
            (F[74] = N))
          : (N = F[74]),
        F[75] !== ej.tabIndex ||
        F[76] !== ev ||
        F[77] !== f ||
        F[78] !== eM ||
        F[79] !== eE ||
        F[80] !== p ||
        F[81] !== x ||
        F[82] !== N
          ? ((T = (0, i.jsxs)("button", {
              ref: eo,
              className: f,
              "aria-expanded": ev,
              "aria-hidden": eM,
              disabled: eE,
              onClick: p,
              type: "button",
              tabIndex: eB,
              children: [x, N],
            })),
            (F[75] = ej.tabIndex),
            (F[76] = ev),
            (F[77] = f),
            (F[78] = eM),
            (F[79] = eE),
            (F[80] = p),
            (F[81] = x),
            (F[82] = N),
            (F[83] = T))
          : (T = F[83]))
      let eT = !ev,
        eO = !ev
      return (
        F[84] !== n ||
        F[85] !== R ||
        F[86] !== eb ||
        F[87] !== ew ||
        F[88] !== ek ||
        F[89] !== X ||
        F[90] !== en ||
        F[91] !== el ||
        F[92] !== eg ||
        F[93] !== $ ||
        F[94] !== V ||
        F[95] !== z ||
        F[96] !== ev ||
        F[97] !== eS ||
        F[98] !== es ||
        F[99] !== J
          ? ((O =
              ev &&
              (0, i.jsxs)(Q.P.div, {
                className: "relative flex h-full min-w-0 flex-1 items-center gap-2 pe-1.5",
                animate: { opacity: 1 },
                initial: { opacity: 0 },
                exit: { opacity: 0, transition: { duration: ew, delay: 0 } },
                transition: { duration: ew, delay: ew, ease: et.Wu },
                onKeyDownCapture: (e) => {
                  if ("Escape" === e.key) {
                    if ((e.preventDefault(), e.stopPropagation(), en)) return void $?.()
                    ;((0, eU.flushSync)(() => eS(!1)), eo.current?.focus())
                  }
                },
                children: [
                  (0, i.jsxs)(eG.bL, {
                    className: "relative flex h-6 min-w-0 flex-1 touch-none items-center",
                    disabled: !ev || R || en || el,
                    max: eg,
                    min: 1,
                    onValueChange: (e) => {
                      let [t] = e
                      null != t && ex(t)
                    },
                    step: 1,
                    value: [eb],
                    children: [
                      (0, i.jsx)(eG.CC, {
                        className: "relative h-4 grow overflow-hidden rounded-full bg-text/5",
                        children: (0, i.jsx)("span", {
                          className:
                            "pointer-events-none absolute inset-x-2 inset-y-0 flex items-center justify-between",
                          children: Array.from({ length: Math.min(eg, 20) }, eH),
                        }),
                      }),
                      (0, i.jsx)(eG.zi, {
                        ref: ed,
                        "aria-label": X.formatMessage({
                          id: "codex.writingBlock.slides.slideCount.slider",
                          defaultMessage: "Number of presentation slides",
                        }),
                        "aria-valuetext": X.formatMessage(
                          {
                            id: "codex.writingBlock.slides.slideCount.value",
                            defaultMessage: "{count, plural, one {# slide} other {# slides}}",
                          },
                          { count: eb },
                        ),
                        autoFocus: ev,
                        className:
                          "block h-6 w-2 rounded-full border border-default bg-surface shadow-sm transition-transform duration-basic ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring motion-safe:active:scale-110 motion-reduce:transition-none",
                      }),
                    ],
                  }),
                  (0, i.jsxs)(H.$, {
                    "aria-label": n,
                    color: "composerPrimary",
                    disabledAppearance: R || en || el || !ev ? "unchanged" : "dimmed",
                    disabled: el || (en ? null == $ : !ev || R || eb === J),
                    onClick: () => {
                      en
                        ? $?.()
                        : ((ec.current = er.current?.contains(er.current.ownerDocument.activeElement) ?? !1),
                          ei(!0),
                          z?.(!0),
                          V(eb)
                            .finally(() => {
                              ;(0, eU.flushSync)(() => {
                                ;(ei(!1), z?.(!1))
                              })
                            })
                            .then((e) => {
                              e && (es ? ek() : ea(!0))
                            }))
                    },
                    radius: "full",
                    size: "compact",
                    uniform: !0,
                    children: [
                      el &&
                        (0, i.jsx)(Q.P.span, {
                          animate: { opacity: [0, 1, 1] },
                          initial: { opacity: 0 },
                          onAnimationComplete: ek,
                          transition: { duration: 0.3 },
                          children: (0, i.jsx)(K.yIE, {}),
                        }),
                      !el && en && (0, i.jsx)(Y.y, { className: "icon-xs" }),
                      !el && !en && (0, i.jsx)(w.I, { asset: eR.l }),
                    ],
                  }),
                ],
              })),
            (F[84] = n),
            (F[85] = R),
            (F[86] = eb),
            (F[87] = ew),
            (F[88] = ek),
            (F[89] = X),
            (F[90] = en),
            (F[91] = el),
            (F[92] = eg),
            (F[93] = $),
            (F[94] = V),
            (F[95] = z),
            (F[96] = ev),
            (F[97] = eS),
            (F[98] = es),
            (F[99] = J),
            (F[100] = O))
          : (O = F[100]),
        F[101] !== O
          ? ((L = (0, i.jsx)(Z.N, { initial: !1, mode: "popLayout", children: O })), (F[101] = O), (F[102] = L))
          : (L = F[102]),
        F[103] !== eT || F[104] !== eO || F[105] !== L
          ? ((P = (0, i.jsx)("div", { className: "contents", "aria-hidden": eT, inert: eO, children: L })),
            (F[103] = eT),
            (F[104] = eO),
            (F[105] = L),
            (F[106] = P))
          : (P = F[106]),
        F[107] !== en || F[108] !== m || F[109] !== T || F[110] !== P || F[111] !== u
          ? ((D = (0, i.jsxs)("div", { ref: u, className: m, "aria-busy": en, children: [T, P] })),
            (F[107] = en),
            (F[108] = m),
            (F[109] = T),
            (F[110] = P),
            (F[111] = u),
            (F[112] = D))
          : (D = F[112]),
        D
      )
    }
    function eH(e, t) {
      return (0, i.jsx)("span", { "aria-hidden": !0, className: "size-1 shrink-0 rounded-full bg-text/20" }, t)
    }
    let e$ = (0, eq.zR)({
      id: "codex.writingBlock.slides.slideCount.button",
      defaultMessage: "{count, plural, one {# slide} other {# slides}}",
    })
    var eK = n("DT6k"),
      eY = n("Ot7V"),
      eZ = n("NwXu"),
      eQ = n("ripK")
    function eJ(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        p,
        y,
        b = (0, l.c)(52),
        {
          appearance: x,
          content: v,
          isDisabled: w,
          messageId: S,
          onBeforeExport: k,
          renderAsSubmenu: I,
          serverConversationId: j,
          title: A,
          writingBlockIndex: M,
        } = e,
        E = void 0 === x ? "inline" : x,
        N = void 0 !== I && I,
        T = (0, f.gh)(C.u),
        L = (0, W.A)(),
        [P, D] = (0, g.useState)(!1)
      b[0] !== L
        ? ((t = L.formatMessage({ id: "codex.writingBlock.download.label", defaultMessage: "Download" })),
          (b[0] = L),
          (b[1] = t))
        : (t = b[1])
      let F = t,
        R = null != j && null != S && null != M
      b[2] !== v || b[3] !== A
        ? ((n = () => {
            let e = (A ?? "writing-block").replaceAll("/", "-").replaceAll("\\", "-").trim(),
              t = /\.md$/i.test(e) ? e : `${e || "writing-block"}.md`
            ;(0, eQ.W)(new Blob(["function" == typeof v ? v() : v], { type: "text/markdown;charset=utf-8" }), t)
          }),
          (b[2] = v),
          (b[3] = A),
          (b[4] = n))
        : (n = b[4])
      let G = n
      b[5] !== L || b[6] !== S || b[7] !== k || b[8] !== T || b[9] !== j || b[10] !== M
        ? ((a = (e) => {
            null != j &&
              null != S &&
              null != M &&
              (D(!0),
              Promise.resolve(k?.())
                .then(() =>
                  _.Request.safePost("/export_doc/writing_block/file", {
                    requestBody: { conversation_id: j, export_type: e, index: M, message_id: S },
                  }),
                )
                .then(eX)
                .catch(() => {
                  T.get(eC.Id).danger(
                    L.formatMessage({ id: "codex.writingBlock.download.error", defaultMessage: "Download failed" }),
                    { errorAnalytics: { toastId: "codex.writingBlock.download.error" } },
                  )
                })
                .finally(() => D(!1)))
          }),
          (b[5] = L),
          (b[6] = S),
          (b[7] = k),
          (b[8] = T),
          (b[9] = j),
          (b[10] = M),
          (b[11] = a))
        : (a = b[11])
      let U = a,
        q = w || P
      ;(b[12] !== G || b[13] !== N
        ? ((s = (e) => {
            ;(N && e.preventDefault(), G())
          }),
          (b[12] = G),
          (b[13] = N),
          (b[14] = s))
        : (s = b[14]),
        b[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsx)($.ms.ItemIcon, {
              size: "md",
              children: (0, i.jsx)(eZ.B, {
                className: "size-5",
                "aria-hidden": !0,
                fileName: void 0,
                mimeType: "text/markdown",
              }),
            })),
            (o = (0, i.jsx)(h.A, { id: "codex.writingBlock.download.markdown", defaultMessage: "Markdown document" })),
            (b[15] = r),
            (b[16] = o))
          : ((r = b[15]), (o = b[16])),
        b[17] !== q || b[18] !== s
          ? ((d = (0, i.jsxs)($.ms.Item, { disabled: q, onSelect: s, children: [r, o] })),
            (b[17] = q),
            (b[18] = s),
            (b[19] = d))
          : (d = b[19]),
        b[20] !== R || b[21] !== q || b[22] !== U || b[23] !== N
          ? ((c = R
              ? (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsxs)($.ms.Item, {
                      disabled: q,
                      onSelect: (e) => {
                        ;(N && e.preventDefault(), U("pdf"))
                      },
                      children: [
                        (0, i.jsx)($.ms.ItemIcon, {
                          size: "md",
                          children: (0, i.jsx)(eZ.B, {
                            className: "size-5",
                            "aria-hidden": !0,
                            fileName: void 0,
                            mimeType: "application/pdf",
                          }),
                        }),
                        (0, i.jsx)(h.A, { id: "codex.writingBlock.download.pdf", defaultMessage: "PDF document" }),
                      ],
                    }),
                    (0, i.jsxs)($.ms.Item, {
                      disabled: q,
                      onSelect: (e) => {
                        ;(N && e.preventDefault(), U("docx"))
                      },
                      children: [
                        (0, i.jsx)($.ms.ItemIcon, {
                          size: "md",
                          children: (0, i.jsx)(eZ.B, {
                            className: "size-5",
                            "aria-hidden": !0,
                            fileName: void 0,
                            mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                          }),
                        }),
                        (0, i.jsx)(h.A, { id: "codex.writingBlock.download.word", defaultMessage: "Microsoft Word" }),
                      ],
                    }),
                  ],
                })
              : null),
            (b[20] = R),
            (b[21] = q),
            (b[22] = U),
            (b[23] = N),
            (b[24] = c))
          : (c = b[24]),
        b[25] !== c || b[26] !== d
          ? ((u = (0, i.jsxs)(i.Fragment, { children: [d, c] })), (b[25] = c), (b[26] = d), (b[27] = u))
          : (u = b[27]))
      let z = u
      if (N) {
        let e
        if (!R) {
          let e
          return (
            b[28] !== F || b[29] !== G || b[30] !== w
              ? ((e = (0, i.jsx)($.ms.Item, { disabled: w, leftIconAsset: eK.r, onSelect: G, children: F })),
                (b[28] = F),
                (b[29] = G),
                (b[30] = w),
                (b[31] = e))
              : (e = b[31]),
            e
          )
        }
        let t = P ? void 0 : eK.r,
          n = P ? "size-5" : void 0
        return (
          b[32] !== q || b[33] !== F || b[34] !== z || b[35] !== t || b[36] !== n
            ? ((e = (0, i.jsx)($.ms.FlyoutSubmenuItem, {
                ariaLabel: F,
                contentWidth: "menuBounded",
                disabled: q,
                label: F,
                leftIconAsset: t,
                leftIconClassName: n,
                LeftIcon: Y.y,
                children: z,
              })),
              (b[32] = q),
              (b[33] = F),
              (b[34] = z),
              (b[35] = t),
              (b[36] = n),
              (b[37] = e))
            : (e = b[37]),
          e
        )
      }
      let V = R ? void 0 : G
      ;(b[38] !== E || b[39] !== q || b[40] !== F || b[41] !== P || b[42] !== V
        ? ((m =
            "viewer" === E
              ? (0, i.jsx)(B.DW, {
                  "aria-label": F,
                  disabled: q,
                  onClick: V,
                  uniform: !0,
                  children: P ? (0, i.jsx)(Y.y, { className: "size-5" }) : (0, i.jsx)(K.vHO, {}),
                })
              : (0, i.jsx)(H.$, {
                  "aria-label": F,
                  color: "ghostActive",
                  disabled: q,
                  onClick: V,
                  size: "imageToolbar",
                  uniform: !0,
                  children: P ? (0, i.jsx)(Y.y, { className: "size-5" }) : (0, i.jsx)(K.vHO, {}),
                })),
          (b[38] = E),
          (b[39] = q),
          (b[40] = F),
          (b[41] = P),
          (b[42] = V),
          (b[43] = m))
        : (m = b[43]),
        b[44] !== F || b[45] !== m
          ? ((p = (0, i.jsx)(O.m, { sideOffset: 0, content: F, children: m })), (b[44] = F), (b[45] = m), (b[46] = p))
          : (p = b[46]))
      let Z = p
      if (!R) return Z
      let Q = "viewer" === E ? B.OZ : $.Ab
      return (
        b[47] !== Q || b[48] !== Z || b[49] !== q || b[50] !== z
          ? ((y = (0, i.jsx)(Q, {
              align: "end",
              contentWidth: "menuBounded",
              disabled: q,
              triggerButton: Z,
              children: z,
            })),
            (b[47] = Q),
            (b[48] = Z),
            (b[49] = q),
            (b[50] = z),
            (b[51] = y))
          : (y = b[51]),
        y
      )
    }
    function eX(e) {
      ;(0, eY.E0)({ href: e.download_url, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
    }
    var e0 = n("Jaao"),
      e1 = n("AtEl"),
      e2 = n("oo2L"),
      e3 = n("dnet"),
      e5 = n("hsJK"),
      e4 = n("cswZ"),
      e7 = n("etOo")
    function e6(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        f,
        p,
        g,
        y,
        _,
        b,
        x,
        v,
        S,
        k,
        I,
        j,
        A,
        C,
        M,
        E,
        B = (0, l.c)(57),
        { disabled: N, onOpen: T } = e,
        L = void 0 !== N && N,
        P = (0, W.A)()
      B[0] !== P
        ? ((t = P.formatMessage({
            id: "chatgptConversations.writingBlock.email.open.tooltip",
            defaultMessage: "Open in email",
          })),
          (B[0] = P),
          (B[1] = t))
        : (t = B[1])
      let D = t
      B[2] !== P
        ? ((n = P.formatMessage({
            id: "chatgptConversations.writingBlock.email.open.dropdown.ariaLabel",
            defaultMessage: "Open email in app",
          })),
          (B[2] = P),
          (B[3] = n))
        : (n = B[3])
      let F = n
      return (
        B[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, i.jsx)(w.I, { "aria-hidden": !1, asset: e3.f })), (B[4] = a))
          : (a = B[4]),
        B[5] !== L || B[6] !== F
          ? ((s = (0, i.jsx)(H.$, {
              "aria-label": F,
              color: "ghostActive",
              disabled: L,
              size: "imageToolbar",
              uniform: !0,
              children: a,
            })),
            (B[5] = L),
            (B[6] = F),
            (B[7] = s))
          : (s = B[7]),
        B[8] !== D || B[9] !== s
          ? ((r = (0, i.jsx)(O.m, { sideOffset: 0, content: D, children: s })), (B[8] = D), (B[9] = s), (B[10] = r))
          : (r = B[10]),
        B[11] !== P
          ? ((o = P.formatMessage({
              id: "chatgptConversations.writingBlock.email.open.option.gmail.ariaLabel",
              defaultMessage: "Open email using Gmail",
            })),
            (B[11] = P),
            (B[12] = o))
          : (o = B[12]),
        B[13] !== T ? ((d = () => T("gmail")), (B[13] = T), (B[14] = d)) : (d = B[14]),
        B[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, i.jsx)($.ms.ItemIcon, { size: "md", children: (0, i.jsx)(e5.A, { className: "icon-sm" }) })),
            (c = (0, i.jsx)(h.A, {
              id: "chatgptConversations.writingBlock.email.open.option.gmail.label",
              defaultMessage: "Gmail",
            })),
            (B[15] = c),
            (B[16] = u))
          : ((c = B[15]), (u = B[16])),
        B[17] !== o || B[18] !== d
          ? ((m = (0, i.jsxs)($.ms.Item, { "aria-label": o, onSelect: d, children: [u, c] })),
            (B[17] = o),
            (B[18] = d),
            (B[19] = m))
          : (m = B[19]),
        B[20] !== P
          ? ((f = P.formatMessage({
              id: "chatgptConversations.writingBlock.email.open.option.outlook.ariaLabel",
              defaultMessage: "Open email using Outlook",
            })),
            (B[20] = P),
            (B[21] = f))
          : (f = B[21]),
        B[22] !== T ? ((p = () => T("outlook")), (B[22] = T), (B[23] = p)) : (p = B[23]),
        B[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, i.jsx)($.ms.ItemIcon, { size: "md", children: (0, i.jsx)(e7.A, { className: "icon-sm" }) })),
            (y = (0, i.jsx)(h.A, {
              id: "chatgptConversations.writingBlock.email.open.option.outlook.label",
              defaultMessage: "Outlook",
            })),
            (B[24] = g),
            (B[25] = y))
          : ((g = B[24]), (y = B[25])),
        B[26] !== f || B[27] !== p
          ? ((_ = (0, i.jsxs)($.ms.Item, { "aria-label": f, onSelect: p, children: [g, y] })),
            (B[26] = f),
            (B[27] = p),
            (B[28] = _))
          : (_ = B[28]),
        B[29] !== P
          ? ((b = P.formatMessage({
              id: "chatgptConversations.writingBlock.email.open.option.default.ariaLabel",
              defaultMessage: "Open email using default email app",
            })),
            (B[29] = P),
            (B[30] = b))
          : (b = B[30]),
        B[31] !== T ? ((x = () => T("default")), (B[31] = T), (B[32] = x)) : (x = B[32]),
        B[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, i.jsx)($.ms.ItemIcon, { size: "md", children: (0, i.jsx)(e4.A, { className: "icon-sm" }) })),
            (S = (0, i.jsx)(h.A, {
              id: "chatgptConversations.writingBlock.email.open.option.default.label",
              defaultMessage: "Default email app",
            })),
            (B[33] = v),
            (B[34] = S))
          : ((v = B[33]), (S = B[34])),
        B[35] !== b || B[36] !== x
          ? ((k = (0, i.jsxs)($.ms.Item, { "aria-label": b, onSelect: x, children: [v, S] })),
            (B[35] = b),
            (B[36] = x),
            (B[37] = k))
          : (k = B[37]),
        B[38] !== L || B[39] !== m || B[40] !== _ || B[41] !== k || B[42] !== r
          ? ((I = (0, i.jsx)("div", {
              className: "hidden md:block",
              children: (0, i.jsxs)($.Ab, {
                align: "end",
                contentWidth: "menuBounded",
                disabled: L,
                triggerButton: r,
                children: [m, _, k],
              }),
            })),
            (B[38] = L),
            (B[39] = m),
            (B[40] = _),
            (B[41] = k),
            (B[42] = r),
            (B[43] = I))
          : (I = B[43]),
        B[44] !== T ? ((j = () => T("default")), (B[44] = T), (B[45] = j)) : (j = B[45]),
        B[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, i.jsx)(w.I, { "aria-hidden": !1, asset: e3.f })), (B[46] = A))
          : (A = B[46]),
        B[47] !== L || B[48] !== D || B[49] !== j
          ? ((C = (0, i.jsx)(H.$, {
              "aria-label": D,
              color: "ghostActive",
              disabled: L,
              onClick: j,
              size: "imageToolbar",
              uniform: !0,
              children: A,
            })),
            (B[47] = L),
            (B[48] = D),
            (B[49] = j),
            (B[50] = C))
          : (C = B[50]),
        B[51] !== D || B[52] !== C
          ? ((M = (0, i.jsx)("div", {
              className: "md:hidden",
              children: (0, i.jsx)(O.m, { sideOffset: 0, content: D, children: C }),
            })),
            (B[51] = D),
            (B[52] = C),
            (B[53] = M))
          : (M = B[53]),
        B[54] !== I || B[55] !== M
          ? ((E = (0, i.jsxs)(i.Fragment, { children: [I, M] })), (B[54] = I), (B[55] = M), (B[56] = E))
          : (E = B[56]),
        E
      )
    }
    var e8 = n("v2mk")
    let e9 = ["list", "ordered_list"],
      te = { gmail: "https://www.googleapis.com/auth/gmail.modify", outlook: "mail.send" }
    function tt(e) {
      return ti((0, c.o)({ shouldStripDirectives: !0 }).parse(e), e).trim()
    }
    function tn(e) {
      return e instanceof Error ? e.message : void 0
    }
    function ti(e, t) {
      let n = []
      return (
        e.forEach((e) => {
          n.push(
            (function e(t, n) {
              var i, l, a, s
              let r, o, d, c, u, m, f, p, g, h
              return (0, e8.E)(t.type.name, ...e9)
                ? ((i = t),
                  (l = n),
                  (r = []),
                  (o = "number" == typeof i.attrs.startingNumber ? i.attrs.startingNumber : 1),
                  i.forEach((t, n, a) => {
                    let s = "ordered_list" === i.type.name ? `${o + a}. ` : "- ",
                      d = "task_list_item" === t.type.name ? `[${!0 === t.attrs.checked ? "x" : " "}] ` : "",
                      c = " ".repeat(s.length + d.length),
                      u = ""
                    ;(t.forEach((t, n, i) => {
                      let a = e(t, l).replaceAll(
                        "\n",
                        `
${c}`,
                      )
                      if (0 === i) {
                        u = a
                        return
                      }
                      let s = (0, e8.E)(t.type.name, ...e9) ? "\n" : "\n\n"
                      u += `${s}${c}${a}`
                    }),
                      r.push(`${s}${d}${u}`))
                  }),
                  r.join("\n"))
                : t.isTextblock
                  ? ((a = t),
                    (s = n),
                    (m = ""),
                    (f = ""),
                    (p = !1),
                    (g = (e) => {
                      let t = c,
                        n = u
                      ;(null != t &&
                        null != n &&
                        (0 === t || /\s/.test(m[t - 1] ?? "")) &&
                        (null == e || /^\s/.test(e)) &&
                        (m = m.slice(0, t) + m.slice(t + 1, n) + m.slice(n + 1)),
                        (c = void 0),
                        (u = void 0))
                    }),
                    (h = () => {
                      if (null == d) return
                      let e = f === d || d === `mailto:${f}` || d === `http://${f}`
                      ;(e && m.endsWith("<") && (c = m.length - 1),
                        e ? (m += p ? `<${f}>` : f) : (m += `${f} (${d})`),
                        (d = void 0),
                        (f = ""),
                        (p = !1))
                    }),
                    a.descendants((e) => {
                      if ("hard_break" === e.type.name) {
                        ;(h(), g("\n"), (m += "\n"))
                        return
                      }
                      if (!e.isText) return
                      let t = e.text ?? ""
                      null != u && g(t)
                      let n = e.marks.find((e) => "link" === e.type.name)?.attrs.href,
                        i = "string" == typeof n ? n : void 0
                      if (i !== d) {
                        ;(h(), (d = i))
                        let t = e.marks.find((e) => "startend" === e.type.name)?.attrs,
                          n = "number" == typeof t?.start ? t.start : void 0,
                          l = "number" == typeof t?.end ? t.end : void 0
                        p =
                          null != n &&
                          null != l &&
                          "<" === s[n - 1] &&
                          ">" === s[l] &&
                          ((n > 1 && !/\s/.test(s[n - 2] ?? "")) || (l + 1 < s.length && !/\s/.test(s[l + 1] ?? "")))
                      }
                      null == d
                        ? null != c && t.startsWith(">")
                          ? ((u = m.length), (m += t), t.length > 1 && g(t.slice(1)))
                          : ((m += t), (c = void 0))
                        : (f += t)
                    }),
                    h(),
                    g(),
                    m)
                  : ti(t, n)
            })(e, t),
          )
        }),
        n.join("\n\n")
      )
    }
    var tl = n("TDVu"),
      ta = n("T2e4")
    let ts = (0, g.forwardRef)(function (e, t) {
      let n,
        a,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        f,
        p,
        h,
        y,
        _,
        b = (0, l.c)(31)
      b[0] !== e
        ? (({ "aria-disabled": n, className: a, icon: s, label: r, onClick: o, status: c, type: u, ...d } = e),
          (b[0] = e),
          (b[1] = n),
          (b[2] = a),
          (b[3] = s),
          (b[4] = r),
          (b[5] = o),
          (b[6] = d),
          (b[7] = c),
          (b[8] = u))
        : ((n = b[1]), (a = b[2]), (s = b[3]), (r = b[4]), (o = b[5]), (d = b[6]), (c = b[7]), (u = b[8]))
      let x = void 0 === c ? "ready" : c,
        v = void 0 === u ? "button" : u,
        w = "sent" === x,
        S = (0, g.useRef)(null)
      ;(b[9] !== w
        ? ((m = () => {
            let e = S.current
            w && null != e && e.ownerDocument.activeElement === e && e.blur()
          }),
          (f = [w]),
          (b[9] = w),
          (b[10] = m),
          (b[11] = f))
        : ((m = b[10]), (f = b[11])),
        (0, g.useEffect)(m, f))
      let k = !!w || n,
        I = w
          ? "ms-1 flex size-9 cursor-default items-center justify-center rounded-full"
          : "ms-1 flex h-9 items-center rounded-[24px] pe-3 text-sm font-medium hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      b[12] !== a || b[13] !== I ? ((p = (0, q.A)(I, a)), (b[12] = a), (b[13] = I), (b[14] = p)) : (p = b[14])
      let j = w ? tr : o
      b[15] !== t
        ? ((h = (e) => {
            ;((S.current = e), "function" == typeof t ? t(e) : null != t && (t.current = e))
          }),
          (b[15] = t),
          (b[16] = h))
        : (h = b[16])
      let A = w ? -1 : d.tabIndex
      return (
        b[17] !== s || b[18] !== w || b[19] !== r
          ? ((y = w
              ? s
              : (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsx)("span", {
                      className: "flex size-8 shrink-0 items-center justify-center ps-1",
                      children: s,
                    }),
                    (0, i.jsx)("span", { children: r }),
                  ],
                })),
            (b[17] = s),
            (b[18] = w),
            (b[19] = r),
            (b[20] = y))
          : (y = b[20]),
        b[21] !== d ||
        b[22] !== x ||
        b[23] !== A ||
        b[24] !== y ||
        b[25] !== k ||
        b[26] !== p ||
        b[27] !== j ||
        b[28] !== h ||
        b[29] !== v
          ? ((_ = (0, i.jsx)("button", {
              ...d,
              "aria-disabled": k,
              className: p,
              "data-writing-block-email-send-status": x,
              onClick: j,
              ref: h,
              tabIndex: A,
              type: v,
              children: y,
            })),
            (b[21] = d),
            (b[22] = x),
            (b[23] = A),
            (b[24] = y),
            (b[25] = k),
            (b[26] = p),
            (b[27] = j),
            (b[28] = h),
            (b[29] = v),
            (b[30] = _))
          : (_ = b[30]),
        _
      )
    })
    function tr(e) {
      e.preventDefault()
    }
    function to(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d,
        c,
        u = (0, l.c)(56),
        {
          bcc: m,
          cc: f,
          emailSendState: p,
          isPersistedSent: g,
          isLoadingSenderAccounts: y,
          onConnect: _,
          onSend: b,
          onUndoSend: x,
          recipient: v,
          selectedSenderAccount: S,
        } = e,
        k = (0, W.A)()
      if (g || "success_sent" === p.kind) {
        let e, t, n, l
        u[0] !== k
          ? ((e = k.formatMessage({ id: "chatgptConversations.writingBlock.emailSent", defaultMessage: "Sent" })),
            (u[0] = k),
            (u[1] = e))
          : (e = u[1])
        let a = e
        return (
          u[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(w.I, { "aria-hidden": !1, asset: tl.G })), (u[2] = t))
            : (t = u[2]),
          u[3] !== a
            ? ((n = (0, i.jsx)(ts, {
                "aria-label": a,
                className: "border border-transparent bg-text/5 text-default no-drag focus:outline-none",
                icon: t,
                status: "sent",
              })),
              (u[3] = a),
              (u[4] = n))
            : (n = u[4]),
          u[5] !== a || u[6] !== n
            ? ((l = (0, i.jsx)(O.m, { content: a, children: n })), (u[5] = a), (u[6] = n), (u[7] = l))
            : (l = u[7]),
          l
        )
      }
      if ((0, e1.Em)(p)) {
        let e, t
        if ("sending_in_progress" === p.kind && p.undoAvailable) {
          let e, t, n
          u[8] !== k
            ? ((e = k.formatMessage({
                id: "chatgptConversations.writingBlock.emailUndoSend",
                defaultMessage: "Undo send",
              })),
              (u[8] = k),
              (u[9] = e))
            : (e = u[9])
          let l = e
          return (
            u[10] !== p.sendId || u[11] !== x
              ? ((t = () => x(p.sendId)), (u[10] = p.sendId), (u[11] = x), (u[12] = t))
              : (t = u[12]),
            u[13] !== t || u[14] !== l
              ? ((n = (0, i.jsx)(H.$, { color: "secondary", onClick: t, size: "composer", children: l })),
                (u[13] = t),
                (u[14] = l),
                (u[15] = n))
              : (n = u[15]),
            n
          )
        }
        return (
          u[16] !== k
            ? ((e = k.formatMessage({
                id: "chatgptConversations.writingBlock.emailSending",
                defaultMessage: "Sending",
              })),
              (u[16] = k),
              (u[17] = e))
            : (e = u[17]),
          u[18] !== e
            ? ((t = (0, i.jsx)(H.$, { color: "secondary", loading: !0, size: "composer", children: e })),
              (u[18] = e),
              (u[19] = t))
            : (t = u[19]),
          t
        )
      }
      if (y) {
        let e, t
        u[20] !== k
          ? ((e = k.formatMessage({
              id: "chatgptConversations.writingBlock.emailAccountsLoading",
              defaultMessage: "Loading email accounts",
            })),
            (u[20] = k),
            (u[21] = e))
          : (e = u[21])
        let n = e
        return (
          u[22] !== n
            ? ((t = (0, i.jsx)(H.$, { "aria-label": n, color: "secondary", loading: !0, size: "toolbar" })),
              (u[22] = n),
              (u[23] = t))
            : (t = u[23]),
          t
        )
      }
      if (null == S) {
        let e, t
        return (
          u[24] !== k
            ? ((e = k.formatMessage({
                id: "chatgptConversations.writingBlock.emailConnect",
                defaultMessage: "Connect email",
              })),
              (u[24] = k),
              (u[25] = e))
            : (e = u[25]),
          u[26] !== _ || u[27] !== e
            ? ((t = (0, i.jsx)(H.$, { color: "secondary", onClick: _, size: "composer", children: e })),
              (u[26] = _),
              (u[27] = e),
              (u[28] = t))
            : (t = u[28]),
          t
        )
      }
      if (S.needsReconnect) {
        let e, t
        return (
          u[29] !== k
            ? ((e = k.formatMessage({
                id: "chatgptConversations.writingBlock.emailReconnect",
                defaultMessage: "Reconnect email",
              })),
              (u[29] = k),
              (u[30] = e))
            : (e = u[30]),
          u[31] !== _ || u[32] !== e
            ? ((t = (0, i.jsx)(H.$, { color: "secondary", onClick: _, size: "composer", children: e })),
              (u[31] = _),
              (u[32] = e),
              (u[33] = t))
            : (t = u[33]),
          t
        )
      }
      if (u[34] !== m || u[35] !== f || u[36] !== k || u[37] !== v) {
        let e = { to: v, cc: f, bcc: m },
          i = Object.entries(e).find(tc)
        ;((n = (t = !i && Object.values(e).some(td))
          ? void 0
          : k.formatMessage(
              {
                id: "chatgptConversations.writingBlock.recipientHint",
                defaultMessage:
                  "{field, select, to {Check the email addresses in To.} cc {Check the email addresses in Cc.} bcc {Check the email addresses in Bcc.} other {Add at least one valid email recipient before sending.}}",
              },
              { field: i?.[0] ?? "other" },
            )),
          (u[34] = m),
          (u[35] = f),
          (u[36] = k),
          (u[37] = v),
          (u[38] = t),
          (u[39] = n))
      } else ((t = u[38]), (n = u[39]))
      let I = n
      u[40] !== k || u[41] !== S.label
        ? ((a = k.formatMessage(
            { id: "chatgptConversations.writingBlock.emailSendAs", defaultMessage: "Send as {email}" },
            { email: S.label },
          )),
          (u[40] = k),
          (u[41] = S.label),
          (u[42] = a))
        : (a = u[42])
      let j = a,
        A = I ?? j,
        C = !t
      return (
        u[43] !== t || u[44] !== b
          ? ((s = t ? () => b(crypto.randomUUID()) : void 0), (u[43] = t), (u[44] = b), (u[45] = s))
          : (s = u[45]),
        u[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsx)(w.I, { "aria-hidden": !1, asset: ta.S })),
            (o = (0, i.jsx)(h.A, { id: "chatgptConversations.writingBlock.emailSend", defaultMessage: "Send" })),
            (u[46] = r),
            (u[47] = o))
          : ((r = u[46]), (o = u[47])),
        u[48] !== I || u[49] !== j || u[50] !== C || u[51] !== s
          ? ((d = (0, i.jsxs)(H.$, {
              "aria-label": j,
              "aria-description": I,
              color: "primary",
              "aria-disabled": C,
              onClick: s,
              size: "toolbar",
              children: [r, o],
            })),
            (u[48] = I),
            (u[49] = j),
            (u[50] = C),
            (u[51] = s),
            (u[52] = d))
          : (d = u[52]),
        u[53] !== A || u[54] !== d
          ? ((c = (0, i.jsx)(O.m, { content: A, children: d })), (u[53] = A), (u[54] = d), (u[55] = c))
          : (c = u[55]),
        c
      )
    }
    function td(e) {
      return (0, e1.Hi)(e).length > 0
    }
    function tc(e) {
      let [, t] = e
      return (0, e1.Rc)(t)
    }
    var tu = n("jQ7Y")
    function tm(e) {
      let t,
        n,
        a,
        s,
        r = (0, l.c)(17),
        {
          accounts: o,
          chevronIcon: d,
          displayMode: c,
          isDisabled: u,
          isSelectable: m,
          onChange: f,
          onOpenChange: p,
          renderMenu: g,
          selectedAccount: h,
          selectorAriaLabel: y,
          senderLabel: _,
        } = e,
        b = "tokenized" === c && m
      r[0] !== o ||
      r[1] !== d ||
      r[2] !== u ||
      r[3] !== f ||
      r[4] !== p ||
      r[5] !== g ||
      r[6] !== h ||
      r[7] !== y ||
      r[8] !== b
        ? ((t = b
            ? g({
                accounts: o,
                isDisabled: u,
                onChange: f,
                onOpenChange: p,
                selectedAccount: h,
                trigger: (0, i.jsxs)("button", {
                  "aria-label": y,
                  className:
                    "inline-flex min-w-0 items-baseline gap-1 bg-transparent px-0 py-0 text-start leading-8 disabled:cursor-default",
                  disabled: u,
                  type: "button",
                  children: [
                    (0, i.jsx)("span", {
                      className: "truncate text-base leading-8 [color:var(--oai-wb-text-primary)]",
                      children: h.label,
                    }),
                    d,
                  ],
                }),
              })
            : (0, i.jsx)("div", {
                className: "leading-8 break-words [color:var(--oai-wb-text-primary)]",
                children: h.label,
              })),
          (r[0] = o),
          (r[1] = d),
          (r[2] = u),
          (r[3] = f),
          (r[4] = p),
          (r[5] = g),
          (r[6] = h),
          (r[7] = y),
          (r[8] = b),
          (r[9] = t))
        : (t = r[9])
      let x = t
      return (
        r[10] !== _
          ? ((n = (0, i.jsx)("div", { className: "font-medium", children: _ })), (r[10] = _), (r[11] = n))
          : (n = r[11]),
        r[12] !== x
          ? ((a = (0, i.jsx)("div", { className: "min-w-0 flex-1", children: x })), (r[12] = x), (r[13] = a))
          : (a = r[13]),
        r[14] !== n || r[15] !== a
          ? ((s = (0, i.jsxs)("div", { className: "flex items-center gap-2", children: [n, a] })),
            (r[14] = n),
            (r[15] = a),
            (r[16] = s))
          : (s = r[16]),
        s
      )
    }
    function tf(e) {
      let t,
        n,
        a,
        s,
        r = (0, l.c)(13),
        { accounts: o, displayMode: d, isDisabled: c, onChange: u, onOpenChange: m, selectedAccount: f } = e,
        p = (0, W.A)()
      r[0] !== p
        ? ((t = p.formatMessage({
            id: "chatgptConversations.writingBlock.email.sender.selector.ariaLabel",
            defaultMessage: "Select the email account to send from",
          })),
          (r[0] = p),
          (r[1] = t))
        : (t = r[1])
      let g = t
      r[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, i.jsx)(h.A, {
            id: "chatgptConversations.writingBlock.email.sender.field.label",
            defaultMessage: "From",
          })),
          (r[2] = n))
        : (n = r[2])
      let y = n
      r[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, i.jsx)(w.I, { className: "shrink-0 self-center text-default", "aria-hidden": !1, asset: tu.c })),
          (r[3] = a))
        : (a = r[3])
      let _ = o.length > 1
      return (
        r[4] !== o || r[5] !== d || r[6] !== c || r[7] !== u || r[8] !== m || r[9] !== f || r[10] !== g || r[11] !== _
          ? ((s = (0, i.jsx)(tm, {
              accounts: o,
              chevronIcon: a,
              displayMode: d,
              isDisabled: c,
              isSelectable: _,
              onChange: u,
              onOpenChange: m,
              renderMenu: tp,
              selectedAccount: f,
              selectorAriaLabel: g,
              senderLabel: y,
            })),
            (r[4] = o),
            (r[5] = d),
            (r[6] = c),
            (r[7] = u),
            (r[8] = m),
            (r[9] = f),
            (r[10] = g),
            (r[11] = _),
            (r[12] = s))
          : (s = r[12]),
        s
      )
    }
    function tp(e) {
      let { accounts: t, isDisabled: n, onChange: l, onOpenChange: a, selectedAccount: s, trigger: r } = e
      return (0, i.jsx)($.Ab, {
        align: "start",
        contentWidth: "menuBounded",
        disabled: n,
        onOpenChange: a,
        triggerButton: r,
        children: t.map((e) =>
          (0, i.jsxs)(
            $.ms.Item,
            {
              onSelect: () => l(e.id),
              rightIcon: e.id === s.id ? (0, i.jsx)(w.I, { "aria-hidden": !1, asset: tl.G }) : null,
              children: [
                (0, i.jsx)($.ms.ItemIcon, {
                  size: "md",
                  children:
                    "gmail" === e.provider
                      ? (0, i.jsx)(e5.A, { className: "icon-sm" })
                      : (0, i.jsx)(e7.A, { className: "icon-sm" }),
                }),
                e.label,
              ],
            },
            e.id,
          ),
        ),
      })
    }
    var tg = n("RqCy")
    let th = { pollIntervalMs: 1500, pollMaxAttempts: 5 }
    function ty() {
      let e,
        t = { kind: "idle" },
        n = null,
        i = [],
        l = new Set()
      function a(a) {
        for (let s of ((0, e1.Em)(a) ||
          (null != n && "sendId" in t && (i = [n.initialId, t.sendId]), (n = null), clearTimeout(e)),
        (t = a),
        l))
          s()
      }
      async function s(e, i) {
        let { options: l } = e,
          s = t_(l),
          r = await l.transport.unsendEmail({ send_id: i })
        n === e &&
          "sending_in_progress" === t.kind &&
          ("success" === r.status
            ? (s("undo_success", { send_id: i }), a({ kind: "success_unsent" }), l.onSendIdChange?.(null))
            : (s("undo_failed", {
                send_id: i,
                reason_code: "undo_request_error",
                ...(null == r.errorMessage ? {} : { error_message: r.errorMessage }),
              }),
              o(e, i, "active_send", t.unsendExpiresAtMs),
              l.onFailure?.({ kind: "undo_failed" })))
      }
      function r(t, n, i) {
        let l = null == n ? 0 : n - (t.options.now ?? Date.now)()
        l > 0 ? (e = setTimeout(i, l)) : i()
      }
      function o(t, i, l, s = null) {
        n === t &&
          (a({ kind: "polling_final", sendId: i, pollSource: l }),
          r(
            t,
            s,
            () =>
              void (async function t(i, l, s, r) {
                if (n !== i) return
                let { options: o } = i,
                  c = t_(o),
                  u = o.pollingTiming ?? th
                if (r <= u.pollMaxAttempts) {
                  let m = await o.transport.getEmailStatus({ send_id: l })
                  if (n !== i) return
                  if (
                    (c("poll_attempt", {
                      send_id: l,
                      attempt_number: String(r),
                      poll_source: s,
                      request_status: m.requestStatus,
                      ...("success" === m.requestStatus ? { email_status: m.emailStatus } : {}),
                      ...(null == m.errorMessage ? {} : { error_message: m.errorMessage }),
                    }),
                    "success" === m.requestStatus)
                  ) {
                    if ("sent" === m.emailStatus) {
                      ;(c("send_success", { send_id: l }),
                        a({ kind: "idle" }),
                        o.onSendIdChange?.(null),
                        o.markEmailVersionSent?.(m.sentEmail))
                      return
                    }
                    if ("unsent" === m.emailStatus) {
                      ;(c("undo_success", { send_id: l }), a({ kind: "success_unsent" }), o.onSendIdChange?.(null))
                      return
                    }
                    if ("send_failed" === m.emailStatus) return void d(o, l, "poll_status_send_failed", m.errorMessage)
                  }
                  e = setTimeout(() => void t(i, l, s, r + 1), u.pollIntervalMs)
                  return
                }
                d(o, l, "poll_exhausted")
              })(t, i, l, 1),
          ))
      }
      function d(e, t, n, i) {
        ;(t_(e)("send_failed", { send_id: t, reason_code: n, ...(null == i ? {} : { error_message: i }) }),
          a({ kind: "idle" }),
          e.onSendIdChange?.(null),
          e.onFailure?.({ kind: "send_failed", ...(null == i ? {} : { errorMessage: i }) }))
      }
      return {
        sendEmail: function (e, i) {
          let { selectedSenderAccount: l } = i
          i.isAvailable &&
            null != l &&
            !i.emailVersionSent &&
            null == n &&
            (async function (e, i) {
              let l = t_(e),
                d = (t, n) => {
                  ;(l("send_failed", {
                    send_id: i.sendId,
                    sender_provider: i.selectedSenderAccount.provider,
                    sender_link_id: i.selectedSenderAccount.id,
                    reason_code: t,
                    ...(null == n ? {} : { error_message: n }),
                  }),
                    e.onFailure?.({ kind: "send_failed", detail: t, ...(null == n ? {} : { errorMessage: n }) }))
                },
                c = (0, e1.aZ)(i)
              if ("error" === c.status) return void d(c.error, c.errorMessage)
              let { sendId: u, selectedSenderAccount: m } = i,
                f = { options: e, initialId: u }
              ;((n = f), a(i), e.onSendIdChange?.(u, m.id))
              let p = e.monotonicNow ?? (() => ("u" < typeof performance ? Date.now() : performance.now())),
                g = p(),
                h = await e.transport.sendEmail(c.request)
              if (n !== f || "sending_in_progress" !== t.kind) return
              if ("error" === h.status) {
                ;(a({ kind: "idle" }), e.onSendIdChange?.(null), d("send_request_error", h.errorMessage))
                return
              }
              let y = (e.now ?? Date.now)(),
                _ = h.data.sendId,
                b = Date.parse(h.data.unsendExpiresAt)
              if (
                (l("send_response_received", {
                  send_id: _,
                  send_request_elapsed_ms: String(Math.round(p() - g)),
                  unsend_expires_at: h.data.unsendExpiresAt,
                  unsend_expires_at_ms: String(Math.round(b)),
                  undo_remaining_ms: String(Math.round(b - y)),
                  client_now_ms: String(y),
                }),
                _ !== i.clientSendId &&
                  l("send_id_mismatch", {
                    send_id: i.sendId,
                    reason_code: "send_id_mismatch_client_vs_server",
                    client_send_id: i.clientSendId,
                    server_send_id: _,
                  }),
                !Number.isFinite(b) || b <= y)
              ) {
                ;(t.undoRequested && e.onFailure?.({ kind: "undo_failed" }), o(f, _, "active_send"))
                return
              }
              let x = t.undoRequested
              ;(a({ ...t, sendId: _, undoAvailable: !0, undoRequestInFlight: x, unsendExpiresAtMs: b }),
                e.onSendIdChange?.(_, i.selectedSenderAccount.id),
                n === f && t.undoRequestInFlight === x && (x ? s(f, _) : r(f, b, () => o(f, _, "active_send"))))
            })(i, {
              kind: "sending_in_progress",
              clientSendId: e,
              sendId: e,
              undoRequested: !1,
              undoAvailable: !1,
              undoRequestInFlight: !1,
              unsendExpiresAtMs: null,
              selectedSenderAccount: l,
              recipient: i.recipient,
              cc: i.cc,
              bcc: i.bcc,
              subject: i.subject,
              body: i.body,
              sourceId: i.sourceId,
              sourceType: i.sourceType,
              emailAction: i.emailAction,
            })
        },
        undoEmailSend: function (i, l) {
          let r = t_(l)
          if (!l.isAvailable) return
          let o = t,
            d = (l.now ?? Date.now)()
          if (
            (r("undo_clicked", {
              send_id: i,
              client_now_ms: String(d),
              document_visibility_state: l.getVisibilityState?.() ?? "unknown",
              undo_available: "sending_in_progress" === o.kind ? String(o.undoAvailable) : "false",
              unsend_expires_at_ms:
                "sending_in_progress" === o.kind && null != o.unsendExpiresAtMs
                  ? String(Math.round(o.unsendExpiresAtMs))
                  : "unknown",
              undo_remaining_ms:
                "sending_in_progress" === o.kind && null != o.unsendExpiresAtMs
                  ? String(Math.round(o.unsendExpiresAtMs - d))
                  : "unknown",
            }),
            "polling_final" === o.kind)
          ) {
            ;(r("undo_failed", { send_id: i, reason_code: "undo_not_allowed_in_polling_final" }),
              l.onFailure?.({ kind: "undo_failed" }))
            return
          }
          if ("sending_in_progress" !== o.kind) {
            ;(r("undo_failed", { send_id: i, reason_code: "undo_not_in_progress_state" }),
              l.onFailure?.({ kind: "undo_failed" }))
            return
          }
          if (o.sendId !== i) {
            ;(r("undo_failed", { send_id: o.sendId, reason_code: "undo_send_id_mismatch" }),
              l.onFailure?.({ kind: "undo_failed" }))
            return
          }
          if (o.undoRequestInFlight) return
          let c = n
          null != c &&
            (clearTimeout(e),
            a({ ...o, undoRequested: !0, undoRequestInFlight: o.undoAvailable }),
            o.undoAvailable && s(c, i))
        },
        resume: function (e) {
          if (
            !e.isAvailable ||
            e.emailVersionSent ||
            null == e.initialSendId ||
            i.includes(e.initialSendId) ||
            null != n
          )
            return
          let t = { options: e, initialId: e.initialSendId }
          ;((n = t), o(t, e.initialSendId, "initial_send_id"))
        },
        getState: () => t,
        subscribe: (e) => (
          l.add(e),
          () => {
            l.delete(e)
          }
        ),
        dispose() {
          ;(clearTimeout(e), (n = null), (i = []), (t = { kind: "idle" }))
        },
      }
    }
    function t_(e) {
      return (t, n) => e.onEvent?.({ name: t, metadata: n })
    }
    function tb(e) {
      let t = e.current,
        n = () => (e.current.session === t.session ? e.current : t)
      return {
        ...t,
        onSendIdChange: (...e) => n().onSendIdChange?.(...e),
        markEmailVersionSent: (...e) => n().markEmailVersionSent?.(...e),
        onFailure: (e) => n().onFailure?.(e),
        onEvent: (e) => n().onEvent?.(e),
      }
    }
    var tx = n("rvFo"),
      tv = n("GEsy")
    let tw = []
    var tS = n("rK5r"),
      tk = n("Sbyb"),
      tI = n("pDRe")
    let tj = "connector_c0f748249d6a42aea4b00fd375570ded",
      tA = ["chatgpt", "writing-block-email-accounts"],
      tC = (0, f.RD)(C.u, ({ get: e }) => ({
        ...(0, tI.zh)({
          accountId: e(V.chatGptAuthenticatedAccountId$),
          userId: e(V.chatGptAuthenticatedUserId$),
          connectorIds: [tj],
        }),
        select: ([e]) => null != e && "DISABLED_BY_ADMIN" !== e.status,
      })),
      tM = "connector_2128aebfecb84f64a069897515042a44",
      tE = "connector_4aaab2856305417b993eca9a216aaf6e",
      tB = (0, tg.T1)(
        C.u,
        (e, { signal: t }) => {
          if (null == e) return
          let n = ty(),
            i = t(!1, { retainOnWrite: (e) => e })
          return (
            n.subscribe(() => {
              i.set((0, e1.Em)(n.getState()))
            }),
            n
          )
        },
        { autoDispose: !0 },
      )
    async function tN(e) {
      return (
        await _.Request.safeGet("/aip/connectors/{connector_id}", {
          surface: "writing_blocks",
          additionalHeaders: { "OAI-Product-Sku": "CODEX" },
          parameters: { path: { connector_id: e }, query: { include_actions: !0 } },
        })
      ).actions.some((e) => "send_email" === e.name.trim().toLowerCase() && !1 !== e.is_enabled)
    }
    var tT = n("hdtQ"),
      tO = n("zLIa"),
      tL = n("OMIV")
    let tP = (0, el.m3)("1594900112-hidden-until", null)
    function tD(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        p,
        y,
        b,
        x,
        v,
        S,
        k,
        I,
        j,
        A,
        M = (0, l.c)(42),
        {
          initialFeedbackText: E,
          initialOpen: B,
          messageId: N,
          serverConversationId: T,
          userEditedWritingBlock: O,
          writingBlockId: L,
        } = e,
        P = (0, f.gh)(C.u),
        D = (0, W.A)(),
        F = (0, f._U)(tL.JW, "1594900112"),
        R = (0, f.Ul)(tP),
        [G] = (0, g.useState)(tR),
        [U, q] = (0, g.useState)(void 0 === E ? "" : E),
        [z, V] = (0, g.useState)(void 0 !== B && B),
        K = (0, g.useRef)(null)
      if (
        (M[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => () => {
              null != K.current && clearTimeout(K.current)
            }),
            (n = []),
            (M[0] = t),
            (M[1] = n))
          : ((t = M[0]), (n = M[1])),
        (0, g.useEffect)(t, n),
        !F || (null != R && R > G))
      )
        return null
      ;(M[2] !== D
        ? ((a = D.formatMessage({ id: "codex.writingBlock.feedback.trigger", defaultMessage: "What is this?" })),
          (M[2] = D),
          (M[3] = a))
        : (a = M[3]),
        M[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = () => {
              K.current = setTimeout(() => V(!0), 500)
            }),
            (r = () => {
              null != K.current && (clearTimeout(K.current), (K.current = null))
            }),
            (o = (0, i.jsx)(h.A, {
              id: "codex.writingBlock.feedback.visibleTrigger",
              defaultMessage: "What is this?",
            })),
            (d = (0, i.jsx)(w.I, { asset: tT.c })),
            (M[4] = s),
            (M[5] = r),
            (M[6] = o),
            (M[7] = d))
          : ((s = M[4]), (r = M[5]), (o = M[6]), (d = M[7])),
        M[8] !== a
          ? ((c = (0, i.jsxs)(H.$, {
              "aria-label": a,
              color: "ghost",
              size: "compact",
              onMouseEnter: s,
              onMouseLeave: r,
              children: [o, d],
            })),
            (M[8] = a),
            (M[9] = c))
          : (c = M[9]),
        M[10] !== U || M[11] !== D || M[12] !== N || M[13] !== P || M[14] !== T || M[15] !== O || M[16] !== L
          ? ((u = (e) => {
              e.preventDefault()
              let t = U.trim()
              t &&
                (_.Request.safePost("/conversation/message/writing-blocks/feedback", {
                  requestBody: {
                    conversation_id: T,
                    feedback: t,
                    message_id: N,
                    user_edited_writing_block: O,
                    writing_block_id: L,
                  },
                }).catch(tF),
                P.get(eC.Id).success(
                  D.formatMessage({
                    id: "codex.writingBlock.feedback.submitted",
                    defaultMessage: "Your feedback has been submitted",
                  }),
                ),
                P.set(tP, Date.now() + 6048e5),
                q(""),
                V(!1))
            }),
            (M[10] = U),
            (M[11] = D),
            (M[12] = N),
            (M[13] = P),
            (M[14] = T),
            (M[15] = O),
            (M[16] = L),
            (M[17] = u))
          : (u = M[17]),
        M[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, i.jsx)("div", {
              className: "text-sm font-semibold text-default",
              children: (0, i.jsx)(h.A, {
                id: "codex.writingBlock.feedback.title",
                defaultMessage: "This is a writing block, a new feature we\u2019re testing",
              }),
            })),
            (M[18] = m))
          : (m = M[18]),
        M[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)("div", {
              className: "text-xs text-secondary",
              children: (0, i.jsx)(h.A, {
                id: "codex.writingBlock.feedback.description",
                defaultMessage:
                  "Tell us what\u2019s working and what\u2019s not. The more specific the feedback, the better",
              }),
            })),
            (M[19] = p))
          : (p = M[19]),
        M[20] !== D
          ? ((y = D.formatMessage({
              id: "codex.writingBlock.feedback.inputLabel",
              defaultMessage: "Additional feedback",
            })),
            (M[20] = D),
            (M[21] = y))
          : (y = M[21]),
        M[22] !== D
          ? ((b = D.formatMessage({
              id: "codex.writingBlock.feedback.placeholder",
              defaultMessage: "What did you like or dislike?",
            })),
            (M[22] = D),
            (M[23] = b))
          : (b = M[23]),
        M[24] === Symbol.for("react.memo_cache_sentinel") ? ((x = (e) => q(e.target.value)), (M[24] = x)) : (x = M[24]),
        M[25] !== U || M[26] !== y || M[27] !== b
          ? ((v = (0, i.jsx)(tO.TM, {
              "aria-label": y,
              autoFocus: !0,
              name: "writing-block-feedback",
              placeholder: b,
              rows: 3,
              value: U,
              onChange: x,
            })),
            (M[25] = U),
            (M[26] = y),
            (M[27] = b),
            (M[28] = v))
          : (v = M[28]),
        M[29] !== U ? ((S = U.trim()), (M[29] = U), (M[30] = S)) : (S = M[30]))
      let Y = 0 === S.length
      return (
        M[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, i.jsx)(h.A, { id: "codex.writingBlock.feedback.submit", defaultMessage: "Share feedback" })),
            (M[31] = k))
          : (k = M[31]),
        M[32] !== Y
          ? ((I = (0, i.jsx)(H.$, { disabled: Y, size: "compact", type: "submit", children: k })),
            (M[32] = Y),
            (M[33] = I))
          : (I = M[33]),
        M[34] !== u || M[35] !== v || M[36] !== I
          ? ((j = (0, i.jsxs)("form", { className: "flex flex-col gap-3 p-2", onSubmit: u, children: [m, p, v, I] })),
            (M[34] = u),
            (M[35] = v),
            (M[36] = I),
            (M[37] = j))
          : (j = M[37]),
        M[38] !== z || M[39] !== c || M[40] !== j
          ? ((A = (0, i.jsx)("div", {
              className: "flex justify-end px-3",
              children: (0, i.jsx)($.Ab, {
                align: "end",
                contentWidth: "menuBounded",
                onOpenChange: V,
                open: z,
                triggerButton: c,
                children: j,
              }),
            })),
            (M[38] = z),
            (M[39] = c),
            (M[40] = j),
            (M[41] = A))
          : (A = M[41]),
        A
      )
    }
    function tF() {}
    function tR() {
      return Date.now()
    }
    var tG = n("D1oM")
    function tU(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        d,
        c,
        f = (0, l.c)(26),
        {
          ineligibilityReason: p,
          isDisabled: h,
          metadata: _,
          onSetup: b,
          onRender: x,
          onFollowupClick: v,
          onSelect: w,
        } = e,
        [S, k] = (0, g.useState)(!1),
        [I, j] = (0, g.useState)(!1),
        A = (0, ee.I)(),
        C = (0, u.o)(_),
        M = (0, W.A)(),
        E = (0, g.useContext)(y.Gc),
        B = null != b
      ;(f[0] !== E || f[1] !== x || f[2] !== B
        ? ((t = () => {
            E && x?.(B)
          }),
          (n = [E, x, B]),
          (f[0] = E),
          (f[1] = x),
          (f[2] = B),
          (f[3] = t),
          (f[4] = n))
        : ((t = f[3]), (n = f[4])),
        (0, g.useEffect)(t, n))
      let N = h || S
      if (null != p || I || null == w || (!B && (0 === C.length || (0, m._F)(_)))) return null
      let T = Q.P
      ;(f[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = { height: "auto", opacity: 1, y: 0 }), (f[5] = a))
        : (a = f[5]),
        f[6] !== A ? ((s = !A && { height: 0, opacity: 0, y: -8 }), (f[6] = A), (f[7] = s)) : (s = f[7]))
      let O = 0.2 * !A
      f[8] !== O ? ((r = { duration: O, ease: "easeOut" }), (f[8] = O), (f[9] = r)) : (r = f[9])
      let L = tG.U,
        P = B
          ? [
              {
                key: "setup",
                label: M.formatMessage({ id: "writingStyle.setupBlock", defaultMessage: "Set up your writing style" }),
              },
            ]
          : C.map(tq)
      return (
        f[10] !== v || f[11] !== w || f[12] !== b || f[13] !== C
          ? ((o = (e) => {
              b
                ? b()
                : (v?.(e + 1, C.length),
                  k(!0),
                  w(C[e].prompt).then((e) => {
                    ;(k(!1), e && j(!0))
                  }))
            }),
            (f[10] = v),
            (f[11] = w),
            (f[12] = b),
            (f[13] = C),
            (f[14] = o))
          : (o = f[14]),
        f[15] !== L || f[16] !== N || f[17] !== P || f[18] !== o
          ? ((d = (0, i.jsx)("div", {
              className:
                "relative min-w-0 px-3 text-base leading-relaxed sm:rounded-b-3xl sm:bg-secondary-soft-alpha sm:pt-4.5 sm:pb-2.5",
              children: (0, i.jsx)(L, { layout: "responsive", suggestions: P, disabled: N, onSelect: o }),
            })),
            (f[15] = L),
            (f[16] = N),
            (f[17] = P),
            (f[18] = o),
            (f[19] = d))
          : (d = f[19]),
        f[20] !== d || f[21] !== T.div || f[22] !== a || f[23] !== s || f[24] !== r
          ? ((c = (0, i.jsx)(T.div, {
              className: "relative mb-4 min-w-0 overflow-visible px-3 sm:-mt-6 sm:overflow-hidden",
              animate: a,
              initial: s,
              transition: r,
              children: d,
            })),
            (f[20] = d),
            (f[21] = T.div),
            (f[22] = a),
            (f[23] = s),
            (f[24] = r),
            (f[25] = c))
          : (c = f[25]),
        c
      )
    }
    function tq(e) {
      let { sourceIndex: t, title: n } = e
      return { key: t, label: n }
    }
    var tW = n("vQRL")
    let tz = (0, S._)(a.DP, { fallback: ({ render: e }) => e(), errorFallback: ({ render: e }) => e() })
    function tV(e) {
      let t,
        n,
        a,
        b,
        S,
        O,
        L,
        P,
        D,
        F,
        R,
        q,
        z,
        V,
        H,
        $,
        K,
        Y,
        Z,
        Q,
        J,
        X = (0, l.c)(295),
        {
          conversationId: ee,
          context: et,
          editorKey: en,
          emailMetadata: ei,
          serverConversationId: el,
          enableAiTools: ea,
          isExpanded: es,
          isReadOnly: er,
          librarySaveControls: eo,
          isStreaming: ed,
          messageId: ec,
          copyTurnToClipboardMessageId: eu,
          onBeforeDocumentExport: em,
          onAskForChanges: ef,
          onEmailMetadataChange: ep,
          onOpenVersionHistory: eg,
          onSuggestedFollowup: eh,
          renderFrame: ey,
          showMagicEditAction: e_,
          suppressCopyTurnToClipboardAnalytics: eb,
          suggestedFollowupIneligibilityReason: ev,
          title: ew,
          userEditedWritingBlock: eS,
          variant: ek,
          writingBlockId: eI,
          writingBlockIndex: ej,
        } = e,
        eA = void 0 !== es && es,
        eM = void 0 !== er && er,
        eE = void 0 === eu ? ec : eu,
        eB = void 0 !== e_ && e_,
        eN = void 0 !== eS && eS,
        eT = (0, f.gh)(C.u),
        eO = (0, g.useContext)(y.Gc),
        eL = (0, g.useRef)(null),
        eD = el ?? ee
      ;(X[0] !== eD || X[1] !== ed || X[2] !== eO || X[3] !== eT || X[4] !== ek || X[5] !== eI
        ? ((t = () => {
            let e = eL.current
            if ("slides" === ek && eO && !ed && null != e && null != eD && null != eI) {
              var t, n
              let i, l, a, s, r, d
              return (
                (t = e),
                (n = () => {
                  ;(0, A.yy)(eT, o.kD, { conversationId: eD, writingBlockId: eI })
                }),
                (i = t.ownerDocument),
                (l = !1),
                (a = !1),
                (s = () => {
                  ;((a = !0), d.disconnect(), i.removeEventListener("visibilitychange", r))
                }),
                (r = () => {
                  !a && l && "visible" === i.visibilityState && t.isConnected && (s(), n())
                }),
                (d = new IntersectionObserver((e) => {
                  ;((l = e.some((e) => e.isIntersecting)), r())
                })).observe(t),
                i.addEventListener("visibilitychange", r),
                s
              )
            }
          }),
          (n = [eD, ed, eO, eT, ek, eI]),
          (X[0] = eD),
          (X[1] = ed),
          (X[2] = eO),
          (X[3] = eT),
          (X[4] = ek),
          (X[5] = eI),
          (X[6] = t),
          (X[7] = n))
        : ((t = X[6]), (n = X[7])),
        (0, g.useEffect)(t, n))
      let eR = (0, k.Tq)(),
        eG = (0, M.Ou)("3737772469")
      X[8] === Symbol.for("react.memo_cache_sentinel") ? ((a = { disableExposureLog: !0 }), (X[8] = a)) : (a = X[8])
      let eU = (0, M.Ou)("3408900824", a),
        eq = (0, f.Ul)(j.x2),
        eW = (0, M.Zj)("3220935388") || eG.get("inline_header_library_enabled", !1),
        ez = (0, f.Ul)(I.$7),
        eH = (0, g.useRef)(null),
        e$ = (0, g.useRef)(void 0)
      ;(X[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((S = () => () => e$.current?.()), (b = []), (X[9] = b), (X[10] = S))
        : ((b = X[9]), (S = X[10])),
        (0, g.useEffect)(S, b))
      let [eK, eZ] = (0, g.useState)(!1),
        [eQ, eX] = (0, g.useState)(!1),
        { renderView: e3, state: e5 } = et,
        e4 = null != en && !ed && !eM
      ;(X[11] !== ec || X[12] !== eT || X[13] !== el
        ? ((O = (e) => {
            null != el && null != ec && (0, A.yy)(eT, r.Aws, { conversationId: el, messageId: ec, provider: e })
          }),
          (X[11] = ec),
          (X[12] = eT),
          (X[13] = el),
          (X[14] = O))
        : (O = X[14]),
        X[15] !== en ||
        X[16] !== ei ||
        X[17] !== e4 ||
        X[18] !== ep ||
        X[19] !== e5.displayedContent ||
        X[20] !== O ||
        X[21] !== ek ||
        X[22] !== eI
          ? ((L = {
              bodyMarkdown: e5.displayedContent,
              editorKey: en,
              emailMetadata: ei,
              isPersistedAndComplete: e4,
              onEmailMetadataChange: ep,
              onOpenEmail: O,
              variant: ek,
              writingBlockId: eI,
            }),
            (X[15] = en),
            (X[16] = ei),
            (X[17] = e4),
            (X[18] = ep),
            (X[19] = e5.displayedContent),
            (X[20] = O),
            (X[21] = ek),
            (X[22] = eI),
            (X[23] = L))
          : (L = X[23]))
      let e7 = (function (e) {
          let t,
            n,
            a,
            s,
            r,
            o,
            d,
            c,
            u,
            m,
            f = (0, l.c)(62),
            {
              bodyMarkdown: h,
              editorKey: y,
              emailMetadata: b,
              isPersistedAndComplete: x,
              onEmailMetadataChange: v,
              onOpenEmail: S,
              variant: k,
              writingBlockId: I,
            } = e,
            j = b?.bcc ?? "",
            A = b?.cc ?? "",
            M = b?.recipient ?? "",
            B = b?.subject ?? "",
            N = b?.writingBlockMetadata,
            T = "email" === k,
            O = T ? y : void 0,
            L = T && x,
            P = T ? I : void 0
          f[0] !== j ||
          f[1] !== h ||
          f[2] !== A ||
          f[3] !== N ||
          f[4] !== v ||
          f[5] !== M ||
          f[6] !== B ||
          f[7] !== O ||
          f[8] !== L ||
          f[9] !== P
            ? ((t = {
                bcc: j,
                bodyMarkdown: h,
                cc: A,
                editorKey: O,
                enabled: L,
                metadata: N,
                onMetadataChange: v,
                recipient: M,
                subject: B,
                writingBlockId: P,
              }),
              (f[0] = j),
              (f[1] = h),
              (f[2] = A),
              (f[3] = N),
              (f[4] = v),
              (f[5] = M),
              (f[6] = B),
              (f[7] = O),
              (f[8] = L),
              (f[9] = P),
              (f[10] = t))
            : (t = f[10])
          let {
            connectContactsPrompt: D,
            emailAccounts: F,
            emailSendState: R,
            getContactsForQuery: q,
            isLoadingSenderAccounts: z,
            searchContacts: V,
            selectedSenderAccount: H,
            selectSenderAccount: $,
            sendEmail: K,
            undoEmailSend: Y,
          } = (function ({
            bcc: e,
            bodyMarkdown: t,
            cc: n,
            editorKey: a,
            enabled: s,
            metadata: r,
            onMetadataChange: o,
            recipient: d,
            subject: c,
            writingBlockId: u,
          }) {
            var m
            let f,
              h,
              y,
              b,
              x = (0, W.A)(),
              v = (0, tg.gh)(C.u),
              { data: S, isLoading: k } = (0, U.I)({
                queryKey: tA,
                queryFn: async () => {
                  var e
                  let [t, n, i] = await Promise.all([
                      _.Request.safePost("/aip/connectors/links/list_accessible", {
                        surface: "writing_blocks",
                        requestBody: { principals: [], link_refresh_strategy: "BLOCKING" },
                      }),
                      tN(tM).catch(() => !1),
                      tN(tE).catch(() => !1),
                    ]),
                    l = n
                      ? t.links.filter((e) => e.connector_id === tM).map((e) => ({ link: e, provider: "gmail" }))
                      : [],
                    a = i
                      ? t.links.filter((e) => e.connector_id === tE).map((e) => ({ link: e, provider: "outlook" }))
                      : []
                  return {
                    contactsLinks: t.links.filter((e) => e.connector_id === tj),
                    emailAccounts:
                      ((e = [...l, ...a]),
                      (0, e1.GF)(
                        e.flatMap(({ link: e, provider: t }) =>
                          null != e && e.scopes.some((e) => e.trim().toLowerCase() === te[t])
                            ? [
                                {
                                  link: {
                                    id: e.id,
                                    name: e.name,
                                    ownerEmail: e.owner_profile?.email,
                                    ownerName: e.owner_profile?.name,
                                  },
                                  needsReconnect: "REAUTH_REQUIRED" === e.auth_status,
                                  provider: t,
                                },
                              ]
                            : [],
                        ),
                      )),
                  }
                },
                enabled: s,
                retry: !1,
                staleTime: tx.D.FIVE_MINUTES,
              }),
              I = (0, e1.fZ)(r),
              j = (0, e1.E3)(r),
              A = (0, e1.w)(r),
              M = (0, e1.Uj)(r),
              B = S?.emailAccounts.filter((e) => null == M || e.provider === M.provider),
              N = B?.find((e) => e.id === A) ?? B?.[0],
              T = (0, E.K)((e) => {
                o?.(e)
              }),
              O = (0, E.K)((e) => {
                T({ [e1.ry]: e })
              }),
              L = (0, e0.m1)(
                (S?.contactsLinks ?? []).map((e) => ({ id: e.id, ownerEmail: e.owner_profile?.email })),
                N,
              ),
              { getContactsForQuery: P, searchContacts: D } = (function (e) {
                let t,
                  n,
                  i,
                  a,
                  s,
                  r,
                  o,
                  d = (0, l.c)(23),
                  { contactsLinkId: c, enabled: u } = e,
                  [m, f] = (0, g.useState)("")
                d[0] !== m ? ((t = m.trim()), (d[0] = m), (d[1] = t)) : (t = d[1])
                let p = t,
                  h = (0, tv.o)(p, 200)
                d[2] !== c || d[3] !== h || d[4] !== u
                  ? ((n = u && null != c && h.length > 0 && !(0, e0.SW)(h)),
                    (d[2] = c),
                    (d[3] = h),
                    (d[4] = u),
                    (d[5] = n))
                  : (n = d[5])
                let y = n
                ;(d[6] !== c || d[7] !== h
                  ? ((i =
                      null == c
                        ? G.hT
                        : () =>
                            (async function (e, t) {
                              let n = await _.Request.safePost("/aip/connectors/google_contacts/search_contacts", {
                                surface: "writing_blocks",
                                requestBody: { limit: 10, link_id: e, query: t },
                              })
                              return (0, e0.jy)(n.contacts)
                            })(c, h)),
                    (d[6] = c),
                    (d[7] = h),
                    (d[8] = i))
                  : (i = d[8]),
                  d[9] !== c || d[10] !== h
                    ? ((a = ["chatgpt", "writing-block-email-contacts", c, h]), (d[9] = c), (d[10] = h), (d[11] = a))
                    : (a = d[11]),
                  d[12] !== y || d[13] !== i || d[14] !== a
                    ? ((s = { enabled: y, queryFn: i, queryKey: a, retry: !1, staleTime: tx.D.FIVE_MINUTES }),
                      (d[12] = y),
                      (d[13] = i),
                      (d[14] = a),
                      (d[15] = s))
                    : (s = d[15]))
                let { data: b } = (0, U.I)(s)
                d[16] === Symbol.for("react.memo_cache_sentinel")
                  ? ((r = (e) => {
                      f(e)
                    }),
                    (d[16] = r))
                  : (r = d[16])
                let x = r
                return (
                  d[17] !== b || d[18] !== c || d[19] !== h || d[20] !== u || d[21] !== p
                    ? ((o = {
                        getContactsForQuery: (e) => {
                          let t = e.trim()
                          return u && null != c && t.length > 0 && t === p && h === p && !(0, e0.SW)(t) ? (b ?? tw) : tw
                        },
                        searchContacts: x,
                      }),
                      (d[17] = b),
                      (d[18] = c),
                      (d[19] = h),
                      (d[20] = u),
                      (d[21] = p),
                      (d[22] = o))
                    : (o = d[22]),
                  o
                )
              })({ contactsLinkId: L, enabled: s }),
              [F, R] = (0, g.useState)(null),
              q = s && F !== u && null == L && N?.provider === "gmail" && !N.needsReconnect && !!N.ownerEmail?.trim(),
              z = (0, tg.Ss)(q ? tC : null)?.data,
              V = (0, E.K)((e) => {
                v.get(eC.Id).danger(
                  "undo_failed" === e.kind
                    ? x.formatMessage({
                        id: "chatgptConversations.writingBlock.emailUndoFailed",
                        defaultMessage: "Couldn't undo sending this email",
                      })
                    : x.formatMessage({
                        id: "chatgptConversations.writingBlock.emailSendFailed",
                        defaultMessage: "Couldn't send this email",
                      }),
                  {
                    errorAnalytics: {
                      toastId:
                        "undo_failed" === e.kind ||
                        "invalid_recipients" === e.detail ||
                        "missing_recipients" === e.detail
                          ? "useChatgptWritingBlockEmailSend.handleFailure"
                          : "writing_blocks_email_send_failure",
                    },
                  },
                )
              }),
              {
                sendEmail: H,
                state: $,
                undoEmailSend: K,
              } = ((m = {
                session: (0, tg.uO)(tB, a),
                isAvailable: s && (null != N || null != I),
                selectedSenderAccount: N,
                recipient: d,
                cc: n,
                bcc: e,
                subject: c,
                body: s ? tt(t) : "",
                emailVersionSent: j,
                initialSendId: I,
                transport: {
                  async sendEmail(e) {
                    try {
                      let t = await _.Request.safePost("/aip/connectors/email/send_email", {
                        surface: "writing_blocks",
                        requestBody: e,
                      })
                      return { status: "success", data: { sendId: t.send_id, unsendExpiresAt: t.unsend_expires_at } }
                    } catch (e) {
                      return { status: "error", errorMessage: tn(e) }
                    }
                  },
                  async unsendEmail(e) {
                    try {
                      return (
                        await _.Request.safePost("/aip/connectors/email/unsend_email", {
                          surface: "writing_blocks",
                          requestBody: e,
                        }),
                        { status: "success" }
                      )
                    } catch (e) {
                      return { status: "error", errorMessage: tn(e) }
                    }
                  },
                  async getEmailStatus(e) {
                    try {
                      let t = await _.Request.safePost("/aip/connectors/email/send_email_status", {
                        surface: "writing_blocks",
                        requestBody: e,
                      })
                      return {
                        requestStatus: "success",
                        emailStatus: t.status,
                        errorMessage: t.error_message ?? void 0,
                      }
                    } catch (e) {
                      return { requestStatus: "error", errorMessage: tn(e) }
                    }
                  },
                },
                sourceId: u,
                sourceType: null == u ? void 0 : "email_writing_block",
                emailAction: M,
                markEmailVersionSent: () => {
                  T({ isSent: !0, [e1.te]: null })
                },
                onSendIdChange: (e, t) => {
                  T({ [e1.te]: e, ...(null == t ? {} : { [e1.ry]: t }) })
                },
                onFailure: V,
                getVisibilityState: () => document.visibilityState,
              }),
              ((f = (0, g.useRef)(m)).current = m),
              (h = m.session),
              (y = (0, g.useMemo)(() => h ?? ty(), [h])),
              (b = (0, g.useSyncExternalStore)(y.subscribe, y.getState, y.getState)),
              (0, g.useEffect)(() => {
                if (null == h) return () => y.dispose()
              }, [y, h]),
              (0, g.useEffect)(() => {
                y.resume(tb(f))
              }, [y, m.isAvailable, m.emailVersionSent, m.initialSendId]),
              {
                sendEmail: (0, g.useCallback)((e) => y.sendEmail(e, tb(f)), [y]),
                undoEmailSend: (0, g.useCallback)((e) => y.undoEmailSend(e, f.current), [y]),
                state: m.isAvailable ? (m.emailVersionSent ? { kind: "success_sent" } : b) : { kind: "idle" },
              })
            return {
              connectContactsPrompt: z
                ? {
                    ...{
                      icon: (0, i.jsx)(w.I, { asset: tS.H }),
                      title: x.formatMessage({
                        id: "chatgptConversations.writingBlock.connectContacts.title",
                        defaultMessage: "Google Contacts",
                      }),
                      dismissLabel: x.formatMessage({
                        id: "chatgptConversations.writingBlock.connectContacts.dismiss",
                        defaultMessage: "Hide Google Contacts for this draft",
                      }),
                      onConnect: () =>
                        void (async function (e) {
                          try {
                            let { didConnect: t } = await (0, tk.requestMcpConnectSheet)(e, {
                              connectorId: tj,
                              hostId: p.iwv,
                              oauthPresentation: "popup",
                              oauthReferrer: "writing_email",
                              payload: { requireAuth: !0 },
                              signal: new AbortController().signal,
                            })
                            t && (await e.queryClient.invalidateQueries({ queryKey: tA }))
                          } catch {}
                        })(v),
                    },
                    description: x.formatMessage({
                      id: "chatgptConversations.writingBlock.connectContacts.description",
                      defaultMessage: "Get contact suggestions",
                    }),
                    connectLabel: x.formatMessage({
                      id: "chatgptConversations.writingBlock.connectContacts.action",
                      defaultMessage: "Connect",
                    }),
                    onDismiss: () => R(u),
                  }
                : void 0,
              emailAccounts: B,
              emailSendState: $,
              getContactsForQuery: P,
              isLoadingSenderAccounts: k,
              searchContacts: D,
              selectedSenderAccount: N,
              selectSenderAccount: O,
              sendEmail: H,
              undoEmailSend: K,
            }
          })(t)
          f[11] !== N ? ((n = (0, e1.E3)(N)), (f[11] = N), (f[12] = n)) : (n = f[12])
          let Z = n
          f[13] !== Z || f[14] !== R || f[15] !== T
            ? ((a = T && (Z || (0, e1.eE)(R))), (f[13] = Z), (f[14] = R), (f[15] = T), (f[16] = a))
            : (a = f[16])
          let Q = a,
            J = x && !Q
          f[17] !== N ? ((s = (0, e0.r6)(N)), (f[17] = N), (f[18] = s)) : (s = f[18])
          let X = s
          f[19] !== v || f[20] !== X
            ? ((r = (e, t, n, i) => {
                i &&
                  v?.({
                    contacts: (0, e0.py)({
                      recipient: "recipient" === e ? n : (X.recipient ?? []),
                      cc: "cc" === e ? n : (X.cc ?? []),
                      bcc: "bcc" === e ? n : (X.bcc ?? []),
                    }),
                  })
              }),
              (f[19] = v),
              (f[20] = X),
              (f[21] = r))
            : (r = f[21])
          let ee = r
          f[22] !== j || f[23] !== h || f[24] !== A || f[25] !== Z || f[26] !== S || f[27] !== M || f[28] !== B
            ? ((o = (e) => {
                ;(Z || S(e),
                  (0, eY.E0)({
                    href: (0, e0.vy)({
                      bcc: j,
                      body: tt(h),
                      cc: A,
                      includeCcAndBcc: !0,
                      provider: e,
                      recipient: M,
                      subject: B,
                    }),
                    initiator: "open_in_browser_bridge",
                    openTarget: "external-browser",
                  }))
              }),
              (f[22] = j),
              (f[23] = h),
              (f[24] = A),
              (f[25] = Z),
              (f[26] = S),
              (f[27] = M),
              (f[28] = B),
              (f[29] = o))
            : (o = f[29])
          let et = o
          f[30] !== N || f[31] !== H?.provider
            ? ((d = () => {
                let e = H?.provider ?? (0, e1.Uj)(N)?.provider ?? "gmail"
                ;(0, eY.E0)({
                  href: (0, e2.Cj)(
                    { id: "outlook" === e ? tE : tM, installUrl: null, name: "outlook" === e ? "Outlook" : "Gmail" },
                    { connectorId: "outlook" === e ? tE : tM, oauthReferrer: "writing_email" },
                  ),
                  initiator: "open_in_browser_bridge",
                  openTarget: "external-browser",
                })
              }),
              (f[30] = N),
              (f[31] = H?.provider),
              (f[32] = d))
            : (d = f[32])
          let en = d
          return (
            f[33] !== j ||
            f[34] !== A ||
            f[35] !== Z ||
            f[36] !== R ||
            f[37] !== en ||
            f[38] !== et ||
            f[39] !== T ||
            f[40] !== z ||
            f[41] !== x ||
            f[42] !== M ||
            f[43] !== H ||
            f[44] !== K ||
            f[45] !== Y
              ? ((c = T
                  ? (0, i.jsxs)(i.Fragment, {
                      children: [
                        (0, i.jsx)(e6, { disabled: !x, onOpen: et }),
                        (0, i.jsx)(to, {
                          bcc: j,
                          cc: A,
                          emailSendState: R,
                          isPersistedSent: Z,
                          isLoadingSenderAccounts: z,
                          onConnect: en,
                          onSend: K,
                          onUndoSend: Y,
                          recipient: M,
                          selectedSenderAccount: H,
                        }),
                      ],
                    })
                  : null),
                (f[33] = j),
                (f[34] = A),
                (f[35] = Z),
                (f[36] = R),
                (f[37] = en),
                (f[38] = et),
                (f[39] = T),
                (f[40] = z),
                (f[41] = x),
                (f[42] = M),
                (f[43] = H),
                (f[44] = K),
                (f[45] = Y),
                (f[46] = c))
              : (c = f[46]),
            f[47] !== D ||
            f[48] !== F ||
            f[49] !== q ||
            f[50] !== ee ||
            f[51] !== J ||
            f[52] !== T ||
            f[53] !== X ||
            f[54] !== V ||
            f[55] !== $ ||
            f[56] !== H
              ? ((u = T
                  ? {
                      connectContactsPrompt: D,
                      contacts: X,
                      getContactsForQuery: q,
                      onRecipientMetadataChange: ee,
                      onSearch: V,
                      renderSender: (e) => {
                        let { displayMode: t, isCollapsed: n, onOpenChange: l } = e
                        return null != H && null != F && (F.length > 1 || !n)
                          ? (0, i.jsx)(tf, {
                              accounts: F,
                              displayMode: t,
                              isDisabled: !J,
                              onChange: $,
                              onOpenChange: l,
                              selectedAccount: H,
                            })
                          : null
                      },
                    }
                  : void 0),
                (f[47] = D),
                (f[48] = F),
                (f[49] = q),
                (f[50] = ee),
                (f[51] = J),
                (f[52] = T),
                (f[53] = X),
                (f[54] = V),
                (f[55] = $),
                (f[56] = H),
                (f[57] = u))
              : (u = f[57]),
            f[58] !== Q || f[59] !== c || f[60] !== u
              ? ((m = { actions: c, emailRowsCapabilities: u, isLocked: Q }),
                (f[58] = Q),
                (f[59] = c),
                (f[60] = u),
                (f[61] = m))
              : (m = f[61]),
            m
          )
        })(L),
        e8 = ei?.writingBlockMetadata
      X[24] !== eo ? ((P = eo ?? {}), (X[24] = eo), (X[25] = P)) : (P = X[25])
      let e9 = P,
        ti = (ez || e9.saveToPage) && null != e9.onSave
      X[26] !== e9 || X[27] !== e5.displayedContent || X[28] !== e5.editorView
        ? ((D = function (e) {
            let t = e5.editorView
            e9.onSave?.(null == t || t.isDestroyed ? e5.displayedContent : (0, c.o)().serialize(t.state.doc), e)
          }),
          (X[26] = e9),
          (X[27] = e5.displayedContent),
          (X[28] = e5.editorView),
          (X[29] = D))
        : (D = X[29])
      let tl = D,
        ta = "slides" === ek && (eK || e8?.artifact_generation_completed === !0),
        ts = e4 && !e7.isLocked && !ta && !e9.isSaving
      X[30] !== e8 ? ((F = (0, u.o)(e8)), (X[30] = e8), (X[31] = F)) : (F = X[31])
      let tr = F.length
      X[32] !== e8 ? ((R = (0, m._F)(e8)), (X[32] = e8), (X[33] = R)) : (R = X[33])
      let td = R
      X[34] !== e7.isLocked ||
      X[35] !== tr ||
      X[36] !== td ||
      X[37] !== eA ||
      X[38] !== ed ||
      X[39] !== ec ||
      X[40] !== eT ||
      X[41] !== el ||
      X[42] !== ev ||
      X[43] !== ek ||
      X[44] !== eI
        ? ((q = (e) => {
            if (
              eA ||
              0 === tr ||
              ed ||
              null == ec ||
              null == el ||
              "conversation_unavailable" === ev ||
              "message_not_found" === ev
            )
              return
            let t = !e && null == ev && !td && !e7.isLocked
            if (eH.current || eH.current === t) return
            eH.current = t
            let n = e7.isLocked
              ? "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_NOT_SHOWN_REASON_EMAIL_SEND_LOCKED"
              : (function (e) {
                  switch (e) {
                    case "missing_message_id":
                      return "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_NOT_SHOWN_REASON_MISSING_MESSAGE_ID"
                    case "not_primary_writing_block":
                      return "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_NOT_SHOWN_REASON_NOT_PRIMARY_WRITING_BLOCK"
                    case "not_last_node_in_message":
                      return "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_NOT_SHOWN_REASON_NOT_LAST_NODE_IN_MESSAGE"
                    case "invalid_source_message":
                      return "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_NOT_SHOWN_REASON_INVALID_SOURCE_MESSAGE"
                    case "superseded_by_later_turn":
                      return "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_NOT_SHOWN_REASON_SUPERSEDED_BY_LATER_TURN"
                    case "conversation_unavailable":
                    case "message_not_found":
                    case null:
                    case void 0:
                      return "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_NOT_SHOWN_REASON_UNKNOWN"
                  }
                })(ev)
            ;(0, A.yy)(eT, r.zQG, {
              conversationId: el,
              followupCount: (0, s.At)(tr),
              messageId: ec,
              notShownReason: t ? void 0 : n,
              outcome: t
                ? "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_RENDER_OUTCOME_TYPE_SHOWN"
                : "CHATGPT_WRITING_BLOCK_SUGGESTED_FOLLOWUPS_RENDER_OUTCOME_TYPE_NOT_SHOWN",
              variant: ek,
              writingBlockId: eI,
            })
          }),
          (X[34] = e7.isLocked),
          (X[35] = tr),
          (X[36] = td),
          (X[37] = eA),
          (X[38] = ed),
          (X[39] = ec),
          (X[40] = eT),
          (X[41] = el),
          (X[42] = ev),
          (X[43] = ek),
          (X[44] = eI),
          (X[45] = q))
        : (q = X[45])
      let tc = q,
        tu = ea ?? null != el
      ;(X[46] !== ec || X[47] !== eT || X[48] !== el || X[49] !== ek || X[50] !== eI
        ? ((z = (e) => {
            let { checked: t } = e
            null != el &&
              null != ec &&
              (0, A.yy)(eT, r.OMo, {
                checked: String(t),
                messageId: ec,
                metricValue: (0, s.At)(+!!t),
                threadId: el,
                variant: ek,
                writingBlockId: eI,
              })
          }),
          (X[46] = ec),
          (X[47] = eT),
          (X[48] = el),
          (X[49] = ek),
          (X[50] = eI),
          (X[51] = z))
        : (z = X[51]),
        X[52] !== ei || X[53] !== ep || X[54] !== e5 || X[55] !== ek || X[56] !== e8
          ? ((V = (e, t, n) => {
              if (null == ep) return !1
              let i = "email" === ek && ei?.subject != null ? { type: "email", subject: ei.subject } : void 0,
                l = (0, m.zl)(e8, e, t)
              if (null == l && null != n) {
                let a = (0, m.I$)(e8),
                  s = n.primaryOption ? [{ ...n.primaryOption, variant: i ?? n.primaryOption.variant }, ...a] : a
                if (e.index !== s.length || e.index < 1 || s.some((t) => t.id === e.id)) return !1
                l = { options: [...s, { id: e.id, label: e.id, content: t }] }
              }
              return (
                null != l && null != i && (l = (0, m.k$)(l, e, i.subject)),
                null != l && (ep({ ...l, [m.e4]: e.id, [m.uV]: !0 }), e5.selectToneSection(e.id), !0)
              )
            }),
            (X[52] = ei),
            (X[53] = ep),
            (X[54] = e5),
            (X[55] = ek),
            (X[56] = e8),
            (X[57] = V))
          : (V = X[57]),
        X[58] !== ts ||
        X[59] !== ec ||
        X[60] !== el ||
        X[61] !== eB ||
        X[62] !== e5.editorView ||
        X[63] !== e5.generatePluginState ||
        X[64] !== tu ||
        X[65] !== z ||
        X[66] !== V ||
        X[67] !== ek ||
        X[68] !== eI ||
        X[69] !== ej
          ? ((H = {
              editorView: e5.editorView,
              enableAiTools: tu,
              generatePluginState: e5.generatePluginState,
              isEditable: ts,
              messageId: ec,
              onTaskCheckboxToggled: z,
              onWriteLikeMeResult: V,
              serverConversationId: el,
              showMagicEditAction: eB,
              variant: ek,
              writingBlockId: eI,
              writingBlockIndex: ej,
            }),
            (X[58] = ts),
            (X[59] = ec),
            (X[60] = el),
            (X[61] = eB),
            (X[62] = e5.editorView),
            (X[63] = e5.generatePluginState),
            (X[64] = tu),
            (X[65] = z),
            (X[66] = V),
            (X[67] = ek),
            (X[68] = eI),
            (X[69] = ej),
            (X[70] = H))
          : (H = X[70]))
      let {
          cancelPendingAiRequests: tm,
          createEditor: tp,
          editorOverlays: th,
          editorRootRef: t_,
          hasPendingAiEdits: tI,
          headerMagicEditAction: tT,
          isGenerateInputOpen: tO,
          isHeaderComposerOpen: tL,
          isHeaderInteractionDisabled: tP,
          isHistoryInteractionDisabled: tF,
          isEditorInteractionDisabled: tR,
          isWriteLikeMeSubmitting: tG,
          magicEdit: tq,
          onEditSelection: tz,
          onEditorKeyDownCapture: tV,
          onEditorPointerDownCapture: tZ,
          onWriteLikeMeAction: tQ,
          previewEngine: tJ,
          resetAiTools: tX,
          resetGeneratePrompt: t0,
          submitHeaderMagicEdit: t1,
        } = (0, T.J)(H),
        t2 = tP || eQ,
        t3 = !e4 || t2,
        t5 = tF || eQ,
        t4 = tR || eQ,
        t7 = tq.isLoading && "toolbar" === tq.magicEditSubmissionSource
      X[71] !== ef || X[72] !== tJ
        ? (($ = (e) => {
            let t = ef?.(e, () => {
              e.isDestroyed || tJ.unpinMagicEditSelection(e)
            })
            null != t && ((e$.current = t), tJ.pinMagicEditSelection(e))
          }),
          (X[71] = ef),
          (X[72] = tJ),
          (X[73] = $))
        : ($ = X[73])
      let t6 = (0, E.K)($),
        t8 = tT
      if ("slides" === ek && null != ee) {
        let e, t
        ;(X[74] !== eD ||
        X[75] !== ts ||
        X[76] !== tL ||
        X[77] !== t5 ||
        X[78] !== tX ||
        X[79] !== eT ||
        X[80] !== e5.displayedContent ||
        X[81] !== t1 ||
        X[82] !== eI
          ? ((e = tL
              ? null
              : (0, i.jsx)(eV, {
                  disabled: !ts || t5 || 0 === e5.displayedContent.trim().length,
                  onCancel: tX,
                  onSubmittingChange: eX,
                  onSlideCountChange: (e) => (
                    null != eD &&
                      null != eI &&
                      (0, A.yy)(eT, o.Lq, {
                        conversationId: eD,
                        writingBlockId: eI,
                        previousSlideCount: (0, s.At)(eF(e5.displayedContent)),
                        requestedSlideCount: (0, s.At)(e),
                      }),
                    t1(
                      `Revise this presentation outline to exactly ${e} slides total. Preserve the user's manual edits, presentation title, topic, key facts, caveats, and logical flow. Number slides consecutively using "## Slide N: <title>" headings, with 2\u{2013}3 concise dash bullets per content slide and relevant links to sources, images, or charts. Preserve existing URLs and keep each link with the slide it supports. For a multi-slide outline, include a title slide unless the user explicitly requested otherwise: "## Slide 1 (Title): <presentation title>" with only an optional subtitle, counted toward the total. For a one-slide outline, omit the title slide. Combine closely related ideas when reducing slides; split complex ideas or add meaningful sections when expanding. Do not add filler or invent facts, sources, or URLs. Return only the revised outline body; do not add a writing-block wrapper or generate files.`,
                      { applyImmediately: !0 },
                    ).catch(tK)
                  ),
                  slideCount: eF(e5.displayedContent),
                })),
            (X[74] = eD),
            (X[75] = ts),
            (X[76] = tL),
            (X[77] = t5),
            (X[78] = tX),
            (X[79] = eT),
            (X[80] = e5.displayedContent),
            (X[81] = t1),
            (X[82] = eI),
            (X[83] = e))
          : (e = X[83]),
          X[84] !== e
            ? ((t = (0, i.jsx)("div", {
                ref: eL,
                className: "flex min-h-9 min-w-0 grow items-center gap-3 px-2",
                children: e,
              })),
              (X[84] = e),
              (X[85] = t))
            : (t = X[85]),
          (t8 = t))
      } else if (!eA && "email" !== ek && !td && (eW || e9.saveToPage)) {
        let e,
          t,
          n,
          l,
          a,
          s,
          r = !e4 || t2 || t5
        X[86] !== t3 ||
        X[87] !== ec ||
        X[88] !== em ||
        X[89] !== el ||
        X[90] !== e5.displayedContent ||
        X[91] !== ew ||
        X[92] !== ek ||
        X[93] !== ej
          ? ((e =
              "document" === ek
                ? (0, i.jsx)(eJ, {
                    content: e5.displayedContent,
                    isDisabled: t3,
                    messageId: ec,
                    onBeforeExport: em,
                    renderAsSubmenu: !0,
                    serverConversationId: el,
                    title: ew,
                    writingBlockIndex: ej,
                  })
                : void 0),
            (X[86] = t3),
            (X[87] = ec),
            (X[88] = em),
            (X[89] = el),
            (X[90] = e5.displayedContent),
            (X[91] = ew),
            (X[92] = ek),
            (X[93] = ej),
            (X[94] = e))
          : (e = X[94])
        let o = "document" === ek ? eg : void 0
        ;(X[95] !== ez || X[96] !== em
          ? ((t = ez
              ? () => {
                  em?.().catch(t$)
                }
              : void 0),
            (X[95] = ez),
            (X[96] = em),
            (X[97] = t))
          : (t = X[97]),
          X[98] !== ti || X[99] !== tl || X[100] !== e5.displayedContent
            ? ((n = ti && "" !== e5.displayedContent.trim() ? tl : void 0),
              (X[98] = ti),
              (X[99] = tl),
              (X[100] = e5.displayedContent),
              (X[101] = n))
            : (n = X[101]))
        let d = e9.libraryFileId || r || e9.isSaving ? void 0 : "text-tertiary"
        ;(X[102] !== e9.saveToPage || X[103] !== ew
          ? ((l =
              ew ||
              (e9.saveToPage
                ? (0, i.jsx)(h.A, { id: "codex.writingBlock.header.title.untitled", defaultMessage: "Untitled" })
                : (0, i.jsx)(h.A, { id: "codex.writingBlock.header.title.fallback", defaultMessage: "Writing" }))),
            (X[102] = e9.saveToPage),
            (X[103] = ew),
            (X[104] = l))
          : (l = X[104]),
          X[105] !== d || X[106] !== l
            ? ((a = (0, i.jsx)("span", { className: d, children: l })), (X[105] = d), (X[106] = l), (X[107] = a))
            : (a = X[107]),
          X[108] !== r ||
          X[109] !== e9.isSaving ||
          X[110] !== e9.libraryFileId ||
          X[111] !== e9.saveConfirmation ||
          X[112] !== e9.saveToPage ||
          X[113] !== e5.editorView ||
          X[114] !== e ||
          X[115] !== o ||
          X[116] !== t ||
          X[117] !== n ||
          X[118] !== a
            ? ((s = (0, i.jsx)(ex, {
                editorView: e5.editorView,
                disabled: r,
                downloadMenu: e,
                onOpenVersionHistory: o,
                libraryFileId: e9.libraryFileId,
                isSaving: e9.isSaving,
                saveConfirmation: e9.saveConfirmation,
                saveToPage: e9.saveToPage,
                onLibraryClick: t,
                onSave: n,
                children: a,
              })),
              (X[108] = r),
              (X[109] = e9.isSaving),
              (X[110] = e9.libraryFileId),
              (X[111] = e9.saveConfirmation),
              (X[112] = e9.saveToPage),
              (X[113] = e5.editorView),
              (X[114] = e),
              (X[115] = o),
              (X[116] = t),
              (X[117] = n),
              (X[118] = a),
              (X[119] = s))
            : (s = X[119]),
          (t8 = s))
      }
      if (
        X[120] !== ti ||
        X[121] !== tm ||
        X[122] !== ee ||
        X[123] !== eE ||
        X[124] !== tp ||
        X[125] !== th ||
        X[126] !== t_ ||
        X[127] !== e7 ||
        X[128] !== t6 ||
        X[129] !== td ||
        X[130] !== tI ||
        X[131] !== t8 ||
        X[132] !== eW ||
        X[133] !== eK ||
        X[134] !== t3 ||
        X[135] !== t7 ||
        X[136] !== ts ||
        X[137] !== t4 ||
        X[138] !== eA ||
        X[139] !== tO ||
        X[140] !== tL ||
        X[141] !== t2 ||
        X[142] !== t5 ||
        X[143] !== e4 ||
        X[144] !== eM ||
        X[145] !== eQ ||
        X[146] !== ta ||
        X[147] !== eR ||
        X[148] !== ed ||
        X[149] !== tG ||
        X[150] !== ez ||
        X[151] !== tq ||
        X[152] !== ec ||
        X[153] !== ef ||
        X[154] !== em ||
        X[155] !== tz ||
        X[156] !== tV ||
        X[157] !== tZ ||
        X[158] !== eg ||
        X[159] !== tQ ||
        X[160] !== tJ ||
        X[161] !== ey ||
        X[162] !== e3 ||
        X[163] !== tX ||
        X[164] !== t0 ||
        X[165] !== tl ||
        X[166] !== e9.isSaving ||
        X[167] !== e9.libraryFileId ||
        X[168] !== e9.saveToPage ||
        X[169] !== eT ||
        X[170] !== el ||
        X[171] !== e5 ||
        X[172] !== eb ||
        X[173] !== ew ||
        X[174] !== ek ||
        X[175] !== eI ||
        X[176] !== ej ||
        X[177] !== e8
      ) {
        let e, t, n, l, a, s, o, c, u, m, f, p, g
        if (eA && ti && !e9.libraryFileId) {
          let t, n, l, a
          if (e9.saveToPage) {
            let e
            ;(X[179] !== e9.isSaving
              ? ((e = e9.isSaving
                  ? (0, i.jsx)(h.A, { id: "codex.writingBlock.page.saving", defaultMessage: "Creating Page" })
                  : (0, i.jsx)(h.A, { id: "codex.writingBlock.page.save", defaultMessage: "Save as Page" })),
                (X[179] = e9.isSaving),
                (X[180] = e))
              : (e = X[180]),
              (t = e))
          } else if (e9.isSaving && eR) {
            let e
            ;(X[181] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(h.A, {
                  id: "codex.writingBlock.viewer.savingToLibrary.space",
                  defaultMessage: "Adding to Space",
                })),
                (X[181] = e))
              : (e = X[181]),
              (t = e))
          } else if (e9.isSaving) {
            let e
            ;(X[182] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(h.A, {
                  id: "codex.writingBlock.viewer.savingToLibrary",
                  defaultMessage: "Adding to Library",
                })),
                (X[182] = e))
              : (e = X[182]),
              (t = e))
          } else if (eR) {
            let e
            ;(X[183] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(h.A, {
                  id: "codex.writingBlock.viewer.saveToLibrary.space",
                  defaultMessage: "Add to Space",
                })),
                (X[183] = e))
              : (e = X[183]),
              (t = e))
          } else {
            let e
            ;(X[184] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(h.A, {
                  id: "codex.writingBlock.viewer.saveToLibrary",
                  defaultMessage: "Add to Library",
                })),
                (X[184] = e))
              : (e = X[184]),
              (t = e))
          }
          ;(X[185] !== ts || X[186] !== t2 || X[187] !== e5.displayedContent
            ? ((n = !ts || t2 || "" === e5.displayedContent.trim()),
              (X[185] = ts),
              (X[186] = t2),
              (X[187] = e5.displayedContent),
              (X[188] = n))
            : (n = X[188]),
            X[189] !== tl ? ((l = (e) => tl(0 === e.detail)), (X[189] = tl), (X[190] = l)) : (l = X[190]),
            X[191] !== e9.isSaving
              ? ((a = e9.isSaving ? null : (0, i.jsx)(w.I, { asset: d.f })), (X[191] = e9.isSaving), (X[192] = a))
              : (a = X[192]),
            (e = (0, i.jsxs)(B.DW, {
              "aria-busy": e9.isSaving || void 0,
              loading: e9.isSaving,
              disabled: n,
              onClick: l,
              children: [a, t],
            })))
        }
        ;(X[193] !== t3 ||
        X[194] !== eA ||
        X[195] !== ec ||
        X[196] !== em ||
        X[197] !== el ||
        X[198] !== e5.displayedContent ||
        X[199] !== ew ||
        X[200] !== ek ||
        X[201] !== ej
          ? ((t =
              eA && "document" === ek
                ? (0, i.jsx)(eJ, {
                    appearance: "viewer",
                    content: e5.displayedContent,
                    isDisabled: t3,
                    messageId: ec,
                    onBeforeExport: em,
                    serverConversationId: el,
                    title: ew,
                    writingBlockIndex: ej,
                  })
                : null),
            (X[193] = t3),
            (X[194] = eA),
            (X[195] = ec),
            (X[196] = em),
            (X[197] = el),
            (X[198] = e5.displayedContent),
            (X[199] = ew),
            (X[200] = ek),
            (X[201] = ej),
            (X[202] = t))
          : (t = X[202]),
          X[203] !== eA || X[204] !== t5 || X[205] !== e4 || X[206] !== eg || X[207] !== ek
            ? ((n =
                eA && "document" === ek && null != eg ? (0, i.jsx)(x.h, { disabled: !e4 || t5, onSelect: eg }) : null),
              (X[203] = eA),
              (X[204] = t5),
              (X[205] = e4),
              (X[206] = eg),
              (X[207] = ek),
              (X[208] = n))
            : (n = X[208]),
          X[209] !== td ||
          X[210] !== eW ||
          X[211] !== t3 ||
          X[212] !== eA ||
          X[213] !== ez ||
          X[214] !== ec ||
          X[215] !== em ||
          X[216] !== e9.libraryFileId ||
          X[217] !== el ||
          X[218] !== e5.displayedContent ||
          X[219] !== ew ||
          X[220] !== ek ||
          X[221] !== ej
            ? ((l =
                "document" !== ek || eA || null == e9.libraryFileId || (eW && ez && !td)
                  ? null
                  : (0, i.jsx)(eJ, {
                      content: e5.displayedContent,
                      isDisabled: t3,
                      messageId: ec,
                      onBeforeExport: em,
                      serverConversationId: el,
                      title: ew,
                      writingBlockIndex: ej,
                    })),
              (X[209] = td),
              (X[210] = eW),
              (X[211] = t3),
              (X[212] = eA),
              (X[213] = ez),
              (X[214] = ec),
              (X[215] = em),
              (X[216] = e9.libraryFileId),
              (X[217] = el),
              (X[218] = e5.displayedContent),
              (X[219] = ew),
              (X[220] = ek),
              (X[221] = ej),
              (X[222] = l))
            : (l = X[222]),
          X[223] !== e7.actions || X[224] !== eM
            ? ((a =
                null != e7.actions &&
                (0, i.jsx)("fieldset", { className: "contents", disabled: eM, children: e7.actions })),
              (X[223] = e7.actions),
              (X[224] = eM),
              (X[225] = a))
            : (a = X[225]),
          X[226] !== ee ||
          X[227] !== t5 ||
          X[228] !== e4 ||
          X[229] !== ta ||
          X[230] !== el ||
          X[231] !== e5.displayedContent ||
          X[232] !== ek ||
          X[233] !== eI
            ? ((s =
                "slides" === ek && null != ee && null != eI
                  ? (0, i.jsx)(eP, {
                      analyticsConversationId: el ?? ee,
                      content: e5.displayedContent,
                      conversationId: ee,
                      disabled: !e4 || ta || t5,
                      onSubmittingChange: eZ,
                      writingBlockId: eI,
                    })
                  : null),
              (X[226] = ee),
              (X[227] = t5),
              (X[228] = e4),
              (X[229] = ta),
              (X[230] = el),
              (X[231] = e5.displayedContent),
              (X[232] = ek),
              (X[233] = eI),
              (X[234] = s))
            : (s = X[234]),
          X[235] !== l || X[236] !== a || X[237] !== s
            ? ((o = (0, i.jsxs)(i.Fragment, { children: [l, a, s] })),
              (X[235] = l),
              (X[236] = a),
              (X[237] = s),
              (X[238] = o))
            : (o = X[238]),
          X[239] !== tq
            ? ((c = () => {
                "toolbar" === tq.magicEditSubmissionSource && tq.cancelMagicEdit()
              }),
              (X[239] = tq),
              (X[240] = c))
            : (c = X[240]),
          X[241] !== tJ || X[242] !== e5.editorView
            ? ((u = (e) => {
                let t = e5.editorView
                null == t || t.isDestroyed || (e ? tJ.pinMagicEditSelection(t) : tJ.unpinMagicEditSelection(t))
              }),
              (X[241] = tJ),
              (X[242] = e5.editorView),
              (X[243] = u))
            : (u = X[243]),
          X[244] !== ec || X[245] !== eT || X[246] !== el || X[247] !== ek || X[248] !== eI || X[249] !== ej
            ? ((m = (e) => {
                null != el &&
                  null != ec &&
                  ((0, A.yy)(eT, r.DBq, {
                    conversationId: el,
                    messageId: ec,
                    variant: ek,
                    writingBlockId: eI,
                    writingBlockIndex: null == ej ? void 0 : String(ej),
                  }),
                  _.Request.safePost("/conversation/implicit_message_feedback", {
                    requestBody: {
                      conversation_id: el,
                      message_id: ec,
                      source: "mouse",
                      location: "writing-block",
                      feedback: { feedback_type: "copy", selected_text_length: e.length },
                    },
                  }).catch(tH))
              }),
              (X[244] = ec),
              (X[245] = eT),
              (X[246] = el),
              (X[247] = ek),
              (X[248] = eI),
              (X[249] = ej),
              (X[250] = m))
            : (m = X[250]),
          X[251] !== eE || X[252] !== eT || X[253] !== el || X[254] !== eb
            ? ((f = () => {}), (X[251] = eE), (X[252] = eT), (X[253] = el), (X[254] = eb), (X[255] = f))
            : (f = X[255]),
          X[256] !== t0
            ? ((p = (e) => {
                ;(0, N.r0)(e, t0)
              }),
              (X[256] = t0),
              (X[257] = p))
            : (p = X[257]),
          X[258] !== tX || X[259] !== e5
            ? ((g = (e) => {
                e !== e5.activeToneSectionId && (tX(), e5.selectToneSection(e))
              }),
              (X[258] = tX),
              (X[259] = e5),
              (X[260] = g))
            : (g = X[260]),
          (K = e3({
            actionsPresentation: eA ? "viewer" : "inline",
            viewerDownloadControl: t,
            ...(t2 ? { copyInteractionDisabled: !0 } : {}),
            viewerVersionHistoryMenuItem: n,
            actionsAfterCopy: o,
            createEditor: tp,
            editorOverlays: th,
            editorRootRef: t_,
            editorInteractionDisabled: t4,
            onBeforeExternalContentUpdate: tX,
            emailCapabilities: e7,
            hideFormatToolbar: tL || tO || (t4 && !t7),
            hideSlashMenu: tO,
            headerLeadingContent: t8,
            historyInteractionDisabled: t5 || ta,
            isEditable: ts,
            isEditSelectionLoading: t7,
            isHeaderComposerOpen: tL,
            isMagicEditSubmitting: tq.isLoading || eQ,
            isWriteLikeMeSubmitting: tG,
            metadataInteractionDisabled: t5,
            onCancelEditSelection: c,
            onAskForChanges: null == ef ? void 0 : t6,
            onEditSelection: tz,
            onEditSelectionOpenChange: u,
            onCopy: m,
            onEditorEscape: !eA || ed || tI ? void 0 : v.xJ,
            onCopyContentPrepared: f,
            onEditorKeyDownCapture: tV,
            onEditorPointerDownCapture: tZ,
            onWriteLikeMeAction: tQ,
            onSlashMenuExecute: p,
            onToneSectionSelect: g,
            renderFrame: null == ey ? void 0 : (t) => ey({ ...t, viewerTitleControl: e }, tI || eK, tm),
            writingBlockMetadata: e8,
          })),
          (X[120] = ti),
          (X[121] = tm),
          (X[122] = ee),
          (X[123] = eE),
          (X[124] = tp),
          (X[125] = th),
          (X[126] = t_),
          (X[127] = e7),
          (X[128] = t6),
          (X[129] = td),
          (X[130] = tI),
          (X[131] = t8),
          (X[132] = eW),
          (X[133] = eK),
          (X[134] = t3),
          (X[135] = t7),
          (X[136] = ts),
          (X[137] = t4),
          (X[138] = eA),
          (X[139] = tO),
          (X[140] = tL),
          (X[141] = t2),
          (X[142] = t5),
          (X[143] = e4),
          (X[144] = eM),
          (X[145] = eQ),
          (X[146] = ta),
          (X[147] = eR),
          (X[148] = ed),
          (X[149] = tG),
          (X[150] = ez),
          (X[151] = tq),
          (X[152] = ec),
          (X[153] = ef),
          (X[154] = em),
          (X[155] = tz),
          (X[156] = tV),
          (X[157] = tZ),
          (X[158] = eg),
          (X[159] = tQ),
          (X[160] = tJ),
          (X[161] = ey),
          (X[162] = e3),
          (X[163] = tX),
          (X[164] = t0),
          (X[165] = tl),
          (X[166] = e9.isSaving),
          (X[167] = e9.libraryFileId),
          (X[168] = e9.saveToPage),
          (X[169] = eT),
          (X[170] = el),
          (X[171] = e5),
          (X[172] = eb),
          (X[173] = ew),
          (X[174] = ek),
          (X[175] = eI),
          (X[176] = ej),
          (X[177] = e8),
          (X[178] = K))
      } else K = X[178]
      let t9 = K
      X[261] !== ts ||
      X[262] !== t2 ||
      X[263] !== ec ||
      X[264] !== eh ||
      X[265] !== tc ||
      X[266] !== eT ||
      X[267] !== el ||
      X[268] !== ev ||
      X[269] !== ek ||
      X[270] !== eI ||
      X[271] !== ej ||
      X[272] !== e8
        ? ((Y = (e) =>
            (0, i.jsx)(tU, {
              onSetup: e,
              onRender: tc,
              ineligibilityReason: ev,
              isDisabled: !ts || t2,
              metadata: e8,
              onFollowupClick: (e, t) => {
                null != el &&
                  null != ec &&
                  (0, A.yy)(eT, r.F6J, {
                    conversationId: el,
                    followupCount: (0, s.At)(t),
                    followupPosition: (0, s.At)(e),
                    messageId: ec,
                    variant: ek,
                    writingBlockId: eI,
                  })
              },
              onSelect: 0 === ej ? eh : void 0,
            })),
          (X[261] = ts),
          (X[262] = t2),
          (X[263] = ec),
          (X[264] = eh),
          (X[265] = tc),
          (X[266] = eT),
          (X[267] = el),
          (X[268] = ev),
          (X[269] = ek),
          (X[270] = eI),
          (X[271] = ej),
          (X[272] = e8),
          (X[273] = Y))
        : (Y = X[273])
      let ne = Y,
        nt =
          (((eq?.hash === "" && null != el && null != ec && (0, tW.Mi)({ threadId: el, messageId: ec })) ||
            (eU.get("footer_experiment_enabled", !1) && ts && !t2 && null == ev && (0 === tr || td))) &&
            !eA &&
            0 === ej &&
            null != el,
          null)
      return (
        X[274] !== ts ||
        X[275] !== eA ||
        X[276] !== eO ||
        X[277] !== ec ||
        X[278] !== eh ||
        X[279] !== ne ||
        X[280] !== el ||
        X[281] !== ev ||
        X[282] !== ej
          ? ((Z =
              !eA &&
              (0, i.jsx)(tY, {
                isTabVisible: eO,
                isEditable: ts,
                onRewrite: eh,
                ineligibilityReason: ev,
                threadId: el,
                messageId: ec,
                writingBlockIndex: ej,
                render: ne,
              })),
            (X[274] = ts),
            (X[275] = eA),
            (X[276] = eO),
            (X[277] = ec),
            (X[278] = eh),
            (X[279] = ne),
            (X[280] = el),
            (X[281] = ev),
            (X[282] = ej),
            (X[283] = Z))
          : (Z = X[283]),
        X[284] !== eA || X[285] !== ec || X[286] !== el || X[287] !== eN || X[288] !== eI
          ? ((Q =
              eA || null == el || null == ec || null == eI
                ? null
                : (0, i.jsx)(tD, {
                    messageId: ec,
                    serverConversationId: el,
                    userEditedWritingBlock: eN,
                    writingBlockId: eI,
                  })),
            (X[284] = eA),
            (X[285] = ec),
            (X[286] = el),
            (X[287] = eN),
            (X[288] = eI),
            (X[289] = Q))
          : (Q = X[289]),
        X[290] !== nt || X[291] !== Z || X[292] !== Q || X[293] !== t9
          ? ((J = (0, i.jsxs)(i.Fragment, { children: [t9, nt, Z, Q] })),
            (X[290] = nt),
            (X[291] = Z),
            (X[292] = Q),
            (X[293] = t9),
            (X[294] = J))
          : (J = X[294]),
        J
      )
    }
    function tH() {}
    function t$() {}
    function tK() {
      return !1
    }
    function tY(e) {
      let t,
        n = (0, l.c)(9),
        {
          isTabVisible: a,
          isEditable: s,
          onRewrite: r,
          ineligibilityReason: o,
          threadId: d,
          messageId: c,
          writingBlockIndex: u,
          render: m,
        } = e,
        f = (0, b.Rn)(),
        g = (0, M.Ou)("3589846221")
      if (
        !["browser", "electron"].includes("electron") ||
        f?.conversationOrigin !== "tpp" ||
        f.isTemporaryChat ||
        !1 === f.isPresented ||
        "sidebar" === f.conversationType ||
        f.isReadOnly ||
        !a ||
        !s ||
        null == r ||
        null != o ||
        null == d ||
        null == c ||
        0 !== u ||
        !g.get("footers_enabled", !1)
      ) {
        let e
        return (n[0] !== m ? ((e = m()), (n[0] = m), (n[1] = e)) : (e = n[1]), e)
      }
      let h = p.iwv
      return (
        n[2] !== c || n[3] !== r || n[4] !== m || n[5] !== h || n[6] !== d || n[7] !== f.conversationId
          ? ((t = (0, i.jsx)(tz, {
              hostId: h,
              conversationId: f.conversationId,
              threadId: d,
              messageId: c,
              onRewrite: r,
              render: m,
            })),
            (n[2] = c),
            (n[3] = r),
            (n[4] = m),
            (n[5] = h),
            (n[6] = d),
            (n[7] = f.conversationId),
            (n[8] = t))
          : (t = n[8]),
        t
      )
    }
    ;(0, S._)(
      async () => (await Promise.all([n.e(967847), n.e(375670)]).then(() => n("r891"))).WritingStyleUpsellFooter,
    )
  },
  vQRL(e, t, n) {
    var i = n("ASxG")
    let l = "writing-style-footer-checkout",
      a = "oai/apps/contextualUpsellId",
      s = i.Ikc({
        id: i.YjP(),
        userId: i.YjP(),
        accountId: i.YjP(),
        threadId: i.YjP(),
        messageId: i.YjP(),
        createdAt: i.aig(),
        originKey: i.YjP(),
        stage: i.k5n(["opening", "pricing", "checkout", "success", "returning"]),
        context: i.YjP().nullable(),
      })
    function r(e) {
      let t
      return (
        d()?.stage === "returning" &&
        null != (t = d()) &&
        ["userId", "accountId", "threadId", "messageId"].every((n) => void 0 === e[n] || t[n] === e[n])
      )
    }
    function o(e) {
      try {
        let t = d()
        if (null == e || t?.id !== e) return
        ;(sessionStorage.removeItem(l), c(t.context))
      } catch {}
    }
    function d() {
      try {
        let e = s.safeParse(JSON.parse(sessionStorage.getItem(l) ?? "null")),
          t = e.success ? Date.now() - e.data.createdAt : 0 / 0
        return e.success && t >= 0 && t < 18e5 ? e.data : null
      } catch {
        return null
      }
    }
    function c(e) {
      if (
        (function (e) {
          try {
            return null != e && localStorage.getItem(a) === e
          } catch {
            return !1
          }
        })(e)
      )
        try {
          localStorage.removeItem(a)
        } catch {}
    }
    ;(i
      .Ikc({
        source: i.YjP().optional(),
        checkoutReturnLocation: i
          .Ikc({ pathname: i.YjP(), hash: i.YjP(), state: i.Ikc({ source: i.YjP().optional() }).nullable().optional() })
          .optional(),
        checkoutRequest: i.Ikc({ plan_name: i.YjP().optional() }).optional(),
      })
      .nullable(),
      n.d(
        t,
        {},
        {
          FJ: function (e, t, n) {
            o(d()?.id ?? null)
            try {
              let i = localStorage.getItem(a)
              n({ upsellContextId: "work", sourceThreadId: e.threadId })
              let s = localStorage.getItem(a)
              if (null == s || s === i) return null
              let r = {
                ...e,
                id: crypto.randomUUID(),
                createdAt: Date.now(),
                originKey: t.key,
                stage: "opening",
                context: s,
              }
              if (
                (function (e) {
                  try {
                    return (sessionStorage.setItem(l, JSON.stringify(e)), !0)
                  } catch {
                    return !1
                  }
                })(r)
              )
                return r.id
              return (c(s), null)
            } catch {
              return null
            }
          },
          MF: o,
          Mi: r,
          aO: function (e) {
            return !!r(e) && (o(d()?.id ?? null), null == d())
          },
        },
      ))
  },
  jQ7Y(e, t, n) {
    let i = (0, n("xvF4").a)({
      name: "chevron-down-lg-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.475098, y: 5.725098, width: 11.049805, height: 5.911621 },
        visualBounds: { x: 2.475098, y: 5.725098, width: 11.049805, height: 5.911621 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.475098, y: 5.725098, width: 11.049805, height: 5.911621 },
        center: { x: 8, y: 8.680909 },
        insets: { top: 5.725098, right: 2.475097, bottom: 4.363281, left: 2.475098 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8.680909 }, foreground: { x: 8, y: 8.680909 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.625 5.875c0.2125-0.2 0.5375-0.2 0.75 0 0.2 0.2125 0.2 0.5375 0 0.75l-4.7625 4.7625c-0.3375 0.3375-0.8875 0.3375-1.225 0l-4.7625-4.7625c-0.2-0.2125-0.2-0.5375 0-0.75 0.2125-0.2 0.5375-0.2 0.75 0l4.625 4.6375 4.625-4.6375z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { c: i })
  },
  M4by(e, t, n) {
    let i = (0, n("xvF4").a)({
      name: "chevron-down-sm-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 6.001221, y: 7.917969, width: 7.99707, height: 4.491211 },
        visualBounds: { x: 6.001221, y: 7.917969, width: 7.99707, height: 4.491211 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 6.001221, y: 7.917969, width: 7.99707, height: 4.491211 },
        center: { x: 9.999756, y: 10.163575 },
        insets: { top: 7.917969, right: 6.001709, bottom: 7.59082, left: 6.001221 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.999756, y: 10.163575 },
          foreground: { x: 9.999756, y: 10.163575 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.85938 8.10938c0.26562-0.25 0.6875-0.25 0.9375 0 0.26562 0.26562 0.26562 0.6875 0 0.9375l-3.03125 3.04687c-0.42188 0.42188-1.10938 0.42188-1.53125 0l-3.03125-3.04687c-0.26563-0.25-0.26563-0.67188 0-0.9375 0.25-0.25 0.67187-0.25 0.9375 0l2.85937 2.85937 2.85938-2.85937z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { U: i })
  },
  rK5r(e, t, n) {
    let i = (0, n("xvF4").a)({
      name: "google-contacts-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 3.076904, y: 2, width: 16.923096, height: 20 },
        visualBounds: { x: 3.076904, y: 2, width: 16.923096, height: 20 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#86A9FF",
            bounds: { x: 3.076904, y: 11.743652, width: 7.307617, height: 10.256348 },
            wideGamut: "color(display-p3 0.5255 0.6627 1.0000)",
          },
          {
            role: "fixed",
            color: "#578CFF",
            bounds: { x: 12.692383, y: 11.743652, width: 7.307617, height: 10.256348 },
            wideGamut: "color(display-p3 0.3412 0.5490 1.0000)",
          },
          {
            role: "fixed",
            color: "#0057CC",
            bounds: { x: 6.154053, y: 2, width: 10.769287, height: 20 },
            wideGamut: "color(display-p3 0.0000 0.3412 0.8000)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.076904, y: 2, width: 16.923096, height: 20 },
        center: { x: 11.538452, y: 12 },
        insets: { top: 2, right: 4, bottom: 2, left: 3.076904 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 11.538452, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.4875 11.7375c-3.54375 0-6.4125 2.86875-6.4125 6.4125v2.7c0 0.6375 0.525 1.14375 1.1625 1.14375h3.075l3.075-10.25625h-0.9z" fill="#86A9FF"/> <path d="M20.00625 15.975c0-2.34375-1.89375-4.2375-4.2375-4.2375h-3.075v10.25625h3.075c2.34375 0 4.2375-1.89375 4.2375-4.21875" fill="#578CFF"/> <path d="M6.15 15.975c0-2.34375 1.89375-4.2375 4.2375-4.2375h2.30625c2.34375 0 4.2375 1.89375 4.2375 4.2375v1.8c0 2.325-1.89375 4.21875-4.2375 4.21875h-5.38125c-0.6375 0-1.1625-0.50625-1.1625-1.14375v-4.875z" fill="#0057CC"/> <path d="M11.53125 9.95625c2.19375 0 3.975-1.78125 3.975-3.975 0-2.19375-1.78125-3.975-3.975-3.975-2.19375 0-3.975 1.78125-3.975 3.975 0 2.19375 1.78125 3.975 3.975 3.975z" fill="#0057CC"/>',
      ],
    })
    n.d(t, {}, { H: i })
  },
  T2e4(e, t, n) {
    let i = (0, n("xvF4").a)({
      name: "paper-plane-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.303711, y: 1.51416, width: 13.313477, height: 13.247559 },
        visualBounds: { x: 1.303711, y: 1.51416, width: 13.313477, height: 13.247559 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.303711, y: 1.51416, width: 13.313477, height: 13.247559 },
        center: { x: 7.96045, y: 8.13794 },
        insets: { top: 1.51416, right: 1.382812, bottom: 1.238281, left: 1.303711 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.96045, y: 8.13794 }, foreground: { x: 7.96045, y: 8.13794 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.3375 1.6125c1.3375-0.4625 2.6375 0.8125 2.1875 2.1625l-3.1875 9.8c-0.475 1.4625-2.5 1.6125-3.1875 0.225l-2.0125-4.075c-0.0125-0.0125-0.0125-0.025-0.025-0.025-0.0125-0.0125-0.025-0.0125-0.0375-0.025l-3.6875-1.475c-1.4875-0.6-1.425-2.7125 0.0875-3.2375l9.8625-3.35zM13.5125 3.2625l-6.225 6.4125 1.8 3.6625c0.275 0.5375 1.0625 0.4875 1.25-0.0875l3.2-9.8c0.025-0.0875 0.025-0.175 0.025-0.25-0.0125 0.025-0.025 0.0375-0.05 0.0625zM12.675 2.6l-9.8625 3.3625c-0.6 0.2-0.6125 1.025-0.0375 1.2625l3.6875 1.475c0.05 0.025 0.125 0.05 0.2125 0.1l6.025-6.2c-0.0125 0-0.025 0-0.025 0z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { S: i })
  },
  jYUf(e, t, n) {
    var i = n("V6y6")
    n.d(
      t,
      {},
      {
        f: function (e, t) {
          let n = (0, i.jE)(t)
          n.getQueryState(e.queryKey) || n.prefetchQuery(e)
        },
      },
    )
  },
}
//# sourceMappingURL=502203.69684cbf41.js.map
