export const __rspack_esm_ids = [470057]
export const __webpack_modules__ = {
  zjpG(e, t, n) {
    var i = n("alUj"),
      a = n("niyd"),
      s = n("on57"),
      r = n("Uokk")
    n.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            n,
            l,
            o = (0, a.c)(5),
            { className: d } = e
          return (
            o[0] !== d ? ((t = (0, s.A)("last:hidden", d)), (o[0] = d), (o[1] = t)) : (t = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, i.jsx)(r.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (o[2] = n))
              : (n = o[2]),
            o[3] !== t
              ? ((l = (0, i.jsx)("span", { "aria-hidden": !0, className: t, children: n })), (o[3] = t), (o[4] = l))
              : (l = o[4]),
            l
          )
        },
      },
    )
  },
  QvRd(e, t, n) {
    var i = n("alUj"),
      a = n("Uokk"),
      s = n("H5Qk")
    let r = {
      runtimeUpdateFailed: (0, s.YK)({
        title: { id: "environmentSetup.banner.runtimeUpdateFailed.title", defaultMessage: "Draft saved" },
        body: {
          id: "environmentSetup.banner.runtimeUpdateFailed.body",
          defaultMessage: "The build environment update needs attention. Reload the draft before retrying",
        },
      }),
      settingsConflict: (0, s.YK)({
        title: { id: "environmentSetup.banner.settingsConflict.title", defaultMessage: "Review your settings" },
        body: {
          id: "environmentSetup.banner.settingsConflict.body",
          defaultMessage: "These settings changed or are in use. Review them before trying again.",
        },
      }),
      reviewSettings: (0, s.YK)({
        title: { id: "environmentSetup.banner.reviewSettings.title", defaultMessage: "Review your settings" },
        body: {
          id: "environmentSetup.banner.reviewSettings.body",
          defaultMessage: "Fix the highlighted fields before saving.",
        },
      }),
      saveFailed: (0, s.YK)({
        title: { id: "environmentSetup.banner.saveFailed.title", defaultMessage: "Couldn\u2019t save changes" },
        body: {
          id: "environmentSetup.banner.saveFailed.body",
          defaultMessage: "Some changes couldn\u2019t be saved. Review the details and try again.",
        },
      }),
      networkPolicyLimit: (0, s.YK)({
        title: {
          id: "threadEnvironment.networkPolicyLimit.title",
          defaultMessage: "This environment limits network access",
        },
        body: {
          id: "threadEnvironment.networkPolicyLimit.body",
          defaultMessage:
            "Turn off all public internet access or remove domains this environment doesn\u2019t allow. For broader access, configure an environment in Settings \u2192 Codex Cloud and start a new thread with it.",
        },
      }),
      saveUnconfirmed: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.saveUnconfirmed.title",
          defaultMessage: "Couldn\u2019t confirm changes were saved",
        },
        body: {
          id: "environmentSetup.banner.saveUnconfirmed.body",
          defaultMessage: "Your edits are still here. Review the save details before trying again.",
        },
      }),
      saveAuthentication: (0, s.YK)({
        title: { id: "environmentSetup.banner.saveAuthentication.title", defaultMessage: "Check your sign-in" },
        body: {
          id: "environmentSetup.banner.saveAuthentication.body",
          defaultMessage: "Use the account and workspace where you started setup, then try saving again.",
        },
      }),
      saveDenied: (0, s.YK)({
        title: { id: "environmentSetup.banner.saveDenied.title", defaultMessage: "Access denied" },
        body: {
          id: "environmentSetup.banner.saveDenied.body",
          defaultMessage:
            "You don\u2019t have permission to save these changes. Check your account and environment access.",
        },
      }),
      missingRepositoryRef: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.missingRepositoryRef.title",
          defaultMessage: "Couldn\u2019t publish environment",
        },
        body: {
          id: "environmentSetup.banner.missingRepositoryRef.body",
          defaultMessage:
            "GitHub couldn\u2019t find a branch, tag, or commit. Ask Codex to switch to a published commit.",
        },
      }),
      publishFailed: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.publishFailed.title",
          defaultMessage: "Couldn\u2019t publish environment",
        },
        body: {
          id: "environmentSetup.banner.publishFailed.body",
          defaultMessage: "Your settings are saved. Try publishing again.",
        },
      }),
      publishIncomplete: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.publishIncomplete.title",
          defaultMessage: "Couldn\u2019t finish publishing",
        },
        body: {
          id: "environmentSetup.banner.publishIncomplete.body",
          defaultMessage: "Your setup was saved. Try again to finish publishing.",
        },
      }),
      statusUnknown: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.statusUnknown.title",
          defaultMessage: "Couldn\u2019t confirm publishing status",
        },
        body: {
          id: "environmentSetup.banner.statusUnknown.body",
          defaultMessage: "Publishing may still be running. Check its status to continue.",
        },
      }),
      reconnectFailed: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.reconnectFailed.title",
          defaultMessage: "Couldn\u2019t connect this chat",
        },
        body: {
          id: "environmentSetup.banner.reconnectFailed.body",
          defaultMessage:
            "Your environment was published, but this chat couldn\u2019t connect. Try again to reconnect.",
        },
      }),
      unsavedChangesConflict: (0, s.YK)({
        title: { id: "environmentSetup.banner.environmentChanged.title", defaultMessage: "Environment changed" },
        body: {
          id: "environmentSetup.banner.unsavedChangesConflict.body",
          defaultMessage:
            "Your unsaved edits conflict with newer settings. Discard them to load the latest saved version",
        },
      }),
      environmentChanged: (0, s.YK)({
        title: { id: "environmentSetup.banner.environmentChanged.title", defaultMessage: "Environment changed" },
        body: {
          id: "environmentSetup.banner.environmentChanged.body",
          defaultMessage: "Load the latest settings and review your changes before saving.",
        },
      }),
      draftLocked: (0, s.YK)({
        title: { id: "environmentSetup.banner.draftLocked.title", defaultMessage: "Draft unavailable" },
        body: {
          id: "environmentSetup.banner.draftLocked.body",
          defaultMessage:
            "This draft is locked, and publishing may still be running. Check its status before trying again.",
        },
      }),
      authentication: (0, s.YK)({
        title: { id: "environmentSetup.banner.authentication.title", defaultMessage: "Check your sign-in" },
        body: {
          id: "environmentSetup.banner.authentication.body",
          defaultMessage: "Use the account and workspace where you started setup, then check publishing status.",
        },
      }),
      planNotSupported: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.planNotSupported.title",
          defaultMessage: "Codex Cloud is unavailable on this plan",
        },
        body: {
          id: "environmentSetup.banner.planNotSupported.body",
          defaultMessage: "Switch to an eligible ChatGPT plan to publish this environment",
        },
      }),
      accessDenied: (0, s.YK)({
        title: { id: "environmentSetup.banner.accessDenied.title", defaultMessage: "Access denied" },
        body: {
          id: "environmentSetup.banner.accessDenied.body",
          defaultMessage: "We couldn\u2019t access the publishing status. Check your account and workspace.",
        },
      }),
      vpn: (0, s.YK)({
        title: { id: "environmentSetup.banner.vpn.title", defaultMessage: "VPN connection needs attention" },
        body: {
          id: "environmentSetup.banner.vpn.body",
          defaultMessage: "Review the VPN connection in Internet access before trying again.",
        },
      }),
      investigation: (0, s.YK)({
        title: { id: "environmentSetup.banner.investigation.title", defaultMessage: "Publishing needs investigation" },
        body: {
          id: "environmentSetup.banner.investigation.body",
          defaultMessage: "We couldn\u2019t confirm your setup was saved. Report this issue before starting again.",
        },
      }),
      openTaskFailed: (0, s.YK)({
        title: { id: "environmentSetup.banner.openTaskFailed.title", defaultMessage: "Couldn\u2019t open a chat" },
        body: {
          id: "environmentSetup.banner.openTaskFailed.body",
          defaultMessage: "Your environment is published. Try opening a new chat again.",
        },
      }),
      setupChanged: (0, s.YK)({
        title: { id: "environmentSetup.banner.setupChanged.title", defaultMessage: "Environment changed" },
        body: {
          id: "environmentSetup.banner.setupChanged.body",
          defaultMessage: "Return to the original setup to check publishing status.",
        },
      }),
      returnToSetup: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.returnToSetup.title",
          defaultMessage: "Couldn\u2019t confirm publishing status",
        },
        body: {
          id: "environmentSetup.banner.returnToSetup.body",
          defaultMessage: "Reopen this chat where you started setup to confirm publication.",
        },
      }),
      settingsUnavailable: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.settingsUnavailable.title",
          defaultMessage: "Couldn\u2019t load your settings",
        },
        body: {
          id: "environmentSetup.banner.settingsUnavailable.body",
          defaultMessage: "Try publishing again to reload your saved settings.",
        },
      }),
      connectionNeedsAttention: (0, s.YK)({
        title: { id: "environmentSetup.banner.connectionNeedsAttention.title", defaultMessage: "Review your settings" },
        body: {
          id: "environmentSetup.banner.connectionNeedsAttention.body",
          defaultMessage: "Review connections in Internet access before publishing.",
        },
      }),
      lockedNeedsInvestigation: (0, s.YK)({
        title: { id: "environmentSetup.banner.lockedNeedsInvestigation.title", defaultMessage: "Draft unavailable" },
        body: {
          id: "environmentSetup.banner.lockedNeedsInvestigation.body",
          defaultMessage: "An earlier publishing attempt left this draft locked. Report the issue before trying again.",
        },
      }),
      publishUnconfirmed: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.publishUnconfirmed.title",
          defaultMessage: "Couldn\u2019t confirm publishing status",
        },
        body: {
          id: "environmentSetup.banner.publishUnconfirmed.body",
          defaultMessage: "Try publishing again to check your saved settings.",
        },
      }),
      genericPublishFailed: (0, s.YK)({
        title: {
          id: "environmentSetup.banner.genericPublishFailed.title",
          defaultMessage: "Couldn\u2019t publish environment",
        },
        body: {
          id: "environmentSetup.banner.genericPublishFailed.body",
          defaultMessage: "Try publishing again. If it still fails, report the issue.",
        },
      }),
    }
    n.d(
      t,
      {},
      {
        E: function (e) {
          return { title: (0, i.jsx)(a.A, { ...r[e].title }), content: (0, i.jsx)(a.A, { ...r[e].body }) }
        },
      },
    )
  },
  PErd(e, t, n) {
    var i = n("alUj"),
      a = n("niyd"),
      s = n("fo2r"),
      r = n("F5fM"),
      l = n("I0Zh")
    function o(e) {
      let { conversationId: t } = e
      return ((0, s._U)(l.o, t), null)
    }
    n.d(
      t,
      {},
      {
        _: function (e) {
          let t,
            n = (0, a.c)(2),
            { conversationId: s } = e
          return (
            n[0] !== s
              ? ((t = (0, i.jsx)(r.y9, { enabled: !1, children: (0, i.jsx)(o, { conversationId: s }) })),
                (n[0] = s),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  wgP0(e, t, n) {
    var i = n("alUj"),
      a = n("niyd"),
      s = n("fo2r"),
      r = n("AApV"),
      l = n("Uokk"),
      o = n("SPnB"),
      d = n("ygO2"),
      u = n("OWtl"),
      c = n("nply"),
      m = n("HhRW"),
      f = n("tFcq"),
      p = n("USmf"),
      h = n("BbjC"),
      g = n("pKvz"),
      v = n("f8Uq")
    function b(e) {
      let { valuesSaved: t } = e
      return t
    }
    function y(e) {
      return e + 1
    }
    n.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            n,
            S,
            x,
            _,
            j,
            w,
            M = (0, a.c)(18),
            { conversationId: A } = e,
            I = (0, s.gh)(u.u),
            k = (0, s._U)(v.Ks, A),
            [C, T] = (0, r.useState)("ready")
          M[0] !== A || M[1] !== I
            ? ((t = async () => {
                let e = I.get(m.fm, A),
                  t = I.get(m.De, A),
                  n = I.get(m.Jo, A),
                  i = I.get(p.hV, A),
                  a = () => I.get(v.b2, A).isPending || I.get(c.km, A).isPending
                if (!(null == e || null != e.approval || a())) {
                  T("pending")
                  try {
                    let { data: r } = await I.get(v.wc, A).refetch({ throwOnError: !0 }),
                      l = I.get(m.fm, A)
                    if (
                      null == l ||
                      !(0, f.mk)(l, e) ||
                      l.accountId !== I.get(o.chatGptAuthenticatedAccountId$) ||
                      l.userId !== I.get(o.chatGptAuthenticatedUserId$) ||
                      null != l.approval ||
                      l.draftConflict !== e.draftConflict ||
                      a() ||
                      r?.id !== l.configId ||
                      (null != l.draftId && r.draft?.id !== l.draftId) ||
                      I.get(m.De, A) !== t ||
                      I.get(m.Jo, A) !== n ||
                      I.get(p.hV, A) !== i
                    )
                      return void T("ready")
                    ;((0, s.Y)(I, () => {
                      ;(I.set(m.Jo, A, null),
                        I.set(p.hV, A, null),
                        I.set(m.De, A, I.get(h.Ps, A)),
                        "revision" === l.draftConflict && (0, m.e2)(I, A, { ...l, draftConflict: void 0 }),
                        (0, v.gN)(I, A),
                        I.set(f.yu, A, y))
                    }),
                      T("ready"))
                  } catch {
                    T("error")
                  }
                }
              }),
              (M[0] = A),
              (M[1] = I),
              (M[2] = t))
            : (t = M[2])
          let U = t
          ;(M[3] !== k
            ? ((n =
                k instanceof g.nu &&
                k.issues.some(b) &&
                (0, i.jsx)("p", {
                  className: "text-sm",
                  children: (0, i.jsx)(l.A, {
                    id: "environmentSetup.discard.valuesAlreadySaved",
                    defaultMessage:
                      "Some secret or variable values were already saved. Discarding unsaved changes won\u2019t undo those saves",
                  }),
                })),
              (M[3] = k),
              (M[4] = n))
            : (n = M[4]),
            M[5] !== C
              ? ((S =
                  "error" === C &&
                  (0, i.jsx)("p", {
                    role: "alert",
                    className: "text-sm",
                    children: (0, i.jsx)(l.A, {
                      id: "environmentSetup.discard.loadFailed",
                      defaultMessage: "Couldn\u2019t load the latest settings. Your unsaved changes are still here",
                    }),
                  })),
                (M[5] = C),
                (M[6] = S))
              : (S = M[6]))
          let P = "pending" === C,
            E = "pending" === C
          return (
            M[7] !== U ? ((x = () => void U()), (M[7] = U), (M[8] = x)) : (x = M[8]),
            M[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((_ = (0, i.jsx)(l.A, {
                  id: "environmentSetup.discard.unsavedChanges",
                  defaultMessage: "Discard unsaved changes",
                })),
                (M[9] = _))
              : (_ = M[9]),
            M[10] !== P || M[11] !== E || M[12] !== x
              ? ((j = (0, i.jsx)(d.$, {
                  color: "secondary",
                  size: "dialog",
                  disabled: P,
                  loading: E,
                  onClick: x,
                  children: _,
                })),
                (M[10] = P),
                (M[11] = E),
                (M[12] = x),
                (M[13] = j))
              : (j = M[13]),
            M[14] !== n || M[15] !== S || M[16] !== j
              ? ((w = (0, i.jsxs)("div", { className: "flex flex-col items-start gap-2", children: [n, S, j] })),
                (M[14] = n),
                (M[15] = S),
                (M[16] = j),
                (M[17] = w))
              : (w = M[17]),
            w
          )
        },
      },
    )
  },
  bMv2(e, t, n) {
    var i = n("fo2r"),
      a = n("SPnB"),
      s = n("OWtl"),
      r = n("V3rO")
    let l = (0, i.vP)(s.u, new Map()),
      o = (0, i.i1)(s.u, (e, { get: t }) => {
        if (null == e) return null
        let n = t(l).get(e)
        return null != n &&
          n.accountId === t(a.chatGptAuthenticatedAccountId$) &&
          n.userId === t(a.chatGptAuthenticatedUserId$) &&
          null != t(r.Pt, e)
          ? n
          : null
      })
    n.d(t, {}, { m: o, r: l })
  },
  gW5Q(e, t, n) {
    var i = n("alUj"),
      a = n("niyd"),
      s = n("Uokk"),
      r = n("MM0V"),
      l = n("bVeK")
    n.d(
      t,
      {},
      {
        E: function (e) {
          let t,
            n,
            r = (0, a.c)(3),
            { publicationFailed: o } = e,
            d = void 0 !== o && o
          return (
            r[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)(l.Gmf, { className: "text-danger" })), (r[0] = t))
              : (t = r[0]),
            r[1] !== d
              ? ((n = (0, i.jsxs)(i.Fragment, {
                  children: [
                    t,
                    d
                      ? (0, i.jsx)(s.A, {
                          id: "environmentSetup.footer.publicationFailed",
                          defaultMessage: "Couldn\u2019t publish",
                        })
                      : (0, i.jsx)(s.A, {
                          id: "environmentSetup.footer.needsAttention",
                          defaultMessage: "Needs attention",
                        }),
                  ],
                })),
                (r[1] = d),
                (r[2] = n))
              : (n = r[2]),
            n
          )
        },
        W: function (e) {
          let t,
            n,
            s,
            l,
            o,
            d = (0, a.c)(13),
            { children: u, status: c, error: m, errorActions: f } = e
          return (
            d[0] !== m || d[1] !== f
              ? ((t =
                  null != m &&
                  (0, i.jsx)(r.l, {
                    variant: "callout",
                    type: "error",
                    layout: "vertical",
                    role: "alert",
                    title: m.title,
                    content: m.content,
                    customCtas: f,
                  })),
                (d[0] = m),
                (d[1] = f),
                (d[2] = t))
              : (t = d[2]),
            d[3] !== c
              ? ((n = (0, i.jsx)("div", {
                  className: "flex min-w-0 flex-auto items-center gap-2 text-secondary",
                  children: c,
                })),
                (d[3] = c),
                (d[4] = n))
              : (n = d[4]),
            d[5] !== u
              ? ((s = (0, i.jsx)("div", {
                  className: "ms-auto flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2",
                  children: u,
                })),
                (d[5] = u),
                (d[6] = s))
              : (s = d[6]),
            d[7] !== n || d[8] !== s
              ? ((l = (0, i.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-2", children: [n, s] })),
                (d[7] = n),
                (d[8] = s),
                (d[9] = l))
              : (l = d[9]),
            d[10] !== t || d[11] !== l
              ? ((o = (0, i.jsxs)("div", {
                  className: "flex min-w-0 flex-col gap-3 text-sm select-none",
                  children: [t, l],
                })),
                (d[10] = t),
                (d[11] = l),
                (d[12] = o))
              : (o = d[12]),
            o
          )
        },
      },
    )
  },
  AJxB(e, t, n) {
    n.d(t, { d: () => eA })
    var i = n("alUj"),
      a = n("niyd"),
      s = n("fo2r"),
      r = n("Eh2x"),
      l = n("mtDM"),
      o = n("Uokk"),
      d = n("hyoK"),
      u = n("ygO2"),
      c = n("eA5w"),
      m = n("NxjN"),
      f = n("ULpA"),
      p = n("nply"),
      h = n("wuQx"),
      g = n("QvRd"),
      v = n("M5B1"),
      b = n("GjOp"),
      y = n("MM0V"),
      S = n("wgP0"),
      x = n("AApV"),
      _ = n("OWtl"),
      j = n("HhRW"),
      w = n("USmf"),
      M = n("B9et")
    function A(e) {
      let t,
        n,
        r,
        l,
        d,
        u,
        c = (0, a.c)(17),
        { conversationId: m } = e,
        f = (0, s.gh)(_.u),
        [p, h] = (0, x.useState)("available"),
        g = (0, s._U)(M.WT, m),
        v = (0, s._U)(M.SZ, m)
      return g?.phase !== "ready" || null == v
        ? null
        : (c[0] !== p
            ? ((t =
                "confirming" === p
                  ? (0, i.jsx)(o.A, {
                      id: "environmentSetup.conflict.restoreDescription",
                      defaultMessage:
                        "This replaces any unsaved edits currently in the editor, including secret and variable inputs. Review the restored changes before saving. Nothing is saved or sent to the agent by this action.",
                    })
                  : (0, i.jsx)(o.A, {
                      id: "environmentSetup.conflict.savedInputs",
                      defaultMessage:
                        "Your previous unsaved edits are still available in this window. You can restore them to the editor and review them before saving.",
                    })),
              (n =
                "confirming" === p
                  ? (0, i.jsx)(o.A, { id: "environmentSetup.conflict.restoreConfirm", defaultMessage: "Restore edits" })
                  : (0, i.jsx)(o.A, {
                      id: "environmentSetup.conflict.restoreInputs",
                      defaultMessage: "Restore unsaved edits",
                    })),
              (c[0] = p),
              (c[1] = t),
              (c[2] = n))
            : ((t = c[1]), (n = c[2])),
          c[3] !== m || c[4] !== v || c[5] !== g || c[6] !== f || c[7] !== p
            ? ((r = () => {
                let e = f.get(j.fm, m)
                if (f.get(M.WT, m) === g && e?.draftId === g.target.draftId) {
                  if ("confirming" !== p && (null != f.get(j.Jo, m) || null != f.get(w.hV, m)))
                    return void h("confirming")
                  ;(f.set(j.Jo, m, v.changes),
                    f.set(w.hV, m, null == v.inputs ? null : { ...v.inputs, requestId: void 0, secretsDraft: void 0 }),
                    (0, j.e2)(f, m, { ...e, recovery: { ...g, editsRestored: !0 } }))
                }
              }),
              (c[3] = m),
              (c[4] = v),
              (c[5] = g),
              (c[6] = f),
              (c[7] = p),
              (c[8] = r))
            : (r = c[8]),
          c[9] !== p
            ? ((l =
                "confirming" === p
                  ? (0, i.jsx)(o.A, { id: "environmentSetup.conflict.restoreCancel", defaultMessage: "Cancel" })
                  : void 0),
              (c[9] = p),
              (c[10] = l))
            : (l = c[10]),
          c[11] === Symbol.for("react.memo_cache_sentinel") ? ((d = () => h("available")), (c[11] = d)) : (d = c[11]),
          c[12] !== t || c[13] !== n || c[14] !== r || c[15] !== l
            ? ((u = (0, i.jsx)(y.l, {
                variant: "callout",
                content: t,
                primaryCtaText: n,
                onPrimaryCtaClick: r,
                secondaryCtaText: l,
                onSecondaryCtaClick: d,
              })),
              (c[12] = t),
              (c[13] = n),
              (c[14] = r),
              (c[15] = l),
              (c[16] = u))
            : (u = c[16]),
          u)
    }
    var I = n("aPIw"),
      k = n("WSqI"),
      C = n("Dgwo"),
      T = n("SPnB"),
      U = n("OFP1"),
      P = n("fYtp"),
      E = n("svjy"),
      F = n("GaA7"),
      N = n("VyEV"),
      R = n("tFcq"),
      D = n("I0Zh")
    let Y = (0, s.c4)(_.u, (e, { scope: t }) => ({
      mutationKey: ["create-environment-recovery-draft", e],
      retry: !1,
      mutationFn: async (n = "recover") => {
        let i = t.get(j.fm, e),
          a = F.appServices?.environmentConfigs
        if (i?.draftId == null || null == a) return
        let s = () =>
          !t.get(T.PO).authLoading &&
          (0, T.MI)(t, i) &&
          (0, N.x)(t.query.getData(D.w, e), t.get(U.L5)) &&
          (0, R.mk)(t.get(j.fm, e), i)
        if (!s()) return
        let r = t.get(b.Pn, e),
          l = (null != i.promotedVersionId && null == i.approval) || "base" === r || "snapshot" === r,
          o = () => t.get(f.pe, e)?.isActive === !1 || t.get(f.xp, e),
          d = (n) => {
            let a = t.get(j.fm, e)
            null != a && (0, R.mk)(a, i) && (0, j.e2)(t, e, { ...a, recovery: n })
          },
          u = t.get(M.WT, e)
        if (u?.phase === "ready") {
          if (!l || null != t.get(M.SZ, e)) return
          u = null
        }
        if (u?.phase === "unsupported") return
        let m = (0, C.V)(t, (0, c.Y)())
        if (null == u || !("target" in u)) {
          if ("check" === n || !l || !o()) return
          d({ sourceDraftId: i.draftId, phase: "creating" })
          try {
            let e = { stack: [], error: void 0, hasError: !1 }
            try {
              let t = (0, I._)(
                e,
                await a.createDraft({
                  accountId: i.accountId,
                  userId: i.userId,
                  configId: i.configId,
                  method: "POST",
                  body: { start_thread: !1 },
                }),
                !1,
              )
              if (!t.ok) return void d({ sourceDraftId: i.draftId, phase: "unconfirmed" })
              ;((u = {
                sourceDraftId: i.draftId,
                phase: null == t.data.thread_id ? "created" : "unsupported",
                target: { draftId: t.data.draft_id, environmentId: t.data.environment_id },
                clientUserMessageId: crypto.randomUUID(),
              }),
                d(u))
            } catch (t) {
              ;((e.error = t), (e.hasError = !0))
            } finally {
              ;(0, k._)(e)
            }
          } catch {
            d({ sourceDraftId: i.draftId, phase: "unconfirmed" })
            return
          }
        }
        if (!s() || "unsupported" === u.phase || !("target" in u)) return
        let p = u,
          h = () => {
            if (!s()) return
            let n = t.get(j.fm, e)
            null != n &&
              ((0, j.e2)(t, e, {
                ...n,
                draftId: p.target.draftId,
                environmentId: p.target.environmentId,
                draftConflict: void 0,
                approval: void 0,
                promotedVersionId: void 0,
                promotedTurnId: void 0,
                savedTurnId: void 0,
                reviewedDraft: void 0,
                reviewProgress: void 0,
                recovery: { ...p, phase: "ready" },
              }),
              (0, P.cx)(t, e, (0, P.J5)(t, p.target.environmentId)),
              t.query.invalidate(D.w, e))
          }
        if ("check" === n) {
          try {
            if (
              (
                await m.listThreadTurns(e, { limit: 50, itemLimit: 10, itemSnapshot: "latest", sortDirection: "desc" })
              ).response.data.some((e) =>
                e.items.some((e) => "userMessage" === e.type && e.clientId === p.clientUserMessageId),
              )
            ) {
              let t = await m.resumeThread({ threadId: e })
              t.thread.environments?.length === 1 &&
                t.thread.environments[0]?.environmentId === p.target.environmentId &&
                (await m.ensureConversationHistoryLoaded(e, [], { force: !0 }), h())
            }
          } catch {}
          return
        }
        if ("starting" !== p.phase && "start-unconfirmed" !== p.phase && o()) {
          d({ ...p, phase: "starting" })
          try {
            let n,
              a = t.get(E.g)
            n =
              "snapshot" === r
                ? a.formatMessage({
                    id: "environmentSetup.conflict.reviewAfterUnknownPublish",
                    defaultMessage:
                      "We couldn\u2019t confirm the last publish. This chat now has a fresh draft from the latest saved version. Compare it with the changes we discussed and tell me what may be missing. Do not reapply changes or publish unless I ask.",
                    description:
                      "User message requesting a read-only review after replacing a locked setup draft in the same chat",
                  })
                : null != i.promotedVersionId
                  ? a.formatMessage({
                      id: "environmentSetup.publicationHandoff.prompt",
                      defaultMessage:
                        "The environment was published. A new draft based on the latest published version is now loaded in this chat. Wait for my next changes; do not reapply previous changes or publish anything.",
                      description:
                        "Message sent automatically after Publish attaches the next editable draft to the same environment setup chat. The agent should wait for new editing instructions.",
                    })
                  : a.formatMessage(
                      {
                        id: "environmentSetup.conflict.reapplyPromptWithEditorState",
                        defaultMessage:
                          "The published environment changed, so a new draft based on the latest published version is now loaded in this chat. Reapply the environment changes we discussed in this conversation to this new draft, preserving the newer published changes. Ask me if the changes conflict.{hasUnsavedChanges, select, true { My unsaved editor changes haven\u2019t been applied to this draft.} other {}}",
                        description:
                          "User message sent after same-chat environment conflict recovery. Include the final sentence only when local editor changes or inputs are preserved separately from the replacement draft.",
                      },
                      { hasUnsavedChanges: null != t.get(R.Jo, e) || null != t.get(R.hV, e) },
                    )
            let l = await m.startTurnWithOutcome(e, {
              request: {
                threadId: e,
                clientUserMessageId: p.clientUserMessageId,
                environments: [{ environmentId: p.target.environmentId, cwd: "/workspace" }],
                turnTrigger: "environment_onboarding",
                input: [{ type: "text", text_elements: [], text: n }],
              },
              context: {
                environmentDraftReplacement: {
                  accountId: i.accountId,
                  userId: i.userId,
                  configId: i.configId,
                  draftId: p.target.draftId,
                  expectedDraftId: p.sourceDraftId,
                },
                assertRequestCurrent: async () => {
                  if (!s()) throw Error("Environment recovery account or draft changed")
                },
              },
            })
            "accepted" === l ? h() : d({ ...p, phase: "rejected" === l ? "created" : "start-unconfirmed" })
          } catch {
            d({ ...p, phase: "start-unconfirmed" })
          }
        }
      },
    }))
    function K(e) {
      let t,
        n,
        r,
        l,
        d,
        c,
        m = (0, a.c)(37),
        { conversationId: p } = e,
        h = (0, s._U)(f.pe, p),
        v = (0, s._U)(f.xp, p),
        x = (0, s._U)(b.Pn, p),
        _ = (0, s._U)(M.WT, p),
        j = (0, s._U)(M.SZ, p),
        { mutate: w, isPending: I } = (0, s._U)(Y, p),
        k = _?.sourceDraftId
      m[0] !== p || m[1] !== k
        ? ((t = (0, i.jsx)(A, { conversationId: p }, k)), (m[0] = p), (m[1] = k), (m[2] = t))
        : (t = m[2])
      let C = t
      if (null == x) return C
      let T = _?.phase,
        U = "start-unconfirmed" === T || ("starting" === T && !I),
        P = "unsupported" === T,
        E = null == h ? !v : h.isActive,
        F = null,
        N = "base" === x || "snapshot" === x,
        R = "locked" === x ? "draftLocked" : "environmentChanged"
      m[3] !== R ? ((r = (0, g.E)(R)), (m[3] = R), (m[4] = r)) : (r = m[4])
      let D = r.title
      if (N) {
        if ("snapshot" === x) {
          let e, t, a
          ;(m[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, g.E)("publishUnconfirmed")), (m[5] = e))
            : (e = m[5]),
            (D = e.title),
            m[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)(o.A, {
                  id: "environmentSetup.conflict.snapshot",
                  defaultMessage:
                    "Start a fresh draft from the latest saved version. Some files and edits may be missing. Codex will compare the draft with this chat.",
                })),
                (m[6] = t))
              : (t = m[6]),
            (n = t),
            m[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, i.jsx)(o.A, {
                  id: "environmentSetup.conflict.continueInChat",
                  defaultMessage: "Continue in this chat",
                })),
                (m[7] = a))
              : (a = m[7]),
            (F = a))
        } else {
          let e, t
          ;(m[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "environmentSetup.conflict.base",
                defaultMessage:
                  "A newer version has been published. Load the latest base in this chat and ask the agent to reapply your changes. Your unsaved editor inputs will be preserved separately.",
              })),
              (m[8] = e))
            : (e = m[8]),
            (n = e),
            m[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)(o.A, {
                  id: "environmentSetup.conflict.loadLatest",
                  defaultMessage: "Load latest base",
                })),
                (m[9] = t))
              : (t = m[9]),
            (F = t))
        }
        if (null != j) {
          let e
          ;(m[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "environmentSetup.conflict.restoreBeforeRecovery",
                defaultMessage: "Restore your previous unsaved edits below before loading another draft",
              })),
              (m[10] = e))
            : (e = m[10]),
            (n = e))
        } else if (U) {
          let e, t
          ;(m[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "environmentSetup.conflict.turnUnconfirmed",
                defaultMessage:
                  "The draft may already have switched, but we couldn\u2019t confirm whether your message was accepted. Check recovery before trying again. Your edits and replacement draft are preserved.",
              })),
              (m[11] = e))
            : (e = m[11]),
            (n = e),
            m[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)(o.A, {
                  id: "environmentSetup.conflict.checkRecovery",
                  defaultMessage: "Check recovery",
                })),
                (m[12] = t))
              : (t = m[12]),
            (F = t))
        } else if (P) {
          let e
          ;(m[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "environmentSetup.conflict.recoveryUnavailable",
                defaultMessage:
                  "Recovery in this chat is not available yet. Your draft and edits are still here. Ask the agent to attach the proposed scripts and helper files before opening a new setup chat from environment settings. Keep your unsaved editor inputs until they have been included in the handoff.",
              })),
              (m[13] = e))
            : (e = m[13]),
            (n = e))
        } else if ("created" === T) {
          let e, t
          ;(m[14] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "environmentSetup.conflict.turnRejected",
                defaultMessage:
                  "The new draft is ready, but your message didn\u2019t start. Retry recovery to use the same draft.",
              })),
              (m[14] = e))
            : (e = m[14]),
            (n = e),
            m[15] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)(o.A, {
                  id: "environmentSetup.conflict.retryRecovery",
                  defaultMessage: "Retry recovery",
                })),
                (m[15] = t))
              : (t = m[15]),
            (F = t))
        } else if ("unconfirmed" !== T && ("creating" !== T || I)) {
          if (E) {
            let e
            ;(m[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(o.A, {
                  id: "environmentSetup.conflict.waitForChat",
                  defaultMessage: "Wait for this chat to finish loading or running before recovery",
                })),
                (m[17] = e))
              : (e = m[17]),
              (n = e))
          }
        } else {
          let e
          ;(m[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "environmentSetup.conflict.createUnconfirmed",
                defaultMessage:
                  "We couldn\u2019t confirm whether the new draft was created. Another attempt may create an additional draft and environment.",
              })),
              (m[16] = e))
            : (e = m[16]),
            (n = e))
        }
      } else {
        let e
        ;(m[18] !== x
          ? ((e =
              "revision" === x
                ? (0, g.E)("unsavedChangesConflict").content
                : (0, i.jsx)(o.A, {
                    id: "environmentSetup.conflict.locked",
                    defaultMessage:
                      "This draft is locked, and publishing may still be in progress. Check the publishing chat before trying again. Your edits are still here.",
                  })),
            (m[18] = x),
            (m[19] = e))
          : (e = m[19]),
          (n = e))
      }
      if ("revision" === x) {
        let e
        ;(m[20] !== p ? ((e = (0, i.jsx)(S.Z, { conversationId: p })), (m[20] = p), (m[21] = e)) : (e = m[21]), (l = e))
      } else if (N) {
        let e,
          t,
          n = I || null != j || (!U && (P || E))
        ;(m[22] !== U || m[23] !== w
          ? ((e = () => w(U ? "check" : "recover")), (m[22] = U), (m[23] = w), (m[24] = e))
          : (e = m[24]),
          m[25] !== F || m[26] !== I || m[27] !== n || m[28] !== e
            ? ((t = (0, i.jsx)(u.$, { color: "primary", loading: I, disabled: n, onClick: e, children: F })),
              (m[25] = F),
              (m[26] = I),
              (m[27] = n),
              (m[28] = e),
              (m[29] = t))
            : (t = m[29]),
          (l = t))
      }
      return (
        m[30] !== l || m[31] !== n || m[32] !== D
          ? ((d = (0, i.jsx)(y.l, {
              variant: "callout",
              type: "warning",
              layout: "vertical",
              title: D,
              content: n,
              customCtas: l,
            })),
            (m[30] = l),
            (m[31] = n),
            (m[32] = D),
            (m[33] = d))
          : (d = m[33]),
        m[34] !== C || m[35] !== d
          ? ((c = (0, i.jsxs)(i.Fragment, { children: [d, C] })), (m[34] = C), (m[35] = d), (m[36] = c))
          : (c = m[36]),
        c
      )
    }
    let V = {
      authentication: "authentication",
      authentication_changed: "authentication",
      account_changed: "authentication",
      access_denied: "accessDenied",
      plan_not_supported: "planNotSupported",
      configuration_changed: "setupChanged",
      wait_limit: "statusUnknown",
      not_found: "statusUnknown",
      invalid_response: "statusUnknown",
      unavailable: "statusUnknown",
    }
    function W(e) {
      return e.missingRepositoryRef
        ? (0, g.E)("missingRepositoryRef")
        : e.canRetryPublication
          ? (0, g.E)("publishFailed")
          : e.blocked
            ? (0, g.E)("draftLocked")
            : e.debugInfo?.state === "SUCCEEDED"
              ? (0, g.E)("reconnectFailed")
              : (0, g.E)(V[e.interruptionReason])
    }
    function O(e) {
      let t,
        n,
        s = (0, a.c)(4),
        { error: r } = e
      return (
        s[0] !== r ? ((t = W(r)), (s[0] = r), (s[1] = t)) : (t = s[1]),
        s[2] !== t.content
          ? ((n = (0, i.jsx)(i.Fragment, { children: t.content })), (s[2] = t.content), (s[3] = n))
          : (n = s[3]),
        n
      )
    }
    var L = n("H5Qk")
    function $(e) {
      let t = e?.failure,
        n = t?.vpn_failure_stage,
        a = t?.vpn_failure_class,
        s = null != n && null != a ? z.get(`${n}:${a}`) : void 0
      return null != s
        ? { ...(0, g.E)("vpn"), content: (0, i.jsx)(o.A, { ...s }) }
        : t?.code === "APPROVAL_FAILED_AFTER_SNAPSHOT"
          ? (0, g.E)("publishIncomplete")
          : (0, g.E)("investigation")
    }
    let z = new Map(
      Object.entries(
        (0, L.YK)({
          "setup:unknown": {
            id: "environmentSetup.vpnFailure.setupUnknown",
            defaultMessage: "Publishing failed during proxy setup. The command exited without a known cause",
          },
          "daemon_start:socket_timeout": {
            id: "environmentSetup.vpnFailure.daemonSocketTimeout",
            defaultMessage: "Publishing failed during daemon startup. The Tailscale socket timed out",
          },
          "daemon_start:daemon_exited": {
            id: "environmentSetup.vpnFailure.daemonExitedEarly",
            defaultMessage: "Publishing failed during daemon startup. Tailscale exited",
          },
          "daemon_start:tun_permission": {
            id: "environmentSetup.vpnFailure.daemonTunPermission",
            defaultMessage: "Publishing failed during daemon startup. The TUN device lacks permission",
          },
          "daemon_start:tun_unavailable": {
            id: "environmentSetup.vpnFailure.daemonTunUnavailable",
            defaultMessage: "Publishing failed during daemon startup. The TUN device is unavailable",
          },
          "daemon_start:route_permission": {
            id: "environmentSetup.vpnFailure.daemonRoutePermission",
            defaultMessage: "Publishing failed during daemon startup. Route setup lacks permission",
          },
          "tailscale_up:tun_permission": {
            id: "environmentSetup.vpnFailure.enrollmentTunPermission",
            defaultMessage: "Publishing failed during Tailscale enrollment. The TUN device lacks permission",
          },
          "tailscale_up:tun_unavailable": {
            id: "environmentSetup.vpnFailure.enrollmentTunUnavailable",
            defaultMessage: "Publishing failed during Tailscale enrollment. The TUN device is unavailable",
          },
          "tailscale_up:route_permission": {
            id: "environmentSetup.vpnFailure.enrollmentRoutePermission",
            defaultMessage: "Publishing failed during Tailscale enrollment. Route setup lacks permission",
          },
          "tailscale_up:daemon_exited": {
            id: "environmentSetup.vpnFailure.enrollmentDaemonExited",
            defaultMessage: "Publishing failed during Tailscale enrollment. The daemon exited",
          },
          "tailscale_up:daemon_unavailable": {
            id: "environmentSetup.vpnFailure.enrollmentDaemonUnavailable",
            defaultMessage: "Publishing failed during Tailscale enrollment. The daemon is unreachable",
          },
          "tailscale_up:auth_key_file_unavailable": {
            id: "environmentSetup.vpnFailure.enrollmentKeyFile",
            defaultMessage: "Publishing failed during Tailscale enrollment. The auth key file is unavailable",
          },
          "tailscale_up:auth_rejected": {
            id: "environmentSetup.vpnFailure.enrollmentAuthRejected",
            defaultMessage:
              "Your VPN access key was rejected. Review the VPN connection in Internet access and replace its key before retrying",
          },
          "tailscale_up:approval_required": {
            id: "environmentSetup.vpnFailure.enrollmentApprovalRequired",
            defaultMessage:
              "Your VPN needs approval. Ask a Tailscale administrator for a pre-approved auth key, then update the VPN connection in Internet access",
          },
          "tailscale_up:dns_failure": {
            id: "environmentSetup.vpnFailure.enrollmentDns",
            defaultMessage: "Publishing failed during Tailscale enrollment. DNS lookup failed",
          },
          "tailscale_up:network_unreachable": {
            id: "environmentSetup.vpnFailure.enrollmentNetwork",
            defaultMessage: "Publishing failed during Tailscale enrollment. The network is unreachable",
          },
          "tailscale_up:timeout": {
            id: "environmentSetup.vpnFailure.enrollmentTimeout",
            defaultMessage: "Publishing failed during Tailscale enrollment. The connection timed out",
          },
          "tailscale_up:unsupported_option": {
            id: "environmentSetup.vpnFailure.enrollmentOption",
            defaultMessage: "Publishing failed during Tailscale enrollment. The client rejected a command option",
          },
          "tailscale_up:permission_denied": {
            id: "environmentSetup.vpnFailure.enrollmentPermission",
            defaultMessage: "Publishing failed during Tailscale enrollment. Permission was denied",
          },
          "tailscale_up:backend_error": {
            id: "environmentSetup.vpnFailure.enrollmentBackend",
            defaultMessage: "Publishing failed during Tailscale enrollment. Tailscale reported a backend error",
          },
          "tailscale_up:unknown": {
            id: "environmentSetup.vpnFailure.enrollmentUnknown",
            defaultMessage: "Publishing failed during Tailscale enrollment. The command exited without a known cause",
          },
        }),
      ),
    )
    function H(e) {
      let t,
        n,
        s,
        r = (0, a.c)(9),
        { children: l, message: o, icon: d, role: u } = e,
        c = void 0 === u ? "status" : u
      return (
        r[0] !== d || r[1] !== o || r[2] !== c
          ? ((t =
              null == o
                ? null
                : (0, i.jsxs)("div", {
                    className: "flex min-w-0 items-start gap-2",
                    children: [d, (0, i.jsx)("div", { className: "min-w-0 flex-1 break-words", role: c, children: o })],
                  })),
            (r[0] = d),
            (r[1] = o),
            (r[2] = c),
            (r[3] = t))
          : (t = r[3]),
        r[4] !== l
          ? ((n = (0, i.jsx)("div", {
              className: "flex min-w-0 flex-wrap items-center justify-end gap-2",
              children: l,
            })),
            (r[4] = l),
            (r[5] = n))
          : (n = r[5]),
        r[6] !== t || r[7] !== n
          ? ((s = (0, i.jsxs)("div", {
              className: "flex min-w-0 flex-col gap-2 text-sm select-none",
              children: [t, n],
            })),
            (r[6] = t),
            (r[7] = n),
            (r[8] = s))
          : (s = r[8]),
        s
      )
    }
    function q(e) {
      let t,
        n,
        s,
        r = (0, a.c)(7),
        { children: l, secondaryActions: o } = e
      return (
        r[0] !== o
          ? ((t = (0, i.jsx)("div", { className: "flex min-w-0 flex-auto flex-wrap items-center gap-2", children: o })),
            (r[0] = o),
            (r[1] = t))
          : (t = r[1]),
        r[2] !== l
          ? ((n = (0, i.jsx)("div", {
              className: "ms-auto flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2",
              children: l,
            })),
            (r[2] = l),
            (r[3] = n))
          : (n = r[3]),
        r[4] !== t || r[5] !== n
          ? ((s = (0, i.jsxs)(i.Fragment, { children: [t, n] })), (r[4] = t), (r[5] = n), (r[6] = s))
          : (s = r[6]),
        s
      )
    }
    function G(e) {
      let t,
        n,
        s = (0, a.c)(5),
        { children: r, operation: l } = e
      return (
        s[0] !== l ? ((t = $(l)), (s[0] = l), (s[1] = t)) : (t = s[1]),
        s[2] !== r || s[3] !== t.content
          ? ((n = (0, i.jsx)(H, { message: t.content, role: "alert", children: r })),
            (s[2] = r),
            (s[3] = t.content),
            (s[4] = n))
          : (n = s[4]),
        n
      )
    }
    var B = n("gW5Q"),
      Z = n("JyQW"),
      J = n("kjJn"),
      Q = n("HOLv"),
      X = n("bVeK"),
      ee = n("RNul"),
      et = n("XE0w")
    let en = (0, L.YK)({
        republish: { id: "restricted.environmentSetup.result.republish", defaultMessage: "Republish" },
        retry: { id: "restricted.environmentSetup.result.retryPromotion", defaultMessage: "Retry publishing" },
        check: { id: "restricted.environmentSetup.result.checkPublishingStatus", defaultMessage: "Check status" },
        checkAgain: { id: "environmentSetup.checkPublishingAgain", defaultMessage: "Check again" },
        reconnect: { id: "environmentSetup.reconnectChat", defaultMessage: "Try again" },
        publishing: { id: "restricted.environmentSetup.result.promoting", defaultMessage: "Publishing" },
        connecting: { id: "environmentSetup.reconnectingChat", defaultMessage: "Connecting\u2026" },
      }),
      ei = { publish: et.B.saveForFuture, ...en }
    var ea = n("v2mk")
    function es(e) {
      let t,
        n,
        r,
        l,
        d,
        u = (0, a.c)(26),
        { conversationId: c, children: m, elapsedOnly: f, compact: g } = e,
        v = void 0 !== f && f,
        b = void 0 !== g && g,
        y = (0, s._U)(j.fm, c),
        S = (0, s._U)(h.Sn, c),
        _ = y?.approval,
        w = (0, s._U)(p.pl, c),
        M = null != _ && S?.idempotencyKey === _.idempotencyKey ? S.state : "checking",
        [A, I] = (0, x.useState)(Date.now)
      u[0] !== _ || u[1] !== w
        ? ((t = _?.startedAt == null ? (w ?? 0 / 0) : Date.parse(_.startedAt)), (u[0] = _), (u[1] = w), (u[2] = t))
        : (t = u[2])
      let k = t,
        C = "SUCCEEDED" === M
      ;(u[3] !== v || u[4] !== C || u[5] !== k
        ? ((n = () => {
            if ((!v && C) || !Number.isFinite(k)) return
            let e = setInterval(
              () =>
                I((e) => {
                  let t = Date.now()
                  return v || Math.floor((t - k) / 6e4) !== Math.floor((e - k) / 6e4) ? t : e
                }),
              1e3,
            )
            return () => clearInterval(e)
          }),
          (r = [v, C, k]),
          (u[3] = v),
          (u[4] = C),
          (u[5] = k),
          (u[6] = n),
          (u[7] = r))
        : ((n = u[6]), (r = u[7])),
        (0, x.useEffect)(n, r))
      let T = Math.max(0, Math.floor((A - k) / 6e4))
      if (v) {
        let e, t, n, a, s
        u[8] !== A || u[9] !== k
          ? ((e = Number.isFinite(k) ? Math.max(0, Math.floor((A - k) / 1e3)) : 0), (u[8] = A), (u[9] = k), (u[10] = e))
          : (e = u[10])
        let r = e
        ;(u[11] !== r
          ? ((t = Math.floor(r / 60)
              .toString()
              .padStart(2, "0")),
            (u[11] = r),
            (u[12] = t))
          : (t = u[12]),
          u[13] !== r ? ((n = (r % 60).toString().padStart(2, "0")), (u[13] = r), (u[14] = n)) : (n = u[14]))
        let l = `${t}:${n}`
        return (
          u[15] !== b || u[16] !== l
            ? ((a = b
                ? l
                : (0, i.jsx)(o.A, {
                    id: "environmentSetup.publishingElapsedTime",
                    defaultMessage: "{elapsed} elapsed",
                    values: { elapsed: l },
                  })),
              (u[15] = b),
              (u[16] = l),
              (u[17] = a))
            : (a = u[17]),
          u[18] !== a
            ? ((s = (0, i.jsx)("span", {
                className: "whitespace-nowrap text-secondary tabular-nums",
                role: "timer",
                children: a,
              })),
              (u[18] = a),
              (u[19] = s))
            : (s = u[19]),
          s
        )
      }
      return (
        u[20] !== T ? ((l = Number.isFinite(T) ? T : null), (u[20] = T), (u[21] = l)) : (l = u[21]),
        u[22] !== m || u[23] !== M || u[24] !== l
          ? ((d = (0, i.jsx)(er, { state: M, minutes: l, children: m })),
            (u[22] = m),
            (u[23] = M),
            (u[24] = l),
            (u[25] = d))
          : (d = u[25]),
        d
      )
    }
    function er(e) {
      let t,
        n = (0, a.c)(7),
        { state: s, children: r, minutes: l } = e,
        d = void 0 === l ? null : l,
        u = null
      if ("retrying" === s) {
        let e
        ;(n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "environmentSetup.retryingStatusCheck",
              defaultMessage: "Can\u2019t read publishing status \xb7 Checking again automatically",
            })),
            (n[0] = e))
          : (e = n[0]),
          (u = e))
      }
      if ((0, ea.E)(s, "checking", "PENDING", "RUNNING")) {
        let e
        ;(n[1] !== d
          ? ((e =
              null != d && d >= 1
                ? (0, i.jsx)(o.A, {
                    id: "environmentSetup.publishingElapsedLabel",
                    defaultMessage: "Publishing \xb7 {minutes, plural, one {#m elapsed} other {#m elapsed}}",
                    values: { minutes: d },
                  })
                : (0, i.jsx)(o.A, {
                    id: "environmentSetup.publicationDurationHint",
                    defaultMessage: "Publishing \xb7 This can take a while",
                  })),
            (n[1] = d),
            (n[2] = e))
          : (e = n[2]),
          (u = e))
      }
      if ("SUCCEEDED" === s) {
        let e
        ;(n[3] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(el, {})), (n[3] = e)) : (e = n[3]),
          (u = e))
      }
      return (
        n[4] !== r || n[5] !== u
          ? ((t = (0, i.jsx)(H, { message: u, children: r })), (n[4] = r), (n[5] = u), (n[6] = t))
          : (t = n[6]),
        t
      )
    }
    function el() {
      let e,
        t = (0, a.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "environmentSetup.connectingDetails",
              defaultMessage: "Published \xb7 Connecting this chat automatically. No action needed",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function eo(e) {
      let t,
        n,
        s,
        r = (0, a.c)(20),
        { conversationId: l, state: d, editAction: u, disabled: c, onAction: m } = e
      if ("saving" === d || "publishing" === d) {
        let e,
          t,
          n,
          a,
          s = "saving" === d
        return (
          r[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("p", {
                children: (0, i.jsx)(o.A, {
                  id: "environmentSetup.pill.publishingHint",
                  defaultMessage: "Publishing can take several minutes",
                }),
              })),
              (r[0] = e))
            : (e = r[0]),
          r[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(Q.I, { className: "motion-safe:animate-spin", asset: J.g })), (r[1] = t))
            : (t = r[1]),
          r[2] !== l || r[3] !== d
            ? ((n = (0, i.jsx)(Z.m.TriggerDecorator, {
                unstyled: !0,
                className: "min-w-0 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                children: (0, i.jsx)("div", {
                  children: (0, i.jsx)(ed, {
                    icon: t,
                    status:
                      "saving" === d
                        ? (0, i.jsx)("span", {
                            role: "status",
                            children: (0, i.jsx)(o.A, { id: "environmentSetup.pill.saving", defaultMessage: "Saving" }),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                            children: [
                              (0, i.jsx)("span", { role: "status", children: (0, i.jsx)(o.A, { ...ei.publishing }) }),
                              (0, i.jsx)(es, { conversationId: l, elapsedOnly: !0, compact: !0 }),
                            ],
                          }),
                  }),
                }),
              })),
              (r[2] = l),
              (r[3] = d),
              (r[4] = n))
            : (n = r[4]),
          r[5] !== s || r[6] !== n
            ? ((a = (0, i.jsx)(Z.m, {
                align: "center",
                disabled: s,
                side: "top",
                sideOffset: 4,
                content: e,
                children: n,
              })),
              (r[5] = s),
              (r[6] = n),
              (r[7] = a))
            : (a = r[7]),
          a
        )
      }
      let f = u
      if ("error" === d) {
        let e
        ;(r[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)("span", {
              role: "status",
              children: (0, i.jsx)(o.A, {
                id: "environmentSetup.pill.couldNotPublish",
                defaultMessage: "Couldn\u2019t publish",
              }),
            })),
            (r[8] = e))
          : (e = r[8]),
          (f = e))
      } else if ("review" === d && null == u) {
        let e
        ;(r[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, { id: "environmentSetup.pill.needsReview", defaultMessage: "Needs review" })),
            (r[9] = e))
          : (e = r[9]),
          (f = e))
      }
      return (
        r[10] !== d
          ? ((t = "error" === d ? (0, i.jsx)(X.Gmf, { className: "text-danger" }) : void 0), (r[10] = d), (r[11] = t))
          : (t = r[11]),
        r[12] !== d
          ? ((n =
              "ready" === d
                ? (0, i.jsx)(o.A, { id: "environmentSetup.pill.saveAndPublish", defaultMessage: "Save and publish" })
                : (0, i.jsx)(o.A, { id: "environmentSetup.pill.review", defaultMessage: "Review" })),
            (r[12] = d),
            (r[13] = n))
          : (n = r[13]),
        r[14] !== c || r[15] !== m || r[16] !== f || r[17] !== t || r[18] !== n
          ? ((s = (0, i.jsx)(ed, { status: f, icon: t, action: n, disabled: c, onAction: m })),
            (r[14] = c),
            (r[15] = m),
            (r[16] = f),
            (r[17] = t),
            (r[18] = n),
            (r[19] = s))
          : (s = r[19]),
        s
      )
    }
    function ed(e) {
      let t,
        n,
        s,
        r = (0, a.c)(13),
        { status: l, icon: d, action: u, onAction: c, disabled: m, loading: f } = e
      return (
        r[0] !== u || r[1] !== l
          ? ((t =
              null != l &&
              null != u &&
              (0, i.jsx)("span", {
                "aria-hidden": !0,
                className: "text-secondary",
                children: (0, i.jsx)(o.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" }),
              })),
            (r[0] = u),
            (r[1] = l),
            (r[2] = t))
          : (t = r[2]),
        r[3] !== u || r[4] !== m || r[5] !== f || r[6] !== c
          ? ((n =
              null != u &&
              (0, i.jsxs)("button", {
                className:
                  "flex min-w-0 cursor-interaction items-center gap-1 rounded-sm text-size-chat text-secondary not-disabled:hover:text-default focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-default disabled:opacity-40",
                disabled: m || f,
                type: "button",
                onClick: c,
                children: [f && (0, i.jsx)(ee.y, { className: "icon-xxs" }), u, (0, i.jsx)(X.INk, {})],
              })),
            (r[3] = u),
            (r[4] = m),
            (r[5] = f),
            (r[6] = c),
            (r[7] = n))
          : (n = r[7]),
        r[8] !== d || r[9] !== l || r[10] !== t || r[11] !== n
          ? ((s = (0, i.jsxs)("div", {
              className:
                "flex max-w-full min-w-0 flex-wrap items-center justify-center gap-2 text-size-chat select-none",
              children: [d, l, t, n],
            })),
            (r[8] = d),
            (r[9] = l),
            (r[10] = t),
            (r[11] = n),
            (r[12] = s))
          : (s = r[12]),
        s
      )
    }
    var eu = n("meUz"),
      ec = n("E8Sp"),
      em = n("j9xU"),
      ef = n("Wbxh"),
      ep = n("Q8aV"),
      eh = n("ndjw"),
      eg = n("cLiZ"),
      ev = n("tz0P"),
      eb = n("zjpG")
    function ey(e) {
      let t,
        n,
        s,
        r,
        l = (0, a.c)(43),
        {
          children: d,
          error: c,
          isOpening: m,
          onStartNewTask: f,
          size: p,
          footerActions: h,
          footerError: g,
          inPill: v,
        } = e,
        b = void 0 === p ? "compact" : p
      if (void 0 !== v && v) {
        let e, t, n, a, s, r, u
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(X.ALZ, { className: "text-success" })), (l[0] = e))
            : (e = l[0]),
          l[1] !== c?.title
            ? ((t =
                c?.title ??
                (0, i.jsx)(o.A, { id: "environmentSetup.pill.published", defaultMessage: "Environment published" })),
              (l[1] = c?.title),
              (l[2] = t))
            : (t = l[2]),
          l[3] !== t ? ((n = (0, i.jsx)("span", { role: "status", children: t })), (l[3] = t), (l[4] = n)) : (n = l[4]),
          l[5] !== d
            ? ((a = null != d && (0, i.jsx)(eb.a, { className: "text-secondary" })), (l[5] = d), (l[6] = a))
            : (a = l[6]),
          l[7] !== d || l[8] !== n || l[9] !== a
            ? ((s = (0, i.jsxs)(i.Fragment, { children: [n, a, d] })), (l[7] = d), (l[8] = n), (l[9] = a), (l[10] = s))
            : (s = l[10]),
          l[11] !== f
            ? ((r =
                null == f
                  ? void 0
                  : (0, i.jsx)(o.A, { id: "environmentSetup.pill.startTask", defaultMessage: "Start a chat" })),
              (l[11] = f),
              (l[12] = r))
            : (r = l[12]),
          l[13] !== m || l[14] !== f || l[15] !== s || l[16] !== r
            ? ((u = (0, i.jsx)(ed, { icon: e, status: s, action: r, onAction: f, loading: m })),
              (l[13] = m),
              (l[14] = f),
              (l[15] = s),
              (l[16] = r),
              (l[17] = u))
            : (u = l[17]),
          u
        )
      }
      if (null != h) {
        let e,
          t,
          n,
          a,
          s,
          r = c ?? g
        return (
          l[18] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(X.ALZ, { className: "text-success" })), (l[18] = e))
            : (e = l[18]),
          l[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)("span", {
                role: "status",
                children: (0, i.jsx)(o.A, { id: "environmentSetup.footer.published", defaultMessage: "Published" }),
              })),
              (l[19] = t))
            : (t = l[19]),
          l[20] !== m || l[21] !== f
            ? ((n =
                null != f &&
                (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsx)("span", {
                      "aria-hidden": !0,
                      children: (0, i.jsx)(o.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" }),
                    }),
                    (0, i.jsxs)(u.$, {
                      color: "ghostMuted",
                      loading: m,
                      size: "inline",
                      onClick: f,
                      children: [
                        (0, i.jsx)(o.A, { id: "environmentSetup.footer.try", defaultMessage: "Try" }),
                        (0, i.jsx)(X.INk, {}),
                      ],
                    }),
                  ],
                })),
              (l[20] = m),
              (l[21] = f),
              (l[22] = n))
            : (n = l[22]),
          l[23] !== n
            ? ((a = (0, i.jsxs)(i.Fragment, { children: [e, t, n] })), (l[23] = n), (l[24] = a))
            : (a = l[24]),
          l[25] !== d || l[26] !== h || l[27] !== r || l[28] !== a
            ? ((s = (0, i.jsx)(B.W, { error: r, errorActions: d, status: a, children: h })),
              (l[25] = d),
              (l[26] = h),
              (l[27] = r),
              (l[28] = a),
              (l[29] = s))
            : (s = l[29]),
          s
        )
      }
      l[30] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, i.jsx)(X.TlE, { className: "text-success" })), (l[30] = t))
        : (t = l[30])
      let y = null == c ? "status" : "alert"
      return (
        l[31] !== c?.content
          ? ((n =
              c?.content ??
              (0, i.jsx)(o.A, {
                id: "restricted.environmentSetup.result.published",
                defaultMessage: "Environment published",
              })),
            (l[31] = c?.content),
            (l[32] = n))
          : (n = l[32]),
        l[33] !== c || l[34] !== m || l[35] !== f || l[36] !== b
          ? ((s =
              null == f
                ? null
                : (0, i.jsx)(u.$, {
                    color: "primary",
                    loading: m,
                    size: b,
                    onClick: f,
                    children:
                      null != c
                        ? (0, i.jsx)(o.A, { id: "environmentSetup.result.retryNewTask", defaultMessage: "Try again" })
                        : (0, i.jsx)(o.A, {
                            id: "restricted.environmentSetup.result.startNewTask",
                            defaultMessage: "Start a new chat",
                          }),
                  })),
            (l[33] = c),
            (l[34] = m),
            (l[35] = f),
            (l[36] = b),
            (l[37] = s))
          : (s = l[37]),
        l[38] !== d || l[39] !== y || l[40] !== n || l[41] !== s
          ? ((r = (0, i.jsxs)(H, { icon: t, role: y, message: n, children: [d, s] })),
            (l[38] = d),
            (l[39] = y),
            (l[40] = n),
            (l[41] = s),
            (l[42] = r))
          : (r = l[42]),
        r
      )
    }
    function eS(e) {
      let t,
        n,
        r,
        l,
        d,
        c,
        m,
        p,
        h,
        g,
        v,
        b,
        y = (0, a.c)(46)
      y[0] !== e ? (({ conversationId: t, ...n } = e), (y[0] = e), (y[1] = t), (y[2] = n)) : ((t = y[1]), (n = y[2]))
      let S = (0, s.gh)(_.u),
        { mutate: x, isPending: j } = (0, s._U)(Y, t),
        w = (0, s._U)(M.WT, t),
        I = (0, s._U)(M.SZ, t),
        k = (0, s._U)(f.pe, t),
        C = (0, s._U)(f.xp, t),
        { data: T } = (0, s._U)(D.w, t),
        P = (0, s.Ul)(U.L5),
        E = w?.phase === "start-unconfirmed" || (w?.phase === "starting" && !j),
        F = w?.phase === "unconfirmed" || (w?.phase === "creating" && !j),
        R = w?.phase === "unsupported",
        K = null == k ? !C : k.isActive
      y[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, i.jsx)(o.A, {
            id: "environmentSetup.publicationHandoff.retry",
            defaultMessage: "Retry connection",
          })),
          (y[3] = r))
        : (r = y[3])
      let V = r
      if (E) {
        let e, t
        ;(y[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, { id: "environmentSetup.continueEditing.check", defaultMessage: "Check status" })),
            (y[4] = e))
          : (e = y[4]),
          (V = e),
          y[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(o.A, {
                id: "environmentSetup.continueEditing.turnUnconfirmed",
                defaultMessage: "The chat may already have switched drafts. Check status to confirm before editing.",
              })),
              (y[5] = t))
            : (t = y[5]),
          (l = t))
      } else if (F) {
        let e, t
        ;(y[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "environmentSetup.continueEditing.createAnother",
              defaultMessage: "Create another draft",
            })),
            (y[6] = e))
          : (e = y[6]),
          (V = e),
          y[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(o.A, {
                id: "environmentSetup.continueEditing.createUnconfirmed",
                defaultMessage:
                  "We couldn\u2019t confirm whether the new draft was created. Another attempt may create an additional draft and environment.",
              })),
              (y[7] = t))
            : (t = y[7]),
          (l = t))
      } else if (R) {
        let e
        ;(y[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "environmentSetup.continueEditing.unsupported",
              defaultMessage: "Editing again in this chat is not available yet",
            })),
            (y[8] = e))
          : (e = y[8]),
          (l = e))
      } else if (w?.phase === "created") {
        let e
        ;(y[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "environmentSetup.continueEditing.turnRejected",
              defaultMessage:
                "The new draft is ready, but the chat couldn\u2019t switch to it. Try again to use the same draft.",
            })),
            (y[9] = e))
          : (e = y[9]),
          (l = e))
      }
      let W = w?.sourceDraftId
      y[10] !== t || y[11] !== W
        ? ((d = (0, i.jsx)(A, { conversationId: t }, W)), (y[10] = t), (y[11] = W), (y[12] = d))
        : (d = y[12])
      let O = null == l ? n.error : void 0
      return (
        y[13] !== l || y[14] !== n.footerError
          ? ((c =
              null == l
                ? n.footerError
                : {
                    title: (0, i.jsx)(o.A, {
                      id: "environmentSetup.continueEditing.errorTitle",
                      defaultMessage: "Couldn\u2019t resume editing",
                    }),
                    content: l,
                  }),
            (y[13] = l),
            (y[14] = n.footerError),
            (y[15] = c))
          : (c = y[15]),
        y[16] !== E || y[17] !== K || y[18] !== T || y[19] !== j || y[20] !== P || y[21] !== I || y[22] !== R
          ? ((m = j || null != I || R || (!E && K) || !(0, N.x)(T, P)),
            (y[16] = E),
            (y[17] = K),
            (y[18] = T),
            (y[19] = j),
            (y[20] = P),
            (y[21] = I),
            (y[22] = R),
            (y[23] = m))
          : (m = y[23]),
        y[24] !== E || y[25] !== t || y[26] !== x || y[27] !== S
          ? ((p = () => {
              S.get(Y, t).isPending || x(E ? "check" : "recover")
            }),
            (y[24] = E),
            (y[25] = t),
            (y[26] = x),
            (y[27] = S),
            (y[28] = p))
          : (p = y[28]),
        y[29] !== j || y[30] !== V
          ? ((h = j
              ? (0, i.jsx)(o.A, {
                  id: "environmentSetup.publicationHandoff.pending",
                  defaultMessage: "Connecting\u2026",
                })
              : V),
            (y[29] = j),
            (y[30] = V),
            (y[31] = h))
          : (h = y[31]),
        y[32] !== j || y[33] !== n.size || y[34] !== m || y[35] !== p || y[36] !== h
          ? ((g = (0, i.jsx)(u.$, {
              color: "primary",
              size: n.size,
              loading: j,
              disabled: m,
              onClick: p,
              children: h,
            })),
            (y[32] = j),
            (y[33] = n.size),
            (y[34] = m),
            (y[35] = p),
            (y[36] = h),
            (y[37] = g))
          : (g = y[37]),
        y[38] !== n || y[39] !== O || y[40] !== c || y[41] !== g
          ? ((v = (0, i.jsx)(ey, { ...n, error: O, footerError: c, footerActions: g })),
            (y[38] = n),
            (y[39] = O),
            (y[40] = c),
            (y[41] = g),
            (y[42] = v))
          : (v = y[42]),
        y[43] !== v || y[44] !== d
          ? ((b = (0, i.jsxs)(i.Fragment, { children: [d, v] })), (y[43] = v), (y[44] = d), (y[45] = b))
          : (b = y[45]),
        b
      )
    }
    var ex = n("f8Uq")
    function e_(e) {
      let t,
        n,
        r,
        l = (0, a.c)(17),
        { configuration: o, conversationId: d, children: u, size: c, footerActions: m, footerError: f, inPill: p } = e,
        h = (0, s.gh)(_.u),
        v = (0, s.Ul)(em.Hn),
        [b, y] = (0, x.useState)(!1),
        [S, w] = (0, x.useState)(!1)
      l[0] !== o || l[1] !== d || l[2] !== h
        ? ((t = function () {
            ;(y(!0), w(!1))
            let e = h.get(ec.gM).pathname,
              t = o.lastPublishedVersionId ?? o.promotedVersionId,
              n = function () {
                let n = h.get(j.n6, d),
                  i = h.get(j.fm, d),
                  a = h.query.getData(ex.wc, d)
                return (
                  void 0 !== n &&
                  n === o.promotedTurnId &&
                  !h.get(T.PO).authLoading &&
                  (0, T.MI)(h, o) &&
                  i?.configId === o.configId &&
                  i.draftId === o.draftId &&
                  (i.lastPublishedVersionId ?? i.promotedVersionId) === t &&
                  i.promotedTurnId === o.promotedTurnId &&
                  null == i.approval &&
                  a?.id === o.configId &&
                  a.version_id === t &&
                  (null == a.draft || (null != o.draftId && a.draft.id === o.draftId)) &&
                  null == h.get(j.U1, d) &&
                  h.get(ec.gM).pathname === e &&
                  h.get(em.Hn)
                )
              }
            ;(0, ev.Cv)(o.accountId, o.userId, [o.configId])
              .then(async (e) => {
                if (!n()) return
                let i = e.ok ? e.configs[0] : void 0
                null != i && (0, ev.gd)(i) && i.latestReadyVersionId === t
                  ? (await (0, ef.kt)(h, eu.Q2Y.SELECTED_PROJECT, null, { throwOnFailure: !0 }),
                    n() &&
                      ((0, eh.eP)(h, null),
                      (0, eg.F_)(h, i),
                      (0, ep.startNewConversation)(h, {
                        codexAppMode: "codex",
                        prefillComposerMode: "local",
                        prefillCloudThreadPrototype: !0,
                      })))
                  : w(!0)
              })
              .catch(() => w(!0))
              .finally(() => y(!1))
          }),
          (l[0] = o),
          (l[1] = d),
          (l[2] = h),
          (l[3] = t))
        : (t = l[3])
      let M = t,
        A = null != o.promotedVersionId && null != o.draftId && null == o.pendingContinuation && null != m ? eS : ey,
        I = v ? M : void 0
      return (
        l[4] !== S ? ((n = S ? (0, g.E)("openTaskFailed") : void 0), (l[4] = S), (l[5] = n)) : (n = l[5]),
        l[6] !== A ||
        l[7] !== u ||
        l[8] !== d ||
        l[9] !== m ||
        l[10] !== f ||
        l[11] !== p ||
        l[12] !== b ||
        l[13] !== c ||
        l[14] !== I ||
        l[15] !== n
          ? ((r = (0, i.jsx)(A, {
              conversationId: d,
              size: c,
              footerActions: m,
              footerError: f,
              inPill: p,
              isOpening: b,
              onStartNewTask: I,
              error: n,
              children: u,
            })),
            (l[6] = A),
            (l[7] = u),
            (l[8] = d),
            (l[9] = m),
            (l[10] = f),
            (l[11] = p),
            (l[12] = b),
            (l[13] = c),
            (l[14] = I),
            (l[15] = n),
            (l[16] = r))
          : (r = l[16]),
        r
      )
    }
    var ej = n("BbjC"),
      ew = n("GhRT"),
      eM = n("UTe7")
    function eA(e) {
      let t,
        n,
        d,
        c,
        y,
        S,
        x,
        _,
        w,
        M,
        A,
        I,
        k,
        C,
        T,
        U,
        P = (0, a.c)(192),
        {
          conversationId: E,
          children: F,
          editingActions: N,
          editingSummary: D,
          editingError: Y,
          inFooter: V,
          hideWhenReviewNeeded: L,
          hasPendingVpn: z,
          size: Z,
          pill: J,
        } = e,
        Q = void 0 !== V && V,
        X = void 0 !== L && L,
        ee = void 0 !== z && z,
        et = void 0 === Z ? "compact" : Z,
        en = (0, s._U)(b.Pn, E),
        ea = (0, s._U)(j.ZF, E),
        er = (0, s._U)(j.fm, E),
        { data: ed } = (0, s._U)(ex.wc, E),
        { error: eu, variables: ec, isPending: em, mutate: ef } = (0, s._U)(p.km, E),
        ep = (0, s._U)(h.Sn, E),
        eh = (0, s._U)(ej.dH, E) || ee,
        eg = (0, s._U)(ew.GM, E),
        ev = (0, s._U)(eM.Ii, E),
        eb = (0, s._U)(ew.tj, E),
        ey = (0, s._U)(j.n6, E),
        eS = void 0 !== ey,
        eA = (0, s._U)(j.U1, E),
        eT = null != eA,
        eU = (0, s._U)(f.xp, E),
        { isPending: eP } = (0, s._U)(ex.b2, E),
        eE = (0, s._U)(ex.Ks, E),
        eF = (0, s._U)(ej.lD, E),
        eN = (0, s._U)(f.fK, E)
      if ((null != J && eN) || null == ed || null == er || null == ea) {
        let e
        return (
          P[0] !== J
            ? ((e = J?.editAction == null ? null : (0, i.jsx)(i.Fragment, { children: J.editAction })),
              (P[0] = J),
              (P[1] = e))
            : (e = P[1]),
          e
        )
      }
      if (null != J && (eP || em)) {
        let e,
          t = eP ? "saving" : "publishing"
        return (
          P[2] !== E || P[3] !== t
            ? ((e = (0, i.jsx)(eo, { conversationId: E, state: t })), (P[2] = E), (P[3] = t), (P[4] = e))
            : (e = P[4]),
          e
        )
      }
      ;(P[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, i.jsx)(o.A, { ...ei.publish })), (P[5] = t))
        : (t = P[5]),
        P[6] !== et
          ? ((n = (0, i.jsx)(u.$, { color: "primary", disabled: !0, size: et, children: t })), (P[6] = et), (P[7] = n))
          : (n = P[7]))
      let eR = n
      if (null != en) {
        let e, t, n
        if (null != J) {
          let e
          return (
            P[8] !== E || P[9] !== J.onReview
              ? ((e = (0, i.jsx)(eo, { conversationId: E, state: "review", onAction: J.onReview })),
                (P[8] = E),
                (P[9] = J.onReview),
                (P[10] = e))
              : (e = P[10]),
            e
          )
        }
        let a = `${er.accountId}:${er.userId}:${er.draftId}`
        return (
          P[11] !== E || P[12] !== a
            ? ((e = (0, i.jsx)(K, { conversationId: E }, a)), (P[11] = E), (P[12] = a), (P[13] = e))
            : (e = P[13]),
          P[14] !== F || P[15] !== en || P[16] !== N || P[17] !== Y || P[18] !== D || P[19] !== Q || P[20] !== eR
            ? ((t = Q
                ? (0, i.jsxs)(B.W, {
                    status: "snapshot" === en && null == Y ? F : D,
                    error: Y,
                    errorActions: F,
                    children: [N, eR],
                  })
                : (0, i.jsxs)("div", {
                    className: "flex min-w-0 flex-wrap items-center justify-end gap-2",
                    children: [D, F, N],
                  })),
              (P[14] = F),
              (P[15] = en),
              (P[16] = N),
              (P[17] = Y),
              (P[18] = D),
              (P[19] = Q),
              (P[20] = eR),
              (P[21] = t))
            : (t = P[21]),
          P[22] !== e || P[23] !== t
            ? ((n = (0, i.jsxs)("div", {
                className: "flex min-w-0 flex-col gap-2 text-sm select-none",
                children: [e, t],
              })),
              (P[22] = e),
              (P[23] = t),
              (P[24] = n))
            : (n = P[24]),
          n
        )
      }
      P[25] !== eu || P[26] !== ec || P[27] !== er
        ? ((d =
            (null != ec && !(0, R.mk)(er, ec.configuration)) || (null != er.draftId && eu instanceof b.T6) ? null : eu),
          (P[25] = eu),
          (P[26] = ec),
          (P[27] = er),
          (P[28] = d))
        : (d = P[28])
      let eD = d,
        eY = ed.draft,
        eK = er.publicationStateUnknown && null == er.approval && null == eY
      P[29] !== eK ? ((c = eK ? (0, g.E)("returnToSetup").content : null), (P[29] = eK), (P[30] = c)) : (c = P[30])
      let eV = c,
        eW = eD instanceof h.ES ? eD : void 0,
        eO = eW?.canRetryPublication === !0,
        eL = eW?.canRetryRestore === !0,
        e$ = null != er.approval && !eO
      P[31] !== e$ || P[32] !== eF || P[33] !== eL
        ? ((y = !e$ && !eL && eF.includes("secrets")), (P[31] = e$), (P[32] = eF), (P[33] = eL), (P[34] = y))
        : (y = P[34])
      let ez = y,
        eH = eW?.operation?.state === "FAILED"
      P[35] !== ed || P[36] !== eY
        ? ((S = l.Z.optional().safeParse((eY ?? ed).outbound_identity_requirements)),
          (P[35] = ed),
          (P[36] = eY),
          (P[37] = S))
        : (S = P[37])
      let eq = !S.success,
        eG = eD instanceof p.A6 && ("changed" !== eD.retryIssue || null == eY) ? eD : void 0,
        eB =
          eD instanceof p.A6 &&
          409 === eD.result.status &&
          "draft cannot be edited in its current state" === eD.result.message
      if (
        (er.lastPublishedVersionId === ed.version_id &&
          er.draftId === eY?.id &&
          eY?.revision === 1 &&
          !eT &&
          !ee &&
          er.promotedTurnId === ey) ||
        (null != er.draftId && null != er.promotedVersionId) ||
        (!em &&
          null == er.approval &&
          eS &&
          er.promotedTurnId === ey &&
          !eT &&
          !ee &&
          null == eD &&
          null == eY &&
          er.promotedVersionId === ed.version_id)
      ) {
        let e, t
        P[38] !== ed ||
        P[39] !== er ||
        P[40] !== N ||
        P[41] !== Q ||
        P[42] !== eR ||
        P[43] !== em ||
        P[44] !== ef ||
        P[45] !== et
          ? ((e = Q
              ? (0, i.jsx)(i.Fragment, {
                  children:
                    null != er.pendingContinuation
                      ? (0, i.jsx)(u.$, {
                          color: "primary",
                          size: et,
                          loading: em,
                          onClick: () => ef({ configuration: { ...er, approval: er.pendingContinuation }, config: ed }),
                          children: (0, i.jsx)(o.A, {
                            id: "environmentSetup.publication.resumeEditing",
                            defaultMessage: "Resume editing",
                          }),
                        })
                      : (0, i.jsxs)(i.Fragment, { children: [N, eR] }),
                })
              : void 0),
            (P[38] = ed),
            (P[39] = er),
            (P[40] = N),
            (P[41] = Q),
            (P[42] = eR),
            (P[43] = em),
            (P[44] = ef),
            (P[45] = et),
            (P[46] = e))
          : (e = P[46])
        let n = null != J,
          a = null == J ? F : J.editAction
        return (
          P[47] !== er || P[48] !== E || P[49] !== Y || P[50] !== et || P[51] !== e || P[52] !== n || P[53] !== a
            ? ((t = (0, i.jsx)(e_, {
                size: et,
                configuration: er,
                conversationId: E,
                footerActions: e,
                footerError: Y,
                inPill: n,
                children: a,
              })),
              (P[47] = er),
              (P[48] = E),
              (P[49] = Y),
              (P[50] = et),
              (P[51] = e),
              (P[52] = n),
              (P[53] = a),
              (P[54] = t))
            : (t = P[54]),
          t
        )
      }
      if (null != J) {
        let e
        if (eb.length > 0) {
          let e
          return (
            P[55] !== J.editAction
              ? ((e = null == J.editAction ? null : (0, i.jsx)(i.Fragment, { children: J.editAction })),
                (P[55] = J.editAction),
                (P[56] = e))
              : (e = P[56]),
            e
          )
        }
        let t = null != eD || null != eE || e$ || eK || eF.length > 0,
          n = t ? "review" : "ready"
        if (((null != eD || null != eE) && (n = "error"), !t && !ev)) {
          let e
          return (
            P[57] !== J.editAction
              ? ((e = null == J.editAction ? null : (0, i.jsx)(i.Fragment, { children: J.editAction })),
                (P[57] = J.editAction),
                (P[58] = e))
              : (e = P[58]),
            e
          )
        }
        let a = t ? J.onReview : J.onSaveAndPublish
        return (
          P[59] !== E || P[60] !== J.editAction || P[61] !== n || P[62] !== a
            ? ((e = (0, i.jsx)(eo, { conversationId: E, state: n, editAction: J.editAction, onAction: a })),
              (P[59] = E),
              (P[60] = J.editAction),
              (P[61] = n),
              (P[62] = a),
              (P[63] = e))
            : (e = P[63]),
          e
        )
      }
      if (eH && !eO && !Q) {
        let e
        return (
          P[64] !== F || P[65] !== N || P[66] !== D || P[67] !== eW.operation
            ? ((e = (0, i.jsxs)(G, { operation: eW.operation, children: [D, F, N] })),
              (P[64] = F),
              (P[65] = N),
              (P[66] = D),
              (P[67] = eW.operation),
              (P[68] = e))
            : (e = P[68]),
          e
        )
      }
      P[69] !== e$ ||
      P[70] !== ed ||
      P[71] !== er.draftId ||
      P[72] !== eD ||
      P[73] !== ee ||
      P[74] !== X ||
      P[75] !== eq ||
      P[76] !== eU ||
      P[77] !== em ||
      P[78] !== eh ||
      P[79] !== eL ||
      P[80] !== eY?.base_version_id ||
      P[81] !== eA
        ? ((x =
            ((X && (eh || eq)) ||
              (null != er.draftId &&
                eU &&
                "ready" === ed.status &&
                eY?.base_version_id === ed.version_id &&
                !(0, v.ib)(ed) &&
                !ee &&
                (null == eA || Object.keys(eA).every(ek)) &&
                null == eD)) &&
            !em &&
            !e$ &&
            !eL),
          (P[69] = e$),
          (P[70] = ed),
          (P[71] = er.draftId),
          (P[72] = eD),
          (P[73] = ee),
          (P[74] = X),
          (P[75] = eq),
          (P[76] = eU),
          (P[77] = em),
          (P[78] = eh),
          (P[79] = eL),
          (P[80] = eY?.base_version_id),
          (P[81] = eA),
          (P[82] = x))
        : (x = P[82])
      let eZ = x
      P[83] !== eK ? ((_ = eK ? (0, g.E)("returnToSetup") : null), (P[83] = eK), (P[84] = _)) : (_ = P[84])
      let eJ = _
      if (Q && (eL || (eH && !eO))) {
        let e
        ;(P[85] !== eW.operation ? ((e = $(eW.operation)), (P[85] = eW.operation), (P[86] = e)) : (e = P[86]), (eJ = e))
      } else if (null != eW) {
        let e
        ;(P[87] !== eW ? ((e = W(eW)), (P[87] = eW), (P[88] = e)) : (e = P[88]), (eJ = e))
      } else if (eq) {
        let e
        ;(P[89] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, g.E)("connectionNeedsAttention")), (P[89] = e))
          : (e = P[89]),
          (eJ = e))
      } else if (eD instanceof p.A6 && "refresh" === eD.retryIssue) {
        let e
        ;(P[90] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, g.E)("settingsUnavailable")), (P[90] = e))
          : (e = P[90]),
          (eJ = e))
      } else if (eD instanceof p.A6 && "missing" === eD.retryIssue) {
        let e
        ;(P[91] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, g.E)("investigation")), (P[91] = e))
          : (e = P[91]),
          (eJ = e))
      } else if (eD instanceof p.A6 && "changed" === eD.retryIssue) {
        let e
        ;(P[92] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, g.E)("environmentChanged")), (P[92] = e))
          : (e = P[92]),
          (eJ = e))
      } else if (eD instanceof Error && "conflict" === eD.message) {
        let e
        ;(P[93] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, g.E)("settingsConflict")), (P[93] = e))
          : (e = P[93]),
          (eJ = e))
      } else if (eB) {
        let e
        ;(P[94] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, g.E)("lockedNeedsInvestigation")), (P[94] = e))
          : (e = P[94]),
          (eJ = e))
      } else if (eD instanceof p.A6) {
        let e, t
        ;(P[95] !== eD.result.message || P[96] !== eD.result.status
          ? ((e = (0, r.eN)(eD.result.status, eD.result.message) ? "planNotSupported" : "publishUnconfirmed"),
            (P[95] = eD.result.message),
            (P[96] = eD.result.status),
            (P[97] = e))
          : (e = P[97]),
          P[98] !== e ? ((t = (0, g.E)(e)), (P[98] = e), (P[99] = t)) : (t = P[99]),
          (eJ = t))
      } else if (null != eD) {
        let e
        ;(P[100] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, g.E)("genericPublishFailed")), (P[100] = e))
          : (e = P[100]),
          (eJ = e))
      }
      let eQ = "publish"
      ;(em
        ? (eQ =
            ep?.idempotencyKey === er.approval?.idempotencyKey && ep?.state === "SUCCEEDED"
              ? "connecting"
              : "publishing")
        : eW?.debugInfo?.state === "SUCCEEDED"
          ? (eQ = "reconnect")
          : eL
            ? (eQ = "retry")
            : e$ && eW?.interruptionReason === "not_found"
              ? (eQ = "checkAgain")
              : e$ && !eH
                ? (eQ = "check")
                : null == eD || eW?.missingRepositoryRef || (null == eG && eD instanceof p.A6)
                  ? e$ || null != eD || null == er.promotedVersionId || (eQ = "republish")
                  : (eQ = "retry"),
        P[101] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, i.jsx)(o.A, {
              id: "restricted.environmentSetup.result.publishTooltip",
              defaultMessage: "Save the configuration and environment snapshot for use in future chats",
            })),
            (P[101] = w))
          : (w = P[101]))
      let eX = w
      if (em) {
        let e
        ;(P[102] !== er.approval?.idempotencyKey || P[103] !== ep?.idempotencyKey || P[104] !== ep?.state
          ? ((e =
              ep?.idempotencyKey === er.approval?.idempotencyKey && ep?.state === "SUCCEEDED"
                ? (0, i.jsx)(el, {})
                : (0, i.jsx)(o.A, {
                    id: "restricted.environmentSetup.result.publishingTooltip",
                    defaultMessage: "Your environment is being published",
                  })),
            (P[102] = er.approval?.idempotencyKey),
            (P[103] = ep?.idempotencyKey),
            (P[104] = ep?.state),
            (P[105] = e))
          : (e = P[105]),
          (eX = e))
      } else if (eP) {
        let e
        ;(P[106] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "restricted.environmentSetup.result.savingTooltip",
              defaultMessage: "Wait for your changes to be applied to this chat",
            })),
            (P[106] = e))
          : (e = P[106]),
          (eX = e))
      } else if (ez) {
        let e
        ;(P[107] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "environmentSetup.publish.incompleteSecrets",
              defaultMessage: "Complete the required fields in HTTP secrets before publishing",
            })),
            (P[107] = e))
          : (e = P[107]),
          (eX = e))
      } else if (null != eW) {
        let e
        ;(P[108] !== eW ? ((e = (0, i.jsx)(O, { error: eW })), (P[108] = eW), (P[109] = e)) : (e = P[109]), (eX = e))
      } else if (e$) {
        let e
        ;(P[110] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "restricted.environmentSetup.result.checkStatusTooltip",
              defaultMessage:
                "The app stopped waiting for a publishing update. Publishing may still be running. Check its status without starting another publish",
            })),
            (P[110] = e))
          : (e = P[110]),
          (eX = e))
      } else if (null != eV) eX = eV
      else if (eq) {
        let e
        ;(P[111] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "restricted.environmentSetup.result.invalidOidcConnections",
              defaultMessage:
                "A connection needs attention \xb7 Review connections in Internet access before saving for future chats",
            })),
            (P[111] = e))
          : (e = P[111]),
          (eX = e))
      } else if (eg) {
        let e
        ;(P[112] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "environmentSetup.review.beforePublishing",
              defaultMessage: "Open Needs attention above the composer to finish reviewing your configuration",
            })),
            (P[112] = e))
          : (e = P[112]),
          (eX = e))
      } else if (eh) {
        let e
        ;(P[113] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "restricted.environmentSetup.result.saveBeforePublishingTooltip",
              defaultMessage: "Apply your changes to this chat before saving for future chats",
            })),
            (P[113] = e))
          : (e = P[113]),
          (eX = e))
      } else if (!eS || "ready" !== ea.phase) {
        let e
        ;(P[114] !== E || P[115] !== eN
          ? ((e = (0, i.jsx)(eC, { conversationId: E, isExecutionActive: eN })),
            (P[114] = E),
            (P[115] = eN),
            (P[116] = e))
          : (e = P[116]),
          (eX = e))
      }
      let e0 = ei[Q && "republish" === eQ ? "publish" : eQ]
      P[117] !== e0 ? ((M = (0, i.jsx)(o.A, { ...e0 })), (P[117] = e0), (P[118] = M)) : (M = P[118])
      let e1 = M
      if (Q && "retry" === eQ) {
        let e
        ;(P[119] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, { id: "environmentSetup.footer.retry", defaultMessage: "Retry" })), (P[119] = e))
          : (e = P[119]),
          (e1 = e))
      } else if (Q && "publishing" === eQ) {
        let e
        ;(P[120] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, { id: "environmentSetup.footer.publishing", defaultMessage: "Publishing\u2026" })),
            (P[120] = e))
          : (e = P[120]),
          (e1 = e))
      }
      P[121] !== e$ ||
      P[122] !== ed ||
      P[123] !== er ||
      P[124] !== ea ||
      P[125] !== eS ||
      P[126] !== ee ||
      P[127] !== eT ||
      P[128] !== eZ ||
      P[129] !== Q ||
      P[130] !== eq ||
      P[131] !== em ||
      P[132] !== eP ||
      P[133] !== eh ||
      P[134] !== eW ||
      P[135] !== eH ||
      P[136] !== ef ||
      P[137] !== eK ||
      P[138] !== ez ||
      P[139] !== e1 ||
      P[140] !== eX ||
      P[141] !== eG ||
      P[142] !== eO ||
      P[143] !== eL ||
      P[144] !== et
        ? ((A =
            eZ && !Q
              ? null
              : (0, i.jsx)(m.F, {
                  sizingLabels: Q ? void 0 : Object.entries(ei).map(eI),
                  size: et,
                  color: Q || !eh || e$ ? "primary" : "secondary",
                  disabled:
                    (Q && (eZ || (eH && !eO))) ||
                    eP ||
                    ez ||
                    eK ||
                    (eL ? ee || eT || !eS : !e$ && (eq || !eS || eh || "ready" !== ea.phase)),
                  loading: em,
                  tooltipContent: eX,
                  onClick: () =>
                    ef({
                      configuration: eO && !eL ? { ...er, approval: void 0 } : er,
                      config: ed,
                      retry: eG,
                      failedOperationId: eL ? eW.operation?.id : void 0,
                    }),
                  children: (0, i.jsx)("span", { className: "min-w-0 break-words", children: e1 }),
                })),
          (P[121] = e$),
          (P[122] = ed),
          (P[123] = er),
          (P[124] = ea),
          (P[125] = eS),
          (P[126] = ee),
          (P[127] = eT),
          (P[128] = eZ),
          (P[129] = Q),
          (P[130] = eq),
          (P[131] = em),
          (P[132] = eP),
          (P[133] = eh),
          (P[134] = eW),
          (P[135] = eH),
          (P[136] = ef),
          (P[137] = eK),
          (P[138] = ez),
          (P[139] = e1),
          (P[140] = eX),
          (P[141] = eG),
          (P[142] = eO),
          (P[143] = eL),
          (P[144] = et),
          (P[145] = A))
        : (A = P[145])
      let e2 = A
      if (Q) {
        let e,
          t,
          n,
          a = D
        if (em) {
          let e
          ;(P[146] !== E
            ? ((e = (0, i.jsx)(es, { conversationId: E, elapsedOnly: !0 })), (P[146] = E), (P[147] = e))
            : (e = P[147]),
            (a = e))
        } else if (null != eJ || null != Y) {
          let e
          ;(P[148] !== eH
            ? ((e = (0, i.jsx)(B.E, { publicationFailed: eH })), (P[148] = eH), (P[149] = e))
            : (e = P[149]),
            (a = e))
        }
        let s = `${er.accountId}:${er.userId}:${er.draftId}`
        P[150] !== E || P[151] !== s
          ? ((e = (0, i.jsx)(K, { conversationId: E }, s)), (P[150] = E), (P[151] = s), (P[152] = e))
          : (e = P[152])
        let r = Y ?? (em ? null : eJ)
        return (
          P[153] !== F || P[154] !== N || P[155] !== e2 || P[156] !== a || P[157] !== r
            ? ((t = (0, i.jsxs)(B.W, { status: a, error: r, errorActions: F, children: [N, e2] })),
              (P[153] = F),
              (P[154] = N),
              (P[155] = e2),
              (P[156] = a),
              (P[157] = r),
              (P[158] = t))
            : (t = P[158]),
          P[159] !== e || P[160] !== t
            ? ((n = (0, i.jsxs)("div", { className: "flex min-w-0 flex-col gap-3", children: [e, t] })),
              (P[159] = e),
              (P[160] = t),
              (P[161] = n))
            : (n = P[161]),
          n
        )
      }
      if (eL) {
        let e, t, n
        return (
          P[162] !== F || P[163] !== D
            ? ((e = (0, i.jsxs)(i.Fragment, { children: [D, F] })), (P[162] = F), (P[163] = D), (P[164] = e))
            : (e = P[164]),
          P[165] !== N || P[166] !== e2 || P[167] !== e
            ? ((t = (0, i.jsxs)(q, { secondaryActions: e, children: [N, e2] })),
              (P[165] = N),
              (P[166] = e2),
              (P[167] = e),
              (P[168] = t))
            : (t = P[168]),
          P[169] !== eW.operation || P[170] !== t
            ? ((n = (0, i.jsx)(G, { operation: eW.operation, children: t })),
              (P[169] = eW.operation),
              (P[170] = t),
              (P[171] = n))
            : (n = P[171]),
          n
        )
      }
      if (null == eJ && null == F && null == N && null == D && null == e2) {
        let e
        return (
          P[172] !== E ? ((e = (0, i.jsx)(K, { conversationId: E })), (P[172] = E), (P[173] = e)) : (e = P[173]),
          e
        )
      }
      ;(P[174] !== F || P[175] !== D
        ? ((I = (0, i.jsxs)(i.Fragment, { children: [D, F] })), (P[174] = F), (P[175] = D), (P[176] = I))
        : (I = P[176]),
        P[177] !== N || P[178] !== e2 || P[179] !== I
          ? ((k = (0, i.jsxs)(q, { secondaryActions: I, children: [N, e2] })),
            (P[177] = N),
            (P[178] = e2),
            (P[179] = I),
            (P[180] = k))
          : (k = P[180]))
      let e3 = k,
        e4 = `${er.accountId}:${er.userId}:${er.draftId}`
      return (
        P[181] !== E || P[182] !== e4
          ? ((C = (0, i.jsx)(K, { conversationId: E }, e4)), (P[181] = E), (P[182] = e4), (P[183] = C))
          : (C = P[183]),
        P[184] !== e3 || P[185] !== E || P[186] !== em || P[187] !== eJ?.content
          ? ((T = em
              ? (0, i.jsx)(es, { conversationId: E, children: e3 })
              : (0, i.jsx)(H, { message: eJ?.content, role: "alert", children: e3 })),
            (P[184] = e3),
            (P[185] = E),
            (P[186] = em),
            (P[187] = eJ?.content),
            (P[188] = T))
          : (T = P[188]),
        P[189] !== C || P[190] !== T
          ? ((U = (0, i.jsxs)("div", {
              className: "flex min-w-0 flex-col gap-2 text-sm select-none",
              children: [C, T],
            })),
            (P[189] = C),
            (P[190] = T),
            (P[191] = U))
          : (U = P[191]),
        U
      )
    }
    function eI(e) {
      let [t, n] = e
      return (0, i.jsx)(o.A, { ...n }, t)
    }
    function ek(e) {
      return "name" === e || "description" === e || "access" === e
    }
    function eC(e) {
      let t,
        n,
        r,
        l = (0, a.c)(8),
        { conversationId: u, isExecutionActive: m } = e
      ;(l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, c.Y)()), (l[0] = t)) : (t = l[0]),
        l[1] !== u ? ((n = { hostId: t, threadId: u }), (l[1] = u), (l[2] = n)) : (n = l[2]))
      let p = (0, s._U)(d.as, n),
        h = (0, s._U)(f.pe, u)
      if (m) {
        let e
        return (
          l[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "restricted.environmentSetup.result.publishTooltip.running",
                defaultMessage: "Wait for the current turn to finish",
              })),
              (l[3] = e))
            : (e = l[3]),
          e
        )
      }
      if (p) {
        let e
        return (
          l[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "restricted.environmentSetup.result.publishTooltip.loading",
                defaultMessage: "Checking setup status\u2026",
              })),
              (l[4] = e))
            : (e = l[4]),
          e
        )
      }
      if (h?.status === "interrupted") {
        let e
        return (
          l[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "restricted.environmentSetup.result.publishTooltip.interrupted",
                defaultMessage: "Setup interrupted. Ask Codex to finish",
              })),
              (l[5] = e))
            : (e = l[5]),
          e
        )
      }
      if (h?.status === "failed") {
        let e
        return (
          l[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, {
                id: "restricted.environmentSetup.result.publishTooltip.failed",
                defaultMessage: "Ask Codex to finish setup",
              })),
              (l[6] = e))
            : (e = l[6]),
          e
        )
      }
      return (
        l[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsx)(o.A, {
              id: "restricted.environmentSetup.result.finishSetupBeforePublishing",
              defaultMessage: "Setup isn\u2019t finished yet",
            })),
            (l[7] = r))
          : (r = l[7]),
        r
      )
    }
  },
  UTe7(e, t, n) {
    var i = n("fo2r"),
      a = n("OWtl"),
      s = n("ULpA"),
      r = n("nply"),
      l = n("B9et"),
      o = n("HhRW"),
      d = n("tFcq"),
      u = n("BbjC"),
      c = n("GhRT"),
      m = n("f8Uq")
    let f = (0, i.i1)(a.u, (e, { get: t }) => {
      let n = t(o.ZF, e),
        { data: i, isFetchedAfterMount: a, isSuccess: d } = t(m.wc, e)
      return (
        null != n &&
        null != t(o.fm, e) &&
        null != i &&
        a &&
        d &&
        !t(s.fK, e) &&
        void 0 !== t(o.n6, e) &&
        0 === t(c.tj, e).length &&
        0 === t(u.lD, e).length &&
        !t(l.U3, e) &&
        !t(m.b2, e).isPending &&
        !t(r.km, e).isPending &&
        ("ready" === n.phase || t(u.dH, e))
      )
    })
    async function p(e, t, n) {
      let i = e.get(o.fm, t),
        a = e.get(m.wc, t).data,
        s = e.get(u.Ps, t),
        d = e.get(o.U1, t),
        f = e.get(u.h5, t),
        { isPending: p, mutateAsync: h } = e.get(m.b2, t),
        g = e.get(r.km, t).isPending
      if (
        null == i ||
        null == a ||
        null == s ||
        "pending" === (0, c.ZO)(a, i) ||
        (null == d && null == n && !f) ||
        (null == d && null == n && e.get(c.GM, t)) ||
        p ||
        g ||
        e.get(l.U3, t) ||
        (null != i.draftId && null != i.approval) ||
        e.get(u.lD, t).some((e) => "secrets" !== e)
      )
        return !1
      try {
        return (await h({ configuration: i, config: a, changes: d ?? {}, saveVpn: n }), !0)
      } catch {
        return !1
      }
    }
    n.d(
      t,
      {},
      {
        Ii: f,
        Ny: async function (e, t, n) {
          let i = e.get(o.fm, t),
            a = e.get(o.n6, t),
            s = e.query.getData(m.wc, t)
          if (null == i || null == s || (0, c.Ps)(s, i).length > 0 || !e.get(f, t)) return
          let l = e.get(o.U1, t)?.repositories,
            h = (s.draft ?? s).repositories.map(({ repository_id: e }) => e),
            g = null != l && (l.length !== h.length || l.some((e) => !h.includes(e)))
          if (((e.get(u.dH, t) || null != n) && !(await p(e, t, n))) || g) return
          let v = e.get(o.fm, t),
            b = e.query.getData(m.wc, t)
          !(null == v || null == b || (0, c.Ps)(b, v).length > 0 || !e.get(f, t) || e.get(u.dH, t)) &&
            (0, d.mk)(v, i) &&
            e.get(o.n6, t) === a &&
            (await e
              .get(r.km, t)
              .mutateAsync({ configuration: v, config: b })
              .catch(() => {}))
        },
        zB: p,
      },
    )
  },
}
//# sourceMappingURL=470057.bd1df4af89.js.map
