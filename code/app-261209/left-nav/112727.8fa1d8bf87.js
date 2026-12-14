export const __rspack_esm_ids = [112727]
export const __webpack_modules__ = {
  j1z6(e, t, l) {
    l.d(
      t,
      {},
      {
        J: function (e, t) {
          return "" !== e && t === e
        },
        t: function (e, t, l = !1) {
          let a = e ?? t,
            n = a.trim()
          return {
            isInvalid: null != e && 0 === n.length,
            title: a,
            update: null != e && n.length > 0 && (n !== t || l) ? { title: n } : null,
          }
        },
      },
    )
  },
  GwGG(e, t, l) {
    var a = l("alUj"),
      n = l("niyd"),
      i = l("Uokk"),
      s = l("VsZQ"),
      r = l("zLIa")
    function d(e) {
      return (0, a.jsx)("strong", { children: e })
    }
    l.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            l = (0, n.c)(2),
            { siteSlug: s } = e
          return (
            l[0] !== s
              ? ((t = (0, a.jsx)(i.A, {
                  id: "appgenSettings.deleteDialog.subtitle",
                  defaultMessage:
                    "Deleting your site will take it offline permanently and delete any data users have uploaded. Please type <strong>{siteSlug}</strong> below:",
                  values: { siteSlug: s, strong: d },
                })),
                (l[0] = s),
                (l[1] = t))
              : (t = l[1]),
            t
          )
        },
        U: function (e) {
          let t,
            l,
            i,
            d = (0, n.c)(11),
            { siteSlug: o, confirmationSlug: u, onChange: c, pending: h, autoFocus: g } = e,
            f = void 0 === g || g,
            p = (0, s.A)()
          return (
            d[0] !== p
              ? ((t = p.formatMessage({
                  id: "appgenSettings.deleteDialog.slugInputLabel",
                  defaultMessage: "Site slug",
                })),
                (d[0] = p),
                (d[1] = t))
              : (t = d[1]),
            d[2] !== c ? ((l = (e) => c(e.target.value)), (d[2] = c), (d[3] = l)) : (l = d[3]),
            d[4] !== f || d[5] !== u || d[6] !== h || d[7] !== o || d[8] !== t || d[9] !== l
              ? ((i = (0, a.jsx)(r.pd, {
                  variant: "code",
                  "aria-label": t,
                  autoFocus: f,
                  disabled: h,
                  placeholder: o,
                  spellCheck: !1,
                  type: "text",
                  value: u,
                  onChange: l,
                })),
                (d[4] = f),
                (d[5] = u),
                (d[6] = h),
                (d[7] = o),
                (d[8] = t),
                (d[9] = l),
                (d[10] = i))
              : (i = d[10]),
            i
          )
        },
      },
    )
  },
  oQXM(e, t, l) {
    l.d(t, { ConfirmLibraryItemsDialog: () => Y, RenameLibraryItemDialog: () => G })
    var a = l("alUj"),
      n = l("niyd"),
      i = l("dSuP"),
      s = l("D015"),
      r = l("XIq5"),
      d = l("aIId"),
      o = l("fo2r"),
      u = l("AApV"),
      c = l("VsZQ"),
      h = l("Uokk"),
      g = l("SQbA"),
      f = l("j1z6"),
      p = l("QGkM"),
      m = l("GwGG"),
      y = l("SPnB"),
      x = l("ygO2"),
      b = l("fUne"),
      v = l("mUDD"),
      _ = l("HOLv"),
      j = l("zLIa"),
      A = l("bWX0"),
      I = l("O8Pw"),
      T = l("NRR1"),
      w = l("NYHa"),
      N = l("yGJW"),
      M = l("cGrE"),
      C = l("jU86"),
      E = l("rFad"),
      D = l("wiWU")
    function S(e) {
      let t,
        l,
        i = (0, n.c)(20),
        { selection: s, pageCount: r, hasRetainedPages: d } = e,
        o = void 0 === r ? 0 : r,
        u = void 0 !== d && d,
        g = (0, c.A)(),
        { files: f, folders: p, favorites: m, sites: y, retainedProviders: x, hasOtherRetainedItems: b } = s,
        v = x.size > 0 || b || u
      if (0 === o && 0 === y.length && 0 === p.length && !v) {
        if (0 === m.length) {
          let e
          return (
            i[0] !== f.length
              ? ((e = (0, a.jsx)(h.A, {
                  id: "libraryNext.delete.trashFilesDescription",
                  defaultMessage:
                    "{count, plural, one {This file will be moved to Trash and permanently deleted after 30 days} other {These files will be moved to Trash and permanently deleted after 30 days}}",
                  values: { count: f.length },
                })),
                (i[0] = f.length),
                (i[1] = e))
              : (e = i[1]),
            e
          )
        }
        if (0 === f.length) {
          let e
          return (
            i[2] !== m.length
              ? ((e = (0, a.jsx)(h.A, {
                  id: "libraryNext.delete.favoritesDescription",
                  defaultMessage:
                    "{count, plural, one {This item will be removed from your favorites and library} other {These items will be removed from your favorites and library}}",
                  values: { count: m.length },
                })),
                (i[2] = m.length),
                (i[3] = e))
              : (e = i[3]),
            e
          )
        }
      }
      if (0 === o && 0 === y.length && 0 === f.length && 0 === m.length && !v) {
        let e
        return (
          i[4] !== p.length
            ? ((e = (0, a.jsx)(h.A, {
                id: "libraryNext.delete.foldersDescription",
                defaultMessage:
                  "{count, plural, one {# folder and all its files and subfolders will be permanently deleted} other {# folders and all their files and subfolders will be permanently deleted}}",
                values: { count: p.length },
              })),
              (i[4] = p.length),
              (i[5] = e))
            : (e = i[5]),
          e
        )
      }
      let _ = y.length,
        j = f.length,
        A = m.length,
        I = p.length,
        T = f.length + p.length > 0,
        w = x.size > 0
      return (
        i[6] !== g || i[7] !== x ? ((t = g.formatList([...x])), (i[6] = g), (i[7] = x), (i[8] = t)) : (t = i[8]),
        i[9] !== m.length ||
        i[10] !== f.length ||
        i[11] !== p.length ||
        i[12] !== b ||
        i[13] !== u ||
        i[14] !== o ||
        i[15] !== y.length ||
        i[16] !== T ||
        i[17] !== w ||
        i[18] !== t
          ? ((l = (0, a.jsx)(h.A, {
              id: "libraryNext.delete.mixedSelectionWithSitesDescription",
              defaultMessage:
                "{siteCount, plural, =0 {} one {# site will be taken offline permanently and its uploaded data will be deleted. } other {# sites will be taken offline permanently and their uploaded data will be deleted. }}{pageCount, plural, =0 {} one {# page and its nested pages will be moved to Trash. } other {# pages and their nested pages will be moved to Trash. }}{fileCount, plural, =0 {} one {# file will be moved to Trash and permanently deleted after 30 days. } other {# files will be moved to Trash and permanently deleted after 30 days. }}{favoriteCount, plural, =0 {} one {# item will be removed from your favorites and library{hasFiles, select, true { immediately} other {}}. } other {# items will be removed from your favorites and library{hasFiles, select, true { immediately} other {}}. }}{folderCount, plural, =0 {} one {# folder and all its files and subfolders will be permanently deleted. } other {# folders and all their files and subfolders will be permanently deleted. }}{hasProviders, select, true {{providers} files can\u2019t be deleted and will remain in your library. } other {}}{hasOtherRetainedItems, select, true {Items you don\u2019t have permission to delete will remain in your library. } other {}}{hasRetainedPages, select, true {Pages you don\u2019t have permission to delete will remain in your Space.} other {}}",
              values: {
                pageCount: o,
                siteCount: _,
                hasRetainedPages: u,
                fileCount: j,
                favoriteCount: A,
                folderCount: I,
                hasFiles: T,
                hasProviders: w,
                providers: t,
                hasOtherRetainedItems: b,
              },
            })),
            (i[9] = m.length),
            (i[10] = f.length),
            (i[11] = p.length),
            (i[12] = b),
            (i[13] = u),
            (i[14] = o),
            (i[15] = y.length),
            (i[16] = T),
            (i[17] = w),
            (i[18] = t),
            (i[19] = l))
          : (l = i[19]),
        l
      )
    }
    var R = l("UxLW"),
      L = l("TCFx"),
      P = l("uNsz"),
      k = l("e7El"),
      F = l("TtRA"),
      O = l("TVpO")
    function G(e) {
      let t,
        l,
        i,
        s,
        r,
        d,
        u = (0, n.c)(12)
      return (
        u[0] !== e
          ? (({ accountId: t, userId: i, ...l } = e), (u[0] = e), (u[1] = t), (u[2] = l), (u[3] = i))
          : ((t = u[1]), (l = u[2]), (i = u[3])),
        u[4] !== t || u[5] !== i ? ((s = { accountId: t, userId: i }), (u[4] = t), (u[5] = i), (u[6] = s)) : (s = u[6]),
        u[7] !== l ? ((r = (0, a.jsx)(U, { ...l })), (u[7] = l), (u[8] = r)) : (r = u[8]),
        u[9] !== s || u[10] !== r
          ? ((d = (0, a.jsx)(o.Ui, { scope: C.oD, value: s, children: r })), (u[9] = s), (u[10] = r), (u[11] = d))
          : (d = u[11]),
        d
      )
    }
    function U(e) {
      let t,
        l,
        i,
        s,
        d,
        g,
        f,
        p,
        m,
        I,
        w,
        N,
        M,
        E,
        D,
        S,
        R,
        L,
        O,
        G,
        U,
        Y,
        z,
        B,
        q,
        H = (0, n.c)(83),
        { entry: $, initialName: Q, onCloseAutoFocus: W, onClose: V } = e,
        X = (0, o.gh)(C.oD),
        [J, Z] = (0, u.useState)(!0)
      H[0] !== V
        ? ((t = () => {
            ;(Z(!1), V())
          }),
          (H[0] = V),
          (H[1] = t))
        : (t = H[1])
      let K = t
      H[2] !== $ ? ((l = (0, P.K$)($)), (H[2] = $), (H[3] = l)) : (l = H[3])
      let ee = l,
        et = (0, o.Ul)(T.DO),
        el = (0, o.Ul)(y.chatGptAuthenticatedUserId$),
        ea = Q ?? $.node.name
      H[4] !== $.node.kind || H[5] !== ea || H[6] !== ee
        ? ((i = ee || "file" !== $.node.kind ? null : (0, A.Zo)(ea)),
          (H[4] = $.node.kind),
          (H[5] = ea),
          (H[6] = ee),
          (H[7] = i))
        : (i = H[7])
      let en = i
      H[8] !== $.node.name || H[9] !== en
        ? ((s = null == en ? "" : $.node.name.slice($.node.name.lastIndexOf("."))),
          (H[8] = $.node.name),
          (H[9] = en),
          (H[10] = s))
        : (s = H[10])
      let ei = s
      H[11] !== ei.length || H[12] !== ea
        ? ((d = () => ea.slice(0, ea.length - ei.length)), (H[11] = ei.length), (H[12] = ea), (H[13] = d))
        : (d = H[13])
      let [es, er] = (0, u.useState)(d),
        [ed, eo] = (0, u.useState)(),
        eu = (0, c.A)(),
        ec = (0, u.useId)(),
        eh = (0, u.useId)()
      H[14] !== es ? ((g = es.trim()), (H[14] = es), (H[15] = g)) : (g = H[15])
      let eg = g,
        ef = `${eg}${ei}`
      H[16] !== $.node.kind || H[17] !== eu || H[18] !== es
        ? ((f = "directory" === $.node.kind ? (0, F.R)(eu, es) : void 0),
          (H[16] = $.node.kind),
          (H[17] = eu),
          (H[18] = es),
          (H[19] = f))
        : (f = H[19])
      let ep = f
      if (!ee && "file" === $.node.kind && eg && (0, A.Zo)(ef) !== en) {
        let e
        ;(H[20] !== eu
          ? ((e = eu.formatMessage({
              id: "libraryNext.rename.extensionChange",
              defaultMessage: "File extensions cannot be changed",
            })),
            (H[20] = eu),
            (H[21] = e))
          : (e = H[21]),
          (ep = e))
      }
      let em = !eg || ef === ea || null != ep || (ee && (et !== X.value.accountId || el !== (X.value.userId ?? null))),
        ey = (0, o._U)(k.SA, $.node.id),
        ex = ep ?? ed
      ;(H[22] !== W
        ? ((p = { "aria-describedby": void 0, onCloseAutoFocus: W }), (H[22] = W), (H[23] = p))
        : (p = H[23]),
        H[24] !== K || H[25] !== ey
          ? ((m = (e) => {
              e || ey || K()
            }),
            (H[24] = K),
            (H[25] = ey),
            (H[26] = m))
          : (m = H[26]),
        H[27] !== K || H[28] !== $ || H[29] !== ef || H[30] !== ey || H[31] !== em || H[32] !== X
          ? ((I = (e) => {
              ;(e.preventDefault(),
                ey ||
                  em ||
                  (eo(void 0),
                  (0, k.Q7)(X, $, { type: "rename", name: ef }, !1, { onRenameError: eo }).then((e) => {
                    e && K()
                  })))
            }),
            (H[27] = K),
            (H[28] = $),
            (H[29] = ef),
            (H[30] = ey),
            (H[31] = em),
            (H[32] = X),
            (H[33] = I))
          : (I = H[33]),
        H[34] !== $.node.kind || H[35] !== ee
          ? ((w = (0, a.jsx)(v.OO, {
              children: (0, a.jsx)(v.c7, {
                title: (0, a.jsx)(b.L3, {
                  children: ee
                    ? (0, a.jsx)(h.A, { id: "libraryNext.rename.siteTitle", defaultMessage: "Rename site" })
                    : (0, a.jsx)(h.A, {
                        id: "libraryNext.rename.itemTitle",
                        defaultMessage: "{kind, select, directory {Rename folder} other {Rename file}}",
                        values: { kind: $.node.kind },
                      }),
                }),
              }),
            })),
            (H[34] = $.node.kind),
            (H[35] = ee),
            (H[36] = w))
          : (w = H[36]),
        H[37] !== $.node.kind || H[38] !== ee
          ? ((N = ee
              ? (0, a.jsx)(h.A, { id: "libraryNext.rename.siteName", defaultMessage: "Site name" })
              : (0, a.jsx)(h.A, {
                  id: "libraryNext.rename.itemName",
                  defaultMessage: "{kind, select, directory {Folder name} other {File name}}",
                  values: { kind: $.node.kind },
                })),
            (H[37] = $.node.kind),
            (H[38] = ee),
            (H[39] = N))
          : (N = H[39]))
      let eb = ee ? 100 : void 0,
        ev = null != ex,
        e_ = (null != ex && ec) || (ei && eh) || void 0
      return (
        H[40] !== ei || H[41] !== eh
          ? ((M = ei
              ? (0, a.jsx)("span", {
                  id: eh,
                  className: "text-secondary select-none",
                  "aria-hidden": "true",
                  children: ei,
                })
              : void 0),
            (H[40] = ei),
            (H[41] = eh),
            (H[42] = M))
          : (M = H[42]),
        H[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (e) => {
              ;(er(e.target.value), eo(void 0))
            }),
            (H[43] = E))
          : (E = H[43]),
        H[44] !== es || H[45] !== ey || H[46] !== eb || H[47] !== ev || H[48] !== e_ || H[49] !== M
          ? ((D = (0, a.jsx)(j.pd, {
              autoFocus: !0,
              name: "name",
              maxLength: eb,
              autoComplete: "off",
              readOnly: ey,
              "aria-invalid": ev,
              "aria-describedby": e_,
              trailingInlineControl: M,
              value: es,
              onChange: E,
              required: !0,
            })),
            (H[44] = es),
            (H[45] = ey),
            (H[46] = eb),
            (H[47] = ev),
            (H[48] = e_),
            (H[49] = M),
            (H[50] = D))
          : (D = H[50]),
        H[51] !== N || H[52] !== D
          ? ((S = (0, a.jsxs)("label", { className: "flex flex-col gap-2", children: [N, D] })),
            (H[51] = N),
            (H[52] = D),
            (H[53] = S))
          : (S = H[53]),
        H[54] !== ec || H[55] !== ex
          ? ((R =
              null == ex
                ? null
                : (0, a.jsxs)("p", {
                    id: ec,
                    role: "alert",
                    className: "mt-2 flex items-center gap-1.5 text-default",
                    children: [
                      (0, a.jsx)(_.I, { asset: r.s, className: "shrink-0 -translate-y-px text-danger" }),
                      (0, a.jsx)("span", { className: "min-w-0 wrap-break-word", children: ex }),
                    ],
                  })),
            (H[54] = ec),
            (H[55] = ex),
            (H[56] = R))
          : (R = H[56]),
        H[57] !== S || H[58] !== R
          ? ((L = (0, a.jsxs)(v.OO, { children: [S, R] })), (H[57] = S), (H[58] = R), (H[59] = L))
          : (L = H[59]),
        H[60] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (0, a.jsx)(h.A, { id: "libraryNext.dialog.cancel", defaultMessage: "Cancel" })), (H[60] = O))
          : (O = H[60]),
        H[61] !== K || H[62] !== ey
          ? ((G = (0, a.jsx)(x.$, { color: "secondary", disabled: ey, onClick: K, children: O })),
            (H[61] = K),
            (H[62] = ey),
            (H[63] = G))
          : (G = H[63]),
        H[64] !== ey
          ? ((U = (0, a.jsx)(h.A, {
              id: "libraryNext.rename.submitStatus",
              defaultMessage: "{pending, select, true {Renaming\u2026} other {Rename}}",
              values: { pending: ey },
            })),
            (H[64] = ey),
            (H[65] = U))
          : (U = H[65]),
        H[66] !== ey || H[67] !== em || H[68] !== U
          ? ((Y = (0, a.jsx)(x.$, { type: "submit", color: "primary", loading: ey, disabled: em, children: U })),
            (H[66] = ey),
            (H[67] = em),
            (H[68] = U),
            (H[69] = Y))
          : (Y = H[69]),
        H[70] !== G || H[71] !== Y
          ? ((z = (0, a.jsx)(v.OO, { children: (0, a.jsxs)(v.Es, { children: [G, Y] }) })),
            (H[70] = G),
            (H[71] = Y),
            (H[72] = z))
          : (z = H[72]),
        H[73] !== I || H[74] !== w || H[75] !== L || H[76] !== z
          ? ((B = (0, a.jsxs)(v.R4, { as: "form", onSubmit: I, children: [w, L, z] })),
            (H[73] = I),
            (H[74] = w),
            (H[75] = L),
            (H[76] = z),
            (H[77] = B))
          : (B = H[77]),
        H[78] !== J || H[79] !== B || H[80] !== p || H[81] !== m
          ? ((q = (0, a.jsx)(b.lG, { open: J, showDialogClose: !1, contentProps: p, onOpenChange: m, children: B })),
            (H[78] = J),
            (H[79] = B),
            (H[80] = p),
            (H[81] = m),
            (H[82] = q))
          : (q = H[82]),
        q
      )
    }
    function Y(e) {
      let t,
        l,
        i,
        s,
        r,
        d,
        u = (0, n.c)(12)
      return (
        u[0] !== e
          ? (({ accountId: t, userId: i, ...l } = e), (u[0] = e), (u[1] = t), (u[2] = l), (u[3] = i))
          : ((t = u[1]), (l = u[2]), (i = u[3])),
        u[4] !== t || u[5] !== i ? ((s = { accountId: t, userId: i }), (u[4] = t), (u[5] = i), (u[6] = s)) : (s = u[6]),
        u[7] !== l ? ((r = (0, a.jsx)(z, { ...l })), (u[7] = l), (u[8] = r)) : (r = u[8]),
        u[9] !== s || u[10] !== r
          ? ((d = (0, a.jsx)(o.Ui, { scope: C.oD, value: s, children: r })), (u[9] = s), (u[10] = r), (u[11] = d))
          : (d = u[11]),
        d
      )
    }
    function z(e) {
      let t,
        l,
        r,
        _,
        A,
        F,
        G,
        U,
        Y,
        z,
        K,
        ee,
        et,
        el,
        ea,
        en,
        ei,
        es,
        er,
        ed,
        eo,
        eu,
        ec = (0, n.c)(138),
        {
          onClose: eh,
          analyticsContext: eg,
          viewMode: ef,
          libraryOrigin: ep,
          entries: em,
          pages: ey,
          hasRetainedPages: ex,
          bulk: eb,
          action: ev,
          onCompleted: e_,
          onOptimisticallyRemoved: ej,
        } = e,
        eA = void 0 === ep ? M._0 : ep,
        eI = void 0 !== ex && ex,
        eT = void 0 !== eb && eb,
        ew = void 0 === ev ? "delete" : ev,
        eN = (0, o.gh)(C.oD),
        eM = (0, c.A)(),
        [eC, eE] = (0, u.useState)(!0)
      ec[0] !== eh
        ? ((t = () => {
            ;(eE(!1), eh())
          }),
          (ec[0] = eh),
          (ec[1] = t))
        : (t = ec[1])
      let eD = t,
        eS = (0, o.Ul)(T.DO),
        eR = (0, o.Ul)(y.chatGptAuthenticatedUserId$),
        [eL, eP] = (0, u.useState)(em)
      ec[2] !== ey ? ((l = ey ?? []), (ec[2] = ey), (ec[3] = l)) : (l = ec[3])
      let [ek, eF] = (0, u.useState)(l),
        eO = (0, I.Tq)(),
        eG = ek.length > 0,
        eU = "restore" === ew,
        eY = "deleteForever" === ew,
        [ez, eB] = (0, u.useState)(!1),
        eq = (function (e) {
          let t = [],
            l = [],
            a = [],
            n = [],
            i = new Set(),
            s = !1
          for (let r of e)
            if ((0, P.YS)(r))
              (0, P.K$)(r) ? n.push(r) : (0, P.e_)(r) ? a.push(r) : "directory" === r.node.kind ? l.push(r) : t.push(r)
            else {
              let e = (0, L.sm)(r),
                t = (0, R.OM)(e) ? null : (0, R.IN)(e)
              null != t ? i.add(t) : (s = !0)
            }
          return { files: t, folders: l, favorites: a, sites: n, retainedProviders: i, hasOtherRetainedItems: s }
        })(eL),
        [eH, e$] = (0, u.useState)(""),
        eQ = !eT && 1 === em.length && (ey?.length ?? 0) === 0
      ec[4] !== eM
        ? ((r = eM.formatMessage({
            id: "libraryNext.delete.sitesConfirmationPhrase",
            defaultMessage: "delete my sites",
          })),
          (ec[4] = eM),
          (ec[5] = r))
        : (r = ec[5])
      let eW = r
      ec[6] !== eM
        ? ((_ = eM.formatMessage({
            id: "libraryNext.delete.sitesConfirmationInstructionInline",
            defaultMessage: "Type this phrase to confirm:",
          })),
          (ec[6] = eM),
          (ec[7] = _))
        : (_ = ec[7])
      let eV = _,
        eX = eS === eN.value.accountId && eR === (eN.value.userId ?? null),
        eJ = ("delete" === ew ? eq.sites : []).flatMap(J)
      ec[8] !== eX || ec[9] !== eN
        ? ((A = (e) => {
            let { projectId: t } = e
            return {
              queryKey: [...g.D2, t, eN.value.accountId, eN.value.userId],
              queryFn: (e) => {
                let { signal: l } = e
                return (0, p.kX)(t, l, eN.get(C.c7))
              },
              enabled: eX,
              retry: !1,
              staleTime: 0,
            }
          }),
          (ec[8] = eX),
          (ec[9] = eN),
          (ec[10] = A))
        : (A = ec[10])
      let eZ = (0, d.E)({ queries: (eQ ? eJ : []).map(A) }, eN.queryClient)
      ec[11] !== eZ ? ((F = eZ.every(X)), (ec[11] = eZ), (ec[12] = F)) : (F = ec[12])
      let eK = F
      ec[13] !== eW || ec[14] !== eH || ec[15] !== eQ || ec[16] !== eZ
        ? ((G = eQ
            ? eZ.every((e) => {
                let { data: t, isError: l } = e
                return l || (null != t && (0, f.J)(t.slug, eH))
              })
            : eH === eW),
          (ec[13] = eW),
          (ec[14] = eH),
          (ec[15] = eQ),
          (ec[16] = eZ),
          (ec[17] = G))
        : (G = ec[17])
      let e0 = G
      ec[18] !== eQ || ec[19] !== eZ
        ? ((U = (e, t) => {
            let { entry: l } = e
            return eQ && (null == eZ[t].data || eZ[t].isError) ? [] : [l.node.id]
          }),
          (ec[18] = eQ),
          (ec[19] = eZ),
          (ec[20] = U))
        : (U = ec[20])
      let e1 = new Set(eJ.flatMap(U)),
        e5 = eJ.length > 0 && (!eX || !eK || !e0),
        e2 = "delete" === ew ? eL.filter((e) => (0, P.YS)(e) && (!(0, P.K$)(e) || e1.has(e.node.id))) : eL,
        e3 = "delete" === ew ? [...eq.files, ...eq.folders] : eL.filter(V),
        e4 = eq.folders.length > 0,
        e6 = !eT && e4 && 1 === eL.length,
        e7 = "delete" === ew && eq.favorites.length > 0,
        e8 = e3.length > 0,
        e9 = eJ.length > 0
      if (!e9 || !eQ || eG || eI || e8 || e7 || 0 !== eq.retainedProviders.size || eq.hasOtherRetainedItems)
        if (eG || eI || e9) {
          let e
          ;(ec[21] !== eI || ec[22] !== ek.length || ec[23] !== eq
            ? ((e = (0, a.jsx)(S, { selection: eq, pageCount: ek.length, hasRetainedPages: eI })),
              (ec[21] = eI),
              (ec[22] = ek.length),
              (ec[23] = eq),
              (ec[24] = e))
            : (e = ec[24]),
            (Y = e))
        } else if (eL.some(W)) {
          let e
          ;(ec[25] !== eU
            ? ((e = (0, a.jsx)("p", {
                children: eU
                  ? (0, a.jsx)(h.A, {
                      id: "libraryNext.restore.spaceContentsDescription",
                      defaultMessage: "The selected items and their contents will be restored",
                    })
                  : (0, a.jsx)(h.A, {
                      id: "libraryNext.delete.foreverSpaceContentsDescription",
                      defaultMessage:
                        "The selected items and their contents will be deleted forever. This can't be undone.",
                    }),
              })),
              (ec[25] = eU),
              (ec[26] = e))
            : (e = ec[26]),
            (Y = e))
        } else if (eU) {
          let e
          if (1 === eL.length) {
            let e
            ;(ec[27] !== eM || ec[28] !== eO || ec[29] !== eL[0]
              ? ((e = eO
                  ? (0, a.jsx)(h.A, {
                      id: "libraryNext.restore.fileDescription.space",
                      defaultMessage: '"{name}" will be restored to your Space',
                      values: { name: eL[0].node.name || (0, E.Qs)(eL[0], eM) },
                    })
                  : (0, a.jsx)(h.A, {
                      id: "libraryNext.restore.fileDescription",
                      defaultMessage: '"{name}" will be restored to your Library',
                      values: { name: eL[0].node.name || (0, E.Qs)(eL[0], eM) },
                    })),
                (ec[27] = eM),
                (ec[28] = eO),
                (ec[29] = eL[0]),
                (ec[30] = e))
              : (e = ec[30]),
              (Y = e))
          } else {
            let e
            ;(ec[31] !== eO || ec[32] !== eL.length
              ? ((e = eO
                  ? (0, a.jsx)(h.A, {
                      id: "libraryNext.restore.filesDescription.space",
                      defaultMessage: "These {count} selected items will be restored to your Space",
                      values: { count: eL.length },
                    })
                  : (0, a.jsx)(h.A, {
                      id: "libraryNext.restore.filesDescription",
                      defaultMessage: "These {count} selected items will be restored to your Library",
                      values: { count: eL.length },
                    })),
                (ec[31] = eO),
                (ec[32] = eL.length),
                (ec[33] = e))
              : (e = ec[33]),
              (Y = e))
          }
          ;(ec[34] !== Y ? ((e = (0, a.jsx)("p", { children: Y })), (ec[34] = Y), (ec[35] = e)) : (e = ec[35]), (Y = e))
        } else if (eY) {
          let e
          ;(ec[36] !== eM || ec[37] !== eL[0] || ec[38] !== eL.length
            ? ((e = (0, a.jsx)("p", {
                children:
                  1 === eL.length
                    ? (0, a.jsx)(h.A, {
                        id: "libraryNext.delete.foreverFileDescription",
                        defaultMessage: '"{name}" will be deleted forever. This can\'t be undone.',
                        values: { name: eL[0].node.name || (0, E.Qs)(eL[0], eM) },
                      })
                    : (0, a.jsx)(h.A, {
                        id: "libraryNext.delete.foreverFilesDescription",
                        defaultMessage: "These {count} selected items will be deleted forever. This can't be undone.",
                        values: { count: eL.length },
                      }),
              })),
              (ec[36] = eM),
              (ec[37] = eL[0]),
              (ec[38] = eL.length),
              (ec[39] = e))
            : (e = ec[39]),
            (Y = e))
        } else if (e6) {
          let e
          ;(ec[40] !== eL[0].node.name
            ? ((e = (0, a.jsx)("p", {
                children: (0, a.jsx)(h.A, {
                  id: "libraryNext.delete.folderDescription",
                  defaultMessage: '"{name}" will be permanently deleted with all files and subfolders.',
                  values: { name: eL[0].node.name },
                }),
              })),
              (ec[40] = eL[0].node.name),
              (ec[41] = e))
            : (e = ec[41]),
            (Y = e))
        } else if (eT || eL.length > 1 || e7) {
          let e
          ;(ec[42] !== eq ? ((e = (0, a.jsx)(S, { selection: eq })), (ec[42] = eq), (ec[43] = e)) : (e = ec[43]),
            (Y = e))
        } else {
          let e
          ;(ec[44] !== eL[0].node.name
            ? ((e = (0, a.jsx)("p", {
                children: (0, a.jsx)(h.A, {
                  id: "libraryNext.delete.fileDescription",
                  defaultMessage:
                    '"<bold>{fileName}</bold>" will be moved to Trash and permanently deleted after 30 days.',
                  values: { fileName: eL[0].node.name, bold: Q },
                }),
              })),
              (ec[44] = eL[0].node.name),
              (ec[45] = e))
            : (e = ec[45]),
            (Y = e))
        }
      else Y = null
      if (e9) {
        let e
        ;(ec[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, { id: "libraryNext.delete.sitesTitle", defaultMessage: "Delete selected items?" })),
            (ec[46] = e))
          : (e = ec[46]),
          (z = e))
      } else if (eG) {
        let e
        ;(ec[47] !== eL.length || ec[48] !== ek.length
          ? ((e =
              0 === eL.length
                ? (0, a.jsx)(h.A, {
                    id: "libraryNext.delete.countedPagesTitle",
                    defaultMessage: "{count, plural, one {Delete # page?} other {Delete # pages?}}",
                    values: { count: ek.length },
                  })
                : (0, a.jsx)(h.A, {
                    id: "libraryNext.delete.selectedItemsTitle",
                    defaultMessage: "Delete selected items?",
                  })),
            (ec[47] = eL.length),
            (ec[48] = ek.length),
            (ec[49] = e))
          : (e = ec[49]),
          (z = e))
      } else if (eU) {
        let e
        ;(ec[50] !== eL.length
          ? ((e = (0, a.jsx)(h.A, {
              id: "libraryNext.restore.title",
              defaultMessage: "{count, plural, one {Restore item} other {Restore selected items}}",
              values: { count: eL.length },
            })),
            (ec[50] = eL.length),
            (ec[51] = e))
          : (e = ec[51]),
          (z = e))
      } else if (eY) {
        let e
        ;(ec[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, { id: "libraryNext.delete.foreverTitle", defaultMessage: "Delete forever" })),
            (ec[52] = e))
          : (e = ec[52]),
          (z = e))
      } else if (e7) {
        let e
        ;(ec[53] !== e8 || ec[54] !== eq.favorites
          ? ((e = e8
              ? (0, a.jsx)(h.A, {
                  id: "libraryNext.delete.mixedTitle",
                  defaultMessage: "Delete files and remove favorites?",
                })
              : (0, a.jsx)(h.A, {
                  id: "libraryNext.delete.favoritesTitle",
                  defaultMessage: "{count, plural, one {Remove # favorite?} other {Remove # favorites?}}",
                  values: { count: eq.favorites.length },
                })),
            (ec[53] = e8),
            (ec[54] = eq.favorites),
            (ec[55] = e))
          : (e = ec[55]),
          (z = e))
      } else if (e4) {
        let e
        ;(ec[56] !== eL.length
          ? ((e = (0, a.jsx)(h.A, {
              id: "libraryNext.delete.folderTitle",
              defaultMessage: "{count, plural, one {Delete folder} other {Delete selected items}}",
              values: { count: eL.length },
            })),
            (ec[56] = eL.length),
            (ec[57] = e))
          : (e = ec[57]),
          (z = e))
      } else if (eT) {
        let e
        ;(ec[58] !== eq.files.length
          ? ((e = (0, a.jsx)(h.A, {
              id: "libraryNext.delete.countedFilesTitle",
              defaultMessage: "{count, plural, one {Delete # file?} other {Delete # files?}}",
              values: { count: eq.files.length },
            })),
            (ec[58] = eq.files.length),
            (ec[59] = e))
          : (e = ec[59]),
          (z = e))
      } else {
        let e
        ;(ec[60] !== eL.length
          ? ((e = (0, a.jsx)(h.A, {
              id: "libraryNext.delete.filesTitle",
              defaultMessage: "{count, plural, one {Delete file?} other {Delete files?}}",
              values: { count: eL.length },
            })),
            (ec[60] = eL.length),
            (ec[61] = e))
          : (e = ec[61]),
          (z = e))
      }
      if (eU || eY) {
        let e
        ;(ec[62] !== ew
          ? ((e = (0, a.jsx)(h.A, {
              id: "libraryNext.trash.confirmAction",
              defaultMessage: "{action, select, restore {Restore} other {Delete forever}}",
              values: { action: ew },
            })),
            (ec[62] = ew),
            (ec[63] = e))
          : (e = ec[63]),
          (K = e))
      } else if (e7) {
        let e,
          t = e8 || e9
        ;(ec[64] !== t
          ? ((e = (0, a.jsx)(h.A, {
              id: "libraryNext.delete.confirmFavorites",
              defaultMessage: "{hasFiles, select, true {Delete and remove} other {Remove}}",
              values: { hasFiles: t },
            })),
            (ec[64] = t),
            (ec[65] = e))
          : (e = ec[65]),
          (K = e))
      } else if (!e9 || e8 || eG) {
        let e
        ;(ec[67] !== e6
          ? ((e = (0, a.jsx)(h.A, {
              id: "libraryNext.delete.confirmItems",
              defaultMessage: "{singleFolder, select, true {Delete folder} other {Delete}}",
              values: { singleFolder: e6 },
            })),
            (ec[67] = e6),
            (ec[68] = e))
          : (e = ec[68]),
          (K = e))
      } else {
        let e
        ;(ec[66] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, { id: "appgenSettings.deleteDialog.confirm", defaultMessage: "Permanently delete" })),
            (ec[66] = e))
          : (e = ec[66]),
          (K = e))
      }
      if (em.some($) && (eS !== eN.value.accountId || eR !== (eN.value.userId ?? null))) return null
      let te = e9 && !eQ,
        tt = ez || !eX
      ;(ec[69] === Symbol.for("react.memo_cache_sentinel")
        ? ((ee = { "aria-describedby": void 0 }), (ec[69] = ee))
        : (ee = ec[69]),
        ec[70] !== eD || ec[71] !== ez
          ? ((et = (e) => {
              e || ez || eD()
            }),
            (ec[70] = eD),
            (ec[71] = ez),
            (ec[72] = et))
          : (et = ec[72]),
        ec[73] !== ew ||
        ec[74] !== e2 ||
        ec[75] !== eg ||
        ec[76] !== eD ||
        ec[77] !== e5 ||
        ec[78] !== e4 ||
        ec[79] !== e8 ||
        ec[80] !== eG ||
        ec[81] !== e9 ||
        ec[82] !== eA ||
        ec[83] !== e3 ||
        ec[84] !== e_ ||
        ec[85] !== ej ||
        ec[86] !== ez ||
        ec[87] !== eY ||
        ec[88] !== eL ||
        ec[89] !== ek ||
        ec[90] !== eU ||
        ec[91] !== eN ||
        ec[92] !== eQ ||
        ec[93] !== ef
          ? ((el = (e) => {
              if ((e.preventDefault(), ez || e5 || (0 === e2.length && !eG))) return
              if ((eB(!0), eY && e8)) (0, O.g)(eN, e3)
              else if ("delete" === ew && e8) {
                let e = { artifactIds: e3.flatMap(H), directoryIds: e3.flatMap(q) }
                ;(0, N.yy)(eN, i.Lq, {
                  ...(JSON.stringify(e).length <= 2e3 ? e : {}),
                  itemCount: (0, s.PZ)(e3.length),
                  libraryOrigin: eA,
                })
              }
              let t = !eU && e8
              t && (0, D.L)(eN, e3, eg, "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE", eY, eA)
              let l = eU || eY ? [] : e2.filter((e) => (0, k.um)(eN, e)),
                a =
                  (eQ && 1 === e2.length && (e4 || e9)) ||
                  "delete" !== ew ||
                  (!e9 && !eG && l.length > 0 && l.length === e2.length),
                n = e9 ? (0, T.hI)(eN, eN.value.accountId, eN.value.userId ?? null) : void 0,
                r = Promise.all([
                  (0, k.bs)(
                    eN,
                    e2,
                    eU ? { type: "restore" } : { type: "delete", permanently: eY, viewMode: ef, signal: n?.signal },
                  ),
                  "delete" === ew && eG ? (0, w.Y)(eN, ek) : Promise.resolve({ completed: [], scheduled: [] }),
                ]).finally(() => n?.stop())
              ;(l.length > 0 && ej?.(l.map(B)),
                a && eD(),
                r.then((e) => {
                  let [l, n] = e
                  ;(e_?.([...l, ...n.completed]), n.scheduled.length > 0 && ej?.(n.scheduled))
                  let i = new Set(l),
                    s = (e) => {
                      let { node: t } = e
                      return !i.has(t.id)
                    }
                  if (t) {
                    let e = e3.filter(s),
                      t = "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_PARTIAL"
                    ;(0 === e.length
                      ? (t = "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_SUCCEEDED")
                      : e.length === e3.length && (t = "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_FAILED"),
                      (0, D.L)(eN, e3, eg, t, eY, eA))
                  }
                  if (!a) {
                    eB(!1)
                    let e = new Set([...n.completed, ...n.scheduled]),
                      t = ek.filter((t) => !e.has(t.page_id))
                    eF(t)
                    let l = eL.filter(s)
                    0 !== t.length || e2.some(s) || l.some(P.K$) ? eP(l) : eD()
                  }
                }))
            }),
            (ec[73] = ew),
            (ec[74] = e2),
            (ec[75] = eg),
            (ec[76] = eD),
            (ec[77] = e5),
            (ec[78] = e4),
            (ec[79] = e8),
            (ec[80] = eG),
            (ec[81] = e9),
            (ec[82] = eA),
            (ec[83] = e3),
            (ec[84] = e_),
            (ec[85] = ej),
            (ec[86] = ez),
            (ec[87] = eY),
            (ec[88] = eL),
            (ec[89] = ek),
            (ec[90] = eU),
            (ec[91] = eN),
            (ec[92] = eQ),
            (ec[93] = ef),
            (ec[94] = el))
          : (el = ec[94]))
      let tl = z
      if (
        (ec[95] !== Y || ec[96] !== te
          ? ((ea = te ? (0, a.jsx)("p", { className: "text-pretty", children: Y }) : Y),
            (ec[95] = Y),
            (ec[96] = te),
            (ec[97] = ea))
          : (ea = ec[97]),
        ec[98] !== tt || ec[99] !== eW || ec[100] !== eV || ec[101] !== eH || ec[102] !== te || ec[103] !== e$
          ? ((en = te
              ? (0, a.jsx)(v.OO, {
                  spacing: "large",
                  children: (0, a.jsxs)(v.RW, {
                    children: [
                      (0, a.jsx)("p", {
                        children: (0, a.jsx)(h.A, {
                          id: "libraryNext.delete.sitesConfirmationInstructionWithPhrase",
                          defaultMessage: "Type this phrase to confirm: <phrase></phrase>",
                          values: { phrase: () => (0, a.jsx)("code", { children: eW }) },
                        }),
                      }),
                      (0, a.jsx)(j.pd, {
                        variant: "code",
                        "aria-label": eV,
                        autoFocus: !0,
                        disabled: tt,
                        placeholder: eW,
                        spellCheck: !1,
                        type: "text",
                        value: eH,
                        onChange: (e) => e$(e.target.value),
                      }),
                    ],
                  }),
                })
              : null),
            (ec[98] = tt),
            (ec[99] = eW),
            (ec[100] = eV),
            (ec[101] = eH),
            (ec[102] = te),
            (ec[103] = e$),
            (ec[104] = en))
          : (en = ec[104]),
        ec[105] !== tt || ec[106] !== eH || ec[107] !== e$ || ec[108] !== eZ || ec[109] !== eJ)
      ) {
        let e
        ;(ec[111] !== tt || ec[112] !== eH || ec[113] !== e$ || ec[114] !== eJ
          ? ((e = (e, t) => {
              let { data: l, isPending: n, isFetching: i, isError: s, refetch: r } = e,
                { entry: d } = eJ[t]
              return (0, a.jsxs)(
                v.OO,
                {
                  children: [
                    null != l
                      ? (0, a.jsxs)(a.Fragment, {
                          children: [
                            (0, a.jsx)("p", { children: (0, a.jsx)(m.B, { siteSlug: l.slug }) }),
                            (0, a.jsx)(m.U, {
                              siteSlug: l.slug,
                              confirmationSlug: eH,
                              onChange: e$,
                              pending: tt || i,
                              autoFocus: 0 === t,
                            }),
                          ],
                        })
                      : null,
                    null == l && n
                      ? (0, a.jsx)(h.A, {
                          id: "libraryNext.delete.loadingSite",
                          defaultMessage: "Checking Site owner access\u2026",
                        })
                      : null,
                    s
                      ? (0, a.jsxs)(a.Fragment, {
                          children: [
                            (0, a.jsx)("p", {
                              children: (0, a.jsx)(h.A, {
                                id: "libraryNext.delete.siteUnavailable",
                                defaultMessage:
                                  "{name} could not be confirmed for deletion and will remain in your Space",
                                values: { name: d.node.name },
                              }),
                            }),
                            (0, a.jsx)(x.$, {
                              color: "secondary",
                              disabled: tt || i,
                              onClick: () => void r(),
                              children: (0, a.jsx)(h.A, {
                                id: "libraryNext.results.retry",
                                defaultMessage: "Try again",
                              }),
                            }),
                          ],
                        })
                      : null,
                  ],
                },
                d.node.id,
              )
            }),
            (ec[111] = tt),
            (ec[112] = eH),
            (ec[113] = e$),
            (ec[114] = eJ),
            (ec[115] = e))
          : (e = ec[115]),
          (ei = eZ.map(e)),
          (ec[105] = tt),
          (ec[106] = eH),
          (ec[107] = e$),
          (ec[108] = eZ),
          (ec[109] = eJ),
          (ec[110] = ei))
      } else ei = ec[110]
      ;(ec[116] !== e6
        ? ((es = e6
            ? (0, a.jsx)("p", {
                children: (0, a.jsx)(h.A, {
                  id: "libraryNext.delete.irreversible",
                  defaultMessage: "This can't be undone.",
                }),
              })
            : null),
          (ec[116] = e6),
          (ec[117] = es))
        : (es = ec[117]),
        ec[118] !== ea || ec[119] !== en || ec[120] !== ei || ec[121] !== es
          ? ((er = (0, a.jsxs)(a.Fragment, { children: [ea, en, ei, es] })),
            (ec[118] = ea),
            (ec[119] = en),
            (ec[120] = ei),
            (ec[121] = es),
            (ec[122] = er))
          : (er = ec[122]))
      let ta = e5 || (0 === e2.length && !eG)
      return (
        ec[123] !== eD ||
        ec[124] !== K ||
        ec[125] !== ez ||
        ec[126] !== eU ||
        ec[127] !== er ||
        ec[128] !== ta ||
        ec[129] !== z
          ? ((ed = (0, a.jsx)(Z, {
              title: tl,
              description: er,
              pending: ez,
              confirmDisabled: ta,
              restore: eU,
              confirmLabel: K,
              onClose: eD,
            })),
            (ec[123] = eD),
            (ec[124] = K),
            (ec[125] = ez),
            (ec[126] = eU),
            (ec[127] = er),
            (ec[128] = ta),
            (ec[129] = z),
            (ec[130] = ed))
          : (ed = ec[130]),
        ec[131] !== el || ec[132] !== ed
          ? ((eo = (0, a.jsx)(v.R4, { as: "form", onSubmit: el, children: ed })),
            (ec[131] = el),
            (ec[132] = ed),
            (ec[133] = eo))
          : (eo = ec[133]),
        ec[134] !== eC || ec[135] !== et || ec[136] !== eo
          ? ((eu = (0, a.jsx)(b.lG, {
              open: eC,
              showDialogClose: !1,
              contentProps: ee,
              onOpenChange: et,
              children: eo,
            })),
            (ec[134] = eC),
            (ec[135] = et),
            (ec[136] = eo),
            (ec[137] = eu))
          : (eu = ec[137]),
        eu
      )
    }
    function B(e) {
      let { node: t } = e
      return t.id
    }
    function q(e) {
      let { node: t } = e
      return "directory" === t.kind ? [t.id] : []
    }
    function H(e) {
      let { node: t } = e
      return "file" === t.kind && null != t.file_id ? [t.file_id] : []
    }
    function $(e) {
      let { node: t, space: l } = e
      return null != l || "page" === t.library_artifact_type
    }
    function Q(e) {
      return (0, a.jsx)("strong", { className: "font-medium", children: e })
    }
    function W(e) {
      return null != e.space
    }
    function V(e) {
      let { node: t, space: l } = e
      return null == l && "page" !== t.library_artifact_type
    }
    function X(e) {
      let { isPending: t, isFetching: l } = e
      return !t && !l
    }
    function J(e) {
      let t = (0, P.h5)(e)
      return null == t ? [] : [{ entry: e, projectId: t }]
    }
    function Z(e) {
      let t,
        l,
        i,
        s,
        r,
        d,
        o,
        u = (0, n.c)(20),
        { title: c, description: g, pending: f, confirmDisabled: p, restore: m, confirmLabel: y, onClose: _ } = e,
        j = void 0 !== p && p
      ;(u[0] !== c
        ? ((t = (0, a.jsx)(v.OO, { children: (0, a.jsx)(v.c7, { title: (0, a.jsx)(b.L3, { children: c }) }) })),
          (u[0] = c),
          (u[1] = t))
        : (t = u[1]),
        u[2] !== g ? ((l = (0, a.jsx)(v.OO, { children: g })), (u[2] = g), (u[3] = l)) : (l = u[3]),
        u[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(h.A, { id: "libraryNext.dialog.cancel", defaultMessage: "Cancel" })), (u[4] = i))
          : (i = u[4]),
        u[5] !== _ || u[6] !== f
          ? ((s = (0, a.jsx)(x.$, { color: "secondary", disabled: f, onClick: _, children: i })),
            (u[5] = _),
            (u[6] = f),
            (u[7] = s))
          : (s = u[7]))
      let A = m ? "primary" : "dangerSolid"
      return (
        u[8] !== j || u[9] !== y || u[10] !== f || u[11] !== A
          ? ((r = (0, a.jsx)(x.$, { type: "submit", color: A, loading: f, disabled: j, children: y })),
            (u[8] = j),
            (u[9] = y),
            (u[10] = f),
            (u[11] = A),
            (u[12] = r))
          : (r = u[12]),
        u[13] !== s || u[14] !== r
          ? ((d = (0, a.jsx)(v.OO, { children: (0, a.jsxs)(v.Es, { children: [s, r] }) })),
            (u[13] = s),
            (u[14] = r),
            (u[15] = d))
          : (d = u[15]),
        u[16] !== t || u[17] !== l || u[18] !== d
          ? ((o = (0, a.jsxs)(a.Fragment, { children: [t, l, d] })), (u[16] = t), (u[17] = l), (u[18] = d), (u[19] = o))
          : (o = u[19]),
        o
      )
    }
  },
  TVpO(e, t, l) {
    var a = l("zPtR"),
      n = l("dSuP"),
      i = l("T8X0"),
      s = l("yGJW"),
      r = l("vq5I")
    let d = "CHATGPT_FILE_LIBRARY_ORIGIN_RECENTLY_DELETED_SCREEN"
    l.d(
      t,
      {},
      {
        g: function (e, t) {
          ;(0, s.yy)(e, n.Lq, {
            artifactIds: t.map(({ node: e }) => e.id),
            directoryIds: [],
            itemCount: (0, a.PZ)(t.length),
            libraryOrigin: d,
          })
        },
        h: function (e, t, l, a) {
          ;(0, s.yy)(e, n.pG, {
            interactionType: l,
            sessionId: t,
            libraryVariant: "CHATGPT_FILE_LIBRARY_VARIANT_DEFAULT",
            productExperience: e.get(i.pc),
            libraryOrigin: d,
            operation: "CHATGPT_FILE_LIBRARY_OPERATION_PERMANENT_DELETE",
            scope: "CHATGPT_FILE_LIBRARY_SCOPE_ALL",
            error: (0, r.QJ)(a, "empty-trash"),
          })
        },
      },
    )
  },
  NYHa(e, t, l) {
    var a = l("Bl5Q"),
      n = l("SGsN"),
      i = l("svjy"),
      s = l("AJrU"),
      r = l("HXE4"),
      d = l("PcMx"),
      o = l("Btxs"),
      u = l("gTGF"),
      c = l("PVyj"),
      h = l("MaNR"),
      g = l("Wj4L"),
      f = l("Um9I"),
      p = l("Y8ST"),
      m = l("hlkZ"),
      y = l("CqWC")
    l.d(
      t,
      {},
      {
        Y: async function (e, t) {
          let l,
            { accountId: g, userId: x } = e.value,
            b = (0, m.hI)(e, g, x ?? null)
          if (0 === t.length) return (b.stop(), { completed: [], scheduled: [] })
          let v = (0, h.uX)(e, {
            documentType: t[0]?.document_type,
            pageTitle: t[0]?.title,
            multiple: t.length > 1 || t.some((e) => !0 === e.has_children),
          })
          b.signal.addEventListener("abort", v.close, { once: !0 })
          let _ = new Set(),
            j = new Set(),
            A = new Set(),
            I = new Map(),
            T = new Set(),
            w = !1,
            N = new Set(),
            M = { accountId: g, userId: x ?? null },
            C = t.map((e) => ({ id: e.page_id, committed: !1, pageIds: new Set([e.page_id]) }))
          e.set(c.aP, M, (e) => [...e, ...C])
          try {
            let l = await (0, a.Ay)(t, (t) => (0, y.AQ)(e, t.page_id, g, x ?? null, { parentMetadata: "required" }), {
              concurrency: 4,
            })
            b.signal.throwIfAborted()
            let n = l.flatMap((t) => (null != t && (0, p.un)(t) && "request_changes" !== e.get(f.jy, t) ? [t] : [])),
              i = new Map(
                n.map((t) => {
                  let l = t.parent
                  if (null == l || !("page_id" in l)) return [t.page_id, []]
                  let a = e.get(m.jU, t.page_id).ancestorPages
                  return [t.page_id, a.at(-1)?.page_id === l.page_id ? a.map(({ page_id: e }) => e) : [l.page_id]]
                }),
              )
            if ((n.sort((e, t) => (i.get(e.page_id)?.length ?? 0) - (i.get(t.page_id)?.length ?? 0)), n.length > 1)) {
              let t = await (0, r.$5)(
                e,
                "archive",
                n.map(({ page_id: e }) => ({ page_id: e })),
                b.signal,
              )
              if ((b.signal.throwIfAborted(), "accepted" === t)) {
                for (let { page_id: e } of n) _.add(e)
                return { completed: [], scheduled: [..._] }
              }
            }
            for (let t of n) {
              if ((b.signal.throwIfAborted(), N.has(t.page_id) || "request_changes" === e.get(f.jy, t))) continue
              let l = t
              if (i.get(t.page_id)?.some((e) => A.has(e))) {
                let a = e.get(c.aP, M).find((e) => A.has(e.id) && e.candidatePageIds?.has(t.page_id))
                if (a?.search == null || a.search.signal.aborted) {
                  T.add(t.page_id)
                  continue
                }
                let n = a.search,
                  i = AbortSignal.any([b.signal, n.signal]),
                  r = await (0, s.nQ)(n, (0, u.bp)(t.page_id, i))
                if ((b.signal.throwIfAborted(), !(0, u.H7)(e, M, n, t.page_id))) {
                  T.add(t.page_id)
                  continue
                }
                if ("archived" === r.status) {
                  ;((0, u.Aw)(e, M, t.page_id, r.error, i, () => (0, u.H7)(e, M, n, t.page_id)), N.add(t.page_id))
                  continue
                }
                if ("active" !== r.status || !(0, p.un)(r.page) || "request_changes" === e.get(f.jy, r.page)) {
                  T.add(t.page_id)
                  continue
                }
                l = r.page
              }
              if (i.get(t.page_id)?.some((e) => _.has(e) || j.has(e))) {
                T.add(t.page_id)
                continue
              }
              let a = await e.get(o.z).mutateAsync({ kind: "page", id: l.page_id, pageTitle: l.title })
              b.signal.throwIfAborted()
              let n = a?.outcome
              if (("scheduled" === n && _.add(t.page_id), "archived" === n || "completed" === n)) {
                if ((N.add(t.page_id), "completed" === n)) {
                  A.add(t.page_id)
                  let l = e.get(c.aP, M).find((e) => e.id === t.page_id && e.committed)?.search
                  null == l || I.has(l) || I.set(l, (0, s.Fr)(l))
                } else j.add(t.page_id)
                w = w || ("completed" === n && !0 === t.has_children)
              }
            }
          } catch (e) {
            e instanceof d.F && (l = e)
          } finally {
            for (let e of I.values()) e()
            if (
              (e.set(c.aP, M, (e) => e.filter((e) => !C.includes(e))),
              !b.signal.aborted && N.size + _.size + T.size < t.length)
            ) {
              let t = e.get(i.g)
              e.get(n.Id).danger(
                l?.formatMessage(t) ??
                  t.formatMessage({
                    id: "space.library.deletePagesFailed",
                    defaultMessage: "Some pages could not be deleted. Check Trash before trying again",
                    description:
                      "Bulk Page deletion failed or permission changed; the person must check Trash because a Page tree may have been partially deleted",
                  }),
                { errorAnalytics: { toastId: "space.library.deletePagesFailed" } },
              )
            }
            ;(b.signal.aborted || N.size !== t.length
              ? !b.signal.aborted && _.size > 0
                ? v.scheduled()
                : v.close()
              : v.complete(t.length > 1 || w),
              b.signal.removeEventListener("abort", v.close),
              b.stop())
          }
          return { completed: [...N], scheduled: [..._] }
        },
        downloadLibraryPages: async function (e, t) {
          let { accountId: a, userId: n } = e.value,
            i = (0, m.hI)(e, a, n ?? null),
            s = []
          try {
            let { downloadPageMarkdown: a } = await l.e(623056).then(() => l("cEol"))
            for (let l of t) {
              if (i.signal.aborted) break
              "page" === (0, g.th)(l) && (await a(e, l.page_id, l.title)) && s.push(l.page_id)
            }
          } finally {
            i.stop()
          }
          return s
        },
      },
    )
  },
  XIq5(e, t, l) {
    let a = (0, l("xvF4").a)({
      name: "circle-exclamationmark-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.8 10.375c0 0.45-0.3625 0.8125-0.8125 0.8125-0.45 0-0.8125-0.3625-0.8125-0.8125 0-0.45 0.3625-0.825 0.8125-0.825 0.45 0 0.8125 0.375 0.8125 0.825z" fill="currentColor"/> <path d="M13.475 8c0-3.025-2.45-5.475-5.475-5.475-3.025 0-5.475 2.45-5.475 5.475 0 3.025 2.45 5.475 5.475 5.475 3.025 0 5.475-2.45 5.475-5.475zM14.525 8c0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525 3.6 0 6.525 2.925 6.525 6.525z" fill="currentColor"/> <path d="M7.4625 8v-2.825c0-0.3 0.2375-0.525 0.525-0.525 0.2875 0 0.525 0.225 0.525 0.525v2.825c0 0.2875-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525z" fill="currentColor"/>',
      ],
    })
    l.d(t, {}, { s: a })
  },
}
//# sourceMappingURL=112727.8fa1d8bf87.js.map
