export const __rspack_esm_ids = [6085]
export const __webpack_modules__ = {
  Agd6: function (e, t, r) {
    let a = new Set(["text/markdown", "text/x-markdown", "application/markdown", "application/x-markdown"])
    function i(e) {
      return e.split(".").pop()?.toLowerCase()
    }
    r.d(
      t,
      {},
      {
        L: function ({ fileSizeBytes: e, fileName: t, isLibraryFile: r, mimeType: n }) {
          return (
            (function ({ fileName: e, mimeType: t }) {
              let r = i(e)
              if ("md" === r || "markdown" === r) return !0
              let n = t?.toLowerCase()
              return null != n && a.has(n)
            })({ fileName: t, mimeType: n }) ||
            (r && null != e && e <= 2e5 && "txt" === i(t))
          )
        },
      },
    )
  },
  uR23: function (e, t, r) {
    var a = r("fo2r"),
      i = r("SPnB"),
      n = r("Kwur"),
      l = r("YITL"),
      s = r("OWtl")
    let o = (0, a.un)(s.u, ({ get: e }) => e(i.chatGptAuthenticatedUserId$) ?? e(i.o8)),
      d = (0, a.vU)(s.u, (e, { get: t, scope: r }) => ({
        enabled:
          e.accountId === t(i.chatGptAuthenticatedAccountId$) &&
          e.userId === t(e.allowRequestUserFallback ? o : i.chatGptAuthenticatedUserId$),
        queryKey: ["conversation-files", e.accountId, e.userId, e.serverConversationId],
        queryFn: async ({ signal: t }) => {
          let a = r.get(i.o8),
            s = await (async function (e, t, r) {
              let a,
                i = new Map(),
                l = new Set()
              do {
                r.throwIfAborted()
                let s = await n.Request.safeGet("/conversations/{conversation_id}/files", {
                  parameters: { path: { conversation_id: e }, query: { limit: 200, cursor: a } },
                  additionalHeaders: { "ChatGPT-Account-ID": t },
                  expectedErrorStatuses: [401, 403, 404],
                  signal: r,
                })
                for (let e of (r.throwIfAborted(), s.items)) i.has(e.file_id) || i.set(e.file_id, e)
                if (null == (a = s.cursor ?? void 0) || l.has(a)) break
                l.add(a)
              } while (null != a)
              return [...i.values()]
            })(e.serverConversationId, e.accountId, t)
          if ((t.throwIfAborted(), null != a && s.length > 0)) {
            let t = r.get(l.M9)
            if (0 === t.length) return s
            let i = (0, l.o7)(
              t,
              { accountId: e.accountId, userId: a },
              e.serverConversationId,
              new Set(s.map((e) => e.id)),
            )
            i !== t && r.set(l.M9, i)
          }
          return s
        },
        staleTime: 3e4,
        retry: !1,
      }))
    r.d(
      t,
      {},
      {
        BI: async function (e, t) {
          let r = ["conversation-files", t, e.get(o)]
          ;(await e.queryClient.cancelQueries({
            queryKey: r,
            fetchStatus: "fetching",
            predicate: (e) => void 0 === e.state.data,
          }),
            await e.queryClient.invalidateQueries({ queryKey: r }))
        },
        Ni: o,
        fD: d,
      },
    )
  },
  mifD: function (e, t, r) {
    r.d(
      t,
      {},
      {
        Q: function (e, t) {
          let r = t && new Set(t.flatMap((e) => [`file-service://${e}`, `sediment://${e}`]))
          return e.resetQueries({
            queryKey: ["file", "image-src"],
            predicate: ({ queryKey: e }) =>
              "chatgpt-conversation" === e[3] &&
              "library-state" === e[5] &&
              (null == r || ("string" == typeof e[2] && r.has(e[2]))),
          })
        },
      },
    )
  },
  YITL: function (e, t, r) {
    r.d(t, { M9: () => c, o7: () => f, DI: () => _, uW: () => y })
    var a = r("fo2r"),
      i = r("ASxG"),
      n = r("SPnB"),
      l = r("gBBO"),
      s = r("OWtl"),
      o = r("Nwp9"),
      d = r("WuYL")
    let u = i.Ikc({
        id: i.YjP().min(1),
        accountId: i.YjP().min(1),
        userId: i.YjP().min(1),
        kind: i.k5n(["preparation", "snapshot"]),
        sourceImageId: i.YjP().min(1),
        sourceFileId: i.YjP().min(1),
        galleryId: i.YjP(),
        status: i.k5n([
          "starting",
          "preparing",
          "loading",
          "ready",
          "saving",
          "saved",
          "failed",
          "unavailable",
          "uncertain",
        ]),
        extractionId: i.YjP().optional(),
        documentId: i.YjP().optional(),
        version: i.aig().int().positive().optional(),
        imageFileId: i.YjP().optional(),
        listedInConversationIds: i.YOg(i.YjP()).optional(),
        parentOperationId: i.YjP().optional(),
        saveStage: i.k5n(["render", "upload", "submit"]).optional(),
        failure: i.k5n(["start", "extraction", "assets", "render", "upload", "rejected"]).optional(),
        rejectionStatus: i.aig().int().optional(),
        reconnecting: i.zMY().optional(),
        updatedAt: i.aig(),
      }),
      c = (0, o.m3)("image-text-editing-operations", [], {
        coerceStoredValue: (e) => i.YOg(u).safeParse(e).data ?? [],
      }),
      _ = (0, a.un)(s.u, ({ get: e }) => null != e(n.chatGptAuthenticatedAccountId$) && null != e(n.o8) && e(d.z)),
      y = (0, a.un)(s.u, ({ get: e }) => {
        if (!e(_)) return []
        let t = e(n.chatGptAuthenticatedAccountId$),
          r = e(n.o8)
        return e(c).filter((e) => (0, l.s)(e, { accountId: t, userId: r }))
      })
    function f(e, t, r, a) {
      let i = (e) =>
        (0, l.s)(e, t) && null != e.documentId && !e.listedInConversationIds?.includes(r) && a.has(e.documentId)
      return e.some(i)
        ? e.map((e) => (i(e) ? { ...e, listedInConversationIds: [...(e.listedInConversationIds ?? []), r] } : e))
        : e
    }
  },
  e7El: function (e, t, r) {
    r.d(t, { um: () => j, SA: () => k, bs: () => K, Q7: () => q })
    var a = r("kjzf"),
      i = r("CpsU"),
      n = r.n(i),
      l = r("pkoC"),
      s = r.n(l),
      o = r("fo2r"),
      d = r("Bl5Q"),
      u = r("meUz"),
      c = r("H5Qk"),
      _ = r("SQbA"),
      y = r("SPnB"),
      f = r("AOHi"),
      I = r("uR23"),
      p = r("mifD"),
      g = r("lVIb"),
      E = r("SGsN"),
      A = r("svjy"),
      T = r("J0RG"),
      m = r("NRR1"),
      h = r("HXE4"),
      v = r("PcMx"),
      R = r("MvVt"),
      b = r("id8s"),
      C = r("eShZ"),
      L = r("cGrE"),
      P = r("TCFx"),
      F = r("jU86"),
      S = r("VJXV"),
      N = r("QoH2"),
      G = r("jrp4"),
      O = r("RZZB"),
      w = r("uNsz"),
      Y = r("TtRA"),
      D = r("EA6X"),
      B = r("XlOJ"),
      H = r("MVHH"),
      x = r("yGJW"),
      U = r("KhCM"),
      M = r("cU41")
    let k = (0, o.bD)(F.oD, (e) => !1)
    async function q(e, t, a, i = !1, n = {}) {
      let l,
        s,
        { node: o } = t
      if (!W(t, a) || e.get(k, o.id)) return !1
      e.set(k, o.id, !0)
      let d = e.get(F.c7),
        c = e.get(y.chatGptAuthenticatedAccountId$),
        I = e.get(y.chatGptAuthenticatedUserId$),
        h = "delete" === a.type && (0, w.e_)(t),
        G = "restore" === a.type || ("delete" === a.type && !0 === a.permanently),
        O = G && V(t),
        K = O ? e.get(F.Cp).find((e) => e.node.id === o.id) : void 0
      "rename" === a.type && (0, w.A0)(t) && e.set(F.WC, o.id, { previousName: o.name, name: a.name })
      try {
        switch (a.type) {
          case "rename": {
            let r = (0, w.K$)(t) ? (0, w.h5)(t) : null
            if (null != r) {
              try {
                await (0, _.YI)(d, e.queryClient, r, a.name)
              } finally {
                await Promise.all([(0, _.y_)(e.queryClient, [r]), $(e, a, [t])])
              }
              return !0
            }
            if ("directory" === o.kind) {
              let e = await d.safePatch("/files/library/directories/{directory_id}", {
                parameters: { path: { directory_id: o.id } },
                requestBody: { name: a.name },
                expectedErrorStatuses: [409],
              })
              s = { ...o, ...e }
            } else {
              let t = await d.safePatch("/files/library/files/{library_file_id}", {
                parameters: { path: { library_file_id: o.id } },
                requestBody: { file_name: a.name },
              })
              ;((s = (0, P.Jw)(t).node),
                e.get(y.chatGptAuthenticatedAccountId$) === c &&
                  e.get(y.chatGptAuthenticatedUserId$) === I &&
                  e.queryClient.setQueryData(["library-api", c, I, "file", o.id], t))
            }
            let i = s
            ;(e.set(F.WC, o.id, (e) => (null == e ? null : { ...e, name: i.name })),
              await e.queryClient.cancelQueries({
                queryKey: ["library-api", e.value.accountId, e.value.userId, "browse"],
              }),
              await (0, R.G7)(e, (e) =>
                e.node.id === o.id && e.node.name === o.name ? { ...e, node: { ...e.node, ...i } } : e,
              ),
              Q(e, o, i),
              e.set(N.Hb, (t) =>
                t?.entry?.node.id === o.id &&
                e.get(y.chatGptAuthenticatedAccountId$) === c &&
                e.get(y.chatGptAuthenticatedUserId$) === I
                  ? { ...t, entry: { ...t.entry, node: i } }
                  : t,
              ))
            break
          }
          case "delete":
            if ((0, w.K$)(t)) {
              let r = (0, w.h5)(t)
              if (null == r) return !1
              if (
                (a.signal?.throwIfAborted(),
                !(
                  await d.safeDelete("/websites/{project_id}", {
                    parameters: { path: { project_id: r } },
                    signal: a.signal,
                  })
                ).success)
              )
                throw Error("Site was not deleted")
              ;(await (0, _.is)(e.queryClient, r, { accountId: c, userId: I }), await (0, M.s5)(e, [o.id]))
              break
            }
            if ((null != t.space || "page" === o.library_artifact_type) && a.permanently) {
              await (0, b.x)(e, o.id, "deleteForever", null != t.space ? "space" : "page", o.trashed_at)
              break
            }
            if ((0, w.e_)(t)) {
              ;(e.set(F.Ky, o.id, !0),
                i || (l = (0, S.iR)(e, { isFavorited: !1 })),
                await (async function (e, t, a = e.get(F.iB)) {
                  let { node: i } = t,
                    n = i.saved_entity?.saved_target,
                    l = e.get(F.c7)
                  if (null == n) {
                    let { items: e } = await l.safePost("/files/library/favorites/status", {
                        requestBody: { target_refs: [{ type: "library_file", library_file_id: i.id }] },
                      }),
                      t = e.find((e) => e.target_ref.library_file_id === i.id)
                    if (t?.availability !== "available") throw Error("Library favorite status is unavailable")
                    if (null == t.favorite) return
                  }
                  let s = "grid" === a ? "library_grid" : "library_list",
                    o = n?.sidebar_params.category,
                    d = "assistant_response"
                  null != n &&
                    ((d =
                      "image" === o
                        ? "image"
                        : "product" === o || "product_rationale_and_reviews" === o
                          ? "product"
                          : ["local_business", "restaurant", "hotel", "point_of_interest"].includes(o ?? "")
                            ? "local_business"
                            : "generic_entity"),
                    (0, x.yy)(e, D.HR, {
                      actionType: "CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED",
                      surfaceLocation: D.Rc.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_LIBRARY,
                      entityAffordance: D.YY.CHATGPT_ENTITY_AFFORDANCE_UNSAVE_BUTTON,
                      entityId: n.identity?.key,
                      entityCategory: d,
                      contentReferenceType: "entity",
                    }),
                    (0, x.yy)(e, H.aF, {
                      eventType: "CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_CLICKED",
                      entityKind: d,
                      surface: s,
                      action: "unsave",
                    }))
                  let u = {
                    entityKind: (0, U.Z)(i) ?? d,
                    surface: s,
                    viewMode: a,
                    source: "library",
                    action: "unsave",
                    operationId: crypto.randomUUID(),
                  }
                  ;(0, x.yy)(e, B.u, {
                    ...u,
                    eventType: "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_CLICKED",
                  })
                  let c = !1
                  try {
                    if (null != n) {
                      let { savedEntitiesApi$: t, savedEntityStatus$: a } = await r.e(47749).then(() => r("z6e9"))
                      ;(await e
                        .get(t)
                        .safePost("/chat/frontend/v1/saved-entities/remove", { requestBody: { saved_target: n } }),
                        await e.query.cancel(a, n),
                        e.query.setData(a, n, { saved_targets: [], saved_entities: [] }))
                    } else if (
                      !(
                        await l.safeDelete("/files/library/files/{library_file_id}", {
                          parameters: { path: { library_file_id: i.id }, query: { soft_delete: !1 } },
                        })
                      ).success
                    )
                      throw Error("Library snapshot removal was not completed")
                    c = !0
                  } finally {
                    ;((0, x.yy)(e, B.u, {
                      ...u,
                      eventType: c
                        ? "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_SUCCESS"
                        : "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_ERROR",
                      result: c ? "success" : "error",
                    }),
                      null != n &&
                        (0, x.yy)(e, H.aF, {
                          eventType: c
                            ? "CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_SUCCESS"
                            : "CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_ERROR",
                          entityKind: d,
                          surface: s,
                          action: "unsave",
                          result: c ? "success" : "error",
                        }))
                  }
                })(e, t, a.viewMode),
                await (0, M.s5)(e, [o.id]))
              break
            }
            if (
              !(
                "directory" === o.kind
                  ? await d.safeDelete("/files/library/directories/{directory_id}", {
                      parameters: { path: { directory_id: o.id } },
                    })
                  : await d.safeDelete("/files/library/files/{library_file_id}", {
                      parameters: {
                        path: { library_file_id: o.id },
                        query: {
                          file_id: o.file_id,
                          parent_directory_id: o.parent_directory_id,
                          file_name: o.name,
                          soft_delete: !a.permanently,
                        },
                      },
                    })
              ).success
            )
              throw Error("Library deletion was not completed")
            ;(a.permanently
              ? e.set(F.Cp, (e) => (e.some((e) => e.node.id === o.id) ? e.filter((e) => e.node.id !== o.id) : e))
              : (0, F.$z)(e, [t]),
              await Promise.all([(0, M.s5)(e, [o.id]), "file" === o.kind && (0, g.Ok)(e, e.value, new Set([o.id]))]),
              (0, p.Q)(e.queryClient, "file" === o.kind && null != o.file_id ? [o.file_id] : void 0))
            break
          case "restore":
            if (null != t.space || "page" === o.library_artifact_type) {
              await (0, b.x)(
                e,
                o.id,
                "restore",
                null != t.space ? "space" : "page",
                o.trashed_at,
                n.onPageRestoreAccepted,
              )
              break
            }
            ;(await d.safePost("/files/library/files/{library_file_id}/restore", {
              parameters: { path: { library_file_id: o.id } },
            }),
              e.set(F.Cp, (e) => (e.some((e) => e.node.id === o.id) ? e.filter((e) => e.node.id !== o.id) : e)),
              await (0, M.s5)(e, [o.id]),
              (0, p.Q)(e.queryClient, null != o.file_id ? [o.file_id] : void 0))
            break
          case "move":
            if ("directory" === o.kind)
              await d.safePatch("/files/library/directories/{directory_id}", {
                parameters: { path: { directory_id: o.id } },
                requestBody: { parent_directory_id: a.directoryId },
              })
            else if (
              !(
                await d.safePatch("/files/library/files/{library_file_id}/move", {
                  parameters: { path: { library_file_id: o.id } },
                  requestBody: { directory_id: a.directoryId },
                })
              ).success
            )
              throw Error("Library move was not completed")
            await (0, M.gi)(
              e.queryClient,
              {
                queryKey: ["library-api", e.value.accountId, e.value.userId, "browse"],
                predicate: ({ queryKey: e }) => "home" === e[5],
              },
              new Set([(0, P.e4)(t)]),
            )
            break
          case "download":
            ;(i || (0, L.kw)(e, o, "CHATGPT_IMAGE_DOWNLOAD_ENTRY_POINT_SPACE"),
              await (0, T.cw)({
                file_id: o.id.startsWith("external-") || (0, w.GS)(t) || (0, w.q9)(t) ? o.id : (o.file_id ?? o.id),
                file_name: o.name,
                mime_type: o.mime_type,
              }))
        }
        return (
          "download" !== a.type || i || (0, L.Yg)(e, [o.id], L._0, a.analyticsContext),
          i || "download" === a.type || (await $(e, a, [t]), null != s && Q(e, o, s)),
          !0
        )
      } catch (d) {
        var j, Z
        l?.close()
        let r =
            G &&
            ((j = d),
            (Z = O),
            (j instanceof C.FetchError &&
              ("network" === j.errorKind ||
                [0, 404, 408].includes(j.status) ||
                (Z && 409 === j.status) ||
                (499 === j.status &&
                  (null == j.responseStatus || (j.responseStatus >= 200 && j.responseStatus < 300))) ||
                j.status >= 500)) ||
              j instanceof TypeError ||
              (j instanceof Error && "TimeoutError" === j.name)),
          s = { queryKey: ["library-api", e.value.accountId, e.value.userId ?? null, "browse", { deleted: !0 }] }
        if (
          (r &&
            O &&
            (await (0, M.gi)(e.queryClient, s, new Set([(0, P.e4)(t)])),
            null != K && e.set(F.Cp, (e) => (e.includes(K) ? e.filter((e) => e !== K) : e))),
          ((h || G) && (e.get(y.chatGptAuthenticatedAccountId$) !== c || e.get(y.chatGptAuthenticatedUserId$) !== I)) ||
            ((null != t.space || "page" === o.library_artifact_type) &&
              (e.get(m.DO) !== e.value.accountId || e.get(y.chatGptAuthenticatedUserId$) !== (e.value.userId ?? null))))
        )
          return !1
        if (d instanceof v.F) {
          if (
            (e
              .get(E.Id)
              .danger(d.formatMessage(e.get(A.g)), {
                errorAnalytics: { toastId: "codex.space.deleteAdmission.retryAfter" },
              }),
            n.onDeleteRefused?.(),
            !d.refreshTrash)
          )
            return !1
        } else if (null != n.onFileRestoreError) {
          if ((n.onFileRestoreError(r), !r)) return !1
        } else r && e.get(E.Id).info(e.get(A.g).formatMessage(J.trashActionUnconfirmed))
        if (r || d instanceof v.F)
          return (await (0, u._qC)(e.queryClient.invalidateQueries(s), AbortSignal.timeout(5e3)).catch(() => {}), !1)
        return (
          "rename" === a.type && null != n.onRenameError
            ? n.onRenameError(
                (function (e, t) {
                  if (t instanceof C.FetchError && !t.isCloudflareChallenge) {
                    if (409 === t.status && (0, f.pZ)(t) === Y.h)
                      return e.formatMessage({
                        id: "libraryNext.rename.nameInUse",
                        defaultMessage: "Rename failed: That name is already in use. Choose a different name.",
                      })
                    if (403 === t.status)
                      return e.formatMessage({
                        id: "libraryNext.rename.accessDenied",
                        defaultMessage: "Rename failed: You don't have permission to rename this item.",
                      })
                    if (404 === t.status)
                      return e.formatMessage({
                        id: "libraryNext.rename.itemUnavailable",
                        defaultMessage: "Rename failed: Item unavailable. Refresh library and try again.",
                      })
                  }
                  return e.formatMessage({
                    id: "libraryNext.rename.retry",
                    defaultMessage: "Couldn\u2019t rename this item. Try again.",
                  })
                })(e.get(A.g), d),
              )
            : (i && "delete" === a.type && (0, w.e_)(t)) || z(e, t, a, d),
          !1
        )
      } finally {
        ;(h && e.set(F.Ky, o.id, !1), "rename" === a.type && e.set(F.WC, o.id, null), e.set(k, o.id, !1))
      }
    }
    function V({ node: e, space: t }) {
      return "file" === e.kind && null == t && "page" !== e.library_artifact_type
    }
    async function K(e, t, r) {
      if ("move" === r.type && t.some(w.K$)) return []
      let a = t.filter((e) => W(e, r))
      if ("restore" === r.type || ("delete" === r.type && r.permanently))
        return (async function (e, t, r) {
          var a, i, n, l, s, o
          let d,
            u = e.get(F.tm),
            c = e.get(h.AY),
            _ = t.filter((e) => !u.has((0, P.e4)(e)) && !(0, h.QO)(e, c))
          if (0 === _.length) return []
          let f = new Set(_.map(P.e4))
          "restore" === r.type && _.sort((e, t) => Number(null != t.space) - Number(null != e.space))
          let I = "restore" === r.type && _.length > 1 && _.every(V),
            p = I
              ? ((a = e),
                (i = _.length),
                (d = a.get(A.g)),
                (0, O.WK)(
                  a,
                  {
                    pendingTitle: d.formatMessage(
                      {
                        id: "libraryNext.trash.restoringFiles",
                        defaultMessage: "{count, plural, one {Restoring # file} other {Restoring # files}}",
                      },
                      { count: i },
                    ),
                    successTitle: d.formatMessage(
                      {
                        id: "libraryNext.trash.filesRestored",
                        defaultMessage: "{count, plural, one {Restored # file} other {Restored # files}}",
                      },
                      { count: i },
                    ),
                  },
                  "library-trash-action-toast",
                ))
              : (function (e, t, r) {
                  if (1 === r.length) {
                    let a = r[0]
                    if ("restore" !== t || null == a) return
                    return null != a.space
                      ? (0, O.xD)(e)
                      : (0, O.Vs)(e, "page" === a.node.library_artifact_type ? "page" : "file")
                  }
                  let a = e.get(A.g),
                    i = "restore" === t,
                    n =
                      !i && r.some(({ space: e, node: t }) => null != e || "page" === t.library_artifact_type)
                        ? J.deletionScheduled
                        : J.permanentlyDeleted
                  return (0, O.WK)(
                    e,
                    {
                      pendingTitle: a.formatMessage(i ? J.restoringMultiple : J.deletingMultiple),
                      successTitle: a.formatMessage(i ? J.itemsRestored : n),
                    },
                    "library-trash-action-toast",
                  )
                })(e, r.type, _),
            g = []
          e.set(F.tm, new Set([...u, ...f]))
          let T = e.get(y.chatGptAuthenticatedAccountId$),
            R = e.get(y.chatGptAuthenticatedUserId$),
            b = !1,
            C = e.watch(({ get: e }) => {
              ;(e(y.chatGptAuthenticatedAccountId$) !== T || e(y.chatGptAuthenticatedUserId$) !== R) && (b = !0)
            }),
            L = [],
            S = !1,
            N = !1,
            G = (0, m.hI)(e, e.value.accountId, R)
          try {
            let t, a
            if ("delete" === r.type && r.permanently)
              try {
                let t = await (0, h.cv)(e, _, G.signal)
                if (G.signal.aborted || b) return (p?.close(), [])
                L.push(...t)
              } catch (t) {
                if (!G.signal.aborted) {
                  let r = e.get(A.g)
                  e.get(E.Id).danger(
                    t instanceof v.F
                      ? t.formatMessage(r)
                      : r.formatMessage({
                          id: "libraryNext.trash.bulkPageDeleteUnconfirmed",
                          defaultMessage: "Couldn\u2019t confirm the bulk deletion. Check Trash for progress",
                        }),
                    { errorAnalytics: { toastId: "libraryNext.trash.bulkPageDeleteUnconfirmed" } },
                  )
                }
                return (p?.close(), [])
              }
            let i = new Set(L)
            for (let t of _) {
              if (i.has(t)) continue
              if (b || S) break
              let a = (0, P.e4)(t)
              ;(await q(e, t, r, !0, {
                onPageRestoreAccepted: (e) => {
                  g.push(e)
                },
                onFileRestoreError: I
                  ? (e) => {
                      N = N || e
                    }
                  : void 0,
                onDeleteRefused: () => {
                  S = !0
                },
              }))
                ? L.push(t)
                : (f.delete(a), e.set(F.tm, (e) => new Set([...e].filter((e) => e !== a))))
            }
            return (
              L.length > 0 && (await $(e, r, L, L.length === _.length)),
              null != p &&
                (L.length !== _.length || b
                  ? (p.close(),
                    I &&
                      !b &&
                      ((n = e),
                      (l = L.length),
                      (s = _.length),
                      (o = N),
                      (t = n.get(A.g)),
                      (a = n.get(E.Id)),
                      o
                        ? a.info(
                            t.formatMessage(
                              {
                                id: "libraryNext.trash.fileRestoresConfirmed",
                                defaultMessage:
                                  "Confirmed {restored, number} of {count, plural, one {# file restore} other {# file restores}}",
                              },
                              { restored: l, count: s },
                            ),
                            { description: t.formatMessage(J.trashActionUnconfirmed) },
                          )
                        : a.danger(
                            t.formatMessage(
                              {
                                id: "libraryNext.trash.filesPartiallyRestored",
                                defaultMessage:
                                  "{count, plural, one {{restored, number} of # file restored} other {{restored, number} of # files restored}}",
                              },
                              { restored: l, count: s },
                            ),
                            { errorAnalytics: { toastId: "libraryItemActions.bulkFileRestoreFailed" } },
                          )))
                  : Promise.all(g).then((e) => {
                      e.every((e) => e) ? p.complete() : p.close()
                    }, p.close)),
              L.map(({ node: e }) => e.id)
            )
          } catch (e) {
            throw (p?.close(), e)
          } finally {
            ;(G.stop(), C(), e.set(F.tm, (e) => new Set([...e].filter((e) => !f.has(e)))))
          }
        })(e, a, r)
      let [i, l] = s()(a, (t) => "delete" === r.type && j(e, t)),
        o = [],
        u = !1
      for (let { node: t } of i) (e.set(k, t.id, !0), e.set(F.Ky, t.id, !0))
      try {
        for (let t of n()(i, 25)) {
          let r = await e
              .get(F.c7)
              .safePost("/files/library/files/delete-batch", {
                requestBody: {
                  files: t.map(({ node: e }) => ({
                    library_file_id: e.id,
                    file_id: e.file_id,
                    parent_directory_id: e.parent_directory_id,
                    file_name: e.name,
                  })),
                },
              }),
            a = new Set(r.files.filter((e) => e.success).map((e) => e.library_file_id)),
            i = t.filter(({ node: e }) => a.has(e.id))
          for (let { node: r } of (o.push(...i),
          (0, F.$z)(e, i),
          await Promise.all([(0, M.s5)(e, [...a]), (0, g.Ok)(e, e.value, a)]),
          t))
            e.set(F.Ky, r.id, !1)
          ;((0, p.Q)(
            e.queryClient,
            i.flatMap(({ node: e }) => (null == e.file_id ? [] : [e.file_id])),
          ),
            (u = u || i.length !== t.length))
        }
      } catch {
        u = !0
      } finally {
        for (let { node: t } of i) (e.set(k, t.id, !1), e.set(F.Ky, t.id, !1))
      }
      u && z(e, i[0], r)
      let c = "rename" !== r.type,
        _ = o.concat(
          await (0, d.Ay)(l, async (t) => ((await q(e, t, r, c)) ? t : d.QJ), {
            concurrency:
              "move" === r.type &&
              !r.directoryId?.startsWith("external-gdrive:") &&
              l.every(({ node: e }) => "file" === e.kind)
                ? 4
                : 1,
          }),
        ),
        f = _.map(({ node: e }) => e.id)
      if ("delete" === r.type) {
        let t = a.filter(w.e_).length,
          r = t - _.filter(w.e_).length
        r > 0
          ? e
              .get(E.Id)
              .danger(e.get(A.g).formatMessage(J.removeFavoritesFailed, { count: r }), {
                errorAnalytics: { toastId: "libraryItemActions.runLibraryBulkAction.removeFavoritesFailed" },
              })
          : t > 0 &&
            e
              .get(E.Id)
              .success(e.get(A.g).formatMessage(J.removedFavorites), { variant: "successNeutral", hasCloseButton: !1 })
      }
      return (
        "download" === r.type
          ? (0, L.Yg)(e, f, L._0, { ...r.analyticsContext, entityKind: void 0, isFavorited: void 0 })
          : f.length > 0 && c && (await $(e, r, _)),
        f
      )
    }
    function j(e, t) {
      return (
        (0, w.YS)(t) &&
        !(0, w.K$)(t) &&
        !(0, w.e_)(t) &&
        "file" === t.node.kind &&
        null != t.node.file_id &&
        !t.node.id.startsWith("external-") &&
        !e.get(k, t.node.id)
      )
    }
    function Q(e, t, r) {
      "directory" === t.kind && null != e.get(F.WC, t.id) && (0, F.cj)(e, t.id, t.name, r.name)
      let a = (e) => (e.id === t.id ? { ...e, ...r } : { ...e, name: r.name, updated_at: r.updated_at })
      for (let [r] of e.queryClient.getQueriesData({
        queryKey: ["library-api", e.value.accountId, e.value.userId, "browse"],
      })) {
        let i = r[4],
          n =
            null != i &&
            "object" == typeof i &&
            "tab" in i &&
            "favorites" === i.tab &&
            "directoryId" in i &&
            null == i.directoryId &&
            "search" in i &&
            "string" == typeof i.search
              ? i.search.trim().toLocaleLowerCase()
              : ""
        e.queryClient.setQueryData(r, (e) =>
          null == e
            ? e
            : {
                ...e,
                pages: e.pages.map((e) => ({
                  ...e,
                  ...(e.serverHome
                    ? {
                        results: e.results?.map((r) =>
                          "node" in r &&
                          (r.node.id === t.id || (0, P.Bj)(e, r).includes((0, P.e4)({ node: t }))) &&
                          r.node.name === t.name
                            ? { ...r, node: a(r.node) }
                            : r,
                        ),
                      }
                    : {}),
                  items: e.items.flatMap((r) => {
                    if (r.node.id !== t.id && !(0, P.Bj)(e, r).includes((0, P.e4)({ node: t }))) return [r]
                    let i = r.node.name === t.name ? { ...r, node: a(r.node) } : r
                    return n && !i.node.name.toLocaleLowerCase().includes(n) ? [] : [i]
                  }),
                })),
              },
        )
      }
    }
    async function $(e, t, r, i = !0) {
      let n,
        l = [
          ["library-api", e.value.accountId],
          ["response-favorites", e.value.accountId],
        ]
      ;("move" === t.type &&
        e.queryClient.invalidateQueries({
          queryKey: ["library-sharing", e.value.accountId],
          predicate: ({ queryKey: e }) => "badge" === e[5],
        }),
        "restore" === t.type && l.push(["chatgpt-composer-library-files", e.value.accountId]),
        (("delete" === t.type && t.permanently) ||
          ("move" === t.type && t.directoryId?.startsWith("external-gdrive:"))) &&
          l.push(["4231797315"]))
      let s = "restore" === t.type && i && r.every(({ space: e }) => null != e)
      if (
        (!s && r.some(({ node: e, space: t }) => null != t || "page" === e.library_artifact_type) && (0, b.e)(e), s)
      ) {
        let t = ["library-api", e.value.accountId, e.value.userId ?? null, "browse"]
        n = ({ queryKey: e }) => !(0, a.Cp)(e, t)
      } else
        "delete" !== t.type ||
          r.some(({ node: e }) => "directory" === e.kind) ||
          (n = ({ queryKey: e }) => "browse" !== e[3])
      let o = l.map((t) => e.queryClient.invalidateQueries({ queryKey: t, predicate: n }))
      ;(("delete" === t.type || "restore" === t.type) &&
        r.some(({ node: e }) => "image_layers" === e.library_artifact_type) &&
        o.push((0, I.BI)(e, e.value.accountId)),
        "restore" === t.type || ("delete" === t.type && t.permanently) ? Promise.allSettled(o) : await Promise.all(o))
    }
    function W(e, t) {
      return "download" === t.type
        ? (0, w.jS)(e)
        : "move" === t.type
          ? (0, w.Up)(e)
          : "rename" === t.type
            ? (0, w.h8)(e)
            : "restore" === t.type
              ? (null != e.space || "file" === e.node.kind) && (0, w.Ne)(e)
              : "delete" !== t.type || t.permanently
                ? (0, w.Ne)(e)
                : (0, w.YS)(e)
    }
    function z(e, t, r, a) {
      let i =
          "rename" === r.type && "directory" === t.node.kind && C.FetchError.hasStatus(a, 409) ? (0, f.pZ)(a) : null,
        n = J.downloadFile
      "restore" === r.type
        ? (n = J.restoreFile)
        : "move" === r.type
          ? (n = J.moveItem)
          : "rename" === r.type
            ? (n = "directory" === t.node.kind ? J.renameFolder : J.renameFile)
            : "delete" === r.type &&
              (n = (0, w.K$)(t)
                ? J.deleteSite
                : (0, w.e_)(t)
                  ? J.removeFavoriteFailed
                  : "directory" === t.node.kind
                    ? J.deleteFolder
                    : J.deleteFile)
      let l = i ?? e.get(A.g).formatMessage(n, { fileName: e.get(G.g, t) })
      e.get(E.Id).danger(l, {
        ...(null != i ? { hasCloseButton: !1 } : {}),
        errorAnalytics: { toastId: "libraryItemActions.showLibraryItemActionError" },
      })
    }
    let J = (0, c.YK)({
      trashActionUnconfirmed: {
        id: "libraryNext.trash.actionUnconfirmed",
        defaultMessage: "Couldn't confirm the change. Refresh Trash. If the item is still listed, try again.",
      },
      restoringMultiple: { id: "libraryNext.trash.restoringMultiple", defaultMessage: "Restoring multiple items" },
      deletingMultiple: { id: "libraryNext.trash.deletingMultiple", defaultMessage: "Deleting multiple items" },
      itemsRestored: { id: "libraryNext.trash.itemsRestored", defaultMessage: "Items restored" },
      permanentlyDeleted: {
        id: "libraryNext.trash.itemsPermanentlyDeleted",
        defaultMessage: "Items permanently deleted",
      },
      deletionScheduled: { id: "libraryNext.trash.deletionScheduled", defaultMessage: "Deletion scheduled" },
      deleteSite: { id: "appgenSettings.deleteDialog.error", defaultMessage: "Unable to delete site" },
      removeFavoriteFailed: {
        id: "libraryNext.actions.removeFavoriteFailed",
        defaultMessage: "Couldn't remove favorite",
      },
      removeFavoritesFailed: {
        id: "libraryNext.actions.removeFavoritesFailed",
        defaultMessage: "{count, plural, one {Couldn't remove # favorite} other {Couldn't remove # favorites}}",
      },
      removedFavorites: { id: "libraryNext.actions.removedFavorites", defaultMessage: "Removed from Favorites" },
      restoreFile: { id: "libraryNext.actions.restoreFileFailed", defaultMessage: "Couldn't restore item" },
      moveItem: { id: "libraryNext.actions.moveItemFailed", defaultMessage: "Couldn't move {fileName}" },
      renameFile: { id: "libraryNext.actions.renameFileFailed", defaultMessage: "Failed to rename {fileName}." },
      renameFolder: { id: "libraryNext.actions.renameFolderFailed", defaultMessage: "Failed to rename folder." },
      deleteFile: { id: "libraryNext.actions.deleteFileFailed", defaultMessage: "Failed to delete item" },
      deleteFolder: { id: "libraryNext.actions.deleteFolderFailed", defaultMessage: "Failed to delete folder." },
      downloadFile: { id: "libraryNext.actions.downloadFileFailed", defaultMessage: "Failed to download file." },
    })
  },
  uNsz: function (e, t, r) {
    var a = r("cIap"),
      i = r("Agd6"),
      n = r("meUz"),
      l = r("cNwL"),
      s = r("UxLW"),
      o = r("TCFx"),
      d = r("jCsa"),
      u = r("dNzm"),
      c = r("jgEm")
    function _(e) {
      return (
        !e.pendingResponseFavorite &&
        (!(0, o.kS)(e) || ("file" === e.node.kind && "page" === e.node.library_artifact_type)) &&
        !(0, a.GM)(e.node.id)
      )
    }
    function y(e) {
      return (
        !f(e) &&
        (((null != e.space || "page" === e.node.library_artifact_type) && !!e.node.trashed_at) || (p(e) && !A(e)))
      )
    }
    function f(e) {
      return "site" === e.node.library_artifact_type || null != e.site
    }
    function I(e) {
      let t = e.node.site_metadata?.project_id ?? e.site?.project_id
      return null != t && "" !== t.trim() ? t : null
    }
    function p(e) {
      return !f(e) && g(e)
    }
    function g(e) {
      return (
        !e.pendingResponseFavorite &&
        null == e.space &&
        "page" !== e.node.library_artifact_type &&
        !(0, o.kS)(e) &&
        "native" === (0, o.sm)(e) &&
        "mounted" !== e.node.access_kind &&
        !T(e)
      )
    }
    function E(e) {
      return /^lib(?:file|dir)_fde[123]_/.test(e.node.id)
    }
    function A({ node: e }) {
      return (
        null != e.saved_entity ||
        "saved_entity" === e.library_artifact_type ||
        "chat_message_snapshot" === e.library_artifact_type
      )
    }
    function T(e) {
      return (
        "shared" === e.node.access_kind ||
        "native_shared" === (0, o.sm)(e) ||
        null != e.node.shared_by ||
        null != e.node.direct_share_id ||
        !0 === e.node.has_opened_shared_membership ||
        e.node.id.startsWith("library:shared-directory:") ||
        e.node.parent_directory_id?.startsWith("library:") === !0
      )
    }
    r.d(
      t,
      {},
      {
        A0: function (e) {
          return y(e) && ("file" === e.node.kind || p(e))
        },
        Fb: function (e) {
          let { node: t } = e
          return (
            !f(e) &&
            "file" === t.kind &&
            !t.id.startsWith("external-") &&
            "chat_message_snapshot" !== t.library_artifact_type &&
            !t.trashed_at
          )
        },
        Fr: _,
        GS: T,
        K$: f,
        Kv: function (e) {
          if (!y(e) || "file" !== e.node.kind || null == e.node.file_id) return !1
          let t = e.node.file_id.split("#")
          if (t.some((e) => 0 === e.length) || t.length > 3) return !1
          let r = 3 === t.length ? t[1] : t[0]
          return r?.startsWith("file_") === !0
        },
        Ne: y,
        S6: function (e) {
          let { node: t } = e
          return (
            "file" === t.kind &&
            !t.trashed_at &&
            "automation_plan" !== t.library_artifact_type &&
            y(e) &&
            (0, i.L)({ fileName: t.name, fileSizeBytes: t.file_size_bytes, isLibraryFile: !0, mimeType: t.mime_type })
          )
        },
        Tf: function (e, t) {
          return ("/space" === t || "/space/files" === t) && (0, c.P1)(e)
        },
        Up: p,
        VM: function (e) {
          return e.length > 0 && e.every(p) && e.every((t) => E(t) === E(e[0]))
        },
        YS: function (e) {
          return f(e)
            ? g(e) && null != I(e)
            : p(e) &&
                (!A(e) ||
                  e.node.saved_entity?.saved_target != null ||
                  "chat_message_snapshot" === e.node.library_artifact_type)
        },
        YT: function (e) {
          return e?.node.kind === "file" &&
            "markdown" === (0, l.oi)(e.node.name, e.node.mime_type) &&
            (0, n.PKK)(e.node.id) &&
            !e.node.is_shared &&
            null == e.node.gizmo_id &&
            null == e.node.trashed_at &&
            !A(e) &&
            p(e)
            ? e.node.id
            : void 0
        },
        e_: A,
        gV: function (e, t) {
          let r = (0, o.sm)(e)
          return (
            !f(e) &&
            !(0, o.kS)(e) &&
            (0, s.OM)(r) &&
            (null != e.node.direct_share_id ||
              (!0 === e.node.has_opened_shared_membership && "library:collection:shared-with-me" === t))
          )
        },
        h5: I,
        h8: function (e) {
          return f(e)
            ? g(e) && null != I(e)
            : !!y(e) ||
                (!("google_drive" !== (0, o.sm)(e) || A(e) || T(e) || (0, o.$n)(e.node.parent_directory_id)) &&
                  ("file" === e.node.kind ? (0, o.vL)(e.node.id) : !(0, o.kS)(e) && (0, o.hb)(e.node.id)))
        },
        jS: function (e) {
          return (
            !("file" !== e.node.kind || A(e) || f(e)) &&
            (0, d.M)({
              fileName: e.node.name,
              libraryArtifactType: e.node.library_artifact_type,
              mimeType: e.node.mime_type,
              mountedLibraryFileId: e.node.id,
              provider: (0, o.sm)(e),
            })
          )
        },
        o2: function (e, t) {
          let { node: r } = e
          return (
            !("directory" !== r.kind || !_(e) || A(e)) &&
            0 !== r.id.trim().length &&
            0 !== r.name.trim().length &&
            (!!(y(e) || c.xi.test(r.id)) || ((0, u.ik)(r.id, t) && (!r.id.startsWith("external-dropbox:") || !T(e))))
          )
        },
        q9: E,
        yU: function (e) {
          let t = (0, o.sm)(e)
          return (
            !e.pendingResponseFavorite &&
            !1 !== e.node.sharing_can_manage &&
            !(0, o.kS)(e) &&
            (!e.node.id.startsWith("library:") || ("directory" === e.node.kind && null != (0, c.A0)(e.node.id))) &&
            (0, s.OM)(t) &&
            "saved_web_image" !== e.node.library_artifact_type &&
            "image_layers" !== e.node.library_artifact_type &&
            null == e.node.saved_entity &&
            !f(e)
          )
        },
      },
    )
  },
  TtRA: function (e, t, r) {
    r.d(
      t,
      {},
      {
        R: function (e, t) {
          if (t.trim().startsWith("."))
            return e.formatMessage({
              id: "libraryNext.folder.hiddenName",
              defaultMessage: 'Folder names cannot start with ".".',
            })
        },
        h: "An item with this name already exists in the destination folder",
      },
    )
  },
  cGrE: function (e, t, r) {
    var a = r("dSuP"),
      i = r("ETwP"),
      n = r("D015"),
      l = r("fo2r"),
      s = r("meUz"),
      o = r("T8X0"),
      d = r("yGJW"),
      u = r("TCFx"),
      c = r("jU86"),
      _ = r("uNC6"),
      y = r("vq5I")
    let f = {
        meetings: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_MEETINGS",
        pages: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_PAGES",
        documents: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_DOCUMENTS",
        spreadsheets: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_SPREADSHEETS",
        presentations: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_PRESENTATIONS",
        pdfs: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_PDFS",
        images: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_IMAGES",
      },
      I = {
        recent: "CHATGPT_FILE_LIBRARY_CATEGORY_ALL",
        all: "CHATGPT_FILE_LIBRARY_CATEGORY_ALL",
        favorites: "CHATGPT_FILE_LIBRARY_CATEGORY_FAVORITES",
        images: "CHATGPT_FILE_LIBRARY_CATEGORY_IMAGES",
        suggested: "CHATGPT_FILE_LIBRARY_CATEGORY_ALL",
        folders: "CHATGPT_FILE_LIBRARY_CATEGORY_ALL",
      },
      p = "CHATGPT_FILE_LIBRARY_ORIGIN_LIBRARY_SCREEN",
      g = (0, l.vP)(c.vn, () => crypto.randomUUID()),
      E = (0, l.un)(c.vn, ({ get: e }) => ({
        sessionId: e(g),
        libraryVariant: "CHATGPT_FILE_LIBRARY_VARIANT_DEFAULT",
        productExperience: e(o.uI),
      }))
    function A({ node: e }) {
      if (null != e.library_file_category) return e.library_file_category
      for (let t of ["image", "video", "audio", "text"]) if (e.mime_type?.startsWith(`${t}/`)) return t
      return "application/pdf" === e.mime_type ? "pdf" : "other"
    }
    r.d(
      t,
      {},
      {
        Jt: function (e) {
          let t = (0, y.Pw)(e.value.directoryId)
          if (null == t || "CHATGPT_FILE_LIBRARY_PROVIDER_LIBRARY" === t) return
          let r = e.get(E)
          ;(0, d.yy)(e, a.fS, {
            sessionId: r.sessionId,
            libraryVariant: r.libraryVariant,
            menuKind: "CHATGPT_FILE_LIBRARY_MENU_KIND_PROVIDER_MORE",
            provider: t,
            availableActionSet: ["CHATGPT_FILE_LIBRARY_MENU_ACTION_FILTER"],
          })
        },
        Qp: function (e, t, { action: r, parentFolderId: i, folderId: n, error: l }) {
          let s
          ;("CHATGPT_FILE_LIBRARY_CREATE_FOLDER_ACTION_FAILED" === r &&
            ((s = (0, y.QJ)(l)),
            s?.type === "CHATGPT_FILE_LIBRARY_ERROR_TYPE_STORAGE_LIMIT"
              ? (s.type = "CHATGPT_FILE_LIBRARY_ERROR_TYPE_SERVER_ERROR")
              : s?.type === "CHATGPT_FILE_LIBRARY_ERROR_TYPE_MISSING_LIBRARY_FILE" &&
                (s.type = "CHATGPT_FILE_LIBRARY_ERROR_TYPE_BAD_REQUEST")),
            (0, d.yy)(e, a.vT, {
              sessionId: t.sessionId,
              libraryVariant: t.libraryVariant,
              action: r,
              parentFolderId: i,
              folderId: n,
              error: s,
            }))
        },
        SX: function (e, t, r, i, l) {
          if (0 === r.length) return
          let s = {
              libraryFileIds: t.flatMap(({ node: e }) => ("file" === e.kind ? [e.id] : [])),
              folderIds: t.flatMap(({ node: e }) => ("directory" === e.kind ? [e.id] : [])),
              changedLibraryFileIds: r.flatMap(({ node: e }) => ("file" === e.kind ? [e.id] : [])),
              changedFolderIds: r.flatMap(({ node: e }) => ("directory" === e.kind ? [e.id] : [])),
            },
            o = r.find(({ node: e }) => "file" === e.kind),
            c = new Set(r.map((e) => y.TP[(0, u.sm)(e)]))
          ;(0, d.yy)(e, a.pG, {
            ...e.get(E),
            interactionType: i
              ? "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_SELECTED"
              : "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DESELECTED",
            selectedCount: (0, n.PZ)(s.libraryFileIds.length),
            artifactId: o?.node.file_id ?? void 0,
            fileCategory: null == o ? void 0 : A(o),
            provider: 1 === c.size ? c.values().next().value : void 0,
            ...(JSON.stringify(s).length <= 2e3 ? s : {}),
            selectionMethod: l,
            libraryOrigin: e.value.deleted ? "CHATGPT_FILE_LIBRARY_ORIGIN_RECENTLY_DELETED_SCREEN" : p,
          })
        },
        Sr: function (e, t, r) {
          if (0 === t.length) return
          let i = Array.from(new Set(t.flatMap(({ node: e }) => ("file" === e.kind ? [e.id] : [])))),
            l = Array.from(new Set(t.flatMap(({ node: e }) => ("directory" === e.kind ? [e.id] : [])))),
            s = { libraryFileIds: i.length > 0 ? i : void 0, folderIds: l.length > 0 ? l : void 0 },
            o = new Set(t.map((e) => y.TP[(0, u.sm)(e)]))
          ;(0, d.yy)(e, a.pG, {
            ...r,
            interactionType: "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_START_CHAT",
            libraryOrigin: p,
            ...(JSON.stringify(s).length <= 2e3 ? s : {}),
            selectedCount: (0, n.PZ)(i.length + l.length),
            provider: 1 === o.size ? o.values().next().value : void 0,
          })
        },
        Vu: E,
        Yg: function (e, t, r, i) {
          let l = Array.from(new Set(t))
          if (0 === l.length) return
          let s = JSON.stringify({ libraryFileIds: l }).length <= 2e3 ? l : [],
            u = (0, n.PZ)(l.length),
            c = new Set(l.map(y.Pw))
          ;((0, d.yy)(e, a.N, { artifactIds: s, itemCount: u, libraryOrigin: r }),
            (0, d.yy)(e, a.pG, {
              productExperience: e.get(o.uI),
              ...i,
              interactionType: "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DOWNLOAD",
              libraryFileIds: s.length > 0 ? s : void 0,
              selectedCount: u,
              provider: 1 === c.size ? c.values().next().value : void 0,
              libraryOrigin: r,
            }))
        },
        _0: p,
        g8: function (e, t, r, i) {
          if ("file" !== t.node.kind) return
          let n = { libraryFileIds: [t.node.id] },
            l = null == i.entityKind || "library_file" === i.entityKind || "assistant_response" === i.entityKind
          ;(0, d.yy)(e, a.pG, {
            ...i,
            interactionType: r,
            artifactId: l ? (t.node.file_id ?? void 0) : void 0,
            fileCategory: l ? A(t) : void 0,
            libraryArtifactType: l ? (t.node.library_artifact_type ?? void 0) : void 0,
            isFavorited: l ? i.isFavorited : void 0,
            ...(l && JSON.stringify(n).length <= 2e3 ? n : {}),
            provider: y.TP[(0, u.sm)(t)],
            libraryOrigin: p,
          })
        },
        kw: function (e, t, r, a) {
          let l, o, u
          if ("fileId" in t) {
            if (null != t.provider || ("image" !== t.libraryArtifactType && "image_gen" !== t.libraryArtifactType))
              return
            ;((l = t.fileId === t.id || (0, s.PKK)(t.fileId) ? void 0 : t.fileId),
              (o = t.originationMessageId),
              (u = t.originationThreadId))
          } else {
            if ("image" !== t.library_artifact_type && "image_gen" !== t.library_artifact_type) return
            ;((l = t.file_id), (o = t.origination_message_id), (u = t.origination_thread_id))
          }
          ;(0, d.yy)(e, i.sK, {
            imageType: "CHATGPT_IMAGE_DOWNLOAD_IMAGE_TYPE_IS_GENERATED",
            generationId: a || void 0,
            messageId: o || void 0,
            conversationId: u || void 0,
            fileId: l || void 0,
            entryPoint: r,
            downloadScope: "CHATGPT_IMAGE_DOWNLOAD_SCOPE_SINGLE",
            requestedImageCount: (0, n.At)(1),
          })
        },
        nf: function (e, t, r) {
          0 !== r.length &&
            (0, d.yy)(e, a.fS, {
              ...e.get(E),
              menuKind: "CHATGPT_FILE_LIBRARY_MENU_KIND_FILE_CONTEXT",
              availableActionSet: r,
              provider: y.TP[(0, u.sm)(t)],
            })
        },
        np: function (e, t) {
          let r
          if (
            "section" in t ||
            ("category" in t
              ? "favorites" !== t.category
              : "favorites" !== e.value.tab || null != e.value.directoryId || e.value.deleted)
          ) {
            if ("section" in t)
              r = {
                changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_SECTION",
                section: "CHATGPT_FILE_LIBRARY_SECTION_RECENTLY_DELETED",
              }
            else if ("layout" in t)
              r = {
                changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_LAYOUT",
                layout: "grid" === t.layout ? "CHATGPT_FILE_LIBRARY_LAYOUT_GRID" : "CHATGPT_FILE_LIBRARY_LAYOUT_LIST",
              }
            else if ("fileTypes" in t) {
              let e = t.fileTypes.map((e) => f[e]),
                a = 0 === e.length ? "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_NONE" : void 0
              ;(1 === e.length && (a = e[0]),
                (r = {
                  changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_FILE_TYPE_FILTER",
                  fileTypeFilter: a,
                  fileTypeFilters: e,
                }))
            } else if ("sources" in t) {
              let e = 1 === t.sources.length ? t.sources[0] : null,
                a = "CHATGPT_FILE_LIBRARY_SOURCE_FILTER_NONE"
              ;(null != e &&
                (a =
                  "uploaded" === e
                    ? "CHATGPT_FILE_LIBRARY_SOURCE_FILTER_UPLOADED"
                    : "CHATGPT_FILE_LIBRARY_SOURCE_FILTER_GENERATED"),
                (r = { changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_SOURCE_FILTER", sourceFilter: a }))
            } else r = { changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_CATEGORY", category: I[t.category] }
            ;(0, d.yy)(e, a.N6, {
              ...e.get(E),
              ...r,
              action: "CHATGPT_FILE_LIBRARY_ACTION_VIEW_CHANGED",
              libraryOrigin: e.value.deleted ? "CHATGPT_FILE_LIBRARY_ORIGIN_RECENTLY_DELETED_SCREEN" : p,
            })
          }
        },
        ps: function (e, t) {
          let r = (0, y.Pw)(t)
          null != r &&
            (0, d.yy)(e, a.pG, {
              interactionType: "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_OPENED",
              libraryOrigin: "CHATGPT_FILE_LIBRARY_ORIGIN_FILE_PREVIEW",
              productExperience: e.get(o.uI),
              provider: r,
            })
        },
        r7: function (e, t, { action: r, error: i, libraryFileId: n, step: l }) {
          let s = null == i ? void 0 : (0, y.QJ)(i)
          ;(0, d.yy)(e, a.AN, {
            action: r,
            sessionId: t.sessionId,
            libraryVariant: t.libraryVariant,
            step: l,
            libraryFileId: n,
            error: s,
          })
        },
        zH: function (e, t) {
          return { ...e.get(E), category: I[e.value.tab], ...(null == t ? {} : (0, _.A)(e, t, e.value)) }
        },
      },
    )
  },
  VJXV: function (e, t, r) {
    var a = r("XlOJ"),
      i = r("CpsU"),
      n = r.n(i),
      l = r("fo2r"),
      s = r("H5Qk"),
      o = r("SPnB"),
      d = r("SGsN"),
      u = r("svjy"),
      c = r("yGJW"),
      _ = r("jU86"),
      y = r("RjIR")
    let f = (0, l.vP)(_.oD, null),
      I = (0, l.bD)(_.oD, (e) => !1),
      p = (0, l.vU)(_.oD, (e, { get: t, scope: r }) => {
        let a = [...new Set(e)].sort(),
          i = t(_.c7)
        return {
          queryKey: ["library-favorites-status", r.value.accountId, r.value.userId, a],
          enabled: a.length > 0 && t(y._),
          queryFn: async ({ signal: e }) =>
            Object.fromEntries(
              (
                await Promise.all(
                  n()(a, 50).map((t) =>
                    i.safePost("/files/library/favorites/status", {
                      requestBody: { target_refs: t.map((e) => ({ type: "library_file", library_file_id: e })) },
                      signal: e,
                    }),
                  ),
                )
              ).flatMap(({ items: e }) =>
                e.map((e) => [
                  e.target_ref.library_file_id,
                  {
                    favoriteId: "available" === e.availability ? (e.favorite?.favorite_id ?? null) : null,
                    isFavorited: "available" === e.availability && null != e.favorite,
                    isUnavailable: "unavailable" === e.availability || void 0,
                  },
                ]),
              ),
            ),
          staleTime: 3e4,
          retry: 1,
        }
      })
    function g(e, { isFavorited: t, onView: r }) {
      E(e)
      let a = e.get(d.Id).success(e.get(u.g).formatMessage(t ? A.added : A.removed), {
        variant: "successNeutral",
        hasCloseButton: !1,
        primaryAction:
          t && null != r
            ? {
                label: e.get(u.g).formatMessage(A.view),
                onClick: () => {
                  ;(E(e),
                    e.get(o.chatGptAuthenticatedAccountId$) === e.value.accountId &&
                      e.get(o.chatGptAuthenticatedUserId$) === e.value.userId &&
                      r())
                },
              }
            : void 0,
      })
      return (e.set(f, a), a)
    }
    function E(e) {
      ;(e.get(f)?.close(), e.set(f, null))
    }
    let A = (0, s.YK)({
      added: { id: "library.favorites.added", defaultMessage: "Added to Favorites" },
      removed: { id: "library.favorites.removed", defaultMessage: "Removed from Favorites" },
      failed: { id: "library.favorites.failed", defaultMessage: "Could not update favorite" },
      view: { id: "library.favorites.view", defaultMessage: "View" },
    })
    r.d(
      t,
      { BY: () => E, LT: () => I, _L: () => y._ },
      {
        a9: async function (
          e,
          {
            libraryFileId: t,
            favoriteId: r,
            isFavorited: i,
            surface: n,
            entityKind: l = "library_file",
            source: s = "library",
            showToast: f = !0,
            onView: p,
          },
        ) {
          let E
          if (!e.get(y._) || e.get(I, t) || (!i && null == r)) return !1
          let T = { accountId: e.get(o.chatGptAuthenticatedAccountId$), userId: e.get(o.chatGptAuthenticatedUserId$) }
          if (T.accountId !== e.value.accountId || T.userId !== e.value.userId) return !1
          let m = () =>
            T.accountId === e.get(o.chatGptAuthenticatedAccountId$) && T.userId === e.get(o.chatGptAuthenticatedUserId$)
          ;("library_list" === n && (E = "list"), "library_grid" === n && (E = "grid"))
          let h = {
            operationId: crypto.randomUUID(),
            action: i ? "save" : "unsave",
            entityKind: l,
            surface: n,
            source: s,
            viewMode: E,
          }
          ;((0, c.yy)(e, a.u, {
            ...h,
            eventType: i
              ? "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_CLICKED"
              : "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_CLICKED",
          }),
            e.set(I, t, !0))
          let v = {
              queryKey: ["library-favorites-status", e.value.accountId, e.value.userId],
              predicate: (e) => {
                let r = e.queryKey[3]
                return Array.isArray(r) && r.includes(t)
              },
            },
            R = e.get(_.c7)
          try {
            let n
            if ((await e.queryClient.cancelQueries(v), !m())) return !1
            if (i)
              n = {
                favoriteId: (
                  await R.safePost("/files/library/favorites", {
                    requestBody: { target_ref: { type: "library_file", library_file_id: t } },
                  })
                ).favorite_id,
                isFavorited: !0,
              }
            else {
              if (null == r) return !1
              ;(await R.safeDelete("/files/library/favorites/{favorite_id}", {
                parameters: { path: { favorite_id: r } },
              }),
                (n = { favoriteId: null, isFavorited: !1 }))
            }
            return (
              await e.queryClient.cancelQueries(v),
              e.queryClient.setQueriesData(v, (e) => ({ ...e, [t]: n })),
              e.queryClient.invalidateQueries(v),
              e.queryClient.invalidateQueries({ queryKey: ["library-api", e.value.accountId] }),
              e.queryClient.invalidateQueries({ queryKey: ["saved-entities", e.value.accountId, e.value.userId] }),
              e.queryClient.invalidateQueries({
                queryKey: ["library-image-favorites-status", e.value.accountId, e.value.userId],
              }),
              m() &&
                ((0, c.yy)(e, a.u, {
                  ...h,
                  result: "success",
                  eventType: i
                    ? "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_SUCCESS"
                    : "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_SUCCESS",
                }),
                f && g(e, { isFavorited: i, onView: p })),
              !0
            )
          } catch {
            return (
              m() &&
                ((0, c.yy)(e, a.u, {
                  ...h,
                  result: "error",
                  eventType: i
                    ? "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_ERROR"
                    : "CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_ERROR",
                }),
                e
                  .get(d.Id)
                  .danger(e.get(u.g).formatMessage(A.failed), {
                    errorAnalytics: { toastId: "libraryFavorites.setLibraryFavorite.failed" },
                  })),
              !1
            )
          } finally {
            e.set(I, t, !1)
          }
        },
        iR: g,
        oK: p,
      },
    )
  },
  KhCM: function (e, t, r) {
    r.d(
      t,
      {},
      {
        Z: function (e) {
          return "saved_web_image" === e.library_artifact_type
            ? "web_image"
            : "image_gen" === e.library_artifact_type ||
                ("image" === e.library_artifact_type && null != e.image_gen_attribution)
              ? "imagegen"
              : e.saved_entity?.saved_target.sidebar_params.category === "image"
                ? "web_image"
                : void 0
        },
      },
    )
  },
  uNC6: function (e, t, r) {
    var a = r("SPnB"),
      i = r("TJEh")
    r.d(
      t,
      {},
      {
        A: function (e, t, r) {
          let { node: n } = t
          if (
            "file" !== n.kind ||
            r.accountId !== e.get(a.chatGptAuthenticatedAccountId$) ||
            (r.userId ?? null) !== e.get(a.chatGptAuthenticatedUserId$)
          )
            return {}
          let l = "library_file"
          if ("chat_message_snapshot" === n.library_artifact_type) l = "assistant_response"
          else if (null != n.saved_entity || "saved_entity" === n.library_artifact_type) {
            l = "generic_entity"
            let e = n.saved_entity?.saved_target.sidebar_params.category
            "image" === e
              ? (l = "image")
              : null != e && (0, i.PN)(e)
                ? (l = "local_business")
                : ("product" === e || "product_rationale_and_reviews" === e) && (l = "product")
          }
          let s = e.queryClient
            .getQueryCache()
            .findAll({ queryKey: ["library-favorites-status", r.accountId, r.userId] })
          for (let t of (s.sort((e, t) => t.state.dataUpdatedAt - e.state.dataUpdatedAt), s)) {
            let r = e.queryClient.getQueryData(t.queryKey)?.[n.id]
            if (null != r) return { entityKind: l, isFavorited: r.isUnavailable ? void 0 : r.isFavorited }
          }
          let o = null != t.favorite || void 0
          return (
            "favorited" === n.favorite_status ? (o = !0) : "not_favorited" === n.favorite_status && (o = !1),
            { entityKind: l, isFavorited: o }
          )
        },
      },
    )
  },
  EAw5: function (e, t, r) {
    var a = r("dSuP"),
      i = r("fo2r"),
      n = r("To5n"),
      l = r("yGJW"),
      s = r("cGrE"),
      o = r("jU86"),
      d = r("vq5I")
    let u = (0, i.vP)(o.vn, null)
    function c(e, t, r) {
      let a = (0, d.Pw)(r)
      if (null == a) return null
      let i =
          "library:collection:shared-with-me" === r ||
          /^external-gdrive:(?:account:[A-Za-z0-9_-]+:)?collection:shared-with-me$/u.test(r),
        n =
          "CHATGPT_FILE_LIBRARY_FOLDER_NAVIGATION_ACTION_BACK" === t &&
          (i ||
            /^external-[a-z0-9-]+:root$/u.test(r) ||
            e.query.getData(o.rQ)?.items.some((e) => e.id === r && e.is_root))
      return {
        ...e.get(s.Vu),
        action: t,
        folderId: n ? void 0 : r,
        provider: a,
        folderKind: i ? "CHATGPT_FILE_LIBRARY_FOLDER_KIND_SHARED_WITH_ME" : void 0,
      }
    }
    r.d(
      t,
      {},
      {
        i: function (e, t, r) {
          let i = e.get(u)
          "CHATGPT_FILE_LIBRARY_FOLDER_NAVIGATION_ACTION_OPENED" === t &&
            null != i &&
            e.set(u, { ...i, openedChildId: r })
          let n = c(e, t, r)
          null != n && (0, l.yy)(e, a.Q2, n)
        },
        z: function (e, t, r) {
          return e.value.deleted
            ? void e.set(u, null)
            : e.watch(({ get: i }) => {
                let { data: d, dataUpdatedAt: _, isFetching: y, isError: f } = i(o.rQ),
                  I = i(o.L$),
                  p = e.get(u),
                  { directoryId: g } = e.value,
                  E = p?.locationKey === t,
                  A =
                    !f && I?.directoryId === g && (null == d || (y && _ < I.navigationStartedAt)) ? I.items : d?.items,
                  T = new Set(A?.map((e) => e.id))
                ;(null != p &&
                  (null == d && E && p.pathIds.forEach((e) => T.add(e)),
                  p.openedChildId === g &&
                    null != g &&
                    (p.pathIds.forEach((e) => T.add(e)), null != p.directoryId && T.add(p.directoryId)),
                  r === n.rc.Pop &&
                    !E &&
                    g !== p.directoryId &&
                    (null == g || p.pathIds.has(g)) &&
                    null != p.event &&
                    (0, l.yy)(e, a.Q2, { ...p.event, ...e.get(s.Vu) })),
                  e.set(u, {
                    directoryId: g,
                    locationKey: t,
                    pathIds: T,
                    openedChildId: E ? p.openedChildId : null,
                    event: null == g ? null : c(e, "CHATGPT_FILE_LIBRARY_FOLDER_NAVIGATION_ACTION_BACK", g),
                  }))
              })
        },
      },
    )
  },
  QoH2: function (e, t, r) {
    var a = r("cIap"),
      i = r("fo2r"),
      n = r("E8Sp"),
      l = r("Ot7V"),
      s = r("WzqN"),
      o = r("egOE"),
      d = r("XPum"),
      u = r("OWtl"),
      c = r("OMIV"),
      _ = r("cGrE"),
      y = r("TCFx"),
      f = r("jU86"),
      I = r("EAw5"),
      p = r("sz7l"),
      g = r("UxLW")
    let E = (0, i.vP)(u.u, null),
      A = (0, i.vP)(f.vn, null),
      T = (0, i.vP)(f.vn, null)
    function m(e, t) {
      e.value.embedded
        ? (null != t.entry &&
            e.queryClient.setQueryData(
              ["library-api", e.value.accountId, e.value.userId, "file", t.entry.node.id],
              t.entry.node,
            ),
          e.set(A, t))
        : e.set(E, t)
    }
    let h = (0, i.bD)(u.u, (e) => null),
      v = (0, i.un)(f.oD, ({ scope: e }) => e.value)
    function R(e) {
      return e.node.site_metadata?.status === "suspended"
        ? void 0
        : (e.node.site_metadata?.live_url ?? e.site?.live_url ?? void 0)
    }
    function b(e, t) {
      ;(e.get(c.JW, "2881922323") &&
        e
          .get(f.c7)
          .safePost("/files/library/files/{library_file_id}/opened", {
            parameters: { path: { library_file_id: t.node.id } },
          })
          .catch(() => void 0),
        (0, p.PP)(e, t, "CHATGPT_GLOBAL_SEARCH_OPEN_DISPOSITION_UNKNOWN"))
    }
    r.d(
      t,
      {},
      {
        Bj: function (e, t, r, i, u) {
          let E
          if ("site" === t.node.library_artifact_type || null != t.site) {
            let a = R(t)
            if (!a) return
            ;(0, o.Uf)(e, e.get(d.i))
            let n = () => {
              b(e, t)
            }
            if (
              e.get(c.JW, "2881922323") &&
              !r?.metaKey &&
              !r?.ctrlKey &&
              !r?.shiftKey &&
              !r?.altKey &&
              (null == r || !("button" in r) || 0 === r.button) &&
              e.get(T)?.(t, r, n)
            )
              return
            let s = { href: a, initiator: "sites_library", presentationIntent: i }
            ;(null == r ? (0, l.E0)(s) : (0, l.PQ)({ ...s, event: r })) && ((0, o.wC)(e, e.get(d.i)), n())
            return
          }
          if (((0, p.PP)(e, t), "directory" === t.node.kind)) {
            let r = t.node.id
            ;(0, I.i)(e, "CHATGPT_FILE_LIBRARY_FOLDER_NAVIGATION_ACTION_OPENED", r)
            let i = e.get(f.L$),
              n = e.query.getData(f.rQ)?.items,
              l = (0, y.oh)(r),
              u = n?.filter(
                (t) => !t.is_root || ("/space" === e.value.basePath && "native" !== l && (0, y.oh)(t.id) === l),
              )
            ;(null == u && i?.directoryId === e.value.directoryId && (u = i.items),
              null == e.value.directoryId && (u = []),
              (0, f.gb)(e, r, [...(u ?? []), { id: r, name: t.node.name }]))
            let c = e.value.folderReturnLocations,
              _ = c?.accountId === e.value.accountId && c.userId === e.value.userId ? c.locations : [],
              p = _.findIndex((t) => t.directoryId === e.value.directoryId)
            ;((0, o.Uf)(e, e.get(d.i)),
              (0, f.zl)(
                e,
                (0, f.SE)({
                  ...e.value,
                  directoryId: r,
                  search: (0, a.GM)(r) && !e.get(s.y).has((0, y.oh)(r)) ? e.value.search : "",
                }),
                {
                  state: {
                    libraryFolderReturnLocations: {
                      accountId: e.value.accountId,
                      userId: e.value.userId,
                      locations: [
                        ...(null == e.value.directoryId ? [] : _.slice(0, p < 0 ? _.length : p)),
                        { directoryId: e.value.directoryId, href: (0, f.SE)(e.value) },
                      ],
                    },
                  },
                },
              ))
            return
          }
          ;(0, o.yt)(e, `file:${t.node.id}`, "file", e.get(d.i))
          let A = (0, _.zH)(e, t)
          ;(0, _.g8)(e, t, "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_OPENED", A)
          let h = t.node.origination_thread_id?.trim()
          if ("chat_message_snapshot" === t.node.library_artifact_type && h) {
            let r = t.node.origination_message_id?.trim(),
              a = r ? `?${new URLSearchParams({ messageId: r })}` : ""
            ;(0, n.oo)(e, `/c/${h}${a}`)
            return
          }
          let { directoryId: C } = e.value,
            L = t.node.parent_directory_id,
            P = (0, g.n0)(C)
          if (
            null != C &&
            null != L &&
            !C.startsWith("library:collection:") &&
            (!C.startsWith("external-") || (null != P && "collection" !== P.kind))
          ) {
            let t = e.query.getData(f.rQ),
              r = e.queryClient.getQueryState(e.query.getOptions(f.rQ).queryKey),
              a = e.get(f.L$),
              i =
                r?.status !== "error" &&
                a?.directoryId === C &&
                (null == t || (r?.fetchStatus === "fetching" && r.dataUpdatedAt < a.navigationStartedAt))
                  ? a.items
                  : t?.items.filter((e) => !e.is_root)
            i?.at(-1)?.id === L &&
              (E = {
                directories: i,
                browseRevision: null == r ? void 0 : { updatedAt: r.dataUpdatedAt, updateCount: r.dataUpdateCount },
              })
          }
          let { accountId: F, userId: S } = e.get(v),
            N = (0, a.YO)(e.value.directoryId),
            G = (0, a.YO)(t.node.id),
            O =
              e.value.search ||
              e.value.deleted ||
              N?.providerSlug !== "dropbox" ||
              ("folder" !== N.kind && "root" !== N.kind)
                ? void 0
                : e.queryClient.getQueryState(e.query.getOptions(f.i3).queryKey),
            w =
              null != S &&
              "mounted" === t.node.access_kind &&
              t.node.parent_directory_id === e.value.directoryId &&
              G?.providerSlug === "dropbox" &&
              "file" === G.kind &&
              (N?.encodedAccountKey == null || N.encodedAccountKey === G.encodedAccountKey) &&
              O?.status === "success" &&
              !O.isInvalidated &&
              Date.now() - O.dataUpdatedAt < f.mm &&
              e.query
                .getData(f.i3)
                ?.pages.some((r) =>
                  r.items.some(
                    ({ node: r }) =>
                      r.id === t.node.id &&
                      "mounted" === r.access_kind &&
                      r.parent_directory_id === e.value.directoryId,
                  ),
                )
                ? { accountId: F, userId: S, fileId: t.node.id }
                : void 0
          ;(m(e, {
            entry: t,
            imageVersions: u,
            analyticsContext: A,
            knownParentDirectories: E,
            verifiedProviderFileAccess: w,
          }),
            t.node.id.startsWith("external-") ||
              e
                .get(f.c7)
                .safePost("/files/library/files/{library_file_id}/opened", {
                  parameters: { path: { library_file_id: t.node.id } },
                })
                .catch(() => void 0))
        },
        G9: R,
        Hb: E,
        N3: A,
        _Y: m,
        tU: b,
        u$: T,
        vL: h,
      },
    )
  },
  sz7l: function (e, t, r) {
    var a = r("dSuP"),
      i = r("E1ka"),
      n = r("D015"),
      l = r("fo2r"),
      s = r("SPnB"),
      o = r("N0P0"),
      d = r("yGJW"),
      u = r("cGrE"),
      c = r("TCFx"),
      _ = r("jU86")
    let y = (0, l.T1)(_.vn, (e) => ({ impressions: new Set(), emptyQueries: new Set() }))
    function f(e) {
      return (
        e.value.accountId === e.get(s.chatGptAuthenticatedAccountId$) &&
        (e.value.userId ?? null) === e.get(s.chatGptAuthenticatedUserId$) &&
        !!e.value.search.trim() &&
        (0, c._w)(e.get(_.sp))
      )
    }
    function I(e, t) {
      let r = "search" in t ? t.search : void 0
      if (null == r) return
      let a = e.get(_.i3).data?.pages
      if (
        null == a ||
        !f(e) ||
        !e
          .get(_.PP)
          ?.some(
            (e) =>
              "search" in e &&
              e.search?.context.searchQueryId === r.context.searchQueryId &&
              e.search.result.id === r.result.id,
          )
      )
        return
      let i = (0, c.yF)(a).findIndex((e) => (0, c.e4)(e) === (0, c.e4)(t)),
        l = "CHATGPT_GLOBAL_SEARCH_SOURCE_KEY_LIBRARY_PAGE_DOCUMENT"
      ;("library:folder" === r.result.source_key
        ? (l = "CHATGPT_GLOBAL_SEARCH_SOURCE_KEY_LIBRARY_FOLDER")
        : "library:image" === r.result.source_key && (l = "CHATGPT_GLOBAL_SEARCH_SOURCE_KEY_LIBRARY_PAGE_IMAGE"),
        "space" === r.result.source_key && (l = "CHATGPT_GLOBAL_SEARCH_SOURCE_KEY_SPACE"))
      let s = "CHATGPT_GLOBAL_SEARCH_RESULT_TYPE_LIBRARY"
      return (
        "space_page" === r.result.payload.kind
          ? (s = "CHATGPT_GLOBAL_SEARCH_RESULT_TYPE_SPACE_PAGE")
          : "space_file" === r.result.payload.kind && (s = "CHATGPT_GLOBAL_SEARCH_RESULT_TYPE_SPACE_FILE"),
        {
          searchQueryId: r.context.searchQueryId,
          resultId: r.result.id,
          sourceKey: l,
          resultType: s,
          resultTab: r.context.resultTab,
          globalIndex: (0, n.At)(i),
          resultOrigin: "CHATGPT_GLOBAL_SEARCH_RESULT_ORIGIN_REMOTE",
        }
      )
    }
    r.d(
      t,
      {},
      {
        PP: function (e, t, r) {
          let a = I(e, t)
          null != a &&
            (0, d.yy)(e, i.SX, {
              ...a,
              openDisposition:
                r ??
                (("node" in t && "directory" === t.node.kind) ||
                ("searchResult" in t && "space_page" === t.searchResult.payload.kind)
                  ? "CHATGPT_GLOBAL_SEARCH_OPEN_DISPOSITION_SAME_VIEW"
                  : "CHATGPT_GLOBAL_SEARCH_OPEN_DISPOSITION_MODAL"),
            })
        },
        mz: function (e) {
          return e.watch((e) => {
            if (!f(e)) return
            let { data: t, isPending: r, isFetching: i, isError: l, hasNextPage: s } = e.get(_.i3),
              o = t?.pages.at(-1),
              I = o?.search
            if (
              null == I ||
              r ||
              i ||
              l ||
              s ||
              o?.cursor != null ||
              (0, c.I9)(t?.pages) ||
              e.get(_.PP)?.length !== 0 ||
              e.get(_.q3)?.length !== 0
            )
              return
            let { emptyQueries: p } = e.get(y, null)
            p.has(I.searchQueryId) ||
              (p.add(I.searchQueryId),
              (0, d.yy)(e, a.oq, {
                ...e.get(u.Vu),
                searchQueryId: I.searchQueryId,
                visibleItemCount: (0, n.PZ)(0),
                emptyReason: "CHATGPT_FILE_LIBRARY_EMPTY_REASON_QUERY_NO_MATCH",
              }))
          })
        },
        pF: function (e, t, r) {
          if ("search" in t && null != t.search && "u" > typeof IntersectionObserver)
            return (0, o.D)(r, () => {
              let r = I(e, t)
              if (null == r) return
              let { impressions: a } = e.get(y, null),
                n = JSON.stringify(r)
              a.has(n) || (a.add(n), (0, d.yy)(e, i.ln, r))
            })
        },
      },
    )
  },
  vq5I: function (e, t, r) {
    var a = r("iyPS"),
      i = r("eShZ"),
      n = r("UxLW")
    let l = {
      google_drive: "CHATGPT_FILE_LIBRARY_PROVIDER_GOOGLE_DRIVE",
      box: "CHATGPT_FILE_LIBRARY_PROVIDER_BOX",
      dropbox: "CHATGPT_FILE_LIBRARY_PROVIDER_DROPBOX",
      sharepoint: "CHATGPT_FILE_LIBRARY_PROVIDER_SHAREPOINT",
      onedrive: "CHATGPT_FILE_LIBRARY_PROVIDER_ONEDRIVE",
      imanage: void 0,
      native: "CHATGPT_FILE_LIBRARY_PROVIDER_LIBRARY",
      native_shared: "CHATGPT_FILE_LIBRARY_PROVIDER_LIBRARY",
    }
    r.d(
      t,
      {},
      {
        Pw: function (e) {
          if (e?.startsWith("external-onedrive:") === !0) return "CHATGPT_FILE_LIBRARY_PROVIDER_ONEDRIVE"
          let t = (0, n.AG)(e) ?? "native"
          return "unknown" === t ? void 0 : l[t]
        },
        QJ: function (e, t = "operation") {
          let r = "operation" === t
          if (!(e instanceof i.FetchError) && !(r && e instanceof a.O)) return
          let n = e instanceof i.FetchError ? (e.responseStatus ?? void 0) : e.httpStatus,
            l =
              e instanceof i.FetchError
                ? "network" === e.errorKind || (!r && null == n)
                : "request_transport" === e.errorDomain || "blob_transport" === e.errorDomain,
            s = null != e.errorCode && /^[a-z0-9_-]{1,64}$/i.test(e.errorCode) ? e.errorCode : void 0,
            o = s?.toLowerCase(),
            d = r ? o : void 0
          return {
            type: l
              ? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_NETWORK_ERROR"
              : "empty-trash" !== t && (507 === n || o?.includes("storage_limit") || o?.includes("quota"))
                ? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_STORAGE_LIMIT"
                : "empty-trash" !== t &&
                    (404 === n ||
                      o?.includes("missing_library_file") ||
                      o?.includes("library_file_not_found") ||
                      "file_not_found" === o ||
                      "file_expired" === o)
                  ? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_MISSING_LIBRARY_FILE"
                  : 408 === n || 504 === n || "file_timed_out" === d
                    ? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_TIMEOUT"
                    : 401 === n || 403 === n || "permission_error" === d
                      ? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_AUTH_ERROR"
                      : 429 === n || "throttled" === d
                        ? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_RATE_LIMITED"
                        : null != n && n >= 500
                          ? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_SERVER_ERROR"
                          : null != n && n >= 400
                            ? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_BAD_REQUEST"
                            : "CHATGPT_FILE_LIBRARY_ERROR_TYPE_INVALID_RESPONSE",
            code: s,
            httpStatus: r || (!l && null != n && Number.isInteger(n) && n >= 100 && n <= 599) ? n : void 0,
          }
        },
        TP: l,
      },
    )
  },
  J0RG: function (e, t, r) {
    var a = r("UxLW"),
      i = r("zHp1"),
      n = r("bnxy"),
      l = r("vvmK")
    async function s(e, t, r, a) {
      let n = await (0, l.n$)(e, { browserLibraryFileId: e.browserLibraryFileId, showInline: !0, signal: t })
      if (n.libraryFileState?.status === "trashed") throw Error("Library file is no longer available")
      return (0, i.jE)(n, t, r, a)
    }
    async function o(e, t) {
      return new Uint8Array(await (await s(e, t)).arrayBuffer())
    }
    function d(e) {
      return (0, n.Q0)(e.file_name) || e.file_name
    }
    function u(e, t) {
      let r = document.createElement("a")
      ;((r.href = e), (r.download = t), (r.rel = "noopener"), document.body.appendChild(r), r.click(), r.remove())
    }
    r.d(
      t,
      {},
      {
        Fb: o,
        Lo: async function (e, t) {
          return new TextDecoder().decode(await o(e, t))
        },
        cw: async function (e) {
          let t = null != e.provider || null != (0, a.AG)(e.file_id) ? await (0, l.aI)(e) : e,
            r = await (0, l.n$)(t, { browserLibraryFileId: e.browserLibraryFileId })
          if (null == r.requestHeaders) return void u(r.downloadUrl, d(t))
          let n = URL.createObjectURL(await (0, i.jE)(r))
          ;(u(n, d(t)), window.setTimeout(() => URL.revokeObjectURL(n), 0))
        },
        f: s,
      },
    )
  },
  jrp4: function (e, t, r) {
    var a = r("NFGs"),
      i = r.n(a),
      n = r("fo2r"),
      l = r("SQbA"),
      s = r("QGkM"),
      o = r("svjy"),
      d = r("OWtl"),
      u = r("uNsz"),
      c = r("rFad")
    let _ = (0, n.vU)(d.u, s.cf),
      y = (0, n.i1)(d.u, (e, { get: t }) => {
        let r = (0, u.K$)(e) ? (0, u.h5)(e) : null,
          a =
            null == r
              ? void 0
              : i()(
                  [t(l.ry, r, { enabled: !1 }).data, t(_, r, { enabled: !1 }).data],
                  (e) => e && Date.parse(e.updated_at),
                )
        return null != a && (null == e.node.updated_at || Date.parse(a.updated_at) >= Date.parse(e.node.updated_at))
          ? a.title
          : (0, c.Qs)(e, t(o.g))
      })
    r.d(t, {}, { g: y })
  },
  RZZB: function (e, t, r) {
    r.d(t, { Vs: () => E, WK: () => g, xD: () => A })
    var a = r("alUj"),
      i = r("fo2r"),
      n = r("Uokk"),
      l = r("SPnB"),
      s = r("SGsN"),
      o = r("NRR1"),
      d = r("OWtl"),
      u = r("niyd"),
      c = r("on57"),
      _ = r("bVeK"),
      y = r("RNul"),
      f = r("dClc")
    function I(e) {
      let t,
        r,
        i,
        n,
        l,
        s,
        o,
        d,
        I,
        p,
        g,
        E,
        A = (0, u.c)(32),
        { completed: T, pendingTitle: m, successTitle: h, testId: v, onClose: R } = e
      ;(A[0] !== T ? ((t = !T && (0, a.jsx)(y.y, { className: "icon-sm" })), (A[0] = T), (A[1] = t)) : (t = A[1]),
        A[2] !== t
          ? ((r = (0, a.jsx)("span", {
              className: "col-start-1 row-start-1 flex items-center justify-center",
              children: t,
            })),
            (A[2] = t),
            (A[3] = r))
          : (r = A[3]))
      let b = T ? "opacity-100" : "opacity-0"
      ;(A[4] !== b
        ? ((i = (0, c.A)(
            "col-start-1 row-start-1 flex items-center justify-center text-success transition-opacity duration-basic motion-reduce:transition-none",
            b,
          )),
          (A[4] = b),
          (A[5] = i))
        : (i = A[5]),
        A[6] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, a.jsx)(_.ALZ, {})), (A[6] = n)) : (n = A[6]),
        A[7] !== i ? ((l = (0, a.jsx)("span", { className: i, children: n })), (A[7] = i), (A[8] = l)) : (l = A[8]),
        A[9] !== r || A[10] !== l
          ? ((s = (0, a.jsxs)("span", {
              className: "grid place-items-center leading-none",
              "aria-hidden": "true",
              children: [r, l],
            })),
            (A[9] = r),
            (A[10] = l),
            (A[11] = s))
          : (s = A[11]))
      let C = T ? "opacity-0" : "opacity-100"
      ;(A[12] !== C
        ? ((o = (0, c.A)("col-start-1 row-start-1 transition-opacity duration-basic motion-reduce:transition-none", C)),
          (A[12] = C),
          (A[13] = o))
        : (o = A[13]),
        A[14] !== T || A[15] !== m || A[16] !== o
          ? ((d = (0, a.jsx)("span", {
              className: o,
              "aria-hidden": T,
              role: "status",
              "aria-atomic": "true",
              children: m,
            })),
            (A[14] = T),
            (A[15] = m),
            (A[16] = o),
            (A[17] = d))
          : (d = A[17]))
      let L = T ? "opacity-100" : "opacity-0"
      A[18] !== L
        ? ((I = (0, c.A)("col-start-1 row-start-1 transition-opacity duration-basic motion-reduce:transition-none", L)),
          (A[18] = L),
          (A[19] = I))
        : (I = A[19])
      let P = !T
      return (
        A[20] !== h || A[21] !== I || A[22] !== P
          ? ((p = (0, a.jsx)("span", {
              className: I,
              "aria-hidden": P,
              role: "status",
              "aria-atomic": "true",
              children: h,
            })),
            (A[20] = h),
            (A[21] = I),
            (A[22] = P),
            (A[23] = p))
          : (p = A[23]),
        A[24] !== d || A[25] !== p
          ? ((g = (0, a.jsxs)("span", { className: "grid min-w-0 select-none", children: [d, p] })),
            (A[24] = d),
            (A[25] = p),
            (A[26] = g))
          : (g = A[26]),
        A[27] !== R || A[28] !== g || A[29] !== s || A[30] !== v
          ? ((E = (0, a.jsx)(f.T, { level: "info", onClose: R, testId: v, leading: s, title: g })),
            (A[27] = R),
            (A[28] = g),
            (A[29] = s),
            (A[30] = v),
            (A[31] = E))
          : (E = A[31]),
        E
      )
    }
    function p(e) {
      let t,
        r = (0, u.c)(4),
        { state$: n, testId: l, onClose: s } = e,
        o = (0, i.Ul)(n)
      return (
        r[0] !== s || r[1] !== o || r[2] !== l
          ? ((t = (0, a.jsx)(I, { ...o, testId: l, onClose: s })), (r[0] = s), (r[1] = o), (r[2] = l), (r[3] = t))
          : (t = r[3]),
        t
      )
    }
    function g(e, t, r) {
      let n,
        u,
        c = (0, i.vP)(d.u, { ...t, completed: !1 }),
        _ = e.get(l.chatGptAuthenticatedAccountId$),
        y = e.get(l.chatGptAuthenticatedUserId$),
        f = e.get(o.DO),
        I = !1,
        g = e
          .get(s.Id)
          .custom({
            duration: 1 / 0,
            onRemove: E,
            content: ({ close: e }) => (0, a.jsx)(p, { state$: c, testId: r, onClose: e }),
          })
      function E() {
        I || ((I = !0), clearTimeout(n), u?.())
      }
      function A() {
        I || (E(), g.close())
      }
      return (
        (u = e.watch(({ get: e }) => {
          ;(e(l.chatGptAuthenticatedAccountId$) !== _ ||
            e(l.chatGptAuthenticatedUserId$) !== y ||
            (null != f && e(o.DO) !== f)) &&
            A()
        })),
        I && u(),
        {
          close: A,
          complete: (r = t) => {
            I || e.get(c).completed || (e.set(c, { ...r, completed: !0 }), (n = setTimeout(A, 5e3)))
          },
        }
      )
    }
    function E(e, t) {
      return g(
        e,
        "page" === t
          ? {
              pendingTitle: (0, a.jsx)(n.A, {
                id: "libraryNext.trash.restoringPage",
                defaultMessage: "Restoring page\u2026",
              }),
              successTitle: (0, a.jsx)(n.A, { id: "libraryNext.trash.pageRestored", defaultMessage: "Page restored" }),
            }
          : {
              pendingTitle: (0, a.jsx)(n.A, {
                id: "libraryNext.trash.restoringFile",
                defaultMessage: "Restoring file\u2026",
              }),
              successTitle: (0, a.jsx)(n.A, { id: "libraryNext.trash.fileRestored", defaultMessage: "File restored" }),
            },
        "library-trash-action-toast",
      )
    }
    function A(e) {
      return g(
        e,
        {
          pendingTitle: (0, a.jsx)(n.A, {
            id: "libraryNext.trash.restoringSpace",
            defaultMessage: "Restoring space\u2026",
          }),
          successTitle: (0, a.jsx)(n.A, { id: "libraryNext.trash.spaceRestored", defaultMessage: "Space restored" }),
        },
        "library-trash-action-toast",
      )
    }
  },
  gc8z: function (e, t, r) {
    var a = r("hlkZ")
    r.d(
      t,
      {},
      {
        V: async function (e, t) {
          e.query.invalidate(a.VB, t, { refetchType: "none" })
          let r = [e.query.fetch(a.VB, t)]
          ;(null != e.queryClient.getQueryState(e.query.getOptions(a.QE, t).queryKey) &&
            (e.query.invalidate(a.QE, t, { refetchType: "none" }), r.push(e.query.fetch(a.QE, t))),
            await Promise.allSettled(r))
        },
      },
    )
  },
  GbEU: function (e, t, r) {
    var a = r("fo2r"),
      i = r("ASxG"),
      n = r("SPnB"),
      l = r("OWtl"),
      s = r("Nwp9"),
      o = r("NRR1")
    let d = i.Ikc({
        id: i.YjP(),
        accountId: i.YjP(),
        userId: i.YjP().nullable(),
        spaceId: i.YjP(),
        rootPageId: i.YjP(),
        archivedAt: i.YjP(),
        submittedAt: i.aig(),
      }),
      u = (0, s.m3)("spaces-pending-deletions-v1", [], { coerceStoredValue: (e) => d.array().safeParse(e).data ?? [] }),
      c = (0, a.un)(l.u, ({ get: e }) => {
        let t = e(o.DO),
          r = e(n.chatGptAuthenticatedUserId$)
        return e(u).filter((e) => e.accountId === t && e.userId === r)
      })
    r.d(
      t,
      {},
      {
        Uu: c,
        _0: function (e, t) {
          return !!e.get(u).some((e) => e.id === t) && (e.set(u, (e) => e.filter((e) => e.id !== t)), !0)
        },
        o6: function (e, t) {
          e.set(u, (e) => [
            ...e.filter(
              (e) =>
                e.accountId !== t.accountId ||
                e.userId !== t.userId ||
                e.spaceId !== t.spaceId ||
                e.rootPageId !== t.rootPageId ||
                e.archivedAt !== t.archivedAt,
            ),
            { ...t, id: crypto.randomUUID(), submittedAt: Date.now() },
          ])
        },
      },
    )
  },
  id8s: function (e, t, r) {
    r.d(t, { e: () => p.eA, x: () => g })
    var a = r("PFjh"),
      i = r("SPnB"),
      n = r("cU41"),
      l = r("jU86"),
      s = r("eShZ"),
      o = r("MCKR"),
      d = r("PVyj"),
      u = r("PcMx"),
      c = r("DHW4"),
      _ = r("qDGc"),
      y = r("GbEU"),
      f = r("vlYr"),
      I = r("hlkZ"),
      p = r("uCTD")
    async function g(e, t, r, E = "page", A, T) {
      let m = e.value.accountId,
        h = e.value.userId ?? null
      if (e.get(I.DO) !== m || e.get(i.chatGptAuthenticatedUserId$) !== h) throw Error("Trash account changed")
      if ("restore" === r && "page" === E) {
        let r = e.get(_.j, { accountId: m, userId: h }).find((e) => e.pageId === t && e.archivedAt === A)
        if (null != r) return void T?.(r.confirmation.promise)
      }
      let v = (0, I.hI)(e, m, h),
        { signal: R } = v,
        b =
          "restore" === r && "page" === E
            ? (0, c.r)((0, a.dj)(e), {
                action: "restore_page",
                documentType: "unknown",
                completionMilestone: "content_usable",
              })
            : void 0,
        C = e.get(d.aP, { accountId: m, userId: h }),
        L = C.filter((e) => (null == e.spaceId ? "page" : "space") === E && e.id === t),
        P = "space" === E && "restore" === r ? (0, f.mD)(e.get(f.Ih), t, A) : void 0
      try {
        if (null == P) {
          let a = await (async function (e, t, r, a) {
            for (let i = 0; ; i += 1) {
              r.throwIfAborted()
              try {
                return await a()
              } catch (a) {
                if ("deleteForever" === e) throw u.F.from(a, t) ?? a
                if (i >= 2 || !(a instanceof s.FetchError) || 409 !== a.status || !0 !== a.retryable) throw a
                ;(r.throwIfAborted(),
                  await new Promise((e) => {
                    let t = () => {
                        ;(clearTimeout(a), r.removeEventListener("abort", t), e())
                      },
                      a = setTimeout(t, 500 * 2 ** i)
                    r.addEventListener("abort", t, { once: !0 })
                  }))
              }
            }
          })(r, E, R, async () => {
            let a = e.get(l.c7)
            if ("space" === E && "restore" === r) {
              let r = await a.safePost("/spaces/{space_id}/restore", {
                parameters: { path: { space_id: t }, query: { archived_at: A ?? void 0 } },
                additionalHeaders: { Prefer: "respond-async" },
                signal: R,
                expectedErrorStatuses: [409],
              })
              ;(R.throwIfAborted(),
                null != r &&
                  "operation_id" in r &&
                  ((P = {
                    accountId: m,
                    userId: h,
                    spaceId: t,
                    archivedAt: r.archived_at,
                    operationId: r.operation_id,
                  }),
                  (0, f.yx)(e, P)))
            } else if ("space" === E) {
              if (e.get(f.Ih).some((e) => e.spaceId === t && (null == A || e.archivedAt === A)))
                throw Error("Space restore in progress")
              if (null == A) throw Error("Space archive confirmation is missing")
              let r = {
                  parameters: { path: { space_id: t }, query: { archived_at: A } },
                  signal: R,
                  retry: !1,
                  expectedErrorStatuses: [409, 429],
                },
                i = await a
                  .safePost("/spaces/{space_id}/delete-forever/confirmed", {
                    ...r,
                    expectedErrorStatuses: [404, ...r.expectedErrorStatuses],
                  })
                  .catch(async (e) => {
                    if (
                      !(e instanceof s.FetchError) ||
                      404 !== e.status ||
                      null != e.errorCode ||
                      !/^\s*\{\s*"detail"\s*:\s*"Not Found"\s*\}\s*$/.test(e.message)
                    )
                      throw e
                    ;(R.throwIfAborted(),
                      await a.safeDelete("/spaces/{space_id}/delete-forever", {
                        ...r,
                        expectedErrorStatuses: [...r.expectedErrorStatuses],
                      }))
                  })
              if (i?.root_page_id != null)
                return (
                  (0, y.o6)(e, { accountId: m, userId: h, spaceId: t, rootPageId: i.root_page_id, archivedAt: A }),
                  R.throwIfAborted(),
                  "scheduled"
                )
            } else if ("restore" === r)
              await a.safePost("/pages/{page_id}/restore", {
                parameters: { path: { page_id: t } },
                signal: R,
                expectedErrorStatuses: [409],
              })
            else {
              if (null == A) throw Error("Missing Page archive timestamp")
              await a.safeDelete("/pages/{page_id}/delete-forever", {
                parameters: { path: { page_id: t }, query: { archived_at: A } },
                signal: R,
                retry: !1,
                expectedErrorStatuses: [409, 429],
              })
            }
          })
          if ("scheduled" === a) return a
        }
        if ((R.throwIfAborted(), null != P)) return void (await (0, f.nU)(e, P, R))
        if ((b?.milestone("operation_accepted"), "restore" === r && "space" === E))
          return void (await (0, p.Tr)(e, { accountId: m, userId: h }, t, L, R))
        if ("restore" === r && "page" === E) {
          ;(0, o.t9)(e, { accountId: m, userId: h }, C, new Set([t]))
          let r = (0, _.k)(e, { accountId: m, userId: h }, { pageId: t, archivedAt: A })
          T?.(r)
        }
        ;(e.set(d.aP, { accountId: m, userId: h }, (e) => e.filter((e) => !L.includes(e))),
          ("restore" !== r || "page" !== E) &&
            (await (0, n.Y9)(e.queryClient, { accountId: m, userId: h }, new Set([`${E}:${t}`]))),
          R.throwIfAborted(),
          "restore" === r && (0, p.l5)(e, { accountId: m, userId: h }, t, L))
      } catch (e) {
        throw (b?.finish(R.aborted ? "unobserved" : "failure"), e)
      } finally {
        ;(b?.dispose(), v.stop())
      }
    }
  },
  uCTD: function (e, t, r) {
    var a = r("cU41"),
      i = r("eShZ"),
      n = r("PVyj"),
      l = r("gc8z"),
      s = r("kYNN"),
      o = r("hlkZ")
    function d(e, { accountId: t, userId: r }, a) {
      c(e)
      let i = ["library-api", t, r, "browse"]
      e.queryClient.invalidateQueries({ queryKey: a ? i : [...i, { deleted: !0 }] })
    }
    function u(e, { accountId: t, userId: r }, a, n) {
      let s = []
      for (let { queryKey: o, state: d } of e.queryClient.getQueryCache().findAll({ queryKey: ["space", "page", t] })) {
        if ("ancestry" !== o[4] || o[5] !== r || "string" != typeof o[3]) continue
        let t = o[3],
          u = e.queryClient.getQueryData(o)?.metadata
        ;(t === a ||
          n.some((e) => e.pageIds.has(t)) ||
          u?.access.can_read === !1 ||
          u?.deleted_at != null ||
          (d.error instanceof i.FetchError && [403, 404, 410].includes(d.error.status))) &&
          s.push((0, l.V)(e, t))
      }
      Promise.allSettled(s)
    }
    function c(e) {
      Promise.allSettled([e.query.invalidate(o.sK), (0, o.q1)(e)])
    }
    r.d(
      t,
      {},
      {
        Tr: async function (e, t, r, i, l) {
          var c, _, y, f
          ;(l.throwIfAborted(),
            (0, s.xk)(e, r),
            e.set(n.aP, t, (e) => e.filter((e) => !i.includes(e))),
            await (0, a.Y9)(e.queryClient, t, new Set([`space:${r}`])),
            l.throwIfAborted(),
            Promise.allSettled(
              ((c = e),
              (_ = r),
              (y = t.accountId),
              (f = t.userId),
              [
                c.queryClient.resetQueries({ queryKey: ["space", "detail-v2", f, y, _] }),
                c.queryClient.resetQueries({ queryKey: c.query.getOptions(o.ZQ, _).queryKey, exact: !0 }),
                c.queryClient.resetQueries({ queryKey: c.query.getOptions(o.l, _).queryKey, exact: !0 }),
              ]),
            ),
            u(e, t, r, i),
            d(e, t, !0))
        },
        eA: c,
        j$: d,
        l5: u,
      },
    )
  },
}
//# sourceMappingURL=6085.821d895879.js.map
