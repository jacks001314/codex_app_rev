export const __rspack_esm_ids = [443093]
export const __webpack_modules__ = {
  r9fA(e, t, r) {
    var n = r("meUz")
    ;(r("G5p6"),
      r.d(
        t,
        {},
        {
          B: function (e, t, r) {
            return (
              (0, n.Qj8)(e) &&
              ("ACTIVE" === e.status || "PAUSED" === e.status) &&
              e.targetThreadId === t &&
              (e.remoteHost?.id ?? "local") === r
            )
          },
        },
      ))
  },
  c6i1(e, t, r) {
    var n = r("alUj"),
      a = r("Uokk")
    r.d(
      t,
      {},
      {
        y: function (e, t, r) {
          return {
            label:
              "undo" === e
                ? (0, n.jsx)(a.A, { id: "codex.archiveInfo.undoLink", defaultMessage: "Undo" })
                : (0, n.jsx)(a.A, { id: "codex.archiveInfo.viewLink", defaultMessage: "View" }),
            onClick: t,
          }
        },
      },
    )
  },
  hEYZ(e, t, r) {
    var n = r("fo2r"),
      a = r("OWtl")
    let i = null,
      l = 0,
      o = new Set(),
      s = (0, n.SZ)(a.u, c, ({ set: e }) => (e(c()), d(() => e(c()))))
    function d(e) {
      return (
        o.add(e),
        () => {
          o.delete(e)
        }
      )
    }
    function c() {
      return l > 0
    }
    function u() {
      for (let e of o) e()
    }
    r.d(
      t,
      {},
      {
        Xf: function (e) {
          i?.(e)
        },
        Yv: c,
        o2: s,
        ou: function (e) {
          return (
            (i = e),
            () => {
              i === e && (i = null)
            }
          )
        },
        vb: d,
        yw: function (e) {
          if (!(e instanceof HTMLElement)) return !0
          let t = e.closest("[contenteditable]")
          return (
            !e.isContentEditable &&
            (null == t || "false" === t.getAttribute("contenteditable")) &&
            null ==
              e.closest(
                'input, textarea, select, [role="slider"], [role="spinbutton"], [role="combobox"], [role="listbox"], [role="grid"], [role="tree"], [role="tablist"], [role="menu"]',
              )
          )
        },
        zq: function () {
          let e = !0
          return (
            (l += 1),
            u(),
            () => {
              e && ((e = !1), (l = Math.max(0, l - 1)), u())
            }
          )
        },
      },
    )
  },
  K7xT(e, t, r) {
    var n = r("nuXe"),
      a = r.n(n),
      i = r("fo2r"),
      l = r("OWtl"),
      o = r("DZgh"),
      s = r("tCrR"),
      d = r("a8ri"),
      c = r("Wn0a")
    let u = (0, i.i1)(l.u, ({ localProjectId: e, projectId: t }, { get: r }) => {
      let n = r(s.qQ, e)
      if (!r(d.l)) return n
      let i = r(s.qQ, t),
        l =
          null != n && null != i && n.key !== i.key
            ? {
                ...n,
                materializationScopes: [...(n.materializationScopes ?? []), i, ...(i.materializationScopes ?? [])],
              }
            : (n ?? i),
        u = r(c.hC, t)
      if (null == l || null == u || "manual" !== r(o.by).projectSortMode) return l
      let h = "codex:thread:local:",
        f = u.filter((e) => e.startsWith(h)).map((e) => e.slice(h.length))
      return {
        ...l,
        manualThreadIds: a()([...f, ...(l.manualThreadIds ?? [])]),
        materializationScopes: l.materializationScopes?.map((e) => ({
          ...e,
          manualThreadIds: a()([...f, ...(e.manualThreadIds ?? [])]),
        })),
      }
    })
    r.d(t, {}, { a: u })
  },
  igLj(e, t, r) {
    var n = r("alUj"),
      a = r("niyd"),
      i = r("AApV"),
      l = r("Uokk"),
      o = r("ygO2"),
      s = r("fUne"),
      d = r("mUDD")
    r.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            r,
            c,
            u,
            h,
            f,
            g,
            m,
            p,
            v,
            y,
            I,
            k,
            b,
            j,
            S,
            w,
            A = (0, a.c)(67),
            {
              open: E,
              returnFocusTo: M,
              onOpenChange: x,
              onConfirm: P,
              count: C,
              hasRunningTasks: T,
              hasScheduledTasks: R,
              group: O,
              suggestedGroupLabel: F,
              isArchiving: Y,
            } = e,
            N = void 0 !== T && T,
            D = void 0 !== R && R,
            [_, G] = (0, i.useState)(null)
          if (!E) return null
          let B = Y ? (_ ?? C) : C
          if (N) {
            let e, a
            ;(A[0] !== B
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.archiveProjectThreads.confirmRunningTitle",
                  defaultMessage: "{count, plural, one {Stop and archive # chat?} other {Stop and archive # chats?}}",
                  values: { count: B },
                })),
                (A[0] = B),
                (A[1] = e))
              : (e = A[1]),
              (t = e),
              A[2] !== B || A[3] !== D
                ? ((a = D
                    ? (0, n.jsx)(l.A, {
                        id: "sidebarElectron.archiveProjectThreads.confirmRunningScheduledSubtitle",
                        defaultMessage:
                          "Archiving will stop ongoing work and remove scheduled tasks, preventing future runs. You can restore {count, plural, one {the chat} other {the chats}} later in settings.",
                        values: { count: B },
                      })
                    : (0, n.jsx)(l.A, {
                        id: "sidebarElectron.archiveProjectThreads.confirmRunningSubtitle",
                        defaultMessage:
                          "Archiving will stop any ongoing work. You can restore {count, plural, one {the chat} other {the chats}} later in settings.",
                        values: { count: B },
                      })),
                  (A[2] = B),
                  (A[3] = D),
                  (A[4] = a))
                : (a = A[4]),
              (r = a))
          } else if (D) {
            let e, a
            ;(A[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.archiveSelectedThreads.confirmScheduledTitle",
                  defaultMessage: "Archive chats and remove scheduled tasks?",
                })),
                (A[5] = e))
              : (e = A[5]),
              (t = e),
              A[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, n.jsx)(l.A, {
                    id: "sidebarElectron.archiveSelectedThreads.removeSchedulesWarning",
                    defaultMessage: "This removes their scheduled tasks and stops future runs",
                  })),
                  (A[6] = a))
                : (a = A[6]),
              (r = a))
          } else {
            let e, a
            ;(A[7] !== B
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.archiveProjectThreads.confirmTitle",
                  defaultMessage: "{count, plural, one {Archive # chat?} other {Archive # chats?}}",
                  values: { count: B },
                })),
                (A[7] = B),
                (A[8] = e))
              : (e = A[8]),
              (t = e),
              A[9] !== O
                ? ((a =
                    O?.kind !== "project"
                      ? (0, n.jsx)(l.A, {
                          id: "sidebarElectron.archiveSelectedThreads.confirmSubtitle",
                          defaultMessage:
                            "This will archive the selected chats. You can find them later in your archived chats",
                        })
                      : (0, n.jsx)(l.A, {
                          id: "sidebarElectron.archiveProjectThreads.confirmSubtitle",
                          defaultMessage:
                            "This will archive the chats in {projectLabel}. You can find them later in your archived chats",
                          values: { projectLabel: O.label },
                        })),
                  (A[9] = O),
                  (A[10] = a))
                : (a = A[10]),
              (r = a))
          }
          if (O?.kind !== "priority" || N) {
            if (null != F) {
              let e
              if (
                (A[17] !== B || A[18] !== N || A[19] !== F
                  ? ((e = N
                      ? (0, n.jsx)(l.A, {
                          id: "sidebarElectron.archiveSuggestion.stopAndArchiveTitle",
                          defaultMessage:
                            "Stop work and archive {count, plural, one {# chat} other {# chats}} in {groupName}?",
                          values: { count: B, groupName: F },
                        })
                      : (0, n.jsx)(l.A, {
                          id: "sidebarElectron.archiveSuggestion.scopeWarning",
                          defaultMessage: "Archive {count, plural, one {# chat} other {# chats}} in {groupName}?",
                          values: { count: B, groupName: F },
                        })),
                    (A[17] = B),
                    (A[18] = N),
                    (A[19] = F),
                    (A[20] = e))
                  : (e = A[20]),
                (t = e),
                !N && !D)
              ) {
                let e
                ;(A[21] !== B
                  ? ((e = (0, n.jsx)(l.A, {
                      id: "sidebarElectron.archiveSuggestion.restoreHint",
                      defaultMessage:
                        "You can restore {count, plural, one {the chat} other {the chats}} later in settings",
                      values: { count: B },
                    })),
                    (A[21] = B),
                    (A[22] = e))
                  : (e = A[22]),
                  (r = e))
              }
            }
          } else {
            let e, a, i
            ;(A[11] !== B
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.priorityThreads.archiveConfirmationTitle",
                  defaultMessage: "{count, plural, one {Archive # priority chat?} other {Archive # priority chats?}}",
                  values: { count: B },
                })),
                (A[11] = B),
                (A[12] = e))
              : (e = A[12]),
              (t = e),
              A[13] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, n.jsx)(l.A, {
                    id: "sidebarElectron.priorityThreads.archiveConfirmationDescription",
                    defaultMessage: "Recent chats won\u2019t be archived",
                  })),
                  (A[13] = a))
                : (a = A[13]))
            let o = a
            ;(A[14] !== D || A[15] !== r
              ? ((i = D
                  ? (0, n.jsxs)(n.Fragment, {
                      children: [
                        (0, n.jsx)("span", { className: "block", children: r }),
                        (0, n.jsx)("span", { className: "block", children: o }),
                      ],
                    })
                  : o),
                (A[14] = D),
                (A[15] = r),
                (A[16] = i))
              : (i = A[16]),
              (r = i))
          }
          if (Y) {
            let e
            ;(A[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.archiveProjectThreads.archiving",
                  defaultMessage: "Archiving\u2026",
                })),
                (A[23] = e))
              : (e = A[23]),
              (c = e))
          } else if (N) {
            let e
            ;(A[24] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.archiveProjectThreads.confirmRunning",
                  defaultMessage: "Stop and archive",
                })),
                (A[24] = e))
              : (e = A[24]),
              (c = e))
          } else if (D) {
            let e
            ;(A[25] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.archiveSelectedThreads.confirmScheduled",
                  defaultMessage: "Archive and remove",
                })),
                (A[25] = e))
              : (e = A[25]),
              (c = e))
          } else if (O?.kind === "priority") {
            let e
            ;(A[26] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.priorityThreads.archiveConfirm",
                  defaultMessage: "Archive",
                })),
                (A[26] = e))
              : (e = A[26]),
              (c = e))
          } else {
            let e
            ;(A[27] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.archiveProjectThreads.confirm",
                  defaultMessage: "Archive all",
                })),
                (A[27] = e))
              : (e = A[27]),
              (c = e))
          }
          ;(A[28] !== M || A[29] !== _
            ? ((u = {
                onCloseAutoFocus: (e) => {
                  null == _ &&
                    M instanceof HTMLElement &&
                    M.isConnected &&
                    document.activeElement === document.body &&
                    (e.preventDefault(), M.focus({ preventScroll: !0 }))
                },
              }),
              (A[28] = M),
              (A[29] = _),
              (A[30] = u))
            : (u = A[30]),
            A[31] !== Y || A[32] !== x
              ? ((h = (e) => {
                  e || Y || x(!1)
                }),
                (A[31] = Y),
                (A[32] = x),
                (A[33] = h))
              : (h = A[33]),
            A[34] !== C || A[35] !== P
              ? ((f = (e) => {
                  ;(e.preventDefault(), G(C), P())
                }),
                (A[34] = C),
                (A[35] = P),
                (A[36] = f))
              : (f = A[36]),
            A[37] !== t
              ? ((g = (0, n.jsx)(s.L3, { className: "contents", children: t })), (A[37] = t), (A[38] = g))
              : (g = A[38]),
            A[39] !== D
              ? ((m =
                  null == D &&
                  (0, n.jsx)("span", {
                    className: "block",
                    children: (0, n.jsx)(l.A, {
                      id: "sidebarElectron.archiveSelectedThreads.possibleSchedulesWarning",
                      defaultMessage: "Archiving also removes any scheduled tasks attached to these chats",
                    }),
                  })),
                (A[39] = D),
                (A[40] = m))
              : (m = A[40]),
            A[41] !== r || A[42] !== m
              ? ((p = (0, n.jsxs)(s.rr, { className: "contents", children: [r, m] })),
                (A[41] = r),
                (A[42] = m),
                (A[43] = p))
              : (p = A[43]),
            A[44] !== g || A[45] !== p
              ? ((v = (0, n.jsx)(d.OO, {
                  children: (0, n.jsx)(d.c7, {
                    subtitleTone: "secondary",
                    subtitleClassName: "break-words",
                    title: g,
                    subtitle: p,
                  }),
                })),
                (A[44] = g),
                (A[45] = p),
                (A[46] = v))
              : (v = A[46]),
            A[47] !== x ? ((y = () => x(!1)), (A[47] = x), (A[48] = y)) : (y = A[48]),
            A[49] === Symbol.for("react.memo_cache_sentinel")
              ? ((I = (0, n.jsx)(l.A, {
                  id: "sidebarElectron.archiveProjectThreads.cancel",
                  defaultMessage: "Cancel",
                })),
                (A[49] = I))
              : (I = A[49]),
            A[50] !== Y || A[51] !== y
              ? ((k = (0, n.jsx)(o.$, {
                  className: "focus-visible:ring-2 focus-visible:ring-ring",
                  color: "secondary",
                  type: "button",
                  disabled: Y,
                  onClick: y,
                  children: I,
                })),
                (A[50] = Y),
                (A[51] = y),
                (A[52] = k))
              : (k = A[52]))
          let K = Y || 0 === C
          return (
            A[53] !== c || A[54] !== K
              ? ((b = (0, n.jsx)(o.$, {
                  className: "focus-visible:ring-2 focus-visible:ring-ring",
                  color: "danger",
                  type: "submit",
                  disabled: K,
                  children: c,
                })),
                (A[53] = c),
                (A[54] = K),
                (A[55] = b))
              : (b = A[55]),
            A[56] !== k || A[57] !== b
              ? ((j = (0, n.jsx)(d.OO, { children: (0, n.jsxs)(d.Es, { children: [k, b] }) })),
                (A[56] = k),
                (A[57] = b),
                (A[58] = j))
              : (j = A[58]),
            A[59] !== j || A[60] !== f || A[61] !== v
              ? ((S = (0, n.jsxs)(d.R4, { as: "form", onSubmit: f, children: [v, j] })),
                (A[59] = j),
                (A[60] = f),
                (A[61] = v),
                (A[62] = S))
              : (S = A[62]),
            A[63] !== S || A[64] !== u || A[65] !== h
              ? ((w = (0, n.jsx)(s.lG, { contentProps: u, open: !0, onOpenChange: h, size: "compact", children: S })),
                (A[63] = S),
                (A[64] = u),
                (A[65] = h),
                (A[66] = w))
              : (w = A[66]),
            w
          )
        },
      },
    )
  },
  Yc7Y(e, t, r) {
    var n = r("HFi9"),
      a = r.n(n),
      i = r("GJA8"),
      l = r.n(i),
      o = r("fo2r"),
      s = r("Dgwo"),
      d = r("Biv6"),
      c = r("SPnB"),
      u = r("qKlE"),
      h = r("r9fA"),
      f = r("Ioto"),
      g = r("CkUE"),
      m = r("ay73"),
      p = r("OWtl"),
      v = r("kfGJ"),
      y = r("r6TF"),
      I = r("d6Ff"),
      k = r("EJne")
    async function b(e, t) {
      await (0, s.V)(e, t.hostId).archiveConversation(t.conversationId, {
        useAppServerPins: e.get(m.XF),
        source: "project_archive",
      })
    }
    r.d(
      t,
      {},
      {
        Mx: function (e) {
          let t = e.map((e) => e.key)
          return (0, o.un)(p.u, ({ get: r }) => {
            let n = (0, y.r4)(r, t).some((e) => {
                if ("local" !== e.kind || null == e.conversationId) return !1
                let t = r(d.F9, e.conversationId)
                return (
                  (t?.type === "notLoaded" ? e.summary?.threadRuntimeStatus : (t ?? e.summary?.threadRuntimeStatus))
                    ?.type === "active"
                )
              }),
              a = r(u.Pu),
              { data: i } = a
            return null == i ||
              (i.fetchedFor?.accountId ?? null) !== r(c.chatGptAuthenticatedAccountId$) ||
              (i.fetchedFor?.userId ?? null) !== r(c.chatGptAuthenticatedUserId$) ||
              a.isError
              ? {
                  hasRunningTasks: n,
                  hasScheduledTasks: !!(a.isEnabled && e.some((e) => null != e.conversationId)) && null,
                }
              : {
                  hasRunningTasks: n,
                  hasScheduledTasks: e.some((e) =>
                    i.items.some((t) => (0, h.B)(t, e.conversationId, e.hostId ?? v.fI)),
                  ),
                }
          })
        },
        PC: async function ({ scope: e, archiveableTasks: t, currentThreadKey: r, onArchived: n }) {
          let a = await (0, k.o)(t, 8, async (t) => {
              try {
                return (
                  await b(e, t),
                  n?.({
                    redo: () => b(e, t),
                    undo: () =>
                      (async function (e, t) {
                        await (0, s.V)(e, t.hostId).unarchiveConversation(t.conversationId, {
                          useAppServerPins: e.get(m.XF),
                          restorePin: !0,
                        })
                      })(e, t),
                  }),
                  { ok: !0, task: t }
                )
              } catch {
                return { ok: !1, task: t }
              }
            }),
            i = a.filter((e) => e.ok)
          return {
            succeededCount: i.length,
            failedCount: a.length - i.length,
            archivedCurrentThread: null != r && i.some((e) => e.task.threadKey === r),
          }
        },
        YA: async function (e, t, r = "mark-read") {
          let n = e.get(c.chatGptAuthenticatedAccountId$),
            i = e.get(c.chatGptAuthenticatedUserId$)
          return {
            failedCount: (
              await (0, k.T)(t, 8, async (t) => {
                if (e.get(c.chatGptAuthenticatedAccountId$) !== n || e.get(c.chatGptAuthenticatedUserId$) !== i)
                  return t.map((e) => ({ ok: !1, task: e }))
                let o = l()(
                  a()(t, (e) => e.hostId),
                  async (t, n) =>
                    (0, s.V)(e, n).markConversationsAsRead(
                      t.map((e) => e.conversationId),
                      r,
                    ),
                )
                return Promise.all(
                  t.map(async (t) => {
                    try {
                      let [r] = await Promise.all([o[t.hostId], (0, g.l)(e.get, t.conversationId)?.markRead()])
                      return { ok: !r.includes(t.conversationId), task: t }
                    } catch {
                      return { ok: !1, task: t }
                    }
                  }),
                )
              })
            ).filter((e) => !e.ok).length,
          }
        },
        _Z: function (e, t) {
          return (function (e, t = (e, t) => (t ? [e] : [])) {
            return e.flatMap((e) =>
              "local" === e.kind && null != e.summary
                ? t(e.summary.conversationId, e.summary.hasUnreadTurn).map((t) => ({
                    kind: "local",
                    conversationId: t,
                    hostId: e.summary.hostId,
                  }))
                : [],
            )
          })(
            (0, y.ZI)(e, t),
            (t, r) => (0, f.sB)(e, { conversationId: t, fallbackRootUnread: r }).unreadConversationIds,
          )
        },
        qO: function (e) {
          return e.flatMap((e) =>
            "local" === e.kind && null != e.conversationId
              ? [
                  {
                    kind: "local",
                    conversationId: e.conversationId,
                    hostId: e.hostId ?? v.fI,
                    threadKey: (0, I.z3)(e.conversationId),
                  },
                ]
              : [],
          )
        },
      },
    )
  },
  zApJ(e, t, r) {
    var n = r("RqCy"),
      a = r("z5kY"),
      i = r("SPnB"),
      l = r("OFP1"),
      o = r("nlNF"),
      s = r("OWtl"),
      d = r("khOd"),
      c = r("preB"),
      u = r("B5Qz"),
      h = r("yx3a"),
      f = r("RFDv")
    let g = (0, n.Q8)(s.u, (e, t, { get: r }) =>
        e.derived$(null, () => {
          let e = r(u.CO)
          if (null == e || !1 === r(h.Q8) || ("chatgpt" === t && !(0, f.sV)(r(l.rQ)))) return []
          let n = r(a.kQ)
          return e.hostIds.flatMap((e) => {
            let t = n?.[e]
            return null == t || 0 === t.length
              ? []
              : [
                  {
                    key: `activity-unread:${e}`,
                    hostIds: [e],
                    sortKey: "updated_at",
                    filter: { cwdValues: [], cwdPrefixes: [], includeThreadIds: t, excludeThreadIds: [] },
                  },
                ]
          })
        }),
      ),
      m = (0, n.Q8)(s.u, (e, t, { get: r }) =>
        e.derived$(null, () => {
          let e = !1
          for (let n of r(g, t)) {
            let t = r(u.Jm, n)
            if (t?.pageState.isLoading !== !1) return "loading"
            e = e || null == t.keys || 0 === t.keys.length
          }
          return e ? "unavailable" : "empty"
        }),
      )
    r.d(
      t,
      {},
      {
        Fe: m,
        nR: function (e, t, r) {
          return e.watch(({ get: n }) => {
            let l = n(u.CO)
            if ((n(i.chatGptAuthenticatedAccountId$), n(i.chatGptAuthenticatedUserId$), null == l)) return
            let s = [],
              h = e.watch(({ get: e }) => {
                let n
                if ((e(a.kQ), (n = e(o.x2)), e(d.GB) && null != n && "home" !== (0, c.IT)(n, e))) return
                let i = e(g, t)
                if (i === s) return
                let u = new Set(i.map((e) => e.key))
                for (let e of s) u.has(e.key) || l.releasePage(e)
                ;((s = i), Promise.all(i.map((e) => l.ensurePage(e, 10, r))).catch(() => {}))
              })
            return () => {
              for (let e of (h(), s)) l.releasePage(e)
            }
          })
        },
        rx: g,
      },
    )
  },
  kvw1(e, t, r) {
    var n = r("Euaq"),
      a = r("fo2r"),
      i = r("E8Sp"),
      l = r("Dgwo"),
      o = r("Biv6"),
      s = r("dbK8"),
      d = r("qKlE"),
      c = r("Ro2M"),
      u = r("VrzK"),
      h = r("LPlN"),
      f = r("Kktf"),
      g = r("QmkR"),
      m = r("jAnS"),
      p = r("X6Vn"),
      v = r("SGsN"),
      y = r("svjy"),
      I = r("nlNF"),
      k = r("K7xT"),
      b = r("OWtl")
    r("G5p6")
    var j = r("B5Qz"),
      S = r("E7pP"),
      w = r("Yc7Y"),
      A = r("vHQN"),
      E = r("wHcA"),
      M = r("jFzS"),
      x = r("FHI1"),
      P = r("DZgh"),
      C = r("ys6k"),
      T = r("pasN"),
      R = r("GH6z"),
      O = r("tCrR"),
      F = r("eJrd"),
      Y = r("r6TF"),
      N = r("sHm2")
    let D = (0, a.vP)(b.u, !1)
    function _(e, t, r, n) {
      let a = e.get(N.On, r),
        i = "chats" === t.kind ? e.get(F.Ht, r) : null,
        l = e.get(N.vs, {
          sidebarMode: r,
          recentChatFilters: i,
          chatGptSource: (0, h.Q2)(e, { ...a, history: "chats" === t.kind ? n : "sidebar" }),
        })
      return { scope: e, group: t, sidebarMode: r, options: a, projection: l, recentChatFilters: i }
    }
    async function G({ scope: e, group: t, sidebarMode: r, options: n, projection: a }) {
      let i = [],
        l = []
      if ("codex-project" === t.kind) {
        let e = [...a.orderedPinnedProjectGroups, ...a.allCodexProjectGroups].find(({ projectId: e }) => e === t.id)
        if (null == e) return null
        i = e.threadKeys
      } else if ("connection" === t.kind) {
        let n = e.get(P.sS, r).connectionGroups?.find(({ key: e }) => e === t.id)
        if (null == n) return null
        i = n.threadKeys
      } else if ("chats" === t.kind)
        for (let e of a.layout.chatKeys) {
          let t = a.conversationByKey.get(e)
          t?.source === "codex"
            ? i.push(t.threadKey)
            : t?.source === "chatgpt" && "optimistic" !== t.target.kind && l.push(t.target.conversationId)
        }
      else if ("chatgpt-project" === t.kind) {
        let r = a.chatGptProjectTargets.find(({ project: e }) => e.gizmo.id === t.id)
        if (null == r) return null
        let n = await e.query.fetch(g.YY, [t.id]),
          o = new Set(e.get(M.fM).sections.flatMap(({ itemKeys: e }) => e))
        ;((l = n
          .filter(
            (e) =>
              !e.is_starred &&
              !o.has(`chatgpt:conversation:${e.id}`) &&
              (0, u.r)(e.conversation_origin, r.conversationFilter),
          )
          .map(({ id: e }) => e)),
          (i = r.localThreadKeys))
      } else {
        let r = new Map()
        for (let e of [...a.orderedPinnedProjectGroups, ...a.allCodexProjectGroups])
          r.set((0, x.eZ)(e.projectId), { source: "codex", group: e })
        for (let e of a.chatGptProjectTargets) r.set((0, x.ky)(e.project.gizmo.id), e)
        let o = e.get(M.fM),
          s = o.sections.filter(({ id: e }) => e === t.id),
          [d] = (0, E.o2)({
            conversationByKey: a.conversationByKey,
            pinnedKeys: new Set(a.layout.pinnedKeys),
            projectByKey: r,
            source: n.source,
            state: { ...o, sections: s },
          })
        if (null == d) return null
        ;((l =
          0 === d.chatGptProjectIds.length
            ? d.chatGptConversationIds
            : (0, E.kb)({
                conversationFilter: n.conversationFilter,
                projectConversations: await e.query.fetch(g.YY, d.chatGptProjectIds),
                section: d,
                allCustomSectionItemKeys: o.sections.flatMap((e) => e.itemKeys),
              })),
          (i = d.threadKeys))
      }
      let o = [...new Set(i)],
        s = (0, Y.r4)(e.get, o)
      return 0 === (0, w.qO)(s).length && 0 === l.length
        ? null
        : { threadKeys: o, initialEntries: s, chatGptConversationIds: [...new Set(l)] }
    }
    r.d(
      t,
      {},
      {
        suggestSidebarGroupArchive: async function (e, t, r, a) {
          let u = () => a() && !e.get(p.O0) && !e.get(C.F4, r) && ("work" === e.get(T.lP) ? "chatgpt" : "codex") === r
          if ((await E("suggestion")) == null || !u()) return
          let b = e.get(y.g),
            w = e
              .get(v.Id)
              .info(
                b.formatMessage(
                  {
                    id: "sidebarElectron.archiveSuggestion.offer",
                    defaultMessage: "Archive the remaining chats in {groupName}?",
                    description:
                      "Optional bulk archive suggestion after archiving several chats individually; groupName names a sidebar list, project, connection or section",
                  },
                  { groupName: t.label },
                ),
                {
                  primaryAction: {
                    label: b.formatMessage({
                      id: "sidebarElectron.archiveSuggestion.review",
                      defaultMessage: "Review",
                      description:
                        "Opens the confirmation dialog to review a suggested bulk archive without archiving any chats",
                    }),
                    onClick: async function () {
                      w.close()
                      let r = await E("review")
                      if (null == r || !u()) return
                      let n = e.get(I.x2)?.pathname,
                        l = null == n ? null : (0, m.jR)(n)?.params.conversationId,
                        o = null == l ? null : decodeURIComponent(l)
                      ;(0, p.qf)(e, R.q, {
                        ...r,
                        projectLabel: t.label,
                        currentChatGptConversationId: null == o ? null : (e.get(f.jS, o) ?? o),
                        onArchivedCurrentThread: () => {
                          ;(0, i.oo)(e, "/")
                        },
                        suggestedGroupLabel: t.label,
                        canArchive: a,
                      })
                    },
                  },
                },
              )
          async function E(i) {
            if (e.get(D) || !u()) return null
            e.set(D, !0)
            try {
              let a = _(e, t, r, "sidebar")
              if ("suggestion" === i) {
                let e = await G(a)
                if (null != e || !u()) return e
              }
              if (
                (await (async function ({
                  scope: e,
                  group: t,
                  sidebarMode: r,
                  options: a,
                  projection: i,
                  recentChatFilters: u,
                }) {
                  let f = (0, N.mb)(u, a.loadHistory),
                    m = e.get(j.CO),
                    p = "chatgpt-project" === t.kind ? i.linkedLocalProjectIdByChatGptProjectId.get(t.id) : void 0,
                    v = null != p || ("chatgpt-project" !== t.kind && "chatgpt" !== a.source && f.codex),
                    y =
                      "connection" === t.kind
                        ? e.get(P.sS, r).connectionGroups?.find(({ key: e }) => e === t.id)
                        : null,
                    I = e.get(A.F)
                  "codex-project" === t.kind
                    ? (I = e.get(O.qQ, t.id))
                    : "chatgpt-project" === t.kind && null != p
                      ? (I = e.get(k.a, { localProjectId: p, projectId: t.id }))
                      : "connection" === t.kind && (I = e.get(O.fj, y?.hostId ?? "local"))
                  let b = async (e) => {
                      if (null != m && null != e)
                        for (await m.ensurePage(e, 100); m.getPageState(e).hasMore;) {
                          let t = [e, ...(e.materializationScopes ?? [])],
                            r = t.reduce((e, t) => e + (m.getKeys(t)?.length ?? 0), 0)
                          if (
                            (await m.loadMore(e, 100),
                            m.getPageState(e).hasMore && t.reduce((e, t) => e + (m.getKeys(t)?.length ?? 0), 0) <= r)
                          )
                            throw Error("Sidebar history did not finish loading")
                        }
                    },
                    w = [e.query.getOrFetch(d.Pu)]
                  if (
                    (u?.scheduledRuns === !1 &&
                      (e.get(c.PR).isEnabled && w.push(e.query.getOrFetch(c.PR)),
                      e.get(d.MF).isEnabled && w.push(e.query.getOrFetch(d.MF))),
                    v &&
                      ("connection" !== t.kind || "cloud" !== t.id) &&
                      (null != m
                        ? w.push(b(I))
                        : w.push(
                            Promise.all(
                              e.get(o.Dj).map(async (t) => {
                                let r = (0, l.V)(e, t),
                                  a = await (0, n.DX)(
                                    {
                                      sendRequest: (e, t, n) => r.sendRequest(e, t, n),
                                      recentConversationsSortKey: "updated_at",
                                    },
                                    { modelProviders: null, originators: (0, s.u)(t) },
                                  )
                                await r.observeCatalogThreads(a)
                              }),
                            ),
                          )),
                    a.loadHistory && ("custom" === t.kind || ("chats" === t.kind && f.chatgpt)))
                  ) {
                    let r = (0, h.uf)({
                      usesCatalog: "custom" === t.kind && null != m,
                      sourceHostId: e.get(S.n),
                      flatConversationHistory: a.flatConversationHistory,
                      conversationFilter: a.conversationFilter,
                    })
                    if (null != r) w.push(b(r))
                    else {
                      let t = async (t) => {
                        let r = () => e.get(t, a.flatConversationHistory)
                        for (await r().refetch({ throwOnError: !0 }); r().hasNextPage;)
                          await r().fetchNextPage({ throwOnError: !0 })
                      }
                      ;("tasks" !== a.conversationFilter && w.push(t(g.ti)),
                        "chats" !== a.conversationFilter && w.push(t(g.xy)))
                    }
                    if ("custom" === t.kind) {
                      let r = (e.get(M.fM).sections.find(({ id: e }) => e === t.id)?.itemKeys ?? []).flatMap((e) =>
                        e.startsWith("chatgpt:conversation:") ? [e.slice(21)] : [],
                      )
                      r.length > 0 && w.push(e.query.getOrFetch(g.VA, r))
                    }
                  }
                  await Promise.all(w)
                })(a),
                !u())
              )
                return null
              return await G(_(e, t, r, "server"))
            } catch {
              return (
                a() &&
                  e
                    .get(v.Id)
                    .danger(
                      e
                        .get(y.g)
                        .formatMessage(
                          {
                            id: "sidebarElectron.archiveSuggestion.loadError",
                            defaultMessage: "Couldn't load all chats in {groupName}",
                            description:
                              "Error shown when the remaining chats in a sidebar group cannot all be loaded for a bulk archive suggestion",
                          },
                          { groupName: t.label },
                        ),
                      { errorAnalytics: { toastId: "sidebarArchiveSuggestion.loadError" } },
                    ),
                null
              )
            } finally {
              e.set(D, !1)
            }
          }
        },
      },
    )
  },
  sOd5(e, t, r) {
    var n = r("H5Qk"),
      a = r("JpbF"),
      i = r("SGsN"),
      l = r("svjy"),
      o = r("EJne")
    r.d(
      t,
      {},
      {
        Q: async function (e, t, { onRedoSuccess: r, onUndoSuccess: s } = {}) {
          let d,
            c = []
          return {
            value: await (0, a.vJ)(
              e,
              {
                label: (0, n.zR)({ id: "appUndo.bulkArchiveRestored", defaultMessage: "Chats restored" }),
                onRedoError: () => {
                  e.get(i.Id).danger(
                    e
                      .get(l.g)
                      .formatMessage({ id: "sidebarBulkArchive.redoError", defaultMessage: "Failed to archive chats" }),
                    { errorAnalytics: { toastId: "sidebarBulkArchive.redoError" } },
                  )
                },
                onRedoSuccess: r,
                onUndoError: () => {
                  e.get(i.Id).danger(
                    e
                      .get(l.g)
                      .formatMessage({
                        id: "sidebarBulkArchive.undoError",
                        defaultMessage: "Failed to restore archived chats",
                      }),
                    { errorAnalytics: { toastId: "sidebarBulkArchive.undoError" } },
                  )
                },
                onUndoSuccess: s,
                transitionQueueKey: "sidebar-bulk-archive",
              },
              {
                onCommit: (e, t) => {
                  d = t
                },
                perform: () => t((e) => c.push(e)),
                redo: async () => {
                  await (0, o.o)(c, 8, (e) => e.redo())
                },
                shouldCommit: () => c.length > 0,
                undo: async () => {
                  await (0, o.o)(c, 8, (e) => e.undo())
                },
              },
            ),
            undoHandler: d,
          }
        },
      },
    )
  },
  vHQN(e, t, r) {
    var n = r("fo2r"),
      a = r("ay73"),
      i = r("OWtl"),
      l = r("Pv8s"),
      o = r("p6VP"),
      s = r("jFzS"),
      d = r("pSzu"),
      c = r("tCrR")
    let u = (0, n.un)(i.u, ({ get: e }) => ({
        ...e(c.H1),
        materializationScopes: [
          { ...(0, l.I7)(void 0, e(a.yQ).data?.threadIds), key: "flat-project-unmatched-materialization" },
        ],
      })),
      h = (0, n.un)(i.u, ({ get: e }) =>
        (0, l.I7)("manual" === e(d.by).chatSortMode ? e(o.g)?.threadIds : void 0, e(a.yQ).data?.threadIds),
      ),
      f = (0, n.i1)(i.u, ({ projectless: e, recents: t }, { get: r }) => {
        let n = r(e ? u : h)
        return t && r(s.sO) ? (0, l.sO)(n, r(s.AJ)) : n
      })
    r.d(t, {}, { F: h, T: f })
  },
  yx3a(e, t, r) {
    var n = r("fo2r"),
      a = r("OFP1"),
      i = r("OWtl"),
      l = r("OMIV"),
      o = r("Nwp9")
    let s = (0, o.m3)("sidebar-priority-show-priority-v1", !0),
      d = (0, o.m3)("sidebar-priority-show-pinned-v1", !1),
      c = (0, o.m3)("sidebar-priority-show-scheduled-v1", !1),
      u = (0, n.un)(i.u, ({ get: e }) => e(l.JW, "4039078146") && "denied" !== e(a.EB).status)
    r.d(
      t,
      {},
      {
        Li: c,
        Q8: s,
        aY: function () {
          return (0, n.Ul)(u) ? "header_icon" : "off"
        },
        cw: u,
        kn: d,
      },
    )
  },
  ys6k(e, t, r) {
    r.d(t, {
      Dq: () => eJ,
      ch: () => e2,
      OD: () => eL,
      Ah: () => eX,
      Nt: () => eZ,
      Dp: () => e1,
      iP: () => e$,
      gD: () => e3,
      ug: () => e4,
      I1: () => eG,
      fB: () => eN,
      F1: () => eI.F,
      Id: () => eU,
      Be: () => eF,
      F4: () => eO,
      Q9: () => ez,
      Ao: () => eD,
      Kr: () => eQ,
      jU: () => eB,
      cC: () => eq,
      ve: () => eK,
      D8: () => e0,
      $5: () => eH,
    })
    var n = r("RqCy"),
      a = r("zkXl"),
      i = r("iRMi"),
      l = r("SZCv"),
      o = r.n(l),
      s = r("KUdL"),
      d = r.n(s),
      c = r("i5ac"),
      u = r.n(c),
      h = r("fo2r"),
      f = r("eKpk"),
      g = r("E8Sp"),
      m = r("Biv6"),
      p = r("gbrq"),
      v = r("OFP1"),
      y = r("qKlE"),
      I = r("Ro2M"),
      k = r("DWA0"),
      b = r("OtLV"),
      j = r("lA88"),
      S = r("aFoA"),
      w = r("OOaz"),
      A = r("XtQP"),
      E = r("Kktf"),
      M = r("QmkR"),
      x = r("SGsN"),
      P = r("KIKs"),
      C = r("hEYZ"),
      T = r("svjy"),
      R = r("CkUE"),
      O = r("nlNF"),
      F = r("nIa3"),
      Y = r("JQtI"),
      N = r("NenV"),
      D = r("NX5p"),
      _ = r("tLki"),
      G = r("H5Jz"),
      B = r("yGJW"),
      K = r("GaA7"),
      Q = r("OWtl"),
      z = r("V3rO"),
      q = r("kfGJ"),
      U = r("khOd"),
      H = r("preB"),
      J = r("Pv8s"),
      L = r("B5Qz"),
      V = r("E7pP"),
      W = r("Yc7Y"),
      $ = r("zApJ"),
      Z = r("btvb"),
      X = r("sOd5"),
      ee = r("FHI1"),
      et = r("DZgh"),
      er = r("B1od"),
      en = r("EDyN"),
      ea = r("yx3a"),
      ei = r("RFDv"),
      el = r("r6TF"),
      eo = r("Ypxi"),
      es = r("d6Ff"),
      ed = r("QGyr"),
      ec = r("VNGl"),
      eu = r("Rrp3"),
      eh = r("Og9d"),
      ef = r("lekg"),
      eg = r("nie7"),
      em = r("dW2U"),
      ep = r("UxLy"),
      ev = r("EJne"),
      ey = r("Nwp9"),
      eI = r("kv7R")
    let ek = [],
      eb = [],
      ej = new WeakMap(),
      eS = (0, ey.m3)("has-dismissed-priority-filter-coachmark-v1", !1)
    function ew(e) {
      let t = e(V.n)
      return null == t
        ? []
        : [
            (0, J._Q)({ hostId: t, conversationOrigin: "non-tpp" }),
            ...((0, ei.sV)(e(v.xI)) ? [(0, J._Q)({ hostId: t, conversationOrigin: "tpp" })] : []),
          ]
    }
    function eA(e, t, r) {
      var n, a, i
      let l = r ?? e(el.oI, t),
        o = (0, ed.CB)(e, t, l)
      if (
        null == l ||
        (!(
          null == (n = l).summary ||
          (!(0, f.I3)(n.summary) &&
            !(
              "durable" === (0, F.d)(n.summary.hostId, n.summary.mode) &&
              (0, Y.N)(n.summary.threadStartKind, n.summary.threadSource)
            ))
        ) &&
          !o)
      )
        return null
      let s = (0, el.Kr)(e, t),
        d = (0, el.gY)(e, t),
        c = (0, el.Rc)(e, t, r),
        u = (0, eo.O7)(c, d),
        h =
          null == r
            ? ((a = e(el.hQ, t)),
              (i = l),
              a?.conversationId == null
                ? a
                : {
                    kind: "local",
                    key: a.key,
                    conversationId: a.conversationId,
                    hostId: a.hostId ?? i.summary?.hostId ?? q.fI,
                  })
            : { kind: "local", key: r.key, conversationId: r.summary.conversationId, hostId: r.summary.hostId }
      if (null == h) return null
      let g = "unread" === u || d,
        m = {
          attentionState: u,
          isScheduled: null == r ? e(ed.Lb, t) : e(Z.P).automationThreadIds.has(r.summary.conversationId),
          kind: "task",
          threadEntry: h,
        },
        p = c
      return (
        null != r && null == (0, R.l)(e, r.summary.conversationId) && (p = d ? "unread" : "idle"),
        {
          item: m,
          itemId: tc(e, m),
          isPinned: o,
          userActivityAt: ta(e, m),
          sourceIncluded: to(e, m, "codex", r),
          attentionState: p,
          isUnread: g,
          needsAttention: (0, eo.bn)(u) || g,
          recencyAt: s,
        }
      )
    }
    let eE = (0, h.i1)(Q.u, (e, { get: t }) => eA(t, e, null), { isEqual: o() }),
      eM = (0, h.un)(Q.u, ({ get: e }) => {
        let t = e(el.ST),
          r = e(et.Uz, "codex"),
          n = new Map()
        for (let a of r) {
          let r = t.getTask(a)
          null != r && n.set(a, eA(e, a, r))
        }
        return n
      }),
      ex = (0, h.un)(Q.u, ({ get: e, scope: t }) => {
        let r = e(eM),
          n = [],
          a = e(et.R5, "codex"),
          i = (0, ec.a)(t, e(et.Uz, "codex"), e(ei.Cj))
        for (let t of a) {
          let a = r.has(t) ? r.get(t) : e(eE, t)
          if (null == a) continue
          let l = i(t, a.attentionState, a.recencyAt)
          n.push(l === a.attentionState ? a : { ...a, attentionState: l })
        }
        return n
      }),
      eP = (0, h.i1)(Q.u, (e, { get: t }) =>
        ((e, t) => {
          let r = e(ex),
            n = e(ef.zq, t)
          if ("codex" === t && !n) return r
          let a = new Map(),
            i = e(M.LK, { enabled: n }).data
          for (let { item: e } of n ? (i ?? []) : []) a.set(e.id, { conversation: e, isPinned: !0 })
          let l = K.appServices?.localThreadCatalog != null,
            o = []
          for (let t of (n &&
            (o = l
              ? ew(e).flatMap((t) => e(M.Rn, t) ?? [])
              : [
                  ...(e(M.ti, !0, { enabled: !0 }).data?.pages ?? []).flatMap((e) => e.items),
                  ...((0, ei.sV)(e(v.xI))
                    ? (e(M.xy, !0, { enabled: !0 }).data?.pages ?? [])
                        .flatMap((e) => e.items)
                        .filter((e) => !0 !== e.is_starred)
                    : []),
                ]),
          o))
            a.has(t.id) || a.set(t.id, { conversation: t, isPinned: !1 })
          let s = Array.from(a.values()),
            d = s.map(({ conversation: e }) => e.id),
            c = n ? e(E.ZC, { conversationFilter: "all", conversationIds: e(E.mD), serverConversationIds: d }) : [],
            u = [...c, ...d],
            h = e(j.yI, u),
            f = [
              ...c.map((t, r) => {
                let n = "tpp" === e(E.uh, t),
                  a = e(E.jS, t) ?? t
                return {
                  attentionState: h[r] ?? "idle",
                  cloudTaskId: a,
                  item: { conversationId: t, isCloudTask: n, kind: "chatgpt", source: "optimistic" },
                  recencyAt: e(E.ZY, t),
                }
              }),
              ...s.map(({ conversation: t, isPinned: r }, n) => ({
                attentionState: h[c.length + n] ?? "idle",
                cloudTaskId: t.id,
                item: {
                  conversation: t,
                  isCloudTask: "tpp" === t.conversation_origin,
                  isPinned: r,
                  kind: "chatgpt",
                  source: "server",
                },
                recencyAt: (0, eu.NJ)({
                  clientRecencyAt: e(E.ZY, t.id),
                  createTime: t.create_time,
                  updateTime: t.update_time,
                }),
              })),
            ].flatMap(({ attentionState: r, cloudTaskId: n, item: a, recencyAt: i }) => {
              let l = "unread" === r || e(j.e4, "server" === a.source ? a.conversation.id : a.conversationId),
                o = { ...a, attentionState: r, isScheduled: e(I.q, n) }
              return [
                {
                  attentionState: r,
                  isUnread: l,
                  item: o,
                  itemId: tc(e, o),
                  isPinned: td(e, o),
                  userActivityAt: void 0,
                  sourceIncluded: to(e, o, t),
                  needsAttention: (0, eo.bn)(r) || l,
                  recencyAt: i,
                },
              ]
            })
          return [...r.map((r) => ({ ...r, sourceIncluded: r.sourceIncluded && ts(e, r.item, t) })), ...f]
        })(t, e),
      ),
      eC = (0, h.i1)(Q.u, (e, { get: t }) =>
        (0, eo.OJ)(
          t(eP, e)
            .filter(({ item: r }) => tn(t, r, e))
            .map((e) => {
              let t = e.userActivityAt
              return null == t ? e : { ...e, recencyAt: t }
            }),
        ),
      ),
      eT = (0, h.i1)(Q.u, (e, { get: t }) => {
        let r = t(eP, e).filter(({ isPinned: e, sourceIncluded: t }) => e && t)
        return ("updated_at" === t(en.we) && r.sort((e, t) => t.recencyAt - e.recencyAt), r.map(({ item: e }) => e))
      }),
      eR = (0, h.SZ)(
        Q.u,
        () => new Date().setHours(0, 0, 0, 0),
        ({ set: e }) => (0, P.IG)(() => e(new Date().setHours(0, 0, 0, 0))),
      ),
      eO = (0, h.i1)(Q.u, (e, { get: t }) => {
        if (!t(eI.F, e)) return !1
        if (t(U.GB)) {
          let e = t(O.x2)
          return null != e && "home" === (0, H.IT)(e, t)
        }
        return !0
      }),
      eF = (0, h.i1)(Q.u, (e, { get: t }) => {
        let r = t(eI.Y)
        if (r?.sidebarMode !== e) return null
        if (!1 === t(ea.Q8)) return ek
        let n = t(ea.kn),
          a = new Set(r.pinnedItems.map((e) => tc(t, e)))
        return r.items.filter((r) => to(t, r, e) && (!n || !a.has(tc(t, r))))
      }),
      eY = (0, h.i1)(Q.u, (e, { get: t }) => {
        let r = t(eI.Y)
        if (r?.sidebarMode !== e || !0 !== t(ea.kn)) return ek
        let n = r.pinnedItems.filter((r) => to(t, r, e) && td(t, r)),
          a = new Map(
            n.map((e) => [
              "task" === e.kind
                ? (0, ee.h8)(e.threadEntry.key)
                : (0, ee.WY)("server" === e.source ? e.conversation.id : e.conversationId),
              e,
            ]),
          ),
          i = t(en.we)
        if ("updated_at" === i) return [...a.values()]
        let l = t((0, er.Bf)(n.flatMap((e) => ("task" === e.kind ? [e.threadEntry.key] : []))))
        return (0, eu.pb)({
          entries: [...a.keys()].map((e) => ({ key: e })),
          pinnedOrder: t(eh.lI),
          pinnedSortMode: i,
          pinnedKeyAliases: l?.visibleKeyByStoredKey,
          serverOrderedPinnedThreadHostIds: l?.hostIdByKey,
          serverOrderedPinnedThreadKeys: l?.keys,
        }).flatMap((e) => {
          let t = a.get(e)
          return null == t ? [] : [t]
        })
      }),
      eN = (0, h.i1)(Q.u, (e, { get: t }) =>
        (t(eF, e) ?? []).filter((e) =>
          "task" === e.kind
            ? (0, W.qO)([e.threadEntry]).length > 0
            : "server" === e.source || null != t(E.jS, e.conversationId),
        ),
      ),
      eD = (0, n.Q8)(Q.u, (e, t, { get: r }) =>
        e.derived$(null, () =>
          (r(eF, t) ?? []).some((e) =>
            "task" === e.kind ? (0, el.gY)(r, e.threadEntry.key) : r(e.isCloudTask ? E.oZ : j.e4, tu(e)),
          ),
        ),
      ),
      e_ = (0, h.i1)(Q.u, (e, { get: t }) => {
        let r = t(eI.Y)
        return r?.sidebarMode !== e
          ? eb
          : e9(t, e, r.activatedAt, r.archivedRecentItemIds, r.items, r.recentRecencyByItemId)
      }),
      eG = (0, h.i1)(Q.u, (e, { get: t }) => {
        let r = t(eF, e)
        return null == r
          ? null
          : (function ({ priority: e, pinned: t, recent: r, showPriority: n, pinnedCollapsed: a, limit: i }) {
              let l = [],
                o = [],
                s = (e) => {
                  let t = i - o.length,
                    r = e.length <= t ? e : e.slice(0, t)
                  for (let e of r) o.push(e)
                  return r
                },
                d = n ? s(e) : []
              ;(n && l.push({ kind: "priority", dayStart: null, items: d }),
                l.push({ kind: "pinned", dayStart: null, items: a ? t : s(t) }))
              let c = (n ? e.length : 0) + (a ? 0 : t.length),
                u = c
              for (let e of r) {
                if (((u += e.items.length), o.length >= i)) continue
                let t = s(e.items)
                t.length > 0 && l.push({ ...e, kind: "recent", items: t })
              }
              return { sections: l, visibleItems: o, beforeRecents: c, recent: r, loadedCount: u }
            })({
              priority: r,
              pinned: t(eY, e),
              recent: t(e_, e),
              showPriority: !1 !== t(ea.Q8),
              pinnedCollapsed: t(ei.FP, "pinned"),
              limit: t(eK, e),
            })
      }),
      eB = (0, h.i1)(Q.u, (e, { get: t }) => t(eG, e)?.visibleItems ?? null),
      eK = (0, h.i1)(Q.u, (e, { get: t }) => {
        let r = t(eI.Y)
        return r?.sidebarMode === e ? r.visibleItemCount : 0
      }),
      eQ = (0, h.i1)(Q.u, (e, { get: t }) => {
        let r = t(eI.Y)
        return r?.sidebarMode === e && null != r.pendingPage
      }),
      ez = (0, h.i1)(Q.u, (e, { get: t }) => {
        let r = t(eI.Y)
        if (r?.sidebarMode !== e) return !1
        let n = t(eG, e)
        if ((null != n && n.loadedCount > r.visibleItemCount) || t($.rx, e).some((e) => t(L.Jm, e)?.pageState.hasMore))
          return !0
        if (!t(ef.zq, e)) return !1
        let a = e7(r.activatedAt)
        if (K.appServices?.localThreadCatalog != null) {
          let e = t(L.CO)
          return ew(t).some((r) => {
            let n = t(M.Rn, r),
              i = n?.at(-1)
            return (
              e?.getPageState(r).hasMore === !0 &&
              (null == i || (0, eu.NJ)({ createTime: i.create_time, updateTime: i.update_time }) >= a)
            )
          })
        }
        return [t(M.ti, !0, { enabled: !0 }), (0, ei.sV)(t(v.xI)) ? t(M.xy, !0, { enabled: !0 }) : null].some((e) => {
          var t, r
          return (
            null != e &&
            !e.isError &&
            ((null == e.data && !e.isFetching) ||
              (null != e.data && e.hasNextPage && !e.isFetchNextPageError && ((t = e.data.pages), (r = a), e8(t) >= r)))
          )
        })
      }),
      eq = (0, h.i1)(
        Q.u,
        (e, { get: t }) =>
          !!t(eP, e).some(({ needsAttention: r, item: n }) => r && tn(t, n, e)) ||
          (t(eF, e) ?? []).some((e) => {
            if ("chatgpt" === e.kind) return t(e.isCloudTask ? E.oZ : j.e4, tu(e))
            let r = (0, el.Rc)(t, e.threadEntry.key)
            return (0, eo.bn)(r) || (0, el.gY)(t, e.threadEntry.key)
          }),
      ),
      eU = (0, h.i1)(
        Q.u,
        (e, { get: t }) =>
          !t(C.o2) &&
          (!t(U.GB) || t(p.Nb) || t(eg.V_)) &&
          !t(eI.F, e) &&
          !t(eS) &&
          (function (e, t) {
            let r = 0
            for (let { isUnread: n, item: a } of e(eP, t)) if (n && tn(e, a, t) && 2 == ++r) return !0
            return !1
          })(t, e),
      )
    function eH(e, t) {
      e.get(eO, t) ? eX(e) : (eL(e), eV(e, t))
    }
    function eJ(e, t) {
      ;((0, B.yy)(e, i.CodexNavClicked, { item: "activity" }), eL(e), eV(e, t))
    }
    function eL(e) {
      e.set(eS, !0)
    }
    function eV(e, t) {
      if (e.get(U.GB)) {
        let t = e.get(O.x2)
        if (null != t && "home" !== (0, H.IT)(t, e.get)) {
          let r = { keepBrowserSidebarOpenFromLocationKey: e.get(p.Nb) ? t.key : void 0 }
          if (!e.get(g.gM).navigate("/", { state: r })) return
        }
      }
      null == e.get(eF, t) && eW(e, t)
    }
    function eW(e, t) {
      let r = Date.now(),
        n = e5(
          e.get,
          e.get(eC, t).map(({ item: e }) => e),
        ),
        a = new Map(e.get(eP, t).map(({ itemId: e, recencyAt: t, userActivityAt: r }) => [e, r ?? t])),
        i = new Map(
          e9(e.get, t, r, new Set(), n, new Map()).flatMap(({ items: t }) =>
            t.flatMap((t) => {
              let r = tc(e.get, t),
                n = a.get(r)
              return null == n ? [] : [[r, n]]
            }),
          ),
        )
      if (
        (e.set(eI.Y, {
          activatedAt: r,
          archivedRecentItemIds: new Set(),
          pendingPage: null,
          items: n,
          pinnedItems: e5(e.get, e.get(eT, t)),
          recentRecencyByItemId: i,
          sidebarMode: t,
          visibleItemCount: 10,
        }),
        (function (e, t) {
          ej.get(e.node)?.stop()
          let r = new Map(),
            n = new Set(),
            a = new Set(),
            i = new Set(),
            l = new Set(e.get(E.mD).filter(w.YA)),
            o = new Set(),
            s = e.get(en.we)
          for (let { item: r } of e.get(eP, t))
            "task" === r.kind &&
              (n.add(r.threadEntry.key), null != r.threadEntry.conversationId && a.add(r.threadEntry.conversationId))
          let d = e.watch(({ get: d }) => {
              let c = d(eP, t),
                u = new Map()
              for (let e of c) u.set(e.itemId, e)
              for (let [t, n] of r) {
                let { item: r } = n,
                  a = "task" === r.kind ? r.threadEntry.conversationId : null
                null != a && (d(m.u4, a) ? (n.wasSuppressed = !0) : n.wasSuppressed && u.has(t) && e4(e, r))
              }
              let h = e.get(eI.Y)
              if (null == h) return
              let f = h.recentRecencyByItemId
              for (let e of d(E.mD)) (0, w.YA)(e) && (l.has(e) || null != d(E.jS, e) || o.add(e), l.add(e))
              for (let { item: t } of c) {
                if ("task" !== t.kind) continue
                let { conversationId: r, key: l } = t.threadEntry
                if (!n.has(l) && (null == r || !a.has(r))) {
                  let r = (function (e, t) {
                    if (null == t.conversationId)
                      return t.pendingThreadStart?.task?.createdAt ?? t.pendingWorktree?.createdAt
                    let r = (0, L.YH)(e, (0, L.tJ)(t.hostId ?? q.fI, t.conversationId))
                    if (null != r) return 1e3 * r.sourceCreatedAt
                    let n = e.get(el.oI, t.key)
                    return n?.summary?.createdAt
                  })(e, t.threadEntry)
                  null != r && r >= 1e3 * Math.floor(h.activatedAt / 1e3) && i.add(l)
                }
                ;(n.add(l), null != r && a.add(r))
              }
              let g = c.flatMap(({ item: e }) =>
                  ("task" === e.kind ? i.has(e.threadEntry.key) : o.has(th(d, e))) &&
                  to(d, e, h.sidebarMode) &&
                  !tt(d, e) &&
                  !tl(d, e)
                    ? [e]
                    : [],
                ),
                p = (e) => {
                  let t = u.get(tc(d, e))?.item
                  return null == t
                    ? e
                    : (e.kind === t.kind &&
                          ("task" === e.kind || ("chatgpt" === t.kind && e.source === t.source && tu(e) === tu(t)))) ||
                        t.attentionState !== e.attentionState ||
                        t.isScheduled !== e.isScheduled
                      ? t
                      : e
                },
                v = h.items
                  .map(p)
                  .filter((e) => {
                    if (!tt(d, e)) return !0
                    let t = ti(d, e)
                    return null != t && t >= d(eR)
                  })
                  .filter((e) => u.has(tc(d, e)) || ("task" !== e.kind && !to(d, e, h.sidebarMode))),
                y = h.pinnedItems.map(p),
                I = d(eC, h.sidebarMode),
                k = e5(
                  d,
                  [...g, ...v, ...I.map(({ item: e }) => e)].filter((e) => !r.has(tc(d, e))),
                )
              for (let { items: e } of e9(
                d,
                h.sidebarMode,
                h.activatedAt,
                h.archivedRecentItemIds,
                k,
                h.recentRecencyByItemId,
                "unheld",
              ))
                for (let t of e) {
                  let e = tc(d, t),
                    r = u.get(e)?.recencyAt
                  null == r ||
                    f.has(e) ||
                    (f === h.recentRecencyByItemId && (f = new Map(h.recentRecencyByItemId)), f.set(e, ta(d, t) ?? r))
                }
              let b = !0 === d(ea.kn),
                j = !1 !== d(ea.Q8),
                S = new Set(k.map((e) => tc(d, e))),
                A = new Set(h.pinnedItems.map((e) => tc(d, e))),
                M = e5(
                  d,
                  [
                    ...y,
                    ...d(eT, h.sidebarMode).filter((e) => {
                      let t = tc(d, e)
                      return !b || !j || !tn(d, e, h.sidebarMode) || !S.has(t) || A.has(t)
                    }),
                  ].filter((e) => !r.has(tc(d, e)) && td(d, e)),
                ),
                x = d(en.we)
              for (let r of (x !== s && ((s = x), (M = e6(d, t, M))),
              ((0, ep.vq)(k, h.items) && f.size === h.recentRecencyByItemId.size && (0, ep.vq)(M, h.pinnedItems)) ||
                e.set(eI.Y, { ...h, items: k, pinnedItems: M, recentRecencyByItemId: f }),
              g))
                S.has(tc(d, r)) && ("task" === r.kind ? i.delete(r.threadEntry.key) : o.delete(th(d, r)))
            }),
            c = (0, $.nR)(
              e,
              t,
              () =>
                e
                  .get(eG, t)
                  ?.visibleItems.flatMap((e) =>
                    te(e) ? [(0, L.tJ)(e.threadEntry.hostId ?? q.fI, e.threadEntry.conversationId)] : [],
                  ) ?? [],
            )
          ej.set(e.node, {
            archivedItemsById: r,
            stop: () => {
              ;(d(), c())
            },
          })
        })(e, t),
        e.get(ef.zq, t))
      ) {
        if (K.appServices?.localThreadCatalog != null) {
          let t = e.get(L.CO)
          null != t && Promise.all(ew(e.get).map((e) => t.ensurePage(e, 10))).catch(() => {})
          return
        }
        let t = e.get(M.ti, !0, { enabled: !0 }),
          r = (0, ei.sV)(e.get(v.xI)) ? e.get(M.xy, !0, { enabled: !0 }) : null
        Promise.all([
          ...(null == t.data ? [e.query.fetch(M.ti, !0)] : []),
          ...(null != r && null == r.data ? [e.query.fetch(M.xy, !0)] : []),
        ]).catch(() => {})
      }
    }
    function e$(e, t) {
      let r = e.get(eI.Y)
      r?.sidebarMode === t &&
        (0, a.Y)(e, (e) => {
          ;(e.resolve(ei.Cj).set((e) => (0 === e.size ? e : new Map())),
            e.set(eI.Y, {
              ...r,
              items: r.items.filter((r) => tn(e.get, r, t)),
              recentRecencyByItemId: new Map(),
              pinnedItems: e6(e.get, t, r.pinnedItems),
            }))
        })
    }
    async function eZ(e, t) {
      let r = e.get(eI.Y)
      if (r?.sidebarMode !== t || null != r.pendingPage || !e.get(ez, t)) return
      let n = r.visibleItemCount + 10,
        a = e.get(eG, t)
      if (null == a) return
      let { loadedCount: i, beforeRecents: l } = a,
        o = async (t) => {
          let a = Symbol()
          e.set(eI.Y, { ...r, pendingPage: a })
          try {
            await t()
          } finally {
            let t = e.get(eI.Y)
            t?.pendingPage === a && e.set(eI.Y, { ...t, pendingPage: null, visibleItemCount: n })
          }
        }
      if (i < n) {
        let r = e.get(L.CO),
          n = e.get($.rx, t).filter((e) => r?.getPageState(e).hasMore)
        if (null != r && n.length > 0)
          return void (await o(() =>
            Promise.all(n.map((e) => (null == r.getKeys(e) ? r.ensurePage(e, 10) : r.loadMore(e, 10)))),
          ))
      }
      if (!e.get(ef.zq, t) || n <= l) return void e.set(eI.Y, { ...r, visibleItemCount: n })
      let s = e7(r.activatedAt)
      if (K.appServices?.localThreadCatalog != null) {
        let t = e.get(L.CO),
          a = ew(e.get).filter((r) => {
            if (t?.getPageState(r).hasMore !== !0) return !1
            let n = e.get(M.Rn, r)?.at(-1)
            return null == n || (0, eu.NJ)({ createTime: n.create_time, updateTime: n.update_time }) >= s
          })
        return null == t || 0 === a.length
          ? void e.set(eI.Y, { ...r, visibleItemCount: n })
          : void (await o(() => Promise.allSettled(a.map((e) => t.loadMore(e, 10)))))
      }
      let d = e.get(M.ti, !0, { enabled: !0 }),
        c = (0, ei.sV)(e.get(v.xI)) ? e.get(M.xy, !0, { enabled: !0 }) : null,
        u = (function (e, t) {
          let r,
            n = t - e.beforeRecents
          if (!(n <= 0)) {
            for (let { items: t } of e.recent) {
              if (n <= t.length) return t[n - 1]
              ;((n -= t.length), t.length > 0 && (r = t.at(-1)))
            }
            return r
          }
        })(a, n),
        h = null == u ? null : tc(e.get, u),
        f = null == h ? void 0 : r.recentRecencyByItemId.get(h)
      null != h && !1 === e.get(ea.Q8) && (f = e.get(eP, t).find(({ item: t }) => tc(e.get, t) === h)?.recencyAt)
      let g = (e) => {
          var t, r
          return (
            null != e.data &&
            e.hasNextPage &&
            !e.isFetchNextPageError &&
            ((t = e.data.pages), (r = s), e8(t) >= r) &&
            (i < n ||
              null == f ||
              e8(e.data.pages) > f ||
              (e === d && u?.kind === "chatgpt" && u.isCloudTask && e8(e.data.pages) === f))
          )
        },
        m = []
      ;(!d.isError &&
        (null == d.data
          ? m.push(async () => {
              await e.query.fetch(M.ti, !0)
            })
          : g(d) &&
            m.push(async () => {
              await d.fetchNextPage()
            })),
      null != c &&
        !c.isError &&
        (null == c.data
          ? m.push(async () => {
              await e.query.fetch(M.xy, !0)
            })
          : g(c) &&
            m.push(async () => {
              await c.fetchNextPage()
            })),
      0 === m.length)
        ? e.set(eI.Y, { ...r, visibleItemCount: n })
        : await o(() => Promise.allSettled(m.map((e) => e())))
    }
    function eX(e) {
      ;(ej.get(e.node)?.stop(),
        ej.delete(e.node),
        e.set(eI.Y, null),
        e.resolve(ei.Cj).set((e) => (0 === e.size ? e : new Map())))
    }
    function e0(e, t) {
      let r = e.get(eI.Y)
      null != r && r.sidebarMode !== t && (eX(e), null != t && eW(e, t))
    }
    async function e1(e, t) {
      let r = e.get(eF, t) ?? [],
        n = r.flatMap((e) => ("chatgpt" === e.kind ? [tu(e)] : []))
      for (let t of n) (0, E.Sh)(e, t, !1)
      for (let t of r) t.isScheduled && te(t) && (0, k.gN)(e, { threadId: t.threadEntry.conversationId }, !0)
      let a = (0, A.q4)(e, n),
        i = (0, W._Z)(
          e.get,
          r.flatMap((e) => ("task" === e.kind ? [e.threadEntry.key] : [])),
        )
      ;(await (0, W.YA)(e, i),
        (await a) > 0 &&
          e
            .get(x.Id)
            .danger(e.get(T.g).formatMessage(b.D.markReadError), {
              errorAnalytics: { toastId: "chatgptConversations.sidebar.markReadError" },
            }))
    }
    async function e2(e, t, r = null) {
      return (0, X.Q)(e, async (n) => {
        let a = e.get(ei.oN),
          i = !1,
          l = await (0, ev.o)(t, 8, async (t) => {
            e3(e, t)
            try {
              if ("chatgpt" === t.kind) {
                let a = "server" === t.source ? t.conversation.id : e.get(E.jS, t.conversationId)
                if (null == a) return (e4(e, t), !1)
                let l = (0, M.tx)({ scope: e, conversationId: a }),
                  o = await l.promise
                if ("archived" === o)
                  return (
                    n({
                      redo: async () => {
                        e3(e, t)
                        try {
                          ;((l = (0, M.tx)({ scope: e, conversationId: a })), await l.promise)
                        } catch (r) {
                          throw (e4(e, t), r)
                        }
                      },
                      undo: async () => {
                        e4(e, t)
                        try {
                          await l.undo()
                        } catch (r) {
                          throw (e3(e, t), r)
                        }
                      },
                    }),
                    i || (i = a === r),
                    !0
                  )
              } else {
                let r = await (0, W.PC)({
                  scope: e,
                  archiveableTasks: (0, W.qO)([t.threadEntry]),
                  currentThreadKey: a,
                  onArchived: (r) => {
                    n({
                      redo: async () => {
                        e3(e, t)
                        try {
                          await r.redo()
                        } catch (r) {
                          throw (e4(e, t), r)
                        }
                      },
                      undo: async () => {
                        ;(await r.undo(), e4(e, t))
                      },
                    })
                  },
                })
                if (r.succeededCount > 0) return (i || (i = r.archivedCurrentThread), !0)
              }
            } catch {}
            return (e4(e, t), !1)
          }),
          o = l.filter((e) => e).length
        return { archivedCurrentThread: i, failedCount: l.length - o, succeededCount: o }
      }).then(({ value: e }) => e)
    }
    function e3(e, t) {
      let r = tc(e.get, t),
        n = e.get(eI.Y),
        a = n?.items.findIndex((t) => tc(e.get, t) === r) ?? -1,
        i = n?.pinnedItems.findIndex((t) => tc(e.get, t) === r) ?? -1
      if (null == n) return
      let l = ej.get(e.node)?.archivedItemsById
      if (null == l) return
      if (-1 === a && -1 === i) {
        if (!n.recentRecencyByItemId.has(r)) return
        ;(l.set(r, { originalIndex: null, originalPinnedIndex: null, item: t }),
          e.set(eI.Y, { ...n, archivedRecentItemIds: new Set([...n.archivedRecentItemIds, r]) }))
        return
      }
      let o = a,
        s = i
      for (let e of l.values())
        (-1 !== o && null != e.originalIndex && -1 !== e.originalIndex && e.originalIndex <= o && (o += 1),
          -1 !== s &&
            null != e.originalPinnedIndex &&
            -1 !== e.originalPinnedIndex &&
            e.originalPinnedIndex <= s &&
            (s += 1))
      ;(l.set(r, { originalIndex: o, originalPinnedIndex: s, item: t }),
        e.set(eI.Y, {
          ...n,
          archivedRecentItemIds: new Set([...n.archivedRecentItemIds, r]),
          items: n.items.filter((t) => tc(e.get, t) !== r),
          pinnedItems: n.pinnedItems.filter((t) => tc(e.get, t) !== r),
        }))
    }
    function e4(e, t) {
      let r = tc(e.get, t),
        n = ej.get(e.node)?.archivedItemsById,
        a = n?.get(r),
        i = e.get(eI.Y)
      if (null == n || null == a || null == i) return
      let l = a.originalIndex,
        o = a.originalPinnedIndex
      if (null == l && null == o) {
        let t = new Set(i.archivedRecentItemIds)
        ;(t.delete(r), e.set(eI.Y, { ...i, archivedRecentItemIds: t }), n.delete(r))
        return
      }
      if (i.items.some((t) => tc(e.get, t) === r) || i.pinnedItems.some((t) => tc(e.get, t) === r))
        return void n.delete(r)
      let s = [...i.items],
        d = [...i.pinnedItems]
      if (null != l && -1 !== l) {
        let e = Array.from(n.values()).filter(({ originalIndex: e }) => null != e && -1 !== e && e < l).length
        s.splice(Math.min(l - e, s.length), 0, a.item)
      }
      if (null != o && -1 !== o) {
        let e = Array.from(n.values()).filter(({ originalPinnedIndex: e }) => null != e && -1 !== e && e < o).length
        d.splice(Math.min(o - e, d.length), 0, a.item)
      }
      let c = new Set(i.archivedRecentItemIds)
      ;(c.delete(r), e.set(eI.Y, { ...i, archivedRecentItemIds: c, items: s, pinnedItems: d }), n.delete(r))
    }
    function e5(e, t) {
      return u()(t, (t) => tc(e, t))
    }
    function e6(e, t, r) {
      let n = new Map(e(eT, t).map((t, r) => [tc(e, t), r]))
      return d()(r, (t) => n.get(tc(e, t)))
    }
    function e8(e) {
      let t = e.at(-1)?.items.at(-1)
      return null == t ? -1 / 0 : (0, eu.NJ)({ createTime: t.create_time, updateTime: t.update_time })
    }
    function e7(e) {
      let t = new Date(e)
      return (t.setHours(0, 0, 0, 0), t.setDate(t.getDate() - 7 + 1), t.getTime())
    }
    function e9(e, t, r, n, a, i, l = "all") {
      let o = e7(r),
        s = e(ea.kn),
        d = !1 !== e(ea.Q8),
        c = new Date(e(eR)),
        h = new Date(c)
      h.setDate(h.getDate() - 1)
      let f = new Set(a.map((t) => tc(e, t))),
        g = u()(
          e(eP, t)
            .flatMap(({ item: t, itemId: r, recencyAt: a, sourceIncluded: u, isPinned: h, userActivityAt: g }) => {
              let m = i.get(r)
              if (
                ("unheld" === l && null != m) ||
                (d && "idle" !== t.attentionState && !tr(e, t) && !tt(e, t) && null == m)
              )
                return []
              let p = a
              return (
                (d || void 0 !== g) && null != m ? (p = m) : null != g && g >= c.getTime() && (p = g),
                (p >= o || (!d && f.has(r))) &&
                !n.has(r) &&
                (!d || !f.has(r)) &&
                u &&
                (null != m || void 0 === g || (null != g && g >= c.getTime())) &&
                (!s || !h)
                  ? [{ item: t, itemId: r, recencyAt: p }]
                  : []
              )
            })
            .sort((e, t) => t.recencyAt - e.recencyAt),
          ({ itemId: e }) => e,
        ),
        m = []
      for (let { item: e, recencyAt: t } of g) {
        let r = m.at(-1)
        if (null != r && t >= r.dayStart) r.items.push(e)
        else {
          let r = new Date(t)
          r.setHours(0, 0, 0, 0)
          let n = r.getTime()
          m.push({
            dayStart: n,
            items: [e],
            relativeDay: n === c.getTime() ? "today" : n === h.getTime() ? "yesterday" : "weekday",
          })
        }
      }
      return m
    }
    function te(e) {
      return "task" === e.kind && null != e.threadEntry.conversationId
    }
    function tt(e, t) {
      return (
        ("idle" === t.attentionState || "active" === t.attentionState) &&
        te(t) &&
        !0 === e(m.eQ, t.threadEntry.conversationId)
      )
    }
    function tr(e, t) {
      if ("active" !== t.attentionState || !te(t)) return !1
      let r = e(m.Al, t.threadEntry.conversationId),
        n = ti(e, t)
      return null != r && (null == n || n < r)
    }
    function tn(e, t, r) {
      if ("idle" === t.attentionState) {
        if ("task" !== t.kind) return !1
        let r = e(ei.Cj).get(t.threadEntry.key)
        if (null == r || r !== (0, el.Kr)(e, t.threadEntry.key)) return !1
      }
      return to(e, t, r) && !tr(e, t) && !tt(e, t) && !tl(e, t)
    }
    function ta(e, t) {
      if (!(e(ea.Li) || (0, eo.bn)(t.attentionState)) && te(t) && e(y.Xd)?.has(t.threadEntry.conversationId))
        return ti(e, t)
    }
    function ti(e, t) {
      return te(t)
        ? e(em.q, { hostId: t.threadEntry.hostId ?? q.fI, conversationId: t.threadEntry.conversationId })
        : null
    }
    function tl(e, t) {
      let r = ta(e, t)
      return void 0 !== r && (null == r || r < e(eR))
    }
    function to(e, t, r, n) {
      if ("task" === t.kind && e(G.Rk)?.has(t.threadEntry.key)) return !1
      if (te(t)) {
        let r = t.threadEntry.hostId ?? q.fI,
          a = t.threadEntry.conversationId,
          i = void 0 === n ? e(el.ST).getTask(t.threadEntry.key) : n
        if (
          null != i
            ? (0, D.Gt)(e, r)(a) || (0, N.nR)(r, i.summary.threadSource)
            : e(_.jx, { hostId: r, threadId: a }) || e(N.Ze, { hostId: r, threadId: a })
        )
          return !1
      }
      return (!t.isScheduled || !!e(ea.Li)) && ts(e, t, r)
    }
    function ts(e, t, r) {
      return "task" === t.kind
        ? "codex" === r || (0, ei.sV)(e(v.rQ))
        : e(ef.zq, r) && (!t.isCloudTask || (0, ei.sV)(e(v.xI)))
    }
    function td(e, t) {
      return "task" === t.kind ? e(ed.ts, t.threadEntry.key) : (e(M.zM, tu(t)) ?? ("server" === t.source && t.isPinned))
    }
    function tc(e, t) {
      if ("task" === t.kind) {
        let r = null != t.threadEntry.conversationId ? (0, z.B5)(e, t.threadEntry.conversationId)?.clientThreadId : null
        return null != r ? `task:${(0, es.z3)(r)}` : `task:${t.threadEntry.key}`
      }
      let r = tu(t),
        n = "server" === t.source ? r : (e(E.jS, r) ?? r)
      return t.isCloudTask ? `task:${(0, es.Wz)(n)}` : `chatgpt:${n}`
    }
    function tu(e) {
      return "server" === e.source ? e.conversation.id : e.conversationId
    }
    function th(e, t) {
      let r = tu(t)
      return e(S.Dg, r) ?? r
    }
  },
  GH6z(e, t, r) {
    r.d(t, { q: () => B, m: () => q })
    var n = r("alUj"),
      a = r("niyd"),
      i = r("fo2r"),
      l = r("AApV"),
      o = r("VsZQ"),
      s = r("Uokk"),
      d = r("H5Qk"),
      c = r("QmkR"),
      u = r("c6i1"),
      h = r("ygO2"),
      f = r("fUne"),
      g = r("mUDD"),
      m = r("SGsN"),
      p = r("Elda"),
      v = r("OWtl"),
      y = r("Yc7Y"),
      I = r("igLj"),
      k = r("sOd5"),
      b = r("meUz"),
      j = r("JpbF"),
      S = r("Wbxh"),
      w = r("svjy"),
      A = r("gBBC"),
      E = r("aDVs"),
      M = r("SIT2"),
      x = r("GaA7"),
      P = r("ndjw"),
      C = r("jFzS"),
      T = r("FHI1"),
      R = r("HyMV")
    async function O(e, { projectId: t, projectKind: r, remove: n, restore: a }) {
      let i,
        l = (0, S.F6)(e.get, b.Q2Y.PROJECT_ORDER),
        o = (0, S.F6)(e.get, b.Q2Y.PINNED_PROJECT_IDS),
        s = e.get(P.Gt),
        d = s?.type === r && s.projectId === t,
        c = (0, T.eZ)(t),
        u = (0, R.h)(e, c),
        h = async () => {
          let a = await n()
          ;((i = a?.undoExpiresAtMs), (0, C.B_)(e, c))
          let l = e.get(P.Gt)
          l?.type === r && l.projectId === t && (0, A.yN)(e, null)
        }
      await (0, j.vJ)(
        e,
        {
          expiresAfterMs: b.K7L,
          getExpirationTimeMs: () => i,
          label: N.projectRestored,
          onRedoError: () => Y(e, N.removeError),
          onUndoError: () => Y(e, N.restoreError),
          transitionQueueKey: `sidebar-project-removal:${t}`,
        },
        {
          perform: h,
          redo: h,
          undo: async () => {
            ;(await a(),
              (i = void 0),
              await Promise.all([
                (0, E.U)(e, F((0, S.F6)(e.get, b.Q2Y.PROJECT_ORDER), l, t)),
                (0, S.kt)(e, b.Q2Y.PINNED_PROJECT_IDS, F((0, S.F6)(e.get, b.Q2Y.PINNED_PROJECT_IDS), o, t), {
                  throwOnFailure: !0,
                }),
              ]),
              u?.(),
              d && (0, A.yN)(e, { projectId: t, projectKind: r }))
          },
        },
      )
    }
    function F(e, t, r) {
      let n = t?.indexOf(r)
      if (null == n || -1 === n) return e
      let a = e?.filter((e) => e !== r) ?? []
      return (a.splice(Math.min(n, a.length), 0, r), a)
    }
    function Y(e, t) {
      e.get(m.Id).danger(e.get(w.g).formatMessage(t), {
        errorAnalytics: { toastId: "sidebarProjectRemoval.showProjectHistoryError" },
      })
    }
    let N = (0, d.YK)({
      projectRestored: { id: "appUndo.projectRestored", defaultMessage: "Project restored" },
      removeError: { id: "sidebarProjectRemoval.redoError", defaultMessage: "Failed to remove project" },
      restoreError: { id: "sidebarProjectRemoval.undoError", defaultMessage: "Failed to restore project" },
    })
    var D = r("RFDv"),
      _ = r("r6TF"),
      G = r("EJne")
    function B(e) {
      let t,
        r,
        s,
        d,
        h,
        f,
        g = (0, a.c)(21),
        {
          returnFocusTo: p,
          chatGptConversationIds: b,
          currentChatGptConversationId: j,
          projectLabel: S,
          suggestedGroupLabel: w,
          canArchive: A,
          initialEntries: E,
          threadKeys: M,
          currentThreadKey: x,
          onArchivedCurrentThread: P,
          onArchivePendingWorktree: C,
          onClose: T,
          onOpenChange: R,
          onDropdownOpenChange: O,
        } = e
      g[0] !== b ? ((t = void 0 === b ? [] : b), (g[0] = b), (g[1] = t)) : (t = g[1])
      let F = t,
        Y = (0, i.gh)(v.u),
        N = (0, o.A)(),
        [B, q] = (0, l.useState)(!1)
      g[2] !== M ? ((r = (0, _.Dv)(M)), (g[2] = M), (g[3] = r)) : (r = g[3])
      let U = (0, i.Ul)(r)
      g[4] !== U ? ((s = new Set(U.map(z))), (g[4] = U), (g[5] = s)) : (s = g[5])
      let H = s,
        J = [
          ...U,
          ...(E?.filter((e) => {
            let { key: t } = e
            return !H.has(t)
          }) ?? []),
        ],
        { hasRunningTasks: L, hasScheduledTasks: V } = (0, i.Ul)((0, y.Mx)(J)),
        W = (0, y.qO)(J),
        $ = null == C ? [] : J.flatMap(Q),
        Z = W.length + $.length + F.length
      g[6] !== T || g[7] !== R
        ? ((d = (e) => {
            ;(R?.(e), e || T?.())
          }),
          (g[6] = T),
          (g[7] = R),
          (g[8] = d))
        : (d = g[8])
      let X = d,
        ee = () => {
          A?.() === !1
            ? X(!1)
            : 0 === Z ||
              B ||
              (q(!0),
              (async () => {
                let { value: e, undoHandler: t } = await (0, k.Q)(Y, (e) =>
                    Promise.all([
                      (0, y.PC)({ scope: Y, archiveableTasks: W, currentThreadKey: x ?? Y.get(D.oN), onArchived: e }),
                      (0, G.o)(F, 8, async (t) => {
                        try {
                          let r = (0, c.tx)({ scope: Y, conversationId: t }),
                            n = await r.promise
                          return (
                            "archived" === n &&
                              e({
                                redo: async () => {
                                  ;((r = (0, c.tx)({ scope: Y, conversationId: t })), await r.promise)
                                },
                                undo: () => r.undo(),
                              }),
                            { conversationId: t, succeeded: "archived" === n }
                          )
                        } catch {
                          return { conversationId: t, succeeded: !1 }
                        }
                      }),
                    ]),
                  ),
                  [r, n] = e
                for (let e of $) C?.(e)
                let a = n.filter(K)
                a.length > 0 && (0, c.Xh)(Y)
                let i = r.succeededCount + a.length + $.length,
                  l = r.failedCount + n.length - a.length,
                  o =
                    r.archivedCurrentThread ||
                    a.some((e) => {
                      let { conversationId: t } = e
                      return t === j
                    }) ||
                    (null != C &&
                      J.some((e) => e.key === x && "local" === e.kind && e.pendingWorktree?.phase === "failed"))
                ;(q(!1), X(!1), O?.(!1), o && P?.())
                let s = t && (0, u.y)("undo", t.undo)
                if (i > 0 && 0 === l) {
                  let e =
                      F.length > 0
                        ? N.formatMessage(
                            {
                              id: "sidebarElectron.archiveCustomSectionChats.success",
                              defaultMessage: "Archived {count, plural, one {# chat} other {# chats}}",
                            },
                            { count: i },
                          )
                        : N.formatMessage(
                            {
                              id: "sidebarElectron.archiveProjectThreads.success",
                              defaultMessage: "Archived {count, plural, one {# chat} other {# chats}}",
                            },
                            { count: i },
                          ),
                    r = Y.get(m.Id).success(e, { primaryAction: s })
                  t?.attachDismiss(r.close)
                  return
                }
                if (i > 0) {
                  let e =
                      F.length > 0
                        ? N.formatMessage(
                            {
                              id: "sidebarElectron.archiveCustomSectionChats.partialError",
                              defaultMessage:
                                "Archived {successCount, plural, one {# chat} other {# chats}} in {projectLabel}; {failedCount} failed",
                            },
                            { successCount: i, failedCount: l, projectLabel: S },
                          )
                        : null == S
                          ? N.formatMessage(
                              {
                                id: "sidebarElectron.archiveSelectedThreads.partialError",
                                defaultMessage:
                                  "Archived {successCount, plural, one {# chat} other {# chats}}; {failedCount} failed",
                              },
                              { successCount: i, failedCount: l },
                            )
                          : N.formatMessage(
                              {
                                id: "sidebarElectron.archiveProjectThreads.partialError",
                                defaultMessage:
                                  "Archived {successCount, plural, one {# chat} other {# chats}} in {projectLabel}; {failedCount} failed",
                              },
                              { successCount: i, failedCount: l, projectLabel: S },
                            ),
                    r = Y.get(m.Id).danger(e, {
                      primaryAction: s,
                      errorAnalytics: { toastId: "sidebarProjectActionDialogs.handleArchiveConfirm" },
                    })
                  t?.attachDismiss(r.close)
                  return
                }
                Y.get(m.Id).danger(
                  null == S
                    ? N.formatMessage({
                        id: "sidebarElectron.archiveSelectedThreads.error",
                        defaultMessage: "Failed to archive selected chats",
                      })
                    : N.formatMessage(
                        {
                          id: "sidebarElectron.archiveProjectThreads.error",
                          defaultMessage: "Failed to archive active chats in {projectLabel}",
                        },
                        { projectLabel: S },
                      ),
                  { errorAnalytics: { toastId: "sidebarProjectActionDialogs.handleArchiveConfirm" } },
                )
              })())
        }
      return (
        g[9] !== S ? ((h = null == S ? void 0 : { kind: "project", label: S }), (g[9] = S), (g[10] = h)) : (h = g[10]),
        g[11] !== Z ||
        g[12] !== ee ||
        g[13] !== X ||
        g[14] !== L ||
        g[15] !== V ||
        g[16] !== B ||
        g[17] !== p ||
        g[18] !== w ||
        g[19] !== h
          ? ((f = (0, n.jsx)(I.r, {
              open: !0,
              returnFocusTo: p,
              onOpenChange: X,
              onConfirm: ee,
              count: Z,
              hasRunningTasks: L,
              hasScheduledTasks: V,
              group: h,
              suggestedGroupLabel: w,
              isArchiving: B,
            })),
            (g[11] = Z),
            (g[12] = ee),
            (g[13] = X),
            (g[14] = L),
            (g[15] = V),
            (g[16] = B),
            (g[17] = p),
            (g[18] = w),
            (g[19] = h),
            (g[20] = f))
          : (f = g[20]),
        f
      )
    }
    function K(e) {
      let { succeeded: t } = e
      return t
    }
    function Q(e) {
      return "local" === e.kind && e.pendingWorktree?.phase === "failed" ? [e.pendingWorktree.id] : []
    }
    function z(e) {
      let { key: t } = e
      return t
    }
    function q(e) {
      let t,
        r,
        d,
        c,
        u,
        y,
        I,
        k,
        b,
        j,
        S,
        w,
        A,
        E,
        C,
        T,
        R = (0, a.c)(51),
        { projectKind: F, projectId: Y, projectLabel: N, onOpenChange: D, onDropdownOpenChange: _ } = e,
        G = (0, i.gh)(v.u),
        B = (0, o.A)(),
        [K, Q] = (0, l.useState)(!1)
      R[0] !== B || R[1] !== _ || R[2] !== D || R[3] !== Y || R[4] !== F || R[5] !== N || R[6] !== G
        ? ((t = async () => {
            let e = { scope: G, projectType: F, projectId: Y }
            try {
              ;(await ("local" === F
                ? (async function (e, t) {
                    let r, n
                    await O(e, {
                      projectId: t,
                      projectKind: "local",
                      remove: async () => {
                        let e = await (0, M.y)().removeLocal(t)
                        if (null == e.removedProject) throw Error("Cannot remove an unavailable local project")
                        return ((r = e.removedProject), (n = e.previousMemberships), e)
                      },
                      restore: async () => {
                        await (0, M.y)().upsertLocal(
                          {
                            name: r.name,
                            projectId: t,
                            sources: r.rootPaths,
                            chatGptBacking: r.chatGptBacking,
                            chatGptBackingCreation: r.chatGptBackingCreation,
                          },
                          "restore",
                        )
                        let e = x.appServices.threadProjectAssignments
                        if (null == e) throw Error("Thread project membership is not supported by this host")
                        await e.restoreMemberships(n)
                      },
                    })
                  })(G, Y)
                : (async function (e, t) {
                    let r = e.get(P.n8),
                      n = r.find((e) => e.id === t)
                    if (null == n) throw Error("Cannot remove an unavailable remote project")
                    await O(e, {
                      projectId: t,
                      projectKind: "remote",
                      remove: async () => {
                        await (0, M.y)().removeRemote(t)
                      },
                      restore: () => {
                        let e = r.findIndex((e) => e.id === t)
                        return (0, M.y)().upsertRemote({ index: e, project: n })
                      },
                    })
                  })(G, Y)),
                (0, p.DH)(e),
                D(!1),
                _(!1))
            } catch (t) {
              ;((0, p.VM)({ ...e, error: t }),
                G.get(m.Id).danger(B.formatMessage(U.removeError, { projectLabel: N }), {
                  errorAnalytics: { toastId: "sidebarProjectActionDialogs.handleConfirm.removeError" },
                }))
            }
          }),
          (R[0] = B),
          (R[1] = _),
          (R[2] = D),
          (R[3] = Y),
          (R[4] = F),
          (R[5] = N),
          (R[6] = G),
          (R[7] = t))
        : (t = R[7])
      let z = t
      R[8] !== D || R[9] !== G
        ? ((r = () => {
            ;((0, p.fr)({ scope: G }), D(!1))
          }),
          (R[8] = D),
          (R[9] = G),
          (R[10] = r))
        : (r = R[10])
      let q = r
      return (
        R[11] !== q || R[12] !== K
          ? ((d = (e) => {
              e || K || q()
            }),
            (R[11] = q),
            (R[12] = K),
            (R[13] = d))
          : (d = R[13]),
        R[14] !== K || R[15] !== z
          ? ((c = (e) => {
              ;(e.preventDefault(), K || (Q(!0), z().finally(() => Q(!1))))
            }),
            (R[14] = K),
            (R[15] = z),
            (R[16] = c))
          : (c = R[16]),
        R[17] !== N
          ? ((u = (0, n.jsx)(f.L3, {
              className: "contents",
              children: (0, n.jsx)(s.A, {
                id: "sidebarElectron.removeProject.dialog.title",
                defaultMessage: "Remove {projectLabel}?",
                values: { projectLabel: N },
              }),
            })),
            (R[17] = N),
            (R[18] = u))
          : (u = R[18]),
        R[19] !== F
          ? ((y = (0, n.jsx)(f.rr, {
              className: "contents",
              children:
                "local" === F
                  ? (0, n.jsx)(s.A, {
                      id: "sidebarElectron.removeProject.dialog.description.local",
                      defaultMessage:
                        "This only removes the project from the app. Files on your computer and existing chats won't be deleted.",
                    })
                  : (0, n.jsx)(s.A, {
                      id: "sidebarElectron.removeProject.dialog.description.remote",
                      defaultMessage:
                        "This only removes the project from the app. Its files and existing chats won't be deleted.",
                    }),
            })),
            (R[19] = F),
            (R[20] = y))
          : (y = R[20]),
        R[21] !== u || R[22] !== y
          ? ((I = (0, n.jsx)(g.OO, { children: (0, n.jsx)(g.c7, { title: u, subtitle: y }) })),
            (R[21] = u),
            (R[22] = y),
            (R[23] = I))
          : (I = R[23]),
        R[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, n.jsx)(s.A, { id: "sidebarElectron.removeProject.cancel", defaultMessage: "Cancel" })),
            (R[24] = k))
          : (k = R[24]),
        R[25] !== q || R[26] !== K
          ? ((b = (0, n.jsx)(h.$, { color: "ghost", type: "button", disabled: K, onClick: q, children: k })),
            (R[25] = q),
            (R[26] = K),
            (R[27] = b))
          : (b = R[27]),
        R[28] !== K
          ? ((j = K
              ? (0, n.jsx)(s.A, { id: "sidebarElectron.removeProject.removing", defaultMessage: "Removing\u2026" })
              : null),
            (R[28] = K),
            (R[29] = j))
          : (j = R[29]),
        R[30] !== K || R[31] !== F
          ? ((S =
              K || "local" !== F
                ? null
                : (0, n.jsx)(s.A, {
                    id: "sidebarElectron.removeProject.dialog.confirm.local",
                    defaultMessage: "Remove project",
                  })),
            (R[30] = K),
            (R[31] = F),
            (R[32] = S))
          : (S = R[32]),
        R[33] !== K || R[34] !== F
          ? ((w =
              K || "remote" !== F
                ? null
                : (0, n.jsx)(s.A, {
                    id: "sidebarElectron.removeProject.dialog.confirm.remote",
                    defaultMessage: "Remove project",
                  })),
            (R[33] = K),
            (R[34] = F),
            (R[35] = w))
          : (w = R[35]),
        R[36] !== K || R[37] !== j || R[38] !== S || R[39] !== w
          ? ((A = (0, n.jsxs)(h.$, { color: "danger", type: "submit", disabled: K, children: [j, S, w] })),
            (R[36] = K),
            (R[37] = j),
            (R[38] = S),
            (R[39] = w),
            (R[40] = A))
          : (A = R[40]),
        R[41] !== A || R[42] !== b
          ? ((E = (0, n.jsx)(g.OO, { children: (0, n.jsxs)(g.Es, { children: [b, A] }) })),
            (R[41] = A),
            (R[42] = b),
            (R[43] = E))
          : (E = R[43]),
        R[44] !== E || R[45] !== c || R[46] !== I
          ? ((C = (0, n.jsxs)(g.R4, { as: "form", onSubmit: c, children: [I, E] })),
            (R[44] = E),
            (R[45] = c),
            (R[46] = I),
            (R[47] = C))
          : (C = R[47]),
        R[48] !== C || R[49] !== d
          ? ((T = (0, n.jsx)(f.lG, { open: !0, onOpenChange: d, size: "compact", children: C })),
            (R[48] = C),
            (R[49] = d),
            (R[50] = T))
          : (T = R[50]),
        T
      )
    }
    let U = (0, d.YK)({
      removeError: { id: "sidebarElectron.removeProject.error", defaultMessage: "Failed to remove {projectLabel}" },
    })
  },
  dW2U(e, t, r) {
    var n = r("fo2r"),
      a = r("OWtl"),
      i = r("kpIY"),
      l = r("Nwp9")
    let o = "thread-user-activity-times-v1",
      s = (0, l.m3)(o, {}),
      d = (0, n.i1)(a.u, ({ hostId: e, conversationId: t }, { get: r }) => r(s)[JSON.stringify([e, t])] ?? null)
    r.d(
      t,
      {},
      {
        Y: function (e, t, r) {
          let n = Date.now(),
            a = new Date(n).setHours(0, 0, 0, 0),
            l = JSON.stringify([t, r])
          ;((0, i.EG)(o, { entries: { [l]: { value: n } }, minNumericValue: a }), e.set(s, (0, i.TB)(o, {})))
        },
        q: d,
      },
    )
  },
}
//# sourceMappingURL=443093.4eee0de44a.js.map
