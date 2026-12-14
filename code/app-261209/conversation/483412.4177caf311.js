export const __rspack_esm_ids = [483412]
export const __webpack_modules__ = {
  dvDp(e, t, r) {
    var n = r("rxoR"),
      a = r("RxZZ"),
      s = r("OMIV")
    r.d(
      t,
      {},
      {
        $: function (e) {
          let t = (0, n.V)().githubLinkTarget
          return (0, a.g4)(e, t) ?? (e(s.JW, "2247892263") ? "code-review-tab" : (0, a.CN)(e, t))
        },
      },
    )
  },
  wHBU(e, t, r) {
    r.d(t, { C: () => _ })
    var n = r("fo2r"),
      a = r("ZU27"),
      s = r("Ot7V"),
      i = r("SGsN"),
      o = r("svjy"),
      l = r("i8Vs"),
      u = r("OWtl")
    r("G5p6")
    var c = r("WwnD"),
      d = r("p45d"),
      g = r("rxoR"),
      p = r("SPnB"),
      m = r("nlNF"),
      h = r("fiy3"),
      f = r("tSEg"),
      v = r("RxZZ"),
      w = r("KH2l"),
      b = r("dvDp"),
      y = r("Jo4i"),
      R = r("Mhsw")
    function q(e, t, r, n, a = "task_link", s = "task_link" === a) {
      if (null == r || null == n || !e(w.Tm)) return { type: "unsupported" }
      if (
        s &&
        (0, v.vq)(e) &&
        (("client-local-thread" === t.routeKind && null == t.persistentWorkspace) || e(f.Rj) || !(0, R.i)(e, r, n))
      )
        return { type: "external", url: r, provider: n.provider }
      let i = (0, y.g)(e, "local", n, "task_pr" === a && !s)
      if ("loading" === i.status) return { type: "pending" }
      let { provider: o, pullRequest: u } = n,
        c = (0, h.g0)(r)
      if (null == c) return { type: "unsupported" }
      let d = c.url
      if ("unavailable" === i.status) {
        let e = "task_link" === a ? r : d
        return "account" !== i.reason
          ? { type: "external", url: e, provider: o }
          : { type: "unavailable", fallbackUrl: "gitlab.com" === u.hostname ? e : void 0 }
      }
      return { type: "open", provider: o, url: c.preserveDestination ? (0, l.UJ)(u, o) : d, destinationUrl: d }
    }
    var M = r("fJxb"),
      k = r("SAl8"),
      x = r("eY8z")
    let A = (0, n.vP)(u.u, 0)
    function _(
      e,
      {
        pullRequestUrl: t,
        normalizedTarget: r,
        onExternal: n,
        originHostId: u = "local",
        replaceTabId: h,
        source: f = "task_pr",
        respectLinkPreference: w = "task_link" === f,
      },
    ) {
      e.set(A, e.get(A) + 1)
      let y = void 0 === r && null != t ? (0, M.Q)(t) : (r ?? null),
        R = q(e.get, e.value, t, y, f, w)
      if ("pending" === R.type) {
        let r = e.get(A)
        return (
          !(async function (e, t, r, n, a, s = "task_link", i = "task_link" === s) {
            let o,
              l = (0, g.V)(),
              u = e.get(m.x2)?.key,
              c = e.get(p.chatGptAuthenticatedAccountId$),
              d = e.get(p.o8),
              h = (e) => (
                null == o &&
                  (0, v.vq)(e) &&
                  (o = {
                    provider: (0, v.CN)(e, l.gitHostingProvider),
                    linkTarget: (0, b.$)(e),
                    connectorId: (0, v.CN)(e, l.gitlabConnectorId),
                  }),
                n(e) ||
                  e(m.x2)?.key !== u ||
                  e(p.chatGptAuthenticatedAccountId$) !== c ||
                  e(p.o8) !== d ||
                  (null != o &&
                    ((0, v.CN)(e, l.gitHostingProvider) !== o.provider ||
                      (0, v.CN)(e, l.gitlabConnectorId) !== o.connectorId ||
                      (0, b.$)(e) !== o.linkTarget))
              ),
              f = h(e.get)
            try {
              if (
                (await e.when(({ get: n }) => (f = h(n)) || "pending" !== q(n, e.value, t, r, s, i).type),
                f || h(e.get))
              )
                return
              a(q(e.get, e.value, t, r, s, i))
              return
            } catch {
              if (f || h(e.get)) return
            }
            a({ type: "unavailable" })
          })(
            e,
            t,
            y,
            (e) => e(A) !== r,
            (t) => {
              C(t) ||
                "external" === t.type ||
                e
                  .get(i.Id)
                  .danger(
                    e
                      .get(o.g)
                      .formatMessage({
                        id: "thread.sidePanel.pullRequestTab.gitLabOpenFailed",
                        defaultMessage:
                          "Could not open this merge request. Check the selected GitLab connection and try again",
                        description: "Error after waiting for a GitLab connection to open an attached merge request",
                      }),
                    { errorAnalytics: { toastId: "thread.sidePanel.pullRequestTab.gitLabOpenFailed" } },
                  )
            },
            f,
            w,
          ),
          !0
        )
      }
      return C(
        "unavailable" === R.type && null != R.fallbackUrl
          ? { type: "external", url: R.fallbackUrl, provider: "gitlab" }
          : R,
      )
      function C(t) {
        if ("external" === t.type) {
          if (null != n) return (n(), !0)
          let r = (0, s.E0)({ href: t.url, initiator: "pull_request_link", hostId: u, originHostId: u }),
            a = (0, l.g0)(t.url)?.provider
          return (
            r && null != a && (0, k.X)(e, { type: "navigation", source: f, destination: a, provider: t.provider }),
            r
          )
        }
        if ("open" !== t.type) return !1
        let { url: r, destinationUrl: i } = t,
          o = `code-review:${r}`,
          g = e.get(a.It.tabById$, o)
        return (
          null != g && "url" in g.props && g.props.url === i && null == h
            ? (0, c.Mn)(e, g)
            : ((0, x.openCodeReviewTab)(e, { url: i, replaceTabId: h, tabId: o }),
              (0, k.X)(e, { type: "navigation", source: f, destination: "code_review", provider: t.provider })),
          "task_link" === f && "github" === t.provider && (0, d.E3)(e, o),
          !0
        )
      }
    }
  },
  ibF3(e, t, r) {
    var n = r("bnxy")
    function a(e) {
      return null != e.line && null != e.path && null != e.side
    }
    function s(e) {
      return {
        content: [
          {
            content_type: "text",
            text: [e, ...(e.replies ?? [])]
              .map((e) =>
                null == e.authorLogin
                  ? e.body
                  : `@${e.authorLogin}:
${e.body}`,
              )
              .join("\n\n"),
          },
        ],
        position: {
          line: e.line,
          path: e.path,
          side: e.side,
          start_line: e.startLine ?? void 0,
          start_side: e.startSide ?? void 0,
        },
        reviewThreadId: e.reviewThreadId,
        type: "comment",
      }
    }
    r.d(
      t,
      {},
      {
        HU: function (e, t, r, a) {
          let i = e.byPath.get((0, n.Fd)(t))
          if (null == i) return []
          let o = [],
            l = new Set()
          for (let t of i.attachments) {
            let n = t.reviewThreadId,
              s = null == n ? void 0 : e.byId.get(n)
            ;(!a || (null != s && a(s))) &&
              (l.add(n),
              o.push(
                null == s
                  ? t
                  : {
                      ...t,
                      ...("thread" === r ? { authorLogin: s.authorLogin } : {}),
                      createdAt: s.createdAt,
                      replies: s.replies,
                      viewerCanReply: s.viewerCanReply,
                    },
              ))
          }
          for (let e of i.comments)
            !l.has(e.reviewThreadId) &&
              (!a || a(e)) &&
              o.push({
                ...s(e),
                authorAvatarUrl: e.authorAvatarUrl,
                authorLogin: e.authorLogin,
                createdAt: e.createdAt,
                isResolved: e.isResolved,
                replies: e.replies,
                url: e.url,
                viewerCanReply: e.viewerCanReply,
                viewerCanResolve: e.viewerCanResolve,
                viewerCanUnresolve: e.viewerCanUnresolve,
              })
          return o
        },
        OO: a,
        kf: function (e, t) {
          let r = new Map(),
            s = new Map()
          function i(e) {
            let t = (0, n.Fd)(e),
              r = s.get(t)
            return (null == r && ((r = { attachments: [], comments: [] }), s.set(t, r)), r)
          }
          for (let t of e) i(t.position.path).attachments.push(t)
          for (let e of t)
            "review_comment" === e.type &&
              null != e.reviewThreadId &&
              (r.set(e.reviewThreadId, e), a(e) && i(e.path).comments.push(e))
          return { byId: r, byPath: s }
        },
        vA: s,
      },
    )
  },
  jMz3(e, t, r) {
    r.d(t, { B: () => G })
    var n = r("alUj"),
      a = r("niyd"),
      s = r("JyQW"),
      i = r("fo2r"),
      o = r("meUz"),
      l = r("tUUe"),
      u = r("AApV"),
      c = r("VsZQ"),
      d = r("ChYf"),
      g = r("rVF8"),
      p = r("JJ2N"),
      m = r("EFj1"),
      h = r("MrQ5"),
      f = r("bVeK"),
      v = r("SGsN"),
      w = r("OWtl"),
      b = r("RxZZ"),
      y = r("LH8k"),
      R = r("MZ1a"),
      q = r("B72h"),
      M = r("HNgP"),
      k = r("SEJy"),
      x = r("dmx7"),
      A = r("H5Qk")
    let _ = (0, A.YK)({
        checks_pending: {
          id: "codeReview.mergeReason.checks_pending",
          defaultMessage: "{count, plural, =0 {Checks pending} one {# check pending} other {# checks pending}}",
        },
        checks_failed: {
          id: "codeReview.mergeReason.checks_failed",
          defaultMessage: "{count, plural, =0 {Checks failed} one {# check failed} other {# checks failed}}",
        },
        check_set_incomplete: {
          id: "codeReview.mergeReason.checkSetIncomplete.counted",
          defaultMessage:
            "{count, plural, =0 {Waiting for the list of required checks} one {Waiting for the list of required checks} other {Waiting for the list of required checks (# requirements)}}",
        },
        checks_must_pass: {
          id: "codeReview.mergeReason.checks_must_pass.counted",
          defaultMessage:
            "{count, plural, =0 {Required checks must pass} one {Required checks must pass} other {Required checks must pass (# requirements)}}",
        },
        approvals_missing: {
          id: "codeReview.mergeReason.approvals_missing.counted",
          defaultMessage:
            "{count, plural, =0 {Approval required} one {Approval required} other {# approvals required}}",
        },
        owner_approval: {
          id: "codeReview.mergeReason.owner_approval.counted",
          defaultMessage:
            "{count, plural, =0 {Code owner approval required} one {Code owner approval required} other {# code owner approvals required}}",
        },
        compliance_approval: {
          id: "codeReview.mergeReason.compliance_approval.counted",
          defaultMessage:
            "{count, plural, =0 {Compliance approval required} one {Compliance approval required} other {# compliance approvals required}}",
        },
        conflict: {
          id: "codeReview.mergeReason.conflict.counted",
          defaultMessage:
            "{count, plural, =0 {Resolve merge conflicts} one {Resolve merge conflicts} other {Resolve merge conflicts (# requirements)}}",
        },
        changes_requested: {
          id: "codeReview.mergeReason.changes_requested.counted",
          defaultMessage:
            "{count, plural, =0 {A reviewer requested changes} one {A reviewer requested changes} other {A reviewer requested changes (# requirements)}}",
        },
        threads_unresolved: {
          id: "codeReview.mergeReason.threads_unresolved.counted",
          defaultMessage:
            "{count, plural, =0 {Resolve open review threads} one {Resolve open review threads} other {Resolve open review threads (# requirements)}}",
        },
        permission_denied: {
          id: "codeReview.mergeReason.permission_denied.counted",
          defaultMessage:
            "{count, plural, =0 {You don\u2019t have permission to merge} one {You don\u2019t have permission to merge} other {You don\u2019t have permission to merge (# requirements)}}",
        },
        behind: {
          id: "codeReview.mergeReason.behind.counted",
          defaultMessage:
            "{count, plural, =0 {Update the branch before merging} one {Update the branch before merging} other {Update the branch before merging (# requirements)}}",
        },
        blocked_review_changes_requested: {
          id: "codeReview.mergeReason.blockedWithReview.counted",
          defaultMessage:
            "{count, plural, =0 {Repository rules block this merge. A reviewer requested changes.} one {Repository rules block this merge. A reviewer requested changes.} other {Repository rules block this merge. A reviewer requested changes. (# requirements)}}",
        },
        blocked: {
          id: "codeReview.mergeReason.blocked.counted",
          defaultMessage:
            "{count, plural, =0 {Repository rules block this merge} one {Repository rules block this merge} other {Repository rules block this merge (# requirements)}}",
        },
        unstable: {
          id: "codeReview.mergeReason.unstable.counted",
          defaultMessage:
            "{count, plural, =0 {GitHub reports non-passing checks} one {GitHub reports non-passing checks} other {GitHub reports non-passing checks (# requirements)}}",
        },
        analysis_pending: {
          id: "codeReview.mergeReason.analysis_pending.counted",
          defaultMessage:
            "{count, plural, =0 {Merge analysis is pending} one {Merge analysis is pending} other {Merge analysis is pending (# requirements)}}",
        },
      }),
      C = new Map(Object.entries(_))
    var j = r("Uokk"),
      S = r("ygO2"),
      I = r("fUne"),
      D = r("mUDD"),
      P = r("EShr"),
      E = r("RNul"),
      B = r("wrup"),
      T = r("kJyi"),
      F = r("T3tn")
    function U(e) {
      let t,
        r,
        i,
        o,
        l,
        u,
        d,
        g,
        p,
        m,
        v,
        w,
        b,
        y,
        q,
        M,
        k,
        x,
        A,
        _,
        C,
        U,
        N,
        $ = (0, a.c)(137),
        {
          primary: Q,
          allowedMergeMethods: O,
          autoMergeDisabled: H,
          autoMergeEnabled: W,
          error: G,
          isAutoMergeDisabling: K,
          isAutoMergeEnabling: J,
          isAutoMergePending: z,
          isDraft: Z,
          isMarkReadyPending: V,
          isCheckingMergeability: Y,
          isMergePending: X,
          isPending: ee,
          mergeDisabled: et,
          mergeDisabledMessage: er,
          mergeMethod: en,
          mergeOpen: ea,
          menu: es,
          isGitLab: ei,
          onAutoMergeChange: eo,
          onMarkReady: el,
          onMerge: eu,
          onMergeMethodChange: ec,
          onMergeOpenChange: ed,
        } = e,
        eg = void 0 !== es && es,
        ep = (0, c.A)(),
        em = void 0 !== ei && ei ? "gitlab" : "github",
        eh = null == O || O.length > 1
      if (
        $[0] !== O ||
        $[1] !== H ||
        $[2] !== W ||
        $[3] !== G ||
        $[4] !== eh ||
        $[5] !== ep ||
        $[6] !== K ||
        $[7] !== J ||
        $[8] !== z ||
        $[9] !== Y ||
        $[10] !== Z ||
        $[11] !== V ||
        $[12] !== X ||
        $[13] !== ee ||
        $[14] !== eg ||
        $[15] !== et ||
        $[16] !== er ||
        $[17] !== en ||
        $[18] !== ea ||
        $[19] !== eo ||
        $[20] !== el ||
        $[21] !== eu ||
        $[22] !== ec ||
        $[23] !== ed ||
        $[24] !== Q ||
        $[25] !== em
      ) {
        m = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            a,
            c,
            x,
            A,
            _,
            C,
            S,
            U = (function (e) {
              switch (e) {
                case "gitlab":
                  return (0, n.jsx)(j.A, {
                    id: "pullRequestDetail.merge.withoutSquash",
                    defaultMessage: "Do not squash",
                  })
                case "github":
                  return (0, n.jsx)(j.A, { id: "pullRequestDetail.merge.commit", defaultMessage: "Merge commit" })
              }
            })(em)
          ;($[43] !== em
            ? ((e = (function (e) {
                switch (e) {
                  case "gitlab":
                    return (0, n.jsx)(j.A, {
                      id: "pullRequestDetail.merge.confirmWithoutSquash",
                      defaultMessage: "Merge without squashing",
                    })
                  case "github":
                    return (0, n.jsx)(j.A, {
                      id: "pullRequestDetail.merge.confirmMergeCommit",
                      defaultMessage: "Create merge commit",
                    })
                }
              })(em)),
              ($[43] = em),
              ($[44] = e))
            : (e = $[44]),
            (i = e),
            $[45] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, n.jsx)(j.A, { id: "pullRequestDetail.actions.markReady", defaultMessage: "Mark ready" })),
                ($[45] = a))
              : (a = $[45]))
          let N = a
          if (eg && Z) {
            let e, t, r, a, s, i
            ;($[46] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(f.ALZ, {})), ($[46] = e))
              : (e = $[46]),
              $[47] !== V
                ? ((t = V ? (0, n.jsx)(E.y, { className: "icon-sm" }) : void 0), ($[47] = V), ($[48] = t))
                : (t = $[48]),
              $[49] !== el
                ? ((r = (e) => {
                    ;(e.preventDefault(), el())
                  }),
                  ($[49] = el),
                  ($[50] = r))
                : (r = $[50]),
              $[51] !== ee || $[52] !== t || $[53] !== r
                ? ((a = (0, n.jsx)(h.ms.Item, { disabled: ee, leftIcon: e, rightIcon: t, onSelect: r, children: N })),
                  ($[51] = ee),
                  ($[52] = t),
                  ($[53] = r),
                  ($[54] = a))
                : (a = $[54]),
              $[55] !== G
                ? ((s = null == G ? null : (0, n.jsx)(h.ms.Message, { role: "alert", tone: "error", children: G })),
                  ($[55] = G),
                  ($[56] = s))
                : (s = $[56]),
              $[57] !== a || $[58] !== s
                ? ((i = (0, n.jsxs)(n.Fragment, { children: [a, s] })), ($[57] = a), ($[58] = s), ($[59] = i))
                : (i = $[59]),
              (m = i))
            break e
          }
          ;($[60] !== ed ? ((c = () => ed(!0)), ($[60] = ed), ($[61] = c)) : (c = $[61]),
            $[62] !== H ||
            $[63] !== W ||
            $[64] !== K ||
            $[65] !== J ||
            $[66] !== z ||
            $[67] !== X ||
            $[68] !== et ||
            $[69] !== er ||
            $[70] !== eo ||
            $[71] !== c
              ? ((x = {
                  autoMergeDisabled: H,
                  isAutoMergeDisabling: K,
                  isAutoMergeEnabled: W,
                  isAutoMergeEnabling: J,
                  isAutoMergePending: z,
                  isMergePending: X,
                  mergeDisabled: et,
                  mergeDisabledMessage: er,
                  onAutoMergeChange: eo,
                  onMerge: c,
                }),
                ($[62] = H),
                ($[63] = W),
                ($[64] = K),
                ($[65] = J),
                ($[66] = z),
                ($[67] = X),
                ($[68] = et),
                ($[69] = er),
                ($[70] = eo),
                ($[71] = c),
                ($[72] = x))
              : (x = $[72]))
          let es = x
          $[73] !== W || $[74] !== Y || $[75] !== eg || $[76] !== es || $[77] !== Q
            ? ((A = eg
                ? (0, n.jsx)(B.M, { ...es, isDraft: !1, menuItem: !0, menuIcon: W ? null : (0, n.jsx)(f.SGL, {}) })
                : (0, n.jsx)(T.M, { ...es, primary: Q, isCheckingMergeability: Y })),
              ($[73] = W),
              ($[74] = Y),
              ($[75] = eg),
              ($[76] = es),
              ($[77] = Q),
              ($[78] = A))
            : (A = $[78])
          let ei = A
          ;($[79] !== G || $[80] !== eg || $[81] !== ea
            ? ((g = eg && null != G && !ea && (0, n.jsx)(h.ms.Message, { tone: "error", role: "alert", children: G })),
              ($[79] = G),
              ($[80] = eg),
              ($[81] = ea),
              ($[82] = g))
            : (g = $[82]),
            $[83] !== Z || $[84] !== V || $[85] !== ee || $[86] !== ei || $[87] !== el
              ? ((p = Z
                  ? (0, n.jsx)(s.m, {
                      content: N,
                      enabledWhen: "target-overflows",
                      openDelay: 250,
                      children: (0, n.jsx)(R.DW, {
                        variant: "primary",
                        disabled: ee || V,
                        "aria-busy": V || void 0,
                        onClick: el,
                        children: (0, n.jsx)(F.Ml, {
                          width: "merge",
                          icon: V ? (0, n.jsx)(E.y, { className: "icon-sm" }) : (0, n.jsx)(f.ALZ, {}),
                          leadingIcon: V ? (0, n.jsx)(E.y, { className: "icon-sm" }) : void 0,
                          children: N,
                        }),
                      }),
                    })
                  : ei),
                ($[83] = Z),
                ($[84] = V),
                ($[85] = ee),
                ($[86] = ei),
                ($[87] = el),
                ($[88] = p))
              : (p = $[88]),
            (r = I.lG),
            (o = !1),
            (l = ea),
            (u = ed),
            $[89] === Symbol.for("react.memo_cache_sentinel") ? ((d = (0, n.jsx)(I.De, {})), ($[89] = d)) : (d = $[89]),
            (t = D.R4),
            (v = "form"),
            (w = ee),
            $[90] !== ee || $[91] !== eu
              ? ((b = (e) => {
                  ;(e.preventDefault(), ee || eu())
                }),
                ($[90] = ee),
                ($[91] = eu),
                ($[92] = b))
              : (b = $[92]),
            $[93] !== em ? ((_ = L(em)), ($[93] = em), ($[94] = _)) : (_ = $[94]),
            $[95] !== _
              ? ((y = (0, n.jsx)(I.L3, { className: "sr-only", children: _ })), ($[95] = _), ($[96] = y))
              : (y = $[96]),
            $[97] !== eh
              ? ((q = (0, n.jsx)(I.rr, {
                  className: "sr-only",
                  children: eh
                    ? (0, n.jsx)(j.A, {
                        id: "pullRequestDetail.merge.description",
                        defaultMessage: "Choose a merge method and confirm.",
                      })
                    : (0, n.jsx)(j.A, {
                        id: "pullRequestDetail.merge.description.singleMethod",
                        defaultMessage: "Confirm the selected merge method.",
                      }),
                })),
                ($[97] = eh),
                ($[98] = q))
              : (q = $[98]),
            $[99] !== em ? ((C = L(em)), ($[99] = em), ($[100] = C)) : (C = $[100]),
            $[101] !== em
              ? ((S = (function (e) {
                  switch (e) {
                    case "gitlab":
                      return (0, n.jsx)(j.A, {
                        id: "pullRequestDetail.merge.projectDefaultSubtitle",
                        defaultMessage: "GitLab will merge only if the displayed head commit still matches",
                      })
                    case "github":
                      return (0, n.jsx)(j.A, {
                        id: "pullRequestDetail.merge.subtitle",
                        defaultMessage: "GitHub will merge only if the displayed head commit still matches.",
                      })
                  }
                })(em)),
                ($[101] = em),
                ($[102] = S))
              : (S = $[102]),
            $[103] !== C || $[104] !== S
              ? ((M = (0, n.jsx)(D.OO, { children: (0, n.jsx)(D.c7, { title: C, subtitle: S }) })),
                ($[103] = C),
                ($[104] = S),
                ($[105] = M))
              : (M = $[105]),
            (k = eh
              ? (0, n.jsx)(D.OO, {
                  children: (0, n.jsx)(P.T, {
                    ariaLabel: ep.formatMessage({
                      id: "pullRequestDetail.merge.method",
                      defaultMessage: "Merge method",
                    }),
                    options: [
                      {
                        id: "squash",
                        label: (0, n.jsx)(j.A, { id: "pullRequestDetail.merge.squash", defaultMessage: "Squash" }),
                      },
                      { id: "merge", label: U },
                    ].filter((e) => {
                      let { id: t } = e
                      return null == O || O.includes(t)
                    }),
                    selectedId: en,
                    onSelect: ec,
                  }),
                })
              : null))
        }
        ;(($[0] = O),
          ($[1] = H),
          ($[2] = W),
          ($[3] = G),
          ($[4] = eh),
          ($[5] = ep),
          ($[6] = K),
          ($[7] = J),
          ($[8] = z),
          ($[9] = Y),
          ($[10] = Z),
          ($[11] = V),
          ($[12] = X),
          ($[13] = ee),
          ($[14] = eg),
          ($[15] = et),
          ($[16] = er),
          ($[17] = en),
          ($[18] = ea),
          ($[19] = eo),
          ($[20] = el),
          ($[21] = eu),
          ($[22] = ec),
          ($[23] = ed),
          ($[24] = Q),
          ($[25] = em),
          ($[26] = t),
          ($[27] = r),
          ($[28] = i),
          ($[29] = o),
          ($[30] = l),
          ($[31] = u),
          ($[32] = d),
          ($[33] = g),
          ($[34] = p),
          ($[35] = m),
          ($[36] = v),
          ($[37] = w),
          ($[38] = b),
          ($[39] = y),
          ($[40] = q),
          ($[41] = M),
          ($[42] = k))
      } else
        ((t = $[26]),
          (r = $[27]),
          (i = $[28]),
          (o = $[29]),
          (l = $[30]),
          (u = $[31]),
          (d = $[32]),
          (g = $[33]),
          (p = $[34]),
          (m = $[35]),
          (v = $[36]),
          (w = $[37]),
          (b = $[38]),
          (y = $[39]),
          (q = $[40]),
          (M = $[41]),
          (k = $[42]))
      return m !== Symbol.for("react.early_return_sentinel")
        ? m
        : ($[106] !== G
            ? ((x =
                null == G
                  ? null
                  : (0, n.jsx)(D.OO, {
                      children: (0, n.jsx)("div", { className: "text-sm text-danger", role: "alert", children: G }),
                    })),
              ($[106] = G),
              ($[107] = x))
            : (x = $[107]),
          $[108] !== i || $[109] !== en
            ? ((A =
                "squash" === en
                  ? (0, n.jsx)(j.A, { id: "pullRequestDetail.merge.confirmSquash", defaultMessage: "Squash and merge" })
                  : i),
              ($[108] = i),
              ($[109] = en),
              ($[110] = A))
            : (A = $[110]),
          $[111] !== ee || $[112] !== et || $[113] !== A
            ? ((_ = (0, n.jsx)(D.OO, {
                children: (0, n.jsx)(D.Es, {
                  children: (0, n.jsx)(S.$, {
                    color: "primary",
                    disabled: et,
                    loading: ee,
                    type: "submit",
                    children: A,
                  }),
                }),
              })),
              ($[111] = ee),
              ($[112] = et),
              ($[113] = A),
              ($[114] = _))
            : (_ = $[114]),
          $[115] !== t ||
          $[116] !== x ||
          $[117] !== _ ||
          $[118] !== v ||
          $[119] !== w ||
          $[120] !== b ||
          $[121] !== y ||
          $[122] !== q ||
          $[123] !== M ||
          $[124] !== k
            ? ((C = (0, n.jsxs)(t, { as: v, "aria-busy": w, onSubmit: b, children: [y, q, M, k, x, _] })),
              ($[115] = t),
              ($[116] = x),
              ($[117] = _),
              ($[118] = v),
              ($[119] = w),
              ($[120] = b),
              ($[121] = y),
              ($[122] = q),
              ($[123] = M),
              ($[124] = k),
              ($[125] = C))
            : (C = $[125]),
          $[126] !== r || $[127] !== o || $[128] !== l || $[129] !== u || $[130] !== d || $[131] !== C
            ? ((U = (0, n.jsxs)(r, { showDialogClose: o, open: l, onOpenChange: u, children: [d, C] })),
              ($[126] = r),
              ($[127] = o),
              ($[128] = l),
              ($[129] = u),
              ($[130] = d),
              ($[131] = C),
              ($[132] = U))
            : (U = $[132]),
          $[133] !== g || $[134] !== p || $[135] !== U
            ? ((N = (0, n.jsxs)(n.Fragment, { children: [g, p, U] })),
              ($[133] = g),
              ($[134] = p),
              ($[135] = U),
              ($[136] = N))
            : (N = $[136]),
          N)
    }
    function L(e) {
      switch (e) {
        case "gitlab":
          return (0, n.jsx)(j.A, { id: "codeReview.gitlab.mergeTitle", defaultMessage: "Merge this merge request" })
        case "github":
          return (0, n.jsx)(j.A, { id: "pullRequestDetail.merge.title", defaultMessage: "Merge pull request" })
      }
    }
    var N = r("CASd"),
      $ = r("TDVu"),
      Q = r("HOLv"),
      O = r("wKuj")
    let H = (0, A.YK)({
      draft: { id: "pullRequestSidePanel.status.draft", defaultMessage: "Draft" },
      open: { id: "pullRequestDetail.header.openState", defaultMessage: "Open" },
      closed: { id: "pullRequestSidePanel.status.close", defaultMessage: "Closed" },
    })
    function W(e) {
      let t,
        r,
        s,
        i,
        o,
        l = (0, a.c)(23),
        {
          provider: u,
          disabled: d,
          menu: g,
          handoff: p,
          pendingStatus: m,
          isInMergeQueue: f,
          status: v,
          onStatusChange: w,
        } = e,
        b = void 0 !== d && d,
        y = void 0 === m ? null : m,
        R = (0, c.A)(),
        q = p ?? H
      ;(l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = ["draft", "open", "closed"]), (l[0] = t)) : (t = l[0]),
        l[1] !== b || l[2] !== R || l[3] !== q || l[4] !== w || l[5] !== y || l[6] !== v
          ? ((r = t.map((e) => {
              let t = q[e]
              if (null == t) return null
              let r = y === e,
                a = v === e
              return (0, n.jsx)(
                h.ms.Item,
                {
                  "aria-busy": r || void 0,
                  disabled: b || a || ("closed" === v && "draft" === e),
                  focusableWhenDisabled: r,
                  rightIcon: r
                    ? (0, n.jsx)(E.y, { className: "icon-xs" })
                    : a && (0, n.jsx)(Q.I, { "aria-hidden": !1, asset: $.G }),
                  onSelect: () => w(e),
                  children: R.formatMessage(t),
                },
                e,
              )
            })),
            (l[1] = b),
            (l[2] = R),
            (l[3] = q),
            (l[4] = w),
            (l[5] = y),
            (l[6] = v),
            (l[7] = r))
          : (r = l[7]))
      let M = r
      if (void 0 !== g && g) {
        let e
        return (l[8] !== M ? ((e = (0, n.jsx)(n.Fragment, { children: M })), (l[8] = M), (l[9] = e)) : (e = l[9]), e)
      }
      l[10] !== R || l[11] !== u
        ? ((s = (function (e, t) {
            switch (t) {
              case "gitlab":
                return e.formatMessage({
                  id: "codeReview.gitlab.states.statusChangeLabel",
                  defaultMessage: "Change merge request status",
                })
              case "github":
                return e.formatMessage({
                  id: "pullRequestSidePanel.status.change",
                  defaultMessage: "Change pull request status",
                })
            }
          })(R, u)),
          (l[10] = R),
          (l[11] = u),
          (l[12] = s))
        : (s = l[12])
      let k = null != y
      return (
        l[13] !== b || l[14] !== f || l[15] !== v || l[16] !== s || l[17] !== k
          ? ((i = (0, n.jsx)(O.i, {
              interactive: !0,
              "aria-description": s,
              disabled: b,
              loading: k,
              isInMergeQueue: f,
              status: v,
            })),
            (l[13] = b),
            (l[14] = f),
            (l[15] = v),
            (l[16] = s),
            (l[17] = k),
            (l[18] = i))
          : (i = l[18]),
        l[19] !== b || l[20] !== M || l[21] !== i
          ? ((o = (0, n.jsx)(h.Ab, { contentWidth: "xs", disabled: b, triggerButton: i, children: M })),
            (l[19] = b),
            (l[20] = M),
            (l[21] = i),
            (l[22] = o))
          : (o = l[22]),
        o
      )
    }
    function G(e) {
      let t,
        r,
        s,
        o,
        l = (0, a.c)(20),
        { account: u, detail: c, placement: d, menu: p, surface: m, unavailable: h } = e,
        f = void 0 !== p && p,
        v = void 0 === m ? "pull_request_page" : m,
        w = void 0 === h ? null : h
      l[0] !== u || l[1] !== c.pullRequest
        ? ((t = { account: u, pullRequest: c.pullRequest }), (l[0] = u), (l[1] = c.pullRequest), (l[2] = t))
        : (t = l[2])
      let b = !0 === (0, i._U)(x.F, t).canUpdate
      l[3] !== c || l[4] !== f || l[5] !== d || l[6] !== w
        ? ((r = w ?? ("header" !== d || f ? null : (0, n.jsx)(T.L, { detail: c }))),
          (l[3] = c),
          (l[4] = f),
          (l[5] = d),
          (l[6] = w),
          (l[7] = r))
        : (r = l[7])
      let y = r
      if ("locked" === c.state) return y
      let R = null
      if ("gitlab" !== c.provider && !1 === c.isAuthor) {
        let e
        ;(l[8] !== c
          ? ((e = (function (e) {
              if ("closed" === e.state) return e.viewerCanReopen ? { open: g.b.reopen } : {}
              if ("open" !== e.state) return {}
              let t = {}
              return (
                e.hasWritePermission && (e.isDraft ? (t.open = g.b.ready) : (t.draft = g.b.draft)),
                e.viewerCanClose && (t.closed = g.b.close),
                t
              )
            })(c)),
            (l[8] = c),
            (l[9] = e))
          : (e = l[9]),
          (R = e),
          (s =
            "status" === d
              ? Object.keys(R).length > 0
              : "open" === c.state && !c.isDraft && (!0 === c.hasWritePermission || !0 === c.canManageAutoMerge)))
      } else
        s =
          "status" === d
            ? b && ((0, k.dA)(u) || !0 === c.isAuthor)
            : "open" === c.state && ((0, k.dA)(u) ? !c.isDraft || b : !0 === c.isAuthor)
      if (!s) {
        let e
        if (null != w || "header" === d) return y
        let t = "gitlab" === c.provider ? void 0 : c.isInMergeQueue,
          r = "open" === c.state && c.isDraft ? "draft" : c.state
        return (
          l[10] !== t || l[11] !== r
            ? ((e = (0, n.jsx)(O.i, { isInMergeQueue: t, status: r })), (l[10] = t), (l[11] = r), (l[12] = e))
            : (e = l[12]),
          e
        )
      }
      return (
        l[13] !== u || l[14] !== c || l[15] !== R || l[16] !== f || l[17] !== d || l[18] !== v
          ? ((o = (0, n.jsx)(K, { account: u, detail: c, placement: d, menu: f, handoff: R, surface: v })),
            (l[13] = u),
            (l[14] = c),
            (l[15] = R),
            (l[16] = f),
            (l[17] = d),
            (l[18] = v),
            (l[19] = o))
          : (o = l[19]),
        o
      )
    }
    function K(e) {
      let t,
        g,
        x,
        A,
        j,
        S,
        I,
        D,
        P,
        E,
        B,
        T,
        L,
        $,
        Q,
        O,
        H,
        G = (0, a.c)(134),
        { account: K, detail: J, placement: z, menu: Z, handoff: V, surface: Y } = e,
        X = (0, i.gh)(w.u),
        ee = (0, c.A)()
      G[0] !== K || G[1] !== J.pullRequest
        ? ((t = { account: K, pullRequest: J.pullRequest }), (G[0] = K), (G[1] = J.pullRequest), (G[2] = t))
        : (t = G[2])
      let et = t
      G[3] !== J || G[4] !== et ? ((g = { request: et, detail: J }), (G[3] = J), (G[4] = et), (G[5] = g)) : (g = G[5])
      let er = (0, i._U)(q.o, g),
        en = er.data,
        ea = (0, i._U)(M.Kc, et),
        es = (0, i._U)(M.RR, et),
        ei = (0, i._U)(M.Cn, et),
        [eo, el] = (0, u.useState)(!1),
        [eu, ec] = (0, u.useState)(J.headRevision),
        [ed, eg] = (0, u.useState)(null),
        [ep, em] = (0, u.useState)(!1),
        eh = (0, b.iK)(o.Ugj.pullRequestMergeMethod),
        [ef, ev] = (0, u.useState)(null)
      G[6] !== K ||
      G[7] !== en?.allowedMergeMethods?.length ||
      G[8] !== en?.canMerge ||
      G[9] !== en?.ciStatus ||
      G[10] !== en?.mergeBlocker ||
      G[11] !== J.headRevision ||
      G[12] !== J.state ||
      G[13] !== ea
        ? ((x =
            "open" !== J.state ||
            en?.mergeBlocker != null ||
            ((0, k.dA)(K) && (en?.ciStatus === "failing" || en?.ciStatus === "pending")) ||
            en?.allowedMergeMethods?.length === 0 ||
            !en?.canMerge ||
            null == J.headRevision ||
            ea),
          (G[6] = K),
          (G[7] = en?.allowedMergeMethods?.length),
          (G[8] = en?.canMerge),
          (G[9] = en?.ciStatus),
          (G[10] = en?.mergeBlocker),
          (G[11] = J.headRevision),
          (G[12] = J.state),
          (G[13] = ea),
          (G[14] = x))
        : (x = G[14])
      let ew = x,
        eb = es.isPending && es.variables?.action === "toggle-auto-merge" ? es.variables.enabled : null,
        ey = es.isPending ? es.variables?.action : null,
        eR = null
      "mark-draft" === ey
        ? (eR = "draft")
        : "close" === ey
          ? (eR = "closed")
          : ("mark-ready" === ey || "reopen" === ey || "reopen-ready" === ey) && (eR = "open")
      let eq = eb ?? en?.isAutoMergeEnabled === !0,
        eM =
          "open" !== J.state ||
          (!eq && (J.isDraft || null == J.headRevision || en?.allowedMergeMethods?.length === 0)) ||
          (eq ? !en?.canCancelAutoMerge : !en?.canScheduleAutoMerge) ||
          ea,
        ek = ep ? "squash" : (ed ?? eh ?? "merge")
      G[15] !== en || G[16] !== ek || G[17] !== ep
        ? ((A =
            ep || en?.allowedMergeMethods == null || en?.allowedMergeMethods.includes(ek)
              ? ek
              : (en?.allowedMergeMethods[0] ?? ek)),
          (G[15] = en),
          (G[16] = ek),
          (G[17] = ep),
          (G[18] = A))
        : (A = G[18])
      let ex = A,
        eA = "closed" === J.state ? "closed" : J.isDraft ? "draft" : "open"
      G[19] !== J.headRevision
        ? ((j = () => {
            ;(ev(null), ec(J.headRevision), el(!0))
          }),
          (G[19] = J.headRevision),
          (G[20] = j))
        : (j = G[20])
      let e_ =
        "header" === z && !Z && (!0 === J.isAuthor || null != V) && "open" === J.state && !J.isDraft && !eq && !ew
      ;(G[21] !== e_ ? ((S = { enabled: e_ }), (G[21] = e_), (G[22] = S)) : (S = G[22]),
        (0, m.K)("git.mergePullRequest", j, S),
        G[23] !== Z || G[24] !== z || G[25] !== X
          ? ((I = function (e, t) {
              ;(ev(e),
                ("status" === z || !Z || (void 0 !== t && t)) &&
                  X.get(v.Id).danger(e, { errorAnalytics: { toastId: "pullRequestDetailActions.showError" } }))
            }),
            (G[23] = Z),
            (G[24] = z),
            (G[25] = X),
            (G[26] = I))
          : (I = G[26]))
      let eC = I
      G[27] !== ee || G[28] !== eh || G[29] !== X || G[30] !== ep
        ? ((D = function () {
            ep &&
              "squash" !== eh &&
              (0, b.gc)(X, o.Ugj.pullRequestMergeMethod, "squash").catch(() => {
                X.get(v.Id).danger(
                  ee.formatMessage({
                    id: "pullRequestDetail.actions.squashPreferenceError",
                    defaultMessage: "Couldn\u2019t save squash as your default merge method",
                  }),
                  { errorAnalytics: { toastId: "pullRequestDetail.actions.squashPreferenceError" } },
                )
              })
          }),
          (G[27] = ee),
          (G[28] = eh),
          (G[29] = X),
          (G[30] = ep),
          (G[31] = D))
        : (D = G[31])
      let ej = D
      G[32] !== K ||
      G[33] !== J ||
      G[34] !== V ||
      G[35] !== et ||
      G[36] !== X ||
      G[37] !== eC ||
      G[38] !== eA ||
      G[39] !== Y
        ? ((P = function (e) {
            let t = (0, N.U$)(eA, e, J.isDraft && null == V)
            ;(ev(null),
              (0, p.H)(X, {
                account: K,
                action: (function (e) {
                  switch (e) {
                    case "close":
                      return "close"
                    case "mark-draft":
                      return "mark_draft"
                    case "mark-ready":
                      return "mark_ready"
                    case "reopen":
                    case "reopen-ready":
                      return "reopen"
                  }
                })(t),
                item: J,
                surface: Y,
              }),
              X.get(M.RR, et)
                .mutateAsync({ ...et, action: t })
                .catch((e) => {
                  eC(e.message)
                }))
          }),
          (G[32] = K),
          (G[33] = J),
          (G[34] = V),
          (G[35] = et),
          (G[36] = X),
          (G[37] = eC),
          (G[38] = eA),
          (G[39] = Y),
          (G[40] = P))
        : (P = G[40])
      let eS = P
      G[41] !== ee || G[42] !== ex || G[43] !== eC
        ? ((E = function (e, t) {
            if (t && "merge" === ex && /merge commits are not allowed on this repository/i.test(e.message)) {
              ;(em(!0),
                eC(
                  ee.formatMessage({
                    id: "pullRequestDetail.actions.repoRestrictionError",
                    defaultMessage: "Merge commits are disabled in this repository; try again with squash",
                  }),
                  !0,
                ))
              return
            }
            eC((0, y.d)(e)?.message ?? e.message, !0)
          }),
          (G[41] = ee),
          (G[42] = ex),
          (G[43] = eC),
          (G[44] = E))
        : (E = G[44])
      let eI = E
      G[45] !== K ||
      G[46] !== en?.headRevision ||
      G[47] !== J ||
      G[48] !== et ||
      G[49] !== ex ||
      G[50] !== ej ||
      G[51] !== X ||
      G[52] !== eI ||
      G[53] !== Y
        ? ((B = function (e) {
            ;(ev(null),
              (0, p.H)(X, { account: K, action: e ? "enable_auto_merge" : "disable_auto_merge", item: J, surface: Y }),
              X.get(M.RR, et)
                .mutateAsync(
                  (0, k.dA)(K)
                    ? {
                        ...et,
                        account: K,
                        action: "toggle-auto-merge",
                        enabled: e,
                        mergeMethod: ex,
                        expectedHeadRevision: J.headRevision ?? en?.headRevision ?? void 0,
                      }
                    : { ...et, account: K, action: "toggle-auto-merge", enabled: e, mergeMethod: ex },
                )
                .then(() => {
                  ;(e && ej(), em(!1))
                })
                .catch((t) => {
                  eI(t, e)
                }))
          }),
          (G[45] = K),
          (G[46] = en?.headRevision),
          (G[47] = J),
          (G[48] = et),
          (G[49] = ex),
          (G[50] = ej),
          (G[51] = X),
          (G[52] = eI),
          (G[53] = Y),
          (G[54] = B))
        : (B = G[54])
      let eD = B
      G[55] !== K ||
      G[56] !== J ||
      G[57] !== V ||
      G[58] !== et ||
      G[59] !== ew ||
      G[60] !== ex ||
      G[61] !== ej ||
      G[62] !== z ||
      G[63] !== eu ||
      G[64] !== X ||
      G[65] !== eI ||
      G[66] !== Y
        ? ((T = function () {
            if (ew) return
            let e = "header" === z && ("gitlab" === J.provider || null != V) ? eu : J.headRevision
            null != e &&
              (ev(null),
              (0, p.H)(X, { account: K, action: "merge", item: J, surface: Y }),
              X.get(M.Cn, et)
                .mutateAsync({
                  expectedHeadRevision: e,
                  mergeMethod: ex,
                  onAccepted: () => {
                    X.get(d.G, { name: "toys.confetti" }).isCapable &&
                      (async function () {
                        let { fireConfettiCannon: e } = await r.e(313337).then(() => r("gGUF"))
                        e()
                      })()
                  },
                })
                .then(() => {
                  ;(ej(), em(!1), el(!1))
                })
                .catch((e) => {
                  eI(e, !0)
                }))
          }),
          (G[55] = K),
          (G[56] = J),
          (G[57] = V),
          (G[58] = et),
          (G[59] = ew),
          (G[60] = ex),
          (G[61] = ej),
          (G[62] = z),
          (G[63] = eu),
          (G[64] = X),
          (G[65] = eI),
          (G[66] = Y),
          (G[67] = T))
        : (T = G[67])
      let eP = T
      if ("status" === z) {
        let e, t
        G[68] !== K ? ((e = (0, l.u)(K)), (G[68] = K), (G[69] = e)) : (e = G[69])
        let r = "gitlab" === J.provider ? void 0 : J.isInMergeQueue
        return (
          G[70] !== V ||
          G[71] !== ea ||
          G[72] !== Z ||
          G[73] !== eR ||
          G[74] !== eA ||
          G[75] !== e ||
          G[76] !== r ||
          G[77] !== eS
            ? ((t = (0, n.jsx)(W, {
                menu: Z,
                provider: e,
                disabled: ea,
                handoff: V,
                pendingStatus: eR,
                isInMergeQueue: r,
                status: eA,
                onStatusChange: eS,
              })),
              (G[70] = V),
              (G[71] = ea),
              (G[72] = Z),
              (G[73] = eR),
              (G[74] = eA),
              (G[75] = e),
              (G[76] = r),
              (G[77] = eS),
              (G[78] = t))
            : (t = G[78]),
          t
        )
      }
      if (null != er.error) {
        let e, t, r, a, i, o, l
        G[79] !== ee
          ? ((e = ee.formatMessage({ id: "pullRequestDetail.actions.reload", defaultMessage: "Reload merge actions" })),
            (G[79] = ee),
            (G[80] = e))
          : (e = G[80])
        let u = e
        if (Z) {
          let e, t
          return (
            G[81] !== er
              ? ((e = (e) => {
                  ;(e.preventDefault(), er.refetch?.())
                }),
                (G[81] = er),
                (G[82] = e))
              : (e = G[82]),
            G[83] !== u || G[84] !== e
              ? ((t = (0, n.jsx)(h.ms.Item, { onSelect: e, children: u })), (G[83] = u), (G[84] = e), (G[85] = t))
              : (t = G[85]),
            t
          )
        }
        return (
          G[86] !== er ? ((t = () => void er.refetch?.()), (G[86] = er), (G[87] = t)) : (t = G[87]),
          G[88] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, n.jsx)(f._7Q, {})), (a = (0, n.jsx)(f._7Q, {})), (G[88] = r), (G[89] = a))
            : ((r = G[88]), (a = G[89])),
          G[90] !== u
            ? ((i = (0, n.jsx)(F.Ml, { width: "merge", icon: r, leadingIcon: a, children: u })),
              (G[90] = u),
              (G[91] = i))
            : (i = G[91]),
          G[92] !== u || G[93] !== t || G[94] !== i
            ? ((o = (0, n.jsx)(R.DW, { "aria-label": u, onClick: t, children: i })),
              (G[92] = u),
              (G[93] = t),
              (G[94] = i),
              (G[95] = o))
            : (o = G[95]),
          G[96] !== u || G[97] !== o
            ? ((l = (0, n.jsx)(s.m, { content: u, children: o })), (G[96] = u), (G[97] = o), (G[98] = l))
            : (l = G[98]),
          l
        )
      }
      let eE = null == V,
        eB = en?.allowedMergeMethods,
        eT = !1 === eb,
        eF = !0 === eb,
        eU = es.isPending,
        eL = J.isDraft,
        eN = "mark-ready" === ey,
        e$ = ei.isPending,
        eQ = (null == en && er.isFetching) || ("gitlab" !== J.provider && en?.mergeBlocker === "unknown")
      G[99] !== K || G[100] !== en || G[101] !== J || G[102] !== ee || G[103] !== ea
        ? ((L = (function (e, t, r, n, a) {
            if (r)
              switch (a) {
                case "gitlab":
                  return n.formatMessage({
                    id: "codeReview.gitlab.mergePending",
                    defaultMessage: "Another merge request update is in progress",
                  })
                case "github":
                  return n.formatMessage({
                    id: "pullRequestDetail.actions.merge.disabled.pending",
                    defaultMessage: "Another pull request update is in progress",
                  })
              }
            if ("closed" === e.state)
              switch (a) {
                case "gitlab":
                  return n.formatMessage({
                    id: "codeReview.gitlab.mergeClosed",
                    defaultMessage: "Reopen this merge request before merging",
                  })
                case "github":
                  return n.formatMessage({
                    id: "pullRequestDetail.actions.merge.disabled.closed",
                    defaultMessage: "Reopen this pull request before merging",
                  })
              }
            if (e.isDraft)
              switch (a) {
                case "gitlab":
                  return n.formatMessage({
                    id: "codeReview.gitlab.mergeDraft",
                    defaultMessage: "Mark this merge request ready for review before merging",
                  })
                case "github":
                  return n.formatMessage({
                    id: "pullRequestDetail.actions.merge.disabled.draft",
                    defaultMessage: "Mark this pull request ready for review before merging",
                  })
              }
            if (t?.canMerge === !1 && t.mergeBlockReasons?.length)
              return (function (e, t, r = !1) {
                let n = r && !t.some((e) => "conflict" === e.code) ? [{ code: "conflict" }, ...t] : t,
                  a = []
                for (let r of ["checks_failed", "checks_pending"]) {
                  let n = t.filter((e) => e.code === r)
                  if (0 === n.length) continue
                  let s = n.every((e) => null != e.count) ? n.reduce((e, t) => e + (t.count ?? 0), 0) : 0
                  a.push(e.formatMessage(_[r], { count: s }))
                }
                for (let { code: t, subject: r, count: s } of n) {
                  if ("checks_failed" === t || "checks_pending" === t) continue
                  let n = C.get(t)
                  if (n) {
                    a.push(e.formatMessage(n, { count: s ?? 0 }))
                    continue
                  }
                  let i = t.replaceAll("_", " "),
                    o = r && !/^checks?\//.test(r) ? r : null
                  o && null != s && s > 1
                    ? a.push(
                        e.formatMessage(
                          {
                            id: "codeReview.mergeReason.unknownSubjectAndCount",
                            defaultMessage: "{reason} ({subject}) ({count, number} requirements)",
                          },
                          { reason: i, subject: o, count: s },
                        ),
                      )
                    : o
                      ? a.push(
                          e.formatMessage(
                            { id: "codeReview.mergeReason.subject", defaultMessage: "{reason} ({subject})" },
                            { reason: i, subject: o },
                          ),
                        )
                      : null != s && s > 1
                        ? a.push(
                            e.formatMessage(
                              {
                                id: "codeReview.mergeReason.count",
                                defaultMessage: "{reason} ({count, number} requirements)",
                              },
                              { reason: i, count: s },
                            ),
                          )
                        : a.push(i)
                }
                return e.formatList([...new Set(a)], { type: "conjunction" })
              })(n, t.mergeBlockReasons, "conflicts" === t.mergeBlocker)
            if (t?.mergeBlocker === "conflicts")
              return n.formatMessage({
                id: "pullRequestDetail.actions.merge.disabled.conflicts",
                defaultMessage: "Resolve merge conflicts before merging",
              })
            if (t?.mergeBlocker === "unknown")
              return n.formatMessage({
                id: "codeReview.merge.checkingEligibility",
                defaultMessage: "Still checking whether this can be merged",
              })
            if ("gitlab" === a && t?.ciStatus === "failing")
              return n.formatMessage({
                id: "pullRequestDetail.actions.merge.disabled.failingChecks",
                defaultMessage: "Fix failing checks before merging",
              })
            if ("gitlab" === a && t?.ciStatus === "pending")
              return n.formatMessage({
                id: "pullRequestDetail.actions.merge.disabled.pendingChecks",
                defaultMessage: "Wait for checks to finish before merging",
              })
            if (t?.canMerge) return null
            switch (a) {
              case "gitlab":
                return n.formatMessage({
                  id: "codeReview.gitlab.mergeBlocked",
                  defaultMessage: "This merge request can\u2019t be merged yet",
                })
              case "github":
                return n.formatMessage({
                  id: "pullRequestDetail.actions.merge.disabled.blocked",
                  defaultMessage: "This pull request can\u2019t be merged yet",
                })
            }
          })(J, en, ea, ee, (0, l.u)(K))),
          (G[99] = K),
          (G[100] = en),
          (G[101] = J),
          (G[102] = ee),
          (G[103] = ea),
          (G[104] = L))
        : (L = G[104])
      let eO = "gitlab" === J.provider
      return (
        G[105] !== eS ? (($ = () => eS("open")), (G[105] = eS), (G[106] = $)) : ($ = G[106]),
        G[107] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (e) => {
              ;(eg(e), em(!1))
            }),
            (G[107] = Q))
          : (Q = G[107]),
        G[108] !== J.headRevision
          ? ((O = (e) => {
              ;(e && (ev(null), ec(J.headRevision)), el(e))
            }),
            (G[108] = J.headRevision),
            (G[109] = O))
          : (O = G[109]),
        G[110] !== eM ||
        G[111] !== eq ||
        G[112] !== J.isDraft ||
        G[113] !== ef ||
        G[114] !== ea ||
        G[115] !== Z ||
        G[116] !== ew ||
        G[117] !== ex ||
        G[118] !== ei.isPending ||
        G[119] !== eo ||
        G[120] !== eP ||
        G[121] !== eE ||
        G[122] !== eB ||
        G[123] !== eT ||
        G[124] !== eF ||
        G[125] !== eN ||
        G[126] !== eQ ||
        G[127] !== L ||
        G[128] !== eO ||
        G[129] !== $ ||
        G[130] !== O ||
        G[131] !== eD ||
        G[132] !== es.isPending
          ? ((H = (0, n.jsx)(U, {
              menu: Z,
              primary: eE,
              allowedMergeMethods: eB,
              autoMergeDisabled: eM,
              autoMergeEnabled: eq,
              error: ef,
              isAutoMergeDisabling: eT,
              isAutoMergeEnabling: eF,
              isAutoMergePending: eU,
              isDraft: eL,
              isMarkReadyPending: eN,
              isMergePending: e$,
              isPending: ea,
              isCheckingMergeability: eQ,
              mergeDisabled: ew,
              mergeDisabledMessage: L,
              mergeMethod: ex,
              mergeOpen: eo,
              isGitLab: eO,
              onAutoMergeChange: eD,
              onMarkReady: $,
              onMerge: eP,
              onMergeMethodChange: Q,
              onMergeOpenChange: O,
            })),
            (G[110] = eM),
            (G[111] = eq),
            (G[112] = J.isDraft),
            (G[113] = ef),
            (G[114] = ea),
            (G[115] = Z),
            (G[116] = ew),
            (G[117] = ex),
            (G[118] = ei.isPending),
            (G[119] = eo),
            (G[120] = eP),
            (G[121] = eE),
            (G[122] = eB),
            (G[123] = eT),
            (G[124] = eF),
            (G[125] = eN),
            (G[126] = eQ),
            (G[127] = L),
            (G[128] = eO),
            (G[129] = $),
            (G[130] = O),
            (G[131] = eD),
            (G[132] = es.isPending),
            (G[133] = H))
          : (H = G[133]),
        H
      )
    }
  },
  wKuj(e, t, r) {
    r.d(t, { i: () => m })
    var n = r("alUj"),
      a = r("niyd"),
      s = r("EEiE"),
      i = r("izeb"),
      o = r("on57"),
      l = r("ygO2"),
      u = r("HOLv"),
      c = r("bVeK"),
      d = r("RNul"),
      g = r("c1xW"),
      p = "Badge-A9Kb9J"
    function m(e) {
      let t,
        r,
        m,
        h,
        f,
        v,
        w,
        b,
        y,
        R,
        q,
        M = (0, a.c)(31)
      M[0] !== e
        ? (({ disabled: r, interactive: f, isInMergeQueue: m, loading: v, status: h, ...t } = e),
          (M[0] = e),
          (M[1] = t),
          (M[2] = r),
          (M[3] = m),
          (M[4] = h),
          (M[5] = f),
          (M[6] = v))
        : ((t = M[1]), (r = M[2]), (m = M[3]), (h = M[4]), (f = M[5]), (v = M[6]))
      let k = void 0 !== f && f,
        x = void 0 !== v && v,
        A = "open" === h && m ? "queued" : h
      if (
        (M[7] === Symbol.for("react.memo_cache_sentinel") ? ((w = (0, n.jsx)(c.QC9, {})), (M[7] = w)) : (w = M[7]),
        M[8] !== A || M[9] !== k || M[10] !== x)
      ) {
        let e, t, r, a, l, p
        ;(M[13] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, n.jsx)(c.ono, {})), (M[13] = e)) : (e = M[13]),
          M[14] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(u.I, { "aria-hidden": !1, asset: i.Q })), (M[14] = t))
            : (t = M[14]),
          M[15] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, n.jsx)(c.SGL, {})), (M[15] = r)) : (r = M[15]),
          M[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, n.jsx)(u.I, { asset: s.Y })), (M[16] = a))
            : (a = M[16]))
        let { tone: m, icon: h } = {
          queued: { tone: "text-yellow", icon: w },
          open: { tone: "text-green", icon: e },
          draft: { tone: "text-secondary", icon: t },
          merged: { tone: "text-purple", icon: r },
          closed: { tone: "text-red", icon: a },
        }[A]
        ;(M[17] !== A
          ? ((l = (0, n.jsx)("span", { children: (0, n.jsx)(g.X, { status: A }) })), (M[17] = A), (M[18] = l))
          : (l = M[18]),
          M[19] !== k || M[20] !== x
            ? ((p = k
                ? (0, n.jsx)("span", {
                    "aria-hidden": !0,
                    className: "flex size-3 shrink-0 self-center",
                    children: x ? (0, n.jsx)(d.y, { as: "span", className: "icon-xxs" }) : (0, n.jsx)(c.Awc, {}),
                  })
                : null),
              (M[19] = k),
              (M[20] = x),
              (M[21] = p))
            : (p = M[21]),
          (b = (0, n.jsxs)("span", {
            className: "inline-flex items-baseline gap-1",
            children: [(0, n.jsx)("span", { className: "flex self-center", children: h }), l, p],
          })),
          (y = (0, o.A)("inline-flex", m)),
          (M[8] = A),
          (M[9] = k),
          (M[10] = x),
          (M[11] = b),
          (M[12] = y))
      } else ((b = M[11]), (y = M[12]))
      return (
        M[22] !== t || M[23] !== b || M[24] !== r || M[25] !== k || M[26] !== x
          ? ((R = k
              ? (0, n.jsx)(l.$, {
                  ...t,
                  className: (0, o.A)(p, t.className),
                  "aria-busy": x || void 0,
                  color: "tinted",
                  disabled: r || x,
                  radius: "full",
                  size: "cardAction",
                  children: b,
                })
              : (0, n.jsx)("span", {
                  className: (0, o.A)(
                    p,
                    "inline-flex items-center rounded-full border border-transparent bg-current/10 text-sm leading-5 font-medium whitespace-nowrap",
                  ),
                  children: b,
                })),
            (M[22] = t),
            (M[23] = b),
            (M[24] = r),
            (M[25] = k),
            (M[26] = x),
            (M[27] = R))
          : (R = M[27]),
        M[28] !== y || M[29] !== R
          ? ((q = (0, n.jsx)("span", { className: y, children: R })), (M[28] = y), (M[29] = R), (M[30] = q))
          : (q = M[30]),
        q
      )
    }
  },
  IbBW(e, t, r) {
    var n = r("nwY3")
    r.d(
      t,
      {},
      {
        z: async function (e, t, r, a) {
          let s = await n.$z[t](e, r, a)
          if ("error" in s) throw Error(s.error)
        },
      },
    )
  },
  A3uD(e, t, r) {
    r.d(t, { v: () => s, d: () => i })
    var n = r("kK7d"),
      a = r("rvFo")
    function s(e, t, r) {
      return {
        queryKey: ["gitlab-reviewer-candidates", t],
        enabled: t.query.length > 0,
        queryFn: async ({ signal: e }) => {
          let a = await (async function ({ account: e, pullRequest: t, query: r }) {
            switch (e.provider) {
              case "github-cli":
              case "github-connector":
                throw Error(`searchPullRequestReviewerCandidates is not implemented for ${e.provider}`)
              case "gitlab-connector":
                return n.CodexRequest.safePost("/wham/gitlab/operations/search-reviewer-candidates", {
                  requestBody: { account: e, pullRequest: t, query: r },
                  retry: !1,
                })
            }
          })({ ...t, source: r })
          return (e.throwIfAborted(), a)
        },
        staleTime: a.D.ONE_MINUTE,
        retry: !1,
      }
    }
    async function i(e, t, r, a) {
      if (null != r.reviewerSelector) throw Error("This provider does not support native reviewer identities")
      if ("remove-reviewers" === r.action && r.teamReviewers.length > 0)
        throw Error("GitLab team reviewer assignment is not supported")
      return (async function (e) {
        let { account: t } = e
        switch (t.provider) {
          case "github-cli":
          case "github-connector":
            throw Error(`updatePullRequestReviewerAssignment is not implemented for ${t.provider}`)
          case "gitlab-connector":
            if (e.reviewers.some((e) => "team" === e.kind))
              return { status: "error", error: "GitLab team reviewer assignment is not supported" }
            return n.CodexRequest.safePost("/wham/gitlab/operations/update-reviewer-assignment", {
              requestBody: {
                account: t,
                pullRequest: e.pullRequest,
                action: e.action,
                reviewers: e.reviewers.map((e) => e.id),
              },
              retry: !1,
            })
        }
      })({
        ...t,
        action: "request-reviewers" === r.action ? "add" : "remove",
        reviewers: r.reviewers.map((e) => ({ id: e, kind: "user" })),
        source: a,
      })
    }
  },
  eZAr(e, t, r) {
    var n = r("PP5b"),
      a = r("SEJy")
    r.d(
      t,
      {},
      {
        w: async function (e, t, r, s, { deferRefreshWhilePending: i = !1 } = {}) {
          let o = e.queryClient,
            l = ["gitlab-pull-request-write", t]
          try {
            ;(await o
              .getMutationCache()
              .build(o, {
                mutationFn: async () => {
                  let a = await (0, n.t)(e, t, r)
                  if ("error" === a.status) throw Error(a.error)
                },
                mutationKey: l,
                retry: !1,
                networkMode: "always",
                scope: { id: JSON.stringify([(0, a.rE)(t.account), t.pullRequest]) },
              })
              .execute(void 0),
              s?.())
          } finally {
            ;(i && 0 !== o.isMutating({ mutationKey: l })) ||
              (await Promise.allSettled([
                o.invalidateQueries({ queryKey: ["gitlab-pull-request-mergeability", t] }),
                o.invalidateQueries({ queryKey: ["gitlab-pull-request-stack", t], exact: !0 }),
                o.invalidateQueries({ queryKey: ["gitlab-pull-request-discussion", t], exact: !0 }),
                o.invalidateQueries({ queryKey: ["pull-request-search", t.account] }),
              ]))
          }
        },
      },
    )
  },
  B72h(e, t, r) {
    r.d(t, { o: () => c })
    var n = r("fo2r"),
      a = r("nwY3"),
      s = r("GsLq"),
      i = r("OWtl"),
      o = r("kK7d")
    let l = (0, n.vU)(i.u, ({ headRevision: e, ...t }, { scope: r }) => ({
      queryKey: ["gitlab-pull-request-mergeability", t, e],
      queryFn: async ({ signal: r }) => {
        let n = await (function (e) {
          switch (e.account.provider) {
            case "github-cli":
            case "github-connector":
              throw Error(`readPullRequestMergeability is not implemented for ${e.account.provider}`)
            case "gitlab-connector":
              return o.CodexRequest.safePost("/wham/gitlab/operations/read-mergeability", {
                requestBody: { account: e.account, pullRequest: e.pullRequest },
                retry: !1,
              })
          }
        })({ ...t, source: "pull_requests_page" })
        if ((r.throwIfAborted(), null != e && n.headRevision !== e))
          throw Error("The merge request changed. Refresh to read its merge status.")
        return n
      },
      staleTime: 0,
      retry: !1,
    }))
    var u = r("SEJy")
    let c = (0, n.i1)(i.u, ({ request: e, detail: t }, { get: r }) => {
      if ("gitlab" !== t.provider) {
        if ((0, u.dA)(e.account)) return { data: null, error: null, refetch: null, isFetching: !1 }
        let n = r(a.pj["gh-pr-summary"], { account: e.account, pullRequest: e.pullRequest }),
          s = t.hasWritePermission ?? !0 === t.isAuthor
        return {
          isFetching: n.isFetching,
          error: n.error,
          refetch: n.refetch,
          data: {
            canMerge: null == n.error && s && t.canMerge,
            canScheduleAutoMerge: t.canManageAutoMerge ?? (!0 === t.isAuthor && s),
            canCancelAutoMerge: t.canManageAutoMerge ?? !0 === t.isAuthor,
            canApprove: !0,
            canComment: !0,
            headRevision: t.headRevision,
            isAutoMergeEnabled: t.isAutoMergeEnabled,
            allowedMergeMethods: t.allowedMergeMethods,
            mergeBlocker: t.mergeBlocker,
            mergeBlockReasons: s
              ? t.mergeBlockReasons
              : [...(t.mergeBlockReasons ?? []), { code: "permission_denied" }],
            ciStatus: t.ciStatus,
          },
        }
      }
      if (!(0, u.dA)(e.account)) return { data: null, error: null, refetch: null, isFetching: !1 }
      let n = r(l, { ...e, account: e.account, headRevision: t.headRevision }),
        i = r(s.Hh, { ...e, account: e.account })
      return {
        isFetching: n.isFetching,
        data: null == n.error ? (n.data ?? null) : null,
        error: n.error,
        refetch: async () => {
          let e = await i.refetch()
          ;(null == e.data || e.data.headRevision === t.headRevision) && (await n.refetch())
        },
      }
    })
  },
  HNgP(e, t, r) {
    r.d(t, {
      DJ: () => I,
      nF: () => C,
      wW: () => j,
      Kc: () => F,
      QP: () => U,
      Cn: () => B,
      Su: () => S,
      ni: () => L,
      yM: () => T,
      Xm: () => P,
      RR: () => E,
      FK: () => D,
    })
    var n = r("fo2r"),
      a = r("OWtl"),
      s = r("tSEg"),
      i = r("IbBW"),
      o = r("EWTL"),
      l = r("kK7d")
    async function u(e, t) {
      switch (t.account.provider) {
        case "github-cli":
        case "github-connector":
          throw Error(`postPullRequestComment is not implemented for ${t.account.provider}`)
        case "gitlab-connector":
          return l.CodexRequest.safePost("/wham/gitlab/operations/post-comment", {
            requestBody: {
              account: t.account,
              pullRequest: t.pullRequest,
              body: t.body,
              inlineComment: t.inlineComment,
            },
            retry: !1,
          })
      }
    }
    async function c(e, t) {
      switch (t.account.provider) {
        case "github-cli":
        case "github-connector":
          throw Error(`replyToPullRequestComment is not implemented for ${t.account.provider}`)
        case "gitlab-connector":
          return l.CodexRequest.safePost("/wham/gitlab/operations/reply-comment", {
            requestBody: { account: t.account, pullRequest: t.pullRequest, body: t.body, discussionId: t.discussionId },
            retry: !1,
          })
      }
    }
    var d = r("eZAr"),
      g = r("nwY3"),
      p = r("aR1m"),
      m = r("SGsN"),
      h = r("svjy"),
      f = r("UFYL"),
      v = r("kVSf"),
      w = r("eddR"),
      b = r("Z1fA"),
      y = r("g3QY")
    function R(e, t, r, n) {
      if (e?.status !== "success" || null == r) return 0
      let a =
          null == n || e.activityItems.some((e) => "review_comment" === e.type && e.reviewThreadId === n)
            ? void 0
            : e.commentAttachments.find((e) => e.reviewThreadId === n),
        s =
          a?.replies ??
          e.activityItems.flatMap((e) =>
            null == n
              ? "comment" === e.type
                ? [e]
                : []
              : "review_comment" === e.type && e.reviewThreadId === n
                ? (e.replies ?? [])
                : [],
          )
      return (
        null != a && null == a.replies
          ? (0, y.Rx)(a).slice(1)
          : s.map((e) => ({ authorLogin: e.authorLogin, text: e.rawBody ?? e.body }))
      ).filter((e) => e.authorLogin?.toLowerCase() === r.toLowerCase() && e.text.trim() === t.trim()).length
    }
    var q = r("xxyD"),
      M = r("lI5L")
    async function k(e, t) {
      switch (t.account.provider) {
        case "github-cli":
        case "github-connector":
          throw Error(`updatePullRequestTitle is not implemented for ${t.account.provider}`)
        case "gitlab-connector":
          return l.CodexRequest.safePost("/wham/gitlab/operations/update-title", {
            requestBody: { account: t.account, pullRequest: t.pullRequest, title: t.title },
            retry: !1,
          })
      }
    }
    async function x(e, t) {
      switch (t.account.provider) {
        case "github-cli":
        case "github-connector":
          throw Error(`updatePullRequestBody is not implemented for ${t.account.provider}`)
        case "gitlab-connector":
          return l.CodexRequest.safePost("/wham/gitlab/operations/update-body", {
            requestBody: { account: t.account, pullRequest: t.pullRequest, body: t.body },
            retry: !1,
          })
      }
    }
    var A = r("A3uD"),
      _ = r("SEJy")
    let C = (0, n.c4)(a.u, (e, { scope: t }) => {
        var r, n
        return (0, _.dA)(e.account)
          ? ((r = { ...e, account: e.account }),
            {
              retry: !1,
              mutationFn: ({ body: e, onSuccess: n, replyToReviewThreadId: a }, { client: s }) => {
                var i
                return (
                  (i = async () => {
                    let i = ["gitlab-pull-request-discussion", r],
                      o = s.getQueryData(i),
                      l = o?.currentUser?.login ?? null,
                      g = R(o, e, l, a)
                    try {
                      await (0, d.w)(t, r, () =>
                        null == a
                          ? u(t, { ...r, body: e, source: "pull_requests_page" })
                          : c(t, { ...r, body: e, discussionId: a, source: "pull_requests_page" }),
                      )
                    } catch (t) {
                      if (o?.status !== "success" || R(s.getQueryData(i), e, l, a) <= g) throw t
                    }
                    n?.()
                  }),
                  s
                    .getMutationCache()
                    .build(s, {
                      mutationFn: i,
                      networkMode: "always",
                      retry: !1,
                      scope: { id: JSON.stringify(["pull-request-comment-submission", r]) },
                    })
                    .execute(void 0)
                )
              },
            })
          : ((n = { ...e, account: e.account }),
            {
              retry: !1,
              mutationFn: async ({ body: e, onSuccess: r, replyToReviewThreadId: a, pendingReview: s }) => {
                if (null != s && (null == a || null == s.headRevision))
                  throw Error("Pending review revision is unavailable; finish or discard it on GitHub")
                let o =
                  null != s && null != a && null != s.headRevision
                    ? {
                        ...n,
                        body: e,
                        replyToReviewThreadId: a,
                        review: "pending",
                        pendingReviewId: s.id,
                        expectedHeadRevision: s.headRevision,
                      }
                    : { ...n, body: e, replyToReviewThreadId: a }
                ;(await (0, i.z)(t, "gh-pr-comment", o), r?.())
              },
            })
      }),
      j = (0, n.c4)(a.u, (e, { scope: t }) =>
        (0, _.dA)(e.request.account)
          ? (function (e, { request: t }) {
              return {
                retry: !1,
                mutationFn: (r) =>
                  (0, d.w)(e, t, () =>
                    "delete" === r.action
                      ? (async function (e) {
                          switch (e.account.provider) {
                            case "github-cli":
                            case "github-connector":
                              throw Error(`deletePullRequestComment is not implemented for ${e.account.provider}`)
                            case "gitlab-connector":
                              return l.CodexRequest.safePost("/wham/gitlab/operations/delete-comment", {
                                requestBody: { account: e.account, pullRequest: e.pullRequest, commentId: e.commentId },
                                retry: !1,
                              })
                          }
                        })({ ...t, commentId: r.nodeId, commentType: r.commentType, source: "pull_requests_page" })
                      : (async function (e) {
                          switch (e.account.provider) {
                            case "github-cli":
                            case "github-connector":
                              throw Error(`updatePullRequestComment is not implemented for ${e.account.provider}`)
                            case "gitlab-connector":
                              if ("review" === e.commentType)
                                throw Error("GitLab does not support editing review bodies")
                              return l.CodexRequest.safePost("/wham/gitlab/operations/update-comment", {
                                requestBody: {
                                  account: e.account,
                                  pullRequest: e.pullRequest,
                                  body: e.body,
                                  commentId: e.commentId,
                                },
                                retry: !1,
                              })
                          }
                        })({
                          ...t,
                          commentId: r.nodeId,
                          commentType: r.commentType,
                          body: r.body,
                          source: "pull_requests_page",
                        }),
                  ),
              }
            })(t, { ...e, request: { ...e.request, account: e.request.account } })
          : (function (e, { request: t }) {
              return {
                mutationFn: (r) => {
                  let n =
                    "delete" === r.action || null == r.pendingReviewId
                      ? () => {
                          e.query.setData(g.pj["gh-pr-discussion"], t, (e) =>
                            e?.status === "success" ? (0, f.l)(e, r) : e,
                          )
                        }
                      : void 0
                  return (0, i.z)(e, "gh-pr-comment-update", { ...r, ...t }, n)
                },
              }
            })(t, { ...e, request: { ...e.request, account: e.request.account } }),
      ),
      S = (0, n.c4)(a.u, ({ request: e }, { scope: t }) => {
        var r, n
        return (0, _.dA)(e.account)
          ? ((r = { ...e, account: e.account }),
            {
              retry: !1,
              mutationFn: ({ action: e, reviewThreadId: n }) =>
                (0, d.w)(
                  t,
                  r,
                  () =>
                    (async function (e) {
                      switch (e.account.provider) {
                        case "github-cli":
                        case "github-connector":
                          throw Error(
                            `updatePullRequestDiscussionResolution is not implemented for ${e.account.provider}`,
                          )
                        case "gitlab-connector":
                          return l.CodexRequest.safePost("/wham/gitlab/operations/update-resolution", {
                            requestBody: {
                              account: e.account,
                              pullRequest: e.pullRequest,
                              discussionId: e.discussionId,
                              resolved: e.resolved,
                            },
                            retry: !1,
                          })
                      }
                    })({ ...r, discussionId: n, resolved: "resolve" === e, source: "pull_requests_page" }),
                  void 0,
                  { deferRefreshWhilePending: !0 },
                ),
              onMutate: async ({ action: e, reviewThreadId: t }, { client: n }) => {
                let a = ["gitlab-pull-request-discussion", r]
                return (await n.cancelQueries({ exact: !0, queryKey: a }), (0, b.E)(n, a, t, "resolve" === e))
              },
              onError: (e, t, r) => r?.(),
            })
          : ((n = { ...e, account: e.account }),
            {
              mutationFn: async ({ action: e, reviewThreadId: r }) => {
                if (
                  (await (0, i.z)(t, "gh-pr-review-thread-update", { ...n, action: e, reviewThreadId: r }),
                  "resolve" === e)
                )
                  try {
                    ;(0, p.Z)(t, n, r)
                  } catch {
                    t.get(m.Id).danger(
                      t
                        .get(h.g)
                        .formatMessage({
                          id: "pullRequestDetail.comment.attachmentCleanupFailed",
                          defaultMessage: "Thread resolved, but its attachment could not be removed from the draft",
                          description: "The review thread was resolved, but removing its composer attachment failed",
                        }),
                      { errorAnalytics: { toastId: "pullRequestDetail.comment.attachmentCleanupFailed" } },
                    )
                  }
              },
            })
      }),
      I = (0, n.c4)(s.GD, (e, { scope: t }) =>
        (0, _.dA)(e.request.account)
          ? (function (e, { request: t, submissionKey: r }) {
              return {
                retry: !1,
                mutationFn: ({ comment: n }) =>
                  (0, d.w)(e, t, () => {
                    let a = (0, o.GM)(n)
                    if (null != n.replyToReviewThreadId)
                      return c(e, {
                        ...t,
                        body: a,
                        discussionId: n.replyToReviewThreadId,
                        source: "pull_requests_page",
                      })
                    if (null == r.diffSnapshot) throw Error("Refresh the reviewed diff before commenting")
                    return u(e, {
                      ...t,
                      body: a,
                      source: "pull_requests_page",
                      inlineComment: { ...(0, o.BI)(n), ...r.diffSnapshot, headRevision: r.revision },
                    })
                  }),
              }
            })(t, { ...e, request: { ...e.request, account: e.request.account } })
          : (function (e, { request: t, submissionKey: r }) {
              return {
                retry: !1,
                mutationFn: async ({ comment: n, onSuccess: a, review: s, pendingReviewId: l }) => {
                  let u,
                    c = (0, o.GM)(n)
                  if ("pending" === s && null != n.replyToReviewThreadId && null == l)
                    throw Error("Pending review changed or was submitted; refresh before continuing")
                  let { replyToReviewThreadId: d } = n
                  ;((u =
                    null == d
                      ? {
                          ...t,
                          body: c,
                          expectedHeadRevision: r.revision,
                          inlineComment: (0, o.BI)(n),
                          review: s,
                          pendingReviewId: l,
                        }
                      : "pending" === s && null != l
                        ? {
                            ...t,
                            body: c,
                            replyToReviewThreadId: d,
                            review: s,
                            pendingReviewId: l,
                            expectedHeadRevision: r.revision,
                          }
                        : { ...t, body: c, replyToReviewThreadId: d }),
                    await (0, i.z)(e, "gh-pr-comment", u),
                    a?.())
                },
              }
            })(t, { ...e, request: { ...e.request, account: e.request.account } }),
      ),
      D = (0, n.c4)(a.u, (e, { scope: t }) => {
        var r, n
        return (0, _.dA)(e.account)
          ? ((r = { ...e, account: e.account }),
            {
              retry: !1,
              mutationFn: ({ title: e }) =>
                (0, d.w)(t, r, () => k(t, { ...r, title: e, source: "pull_requests_page" })),
            })
          : ((n = { ...e, account: e.account }),
            {
              networkMode: "always",
              mutationFn: ({ title: e }) => (0, i.z)(t, "gh-pr-update", { action: "update-title", title: e, ...n }),
            })
      }),
      P = (0, n.c4)(a.u, (e, { scope: t }) => {
        var r, n
        return (0, _.dA)(e.account)
          ? ((r = { ...e, account: e.account }),
            {
              retry: !1,
              mutationFn: ({ body: e }) => (0, d.w)(t, r, () => x(t, { ...r, body: e, source: "pull_requests_page" })),
            })
          : ((n = { ...e, account: e.account }),
            {
              networkMode: "always",
              mutationFn: ({ body: e }) => (0, i.z)(t, "gh-pr-update", { action: "update-body", body: e, ...n }),
            })
      }),
      E = (0, n.c4)(a.u, (e, { scope: t }) => {
        var r, n
        return {
          ...((0, _.dA)(e.account)
            ? ((r = { ...e, account: e.account }),
              {
                networkMode: "always",
                retry: !1,
                mutationFn: (e, { client: n }) => {
                  let a = "pull_requests_page",
                    s = [...(0, M.Y)(t.get, "reviewers"), r]
                  return (0, d.w)(
                    t,
                    r,
                    () => {
                      switch (e.action) {
                        case "update-title":
                          return k(t, { ...r, title: e.title, source: a })
                        case "update-body":
                          return x(t, { ...r, body: e.body, source: a })
                        case "close":
                        case "reopen":
                        case "reopen-ready":
                        case "mark-draft":
                        case "mark-ready":
                          return (async function (e) {
                            switch (e.account.provider) {
                              case "github-cli":
                              case "github-connector":
                                throw Error(`updatePullRequestStatus is not implemented for ${e.account.provider}`)
                              case "gitlab-connector":
                                return l.CodexRequest.safePost("/wham/gitlab/operations/update-status", {
                                  requestBody: { account: e.account, pullRequest: e.pullRequest, action: e.action },
                                  retry: !1,
                                })
                            }
                          })({ ...r, action: e.action, source: a })
                        case "toggle-auto-merge":
                          return (async function (e) {
                            switch (e.account.provider) {
                              case "github-cli":
                              case "github-connector":
                                throw Error(
                                  `configurePullRequestAutoMerge is not implemented for ${e.account.provider}`,
                                )
                              case "gitlab-connector":
                                if (null == e.expectedHeadRevision)
                                  return {
                                    status: "error",
                                    error: "GitLab requires a reviewed head before changing auto-merge",
                                  }
                                return l.CodexRequest.safePost("/wham/gitlab/operations/configure-auto-merge", {
                                  requestBody: {
                                    account: e.account,
                                    pullRequest: e.pullRequest,
                                    expectedHeadRevision: e.expectedHeadRevision,
                                    mergeMethod: e.mergeMethod ?? "merge",
                                    enabled: e.enabled,
                                  },
                                  retry: !1,
                                })
                            }
                          })({
                            ...r,
                            enabled: e.enabled,
                            mergeMethod: e.mergeMethod,
                            expectedHeadRevision: e.expectedHeadRevision ?? null,
                            source: a,
                          })
                        case "request-reviewers":
                        case "remove-reviewers":
                          return (0, A.d)(t, r, e, a)
                      }
                    },
                    () => {
                      ;("request-reviewers" !== e.action && "remove-reviewers" !== e.action) ||
                        (n.getQueryState(s)?.error == null &&
                          n.setQueryData(s, (t) => (t?.status === "success" ? (0, w.Z)(t, e) : t)))
                    },
                    { deferRefreshWhilePending: "request-reviewers" === e.action || "remove-reviewers" === e.action },
                  )
                },
              })
            : ((n = { ...e, account: e.account }),
              {
                networkMode: "always",
                mutationFn: (e, { client: r }) => {
                  if ("request-reviewers" === e.action || "remove-reviewers" === e.action) {
                    let { reviewerEntries: a, ...s } = e,
                      o = () => {
                        t.query.setData(g.pj["gh-pr-reviews"], n, (t) => (t?.status === "success" ? (0, w.Z)(t, e) : t))
                      }
                    return r
                      .getMutationCache()
                      .build(r, {
                        mutationFn: () => (0, i.z)(t, "gh-pr-update", { ...s, ...n }, o),
                        networkMode: "always",
                        retry: !1,
                        scope: {
                          id: JSON.stringify(["github-reviewer-assignment", (0, v.getPullRequestQueryIdentity)(n)]),
                        },
                      })
                      .execute(void 0)
                  }
                  return (0, i.z)(t, "gh-pr-update", { ...e, ...n })
                },
              })),
          onMutate: (r) => {
            if ("request-reviewers" !== r.action && "remove-reviewers" !== r.action) return
            let n = { update: r, settled: !1 }
            return (t.set(w.Q, e, (e) => [...e, n]), n)
          },
          onSettled: (r, n, a, s) => {
            null != s &&
              t.set(w.Q, e, (e) => {
                let t = e.flatMap((e) => (e !== s ? [e] : null != n ? [] : [{ ...e, settled: !0 }]))
                return t.some((e) => !e.settled) ? t : []
              })
          },
        }
      }),
      B = (0, n.c4)(a.u, (e, { scope: t }) => {
        var r, n
        return (0, _.dA)(e.account)
          ? ((r = { ...e, account: e.account }),
            {
              networkMode: "always",
              retry: !1,
              mutationFn: ({ expectedHeadRevision: e, mergeMethod: n, onAccepted: a }) =>
                (0, d.w)(t, r, async () => {
                  let t = await (async function (e) {
                    switch (e.account.provider) {
                      case "github-cli":
                      case "github-connector":
                        throw Error(`mergePullRequest is not implemented for ${e.account.provider}`)
                      case "gitlab-connector":
                        if (null == e.expectedHeadRevision)
                          return { status: "error", error: "GitLab requires a reviewed head before merging" }
                        return l.CodexRequest.safePost("/wham/gitlab/operations/merge", {
                          requestBody: {
                            account: e.account,
                            pullRequest: e.pullRequest,
                            expectedHeadRevision: e.expectedHeadRevision,
                            mergeMethod: e.mergeMethod ?? "merge",
                          },
                          retry: !1,
                        })
                    }
                  })({ ...r, expectedHeadRevision: e, mergeMethod: n, source: "pull_requests_page" })
                  return ("success" === t.status && t.merged && a(), t)
                }),
            })
          : ((n = { ...e, account: e.account }),
            {
              networkMode: "always",
              mutationFn: async ({ expectedHeadRevision: e, mergeMethod: r, onAccepted: a }) => {
                ;(await (0, i.z)(t, "gh-pr-merge", { ...n, expectedHeadRevision: e, mergeMethod: r }), a())
              },
            })
      }),
      T = (0, n.c4)(a.u, (e, { scope: t }) => {
        var r, n
        return (0, _.dA)(e.account)
          ? ((r = { ...e, account: e.account }),
            {
              retry: !1,
              mutationFn: ({ body: e, event: n, expectedHeadRevision: a, commentAlreadyPosted: s = !1 }) =>
                (0, d.w)(t, r, async () => {
                  let t = await (function (e) {
                    switch (e.account.provider) {
                      case "github-cli":
                      case "github-connector":
                        throw Error(`submitPullRequestReview is not implemented for ${e.account.provider}`)
                      case "gitlab-connector":
                        return l.CodexRequest.safePost("/wham/gitlab/operations/submit-review", {
                          requestBody: { account: e.account, pullRequest: e.pullRequest, review: e.review },
                          retry: !1,
                        })
                    }
                  })({
                    ...r,
                    review: { body: e, event: n, expectedHeadRevision: a, commentAlreadyPosted: s },
                    source: "pull_requests_page",
                  })
                  if ("error" === t.status)
                    throw new q.B(t.error ?? "Unable to submit the review", !0 === t.textAccepted)
                  return t
                }),
            })
          : ((n = { ...e, account: e.account }),
            {
              mutationFn: ({ body: e, event: r, expectedHeadRevision: a, pendingReviewId: s }) =>
                (0, i.z)(t, "gh-pr-submit-review", {
                  ...n,
                  body: e,
                  event: r,
                  expectedHeadRevision: a,
                  pendingReviewId: s,
                }),
            })
      }),
      F = (0, n.i1)(
        a.u,
        (e, { get: t }) => t(D, e).isPending || t(P, e).isPending || t(E, e).isPending || t(B, e).isPending,
      ),
      U = (0, n.c4)(a.u, (e, { scope: t }) => ({
        mutationFn: (r) =>
          (0, i.z)(t, "gh-pr-comment-update", { ...e, action: "delete", commentType: "review", nodeId: r }),
      })),
      L = (0, n.i1)(
        a.u,
        (e, { get: t }) =>
          null != e && (t(T, e).isPending || (!(0, _.dA)(e.account) && t(U, { ...e, account: e.account }).isPending)),
      )
  },
  SEJy(e, t, r) {
    var n = r("meUz"),
      a = r("i8Vs"),
      s = r("fiy3"),
      i = r("xEzD")
    let o = new Set(
        "archived assignee author base checks closed commenter comments created draft head in interactions involves is label language linked merged mentions milestone no org project reactions repo review review-involves review-requested reviewed-by sort state status team team-review-requested type updated user user-review-requested".split(
          " ",
        ),
      ),
      l = new Set(
        "assignee author commenter involves mentions review-involves review-requested reviewed-by team team-review-requested user-review-requested".split(
          " ",
        ),
      )
    function u(e) {
      let t = new Set(),
        r = []
      for (let n of e ?? [])
        for (let e of n.items) {
          let n = e.url.toLowerCase()
          t.has(n) || (t.add(n), r.push(e))
        }
      return r
    }
    function c(e) {
      let { qualifierNames: t } = (0, n.$zY)(e),
        r = t.filter((e) => o.has(e))
      return {
        filters: {
          lifecycle: "all",
          rawQuery: r.length > 0 ? e : void 0,
          relationship: "all",
          repository: null,
          text: e,
        },
        hasExplicitRelationshipQualifier: r.some((e) => l.has(e)),
      }
    }
    r.d(t, {
      Aq: () => a.Aq,
      LR: () => u,
      QC: () => a.QC,
      S9: () => s.S9,
      XT: () => a.XT,
      dA: () => i.d,
      gS: () => a.gS,
      ju: () => c,
      rE: () => i.r,
    })
  },
  xxyD(e, t, r) {
    r.d(
      t,
      {},
      {
        B: class extends Error {
          textAccepted
          constructor(e, t) {
            ;(super(e), (this.textAccepted = t))
          }
        },
      },
    )
  },
  JJ2N(e, t, r) {
    var n = r("tUUe"),
      a = r("SAl8"),
      s = r("feds")
    r.d(
      t,
      {},
      {
        H: function (e, { account: t, action: r, item: i, surface: o }) {
          ;(0, a.X)(e, {
            type: "pull_request_action",
            provider: (0, n.u)(t),
            action: r,
            surface: o,
            state: (function (e) {
              if (!("canonical" in e)) return
              if ("closed" === e.state) return "closed"
              let t = e.isDraft ? "draft" : "open"
              return (0, s.S)({
                canMerge: e.canMerge,
                ciStatus: e.ciStatus,
                hasMergeConflicts: "conflicts" === e.mergeBlocker,
                status: "merged" === e.state ? "merged" : t,
              })
            })(i),
            isAuthor: i.isAuthor ?? void 0,
          })
        },
      },
    )
  },
  eddR(e, t, r) {
    var n = r("fo2r"),
      a = r("meUz"),
      s = r("OWtl")
    let i = (0, n.bD)(s.u, (e) => [])
    function o(e, t) {
      if ("remove-reviewers" === t.action)
        return e.flatMap((e) => {
          let r = e.nativeRemoveTarget
          return null != r && ("user" === r.kind ? t.reviewers : t.teamReviewers).includes(r.id)
            ? e.importedPending || null != e.decision || e.approvedOnPreviousRevision || e.commented
              ? [{ ...e, nativeRemoveTarget: void 0 }]
              : []
            : [e]
        })
      let r = new Map(e.map((e) => [(0, a.jDE)(e.key), e]))
      for (let e of t.reviewers) {
        let n = { kind: "user", id: e },
          s = t.reviewerEntries?.find((e) => e.nativeAddTarget?.kind === n.kind && e.nativeAddTarget.id === n.id),
          i = s?.key ?? { type: "principal", principal: n },
          o = (0, a.jDE)(i),
          l = r.get(o)
        r.set(o, {
          key: i,
          decision: null,
          commented: !1,
          isViewer: !1,
          importedPending: !1,
          ...s,
          ...l,
          nativeAddTarget: n,
          nativeRemoveTarget: n,
        })
      }
      return [...r.values()]
    }
    r.d(
      t,
      {},
      {
        Q: i,
        Z: function (e, t) {
          if ("native_principal" === t.reviewerSelector) {
            let { entries: r, localEntries: n } = e.reviewers
            return {
              ...e,
              reviewers: { ...e.reviewers, ...(null == r ? { localEntries: o(n ?? [], t) } : { entries: o(r, t) }) },
            }
          }
          return {
            ...e,
            reviewers: {
              ...e.reviewers,
              requested:
                "request-reviewers" === t.action
                  ? Array.from(new Set([...e.reviewers.requested, ...t.reviewers]))
                  : e.reviewers.requested.filter((e) => !t.reviewers.includes(e)),
              requestedTeams:
                "remove-reviewers" === t.action
                  ? e.reviewers.requestedTeams.filter(
                      (r) => !t.teamReviewers.includes(e.reviewers.requestedTeamSlugs?.[r] ?? r),
                    )
                  : e.reviewers.requestedTeams,
            },
          }
        },
      },
    )
  },
  dmx7(e, t, r) {
    var n = r("fo2r"),
      a = r("bodQ"),
      s = r("nwY3"),
      i = r("GsLq"),
      o = r("OWtl"),
      l = r("SEJy")
    let u = (0, n.i1)(o.u, (e, { get: t }) => {
      if (null == e) return { canUpdate: !1, canComment: !1, hasWriteService: !1 }
      if (!(0, l.dA)(e.account)) {
        let { data: r, error: n } = t(s.pj["gh-pr-metadata"], { ...e, account: e.account }),
          i = !(0, a.cu)(n) && r?.status === "success"
        return { canUpdate: i && (r.viewerCanUpdate ?? r.isAuthor), canComment: i, hasWriteService: i }
      }
      let { data: r, error: n } = t(i.Hh, { ...e, account: e.account })
      return {
        hasWriteService: !(0, a.cu)(n),
        canUpdate: !(0, a.cu)(n) && r?.viewerCanUpdate === !0,
        canComment: !(0, a.cu)(n) && r?.viewerCanComment === !0,
      }
    })
    r.d(t, {}, { F: u })
  },
  aR1m(e, t, r) {
    var n = r("XXbU"),
      a = r.n(n),
      s = r("yT0O"),
      i = r.n(s),
      o = r("meUz"),
      l = r("pwjC"),
      u = r("MiZI"),
      c = r("I1cu"),
      d = r("jEN2"),
      g = r("g3QY"),
      p = r("yWTM"),
      m = r("svjy"),
      h = r("DEUe"),
      f = r("i8Vs"),
      v = r("ejcW"),
      w = r("V3rO"),
      b = r("KH2l"),
      y = r("gYog"),
      R = r("s357")
    r.d(
      t,
      {},
      {
        Z: function (e, t, r) {
          let n = e.get(v.An, t)
          ;(0, u.M9)(e, r, n)
        },
        a: async function (
          e,
          { surfaceId: t, request: r, fix: n, fixComments: s, fixConflicts: u },
          { expandOnFocus: q = !1, useDedicatedTask: M = !1 } = {},
        ) {
          let k = n?.checks.filter((e) => "failing" === e.status),
            x = null != n || null != s || null != u
          if (k?.length === 0 || s?.comments.length === 0) return !1
          let { pullRequest: A } = r,
            _ = (0, f.gS)(r)
          if ("global" !== t) {
            if (x) {
              let r = (0, o.L$F)(t) ? t : (0, o.JXB)(t)
              ;(P({ type: "task", threadId: r }), (0, d.te)((0, o.L$F)(r) ? r : (0, w.JJ)(e, r)))
            }
            return !0
          }
          if (!(0, y.eu)(e, r)) return !1
          let C = e.get(y.hL, r)
          if (null == C && null != e.get(y.fF)) return !1
          if (null != C && void 0 === C.linkedTask) {
            let { visit: t } = C
            if (
              (await e.when(({ get: e }) => {
                let r = e(y.fF)
                return r?.visit !== t || void 0 !== r.linkedTask
              }),
              (C = e.get(y.hL, r)),
              C?.visit !== t || (x && !e.get(b.I7)) || !(0, y.eu)(e, r))
            )
              return !1
          }
          let j = (0, p.Eu)(e.get(v.An, r)),
            S = M ? null : e.get(y.aY, r),
            I = S ?? e.get(v.x_, r)
          P(null == I ? { type: "draft", draftId: j } : { type: "task", threadId: I.threadId })
          let D = j
          return (
            null != I && (D = (0, o.L$F)(I.threadId) ? I.threadId : (0, w.JJ)(e, I.threadId)),
            e.set(y.fF, {
              draftThreadLocationId: j,
              focusRequest: (C?.focusRequest ?? 0) + 1,
              expandOnFocus: q,
              request: r,
              linkedTask: S,
              visit: C?.visit ?? Symbol(),
            }),
            (0, d.te)(D),
            !0
          )
          function P(t) {
            if (null != u) {
              let n = {
                baseBranch: u.baseBranch,
                headBranch: u.headBranch,
                number: A.number,
                pullRequestAccount: u.useConnectedTools ? r.account : void 0,
                repo: `${A.owner}/${A.repository}`,
                url: _,
              }
              ;(0, c.X1)(e, t, {
                promptIfEmpty: "",
                updateDraft: (t) => {
                  t.pullRequestMergeConflict = { ...n, repairInstructions: (0, R.IK)(e, r, n, u.useConnectedTools) }
                },
              })
            }
            if (null != s) {
              let n = "draft" === t.type ? e.get(w.RH, t.draftId) : t.threadId,
                a = e.get(v.An, r),
                o = s.comments.map((t) => ({
                  ...t,
                  localPullRequestReviewKey: a,
                  localPullRequestUrl: _,
                  localPullRequestRepairInstructions: e
                    .get(m.g)
                    .formatMessage(
                      {
                        id: "codeReview.reviewChat.fixCommentsPrompt",
                        defaultMessage:
                          "Address the attached review comments for {url} ({headBranch} \u2192 {baseBranch}). Verify that the repository and checked-out branch match this pull request before editing. Make the smallest safe changes for actionable feedback, and explain anything that needs clarification or is already addressed.",
                        description:
                          "Instructions attached to selected pull request comments. The URL identifies the pull request and the branches identify its source and target.",
                      },
                      { url: _, headBranch: s.headBranch, baseBranch: s.baseBranch },
                    ),
                }))
              ;(0, l.xu)(e, n, (e) =>
                i()(e, o, (e) => `${e.localPullRequestReviewKey ?? ""}:${e.reviewThreadId ?? (0, g.y6)(e)}`),
              )
            }
            if (null == n || null == k) return
            let o = new Set(k.map((e) => e.link))
            ;(0, c.X1)(e, t, {
              promptIfEmpty: "",
              updateDraft: (e) => {
                e.pullRequestChecks = Object.values(
                  a()(
                    [
                      ...e.pullRequestChecks,
                      ...k.map((e) => ({
                        ...e,
                        pullRequestUrl: _,
                        pullRequestAccount: r.account,
                        pullRequestHeadRevision: n.headRevision ?? void 0,
                      })),
                    ],
                    (e) => {
                      let t = e.pullRequestUrl ?? (null != e.link && o.has(e.link) ? _ : "")
                      return `${t}:${(0, h.Qk)(e)}`
                    },
                  ),
                )
              },
            })
          }
        },
      },
    )
  },
  Mhsw(e, t, r) {
    var n = r("meUz"),
      a = r("rxoR"),
      s = r("koMX"),
      i = r("r8w8"),
      o = r("fiGE"),
      l = r("i8Vs"),
      u = r("nf3G"),
      c = r("RxZZ"),
      d = r("dvDp")
    r.d(
      t,
      {},
      {
        g: function (e, t, r) {
          if ((0, l.nv)(t) || (0, c.CN)(e.get, (0, a.V)().githubConnection)?.hostname === t) return !0
          let o = e.get(u.threadCwd$)
          if (null == o || r !== e.get(u.threadHostId$)) return !1
          let { data: d } = e.get(s.gitOriginsQuery$, {
              params: { dirs: [o], hostId: r },
              source: "pull_requests_page",
            }),
            g = (0, i.LL)(d?.origins, o)?.originUrl
          return null != g && (0, n.tN7)(g)?.host.toLowerCase() === t
        },
        i: function (e, t, r) {
          return "code-review-tab" === (0, d.$)(e) && (0, o.Ki)(t, r)
        },
      },
    )
  },
  Q4pM(e, t, r) {
    var n = r("RqCy"),
      a = r("SZCv"),
      s = r.n(a),
      i = r("Biv6"),
      o = r("ibF3"),
      l = r("pwjC"),
      u = r("I1cu"),
      c = r("jEN2"),
      d = r("g3QY"),
      g = r("QpPI"),
      p = r("Sd8U"),
      m = r("bnxy"),
      h = r("gVjh")
    let f = (0, n.Es)(p.PR, (e) => e.signal$(null, null)),
      v = (0, n.Ee)(p.PR, (e, { get: t }) =>
        e.derived$(null, () => t(u.aN)?.pullRequestRepair?.target ?? null, { equals: s() }),
      )
    function w(e, t, r = e.value.routeConversationId, n) {
      let a = e.get(u.aN)
      null != a && (0, h.z9)(a) && (0, u.O_)(e, "")
      let s = e.get(v),
        i = e.get(u.aN)?.pullRequestRepair?.pullRequestNumber ?? null
      if (null != s && q(s, t) && (null == n || null == i || i === n))
        return (
          null == i &&
            null != n &&
            (0, u.j9)(e, (e) => {
              e.pullRequestRepair = { target: s, pullRequestNumber: n }
            }),
          !1
        )
      if (
        ((0, u.j9)(e, (e) => {
          ;((e.pullRequestRepair = { target: t, pullRequestNumber: n ?? null }), (e.pullRequestChecks = []))
        }),
        null != s)
      ) {
        ;(0, u.Kk)(e, (e) => {
          e.pullRequestMergeConflict = null
        })
        let t = e.resolve(f).get()
        if (null != t && null != r) {
          let n = new Set(t.commentKeys)
          ;(0, l.xu)(e, r, (e) => e.filter((e) => !n.has(b(e))))
        }
        e.resolve(f).set(null)
      }
      return null != s
    }
    function b(e) {
      return e.reviewThreadId ?? (0, d.y6)(e)
    }
    function y(e) {
      return e.filter((e) => "review_comment" === e.type && !0 !== e.isResolved && (0, o.OO)(e))
    }
    function R(e, { comment: t, conversationId: r, target: n, workspaceRoots: a }) {
      let s = (0, g.Sj)({
        cwd: n.root,
        path: t.position.path,
        workspaceRoots: a ?? (null == r ? [] : (e.get(i.m8, r) ?? [])),
      })
      return t.localWorkspaceRoot === s ? t : { ...t, localWorkspaceRoot: s ?? n.root }
    }
    function q(e, t) {
      return e.hostId === t.hostId && (0, m.XH)(e.root) === (0, m.XH)(t.root)
    }
    r.d(
      t,
      {},
      {
        BQ: w,
        GW: q,
        JA: v,
        O6: y,
        sK: function (
          e,
          {
            baseBranch: t,
            comments: r,
            commitAndPush: n = !1,
            conversationId: a,
            focusComposer: s,
            headBranch: i,
            number: u,
            repo: d,
            target: g,
          },
        ) {
          let p = y(r)
          if (null == t || null == a || null == i || null == u || 0 === p.length) return !1
          let m = [
              (0, h.Pe)({ baseBranch: t, headBranch: i, number: u, repo: d, target: g }),
              ...(n ? ["Run relevant verification, then commit and push the fixes."] : []),
            ].join("\n"),
            v = p.map((e) => ({ ...(0, o.vA)(e), localPullRequestRepairInstructions: m }))
          w(e, g, a, u)
          let q = e.resolve(f).get(),
            M = e.get(l.$B, a),
            k = null != q && q.commentKeys.some((e) => M.some((t) => b(t) === e))
          !(function (e, { attached: t, commentAttachments: r, conversationId: n, target: a }) {
            null != n &&
              0 !== r.length &&
              (0, l.xu)(e, n, (s) => {
                let i = r.map((t) => R(e, { comment: t, conversationId: n, target: a }))
                if (t) {
                  var o = s,
                    l = i
                  let e = o.map((e) => {
                      let t = l.find((t) => b(t) === b(e))?.localPullRequestRepairInstructions
                      return null == t ? e : { ...e, localPullRequestRepairInstructions: t }
                    }),
                    t = new Set(o.map(b)),
                    r = e.some((e, t) => e !== o[t])
                  for (let n of l) {
                    let a = b(n)
                    t.has(a) || (t.add(a), e.push(n), (r = !0))
                  }
                  return r ? e : o
                }
                let u = new Set(i.map(b)),
                  c = s.filter((e) => !u.has(b(e)))
                return c.length === s.length ? s : c
              })
          })(e, { attached: !0, commentAttachments: v, conversationId: a, target: g })
          let x = k ? (q?.commentKeys ?? []) : []
          return (
            e
              .resolve(f)
              .set({
                commentKeys: Array.from(
                  new Set([...x, ...v.map((t) => b(R(e, { comment: t, conversationId: a, target: g })))]),
                ),
              }),
            s && (0, c.xJ)(),
            !0
          )
        },
      },
    )
  },
  DEUe(e, t, r) {
    var n = r("I1cu"),
      a = r("jEN2"),
      s = r("Q4pM"),
      i = r("gVjh")
    function o(e) {
      return e.link ?? `${e.workflow ?? ""}:${e.name}`
    }
    function l(e, { baseBranch: t, checks: r, headBranch: u, number: c, repo: d, target: g }) {
      if (null == t || null == u || null == c) return !1
      let p = (0, i.eP)({ baseBranch: t, headBranch: u, number: c, repo: d, target: g })
      return (
        !!(function (e, { attached: t, checks: r, pullRequestNumber: a, target: i }) {
          let l = r.filter((e) => "failing" === e.status)
          if (0 === l.length) return !1
          if (t) (0, s.BQ)(e, i, void 0, a)
          else {
            let t = e.get(s.JA)
            if (null == t || !(0, s.GW)(t, i)) return !1
          }
          return (
            (0, n.j9)(e, (e) => {
              if (!t) {
                let t = new Set(l.map(o))
                e.pullRequestChecks = e.pullRequestChecks.filter((e) => !t.has(o(e)))
                return
              }
              let r = new Set(e.pullRequestChecks.map(o))
              ;((e.pullRequestChecks = e.pullRequestChecks.map((e) => {
                let t = l.find((t) => o(t) === o(e))?.repairInstructions
                return null == t ? e : { ...e, repairInstructions: t }
              })),
                e.pullRequestChecks.push(...l.filter((e) => !r.has(o(e)))))
            }),
            !0
          )
        })(e, {
          attached: !0,
          checks: r.map((e) => ({ ...e, repairInstructions: p })),
          pullRequestNumber: c,
          target: g,
        }) && ((0, a.xJ)(), !0)
      )
    }
    function u(e, t, r) {
      var o, l
      if (null == t) return !1
      ;(0, s.BQ)(e, r, void 0, t.number)
      let u = (0, i.fA)({
        baseBranch: t.baseBranch,
        headBranch: t.headBranch,
        number: t.number,
        repo: t.repo,
        target: r,
      })
      return (
        (o = e),
        (l = { ...t, repairInstructions: u }),
        (0, n.Kk)(o, (e) => {
          e.pullRequestMergeConflict = l
        }),
        (0, a.xJ)(),
        !0
      )
    }
    r.d(
      t,
      {},
      {
        AD: function (e, { baseBranch: t, conversationId: r, headBranch: n, pullRequestStatus: a, target: i }) {
          if (null == t || null == n || null == a.number) return !1
          let o = a.checks.filter((e) => "failing" === e.status),
            c = "conflicts" === a.mergeBlocker,
            d = (0, s.O6)(a.activityItems),
            g = d.length > 0
          return (
            (!g || null != r) &&
            (!c || null != a.url) &&
            (g &&
              (0, s.sK)(e, {
                baseBranch: t,
                comments: d,
                commitAndPush: !0,
                conversationId: r,
                focusComposer: 0 === o.length && !c,
                headBranch: n,
                number: a.number,
                repo: a.repo,
                target: i,
              }),
            o.length > 0 &&
              l(e, { baseBranch: t, checks: o, headBranch: n, number: a.number, repo: a.repo, target: i }),
            c && null != a.url && u(e, { baseBranch: t, headBranch: n, number: a.number, repo: a.repo, url: a.url }, i),
            !0)
          )
        },
        Qk: o,
        XW: l,
        wj: u,
      },
    )
  },
  XbZH(e, t, r) {
    let n = (0, r("xvF4").a)({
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
    r.d(t, {}, { V: n })
  },
}
//# sourceMappingURL=483412.4177caf311.js.map
