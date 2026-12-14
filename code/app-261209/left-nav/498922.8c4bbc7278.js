export const __rspack_esm_ids = [498922]
export const __webpack_modules__ = {
  TjgH(e, r, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("on57")
    let s = {
      catalog:
        "gap-2 rounded-full border border-subtle bg-surface px-3 py-1.5 text-sm leading-5 font-normal text-default",
      catalogDisabled:
        "gap-2 rounded-full border border-subtle bg-surface-tertiary px-3 py-1.5 text-sm leading-5 font-normal text-tertiary opacity-70",
      unread:
        "h-3.75 min-w-3.75 shrink-0 justify-center rounded-unread-badge bg-accent px-0.5 text-unread-badge text-on-accent tabular-nums select-none",
      count:
        "h-5 min-w-6 justify-center rounded-full bg-text/8 px-1.25 text-xs leading-4.5 font-semibold tracking-[0.3px] text-(--gray-750) tabular-nums",
      default: "bg-secondary-soft text-secondary-solid rounded-sm px-2 py-1 text-sm leading-none",
      info: "bg-text-info/10 text-info rounded-sm px-2 py-1 text-sm leading-none",
      themeBlue: "bg-(--theme-blue-background) text-(--text-accent) rounded-sm px-2 py-1 text-sm leading-none",
      infoPill: "rounded-full bg-info-soft px-3 py-1.5 text-xs font-medium text-info",
      outline:
        "rounded-sm border border-default bg-transparent px-2 py-1 text-xs leading-none font-medium text-secondary",
      outlinePill: "h-6 rounded-full border border-subtle px-2.5 text-xs leading-4 font-semibold text-secondary",
      identity:
        "max-w-full min-w-0 rounded-xl border border-default px-3 py-2 text-heading-lg leading-7 font-medium wrap-anywhere text-default select-text",
      neutral:
        "h-7 gap-1.5 rounded-full border border-default bg-surface-secondary px-2.5 text-sm leading-none font-medium whitespace-nowrap text-secondary",
      neutralCompact:
        "h-6 gap-1 rounded-md border border-default bg-surface-secondary px-2 text-xs leading-none font-medium whitespace-nowrap text-secondary",
      recipient:
        "h-7 gap-1.5 rounded-md bg-secondary-soft px-2 text-sm leading-none font-normal whitespace-nowrap text-default",
      offer:
        "min-h-5 gap-1 rounded-[6px] bg-chart-green/15 px-2.5 py-1 text-xs font-medium text-chart-green tabular-nums light:text-(color:--green-700)",
      promotion:
        "min-h-6 rounded-full bg-chart-purple/10 px-2.5 text-sm leading-none font-medium whitespace-nowrap text-chart-purple",
      success:
        "min-h-5 rounded-full bg-success-soft-alpha px-2 text-xs font-medium text-success-soft-alpha tabular-nums",
      warning: "min-h-5 rounded-full bg-warning-soft-alpha px-2 text-xs font-medium text-warning-soft-alpha",
      caution: "min-h-5 rounded-full bg-caution-soft-alpha px-2 text-xs font-medium text-caution-soft-alpha",
      danger: "min-h-5 rounded-full bg-danger-soft-alpha px-2 text-xs font-medium text-danger-soft-alpha",
      tip: "min-h-5 rounded-full bg-tip-soft px-2 text-xs leading-none font-medium text-tip",
      tipInset:
        "min-h-5 rounded-[calc(var(--radius-2xl)-var(--spacing)*2-1px)] bg-tip-soft px-2 text-xs leading-none font-medium text-tip",
      internal:
        "rounded-full bg-(--color-background-internal-badge) px-2.5 py-1 text-xs font-medium text-(--color-text-internal-badge)",
      reserve: "gap-1 rounded-full bg-chart-yellow/15 px-3 py-1 text-sm leading-5 font-semibold text-chart-yellow",
      recording: "h-5 rounded-sidebar-inset bg-text-info/10 px-1.5 text-info dark:bg-text-info/15",
    }
    i.d(
      r,
      {},
      {
        E: function (e) {
          let r,
            i,
            l,
            o = (0, a.c)(10),
            { ref: c, children: d, className: u, variant: p } = e,
            _ = void 0 === p ? "default" : p,
            m = s[_]
          return (
            o[0] !== u || o[1] !== m
              ? ((r = (0, n.A)("inline-flex items-center", m, u)), (o[0] = u), (o[1] = m), (o[2] = r))
              : (r = o[2]),
            o[3] !== d || o[4] !== _
              ? ((i = "unread" === _ ? (0, t.jsx)("span", { className: "text-cap-trim", children: d }) : d),
                (o[3] = d),
                (o[4] = _),
                (o[5] = i))
              : (i = o[5]),
            o[6] !== c || o[7] !== r || o[8] !== i
              ? ((l = (0, t.jsx)("span", { ref: c, className: r, children: i })),
                (o[6] = c),
                (o[7] = r),
                (o[8] = i),
                (o[9] = l))
              : (l = o[9]),
            l
          )
        },
      },
    )
  },
  Yjer(e, r, i) {
    var t = i("dSuP"),
      a = i("T8X0"),
      n = i("yGJW"),
      s = i("vq5I")
    function l(e) {
      return "email" === e.recipient_type
        ? "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_EMAIL"
        : "group" === e.principal_type
          ? "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_GROUP"
          : "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_USER"
    }
    i.d(
      r,
      {},
      {
        GE: function (e) {
          return (0, s.QJ)(e, "file-request")
        },
        aS: function (e, r, i) {
          let s
          ;(null != r.isOwner &&
            (s = r.isOwner
              ? "CHATGPT_FILE_LIBRARY_SHARING_ACTOR_OWNER"
              : "CHATGPT_FILE_LIBRARY_SHARING_ACTOR_RECIPIENT"),
            (0, n.yy)(e, t.j6, {
              ...i,
              actor: s,
              resourceKind:
                "file" === r.sharingScope.resourceKind
                  ? "CHATGPT_FILE_LIBRARY_SHARING_RESOURCE_KIND_FILE"
                  : "CHATGPT_FILE_LIBRARY_SHARING_RESOURCE_KIND_FOLDER",
              libraryFileId: "file" === r.sharingScope.resourceKind ? r.sharingScope.libraryFileId : void 0,
              folderId: "folder" === r.sharingScope.resourceKind ? r.sharingScope.libraryFileId : void 0,
              shareSessionId: r.shareSessionId,
              productExperience: e.get(a.G$),
            }))
        },
        qT: function (e) {
          switch (e) {
            case "viewer":
              return "CHATGPT_FILE_LIBRARY_SHARING_ROLE_VIEWER"
            case "editor":
              return "CHATGPT_FILE_LIBRARY_SHARING_ROLE_EDITOR"
            case "commenter":
              return "CHATGPT_FILE_LIBRARY_SHARING_ROLE_COMMENTER"
            case void 0:
              return
          }
        },
        r6: function (e) {
          let r = e[0]
          if (null == r) return "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_MIXED"
          let i = l(r)
          return e.every((e) => l(e) === i) ? i : "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_MIXED"
        },
      },
    )
  },
  TzhQ(e, r, i) {
    var t = i("meUz"),
      a = i("Kwur"),
      n = i("nqea")
    i.d(
      r,
      {},
      {
        m: function ({ scope: e, assertCurrentScope: r }) {
          let i =
              "file" === e.resourceKind
                ? "/files/library/files/{library_file_id}"
                : "/files/library/directories/{directory_id}",
            s =
              "file" === e.resourceKind
                ? { parameters: { path: { library_file_id: e.libraryFileId } } }
                : { parameters: { path: { directory_id: e.libraryFileId } } },
            l =
              "file" === e.resourceKind
                ? { parameters: { path: { library_file_id: e.libraryFileId }, query: { include_profile_photos: !0 } } }
                : { parameters: { path: { directory_id: e.libraryFileId }, query: { include_profile_photos: !0 } } }
          function o() {
            if ((r(), 0 === e.accountId.length || 0 === e.accountUserId.length || 0 === e.libraryFileId.length))
              throw Error("Library sharing account scope is unavailable")
          }
          async function c(r, i) {
            ;(o(), i?.throwIfAborted())
            let t = { ...(0, a.Zj)(), "ChatGPT-Account-Id": e.accountId }
            ;(o(), i?.throwIfAborted())
            let n = await r({ additionalHeaders: t, signal: i })
            return (o(), i?.throwIfAborted(), n)
          }
          function d(r, i) {
            if (
              !(0, n.t4)(r.resource, e) ||
              "user" !== r.owner.principal_type ||
              0 === r.owner.principal_id.length ||
              (0, n.nD)(r.owner) !== (0, n.nD)(i)
            )
              throw Error("Invalid Library effective-access owner or resource scope")
          }
          function u(r, i) {
            let t = r[i]
            if (!(0, n.t4)(r.resource, e) || "user" !== t.principal_type || t.principal_id !== e.accountUserId)
              throw Error("Invalid Library access-request response scope")
            let a = new Set(r.recipients.map(n.nD)),
              s = new Set(r.decisions.map(({ recipient: e }) => (0, n.nD)(e)))
            for (let e of r.already_satisfied_recipients ?? []) {
              let r = (0, n.nD)(e)
              if (!a.has(r) || s.has(r)) throw Error("Invalid Library access-request terminal history")
              s.add(r)
            }
          }
          async function p(r, { cursor: t, signal: n } = {}) {
            let s = await c(
              (n) =>
                a.Request.safeGet("requester" === r ? `${i}/access-requests/mine` : `${i}/access-requests`, {
                  ...n,
                  ...("file" === e.resourceKind
                    ? {
                        parameters: {
                          path: { library_file_id: e.libraryFileId },
                          query: { cursor: t, include_profile_photos: !0 },
                        },
                      }
                    : {
                        parameters: {
                          path: { directory_id: e.libraryFileId },
                          query: { cursor: t, include_profile_photos: !0 },
                        },
                      }),
                }),
              n,
            )
            for (let e of s.requests) u(e, r)
            return s
          }
          return {
            resolveRecipient: (e, r) =>
              (0, t._qC)(
                c((r) => a.Request.safePost("/sharing/recipients/resolve", { ...r, requestBody: { email: e } }), r),
                r,
              ),
            async getSharingState(r) {
              let t = await c((e) => a.Request.safeGet(`${i}/sharing-state`, { ...e, ...l }), r)
              if (!(0, n.Sr)(t, e)) throw Error("Invalid Library sharing-state response scope")
              return t
            },
            async getShares(r, t) {
              let s,
                l,
                o = [],
                d = new Set()
              do {
                if (
                  ((l = await c(
                    (r) =>
                      a.Request.safeGet(`${i}/shares`, {
                        ...r,
                        ...("file" === e.resourceKind
                          ? {
                              parameters: {
                                path: { library_file_id: e.libraryFileId },
                                query: { cursor: s, include_profile_photos: !0 },
                              },
                            }
                          : {
                              parameters: {
                                path: { directory_id: e.libraryFileId },
                                query: { cursor: s, include_profile_photos: !0 },
                              },
                            }),
                      }),
                    t,
                  )),
                  !(0, n.t4)(l.resource, e) ||
                    "user" !== l.owner.principal_type ||
                    0 === l.owner.principal_id.length ||
                    (0, n.nD)(l.owner) !== (0, n.nD)(r) ||
                    l.shares.some((r) => !(0, n.t4)(r.resource, e)))
                )
                  throw Error("Invalid Library shares owner or resource scope")
                if (null != l.next_cursor) {
                  if (d.has(l.next_cursor)) throw Error("Repeated Library shares cursor")
                  d.add(l.next_cursor)
                }
                ;(o.push(...l.shares), (s = l.next_cursor))
              } while (null != s)
              return { ...l, shares: o }
            },
            async getEffectiveAccess(e, r) {
              let t = await c((e) => a.Request.safeGet(`${i}/effective-access`, { ...e, ...l }), r)
              return (d(t, e), t)
            },
            async getCollaborators({ accessRequestIds: r = [], signal: t } = {}) {
              let s = (0, n.b3)(r),
                o = await c(
                  (e) =>
                    a.Request.safeGet(`${i}/collaborators`, {
                      ...e,
                      additionalHeaders:
                        0 === s.length
                          ? e.additionalHeaders
                          : { ...e.additionalHeaders, "x-oai-library-access-request-ids": s.join(",") },
                      ...l,
                    }),
                  t,
                )
              if (!(0, n.t4)(o.resource, e) || "user" !== o.owner.principal_type || 0 === o.owner.principal_id.length)
                throw Error("Invalid Library collaborators response scope")
              return o
            },
            async createShare({ expectedInvitationId: r, recipient: t, roleId: s }) {
              let l = (0, n.rP)(s, e.resourceKind)
              if (null == l) throw Error("Invalid Library sharing role")
              let o = await c((s) =>
                a.Request.safePost(
                  `${i}/shares`,
                  "file" === e.resourceKind
                    ? {
                        ...s,
                        parameters: { path: { library_file_id: e.libraryFileId } },
                        requestBody: { expected_invitation_id: r, recipient: t, role_id: n.F2.file[l] },
                      }
                    : {
                        ...s,
                        parameters: { path: { directory_id: e.libraryFileId } },
                        requestBody: { expected_invitation_id: r, recipient: t, role_id: n.F2.folder[l] },
                      },
                ),
              )
              if (
                !(0, n.t4)(o.resource, e) ||
                o.role_id !== s ||
                ("principal" === t.recipient_type &&
                  ("principal" !== o.recipient.recipient_type ||
                    o.recipient.principal_id !== t.principal_id ||
                    (o.recipient.principal_type ?? "user") !== (t.principal_type ?? "user")))
              )
                throw Error("Invalid Library invitation response scope")
              return o
            },
            async removeShare(r) {
              let t = r.recipient
              if (!(0, n.t4)(r.resource, e)) throw Error("Library share removal is no longer available")
              if (
                "principal" === t.recipient_type &&
                null != t.principal_type &&
                "user" !== t.principal_type &&
                "group" !== t.principal_type
              )
                throw Error("Invalid Library share removal recipient")
              let s = "principal" === t.recipient_type && "group" === t.principal_type ? "group" : "user",
                l =
                  "principal" === t.recipient_type
                    ? {
                        recipient_principal_type: s,
                        recipient_principal_id: t.principal_id,
                        expected_status: r.status,
                        expected_role_id: r.role_id,
                      }
                    : void 0
              await c((t) =>
                a.Request.safeDelete(`${i}/shares/{share_id}`, {
                  ...t,
                  ...("file" === e.resourceKind
                    ? { parameters: { path: { library_file_id: e.libraryFileId, share_id: r.share_id }, query: l } }
                    : { parameters: { path: { directory_id: e.libraryFileId, share_id: r.share_id }, query: l } }),
                }),
              )
            },
            async updateLinkAccess({ expectedOwner: r, expectedInvitationId: t, expectedRoleId: s, linkAccess: l }) {
              if ("workspace" === l.mode && l.workspaceId !== e.accountId)
                throw Error("Library link sharing workspace is outside the account scope")
              let o = await c((r) =>
                  a.Request.safePatch(
                    `${i}/sharing-state`,
                    "file" === e.resourceKind
                      ? {
                          ...r,
                          parameters: { path: { library_file_id: e.libraryFileId } },
                          requestBody:
                            "workspace" === l.mode
                              ? {
                                  expected_invitation_id: t,
                                  link_access: "workspace",
                                  workspace_id: l.workspaceId,
                                  role_id: n.F2.file[l.role],
                                }
                              : { expected_invitation_id: t, expected_role_id: s, link_access: "collaborators_only" },
                        }
                      : {
                          ...r,
                          parameters: { path: { directory_id: e.libraryFileId } },
                          requestBody:
                            "workspace" === l.mode
                              ? {
                                  expected_invitation_id: t,
                                  link_access: "workspace",
                                  workspace_id: l.workspaceId,
                                  role_id: n.F2.folder[l.role],
                                }
                              : { expected_invitation_id: t, expected_role_id: s, link_access: "collaborators_only" },
                        },
                  ),
                ),
                d = (0, n.Sq)({ scope: e, sharingState: o })
              if (
                (0, n.nD)(o.owner.principal) !== (0, n.nD)(r) ||
                d?.mode !== l.mode ||
                ("workspace" === l.mode &&
                  ("workspace" !== d.mode || d.workspaceId !== l.workspaceId || d.role !== l.role))
              )
                throw Error("Library link access change was not confirmed")
              return o
            },
            async previewAccessChange({ recipient: r, desiredRole: t }) {
              let l = await c((e) =>
                a.Request.safePost(`${i}/access-change/preview`, {
                  ...e,
                  ...s,
                  requestBody: { recipient: { recipient_type: "principal", ...r }, desired_role: t },
                }),
              )
              if (!(0, n.t4)(l.resource, e) || (0, n.nD)(l.recipient) !== (0, n.nD)(r) || l.desired_role !== t)
                throw Error("Invalid Library access-change preview scope")
              return l
            },
            async applyAccessChange(r, t) {
              if (!(0, n.t4)(r.resource, e)) throw Error("Invalid Library access-change confirmation scope")
              let l = await c((e) =>
                a.Request.safePost(`${i}/access-change/apply`, {
                  ...e,
                  ...s,
                  requestBody: {
                    recipient: { recipient_type: "principal", ...r.recipient },
                    desired_role: r.desired_role,
                    fingerprint: r.fingerprint,
                  },
                }),
              )
              return (d(l.effective_access, t), l)
            },
            getOwnerAccessRequests: (e) => p("resource_owner", e),
            getRequesterAccessRequests: (e) => p("requester", e),
            async createAccessRequest({ recipients: r, role: t }) {
              let s = n.F2[e.resourceKind][t],
                l = await c((s) =>
                  a.Request.safePost(
                    `${i}/access-requests`,
                    "file" === e.resourceKind
                      ? {
                          ...s,
                          parameters: { path: { library_file_id: e.libraryFileId } },
                          requestBody: { recipients: r, requested_role_id: n.F2.file[t] },
                        }
                      : {
                          ...s,
                          parameters: { path: { directory_id: e.libraryFileId } },
                          requestBody: { recipients: r, requested_role_id: n.F2.folder[t] },
                        },
                  ),
                )
              if ((u(l, "requester"), l.requested_role_id !== s))
                throw Error("Invalid Library access-request role response")
              if (
                r.some(
                  (e) =>
                    "principal" === e.recipient_type &&
                    !l.recipients.some(
                      (r) => r.principal_id === e.principal_id && r.principal_type === (e.principal_type ?? "user"),
                    ),
                )
              )
                throw Error("Invalid Library access-request recipient response")
              return l
            },
            async decideAccessRequestGroup({ decision: r, recipient: t, requests: s }) {
              let l = s[0]
              if (null == l) throw Error("Invalid Library access-request group")
              let d = (0, n.M4)({ recipient: t, request: l }),
                p = new Set()
              for (let e of s) {
                if (
                  (u(e, "resource_owner"),
                  p.has(e.request_id) ||
                    (0, n.M4)({ recipient: t, request: e }) !== d ||
                    !(0, n.YB)(e).some((e) => (0, n.nD)(e) === (0, n.nD)(t)))
                )
                  throw Error("Invalid Library access-request group")
                p.add(e.request_id)
              }
              let _ = []
              for (let l of s)
                try {
                  let s = await (async function ({ decision: r, recipient: t, requestId: s }) {
                    let l = await c((n) =>
                      a.Request.safePost(`${i}/access-requests/{request_id}/${r}`, {
                        ...n,
                        ...("file" === e.resourceKind
                          ? { parameters: { path: { library_file_id: e.libraryFileId, request_id: s } } }
                          : { parameters: { path: { directory_id: e.libraryFileId, request_id: s } } }),
                        requestBody: { recipient: { recipient_type: "principal", ...t } },
                      }),
                    )
                    if (
                      (u(l, "resource_owner"),
                      l.request_id !== s ||
                        !l.decisions.some(
                          (i) =>
                            (0, n.nD)(i.recipient) === (0, n.nD)(t) &&
                            i.decision === ("approve" === r ? "approved" : "declined") &&
                            "user" === i.decided_by.principal_type &&
                            i.decided_by.principal_id === e.accountUserId,
                        ))
                    )
                      throw Error("Library access-request decision was not confirmed")
                    return l
                  })({ decision: r, recipient: t, requestId: l.request_id })
                  if (
                    s.created_at !== l.created_at ||
                    (0, n.nD)(s.requester) !== (0, n.nD)(l.requester) ||
                    (0, n.M4)({ recipient: t, request: s }) !== d
                  )
                    throw Error("Invalid Library access-request generation response")
                  _.push(s)
                } catch {
                  o()
                  break
                }
              return { confirmedRequests: _, remainingRequests: s.slice(_.length) }
            },
          }
        },
      },
    )
  },
  ZjdM(e, r, i) {
    i.d(r, { LibraryShareDialogBody: () => eZ })
    var t = i("alUj"),
      a = i("niyd"),
      n = i("YUZl"),
      s = i("fkqc"),
      l = i("V6y6"),
      o = i("Qj3r"),
      c = i("N1y6"),
      d = i("fo2r"),
      u = i("AApV"),
      p = i("Uokk"),
      _ = i("OFP1"),
      m = i("SgPg"),
      f = i("w5lF"),
      h = i("OAko"),
      y = i("MM0V"),
      g = i("mUDD"),
      b = i("bVeK"),
      v = i("SGsN"),
      x = i("GaA7"),
      I = i("OWtl"),
      w = i("akkX"),
      S = i("wuZu"),
      A = i("IZAr"),
      R = i("JGmX"),
      E = i("FwqS"),
      C = i("jnsB"),
      q = i("CFGX"),
      T = i("LKbA"),
      j = i("rvFo"),
      L = i("eShZ")
    function k(e) {
      let r,
        i,
        n,
        s = (0, a.c)(4),
        { onRetry: l } = e
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, t.jsx)(p.A, {
              id: "librarySharing.access.incomplete",
              defaultMessage: "Couldn't load all access details. Some sharing actions are unavailable",
            })),
            (i = (0, t.jsx)(p.A, { id: "librarySharing.retry", defaultMessage: "Retry" })),
            (s[0] = r),
            (s[1] = i))
          : ((r = s[0]), (i = s[1])),
        s[2] !== l
          ? ((n = (0, t.jsx)(g.OO, {
              children: (0, t.jsx)(y.l, {
                type: "error",
                role: "alert",
                content: r,
                primaryCtaText: i,
                onPrimaryCtaClick: l,
              }),
            })),
            (s[2] = l),
            (s[3] = n))
          : (n = s[3]),
        n
      )
    }
    var M = i("JOAf"),
      N = i("wBBm"),
      F = i("VsZQ"),
      K = i("Yjer"),
      D = i("nqea")
    async function G(
      e,
      r,
      {
        includeShares: i = !1,
        preserveLibraryBrowse: t = !1,
        preserveEffectiveAccess: a = !1,
        preserveState: n = !1,
      } = {},
    ) {
      let s = (0, D.X1)(r, "state").slice(0, "folder" === r.resourceKind ? 3 : 5)
      e.invalidateQueries({ queryKey: s, predicate: (e) => "badge" === e.queryKey[5] })
      let l = e.invalidateQueries({
        queryKey: s,
        predicate: (e) =>
          "badge" !== e.queryKey[5] &&
          (i || "shares" !== e.queryKey[5]) &&
          (!n || e.queryKey[3] !== r.resourceKind || e.queryKey[4] !== r.libraryFileId || "state" !== e.queryKey[5]) &&
          (!a ||
            e.queryKey[3] !== r.resourceKind ||
            e.queryKey[4] !== r.libraryFileId ||
            "effective-access" !== e.queryKey[5]),
      })
      ;(e.invalidateQueries({ queryKey: ["appgen-library-cloud-files", r.accountId] }),
        e.invalidateQueries({
          queryKey: ["library-api", r.accountId],
          predicate: ({ queryKey: e }) => !t || "browse" !== e[3],
        }),
        await l)
    }
    var P = i("Te1l")
    function O(e) {
      let r,
        i,
        n,
        o,
        c,
        _,
        f,
        h,
        x,
        w,
        A,
        R,
        E,
        C,
        q = (0, a.c)(79),
        { analytics: L, api: k, canApprove: O, canDecide: Y, disabled: Q, isCurrentSession: W, sharingScope: V } = e,
        X = (0, d.gh)(I.u),
        J = (0, F.A)(),
        Z = (0, l.jE)()
      q[0] !== L.shareSessionId || q[1] !== Z || q[2] !== V
        ? ((r = () => (0, P.X)(Z, V, "owner-access-requests", L.shareSessionId)),
          (q[0] = L.shareSessionId),
          (q[1] = Z),
          (q[2] = V),
          (q[3] = r))
        : (r = q[3])
      let [ee] = (0, u.useState)(r),
        er = (0, u.useId)(),
        [ei, et] = (0, u.useState)(!1),
        [ea, en] = (0, u.useState)($)
      ;(q[4] !== ee || q[5] !== V
        ? ((i = [...(0, D.X1)(V, "owner-access-requests"), "pages", ee]), (q[4] = ee), (q[5] = V), (q[6] = i))
        : (i = q[6]),
        q[7] !== k
          ? ((n = (e) => {
              let { pageParam: r, signal: i } = e
              return k.getOwnerAccessRequests({ cursor: r, signal: i })
            }),
            (q[7] = k),
            (q[8] = n))
          : (n = q[8]),
        q[9] !== Y || q[10] !== i || q[11] !== n
          ? ((o = {
              enabled: Y,
              queryKey: i,
              queryFn: n,
              initialPageParam: null,
              getNextPageParam: z,
              retry: !1,
              staleTime: j.D.THIRTY_SECONDS,
            }),
            (q[9] = Y),
            (q[10] = i),
            (q[11] = n),
            (q[12] = o))
          : (o = q[12]))
      let {
        data: es,
        isError: el,
        isFetching: eo,
        isSuccess: ec,
        hasNextPage: ed,
        fetchNextPage: eu,
        refetch: ep,
      } = (0, M.q)(o)
      q[13] !== L || q[14] !== X || q[15] !== V
        ? ((c = (e, r, i, t) => {
            let { decision: a, row: n } = e
            ;(0, K.aS)(X, L, {
              action:
                "approve" === a
                  ? "CHATGPT_FILE_LIBRARY_SHARING_ACTION_APPROVE_ACCESS_REQUEST"
                  : "CHATGPT_FILE_LIBRARY_SHARING_ACTION_DECLINE_ACCESS_REQUEST",
              outcome: r,
              operationId: i,
              error: (0, K.GE)(t),
              recipientKind:
                "group" === n.recipient.principal_type
                  ? "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_GROUP"
                  : "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_USER",
              recipientCount: 1,
              role: (0, K.qT)((0, D.rP)(n.request.requested_role_id, V.resourceKind)),
            })
          }),
          (q[13] = L),
          (q[14] = X),
          (q[15] = V),
          (q[16] = c))
        : (c = q[16])
      let e_ = c
      ;(q[17] !== V ? ((_ = (0, D.X1)(V, "state")), (q[17] = V), (q[18] = _)) : (_ = q[18]),
        q[19] !== k || q[20] !== O || q[21] !== Y || q[22] !== W
          ? ((f = (e) => {
              let { decision: r, row: i } = e
              if (!W() || !Y || ("approve" === r && !O))
                throw Error("Library access-request decisions are not permitted")
              return k.decideAccessRequestGroup({ decision: r, recipient: i.recipient, requests: i.requests })
            }),
            (q[19] = k),
            (q[20] = O),
            (q[21] = Y),
            (q[22] = W),
            (q[23] = f))
          : (f = q[23]),
        q[24] !== W || q[25] !== e_
          ? ((h = (e) => {
              let r = crypto.randomUUID()
              return (W() && e_(e, "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED", r), r)
            }),
            (q[24] = W),
            (q[25] = e_),
            (q[26] = h))
          : (h = q[26]),
        q[27] !== W || q[28] !== e_ || q[29] !== X
          ? ((w = (e, r, i) => {
              let { confirmedRequests: a, remainingRequests: n } = e
              if (!W()) return
              let s = "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED"
              ;(n.length > 0 &&
                (s =
                  0 === a.length
                    ? "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED"
                    : "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_PARTIAL"),
                e_(r, s, i),
                en((e) => new Set([...e, ...a.map((e) => (0, D.d7)({ request: e, recipient: r.row.recipient }))])),
                n.length > 0 &&
                  (a.length > 0
                    ? X.get(v.Id).warning(
                        (0, t.jsx)(p.A, {
                          id: "librarySharing.requests.partial",
                          defaultMessage: "Some requests were updated. Review the remaining requests and try again",
                        }),
                      )
                    : X.get(v.Id).danger(
                        (0, t.jsx)(p.A, {
                          id: "librarySharing.requests.updateError",
                          defaultMessage: "Couldn't update this request. Try again",
                        }),
                        { errorAnalytics: { toastId: "librarySharing.requests.updateError" } },
                      )))
            }),
            (x = (e, r, i) => {
              W() &&
                (e_(r, "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED", i, e),
                X.get(v.Id).danger(
                  (0, t.jsx)(p.A, {
                    id: "librarySharing.requests.updateError",
                    defaultMessage: "Couldn't update this request. Try again",
                  }),
                  { errorAnalytics: { toastId: "librarySharing.requests.updateError" } },
                ))
            }),
            (q[27] = W),
            (q[28] = e_),
            (q[29] = X),
            (q[30] = x),
            (q[31] = w))
          : ((x = q[30]), (w = q[31])),
        q[32] !== W || q[33] !== Z || q[34] !== V
          ? ((A = () => {
              W() && G(Z, V, { includeShares: !0 })
            }),
            (q[32] = W),
            (q[33] = Z),
            (q[34] = V),
            (q[35] = A))
          : (A = q[35]),
        q[36] !== x || q[37] !== A || q[38] !== _ || q[39] !== f || q[40] !== h || q[41] !== w
          ? ((R = {
              mutationKey: _,
              networkMode: "always",
              retry: !1,
              mutationFn: f,
              onMutate: h,
              onSuccess: w,
              onError: x,
              onSettled: A,
            }),
            (q[36] = x),
            (q[37] = A),
            (q[38] = _),
            (q[39] = f),
            (q[40] = h),
            (q[41] = w),
            (q[42] = R))
          : (R = q[42]))
      let { mutate: em, isPending: ef } = (0, N.n)(R)
      if (!Y) return null
      if (el) {
        let e, r, i, a
        return (
          q[43] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(p.A, {
                id: "librarySharing.requests.loadError",
                defaultMessage: "Couldn't load requests to share",
              })),
              (q[43] = e))
            : (e = q[43]),
          q[44] !== W || q[45] !== ep
            ? ((r = () => {
                W() && ep()
              }),
              (q[44] = W),
              (q[45] = ep),
              (q[46] = r))
            : (r = q[46]),
          q[47] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, t.jsx)(p.A, { id: "librarySharing.requests.retry", defaultMessage: "Retry" })), (q[47] = i))
            : (i = q[47]),
          q[48] !== eo || q[49] !== r
            ? ((a = (0, t.jsx)(g.OO, {
                children: (0, t.jsx)(y.l, {
                  type: "error",
                  role: "alert",
                  content: e,
                  isPrimaryCtaDisabled: eo,
                  onPrimaryCtaClick: r,
                  primaryCtaText: i,
                }),
              })),
              (q[48] = eo),
              (q[49] = r),
              (q[50] = a))
            : (a = q[50]),
          a
        )
      }
      if (!ec) return null
      if (
        q[51] !== O ||
        q[52] !== Y ||
        q[53] !== es?.pages ||
        q[54] !== es?.pages.at ||
        q[55] !== es?.pages.flatMap ||
        q[56] !== Q ||
        q[57] !== ei ||
        q[58] !== eu ||
        q[59] !== ed ||
        q[60] !== J ||
        q[61] !== W ||
        q[62] !== eo ||
        q[63] !== ef ||
        q[64] !== em ||
        q[65] !== ep ||
        q[66] !== er ||
        q[67] !== ea ||
        q[68] !== V
      ) {
        C = Symbol.for("react.early_return_sentinel")
        e: {
          let e, r, i, a
          q[71] !== ea
            ? ((e = (e) => {
                let [r, ...i] = e.requests.filter((r) => !ea.has((0, D.d7)({ request: r, recipient: e.recipient })))
                return null == r ? [] : [{ ...e, request: r, requests: [r, ...i] }]
              }),
              (q[71] = ea),
              (q[72] = e))
            : (e = q[72])
          let n = (0, D.qh)(es?.pages.flatMap(B) ?? []).flatMap(e),
            l = es?.pages.at(-1)?.next_cursor != null
          if (0 === n.length && !l) {
            C = null
            break e
          }
          q[73] !== es?.pages || q[74] !== es?.pages.flatMap
            ? ((r = new Map(es?.pages.flatMap(U))), (q[73] = es?.pages), (q[74] = es?.pages.flatMap), (q[75] = r))
            : (r = q[75])
          let o = r
          ;(q[76] !== ei
            ? ((i = () => et(!ei)),
              (a = ei ? (0, t.jsx)(b.Aq_, {}) : (0, t.jsx)(b.uM3, {})),
              (q[76] = ei),
              (q[77] = i),
              (q[78] = a))
            : ((i = q[77]), (a = q[78])),
            (E = (0, t.jsxs)(g.OO, {
              children: [
                (0, t.jsxs)(s.$, {
                  "aria-controls": er,
                  "aria-expanded": ei,
                  color: "secondary",
                  variant: "ghost",
                  size: "sm",
                  onClick: i,
                  children: [
                    a,
                    (0, t.jsx)(p.A, {
                      id: "librarySharing.requests.heading",
                      defaultMessage: "Requests to share ({count, number})",
                      values: { count: n.length },
                    }),
                  ],
                }),
                ei
                  ? (0, t.jsxs)("div", {
                      id: er,
                      className: "flex flex-col gap-3",
                      children: [
                        n.map((e) => {
                          let r,
                            i = o.get((0, D.nD)(e.recipient)),
                            a = o.get((0, D.nD)(e.request.requester)),
                            n = i?.display_name ?? i?.email,
                            l = a?.display_name ?? a?.email,
                            c = new Set(e.requests.map(H)).size - 1,
                            d = (0, D.rP)(e.request.requested_role_id, V.resourceKind)
                          return (
                            (r =
                              a?.display_name != null && null != a.email
                                ? (0, t.jsx)(p.A, {
                                    id: "librarySharing.requests.requestedByWithEmail",
                                    defaultMessage:
                                      "Requested by {name} ({email}){otherCount, plural, =0 {} one { and # other} other { and # others}}",
                                    values: { name: a.display_name, email: a.email, otherCount: c },
                                  })
                                : null != l
                                  ? (0, t.jsx)(p.A, {
                                      id: "librarySharing.requests.requestedBy",
                                      defaultMessage:
                                        "Requested by {name}{otherCount, plural, =0 {} one { and # other} other { and # others}}",
                                      values: { name: l, otherCount: c },
                                    })
                                  : (0, t.jsx)(p.A, {
                                      id: "librarySharing.requests.requestedByUnknown",
                                      defaultMessage:
                                        "Requested by a collaborator{otherCount, plural, =0 {} one { and # other} other { and # others}}",
                                      values: { otherCount: c },
                                    })),
                            (0, t.jsx)(
                              S.h,
                              {
                                avatar: (0, t.jsx)(m.T, {
                                  avatarUrl: i?.avatar_url,
                                  colorKey: e.recipient.principal_id,
                                  name: n ?? null,
                                  size: "sm",
                                }),
                                label:
                                  n ??
                                  (0, t.jsx)(p.A, {
                                    id: "librarySharing.requests.recipientFallback",
                                    defaultMessage: "Collaborator",
                                  }),
                                secondaryLabel: (0, t.jsxs)(t.Fragment, {
                                  children: [
                                    i?.email == null ? null : (0, t.jsx)("div", { children: i.email }),
                                    (0, t.jsx)("div", { children: r }),
                                  ],
                                }),
                                size: "compact",
                                trailingContent: (0, t.jsxs)("div", {
                                  className: "flex items-center gap-2",
                                  children: [
                                    (0, t.jsx)("span", {
                                      className: "text-sm text-codex-description",
                                      children: (0, t.jsx)(T.u, { permission: d }),
                                    }),
                                    (0, t.jsx)(s.$, {
                                      "aria-label":
                                        null == n
                                          ? J.formatMessage({
                                              id: "librarySharing.requests.approveUnknownLabel",
                                              defaultMessage: "Approve access request",
                                            })
                                          : J.formatMessage(
                                              {
                                                id: "librarySharing.requests.approveLabel",
                                                defaultMessage: "Approve access for {name}",
                                              },
                                              { name: n },
                                            ),
                                      color: "secondary",
                                      disabled: Q || ef || !O || ("viewer" !== d && "editor" !== d),
                                      size: "sm",
                                      onClick: () => {
                                        W() && Y && O && em({ decision: "approve", row: e })
                                      },
                                      children: (0, t.jsx)(p.A, {
                                        id: "librarySharing.requests.approve",
                                        defaultMessage: "Approve",
                                      }),
                                    }),
                                    (0, t.jsx)(s.$, {
                                      "aria-label":
                                        null == n
                                          ? J.formatMessage({
                                              id: "librarySharing.requests.declineUnknownLabel",
                                              defaultMessage: "Decline access request",
                                            })
                                          : J.formatMessage(
                                              {
                                                id: "librarySharing.requests.declineLabel",
                                                defaultMessage: "Decline access for {name}",
                                              },
                                              { name: n },
                                            ),
                                      color: "secondary",
                                      variant: "ghost",
                                      disabled: Q || ef,
                                      size: "sm",
                                      onClick: () => {
                                        W() && Y && em({ decision: "decline", row: e })
                                      },
                                      children: (0, t.jsx)(p.A, {
                                        id: "librarySharing.requests.decline",
                                        defaultMessage: "Decline",
                                      }),
                                    }),
                                  ],
                                }),
                              },
                              (0, D.M4)(e),
                            )
                          )
                        }),
                        l
                          ? (0, t.jsx)(s.$, {
                              size: "xl",
                              type: "button",
                              color: "secondary",
                              disabled: Q || ef || eo,
                              loading: eo,
                              onClick: () => {
                                W() && (ed ? eu() : ep())
                              },
                              children: (0, t.jsx)(p.A, {
                                id: "librarySharing.requests.loadMore",
                                defaultMessage: "Load more requests",
                              }),
                            })
                          : null,
                      ],
                    })
                  : null,
              ],
            })))
        }
        ;((q[51] = O),
          (q[52] = Y),
          (q[53] = es?.pages),
          (q[54] = es?.pages.at),
          (q[55] = es?.pages.flatMap),
          (q[56] = Q),
          (q[57] = ei),
          (q[58] = eu),
          (q[59] = ed),
          (q[60] = J),
          (q[61] = W),
          (q[62] = eo),
          (q[63] = ef),
          (q[64] = em),
          (q[65] = ep),
          (q[66] = er),
          (q[67] = ea),
          (q[68] = V),
          (q[69] = E),
          (q[70] = C))
      } else ((E = q[69]), (C = q[70]))
      return C !== Symbol.for("react.early_return_sentinel") ? C : E
    }
    function H(e) {
      return (0, D.nD)(e.requester)
    }
    function U(e) {
      return e.principal_identities.map(Y)
    }
    function Y(e) {
      return [(0, D.nD)(e.principal), e]
    }
    function B(e) {
      return e.requests
    }
    function z(e, r, i, t) {
      return null == e.next_cursor || t.includes(e.next_cursor) ? void 0 : e.next_cursor
    }
    function $() {
      return new Set()
    }
    var Q = i("TzhQ"),
      W = i("heYt"),
      V = i("Kx6F"),
      X = i("glqn"),
      J = i("JyQW")
    function Z(e) {
      let r,
        i,
        s,
        l,
        o = (0, a.c)(19),
        { shares: c, effectiveAccess: d, resourceKind: u, renderActions: _, draftRoles: f } = e
      if (
        o[0] !== f ||
        o[1] !== d?.collaborators ||
        o[2] !== d?.collaborators.filter ||
        o[3] !== _ ||
        o[4] !== u ||
        o[5] !== c.owner ||
        o[6] !== c.shares
      ) {
        s = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            a,
            l = d?.collaborators.filter((e) => {
              let { principal: r } = e
              return (
                ("user" === r.principal_type || "group" === r.principal_type) && (0, D.nD)(r) !== (0, D.nD)(c.owner)
              )
            }),
            h = new Map(l?.map(ee)),
            y = new Set(),
            g = c.shares.flatMap((e) => {
              let r = e.recipient
              if ("principal" === r.recipient_type) {
                let i = r.principal_type ?? "user",
                  t = `${i}:${r.principal_id}`
                return ("user" !== i && "group" !== i) || t === (0, D.nD)(c.owner)
                  ? []
                  : (y.add(t), [{ key: e.share_id, share: e, collaborator: h.get(t) }])
              }
              return [{ key: e.share_id, share: e }]
            })
          for (let e of l ?? []) {
            let r = (0, D.nD)(e.principal)
            y.has(r) || g.push({ key: `effective:${r}`, collaborator: e })
          }
          o[10] !== f
            ? ((e = (e) => {
                let { key: r } = e
                return !f?.has(r) || null != f.get(r)
              }),
              (o[10] = f),
              (o[11] = e))
            : (e = o[11])
          let v = g.filter(e)
          if (0 === v.length) {
            s = null
            break e
          }
          ;((r = "flex flex-col gap-1"),
            o[12] !== _ || o[13] !== u || o[14] !== c
              ? ((a = (e) => {
                  let { key: r, share: i, collaborator: a } = e,
                    s =
                      a?.email ??
                      i?.recipient_email ??
                      (i?.recipient.recipient_type === "email" ? i.recipient.email : void 0),
                    l =
                      i?.status !== "pending" || c.owner.principal_id.includes("__")
                        ? a?.display_name || i?.recipient_display_name || s || void 0
                        : s || void 0,
                    o = (0, D.rP)(a?.role_id ?? i?.role_id ?? "", u),
                    d =
                      a?.principal.principal_type === "group" ||
                      (i?.recipient.recipient_type === "principal" && "group" === i.recipient.principal_type),
                    f = null
                  a?.inherited &&
                    (f =
                      a.source?.resource_display_name == null
                        ? (0, t.jsx)(p.A, {
                            id: "librarySharing.collaborators.inheritedUnnamed",
                            defaultMessage: "Inherited from a parent folder",
                          })
                        : (0, t.jsx)(p.A, {
                            id: "librarySharing.collaborators.inherited",
                            defaultMessage: "Inherited from {folderName}",
                            values: { folderName: a.source.resource_display_name },
                          }))
                  let h =
                      null != f || a?.group_source != null
                        ? (0, t.jsxs)("div", {
                            className: "flex flex-col",
                            children: [
                              f,
                              a?.group_source != null
                                ? (0, t.jsx)(p.A, {
                                    id: "librarySharing.collaborators.groupAccess",
                                    defaultMessage: "Access through a group",
                                  })
                                : null,
                            ],
                          })
                        : null,
                    y = null == h ? void 0 : 0
                  return (0, t.jsx)(
                    S.h,
                    {
                      avatar: d
                        ? (0, t.jsx)(n.e, { size: 28, Icon: b.oJq })
                        : (0, t.jsx)(m.T, {
                            size: "group",
                            avatarUrl: a?.avatar_url ?? i?.recipient_avatar_url,
                            colorKey:
                              a?.principal.principal_id ??
                              (i?.recipient.recipient_type === "principal"
                                ? i.recipient.principal_id
                                : s?.toLowerCase()),
                            name: l ?? null,
                          }),
                      label:
                        l ??
                        (0, t.jsx)(p.A, { id: "librarySharing.collaborators.unnamed", defaultMessage: "Collaborator" }),
                      secondaryLabel: (0, t.jsxs)("div", {
                        className: "flex flex-col",
                        children: [
                          null != s && s !== l ? (0, t.jsx)("span", { children: s }) : null,
                          i?.status === "pending"
                            ? (0, t.jsx)(p.A, {
                                id: "librarySharing.collaborators.inviteSent",
                                defaultMessage: "Invite sent",
                              })
                            : null,
                        ],
                      }),
                      trailingContent: (0, t.jsx)(J.m, {
                        content: h,
                        children:
                          null == _
                            ? (0, t.jsx)("span", {
                                className: "pe-2 text-sm text-tertiary",
                                tabIndex: y,
                                children: (0, t.jsx)(T.u, { permission: o }),
                              })
                            : (0, t.jsx)("span", {
                                className: "inline-flex",
                                tabIndex: y,
                                children: _({ key: r, share: i, collaborator: a, role: o, personName: l }),
                              }),
                      }),
                    },
                    r,
                  )
                }),
                (o[12] = _),
                (o[13] = u),
                (o[14] = c),
                (o[15] = a))
              : (a = o[15]),
            (i = v.map(a)))
        }
        ;((o[0] = f),
          (o[1] = d?.collaborators),
          (o[2] = d?.collaborators.filter),
          (o[3] = _),
          (o[4] = u),
          (o[5] = c.owner),
          (o[6] = c.shares),
          (o[7] = r),
          (o[8] = i),
          (o[9] = s))
      } else ((r = o[7]), (i = o[8]), (s = o[9]))
      return s !== Symbol.for("react.early_return_sentinel")
        ? s
        : (o[16] !== r || o[17] !== i
            ? ((l = (0, t.jsx)("div", { className: r, children: i })), (o[16] = r), (o[17] = i), (o[18] = l))
            : (l = o[18]),
          l)
    }
    function ee(e) {
      return [(0, D.nD)(e.principal), e]
    }
    function er(e) {
      let r,
        i,
        n,
        s,
        o,
        c,
        _,
        m,
        f,
        h,
        y,
        g,
        b,
        x,
        w,
        S,
        A,
        R,
        E,
        C = (0, a.c)(92),
        {
          api: q,
          sharingScope: j,
          analytics: L,
          shares: k,
          effectiveAccess: M,
          allowedRoles: F,
          canChange: P,
          canRemove: O,
          canRemoveEffective: H,
          disabled: U,
          isCurrentSession: Y,
          onStageChange: B,
        } = e,
        z = (0, d.gh)(I.u),
        $ = (0, l.jE)(),
        [Q, W] = (0, u.useState)(null)
      C[0] === Symbol.for("react.memo_cache_sentinel") ? ((r = new Map()), (C[0] = r)) : (r = C[0])
      let [V, J] = (0, u.useState)(r)
      C[1] !== j ? ((i = (0, D.X1)(j, "shares")), (C[1] = j), (C[2] = i)) : (i = C[2])
      let ee = i
      C[3] !== j ? ((n = (0, D.X1)(j, "effective-access")), (C[3] = j), (C[4] = n)) : (n = C[4])
      let er = n
      ;(C[5] !== j ? ((s = (0, D.X1)(j, "state")), (C[5] = j), (C[6] = s)) : (s = C[6]),
        C[7] !== F ||
        C[8] !== q ||
        C[9] !== P ||
        C[10] !== O ||
        C[11] !== H ||
        C[12] !== Y ||
        C[13] !== k ||
        C[14] !== j.resourceKind
          ? ((o = async (e) => {
              let r = "direct" === e.kind ? e.desiredRole : e.preview.desired_role
              if (
                !Y() ||
                (null != r && (!P || !F.includes(r))) ||
                (null == r && "effective" === e.kind && !H) ||
                (null == r && "direct" === e.kind && !O)
              )
                throw Error("Library access management is no longer permitted")
              return "effective" === e.kind
                ? { kind: "effective", preview: e.preview, result: await q.applyAccessChange(e.preview, k.owner) }
                : null == e.desiredRole
                  ? (await q.removeShare(e.share), { kind: "direct", share: e.share, updatedShare: null })
                  : {
                      kind: "direct",
                      share: e.share,
                      updatedShare: await q.createShare({
                        recipient: e.share.recipient,
                        roleId: D.F2[j.resourceKind][e.desiredRole],
                        expectedInvitationId: e.share.share_id,
                      }),
                    }
            }),
            (C[7] = F),
            (C[8] = q),
            (C[9] = P),
            (C[10] = O),
            (C[11] = H),
            (C[12] = Y),
            (C[13] = k),
            (C[14] = j.resourceKind),
            (C[15] = o))
          : (o = C[15]),
        C[16] !== L || C[17] !== Y || C[18] !== $ || C[19] !== z || C[20] !== ee || C[21] !== j
          ? ((c = async (e) => {
              await $.cancelQueries({ queryKey: ee.slice(0, 5) })
              let r = crypto.randomUUID()
              return (
                Y() &&
                  (0, K.aS)(z, L, {
                    ...e_(e, j),
                    outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED",
                    operationId: r,
                  }),
                r
              )
            }),
            (C[16] = L),
            (C[17] = Y),
            (C[18] = $),
            (C[19] = z),
            (C[20] = ee),
            (C[21] = j),
            (C[22] = c))
          : (c = C[22]),
        C[23] !== L || C[24] !== er || C[25] !== Y || C[26] !== $ || C[27] !== z || C[28] !== ee || C[29] !== j
          ? ((_ = async (e, r, i) => {
              if (!Y()) return
              let a = "effective" === e.kind && !0 === e.result.partial_failure,
                n = "effective" === e.kind ? e.preview.mutations.find(el) : void 0,
                s = "direct" === e.kind && null == e.updatedShare ? e.share : void 0,
                l =
                  s?.status === "active" && "principal" === s.recipient.recipient_type
                    ? (0, D.nD)({
                        principal_type: s.recipient.principal_type ?? "user",
                        principal_id: s.recipient.principal_id,
                      })
                    : void 0,
                o = $.getQueryData(er),
                c =
                  null != l &&
                  o?.complete === !0 &&
                  o.collaborators.every((e) => (0, D.nD)(e.principal) !== l || e.source?.invitation_id != null)
              if (
                (G($, null == n ? j : { ...j, resourceKind: "folder", libraryFileId: n.resource.resource_id }, {
                  includeShares:
                    a ||
                    ("effective" === e.kind &&
                      (1 !== e.preview.mutations.length || e.preview.mutations[0]?.invitation_id == null)),
                  preserveEffectiveAccess: c,
                }),
                await Promise.all([
                  "direct" === e.kind ||
                  (!a && 1 === e.preview.mutations.length && e.preview.mutations[0]?.invitation_id != null)
                    ? $.cancelQueries({ queryKey: ee, exact: !0 })
                    : void 0,
                  ("effective" === e.kind ? !a && e.result.effective_access.complete : null != e.updatedShare || c)
                    ? $.cancelQueries({ queryKey: er, exact: !0 })
                    : void 0,
                ]),
                Y())
              ) {
                if ("direct" === e.kind) {
                  if (
                    ($.setQueryData(ee, (r) =>
                      null == r
                        ? r
                        : {
                            ...r,
                            shares: r.shares.flatMap((r) =>
                              r.share_id !== e.share.share_id
                                ? [r]
                                : null == e.updatedShare
                                  ? []
                                  : [
                                      {
                                        ...r,
                                        ...e.updatedShare,
                                        recipient_display_name:
                                          e.updatedShare.recipient_display_name ?? r.recipient_display_name,
                                        recipient_email: e.updatedShare.recipient_email ?? r.recipient_email,
                                      },
                                    ],
                            ),
                          },
                    ),
                    null != e.updatedShare)
                  ) {
                    let r = e.updatedShare
                    $.setQueryData(er, (i) =>
                      null == i
                        ? i
                        : {
                            ...i,
                            collaborators: i.collaborators.map((i) =>
                              i.source?.invitation_id === e.share.share_id &&
                              !0 !== i.inherited &&
                              null == i.group_source
                                ? {
                                    ...i,
                                    role_id: r.role_id,
                                    direct_role_id: r.role_id,
                                    source: { ...i.source, role_id: r.role_id },
                                  }
                                : i,
                            ),
                          },
                    )
                  }
                  c &&
                    null != s &&
                    $.setQueryData(er, (e) =>
                      null == e
                        ? e
                        : {
                            ...e,
                            collaborators: e.collaborators.flatMap((e) =>
                              (0, D.nD)(e.principal) !== l
                                ? [e]
                                : e.source?.invitation_id === s.share_id && !0 !== e.inherited && null == e.group_source
                                  ? []
                                  : (!0 === e.inherited || null != e.group_source) && e.direct_role_id === s.role_id
                                    ? [{ ...e, direct_role_id: null }]
                                    : [e],
                            ),
                          },
                    )
                } else {
                  $.setQueryData(er, e.result.effective_access)
                  let r = a || 1 !== e.preview.mutations.length ? void 0 : e.preview.mutations[0]
                  r?.invitation_id != null &&
                    $.setQueryData(ee, (e) =>
                      null == e
                        ? e
                        : {
                            ...e,
                            shares: e.shares.flatMap((e) =>
                              e.share_id !== r.invitation_id
                                ? [e]
                                : null == r.new_role_id
                                  ? []
                                  : [{ ...e, role_id: r.new_role_id }],
                            ),
                          },
                    )
                }
                ;(W(null),
                  (0, K.aS)(z, L, {
                    ...e_(r, j),
                    outcome: a
                      ? "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_PARTIAL"
                      : "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED",
                    operationId: i,
                    succeededRecipientCount: a ? void 0 : 1,
                    failedRecipientCount: a ? 1 : void 0,
                  }),
                  a
                    ? z
                        .get(v.Id)
                        .warning(
                          (0, t.jsx)(p.A, {
                            id: "librarySharing.collaborators.partialChange",
                            defaultMessage:
                              "Some access changes couldn't be applied. Review the current permissions before trying again",
                          }),
                        )
                    : z
                        .get(v.Id)
                        .success(
                          (0, t.jsx)(p.A, {
                            id: "librarySharing.collaborators.updated",
                            defaultMessage: "Access updated",
                          }),
                        ))
              }
            }),
            (C[23] = L),
            (C[24] = er),
            (C[25] = Y),
            (C[26] = $),
            (C[27] = z),
            (C[28] = ee),
            (C[29] = j),
            (C[30] = _))
          : (_ = C[30]),
        C[31] !== L || C[32] !== Y || C[33] !== $ || C[34] !== z || C[35] !== j
          ? ((m = (e, r, i) => {
              if (!Y()) return
              ;(W(null),
                (0, K.aS)(z, L, {
                  ...e_(r, j),
                  outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED",
                  operationId: i,
                  failedRecipientCount: 1,
                  error: (0, K.GE)(e),
                }),
                z
                  .get(v.Id)
                  .danger(
                    (0, t.jsx)(p.A, {
                      id: "librarySharing.collaborators.updateFailed",
                      defaultMessage: "Couldn't update access. Review the current permissions and try again",
                    }),
                    { errorAnalytics: { toastId: "librarySharing.collaborators.updateFailed" } },
                  ))
              let a = "effective" === r.kind ? r.preview.mutations.find(es) : void 0
              G($, null == a ? j : { ...j, resourceKind: "folder", libraryFileId: a.resource.resource_id }, {
                includeShares: !0,
              })
            }),
            (C[31] = L),
            (C[32] = Y),
            (C[33] = $),
            (C[34] = z),
            (C[35] = j),
            (C[36] = m))
          : (m = C[36]),
        C[37] !== s || C[38] !== o || C[39] !== c || C[40] !== _ || C[41] !== m
          ? ((f = {
              mutationKey: s,
              networkMode: "always",
              retry: !1,
              mutationFn: o,
              onMutate: c,
              onSuccess: _,
              onError: m,
            }),
            (C[37] = s),
            (C[38] = o),
            (C[39] = c),
            (C[40] = _),
            (C[41] = m),
            (C[42] = f))
          : (f = C[42]))
      let { mutateAsync: ec, isPending: ed } = (0, N.n)(f)
      C[43] !== ec || C[44] !== B
        ? ((h = function (e, r) {
            ;(J((i) => {
              let t = new Map(i)
              return (
                null == r ? t.delete(e) : t.set(e, "direct" === r.kind ? r.desiredRole : r.preview.desired_role),
                t
              )
            }),
              B(
                `collaborator:${e}`,
                null == r
                  ? null
                  : {
                      kind: "collaborator",
                      save: () =>
                        ec(r)
                          .then(en, ea)
                          .finally(() => {
                            ;(J((r) => {
                              let i = new Map(r)
                              return (i.delete(e), i)
                            }),
                              B(`collaborator:${e}`, null))
                          }),
                    },
              ))
          }),
          (C[43] = ec),
          (C[44] = B),
          (C[45] = h))
        : (h = C[45])
      let eu = h
      ;(C[46] !== j ? ((y = (0, D.X1)(j, "state")), (C[46] = j), (C[47] = y)) : (y = C[47]),
        C[48] !== q || C[49] !== P || C[50] !== H || C[51] !== Y
          ? ((g = (e) => {
              let { collaborator: r, desiredRole: i } = e
              if (!Y() || (null == i ? !H : !P))
                throw Error("Library inherited access management is no longer permitted")
              return q.previewAccessChange({ recipient: r.principal, desiredRole: i })
            }),
            (C[48] = q),
            (C[49] = P),
            (C[50] = H),
            (C[51] = Y),
            (C[52] = g))
          : (g = C[52]),
        C[53] !== Y || C[54] !== $ || C[55] !== ee || C[56] !== j.resourceKind || C[57] !== eu
          ? ((b = (e, r) => {
              let { key: i, personName: t } = r
              if (Y())
                if (
                  !0 === e.affects_other_descendants ||
                  !0 === e.affects_other_group_members ||
                  e.mutations.some(
                    (r) =>
                      r.resource.resource_type !== e.resource.resource_type ||
                      r.resource.resource_id !== e.resource.resource_id ||
                      !0 === r.affects_other_descendants ||
                      !0 === r.affects_other_group_members,
                  )
                )
                  W({ key: i, personName: t, preview: e })
                else {
                  if (null != e.desired_role && 0 === e.mutations.length && "user" === e.recipient.principal_type) {
                    let r = $.getQueryData(ee)?.shares.find(
                      (r) =>
                        "active" === r.status &&
                        "principal" === r.recipient.recipient_type &&
                        (r.recipient.principal_type ?? "user") === "user" &&
                        r.recipient.principal_id === e.recipient.principal_id,
                    )
                    if (null != r && (0, D.rP)(r.role_id, j.resourceKind) !== e.desired_role)
                      return void eu(i, { kind: "direct", share: r, desiredRole: e.desired_role })
                  }
                  eu(i, { kind: "effective", preview: e })
                }
            }),
            (C[53] = Y),
            (C[54] = $),
            (C[55] = ee),
            (C[56] = j.resourceKind),
            (C[57] = eu),
            (C[58] = b))
          : (b = C[58]),
        C[59] !== Y || C[60] !== $ || C[61] !== z || C[62] !== j
          ? ((x = () => {
              Y() &&
                (z
                  .get(v.Id)
                  .danger(
                    (0, t.jsx)(p.A, {
                      id: "librarySharing.collaborators.previewFailed",
                      defaultMessage: "Couldn't check how this change affects access. Try again",
                    }),
                    { errorAnalytics: { toastId: "librarySharing.collaborators.previewFailed" } },
                  ),
                G($, j))
            }),
            (C[59] = Y),
            (C[60] = $),
            (C[61] = z),
            (C[62] = j),
            (C[63] = x))
          : (x = C[63]),
        C[64] !== y || C[65] !== g || C[66] !== b || C[67] !== x
          ? ((w = { mutationKey: y, networkMode: "always", retry: !1, mutationFn: g, onSuccess: b, onError: x }),
            (C[64] = y),
            (C[65] = g),
            (C[66] = b),
            (C[67] = x),
            (C[68] = w))
          : (w = C[68]))
      let { mutate: ep, isPending: em } = (0, N.n)(w),
        ef = U || ed || em
      return (
        C[69] !== F ||
        C[70] !== ef ||
        C[71] !== P ||
        C[72] !== O ||
        C[73] !== H ||
        C[74] !== V ||
        C[75] !== ep ||
        C[76] !== j.accountUserId ||
        C[77] !== eu
          ? ((S = (e) => {
              let { key: r, share: i, collaborator: a, role: n, personName: s } = e,
                l = V.get(r) ?? n
              if (
                (a?.principal.principal_type === "user" && a.principal.principal_id === j.accountUserId) ||
                (i?.recipient.recipient_type === "principal" &&
                  (i.recipient.principal_type ?? "user") === "user" &&
                  i.recipient.principal_id === j.accountUserId)
              )
                return (0, t.jsx)("span", {
                  className: "pe-4 text-sm text-tertiary",
                  children: (0, t.jsx)(T.u, { permission: n }),
                })
              let o =
                  null != a &&
                  i?.status !== "pending" &&
                  (null == i || !0 === a.inherited || null != a.group_source || "editor" === n),
                c = o ? F.filter(et) : F,
                d = (null != i && O) || (o && H)
              return (P && c.some((e) => e !== n)) || d
                ? (0, t.jsx)(X.e, {
                    indicatorVariant: "checkmark",
                    disabled: ef,
                    options: c.map((e) => ({ value: e, disabled: !P })),
                    renderLabel: ei,
                    removeLabel: (0, t.jsx)(p.A, {
                      id: "librarySharing.collaborators.remove",
                      defaultMessage: "Remove access",
                    }),
                    value: l ?? "unknown",
                    variant: "inline",
                    onChange: (e) => {
                      if (!ef && P && "unknown" !== e && e !== l) {
                        if (e === n) return void eu(r, null)
                        null != a && i?.status !== "pending" && ("viewer" === e || "editor" === e)
                          ? ep({ key: r, collaborator: a, desiredRole: e, personName: s })
                          : null != i && eu(r, { kind: "direct", share: i, desiredRole: e })
                      }
                    },
                    onRemoveAccess: d
                      ? () => {
                          !ef &&
                            (H && o
                              ? ep({ key: r, collaborator: a, desiredRole: null, personName: s })
                              : null != i && O && eu(r, { kind: "direct", share: i, desiredRole: null }))
                        }
                      : void 0,
                  })
                : (0, t.jsx)("span", {
                    className: "pe-4 text-sm text-tertiary",
                    children: (0, t.jsx)(T.u, { permission: l }),
                  })
            }),
            (C[69] = F),
            (C[70] = ef),
            (C[71] = P),
            (C[72] = O),
            (C[73] = H),
            (C[74] = V),
            (C[75] = ep),
            (C[76] = j.accountUserId),
            (C[77] = eu),
            (C[78] = S))
          : (S = C[78]),
        C[79] !== V || C[80] !== M || C[81] !== k || C[82] !== j.resourceKind || C[83] !== S
          ? ((A = (0, t.jsx)(Z, {
              shares: k,
              effectiveAccess: M,
              resourceKind: j.resourceKind,
              draftRoles: V,
              renderActions: S,
            })),
            (C[79] = V),
            (C[80] = M),
            (C[81] = k),
            (C[82] = j.resourceKind),
            (C[83] = S),
            (C[84] = A))
          : (A = C[84]),
        C[85] !== ed || C[86] !== Q || C[87] !== eu
          ? ((R =
              null == Q
                ? null
                : (0, t.jsx)(eo, {
                    isPending: ed,
                    personName: Q.personName,
                    preview: Q.preview,
                    onCancel: () => W(null),
                    onConfirm: () => {
                      ;(eu(Q.key, { kind: "effective", preview: Q.preview }), W(null))
                    },
                  })),
            (C[85] = ed),
            (C[86] = Q),
            (C[87] = eu),
            (C[88] = R))
          : (R = C[88]),
        C[89] !== A || C[90] !== R
          ? ((E = (0, t.jsxs)(t.Fragment, { children: [A, R] })), (C[89] = A), (C[90] = R), (C[91] = E))
          : (E = C[91]),
        E
      )
    }
    function ei(e) {
      return (0, t.jsx)(T.u, { permission: "unknown" === e ? void 0 : e })
    }
    function et(e) {
      return "viewer" === e || "editor" === e
    }
    function ea() {
      return !1
    }
    function en(e) {
      return "effective" !== e.kind || !0 !== e.result.partial_failure
    }
    function es(e) {
      return "library_folder" === e.resource.resource_type
    }
    function el(e) {
      return "library_folder" === e.resource.resource_type
    }
    function eo(e) {
      let r,
        i,
        n,
        l,
        o,
        c,
        d,
        u,
        _,
        m,
        f,
        h,
        y,
        b,
        v,
        x,
        I = (0, a.c)(40),
        { isPending: w, personName: S, preview: A, onCancel: R, onConfirm: C } = e
      I[0] !== A.affects_other_descendants || I[1] !== A.mutations
        ? ((r = A.affects_other_descendants || A.mutations.some(eu)),
          (I[0] = A.affects_other_descendants),
          (I[1] = A.mutations),
          (I[2] = r))
        : (r = I[2])
      let q = r
      I[3] !== A.affects_other_group_members || I[4] !== A.mutations
        ? ((i = A.affects_other_group_members || A.mutations.some(ed)),
          (I[3] = A.affects_other_group_members),
          (I[4] = A.mutations),
          (I[5] = i))
        : (i = I[5])
      let T = i
      return (
        I[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, t.jsx)(p.A, {
              id: "librarySharing.collaborators.confirmTitle",
              defaultMessage: "Change shared access?",
            })),
            (I[6] = n))
          : (n = I[6]),
        I[7] !== S
          ? ((l =
              null == S
                ? (0, t.jsx)(p.A, {
                    id: "librarySharing.collaborators.confirmDescriptionUnknown",
                    defaultMessage: "Review all access changes before continuing",
                  })
                : (0, t.jsx)(p.A, {
                    id: "librarySharing.collaborators.confirmDescription",
                    defaultMessage: "Review all access changes for {personName} before continuing",
                    values: { personName: S },
                  })),
            (I[7] = S),
            (I[8] = l))
          : (l = I[8]),
        I[9] !== w || I[10] !== C
          ? ((o = () => {
              w || C()
            }),
            (I[9] = w),
            (I[10] = C),
            (I[11] = o))
          : (o = I[11]),
        I[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, t.jsx)(p.A, { id: "librarySharing.collaborators.cancelChange", defaultMessage: "Cancel" })),
            (I[12] = c))
          : (c = I[12]),
        I[13] !== w
          ? ((d = (0, t.jsx)(V.a.Close, {
              children: (0, t.jsx)(s.$, { size: "xl", color: "secondary", disabled: w, type: "button", children: c }),
            })),
            (I[13] = w),
            (I[14] = d))
          : (d = I[14]),
        I[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, t.jsx)(p.A, { id: "librarySharing.collaborators.stageChange", defaultMessage: "Continue" })),
            (I[15] = u))
          : (u = I[15]),
        I[16] !== w
          ? ((_ = (0, t.jsx)(s.$, {
              size: "xl",
              color: "primary",
              disabled: w,
              loading: w,
              type: "submit",
              children: u,
            })),
            (I[16] = w),
            (I[17] = _))
          : (_ = I[17]),
        I[18] !== d || I[19] !== _
          ? ((m = (0, t.jsxs)(t.Fragment, { children: [d, _] })), (I[18] = d), (I[19] = _), (I[20] = m))
          : (m = I[20]),
        I[21] !== A.mutations ? ((f = A.mutations.map(ec)), (I[21] = A.mutations), (I[22] = f)) : (f = I[22]),
        I[23] !== f
          ? ((h = (0, t.jsx)("ul", { className: "flex flex-col gap-2", children: f })), (I[23] = f), (I[24] = h))
          : (h = I[24]),
        I[25] !== q
          ? ((y = q
              ? (0, t.jsx)("p", {
                  className: "text-sm text-codex-description",
                  children: (0, t.jsx)(p.A, {
                    id: "librarySharing.collaborators.descendantImpact",
                    defaultMessage: "This also changes access to other files and folders inside the affected folders",
                  }),
                })
              : null),
            (I[25] = q),
            (I[26] = y))
          : (y = I[26]),
        I[27] !== T
          ? ((b = T
              ? (0, t.jsx)("p", {
                  className: "text-sm text-codex-description",
                  children: (0, t.jsx)(p.A, {
                    id: "librarySharing.collaborators.groupImpact",
                    defaultMessage: "This also changes access for other people in the affected groups",
                  }),
                })
              : null),
            (I[27] = T),
            (I[28] = b))
          : (b = I[28]),
        I[29] !== h || I[30] !== y || I[31] !== b
          ? ((v = (0, t.jsx)(g.OO, {
              children: (0, t.jsxs)("div", { className: "flex flex-col gap-3", children: [h, y, b] }),
            })),
            (I[29] = h),
            (I[30] = y),
            (I[31] = b),
            (I[32] = v))
          : (v = I[32]),
        I[33] !== w || I[34] !== R || I[35] !== m || I[36] !== v || I[37] !== l || I[38] !== o
          ? ((x = (0, t.jsx)(E.Ic, {
              title: n,
              subtitle: l,
              isDismissalDisabled: w,
              onClose: R,
              onSubmit: o,
              footer: m,
              children: v,
            })),
            (I[33] = w),
            (I[34] = R),
            (I[35] = m),
            (I[36] = v),
            (I[37] = l),
            (I[38] = o),
            (I[39] = x))
          : (x = I[39]),
        x
      )
    }
    function ec(e) {
      let r = "library_folder" === e.resource.resource_type ? "folder" : "file"
      return (0, t.jsxs)(
        "li",
        {
          className: "flex justify-between gap-3",
          children: [
            (0, t.jsx)("span", {
              className: "min-w-0 truncate",
              children:
                e.resource_display_name ??
                (0, t.jsx)(p.A, { id: "librarySharing.collaborators.unnamedResource", defaultMessage: "Shared item" }),
            }),
            (0, t.jsxs)("span", {
              className: "shrink-0 text-codex-description",
              children: [
                (0, t.jsx)(ep, { roleId: e.old_role_id, resourceKind: r }),
                (0, t.jsx)("span", {
                  className: "mx-1",
                  children: (0, t.jsx)(p.A, {
                    id: "librarySharing.collaborators.roleChangeSeparator",
                    defaultMessage: "\u2192",
                  }),
                }),
                (0, t.jsx)(ep, { roleId: e.new_role_id, resourceKind: r }),
              ],
            }),
          ],
        },
        `${e.resource.resource_type}:${e.resource.resource_id}:${(0, D.nD)(e.principal)}`,
      )
    }
    function ed(e) {
      return e.affects_other_group_members
    }
    function eu(e) {
      return e.affects_other_descendants
    }
    function ep(e) {
      let r,
        i = (0, a.c)(3),
        { resourceKind: n, roleId: s } = e
      return (
        i[0] !== n || i[1] !== s
          ? ((r =
              null == s
                ? (0, t.jsx)(p.A, { id: "librarySharing.collaborators.noAccess", defaultMessage: "No access" })
                : (0, t.jsx)(T.u, { permission: (0, D.rP)(s, n) })),
            (i[0] = n),
            (i[1] = s),
            (i[2] = r))
          : (r = i[2]),
        r
      )
    }
    function e_(e, r) {
      let i = "direct" === e.kind ? e.share.recipient : e.preview.recipient,
        t = "direct" === e.kind ? e.desiredRole : e.preview.desired_role,
        a = "direct" === e.kind ? (0, D.rP)(e.share.role_id, r.resourceKind) : (e.preview.current_role ?? void 0),
        n = "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_USER"
      return (
        "recipient_type" in i && "email" === i.recipient_type
          ? (n = "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_EMAIL")
          : "principal_type" in i &&
            "group" === i.principal_type &&
            (n = "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_GROUP"),
        {
          action:
            null == t
              ? "CHATGPT_FILE_LIBRARY_SHARING_ACTION_REMOVE_COLLABORATOR"
              : "CHATGPT_FILE_LIBRARY_SHARING_ACTION_CHANGE_ROLE",
          recipientKind: n,
          recipientCount: 1,
          role: (0, K.qT)(t ?? a),
          previousRole: (0, K.qT)("direct" === e.kind && null == t ? void 0 : a),
        }
      )
    }
    var em = i("Yqxh"),
      ef = i("aRS8"),
      eh = i("AEhU")
    function ey(e) {
      let r,
        i,
        n,
        s,
        o,
        c,
        m,
        f,
        h,
        y,
        b,
        x,
        w,
        S = (0, a.c)(59),
        {
          account: A,
          api: R,
          sharingScope: E,
          sharingState: C,
          shares: T,
          effectiveAccess: j,
          analytics: L,
          canInvite: M,
          disabled: F,
          isCurrentSession: P,
          onStageChange: O,
        } = e,
        H = (0, d.gh)(I.u),
        U = (0, l.jE)(),
        Y = "workspace" === A.structure
      S[0] !== Y ? ((r = { enabled: Y }), (S[0] = Y), (S[1] = r)) : (r = S[1])
      let { data: B, isError: z } = (0, d._U)(_.Jk, E.accountId, r)
      S[2] !== A || S[3] !== B || S[4] !== z
        ? ((i = (0, q.V)(A, B, z)), (S[2] = A), (S[3] = B), (S[4] = z), (S[5] = i))
        : (i = S[5])
      let $ = i,
        { canSearchMembers: Q } = $,
        W = null == T ? void 0 : (0, D.q4)(T.allowed_roles, E.resourceKind),
        [V, X] = (0, u.useState)()
      S[6] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (S[6] = n)) : (n = S[6])
      let [J, Z] = (0, u.useState)(n),
        ee = (0, em.x)(J.some(eS), V),
        er = W?.includes(ee) ? ee : W?.[0],
        [ei, et] = (0, u.useState)("")
      S[7] !== j || S[8] !== J || S[9] !== T || S[10] !== C
        ? (({ existingPrincipalKeys: o, existingEmails: s } = (0, eh.Hd)(C, T, j)),
          (c = (0, eh.Go)(J, s, o)),
          (S[7] = j),
          (S[8] = J),
          (S[9] = T),
          (S[10] = C),
          (S[11] = s),
          (S[12] = o),
          (S[13] = c))
        : ((s = S[11]), (o = S[12]), (c = S[13]))
      let ea = c
      S[14] !== W
        ? ((m = function (e, r) {
            let { recipient: i } = e,
              t = (0, em.x)("principal" === i.recipient_type && "group" === i.principal_type, r)
            return W?.includes(t) ? t : W?.[0]
          }),
          (S[14] = W),
          (S[15] = m))
        : (m = S[15])
      let en = m
      ;(S[16] !== E ? ((f = (0, D.X1)(E, "state")), (S[16] = E), (S[17] = f)) : (f = S[17]),
        S[18] !== R ||
        S[19] !== M ||
        S[20] !== Q ||
        S[21] !== s ||
        S[22] !== o ||
        S[23] !== en ||
        S[24] !== P ||
        S[25] !== Y ||
        S[26] !== E.resourceKind
          ? ((h = (e) => {
              let { invitees: r, role: i, explicitRole: t } = e,
                a = P() && M && (!Y || Q) && r.every(ew) && !(0, eh.Go)(r, s, o)
              return Promise.allSettled(
                r.map(async (e) => {
                  let { recipient: r } = e,
                    i = en(e, t)
                  if (!a || null == i) throw Error("Library invitations are no longer permitted")
                  return R.createShare({ recipient: r, roleId: D.F2[E.resourceKind][i] })
                }),
              ).then((e) => ({ results: e, role: i }))
            }),
            (S[18] = R),
            (S[19] = M),
            (S[20] = Q),
            (S[21] = s),
            (S[22] = o),
            (S[23] = en),
            (S[24] = P),
            (S[25] = Y),
            (S[26] = E.resourceKind),
            (S[27] = h))
          : (h = S[27]),
        S[28] !== L || S[29] !== P || S[30] !== H
          ? ((y = (e) => {
              let { invitees: r, role: i } = e,
                t = crypto.randomUUID()
              return (
                P() &&
                  (0, K.aS)(H, L, {
                    action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_INVITE",
                    outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED",
                    operationId: t,
                    recipientCount: r.length,
                    recipientKind: (0, K.r6)(r.map(eI)),
                    role: (0, K.qT)(i),
                  }),
                t
              )
            }),
            (S[28] = L),
            (S[29] = P),
            (S[30] = H),
            (S[31] = y))
          : (y = S[31]))
      let { mutateAsync: es, isPending: el } = (0, N.n)({
          mutationKey: f,
          networkMode: "always",
          retry: !1,
          mutationFn: h,
          onMutate: y,
          onSuccess: async (e, r, i) => {
            let { results: a, role: n } = e,
              { invitees: s, explicitRole: l } = r
            if (!P()) return
            let o = new Set(a.flatMap((e, r) => ("rejected" === e.status ? [s[r].id] : []))),
              c = a.flatMap((e, r) =>
                "fulfilled" === e.status
                  ? [
                      {
                        ...e.value,
                        recipient_display_name: e.value.recipient_display_name ?? s[r].label,
                        recipient_email: e.value.recipient_email ?? s[r].secondaryLabel,
                      },
                    ]
                  : [],
              ),
              d = "file" === E.resourceKind && c.length > 0
            if (
              (d &&
                (await (async function (e, r) {
                  if ("file" !== r.resourceKind) return
                  let i = {
                      queryKey: ["library-api", r.accountId],
                      predicate: ({ queryKey: e }) => e[2] === r.accountUserId && "browse" === e[3],
                    },
                    t = e.cancelQueries(i)
                  ;(e.setQueriesData(i, (e) => {
                    if (null == e) return e
                    let i = !1,
                      t = e.pages.map((e) => ({
                        ...e,
                        items: e.items.map((e) =>
                          "file" !== e.node.kind || e.node.id !== r.libraryFileId || !0 === e.node.is_shared
                            ? e
                            : ((i = !0), { ...e, node: { ...e.node, is_shared: !0 } }),
                        ),
                      }))
                    return i ? { ...e, pages: t } : e
                  }),
                    await t)
                })(U, E)),
              await U.cancelQueries({ queryKey: (0, D.X1)(E, "shares"), exact: !0 }),
              !P())
            )
              return
            ;(U.setQueryData((0, D.X1)(E, "shares"), (e) =>
              null == e ? e : { ...e, shares: [...new Map([...e.shares, ...c].map(ex)).values()] },
            ),
              G(U, E, { includeShares: 0 === c.length, preserveLibraryBrowse: d }),
              X(o.size > 0 ? l : void 0),
              et(""),
              ec(
                s.filter((e) => o.has(e.id)),
                l,
              ))
            let u = "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED"
            o.size > 0 &&
              (u =
                0 === c.length
                  ? "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED"
                  : "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_PARTIAL")
            let _ = a.find(ev)
            ;((0, K.aS)(H, L, {
              action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_INVITE",
              outcome: u,
              operationId: i,
              recipientCount: s.length,
              recipientKind: (0, K.r6)(s.map(eb)),
              succeededRecipientCount: c.length,
              failedRecipientCount: o.size,
              role: (0, K.qT)(n),
              error: (0, K.GE)(_?.reason instanceof Error ? _.reason : void 0),
            }),
              0 === o.size
                ? H.get(v.Id).success(
                    (0, t.jsx)(p.A, {
                      id: "librarySharing.invite.sent",
                      defaultMessage: "{count, plural, one {Invitation sent} other {Invitations sent}}",
                      values: { count: c.length },
                    }),
                  )
                : H.get(v.Id).danger(
                    (0, t.jsx)(p.A, {
                      id: "librarySharing.invite.failed",
                      defaultMessage:
                        "{count, plural, one {One invitation failed} other {# invitations failed}}. Failed recipients are still selected so you can try again",
                      values: { count: o.size },
                    }),
                    { errorAnalytics: { toastId: "librarySharing.invite.failed" } },
                  ))
          },
        }),
        eo = F || el
      function ec(e, r) {
        ;(Z(e),
          O(
            "invite",
            0 === e.length
              ? null
              : {
                  kind: "invite",
                  invitees: e,
                  save: async () => {
                    try {
                      let i = e.map((e) => en(e, r ?? V)),
                        { results: t } = await es({
                          invitees: e,
                          explicitRole: r ?? V,
                          role: i.every((e) => e === i[0]) ? i[0] : void 0,
                        })
                      return t.every(eg)
                    } catch {
                      return !1
                    }
                  },
                },
          ))
      }
      return (
        S[32] !== A.structure ||
        S[33] !== W ||
        S[34] !== R ||
        S[35] !== Q ||
        S[36] !== eo ||
        S[37] !== s ||
        S[38] !== o ||
        S[39] !== ea ||
        S[40] !== ei ||
        S[41] !== $ ||
        S[42] !== er ||
        S[43] !== J ||
        S[44] !== X ||
        S[45] !== T ||
        S[46] !== E.accountId ||
        S[47] !== E.accountUserId ||
        S[48] !== C ||
        S[49] !== ec
          ? ((b =
              ("personal" === A.structure || Q) && (null == W || null != er)
                ? (0, t.jsxs)(g.OO, {
                    children: [
                      (0, t.jsx)(ef.h, {
                        accountId: E.accountId,
                        currentPrincipalId: E.accountUserId,
                        currentEmail: C.viewer.email ?? void 0,
                        ...$,
                        disabled: eo,
                        existingPrincipalKeys: o,
                        existingEmails: s,
                        shares: T,
                        query: ei,
                        onQueryChange: et,
                        selected: J,
                        resolveRecipient: R.resolveRecipient,
                        onChange: ec,
                        role: er,
                        allowedRoles: W,
                        onRoleChange: (e) => {
                          ;(X(e), ec(J, e))
                        },
                      }),
                      ea
                        ? (0, t.jsx)("p", {
                            className: "text-sm text-danger",
                            role: "alert",
                            children: (0, t.jsx)(p.A, {
                              id: "librarySharing.invite.alreadyAdded",
                              defaultMessage: "This person already has access or is selected",
                            }),
                          })
                        : null,
                    ],
                  })
                : null),
            (S[32] = A.structure),
            (S[33] = W),
            (S[34] = R),
            (S[35] = Q),
            (S[36] = eo),
            (S[37] = s),
            (S[38] = o),
            (S[39] = ea),
            (S[40] = ei),
            (S[41] = $),
            (S[42] = er),
            (S[43] = J),
            (S[44] = X),
            (S[45] = T),
            (S[46] = E.accountId),
            (S[47] = E.accountUserId),
            (S[48] = C),
            (S[49] = ec),
            (S[50] = b))
          : (b = S[50]),
        S[51] !== Y || S[52] !== U || S[53] !== z || S[54] !== E.accountId
          ? ((x =
              Y && z
                ? (0, t.jsx)(k, {
                    onRetry: () => {
                      U.invalidateQueries({ queryKey: ["accounts", "settings", E.accountId] })
                    },
                  })
                : null),
            (S[51] = Y),
            (S[52] = U),
            (S[53] = z),
            (S[54] = E.accountId),
            (S[55] = x))
          : (x = S[55]),
        S[56] !== b || S[57] !== x
          ? ((w = (0, t.jsxs)(t.Fragment, { children: [b, x] })), (S[56] = b), (S[57] = x), (S[58] = w))
          : (w = S[58]),
        w
      )
    }
    function eg(e) {
      return "fulfilled" === e.status
    }
    function eb(e) {
      let { recipient: r } = e
      return r
    }
    function ev(e) {
      return "rejected" === e.status
    }
    function ex(e) {
      return [e.share_id, e]
    }
    function eI(e) {
      let { recipient: r } = e
      return r
    }
    function ew(e) {
      return e.isValid
    }
    function eS(e) {
      let { recipient: r } = e
      return "principal" === r.recipient_type && "group" === r.principal_type
    }
    var eA = i("PItM")
    function eR(e) {
      let r,
        i,
        n,
        s,
        o,
        c,
        _,
        m,
        f,
        h,
        y,
        g,
        x,
        w,
        S = (0, a.c)(79),
        {
          allowedRoles: R,
          analytics: E,
          api: C,
          canInitiateSharing: q,
          canManage: j,
          disabled: k,
          permissionsPending: M,
          hasIndependentEditorAccess: F,
          isCurrentSession: P,
          isWorkspace: O,
          sharingScope: H,
          sharingState: U,
          workspaceName: Y,
          onStageChange: B,
        } = e,
        z = void 0 !== M && M,
        $ = (0, d.gh)(I.u),
        Q = (0, l.jE)(),
        V = (0, d.Ul)(!!q && W.Uw)
      S[0] !== H || S[1] !== U
        ? ((r = (0, D.Sq)({ sharingState: U, scope: H })), (S[0] = H), (S[1] = U), (S[2] = r))
        : (r = S[2])
      let J = r,
        [Z, ee] = (0, u.useState)(null),
        er = Z ?? J
      S[3] !== F || S[4] !== H.accountUserId || S[5] !== H.resourceKind
        ? ((i = (e) =>
            e.owner.principal.principal_id !== H.accountUserId &&
            "workspace" === e.link_access &&
            e.role_id === D.F2[H.resourceKind].editor &&
            !F),
          (S[3] = F),
          (S[4] = H.accountUserId),
          (S[5] = H.resourceKind),
          (S[6] = i))
        : (i = S[6])
      let ei = i
      S[7] !== R || S[8] !== V || S[9] !== j || S[10] !== O || S[11] !== ei || S[12] !== J || S[13] !== U
        ? ((n = j && O && null != J && R?.includes("viewer") === !0 && !ei(U) && (V || "workspace" === J.mode)),
          (S[7] = R),
          (S[8] = V),
          (S[9] = j),
          (S[10] = O),
          (S[11] = ei),
          (S[12] = J),
          (S[13] = U),
          (S[14] = n))
        : (n = S[14])
      let et = n,
        ea = R?.filter(eT)
      ;(S[15] !== H ? ((s = (0, D.X1)(H, "state")), (S[15] = H), (S[16] = s)) : (s = S[16]),
        S[17] !== R ||
        S[18] !== C ||
        S[19] !== et ||
        S[20] !== q ||
        S[21] !== P ||
        S[22] !== Q ||
        S[23] !== ei ||
        S[24] !== $ ||
        S[25] !== H ||
        S[26] !== U
          ? ((o = (e) => {
              let { next: r, observedState: i } = e
              if (!P() || !et || ("workspace" === r.mode && (!q || !$.get(W.Uw) || !R?.includes(r.role))))
                throw Error("Library link access management is not permitted")
              if (ei(Q.getQueryData((0, D.X1)(H, "state")) ?? U))
                throw Error("Library workspace access requires the owner")
              return C.updateLinkAccess({
                expectedOwner: i.owner.principal,
                linkAccess: r,
                expectedInvitationId: "workspace" === i.link_access ? (i.workspace_invitation_id ?? void 0) : void 0,
                expectedRoleId:
                  "collaborators_only" === r.mode && "workspace" === i.link_access ? (i.role_id ?? void 0) : void 0,
              })
            }),
            (S[17] = R),
            (S[18] = C),
            (S[19] = et),
            (S[20] = q),
            (S[21] = P),
            (S[22] = Q),
            (S[23] = ei),
            (S[24] = $),
            (S[25] = H),
            (S[26] = U),
            (S[27] = o))
          : (o = S[27]),
        S[28] !== E || S[29] !== P || S[30] !== Q || S[31] !== $ || S[32] !== H
          ? ((c = async (e) => {
              let { next: r, observedState: i } = e
              await Q.cancelQueries({ queryKey: (0, D.X1)(H, "state") })
              let t = {
                action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_CHANGE_LINK_ACCESS",
                operationId: crypto.randomUUID(),
                linkAccess:
                  "workspace" === r.mode
                    ? "CHATGPT_FILE_LIBRARY_SHARING_LINK_ACCESS_WORKSPACE"
                    : "CHATGPT_FILE_LIBRARY_SHARING_LINK_ACCESS_COLLABORATORS_ONLY",
                recipientKind:
                  "workspace" === r.mode ? "CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_WORKSPACE" : void 0,
                role: (0, K.qT)("workspace" === r.mode ? r.role : void 0),
                previousRole: (0, K.qT)(
                  "workspace" === i.link_access ? (0, D.rP)(i.role_id ?? "", H.resourceKind) : void 0,
                ),
              }
              return (P() && (0, K.aS)($, E, { ...t, outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED" }), t)
            }),
            (_ = (e, r, i) => {
              P() &&
                (Q.setQueryData((0, D.X1)(H, "state"), e),
                (0, K.aS)($, E, { ...i, outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED" }),
                $.get(v.Id).success(
                  (0, t.jsx)(p.A, { id: "librarySharing.link.saved", defaultMessage: "Link access updated" }),
                ),
                G(Q, H, { preserveState: !0 }))
            }),
            (S[28] = E),
            (S[29] = P),
            (S[30] = Q),
            (S[31] = $),
            (S[32] = H),
            (S[33] = c),
            (S[34] = _))
          : ((c = S[33]), (_ = S[34])),
        S[35] !== E || S[36] !== P || S[37] !== B || S[38] !== Q || S[39] !== $ || S[40] !== H
          ? ((m = async (e, r, i) => {
              let { observedState: a } = r
              if (!P() || (await G(Q, H), !P())) return
              let n = Q.getQueryData((0, D.X1)(H, "state")),
                s =
                  (e instanceof L.FetchError && 409 === e.responseStatus) ||
                  (null != n &&
                    (n.owner.principal.principal_id !== a.owner.principal.principal_id ||
                      n.link_access !== a.link_access ||
                      n.workspace_invitation_id !== a.workspace_invitation_id ||
                      n.role_id !== a.role_id))
              ;(s && (ee(null), B("link", null)),
                (0, K.aS)($, E, {
                  ...i,
                  action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_CHANGE_LINK_ACCESS",
                  outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED",
                  error: (0, K.GE)(e),
                }),
                s
                  ? $.get(v.Id).danger(
                      (0, t.jsx)(p.A, {
                        id: "librarySharing.link.conflict",
                        defaultMessage: "Link access changed. Choose your setting again before saving",
                      }),
                      { errorAnalytics: { toastId: "linkAccess.conflict" } },
                    )
                  : $.get(v.Id).danger(
                      e instanceof L.FetchError && "library_manage_access_would_lose_permission" === e.errorCode
                        ? (0, t.jsx)(p.A, {
                            id: "librarySharing.link.wouldLoseAccess",
                            defaultMessage:
                              "You can\u2019t make a change that reduces your own access. Ask the owner to make it.",
                          })
                        : (0, t.jsx)(p.A, {
                            id: "librarySharing.link.failed",
                            defaultMessage: "Couldn't update link access. Try again",
                          }),
                      { errorAnalytics: { toastId: "linkAccess.onError" } },
                    ))
            }),
            (S[35] = E),
            (S[36] = P),
            (S[37] = B),
            (S[38] = Q),
            (S[39] = $),
            (S[40] = H),
            (S[41] = m))
          : (m = S[41]),
        S[42] !== s || S[43] !== o || S[44] !== c || S[45] !== _ || S[46] !== m
          ? ((f = {
              mutationKey: s,
              networkMode: "always",
              retry: !1,
              mutationFn: o,
              onMutate: c,
              onSuccess: _,
              onError: m,
            }),
            (S[42] = s),
            (S[43] = o),
            (S[44] = c),
            (S[45] = _),
            (S[46] = m),
            (S[47] = f))
          : (f = S[47]))
      let { mutateAsync: en, isPending: es } = (0, N.n)(f)
      S[48] !== et || S[49] !== k || S[50] !== P || S[51] !== en || S[52] !== B || S[53] !== J || S[54] !== U
        ? ((h = function (e) {
            if (!P() || k || !et) return
            let r = e.mode === J?.mode && ("workspace" !== e.mode || (J?.mode === "workspace" && e.role === J.role))
            ;(ee(r ? null : e),
              B(
                "link",
                r
                  ? null
                  : { kind: "link", save: () => en({ next: e, observedState: U }).then(() => (ee(null), !0), eq) },
              ))
          }),
          (S[48] = et),
          (S[49] = k),
          (S[50] = P),
          (S[51] = en),
          (S[52] = B),
          (S[53] = J),
          (S[54] = U),
          (S[55] = h))
        : (h = S[55])
      let el = h,
        eo = A.p
      S[56] !== et ||
      S[57] !== V ||
      S[58] !== k ||
      S[59] !== es ||
      S[60] !== er ||
      S[61] !== z ||
      S[62] !== J ||
      S[63] !== H.accountId ||
      S[64] !== el ||
      S[65] !== Y
        ? ((y =
            null != er
              ? (0, t.jsx)(eA.d, {
                  disabled: !et || k || z || es,
                  options: [
                    { value: "collaborators_only", mode: "restricted", icon: (0, t.jsx)(b.esp, {}) },
                    { value: "workspace", mode: "workspace", icon: (0, t.jsx)(b.TGw, {}), hidden: !V },
                  ],
                  workspaceName: Y,
                  value: er.mode,
                  onChange:
                    et || z
                      ? (e) => {
                          k ||
                            es ||
                            e === er.mode ||
                            ("collaborators_only" === e
                              ? el({ mode: e })
                              : V &&
                                el({
                                  mode: e,
                                  role: J?.mode === "workspace" ? J.role : "viewer",
                                  workspaceId: H.accountId,
                                }))
                        }
                      : void 0,
                })
              : (0, t.jsx)("span", {
                  className: "text-tertiary",
                  children: (0, t.jsx)(p.A, {
                    id: "librarySharing.link.unavailable",
                    defaultMessage: "Link access unavailable",
                  }),
                })),
          (S[56] = et),
          (S[57] = V),
          (S[58] = k),
          (S[59] = es),
          (S[60] = er),
          (S[61] = z),
          (S[62] = J),
          (S[63] = H.accountId),
          (S[64] = el),
          (S[65] = Y),
          (S[66] = y))
        : (y = S[66])
      let ec =
        er?.mode === "workspace" && et && V && null != ea && ea.length > 1
          ? (0, t.jsx)(X.e, {
              indicatorVariant: "checkmark",
              disabled: k || es,
              options: ea.map(eC),
              renderLabel: eE,
              value: er.role,
              variant: "inline",
              onChange: (e) => {
                k || es || !V || ("viewer" !== e && "editor" !== e) || e === er.role || el({ ...er, role: e })
              },
            })
          : null
      return (
        S[67] !== et || S[68] !== V || S[69] !== er || S[70] !== ea
          ? ((g =
              er?.mode !== "workspace" || (et && V && null != ea && !(ea.length < 2))
                ? null
                : (0, t.jsx)("span", {
                    className: "pe-2 text-sm text-tertiary",
                    children: (0, t.jsx)(T.u, { permission: er.role }),
                  })),
            (S[67] = et),
            (S[68] = V),
            (S[69] = er),
            (S[70] = ea),
            (S[71] = g))
          : (g = S[71]),
        S[72] !== y || S[73] !== ec || S[74] !== g
          ? ((x = (0, t.jsxs)("div", {
              className: "flex min-h-9 items-center justify-between gap-3 text-sm",
              children: [y, ec, g],
            })),
            (S[72] = y),
            (S[73] = ec),
            (S[74] = g),
            (S[75] = x))
          : (x = S[75]),
        S[76] !== eo || S[77] !== x
          ? ((w = (0, t.jsx)(eo, { kind: "link", children: x })), (S[76] = eo), (S[77] = x), (S[78] = w))
          : (w = S[78]),
        w
      )
    }
    function eE(e) {
      return (0, t.jsx)(T.u, { permission: e })
    }
    function eC(e) {
      return { value: e }
    }
    function eq() {
      return !1
    }
    function eT(e) {
      return "viewer" === e || "editor" === e
    }
    var ej = i("eErK"),
      eL = i("TjgH")
    function ek(e) {
      let r,
        i,
        n,
        c,
        f,
        h,
        b,
        x,
        w,
        R,
        E,
        C,
        L,
        F,
        O,
        H,
        U,
        Y,
        B,
        z,
        $,
        Q,
        W = (0, a.c)(91),
        {
          account: V,
          analytics: X,
          api: J,
          canRequest: Z,
          children: ee,
          disabled: er,
          isCurrentSession: ei,
          roster: et,
          renderDialog: ea,
          sharingScope: en,
          sharingState: es,
        } = e,
        el = (0, d.gh)(I.u),
        eo = (0, l.jE)()
      W[0] !== X.shareSessionId || W[1] !== eo || W[2] !== en
        ? ((r = () => (0, P.X)(eo, en, "requester-access-requests", X.shareSessionId)),
          (W[0] = X.shareSessionId),
          (W[1] = eo),
          (W[2] = en),
          (W[3] = r))
        : (r = W[3])
      let [ec] = (0, u.useState)(r),
        ed = "workspace" === V.structure,
        eu = ed && Z
      W[4] !== eu ? ((i = { enabled: eu }), (W[4] = eu), (W[5] = i)) : (i = W[5])
      let { data: ep, isError: e_ } = (0, d._U)(_.Jk, en.accountId, i)
      W[6] !== V || W[7] !== ep || W[8] !== e_
        ? ((n = (0, q.V)(V, ep, e_)), (W[6] = V), (W[7] = ep), (W[8] = e_), (W[9] = n))
        : (n = W[9])
      let em = n,
        { canSearchMembers: ey } = em,
        eg = Z && (!ed || ey)
      ;(W[10] !== ec || W[11] !== en
        ? ((c = [...(0, D.X1)(en, "requester-access-requests"), "pages", ec]), (W[10] = ec), (W[11] = en), (W[12] = c))
        : (c = W[12]),
        W[13] !== J
          ? ((f = (e) => {
              let { pageParam: r, signal: i } = e
              return J.getRequesterAccessRequests({ cursor: r, signal: i })
            }),
            (W[13] = J),
            (W[14] = f))
          : (f = W[14]),
        W[15] !== eg || W[16] !== c || W[17] !== f
          ? ((h = {
              enabled: eg,
              queryKey: c,
              queryFn: f,
              initialPageParam: null,
              getNextPageParam: eW,
              staleTime: j.D.THIRTY_SECONDS,
              retry: !1,
            }),
            (W[15] = eg),
            (W[16] = c),
            (W[17] = f),
            (W[18] = h))
          : (h = W[18]))
      let {
        data: eb,
        isError: ev,
        isFetching: ex,
        isSuccess: eI,
        hasNextPage: ew,
        fetchNextPage: eS,
        refetch: eA,
      } = (0, M.q)(h)
      W[19] !== eg || W[20] !== eb || W[21] !== ev || W[22] !== eI || W[23] !== es.owner.principal
        ? ((b =
            eg &&
            eI &&
            !ev &&
            eb?.pages.every((e) =>
              e.requests.every((e) => (0, D.nD)(e.resource_owner) === (0, D.nD)(es.owner.principal)),
            )
              ? eb
              : void 0),
          (W[19] = eg),
          (W[20] = eb),
          (W[21] = ev),
          (W[22] = eI),
          (W[23] = es.owner.principal),
          (W[24] = b))
        : (b = W[24])
      let eR = b,
        eE = eR?.pages.flatMap(eQ)
      W[25] !== eR ? ((x = null != eR && eR.pages.at(-1)?.next_cursor == null), (W[25] = eR), (W[26] = x)) : (x = W[26])
      let eC = x,
        eq = new Map(eR?.pages.flatMap(ez)),
        eT = eY,
        ej = eT(et),
        ek = et?.owner.principal_id === es.owner.principal.principal_id,
        eB =
          ek && et?.collaborators.some(eU)
            ? (0, D.b3)(
                eE?.flatMap((e) =>
                  e.recipients.some(
                    (r) => "user" === r.principal_type && "satisfied" === (0, D.SK)(e, r) && !ej.has((0, D.nD)(r)),
                  )
                    ? [e.request_id]
                    : [],
                ) ?? [],
              )
            : [],
        {
          data: e$,
          isError: eV,
          isFetching: eX,
          isSuccess: eJ,
        } = (0, o.I)({
          enabled: eg && eB.length > 0,
          queryKey: (0, D.X1)(en, "collaborators", eB),
          queryFn: (e) => {
            let { signal: r } = e
            return J.getCollaborators({ signal: r, accessRequestIds: eB })
          },
          staleTime: j.D.THIRTY_SECONDS,
          retry: !1,
        }),
        eZ = ek ? et : void 0
      eB.length > 0 && (eZ = eJ && !eV && e$?.owner.principal_id === es.owner.principal.principal_id ? e$ : void 0)
      let [e0, e1] = (0, u.useState)("viewer")
      W[27] === Symbol.for("react.memo_cache_sentinel") ? ((w = []), (W[27] = w)) : (w = W[27])
      let [e2, e3] = (0, u.useState)(w),
        [e4, e5] = (0, u.useState)("")
      W[28] === Symbol.for("react.memo_cache_sentinel") ? ((R = []), (W[28] = R)) : (R = W[28])
      let [e6, e7] = (0, u.useState)(R),
        [e8, e9] = (0, u.useState)(eH),
        re = [...(eE ?? []), ...e6],
        rr = re.flatMap((e) => (e.requested_role_id === D.F2[en.resourceKind][e0] ? e.recipients : [])),
        ri = eZ === et ? ej : eT(eZ),
        rt = (0, D.nD)(es.owner.principal),
        ra = (0, D.nD)(es.viewer.principal),
        rn = new Set([rt, ra, ...ri, ...rr.map(D.nD)]),
        rs = new Set(
          [
            es.owner.email,
            es.viewer.email,
            ...(eZ?.collaborators.map(eO) ?? []),
            ...rr.map((e) => eq.get((0, D.nD)(e))?.email),
            ...e8[e0],
          ].flatMap(eP),
        ),
        rl = (0, eh.Go)(e2, rs, rn)
      ;(W[29] !== en ? ((E = (0, D.X1)(en, "state")), (W[29] = en), (W[30] = E)) : (E = W[30]),
        W[31] !== J || W[32] !== eg || W[33] !== ei
          ? ((C = (e) => {
              let { invitees: r, role: i } = e
              if (!ei() || !eg) throw Error("Library access requests are not permitted")
              return J.createAccessRequest({ recipients: r.map(eG), role: i })
            }),
            (W[31] = J),
            (W[32] = eg),
            (W[33] = ei),
            (W[34] = C))
          : (C = W[34]),
        W[35] !== X || W[36] !== ei || W[37] !== el
          ? ((L = (e) => {
              let { invitees: r, role: i } = e,
                t = crypto.randomUUID()
              return (
                ei() &&
                  (0, K.aS)(el, X, {
                    action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_REQUEST_ACCESS",
                    outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED",
                    operationId: t,
                    recipientCount: r.length,
                    recipientKind: (0, K.r6)(r.map(eD)),
                    role: (0, K.qT)(i),
                  }),
                t
              )
            }),
            (W[35] = X),
            (W[36] = ei),
            (W[37] = el),
            (W[38] = L))
          : (L = W[38]),
        W[39] !== X || W[40] !== ei || W[41] !== eo || W[42] !== el || W[43] !== en
          ? ((F = async (e, r, i) => {
              let { invitees: a, role: n } = r
              ei() &&
                (e7((r) => [...r.filter((r) => r.request_id !== e.request_id || r.created_at !== e.created_at), e]),
                e9((e) => ({ ...e, [n]: new Set([...e[n], ...a.flatMap(eK)]) })),
                e3((e) => e.filter((e) => !a.some((r) => r.id === e.id))),
                (0, K.aS)(el, X, {
                  action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_REQUEST_ACCESS",
                  outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED",
                  operationId: i,
                  recipientCount: a.length,
                  recipientKind: (0, K.r6)(a.map(eF)),
                  succeededRecipientCount: a.length,
                  role: (0, K.qT)(n),
                }),
                el
                  .get(v.Id)
                  .success(
                    (0, t.jsx)(p.A, { id: "librarySharing.request.sent", defaultMessage: "Request sent to the owner" }),
                  ),
                await G(eo, en))
            }),
            (W[39] = X),
            (W[40] = ei),
            (W[41] = eo),
            (W[42] = el),
            (W[43] = en),
            (W[44] = F))
          : (F = W[44]),
        W[45] !== X || W[46] !== ei || W[47] !== el
          ? ((O = (e, r, i) => {
              let { invitees: a, role: n } = r
              ei() &&
                ((0, K.aS)(el, X, {
                  action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_REQUEST_ACCESS",
                  outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED",
                  operationId: i,
                  recipientCount: a.length,
                  recipientKind: (0, K.r6)(a.map(eN)),
                  failedRecipientCount: a.length,
                  role: (0, K.qT)(n),
                  error: (0, K.GE)(e),
                }),
                el
                  .get(v.Id)
                  .danger(
                    (0, t.jsx)(p.A, {
                      id: "librarySharing.request.failed",
                      defaultMessage: "Couldn't send the access request. Try again",
                    }),
                    { errorAnalytics: { toastId: "librarySharing.request.failed" } },
                  ))
            }),
            (W[45] = X),
            (W[46] = ei),
            (W[47] = el),
            (W[48] = O))
          : (O = W[48]),
        W[49] !== E || W[50] !== C || W[51] !== L || W[52] !== F || W[53] !== O
          ? ((H = {
              mutationKey: E,
              networkMode: "always",
              retry: !1,
              mutationFn: C,
              onMutate: L,
              onSuccess: F,
              onError: O,
            }),
            (W[49] = E),
            (W[50] = C),
            (W[51] = L),
            (W[52] = F),
            (W[53] = O),
            (W[54] = H))
          : (H = W[54]))
      let { mutate: ro, isPending: rc } = (0, N.n)(H),
        rd = er || rc || ex || eX || !eg || !eC || eZ?.complete !== !0,
        ru = !rd && e2.length > 0 && e2.every(eM) && !rl,
        rp = new Map()
      for (let e of re)
        for (let r of e.recipients) {
          let i = (0, D.d7)({ request: e, recipient: r }),
            t = rp.get(i)
          ;(null == t || "pending" === (0, D.SK)(t.request, r)) && rp.set(i, { request: e, recipient: r })
        }
      let r_ = [...rp].filter((e) => {
          let [, r] = e,
            { recipient: i } = r
          return !ri.has((0, D.nD)(i))
        }),
        rm =
          eZ === et
            ? []
            : eZ?.collaborators.filter((e) => {
                let { principal: r } = e,
                  i = (0, D.nD)(r)
                return i !== rt && i !== ra && !ej.has(i)
              })
      ;(W[55] !== ru || W[56] !== rd || W[57] !== ei || W[58] !== ro || W[59] !== e0 || W[60] !== e2
        ? ((U = () => {
            ei() && !rd && ru && (e5(""), ro({ invitees: e2, role: e0 }))
          }),
          (W[55] = ru),
          (W[56] = rd),
          (W[57] = ei),
          (W[58] = ro),
          (W[59] = e0),
          (W[60] = e2),
          (W[61] = U))
        : (U = W[61]),
        W[62] !== ru || W[63] !== eg || W[64] !== rc
          ? ((Y = eg
              ? (0, t.jsx)(s.$, {
                  type: "submit",
                  color: "primary",
                  size: "xl",
                  disabled: !ru,
                  loading: rc,
                  children: (0, t.jsx)(p.A, { id: "librarySharing.requestInvite", defaultMessage: "Invite" }),
                })
              : null),
            (W[62] = ru),
            (W[63] = eg),
            (W[64] = rc),
            (W[65] = Y))
          : (Y = W[65]))
      let rf = eg
          ? (0, t.jsxs)(g.OO, {
              className: "gap-4",
              children: [
                (0, t.jsx)(y.l, {
                  variant: "privacyNotice",
                  title: (0, t.jsx)(p.A, {
                    id: "librarySharing.request.approvalRequired",
                    defaultMessage: "Owner must approve invites first",
                  }),
                  content:
                    "viewer" === (0, D.rP)(es.viewer.role_id, en.resourceKind)
                      ? (0, t.jsx)(p.A, {
                          id: "librarySharing.request.viewerRestriction",
                          defaultMessage: "You\u2019re a viewer and can\u2019t manage access",
                        })
                      : (0, t.jsx)(p.A, {
                          id: "librarySharing.request.recipientRestriction",
                          defaultMessage: "You don\u2019t have permission to manage access",
                        }),
                }),
                (0, t.jsx)(ef.h, {
                  accountId: en.accountId,
                  currentPrincipalId: en.accountUserId,
                  currentEmail: es.viewer.email ?? void 0,
                  ...em,
                  disabled: rd,
                  existingPrincipalKeys: rn,
                  existingEmails: rs,
                  query: e4,
                  onQueryChange: e5,
                  selected: e2,
                  resolveRecipient: J.resolveRecipient,
                  onChange: e3,
                  role: e0,
                  allowedRoles: ["viewer", "editor"],
                  onRoleChange: (e) => {
                    "commenter" !== e && e1(e)
                  },
                }),
                rl
                  ? (0, t.jsx)("p", {
                      className: "text-sm text-danger",
                      role: "alert",
                      children: (0, t.jsx)(p.A, {
                        id: "librarySharing.invite.alreadyAdded",
                        defaultMessage: "This person already has access or is selected",
                      }),
                    })
                  : null,
              ],
            })
          : null,
        rh =
          (eg && (ev || (eB.length > 0 && (eV || (eJ && eZ?.complete !== !0))))) || (eu && e_)
            ? (0, t.jsx)(k, {
                onRetry: () => {
                  ei() && (G(eo, en), ed && eo.invalidateQueries({ queryKey: ["accounts", "settings", en.accountId] }))
                },
              })
            : null
      W[66] !== er ||
      W[67] !== eS ||
      W[68] !== eR ||
      W[69] !== ew ||
      W[70] !== eC ||
      W[71] !== ex ||
      W[72] !== ei ||
      W[73] !== eA
        ? ((B =
            null == eR || eC
              ? null
              : (0, t.jsxs)(g.OO, {
                  children: [
                    (0, t.jsx)("p", {
                      className: "text-sm text-tertiary",
                      children: (0, t.jsx)(p.A, {
                        id: "librarySharing.request.historyIncomplete",
                        defaultMessage: "Load the remaining requests before sending another request",
                      }),
                    }),
                    (0, t.jsx)(s.$, {
                      size: "xl",
                      type: "button",
                      color: "secondary",
                      disabled: er || ex,
                      loading: ex,
                      onClick: () => {
                        ei() && (ew ? eS() : eA())
                      },
                      children: (0, t.jsx)(p.A, {
                        id: "librarySharing.request.loadMoreHistory",
                        defaultMessage: "Load requests",
                      }),
                    }),
                  ],
                })),
          (W[66] = er),
          (W[67] = eS),
          (W[68] = eR),
          (W[69] = ew),
          (W[70] = eC),
          (W[71] = ex),
          (W[72] = ei),
          (W[73] = eA),
          (W[74] = B))
        : (B = W[74])
      let ry = A.p,
        rg =
          null != eR
            ? rm?.map((e) =>
                (0, t.jsx)(
                  S.h,
                  {
                    avatar: (0, t.jsx)(m.T, {
                      size: "group",
                      avatarUrl: e.avatar_url,
                      colorKey: e.principal.principal_id,
                      name: e.display_name ?? e.email ?? null,
                    }),
                    label:
                      e.display_name ??
                      e.email ??
                      (0, t.jsx)(p.A, { id: "librarySharing.collaboratorFallback", defaultMessage: "Collaborator" }),
                    secondaryLabel: e.email,
                    trailingContent: (0, t.jsx)("span", {
                      className: "text-sm text-tertiary",
                      children: (0, t.jsx)(T.u, { permission: (0, D.rP)(e.role_id, en.resourceKind) }),
                    }),
                  },
                  (0, D.nD)(e.principal),
                ),
              )
            : null,
        rb =
          null != eR
            ? r_.map((e) => {
                let [r, i] = e,
                  { request: a, recipient: n } = i,
                  s = eq.get((0, D.nD)(n))
                return (0, t.jsx)(
                  S.h,
                  {
                    avatar: (0, t.jsx)("span", {
                      className: "opacity-50",
                      children: (0, t.jsx)(m.T, {
                        size: "group",
                        avatarUrl: s?.avatar_url,
                        colorKey: n.principal_id,
                        name: s?.display_name ?? s?.email ?? null,
                      }),
                    }),
                    label: (0, t.jsx)("span", {
                      className: "opacity-50",
                      children:
                        s?.display_name ??
                        s?.email ??
                        (0, t.jsx)(p.A, { id: "librarySharing.requestedPerson", defaultMessage: "Requested person" }),
                    }),
                    secondaryLabel:
                      s?.email == null ? void 0 : (0, t.jsx)("span", { className: "opacity-50", children: s.email }),
                    trailingContent: (0, t.jsxs)("div", {
                      className: "flex shrink-0 items-center gap-3",
                      children: [
                        (0, t.jsx)(eL.E, {
                          className: "whitespace-nowrap",
                          children: (0, t.jsx)(p.A, {
                            id: "librarySharing.request.status",
                            defaultMessage:
                              "{status, select, approved {Approved} declined {Declined} satisfied {Already had access} other {Pending}}",
                            values: { status: (0, D.SK)(a, n) },
                          }),
                        }),
                        (0, t.jsx)("span", {
                          className: "pe-2 text-sm text-tertiary",
                          children: (0, t.jsx)(T.u, { permission: (0, D.rP)(a.requested_role_id, en.resourceKind) }),
                        }),
                      ],
                    }),
                  },
                  r,
                )
              })
            : null
      return (
        W[75] !== ry || W[76] !== ee || W[77] !== rg || W[78] !== rb
          ? ((z = (0, t.jsxs)(ry, { children: [ee, rg, rb] })),
            (W[75] = ry),
            (W[76] = ee),
            (W[77] = rg),
            (W[78] = rb),
            (W[79] = z))
          : (z = W[79]),
        W[80] !== rh || W[81] !== B || W[82] !== z
          ? (($ = (0, t.jsxs)(t.Fragment, { children: [rh, B, z] })),
            (W[80] = rh),
            (W[81] = B),
            (W[82] = z),
            (W[83] = $))
          : ($ = W[83]),
        W[84] !== rc || W[85] !== ea || W[86] !== U || W[87] !== Y || W[88] !== rf || W[89] !== $
          ? ((Q = ea({ isPending: rc, onSubmit: U, footer: Y, headerContent: rf, content: $ })),
            (W[84] = rc),
            (W[85] = ea),
            (W[86] = U),
            (W[87] = Y),
            (W[88] = rf),
            (W[89] = $),
            (W[90] = Q))
          : (Q = W[90]),
        Q
      )
    }
    function eM(e) {
      return e.isValid
    }
    function eN(e) {
      let { recipient: r } = e
      return r
    }
    function eF(e) {
      let { recipient: r } = e
      return r
    }
    function eK(e) {
      let { recipient: r } = e
      return "email" === r.recipient_type ? [r.email.trim().toLowerCase()] : []
    }
    function eD(e) {
      let { recipient: r } = e
      return r
    }
    function eG(e) {
      let { recipient: r } = e
      return r
    }
    function eP(e) {
      return null == e ? [] : [e.trim().toLowerCase()]
    }
    function eO(e) {
      let { email: r } = e
      return r
    }
    function eH() {
      return { viewer: new Set(), editor: new Set() }
    }
    function eU(e) {
      let { principal: r } = e
      return "group" === r.principal_type
    }
    function eY(e) {
      return new Set(e?.collaborators.map(eB))
    }
    function eB(e) {
      let { principal: r } = e
      return (0, D.nD)(r)
    }
    function ez(e) {
      return e.principal_identities.map(e$)
    }
    function e$(e) {
      return [(0, D.nD)(e.principal), e]
    }
    function eQ(e) {
      return e.requests
    }
    function eW(e, r, i, t) {
      return null == e.next_cursor || t.includes(e.next_cursor) ? void 0 : e.next_cursor
    }
    var eV = i("URpD"),
      eX = i("t2SL"),
      eJ = i("jqgw")
    function eZ(e) {
      let r,
        i,
        n,
        l,
        o,
        c,
        d = (0, a.c)(42),
        {
          accountId: u,
          authenticatedUserId: _,
          fileName: m,
          libraryFileId: f,
          loadingAccessRows: b,
          resourceKind: v,
          sharedDirectoryId: x,
          shareSessionId: I,
          showOrganizationSharing: w,
          onClose: S,
        } = e,
        A = void 0 === w || w,
        { data: R, isLoading: C, isError: q, refetch: T } = (0, h.oV)()
      if (
        d[0] !== u ||
        d[1] !== R?.accounts ||
        d[2] !== m ||
        d[3] !== q ||
        d[4] !== C ||
        d[5] !== f ||
        d[6] !== b ||
        d[7] !== S ||
        d[8] !== T ||
        d[9] !== v
      ) {
        o = Symbol.for("react.early_return_sentinel")
        e: {
          if (null == (i = R?.accounts?.find((e) => e.id === u)) || q) {
            let e, r, i, a, n, l, c
            ;(d[15] !== m
              ? ((e = (0, t.jsx)(p.A, {
                  id: "librarySharing.fileTitle",
                  defaultMessage: "Share {fileName}",
                  values: { fileName: m },
                })),
                (d[15] = m),
                (d[16] = e))
              : (e = d[16]),
              d[17] === Symbol.for("react.memo_cache_sentinel")
                ? ((r = (0, t.jsx)(p.A, { id: "librarySharing.close", defaultMessage: "Close" })), (d[17] = r))
                : (r = d[17]),
              d[18] !== S
                ? ((i = (0, t.jsx)(s.$, { size: "xl", type: "button", color: "secondary", onClick: S, children: r })),
                  (d[18] = S),
                  (d[19] = i))
                : (i = d[19]),
              d[20] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, t.jsx)(p.A, {
                    id: "librarySharing.sessionUnavailable",
                    defaultMessage: "Sharing is unavailable in this session. Reopen the dialog in the original account",
                  })),
                  (n = (0, t.jsx)(p.A, { id: "librarySharing.retry", defaultMessage: "Retry" })),
                  (d[20] = a),
                  (d[21] = n))
                : ((a = d[20]), (n = d[21])),
              d[22] !== T
                ? ((l = (0, t.jsx)(g.OO, {
                    children: (0, t.jsx)(y.l, {
                      type: "error",
                      role: "alert",
                      content: a,
                      primaryCtaText: n,
                      onPrimaryCtaClick: () => void T(),
                    }),
                  })),
                  (d[22] = T),
                  (d[23] = l))
                : (l = d[23]),
              d[24] !== C || d[25] !== b || d[26] !== e || d[27] !== i || d[28] !== l
                ? ((c = (0, t.jsx)(E.$t, { isLoading: C, loadingAccessRows: b, title: e, footer: i, children: l })),
                  (d[24] = C),
                  (d[25] = b),
                  (d[26] = e),
                  (d[27] = i),
                  (d[28] = l),
                  (d[29] = c))
                : (c = d[29]),
              (o = c))
            break e
          }
          ;((n = {
            accountId: u,
            accountUserId: "personal" === i.structure ? i.account_user_id.split("__")[0] : i.account_user_id,
            libraryFileId: f,
            resourceKind: v,
          }),
            (r = e0),
            (l = JSON.stringify((0, D.X1)(n, "state"))))
        }
        ;((d[0] = u),
          (d[1] = R?.accounts),
          (d[2] = m),
          (d[3] = q),
          (d[4] = C),
          (d[5] = f),
          (d[6] = b),
          (d[7] = S),
          (d[8] = T),
          (d[9] = v),
          (d[10] = r),
          (d[11] = i),
          (d[12] = n),
          (d[13] = l),
          (d[14] = o))
      } else ((r = d[10]), (i = d[11]), (n = d[12]), (l = d[13]), (o = d[14]))
      return o !== Symbol.for("react.early_return_sentinel")
        ? o
        : (d[30] !== r ||
          d[31] !== i ||
          d[32] !== _ ||
          d[33] !== m ||
          d[34] !== b ||
          d[35] !== S ||
          d[36] !== I ||
          d[37] !== x ||
          d[38] !== n ||
          d[39] !== A ||
          d[40] !== l
            ? ((c = (0, t.jsx)(
                r,
                {
                  account: i,
                  authenticatedUserId: _,
                  fileName: m,
                  loadingAccessRows: b,
                  sharingScope: n,
                  sharedDirectoryId: x,
                  shareSessionId: I,
                  showOrganizationSharing: A,
                  onClose: S,
                },
                l,
              )),
              (d[30] = r),
              (d[31] = i),
              (d[32] = _),
              (d[33] = m),
              (d[34] = b),
              (d[35] = S),
              (d[36] = I),
              (d[37] = x),
              (d[38] = n),
              (d[39] = A),
              (d[40] = l),
              (d[41] = c))
            : (c = d[41]),
          c)
    }
    function e0(e) {
      let r,
        i,
        f,
        h,
        y,
        j,
        L,
        M,
        N,
        F,
        G,
        H,
        U,
        Y,
        B,
        z,
        $,
        V,
        X,
        J,
        Z,
        ee,
        ei,
        et,
        ea,
        en,
        es,
        el,
        eo,
        ec,
        ed,
        eu,
        ep,
        e_,
        em,
        ef,
        eg,
        eb,
        ev,
        ex,
        eI = (0, a.c)(257),
        {
          account: ew,
          authenticatedUserId: eS,
          fileName: eA,
          loadingAccessRows: eE,
          sharingScope: eC,
          sharedDirectoryId: eq,
          shareSessionId: eT,
          showOrganizationSharing: eL,
          onClose: eM,
        } = e,
        eN = (0, d.gh)(I.u),
        eF = (0, l.jE)()
      eI[0] !== eF || eI[1] !== eC
        ? ((r = () =>
            new Set(
              eF
                .getQueryCache()
                .findAll({ queryKey: (0, D.X1)(eC) })
                .filter(e7)
                .map(e6),
            )),
          (eI[0] = eF),
          (eI[1] = eC),
          (eI[2] = r))
        : (r = eI[2])
      let [eK] = (0, u.useState)(r),
        eD = "workspace" === ew.structure
      eI[3] !== eD ? ((i = { enabled: eD }), (eI[3] = eD), (eI[4] = i)) : (i = eI[4])
      let { data: eG, isError: eP } = (0, d._U)(_.Jk, eC.accountId, i)
      eI[5] !== ew || eI[6] !== eG || eI[7] !== eP
        ? ((f = (0, q.V)(ew, eG, eP)), (eI[5] = ew), (eI[6] = eG), (eI[7] = eP), (eI[8] = f))
        : (f = eI[8])
      let { canSearchMembers: eO } = f,
        eH = (0, d.Ul)(W.Sz)
      eI[9] !== eS || eI[10] !== eN || eI[11] !== eC.accountId
        ? ((h = () => (0, eV.d)(eN, eC.accountId, eS) && eN.get(W.Ym)),
          (eI[9] = eS),
          (eI[10] = eN),
          (eI[11] = eC.accountId),
          (eI[12] = h))
        : (h = eI[12])
      let eU = h,
        eY = (0, u.useRef)(0),
        [eB, ez] = (0, u.useState)(0)
      eI[13] === Symbol.for("react.memo_cache_sentinel") ? ((y = new Map()), (eI[13] = y)) : (y = eI[13])
      let [e$, eQ] = (0, u.useState)(y)
      eI[14] !== eU
        ? ((j = () => {
            if (!eU()) throw Error("Library sharing session changed")
          }),
          (eI[14] = eU),
          (eI[15] = j))
        : (j = eI[15])
      let eW = (0, Q.m)({ scope: eC, assertCurrentScope: j }),
        eZ = (0, P.O)(eC, eW).state,
        {
          data: e0,
          isError: e5,
          isFetching: e9,
          isFetchedAfterMount: re,
          fetchStatus: rr,
          refetch: ri,
        } = (0, o.I)({
          ...eZ,
          staleTime: eZ.staleTime,
          queryFn: async (e) => {
            let { signal: r } = e
            try {
              return await eW.getSharingState(r)
            } catch (e) {
              throw (!r.aborted && eU() && ((eY.current = eY.current + 1), eQ(new Map())), e)
            }
          },
        })
      eI[16] !== eK || eI[17] !== e0 || eI[18] !== e5 || eI[19] !== rr || eI[20] !== re
        ? ((L = (re || eK.has("state")) && "paused" !== rr && !e5 ? e0 : void 0),
          (eI[16] = eK),
          (eI[17] = e0),
          (eI[18] = e5),
          (eI[19] = rr),
          (eI[20] = re),
          (eI[21] = L))
        : (L = eI[21])
      let rt = L,
        ra = (0, P.O)(eC, eW, rt),
        rn = rt?.owner.principal.principal_id === eC.accountUserId
      eI[22] !== rn || eI[23] !== eH || eI[24] !== eC || eI[25] !== rt
        ? ((M =
            eH &&
            (rn ||
              (0, D.Fp)({ sharingState: rt, scope: eC, legacyOwner: void 0, managementAvailable: eH })
                .canManageAccess)),
          (eI[22] = rn),
          (eI[23] = eH),
          (eI[24] = eC),
          (eI[25] = rt),
          (eI[26] = M))
        : (M = eI[26])
      let rs = M,
        rl = null != rt && rs
      ;(eI[27] !== eW || eI[28] !== eU || eI[29] !== ra.shares.queryFn || eI[30] !== rt
        ? ((N =
            null == rt
              ? ra.shares.queryFn
              : async (e) => {
                  let { signal: r } = e
                  try {
                    return await eW.getShares(rt.owner.principal, r)
                  } catch (e) {
                    throw (!r.aborted && eU() && ((eY.current = eY.current + 1), eQ(e4)), e)
                  }
                }),
          (eI[27] = eW),
          (eI[28] = eU),
          (eI[29] = ra.shares.queryFn),
          (eI[30] = rt),
          (eI[31] = N))
        : (N = eI[31]),
        eI[32] !== ra.shares || eI[33] !== rl || eI[34] !== N
          ? ((F = { enabled: rl, ...ra.shares, staleTime: ra.shares.staleTime, queryFn: N }),
            (eI[32] = ra.shares),
            (eI[33] = rl),
            (eI[34] = N),
            (eI[35] = F))
          : (F = eI[35]))
      let { data: ro, isError: rc, isFetching: rd, isFetchedAfterMount: ru, fetchStatus: rp } = (0, o.I)(F)
      eI[36] !== eK || eI[37] !== ro || eI[38] !== rc || eI[39] !== rp || eI[40] !== ru || eI[41] !== rt
        ? ((G =
            (ru || eK.has("shares")) &&
            "paused" !== rp &&
            !rc &&
            ro?.owner.principal_id === rt?.owner.principal.principal_id
              ? ro
              : void 0),
          (eI[36] = eK),
          (eI[37] = ro),
          (eI[38] = rc),
          (eI[39] = rp),
          (eI[40] = ru),
          (eI[41] = rt),
          (eI[42] = G))
        : (G = eI[42])
      let r_ = G,
        rm = r_?.owner
      eI[43] !== eH || eI[44] !== eC || eI[45] !== rt || eI[46] !== rm
        ? ((H = (0, D.Fp)({ sharingState: rt, scope: eC, legacyOwner: rm, managementAvailable: eH })),
          (eI[43] = eH),
          (eI[44] = eC),
          (eI[45] = rt),
          (eI[46] = rm),
          (eI[47] = H))
        : (H = eI[47])
      let { canInvite: rf, canManageAccess: rh } = H
      eI[48] !== rh || eI[49] !== ra.effectiveAccess
        ? ((U = { enabled: rh, ...ra.effectiveAccess, staleTime: ra.effectiveAccess.staleTime }),
          (eI[48] = rh),
          (eI[49] = ra.effectiveAccess),
          (eI[50] = U))
        : (U = eI[50])
      let { data: ry, isError: rg, error: rb, isFetching: rv, isFetchedAfterMount: rx, fetchStatus: rI } = (0, o.I)(U),
        rw = null != rt && !rs
      eI[51] !== ra.collaborators || eI[52] !== rw
        ? ((Y = { enabled: rw, ...ra.collaborators, staleTime: ra.collaborators.staleTime }),
          (eI[51] = ra.collaborators),
          (eI[52] = rw),
          (eI[53] = Y))
        : (Y = eI[53])
      let { data: rS, isError: rA, error: rR, isFetching: rE, isFetchedAfterMount: rC, fetchStatus: rq } = (0, o.I)(Y)
      eI[54] !== eK || eI[55] !== rS || eI[56] !== rA || eI[57] !== rq || eI[58] !== rC || eI[59] !== rt
        ? ((B =
            !rA &&
            (rC || eK.has("collaborators")) &&
            "paused" !== rq &&
            rS?.owner.principal_id === rt?.owner.principal.principal_id),
          (eI[54] = eK),
          (eI[55] = rS),
          (eI[56] = rA),
          (eI[57] = rq),
          (eI[58] = rC),
          (eI[59] = rt),
          (eI[60] = B))
        : (B = eI[60])
      let rT = B,
        rj = rT ? rS?.collaborators : void 0,
        rL = rt?.viewer.role_id ?? ""
      eI[61] !== eC.resourceKind || eI[62] !== rL
        ? ((z = (0, D.rP)(rL, eC.resourceKind)), (eI[61] = eC.resourceKind), (eI[62] = rL), (eI[63] = z))
        : (z = eI[63])
      let rk = z
      eI[64] !== eC.accountUserId || eI[65] !== eC.resourceKind || eI[66] !== rk || eI[67] !== rj
        ? (($ =
            "viewer" === rk &&
            rj?.some((e) => {
              let { principal: r, role_id: i } = e
              return (
                "user" === r.principal_type &&
                r.principal_id === eC.accountUserId &&
                "commenter" === (0, D.rP)(i, eC.resourceKind)
              )
            })
              ? "commenter"
              : rk),
          (eI[64] = eC.accountUserId),
          (eI[65] = eC.resourceKind),
          (eI[66] = rk),
          (eI[67] = rj),
          (eI[68] = $))
        : ($ = eI[68])
      let rM = $
      eI[69] !== ry || eI[70] !== rg || eI[71] !== rI || eI[72] !== rx || eI[73] !== eK || eI[74] !== rt
        ? ((V =
            (rx || eK.has("effective-access")) &&
            "paused" !== rI &&
            !rg &&
            ry?.owner.principal_id === rt?.owner.principal.principal_id
              ? ry
              : void 0),
          (eI[69] = ry),
          (eI[70] = rg),
          (eI[71] = rI),
          (eI[72] = rx),
          (eI[73] = eK),
          (eI[74] = rt),
          (eI[75] = V))
        : (V = eI[75])
      let rN = V,
        [rF, rK] = (0, u.useState)(!1),
        [rD, rG] = (0, u.useState)(!1)
      eI[76] === Symbol.for("react.memo_cache_sentinel")
        ? ((X = (e, r) => {
            eQ((i) => {
              let t = new Map(i)
              return (null == r ? t.delete(e) : t.set(e, r), t)
            })
          }),
          (eI[76] = X))
        : (X = eI[76])
      let rP = X
      ;(eI[77] !== eC ? ((J = (0, D.X1)(eC, "state")), (eI[77] = eC), (eI[78] = J)) : (J = eI[78]),
        eI[79] !== J ? ((Z = { mutationKey: J }), (eI[79] = J), (eI[80] = Z)) : (Z = eI[80]))
      let rO = (0, c.l)(Z),
        rH = rh && null != r_ && null != rN && (rD || (!e9 && !rd && !rv)),
        rU = rH && rN?.complete === !0
      eI[81] !== eC.accountUserId || eI[82] !== rN?.collaborators || eI[83] !== rN?.collaborators.find
        ? ((ee = rN?.collaborators.find((e) => {
            let { principal: r } = e
            return "user" === r.principal_type && r.principal_id === eC.accountUserId
          })),
          (eI[81] = eC.accountUserId),
          (eI[82] = rN?.collaborators),
          (eI[83] = rN?.collaborators.find),
          (eI[84] = ee))
        : (ee = eI[84])
      let rY = ee
      eI[85] !== rY ||
      eI[86] !== rv ||
      eI[87] !== rD ||
      eI[88] !== eC.resourceKind ||
      eI[89] !== rt?.workspace_invitation_id ||
      eI[90] !== rN?.complete
        ? ((ei =
            (rD || !rv) &&
            rN?.complete === !0 &&
            null != rY &&
            (rY.direct_role_id === D.F2[eC.resourceKind].editor ||
              [rY.source, rY.group_source].some(
                (e) =>
                  null != e &&
                  e.invitation_id !== rt?.workspace_invitation_id &&
                  ("user" === e.principal.principal_type || "group" === e.principal.principal_type) &&
                  (("library_file" === e.resource.resource_type && e.role_id === D.F2.file.editor) ||
                    ("library_folder" === e.resource.resource_type && e.role_id === D.F2.folder.editor)),
              ))),
          (eI[85] = rY),
          (eI[86] = rv),
          (eI[87] = rD),
          (eI[88] = eC.resourceKind),
          (eI[89] = rt?.workspace_invitation_id),
          (eI[90] = rN?.complete),
          (eI[91] = ei))
        : (ei = eI[91])
      let rB = ei,
        rz = rO > 0 || rF || rD,
        r$ = rz || e9 || rd || rv || rE
      if (
        eI[92] !== rf ||
        eI[93] !== rs ||
        eI[94] !== rU ||
        eI[95] !== e$ ||
        eI[96] !== ry ||
        eI[97] !== r_ ||
        eI[98] !== rt
      ) {
        let e = null == rt ? void 0 : (0, eh.Hd)(rt, r_, ry)
        ;((et =
          !rs ||
          [...e$.values()].some(
            (r) =>
              "invite" === r.kind &&
              (!rf ||
                !rU ||
                null == e ||
                r.invitees.some(e3) ||
                (0, eh.Go)(r.invitees, e.existingEmails, e.existingPrincipalKeys)),
          )),
          (eI[92] = rf),
          (eI[93] = rs),
          (eI[94] = rU),
          (eI[95] = e$),
          (eI[96] = ry),
          (eI[97] = r_),
          (eI[98] = rt),
          (eI[99] = et))
      } else et = eI[99]
      let rQ = et
      eI[100] !== r$ || eI[101] !== e$ || eI[102] !== rQ || eI[103] !== eU
        ? ((ea = function () {
            if (!eU() || r$ || rQ || 0 === e$.size) return
            rG(!0)
            let e = eY.current
            ;(async function (e, r, i) {
              for (let [t, a] of [...e].sort(([, e], [, r]) => Number("link" === e.kind) - Number("link" === r.kind))) {
                if (!r() || !(await a.save())) return !1
                i(t, a)
              }
              return r()
            })(
              e$,
              () => eU() && eY.current === e,
              (e, r) => {
                eQ((i) => {
                  if (i.get(e) !== r) return i
                  let t = new Map(i)
                  return (t.delete(e), t)
                })
              },
            ).finally(() => rG(!1))
          }),
          (eI[100] = r$),
          (eI[101] = e$),
          (eI[102] = rQ),
          (eI[103] = eU),
          (eI[104] = ea))
        : (ea = eI[104])
      let rW = ea,
        rV = null == rt ? void 0 : rn
      eI[105] !== eT || eI[106] !== eC || eI[107] !== rV
        ? ((en = { sharingScope: eC, shareSessionId: eT, isOwner: rV }),
          (eI[105] = eT),
          (eI[106] = eC),
          (eI[107] = rV),
          (eI[108] = en))
        : (en = eI[108])
      let rX = en,
        rJ = (0, u.useRef)(null),
        rZ = null != rt
      eI[109] !== rX || eI[110] !== eU || eI[111] !== eN
        ? ((es = () => {
            null == rJ.current &&
              eU() &&
              ((rJ.current = rX), (0, K.aS)(eN, rX, { action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_DIALOG_OPENED" }))
          }),
          (eI[109] = rX),
          (eI[110] = eU),
          (eI[111] = eN),
          (eI[112] = es))
        : (es = eI[112])
      let r0 = (0, u.useEffectEvent)(es)
      ;(eI[113] !== r0 || eI[114] !== rZ
        ? ((el = () => {
            rZ && r0()
          }),
          (eI[113] = r0),
          (eI[114] = rZ),
          (eI[115] = el))
        : (el = eI[115]),
        eI[116] !== rZ ? ((eo = [rZ]), (eI[116] = rZ), (eI[117] = eo)) : (eo = eI[117]),
        (0, u.useEffect)(el, eo),
        eI[118] !== eN
          ? ((ec = () => () => {
              null != rJ.current &&
                (0, K.aS)(eN, rJ.current, { action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_DIALOG_CLOSED" })
            }),
            (ed = [eN]),
            (eI[118] = eN),
            (eI[119] = ec),
            (eI[120] = ed))
          : ((ec = eI[119]), (ed = eI[120])),
        (0, u.useEffect)(ec, ed),
        eI[121] !== rX ||
        eI[122] !== r$ ||
        eI[123] !== eU ||
        eI[124] !== eD ||
        eI[125] !== eN ||
        eI[126] !== eq ||
        eI[127] !== eC.accountId ||
        eI[128] !== eC.libraryFileId ||
        eI[129] !== eC.resourceKind ||
        eI[130] !== rt ||
        eI[131] !== rk
          ? ((eu = async function () {
              if (!eU() || null == rt || r$) return
              rK(!0)
              let e = crypto.randomUUID(),
                r = (0, K.qT)(rk)
              ;(0, K.aS)(eN, rX, {
                action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_COPY_LINK",
                outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED",
                operationId: e,
                role: r,
              })
              let i = (0, eX.Rg)({
                libraryFileId: eC.libraryFileId,
                origin: (0, eJ.F)(),
                resourceKind: eC.resourceKind,
                sharedDirectoryId: eq,
                workspaceId: eD ? eC.accountId : void 0,
              })
              await Promise.resolve(x.appServices.clipboard.writeText(i.href))
                .then(() => {
                  eU() &&
                    ((0, K.aS)(eN, rX, {
                      action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_COPY_LINK",
                      outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED",
                      operationId: e,
                      role: r,
                    }),
                    (0, w.o)(eN))
                })
                .catch((i) => {
                  eU() &&
                    ((0, K.aS)(eN, rX, {
                      action: "CHATGPT_FILE_LIBRARY_SHARING_ACTION_COPY_LINK",
                      outcome: "CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED",
                      operationId: e,
                      role: r,
                      error: (0, K.GE)(i),
                    }),
                    eN
                      .get(v.Id)
                      .danger(
                        (0, t.jsx)(p.A, {
                          id: "librarySharing.copy.failed",
                          defaultMessage: "Couldn't copy the link. Try again",
                        }),
                        { errorAnalytics: { toastId: "librarySharing.copy.failed" } },
                      ))
                })
                .finally(() => rK(!1))
            }),
            (eI[121] = rX),
            (eI[122] = r$),
            (eI[123] = eU),
            (eI[124] = eD),
            (eI[125] = eN),
            (eI[126] = eq),
            (eI[127] = eC.accountId),
            (eI[128] = eC.libraryFileId),
            (eI[129] = eC.resourceKind),
            (eI[130] = rt),
            (eI[131] = rk),
            (eI[132] = eu))
          : (eu = eI[132]))
      let r1 = eu
      eI[133] !== rs ||
      eI[134] !== ry?.complete ||
      eI[135] !== rg ||
      eI[136] !== rb ||
      eI[137] !== rx ||
      eI[138] !== rT ||
      eI[139] !== rn ||
      eI[140] !== rS?.complete ||
      eI[141] !== rA ||
      eI[142] !== rR ||
      eI[143] !== rC ||
      eI[144] !== rc
        ? ((ep = rs
            ? rc || (rg && !(rn && e8(rb))) || (rx && ry?.complete === !1)
            : !e8(rR) && (rA || (rC && (!rT || rS?.complete === !1)))),
          (eI[133] = rs),
          (eI[134] = ry?.complete),
          (eI[135] = rg),
          (eI[136] = rb),
          (eI[137] = rx),
          (eI[138] = rT),
          (eI[139] = rn),
          (eI[140] = rS?.complete),
          (eI[141] = rA),
          (eI[142] = rR),
          (eI[143] = rC),
          (eI[144] = rc),
          (eI[145] = ep))
        : (ep = eI[145])
      let r2 = ep,
        r3 = rs ? (null == r_ && rd) || (null == rN && rv) : !rT && rE
      if (
        eI[146] !== r3 ||
        eI[147] !== rX ||
        eI[148] !== eW ||
        eI[149] !== rf ||
        eI[150] !== rs ||
        eI[151] !== rH ||
        eI[152] !== rU ||
        eI[153] !== r$ ||
        eI[154] !== eU ||
        eI[155] !== rn ||
        eI[156] !== r_ ||
        eI[157] !== eC ||
        eI[158] !== rt ||
        eI[159] !== rM ||
        eI[160] !== rN ||
        eI[161] !== rj
      ) {
        if (((e_ = null), null != rt)) {
          let e, r, i, a
          ;(eI[163] !== rn ||
          eI[164] !== rt.owner.avatar_url ||
          eI[165] !== rt.owner.display_name ||
          eI[166] !== rt.owner.email ||
          eI[167] !== rt.owner.principal.principal_id
            ? ((e = (0, t.jsx)(ej.Nm, {
                userId: rt.owner.principal.principal_id,
                isSelf: rn,
                name: rt.owner.display_name,
                email: rt.owner.email,
                avatarUrl: rt.owner.avatar_url,
              })),
              (eI[163] = rn),
              (eI[164] = rt.owner.avatar_url),
              (eI[165] = rt.owner.display_name),
              (eI[166] = rt.owner.email),
              (eI[167] = rt.owner.principal.principal_id),
              (eI[168] = e))
            : (e = eI[168]),
            eI[169] !== r3 ? ((r = r3 ? (0, t.jsx)(ej.MY, {}) : null), (eI[169] = r3), (eI[170] = r)) : (r = eI[170]),
            eI[171] !== r3 ||
            eI[172] !== rX ||
            eI[173] !== eW ||
            eI[174] !== rf ||
            eI[175] !== rs ||
            eI[176] !== rH ||
            eI[177] !== rU ||
            eI[178] !== r$ ||
            eI[179] !== eU ||
            eI[180] !== r_ ||
            eI[181] !== eC ||
            eI[182] !== rN
              ? ((i =
                  !r3 && rs && null != r_
                    ? (0, t.jsx)(er, {
                        api: eW,
                        sharingScope: eC,
                        analytics: rX,
                        shares: r_,
                        effectiveAccess: rN,
                        allowedRoles: (0, D.q4)(r_.allowed_roles, eC.resourceKind),
                        canChange: rf && rU,
                        canRemove: rH,
                        canRemoveEffective: rU,
                        disabled: r$,
                        isCurrentSession: eU,
                        onStageChange: rP,
                      })
                    : null),
                (eI[171] = r3),
                (eI[172] = rX),
                (eI[173] = eW),
                (eI[174] = rf),
                (eI[175] = rs),
                (eI[176] = rH),
                (eI[177] = rU),
                (eI[178] = r$),
                (eI[179] = eU),
                (eI[180] = r_),
                (eI[181] = eC),
                (eI[182] = rN),
                (eI[183] = i))
              : (i = eI[183]),
            eI[184] !== r3 ||
            eI[185] !== rs ||
            eI[186] !== rn ||
            eI[187] !== eC.accountUserId ||
            eI[188] !== eC.resourceKind ||
            eI[189] !== rt.owner.principal.principal_id ||
            eI[190] !== rt.viewer ||
            eI[191] !== rM ||
            eI[192] !== rj
              ? ((a =
                  r3 || rs
                    ? null
                    : (0, t.jsxs)(t.Fragment, {
                        children: [
                          rn
                            ? null
                            : (0, t.jsx)(S.h, {
                                avatar: (0, t.jsx)(m.T, {
                                  size: "group",
                                  avatarUrl: rt.viewer.avatar_url,
                                  colorKey: rt.viewer.principal.principal_id,
                                  name: rt.viewer.display_name ?? rt.viewer.email ?? null,
                                }),
                                label: (0, t.jsx)(p.A, { id: "librarySharing.viewerSelf", defaultMessage: "You" }),
                                secondaryLabel: rt.viewer.email,
                                trailingContent: (0, t.jsx)("span", {
                                  className: "pe-2 text-sm text-tertiary",
                                  children: (0, t.jsx)(T.u, { permission: rM }),
                                }),
                              }),
                          rj
                            ?.filter((e) => {
                              let { principal: r } = e
                              return (
                                r.principal_id !== eC.accountUserId &&
                                r.principal_id !== rt.owner.principal.principal_id
                              )
                            })
                            .map((e) =>
                              (0, t.jsx)(
                                S.h,
                                {
                                  avatar:
                                    "group" === e.principal.principal_type
                                      ? (0, t.jsx)(n.e, { size: 28, Icon: b.oJq })
                                      : (0, t.jsx)(m.T, {
                                          size: "group",
                                          avatarUrl: e.avatar_url,
                                          colorKey: e.principal.principal_id,
                                          name: e.display_name ?? e.email ?? null,
                                        }),
                                  label:
                                    e.display_name ??
                                    e.email ??
                                    (0, t.jsx)(p.A, {
                                      id: "librarySharing.collaboratorFallback",
                                      defaultMessage: "Collaborator",
                                    }),
                                  secondaryLabel: e.email,
                                  trailingContent: (0, t.jsx)("span", {
                                    className: "pe-2 text-sm text-tertiary",
                                    children: (0, t.jsx)(T.u, { permission: (0, D.rP)(e.role_id, eC.resourceKind) }),
                                  }),
                                },
                                (0, D.nD)(e.principal),
                              ),
                            ),
                        ],
                      })),
                (eI[184] = r3),
                (eI[185] = rs),
                (eI[186] = rn),
                (eI[187] = eC.accountUserId),
                (eI[188] = eC.resourceKind),
                (eI[189] = rt.owner.principal.principal_id),
                (eI[190] = rt.viewer),
                (eI[191] = rM),
                (eI[192] = rj),
                (eI[193] = a))
              : (a = eI[193]),
            (e_ = (0, t.jsxs)(t.Fragment, { children: [e, r, i, a] })))
        }
        ;((eI[146] = r3),
          (eI[147] = rX),
          (eI[148] = eW),
          (eI[149] = rf),
          (eI[150] = rs),
          (eI[151] = rH),
          (eI[152] = rU),
          (eI[153] = r$),
          (eI[154] = eU),
          (eI[155] = rn),
          (eI[156] = r_),
          (eI[157] = eC),
          (eI[158] = rt),
          (eI[159] = rM),
          (eI[160] = rN),
          (eI[161] = rj),
          (eI[162] = e_))
      } else e_ = eI[162]
      let r4 = null == rt || r$
      ;(eI[194] !== r1
        ? ((em = () => {
            r1()
          }),
          (eI[194] = r1),
          (eI[195] = em))
        : (em = eI[195]),
        eI[196] === Symbol.for("react.memo_cache_sentinel")
          ? ((ef = (0, t.jsx)(b.ibM, {})),
            (eg = (0, t.jsx)(p.A, { id: "librarySharing.copy", defaultMessage: "Copy link" })),
            (eI[196] = ef),
            (eI[197] = eg))
          : ((ef = eI[196]), (eg = eI[197])),
        eI[198] !== rF || eI[199] !== r4 || eI[200] !== em
          ? ((eb = (0, t.jsxs)(s.$, {
              size: "xl",
              type: "button",
              color: "secondary",
              variant: "outline",
              disabled: r4,
              loading: rF,
              onClick: em,
              children: [ef, eg],
            })),
            (eI[198] = rF),
            (eI[199] = r4),
            (eI[200] = em),
            (eI[201] = eb))
          : (eb = eI[201]))
      let r5 = eb
      eI[202] !== e_ ||
      eI[203] !== r3 ||
      eI[204] !== ew ||
      eI[205] !== rX ||
      eI[206] !== eW ||
      eI[207] !== rf ||
      eI[208] !== rh ||
      eI[209] !== rs ||
      eI[210] !== rU ||
      eI[211] !== eO ||
      eI[212] !== r5 ||
      eI[213] !== r$ ||
      eI[214] !== e$ ||
      eI[215] !== eB ||
      eI[216] !== rQ ||
      eI[217] !== rv ||
      eI[218] !== eA ||
      eI[219] !== r2 ||
      eI[220] !== rB ||
      eI[221] !== rz ||
      eI[222] !== eU ||
      eI[223] !== rn ||
      eI[224] !== eD ||
      eI[225] !== eE ||
      eI[226] !== eH ||
      eI[227] !== eM ||
      eI[228] !== eF ||
      eI[229] !== ri ||
      eI[230] !== rW ||
      eI[231] !== rD ||
      eI[232] !== r_ ||
      eI[233] !== rd ||
      eI[234] !== eC ||
      eI[235] !== rt ||
      eI[236] !== eL ||
      eI[237] !== e5 ||
      eI[238] !== e9 ||
      eI[239] !== rN
        ? ((ev = (e) =>
            (0, t.jsx)(E.$t, {
              isLoading: !e5 && null == rt,
              loadingAccessRows: eE,
              title:
                rs || rn || (eD && !eO) || rt?.capabilities?.can_request_access !== !0
                  ? (0, t.jsx)(p.A, {
                      id: "librarySharing.fileTitle",
                      defaultMessage: "Share {fileName}",
                      values: { fileName: eA },
                    })
                  : (0, t.jsx)(p.A, {
                      id: "librarySharing.requestTitle",
                      defaultMessage: "Request to share {fileName}",
                      values: { fileName: eA },
                    }),
              headerContent:
                null != e
                  ? e.headerContent
                  : null != rt &&
                    rf &&
                    (0, t.jsx)(
                      ey,
                      {
                        account: ew,
                        api: eW,
                        sharingScope: eC,
                        sharingState: rt,
                        shares: r_,
                        effectiveAccess: rN,
                        analytics: rX,
                        canInvite: rU,
                        disabled: r$,
                        isCurrentSession: eU,
                        onStageChange: rP,
                      },
                      eB,
                    ),
              isDismissalDisabled: rz || e?.isPending === !0,
              onSubmit: rs ? rW : e?.onSubmit,
              footer:
                null == rt || rs || rn || 0 !== e$.size
                  ? (0, t.jsx)(R.r, {
                      onCancel: () => {
                        ;(eQ(new Map()), ez(e2))
                      },
                      onClose: eM,
                      isBusy: rz,
                      disabled: r$ || rQ,
                      hasPendingAccessChange: e$.size > 0,
                      hasPendingInvitees: [...e$.values()].some(e1),
                      isSaving: rD,
                      copyLink: r5,
                    })
                  : (0, t.jsxs)(t.Fragment, {
                      children: [(0, t.jsx)("div", { className: "me-auto", children: r5 }), e?.footer],
                    }),
              children:
                null == rt
                  ? (0, t.jsx)(g.OO, {
                      className: e5 ? void 0 : "flex-1 justify-center",
                      children: (0, t.jsx)(C.DN, {
                        isLoading: !e5,
                        onRetry: () => {
                          ri()
                        },
                      }),
                    })
                  : (0, t.jsxs)(
                      "div",
                      {
                        className: "flex flex-col",
                        children: [
                          r2
                            ? (0, t.jsx)(k, {
                                onRetry: () => {
                                  eF.invalidateQueries({ queryKey: (0, D.X1)(eC) })
                                },
                              })
                            : null,
                          eL
                            ? (0, t.jsx)(t.Fragment, {
                                children: r3
                                  ? (0, t.jsx)(A.p, { kind: "link", children: (0, t.jsx)(C.gE, {}) })
                                  : (0, t.jsx)(eR, {
                                      allowedRoles: null == r_ ? void 0 : (0, D.q4)(r_.allowed_roles, eC.resourceKind),
                                      analytics: rX,
                                      api: eW,
                                      canInitiateSharing: rf,
                                      canManage: rh,
                                      disabled: r$,
                                      permissionsPending: rs && (rd || rv),
                                      hasIndependentEditorAccess: rB,
                                      isCurrentSession: eU,
                                      isWorkspace: eD,
                                      sharingScope: eC,
                                      sharingState: rt,
                                      workspaceName: ew.name?.trim() || void 0,
                                      onStageChange: rP,
                                    }),
                              })
                            : null,
                          null != e
                            ? e.content
                            : (0, t.jsx)(A.p, {
                                children: (0, t.jsx)("div", { className: "flex flex-col gap-3", children: e_ }),
                              }),
                          rn && eH
                            ? (0, t.jsx)(O, {
                                analytics: rX,
                                api: eW,
                                canApprove: rf && rU,
                                canDecide: !e9 && rt.capabilities?.can_manage_access_requests === !0,
                                disabled: r$,
                                isCurrentSession: eU,
                                sharingScope: eC,
                              })
                            : null,
                        ],
                      },
                      eB,
                    ),
            })),
          (eI[202] = e_),
          (eI[203] = r3),
          (eI[204] = ew),
          (eI[205] = rX),
          (eI[206] = eW),
          (eI[207] = rf),
          (eI[208] = rh),
          (eI[209] = rs),
          (eI[210] = rU),
          (eI[211] = eO),
          (eI[212] = r5),
          (eI[213] = r$),
          (eI[214] = e$),
          (eI[215] = eB),
          (eI[216] = rQ),
          (eI[217] = rv),
          (eI[218] = eA),
          (eI[219] = r2),
          (eI[220] = rB),
          (eI[221] = rz),
          (eI[222] = eU),
          (eI[223] = rn),
          (eI[224] = eD),
          (eI[225] = eE),
          (eI[226] = eH),
          (eI[227] = eM),
          (eI[228] = eF),
          (eI[229] = ri),
          (eI[230] = rW),
          (eI[231] = rD),
          (eI[232] = r_),
          (eI[233] = rd),
          (eI[234] = eC),
          (eI[235] = rt),
          (eI[236] = eL),
          (eI[237] = e5),
          (eI[238] = e9),
          (eI[239] = rN),
          (eI[240] = ev))
        : (ev = eI[240])
      let r6 = ev
      return (
        eI[241] !== e_ ||
        eI[242] !== ew ||
        eI[243] !== rX ||
        eI[244] !== eW ||
        eI[245] !== rs ||
        eI[246] !== r$ ||
        eI[247] !== eB ||
        eI[248] !== rT ||
        eI[249] !== eU ||
        eI[250] !== rn ||
        eI[251] !== r6 ||
        eI[252] !== rS ||
        eI[253] !== eC ||
        eI[254] !== rt ||
        eI[255] !== e9
          ? ((ex =
              null == rt || rs || rn
                ? r6(null)
                : (0, t.jsx)(
                    ek,
                    {
                      account: ew,
                      analytics: rX,
                      api: eW,
                      canRequest: !e9 && rt.capabilities?.can_request_access === !0,
                      disabled: r$,
                      isCurrentSession: eU,
                      renderDialog: r6,
                      roster: rT ? rS : void 0,
                      sharingScope: eC,
                      sharingState: rt,
                      children: e_,
                    },
                    eB,
                  )),
            (eI[241] = e_),
            (eI[242] = ew),
            (eI[243] = rX),
            (eI[244] = eW),
            (eI[245] = rs),
            (eI[246] = r$),
            (eI[247] = eB),
            (eI[248] = rT),
            (eI[249] = eU),
            (eI[250] = rn),
            (eI[251] = r6),
            (eI[252] = rS),
            (eI[253] = eC),
            (eI[254] = rt),
            (eI[255] = e9),
            (eI[256] = ex))
          : (ex = eI[256]),
        ex
      )
    }
    function e1(e) {
      return "invite" === e.kind
    }
    function e2(e) {
      return e + 1
    }
    function e3(e) {
      return !e.isValid
    }
    function e4(e) {
      return new Map([...e].filter(e5))
    }
    function e5(e) {
      let [, r] = e
      return "collaborator" !== r.kind
    }
    function e6(e) {
      return e.queryKey.at(-1)
    }
    function e7(e) {
      return "success" === e.state.status && !e.isStaleByTime(j.D.THIRTY_SECONDS)
    }
    function e8(e) {
      return (
        e instanceof L.FetchError &&
        404 === e.responseStatus &&
        "network" !== e.errorKind &&
        null == e.errorCode &&
        e.diagnosticError instanceof f.rX &&
        "Not Found" === e.diagnosticError.detail
      )
    }
  },
  nqea(e, r, i) {
    var t = i("ASxG")
    let a = {
        file: {
          viewer: "role-library-file-viewer",
          commenter: "role-library-file-commenter",
          editor: "role-library-file-editor",
        },
        folder: {
          viewer: "role-library-folder-viewer",
          commenter: "role-library-folder-commenter",
          editor: "role-library-folder-editor",
        },
      },
      n = t
        .Ikc({
          direct_sharing_capabilities_version: t.euz(1).nullish(),
          can_invite: t.zMY().optional(),
          can_manage_access: t.zMY().optional(),
          can_request_access: t.zMY().optional(),
          can_manage_access_requests: t.zMY().optional(),
        })
        .optional()
    function s(e, r) {
      return (
        e.resource_type === ("file" === r.resourceKind ? "library_file" : "library_folder") &&
        e.resource_id === r.libraryFileId
      )
    }
    function l(e, r) {
      return (
        s(e.resource, r) &&
        "user" === e.owner.principal.principal_type &&
        "user" === e.viewer.principal.principal_type &&
        e.viewer.principal.principal_id === r.accountUserId
      )
    }
    function o(e, r = "file") {
      let i = a[r]
      return ["viewer", "commenter", "editor"].find((r) => i[r] === e)
    }
    function c(e) {
      return [...new Set(e)].sort().slice(0, 2)
    }
    function d(e) {
      return `${e.principal_type}:${e.principal_id}`
    }
    function u(e) {
      let r = new Set([
        ...e.decisions.map(({ recipient: e }) => d(e)),
        ...(e.already_satisfied_recipients ?? []).map(d),
      ])
      return e.recipients.filter((e) => !r.has(d(e)))
    }
    function p({ recipient: e, request: r }) {
      return JSON.stringify([r.request_id, r.created_at, d(e)])
    }
    function _({ recipient: e, request: r }) {
      return JSON.stringify([r.resource.resource_type, r.resource.resource_id, r.requested_role_id, d(e)])
    }
    i.d(
      r,
      {},
      {
        F2: a,
        Fp: function ({ sharingState: e, scope: r, legacyOwner: i, managementAvailable: t }) {
          let a = { canInvite: !1, canManageAccess: !1 }
          if (!t || null == e || 0 === r.accountUserId.length || !l(e, r)) return a
          let s = n.safeParse(e.capabilities)
          if (!s.success) return a
          let o = s.data ?? {}
          if (1 === o.direct_sharing_capabilities_version)
            return { canInvite: !0 === o.can_invite, canManageAccess: !0 === o.can_manage_access }
          if (o.can_invite || o.can_manage_access) return a
          let c =
            e.owner.principal.principal_id === r.accountUserId &&
            i?.principal_type === "user" &&
            i.principal_id === r.accountUserId
          return { canInvite: c, canManageAccess: c }
        },
        M4: _,
        SK: function (e, r) {
          let i = d(r),
            t = e.decisions.find((e) => d(e.recipient) === i)
          return null != t
            ? t.decision
            : e.already_satisfied_recipients?.some((e) => d(e) === i)
              ? "satisfied"
              : "pending"
        },
        Sq: function ({ scope: e, sharingState: r }) {
          if (null == r || !l(r, e)) return
          if ("collaborators_only" === r.link_access) return { mode: "collaborators_only" }
          if ("workspace" !== r.link_access || r.workspace_id !== e.accountId || null == r.role_id) return
          let i = o(r.role_id, e.resourceKind)
          return "viewer" === i || "editor" === i ? { mode: "workspace", role: i, workspaceId: e.accountId } : void 0
        },
        Sr: l,
        X1: function (e, r, i = []) {
          let t = ["library-sharing", e.accountId, e.accountUserId, e.resourceKind, e.libraryFileId]
          return null == r ? t : [...t, r, ...c(i)]
        },
        YB: u,
        b3: c,
        d7: p,
        nD: d,
        q4: function (e, r = "file") {
          return ["viewer", "commenter", "editor"].filter((i) => e.includes(a[r][i]))
        },
        qh: function (e) {
          let r = new Set(
              e.flatMap((e) =>
                [...e.decisions.map(({ recipient: e }) => e), ...(e.already_satisfied_recipients ?? [])].map((r) =>
                  p({ recipient: r, request: e }),
                ),
              ),
            ),
            i = new Map()
          for (let t of e)
            for (let e of u(t)) {
              if (r.has(p({ recipient: e, request: t }))) continue
              let a = _({ recipient: e, request: t }),
                n = i.get(a)
              null == n
                ? i.set(a, { recipient: e, request: t, requests: [t] })
                : n.requests.some((e) => e.request_id === t.request_id && e.created_at === t.created_at) ||
                  n.requests.push(t)
            }
          return [...i.values()].map(
            (e) => (
              e.requests.sort(
                (e, r) =>
                  Date.parse(r.created_at) - Date.parse(e.created_at) || e.request_id.localeCompare(r.request_id),
              ),
              { ...e, request: e.requests[0] }
            ),
          )
        },
        rP: o,
        t4: s,
      },
    )
  },
  Te1l(e, r, i) {
    var t = i("auml"),
      a = i("kjzf"),
      n = i("rvFo"),
      s = i("nqea")
    i.d(
      r,
      {},
      {
        O: function (e, r, i) {
          let l = { refetchOnMount: () => !!t.t.isOnline() || "always", retry: !1 }
          return {
            state: {
              ...l,
              queryKey: (0, s.X1)(e, "state"),
              queryFn: ({ signal: e }) => r.getSharingState(e),
              staleTime: (e) => ("error" === e.state.status ? 0 : n.D.THIRTY_SECONDS),
            },
            shares: {
              ...l,
              queryKey: (0, s.X1)(e, "shares"),
              queryFn: null == i ? a.hT : ({ signal: e }) => r.getShares(i.owner.principal, e),
              staleTime: (e) => ("error" === e.state.status ? 0 : n.D.THIRTY_SECONDS),
            },
            effectiveAccess: {
              ...l,
              queryKey: (0, s.X1)(e, "effective-access"),
              queryFn: null == i ? a.hT : ({ signal: e }) => r.getEffectiveAccess(i.owner.principal, e),
              staleTime: (e) => ("error" === e.state.status ? 0 : n.D.THIRTY_SECONDS),
            },
            collaborators: {
              ...l,
              queryKey: (0, s.X1)(e, "collaborators"),
              queryFn: ({ signal: e }) => r.getCollaborators({ signal: e }),
              staleTime: (e) => ("error" === e.state.status ? 0 : n.D.THIRTY_SECONDS),
            },
          }
        },
        X: function (e, r, i, t) {
          let a = [...(0, s.X1)(r, i), "pages"],
            l = e
              .getQueryCache()
              .findAll({ queryKey: a })
              .filter(
                (e) =>
                  e.queryKey.length === a.length + 1 &&
                  "success" === e.state.status &&
                  "idle" === e.state.fetchStatus &&
                  !e.isStaleByTime(n.D.THIRTY_SECONDS),
              )
              .sort((e, r) => r.state.dataUpdatedAt - e.state.dataUpdatedAt)[0],
            o = l?.queryKey.at(-1)
          return "string" == typeof o ? o : t
        },
      },
    )
  },
  aRS8(e, r, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("Qj3r"),
      s = i("on57"),
      l = i("AApV"),
      o = i("VsZQ"),
      c = i("Uokk"),
      d = i("bVeK"),
      u = i("AOG7"),
      p = i("glqn"),
      _ = i("ajGH"),
      m = i("LKbA"),
      f = i("rvFo"),
      h = i("GEsy"),
      y = i("AEhU")
    function g(e) {
      let r,
        i,
        s,
        l,
        o,
        c,
        d,
        u,
        p = (0, a.c)(35)
      p[0] !== e.query ? ((r = e.query.trim().toLowerCase()), (p[0] = e.query), (p[1] = r)) : (r = p[1])
      let _ = r,
        m = (0, h.o)(_, 150)
      p[2] !== e.currentEmail || p[3] !== e.existingEmails || p[4] !== _
        ? ((i = (0, y.on)({ query: _, selected: [], currentEmail: e.currentEmail, existingEmails: e.existingEmails })),
          (p[2] = e.currentEmail),
          (p[3] = e.existingEmails),
          (p[4] = _),
          (p[5] = i))
        : (i = p[5])
      let g = i.selected
      p[6] !== g || p[7] !== e.disabled || p[8] !== e.selected || p[9] !== _
        ? ((s =
            !e.disabled &&
            1 === g.length &&
            g[0]?.isValid === !0 &&
            g[0].label === _ &&
            !e.selected.some((e) => {
              let { id: r } = e
              return r === g[0]?.id
            })),
          (p[6] = g),
          (p[7] = e.disabled),
          (p[8] = e.selected),
          (p[9] = _),
          (p[10] = s))
        : (s = p[10])
      let b = s
      p[11] !== e.accountId || p[12] !== e.currentPrincipalId || p[13] !== _
        ? ((l = ["library-sharing-recipient", e.accountId, e.currentPrincipalId, _]),
          (p[11] = e.accountId),
          (p[12] = e.currentPrincipalId),
          (p[13] = _),
          (p[14] = l))
        : (l = p[14])
      let v = b && _ === m
      ;(p[15] !== e || p[16] !== _
        ? ((o = (r) => {
            let { signal: i } = r
            return e.resolveRecipient(_, AbortSignal.any([i, AbortSignal.timeout(7e3)]))
          }),
          (p[15] = e),
          (p[16] = _),
          (p[17] = o))
        : (o = p[17]),
        p[18] !== l || p[19] !== v || p[20] !== o
          ? ((c = { queryKey: l, enabled: v, staleTime: f.D.ONE_MINUTE, networkMode: "always", retry: !1, queryFn: o }),
            (p[18] = l),
            (p[19] = v),
            (p[20] = o),
            (p[21] = c))
          : (c = p[21]))
      let { data: x, isFetching: I, isError: w } = (0, n.I)(c)
      p[22] !== b || p[23] !== g || p[24] !== x?.eligible || p[25] !== m || p[26] !== w || p[27] !== I || p[28] !== _
        ? ((d = b && !I && !w && _ === m && x?.eligible ? g : []),
          (p[22] = b),
          (p[23] = g),
          (p[24] = x?.eligible),
          (p[25] = m),
          (p[26] = w),
          (p[27] = I),
          (p[28] = _),
          (p[29] = d))
        : (d = p[29])
      let A = b && (I || _ !== m)
      return (
        p[30] !== w || p[31] !== e || p[32] !== d || p[33] !== A
          ? ((u = (0, t.jsx)(S, { ...e, options: d, isLoading: A, searchFailed: w })),
            (p[30] = w),
            (p[31] = e),
            (p[32] = d),
            (p[33] = A),
            (p[34] = u))
          : (u = p[34]),
        u
      )
    }
    function b(e) {
      let r,
        i,
        n,
        s,
        l,
        o,
        c,
        d,
        p,
        _,
        m = (0, a.c)(37),
        { data: f, isFetching: h, isPending: y, isError: g } = (0, u.Nv)(e.disabled ? "" : e.query),
        b = `user:${e.currentPrincipalId}`
      m[0] !== e.existingPrincipalKeys || m[1] !== b
        ? ((r = new Set([...e.existingPrincipalKeys, b])), (m[0] = e.existingPrincipalKeys), (m[1] = b), (m[2] = r))
        : (r = m[2])
      let A = r,
        R = e.currentEmail ?? ""
      m[3] !== e.existingEmails || m[4] !== R
        ? ((i = new Set([...e.existingEmails, R].map(w))), (m[3] = e.existingEmails), (m[4] = R), (m[5] = i))
        : (i = m[5])
      let E = i
      m[6] !== e.selected ? ((n = new Set(e.selected.map(I))), (m[6] = e.selected), (m[7] = n)) : (n = m[7])
      let C = n
      m[8] !== e.selected ? ((s = new Set(e.selected.flatMap(x))), (m[8] = e.selected), (m[9] = s)) : (s = m[9])
      let q = s
      if (
        m[10] !== E ||
        m[11] !== A ||
        m[12] !== e.shares?.shares ||
        m[13] !== e.shares?.shares.filter ||
        m[14] !== q ||
        m[15] !== C ||
        m[16] !== f
      ) {
        let r,
          i = e.shares?.shares.filter(v)
        for (let e of ((l = (e, r) => {
          let t
          return (
            A.has(`group:${e}`) &&
              (t = i?.some(
                (r) =>
                  "principal" === r.recipient.recipient_type &&
                  "group" === r.recipient.principal_type &&
                  r.recipient.principal_id === e,
              )
                ? "pending"
                : "existing"),
            {
              id: `group:${e}`,
              label: r,
              accessStatus: t,
              recipient: { recipient_type: "principal", principal_type: "group", principal_id: e },
              isValid: !0,
            }
          )
        }),
        (o = []),
        m[19] !== f ? ((r = f ?? []), (m[19] = f), (m[20] = r)) : (r = m[20]),
        r)) {
          let r,
            t = `user:${e.account_user_id}`
          C.has(t) ||
            (null != e.email && q.has(e.email.trim().toLowerCase())) ||
            ((A.has(t) || (null != e.email && E.has(e.email.trim().toLowerCase()))) &&
              (r = i?.some((r) =>
                "principal" === r.recipient.recipient_type
                  ? (r.recipient.principal_type ?? "user") === "user" && r.recipient.principal_id === e.account_user_id
                  : r.recipient.email.trim().toLowerCase() === e.email?.trim().toLowerCase(),
              )
                ? "pending"
                : "existing"),
            o.push({
              id: t,
              colorKey: e.account_user_id,
              label: e.name || e.email || e.account_user_id,
              secondaryLabel: e.email ?? void 0,
              accessStatus: r,
              recipient: { recipient_type: "principal", principal_type: "user", principal_id: e.account_user_id },
              isValid: !0,
            }))
        }
        ;((m[10] = E),
          (m[11] = A),
          (m[12] = e.shares?.shares),
          (m[13] = e.shares?.shares.filter),
          (m[14] = q),
          (m[15] = C),
          (m[16] = f),
          (m[17] = l),
          (m[18] = o))
      } else ((l = m[17]), (o = m[18]))
      ;(m[21] !== l || m[22] !== e.allowGroups
        ? ((c = e.allowGroups ? (e) => l(e.id, e.name) : void 0), (m[21] = l), (m[22] = e.allowGroups), (m[23] = c))
        : (c = m[23]),
        m[24] !== l ? ((d = (e) => l(e.id, e.name)), (m[24] = l), (m[25] = d)) : (d = m[25]))
      let T = y || h
      return (
        m[26] !== e.query || m[27] !== q
          ? ((p = "" !== e.query.trim() && q.has(e.query.trim().toLowerCase())),
            (m[26] = e.query),
            (m[27] = q),
            (m[28] = p))
          : (p = m[28]),
        m[29] !== o || m[30] !== e || m[31] !== c || m[32] !== d || m[33] !== T || m[34] !== p || m[35] !== g
          ? ((_ = (0, t.jsx)(S, {
              ...e,
              getGroupRecipient: c,
              getTeamRecipient: d,
              options: o,
              isLoading: T,
              queryAlreadyAdded: p,
              searchFailed: g,
            })),
            (m[29] = o),
            (m[30] = e),
            (m[31] = c),
            (m[32] = d),
            (m[33] = T),
            (m[34] = p),
            (m[35] = g),
            (m[36] = _))
          : (_ = m[36]),
        _
      )
    }
    function v(e) {
      return "pending" === e.status
    }
    function x(e) {
      return null == e.secondaryLabel ? [] : [e.secondaryLabel.trim().toLowerCase()]
    }
    function I(e) {
      return e.id
    }
    function w(e) {
      return e.trim().toLowerCase()
    }
    function S(e) {
      let r,
        i,
        n,
        d,
        u,
        f,
        h,
        y,
        g,
        b,
        v,
        x,
        I,
        w,
        S,
        T,
        j,
        L,
        k = (0, a.c)(61)
      k[0] !== e
        ? (({
            getGroupRecipient: r,
            getTeamRecipient: i,
            options: n,
            queryAlreadyAdded: u,
            searchFailed: f,
            isLoading: h,
            ...d
          } = e),
          (k[0] = e),
          (k[1] = r),
          (k[2] = i),
          (k[3] = n),
          (k[4] = d),
          (k[5] = u),
          (k[6] = f),
          (k[7] = h))
        : ((r = k[1]), (i = k[2]), (n = k[3]), (d = k[4]), (u = k[5]), (f = k[6]), (h = k[7]))
      let M = void 0 !== u && u,
        N = void 0 !== f && f,
        F = void 0 !== h && h,
        K = (0, o.A)(),
        D = (0, l.useId)(),
        G = d.selected.some(q),
        P = d.disabled || (d.isWorkspace && !d.canSearchMembers),
        O = null
      if (G) {
        let e
        ;(k[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(c.A, {
              id: "librarySharing.invite.invalidEmails",
              defaultMessage: "Remove invalid email addresses before inviting",
            })),
            (k[8] = e))
          : (e = k[8]),
          (O = e))
      } else if (M) {
        let e
        ;(k[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(c.A, {
              id: "librarySharing.invite.alreadyAdded",
              defaultMessage: "This person already has access or is selected",
            })),
            (k[9] = e))
          : (e = k[9]),
          (O = e))
      }
      k[10] !== O || k[11] !== D || k[12] !== d.ariaDescribedBy
        ? ((y = [d.ariaDescribedBy, null == O ? void 0 : D].filter(C).join(" ") || void 0),
          (k[10] = O),
          (k[11] = D),
          (k[12] = d.ariaDescribedBy),
          (k[13] = y))
        : (y = k[13])
      let H = y,
        U = null
      if (d.selected.length > 0 && null != d.role && null != d.allowedRoles) {
        let e
        ;(k[14] !== P || k[15] !== d.allowedRoles || k[16] !== d.onRoleChange || k[17] !== d.role
          ? ((e =
              d.allowedRoles.length > 1
                ? (0, t.jsx)(p.e, {
                    indicatorVariant: "checkmark",
                    variant: "inline",
                    renderLabel: E,
                    disabled: P,
                    options: d.allowedRoles.map(R),
                    value: d.role,
                    onChange: d.onRoleChange,
                  })
                : (0, t.jsx)("span", {
                    className: (0, s.A)("text-tertiary", P && "opacity-50"),
                    children: (0, t.jsx)(m.u, { permission: d.role }),
                  })),
            (k[14] = P),
            (k[15] = d.allowedRoles),
            (k[16] = d.onRoleChange),
            (k[17] = d.role),
            (k[18] = e))
          : (e = k[18]),
          (U = e))
      }
      k[19] !== K
        ? ((g = K.formatMessage({ id: "librarySharing.invite.personalPlaceholder", defaultMessage: "Add emails" })),
          (k[19] = K),
          (k[20] = g))
        : (g = k[20])
      let Y = g
      k[21] !== K
        ? ((b = (e) =>
            K.formatMessage(
              { id: "librarySharing.invite.removeSelection", defaultMessage: "Remove {name} from the invitation" },
              { name: e.label },
            )),
          (k[21] = K),
          (k[22] = b))
        : (b = k[22])
      let B = b
      return (
        k[23] !== Y || k[24] !== d.isWorkspace
          ? ((v = d.isWorkspace ? void 0 : { people: Y, peopleAndTeams: Y }),
            (k[23] = Y),
            (k[24] = d.isWorkspace),
            (k[25] = v))
          : (v = k[25]),
        k[26] !== n ? ((x = n?.map(A)), (k[26] = n), (k[27] = x)) : (x = k[27]),
        k[28] !== K || k[29] !== d.isWorkspace
          ? ((I = d.isWorkspace
              ? K.formatMessage({
                  id: "librarySharing.invite.searching",
                  defaultMessage: "Searching workspace members",
                })
              : K.formatMessage({
                  id: "librarySharing.invite.searchingRecipients",
                  defaultMessage: "Searching for people",
                })),
            (k[28] = K),
            (k[29] = d.isWorkspace),
            (k[30] = I))
          : (I = k[30]),
        k[31] !== d.isWorkspace
          ? ((w = d.isWorkspace
              ? (0, t.jsx)(c.A, {
                  id: "librarySharing.invite.noWorkspaceMatches",
                  defaultMessage: "No matching people or teams",
                })
              : (0, t.jsx)(c.A, {
                  id: "librarySharing.invite.noEligibleRecipient",
                  defaultMessage: "No matching recipients",
                })),
            (k[31] = d.isWorkspace),
            (k[32] = w))
          : (w = k[32]),
        k[33] !== H ||
        k[34] !== P ||
        k[35] !== r ||
        k[36] !== B ||
        k[37] !== i ||
        k[38] !== F ||
        k[39] !== d.accountId ||
        k[40] !== d.onChange ||
        k[41] !== d.onQueryChange ||
        k[42] !== d.query ||
        k[43] !== d.selected ||
        k[44] !== U ||
        k[45] !== N ||
        k[46] !== w ||
        k[47] !== v ||
        k[48] !== x ||
        k[49] !== I
          ? ((S = (0, t.jsx)(_.B, {
              accountId: d.accountId,
              getTeamRecipient: i,
              getGroupRecipient: r,
              ariaDescribedBy: H,
              disabled: P,
              placeholder: v,
              selectedOptions: d.selected,
              getRemoveLabel: B,
              options: x,
              onChange: d.onChange,
              query: d.query,
              onQueryChange: d.onQueryChange,
              isLoading: F,
              searchFailed: N,
              loadingLabel: I,
              emptyMessage: w,
              trailingContent: U,
            })),
            (k[33] = H),
            (k[34] = P),
            (k[35] = r),
            (k[36] = B),
            (k[37] = i),
            (k[38] = F),
            (k[39] = d.accountId),
            (k[40] = d.onChange),
            (k[41] = d.onQueryChange),
            (k[42] = d.query),
            (k[43] = d.selected),
            (k[44] = U),
            (k[45] = N),
            (k[46] = w),
            (k[47] = v),
            (k[48] = x),
            (k[49] = I),
            (k[50] = S))
          : (S = k[50]),
        k[51] !== O || k[52] !== D
          ? ((T =
              null == O
                ? null
                : (0, t.jsx)("p", { id: D, className: "text-sm text-danger", role: "alert", children: O })),
            (k[51] = O),
            (k[52] = D),
            (k[53] = T))
          : (T = k[53]),
        k[54] !== d.canSearchMembers || k[55] !== d.isWorkspace
          ? ((j =
              d.isWorkspace && !d.canSearchMembers
                ? (0, t.jsx)("p", {
                    className: "text-sm text-codex-description",
                    children: (0, t.jsx)(c.A, {
                      id: "librarySharing.invite.searchRestricted",
                      defaultMessage: "Your workspace doesn't allow searching for members",
                    }),
                  })
                : null),
            (k[54] = d.canSearchMembers),
            (k[55] = d.isWorkspace),
            (k[56] = j))
          : (j = k[56]),
        k[57] !== S || k[58] !== T || k[59] !== j
          ? ((L = (0, t.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col gap-2", children: [S, T, j] })),
            (k[57] = S),
            (k[58] = T),
            (k[59] = j),
            (k[60] = L))
          : (L = k[60]),
        L
      )
    }
    function A(e) {
      return {
        ...e,
        Icon: "principal" === e.recipient.recipient_type && "group" === e.recipient.principal_type ? d.oJq : void 0,
      }
    }
    function R(e) {
      return { value: e }
    }
    function E(e) {
      return (0, t.jsx)(m.u, { permission: e })
    }
    function C(e) {
      return null != e
    }
    function q(e) {
      return !e.isValid
    }
    i.d(
      r,
      {},
      {
        h: function (e) {
          let r,
            i = (0, a.c)(5)
          if (e.isWorkspace && e.canSearchMembers) {
            let r,
              a = `${e.accountId}:${e.allowGroups}`
            return (
              i[0] !== e || i[1] !== a
                ? ((r = (0, t.jsx)(b, { ...e }, a)), (i[0] = e), (i[1] = a), (i[2] = r))
                : (r = i[2]),
              r
            )
          }
          return (
            i[3] !== e
              ? ((r = e.isWorkspace ? (0, t.jsx)(S, { ...e }) : (0, t.jsx)(g, { ...e })), (i[3] = e), (i[4] = r))
              : (r = i[4]),
            r
          )
        },
      },
    )
  },
  AEhU(e, r, i) {
    var t = i("ASxG"),
      a = i("nqea")
    let n = /[\s,;]+/,
      s = t.Rpp()
    i.d(
      r,
      {},
      {
        Go: function (e, r, i) {
          return e.some(({ recipient: e, secondaryLabel: t }) =>
            "email" === e.recipient_type
              ? r.has(e.email.trim().toLowerCase())
              : i.has(`${e.principal_type ?? "user"}:${e.principal_id}`) ||
                (null != t && r.has(t.trim().toLowerCase())),
          )
        },
        Hd: function (e, r, i) {
          return {
            existingPrincipalKeys: new Set([
              (0, a.nD)(e.owner.principal),
              (0, a.nD)(e.viewer.principal),
              ...(r?.shares.flatMap((e) =>
                "principal" === e.recipient.recipient_type
                  ? [`${e.recipient.principal_type ?? "user"}:${e.recipient.principal_id}`]
                  : [],
              ) ?? []),
              ...(i?.collaborators.map(({ principal: e }) => (0, a.nD)(e)) ?? []),
            ]),
            existingEmails: new Set(
              [
                e.owner.email,
                e.viewer.email,
                ...(r?.shares.map((e) =>
                  "email" === e.recipient.recipient_type ? e.recipient.email : e.recipient_email,
                ) ?? []),
                ...(i?.collaborators.map(({ email: e }) => e) ?? []),
              ].flatMap((e) => (null == e ? [] : [e.trim().toLowerCase()])),
            ),
          }
        },
        on: function ({ query: e, selected: r, currentEmail: i, existingEmails: t }) {
          let a = [...r],
            l = new Set([...t, i ?? ""].map((e) => e.trim().toLowerCase())),
            o = new Set(r.map((e) => e.id)),
            c = !1
          for (let r of e.split(n)) {
            let e = r.trim().toLowerCase()
            if ("" === e) continue
            let i = `email:${e}`
            if (l.has(e) || o.has(i)) {
              c = !0
              continue
            }
            ;(o.add(i),
              a.push({
                id: i,
                label: e,
                recipient: { recipient_type: "email", email: e },
                isValid: s.safeParse(e).success,
              }))
          }
          return { selected: a, rejectedExisting: c }
        },
      },
    )
  },
  jqgw(e, r, i) {
    var t = i("t2SL")
    i.d(
      r,
      {},
      {
        F: function () {
          return t.G_
        },
      },
    )
  },
  Yqxh(e, r, i) {
    i.d(
      r,
      {},
      {
        x: function (e, r) {
          return r ?? (e ? "editor" : "viewer")
        },
      },
    )
  },
  Vzcd(e, r, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("fkqc"),
      s = i("Uokk"),
      l = i("RNul")
    i.d(
      r,
      {},
      {
        r: function (e) {
          let r,
            i,
            o,
            c,
            d,
            u,
            p,
            _ = (0, a.c)(30),
            {
              copyLink: m,
              disabled: f,
              hasPendingAccessChange: h,
              hasPendingInvitees: y,
              isSaving: g,
              isBusy: b,
              isCancelDisabled: v,
              inviteLabel: x,
              saveLabel: I,
              variant: w,
              onCancel: S,
              onClose: A,
            } = e,
            R = void 0 === b ? g : b,
            E = void 0 === v ? R : v,
            C = void 0 === w ? "default" : w,
            q = h || y
          if (g) {
            let e
            ;(_[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(s.A, { id: "shareDialog.primaryAction.saving", defaultMessage: "Saving" })),
                (_[0] = e))
              : (e = _[0]),
              (r = e))
          } else if (y) {
            let e
            ;(_[1] !== x
              ? ((e = x ?? (0, t.jsx)(s.A, { id: "shareDialog.primaryAction.invite", defaultMessage: "Invite" })),
                (_[1] = x),
                (_[2] = e))
              : (e = _[2]),
              (r = e))
          } else if (q) {
            let e
            ;(_[3] !== I
              ? ((e = I ?? (0, t.jsx)(s.A, { id: "shareDialog.primaryAction.save", defaultMessage: "Save" })),
                (_[3] = I),
                (_[4] = e))
              : (e = _[4]),
              (r = e))
          } else {
            let e
            ;(_[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(s.A, { id: "shareDialog.done", defaultMessage: "Done" })), (_[5] = e))
              : (e = _[5]),
              (r = e))
          }
          ;(_[6] !== m
            ? ((i = (0, t.jsx)("div", { className: "me-auto", children: m })), (_[6] = m), (_[7] = i))
            : (i = _[7]),
            _[8] !== q || _[9] !== E || _[10] !== S || _[11] !== C
              ? ((o =
                  q &&
                  (0, t.jsx)(n.$, {
                    color: "secondary",
                    variant: "outline",
                    size: "xl",
                    gutterSize: "audienceReview" === C ? "sm" : void 0,
                    type: "button",
                    disabled: E,
                    onClick: S,
                    children: (0, t.jsx)(s.A, { id: "shareDialog.primaryAction.cancel", defaultMessage: "Cancel" }),
                  })),
                (_[8] = q),
                (_[9] = E),
                (_[10] = S),
                (_[11] = C),
                (_[12] = o))
              : (o = _[12]))
          let T = "audienceReview" === C ? "sm" : void 0,
            j = q ? "submit" : "button",
            L = g || R || (q && f),
            k = q ? void 0 : A
          return (
            _[13] !== g || _[14] !== r
              ? ((c = g ? (0, t.jsx)("span", { role: "status", children: r }) : r),
                (_[13] = g),
                (_[14] = r),
                (_[15] = c))
              : (c = _[15]),
            _[16] !== g
              ? ((d = g && (0, t.jsx)(l.y, { className: "icon-2xs" })), (_[16] = g), (_[17] = d))
              : (d = _[17]),
            _[18] !== g || _[19] !== c || _[20] !== d || _[21] !== T || _[22] !== j || _[23] !== L || _[24] !== k
              ? ((u = (0, t.jsxs)(n.$, {
                  color: "primary",
                  size: "xl",
                  gutterSize: T,
                  type: j,
                  disabled: L,
                  "aria-busy": g,
                  onClick: k,
                  children: [c, d],
                })),
                (_[18] = g),
                (_[19] = c),
                (_[20] = d),
                (_[21] = T),
                (_[22] = j),
                (_[23] = L),
                (_[24] = k),
                (_[25] = u))
              : (u = _[25]),
            _[26] !== u || _[27] !== i || _[28] !== o
              ? ((p = (0, t.jsxs)(t.Fragment, { children: [i, o, u] })),
                (_[26] = u),
                (_[27] = i),
                (_[28] = o),
                (_[29] = p))
              : (p = _[29]),
            p
          )
        },
      },
    )
  },
  bQW7(e, r, i) {
    var t = i("S4d4"),
      a = i("CMOE")
    function n(e, r) {
      if (!r || r.includes("@") || !e.email) return !1
      let i = e.email.toLowerCase(),
        [t, n] = i.split("@")
      if (!n || !r.split(" ").some((e) => n.includes(e))) return !1
      let s = e.name?.toLowerCase() === i ? null : e.name
      return (
        !e.profile_username?.toLowerCase().startsWith(r) &&
        (0, a.f)(e, r) > 0 &&
        0 === (0, a.f)({ name: s, email: t }, r)
      )
    }
    function s(
      e,
      r,
      {
        currentUserId: i,
        limit: t = 10,
        includeUnknownNames: l = !1,
        excludeDomainOnlyMatches: c = !1,
        requireIdentified: u = !1,
        directoryMatches: p,
        mentionCounts: _,
      } = {},
    ) {
      let m = e.trim().toLowerCase().replace(/\s+/gu, " "),
        f = o(_, e),
        h = new Map()
      for (let [e, i] of [...r, p].entries())
        for (let r of i ?? []) {
          let t = u ? d(r) : r,
            s = t ?? r
          if (c && n(s, m)) continue
          let l = null != t,
            o = l
              ? (function (e, r) {
                  if ("" === r) return 0
                  let i = e.name?.trim().toLowerCase().replace(/\s+/gu, " ") ?? "",
                    t = e.email?.trim().toLowerCase() ?? ""
                  return 4 === (0, a.f)(e, r)
                    ? 5
                    : i.startsWith(r)
                      ? 4
                      : i.split(" ").some((e) => e.startsWith(r))
                        ? 3
                        : t.startsWith(r)
                          ? 2
                          : Number(r.split(" ").every((e) => i.includes(e)) || t.includes(r))
                })(s, m) || Number(i === p)
              : 0,
            _ = h.get(s.id),
            f = _?.item.name
          ;(null == _ ||
            o > _.match ||
            (!_.identified && l) ||
            (o === _.match && (!f || f.split("__")[0] === s.id) && s.name && s.name.split("__")[0] !== s.id)) &&
            h.set(s.id, { item: s, locality: _?.locality ?? e, match: o, identified: l })
        }
      return [...h.values()]
        .filter(
          ({ item: e, match: r, identified: t }) =>
            t && ("" === m ? e.id !== i?.split("__")[0] : r > 0 || (l && null == e.name)),
        )
        .sort(
          (e, r) =>
            Number(5 === r.match) - Number(5 === e.match) ||
            f(r) - f(e) ||
            e.locality - r.locality ||
            r.match - e.match ||
            (e.item.name || e.item.email || e.item.id).localeCompare(r.item.name || r.item.email || r.item.id) ||
            e.item.id.localeCompare(r.item.id),
        )
        .slice(0, t)
        .map(({ item: e }) => e)
    }
    function l(
      e,
      r,
      i,
      {
        currentUserId: t,
        limit: s = 10,
        includeUnknownNames: d = !1,
        excludeDomainOnlyMatches: u = !1,
        directoryMatches: p,
        recentPeople: _,
        mentionCounts: m,
      } = {},
    ) {
      let f = e.trim().toLowerCase().replace(/\s+/gu, " "),
        h = (function (e) {
          let r = new Map()
          if (null == e) return r
          let i = (e, i) => {
            let t = e.split("__")[0]
            r.set(t, Math.max(r.get(t) ?? 0, i))
          }
          for (let r of e.rosterUserIds ?? []) i(r, 5)
          for (let r of e.participants ?? []) {
            let t = null == r.lastActivityAtMs ? null : e.asOfMs - r.lastActivityAtMs
            i(r.id, null != t && t >= 0 && t <= 2592e6 ? 20 : 10)
          }
          for (let r of e.liveUserIds ?? []) i(r, 35)
          for (let r of e.threadUserIds ?? []) i(r, 50)
          return r
        })(i),
        y = new Map(_?.map((e, r) => [e.id.split("__")[0], r])),
        g = o(m, e),
        b = new Map()
      for (let i of [...r, _, p])
        for (let r of (d ? i : c(i)) ?? []) {
          if (u && n(r, f)) continue
          let t = r.id.split("__")[0],
            s = (0, a.f)(r, e) || Number(i === p),
            l = b.get(t)
          ;(null == l ||
            s > l.match ||
            (s === l.match &&
              (!l.item.name || l.item.name.split("__")[0] === t) &&
              r.name &&
              r.name.split("__")[0] !== t)) &&
            b.set(t, { item: r, match: s })
        }
      let v = "" === e.trim(),
        x = (e, r) => r >= 2 && (y.has(e) || h.has(e))
      return [...b.entries()]
        .filter(([e, { item: r, match: i }]) => (v ? e !== t?.split("__")[0] : i > 0 || (d && null == r.name)))
        .sort(
          ([e, r], [i, t]) =>
            Number(4 === t.match) - Number(4 === r.match) ||
            g(t) - g(r) ||
            (y.size > 0 ? Number(x(i, t.match)) - Number(x(e, r.match)) : 0) ||
            t.match - r.match ||
            (h.get(i) ?? 0) - (h.get(e) ?? 0) ||
            (y.get(e) ?? y.size) - (y.get(i) ?? y.size) ||
            e.localeCompare(i),
        )
        .slice(0, s)
        .map(([, { item: e }]) => e)
    }
    function o(e, r) {
      let i = "" === r.trim()
      return ({ item: r, match: t }) => (i || t >= 2 ? (e?.get(r.account_user_id ?? r.id) ?? 0) : 0)
    }
    function c(e) {
      return e?.flatMap((e) => {
        let r = d(e)
        return null == r ? [] : [r]
      })
    }
    function d(e) {
      let r = e.account_user_id ?? e.id,
        i = (0, t.Z)(r, e.name, e.email)
      if (null == i || null != e.deactivated_time) return
      let a = (0, t.Z)(r, e.email) ?? null
      return i === e.name && a === e.email ? e : { ...e, name: i, email: a }
    }
    i.d(
      r,
      {},
      {
        Jk: c,
        KZ: s,
        oy: l,
        pW: function (e, r, i, t) {
          return null != i || t.recentPeople?.length ? l(e, r, i, t) : s(e, r, t)
        },
      },
    )
  },
  S4d4(e, r, i) {
    i.d(
      r,
      {},
      {
        Z: function (e, r, i) {
          let t = (e) => {
              let r = e.trim().replace(/^(?:user|group):/u, "")
              return r.includes("@") ? r : r.split("__")[0]
            },
            a = t(e)
          if (a && r?.trim() !== "<Redacted>")
            return [r?.trim(), i?.trim()].find((e) => {
              if (!e || "<Redacted>" === e) return !1
              let r = t(e)
              return (
                r !== a &&
                !/^(?:[0-9a-f]{32}|[0-9a-f]{40}|[0-9a-f]{64})$/iu.test(r) &&
                !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu.test(r) &&
                !/^(?:user|group)-(?:[a-z0-9]{24}|[0-9a-f]{32})$/iu.test(r)
              )
            })
        },
      },
    )
  },
  CMOE(e, r, i) {
    function t(e) {
      return e.trim().toLowerCase().replace(/\s+/gu, " ")
    }
    i.d(
      r,
      {},
      {
        f: function (e, r) {
          let i = t(r)
          if ("" === i) return 0
          let a = t(e.name ?? ""),
            n = t(e.email ?? ""),
            s = i.normalize("NFC"),
            l = n.normalize("NFC")
          if (
            s === a.normalize("NFC") ||
            s === l ||
            s === l.split("@")[0] ||
            s === t(e.profile_username ?? "").normalize("NFC")
          )
            return 4
          let o = i.split(" "),
            c = a.split(" ")
          return o.every((e) => c.includes(e))
            ? 3
            : o.every((e) => c.some((r) => r.startsWith(e)) || n.startsWith(e))
              ? 2
              : +!!o.every((e) => a.includes(e) || n.includes(e))
        },
      },
    )
  },
  PItM(e, r, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("Uokk"),
      s = i("YYxE")
    function l(e) {
      let r = (0, a.c)(10),
        { mode: i, restrictedLabel: s, workspaceName: l, workspaceLabel: o } = e
      switch (i) {
        case "workspace": {
          let e, i
          return (
            r[0] !== o || r[1] !== l
              ? ((e = o ?? l ?? (0, t.jsx)(n.A, { id: "librarySharing.workspace", defaultMessage: "Workspace" })),
                (r[0] = o),
                (r[1] = l),
                (r[2] = e))
              : (e = r[2]),
            r[3] !== e ? ((i = (0, t.jsx)(t.Fragment, { children: e })), (r[3] = e), (r[4] = i)) : (i = r[4]),
            i
          )
        }
        case "link": {
          let e
          return (
            r[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(n.A, {
                  id: "codex.space.shareDialog.accessLink",
                  defaultMessage: "Anyone with the link",
                })),
                (r[5] = e))
              : (e = r[5]),
            e
          )
        }
        case "restricted": {
          let e, i
          return (
            r[6] !== s
              ? ((e =
                  s ??
                  (0, t.jsx)(n.A, { id: "librarySharing.link.collaborators", defaultMessage: "Only those invited" })),
                (r[6] = s),
                (r[7] = e))
              : (e = r[7]),
            r[8] !== e ? ((i = (0, t.jsx)(t.Fragment, { children: e })), (r[8] = e), (r[9] = i)) : (i = r[9]),
            i
          )
        }
      }
    }
    i.d(
      r,
      {},
      {
        d: function (e) {
          let r,
            i,
            o,
            c = (0, a.c)(18),
            {
              disabled: d,
              footer: u,
              options: p,
              restrictedLabel: _,
              value: m,
              workspaceName: f,
              workspaceLabel: h,
              onChange: y,
              onOpen: g,
            } = e,
            b = void 0 !== d && d
          if (c[0] !== p || c[1] !== f) {
            let e
            ;(c[3] !== f
              ? ((e = (e) => {
                  let r
                  return (
                    "restricted" === e.mode
                      ? (r = (0, t.jsx)(n.A, {
                          id: "librarySharing.link.collaboratorsDescription",
                          defaultMessage: "People who already have access can use this link",
                        }))
                      : "workspace" === e.mode &&
                        (r =
                          null == f
                            ? (0, t.jsx)(n.A, {
                                id: "librarySharing.link.unnamedWorkspaceDescription",
                                defaultMessage: "Anyone in this workspace with the link",
                              })
                            : (0, t.jsx)(n.A, {
                                id: "librarySharing.link.workspaceDescription",
                                defaultMessage: "Anyone at {workspaceName} with the link",
                                values: { workspaceName: f },
                              })),
                    { ...e, description: r }
                  )
                }),
                (c[3] = f),
                (c[4] = e))
              : (e = c[4]),
              (r = p.map(e)),
              (c[0] = p),
              (c[1] = f),
              (c[2] = r))
          } else r = c[2]
          return (
            c[5] !== p || c[6] !== _ || c[7] !== h || c[8] !== f
              ? ((i = (e) => {
                  let r = p.find((r) => r.value === e)
                  return null == r
                    ? null
                    : (0, t.jsx)(l, { mode: r.mode, restrictedLabel: _, workspaceName: f, workspaceLabel: h })
                }),
                (c[5] = p),
                (c[6] = _),
                (c[7] = h),
                (c[8] = f),
                (c[9] = i))
              : (i = c[9]),
            c[10] !== b || c[11] !== u || c[12] !== y || c[13] !== g || c[14] !== r || c[15] !== i || c[16] !== m
              ? ((o = (0, t.jsx)(s.d, {
                  disabled: b,
                  footer: u,
                  iconVariant: "thumbnail",
                  options: r,
                  value: m,
                  renderLabel: i,
                  onChange: y,
                  onOpen: g,
                })),
                (c[10] = b),
                (c[11] = u),
                (c[12] = y),
                (c[13] = g),
                (c[14] = r),
                (c[15] = i),
                (c[16] = m),
                (c[17] = o))
              : (o = c[17]),
            o
          )
        },
      },
    )
  },
  JGmX(e, r, i) {
    var t = i("Vzcd")
    i.d(r, { r: () => t.r })
  },
  LiNd(e, r, i) {
    var t = i("S4d4"),
      a = i("CMOE")
    function n(e, r) {
      let i = e.suggestion,
        t = i?.same_work_independent_occasions30d ?? 0,
        a = 0
      t >= 3 ? (a = 60) : 2 === t ? (a = 45) : 1 === t && (a = 30)
      let n = i?.last_shared_at != null && null != r ? (Date.parse(r) - Date.parse(i.last_shared_at)) / 864e5 : 0 / 0,
        s = 0
      return (
        n >= 0 && n <= 7 ? (s = 20) : n > 7 && n <= 30 ? (s = 10) : n > 30 && n <= 90 && (s = 3),
        Math.max(a, Math.min(25, s + 5 * ((i?.share_days30d ?? 0) >= 3))) +
          (e.id.startsWith("group:") && (!0 === e.isActorTeamMember || i?.is_actor_team_member === !0) ? 5 : 0)
      )
    }
    i.d(
      r,
      {},
      {
        s: function (e, r, { selectedIds: i, suggestionsAsOf: s, limit: l = 10 }) {
          let o = e.trim(),
            c = new Map()
          for (let e of r)
            for (let r of e ?? []) {
              if (!r.id.startsWith("user:") && !r.id.startsWith("group:")) continue
              let e = (0, t.Z)(r.id, r.label, r.id.startsWith("user:") ? r.secondaryLabel : void 0),
                i = null != e,
                n = r.id.startsWith("user:") ? (0, t.Z)(r.id, r.secondaryLabel) : r.secondaryLabel,
                s = i && (e !== r.label || n !== r.secondaryLabel) ? { ...r, label: e, secondaryLabel: n } : r,
                l = i ? (0, a.f)({ name: e, email: r.id.startsWith("group:") ? void 0 : n }, o) : 0,
                d = c.get(r.id)
              null == d
                ? c.set(r.id, { item: s, match: l, identified: i })
                : c.set(r.id, {
                    item: {
                      ...(l > d.match || (!d.identified && i) ? s : d.item),
                      accessStatus: d.item.accessStatus ?? r.accessStatus,
                      isActorTeamMember: d.item.isActorTeamMember || r.isActorTeamMember,
                      suggestion:
                        null == d.item.suggestion
                          ? r.suggestion
                          : {
                              ...d.item.suggestion,
                              sources: [...new Set([...d.item.suggestion.sources, ...(r.suggestion?.sources ?? [])])],
                            },
                    },
                    match: Math.max(d.match, l),
                    identified: d.identified || i,
                  })
            }
          return [...c.values()]
            .filter(
              ({ item: e, match: r, identified: t }) =>
                t && !i.has(e.id) && ("" === o ? null == e.accessStatus : r > 0),
            )
            .sort((e, r) => r.match - e.match || n(r.item, s) - n(e.item, s) || e.item.id.localeCompare(r.item.id))
            .slice(0, l)
            .map(({ item: e }) => e)
        },
      },
    )
  },
  LKbA(e, r, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("Uokk")
    i.d(
      r,
      {},
      {
        u: function (e) {
          let r = (0, a.c)(5),
            { permission: i } = e
          switch (i) {
            case "viewer": {
              let e
              return (
                r[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, t.jsx)(n.A, { id: "shareDialog.role.viewer", defaultMessage: "Viewer" })), (r[0] = e))
                  : (e = r[0]),
                e
              )
            }
            case "commenter": {
              let e
              return (
                r[1] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, t.jsx)(n.A, { id: "shareDialog.role.commenter", defaultMessage: "Commenter" })),
                    (r[1] = e))
                  : (e = r[1]),
                e
              )
            }
            case "editor": {
              let e
              return (
                r[2] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, t.jsx)(n.A, { id: "shareDialog.role.editor", defaultMessage: "Editor" })), (r[2] = e))
                  : (e = r[2]),
                e
              )
            }
            case "owner": {
              let e
              return (
                r[3] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, t.jsx)(n.A, { id: "shareDialog.role.owner", defaultMessage: "Owner" })), (r[3] = e))
                  : (e = r[3]),
                e
              )
            }
            case void 0: {
              let e
              return (
                r[4] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, t.jsx)(n.A, { id: "shareDialog.role.unknown", defaultMessage: "Unknown access" })),
                    (r[4] = e))
                  : (e = r[4]),
                e
              )
            }
          }
        },
      },
    )
  },
  Rxyo(e, r, i) {
    var t = i("fo2r"),
      a = i("CWeU"),
      n = i("OWtl"),
      s = i("Qg7S"),
      l = i("OMIV")
    let o = d(!0),
      c = d(!1)
    function d(e) {
      return (0, t.SZ)(
        n.u,
        () => !1,
        ({ get: r, set: i }) => {
          let t = r(l.M9),
            n = r(l.RS),
            o = r(a.PO),
            c = () => {
              let r = t?.getContext().user
              i(
                !n &&
                  !o.authLoading &&
                  "chatgpt" === o.authMethod &&
                  !0 === o.hasChatGptToken &&
                  null != o.authenticatedAccountId &&
                  null != o.authenticatedUserId &&
                  r?.userID === o.authenticatedUserId &&
                  r.custom?.account_id === o.authenticatedAccountId &&
                  t?.loadingStatus === "Ready" &&
                  (0, s.z)(t) &&
                  !0 === t.getExperiment("2727645498", { disableExposureLog: e }).get("enabled", !1),
              )
            }
          return (
            c(),
            t?.on("values_updated", c),
            () => {
              t?.off("values_updated", c)
            }
          )
        },
      )
    }
    i.d(r, {}, { A: c, y: o })
  },
  oyQi(e, r, i) {
    var t = i("alUj"),
      a = i("niyd"),
      n = i("JyQW"),
      s = i("on57"),
      l = i("AApV"),
      o = i("bVeK")
    i.d(
      r,
      {},
      {
        n: function (e) {
          let r,
            i,
            c,
            d,
            u = (0, a.c)(16),
            { avatar: p, name: _, size: m } = e,
            [f, h] = (0, l.useState)(null),
            y = p?.url,
            g = "large" === m ? o.ixU : o.oJq,
            b = "icon-sm"
          ;("large" === m ? (b = "size-12") : "sidebar" === m && (b = "icon-leading"),
            u[0] !== b
              ? ((r = (0, s.A)("flex shrink-0 items-center justify-center", b)), (u[0] = b), (u[1] = r))
              : (r = u[1]))
          let v = null == _ ? void 0 : "img"
          ;(u[2] !== g || u[3] !== f || u[4] !== m || u[5] !== b || u[6] !== y
            ? ((i =
                null == y || y === f
                  ? (0, t.jsx)(g, { className: (0, s.A)("text-secondary", "sidebar" === m && "icon-leading") })
                  : (0, t.jsx)("img", {
                      className: (0, s.A)("object-contain", b),
                      alt: "",
                      draggable: !1,
                      onError: () => h(y),
                      src: y,
                    })),
              (u[2] = g),
              (u[3] = f),
              (u[4] = m),
              (u[5] = b),
              (u[6] = y),
              (u[7] = i))
            : (i = u[7]),
            u[8] !== _ || u[9] !== r || u[10] !== v || u[11] !== i
              ? ((c = (0, t.jsx)("span", { className: r, role: v, "aria-label": _, children: i })),
                (u[8] = _),
                (u[9] = r),
                (u[10] = v),
                (u[11] = i),
                (u[12] = c))
              : (c = u[12]))
          let x = c
          return (
            u[13] !== x || u[14] !== _
              ? ((d = null == _ ? x : (0, t.jsx)(n.m, { content: _, children: x })),
                (u[13] = x),
                (u[14] = _),
                (u[15] = d))
              : (d = u[15]),
            d
          )
        },
      },
    )
  },
  v7NL(e, r, i) {
    var t = i("niyd"),
      a = i("AApV"),
      n = i("jDEJ"),
      s = i("Fx3v"),
      l = i("bIvi")
    function o(e) {
      ;("function" == typeof e.preventDefault && e.preventDefault(),
        "function" == typeof e.stopPropagation && e.stopPropagation())
    }
    i.d(
      r,
      {},
      {
        C: function (e) {
          let r,
            i,
            c,
            d,
            u,
            p,
            _,
            m,
            f,
            h,
            y,
            g,
            b,
            v,
            x,
            I,
            w,
            S,
            A = (0, t.c)(72),
            {
              items: R,
              isActive: E,
              getItemKey: C,
              onSelect: q,
              onHighlight: T,
              onEscape: j,
              autoHighlightFirst: L,
              clearHighlightOnMouseLeave: k,
              captureWindowKeydown: M,
              keyboardEventTarget: N,
              keyboardVariant: F,
              selectOnSpace: K,
              preserveHighlightOnItemsChange: D,
              numberShortcutCount: G,
              selectOnTab: P,
              requireKeyboardNavigationForSelection: O,
              shouldHandleKeyDown: H,
              highlightResetKey: U,
            } = e,
            Y = void 0 === L || L,
            B = void 0 !== k && k,
            z = void 0 !== M && M,
            $ = void 0 === F ? "default" : F,
            Q = void 0 !== D && D,
            W = void 0 === G ? 0 : G,
            V = void 0 !== P && P,
            X = void 0 !== O && O
          A[0] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, n.Z)()), (A[0] = r)) : (r = A[0])
          let J = r,
            Z = (0, a.useRef)(null),
            ee = (0, a.useRef)(null),
            er = (0, a.useRef)(!1),
            ei = (0, a.useRef)(!1),
            et = (0, a.useRef)(null),
            ea = null == R ? 0 : R.length,
            [en, es] = (0, a.useState)(Y && ea > 0 ? 0 : -1),
            el = E && en >= 0 && en < ea ? (R?.[en] ?? null) : null
          A[1] !== C || A[2] !== el
            ? ((i = null == el ? null : (C?.(el) ?? el)), (A[1] = C), (A[2] = el), (A[3] = i))
            : (i = A[3])
          let eo = i
          A[4] !== el || A[5] !== T
            ? ((c = (e) => {
                T?.(el, e)
              }),
              (A[4] = el),
              (A[5] = T),
              (A[6] = c))
            : (c = A[6])
          let ec = (0, a.useEffectEvent)(c)
          ;(A[7] !== Y ||
          A[8] !== C ||
          A[9] !== U ||
          A[10] !== en ||
          A[11] !== E ||
          A[12] !== R ||
          A[13] !== ea ||
          A[14] !== Q
            ? ((d = () => {
                let e = et.current?.items,
                  r = null != et.current && et.current.highlightResetKey !== U
                ;(!E || r) && (ei.current = !1)
                let i = !0 === Q || ("user" === Q && ei.current),
                  t =
                    null == U || "user" === Q
                      ? null != e && (r || null == R || e.length !== ea || e.some((e, r) => e !== R[r]))
                      : null != et.current && et.current.highlightResetKey !== U
                if (((et.current = { items: R, highlightResetKey: U }), !E || 0 === ea)) {
                  ;((er.current = !1), -1 !== en && es(-1))
                  return
                }
                if (en >= 0 && en < ea && ((i && null == C) || !t)) return
                let a = e?.[en],
                  n = i && null != C && null != a ? (R?.findIndex((e) => C(e) === C(a)) ?? -1) : -1,
                  s = Y ? 0 : -1
                ;(n >= 0 ? (s = n) : t && (er.current = !1), en !== s && es(s))
              }),
              (u = [Y, C, U, en, E, R, ea, Q]),
              (A[7] = Y),
              (A[8] = C),
              (A[9] = U),
              (A[10] = en),
              (A[11] = E),
              (A[12] = R),
              (A[13] = ea),
              (A[14] = Q),
              (A[15] = d),
              (A[16] = u))
            : ((d = A[15]), (u = A[16])),
            (0, a.useLayoutEffect)(d, u),
            A[17] !== en || A[18] !== eo || A[19] !== ec
              ? ((p = () => {
                  ec(null == eo ? -1 : en)
                }),
                (A[17] = en),
                (A[18] = eo),
                (A[19] = ec),
                (A[20] = p))
              : (p = A[20]),
            A[21] !== en || A[22] !== eo ? ((_ = [en, eo]), (A[21] = en), (A[22] = eo), (A[23] = _)) : (_ = A[23]),
            (0, a.useEffect)(p, _),
            A[24] !== en || A[25] !== E || A[26] !== ea
              ? ((m = () => {
                  let e = ee.current === en
                  if (((ee.current = null), !E || e || en < 0 || en >= ea)) return
                  let r = Z.current
                  if (!r) return
                  let i = r.querySelectorAll('[data-list-navigation-item="true"]').item(en)
                  i?.scrollIntoView({ block: "nearest" })
                }),
                (f = [en, E, ea]),
                (A[24] = en),
                (A[25] = E),
                (A[26] = ea),
                (A[27] = m),
                (A[28] = f))
              : ((m = A[27]), (f = A[28])),
            (0, a.useEffect)(m, f),
            A[29] !== R || A[30] !== ea || A[31] !== q
              ? ((h = (e) => {
                  let r = null != R && e >= 0 && e < ea ? R[e] : void 0
                  r && ((er.current = !1), es(e), q(r, e))
                }),
                (A[29] = R),
                (A[30] = ea),
                (A[31] = q),
                (A[32] = h))
              : (h = A[32]))
          let ed = (0, l.K)(h)
          A[33] !== en || A[34] !== E || A[35] !== ea
            ? ((y = (e) => {
                ;((er.current = !1),
                  E && e >= 0 && e < ea && (ei.current = !0),
                  E && e >= 0 && e < ea && e !== en && ((ee.current = e), es(e)))
              }),
              (A[33] = en),
              (A[34] = E),
              (A[35] = ea),
              (A[36] = y))
            : (y = A[36])
          let eu = (0, l.K)(y)
          A[37] !== ea
            ? ((g = (e) => {
                ;((er.current = !0),
                  (ei.current = !0),
                  (ee.current = null),
                  es((r) => {
                    if (0 === ea) return -1
                    if (r < 0) return e >= 0 ? 0 : ea - 1
                    if (ea <= 0) return -1
                    let i = (r + e) % ea
                    return i < 0 ? i + ea : i
                  }))
              }),
              (A[37] = ea),
              (A[38] = g))
            : (g = A[38])
          let ep = g
          A[39] !== Y ||
          A[40] !== en ||
          A[41] !== el ||
          A[42] !== E ||
          A[43] !== ea ||
          A[44] !== $ ||
          A[45] !== ep ||
          A[46] !== W ||
          A[47] !== j ||
          A[48] !== X ||
          A[49] !== ed ||
          A[50] !== K ||
          A[51] !== V ||
          A[52] !== H
            ? ((b = (e) => {
                if (!E) return !1
                let r = "nativeEvent" in e ? e.nativeEvent : e
                if (H?.(r) === !1 || r.isComposing || 229 === r.keyCode) return !1
                let { key: i } = e
                if (0 === ea) return "Escape" === i && !!j && (j(), o(e), !0)
                if ("ArrowDown" === i || (J && e.ctrlKey && "n" === i)) return (ep(1), o(e), !0)
                if ("ArrowUp" === i || (J && e.ctrlKey && "p" === i)) return (ep(-1), o(e), !0)
                if (W > 0 && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-3]$/.test(i) && Number(i) <= Math.min(W, ea))
                  return (ed(Number(i) - 1), o(e), !0)
                if (
                  !(0, s.r)(e) &&
                  ("Enter" === i ||
                    ((V || "chatgpt" === $) && "Tab" === i) ||
                    ("chatgpt" === $ && " " === i && null != el && K?.(el)))
                ) {
                  if (X && !er.current) return !1
                  let r = en >= 0 ? en : Y ? 0 : -1
                  return r >= 0 && r < ea && (ed(r), o(e), !0)
                }
                return "Escape" === i
                  ? !!j && (j(), o(e), !0)
                  : (!X ||
                      (1 !== i.length && "Backspace" !== i && "Delete" !== i) ||
                      e.metaKey ||
                      e.ctrlKey ||
                      e.altKey ||
                      ((er.current = !1), es(-1)),
                    !1)
              }),
              (A[39] = Y),
              (A[40] = en),
              (A[41] = el),
              (A[42] = E),
              (A[43] = ea),
              (A[44] = $),
              (A[45] = ep),
              (A[46] = W),
              (A[47] = j),
              (A[48] = X),
              (A[49] = ed),
              (A[50] = K),
              (A[51] = V),
              (A[52] = H),
              (A[53] = b))
            : (b = A[53])
          let e_ = b
          ;(A[54] !== z || A[55] !== e_ || A[56] !== E || A[57] !== N || A[58] !== X
            ? ((v = () => {
                if (!z || !E) return
                let e = (e) => {
                    e_(e)
                  },
                  r = () => {
                    ;((er.current = !1), es(-1))
                  },
                  i = N ?? window
                return (
                  i.addEventListener("keydown", e, !0),
                  X &&
                    (i.addEventListener("beforeinput", r, !0),
                    i.addEventListener("compositionstart", r, !0),
                    i.addEventListener("paste", r, !0)),
                  () => {
                    ;(i.removeEventListener("keydown", e, !0),
                      i.removeEventListener("beforeinput", r, !0),
                      i.removeEventListener("compositionstart", r, !0),
                      i.removeEventListener("paste", r, !0))
                  }
                )
              }),
              (x = [z, e_, E, N, X]),
              (A[54] = z),
              (A[55] = e_),
              (A[56] = E),
              (A[57] = N),
              (A[58] = X),
              (A[59] = v),
              (A[60] = x))
            : ((v = A[59]), (x = A[60])),
            (0, a.useEffect)(v, x),
            A[61] !== e_
              ? ((I = (e) => {
                  let r = void 0 === e ? {} : e
                  return {
                    onKeyDown: (e) => {
                      e_(e) || r.onKeyDown?.(e)
                    },
                  }
                }),
                (A[61] = e_),
                (A[62] = I))
              : (I = A[62]))
          let em = I
          A[63] !== B || A[64] !== eu || A[65] !== ed
            ? ((w = (e, r) => {
                let i = void 0 === r ? {} : r
                return {
                  onClick: (r) => {
                    ;(ed(e), i.onClick?.(r))
                  },
                  onMouseMove: (r) => {
                    ;(eu(e), i.onMouseMove?.(r))
                  },
                  onMouseLeave: () => {
                    B && ((er.current = !1), es(-1))
                  },
                  "data-list-navigation-item": "true",
                }
              }),
              (A[63] = B),
              (A[64] = eu),
              (A[65] = ed),
              (A[66] = w))
            : (w = A[66])
          let ef = w
          return (
            A[67] !== em || A[68] !== ef || A[69] !== e_ || A[70] !== en
              ? ((S = {
                  highlightedIndex: en,
                  setHighlightedIndex: es,
                  listRef: Z,
                  handleKeyDown: e_,
                  getInputProps: em,
                  getItemProps: ef,
                }),
                (A[67] = em),
                (A[68] = ef),
                (A[69] = e_),
                (A[70] = en),
                (A[71] = S))
              : (S = A[71]),
            S
          )
        },
      },
    )
  },
  GEsy(e, r, i) {
    var t = i("niyd"),
      a = i("AApV")
    i.d(
      r,
      {},
      {
        o: function (e, r) {
          let i,
            n,
            s = (0, t.c)(4),
            [l, o] = (0, a.useState)(e)
          return (
            s[0] !== r || s[1] !== e
              ? ((i = () => {
                  let i = window.setTimeout(() => o(e), r)
                  return () => window.clearTimeout(i)
                }),
                (n = [e, r]),
                (s[0] = r),
                (s[1] = e),
                (s[2] = i),
                (s[3] = n))
              : ((i = s[2]), (n = s[3])),
            (0, a.useEffect)(i, n),
            l
          )
        },
      },
    )
  },
}
//# sourceMappingURL=498922.8c4bbc7278.js.map
