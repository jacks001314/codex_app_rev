export const __rspack_esm_ids = [775570]
export const __webpack_modules__ = {
  J0q6(e, t, i) {
    var a = i("aVTP"),
      o = i("gEwc"),
      r = i("OWqD"),
      n = i("JV89")
    let l = (0, r.l)().use(o.A).freeze()
    i.d(
      t,
      {},
      {
        $0: function (e) {
          return e.replace(/\.md$/i, "")
        },
        EU: function (e) {
          let t,
            i = l.parse(e)
          return (
            (0, n.YR)(i, "heading", (e) => {
              if (e.depth > 3) return
              let i = (0, a.d)(e).trim()
              if ("" !== i) return ((t = i), !1)
            }),
            t
          )
        },
      },
    )
  },
  uesy(e, t, i) {
    i.a(e, async function (e, a) {
      try {
        var o = i("alUj"),
          r = i("niyd"),
          n = i("mBJV"),
          l = i("JyQW"),
          s = i("J0q6"),
          c = i("on57"),
          d = i("fo2r"),
          u = i("AApV"),
          g = i("VsZQ"),
          f = i("Uokk"),
          m = i("E8Sp"),
          y = i("Nwab"),
          p = i("SPnB"),
          h = i("Vc45"),
          v = i("FXCS"),
          b = i("YDoP"),
          x = i("ygO2"),
          w = i("RNul"),
          j = i("SGsN"),
          I = i("bWX0"),
          k = i("heYt"),
          _ = i("sJSS"),
          C = i("yGJW"),
          M = i("WFY2"),
          A = i("NSb9"),
          E = i("Cbi4"),
          S = i("JIxO"),
          N = i("uNsz"),
          R = i("zkSD"),
          T = i("cGrE"),
          P = i("w63X"),
          D = i("QoH2"),
          F = i("jJ9V"),
          z = i("Re6j"),
          L = i("J0RG"),
          O = i("bzS3"),
          B = i("ycWl"),
          V = i("ijGy"),
          G = i("CpM9"),
          q = e([z])
        function H(e) {
          let { renderComposer: t } = e
          return null == t ? null : (0, o.jsx)(B.gM, { children: t })
        }
        function U(e) {
          let t = (0, r.c)(2),
            { failure: i } = e
          switch (i) {
            case "size": {
              let e
              return (
                t[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, o.jsx)(f.A, {
                      id: "libraryNext.note.save.size",
                      defaultMessage: "This note is too large. Shorten it and retry",
                    })),
                    (t[0] = e))
                  : (e = t[0]),
                e
              )
            }
            case "save": {
              let e
              return (
                t[1] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, o.jsx)(f.A, {
                      id: "libraryNext.note.save.failed",
                      defaultMessage: "Your edits haven\u2019t been saved. Try again",
                    })),
                    (t[1] = e))
                  : (e = t[1]),
                e
              )
            }
          }
        }
        ;((z = (q.then ? (await q)() : q)[0]),
          i.d(
            t,
            {},
            {
              I: function (e) {
                let t,
                  i,
                  a,
                  q,
                  K,
                  $,
                  Y,
                  W,
                  J,
                  Q,
                  Z,
                  X,
                  ee,
                  et,
                  ei,
                  ea,
                  eo,
                  er,
                  en,
                  el,
                  es = (0, r.c)(125),
                  {
                    accountId: ec,
                    userId: ed,
                    editorKey: eu,
                    request: eg,
                    session: ef,
                    reloadStatus: em,
                    onReload: ey,
                    onClose: ep,
                    isCurrent: eh,
                    showComposer: ev,
                    tabId: eb,
                  } = e,
                  ex = void 0 === ev || ev,
                  ew = (0, d.gh)(b.sC),
                  ej = (0, g.A)(),
                  eI = (0, d.Ul)(ef.state$),
                  ek = (0, d.Ul)(b._$),
                  e_ = (0, d.Ul)(k.Ym)
                es[0] !== eI ? ((t = (0, V.KM)(eI)), (es[0] = eI), (es[1] = t)) : (t = es[1])
                let eC = t,
                  eM = null != em
                es[2] !== eI.fileName ? ((i = (0, s.$0)(eI.fileName)), (es[2] = eI.fileName), (es[3] = i)) : (i = es[3])
                let eA = i,
                  eE = (0, u.useRef)(!1),
                  [eS, eN] = (0, u.useState)(!1)
                es[4] !== ep || es[5] !== eg.analyticsContext || es[6] !== ew || es[7] !== ef
                  ? ((a = async () => {
                      if ("storage" === ew.get(ef.state$).failure) return void ep()
                      let e = await ef.flush()
                      ;(e || "storage" === ew.get(ef.state$).failure) &&
                        (e &&
                          null == ew.get(ef.state$).file &&
                          (0, T.r7)(ew, eg.analyticsContext, {
                            action: "CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_CANCELED",
                            step: "CHATGPT_FILE_LIBRARY_NOTE_EDITOR_STEP_EDITOR",
                          }),
                        ep())
                    }),
                    (es[4] = ep),
                    (es[5] = eg.analyticsContext),
                    (es[6] = ew),
                    (es[7] = ef),
                    (es[8] = a))
                  : (a = es[8])
                let eR = a
                es[9] !== ec ||
                es[10] !== ej ||
                es[11] !== eh ||
                es[12] !== eg ||
                es[13] !== ew ||
                es[14] !== ef ||
                es[15] !== ed
                  ? ((q = () => {
                      if (eE.current) return
                      if (!navigator.onLine)
                        return void ew
                          .get(j.Id)
                          .warning(
                            ej.formatMessage({
                              id: "libraryNext.note.share.offline",
                              defaultMessage: "You\u2019re offline. Connect to the internet to share this note",
                            }),
                          )
                      ;((eE.current = !0), eN(!0))
                      let e = ew.get(m.gM),
                        t = ew.get(D.Hb)
                      ;(null == eg.entry && ew.set(D.vL, { accountId: ec, userId: ed }, eg),
                        ef
                          .ensureFile()
                          .then((i) => {
                            if (
                              ew.get(m.gM) === e &&
                              (null != eh ? eh() : ew.get(D.Hb) === t) &&
                              ew.get(p.chatGptAuthenticatedAccountId$) === ec &&
                              (null == ed || ew.get(p.chatGptAuthenticatedUserId$) === ed)
                            )
                              return null == i
                                ? void ew
                                    .get(j.Id)
                                    .warning(
                                      ej.formatMessage({
                                        id: "libraryNext.note.share.saveFailed",
                                        defaultMessage: "Couldn\u2019t save this note for sharing. Try again",
                                      }),
                                    )
                                : (0, R.jj)(ew, { accountId: ec, entry: { node: i } })
                          })
                          .finally(() => {
                            ;((eE.current = !1), eN(!1))
                          }))
                    }),
                    (es[9] = ec),
                    (es[10] = ej),
                    (es[11] = eh),
                    (es[12] = eg),
                    (es[13] = ew),
                    (es[14] = ef),
                    (es[15] = ed),
                    (es[16] = q))
                  : (q = es[16])
                let eT = q,
                  eP = eI.file
                es[17] !== eP
                  ? ((K = null == eP ? void 0 : (0, O.P)(eP)),
                    ($ = null == K ? void 0 : (0, h.xd)(K)),
                    (es[17] = eP),
                    (es[18] = K),
                    (es[19] = $))
                  : ((K = es[18]), ($ = es[19]))
                let eD = $
                es[20] !== eP || es[21] !== ej || es[22] !== eg.analyticsContext || es[23] !== ew
                  ? ((Y = async (e) => {
                      try {
                        ;(await (0, L.cw)(e),
                          null != eP &&
                            (0, T.Yg)(ew, [eP.id], "CHATGPT_FILE_LIBRARY_ORIGIN_FILE_PREVIEW", eg.analyticsContext))
                      } catch (e) {
                        ;(M.v.warning("Failed to download Library note", { safe: {}, sensitive: { error: e } }),
                          ew
                            .get(j.Id)
                            .danger(
                              ej.formatMessage({
                                id: "libraryFilePreview.downloadError",
                                defaultMessage: "Unable to download file",
                              }),
                              { errorAnalytics: { toastId: "libraryFilePreview.downloadError" } },
                            ))
                      }
                    }),
                    (es[20] = eP),
                    (es[21] = ej),
                    (es[22] = eg.analyticsContext),
                    (es[23] = ew),
                    (es[24] = Y))
                  : (Y = es[24])
                let eF = Y
                es[25] !== eF || es[26] !== ew || es[27] !== ef
                  ? ((W = async () => {
                      if (!(await ef.flush())) return
                      let e = ew.get(ef.state$).file
                      null != e &&
                        (await eF({
                          file_id: e.file_id ?? e.id,
                          file_name: e.name,
                          gizmo_id: e.gizmo_id,
                          mime_type: e.mime_type,
                        }))
                    }),
                    (es[25] = eF),
                    (es[26] = ew),
                    (es[27] = ef),
                    (es[28] = W))
                  : (W = es[28])
                let ez = W
                es[29] !== eR ||
                es[30] !== eC ||
                es[31] !== eP ||
                es[32] !== ek ||
                es[33] !== ep ||
                es[34] !== eM ||
                es[35] !== eg.analyticsContext ||
                es[36] !== eg.entry ||
                es[37] !== eg.knownParentDirectories ||
                es[38] !== ew ||
                es[39] !== ef ||
                es[40] !== eI.saving
                  ? ((J = (e) =>
                      null == eP
                        ? null
                        : (0, o.jsx)(P.k, {
                            enableDelete: !0,
                            analyticsContext: eg.analyticsContext,
                            entry: { ...eg.entry, node: eP },
                            footer: e,
                            knownParentDirectories: null == eg.entry ? void 0 : eg.knownParentDirectories,
                            navigationDisabled: eC || eI.saving || eM,
                            onDeleted: ep,
                            onOpenLibrary: () => void eR(),
                            versionHistoryAction:
                              null != ek
                                ? (0, o.jsx)(v.LibraryFilePreviewVersionHistory, {
                                    file: ek.file,
                                    disabled: eM || ek.isRestoring,
                                    onSelect: () => {
                                      ef.flush().then((e) => {
                                        e && ew.get(b._$)?.open()
                                      })
                                    },
                                  })
                                : null,
                          })),
                    (es[29] = eR),
                    (es[30] = eC),
                    (es[31] = eP),
                    (es[32] = ek),
                    (es[33] = ep),
                    (es[34] = eM),
                    (es[35] = eg.analyticsContext),
                    (es[36] = eg.entry),
                    (es[37] = eg.knownParentDirectories),
                    (es[38] = ew),
                    (es[39] = ef),
                    (es[40] = eI.saving),
                    (es[41] = J))
                  : (J = es[41])
                let eL = J
                es[42] !== ek ? ((Q = ek ?? {}), (es[42] = ek), (es[43] = Q)) : (Q = es[43])
                let { isOpen: eO, isRestoring: eB, selectedVersion: eV } = Q,
                  eG = eO ? eV : void 0
                es[44] !== eP || es[45] !== eG
                  ? ((Z =
                      null == eP
                        ? null
                        : (function (e, t) {
                            function i(i) {
                              return t?.[i] ?? e[i]
                            }
                            return {
                              id: e.id,
                              file_id: i("file_id") ?? e.id,
                              file_name: t?.file_name ?? e.name,
                              library_artifact_type: i("library_artifact_type"),
                              origination_thread_id: i("origination_thread_id"),
                              origination_message_id: i("origination_message_id"),
                              file_size_bytes: i("file_size_bytes"),
                              gizmo_id: i("gizmo_id"),
                              library_file_category: i("library_file_category") ?? "text",
                              mime_type: i("mime_type"),
                            }
                          })(eP, eG)),
                    (es[44] = eP),
                    (es[45] = eG),
                    (es[46] = Z))
                  : (Z = es[46])
                let eq = Z,
                  eH = eO || eB || eM
                es[47] !== eP || es[48] !== eM || es[49] !== e_
                  ? ((X = !eM && e_ && (null == eP || (0, N.yU)({ node: eP }))),
                    (es[47] = eP),
                    (es[48] = eM),
                    (es[49] = e_),
                    (es[50] = X))
                  : (X = es[50])
                let eU = X
                es[51] !== ef || es[52] !== eI.failure
                  ? ((ee =
                      null != eI.failure && "storage" !== eI.failure
                        ? (0, o.jsxs)("div", {
                            role: "alert",
                            className:
                              "mx-auto flex w-[min(48rem,calc(100vw-2rem))] max-w-full flex-col gap-2 px-toolbar pt-8 text-danger",
                            children: [
                              (0, o.jsx)(U, { failure: eI.failure }),
                              (0, o.jsx)(x.$, {
                                color: "ghost",
                                onClick: () => void ef.flush(),
                                children: (0, o.jsx)(f.A, {
                                  id: "libraryNext.note.save.retry",
                                  defaultMessage: "Retry",
                                }),
                              }),
                            ],
                          })
                        : null),
                    (es[51] = ef),
                    (es[52] = eI.failure),
                    (es[53] = ee))
                  : (ee = es[53])
                let eK = ee
                es[54] !== ec ||
                es[55] !== eC ||
                es[56] !== eu ||
                es[57] !== eP ||
                es[58] !== eO ||
                es[59] !== ep ||
                es[60] !== eq ||
                es[61] !== eM ||
                es[62] !== eg ||
                es[63] !== ew ||
                es[64] !== ef ||
                es[65] !== ex ||
                es[66] !== eI.failure ||
                es[67] !== eI.saving ||
                es[68] !== ed
                  ? ((et =
                      !ex || eO || eM
                        ? null
                        : (0, o.jsx)(
                            z.L,
                            {
                              disableAutoFocus: null == eg.entry,
                              draftId: eu,
                              file: eq,
                              imageSrc: null,
                              submitDisabled: null == eP || eC || eI.saving || null != eI.failure,
                              onUserInput: () => {
                                let e = ew.get(ef.state$)
                                null != e.file ||
                                  e.saving ||
                                  null != e.failure ||
                                  (null == eg.entry && ew.set(D.vL, { accountId: ec, userId: ed }, eg), ef.ensureFile())
                              },
                              onClose: ep,
                              renderSurface: H,
                            },
                            eu,
                          )),
                    (es[54] = ec),
                    (es[55] = eC),
                    (es[56] = eu),
                    (es[57] = eP),
                    (es[58] = eO),
                    (es[59] = ep),
                    (es[60] = eq),
                    (es[61] = eM),
                    (es[62] = eg),
                    (es[63] = ew),
                    (es[64] = ef),
                    (es[65] = ex),
                    (es[66] = eI.failure),
                    (es[67] = eI.saving),
                    (es[68] = ed),
                    (es[69] = et))
                  : (et = es[69])
                let e$ = et,
                  eY = eI.content,
                  eW = !eH,
                  eJ = eP?.id
                return (
                  es[70] !== ej
                    ? ((ei = ej.formatMessage({
                        id: "libraryNext.note.editor.placeholder",
                        defaultMessage: "Write or type '/' for commands\u2026",
                      })),
                      (es[70] = ej),
                      (es[71] = ei))
                    : (ei = es[71]),
                  es[72] !== ec || es[73] !== eg || es[74] !== ew || es[75] !== ef || es[76] !== ed
                    ? ((ea = (e) => {
                        ;(null == eg.entry && ew.set(D.vL, { accountId: ec, userId: ed }, eg), ef.edit(e))
                      }),
                      (es[72] = ec),
                      (es[73] = eg),
                      (es[74] = ew),
                      (es[75] = ef),
                      (es[76] = ed),
                      (es[77] = ea))
                    : (ea = es[77]),
                  es[78] !== ew || es[79] !== ef
                    ? ((eo = () => {
                        "storage" !== ew.get(ef.state$).failure && ef.flush()
                      }),
                      (es[78] = ew),
                      (es[79] = ef),
                      (es[80] = eo))
                    : (eo = es[80]),
                  es[81] !== eP || es[82] !== ew
                    ? ((er = () => {
                        null != eP && (0, C.yy)(ew, n.ymE, { libraryFileId: eP.id, variant: "standard" })
                      }),
                      (es[81] = eP),
                      (es[82] = ew),
                      (es[83] = er))
                    : (er = es[83]),
                  es[84] !== eD ||
                  es[85] !== ec ||
                  es[86] !== e$ ||
                  es[87] !== eU ||
                  es[88] !== eR ||
                  es[89] !== eC ||
                  es[90] !== ez ||
                  es[91] !== eH ||
                  es[92] !== eP ||
                  es[93] !== K ||
                  es[94] !== ek ||
                  es[95] !== eB ||
                  es[96] !== eK ||
                  es[97] !== ey ||
                  es[98] !== eG ||
                  es[99] !== eM ||
                  es[100] !== em ||
                  es[101] !== eL ||
                  es[102] !== eg.entry ||
                  es[103] !== eT ||
                  es[104] !== eS ||
                  es[105] !== eI.content ||
                  es[106] !== eI.failure ||
                  es[107] !== eI.fileName ||
                  es[108] !== eI.saving ||
                  es[109] !== eb ||
                  es[110] !== eA ||
                  es[111] !== ed
                    ? ((en = (e) =>
                        (0, o.jsx)(G.X, {
                          autoFocus: null == eg.entry,
                          context: e,
                          isEditable: !eH,
                          renderViewerMenu: eL,
                          renderFrame: (e) => {
                            let { actions: t, children: i, leadingContent: a } = e
                            return (0, o.jsx)(B.gK, {
                              assetName: null,
                              contentOwnsHeader: !0,
                              bottomContent: e$,
                              onClose: () => {
                                eR()
                              },
                              children: (0, o.jsx)(F.c, {
                                accountId: ec,
                                accessoryOwnerId: eD,
                                actions: a,
                                contentFade: !0,
                                placement: (0, y.f)("text-document"),
                                historyControlGroup: t,
                                primaryAction:
                                  !eH &&
                                  null != eP &&
                                  "writing_block" !== eP.library_artifact_type &&
                                  (0, I.e$)(eP.name)
                                    ? (0, o.jsx)(
                                        _.C,
                                        {
                                          filename: eI.fileName,
                                          disabled: eC || eI.saving || null != eI.failure,
                                          libraryFileId: (0, N.YT)({ node: eP }),
                                          versionNumber: eP.current_version_number ?? void 0,
                                          fileId: eP.file_id ?? void 0,
                                          markdown: () => eI.content,
                                        },
                                        eP.id,
                                      )
                                    : null,
                                downloadDisabled: eM || !0 === eB,
                                onClose: () => void eR(),
                                tabId: eb,
                                onDownload:
                                  null != eg.entry && null != eP
                                    ? () => {
                                        ez()
                                      }
                                    : void 0,
                                onShare: eU ? eT : void 0,
                                shareDisabled: eS || !0 === eB,
                                status:
                                  eI.saving && null == eI.failure
                                    ? (0, o.jsx)(l.m, {
                                        content: (0, o.jsx)(f.A, {
                                          id: "libraryNext.note.save.pending",
                                          defaultMessage: "Saving\u2026",
                                        }),
                                        children: (0, o.jsxs)("span", {
                                          role: "status",
                                          className: "inline-flex shrink-0 text-tertiary select-none",
                                          children: [
                                            (0, o.jsx)(w.y, { as: "span", size: 12 }),
                                            (0, o.jsx)("span", {
                                              className: "sr-only",
                                              children: (0, o.jsx)(f.A, {
                                                id: "libraryNext.note.save.pending",
                                                defaultMessage: "Saving\u2026",
                                              }),
                                            }),
                                          ],
                                        }),
                                      })
                                    : null,
                                title: eA,
                                versionHistoryEnabled: null != ek,
                                filePreviewKind: "text-document",
                                fileInfoSource: K,
                                userId: ed,
                                versionHistory: ek ?? void 0,
                                children:
                                  null != eG
                                    ? (0, o.jsx)("div", {
                                        className: "relative h-full min-h-0 overflow-hidden bg-surface",
                                        children: (0, o.jsx)("div", {
                                          className: "h-full overflow-y-auto pt-24",
                                          children: (0, o.jsx)(
                                            E.J,
                                            {
                                              serverConversationId:
                                                eG.origination_thread_id ?? eP?.origination_thread_id,
                                              version: eG,
                                            },
                                            eG.file_id,
                                          ),
                                        }),
                                      })
                                    : (0, o.jsx)("div", {
                                        className: "relative isolate flex h-full min-h-0 flex-col",
                                        "data-writing-block-table-controls-container": !0,
                                        children: (0, o.jsx)(S.$f, {
                                          className: (0, c.A)(
                                            "flex h-full min-h-0 flex-1 flex-col overflow-y-auto [--wb-editor-page-max-width:min(48rem,calc(100vw-2rem))] [--wb-editor-page-inline-inset:var(--padding-toolbar)] [--wb-editor-page-bottom-inset:calc(var(--spacing)*8)]",
                                            null != eI.failure && "[--wb-editor-page-top-inset:0px]",
                                          ),
                                          children: (0, o.jsxs)("div", {
                                            className: "flex grow flex-col",
                                            children: [
                                              "pending" === em
                                                ? (0, o.jsx)("div", {
                                                    role: "status",
                                                    className:
                                                      "mx-auto w-[min(48rem,calc(100vw-2rem))] max-w-full px-toolbar pt-8",
                                                    children: (0, o.jsx)(f.A, {
                                                      id: "libraryNext.note.restore.loading",
                                                      defaultMessage: "Loading restored version\u2026",
                                                    }),
                                                  })
                                                : null,
                                              "failed" === em
                                                ? (0, o.jsxs)("div", {
                                                    role: "alert",
                                                    className:
                                                      "mx-auto flex w-[min(48rem,calc(100vw-2rem))] max-w-full flex-col gap-2 px-toolbar pt-8 text-danger",
                                                    children: [
                                                      (0, o.jsx)(f.A, {
                                                        id: "libraryNext.note.restore.loadFailed",
                                                        defaultMessage:
                                                          "This version was restored, but couldn\u2019t be loaded. Retry before editing",
                                                      }),
                                                      (0, o.jsx)(x.$, {
                                                        color: "ghost",
                                                        onClick: ey,
                                                        children: (0, o.jsx)(f.A, {
                                                          id: "libraryNext.note.restore.retry",
                                                          defaultMessage: "Retry",
                                                        }),
                                                      }),
                                                    ],
                                                  })
                                                : null,
                                              eK,
                                              eM ? null : i,
                                            ],
                                          }),
                                        }),
                                      }),
                              }),
                            })
                          },
                        })),
                      (es[84] = eD),
                      (es[85] = ec),
                      (es[86] = e$),
                      (es[87] = eU),
                      (es[88] = eR),
                      (es[89] = eC),
                      (es[90] = ez),
                      (es[91] = eH),
                      (es[92] = eP),
                      (es[93] = K),
                      (es[94] = ek),
                      (es[95] = eB),
                      (es[96] = eK),
                      (es[97] = ey),
                      (es[98] = eG),
                      (es[99] = eM),
                      (es[100] = em),
                      (es[101] = eL),
                      (es[102] = eg.entry),
                      (es[103] = eT),
                      (es[104] = eS),
                      (es[105] = eI.content),
                      (es[106] = eI.failure),
                      (es[107] = eI.fileName),
                      (es[108] = eI.saving),
                      (es[109] = eb),
                      (es[110] = eA),
                      (es[111] = ed),
                      (es[112] = en))
                    : (en = es[112]),
                  es[113] !== eu ||
                  es[114] !== eM ||
                  es[115] !== eI.content ||
                  es[116] !== eW ||
                  es[117] !== eJ ||
                  es[118] !== ei ||
                  es[119] !== ea ||
                  es[120] !== eo ||
                  es[121] !== er ||
                  es[122] !== en ||
                  es[123] !== eA
                    ? ((el = (0, o.jsx)(A.i, {
                        content: eY,
                        copyInteractionDisabled: eM,
                        editorKey: eu,
                        emailMetadata: void 0,
                        isEditable: eW,
                        libraryFileId: eJ,
                        title: eA,
                        variant: void 0,
                        testId: "library-note-editor",
                        placeholder: ei,
                        onContentChange: ea,
                        onBlur: eo,
                        onCopy: er,
                        render: en,
                      })),
                      (es[113] = eu),
                      (es[114] = eM),
                      (es[115] = eI.content),
                      (es[116] = eW),
                      (es[117] = eJ),
                      (es[118] = ei),
                      (es[119] = ea),
                      (es[120] = eo),
                      (es[121] = er),
                      (es[122] = en),
                      (es[123] = eA),
                      (es[124] = el))
                    : (el = es[124]),
                  el
                )
              },
            },
          ),
          a())
      } catch (e) {
        a(e)
      }
    })
  },
  DWJ8(e, t, i) {
    i.a(e, async function (e, a) {
      try {
        var o = i("alUj"),
          r = i("niyd"),
          n = i("J0q6"),
          l = i("fo2r"),
          s = i("AApV"),
          c = i("Uokk"),
          d = i("E8Sp"),
          u = i("Nwab"),
          g = i("Vc45"),
          f = i("zq1C"),
          m = i("YDoP"),
          y = i("ygO2"),
          p = i("heYt"),
          h = i("OWtl"),
          v = i("tSEg"),
          b = i("V3rO"),
          x = i("uNsz"),
          w = i("zkSD"),
          j = i("cGrE"),
          I = i("TCFx"),
          k = i("w63X"),
          _ = i("QMnG"),
          C = i("jJ9V"),
          M = i("bzS3"),
          A = i("avsj"),
          E = i("ycWl"),
          S = i("uesy"),
          N = i("ijGy"),
          R = e([S])
        function T(e) {
          let t,
            i = (0, r.c)(16),
            { accountId: a, userId: n, request: l, onClose: s, isCurrent: c, showComposer: d, tabId: u } = e,
            g = void 0 === d || d
          if (null == l.entry) {
            let e
            return (
              i[0] !== a || i[1] !== c || i[2] !== s || i[3] !== l || i[4] !== g || i[5] !== u || i[6] !== n
                ? ((e = (0, o.jsx)(D, {
                    accountId: a,
                    userId: n,
                    request: l,
                    initial: null,
                    onClose: s,
                    isCurrent: c,
                    showComposer: g,
                    tabId: u,
                  })),
                  (i[0] = a),
                  (i[1] = c),
                  (i[2] = s),
                  (i[3] = l),
                  (i[4] = g),
                  (i[5] = u),
                  (i[6] = n),
                  (i[7] = e))
                : (e = i[7]),
              e
            )
          }
          return (
            i[8] !== a || i[9] !== c || i[10] !== s || i[11] !== l || i[12] !== g || i[13] !== u || i[14] !== n
              ? ((t = (0, o.jsx)(P, {
                  accountId: a,
                  userId: n,
                  request: l,
                  onClose: s,
                  isCurrent: c,
                  showComposer: g,
                  tabId: u,
                })),
                (i[8] = a),
                (i[9] = c),
                (i[10] = s),
                (i[11] = l),
                (i[12] = g),
                (i[13] = u),
                (i[14] = n),
                (i[15] = t))
              : (t = i[15]),
            t
          )
        }
        function P(e) {
          let t,
            i,
            a,
            s,
            d,
            f,
            m = (0, r.c)(38),
            { accountId: v, userId: b, request: j, onClose: I, isCurrent: S, showComposer: R, tabId: T } = e,
            P = void 0 === R || R,
            F = (0, l.gh)(h.u),
            z = j.entry.node,
            L = (0, M.P)(z)
          m[0] !== z.name ? ((t = (0, n.$0)(z.name)), (m[0] = z.name), (m[1] = t)) : (t = m[1])
          let O = t,
            B = (0, l.Ul)(p.Ym)
          m[2] !== v || m[3] !== z.id || m[4] !== b
            ? ((i = { id: z.id, accountId: v, userId: b }), (m[2] = v), (m[3] = z.id), (m[4] = b), (m[5] = i))
            : (i = m[5])
          let { data: V, isError: G, isFetchedAfterMount: q, refetch: H } = (0, l._U)(N.tt, i)
          if (null == V || !q) {
            let e,
              t,
              i,
              a,
              r = (0, g.xd)(L)
            return (
              m[6] !== I || m[7] !== j.analyticsContext || m[8] !== j.entry || m[9] !== j.knownParentDirectories
                ? ((e = (0, o.jsx)(k.k, {
                    analyticsContext: j.analyticsContext,
                    entry: j.entry,
                    knownParentDirectories: j.knownParentDirectories,
                    onOpenLibrary: I,
                  })),
                  (m[6] = I),
                  (m[7] = j.analyticsContext),
                  (m[8] = j.entry),
                  (m[9] = j.knownParentDirectories),
                  (m[10] = e))
                : (e = m[10]),
              m[11] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, u.f)("text-document")), (m[11] = t))
                : (t = m[11]),
              m[12] !== v || m[13] !== j.entry || m[14] !== F || m[15] !== B
                ? ((i =
                    B && (0, x.yU)(j.entry)
                      ? () => {
                          ;(0, w.jj)(F, { accountId: v, entry: j.entry })
                        }
                      : void 0),
                  (m[12] = v),
                  (m[13] = j.entry),
                  (m[14] = F),
                  (m[15] = B),
                  (m[16] = i))
                : (i = m[16]),
              m[17] !== z.name || m[18] !== G || m[19] !== H
                ? ((a = G
                    ? (0, o.jsx)("div", {
                        className: "flex h-full items-center justify-center",
                        children: (0, o.jsx)(y.$, {
                          onClick: () => {
                            H()
                          },
                          children: (0, o.jsx)(c.A, {
                            id: "libraryNext.note.load.retry",
                            defaultMessage: "Retry loading note",
                          }),
                        }),
                      })
                    : (0, o.jsx)(A.E, { fileName: z.name, importKind: "writing-block" })),
                  (m[17] = z.name),
                  (m[18] = G),
                  (m[19] = H),
                  (m[20] = a))
                : (a = m[20]),
              (0, o.jsx)(E.gK, {
                assetName: null,
                contentOwnsHeader: !0,
                onClose: I,
                children: (0, o.jsx)(C.c, {
                  accountId: v,
                  accessoryOwnerId: r,
                  actions: e,
                  contentFade: !0,
                  placement: t,
                  fileInfoSource: L,
                  filePreviewKind: "text-document",
                  onClose: I,
                  onShare: i,
                  tabId: T,
                  title: O,
                  userId: b,
                  children: a,
                }),
              })
            )
          }
          return (
            m[21] !== z.id ? ((a = (0, o.jsx)(_.m, { fileId: z.id })), (m[21] = z.id), (m[22] = a)) : (a = m[22]),
            m[23] !== V || m[24] !== z
              ? ((s = { file: z, content: V }), (m[23] = V), (m[24] = z), (m[25] = s))
              : (s = m[25]),
            m[26] !== v ||
            m[27] !== S ||
            m[28] !== I ||
            m[29] !== j ||
            m[30] !== P ||
            m[31] !== s ||
            m[32] !== T ||
            m[33] !== b
              ? ((d = (0, o.jsx)(D, {
                  accountId: v,
                  userId: b,
                  request: j,
                  initial: s,
                  onClose: I,
                  isCurrent: S,
                  showComposer: P,
                  tabId: T,
                })),
                (m[26] = v),
                (m[27] = S),
                (m[28] = I),
                (m[29] = j),
                (m[30] = P),
                (m[31] = s),
                (m[32] = T),
                (m[33] = b),
                (m[34] = d))
              : (d = m[34]),
            m[35] !== a || m[36] !== d
              ? ((f = (0, o.jsxs)(o.Fragment, { children: [a, d] })), (m[35] = a), (m[36] = d), (m[37] = f))
              : (f = m[37]),
            f
          )
        }
        function D(e) {
          let t,
            i,
            a,
            n,
            c,
            u,
            g,
            y,
            p,
            v = (0, r.c)(45),
            {
              accountId: b,
              userId: x,
              request: w,
              initial: j,
              onClose: k,
              isCurrent: _,
              showComposer: C,
              tabId: M,
            } = e,
            A = void 0 === C || C,
            E = (0, l.gh)(h.u)
          v[0] !== b || v[1] !== w.entry || v[2] !== w.noteId || v[3] !== E || v[4] !== x
            ? ((t =
                null == w.entry
                  ? w.noteId
                  : (E.get(N.Ib, { accountId: b, userId: x })[w.entry.node.id] ?? w.entry.node.id)),
              (v[0] = b),
              (v[1] = w.entry),
              (v[2] = w.noteId),
              (v[3] = E),
              (v[4] = x),
              (v[5] = t))
            : (t = v[5])
          let R = t,
            T = E.get(d.gM).pathname?.startsWith("/library") ? "/library" : "/space",
            P = null == w.entry ? w.directoryId : null
          v[6] !== b ||
          v[7] !== R ||
          v[8] !== j ||
          v[9] !== T ||
          v[10] !== w.analyticsContext ||
          v[11] !== P ||
          v[12] !== x
            ? ((i = {
                accountId: b,
                userId: x,
                id: R,
                initial: j,
                directoryId: P,
                analyticsContext: w.analyticsContext,
                originBasePath: T,
              }),
              (v[6] = b),
              (v[7] = R),
              (v[8] = j),
              (v[9] = T),
              (v[10] = w.analyticsContext),
              (v[11] = P),
              (v[12] = x),
              (v[13] = i))
            : (i = v[13])
          let D = (0, l.uO)(N.mA, i),
            F = (0, l.Ul)(D.state$),
            [z, L] = (0, s.useState)(null)
          ;(v[14] !== D
            ? ((a = () => D.attach()), (n = [D]), (v[14] = D), (v[15] = a), (v[16] = n))
            : ((a = v[15]), (n = v[16])),
            (0, s.useEffect)(a, n),
            v[17] !== b || v[18] !== E.query || v[19] !== D || v[20] !== x
              ? ((c = async (e) => {
                  L({ file: e, status: "pending" })
                  try {
                    let t = await E.query.fetch(N.tt, { id: e.id, accountId: b, userId: x })
                    if (D.replaceSavedDocument({ file: (0, I.Jw)(e).node, content: t, savedVersion: (0, m.DO)(e) }))
                      return void L(null)
                  } catch {}
                  L({ file: e, status: "failed" })
                }),
                (v[17] = b),
                (v[18] = E.query),
                (v[19] = D),
                (v[20] = x),
                (v[21] = c))
              : (c = v[21]))
          let O = c,
            B = z?.status
          ;(v[22] !== O || v[23] !== z
            ? ((u = () => {
                null != z && O(z.file)
              }),
              (v[22] = O),
              (v[23] = z),
              (v[24] = u))
            : (u = v[24]),
            v[25] !== b ||
            v[26] !== R ||
            v[27] !== _ ||
            v[28] !== k ||
            v[29] !== w ||
            v[30] !== D ||
            v[31] !== A ||
            v[32] !== B ||
            v[33] !== u ||
            v[34] !== M ||
            v[35] !== x
              ? ((g = (0, o.jsx)(S.I, {
                  accountId: b,
                  userId: x,
                  editorKey: R,
                  request: w,
                  session: D,
                  reloadStatus: B,
                  onReload: u,
                  onClose: k,
                  isCurrent: _,
                  showComposer: A,
                  tabId: M,
                })),
                (v[25] = b),
                (v[26] = R),
                (v[27] = _),
                (v[28] = k),
                (v[29] = w),
                (v[30] = D),
                (v[31] = A),
                (v[32] = B),
                (v[33] = u),
                (v[34] = M),
                (v[35] = x),
                (v[36] = g))
              : (g = v[36]))
          let V = g
          return (
            v[37] !== F.file || v[38] !== F.savedVersion?.version_number
              ? ((y =
                  null == F.file
                    ? void 0
                    : {
                        browserPreview: !0,
                        conversationId: null,
                        gizmoId: F.file.gizmo_id,
                        libraryFileId: F.file.id,
                        versionNumber: F.savedVersion?.version_number,
                      }),
                (v[37] = F.file),
                (v[38] = F.savedVersion?.version_number),
                (v[39] = y))
              : (y = v[39]),
            v[40] !== V || v[41] !== O || v[42] !== F.savedVersion || v[43] !== y
              ? ((p = (0, o.jsx)(f.F, { file: y, savedVersion: F.savedVersion, onRestored: O, children: V })),
                (v[40] = V),
                (v[41] = O),
                (v[42] = F.savedVersion),
                (v[43] = y),
                (v[44] = p))
              : (p = v[44]),
            p
          )
        }
        ;((S = (R.then ? (await R)() : R)[0]),
          i.d(
            t,
            {},
            {
              LibraryNotePreview: T,
              LibraryRoutedNotePreview: function (e) {
                let t,
                  i,
                  a,
                  n,
                  s,
                  c,
                  d = (0, r.c)(20),
                  { routeScope: u, accountId: g, userId: f, entry: m, onClose: y, showComposer: p, tabId: h } = e,
                  x = (0, l.Ul)(j.Vu)
                return (
                  d[0] !== u ? ((t = u.getOwnValue(b.l7)), (d[0] = u), (d[1] = t)) : (t = d[1]),
                  d[2] !== u ? ((i = u.getOwnValue(v.GD)), (d[2] = u), (d[3] = i)) : (i = d[3]),
                  d[4] !== x || d[5] !== m
                    ? ((a = { entry: m, analyticsContext: x }), (d[4] = x), (d[5] = m), (d[6] = a))
                    : (a = d[6]),
                  d[7] !== g || d[8] !== y || d[9] !== p || d[10] !== a || d[11] !== h || d[12] !== f
                    ? ((n = (0, o.jsx)(T, {
                        accountId: g,
                        userId: f,
                        request: a,
                        onClose: y,
                        showComposer: p,
                        tabId: h,
                      })),
                      (d[7] = g),
                      (d[8] = y),
                      (d[9] = p),
                      (d[10] = a),
                      (d[11] = h),
                      (d[12] = f),
                      (d[13] = n))
                    : (n = d[13]),
                  d[14] !== i || d[15] !== n
                    ? ((s = (0, o.jsx)(l.Ui, { scope: v.GD, value: i, children: n })),
                      (d[14] = i),
                      (d[15] = n),
                      (d[16] = s))
                    : (s = d[16]),
                  d[17] !== t || d[18] !== s
                    ? ((c = (0, o.jsx)(l.Ui, { scope: b.l7, value: t, children: s })),
                      (d[17] = t),
                      (d[18] = s),
                      (d[19] = c))
                    : (c = d[19]),
                  c
                )
              },
            },
          ),
          a())
      } catch (e) {
        a(e)
      }
    })
  },
  ijGy(e, t, i) {
    i.d(t, { KM: () => R, tt: () => S, mA: () => N, Ib: () => E })
    var a = i("fo2r"),
      o = i("SPnB"),
      r = i("AOHi"),
      n = i("YDoP"),
      l = i("WLtw"),
      s = i("SGsN"),
      c = i("svjy"),
      d = i("O8Pw"),
      u = i("egOE"),
      g = i("OWtl"),
      f = i("WFY2"),
      m = i("eShZ"),
      y = i("VDGE"),
      p = i("J0q6"),
      h = i("lsky"),
      v = i("RQgn"),
      b = i("v2mk")
    let x = (0, i("lZYQ").yE)("grapheme"),
      w = new h.iX(),
      j = new h.Js()
    function I(e) {
      return e
        .map((e) => {
          switch (e.type) {
            case "text":
              if ("string" == typeof e.text) return (0, v.C)(e.raw)
              break
            case "strong":
            case "em":
            case "del":
            case "link":
            case "image":
              if (null != e.tokens) return I(e.tokens)
              break
            case "html":
              return ""
          }
          return w.parseInline([e], j)
        })
        .join("")
    }
    var k = i("cGrE"),
      _ = i("TCFx"),
      C = i("jU86"),
      M = i("QoH2"),
      A = i("vq5I")
    let E = (0, a.bD)(g.u, (e) => ({})),
      S = (0, a.vU)(g.u, ({ id: e, accountId: t, userId: i }, { scope: a }) => ({
        queryKey: ["library-api", t, i, "note-content", e],
        staleTime: 0,
        refetchOnMount: !0,
        queryFn: async ({ signal: i }) => {
          let { content_url: o } = await a
              .get(C.aq, t)
              .safeGet("/files/library/files/{library_file_id}/content_url", {
                parameters: { path: { library_file_id: e } },
                signal: i,
              }),
            r = (0, l.LX)({ download_url: o })
          return (
            await y._n
              .getInstance()
              .fetch(r.downloadUrl, {
                headers: null == r.requestHeaders ? void 0 : { ...r.requestHeaders, "ChatGPT-Account-ID": t },
                signal: i,
              })
          ).text()
        },
      })),
      N = (0, a.T1)(
        g.u,
        (e, { scope: t, signal: i }) => {
          let l,
            g,
            y,
            v,
            { initial: w, id: j, analyticsContext: S, directoryId: T, accountId: P, userId: D, originBasePath: F } = e,
            z = { accountId: P, userId: D },
            L = D ?? t.get(o.chatGptAuthenticatedUserId$),
            O = i({
              content: w?.content ?? "",
              file: w?.file ?? null,
              fileName: w?.file.name ?? "Untitled.md",
              savedContent: w?.content ?? "",
              saving: !1,
              failure: null,
              savedVersion: w?.savedVersion,
            }),
            B = !1,
            V = null != w,
            G = 0,
            q = !1,
            H = () =>
              t.get(o.chatGptAuthenticatedAccountId$) === P &&
              (null == L || t.get(o.chatGptAuthenticatedUserId$) === L),
            U = () => {
              ;(t.queryClient.invalidateQueries({ queryKey: ["library-api", P] }),
                t.queryClient.invalidateQueries({ queryKey: ["4231797315"] }))
              let e = t.get(O).file
              null != e && t.queryClient.invalidateQueries({ queryKey: ["library-file-preview-text", e.id] })
            },
            K = () => (
              clearTimeout(l),
              null == g &&
                (g = (async () => {
                  ;(v?.close(), (v = void 0), t.set(O, (e) => ({ ...e, saving: !0, failure: null })))
                  try {
                    for (;;) {
                      let e,
                        i = t.get(O)
                      if (!R(i) && (null != i.file || (!B && null == y))) return !0
                      let a = null == i.file
                      a && null == y && (y = { content: i.content, fileName: i.fileName })
                      let { content: o, fileName: l } =
                          a && null != y ? y : { content: i.content, fileName: i.fileName },
                        s = t.get(C.aq, P)
                      if (!H()) return (t.set(O, (e) => ({ ...e, failure: "save" })), !1)
                      if (
                        !(e =
                          null == i.file
                            ? await s.safePost("/files/library/files/inline-content", {
                                requestBody: {
                                  content: o || "\n",
                                  file_name: l,
                                  create_key: j,
                                  directory_id: T,
                                  library_file_info: { library_artifact_type: "writing_block" },
                                },
                                expectedErrorStatuses: [413],
                                isExpectedError: r.j8,
                              })
                            : await s.safePatch("/files/library/files/{library_file_id}", {
                                parameters: { path: { library_file_id: i.file.id } },
                                requestBody: { inline_content: o || "\n", file_name: l },
                                expectedErrorStatuses: [409, 413],
                                isExpectedError: r.j8,
                              })).id ||
                        !e.file_id
                      )
                        throw new m.FetchError(
                          "Created Library note is missing its file id",
                          502,
                          "missing_library_file",
                        )
                      ;(!a && H() && o !== i.savedContent && (0, u.T8)(t, `file:${e.id}`),
                        t.set(O, (t) => ({
                          ...t,
                          file: (0, _.Jw)(e).node,
                          savedContent: o,
                          savedVersion: (0, n.DO)(e),
                          fileName: t.fileName === l ? e.file_name : t.fileName,
                        })),
                        a &&
                          (t.set(E, z, (t) => ({ ...t, [e.id]: j })),
                          (0, k.r7)(t, S, {
                            action: "CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_CREATED",
                            libraryFileId: e.id,
                          })),
                        U())
                    }
                  } catch (a) {
                    let e = (0, A.QJ)(a)?.httpStatus,
                      i = "save"
                    if (
                      ((0, r.j8)(a) ? (i = "storage") : 413 === e && (i = "size"),
                      ("storage" === i || "size" === i) && (y = void 0),
                      t.set(O, (e) => ({ ...e, failure: i })),
                      "storage" === i)
                    ) {
                      let e = t.get(c.g)
                      v = t
                        .get(s.Id)
                        .danger(
                          null == t.get(O).file
                            ? e.formatMessage({
                                id: "libraryNext.note.create.failed",
                                defaultMessage: "Failed to create note",
                                description:
                                  "Toast when creating a Library note fails; the draft is retained for retry",
                              })
                            : e.formatMessage({
                                id: "libraryNext.note.update.failed",
                                defaultMessage: "Failed to save note",
                                description:
                                  "Toast when saving a Library note fails; unsaved edits are retained for retry",
                              }),
                          {
                            duration: 1 / 0,
                            primaryAction: {
                              label: e.formatMessage({
                                id: "libraryNext.note.save.tryAgain",
                                defaultMessage: "Try again",
                                description:
                                  "Action in the Library note save failure toast to retry saving the retained draft",
                              }),
                              onClick: async () => {
                                await K()
                              },
                            },
                            errorAnalytics: { toastId: "libraryNext.note.save.storage" },
                          },
                        )
                    }
                    return (
                      f.v[H() ? "warning" : "debug"]("Failed to save the Library note", {
                        safe: { failure: i },
                        sensitive: { error: a },
                      }),
                      (0, k.r7)(t, S, {
                        action: "CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_FAILED",
                        step: "CHATGPT_FILE_LIBRARY_NOTE_EDITOR_STEP_EDITOR",
                        error: a,
                      }),
                      !1
                    )
                  } finally {
                    ;(clearTimeout(l), t.set(O, (e) => ({ ...e, saving: !1 })))
                  }
                })().finally(() => {
                  g = void 0
                })),
              g
            )
          return {
            state$: O,
            edit: (e) => {
              ;(t.set(O, (t) => {
                let i
                return {
                  ...t,
                  content: e,
                  fileName: V
                    ? t.fileName
                    : "" ===
                        (i = (0, p.$0)(
                          (function (e) {
                            for (let [, t] of e.matchAll(/(?:^|[\r\n])([^\r\n]*\S[^\r\n]*)/g)) {
                              let e = (function e(t) {
                                if (
                                  null == t ||
                                  !(0, b.E)(t.type, "blockquote", "code", "heading", "list", "paragraph")
                                )
                                  return ""
                                switch (t.type) {
                                  case "heading":
                                  case "paragraph":
                                    return I(t.tokens)
                                  case "list": {
                                    let e = t.items[0]
                                    return null == e ? "" : I(h.JG.lexInline(e.text))
                                  }
                                  case "blockquote":
                                    return e(t.tokens[0])
                                  case "code":
                                    return t.text
                                }
                              })(h.JG.lex(t, { gfm: !0 })[0])
                                .replace(/^\[[ xX]\]\s+/, "")
                                .replaceAll(/\s+/g, " ")
                                .replaceAll(/\p{Cc}/gu, "")
                                .trim()
                              if ("" !== e) return e
                            }
                            return ""
                          })(e),
                        )
                          .replaceAll(/[\\/]/g, "-")
                          .trim())
                      ? "Untitled.md"
                      : `${(function (e) {
                          if (e.length <= 50) return e
                          let t = null == x ? Array.from(e) : Array.from(x.segment(e), ({ segment: e }) => e)
                          if (t.length <= 50) return e
                          let i = t.slice(0, 50).join("")
                          if (" " === t[50]) return i
                          let a = i.lastIndexOf(" ")
                          return -1 === a ? i : i.slice(0, a)
                        })(i)}.md`,
                }
              }),
                clearTimeout(l),
                null == t.get(O).failure &&
                  (l = setTimeout(() => {
                    K()
                  }, 500)))
            },
            flush: K,
            ensureFile: async () =>
              ((B = !0), (await K()) && (null != t.get(O).file || (await K()))) ? t.get(O).file : null,
            replaceSavedDocument(e) {
              let i = t.get(O)
              return (
                !(null != g || R(i)) &&
                i.file?.id === e.file.id &&
                (t.set(O, {
                  content: e.content,
                  savedContent: e.content,
                  file: e.file,
                  fileName: e.file.name,
                  saving: !1,
                  failure: null,
                  savedVersion: e.savedVersion,
                }),
                !0)
              )
            },
            attach: () => (
              (G += 1),
              null != w ||
                q ||
                ((q = !0),
                (0, k.r7)(t, S, {
                  action: "CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_SHOWN",
                  step: "CHATGPT_FILE_LIBRARY_NOTE_EDITOR_STEP_EDITOR",
                })),
              () => {
                ;((G -= 1), "storage" === t.get(O).failure)
                  ? clearTimeout(l)
                  : K().then((i) => {
                      if (
                        (0 !== G ||
                          i ||
                          "storage" === t.get(O).failure ||
                          t
                            .get(s.Id)
                            .danger(
                              (0, d.NB)(F ?? "/space", (0, d.AW)(t))
                                ? t
                                    .get(c.g)
                                    .formatMessage({
                                      id: "libraryNext.note.save.backgroundFailure.space",
                                      defaultMessage:
                                        "Note changes weren\u2019t saved. Return to Space to try again. For a new note, choose New \u2192 Note to reopen your draft",
                                      description:
                                        "Persistent warning when autosaving a Space note fails after leaving its editor. Saved notes can be reopened from Space; a new unsaved draft is restored using New then Note. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.",
                                    })
                                : t
                                    .get(c.g)
                                    .formatMessage({
                                      id: "libraryNext.note.save.backgroundFailure",
                                      defaultMessage:
                                        "Note changes weren\u2019t saved. Return to Library to retry; for a new note, choose New \u2192 Note to reopen your draft",
                                      description:
                                        "Persistent warning when autosaving a Library note fails after leaving its editor. Saved notes can be reopened from Library; a new unsaved draft is restored using New then Note.",
                                    }),
                              {
                                duration: 1 / 0,
                                errorAnalytics: { toastId: "libraryNext.note.save.backgroundFailure" },
                              },
                            ),
                        0 === G && i)
                      ) {
                        let i = t.get(O).file
                        null != i &&
                          t.set(E, z, (e) => {
                            let t = { ...e }
                            return (delete t[i.id], t)
                          })
                        let o = t.get(M.vL, z)
                        ;(o?.entry == null && o?.noteId === j && t.set(M.vL, z, null), (0, a.st)(t, N, e))
                      }
                    })
              }
            ),
          }
        },
        { key: ({ id: e, accountId: t, userId: i }) => JSON.stringify([t, i, e]) },
      )
    function R(e) {
      return null == e.file ? !!e.content.trim() : e.content !== e.savedContent || e.fileName !== e.file.name
    }
  },
  CpM9(e, t, i) {
    var a = i("niyd"),
      o = i("qirF")
    i.d(
      t,
      {},
      {
        X: function (e) {
          let t,
            i,
            r,
            n = (0, a.c)(20),
            { autoFocus: l, context: s, isEditable: c, renderFrame: d, renderViewerMenu: u } = e,
            { state: g, renderView: f } = s
          n[0] !== c || n[1] !== g.editorView || n[2] !== g.generatePluginState
            ? ((t = {
                editorView: g.editorView,
                enableAiTools: c,
                generatePluginState: g.generatePluginState,
                isEditable: c,
                serverConversationId: void 0,
                showMagicEditAction: !1,
              }),
              (n[0] = c),
              (n[1] = g.editorView),
              (n[2] = g.generatePluginState),
              (n[3] = t))
            : (t = n[3])
          let m = (0, o.J)(t)
          return (
            n[4] !== m || n[5] !== l
              ? ((i = (e) => {
                  let t = m.createEditor(e)
                  return (
                    l &&
                      queueMicrotask(() => {
                        t.view.isDestroyed || t.view.focus()
                      }),
                    t
                  )
                }),
                (n[4] = m),
                (n[5] = l),
                (n[6] = i))
              : (i = n[6]),
            n[7] !== m.editorOverlays ||
            n[8] !== m.editorRootRef ||
            n[9] !== m.isEditorInteractionDisabled ||
            n[10] !== m.isHistoryInteractionDisabled ||
            n[11] !== m.magicEdit.isLoading ||
            n[12] !== m.onEditorKeyDownCapture ||
            n[13] !== m.onEditorPointerDownCapture ||
            n[14] !== m.resetAiTools ||
            n[15] !== d ||
            n[16] !== f ||
            n[17] !== u ||
            n[18] !== i
              ? ((r = f({
                  actionsPresentation: "viewer",
                  createEditor: i,
                  editorInteractionDisabled: m.isEditorInteractionDisabled,
                  editorOverlays: m.editorOverlays,
                  editorRootRef: m.editorRootRef,
                  fillAvailableHeight: !0,
                  historyInteractionDisabled: m.isHistoryInteractionDisabled,
                  isMagicEditSubmitting: m.magicEdit.isLoading,
                  onBeforeExternalContentUpdate: m.resetAiTools,
                  onEditorKeyDownCapture: m.onEditorKeyDownCapture,
                  onEditorPointerDownCapture: m.onEditorPointerDownCapture,
                  renderFrame: d,
                  renderViewerMenu: u,
                })),
                (n[7] = m.editorOverlays),
                (n[8] = m.editorRootRef),
                (n[9] = m.isEditorInteractionDisabled),
                (n[10] = m.isHistoryInteractionDisabled),
                (n[11] = m.magicEdit.isLoading),
                (n[12] = m.onEditorKeyDownCapture),
                (n[13] = m.onEditorPointerDownCapture),
                (n[14] = m.resetAiTools),
                (n[15] = d),
                (n[16] = f),
                (n[17] = u),
                (n[18] = i),
                (n[19] = r))
              : (r = n[19]),
            r
          )
        },
      },
    )
  },
  SVco(e, t, i) {
    let a = (0, i("H5Qk").YK)({
      black: { id: "codex.projectAppearance.color.option.black", defaultMessage: "Default" },
      blue: { id: "codex.projectAppearance.color.option.blue", defaultMessage: "Blue" },
      green: { id: "codex.projectAppearance.color.option.green", defaultMessage: "Green" },
      orange: { id: "codex.projectAppearance.color.option.orange", defaultMessage: "Orange" },
      pink: { id: "codex.projectAppearance.color.option.pink", defaultMessage: "Pink" },
      purple: { id: "codex.projectAppearance.color.option.purple", defaultMessage: "Purple" },
      red: { id: "codex.projectAppearance.color.option.red", defaultMessage: "Red" },
      yellow: { id: "codex.projectAppearance.color.option.yellow", defaultMessage: "Yellow" },
    })
    i.d(
      t,
      {},
      {
        E: function (e, t) {
          return e.formatMessage(a[t])
        },
        K: ["black", "red", "orange", "yellow", "green", "blue", "purple", "pink"],
      },
    )
  },
  tCUD(e, t, i) {
    i.d(t, { SymbolBrowser: () => en })
    var a = i("alUj"),
      o = i("niyd"),
      r = i("fo2r"),
      n = i("VsZQ"),
      l = i("OWtl"),
      s = i("on57"),
      c = i("AApV"),
      d = i("ho10"),
      u = i("Uokk"),
      g = i("ygO2"),
      f = i("HOLv"),
      m = i("bVeK"),
      y = i("W9jG"),
      p = i("R3ks"),
      h = i("hapj"),
      v = i("PxbF"),
      b = i("w7KC"),
      x = i("IoBG"),
      w = i("ymnE"),
      j = i("fqDt"),
      I = i("o7Wo"),
      k = i("H5Qk")
    let _ = (0, k.YK)({
        choices: { id: "emoji.choices.heading", defaultMessage: "Emojis" },
        recent: { id: "emoji.category.recent", defaultMessage: "Recently used" },
        suggested: { id: "emoji.category.suggested", defaultMessage: "Suggested" },
        results: { id: "emoji.search.results", defaultMessage: "Search results" },
      }),
      C = [
        {
          id: "Smileys & Emotion",
          icon: p.U,
          label: (0, k.zR)({ id: "emoji.category.smileys", defaultMessage: "Smileys and emotion" }),
        },
        {
          id: "People & Body",
          icon: v.F,
          label: (0, k.zR)({ id: "emoji.category.people", defaultMessage: "People and body" }),
        },
        {
          id: "Animals & Nature",
          icon: w.m,
          label: (0, k.zR)({ id: "emoji.category.nature", defaultMessage: "Animals and nature" }),
        },
        {
          id: "Food & Drink",
          icon: I.W,
          label: (0, k.zR)({ id: "emoji.category.food", defaultMessage: "Food and drink" }),
        },
        {
          id: "Travel & Places",
          icon: y.S,
          label: (0, k.zR)({ id: "emoji.category.travel", defaultMessage: "Travel and places" }),
        },
        {
          id: "Activities",
          icon: j.y,
          label: (0, k.zR)({ id: "emoji.category.activities", defaultMessage: "Activities" }),
        },
        { id: "Objects", icon: x.F, label: (0, k.zR)({ id: "emoji.category.objects", defaultMessage: "Objects" }) },
        { id: "Symbols", icon: b._, label: (0, k.zR)({ id: "emoji.category.symbols", defaultMessage: "Symbols" }) },
        { id: "Flags", icon: h.U, label: (0, k.zR)({ id: "emoji.category.flags", defaultMessage: "Flags" }) },
      ]
    function M(e) {
      let t,
        i,
        r,
        l,
        s,
        c,
        d = (0, o.c)(18),
        { activeSectionId: u, suggestedLabel: y, onSelect: p } = e,
        h = (0, n.A)()
      if (
        (d[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(m.QC9, {})), (d[0] = t)) : (t = d[0]),
        d[1] !== y ? ((i = { id: "suggested", icon: t, label: y }), (d[1] = y), (d[2] = i)) : (i = d[2]),
        d[3] !== h || d[4] !== i)
      ) {
        let e
        ;(d[6] !== h
          ? ((e = (e) => ({ id: e.id, icon: (0, a.jsx)(f.I, { asset: e.icon }), label: h.formatMessage(e.label) })),
            (d[6] = h),
            (d[7] = e))
          : (e = d[7]),
          (r = [i, ...C.map(e)]),
          (d[3] = h),
          (d[4] = i),
          (d[5] = r))
      } else r = d[5]
      let v = r
      d[8] !== h
        ? ((l = h.formatMessage({ id: "emoji.categories.label", defaultMessage: "Emoji categories" })),
          (d[8] = h),
          (d[9] = l))
        : (l = d[9])
      let b = null == p
      return (
        d[10] !== u || d[11] !== v || d[12] !== p
          ? ((s = v.map((e) =>
              (0, a.jsx)(
                g.$,
                {
                  color: u === e.id ? "secondary" : "ghost",
                  focusRing: "inset",
                  size: "compact",
                  uniform: !0,
                  radius: "full",
                  "aria-label": e.label,
                  "aria-current": u === e.id ? "true" : void 0,
                  onClick: () => p?.(e.id),
                  children: e.icon,
                },
                e.id,
              ),
            )),
            (d[10] = u),
            (d[11] = v),
            (d[12] = p),
            (d[13] = s))
          : (s = d[13]),
        d[14] !== l || d[15] !== b || d[16] !== s
          ? ((c = (0, a.jsx)("div", {
              className: "flex items-center justify-between gap-0.5",
              role: "group",
              "aria-label": l,
              inert: b,
              children: s,
            })),
            (d[14] = l),
            (d[15] = b),
            (d[16] = s),
            (d[17] = c))
          : (c = d[17]),
        c
      )
    }
    var A = i("HgLj"),
      E = i("Fx3v"),
      S = i("v2mk"),
      N = i("H2L8"),
      R = i("NSYJ"),
      T = i("cntB"),
      P = i("CoDS")
    function D(e) {
      let t,
        i,
        r,
        n,
        l,
        s = (0, o.c)(13),
        { url: d } = e,
        u = (0, c.useRef)(null)
      s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { once: !0 }), (s[0] = t)) : (t = s[0])
      let g = (0, T.W)(u, t),
        [f, y] = (0, c.useState)("loading")
      return (
        s[1] !== f ? ((i = "loading" === f ? (0, a.jsx)(P.e, {}) : null), (s[1] = f), (s[2] = i)) : (i = s[2]),
        s[3] !== f
          ? ((r = "error" === f ? (0, a.jsx)(m.oJq, { className: "text-secondary" }) : null), (s[3] = f), (s[4] = r))
          : (r = s[4]),
        s[5] !== g || s[6] !== f || s[7] !== d
          ? ((n =
              g && "error" !== f
                ? (0, a.jsx)("img", {
                    ref: (e) => {
                      e?.complete && y(e.naturalWidth > 0 ? "loaded" : "error")
                    },
                    className: "size-6 object-contain",
                    alt: "",
                    draggable: !1,
                    hidden: "loading" === f,
                    src: d,
                    onLoad: () => y("loaded"),
                    onError: () => y("error"),
                  })
                : null),
            (s[5] = g),
            (s[6] = f),
            (s[7] = d),
            (s[8] = n))
          : (n = s[8]),
        s[9] !== i || s[10] !== r || s[11] !== n
          ? ((l = (0, a.jsxs)("span", {
              ref: u,
              className: "relative flex size-6 items-center justify-center",
              "data-symbol-glyph": "",
              "aria-hidden": !0,
              children: [i, r, n],
            })),
            (s[9] = i),
            (s[10] = r),
            (s[11] = n),
            (s[12] = l))
          : (l = s[12]),
        l
      )
    }
    function F(e) {
      let t,
        i,
        r,
        n,
        l = (0, o.c)(28),
        {
          id: s,
          autoFocus: c,
          compact: d,
          compactSize: u,
          disabled: g,
          focusedIndex: f,
          highlightFirstResult: m,
          onFocusChoice: y,
          onSelect: p,
          section: h,
          selectedValues: v,
          setSectionElement: b,
          showHeading: x,
          trackPointer: w,
        } = e,
        j = d ? Math.max(1, h.choices.length) : 8
      l[0] !== h.id || l[1] !== b ? ((t = (e) => b(h.id, e)), (l[0] = h.id), (l[1] = b), (l[2] = t)) : (t = l[2])
      let I = h.heading
      return (
        l[3] !== j || l[4] !== h.heading || l[5] !== x
          ? ((i = x
              ? (0, a.jsx)("div", {
                  role: "row",
                  children: (0, a.jsx)("div", {
                    className: "truncate text-xs font-medium text-secondary",
                    role: "columnheader",
                    "aria-colspan": j,
                    children: h.heading,
                  }),
                })
              : null),
            (l[3] = j),
            (l[4] = h.heading),
            (l[5] = x),
            (l[6] = i))
          : (i = l[6]),
        l[7] !== c ||
        l[8] !== j ||
        l[9] !== d ||
        l[10] !== u ||
        l[11] !== g ||
        l[12] !== f ||
        l[13] !== m ||
        l[14] !== s ||
        l[15] !== y ||
        l[16] !== p ||
        l[17] !== h.choices ||
        l[18] !== h.id ||
        l[19] !== h.renderChoice ||
        l[20] !== v ||
        l[21] !== w
          ? ((r = Array.from({ length: Math.ceil(h.choices.length / j) }, (e, t) =>
              (0, a.jsx)(
                z,
                {
                  id: s,
                  autoFocus: c,
                  compact: d,
                  compactSize: u,
                  columns: j,
                  choices: h.choices,
                  renderChoice: h.renderChoice,
                  disabled: g,
                  focusedColumn: Math.floor(f / j) === t ? f % j : -1,
                  highlightFirstResult: m && 0 === t,
                  rowIndex: t,
                  sectionId: h.id,
                  selectedValues: v,
                  trackPointer: w,
                  onFocusChoice: y,
                  onSelect: p,
                },
                h.choices[t * j]?.value,
              ),
            )),
            (l[7] = c),
            (l[8] = j),
            (l[9] = d),
            (l[10] = u),
            (l[11] = g),
            (l[12] = f),
            (l[13] = m),
            (l[14] = s),
            (l[15] = y),
            (l[16] = p),
            (l[17] = h.choices),
            (l[18] = h.id),
            (l[19] = h.renderChoice),
            (l[20] = v),
            (l[21] = w),
            (l[22] = r))
          : (r = l[22]),
        l[23] !== h.heading || l[24] !== t || l[25] !== i || l[26] !== r
          ? ((n = (0, a.jsxs)("div", {
              ref: t,
              className: "flex flex-col gap-1",
              role: "rowgroup",
              "aria-label": I,
              children: [i, r],
            })),
            (l[23] = h.heading),
            (l[24] = t),
            (l[25] = i),
            (l[26] = r),
            (l[27] = n))
          : (n = l[27]),
        n
      )
    }
    function z(e) {
      let t,
        i,
        r,
        n = (0, o.c)(39),
        {
          id: l,
          autoFocus: c,
          compact: d,
          compactSize: u,
          columns: f,
          choices: m,
          renderChoice: y,
          disabled: p,
          focusedColumn: h,
          highlightFirstResult: v,
          onFocusChoice: b,
          onSelect: x,
          rowIndex: w,
          sectionId: j,
          selectedValues: I,
          trackPointer: k,
        } = e
      if (
        (n[0] !== d || n[1] !== u
          ? ((t = (0, s.A)(
              d
                ? ["flex w-max", "small" === u ? "gap-1.5" : "gap-2.5"]
                : "grid grid-cols-8 gap-1 [contain-intrinsic-block-size:auto_calc(var(--spacing)*8)] [content-visibility:auto] focus-within:[content-visibility:visible]",
            )),
            (n[0] = d),
            (n[1] = u),
            (n[2] = t))
          : (t = n[2]),
        n[3] !== c ||
          n[4] !== m ||
          n[5] !== f ||
          n[6] !== d ||
          n[7] !== u ||
          n[8] !== p ||
          n[9] !== h ||
          n[10] !== v ||
          n[11] !== l ||
          n[12] !== b ||
          n[13] !== x ||
          n[14] !== y ||
          n[15] !== w ||
          n[16] !== j ||
          n[17] !== I ||
          n[18] !== k)
      ) {
        let e
        ;(n[20] !== c ||
        n[21] !== f ||
        n[22] !== d ||
        n[23] !== u ||
        n[24] !== p ||
        n[25] !== h ||
        n[26] !== v ||
        n[27] !== l ||
        n[28] !== b ||
        n[29] !== x ||
        n[30] !== y ||
        n[31] !== w ||
        n[32] !== j ||
        n[33] !== I ||
        n[34] !== k
          ? ((e = (e, t) => {
              let i = w * f + t,
                o = t === h,
                r = I?.includes(e.value)
              return (0, a.jsx)(
                "div",
                {
                  className: "flex justify-center",
                  role: "gridcell",
                  children: (0, a.jsxs)(g.$, {
                    id: `${l}-${i}`,
                    className: (0, s.A)(
                      "group/symbol relative",
                      d && [
                        "compactButton-xn8O7M",
                        "flex shrink-0 items-center justify-center rounded-full aria-pressed:bg-surface-tertiary",
                        "small" === u ? "size-9" : "size-11",
                      ],
                    ),
                    unstyled: d,
                    color: r ? "secondary" : "ghostMuted",
                    radius: "large",
                    size: "iconCircle",
                    "aria-label": e.metadata.label,
                    "aria-pressed": r,
                    "aria-disabled": d ? p : void 0,
                    autoFocus: c && o,
                    disabled: d ? void 0 : p,
                    tabIndex: o ? 0 : -1,
                    onFocus: () => b(j, i),
                    onPointerMove: () => {
                      k && b(j, i)
                    },
                    onClick: (t) => {
                      p ||
                        x(
                          e,
                          d
                            ? (t.currentTarget.querySelector("[data-symbol-glyph]") ?? t.currentTarget)
                            : t.currentTarget,
                        )
                    },
                    children: [
                      (0, a.jsx)("span", {
                        className: (0, s.A)(
                          "pointer-events-none absolute inset-0 bg-secondary-ghost-hover opacity-0 group-focus-visible/symbol:opacity-100 group-active/symbol:opacity-100 pointer-fine:group-hover/symbol:opacity-100",
                          d ? "rounded-full" : "rounded-lg",
                          (k ? o : v && 0 === t) && "group-not-focus-within/symbol-grid:opacity-100",
                        ),
                        "aria-hidden": !0,
                      }),
                      null == y ? (0, a.jsx)(L, { choice: e, compact: d, compactSize: u }) : y(e),
                    ],
                  }),
                },
                e.value,
              )
            }),
            (n[20] = c),
            (n[21] = f),
            (n[22] = d),
            (n[23] = u),
            (n[24] = p),
            (n[25] = h),
            (n[26] = v),
            (n[27] = l),
            (n[28] = b),
            (n[29] = x),
            (n[30] = y),
            (n[31] = w),
            (n[32] = j),
            (n[33] = I),
            (n[34] = k),
            (n[35] = e))
          : (e = n[35]),
          (i = m.slice(w * f, (w + 1) * f).map(e)),
          (n[3] = c),
          (n[4] = m),
          (n[5] = f),
          (n[6] = d),
          (n[7] = u),
          (n[8] = p),
          (n[9] = h),
          (n[10] = v),
          (n[11] = l),
          (n[12] = b),
          (n[13] = x),
          (n[14] = y),
          (n[15] = w),
          (n[16] = j),
          (n[17] = I),
          (n[18] = k),
          (n[19] = i))
      } else i = n[19]
      return (
        n[36] !== t || n[37] !== i
          ? ((r = (0, a.jsx)("div", { className: t, role: "row", children: i })), (n[36] = t), (n[37] = i), (n[38] = r))
          : (r = n[38]),
        r
      )
    }
    function L(e) {
      let t,
        i = (0, o.c)(14),
        { choice: r, compact: n, compactSize: l } = e
      if ("emoji" === r.kind) {
        let e,
          t,
          o,
          c = n && "small" === l ? "text-[20px]" : "text-[24px]"
        return (
          i[0] !== n || i[1] !== l
            ? ((e = n && [
                "compactEmoji-eE9h7V",
                "flex items-center justify-center",
                "small" === l ? "size-5" : "size-6",
              ]),
              (i[0] = n),
              (i[1] = l),
              (i[2] = e))
            : (e = i[2]),
          i[3] !== c || i[4] !== e
            ? ((t = (0, s.A)(c, "relative leading-none", e)), (i[3] = c), (i[4] = e), (i[5] = t))
            : (t = i[5]),
          i[6] !== r.value || i[7] !== t
            ? ((o = (0, a.jsx)("span", {
                className: t,
                "data-symbol-glyph": "",
                "aria-hidden": !0,
                children: r.value,
              })),
              (i[6] = r.value),
              (i[7] = t),
              (i[8] = o))
            : (o = i[8]),
          o
        )
      }
      if ("teamIcon" === r.kind) {
        let e
        return (
          i[9] !== r.metadata.url
            ? ((e = (0, a.jsx)(D, { url: r.metadata.url }, r.metadata.url)), (i[9] = r.metadata.url), (i[10] = e))
            : (e = i[10]),
          e
        )
      }
      let c = N.Fi[r.metadata.color ?? "black"]
      return (
        i[11] !== r.value || i[12] !== c.accentClassName
          ? ((t = (0, a.jsx)("span", {
              className: "relative",
              "data-symbol-glyph": "",
              "aria-hidden": !0,
              children: (0, a.jsx)(R.x, { className: c.accentClassName, icon: r.value, size: 20 }),
            })),
            (i[11] = r.value),
            (i[12] = c.accentClassName),
            (i[13] = t))
          : (t = i[13]),
        t
      )
    }
    function O(e) {
      let t,
        i,
        r,
        l,
        s,
        d,
        u,
        g,
        f,
        m,
        y,
        p = (0, o.c)(69),
        {
          id: h,
          autoFocus: v,
          compact: b,
          compactSize: x,
          disabled: w,
          keyboardTarget: j,
          kind: I,
          selectedValues: k,
          sections: _,
          showHeadings: C,
          setSectionElement: M,
          focusedSectionId: A,
          focusedIndex: N,
          onFocusChoice: R,
          highlightFirstResult: T,
          onSelect: P,
          onReturnToSearch: D,
        } = e,
        z = void 0 !== v && v,
        L = void 0 !== b && b,
        O = void 0 === x ? "large" : x,
        G = void 0 !== w && w,
        q = void 0 === C || C,
        H = (0, n.A)(),
        U = (0, c.useRef)(null)
      if (p[0] !== A || p[1] !== _) {
        let e
        ;(p[3] !== A ? ((e = (e) => e.id === A), (p[3] = A), (p[4] = e)) : (e = p[4]),
          (t = _.findIndex(e)),
          (p[0] = A),
          (p[1] = _),
          (p[2] = t))
      } else t = p[2]
      let K = t,
        $ = _[K]?.choices[N] == null ? void 0 : `${h}-${K}-${N}`
      p[5] !== L || p[6] !== G || p[7] !== $ || p[8] !== R || p[9] !== D || p[10] !== _
        ? ((i = (e, t) => {
            let i = U.current
            if (null == i || G || e.defaultPrevented || e.isComposing || 229 === e.keyCode || (0, E.r)(e)) return
            let a = Array.from(i.querySelectorAll("button")),
              o = a.findIndex((i) => (t ? i.id === $ : i === e.target))
            if (o < 0) return
            let r = (e) => {
                if (null != e)
                  if (t) {
                    let t = a.indexOf(e),
                      i = 0
                    for (let e of _) {
                      if (t < i + e.choices.length) {
                        R(e.id, t - i)
                        break
                      }
                      i += e.choices.length
                    }
                    e.scrollIntoView({ block: "nearest" })
                  } else e.focus()
              },
              n = () => {
                ;(e.preventDefault(), t && e.stopPropagation())
              }
            if (t && (0, S.E)(e.key, "Enter", "Tab")) {
              ;(n(), a[o].click())
              return
            }
            let l = "rtl" === getComputedStyle(i).direction,
              s = o
            if ((0, S.E)(e.key, "ArrowDown", "ArrowUp")) {
              let t = Array.from(i.querySelectorAll('[role="row"]'), V).filter(B),
                l = t.findIndex((e) => e.includes(a[o])),
                s = t[l].indexOf(a[o])
              if ((n(), "ArrowUp" === e.key && 0 === l)) return void D()
              let c = t[Math.max(0, Math.min(t.length - 1, l + ("ArrowDown" === e.key ? 1 : -1)))]
              return void r(c[Math.min(s, c.length - 1)])
            }
            if ("ArrowRight" === e.key) s += l ? -1 : 1
            else if ("ArrowLeft" === e.key) s += l ? 1 : -1
            else if ("Home" === e.key) s = 0
            else {
              if ("End" !== e.key) return
              s = a.length - 1
            }
            ;(n(), r(a[L ? (s + a.length) % a.length : Math.max(0, Math.min(a.length - 1, s))]))
          }),
          (p[5] = L),
          (p[6] = G),
          (p[7] = $),
          (p[8] = R),
          (p[9] = D),
          (p[10] = _),
          (p[11] = i))
        : (i = p[11])
      let Y = i
      p[12] !== Y
        ? ((r = (e) => {
            Y(e, !0)
          }),
          (p[12] = Y),
          (p[13] = r))
        : (r = p[13])
      let W = (0, c.useEffectEvent)(r)
      if (
        (p[14] !== W || p[15] !== h || p[16] !== j
          ? ((l = () => {
              if (null == j) return
              let e = (e) => W(e),
                t = new Map(
                  ["aria-autocomplete", "aria-controls", "aria-haspopup", "aria-activedescendant"].map((e) => [
                    e,
                    j.getAttribute(e),
                  ]),
                )
              return (
                j.addEventListener("keydown", e, !0),
                j.setAttribute("aria-autocomplete", "list"),
                j.setAttribute("aria-controls", h),
                j.setAttribute("aria-haspopup", "grid"),
                () => {
                  for (let [i, a] of (j.removeEventListener("keydown", e, !0), t))
                    null == a ? j.removeAttribute(i) : j.setAttribute(i, a)
                }
              )
            }),
            (p[14] = W),
            (p[15] = h),
            (p[16] = j),
            (p[17] = l))
          : (l = p[17]),
        p[18] !== h || p[19] !== j ? ((s = [h, j]), (p[18] = h), (p[19] = j), (p[20] = s)) : (s = p[20]),
        (0, c.useEffect)(l, s),
        p[21] !== $ || p[22] !== j
          ? ((d = () => {
              null == $ ? j?.removeAttribute("aria-activedescendant") : j?.setAttribute("aria-activedescendant", $)
            }),
            (u = [$, j]),
            (p[21] = $),
            (p[22] = j),
            (p[23] = d),
            (p[24] = u))
          : ((d = p[23]), (u = p[24])),
        (0, c.useEffect)(d, u),
        "emoji" === I)
      ) {
        let e
        ;(p[25] !== H
          ? ((e = H.formatMessage({ id: "emoji.grid.label", defaultMessage: "Emojis" })), (p[25] = H), (p[26] = e))
          : (e = p[26]),
          (g = e))
      } else if ("teamIcon" === I) {
        let e
        ;(p[27] !== H
          ? ((e = H.formatMessage({ id: "symbolPicker.teamIconGrid.label", defaultMessage: "Team icons" })),
            (p[27] = H),
            (p[28] = e))
          : (e = p[28]),
          (g = e))
      } else {
        let e
        ;(p[29] !== H
          ? ((e = H.formatMessage({ id: "symbolPicker.iconGrid.label", defaultMessage: "Icons" })),
            (p[29] = H),
            (p[30] = e))
          : (e = p[30]),
          (g = e))
      }
      let J = g
      if (
        (p[31] !== Y ? ((f = (e) => Y(e.nativeEvent, !1)), (p[31] = Y), (p[32] = f)) : (f = p[32]),
        p[33] !== z ||
          p[34] !== L ||
          p[35] !== O ||
          p[36] !== G ||
          p[37] !== N ||
          p[38] !== A ||
          p[39] !== T ||
          p[40] !== h ||
          p[41] !== j ||
          p[42] !== R ||
          p[43] !== P ||
          p[44] !== _ ||
          p[45] !== k ||
          p[46] !== M ||
          p[47] !== q)
      ) {
        let e
        ;(p[49] !== z ||
        p[50] !== L ||
        p[51] !== O ||
        p[52] !== G ||
        p[53] !== N ||
        p[54] !== A ||
        p[55] !== T ||
        p[56] !== h ||
        p[57] !== j ||
        p[58] !== R ||
        p[59] !== P ||
        p[60] !== k ||
        p[61] !== M ||
        p[62] !== q
          ? ((e = (e, t) =>
              (0, a.jsx)(
                F,
                {
                  id: `${h}-${t}`,
                  autoFocus: z,
                  compact: L,
                  compactSize: O,
                  disabled: G,
                  section: e,
                  selectedValues: k,
                  showHeading: q,
                  setSectionElement: M,
                  focusedIndex: e.id === A ? N : -1,
                  highlightFirstResult: T && 0 === t,
                  trackPointer: null != j,
                  onFocusChoice: R,
                  onSelect: P,
                },
                e.id,
              )),
            (p[49] = z),
            (p[50] = L),
            (p[51] = O),
            (p[52] = G),
            (p[53] = N),
            (p[54] = A),
            (p[55] = T),
            (p[56] = h),
            (p[57] = j),
            (p[58] = R),
            (p[59] = P),
            (p[60] = k),
            (p[61] = M),
            (p[62] = q),
            (p[63] = e))
          : (e = p[63]),
          (m = _.map(e)),
          (p[33] = z),
          (p[34] = L),
          (p[35] = O),
          (p[36] = G),
          (p[37] = N),
          (p[38] = A),
          (p[39] = T),
          (p[40] = h),
          (p[41] = j),
          (p[42] = R),
          (p[43] = P),
          (p[44] = _),
          (p[45] = k),
          (p[46] = M),
          (p[47] = q),
          (p[48] = m))
      } else m = p[48]
      return (
        p[64] !== h || p[65] !== g || p[66] !== f || p[67] !== m
          ? ((y = (0, a.jsx)("div", {
              id: h,
              ref: U,
              className: "group/symbol-grid flex flex-col gap-2",
              role: "grid",
              tabIndex: -1,
              "aria-label": J,
              onKeyDown: f,
              children: m,
            })),
            (p[64] = h),
            (p[65] = g),
            (p[66] = f),
            (p[67] = m),
            (p[68] = y))
          : (y = p[68]),
        y
      )
    }
    function B(e) {
      return e.length > 0
    }
    function V(e) {
      return Array.from(e.querySelectorAll("button"))
    }
    var G = i("uS25"),
      q = i("punB"),
      H = i("v0Bz"),
      U = i("bIvi")
    function K() {}
    function $(e) {
      let t,
        i,
        r,
        n,
        l,
        g,
        f,
        m,
        y,
        p,
        h,
        v,
        b,
        x,
        w,
        j,
        I,
        k,
        _,
        C,
        E,
        S,
        N,
        R,
        T,
        P,
        D,
        F,
        z,
        L,
        B,
        V,
        $,
        W,
        J,
        Q,
        Z,
        X,
        ee = (0, o.c)(138)
      ee[0] !== e
        ? (({
            sections: g,
            choices: t,
            sectionIds: l,
            selectedValues: f,
            suggestedLabel: y,
            onSelectSymbol: r,
            autoFocus: p,
            deferEmojiCatalog: h,
            disabled: v,
            inputRef: i,
            layout: b,
            compactSize: x,
            showHeadings: m,
            showSearch: w,
            ...n
          } = e),
          (ee[0] = e),
          (ee[1] = t),
          (ee[2] = i),
          (ee[3] = r),
          (ee[4] = n),
          (ee[5] = l),
          (ee[6] = g),
          (ee[7] = f),
          (ee[8] = m),
          (ee[9] = y),
          (ee[10] = p),
          (ee[11] = h),
          (ee[12] = v),
          (ee[13] = b),
          (ee[14] = x),
          (ee[15] = w))
        : ((t = ee[1]),
          (i = ee[2]),
          (r = ee[3]),
          (n = ee[4]),
          (l = ee[5]),
          (g = ee[6]),
          (f = ee[7]),
          (m = ee[8]),
          (y = ee[9]),
          (p = ee[10]),
          (h = ee[11]),
          (v = ee[12]),
          (b = ee[13]),
          (x = ee[14]),
          (w = ee[15]))
      let et = void 0 === p || p,
        ei = void 0 !== h && h,
        ea = void 0 !== v && v,
        eo = void 0 === b ? "grid" : b,
        er = void 0 === x ? "large" : x,
        en = void 0 === w || w,
        {
          availableHeight: el,
          capabilities: es,
          footer: ec,
          keyboardTarget: ed,
          kind: eu,
          onClear: eg,
          onKindChange: ef,
          onQueryChange: em,
          onReturnToSearch: ey,
          query: ep,
          inputValue: eh,
        } = n,
        ev = void 0 === eh ? ep : eh,
        eb = (0, c.useRef)(null),
        [ex, ew] = (0, c.useState)(null),
        ej = (0, c.useId)(),
        eI = `${eu}:${ep}`
      ee[16] !== ep ? ((j = ep.trim()), (ee[16] = ep), (ee[17] = j)) : (j = ee[17])
      let ek = j.length > 0,
        [e_, eC] = (0, c.useState)(!1),
        eM = (0, c.useDeferredValue)(!0, !ei),
        eA = !eM && !e_ && "emoji" === eu && !ek && es.emoji?.allowedEmojis == null
      ee[18] !== eA || ee[19] !== g
        ? ((I = eA ? g.slice(0, 2).map(Y) : g), (ee[18] = eA), (ee[19] = g), (ee[20] = I))
        : (I = ee[20])
      let eE = I,
        [eS, eN] = (0, c.useState)(null)
      ee[21] !== eS || ee[22] !== eI || ee[23] !== l
        ? ((k = eS?.resultsKey === eI && l.includes(eS.sectionId) ? eS : null),
          (ee[21] = eS),
          (ee[22] = eI),
          (ee[23] = l),
          (ee[24] = k))
        : (k = ee[24])
      let eR = k
      ;(eS !== eR && eN(null),
        ee[25] !== g || ee[26] !== f
          ? ((_ = g.find((e) => e.choices.some((e) => f?.includes(e.value))) ?? g[0]),
            (ee[25] = g),
            (ee[26] = f),
            (ee[27] = _))
          : (_ = ee[27]))
      let eT = _
      ee[28] !== eI
        ? ((C = (e, t, i) => {
            let a = void 0 === i ? eI : i
            eN((i) =>
              i?.resultsKey === a && i.sectionId === e && i.index === t ? i : { resultsKey: a, sectionId: e, index: t },
            )
          }),
          (ee[28] = eI),
          (ee[29] = C))
        : (C = ee[29])
      let eP = C
      ;(ee[30] !== eA || ee[31] !== l
        ? ((E = eA ? l.slice(0, 2) : l), (ee[30] = eA), (ee[31] = l), (ee[32] = E))
        : (E = ee[32]),
        ee[33] !== ex || ee[34] !== E
          ? ((S = { container: ex, sectionIds: E }), (ee[33] = ex), (ee[34] = E), (ee[35] = S))
          : (S = ee[35]))
      let {
        activeSectionId: eD,
        scrollToSection: eF,
        setSectionElement: ez,
      } = (function (e) {
        let t,
          i,
          a,
          r,
          n,
          l,
          s = (0, o.c)(14),
          { container: d, sectionIds: u } = e
        s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (s[0] = t)) : (t = s[0])
        let g = (0, c.useRef)(t)
        s[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (e, t) => {
              null == t ? delete g.current[e] : (g.current[e] = t)
            }),
            (s[1] = i))
          : (i = s[1])
        let f = i
        s[2] !== d || s[3] !== u[0]
          ? ((a = (e) => {
              let t = g.current[e]
              null != d &&
                null != t &&
                d.scrollTo({
                  top:
                    e === u[0]
                      ? 0
                      : d.scrollTop +
                        (t.getBoundingClientRect().top - d.getBoundingClientRect().top) / (d.currentCSSZoom || 1) -
                        (Number.parseFloat(getComputedStyle(d).scrollPaddingTop) || 0),
                  behavior: "instant",
                })
            }),
            (s[2] = d),
            (s[3] = u[0]),
            (s[4] = a))
          : (a = s[4])
        let m = (0, U.K)(a)
        s[5] !== d || s[6] !== u
          ? ((r = (e) => {
              if (null == d) return K
              d.addEventListener("scroll", e, { passive: !0 })
              let t = "u" < typeof ResizeObserver ? null : new ResizeObserver(e)
              if (null != t)
                for (let e of (t.observe(d), null != d.firstElementChild && t.observe(d.firstElementChild), u)) {
                  let i = g.current[e]
                  null != i && t.observe(i)
                }
              return () => {
                ;(d.removeEventListener("scroll", e), t?.disconnect())
              }
            }),
            (s[5] = d),
            (s[6] = u),
            (s[7] = r))
          : (r = s[7])
        let y = r
        s[8] !== d || s[9] !== u
          ? ((n = () => {
              if (0 === u.length) return null
              if (null == d || 0 === d.scrollTop) return u[0]
              let e =
                  d.getBoundingClientRect().top +
                  (Number.parseFloat(getComputedStyle(d).scrollPaddingTop) || 0) * (d.currentCSSZoom || 1),
                t = u[0]
              for (let i of u) {
                let a = g.current[i]
                if (null != a) {
                  if (a.getBoundingClientRect().top > e) break
                  t = i
                }
              }
              return t
            }),
            (s[8] = d),
            (s[9] = u),
            (s[10] = n))
          : (n = s[10])
        let p = n,
          h = (0, c.useSyncExternalStore)(y, p, p)
        return (
          s[11] !== m || s[12] !== h
            ? ((l = { activeSectionId: h, scrollToSection: m, setSectionElement: f }),
              (s[11] = m),
              (s[12] = h),
              (s[13] = l))
            : (l = s[13]),
          l
        )
      })(S)
      if ("emoji" === eu && es.emoji?.allowedEmojis == null) {
        let e,
          t,
          i = ek ? null : eD
        ;(ee[36] !== eM || ee[37] !== ea || ee[38] !== eP || ee[39] !== em || ee[40] !== eF
          ? ((e = ea
              ? void 0
              : (e) => {
                  ;((0, d.flushSync)(() => {
                    ;(eM || eC(!0), em(""), eP(e, 0, "emoji:"))
                  }),
                    eF(e))
                }),
            (ee[36] = eM),
            (ee[37] = ea),
            (ee[38] = eP),
            (ee[39] = em),
            (ee[40] = eF),
            (ee[41] = e))
          : (e = ee[41]),
          ee[42] !== y || ee[43] !== i || ee[44] !== e
            ? ((t = (0, a.jsx)(M, { activeSectionId: i, suggestedLabel: y, onSelect: e })),
              (ee[42] = y),
              (ee[43] = i),
              (ee[44] = e),
              (ee[45] = t))
            : (t = ee[45]),
          (N = t))
      } else if ("icon" === eu && es.icons?.onColorChange != null) {
        let e
        ;(ee[46] !== es.icons.color || ee[47] !== es.icons.onColorChange || ee[48] !== ea
          ? ((e = (0, a.jsx)(q.L, { color: es.icons.color, disabled: ea, onColorChange: es.icons.onColorChange })),
            (ee[46] = es.icons.color),
            (ee[47] = es.icons.onColorChange),
            (ee[48] = ea),
            (ee[49] = e))
          : (e = ee[49]),
          (N = e))
      }
      if (0 === t.length)
        if ("emoji" === eu) {
          let e
          ;(ee[50] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, { id: "emoji.search.empty", defaultMessage: "No matching emoji" })), (ee[50] = e))
            : (e = ee[50]),
            (R = e))
        } else if (es.icons?.needsColor) {
          let e
          ;(ee[51] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, {
                id: "codex.space.page.symbol.replacementColor",
                defaultMessage: "Choose a color for your new Space icon",
              })),
              (ee[51] = e))
            : (e = ee[51]),
            (R = e))
        } else {
          let e
          ;(ee[52] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, { id: "symbolPicker.icons.empty", defaultMessage: "No matching icons" })),
              (ee[52] = e))
            : (e = ee[52]),
            (R = e))
        }
      let eL = n.embedded,
        eO = "sheet" === eo,
        eB = "teamIcon" !== eu,
        eV = "compact" === eo
      ;(ee[53] !== i ? ((T = (0, A.P)(eb, i)), (ee[53] = i), (ee[54] = T)) : (T = ee[54]),
        ee[55] !== et ||
        ee[56] !== t[0] ||
        ee[57] !== ea ||
        ee[58] !== ej ||
        ee[59] !== ev ||
        ee[60] !== em ||
        ee[61] !== r ||
        ee[62] !== ex ||
        ee[63] !== en
          ? ((P = en
              ? {
                  autoFocus: et,
                  disabled: ea,
                  "aria-controls": ej,
                  value: ev,
                  onChange: (e) => em(e.currentTarget.value),
                  onKeyDown: (e) => {
                    if (!e.nativeEvent.isComposing && 229 !== e.nativeEvent.keyCode) {
                      if ("ArrowDown" === e.key) (e.preventDefault(), ex?.querySelector("button")?.focus())
                      else if ("Enter" === e.key) {
                        e.preventDefault()
                        let i = t[0]
                        null != i && r(i)
                      }
                    }
                  },
                }
              : void 0),
            (ee[55] = et),
            (ee[56] = t[0]),
            (ee[57] = ea),
            (ee[58] = ej),
            (ee[59] = ev),
            (ee[60] = em),
            (ee[61] = r),
            (ee[62] = ex),
            (ee[63] = en),
            (ee[64] = P))
          : (P = ee[64]),
        ee[65] !== es ||
        ee[66] !== ea ||
        ee[67] !== eu ||
        ee[68] !== eg ||
        ee[69] !== ef ||
        ee[70] !== n.onBack ||
        ee[71] !== T ||
        ee[72] !== P
          ? ((D = (0, a.jsx)(G.A, {
              ref: T,
              onBack: n.onBack,
              capabilities: es,
              disabled: ea,
              kind: eu,
              onClear: eg,
              onKindChange: ef,
              search: P,
            })),
            (ee[65] = es),
            (ee[66] = ea),
            (ee[67] = eu),
            (ee[68] = eg),
            (ee[69] = ef),
            (ee[70] = n.onBack),
            (ee[71] = T),
            (ee[72] = P),
            (ee[73] = D))
          : (D = ee[73]),
        ee[74] !== ed
          ? ((F =
              null == ed
                ? void 0
                : (e) => {
                    e.target !== eb.current && e.preventDefault()
                  }),
            (ee[74] = ed),
            (ee[75] = F))
          : (F = ee[75]),
        ee[76] !== ea || ee[77] !== ev || ee[78] !== em || ee[79] !== en
          ? ((z = (e) => {
              !ea &&
                en &&
                !e.defaultPrevented &&
                !e.nativeEvent.isComposing &&
                229 !== e.nativeEvent.keyCode &&
                !e.altKey &&
                !e.ctrlKey &&
                !e.metaKey &&
                1 === e.key.length &&
                "" !== e.key.trim() &&
                e.target instanceof HTMLElement &&
                e.currentTarget.contains(e.target) &&
                null == e.target.closest("input, textarea, [contenteditable]") &&
                (e.preventDefault(), em(ev + e.key), eb.current?.focus())
            }),
            (ee[76] = ea),
            (ee[77] = ev),
            (ee[78] = em),
            (ee[79] = en),
            (ee[80] = z))
          : (z = ee[80]))
      let eG = N,
        eq = ek ? void 0 : ec,
        eH = n.width
      ;(ee[81] !== eA
        ? ((L = eA
            ? (e) => {
                "End" === e.key && (0, d.flushSync)(() => eC(!0))
              }
            : void 0),
          (ee[81] = eA),
          (ee[82] = L))
        : (L = ee[82]),
        ee[83] !== er || ee[84] !== eo
          ? ((B = (0, s.A)(
              "flex select-none",
              "compact" === eo ? ["items-center", "small" === er ? "gap-1.5" : "gap-2.5"] : "flex-col gap-1",
            )),
            (ee[83] = er),
            (ee[84] = eo),
            (ee[85] = B))
          : (B = ee[85]),
        ee[86] !== t.length || ee[87] !== eu
          ? ((V =
              t.length > 0
                ? (0, a.jsx)("div", {
                    className: "sr-only",
                    role: "status",
                    "aria-atomic": "true",
                    children:
                      "emoji" === eu
                        ? (0, a.jsx)(u.A, {
                            id: "emoji.search.count",
                            defaultMessage: "{count, plural, one {# emoji} other {# emojis}}",
                            values: { count: t.length },
                          })
                        : (0, a.jsx)(u.A, {
                            id: "symbolPicker.icons.count",
                            defaultMessage: "{count, plural, one {# icon} other {# icons}}",
                            values: { count: t.length },
                          }),
                  })
                : null),
            (ee[86] = t.length),
            (ee[87] = eu),
            (ee[88] = V))
          : (V = ee[88]))
      let eU = "compact" !== eo && (m ?? ("icon" !== eu || ek)),
        eK = et && !en && null == ed,
        e$ = "compact" === eo,
        eY = eR?.sectionId ?? eT?.id ?? ""
      return (
        ee[89] !== eR?.index || ee[90] !== eT || ee[91] !== f
          ? (($ = eR?.index ?? Math.max(0, eT?.choices.findIndex((e) => f?.includes(e.value)) ?? -1)),
            (ee[89] = eR?.index),
            (ee[90] = eT),
            (ee[91] = f),
            (ee[92] = $))
          : ($ = ee[92]),
        ee[93] !== ey ? ((W = ey ?? (() => eb.current?.focus())), (ee[93] = ey), (ee[94] = W)) : (W = ee[94]),
        ee[95] !== er ||
        ee[96] !== ea ||
        ee[97] !== eP ||
        ee[98] !== ej ||
        ee[99] !== ek ||
        ee[100] !== ed ||
        ee[101] !== eu ||
        ee[102] !== r ||
        ee[103] !== eE ||
        ee[104] !== f ||
        ee[105] !== ez ||
        ee[106] !== eU ||
        ee[107] !== eK ||
        ee[108] !== e$ ||
        ee[109] !== eY ||
        ee[110] !== $ ||
        ee[111] !== W
          ? ((J = (0, a.jsx)(O, {
              id: ej,
              kind: eu,
              sections: eE,
              showHeadings: eU,
              autoFocus: eK,
              compact: e$,
              compactSize: er,
              disabled: ea,
              keyboardTarget: ed,
              selectedValues: f,
              setSectionElement: ez,
              focusedSectionId: eY,
              focusedIndex: $,
              onFocusChoice: eP,
              highlightFirstResult: ek,
              onSelect: r,
              onReturnToSearch: W,
            })),
            (ee[95] = er),
            (ee[96] = ea),
            (ee[97] = eP),
            (ee[98] = ej),
            (ee[99] = ek),
            (ee[100] = ed),
            (ee[101] = eu),
            (ee[102] = r),
            (ee[103] = eE),
            (ee[104] = f),
            (ee[105] = ez),
            (ee[106] = eU),
            (ee[107] = eK),
            (ee[108] = e$),
            (ee[109] = eY),
            (ee[110] = $),
            (ee[111] = W),
            (ee[112] = J))
          : (J = ee[112]),
        ee[113] !== R
          ? ((Q =
              null != R
                ? (0, a.jsx)("div", {
                    className: "py-4 text-center text-sm text-secondary",
                    role: "status",
                    children: R,
                  })
                : null),
            (ee[113] = R),
            (ee[114] = Q))
          : (Q = ee[114]),
        ee[115] !== n.trailing || ee[116] !== L || ee[117] !== B || ee[118] !== V || ee[119] !== J || ee[120] !== Q
          ? ((Z = (0, a.jsxs)("div", { onKeyDownCapture: L, className: B, children: [V, J, n.trailing, Q] })),
            (ee[115] = n.trailing),
            (ee[116] = L),
            (ee[117] = B),
            (ee[118] = V),
            (ee[119] = J),
            (ee[120] = Q),
            (ee[121] = Z))
          : (Z = ee[121]),
        ee[122] !== el ||
        ee[123] !== N ||
        ee[124] !== er ||
        ee[125] !== n.embedded ||
        ee[126] !== n.width ||
        ee[127] !== eI ||
        ee[128] !== en ||
        ee[129] !== eO ||
        ee[130] !== eB ||
        ee[131] !== eV ||
        ee[132] !== D ||
        ee[133] !== F ||
        ee[134] !== z ||
        ee[135] !== eq ||
        ee[136] !== Z
          ? ((X = (0, a.jsx)(H.Q, {
              embedded: eL,
              sheet: eO,
              availableHeight: el,
              collapseSearchOnScroll: eB,
              compact: eV,
              compactSize: er,
              hasSearch: en,
              header: D,
              onMouseDown: F,
              onKeyDown: z,
              categories: eG,
              resultsKey: eI,
              resultsRef: ew,
              footer: eq,
              width: eH,
              children: Z,
            })),
            (ee[122] = el),
            (ee[123] = N),
            (ee[124] = er),
            (ee[125] = n.embedded),
            (ee[126] = n.width),
            (ee[127] = eI),
            (ee[128] = en),
            (ee[129] = eO),
            (ee[130] = eB),
            (ee[131] = eV),
            (ee[132] = D),
            (ee[133] = F),
            (ee[134] = z),
            (ee[135] = eq),
            (ee[136] = Z),
            (ee[137] = X))
          : (X = ee[137]),
        X
      )
    }
    function Y(e, t) {
      return 0 === t ? e : { ...e, choices: e.choices.slice(0, 64) }
    }
    let W = (0, i("Nwp9").m3)("emoji-recent-v1", [])
    var J = i("i5ac"),
      Q = i.n(J),
      Z = i("pTAT"),
      X = i("eErE")
    let ee = C.map((e) => ({
        id: e.id,
        heading: e.label,
        choices: (0, Z.searchBrowserEmojis)("")
          .filter((t) => t.category === e.id)
          .map((e) => ea(e)),
      })),
      et = (0, X.p)("", 1 / 0).flatMap(({ emoji: e }) => (0, Z.getBrowserEmoji)(e) ?? [])
    function ei(e, t) {
      return t.formatMessage(e.some((e) => null != (0, Z.getBrowserEmoji)(e)) ? _.recent : _.suggested)
    }
    function ea(e, t) {
      return { kind: "emoji", value: e.emoji, metadata: { label: t?.(e.emoji) ?? e.name, categoryId: e.category } }
    }
    var eo = i("qlvd")
    let er = [
      {
        id: "people",
        label: (0, k.zR)({ id: "symbolPicker.teamIcons.category.people", defaultMessage: "People and work" }),
      },
      {
        id: "nature",
        label: (0, k.zR)({ id: "symbolPicker.teamIcons.category.nature", defaultMessage: "Animals and nature" }),
      },
      {
        id: "food",
        label: (0, k.zR)({ id: "symbolPicker.teamIcons.category.food", defaultMessage: "Food and drink" }),
      },
      {
        id: "travel",
        label: (0, k.zR)({ id: "symbolPicker.teamIcons.category.travel", defaultMessage: "Travel and places" }),
      },
      {
        id: "activities",
        label: (0, k.zR)({ id: "symbolPicker.teamIcons.category.activities", defaultMessage: "Activities" }),
      },
      {
        id: "technology",
        label: (0, k.zR)({
          id: "symbolPicker.teamIcons.category.technology",
          defaultMessage: "Technology and science",
        }),
      },
    ]
    function en(e) {
      let t,
        i,
        s,
        c,
        d,
        u,
        g,
        f,
        m = (0, o.c)(41),
        y = (0, r.gh)(l.u),
        { capabilities: p, disabled: h, kind: v, onSelect: b, query: x } = e,
        w = void 0 !== h && h,
        j = (0, n.A)(),
        I = (0, r.Ul)(W)
      if (
        m[0] !== p.emoji ||
        m[1] !== p.icons ||
        m[2] !== p.teamIcons?.choices ||
        m[3] !== p.teamIcons?.selectedIcon ||
        m[4] !== j ||
        m[5] !== v ||
        m[6] !== x ||
        m[7] !== I
      ) {
        if ("emoji" === v && null != p.emoji)
          i = (function ({ capability: e, query: t, recentEmojis: i, intl: a }) {
            let { getEmojiLabel: o, renderSuggestedEmoji: r } = e,
              n = t.trim().length > 0
            if (null != e.allowedEmojis) {
              let i = new Set((0, Z.searchBrowserEmojis)(t).map(({ emoji: e }) => e.replaceAll("\uFE0F", "")))
              return [
                {
                  id: "allowed",
                  heading: a.formatMessage(_.choices),
                  choices: e.allowedEmojis.flatMap((e) => {
                    let a = (0, Z.getBrowserEmoji)(e),
                      r = a?.name ?? e
                    return !n || i.has(e.replaceAll("\uFE0F", "")) || r.includes(t.trim().toLowerCase())
                      ? [{ kind: "emoji", value: e, metadata: { label: o?.(e) ?? r, categoryId: a?.category } }]
                      : []
                  }),
                },
              ]
            }
            if (n)
              return [
                {
                  id: "results",
                  heading: a.formatMessage(_.results),
                  choices: (0, Z.searchBrowserEmojis)(t).map((e) => ea(e, o)),
                },
              ]
            let l = i.flatMap((e) => (0, Z.getBrowserEmoji)(e) ?? []),
              s = Q()(l.length > 0 ? l : et, (e) => e.emoji).slice(0, 8)
            return [
              {
                id: "suggested",
                heading: ei(null == e.suggestedEmojis ? i : [], a),
                choices:
                  null == e.suggestedEmojis
                    ? s.map((e) => ea(e, o))
                    : e.suggestedEmojis.map((e) => {
                        let t = (0, Z.getBrowserEmoji)(e)
                        return {
                          kind: "emoji",
                          value: e,
                          metadata: { label: o?.(e) ?? t?.name ?? e, categoryId: t?.category },
                        }
                      }),
                renderChoice: null == r ? void 0 : (e) => r(e.value),
              },
              ...ee.map((e) => ({
                id: e.id,
                heading: a.formatMessage(e.heading),
                choices:
                  null == o
                    ? e.choices
                    : e.choices.map((e) => ({ ...e, metadata: { ...e.metadata, label: o(e.value) } })),
              })),
            ]
          })({ capability: p.emoji, query: x, recentEmojis: I, intl: j })
        else if ("teamIcon" === v) {
          let e
          ;(m[12] !== p.teamIcons?.choices
            ? ((e = p.teamIcons?.choices ?? []), (m[12] = p.teamIcons?.choices), (m[13] = e))
            : (e = m[13]),
            (i = (function ({ choices: e, query: t, intl: i }) {
              if (t.trim().length > 0) {
                let a = t
                  .trim()
                  .toLocaleLowerCase(i.locale)
                  .split(/[\s_-]+/)
                return [
                  {
                    id: "results",
                    heading: i.formatMessage({
                      id: "symbolPicker.teamIcons.search.results",
                      defaultMessage: "Search results",
                    }),
                    choices: e.filter((e) => {
                      let t = [e.value, e.metadata.label, ...e.metadata.keywords]
                        .join(" ")
                        .toLocaleLowerCase(i.locale)
                        .replace(/[_-]/g, " ")
                      return a.every((e) => t.includes(e))
                    }),
                  },
                ]
              }
              return er.flatMap((t) => {
                let a = e.filter((e) => e.metadata.categoryId === t.id)
                return 0 === a.length ? [] : [{ id: t.id, heading: i.formatMessage(t.label), choices: a }]
              })
            })({ choices: e, query: x, intl: j })))
        } else {
          let e, t
          ;(m[14] !== p.icons
            ? ((e = (e) => p.icons?.allowedIcons == null || p.icons.allowedIcons.includes(e.id)),
              (m[14] = p.icons),
              (m[15] = e))
            : (e = m[15]),
            m[16] !== p.icons?.color || m[17] !== j
              ? ((t = (e) => ({
                  kind: "icon",
                  value: e.id,
                  metadata: {
                    label: j.formatMessage(e.label),
                    categoryId: e.categoryId,
                    keywords: e.keywords,
                    color: p.icons?.color,
                  },
                })),
                (m[16] = p.icons?.color),
                (m[17] = j),
                (m[18] = t))
              : (t = m[18]),
            (i = [
              {
                id: "icons",
                heading: j.formatMessage({ id: "symbolPicker.icons.heading", defaultMessage: "Icons" }),
                choices: (0, eo.t)(x, j).filter(e).map(t),
              },
            ]))
        }
        if (((t = i.flatMap(es)), "emoji" === v)) s = p.emoji?.selectedEmojis
        else if ("teamIcon" === v) {
          let e,
            t = p.teamIcons?.selectedIcon
          ;(m[19] !== t ? ((e = null == t ? void 0 : [t]), (m[19] = t), (m[20] = e)) : (e = m[20]), (s = e))
        } else if (p.icons?.selectedIcon != null) {
          let e
          ;(m[21] !== p.icons.selectedIcon
            ? ((e = [p.icons.selectedIcon]), (m[21] = p.icons.selectedIcon), (m[22] = e))
            : (e = m[22]),
            (s = e))
        }
        ;((c = i.map(el)),
          (m[0] = p.emoji),
          (m[1] = p.icons),
          (m[2] = p.teamIcons?.choices),
          (m[3] = p.teamIcons?.selectedIcon),
          (m[4] = j),
          (m[5] = v),
          (m[6] = x),
          (m[7] = I),
          (m[8] = t),
          (m[9] = i),
          (m[10] = s),
          (m[11] = c))
      } else ((t = m[8]), (i = m[9]), (s = m[10]), (c = m[11]))
      let k = c
      m[23] !== w || m[24] !== b || m[25] !== y
        ? ((d = (e, t) => {
            w ||
              ("emoji" === e.kind && y.set(W, (t) => [e.value, ...t.filter((t) => t !== e.value)].slice(0, 16)),
              b({ ...e, source: t }))
          }),
          (m[23] = w),
          (m[24] = b),
          (m[25] = y),
          (m[26] = d))
        : (d = m[26])
      let C = d,
        M = i,
        A = s
      return (
        m[27] !== p.emoji?.suggestedEmojis || m[28] !== I
          ? ((u = p.emoji?.suggestedEmojis == null ? I : []),
            (m[27] = p.emoji?.suggestedEmojis),
            (m[28] = I),
            (m[29] = u))
          : (u = m[29]),
        m[30] !== j || m[31] !== u ? ((g = ei(u, j)), (m[30] = j), (m[31] = u), (m[32] = g)) : (g = m[32]),
        m[33] !== t || m[34] !== e || m[35] !== k || m[36] !== i || m[37] !== C || m[38] !== s || m[39] !== g
          ? ((f = (0, a.jsx)($, {
              ...e,
              sections: M,
              choices: t,
              sectionIds: k,
              selectedValues: A,
              suggestedLabel: g,
              onSelectSymbol: C,
            })),
            (m[33] = t),
            (m[34] = e),
            (m[35] = k),
            (m[36] = i),
            (m[37] = C),
            (m[38] = s),
            (m[39] = g),
            (m[40] = f))
          : (f = m[40]),
        f
      )
    }
    function el(e) {
      return e.id
    }
    function es(e) {
      return e.choices
    }
  },
  qlvd(e, t, i) {
    i.d(t, { t: () => s })
    var a = i("meUz"),
      o = i("H5Qk")
    let r = (0, o.YK)({
      "bar-chart": { id: "codex.projectAppearance.icon.option.bar_chart", defaultMessage: "Bar Chart" },
      book: { id: "codex.projectAppearance.icon.option.book", defaultMessage: "Book" },
      brain: { id: "codex.projectAppearance.icon.option.brain", defaultMessage: "Brain" },
      "currency-dollar": {
        id: "codex.projectAppearance.icon.option.currency_dollar",
        defaultMessage: "Currency Dollar",
      },
      customize: { id: "codex.projectAppearance.icon.option.customize", defaultMessage: "Customize" },
      "desk-globe": { id: "codex.projectAppearance.icon.option.desk_globe", defaultMessage: "Globe Spin" },
      dumbbell: { id: "codex.projectAppearance.icon.option.dumbbell", defaultMessage: "Dumbbell" },
      edit: { id: "codex.projectAppearance.icon.option.edit", defaultMessage: "Pencil" },
      flask: { id: "codex.projectAppearance.icon.option.flask", defaultMessage: "Flask" },
      folder: { id: "codex.projectAppearance.icon.option.folder", defaultMessage: "Folder" },
      function: { id: "codex.projectAppearance.icon.option.function", defaultMessage: "Code Brackets" },
      globe: { id: "codex.projectAppearance.icon.option.globe", defaultMessage: "Globe" },
      "graduation-cap": { id: "codex.projectAppearance.icon.option.graduation_cap", defaultMessage: "Graduation Cap" },
      health: { id: "codex.projectAppearance.icon.option.health", defaultMessage: "Health" },
      heart: { id: "codex.projectAppearance.icon.option.heart", defaultMessage: "Heart" },
      kettlebell: { id: "codex.projectAppearance.icon.option.kettlebell", defaultMessage: "Kettlebell" },
      logs: { id: "codex.projectAppearance.icon.option.logs", defaultMessage: "Logs" },
      lotus: { id: "codex.projectAppearance.icon.option.lotus", defaultMessage: "Lotus" },
      music: { id: "codex.projectAppearance.icon.option.music", defaultMessage: "Music" },
      palette: { id: "codex.projectAppearance.icon.option.palette", defaultMessage: "Palette" },
      paw: { id: "codex.projectAppearance.icon.option.paw", defaultMessage: "Paw" },
      plane: { id: "codex.projectAppearance.icon.option.plane", defaultMessage: "Plane" },
      plant: { id: "codex.projectAppearance.icon.option.plant", defaultMessage: "Plant" },
      popcorn: { id: "codex.projectAppearance.icon.option.popcorn", defaultMessage: "Popcorn" },
      scale: { id: "codex.projectAppearance.icon.option.scale", defaultMessage: "Balancing Scale" },
      stethoscope: { id: "codex.projectAppearance.icon.option.stethoscope", defaultMessage: "Stethoscope" },
      suitcase: { id: "codex.projectAppearance.icon.option.suitcase", defaultMessage: "Suitcase" },
      terminal: { id: "codex.projectAppearance.icon.option.terminal", defaultMessage: "Terminal" },
      wrench: { id: "codex.projectAppearance.icon.option.wrench", defaultMessage: "Wrench" },
      writing: { id: "codex.projectAppearance.icon.option.writing", defaultMessage: "Writing" },
    })
    ;((0, o.zR)({ id: "symbolPicker.icons.category.work", defaultMessage: "Work" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.learning", defaultMessage: "Learning" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.creative", defaultMessage: "Creative" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.wellbeing", defaultMessage: "Health and wellbeing" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.travel", defaultMessage: "Travel and places" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.nature", defaultMessage: "Nature" }))
    let n = {
        folder: { categoryId: "work", keywords: ["files", "documents", "organize", "project", "workspace"] },
        "currency-dollar": {
          categoryId: "work",
          keywords: ["money", "finance", "budget", "bank", "payment", "business"],
        },
        book: { categoryId: "learning", keywords: ["reading", "study", "education", "library", "literature"] },
        "graduation-cap": {
          categoryId: "learning",
          keywords: ["school", "university", "college", "education", "degree", "study"],
        },
        edit: { categoryId: "creative", keywords: ["pencil", "writing", "drawing", "draft", "notes"] },
        writing: { categoryId: "creative", keywords: ["pen", "author", "journal", "essay", "story", "draft"] },
        function: { categoryId: "work", keywords: ["developer", "code", "programming", "software", "math", "formula"] },
        terminal: { categoryId: "work", keywords: ["developer", "code", "command", "console", "shell", "computer"] },
        music: { categoryId: "creative", keywords: ["audio", "sound", "song", "playlist", "instrument"] },
        popcorn: { categoryId: "creative", keywords: ["movie", "film", "cinema", "entertainment", "snack"] },
        customize: { categoryId: "creative", keywords: ["design", "drawing", "art", "tools", "pens", "personalize"] },
        palette: { categoryId: "creative", keywords: ["paint", "color", "art", "design", "drawing"] },
        stethoscope: {
          categoryId: "wellbeing",
          keywords: ["doctor", "medical", "medicine", "hospital", "care", "health"],
        },
        health: { categoryId: "wellbeing", keywords: ["medical", "medicine", "emergency", "ambulance", "care"] },
        lotus: {
          categoryId: "wellbeing",
          keywords: ["meditation", "mindfulness", "yoga", "calm", "relax", "wellness"],
        },
        suitcase: { categoryId: "travel", keywords: ["vacation", "trip", "luggage", "packing", "holiday", "business"] },
        "bar-chart": {
          categoryId: "work",
          keywords: ["analytics", "data", "statistics", "report", "growth", "business"],
        },
        kettlebell: {
          categoryId: "wellbeing",
          keywords: ["fitness", "exercise", "gym", "workout", "strength", "weight"],
        },
        dumbbell: {
          categoryId: "wellbeing",
          keywords: ["fitness", "exercise", "gym", "workout", "strength", "weight"],
        },
        logs: { categoryId: "work", keywords: ["notebook", "journal", "records", "notes", "list", "tracking"] },
        scale: { categoryId: "work", keywords: ["law", "legal", "justice", "balance", "decision", "weight"] },
        "desk-globe": {
          categoryId: "travel",
          keywords: ["world", "earth", "geography", "map", "countries", "explore"],
        },
        plane: { categoryId: "travel", keywords: ["vacation", "flight", "airport", "trip", "holiday", "airplane"] },
        globe: { categoryId: "travel", keywords: ["world", "earth", "internet", "website", "global", "language"] },
        wrench: {
          categoryId: "work",
          keywords: ["tools", "repair", "build", "maintenance", "settings", "engineering"],
        },
        paw: { categoryId: "nature", keywords: ["pet", "animal", "dog", "cat", "wildlife"] },
        flask: { categoryId: "learning", keywords: ["science", "chemistry", "experiment", "laboratory", "research"] },
        brain: {
          categoryId: "learning",
          keywords: ["thinking", "idea", "knowledge", "intelligence", "psychology", "mind"],
        },
        heart: { categoryId: "wellbeing", keywords: ["love", "care", "favorite", "relationship", "emotion"] },
        plant: { categoryId: "nature", keywords: ["garden", "growth", "leaves", "environment", "ecology", "green"] },
      },
      l = a.K4r.map(function (e) {
        return { id: e, label: r[e], ...n[e] }
      })
    function s(e, t) {
      let i = c(e, t.locale)
      if (0 === i.length) return l
      let a = i.split(" ")
      return l
        .flatMap((e) => {
          let o = c(t.formatMessage(e.label), t.locale),
            r = c(e.id, t.locale)
          return a.every((t) => o.includes(t) || r.includes(t) || e.keywords.some((e) => e.includes(t)))
            ? [{ icon: e, score: +(o !== i && r !== i) }]
            : []
        })
        .sort((e, t) => e.score - t.score)
        .map(({ icon: e }) => e)
    }
    function c(e, t) {
      return e
        .trim()
        .toLocaleLowerCase(t)
        .replace(/[\s_-]+/g, " ")
    }
  },
  punB(e, t, i) {
    var a = i("alUj"),
      o = i("niyd"),
      r = i("on57"),
      n = i("VsZQ"),
      l = i("ygO2"),
      s = i("SVco"),
      c = i("H2L8")
    i.d(
      t,
      {},
      {
        L: function (e) {
          let t,
            i,
            d,
            u = (0, o.c)(13),
            {
              color: g,
              defaultSwatchColor: f,
              defaultSwatchLabel: m,
              disabled: y,
              groupAriaLabel: p,
              onColorChange: h,
            } = e,
            v = void 0 !== y && y,
            b = (0, n.A)()
          return (
            u[0] !== p || u[1] !== b
              ? ((t = p ?? b.formatMessage({ id: "symbolPicker.icons.colors", defaultMessage: "Icon colors" })),
                (u[0] = p),
                (u[1] = b),
                (u[2] = t))
              : (t = u[2]),
            u[3] !== g || u[4] !== f || u[5] !== m || u[6] !== v || u[7] !== b || u[8] !== h
              ? ((i = s.K.map((e) =>
                  (0, a.jsx)(
                    l.$,
                    {
                      color: g === e ? "secondary" : "ghost",
                      size: "iconCircle",
                      radius: "full",
                      disabled: v,
                      "aria-label":
                        "black" === e && null != m
                          ? m
                          : b.formatMessage(
                              {
                                id: "codex.projectAppearance.color.option.aria_label",
                                defaultMessage: "Use {colorName}",
                              },
                              { colorName: (0, s.E)(b, e) },
                            ),
                      "aria-pressed": g === e,
                      onClick: () => h(e),
                      children: (0, a.jsx)("span", {
                        className: (0, r.A)(
                          "size-6 rounded-full",
                          "black" === e && null != f ? void 0 : c.Fi[e].swatchClassName,
                        ),
                        style: "black" === e && null != f ? { backgroundColor: f } : void 0,
                        "aria-hidden": !0,
                      }),
                    },
                    e,
                  ),
                )),
                (u[3] = g),
                (u[4] = f),
                (u[5] = m),
                (u[6] = v),
                (u[7] = b),
                (u[8] = h),
                (u[9] = i))
              : (i = u[9]),
            u[10] !== t || u[11] !== i
              ? ((d = (0, a.jsx)("div", {
                  className: "flex items-center justify-between gap-1 select-none",
                  role: "group",
                  "aria-label": t,
                  children: i,
                })),
                (u[10] = t),
                (u[11] = i),
                (u[12] = d))
              : (d = u[12]),
            d
          )
        },
      },
    )
  },
  SZsL(e, t, i) {
    var a = i("hrUs"),
      o = i("VDGE")
    i.d(
      t,
      {},
      {
        D: async function ({ fileId: e, serverConversationId: t, signal: i }) {
          i?.throwIfAborted()
          let r = await (0, a.fG)(e, { checkContextScopesForConversationId: t, downloadIntent: !1 })
          return (
            i?.throwIfAborted(),
            (await o._n.getInstance().fetch(r.downloadUrl, { headers: r.requestHeaders, signal: i })).text()
          )
        },
      },
    )
  },
  Cbi4(e, t, i) {
    i.d(t, { J: () => y })
    var a = i("alUj"),
      o = i("niyd"),
      r = i("fo2r"),
      n = i("VsZQ"),
      l = i("Uokk"),
      s = i("NSb9"),
      c = i("JIxO"),
      d = i("plo1"),
      u = i("ygO2"),
      g = i("RNul")
    function f() {
      let e,
        t = (0, o.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsxs)("div", {
              role: "status",
              className: "flex items-center gap-2 p-3 text-sm text-secondary select-none",
              children: [
                (0, a.jsx)(g.y, { className: "icon-xs" }),
                (0, a.jsx)(l.A, { id: "codex.writingBlock.history.loading", defaultMessage: "Loading\u2026" }),
              ],
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function m(e) {
      let t,
        i,
        r,
        n,
        s = (0, o.c)(9),
        { children: c, loading: d, onRetry: g } = e
      return (
        s[0] !== c
          ? ((t = (0, a.jsx)("span", { className: "text-sm text-secondary", children: c })), (s[0] = c), (s[1] = t))
          : (t = s[1]),
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(l.A, { id: "codex.writingBlock.history.retry", defaultMessage: "Try again" })), (s[2] = i))
          : (i = s[2]),
        s[3] !== d || s[4] !== g
          ? ((r = (0, a.jsx)(u.$, { color: "secondary", loading: d, size: "compact", onClick: g, children: i })),
            (s[3] = d),
            (s[4] = g),
            (s[5] = r))
          : (r = s[5]),
        s[6] !== t || s[7] !== r
          ? ((n = (0, a.jsxs)("div", {
              role: "alert",
              className: "flex items-center justify-between gap-3 p-3 select-none",
              children: [t, r],
            })),
            (s[6] = t),
            (s[7] = r),
            (s[8] = n))
          : (n = s[8]),
        n
      )
    }
    function y(e) {
      let t,
        i,
        c,
        u,
        g = (0, o.c)(18),
        { serverConversationId: y, version: h } = e,
        v = (0, n.A)()
      g[0] !== y || g[1] !== h.file_id
        ? ((t = { fileId: h.file_id, serverConversationId: y }), (g[0] = y), (g[1] = h.file_id), (g[2] = t))
        : (t = g[2])
      let { data: b, isError: x, isPending: w, refetch: j } = (0, r._U)(d._, t)
      if (w) {
        let e
        return (
          g[3] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(f, {})), (g[3] = e)) : (e = g[3]),
          e
        )
      }
      if (x) {
        let e, t, i
        return (
          g[4] !== j ? ((e = () => void j()), (g[4] = j), (g[5] = e)) : (e = g[5]),
          g[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(l.A, {
                id: "codex.writingBlock.history.previewError",
                defaultMessage: "Could not load this version",
              })),
              (g[6] = t))
            : (t = g[6]),
          g[7] !== e ? ((i = (0, a.jsx)(m, { onRetry: e, children: t })), (g[7] = e), (g[8] = i)) : (i = g[8]),
          i
        )
      }
      g[9] !== v || g[10] !== h.version_number
        ? ((i = v.formatMessage(
            { id: "codex.writingBlock.history.previewLabel", defaultMessage: "Version {version} preview" },
            { version: h.version_number },
          )),
          (g[9] = v),
          (g[10] = h.version_number),
          (g[11] = i))
        : (i = g[11])
      let I = `history:${h.file_id}`
      return (
        g[12] !== b || g[13] !== I
          ? ((c = (0, a.jsx)(s.i, {
              content: b,
              editorKey: I,
              emailMetadata: void 0,
              isEditable: !1,
              hideFormatToolbar: !0,
              hideSlashMenu: !0,
              renderFrame: p,
              testId: "writing-block-version-preview",
              title: void 0,
              variant: "document",
            })),
            (g[12] = b),
            (g[13] = I),
            (g[14] = c))
          : (c = g[14]),
        g[15] !== i || g[16] !== c
          ? ((u = (0, a.jsx)("section", { "aria-label": i, children: c })), (g[15] = i), (g[16] = c), (g[17] = u))
          : (u = g[17]),
        u
      )
    }
    function p(e) {
      let { children: t } = e
      return (0, a.jsx)(c.$f, {
        className: "mx-auto w-full max-w-(--thread-content-max-width) px-toolbar py-8 [--wb-editor-page-top-inset:0px]",
        children: t,
      })
    }
  },
  plo1(e, t, i) {
    var a = i("ianF"),
      o = i("fo2r"),
      r = i("Kwur"),
      n = i("yGJW"),
      l = i("OWtl"),
      s = i("rvFo"),
      c = i("SZsL")
    let d = (0, o.N3)(
        l.u,
        ({ libraryFileId: e, requestedVersionNumber: t, serverConversationId: i }, { scope: o }) => ({
          initialPageParam: "",
          getNextPageParam: (e, t, i) => e.cursor ?? void 0,
          queryFn: async ({ pageParam: i, signal: l }) => {
            let s = async (t, i) => {
                try {
                  let a = await r.Request.safeGet("/files/library/files/{library_file_id}/versions", {
                    parameters: { path: { library_file_id: e }, query: { cursor: t || void 0, limit: i } },
                    signal: l,
                  })
                  return (
                    l.throwIfAborted(),
                    o.get(n.YV).trackCounter("CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOAD_SUCCEEDED"),
                    a.items.length > 0 &&
                      o
                        .get(n.YV)
                        .trackCounter("CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOADED_ITEMS", a.items.length),
                    a
                  )
                } catch (e) {
                  throw (
                    l.aborted ||
                      e instanceof a.cc ||
                      (e instanceof Error && "AbortError" === e.name) ||
                      o.get(n.YV).trackCounter("CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOAD_FAILED"),
                    e
                  )
                }
              },
              c = await s(i, 20)
            if ("" !== i) return c
            let d = [...c.items],
              u = c.cursor
            for (; null != t && null != u && !d.some((e) => e.version_number === t);) {
              l.throwIfAborted()
              let e = await s(u, 100)
              ;(d.push(...e.items), (u = e.cursor))
            }
            return { items: d, cursor: u }
          },
          queryKey: ["writing-block-library-history", e, t, i],
          refetchOnWindowFocus: !1,
          retry: !1,
          staleTime: 0,
        }),
      ),
      u = (0, o.vU)(l.u, ({ fileId: e, serverConversationId: t }) => ({
        queryFn: ({ signal: i }) => (0, c.D)({ fileId: e, serverConversationId: t, signal: i }),
        queryKey: ["writing-block-library-version-content", e, t],
        retry: !1,
        staleTime: s.D.INFINITE,
      }))
    i.d(t, {}, { $: d, _: u })
  },
  W9jG(e, t, i) {
    let a = (0, i("xvF4").a)({
      name: "car-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.808105, y: 2.474609, width: 14.732422, height: 11.050781 },
        visualBounds: { x: 0.808105, y: 2.474609, width: 14.732422, height: 11.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.808105, y: 2.474609, width: 14.732422, height: 11.050781 },
        center: { x: 8.174316, y: 8 },
        insets: { top: 2.474609, right: 0.459473, bottom: 2.47461, left: 0.808105 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.174316, y: 8 }, foreground: { x: 8.174316, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.3375 2.475c0.3625 0 0.7125 0.05 1.025 0.2125 0.25 0.125 0.4375 0.2875 0.6125 0.5l0.15 0.225 0.0125 0.0125 0 0.0125 1.65 2.975c0.0125 0.025 0.025 0.0375 0.0375 0.0625h0.2125c0.8 0 1.5125 0.5125 1.7625 1.2625l0.6375 1.8875c0.075 0.1875 0.1 0.3875 0.1 0.6v0.1125c0 1.025-0.825 1.85-1.85 1.85-0.3375 0.7875-1.1125 1.3375-2.025 1.3375-0.9 0-1.675-0.55-2.0125-1.3375h-3.3c-0.3375 0.7875-1.1125 1.3375-2.0125 1.3375-0.925 0-1.7125-0.5625-2.0375-1.375-0.85-0.1625-1.4875-0.9125-1.4875-1.8125v-2c0-0.975 0.75-1.775 1.7-1.85l0.925-2.575c0.15-0.4 0.3875-0.7625 0.75-1.0375 0.3625-0.2625 0.8-0.4 1.3125-0.4h3.8375zM4.3375 10.1875c-0.6375 0-1.15 0.5125-1.15 1.15 0 0.625 0.5125 1.1375 1.15 1.1375 0.625 0 1.1375-0.5125 1.1375-1.1375 0-0.6375-0.5125-1.15-1.1375-1.15zM11.6625 10.1875c-0.625 0-1.1375 0.5125-1.1375 1.15 0 0.625 0.5125 1.1375 1.1375 1.1375 0.6375 0 1.15-0.5125 1.15-1.1375 0-0.6375-0.5125-1.15-1.15-1.15zM2.6625 7.525c-0.4375 0-0.8 0.3625-0.8 0.8125v2c0 0.25 0.125 0.4875 0.3125 0.6375 0.175-1.0375 1.075-1.8375 2.1625-1.8375 1.1375 0 2.0875 0.8875 2.175 2h2.975c0.1-1.1125 1.0375-2 2.175-2 1.15 0 2.075 0.875 2.1875 1.9875 0.3625-0.075 0.6375-0.4 0.6375-0.7875v-0.1125c0-0.0875-0.0125-0.1875-0.0375-0.2625l-0.6375-1.8875c-0.1125-0.325-0.425-0.55-0.775-0.55h-10.375zM5.5 3.525c-0.3125 0-0.5375 0.0875-0.6875 0.2-0.1625 0.1125-0.2875 0.3-0.3875 0.55l-0.8 2.2h2.5375c-0.0125-0.05-0.025-0.0875-0.025-0.1375v-2.675c0-0.05 0.0125-0.0875 0.025-0.1375h-0.6625zM7.175 3.525c0.0125 0.05 0.0125 0.0875 0.0125 0.1375v2.675c0 0.05 0 0.0875-0.0125 0.1375h4.45l-1.4-2.5125c-0.1125-0.1875-0.225-0.2875-0.325-0.3375-0.125-0.0625-0.2875-0.1-0.5625-0.1h-2.1625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { S: a })
  },
  R3ks(e, t, i) {
    let a = (0, i("xvF4").a)({
      name: "emoji-face-smile-mouth-light-16",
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
        '<path d="M10.25 9.7375c0.1875-0.2125 0.525-0.25 0.75-0.0625 0.2125 0.1875 0.25 0.5125 0.0625 0.7375-0.725 0.875-1.825 1.4375-3.0625 1.4375-1.2375 0-2.3375-0.5625-3.0625-1.4375-0.1875-0.225-0.15-0.55 0.0625-0.7375 0.225-0.1875 0.5625-0.15 0.75 0.0625 0.5375 0.65 1.3375 1.0625 2.25 1.0625 0.9125 0 1.7125-0.4125 2.25-1.0625z" fill="currentColor"/> <path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 2.525c-3.025 0-5.475 2.45-5.475 5.475 0 3.025 2.45 5.475 5.475 5.475 3.025 0 5.475-2.45 5.475-5.475 0-3.025-2.45-5.475-5.475-5.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { U: a })
  },
  IoBG(e, t, i) {
    let a = (0, i("xvF4").a)({
      name: "lightbulb-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.14209, y: 1.308594, width: 9.716797, height: 13.382813 },
        visualBounds: { x: 3.14209, y: 1.308594, width: 9.716797, height: 13.382813 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.14209, y: 1.308594, width: 9.716797, height: 13.382813 },
        center: { x: 8.000488, y: 8.000001 },
        insets: { top: 1.308594, right: 3.141113, bottom: 1.308593, left: 3.14209 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000488, y: 8.000001 }, foreground: { x: 8.000488, y: 8.000001 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.3125c1.275 0 2.4875 0.4125 3.3875 1.2125 0.9125 0.8125 1.475 2 1.475 3.475 0 1.4875-0.5625 2.5-1.0875 3.325-0.2625 0.4125-0.4875 0.75-0.6625 1.0875-0.1625 0.325-0.25 0.6125-0.25 0.925v0.6625c0 0.8125-0.3125 1.5-0.85 1.975-0.525 0.475-1.2375 0.7125-2.0125 0.7125-0.775 0-1.4875-0.2375-2.0125-0.7125-0.5375-0.475-0.85-1.1625-0.85-1.975v-0.6625c0-0.3125-0.0875-0.6-0.25-0.925-0.175-0.3375-0.4-0.675-0.6625-1.0875-0.525-0.825-1.0875-1.8375-1.0875-3.325 0-1.475 0.5625-2.6625 1.475-3.475 0.9-0.8 2.1125-1.2125 3.3875-1.2125zM6.1875 11.6875v0.3125c0 0.525 0.2 0.925 0.5 1.1875 0.3 0.275 0.75 0.45 1.3125 0.45 0.5625 0 1.0125-0.175 1.3125-0.45 0.3-0.2625 0.5-0.6625 0.5-1.1875v-0.3125h-3.625zM8 2.3625c-1.0625 0-2.0125 0.3375-2.6875 0.95-0.675 0.6-1.125 1.5-1.125 2.6875 0 1.1875 0.4375 2 0.925 2.7625 0.2375 0.375 0.5125 0.775 0.7125 1.175 0.1125 0.225 0.2125 0.45 0.275 0.7h3.8c0.075-0.25 0.1625-0.475 0.275-0.7 0.2-0.4 0.475-0.8 0.7125-1.175 0.4875-0.7625 0.925-1.575 0.925-2.7625 0-1.1875-0.45-2.0875-1.125-2.6875-0.675-0.6125-1.625-0.95-2.6875-0.95z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { F: a })
  },
  o7Wo(e, t, i) {
    let a = (0, i("xvF4").a)({
      name: "wine-and-cloche-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.361694, y: 1.662109, width: 15.276367, height: 13.15918 },
        visualBounds: { x: 0.361694, y: 1.662109, width: 15.276367, height: 13.15918 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.361694, y: 1.662109, width: 15.276367, height: 13.15918 },
        center: { x: 7.999878, y: 8.241699 },
        insets: { top: 1.662109, right: 0.361939, bottom: 1.178711, left: 0.361694 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999878, y: 8.241699 }, foreground: { x: 7.999878, y: 8.241699 } },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M7.725 1.6625c0.2875 0 0.525 0.2375 0.525 0.525v0.95c1.975 0.1625 3.6875 1.225 4.75 2.7625 0.0375 0.05 0.0625 0.1 0.075 0.15h0.6875c0.325 0 0.6375 0.15 0.8375 0.425 0.6375 0.925 1.0375 1.975 1.0375 3.025 0 0.7375-0.2375 1.4875-0.7625 2.0625-0.4125 0.475-1.0125 0.8125-1.75 0.925v1.2875h1.1875c0.2875 0 0.525 0.225 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-3.175c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.3 0.2375-0.525 0.525-0.525h0.9375v-0.5625h-9.8625c-1.025 0-1.85-0.825-1.85-1.85 0-0.7 0.3875-1.3125 0.9625-1.625-0.0125-0.05-0.025-0.1-0.025-0.15 0-3.3875 2.6-6.175 5.9-6.45v-0.95c0-0.2875 0.2375-0.525 0.525-0.525zM2.2125 10.55c-0.4375 0-0.8 0.3625-0.8 0.8125 0 0.4375 0.3625 0.8 0.8 0.8h8.8875c-0.3-0.15-0.55-0.3625-0.7625-0.6-0.275-0.3-0.4625-0.6375-0.5875-1.0125h-7.5375zM11.4625 7.1c-0.5375 0.7875-0.8375 1.625-0.8375 2.4 0 0.5125 0.175 1 0.4875 1.3625 0.3125 0.35 0.8 0.6125 1.5 0.6125 0.6875 0 1.175-0.2625 1.4875-0.6125 0.3125-0.3625 0.4875-0.85 0.4875-1.3625 0-0.775-0.3-1.6125-0.8375-2.4h-2.2875zM7.725 4.175c-2.9375 0-5.325 2.375-5.375 5.325h7.225v0c0-1.05 0.4-2.1 1.05-3.025l0.075-0.1c0.1875-0.2125 0.4625-0.325 0.75-0.325h0.35c-0.9875-1.15-2.45-1.875-4.075-1.875z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { W: a })
  },
}
//# sourceMappingURL=775570.483c485094.js.map
