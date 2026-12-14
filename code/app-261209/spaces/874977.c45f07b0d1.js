export const __rspack_esm_ids = [874977]
export const __webpack_modules__ = {
  VbOM(e, t, a) {
    var r = a("QcW8")
    a.d(t, {}, { c: { kind: "content-chat", durableRoute: { version: 1 }, isAvailable: (e) => e.get(r.dX) || !1 } })
  },
  Btxs(e, t, a) {
    var r = a("fo2r"),
      n = a("PFjh"),
      i = a("SPnB"),
      o = a("lVIb"),
      l = a("cU41"),
      s = a("PzpM"),
      c = a("e1xH"),
      d = a("DHW4"),
      u = a("fVTg"),
      p = a("MvVt"),
      g = a("fJPN"),
      h = a("Wbls"),
      f = a("hlkZ"),
      m = a("JcZO"),
      v = a("OWtl"),
      y = a("WFY2"),
      b = a("gTGF"),
      w = a("yrMs"),
      _ = a("MCKR"),
      I = a("PVyj")
    let S = (0, r.aP)(v.u, ({ scope: e }) => ({
      mutationFn: async (t) => {
        let a,
          r = e.get(f.DO),
          v = e.get(i.chatGptAuthenticatedUserId$)
        if (!e.get(c.pagesEnabled$) || null == r) throw Error("pages_disabled")
        let S = { accountId: r, userId: v },
          M = () => e.get(f.DO) === r && e.get(i.chatGptAuthenticatedUserId$) === v && e.get(c.pagesEnabled$),
          x =
            "space" === t.kind
              ? (e.query.getData(f.sK)?.items.find((e) => e.id === t.id) ??
                e.query.getData(f.ZQ, t.id) ??
                e.query.getData(f.l, t.id)?.space)
              : void 0,
          A = (0, b.x3)(e, r, v),
          P = "page" === t.kind ? A.find((e) => e.page_id === t.id) : void 0,
          k =
            "page" === t.kind
              ? (0, d.r)((0, n.dj)(e), {
                  action: "archive_page",
                  documentType: (0, u.v)(P),
                  completionMilestone: "ui_confirmed",
                })
              : void 0,
          C = new Set()
        "page" === t.kind ? C.add(t.id) : null != x && C.add(x.root_page_id)
        let j = "page" === t.kind ? e.get(_.Wz, "search") : void 0,
          T = {
            id: t.id,
            committed: !1,
            search: "page" === t.kind ? new AbortController() : void 0,
            spaceId: "space" === t.kind ? t.id : void 0,
            pageIds: C,
            listing: "space" === t.kind ? { kind: "spaces" } : void 0,
          }
        P?.parent != null && "page_id" in P.parent
          ? (T.listing = { kind: "children", id: P.parent.page_id })
          : null != P && null == P.drive_space_id && (T.listing = { kind: "pages" })
        let q = { ...T, pageIds: (0, I.p9)(A, [T]) },
          E = "page" === t.kind && null != q.search && null != j ? AbortSignal.any([j, q.search.signal]) : j
        e.set(I.aP, S, (e) => [...e, q])
        let D = q.pageIds,
          O = !1,
          R = !1,
          U = !1,
          F = q.pageIds,
          N = (0, f.hI)(e, r, v),
          W = null == j ? N.signal : AbortSignal.any([N.signal, j])
        try {
          if ("space" === t.kind) await (0, w.vY)(e, S, t.id, W, t.recovery)
          else {
            let n = await (0, w.NW)(e, S, t.id, W, t.operationId, t.pageTitle ?? P?.title)
            if ("scheduled" === n) return M() && !W.aborted ? { outcome: "scheduled" } : void 0
            ;((a = n),
              (F = new Set([...q.pageIds, ...(0, I.p9)((0, b.x3)(e, r, v), [q])])),
              (U = !0),
              (D = new Set([t.id])))
          }
          if (
            ((O = !0),
            "archived" !== a && k?.milestone("operation_committed"),
            ("page" === t.kind && W.aborted) || !M() || !e.get(I.aP, S).includes(q))
          )
            return
          "space" === t.kind && (0, s.WF)(e, t.id)
          let n = U ? new Set([t.id]) : (0, I.p9)((0, b.x3)(e, r, v), [q])
          if (
            ((D = n),
            await Promise.all([
              e.query.cancel(f.sK),
              e.query.cancel(f.B9),
              (0, o.JE)(e, S, n, { owner: E }),
              (0, l.Y9)(
                e.queryClient,
                S,
                new Set("page" === t.kind || x?.backing_type === "drive" ? [...n].map((e) => `page:${e}`) : []),
                { includeTrash: "page" !== t.kind, owner: E },
              ),
            ]),
            ("page" === t.kind && W.aborted) || !M() || !e.get(I.aP, S).includes(q))
          )
            return
          ;("space" === t.kind && (0, h.ex)(e, r, n),
            (0, g.qV)(e, S, (e) => (null == e.file && n.has(e.id) ? null : e))?.catch((e) => {
              y.v.error("Failed to remove archived Spaces Recents", { safe: {}, sensitive: { error: e } })
            }),
            (0, p.nL)(e, n),
            (0, m.Us)(e, n),
            "page" === t.kind
              ? ((0, f.WZ)(e, t.id, !1),
                (0, f._x)(e, [t.id], r, { pauseHomeSearch: !1, includeDescendants: !1, owner: E }))
              : ((0, f.ud)(e, t.id, r, x),
                (0, f.RW)(e, t.id, !1),
                e.query.setData(f.sK, (e) => (null == e ? e : { ...e, items: e.items.filter((e) => e.id !== t.id) }))))
          let i = {
            queryKey: ["space", "drive-page-search", r],
            predicate: ({ queryKey: e }) => e[4] === v && (e[3] === x?.id || e[3] === P?.drive_space_id),
          }
          ;(e.queryClient.cancelQueries(i).catch(() => {}),
            e.queryClient.setQueriesData(i, (e) =>
              null == e ? e : { ...e, items: e.items.filter((e) => !n.has(e.page_id)) },
            ))
          let c = {
            queryKey: ["space", "home-page-search", r, v],
            predicate: ({ queryKey: e }) => null == e[5] || e[5] === x?.id || e[5] === P?.drive_space_id,
          }
          return (
            e.queryClient.cancelQueries(c).catch(() => {}),
            e.queryClient.setQueriesData(c, (e) =>
              null == e
                ? e
                : { ...e, pages: e.pages.map((e) => ({ ...e, items: e.items.filter((e) => !n.has(e.page_id)) })) },
            ),
            (R = !0),
            "page" === t.kind
              ? (0, b.rG)(e, S)
              : Promise.allSettled([
                  e.query.invalidate(f.sK),
                  e.queryClient.invalidateQueries({ queryKey: ["library-api", r, v, "browse"] }),
                  ...(null == x ? [(0, f.q1)(e)] : []),
                ]),
            { outcome: a ?? "completed" }
          )
        } catch (a) {
          if ((k?.finish(W.aborted ? "unobserved" : "failure"), j?.aborted)) return
          throw ("space" === t.kind && M() && e.query.invalidate(f.sK).catch(() => {}), a)
        } finally {
          if ((k?.dispose(), N.stop(), O && !j?.aborted)) {
            let n = {
              ...q,
              committed: !0,
              includeDescendants: !U,
              listing: R ? q.listing : void 0,
              pageIds: D,
              candidatePageIds: "page" === t.kind ? F : void 0,
            }
            ;(e.set(I.aP, S, (e) => e.map((e) => (e === q ? n : e))),
              "page" === t.kind && "completed" === a && M() && null != n.search && (0, b.d_)(e, S, t.id, F, n.search),
              null != j &&
                null != n.search &&
                e.get(I.aP, S).includes(n) &&
                ((0, h.ex)(e, r, n.pageIds), (0, _.KR)(e, S, n.search, n.pageIds, j)))
          } else O || j?.aborted || e.set(I.aP, S, (e) => e.filter((e) => e !== q))
        }
      },
    }))
    a.d(t, {}, { z: S })
  },
  yrMs(e, t, a) {
    var r = a("S9iZ"),
      n = a("fo2r"),
      i = a("meUz"),
      o = a("ASxG"),
      l = a("SPnB"),
      s = a("OWtl"),
      c = a("kpIY"),
      d = a("Nwp9"),
      u = a("kK7d"),
      p = a("eShZ"),
      g = a("NRR1"),
      h = a("PzpM"),
      f = a("PcMx"),
      m = a("gTGF"),
      v = a("jmyB")
    class y extends Error {
      constructor() {
        super("page_archive_unconfirmed")
      }
    }
    class b extends Error {
      operationId
      canRetry
      constructor(e, t = !1) {
        ;(super("space_archive_unconfirmed"), (this.operationId = e), (this.canRetry = t))
      }
    }
    let w = (0, n.vU)(s.u, (e, { scope: t }) => ({
        queryKey: ["pending-space-archive-status", e],
        queryFn: async ({ signal: a }) => {
          let { accountId: r, userId: n } = e,
            i = (0, g.hI)(t, r, n),
            o = AbortSignal.any([a, i.signal])
          try {
            return await D(e, o, () => {
              ;((0, h.WF)(t, e.spaceId), t.queryClient.invalidateQueries({ queryKey: ["library-api", r, n, "browse"] }))
            })
          } finally {
            i.stop()
          }
        },
        refetchInterval: (t) =>
          "attemptId" in e && "success" === t.state.status && t.state.data?.status === "superseded" && 5e3,
        refetchOnMount: "always",
        staleTime: 0,
        retry: !1,
      })),
      _ = "page-archive-operations-v1",
      I = o.Ikc({
        accountId: o.YjP(),
        userId: o.YjP().nullable(),
        pageId: o.YjP(),
        operationId: o.YjP(),
        pageTitle: o.YjP().nullable().optional(),
      }),
      S = o.g1P(o.YjP(), I).catch({}),
      M = (0, d.m3)(_, S.parse(void 0), { coerceStoredValue: (e) => S.parse(e) }),
      x = (0, n.un)(s.u, ({ get: e }) => {
        let t = e(g.DO),
          a = e(l.chatGptAuthenticatedUserId$)
        return Object.values(e(M)).filter((e) => e.accountId === t && e.userId === a)
      })
    function A({ accountId: e, userId: t, pageId: a }) {
      return JSON.stringify([e, t, a])
    }
    function P(e) {
      ;(0, c.EG)(_, { entries: { [A(e)]: { delete: !0, expectedValue: e } } })
    }
    function k(e, t, a) {
      let r = AbortSignal.any([a, AbortSignal.timeout(8e3)])
      return (0, i._qC)(
        u.CodexRequest.safeGet("/pages/{page_id}/archive-status", {
          parameters: { path: { page_id: e }, query: { operation_id: t } },
          signal: r,
          retry: !1,
        }),
        r,
      )
    }
    let C = (0, n.vU)(s.u, (e, { scope: t }) => ({
      queryKey: ["pending-page-archive-status", e],
      queryFn: async ({ signal: a }) => {
        let { accountId: r, userId: n, pageId: i, operationId: o } = e,
          l = (0, g.hI)(t, r, n),
          s = AbortSignal.any([a, l.signal])
        try {
          let a = await k(i, o, s)
          if ((s.throwIfAborted(), a.operation_id !== o)) throw new y()
          if ("archiving" === a.status) (0, m.Hw)(t, e)
          else if ("completed" === a.status) (await (0, m.zm)(t, e, s), s.throwIfAborted(), P(e))
          else {
            let r = (0, m.Xn)(t, e)
            "superseded" === a.status || "expired" === a.status ? (P(e), (0, m.rG)(t, e)) : r && (0, m.rG)(t, e)
          }
          return a
        } catch (a) {
          throw (s.throwIfAborted(), R(a) && !T(a) && (0, m.Xn)(t, e) && (0, m.rG)(t, e), a)
        } finally {
          l.stop()
        }
      },
      refetchInterval: (e) =>
        !!(e.state.data?.status === "archiving" && (!R(e.state.error) || T(e.state.error))) && 5e3,
      refetchOnMount: "always",
      staleTime: 0,
      retry: !1,
    }))
    async function j(e, t) {
      let a = new AbortController(),
        r = AbortSignal.any([t, a.signal]),
        n = setTimeout(() => a.abort(), 6e3)
      try {
        for (let t = 0; t < 3; t += 1) {
          let a
          try {
            for (let t = 0; t < 2; t += 1) {
              r.throwIfAborted()
              let t = await (0, i._qC)(
                u.CodexRequest.safeGet("/pages/archived", {
                  parameters: { query: { cursor: a, limit: 50 } },
                  signal: r,
                  retry: !1,
                }),
                r,
              )
              if ((r.throwIfAborted(), t.items.some((t) => t.page_id === e))) return !0
              if (((a = t.next_cursor ?? void 0), null == a)) break
            }
          } catch (e) {
            if (!E(e)) break
          }
          if (t < 2) {
            let e
            try {
              await (0, i._qC)(
                new Promise((t) => {
                  e = setTimeout(t, 500)
                }),
                r,
              )
            } finally {
              clearTimeout(e)
            }
          }
        }
      } catch {
      } finally {
        clearTimeout(n)
      }
      return (t.throwIfAborted(), !1)
    }
    function T(e) {
      return (
        e instanceof p.FetchError &&
        404 === e.status &&
        null == e.errorCode &&
        /^\s*\{\s*"detail"\s*:\s*"Not Found"\s*\}\s*$/.test(e.message)
      )
    }
    async function q(e, t) {
      let a = AbortSignal.any([t, AbortSignal.timeout(3e4)])
      a.throwIfAborted()
      let r = !1
      try {
        ;(await (0, i._qC)(
          u.CodexRequest.safePost("/pages/{page_id}/archive", {
            parameters: { path: { page_id: e } },
            signal: a,
            retry: !1,
          }),
          a,
        ),
          (r = !0))
      } catch (a) {
        t.throwIfAborted()
        let e = f.F.from(a, "page")
        if (null != e) throw e
        if (
          !(a instanceof Error && "TimeoutError" === a.name) &&
          !E(a) &&
          !(a instanceof p.FetchError && 404 === a.status)
        )
          throw a
      }
      if (await j(e, t)) return "archived"
      if (r) return "scheduled"
      throw new y()
    }
    function E(e) {
      return (
        e instanceof p.FetchError && ("network" === e.errorKind || [0, 408, 429, 500, 502, 503, 504].includes(e.status))
      )
    }
    async function D(e, t, a) {
      t.throwIfAborted()
      try {
        let r = await u.CodexRequest.safeGet("/spaces/{space_id}/archive-status", {
          parameters: {
            path: { space_id: e.spaceId },
            query: "operationId" in e ? { operation_id: e.operationId } : { attempt_id: e.attemptId },
          },
          signal: t,
          retry: !1,
          expectedErrorStatuses: [403, 404, 410],
        })
        ;(t.throwIfAborted(), "completed" === r.status && a?.())
        let n = "completed" === r.status || "superseded" === r.status || ("failed" === r.status && !1 === r.retryable)
        if ("attemptId" in e && null != r.operation_id && !n) {
          let { accountId: t, userId: a, spaceId: n } = e
          ;((0, v.P)({ accountId: t, userId: a, spaceId: n, operationId: r.operation_id }, !0), (0, v.P)(e, !1))
        } else
          n && ("operationId" in e || null != r.operation_id || Date.now() - e.submittedAt >= 6e4) && (0, v.P)(e, !1)
        return r
      } catch (a) {
        throw (!t.aborted && O(a) && (0, v.P)(e, !1), a)
      }
    }
    function O(e) {
      return e instanceof p.FetchError && 410 === e.status && "space_archive_superseded" === e.errorCode
    }
    function R(e) {
      return e instanceof p.FetchError && [401, 403, 404].includes(e.status)
    }
    a.d(
      t,
      {},
      {
        Aq: y,
        E2: w,
        Eh: x,
        GA: R,
        H3: C,
        NW: async function (e, t, a, r, n, o) {
          let l,
            s,
            d = { ...t, pageId: a },
            g = A(d),
            h = e.get(M)[g],
            v = n ?? h?.operationId
          try {
            l = await k(a, v, r)
          } catch (e) {
            if ((r.throwIfAborted(), null == v && T(e))) return q(a, r)
            throw e
          }
          if ((r.throwIfAborted(), null != v && l.operation_id !== v)) throw new y()
          let b = l.operation_id ?? void 0
          function w() {
            ;(r.throwIfAborted(), null != s && ((0, m.Xn)(e, s), P(s)))
          }
          if (
            (null != b &&
              (s = h?.operationId === b ? h : { ...d, operationId: b, ...(null == o ? {} : { pageTitle: o }) }),
            null != s &&
              null == v &&
              "completed" !== l.status &&
              (0, c.EG)(_, { entries: { [g]: { value: s, createOnly: !0 } } }),
            "ready" === l.status || "failed" === l.status)
          ) {
            let e = AbortSignal.any([r, AbortSignal.timeout(3e4)])
            try {
              let t = await (0, i._qC)(
                u.CodexRequest.safePost("/pages/{page_id}/archive-operation", {
                  parameters: { path: { page_id: a }, query: { operation_id: b } },
                  signal: e,
                  retry: !1,
                }),
                e,
              )
              if ((r.throwIfAborted(), null == t || (t.operation_id ?? void 0) !== b)) throw new y()
              l = t
            } catch (t) {
              if ((r.throwIfAborted(), null == b && T(t))) return q(a, r)
              let e = f.F.from(t, "page")
              if (null != e) throw ("ready" === l.status && null == v && w(), e)
              if (
                !(t instanceof y) &&
                !(t instanceof Error && "TimeoutError" === t.name) &&
                !E(t) &&
                !(t instanceof p.FetchError && [404, 409].includes(t.status))
              )
                throw t
              if (null == b) {
                if (await j(a, r)) return "archived"
                throw new y()
              }
              try {
                if ((l = await k(a, b, r)).operation_id !== b) throw new y()
              } catch {
                throw (r.throwIfAborted(), new y())
              }
            }
          }
          if ("completed" === l.status) return (w(), "completed")
          if ("archiving" === l.status && null != s)
            return (
              await e.query.cancel(C, s),
              r.throwIfAborted(),
              (0, m.Hw)(e, s),
              e.query.setData(C, s, l),
              "scheduled"
            )
          if ("superseded" === l.status) throw (w(), (0, m.rG)(e, t), Error("page_archive_superseded"))
          if (("expired" === l.status && (w(), (0, m.rG)(e, t)), "failed" === l.status || "paused" === l.status))
            throw (null != s && (0, m.Xn)(e, s) && (0, m.rG)(e, t), Error("page_archive_failed"))
          throw new y()
        },
        dn: b,
        sR: T,
        vY: async function (e, t, a, n, o) {
          let l =
            o?.operationId ??
            (await (async function (e, t, a) {
              let r = { path: { space_id: t } }
              a.throwIfAborted()
              let n = { ...e, spaceId: t, attemptId: crypto.randomUUID(), submittedAt: Date.now() }
              ;(0, v.P)(n, !0)
              try {
                let a = await u.CodexRequest.safePost("/spaces/{space_id}/archive", {
                  parameters: { ...r, query: { attempt_id: n.attemptId } },
                  retry: !1,
                })
                return (
                  null != a && (0, v.P)({ ...e, spaceId: t, operationId: a.operation_id }, !0),
                  (0, v.P)(n, !1),
                  a?.operation_id
                )
              } catch (t) {
                let e = f.F.from(t, "space")
                if (null != e) throw ((0, v.P)(n, !1), e)
                if (
                  (t instanceof p.FetchError &&
                    ([401, 403].includes(t.status) || (404 === t.status && "space_not_found" === t.errorCode)) &&
                    (0, v.P)(n, !1),
                  !T(t))
                )
                  throw t
                ;(a.throwIfAborted(), (0, v.P)(n, !1))
                try {
                  await u.CodexRequest.safeDelete("/spaces/{space_id}", { parameters: r, retry: !1 })
                } catch (e) {
                  throw f.F.from(e, "space") ?? e
                }
                return
              }
            })(t, a, n))
          if (null == l) return
          let s = { ...t, spaceId: a, operationId: l }
          if ((n.throwIfAborted(), o?.retry)) {
            try {
              await u.CodexRequest.safePost("/spaces/{space_id}/archive/{operation_id}/retry", {
                parameters: { path: { space_id: a, operation_id: l } },
                signal: n,
                retry: !1,
                expectedErrorStatuses: [403, 404, 410],
              })
            } catch (e) {
              throw (!n.aborted && O(e) && (0, v.P)(s, !1), f.F.from(e, "space") ?? e)
            }
            n.throwIfAborted()
          }
          let c = 0,
            d = new r.$(e.queryClient, {
              queryKey: ["space-archive-status", t.accountId, t.userId, a, l],
              queryFn: async ({ signal: e }) => {
                try {
                  let t = await D(s, AbortSignal.any([n, e]))
                  return ((c = 0), t)
                } catch (e) {
                  throw ((c += 1), e)
                }
              },
              refetchInterval: () => 5e3 * 2 ** Math.min(4, Math.max(0, c - 1)),
              refetchIntervalInBackground: !0,
              refetchOnWindowFocus: !0,
              refetchOnReconnect: !0,
              retry: !1,
              gcTime: 0,
              staleTime: 0,
            }),
            g = (0, i.udX)(),
            h = setTimeout(() => g.resolve("unconfirmed"), 6e4),
            m = d.subscribe(({ data: e, error: t, isFetching: a }) => {
              !a &&
                (null != e && "archiving" !== e.status
                  ? "failed" === e.status && !1 !== e.retryable
                    ? g.resolve(e.retryable ? "retryable" : "unconfirmed")
                    : g.resolve("completed" === e.status ? "completed" : "failed")
                  : O(t)
                    ? g.resolve("failed")
                    : R(t)
                      ? g.resolve("unconfirmed")
                      : c >= 3 && g.resolve("unconfirmed"))
            })
          try {
            let e = await (0, i._qC)(g.promise, n)
            if ((n.throwIfAborted(), "unconfirmed" === e || "retryable" === e)) throw new b(l, "retryable" === e)
            if ("failed" === e) throw Error("Space archive did not complete")
          } finally {
            ;(clearTimeout(h), m())
          }
        },
      },
    )
  },
  AE4U(e, t, a) {
    var r = a("fo2r"),
      n = a("SPnB"),
      i = a("Kwur"),
      o = a("NRR1"),
      l = a("e1xH"),
      s = a("OWtl"),
      c = a("rvFo")
    let d = (0, r.RD)(s.u, ({ get: e, scope: t }) => {
      let a = e(o.DO),
        r = e(n.chatGptAuthenticatedUserId$)
      return {
        queryKey: ["space", "policy", a, r],
        enabled: e(l.pagesEnabled$) && null != a,
        staleTime: 5 * c.D.ONE_MINUTE,
        retry: !1,
        queryFn: async ({ signal: e }) => {
          if (null == a) throw Error("space_account_unavailable")
          let n = (0, o.hI)(t, a, r)
          try {
            return await i.Request.safeGet("/spaces/policy", {
              signal: AbortSignal.any([e, n.signal]),
              expectedErrorStatuses: [404],
            })
          } finally {
            n.stop()
          }
        },
      }
    })
    a.d(t, {}, { R: d })
  },
  jmyB(e, t, a) {
    var r = a("fo2r"),
      n = a("ASxG"),
      i = a("SPnB"),
      o = a("OWtl"),
      l = a("kpIY"),
      s = a("Nwp9"),
      c = a("NRR1")
    let d = n.Ikc({ accountId: n.YjP(), userId: n.YjP().nullable(), spaceId: n.YjP(), operationId: n.YjP() }),
      u = d.omit({ operationId: !0 }).extend({ attemptId: n.YjP(), submittedAt: n.aig() }),
      p = "spaces-pending-archives-v1",
      g = n.g1P(n.YjP(), d).catch({}),
      h = (0, s.m3)(p, g.parse(void 0), { coerceStoredValue: (e) => g.parse(e) }),
      f = "spaces-archive-attempts-v1",
      m = n.g1P(n.YjP(), u).catch({}),
      v = (0, s.m3)(f, m.parse(void 0), { coerceStoredValue: (e) => m.parse(e) }),
      y = (0, r.un)(o.u, ({ get: e }) => {
        let t = e(c.DO),
          a = e(i.chatGptAuthenticatedUserId$)
        return [...Object.values(e(h)), ...Object.values(e(v))].filter((e) => e.accountId === t && e.userId === a)
      })
    a.d(
      t,
      {},
      {
        P: function (e, t) {
          let { accountId: a, userId: r, spaceId: n } = e,
            i = JSON.stringify([a, r, n, "operationId" in e ? e.operationId : e.attemptId])
          ;(0, l.EG)("operationId" in e ? p : f, { entries: { [i]: t ? { value: e } : null } })
        },
        X: y,
      },
    )
  },
  MaNR(e, t, a) {
    var r = a("alUj"),
      n = a("H5Qk"),
      i = a("Uokk"),
      o = a("SGsN"),
      l = a("svjy"),
      s = a("RZZB")
    let c = (0, n.zR)({
      id: "codex.space.page.archiveScheduled",
      defaultMessage: "Moving to Trash. This can take a moment.",
    })
    function d({ documentType: e = "page", pageTitle: t, multiple: a = !1 }) {
      return {
        pendingTitle: (0, r.jsx)(i.A, {
          id: "codex.space.page.archivePendingSelection.byDocumentType",
          defaultMessage:
            "{multiple, select, true {Deleting multiple documents} other {{documentType, select, granola_presentation {{named, select, true {Deleting \u201C{title}\u201D slide} other {Deleting slide}}} granola_workbook {{named, select, true {Deleting \u201C{title}\u201D sheet} other {Deleting sheet}}} other {{named, select, true {Deleting \u201C{title}\u201D page} other {Deleting page}}}}}}",
          values: { documentType: e, multiple: a, named: !!t?.trim(), title: t ?? "" },
        }),
        successTitle: (0, r.jsx)(i.A, {
          id: "codex.space.page.archiveSuccessSelection.byDocumentType",
          defaultMessage:
            "{multiple, select, true {Documents deleted} other {{documentType, select, granola_presentation {{named, select, true {\u201C{title}\u201D slide deleted} other {Slide deleted}}} granola_workbook {{named, select, true {\u201C{title}\u201D sheet deleted} other {Sheet deleted}}} other {{named, select, true {\u201C{title}\u201D page deleted} other {Page deleted}}}}}}",
          values: { documentType: e, multiple: a, named: !!t?.trim(), title: t ?? "" },
        }),
      }
    }
    a.d(
      t,
      {},
      {
        uX: function (e, t = {}) {
          let a = (0, s.WK)(e, d(t), "page-archive-toast")
          return {
            close: a.close,
            scheduled: () => {
              ;(a.close(), e.get(o.Id).info(e.get(l.g).formatMessage(c)))
            },
            complete: (e = t.multiple) => a.complete(d({ ...t, multiple: e })),
          }
        },
      },
    )
  },
  Ob1U(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      i = a("fo2r"),
      o = a("AApV"),
      l = a("To5n"),
      s = a("E8Sp"),
      c = a("dJBt"),
      d = a("OWtl"),
      u = a("hlkZ"),
      p = a("hEJC"),
      g = a("N8b3"),
      h = a("PzpM")
    let f = (0, i.i1)(d.u, ({ pageId: e, spaceId: t }, { get: a }) => {
      if (null == t) return a(u.spacePageCreation$, e)
      let r = a(g.Yn, t)
      if (r?.response != null)
        return {
          localPageId: r.localPageId,
          serverPageId: r.response.root_page_id,
          status: "created",
          unlistedMetadata: null,
          metrics: r.metrics,
        }
    })
    function m() {
      return !0
    }
    function v(e) {
      let t,
        a,
        l,
        u,
        p,
        g,
        m,
        v,
        b = (0, n.c)(26),
        { pageId: w, ready: _, spaceId: I, uiReady: S } = e,
        M = (0, i.gh)(d.u)
      b[0] !== w || b[1] !== I ? ((t = { pageId: w, spaceId: I }), (b[0] = w), (b[1] = I), (b[2] = t)) : (t = b[2])
      let x = (0, i._U)(f, t),
        A = x?.emptyDraft
      ;(b[3] !== A
        ? ((a = () => A?.retain()), (l = [A]), (b[3] = A), (b[4] = a), (b[5] = l))
        : ((a = b[4]), (l = b[5])),
        (0, o.useLayoutEffect)(a, l))
      let P = null == I || x?.metrics?.documentType === "space" ? x?.metrics : void 0
      return (b[6] !== P || b[7] !== w || b[8] !== M || b[9] !== I
        ? ((u = () => {
            if (null == P) return
            let e = M.get(s.gM).pathname,
              t = P.observeEditor(null == I ? "editor" : "content")
            return () => {
              ;(t(),
                queueMicrotask(() => {
                  let t = M.get(s.gM).pathname
                  if (null == e || null == t || t === e) return
                  let a = M.get(f, { pageId: w, spaceId: I }),
                    r = M.get(h.z$).find((e) => e.localPageId === a?.localPageId)
                  y(t, a, r, I)
                    ? P.retainObservation(
                        M.watch((e) => {
                          let { get: t } = e,
                            a = t(s.gM).pathname,
                            r = t(f, { pageId: w, spaceId: I }),
                            n = t(h.z$).find((e) => e.localPageId === r?.localPageId)
                          ;(null != a && y(a, r, n, I)) || P.observationLost()
                        }),
                      )
                    : P.observationLost()
                }))
            }
          }),
          (p = [P, w, I, M]),
          (b[6] = P),
          (b[7] = w),
          (b[8] = M),
          (b[9] = I),
          (b[10] = u),
          (b[11] = p))
        : ((u = b[10]), (p = b[11])),
      (0, o.useLayoutEffect)(u, p),
      null == x || null == P)
        ? null
        : (b[12] !== x || b[13] !== P || b[14] !== I || b[15] !== S
            ? ((g =
                null != S &&
                ("space" !== P.documentType || null != I) &&
                (0, r.jsx)(
                  c.X,
                  {
                    requireVisibleAtPaint: !0,
                    onPaint: () => {
                      S() && P.uiReady()
                    },
                  },
                  `ui:${x.localPageId}`,
                )),
              (b[12] = x),
              (b[13] = P),
              (b[14] = I),
              (b[15] = S),
              (b[16] = g))
            : (g = b[16]),
          b[17] !== x || b[18] !== P || b[19] !== w || b[20] !== _ || b[21] !== I
            ? ((m =
                _ &&
                (null != I || null != x.serverPageId) &&
                (0, r.jsx)(
                  c.X,
                  { requireVisibleAtPaint: !0, onPaint: () => P.paintOpportunity(null == I ? void 0 : w) },
                  x.localPageId,
                )),
              (b[17] = x),
              (b[18] = P),
              (b[19] = w),
              (b[20] = _),
              (b[21] = I),
              (b[22] = m))
            : (m = b[22]),
          b[23] !== g || b[24] !== m
            ? ((v = (0, r.jsxs)(r.Fragment, { children: [g, m] })), (b[23] = g), (b[24] = m), (b[25] = v))
            : (v = b[25]),
          v)
    }
    function y(e, t, a, r) {
      let n = (0, p.uv)(e)
      if (null != n)
        return new Set([t?.localPageId, t?.serverPageId ?? t?.pendingServerPageId, a?.space?.rootPageId]).has(n)
      let i = (0, l.B6)("/spaces/:spaceId", e)?.params.spaceId,
        o = new Set([null == t ? void 0 : r, a?.space?.spaceId])
      return null != i && o.has(i)
    }
    a.d(
      t,
      {},
      {
        Fh: function (e) {
          let t,
            a = (0, n.c)(4),
            { pageId: i, ready: o, uiReady: l } = e
          return (
            a[0] !== i || a[1] !== o || a[2] !== l
              ? ((t = (0, r.jsx)(v, { pageId: i, ready: o, uiReady: l })),
                (a[0] = i),
                (a[1] = o),
                (a[2] = l),
                (a[3] = t))
              : (t = a[3]),
            t
          )
        },
        OL: function (e) {
          let t,
            a = (0, n.c)(5),
            { pageId: i, ready: o, spaceId: l, uiReady: s } = e,
            c = (void 0 === s ? o : s) ? m : void 0
          return (
            a[0] !== i || a[1] !== o || a[2] !== l || a[3] !== c
              ? ((t = (0, r.jsx)(v, { pageId: i, ready: o, spaceId: l, uiReady: c })),
                (a[0] = i),
                (a[1] = o),
                (a[2] = l),
                (a[3] = c),
                (a[4] = t))
              : (t = a[4]),
            t
          )
        },
        rW: function (e) {
          let t,
            a,
            o,
            l = (0, n.c)(8),
            { pageId: s, isCurrent: d } = e
          l[0] !== s ? ((t = { pageId: s }), (l[0] = s), (l[1] = t)) : (t = l[1])
          let u = (0, i._U)(f, t),
            p = u?.metrics
          return u?.serverPageId == null || p?.documentType !== "sheet"
            ? null
            : (l[2] !== d || l[3] !== p
                ? ((a = () => {
                    d() && p.paintOpportunity()
                  }),
                  (l[2] = d),
                  (l[3] = p),
                  (l[4] = a))
                : (a = l[4]),
              l[5] !== p || l[6] !== a
                ? ((o = (0, r.jsx)(c.X, { paintIdentity: p, requireVisibleAtPaint: !0, onPaint: a })),
                  (l[5] = p),
                  (l[6] = a),
                  (l[7] = o))
                : (o = l[7]),
              o)
        },
      },
    )
  },
  CqWC(e, t, a) {
    var r = a("SPnB"),
      n = a("nlNF"),
      i = a("rvFo"),
      o = a("rpnz"),
      l = a("pKVr"),
      s = a("e1xH"),
      c = a("Um9I"),
      d = a("jAir"),
      u = a("yDUA"),
      p = a("hlkZ")
    function g(e, t, a, n, i = 1 / 0) {
      let l
      if (null == a || e.get(p.DO) !== a || e.get(r.chatGptAuthenticatedUserId$) !== n || !e.get(s.pagesEnabled$))
        return
      let d = "string" == typeof t ? t : t.page_id,
        u = e.get(p.TF, d)
      if ("string" == typeof t || t.capabilities_pending)
        if ((0, o.sD)(u)) {
          let t = e.get(p.spacePageCreation$, d)
          l = t?.status === "created" ? void 0 : t?.metadata
        } else l = f(e, u, i)
      else l = t
      if (l?.page_id === u && l.access.can_read && null == l.deleted_at && !e.get(c.mS, l).loading) return l
    }
    async function h(e, t, a, n, l) {
      if (null == a || !e.get(s.pagesEnabled$)) return
      let u = (0, p.hI)(e, a, n)
      try {
        let g
        u.signal.throwIfAborted()
        let h = "string" == typeof t ? t : t.page_id,
          m = e.get(p.TF, h)
        if ("string" == typeof t || t.capabilities_pending || l?.parentMetadata != null)
          if ((0, o.sD)(m)) {
            let t = e.get(p.spacePageCreation$, h)
            g = t?.status === "created" ? void 0 : t?.metadata
          } else {
            g = f(e, m, i.D.THIRTY_SECONDS)
            let t = l?.parentMetadata == null ? void 0 : e.query.getData(p.QE, m)?.metadata,
              a =
                l?.parentMetadata === "refresh" ||
                (null != g &&
                  (g.capabilities_pending ||
                    (l?.listed != null && !(0, d.oe)(g, l.listed)) ||
                    (t?.display_metadata_included === !1 &&
                      ((0, d.gN)(t, g) ||
                        t.access.can_write !== g.access.can_write ||
                        t.access.can_delete !== g.access.can_delete))))
            if (null == g || a || (l?.parentMetadata != null && !1 === g.display_metadata_included)) {
              let t = e.query.getOptions(p.VB, m)
              g = (await e.queryClient.fetchQuery(a ? { ...t, staleTime: 0 } : t)).metadata
            }
          }
        else g = t.page_id === m ? t : void 0
        if ((u.signal.throwIfAborted(), !g?.access.can_read || null != g.deleted_at)) return
        let v = g
        return (
          await e.when(
            ({ get: e }) =>
              e(p.DO) !== a || e(r.chatGptAuthenticatedUserId$) !== n || !e(s.pagesEnabled$) || !e(c.mS, v).loading,
          ),
          u.signal.throwIfAborted(),
          e.get(s.pagesEnabled$) ? g : void 0
        )
      } catch {
        return
      } finally {
        u.stop()
      }
    }
    function f(e, t, a) {
      let { queryKey: r } = e.query.getOptions(p.VB, t),
        n = e.queryClient.getQueryCache().find({ queryKey: r })
      if (!(n?.state.status !== "success" || n.isStaleByTime(a))) return e.query.getData(p.VB, t)?.metadata
    }
    a.d(
      t,
      {},
      {
        AQ: h,
        Q8: function (e, t) {
          let a = (0, d.MC)(t)
          if ("relocated" === a)
            return {
              ...t,
              access: { ...t.access, can_read: !1, can_write: !1, can_comment: !1, can_delete: !1, can_share: !1 },
            }
          let n = a ?? t.access,
            i = g(e, t.page_id, e.get(p.DO), e.get(r.chatGptAuthenticatedUserId$))
          return i?.access.can_read && !i.capabilities_pending && (0, d.oe)(i, t)
            ? {
                ...t,
                access: {
                  ...n,
                  can_read: n.can_read || i.access.can_read,
                  can_write: n.can_write || i.access.can_write,
                  can_comment: n.can_comment || i.access.can_comment,
                  can_delete: n.can_delete || i.access.can_delete,
                  can_share: n.can_share || i.access.can_share,
                },
              }
            : { ...t, access: n }
        },
        WZ: async function (e, t, a, r) {
          let i = e.get(p.TF, t)
          if ((0, o.sD)(i) || e.queryClient.getQueryState(e.query.getOptions(p.VB, i).queryKey)?.status === "error")
            return
          let l = e.get(n.Jw)
          if ((await h(e, t, a, r), e.get(n.Jw) !== l)) return
          let s = g(e, t, a, r)
          s?.access.can_share === !0 &&
            "request_changes" !== e.get(c.mS, s).mode &&
            (0, u.o)(e, { type: "page", id: s.page_id })
        },
        jN: async function (e, t, a) {
          if (!e.get(s.Xk) || (0, o.sD)(t)) return
          let n = e.get(p.DO),
            i = e.get(r.chatGptAuthenticatedUserId$),
            c = f(e, t, 1 / 0),
            d = (a ?? c)?.drive_space_id,
            u = e.get(s.QV),
            g = async (t) => {
              null == t || u || (await (0, l.hj)(e, t).catch(() => void 0))
            },
            [m] = await Promise.all([h(e, t, n, i, { parentMetadata: "refresh" }), g(d)])
          m?.drive_space_id !== d &&
            e.get(p.DO) === n &&
            e.get(r.chatGptAuthenticatedUserId$) === i &&
            (await g(m?.drive_space_id))
        },
        sh: g,
        vo: function (e, t, a = !1) {
          return h(
            e,
            a ? t.page_id : t,
            e.get(p.DO),
            e.get(r.chatGptAuthenticatedUserId$),
            a ? { listed: t, parentMetadata: "relocated" === (0, d.MC)(t) ? "refresh" : void 0 } : void 0,
          ).then((e) =>
            e?.page_id === t.page_id &&
            e.drive_space_id === t.drive_space_id &&
            (!1 === t.display_metadata_included ||
              (e.library_container_id === t.library_container_id && (!a || (0, d.oe)(e, t)))) &&
            !e.capabilities_pending
              ? e
              : void 0,
          )
        },
      },
    )
  },
  eLR8(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      i = a("fo2r"),
      o = a("AApV"),
      l = a("VsZQ"),
      s = a("Uokk"),
      c = a("To5n"),
      d = a("E8Sp"),
      u = a("ygO2"),
      p = a("fUne"),
      g = a("mUDD"),
      h = a("SGsN"),
      f = a("nlNF"),
      m = a("PcMx"),
      v = a("Btxs"),
      y = a("yrMs"),
      b = a("AE4U"),
      w = a("PVyj"),
      _ = a("MaNR"),
      I = a("Um9I"),
      S = a("m2t2"),
      M = a("hZSj"),
      x = a("hlkZ"),
      A = a("atZq"),
      P = a("OWtl")
    a.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            a,
            k,
            C,
            j,
            T,
            q,
            E,
            D,
            O,
            R,
            U,
            F,
            N,
            W,
            $,
            z = (0, n.c)(49),
            { documentType: L, hasChildren: B, onArchived: G, onClose: X, pageId: V, pageTitle: Y } = e,
            K = void 0 === L ? "page" : L,
            Q = (0, i.gh)(P.u),
            Z = (0, l.A)(),
            H = (0, c.Zp)(),
            J = (0, c.zy)(),
            ee = (0, i.Ul)(x.DO),
            { data: et } = (0, i.Ul)(b.R),
            ea = et?.archive_retention_days
          z[0] !== Q ? ((t = () => Q.get(x.DO)), (z[0] = Q), (z[1] = t)) : (t = z[1])
          let [er] = (0, o.useState)(t),
            en = (0, o.useRef)(!1)
          return (
            z[2] !== er || z[3] !== ee || z[4] !== X
              ? ((a = () => {
                  ee !== er && X()
                }),
                (k = [er, ee, X]),
                (z[2] = er),
                (z[3] = ee),
                (z[4] = X),
                (z[5] = a),
                (z[6] = k))
              : ((a = z[5]), (k = z[6])),
            (0, o.useEffect)(a, k),
            z[7] !== X
              ? ((C = (e) => {
                  e || X()
                }),
                (z[7] = X),
                (z[8] = C))
              : (C = z[8]),
            z[9] !== er ||
            z[10] !== K ||
            z[11] !== B ||
            z[12] !== Z ||
            z[13] !== J ||
            z[14] !== H ||
            z[15] !== G ||
            z[16] !== X ||
            z[17] !== V ||
            z[18] !== Y ||
            z[19] !== Q
              ? ((j = (e) => {
                  if ((e.preventDefault(), en.current)) return
                  if (null == er || Q.get(x.DO) !== er || "request_changes" === Q.get(I.jy, V)) return void X()
                  en.current = !0
                  let t = (function (e, t) {
                      let { ancestorPages: a, space: r } = e.get(x.jU, t),
                        n = a.at(-1)?.page_id ?? r?.root_page_id
                      return null != n && n !== t ? `/space/${n}` : "/space"
                    })(Q, V),
                    a = (0, S.Kk)(Q, Q.get(d.gM).pathname ?? ""),
                    r = a === V || (null != a && Q.get(x.jU, a).ancestorPages.some((e) => e.page_id === V)),
                    n = M.g && r,
                    i = (0, x.hI)(Q, er),
                    o = Q.get(f.C0),
                    l = null,
                    s = Q.get(f.x2),
                    u = (B ?? Q.query.getData(x.QE, V)?.metadata.has_children ?? Q.get(x.vp, V)?.has_children) === !0,
                    p = (0, _.uX)(Q, { documentType: K, pageTitle: Y, multiple: u }),
                    g = !1
                  i.signal.addEventListener("abort", p.close, { once: !0 })
                  let b = Q.watch((e) => {
                    let t = e.get(f.x2)
                    null == l &&
                      t !== s &&
                      ((s = t),
                      (e.get(f.C0) !== o || null == t || (0, c.AO)(t) !== (0, c.AO)(J)) &&
                        (l = e.get(w.Rz, V) ? "after-acceptance" : "before-acceptance"))
                  })
                  ;(Q.get(v.z)
                    .mutateAsync({ kind: "page", id: V, pageTitle: Y })
                    .then((e) => {
                      let o = e?.outcome
                      ;((g = ("completed" === o || "archived" === o) && !i.signal.aborted),
                        "scheduled" !== o || i.signal.aborted || "before-acceptance" === l || p.scheduled(),
                        g && (G?.(V), p.complete("completed" === o && u)))
                      let s = "completed" === o || (null != o && a === V)
                      ;(!s ||
                        !r ||
                        n ||
                        Q.get(A.kJ) ||
                        i.signal.aborted ||
                        null != l ||
                        H(t, { replace: !0, state: { ...J.state, scrollPageToTop: !1 } }),
                        n && s && !i.signal.aborted && null == l && window.close())
                    })
                    .catch((e) => {
                      if (!i.signal.aborted && null == l) {
                        let t
                        ;((t =
                          e instanceof m.F
                            ? e.formatMessage(Z)
                            : e instanceof y.Aq
                              ? Z.formatMessage({
                                  id: "codex.space.page.archiveUnconfirmed",
                                  defaultMessage: "Deletion could not be confirmed. Check Trash before trying again",
                                })
                              : Z.formatMessage(
                                  {
                                    id: "codex.space.page.archiveError.byDocumentType",
                                    defaultMessage:
                                      "{documentType, select, granola_presentation {Could not delete slide} granola_workbook {Could not delete sheet} other {Could not delete page}}",
                                  },
                                  { documentType: K },
                                )),
                          Q.get(h.Id).danger(t, { errorAnalytics: { toastId: "codex.space.page.archiveError" } }))
                      }
                    })
                    .finally(() => {
                      ;(g || p.close(), i.signal.removeEventListener("abort", p.close), i.stop(), b())
                    }),
                    X())
                }),
                (z[9] = er),
                (z[10] = K),
                (z[11] = B),
                (z[12] = Z),
                (z[13] = J),
                (z[14] = H),
                (z[15] = G),
                (z[16] = X),
                (z[17] = V),
                (z[18] = Y),
                (z[19] = Q),
                (z[20] = j))
              : (j = z[20]),
            z[21] !== K || z[22] !== Y
              ? ((T = (0, r.jsx)(p.L3, {
                  className: "contents",
                  children: Y?.trim()
                    ? (0, r.jsx)(s.A, {
                        id: "codex.space.page.archive.title",
                        defaultMessage: "Delete \u201C{title}\u201D?",
                        values: { title: Y },
                      })
                    : (0, r.jsx)(s.A, {
                        id: "codex.space.page.archive.title.untitled",
                        defaultMessage:
                          "Delete {documentType, select, granola_document {Untitled doc} granola_whiteboard {Untitled canvas} granola_workbook {Untitled sheet} granola_presentation {Untitled slide} other {Untitled page}}?",
                        values: { documentType: K },
                      }),
                })),
                (z[21] = K),
                (z[22] = Y),
                (z[23] = T))
              : (T = z[23]),
            z[24] !== ea || z[25] !== K
              ? ((q =
                  null != ea &&
                  (0, r.jsx)(s.A, {
                    id: "codex.space.page.archive.descriptionWithRetention.byDocumentType",
                    defaultMessage:
                      "{documentType, select, granola_presentation {This slide and its subpages will move to Trash. You can restore them within {days, plural, one {# day} other {# days}}.} granola_workbook {This sheet and its subpages will move to Trash. You can restore them within {days, plural, one {# day} other {# days}}.} other {This page and its subpages will move to Trash. You can restore them within {days, plural, one {# day} other {# days}}.}}",
                    values: { documentType: K, days: ea },
                  })),
                (z[24] = ea),
                (z[25] = K),
                (z[26] = q))
              : (q = z[26]),
            z[27] !== ea || z[28] !== K
              ? ((E =
                  null == ea &&
                  (0, r.jsx)(s.A, {
                    id: "codex.space.page.archive.description.byDocumentType",
                    values: { documentType: K },
                    defaultMessage:
                      "{documentType, select, granola_presentation {This slide and its subpages will move to Trash. You can restore them from Trash.} granola_workbook {This sheet and its subpages will move to Trash. You can restore them from Trash.} other {This page and its subpages will move to Trash. You can restore them from Trash.}}",
                  })),
                (z[27] = ea),
                (z[28] = K),
                (z[29] = E))
              : (E = z[29]),
            z[30] !== q || z[31] !== E
              ? ((D = (0, r.jsxs)(p.rr, { className: "contents", children: [q, E] })),
                (z[30] = q),
                (z[31] = E),
                (z[32] = D))
              : (D = z[32]),
            z[33] !== D || z[34] !== T
              ? ((O = (0, r.jsx)(g.OO, {
                  children: (0, r.jsx)(g.c7, {
                    titleClassName: "line-clamp-3 break-words pe-8",
                    title: T,
                    subtitle: D,
                  }),
                })),
                (z[33] = D),
                (z[34] = T),
                (z[35] = O))
              : (O = z[35]),
            z[36] === Symbol.for("react.memo_cache_sentinel")
              ? ((R = (0, r.jsx)(s.A, { id: "codex.space.page.archive.cancel", defaultMessage: "Cancel" })),
                (z[36] = R))
              : (R = z[36]),
            z[37] !== X
              ? ((U = (0, r.jsx)(u.$, { color: "secondary", type: "button", onClick: X, children: R })),
                (z[37] = X),
                (z[38] = U))
              : (U = z[38]),
            z[39] === Symbol.for("react.memo_cache_sentinel")
              ? ((F = (0, r.jsx)(u.$, {
                  color: "danger",
                  type: "submit",
                  children: (0, r.jsx)(s.A, { id: "codex.space.page.archive.confirm", defaultMessage: "Delete" }),
                })),
                (z[39] = F))
              : (F = z[39]),
            z[40] !== U
              ? ((N = (0, r.jsx)(g.OO, { children: (0, r.jsxs)(g.Es, { children: [U, F] }) })),
                (z[40] = U),
                (z[41] = N))
              : (N = z[41]),
            z[42] !== O || z[43] !== N || z[44] !== j
              ? ((W = (0, r.jsxs)(g.R4, { as: "form", onSubmit: j, children: [O, N] })),
                (z[42] = O),
                (z[43] = N),
                (z[44] = j),
                (z[45] = W))
              : (W = z[45]),
            z[46] !== W || z[47] !== C
              ? (($ = (0, r.jsx)(p.lG, {
                  open: !0,
                  dialogCloseClassName: "rtl:start-auto rtl:end-4",
                  size: "compact",
                  onOpenChange: C,
                  children: W,
                })),
                (z[46] = W),
                (z[47] = C),
                (z[48] = $))
              : ($ = z[48]),
            $
          )
        },
      },
    )
  },
  sO5n(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      i = a("meUz"),
      o = a("yxN2"),
      l = a("jECx"),
      s = a("I0PY"),
      c = a("hZax")
    a.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            a,
            d,
            u,
            p = (0, n.c)(11)
          p[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = { hostId: i.iwv, oauthReferrer: "google_drive_export" }), (p[0] = t))
            : (t = p[0])
          let {
              clearConnectingApp: g,
              connectingApp: h,
              handleAppConnectOAuthStarted: f,
              handleConnectApp: m,
            } = (0, o.t)(t),
            v = (0, c.Zj)("303843376"),
            y = (0, c.Zj)("2546594521"),
            b = (void 0 === e || e) && v && !y
          p[1] !== m || p[2] !== b
            ? ((a = { hostId: i.iwv, handleConnectApp: m, enabled: b }), (p[1] = m), (p[2] = b), (p[3] = a))
            : (a = p[3])
          let { exportToGoogleDrive: w } = (0, s.N)(a)
          p[4] !== g || p[5] !== h || p[6] !== f
            ? ((d = null == h ? null : (0, r.jsx)(l.Dl, { app: h, hostId: i.iwv, onClose: g, onOAuthStarted: f })),
              (p[4] = g),
              (p[5] = h),
              (p[6] = f),
              (p[7] = d))
            : (d = p[7])
          let _ = d
          return (
            p[8] !== _ || p[9] !== w
              ? ((u = { exportToGoogleDrive: w, connectDialog: _ }), (p[8] = _), (p[9] = w), (p[10] = u))
              : (u = p[10]),
            u
          )
        },
      },
    )
  },
  Dxtb(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      i = a("fkqc"),
      o = a("Uokk"),
      l = a("ZXAL"),
      s = a("Xjj2"),
      c = a("LNgO")
    a.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            a,
            d,
            u,
            p,
            g,
            h = (0, n.c)(15),
            { failed: f, pageCount: m, documentType: v, onClose: y } = e,
            b = void 0 !== f && f
          h[0] !== v || h[1] !== m
            ? ((t = (0, r.jsx)(c.R, { pageCount: m, documentType: v })), (h[0] = v), (h[1] = m), (h[2] = t))
            : (t = h[2])
          let w = b ? "alert" : "status"
          return (
            h[3] !== b
              ? ((a = b
                  ? (0, r.jsx)(o.A, { ...s.ji.codeLoadError })
                  : (0, r.jsx)(o.A, {
                      id: "codex.space.page.crossSpaceMove.codeLoading",
                      defaultMessage: "Loading move options\u2026",
                    })),
                (h[3] = b),
                (h[4] = a))
              : (a = h[4]),
            h[5] !== w || h[6] !== a
              ? ((d = (0, r.jsx)("span", { role: w, children: a })), (h[5] = w), (h[6] = a), (h[7] = d))
              : (d = h[7]),
            h[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((u = (0, r.jsx)(o.A, { id: "codex.space.page.crossSpaceMove.cancel", defaultMessage: "Cancel" })),
                (h[8] = u))
              : (u = h[8]),
            h[9] !== y
              ? ((p = (0, r.jsx)(i.$, {
                  color: "secondary",
                  size: "xl",
                  variant: "outline",
                  type: "button",
                  onClick: y,
                  children: u,
                })),
                (h[9] = y),
                (h[10] = p))
              : (p = h[10]),
            h[11] !== t || h[12] !== d || h[13] !== p
              ? ((g = (0, r.jsx)(l.$t, { variant: "compact", title: t, subtitle: d, footer: p })),
                (h[11] = t),
                (h[12] = d),
                (h[13] = p),
                (h[14] = g))
              : (g = h[14]),
            g
          )
        },
      },
    )
  },
  LNgO(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      i = a("Uokk")
    a.d(
      t,
      {},
      {
        R: function (e) {
          let t,
            a = (0, n.c)(5),
            { documentType: o, pageCount: l } = e,
            s = void 0 === l ? 1 : l,
            c = null == o || "page" === o
          if (s > 1) {
            let e
            return (
              a[0] !== c || a[1] !== s
                ? ((e = c
                    ? (0, r.jsx)(i.A, {
                        id: "codex.space.page.crossSpaceMove.multipleTitle",
                        defaultMessage: "Move {count} pages",
                        values: { count: s },
                      })
                    : (0, r.jsx)(i.A, {
                        id: "codex.space.page.crossSpaceMove.multipleItemsTitle",
                        defaultMessage: "Move {count} items",
                        values: { count: s },
                      })),
                  (a[0] = c),
                  (a[1] = s),
                  (a[2] = e))
                : (e = a[2]),
              e
            )
          }
          return (
            a[3] !== c
              ? ((t = c
                  ? (0, r.jsx)(i.A, { id: "codex.space.page.crossSpaceMove.title", defaultMessage: "Move page" })
                  : (0, r.jsx)(i.A, { id: "codex.space.page.crossSpaceMove.itemTitle", defaultMessage: "Move item" })),
                (a[3] = c),
                (a[4] = t))
              : (t = a[4]),
            t
          )
        },
      },
    )
  },
  qLyg(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      i = a("fo2r"),
      o = a("AApV"),
      l = a("SPnB"),
      s = a("Bbed"),
      c = a("X6Vn"),
      d = a("NRR1"),
      u = a("e1xH"),
      p = a("OWtl"),
      g = a("ZXAL"),
      h = a("Dxtb"),
      f = a("sX33"),
      m = a("LqIC")
    let v = (0, s._)(async () => (await a.e(116629).then(() => a("Ndkz"))).PageMoveControllerHost, {
      fallback: (0, r.jsx)(w, {}),
      errorFallback: (0, r.jsx)(w, { failed: !0 }),
    })
    function y() {
      let e,
        t,
        r = (0, n.c)(3),
        s = (0, i.gh)(p.u)
      return (
        r[0] !== s
          ? ((e = () => {
              let e,
                t = s.watch((t) => {
                  let { get: r } = t
                  if (!r(u.pagesEnabled$)) {
                    ;((e = void 0), (0, c.Oo)(s, v))
                    return
                  }
                  let n = r(d.DO),
                    i = r(l.chatGptAuthenticatedUserId$),
                    o = r(f.Ez),
                    p = r(f.MN),
                    g = r(m.G6).some((e) => e.actor.accountId === n && e.actor.userId === i && "prepared" !== e.state)
                  if (null != o && !p) {
                    s.set(f.Ez, null)
                    let e = o.fromShareDialog ? o.preparedMove : null
                    null != e &&
                      a
                        .e(378048)
                        .then(() => a("IUpc"))
                        .then((t) => {
                          let { abandonPreparedPageMove: a, getTrackedPageMoveReference: r } = t
                          s.get(d.DO) === o.actor.accountId &&
                            s.get(l.chatGptAuthenticatedUserId$) === o.actor.userId &&
                            a(s, r(e), "cancelled")
                        })
                        .catch(b)
                  }
                  let h = r(f.jb)
                  p || g
                    ? ((0, c.oY)(s, v) && e === h) || ((e = h), (0, c.qf)(s, v, {}, { blocksOtherModals: h }))
                    : ((e = void 0), (0, c.Oo)(s, v))
                })
              return () => {
                ;(t(), (0, c.Oo)(s, v))
              }
            }),
            (t = [s]),
            (r[0] = s),
            (r[1] = e),
            (r[2] = t))
          : ((e = r[1]), (t = r[2])),
        (0, o.useEffect)(e, t),
        null
      )
    }
    function b() {}
    function w(e) {
      let t,
        a,
        o,
        l,
        s = (0, n.c)(13),
        { failed: c } = e,
        d = void 0 !== c && c,
        u = (0, i.gh)(p.u),
        m = (0, i.Ul)(f.Ez),
        v = (0, i.Ul)(f.MN),
        y = (0, i.Ul)(f.jb)
      if (!v || null == m || (!d && !y)) return null
      s[0] !== m || s[1] !== u ? ((t = () => (0, f.QT)(u, m)), (s[0] = m), (s[1] = u), (s[2] = t)) : (t = s[2])
      let b = t
      s[3] !== m ? ((a = (0, f.e8)(m)), (s[3] = m), (s[4] = a)) : (a = s[4])
      let w = m.bulk?.sources.length
      return (
        s[5] !== b || s[6] !== d || s[7] !== a || s[8] !== w
          ? ((o = (0, r.jsx)(h.v, { failed: d, documentType: a, pageCount: w, onClose: b })),
            (s[5] = b),
            (s[6] = d),
            (s[7] = a),
            (s[8] = w),
            (s[9] = o))
          : (o = s[9]),
        s[10] !== b || s[11] !== o
          ? ((l = (0, r.jsx)(g.tQ, { onClose: b, children: o })), (s[10] = b), (s[11] = o), (s[12] = l))
          : (l = s[12]),
        l
      )
    }
    ;((y.prefetch = (e) => {
      e.get(u.Xk) &&
        Promise.all([
          v.prefetch(),
          a
            .e(513470)
            .then(() => a("MyxJ"))
            .then(({ PageMoveDestinationDialog: e }) => e.prefetch()),
          a
            .e(707603)
            .then(() => a("zLgM"))
            .then(({ PageMoveConfirmationDialog: e }) => e.prefetch()),
        ]).catch(() => {})
    }),
      a.d(t, {}, { O: y }))
  },
  Xjj2(e, t, a) {
    var r = a("H5Qk"),
      n = a("YYL2")
    let i = (0, r.YK)({
        openDestination: { id: "codex.space.page.crossSpaceMove.openDestination", defaultMessage: "Open" },
        moving: { id: "codex.space.page.actions.moving", defaultMessage: "Moving\u2026" },
        blocked: { id: "codex.space.page.actions.movingAnotherItem", defaultMessage: "Moving another item\u2026" },
      }),
      o = (0, r.YK)({
        codeLoadError: {
          id: "codex.space.page.crossSpaceMove.codeLoadError",
          defaultMessage: "Couldn\u2019t open Move. Reload the app and try again",
        },
        loadError: {
          id: "codex.space.page.crossSpaceMove.loadError",
          defaultMessage: "Couldn\u2019t load destinations",
        },
        retry: { id: "codex.space.page.crossSpaceMove.retry", defaultMessage: "Try again" },
        prepareError: {
          id: "codex.space.page.crossSpaceMove.prepareError",
          defaultMessage: "Couldn\u2019t move this page to that destination",
        },
        personalDriveOwnerRequired: {
          id: "codex.space.page.crossSpaceMove.personalDriveOwnerRequired",
          defaultMessage: "Only the owner of this private drive can move this page into a Space",
        },
        trashed: {
          id: "codex.space.page.crossSpaceMove.blockedDescendant.trashed",
          defaultMessage: "This Page contains items in Trash and can\u2019t be moved to another Space",
        },
        initializing: {
          id: "codex.space.page.crossSpaceMove.blockedDescendant.initializing",
          defaultMessage: "A child Page hasn\u2019t finished being created. Try moving this Page once it\u2019s ready",
        },
        previous_move_finishing: {
          id: "codex.space.page.crossSpaceMove.moveInProgress",
          defaultMessage: "Another move is in progress. Try again later.",
        },
        unavailable: {
          id: "codex.space.page.crossSpaceMove.blockedDescendant.unavailable",
          defaultMessage: "One or more child Pages are unavailable, so this Page can\u2019t be moved to another Space",
        },
        failed: { id: "codex.space.page.crossSpaceMove.failed", defaultMessage: "Couldn\u2019t move this page" },
        editConflict: {
          id: "codex.space.page.crossSpaceMove.editConflict",
          defaultMessage: "This page changed before the move finished. Try moving it again",
        },
        cancelled: { id: "codex.space.page.crossSpaceMove.cancelled", defaultMessage: "The move was canceled" },
        retryCancelled: { id: "codex.space.page.crossSpaceMove.retryCancelled", defaultMessage: "Try again" },
        backgroundError: {
          id: "codex.space.page.crossSpaceMove.backgroundError",
          defaultMessage: "Couldn\u2019t finish moving this page",
        },
        retryConfirmation: { id: "codex.space.page.crossSpaceMove.retryConfirmation", defaultMessage: "Retry" },
        recoveryRequired: {
          id: "codex.space.page.crossSpaceMove.recoveryRequired",
          defaultMessage: "Couldn\u2019t finish moving this page",
        },
        retryRecovery: { id: "codex.space.page.crossSpaceMove.retryRecovery", defaultMessage: "Retry" },
      })
    a.d(
      t,
      {},
      {
        Tr: i,
        ji: o,
        oj: function (e) {
          if (e instanceof n.y9) {
            if ("edit_conflict" === e.code) return o.editConflict
            if ("move_blocked_by_descendant" === e.code) return o[e.reason ?? "unavailable"]
            if ("rejected" === e.code && e.diagnostics?.backendCode === "personal_drive_move_owner_required")
              return o.personalDriveOwnerRequired
          }
        },
      },
    )
  },
  h3C3(e, t, a) {
    var r = a("alUj"),
      n = a("Uokk"),
      i = a("SGsN"),
      o = a("mNPx"),
      l = a("Xjj2")
    a.d(
      t,
      {},
      {
        v: function (e, t, a) {
          let s = (0, l.oj)(t) ?? (a ? l.ji.cancelled : l.ji.failed),
            c = e.get(i.Id).danger((0, r.jsx)(n.A, { ...s }), {
              duration: 10,
              primaryAction: a && {
                label: (0, r.jsx)(n.A, { ...l.ji.retryCancelled }),
                onClick: () => {
                  ;(c.close(), a())
                },
              },
              errorAnalytics: {
                toastId: "codex.space.page.crossSpaceMove.failed",
                userFacingError: null == t ? void 0 : (0, o.jq)("pages.move.prepare", t),
              },
            })
          return c
        },
      },
    )
  },
  n8kT(e, t, a) {
    var r = a("SPnB"),
      n = a("NRR1"),
      i = a("e1xH"),
      o = a("Rxyo"),
      l = a("sX33"),
      s = a("h3C3")
    a.d(
      t,
      {},
      {
        h: function (e, t, c, d) {
          if (!e.get(d?.navigatorDrop == null ? i.Xk : i.pagesEnabled$) || (d?.fromShareDialog && !e.get(o.y)))
            return !1
          let u = e.get(n.DO),
            p = e.get(r.chatGptAuthenticatedUserId$)
          if (null != e.get(l.Ez) || null == u || null == p) return !1
          let g = (0, l.QP)(e, t.pageId, c),
            h = null == c || null == g ? void 0 : (0, l.HS)(e, g.pageId, c.destinationParentPageId)
          if (
            null == g ||
            g.sourceSpaceId !== t.sourceSpaceId ||
            (d?.navigatorDrop != null && c?.destinationSpaceId !== g.sourceSpaceId) ||
            (null != c && h?.destinationSpaceId !== c.destinationSpaceId)
          )
            return !1
          let f = {
            ...g,
            requestId: crypto.randomUUID(),
            openedAt: Date.now(),
            actor: { accountId: u, userId: p },
            initialDestination: c,
            pickedLocation: h?.pickedLocation,
            navigatorDrop: d?.navigatorDrop,
            requiresConfirmation: d?.requiresConfirmation,
            fromShareDialog: d?.fromShareDialog,
            phase: null == c ? "choosing" : "background",
            sameSpaceMove: null,
            preparedMove: null,
            preparationError: null,
          }
          return (
            e.set(l.Ez, f),
            null != c &&
              a
                .e(861339)
                .then(() => a("Qd24"))
                .then(({ preparePageMoveDialog: t }) => t(e, f, c))
                .catch((t) => {
                  ;(0, l.G4)(e, f) && ((0, l.QT)(e, f), (0, s.v)(e, t))
                }),
            !0
          )
        },
      },
    )
  },
  yDUA(e, t, a) {
    var r = a("HNZf"),
      n = a("e1xH"),
      i = a("rH0R")
    a.d(
      t,
      {},
      {
        o: function (e, t) {
          e.get(n.pagesEnabled$) &&
            (("page" === t.type ? i.PageSharingDialog : i.vC).prefetch(), (0, r.prefetchLibrarySharing)(e, t))
        },
      },
    )
  },
  Emb5(e, t, a) {
    a.r(t)
    var r = a("niyd"),
      n = a("fo2r"),
      i = a("AApV"),
      o = a("H5Qk"),
      l = a("bVeK"),
      s = a("RNul"),
      c = a("uTet"),
      d = a("s4OC"),
      u = a("rpnz"),
      p = a("pKVr"),
      g = a("Wj4L"),
      h = a("e1xH"),
      f = a("cGnj"),
      m = a("cGL0"),
      v = a("Y8ST"),
      y = a("Xjj2"),
      b = a("sX33"),
      w = a("Lt0C"),
      _ = a("h3C3"),
      I = a("n8kT"),
      S = a("EqWS"),
      M = a("yDUA"),
      x = a("DMtO"),
      A = a("CjgN"),
      P = a("OMIV"),
      k = a("OoIX"),
      C = a("Um9I"),
      j = a("oPCO"),
      T = a("hlkZ")
    let q = (0, o.YK)({
        checkingMoreActions: {
          id: "codex.space.page.actions.checkingMore",
          defaultMessage: "Checking more actions\u2026",
        },
        movePage: { id: "codex.space.page.actions.movePage", defaultMessage: "Move" },
      }),
      E = {
        granola_whiteboard: "create-board",
        granola_workbook: "create-spreadsheet",
        granola_presentation: "create-presentation",
      }
    function D(e, t) {
      return "moving" === e
        ? {
            icon: (0, i.createElement)(s.y, { as: "span", className: "size-(--icon-leading-size)" }),
            nativeIcon: l.Ezj,
            message: y.Tr.moving,
            enabled: !1,
            busy: !0,
          }
        : {
            ...(0, v.XB)({ 16: l.Bob, 20: l.eET }),
            message: "blocked" === e ? y.Tr.blocked : q.movePage,
            enabled: null == e && !t,
            busy: !1,
          }
    }
    function O(e, t, { status: a = e.get(b.TB, t), refreshingAfterMove: r = !1, preview: n = !1 } = {}) {
      let o = "moving" === a || null != (0, S.Iq)(e, t)
      if (!o && !r) return []
      let l = n || !o
      return [
        {
          id: "move-page",
          ...D(a, l),
          renderWithPresentation: (e) => (0, i.createElement)(R, { pageId: t, checkingAccess: l, render: e }),
          selectAfterClose: !0,
          onSelect: () => {
            if (l || null != e.get(b.TB, t)) return
            let a = (0, S.Iq)(e, t)
            null == a ? (0, _.v)(e) : (0, I.h)(e, a)
          },
        },
      ]
    }
    function R(e) {
      let t,
        a = (0, r.c)(4),
        { checkingAccess: i, pageId: o, render: l } = e,
        s = (0, n._U)(b.TB, o)
      return (
        a[0] !== i || a[1] !== l || a[2] !== s
          ? ((t = l(D(s, i))), (a[0] = i), (a[1] = l), (a[2] = s), (a[3] = t))
          : (t = a[3]),
        t
      )
    }
    function U({ scope: e, canCreatePage: t, isSubpage: a = !1, pageId: r }) {
      let n = e.get(T.DO)
      return null != n && t && "request_changes" !== e.get(C.jy, r)
        ? [
            (0, w.k)(e, r, {
              id: "new-page",
              message: a ? v.Nh.addSubpage : c.iE.page,
              ...(0, v.XB)({ 16: l.mgx, 20: l.Juk }),
              enabled: !(0, u.sD)(r),
              selectAfterClose: !0,
              onSelect: () => {
                e.get(T.DO) === n &&
                  "request_changes" !== e.get(C.jy, r) &&
                  (0, d.createAndOpenPage)(e, void 0, { parentPageId: r })
              },
            }),
          ]
        : []
    }
    function F({
      scope: e,
      title: t,
      canCreatePage: a,
      canCreateNative: r = !0,
      withNativeCreationAccess: n = (e) => e(),
      kind: i,
      page: o,
      pageId: s,
      onNewChat: d,
      onImportNotion: p,
    }) {
      let g =
        a && r && "request_changes" !== e.get(C.jy, o ?? s)
          ? e
              .get(h.q)
              .filter((e) => "space" === i || "granola_whiteboard" === e)
              .map((t) =>
                (0, w.k)(e, s, {
                  id: E[t],
                  message: c.iE[t],
                  ...(0, v.XB)(c.f0[t]),
                  enabled: !(0, u.sD)(s) && !e.get(u.ut),
                  selectAfterClose: !0,
                  onSelect: () => {
                    let a = performance.now()
                    n(() => {
                      !e.get(b.Zs, s) &&
                        "request_changes" !== e.get(C.jy, o ?? s) &&
                        (0, k.pF)(e, s) &&
                        (0, m.createAndOpenNativePage)(e, t, s, void 0, { clickedAtMs: a })
                    })
                  },
                }),
              )
          : []
      return ("space" === i &&
        g.unshift({
          id: "new-chat-with-page",
          ...(0, v.XB)({ 16: l.EWb, 20: l.n60 }, v.lf.newChat),
          message: v.Nh.newChat,
          onSelect: d,
        }),
      "page" === i)
        ? g
        : [
            ...U({ scope: e, canCreatePage: a, pageId: s }),
            ...g,
            ...(function ({ scope: e, canCreatePage: t, onImportNotion: a }) {
              return null != a && t && e.get(h.W2)
                ? [
                    { id: "space-notion-import-separator", type: "separator" },
                    {
                      id: "import-from-notion",
                      ...(0, v.XB)({ 16: l.MxM, 20: l.vHO }),
                      message: f.V.action,
                      selectAfterClose: !0,
                      onSelect: a,
                    },
                  ]
                : []
            })({ scope: e, canCreatePage: a, onImportNotion: p }),
          ]
    }
    a.d(
      t,
      {},
      {
        getPageMoveMenuItems: O,
        getSidebarCreationMenuItems: F,
        getSpacePageActionMenuItems: function ({
          scope: e,
          driveSpaceId: t,
          listView: a = !1,
          canCreatePage: r,
          showAddSubpageInMenu: n = !1,
          page: i,
          useListedCapabilities: o = !1,
          isPinned: l,
          kind: s,
          nativeIcons: c = !0,
          onArchive: d,
          onImportNotion: f,
          onNewChat: m,
          onRename: y,
          onShare: b,
          onTogglePinned: w,
          pageId: _,
          sidebarArtifactKey: I,
          showOpenInNewWindow: S = !0,
          title: T,
          exportToGoogleDrive: E,
        }) {
          let D = t ?? i?.drive_space_id
          if (o && (!i?.access.can_read || null != i.deleted_at)) return []
          let R = "page" === s && r && e.get(P.JW, "1843836837"),
            N = r && (null != i ? (R ? !(0, k.gw)(i) : !(0, g.qt)(i)) && (0, j.U)(i) : null == e.get(k.m2, _)),
            W = e.get(C.mS, i ?? _),
            $ = "request_changes" !== W.mode && (!o || !W.loading)
          if (!o && null != b && $ && i?.access.can_share === !0) {
            let a = t ?? i.drive_space_id
            "page" === s ? (0, M.o)(e, { type: "page", id: _ }) : null != a && (0, M.o)(e, { type: "space", id: a })
          }
          let z = F({
            scope: e,
            title: T,
            page: i,
            pageId: _,
            kind: s,
            canCreatePage: N && $,
            onImportNotion: f,
            onNewChat: m,
          })
          if ("page" === s) {
            let t = i?.site_project_id != null,
              r = []
            !t && o ? e.get(h.Xk) && !(0, u.sD)(_) && (r = O(e, _, { preview: !0 })) : !t && $ && (r = O(e, _))
            let s = null != i && "page" === (0, g.th)(i) && i.access.can_read,
              p = a && s && !t,
              f = U({ scope: e, pageId: _, isSubpage: !0, canCreatePage: N && $ && (R || l || n) })
            return [
              ...(p ? [] : f),
              ...(0, v.Zf)({
                scope: e,
                page: i,
                pageListMenu: p,
                exportToGoogleDrive: E,
                creationItems: p ? [...f, ...z] : z,
                pageId: _,
                title: i?.title === void 0 ? T : (i.title ?? ""),
                isPinned: l,
                nativeIcons: c,
                organizationItems: [
                  ...(null == I ? [] : (0, A.Rc)(e, I, { isPinned: l, onUnpin: () => (0, x.b)(e, I, !1) })),
                  ...r,
                ],
                canRename: $ && (0, v.QT)(e, i),
                reportTarget: i?.access.can_read === !0 && null == i.deleted_at ? { kind: "page", id: _ } : void 0,
                canCopyMarkdown: null == i || s,
                canExportDocument: s,
                onArchive: $ ? d : void 0,
                onShare: $ ? b : void 0,
                onTogglePinned: w,
              }),
              ...(o ? [{ id: "checking-more-page-actions", message: q.checkingMoreActions, enabled: !1 }] : []),
            ]
          }
          return (0, v._q)({
            scope: e,
            canRename: (0, v.QT)(e, i, "space"),
            title: T,
            onRename: y,
            driveSpaceId: t ?? i?.drive_space_id,
            reportTarget:
              i?.access.can_read === !0 && null == i.deleted_at && null != D ? { kind: "space", id: D } : void 0,
            actions: [(0, v.Bv)({ kind: s, isPinned: l, onTogglePinned: w })],
            creationItems: z,
            onArchive: $ && (null == t || e.get(p.t5, t)?.canDelete === !0) ? d : void 0,
            onShare: $ ? b : void 0,
            pageId: _,
            showOpenInNewWindow: S,
          })
        },
      },
    )
  },
  DMtO(e, t, a) {
    var r = a("SPnB"),
      n = a("NRR1"),
      i = a("nTUY"),
      o = a("hlkZ"),
      l = a("jFzS"),
      s = a("FHI1"),
      c = a("Og9d")
    a.d(
      t,
      {},
      {
        b: async function (e, t, a) {
          let d = e.get(n.DO),
            u = e.get(r.chatGptAuthenticatedUserId$)
          if (null == d || null == u) return !1
          let p = (0, s.TD)(t) ? (0, s.lP)(d, u, "") : (0, s.fj)(d, "")
          if (!t.startsWith(p)) return !1
          let g = a ? (0, l.DS)(e, (0, l.ZN)(e, t)) : void 0
          if ((0, s.TD)(t)) {
            let r = e.get(c.lI)
            ;(0, c.PT)(e, a ? [...r, t] : r.filter((e) => e !== t), r)
          } else {
            let r = t.slice(p.length)
            ;((0, o.WZ)(e, r, a), await (0, i.gT)(e, { accountId: d, userId: u }, r))
          }
          let h = e.get(n.DO) === d && e.get(r.chatGptAuthenticatedUserId$) === u && e.get(c.lI).includes(t) === a
          return (g?.(h), h)
        },
      },
    )
  },
  pxay(e, t, a) {
    a.d(t, { H: () => h, k: () => f })
    var r = a("ekLq"),
      n = a("TNWb"),
      i = a("bAhY"),
      o = a("mz2o")
    function l(e) {
      let t = (0, o.JS)(e, 0.1)
      return (
        t && {
          duration: (e) => {
            t({ spanName: "chat_move_to_visible_list_change", durationMs: e, outcome: "success" })
          },
          visibilityUnknown: () => {
            t({ spanName: "chat_move_visibility_at_accept_unknown", outcome: "success" })
          },
        }
      )
    }
    var s = a("BJjx")
    let c = "[data-sidebar-navigation-root]",
      d = "data-sidebar-project-container-id",
      u = `[${d}], ${r.IX.sidebarProjectListContainer}`,
      p = { threshold: 0, trackVisibility: !0, delay: 100 },
      g = new Map()
    function h(e, t, a = performance.now()) {
      return m(t, a, () => l(e))
    }
    function f(e, { threadKey: t, source: a }, n) {
      let i, o
      try {
        if (((i = l(e)), null != i && "visible" === document.visibilityState)) {
          let e = n instanceof Element ? n.closest(`[${r.Fl.sidebarThreadId}="${CSS.escape(t)}"]`) : null,
            i = e?.closest(c),
            l = null != i && null != (0, s.PW)(i) ? i : v(),
            d = null == l ? void 0 : b(l, null != e && l.contains(e) ? [e] : y(l, t), a)
          null != d &&
            w(d) &&
            (o = {
              id: d.id,
              rect: d.rect,
              scroller: d.scroller,
              scrollLeft: d.scroller.scrollLeft,
              scrollTop: d.scroller.scrollTop,
            })
        }
      } catch {}
      return { start: (e, a = performance.now()) => m(e, a, () => i, e.threadKey === t ? o : void 0) }
    }
    function m(e, t, a, n) {
      if ((g.get(e.threadKey)?.abort(), e.source !== e.destination && "visible" === document.visibilityState))
        try {
          let o = a()
          if (null == o) return
          let l = v()
          if (null == l) return
          let c = new AbortController()
          g.set(e.threadKey, c)
          try {
            return (function (e, { threadKey: t, source: a, destination: n }, o, l, c, u) {
              var h, f, m
              let v, A, P, k, C, j, T
              o.signal.addEventListener("abort", () => g.delete(t), { once: !0 })
              let q = y(e, t),
                E = b(e, q, a, n),
                D = null != n && !M(e, n) && !q.some((e) => S(e) === n)
              if (!E && !D) return void o.abort()
              let O = new AbortController(),
                R = l,
                U = "released",
                F = !1,
                N = !0,
                W =
                  null != E &&
                  (w(E) ||
                    ((h = e),
                    (f = E),
                    (m = u),
                    null != m &&
                      f.id === m.id &&
                      f.scroller === m.scroller &&
                      f.scroller.scrollTop === m.scrollTop &&
                      f.scroller.scrollLeft === m.scrollLeft &&
                      f.rect.left === m.rect.left &&
                      f.rect.top === m.rect.top &&
                      f.rect.width === m.rect.width &&
                      f.rect.height === m.rect.height &&
                      _(f, (e, t) => I(h, e, t)))),
                $ = !1,
                z = () => o.abort(),
                L = () => {
                  ;((j = window.setTimeout(z, 1e4)), (T = window.setTimeout(z, 6e4)))
                },
                B = () => {
                  ;(O.abort(), H.disconnect(), P?.disconnect(), C?.disconnect(), A?.(), window.clearTimeout(j))
                },
                G = () => {
                  F &&
                    null != v &&
                    !o.signal.aborted &&
                    (z(), "unknown-at-accept" === v ? c.visibilityUnknown() : c.duration(v.durationMs))
                },
                X = (e) => {
                  O.signal.aborted || "prompt" === U || ((v = e), B(), G())
                },
                V = () => {
                  if (((A = void 0), "visible" !== document.visibilityState || !(0, s.PW)(e))) return void o.abort()
                  let a = y(e, t)
                  N &&
                    null != E &&
                    W &&
                    !a.some((e) => S(e) === E.id) &&
                    !M(e, E.id) &&
                    E.scroller.isConnected &&
                    (0, s.PW)(E.scroller) &&
                    _(E, (e, t) => I(E.scroller, e, t), E.scroller.getBoundingClientRect()) &&
                    (null != C && K(C.takeRecords()), X({ durationMs: performance.now() - R }))
                },
                Y = (t) =>
                  null != n &&
                  e.contains(t) &&
                  S(t) === n &&
                  "visible" === document.visibilityState &&
                  !M(e, n) &&
                  null != (0, s.PW)(t),
                K = (e) => {
                  let t = k
                  if (!O.signal.aborted && t)
                    for (let a of e)
                      a.target === t &&
                        "prompt" !== U &&
                        ("confirmed" !== U || !(a.time <= R)) &&
                        (x(a) ? Y(t) && X($ ? "unknown-at-accept" : { durationMs: a.time - R }) : ($ = !1))
                },
                Q = (e) => {
                  let t = new IntersectionObserver((e) => {
                    C === t && K(e)
                  }, p)
                  ;((C = t), t.observe(e))
                },
                Z = () => {
                  if (!D || null == n) return
                  let a = y(e, t).find((e) => S(e) === n)
                  a !== k && (C?.disconnect(), ($ = !1), (k = a), null != a && Q(a))
                },
                H = new MutationObserver(() => {
                  ;(Z(),
                    "prompt" !== U && !O.signal.aborted && N && null != E && null == A && (A = (0, i.n)(window, V)))
                })
              ;(L(),
                o.signal.addEventListener(
                  "abort",
                  () => {
                    ;(B(), window.clearTimeout(T))
                  },
                  { once: !0 },
                ),
                null != E &&
                  (P = new IntersectionObserver((e) => {
                    for (let t of e)
                      "prompt" !== U &&
                        ("confirmed" !== U || t.time > R) &&
                        E.row.isConnected &&
                        S(E.row) === E.id &&
                        (W = x(t))
                  }, p)).observe(E.row),
                H.observe(e, {
                  childList: !0,
                  subtree: !0,
                  attributes: !0,
                  attributeFilter: [
                    r.Fl.sidebarThreadId,
                    d,
                    "hidden",
                    r.Fl.sidebarSectionCollapsed,
                    r.Fl.sidebarProjectCollapsed,
                  ],
                }))
              let J = { capture: !0, passive: !0, signal: O.signal },
                ee = (e) => {
                  ;("prompt" === U && e.target instanceof Element && e.target.closest('[role="dialog"]')) || z()
                }
              for (let e of ["wheel", "touchmove", "pointerdown", "keydown", "visibilitychange"])
                document.addEventListener(e, ee, J)
              for (let e of ["pagehide", "popstate", "hashchange", "resize"]) window.addEventListener(e, ee, J)
              return {
                waitForConfirmation() {
                  ;((U = "prompt"), window.clearTimeout(j), window.clearTimeout(T))
                },
                acceptConfirmation(t) {
                  if ("prompt" === U && !o.signal.aborted)
                    try {
                      if (((R = t), !(0, s.PW)(e) || "visible" !== document.visibilityState)) return void z()
                      Z()
                      let a = null != E && e.contains(E.row) && S(E.row) === E.id
                      ;((N = a),
                        (W = a && w(E, E.scroller.getBoundingClientRect())),
                        (U = "confirmed"),
                        L(),
                        k && (($ = !0), C?.disconnect(), Q(k)))
                    } catch {
                      z()
                    }
                },
                finish(e) {
                  e ? "prompt" !== U && ((F = !0), G()) : z()
                },
              }
            })(l, e, c, t, o, n)
          } catch {
            c.abort()
            return
          }
        } catch {
          return
        }
    }
    function v() {
      let e = Array.from(document.querySelectorAll(c)).filter((e) => null != (0, s.PW)(e))
      return 1 === e.length ? e[0] : void 0
    }
    function y(e, t) {
      let a = `[${r.Fl.sidebarThreadId}="${CSS.escape(t)}"]`
      return Array.from(e.querySelectorAll(a))
    }
    function b(e, t, a, n) {
      let i = t.flatMap((t) => {
        let i = S(t)
        if (null == i || i === n || (null != a && a !== i)) return []
        let o = t.closest(r.IX.sidebarScroll) ?? e,
          l = o.getBoundingClientRect(),
          c = (0, s.PW)(t, l)
        return null == c ? [] : [{ id: i, row: t, rect: c, clip: l, scroller: o }]
      })
      return 1 === i.length ? i[0] : void 0
    }
    function w(e, t = e.clip) {
      return _(e, (t, a) => e.row.contains(document.elementFromPoint(t, a)), t)
    }
    function _({ rect: e, clip: t }, a, r = t) {
      if ((0, n.zf)()) return !1
      let i = Math.max(0, e.left, r.left),
        o = Math.min(window.innerWidth, e.right, r.right),
        l = Math.max(0, e.top, r.top),
        c = Math.min(window.innerHeight, e.bottom, r.bottom)
      if (o <= i || c <= l) return !1
      let d = Array.from(
          document.querySelectorAll(
            '[role="tooltip"], [data-sidebar-thread-drag-overlay], [data-sidebar-sticky-heading]',
          ),
        )
          .map((e) => (0, s.PW)(e))
          .filter((e) => null != e),
        u = (l + c) / 2
      return [0.25, 0.5, 0.75].some((e) => {
        let t = i + (o - i) * e
        return !d.some((e) => t >= e.left && t < e.right && u >= e.top && u < e.bottom) && a(t, u)
      })
    }
    function I(e, t, a) {
      let r = document.elementFromPoint(t, a)
      return null != r && e.contains(r)
    }
    function S(e) {
      let t = e.closest(u),
        a = t?.getAttribute(r.Fl.sidebarProjectListId)
      return null == a ? (t?.getAttribute(d) ?? null) : `project:${a}`
    }
    function M(e, t) {
      let a = e.querySelector(`[${d}="${CSS.escape(t)}"]`)
      if (null == a) return !1
      let n = t.startsWith("project:") ? r.Fl.sidebarProjectCollapsed : r.Fl.sidebarSectionCollapsed
      return !!a.closest(s.ME) || (a.hasAttribute(n) ? a : a.querySelector(`[${n}]`))?.getAttribute(n) === "true"
    }
    function x(e) {
      return (
        e.isIntersecting &&
        e.intersectionRect.width > 0 &&
        e.intersectionRect.height > 0 &&
        "isVisible" in e &&
        !0 === e.isVisible
      )
    }
  },
  BJjx(e, t, a) {
    var r = a("ekLq")
    let n = '[hidden], [data-sidebar-collapsed], [data-app-action-sidebar-section-collapsed="true"]'
    function i(e, t, a) {
      let n = a ?? e.closest(r.IX.sidebarScroll)?.getBoundingClientRect()
      return (
        Math.min(t.right, window.innerWidth, n?.right ?? 1 / 0) > Math.max(t.left, 0, n?.left ?? 0) &&
        Math.min(t.bottom, window.innerHeight, n?.bottom ?? 1 / 0) > Math.max(t.top, 0, n?.top ?? 0)
      )
    }
    a.d(
      t,
      {},
      {
        ME: n,
        PW: function (e, t) {
          if (!e.isConnected || e.closest(n) || !e.checkVisibility?.({ visibilityProperty: !0, opacityProperty: !0 }))
            return
          let a = e.getBoundingClientRect()
          return i(e, a, t) ? a : void 0
        },
        py: i,
      },
    )
  },
  Dh1c(e, t, a) {
    var r = a("fo2r"),
      n = a("meUz"),
      i = a("To5n"),
      o = a("Bl6U"),
      l = a("Iu8W"),
      s = a("hEJC"),
      c = a("Sd8U"),
      d = a("tSEg")
    let u = (0, r.un)(d.GD, ({ get: e, scope: t }) => {
      let { pathname: a, persistentWorkspace: r } = t.value
      if (null == r) return null
      let d = (0, s.EB)(a)
      if (!d && null == (0, i.B6)(n.RNG, a)) return null
      let { session: u } = r,
        p = e(l.eY, {
          clientThreadId: u.clientThreadId,
          conversationId: u.conversationId,
          hostId: d ? e(o.qX, u.conversationId) : u.hostId,
        })
      return (0, c.p)(null == p ? u.conversationId : null, "main", null, u.clientThreadId)
    })
    a.d(t, {}, { z: u })
  },
  WrLE(e, t, a) {
    var r = a("fo2r"),
      n = a("meUz"),
      i = a("JpbF"),
      o = a("SPnB"),
      l = a("pio6"),
      s = a("nlNF"),
      c = a("ay73"),
      d = a("OWtl"),
      u = a("nN6w"),
      p = a("r4QU"),
      g = a("jFzS"),
      h = a("t7lM"),
      f = a("gEXS"),
      m = a("sq4L"),
      v = a("RFDv"),
      y = a("kkgo"),
      b = a("d6Ff"),
      w = a("YHhr"),
      _ = a("QGyr")
    let I = (0, r.T1)(d.u, (e) => ({ pending: null }))
    function S(e, t, a) {
      let r = e.get(v.oN),
        n = t.startsWith("codex:thread:") ? (0, b.Pc)(t.slice(13)) : null,
        i = null != n && e.get(v.$h, { threadKey: n.key, locationId: null }),
        o = e.get(s.x2)
      if (
        (null != a &&
          null != o &&
          e.get(g.yY, a) &&
          (i || (t.startsWith("chatgpt:conversation:") && (0, l.td)(e, t.slice(21)))) &&
          (e.get(I, void 0).pending = {
            sectionKey: `custom:${a}`,
            pathname: o.pathname,
            reselectionCount: e.get(w.hg),
          }),
        null == r)
      )
        return
      let c = null
      t.startsWith("codex:project:") ? (c = t.slice(14)) : t.startsWith("chatgpt:project:") && (c = t.slice(16))
      let d = null != c && e.get(_.T8, r)?.projectId === c
      ;(i && (0, f.iA)(), (i || d) && (0, v.eU)(e, r, null))
    }
    function M(e, t, a, { beforeItemKey: r, beforeMove: o, onMove: l, onPlacementSettled: s, threadHostId: d } = {}) {
      let f = e.get(p.W),
        v = () => null != f && e.get(p.W) === f && e.get(g.QV).some(({ id: e }) => e === t)
      if (!v()) return void s?.(!1)
      let b = null == o ? null : (0, u.Iz)((0, g.Ub)(e, a)),
        w =
          null != b &&
          (d ?? (0, y.M0)(e.get, (0, n.JXB)(b))) !== n.iwv &&
          e.query.snapshot(c.yQ).getData()?.serverOrderedThreadIds?.includes(b) === !0,
        _ = () =>
          v()
            ? (0, i.pA)(
                e,
                { label: h.J.itemMoved, transitionQueueKey: `sidebar-custom-sections:${f}` },
                () => (
                  l?.(),
                  S(e, a, t),
                  (0, g.f2)(e, t, a, r, {
                    wasPinned: w,
                    updateSidebarThreadPinned: m.k,
                    threadHostId: d,
                    onPlacementSettled: s,
                  })
                ),
              ).value
            : void s?.(!1)
      return null == o || w
        ? _()
        : (async function (e) {
            let t
            try {
              t = await e
            } catch (e) {
              throw (s?.(!1), e)
            }
            return (t ? await _() : s?.(!1), t)
          })(o())
    }
    a.d(
      t,
      {},
      {
        Jy: I,
        Kv: function (e, t, a, r) {
          return M(e, t, a, {
            ...r,
            onPlacementSettled: (0, g.JO)(e, a, t, r?.onPlacementSettled),
            onMove: () => (0, v.wE)(e, `custom:${t}`, !0),
          })
        },
        Rh: S,
        WZ: function (e, t, a) {
          let r = e.get(o.PO).authenticatedAccountId
          ;(0, i.pA)(e, { label: h.J.itemMoved, transitionQueueKey: `sidebar-custom-sections:${r}` }, () => {
            ;(S(e, t), (0, g.B_)(e, t, void 0, "placement", (0, g.JO)(e, t, null, a)))
          })
        },
        X6: M,
      },
    )
  },
  CjgN(e, t, a) {
    a.d(t, { Rc: () => M, Cq: () => S, l1: () => I, FN: () => _ })
    var r = a("H5Qk"),
      n = a("bVeK"),
      i = a("X6Vn"),
      o = a("pxay"),
      l = a("WrLE"),
      s = a("alUj"),
      c = a("niyd"),
      d = a("fo2r"),
      u = a("VsZQ"),
      p = a("OWtl"),
      g = a("r4QU"),
      h = a("jFzS"),
      f = a("gbnW")
    function m(e) {
      let t,
        a,
        n,
        i,
        o,
        m,
        v,
        y,
        b,
        w = (0, c.c)(26),
        { itemKeys: _, onBeforeMove: I, onCreate: S, onClose: M, placement: x, section: A } = e
      w[0] !== _ ? ((t = void 0 === _ ? [] : _), (w[0] = _), (w[1] = t)) : (t = w[1])
      let P = t,
        k = (0, d.gh)(p.u),
        C = (0, u.A)()
      w[2] !== C || w[3] !== P || w[4] !== I || w[5] !== S || w[6] !== x || w[7] !== k || w[8] !== A
        ? ((a = async (e) => {
            if (null != A) return ((0, h.qF)(k, A.id, e), !0)
            let t = k.get(g.W)
            if (
              null == t ||
              (null != I && !(await I())) ||
              k.get(g.W) !== t ||
              null ==
                (0, h.Jn)(
                  k,
                  e ||
                    C.formatMessage({
                      id: "sidebarElectron.customSections.defaultName",
                      defaultMessage: "New section",
                    }),
                  P,
                  x,
                )
            )
              return !1
            for (let e of P) (0, l.Rh)(k, e)
            return !0
          }),
          (w[2] = C),
          (w[3] = P),
          (w[4] = I),
          (w[5] = S),
          (w[6] = x),
          (w[7] = k),
          (w[8] = A),
          (w[9] = a))
        : (a = w[9])
      let j = a,
        T = A?.name ?? "",
        q = null != A
      return (
        w[10] !== A
          ? ((n =
              null == A
                ? (0, r.zR)({ id: "sidebarElectron.customSections.createTitle", defaultMessage: "New section" })
                : (0, r.zR)({ id: "sidebarElectron.customSections.editTitle", defaultMessage: "Rename section" })),
            (w[10] = A),
            (w[11] = n))
          : (n = w[11]),
        w[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, r.zR)({
              id: "sidebarElectron.customSections.dialogSubtitle",
              defaultMessage: "Group chats and projects however you like",
            })),
            (o = (0, r.zR)({ id: "sidebarElectron.customSections.namePlaceholder", defaultMessage: "Section name" })),
            (m = (0, r.zR)({ id: "sidebarElectron.customSections.nameAriaLabel", defaultMessage: "Section name" })),
            (w[12] = i),
            (w[13] = o),
            (w[14] = m))
          : ((i = w[12]), (o = w[13]), (m = w[14])),
        w[15] !== A
          ? ((v =
              null == A
                ? (0, r.zR)({ id: "sidebarElectron.customSections.create", defaultMessage: "Create section" })
                : (0, r.zR)({ id: "sidebarElectron.customSections.save", defaultMessage: "Save" })),
            (w[15] = A),
            (w[16] = v))
          : (v = w[16]),
        w[17] !== v || w[18] !== n
          ? ((y = { title: n, subtitle: i, placeholder: o, ariaLabel: m, submit: v }),
            (w[17] = v),
            (w[18] = n),
            (w[19] = y))
          : (y = w[19]),
        w[20] !== M || w[21] !== j || w[22] !== y || w[23] !== T || w[24] !== q
          ? ((b = (0, s.jsx)(f.SidebarRenameDialog, {
              initialValue: T,
              trimOnSave: !0,
              requireNonEmpty: q,
              onSave: j,
              onClose: M,
              messages: y,
            })),
            (w[20] = M),
            (w[21] = j),
            (w[22] = y),
            (w[23] = T),
            (w[24] = q),
            (w[25] = b))
          : (b = w[25]),
        b
      )
    }
    var v = a("C90X"),
      y = a("B1od"),
      b = a("sq4L"),
      w = a("y5af")
    let _ = (0, r.zR)({ id: "sidebarCustomSections.removeFromSection", defaultMessage: "Remove from section" })
    function I(e, t = {}) {
      ;(0, i.qf)(e, m, t)
    }
    function S(e, t) {
      return {
        id: "new-section",
        icon: n.xFs,
        message: (0, r.zR)({ id: "sidebarCustomSections.createSection", defaultMessage: "New section" }),
        onSelect: () => I(e, { placement: t }),
      }
    }
    function M(e, t, { isPinned: a, onUnpin: i, sections: s, threadHostId: c }) {
      if (null == e.get(g.W)) return []
      let d = s ?? e.get(h.QV),
        u = Array.isArray(t) ? t : [t],
        p = d.find((e) => u.every((t) => e.itemKeys.includes(t))),
        f = u.filter((e) => d.some((t) => t.itemKeys.includes(e))),
        m = null == p ? null : `custom:${p.id}`,
        S = (t) => {
          let r = 1 === u.length ? (0, w.bO)(u[0]) : null
          if (null != r) return (0, o.H)(e, { threadKey: r, source: a && null != t ? "pinned" : m, destination: t })
        },
        x = (a) => {
          let r = (0, h.NS)(e.get, a)
          return null == r
            ? i(a)
            : Array.isArray(t) && !e.get(y.q_).has(r)
              ? Promise.resolve(!0)
              : (0, b.L)(e, r, "unpinForSectionMove", void 0, { hostId: c ?? null })
        },
        A = () => {
          let t = S(null)
          for (let a of f) (0, l.WZ)(e, a, t?.finish)
        }
      return [
        {
          id: "move-to-custom-section",
          icon: n.gYX,
          message: (0, r.zR)({ id: "sidebarCustomSections.moveTo", defaultMessage: "Move to section" }),
          submenu: [
            ...d.map((t) => ({
              id: `move-to-custom-section:${t.id}`,
              icon: n.gYX,
              message: v.O2.customSectionName,
              messageValues: { name: t.name },
              type: "checkbox",
              closeOnSelect: !0,
              checked: p?.id === t.id,
              onSelect: () => {
                if (p?.id === t.id) return void A()
                let r = S(`custom:${t.id}`),
                  n = [...u].reverse().filter((e) => !t.itemKeys.includes(e)),
                  o = (n) =>
                    (0, l.Kv)(e, t.id, n, {
                      beforeMove: a ? () => i(n) : void 0,
                      onPlacementSettled: r?.finish,
                      threadHostId: c,
                    })
                if (a)
                  n.reduce(
                    (e, t) =>
                      e.then(async () => {
                        await o(t)
                      }),
                    Promise.resolve(),
                  )
                else for (let e of n) o(e)
              },
            })),
            ...(0 === f.length
              ? []
              : [
                  {
                    id: "remove-from-custom-section",
                    icon: n.EjW,
                    message:
                      null == p
                        ? _
                        : (0, r.zR)({
                            id: "sidebarElectron.customSection.removeFromSection",
                            defaultMessage: "Remove from {section}",
                          }),
                    messageValues: null == p ? void 0 : { section: p.name },
                    onSelect: A,
                  },
                ]),
            ...(0 === d.length ? [] : [{ id: "custom-section-separator", type: "separator" }]),
            {
              id: "new-custom-section",
              icon: n.xFs,
              message: (0, r.zR)({ id: "sidebarCustomSections.newSection", defaultMessage: "New section\u2026" }),
              onSelect: () => {
                I(e, {
                  placement: null == p ? void 0 : { sectionId: p.id, side: "after" },
                  itemKeys: u,
                  onBeforeMove: a ? async () => (await Promise.all(u.map(x))).every((e) => e) : void 0,
                })
              },
            },
          ],
        },
      ]
    }
  },
}
//# sourceMappingURL=874977.c45f07b0d1.js.map
