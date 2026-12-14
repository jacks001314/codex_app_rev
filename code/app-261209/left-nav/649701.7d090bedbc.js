export const __rspack_esm_ids = [649701]
export const __webpack_modules__ = {
  TC6X(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      l = a("Uokk"),
      s = a("ygO2"),
      i = a("fUne"),
      o = a("mUDD"),
      c = a("FROa"),
      d = a("lmaZ")
    function u(e) {
      let t,
        a,
        c,
        u,
        p,
        m,
        f,
        g,
        h,
        y,
        _,
        x,
        b = (0, n.c)(27),
        { isPending: I, embedded: A, isFetching: v, onOpenChange: C, onRetry: j } = e,
        E = void 0 !== A && A,
        S = E ? "h2" : i.L3,
        T = E ? "p" : i.rr
      if (I) {
        let e
        return (b[0] !== E ? ((e = (0, r.jsx)(d.$, { embedded: E })), (b[0] = E), (b[1] = e)) : (e = b[1]), e)
      }
      return (
        b[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)(l.A, {
              id: "beacons.connectApp.loadError.title",
              defaultMessage: "Couldn\u2019t load connector",
            })),
            (b[2] = t))
          : (t = b[2]),
        b[3] !== S ? ((a = (0, r.jsx)(S, { children: t })), (b[3] = S), (b[4] = a)) : (a = b[4]),
        b[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, r.jsx)(l.A, {
              id: "beacons.connectApp.loadError.description",
              defaultMessage: "Try again, or cancel and return to the previous page",
            })),
            (b[5] = c))
          : (c = b[5]),
        b[6] !== T ? ((u = (0, r.jsx)(T, { children: c })), (b[6] = T), (b[7] = u)) : (u = b[7]),
        b[8] !== a || b[9] !== u
          ? ((p = (0, r.jsx)(o.c7, { title: a, subtitle: u })), (b[8] = a), (b[9] = u), (b[10] = p))
          : (p = b[10]),
        b[11] !== C ? ((m = () => C(!1)), (b[11] = C), (b[12] = m)) : (m = b[12]),
        b[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(l.A, { id: "beacons.connectApp.loadError.button.cancel", defaultMessage: "Cancel" })),
            (b[13] = f))
          : (f = b[13]),
        b[14] !== v || b[15] !== m
          ? ((g = (0, r.jsx)(s.$, { color: "secondary", disabled: v, onClick: m, type: "button", children: f })),
            (b[14] = v),
            (b[15] = m),
            (b[16] = g))
          : (g = b[16]),
        b[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, r.jsx)(l.A, { id: "beacons.connectApp.loadError.button.retry", defaultMessage: "Retry" })),
            (b[17] = h))
          : (h = b[17]),
        b[18] !== v || b[19] !== j
          ? ((y = (0, r.jsx)(s.$, { color: "primary", loading: v, onClick: j, type: "button", children: h })),
            (b[18] = v),
            (b[19] = j),
            (b[20] = y))
          : (y = b[20]),
        b[21] !== y || b[22] !== g
          ? ((_ = (0, r.jsxs)(o.Es, { children: [g, y] })), (b[21] = y), (b[22] = g), (b[23] = _))
          : (_ = b[23]),
        b[24] !== _ || b[25] !== p
          ? ((x = (0, r.jsxs)(o.R4, { className: "select-none", children: [p, _] })),
            (b[24] = _),
            (b[25] = p),
            (b[26] = x))
          : (x = b[26]),
        x
      )
    }
    a.d(
      t,
      {},
      {
        m: u,
        p: function (e) {
          let t,
            a,
            l = (0, n.c)(6)
          return (
            l[0] !== e ? ((t = (0, r.jsx)(u, { ...e })), (l[0] = e), (l[1] = t)) : (t = l[1]),
            l[2] !== e.isPending || l[3] !== e.onOpenChange || l[4] !== t
              ? ((a = (0, r.jsx)(c.YM, { loading: e.isPending, onOpenChange: e.onOpenChange, children: t })),
                (l[2] = e.isPending),
                (l[3] = e.onOpenChange),
                (l[4] = t),
                (l[5] = a))
              : (a = l[5]),
            a
          )
        },
      },
    )
  },
  Sx5O(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      l = a("ecE5"),
      s = a("TC6X")
    function i(e) {
      let t,
        a = (0, n.c)(2)
      return (a[0] !== e ? ((t = (0, r.jsx)(l.Z, { ...e, app: null })), (a[0] = e), (a[1] = t)) : (t = a[1]), t)
    }
    a.d(t, { B: () => i, p: () => s.p })
  },
  Tehj(e, t, a) {
    var r = a("sjCL"),
      n = a("FZ6a"),
      l = a("H7Ld"),
      s = a("wKT5")
    a.d(
      t,
      {},
      {
        g: function (e, t) {
          e.get(s.IN) &&
            (0, n.M)(
              e,
              (0, l.KH)({
                pluginId: "dashboard@workspace-directory",
                pluginDisplayName: "Dashboards",
                defaultPrompt: t.formatMessage({
                  id: "space.create.dashboard.prompt",
                  defaultMessage: "Create a new dashboard",
                }),
              }),
              e.get(r._9),
            )
        },
      },
    )
  },
  IZUf(e, t, a) {
    var r = a("fo2r"),
      n = a("Kwur"),
      l = a("jU86")
    let s = (0, r.RD)(l.oD, ({ scope: e }) => ({
      queryKey: ["library-api", e.value.accountId, e.value.userId, "favorite-folders"],
      staleTime: 3e4,
      queryFn: async ({ signal: t }) =>
        (
          await n.Request.safeGet("/files/library/nodes", {
            additionalHeaders: { "ChatGPT-Account-ID": e.value.accountId },
            parameters: {
              query: { parent_directory_id: null, cursor: null, include_files: !1, hydrate_folder_thumbnails: !0 },
            },
            signal: t,
          })
        ).items
          .filter(
            (e) =>
              "directory" === e.kind &&
              !0 !== e.is_root &&
              null == e.direct_share_id &&
              null == e.shared_by &&
              "shared" !== e.access_kind &&
              "mounted" !== e.access_kind &&
              !e.id.startsWith("library:") &&
              !e.id.startsWith("external-") &&
              e.name.trim().length > 0,
          )
          .sort((e, t) => e.name.localeCompare(t.name)),
    }))
    a.d(
      t,
      {},
      {
        F: async function (e, t, a) {
          ;(await n.Request.safePatch("/files/library/files/{library_file_id}/move", {
            additionalHeaders: { "ChatGPT-Account-ID": e.value.accountId },
            parameters: { path: { library_file_id: t } },
            requestBody: { directory_id: a },
          }),
            await e.queryClient.invalidateQueries({ queryKey: ["library-api", e.value.accountId, e.value.userId] }))
        },
        Y: s,
      },
    )
  },
  OTVG(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      l = a("Uokk"),
      s = a("ygO2"),
      i = a("bVeK")
    a.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            a,
            o,
            c,
            d,
            u,
            p,
            m,
            f,
            g = (0, n.c)(23)
          ;(g[0] !== e
            ? (({ children: t, flatSpace: a, uniformAtMobile: c, ...o } = e),
              (g[0] = e),
              (g[1] = t),
              (g[2] = a),
              (g[3] = o),
              (g[4] = c))
            : ((t = g[1]), (a = g[2]), (o = g[3]), (c = g[4])),
            g[5] !== a || g[6] !== c
              ? ((d = a ? (0, r.jsx)(i.xFs, {}) : c && (0, r.jsx)(i.ONy, { className: "hidden browser:max-md:block" })),
                (g[5] = a),
                (g[6] = c),
                (g[7] = d))
              : (d = g[7]))
          let h = c ? "browser:max-md:sr-only" : void 0
          return (
            g[8] !== t || g[9] !== a
              ? ((u =
                  t ??
                  (a
                    ? (0, r.jsx)(l.A, { id: "space.create.label", defaultMessage: "Create" })
                    : (0, r.jsx)(l.A, { id: "libraryNext.create.new", defaultMessage: "New" }))),
                (g[8] = t),
                (g[9] = a),
                (g[10] = u))
              : (u = g[10]),
            g[11] !== h || g[12] !== u
              ? ((p = (0, r.jsx)("span", { className: h, children: u })), (g[11] = h), (g[12] = u), (g[13] = p))
              : (p = g[13]),
            g[14] !== a || g[15] !== c
              ? ((m = !a && (0, r.jsx)(i.Aq_, { className: c ? "browser:max-md:hidden" : void 0 })),
                (g[14] = a),
                (g[15] = c),
                (g[16] = m))
              : (m = g[16]),
            g[17] !== o || g[18] !== d || g[19] !== p || g[20] !== m || g[21] !== c
              ? ((f = (0, r.jsxs)(s.$, {
                  color: "primary",
                  radius: "full",
                  uniformAtMobile: c,
                  ...o,
                  children: [d, p, m],
                })),
                (g[17] = o),
                (g[18] = d),
                (g[19] = p),
                (g[20] = m),
                (g[21] = c),
                (g[22] = f))
              : (f = g[22]),
            f
          )
        },
      },
    )
  },
  drqx(e, t, a) {
    a.d(t, { CreateLibraryFolderDialog: () => I })
    var r = a("alUj"),
      n = a("niyd"),
      l = a("fo2r"),
      s = a("AApV"),
      i = a("VsZQ"),
      o = a("Uokk"),
      c = a("ASxG"),
      d = a("AOHi"),
      u = a("ygO2"),
      p = a("fUne"),
      m = a("mUDD"),
      f = a("zLIa"),
      g = a("SGsN"),
      h = a("eShZ"),
      y = a("cGrE"),
      _ = a("jU86")
    let x = c.Ikc({
      directoryId: c.YjP().nullable(),
      tab: c.k5n(["all", "folders", "suggested", "favorites"]),
      search: c.euz(""),
      source: c.chJ(),
      categories: c.PVZ([]),
      deleted: c.euz(!1).optional(),
    })
    var b = a("TtRA")
    function I(e) {
      let t,
        a,
        s,
        i = (0, n.c)(8)
      return (
        i[0] !== e.accountId || i[1] !== e.userId
          ? ((t = { accountId: e.accountId, userId: e.userId }), (i[0] = e.accountId), (i[1] = e.userId), (i[2] = t))
          : (t = i[2]),
        i[3] !== e ? ((a = (0, r.jsx)(A, { ...e })), (i[3] = e), (i[4] = a)) : (a = i[4]),
        i[5] !== t || i[6] !== a
          ? ((s = (0, r.jsx)(l.Ui, { scope: _.oD, value: t, children: a })), (i[5] = t), (i[6] = a), (i[7] = s))
          : (s = i[7]),
        s
      )
    }
    function A(e) {
      let t,
        a,
        I,
        A,
        v,
        C,
        j,
        E,
        S,
        T,
        N,
        M,
        P,
        w,
        R,
        O,
        k,
        U,
        L,
        F,
        D,
        G,
        B,
        H,
        q,
        z = (0, n.c)(82),
        {
          directoryId: W,
          siblingNames: Q,
          getAnalyticsContext: Y,
          onCreated: $,
          createFolder: V,
          children: K,
          open: Z,
          onOpenChange: J,
          onCloseAutoFocus: X,
        } = e,
        ee = (0, l.gh)(_.oD),
        et = (0, i.A)(),
        [ea, er] = (0, s.useState)(""),
        en = (0, s.useId)(),
        [el, es] = (0, s.useState)(null)
      z[0] !== ea ? ((t = ea.trim().toLowerCase()), (z[0] = ea), (z[1] = t)) : (t = z[1])
      let ei = t
      z[2] !== el || z[3] !== ei || z[4] !== Q
        ? ((a = el === ei || Q?.some((e) => e.toLowerCase() === ei)), (z[2] = el), (z[3] = ei), (z[4] = Q), (z[5] = a))
        : (a = z[5])
      let eo = a
      z[6] !== eo || z[7] !== et || z[8] !== ea
        ? ((I =
            (0, b.R)(et, ea) ??
            (eo
              ? et.formatMessage({
                  id: "libraryNext.createFolder.duplicateName",
                  defaultMessage: "An item with this name already exists.",
                })
              : void 0)),
          (z[6] = eo),
          (z[7] = et),
          (z[8] = ea),
          (z[9] = I))
        : (I = z[9])
      let ec = I,
        [ed, eu] = (0, s.useState)(!1),
        ep = (0, s.useRef)(null),
        em = (0, s.useRef)(!1)
      z[10] !== ee
        ? ((A = () => {
            null == ep.current ||
              em.current ||
              ((0, y.Qp)(ee, ep.current.context, {
                parentFolderId: ep.current.parentFolderId,
                action: "CHATGPT_FILE_LIBRARY_CREATE_FOLDER_ACTION_CANCELED",
              }),
              (em.current = !0))
          }),
          (z[10] = ee),
          (z[11] = A))
        : (A = z[11])
      let ef = A,
        [eg, eh] = (0, s.useState)(!1)
      z[12] !== J
        ? ((v = () => {
            ;(eh(!1), J?.(!1), er(""), es(null), (ep.current = null), (em.current = !1))
          }),
          (z[12] = J),
          (z[13] = v))
        : (v = z[13])
      let ey = v
      z[14] !== ey ||
      z[15] !== V ||
      z[16] !== W ||
      z[17] !== et ||
      z[18] !== ea ||
      z[19] !== ec ||
      z[20] !== ei ||
      z[21] !== $ ||
      z[22] !== ed ||
      z[23] !== ee
        ? ((C = async () => {
            if (ed || !ea.trim() || null != ec) return
            eu(!0)
            let e = null == ep.current ? null : { ...ep.current, parentFolderId: W ?? void 0 }
            null != e &&
              (0, y.Qp)(ee, e.context, {
                parentFolderId: e.parentFolderId,
                action: "CHATGPT_FILE_LIBRARY_CREATE_FOLDER_ACTION_CONFIRMED",
              })
            let t = !1
            try {
              let a = await (null != V
                ? V(ea.trim())
                : ee
                    .get(_.c7)
                    .safePost("/files/library/directories", {
                      requestBody: { name: ea.trim(), parent_directory_id: W },
                      expectedErrorStatuses: [409],
                    }))
              if (((t = !0), (em.current = !0), null != e)) {
                let t = c.YjP().min(1).safeParse(a?.id).data
                ;(0, y.Qp)(ee, e.context, {
                  parentFolderId: e.parentFolderId,
                  action:
                    null == t
                      ? "CHATGPT_FILE_LIBRARY_CREATE_FOLDER_ACTION_FAILED"
                      : "CHATGPT_FILE_LIBRARY_CREATE_FOLDER_ACTION_CREATED",
                  folderId: t,
                })
              }
              ;(eu(!1),
                ey(),
                null == V &&
                  a?.id &&
                  (await (async function (e, t, a) {
                    let r = {
                        queryKey: ["library-api", e.value.accountId],
                        predicate: ({ queryKey: t }) => (t[2] ?? null) === (e.value.userId ?? null),
                      },
                      n = {
                        ...r,
                        predicate: (e) => {
                          if (!r.predicate?.(e) || "browse" !== e.queryKey[3]) return !1
                          let n = x.safeParse(e.queryKey[4]).data
                          return (
                            null != n &&
                            (n.directoryId === t || n.directoryId === a.parent_directory_id) &&
                            (null != n.directoryId || "all" === n.tab || "folders" === n.tab)
                          )
                        },
                      }
                    ;(await e.queryClient.cancelQueries(n),
                      await e.queryClient.invalidateQueries({ ...r, refetchType: "none" }))
                    let l = {
                      node: {
                        ...a,
                        kind: "directory",
                        item_count: 0,
                        folder_count: 0,
                        updated_at: new Date().toISOString(),
                      },
                    }
                    ;(e.queryClient.setQueriesData(n, (e) =>
                      null == e || e.pages.some((e) => e.items.some(({ node: e }) => e.id === a.id))
                        ? e
                        : {
                            ...e,
                            pages: e.pages.map((e, t) =>
                              0 === t
                                ? {
                                    ...e,
                                    items: [l, ...e.items],
                                    results: null == e.results ? void 0 : [l, ...e.results],
                                  }
                                : e,
                            ),
                          },
                    ),
                      e.queryClient.refetchQueries({
                        ...n,
                        type: "active",
                        predicate: (e) => n.predicate?.(e) === !0 && null == e.state.data,
                      }))
                  })(ee, W, a)),
                await $?.(a))
            } catch (r) {
              if (t) return
              ;(eu(!1),
                null != e &&
                  (0, y.Qp)(ee, e.context, {
                    parentFolderId: e.parentFolderId,
                    action: "CHATGPT_FILE_LIBRARY_CREATE_FOLDER_ACTION_FAILED",
                    error: r,
                  }))
              let a = h.FetchError.hasStatus(r, 409) ? (0, d.pZ)(r) : null
              if (a === b.h) return void es(ei)
              ee.get(g.Id).danger(
                a ??
                  et.formatMessage({
                    id: "libraryNext.createFolder.failed",
                    defaultMessage: "Failed to create folder",
                  }),
                { hasCloseButton: !1, errorAnalytics: { toastId: "libraryNext.createFolder.failed" } },
              )
            }
          }),
          (z[14] = ey),
          (z[15] = V),
          (z[16] = W),
          (z[17] = et),
          (z[18] = ea),
          (z[19] = ec),
          (z[20] = ei),
          (z[21] = $),
          (z[22] = ed),
          (z[23] = ee),
          (z[24] = C))
        : (C = z[24])
      let e_ = C,
        ex = Z ?? eg
      ;(z[25] !== X
        ? ((j = { "aria-describedby": void 0, onCloseAutoFocus: X }), (z[25] = X), (z[26] = j))
        : (j = z[26]),
        z[27] !== ef || z[28] !== ey || z[29] !== J || z[30] !== ed
          ? ((E = (e) => {
              ed || (e ? (eh(!0), J?.(!0)) : (ef(), ey()))
            }),
            (z[27] = ef),
            (z[28] = ey),
            (z[29] = J),
            (z[30] = ed),
            (z[31] = E))
          : (E = z[31]),
        z[32] !== e_
          ? ((S = (e) => {
              ;(e.preventDefault(), e_())
            }),
            (z[32] = e_),
            (z[33] = S))
          : (S = z[33]),
        z[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, r.jsx)(m.OO, {
              children: (0, r.jsx)(m.c7, {
                title: (0, r.jsx)(p.L3, {
                  children: (0, r.jsx)(o.A, { id: "libraryNext.createFolder.title", defaultMessage: "New folder" }),
                }),
              }),
            })),
            (z[34] = T))
          : (T = z[34]),
        z[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((N = (0, r.jsx)(o.A, { id: "libraryNext.createFolder.name", defaultMessage: "Folder name" })), (z[35] = N))
          : (N = z[35]),
        z[36] !== W || z[37] !== Y || z[38] !== ee
          ? ((M = (e) => {
              if (null == e || null != ep.current) return
              let t = Y?.()
              null != t &&
                ((ep.current = { context: t, parentFolderId: W ?? void 0 }),
                (0, y.Qp)(ee, t, {
                  parentFolderId: ep.current.parentFolderId,
                  action: "CHATGPT_FILE_LIBRARY_CREATE_FOLDER_ACTION_SHOWN",
                }))
            }),
            (z[36] = W),
            (z[37] = Y),
            (z[38] = ee),
            (z[39] = M))
          : (M = z[39]))
      let eb = null != ec,
        eI = null == ec ? void 0 : en
      return (
        z[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (e) => er(e.target.value)), (z[40] = P))
          : (P = z[40]),
        z[41] !== ea || z[42] !== ed || z[43] !== M || z[44] !== eb || z[45] !== eI
          ? ((w = (0, r.jsxs)("label", {
              className: "flex flex-col gap-2",
              children: [
                N,
                (0, r.jsx)(f.pd, {
                  ref: M,
                  name: "name",
                  autoComplete: "off",
                  "aria-invalid": eb,
                  "aria-describedby": eI,
                  autoFocus: !0,
                  value: ea,
                  readOnly: ed,
                  onChange: P,
                  required: !0,
                }),
              ],
            })),
            (z[41] = ea),
            (z[42] = ed),
            (z[43] = M),
            (z[44] = eb),
            (z[45] = eI),
            (z[46] = w))
          : (w = z[46]),
        z[47] !== en || z[48] !== ec
          ? ((R =
              null == ec ? null : (0, r.jsx)("p", { id: en, role: "alert", className: "text-danger", children: ec })),
            (z[47] = en),
            (z[48] = ec),
            (z[49] = R))
          : (R = z[49]),
        z[50] !== w || z[51] !== R
          ? ((O = (0, r.jsxs)(m.OO, { children: [w, R] })), (z[50] = w), (z[51] = R), (z[52] = O))
          : (O = z[52]),
        z[53] !== ef || z[54] !== ey
          ? ((k = () => {
              ;(ef(), ey())
            }),
            (z[53] = ef),
            (z[54] = ey),
            (z[55] = k))
          : (k = z[55]),
        z[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((U = (0, r.jsx)(o.A, { id: "libraryNext.create.cancel", defaultMessage: "Cancel" })), (z[56] = U))
          : (U = z[56]),
        z[57] !== ed || z[58] !== k
          ? ((L = (0, r.jsx)(u.$, { color: "secondary", disabled: ed, onClick: k, children: U })),
            (z[57] = ed),
            (z[58] = k),
            (z[59] = L))
          : (L = z[59]),
        z[60] !== ea || z[61] !== ec
          ? ((F = !ea.trim() || null != ec), (z[60] = ea), (z[61] = ec), (z[62] = F))
          : (F = z[62]),
        z[63] !== ed
          ? ((D = (0, r.jsx)(o.A, {
              id: "libraryNext.create.submitStatus",
              defaultMessage: "{pending, select, true {Creating\u2026} other {Create}}",
              values: { pending: ed },
            })),
            (z[63] = ed),
            (z[64] = D))
          : (D = z[64]),
        z[65] !== ed || z[66] !== F || z[67] !== D
          ? ((G = (0, r.jsx)(u.$, { type: "submit", color: "primary", loading: ed, disabled: F, children: D })),
            (z[65] = ed),
            (z[66] = F),
            (z[67] = D),
            (z[68] = G))
          : (G = z[68]),
        z[69] !== L || z[70] !== G
          ? ((B = (0, r.jsx)(m.OO, { children: (0, r.jsxs)(m.Es, { children: [L, G] }) })),
            (z[69] = L),
            (z[70] = G),
            (z[71] = B))
          : (B = z[71]),
        z[72] !== S || z[73] !== O || z[74] !== B
          ? ((H = (0, r.jsxs)(m.R4, { as: "form", onSubmit: S, children: [T, O, B] })),
            (z[72] = S),
            (z[73] = O),
            (z[74] = B),
            (z[75] = H))
          : (H = z[75]),
        z[76] !== K || z[77] !== H || z[78] !== ex || z[79] !== j || z[80] !== E
          ? ((q = (0, r.jsx)(p.lG, {
              open: ex,
              triggerContent: K,
              triggerAsChild: !0,
              showDialogClose: !1,
              contentProps: j,
              onOpenChange: E,
              children: H,
            })),
            (z[76] = K),
            (z[77] = H),
            (z[78] = ex),
            (z[79] = j),
            (z[80] = E),
            (z[81] = q))
          : (q = z[81]),
        q
      )
    }
  },
  V080(e, t, a) {
    a.d(t, { Rr: () => ed, be: () => ef, JA: () => eg })
    var r = a("alUj"),
      n = a("niyd"),
      l = a("dSuP"),
      s = a("xXPA"),
      i = a("HS6h"),
      o = a("uGnf"),
      c = a("fo2r"),
      d = a("meUz"),
      u = a("AApV"),
      p = a("Uokk"),
      m = a("VsZQ"),
      f = a("XpTL"),
      g = a("E8Sp"),
      h = a("BQbE"),
      y = a("SPnB"),
      _ = a("YJm0"),
      x = a("pio6"),
      b = a("ygO2"),
      I = a("MrQ5"),
      A = a("HOLv"),
      v = a("bVeK"),
      C = a("Bbed"),
      j = a("UxN3"),
      E = a("Q8aV"),
      S = a("PzII"),
      T = a("yGJW"),
      N = a("OMIV"),
      M = a("cGrE"),
      P = a("tl2n"),
      w = a("TCFx"),
      R = a("jU86"),
      O = a("an5b"),
      k = a("MuZX"),
      U = a("QoH2"),
      L = a("dRol"),
      F = a("vGxR"),
      D = a("IZUf"),
      G = a("fkqc"),
      B = a("Sx5O"),
      H = a("yxN2"),
      q = a("fUne"),
      z = a("mUDD"),
      W = a("JAoj"),
      Q = a("UfjI"),
      Y = a("Ui6L")
    let $ = "CONNECTOR_SETTING"
    function V(e) {
      let t,
        a,
        l,
        s,
        i = (0, n.c)(8),
        { matchMenuSurface: o, onSelect: d } = e,
        u = (0, c.Ul)(O.in)
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)(j.b5, { icon: { 16: v.MeF, 20: v.fMu } })), (i[0] = t))
          : (t = i[0]),
        i[1] !== o || i[2] !== u
          ? ((a = (0, r.jsx)(W.f, { providers: u, matchMenuSurface: o })), (i[1] = o), (i[2] = u), (i[3] = a))
          : (a = i[3]),
        i[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, r.jsx)(p.A, { id: "libraryNext.create.connectPlugin", defaultMessage: "Connect a plugin" })),
            (i[4] = l))
          : (l = i[4]),
        i[5] !== d || i[6] !== a
          ? ((s = (0, r.jsx)(I.ms.Item, { onSelect: d, leftIcon: t, rightText: a, children: l })),
            (i[5] = d),
            (i[6] = a),
            (i[7] = s))
          : (s = i[7]),
        s
      )
    }
    function K(e) {
      let t,
        a,
        l,
        s = (0, n.c)(13),
        { connected: i, error: o, loading: c, providerName: d, onConnect: u, onRetry: f } = e,
        g = (0, m.A)()
      if (o) {
        let e, t
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(p.A, { id: "libraryNext.connectPlugin.retry", defaultMessage: "Retry" })), (s[0] = e))
            : (e = s[0]),
          s[1] !== f
            ? ((t = (0, r.jsx)(G.$, { color: "secondary", size: "sm", onClick: f, children: e })),
              (s[1] = f),
              (s[2] = t))
            : (t = s[2]),
          t
        )
      }
      if (i) {
        let e, t
        return (
          s[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(v.ALZ, { "aria-hidden": !0 })), (s[3] = e))
            : (e = s[3]),
          s[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, r.jsxs)("span", {
                "aria-live": "polite",
                className: "flex size-8 shrink-0 items-center justify-center rounded-full bg-text text-inverse",
                children: [
                  e,
                  (0, r.jsx)("span", {
                    className: "sr-only",
                    children: (0, r.jsx)(p.A, {
                      id: "libraryNext.connectPlugin.connected",
                      defaultMessage: "Connected",
                    }),
                  }),
                ],
              })),
              (s[4] = t))
            : (t = s[4]),
          t
        )
      }
      return (
        s[5] !== g || s[6] !== d
          ? ((t = g.formatMessage(
              { id: "libraryNext.connectPlugin.connectProvider", defaultMessage: "Connect {provider}" },
              { provider: d },
            )),
            (s[5] = g),
            (s[6] = d),
            (s[7] = t))
          : (t = s[7]),
        s[8] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, r.jsx)(v.xFs, {})), (s[8] = a)) : (a = s[8]),
        s[9] !== c || s[10] !== u || s[11] !== t
          ? ((l = (0, r.jsx)(G.$, {
              "aria-label": t,
              color: "secondary",
              size: "sm",
              uniform: !0,
              loading: c,
              disabled: c,
              className: "size-8 shrink-0 rounded-full !p-0",
              onClick: u,
              children: a,
            })),
            (s[9] = c),
            (s[10] = u),
            (s[11] = t),
            (s[12] = l))
          : (l = s[12]),
        l
      )
    }
    function Z(e) {
      let t,
        a,
        l,
        s,
        i,
        o,
        d,
        u,
        f,
        g,
        h,
        y,
        _,
        x,
        b,
        I,
        A = (0, n.c)(55),
        {
          connectorId: v,
          connectors: C,
          pickerOpen: j,
          providersLoading: E,
          providersError: S,
          returnTo: T,
          onRetryProviders: N,
          onConnectorChange: M,
          onPickerOpenChange: P,
        } = e,
        w = (0, c.gh)(R.Qy),
        k = (0, m.A)(),
        { handleAppConnectOAuthStarted: U } = (0, H.t)()
      A[0] !== T || A[1] !== w ? ((t = T ?? (0, R.SE)(w.value)), (A[0] = T), (A[1] = w), (A[2] = t)) : (t = A[2])
      let L = t
      A[3] !== L ? ((a = L), (A[3] = L), (A[4] = a)) : (a = A[4])
      let F = a
      ;(A[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = (0, r.jsx)(q.L3, {
            className: "text-2xl leading-8 font-semibold",
            children: (0, r.jsx)(p.A, { id: "libraryNext.connectPlugin.title", defaultMessage: "Connect your files" }),
          })),
          (A[5] = l))
        : (l = A[5]),
        A[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, r.jsxs)("div", {
              className: "flex flex-col items-center gap-2 text-center",
              children: [
                l,
                (0, r.jsx)(q.rr, {
                  className: "max-w-[296px] text-base leading-6 text-secondary",
                  children: (0, r.jsx)(p.A, {
                    id: "libraryNext.connectPlugin.description",
                    defaultMessage: "Search your files, ask questions, and use tools without leaving ChatGPT",
                  }),
                }),
              ],
            })),
            (A[6] = s))
          : (s = A[6]),
        A[7] !== C.length || A[8] !== E
          ? ((i =
              0 === C.length
                ? (0, r.jsx)("p", {
                    role: "status",
                    className: "py-12 text-center text-secondary",
                    children: E
                      ? (0, r.jsx)(p.A, {
                          id: "libraryNext.connectPlugin.providersLoading",
                          defaultMessage: "Loading file apps\u2026",
                        })
                      : (0, r.jsx)(p.A, {
                          id: "libraryNext.connectPlugin.providersUnavailable",
                          defaultMessage: "No file apps are available to connect right now",
                        }),
                  })
                : null),
            (A[7] = C.length),
            (A[8] = E),
            (A[9] = i))
          : (i = A[9]),
        A[10] !== k
          ? ((o = k.formatMessage({ id: "libraryNext.connectPlugin.providers", defaultMessage: "Connect your files" })),
            (A[10] = k),
            (A[11] = o))
          : (o = A[11]))
      let D = 0 === C.length
      if (A[12] !== C || A[13] !== k || A[14] !== M || A[15] !== N || A[16] !== S || A[17] !== E) {
        let e
        ;(A[19] !== k || A[20] !== M || A[21] !== N || A[22] !== S || A[23] !== E
          ? ((e = (e) => {
              let { connectorId: t, provider: a, state: n } = e,
                l = (0, Y.Y)(k, a) ?? a
              return (0, r.jsxs)(
                "li",
                {
                  className: "flex items-center gap-3 py-3",
                  children: [
                    (0, r.jsx)("span", {
                      className:
                        "flex size-[45px] shrink-0 items-center justify-center rounded-full border border-default bg-surface dark:bg-surface-tertiary",
                      children: (0, r.jsx)(Q._, { provider: a, size: "picker" }),
                    }),
                    (0, r.jsx)("span", { className: "min-w-0 flex-1 text-base text-default", children: l }),
                    (0, r.jsx)(K, {
                      connected: "connected" === n,
                      error: S || "error" === n,
                      loading: E || "loading" === n,
                      providerName: l,
                      onConnect: () => {
                        M(t)
                      },
                      onRetry: N,
                    }),
                  ],
                },
                a,
              )
            }),
            (A[19] = k),
            (A[20] = M),
            (A[21] = N),
            (A[22] = S),
            (A[23] = E),
            (A[24] = e))
          : (e = A[24]),
          (d = C.map(e)),
          (A[12] = C),
          (A[13] = k),
          (A[14] = M),
          (A[15] = N),
          (A[16] = S),
          (A[17] = E),
          (A[18] = d))
      } else d = A[18]
      return (
        A[25] !== o || A[26] !== D || A[27] !== d
          ? ((u = (0, r.jsx)("ul", { "aria-label": o, className: "mt-3 select-none", hidden: D, children: d })),
            (A[25] = o),
            (A[26] = D),
            (A[27] = d),
            (A[28] = u))
          : (u = A[28]),
        A[29] !== i || A[30] !== u
          ? ((f = (0, r.jsxs)("div", { className: "min-h-0 flex-1 overflow-y-auto px-6 pt-9", children: [s, i, u] })),
            (A[29] = i),
            (A[30] = u),
            (A[31] = f))
          : (f = A[31]),
        A[32] !== P ? ((g = () => P(!1)), (A[32] = P), (A[33] = g)) : (g = A[33]),
        A[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, r.jsx)(p.A, { id: "libraryNext.connectPlugin.done", defaultMessage: "Done" })), (A[34] = h))
          : (h = A[34]),
        A[35] !== g
          ? ((y = (0, r.jsx)("div", {
              className: "shrink-0 px-6 pt-10 pb-6",
              children: (0, r.jsx)(G.$, {
                color: "primary",
                size: "xl",
                className: "h-12 w-full justify-center rounded-full text-base font-semibold",
                onClick: g,
                children: h,
              }),
            })),
            (A[35] = g),
            (A[36] = y))
          : (y = A[36]),
        A[37] !== f || A[38] !== y
          ? ((_ = (0, r.jsxs)(z.R4, { size: "full", variant: "chatgpt", children: [f, y] })),
            (A[37] = f),
            (A[38] = y),
            (A[39] = _))
          : (_ = A[39]),
        A[40] !== P || A[41] !== j || A[42] !== _
          ? ((x = (0, r.jsx)(q.lG, {
              contentClassName:
                "h-[640px] max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] w-[min(464px,calc(100vw/var(--codex-window-zoom)-2rem))] max-md:inset-x-0 max-md:top-auto max-md:bottom-0 max-md:w-[calc(100vw/var(--codex-window-zoom))] max-md:max-w-none max-md:translate-x-0 max-md:translate-y-0",
              open: j,
              showDialogClose: !1,
              variant: "chatgpt",
              onOpenChange: P,
              children: _,
            })),
            (A[40] = P),
            (A[41] = j),
            (A[42] = _),
            (A[43] = x))
          : (x = A[43]),
        A[44] !== v || A[45] !== U || A[46] !== M || A[47] !== P || A[48] !== F || A[49] !== L || A[50] !== w
          ? ((b =
              null == v
                ? null
                : (0, r.jsx)(B.B, {
                    isAppInstall: !0,
                    connectorId: v,
                    appConnectOptions: { connectorId: v, productSku: $, oauthReferrer: "library", redirectAfter: F },
                    onOAuthStarted: (e) => {
                      U({
                        ...e,
                        appConnectOptions: {
                          connectorId: v,
                          productSku: $,
                          oauthReferrer: "library",
                          redirectAfter: F,
                        },
                        returnTo: L,
                      })
                    },
                    onOpenChange: (e) => {
                      e ||
                        (M(null),
                        P(!0),
                        w
                          .get(O.pA)
                          .refetch()
                          .then(() => w.get(O.ZJ).refetch()))
                    },
                  })),
            (A[44] = v),
            (A[45] = U),
            (A[46] = M),
            (A[47] = P),
            (A[48] = F),
            (A[49] = L),
            (A[50] = w),
            (A[51] = b))
          : (b = A[51]),
        A[52] !== x || A[53] !== b
          ? ((I = (0, r.jsxs)(r.Fragment, { children: [x, b] })), (A[52] = x), (A[53] = b), (A[54] = I))
          : (I = A[54]),
        I
      )
    }
    var J = a("OTVG"),
      X = a("drqx"),
      ee = a("uNsz")
    function et(e) {
      let t,
        a,
        l = (0, n.c)(4),
        { disabled: s, onClick: i } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)(p.A, { id: "libraryNext.create.uploadMenu", defaultMessage: "Upload files" })), (l[0] = t))
          : (t = l[0]),
        l[1] !== s || l[2] !== i
          ? ((a = (0, r.jsx)(b.$, { color: "primary", size: "toolbar", disabled: s, onClick: i, children: t })),
            (l[1] = s),
            (l[2] = i),
            (l[3] = a))
          : (a = l[3]),
        a
      )
    }
    var ea = a("Irpi")
    let er = (0, C._)(async () => (await a.e(290918).then(() => a("Ee5J"))).LibraryPrismImportDialog),
      en = [
        {
          key: "spreadsheet",
          leftIcon: (0, r.jsx)(v.NSE, {}),
          label: (0, r.jsx)(p.A, { id: "libraryNext.create.spreadsheet", defaultMessage: "Spreadsheet" }),
        },
        {
          key: "presentation",
          leftIcon: (0, r.jsx)(v.jXf, {}),
          label: (0, r.jsx)(p.A, { id: "libraryNext.create.presentation", defaultMessage: "Presentation" }),
        },
      ],
      el = (0, c.un)(R.oD, ({ get: e }) => e(x.BA).data?.some((e) => "picture_v2" === e.system_hint) ?? !1),
      es = (0, c.un)(
        R.Qy,
        ({ get: e, scope: t }) =>
          e(F.VH) && e(_.t, t.value.accountId).data?.features?.includes("writing_blocks_document_mode") === !0,
      ),
      ei = (0, c.un)(
        R.Qy,
        ({ get: e, scope: t }) => !(0, ee.Tf)(t.value.directoryId, t.value.basePath) || !e(F.uw) || null != e(F.hv),
      ),
      eo = (0, c.un)(
        R.Qy,
        ({ get: e, scope: t }) =>
          e(P.$7) &&
          e(F.uw) &&
          !e(F.eS) &&
          !t.value.deleted &&
          !t.value.search &&
          ("images" === t.value.tab || 0 === t.value.categories.length) &&
          0 === t.value.sources.length &&
          (null == t.value.directoryId ||
            (!t.value.directoryId.startsWith("library:") &&
              (!t.value.directoryId.startsWith("external-") ||
                (0, w.kf)(
                  t.value.directoryId,
                  e(R.i3).data?.pages.flatMap(({ items: e }) => e),
                )))),
      ),
      ec = (0, c.un)(R.Qy, ({ get: e, scope: t }) => {
        let { directoryId: a } = t.value
        if (a?.startsWith("external-")) return
        if (null == a && "suggested" === t.value.tab) return e(D.Y).data?.map((e) => e.name)
        let r = a ?? e(R.PI).data,
          { data: n, isPlaceholderData: l } = e(R.i3)
        if (!l && null != r)
          return n?.pages.flatMap(({ items: e }) =>
            e
              .filter(
                (e) =>
                  e.node.parent_directory_id === r &&
                  "native" === (0, w.sm)(e) &&
                  !(0, w.kS)(e) &&
                  ("directory" === e.node.kind || (0, d.PKK)(e.node.id)),
              )
              .map(({ node: e }) => e.name),
          )
      })
    function ed(e) {
      let t,
        a,
        d,
        _,
        x,
        b,
        C,
        P,
        w,
        D,
        G,
        B,
        H,
        q,
        z,
        W,
        Q,
        Y,
        $,
        K,
        ee,
        et,
        ed,
        ef,
        eg = (0, n.c)(90),
        {
          label: ex,
          variant: eb,
          compactOnMobile: eI,
          handleOnboarding: eA,
          showNote: ev,
          pageCreationItem: eC,
          disabled: ej,
          showHeading: eE,
          triggerButton: eS,
          triggerButtonRef: eT,
          creationItems: eN,
          containerCreationItems: eM,
          templateCreationItem: eP,
          templatesFirst: ew,
          triggerRef: eR,
        } = e,
        eO = void 0 === eb ? "library" : eb,
        ek = void 0 !== eI && eI,
        eU = void 0 !== eA && eA,
        eL = void 0 !== ew && ew,
        eF = (0, c.gh)(R.Qy),
        eD = (0, m.A)(),
        eG = "library" !== eO,
        eB = (0, u.useRef)(null),
        eH = (0, u.useRef)(null),
        eq = eR ?? eH,
        ez = (0, u.useRef)(null),
        [eW, eQ] = (0, u.useState)(!1),
        eY = (0, c.Ul)(eW ? ec : null),
        [e$, eV] = (0, u.useState)(!1),
        [eK, eZ] = (0, u.useState)(null),
        eJ = (0, c.Ul)(g.gM)
      eg[0] !== eU || eg[1] !== eJ
        ? ((t = eU && "intro" === new URLSearchParams(eJ.search).get("library_onboarding")),
          (eg[0] = eU),
          (eg[1] = eJ),
          (eg[2] = t))
        : (t = eg[2])
      let eX = t
      ;(eg[3] !== eX || eg[4] !== eF
        ? ((a = () => {
            eX && (0, k.$W)(eF, eF.get(k.NE), "shown")
          }),
          (d = [eX, eF]),
          (eg[3] = eX),
          (eg[4] = eF),
          (eg[5] = a),
          (eg[6] = d))
        : ((a = eg[5]), (d = eg[6])),
        (0, u.useEffect)(a, d),
        eg[7] !== eF ? ((_ = () => eh(eF)), (eg[7] = eF), (eg[8] = _)) : (_ = eg[8]))
      let [e0, e1] = (0, u.useState)(_),
        e2 = (0, c.Ul)(F.wh),
        e5 = (0, c.Ul)(S.j),
        [e3, e4] = (0, u.useState)(null),
        e6 = null != e5 && null == eF.value.directoryId && eF.value.accountId === e5.accountId,
        e7 = (0, c.Ul)(!!e6 && S.Q),
        e8 = (0, c.Ul)(eo),
        e9 = (0, c.Ul)(ei),
        te = null == eF.value.directoryId || "library:collection:shared-with-me" === eF.value.directoryId,
        tt = (0, c.Ul)(el) && te,
        ta = (0, c.Ul)(!!(void 0 === ev || ev) && !eG && es),
        tr = (0, c.Ul)(O.iV),
        tn = (0, c.Ul)(y.qz),
        tl = (0, c.Ul)(N.RS)
      ;(eg[9] !== tr ? ((x = tr.map(em)), (eg[9] = tr), (eg[10] = x)) : (x = eg[10]),
        eg[11] !== x ? ((b = { appIds: x }), (eg[11] = x), (eg[12] = b)) : (b = eg[12]))
      let { data: ts, isError: ti, refetch: to } = (0, h.KA)(b)
      if (eg[13] !== ts || eg[14] !== tr) {
        let e
        ;((C = tr.filter(ep)),
          eg[17] !== ts
            ? ((e = (e) => {
                let { connectorId: t } = e
                return ts?.some((e) => e.id === t) === !0
              }),
              (eg[17] = ts),
              (eg[18] = e))
            : (e = eg[18]),
          (P = C.filter(e)),
          (eg[13] = ts),
          (eg[14] = tr),
          (eg[15] = C),
          (eg[16] = P))
      } else ((C = eg[15]), (P = eg[16]))
      let tc = P
      eg[19] !== eF
        ? ((w = () => {
            eF.get(ei) && (e1(eh(eF)), eQ(!0))
          }),
          (eg[19] = eF),
          (eg[20] = w))
        : (w = eg[20])
      let td = w,
        tu = (e) =>
          (0, r.jsx)(
            I.ms.Item,
            {
              disabled: e.disabled,
              leftIcon: e.leftIcon,
              rightText: e.rightText,
              onFocus: e.onIntent,
              onPointerEnter: e.onIntent,
              onPointerDown: e.onIntent,
              onSelect: () => {
                ez.current = e.onSelect
              },
              children: e.label,
            },
            e.key,
          )
      eg[21] !== eD || eg[22] !== eF
        ? ((D = (e) => {
            ;(0, E.startNewConversation)(eF, {
              codexAppMode: "chat",
              prefillPrompt: (0, f.D)(eD, e),
              libraryFileCreation: !0,
              startInSidebar: !0,
            })
          }),
          (eg[21] = eD),
          (eg[22] = eF),
          (eg[23] = D))
        : (D = eg[23])
      let tp = D
      eg[24] !== tp || eg[25] !== eN || eg[26] !== eG
        ? ((G = eN ?? (eG ? ea.bI.filter(eu) : en).map((e) => ({ ...e, onSelect: () => tp(e.key) }))),
          (eg[24] = tp),
          (eg[25] = eN),
          (eg[26] = eG),
          (eg[27] = G))
        : (G = eg[27])
      let tm = G,
        tf = tt
          ? (0, r.jsx)(I.ms.Item, {
              onSelect: () => {
                ez.current = () => ey(eF)
              },
              leftIcon: eG ? (0, r.jsx)(j.b5, { icon: { 16: v.UJ6, 20: v.pYT } }) : (0, r.jsx)(v.pYT, {}),
              children: (0, r.jsx)(p.A, { id: "libraryNext.create.image", defaultMessage: "Image" }),
            })
          : null
      ;(eg[28] === Symbol.for("react.memo_cache_sentinel")
        ? ((B = (0, r.jsx)(e_, { inputRef: eB })), (eg[28] = B))
        : (B = eg[28]),
        eg[29] !== e3?.identity || eg[30] !== e3?.scope || eg[31] !== e6 || eg[32] !== e5 || eg[33] !== eF
          ? ((H = e6 && e3?.identity === e5 && e3?.scope === eF ? (0, r.jsx)(er, { onClose: () => e4(null) }) : null),
            (eg[29] = e3?.identity),
            (eg[30] = e3?.scope),
            (eg[31] = e6),
            (eg[32] = e5),
            (eg[33] = eF),
            (eg[34] = H))
          : (H = eg[34]),
        eg[35] !== eF ? ((q = () => eF.get(M.Vu)), (eg[35] = eF), (eg[36] = q)) : (q = eg[36]))
      let tg = eY ?? void 0
      ;(eg[37] !== e0 ? ((z = (e) => e0.open(e?.id)), (eg[37] = e0), (eg[38] = z)) : (z = eg[38]),
        eg[39] !== eq || eg[40] !== eT
          ? ((W = (e) => {
              ;(e.preventDefault(), (eT ?? eq).current?.focus())
            }),
            (eg[39] = eq),
            (eg[40] = eT),
            (eg[41] = W))
          : (W = eg[41]),
        eg[42] !== eW ||
        eg[43] !== eF.value.accountId ||
        eg[44] !== eF.value.directoryId ||
        eg[45] !== eF.value.userId ||
        eg[46] !== q ||
        eg[47] !== tg ||
        eg[48] !== z ||
        eg[49] !== W
          ? ((Q = (0, r.jsx)(X.CreateLibraryFolderDialog, {
              accountId: eF.value.accountId,
              getAnalyticsContext: q,
              userId: eF.value.userId,
              directoryId: eF.value.directoryId,
              siblingNames: tg,
              open: eW,
              onOpenChange: eQ,
              onCreated: z,
              onCloseAutoFocus: W,
            })),
            (eg[42] = eW),
            (eg[43] = eF.value.accountId),
            (eg[44] = eF.value.directoryId),
            (eg[45] = eF.value.userId),
            (eg[46] = q),
            (eg[47] = tg),
            (eg[48] = z),
            (eg[49] = W),
            (eg[50] = Q))
          : (Q = eg[50]),
        eg[51] !== ek ||
        eg[52] !== ej ||
        eg[53] !== eG ||
        eg[54] !== ex ||
        eg[55] !== eF.value.basePath ||
        eg[56] !== eF.value.spaceHomeFolder ||
        eg[57] !== eq ||
        eg[58] !== eS ||
        eg[59] !== eO
          ? ((Y =
              eS ??
              (0, r.jsx)(J.G, {
                ref: eq,
                size: eG ? "pageAction" : "toolbar",
                disabled: ej,
                uniformAtMobile: ek || eG,
                flatSpace:
                  ("flatSpaceHome" === eO && "/space" === eF.value.basePath) || (eG && eF.value.spaceHomeFolder),
                children: ex,
              })),
            (eg[51] = ek),
            (eg[52] = ej),
            (eg[53] = eG),
            (eg[54] = ex),
            (eg[55] = eF.value.basePath),
            (eg[56] = eF.value.spaceHomeFolder),
            (eg[57] = eq),
            (eg[58] = eS),
            (eg[59] = eO),
            (eg[60] = Y))
          : (Y = eg[60]))
      let th =
          ((ef = Y),
          (0, r.jsxs)(I.Ab, {
            disabled: ej,
            onOpenChange: (e) => {
              if (!e) return
              let t = (e) => tm.some((t) => t.key === e && !t.disabled),
                a = eF.get(M.Vu)
              ;(0, T.yy)(eF, l.fS, {
                sessionId: a.sessionId,
                libraryVariant: a.libraryVariant,
                menuKind: "CHATGPT_FILE_LIBRARY_MENU_KIND_PAGE_MORE",
                availableActionSet: [
                  ...(e2 ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_UPLOAD_FILES"] : []),
                  ...(e8 && e9 ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_NEW_FOLDER"] : []),
                  ...(ta ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_NEW_NOTE"] : []),
                  ...(tt ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_NEW_IMAGE"] : []),
                  ...(null != eC ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_NEW_PAGE"] : []),
                  ...(te && null == eC ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_NEW_DOCUMENT"] : []),
                  ...(te
                    ? [
                        ...(t("spreadsheet") ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_NEW_SPREADSHEET"] : []),
                        ...(t("presentation") ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_NEW_PRESENTATION"] : []),
                      ]
                    : []),
                  ...(te && tc.length > 0 ? ["CHATGPT_FILE_LIBRARY_MENU_ACTION_CONNECT_PLUGIN"] : []),
                ],
              })
            },
            align: "end",
            onCloseAutoFocus: (e) => {
              let t = ez.current
              ;(null != t && ((ez.current = null), e.preventDefault(), t()), eW && e.preventDefault())
            },
            contentClassName: "text-start",
            contentWidth: "menu",
            triggerButton: ef,
            children: [
              void 0 === eE || eE
                ? (0, r.jsx)(I.ms.SectionLabel, {
                    children: (0, r.jsx)(p.A, { id: "libraryNext.create.heading", defaultMessage: "Create new" }),
                  })
                : null,
              te && eL && null != eP
                ? (0, r.jsxs)(r.Fragment, { children: [eP, (0, r.jsx)(I.ms.Separator, {})] })
                : null,
              ta
                ? (0, r.jsx)(I.ms.Item, {
                    onSelect: () => {
                      ez.current = () =>
                        (function (e) {
                          if (!e.get(es)) return
                          let t = e.get(M.Vu)
                          ;((0, M.r7)(e, t, { action: "CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_TAPPED" }),
                            (0, U._Y)(
                              e,
                              e.get(U.vL, { accountId: e.value.accountId, userId: e.value.userId }) ?? {
                                entry: null,
                                noteId: `library-note:${crypto.randomUUID()}`,
                                directoryId: e.value.directoryId,
                                analyticsContext: t,
                              },
                            ))
                        })(eF)
                    },
                    leftIcon: (0, r.jsx)(A.I, { asset: o.g }),
                    children: (0, r.jsx)(p.A, { id: "libraryNext.create.note", defaultMessage: "Note" }),
                  })
                : null,
              te && !eG ? tf : null,
              null != eC ? tu(eC) : null,
              te
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      null == eC
                        ? (0, r.jsx)(I.ms.Item, {
                            onSelect: () => {
                              ez.current = () => tp("document")
                            },
                            leftIcon: (0, r.jsx)(A.I, { asset: o.g }),
                            children: (0, r.jsx)(p.A, {
                              id: "libraryNext.create.document",
                              defaultMessage: "Document",
                            }),
                          })
                        : null,
                      tm.map(tu),
                      eG ? tf : null,
                      eG ? (0, r.jsx)(I.ms.Separator, {}) : null,
                    ],
                  })
                : null,
              e9
                ? (0, r.jsx)(I.ms.Item, {
                    disabled: !e8,
                    onSelect: td,
                    leftIcon: eG ? (0, r.jsx)(j.b5, { icon: { 16: v.efV, 20: v.nex } }) : (0, r.jsx)(v.nex, {}),
                    children: (0, r.jsx)(p.A, { id: "libraryNext.create.folder", defaultMessage: "Folder" }),
                  })
                : null,
              te ? eM : null,
              e9 || te ? (0, r.jsx)(I.ms.Separator, {}) : null,
              te && !eL ? eP : null,
              (0, r.jsx)(I.ms.Item, {
                disabled: !e2,
                onSelect: () => {
                  ;((0, L.tw)(eF, { action: "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_TAPPED" }),
                    eB.current?.click(),
                    (0, L.tw)(eF, { action: "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_SHOWN" }))
                },
                leftIcon: eG ? (0, r.jsx)(j.b5, { icon: { assets: { 16: s.U, 20: i.D } } }) : (0, r.jsx)(v.F5b, {}),
                children: (0, r.jsx)(p.A, { id: "libraryNext.create.uploadMenu", defaultMessage: "Upload files" }),
              }),
              e7
                ? (0, r.jsx)(I.ms.Item, {
                    disabled: !e2,
                    onSelect: () => {
                      ez.current = () => e4({ scope: eF, identity: e5 })
                    },
                    leftIcon: eG ? (0, r.jsx)(j.b5, { icon: { 16: v.MxM, 20: v.vHO } }) : (0, r.jsx)(v.vHO, {}),
                    children: (0, r.jsx)(p.A, { id: "library.prismImport.menu", defaultMessage: "Import from Prism" }),
                  })
                : null,
              te && tc.length > 0
                ? (0, r.jsx)(V, { matchMenuSurface: "flatSpaceHome" === eO, onSelect: () => eV(!0) })
                : null,
            ],
          })),
        ty = null == ts ? C : tc,
        t_ = null == eK && (e$ || eX),
        tx = 0 === tr.length ? "loading" === tn || tl : null == ts && !ti
      eg[61] !== ti || eg[62] !== to || eg[63] !== eF
        ? (($ = () => {
            ti && to()
            let e = eF.get(O.pA),
              t = eF.get(O.ZJ)
            e.isError ? e.refetch().then(() => t.refetch()) : t.isError && t.refetch()
          }),
          (eg[61] = ti),
          (eg[62] = to),
          (eg[63] = eF),
          (eg[64] = $))
        : ($ = eg[64])
      let tb = eX ? `${eJ.pathname}${eJ.search}` : void 0
      return (
        eg[65] !== eX || eg[66] !== eF || eg[67] !== eZ
          ? ((K = (e) => {
              ;(eX && null != e && (0, k.$W)(eF, eF.get(k.NE), "selected", e), eZ(e))
            }),
            (eg[65] = eX),
            (eg[66] = eF),
            (eg[67] = eZ),
            (eg[68] = K))
          : (K = eg[68]),
        eg[69] !== eX || eg[70] !== eJ || eg[71] !== eF || eg[72] !== eV
          ? ((ee = (e) => {
              if ((eV(e), !e && eX)) {
                ;((0, k.$W)(eF, eF.get(k.NE), "dismissed"), eF.set(k.NE, null))
                let e = new URLSearchParams(eJ.search)
                ;(e.delete("library_onboarding"),
                  e.delete("entry_point"),
                  (0, g.oo)(eF, { pathname: eJ.pathname, search: e.toString() ? `?${e}` : "" }, { replace: !0 }))
              }
            }),
            (eg[69] = eX),
            (eg[70] = eJ),
            (eg[71] = eF),
            (eg[72] = eV),
            (eg[73] = ee))
          : (ee = eg[73]),
        eg[74] !== eK ||
        eg[75] !== ti ||
        eg[76] !== ty ||
        eg[77] !== t_ ||
        eg[78] !== tx ||
        eg[79] !== $ ||
        eg[80] !== tb ||
        eg[81] !== K ||
        eg[82] !== ee
          ? ((et = (0, r.jsx)(Z, {
              connectorId: eK,
              connectors: ty,
              pickerOpen: t_,
              providersLoading: tx,
              providersError: ti,
              onRetryProviders: $,
              returnTo: tb,
              onConnectorChange: K,
              onPickerOpenChange: ee,
            })),
            (eg[74] = eK),
            (eg[75] = ti),
            (eg[76] = ty),
            (eg[77] = t_),
            (eg[78] = tx),
            (eg[79] = $),
            (eg[80] = tb),
            (eg[81] = K),
            (eg[82] = ee),
            (eg[83] = et))
          : (et = eg[83]),
        eg[84] !== B || eg[85] !== H || eg[86] !== Q || eg[87] !== th || eg[88] !== et
          ? ((ed = (0, r.jsxs)(r.Fragment, { children: [B, H, Q, th, et] })),
            (eg[84] = B),
            (eg[85] = H),
            (eg[86] = Q),
            (eg[87] = th),
            (eg[88] = et),
            (eg[89] = ed))
          : (ed = eg[89]),
        ed
      )
    }
    function eu(e) {
      return "canvas" !== e.key
    }
    function ep(e) {
      let { state: t } = e
      return "unavailable" !== t
    }
    function em(e) {
      let { connectorId: t } = e
      return t
    }
    function ef() {
      let e,
        t,
        a = (0, n.c)(27),
        l = (0, c.gh)(R.Qy),
        [s, i] = (0, u.useState)(!1),
        o = (0, c.Ul)(s ? ec : null)
      a[0] !== l ? ((e = () => eh(l)), (a[0] = l), (a[1] = e)) : (e = a[1])
      let [d, m] = (0, u.useState)(e),
        f = (0, c.Ul)(eo),
        g = (0, c.Ul)(ei),
        h = (0, c.Ul)(el)
      if ("images" === l.value.tab) {
        let e,
          t,
          n,
          s = !h
        return (
          a[2] !== l ? ((e = () => ey(l)), (a[2] = l), (a[3] = e)) : (e = a[3]),
          a[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, r.jsx)(p.A, { id: "libraryNext.create.imageAction", defaultMessage: "Create image" })),
              (a[4] = t))
            : (t = a[4]),
          a[5] !== s || a[6] !== e
            ? ((n = (0, r.jsx)(b.$, { color: "primary", size: "toolbar", disabled: s, onClick: e, children: t })),
              (a[5] = s),
              (a[6] = e),
              (a[7] = n))
            : (n = a[7]),
          n
        )
      }
      if ("folders" === l.value.tab) {
        let e, t, n, s, c, u
        if (!g) return null
        a[8] !== l ? ((e = () => l.get(M.Vu)), (a[8] = l), (a[9] = e)) : (e = a[9])
        let h = o ?? void 0
        ;(a[10] !== l
          ? ((t = (e) => {
              ;(i(e), e && m(eh(l)))
            }),
            (a[10] = l),
            (a[11] = t))
          : (t = a[11]),
          a[12] !== d ? ((n = (e) => d.open(e?.id)), (a[12] = d), (a[13] = n)) : (n = a[13]))
        let y = !f
        return (
          a[14] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, r.jsx)(p.A, { id: "libraryNext.create.folderAction", defaultMessage: "Create folder" })),
              (a[14] = s))
            : (s = a[14]),
          a[15] !== y
            ? ((c = (0, r.jsx)(b.$, { color: "primary", size: "toolbar", disabled: y, children: s })),
              (a[15] = y),
              (a[16] = c))
            : (c = a[16]),
          a[17] !== l.value.accountId ||
          a[18] !== l.value.directoryId ||
          a[19] !== l.value.userId ||
          a[20] !== e ||
          a[21] !== h ||
          a[22] !== t ||
          a[23] !== n ||
          a[24] !== c
            ? ((u = (0, r.jsx)(X.CreateLibraryFolderDialog, {
                accountId: l.value.accountId,
                getAnalyticsContext: e,
                userId: l.value.userId,
                directoryId: l.value.directoryId,
                siblingNames: h,
                onOpenChange: t,
                onCreated: n,
                children: c,
              })),
              (a[17] = l.value.accountId),
              (a[18] = l.value.directoryId),
              (a[19] = l.value.userId),
              (a[20] = e),
              (a[21] = h),
              (a[22] = t),
              (a[23] = n),
              (a[24] = c),
              (a[25] = u))
            : (u = a[25]),
          u
        )
      }
      return (
        a[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)(ed, {
              label: (0, r.jsx)(p.A, { id: "libraryNext.create.start", defaultMessage: "Start creating" }),
            })),
            (a[26] = t))
          : (t = a[26]),
        t
      )
    }
    function eg(e) {
      let t,
        a,
        l,
        s = (0, n.c)(8),
        { trigger: i, children: o } = e,
        d = void 0 === i ? et : i,
        p = (0, c.gh)(R.Qy),
        m = (0, u.useRef)(null),
        f = (0, c.Ul)(F.wh)
      s[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, r.jsx)(e_, { inputRef: m })), (s[0] = t))
        : (t = s[0])
      let g = !f
      return (
        s[1] !== p
          ? ((a = () => {
              ;((0, L.tw)(p, { action: "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_TAPPED" }),
                m.current?.click(),
                (0, L.tw)(p, { action: "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_SHOWN" }))
            }),
            (s[1] = p),
            (s[2] = a))
          : (a = s[2]),
        s[3] !== d || s[4] !== o || s[5] !== g || s[6] !== a
          ? ((l = (0, r.jsxs)(r.Fragment, { children: [t, (0, r.jsx)(d, { disabled: g, onClick: a, children: o })] })),
            (s[3] = d),
            (s[4] = o),
            (s[5] = g),
            (s[6] = a),
            (s[7] = l))
          : (l = s[7]),
        l
      )
    }
    function eh(e) {
      let t = e.get(g.gM),
        a = e.get(R.g_) ?? (0, R.SE)(e.value)
      return {
        open(r) {
          r &&
            e.get(g.gM) === t &&
            (0, R.zl)(
              e,
              (0, R.SE)({
                basePath: e.value.basePath,
                directoryId: r,
                tab: "all",
                search: "",
                categories: [],
                sources: [],
              }),
              { expectedUrl: a },
            )
        },
      }
    }
    function ey(e) {
      ;(0, E.startNewConversation)(e, {
        codexAppMode: "chat",
        prefillChatGptSystemHints: ["picture_v2"],
        startInSidebar: !0,
      })
    }
    function e_(e) {
      let t,
        a,
        l,
        s,
        i = (0, n.c)(12),
        { inputRef: o } = e,
        d = (0, c.gh)(R.Qy),
        u = (0, m.A)(),
        p = (0, c.Ul)(F.wh)
      i[0] !== o || i[1] !== d
        ? ((t = (e) => {
            if (((o.current = e), null == e)) return
            let t = () => (0, L.tw)(d, { action: "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_CANCELED" })
            return (
              e.addEventListener("cancel", t),
              () => {
                ;(e.removeEventListener("cancel", t), (o.current = null))
              }
            )
          }),
          (i[0] = o),
          (i[1] = d),
          (i[2] = t))
        : (t = i[2])
      let f = !p
      return (
        i[3] !== u
          ? ((a = u.formatMessage({ id: "libraryNext.create.upload", defaultMessage: "Upload files" })),
            (i[3] = u),
            (i[4] = a))
          : (a = i[4]),
        i[5] !== d
          ? ((l = (e) => {
              let t = Array.from(e.target.files ?? [])
              ;((e.target.value = ""), (0, L.ez)(d, t, "CHATGPT_FILE_SELECTION_SOURCE_MOUSE"))
            }),
            (i[5] = d),
            (i[6] = l))
          : (l = i[6]),
        i[7] !== t || i[8] !== f || i[9] !== a || i[10] !== l
          ? ((s = (0, r.jsx)("input", {
              ref: t,
              className: "hidden",
              type: "file",
              disabled: f,
              multiple: !0,
              "aria-label": a,
              onChange: l,
            })),
            (i[7] = t),
            (i[8] = f),
            (i[9] = a),
            (i[10] = l),
            (i[11] = s))
          : (s = i[11]),
        s
      )
    }
  },
  RuO6(e, t, a) {
    var r = a("cIap"),
      n = a("DtMJ"),
      l = a("UxLW"),
      s = a("v2mk")
    a.d(
      t,
      {},
      {
        c: function (e) {
          if (null == e) return null
          let t = (0, l.AG)(e),
            a = (0, r.YO)(e)
          return null == t ||
            (0, s.E)(t, "unknown", "onedrive", "imanage") ||
            null == a ||
            ("root" !== a.kind && "folder" !== a.kind) ||
            ("sharepoint" === t && !(0, r.lR)(e)) ||
            ("google_drive" === t && "root" === a.kind && null == a.encodedAccountKey) ||
            ("box" === t && "folder" === a.kind && !/^[1-9][0-9]*$/u.test(a.nativeId ?? "")) ||
            ("dropbox" === t && "folder" === a.kind && !/^id:[A-Za-z0-9_:-]+$/u.test(a.nativeId ?? ""))
            ? null
            : { provider: t, uploadSource: n.ju[t] }
        },
      },
    )
  },
  Irpi(e, t, a) {
    var r = a("alUj"),
      n = a("Uokk"),
      l = a("UxN3"),
      s = a("wFSR"),
      i = a("uTet")
    let o = { key: "page", leftIcon: (0, r.jsx)(l.b5, { icon: i.f0.page }), label: (0, r.jsx)(n.A, { ...i._J.page }) },
      c = [d("presentation"), d("spreadsheet"), d("canvas")]
    function d(e) {
      let t = s.OH[e]
      return {
        key: e,
        documentType: t,
        leftIcon: (0, r.jsx)(l.b5, { icon: i.f0[t] }),
        label: (0, r.jsx)(n.A, { ...i._J[t] }),
      }
    }
    a.d(
      t,
      {},
      {
        Eu: o,
        bI: c,
        s2: function (e, t, a) {
          return c.flatMap(({ documentType: l, ...s }) => {
            let i = e.includes(l)
            return "canvas" !== s.key || i
              ? [
                  {
                    ...s,
                    disabled: t || !i,
                    rightText: i
                      ? void 0
                      : (0, r.jsx)(n.A, { id: "space.create.comingSoon", defaultMessage: "Coming soon" }),
                    onSelect: () => a(l),
                  },
                ]
              : []
          })
        },
      },
    )
  },
  an5b(e, t, a) {
    var r = a("fo2r"),
      n = a("pDRe"),
      l = a("uc7r"),
      s = a("SPnB"),
      i = a("OWtl"),
      o = a("OMIV"),
      c = a("LjYy"),
      d = a("ncAw")
    let u = (0, r.un)(i.u, ({ get: e }) => {
        let t = e(s.m0)
        if ("allowed" !== t.status || !("plan" in t) || t.plan === c.x.FREE || t.plan === c.x.FREE_WORKSPACE) return []
        let a = []
        return (
          t.plan !== c.x.GO &&
            e(o.JW, "3001618585") &&
            !e(o.JW, "chatgpt-library-google-drive-entrypoints-killswitch") &&
            a.push("google_drive"),
          e(o.JW, "3224986812") && a.push("box"),
          e(o.JW, "2060455659") && a.push("dropbox"),
          (e(o.JW, "523386142") || e(o.JW, "3583034603")) && a.push("sharepoint"),
          a
        )
      }),
      p = (0, r.RD)(i.u, ({ get: e }) =>
        (0, n.ps)({
          productSku: "CONNECTOR_SETTING",
          userId: e(s.chatGptAuthenticatedUserId$),
          accountId: e(s.chatGptAuthenticatedAccountId$),
          appIds: e(u).map(d.zk),
          enabled: e(u).length > 0,
        }),
      ),
      m = (0, r.RD)(i.u, ({ get: e }) => ({
        ...(0, l.dZ)({
          accountId: e(s.chatGptAuthenticatedAccountId$),
          productSku: "CONNECTOR_SETTING",
          userId: e(s.chatGptAuthenticatedUserId$),
        }),
        enabled:
          null != e(s.chatGptAuthenticatedAccountId$) && null != e(s.chatGptAuthenticatedUserId$) && e(u).length > 0,
        refetchOnWindowFocus: "always",
      })),
      f = (0, r.un)(i.u, ({ get: e }) => {
        let t = e(u),
          a = e(p),
          r = e(m)
        return t.map((e) => {
          let t = (0, d.zk)(e),
            n = r.data?.filter((e) => e.connector_id === t)
          return {
            provider: e,
            connectorId: t,
            state: (function ({ availability: e, links: t, availabilityError: a, linksError: r }) {
              if (void 0 === e) return a ? "error" : "loading"
              if (!e?.available || "DISABLED_BY_ADMIN" === e.status) return "unavailable"
              if (void 0 === t) return r ? "error" : "loading"
              let n = t.filter((e) => "DISABLED_BY_ADMIN" !== e.connector_status && null == e.unavailable_reason)
              return n.some((e) => "ACTIVE" === e.auth_status)
                ? "connected"
                : e.installed || e.can_install
                  ? n.some((e) => "REAUTH_REQUIRED" === e.auth_status)
                    ? "reconnectable"
                    : 0 === t.length
                      ? "connectable"
                      : "unavailable"
                  : "unavailable"
            })({
              availability: void 0 === a.data ? void 0 : (a.data.find((e) => e.id === t) ?? null),
              links: n,
              availabilityError: a.isError,
              linksError: r.isError,
            }),
          }
        })
      })
    a.d(t, {}, { ZJ: p, iV: f, in: u, pA: m })
  },
  MuZX(e, t, a) {
    var r = a("yyMR"),
      n = a("ASxG"),
      l = a("SPnB"),
      s = a("T8X0"),
      i = a("yGJW"),
      o = a("Nwp9")
    let c = n.Ikc({
        accountId: n.YjP(),
        journeyId: n.YjP(),
        productExperience: n.k5n(["chat", "work"]),
        pickerShown: n.zMY().optional(),
      }),
      d = (0, o.m3)("library-provider-onboarding-journey", null, {
        coerceStoredValue: (e) => c.safeParse(e).data ?? null,
      })
    a.d(
      t,
      {},
      {
        $W: function (e, t, a, n) {
          if (null == t || e.get(l.chatGptAuthenticatedAccountId$) !== t.accountId) return
          if ("shown" === a) {
            if (t.pickerShown) return
            e.set(d, { ...t, pickerShown: !0 })
          }
          let s = "entrypoint" === a ? "entrypoint" : "picker"
          ;(null != n && (s = "provider"),
            (0, i.yy)(e, r.fQ, {
              flowCorrelationId: t.journeyId,
              referrer: `library_onboarding/home_beacon/provider_picker/${s}`,
              origin: "CHATGPT_CONNECTOR_AUTH_ORIGIN_PLUGINS",
              productExperience: t.productExperience,
              stage: {
                entrypoint: "CHATGPT_CONNECTOR_AUTH_STAGE_ACTION_CLICKED",
                shown: "CHATGPT_CONNECTOR_AUTH_STAGE_RENDERED",
                dismissed: "CHATGPT_CONNECTOR_AUTH_STAGE_CANCELLED",
                selected: "CHATGPT_CONNECTOR_AUTH_STAGE_START_REQUESTED",
              }[a],
              surface: "picker" === s ? "CHATGPT_CONNECTOR_AUTH_SURFACE_LINKING_SHEET" : void 0,
              connectorId: n,
            }))
        },
        NE: d,
        d$: function (e, t) {
          return {
            accountId: t,
            journeyId: crypto.randomUUID(),
            productExperience: "work" === e.get(s.uI) ? "work" : "chat",
          }
        },
      },
    )
  },
  JAoj(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      l = a("on57"),
      s = a("UfjI")
    a.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            a,
            i = (0, n.c)(7),
            { providers: o, matchMenuSurface: c } = e,
            d = void 0 !== c && c
          if (i[0] !== d || i[1] !== o) {
            let e
            ;(i[3] !== d
              ? ((e = (e, t) =>
                  (0, r.jsx)(
                    "span",
                    {
                      className: (0, l.A)("relative flex shrink-0 items-center justify-center", {
                        "z-[3] size-[27.212px]": 0 === t,
                        "z-[2] size-5.5": 1 === t,
                        "z-[1] size-[27.212px]": 2 === t,
                      }),
                      children: (0, r.jsx)("span", {
                        className: (0, l.A)(
                          "flex size-5.5 items-center justify-center overflow-hidden rounded-lg border-[0.5px] border-subtle bg-surface",
                          {
                            "dark:border-default dark:bg-surface-elevated-secondary/90": d,
                            "-rotate-16 rtl:rotate-16": 0 === t,
                            "rotate-16 rtl:-rotate-16": 2 === t,
                          },
                        ),
                        children: (0, r.jsx)(s._, { provider: e, size: "menuStack" }),
                      }),
                    },
                    e,
                  )),
                (i[3] = d),
                (i[4] = e))
              : (e = i[4]),
              (t = o.slice(0, 3).map(e)),
              (i[0] = d),
              (i[1] = o),
              (i[2] = t))
          } else t = i[2]
          return (
            i[5] !== t
              ? ((a = (0, r.jsx)("span", {
                  "aria-hidden": "true",
                  className: "isolate flex h-5 shrink-0 items-center -space-x-2.5 rtl:space-x-reverse",
                  children: t,
                })),
                (i[5] = t),
                (i[6] = a))
              : (a = i[6]),
            a
          )
        },
      },
    )
  },
  UfjI(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      l = a("oAFH"),
      s = a("KvHo"),
      i = a("yszI"),
      o = a("vjAu"),
      c = a("rfXw"),
      d = a("fo2r"),
      u = a("VsZQ"),
      p = a("Uokk"),
      m = a("ygO2"),
      f = a("MrQ5"),
      g = a("HOLv"),
      h = a("bVeK"),
      y = a("UxN3"),
      _ = a("Sjs3"),
      x = a("Bx9q"),
      b = a("M1tq"),
      I = a("O8Pw"),
      A = a("UxLW"),
      v = a("WzqN"),
      C = a("Ui6L"),
      j = a("CSI0")
    function E(e) {
      return { id: e, provider: e }
    }
    function S(e) {
      let t,
        a = (0, n.c)(27),
        { provider: d, size: u } = e,
        p = void 0 === u ? "default" : u
      a[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = {
            badge: "icon-xxs",
            cardBadge: "size-4",
            secondary: "icon-2xs",
            leading: "icon-leading",
            default: "icon-base",
            menuStack: "size-3.5",
            picker: "size-6",
          }),
          (a[0] = t))
        : (t = a[0])
      let m = t[p]
      switch (d) {
        case "box": {
          let e
          return (
            a[1] !== m
              ? ((e = (0, r.jsx)(_.A, { "aria-hidden": !0, className: m })), (a[1] = m), (a[2] = e))
              : (e = a[2]),
            e
          )
        }
        case "dropbox": {
          let e
          return (
            a[3] !== m
              ? ((e = (0, r.jsx)(x.A, { "aria-hidden": !0, className: m })), (a[3] = m), (a[4] = e))
              : (e = a[4]),
            e
          )
        }
        case "google_drive": {
          let e
          return (
            a[5] !== m
              ? ((e = (0, r.jsx)(b.A, { "aria-hidden": !0, className: m })), (a[5] = m), (a[6] = e))
              : (e = a[6]),
            e
          )
        }
        case "sharepoint":
          switch (p) {
            case "leading": {
              let e
              return (
                a[7] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(y.b5, { icon: { 16: h.HBt, 20: h.k3d } })), (a[7] = e))
                  : (e = a[7]),
                e
              )
            }
            case "badge": {
              let e
              return (
                a[8] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(h.t2R, {})), (a[8] = e))
                  : (e = a[8]),
                e
              )
            }
            case "cardBadge": {
              let e
              return (
                a[9] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(h.HBt, {})), (a[9] = e))
                  : (e = a[9]),
                e
              )
            }
            case "secondary": {
              let e
              return (
                a[10] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(y.bF, {
                      "aria-hidden": !0,
                      icon16: h.HBt,
                      legacyIcon: c.default,
                      legacyClassName: "icon-2xs fill-none",
                    })),
                    (a[10] = e))
                  : (e = a[10]),
                e
              )
            }
            case "menuStack": {
              let e
              return (
                a[11] !== m ? ((e = (0, r.jsx)(h.HBt, { className: m })), (a[11] = m), (a[12] = e)) : (e = a[12]),
                e
              )
            }
            case "picker": {
              let e
              return (
                a[13] !== m ? ((e = (0, r.jsx)(h.k3d, { className: m })), (a[13] = m), (a[14] = e)) : (e = a[14]),
                e
              )
            }
            case "default": {
              let e
              return (
                a[15] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(h.k3d, {})), (a[15] = e))
                  : (e = a[15]),
                e
              )
            }
          }
        case "onedrive": {
          let e, t
          if ("leading" === p) {
            let e
            return (
              a[16] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, r.jsx)(y.b5, { icon: { assets: { 16: s.o, 20: i.l } } })), (a[16] = e))
                : (e = a[16]),
              e
            )
          }
          a[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = { badge: l.o, cardBadge: s.o, secondary: s.o, default: i.l, menuStack: s.o, picker: o.Z }),
              (a[17] = e))
            : (e = a[17])
          let n = e[p]
          return (a[18] !== n ? ((t = (0, r.jsx)(g.I, { asset: n })), (a[18] = n), (a[19] = t)) : (t = a[19]), t)
        }
        case "imanage":
          switch (p) {
            case "leading": {
              let e
              return (
                a[20] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(y.b5, { icon: { 16: h.Wq_, 20: h.rFX } })), (a[20] = e))
                  : (e = a[20]),
                e
              )
            }
            case "badge": {
              let e
              return (
                a[21] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(h.IRw, {})), (a[21] = e))
                  : (e = a[21]),
                e
              )
            }
            case "cardBadge":
            case "secondary":
            case "menuStack": {
              let e
              return (
                a[22] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(h.Wq_, {})), (a[22] = e))
                  : (e = a[22]),
                e
              )
            }
            case "picker": {
              let e
              return (
                a[23] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(h.Xvv, {})), (a[23] = e))
                  : (e = a[23]),
                e
              )
            }
            case "default": {
              let e
              return (
                a[24] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(h.rFX, {})), (a[24] = e))
                  : (e = a[24]),
                e
              )
            }
          }
        case "native":
        case "unknown": {
          let e
          return (
            a[25] !== m
              ? ((e = (0, r.jsx)(j.A, { "aria-hidden": !0, className: m })), (a[25] = m), (a[26] = e))
              : (e = a[26]),
            e
          )
        }
      }
    }
    function T(e) {
      let t,
        a,
        l = (0, n.c)(15),
        { option: s, accountNumber: i } = e,
        o = (0, u.A)()
      if (null == s.externalAccountKey || "native" === s.provider) {
        let e, t
        return (
          l[0] !== o || l[1] !== s.provider
            ? ((e = (0, C.Y)(o, s.provider)), (l[0] = o), (l[1] = s.provider), (l[2] = e))
            : (e = l[2]),
          l[3] !== e ? ((t = (0, r.jsx)(r.Fragment, { children: e })), (l[3] = e), (l[4] = t)) : (t = l[4]),
          t
        )
      }
      if (null == s.accountLabel) {
        let e, t
        return (
          l[5] !== s.provider ? ((e = (0, A.IN)(s.provider)), (l[5] = s.provider), (l[6] = e)) : (e = l[6]),
          l[7] !== i || l[8] !== e
            ? ((t = (0, r.jsx)(p.A, {
                id: "libraryPicker.sources.unnamedAccount",
                defaultMessage: "{provider} \xb7 Account {number}",
                values: { provider: e, number: i },
              })),
              (l[7] = i),
              (l[8] = e),
              (l[9] = t))
            : (t = l[9]),
          t
        )
      }
      return (
        l[10] !== s.provider ? ((t = (0, A.IN)(s.provider)), (l[10] = s.provider), (l[11] = t)) : (t = l[11]),
        l[12] !== s.accountLabel || l[13] !== t
          ? ((a = (0, r.jsx)(p.A, {
              id: "libraryPicker.sources.namedAccount",
              defaultMessage: "{provider} \xb7 {account}",
              values: { provider: t, account: s.accountLabel },
            })),
            (l[12] = s.accountLabel),
            (l[13] = t),
            (l[14] = a))
          : (a = l[14]),
        a
      )
    }
    a.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            a,
            l,
            s,
            i,
            o,
            c,
            g,
            y,
            _,
            x,
            b,
            A,
            C,
            j = (0, n.c)(49),
            {
              availableProviders: N,
              availableProviderOptions: M,
              disabled: P,
              selectedProviders: w,
              selectedProviderOptionIds: R,
              onCheckedChange: O,
              onOptionCheckedChange: k,
              onOpen: U,
            } = e,
            L = (0, I.Tq)(),
            F = (0, u.A)(),
            D = (0, d.Ul)(v.y)
          if (
            (j[0] !== M || j[1] !== N ? ((t = M ?? N.map(E)), (j[0] = M), (j[1] = N), (j[2] = t)) : (t = j[2]),
            j[3] !== N ||
              j[4] !== P ||
              j[5] !== D ||
              j[6] !== F ||
              j[7] !== L ||
              j[8] !== O ||
              j[9] !== U ||
              j[10] !== k ||
              j[11] !== R ||
              j[12] !== w ||
              j[13] !== t)
          ) {
            let e, n, d
            j[25] !== D ? ((e = (e) => !D.has(e.provider)), (j[25] = D), (j[26] = e)) : (e = j[26])
            let u = t.filter(e),
              I = (R ?? w).filter((e) => u.some((t) => t.id === e))
            ;((a = f.Ab),
              (c = "end"),
              (g = "wide"),
              (y = "menu"),
              (_ = P),
              (x = "large"),
              (b = "chatgpt"),
              (l = (e) => {
                e &&
                  !P &&
                  U?.(
                    N.filter(
                      (e) => !D.has(e) && u.some((t) => t.provider === e && (!I.includes(t.id) || I.length > 1)),
                    ),
                  )
              }),
              j[27] !== F || j[28] !== L
                ? ((n = L
                    ? F.formatMessage({
                        id: "libraryPicker.sources.ariaLabel.space",
                        defaultMessage: "Filter Space sources",
                      })
                    : F.formatMessage({
                        id: "libraryPicker.sources.ariaLabel",
                        defaultMessage: "Filter Library sources",
                      })),
                  (j[27] = F),
                  (j[28] = L),
                  (j[29] = n))
                : (n = j[29]),
              j[30] === Symbol.for("react.memo_cache_sentinel")
                ? ((d = (0, r.jsx)(h.IR, {})), (j[30] = d))
                : (d = j[30]),
              j[31] !== P || j[32] !== n
                ? ((s = (0, r.jsx)(m.$, {
                    "aria-label": n,
                    color: "ghost",
                    disabled: P,
                    radius: "full",
                    size: "inputIcon",
                    type: "button",
                    children: d,
                  })),
                  (j[31] = P),
                  (j[32] = n),
                  (j[33] = s))
                : (s = j[33]),
              j[34] === Symbol.for("react.memo_cache_sentinel")
                ? ((i = (0, r.jsx)(f.ms.SectionLabel, {
                    children: (0, r.jsx)(p.A, { id: "libraryPicker.sources.label", defaultMessage: "Sources" }),
                  })),
                  (j[34] = i))
                : (i = j[34]),
              (o = u.map((e) => {
                let { provider: t } = e,
                  a = I.includes(e.id)
                return (0, r.jsx)(
                  f.ms.CheckboxItem,
                  {
                    checked: a,
                    disabled: P || (a && 1 === I.length),
                    indicator: "switch",
                    leftIcon: (0, r.jsx)(S, { provider: t }),
                    onCheckedChange: (a) => (null == k ? O(t, !0 === a) : k(e, !0 === a)),
                    children: (0, r.jsx)(T, {
                      option: e,
                      accountNumber: u.filter((e) => e.provider === t).indexOf(e) + 1,
                    }),
                  },
                  e.id,
                )
              })),
              (j[3] = N),
              (j[4] = P),
              (j[5] = D),
              (j[6] = F),
              (j[7] = L),
              (j[8] = O),
              (j[9] = U),
              (j[10] = k),
              (j[11] = R),
              (j[12] = w),
              (j[13] = t),
              (j[14] = a),
              (j[15] = l),
              (j[16] = s),
              (j[17] = i),
              (j[18] = o),
              (j[19] = c),
              (j[20] = g),
              (j[21] = y),
              (j[22] = _),
              (j[23] = x),
              (j[24] = b))
          } else
            ((a = j[14]),
              (l = j[15]),
              (s = j[16]),
              (i = j[17]),
              (o = j[18]),
              (c = j[19]),
              (g = j[20]),
              (y = j[21]),
              (_ = j[22]),
              (x = j[23]),
              (b = j[24]))
          return (
            j[35] !== i || j[36] !== o
              ? ((A = (0, r.jsxs)("div", { children: [i, o] })), (j[35] = i), (j[36] = o), (j[37] = A))
              : (A = j[37]),
            j[38] !== a ||
            j[39] !== l ||
            j[40] !== s ||
            j[41] !== A ||
            j[42] !== c ||
            j[43] !== g ||
            j[44] !== y ||
            j[45] !== _ ||
            j[46] !== x ||
            j[47] !== b
              ? ((C = (0, r.jsx)(a, {
                  align: c,
                  contentMaxWidth: g,
                  contentWidth: y,
                  disabled: _,
                  size: x,
                  surface: b,
                  onOpenChange: l,
                  triggerButton: s,
                  children: A,
                })),
                (j[38] = a),
                (j[39] = l),
                (j[40] = s),
                (j[41] = A),
                (j[42] = c),
                (j[43] = g),
                (j[44] = y),
                (j[45] = _),
                (j[46] = x),
                (j[47] = b),
                (j[48] = C))
              : (C = j[48]),
            C
          )
        },
        _: S,
      },
    )
  },
  dRol(e, t, a) {
    a.d(t, { o$: () => w, tw: () => R, $x: () => P, ez: () => M })
    var r = a("GDku"),
      n = a("dSuP"),
      l = a("CpsU"),
      s = a.n(l),
      i = a("Bl5Q"),
      o = a("H5Qk"),
      c = a("E8Sp"),
      d = a("SPnB"),
      u = a("AOHi"),
      p = a("AUdp"),
      m = a("nq4I"),
      f = a("svjy"),
      g = a("O8Pw"),
      h = a("yGJW"),
      y = a("OMIV"),
      _ = a("AzgD"),
      x = a("fvOC"),
      b = a("VDGE"),
      I = a("RuO6"),
      A = a("cGrE"),
      v = a("jU86"),
      C = a("vq5I"),
      j = a("jgEm")
    a("lKJY")
    var E = a("ASxG"),
      S = a("Kwur")
    let T = E.Ikc({ file_id: E.YjP() })
    var N = a("vGxR")
    async function M(e, t, a) {
      if (0 === t.length || !e.get(N.wh)) return
      let n = e.get(A.Vu)
      R(e, { action: "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_FILE_SELECTED" }, n)
      let l = e.value.directoryId,
        o = e.value.basePath,
        u = e.get(v.g_) ?? (0, v.SE)(e.value),
        m = (0, I.c)(l),
        { pathname: f, search: g } = e.get(c.gM),
        { accountId: h, userId: _ } = e.value,
        x = () => e.get(d.chatGptAuthenticatedAccountId$) === h && e.get(d.chatGptAuthenticatedUserId$) === (_ ?? null)
      e.set(N.eS, !0)
      try {
        let _
        if (!x()) return
        let b = t.map((e) => ({
          id: crypto.randomUUID(),
          fileName: e.name,
          file: e,
          selectionSource: a,
          directoryId: l,
          originBasePath: o,
          status: "queued",
          progress: 0,
        }))
        e.set(N.yh, (e) => [...b, ...e])
        let I = b.length,
          A = async (t, a) => {
            let r = await L(e, t, o, x, a)
            I--
            let n = e.get(c.gM)
            return (
              !(
                null != r.nativeAttachment &&
                x() &&
                n.pathname === f &&
                n.search === g &&
                (function (e, t) {
                  let a = e.get(v.sp),
                    { directoryId: r } = a
                  if (
                    null == t.libraryFileId ||
                    (null == r && "all" !== a.tab) ||
                    "images" === a.tab ||
                    "recent" === a.tab ||
                    a.search ||
                    a.deleted ||
                    a.categories.length > 0 ||
                    e.value.sources.length > 0 ||
                    null != a.slidesCollection ||
                    null != a.allowlistIds ||
                    !a.includeLibraryFiles ||
                    !a.providers.includes("native")
                  )
                    return !1
                  if (null != r) {
                    let t = e.query.getData(v.rQ)?.items.find((e) => e.id === r)
                    if (t?.access_kind !== "owned") return !1
                  }
                  let n = e.queryClient
                    .getQueryCache()
                    .find({ queryKey: e.query.getOptions(v.i3).queryKey, exact: !0, type: "active" })
                  if (n?.state.status !== "success" || n.state.isInvalidated) return !1
                  let l = e.query.getData(v.i3),
                    s = (e) => "node" in e && "directory" === e.node.kind,
                    i = l?.pages.find(
                      (e) => !e.isAccountChooser && (null == e.cursor || !(e.results ?? e.items).every(s)),
                    )
                  if (null == l || null == i) return !1
                  if (
                    (n.cancel({ revert: !0 }),
                    l.pages.some((e) => e.items.some(({ node: e }) => e.id === t.libraryFileId)))
                  )
                    return !0
                  let o = {
                    node: {
                      id: t.libraryFileId,
                      file_id: t.id,
                      kind: "file",
                      access_kind: "owned",
                      name: t.name,
                      mime_type: t.mimeType,
                      file_size_bytes: t.size,
                      parent_directory_id: r,
                      updated_at: new Date().toISOString(),
                    },
                  }
                  function c(e) {
                    let t = e.findLastIndex(s) + 1
                    return [...e.slice(0, t), o, ...e.slice(t)]
                  }
                  return (
                    e.query.setData(v.i3, {
                      ...l,
                      pages: l.pages.map((e) =>
                        e === i ? { ...e, items: c(e.items), results: e.results && c(e.results) } : e,
                      ),
                    }),
                    !0
                  )
                })(e, r.nativeAttachment)
              ) &&
                I > 0 &&
                "failed" !== r.status &&
                U(e, l),
              r
            )
          },
          C = e.get(d.o8),
          E =
            null != C && b.length > 1 && null == m
              ? (function (e) {
                  let t = e.get(N.Kt)
                  if (t?.access_kind == null || t.is_root) return null
                  let a = (0, j.P1)(t.id)
                  return "owned" === t.access_kind
                    ? a && e.get(y.JW, "3586164449")
                      ? "/files/process_library_upload_batch"
                      : null
                    : "shared" === t.access_kind &&
                        !0 === t.can_upload_files &&
                        (a || (0, j.A0)(t.id)?.some(j.P1)) &&
                        e.get(y.JW, "1644422161")
                      ? "/files/process_shared_library_upload_batch"
                      : null
                })(e)
              : null
        if (null != C && null != E) {
          let t = s()(b, 5)
          _ = (
            await (0, i.Ay)(
              t,
              (t) =>
                O(e, t.length, () =>
                  (async function (e, t, a, r, n) {
                    let l = [],
                      s = t.length,
                      i = () => {
                        0 == --s &&
                          (function (e, t, a, r) {
                            let n = t.filter((e) => !e.signal?.aborted)
                            if (0 === n.length) return
                            let l = (e) => {
                              for (let t of n) t.reject(e)
                            }
                            try {
                              if (!r()) throw Error("Upload account changed")
                              let t = new Map(n.map((e) => [e.request.file_id, e]))
                              for (let e of n) e.start()
                              let s = n.map(({ request: e }) => e)
                              S.Request.streamPost(e, {
                                format: "ndjson",
                                expectedIdentity: a,
                                body: JSON.stringify(s),
                                onResponse: (e) => n.forEach(({ handlers: t }) => t.onResponse(e)),
                                onError: (e) => n.forEach(({ handlers: t }) => t.onError(e)),
                                onComplete: (e) => n.forEach(({ handlers: t }) => t.onComplete(e)),
                                onEvent: (e) => {
                                  let a = T.safeParse(e.data),
                                    r = a.success ? t.get(a.data.file_id) : void 0
                                  null == r ? l(new p.x1()) : r.handlers.onEvent(e)
                                },
                              })
                            } catch (e) {
                              l(e instanceof Error ? e : new p.x1())
                            }
                          })(e, l, a, r)
                      }
                    return Promise.all(
                      t.map(async (e) => {
                        let t = !1
                        try {
                          return await n(e, (e) => {
                            ;((t = !0), l.push(e), i())
                          })
                        } finally {
                          t || i()
                        }
                      }),
                    )
                  })(E, t, { accountId: h, userId: C }, x, A),
                ),
              { concurrency: 1 },
            )
          ).flat()
        } else _ = await (0, i.Ay)(b, (t) => O(e, 1, () => A(t)), { concurrency: 5 })
        let M = _.filter((e) => "success" === e.status).length,
          P = _.flatMap((e) => (null == e.libraryFileId ? [] : [e.libraryFileId])),
          w = "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_UPLOAD_PARTIAL"
        ;(M === t.length
          ? (w = "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_UPLOAD_SUCCEEDED")
          : 0 === M && (w = "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_UPLOAD_FAILED"),
          R(
            e,
            {
              action: w,
              libraryFileIds: P.length > 0 && JSON.stringify({ libraryFileIds: P }).length <= 2e3 ? P : void 0,
              error:
                _.find((e) => "success" !== e.status)?.error ??
                (M === t.length
                  ? void 0
                  : { type: "CHATGPT_FILE_LIBRARY_ERROR_TYPE_INVALID_RESPONSE", code: "upload_failed" }),
            },
            n,
          ),
          _.some((e) => "failed" !== e.status) && U(e))
        let k = t
            .filter((e, t) => _[t]?.status === "success")
            .map((e) => (0, r.Ze)({ fileName: e.name, mimeType: e.type })),
          F = k.every((e) => e.isImageLike),
          D = e.value.categories.filter(
            (t) =>
              1 === e.value.categories.length &&
              k.every(
                (e) =>
                  ("images" === t && e.isImageLike) ||
                  ("presentations" === t && "ppt" === e.iconKey) ||
                  ("spreadsheets" === t && ("sheet" === e.key || "csv" === e.key)),
              ),
          )
        M > 0 &&
          !(e.value.imageSourceTabs && F) &&
          x() &&
          e.get(c.gM).pathname === f &&
          e.get(c.gM).search === g &&
          (0, v.zl)(
            e,
            (0, v.SE)({
              ...e.value,
              basePath: "/space/sites" === o ? "/space" : o,
              tab: "all",
              directoryId: l,
              search: "",
              categories: D,
              slidesCollection: null != e.value.slidesCollection && "presentations" === D[0] ? "owned" : void 0,
              sources: [],
            }),
            { expectedUrl: u },
          )
      } finally {
        e.set(N.eS, !1)
      }
    }
    async function P(e, t) {
      let a = e.get(N.yh).find((e) => e.id === t)
      if (a?.status !== "failed" || !a.retryable || null == a.file) return
      let { accountId: r, userId: n } = e.value
      e.set(N.yh, (e) => e.map((e) => (e.id === t ? { ...e, status: "queued" } : e)))
      let l = "/space"
      ;("originBasePath" in a && "string" == typeof a.originBasePath
        ? (l = a.originBasePath)
        : e.get(c.gM).pathname?.startsWith("/library") && (l = "/library"),
        "failed" !==
          (
            await O(e, 1, () =>
              L(
                e,
                a,
                l,
                () =>
                  e.get(d.chatGptAuthenticatedAccountId$) === r && e.get(d.chatGptAuthenticatedUserId$) === (n ?? null),
              ),
            )
          ).status && U(e))
    }
    function w(e, t) {
      e.set(N.yh, (e) =>
        (0, _.Z)(e, (e) =>
          null != t ? e.id !== t || "failed" !== e.status : "failed" !== e.status && "success" !== e.status,
        ),
      )
    }
    function R(e, t, a = e.get(A.Vu)) {
      ;(0, h.yy)(e, n.QD, {
        ...t,
        sessionId: a.sessionId,
        libraryVariant: a.libraryVariant,
        destinationProvider: (0, C.Pw)(e.value.directoryId),
      })
    }
    async function O(e, t, a) {
      let r = 5 - t
      for (; e.get(N.MU) > r;) await e.when((e) => e.get(N.MU) <= r)
      e.set(N.MU, (e) => e + t)
      try {
        return await a()
      } finally {
        e.set(N.MU, (e) => e - t)
      }
    }
    function k(e, t) {
      return ["library-api", e.value.accountId, e.value.userId ?? null, "browse", { directoryId: t }]
    }
    function U(e, t) {
      let { accountId: a, userId: r } = e.value,
        n = void 0 === t ? ["library-api", a] : k(e, t),
        l = e.get(d.chatGptAuthenticatedAccountId$) === a && e.get(d.chatGptAuthenticatedUserId$) === (r ?? null)
      ;(0, x.q)(e.queryClient, { queryKey: n, refetchType: l ? "active" : "none" }, { cancelRefetch: !1 }).catch(
        () => void 0,
      )
    }
    async function L(e, t, a, r, n) {
      let l,
        s = t.file
      if (null == s) return { status: "failed" }
      let i = e.get(f.g),
        o = (0, I.c)(t.directoryId),
        c = (a) =>
          e.set(N.yh, (e) =>
            (0, _.R)(e, (e) => {
              if (e.id !== t.id) return e
              for (let t in a)
                if (Object.hasOwn(a, t) && (!Object.hasOwn(e, t) || Reflect.get(e, t) !== Reflect.get(a, t)))
                  return { ...e, ...a }
              return e
            }),
          )
      if (s.name.trim().startsWith(".") || s.size > p.ZM)
        return (
          c({
            status: "failed",
            retryable: !1,
            file: void 0,
            errorMessage: s.name.trim().startsWith(".")
              ? i.formatMessage({
                  id: "libraryNext.upload.hiddenName",
                  defaultMessage: 'File names cannot start with "."',
                })
              : i.formatMessage({
                  id: "libraryNext.upload.tooLarge",
                  defaultMessage: "This file is too large to upload. Try a smaller file",
                }),
          }),
          { status: "failed" }
        )
      for (let d = 0; d <= 2; d += 1) {
        if (!r()) {
          c({ status: "failed", retryable: !1, file: void 0, errorMessage: i.formatMessage(F.accountChanged) })
          break
        }
        c({ status: "uploading", progress: 0, errorMessage: void 0, retryable: void 0 })
        let f = !1,
          h = l?.signal ?? new AbortController().signal,
          y =
            l?.eventLogger ??
            (0, m.Px)(e, {
              attemptId: crypto.randomUUID(),
              conversationId: void 0,
              file: s,
              selectionSource: t.selectionSource,
              hasClientPreparation: !1,
              isTemporaryChat: !1,
              signal: h,
            })
        try {
          let a =
            l?.attachment ??
            (await (0, p.uploadChatGptConversationFile)(e, s, {
              ...(null == o
                ? { directoryId: t.directoryId, libraryPersistenceMode: "required", storeInLibrary: !0 }
                : { externalLibraryUploadSource: o.uploadSource, preserveOriginalImage: !0, storeInLibrary: !1 }),
              uploadPurpose: "library",
              batchProcessing: n,
              eventLogger: y,
              signal: h,
              beforeRequest: () => {
                if (!r()) throw Error("Upload account changed")
              },
              onProgress: (e) => c({ progress: e }),
              onProcessing: (e) => {
                ;((f = null == o), c({ status: "processing", progress: 100, processingFileId: null == o ? e : void 0 }))
              },
            }))
          null != o && null == l && (l = { attachment: a, eventLogger: y, signal: h })
          let i = a.libraryFileId
          if (null != o && null != t.directoryId) {
            if (!r()) throw Error("Upload account changed")
            ;((f = "google_drive" !== o.provider),
              c({ status: "processing", progress: 100 }),
              (i = (
                await e
                  .get(v.c7)
                  .safePost("/files/library/files", {
                    requestBody: {
                      parent_directory_id: t.directoryId,
                      file_id: a.id,
                      file_name: a.name,
                      mime_type: a.mimeType ?? null,
                    },
                    ...("google_drive" === o.provider ? {} : { retry: !1 }),
                    signal: h,
                  })
              ).id))
          }
          return (
            y.finish({ result: "success", fileId: a.id }),
            c({ status: "success", progress: 100, file: void 0 }),
            { status: "success", libraryFileId: i, nativeAttachment: null == o ? a : void 0 }
          )
        } catch (I) {
          let n,
            m = (0, p.uZ)(I, "library"),
            { code: h, status: _ } = m,
            x = r() && !f && m.retryable
          if (x && m.autoRetryable && d < 2) {
            let e = I instanceof b.fk ? (I.retryAtMs ?? 0) - Date.now() : 0
            if (e <= 3e4) {
              ;(null == l && y.finish({ result: "error", error: I }),
                await new Promise((t) => setTimeout(t, Math.max(250 * 2 ** d, e))))
              continue
            }
          }
          return (
            y.finish({ result: "error", error: I }),
            (n = r()
              ? "library_storage_limit_exceeded" === h || "over_user_quota" === h
                ? (0, g.NB)(a, (0, g.AW)(e))
                  ? i.formatMessage({
                      id: "libraryNext.upload.storageFull.storage.space",
                      defaultMessage: "Your storage is full. Remove files to create space, then try again.",
                    })
                  : i.formatMessage({
                      id: "libraryNext.upload.storageFull.storage.library",
                      defaultMessage: "Your storage is full. Remove files to create space, then try again",
                    })
                : "file_too_large" === h
                  ? i.formatMessage({
                      id: "libraryNext.upload.tooLarge",
                      defaultMessage: "This file is too large to upload. Try a smaller file",
                    })
                  : f
                    ? (0, g.NB)(a, (0, g.AW)(e))
                      ? i.formatMessage({
                          id: "libraryNext.upload.checkDestination.space",
                          defaultMessage:
                            "Upload may have completed. Check the destination folder before trying again.",
                        })
                      : i.formatMessage({
                          id: "libraryNext.upload.checkLibrary",
                          defaultMessage: "Upload may have completed. Check Library before trying again",
                        })
                    : ((I instanceof Error && (null == _ || _ < 500) ? (0, u.pZ)(I) : null) ??
                      i.formatMessage({ id: "libraryNext.upload.failed", defaultMessage: "Unable to upload" }))
              : i.formatMessage(F.accountChanged)),
            f && null == o && e.queryClient.cancelQueries({ queryKey: k(e, t.directoryId) }),
            c({ status: "failed", progress: 0, errorMessage: n, retryable: x, file: x ? s : void 0 }),
            { status: f ? "uncertain" : "failed", error: (0, C.QJ)(I) }
          )
        }
      }
      return { status: "failed" }
    }
    let F = (0, o.YK)({
      accountChanged: {
        id: "libraryNext.upload.accountChanged",
        defaultMessage: "Account changed. Select this file again to upload",
      },
    })
  },
  vGxR(e, t, a) {
    var r = a("fo2r"),
      n = a("RuO6"),
      l = a("tl2n"),
      s = a("jU86"),
      i = a("jgEm"),
      o = a("PDY1")
    let c = (0, r.vP)(s.oD, !1),
      d = (0, r.vP)(s.oD, 0),
      u = (0, r.RD)(s.Qy, ({ get: e }) => ({ ...e(s.R4), enabled: !1 })),
      p = (0, r.un)(s.Qy, ({ scope: e, get: t }) => {
        let a = t(u)
        return a.isError ? void 0 : a.data?.items.find((t) => t.id === e.value.directoryId)
      }),
      m = (0, r.un)(s.Qy, ({ scope: e, get: t }) => {
        let { directoryId: a } = e.value
        if (null == a || !(0, i.P1)(a)) return null
        let r = t(u),
          n = r.data?.items.at(-1)
        return r.isError || n?.access_kind !== "owned" ? null : { directoryId: a, isRoot: n.is_root }
      }),
      f = (0, r.un)(s.Qy, ({ get: e }) => {
        let t = e(p)
        return t?.access_kind === "owned" || (t?.sharing_entry_id == null && t?.can_upload_files == null)
      }),
      g = (0, r.un)(
        s.Qy,
        ({ scope: e, get: t }) =>
          t(l.$7) &&
          !t(c) &&
          !e.value.deleted &&
          !e.value.search &&
          (0 === e.value.sources.length || (!0 === e.value.imageSourceTabs && "uploaded" === e.value.sources[0])),
      ),
      h = (0, r.un)(
        s.Qy,
        ({ scope: e, get: t }) =>
          t(g) &&
          ("images" === e.value.tab || 0 === e.value.categories.length) &&
          t(f) &&
          (null == e.value.directoryId ||
            (!e.value.directoryId.startsWith("external-") && !e.value.directoryId.startsWith("library:"))),
      ),
      y = (0, r.un)(s.Qy, ({ scope: e, get: t }) => {
        let { directoryId: a, tab: r, categories: l } = e.value
        if (
          !t(g) ||
          !(
            "images" === r ||
            0 === l.length ||
            (1 === l.length && ["images", "presentations", "spreadsheets"].includes(l[0]))
          )
        )
          return !1
        if (null == a) return !0
        let s = t(p)
        return s?.can_upload_files != null
          ? s.can_upload_files
          : (0, i.P1)(a)
            ? s?.access_kind === "owned"
            : t(f) && !a.startsWith("library:") && (!a.startsWith("external-") || null != (0, n.c)(a))
      })
    a.d(t, { Kt: () => p, MU: () => d, VH: () => h, eS: () => c, hv: () => m, uw: () => f, wh: () => y, yh: () => o.y })
  },
  SRBo(e, t, a) {
    a.d(
      t,
      {},
      {
        Af: async function () {
          return (
            await Promise.all([
              a.e(490057),
              a.e(753841),
              a.e(464686),
              a.e(389238),
              a.e(480801),
              a.e(48995),
              a.e(876224),
              a.e(58851),
              a.e(219272),
              a.e(434505),
              a.e(704615),
              a.e(492716),
              a.e(633784),
              a.e(752575),
              a.e(233836),
              a.e(885259),
              a.e(38232),
              a.e(47938),
              a.e(901236),
              a.e(913349),
              a.e(651051),
              a.e(271498),
            ]).then(() => a("ZA8I"))
          ).TemplateGalleryPage
        },
        RR: async function () {
          return (
            await Promise.all([
              a.e(490057),
              a.e(648165),
              a.e(753841),
              a.e(464686),
              a.e(389238),
              a.e(480801),
              a.e(48995),
              a.e(876224),
              a.e(58851),
              a.e(219272),
              a.e(704615),
              a.e(492716),
              a.e(633784),
              a.e(752575),
              a.e(233836),
              a.e(960859),
              a.e(885259),
              a.e(38232),
              a.e(47938),
              a.e(901236),
              a.e(913349),
              a.e(651051),
              a.e(794805),
              a.e(371131),
              a.e(597066),
            ]).then(() => a("lrXl"))
          ).TemplateGalleryDialog
        },
        wr: async function () {
          return (await a.e(637509).then(() => a("hYKo"))).prefetchCreateDialog
        },
      },
    )
  },
  rUAl(e, t, a) {
    let r = (0, a("Bbed")._)(
      async () => (await Promise.all([a.e(20138), a.e(147100)]).then(() => a("Juhz"))).NewTeamSpaceDialog,
    )
    a.d(t, {}, { k: r })
  },
  vWM6(e, t, a) {
    var r = a("W0bA")
    a.d(
      t,
      {},
      {
        o: function () {
          ;((0, r.FM)(),
            Promise.resolve()
              .then(() => a("MhZT"))
              .then((e) => e.prefetchSpacePageRoute())
              .catch(() => void 0))
        },
      },
    )
  },
  FZ6a(e, t, a) {
    var r = a("Q8aV")
    a.d(
      t,
      {},
      {
        M: function (e, t, a = !0) {
          ;(0, r.startNewConversation)(e, {
            codexAppMode: a ? "work" : void 0,
            prefillPrompt: t,
            libraryFileCreation: !0,
            startInSidebar: !0,
            selectChat: !0,
          })
        },
      },
    )
  },
  mXik(e, t, a) {
    var r = a("AApV"),
      n = a("E8Sp"),
      l = a("SPnB"),
      s = a("m2t2"),
      i = a("SEOK")
    a.d(
      t,
      {},
      {
        U: function (e, t, a, o, c, { rootPageId: d, personal: u = !1, pagePreview: p, onOpenPage: m } = {}) {
          if (null != m) return void (null == p ? m(c) : m(c, { pagePreview: p }))
          let f = e.get(l.chatGptAuthenticatedUserId$),
            g = null != p && null != o && null != f ? { ...p, accountId: o, userId: f, pageId: c } : void 0,
            h = (r, l) =>
              (0, n.VK)(
                e,
                t,
                r,
                "string" == typeof r
                  ? {
                      ...l,
                      ...(g?.textPageCard != null && { flushSync: !0 }),
                      state: {
                        ...l?.state,
                        pageListOrigin: { accountId: o, pageId: c, pathname: r, location: a },
                        ...(null != g && { pagePreview: g }),
                      },
                    }
                  : l,
              )
          if (null != d) (0, s.C_)(e, h, a, o, d, c)
          else if (u) (0, s.Kt)(e, h, o, c)
          else {
            let t = (0, s.mI)(e, c),
              n = {
                state: {
                  ...(0, i.$B)(a, o, c, t),
                  sidebarArea: "space",
                  spaceSidebarAccountId: o,
                  sidebarPrimaryContent: !0,
                },
              }
            ;(0, r.startTransition)(() => {
              ;(0, s.J1)(e, c, { to: t, navigate: h, ...n })
            })
          }
        },
      },
    )
  },
  LgX3(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      l = a("SRBo"),
      s = a("fkqc"),
      i = a("JyQW"),
      o = a("yB1w"),
      c = a("Ksng"),
      d = a("fo2r"),
      u = a("AApV"),
      p = a("VsZQ"),
      m = a("Uokk"),
      f = a("To5n"),
      g = a("XpTL"),
      h = a("cyb2"),
      y = a("RaBo"),
      _ = a("SPnB"),
      x = a("pio6"),
      b = a("Tehj"),
      I = a("wKT5"),
      A = a("DaEN"),
      v = a("ygO2"),
      C = a("MrQ5"),
      j = a("bVeK"),
      E = a("UxN3"),
      S = a("Q8aV"),
      T = a("V080"),
      N = a("Irpi"),
      M = a("jU86"),
      P = a("vGxR"),
      w = a("OWtl"),
      R = a("jc85"),
      O = a("sGhZ"),
      k = a("NElV"),
      U = a("OoIX"),
      L = a("uTet"),
      F = a("rUAl"),
      D = a("s4OC"),
      G = a("vWM6"),
      B = a("rpnz"),
      H = a("e1xH"),
      q = a("F0H9"),
      z = a("cGnj"),
      W = a("cGL0"),
      Q = a("hlkZ"),
      Y = a("NnV7"),
      $ = a("FZ6a"),
      V = a("vtoG"),
      K = a("QPNv")
    function Z(e) {
      let t,
        a,
        l,
        m,
        f,
        g,
        h,
        y,
        x = (0, n.c)(25),
        { placement: b, onImportNotion: I } = e,
        A = (0, u.useRef)(null),
        v = (0, d.Ul)(_.chatGptAuthenticatedAccountId$),
        C = (0, d.Ul)(_.chatGptAuthenticatedUserId$),
        S = (0, p.A)()
      x[0] !== S || x[1] !== b
        ? ((t =
            "sidebar-row" === b
              ? S.formatMessage({ id: "space.sidebar.createInSpace", defaultMessage: "Create in Space" })
              : S.formatMessage({ id: "space.sidebar.create", defaultMessage: "Create" })),
          (x[0] = S),
          (x[1] = b),
          (x[2] = t))
        : (t = x[2])
      let T = t
      if (null == v) return null
      x[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = { assets: { 16: o.J, 20: c.M } }), (x[3] = a))
        : (a = x[3])
      let N = a
      if (x[4] !== T || x[5] !== b) {
        if ("sidebar-row" === b) {
          let e, t
          ;(x[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, r.jsx)(j.xFs, {})), (x[7] = e)) : (e = x[7]),
            x[8] !== T
              ? ((t = (0, r.jsx)(s.$, {
                  ref: A,
                  "aria-label": T,
                  color: "secondary",
                  variant: "transparent",
                  size: "3xs",
                  uniform: !0,
                  pill: !1,
                  children: e,
                })),
                (x[8] = T),
                (x[9] = t))
              : (t = x[9]),
            (l = (0, r.jsx)(k._, { tooltip: T, children: t })))
        } else if ("sidebar-header" === b) {
          let e, t
          ;(x[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(E.b5, { icon: N })), (x[10] = e))
            : (e = x[10]),
            x[11] !== T
              ? ((t = (0, r.jsx)(R.sH, { ref: A, "aria-label": T, uniform: !0, children: e })),
                (x[11] = T),
                (x[12] = t))
              : (t = x[12]),
            (l = (0, r.jsx)(i.m, { content: T, children: t })))
        } else l = (0, r.jsx)(O.jl, { ref: A, iconAssetSource: N, label: T })
        ;((x[4] = T), (x[5] = b), (x[6] = l))
      } else l = x[6]
      return (
        x[13] !== v || x[14] !== C
          ? ((m = { accountId: v, userId: C }), (x[13] = v), (x[14] = C), (x[15] = m))
          : (m = x[15]),
        x[16] === Symbol.for("react.memo_cache_sentinel") ? ((f = {}), (x[16] = f)) : (f = x[16]),
        x[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, M.ER)("/space", "", "/space")), (x[17] = g))
          : (g = x[17]),
        x[18] !== l || x[19] !== I || x[20] !== b
          ? ((h = (0, r.jsx)(d.Ui, {
              scope: M.vn,
              value: f,
              children: (0, r.jsx)(d.Ui, {
                scope: M.Qy,
                value: g,
                children: (0, r.jsx)(J, {
                  renderAction: (e) =>
                    (0, r.jsx)(er, {
                      ...e,
                      sidebarRow: "sidebar-row" === b,
                      triggerButtonRef: A,
                      triggerButton: l,
                      onImportNotion: I,
                    }),
                }),
              }),
            })),
            (x[18] = l),
            (x[19] = I),
            (x[20] = b),
            (x[21] = h))
          : (h = x[21]),
        x[22] !== m || x[23] !== h
          ? ((y = (0, r.jsx)(d.Ui, { scope: M.oD, value: m, children: h })), (x[22] = m), (x[23] = h), (x[24] = y))
          : (y = x[24]),
        y
      )
    }
    function J(e) {
      let t,
        a,
        r = (0, n.c)(10),
        { parentFolderId: l, renderAction: s } = e,
        i = (0, d.gh)(w.u),
        o = (0, f.Zp)(),
        c = (0, f.zy)(),
        u = (0, d.Ul)(B.ut),
        p = (0, d._U)(U.m2, void 0),
        m = u || null != p,
        g = m ? void 0 : G.o
      return (
        r[0] !== c || r[1] !== o || r[2] !== l || r[3] !== i
          ? ((t = () =>
              (0, D.createAndOpenPage)(i, void 0, { parentFolderId: l, fromList: { location: c, navigate: o } })),
            (r[0] = c),
            (r[1] = o),
            (r[2] = l),
            (r[3] = i),
            (r[4] = t))
          : (t = r[4]),
        r[5] !== m || r[6] !== s || r[7] !== g || r[8] !== t
          ? ((a = s({ disabled: m, onIntent: g, onClick: t })),
            (r[5] = m),
            (r[6] = s),
            (r[7] = g),
            (r[8] = t),
            (r[9] = a))
          : (a = r[9]),
        a
      )
    }
    function X(e) {
      let t,
        a,
        r = (0, n.c)(7),
        { documentType: l, renderAction: s } = e,
        i = (0, d.gh)(w.u),
        o = (0, d.Ul)(B.ut),
        c = (0, d._U)(U.m2, void 0),
        u = (0, d._U)(H.H6, l),
        p = o || null != c || !u
      return (
        r[0] !== l || r[1] !== i
          ? ((t = () => void (0, W.createAndOpenNativePage)(i, l)), (r[0] = l), (r[1] = i), (r[2] = t))
          : (t = r[2]),
        r[3] !== s || r[4] !== p || r[5] !== t
          ? ((a = s({ disabled: p, onClick: t })), (r[3] = s), (r[4] = p), (r[5] = t), (r[6] = a))
          : (a = r[6]),
        a
      )
    }
    function ee(e) {
      let t,
        a,
        r = (0, n.c)(6),
        { renderAction: l } = e,
        s = (0, d.gh)(w.u),
        i = !(0, d.Ul)(x.BA).data?.some(et)
      return (
        r[0] !== s
          ? ((t = () =>
              (0, S.startNewConversation)(s, {
                codexAppMode: "chat",
                prefillChatGptSystemHints: ["picture_v2"],
                startInSidebar: !0,
                selectChat: !0,
              })),
            (r[0] = s),
            (r[1] = t))
          : (t = r[1]),
        r[2] !== l || r[3] !== i || r[4] !== t
          ? ((a = l({ disabled: i, onClick: t })), (r[2] = l), (r[3] = i), (r[4] = t), (r[5] = a))
          : (a = r[5]),
        a
      )
    }
    function et(e) {
      return "picture_v2" === e.system_hint
    }
    function ea(e) {
      let t,
        a,
        r = (0, n.c)(7),
        { renderAction: l } = e,
        s = (0, d.gh)(w.u),
        i = (0, p.A)(),
        o = "available" !== (0, d.Ul)(y.ND)
      return (
        r[0] !== i || r[1] !== s
          ? ((t = () => {
              ;((0, h.Q_)(s, {
                action: h.lX.CODEX_APPGEN_INTERACTION_ACTION_CREATE_SITE_CLICKED,
                source: h.Mz.CODEX_APPGEN_INTERACTION_SOURCE_SITES,
              }),
                (0, $.M)(s, (0, g.D)(i, "site")))
            }),
            (r[0] = i),
            (r[1] = s),
            (r[2] = t))
          : (t = r[2]),
        r[3] !== l || r[4] !== o || r[5] !== t
          ? ((a = l({ disabled: o, onClick: t })), (r[3] = l), (r[4] = o), (r[5] = t), (r[6] = a))
          : (a = r[6]),
        a
      )
    }
    function er(e) {
      let t,
        a,
        s,
        i,
        o,
        c,
        _,
        x,
        v,
        S,
        P,
        w,
        R,
        O,
        k,
        U,
        L = (0, n.c)(66),
        {
          folder: D,
          sidebarRow: G,
          hidden: q,
          disabled: Z,
          onIntent: J,
          onClick: X,
          triggerButton: ee,
          triggerButtonRef: et,
          onImportNotion: ea,
        } = e,
        er = void 0 !== D && D,
        el = void 0 !== q && q,
        ei = (0, d.gh)(M.vn),
        eo = (0, f.zy)(),
        ec = (0, p.A)(),
        ed = (0, d.Ul)(H.Vy),
        eu = (0, d.Ul)(H.CY),
        ep = (0, d.Ul)(B.ut),
        em = (0, d.Ul)(H.q),
        ef = (0, d.Ul)(y.ND),
        eg = (0, d.Ul)(I.IN)
      L[0] !== ei
        ? ((t = () => {
            ;(0, l.wr)()
              .then((e) => e(ei))
              .catch(en)
          }),
          (L[0] = ei),
          (L[1] = t))
        : (t = L[1])
      let eh = t,
        [ey, e_] = (0, u.useState)(null),
        [ex, eb] = (0, u.useState)(!1),
        eI = (0, u.useRef)(null),
        eA = (0, d.Ul)(Q.DO),
        ev = void 0 !== G && G ? es : T.Rr,
        eC = ed && !er ? "flatSpaceHome" : "space"
      L[2] !== eu || L[3] !== ed || L[4] !== er
        ? ((a = !er && (ed || eu) ? (0, r.jsx)(m.A, { id: "space.create.label", defaultMessage: "Create" }) : void 0),
          (L[2] = eu),
          (L[3] = ed),
          (L[4] = er),
          (L[5] = a))
        : (a = L[5])
      let ej = er ? void 0 : ep,
        eE = null == eA
      ;(L[6] === Symbol.for("react.memo_cache_sentinel") ? ((s = () => eb(!0)), (L[6] = s)) : (s = L[6]),
        L[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, r.jsx)(E.b5, { icon: { 16: j.i2, 20: j.hmv } })),
            (o = (0, r.jsx)(m.A, { id: "space.create.teamSpace", defaultMessage: "Space" })),
            (L[7] = i),
            (L[8] = o))
          : ((i = L[7]), (o = L[8])),
        L[9] !== eE
          ? ((c = (0, r.jsx)(C.ms.Item, { disabled: eE, onSelect: s, leftIcon: i, children: o })),
            (L[9] = eE),
            (L[10] = c))
          : (c = L[10]),
        L[11] !== ea
          ? ((_ =
              null != ea
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(C.ms.Separator, {}),
                      (0, r.jsx)(C.ms.Item, {
                        onSelect: ea,
                        leftIcon: (0, r.jsx)(E.b5, { icon: { 16: j.MxM, 20: j.vHO } }),
                        children: (0, r.jsx)(m.A, { ...z.V.action }),
                      }),
                    ],
                  })
                : null),
            (L[11] = ea),
            (L[12] = _))
          : (_ = L[12]),
        L[13] !== c || L[14] !== _
          ? ((x = (0, r.jsxs)(r.Fragment, { children: [c, _] })), (L[13] = c), (L[14] = _), (L[15] = x))
          : (x = L[15]),
        L[16] !== X || L[17] !== el || L[18] !== J || L[19] !== Z
          ? ((v = el ? void 0 : { ...N.Eu, disabled: Z, onIntent: J, onSelect: X }),
            (L[16] = X),
            (L[17] = el),
            (L[18] = J),
            (L[19] = Z),
            (L[20] = v))
          : (v = L[20]))
      let eS = !ed
      if (
        (L[21] !== eo || L[22] !== ei
          ? ((S = (e) => {
              e_({
                openedAt: e,
                initialGroupId: (function (e) {
                  let t = new URL(e, "https://chatgpt.com")
                  if ("/space" !== t.pathname && !t.pathname.startsWith("/space/")) return
                  let a = t.searchParams,
                    r = a.getAll("category"),
                    n = a.get("view"),
                    l = 1 === r.length ? r[0] : null
                  switch (
                    ("/space/sites" === t.pathname ||
                    t.pathname.startsWith("/space/sites/") ||
                    "sites" === a.get("artifact")
                      ? (l = "sites")
                      : null != n && ["slides", "images", "sites"].includes(n)
                        ? (l = n)
                        : "images" === a.get("tab") && (l = "images"),
                    l)
                  ) {
                    case "pages":
                      return "page"
                    case "slides":
                    case "presentations":
                      return "presentation"
                    case "spreadsheets":
                      return "spreadsheet"
                    case "images":
                      return "images"
                    case "sites":
                      return "site"
                    default:
                      return
                  }
                })(ei.get(M.g_) ?? eo.pathname + eo.search),
              })
            }),
            (L[21] = eo),
            (L[22] = ei),
            (L[23] = S))
          : (S = L[23]),
        L[24] !== eh || L[25] !== S
          ? ((P = (0, r.jsx)(V.i, { prefetch: eh, onOpen: S })), (L[24] = eh), (L[25] = S), (L[26] = P))
          : (P = L[26]),
        L[27] !== eg || L[28] !== em || L[29] !== ec || L[30] !== Z || L[31] !== ei || L[32] !== ef)
      ) {
        let e, t, a
        ;(L[34] !== ei
          ? ((e = (e) => void (0, W.createAndOpenNativePage)(ei, e)), (L[34] = ei), (L[35] = e))
          : (e = L[35]),
          L[36] !== eg || L[37] !== ec || L[38] !== ei
            ? ((t = eg
                ? [
                    {
                      key: "dashboard",
                      leftIcon: (0, r.jsx)(E.b5, { icon: A.H }),
                      label: (0, r.jsx)(m.A, { ...Y.cl.dashboardType }),
                      onSelect: () => (0, b.g)(ei, ec),
                    },
                  ]
                : []),
              (L[36] = eg),
              (L[37] = ec),
              (L[38] = ei),
              (L[39] = t))
            : (t = L[39]),
          L[40] !== ec || L[41] !== ei || L[42] !== ef
            ? ((a =
                "available" === ef
                  ? [
                      {
                        key: "site",
                        onSelect: () => {
                          ;((0, h.Q_)(ei, {
                            action: h.lX.CODEX_APPGEN_INTERACTION_ACTION_CREATE_SITE_CLICKED,
                            source: h.Mz.CODEX_APPGEN_INTERACTION_SOURCE_SITES,
                          }),
                            (0, $.M)(ei, (0, g.D)(ec, "site")))
                        },
                        leftIcon: (0, r.jsx)(E.b5, { icon: { 16: j.q_r, 20: j.pKn } }),
                        label: (0, r.jsx)(m.A, { id: "space.create.site", defaultMessage: "Site" }),
                      },
                    ]
                  : []),
              (L[40] = ec),
              (L[41] = ei),
              (L[42] = ef),
              (L[43] = a))
            : (a = L[43]),
          (w = [...(0, N.s2)(em, Z, e), ...t, ...a]),
          (L[27] = eg),
          (L[28] = em),
          (L[29] = ec),
          (L[30] = Z),
          (L[31] = ei),
          (L[32] = ef),
          (L[33] = w))
      } else w = L[33]
      return (
        L[44] !== ev ||
        L[45] !== er ||
        L[46] !== x ||
        L[47] !== v ||
        L[48] !== eS ||
        L[49] !== P ||
        L[50] !== w ||
        L[51] !== eC ||
        L[52] !== a ||
        L[53] !== ej ||
        L[54] !== ee ||
        L[55] !== et
          ? ((R = (0, r.jsx)(ev, {
              variant: eC,
              label: a,
              compactOnMobile: er,
              disabled: ej,
              showHeading: er,
              triggerButton: ee,
              triggerButtonRef: et,
              triggerRef: eI,
              containerCreationItems: x,
              pageCreationItem: v,
              templatesFirst: eS,
              templateCreationItem: P,
              creationItems: w,
            })),
            (L[44] = ev),
            (L[45] = er),
            (L[46] = x),
            (L[47] = v),
            (L[48] = eS),
            (L[49] = P),
            (L[50] = w),
            (L[51] = eC),
            (L[52] = a),
            (L[53] = ej),
            (L[54] = ee),
            (L[55] = et),
            (L[56] = R))
          : (R = L[56]),
        L[57] !== ex || L[58] !== et
          ? ((O =
              ex &&
              (0, r.jsx)(F.k, {
                onClose: () => eb(!1),
                onCloseAutoFocus: (e) => {
                  ;(e.preventDefault(), (et ?? eI).current?.focus({ preventScroll: !0 }))
                },
              })),
            (L[57] = ex),
            (L[58] = et),
            (L[59] = O))
          : (O = L[59]),
        L[60] !== ey
          ? ((k =
              null != ey
                ? (0, r.jsx)(K.SpaceTemplateGalleryDialog, {
                    openedAt: ey.openedAt,
                    initialGroupId: ey.initialGroupId,
                    onClose: () => e_(null),
                  })
                : null),
            (L[60] = ey),
            (L[61] = k))
          : (k = L[61]),
        L[62] !== R || L[63] !== O || L[64] !== k
          ? ((U = (0, r.jsxs)(r.Fragment, { children: [R, O, k] })), (L[62] = R), (L[63] = O), (L[64] = k), (L[65] = U))
          : (U = L[65]),
        U
      )
    }
    function en() {}
    function el(e) {
      switch (e.key) {
        case "page":
        case "presentation":
        case "spreadsheet":
        case "site":
          return !e.disabled
        default:
          return !1
      }
    }
    function es(e) {
      let t,
        a,
        l,
        s = (0, n.c)(11),
        { triggerButton: i, disabled: o, pageCreationItem: c, creationItems: d } = e
      s[0] !== d ? ((t = void 0 === d ? [] : d), (s[0] = d), (s[1] = t)) : (t = s[1])
      let p = t,
        m = (0, u.useRef)(null)
      s[2] !== p || s[3] !== c ? ((a = null == c ? p : [c, ...p]), (s[2] = p), (s[3] = c), (s[4] = a)) : (a = s[4])
      let f = a.filter(el)
      if (0 === f.length) return null
      let g = C.Ab,
        h = (e) => {
          let t = m.current
          null != t && ((m.current = null), e.preventDefault(), t())
        },
        y = f.map((e) => {
          let { key: t, label: a, onIntent: n, onSelect: l, ...s } = e
          return (0, r.jsx)(
            C.ms.Item,
            {
              ...s,
              onFocus: n,
              onPointerEnter: n,
              onPointerDown: n,
              onSelect: () => {
                m.current = l
              },
              children: a,
            },
            t,
          )
        })
      return (
        s[5] !== g || s[6] !== o || s[7] !== h || s[8] !== y || s[9] !== i
          ? ((l = (0, r.jsx)(g, {
              triggerButton: i,
              disabled: o,
              align: "start",
              contentClassName: "text-start",
              contentWidth: "menu",
              onCloseAutoFocus: h,
              children: y,
            })),
            (s[5] = g),
            (s[6] = o),
            (s[7] = h),
            (s[8] = y),
            (s[9] = i),
            (s[10] = l))
          : (l = s[10]),
        l
      )
    }
    a.d(
      t,
      {},
      {
        SlateSpaceCreateMenu: function (e) {
          let t,
            a,
            l,
            o = (0, n.c)(29),
            {
              action: c,
              parentFolderId: u,
              renderAction: p,
              triggerButton: f,
              triggerButtonRef: g,
              onSidebarShortcutClick: h,
            } = e,
            y = void 0 === c ? "menu" : c,
            _ = (0, d.Ul)(null != u ? P.hv : null),
            x = (0, d.Ul)(null != u ? H.ae : null),
            b = null != u && (!x || _?.directoryId !== u || !0 === _.isRoot)
          if ("sidebar-row" === y) {
            let e
            return (o[0] !== y ? ((e = (0, r.jsx)(Z, { placement: y })), (o[0] = y), (o[1] = e)) : (e = o[1]), e)
          }
          if ("sidebar-header" === y || "sidebar" === y) {
            let e
            return (
              o[2] !== y
                ? ((e = (0, r.jsx)(q.HZ, { children: (e) => (0, r.jsx)(Z, { placement: y, onImportNotion: e }) })),
                  (o[2] = y),
                  (o[3] = e))
                : (e = o[3]),
              e
            )
          }
          if ("menu" === y) {
            let e, t
            return (
              o[4] !== b || o[5] !== u || o[6] !== f || o[7] !== g
                ? ((e = (e) =>
                    (0, r.jsx)(er, { ...e, folder: null != u, hidden: b, triggerButton: f, triggerButtonRef: g })),
                  (o[4] = b),
                  (o[5] = u),
                  (o[6] = f),
                  (o[7] = g),
                  (o[8] = e))
                : (e = o[8]),
              o[9] !== u || o[10] !== e
                ? ((t = (0, r.jsx)(J, { parentFolderId: u, renderAction: e })), (o[9] = u), (o[10] = e), (o[11] = t))
                : (t = o[11]),
              t
            )
          }
          o[12] !== y || o[13] !== h || o[14] !== p
            ? ((t =
                p ??
                ((e) =>
                  (function ({ action: e, onSidebarShortcutClick: t, onIntent: a, ...n }) {
                    let l = {
                      sheets: (0, r.jsx)(m.A, { ...L.iE.granola_workbook }),
                      slides: (0, r.jsx)(m.A, { ...L.iE.granola_presentation }),
                      sites: (0, r.jsx)(m.A, { id: "space.create.primary.site", defaultMessage: "Create Site" }),
                      images: (0, r.jsx)(m.A, { id: "space.create.primary.image", defaultMessage: "Create image" }),
                      pages: (0, r.jsx)(m.A, { ...L.iE.page }),
                    }[e]
                    return null != t
                      ? (0, r.jsx)(i.m, {
                          content: l,
                          children: (0, r.jsxs)(s.$, {
                            color: "secondary",
                            variant: "transparent",
                            size: "3xs",
                            uniform: !0,
                            onFocus: a,
                            onPointerEnter: a,
                            onPointerDown: a,
                            ...n,
                            onClick: () => {
                              ;(t(), n.onClick())
                            },
                            children: [
                              (0, r.jsx)(j.xFs, {}),
                              (0, r.jsx)("span", { className: "sr-only", children: l }),
                            ],
                          }),
                        })
                      : (0, r.jsxs)(v.$, {
                          color: "primary",
                          size: "pageAction",
                          uniformAtMobile: !0,
                          onFocus: a,
                          onPointerEnter: a,
                          onPointerDown: a,
                          ...n,
                          children: [
                            (0, r.jsx)(j.ONy, { className: "hidden browser:max-md:block" }),
                            (0, r.jsx)("span", { className: "browser:max-md:sr-only", children: l }),
                          ],
                        })
                  })({ ...e, action: y, onSidebarShortcutClick: h }))),
              (o[12] = y),
              (o[13] = h),
              (o[14] = p),
              (o[15] = t))
            : (t = o[15])
          let I = t
          if ("images" === y) {
            let e
            return (
              o[16] !== I ? ((e = (0, r.jsx)(ee, { renderAction: I })), (o[16] = I), (o[17] = e)) : (e = o[17]),
              e
            )
          }
          if ("sites" === y) {
            let e
            return (
              o[18] !== I ? ((e = (0, r.jsx)(ea, { renderAction: I })), (o[18] = I), (o[19] = e)) : (e = o[19]),
              e
            )
          }
          if ("slides" === y || "sheets" === y) {
            let e,
              t = "slides" === y ? "granola_presentation" : "granola_workbook"
            return (
              o[20] !== I || o[21] !== t
                ? ((e = (0, r.jsx)(X, { documentType: t, renderAction: I })), (o[20] = I), (o[21] = t), (o[22] = e))
                : (e = o[22]),
              e
            )
          }
          return (
            o[23] !== b || o[24] !== I
              ? ((a = (e) => (b ? (0, r.jsx)(r.Fragment, {}) : I(e))), (o[23] = b), (o[24] = I), (o[25] = a))
              : (a = o[25]),
            o[26] !== u || o[27] !== a
              ? ((l = (0, r.jsx)(J, { parentFolderId: u, renderAction: a })), (o[26] = u), (o[27] = a), (o[28] = l))
              : (l = o[28]),
            l
          )
        },
      },
    )
  },
  vtoG(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      l = a("QBk8"),
      s = a("QdeW"),
      i = a("yPYT"),
      o = a("fo2r"),
      c = a("Uokk"),
      d = a("MrQ5"),
      u = a("UxN3"),
      p = a("yGJW"),
      m = a("OWtl")
    a.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            a,
            f,
            g,
            h = (0, n.c)(9),
            { disabled: y, prefetch: _, onOpen: x } = e,
            b = (0, o.gh)(m.u)
          return (
            h[0] !== x || h[1] !== b
              ? ((t = () => {
                  let e = performance.now()
                  ;((0, p.yy)(b, l.CodexSpacesTemplateGallery, {
                    action: l.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_OPEN_REQUESTED,
                  }),
                    x(e))
                }),
                (h[0] = x),
                (h[1] = b),
                (h[2] = t))
              : (t = h[2]),
            h[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, r.jsx)(u.b5, { icon: { assets: { 16: s.x, 20: i.A } } })),
                (f = (0, r.jsx)(c.A, { id: "space.create.templates", defaultMessage: "Start from template" })),
                (h[3] = a),
                (h[4] = f))
              : ((a = h[3]), (f = h[4])),
            h[5] !== y || h[6] !== _ || h[7] !== t
              ? ((g = (0, r.jsx)(d.ms.Item, {
                  disabled: y,
                  onPointerEnter: _,
                  onFocus: _,
                  onSelect: t,
                  leftIcon: a,
                  children: f,
                })),
                (h[5] = y),
                (h[6] = _),
                (h[7] = t),
                (h[8] = g))
              : (g = h[8]),
            g
          )
        },
      },
    )
  },
  QPNv(e, t, a) {
    a.d(t, { SpaceTemplateGalleryDialog: () => D })
    var r = a("alUj"),
      n = a("niyd"),
      l = a("SRBo"),
      s = a("QBk8"),
      i = a("i5fo"),
      o = a("OuPJ"),
      c = a("fo2r"),
      d = a("AApV"),
      u = a("Bbed"),
      p = a("e1xH"),
      m = a("yGJW"),
      f = a("OWtl"),
      g = a("VsZQ"),
      h = a("OpPi"),
      y = a("D015"),
      _ = a("kjzf"),
      x = a("mJtW")
    class b {
      scope
      tab
      startedAt
      ended = !1
      mounted = !1
      firstPaintMs
      cached
      requests = 0
      responses = 0
      added = new Set()
      initialLists
      outcome
      constructor(e, t, a) {
        ;((this.scope = e),
          (this.tab = t),
          (this.startedAt = a),
          (this.outcome = ["all", "page", "slides"].includes(t) ? "left_before_result" : "not_applicable"),
          (this.initialLists = new Map(
            e.queryClient.getQueriesData({ queryKey: (0, x.N)([]) }).map(([e, t]) => [(0, _.EN)(e), t]),
          )))
      }
      setOutcome(e) {
        this.outcome = e
      }
      attach() {
        this.mounted = !0
        let e = () => this.finish()
        return (
          window.addEventListener("pagehide", e),
          () => {
            ;((this.mounted = !1),
              window.removeEventListener("pagehide", e),
              queueMicrotask(() => {
                this.mounted || this.finish()
              }))
          }
        )
      }
      observeCards(e, t) {
        if (null != this.firstPaintMs || this.ended) return () => {}
        let a = e.querySelectorAll("[data-saved-template-id]")
        if (!a.length) return () => {}
        let r = new IntersectionObserver(
            (a) => {
              if (this.ended || !this.mounted || document.hidden || null != this.firstPaintMs) return
              let n = a.find(
                  ({ isIntersecting: t, intersectionRect: a, target: r }) =>
                    t && a.width > 0 && a.height > 0 && e.contains(r),
                ),
                l = n?.target.getAttribute("data-saved-template-id")
              l &&
                n &&
                ((this.firstPaintMs = Math.max(0, n.time - this.startedAt)),
                (this.cached = [t, [...t, "page"], [...t, "presentation"]].some((e) =>
                  this.initialLists.get((0, _.EN)(e))?.pages.some((e) => e.items.some((e) => e.page_id === l)),
                )),
                this.initialLists.clear(),
                r.disconnect())
            },
            { root: e },
          ),
          n = () => {
            if ((r.disconnect(), !document.hidden && null == this.firstPaintMs && !this.ended))
              for (let e of a) r.observe(e)
          }
        return (
          n(),
          document.addEventListener("visibilitychange", n),
          () => {
            ;(r.disconnect(), document.removeEventListener("visibilitychange", n))
          }
        )
      }
      startTypeRequest(e, t, a) {
        if (!this.ended && ("presentation" === e ? "slides" : "page") === this.tab)
          return (
            this.requests++,
            (r) => {
              if (this.ended || !this.mounted) return
              this.responses++
              let n = new Set(
                this.scope.queryClient
                  .getQueriesData({ queryKey: t })
                  .flatMap(([, e]) => e?.pages.flatMap((e) => e.items.map((e) => e.page_id)) ?? []),
              )
              for (let t of r.items) t.template_type === e && !n.has(t.page_id) && a(t) && this.added.add(t.page_id)
            }
          )
      }
      finish() {
        this.ended ||
          ((this.ended = !0),
          this.initialLists.clear(),
          (0, m.yy)(this.scope, s.CodexSpacesTemplateGallery, {
            action: s.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_TAB_VISIT_ENDED,
            category: this.tab,
            savedTemplateOutcome: null == this.firstPaintMs ? this.outcome : "shown",
            timeToFirstSavedTemplateMs: this.firstPaintMs,
            firstSavedTemplateCached: this.cached,
            typeRequestCount: (0, y.At)(this.requests),
            typeResponseCount: (0, y.At)(this.responses),
            typeAddedTemplateCount: this.responses ? (0, y.At)(this.added.size) : void 0,
          }))
      }
    }
    var I = a("KjkV"),
      A = a("ASxG"),
      v = a("RaBo"),
      C = a("SPnB"),
      j = a("OMIV"),
      E = a("kK7d"),
      S = a("eShZ")
    let T = A.Ikc({ detail: A.Ikc({ type: A.euz("sites_access_disabled") }) })
    function N(e) {
      if (!(e instanceof S.FetchError) || 404 !== e.status) return !1
      try {
        return T.safeParse(JSON.parse(e.message)).success
      } catch {
        return !1
      }
    }
    let M = (0, c.vU)(f.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["featured-site-templates", e, t],
        queryFn: ({ signal: a }) =>
          E.CodexRequest.safeGet("/codex/sites/space/templates", {
            additionalHeaders: { "ChatGPT-Account-ID": e },
            expectedIdentity: { accountId: e, userId: t },
            isExpectedError: N,
            signal: a,
          }),
        staleTime: 0,
        gcTime: 0,
        retry: !1,
      })),
      P = (0, c.un)(f.u, ({ get: e }) => {
        if (!e(j.JW, "837173577") || "available" !== e(v.ND) || !e(C.cj)) return
        let t = e(C.chatGptAuthenticatedAccountId$),
          a = e(C.o8)
        if (null == t || null == a) return
        let r = e(M, { accountId: t, userId: a })
        return N(r.error) ? void 0 : r
      })
    var w = a("CLQ7"),
      R = a("wgYf")
    function O(e) {
      let t,
        a,
        l,
        s,
        i,
        o,
        u,
        p,
        m,
        y = (0, n.c)(36),
        { children: _, openedAt: x, active: A, onSelect: v, onClose: C, onCloseAutoFocus: j } = e,
        E = (0, c.gh)(f.u),
        S = (0, g.A)()
      y[0] !== A || y[1] !== x || y[2] !== E
        ? ((t = () => new b(E, A, x ?? performance.now())), (y[0] = A), (y[1] = x), (y[2] = E), (y[3] = t))
        : (t = y[3])
      let [T, N] = (0, d.useState)(t)
      ;(y[4] !== T ? ((a = () => T.attach()), (l = [T]), (y[4] = T), (y[5] = a), (y[6] = l)) : ((a = y[5]), (l = y[6])),
        (0, d.useLayoutEffect)(a, l))
      let M = (0, d.useRef)(null),
        [O, U] = (0, d.useState)(""),
        [L, F] = (0, d.useState)(),
        D = (0, c.Ul)(h.q),
        G = (0, c.Ul)(P),
        B = (0, R.$)(C)
      y[7] !== A || y[8] !== S || y[9] !== L
        ? ((s = L ?? ("workspace" === A ? S.formatMessage(w.DZ.workspace) : void 0)),
          (y[7] = A),
          (y[8] = S),
          (y[9] = L),
          (y[10] = s))
        : (s = y[10])
      let H = (0, w.zr)(S, s, null != G),
        q = I.t,
        z = B.title,
        W = B.action
      ;(y[11] !== O ? ((i = { value: O, onChange: U }), (y[11] = O), (y[12] = i)) : (i = y[12]),
        y[13] === Symbol.for("react.memo_cache_sentinel") ? ((o = []), (y[13] = o)) : (o = y[13]))
      let Q = H.some((e) => e.key === A) ? A : "all"
      ;(y[14] !== v || y[15] !== E || y[16] !== H || y[17] !== T
        ? ((u = (e) => {
            if (e !== T.tab) {
              let t = performance.now()
              ;(T.finish(), N(new b(E, e, t)))
            }
            v(e, H.find((t) => t.key === e)?.name ?? e)
          }),
          (y[14] = v),
          (y[15] = E),
          (y[16] = H),
          (y[17] = T),
          (y[18] = u))
        : (u = y[18]),
        y[19] !== Q || y[20] !== u || y[21] !== H
          ? ((p = { tabs: H, active: Q, onSelect: u }), (y[19] = Q), (y[20] = u), (y[21] = H), (y[22] = p))
          : (p = y[22]))
      let Y = _({ active: A, search: O, siteTemplates: G, setWorkspace: F, scrollRoot: M, visit: T })
      return (
        y[23] !== q ||
        y[24] !== D ||
        y[25] !== B.action ||
        y[26] !== B.title ||
        y[27] !== C ||
        y[28] !== j ||
        y[29] !== M ||
        y[30] !== k ||
        y[31] !== p ||
        y[32] !== Y ||
        y[33] !== i ||
        y[34] !== o
          ? ((m = (0, r.jsx)(q, {
              busy: D,
              scrollRoot: M,
              title: z,
              toolbarAction: W,
              searchField: i,
              entries: o,
              loading: !0,
              failed: !1,
              onRetry: k,
              onClose: C,
              onCloseAutoFocus: j,
              navigation: p,
              children: Y,
            })),
            (y[23] = q),
            (y[24] = D),
            (y[25] = B.action),
            (y[26] = B.title),
            (y[27] = C),
            (y[28] = j),
            (y[29] = M),
            (y[30] = k),
            (y[31] = p),
            (y[32] = Y),
            (y[33] = i),
            (y[34] = o),
            (y[35] = m))
          : (m = y[35]),
        m
      )
    }
    function k() {}
    var U = a("YFvy"),
      L = a("N7ab")
    let F = (0, u._)(l.RR, {
      fallback: () => (0, r.jsx)(U.j, { hasNavigation: !0, loading: !0 }),
      errorFallback: (e) => (0, r.jsx)(L.Z, { ...e, failed: !0 }),
    })
    function D(e) {
      let t,
        a,
        l,
        u,
        g,
        h,
        y = (0, n.c)(22),
        { openedAt: _, initialGroupId: x, onApplyPageTemplate: b, onCloseAutoFocus: I, onClose: A } = e,
        v = (0, c.gh)(f.u)
      y[0] !== A || y[1] !== v
        ? ((t = () => {
            ;((0, m.yy)(v, s.CodexSpacesTemplateGallery, {
              action: s.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_CLOSED,
            }),
              A())
          }),
          (y[0] = A),
          (y[1] = v),
          (y[2] = t))
        : (t = y[2])
      let C = t,
        j = (0, c._U)(p.H6, "granola_presentation"),
        [E, S] = (0, d.useState)(x ?? null),
        T = "presentation" === E && j ? "slides" : E
      y[3] !== v
        ? ((a = (e) => {
            let t = (0, i.c)(e?.id ?? "")
            ;((0, m.yy)(v, s.CodexSpacesTemplateGallery, {
              action: s.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_CATEGORY_SELECTED,
              category:
                e?.id === "page" || e?.id === "slides" || e?.id === "site"
                  ? e.id
                  : ((t ? (0, o.Zk)(t) : "all") ?? void 0),
            }),
              S(e?.id ?? null))
          }),
          (y[3] = v),
          (y[4] = a))
        : (a = y[4])
      let N = a
      y[5] !== b || y[6] !== C || y[7] !== I || y[8] !== N || y[9] !== T
        ? ((l = (e) =>
            (0, r.jsx)(F, {
              frame: e,
              onApplyPageTemplate: b,
              onClose: C,
              onCloseAutoFocus: I,
              selectedGroupId: T,
              onGalleryGroupSelect: N,
            })),
          (y[5] = b),
          (y[6] = C),
          (y[7] = I),
          (y[8] = N),
          (y[9] = T),
          (y[10] = l))
        : (l = y[10])
      let M = l,
        P = T ?? "all"
      return (
        y[11] !== P ? ((u = (0, w.c3)(P)), (y[11] = P), (y[12] = u)) : (u = y[12]),
        y[13] !== N
          ? ((g = (e, t) =>
              N("all" === e ? null : { id: e, label: t, templateTypes: [], templates: { status: "ready", data: [] } })),
            (y[13] = N),
            (y[14] = g))
          : (g = y[14]),
        y[15] !== C || y[16] !== I || y[17] !== _ || y[18] !== M || y[19] !== u || y[20] !== g
          ? ((h = (0, r.jsx)(O, { openedAt: _, active: u, onSelect: g, onClose: C, onCloseAutoFocus: I, children: M })),
            (y[15] = C),
            (y[16] = I),
            (y[17] = _),
            (y[18] = M),
            (y[19] = u),
            (y[20] = g),
            (y[21] = h))
          : (h = y[21]),
        h
      )
    }
  },
  N7ab(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      l = a("AApV"),
      s = a("Uokk"),
      i = a("cZk2")
    a.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            a,
            o,
            c,
            d,
            u = (0, n.c)(14),
            { frame: p, onClose: m, onCloseAutoFocus: f, failed: g } = e,
            h = void 0 !== g && g
          if (
            (u[0] !== h || u[1] !== p
              ? ((t = () => {
                  h && p?.visit.setOutcome("error")
                }),
                (a = [p, h]),
                (u[0] = h),
                (u[1] = p),
                (u[2] = t),
                (u[3] = a))
              : ((t = u[2]), (a = u[3])),
            (0, l.useLayoutEffect)(t, a),
            p && h)
          ) {
            let e
            return (
              u[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, r.jsx)("p", {
                    role: "alert",
                    className: "py-4 text-center",
                    children: (0, r.jsx)(s.A, {
                      id: "space.gettingStarted.templatesLoadError",
                      defaultMessage: "Couldn\u2019t open templates",
                    }),
                  })),
                  (u[4] = e))
                : (e = u[4]),
              e
            )
          }
          return (
            u[5] !== m
              ? ((o = (e) => {
                  e || m()
                }),
                (u[5] = m),
                (u[6] = o))
              : (o = u[6]),
            u[7] !== h
              ? ((c = h
                  ? (0, r.jsx)(s.A, {
                      id: "space.gettingStarted.templatesLoadError",
                      defaultMessage: "Couldn\u2019t open templates",
                    })
                  : (0, r.jsx)(s.A, {
                      id: "space.gettingStarted.templatesLoading",
                      defaultMessage: "Loading templates\u2026",
                    })),
                (u[7] = h),
                (u[8] = c))
              : (c = u[8]),
            u[9] !== h || u[10] !== f || u[11] !== o || u[12] !== c
              ? ((d = (0, r.jsx)(i.k, { open: !0, onCloseAutoFocus: f, onOpenChange: o, failed: h, title: c })),
                (u[9] = h),
                (u[10] = f),
                (u[11] = o),
                (u[12] = c),
                (u[13] = d))
              : (d = u[13]),
            d
          )
        },
      },
    )
  },
  CLQ7(e, t, a) {
    let r = (0, a("H5Qk").YK)({
      forYou: { id: "space.create.forYou", defaultMessage: "For you" },
      workspace: { id: "space.create.workspace", defaultMessage: "Workspace" },
      page: { id: "space.create.tabs.pages", defaultMessage: "Pages" },
      slides: { id: "space.create.tabs.slides", defaultMessage: "Slides" },
      spreadsheet: { id: "space.create.tabs.sheets", defaultMessage: "Sheets" },
      images: { id: "space.create.tabs.images", defaultMessage: "Images" },
      sites: { id: "space.create.tabs.sites", defaultMessage: "Sites" },
    })
    a.d(
      t,
      {},
      {
        DZ: r,
        c3: function (e) {
          return "document" === e ? "page" : "presentation" === e ? "slides" : e
        },
        zr: function (e, t, a = !1) {
          return [
            { key: "all", name: e.formatMessage(r.forYou) },
            ...(t ? [{ key: "workspace", name: t }] : []),
            ...["page", "slides", "spreadsheet", "images"].map((t) => ({ key: t, name: e.formatMessage(r[t]) })),
            ...(a ? [{ key: "site", name: e.formatMessage(r.sites) }] : []),
          ]
        },
      },
    )
  },
  wgYf(e, t, a) {
    a.d(t, { $: () => T })
    var r = a("alUj"),
      n = a("niyd"),
      l = a("fo2r"),
      s = a("VsZQ"),
      i = a("NRR1"),
      o = a("e1xH"),
      c = a("AApV"),
      d = a("Uokk"),
      u = a("To5n"),
      p = a("ygO2"),
      m = a("MrQ5"),
      f = a("bVeK"),
      g = a("SGsN"),
      h = a("OoIX"),
      y = a("mXik"),
      _ = a("hlkZ"),
      x = a("OWtl"),
      b = a("soaw"),
      I = a("xXPA"),
      A = a("HS6h"),
      v = a("UxN3"),
      C = a("RZZB"),
      j = a("kK7d")
    function E(e) {
      let t,
        E,
        S,
        T,
        N,
        M,
        P,
        w,
        R,
        O,
        k,
        U,
        L,
        F,
        D,
        G,
        B,
        H,
        q,
        z,
        W,
        Q,
        Y,
        $,
        V,
        K,
        Z,
        J = (0, n.c)(33),
        { accountId: X, slidesEnabled: ee, onCreated: et } = e,
        ea = (0, l.gh)(x.u),
        er =
          ((H = (0, n.c)(18)),
          (q = (0, l.gh)(x.u)),
          (z = (0, s.A)()),
          (W = (0, u.Zp)()),
          (Q = (0, u.zy)()),
          (Y = (0, c.useRef)(null)),
          ($ = (0, c.useRef)(null)),
          (V = (0, c.useRef)(!1)),
          (K = (0, b.a)()),
          H[0] !== X || H[1] !== z || H[2] !== K || H[3] !== Q || H[4] !== W || H[5] !== et || H[6] !== q
            ? ((U = function (e) {
                if (V.current) return
                if (!/\.pptx$/i.test(e.name))
                  return void q
                    .get(g.Id)
                    .danger(
                      z.formatMessage({
                        id: "pages.templates.pptxOnly",
                        defaultMessage: "Choose a PowerPoint (.pptx) file.",
                      }),
                      { errorAnalytics: { toastId: "pages.templates.pptxOnly" } },
                    )
                V.current = !0
                let t = q.get(i.$M),
                  r = (0, i.hI)(q, X, t),
                  n = (0, C.WK)(
                    q,
                    {
                      pendingTitle: z.formatMessage(
                        { id: "pages.templates.importPending", defaultMessage: "Importing \u201C{name}\u201D" },
                        { name: e.name },
                      ),
                      successTitle: z.formatMessage(
                        { id: "pages.templates.importComplete", defaultMessage: "Imported \u201C{name}\u201D" },
                        { name: e.name },
                      ),
                    },
                    "template-import-toast",
                  )
                ;(async function () {
                  if (((0, h.Jx)(q), !t)) throw Error("Missing import identity")
                  let l = { accountId: X, userId: t },
                    s = $.current
                  if (
                    ((s &&
                      s.file.name === e.name &&
                      s.file.size === e.size &&
                      s.file.lastModified === e.lastModified) ||
                      ($.current = s = { file: e, key: crypto.randomUUID() }),
                    !s.sourceId)
                  ) {
                    let { uploadCodexFileAttachment: t } = await a.e(117753).then(() => a("RyQl")),
                      n = await t({
                        scope: q,
                        file: e,
                        signal: r.signal,
                        beforeRequest: () => r.signal.throwIfAborted(),
                      })
                    s.sourceId = n.fileId
                  }
                  ;(r.signal.throwIfAborted(),
                    null == s.page &&
                      (s.page = await q
                        .get(_.N3)
                        .mutateAsync({
                          accountId: X,
                          expectedIdentity: l,
                          signal: r.signal,
                          requestBody: {
                            destination: "personal_file_drive",
                            document_type: "granola_presentation",
                            title: e.name.replace(/\.pptx$/i, ""),
                            source_file_id: s.sourceId,
                            idempotency_key: s.key,
                          },
                        })),
                    r.signal.throwIfAborted())
                  let { metadata: i } = await j.CodexRequest.safePatch("/pages/{page_id}/metadata", {
                    parameters: { path: { page_id: s.page.metadata.page_id } },
                    requestBody: { template: { enabled: !0 } },
                    signal: r.signal,
                    expectedIdentity: l,
                  })
                  if ("template" !== i.namespace) throw Error("Could not mark imported slides")
                  let o = { ...s.page, metadata: i }
                  ;(($.current = null),
                    r.signal.throwIfAborted(),
                    (0, _.Ok)(q, X, o),
                    n.complete(),
                    K() && et(),
                    (0, y.U)(q, W, Q, X, o.metadata.page_id, { personal: !0 }))
                })()
                  .catch(() => {
                    ;(n.close(),
                      r.signal.aborted ||
                        q
                          .get(g.Id)
                          .danger(
                            z.formatMessage(
                              $.current?.page
                                ? {
                                    id: "pages.templates.markImportFailed",
                                    defaultMessage:
                                      "Slides imported, but couldn\u2019t mark them as a template. Select the same file to retry.",
                                    description: "A PowerPoint import was saved but marking it as a template failed",
                                  }
                                : {
                                    id: "pages.templates.pptxImportFailed",
                                    defaultMessage: "Couldn\u2019t import this PowerPoint file. Try again.",
                                    description: "Error importing a presentation template",
                                  },
                            ),
                            { errorAnalytics: { toastId: "pages.templates.pptxImportFailed" } },
                          ))
                  })
                  .finally(() => {
                    ;((V.current = !1), r.stop())
                  })
              }),
              (H[0] = X),
              (H[1] = z),
              (H[2] = K),
              (H[3] = Q),
              (H[4] = W),
              (H[5] = et),
              (H[6] = q),
              (H[7] = U))
            : (U = H[7]),
          (Z = U),
          H[8] !== z
            ? ((L = z.formatMessage({
                id: "pages.templates.choosePptx",
                defaultMessage: "Choose a PowerPoint template",
              })),
              (H[8] = z),
              (H[9] = L))
            : (L = H[9]),
          H[10] !== Z
            ? ((F = (e) => {
                let t = e.currentTarget.files?.[0]
                ;((e.currentTarget.value = ""), t && Z(t))
              }),
              (H[10] = Z),
              (H[11] = F))
            : (F = H[11]),
          H[12] !== L || H[13] !== F
            ? ((D = (0, r.jsx)("input", {
                ref: Y,
                className: "hidden",
                type: "file",
                accept: ".pptx",
                "aria-label": L,
                onChange: F,
              })),
              (H[12] = L),
              (H[13] = F),
              (H[14] = D))
            : (D = H[14]),
          H[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((G = (0, r.jsx)(m.ms.Item, {
                leftIcon: (0, r.jsx)(v.b5, { icon: { assets: { 16: I.U, 20: A.D } } }),
                onSelect: () => Y.current?.click(),
                children: (0, r.jsx)(d.A, { id: "libraryNext.create.uploadMenu", defaultMessage: "Upload files" }),
              })),
              (H[15] = G))
            : (G = H[15]),
          H[16] !== D ? ((B = { input: D, item: G }), (H[16] = D), (H[17] = B)) : (B = H[17]),
          B),
        en = (0, l._U)(o.hm, "granola_presentation"),
        { data: el } = (0, l.Ul)(o.j9),
        es = ee && el?.artifact_blank_creation_via_yjs_renderer_enabled === !0,
        ei = (0, s.A)(),
        eo = (0, u.zy)(),
        ec = (0, u.Zp)(),
        [ed, eu] = (0, c.useState)(!1),
        ep = (0, c.useRef)(!1),
        em = (0, c.useRef)(null),
        ef = (0, b.a)()
      J[0] !== X || J[1] !== ei || J[2] !== ef || J[3] !== eo || J[4] !== ec || J[5] !== et || J[6] !== ea
        ? ((t = function (e) {
            if (ep.current) return
            ;((ep.current = !0), eu(!0))
            let t = (0, i.hI)(ea, X)
            ;(async function () {
              if ("page" === e) {
                let { createAndOpenPage: e } = await a.e(461515).then(() => a("s4OC"))
                ;(t.signal.throwIfAborted(), ef() && e(ea, et, { namespace: "template" }))
                return
              }
              ;(0, h.Jx)(ea)
              let r = ea.get(i.$M),
                n = em.current ?? crypto.randomUUID()
              em.current = n
              let l = await ea
                .get(_.N3)
                .mutateAsync({
                  accountId: X,
                  expectedIdentity: null == r ? void 0 : { accountId: X, userId: r },
                  signal: t.signal,
                  requestBody: {
                    destination: "personal_file_drive",
                    document_type: e,
                    namespace: "template",
                    title: "",
                    idempotency_key: n,
                  },
                })
              ;(t.signal.throwIfAborted(),
                (em.current = null),
                (0, _.Ok)(ea, X, l),
                ef() && (et(), (0, y.U)(ea, ec, eo, X, l.metadata.page_id, { personal: !0 })))
            })()
              .catch(() => {
                ef() &&
                  !t.signal.aborted &&
                  ea
                    .get(g.Id)
                    .danger(
                      ei.formatMessage({
                        id: "pages.templates.blankCreateFailed",
                        defaultMessage: "Couldn\u2019t create template. Try again.",
                      }),
                      { errorAnalytics: { toastId: "pages.templates.blankCreateFailed" } },
                    )
              })
              .finally(() => {
                ;(t.stop(), (ep.current = !1), ef() && eu(!1))
              })
          }),
          (J[0] = X),
          (J[1] = ei),
          (J[2] = ef),
          (J[3] = eo),
          (J[4] = ec),
          (J[5] = et),
          (J[6] = ea),
          (J[7] = t))
        : (t = J[7])
      let eg = t
      return (
        J[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, r.jsx)(f.xFs, {})),
            (S = (0, r.jsx)(d.A, { id: "space.templates.new", defaultMessage: "Template" })),
            (J[8] = E),
            (J[9] = S))
          : ((E = J[8]), (S = J[9])),
        J[10] !== ed
          ? ((T = (0, r.jsxs)(p.$, {
              color: "primary",
              radius: "full",
              size: "pageAction",
              disabled: ed,
              children: [E, S],
            })),
            (J[10] = ed),
            (J[11] = T))
          : (T = J[11]),
        J[12] !== eg ? ((N = () => eg("page")), (J[12] = eg), (J[13] = N)) : (N = J[13]),
        J[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, r.jsx)(d.A, { id: "space.templates.newPage", defaultMessage: "Page" })), (J[14] = M))
          : (M = J[14]),
        J[15] !== N
          ? ((P = (0, r.jsx)(m.ms.Item, { LeftIcon: f.oQS, onSelect: N, children: M })), (J[15] = N), (J[16] = P))
          : (P = J[16]),
        J[17] !== es || J[18] !== eg
          ? ((w =
              es &&
              (0, r.jsx)(m.ms.Item, {
                LeftIcon: f.AdV,
                onSelect: () => eg("granola_presentation"),
                children: (0, r.jsx)(d.A, { id: "space.templates.newSlides", defaultMessage: "Slides" }),
              })),
            (J[17] = es),
            (J[18] = eg),
            (J[19] = w))
          : (w = J[19]),
        J[20] !== en || J[21] !== ee || J[22] !== er.item
          ? ((R = en && ee && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(m.ms.Separator, {}), er.item] })),
            (J[20] = en),
            (J[21] = ee),
            (J[22] = er.item),
            (J[23] = R))
          : (R = J[23]),
        J[24] !== ed || J[25] !== T || J[26] !== P || J[27] !== w || J[28] !== R
          ? ((O = (0, r.jsxs)(m.Ab, {
              align: "end",
              contentWidth: "sm",
              modal: !0,
              disabled: ed,
              triggerButton: T,
              children: [P, w, R],
            })),
            (J[24] = ed),
            (J[25] = T),
            (J[26] = P),
            (J[27] = w),
            (J[28] = R),
            (J[29] = O))
          : (O = J[29]),
        J[30] !== O || J[31] !== er.input
          ? ((k = (0, r.jsxs)(r.Fragment, { children: [er.input, O] })), (J[30] = O), (J[31] = er.input), (J[32] = k))
          : (k = J[32]),
        k
      )
    }
    var S = a("OMIV")
    function T(e) {
      let t,
        a,
        c,
        d,
        u = (0, n.c)(14),
        p = (0, s.A)(),
        m = (0, l.Ul)(o.pagesEnabled$),
        f = (0, l.Ul)(o._s),
        g = (0, l._U)(S.JW, "4043188516"),
        h = (0, l.Ul)(i.DO),
        y = (0, l.Ul)(i.$M),
        _ = (0, l._U)(o.H6, "granola_presentation")
      if (!m || !f || !g || !h || !y) {
        let e
        return (u[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = {}), (u[0] = e)) : (e = u[0]), e)
      }
      return (
        u[1] !== p
          ? ((t = p.formatMessage({ id: "space.templates.blankPickerTitle", defaultMessage: "Templates" })),
            (u[1] = p),
            (u[2] = t))
          : (t = u[2]),
        u[3] !== h || u[4] !== y ? ((a = JSON.stringify([h, y])), (u[3] = h), (u[4] = y), (u[5] = a)) : (a = u[5]),
        u[6] !== h || u[7] !== e || u[8] !== _ || u[9] !== a
          ? ((c = (0, r.jsx)(E, { accountId: h, slidesEnabled: _, onCreated: e }, a)),
            (u[6] = h),
            (u[7] = e),
            (u[8] = _),
            (u[9] = a),
            (u[10] = c))
          : (c = u[10]),
        u[11] !== t || u[12] !== c
          ? ((d = { title: t, action: c }), (u[11] = t), (u[12] = c), (u[13] = d))
          : (d = u[13]),
        d
      )
    }
  },
  OpPi(e, t, a) {
    var r = a("fo2r"),
      n = a("OWtl")
    let l = (0, r.vP)(n.u, !1)
    a.d(
      t,
      {},
      {
        O: async function (e, t) {
          if (!e.get(l)) {
            e.set(l, !0)
            try {
              await t()
            } finally {
              e.set(l, !1)
            }
          }
        },
        q: l,
      },
    )
  },
  xXPA(e, t, a) {
    let r = (0, a("xvF4").a)({
      name: "arrow-up-line-horizontal-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.807861, y: 2.182129, width: 10.383789, height: 11.677246 },
        visualBounds: { x: 2.807861, y: 2.182129, width: 10.383789, height: 11.677246 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.807861, y: 2.182129, width: 10.383789, height: 11.677246 },
        center: { x: 7.999756, y: 8.020752 },
        insets: { top: 2.182129, right: 2.80835, bottom: 2.140625, left: 2.807861 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 8.020752 }, foreground: { x: 7.999756, y: 8.020752 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.6625 12.8125c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-9.325c-0.3 0-0.525-0.2375-0.525-0.525 0-0.2875 0.225-0.525 0.525-0.525h9.325z" fill="currentColor"/> <path d="M7.275 2.4875c0.375-0.375 0.975-0.4 1.375-0.075l0.075 0.075 2.975 2.975c0.2125 0.2 0.2125 0.5375 0 0.7375-0.2 0.2125-0.5375 0.2125-0.7375 0l-2.4375-2.4375v6.7375c0 0.2875-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-6.7375l-2.4375 2.4375c-0.2 0.2125-0.5375 0.2125-0.7375 0-0.2125-0.2-0.2125-0.5375 0-0.7375l2.975-2.975z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { U: r })
  },
}
//# sourceMappingURL=649701.7d090bedbc.js.map
