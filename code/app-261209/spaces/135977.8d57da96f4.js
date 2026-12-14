export const __rspack_esm_ids = [135977]
export const __webpack_modules__ = {
  I2MU(e, t, n) {
    var r = n("yrNX"),
      s = n("kK7d")
    n.d(
      t,
      {},
      {
        y: async function ({ pageId: e, checkpointId: t, streamKind: n, signal: a }) {
          for (let o = 0; o < 2; o += 1) {
            a.throwIfAborted()
            let i = await s.CodexRequest.safeGet("/pages/{page_id}/versions/{checkpoint_id}/checkpoint-bootstrap", {
              parameters: {
                path: { page_id: e, checkpoint_id: t },
                query: { stream_kind: n, prefer_lite_checkpoint: !0 },
              },
              signal: a,
            })
            if (i.page_id !== e || i.checkpoint?.checkpoint_id !== t)
              throw Error("The requested Page checkpoint is unavailable")
            let l = await (0, r.readPageCheckpointBootstrap)(i, a, o > 0, n)
            a.throwIfAborted()
            let c = null == l ? void 0 : (0, r.getVerifiedPageCheckpoint)(l)
            if (null != c) return c.update
            if (Date.parse(i.checkpoint.expires_at) > Date.now()) break
          }
          throw Error("The Page checkpoint could not be verified")
        },
      },
    )
  },
  LoQl(e, t, n) {
    var r = n("alUj"),
      s = n("niyd"),
      a = n("JyQW"),
      o = n("i5ac"),
      i = n.n(o),
      l = n("fo2r"),
      c = n("AApV"),
      d = n("Uokk"),
      u = n("Yn57"),
      p = n("ygO2"),
      h = n("RbH1"),
      m = n("rTPf"),
      g = n("uAks")
    function f(e) {
      return JSON.stringify([e.actor_type, e.account_user_id, "agent" === e.actor_type && "o" === e.agent_kind])
    }
    function x(e) {
      let t,
        n,
        a,
        o = (0, s.c)(26),
        { actor: i, names: c, compact: p } = e,
        f = (0, l._U)(m.ik, i.account_user_id ?? "")
      if (o[0] !== i.account_user_id || o[1] !== f || o[2] !== c) {
        let e = null == i.account_user_id ? null : c.get(i.account_user_id)
        ;((t = e?.trim() && e !== i.account_user_id ? e : f),
          (o[0] = i.account_user_id),
          (o[1] = f),
          (o[2] = c),
          (o[3] = t))
      } else t = o[3]
      let x = t
      if ("agent" === i.actor_type && "o" === i.agent_kind) {
        let e, t, n
        o[4] !== x ? ((e = x?.trim().split(/\s+/u)[0]), (o[4] = x), (o[5] = e)) : (e = o[5])
        let s = e
        return (
          o[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, r.jsx)("img", {
                className: "block size-4 shrink-0 object-contain",
                alt: "",
                "aria-hidden": !0,
                draggable: !1,
                src: u,
              })),
              (o[6] = t))
            : (t = o[6]),
          o[7] !== p || o[8] !== s || o[9] !== x
            ? ((n = (0, r.jsxs)("span", {
                className: "inline-flex max-w-full items-center gap-1",
                children: [
                  t,
                  (0, r.jsx)("span", {
                    className: "truncate",
                    children: p
                      ? (0, r.jsx)(g._, { ownerName: x ?? void 0 })
                      : (0, r.jsx)(d.A, {
                          id: "codex.page.versions.editedByDot.productName",
                          defaultMessage: "Edited by {hasOwner, select, true {{name}\u2019s {dot}} other {a {dot}}}",
                          values: { hasOwner: !!s, name: s, dot: "dot" },
                        }),
                  }),
                ],
              })),
              (o[7] = p),
              (o[8] = s),
              (o[9] = x),
              (o[10] = n))
            : (n = o[10]),
          n
        )
      }
      if (p) {
        let e, t
        if ("agent" === i.actor_type && null != x) {
          let e
          return (
            o[11] !== x
              ? ((e = (0, r.jsx)(d.A, { ...h.P.authorizedAgent, values: { name: x } })), (o[11] = x), (o[12] = e))
              : (e = o[12]),
            e
          )
        }
        return (
          o[13] !== i.actor_type || o[14] !== x
            ? ((e =
                "user" === i.actor_type && null != x
                  ? x
                  : (0, r.jsx)(d.A, { ...h.P.actor, values: { type: i.actor_type } })),
              (o[13] = i.actor_type),
              (o[14] = x),
              (o[15] = e))
            : (e = o[15]),
          o[16] !== e ? ((t = (0, r.jsx)(r.Fragment, { children: e })), (o[16] = e), (o[17] = t)) : (t = o[17]),
          t
        )
      }
      if ("user" === i.actor_type && null != x) {
        let e
        ;(o[18] !== x
          ? ((e = (0, r.jsx)(d.A, {
              id: "codex.page.versions.editedByPerson",
              defaultMessage: "Edited by {name}",
              values: { name: x },
            })),
            (o[18] = x),
            (o[19] = e))
          : (e = o[19]),
          (n = e))
      } else if ("agent" === i.actor_type && null != x) {
        let e
        ;(o[20] !== x
          ? ((e = (0, r.jsx)(d.A, {
              id: "codex.page.versions.editedByAuthorizedAgent",
              defaultMessage: "Edited by {name}\u2019s ChatGPT",
              values: { name: x },
            })),
            (o[20] = x),
            (o[21] = e))
          : (e = o[21]),
          (n = e))
      } else {
        let e
        ;(o[22] !== i.actor_type
          ? ((e = (0, r.jsx)(d.A, {
              id: "codex.page.versions.editedByActor",
              defaultMessage:
                "{type, select, agent {Edited by ChatGPT} system {Edited by System} user {Edited by a collaborator} other {Edited by another contributor}}",
              values: { type: i.actor_type },
            })),
            (o[22] = i.actor_type),
            (o[23] = e))
          : (e = o[23]),
          (n = e))
      }
      return (o[24] !== n ? ((a = (0, r.jsx)(r.Fragment, { children: n })), (o[24] = n), (o[25] = a)) : (a = o[25]), a)
    }
    n.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            n,
            o,
            l,
            u,
            h = (0, s.c)(41),
            { summary: m, names: g, current: v, compact: y } = e,
            b = void 0 !== v && v,
            j = void 0 !== y && y,
            [_, k] = (0, c.useState)(!1),
            w = m?.editor_summary_version === 1
          if (h[0] !== j || h[1] !== _ || h[2] !== w || h[3] !== g || h[4] !== m) {
            if (((t = w ? i()(m.actor_summaries, f) : []), w))
              if (0 === t.length) {
                let e
                ;(h[8] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)("span", {
                      children: (0, r.jsx)(d.A, {
                        id: "codex.page.versions.editorsEmpty",
                        defaultMessage: "No recorded editors",
                      }),
                    })),
                    (h[8] = e))
                  : (e = h[8]),
                  (n = e))
              } else {
                let e
                ;(h[9] !== g
                  ? ((e = (e) =>
                      (0, r.jsx)(
                        "span",
                        { children: (0, r.jsx)(x, { actor: e, names: g, compact: !1 }) },
                        JSON.stringify([
                          e.actor_type,
                          e.account_user_id,
                          "agent" === e.actor_type && "o" === e.agent_kind,
                        ]),
                      )),
                    (h[9] = g),
                    (h[10] = e))
                  : (e = h[10]),
                  (n = (j || _ ? t : t.slice(0, 3)).map(e)))
              }
            else {
              let e
              ;(h[7] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, r.jsx)("span", {
                    children: (0, r.jsx)(d.A, {
                      id: "codex.page.versions.editorsUnknown",
                      defaultMessage: "Editor details unavailable",
                    }),
                  })),
                  (h[7] = e))
                : (e = h[7]),
                (n = e))
            }
            ;((h[0] = j), (h[1] = _), (h[2] = w), (h[3] = g), (h[4] = m), (h[5] = t), (h[6] = n))
          } else ((t = h[5]), (n = h[6]))
          h[11] !== b
            ? ((o = b
                ? (0, r.jsx)("span", {
                    children: (0, r.jsx)(d.A, {
                      id: "codex.page.versions.currentEditors",
                      defaultMessage: "Recorded editors since last saved checkpoint",
                    }),
                  })
                : null),
              (h[11] = b),
              (h[12] = o))
            : (o = h[12])
          let M = o
          if (j) {
            let e, s, o, i, l, c, u
            h[13] !== n || h[14] !== M
              ? ((e = (0, r.jsxs)("span", { className: "flex flex-col items-start gap-1", children: [M, n] })),
                (h[13] = n),
                (h[14] = M),
                (h[15] = e))
              : (e = h[15])
            let p = e
            if (0 === t.length) {
              let e
              return (
                h[16] !== p
                  ? ((e = (0, r.jsx)("span", { className: "sr-only", children: p })), (h[16] = p), (h[17] = e))
                  : (e = h[17]),
                e
              )
            }
            return (
              h[18] !== t[0] || h[19] !== g
                ? ((s = null != t[0] ? (0, r.jsx)(x, { actor: t[0], names: g, compact: !0 }) : null),
                  (h[18] = t[0]),
                  (h[19] = g),
                  (h[20] = s))
                : (s = h[20]),
              h[21] !== s
                ? ((o = (0, r.jsx)("span", { "aria-hidden": !0, className: "truncate", children: s })),
                  (h[21] = s),
                  (h[22] = o))
                : (o = h[22]),
              h[23] !== t.length
                ? ((i =
                    t.length > 1
                      ? (0, r.jsx)("span", {
                          "aria-hidden": !0,
                          className: "shrink-0",
                          children: (0, r.jsx)(d.A, {
                            id: "codex.page.versions.additionalEditorsCompact",
                            defaultMessage: "+{count}",
                            values: { count: t.length - 1 },
                          }),
                        })
                      : null),
                  (h[23] = t.length),
                  (h[24] = i))
                : (i = h[24]),
              h[25] !== p
                ? ((l = (0, r.jsx)("span", { className: "sr-only", children: p })), (h[25] = p), (h[26] = l))
                : (l = h[26]),
              h[27] !== o || h[28] !== i || h[29] !== l
                ? ((c = (0, r.jsxs)("span", {
                    className:
                      "pointer-events-auto inline-flex max-w-32 min-w-0 items-center gap-1 text-xs text-codex-description",
                    children: [o, i, l],
                  })),
                  (h[27] = o),
                  (h[28] = i),
                  (h[29] = l),
                  (h[30] = c))
                : (c = h[30]),
              h[31] !== p || h[32] !== c
                ? ((u = (0, r.jsx)(a.m, { content: p, children: c })), (h[31] = p), (h[32] = c), (h[33] = u))
                : (u = h[33]),
              u
            )
          }
          return (
            h[34] !== t.length || h[35] !== _
              ? ((l =
                  t.length > 3
                    ? (0, r.jsx)(p.$, {
                        className: "pointer-events-auto",
                        size: "compact",
                        color: "ghost",
                        onClick: () => k(!_),
                        children: _
                          ? (0, r.jsx)(d.A, {
                              id: "codex.page.versions.fewerEditors",
                              defaultMessage: "Show fewer editors",
                            })
                          : (0, r.jsx)(d.A, {
                              id: "codex.page.versions.moreEditors",
                              defaultMessage: "Show {count} more {count, plural, one {editor} other {editors}}",
                              values: { count: t.length - 3 },
                            }),
                      })
                    : null),
                (h[34] = t.length),
                (h[35] = _),
                (h[36] = l))
              : (l = h[36]),
            h[37] !== n || h[38] !== M || h[39] !== l
              ? ((u = (0, r.jsxs)("span", {
                  className: "flex flex-col items-start gap-1 text-sm text-codex-description",
                  children: [M, n, l],
                })),
                (h[37] = n),
                (h[38] = M),
                (h[39] = l),
                (h[40] = u))
              : (u = h[40]),
            u
          )
        },
      },
    )
  },
  dN6A(e, t, n) {
    var r = n("alUj"),
      s = n("niyd"),
      a = n("fo2r"),
      o = n("AApV"),
      i = n("ho10"),
      l = n("H5Qk"),
      c = n("VsZQ"),
      d = n("Uokk"),
      u = n("eKNk"),
      p = n("ygO2"),
      h = n("fUne"),
      m = n("mUDD"),
      g = n("mNPx"),
      f = n("NraH"),
      x = n("yGJW"),
      v = n("OWtl"),
      y = n("I2MU")
    let b = (0, l.YK)({
      unsupported: {
        id: "codex.page.versions.restore.unsupported",
        defaultMessage: "This version includes changes that can\u2019t be restored. Choose another version",
      },
      limit_exceeded: {
        id: "codex.page.versions.restore.limitExceeded",
        defaultMessage: "This version is too large to restore in one edit. Choose another version",
      },
      live_changed: {
        id: "codex.dashboard.versions.restore.liveChanged",
        defaultMessage: "The dashboard changed during restore. Review the latest edits before restoring this version.",
      },
      unavailable: {
        id: "codex.page.versions.restore.error",
        defaultMessage: "Could not restore this version. Check your connection and editing access, then try again",
      },
    })
    function j(e) {
      return e.stopPropagation()
    }
    n.d(
      t,
      {},
      {
        S: function (e) {
          let t,
            n,
            l,
            _,
            k,
            w,
            M,
            S,
            A,
            C,
            I,
            N,
            E,
            D,
            T,
            L,
            P,
            $,
            R,
            q,
            O,
            V,
            K,
            F,
            U = (0, s.c)(74),
            {
              pageId: z,
              realtimeSession: H,
              documentType: B,
              visible: Y,
              streamKind: G,
              version: J,
              ready: Z,
              restoringCheckpointId: W,
              signal: Q,
              onRestore: X,
              onRestored: ee,
            } = e,
            et = void 0 === B ? "page" : B,
            en = (0, a.gh)(v.u),
            er = (0, c.A)()
          U[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, r.jsx)(d.A, { id: "codex.page.versions.restore.confirm", defaultMessage: "Restore version" })),
              (U[0] = t))
            : (t = U[0])
          let es = t
          U[1] !== er || U[2] !== J.created_at
            ? ((n = (e) => er.formatDate(J.created_at, { dateStyle: e, timeStyle: "medium" })),
              (U[1] = er),
              (U[2] = J.created_at),
              (U[3] = n))
            : (n = U[3])
          let ea = n
          U[4] !== ea || U[5] !== er
            ? ((l = er.formatMessage(
                { id: "codex.page.versions.restore.target", defaultMessage: "Restore version from {date}" },
                { date: ea("medium") },
              )),
              (U[4] = ea),
              (U[5] = er),
              (U[6] = l))
            : (l = U[6])
          let eo = l
          U[7] !== er
            ? ((_ = er.formatMessage({ id: "codex.page.versions.restore.open", defaultMessage: "Restore" })),
              (U[7] = er),
              (U[8] = _))
            : (_ = U[8])
          let ei = _
          U[9] !== er
            ? ((k = er.formatMessage({
                id: "codex.page.versions.restore.pending",
                defaultMessage: "Restoring version\u2026",
              })),
              (U[9] = er),
              (U[10] = k))
            : (k = U[10])
          let el = k,
            [ec, ed] = (0, o.useState)(),
            eu = "saving" === ec || W === J.checkpoint_id,
            ep = null != ec && !eu,
            eh = "object" == typeof ec ? ec : null,
            em = eh?.result ?? null,
            eg = null == em || "unavailable" === em,
            ef = (0, o.useRef)(null)
          ;(U[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((w = () => () => ef.current?.abort()), (M = []), (U[11] = w), (U[12] = M))
            : ((w = U[11]), (M = U[12])),
            (0, o.useEffect)(w, M),
            U[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((S = (e) => {
                  ;(ef.current?.abort(), (ef.current = null), ed(e ? "confirm" : void 0))
                }),
                (U[13] = S))
              : (S = U[13]))
          let ex = S
          U[14] === Symbol.for("react.memo_cache_sentinel") ? ((A = () => ex(!1)), (U[14] = A)) : (A = U[14])
          let ev = A
          U[15] !== eg ||
          U[16] !== et ||
          U[17] !== X ||
          U[18] !== ee ||
          U[19] !== z ||
          U[20] !== en ||
          U[21] !== Q ||
          U[22] !== G ||
          U[23] !== J.checkpoint_id
            ? ((C = async (e) => {
                if ((e.preventDefault(), !eg || null != ef.current || Q.aborted)) return
                let t = new AbortController()
                ef.current = t
                let n = AbortSignal.any([Q, t.signal]),
                  r = (0, u.l)(en, "version_restore", { stream_kind: G }, n),
                  s = "confirm"
                ed("preparing")
                try {
                  let e = await (0, y.y)({ pageId: z, checkpointId: J.checkpoint_id, streamKind: G, signal: n })
                  ;(n.throwIfAborted(), "dashboard" === et && (0, i.flushSync)(() => ed("saving")))
                  let t = await X(e, n)
                  ;(n.throwIfAborted(),
                    r("live_changed" === t ? "canceled" : t),
                    "restored" === t ? (ee(), (s = "dashboard" === et ? void 0 : "confirm")) : (s = { result: t }))
                } catch (e) {
                  ;(r(n.aborted ? "canceled" : "failure"),
                    n.aborted ||
                      ((0, g.ZD)(en.get(x.YV), "pages.version.restore", e), (s = { result: "unavailable", cause: e })))
                }
                ef.current === t && ((ef.current = null), ed(s))
              }),
              (U[15] = eg),
              (U[16] = et),
              (U[17] = X),
              (U[18] = ee),
              (U[19] = z),
              (U[20] = en),
              (U[21] = Q),
              (U[22] = G),
              (U[23] = J.checkpoint_id),
              (U[24] = C))
            : (C = U[24])
          let ey = C
          U[25] === Symbol.for("react.memo_cache_sentinel") ? ((I = { onEscapeKeyDown: j }), (U[25] = I)) : (I = U[25])
          let eb = !Z || (null != W && !eu),
            ej = eu ? "unchanged" : "dimmed",
            e_ = eu || void 0,
            ek = eu || void 0,
            ew = eu ? el : eo,
            eM = eu ? el : ei
          U[26] !== eb || U[27] !== ej || U[28] !== e_ || U[29] !== ek || U[30] !== ew || U[31] !== eM
            ? ((N = (0, r.jsx)(p.$, {
                color: "ghostSecondary",
                size: "actionSm",
                radius: "full",
                disabled: eb,
                disabledAppearance: ej,
                "aria-busy": e_,
                "aria-disabled": ek,
                "aria-label": ew,
                children: eM,
              })),
              (U[26] = eb),
              (U[27] = ej),
              (U[28] = e_),
              (U[29] = ek),
              (U[30] = ew),
              (U[31] = eM),
              (U[32] = N))
            : (N = U[32])
          let eS = eu ? void 0 : ex
          ;(U[33] !== ey ? ((E = (e) => void ey(e)), (U[33] = ey), (U[34] = E)) : (E = U[34]),
            U[35] === Symbol.for("react.memo_cache_sentinel")
              ? ((D = (0, r.jsx)(h.L3, {
                  className: "contents",
                  children: (0, r.jsx)(d.A, {
                    id: "codex.page.versions.restore.title",
                    defaultMessage: "Restore this version?",
                  }),
                })),
                (U[35] = D))
              : (D = U[35]),
            U[36] !== et || U[37] !== ea
              ? ((T = (0, r.jsx)(m.c7, {
                  subtitleTone: "secondary",
                  title: D,
                  subtitle: (0, r.jsx)(h.rr, {
                    className: "contents",
                    children:
                      "dashboard" === et
                        ? (0, r.jsx)(d.A, {
                            id: "codex.dashboard.versions.restore.description",
                            defaultMessage:
                              "Restore the layout and data sources from this checkpoint? The dashboard will use its usual live data.",
                          })
                        : (0, r.jsx)(d.A, {
                            id: "codex.page.versions.restore.descriptionWithInstructions",
                            defaultMessage:
                              "Replace the current page content with the version from {date}. Current comments and any Instructions added since then will be kept.",
                            values: { date: ea("long") },
                          }),
                  }),
                })),
                (U[36] = et),
                (U[37] = ea),
                (U[38] = T))
              : (T = U[38]),
            U[39] !== et ||
            U[40] !== em ||
            U[41] !== eh?.cause ||
            U[42] !== ep ||
            U[43] !== z ||
            U[44] !== H ||
            U[45] !== Y
              ? ((L =
                  null != em
                    ? (0, r.jsxs)("p", {
                        role: "alert",
                        className: "text-sm text-secondary",
                        children: [
                          (0, r.jsx)(f.It, {
                            pageId: z,
                            session: H,
                            documentType: et,
                            visible: !1 !== Y && ep && "live_changed" !== em,
                            operation: "pages.version.restore",
                            error: eh?.cause,
                            pagesErrorCode: em,
                            kind: "sync",
                            recoveryUi: "dialog",
                          }),
                          (0, r.jsx)(d.A, { ...b[em] }),
                        ],
                      })
                    : null),
                (U[39] = et),
                (U[40] = em),
                (U[41] = eh?.cause),
                (U[42] = ep),
                (U[43] = z),
                (U[44] = H),
                (U[45] = Y),
                (U[46] = L))
              : (L = U[46]))
          let eA = "preparing" === ec ? el : null
          ;(U[47] !== eA
            ? ((P = (0, r.jsx)("p", { role: "status", "aria-atomic": !0, className: "sr-only", children: eA })),
              (U[47] = eA),
              (U[48] = P))
            : (P = U[48]),
            U[49] !== T || U[50] !== L || U[51] !== P
              ? (($ = (0, r.jsxs)(m.OO, { children: [T, L, P] })), (U[49] = T), (U[50] = L), (U[51] = P), (U[52] = $))
              : ($ = U[52]))
          let eC = eg ? "secondary" : "primary"
          return (
            U[53] !== eg || U[54] !== em
              ? ((R =
                  eg || "live_changed" === em
                    ? (0, r.jsx)(d.A, { id: "codex.page.versions.restore.cancel", defaultMessage: "Cancel" })
                    : (0, r.jsx)(d.A, {
                        id: "codex.page.versions.restore.chooseAnother",
                        defaultMessage: "Choose another version",
                      })),
                (U[53] = eg),
                (U[54] = em),
                (U[55] = R))
              : (R = U[55]),
            U[56] !== eC || U[57] !== R
              ? ((q = (0, r.jsx)(p.$, { color: eC, onClick: ev, children: R })), (U[56] = eC), (U[57] = R), (U[58] = q))
              : (q = U[58]),
            U[59] !== eg || U[60] !== ec
              ? ((O = eg
                  ? (0, r.jsx)(p.$, {
                      color: "primary",
                      type: "submit",
                      loading: "preparing" === ec,
                      sizingLabels: es,
                      children: es,
                    })
                  : null),
                (U[59] = eg),
                (U[60] = ec),
                (U[61] = O))
              : (O = U[61]),
            U[62] !== q || U[63] !== O
              ? ((V = (0, r.jsx)(m.OO, { children: (0, r.jsxs)(m.Es, { children: [q, O] }) })),
                (U[62] = q),
                (U[63] = O),
                (U[64] = V))
              : (V = U[64]),
            U[65] !== E || U[66] !== $ || U[67] !== V
              ? ((K = (0, r.jsxs)(m.R4, { as: "form", onSubmit: E, children: [$, V] })),
                (U[65] = E),
                (U[66] = $),
                (U[67] = V),
                (U[68] = K))
              : (K = U[68]),
            U[69] !== ep || U[70] !== N || U[71] !== eS || U[72] !== K
              ? ((F = (0, r.jsx)(h.lG, {
                  open: ep,
                  size: "compact",
                  contentProps: I,
                  triggerContent: N,
                  onOpenChange: eS,
                  children: K,
                })),
                (U[69] = ep),
                (U[70] = N),
                (U[71] = eS),
                (U[72] = K),
                (U[73] = F))
              : (F = U[73]),
            F
          )
        },
      },
    )
  },
  TGkd(e, t, n) {
    n.d(t, { PageVersionHistory: () => ey })
    var r = n("alUj"),
      s = n("niyd"),
      a = n("wTzC"),
      o = n("JOAf"),
      i = n("Qj3r"),
      l = n("on57"),
      c = n("fo2r"),
      d = n("AApV"),
      u = n("VsZQ"),
      p = n("Uokk"),
      h = n("eKNk"),
      m = n("SPnB"),
      g = n("ygO2"),
      f = n("uXTt"),
      x = n("CtBI"),
      v = n("mNPx"),
      y = n("NraH"),
      b = n("xeem"),
      j = n("JGY2"),
      _ = n("hlkZ"),
      k = n("yGJW"),
      w = n("OWtl"),
      M = n("rvFo"),
      S = n("kK7d"),
      A = n("eShZ"),
      C = n("NDpU"),
      I = n("HRnU"),
      N = n("zkPp"),
      E = n("X3K1")
    function D() {
      let e,
        t,
        n = (0, s.c)(2)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)("span", {
              className: "sr-only",
              children: (0, r.jsx)(p.A, {
                id: "codex.page.versions.loadingHistory",
                defaultMessage: "Loading history\u2026",
              }),
            })),
            (n[0] = e))
          : (e = n[0]),
        n[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsxs)("div", {
              className: "-mx-[var(--padding-row-x)]",
              role: "status",
              children: [e, (0, r.jsx)("div", { "aria-hidden": !0, inert: !0, children: [1, 2, 3, 4, 5].map(T) })],
            })),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function T(e) {
      return (0, r.jsx)(
        N.fy,
        {
          compactSecondLine: !0,
          density: "row",
          hasInteractiveContent: !0,
          buttonProps: { disabled: !0 },
          isSelected: !1,
          title: (0, r.jsx)(E.X, { as: "span", className: "block w-16", size: "sm" }),
          rightText: (0, r.jsx)(E.X, { as: "span", className: "block w-24", size: "sm" }),
        },
        e,
      )
    }
    var L = n("JyQW"),
      P = n("wD9O"),
      $ = n("bVeK"),
      R = n("v0Gf"),
      q = n("RNul"),
      O = n("UxN3"),
      V = n("AclY"),
      K = n("dN0a"),
      F = n("MZ1a"),
      U = n("TYpa"),
      z = n("LoQl")
    function H(e) {
      let t,
        n,
        a,
        o,
        i,
        c,
        u,
        h,
        m,
        f,
        x,
        v,
        y,
        b,
        j = (0, s.c)(49),
        {
          endpoint: _,
          index: k,
          minIndex: w,
          maxIndex: M,
          timeline: S,
          label: A,
          pressed: C,
          previewLabel: I,
          previewMethod: N,
          onChoose: E,
          onPreview: D,
          onCommit: T,
          onCancel: P,
        } = e,
        $ = (0, d.useRef)(null),
        R = (0, d.useRef)(!1)
      ;(j[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => $.current?.()), (n = []), (j[0] = t), (j[1] = n))
        : ((t = j[0]), (n = j[1])),
        (0, d.useEffect)(t, n),
        j[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, r.jsx)(p.A, {
              id: "codex.page.versions.timelineHandleHint",
              defaultMessage: "Click or drag to change version",
            })),
            (j[2] = a))
          : (a = j[2]))
      let q = C ? "open" : void 0
      ;(j[3] !== E
        ? ((o = (e) => {
            ;((R.current && 0 !== e.detail) || E(e.currentTarget, e.detail > 0), (R.current = !1))
          }),
          (j[3] = E),
          (j[4] = o))
        : (o = j[4]),
        j[5] !== P || j[6] !== N
          ? ((i = () => {
              "keyboard" === N && P(!1)
            }),
            (j[5] = P),
            (j[6] = N),
            (j[7] = i))
          : (i = j[7]),
        j[8] !== k ||
        j[9] !== M ||
        j[10] !== w ||
        j[11] !== P ||
        j[12] !== T ||
        j[13] !== D ||
        j[14] !== N ||
        j[15] !== S
          ? ((c = (e) => {
              if ("Tab" === e.key && "keyboard" === N) P(!1)
              else if ("ArrowUp" === e.key || "ArrowDown" === e.key) {
                ;(e.preventDefault(), e.stopPropagation())
                let t = S.current?.querySelectorAll("[data-version-history-index]")
                if (null == t || 0 === t.length) return
                let n = Math.max(w, Math.min(M, k + ("ArrowUp" === e.key ? -1 : 1)))
                ;(D(n, "keyboard", e.currentTarget), t[n]?.scrollIntoView({ block: "nearest" }))
              } else
                ("Enter" === e.key || " " === e.key) &&
                  "keyboard" === N &&
                  (e.preventDefault(), e.stopPropagation(), T(k, !1))
            }),
            (j[8] = k),
            (j[9] = M),
            (j[10] = w),
            (j[11] = P),
            (j[12] = T),
            (j[13] = D),
            (j[14] = N),
            (j[15] = S),
            (j[16] = c))
          : (c = j[16]),
        j[17] !== k || j[18] !== M || j[19] !== w || j[20] !== P || j[21] !== T || j[22] !== D || j[23] !== S
          ? ((u = (e) => {
              if (0 !== e.button || !1 === e.isPrimary || null != $.current) return
              let t = S.current,
                n = t?.closest('[role="region"]'),
                r = e.currentTarget,
                s = r.ownerDocument,
                a = s.defaultView
              if (null == t || null == n || null == a) return
              ;(r.focus({ preventScroll: !0 }), (R.current = !1))
              let o = n.getBoundingClientRect(),
                i = 0,
                l = 1,
                c = [],
                d = !1,
                u = (e) => {
                  ;((o = e),
                    (i = Number.parseFloat(a.getComputedStyle(n).scrollPaddingBottom) || 0),
                    (l = n.offsetHeight > 0 ? o.height / n.offsetHeight : 1),
                    (c = Array.from(t.querySelectorAll("[data-version-history-index]"), (e) => {
                      let t = e.getBoundingClientRect()
                      return {
                        index: Number(e.dataset.versionHistoryIndex),
                        center: t.top + t.height / 2 + n.scrollTop * l,
                      }
                    })),
                    (d = !1))
                }
              if ((u(o), 0 === c.length)) return
              let p = new AbortController(),
                h = e.pointerId,
                m = e.clientX,
                g = e.clientY,
                f = g,
                x = !1,
                v = k,
                y = !1,
                b = 0,
                j = 0,
                _ = () => {
                  ;(p.abort(),
                    E.disconnect(),
                    a.cancelAnimationFrame(b),
                    ($.current = null),
                    r.hasPointerCapture?.(h) && r.releasePointerCapture(h))
                },
                A = () => {
                  ;(_(), x && P())
                },
                C = () => {
                  let e = f + n.scrollTop * l,
                    t = Math.max(
                      w,
                      Math.min(M, c.reduce((t, n) => (Math.abs(n.center - e) < Math.abs(t.center - e) ? n : t)).index),
                    )
                  ;(y && v === t) || ((y = !0), D((v = t), "pointer", r))
                },
                I = (e) => {
                  b = 0
                  let t = n.getBoundingClientRect()
                  ;(d || o.top !== t.top || o.width !== t.width || o.height !== t.height) && u(t)
                  let r = t.top + 32 * l,
                    s = t.bottom - (32 + i) * l,
                    c = 0
                  ;(f < r && (c = f - r), f > s && (c = f - s))
                  let p = Math.max(-1, Math.min(1, c / (32 * l))) * Math.min(e - (j || e - 16), 32) * 0.5,
                    h = n.scrollTop
                  ;(0 !== p && (n.scrollTop = n.scrollTop + p),
                    C(),
                    n.scrollTop !== h ? ((j = e), (b = a.requestAnimationFrame(I))) : (j = 0))
                },
                N = () => {
                  ;((d = !0), x && 0 === b && (b = a.requestAnimationFrame(I)))
                },
                E = new ResizeObserver(N)
              ;(E.observe(t),
                E.observe(n),
                a.addEventListener("resize", N, { signal: p.signal }),
                ($.current = _),
                r.setPointerCapture?.(h),
                s.addEventListener(
                  "pointermove",
                  (e) => {
                    if (e.pointerId === h) {
                      if (((f = e.clientY), !x)) {
                        if (4 > Math.hypot(e.clientX - m, f - g)) return
                        ;((x = !0), (R.current = !0))
                      }
                      ;(e.preventDefault(), 0 === b && (b = a.requestAnimationFrame(I)))
                    }
                  },
                  { capture: !0, signal: p.signal },
                ),
                n.addEventListener(
                  "scroll",
                  () => {
                    x && 0 === b && (b = a.requestAnimationFrame(I))
                  },
                  { passive: !0, signal: p.signal },
                ),
                s.addEventListener(
                  "pointerup",
                  (e) => {
                    e.pointerId === h && (x && ((f = e.clientY), u(n.getBoundingClientRect()), C()), _(), x && T(v, !0))
                  },
                  { capture: !0, signal: p.signal },
                ),
                r.addEventListener("lostpointercapture", A, { signal: p.signal }),
                s.addEventListener(
                  "pointercancel",
                  (e) => {
                    e.pointerId === h && A()
                  },
                  { signal: p.signal },
                ),
                s.addEventListener(
                  "keydown",
                  (e) => {
                    "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), _(), P())
                  },
                  { capture: !0, signal: p.signal },
                ),
                a.addEventListener("blur", A, { signal: p.signal }))
            }),
            (j[17] = k),
            (j[18] = M),
            (j[19] = w),
            (j[20] = P),
            (j[21] = T),
            (j[22] = D),
            (j[23] = S),
            (j[24] = u))
          : (u = j[24]))
      let O = "from" === _ && "border border-strong"
      ;(j[25] !== O
        ? ((h = (0, l.A)(
            "relative size-4 rounded-full bg-surface-elevated-secondary shadow-sm group-hover/endpoint:scale-110 group-focus-visible/endpoint:scale-110 group-data-[state=open]/endpoint:scale-110 group-active/endpoint:scale-95",
            O,
          )),
          (j[25] = O),
          (j[26] = h))
        : (h = j[26]),
        j[27] !== _
          ? ((m =
              "to" === _ ? (0, r.jsx)("span", { className: "absolute inset-0 rounded-full bg-text-secondary" }) : null),
            (j[27] = _),
            (j[28] = m))
          : (m = j[28]),
        j[29] !== h || j[30] !== m
          ? ((f = (0, r.jsx)("span", { "aria-hidden": !0, className: h, children: m })),
            (j[29] = h),
            (j[30] = m),
            (j[31] = f))
          : (f = j[31]),
        j[32] !== A ||
        j[33] !== C ||
        j[34] !== f ||
        j[35] !== q ||
        j[36] !== o ||
        j[37] !== i ||
        j[38] !== c ||
        j[39] !== u
          ? ((x = (0, r.jsx)(g.$, {
              className: "group/endpoint touch-none hover:cursor-grab active:cursor-grabbing",
              color: "ghostMuted",
              size: "dragHandle",
              radius: "full",
              "data-state": q,
              "aria-label": A,
              "aria-pressed": C,
              onClick: o,
              onBlur: i,
              onKeyDown: c,
              onPointerDown: u,
              children: f,
            })),
            (j[32] = A),
            (j[33] = C),
            (j[34] = f),
            (j[35] = q),
            (j[36] = o),
            (j[37] = i),
            (j[38] = c),
            (j[39] = u),
            (j[40] = x))
          : (x = j[40]),
        j[41] !== C || j[42] !== x
          ? ((v = (0, r.jsx)(L.m, { content: a, disabled: C, side: "right", children: x })),
            (j[41] = C),
            (j[42] = x),
            (j[43] = v))
          : (v = j[43]))
      let V = "keyboard" === N ? I : null
      return (
        j[44] !== V
          ? ((y = (0, r.jsx)("span", { className: "sr-only", role: "status", "aria-atomic": "true", children: V })),
            (j[44] = V),
            (j[45] = y))
          : (y = j[45]),
        j[46] !== v || j[47] !== y
          ? ((b = (0, r.jsxs)(r.Fragment, { children: [v, y] })), (j[46] = v), (j[47] = y), (j[48] = b))
          : (b = j[48]),
        b
      )
    }
    function B(e, t) {
      let n = new Map()
      return new Map(
        e
          .map((e) => {
            let r = t.formatTime(e.created_at, { hour: "numeric", minute: "2-digit" }),
              s = JSON.stringify([t.formatDate(e.created_at, { year: "numeric", month: "2-digit", day: "2-digit" }), r])
            return (n.set(s, (n.get(s) ?? 0) + 1), { version: e, label: r, minute: s })
          })
          .map(({ version: e, label: r, minute: s }) => [
            e.checkpoint_id,
            (n.get(s) ?? 0) > 1
              ? t.formatTime(e.created_at, { hour: "numeric", minute: "2-digit", second: "2-digit" })
              : r,
          ]),
      )
    }
    function Y(e) {
      let t,
        n,
        a,
        o,
        i,
        l,
        h,
        m,
        f,
        x,
        v,
        b,
        j,
        _,
        k,
        w,
        M,
        S,
        A,
        C,
        I,
        E,
        D,
        T,
        Y,
        Q,
        X,
        ee,
        et,
        en,
        er,
        es,
        ea,
        eo,
        ei,
        el,
        ec,
        ed,
        eu,
        ep,
        eh,
        em,
        eg,
        ef,
        ex,
        ev,
        ey,
        eb,
        ej,
        e_,
        ek,
        ew = (0, s.c)(184),
        {
          pageId: eM,
          realtimeSession: eS,
          visible: eA,
          showHeader: eC,
          selectedId: eI,
          baselineId: eN,
          showChanges: eE,
          versions: eD,
          names: eT,
          currentSummary: eL,
          renderControls: eP,
          restoreAction: e$,
          children: eR,
          onLoadMore: eq,
          isLoadingMore: eO,
          isLoadMoreError: eV,
          loadMoreError: eK,
          onSelect: eF,
          onSelectEnd: eU,
          onBaselineChange: ez,
          onClose: eH,
        } = e,
        eB = void 0 === eC || eC,
        eY = void 0 !== eO && eO,
        eG = void 0 !== eV && eV,
        eJ = (0, u.A)(),
        eZ = (0, d.useId)(),
        [eW, eQ] = (0, d.useState)(null),
        [eX, e1] = (0, d.useState)(null),
        e0 = (0, d.useRef)(null),
        e2 = (0, d.useRef)(null),
        e3 = (0, d.useRef)(null),
        e4 = (0, d.useRef)(!1),
        e5 = (0, d.useRef)(null),
        [e6, e7] = (0, d.useState)(!0),
        e9 = (0, c.Ul)(K.LT),
        e8 = (0, P.dz)(),
        te = (0, d.useSyncExternalStore)(V.sD, W, Z)
      ew[0] !== e9 || ew[1] !== te || ew[2] !== e8
        ? ((t = e9 > 0 ? (0, P.Ud)(te, e8) : 0), (ew[0] = e9), (ew[1] = te), (ew[2] = e8), (ew[3] = t))
        : (t = ew[3])
      let tt = Math.max(e9, t, K.w3)
      ;(ew[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => {
            e4.current &&
              null != e3.current &&
              (e3.current.scrollTop = e3.current.scrollHeight - e3.current.clientHeight)
          }),
          (ew[4] = n))
        : (n = ew[4]),
        ew[5] !== tt ? ((a = [tt]), (ew[5] = tt), (ew[6] = a)) : (a = ew[6]),
        (0, d.useLayoutEffect)(n, a),
        ew[7] !== eJ || ew[8] !== eD ? ((o = B(eD, eJ)), (ew[7] = eJ), (ew[8] = eD), (ew[9] = o)) : (o = ew[9]))
      let tn = o,
        tr = null === eN
      if (ew[10] !== eN || ew[11] !== eD) {
        let e
        ;(ew[13] !== eN ? ((e = (e) => e.checkpoint_id === eN), (ew[13] = eN), (ew[14] = e)) : (e = ew[14]),
          (i = eD.find(e)),
          (ew[10] = eN),
          (ew[11] = eD),
          (ew[12] = i))
      } else i = ew[12]
      let ts = i
      if (ew[15] !== eI || ew[16] !== eD) {
        let e
        ;(ew[18] !== eI ? ((e = (e) => e.checkpoint_id === eI), (ew[18] = eI), (ew[19] = e)) : (e = ew[19]),
          (l = eD.find(e)),
          (ew[15] = eI),
          (ew[16] = eD),
          (ew[17] = l))
      } else l = ew[17]
      let ta = l,
        to = eE ? eN : eI,
        ti = null === to
      ;(ew[20] !== eD.length
        ? ((h = () => {
            let e = e5.current
            if (null == e || eD.length <= e.count) return
            e5.current = null
            let { activeElement: t } = e.trigger.ownerDocument
            if (t !== e.trigger && (e.trigger.isConnected || t !== document.body)) return
            let n =
              e2.current?.querySelector(
                `[data-version-history-index="${e.count + 1}"] [aria-current]:is(button, [role="button"]):not(:disabled):not([aria-disabled="true"])`,
              ) ??
              e2.current?.querySelector(
                '[aria-current="true"]:is(button, [role="button"]):not(:disabled):not([aria-disabled="true"])',
              )
            ;(n?.focus({ preventScroll: !0 }), n?.scrollIntoView({ block: "nearest" }))
          }),
          (ew[20] = eD.length),
          (ew[21] = h))
        : (h = ew[21]),
        ew[22] !== eD ? ((m = [eD]), (ew[22] = eD), (ew[23] = m)) : (m = ew[23]),
        (0, d.useLayoutEffect)(h, m),
        ew[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(p.A, {
              id: "codex.page.versions.currentCaptureDetail",
              defaultMessage:
                "Captured when history opened; may include unsaved changes and does not update with live edits",
            })),
            (ew[24] = f))
          : (f = ew[24]))
      let tl = f
      ew[25] !== eW || ew[26] !== eZ || ew[27] !== eX?.method
        ? ((x = function (e, t) {
            let n = void 0 === e ? (eW ?? void 0) : e
            ;((void 0 === t || t) &&
              (e0.current?.focus({ preventScroll: !0 }),
              null != n &&
                e2.current
                  ?.querySelector(
                    "from" === n
                      ? `[aria-describedby~="${eZ}-comparison-start"]`
                      : `[aria-describedby~="${eZ}-viewing"]`,
                  )
                  ?.scrollIntoView({ block: "nearest" })),
              e7(eX?.method !== "keyboard"),
              e1(null),
              eQ(null))
          }),
          (ew[25] = eW),
          (ew[26] = eZ),
          (ew[27] = eX?.method),
          (ew[28] = x))
        : (x = ew[28])
      let tc = x
      ew[29] !== eN ||
      ew[30] !== eW ||
      ew[31] !== eZ ||
      ew[32] !== ez ||
      ew[33] !== eF ||
      ew[34] !== eU ||
      ew[35] !== eI
        ? ((v = function (e, t, n) {
            let r = void 0 === n ? (eW ?? void 0) : n
            if ((e7(t), null != r)) {
              let t = "from" === r ? eI : eN,
                n = e0.current
              ;((e?.checkpoint_id ?? null) === t &&
                (n = e2.current?.querySelector(
                  "from" === r ? `[aria-describedby~="${eZ}-viewing"]` : `[aria-describedby~="${eZ}-comparison-start"]`,
                )),
                n?.focus({ preventScroll: !0 }))
            }
            ;("from" === r ? ez(e?.checkpoint_id ?? null) : "to" === r ? eU(e) : eF(e), e1(null), eQ(null))
          }),
          (ew[29] = eN),
          (ew[30] = eW),
          (ew[31] = eZ),
          (ew[32] = ez),
          (ew[33] = eF),
          (ew[34] = eU),
          (ew[35] = eI),
          (ew[36] = v))
        : (v = ew[36])
      let td = v
      ew[37] !== ts || ew[38] !== eW || ew[39] !== tr || ew[40] !== ta || ew[41] !== eE
        ? ((b = function (e) {
            return (
              !!eE &&
              ("to" !== eW
                ? null != ta && (null == e || e.through_sequence > ta.through_sequence)
                : null != e && (tr || (null != ts && e.through_sequence < ts.through_sequence)))
            )
          }),
          (ew[37] = ts),
          (ew[38] = eW),
          (ew[39] = tr),
          (ew[40] = ta),
          (ew[41] = eE),
          (ew[42] = b))
        : (b = ew[42])
      let tu = b
      ew[43] !== eJ
        ? ((j = function (e, t) {
            return null == e
              ? eJ.formatMessage(
                  {
                    id: "codex.page.versions.selectCurrentComparisonNode",
                    defaultMessage:
                      "{endpoint, select, from {Use current version for comparison} other {Select current version}}",
                  },
                  { endpoint: t },
                )
              : eJ.formatMessage(
                  {
                    id: "codex.page.versions.selectComparisonNode",
                    defaultMessage:
                      "{endpoint, select, from {Use {date} for comparison} other {Select version from {date}}}",
                  },
                  { endpoint: t, date: eJ.formatDate(e.created_at, { dateStyle: "full", timeStyle: "medium" }) },
                )
          }),
          (ew[43] = eJ),
          (ew[44] = j))
        : (j = ew[44])
      let tp = j
      ew[45] !== eW || ew[46] !== tu || ew[47] !== tp || ew[48] !== td
        ? ((_ = function (e) {
            if (null == eW || tu(e)) return null
            let t = tp(e, eW)
            return (0, r.jsx)(L.m, {
              content: t,
              children: (0, r.jsx)(g.$, {
                unstyled: !0,
                className: "group/node flex h-7 w-6 shrink-0 items-center justify-center rounded-full",
                "aria-label": t,
                onClick: (t) => td(e, t.detail > 0),
                children: (0, r.jsx)("span", {
                  "aria-hidden": !0,
                  className:
                    "relative size-1.5 rounded-full bg-surface group-hover/node:scale-150 group-focus-visible/node:scale-150 group-active/node:scale-125",
                  children: (0, r.jsx)("span", { className: "absolute inset-0 rounded-full bg-text-tertiary" }),
                }),
              }),
            })
          }),
          (ew[45] = eW),
          (ew[46] = tu),
          (ew[47] = tp),
          (ew[48] = td),
          (ew[49] = _))
        : (_ = ew[49])
      let th = _
      ew[50] !== eD
        ? ((k = function (e) {
            let t = e2.current?.querySelector(`[data-version-history-index="${e}"]`)
            if (null != t) return 0 === e ? null : eD.find((e) => e.checkpoint_id === t.dataset.versionHistoryKey)
          }),
          (ew[50] = eD),
          (ew[51] = k))
        : (k = ew[51])
      let tm = k
      ew[52] !== eN ||
      ew[53] !== tc ||
      ew[54] !== eW ||
      ew[55] !== eJ ||
      ew[56] !== tp ||
      ew[57] !== eX ||
      ew[58] !== td ||
      ew[59] !== eI ||
      ew[60] !== tm ||
      ew[61] !== eD
        ? ((w = function (e, t) {
            let n = null != eW && eW !== e,
              s = "from" === e ? eN : eI,
              a = null == s ? null : eD.find((e) => e.checkpoint_id === s),
              o = "from" === e ? eI : eN,
              i = null == o ? 0 : eD.findIndex((e) => e.checkpoint_id === o) + 1,
              l =
                "from" === e
                  ? eJ.formatMessage({
                      id: "codex.page.versions.adjustComparisonStart",
                      defaultMessage: "Adjust comparison start",
                    })
                  : eJ.formatMessage({
                      id: "codex.page.versions.adjustComparisonEnd",
                      defaultMessage: "Adjust comparison end",
                    }),
              c = eX?.endpoint === e ? eX : null,
              d = null
            return (
              null != c &&
                (d =
                  null == c.version
                    ? eJ.formatMessage({ id: "codex.page.versions.current", defaultMessage: "Current version" })
                    : eJ.formatDate(c.version.created_at, {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                        second: "numeric",
                      })),
              (0, r.jsx)(H, {
                endpoint: e,
                index: t,
                minIndex: "from" === e ? i : 0,
                maxIndex: "to" === e ? i : eD.length,
                timeline: e2,
                label: n ? tp(a ?? null, eW) : l,
                pressed: eW === e,
                previewLabel: d,
                previewMethod: c?.method ?? null,
                onChoose: (t, r) => {
                  n ? td(a ?? null, r) : ((e0.current = t), e1(null), eQ(eW === e ? null : e))
                },
                onPreview: (t, n, r) => {
                  let s = tm(t)
                  void 0 !== s &&
                    ((e0.current = r),
                    e7(!1),
                    eQ(e),
                    e1((t) =>
                      t?.endpoint === e && t.version === s && t.method === n
                        ? t
                        : { endpoint: e, version: s, method: n },
                    ))
                },
                onCommit: (t, n) => {
                  let r = tm(t)
                  void 0 !== r && td(r, n, e)
                },
                onCancel: (t) => tc(e, t),
              })
            )
          }),
          (ew[52] = eN),
          (ew[53] = tc),
          (ew[54] = eW),
          (ew[55] = eJ),
          (ew[56] = tp),
          (ew[57] = eX),
          (ew[58] = td),
          (ew[59] = eI),
          (ew[60] = tm),
          (ew[61] = eD),
          (ew[62] = w))
        : (w = ew[62])
      let tg = w
      ;(ew[63] !== tt ? ((M = { paddingBottom: tt }), (ew[63] = tt), (ew[64] = M)) : (M = ew[64]),
        ew[65] !== tc || ew[66] !== eW || ew[67] !== eH || ew[68] !== eX
          ? ((S = (e) => {
              "Escape" !== e.key ||
                e.defaultPrevented ||
                (e.stopPropagation(), null != eW || null != eX ? tc(eX?.endpoint ?? eW ?? void 0) : eH())
            }),
            (ew[65] = tc),
            (ew[66] = eW),
            (ew[67] = eH),
            (ew[68] = eX),
            (ew[69] = S))
          : (S = ew[69]),
        ew[70] !== eZ || ew[71] !== eJ || ew[72] !== eH || ew[73] !== eB
          ? ((A = eB
              ? (0, r.jsx)(F.Yi, {
                  density: "surface",
                  leading: [
                    {
                      id: "title",
                      content: (0, r.jsx)("h2", {
                        id: `${eZ}-title`,
                        className: "truncate text-sm font-medium select-none",
                        children: (0, r.jsx)(p.A, {
                          id: "codex.page.versions.title",
                          defaultMessage: "Version history",
                        }),
                      }),
                    },
                  ],
                  trailing: [
                    {
                      id: "close",
                      content: (0, r.jsx)(F.DW, {
                        "aria-label": eJ.formatMessage({
                          id: "codex.page.versions.closeHistory",
                          defaultMessage: "Close version history",
                        }),
                        uniform: !0,
                        onClick: eH,
                        children: (0, r.jsx)(O.b5, { icon: { 16: $.Gmf, 20: $.pgK } }),
                      }),
                    },
                  ],
                })
              : (0, r.jsx)("h2", {
                  id: `${eZ}-title`,
                  className: "sr-only",
                  children: (0, r.jsx)(p.A, { id: "codex.page.versions.title", defaultMessage: "Version history" }),
                })),
            (ew[70] = eZ),
            (ew[71] = eJ),
            (ew[72] = eH),
            (ew[73] = eB),
            (ew[74] = A))
          : (A = ew[74]))
      let tf = `${eZ}-read-only`
      ;(ew[75] === Symbol.for("react.memo_cache_sentinel")
        ? ((C = (0, r.jsx)(p.A, {
            id: "codex.page.versions.readOnlyDescription",
            defaultMessage: "History previews are read only",
          })),
          (ew[75] = C))
        : (C = ew[75]),
        ew[76] !== tf
          ? ((I = (0, r.jsx)("span", { id: tf, className: "sr-only", children: C })), (ew[76] = tf), (ew[77] = I))
          : (I = ew[77]))
      let tx = `${eZ}-comparison-start`
      ;(ew[78] === Symbol.for("react.memo_cache_sentinel")
        ? ((E = (0, r.jsx)(p.A, {
            id: "codex.page.versions.comparisonVersionDescription",
            defaultMessage: "Version used for comparison",
          })),
          (ew[78] = E))
        : (E = ew[78]),
        ew[79] !== tx
          ? ((D = (0, r.jsx)("span", { id: tx, hidden: !0, children: E })), (ew[79] = tx), (ew[80] = D))
          : (D = ew[80]))
      let tv = `${eZ}-viewing`
      ;(ew[81] === Symbol.for("react.memo_cache_sentinel")
        ? ((T = (0, r.jsx)(p.A, {
            id: "codex.page.versions.viewingDescription",
            defaultMessage: "Version shown in the document",
          })),
          (ew[81] = T))
        : (T = ew[81]),
        ew[82] !== tv
          ? ((Y = (0, r.jsx)("span", { id: tv, hidden: !0, children: T })), (ew[82] = tv), (ew[83] = Y))
          : (Y = ew[83]),
        ew[84] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (e) => {
              ;(e7(e.detail > 0), e1(null), eQ(null))
            }),
            (ew[84] = Q))
          : (Q = ew[84]),
        ew[85] !== tc || ew[86] !== eW || ew[87] !== eX
          ? ((X =
              null != eW || null != eX
                ? (0, r.jsxs)("div", {
                    className: "flex min-h-8 items-center justify-between gap-2",
                    children: [
                      (0, r.jsxs)("span", {
                        className: "text-xs text-secondary",
                        role: "status",
                        children: [
                          eX?.method === "keyboard"
                            ? (0, r.jsx)(p.A, {
                                id: "codex.page.versions.confirmKeyboardRange",
                                defaultMessage: "Arrow keys to adjust \xb7 Enter to compare",
                              })
                            : null,
                          eX?.method === "pointer"
                            ? (0, r.jsx)(p.A, {
                                id: "codex.page.versions.confirmDraggedRange",
                                defaultMessage: "Release to compare",
                              })
                            : null,
                          null == eX && "from" === eW
                            ? (0, r.jsx)(p.A, {
                                id: "codex.page.versions.chooseComparisonRow",
                                defaultMessage: "Choose a comparison version",
                              })
                            : null,
                          null == eX && "to" === eW
                            ? (0, r.jsx)(p.A, {
                                id: "codex.page.versions.chooseSelectedVersion",
                                defaultMessage: "Choose the selected version",
                              })
                            : null,
                        ],
                      }),
                      eX?.method === "pointer"
                        ? (0, r.jsx)("span", {
                            className: "text-xs text-secondary select-none",
                            children: (0, r.jsx)(p.A, {
                              id: "codex.page.versions.cancelDraggedRange",
                              defaultMessage: "Esc to cancel",
                            }),
                          })
                        : (0, r.jsx)(g.$, {
                            color: "ghostSecondary",
                            size: "compact",
                            onClick: () => tc(),
                            children: (0, r.jsx)(p.A, {
                              id: "codex.page.versions.cancelEndpointSelection",
                              defaultMessage: "Cancel",
                            }),
                          }),
                    ],
                  })
                : void 0),
            (ew[85] = tc),
            (ew[86] = eW),
            (ew[87] = eX),
            (ew[88] = X))
          : (X = ew[88]),
        ew[89] !== eP || ew[90] !== X ? ((ee = eP(X)), (ew[89] = eP), (ew[90] = X), (ew[91] = ee)) : (ee = ew[91]),
        ew[92] !== ee
          ? ((et = (0, r.jsx)("div", {
              className: "shrink-0 px-toolbar pt-3",
              role: "presentation",
              onClick: Q,
              children: ee,
            })),
            (ew[92] = ee),
            (ew[93] = et))
          : (et = ew[93]))
      let ty = `${eZ}-title`,
        tb = `${eZ}-read-only`
      ;(ew[94] === Symbol.for("react.memo_cache_sentinel")
        ? ((en = (e) => {
            let { scrollTop: t, scrollHeight: n, clientHeight: r } = e.currentTarget
            e4.current = n - r - t <= 1
          }),
          (ew[94] = en))
        : (en = ew[94]),
        ew[95] !== ty || ew[96] !== tb
          ? ((er = {
              ref: e3,
              "aria-labelledby": ty,
              "aria-describedby": tb,
              role: "region",
              tabIndex: 0,
              onScroll: en,
            }),
            (ew[95] = ty),
            (ew[96] = tb),
            (ew[97] = er))
          : (er = ew[97]))
      let tj = `${eZ}-timeline`
      ew[98] !== eJ
        ? ((es = eJ.formatMessage({ id: "codex.page.versions.listLabel", defaultMessage: "Page versions" })),
          (ew[98] = eJ),
          (ew[99] = es))
        : (es = ew[99])
      let t_ = eX?.endpoint === "from" ? (eX.version?.checkpoint_id ?? null) : eN,
        tk = eX?.endpoint === "to" ? (eX.version?.checkpoint_id ?? null) : eI,
        tw = eX?.endpoint ?? (eN === eI ? "from" : void 0)
      ;(ew[100] !== tg
        ? ((ea = (e) => tg("from", e)), (eo = (e) => tg("to", e)), (ew[100] = tg), (ew[101] = ea), (ew[102] = eo))
        : ((ea = ew[101]), (eo = ew[102])),
        ew[103] !== e6 ||
        ew[104] !== th ||
        ew[105] !== eE ||
        ew[106] !== t_ ||
        ew[107] !== tk ||
        ew[108] !== tw ||
        ew[109] !== ea ||
        ew[110] !== eo
          ? ((ei = {
              showChanges: eE,
              animate: e6,
              fromKey: t_,
              toKey: tk,
              activeEndpoint: tw,
              fromControl: ea,
              toControl: eo,
              renderNodeControl: th,
            }),
            (ew[103] = e6),
            (ew[104] = th),
            (ew[105] = eE),
            (ew[106] = t_),
            (ew[107] = tk),
            (ew[108] = tw),
            (ew[109] = ea),
            (ew[110] = eo),
            (ew[111] = ei))
          : (ei = ew[111]),
        ew[112] === Symbol.for("react.memo_cache_sentinel")
          ? ((el = (0, r.jsx)(p.A, {
              id: "codex.page.versions.currentCaptureTooltip",
              defaultMessage: "Captured on opening. May include unsaved edits",
            })),
            (ew[112] = el))
          : (el = ew[112]),
        ew[113] !== eJ
          ? ((ec = eJ.formatMessage({ id: "codex.page.versions.current", defaultMessage: "Current version" })),
            (ew[113] = eJ),
            (ew[114] = ec))
          : (ec = ew[114]))
      let tM = `${eZ}-current ${eZ}-current-editors${eE && tr ? ` ${eZ}-comparison-start` : ""}${eE && null == eI ? ` ${eZ}-viewing` : ""}`,
        tS = tu(null)
      ew[115] !== td ? ((ed = (e) => td(null, e.detail > 0)), (ew[115] = td), (ew[116] = ed)) : (ed = ew[116])
      let tA = ti ? "font-medium" : void 0
      ;(ew[117] === Symbol.for("react.memo_cache_sentinel")
        ? ((eu = (0, r.jsx)(p.A, { id: "codex.page.versions.current", defaultMessage: "Current version" })),
          (ew[117] = eu))
        : (eu = ew[117]),
        ew[118] !== tA
          ? ((ep = (0, r.jsx)("span", { className: tA, children: eu })), (ew[118] = tA), (ew[119] = ep))
          : (ep = ew[119]))
      let tC = `${eZ}-current-editors`
      ;(ew[120] !== eL || ew[121] !== eT
        ? ((eh = (0, r.jsx)(z.D, { compact: !0, current: !0, summary: eL, names: eT })),
          (ew[120] = eL),
          (ew[121] = eT),
          (ew[122] = eh))
        : (eh = ew[122]),
        ew[123] !== tC || ew[124] !== eh
          ? ((em = (0, r.jsx)("span", { id: tC, className: "max-w-40 min-w-0", children: eh })),
            (ew[123] = tC),
            (ew[124] = eh),
            (ew[125] = em))
          : (em = ew[125]),
        ew[126] !== ti ||
        ew[127] !== ec ||
        ew[128] !== tM ||
        ew[129] !== tS ||
        ew[130] !== ed ||
        ew[131] !== ep ||
        ew[132] !== em
          ? ((eg = (0, r.jsx)(L.m, {
              content: el,
              side: "bottom",
              align: "start",
              children: (0, r.jsx)("div", {
                children: (0, r.jsx)(N.fy, {
                  ariaCurrent: ti,
                  ariaLabel: ec,
                  ariaDescribedBy: tM,
                  compactSecondLine: !0,
                  density: "row",
                  isSelected: ti,
                  isDisabled: tS,
                  onSelect: ed,
                  title: ep,
                  secondLine: em,
                }),
              }),
            })),
            (ew[126] = ti),
            (ew[127] = ec),
            (ew[128] = tM),
            (ew[129] = tS),
            (ew[130] = ed),
            (ew[131] = ep),
            (ew[132] = em),
            (ew[133] = eg))
          : (eg = ew[133]))
      let tI = `${eZ}-current`
      return (
        ew[134] !== tI
          ? ((ef = (0, r.jsx)("span", { id: tI, className: "sr-only", children: tl })), (ew[134] = tI), (ew[135] = ef))
          : (ef = ew[135]),
        ew[136] !== eg || ew[137] !== ef
          ? ((ex = (0, r.jsxs)(r.Fragment, { children: [eg, ef] })), (ew[136] = eg), (ew[137] = ef), (ew[138] = ex))
          : (ex = ew[138]),
        ew[139] !== eN ||
        ew[140] !== to ||
        ew[141] !== eZ ||
        ew[142] !== eJ ||
        ew[143] !== tu ||
        ew[144] !== eT ||
        ew[145] !== e$ ||
        ew[146] !== td ||
        ew[147] !== eI ||
        ew[148] !== eE ||
        ew[149] !== tn
          ? ((ev = (e) =>
              (0, r.jsx)(N.fy, {
                ariaCurrent: to === e.checkpoint_id,
                ariaLabel: eJ.formatDate(e.created_at, { dateStyle: "full", timeStyle: "medium" }),
                ariaDescribedBy: `${eZ}-${e.checkpoint_id}${eE && e.checkpoint_id === eN ? ` ${eZ}-comparison-start` : ""}${eE && e.checkpoint_id === eI ? ` ${eZ}-viewing` : ""}`,
                buttonProps: { id: `${eZ}-${e.checkpoint_id}-trigger`, onClick: (t) => td(e, t.detail > 0) },
                compactSecondLine: !0,
                density: "row",
                hasInteractiveContent: !0,
                isSelected: to === e.checkpoint_id,
                isDisabled: tu(e),
                title: (0, r.jsx)("span", {
                  className: to === e.checkpoint_id ? "font-medium" : void 0,
                  children: tn.get(e.checkpoint_id),
                }),
                rightText:
                  to === e.checkpoint_id && null != e$
                    ? (0, r.jsx)("span", { className: "pointer-events-auto", children: e$ })
                    : null,
                rightTextPosition: "center",
                secondLine: (0, r.jsx)("label", {
                  id: `${eZ}-${e.checkpoint_id}`,
                  className: "max-w-40 min-w-0",
                  htmlFor: `${eZ}-${e.checkpoint_id}-trigger`,
                  children: (0, r.jsx)(z.D, { compact: !0, summary: e, names: eT }),
                }),
              })),
            (ew[139] = eN),
            (ew[140] = to),
            (ew[141] = eZ),
            (ew[142] = eJ),
            (ew[143] = tu),
            (ew[144] = eT),
            (ew[145] = e$),
            (ew[146] = td),
            (ew[147] = eI),
            (ew[148] = eE),
            (ew[149] = tn),
            (ew[150] = ev))
          : (ev = ew[150]),
        ew[151] !== eZ ||
        ew[152] !== eG ||
        ew[153] !== eY ||
        ew[154] !== eK ||
        ew[155] !== eq ||
        ew[156] !== eM ||
        ew[157] !== eS ||
        ew[158] !== eD.length ||
        ew[159] !== eA
          ? ((ey =
              null != eq
                ? (0, r.jsxs)(g.$, {
                    className: "w-full shrink-0 justify-center",
                    color: "ghost",
                    size: "compact",
                    "aria-labelledby": `${eZ}-load-older`,
                    "aria-busy": eY,
                    "aria-disabled": eY,
                    onBlur: () => {
                      e5.current = null
                    },
                    onClick: (e) => {
                      eY || ((e5.current = { trigger: e.currentTarget, count: eD.length }), eq())
                    },
                    children: [
                      eY ? (0, r.jsx)(q.y, { className: "icon-xxs" }) : null,
                      (0, r.jsx)("span", {
                        id: `${eZ}-load-older`,
                        role: "status",
                        children: eG
                          ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsx)(y.It, {
                                  pageId: eM,
                                  session: eS,
                                  visible: eA,
                                  operation: "pages.version.history",
                                  error: eK,
                                  kind: "load",
                                  recoveryUi: "notice",
                                }),
                                (0, r.jsx)(p.A, {
                                  id: "codex.page.versions.retryOlder",
                                  defaultMessage: "Retry loading older versions",
                                }),
                              ],
                            })
                          : (0, r.jsx)(p.A, {
                              id: "codex.page.versions.loadOlder",
                              defaultMessage: "Load older versions",
                            }),
                      }),
                    ],
                  })
                : null),
            (ew[151] = eZ),
            (ew[152] = eG),
            (ew[153] = eY),
            (ew[154] = eK),
            (ew[155] = eq),
            (ew[156] = eM),
            (ew[157] = eS),
            (ew[158] = eD.length),
            (ew[159] = eA),
            (ew[160] = ey))
          : (ey = ew[160]),
        ew[161] !== es || ew[162] !== ei || ew[163] !== ex || ew[164] !== ev || ew[165] !== ey || ew[166] !== eD
          ? ((eb = (0, r.jsx)(U.t, {
              label: es,
              items: eD,
              getDate: J,
              getKey: G,
              comparison: ei,
              current: ex,
              renderItem: ev,
              continuation: ey,
            })),
            (ew[161] = es),
            (ew[162] = ei),
            (ew[163] = ex),
            (ew[164] = ev),
            (ew[165] = ey),
            (ew[166] = eD),
            (ew[167] = eb))
          : (eb = ew[167]),
        ew[168] !== eR || ew[169] !== tj || ew[170] !== eb
          ? ((ej = (0, r.jsxs)("div", { id: tj, ref: e2, children: [eb, eR] })),
            (ew[168] = eR),
            (ew[169] = tj),
            (ew[170] = eb),
            (ew[171] = ej))
          : (ej = ew[171]),
        ew[172] !== er || ew[173] !== ej
          ? ((e_ = (0, r.jsx)(R.Q, {
              className: "relative grid min-h-0 flex-1 overflow-hidden",
              fade: "mask",
              scrollClassName:
                "min-h-0 overflow-y-auto overscroll-contain px-toolbar py-3 focus-visible:outline-2 focus-visible:outline-ring",
              scrollProps: er,
              children: ej,
            })),
            (ew[172] = er),
            (ew[173] = ej),
            (ew[174] = e_))
          : (e_ = ew[174]),
        ew[175] !== M ||
        ew[176] !== S ||
        ew[177] !== A ||
        ew[178] !== I ||
        ew[179] !== D ||
        ew[180] !== Y ||
        ew[181] !== et ||
        ew[182] !== e_
          ? ((ek = (0, r.jsxs)("div", {
              className: "flex h-full min-h-0 flex-col",
              style: M,
              role: "presentation",
              onKeyDown: S,
              children: [A, I, D, Y, et, e_],
            })),
            (ew[175] = M),
            (ew[176] = S),
            (ew[177] = A),
            (ew[178] = I),
            (ew[179] = D),
            (ew[180] = Y),
            (ew[181] = et),
            (ew[182] = e_),
            (ew[183] = ek))
          : (ek = ew[183]),
        ek
      )
    }
    function G(e) {
      return e.checkpoint_id
    }
    function J(e) {
      return e.created_at
    }
    function Z() {
      return 0
    }
    function W() {
      return (0, V.L9)().reduce((e, t) => Math.max(e, window.innerHeight - t.top), 0)
    }
    var Q = n("dN6A"),
      X = n("m9m6"),
      ee = n("EfgF"),
      et = n("VpTR"),
      en = n("I2MU"),
      er = n("TBQJ")
    function es(e) {
      return e.reason instanceof Error ? e.reason : new DOMException("Aborted", "AbortError")
    }
    function ea(e) {
      let t = 128 + 2 * e.title.length
      for (let { id: n, unit: r } of e.blocks) {
        for (let e of ((t +=
          256 +
          (n.length + r.markdown.length) * 2 +
          (r.codeWrap?.length ?? 0) * 8 +
          (r.tableHeaders?.length ?? 0) * 64),
        r.tableWidths ?? []))
          t += 32 + 8 * e.length
        t +=
          (r.image?.file_id.length ?? 0) * 2 +
          (r.image?.blurhash?.length ?? 0) * 2 +
          (r.image?.blurhashAlpha?.length ?? 0) * 2 +
          (r.video?.url.length ?? 0) * 2 +
          (r.video?.blurhash?.length ?? 0) * 2 +
          (r.video?.blurhashAlpha?.length ?? 0) * 2 +
          (r.visualization?.file_id.length ?? 0) * 2
      }
      return t
    }
    var eo = n("XbZH"),
      ei = n("HOLv"),
      el = n("F0xz"),
      ec = n("HFi9"),
      ed = n.n(ec),
      eu = n("ZZgR"),
      ep = n("MrQ5"),
      eh = n("KIKs")
    function em(e) {
      let t,
        n,
        a,
        o,
        i,
        l,
        c = (0, s.c)(22),
        { version: d, timeLabel: h, pickerOpen: m } = e,
        g = void 0 !== m && m,
        f = (0, u.A)(),
        x = (0, eh.wv)()
      c[0] !== f || c[1] !== d.created_at
        ? ((t = f.formatDate(d.created_at, { dateStyle: "full", timeStyle: "medium" })),
          (c[0] = f),
          (c[1] = d.created_at),
          (c[2] = t))
        : (t = c[2])
      let v = t,
        y = d.created_at
      return (
        c[3] !== f || c[4] !== x || c[5] !== d.created_at
          ? ((n = f.formatDate(d.created_at, {
              month: "short",
              day: "numeric",
              year:
                f.formatDate(d.created_at, { year: "numeric" }) === f.formatDate(x, { year: "numeric" })
                  ? void 0
                  : "numeric",
            })),
            (c[3] = f),
            (c[4] = x),
            (c[5] = d.created_at),
            (c[6] = n))
          : (n = c[6]),
        c[7] !== f || c[8] !== h || c[9] !== d.created_at
          ? ((a = h ?? f.formatDate(d.created_at, { timeStyle: "medium" })),
            (c[7] = f),
            (c[8] = h),
            (c[9] = d.created_at),
            (c[10] = a))
          : (a = c[10]),
        c[11] !== n || c[12] !== a
          ? ((o = (0, r.jsx)(p.A, {
              id: "codex.page.versions.timestamp.compact",
              defaultMessage: "{date} \xb7 {time}",
              values: { date: n, time: a },
            })),
            (c[11] = n),
            (c[12] = a),
            (c[13] = o))
          : (o = c[13]),
        c[14] !== v || c[15] !== o || c[16] !== d.created_at
          ? ((i = (0, r.jsx)("time", {
              className: "block min-w-0 truncate text-start text-sm tabular-nums",
              "aria-label": v,
              dateTime: y,
              children: o,
            })),
            (c[14] = v),
            (c[15] = o),
            (c[16] = d.created_at),
            (c[17] = i))
          : (i = c[17]),
        c[18] !== v || c[19] !== g || c[20] !== i
          ? ((l = (0, r.jsx)(L.m, { content: v, disabled: g, children: i })),
            (c[18] = v),
            (c[19] = g),
            (c[20] = i),
            (c[21] = l))
          : (l = c[21]),
        l
      )
    }
    function eg(e) {
      let t,
        n,
        a,
        o,
        i,
        l,
        c,
        h,
        m,
        g,
        f,
        x,
        v,
        b,
        j,
        _,
        k,
        w,
        M,
        S,
        A,
        C = (0, s.c)(101),
        {
          pageId: I,
          realtimeSession: N,
          visible: E,
          versions: D,
          selectedId: T,
          endpoint: L,
          allowCurrent: P,
          onSelect: R,
          onLoadMore: q,
          isLoadingMore: O,
          isLoadMoreError: V,
          loadMoreError: K,
        } = e,
        U = void 0 !== O && O,
        z = void 0 !== V && V,
        H = (0, u.A)(),
        Y = (0, eh.wv)(),
        [G, J] = (0, d.useState)(!1),
        [Z, W] = (0, d.useState)(""),
        Q = (0, d.useId)(),
        X = null == T && void 0 !== T
      if (
        C[0] !== P ||
        C[1] !== L ||
        C[2] !== H ||
        C[3] !== X ||
        C[4] !== Y ||
        C[5] !== R ||
        C[6] !== G ||
        C[7] !== Z ||
        C[8] !== T ||
        C[9] !== Q ||
        C[10] !== D
      ) {
        let e, s, u, y, k, w, M, S, A, I, N
        C[27] !== T ? ((e = (e) => e.checkpoint_id === T), (C[27] = T), (C[28] = e)) : (e = C[28])
        let E = D.find(e)
        C[29] !== H || C[30] !== Y
          ? ((s = H.formatDate(Y, { year: "numeric" })), (C[29] = H), (C[30] = Y), (C[31] = s))
          : (s = C[31])
        let q = s
        C[32] !== H || C[33] !== D ? ((u = B(D, H)), (C[32] = H), (C[33] = D), (C[34] = u)) : (u = C[34])
        let O = u
        C[35] !== H || C[36] !== G || C[37] !== O || C[38] !== D || C[39] !== q
          ? ((y = G
              ? D.map((e) => {
                  let t = H.formatDate(e.created_at, {
                      month: "long",
                      day: "numeric",
                      year: H.formatDate(e.created_at, { year: "numeric" }) === q ? void 0 : "numeric",
                    }),
                    n = H.formatDate(e.created_at, { dateStyle: "full", timeStyle: "medium" }),
                    r = O.get(e.checkpoint_id),
                    s = [
                      n,
                      H.formatDate(e.created_at, { dateStyle: "medium" }),
                      `${t} ${r}`,
                      `${H.formatDate(e.created_at, { month: "short", day: "numeric" })} ${r}`,
                    ]
                      .join(" ")
                      .replace(/\s+/g, " ")
                      .toLocaleLowerCase(H.locale)
                  return { version: e, date: t, fullDate: n, timeLabel: r, searchable: s }
                })
              : []),
            (C[35] = H),
            (C[36] = G),
            (C[37] = O),
            (C[38] = D),
            (C[39] = q),
            (C[40] = y))
          : (y = C[40])
        let V = y
        ;((i = Z.trim().replace(/\s+/g, " ").toLocaleLowerCase(H.locale)),
          (o = ed()(
            V.filter((e) => e.searchable.includes(i)),
            ex,
          )),
          C[41] !== L || C[42] !== H
            ? ((k =
                "from" === L
                  ? H.formatMessage({
                      id: "codex.page.versions.toolbar.chooseStartVersion",
                      defaultMessage: "Choose start version",
                    })
                  : H.formatMessage({
                      id: "codex.page.versions.toolbar.chooseEndVersion",
                      defaultMessage: "Choose end version",
                    })),
              (C[41] = L),
              (C[42] = H),
              (C[43] = k))
            : (k = C[43]))
        let K = k
        ;((a = eu.A),
          (b = G),
          C[44] === Symbol.for("react.memo_cache_sentinel")
            ? ((j = (e) => {
                ;(W(""), J(e))
              }),
              (C[44] = j))
            : (j = C[44]),
          (_ = "end"),
          (l = "panel"),
          (c = "list"),
          (h = ef),
          C[45] !== T
            ? ((w =
                void 0 === T
                  ? (0, r.jsx)(p.A, {
                      id: "codex.page.versions.toolbar.chooseVersion",
                      defaultMessage: "Choose version",
                    })
                  : null),
              (C[45] = T),
              (C[46] = w))
            : (w = C[46]))
        let U = null != E ? (0, r.jsx)(em, { version: E, timeLabel: O.get(E.checkpoint_id), pickerOpen: G }) : null
        ;(C[47] !== X
          ? ((M = X ? (0, r.jsx)(p.A, { id: "codex.page.versions.current", defaultMessage: "Current version" }) : null),
            (C[47] = X),
            (C[48] = M))
          : (M = C[48]),
          C[49] !== T || C[50] !== E
            ? ((S =
                null != T && null == E
                  ? (0, r.jsx)(p.A, {
                      id: "codex.page.versions.toolbar.chosenVersion",
                      defaultMessage: "Chosen version",
                    })
                  : null),
              (C[49] = T),
              (C[50] = E),
              (C[51] = S))
            : (S = C[51]),
          C[52] !== w || C[53] !== U || C[54] !== M || C[55] !== S || C[56] !== Q
            ? ((A = (0, r.jsxs)("span", {
                id: Q,
                className: "min-w-0 flex-1 truncate text-start",
                children: [w, U, M, S],
              })),
              (C[52] = w),
              (C[53] = U),
              (C[54] = M),
              (C[55] = S),
              (C[56] = Q),
              (C[57] = A))
            : (A = C[57]),
          C[58] === Symbol.for("react.memo_cache_sentinel") ? ((I = (0, r.jsx)($.Awc, {})), (C[58] = I)) : (I = C[58]),
          C[59] !== K || C[60] !== A || C[61] !== Q
            ? ((m = (0, r.jsxs)(F.DW, {
                className: "max-w-full min-w-0",
                variant: "dropdown",
                "aria-label": K,
                "aria-describedby": Q,
                children: [A, I],
              })),
              (C[59] = K),
              (C[60] = A),
              (C[61] = Q),
              (C[62] = m))
            : (m = C[62]),
          (n = eu.G.Root),
          (x = K),
          C[63] !== H
            ? ((N = H.formatMessage({
                id: "codex.page.versions.baseline.search",
                defaultMessage: "Find a date or time\u2026",
              })),
              (C[63] = H),
              (C[64] = N))
            : (N = C[64]),
          C[65] !== Z || C[66] !== N
            ? ((v = (0, r.jsx)(eu.G.Input, { placeholder: N, value: Z, onValueChange: W })),
              (C[65] = Z),
              (C[66] = N),
              (C[67] = v))
            : (v = C[67]),
          (t = eu.G.List),
          (g =
            P && "" === i
              ? (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)(eu.G.Item, {
                      value: "current",
                      "aria-current": !!X || void 0,
                      rightIcon: X ? (0, r.jsx)($.ALZ, {}) : void 0,
                      onSelect: () => {
                        ;(R(null), J(!1))
                      },
                      children: (0, r.jsx)(p.A, {
                        id: "codex.page.versions.current",
                        defaultMessage: "Current version",
                      }),
                    }),
                    (0, r.jsx)(ep.ms.Separator, {}),
                  ],
                })
              : null),
          (f = Object.entries(o).map((e) => {
            let [t, n] = e
            return (0, r.jsxs)(
              d.Fragment,
              {
                children: [
                  (0, r.jsx)(ep.ms.SectionLabel, { children: t }),
                  n.map((e) => {
                    let { version: t, fullDate: n, timeLabel: s } = e
                    return (0, r.jsx)(
                      eu.G.Item,
                      {
                        value: t.checkpoint_id,
                        "aria-label": n,
                        "aria-current": t.checkpoint_id === T || void 0,
                        tooltipText: n,
                        rightIcon: t.checkpoint_id === T ? (0, r.jsx)($.ALZ, {}) : void 0,
                        onSelect: () => {
                          ;(R(t), J(!1))
                        },
                        children: (0, r.jsx)("span", { className: "tabular-nums", children: s }),
                      },
                      t.checkpoint_id,
                    )
                  }),
                ],
              },
              t,
            )
          })),
          (C[0] = P),
          (C[1] = L),
          (C[2] = H),
          (C[3] = X),
          (C[4] = Y),
          (C[5] = R),
          (C[6] = G),
          (C[7] = Z),
          (C[8] = T),
          (C[9] = Q),
          (C[10] = D),
          (C[11] = t),
          (C[12] = n),
          (C[13] = a),
          (C[14] = o),
          (C[15] = i),
          (C[16] = l),
          (C[17] = c),
          (C[18] = h),
          (C[19] = m),
          (C[20] = g),
          (C[21] = f),
          (C[22] = x),
          (C[23] = v),
          (C[24] = b),
          (C[25] = j),
          (C[26] = _))
      } else
        ((t = C[11]),
          (n = C[12]),
          (a = C[13]),
          (o = C[14]),
          (i = C[15]),
          (l = C[16]),
          (c = C[17]),
          (h = C[18]),
          (m = C[19]),
          (g = C[20]),
          (f = C[21]),
          (x = C[22]),
          (v = C[23]),
          (b = C[24]),
          (j = C[25]),
          (_ = C[26]))
      return (
        C[68] !== o || C[69] !== i
          ? ((k =
              "" !== i && 0 === Object.keys(o).length
                ? (0, r.jsx)(ep.ms.Message, {
                    compact: !0,
                    children: (0, r.jsx)(p.A, {
                      id: "codex.page.versions.baseline.empty",
                      defaultMessage: "No matching versions",
                    }),
                  })
                : null),
            (C[68] = o),
            (C[69] = i),
            (C[70] = k))
          : (k = C[70]),
        C[71] !== z ||
        C[72] !== U ||
        C[73] !== K ||
        C[74] !== q ||
        C[75] !== G ||
        C[76] !== I ||
        C[77] !== N ||
        C[78] !== E
          ? ((w =
              null != q
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(ep.ms.Separator, {}),
                      z && !U
                        ? (0, r.jsxs)(ep.ms.Message, {
                            compact: !0,
                            children: [
                              (0, r.jsx)(y.It, {
                                pageId: I,
                                session: N,
                                visible: !1 !== E && G,
                                operation: "pages.version.history",
                                error: K,
                                kind: "load",
                                recoveryUi: "notice",
                              }),
                              (0, r.jsx)(p.A, {
                                id: "codex.page.versions.baseline.loadMoreError",
                                defaultMessage: "Couldn\u2019t load older versions",
                              }),
                            ],
                          })
                        : null,
                      (0, r.jsx)(eu.G.Item, {
                        value: "load-older",
                        disabled: U,
                        onSelect: q,
                        children: U
                          ? (0, r.jsx)(p.A, {
                              id: "codex.page.versions.baseline.loadingMore",
                              defaultMessage: "Loading older versions\u2026",
                            })
                          : (0, r.jsx)(p.A, {
                              id: "codex.page.versions.baseline.loadMore",
                              defaultMessage: "Load older versions",
                            }),
                      }),
                    ],
                  })
                : null),
            (C[71] = z),
            (C[72] = U),
            (C[73] = K),
            (C[74] = q),
            (C[75] = G),
            (C[76] = I),
            (C[77] = N),
            (C[78] = E),
            (C[79] = w))
          : (w = C[79]),
        C[80] !== t || C[81] !== k || C[82] !== w || C[83] !== g || C[84] !== f
          ? ((M = (0, r.jsxs)(t, { children: [g, f, k, w] })),
            (C[80] = t),
            (C[81] = k),
            (C[82] = w),
            (C[83] = g),
            (C[84] = f),
            (C[85] = M))
          : (M = C[85]),
        C[86] !== n || C[87] !== M || C[88] !== x || C[89] !== v
          ? ((S = (0, r.jsxs)(n, { label: x, children: [v, M] })),
            (C[86] = n),
            (C[87] = M),
            (C[88] = x),
            (C[89] = v),
            (C[90] = S))
          : (S = C[90]),
        C[91] !== a ||
        C[92] !== l ||
        C[93] !== c ||
        C[94] !== h ||
        C[95] !== m ||
        C[96] !== S ||
        C[97] !== b ||
        C[98] !== j ||
        C[99] !== _
          ? ((A = (0, r.jsx)(a, {
              open: b,
              onOpenChange: j,
              align: _,
              contentWidth: l,
              contentMaxHeight: c,
              onEscapeKeyDown: h,
              triggerButton: m,
              children: S,
            })),
            (C[91] = a),
            (C[92] = l),
            (C[93] = c),
            (C[94] = h),
            (C[95] = m),
            (C[96] = S),
            (C[97] = b),
            (C[98] = j),
            (C[99] = _),
            (C[100] = A))
          : (A = C[100]),
        A
      )
    }
    function ef(e) {
      return e.stopPropagation()
    }
    function ex(e) {
      return e.date
    }
    function ev(e) {
      let t,
        n,
        a,
        o,
        i,
        c,
        h,
        m,
        g = (0, s.c)(44),
        {
          pageId: f,
          realtimeSession: x,
          visible: v,
          showChanges: y,
          onShowChangesChange: b,
          versions: j,
          selectedVersion: _,
          previousVersion: k,
          baselineSelection: w,
          onBaselineChange: M,
          onLoadMore: S,
          isLoadingMore: A,
          isLoadMoreError: C,
          loadMoreError: I,
          activeChange: N,
          changeCount: E,
          onNavigateChange: D,
          onSelectVersion: T,
          comparisonStatus: L,
          selectionControls: P,
        } = e,
        R = (0, u.A)(),
        q = (0, d.useId)(),
        O = "ready" === L && null != E && E > 0
      if (
        (g[0] !== w.checkpointId || g[1] !== w.kind || g[2] !== k?.checkpoint_id
          ? ((t = k?.checkpoint_id),
            "checkpoint" === w.kind ? (t = w.checkpointId) : "current" === w.kind && (t = null),
            (g[0] = w.checkpointId),
            (g[1] = w.kind),
            (g[2] = k?.checkpoint_id),
            (g[3] = t))
          : (t = g[3]),
        g[4] !== t || g[5] !== j)
      ) {
        let e
        ;(g[7] !== t ? ((e = (e) => e.checkpoint_id === t), (g[7] = t), (g[8] = e)) : (e = g[8]),
          (n = j.find(e)),
          (g[4] = t),
          (g[5] = j),
          (g[6] = n))
      } else n = g[6]
      let V = n
      return (
        g[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, r.jsx)(p.A, { id: "codex.page.versions.toolbar.showChanges", defaultMessage: "Show changes" })),
            (g[9] = a))
          : (a = g[9]),
        g[10] !== q
          ? ((o = (0, r.jsx)("label", { className: "text-sm", htmlFor: q, children: a })), (g[10] = q), (g[11] = o))
          : (o = g[11]),
        g[12] !== b || g[13] !== y || g[14] !== q
          ? ((i = (0, r.jsx)(el.l, { id: q, checked: y, onChange: b })),
            (g[12] = b),
            (g[13] = y),
            (g[14] = q),
            (g[15] = i))
          : (i = g[15]),
        g[16] !== o || g[17] !== i
          ? ((c = (0, r.jsxs)("div", { className: "flex min-h-8 items-center justify-end gap-2", children: [o, i] })),
            (g[16] = o),
            (g[17] = i),
            (g[18] = c))
          : (c = g[18]),
        g[19] !== N ||
        g[20] !== t ||
        g[21] !== V ||
        g[22] !== O ||
        g[23] !== E ||
        g[24] !== L ||
        g[25] !== R ||
        g[26] !== C ||
        g[27] !== A ||
        g[28] !== I ||
        g[29] !== M ||
        g[30] !== S ||
        g[31] !== D ||
        g[32] !== T ||
        g[33] !== f ||
        g[34] !== x ||
        g[35] !== _ ||
        g[36] !== P ||
        g[37] !== y ||
        g[38] !== j ||
        g[39] !== v
          ? ((h = y
              ? (0, r.jsxs)("div", {
                  className: "flex min-w-0 flex-col gap-2",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-2",
                      children: [
                        (0, r.jsx)("span", {
                          className: "text-xs text-secondary",
                          children: (0, r.jsx)(p.A, { id: "codex.page.versions.fromLabel", defaultMessage: "From" }),
                        }),
                        (0, r.jsx)("div", {
                          className: "flex min-h-7 min-w-0 items-center",
                          children: (0, r.jsx)(eg, {
                            pageId: f,
                            realtimeSession: x,
                            visible: v,
                            endpoint: "from",
                            versions: j.filter((e) => null == _ || e.through_sequence <= _.through_sequence),
                            selectedId: t,
                            allowCurrent: null == _,
                            onSelect: (e) =>
                              M(
                                null == e ? { kind: "current" } : { kind: "checkpoint", checkpointId: e.checkpoint_id },
                              ),
                            onLoadMore: S,
                            isLoadingMore: A,
                            isLoadMoreError: C,
                            loadMoreError: I,
                          }),
                        }),
                        (0, r.jsx)("span", {
                          className: "text-xs text-secondary",
                          children: (0, r.jsx)(p.A, { id: "codex.page.versions.toLabel", defaultMessage: "To" }),
                        }),
                        (0, r.jsx)("div", {
                          className: "flex min-h-7 min-w-0 items-center",
                          children: (0, r.jsx)(eg, {
                            pageId: f,
                            realtimeSession: x,
                            visible: v,
                            endpoint: "to",
                            versions: j.filter(
                              (e) => void 0 === t || (null != V && e.through_sequence >= V.through_sequence),
                            ),
                            selectedId: _?.checkpoint_id ?? null,
                            allowCurrent: !0,
                            onSelect: T,
                          }),
                        }),
                      ],
                    }),
                    (0, r.jsxs)("div", {
                      className: "grid",
                      children: [
                        (0, r.jsxs)("div", {
                          className: (0, l.A)(
                            "col-start-1 row-start-1 flex min-h-8 min-w-0 items-center justify-between gap-2",
                            null != P && "invisible",
                          ),
                          inert: null != P,
                          "aria-hidden": null != P,
                          children: [
                            (0, r.jsxs)("span", {
                              className: "flex min-w-0 items-center gap-2 text-xs text-secondary tabular-nums",
                              role: "status",
                              "aria-atomic": !0,
                              children: [
                                "loading" === L || "pending" === L
                                  ? (0, r.jsx)(p.A, {
                                      id: "codex.page.versions.toolbar.comparing",
                                      defaultMessage: "Comparing\u2026",
                                    })
                                  : null,
                                "error" === L
                                  ? (0, r.jsx)(p.A, {
                                      id: "codex.page.versions.toolbar.comparisonError",
                                      defaultMessage: "Comparison unavailable",
                                    })
                                  : null,
                                "ready" === L && null == E
                                  ? (0, r.jsx)(p.A, {
                                      id: "codex.page.versions.toolbar.chooseComparison",
                                      defaultMessage: "Choose a comparison version",
                                    })
                                  : null,
                                "unavailable" === L
                                  ? (0, r.jsx)(p.A, {
                                      id: "codex.page.versions.toolbar.noEarlierComparison",
                                      defaultMessage: "No earlier version to compare",
                                    })
                                  : null,
                                "ready" === L && 0 === E
                                  ? (0, r.jsx)(p.A, {
                                      id: "codex.page.versions.toolbar.noChanges",
                                      defaultMessage: "No changes",
                                    })
                                  : null,
                                "same" === L
                                  ? (0, r.jsx)(p.A, {
                                      id: "codex.page.versions.toolbar.sameVersion",
                                      defaultMessage: "Same version selected",
                                    })
                                  : null,
                                O && null == N
                                  ? (0, r.jsx)(p.A, {
                                      id: "codex.page.versions.toolbar.changeCount",
                                      defaultMessage: "{count, plural, one {# change} other {# changes}}",
                                      values: { count: E },
                                    })
                                  : null,
                                O && null != N
                                  ? (0, r.jsx)(p.A, {
                                      id: "codex.page.versions.toolbar.changePosition",
                                      defaultMessage: "{position} of {count}",
                                      values: { position: N + 1, count: E },
                                    })
                                  : null,
                              ],
                            }),
                            (0, r.jsxs)(F.J5, {
                              label: R.formatMessage({
                                id: "codex.page.versions.toolbar.navigateChanges",
                                defaultMessage: "Navigate changes",
                              }),
                              children: [
                                (0, r.jsx)(F.K8, {
                                  uniform: !0,
                                  disabled: !O || null == N || 0 === N,
                                  "aria-label": R.formatMessage({
                                    id: "codex.page.versions.toolbar.previousChange",
                                    defaultMessage: "Previous change",
                                  }),
                                  onClick: () => {
                                    null != N && D(N - 1)
                                  },
                                  children: (0, r.jsx)(ei.I, { asset: eo.V }),
                                }),
                                (0, r.jsx)(F.K8, {
                                  uniform: !0,
                                  disabled: !O || (null != N && null != E && N >= E - 1),
                                  "aria-label": R.formatMessage({
                                    id: "codex.page.versions.toolbar.nextChange",
                                    defaultMessage: "Next change",
                                  }),
                                  onClick: () => D((N ?? -1) + 1),
                                  children: (0, r.jsx)($.Aq_, {}),
                                }),
                              ],
                            }),
                          ],
                        }),
                        null != P
                          ? (0, r.jsx)("div", { className: "col-start-1 row-start-1 grid items-center", children: P })
                          : null,
                      ],
                    }),
                  ],
                })
              : null),
            (g[19] = N),
            (g[20] = t),
            (g[21] = V),
            (g[22] = O),
            (g[23] = E),
            (g[24] = L),
            (g[25] = R),
            (g[26] = C),
            (g[27] = A),
            (g[28] = I),
            (g[29] = M),
            (g[30] = S),
            (g[31] = D),
            (g[32] = T),
            (g[33] = f),
            (g[34] = x),
            (g[35] = _),
            (g[36] = P),
            (g[37] = y),
            (g[38] = j),
            (g[39] = v),
            (g[40] = h))
          : (h = g[40]),
        g[41] !== c || g[42] !== h
          ? ((m = (0, r.jsxs)("div", { className: "flex flex-col gap-3 select-none", children: [c, h] })),
            (g[41] = c),
            (g[42] = h),
            (g[43] = m))
          : (m = g[43]),
        m
      )
    }
    function ey(e) {
      let t,
        n = (0, s.c)(4),
        a = (0, c.Ul)(_.DO),
        o = (0, c.Ul)(m.chatGptAuthenticatedUserId$)
      return (
        n[0] !== a || n[1] !== e || n[2] !== o
          ? ((t =
              null == a
                ? (0, r.jsx)(eC, {
                    pageId: e.pageId,
                    realtimeSession: e.realtimeSession,
                    visible: e.visible,
                    onClose: e.onClose,
                  })
                : (0, r.jsx)(eb, { ...e, accountId: a, userId: o }, JSON.stringify([a, o, e.pageId, e.streamKind]))),
            (n[0] = a),
            (n[1] = e),
            (n[2] = o),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    function eb(e) {
      let t,
        n,
        a,
        o,
        i = (0, s.c)(15),
        l = (0, c.gh)(w.u),
        p = (0, u.A)()
      i[0] !== p.formatMessage ||
      i[1] !== e.accountId ||
      i[2] !== e.pageId ||
      i[3] !== e.streamKind ||
      i[4] !== e.userId ||
      i[5] !== l
        ? ((t = () =>
            (function ({ scope: e, accountId: t, userId: n, pageId: r, streamKind: s, markdown: a }) {
              let o,
                i = null,
                l = new Map(),
                c = (function ({ scope: e, accountId: t, userId: n, pageId: r, streamKind: s }) {
                  let a,
                    o = new et.q({ max: 12, maxSize: 8388608, sizeCalculation: ea }),
                    i = new Map(),
                    l = new Set(),
                    c = new Set(),
                    d = new AbortController(),
                    u = !1,
                    p = !1,
                    m = 0
                  function g() {
                    if (null != a || u) return
                    let o = (0, _.hI)(e, t, n),
                      i = (0, j.Xw)((n, a, o, i, l) => {
                        ;(n.chain.get(w.u.id) ?? n.node) === (e.chain.get(w.u.id) ?? e.node) &&
                          a === t &&
                          o === r &&
                          (l?.streamKind ?? "content") === s &&
                          x()
                      })
                    ;((a = () => {
                      ;(o.stop(), i(), o.signal.removeEventListener("abort", x))
                    }),
                      o.signal.addEventListener("abort", x, { once: !0 }),
                      o.signal.aborted && x())
                  }
                  function f() {
                    for (let e of ((u = !0), d.abort(), a?.(), (a = void 0), o.clear(), i.values())) y(e)
                  }
                  function x() {
                    if (!u) for (let e of ((p = !0), f(), c)) e()
                  }
                  function y(e) {
                    for (let t of (e.controller.abort(), e.subscribers)) t.reject(es(e.controller.signal))
                    i.delete(e.checkpointId)
                  }
                  function b(e, t) {
                    let n = {
                      checkpointId: e,
                      controller: new AbortController(),
                      subscribers: new Set(),
                      prefetch: t,
                      started: !1,
                    }
                    return (i.set(e, n), n)
                  }
                  function M() {
                    for (; !u && l.size < 2;) {
                      let t = [...i.values()].filter((e) => !e.started),
                        n =
                          t.find((e) => !e.prefetch) ??
                          ([...l].some((e) => e.prefetch) ? void 0 : t.find((e) => e.prefetch))
                      if (null == n) return
                      ;((n.started = !0),
                        l.add(n),
                        (async function (t) {
                          let n = (0, h.l)(
                            e,
                            "version_snapshot",
                            { stream_kind: s, source: t.prefetch ? "prefetch" : "requested" },
                            t.controller.signal,
                          )
                          try {
                            let e = await (0, en.y)({
                              pageId: r,
                              checkpointId: t.checkpointId,
                              streamKind: s,
                              signal: t.controller.signal,
                            })
                            t.controller.signal.throwIfAborted()
                            let a = (0, er.g)(e)
                            if (null == a) throw Error("The Page checkpoint contains an invalid document")
                            for (let e of (o.set(t.checkpointId, a), n("success"), t.subscribers)) e.resolve(a)
                          } catch (s) {
                            ;(t.controller.signal.aborted ||
                              (s instanceof A.FetchError && [401, 403, 404].includes(s.status)) ||
                              (0, v.ZD)(e.get(k.YV), "pages.version.load", s),
                              n(t.controller.signal.aborted ? "canceled" : "failure"),
                              !t.controller.signal.aborted &&
                                s instanceof A.FetchError &&
                                (401 === s.status || 403 === s.status) &&
                                x())
                            let r = s instanceof Error ? s : Error("The Page version could not be loaded", { cause: s })
                            for (let e of t.subscribers) e.reject(r)
                          } finally {
                            ;(i.get(t.checkpointId) === t && i.delete(t.checkpointId), l.delete(t), M())
                          }
                        })(n))
                    }
                  }
                  return {
                    signal: d.signal,
                    retain: () => (
                      (m += 1),
                      g(),
                      () => {
                        ;((m -= 1),
                          queueMicrotask(() => {
                            0 === m && f()
                          }))
                      }
                    ),
                    subscribeInvalidation: (e) => (
                      c.add(e),
                      g(),
                      () => {
                        c.delete(e)
                      }
                    ),
                    getInvalidated: () => p,
                    peek: (e) => o.get(e),
                    read(e, t) {
                      if ((g(), u || t.aborted)) return Promise.reject(es(t))
                      let n = o.get(e)
                      if (null != n) return Promise.resolve(n)
                      let r = i.get(e)
                      if (
                        (null == r || (!r.started && r.prefetch)) &&
                        [...i.values()].filter((e) => !e.started && !e.prefetch).length >= 2
                      )
                        return Promise.reject(new DOMException("Page version request superseded", "AbortError"))
                      let s = r ?? b(e, !1)
                      return (
                        (s.prefetch = !1),
                        new Promise((e, n) => {
                          let r = {
                              resolve: (t) => {
                                ;(a(), e(t))
                              },
                              reject: (e) => {
                                ;(a(), n(e))
                              },
                            },
                            a = () => {
                              ;(t.removeEventListener("abort", o), s.subscribers.delete(r))
                            },
                            o = () => {
                              ;(r.reject(es(t)), 0 !== s.subscribers.size || s.prefetch || y(s))
                            }
                          ;(s.subscribers.add(r), t.addEventListener("abort", o, { once: !0 }), M())
                        })
                      )
                    },
                    prefetch(e) {
                      if ((g(), u)) return
                      let t = new Set(e.slice(0, 2))
                      for (let e of i.values()) e.prefetch && !t.has(e.checkpointId) && y(e)
                      for (let e of t) o.has(e) || i.has(e) || b(e, !0)
                      M()
                    },
                    dispose: f,
                  }
                })({ scope: e, accountId: t, userId: n, pageId: r, streamKind: s })
              function d(e) {
                let t = l.get(e)
                return (null != t && (l.delete(e), l.set(e, t)), t)
              }
              return (
                c.signal.addEventListener(
                  "abort",
                  () => {
                    ;((i = null), (o = void 0), l.clear())
                  },
                  { once: !0 },
                ),
                {
                  loader: c,
                  peekSnapshot(e) {
                    if (void 0 !== e) return null == e ? o : c.peek(e)
                  },
                  peekComparison: d,
                  readCurrent: (t) =>
                    null != i
                      ? i
                      : (i = Promise.resolve()
                          .then(async () => {
                            if ((c.signal.throwIfAborted(), null == t)) throw Error("The current Page is not available")
                            let e = await t()
                            c.signal.throwIfAborted()
                            let n = (0, er.g)(e)
                            if (null == n) throw Error("The current Page snapshot is invalid")
                            return ((o = n), n)
                          })
                          .catch((n) => {
                            throw (
                              c.signal.aborted || null == t || (0, v.ZD)(e.get(k.YV), "pages.version.snapshot", n),
                              (i = null),
                              n
                            )
                          })),
                  async prepare(t, n, r, s) {
                    let o = AbortSignal.any([s, c.signal])
                    o.throwIfAborted()
                    let i = d(r)
                    if (null != i) return i
                    try {
                      let e = await (0, ee.a)({ snapshot: n, baseline: t, markdown: a, signal: o })
                      o.throwIfAborted()
                      let s = t === n ? 0 : (0, X.N)(t, a).document.nodeSize
                      if (e.document.nodeSize + s <= 25e4)
                        for (l.set(r, e); l.size > 4;) {
                          let e = l.keys().next().value
                          null != e && l.delete(e)
                        }
                      return e
                    } catch (t) {
                      throw (o.aborted || (0, v.ZD)(e.get(k.YV), "pages.version.compare", t), t)
                    }
                  },
                }
              )
            })({
              scope: l,
              accountId: e.accountId,
              userId: e.userId,
              pageId: e.pageId,
              streamKind: e.streamKind,
              markdown: (0, x.Je)(p.formatMessage),
            })),
          (i[0] = p.formatMessage),
          (i[1] = e.accountId),
          (i[2] = e.pageId),
          (i[3] = e.streamKind),
          (i[4] = e.userId),
          (i[5] = l),
          (i[6] = t))
        : (t = i[6])
      let [m] = (0, d.useState)(t)
      ;(i[7] !== m.loader ? ((n = () => m.loader.retain()), (i[7] = m.loader), (i[8] = n)) : (n = i[8]),
        i[9] !== m ? ((a = [m]), (i[9] = m), (i[10] = a)) : (a = i[10]),
        (0, d.useEffect)(n, a))
      let g = (0, d.useSyncExternalStore)(
        m.loader.subscribeInvalidation,
        m.loader.getInvalidated,
        m.loader.getInvalidated,
      )
      return (
        i[11] !== g || i[12] !== e || i[13] !== m
          ? ((o = g
              ? (0, r.jsx)(eC, {
                  pageId: e.pageId,
                  realtimeSession: e.realtimeSession,
                  visible: e.visible,
                  onClose: e.onClose,
                })
              : (0, r.jsx)(ej, { ...e, session: m })),
            (i[11] = g),
            (i[12] = e),
            (i[13] = m),
            (i[14] = o))
          : (o = i[14]),
        o
      )
    }
    function ej(e) {
      let t,
        n,
        m,
        g,
        x,
        y,
        _,
        N,
        E,
        T,
        L,
        P,
        $,
        R,
        q,
        O,
        V,
        K,
        F,
        U,
        z,
        H,
        B,
        G,
        J,
        Z,
        W,
        X,
        ee,
        et = (0, s.c)(174),
        {
          realtimeSession: en,
          visible: er,
          accountId: es,
          userId: ea,
          pageId: eo,
          streamKind: ei,
          getCurrentUpdate: el,
          isPanelOpen: ec,
          renderPanel: ed,
          onClose: eu,
          onRestore: ep,
          session: eh,
        } = e,
        em = (0, c.gh)(w.u),
        eg = (0, u.A)(),
        ef = (0, d.useId)(),
        { loader: ex, readCurrent: ey, prepare: eb } = eh,
        [ej, ew] = (0, d.useState)(null),
        [eC, eN] = (0, d.useState)(null)
      et[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { kind: "previous" }), (et[0] = t)) : (t = et[0])
      let [eE, eD] = (0, d.useState)(t),
        [eT, eL] = (0, d.useState)(!1),
        eP = eT ? eC : ej,
        e$ = eP?.checkpoint_id ?? null,
        [eR, eq] = (0, d.useState)(null)
      ;(et[1] !== es || et[2] !== eo || et[3] !== ei || et[4] !== ea
        ? ((n = ["space", "page-version-history", es, eo, ei, ea]),
          (et[1] = es),
          (et[2] = eo),
          (et[3] = ei),
          (et[4] = ea),
          (et[5] = n))
        : (n = et[5]),
        et[6] !== es || et[7] !== ex || et[8] !== eo || et[9] !== em || et[10] !== ei
          ? ((m = async (e) => {
              let { pageParam: t, signal: n } = e,
                r = (0, h.l)(
                  em,
                  "version_history",
                  { stream_kind: ei, page: t ? "older" : "initial" },
                  AbortSignal.any([n, ex.signal]),
                )
              try {
                let e = await S.CodexRequest.safeGet("/pages/{page_id}/versions", {
                  parameters: { path: { page_id: eo }, query: { cursor: t || void 0, limit: 20, stream_kind: ei } },
                  signal: AbortSignal.any([n, ex.signal]),
                })
                return (r("success"), e)
              } catch (e) {
                throw (
                  n.aborted ||
                    ex.signal.aborted ||
                    (e instanceof A.FetchError && [401, 403, 404].includes(e.status)) ||
                    (0, v.ZD)(em.get(k.YV), "pages.version.history", e),
                  r(n.aborted || ex.signal.aborted ? "canceled" : "failure"),
                  !n.aborted &&
                    !ex.signal.aborted &&
                    e instanceof A.FetchError &&
                    (401 === e.status || 403 === e.status) &&
                    (0, j.F1)(em, es, eo, "page_read_forbidden", { definitive: !0, streamKind: ei, error: e }),
                  e
                )
              }
            }),
            (et[6] = es),
            (et[7] = ex),
            (et[8] = eo),
            (et[9] = em),
            (et[10] = ei),
            (et[11] = m))
          : (m = et[11]),
        et[12] !== n || et[13] !== m
          ? ((g = {
              queryKey: n,
              initialPageParam: "",
              getNextPageParam: eA,
              queryFn: m,
              staleTime: M.D.THIRTY_SECONDS,
              refetchOnMount: "always",
              refetchOnWindowFocus: !1,
              retry: !1,
            }),
            (et[12] = n),
            (et[13] = m),
            (et[14] = g))
          : (g = et[14]))
      let {
          data: eO,
          fetchNextPage: eV,
          hasNextPage: eK,
          isFetchingNextPage: eF,
          isFetchNextPageError: eU,
          isPending: ez,
          isError: eH,
          error: eB,
          refetch: eY,
        } = (0, o.q)(g),
        eG = eO?.pages.flatMap(eS).sort(eM),
        eJ = eG?.findIndex((e) => e.checkpoint_id === e$) ?? -1,
        eZ = eG?.[0]
      null != e$ && (eZ = eJ < 0 ? void 0 : eG?.[eJ + 1])
      let eW = eZ?.checkpoint_id
      "current" === eE.kind ? (eW = null) : "checkpoint" === eE.kind && (eW = eE.checkpointId)
      let eQ = null != e$ && eJ >= 0 && null == eZ && eK
      et[15] !== eO?.pages || et[16] !== eO?.pages.flatMap
        ? ((x = new Map(eO?.pages.flatMap(ek))), (et[15] = eO?.pages), (et[16] = eO?.pages.flatMap), (et[17] = x))
        : (x = et[17])
      let eX = x,
        e1 = ["space", "page-version-review", es, ea, eo, ei, ef]
      et[18] !== e$ || et[19] !== eh
        ? ((y = () => eh.peekSnapshot(e$)), (et[18] = e$), (et[19] = eh), (et[20] = y))
        : (y = et[20])
      let {
          data: e0,
          isError: e2,
          error: e3,
          refetch: e4,
        } = (0, i.I)({
          enabled: null != e$ || null != el,
          initialData: y,
          queryKey: [...e1, "snapshot", { checkpointId: e$ }],
          queryFn: async (e) => {
            let { signal: t } = e,
              n = null == e$ ? await ey(el) : await ex.read(e$, t)
            return (
              t.throwIfAborted(),
              ex.signal.throwIfAborted(),
              ex.prefetch([eZ?.checkpoint_id, eG?.[eJ - 1]?.checkpoint_id].filter(e_)),
              n
            )
          },
          staleTime: 1 / 0,
          gcTime: 0,
          retry: !1,
        }),
        {
          data: e5,
          isError: e6,
          error: e7,
          refetch: e9,
        } = (0, i.I)({
          enabled: eT && void 0 !== eW && ("current" !== eE.kind || null != el),
          initialData: () => eh.peekSnapshot(eW),
          queryKey: [...e1, "snapshot", { checkpointId: eW }],
          queryFn: async (e) => {
            let { signal: t } = e
            if (void 0 === eW) throw Error("No comparison version selected")
            let n = null == eW ? await ey(el) : await ex.read(eW, t)
            return (t.throwIfAborted(), ex.signal.throwIfAborted(), n)
          },
          staleTime: 1 / 0,
          gcTime: 0,
          retry: !1,
        }),
        e8 = JSON.stringify({ selectedId: e$, baseline: eW })
      et[21] !== e0 ? ((_ = (e) => (e?.snapshot === e0 ? e : void 0)), (et[21] = e0), (et[22] = _)) : (_ = et[22])
      let {
          data: te,
          isPlaceholderData: tt,
          isError: tn,
          error: tr,
          refetch: ts,
        } = (0, i.I)({
          enabled: eT && void 0 !== eW && null != e0 && null != e5,
          initialData: () => eh.peekComparison(e8),
          queryKey: [...e1, "comparison", { selectedId: e$, baseline: eW }],
          queryFn: (e) => {
            let { signal: t } = e
            if (null == e0 || null == e5) throw Error("The comparison snapshots are unavailable")
            return eb(e5, e0, e8, t)
          },
          staleTime: 1 / 0,
          gcTime: 0,
          retry: !1,
          placeholderData: _,
        }),
        ta = tt ? void 0 : te
      et[23] !== eb || et[24] !== e$ || et[25] !== e0
        ? ((N = (e) => {
            let { signal: t } = e
            if (null == e0) throw Error("No Page snapshot loaded")
            return eb(e0, e0, JSON.stringify([e$]), t)
          }),
          (et[23] = eb),
          (et[24] = e$),
          (et[25] = e0),
          (et[26] = N))
        : (N = et[26])
      let {
          data: to,
          isError: ti,
          error: tl,
          refetch: tc,
        } = (0, i.I)({
          enabled:
            null != e0 &&
            null == ta &&
            (!eT || e6 || tn || (void 0 === eW && !eQ && !ez) || ("previous" === eE.kind && eQ && eH)),
          initialData: () => eh.peekComparison(e8) ?? eh.peekComparison(JSON.stringify([e$])),
          queryKey: [...e1, "document", e$],
          queryFn: N,
          staleTime: 1 / 0,
          gcTime: 0,
          retry: !1,
        }),
        td = eR?.pair === e8 ? eR.index : null,
        tu = null == ta ? "pending" : "ready"
      ;(null == ta && (null == e0 || null == e5) && (tu = "loading"),
        e2 || ti || e6 || tn || ("previous" === eE.kind && eQ && eH)
          ? (tu = "error")
          : void 0 !== eW || eQ || ez
            ? null != ta && e$ === eW && (tu = "same")
            : (tu = "unavailable"))
      let tp = eT && ("loading" === tu || "pending" === tu),
        th = ta ?? (tp ? te : void 0),
        [tm, tg] = (0, d.useState)(),
        tf = tm?.snapshot === e0 ? tm : void 0,
        tx = tf ?? to ?? ta
      ;(eT && null != th ? (tx = th) : tp && (tx = tf), tm !== tx && tg(tx))
      let tv = !e2 && !ti && (null == tx || tp)
      et[27] !== eu
        ? ((E = (e) => {
            "Escape" !== e.key || e.defaultPrevented || (e.stopPropagation(), eu())
          }),
          (et[27] = eu),
          (et[28] = E))
        : (E = et[28])
      let ty = E
      et[29] !== eC || et[30] !== eT
        ? ((T = (e) => {
            ;(eD(null == e ? { kind: "current" } : { kind: "checkpoint", checkpointId: e.checkpoint_id }),
              !eT && (ew(e), null != eC && (null == e || e.through_sequence > eC.through_sequence) && eN(null)))
          }),
          (et[29] = eC),
          (et[30] = eT),
          (et[31] = T))
        : (T = et[31])
      let tb = T,
        tj = function (e) {
          ;("previous" === eE.kind &&
            void 0 !== eW &&
            eD(null == eW ? { kind: "current" } : { kind: "checkpoint", checkpointId: eW }),
            eN(e),
            void 0 === eW && null != e && e === eG?.at(-1) && eK && eV())
        },
        t_ = eT ? eG?.find((e) => e.checkpoint_id === eW) : eP,
        tk = eT ? null != e5 && !e6 : null != e0 && !e2,
        tw = !1 !== er && ec
      et[32] !== eG ? ((L = eG ?? []), (et[32] = eG), (et[33] = L)) : (L = et[33])
      let tM = eO?.pages[0]?.current_editor_summary
      ;(et[34] !== eV || et[35] !== eK
        ? ((P = eK
            ? () => {
                eV()
              }
            : void 0),
          (et[34] = eV),
          (et[35] = eK),
          (et[36] = P))
        : (P = et[36]),
        et[37] === Symbol.for("react.memo_cache_sentinel")
          ? (($ = (e) => eD(null == e ? { kind: "current" } : { kind: "checkpoint", checkpointId: e })), (et[37] = $))
          : ($ = et[37]),
        et[38] !== tv ||
        et[39] !== ex ||
        et[40] !== eu ||
        et[41] !== ep ||
        et[42] !== eo ||
        et[43] !== en ||
        et[44] !== tk ||
        et[45] !== t_ ||
        et[46] !== ei ||
        et[47] !== er
          ? ((R =
              null != t_ && null != ep
                ? (0, r.jsx)(
                    Q.S,
                    {
                      realtimeSession: en,
                      visible: er,
                      pageId: eo,
                      streamKind: ei,
                      version: t_,
                      ready: tk && !tv,
                      signal: ex.signal,
                      onRestore: ep,
                      onRestored: eu,
                    },
                    t_.checkpoint_id,
                  )
                : null),
            (et[38] = tv),
            (et[39] = ex),
            (et[40] = eu),
            (et[41] = ep),
            (et[42] = eo),
            (et[43] = en),
            (et[44] = tk),
            (et[45] = t_),
            (et[46] = ei),
            (et[47] = er),
            (et[48] = R))
          : (R = et[48]),
        et[49] !== td ||
        et[50] !== eE ||
        et[51] !== ta?.changes.length ||
        et[52] !== tu ||
        et[53] !== eV ||
        et[54] !== eK ||
        et[55] !== eB ||
        et[56] !== eU ||
        et[57] !== eF ||
        et[58] !== ec ||
        et[59] !== eQ ||
        et[60] !== eo ||
        et[61] !== e8 ||
        et[62] !== ej ||
        et[63] !== eZ ||
        et[64] !== en ||
        et[65] !== t_ ||
        et[66] !== tj ||
        et[67] !== eP ||
        et[68] !== eT ||
        et[69] !== eG ||
        et[70] !== er
          ? ((q = (e) =>
              (0, r.jsx)(ev, {
                pageId: eo,
                realtimeSession: en,
                visible: !1 !== er && ec,
                selectionControls: e,
                versions: eG ?? [],
                selectedVersion: eP,
                previousVersion: eZ,
                showChanges: eT,
                onShowChangesChange: (e) => {
                  ;(e ? null != ej && eD({ kind: "checkpoint", checkpointId: ej.checkpoint_id }) : ew(t_ ?? null),
                    eL(e),
                    e && "previous" === eE.kind && eQ && eV())
                },
                baselineSelection: eE,
                onLoadMore: eK
                  ? () => {
                      eV()
                    }
                  : void 0,
                isLoadingMore: eF,
                isLoadMoreError: eU,
                loadMoreError: eB,
                onBaselineChange: (e) => {
                  ;(eD(e), "previous" === e.kind && eQ && eV())
                },
                activeChange: td,
                changeCount: ta?.changes.length ?? null,
                onNavigateChange: (e) => eq({ pair: e8, index: e }),
                onSelectVersion: tj,
                comparisonStatus: tu,
              })),
            (et[49] = td),
            (et[50] = eE),
            (et[51] = ta?.changes.length),
            (et[52] = tu),
            (et[53] = eV),
            (et[54] = eK),
            (et[55] = eB),
            (et[56] = eU),
            (et[57] = eF),
            (et[58] = ec),
            (et[59] = eQ),
            (et[60] = eo),
            (et[61] = e8),
            (et[62] = ej),
            (et[63] = eZ),
            (et[64] = en),
            (et[65] = t_),
            (et[66] = tj),
            (et[67] = eP),
            (et[68] = eT),
            (et[69] = eG),
            (et[70] = er),
            (et[71] = q))
          : (q = et[71]),
        et[72] !== ez ? ((O = ez ? (0, r.jsx)(D, {}) : null), (et[72] = ez), (et[73] = O)) : (O = et[73]),
        et[74] !== eH ||
        et[75] !== eB ||
        et[76] !== eU ||
        et[77] !== ec ||
        et[78] !== eo ||
        et[79] !== en ||
        et[80] !== eY ||
        et[81] !== er
          ? ((V =
              eH && !eU
                ? (0, r.jsx)(eI, {
                    pageId: eo,
                    realtimeSession: en,
                    visible: !1 !== er && ec,
                    kind: "history",
                    error: eB,
                    onRetry: () => {
                      eY()
                    },
                  })
                : null),
            (et[74] = eH),
            (et[75] = eB),
            (et[76] = eU),
            (et[77] = ec),
            (et[78] = eo),
            (et[79] = en),
            (et[80] = eY),
            (et[81] = er),
            (et[82] = V))
          : (V = et[82]),
        et[83] !== eG?.length
          ? ((K =
              eG?.length === 0
                ? (0, r.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, r.jsx)(p.A, {
                      id: "codex.page.versions.noSavedVersions",
                      defaultMessage: "No saved versions yet",
                    }),
                  })
                : null),
            (et[83] = eG?.length),
            (et[84] = K))
          : (K = et[84]),
        et[85] !== eW ||
        et[86] !== eB ||
        et[87] !== eU ||
        et[88] !== eF ||
        et[89] !== eX ||
        et[90] !== eu ||
        et[91] !== eo ||
        et[92] !== en ||
        et[93] !== tj ||
        et[94] !== tb ||
        et[95] !== e$ ||
        et[96] !== eT ||
        et[97] !== tw ||
        et[98] !== L ||
        et[99] !== tM ||
        et[100] !== P ||
        et[101] !== R ||
        et[102] !== q ||
        et[103] !== O ||
        et[104] !== V ||
        et[105] !== K
          ? ((F = (0, r.jsxs)(Y, {
              pageId: eo,
              realtimeSession: en,
              visible: tw,
              showHeader: !1,
              selectedId: e$,
              baselineId: eW,
              showChanges: eT,
              versions: L,
              names: eX,
              currentSummary: tM,
              onLoadMore: P,
              isLoadingMore: eF,
              isLoadMoreError: eU,
              loadMoreError: eB,
              onBaselineChange: $,
              onSelect: tb,
              onSelectEnd: tj,
              onClose: eu,
              restoreAction: R,
              renderControls: q,
              children: [O, V, K],
            })),
            (et[85] = eW),
            (et[86] = eB),
            (et[87] = eU),
            (et[88] = eF),
            (et[89] = eX),
            (et[90] = eu),
            (et[91] = eo),
            (et[92] = en),
            (et[93] = tj),
            (et[94] = tb),
            (et[95] = e$),
            (et[96] = eT),
            (et[97] = tw),
            (et[98] = L),
            (et[99] = tM),
            (et[100] = P),
            (et[101] = R),
            (et[102] = q),
            (et[103] = O),
            (et[104] = V),
            (et[105] = K),
            (et[106] = F))
          : (F = et[106]))
      let tS = F,
        tA = eT && ((e6 && eW !== e$) || tn || ("previous" === eE.kind && eQ && eH)),
        tC = e2 || ti
      ;(et[107] !== eg
        ? ((U = eg.formatMessage({ id: "codex.page.versions.workspaceLabel", defaultMessage: "Page version history" })),
          (et[107] = eg),
          (et[108] = U))
        : (U = et[108]),
        et[109] !== e6 ||
        et[110] !== e7 ||
        et[111] !== tl ||
        et[112] !== tn ||
        et[113] !== tA ||
        et[114] !== tr ||
        et[115] !== tC ||
        et[116] !== eV ||
        et[117] !== eB ||
        et[118] !== eQ ||
        et[119] !== eo ||
        et[120] !== en ||
        et[121] !== e9 ||
        et[122] !== tc ||
        et[123] !== ts ||
        et[124] !== e4 ||
        et[125] !== e2 ||
        et[126] !== e3 ||
        et[127] !== er
          ? ((z =
              tA || tC
                ? (0, r.jsxs)("div", {
                    className: "pt-[var(--page-header-clearance,0px)]",
                    children: [
                      tA
                        ? (0, r.jsx)(eI, {
                            pageId: eo,
                            realtimeSession: en,
                            visible: er,
                            kind: "comparison",
                            error: e7 ?? tr ?? eB,
                            onRetry: () => {
                              ;(e6 ? e9() : tn && ts(), eQ && eV())
                            },
                          })
                        : null,
                      tC
                        ? (0, r.jsx)(eI, {
                            pageId: eo,
                            realtimeSession: en,
                            visible: er,
                            error: e3 ?? tl,
                            onRetry: () => {
                              e2 ? e4() : tc()
                            },
                          })
                        : null,
                    ],
                  })
                : null),
            (et[109] = e6),
            (et[110] = e7),
            (et[111] = tl),
            (et[112] = tn),
            (et[113] = tA),
            (et[114] = tr),
            (et[115] = tC),
            (et[116] = eV),
            (et[117] = eB),
            (et[118] = eQ),
            (et[119] = eo),
            (et[120] = en),
            (et[121] = e9),
            (et[122] = tc),
            (et[123] = ts),
            (et[124] = e4),
            (et[125] = e2),
            (et[126] = e3),
            (et[127] = er),
            (et[128] = z))
          : (z = et[128]))
      let tI = (tA || tC) && "[--page-header-clearance:0px]"
      et[129] !== tI
        ? ((H = (0, l.A)("relative flex min-h-0 flex-1 flex-col", tI)), (et[129] = tI), (et[130] = H))
        : (H = et[130])
      let tN = `flex min-h-0 flex-1 flex-col${tp ? " invisible" : ""}`,
        tE = tp || void 0
      return (
        et[131] !== td ||
        et[132] !== eW ||
        et[133] !== ti ||
        et[134] !== ta ||
        et[135] !== tp ||
        et[136] !== tx ||
        et[137] !== th ||
        et[138] !== eo ||
        et[139] !== en ||
        et[140] !== e$ ||
        et[141] !== eP?.created_at ||
        et[142] !== eT ||
        et[143] !== e2 ||
        et[144] !== eG ||
        et[145] !== er
          ? ((B =
              e2 || ti || null == tx
                ? null
                : (0, r.jsx)(
                    f.t,
                    {
                      name: "PageVersionComparison",
                      fallback: (e) =>
                        (0, r.jsx)("div", {
                          className: "pt-[var(--page-header-clearance,0px)]",
                          children: (0, r.jsx)(eI, {
                            pageId: eo,
                            realtimeSession: en,
                            visible: !1 !== er && !tp,
                            errorUiType: a.CodexPagesErrorUiType.CODEX_PAGES_ERROR_UI_TYPE_RENDER_ERROR,
                            error: e.error,
                            onRetry: () => e.resetError(),
                          }),
                        }),
                      children: (0, r.jsx)(C.M, {
                        pageId: eo,
                        comparison: tx,
                        baselineDate:
                          null == eW
                            ? eW
                            : eG?.find((e) => {
                                let { checkpoint_id: t } = e
                                return t === eW
                              })?.created_at,
                        selectedDate: eP?.created_at ?? null,
                        showChanges: eT && null != th,
                        activeChangeId: null == td ? null : (ta?.changes[td]?.id ?? null),
                      }),
                    },
                    e$,
                  )),
            (et[131] = td),
            (et[132] = eW),
            (et[133] = ti),
            (et[134] = ta),
            (et[135] = tp),
            (et[136] = tx),
            (et[137] = th),
            (et[138] = eo),
            (et[139] = en),
            (et[140] = e$),
            (et[141] = eP?.created_at),
            (et[142] = eT),
            (et[143] = e2),
            (et[144] = eG),
            (et[145] = er),
            (et[146] = B))
          : (B = et[146]),
        et[147] !== tp || et[148] !== tN || et[149] !== tE || et[150] !== B
          ? ((G = (0, r.jsx)("div", { className: tN, "aria-hidden": tE, inert: tp, children: B })),
            (et[147] = tp),
            (et[148] = tN),
            (et[149] = tE),
            (et[150] = B),
            (et[151] = G))
          : (G = et[151]),
        et[152] !== tp || et[153] !== tv
          ? ((J = tv
              ? (0, r.jsx)("div", {
                  className: "absolute inset-0 flex flex-col pt-[var(--page-header-clearance,0px)]",
                  children: (0, r.jsx)(I.f, { comparison: tp }),
                })
              : null),
            (et[152] = tp),
            (et[153] = tv),
            (et[154] = J))
          : (J = et[154]),
        et[155] !== tv || et[156] !== H || et[157] !== G || et[158] !== J
          ? ((Z = (0, r.jsxs)("div", { className: H, "aria-busy": tv, children: [G, J] })),
            (et[155] = tv),
            (et[156] = H),
            (et[157] = G),
            (et[158] = J),
            (et[159] = Z))
          : (Z = et[159]),
        et[160] !== ty || et[161] !== U || et[162] !== z || et[163] !== Z
          ? ((W = (0, r.jsxs)("section", {
              className: "flex min-h-0 min-w-0 flex-1 flex-col",
              "aria-label": U,
              "data-page-version-history": !0,
              onKeyDown: ty,
              children: [z, Z],
            })),
            (et[160] = ty),
            (et[161] = U),
            (et[162] = z),
            (et[163] = Z),
            (et[164] = W))
          : (W = et[164]),
        et[165] !== ec || et[166] !== eu || et[167] !== eo || et[168] !== ed || et[169] !== tS
          ? ((X =
              null == ed
                ? (0, r.jsx)(b.D, {
                    open: ec,
                    pageId: eo,
                    view: "versions",
                    canViewEdits: !1,
                    canViewHistory: !1,
                    onClose: eu,
                    versions: tS,
                  })
                : ed(tS)),
            (et[165] = ec),
            (et[166] = eu),
            (et[167] = eo),
            (et[168] = ed),
            (et[169] = tS),
            (et[170] = X))
          : (X = et[170]),
        et[171] !== W || et[172] !== X
          ? ((ee = (0, r.jsxs)("div", {
              className: "@container/page-activity relative flex min-h-0 flex-1",
              children: [W, X],
            })),
            (et[171] = W),
            (et[172] = X),
            (et[173] = ee))
          : (ee = et[173]),
        ee
      )
    }
    function e_(e) {
      return null != e
    }
    function ek(e) {
      return e.actor_displays?.map(ew) ?? []
    }
    function ew(e) {
      return [e.account_user_id, e.display_name]
    }
    function eM(e, t) {
      return t.through_sequence - e.through_sequence
    }
    function eS(e) {
      return e.items
    }
    function eA(e) {
      return e.next_cursor ?? void 0
    }
    function eC(e) {
      let t,
        n,
        a,
        o,
        i,
        l = (0, s.c)(11),
        { pageId: c, realtimeSession: d, visible: u, onClose: h } = e
      return (
        l[0] !== c || l[1] !== d || l[2] !== u
          ? ((t = (0, r.jsx)(y.It, {
              pageId: c,
              session: d,
              visible: u,
              operation: "pages.version.history",
              kind: "access",
              recoveryUi: "notice",
            })),
            (l[0] = c),
            (l[1] = d),
            (l[2] = u),
            (l[3] = t))
          : (t = l[3]),
        l[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, r.jsx)(p.A, {
              id: "codex.page.versions.sessionUnavailable",
              defaultMessage: "Version history is no longer available. Your account or Page access may have changed",
            })),
            (l[4] = n))
          : (n = l[4]),
        l[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, r.jsx)(p.A, { id: "codex.space.page.activity.close", defaultMessage: "Close page activity" })),
            (l[5] = a))
          : (a = l[5]),
        l[6] !== h
          ? ((o = (0, r.jsx)(g.$, { autoFocus: !0, color: "secondary", size: "compact", onClick: h, children: a })),
            (l[6] = h),
            (l[7] = o))
          : (o = l[7]),
        l[8] !== t || l[9] !== o
          ? ((i = (0, r.jsxs)("div", {
              className:
                "mt-[var(--page-header-clearance,0px)] flex items-center justify-between gap-3 p-panel text-sm text-secondary select-none",
              role: "alert",
              children: [t, n, o],
            })),
            (l[8] = t),
            (l[9] = o),
            (l[10] = i))
          : (i = l[10]),
        i
      )
    }
    function eI(e) {
      let t,
        n,
        a,
        o,
        i,
        l,
        c,
        d = (0, s.c)(22),
        { pageId: u, realtimeSession: h, visible: m, kind: f, error: x, errorUiType: v, onRetry: b } = e,
        j = void 0 === f ? "preview" : f,
        _ = "pages.version.load"
      return (
        "history" === j && (_ = "pages.version.history"),
        "comparison" === j && (_ = "pages.version.compare"),
        d[0] !== x || d[1] !== v || d[2] !== _ || d[3] !== u || d[4] !== h || d[5] !== m
          ? ((t = (0, r.jsx)(y.It, {
              pageId: u,
              session: h,
              visible: m,
              operation: _,
              error: x,
              errorUiType: v,
              kind: "load",
              recoveryUi: "notice",
            })),
            (d[0] = x),
            (d[1] = v),
            (d[2] = _),
            (d[3] = u),
            (d[4] = h),
            (d[5] = m),
            (d[6] = t))
          : (t = d[6]),
        d[7] !== j
          ? ((n =
              "history" === j
                ? (0, r.jsx)(p.A, {
                    id: "codex.page.versions.historyError",
                    defaultMessage: "Could not load version history",
                  })
                : null),
            (d[7] = j),
            (d[8] = n))
          : (n = d[8]),
        d[9] !== j
          ? ((a =
              "comparison" === j
                ? (0, r.jsx)(p.A, {
                    id: "codex.page.versions.comparisonError",
                    defaultMessage: "Could not compare these versions",
                  })
                : null),
            (d[9] = j),
            (d[10] = a))
          : (a = d[10]),
        d[11] !== j
          ? ((o =
              "preview" === j
                ? (0, r.jsx)(p.A, {
                    id: "codex.page.versions.previewError",
                    defaultMessage: "Could not load this version",
                  })
                : null),
            (d[11] = j),
            (d[12] = o))
          : (o = d[12]),
        d[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, r.jsx)(p.A, { id: "codex.page.versions.retry", defaultMessage: "Try again" })), (d[13] = i))
          : (i = d[13]),
        d[14] !== b
          ? ((l = (0, r.jsx)(g.$, { color: "secondary", size: "compact", onClick: b, children: i })),
            (d[14] = b),
            (d[15] = l))
          : (l = d[15]),
        d[16] !== t || d[17] !== n || d[18] !== a || d[19] !== o || d[20] !== l
          ? ((c = (0, r.jsxs)("div", {
              className: "flex items-center justify-between gap-3 p-panel text-sm text-secondary",
              role: "alert",
              children: [t, n, a, o, l],
            })),
            (d[16] = t),
            (d[17] = n),
            (d[18] = a),
            (d[19] = o),
            (d[20] = l),
            (d[21] = c))
          : (c = d[21]),
        c
      )
    }
  },
  TYpa(e, t, n) {
    n.d(t, { t: () => u })
    var r = n("alUj"),
      s = n("niyd"),
      a = n("on57"),
      o = n("H5Qk"),
      i = n("Uokk"),
      l = n("KIKs"),
      c = n("AApV")
    function d(e) {
      let t,
        n,
        a,
        o,
        i = (0, s.c)(15),
        { animate: l, fromIndex: d, toIndex: u, fromControl: p, toControl: h, activeEndpoint: m } = e,
        g = (0, c.useRef)(null),
        [f, x] = (0, c.useState)(null)
      ;(i[0] !== d || i[1] !== u
        ? ((t = () => {
            let e = g.current?.parentElement
            if (null == e) return
            let t = e.querySelector(`[data-version-history-index="${d}"]`),
              n = e.querySelector(`[data-version-history-index="${u}"]`)
            if (null == t || null == n) return
            let r = () => {
              let r = e.getBoundingClientRect(),
                s = t.getBoundingClientRect(),
                a = n.getBoundingClientRect(),
                o = e.offsetWidth > 0 ? r.width / e.offsetWidth : 1,
                i = { from: (s.top + s.height / 2 - r.top) / o, to: (a.top + a.height / 2 - r.top) / o }
              x((e) => (e?.from === i.from && e.to === i.to ? e : i))
            }
            r()
            let s = new ResizeObserver(r)
            return (s.observe(e), s.observe(t), s.observe(n), () => s.disconnect())
          }),
          (n = [d, u]),
          (i[0] = d),
          (i[1] = u),
          (i[2] = t),
          (i[3] = n))
        : ((t = i[2]), (n = i[3])),
        (0, c.useLayoutEffect)(t, n))
      let v = `translateY(${f?.from ?? 0}px)`,
        y = `translateY(${f?.to ?? 0}px)`,
        b = d === u
      return (
        i[4] !== m || i[5] !== p || i[6] !== v || i[7] !== f || i[8] !== b || i[9] !== h || i[10] !== y
          ? ((a =
              null != f
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)("div", {
                        "aria-hidden": !0,
                        className:
                          "absolute top-0 left-1/2 h-px w-px origin-top -translate-x-1/2 bg-text-secondary opacity-50 transition-transform duration-basic ease-enter-snappy group-data-[animate=false]/timeline:transition-none motion-reduce:transition-none",
                        style: { transform: `translateY(${f.from}px) scaleY(${f.to - f.from})` },
                      }),
                      (0, r.jsx)("div", {
                        className: `absolute top-0 z-10 flex w-full justify-center transition-transform duration-basic ease-enter-snappy group-data-[animate=false]/timeline:transition-none motion-reduce:transition-none ${b && "from" !== m ? "invisible" : ""}`,
                        style: { transform: v },
                        children: (0, r.jsx)("div", { className: "pointer-events-auto -translate-y-1/2", children: p }),
                      }),
                      (0, r.jsx)("div", {
                        className: `absolute top-0 z-10 flex w-full justify-center transition-transform duration-basic ease-enter-snappy group-data-[animate=false]/timeline:transition-none motion-reduce:transition-none ${b && "from" === m ? "invisible" : ""}`,
                        style: { transform: y },
                        children: (0, r.jsx)("div", { className: "pointer-events-auto -translate-y-1/2", children: h }),
                      }),
                    ],
                  })
                : null),
            (i[4] = m),
            (i[5] = p),
            (i[6] = v),
            (i[7] = f),
            (i[8] = b),
            (i[9] = h),
            (i[10] = y),
            (i[11] = a))
          : (a = i[11]),
        i[12] !== l || i[13] !== a
          ? ((o = (0, r.jsx)("div", {
              ref: g,
              className: "group/timeline pointer-events-none absolute inset-y-0 end-0 w-6",
              "data-animate": l,
              children: a,
            })),
            (i[12] = l),
            (i[13] = a),
            (i[14] = o))
          : (o = i[14]),
        o
      )
    }
    function u(e) {
      let t,
        n,
        c = (0, s.c)(31),
        { items: u, getDate: f, getKey: x, renderItem: v, label: y, current: b, comparison: j, continuation: _ } = e,
        k = (0, l.wv)()
      if (
        c[0] !== j ||
        c[1] !== _ ||
        c[2] !== b ||
        c[3] !== f ||
        c[4] !== x ||
        c[5] !== u ||
        c[6] !== y ||
        c[7] !== k ||
        c[8] !== v
      ) {
        n = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            s,
            l,
            w,
            M,
            S,
            A = new Date(k)
          if ((A.setDate(A.getDate() - 1), c[11] !== f || c[12] !== u)) {
            for (let t of ((e = new Map()), u)) {
              let n = new Date(f(t)),
                r = n.toDateString(),
                s = e.get(r)
              null == s ? e.set(r, { date: n, items: [t] }) : s.items.push(t)
            }
            ;((c[11] = f), (c[12] = u), (c[13] = e))
          } else e = c[13]
          c[14] !== e ? ((s = Array.from(e)), (c[14] = e), (c[15] = s)) : (s = c[15])
          let C = s,
            I = null != b,
            N = null != j
          c[16] !== x || c[17] !== C || c[18] !== N || c[19] !== I
            ? ((l = N
                ? new Map(
                    [
                      ...(I ? [null] : []),
                      ...C.flatMap((e) => {
                        let [, t] = e
                        return t.items.map(x)
                      }),
                    ].map(p),
                  )
                : void 0),
              (c[16] = x),
              (c[17] = C),
              (c[18] = N),
              (c[19] = I),
              (c[20] = l))
            : (l = c[20])
          let E = l,
            D = j?.renderNodeControl
          c[21] !== x || c[22] !== I || c[23] !== u || c[24] !== D
            ? ((w = null == D ? void 0 : new Map([[null, I ? D(null) : void 0], ...u.map((e) => [x(e), D(e)])])),
              (c[21] = x),
              (c[22] = I),
              (c[23] = u),
              (c[24] = D),
              (c[25] = w))
            : (w = c[25])
          let T = w,
            L = j?.showChanges
              ? { fromIndex: void 0 === j.fromKey ? -1 : (E?.get(j.fromKey) ?? -1), toIndex: E?.get(j.toKey) ?? -1 }
              : void 0,
            P = null == j && "gap-3"
          ;(c[26] !== P
            ? ((M = (0, a.A)("group/version-history flex flex-col select-none", P)), (c[26] = P), (c[27] = M))
            : (M = c[27]),
            c[28] !== j || c[29] !== _
              ? ((S =
                  null != _
                    ? (0, r.jsxs)("li", {
                        className: "flex min-w-0 flex-row-reverse gap-1",
                        children: [
                          null != j ? (0, r.jsx)(g, {}) : null,
                          (0, r.jsx)("div", { className: "min-w-0 flex-1 pt-2", children: _ }),
                        ],
                      })
                    : null),
                (c[28] = j),
                (c[29] = _),
                (c[30] = S))
              : (S = c[30]))
          let $ = (0, r.jsxs)("ol", {
            "aria-label": y,
            className: M,
            "data-show-rail": j?.showChanges,
            children: [
              null == b
                ? null
                : (0, r.jsx)(m, {
                    reserveGutter: null != j,
                    index: 0,
                    control: L?.fromIndex === 0 || L?.toIndex === 0 ? void 0 : T?.get(null),
                    children: b,
                  }),
              C.map((e, t) => {
                let [n, s] = e,
                  a = (0, r.jsx)(o.XU, {
                    value: s.date,
                    month: "long",
                    day: "numeric",
                    year: s.date.getFullYear() === k.getFullYear() ? void 0 : "numeric",
                  })
                n === k.toDateString()
                  ? (a = (0, r.jsx)(i.A, { id: "codex.versionHistory.today", defaultMessage: "Today" }))
                  : n === A.toDateString() &&
                    (a = (0, r.jsx)(i.A, { id: "codex.versionHistory.yesterday", defaultMessage: "Yesterday" }))
                let l = (0, r.jsx)("h3", {
                  className: `text-sm font-medium text-secondary ${null == j ? "px-3 py-2" : "px-row-x py-1"}`,
                  children: a,
                })
                return (0, r.jsxs)(
                  "li",
                  {
                    children: [
                      null == j
                        ? l
                        : (0, r.jsxs)("div", {
                            className: "flex min-w-0 flex-row-reverse gap-1",
                            children: [
                              (0, r.jsx)(g, {}),
                              (0, r.jsx)("div", {
                                className: `min-w-0 flex-1 ${I || t > 0 ? "pt-2" : ""}`,
                                children: l,
                              }),
                            ],
                          }),
                      (0, r.jsx)("ol", {
                        children: s.items.map((e) => {
                          let t = E?.get(x(e)) ?? -1
                          return (0, r.jsx)(
                            m,
                            {
                              reserveGutter: null != j,
                              index: t,
                              itemKey: x(e),
                              control: L?.fromIndex === t || L?.toIndex === t ? void 0 : T?.get(x(e)),
                              children: (0, r.jsx)(h, { item: e, renderItem: v }),
                            },
                            x(e),
                          )
                        }),
                      }),
                    ],
                  },
                  n,
                )
              }),
              S,
            ],
          })
          if (null == j) {
            n = $
            break e
          }
          t = (0, r.jsxs)("div", {
            className: "relative -mx-[var(--padding-row-x)]",
            children: [
              $,
              null != L && L.fromIndex >= 0 && L.toIndex >= 0
                ? (0, r.jsx)(d, {
                    animate: j.animate ?? !0,
                    fromIndex: L.fromIndex,
                    toIndex: L.toIndex,
                    activeEndpoint: j.activeEndpoint,
                    fromControl: j.fromControl?.(L.fromIndex),
                    toControl: j.toControl?.(L.toIndex),
                  })
                : null,
            ],
          })
        }
        ;((c[0] = j),
          (c[1] = _),
          (c[2] = b),
          (c[3] = f),
          (c[4] = x),
          (c[5] = u),
          (c[6] = y),
          (c[7] = k),
          (c[8] = v),
          (c[9] = t),
          (c[10] = n))
      } else ((t = c[9]), (n = c[10]))
      return n !== Symbol.for("react.early_return_sentinel") ? n : t
    }
    function p(e, t) {
      return [e, t]
    }
    function h(e) {
      let t,
        n,
        a = (0, s.c)(5),
        { item: o, renderItem: i } = e
      return (
        a[0] !== o || a[1] !== i ? ((t = i(o)), (a[0] = o), (a[1] = i), (a[2] = t)) : (t = a[2]),
        a[3] !== t ? ((n = (0, r.jsx)(r.Fragment, { children: t })), (a[3] = t), (a[4] = n)) : (n = a[4]),
        n
      )
    }
    function m(e) {
      let t,
        n,
        a,
        o = (0, s.c)(11),
        { reserveGutter: i, index: l, itemKey: c, children: d, control: u } = e
      if (!i) {
        let e
        return (o[0] !== d ? ((e = (0, r.jsx)("li", { children: d })), (o[0] = d), (o[1] = e)) : (e = o[1]), e)
      }
      return (
        o[2] !== u ? ((t = (0, r.jsx)(g, { control: u })), (o[2] = u), (o[3] = t)) : (t = o[3]),
        o[4] !== d
          ? ((n = (0, r.jsx)("div", { className: "min-w-0 flex-1", children: d })), (o[4] = d), (o[5] = n))
          : (n = o[5]),
        o[6] !== l || o[7] !== c || o[8] !== t || o[9] !== n
          ? ((a = (0, r.jsx)("li", {
              children: (0, r.jsxs)("div", {
                className: "flex min-w-0 flex-row-reverse gap-1",
                "data-version-history-index": l,
                "data-version-history-key": c,
                children: [t, n],
              }),
            })),
            (o[6] = l),
            (o[7] = c),
            (o[8] = t),
            (o[9] = n),
            (o[10] = a))
          : (a = o[10]),
        a
      )
    }
    function g(e) {
      let t,
        n,
        a = (0, s.c)(4),
        { control: o } = e
      return (
        a[0] !== o
          ? ((t =
              null != o
                ? (0, r.jsx)("span", {
                    className: "absolute inset-0 z-10 flex items-center justify-center",
                    children: o,
                  })
                : null),
            (a[0] = o),
            (a[1] = t))
          : (t = a[1]),
        a[2] !== t
          ? ((n = (0, r.jsx)("span", {
              className:
                "relative flex w-6 shrink-0 items-center justify-center group-data-[show-rail=false]/version-history:hidden",
              children: t,
            })),
            (a[2] = t),
            (a[3] = n))
          : (n = a[3]),
        n
      )
    }
  },
  XbZH(e, t, n) {
    let r = (0, n("xvF4").a)({
      name: "chevron-up-md-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.475098, y: 4.946289, width: 9.049683, height: 4.911621 },
        visualBounds: { x: 3.475098, y: 4.946289, width: 9.049683, height: 4.911621 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.475098, y: 4.946289, width: 9.049683, height: 4.911621 },
        center: { x: 7.99994, y: 7.4021 },
        insets: { top: 4.946289, right: 3.475219, bottom: 6.14209, left: 3.475098 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.99994, y: 7.4021 }, foreground: { x: 7.99994, y: 7.4021 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.625 9.7c0.2125 0.2125 0.5375 0.2125 0.75 0 0.2-0.2 0.2-0.5375 0-0.7375l-3.7625-3.7625c-0.3375-0.3375-0.8875-0.3375-1.225 0l-3.7625 3.7625c-0.2 0.2-0.2 0.5375 0 0.7375 0.2125 0.2125 0.5375 0.2125 0.75 0l3.625-3.625 3.625 3.625z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { V: r })
  },
}
//# sourceMappingURL=135977.8d57da96f4.js.map
