export const __rspack_esm_ids = [714544]
export const __webpack_modules__ = {
  pWYp(e, r, l) {
    l.d(
      r,
      {},
      {
        TG: function (e) {
          return e.folder ? (e.edit ? "edit-and-move" : "move") : e.edit ? "edit" : null
        },
        eD: function (e) {
          try {
            let r = new URL(e)
            return "http:" === r.protocol || "https:" === r.protocol ? r.href : null
          } catch {
            return null
          }
        },
        wH: function (e, r, l) {
          let t = e.get(r),
            a = e.get(l.parentId)
          if (null == t) return { ok: !1, reason: "missing-bookmark" }
          if (a?.children == null) return { ok: !1, reason: "missing-folder" }
          if (!t.editable || null == t.parentId || !e.get(t.parentId)?.childrenEditable || !a.childrenEditable)
            return { ok: !1, reason: "not-editable" }
          for (let l = a; l;) {
            if (l.id === r) return { ok: !1, reason: "invalid-destination" }
            l = null == l.parentId ? void 0 : e.get(l.parentId)
          }
          let n = null == l.beforeId ? a.children.length : a.children.findIndex((e) => e.id === l.beforeId)
          if (n < 0) return { ok: !1, reason: "invalid-destination" }
          let o = a.children.findIndex((e) => e.id === r)
          return o >= 0 && (n === o || n === o + 1)
            ? { ok: !0, value: null }
            : { ok: !0, value: { parentId: a.id, index: n } }
        },
        xF: function (e) {
          let r = new Map(),
            l = (e) => {
              ;(r.set(e.id, e), e.children?.forEach(l))
            }
          return (e.forEach(l), r)
        },
      },
    )
  },
  Nb8b(e, r, l) {
    var t = l("pWYp"),
      a = l("mAE2"),
      n = l("RFUB")
    l.d(
      r,
      {},
      {
        N: function (e, r, l) {
          if (!e.get(a.P)) return null
          let o = e.get(n.p8)
          if ("ready" !== o.status) return null
          let i = o.library.bookmarks.find((e) => e.id === r)
          return null == i || i.url !== l ? null : (0, t.eD)(i.url)
        },
        r: async function (e, r) {
          switch (r.type) {
            case "refresh":
              return (0, n.Jp)(e)
            case "save":
              return (0, n.KA)(e, r)
            case "update": {
              let { type: l, id: t, ...a } = r
              return (0, n.ED)(e, t, a)
            }
            case "move":
              return (0, n.wz)(e, r.id, { parentId: r.parentId, beforeId: r.beforeId })
            case "remove":
              return (0, n.XO)(e, r.id, r.expectedUrl)
            case "create-folder":
              return (0, n.p9)(e, r.title)
            case "rename-folder":
              return (0, n.Bc)(e, r.id, r.title)
            case "remove-folder":
              return (0, n.Pw)(e, r.id)
          }
        },
      },
    )
  },
  c5po(e, r, l) {
    var t = l("iRMi"),
      a = l("yGJW")
    let n = {
        save: t.CodexBrowserBookmarkOperationType.CODEX_BROWSER_BOOKMARK_OPERATION_TYPE_SAVE,
        edit: t.CodexBrowserBookmarkOperationType.CODEX_BROWSER_BOOKMARK_OPERATION_TYPE_EDIT,
        move: t.CodexBrowserBookmarkOperationType.CODEX_BROWSER_BOOKMARK_OPERATION_TYPE_MOVE,
        "edit-and-move": t.CodexBrowserBookmarkOperationType.CODEX_BROWSER_BOOKMARK_OPERATION_TYPE_EDIT_AND_MOVE,
        remove: t.CodexBrowserBookmarkOperationType.CODEX_BROWSER_BOOKMARK_OPERATION_TYPE_DELETE,
        "create-folder": t.CodexBrowserBookmarkOperationType.CODEX_BROWSER_BOOKMARK_OPERATION_TYPE_CREATE_FOLDER,
        "rename-folder": t.CodexBrowserBookmarkOperationType.CODEX_BROWSER_BOOKMARK_OPERATION_TYPE_RENAME_FOLDER,
        "remove-folder": t.CodexBrowserBookmarkOperationType.CODEX_BROWSER_BOOKMARK_OPERATION_TYPE_DELETE_FOLDER,
      },
      o = {
        disabled: t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_DISABLED,
        "invalid-url": t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_INVALID_URL,
        "invalid-title": t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_INVALID_TITLE,
        "missing-bookmark": t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_MISSING_BOOKMARK,
        "missing-folder": t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_MISSING_FOLDER,
        "invalid-destination":
          t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_INVALID_DESTINATION,
        "not-editable": t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_NOT_EDITABLE,
        "url-conflict": t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_URL_CONFLICT,
        "partial-update": t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_PARTIAL_UPDATE,
        "storage-unavailable":
          t.CodexBrowserBookmarkFailureReason.CODEX_BROWSER_BOOKMARK_FAILURE_REASON_STORAGE_UNAVAILABLE,
      },
      i = {
        bar: t.CodexBrowserBookmarkOpenEntryPoint.CODEX_BROWSER_BOOKMARK_OPEN_ENTRY_POINT_BAR,
        "folder-menu": t.CodexBrowserBookmarkOpenEntryPoint.CODEX_BROWSER_BOOKMARK_OPEN_ENTRY_POINT_FOLDER_MENU,
        manager: t.CodexBrowserBookmarkOpenEntryPoint.CODEX_BROWSER_BOOKMARK_OPEN_ENTRY_POINT_MANAGER,
        "bookmarks-menu": t.CodexBrowserBookmarkOpenEntryPoint.CODEX_BROWSER_BOOKMARK_OPEN_ENTRY_POINT_BOOKMARKS_MENU,
      }
    l.d(
      r,
      {},
      {
        I: function (e, r, l) {
          let i = t.CodexBrowserBookmarkOperationOutcome.CODEX_BROWSER_BOOKMARK_OPERATION_OUTCOME_FAILED
          ;(l.ok &&
            (i =
              null == l.completedOperation
                ? t.CodexBrowserBookmarkOperationOutcome.CODEX_BROWSER_BOOKMARK_OPERATION_OUTCOME_NO_CHANGE
                : t.CodexBrowserBookmarkOperationOutcome.CODEX_BROWSER_BOOKMARK_OPERATION_OUTCOME_SUCCEEDED),
            (0, a.yy)(e, t.CodexBrowserBookmarkOperationFinished, {
              operation: n[r],
              completedOperation: l.ok && null != l.completedOperation ? n[l.completedOperation] : void 0,
              outcome: i,
              failureReason: l.ok ? void 0 : o[l.reason],
            }))
        },
        L: function (e, r) {
          ;(0, a.yy)(e, t.CodexBrowserBookmarkOpenRequested, { entryPoint: i[r] })
        },
      },
    )
  },
  NoIA(e, r, l) {
    var t = l("pWYp")
    function a(e) {
      return "mobile" === e.folderType && e.children?.length === 0
    }
    l.d(
      r,
      {},
      {
        aB: function e(r, l) {
          for (let t of r) {
            if (l(t)) return t
            let r = e(t.children ?? [], l)
            if (null != r) return r
          }
        },
        ge: function (e, r, l) {
          let a = (0, t.eD)(e)
          return null != a && r.available && (r.defaultFolderChildrenEditable || l(a))
        },
        gm: function (e) {
          let r = e.tree.flatMap((e) => ("root" === e.folderType ? (e.children ?? []) : e)).filter(a)
          return e.folders.filter((e) => !r.some((r) => r.id === e.id))
        },
        vI: function e(r) {
          return r
            .filter((e) => !a(e))
            .flatMap((r) =>
              "root" === r.folderType || ("bookmarks-bar" === r.folderType && "local" === r.storage)
                ? e(r.children ?? [])
                : r,
            )
        },
        zk: function (e, r, l) {
          let t = new Map([...r, ...l].map((e) => [e.id, e]))
          return e.flatMap((e) => {
            let r = t.get(e.id)
            return null == r ? [] : [r]
          })
        },
      },
    )
  },
  nG68(e, r, l) {
    var t = l("alUj"),
      a = l("niyd"),
      n = l("uqfE"),
      o = l("W7UW"),
      i = l("uDIw"),
      s = l("JyQW"),
      d = l("on57"),
      u = l("fo2r"),
      c = l("pWYp"),
      f = l("AApV"),
      m = l("VsZQ"),
      b = l("ASxG"),
      k = l("tAMX"),
      p = l("so0T"),
      g = l("TFH9"),
      h = l("Fyf8"),
      v = l("yC2B"),
      x = l("TL6G"),
      y = l("OWtl"),
      _ = l("eGPX"),
      O = l("V8uZ"),
      E = l("bIvi"),
      j = l("t4Rm"),
      w = l("gPgj")
    let I = () => () => {},
      A = b.Ikc({
        kind: b.k5n(["item", "container"]),
        ownerId: b.YjP(),
        nodeId: b.YjP(),
        parentId: b.YjP().optional(),
        nextId: b.YjP().optional(),
        folder: b.zMY(),
        horizontal: b.zMY(),
        reorder: b.zMY(),
      }),
      R = (0, u.z8)("BookmarkDragScope", { parent: y.u, key: ({ surfaceId: e }) => e }),
      C = (0, u.vP)(R, () => null),
      B = (0, u.un)(R, ({ get: e }) => e(C)?.id ?? null),
      S = (0, u.vP)(R, () => null),
      M = (0, u.vP)(R, !1),
      T = (0, u.vP)(R, () => "return"),
      N = (0, u.un)(R, ({ scope: e }) => (0, c.xF)(e.value.tree)),
      F = (0, u.un)(R, ({ get: e }) => {
        let r = new Map()
        for (let l of e(N).values()) l.children?.forEach((e, l, t) => r.set(e.id, t[l + 1]?.id))
        return r
      }),
      D = (0, u.un)(R, ({ get: e, scope: r }) => {
        let l = e(B)
        return {
          nodes: e(N),
          nextSiblingIds: e(F),
          activeId: l,
          disabled: !r.value.available || e(M),
          reducedMotion: r.value.reducedMotion ?? e(_.x),
        }
      }),
      K = (0, u.un)(R, ({ get: e }) => {
        let r = e(B),
          l = e(S)
        if (null == r || null == l) return null
        let t = (0, c.wH)(e(N), r, l)
        return t.ok && null != t.value ? l : null
      }),
      P = (0, u.i1)(R, (e, { get: r }) => {
        let l = r(K)
        return l?.ownerId === e ? l.placement : null
      }),
      U = (0, u.i1)(R, (e, { get: r }) => r(S)?.ownerId === e)
    function W(e) {
      let r,
        l,
        o,
        i,
        s,
        d,
        b,
        h,
        y,
        _,
        O,
        j,
        I,
        A,
        F,
        K,
        P,
        U,
        W,
        z = (0, a.c)(54),
        { onAction: X, onMoveError: Y, children: V } = e,
        $ = (0, u.gh)(R),
        Q = (0, m.A)()
      z[0] !== Q.locale ? ((r = (0, v.b)(Q.locale)), (z[0] = Q.locale), (z[1] = r)) : (r = z[1])
      let J = r,
        ee = (0, u.Ul)(C),
        er = (0, u.Ul)(D).reducedMotion,
        el = (0, u.Ul)(T)
      z[2] !== $ ? ((l = () => "fade" === $.get(T)), (z[2] = $), (z[3] = l)) : (l = z[3])
      let et = (0, E.K)(l)
      z[4] !== er || z[5] !== et ? ((o = (0, k.R)(et, er)), (z[4] = er), (z[5] = et), (z[6] = o)) : (o = z[6])
      let ea = o
      ;(z[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = { activationConstraint: { distance: 6 } }), (z[7] = i))
        : (i = z[7]),
        z[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = { activationConstraint: { delay: 250, tolerance: 5 } }), (z[8] = s))
          : (s = z[8]))
      let en = (0, n.FR)((0, n.MS)(q, i), (0, n.MS)(g.T, s))
      z[9] !== $
        ? ((d = () => {
            ;($.set(C, null), $.set(S, null))
          }),
          (z[9] = $),
          (z[10] = d))
        : (d = z[10])
      let eo = d
      ;(z[11] !== ee || z[12] !== $
        ? ((b = () => {
            if (null != ee)
              return x.O1.subscribe("electron-window-focus-changed", (e) => {
                let { isFocused: r, isVisible: l } = e
                ;(r && !1 !== l) || ($.set(T, "none"), $.set(C, null), $.set(S, null))
              })
          }),
          (h = [ee, $]),
          (z[11] = ee),
          (z[12] = $),
          (z[13] = b),
          (z[14] = h))
        : ((b = z[13]), (h = z[14])),
        (0, f.useEffect)(b, h),
        z[15] !== J || z[16] !== $
          ? ((y = (e) => {
              if (null == $.get(C)) return
              let r = G(e.collisions, J)
              $.set(S, (e) =>
                null == e || null == r
                  ? r
                  : e.ownerId === r.ownerId &&
                      e.placement === r.placement &&
                      e.parentId === r.parentId &&
                      e.beforeId === r.beforeId
                    ? e
                    : r,
              )
            }),
            (z[15] = J),
            (z[16] = $),
            (z[17] = y))
          : (y = z[17]))
      let ei = y
      z[18] !== X || z[19] !== Y || z[20] !== $
        ? ((_ = (e, r) => {
            ;($.set(M, !0),
              Promise.resolve()
                .then(() => X({ type: "move", id: e, parentId: r.parentId, beforeId: r.beforeId }))
                .then((e) => {
                  e.ok || Y()
                })
                .catch(Y)
                .finally(() => $.set(M, !1)))
          }),
          (z[18] = X),
          (z[19] = Y),
          (z[20] = $),
          (z[21] = _))
        : (_ = z[21])
      let es = _,
        ed = null != ee
      ;(z[22] !== $ ? ((O = () => null == $.get(C)), (z[22] = $), (z[23] = O)) : (O = z[23]),
        z[24] !== Q ? ((j = () => Q.formatMessage(w.D.dragStarted)), (z[24] = Q), (z[25] = j)) : (j = z[25]),
        z[26] !== Q
          ? ((I = () => Q.formatMessage(w.D.dragEnded)),
            (A = () => Q.formatMessage(w.D.dragCancelled)),
            (z[26] = Q),
            (z[27] = I),
            (z[28] = A))
          : ((I = z[27]), (A = z[28])),
        z[29] !== j || z[30] !== I || z[31] !== A
          ? ((F = { announcements: { onDragStart: j, onDragOver: L, onDragEnd: I, onDragCancel: A } }),
            (z[29] = j),
            (z[30] = I),
            (z[31] = A),
            (z[32] = F))
          : (F = z[32]),
        z[33] !== $
          ? ((K = (e) => {
              let { active: r } = e
              $.set(T, "return")
              let l = r.data.current?.source
              $.set(C, l ?? null)
            }),
            (z[33] = $),
            (z[34] = K))
          : (K = z[34]),
        z[35] !== J || z[36] !== es || z[37] !== eo || z[38] !== $
          ? ((P = (e) => {
              let { collisions: r } = e,
                l = $.get(B),
                t = G(r, J)
              if ((eo(), !$.value.available || $.get(M) || null == l || null == t)) return
              let a = (0, c.wH)($.get(N), l, t)
              a.ok && null != a.value && ($.set(T, "fade"), es(l, t))
            }),
            (z[35] = J),
            (z[36] = es),
            (z[37] = eo),
            (z[38] = $),
            (z[39] = P))
          : (P = z[39]))
      let eu = "none" === el ? null : ea,
        ec = ee?.preview
      return (
        z[40] !== eu || z[41] !== ec
          ? ((U = (0, t.jsx)(p.y, { dropAnimation: eu, children: ec })), (z[40] = eu), (z[41] = ec), (z[42] = U))
          : (U = z[42]),
        z[43] !== V ||
        z[44] !== eo ||
        z[45] !== en ||
        z[46] !== ed ||
        z[47] !== O ||
        z[48] !== F ||
        z[49] !== K ||
        z[50] !== P ||
        z[51] !== U ||
        z[52] !== ei
          ? ((W = (0, t.jsxs)(n.Mp, {
              sensors: en,
              modifiers: Z,
              autoScroll: ed,
              collisionDetection: H,
              cancelDrop: O,
              accessibility: F,
              onDragStart: K,
              onDragMove: ei,
              onDragOver: ei,
              onDragCancel: eo,
              onDragEnd: P,
              children: [V, U],
            })),
            (z[43] = V),
            (z[44] = eo),
            (z[45] = en),
            (z[46] = ed),
            (z[47] = O),
            (z[48] = F),
            (z[49] = K),
            (z[50] = P),
            (z[51] = U),
            (z[52] = ei),
            (z[53] = W))
          : (W = z[53]),
        W
      )
    }
    function L() {}
    function z(e) {
      let r,
        l,
        o,
        i,
        s,
        c,
        m,
        b = (0, a.c)(26),
        { parentId: k, children: p, disabled: g, onOpen: h, horizontal: v, as: x } = e,
        y = void 0 !== v && v,
        _ = void 0 === x ? "div" : x,
        O = (0, u.Ul)(D),
        E = (0, f.useId)(),
        j = (0, n.fF)()
      b[0] !== y || b[1] !== E || b[2] !== k
        ? ((r = { kind: "container", nodeId: k, ownerId: E, folder: !0, horizontal: y, reorder: !1 }),
          (b[0] = y),
          (b[1] = E),
          (b[2] = k),
          (b[3] = r))
        : (r = b[3])
      let w = r,
        I = (void 0 !== g && g) || O.disabled || null == O.activeId
      b[4] !== w || b[5] !== E || b[6] !== I
        ? ((l = { id: E, data: w, disabled: I }), (b[4] = w), (b[5] = E), (b[6] = I), (b[7] = l))
        : (l = b[7])
      let { setNodeRef: A } = (0, n.zM)(l),
        R = (0, u._U)(U, E),
        C = (0, u._U)(P, E)
      ;(b[8] !== O.activeId || b[9] !== R || b[10] !== h
        ? ((o = () => {
            if (null == O.activeId || !R || null == h) return
            let e = setTimeout(h, 200)
            return () => clearTimeout(e)
          }),
          (i = [O.activeId, R, h]),
          (b[8] = O.activeId),
          (b[9] = R),
          (b[10] = h),
          (b[11] = o),
          (b[12] = i))
        : ((o = b[11]), (i = b[12])),
        (0, f.useEffect)(o, i))
      let B = null != C && "bg-text-accent/10 ring-2 ring-inset ring-ring"
      return (
        b[13] !== B ? ((s = (0, d.A)("relative block", B)), (b[13] = B), (b[14] = s)) : (s = b[14]),
        b[15] !== j || b[16] !== O.activeId || b[17] !== y || b[18] !== E
          ? ((c = () => {
              null == O.activeId || y || j.measureDroppableContainers([E])
            }),
            (b[15] = j),
            (b[16] = O.activeId),
            (b[17] = y),
            (b[18] = E),
            (b[19] = c))
          : (c = b[19]),
        b[20] !== _ || b[21] !== p || b[22] !== A || b[23] !== s || b[24] !== c
          ? ((m = (0, t.jsx)(_, { ref: A, className: s, onPointerEnter: c, children: p })),
            (b[20] = _),
            (b[21] = p),
            (b[22] = A),
            (b[23] = s),
            (b[24] = c),
            (b[25] = m))
          : (m = b[25]),
        m
      )
    }
    function X(e) {
      let r,
        l,
        s,
        c,
        m,
        b,
        k,
        p,
        g,
        v,
        x,
        y,
        _,
        E,
        j,
        w,
        I,
        A,
        R,
        C = (0, a.c)(88),
        { id: B, preview: S, horizontal: M, disabled: N, reorder: F, variant: K, children: U } = e,
        W = void 0 !== M && M,
        L = void 0 !== N && N,
        z = void 0 === F || F,
        X = (0, u.Ul)(D),
        G = (0, f.useId)()
      C[0] !== W || C[1] !== B || C[2] !== G
        ? ((r = W ? V(B) : G), (C[0] = W), (C[1] = B), (C[2] = G), (C[3] = r))
        : (r = C[3])
      let H = r,
        $ = X.reducedMotion,
        q = (0, u.Ul)(T),
        Z = (0, n.fF)()
      C[4] !== X.nodes || C[5] !== B
        ? ((l = X.nodes.get(B)),
          (s = l?.parentId == null ? void 0 : X.nodes.get(l.parentId)),
          (C[4] = X.nodes),
          (C[5] = B),
          (C[6] = l),
          (C[7] = s))
        : ((l = C[6]), (s = C[7]))
      let Q = s,
        J = l?.parentId
      C[8] !== X.nextSiblingIds || C[9] !== B
        ? ((c = X.nextSiblingIds.get(B)), (C[8] = X.nextSiblingIds), (C[9] = B), (C[10] = c))
        : (c = C[10])
      let ee = l?.children != null
      C[11] !== W || C[12] !== B || C[13] !== H || C[14] !== z || C[15] !== J || C[16] !== c || C[17] !== ee
        ? ((m = { kind: "item", nodeId: B, parentId: J, nextId: c, ownerId: H, folder: ee, horizontal: W, reorder: z }),
          (C[11] = W),
          (C[12] = B),
          (C[13] = H),
          (C[14] = z),
          (C[15] = J),
          (C[16] = c),
          (C[17] = ee),
          (C[18] = m))
        : (m = C[18])
      let er = m
      C[19] !== B || C[20] !== S ? ((b = { id: B, preview: S }), (C[19] = B), (C[20] = S), (C[21] = b)) : (b = C[21])
      let el = b
      ;(C[22] !== er || C[23] !== el
        ? ((k = { ...er, source: el }), (C[22] = er), (C[23] = el), (C[24] = k))
        : (k = C[24]),
        C[25] !== W || C[26] !== H
          ? ((p = W ? void 0 : { updateMeasurementsFor: [H] }), (C[25] = W), (C[26] = H), (C[27] = p))
          : (p = C[27]))
      let et = L || X.disabled || !l?.editable || !Q?.childrenEditable,
        ea = L || X.disabled || null == X.activeId
      ;(C[28] !== et || C[29] !== ea
        ? ((g = { draggable: et, droppable: ea }), (C[28] = et), (C[29] = ea), (C[30] = g))
        : (g = C[30]),
        C[31] !== q || C[32] !== $
          ? ((v =
              $ || "none" === q
                ? null
                : { duration: 1e3 * O.JK.duration, easing: `cubic-bezier(${O.JK.ease.join(",")})` }),
            (C[31] = q),
            (C[32] = $),
            (C[33] = v))
          : (v = C[33]),
        C[34] !== H || C[35] !== k || C[36] !== p || C[37] !== g || C[38] !== v
          ? ((x = { id: H, data: k, resizeObserverConfig: p, disabled: g, transition: v }),
            (C[34] = H),
            (C[35] = k),
            (C[36] = p),
            (C[37] = g),
            (C[38] = v),
            (C[39] = x))
          : (x = C[39]))
      let {
          setNodeRef: en,
          listeners: eo,
          isDragging: ei,
          activeIndex: es,
          transform: ed,
          transition: eu,
        } = (0, o.gl)(x),
        ec = (0, u._U)(P, H),
        ef = null
      if ("inside" === ec) {
        if ("manager" !== K) {
          let e,
            r,
            l = W && "rounded-full"
          ;(C[40] !== l
            ? ((e = (0, d.A)("pointer-events-none absolute inset-0 bg-text-accent/10 ring-2 ring-inset ring-ring", l)),
              (C[40] = l),
              (C[41] = e))
            : (e = C[41]),
            C[42] !== e
              ? ((r = (0, t.jsx)("span", { "aria-hidden": !0, className: e })), (C[42] = e), (C[43] = r))
              : (r = C[43]),
            (ef = r))
        }
      } else if (null != ec && !(W && es >= 0)) {
        let e,
          r,
          l,
          a = "before" === ec ? "top-0" : "bottom-0"
        W && (a = "before" === ec ? "start-0" : "end-0")
        let n = W ? "inset-y-0" : "inset-x-0"
        C[44] !== a || C[45] !== n
          ? ((e = (0, d.A)("pointer-events-none absolute", n, a)), (C[44] = a), (C[45] = n), (C[46] = e))
          : (e = C[46])
        let o = "manager" !== K,
          i = W ? "vertical" : "horizontal"
        ;(C[47] !== o || C[48] !== i
          ? ((r = (0, t.jsx)(h.M, { startMarker: o, orientation: i })), (C[47] = o), (C[48] = i), (C[49] = r))
          : (r = C[49]),
          C[50] !== e || C[51] !== r
            ? ((l = (0, t.jsx)("span", { className: e, children: r })), (C[50] = e), (C[51] = r), (C[52] = l))
            : (l = C[52]),
          (ef = l))
      }
      let em = "manager" === K,
        eb = "manager" === K && "inside" === ec
      ;(C[53] !== X.activeId || C[54] !== B || C[55] !== ei || C[56] !== em || C[57] !== eb || C[58] !== K
        ? ((y = (0, d.A)(
            "relative block",
            { "-mx-3 px-3": em, "sidebar-item bg-secondary-ghost-hover": eb },
            ei && X.activeId === B && ("manager" === K ? "opacity-20" : "opacity-0"),
          )),
          (C[53] = X.activeId),
          (C[54] = B),
          (C[55] = ei),
          (C[56] = em),
          (C[57] = eb),
          (C[58] = K),
          (C[59] = y))
        : (y = C[59]),
        C[60] !== q || C[61] !== W || C[62] !== ei || C[63] !== ed
          ? ((_ = i.Ks.Transform.toString(W && !ei && "none" !== q ? ed : null)),
            (C[60] = q),
            (C[61] = W),
            (C[62] = ei),
            (C[63] = ed),
            (C[64] = _))
          : (_ = C[64]))
      let ek = W ? eu : void 0
      return (
        C[65] !== _ || C[66] !== ek
          ? ((E = { transform: _, transition: ek }), (C[65] = _), (C[66] = ek), (C[67] = E))
          : (E = C[67]),
        C[68] !== Z || C[69] !== X.activeId || C[70] !== W || C[71] !== H
          ? ((j = () => {
              null == X.activeId || W || Z.measureDroppableContainers([H])
            }),
            (C[68] = Z),
            (C[69] = X.activeId),
            (C[70] = W),
            (C[71] = H),
            (C[72] = j))
          : (j = C[72]),
        C[73] !== eo
          ? ((w = (e) => {
              Y(e) && eo?.onPointerDown?.(e)
            }),
            (I = (e) => {
              Y(e) && eo?.onTouchStart?.(e)
            }),
            (C[73] = eo),
            (C[74] = w),
            (C[75] = I))
          : ((w = C[74]), (I = C[75])),
        C[76] !== U || C[77] !== X.activeId
          ? ((A = "function" == typeof U ? U(null != X.activeId) : U), (C[76] = U), (C[77] = X.activeId), (C[78] = A))
          : (A = C[78]),
        C[79] !== ef ||
        C[80] !== en ||
        C[81] !== y ||
        C[82] !== E ||
        C[83] !== j ||
        C[84] !== w ||
        C[85] !== I ||
        C[86] !== A
          ? ((R = (0, t.jsxs)("div", {
              ref: en,
              className: y,
              style: E,
              onPointerEnter: j,
              onPointerDownCapture: w,
              onTouchStartCapture: I,
              children: [A, ef],
            })),
            (C[79] = ef),
            (C[80] = en),
            (C[81] = y),
            (C[82] = E),
            (C[83] = j),
            (C[84] = w),
            (C[85] = I),
            (C[86] = A),
            (C[87] = R))
          : (R = C[87]),
        R
      )
    }
    function Y(e) {
      return (
        e.target instanceof Element &&
        e.currentTarget.contains(e.target) &&
        null == e.target.closest("[data-bookmark-drag-block]")
      )
    }
    function V(e) {
      return `bookmark-bar:${e}`
    }
    function G(e, r) {
      let l,
        t = e?.[0]?.data?.pointerCoordinates
      if (null == t) return null
      let a = document.elementFromPoint(t.x, t.y),
        n = (e ?? []).filter((e) => {
          let r = e.data?.droppableContainer.node.current
          return r?.contains(a)
        }),
        o = n.find((e) => e.data?.droppableContainer.data.current?.kind === "item") ?? n[0],
        i = o?.data?.droppableContainer
      if (i?.data.current?.kind === "container" && i.data.current.horizontal) {
        let e = o?.data?.horizontalCandidates ?? []
        i = $(i.data.current.nodeId, e, t) ?? i
      }
      if (null == i) return null
      let s = A.safeParse(i.data.current),
        d = i.rect.current
      if (!s.success || null == d) return null
      let u = s.data
      if (!u.reorder && !u.folder) return null
      let c = u.horizontal ? ("rtl" === r ? d.right - t.x : t.x - d.left) / d.width : (t.y - d.top) / d.height,
        f = "inside"
      "item" === u.kind &&
        u.reorder &&
        (u.folder ? (c < 0.25 ? (f = "before") : c > 0.75 && (f = "after")) : (f = c < 0.5 ? "before" : "after"))
      let m = "inside" === f ? u.nodeId : u.parentId
      return null == m
        ? null
        : ("before" === f ? (l = u.nodeId) : "after" === f && (l = u.nextId),
          { ownerId: u.ownerId, placement: f, parentId: m, beforeId: l })
    }
    let H = (e) => {
      let r = (0, n.TT)(e),
        l = r.find(
          (e) =>
            e.data?.droppableContainer.data.current?.kind === "container" &&
            e.data.droppableContainer.data.current.horizontal,
        )
      if (
        null != l &&
        null != e.pointerCoordinates &&
        !r.some((e) => e.data?.droppableContainer.data.current?.kind === "item")
      ) {
        let t = $(l.data?.droppableContainer.data.current?.nodeId, e.droppableContainers, e.pointerCoordinates)
        null != t && r.unshift({ id: t.id, data: { droppableContainer: t } })
      }
      for (let l of e.droppableContainers)
        l.data.current?.kind !== "container" ||
          r.some((e) => e.id === l.id) ||
          r.push({ id: l.id, data: { droppableContainer: l } })
      return r.map((r) => {
        let l = r.data?.droppableContainer.data.current
        return {
          ...r,
          data: {
            ...r.data,
            pointerCoordinates: e.pointerCoordinates,
            horizontalCandidates: l?.kind === "container" && l.horizontal ? e.droppableContainers : void 0,
          },
        }
      })
    }
    function $(e, r, l) {
      let t
      if ("string" != typeof e) return
      let a = 1 / 0
      for (let n of r) {
        let r = n.data.current,
          o = n.rect.current
        if (r?.kind !== "item" || !r.horizontal || r.parentId !== e || null == o) continue
        let i = Math.max(o.left - l.x, l.x - o.right, 0)
        i < a && ((t = n), (a = i))
      }
      return t
    }
    class q extends n.AN {
      static activators = n.AN.activators.map((e) => ({
        ...e,
        handler: (r, l) => "touch" !== r.nativeEvent.pointerType && e.handler(r, l),
      }))
    }
    let Z = [
      ({ active: e, activatorEvent: r, activeNodeRect: l, transform: t }) => {
        if (e?.data.current?.horizontal) return t
        let a = null == r ? null : (0, i.e_)(r)
        return null == a || null == l ? t : { ...t, x: t.x + a.x - l.left, y: t.y + a.y - l.top }
      },
    ]
    l.d(
      r,
      {},
      {
        E$: function (e) {
          let r,
            l,
            n,
            i,
            s,
            d = (0, a.c)(20),
            { parentId: c, ids: b, visibility: k, children: p } = e,
            g = (0, m.A)()
          d[0] !== g.locale ? ((r = (0, v.b)(g.locale)), (d[0] = g.locale), (d[1] = r)) : (r = d[1])
          let h = r,
            x = (0, u.Ul)(B),
            y = (0, u.Ul)(K),
            _ = (0, f.useSyncExternalStore)(null == x ? I : k.subscribe, k.getSnapshot, k.getSnapshot)
          if (d[2] !== x || d[3] !== _ || d[4] !== h || d[5] !== b || d[6] !== y || d[7] !== c) {
            let e, r
            d[11] !== _ ? ((e = (e) => !_.has(e)), (d[11] = _), (d[12] = e)) : (e = d[12])
            let t = b.filter(e)
            d[13] !== x ? ((r = (e) => e !== x), (d[13] = x), (d[14] = r)) : (r = d[14])
            let a = t.filter(r),
              s = y?.beforeId == null ? -1 : a.indexOf(y.beforeId),
              u = s < 0 ? a.length : s,
              f = "rtl" === h ? [...t].reverse() : t,
              m = "rtl" === h ? t.length - 1 - u : u
            ;((n = (e) => (y?.parentId === c ? (0, o.m$)({ ...e, overIndex: m }) : null)),
              (l = o.gB),
              (i = f.map(V)),
              (d[2] = x),
              (d[3] = _),
              (d[4] = h),
              (d[5] = b),
              (d[6] = y),
              (d[7] = c),
              (d[8] = l),
              (d[9] = n),
              (d[10] = i))
          } else ((l = d[8]), (n = d[9]), (i = d[10]))
          return (
            d[15] !== l || d[16] !== p || d[17] !== n || d[18] !== i
              ? ((s = (0, t.jsx)(l, { items: i, strategy: n, children: p })),
                (d[15] = l),
                (d[16] = p),
                (d[17] = n),
                (d[18] = i),
                (d[19] = s))
              : (s = d[19]),
            s
          )
        },
        KD: function (e) {
          let r,
            l,
            n,
            o,
            i,
            s,
            d,
            c = (0, a.c)(15)
          c[0] !== e
            ? (({ tree: o, available: r, reducedMotion: n, ...l } = e),
              (c[0] = e),
              (c[1] = r),
              (c[2] = l),
              (c[3] = n),
              (c[4] = o))
            : ((r = c[1]), (l = c[2]), (n = c[3]), (o = c[4]))
          let m = (0, f.useId)()
          return (
            c[5] !== r || c[6] !== n || c[7] !== m || c[8] !== o
              ? ((i = { surfaceId: m, tree: o, available: r, reducedMotion: n }),
                (c[5] = r),
                (c[6] = n),
                (c[7] = m),
                (c[8] = o),
                (c[9] = i))
              : (i = c[9]),
            c[10] !== l ? ((s = (0, t.jsx)(W, { ...l })), (c[10] = l), (c[11] = s)) : (s = c[11]),
            c[12] !== i || c[13] !== s
              ? ((d = (0, t.jsx)(u.Ui, { scope: R, value: i, children: s })), (c[12] = i), (c[13] = s), (c[14] = d))
              : (d = c[14]),
            d
          )
        },
        L: function (e) {
          let r,
            l = (0, a.c)(2)
          return (
            l[0] !== e
              ? ((r = !1 === e.enabled ? (0, t.jsx)(t.Fragment, { children: e.children }) : (0, t.jsx)(z, { ...e })),
                (l[0] = e),
                (l[1] = r))
              : (r = l[1]),
            r
          )
        },
        Uo: function (e) {
          let r,
            l = (0, a.c)(3),
            n = (0, u.Ul)(B),
            o = e.disabled || null != n
          return (
            l[0] !== e || l[1] !== o
              ? ((r = (0, t.jsx)(s.m, { ...e, disabled: o })), (l[0] = e), (l[1] = o), (l[2] = r))
              : (r = l[2]),
            r
          )
        },
        Wy: function (e) {
          let r,
            l = (0, a.c)(2)
          return (
            l[0] !== e
              ? ((r =
                  !1 === e.enabled
                    ? (0, t.jsx)(t.Fragment, {
                        children: "function" == typeof e.children ? e.children(!1) : e.children,
                      })
                    : (0, t.jsx)(X, { ...e })),
                (l[0] = e),
                (l[1] = r))
              : (r = l[1]),
            r
          )
        },
        k8: function (e) {
          let r,
            l,
            n = (0, a.c)(6),
            o = (0, u.Ul)(B),
            i = null != o
          return (
            n[0] !== o
              ? ((r = (e) => {
                  null != o && e.preventDefault()
                }),
                (n[0] = o),
                (n[1] = r))
              : (r = n[1]),
            n[2] !== e || n[3] !== i || n[4] !== r
              ? ((l = (0, t.jsx)(j.OZ, { ...e, openOnHover: i, onOpenAutoFocus: r })),
                (n[2] = e),
                (n[3] = i),
                (n[4] = r),
                (n[5] = l))
              : (l = n[5]),
            l
          )
        },
      },
    )
  },
  pKMN(e, r, l) {
    var t = l("alUj"),
      a = l("niyd"),
      n = l("pWYp"),
      o = l("AApV"),
      i = l("VsZQ"),
      s = l("Uokk"),
      d = l("ygO2"),
      u = l("MrQ5"),
      c = l("bVeK"),
      f = l("nzx4"),
      m = l("zLIa"),
      b = l("i7fz"),
      k = l("v2mk"),
      p = l("Y3Vu"),
      g = l("t4Rm")
    function h(e) {
      return (0, t.jsx)(I, { reason: e }, e)
    }
    function v(e) {
      return e.target.select()
    }
    function x(e) {
      return [e.id, e]
    }
    function y(e) {
      let r,
        l,
        n,
        i,
        d,
        u,
        c,
        f,
        k,
        g,
        h,
        v,
        x,
        y,
        O,
        E = (0, a.c)(43),
        {
          folder: j,
          available: w,
          cancelDisabled: A,
          defaultFolderChildrenEditable: R,
          onAction: C,
          onSaved: B,
          onCancel: S,
        } = e,
        M = void 0 !== A && A,
        T = (0, o.useId)(),
        [N, F] = (0, o.useState)(j?.title ?? ""),
        [D, K] = (0, o.useState)(!1),
        [P, U] = (0, o.useState)(null),
        W = j?.editable ?? R,
        L = D || !w || !W
      E[0] !== j || E[1] !== L || E[2] !== C || E[3] !== B || E[4] !== N
        ? ((r = async function () {
            if (!L && "" !== N.trim()) {
              ;(K(!0), U(null))
              try {
                let e = await C(
                  null == j ? { type: "create-folder", title: N } : { type: "rename-folder", id: j.id, title: N },
                )
                e.ok && e.value?.kind === "folder" ? B(e.value) : U(e.ok ? "storage-unavailable" : e.reason)
              } catch {
                U("storage-unavailable")
              }
              K(!1)
            }
          }),
          (E[0] = j),
          (E[1] = L),
          (E[2] = C),
          (E[3] = B),
          (E[4] = N),
          (E[5] = r))
        : (r = E[5])
      let z = r
      ;(E[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = (0, t.jsx)(s.A, { id: "browser.bookmarks.folderName", defaultMessage: "Folder name" })), (E[6] = l))
        : (l = E[6]),
        E[7] !== T
          ? ((n = (0, t.jsx)("label", { htmlFor: T, className: "text-xs text-secondary", children: l })),
            (E[7] = T),
            (E[8] = n))
          : (n = E[8]),
        E[9] !== M || E[10] !== S || E[11] !== D || E[12] !== z
          ? ((i = (e) => {
              !(0, b.X)(e.nativeEvent) &&
                ("Enter" === e.key && (e.preventDefault(), e.stopPropagation(), z()),
                "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), D || M || S()))
            }),
            (E[9] = M),
            (E[10] = S),
            (E[11] = D),
            (E[12] = z),
            (E[13] = i))
          : (i = E[13]),
        E[14] === Symbol.for("react.memo_cache_sentinel") ? ((d = (e) => F(e.target.value)), (E[14] = d)) : (d = E[14]),
        E[15] !== L || E[16] !== T || E[17] !== i || E[18] !== N
          ? ((u = (0, t.jsx)(m.pd, {
              id: T,
              variant: "outlined",
              onKeyDown: i,
              autoFocus: !0,
              value: N,
              disabled: L,
              onChange: d,
              onFocus: _,
            })),
            (E[15] = L),
            (E[16] = T),
            (E[17] = i),
            (E[18] = N),
            (E[19] = u))
          : (u = E[19]),
        E[20] !== P ? ((c = null != P ? (0, t.jsx)(I, { reason: P }) : null), (E[20] = P), (E[21] = c)) : (c = E[21]))
      let X = D || M
      return (
        E[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, t.jsx)(s.A, { id: "browser.bookmarks.cancelFolder", defaultMessage: "Cancel" })), (E[22] = f))
          : (f = E[22]),
        E[23] !== S || E[24] !== X
          ? ((k = (0, t.jsx)(p.DW, {
              type: "button",
              disabled: X,
              "data-bookmark-folder-cancel": "",
              onClick: S,
              children: f,
            })),
            (E[23] = S),
            (E[24] = X),
            (E[25] = k))
          : (k = E[25]),
        E[26] !== L || E[27] !== N ? ((g = L || "" === N.trim()), (E[26] = L), (E[27] = N), (E[28] = g)) : (g = E[28]),
        E[29] !== z ? ((h = () => void z()), (E[29] = z), (E[30] = h)) : (h = E[30]),
        E[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, t.jsx)(s.A, { id: "browser.bookmarks.saveFolder", defaultMessage: "Save folder" })), (E[31] = v))
          : (v = E[31]),
        E[32] !== g || E[33] !== h
          ? ((x = (0, t.jsx)(p.DW, { type: "button", variant: "primary", disabled: g, onClick: h, children: v })),
            (E[32] = g),
            (E[33] = h),
            (E[34] = x))
          : (x = E[34]),
        E[35] !== k || E[36] !== x
          ? ((y = (0, t.jsxs)("div", { className: "flex justify-end gap-2", children: [k, x] })),
            (E[35] = k),
            (E[36] = x),
            (E[37] = y))
          : (y = E[37]),
        E[38] !== y || E[39] !== n || E[40] !== u || E[41] !== c
          ? ((O = (0, t.jsxs)("div", { className: "flex flex-col gap-2", children: [n, u, c, y] })),
            (E[38] = y),
            (E[39] = n),
            (E[40] = u),
            (E[41] = c),
            (E[42] = O))
          : (O = E[42]),
        O
      )
    }
    function _(e) {
      return e.target.select()
    }
    function O(e) {
      let r,
        l,
        n,
        i,
        d,
        u,
        c = (0, a.c)(20),
        { value: f, disabled: b, readOnly: k, invalid: p, onChange: g } = e,
        h = (0, o.useId)(),
        v = (0, o.useId)()
      ;(c[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, t.jsx)(s.A, { id: "browser.bookmarks.editor.url", defaultMessage: "URL" })), (c[0] = r))
        : (r = c[0]),
        c[1] !== h
          ? ((l = (0, t.jsx)("label", { className: "text-xs text-secondary", htmlFor: h, children: r })),
            (c[1] = h),
            (c[2] = l))
          : (l = c[2]))
      let x = p ? v : void 0
      return (
        c[3] !== g ? ((n = (e) => g(e.target.value)), (c[3] = g), (c[4] = n)) : (n = c[4]),
        c[5] !== b || c[6] !== p || c[7] !== k || c[8] !== x || c[9] !== n || c[10] !== h || c[11] !== f
          ? ((i = (0, t.jsx)(m.pd, {
              id: h,
              variant: "outlined",
              inputMode: "url",
              spellCheck: !1,
              value: f,
              disabled: b,
              readOnly: k,
              "aria-invalid": p,
              "aria-describedby": x,
              onChange: n,
            })),
            (c[5] = b),
            (c[6] = p),
            (c[7] = k),
            (c[8] = x),
            (c[9] = n),
            (c[10] = h),
            (c[11] = f),
            (c[12] = i))
          : (i = c[12]),
        c[13] !== p || c[14] !== v
          ? ((d = p
              ? (0, t.jsx)("p", {
                  id: v,
                  role: "alert",
                  className: "text-xs text-danger",
                  children: (0, t.jsx)(s.A, {
                    id: "browser.bookmarks.invalidUrl",
                    defaultMessage: "Enter a valid HTTP or HTTPS URL",
                  }),
                })
              : null),
            (c[13] = p),
            (c[14] = v),
            (c[15] = d))
          : (d = c[15]),
        c[16] !== l || c[17] !== i || c[18] !== d
          ? ((u = (0, t.jsxs)("div", { className: "flex flex-col gap-1", children: [l, i, d] })),
            (c[16] = l),
            (c[17] = i),
            (c[18] = d),
            (c[19] = u))
          : (u = c[19]),
        u
      )
    }
    function E(e) {
      return (0, k.E)(e, "partial-update", "url-conflict", "missing-bookmark", "unconfirmed-save")
    }
    async function j(e, r) {
      try {
        return await e(r)
      } catch {
        return { ok: !1, reason: "storage-unavailable" }
      }
    }
    function w(e, r) {
      let l = [e.title],
        t = new Set([e.id]),
        a = e.folderId
      for (; null != a && !t.has(a);) {
        t.add(a)
        let e = r.get(a)
        if (null == e) break
        ;(l.push(e.title), (a = e.folderId))
      }
      return l.reverse().join(" / ")
    }
    function I(e) {
      let r,
        l,
        n = (0, a.c)(11),
        { reason: o } = e
      if ("missing-bookmark" === o) {
        let e
        ;(n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.missingBookmark",
              defaultMessage: "This bookmark no longer exists",
            })),
            (n[0] = e))
          : (e = n[0]),
          (r = e))
      } else if ("missing-folder" === o) {
        let e
        ;(n[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.missingFolder",
              defaultMessage: "This folder is unavailable \u2014 choose another folder",
            })),
            (n[1] = e))
          : (e = n[1]),
          (r = e))
      } else if ("not-editable" === o) {
        let e
        ;(n[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.editNotAllowed",
              defaultMessage: "These changes are not allowed",
            })),
            (n[2] = e))
          : (e = n[2]),
          (r = e))
      } else if ("url-conflict" === o) {
        let e
        ;(n[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.urlConflict",
              defaultMessage:
                "The saved URL changed. Copy any edits you want to keep, close the editor, and check Bookmarks in Browser settings.",
            })),
            (n[3] = e))
          : (e = n[3]),
          (r = e))
      } else if ("partial-update" === o) {
        let e
        ;(n[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.partialUpdate",
              defaultMessage:
                "Some bookmark changes may have been saved. Copy any edits you want to keep, close the editor, and check Bookmarks in Browser settings.",
            })),
            (n[4] = e))
          : (e = n[4]),
          (r = e))
      } else if ("unconfirmed-save" === o) {
        let e
        ;(n[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.unconfirmedSave",
              defaultMessage:
                "The previous change could not be confirmed. Copy any edits you want to keep, close the editor, and check Bookmarks in Browser settings.",
            })),
            (n[5] = e))
          : (e = n[5]),
          (r = e))
      } else if ("library-unavailable" === o) {
        let e
        ;(n[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.editor.libraryUnavailable",
              defaultMessage: "Bookmarks are unavailable",
            })),
            (n[6] = e))
          : (e = n[6]),
          (r = e))
      } else if ("library-reload-failed" === o) {
        let e
        ;(n[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.editor.reloadFailed",
              defaultMessage: "Bookmarks could not be loaded. Try again later.",
            })),
            (n[7] = e))
          : (e = n[7]),
          (r = e))
      } else {
        let e
        ;(n[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s.A, {
              id: "browser.bookmarks.unconfirmedChanges",
              defaultMessage:
                "The change could not be confirmed. Check Bookmarks in Browser settings before trying again.",
            })),
            (n[8] = e))
          : (e = n[8]),
          (r = e))
      }
      return (
        n[9] !== r
          ? ((l = (0, t.jsx)("p", { role: "alert", className: "text-xs text-danger", children: r })),
            (n[9] = r),
            (n[10] = l))
          : (l = n[10]),
        l
      )
    }
    l.d(
      r,
      {},
      {
        c: y,
        y: function (e) {
          let r,
            l,
            b,
            k,
            _,
            I,
            A,
            R,
            C,
            B,
            S,
            M,
            T,
            N,
            F,
            D,
            K,
            P,
            U,
            W,
            L,
            z,
            X,
            Y,
            V,
            G,
            H = (0, a.c)(128),
            {
              bookmark: $,
              bookmarks: q,
              url: Z,
              title: Q,
              folders: J,
              available: ee,
              defaultFolderChildrenEditable: er,
              onAction: el,
              onClose: et,
              onOpenSaved: ea,
              initialError: en,
              presentation: eo,
            } = e,
            ei = void 0 === eo ? "popover" : eo,
            es = (0, i.A)(),
            ed = (0, o.useId)(),
            eu = (0, o.useId)(),
            [ec, ef] = (0, o.useState)($),
            [em, eb] = (0, o.useState)($?.title ?? Q),
            [ek, ep] = (0, o.useState)($?.url ?? Z),
            [eg, eh] = (0, o.useState)(),
            [ev, ex] = (0, o.useState)(null),
            [ey, e_] = (0, o.useState)(null),
            eO = null != ey,
            [eE, ej] = (0, o.useState)(!1),
            [ew, eI] = (0, o.useState)(void 0 !== en && en ? "storage-unavailable" : null),
            eA = (0, o.useRef)(!1)
          H[0] !== ew ? ((r = E(ew)), (H[0] = ew), (H[1] = r)) : (r = H[1])
          let eR = r
          if (
            H[2] !== ee ||
            H[3] !== q ||
            H[4] !== er ||
            H[5] !== eg ||
            H[6] !== ek ||
            H[7] !== ew ||
            H[8] !== ev ||
            H[9] !== eu ||
            H[10] !== J ||
            H[11] !== ed ||
            H[12] !== el ||
            H[13] !== et ||
            H[14] !== ea ||
            H[15] !== eO ||
            H[16] !== ei ||
            H[17] !== eE ||
            H[18] !== eR ||
            H[19] !== ec ||
            H[20] !== em ||
            H[21] !== Z
          ) {
            var eC, eB, eS, eM
            let e,
              r,
              a,
              o,
              i,
              p,
              P,
              U,
              W,
              L,
              z,
              X,
              Y,
              V,
              G,
              $,
              Q,
              en,
              eo,
              es,
              ey,
              eT,
              eN = q.find((e) => e.id === ec?.id) ?? null,
              eF = (eN ?? ec)?.folderId ?? null,
              eD = void 0 === eg ? eF : eg,
              eK = new Map(J.map(x)),
              eP = null == eD ? void 0 : eK.get(eD)
            k = eN?.editable ?? ec?.editable ?? !0
            let eU = ee
                ? (function (e, r) {
                    if (null != e)
                      return null == r ? "missing-bookmark" : e.editable && !r.editable ? "not-editable" : void 0
                  })(ec, eN)
                : void 0,
              eW = ee && k && null == eU && !eR,
              eL = null == eD ? er : (eP?.childrenEditable ?? !0)
            H[38] !== ec || H[39] !== em
              ? ((o = "" === em.trim() && (null == ec || em !== ec.title)), (H[38] = ec), (H[39] = em), (H[40] = o))
              : (o = H[40])
            let ez = o
            A = (b = eO || null != ev) || (k && (!eW || ez || (null == ec && !eL)))
            let eX = eP?.folderId == null ? er : (eK.get(eP.folderId)?.childrenEditable ?? !1)
            ;(H[41] !== el
              ? ((i = async function (e) {
                  ;(e_("action"), eI(null))
                  let r = await j(el, e)
                  if ((e_(null), !r.ok)) {
                    let l = "storage-unavailable" === r.reason
                    ;(l && "update" === e.type && void 0 !== e.title && (eA.current = !0),
                      eI(l && "remove" === e.type ? "unconfirmed-save" : r.reason))
                  }
                  return r
                }),
                (H[41] = el),
                (H[42] = i))
              : (i = H[42]),
              (l = i),
              H[43] !== ee || H[44] !== el || H[45] !== eO
                ? ((p = async function () {
                    eO || ee || (e_("reload"), ej(!1), ej(!(await j(el, { type: "refresh" })).ok), e_(null))
                  }),
                  (H[43] = ee),
                  (H[44] = el),
                  (H[45] = eO),
                  (H[46] = p))
                : (p = H[46]),
              (I = p))
            let eY = async function () {
                let e = await l({ type: "save", url: Z, title: em, folderId: eD ?? void 0 })
                return e.ok
                  ? e.value?.kind !== "bookmark"
                    ? (eI("storage-unavailable"), null)
                    : (ef(e.value), ep(e.value.url), e.value)
                  : null
              },
              eV = async function () {
                var e, r, t
                let a
                if (A) return
                if (!k) return void et()
                let o = ec ?? (await eY())
                if (null == o) return
                let i = null == ec && eg === (o.folderId ?? null),
                  s =
                    ((e = o),
                    (r = { title: em, folderId: i ? void 0 : eg, url: null == ec ? o.url : ek }),
                    (t = eA.current),
                    (a = {}),
                    (r.title !== e.title || t) && (a.title = r.title),
                    void 0 !== r.folderId && (a.folderId = r.folderId),
                    r.url !== e.url && (a.url = r.url),
                    a)
                void 0 !== s.url && null == (0, n.eD)(s.url)
                  ? eI("invalid-url")
                  : s.title?.trim() === ""
                    ? eI("unconfirmed-save")
                    : null == ec && 0 === Object.keys(s).length
                      ? et()
                      : (await l({ type: "update", id: o.id, expectedUrl: o.url, ...s })).ok && et()
              }
            _ = b || !eW
            let eG = eO || !eW
            ;((M = "flex flex-col gap-3 p-2 text-sm select-none"),
              H[47] !== eV
                ? ((T = (e) => {
                    ;(e.preventDefault(), eV())
                  }),
                  (H[47] = eV),
                  (H[48] = T))
                : (T = H[48]),
              (N =
                null != ea && null != ec && eN?.url === ec.url
                  ? (0, t.jsx)(d.$, {
                      type: "button",
                      color: "ghost",
                      size: "toolbar",
                      disabled: b || !ee || eR || em !== ec.title || ek !== ec.url || eD !== eF,
                      onClick: ea,
                      children: (0, t.jsx)(s.A, {
                        id: "browser.bookmarks.manager.openNewTab",
                        defaultMessage: "Open in new tab",
                      }),
                    })
                  : null),
              H[49] !== ei
                ? ((F =
                    "popover" === ei
                      ? (0, t.jsx)(f.eO, {
                          children: (0, t.jsx)(s.A, {
                            id: "browser.bookmarks.editor.title",
                            defaultMessage: "Bookmark",
                          }),
                        })
                      : null),
                  (H[49] = ei),
                  (H[50] = F))
                : (F = H[50]),
              H[51] === Symbol.for("react.memo_cache_sentinel")
                ? ((P = (0, t.jsx)(s.A, { id: "browser.bookmarks.editor.name", defaultMessage: "Name" })), (H[51] = P))
                : (P = H[51]),
              H[52] !== ed
                ? ((U = (0, t.jsx)("label", { className: "text-xs text-secondary", htmlFor: ed, children: P })),
                  (H[52] = ed),
                  (H[53] = U))
                : (U = H[53]),
              H[54] !== ec ? ((W = null == ec || "" !== ec.title.trim()), (H[54] = ec), (H[55] = W)) : (W = H[55]))
            let eH = !eW
            ;(H[56] === Symbol.for("react.memo_cache_sentinel")
              ? ((L = (e) => eb(e.target.value)), (H[56] = L))
              : (L = H[56]),
              H[57] !== ed || H[58] !== eO || H[59] !== W || H[60] !== eH || H[61] !== em
                ? ((z = (0, t.jsx)(m.pd, {
                    id: ed,
                    variant: "outlined",
                    autoFocus: !0,
                    required: W,
                    value: em,
                    disabled: eO,
                    readOnly: eH,
                    onChange: L,
                    onFocus: v,
                  })),
                  (H[57] = ed),
                  (H[58] = eO),
                  (H[59] = W),
                  (H[60] = eH),
                  (H[61] = em),
                  (H[62] = z))
                : (z = H[62]),
              H[63] !== U || H[64] !== z
                ? ((D = (0, t.jsxs)("div", { className: "flex flex-col gap-1", children: [U, z] })),
                  (H[63] = U),
                  (H[64] = z),
                  (H[65] = D))
                : (D = H[65]),
              (K =
                null != ec
                  ? (0, t.jsx)(O, {
                      value: ek,
                      disabled: eO,
                      readOnly: !eW,
                      invalid: "invalid-url" === ew,
                      onChange: (e) => {
                        ;(ep(e), "invalid-url" === ew && eI(null))
                      },
                    })
                  : null),
              H[66] === Symbol.for("react.memo_cache_sentinel")
                ? ((X = (0, t.jsx)(s.A, { id: "browser.bookmarks.editor.folder", defaultMessage: "Folder" })),
                  (H[66] = X))
                : (X = H[66]),
              H[67] !== eu
                ? ((Y = (0, t.jsx)("span", { id: eu, className: "text-xs text-secondary", children: X })),
                  (H[67] = eu),
                  (H[68] = Y))
                : (Y = H[68]),
              H[69] !== ev
                ? ((V = (e) => {
                    null != ev && e.preventDefault()
                  }),
                  (H[69] = ev),
                  (H[70] = V))
                : (V = H[70]),
              H[71] === Symbol.for("react.memo_cache_sentinel")
                ? ((G = (0, t.jsx)(c.Aq_, {})), (H[71] = G))
                : (G = H[71]),
              H[72] === Symbol.for("react.memo_cache_sentinel")
                ? (($ = (e) => eh(e || null)), (H[72] = $))
                : ($ = H[72]))
            let e$ = !er
            ;(H[73] === Symbol.for("react.memo_cache_sentinel")
              ? ((Q = (0, t.jsx)(s.A, { id: "browser.bookmarks.all", defaultMessage: "All bookmarks" })), (H[73] = Q))
              : (Q = H[73]),
              H[74] !== e$
                ? ((en = (0, t.jsx)(u.ms.RadioItem, { value: "", disabled: e$, children: Q })),
                  (H[74] = e$),
                  (H[75] = en))
                : (en = H[75]),
              H[76] === Symbol.for("react.memo_cache_sentinel")
                ? ((eo = (0, t.jsx)(u.ms.Separator, {})), (H[76] = eo))
                : (eo = H[76]))
            let eq = eG || !er
            ;(H[77] === Symbol.for("react.memo_cache_sentinel")
              ? ((es = () => ex("new")),
                (ey = (0, t.jsx)(s.A, { id: "browser.bookmarks.newFolder", defaultMessage: "New folder" })),
                (H[77] = es),
                (H[78] = ey))
              : ((es = H[77]), (ey = H[78])),
              H[79] !== eq
                ? ((eT = (0, t.jsx)(u.ms.Item, { disabled: eq, onSelect: es, children: ey })),
                  (H[79] = eq),
                  (H[80] = eT))
                : (eT = H[80]))
            let eZ = (0, t.jsxs)(g.OZ, {
              matchTriggerWidth: !0,
              onCloseAutoFocus: V,
              triggerButton: (0, t.jsxs)(d.$, {
                type: "button",
                color: "outlineSurface",
                size: "formField",
                disabled: _,
                "aria-labelledby": eu,
                children: [
                  (0, t.jsx)("span", {
                    className: "min-w-0 flex-1 truncate text-start",
                    children:
                      (null == eP ? void 0 : w(eP, eK)) ??
                      (null != eD
                        ? (0, t.jsx)(s.A, {
                            id: "browser.bookmarks.folderUnavailable",
                            defaultMessage: "Folder unavailable",
                          })
                        : (0, t.jsx)(s.A, { id: "browser.bookmarks.all", defaultMessage: "All bookmarks" })),
                  }),
                  G,
                ],
              }),
              children: [
                (0, t.jsxs)(u.ms.RadioGroup, {
                  value: eD ?? "",
                  onValueChange: $,
                  children: [
                    en,
                    J.map((e) =>
                      (0, t.jsx)(
                        u.ms.RadioItem,
                        { value: e.id, disabled: !e.childrenEditable, children: w(e, eK) },
                        e.id,
                      ),
                    ),
                  ],
                }),
                eo,
                eT,
                eP?.editable
                  ? (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)(u.ms.Item, {
                          disabled: eG,
                          onSelect: () => ex(eP),
                          children: (0, t.jsx)(s.A, {
                            id: "browser.bookmarks.renameFolder",
                            defaultMessage: "Rename folder",
                          }),
                        }),
                        (0, t.jsx)(u.ms.Item, {
                          tone: "destructive",
                          tooltipText: (0, t.jsx)(s.A, {
                            id: "browser.bookmarks.removeFolderHelp",
                            defaultMessage: "Removing a folder moves its bookmarks and subfolders to its parent folder",
                          }),
                          disabled: eG || !eX,
                          onSelect: () => {
                            l({ type: "remove-folder", id: eP.id }).then((e) => {
                              e.ok && void 0 !== eg && eh(eP.folderId ?? null)
                            })
                          },
                          children: (0, t.jsx)(s.A, {
                            id: "browser.bookmarks.removeFolder",
                            defaultMessage: "Remove folder",
                          }),
                        }),
                      ],
                    })
                  : null,
              ],
            })
            ;(H[81] !== Y || H[82] !== eZ
              ? ((R = (0, t.jsxs)("div", { className: "flex flex-col gap-1", children: [Y, eZ] })),
                (H[81] = Y),
                (H[82] = eZ),
                (H[83] = R))
              : (R = H[83]),
              (C =
                null != ev
                  ? (0, t.jsx)(
                      y,
                      {
                        folder: "new" === ev ? null : ev,
                        available: eW,
                        defaultFolderChildrenEditable: er,
                        onAction: el,
                        onCancel: () => ex(null),
                        onSaved: (e) => {
                          ;("new" === ev && eh(e.id), ex(null))
                        },
                      },
                      "new" === ev ? "new" : ev.id,
                    )
                  : null),
              (B =
                k || "not-editable" === eU
                  ? null
                  : (0, t.jsx)("p", {
                      className: "text-xs text-secondary",
                      children: (0, t.jsx)(s.A, {
                        id: "browser.bookmarks.readOnly",
                        defaultMessage: "This bookmark cannot be edited",
                      }),
                    })),
              (S = eO
                ? null
                : ((eC = ew),
                  (eB = eU),
                  (eS = ee),
                  (eM = eE),
                  (e = eS || "storage-unavailable" === eC ? eC : null),
                  (r = E(eC) ? eC : (eB ?? e)),
                  (a = []),
                  null != r && "invalid-url" !== r && a.push(r),
                  eS || a.push(eM ? "library-reload-failed" : "library-unavailable"),
                  a).map(h)),
              (H[2] = ee),
              (H[3] = q),
              (H[4] = er),
              (H[5] = eg),
              (H[6] = ek),
              (H[7] = ew),
              (H[8] = ev),
              (H[9] = eu),
              (H[10] = J),
              (H[11] = ed),
              (H[12] = el),
              (H[13] = et),
              (H[14] = ea),
              (H[15] = eO),
              (H[16] = ei),
              (H[17] = eE),
              (H[18] = eR),
              (H[19] = ec),
              (H[20] = em),
              (H[21] = Z),
              (H[22] = l),
              (H[23] = b),
              (H[24] = k),
              (H[25] = _),
              (H[26] = I),
              (H[27] = A),
              (H[28] = R),
              (H[29] = C),
              (H[30] = B),
              (H[31] = S),
              (H[32] = M),
              (H[33] = T),
              (H[34] = N),
              (H[35] = F),
              (H[36] = D),
              (H[37] = K))
          } else
            ((l = H[22]),
              (b = H[23]),
              (k = H[24]),
              (_ = H[25]),
              (I = H[26]),
              (A = H[27]),
              (R = H[28]),
              (C = H[29]),
              (B = H[30]),
              (S = H[31]),
              (M = H[32]),
              (T = H[33]),
              (N = H[34]),
              (F = H[35]),
              (D = H[36]),
              (K = H[37]))
          return (
            H[84] !== ee || H[85] !== b || H[86] !== ey || H[87] !== I
              ? ((P =
                  ee || "action" === ey
                    ? null
                    : (0, t.jsx)("div", {
                        className: "flex",
                        children: (0, t.jsx)(p.DW, {
                          type: "button",
                          disabled: b,
                          onClick: () => void I(),
                          children: (0, t.jsx)(s.A, {
                            id: "browser.bookmarks.editor.reload",
                            defaultMessage: "Reload bookmarks",
                          }),
                        }),
                      })),
                (H[84] = ee),
                (H[85] = b),
                (H[86] = ey),
                (H[87] = I),
                (H[88] = P))
              : (P = H[88]),
            H[89] !== l || H[90] !== k || H[91] !== _ || H[92] !== et || H[93] !== ec
              ? ((U =
                  null != ec && k
                    ? (0, t.jsx)(d.$, {
                        type: "button",
                        color: "ghostDanger",
                        size: "dialog",
                        disabled: _,
                        onClick: () => {
                          l({ type: "remove", id: ec.id, expectedUrl: ec.url }).then((e) => {
                            e.ok && et()
                          })
                        },
                        children: (0, t.jsx)(s.A, { id: "browser.bookmarks.remove", defaultMessage: "Remove" }),
                      })
                    : (0, t.jsx)("span", {})),
                (H[89] = l),
                (H[90] = k),
                (H[91] = _),
                (H[92] = et),
                (H[93] = ec),
                (H[94] = U))
              : (U = H[94]),
            H[95] !== b || H[96] !== k || H[97] !== es || H[98] !== et
              ? ((W = k
                  ? (0, t.jsx)(p.DW, {
                      type: "button",
                      disabled: b,
                      onClick: et,
                      "aria-label": es.formatMessage({
                        id: "browser.bookmarks.cancelChanges",
                        defaultMessage: "Cancel bookmark changes",
                      }),
                      children: (0, t.jsx)(s.A, { id: "browser.bookmarks.cancel", defaultMessage: "Cancel" }),
                    })
                  : null),
                (H[95] = b),
                (H[96] = k),
                (H[97] = es),
                (H[98] = et),
                (H[99] = W))
              : (W = H[99]),
            H[100] !== k || H[101] !== es
              ? ((L = k
                  ? es.formatMessage({ id: "browser.bookmarks.saveChanges", defaultMessage: "Save bookmark changes" })
                  : es.formatMessage({ id: "browser.bookmarks.closeEditor", defaultMessage: "Close bookmark editor" })),
                (H[100] = k),
                (H[101] = es),
                (H[102] = L))
              : (L = H[102]),
            H[103] !== k
              ? ((z = k
                  ? (0, t.jsx)(s.A, { id: "browser.bookmarks.save", defaultMessage: "Save" })
                  : (0, t.jsx)(s.A, { id: "browser.bookmarks.close", defaultMessage: "Close" })),
                (H[103] = k),
                (H[104] = z))
              : (z = H[104]),
            H[105] !== A || H[106] !== L || H[107] !== z
              ? ((X = (0, t.jsx)(p.DW, {
                  type: "submit",
                  variant: "primary",
                  disabled: A,
                  "aria-label": L,
                  children: z,
                })),
                (H[105] = A),
                (H[106] = L),
                (H[107] = z),
                (H[108] = X))
              : (X = H[108]),
            H[109] !== W || H[110] !== X
              ? ((Y = (0, t.jsxs)("div", { className: "flex items-center gap-2", children: [W, X] })),
                (H[109] = W),
                (H[110] = X),
                (H[111] = Y))
              : (Y = H[111]),
            H[112] !== U || H[113] !== Y
              ? ((V = (0, t.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [U, Y] })),
                (H[112] = U),
                (H[113] = Y),
                (H[114] = V))
              : (V = H[114]),
            H[115] !== R ||
            H[116] !== C ||
            H[117] !== B ||
            H[118] !== S ||
            H[119] !== P ||
            H[120] !== V ||
            H[121] !== M ||
            H[122] !== T ||
            H[123] !== N ||
            H[124] !== F ||
            H[125] !== D ||
            H[126] !== K
              ? ((G = (0, t.jsxs)("form", { className: M, onSubmit: T, children: [N, F, D, K, R, C, B, S, P, V] })),
                (H[115] = R),
                (H[116] = C),
                (H[117] = B),
                (H[118] = S),
                (H[119] = P),
                (H[120] = V),
                (H[121] = M),
                (H[122] = T),
                (H[123] = N),
                (H[124] = F),
                (H[125] = D),
                (H[126] = K),
                (H[127] = G))
              : (G = H[127]),
            G
          )
        },
      },
    )
  },
  To9p(e, r, l) {
    l.d(r, { BrowserBookmarkManager: () => W })
    var t = l("alUj"),
      a = l("niyd"),
      n = l("fo2r"),
      o = l("pWYp"),
      i = l("AApV"),
      s = l("VsZQ"),
      d = l("Uokk"),
      u = l("H5Qk"),
      c = l("To5n"),
      f = l("TTaH"),
      m = l("ygO2"),
      b = l("FkTw"),
      k = l("Ot7V"),
      p = l("bVeK"),
      g = l("f38C"),
      h = l("okCa"),
      v = l("nzx4"),
      x = l("UtcH"),
      y = l("tSEg"),
      _ = l("GPpd"),
      O = l("jxU8"),
      E = l("Oo0n"),
      j = l("odCE"),
      w = l("AWNZ"),
      I = l("ZEx5"),
      A = l("Nb8b"),
      R = l("c5po"),
      C = l("gPgj"),
      B = l("nG68"),
      S = l("pKMN"),
      M = l("NJr7"),
      T = l("GaA7"),
      N = l("OWtl")
    let F = (0, n.vU)(N.u, (e) => ({
      queryKey: ["bookmark-manager-favicon", e],
      queryFn: async () =>
        (await T.appServices?.browsingHistory?.getFavicon(e, { size: 16, allowNetwork: !1 })) ?? null,
      staleTime: ({ state: e }) => (null == e.data ? 0 : 1 / 0),
      refetchOnWindowFocus: !1,
      retry: !1,
    }))
    function D(e) {
      let r,
        l,
        o = (0, a.c)(4),
        { url: i } = e,
        { data: s } = (0, n._U)(F, i)
      return (
        o[0] !== s ? ((r = s?.startsWith("data:image/") ? s : null), (o[0] = s), (o[1] = r)) : (r = o[1]),
        o[2] !== r
          ? ((l = (0, t.jsx)(M.d, { faviconUrl: r, isLoading: !1, isWaitingForResponse: !1 })), (o[2] = r), (o[3] = l))
          : (l = o[3]),
        l
      )
    }
    var K = l("G7DK"),
      P = l("RFUB")
    function U(e, r) {
      let l = [],
        t = null == r ? void 0 : e.get(r)
      for (; null != t;) (l.push(t), (t = null == t.parentId ? void 0 : e.get(t.parentId)))
      return l.reverse()
    }
    function W() {
      let e,
        r,
        l,
        i = (0, a.c)(10),
        s = (0, n.gh)(y.GD),
        d = (0, n.Ul)(P.p8),
        u = (0, c.Zp)()
      if ("disabled" === d.status) {
        let e
        return (
          i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(c.C5, { to: "/settings/browser-use", replace: !0 })), (i[0] = e))
            : (e = i[0]),
          e
        )
      }
      i[1] !== u || i[2] !== s
        ? ((e = (e, r, l) => {
            let t,
              a = void 0 !== l && l
            if (null == (0, o.eD)(e) || "ready" !== s.get(P.p8).status) return
            let n = (0, _.Ez)(s.get(_.IB))
            ;(null != n &&
            (0, f.p)({
              conversationId: n.conversationId,
              url: e,
              source: "manual",
              initiator: "open_in_browser_bridge",
              newTab: a || r?.metaKey === !0 || r?.ctrlKey === !0 || r?.button === 1,
            })
              ? ((t = !0), u(n.path))
              : (t =
                  null != r
                    ? (0, k.PQ)({
                        event: r,
                        href: e,
                        initiator: "open_in_browser_bridge",
                        openTarget: "in-app-browser",
                      })
                    : (0, k.E0)({
                        disposition: a ? "new-tab" : "current-tab",
                        href: e,
                        initiator: "open_in_browser_bridge",
                        openTarget: "in-app-browser",
                      })),
              t && (0, R.L)(s, "manager"))
          }),
          (i[1] = u),
          (i[2] = s),
          (i[3] = e))
        : (e = i[3])
      let m = e
      return (
        i[4] !== s ? ((r = (e) => (0, A.r)(s, e)), (i[4] = s), (i[5] = r)) : (r = i[5]),
        i[6] !== m || i[7] !== d || i[8] !== r
          ? ((l = (0, t.jsx)(L, { state: d, onAction: r, onOpen: m })), (i[6] = m), (i[7] = d), (i[8] = r), (i[9] = l))
          : (l = i[9]),
        l
      )
    }
    function L(e) {
      let r,
        l,
        n,
        u,
        f,
        k,
        g,
        v,
        y,
        _,
        w,
        A,
        R,
        S,
        M,
        T,
        N,
        F,
        D,
        K,
        P,
        W,
        L = (0, a.c)(59),
        { state: V, onAction: G, onOpen: q } = e,
        Z = (0, s.A)(),
        [Q, J] = (0, i.useState)(!1),
        [ee, er] = (0, i.useState)(!1),
        [el, et] = (0, i.useState)(!1),
        [ea, en] = (0, i.useState)(null),
        eo = "ready" === V.status && !ea?.pending && !ee,
        ei = (0, i.useRef)(0),
        es = (0, i.useId)(),
        [ed, eu] = (0, c.ok)(),
        ec = V.library,
        ef = ec?.tree
      ;(L[0] !== ef ? ((r = ef ?? []), (L[0] = ef), (L[1] = r)) : (r = L[1]),
        L[2] !== r ? ((l = (0, o.xF)(r)), (L[2] = r), (L[3] = l)) : (l = L[3]))
      let em = l
      ;(L[4] !== ec ? ((n = ec && [...ec.bookmarks, ...ec.folders].map(X)), (L[4] = ec), (L[5] = n)) : (n = L[5]),
        L[6] !== n ? ((u = new Map(n)), (L[6] = n), (L[7] = u)) : (u = L[7]))
      let eb = u,
        ek = ed.get("q") ?? "",
        ep = ed.has("folder") ? ed.get("folder") || null : (ec?.defaultFolderId ?? null),
        eg = (0, i.useRef)(null),
        eh = (0, i.useId)()
      L[8] === Symbol.for("react.memo_cache_sentinel") ? ((f = () => eg.current?.focus()), (L[8] = f)) : (f = L[8])
      let ev = f
      L[9] !== ed || L[10] !== eu
        ? ((k = (e) => {
            let r = new URLSearchParams(ed)
            ;("" === e ? r.delete("q") : r.set("q", e), eu(r, { replace: !0 }))
          }),
          (L[9] = ed),
          (L[10] = eu),
          (L[11] = k))
        : (k = L[11])
      let ex = k,
        ey = U(em, ep).filter(z),
        e_ = ey.at(-1),
        eO =
          null == ec
            ? []
            : (function (e, r, l, t) {
                let a = t.trim().toLocaleLowerCase()
                if ("" === a)
                  return null == l
                    ? e.tree.flatMap((e) => ("root" === e.folderType ? (e.children ?? []) : [e]))
                    : (r.get(l)?.children ?? [])
                let n = []
                return (
                  e.bookmarks.forEach((e) => {
                    if (e.title.toLocaleLowerCase().includes(a) || e.url.toLocaleLowerCase().includes(a)) {
                      let l = r.get(e.id)
                      null != l && n.push(l)
                    }
                  }),
                  n
                )
              })(ec, em, ep, ek),
        eE = "" !== ek.trim()
      L[12] !== Z
        ? ((g = Z.formatMessage({ id: "browser.bookmarks.manager.title", defaultMessage: "Bookmarks" })),
          (L[12] = Z),
          (L[13] = g))
        : (g = L[13])
      let ej = g
      L[14] !== Z
        ? ((v = Z.formatMessage({ id: "browser.bookmarks.manager.search", defaultMessage: "Search bookmarks" })),
          (L[14] = Z),
          (L[15] = v))
        : (v = L[15])
      let ew = v
      L[16] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = (0, t.jsx)(d.A, { id: "browser.bookmarks.manager.allBookmarks", defaultMessage: "All bookmarks" })),
          (L[16] = y))
        : (y = L[16])
      let eI = y
      L[17] !== eu
        ? ((_ = (e) => {
            ;(eu({ folder: e ?? "" }), eg.current?.focus())
          }),
          (L[17] = eu),
          (L[18] = _))
        : (_ = L[18])
      let eA = _
      L[19] !== ea?.pending || L[20] !== ea?.trigger || L[21] !== V.status
        ? ((w = (e, r) => {
            if (!ea?.pending && "ready" === V.status) {
              if (ea?.trigger === r) return void en(null)
              en({
                sessionId: (ei.current = ei.current + 1),
                entry: e,
                trigger: r,
                rect: r.getBoundingClientRect(),
                pending: !1,
              })
            }
          }),
          (L[19] = ea?.pending),
          (L[20] = ea?.trigger),
          (L[21] = V.status),
          (L[22] = w))
        : (w = L[22])
      let eR = w
      L[23] === Symbol.for("react.memo_cache_sentinel")
        ? ((A = (e) => {
            en((r) => (r?.sessionId === e ? null : r))
          }),
          (L[23] = A))
        : (A = L[23])
      let eC = A
      L[24] !== G || L[25] !== ea
        ? ((R = (e) => {
            if (null == ea) return { ok: !1, reason: "storage-unavailable" }
            let r = ea.sessionId
            return (
              en((e) => (e?.sessionId === r ? { ...e, pending: !0 } : e)),
              Promise.resolve()
                .then(() => G(e))
                .finally(() => en((e) => (e?.sessionId === r ? { ...e, pending: !1 } : e)))
            )
          }),
          (L[24] = G),
          (L[25] = ea),
          (L[26] = R))
        : (R = L[26])
      let eB = R
      L[27] !== G || L[28] !== ee || L[29] !== ea
        ? ((S = async () => {
            if (!ee && null == ea) {
              ;(er(!0), et(!1))
              try {
                let e = await G({ type: "refresh" })
                et(!e.ok)
              } catch {
                et(!0)
              }
              er(!1)
            }
          }),
          (L[27] = G),
          (L[28] = ee),
          (L[29] = ea),
          (L[30] = S))
        : (S = L[30])
      let eS = S
      return (
        L[31] !== ef ? ((M = ef ?? []), (L[31] = ef), (L[32] = M)) : (M = L[32]),
        L[33] !== G ? ((T = (e) => (J(!1), G(e))), (L[33] = G), (L[34] = T)) : (T = L[34]),
        L[35] === Symbol.for("react.memo_cache_sentinel") ? ((N = () => J(!0)), (L[35] = N)) : (N = L[35]),
        L[36] !== ej ? ((F = (0, t.jsx)(E.I, { current: ej })), (L[36] = ej), (L[37] = F)) : (F = L[37]),
        L[38] !== Q
          ? ((D = Q
              ? (0, t.jsx)("p", {
                  role: "alert",
                  className: "text-xs text-danger",
                  children: (0, t.jsx)(d.A, { ...C.D.moveError }),
                })
              : null),
            (L[38] = Q),
            (L[39] = D))
          : (D = L[39]),
        L[40] !== V.status
          ? ((K =
              "loading" === V.status
                ? (0, t.jsx)(j.j, {
                    children: (0, t.jsx)(d.A, {
                      id: "browser.bookmarks.manager.loading",
                      defaultMessage: "Loading bookmarks",
                    }),
                  })
                : null),
            (L[40] = V.status),
            (L[41] = K))
          : (K = L[41]),
        L[42] !== el || L[43] !== eS || L[44] !== ee || L[45] !== ea || L[46] !== V.status
          ? ((P =
              "unavailable" === V.status
                ? (0, t.jsxs)(I.t, {
                    children: [
                      (0, t.jsx)(b.i, {
                        icon: (0, t.jsx)(p.YXT, {}),
                        title: (0, t.jsx)(d.A, {
                          id: "browser.bookmarks.manager.unavailable",
                          defaultMessage: "Bookmarks unavailable",
                        }),
                        actions:
                          null == ea
                            ? (0, t.jsx)(m.$, {
                                type: "button",
                                color: "secondary",
                                size: "toolbar",
                                disabled: ee,
                                onClick: () => void eS(),
                                children: (0, t.jsx)(d.A, {
                                  id: "browser.bookmarks.manager.reload",
                                  defaultMessage: "Reload bookmarks",
                                }),
                              })
                            : void 0,
                      }),
                      el
                        ? (0, t.jsx)("p", {
                            role: "alert",
                            className: "text-center text-xs text-danger",
                            children: (0, t.jsx)(d.A, {
                              id: "browser.bookmarks.manager.retryFailed",
                              defaultMessage: "Bookmarks could not be loaded. Try again.",
                            }),
                          })
                        : null,
                    ],
                  })
                : null),
            (L[42] = el),
            (L[43] = eS),
            (L[44] = ee),
            (L[45] = ea),
            (L[46] = V.status),
            (L[47] = P))
          : (P = L[47]),
        L[48] !== eC ||
        L[49] !== eb ||
        L[50] !== ec ||
        L[51] !== eB ||
        L[52] !== em ||
        L[53] !== q ||
        L[54] !== es ||
        L[55] !== ev ||
        L[56] !== ea ||
        L[57] !== V.status
          ? ((W =
              null != ea
                ? (0, t.jsx)(
                    H,
                    {
                      id: es,
                      session: ea,
                      current: eb.get(ea.entry.id),
                      library: ec,
                      nodes: em,
                      available: "ready" === V.status,
                      onAction: eB,
                      onOpen: q,
                      onClose: () => eC(ea.sessionId),
                      restoreFocus: ev,
                    },
                    ea.sessionId,
                  )
                : null),
            (L[48] = eC),
            (L[49] = eb),
            (L[50] = ec),
            (L[51] = eB),
            (L[52] = em),
            (L[53] = q),
            (L[54] = es),
            (L[55] = ev),
            (L[56] = ea),
            (L[57] = V.status),
            (L[58] = W))
          : (W = L[58]),
        (0, t.jsxs)(B.KD, {
          tree: M,
          available: eo,
          onAction: T,
          onMoveError: N,
          children: [
            (0, t.jsxs)(O.P, {
              inert: ea?.pending || void 0,
              title: ej,
              scrollResetKey: `${ep ?? "root"}:${eE}`,
              backSlot: F,
              action:
                ec?.defaultFolderChildrenEditable && (null == ep || ep === ec.defaultFolderId)
                  ? (0, t.jsx)($, {
                      library: ec,
                      available: eo,
                      onAction: G,
                      onSaved: (e) => eA(e.id),
                      restoreFocus: ev,
                    })
                  : void 0,
              stickyControls: (0, t.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [
                  (0, t.jsx)(h.s, {
                    id: eh,
                    inputRef: eg,
                    label: ew,
                    placeholder: ew,
                    searchQuery: ek,
                    onSearchQueryChange: ex,
                  }),
                  null != ec
                    ? (0, t.jsx)(x.V, {
                        ancestors:
                          0 === ey.length
                            ? []
                            : [
                                {
                                  id: "bookmarks",
                                  label: (0, t.jsx)(B.L, {
                                    as: "span",
                                    parentId: ec.tree[0]?.id ?? "",
                                    onOpen: () => eA(null),
                                    children: eI,
                                  }),
                                  onClick: () => eA(null),
                                },
                                ...ey
                                  .slice(0, -1)
                                  .map((e) => ({
                                    id: e.id,
                                    label: (0, t.jsx)(B.L, {
                                      as: "span",
                                      parentId: e.id,
                                      onOpen: () => eA(e.id),
                                      children: e.title,
                                    }),
                                    onClick: () => eA(e.id),
                                  })),
                              ],
                        current: null == e_ ? eI : (0, t.jsx)(B.L, { as: "span", parentId: e_.id, children: e_.title }),
                        textSm: !0,
                      })
                    : null,
                  D,
                ],
              }),
              children: [
                K,
                P,
                null != ec
                  ? (0, t.jsx)(I.t, {
                      children:
                        null == ep || null != e_ || eE
                          ? (0, t.jsxs)(t.Fragment, {
                              children: [
                                null != e_ &&
                                  !e_.childrenEditable &&
                                  (0, t.jsx)("p", {
                                    className: "px-4 py-3 text-sm text-secondary",
                                    children: (0, t.jsx)(d.A, {
                                      id: "browser.bookmarks.manager.managed",
                                      defaultMessage: "This folder is read-only",
                                    }),
                                  }),
                                0 === eO.length
                                  ? (0, t.jsx)(b.i, {
                                      icon: (0, t.jsx)(p.YXT, {}),
                                      title: eE
                                        ? (0, t.jsx)(d.A, {
                                            id: "browser.bookmarks.manager.noResults",
                                            defaultMessage: "No matching bookmarks",
                                          })
                                        : (0, t.jsx)(d.A, {
                                            id: "browser.bookmarks.manager.empty",
                                            defaultMessage: "No bookmarks in this folder",
                                          }),
                                      description: eE
                                        ? (0, t.jsx)(d.A, {
                                            id: "browser.bookmarks.manager.trySearch",
                                            defaultMessage: "Try a different name or address",
                                          })
                                        : (0, t.jsx)(d.A, {
                                            id: "browser.bookmarks.manager.saveHelp",
                                            defaultMessage: "Use the star in the address bar to save a page",
                                          }),
                                    })
                                  : null,
                                (0, t.jsx)("ul", {
                                  "aria-label": ej,
                                  children: eO.map((e) =>
                                    (0, t.jsx)(
                                      "li",
                                      {
                                        children: (0, t.jsx)(Y, {
                                          node: e,
                                          nodes: em,
                                          entry: eb.get(e.id),
                                          searching: eE,
                                          onBrowse: eA,
                                          onOpen: q,
                                          onManage: eR,
                                          editing: ea?.entry.id === e.id,
                                          popoverId: es,
                                          available: eo,
                                        }),
                                      },
                                      e.id,
                                    ),
                                  ),
                                }),
                              ],
                            })
                          : (0, t.jsx)(b.i, {
                              icon: (0, t.jsx)(p.YXT, {}),
                              title: (0, t.jsx)(d.A, {
                                id: "browser.bookmarks.manager.folderMissing",
                                defaultMessage: "This folder no longer exists",
                              }),
                              description: (0, t.jsx)(m.$, {
                                color: "secondary",
                                size: "toolbar",
                                onClick: () => eA(null),
                                children: (0, t.jsx)(d.A, {
                                  id: "browser.bookmarks.manager.back",
                                  defaultMessage: "Back to bookmarks",
                                }),
                              }),
                            }),
                    })
                  : null,
              ],
            }),
            W,
          ],
        })
      )
    }
    function z(e) {
      return "root" !== e.folderType
    }
    function X(e) {
      return [e.id, e]
    }
    function Y(e) {
      let r,
        l,
        n,
        i,
        u,
        c,
        f,
        m,
        b,
        k,
        h,
        v,
        x,
        y = (0, a.c)(54),
        {
          node: _,
          nodes: O,
          entry: E,
          searching: j,
          onBrowse: I,
          onOpen: A,
          onManage: R,
          editing: C,
          popoverId: S,
          available: M,
        } = e,
        T = (0, s.A)()
      y[0] !== _.url ? ((r = null == _.url ? null : (0, o.eD)(_.url)), (y[0] = _.url), (y[1] = r)) : (r = y[1])
      let N = r
      y[2] !== _.parentId || y[3] !== O || y[4] !== j
        ? ((l = j ? U(O, _.parentId).filter(G).map(V).join(" / ") : ""),
          (y[2] = _.parentId),
          (y[3] = O),
          (y[4] = j),
          (y[5] = l))
        : (l = y[5])
      let F = l
      y[6] !== M || y[7] !== A || y[8] !== N
        ? ((n = (e) => {
            ;(e.preventDefault(), M && null != N && A(N, e))
          }),
          (y[6] = M),
          (y[7] = A),
          (y[8] = N),
          (y[9] = n))
        : (n = y[9])
      let P = n,
        W = _.title || _.url
      y[10] !== _.url
        ? ((i = null == _.url ? (0, t.jsx)(p.efV, {}) : (0, t.jsx)(D, { url: _.url })), (y[10] = _.url), (y[11] = i))
        : (i = y[11])
      let L = i
      ;(y[12] !== P ||
      y[13] !== M ||
      y[14] !== _.id ||
      y[15] !== _.title ||
      y[16] !== _.url ||
      y[17] !== I ||
      y[18] !== W ||
      y[19] !== N
        ? ((u =
            null == _.url
              ? (0, t.jsx)("button", {
                  type: "button",
                  className: "w-full cursor-interaction truncate text-start",
                  disabled: !M,
                  onClick: () => I(_.id),
                  children: _.title,
                })
              : (0, t.jsx)(B.Uo, {
                  content: W,
                  children: (0, t.jsx)("a", {
                    href: M ? (N ?? void 0) : void 0,
                    draggable: !1,
                    "aria-disabled": !M || null == N,
                    onClick: P,
                    onAuxClick: (e) => {
                      1 === e.button && P(e)
                    },
                    className: "block truncate",
                    children: W,
                  }),
                })),
          (y[12] = P),
          (y[13] = M),
          (y[14] = _.id),
          (y[15] = _.title),
          (y[16] = _.url),
          (y[17] = I),
          (y[18] = W),
          (y[19] = N),
          (y[20] = u))
        : (u = y[20]),
        y[21] !== _.url
          ? ((c = (0, t.jsx)("span", { className: "block truncate", children: _.url })), (y[21] = _.url), (y[22] = c))
          : (c = y[22]),
        y[23] !== F || y[24] !== j
          ? ((f = j ? (0, t.jsx)("span", { className: "block truncate", children: F }) : null),
            (y[23] = F),
            (y[24] = j),
            (y[25] = f))
          : (f = y[25]),
        y[26] !== _.childrenEditable || y[27] !== _.editable
          ? ((m =
              _.editable || _.childrenEditable
                ? null
                : (0, t.jsx)(d.A, { id: "browser.bookmarks.manager.readOnly", defaultMessage: "Read-only" })),
            (y[26] = _.childrenEditable),
            (y[27] = _.editable),
            (y[28] = m))
          : (m = y[28]),
        y[29] !== c || y[30] !== f || y[31] !== m
          ? ((b = (0, t.jsxs)(t.Fragment, { children: [c, f, m] })), (y[29] = c), (y[30] = f), (y[31] = m), (y[32] = b))
          : (b = y[32]),
        y[33] !== M || y[34] !== C || y[35] !== E || y[36] !== T || y[37] !== R || y[38] !== S || y[39] !== W
          ? ((k =
              null != E && ("bookmark" === E.kind || E.editable)
                ? (0, t.jsx)(g.p, {
                    "data-bookmark-drag-block": !0,
                    "aria-haspopup": "dialog",
                    "aria-expanded": C,
                    "aria-disabled": !M,
                    "aria-controls": C ? S : void 0,
                    label: T.formatMessage(Z.actions, { title: W }),
                    onClick: (e) => R(E, e.currentTarget),
                  })
                : null),
            (y[33] = M),
            (y[34] = C),
            (y[35] = E),
            (y[36] = T),
            (y[37] = R),
            (y[38] = S),
            (y[39] = W),
            (y[40] = k))
          : (k = y[40]),
        y[41] !== L || y[42] !== k || y[43] !== u || y[44] !== b
          ? ((h = (0, t.jsx)(w.ic, { icon: L, label: u, description: b, control: k })),
            (y[41] = L),
            (y[42] = k),
            (y[43] = u),
            (y[44] = b),
            (y[45] = h))
          : (h = y[45]))
      let z = h,
        X = !j
      return (
        y[46] !== L || y[47] !== W
          ? ((v = (0, t.jsx)(K.B, { icon: L, children: W })), (y[46] = L), (y[47] = W), (y[48] = v))
          : (v = y[48]),
        y[49] !== _.id || y[50] !== z || y[51] !== X || y[52] !== v
          ? ((x = (0, t.jsx)(B.Wy, { id: _.id, variant: "manager", reorder: X, preview: v, children: z })),
            (y[49] = _.id),
            (y[50] = z),
            (y[51] = X),
            (y[52] = v),
            (y[53] = x))
          : (x = y[53]),
        x
      )
    }
    function V(e) {
      return e.title
    }
    function G(e) {
      return "root" !== e.folderType
    }
    function H(e) {
      let r,
        l,
        n,
        d,
        u,
        c,
        f,
        m,
        b,
        k,
        p,
        g,
        h,
        x = (0, a.c)(56),
        {
          id: y,
          session: _,
          current: O,
          library: E,
          nodes: j,
          available: w,
          onAction: I,
          onOpen: A,
          onClose: R,
          restoreFocus: C,
        } = e,
        B = (0, s.A)(),
        M = (0, i.useRef)(null),
        T = (0, i.useRef)(!0),
        N = "bookmark" === _.entry.kind ? _.entry : null,
        F = "folder" === _.entry.kind ? _.entry : null
      x[0] !== N ? ((r = null == N ? null : (0, o.eD)(N.url)), (x[0] = N), (x[1] = r)) : (r = x[1])
      let D = r
      ;(x[2] !== _.rect || x[3] !== _.trigger
        ? ((l = () => (_.trigger.isConnected ? _.trigger.getBoundingClientRect() : _.rect)),
          (x[2] = _.rect),
          (x[3] = _.trigger),
          (x[4] = l))
        : (l = x[4]),
        x[5] !== _.trigger || x[6] !== l
          ? ((n = { contextElement: _.trigger, getBoundingClientRect: l }), (x[5] = _.trigger), (x[6] = l), (x[7] = n))
          : (n = x[7]))
      let K = n
      return (
        x[8] !== R || x[9] !== _.pending
          ? ((d = (e) => {
              e || _.pending || R()
            }),
            (x[8] = R),
            (x[9] = _.pending),
            (x[10] = d))
          : (d = x[10]),
        x[11] !== K ? ((u = (0, t.jsx)(v.dT, { virtualRef: { current: K } })), (x[11] = K), (x[12] = u)) : (u = x[12]),
        x[13] !== N?.url || x[14] !== B || x[15] !== _.entry.title
          ? ((c = B.formatMessage(Z.actions, { title: _.entry.title || N?.url })),
            (x[13] = N?.url),
            (x[14] = B),
            (x[15] = _.entry.title),
            (x[16] = c))
          : (c = x[16]),
        x[17] !== _.pending || x[18] !== _.trigger
          ? ((f = (e) => {
              _.pending || (e.target instanceof Node && _.trigger.contains(e.target))
                ? e.preventDefault()
                : (T.current = !1)
            }),
            (x[17] = _.pending),
            (x[18] = _.trigger),
            (x[19] = f))
          : (f = x[19]),
        x[20] !== _.pending
          ? ((m = (e) => {
              if (_.pending) {
                ;(e.preventDefault(), e.stopPropagation())
                return
              }
              let r = M.current?.querySelector("[data-bookmark-folder-cancel]")
              null != r && (e.preventDefault(), e.stopPropagation(), r.click())
            }),
            (x[20] = _.pending),
            (x[21] = m))
          : (m = x[21]),
        x[22] !== C || x[23] !== _.trigger
          ? ((b = (e) => {
              ;(e.preventDefault(), T.current && (_.trigger.isConnected ? _.trigger.focus() : C()))
            }),
            (x[22] = C),
            (x[23] = _.trigger),
            (x[24] = b))
          : (b = x[24]),
        x[25] !== w ||
        x[26] !== N ||
        x[27] !== E?.bookmarks ||
        x[28] !== E?.defaultFolderChildrenEditable ||
        x[29] !== E?.folders ||
        x[30] !== I ||
        x[31] !== R ||
        x[32] !== A ||
        x[33] !== D
          ? ((k =
              null != N
                ? (0, t.jsx)(S.y, {
                    bookmark: N,
                    bookmarks: E?.bookmarks ?? [],
                    url: N.url,
                    title: N.title,
                    folders: E?.folders ?? [],
                    available: w,
                    defaultFolderChildrenEditable: E?.defaultFolderChildrenEditable ?? !1,
                    onAction: I,
                    onClose: R,
                    onOpenSaved:
                      null == D
                        ? void 0
                        : () => {
                            ;(R(), A(D, void 0, !0))
                          },
                  })
                : null),
            (x[25] = w),
            (x[26] = N),
            (x[27] = E?.bookmarks),
            (x[28] = E?.defaultFolderChildrenEditable),
            (x[29] = E?.folders),
            (x[30] = I),
            (x[31] = R),
            (x[32] = A),
            (x[33] = D),
            (x[34] = k))
          : (k = x[34]),
        x[35] !== w ||
        x[36] !== O ||
        x[37] !== F ||
        x[38] !== E?.defaultFolderChildrenEditable ||
        x[39] !== j ||
        x[40] !== I ||
        x[41] !== R ||
        x[42] !== _.pending
          ? ((p =
              null != F
                ? (0, t.jsx)(q, {
                    folder: O?.kind === "folder" ? O : F,
                    nodes: j,
                    defaultFolderChildrenEditable: E?.defaultFolderChildrenEditable ?? !1,
                    pending: _.pending,
                    available: w && O?.kind === "folder" && O.editable,
                    onAction: I,
                    onClose: R,
                  })
                : null),
            (x[35] = w),
            (x[36] = O),
            (x[37] = F),
            (x[38] = E?.defaultFolderChildrenEditable),
            (x[39] = j),
            (x[40] = I),
            (x[41] = R),
            (x[42] = _.pending),
            (x[43] = p))
          : (p = x[43]),
        x[44] !== y || x[45] !== k || x[46] !== p || x[47] !== c || x[48] !== f || x[49] !== m || x[50] !== b
          ? ((g = (0, t.jsxs)(v.hl, {
              id: y,
              ref: M,
              "aria-label": c,
              size: "large",
              align: "end",
              onInteractOutside: f,
              onEscapeKeyDown: m,
              onCloseAutoFocus: b,
              children: [k, p],
            })),
            (x[44] = y),
            (x[45] = k),
            (x[46] = p),
            (x[47] = c),
            (x[48] = f),
            (x[49] = m),
            (x[50] = b),
            (x[51] = g))
          : (g = x[51]),
        x[52] !== g || x[53] !== d || x[54] !== u
          ? ((h = (0, t.jsxs)(v.AM, { open: !0, onOpenChange: d, children: [u, g] })),
            (x[52] = g),
            (x[53] = d),
            (x[54] = u),
            (x[55] = h))
          : (h = x[55]),
        h
      )
    }
    function $(e) {
      let r,
        l,
        n,
        o,
        s,
        u,
        c,
        f,
        b,
        k,
        p,
        g = (0, a.c)(26),
        { library: h, available: x, onAction: y, onSaved: _, restoreFocus: O } = e,
        [E, j] = (0, i.useState)(!1),
        [w, I] = (0, i.useState)(!1),
        A = (0, i.useRef)(null)
      g[0] !== y
        ? ((r = (e) => (
            I(!0),
            Promise.resolve()
              .then(() => y(e))
              .finally(() => I(!1))
          )),
          (g[0] = y),
          (g[1] = r))
        : (r = g[1])
      let R = r
      g[2] !== w
        ? ((l = (e) => {
            w || j(e)
          }),
          (g[2] = w),
          (g[3] = l))
        : (l = g[3])
      let C = !x
      return (
        g[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, t.jsx)(d.A, { id: "browser.bookmarks.newFolder", defaultMessage: "New folder" })), (g[4] = n))
          : (n = g[4]),
        g[5] !== C
          ? ((o = (0, t.jsx)(v.Wv, {
              asChild: !0,
              children: (0, t.jsx)(m.$, { ref: A, color: "secondary", size: "toolbar", disabled: C, children: n }),
            })),
            (g[5] = C),
            (g[6] = o))
          : (o = g[6]),
        g[7] !== O
          ? ((s = (e) => {
              A.current?.isConnected || (e.preventDefault(), O())
            }),
            (g[7] = O),
            (g[8] = s))
          : (s = g[8]),
        g[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, t.jsx)(v.eO, {
              children: (0, t.jsx)(d.A, { id: "browser.bookmarks.newFolder", defaultMessage: "New folder" }),
            })),
            (g[9] = u))
          : (u = g[9]),
        g[10] !== _
          ? ((c = (e) => {
              ;(j(!1), _(e))
            }),
            (g[10] = _),
            (g[11] = c))
          : (c = g[11]),
        g[12] === Symbol.for("react.memo_cache_sentinel") ? ((f = () => j(!1)), (g[12] = f)) : (f = g[12]),
        g[13] !== x || g[14] !== R || g[15] !== h.defaultFolderChildrenEditable || g[16] !== c
          ? ((b = (0, t.jsx)(S.c, {
              folder: null,
              available: x,
              defaultFolderChildrenEditable: h.defaultFolderChildrenEditable,
              onAction: R,
              onSaved: c,
              onCancel: f,
            })),
            (g[13] = x),
            (g[14] = R),
            (g[15] = h.defaultFolderChildrenEditable),
            (g[16] = c),
            (g[17] = b))
          : (b = g[17]),
        g[18] !== b || g[19] !== s
          ? ((k = (0, t.jsxs)(v.hl, { size: "large", align: "end", onCloseAutoFocus: s, children: [u, b] })),
            (g[18] = b),
            (g[19] = s),
            (g[20] = k))
          : (k = g[20]),
        g[21] !== E || g[22] !== k || g[23] !== l || g[24] !== o
          ? ((p = (0, t.jsxs)(v.AM, { open: E, onOpenChange: l, children: [o, k] })),
            (g[21] = E),
            (g[22] = k),
            (g[23] = l),
            (g[24] = o),
            (g[25] = p))
          : (p = g[25]),
        p
      )
    }
    function q(e) {
      let r,
        l,
        n,
        o,
        s,
        u,
        c,
        f,
        b,
        k,
        p = (0, a.c)(34),
        {
          folder: g,
          nodes: h,
          defaultFolderChildrenEditable: x,
          pending: y,
          available: _,
          onAction: O,
          onClose: E,
        } = e,
        [j, w] = (0, i.useState)(!1)
      p[0] !== g.id || p[1] !== h ? ((r = U(h, g.id).at(-2)), (p[0] = g.id), (p[1] = h), (p[2] = r)) : (r = p[2])
      let I = r
      p[3] !== _ ||
      p[4] !== g.editable ||
      p[5] !== g.id ||
      p[6] !== O ||
      p[7] !== E ||
      p[8] !== I?.childrenEditable ||
      p[9] !== y
        ? ((l = async function () {
            if (!y && _ && g.editable && I?.childrenEditable) {
              w(!1)
              try {
                ;(await O({ type: "remove-folder", id: g.id })).ok ? E() : w(!0)
              } catch {
                w(!0)
              }
            }
          }),
          (p[3] = _),
          (p[4] = g.editable),
          (p[5] = g.id),
          (p[6] = O),
          (p[7] = E),
          (p[8] = I?.childrenEditable),
          (p[9] = y),
          (p[10] = l))
        : (l = p[10])
      let A = l
      p[11] !== g.title ? ((n = (0, t.jsx)(v.eO, { children: g.title })), (p[11] = g.title), (p[12] = n)) : (n = p[12])
      let R = _ && !y
      ;(p[13] !== x || p[14] !== g || p[15] !== O || p[16] !== E || p[17] !== y || p[18] !== R
        ? ((o = (0, t.jsx)(S.c, {
            folder: g,
            available: R,
            cancelDisabled: y,
            defaultFolderChildrenEditable: x,
            onAction: O,
            onSaved: E,
            onCancel: E,
          })),
          (p[13] = x),
          (p[14] = g),
          (p[15] = O),
          (p[16] = E),
          (p[17] = y),
          (p[18] = R),
          (p[19] = o))
        : (o = p[19]),
        p[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, t.jsx)(d.A, {
                id: "browser.bookmarks.removeFolderHelp",
                defaultMessage: "Removing a folder moves its bookmarks and subfolders to its parent folder",
              }),
            })),
            (p[20] = s))
          : (s = p[20]),
        p[21] !== j
          ? ((u = j
              ? (0, t.jsx)("p", {
                  role: "alert",
                  className: "text-xs text-danger",
                  children: (0, t.jsx)(d.A, {
                    id: "browser.bookmarks.manager.removeFailed",
                    defaultMessage: "The folder could not be removed \u2014 try again",
                  }),
                })
              : null),
            (p[21] = j),
            (p[22] = u))
          : (u = p[22]))
      let C = y || !_ || !I?.childrenEditable
      return (
        p[23] !== A ? ((c = () => void A()), (p[23] = A), (p[24] = c)) : (c = p[24]),
        p[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, t.jsx)(d.A, { id: "browser.bookmarks.removeFolder", defaultMessage: "Remove folder" })),
            (p[25] = f))
          : (f = p[25]),
        p[26] !== C || p[27] !== c
          ? ((b = (0, t.jsx)(m.$, { color: "ghostDanger", size: "dialog", disabled: C, onClick: c, children: f })),
            (p[26] = C),
            (p[27] = c),
            (p[28] = b))
          : (b = p[28]),
        p[29] !== b || p[30] !== n || p[31] !== o || p[32] !== u
          ? ((k = (0, t.jsxs)("div", { className: "flex flex-col gap-3 p-2", children: [n, o, s, u, b] })),
            (p[29] = b),
            (p[30] = n),
            (p[31] = o),
            (p[32] = u),
            (p[33] = k))
          : (k = p[33]),
        k
      )
    }
    let Z = (0, u.YK)({ actions: { id: "browser.bookmarks.manager.actions", defaultMessage: "Manage {title}" } })
  },
  G7DK(e, r, l) {
    var t = l("alUj"),
      a = l("niyd"),
      n = l("Y3Vu")
    l.d(
      r,
      {},
      {
        B: function (e) {
          let r,
            l,
            o,
            i = (0, a.c)(7),
            { icon: s, children: d } = e
          return (
            i[0] !== s
              ? ((r = (0, t.jsx)("span", {
                  className: "icon-xs relative flex shrink-0 items-center justify-center overflow-visible",
                  children: s,
                })),
                (i[0] = s),
                (i[1] = r))
              : (r = i[1]),
            i[2] !== d
              ? ((l = (0, t.jsx)("span", { className: "truncate", children: d })), (i[2] = d), (i[3] = l))
              : (l = i[3]),
            i[4] !== r || i[5] !== l
              ? ((o = (0, t.jsxs)(n.DW, { density: "compactToolbar", children: [r, l] })),
                (i[4] = r),
                (i[5] = l),
                (i[6] = o))
              : (o = i[6]),
            o
          )
        },
      },
    )
  },
  RFUB(e, r, l) {
    var t = l("aPIw"),
      a = l("WSqI"),
      n = l("ZG9f"),
      o = l("Hl6a"),
      i = l("pWYp"),
      s = l("GaA7"),
      d = l("OWtl"),
      u = l("v2mk"),
      c = l("c5po"),
      f = l("NoIA"),
      m = l("mAE2")
    let b = [],
      k = [],
      p = [],
      g = (0, o.vP)(d.u, 0),
      h = (0, o.vP)(d.u, 0),
      v = (0, o.vP)(d.u, null),
      x = (0, o.SZ)(d.u, { status: "disabled", library: null }, ({ get: e, set: r }) => {
        let l = { stack: [], error: void 0, hasError: !1 }
        try {
          let a
          if (!e(m.P)) return void r({ status: "disabled", library: null })
          e(h)
          let o = s.appServices?.browserBookmarks
          if (null == o) return void r({ status: "unavailable", library: null })
          r({ status: "loading", library: null })
          let i = !0,
            d = !1,
            u = (0, t._)(
              l,
              new n.AX((e) => {
                i && !d && r(null == e ? { status: "unavailable", library: null } : { status: "ready", library: e })
              }),
              !1,
            ),
            c = o.subscribe(u),
            f = () => {
              i &&
                !d &&
                ((d = !0), r({ status: "unavailable", library: null }), c[Symbol.dispose](), a?.[Symbol.dispose]())
            }
          return (
            c.onRpcBroken(f),
            c.then((e) => {
              i && !d ? ((a = e), null == e ? f() : e.onRpcBroken(f)) : e?.[Symbol.dispose]()
            }, f),
            () => {
              ;((i = !1), c[Symbol.dispose](), a?.[Symbol.dispose]())
            }
          )
        } catch (e) {
          ;((l.error = e), (l.hasError = !0))
        } finally {
          ;(0, a._)(l)
        }
      }),
      y = (0, o.un)(d.u, ({ get: e }) => {
        let r = e(x)
        if ("ready" === r.status && e(g) > 0) return { status: "refreshing", library: r.library }
        if ("loading" === r.status) {
          let r = e(v)
          if (null != r) return { status: "refreshing", library: r }
        }
        return r
      }),
      _ = (0, o.un)(d.u, ({ get: e }) => "ready" === e(y).status),
      O = (0, o.un)(d.u, ({ get: e }) => e(y).library?.bookmarks ?? b),
      E = (0, o.un)(d.u, ({ get: e }) => {
        let r = e(y).library
        return null == r ? k : (0, f.gm)(r)
      }),
      j = (0, o.un)(d.u, ({ get: e }) => e(y).library?.tree ?? p),
      w = (0, o.un)(d.u, ({ get: e }) => {
        let r = e(y).library
        return r?.defaultFolderId == null
          ? null
          : (function e(r, l) {
              for (let t of r) {
                if (t.id === l) return t
                let r = e(t.children ?? p, l)
                if (null != r) return r
              }
              return null
            })(r.tree, r.defaultFolderId)
      })
    function I(e, r, l) {
      if ("ready" !== e.status) return { ok: !1, reason: "partial-update" }
      let t = r.value,
        a = e.library.bookmarks.find((e) => e.id === t.id)
      return null == a
        ? { ok: !1, reason: "missing-bookmark" }
        : a.url !== t.url
          ? { ok: !1, reason: "url-conflict" }
          : (void 0 !== l.title && a.title !== t.title) || (void 0 !== l.folderId && a.folderId !== t.folderId)
            ? { ok: !1, reason: "partial-update" }
            : r
    }
    async function A(e) {
      ;((0, o.Y)(e, () => {
        ;(e.set(v, e.get(y).library), e.set(h, (e) => e + 1))
      }),
        await e.when((e) => "loading" !== e.get(x).status))
      let r = e.get(x)
      return (e.set(v, null), r)
    }
    async function R(e, r) {
      var l
      let t = await B(e, r)
      return (
        !t.ok &&
          ((l = t.reason), (0, u.E)(l, "url-conflict", "partial-update", "storage-unavailable", "missing-bookmark")) &&
          (await A(e)),
        t
      )
    }
    function C(e, r, l) {
      return ((0, c.I)(e, r, l), l.ok ? { ok: !0, value: l.value } : l)
    }
    async function B(e, r) {
      if (!e.get(m.P)) return { ok: !1, reason: "disabled" }
      let l = s.appServices?.browserBookmarks
      if (null == l) return { ok: !1, reason: "storage-unavailable" }
      try {
        let e = { stack: [], error: void 0, hasError: !1 }
        try {
          let a = (0, t._)(e, r(l), !1)
          return (0, t._)(e, await a, !1)
        } catch (r) {
          ;((e.error = r), (e.hasError = !0))
        } finally {
          ;(0, a._)(e)
        }
      } catch {
        return { ok: !1, reason: "storage-unavailable" }
      }
    }
    l.d(
      r,
      {},
      {
        Bc: async function (e, r, l) {
          let t = await B(e, (e) => e.renameFolder(r, l))
          return C(e, "rename-folder", t)
        },
        ED: async function (e, r, l) {
          let t = (0, i.TG)({ edit: void 0 !== l.title || void 0 !== l.url, folder: void 0 !== l.folderId }) ?? "edit",
            a = await (async function (e, r, l) {
              let t = () => R(e, (e) => e.updateBookmark(r, l))
              if (void 0 === l.url) return t()
              e.set(g, (e) => e + 1)
              try {
                let r = await t()
                if (!r.ok) return r
                let a = e.get(x)
                if (I(a, r, l).ok) return r
                return I(await A(e), r, l)
              } finally {
                e.set(g, (e) => e - 1)
              }
            })(e, r, l)
          return C(e, t, a)
        },
        Jp: async function (e) {
          return "ready" === (await A(e)).status ? { ok: !0, value: void 0 } : { ok: !1, reason: "storage-unavailable" }
        },
        KA: async function (e, r) {
          let l = await B(e, (e) => e.saveBookmark(r))
          return (l.ok && !e.get(O).some((e) => e.id === l.value.id) && (await A(e)), C(e, "save", l))
        },
        Pw: async function (e, r) {
          let l = await B(e, (e) => e.removeFolder(r))
          return C(e, "remove-folder", l)
        },
        Wu: E,
        XO: async function (e, r, l) {
          let t = await R(e, (e) => e.removeBookmark(r, l))
          return C(e, "remove", t)
        },
        eW: O,
        jn: _,
        p8: y,
        p9: async function (e, r) {
          let l = await B(e, (e) => e.createFolder(r))
          return C(e, "create-folder", l)
        },
        rR: j,
        st: w,
        wz: async function (e, r, l) {
          let t = await B(e, (e) => e.moveBookmark(r, l))
          return C(e, "move", t)
        },
      },
    )
  },
}
//# sourceMappingURL=714544.0346e04c7e.js.map
