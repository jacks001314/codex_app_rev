export const __rspack_esm_ids = [509706]
export const __webpack_modules__ = {
  HKNG(e, t, n) {
    var a = n("alUj"),
      r = n("Pr7x"),
      o = n("AApV"),
      i = n("ijUw"),
      l = n("VW0Q"),
      s = n("Bod8"),
      d = n("wx3Z")
    function c(e) {
      let t = (0, i.e)(),
        n = e.comments?.unified ? e.commentTarget : void 0,
        r = null != n && e.selectedThreadId === n.threadId,
        [s, d] = (0, o.useState)({ requestId: n?.requestId, selected: r, consumed: !1 })
      s.requestId !== n?.requestId
        ? d({ requestId: n?.requestId, selected: r, consumed: !1 })
        : s.consumed || s.selected === r || d({ ...s, selected: r, consumed: s.selected })
      let c = e.commentTarget
      if (null != n) {
        let t = e.threads.find((e) => e.threadId === n.threadId)?.comments,
          a = t?.find((e) => e.id === n.messageId && !e.isDeleted) ?? t?.find((e) => !e.isDeleted)
        c = { ...n, messageId: a?.id }
      }
      let p = null != n && s.consumed ? void 0 : c,
        g = (t) => {
          ;(null == n || s.consumed || d({ ...s, consumed: !0 }), e.onSelectThread(t))
        },
        m = (n, r) =>
          (0, a.jsx)(u, {
            thread: n,
            search: r,
            sidebar: { ...e, commentTarget: p, onSelectThread: g },
            timestampNow: t,
          }),
        f = () => {
          ;(e.onHoverThread?.(null), g(null))
        },
        h = e.comments?.renderSidebar
      return null != h
        ? h({
            ref: e.ref,
            threads: e.threads,
            selectedThreadId: e.selectedThreadId,
            target: c,
            embedded: e.embedded,
            testId: `${e.testIdPrefix}-comments-sidebar`,
            labels: { sidebar: e.sidebarLabel, heading: "Comments", close: "Close comments", resolved: "Resolved" },
            onClose: e.onClose,
            onDeselectThread: f,
            emptyDescription: e.emptyDescription,
            emptyAction: e.emptyAction,
            getSearchableText: e.comments?.getSearchableText,
            renderThread: m,
          })
        : (0, a.jsx)(l.A, {
            ref: e.ref,
            target: c,
            threads: e.threads,
            selectedThreadId: e.selectedThreadId,
            embedded: e.embedded,
            renderHeader: e.renderHeader,
            emptyAction: e.emptyAction,
            testId: `${e.testIdPrefix}-comments-sidebar`,
            labels: {
              sidebar: e.sidebarLabel,
              heading: "Comments",
              close: "Close comments",
              filter: "Filter comments",
              open: "Open",
              empty: "No comments yet",
              emptyDescription: e.emptyDescription,
              openEmpty: (e) =>
                (0, a.jsxs)(a.Fragment, { children: ["No open comment threads. ", e("Show resolved threads")] }),
              filteredEmpty: "Adjust filters to see comments",
              showOpen: "Show all open threads",
              resolved: "Resolved",
              resolvedCount: ({ count: e, label: t }) =>
                (0, a.jsxs)(a.Fragment, { children: [t("Resolved"), " \xb7 ", e] }),
              deleteAll: "Delete all",
            },
            onClose: e.onClose,
            onDeleteAll:
              null != e.commentAuthor && !1 !== e.canDeleteOthersComments
                ? (t) => {
                    for (let n of t) e.getActions(n).onDeleteThread?.(n.threadId)
                  }
                : void 0,
            onDeselectThread: f,
            renderThread: m,
          })
    }
    function u({ thread: e, search: t, sidebar: n, timestampNow: r }) {
      let { commentAuthor: o, selectedThreadId: i, onSelectThread: l, onHoverThread: c } = n,
        p = e.threadId === i
      return (0, a.jsx)("div", {
        "data-selected": p ? "true" : void 0,
        "data-testid": `${n.testIdPrefix}-comment-sidebar-thread-${e.threadId}`,
        children: (0, a.jsx)(s.l, {
          ...n.comments,
          ...t,
          expandRepliesRequestId: p && n.commentTarget?.threadId === e.threadId ? n.commentTarget.requestId : void 0,
          targetMessageId:
            n.comments?.unified === !0 && n.commentTarget?.threadId === e.threadId ? n.commentTarget.messageId : void 0,
          renderReplyInput: n.renderCommentInput,
          thread: e,
          icons: { assistant: n.assistantIcon },
          isSelected: p,
          expandRepliesOnSelect: !0,
          isPending: "resolved" !== e.status && n.pendingCommentThreadIds?.has(e.threadId) === !0,
          sourceLabel: n.getThreadSourceLabel(e),
          selectLabel: `Select comment thread for ${e.label}`,
          selectRepliesLabel: `Select replies for ${e.label}`,
          onSelect: l,
          onHover: c,
          timestampNow: r,
          viewerAuthor: o,
          canAssignToChatGpt: n.canAssignToChatGpt,
          canDeleteOthersComments: n.canDeleteOthersComments,
          ...(null != o && (0, d.j)(e.threadId, n.getActions(e))),
        }),
      })
    }
    n.d(
      t,
      {},
      {
        A: function (e) {
          let { controller: t, commentAuthor: n, onReplySubmitted: o } = e
          return (0, a.jsx)(c, {
            ...e,
            getActions: (a) => ({
              onReply: (e, i) => {
                let l = (0, r.DA)(),
                  s = t.replyToCommentThread(e, i, n, l)
                return (s && o?.(a, i, l), s)
              },
              onResolve: (a) =>
                e.comments?.unified ? t.resolveCommentThreadAndWait(a, n) : t.resolveCommentThread(a, n),
              onReopen: (e) => t.reopenCommentThread(e),
              onDeleteThread: (e) => t.deleteCommentThread(e),
              onDeleteComment: (e, n) => t.deleteThreadComment(e, n),
              onEditComment: e.comments?.unified ? (e, n, a) => t.editThreadComment(e, n, a) : void 0,
              onToggleReaction: (e, a, r) => t.toggleCommentReaction(e, a, r, n),
            }),
          })
        },
        R: c,
      },
    )
  },
  wx3Z(e, t, n) {
    var a = n("alUj"),
      r = n("b0HQ"),
      o = n("HCF1"),
      i = n("Bod8")
    function l(
      e,
      {
        onReply: t,
        onResolve: n,
        onReopen: a,
        onDeleteThread: r,
        onToggleReaction: o,
        onDeleteComment: i,
        onEditComment: s,
      },
    ) {
      return {
        onReply: t && ((n) => t(e, n)),
        onResolve: n && (() => n(e)),
        onReopen: a && (() => a(e)),
        onDelete: r && (() => r(e)),
        onToggleReaction: o && ((t, n) => o(e, t, n)),
        onDeleteComment: i && ((t) => i(e, t)),
        onEditComment: s && ((t, n) => s(e, t, n)),
      }
    }
    n.d(
      t,
      {},
      {
        Q: function ({
          thread: e,
          label: t,
          sourceLabel: n,
          viewerAuthor: s,
          canAssignToChatGpt: d,
          canDeleteOthersComments: c,
          isEditing: u,
          comments: p,
          renderCommentInput: g,
          canComment: m = u,
          assistantIcon: f,
          pendingCommentThreadIds: h,
          onReply: v,
          onResolve: b,
          onReopen: y,
          onDeleteThread: I,
          onToggleReaction: x,
          onDeleteComment: w,
          onEditComment: C,
          ...S
        }) {
          let _ = m && (null != s || null != e.viewerAuthorId),
            k = e.comments.findLast((e) => !e.isDeleted)?.author
          return (0, a.jsx)(o.L, {
            ...S,
            renderFloatingPortal: p?.renderFloatingPortal,
            retainPreviewFocus: p?.unified === !0,
            threadId: e.threadId,
            author: k,
            markerContent: S.markerContent ?? (null != k && (0, r.kC)(k) ? f : void 0),
            markerLabel: `Open comment thread for ${t}`,
            renderThread: ({ expanded: r }) =>
              (0, a.jsx)(i.l, {
                ...p,
                renderReplyInput: g,
                thread: e,
                icons: { assistant: f },
                borderless: !0,
                preview: !r,
                expandRepliesOnSelect: !0,
                isSelected: r,
                isPending: "resolved" !== e.status && h?.has(e.threadId) === !0,
                viewerAuthor: s,
                canAssignToChatGpt: d,
                canDeleteOthersComments: c,
                viewerAuthorId: e.viewerAuthorId ?? s?.id,
                sourceLabel: n,
                selectLabel: `Select comment thread for ${t}`,
                selectRepliesLabel: `Select replies for ${t}`,
                onSelect: S.onSelect,
                ...(_ &&
                  l(e.threadId, {
                    onReply: v,
                    onResolve: b,
                    onReopen: y,
                    onDeleteThread: I,
                    onToggleReaction: x,
                    onDeleteComment: w,
                    onEditComment: p?.unified ? C : void 0,
                  })),
              }),
          })
        },
        j: l,
      },
    )
  },
  epgf(e, t, n) {
    var a = n("on57")
    n.d(
      t,
      {},
      {
        BV: function (e, t) {
          return {
            button: (0, a.A)(
              "codex" === t && "bottom" !== e ? "w-full ps-1" : "w-fit",
              "codex" === t ? "gap-2" : "gap-2.5",
              "codex" === t && "left" === e && "popcorn-presentation-codex-thumbnail-row",
              "left" === e ? "flex-row" : "flex-col",
              "responsive" === e && "@[749px]/presentation-editor:flex-row",
            ),
            number: "left" === e ? "block" : "bottom" === e ? "hidden" : "hidden @[749px]/presentation-editor:block",
            numberText:
              "codex" === t
                ? "w-[14px] min-w-[14px] shrink-0 pt-0.5 text-right text-[12px] leading-4 font-normal tabular-nums"
                : "pt-0.5 text-right text-sm font-semibold",
            width: "codex" === t ? "w-28" : "w-40",
          }
        },
        qG: function (e, t) {
          return (0, a.A)(
            {
              left: "w-full flex-col",
              bottom: "w-fit",
              responsive:
                "w-fit @[749px]/presentation-editor:h-fit @[749px]/presentation-editor:min-h-full @[749px]/presentation-editor:w-full @[749px]/presentation-editor:flex-col",
            }[e],
            "codex" === t
              ? "items-start gap-1"
              : {
                  left: "h-fit min-h-full items-center gap-2.5 justify-[safe_center]",
                  bottom: "gap-6",
                  responsive:
                    "gap-6 @[749px]/presentation-editor:items-center @[749px]/presentation-editor:gap-2.5 @[749px]/presentation-editor:justify-[safe_center]",
                }[e],
          )
        },
      },
    )
  },
  a39i(e, t, n) {
    var a = n("XVq0")
    let r = { borderRadius: "8px", boxShadow: "0px 4px 16px 0px rgba(0, 0, 0, 0.05)" },
      o = "var(--presentation-selection-color)",
      i = `color-mix(in srgb, ${o} 10%, transparent)`,
      l = `0px 0px 0px 1px ${o}, 0px 2px 8px 0px color-mix(in srgb, ${o} 16%, transparent), 0px 4px 16px 0px rgba(0, 0, 0, 0.05)`,
      s = "var(--color-token-border-default, var(--color-border, rgba(13, 13, 13, 0.10)))",
      d = {
        ...r,
        borderColor: s,
        backgroundColor:
          "var(--popcorn-presentation-add-slide-background, var(--color-background-secondary-solid, #ededed))",
      }
    n.d(
      t,
      {},
      {
        $e: o,
        $h: s,
        BJ: l,
        G$: function (e) {
          return { ...a.y, "--popcorn-presentation-thumbnail-rail-bottom-inset": `${e}px` }
        },
        KY: r,
        T1: d,
        Xp: i,
        cP: {
          borderRadius: "16px",
          border: "1px solid var(--color-token-border-default, rgba(13, 13, 13, 0.1))",
          backgroundColor: "var(--color-token-bg-secondary, rgba(250, 250, 250, 0.9))",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
        },
        lF: "var(--popcorn-presentation-background, color-mix(in srgb, var(--color-background-surface, var(--color-surface, #ffffff)) 98%, #000000))",
      },
    )
  },
  XVq0(e, t, n) {
    var a = n("EuSk")
    let r = {
        "--text-base": "13px",
        "--text-sm": "12px",
        "--text-xs": "11px",
        "--font-ui-size": "13px",
        "--font-code-size": "12px",
        "--codex-chat-font-size-override": "13px",
        "--codex-chat-code-font-size-override": "12px",
        "--codex-chat-font-size": "var(--codex-chat-font-size-override, 13px)",
        "--codex-chat-code-font-size": "var(--codex-chat-code-font-size-override, 12px)",
        "--color-token-main-surface-primary": "#ffffff",
        "--color-token-side-bar-background": "#ffffff",
        "--color-background-accent": "#e5f3ff",
        "--color-background-accent-hover": "#e5f3ff",
        "--color-background-accent-active": "#e5f3ff",
        "--interactive-bg-secondary-hover": "rgba(13, 13, 13, 0.02)",
        "--interactive-bg-secondary-press": "rgba(13, 13, 13, 0.05)",
        "--color-token-bg-primary": "#ffffff",
        "--color-token-bg-secondary": "#ffffff",
        "--color-token-bg-tertiary": "rgba(0, 0, 0, 0.03)",
        "--color-token-charts-blue": "#339cff",
        "--color-token-interactive-bg-secondary-hover": "var(--interactive-bg-secondary-hover)",
        "--color-token-interactive-bg-secondary-press": "var(--interactive-bg-secondary-press)",
        "--color-token-interactive-bg-secondary-selected": "var(--interactive-bg-secondary-press)",
        "--color-token-interactive-bg-accent-muted-context": a.Cs,
        "--color-token-interactive-bg-accent-muted-hover":
          "color-mix(in srgb, var(--color-token-text-link-foreground, #339cff) 15%, transparent)",
        "--color-token-interactive-bg-accent-muted-press":
          "color-mix(in srgb, var(--color-token-text-link-foreground, #339cff) 18%, transparent)",
        "--color-token-foreground": "rgba(13, 13, 13, 1)",
        "--color-token-description-foreground": "rgba(143, 143, 143, 1)",
        "--color-token-text-link-foreground": "#339cff",
        "--color-token-interactive-label-secondary-default": "var(--color-token-text-primary)",
        "--color-token-interactive-label-accent-default": "var(--color-token-text-link-foreground)",
        "--color-token-focus-border": "rgba(16, 163, 127, 0.8)",
        "--color-token-list-hover-background": "rgba(0, 0, 0, 0.05)",
        "--color-token-text-primary": "rgba(13, 13, 13, 1)",
        "--color-token-text-secondary": "rgba(143, 143, 143, 1)",
        "--color-token-text-tertiary": "rgba(143, 143, 143, 1)",
        "--color-token-border-default": "rgba(13, 13, 13, 0.08)",
        "--color-token-border-light": "rgba(13, 13, 13, 0.05)",
        colorScheme: "light",
      },
      o = {
        "--color-token-text-link-foreground":
          "var(--color-text-info, var(--color-text-accent, var(--color-accent-blue, #339cff)))",
        "--color-token-interactive-bg-accent-muted-context": a.Cs,
      },
      i = {
        ...o,
        "--text-base": "13px",
        "--text-sm": "12px",
        "--text-xs": "11px",
        "--font-ui-size": "var(--font-ui-size, 13px)",
        "--font-code-size": "var(--font-code-size, 12px)",
        "--codex-chat-font-size-override": "var(--codex-chat-font-size-override, var(--font-ui-size, 13px))",
        "--codex-chat-code-font-size-override":
          "var(--codex-chat-code-font-size-override, var(--font-code-size, 12px))",
        "--codex-chat-font-size": "var(--codex-chat-font-size-override, var(--font-ui-size, 13px))",
        "--codex-chat-code-font-size": "var(--codex-chat-code-font-size-override, var(--font-code-size, 12px))",
        "--color-token-main-surface-primary": "var(--color-surface, var(--color-background-surface))",
        "--color-token-side-bar-background": "var(--color-surface, var(--color-background-surface))",
        "--color-background-accent":
          "color-mix(in srgb, var(--color-surface, var(--color-background-surface)) 87%, var(--color-accent-blue, #339cff) 13%)",
        "--color-background-accent-hover":
          "color-mix(in srgb, var(--color-surface, var(--color-background-surface)) 85%, var(--color-accent-blue, #339cff) 15%)",
        "--color-background-accent-active":
          "color-mix(in srgb, var(--color-surface, var(--color-background-surface)) 83%, var(--color-accent-blue, #339cff) 17%)",
        "--interactive-bg-secondary-hover":
          "color-mix(in srgb, var(--color-text, var(--color-text-foreground)) 10%, transparent)",
        "--interactive-bg-secondary-press":
          "color-mix(in srgb, var(--color-text, var(--color-text-foreground)) 5%, transparent)",
        "--color-token-bg-primary": "var(--color-surface, var(--color-background-surface))",
        "--color-token-bg-secondary":
          "color-mix(in srgb, var(--color-surface, var(--color-background-surface)) 92%, transparent)",
        "--color-token-bg-tertiary":
          "color-mix(in srgb, var(--color-surface, var(--color-background-surface)) 85%, transparent)",
        "--color-token-charts-blue": "var(--color-accent-blue, #339cff)",
        "--color-token-interactive-bg-secondary-hover": "var(--interactive-bg-secondary-hover)",
        "--color-token-interactive-bg-secondary-press": "var(--interactive-bg-secondary-press)",
        "--color-token-interactive-bg-secondary-selected": "var(--interactive-bg-secondary-press)",
        "--color-token-interactive-bg-accent-muted-hover":
          "color-mix(in srgb, var(--color-token-text-link-foreground, #339cff) 15%, transparent)",
        "--color-token-interactive-bg-accent-muted-press":
          "color-mix(in srgb, var(--color-token-text-link-foreground, #339cff) 18%, transparent)",
        "--color-token-foreground": "var(--color-text, var(--color-text-foreground))",
        "--color-token-description-foreground": "var(--vscode-descriptionForeground, var(--color-codex-description))",
        "--color-token-interactive-label-secondary-default": "var(--color-token-text-primary)",
        "--color-token-interactive-label-accent-default": "var(--color-token-text-link-foreground)",
        "--color-token-focus-border": "var(--vscode-focusBorder, var(--color-ring))",
        "--color-token-list-hover-background":
          "var(--vscode-list-hoverBackground, var(--color-background-primary-ghost-hover))",
        "--color-token-text-primary": "var(--color-text, var(--color-text-foreground))",
        "--color-token-text-secondary":
          "color-mix(in srgb, var(--color-text, var(--color-text-foreground)) 65%, transparent)",
        "--color-token-text-tertiary": "var(--vscode-descriptionForeground, var(--color-codex-description))",
        "--color-token-border-default": "var(--color-border, rgba(13, 13, 13, 0.08))",
        "--color-token-border-light": "var(--color-border-light, rgba(13, 13, 13, 0.05))",
        colorScheme: "inherit",
      }
    function l(e, t) {
      let n = t.getBoundingClientRect()
      return e.clientX >= n.left && e.clientX < n.right && e.clientY >= n.top && e.clientY < n.bottom
    }
    n.d(
      t,
      {},
      {
        JQ: o,
        a0: function (e) {
          return "codex" === e ? i : r
        },
        b7: function ({ region: e, trigger: t, open: n, onEnter: a, onLeave: r }) {
          let o,
            i = e.ownerDocument,
            s = () => {
              null != o && (clearTimeout(o), (o = void 0))
            },
            d = () => {
              n ||
                null != o ||
                (o = setTimeout(() => {
                  ;((o = void 0), a())
                }, 120))
            },
            c = () => {
              ;(s(), n && r())
            },
            u = (e) => {
              0 === e.buttons && d()
            },
            p = (a) => {
              l(a, n ? e : t) || c()
            },
            g = (a) => {
              if ("mouse" !== a.pointerType || 0 !== a.buttons) return void s()
              let r = a.target
              if (!(r instanceof Node && e.contains(r))) {
                if (!n && !(r instanceof Element && r.closest('[role="separator"]'))) return void s()
                l(a, n ? e : t) ? d() : c()
              }
            },
            m = (e) => {
              null == e.relatedTarget && c()
            }
          return (
            e.addEventListener("mouseenter", u),
            e.addEventListener("mouseleave", p),
            i.addEventListener("pointerdown", s, !0),
            i.addEventListener("pointermove", g, !0),
            i.addEventListener("pointerout", m, !0),
            () => {
              ;(s(),
                e.removeEventListener("mouseenter", u),
                e.removeEventListener("mouseleave", p),
                i.removeEventListener("pointerdown", s, !0),
                i.removeEventListener("pointermove", g, !0),
                i.removeEventListener("pointerout", m, !0))
            }
          )
        },
        jU: r,
        lh: function (e) {
          return "#ffffff"
        },
        os: function (e, t = 166) {
          return e ? t : 24
        },
        y: i,
      },
    )
  },
  GR4Q(e, t, n) {
    n.d(t, { C: () => p, W: () => g })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("fo2r"),
      i = n("MrQ5"),
      l = (n("dClc"), n("SGsN"), n("BvRN"), n("POXM")),
      s = n("G07Z"),
      d = n("OWtl")
    n("G5p6")
    var c = n("hZax"),
      u = n("Jgh0")
    function p(e) {
      let t,
        n = (0, r.c)(8),
        { hostId: s, kind: d, onCheckPermission: c, onMenuSelect: p, separateSection: g, title: m } = e,
        f = void 0 !== g && g,
        h = (0, o.Ul)(l.$L)
      return (
        n[0] !== h || n[1] !== s || n[2] !== d || n[3] !== c || n[4] !== p || n[5] !== f || n[6] !== m
          ? ((t = h
              ? (0, a.jsxs)(a.Fragment, {
                  children: [
                    f && (0, a.jsx)(i.ms.Separator, {}),
                    (0, a.jsx)(u.o, {
                      artifacts: [
                        {
                          allowArtifactAttachment: !1,
                          artifactType: "presentation" === d ? "slides" : "spreadsheet",
                          fileFormat: "presentation" === d ? "pptx" : "xlsx",
                          label: m,
                          path: null,
                        },
                      ],
                      fileSizeBytes: null,
                      hostId: s,
                      onCheckPermission: c,
                      onMenuSelect: p,
                      variant: "menu",
                    }),
                  ],
                })
              : null),
            (n[0] = h),
            (n[1] = s),
            (n[2] = d),
            (n[3] = c),
            (n[4] = p),
            (n[5] = f),
            (n[6] = m),
            (n[7] = t))
          : (t = n[7]),
        t
      )
    }
    function g(e) {
      let t,
        n,
        i = (0, r.c)(7),
        { title: l } = e,
        u = (0, o.gh)(d.u)
      i[0] !== u ? ((t = () => (0, s.n)(u, "local", null)), (i[0] = u), (i[1] = t)) : (t = i[1])
      let g = t,
        m = (0, c.Zj)(!0)
      return (
        i[2] !== m || i[3] !== g || i[4] !== u || i[5] !== l
          ? ((n = m
              ? (0, a.jsx)(p, {
                  hostId: "local",
                  kind: "presentation",
                  title: l,
                  separateSection: !0,
                  onCheckPermission: g,
                  onMenuSelect: void 0,
                })
              : null),
            (i[2] = m),
            (i[3] = g),
            (i[4] = u),
            (i[5] = l),
            (i[6] = n))
          : (n = i[6]),
        n
      )
    }
  },
  fJx6(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      o = n("ygO2"),
      i = n("bVeK")
    function l(e) {
      return e.preventDefault()
    }
    n.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            n,
            s = (0, r.c)(5),
            { label: d, disabled: c, onFinish: u } = e
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(i.ALZ, {})), (s[0] = t)) : (t = s[0]),
            s[1] !== c || s[2] !== d || s[3] !== u
              ? ((n = (0, a.jsxs)(o.$, {
                  color: "accent",
                  radius: "full",
                  className:
                    "h-[29px] min-w-[70px] gap-1.5 border-0 ps-1.5 pe-2.5 font-[400] tracking-[-0.08px] [--color-button-accent-active:var(--chatgpt-blue-700)] [--color-button-accent-hover:var(--chatgpt-blue-600)] [--color-button-accent:light-dark(#3b66bf,var(--chatgpt-blue-500))] [--color-token-on-accent:var(--color-text-info-solid)] [&&]:leading-[17px]",
                  "data-artifact-preserve-annotations": !0,
                  onPointerDown: l,
                  onClick: u,
                  disabled: c,
                  children: [t, d],
                })),
                (s[1] = c),
                (s[2] = d),
                (s[3] = u),
                (s[4] = n))
              : (n = s[4]),
            n
          )
        },
      },
    )
  },
  D6Db(e, t, n) {
    n.d(t, { j: () => b, f: () => C })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("meUz"),
      i = n("AApV"),
      l = n("ySu0"),
      s = n("xPhM"),
      d = n("akMd"),
      c = n("Iz76"),
      u = n("xDud")
    function p(e) {
      let t,
        n,
        o,
        l,
        s,
        p,
        g,
        m,
        f = (0, r.c)(27),
        { selection: h, initialBody: v, onBodyChange: b, onSave: y, onDelete: I, onDismiss: x, commentComposer: w } = e,
        { anchor: C } = h,
        [S, _] = (0, i.useState)(v),
        k = (0, i.useRef)(null)
      ;(f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            k.current?.querySelector('[role="textbox"]')?.focus({ preventScroll: !0 })
          }),
          (n = []),
          (f[0] = t),
          (f[1] = n))
        : ((t = f[0]), (n = f[1])),
        (0, i.useLayoutEffect)(t, n))
      let A = C.contextElement
      if (f[2] !== C || f[3] !== A) {
        let e = C.getBoundingClientRect(),
          t = C.getEditorPoint?.() ?? { x: e.right, y: e.top }
        ;((o = (0, c.f)(A, t.x, t.y)), (f[2] = C), (f[3] = A), (f[4] = o))
      } else o = f[4]
      let { x: j, y: T } = o
      f[5] !== j || f[6] !== T
        ? ((l = { left: j, top: T, width: 0, height: 0 }), (f[5] = j), (f[6] = T), (f[7] = l))
        : (l = f[7])
      let R = l
      f[8] !== b
        ? ((s = function (e) {
            ;(_(e), b(e))
          }),
          (f[8] = b),
          (f[9] = s))
        : (s = f[9])
      let E = s,
        D = null == I ? "create" : "edit"
      return (
        f[10] !== S || f[11] !== E || f[12] !== w
          ? ((p = w?.(S, E)), (f[10] = S), (f[11] = E), (f[12] = w), (f[13] = p))
          : (p = f[13]),
        f[14] !== S || f[15] !== y
          ? ((g = (e, t, n) => y(n ?? S)), (f[14] = S), (f[15] = y), (f[16] = g))
          : (g = f[16]),
        f[17] !== R ||
        f[18] !== S ||
        f[19] !== E ||
        f[20] !== A ||
        f[21] !== I ||
        f[22] !== x ||
        f[23] !== D ||
        f[24] !== p ||
        f[25] !== g
          ? ((m = (0, a.jsx)(d.k8, {
              ref: k,
              anchorBounds: R,
              containerElement: A,
              portalContainerElement: A.ownerDocument.body,
              value: S,
              mode: D,
              commentComposer: p,
              defaultCreateSubmitMode: "saved",
              dictationControls: u.m,
              onChange: E,
              onCancel: x,
              onDelete: I,
              onSubmit: g,
            })),
            (f[17] = R),
            (f[18] = S),
            (f[19] = E),
            (f[20] = A),
            (f[21] = I),
            (f[22] = x),
            (f[23] = D),
            (f[24] = p),
            (f[25] = g),
            (f[26] = m))
          : (m = f[26]),
        m
      )
    }
    var g = n("Uokk"),
      m = n("fG8X"),
      f = n("lHc5")
    function h(e) {
      let t,
        n,
        o,
        i,
        l,
        s = (0, r.c)(22),
        {
          comments: d,
          activeNoteId: c,
          isEditing: u,
          isSending: p,
          sendFailed: h,
          onOpenNote: b,
          onDiscard: y,
          onSend: I,
        } = e
      s[0] !== c || s[1] !== d || s[2] !== u || s[3] !== p || s[4] !== b
        ? ((t = function (e) {
            let t = d.flatMap(v)
            if (0 === t.length || u || p) return
            let n = null == c ? -1 : t.indexOf(c)
            ;-1 === n ? b(t[1 === e ? 0 : t.length - 1]) : b(t[(n + e + t.length) % t.length])
          }),
          (s[0] = c),
          (s[1] = d),
          (s[2] = u),
          (s[3] = p),
          (s[4] = b),
          (s[5] = t))
        : (t = s[5])
      let x = t
      ;(s[6] !== h
        ? ((n =
            h &&
            (0, a.jsx)("p", {
              role: "alert",
              className: "px-4 py-2 text-sm text-secondary",
              children: (0, a.jsx)(g.A, {
                id: "pages.dashboard.annotationBatchSendFailed",
                defaultMessage: "Couldn't send the annotations to the Page chat. Try again.",
              }),
            })),
          (s[6] = h),
          (s[7] = n))
        : (n = s[7]),
        s[8] !== d
          ? ((o =
              0 === d.length
                ? void 0
                : (0, a.jsx)(f.x, { commentAttachments: d, cwd: null, hostId: "local", showArtifactName: !1 })),
            (s[8] = d),
            (s[9] = o))
          : (o = s[9]))
      let w = u || p
      return (
        s[10] !== d.length ||
        s[11] !== u ||
        s[12] !== p ||
        s[13] !== x ||
        s[14] !== y ||
        s[15] !== I ||
        s[16] !== o ||
        s[17] !== w
          ? ((i = (0, a.jsx)(m.xo, {
              annotationCount: d.length,
              isAnnotating: !0,
              isAnnotationInteractionActive: u,
              isSubmitting: p,
              phase: "idle",
              previewContent: o,
              sendDisabled: w,
              onNavigate: x,
              onCancel: y,
              onSend: I,
            })),
            (s[10] = d.length),
            (s[11] = u),
            (s[12] = p),
            (s[13] = x),
            (s[14] = y),
            (s[15] = I),
            (s[16] = o),
            (s[17] = w),
            (s[18] = i))
          : (i = s[18]),
        s[19] !== n || s[20] !== i
          ? ((l = (0, a.jsxs)(a.Fragment, { children: [n, i] })), (s[19] = n), (s[20] = i), (s[21] = l))
          : (l = s[21]),
        l
      )
    }
    function v(e) {
      return e.localArtifactAnnotationContext?.annotationId ?? []
    }
    function b() {
      let e = null,
        t = null
      return {
        get: () => e,
        set: (t) => {
          e = t
        },
        discardExcept: (n) => {
          ;(e?.frameKey !== n && (e = null), t?.frameKey !== n && (t = null))
        },
        pending: (e) => (t?.frameKey === e ? t.done : null),
        beginSend: (n) => {
          let { promise: a, resolve: r } = (0, o.udX)(),
            i = { frameKey: n, done: a }
          return (
            (t = i),
            (a) => {
              ;(t === i && ((t = null), a && e?.frameKey === n && (e = null)), r(a))
            }
          )
        },
      }
    }
    function y(e, t, n) {
      let a,
        r = (e, t) => ({ id: e.threadId ?? e.id, body: t, targets: e.selections.map((e) => e.target) }),
        o = t.notes.map((e) => r(e, e.body)),
        { editor: i } = t
      null != i && (a = n?.id === i.id ? n.body : (i.body ?? o.find((e) => e.id === i.id)?.body))
      let l = null != i && null != a ? r(i, a) : null
      return o.length > 0 || l?.body
        ? { frameKey: e, notes: o, editor: l, submitted: null != l && "reviewing" !== t.phase }
        : null
    }
    function I(e, t) {
      return e.kind === t.kind && e.id === t.id && e.blockId === t.blockId
    }
    function x(e) {
      return null == e ? null : { kind: e.kind, id: e.id, blockId: e.blockId }
    }
    function w(e) {
      return "failed" !== e.phase || null == e.editor || e.notes.length > 0
        ? e
        : { ...e, phase: "reviewing", editor: { ...e.editor, threadId: crypto.randomUUID() } }
    }
    function C(e, t, n, o, d) {
      let c,
        u,
        g,
        m,
        f,
        v,
        b,
        C,
        T,
        P,
        M,
        O,
        q,
        U,
        N,
        F,
        L,
        V,
        K,
        z,
        $,
        B,
        H,
        W,
        G,
        Y,
        Z,
        Q = (0, r.c)(104),
        [J, X] = (0, i.useState)(null),
        ee = J?.notes.length ? void 0 : d,
        et = ee?.discussion.threads,
        en = (0, i.useRef)(null),
        ea = (0, i.useRef)(null),
        er = null != J,
        eo = J?.controller,
        ei = e && t && !document.hidden && null != J && null != eo && !eo.signal.aborted,
        el = null != J && (null != J.editor || J.notes.length > 0),
        es = (0, i.useRef)(null),
        ed = o?.cache,
        ec = o?.frameKey,
        eu = o?.host
      ;(Q[0] !== J
        ? ((c = () => {
            es.current = J
          }),
          (u = [J]),
          (Q[0] = J),
          (Q[1] = c),
          (Q[2] = u))
        : ((c = Q[1]), (u = Q[2])),
        (0, i.useLayoutEffect)(c, u),
        Q[3] !== ed || Q[4] !== ec
          ? ((g = () => {
              if (null != ed && null != ec)
                return () => {
                  null != es.current && ed.set(y(ec, es.current, ea.current))
                }
            }),
            (m = [ed, ec]),
            (Q[3] = ed),
            (Q[4] = ec),
            (Q[5] = g),
            (Q[6] = m))
          : ((g = Q[5]), (m = Q[6])),
        (0, i.useLayoutEffect)(g, m),
        Q[7] !== ed || Q[8] !== ec
          ? ((f = () => ({ snapshot: ed?.get() ?? null, waiting: null == ec ? null : (ed?.pending(ec) ?? null) })),
            (Q[7] = ed),
            (Q[8] = ec),
            (Q[9] = f))
          : (f = Q[9]))
      let [ep, eg] = (0, i.useState)(f),
        { snapshot: em, waiting: ef } = ep,
        eh = em?.editor != null && null == d
      if (
        (eh && null != ef && null != J && X(null),
        Q[10] !== ed || Q[11] !== ef
          ? ((v = () => {
              if (null == ef) return
              let e = !0
              return (
                ef.then(() => {
                  e && eg({ snapshot: null == es.current ? (ed?.get() ?? null) : null, waiting: null })
                }),
                () => {
                  e = !1
                }
              )
            }),
            (b = [ed, ef]),
            (Q[10] = ed),
            (Q[11] = ef),
            (Q[12] = v),
            (Q[13] = b))
          : ((v = Q[12]), (b = Q[13])),
        (0, i.useLayoutEffect)(v, b),
        null == ef && null != em && em.frameKey === ec && e && t && null != eu)
      ) {
        let e, t
        ;(eg({ snapshot: null, waiting: null }),
          X(
            ((e = { contextElement: eu, getBoundingClientRect: () => eu.getBoundingClientRect() }),
            (t = (t) => t.targets.map((t) => ({ target: t, anchor: e }))),
            {
              notes: em.notes.map((e) => ({ id: e.id, body: e.body, selections: t(e) })),
              editor: null == em.editor ? null : { id: em.editor.id, selections: t(em.editor), body: em.editor.body },
              controller: new AbortController(),
              phase: em.submitted ? "failed" : "reviewing",
              confirmDiscard: !1,
            }),
          ))
      }
      ;(Q[14] !== ed || Q[15] !== em || Q[16] !== ef
        ? ((C = () => {
            null == ef && null == em && ed?.set(null)
          }),
          (T = [ed, em, ef]),
          (Q[14] = ed),
          (Q[15] = em),
          (Q[16] = ef),
          (Q[17] = C),
          (Q[18] = T))
        : ((C = Q[17]), (T = Q[18])),
        (0, i.useLayoutEffect)(C, T),
        Q[19] !== eo
          ? ((P = function () {
              ;(eo?.abort(), X(null))
            }),
            (Q[19] = eo),
            (Q[20] = P))
          : (P = Q[20]))
      let ev = P
      ;(Q[21] !== eo || Q[22] !== e || Q[23] !== er || Q[24] !== t
        ? ((M = () => {
            if (!er) return
            let n = function () {
              e
                ? !t || document.hidden || eo?.signal.aborted
                  ? (eo?.abort(),
                    X((e) => {
                      if (e?.controller == null) return e
                      let t = e.editor?.id === ea.current?.id ? ea.current?.body : e.editor?.body
                      return 0 !== e.notes.length || t
                        ? {
                            ...e,
                            editor: null == e.editor ? null : { ...e.editor, body: t },
                            controller: null,
                            confirmDiscard: !1,
                          }
                        : null
                    }))
                  : null == eo && X(D)
                : (eo?.abort(), X(null))
            }
            return (
              n(),
              document.addEventListener("visibilitychange", n),
              () => {
                ;(eo?.abort(), document.removeEventListener("visibilitychange", n))
              }
            )
          }),
          (O = [er, eo, e, t]),
          (Q[21] = eo),
          (Q[22] = e),
          (Q[23] = er),
          (Q[24] = t),
          (Q[25] = M),
          (Q[26] = O))
        : ((M = Q[25]), (O = Q[26])),
        (0, i.useLayoutEffect)(M, O),
        Q[27] !== ei || Q[28] !== eo
          ? ((q = function (e) {
              ei && !document.hidden && X((t) => (t?.controller !== eo || eo.signal.aborted ? t : e(t)))
            }),
            (Q[27] = ei),
            (Q[28] = eo),
            (Q[29] = q))
          : (q = Q[29]))
      let eb = q
      Q[30] !== ev || Q[31] !== e || Q[32] !== J || Q[33] !== eb || Q[34] !== t || Q[35] !== ef
        ? ((U = function () {
            if (null == ef) {
              if (null == J)
                e &&
                  t &&
                  !document.hidden &&
                  X({
                    controller: new AbortController(),
                    notes: [],
                    editor: null,
                    phase: "reviewing",
                    confirmDiscard: !1,
                  })
              else if ("sending" !== J.phase) {
                let e = ea.current?.id === J.editor?.id ? ea.current?.body : J.editor?.body
                J.notes.length > 0 || e?.trim() ? eb(E) : ev()
              }
            }
          }),
          (Q[30] = ev),
          (Q[31] = e),
          (Q[32] = J),
          (Q[33] = eb),
          (Q[34] = t),
          (Q[35] = ef),
          (Q[36] = U))
        : (U = Q[36])
      let ey = U
      Q[37] !== ei || Q[38] !== ev || Q[39] !== ee || Q[40] !== J || Q[41] !== et || Q[42] !== ey || Q[43] !== eb
        ? ((N = function (e) {
            if (null != J && "sending" !== J.phase && ei && !document.hidden)
              if (null == e) null == J.editor && ey()
              else {
                if (!e.tracking && null == J.editor && !e.additional && null != ee) {
                  let t = et?.find((t) => "open" === t.state && t.targets.some((t) => I(t, e.target)))
                  if (null != t) {
                    ;(ev(), ee.onSelect(t.id))
                    return
                  }
                }
                eb((t) =>
                  (function (e, t) {
                    let { editor: n } = e
                    if (null == n) {
                      if (t.tracking) return e
                      let n = e.notes.find((e) => e.selections.some((e) => I(e.target, t.target))),
                        a = n?.selections.map((e) => (I(e.target, t.target) ? t : e)) ?? [t]
                      return { ...e, editor: { id: n?.id ?? crypto.randomUUID(), selections: a } }
                    }
                    let a = n.selections.findIndex((e) => I(e.target, t.target))
                    if (a < 0 && (!t.additional || t.tracking)) return e
                    let r =
                        a < 0
                          ? [...n.selections, t]
                          : n.selections.map((e, n) => (n === a ? { ...e, anchor: t.anchor } : e)),
                      o = { ...e, editor: { ...n, selections: r } }
                    return a < 0 ? w(o) : o
                  })(t, e),
                )
              }
          }),
          (Q[37] = ei),
          (Q[38] = ev),
          (Q[39] = ee),
          (Q[40] = J),
          (Q[41] = et),
          (Q[42] = ey),
          (Q[43] = eb),
          (Q[44] = N))
        : (N = Q[44])
      let eI = N
      Q[45] !== eb
        ? ((F = function () {
            ;((ea.current = null), eb(R))
          }),
          (Q[45] = eb),
          (Q[46] = F))
        : (F = Q[46])
      let ex = F
      Q[47] !== eb
        ? ((L = function (e) {
            eb((t) => ({
              ...t,
              notes: t.notes.filter((t) => t.id !== e),
              editor: t.editor?.id === e ? null : t.editor,
              phase: "reviewing",
            }))
          }),
          (Q[47] = eb),
          (Q[48] = L))
        : (L = Q[48])
      let ew = L
      Q[49] !== eb
        ? ((V = function (e) {
            ;((ea.current = null),
              "" !== e.trim() &&
                eb((t) => {
                  if (null == t.editor) return t
                  let n = { ...t.editor, body: e },
                    a = t.notes.some((e) => e.id === n.id)
                      ? t.notes.map((e) => (e.id === n.id ? n : e))
                      : [...t.notes, n]
                  return { ...t, notes: a, editor: null, phase: "reviewing" }
                }))
          }),
          (Q[49] = eb),
          (Q[50] = V))
        : (V = Q[50])
      let eC = V
      Q[51] !== n || Q[52] !== J?.notes || Q[53] !== J?.notes.map
        ? ((K = J?.notes.map(j) ?? []),
          (z = n?.createComments(K) ?? []),
          (Q[51] = n),
          (Q[52] = J?.notes),
          (Q[53] = J?.notes.map),
          (Q[54] = K),
          (Q[55] = z))
        : ((K = Q[54]), (z = Q[55]))
      let eS = z
      Q[56] !== ei || Q[57] !== ed || Q[58] !== eo || Q[59] !== ec || Q[60] !== J || Q[61] !== eb
        ? (($ = async function (e) {
            if (!ei || document.hidden || null != en.current) return
            en.current = eo
            let t = null == ec ? void 0 : ed?.beginSend(ec)
            if (null != ec && null != ed && null != J.editor) {
              let e = y(ec, { ...J, phase: "sending" }, ea.current)
              ;(ed.set(e), eg({ snapshot: e, waiting: ed.pending(ec) }))
            }
            eb(A)
            let n = !1
            try {
              n = await e(eo.signal)
            } catch {}
            ;(n && es.current?.notes === J.notes && (es.current = null),
              t?.(n),
              en.current === eo && (en.current = null),
              X((e) =>
                null == e || e.notes !== J.notes
                  ? e
                  : n
                    ? null
                    : { ...e, phase: eo.signal.aborted && null == e.editor ? "reviewing" : "failed" },
              ))
          }),
          (Q[56] = ei),
          (Q[57] = ed),
          (Q[58] = eo),
          (Q[59] = ec),
          (Q[60] = J),
          (Q[61] = eb),
          (Q[62] = $))
        : ($ = Q[62])
      let e_ = $,
        ek = ei ? J.editor : null
      Q[63] !== ek?.id || Q[64] !== J?.notes || Q[65] !== J?.notes.find
        ? ((B = J?.notes.find((e) => e.id === ek?.id)),
          (Q[63] = ek?.id),
          (Q[64] = J?.notes),
          (Q[65] = J?.notes.find),
          (Q[66] = B))
        : (B = Q[66])
      let eA = B,
        ej = ei && "failed" === J.phase && null == ee
      Q[67] !== n ||
      Q[68] !== ei ||
      Q[69] !== ev ||
      Q[70] !== ee ||
      Q[71] !== eS ||
      Q[72] !== ex ||
      Q[73] !== ek ||
      Q[74] !== K ||
      Q[75] !== ew ||
      Q[76] !== J ||
      Q[77] !== eC ||
      Q[78] !== eA ||
      Q[79] !== ej ||
      Q[80] !== e_ ||
      Q[81] !== ey ||
      Q[82] !== eb
        ? ((H = ei
            ? (0, a.jsxs)(a.Fragment, {
                children: [
                  !ee &&
                    (0, a.jsx)(h, {
                      comments: eS,
                      activeNoteId: eA?.id,
                      isEditing: null != ek,
                      isSending: "sending" === J.phase,
                      sendFailed: ej,
                      onOpenNote: (e) => eb((t) => ({ ...t, editor: t.notes.find((t) => t.id === e) ?? t.editor })),
                      onDiscard: (e) => (e?.discardChanges ? ev() : ey()),
                      onSend: () => {
                        n && K.length > 0 && null == J.editor && e_((e) => n.send(eS, e))
                      },
                    }),
                  null != ek &&
                    (0, a.jsx)(
                      p,
                      {
                        selection: ek.selections[0],
                        initialBody: ek.body ?? eA?.body ?? "",
                        commentComposer:
                          ee &&
                          ((e, t) =>
                            (0, a.jsx)(s.Z, {
                              mode: "create",
                              ...ee.composer(),
                              recipientMentionId: ek.threadId ?? ek.id,
                              value: e,
                              canAssignToChatGpt: ee.canAssign,
                              disabled: "sending" === J.phase,
                              onChange: (n) => {
                                ;("failed" === J.phase && n !== e && eb(w), t(n))
                              },
                              onCancel: ex,
                              onSubmit: (e) => {
                                let { body: t, assignedToChatGpt: n } = e
                                return (
                                  e_(() =>
                                    ee.submit({ id: ek.threadId ?? ek.id, body: t, targets: ek.selections.map(k) }, n),
                                  ),
                                  !1
                                )
                              },
                            })),
                        onBodyChange: (e) => {
                          ea.current = { id: ek.id, body: e }
                        },
                        onDismiss: ex,
                        onSave: eC,
                        onDelete: null == eA ? void 0 : () => ew(eA.id),
                      },
                      ek.id,
                    ),
                  (0, a.jsx)(l.G, { open: J.confirmDiscard, onKeepAnnotations: () => eb(_), onDiscard: ev }),
                ],
              })
            : null),
          (Q[67] = n),
          (Q[68] = ei),
          (Q[69] = ev),
          (Q[70] = ee),
          (Q[71] = eS),
          (Q[72] = ex),
          (Q[73] = ek),
          (Q[74] = K),
          (Q[75] = ew),
          (Q[76] = J),
          (Q[77] = eC),
          (Q[78] = eA),
          (Q[79] = ej),
          (Q[80] = e_),
          (Q[81] = ey),
          (Q[82] = eb),
          (Q[83] = H))
        : (H = Q[83])
      let eT = H,
        eR = ek?.selections[0]?.target,
        eE = J?.notes
      ;(Q[84] !== eR ? ((W = x(eR)), (Q[84] = eR), (Q[85] = W)) : (W = Q[85]),
        Q[86] !== ei || Q[87] !== eE
          ? ((G = ei ? (eE?.map(S) ?? []) : []), (Q[86] = ei), (Q[87] = eE), (Q[88] = G))
          : (G = Q[88]),
        Q[89] !== ei || Q[90] !== W || Q[91] !== G
          ? ((Y = { dashboardAnnotateMode: ei, dashboardAnnotationTarget: W, dashboardAnnotationMarkers: G }),
            (Q[89] = ei),
            (Q[90] = W),
            (Q[91] = G),
            (Q[92] = Y))
          : (Y = Q[92]))
      let eD = Y,
        eP = null != ef,
        eM = el || (null != ef && !eh),
        eO = null != ee
      return (
        Q[93] !== ei ||
        Q[94] !== ev ||
        Q[95] !== eD ||
        Q[96] !== eI ||
        Q[97] !== eT ||
        Q[98] !== ej ||
        Q[99] !== eP ||
        Q[100] !== eM ||
        Q[101] !== eO ||
        Q[102] !== ey
          ? ((Z = {
              active: ei,
              waiting: eP,
              hasWork: eM,
              sendFailed: ej,
              commentMode: eO,
              toggle: ey,
              close: ev,
              onSelect: eI,
              overlay: eT,
              documentState: eD,
            }),
            (Q[93] = ei),
            (Q[94] = ev),
            (Q[95] = eD),
            (Q[96] = eI),
            (Q[97] = eT),
            (Q[98] = ej),
            (Q[99] = eP),
            (Q[100] = eM),
            (Q[101] = eO),
            (Q[102] = ey),
            (Q[103] = Z))
          : (Z = Q[103]),
        Z
      )
    }
    function S(e, t) {
      return { ordinal: t + 1, target: x(e.selections[0]?.target) }
    }
    function _(e) {
      return { ...e, confirmDiscard: !1 }
    }
    function k(e) {
      let { target: t } = e
      return t
    }
    function A(e) {
      return { ...e, phase: "sending" }
    }
    function j(e) {
      let { id: t, body: n, selections: a } = e
      return { id: t, body: n, targets: a.map(T) }
    }
    function T(e) {
      return e.target
    }
    function R(e) {
      return { ...e, editor: null }
    }
    function E(e) {
      return { ...e, confirmDiscard: !0 }
    }
    function D(e) {
      return null == e || null != e.controller ? e : { ...e, controller: new AbortController() }
    }
    n("G5p6")
  },
  bOqi(e, t, n) {
    let a
    var r = n("tQ31"),
      o = n.n(r),
      i = n("LPKZ"),
      l = n.n(i),
      s = n("Bl5Q"),
      d = n("zKw6"),
      c = n.n(d),
      u = n("tAfg"),
      p = n("PgGO"),
      g = n("j6Ud"),
      m = n("g9uC"),
      f = n("WF9u"),
      h = n("fEwQ"),
      v = n("eShZ"),
      b = n("Uw5N"),
      y = n("tnCl"),
      I = n("yRUQ"),
      x = n("IYQY")
    let w = (0, f.bL)(u.AQ)
    async function C(e) {
      return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", e)), (e) =>
        e.toString(16).padStart(2, "0"),
      ).join("")
    }
    async function S(e, t, n, a) {
      try {
        return await e({ pageId: t, fileId: n, maxBytes: I._b, signal: a })
      } catch (e) {
        if ((a.throwIfAborted(), e instanceof v.FetchError && 404 === e.status)) return
        if (e instanceof g.m) return null
        throw e
      }
    }
    n.d(
      t,
      {},
      {
        readDashboardAttachments: async function e(t, n, r, i, d) {
          let { pageId: f, fileId: v, files: _, frameKey: k } = t,
            A = new AbortController(),
            j = AbortSignal.any([n, A.signal]),
            T = new Set([v]),
            R = new Map(),
            E = [],
            D = !1,
            P = () => {
              D || j.aborted || ((D = !0), r?.(null))
            },
            M = async (e) => {
              e.invalidated.aborted ? P() : e.invalidated.addEventListener("abort", P, { once: !0, signal: j })
              try {
                ;(await e.complete) || P()
              } catch (e) {
                ;(P(), A.abort(e))
              }
            },
            O = (e) => {
              T.add(e)
              let t = R.get(e)
              null != t && (R.delete(e), E.push(M(t)))
            },
            q = (0, h.o)(8),
            U = async (e) => {
              if (t.cacheOnly) {
                let { preloaded: n, expectedIdentity: a } = t,
                  r = n && a && (await (0, b.h7)(n, a, f, e.fileId))
                if ((e.signal.throwIfAborted(), null == r || "number" != typeof e.maxBytes || r.size > e.maxBytes))
                  throw Error("Missing cached Dashboard input")
                return r
              }
              return (0, m.E)({
                read: () =>
                  (0, b.fl)(
                    { ...e, expectedIdentity: t.expectedIdentity },
                    t.preloaded,
                    null == r
                      ? void 0
                      : (t) => {
                          T.has(e.fileId) ? E.push(M(t)) : (t.complete.catch(l()), R.set(e.fileId, t))
                        },
                    q,
                  ),
                onProcessing: l(),
                signal: e.signal,
              })
            }
          try {
            var N, F
            let e,
              m,
              b,
              T,
              P,
              M,
              q,
              V,
              K = t.snapshotSettings,
              z = (0, h.o)(8),
              $ = (e, t = j) => U({ pageId: f, fileId: e, maxBytes: p.YN, signal: t }),
              B = new Map(),
              H = new Map(),
              W = null != k && k === a?.frameKey ? a : void 0,
              G = new AbortController(),
              Y = !1,
              Z = U({
                pageId: f,
                fileId: v,
                maxBytes: u.AQ,
                signal: j,
                onChunk:
                  ((N = L),
                  (F = (e, a) =>
                    !(null == d || (null != t.preloaded && Object.values(a).some((e) => "file" === e.type))) &&
                    d(e, a, n)),
                  (m = new TextDecoder("utf-8", { fatal: !0 })),
                  (b = ""),
                  (T = !1),
                  (P = 0),
                  (M = 4096),
                  (t) => {
                    if (!T) {
                      if (((b += m.decode(t, { stream: !0 })), null == e)) {
                        let t = "\x3c!-- vis-bindings\n"
                        if (!t.startsWith(b) && !b.startsWith(t)) {
                          T = !0
                          return
                        }
                        let n = b.indexOf("\n--\x3e\n", t.length)
                        if (n < 0) return
                        let a = (0, p.HO)(b.slice(0, n + 5), "dashboard")
                        if ("ready" !== a.state) {
                          T = !0
                          return
                        }
                        N((e = a.bindings))
                      }
                      ;(0 === P || b.length - P >= M) &&
                        (0 !== P && (M = Math.min(2 * M, 65536)), (P = b.length), (T = !1 === F(b, e)))
                    }
                  }),
              })
            if (null != W) {
              let e = AbortSignal.any([j, G.signal])
              for (let t of W.names) {
                let n = _[t]
                if (null == n || n === v || B.has(n)) continue
                let a = z(() => $(n, e), e)
                ;(a.catch(l()), B.set(n, a))
              }
            }
            function L(e) {
              for (let t of ((Y = !0), i?.(e, n), null == W ? Object.values(e) : [])) {
                if ("file" !== t.type) continue
                let e = t.path.slice(2),
                  n = "index.html" === e ? void 0 : _[e]
                if (null == n || B.has(n) || H.has(n)) continue
                let a = z(() => $(n), j)
                ;(a.catch(l()), B.set(n, a))
              }
            }
            if (K?.enabled && K.pageId === f) {
              let e = new Set(Object.values(_))
              for (let t of (K.published?.fileIds ?? []).slice(0, 2)) {
                if (t === v || e.has(t)) continue
                O(t)
                let n = z(() => S(U, f, t, j), j)
                ;(n.catch(l()), H.set(t, n))
              }
            }
            let Q = await (await Z).arrayBuffer(),
              J = w.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(Q)),
              X = (0, p.HO)(J, "dashboard")
            if ("invalid" === X.state) throw Error("Invalid dashboard data bindings")
            let ee = "ready" === X.state ? (0, y.JU)(v, X.bindings, t.queryReferences) : void 0
            "ready" === X.state &&
              (Y
                ? (null != ee || Object.values(X.bindings).some((e) => "tool" === e.type && null != e.connector)) &&
                  i?.(X.bindings, n)
                : L(X.bindings))
            let et = "ready" === X.state && Object.values(X.bindings).some((e) => "tool" === e.type),
              en =
                globalThis.crypto?.subtle != null && (null != k || et || t.includeRendererRevision)
                  ? await C(new Uint8Array(Q))
                  : void 0,
              ea = (et || t.includeRendererRevision) && null != en
            ;(null != W &&
              W.htmlDigest !== en &&
              (G.abort(), await Promise.allSettled(B.values()), B.clear(), R.clear()),
              j.throwIfAborted())
            let er = new Map(),
              eo = new Map()
            if ("ready" === X.state)
              for (let e of Object.values(X.bindings)) {
                if ("file" !== e.type) continue
                let t = e.path.slice(2)
                if (!Object.hasOwn(_, t) || "index.html" === t) throw Error("This dashboard input is missing")
                let n = _[t]
                ;(O(n), er.set(t, n), eo.set(n, (eo.get(n) ?? 0) + 1))
              }
            let ei = 0,
              el = (e) => {
                let t = eo.get(e),
                  n = H.get(e) ?? B.get(e)
                H.delete(e)
                let a = async () => {
                  try {
                    if (null == t) return (O(e), await (n ?? S(U, f, e, j)))
                    let a = await (n ?? $(e))
                    if (null == a) return a
                    if ((ei += a.size * t) > 0x1000000) throw new g.m(ei)
                    return a
                  } catch (e) {
                    throw (A.abort(e), e)
                  }
                }
                return null == n ? z(a, j) : a()
              },
              es = o()(el),
              ed = o()((e, t) => C(t)),
              ec = Array.from(er, ([e, t]) => ({ name: e, id: t, read: es(t) })),
              eu = JSON.stringify([f, v, ...Array.from(er).sort(([e], [t]) => e.localeCompare(t))]),
              ep = new Map(Array.from(er.keys(), (e) => [e, null])),
              eg = er.size,
              em = () => {
                !D &&
                  eg > 0 &&
                  null != q &&
                  null != r &&
                  (j.throwIfAborted(),
                  r({
                    bindings: "ready" === X.state ? X.bindings : void 0,
                    keplerRuns: ee,
                    artifactVersion: et && ea ? null : void 0,
                    rendererRevision: t.includeRendererRevision && !et ? null : void 0,
                    html: J,
                    sourceKey: eu,
                    files: new Map(ep),
                    ...q,
                  }))
              },
              ef = (async function ({ pageId: e }, t, n, a, r) {
                let o = { snapshotSettings: t ?? null, snapshotControlConflict: null == t, managedSnapshotFiles: {} }
                if (!t?.enabled || t.pageId !== e || null == t.published) return o
                let i = t.published,
                  l = await (0, s.Ay)(
                    i.fileIds,
                    async (o) => {
                      let i = await r(o),
                        l = null == i ? null : await (0, I.nn)(i, e)
                      if ((a.throwIfAborted(), null == l || l.generation !== t.generation)) return null
                      let s = n[l.name],
                        d = s?.type === "tool" && null == s.keplerRequestId && (0, I.RP)(l, t.generation, s)
                      return { id: o, name: l.name, query: d ? l : null }
                    },
                    { concurrency: 2, signal: a },
                  ),
                  d = new Set(),
                  c = new Set()
                for (let e of l) null != e && (d.has(e.name) && c.add(e.name), d.add(e.name))
                let u = l.filter((e) => null != e).filter((e) => !c.has(e.name))
                o.managedSnapshotFiles = Object.fromEntries(u.map(({ id: e, name: t }) => [(0, I.VI)(t), e]))
                let p = u.flatMap(({ id: e, query: t }) => (null == t ? [] : [{ id: e, query: t }]))
                return (
                  p.length > 0 &&
                    ((o.publication = {
                      ...i,
                      resultTimes: p
                        .filter(({ query: e }) => null != e.value)
                        .map(({ query: { name: e, value: t, fetchedAt: a } }) => ({
                          name: e,
                          capturedAt: a,
                          asOf: (0, x.gS)(n[e]) ? (0, x.Z8)(t) : a,
                        })),
                    }),
                    (o.pageSnapshot = {
                      id: JSON.stringify([i.publicationId, ...p.map(({ id: e }) => e)]),
                      results: Object.fromEntries(p.map(({ query: e }) => [e.name, e.value])),
                    })),
                  o
                )
              })(t, K, "ready" === X.state ? X.bindings : {}, j, (e) => (eo.has(e) ? es(e) : el(e))).then(
                (e) => ((K?.enabled && null != K.published) || ((q = e), em()), e),
              ),
              [eh, ev] = await Promise.all([
                ef,
                Promise.all(
                  ec.map(async ({ name: e, id: t, read: n }) => {
                    let a = await n
                    if (null == a) throw Error("This dashboard input is missing")
                    if (await (0, I.g1)(a)) return (ep.delete(e), eg--, em(), [e])
                    let r = new Uint8Array(await a.arrayBuffer())
                    j.throwIfAborted()
                    let o = a.type || "application/octet-stream"
                    return (
                      ep.set(e, { type: "file", name: c().posix.basename(e), mimeType: o, bytes: r }),
                      eg--,
                      em(),
                      [e, o, ea ? await ed(t, r) : void 0]
                    )
                  }),
                ),
              ])
            j.throwIfAborted()
            let eb = ea
              ? await C(
                  new TextEncoder().encode(
                    JSON.stringify([
                      v,
                      en,
                      Object.entries(_).sort(([e], [t]) => e.localeCompare(t)),
                      ev,
                      eh.pageSnapshot?.id,
                      ...(null != ee ? [ee.requestIds] : []),
                    ]),
                  ),
                )
              : void 0
            if (
              (j.throwIfAborted(),
              null != k && null != en && (a = { frameKey: k, htmlDigest: en, names: [...ep.keys()].slice(0, 7) }),
              t.includeRendererRevision &&
                null != eb &&
                ("ready" !== X.state ||
                  Object.entries(X.bindings).every(
                    ([e, t]) =>
                      ("file" === t.type && ep.has(t.path.slice(2))) ||
                      "json" === t.type ||
                      ("tool" === t.type && Object.hasOwn(eh.pageSnapshot?.results ?? {}, e)),
                  )) &&
                ((V = eb), null != eh.pageSnapshot))
            ) {
              let e = (e) => C(new TextEncoder().encode(JSON.stringify(e))),
                t = await (0, s.Ay)(Object.entries(eh.pageSnapshot.results), async ([t, n]) => [t, await e(n)], {
                  concurrency: 1,
                  signal: j,
                })
              V = await e([eb, t])
            }
            j.throwIfAborted()
            let ey = {
              bindings: "ready" === X.state ? X.bindings : void 0,
              keplerRuns: ee,
              html: J,
              sourceKey: eu,
              files: ep,
              ...eh,
              artifactVersion: et ? eb : void 0,
              rendererRevision: V,
            }
            if (
              (E.length > 0 &&
                (D || r?.({ ...ey, artifactVersion: null, previewArtifact: ey.artifactVersion }),
                await Promise.all(E),
                j.throwIfAborted()),
              !D)
            )
              return ey
          } catch (e) {
            if (t.cacheOnly || null == t.preloaded || !(e instanceof DOMException) || "NotFoundError" !== e.name)
              throw e
            ;(j.throwIfAborted(), P())
          } finally {
            A.abort()
          }
          return e({ ...t, preloaded: void 0 }, n, void 0, i)
        },
      },
    )
  },
  QAkT(e, t, n) {
    var a = n("ASxG"),
      r = n("YQ0J"),
      o = n("MkGp")
    let i = a.k5n(o.P5),
      l = a.rej({
        text: a.YjP(),
        bold: a.euz(!0).optional(),
        italic: a.euz(!0).optional(),
        code: a.euz(!0).optional(),
      }),
      s = a.rej({ id: a.YjP().max(32), runs: a.YOg(l).refine(o.kr), tag: i.optional() }),
      d = a.rej({
        blocks: a
          .YOg(
            s.extend({
              id: a.Uy$(["prose-", a.uRe()]),
              view: a.YjP().max(16384),
              minSpan: a.euz(12).optional(),
              tag: i,
            }),
          )
          .min(1)
          .max(1024),
        layout: r._,
      }),
      c = a.rej({ edits: a.YOg(s).max(1024).nullable(), additions: d.optional() }),
      u = a.KCZ([c.extend({ session: a.uRe(), request: a.uRe() }), a.rej({ session: a.uRe(), error: a.euz(!0) })])
    n.d(t, {}, { Q3: u, bE: d, fU: s })
  },
  tnCl(e, t, n) {
    var a = n("LMwm"),
      r = n("hAXn"),
      o = n("zfFc"),
      i = n.n(o),
      l = n("ASxG"),
      s = n("NlUQ"),
      d = n("cMQ6")
    let c = l.g1P(l.YjP().regex(/^[0-9a-f]{64}$/u), l.YjP().regex(/^[A-Za-z0-9_-]{1,128}$/u)).refine((e) => {
      let t = Object.keys(e).length
      return t >= 1 && t <= 8
    })
    n.d(
      t,
      {},
      {
        JU: function (e, t, n) {
          if (null == n) return
          let o = { sourceFileId: e, references: {}, queryHashes: {}, requestIds: {} }
          for (let [e, i] of Object.entries(t)) {
            if ("tool" !== i.type) continue
            let t = (function e(t) {
                if (Array.isArray(t)) return `[${t.map(e).join(",")}]`
                if (null != t && "object" == typeof t) {
                  let n = Object.keys(t)
                    .sort()
                    .map((n) => `${JSON.stringify(n)}:${e(t[n] ?? null)}`)
                  return `{${n.join(",")}}`
                }
                return JSON.stringify(t)
              })([e, i.tool, i.connector ?? null, i.arguments]),
              l = (0, r.My)((0, a.sc)(new TextEncoder().encode(t))),
              s = n[l]
            null != s &&
              ((o.references[l] = s),
              "kepler_submit_trino_query" === (0, d.CD)(i) &&
                ((i.keplerRequestId = s), (o.queryHashes[e] = l), (o.requestIds[e] = s)))
          }
          return Object.keys(o.requestIds).length > 0 ? o : void 0
        },
        WZ: function (e, t, n = e.references) {
          let a = i()(n, Object.keys(e.references))
          for (let [n, r] of Object.entries(t)) a[e.queryHashes[n]] = s.Bm.parse(r)
          return c.parse(a)
        },
        oY: function (e) {
          if (1 === e.namespace_properties_schema_version)
            return c.safeParse(e.namespace_properties?.dashboard_query_references).data
        },
      },
    )
  },
  qili(e, t, n) {
    n.d(t, {
      XG: () => ed,
      dashboardPageSession$: () => ei,
      M6: () => eo,
      dashboardPreviewIntent$: () => el,
      h5: () => ec,
      retainDashboardNavigationSession: () => es,
    })
    var a = n("yi0u"),
      r = n("X1ug"),
      o = n("bees"),
      i = n("DT7Z"),
      l = n("hXDn"),
      s = n("tjA4"),
      d = n.n(s),
      c = n("SZCv"),
      u = n.n(c),
      p = n("LPKZ"),
      g = n.n(p),
      m = n("fo2r"),
      f = n("meUz"),
      h = n("oNJZ"),
      v = n("SPnB"),
      b = n("CWeU"),
      y = n("NRR1"),
      I = n("QvyM"),
      x = n("KzGX"),
      w = n("e1xH"),
      C = n("Jnts"),
      S = n("H0pn"),
      _ = n("j9Tf"),
      k = n("oPCO"),
      A = n("PsUD"),
      j = n("DcHB")
    n("Ff8r")
    var T = n("aons"),
      R = n("TqZA"),
      E = n("jl12"),
      D = n("JGY2"),
      P = n("hlkZ"),
      M = n("rEpj"),
      O = n("GaA7"),
      q = n("OWtl")
    n("G5p6")
    var U = n("Eq25"),
      N = n("kK7d"),
      F = n("ZRhf"),
      L = n("rzjV"),
      V = n("g5sz"),
      K = n("eShZ"),
      z = n("Uw5N"),
      $ = n("wKT5"),
      B = n("tnCl"),
      H = n("nNN1"),
      W = n("usc9"),
      G = n("tAfg")
    async function Y(e, t, n, a) {
      await N.CodexRequest.safeDelete("/files/library/files/{library_file_id}", {
        parameters: { path: { library_file_id: t }, query: { page_id: e } },
        expectedIdentity: n,
        signal: a,
        expectedErrorStatuses: [403, 404],
      })
    }
    var Z = n("yRUQ")
    async function Q({
      page: e,
      command: t,
      referenceUpdate: n,
      expectedIdentity: a,
      writerId: r,
      assertWritable: o,
      signal: i,
    }) {
      o()
      let l = n && {
        source_file_id: n.runs.sourceFileId,
        observed_sequence: n.sequence,
        references: (0, B.WZ)(n.runs, n.updates, (0, B.oY)(e)),
      }
      try {
        return await N.CodexRequest.safePatch("/pages/{page_id}/namespace-properties", {
          parameters: { path: { page_id: e.page_id } },
          requestBody: {
            namespace_properties_schema_version: 1,
            expected_namespace_properties_revision: e.namespace_properties_revision ?? 0,
            set: { ...(t && { dashboard_snapshot: t }), ...(l && { dashboard_query_references: l }) },
          },
          expectedIdentity: a,
          assertRequestCurrent: o,
          signal: i,
          retry: "never",
          expectedErrorStatuses: [409],
        })
      } catch (s) {
        if (
          s instanceof K.FetchError &&
          s.status === s.responseStatus &&
          [400, 401, 403, 404, 409, 422].includes(s.status)
        )
          throw s
        i.throwIfAborted()
        let { metadata: n } = await N.CodexRequest.safeGet("/pages/{page_id}", {
          parameters: { path: { page_id: e.page_id }, query: { include_content: !1 } },
          expectedIdentity: a,
          signal: i,
        })
        if (null == t) {
          if (null != l && n.current_sequence === l.observed_sequence && u()((0, B.oY)(n), l.references)) return n
          throw s
        }
        let o = (0, Z.XZ)(n)
        if (null != o) {
          if ("set_enabled" === t.op && o.enabled === t.enabled) return n
          let e = "begin" === t.op ? o.pending : o.published
          if (
            "set_enabled" !== t.op &&
            o.enabled &&
            o.generation === t.generation &&
            null != e &&
            e.publicationId === t.publication_id &&
            e.writerId === r &&
            ("publish" !== t.op ||
              (null != o.published && JSON.stringify(o.published.fileIds) === JSON.stringify(t.file_ids)))
          )
            return n
        }
        throw s
      }
    }
    let J = { status: "loading" },
      X = { status: "unavailable" },
      ee = (0, m.i1)(
        q.u,
        ({ pageId: e, intent: t }, { get: n }) => {
          let a = n(y.DO),
            r = n(v.chatGptAuthenticatedUserId$),
            o = n(y.$M),
            i = n(y.jv),
            l = n(w.ZR, e),
            s = n(b.EE)
          return a && r && o
            ? Object.freeze({
                pageId: e,
                intent: "write" === t && !l && n($.IN) ? "write" : "read",
                accountId: a,
                userId: r,
                requestUserId: o,
                accountUserId: i,
                membershipGeneration: s,
                backendPreview: (0, W.jD)(n),
                viewOnly: l,
              })
            : null
        },
        { autoDispose: !0, isEqual: u() },
      ),
      et = (0, m.A4)(
        q.u,
        (e) => new AbortController(),
        (e, { get: t, scope: n, set: a }) => {
          let r = new AbortController()
          u()(t(ee, { pageId: e.pageId, intent: e.intent }), e) || r.abort()
          let o = en(n, e.accountId, e.pageId, () => er(e, r))
          return (
            a(r),
            () => {
              ;(o(), r.abort())
            }
          )
        },
        { autoDispose: !0 },
      )
    function en(e, t, n, a) {
      return (0, D.Xw)((r, o, i, l, s) => {
        s?.definitive !== !1 &&
          o === t &&
          i === n &&
          (r.chain.get(q.u.id) ?? r.node) === (e.chain.get(q.u.id) ?? e.node) &&
          a(l)
      })
    }
    function ea(e) {
      return (0, l.sha256)(JSON.stringify({ ...e, membershipGeneration: void 0 }))
    }
    function er(e, t) {
      t.abort()
      let n = ea(e) + ":"
      ;(0, L.pI)((e, t) => t.startsWith(n))
    }
    let eo = (0, m.A4)(
        q.u,
        (e) => J,
        (e, { scope: t, set: l }) =>
          (function ({
            scope: e,
            pageId: t,
            identity: l,
            accountUserId: s,
            ownerKey: c,
            intent: p,
            takeOpening: m,
            onState: v,
          }) {
            let w,
              T,
              E,
              D,
              q,
              L,
              $,
              J,
              ei,
              el,
              es,
              ed,
              ec,
              eh,
              ev,
              eb,
              ey,
              eI,
              ex,
              ew,
              eC,
              eS = (0, y.hI)(e, l.accountId, l.userId, s, l.requestUserId),
              e_ = new AbortController(),
              ek =
                null == c
                  ? g()
                  : e.watch(({ get: e }) => {
                      let n = e(ee, { pageId: t, intent: p })
                      u()(n, c) || e_.abort()
                    }),
              eA = AbortSignal.any([eS.signal, e_.signal]),
              ej = new AbortController(),
              eT = AbortSignal.any([eA, ej.signal]),
              eR = new AbortController(),
              eE =
                null == c
                  ? void 0
                  : ((ew = (ex = () => e.watch(({ get: e }) => e(et, c)))()),
                    (eC = e.get(et, c)),
                    { cacheKey: ea(c), signal: eC.signal, retain: ex, release: ew, revoke: () => er(c, eC) }),
              eD = {
                pageId: t,
                accountUserId: s,
                signal: AbortSignal.any([eT, eR.signal]),
                resultOwner: eE,
                retainOwner: () => (null == c ? g() : e.watch(({ get: e }) => e(eo, c))),
              },
              eP = e.get(A.pN) ? (0, F.Hl)(eD) : void 0,
              eM = { accountId: l.accountId, userId: l.requestUserId },
              eO = new R.p({ appScope: e, pageId: t, signal: eT, expectedIdentity: eM }),
              eq = `/api/pages/${encodeURIComponent(t)}`,
              eU = null,
              eN = null,
              eF = (0, U.x)(ef),
              eL = null,
              eV = !1,
              eK = !1,
              ez = null,
              e$ = new Map(),
              eB = 0,
              eH = (0, W.jD)(e.get),
              eW = (0, z.wl)(JSON.stringify([eH, l.accountId, l.userId, l.requestUserId, s, t]), eD.signal),
              eG = !1,
              eY = null,
              eZ = !1,
              eQ = -1,
              eJ = -1,
              eX = -1
            function e1() {
              var e
              let t
              if (
                ez?.phase !== "ready" ||
                eV ||
                0 !== ez.pendingCount ||
                ez.documentRevoked ||
                null == eU ||
                null == eN
              )
                return
              let n = ez.canonicalSequence,
                r = ed
              if (r?.sequence === n && r.content === eN) return
              let o = ((e = eU), (t = d()(a.pLo, e)), { fields: ep(e), title: "string" == typeof t ? t : void 0 })
              ;((function (e, t, n) {
                if (e?.sequence === t) {
                  u()(e.snapshot, n) || ((ec = void 0), (eh = void 0))
                  return
                }
                if (e?.sequence === t - 1 && u()(e.snapshot, n)) {
                  ev = void 0
                  return
                }
                let a = ev?.receipt.committedSequence === t,
                  r =
                    e?.sequence === t - 1 && null != e.content.source && tt()
                      ? (function (e, t, n, a) {
                          if (null == a) return { undo: [...(e?.undo ?? []), t].slice(-50), redo: [] }
                          if (null == e || !u()(e[a].at(-1), n)) return
                          let { undo: r, redo: o } = e
                          return "undo" === a
                            ? { undo: r.slice(0, -1), redo: [...o, t] }
                            : { undo: [...r, t], redo: o.slice(0, -1) }
                        })(ec, e.snapshot, n, a ? ev?.direction : void 0)
                      : void 0
                ;((eh = a || !r ? void 0 : { sequence: t, steps: r }), (ec = a || t === eQ ? r : void 0), (ev = void 0))
              })(r, n, o),
                (ed = { sequence: n, content: eN, snapshot: o }),
                eW.save({ sequence: n, content: eN }))
            }
            function e0(e) {
              null != s && ((eQ = Math.max(eQ, e)), eh?.sequence === e && ec !== eh.steps && ((ec = eh.steps), tc()))
            }
            function e2() {
              if (null == ec || null == ed || !tt()) return
              let { sequence: e } = ed
              return ta() ||
                null != D ||
                ez?.pendingCount !== 0 ||
                eJ > e ||
                ez.canonicalSequence !== e ||
                ed.content !== eN
                ? {}
                : {
                    undo: ec.undo.length ? () => e3(e, "undo") : void 0,
                    redo: ec.redo.length ? () => e3(e, "redo") : void 0,
                  }
            }
            async function e3(n, r) {
              null != L && ed?.sequence === n && (await ty().catch(g()))
              let o = ec?.[r].at(-1)
              if (null == o || ed?.sequence !== n || null != L || e2()?.[r] == null) return !1
              let i = o.title !== ed.snapshot.title
              return (
                !!(await tT(
                  (e) =>
                    e.transact(() => {
                      ;(eg(e, o.fields), i && null != o.title && (0, a.rTr)(e, o.title))
                    }),
                  { direction: r },
                )) &&
                !!u()(ed?.snapshot, o) &&
                (i && null != o.title && (0, P.hv)(e, t, o.title, ed.sequence), !0)
              )
            }
            function e4() {
              eb = void 0
              let e = new AbortController(),
                n = AbortSignal.any([eD.signal, e.signal])
              return { signal: n, preloaded: (0, z.HC)(eM, t, n), abort: () => e.abort() }
            }
            let e5 = e4()
            eW.initial
              .then(async (a) => {
                let r = e5
                if (
                  eZ ||
                  a?.content.source == null ||
                  null == r ||
                  !(await (0, z.EG)(r.preloaded, eM, t, a.content.source.fileId)) ||
                  eZ ||
                  eW.signal.aborted ||
                  r.signal.aborted ||
                  ((J = a), tc(), null != eP || !e.get(A.pN) || !(0, F.oA)(eD))
                )
                  return
                let [{ readDashboardAttachments: o }, { hasDashboardPreviewGrant: i }] = await Promise.all([
                    n.e(812507).then(() => n("bOqi")),
                    n.e(721239).then(() => n("VNwC")),
                  ]),
                  l = await o(
                    {
                      expectedIdentity: eM,
                      pageId: t,
                      fileId: a.content.source.fileId,
                      files: a.content.files ?? {},
                      preloaded: r.preloaded,
                      cacheOnly: !0,
                    },
                    r.signal,
                  ),
                  s = l.artifactVersion
                !eZ &&
                  !eW.signal.aborted &&
                  !r.signal.aborted &&
                  (eJ < 0 || eJ === a.sequence) &&
                  eY?.published == null &&
                  null != s &&
                  Object.entries(l.bindings ?? {}).some(([e, t]) => {
                    if ("tool" !== t.type) return !1
                    let n = (0, F.WW)(eD, s, e)
                    return null != n && !!i(e, n.key) && (n.load().catch(g()), !0)
                  }) &&
                  ((eP = { ...a, attachments: l }), tc())
              })
              .catch(g())
            let e6 = null,
              e7 = { ownerKey: c, ownerSignal: eT, retainVisibleView: () => e6?.retainVisibleView() ?? g() },
              e8 = (0, _.G)({
                documentType: "dashboard",
                pageId: t,
                get log() {
                  return null
                },
                getSession: () => tv,
              })
            function e9() {
              try {
                ;((eN = null == eU || (0, x.JB)(eU) ? null : (0, r.qE)(eU)), (w = null == eU ? void 0 : (0, a.xu4)(eU)))
              } catch {
                eN = null
              }
              tc()
            }
            function te() {
              return (
                !eT.aborted &&
                "write" === p &&
                eL?.access.can_write === !0 &&
                !eL.view_only &&
                ez?.phase === "ready" &&
                "write" === ez.scope &&
                ez.canEdit &&
                !ez.documentRevoked
              )
            }
            function tt() {
              return te() && eN?.source != null
            }
            function tn() {
              return (
                !eT.aborted &&
                !!eL &&
                !eL.view_only &&
                (eL.access.can_comment || eL.access.can_write) &&
                !!ez?.canComment &&
                !ez.documentRevoked &&
                null != ez.viewer
              )
            }
            function ta() {
              return e$.has("content") || (e$.has("comment") && ez?.canComment === !0)
            }
            function tr() {
              return (
                tt() &&
                eL?.page_id === t &&
                "dashboard" === eL.document_type &&
                !eL.view_only &&
                eL.access.can_write &&
                (0, k.U)(eL) &&
                (eL.file_upload_page_id ?? t) === t &&
                ("personal" !== eL.drive_scope || (eL.file_upload_page_id === t && null != eL.library_container_id))
              )
            }
            function to() {
              return !eT.aborted && e6?.hasConsumers === !1 && ti()
            }
            function ti() {
              return 0 === e$.size && null == D && tv.canReleaseRetainedState()
            }
            function tl() {
              null != e5 &&
                null == eb &&
                (eb = (0, V.d)(e, {
                  disclosureOnly: !(0, F.oA)(eD),
                  hostId: "local",
                  signal: e5.signal,
                  isCurrent: () => "visible" === document.visibilityState,
                }))
            }
            function ts(e, n, a, r, o) {
              if (tp && null != e5 && !e5.signal.aborted && null != e && "visible" === document.visibilityState) {
                tp = !1
                let { preloaded: i, signal: l } = e5,
                  s = a?.published?.fileIds,
                  d =
                    null != s &&
                    !s.includes(e) &&
                    null != o &&
                    Object.keys(o).length === s.length &&
                    s.every((e) => "string" == typeof o[e])
                ;((ey = {
                  sequence: n,
                  fileId: e,
                  snapshotSettings: a,
                  assets: { signal: l, preloaded: (0, z.mv)(i, eM, t, e, l, r, d ? o : void 0) },
                }),
                  a?.published == null && tl())
              }
            }
            function td(e, t) {
              let n = e.source?.fileId
              return (
                ts(n, t, eY),
                (ey?.sequence !== t || ey.fileId !== n) && (ey = void 0),
                {
                  identity: l,
                  admission: eD,
                  content: e,
                  snapshotSettings: eY,
                  retiredPublication: eG,
                  initialResolver: eb,
                  queryReferences: el,
                  personalRefresh: es,
                  viewAssets: ey?.assets ?? e5,
                  reopen:
                    eP?.sequence === t &&
                    eP.content.source?.fileId === n &&
                    u()(eP.content.files, e.files) &&
                    ((null == el && null == eP.attachments.keplerRuns) ||
                      eP.attachments.snapshotSettings?.revision === eY?.revision) &&
                    u()(eP.attachments.snapshotSettings?.published ?? null, eY?.published ?? null)
                      ? eP
                      : void 0,
                }
              )
            }
            function tc() {
              if (ez?.phase === "ready" && null != T) {
                let e = ez.canonicalSequence < T
                ;((T = void 0),
                  e &&
                    ((eV = !0),
                    queueMicrotask(() => {
                      eD.signal.aborted || tv.reconnect().catch(tM)
                    })))
              }
              if (
                ((ez?.documentRevoked || ez?.phase === "closed") && eR.abort(),
                eT.aborted || ez?.documentRevoked || ez?.phase === "closed" || ez?.phase === "error")
              )
                return void v(X)
              !(function () {
                if (!ey?.assets.preloaded.snapshots) return
                let e = ei,
                  t = ez?.phase !== "ready" || eV ? void 0 : ez.canonicalSequence,
                  n = null != t && (t !== ey.sequence || (null != e && !u()(eN, e.content)))
                ;(null != t && (ei = void 0),
                  !(!n && !eG && eJ <= ey.sequence && u()(eY, ey.snapshotSettings)) &&
                    ((eG = !0),
                    (ei = void 0),
                    (ey = void 0),
                    e5?.abort(),
                    ((e5 = e4()).preloaded.read = () => Promise.resolve(void 0)),
                    n && e && ((eV = !0), th(t))))
              })()
              let n = null == eU || null == eN ? void 0 : { bytes: eB, canEvict: to(), canEvictNow: to }
              if (ez?.phase !== "ready" || eV) {
                let a = ei ?? (ez?.phase === "syncing" && e.get(A.pN) && !eW.signal.aborted ? J : void 0)
                if (
                  !eV &&
                  a?.content.source != null &&
                  null != eL &&
                  (0, H.g)(eL, t) &&
                  !eL.capabilities_pending &&
                  eL.access.can_read &&
                  eL.current_sequence === a.sequence &&
                  eJ === a.sequence
                )
                  return void v({
                    ...e7,
                    status: "preview",
                    hasDifferentCreator: null != s && eL.creator_account_user_id !== s,
                    sequence: a.sequence,
                    pendingWrite: "write" === p && ez?.scope !== "read" && eL.access.can_write && !eL.view_only,
                    ...td(a.content, a.sequence),
                  })
                if (
                  (!eZ || eV) &&
                  null != eP &&
                  (ez?.phase !== "ready" || ez.canonicalSequence === eP.sequence) &&
                  (eJ < 0 || eJ === eP.sequence) &&
                  !eE?.signal.aborted
                ) {
                  ;(eP.attachments.snapshotSettings?.published == null && tl(),
                    v({
                      ...e7,
                      status: "preview",
                      identity: l,
                      admission: eD,
                      initialResolver: eb,
                      reopen: eP,
                      content: eP.content,
                      sequence: eP.sequence,
                      pendingWrite: !1,
                      snapshotSettings: eP.attachments.snapshotSettings,
                    }))
                  return
                }
                v({ ...e7, status: "loading", retention: n })
              } else
                null == eU || null == eN
                  ? v(X)
                  : v({
                      ...e7,
                      status: "ready",
                      sequence: ez.canonicalSequence,
                      retention: n,
                      ...td(eN, ez.canonicalSequence),
                      creatorRevision:
                        void 0 !== E && eL?.owner_workspace_id === E && null != s && eL.creator_account_user_id === s
                          ? {
                              workspaceId: eL.owner_workspace_id,
                              accountUserId: eL.creator_account_user_id,
                              sequence: ez.canonicalSequence,
                            }
                          : void 0,
                      presence: e8,
                      discussion: (function () {
                        let e = eN?.source?.fileId,
                          n = tn()
                        if (!e || !ez || !w || (!n && !w.threads.size)) return
                        let r = te()
                        return {
                          pageId: t,
                          sourceFileId: e,
                          title: ez.title,
                          viewer: ez.viewer,
                          threads: tj(),
                          getThreads: tj,
                          pending: e$.size > 0,
                          isCurrent: () => tn() && (!r || te()) && eN?.source?.fileId === e,
                          save: n
                            ? (t) => {
                                var n, r
                                let o
                                return (
                                  (n = e),
                                  (r = t),
                                  null == (o = ez?.viewer) || eN?.source?.fileId !== n
                                    ? Promise.resolve(!1)
                                    : tT(
                                        (e) => {
                                          if ("add" === r.action || "reply" === r.action) {
                                            let e = w?.threads.get(r.thread_id),
                                              t =
                                                "add" === r.action
                                                  ? e?.messageValues[0]
                                                  : e?.messageValues.find((e, t) => t > 0 && e.id === r.message_id)
                                            if (
                                              t?.authorId === o.accountUserId &&
                                              null == t.authorType &&
                                              null == t.deletedAt &&
                                              t.body === r.body.trim() &&
                                              ("reply" === r.action || u()(e?.map.get(a.I95), r.targets))
                                            )
                                              return
                                          }
                                          ;(0, a.V0g)(e, r, { account_user_id: o.accountUserId, actor_type: "user" })
                                        },
                                        { commentsOnly: !0 },
                                      )
                                )
                              }
                            : void 0,
                        }
                      })(),
                      grantedIntent: te() ? "write" : "read",
                      saveEdit: tt() ? tS : null,
                      history: e2(),
                      restoringCheckpointId: e$.get("content")?.restoringCheckpointId,
                      restoreVersion: te() ? t_.bind(null, ep(eU)) : void 0,
                      checkForNewRevision: ty,
                      rename: te() ? tk : void 0,
                      pendingSharing: "publish" === D ? void 0 : D,
                      setSnapshotSharing: tr() ? tx : null,
                      publishSnapshot: tr() ? tC : null,
                      shareKeplerRuns: tr() ? tw : void 0,
                    })
            }
            let tu = eT.aborted ? void 0 : m?.(eT),
              tp = tu?.fromNavigation === !0,
              tg = tu?.read?.then((n) => {
                if (null != n && tp && !eD.signal.aborted) {
                  let o = eu(n, t)
                  if (o?.source != null) {
                    let { fileId: i } = o.source,
                      l = n.metadata.current_sequence
                    if (
                      (ts(i, l, (0, Z.XZ)(n.metadata), n.dashboard_html ?? void 0, n.dashboard_snapshot_files),
                      !eZ || ey?.assets.preloaded.snapshots)
                    ) {
                      var a, r
                      let i
                      ;((ei = { content: o, sequence: l }),
                        ey?.assets.preloaded.snapshots &&
                          ((a = n.metadata),
                          (r = ey.assets.signal),
                          (i = e.watch(({ get: e }) => {
                            let n = e(P.QE, t, { enabled: !1 }).data?.metadata
                            n && n !== a && ((0, W.V$)(a, n) && (eG = !0), tb(n))
                          })),
                          r.aborted ? i() : r.addEventListener("abort", i, { once: !0 })),
                        tb(n.metadata))
                    }
                  }
                }
                return n?.metadata
              }),
              tm =
                tu?.ticket == null
                  ? void 0
                  : (async function () {
                      let e = await tu?.ticket
                      if (null == e || eT.aborted) return (e?.cancel(), null)
                      eI = e
                      let n = await e.response
                      if (
                        eD.signal.aborted ||
                        (null != n.document_type && "dashboard" !== n.document_type) ||
                        (n.stream_kind ?? "content") !== "content" ||
                        (0, j.S)(n, e.requestedAt)
                      )
                        return null
                      if (
                        null == e.pageMetadata &&
                        null == n.page_metadata &&
                        "dashboard" === n.document_type &&
                        (n.granted_scope === p || ("write" === p && "read" === n.granted_scope))
                      ) {
                        let t = { ...n, client_config: n.client_config ?? {} }
                        return null == (0, i.Sv)(t)
                          ? null
                          : ((eV = !0), th(), { bootstrap: t, requestedAt: e.requestedAt.wallMs })
                      }
                      let a = e.pageMetadata ?? (await tg)
                      if (((tg = void 0), eD.signal.aborted)) return null
                      if (a?.page_id === t && (null != a.deleted_at || !1 === a.access.can_read))
                        return (tv.revokeReadAccess("page_read_denied"), null)
                      if (null == a || !(0, H.g)(a, t) || !a.access.can_read || (0, j.S)(n, e.requestedAt)) return null
                      let r = em(a),
                        o = "read"
                      "write" === p && r.access.can_write
                        ? (o = "write")
                        : "write" === p && r.access.can_comment && (o = "comment")
                      let l = {
                        ...n,
                        client_config: n.client_config ?? {},
                        granted_scope: n.granted_scope === o ? o : null,
                        page_metadata: r,
                      }
                      return null == (0, i.Sv)(l) ? null : (tb(a), { bootstrap: l, requestedAt: e.requestedAt.wallMs })
                    })().catch(() => null)
            async function tf(e, n, a = !1) {
              let r = tg
              if (((tg = void 0), !a && null != r && null == n)) {
                let t = await r
                if ((e.throwIfAborted(), null != t)) return { metadata: t }
              }
              return N.CodexRequest.safeGet("/pages/{page_id}", {
                cache: "no-store",
                parameters: {
                  path: { page_id: t },
                  query: a
                    ? {
                        include_content: !1,
                        include_display_metadata: !1,
                        include_parent_metadata: !1,
                        include_document_bootstrap: !0,
                      }
                    : { include_content: !1 },
                },
                additionalHeaders: n,
                expectedIdentity: eM,
                signal: e,
              })
            }
            async function th(e) {
              try {
                let n = await tf(eD.signal, void 0, null != e),
                  { metadata: a } = n
                if (!eV || eD.signal.aborted) return
                if (
                  null != e &&
                  (a.current_sequence < Math.max(e, eJ) ||
                    (a.namespace_properties_revision ?? 0) < (eL?.namespace_properties_revision ?? 0) ||
                    (ez?.canonicalSequence === a.current_sequence && !u()(eN, eu(n, t))))
                )
                  return void tv.revokeReadAccess("page_read_denied")
                if (null != a && (0, H.g)(a, t)) {
                  ;((T = a.current_sequence), (eV = !1), tb(a), e1())
                  return
                }
              } catch (t) {
                if (
                  eV &&
                  !eD.signal.aborted &&
                  (null != e || (t instanceof K.FetchError && [403, 404, 410].includes(t.status)))
                )
                  return void tv.revokeReadAccess("page_read_denied")
              }
              eV && !eD.signal.aborted && tv.reconnect().catch(tM)
            }
            let tv = (0, o.G0)({
              pageId: t,
              expectedDocumentType: "dashboard",
              intent: p,
              allowComments: !0,
              isolatePendingComments: !0,
              initialBootstrap: tm,
              authorizationIdentity: async () => ({ stamp: JSON.stringify([l, s]), isCurrent: () => !eT.aborted }),
              request: async (e, n) => {
                if ((eT.throwIfAborted(), e === eq + "?include_content=false" && (n?.method ?? "GET") === "GET"))
                  try {
                    let e = n?.signal ? AbortSignal.any([eD.signal, n.signal]) : eD.signal,
                      a = await tf(e, n?.headers)
                    if ((e.throwIfAborted(), !(0, H.g)(a.metadata, t))) throw Error("invalid_dashboard_page")
                    return ((eV = !1), tb(a.metadata), { ...a, metadata: em(a.metadata) })
                  } catch (e) {
                    if (e instanceof K.FetchError)
                      throw Object.assign(Error(e.errorCode ?? "page_request_failed"), {
                        status: e.status,
                        code: e.errorCode,
                        retryable: e.retryable,
                      })
                    throw e
                  }
                if (e.split("?")[0] !== eq + "/realtime-token" || n?.method !== "POST")
                  throw Error("invalid_dashboard_request")
                return eO.request(e, { ...n, method: "POST" })
              },
              socketFactory: (e, t) => {
                var n, a
                return (
                  (n = e),
                  (a = t),
                  null != O.appServices?.pagesRealtime && (0, f.Q7j)(new URL(n), !1),
                  new WebSocket(n, a)
                )
              },
              adapter: {
                resetFromCanonicalV1(e) {
                  ;((eB = e.byteLength), eU?.destroy(), (eU = new h.Doc()), h.applyUpdate(eU, e), e9())
                },
                applyRemoteUpdateV1(e) {
                  null != eU && ((eB += e.byteLength), h.applyUpdate(eU, e), e9())
                },
                clear: function () {
                  ;(eU?.destroy(), (eU = null), (w = void 0), (eB = 0), (eN = null), tc())
                },
              },
              onRealtimeEvent(e) {
                if ((e8.onRealtimeEvent(e), "incoming" !== e.direction || "committed_update" !== e.type)) return
                let t = I.Tx.safeParse(e.data).data
                t?.type === "committed_update" &&
                  t.sequence === eh?.sequence &&
                  null != t.actor_summary &&
                  ("agent" === t.actor_summary.actor_type && t.actor_summary.account_user_id === s
                    ? e0(t.sequence)
                    : ((eh = void 0), null != ec && ((ec = void 0), tc())))
              },
              onSaveStarted(e, t) {
                let n = e$.get(t ? "comment" : "content")?.finish
                return (e) => n?.("success" === e)
              },
              onStatus(e) {
                if (
                  ((ez = e),
                  "connecting" === e.phase || "syncing" === e.phase
                    ? ($ = $ ?? (0, f.udX)())
                    : ($?.resolve(), ($ = void 0)),
                  "ready" === e.phase &&
                    ((eZ = !0), (J = void 0), ey?.assets.preloaded.snapshots || (ei = void 0), e1()),
                  !ej.signal.aborted && (e.documentRevoked || "closed" === e.phase) && eE?.revoke(),
                  e.documentRevoked && !ej.signal.aborted)
                )
                  return void tM()
                for (let [t, n] of e$)
                  (!e.documentRevoked &&
                    "error" !== e.phase &&
                    "closed" !== e.phase &&
                    ("ready" !== e.phase ||
                      (("comment" === t ? tv.canCompleteComment() : e.canEdit) && 0 !== e.pendingCount))) ||
                    n.finish(!1)
                ;(e6?.notify(), tc())
              },
            })
            function tb(e, n) {
              if (eT.aborted || e.page_id !== t) return
              if (null != e.deleted_at || !e.access.can_read) return void tv.revokeReadAccess("page_read_denied")
              if (
                ((eJ = Math.max(eJ, e.current_sequence)),
                (e.namespace_properties_revision ?? 0) < (eL?.namespace_properties_revision ?? 0))
              ) {
                ;(null != J || null != ei) && tc()
                return
              }
              eY = (0, Z.XZ)(e)
              let a = (0, B.oY)(e)
              ;(u()(el, a) ||
                (es = null != n && null != el ? { visit: n, initial: es?.visit === n ? es.initial : el } : void 0),
                (el = a),
                null == eP ||
                  (eJ === eP.sequence &&
                    ((null == el && null == eP.attachments.keplerRuns) ||
                      eP.attachments.snapshotSettings?.revision === (e.namespace_properties_revision ?? 0)) &&
                    u()(eP.attachments.snapshotSettings?.published ?? null, eY?.published ?? null)) ||
                  ((0, F.P1)(eD, eP), (eP = void 0)),
                (eL = e),
                tc())
            }
            async function ty(e) {
              if (
                (null == e ? ((L = Symbol()), (eK = !e6?.hasConsumers)) : ((eJ = Math.max(eJ, e)), e0(e)),
                !e6?.hasConsumers || eD.signal.aborted)
              )
                return
              let t = e
              if (null == t) {
                if (!tt()) return
                let e = L,
                  { metadata: n } = await tf(eD.signal)
                if (
                  ((t = n.current_sequence),
                  (eJ = Math.max(eJ, t)),
                  e === L && (L = void 0),
                  null != q && t > tv.status.canonicalSequence && (await q),
                  (eK = !e6.hasConsumers),
                  !tt() || eK)
                )
                  return
              }
              if (ez?.phase === "ready" && !(t <= ez.canonicalSequence)) {
                if (null != e) {
                  if (t <= eX || !ti()) return
                  eX = t
                }
                await tv.connect()
              }
            }
            function tI(e) {
              ;((D = e), e6?.notify(), tc())
            }
            async function tx(e, t, n) {
              if (!tr() || null == eL || !u()(e, eN) || null != D) return !1
              let a = eL,
                r = (0, Z.XZ)(a)
              if (null == r || (t?.revision ?? 0) !== r.revision) return !1
              if (r.enabled === n) return !0
              tI({ enabled: n, revision: r.revision })
              try {
                return (
                  tb(
                    await Q({
                      page: a,
                      command: { op: "set_enabled", enabled: n },
                      writerId: s,
                      expectedIdentity: eM,
                      assertWritable: () => {
                        if ((eT.throwIfAborted(), !tr() || !u()(e, eN)))
                          throw Error("The Dashboard changed before the sharing setting was saved.")
                      },
                      signal: eT,
                    }),
                  ),
                  !0
                )
              } catch {
                return !1
              } finally {
                tI(void 0)
              }
            }
            async function tw(e, t, n) {
              let a = () => {
                if (
                  (eT.throwIfAborted(),
                  !tr() ||
                    eN?.source?.fileId !== e.runs.sourceFileId ||
                    tv.status.canonicalSequence !== e.sequence ||
                    t !== (eL?.namespace_properties_revision ?? 0))
                )
                  throw Error("Dashboard changed before the Kepler runs could be shared")
              }
              if ((a(), null == eL || ta() || null != D)) throw Error("Dashboard publication in progress")
              tI("publish")
              try {
                tb(
                  await Q({
                    page: eL,
                    command: null,
                    referenceUpdate: e,
                    writerId: s,
                    expectedIdentity: eM,
                    assertWritable: a,
                    signal: eT,
                  }),
                  n,
                )
              } finally {
                tI(void 0)
              }
            }
            async function tC(n, a, r, o, i, l, d) {
              if (
                null != D ||
                ta() ||
                null == eL ||
                !a.enabled ||
                null == a.generation ||
                a.pageId !== t ||
                (0 === o.length && null == d)
              )
                throw Error("Dashboard snapshot sharing is unavailable.")
              let c = AbortSignal.any([eT, i]),
                p = () => {
                  c.throwIfAborted()
                  let e = null == eL ? null : (0, Z.XZ)(eL)
                  if (
                    !tr() ||
                    !u()(n, eN) ||
                    (null != d && tv.status.canonicalSequence !== d.sequence) ||
                    !e?.enabled ||
                    e.generation !== a.generation
                  )
                    throw Error("The Dashboard changed before the results were saved.")
                }
              if (
                (p(),
                a.revision !== (eL.namespace_properties_revision ?? 0) ||
                  (a.published?.fileIds ?? []).some((e) => !Object.values(r).includes(e)))
              )
                throw Error("The Dashboard saved results changed. Reopen the Page before publishing.")
              if (0 === o.length && null != d) return tw(d, a.revision)
              let g = new Map()
              for (let e of o) g.set((0, Z.VI)(e.name), (0, Z.S)({ ...e, pageId: t, generation: a.generation }))
              let m = null == l ? null : new Set(l.map(Z.VI)),
                f = Object.entries(r)
                  .filter(([e]) => !g.has(e) && (null == m || m.has(e)))
                  .map(([, e]) => e)
              tI("publish")
              try {
                let t = eD.retainOwner?.()
                await (async function ({
                  scope: e,
                  settings: t,
                  files: n,
                  retainedFileIds: a,
                  referenceUpdate: r,
                  applyMetadata: o,
                  uploadSignal: i,
                  ...l
                }) {
                  let { enabled: s, generation: d } = t
                  if (!s || null == d || 0 === n.size || n.size + a.length > 8)
                    throw Error("Dashboard snapshot sharing is unavailable.")
                  let c = { generation: d, publication_id: crypto.randomUUID() },
                    { page: u, expectedIdentity: p, assertWritable: g, signal: m } = l,
                    f = await Q({ ...l, command: { op: "begin", ...c } })
                  ;(o(f), g())
                  let h = [],
                    v = !1
                  try {
                    for (let t of n.values())
                      (g(),
                        await (0, C.vP)({
                          scope: e,
                          page: f,
                          file: t,
                          expectedIdentity: p,
                          beforeRequest: g,
                          onFilePersisted: (e) => {
                            h.push(e)
                          },
                          signal: i,
                        }))
                    ;(g(), (v = !0))
                    let t = await Q({
                      ...l,
                      page: f,
                      referenceUpdate: r,
                      command: { op: "publish", ...c, file_ids: [...new Set([...a, ...h])] },
                    })
                    ;(o(t), g())
                  } catch (e) {
                    throw (
                      (!v ||
                        (e instanceof K.FetchError &&
                          e.status === e.responseStatus &&
                          [400, 401, 403, 404, 409, 422].includes(e.status))) &&
                        (await Promise.allSettled(h.map((e) => Y(u.page_id, e, p, m)))),
                      e
                    )
                  }
                })({
                  scope: e,
                  page: eL,
                  settings: a,
                  files: g,
                  retainedFileIds: f,
                  referenceUpdate: d,
                  writerId: s,
                  expectedIdentity: eM,
                  assertWritable: p,
                  applyMetadata: tb,
                  signal: eT,
                  uploadSignal: c,
                }).finally(t)
              } finally {
                tI(void 0)
              }
            }
            async function tS(n, { source: a, controls: o }) {
              let i,
                l = () =>
                  !!tt() &&
                  (null == a
                    ? u()(n, eN)
                    : n.source?.fileId === eN?.source?.fileId && (null == o || u()(n.widgetState, eN?.widgetState)))
              if (ta() || null != D || !l()) return !1
              if (null == a)
                return !!(null == o || u()(o, n.widgetState)) || tT((e) => (0, r.$l)(e, { widgetState: o }))
              let s = eL
              if (null == s || null == n.source) return !1
              let d = () => {
                  if (
                    (eT.throwIfAborted(),
                    !l() ||
                      null == eL ||
                      eL.file_upload_page_id !== s.file_upload_page_id ||
                      eL.drive_scope !== s.drive_scope ||
                      eL.drive_space_id !== s.drive_space_id ||
                      eL.library_container_id !== s.library_container_id ||
                      eL.site_project_id !== s.site_project_id)
                  )
                    throw Error("The dashboard changed before the edit was saved.")
                },
                c = (0, f.udX)(),
                p = eD.retainOwner?.()
              ;((q = c.promise), tI("publish"))
              try {
                let l = null == o ? void 0 : (0, r.vL)(o),
                  p = await (async function (e, t) {
                    let n = await (0, C.Bv)({ ...t, maxBytes: G.AQ }),
                      a = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(await n.arrayBuffer()),
                      r = a.startsWith("\uFEFF") ? "\uFEFF" : ""
                    if (a !== r + e.originalHtml) throw Error("The source changed before the dashboard edit was saved.")
                    let o = new File([r, e.html], "index.html", { type: "text/html" })
                    if (0 === e.html.length || o.size > G.AQ) throw Error("Invalid dashboard source size.")
                    return o
                  })(a, { pageId: t, fileId: n.source.fileId, expectedIdentity: eM, signal: eT }),
                  g = await (0, C.vP)({
                    scope: e,
                    page: s,
                    file: p,
                    hideFromFileSearch: !0,
                    expectedIdentity: eM,
                    beforeRequest: d,
                    onFilePersisted: (e) => {
                      i = e
                    },
                    signal: eT,
                  }),
                  m = -1
                for (; null != L || tv.status.canonicalSequence < eJ;) {
                  if ((d(), null == L && eJ === m)) return !1
                  ;((m = eJ), (L = void 0), await tv.connect().then(() => $?.promise))
                }
                return (
                  d(),
                  c.resolve(),
                  (await tT(
                    (e) =>
                      (0, r.$l)(e, { source: { format: "html", fileId: g }, ...(null == l ? {} : { widgetState: l }) }),
                    {
                      onSubmission: (e) => {
                        i = e ? void 0 : g
                      },
                    },
                  )) &&
                    eN?.source?.fileId === g &&
                    (null == l || u()(eN.widgetState, l))
                )
              } catch {
                return !1
              } finally {
                ;((q = void 0),
                  c.resolve(),
                  null != i && !eT.aborted && (0, k.U)(s) && (await Y(t, i, eM, eT).catch(g())),
                  tI(void 0),
                  p?.())
              }
            }
            async function t_(e, t, n, a) {
              if (a.aborted || !te() || null != D || null == eU) return "unavailable"
              let o = new h.Doc()
              try {
                if ((h.applyUpdate(o, n), (0, x.JB)(o))) return "unsupported"
                ;(0, r.qE)(o)
                let a = ep(eU),
                  i = ep(o)
                if (!u()(e, a)) return u()(i, a) ? "restored" : "live_changed"
                return (await tT((e) => eg(e, i), { restoringCheckpointId: t })) ? "restored" : "unavailable"
              } catch {
                return "unsupported"
              } finally {
                o.destroy()
              }
            }
            function tk(e, n) {
              let r = te() && tv.status.canonicalSequence >= e && eU && d()(a.pLo, eU)
              return { pageId: t, title: "string" == typeof r ? r : (n ?? ""), onRename: tA }
            }
            async function tA(n) {
              if (!(await tT((e) => (0, a.rTr)(e, n))) || null == eU || eT.aborted) throw Error("page_rename_not_saved")
              let r = (0, a.pLo)(eU)
              ;(0, P.hv)(e, t, r, tv.status.canonicalSequence)
            }
            function tj() {
              return w && ez ? eF(w, ez.viewer) : []
            }
            async function tT(
              e,
              { restoringCheckpointId: t, direction: n, onSubmission: a, commentsOnly: r = !1 } = {},
            ) {
              let o
              if (!(r ? tn() : te()) || ta() || null == eU) return !1
              let i = new h.Doc()
              try {
                ;(h.applyUpdate(i, h.encodeStateAsUpdate(eU)),
                  i.on("update", (e) => {
                    o = e
                  }),
                  e(i))
              } catch {
                return !1
              } finally {
                i.destroy()
              }
              if (null == o) return !0
              let l = o
              return new Promise((e) => {
                let o = r ? "comment" : "content",
                  i = (t) => {
                    e$.get(o)?.finish === i && (e$.delete(o), e6?.notify(), tc(), e(t))
                  }
                ;(e$.set(o, { finish: i, restoringCheckpointId: t }), tc())
                try {
                  let e = tv.enqueueUpdateV1(l, void 0, {
                    commentsOnly: r,
                    onRejected: () => {
                      ;(a?.(!1), i(!1))
                    },
                  })
                  null == e ? i(!1) : ((ev = { receipt: e, direction: n }), a?.(!0))
                } catch {
                  i(!1)
                }
              })
            }
            e6 = (0, S.Z)(
              e,
              () => tv,
              () => 0 === e$.size && null == D && !eT.aborted,
              () => {
                ;(e6?.hasConsumers
                  ? (eK && ty().catch(g()), (e5 = e5 ?? e4()))
                  : queueMicrotask(() => {
                      eT.aborted ||
                        e6?.hasConsumers ||
                        null == e5 ||
                        (ey?.assets.preloaded.snapshots && (ei = void 0),
                        (ey = void 0),
                        (tp = !1),
                        e5.abort(),
                        (e5 = void 0),
                        tc())
                    }),
                  e8.setPresenceVisible(e6?.hasConsumers === !0),
                  tc())
              },
            )
            let tR = e.watch(({ get: e }) => {
                let t,
                  n = e(b.PO)
                ;("chatgpt" !== n.authMethod ||
                  n.authLoading ||
                  n.accountId !== l.accountId ||
                  n.authenticatedAccountId !== l.accountId ||
                  null == n.accountUserId ||
                  n.accountUserId !== s ||
                  ("workspace" === n.accountStructure
                    ? (t = l.accountId)
                    : "personal" === n.accountStructure && (t = null)),
                  t !== E && ((E = t), tc()))
              }),
              tE = e.get(M.e, eM),
              tD = { pageId: t, receive: tb, admission: eD.signal }
            tE.add(tD)
            let tP = en(e, l.accountId, t, (e) => tv.revokeReadAccess(e))
            function tM() {
              if (!ej.signal.aborted) {
                for (let e of (ej.abort(),
                eA.removeEventListener("abort", tM),
                tP(),
                eE?.release(),
                tR(),
                tE.delete(tD),
                ek(),
                eS.stop(),
                eI?.cancel(),
                e6?.dispose(),
                e$.values()))
                  e.finish(!1)
                ;(tv.dispose(), $?.resolve(), e8.dispose())
              }
            }
            return (eA.aborted ? tM() : (eA.addEventListener("abort", tM, { once: !0 }), tv.connect().catch(tM)), tM)
          })({
            scope: t,
            pageId: e.pageId,
            identity: { accountId: e.accountId, userId: e.userId, requestUserId: e.requestUserId },
            accountUserId: e.accountUserId,
            intent: e.intent,
            ownerKey: e,
            takeOpening: (n) => {
              if ("read" === e.intent) {
                let a = t.get(T.pageEditorStartup, { pageId: e.pageId, intent: "read" }).takeDashboardOpening("read", n)
                if (null != a) return a
              }
              return t.get(T.pageEditorStartup, e.pageId).takeDashboardOpening(e.intent, n)
            },
            onState: l,
          }),
        { autoDispose: !0, isEqual: u() },
      ),
      ei = (0, m.i1)(
        q.u,
        (e, { get: t }) => {
          let n = t(ee, e)
          return null == n ? X : t(eo, n)
        },
        { autoDispose: !0 },
      ),
      el = (0, m.i1)(
        q.u,
        (e, { get: t }) => {
          if (t(A.pN))
            for (let n of ["write", "read"]) {
              let a = t(ee, { pageId: e, intent: n })
              if (a?.intent === n && (0, L.p5)(ea(a))) return n
            }
        },
        { autoDispose: !0 },
      )
    function es(e, t, n, a) {
      let r = a.granted_scope
      if (null != n) {
        if (!(0, H.Z)(n, t, a)) return
        let e = em(n).access
        r = e.can_write || e.can_comment ? "write" : "read"
      } else if (
        "dashboard" !== a.document_type ||
        (a.stream_kind ?? "content") !== "content" ||
        ("read" !== r && "write" !== r)
      )
        return
      return e.watch(({ get: e }) => {
        e(ei, { pageId: t, intent: r })
      })
    }
    let ed = (0, m.i1)(q.u, (e, { get: t }) => {
        let n = t(ei, e)
        return "loading" === n.status || "preview" === n.status ? "loading" : "ready" === n.status ? n.presence : null
      }),
      ec = (0, m.i1)(
        q.u,
        (e, { get: t }) => {
          let n = t(ei, { pageId: e, intent: "write" })
          return "ready" === n.status ? (n.rename ?? null) : null
        },
        { autoDispose: !0 },
      )
    function eu({ metadata: e, document_bootstrap: t }, n) {
      if (
        t?.document_type !== "dashboard" ||
        t.sequence !== e.current_sequence ||
        (t.stream_kind ?? "content") !== "content" ||
        !e.access.can_read ||
        e.capabilities_pending ||
        !(0, H.g)(e, n)
      )
        return
      let a = new h.Doc()
      try {
        if ((h.applyUpdate(a, (0, E.Lh)(t.full_state_update, f.Y4$)), !(0, x.JB)(a))) return (0, r.qE)(a)
      } catch {
      } finally {
        a.destroy()
      }
    }
    function ep(e) {
      return Object.fromEntries(e.getMap(r.yu.root_name))
    }
    function eg(e, t) {
      let n = e.getMap(r.yu.root_name)
      e.transact(() => {
        for (let e of new Set([...n.keys(), ...Object.keys(t)]))
          Object.hasOwn(t, e) ? u()(n.get(e), t[e]) || n.set(e, t[e]) : n.delete(e)
      })
    }
    function em(e) {
      return e.view_only ? { ...e, access: { ...e.access, can_write: !1, can_comment: !1 } } : e
    }
    function ef(e, t) {
      return Array.from(e.threads.values(), (e) => ({
        ...(0, a.hVJ)(e, t?.accountUserId ?? null, (e) =>
          e === t?.accountUserId ? { id: e, displayName: t.displayName } : null,
        ),
        targets: (0, a.u7S)(e.map.get(a.I95)),
      })).sort((e, t) => e.createdAt.localeCompare(t.createdAt))
    }
  },
  yRUQ(e, t, n) {
    var a = n("SZCv"),
      r = n.n(a),
      o = n("zKw6"),
      i = n.n(o),
      l = n("PgGO"),
      s = n("ASxG"),
      d = n("fDv2"),
      c = n("VS5n"),
      u = n("Dsqi")
    let p = l.Mb + u.hI.maxBytes + 2048,
      g = l.Mb + 262144 + 2048,
      m = s.YjP().min(1).max(256),
      f = s.YjP().min(1).max(128),
      h = s.aig().int().nonnegative().max(864e13),
      v = s
        .YjP()
        .regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/u)
        .refine((e) => "constructor" !== e && "prototype" !== e),
      b = s.Ikc({
        publication_id: s.uRe(),
        writer_id: s.YjP().min(1).max(256),
        file_ids: s
          .YOg(c.eP.refine((e) => "library" === (0, c.NI)(e)))
          .min(1)
          .max(8)
          .refine((e) => new Set(e).size === e.length),
        published_at: d.w$({ offset: !0 }),
      }),
      y = s
        .Ikc({
          enabled: s.zMY(),
          generation: s.uRe().optional(),
          pending: s.Ikc({ publication_id: s.uRe(), writer_id: s.YjP().min(1).max(256) }).optional(),
          published: b.optional(),
        })
        .refine((e) =>
          e.enabled ? null != e.generation : null == e.generation && null == e.pending && null == e.published,
        ),
      I = s.Ikc({ kind: s.euz("dashboard-saved-query"), version: s.euz(1) }),
      x = s.Ikc({
        ...I.shape,
        pageId: m,
        generation: f,
        name: v,
        connectorId: s.YjP().min(1).max(256),
        actionName: s.YjP().min(1).max(256),
        tool: s.YjP().min(1).max(256),
        arguments: s.g1P(s.YjP(), s.Pq9()).refine(S),
        fetchedAt: h,
        value: s.Pq9().refine((e) => S(e, u.hI.maxBytes)),
      }),
      w = x.extend({ value: s.Pq9().refine((e) => S(e, 262144)) })
    function C(e) {
      return (v.parse(e), `dashboard/saved/${e}.json`)
    }
    function S(e, t = l.Mb) {
      return new TextEncoder().encode(JSON.stringify(e)).byteLength <= t
    }
    async function _(e, t, n) {
      if (e.size > n) return null
      let a = await e.arrayBuffer()
      try {
        let e = new TextDecoder("utf-8", { fatal: !0 }).decode(a),
          n = t.safeParse(JSON.parse(e))
        return n.success ? n.data : null
      } catch {
        return null
      }
    }
    n.d(
      t,
      {},
      {
        RP: function (e, t, n) {
          return (
            e.generation === t &&
            e.tool === n.tool &&
            (null == n.connector || (n.connector.id === e.connectorId && n.connector.action === e.actionName)) &&
            r()(e.arguments, n.arguments)
          )
        },
        S: function ({
          pageId: e,
          generation: t,
          name: n,
          connectorId: a,
          actionName: r,
          binding: o,
          value: l,
          fetchedAt: s,
        }) {
          let d = x.parse({
            kind: "dashboard-saved-query",
            version: 1,
            pageId: e,
            generation: t,
            name: n,
            connectorId: a,
            actionName: r,
            tool: o.tool,
            arguments: o.arguments,
            value: l,
            fetchedAt: s,
          })
          var c = C(n),
            u = d
          let g = new File([JSON.stringify(u)], i().posix.basename(c), { type: "application/json" })
          if (g.size > p) throw Error("Dashboard saved results exceed the file size limit.")
          return g
        },
        VI: C,
        W_: g,
        XZ: function (e) {
          let t = e.namespace_properties_revision ?? 0
          if (!Number.isSafeInteger(t) || t < 0) return null
          let n = e.namespace_properties?.dashboard_snapshot
          if (void 0 === n) return { pageId: e.page_id, enabled: !1, revision: t }
          if (1 !== e.namespace_properties_schema_version) return null
          let a = y.safeParse(n)
          if (!a.success) return null
          let r = a.data,
            o = r.published
          return {
            pageId: e.page_id,
            enabled: r.enabled,
            generation: r.generation,
            revision: t,
            ...(null == r.pending
              ? {}
              : { pending: { publicationId: r.pending.publication_id, writerId: r.pending.writer_id } }),
            ...(null == o
              ? {}
              : {
                  published: {
                    publicationId: o.publication_id,
                    writerId: o.writer_id,
                    fileIds: o.file_ids,
                    publishedAt: Date.parse(o.published_at),
                  },
                }),
          }
        },
        _b: p,
        g1: async function (e) {
          return (await _(e, I, p)) != null
        },
        jP: S,
        nn: async function (e, t, n = "published") {
          let a = "creator" === n ? await _(e, w, g) : await _(e, x, p)
          return a?.pageId === t ? a : null
        },
      },
    )
  },
  b2bO(e, t, n) {
    n.d(t, { t: () => ev, g: () => eb })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("X1ug"),
      i = n("on57"),
      l = n("SZCv"),
      s = n.n(l),
      d = n("YdA6"),
      c = n.n(d),
      u = n("lkCH"),
      p = n("G4E3"),
      g = n("AApV"),
      m = n("ho10"),
      f = n("VsZQ"),
      h = n("Uokk"),
      v = n("fJx6"),
      b = n("bVeK"),
      y = n("UxN3"),
      I = n("zTDg"),
      x = n("HSxl"),
      w = n("Y3Vu"),
      C = n("e71N"),
      S = n("D6Db"),
      _ = n("Uw5N"),
      k = n("b0HQ"),
      A = n("HKNG"),
      j = n("wx3Z"),
      T = n("fo2r"),
      R = n("Isak"),
      E = n("SGsN"),
      D = n("IWSp"),
      P = n("zJs4"),
      M = n("DzlD"),
      O = n("gJxc"),
      q = n("iZMW"),
      U = n("VxXY"),
      N = n("BYRk"),
      F = n("cpdY"),
      L = n("zKju"),
      V = n("UOwN"),
      K = n("hlkZ"),
      z = n("OWtl"),
      $ = n("bIvi")
    let B = []
    function H(e) {
      let t,
        n = (0, r.c)(5),
        o = e.pageId ?? e.discussion?.pageId
      if (!o) {
        let t
        return (n[0] !== e.children ? ((t = e.children({})), (n[0] = e.children), (n[1] = t)) : (t = n[1]), t)
      }
      return (
        n[2] !== o || n[3] !== e
          ? ((t = (0, a.jsx)(W, { ...e, pageId: o })), (n[2] = o), (n[3] = e), (n[4] = t))
          : (t = n[4]),
        t
      )
    }
    function W(e) {
      let t,
        n,
        o,
        i,
        l,
        s,
        d,
        c,
        u,
        p,
        h,
        v,
        b,
        y,
        I,
        x,
        w,
        C,
        S,
        _,
        q,
        H,
        W,
        ee,
        et,
        er,
        eo,
        ec,
        eu,
        ep,
        eg = (0, r.c)(146),
        { pageId: em, discussion: ef, canAssign: eh, active: ev, deliverySignal: eb, navigation: ey, children: eI } = e,
        ex = (0, T.gh)(z.u),
        ew = (0, f.A)(),
        eC = (0, T.Ul)(K.DO)
      eg[0] !== ef ? ((n = ef ?? {}), (eg[0] = ef), (eg[1] = n)) : (n = eg[1])
      let { viewer: eS, threads: e_, save: ek, pending: eA } = n,
        ej = void 0 === e_ ? B : e_,
        eT = eS?.accountUserId,
        eR = null != ek,
        [eE, eD] = (0, g.useState)(!1),
        [eP, eM] = (0, g.useState)(null),
        [eO, eq] = (0, g.useState)(null),
        [eU, eN] = (0, g.useState)(null),
        [eF, eL] = (0, g.useState)(null),
        eV = (0, g.useRef)(null),
        [eK] = (0, g.useState)(ei)
      ;(eg[2] !== eK
        ? ((o = () => () => eK.abort()), (i = [eK]), (eg[2] = eK), (eg[3] = o), (eg[4] = i))
        : ((o = eg[3]), (i = eg[4])),
        (0, g.useInsertionEffect)(o, i),
        eg[5] !== eE ? ((l = { open: eE, onOpenChange: eD }), (eg[5] = eE), (eg[6] = l)) : (l = eg[6]))
      let ez = l
      ;((ey?.openComments || ey?.threadId) &&
        ey.requestId !== eF &&
        (eL(ey.requestId), eD(!0), eM(ey.threadId ?? null)),
        eg[7] !== ej ? ((s = ej.flatMap(ea)), (eg[7] = ej), (eg[8] = s)) : (s = eg[8]))
      let e$ = (0, T._U)(P.wh, s)
      if (eg[9] !== e$ || eg[10] !== ej) {
        let e
        ;(eg[12] !== e$ ? ((e = (e) => ed(e, e$)), (eg[12] = e$), (eg[13] = e)) : (e = eg[13]),
          (d = ej.map(e)),
          (eg[9] = e$),
          (eg[10] = ej),
          (eg[11] = d))
      } else d = eg[11]
      let eB = d
      eg[14] !== eB ? ((c = eB.filter(en)), (eg[14] = eB), (eg[15] = c)) : (c = eg[15])
      let eH = c
      if (eg[16] !== eH || eg[17] !== eP) {
        let e
        ;(eg[19] !== eP ? ((e = (e) => e.threadId === eP), (eg[19] = eP), (eg[20] = e)) : (e = eg[20]),
          (u = eH.findIndex(e)),
          (eg[16] = eH),
          (eg[17] = eP),
          (eg[18] = u))
      } else u = eg[18]
      let eW = u,
        eG = eH[eW]?.targets[0]
      ;(ey?.requestId,
        eg[21] !== ey?.requestId || eg[22] !== eE || eg[23] !== eP || eg[24] !== eG
          ? ((p = eE && eG && eP ? { id: eG.blockId ?? eG.id, key: ey?.requestId ?? eP } : void 0),
            (eg[21] = ey?.requestId),
            (eg[22] = eE),
            (eg[23] = eP),
            (eg[24] = eG),
            (eg[25] = p))
          : (p = eg[25]))
      let eY = p
      eg[26] !== eH
        ? ((h = eH.length
            ? {
                dashboardCommentAnchors: (t = eH.map((e) =>
                  e.targets.map(({ id: e, kind: t, blockId: n }) => ({ id: e, kind: t, blockId: n })),
                )),
                dashboardCommentRevision: (0, R.A)(JSON.stringify(t), R.A.URL),
              }
            : void 0),
          (eg[26] = eH),
          (eg[27] = h))
        : (h = eg[27])
      let eZ = h
      eg[28] !== eZ || eg[29] !== eW
        ? ((v = eZ && { ...eZ, dashboardSelectedComment: eW }), (eg[28] = eZ), (eg[29] = eW), (eg[30] = v))
        : (v = eg[30])
      let eQ = v
      eg[31] === Symbol.for("react.memo_cache_sentinel")
        ? ((b = { disableExposureLog: !0 }), (eg[31] = b))
        : (b = eg[31])
      let eJ = (0, T._U)(!!eh && !!eR && F.Lr, b)
      eg[32] !== eC ||
      eg[33] !== eh ||
      eg[34] !== eb ||
      eg[35] !== ef ||
      eg[36] !== eK.signal ||
      eg[37] !== ex ||
      eg[38] !== eR
        ? ((y = () => eh && eR && ef?.isCurrent() === !0 && !(eb ?? eK.signal).aborted && ex.get(K.DO) === eC),
          (eg[32] = eC),
          (eg[33] = eh),
          (eg[34] = eb),
          (eg[35] = ef),
          (eg[36] = eK.signal),
          (eg[37] = ex),
          (eg[38] = eR),
          (eg[39] = y))
        : (y = eg[39])
      let eX = (0, $.K)(y)
      eg[40] !== ef || eg[41] !== e$
        ? ((I = function (e) {
            let t = ef?.getThreads().find((t) => t.id === e)
            return t && ed(t, e$)
          }),
          (eg[40] = ef),
          (eg[41] = e$),
          (eg[42] = I))
        : (I = eg[42])
      let e1 = I
      ;(eg[43] !== ef
        ? ((x = ef && {
            status: ef,
            isCurrent: ef.isCurrent,
            flushEdits: (e) => Promise.resolve(!e?.aborted && ef.isCurrent()),
          }),
          (eg[43] = ef),
          (eg[44] = x))
        : (x = eg[44]),
        eg[45] !== ek
          ? ((w = (e, t, n) => ek?.({ action: "edit", thread_id: e, message_id: t, body: n, created_at: el() }) ?? !1),
            (eg[45] = ek),
            (eg[46] = w))
          : (w = eg[46]),
        eg[47] !== e1 || eg[48] !== w
          ? ((C = { getThread: e1, editComment: w }), (eg[47] = e1), (eg[48] = w), (eg[49] = C))
          : (C = eg[49]))
      let e0 = eR && eh
      ;(eg[50] !== ef ? ((S = () => (ef?.getThreads() ?? B).flatMap(X)), (eg[50] = ef), (eg[51] = S)) : (S = eg[51]),
        eg[52] !== ev ||
        eg[53] !== eA ||
        eg[54] !== eX ||
        eg[55] !== em ||
        eg[56] !== eJ ||
        eg[57] !== x ||
        eg[58] !== C ||
        eg[59] !== e0 ||
        eg[60] !== S
          ? ((_ = {
              pageId: em,
              documentType: "dashboard",
              isActive: ev,
              saving: eA,
              document: x,
              controller: C,
              sideChats: eJ,
              canSubmit: eX,
              showAssignmentControl: !0,
              canSelectRecipient: e0,
              getCommentBodies: S,
            }),
            (eg[52] = ev),
            (eg[53] = eA),
            (eg[54] = eX),
            (eg[55] = em),
            (eg[56] = eJ),
            (eg[57] = x),
            (eg[58] = C),
            (eg[59] = e0),
            (eg[60] = S),
            (eg[61] = _))
          : (_ = eg[61]))
      let {
          presentation: e2,
          composer: e3,
          onCommentSubmitted: e4,
          onCommentThreadsChange: e5,
          pendingCommentThreadIds: e6,
        } = (0, N.V)(_),
        e7 = (0, g.useEffectEvent)(e5)
      if (
        (eg[62] !== eB || eg[63] !== e7
          ? ((q = () => {
              e7(eB)
            }),
            (eg[62] = eB),
            (eg[63] = e7),
            (eg[64] = q))
          : (q = eg[64]),
        eg[65] !== eB ? ((H = [eB]), (eg[65] = eB), (eg[66] = H)) : (H = eg[66]),
        (0, g.useEffect)(q, H),
        !ef)
      ) {
        let e
        return (eg[67] !== eI ? ((e = eI({})), (eg[67] = eI), (eg[68] = e)) : (e = eg[68]), e)
      }
      eg[69] !== eA ||
      eg[70] !== eh ||
      eg[71] !== ef ||
      eg[72] !== e1 ||
      eg[73] !== ew ||
      eg[74] !== eK.signal ||
      eg[75] !== e4 ||
      eg[76] !== ek ||
      eg[77] !== ex ||
      eg[78] !== eT
        ? ((W = async function (e) {
            if (!ef || !ek || eA || eK.signal.aborted) return !1
            if (!(await ek(e).catch(J)))
              return (
                eK.signal.aborted ||
                  ex
                    .get(E.Id)
                    .danger(
                      ew.formatMessage({
                        id: "pages.dashboard.commentSaveFailed",
                        defaultMessage: "Couldn't save the comment. Try again.",
                      }),
                      { errorAnalytics: { toastId: "pages.dashboard.commentSaveFailed" } },
                    ),
                !1
              )
            if ("reply" !== e.action && "add" !== e.action) return !0
            eK.signal.aborted || eM(e.thread_id)
            let t = e1(e.thread_id),
              n = "add" === e.action ? t?.comments[0] : t?.comments.find((t) => t.id === e.message_id)
            if (t?.status !== "active" || !n || n.isDeleted || n.author.userId !== eT || n.text !== e.body.trim())
              return !0
            let { assigned: a, body: r } = (0, M.I)(n.text, { includeLegacy: eh })
            return (
              e4({
                threadId: t.threadId,
                commentId: n.id,
                artifactKind: "dashboard",
                label: t.label,
                assignedToChatGpt: a && eh,
                body: r,
                target: {
                  type: "dashboard-selection",
                  sourceFileId: ef.sourceFileId,
                  targets: t.targets,
                  previousMessages: t.comments.slice(0, t.comments.indexOf(n)).filter(Q).slice(-12).map(Z),
                },
              }),
              !0
            )
          }),
          (eg[69] = eA),
          (eg[70] = eh),
          (eg[71] = ef),
          (eg[72] = e1),
          (eg[73] = ew),
          (eg[74] = eK.signal),
          (eg[75] = e4),
          (eg[76] = ek),
          (eg[77] = ex),
          (eg[78] = eT),
          (eg[79] = W))
        : (W = eg[79])
      let e8 = W
      eg[80] !== eC || eg[81] !== e8 || eg[82] !== em || eg[83] !== ex || eg[84] !== eT
        ? ((ee = (e, t) => {
            let n = { accountId: eC, pageId: em, threadId: e },
              a = ex.get(U.C, n),
              r = a.submission
            return (
              (null == r || r.authorId !== eT) &&
                ((r = {
                  authorId: eT,
                  mutation: { action: "reply", thread_id: e, ...es({ body: t, assignedToChatGpt: !1 }) },
                }),
                ex.set(U.C, n, { ...a, submission: r })),
              e8(r.mutation).then((e) => {
                e && ex.get(U.C, n).submission === r && ex.set(U.C, n, { body: "", mentionId: crypto.randomUUID() })
              }),
              !1
            )
          }),
          (eg[80] = eC),
          (eg[81] = e8),
          (eg[82] = em),
          (eg[83] = ex),
          (eg[84] = eT),
          (eg[85] = ee))
        : (ee = eg[85])
      let e9 = ee
      eg[86] !== eC ||
      eg[87] !== eA ||
      eg[88] !== e8 ||
      eg[89] !== e1 ||
      eg[90] !== em ||
      eg[91] !== e9 ||
      eg[92] !== ex ||
      eg[93] !== eT
        ? ((et = eA
            ? { onReply: e9 }
            : {
                onReply: e9,
                onResolve: (e) => e8({ action: "resolve", thread_id: e, created_at: el() }),
                onReopen: (e) => void e8({ action: "reopen", thread_id: e, created_at: el() }),
                onDeleteThread: (e) => void e8({ action: "delete_thread", thread_id: e }),
                onDeleteComment: (e, t) =>
                  void e8({ action: "delete_message", thread_id: e, message_id: t, created_at: el() }),
                onEditComment: (e, t, n) => {
                  let a = { accountId: eC, pageId: em, commentId: t },
                    r = ex.get(O.W, a),
                    o = e1(e)?.comments.find((e) => e.id === t)
                  return (
                    !!o &&
                    (e8({
                      action: "edit",
                      thread_id: e,
                      message_id: t,
                      body: (0, L.UW)(o.text, n),
                      created_at: el(),
                    }).then((e) => {
                      e || null != ex.get(O.W, a) || ex.set(O.W, a, r)
                    }),
                    !0)
                  )
                },
                onToggleReaction: (e, t, n) => {
                  let a = e1(e)?.comments.find((e) => e.id === t),
                    r = !a?.reactions.some((e) => e.type === n && e.authorIds.includes(eT ?? ""))
                  e8({ action: "react", thread_id: e, message_id: t, emoji: n, active: r })
                },
              }),
          (eg[86] = eC),
          (eg[87] = eA),
          (eg[88] = e8),
          (eg[89] = e1),
          (eg[90] = em),
          (eg[91] = e9),
          (eg[92] = ex),
          (eg[93] = eT),
          (eg[94] = et))
        : (et = eg[94])
      let te = et
      eg[95] !== eS || eg[96] !== eR
        ? ((er =
            eR && eS
              ? { id: eS.accountUserId, userId: eS.accountUserId, providerId: "openai", displayName: eS.displayName }
              : void 0),
          (eg[95] = eS),
          (eg[96] = eR),
          (eg[97] = er))
        : (er = eg[97])
      let tt = er
      eg[98] === Symbol.for("react.memo_cache_sentinel")
        ? ((eo = (0, a.jsx)(D.A, { "aria-hidden": !0, className: "size-4" })), (eg[98] = eo))
        : (eo = eg[98])
      let tn = eR && eh
      eg[99] !== e6 || eg[100] !== e2 || eg[101] !== tn
        ? ((ec = {
            comments: e2,
            assistantIcon: eo,
            canAssignToChatGpt: tn,
            canDeleteOthersComments: !1,
            pendingCommentThreadIds: e6,
          }),
          (eg[99] = e6),
          (eg[100] = e2),
          (eg[101] = tn),
          (eg[102] = ec))
        : (ec = eg[102])
      let ta = ec
      eg[103] !== te ||
      eg[104] !== eZ?.dashboardCommentRevision ||
      eg[105] !== tt ||
      eg[106] !== ta ||
      eg[107] !== eO ||
      eg[108] !== eE ||
      eg[109] !== eH ||
      eg[110] !== eU ||
      eg[111] !== e2 ||
      eg[112] !== eP ||
      eg[113] !== eR
        ? ((eu =
            eU && eU.revision === eZ?.dashboardCommentRevision
              ? (0, m.createPortal)(
                  (0, a.jsx)("div", {
                    className: "pointer-events-none absolute inset-0 overflow-hidden",
                    children: eU.positions.map((e) => {
                      let { index: t, x: n, y: r } = e,
                        o = eH[t],
                        i = o?.comments.findLast(Y)
                      return i
                        ? (0, g.createElement)(j.Q, {
                            ...ta,
                            ...te,
                            key: o.threadId,
                            thread: o,
                            label: o.label,
                            sourceLabel: o.label,
                            viewerAuthor: tt,
                            isEditing: eR,
                            position: { left: n, top: r },
                            markerContent: (0, k.kC)(i.author)
                              ? e2.getAuthorPresentation(i, o)?.avatar
                              : (0, a.jsx)(V.Y, {
                                  accountUserId: i.author.userId,
                                  name: i.author.displayName,
                                  size: "response",
                                }),
                            variant: "bubble",
                            markerTestId: "dashboard-comment-marker",
                            isSelected: eP === o.threadId,
                            hoveredThreadId: eO,
                            threadVisibleInSidebar: eE,
                            collisionBoundaryElement: eU.host,
                            portalContainerElement: eU.host.ownerDocument.body,
                            onHover: eq,
                            onSelect: (e) => {
                              ;(eM(e), null != e && eV.current?.focusThread(e))
                            },
                          })
                        : null
                    }),
                  }),
                  eU.host,
                )
              : null),
          (eg[103] = te),
          (eg[104] = eZ?.dashboardCommentRevision),
          (eg[105] = tt),
          (eg[106] = ta),
          (eg[107] = eO),
          (eg[108] = eE),
          (eg[109] = eH),
          (eg[110] = eU),
          (eg[111] = e2),
          (eg[112] = eP),
          (eg[113] = eR),
          (eg[114] = eu))
        : (eu = eg[114])
      let tr = eu
      if (
        eg[115] !== te ||
        eg[116] !== tt ||
        eg[117] !== eh ||
        eg[118] !== eI ||
        eg[119] !== ta ||
        eg[120] !== e8 ||
        eg[121] !== e3 ||
        eg[122] !== ez ||
        eg[123] !== ef ||
        eg[124] !== eQ ||
        eg[125] !== ew ||
        eg[126] !== eY ||
        eg[127] !== tr ||
        eg[128] !== ey ||
        eg[129] !== eE ||
        eg[130] !== eB ||
        eg[131] !== eP ||
        eg[132] !== eR
      ) {
        let e, t
        ;(eg[134] !== te ||
        eg[135] !== tt ||
        eg[136] !== ta ||
        eg[137] !== ew ||
        eg[138] !== ey ||
        eg[139] !== eE ||
        eg[140] !== eB ||
        eg[141] !== eP
          ? ((e =
              eE &&
              (0, a.jsx)("div", {
                className:
                  "absolute end-2 top-[calc(var(--page-header-clearance,44px)+var(--spacing)*2)] bottom-2 z-30 max-w-[calc(100%-var(--spacing)*4)]",
                children: (0, a.jsx)(A.R, {
                  ...ta,
                  ref: eV,
                  threads: eB,
                  selectedThreadId: eP,
                  commentAuthor: tt,
                  getActions: () => te,
                  commentTarget: ey?.threadId ? { ...ey, threadId: ey.threadId } : void 0,
                  sidebarLabel: ew.formatMessage({
                    id: "pages.dashboard.comments.heading",
                    defaultMessage: "Comments",
                  }),
                  getThreadSourceLabel: G,
                  testIdPrefix: "dashboard",
                  onSelectThread: eM,
                  onHoverThread: eq,
                  onClose: () => {
                    ;(eD(!1), eM(null))
                  },
                }),
              })),
            (eg[134] = te),
            (eg[135] = tt),
            (eg[136] = ta),
            (eg[137] = ew),
            (eg[138] = ey),
            (eg[139] = eE),
            (eg[140] = eB),
            (eg[141] = eP),
            (eg[142] = e))
          : (e = eg[142]),
          eg[143] !== tr || eg[144] !== e
            ? ((t = (0, a.jsxs)(a.Fragment, { children: [tr, e] })), (eg[143] = tr), (eg[144] = e), (eg[145] = t))
            : (t = eg[145]),
          (ep = eI({
            controls: ez,
            documentState: eQ,
            onPositions: eN,
            linkTarget: eY,
            review: eR
              ? {
                  discussion: ef,
                  composer: e3,
                  canAssign: eh,
                  onSelect: eM,
                  submit: (e, t) =>
                    e8({
                      action: "add",
                      thread_id: e.id,
                      targets: [...e.targets],
                      ...es({ body: e.body, assignedToChatGpt: t }),
                    }),
                }
              : void 0,
            panel: t,
          })),
          (eg[115] = te),
          (eg[116] = tt),
          (eg[117] = eh),
          (eg[118] = eI),
          (eg[119] = ta),
          (eg[120] = e8),
          (eg[121] = e3),
          (eg[122] = ez),
          (eg[123] = ef),
          (eg[124] = eQ),
          (eg[125] = ew),
          (eg[126] = eY),
          (eg[127] = tr),
          (eg[128] = ey),
          (eg[129] = eE),
          (eg[130] = eB),
          (eg[131] = eP),
          (eg[132] = eR),
          (eg[133] = ep))
      } else ep = eg[133]
      return ep
    }
    function G(e) {
      return e.label
    }
    function Y(e) {
      return !e.isDeleted
    }
    function Z(e) {
      return { author: (0, k.kC)(e.author) ? "agent" : "user", body: (0, q.m)(e.text).slice(0, 2e3) }
    }
    function Q(e) {
      return !e.isDeleted
    }
    function J() {
      return !1
    }
    function X(e) {
      return e.messages.filter(et).map(ee)
    }
    function ee(e) {
      return e.body
    }
    function et(e) {
      return null == e.deletedAt
    }
    function en(e) {
      return "active" === e.status
    }
    function ea(e) {
      return e.messages.filter(eo).map(er)
    }
    function er(e) {
      return e.author
    }
    function eo(e) {
      return !e.authorType
    }
    function ei() {
      return new AbortController()
    }
    function el() {
      return new Date().toISOString()
    }
    function es({ body: e, assignedToChatGpt: t }) {
      return { message_id: crypto.randomUUID(), created_at: el(), body: t ? `@ChatGPT ${e}` : e }
    }
    function ed(e, t) {
      return {
        threadId: e.id,
        label: e.targets.map((e) => e.label).join(", "),
        targets: e.targets,
        status: "open" === e.state ? "active" : "resolved",
        comments: e.messages.map((n, a) => ({
          id: n.id,
          parentId: 0 === a ? null : e.messages[0].id,
          author:
            "agent" === n.authorType
              ? { id: "openai:chatgpt", userId: "chatgpt", providerId: "openai", displayName: "ChatGPT" }
              : {
                  id: n.author.id,
                  userId: n.author.id,
                  providerId: "openai",
                  displayName: t?.get(n.author.id) ?? n.author.displayName,
                },
          text: n.body,
          createdAt: n.createdAt,
          editedAt: n.editedAt ?? null,
          isDeleted: null != n.deletedAt,
          reactions: n.reactions.map((e) => ({
            type: e.emoji,
            count: e.count,
            authorIds: e.reactors.map((e) => e.id),
          })),
        })),
      }
    }
    var ec = n("T9Ja"),
      eu = n("QAkT"),
      ep = n("NqzQ"),
      eg = n("T1PX"),
      em = n("v2mk")
    function ef(e) {
      let [t] = e
      return (
        t.startsWith("codex.space.page.format.") ||
        t.startsWith("codex.space.page.controls.turnInto.") ||
        (0, em.E)(
          t,
          "codex.space.page.controls.dragHint",
          "pages.dashboard.addBlock",
          "pages.dashboard.prosePlaceholder",
          "pages.dashboard.editDescription",
        )
      )
    }
    let eh = new WeakMap()
    function ev(e) {
      let t,
        n = (0, r.c)(3),
        { children: o, inert: i } = e
      return (
        n[0] !== o || n[1] !== i
          ? ((t = (0, a.jsx)("div", { className: "editingSlot-Nme_xP", inert: i, children: o })),
            (n[0] = o),
            (n[1] = i),
            (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function eb(e) {
      let t,
        n,
        o,
        i = (0, r.c)(15),
        l = (0, g.useRef)(null),
        s = (!0 === e.pendingWrite || null != e.saveEdit) && null != e.onHeaderActionsChange,
        d = s ? ey : ex
      i[0] !== e.frameKey || i[1] !== s
        ? ((t = JSON.stringify([e.frameKey, s])), (i[0] = e.frameKey), (i[1] = s), (i[2] = t))
        : (t = i[2])
      let c = e.historical ? void 0 : e.rendererProps.embeddedFiles?.dashboardPageId,
        u = null != e.annotationActions,
        p = !1 !== e.rendererProps.isActive,
        m = e.rendererProps.embeddedFiles?.dashboardAdmission?.signal
      return (
        i[3] !== d || i[4] !== e
          ? ((n = (t) => (0, a.jsx)(d, { ...e, comments: t, actionFocusRef: e.actionFocusRef ?? l })),
            (i[3] = d),
            (i[4] = e),
            (i[5] = n))
          : (n = i[5]),
        i[6] !== e.discussion ||
        i[7] !== e.navigationTarget ||
        i[8] !== t ||
        i[9] !== c ||
        i[10] !== u ||
        i[11] !== p ||
        i[12] !== m ||
        i[13] !== n
          ? ((o = (0, a.jsx)(
              H,
              {
                pageId: c,
                discussion: e.discussion,
                canAssign: u,
                active: p,
                deliverySignal: m,
                navigation: e.navigationTarget,
                children: n,
              },
              t,
            )),
            (i[6] = e.discussion),
            (i[7] = e.navigationTarget),
            (i[8] = t),
            (i[9] = c),
            (i[10] = u),
            (i[11] = p),
            (i[12] = m),
            (i[13] = n),
            (i[14] = o))
          : (o = i[14]),
        o
      )
    }
    function ey(e) {
      let t,
        o,
        i,
        l,
        s = (0, r.c)(10),
        { html: d } = e,
        c = e.rendererProps.embeddedFiles?.dashboardAdmission?.signal
      s[0] !== c ? ((t = () => (c && !c.aborted ? eh.get(c) : void 0)), (s[0] = c), (s[1] = t)) : (t = s[1])
      let [u, p] = (0, g.useState)(t),
        m = u?.html === d ? u.source : void 0
      return (
        s[2] !== c || s[3] !== d || s[4] !== m
          ? ((o = () => {
              if (void 0 !== m) return
              let e = new AbortController()
              return (
                n
                  .e(968098)
                  .then(() => n("tpUs"))
                  .then((t) => {
                    let { loadDashboardTextSource: n } = t
                    return n(d, e.signal)
                  })
                  .catch(eI)
                  .then((t) => {
                    if (e.signal.aborted) return
                    let n = { html: d, source: t }
                    ;(t &&
                      c &&
                      !c.aborted &&
                      (eh.has(c) || c.addEventListener("abort", () => eh.delete(c), { once: !0 }), eh.set(c, n)),
                      p(n))
                  }),
                () => e.abort()
              )
            }),
            (i = [c, d, m]),
            (s[2] = c),
            (s[3] = d),
            (s[4] = m),
            (s[5] = o),
            (s[6] = i))
          : ((o = s[5]), (i = s[6])),
        (0, g.useEffect)(o, i),
        s[7] !== e || s[8] !== m
          ? ((l = void 0 === m ? ep.U : (0, a.jsx)(ex, { ...e, textSource: m })), (s[7] = e), (s[8] = m), (s[9] = l))
          : (l = s[9]),
        l
      )
    }
    function eI() {
      return null
    }
    function ex(e) {
      let t,
        l,
        d,
        k,
        A,
        j,
        T,
        R,
        E,
        D,
        P,
        M,
        O,
        q,
        U,
        N,
        F,
        L,
        V,
        K,
        z,
        $,
        B,
        H,
        W,
        G,
        Y,
        Z,
        Q,
        J,
        X,
        ee,
        et,
        en,
        ea,
        er,
        eo,
        ei,
        el,
        es,
        ed,
        em,
        eh,
        ev,
        eb = (0, r.c)(193),
        {
          textSource: ey,
          dataMenuKind: eI,
          blockId: ex,
          blockNavigationKey: eS,
          annotationActions: e_,
          comments: ek,
          reviewCache: eA,
          onLocalInteraction: ej,
          html: eT,
          frameKey: eR,
          widgetState: eE,
          pendingWrite: eD,
          actionFocusRef: eP,
          saveEdit: eM,
          onHeaderActionsChange: eO,
          onPublishSnapshot: eq,
          onCacheReferences: eU,
          historical: eN,
          showBlockActions: eF,
          publication: eL,
          rendererProps: eV,
        } = e,
        eK = void 0 !== eN && eN,
        ez = void 0 === eF || eF,
        e$ = (0, f.A)()
      eb[0] !== eE ? ((t = eE && eC(eE)), (eb[0] = eE), (eb[1] = t)) : (t = eb[1])
      let eB = t,
        [eH, eW] = (0, g.useState)(null),
        [eG, eY] = (0, g.useState)(null),
        [eZ] = (0, g.useState)(ew),
        [eQ, eJ] = (0, g.useState)(),
        [eX, e1] = (0, g.useState)(null),
        [e0, e2] = (0, g.useState)(!1),
        e3 = (0, g.useRef)(null)
      eb[2] !== eP
        ? ((l = (e) => {
            let t = eP.current
            null != e &&
              null != t &&
              ((eP.current = null),
              (document.activeElement === t || document.activeElement === document.body) &&
                e.focus({ preventScroll: !0 }))
          }),
          (eb[2] = eP),
          (eb[3] = l))
        : (l = eb[3])
      let e4 = l,
        e5 = !1 !== eV.isActive,
        e6 = eV.embeddedFiles,
        e7 = e6?.dashboardAdmission,
        e8 = e7?.signal
      eb[4] !== e7 || eb[5] !== e6 || eb[6] !== eK
        ? ((d =
            e6 && e7 && !eK && !e7.signal.aborted
              ? JSON.stringify([e7.pageId, e6.accountId, e6.userId, e6.requestUserId, e7.accountUserId])
              : null),
          (eb[4] = e7),
          (eb[5] = e6),
          (eb[6] = eK),
          (eb[7] = d))
        : (d = eb[7])
      let e9 = d,
        [te, tt] = (0, g.useState)()
      ;(eb[8] !== e9 || eb[9] !== e8
        ? ((k = () => {
            if (e9 && e8) return (0, _.Iq)(e9, e8, tt)
          }),
          (A = [e9, e8]),
          (eb[8] = e9),
          (eb[9] = e8),
          (eb[10] = k),
          (eb[11] = A))
        : ((k = eb[10]), (A = eb[11])),
        (0, g.useLayoutEffect)(k, A))
      let tn = te?.id === e9 ? te : void 0
      eb[12] !== e9 || eb[13] !== te || eb[14] !== tn
        ? ((j = null),
          tn ? (j = "host") : (!e9 || c()(te)) && (j = "local"),
          (eb[12] = e9),
          (eb[13] = te),
          (eb[14] = tn),
          (eb[15] = j))
        : (j = eb[15])
      let ta = eV.embeddedInert,
        tr = null != eM && null != eO,
        to = tr || (eD && null != eO),
        ti = tr && null == eX ? eq : void 0,
        tl = tr && null == eX ? eU : void 0,
        ts = tr && e5 && e0,
        [td, tc] = (0, g.useState)(eZ),
        tu = tA(eX),
        tp = eX?.phase === "saving",
        [tg, tm] = (0, g.useState)(null),
        tf = null == eX ? ek.controls : void 0,
        th = null != eA && (null != ek.review || (null != e_ && null != eM)) && null == eX,
        tv = th && e5
      eb[16] !== eR || eb[17] !== eA || eb[18] !== tg
        ? ((T = null == eA ? void 0 : { cache: eA, frameKey: eR, host: tg }),
          (eb[16] = eR),
          (eb[17] = eA),
          (eb[18] = tg),
          (eb[19] = T))
        : (T = eb[19])
      let tb = (0, S.f)(th, e5, e_, T, ek.review),
        ty = null != eX || tb.active || tb.hasWork,
        tI = ts || tv
      ;(eb[20] !== ej || eb[21] !== tb.active || eb[22] !== tb.hasWork
        ? ((E = () => {
            ;(tb.active || tb.hasWork) && ej?.()
          }),
          (R = [ej, tb.active, tb.hasWork]),
          (eb[20] = ej),
          (eb[21] = tb.active),
          (eb[22] = tb.hasWork),
          (eb[23] = R),
          (eb[24] = E))
        : ((R = eb[23]), (E = eb[24])),
        (0, g.useLayoutEffect)(E, R),
        eb[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((D = () => () => {
              ;(e3.current?.capture?.resolve(null), (e3.current = null))
            }),
            (P = []),
            (eb[25] = D),
            (eb[26] = P))
          : ((D = eb[25]), (P = eb[26])),
        (0, g.useInsertionEffect)(D, P))
      let tx = tv && tb.commentMode,
        tw = tx && tb.active
      ;(eb[27] !== tl ||
      eb[28] !== tf ||
      eb[29] !== eI ||
      eb[30] !== tI ||
      eb[31] !== ty ||
      eb[32] !== ta ||
      eb[33] !== eO ||
      eb[34] !== eL ||
      eb[35] !== ti ||
      eb[36] !== eG ||
      eb[37] !== e5
        ? ((M = () => {
            if (e5 && null != eO && (ta || tI || ty || null != eG || null != eL || null != tf || null != eI))
              return (
                eO({
                  inert: ta,
                  historyDisabled: ty,
                  comments: tf,
                  dataMenuKind: eI,
                  editing: tI ? (0, a.jsx)("div", { className: "contents", ref: eW }) : null,
                  refresh: eG,
                  publication: eL,
                  onCacheReferences: tl,
                  onRefreshForEveryone: null != eG && null != ti ? () => eG.refreshForEveryone(ti) : void 0,
                }),
                () => eO(null)
              )
          }),
          (O = [tf, eI, tI, ty, ta, eL, eO, ti, eG, tl, e5]),
          (eb[27] = tl),
          (eb[28] = tf),
          (eb[29] = eI),
          (eb[30] = tI),
          (eb[31] = ty),
          (eb[32] = ta),
          (eb[33] = eO),
          (eb[34] = eL),
          (eb[35] = ti),
          (eb[36] = eG),
          (eb[37] = e5),
          (eb[38] = M),
          (eb[39] = O))
        : ((M = eb[38]), (O = eb[39])),
        (0, g.useLayoutEffect)(M, O),
        eb[40] !== ej
          ? ((q = function (e) {
              ;(null != e && null == e3.current && ej?.(), (e3.current = e), e1(e))
            }),
            (eb[40] = ej),
            (eb[41] = q))
          : (q = eb[41]))
      let tC = q
      eb[42] !== eP || eb[43] !== tC
        ? ((U = function (e) {
            ;(e3.current?.capture?.resolve(null), (eP.current = e), tc(crypto.randomUUID()), tC(null))
          }),
          (eb[42] = eP),
          (eb[43] = tC),
          (eb[44] = U))
        : (U = eb[44])
      let tS = U
      eb[45] !== tC
        ? ((N = function (e) {
            ;(e2(e), e || null == e3.current || (tc(crypto.randomUUID()), tC(null)))
          }),
          (eb[45] = tC),
          (eb[46] = N))
        : (N = eb[46])
      let t_ = N
      eb[47] !== eP ||
      eb[48] !== ts ||
      eb[49] !== eT ||
      eb[50] !== tb ||
      eb[51] !== tC ||
      eb[52] !== td ||
      eb[53] !== eB
        ? ((F = function () {
            !ts ||
              document.hidden ||
              tb.hasWork ||
              null != e3.current ||
              (tb.close(),
              (eP.current = document.activeElement),
              tC({ id: td, originalHtml: eT, originalControls: eB, phase: "editing" }))
          }),
          (eb[47] = eP),
          (eb[48] = ts),
          (eb[49] = eT),
          (eb[50] = tb),
          (eb[51] = tC),
          (eb[52] = td),
          (eb[53] = eB),
          (eb[54] = F))
        : (F = eb[54])
      let tk = F
      function tA(e) {
        return null != e && (e.originalHtml !== eT || (null != e.controls && !s()(e.originalControls, eB)))
      }
      eb[55] !== ts || eb[56] !== eX?.id || eb[57] !== tA || eb[58] !== tC || eb[59] !== eB
        ? ((L = function (e) {
            let t = e3.current
            return (
              !(!ts || document.hidden || null == t || "saving" === t.phase || t.id !== eX?.id || tA(t)) &&
              (tC({ ...t, originalControls: eB, ...e, phase: "editing" }), !0)
            )
          }),
          (eb[55] = ts),
          (eb[56] = eX?.id),
          (eb[57] = tA),
          (eb[58] = tC),
          (eb[59] = eB),
          (eb[60] = L))
        : (L = eb[60])
      let tj = L
      eb[61] !== tj || eb[62] !== eB
        ? ((V = function (e) {
            try {
              if (!Object.hasOwn(e, "modelContent")) return !1
              let t = eC((0, o.vL)({ modelContent: e.modelContent }))
              return tj({ controls: s()(t.modelContent, eB?.modelContent ?? null) ? void 0 : t })
            } catch {
              return !1
            }
          }),
          (eb[61] = tj),
          (eb[62] = eB),
          (eb[63] = V))
        : (V = eb[63])
      let tT = V
      eb[64] !== tC
        ? ((K = function (e) {
            let t = eu.Q3.safeParse(e),
              n = e3.current
            if (!t.success || n?.id !== t.data.session) return !1
            if ("error" in t.data) return (eJ(n.id), !0)
            if (n.capture?.request !== t.data.request) return !1
            let { capture: a } = n
            return (tC({ ...n, capture: void 0 }), a.resolve(t.data), !0)
          }),
          (eb[64] = tC),
          (eb[65] = K))
        : (K = eb[65])
      let tR = K
      eb[66] !== eP ||
      eb[67] !== ts ||
      eb[68] !== tS ||
      eb[69] !== tA ||
      eb[70] !== eM ||
      eb[71] !== tC ||
      eb[72] !== ey
        ? ((z = async function () {
            let e = e3.current
            if (!ts || document.hidden || null == e || "saving" === e.phase || tA(e)) return
            let t = document.activeElement,
              a = { edits: [] }
            if (ey?.editable) {
              let { promise: t, resolve: n } = (0, u.u)(),
                r = { request: crypto.randomUUID(), resolve: n }
              tC({ ...e, phase: "saving", capture: r })
              let o = setTimeout(() => n(null), 5e3)
              ;((a = await t), clearTimeout(o))
            } else tC({ ...e, phase: "saving" })
            if (e3.current?.id !== e.id) return
            if (document.hidden || a?.edits == null) return void tC({ ...e, phase: "failed" })
            let r = null == e.controls ? {} : { controls: e.controls }
            try {
              let t = ey?.applyEdits(a.edits) ?? e.originalHtml
              if (e.layout || a.additions) {
                let { rewriteDashboardLayout: r } = await Promise.all([n.e(122975), n.e(130083)]).then(() => n("KqkS"))
                t = r(t, e.layout, a.additions)
              }
              t !== e.originalHtml && (r.source = { originalHtml: e.originalHtml, html: t })
            } catch {
              e3.current?.id === e.id && tC({ ...e, phase: "unsupported" })
              return
            }
            if (e3.current?.id !== e.id) return
            if (document.hidden) return void tC({ ...e, phase: "failed" })
            if (null == r.source && null == r.controls) return void tS(t)
            null != r.source && (eP.current = t)
            let o = !1
            try {
              o = await eM(r)
            } catch {}
            ;(o || eP.current !== t || (eP.current = null),
              e3.current?.id === e.id && (o ? null == r.source && tS(t) : tC({ ...e, phase: "failed" })))
          }),
          (eb[66] = eP),
          (eb[67] = ts),
          (eb[68] = tS),
          (eb[69] = tA),
          (eb[70] = eM),
          (eb[71] = tC),
          (eb[72] = ey),
          (eb[73] = z))
        : (z = eb[73])
      let tE = z
      eb[74] === Symbol.for("react.memo_cache_sentinel")
        ? (($ = (0, a.jsx)(h.A, { id: "pages.dashboard.saveLayoutChanges", defaultMessage: "Save" })), (eb[74] = $))
        : ($ = eb[74])
      let tD = $
      ;(eb[75] !== tk || eb[76] !== ts || eb[77] !== eX || eb[78] !== e$ || eb[79] !== e4 || eb[80] !== tb.hasWork
        ? ((B =
            null == eX &&
            ts &&
            (0, a.jsx)(I.p, {
              ref: e4,
              appearance: "viewer",
              label: e$.formatMessage({ id: "pages.dashboard.editWidgetState", defaultMessage: "Edit dashboard" }),
              disabled: tb.hasWork,
              onClick: tk,
              children: (0, a.jsx)(y.b5, { icon: { 16: b.Npl, 20: b.aRI } }),
            })),
          (eb[75] = tk),
          (eb[76] = ts),
          (eb[77] = eX),
          (eb[78] = e$),
          (eb[79] = e4),
          (eb[80] = tb.hasWork),
          (eb[81] = B))
        : (B = eb[81]),
        eb[82] !== tv || eb[83] !== ts
          ? ((H = tv && ts && (0, a.jsx)(w.ff, {})), (eb[82] = tv), (eb[83] = ts), (eb[84] = H))
          : (H = eb[84]),
        eb[85] !== tv || eb[86] !== tf || eb[87] !== tb
          ? ((W =
              tv &&
              (0, a.jsx)(ec.Tf, {
                active: tb.active,
                disabled: tb.waiting,
                commentMode: tb.commentMode,
                onToggle: () => {
                  ;(tb.active || tf?.onOpenChange(!1), tb.toggle())
                },
              })),
            (eb[85] = tv),
            (eb[86] = tf),
            (eb[87] = tb),
            (eb[88] = W))
          : (W = eb[88]),
        eb[89] !== ts ||
        eb[90] !== tS ||
        eb[91] !== eX ||
        eb[92] !== e4 ||
        eb[93] !== tE ||
        eb[94] !== tp ||
        eb[95] !== tu
          ? ((G =
              ts &&
              null != eX &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(w.DW, {
                    ref: e4,
                    disabled: tp,
                    onClick: (e) => tS(e.currentTarget),
                    children: (0, a.jsx)(h.A, {
                      id: "pages.dashboard.discardLayoutChanges",
                      defaultMessage: "Discard edits",
                    }),
                  }),
                  (0, a.jsx)(w.DW, {
                    selected: !0,
                    "aria-busy": tp || void 0,
                    disabled: tu,
                    loading: tp,
                    sizingLabels: tD,
                    onClick: () => void tE(),
                    children: tD,
                  }),
                ],
              })),
            (eb[89] = ts),
            (eb[90] = tS),
            (eb[91] = eX),
            (eb[92] = e4),
            (eb[93] = tE),
            (eb[94] = tp),
            (eb[95] = tu),
            (eb[96] = G))
          : (G = eb[96]),
        eb[97] !== B || eb[98] !== H || eb[99] !== W || eb[100] !== G
          ? ((Y = (0, a.jsxs)(a.Fragment, { children: [B, H, W, G] })),
            (eb[97] = B),
            (eb[98] = H),
            (eb[99] = W),
            (eb[100] = G),
            (eb[101] = Y))
          : (Y = eb[101]))
      let tP = Y,
        tM = eX?.controls ?? eB,
        tO = tn?.value
      e: {
        let e
        if (void 0 === tO) {
          let e
          ;(eb[102] !== tM
            ? ((e = null == tM ? null : { modelContent: tM.modelContent }), (eb[102] = tM), (eb[103] = e))
            : (e = eb[103]),
            (Z = e))
          break e
        }
        let t = tM?.modelContent ?? null
        ;(eb[104] !== tO || eb[105] !== t
          ? ((e = { modelContent: t, privateContent: tO }), (eb[104] = tO), (eb[105] = t), (eb[106] = e))
          : (e = eb[106]),
          (Z = e))
      }
      let tq = Z,
        tU = ts && null != eX && !tp && !tu,
        tN = ey?.editable ? eX?.id : void 0,
        tF = tN ? ey?.targets : void 0,
        tL = eX?.capture?.request,
        tV = (function (e) {
          let t,
            n,
            a = (0, r.c)(6),
            { locale: o, messages: i } = (0, f.A)(),
            l = (0, eg.I)(e)
          if (e)
            return (
              a[0] !== i
                ? ((t = Object.fromEntries(Object.entries(i).filter(ef))), (a[0] = i), (a[1] = t))
                : (t = a[1]),
              a[2] !== o || a[3] !== l || a[4] !== t
                ? ((n = { locale: o, messages: t, reduceMotion: l }), (a[2] = o), (a[3] = l), (a[4] = t), (a[5] = n))
                : (n = a[5]),
              n
            )
        })(null != tN),
        tK = tM?.modelContent,
        tz = tK && "object" == typeof tK && !Array.isArray(tK) && "deletedBlocks" in tK ? tK.deletedBlocks : void 0,
        t$ = null == eX && ek.documentState
      ;(eb[107] !== e7 || eb[108] !== eK || eb[109] !== ez
        ? ((Q = e7 && !eK && ez ? (0, p.fM)(e7.pageId) : void 0),
          (eb[107] = e7),
          (eb[108] = eK),
          (eb[109] = ez),
          (eb[110] = Q))
        : (Q = eb[110]),
        eb[111] !== ex || eb[112] !== eS || eb[113] !== ek.linkTarget || eb[114] !== eK
          ? ((J = ex && !eK ? { id: ex, key: eS } : ek.linkTarget),
            (eb[111] = ex),
            (eb[112] = eS),
            (eb[113] = ek.linkTarget),
            (eb[114] = eK),
            (eb[115] = J))
          : (J = eb[115]),
        eb[116] !== tU ||
        eb[117] !== j ||
        eb[118] !== tz ||
        eb[119] !== tb.documentState ||
        eb[120] !== t$ ||
        eb[121] !== Q ||
        eb[122] !== J ||
        eb[123] !== tL ||
        eb[124] !== tN ||
        eb[125] !== tV ||
        eb[126] !== tF ||
        eb[127] !== e5 ||
        eb[128] !== td
          ? ((X = {
              dashboardVisible: e5,
              ...t$,
              dashboardDeletedBlocks: tz,
              dashboardPageUrl: Q,
              dashboardLinkTarget: J,
              dashboardViewerSource: j,
              dashboardEditMode: tU,
              dashboardLayoutResetKey: td,
              dashboardTextSurface: tV,
              dashboardTextSession: tN,
              dashboardTextTargets: tF,
              dashboardTextSaveRequest: tL,
              ...tb.documentState,
            }),
            (eb[116] = tU),
            (eb[117] = j),
            (eb[118] = tz),
            (eb[119] = tb.documentState),
            (eb[120] = t$),
            (eb[121] = Q),
            (eb[122] = J),
            (eb[123] = tL),
            (eb[124] = tN),
            (eb[125] = tV),
            (eb[126] = tF),
            (eb[127] = e5),
            (eb[128] = td),
            (eb[129] = X))
          : (X = eb[129]))
      let tB = X,
        tH = null != eX && (null == ey || eQ === eX.id),
        tW = tH || (!tp && tu) || eX?.phase === "failed" || eX?.phase === "unsupported" || tb.sendFailed,
        tG =
          null != eV.embeddedPageHeaderDensity &&
          (tW
            ? "pt-[var(--page-header-clearance,0px)] [&>*]:[--page-header-clearance:0px]"
            : "[--visualize-banner-inset:var(--page-header-clearance,0px)]")
      ;(eb[130] !== tG
        ? ((ee = (0, i.A)("relative flex h-full min-h-0 flex-1 flex-col", tG)), (eb[130] = tG), (eb[131] = ee))
        : (ee = eb[131]),
        eb[132] !== tH
          ? ((et =
              tH &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "px-4 py-2 text-sm text-secondary",
                children: (0, a.jsx)(h.A, {
                  id: "pages.dashboard.textEditingUnavailable",
                  defaultMessage: "Text editing is unavailable for this dashboard.",
                }),
              })),
            (eb[132] = tH),
            (eb[133] = et))
          : (et = eb[133]),
        eb[134] !== tp || eb[135] !== tu
          ? ((en =
              !tp &&
              tu &&
              (0, a.jsx)("p", {
                role: "status",
                className: "px-4 py-2 text-sm text-secondary",
                children: (0, a.jsx)(h.A, {
                  id: "pages.dashboard.layoutChangesConflict",
                  defaultMessage:
                    "This dashboard changed while you were editing. Discard your edits to see the latest changes.",
                }),
              })),
            (eb[134] = tp),
            (eb[135] = tu),
            (eb[136] = en))
          : (en = eb[136]),
        eb[137] !== eX?.phase || eb[138] !== tu
          ? ((ea =
              !tu &&
              eX?.phase === "unsupported" &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "px-4 py-2 text-sm text-secondary",
                children: (0, a.jsx)(h.A, {
                  id: "pages.dashboard.unsupportedHtmlEdit",
                  defaultMessage:
                    "This change can't be saved in the dashboard's HTML. Adjust your edits or discard them.",
                }),
              })),
            (eb[137] = eX?.phase),
            (eb[138] = tu),
            (eb[139] = ea))
          : (ea = eb[139]),
        eb[140] !== eX?.phase || eb[141] !== tu
          ? ((er =
              !tu &&
              eX?.phase === "failed" &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "px-4 py-2 text-sm text-secondary",
                children: (0, a.jsx)(h.A, {
                  id: "pages.dashboard.layoutChangesSaveFailed",
                  defaultMessage: "Your changes couldn't be saved. Try saving again or discard your edits.",
                }),
              })),
            (eb[140] = eX?.phase),
            (eb[141] = tu),
            (eb[142] = er))
          : (er = eb[142]))
      let tY = null == eX && e5 && ek.panel,
        tZ = tW ? void 0 : eV.embeddedPageHeaderDensity,
        tQ = eV.allowInteractions ?? !0,
        tJ = e5 && null != tN ? tR : void 0,
        tX = ey?.previewHtml,
        t1 = to ? t_ : void 0
      ;(eb[143] !== ek || eb[144] !== tb
        ? ((eo =
            tb.active || null != ek.documentState
              ? (e) => {
                  e && "positions" in e ? ek.onPositions?.(e) : tb.active && tb.onSelect(e)
                }
              : void 0),
          (eb[143] = ek),
          (eb[144] = tb),
          (eb[145] = eo))
        : (eo = eb[145]),
        eb[146] !== tU || eb[147] !== tj
          ? ((ei = tU ? (e) => tj({ layout: e.length > 0 ? e : void 0 }) : void 0),
            (eb[146] = tU),
            (eb[147] = tj),
            (eb[148] = ei))
          : (ei = eb[148]))
      let t0 = e5 ? tn?.save : void 0
      ;(eb[149] !== tT || eb[150] !== tq || eb[151] !== t0 || eb[152] !== eZ || eb[153] !== td
        ? ((el = { widgetId: td, transportId: eZ, modelContentOnly: !0, updatePrivate: t0, state: tq, update: tT }),
          (eb[149] = tT),
          (eb[150] = tq),
          (eb[151] = t0),
          (eb[152] = eZ),
          (eb[153] = td),
          (eb[154] = el))
        : (el = eb[154]),
        eb[155] !== eK || eb[156] !== eV.embeddedFiles
          ? ((es = null == eV.embeddedFiles ? void 0 : { ...eV.embeddedFiles, registerToolRefresh: eK ? void 0 : eY }),
            (eb[155] = eK),
            (eb[156] = eV.embeddedFiles),
            (eb[157] = es))
          : (es = eb[157]),
        eb[158] !== eR ||
        eb[159] !== eT ||
        eb[160] !== eV ||
        eb[161] !== tB ||
        eb[162] !== tZ ||
        eb[163] !== tQ ||
        eb[164] !== tJ ||
        eb[165] !== tX ||
        eb[166] !== t1 ||
        eb[167] !== eo ||
        eb[168] !== ei ||
        eb[169] !== el ||
        eb[170] !== es
          ? ((ed = (0, a.jsx)(C.VisualizationDirectiveRenderer, {
              ...eV,
              embeddedPageContentInset: !0,
              embeddedPageHeaderDensity: tZ,
              allowInteractions: tQ,
              embeddedFrameKey: eR,
              embeddedLoadingFallback: ep.U,
              embeddedHtml: eT,
              onEmbeddedDashboardTextEdits: tJ,
              embeddedDashboardPreviewHtml: tX,
              onEmbeddedDashboardGuestReady: t1,
              onEmbeddedDashboardAnnotation: eo,
              onEmbeddedDashboardLayoutChange: ei,
              sandboxDocumentState: tB,
              sharedWidgetState: el,
              embeddedFiles: es,
            })),
            (eb[158] = eR),
            (eb[159] = eT),
            (eb[160] = eV),
            (eb[161] = tB),
            (eb[162] = tZ),
            (eb[163] = tQ),
            (eb[164] = tJ),
            (eb[165] = tX),
            (eb[166] = t1),
            (eb[167] = eo),
            (eb[168] = ei),
            (eb[169] = el),
            (eb[170] = es),
            (eb[171] = ed))
          : (ed = eb[171]),
        eb[172] !== tb.overlay ||
        eb[173] !== tm ||
        eb[174] !== ee ||
        eb[175] !== et ||
        eb[176] !== en ||
        eb[177] !== ea ||
        eb[178] !== er ||
        eb[179] !== tY ||
        eb[180] !== ed
          ? ((em = (0, a.jsxs)("div", { ref: tm, className: ee, children: [et, en, ea, er, tb.overlay, tY, ed] })),
            (eb[172] = tb.overlay),
            (eb[173] = tm),
            (eb[174] = ee),
            (eb[175] = et),
            (eb[176] = en),
            (eb[177] = ea),
            (eb[178] = er),
            (eb[179] = tY),
            (eb[180] = ed),
            (eb[181] = em))
          : (em = eb[181]))
      let t2 = em
      return (
        eb[182] !== tP ||
        eb[183] !== eH ||
        eb[184] !== tx ||
        eb[185] !== e$ ||
        eb[186] !== tb.toggle ||
        eb[187] !== tb.waiting ||
        eb[188] !== tw
          ? ((eh =
              null != eH &&
              (0, m.createPortal)(
                (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(I.K, { className: tx ? "native-comment-tools" : void 0, children: tP }),
                    tw &&
                      (0, a.jsx)("div", {
                        className: "ms-1.5 inline-flex",
                        children: (0, a.jsx)(v.F, {
                          label: e$.formatMessage(x.X.finish),
                          onFinish: tb.toggle,
                          disabled: tb.waiting,
                        }),
                      }),
                  ],
                }),
                eH,
              )),
            (eb[182] = tP),
            (eb[183] = eH),
            (eb[184] = tx),
            (eb[185] = e$),
            (eb[186] = tb.toggle),
            (eb[187] = tb.waiting),
            (eb[188] = tw),
            (eb[189] = eh))
          : (eh = eb[189]),
        eb[190] !== t2 || eb[191] !== eh
          ? ((ev = (0, a.jsxs)(a.Fragment, { children: [eh, t2] })), (eb[190] = t2), (eb[191] = eh), (eb[192] = ev))
          : (ev = eb[192]),
        ev
      )
    }
    function ew() {
      return crypto.randomUUID()
    }
    function eC(e) {
      let t = e.modelContent
      if (null == t || "object" != typeof t || Array.isArray(t) || !Array.isArray(t.layout)) return e
      let n = { ...t }
      return (delete n.layout, { modelContent: Object.keys(n).length ? n : null })
    }
  },
  jQvD(e, t, n) {
    var a = n("X6Vn")
    n.d(
      t,
      {},
      {
        E: function (e, t, n) {
          return !(0, a.oY)(e, t) && ((0, a.qf)(e, t, n, { blocksOtherModals: !1 }), !0)
        },
      },
    )
  },
  BvRN(e, t, n) {
    var a = n("jQvD")
    n.d(
      t,
      {},
      {
        c: function (e, t, n, r) {
          return n(a.E)
        },
      },
    )
  },
  xrWq(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl")
    let o = (0, a.vP)(r.u, () => null)
    n.d(t, {}, { _: o })
  },
  NdHc(e, t, n) {
    var a = n("meUz"),
      r = n("bnxy"),
      o = n("x9AG")
    let i = g((e) => e.branch),
      l = i.fromMetadata$,
      s = i.fromTarget$,
      d = g((e) => e).fromTarget$,
      c = (0, o.F)({
        method: "git-context",
        getParams: ({ operationSource: e, root: t }) => ({ cwd: (0, a.DIv)(t), operationSource: e }),
      }).fromTarget$,
      u = (0, o.F)({
        method: "list-worktrees",
        getParams: ({ operationSource: e, root: t }) => ({ cwd: (0, a.DIv)(t), operationSource: e }),
        getOptions: ({ operationSource: e, root: t }) => ({
          liveQuery: { method: "list-worktrees", params: { cwd: (0, a.DIv)(t), operationSource: e } },
          staleTime: 1 / 0,
        }),
      }).fromTarget$,
      p = (0, o.F)({
        method: "list-worktrees",
        getParams: ({ operationSource: e, root: t }) => ({ cwd: (0, a.DIv)(t), operationSource: e }),
        getOptions: ({ operationSource: e, root: t }) => ({
          liveQuery: { method: "list-worktrees", params: { cwd: (0, a.DIv)(t), operationSource: e } },
          select: ({ worktrees: e }) => {
            let n = e.find((e) => (0, r.y7)(e.root, t))
            return n?.headRef.type === "detached" ? n.headRef.sha : null
          },
          staleTime: 1 / 0,
        }),
      }).fromTarget$
    function g(e) {
      return (0, o.F)({
        method: "current-branch",
        getParams: (e) => ({ operationSource: e.operationSource, root: e.root }),
        getOptions: (t) => {
          let n = { operationSource: t.operationSource, root: t.root }
          return {
            liveQuery: !1 === t.retainRepoWatch ? void 0 : { method: "current-branch", params: n },
            select: e,
            staleTime: 1 / 0,
          }
        },
      })
    }
    n.d(t, {}, { $v: p, Ci: l, Ko: s, ND: d, VI: u, _X: c })
  },
  OTo8(e, t, n) {
    var a = n("niyd"),
      r = n("fo2r"),
      o = n("NdHc")
    n.d(
      t,
      {},
      {
        v: function (e, t, n, i) {
          let l,
            s,
            d = (0, a.c)(8),
            c = i?.enabled ?? !0
          d[0] !== e || d[1] !== t
            ? ((l = null == e ? null : { cwd: e, hostConfig: t }), (d[0] = e), (d[1] = t), (d[2] = l))
            : (l = d[2])
          let u = i?.retainRepoWatch
          return (
            d[3] !== n || d[4] !== c || d[5] !== l || d[6] !== u
              ? ((s = { enabled: c, operationSource: n, lookup: l, retainRepoWatch: u }),
                (d[3] = n),
                (d[4] = c),
                (d[5] = l),
                (d[6] = u),
                (d[7] = s))
              : (s = d[7]),
            (0, r._U)(o.Ko, s)
          )
        },
      },
    )
  },
  xjn7(e, t, n) {
    var a = n("SZCv"),
      r = n.n(a),
      o = n("fo2r"),
      i = n("ASxG"),
      l = n("SPnB"),
      s = n("OWtl"),
      d = n("kpIY"),
      c = n("Nwp9")
    let u = i.Ikc({
        savedSearches: i
          .YOg(
            i.Ikc({
              id: i.YjP().optional(),
              href: i.YjP().regex(/^\/space(?:\/d\/library%3Acollection%3Ashared-with-me)?\?/u),
              name: i.YjP().optional(),
              customName: i.YjP().optional(),
            }),
          )
          .catch([]),
        viewMode: i
          .k5n(["grid", "list"])
          .optional()
          .catch(void 0),
        hiddenProviders: i
          .YOg(
            i.k5n(["native", "native_shared", "google_drive", "box", "dropbox", "sharepoint", "onedrive", "imanage"]),
          )
          .catch([]),
        accountVisibility: i.g1P(i.YjP(), i.zMY()).catch({}),
        lastTab: i.k5n(["suggested", "folders", "images", "all", "favorites"]).catch("suggested"),
      }),
      p = u.parse({}),
      g = (0, c.Kn)(h, void 0),
      m = (0, o.i1)(s.u, (e, { get: t }) => u.safeParse(t(g, e)).data ?? p, { isEqual: r() })
    function f({ accountId: e, userId: t }) {
      return null == t ? null : JSON.stringify([e, t])
    }
    function h(e) {
      return `library-display-preferences:${e}`
    }
    n.d(
      t,
      {},
      {
        Nf: function (e) {
          let t = e.get(l.chatGptAuthenticatedAccountId$)
          if (null == t || "allowed" !== e.get(l.qz)) return "/library"
          let n = f({ accountId: t, userId: e.get(l.chatGptAuthenticatedUserId$) }),
            a = null == n ? void 0 : e.get(m, n).lastTab
          return null == a || "suggested" === a ? "/library" : `/library?tab=${a}`
        },
        XS: f,
        by: m,
        j$: p,
        pV: function (e, t, n) {
          let a = h(t)
          ;((0, d.EG)(a, { entries: Object.fromEntries(Object.entries(n).map(([e, t]) => [e, { value: t }])) }),
            e.set(g, t, (0, d.TB)(a, void 0)))
        },
      },
    )
  },
  RZZB(e, t, n) {
    n.d(t, { Vs: () => b, WK: () => v, xD: () => y })
    var a = n("alUj"),
      r = n("fo2r"),
      o = n("Uokk"),
      i = n("SPnB"),
      l = n("SGsN"),
      s = n("NRR1"),
      d = n("OWtl"),
      c = n("niyd"),
      u = n("on57"),
      p = n("bVeK"),
      g = n("RNul"),
      m = n("dClc")
    function f(e) {
      let t,
        n,
        r,
        o,
        i,
        l,
        s,
        d,
        f,
        h,
        v,
        b,
        y = (0, c.c)(32),
        { completed: I, pendingTitle: x, successTitle: w, testId: C, onClose: S } = e
      ;(y[0] !== I ? ((t = !I && (0, a.jsx)(g.y, { className: "icon-sm" })), (y[0] = I), (y[1] = t)) : (t = y[1]),
        y[2] !== t
          ? ((n = (0, a.jsx)("span", {
              className: "col-start-1 row-start-1 flex items-center justify-center",
              children: t,
            })),
            (y[2] = t),
            (y[3] = n))
          : (n = y[3]))
      let _ = I ? "opacity-100" : "opacity-0"
      ;(y[4] !== _
        ? ((r = (0, u.A)(
            "col-start-1 row-start-1 flex items-center justify-center text-success transition-opacity duration-basic motion-reduce:transition-none",
            _,
          )),
          (y[4] = _),
          (y[5] = r))
        : (r = y[5]),
        y[6] === Symbol.for("react.memo_cache_sentinel") ? ((o = (0, a.jsx)(p.ALZ, {})), (y[6] = o)) : (o = y[6]),
        y[7] !== r ? ((i = (0, a.jsx)("span", { className: r, children: o })), (y[7] = r), (y[8] = i)) : (i = y[8]),
        y[9] !== n || y[10] !== i
          ? ((l = (0, a.jsxs)("span", {
              className: "grid place-items-center leading-none",
              "aria-hidden": "true",
              children: [n, i],
            })),
            (y[9] = n),
            (y[10] = i),
            (y[11] = l))
          : (l = y[11]))
      let k = I ? "opacity-0" : "opacity-100"
      ;(y[12] !== k
        ? ((s = (0, u.A)("col-start-1 row-start-1 transition-opacity duration-basic motion-reduce:transition-none", k)),
          (y[12] = k),
          (y[13] = s))
        : (s = y[13]),
        y[14] !== I || y[15] !== x || y[16] !== s
          ? ((d = (0, a.jsx)("span", {
              className: s,
              "aria-hidden": I,
              role: "status",
              "aria-atomic": "true",
              children: x,
            })),
            (y[14] = I),
            (y[15] = x),
            (y[16] = s),
            (y[17] = d))
          : (d = y[17]))
      let A = I ? "opacity-100" : "opacity-0"
      y[18] !== A
        ? ((f = (0, u.A)("col-start-1 row-start-1 transition-opacity duration-basic motion-reduce:transition-none", A)),
          (y[18] = A),
          (y[19] = f))
        : (f = y[19])
      let j = !I
      return (
        y[20] !== w || y[21] !== f || y[22] !== j
          ? ((h = (0, a.jsx)("span", {
              className: f,
              "aria-hidden": j,
              role: "status",
              "aria-atomic": "true",
              children: w,
            })),
            (y[20] = w),
            (y[21] = f),
            (y[22] = j),
            (y[23] = h))
          : (h = y[23]),
        y[24] !== d || y[25] !== h
          ? ((v = (0, a.jsxs)("span", { className: "grid min-w-0 select-none", children: [d, h] })),
            (y[24] = d),
            (y[25] = h),
            (y[26] = v))
          : (v = y[26]),
        y[27] !== S || y[28] !== v || y[29] !== l || y[30] !== C
          ? ((b = (0, a.jsx)(m.T, { level: "info", onClose: S, testId: C, leading: l, title: v })),
            (y[27] = S),
            (y[28] = v),
            (y[29] = l),
            (y[30] = C),
            (y[31] = b))
          : (b = y[31]),
        b
      )
    }
    function h(e) {
      let t,
        n = (0, c.c)(4),
        { state$: o, testId: i, onClose: l } = e,
        s = (0, r.Ul)(o)
      return (
        n[0] !== l || n[1] !== s || n[2] !== i
          ? ((t = (0, a.jsx)(f, { ...s, testId: i, onClose: l })), (n[0] = l), (n[1] = s), (n[2] = i), (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    function v(e, t, n) {
      let o,
        c,
        u = (0, r.vP)(d.u, { ...t, completed: !1 }),
        p = e.get(i.chatGptAuthenticatedAccountId$),
        g = e.get(i.chatGptAuthenticatedUserId$),
        m = e.get(s.DO),
        f = !1,
        v = e
          .get(l.Id)
          .custom({
            duration: 1 / 0,
            onRemove: b,
            content: ({ close: e }) => (0, a.jsx)(h, { state$: u, testId: n, onClose: e }),
          })
      function b() {
        f || ((f = !0), clearTimeout(o), c?.())
      }
      function y() {
        f || (b(), v.close())
      }
      return (
        (c = e.watch(({ get: e }) => {
          ;(e(i.chatGptAuthenticatedAccountId$) !== p ||
            e(i.chatGptAuthenticatedUserId$) !== g ||
            (null != m && e(s.DO) !== m)) &&
            y()
        })),
        f && c(),
        {
          close: y,
          complete: (n = t) => {
            f || e.get(u).completed || (e.set(u, { ...n, completed: !0 }), (o = setTimeout(y, 5e3)))
          },
        }
      )
    }
    function b(e, t) {
      return v(
        e,
        "page" === t
          ? {
              pendingTitle: (0, a.jsx)(o.A, {
                id: "libraryNext.trash.restoringPage",
                defaultMessage: "Restoring page\u2026",
              }),
              successTitle: (0, a.jsx)(o.A, { id: "libraryNext.trash.pageRestored", defaultMessage: "Page restored" }),
            }
          : {
              pendingTitle: (0, a.jsx)(o.A, {
                id: "libraryNext.trash.restoringFile",
                defaultMessage: "Restoring file\u2026",
              }),
              successTitle: (0, a.jsx)(o.A, { id: "libraryNext.trash.fileRestored", defaultMessage: "File restored" }),
            },
        "library-trash-action-toast",
      )
    }
    function y(e) {
      return v(
        e,
        {
          pendingTitle: (0, a.jsx)(o.A, {
            id: "libraryNext.trash.restoringSpace",
            defaultMessage: "Restoring space\u2026",
          }),
          successTitle: (0, a.jsx)(o.A, { id: "libraryNext.trash.spaceRestored", defaultMessage: "Space restored" }),
        },
        "library-trash-action-toast",
      )
    }
  },
  G07Z(e, t, n) {
    var a = n("SGsN"),
      r = n("POXM"),
      o = n("svjy")
    n.d(
      t,
      {},
      {
        n: async function (e, t, n) {
          let i = await (0, r.gZ)(e, t, n)
          return (
            null != i &&
              e
                .get(a.Id)
                .info(
                  e
                    .get(o.g)
                    .formatMessage(
                      {
                        id: "orbit.feedback.unavailable",
                        defaultMessage:
                          "{reason, select, policy {Your organization has turned off feedback} configuration {Feedback is turned off in your configuration} other {Couldn't verify feedback permissions. Please try again}}",
                        description: "Notice explaining why the Dots feedback form is unavailable",
                      },
                      { reason: i },
                    ),
                ),
            null == i
          )
        },
      },
    )
  },
  YMIZ(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl")
    let o = (0, a.bD)(r.u, (e) => null, void 0, { autoDispose: 6e4 })
    n.d(t, {}, { z: o })
  },
  d3zM(e, t, n) {
    n.d(t, { v: () => h, K: () => m })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("epgf"),
      i = n("a39i"),
      l = n("XVq0"),
      s = n("on57"),
      d = n("AApV"),
      c = n("dJBt")
    n("dN0a")
    var u = n("bIvi"),
      p = n("YCKz")
    let g = {
      containerType: "inline-size",
      "--rail-docked": `${(0, l.os)(!0)}px`,
      "--rail-collapsed": `${(0, l.os)(!1)}px`,
      "--composer-reserve": "118px",
    }
    function m(e) {
      let t,
        n,
        o,
        i,
        l,
        s,
        p = (0, r.c)(18),
        { png: m, canEdit: h, title: v, onPaint: b, onDismiss: y } = e,
        I = void 0 === h || h,
        [x, w] = (0, d.useState)(!1)
      p[0] !== y
        ? ((t = (e) => {
            if (null == e) return
            if (e.complete) {
              if (0 === e.naturalWidth) return void y()
              w(!0)
            }
            let t = setTimeout(y, 1e4)
            return () => clearTimeout(t)
          }),
          (p[0] = y),
          (p[1] = t))
        : (t = p[1])
      let C = (0, u.K)(t),
        S = `data:image/png;base64,${m}`,
        _ = I || void 0
      return (
        p[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = () => w(!0)), (p[2] = n)) : (n = p[2]),
        p[3] !== C || p[4] !== y || p[5] !== S || p[6] !== _ || p[7] !== v
          ? ((o = (0, a.jsx)("img", {
              ref: C,
              src: S,
              className: "slide-sjhiyY",
              "data-editable": _,
              alt: v,
              draggable: !1,
              onLoad: n,
              onError: y,
            })),
            (p[3] = C),
            (p[4] = y),
            (p[5] = S),
            (p[6] = _),
            (p[7] = v),
            (p[8] = o))
          : (o = p[8]),
        p[9] !== I ? ((i = (0, a.jsx)(f, { canEdit: I })), (p[9] = I), (p[10] = i)) : (i = p[10]),
        p[11] !== x || p[12] !== b
          ? ((l = x && (0, a.jsx)(c.X, { requireVisibleAtPaint: !0, onPaint: b })),
            (p[11] = x),
            (p[12] = b),
            (p[13] = l))
          : (l = p[13]),
        p[14] !== o || p[15] !== i || p[16] !== l
          ? ((s = (0, a.jsxs)("div", { className: "size-full bg-surface-canvas", style: g, children: [o, i, l] })),
            (p[14] = o),
            (p[15] = i),
            (p[16] = l),
            (p[17] = s))
          : (s = p[17]),
        s
      )
    }
    function f(e) {
      let t,
        n,
        l,
        d,
        c,
        u,
        p,
        g,
        m,
        f,
        h = (0, r.c)(22),
        { canEdit: v } = e
      if (h[0] !== v) {
        let e = (0, o.BV)("left", "codex")
        ;((c = "rail-QuZGgZ"),
          (u = "true"),
          (p = !0),
          h[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((g = (0, a.jsx)("div", { "data-testid": "slide-preview-stack", className: "stack-JgYpl4" })), (h[9] = g))
            : (g = h[9]),
          (t = "slide-preview-gallery"),
          (n = "gallery-TEAsvn"),
          h[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, a.jsx)("div", {
                className: "flex h-9 shrink-0 items-center px-2 pb-2",
                children: (0, a.jsx)("div", { className: "h-2 w-10 rounded-full bg-border" }),
              })),
              (h[10] = l))
            : (l = h[10]),
          (d = (v ? [0, 1, 2] : [0, 1]).map((t) =>
            (0, a.jsxs)(
              "div",
              {
                className: (0, s.A)("flex shrink-0 rounded-2xl p-2", e.button),
                style: 0 === t ? { backgroundColor: i.Xp } : void 0,
                children: [
                  (0, a.jsx)("span", { className: e.numberText }),
                  (0, a.jsx)("div", {
                    className: (0, s.A)("min-w-0 grow border border-token-border-default bg-border", e.width),
                    style:
                      0 === t ? { ...i.KY, borderColor: "var(--presentation-selection-color)", boxShadow: i.BJ } : i.KY,
                    children: (0, a.jsx)("div", { className: "aspect-video" }),
                  }),
                ],
              },
              t,
            ),
          )),
          (h[0] = v),
          (h[1] = t),
          (h[2] = n),
          (h[3] = l),
          (h[4] = d),
          (h[5] = c),
          (h[6] = u),
          (h[7] = p),
          (h[8] = g))
      } else ((t = h[1]), (n = h[2]), (l = h[3]), (d = h[4]), (c = h[5]), (u = h[6]), (p = h[7]), (g = h[8]))
      return (
        h[11] !== t || h[12] !== n || h[13] !== l || h[14] !== d
          ? ((m = (0, a.jsxs)("div", { "data-testid": t, className: n, children: [l, d] })),
            (h[11] = t),
            (h[12] = n),
            (h[13] = l),
            (h[14] = d),
            (h[15] = m))
          : (m = h[15]),
        h[16] !== c || h[17] !== u || h[18] !== p || h[19] !== g || h[20] !== m
          ? ((f = (0, a.jsxs)("div", { className: c, "aria-hidden": u, inert: p, children: [g, m] })),
            (h[16] = c),
            (h[17] = u),
            (h[18] = p),
            (h[19] = g),
            (h[20] = m),
            (h[21] = f))
          : (f = h[21]),
        f
      )
    }
    function h(e) {
      let t,
        n,
        a = (0, r.c)(6),
        { pageId: o, renderer: i, failed: l } = e,
        s = (0, d.useContext)(p.jV)
      return (
        a[0] !== l || a[1] !== s || a[2] !== o || a[3] !== i
          ? ((t = () => {
              null != s && (l || i?.isCurrent()) && s(o)
            }),
            (n = [l, s, o, i]),
            (a[0] = l),
            (a[1] = s),
            (a[2] = o),
            (a[3] = i),
            (a[4] = t),
            (a[5] = n))
          : ((t = a[4]), (n = a[5])),
        (0, d.useLayoutEffect)(t, n),
        null
      )
    }
  },
  DzlD(e, t, n) {
    var a = n("OtMi"),
      r = n("fEVS")
    let o = a.A,
      i = /^@ChatGPT(?=\s|$)\s*/u
    n.d(
      t,
      {},
      {
        I: function (e, { includeLegacy: t = !0 } = {}) {
          let n = t ? i.exec(e) : null,
            a = null == n ? e : e.slice(n[0].length),
            l = (0, r.FD)(a).find((e) => e.id === o && "comment" === e.source && null == e.orbit && null == e.threadId)
          return null == l
            ? { assigned: null != n, body: a }
            : { assigned: !0, body: a.slice(0, l.from) + a.slice(l.to).replace(/^ /u, "") }
        },
        q: o,
      },
    )
  },
  xPhM(e, t, n) {
    n.d(t, { Z: () => V })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("RqCy"),
      i = n("LPKZ"),
      l = n.n(i),
      s = n("fo2r"),
      d = n("PGrW"),
      c = n("AApV"),
      u = n("OtMi")
    n("njX7")
    var p = n("NRR1"),
      g = n("s8gN"),
      m = n("HHfq"),
      f = n("Rkui"),
      h = n("Tw8q"),
      v = n("MR2J"),
      b = n("zFEE"),
      y = n("oixE"),
      I = n("iPc8"),
      x = n("Bl6U"),
      w = n("OOaz"),
      C = n("rPIX"),
      S = n("a6kU"),
      _ = n("YF6h"),
      k = n("tSEg"),
      A = n("nf3G"),
      j = n("qZzS")
    let T = (0, s.i1)(k.GD, (e, { get: t, scope: n }) => {
      let a = t(C.Px),
        r = (0, j.e)(n)
      if (null != r)
        return "chatgpt-thread" === n.value.routeKind
          ? t(b.FK, { conversationId: (0, w.createChatGptThreadId)(r), origin: null })
          : !!t(S.o, t(A.threadHostId$))
      let o = t(p.DO)
      if (a?.kind === "codex") {
        let n = t(C.rp)
        return (
          a.pageId === e &&
          a.accountId === o &&
          null != n &&
          n.sourceId === a.sourceId &&
          !!t(S.o, t(x.qX, n.conversationId))
        )
      }
      let i = a?.page?.pageId === e && a.page.accountId === o ? a : null,
        l = null == i ? null : t(C.Mg)?.conversationId,
        s = l ?? t(_.d5, { accountId: o, pageId: e }).conversationId
      return null != s && t(b.FK, { conversationId: s, origin: null == l ? "tpp" : (i?.conversationOrigin ?? null) })
    })
    var R = n("UOwN"),
      E = n("rTPf"),
      D = n("hlkZ"),
      P = n("fEVS"),
      M = n("b0Fz"),
      O = n("OWtl"),
      q = n("Rxyo"),
      U = n("DzlD"),
      N = n("I2T5"),
      F = n("VxXY"),
      L = n("l8Pf")
    function V(e) {
      let t,
        n,
        i,
        x,
        w,
        C,
        S,
        _,
        A,
        j,
        V,
        H,
        W,
        G,
        Y,
        Z,
        Q,
        J,
        X,
        ee,
        et,
        en,
        ea,
        er,
        eo,
        ei,
        el,
        es = (0, r.c)(149),
        {
          pageId: ed,
          sideBySideDotId: ec,
          replySource: eu,
          threadId: ep,
          authorAccountUserId: eg,
          authorName: em,
          canMention: ef,
          value: eh,
          initialValue: ev,
          assignedToChatGpt: eb,
          initialAssignedToChatGpt: ey,
          canAssignToChatGpt: eI,
          showAssignmentControl: ex,
          canSelectRecipient: ew,
          sideChat: eC,
          recipientMentionId: eS,
          enforceWorkLimit: e_,
          disabled: ek,
          mode: eA,
          autoFocus: ej,
          onChange: eT,
          onAssignmentChange: eR,
          onCancel: eE,
          onSubmit: eD,
        } = e,
        eP = void 0 === ef || ef,
        eM = void 0 === eI || eI,
        eO = void 0 !== ex && ex,
        eq = void 0 === ew || ew,
        eU = void 0 !== eC && eC,
        eN = void 0 !== e_ && e_,
        eF = void 0 !== ek && ek,
        eL = (0, s.gh)(O.u),
        eV = (0, s.gh)(k.GD),
        eK = ej ?? "create" === eA,
        ez = (0, s.Ul)(D.DO)
      es[0] !== ez || es[1] !== eA || es[2] !== ed || es[3] !== ep
        ? ((t = "reply" === eA && null != ep ? { accountId: ez, pageId: ed, threadId: ep } : void 0),
          (es[0] = ez),
          (es[1] = eA),
          (es[2] = ed),
          (es[3] = ep),
          (es[4] = t))
        : (t = es[4])
      let e$ = t,
        eB = (0, s._U)(null == e$ ? void 0 : F.C, e$),
        eH = (0, s.Ul)(p.jv) ?? eg ?? null,
        eW = (0, s._U)(E.ik, eH) ?? em ?? "",
        eG = (0, s.Ul)(q.y)
      es[5] !== ez || es[6] !== ed
        ? ((n = { accountId: ez, pageId: ed }), (es[5] = ez), (es[6] = ed), (es[7] = n))
        : (n = es[7])
      let eY = (0, s._U)(I.q, n),
        eZ = (0, c.useRef)(null),
        [eQ, eJ] = (0, c.useState)(!1),
        [eX, e1] = (0, c.useState)(null)
      ;(es[8] !== eF || es[9] !== eX || es[10] !== eA || es[11] !== eK
        ? ((i = () => {
            if ("reply" !== eA || !eK || eF || null == eX) return
            let e = eX.view.dom,
              t = e.ownerDocument.defaultView
            if (null == t) return
            let n = t.requestAnimationFrame(() => {
              let t = e
                  .closest("[data-page-comment-card]")
                  ?.querySelector('[data-page-comment-message-id] [contenteditable="true"]'),
                n = e.ownerDocument.activeElement?.closest('[role="dialog"], [role="menu"]')
              null == t && (null == n || "closed" === n.getAttribute("data-state") || n.contains(e)) && eX.focus()
            })
            return () => t.cancelAnimationFrame(n)
          }),
          (x = [eK, eF, eX, eA]),
          (es[8] = eF),
          (es[9] = eX),
          (es[10] = eA),
          (es[11] = eK),
          (es[12] = i),
          (es[13] = x))
        : ((i = es[12]), (x = es[13])),
        (0, c.useLayoutEffect)(i, x))
      let [e0, e2] = (0, c.useState)(void 0 === ev ? "" : ev)
      es[14] !== eA || es[15] !== eL || es[16] !== eO || es[17] !== ec
        ? ((w = () => (eO && "create" === eA ? (0, v.$l)(eL, ec) : void 0)),
          (es[14] = eA),
          (es[15] = eL),
          (es[16] = eO),
          (es[17] = ec),
          (es[18] = w))
        : (w = es[18])
      let [e3, e4] = (0, c.useState)(w),
        e5 = (0, s.Ul)(eO && eq ? v.wb : null),
        [e6, e7] = (0, c.useState)(void 0 !== ey && ey),
        e8 = eB?.body ?? eh ?? e0,
        e9 = eM && (eB?.assignedToChatGpt ?? eb ?? e6),
        [te, tt] = (0, c.useState)(B),
        tn = eB?.mentionId ?? eS ?? te
      es[19] !== tn || es[20] !== eH || es[21] !== eW || es[22] !== eU
        ? ((S =
            null ==
            (C = eU && null != eH ? { id: tn, owner: eH, ownerName: eW, source: "comment", threadId: null } : void 0)
              ? "@ChatGPT "
              : `@ChatGPT ${(0, P.CA)(C, u.A, { backend: "chatgpt", hostId: void 0 })} `),
          (es[19] = tn),
          (es[20] = eH),
          (es[21] = eW),
          (es[22] = eU),
          (es[23] = C),
          (es[24] = S))
        : ((C = es[23]), (S = es[24]))
      let ta = S
      es[25] !== eW
        ? ((_ = (e, t, n) => {
            let a = { id: t, owner: n, ownerName: eW, threadId: null, orbit: e.orbit }
            return `[${(0, P.R9)(a)}](${(0, P.P)(a)}) `
          }),
          (es[25] = eW),
          (es[26] = _))
        : (_ = es[26])
      let tr = _
      es[27] !== eM || es[28] !== e8
        ? ((A = (0, U.I)(e8, { includeLegacy: eM })), (es[27] = eM), (es[28] = e8), (es[29] = A))
        : (A = es[29])
      let to = A,
        ti = e8
      if (!eO && e9 && !to.assigned) {
        let e
        es[30] !== eH || es[31] !== eW
          ? ((e =
              null == eH
                ? "@ChatGPT"
                : `[@ChatGPT](${(0, P.P)({ id: U.q, owner: eH, ownerName: eW, source: "comment" })})`),
            (es[30] = eH),
            (es[31] = eW),
            (es[32] = e))
          : (e = es[32])
        let t = e
        ti = `${t} ${e8}`
      }
      let tl = (0, d.No)((0, o.yv)(null != C && eM ? b.J8 : null)),
        ts = (0, s._U)(!!eN && !tl && T, ed)
      es[33] !== eg || es[34] !== tl || es[35] !== eu
        ? ((j = tl ? eu?.getLinkedChat?.(eg) : void 0), (es[33] = eg), (es[34] = tl), (es[35] = eu), (es[36] = j))
        : (j = es[36])
      let td = j
      es[37] !== ed ? ((V = { pageId: ed, recipient: null }), (es[37] = ed), (es[38] = V)) : (V = es[38])
      let tc = (0, d.No)((0, o.WT)(tl && null == td ? M.N : null, V)),
        tu = td ?? tc?.linkTarget,
        tp = td?.threadId ?? null
      es[39] !== tn || es[40] !== tu || es[41] !== tp
        ? ((H = { ...tu, threadId: tp, mentionId: tn }), (es[39] = tn), (es[40] = tu), (es[41] = tp), (es[42] = H))
        : (H = es[42])
      let tg = H,
        tm = (0, d.No)((0, o.WT)(tl ? b.Vr : null, tg))
      es[43] !== eh || es[44] !== eF || es[45] !== e$ || es[46] !== eT || es[47] !== eL
        ? ((W = (e) => {
            eF ||
              (null != e$ && eL.set(F.C, e$, (t) => (t.body === e ? t : { ...(0, F.V)(t), body: e })),
              null == eh && e2(e),
              eT?.(e))
          }),
          (es[43] = eh),
          (es[44] = eF),
          (es[45] = e$),
          (es[46] = eT),
          (es[47] = eL),
          (es[48] = W))
        : (W = es[48])
      let tf = W
      es[49] !== eb || es[50] !== eF || es[51] !== e$ || es[52] !== eR || es[53] !== eL
        ? ((G = (e) => {
            eF ||
              (null != e$ &&
                eL.set(F.C, e$, (t) => (t.assignedToChatGpt === e ? t : { ...(0, F.V)(t), assignedToChatGpt: e })),
              null == eb && e7(e),
              eR?.(e))
          }),
          (es[49] = eb),
          (es[50] = eF),
          (es[51] = e$),
          (es[52] = eR),
          (es[53] = eL),
          (es[54] = G))
        : (G = es[54])
      let th = G
      es[55] !== eM || es[56] !== th || es[57] !== tf || es[58] !== eA || es[59] !== eO
        ? ((Y = (e, t) => {
            let n = void 0 === t ? e : t
            eO
              ? "reply" === eA && eM && n.startsWith("@ChatGPT ")
                ? tf((0, g.HN)({ kind: "chatgpt" }) + (0, U.I)(n).body)
                : tf(n)
              : (th(eM && (0, U.I)(n).assigned), tf(n))
          }),
          (es[55] = eM),
          (es[56] = th),
          (es[57] = tf),
          (es[58] = eA),
          (es[59] = eO),
          (es[60] = Y))
        : (Y = es[60])
      let tv = Y,
        tb = "create" === eA ? "floating" : void 0
      es[61] !== eH || es[62] !== eW
        ? ((Z = (0, a.jsx)(R.Y, { accountUserId: eH, name: eW })), (es[61] = eH), (es[62] = eW), (es[63] = Z))
        : (Z = es[63])
      let ty = "create" === eA && eK,
        tI = tl ? tg : void 0,
        tx = ti,
        tw = eO ? e8 : to.body
      es[64] !== tw ? ((Q = tw.trim()), (es[64] = tw), (es[65] = Q)) : (Q = es[65])
      let tC = "" !== Q
      ;(es[66] !== eM ||
      es[67] !== tm ||
      es[68] !== eN ||
      es[69] !== ed ||
      es[70] !== tl ||
      es[71] !== eV ||
      es[72] !== eL ||
      es[73] !== eO ||
      es[74] !== tg ||
      es[75] !== ts
        ? ((J = (e, t, n) =>
            tl
              ? t && ("submit" === n ? eL.get(b.Vr, tg) : !0 === tm)
              : !!eN &&
                (t || (!eO && eM && (0, U.I)(e.trimStart()).assigned)) &&
                ("submit" === n ? eV.get(T, ed) : ts)),
          (es[66] = eM),
          (es[67] = tm),
          (es[68] = eN),
          (es[69] = ed),
          (es[70] = tl),
          (es[71] = eV),
          (es[72] = eL),
          (es[73] = eO),
          (es[74] = tg),
          (es[75] = ts),
          (es[76] = J))
        : (J = es[76]),
        es[77] !== eM || es[78] !== ta || es[79] !== eO
          ? ((X = eO
              ? void 0
              : (e) => {
                  let t = (0, U.I)(e, { includeLegacy: eM })
                  return eM && t.assigned ? ta + t.body : t.body
                }),
            (es[77] = eM),
            (es[78] = ta),
            (es[79] = eO),
            (es[80] = X))
          : (X = es[80]),
        es[81] !== eq || es[82] !== eH
          ? ((ee = (e) => eq && ("dot" !== e.kind || null != eH)), (es[81] = eq), (es[82] = eH), (es[83] = ee))
          : (ee = es[83]),
        es[84] !== tr || es[85] !== eH
          ? ((et = null == eH ? void 0 : (e) => tr(e, u.A, eH)), (es[84] = tr), (es[85] = eH), (es[86] = et))
          : (et = es[86]))
      let tS = eO ? N.i : void 0
      es[87] !== eM ||
      es[88] !== eA ||
      es[89] !== e5 ||
      es[90] !== e3?.checked ||
      es[91] !== e3?.recipient ||
      es[92] !== eu ||
      es[93] !== eL ||
      es[94] !== eO
        ? ((en =
            eO && eM
              ? {
                  reply: null == eu ? void 0 : { messageId: eu.messageId, agent: eu.agent },
                  recipient: e3?.recipient,
                  initialChecked: e3?.checked,
                  onPreferenceChange: (e) => {
                    "reply" !== eA && (e4(e), (0, v._B)(eL, e))
                  },
                  primaryDot: e5,
                }
              : void 0),
          (es[87] = eM),
          (es[88] = eA),
          (es[89] = e5),
          (es[90] = e3?.checked),
          (es[91] = e3?.recipient),
          (es[92] = eu),
          (es[93] = eL),
          (es[94] = eO),
          (es[95] = en))
        : (en = es[95])
      let t_ = eP || eM,
        tk = "reply" === eA
      ;(es[96] !== eP || es[97] !== ed || es[98] !== eL
        ? ((ea = (e) => {
            ;(eJ(!0), eP && e.target instanceof HTMLElement && e.target.isContentEditable && (0, y.Y)(eL, ed))
          }),
          (es[96] = eP),
          (es[97] = ed),
          (es[98] = eL),
          (es[99] = ea))
        : (ea = es[99]),
        es[100] === Symbol.for("react.memo_cache_sentinel") ? ((er = () => eJ(!1)), (es[100] = er)) : (er = es[100]))
      let tA = eE ?? l()
      return (
        es[101] !== eM ||
        es[102] !== tf ||
        es[103] !== eF ||
        es[104] !== tr ||
        es[105] !== e$ ||
        es[106] !== eA ||
        es[107] !== eD ||
        es[108] !== eH ||
        es[109] !== eS ||
        es[110] !== eL ||
        es[111] !== eO ||
        es[112] !== C
          ? ((eo = (e, t, n) => {
              let a = e.trim(),
                r = eO ? null : (0, U.I)(a, { includeLegacy: eM }),
                o = n?.kind === "chatgpt" || (eM && r?.assigned === !0),
                i = r?.body.trim() ?? a
              if (eF || "" === i) return
              let l = i
              if (n?.kind === "dot") {
                if (null == eH) return
                l = tr(n, eS ?? crypto.randomUUID(), eH) + i
              } else o && null != C ? (l = `[${(0, P.R9)(C)}](${(0, P.P)(C)}) ${i}`) : eO && !o && (l = (0, N.i)(i))
              if (eD({ body: l, assignedToChatGpt: o, submitSource: t })) {
                "reply" === eA && tf("")
                let e = crypto.randomUUID()
                null != e$ ? eL.set(F.C, e$, (t) => ({ ...t, mentionId: e })) : tt(e)
              }
            }),
            (es[101] = eM),
            (es[102] = tf),
            (es[103] = eF),
            (es[104] = tr),
            (es[105] = e$),
            (es[106] = eA),
            (es[107] = eD),
            (es[108] = eH),
            (es[109] = eS),
            (es[110] = eL),
            (es[111] = eO),
            (es[112] = C),
            (es[113] = eo))
          : (eo = es[113]),
        es[114] !== eM ||
        es[115] !== eP ||
        es[116] !== th ||
        es[117] !== tf ||
        es[118] !== eY ||
        es[119] !== eF ||
        es[120] !== eQ ||
        es[121] !== eG ||
        es[122] !== eH ||
        es[123] !== eW ||
        es[124] !== ed ||
        es[125] !== eO
          ? ((ei = (e) =>
              (0, a.jsx)(h.z, {
                anchorRef: eZ,
                isActive: !eF && eQ,
                children: (0, a.jsx)(f.N, {
                  ...e,
                  className: "w-full",
                  pageId: ed,
                  canMention: eP,
                  authorAccountUserId: eH,
                  authorName: eW,
                  insertChatGptMention: eO && eM,
                  contextualPicks: eG ? [eY.map($)] : void 0,
                  artifactParticipants: eG ? eY.map(z) : void 0,
                  chatGptMentionId: eO ? void 0 : U.q,
                  hasChatGptAssignment: eO ? void 0 : K,
                  onChatGPT:
                    !eM || eO || null == eH
                      ? void 0
                      : (e, t, n, a) => {
                          null != a && (tf((0, U.I)(n).body), th(!1))
                        },
                }),
              })),
            (es[114] = eM),
            (es[115] = eP),
            (es[116] = th),
            (es[117] = tf),
            (es[118] = eY),
            (es[119] = eF),
            (es[120] = eQ),
            (es[121] = eG),
            (es[122] = eH),
            (es[123] = eW),
            (es[124] = ed),
            (es[125] = eO),
            (es[126] = ei))
          : (ei = es[126]),
        es[127] !== ti ||
        es[128] !== tv ||
        es[129] !== eF ||
        es[130] !== ta ||
        es[131] !== tb ||
        es[132] !== Z ||
        es[133] !== ty ||
        es[134] !== tI ||
        es[135] !== tC ||
        es[136] !== J ||
        es[137] !== X ||
        es[138] !== ee ||
        es[139] !== et ||
        es[140] !== tS ||
        es[141] !== en ||
        es[142] !== t_ ||
        es[143] !== tk ||
        es[144] !== ea ||
        es[145] !== tA ||
        es[146] !== eo ||
        es[147] !== ei
          ? ((el = (0, a.jsx)(m.g, {
              "data-comment-layout": tb,
              authorAvatar: Z,
              autoFocus: ty,
              modelTarget: tI,
              editorRef: e1,
              body: tx,
              canSubmit: tC,
              resolveWorkLimitReached: J,
              getSavedBodyForLimit: X,
              isRecipientAvailable: ee,
              savedChatGptBodyPrefix: ta,
              savedDotBodyPrefix: et,
              serializeUnassignedBody: tS,
              recipientControl: en,
              disabled: eF,
              enableSuggestions: t_,
              inputContainerClassName: L.A.PageCommentMentions,
              inputContainerRef: eZ,
              isReply: tk,
              onFocusCapture: ea,
              onBlurCapture: er,
              onBodyChange: tv,
              onCancel: tA,
              onSubmit: eo,
              renderAtMentionList: ei,
            })),
            (es[127] = ti),
            (es[128] = tv),
            (es[129] = eF),
            (es[130] = ta),
            (es[131] = tb),
            (es[132] = Z),
            (es[133] = ty),
            (es[134] = tI),
            (es[135] = tC),
            (es[136] = J),
            (es[137] = X),
            (es[138] = ee),
            (es[139] = et),
            (es[140] = tS),
            (es[141] = en),
            (es[142] = t_),
            (es[143] = tk),
            (es[144] = ea),
            (es[145] = tA),
            (es[146] = eo),
            (es[147] = ei),
            (es[148] = el))
          : (el = es[148]),
        el
      )
    }
    function K(e, t) {
      return (0, U.I)(e, { includeLegacy: !t }).assigned
    }
    function z(e) {
      let { person: t, lastActivityAtMs: n } = e
      return { id: t.id, lastActivityAtMs: n }
    }
    function $(e) {
      let { person: t } = e
      return t
    }
    function B() {
      return crypto.randomUUID()
    }
  },
  gJxc(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl")
    let o = (0, a.bD)(r.u, (e) => null)
    n.d(t, {}, { W: o })
  },
  I2T5(e, t, n) {
    let a = /^&#64;ChatGPT(?=\s|$)/u
    n.d(
      t,
      {},
      {
        i: function (e) {
          return e.replace(/^@ChatGPT(?=\s|$)/u, "&#64;ChatGPT")
        },
        v: function (e) {
          return e.replace(a, "@ChatGPT")
        },
      },
    )
  },
  iZMW(e, t, n) {
    n.d(t, { b: () => $, m: () => B })
    var a = n("alUj"),
      r = n("Uokk"),
      o = n("Oe5x"),
      i = n("PYJe"),
      l = n("PqeH"),
      s = n("a4Nf"),
      d = n("fKDu"),
      c = n("zKju"),
      u = n("niyd"),
      p = n("SHeu"),
      g = n("vxPQ"),
      m = n("F4QN"),
      f = n("LPKZ"),
      h = n.n(f),
      v = n("fo2r"),
      b = n("AApV"),
      y = n("VsZQ"),
      I = n("IWSp"),
      x = n("Xtjz"),
      w = n("nEFs"),
      C = n("hunc"),
      S = n("UOwN"),
      _ = n("hlkZ"),
      k = n("OWtl"),
      A = n("bIvi")
    let j = (0, v.bD)(k.u, (e) => !1)
    var T = n("gJxc"),
      R = n("I2T5"),
      E = n("JyQW"),
      D = n("emwQ"),
      P = n("r5zX"),
      M = n("HgnK"),
      O = n("LQE8"),
      q = n("bVeK"),
      U = n("T1PX"),
      N = n("jQst"),
      F = n("HWbF")
    function L(e) {
      let t,
        n,
        r,
        o,
        i,
        l,
        s,
        d = (0, u.c)(20),
        { floatingLayout: c, label: p, onResolve: g } = e,
        m = (0, U.I)(),
        [f, h] = (0, b.useState)(!1),
        v = (0, b.useRef)(!1),
        y = (0, b.useRef)(null),
        I = (0, b.useRef)(null)
      d[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = async () => {
            let e = y.current
            y.current = null
            try {
              return (await e?.()) === !0
            } catch {
              return !1
            }
          }),
          (d[0] = t))
        : (t = d[0])
      let x = t
      ;(d[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => (
            (v.current = !0),
            () => {
              ;((v.current = !1), I.current?.(), x())
            }
          )),
          (r = [x]),
          (d[1] = n),
          (d[2] = r))
        : ((n = d[1]), (r = d[2])),
        (0, b.useEffect)(n, r))
      let [w, C] = (function () {
        var e
        let t = (0, D.M)(() => ({ current: null, animations: [] })),
          n =
            (function () {
              let e = (0, M.I)(),
                { reducedMotion: t } = (0, b.useContext)(P.Q)
              return "never" !== t && ("always" === t || e)
            })() ?? void 0,
          { skipAnimations: a } = (0, b.useContext)(P.Q),
          r = (0, b.useMemo)(() => (0, O.W)({ scope: t, reduceMotion: n, skipAnimations: a }), [t, n, a])
        return (
          (e = () => {
            ;(t.animations.forEach((e) => e.stop()), (t.animations.length = 0))
          }),
          (0, b.useEffect)(() => () => e(), []),
          [t, r]
        )
      })()
      return (
        d[3] !== C || d[4] !== w || d[5] !== c || d[6] !== g || d[7] !== m || d[8] !== f
          ? ((o = () => {
              if (f || null != y.current) return
              let e = w.current?.closest("[data-popcorn-comment-popover], [data-page-comment-card]"),
                t = c && !m && null != e ? (e.closest("[data-popcorn-comment-popover]") ?? e) : null
              ;((y.current = g), h(!0))
              let n = async () => {
                let e = await x()
                if (v.current && !e) {
                  if (null != t) {
                    let e = C(t, { opacity: 1, scale: 1, y: 0 }, F._Y)
                    ;((I.current = () => e.cancel()), await e)
                  }
                  v.current && h(!1)
                }
              }
              if (null == t) return void n()
              let a = C(t, { opacity: 0, scale: 0.985, y: -4 }, F._Y)
              ;((I.current = () => a.cancel()),
                a.then(() => {
                  null != y.current && n()
                }))
            }),
            (d[3] = C),
            (d[4] = w),
            (d[5] = c),
            (d[6] = g),
            (d[7] = m),
            (d[8] = f),
            (d[9] = o))
          : (o = d[9]),
        d[10] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, a.jsx)(q.ALZ, {})), (d[10] = i)) : (i = d[10]),
        d[11] !== w || d[12] !== c || d[13] !== p || d[14] !== f || d[15] !== o
          ? ((l = (0, a.jsx)(N.B, {
              ref: w,
              floatingLayout: c,
              "aria-label": p,
              color: "ghost",
              disabled: f,
              onClick: o,
              children: i,
            })),
            (d[11] = w),
            (d[12] = c),
            (d[13] = p),
            (d[14] = f),
            (d[15] = o),
            (d[16] = l))
          : (l = d[16]),
        d[17] !== p || d[18] !== l
          ? ((s = (0, a.jsx)(E.m, { content: p, children: l })), (d[17] = p), (d[18] = l), (d[19] = s))
          : (s = d[19]),
        s
      )
    }
    function V(e) {
      let t,
        n,
        i,
        l,
        s,
        d,
        f,
        E,
        D,
        P,
        M,
        O,
        q,
        U,
        N,
        F,
        V,
        $,
        B,
        H,
        W,
        G,
        Y,
        Z,
        Q,
        J,
        X,
        ee,
        et,
        en,
        ea,
        er = (0, u.c)(167),
        {
          pageId: eo,
          taskViewer: ei,
          comment: el,
          thread: es,
          presentation: ed,
          measureRef: ec,
          borderless: eu,
          hasConnector: ep,
          hasPrevious: eg,
          isSelected: em,
          selectLabel: ef,
          sourceLabelId: eh,
          onSelect: ev,
          viewerAuthor: eb,
          viewerAuthorId: ey,
          isResolved: eI,
          isUnread: ex,
          onToggleResolved: ew,
          onEdit: eC,
          onDelete: eS,
          deleteThread: e_,
          onToggleReaction: ek,
          searchQuery: eA,
          expanded: ej,
          onCollapse: eT,
        } = e,
        eR = void 0 !== eu && eu,
        eE = void 0 !== eg && eg,
        eD = void 0 !== eI && eI,
        eP = void 0 === eA ? "" : eA,
        eM = (0, v.gh)(k.u),
        eO = (0, y.A)(),
        eq = (0, v.Ul)(_.DO)
      er[0] !== el.id || er[1] !== eo || er[2] !== eq
        ? ((t = { accountId: eq, pageId: eo, commentId: el.id }),
          (er[0] = el.id),
          (er[1] = eo),
          (er[2] = eq),
          (er[3] = t))
        : (t = er[3])
      let eU = t,
        eN = (0, v._U)(j, eU),
        eF = (0, v._U)(T.W, eU)
      er[4] !== em || er[5] !== ev
        ? ((n = () => (em || ev(), h())), (er[4] = em), (er[5] = ev), (er[6] = n))
        : (n = er[6])
      let eL = (0, A.K)(n),
        [eV, eK] = (0, b.useState)(!1),
        ez = (0, b.useContext)(p.d)
      er[7] !== el.text ? ((i = (0, c.oj)(el.text)), (er[7] = el.text), (er[8] = i)) : (i = er[8])
      let e$ = i,
        eB = eC
      if (null != eC) {
        if ((0, R.v)(el.text) !== el.text) {
          let e
          ;(er[9] !== eC ? ((e = (e) => eC((0, R.i)(e))), (er[9] = eC), (er[10] = e)) : (e = er[10]), (eB = e))
        } else if (e$ !== el.text) {
          let e
          ;(er[11] !== el.text || er[12] !== eC
            ? ((e = (e) => eC((0, c.UW)(el.text, e))), (er[11] = el.text), (er[12] = eC), (er[13] = e))
            : (e = er[13]),
            (eB = e))
        }
      }
      if (
        er[14] !== el.id ||
        er[15] !== el.text ||
        er[16] !== e$ ||
        er[17] !== ed.findMentionLabels ||
        er[18] !== ez ||
        er[19] !== es.threadId
      ) {
        e: {
          let e, t
          if (ez?.threadId !== es.threadId || ez.messageId !== el.id) {
            l = void 0
            break e
          }
          let n = (0, g.G)(el.text, ed.findMentionLabels).map(z).join(""),
            a = (0, o.Mw)((0, o.oe)(e$), void 0, ed.findMentionLabels)
          if (a.startsWith(n)) {
            let e
            ;(er[21] !== ez.matchEnd || er[22] !== ez.matchStart
              ? ((e = { from: ez.matchStart, to: ez.matchEnd }),
                (er[21] = ez.matchEnd),
                (er[22] = ez.matchStart),
                (er[23] = e))
              : (e = er[23]),
              (l = e))
            break e
          }
          let r = (0, C.MB)(n, a, !1)
          if (null == r) {
            l = void 0
            break e
          }
          er[24] !== ez
            ? ((e = (e) => {
                let { high: t } = e
                return t >= ez.matchStart
              }),
              (er[24] = ez),
              (er[25] = e))
            : (e = er[25])
          let i = r.findIndex(e)
          er[26] !== ez
            ? ((t = (e) => {
                let { high: t } = e
                return t >= ez.matchEnd
              }),
              (er[26] = ez),
              (er[27] = t))
            : (t = er[27])
          let s = r.findIndex(t)
          l = i >= 0 && s > i ? { from: i, to: s } : void 0
        }
        ;((er[14] = el.id),
          (er[15] = el.text),
          (er[16] = e$),
          (er[17] = ed.findMentionLabels),
          (er[18] = ez),
          (er[19] = es.threadId),
          (er[20] = l))
      } else l = er[20]
      let eH = l
      er[28] !== eb || er[29] !== ey
        ? ((s = (e) =>
            eb?.userId != null && null != eb.providerId
              ? e.userId === eb.userId && e.providerId === eb.providerId
              : e.id === (eb?.id ?? ey)),
          (er[28] = eb),
          (er[29] = ey),
          (er[30] = s))
        : (s = er[30])
      let eW = s
      if ("openai" === el.author.providerId && "chatgpt" === el.author.userId) {
        let e
        ;(er[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(I.A, { "aria-hidden": !0, className: "size-6" })), (er[31] = e))
          : (e = er[31]),
          (d = e))
      } else if ("openai" === el.author.providerId && null != el.author.userId && "" !== el.author.userId) {
        let e,
          t = eW(el.author) ? (eb?.displayName ?? el.author.displayName) : el.author.displayName
        ;(er[32] !== el.author.avatarUrl || er[33] !== el.author.userId || er[34] !== t
          ? ((e = (0, a.jsx)(S.Y, { accountUserId: el.author.userId, avatarUrl: el.author.avatarUrl, name: t })),
            (er[32] = el.author.avatarUrl),
            (er[33] = el.author.userId),
            (er[34] = t),
            (er[35] = e))
          : (e = er[35]),
          (d = e))
      } else {
        let e
        ;(er[36] !== el.author || er[37] !== ed.icons
          ? ((e = (0, a.jsx)(m.fD, { author: el.author, authorRole: "other", icons: ed.icons })),
            (er[36] = el.author),
            (er[37] = ed.icons),
            (er[38] = e))
          : (e = er[38]),
          (d = e))
      }
      er[39] !== d ||
      er[40] !== el ||
      er[41] !== eW ||
      er[42] !== ed ||
      er[43] !== eP ||
      er[44] !== es ||
      er[45] !== eb?.displayName
        ? ((f = ed.getAuthorPresentation?.(el, es) ?? {
            name: (0, a.jsx)(x.v, {
              query: eP,
              text: eW(el.author) ? (eb?.displayName ?? el.author.displayName) : el.author.displayName,
            }),
            avatar: d,
          }),
          (er[39] = d),
          (er[40] = el),
          (er[41] = eW),
          (er[42] = ed),
          (er[43] = eP),
          (er[44] = es),
          (er[45] = eb?.displayName),
          (er[46] = f))
        : (f = er[46])
      let eG = f,
        eY = el.id
      er[47] !== el.author.displayName || er[48] !== el.author.id
        ? ((E = { id: el.author.id, displayName: el.author.displayName }),
          (er[47] = el.author.displayName),
          (er[48] = el.author.id),
          (er[49] = E))
        : (E = er[49])
      let eZ = el.createdAt,
        eQ = el.editedAt ?? void 0,
        eJ = el.isDeleted ? el.createdAt : void 0
      if (er[50] !== el.reactions || er[51] !== eb || er[52] !== ey) {
        let e
        ;(er[54] !== eb || er[55] !== ey
          ? ((e = (e) => ({
              emoji: e.type,
              count: e.count,
              reactedByMe:
                e.authorIds.includes(eb?.id ?? ey ?? "") ||
                (eb?.userId != null &&
                  null != eb.providerId &&
                  e.authors?.some((e) => e.userId === eb.userId && e.providerId === eb.providerId) === !0),
              reactors: (e.authors ?? []).flatMap(K),
            })),
            (er[54] = eb),
            (er[55] = ey),
            (er[56] = e))
          : (e = er[56]),
          (D = el.reactions.map(e)),
          (er[50] = el.reactions),
          (er[51] = eb),
          (er[52] = ey),
          (er[53] = D))
      } else D = er[53]
      er[57] !== el.createdAt ||
      er[58] !== el.id ||
      er[59] !== e$ ||
      er[60] !== E ||
      er[61] !== eQ ||
      er[62] !== eJ ||
      er[63] !== D
        ? ((P = { id: eY, author: E, body: e$, createdAt: eZ, editedAt: eQ, deletedAt: eJ, reactions: D }),
          (er[57] = el.createdAt),
          (er[58] = el.id),
          (er[59] = e$),
          (er[60] = E),
          (er[61] = eQ),
          (er[62] = eJ),
          (er[63] = D),
          (er[64] = P))
        : (P = er[64])
      let eX = P
      er[65] !== eO
        ? ((M = eO.formatMessage({ id: "codex.space.page.comments.resolve", defaultMessage: "Resolve comment" })),
          (er[65] = eO),
          (er[66] = M))
        : (M = er[66])
      let e1 = M
      er[67] !== ec
        ? ((O = null == ec ? void 0 : (e) => ec(e?.querySelector("[data-page-comment-message-id]") ?? null)),
          (er[67] = ec),
          (er[68] = O))
        : (O = er[68])
      let e0 = el.id
      ;(er[69] !== eR || er[70] !== eU || er[71] !== em || er[72] !== ev || er[73] !== eM
        ? ((q = (e) => {
            let t = e.target
            if (window.getSelection()?.isCollapsed === !1 || !(t instanceof Element) || !e.currentTarget.contains(t))
              return
            let n = t.closest(
              'button, a, form, input, textarea, select, [contenteditable="true"], [role="button"], [role="dialog"], [role="menu"]',
            )
            !(null != n && e.currentTarget.contains(n)) &&
              (eR || null == t.closest("[data-page-comment-collapsed-body]") || eM.set(j, eU, !0), em || ev())
          }),
          (er[69] = eR),
          (er[70] = eU),
          (er[71] = em),
          (er[72] = ev),
          (er[73] = eM),
          (er[74] = q))
        : (q = er[74]),
        er[75] !== em || er[76] !== ev || er[77] !== eV
          ? ((U = (e) => {
              "Escape" !== e.key ||
                e.defaultPrevented ||
                e.nativeEvent.isComposing ||
                !em ||
                eV ||
                (e.preventDefault(),
                e.stopPropagation(),
                e.currentTarget.querySelector("[data-comment-thread-select]")?.focus(),
                ev())
            }),
            (er[75] = em),
            (er[76] = ev),
            (er[77] = eV),
            (er[78] = U))
          : (U = er[78]))
      let e2 = em ? void 0 : ev
      er[79] !== em || er[80] !== ef || er[81] !== eh || er[82] !== e2
        ? ((N = (0, a.jsx)("button", {
            type: "button",
            "data-comment-thread-select": !0,
            "aria-label": ef,
            "aria-describedby": eh,
            "aria-pressed": em,
            className:
              "absolute inset-0 cursor-interaction rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
            onClick: e2,
          })),
          (er[79] = em),
          (er[80] = ef),
          (er[81] = eh),
          (er[82] = e2),
          (er[83] = N))
        : (N = er[83])
      let e3 = es.threadId,
        e4 = eb?.providerId === "openai" ? eb.userId : void 0
      ;(er[84] !== e4 || er[85] !== ei || er[86] !== es
        ? ((F = (0, c.AZ)(es, ei, e4)), (er[84] = e4), (er[85] = ei), (er[86] = es), (er[87] = F))
        : (F = er[87]),
        er[88] !== eG.name
          ? ((V = (0, a.jsx)("span", { className: "truncate", children: eG.name })), (er[88] = eG.name), (er[89] = V))
          : (V = er[89]),
        er[90] !== eO || er[91] !== ex || er[92] !== ed.labels?.unread || er[93] !== es.threadId
          ? (($ = ex
              ? (0, a.jsx)("span", {
                  className: "size-1.5 shrink-0 rounded-full bg-accent",
                  "aria-label":
                    ed.labels?.unread ?? eO.formatMessage({ id: "comments.unread", defaultMessage: "New reply" }),
                  "data-testid": `artifact-comment-unread-${es.threadId}`,
                })
              : null),
            (er[90] = eO),
            (er[91] = ex),
            (er[92] = ed.labels?.unread),
            (er[93] = es.threadId),
            (er[94] = $))
          : ($ = er[94]),
        er[95] !== V || er[96] !== $
          ? ((B = (0, a.jsxs)("span", { className: "flex min-w-0 items-center gap-1.5", children: [V, $] })),
            (er[95] = V),
            (er[96] = $),
            (er[97] = B))
          : (B = er[97]),
        er[98] !== eG || er[99] !== B
          ? ((H = { ...eG, name: B }), (er[98] = eG), (er[99] = B), (er[100] = H))
          : (H = er[100]),
        er[101] !== el.isDeleted
          ? ((W = el.isDeleted
              ? (0, a.jsx)(r.A, { id: "artifactComments.deletedComment", defaultMessage: "Comment deleted" })
              : void 0),
            (er[101] = el.isDeleted),
            (er[102] = W))
          : (W = er[102]))
      let e5 = eb?.id ?? ey ?? (eW(el.author) ? el.author.id : void 0),
        e6 = !eD && null != ek,
        e7 = ej || eN || "" !== eP
      ;(er[103] !== eU || er[104] !== eM
        ? ((G = () => eM.set(j, eU, !0)), (er[103] = eU), (er[104] = eM), (er[105] = G))
        : (G = er[105]),
        er[106] !== eU || er[107] !== eH || er[108] !== eT || er[109] !== eM || er[110] !== eP
          ? ((Y =
              eP || null != eH
                ? void 0
                : () => {
                    ;(eM.set(j, eU, !1), eT?.())
                  }),
            (er[106] = eU),
            (er[107] = eH),
            (er[108] = eT),
            (er[109] = eM),
            (er[110] = eP),
            (er[111] = Y))
          : (Y = er[111]))
      let e8 = em ? void 0 : ev
      return (
        er[112] !== ek
          ? ((Z = (e) => {
              let { emoji: t } = e
              return ek?.(t)
            }),
            (er[112] = ek),
            (er[113] = Z))
          : (Z = er[113]),
        er[114] !== eU || er[115] !== eM
          ? ((Q = (e) => eM.set(T.W, eU, e)), (er[114] = eU), (er[115] = eM), (er[116] = Q))
          : (Q = er[116]),
        er[117] !== eF || er[118] !== eL || er[119] !== Q
          ? ((J = { value: eF, onEditorMount: eL, onChange: Q }),
            (er[117] = eF),
            (er[118] = eL),
            (er[119] = Q),
            (er[120] = J))
          : (J = er[120]),
        er[121] !== e_ || er[122] !== eS
          ? ((X = null == eS || e_ ? void 0 : () => !1 !== eS()), (er[121] = e_), (er[122] = eS), (er[123] = X))
          : (X = er[123]),
        er[124] !== e_ || er[125] !== eS
          ? ((ee = null != eS && e_ ? () => !1 !== eS() : void 0), (er[124] = e_), (er[125] = eS), (er[126] = ee))
          : (ee = er[126]),
        er[127] !== eR || er[128] !== eD || er[129] !== ew || er[130] !== e1
          ? ((et =
              eD || null == ew
                ? null
                : (0, a.jsx)(L, { floatingLayout: eR, label: e1, onResolve: async () => (await ew()) === !0 })),
            (er[127] = eR),
            (er[128] = eD),
            (er[129] = ew),
            (er[130] = e1),
            (er[131] = et))
          : (et = er[131]),
        er[132] !== eR ||
        er[133] !== eB ||
        er[134] !== eH ||
        er[135] !== ep ||
        er[136] !== eE ||
        er[137] !== eD ||
        er[138] !== eX ||
        er[139] !== eo ||
        er[140] !== eV ||
        er[141] !== eP ||
        er[142] !== F ||
        er[143] !== H ||
        er[144] !== W ||
        er[145] !== e5 ||
        er[146] !== e6 ||
        er[147] !== e7 ||
        er[148] !== G ||
        er[149] !== Y ||
        er[150] !== e8 ||
        er[151] !== Z ||
        er[152] !== J ||
        er[153] !== X ||
        er[154] !== ee ||
        er[155] !== et ||
        er[156] !== ei ||
        er[157] !== es.threadId
          ? ((en = (0, a.jsx)(w._, {
              floatingLayout: eR,
              pageId: eo,
              threadId: e3,
              message: eX,
              sidechat: F,
              authorPresentation: H,
              bodyContent: W,
              viewerId: e5,
              taskViewer: ei,
              revealTarget: !1,
              resolved: eD,
              writable: e6,
              hasConnector: ep,
              hasPrevious: eE,
              expanded: e7,
              findMatch: eH,
              searchQuery: eP,
              onExpand: G,
              onCollapse: Y,
              onSelect: e8,
              reactionPickerOpen: eV,
              onReactionPickerChange: eK,
              onReaction: Z,
              onEdit: eB,
              editDraft: J,
              onDelete: X,
              onDeleteThread: ee,
              action: et,
            })),
            (er[132] = eR),
            (er[133] = eB),
            (er[134] = eH),
            (er[135] = ep),
            (er[136] = eE),
            (er[137] = eD),
            (er[138] = eX),
            (er[139] = eo),
            (er[140] = eV),
            (er[141] = eP),
            (er[142] = F),
            (er[143] = H),
            (er[144] = W),
            (er[145] = e5),
            (er[146] = e6),
            (er[147] = e7),
            (er[148] = G),
            (er[149] = Y),
            (er[150] = e8),
            (er[151] = Z),
            (er[152] = J),
            (er[153] = X),
            (er[154] = ee),
            (er[155] = et),
            (er[156] = ei),
            (er[157] = es.threadId),
            (er[158] = en))
          : (en = er[158]),
        er[159] !== el.id ||
        er[160] !== ef ||
        er[161] !== O ||
        er[162] !== q ||
        er[163] !== U ||
        er[164] !== N ||
        er[165] !== en
          ? ((ea = (0, a.jsxs)("div", {
              ref: O,
              className: "relative",
              "data-comment-id": e0,
              role: "group",
              "aria-label": ef,
              onClick: q,
              onKeyDown: U,
              children: [N, en],
            })),
            (er[159] = el.id),
            (er[160] = ef),
            (er[161] = O),
            (er[162] = q),
            (er[163] = U),
            (er[164] = N),
            (er[165] = en),
            (er[166] = ea))
          : (ea = er[166]),
        ea
      )
    }
    function K(e) {
      return null == e.id ? [] : [{ id: e.id, displayName: e.displayName }]
    }
    function z(e) {
      return e.text
    }
    function $(e, t = null) {
      return {
        unified: !0,
        labels: {
          detached: (0, a.jsx)(r.A, {
            id: "pages.native.comments.originalContentDeleted",
            defaultMessage: "Original content deleted",
          }),
        },
        renderSurface: ({ selected: e, borderless: t, children: n }) =>
          (0, a.jsx)("div", {
            className: "contents",
            "data-comment-layout": t ? "floating" : void 0,
            children: (0, a.jsx)(d.G, { selected: e, borderless: !0, inPanel: !t, children: n }),
          }),
        getSearchableText: B,
        renderMessage: (n) => (0, a.jsx)(V, { ...n, pageId: e, taskViewer: t }),
        renderResolvedFooter: (e) => (0, a.jsx)(s.D, { ...e }),
        renderRepliesDisclosure: (e) => (0, a.jsx)(i.g, { ...e }),
        getReplyPreview: (e) => (0, l.d)(e, 320, 42),
      }
    }
    function B(e) {
      return (0, o.Mw)((0, o.oe)((0, c.oj)(e)))
    }
  },
  VxXY(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl")
    let o = (0, a.bD)(r.u, (e) => ({ mentionId: crypto.randomUUID() }))
    n.d(
      t,
      {},
      {
        C: o,
        V: function (e) {
          return null == e.submission
            ? e
            : { body: e.body, assignedToChatGpt: e.assignedToChatGpt, mentionId: crypto.randomUUID() }
        },
      },
    )
  },
  ZcWI(e, t, n) {
    var a = n("rYAq"),
      r = n("Nh13")
    function o(e, t) {
      if (1 === t.model_dil_v2.editableSource) return t
      if (!Array.isArray(t.model_dil_v2.documentWidgetPrograms)) return null
      let n = (0, a.HZ)(e, t, { preserveSource: !0, importSavedWidgetLayout: !0 })
      return n?.metadata.model_dil_v2.editableSource === 1 ? n.metadata : null
    }
    n.d(
      t,
      {},
      {
        l: o,
        w: function (e, t) {
          if (null == e || null == t || (1 !== t.model_dil_v2.editableSource && "string" != typeof t.model_dil_v2.code))
            return null
          let n = t
          ;(null != t.page_image_edits || null != t.page_image_hidden) && (n = o(e, t) ?? t)
          let i = n.model_dil_v2.compiledSource,
            l = 1 === n.model_dil_v2.editableSource
          if (l || "string" == typeof i) {
            let t = (0, a.P0)(e, n)
            if (null == t) return null
            n = t
          } else if (t.model_dil_v2.sourceFingerprint !== (0, r.D)(e)) return null
          let s = {
            ...n.model_dil_v2,
            ...(l ? { pageDocumentSource: e } : {}),
            ...("string" == typeof i ? { pageProseSource: e } : {}),
            contentReferences: n.content_references ?? [],
            widgetViewState: t.view_state?.widgets ?? {},
            ...(l && null != n.page_image_edits ? { pageImageEdits: n.page_image_edits } : {}),
            ...(l && null != n.page_image_hidden ? { pageImageHidden: n.page_image_hidden } : {}),
          }
          null != t.source_message_id && (s.sourceMessageId = t.source_message_id)
          let d = t.view_state?.root
          return {
            version: 1,
            format: "model_dil_v2",
            value: s,
            viewState: null == d || "object" != typeof d || Array.isArray(d) ? void 0 : d,
          }
        },
      },
    )
  },
  CzGX(e, t, n) {
    n.d(t, { l: () => p })
    var a = n("yi0u"),
      r = n("rYAq"),
      o = n("zSQm"),
      i = n("ZcWI"),
      l = n("Ph7x")
    function s(e, t, n) {
      let { tag: a } = e,
        r = { ...e.props },
        o = t
      function i(e, t, a) {
        let r = n.marks[e]
        ;((o = r.removeFromSet(o)), t && (o = r.create({ dilTemplate: a }).addToSet(o)))
      }
      let s = r.weight
      if (
        "bold" === a &&
        ("normal" === s || "medium" === s) &&
        Object.keys(r).every((e) => "weight" === e || "key" === e)
      )
        return { template: (0, l.l4)("text", { inline: !0, ...r }), marks: n.marks.strong.removeFromSet(o) }
      if (!["text", "title", "caption", "label"].includes(a)) return { template: e, marks: o }
      let d = "text" === a || "title" === a
      if ("bold" === s || "semibold" === s || "medium" === s || "normal" === s) {
        let e = "bold" === s || "semibold" === s
        ;(i("strong", e, (0, l.l4)("bold", { weight: s })),
          e && delete r.weight,
          d && "boolean" == typeof r.strong && delete r.strong,
          "title" === a && e && (r.strong = !1))
      } else
        d &&
          null == s &&
          "boolean" == typeof r.strong &&
          (i("strong", r.strong, (0, l.l4)("bold")), "title" === a ? (r.strong = !1) : delete r.strong)
      for (let [e, t, n] of [
        ["italic", "em", "italic"],
        ["underline", "underline", "underline"],
        ["lineThrough", "strikethrough", "strikethrough"],
      ]) {
        if ("text" !== a && ("title" !== a || "italic" !== e)) continue
        let o = r[e],
          s = "underline" === e && "dotted" === o
        if ("boolean" == typeof o || s) {
          if ("underline" === e && !0 === r.lineThrough) {
            delete r[e]
            continue
          }
          ;(i(t, !1 !== o, s ? (0, l.l4)("text", { inline: !0, underline: "dotted" }) : (0, l.l4)(n)), delete r[e])
        }
      }
      return { template: (0, l.l4)(a, r), marks: o }
    }
    var d = n("YG86")
    function c(e) {
      return { tag: e.attrs.tag, props: e.attrs.props, open: e.attrs.prefix, close: e.attrs.suffix }
    }
    var u = n("WNpX")
    function p(e, t, n, p) {
      if (null == e.nodes[u.qx] || "dil" !== n.source_format) return null
      try {
        let h = (0, i.l)(t, n)
        if (null == h) return null
        let v = (0, r.readPageDilModelDocument)(t, h),
          b = (function e(t, n, i, p, h, v = !1) {
            let b = t[0]?.start ?? 0
            return t.flatMap((t) => {
              var y, I, x
              let w = i.module.source.slice(b, t.start)
              if (((b = t.end), "break" === t.kind)) return []
              if ((0, r.oU)(t)) return p.nodes.horizontal_rule.createChecked({ before: w })
              if ("element" === t.kind && "page-editable-prose" === t.tag) {
                let e = i.regions.get(t.id)
                if (null == e) throw TypeError("Missing DIL prose region")
                return (function e(t, n, i, d, c = []) {
                  let p = []
                  for (let g of t) {
                    let t = (function t(n, i, d, c, p = []) {
                        let g,
                          m = p
                        for (let e of n.marks ?? []) {
                          let t = (0, r.Uc)(i, e.attrs.template)
                          if (null == t) throw TypeError("Missing DIL inline template")
                          if (
                            null != t.props.key &&
                            ["bold", "italic", "underline", "strikethrough", "text", "caption", "label"].includes(t.tag)
                          ) {
                            let { key: e, ...n } = t.props,
                              a = (0, l.l4)("text", { inline: !0, key: e })
                            null != t.referenceIndexes && (a.referenceIndexes = t.referenceIndexes)
                            let r = d.marks[u.yz],
                              o = m.filter((e) => e.type === r && e.attrs.dilTemplate?.props.key != null).length
                            if (
                              ((m = r.create({ dilTemplate: a, keyDepth: o }).addToSet(m)),
                              "text" === t.tag && !1 !== n.inline && Object.keys(n).every((e) => "inline" === e))
                            )
                              continue
                            t = (0, l.l4)(t.tag, n)
                          }
                          let a = s(t, m, d),
                            { template: c } = a
                          m = a.marks
                          let p = { text_style: u.yz, bold: "strong", italic: "em" },
                            g = "text" === c.tag ? u.yz : (p[e.type] ?? e.type),
                            f = {}
                          if ("link" === g) {
                            if ("string" != typeof c.props.href) throw TypeError("Invalid DIL link destination")
                            if (e.plainLink && "text" === n.type) {
                              let e = d.nodes[u.qx]?.spec.pageMentionFromLink?.(d, n.text ?? "", c.props.href)
                              if (null != e) return e.mark(m)
                            }
                            f = { href: c.props.href, disabled: null == (0, o.av)(c.props.href) }
                          }
                          let h = d.marks[g]
                          ;(g !== u.yz && (m = h.removeFromSet(m)),
                            (m = h.create({ dilTemplate: c, ...f }).addToSet(m)))
                        }
                        if ("text" === n.type) return d.text(n.text ?? "", m)
                        if ("dil_inline" === n.type) {
                          let e = String(n.attrs?.id),
                            t = i.atoms[e]
                          if (null == t) throw TypeError("Missing DIL inline widget")
                          let a = (0, r.readPageDilModelDocument)(t.source, c),
                            o = a.module.roots[0]
                          if (null == o || 1 !== a.module.roots.length)
                            throw TypeError("Invalid DIL inline widget source")
                          return d.nodes[u.$m].createChecked(
                            {
                              identity: a.module.roots.map(f).join("|"),
                              source: t.source,
                              snapshot: (0, r.$M)(o, a.module, c, { nativeImageEditing: !0 }),
                            },
                            null,
                            m,
                          )
                        }
                        let h = (0, r.Uc)(i, n.attrs?.template)
                        if (null == h) throw TypeError("Missing DIL block template")
                        let v = n.content?.[0],
                          b = n
                        if (
                          ("paragraph" === n.type && "checkbox" === h.tag
                            ? (g = h)
                            : "list_item" === n.type &&
                              v?.type === "paragraph" &&
                              ((g = (0, r.Uc)(i, v.attrs?.template)), (b = v)),
                          g?.tag === "checkbox")
                        ) {
                          let a = d.nodes.task_list_item.createChecked(
                            {
                              dilTemplate: "list_item" === n.type ? h : null,
                              dilCheckboxTemplate: g,
                              checked: (g.props.checked ?? g.props.defaultChecked) === !0,
                            },
                            [
                              d.nodes.paragraph.createChecked(
                                null,
                                (b.content ?? []).map((e) => t(e, i, d, c, m)),
                              ),
                              ...e("list_item" === n.type ? (n.content ?? []).slice(1) : [], i, d, c, m),
                            ],
                          )
                          return "list_item" === n.type
                            ? a
                            : d.nodes.list.createChecked({ dilImplicitChecklist: !0 }, a)
                        }
                        let y = n.type
                        "list" === y
                          ? (y = "number" === h.props.marker ? "ordered_list" : "list")
                          : "list_item" === y && (y = "regular_list_item")
                        let I = s(h, m, d),
                          x = {
                            dilTemplate: I.template,
                            lang: n.attrs?.lang ?? null,
                            startingNumber: h.props.start ?? 1,
                            level: (0, a.Pc1)(h.props),
                          }
                        return d.nodes[y].createChecked(x, e(n.content ?? [], i, d, c, I.marks), m)
                      })(g, n, i, d, c),
                      m = p.at(-1)
                    "list" === t.type.name &&
                    null == t.attrs.dilTemplate &&
                    m?.type === t.type &&
                    null == m.attrs.dilTemplate
                      ? (p[p.length - 1] = m.copy(m.content.append(t.content)))
                      : p.push(t)
                  }
                  return p
                })(e.document.content, e.region, p, h).map((e, t) =>
                  e.type.createChecked({ ...e.attrs, before: 0 === t ? w : "" }, e.content, e.marks),
                )
              }
              if ("element" === t.kind && m.has(t.tag) && !i.widgets.has(f(t))) {
                let a = Object.fromEntries(
                    t.props.map((e) => {
                      let t = (0, r.cX)(e.expression)
                      if (null != e.element || null == t || /^on[A-Z]/u.test(e.name))
                        throw TypeError("Dynamic DIL layout")
                      return [e.name, t.value]
                    }),
                  ),
                  o = a.theme ?? n,
                  s = e(t.children, o, i, p, h, ("table-row" === t.tag && !!a.header) || v)
                if (
                  ("table" === t.tag &&
                    (s = (function (e, t, n) {
                      let a = [],
                        r = []
                      function o() {
                        0 !== r.length &&
                          (a.push(
                            n.nodes[u.d4].createChecked(
                              {
                                identity: `${t}:body:${a.length}`,
                                tag: "table-section",
                                props: {},
                                prefix: "",
                                suffix: "",
                              },
                              r,
                            ),
                          ),
                          (r = []))
                      }
                      for (let t of e) {
                        if (t.type.name !== u.d4 || !["table-row", "table-section"].includes(String(t.attrs.tag)))
                          throw TypeError("Unsupported DIL table content")
                        "table-section" === t.attrs.tag ? (o(), a.push(t)) : r.push(t)
                      }
                      return (o(), a)
                    })(s, t.id, p)),
                  "blockquote" === t.tag && s.length > 0)
                ) {
                  let { prefix: e, suffix: n } = g(t, i.module.source),
                    r = (0, l.P0)(h, i.module.source, t.start, t.end)
                  return p.nodes.blockquote.createChecked(
                    {
                      before: w,
                      dilTemplate: {
                        tag: t.tag,
                        props: a,
                        open: e,
                        close: n,
                        ...(null == r ? {} : { listQuoteSplit: r }),
                      },
                    },
                    s,
                  )
                }
                let m = a
                ;("table-section" === t.tag && "string" == typeof o && (m = { ...a, theme: o }),
                  "table-cell" === t.tag && v && (m = { ...a, header: !0 }))
                let f = p.nodes[u.d4].createChecked(
                  {
                    identity: t.id,
                    tag: t.tag,
                    props: a,
                    emptyCellSource:
                      "table-cell" === t.tag && 0 === s.length ? i.module.source.slice(t.start, t.end) : null,
                    presentationProps: m === a ? null : m,
                    before: w,
                    ...g(t, i.module.source),
                  },
                  s,
                )
                return "table" === t.tag
                  ? ((function (e) {
                      let { paragraph: t, table: n, table_cell: a, table_row: r } = e.type.schema.nodes,
                        o = [],
                        i = []
                      for (let n of e.children) {
                        if ("table-section" !== n.attrs.tag) return null
                        let e = o.length
                        for (let [l, s] of (o.push({ before: n.attrs.before, template: c(n) }), n.children.entries())) {
                          if ("table-row" !== s.attrs.tag || 0 === s.childCount) return null
                          let o = []
                          for (let e of s.children) {
                            if ("table-cell" !== e.attrs.tag) return null
                            let r = e.attrs.props,
                              i = r.rowSpan ?? 1,
                              u = r.colSpan ?? 1
                            if (
                              !Number.isInteger(i) ||
                              i < 1 ||
                              i > n.childCount - l ||
                              !Number.isInteger(u) ||
                              u < 1 ||
                              u > 1e3
                            )
                              return null
                            let p = e.childCount ? e.content : d.FK.from(t.create())
                            if (!a.validContent(p)) return null
                            let g = !!(s.attrs.props.header || r.header),
                              m = "center" === r.align ? "center" : null
                            ;("end" === r.align && (m = "right"),
                              o.push(
                                a.createChecked(
                                  {
                                    dilTemplate: { ...c(e), emptySource: e.attrs.emptyCellSource },
                                    before: e.attrs.before,
                                    rowIndex: +!g,
                                    rowspan: i,
                                    colspan: u,
                                    align: m,
                                    pageColumnWidth: "number" == typeof r.width ? r.width : null,
                                  },
                                  p,
                                ),
                              ))
                          }
                          i.push(r.createChecked({ dilTemplate: c(s), before: s.attrs.before, dilSection: e }, o))
                        }
                      }
                      if (!i.length) return null
                      let l = i[0].childCount,
                        s = (e) => 0 === e.attrs.rowIndex,
                        u = i[0].children.every(s),
                        p = u ? i.slice(1) : i,
                        g = p.length > 0 && p.every((e) => s(e.child(0)))
                      return o.some((e) => null != e.template.props.rowDivider) ||
                        i.some(
                          (e, t) =>
                            e.childCount !== l ||
                            e.children.some(
                              (n, a) =>
                                1 !== n.attrs.colspan ||
                                1 !== n.attrs.rowspan ||
                                s(n) !== ((u && 0 === t) || (g && 0 === a)) ||
                                (!0 === e.attrs.dilTemplate.props.header && !0 === n.attrs.dilTemplate.props.header),
                            ),
                        )
                        ? e.type.createChecked({ ...e.attrs, dilTableMetadata: {} }, e.content)
                        : n.createChecked(
                            {
                              dilTemplate: c(e),
                              before: e.attrs.before,
                              dilSections: o,
                              pageLayout: "normal",
                              pageHeaderRow: u,
                              pageHeaderColumn: g,
                              pagePinHeaderRow: !0 === e.attrs.props.stickyHeader,
                            },
                            i,
                          )
                    })(f) ?? f)
                  : f
              }
              return p.nodes[u.je].createChecked({
                staticBadge: (0, r.cR)(t),
                identity: f(t),
                source: i.module.source.slice(t.start, t.end),
                before: w,
                snapshot: ((y = t), (I = i), (x = h), (0, r.$M)(y, I.module, x, { nativeImageEditing: !0 })),
              })
            })
          })(v.tree.roots, void 0, v, e, h),
          y = v.tree.roots.at(0),
          I = v.tree.roots.at(-1)
        return e.nodes[u.qx].createChecked(
          {
            source: t,
            sourceMarkdown: p,
            dilMetadata: h,
            prefix: null == y ? t : t.slice(0, y.start),
            suffix: null == I ? "" : t.slice(I.end),
          },
          0 === b.length ? e.nodes.paragraph.create() : b,
        )
      } catch {
        return null
      }
    }
    function g(e, t) {
      let n = e.children.at(0),
        a = e.children.at(-1)
      if (null != n && null != a) return { prefix: t.slice(e.start, n.start), suffix: t.slice(a.end, e.end) }
      let r = t.slice(e.start, e.end)
      if (r.endsWith("/>")) return { prefix: r.slice(0, -2) + ">", suffix: `</${e.tag}>` }
      let o = r.lastIndexOf("</")
      if (o < 0) throw TypeError("Missing DIL layout closing tag")
      return { prefix: r.slice(0, o), suffix: r.slice(o) }
    }
    let m = new Set([
      "row",
      "col",
      "box",
      "card",
      "grid",
      "grid-item",
      "flow",
      "flow-item",
      "table",
      "table-section",
      "table-row",
      "table-cell",
      "blockquote",
    ])
    function f(e) {
      if ("element" === e.kind) {
        let t = e.props.findLast((e) => "key" === e.name),
          n = null == t ? null : (0, r.cX)(t.expression)
        if (null != n) return `${e.tag}:${JSON.stringify(n.value)}`
      }
      return e.id
    }
  },
  TMtk(e, t, n) {
    ;(n.r(t), n.d(t, { ArtifactFrame: () => aY, PageArtifactEditor: () => aB }))
    var a = n("alUj"),
      r = n("niyd"),
      o = n("ylgz"),
      i = n("vcl5"),
      l = n("on57"),
      s = n("fo2r"),
      d = n("AApV"),
      c = n("ho10"),
      u = n("Uokk"),
      p = n("VsZQ"),
      g = n("F5N3"),
      m = n("HdXD"),
      f = n("ChYf"),
      h = n("uexu"),
      v = n("iQF0"),
      b = n("SPnB"),
      y = n("wKT5"),
      I = n("SZCv"),
      x = n.n(I),
      w = n("YdA6"),
      C = n.n(w),
      S = n("LPKZ"),
      _ = n.n(S),
      k = n("tAfg"),
      A = n("fG8X"),
      j = n("CWeU"),
      T = n("OFP1"),
      R = n("ygO2"),
      E = n("FrrB"),
      D = n("SGsN"),
      P = n("svjy"),
      M = n("NRR1"),
      O = n("Ek4q"),
      q = n("cwbj"),
      U = n("PFjh"),
      N = n("RU3e"),
      F = n("OWtl"),
      L = n("MvVt"),
      V = n("YNnO")
    function K(e) {
      let t,
        n,
        a,
        o,
        i,
        l = (0, r.c)(16),
        { pageId: c, sequence: u, isVisible: p, ready: g } = e,
        m = (0, s.gh)(F.u),
        f = (0, d.useRef)(null)
      l[0] !== p || l[1] !== c || l[2] !== g || l[3] !== u
        ? ((t = () => ({ isVisible: p, view: g() && null != u ? { pageId: c, sequence: u } : null })),
          (l[0] = p),
          (l[1] = c),
          (l[2] = g),
          (l[3] = u),
          (l[4] = t))
        : (t = l[4])
      let h = (0, d.useEffectEvent)(t)
      return (
        l[5] !== h || l[6] !== m
          ? ((n = () =>
              m.watch((e) => {
                let { get: t } = e,
                  n = t(M.DO),
                  a = t(b.o8)
                if ((t(b.Kw), null == n || null == a)) return
                let r = new V.a({ accountId: n, userId: a }, (0, L.Px)(m), (0, U.dj)(m), "native")
                return (
                  r.setEnabled(h().isVisible),
                  r.start(() => h().view),
                  (f.current = () => {
                    ;(r.setEnabled(h().isVisible), r.reportPageView())
                  }),
                  () => {
                    ;((f.current = null), r.dispose())
                  }
                )
              })),
            (l[5] = h),
            (l[6] = m),
            (l[7] = n))
          : (n = l[7]),
        l[8] !== c || l[9] !== m ? ((a = [c, m]), (l[8] = c), (l[9] = m), (l[10] = a)) : (a = l[10]),
        (0, d.useEffect)(n, a),
        l[11] === Symbol.for("react.memo_cache_sentinel") ? ((o = () => f.current?.()), (l[11] = o)) : (o = l[11]),
        l[12] !== p || l[13] !== g || l[14] !== u
          ? ((i = [p, g, u]), (l[12] = p), (l[13] = g), (l[14] = u), (l[15] = i))
          : (i = l[15]),
        (0, d.useEffect)(o, i),
        null
      )
    }
    function z(e) {
      let t,
        n,
        a,
        o,
        i,
        l = (0, r.c)(12),
        { connectionMetrics: c, isVisible: u } = e,
        p = (0, s.gh)(F.u),
        g = (0, d.useRef)(null)
      l[0] !== u ? ((t = () => u), (l[0] = u), (l[1] = t)) : (t = l[1])
      let m = (0, d.useEffectEvent)(t)
      return (
        l[2] !== c || l[3] !== m || l[4] !== p
          ? ((n = () => {
              let e = c?.acquireView(m(), p.get(N.cU))
              g.current = e ?? null
              let t =
                null != e
                  ? p.watch((t) => {
                      let { get: n } = t
                      return e.updateHostVisibility(n(N.cU))
                    })
                  : void 0
              return () => {
                ;((g.current = null), t?.(), e?.release())
              }
            }),
            (l[2] = c),
            (l[3] = m),
            (l[4] = p),
            (l[5] = n))
          : (n = l[5]),
        l[6] !== c || l[7] !== p ? ((a = [c, p]), (l[6] = c), (l[7] = p), (l[8] = a)) : (a = l[8]),
        (0, d.useEffect)(n, a),
        l[9] !== u
          ? ((o = () => g.current?.update(u)), (i = [u]), (l[9] = u), (l[10] = o), (l[11] = i))
          : ((o = l[10]), (i = l[11])),
        (0, d.useEffect)(o, i),
        null
      )
    }
    function $(e) {
      let t,
        n,
        a,
        o,
        i,
        l = (0, r.c)(10),
        { metrics: s, observation: c } = e,
        u = (0, d.useRef)(null)
      l[0] !== c ? ((t = () => c), (l[0] = c), (l[1] = t)) : (t = l[1])
      let p = (0, d.useEffectEvent)(t)
      return (
        l[2] !== s || l[3] !== p
          ? ((n = () => {
              let e = s?.acquireView(p())
              return (
                (u.current = e ?? null),
                () => {
                  ;((u.current = null), e?.release())
                }
              )
            }),
            (l[2] = s),
            (l[3] = p),
            (l[4] = n))
          : (n = l[4]),
        l[5] !== s ? ((a = [s]), (l[5] = s), (l[6] = a)) : (a = l[6]),
        (0, d.useEffect)(n, a),
        l[7] !== c
          ? ((o = () => u.current?.update(c)), (i = [c]), (l[7] = c), (l[8] = o), (l[9] = i))
          : ((o = l[8]), (i = l[9])),
        (0, d.useEffect)(o, i),
        null
      )
    }
    var B = n("hlkZ"),
      H = n("bAhY"),
      W = n("tSEg"),
      G = n("Eq25"),
      Y = n("Y3Vu"),
      Z = n("ijhs"),
      Q = n("ZRhf"),
      J = n("JyQW"),
      X = n("PQcP"),
      ee = n("YgmD"),
      et = n("YVru"),
      en = n("V9QI"),
      ea = n("DRf0"),
      er = n("N6C2"),
      eo = n.n(er),
      ei = n("s9Ao"),
      el = n.n(ei),
      es = n("T9Ja"),
      ed = n("ggnR"),
      ec = n("IYQY"),
      eu = n("MrQ5"),
      ep = n("tWaO"),
      eg = n("bVeK"),
      em = n("UxN3"),
      ef = n("KIKs"),
      eh = n("rTPf"),
      ev = n("t4Rm"),
      eb = n("mSKC")
    function ey(e) {
      var t, n, o, i, l
      let c,
        g,
        m,
        f,
        h,
        v,
        b,
        y,
        I,
        x,
        w,
        C,
        S,
        _,
        k,
        A,
        j,
        T,
        R,
        E,
        P,
        M,
        O,
        q,
        U,
        N,
        L,
        V,
        K,
        z,
        $,
        B = (0, r.c)(114),
        {
          kind: H,
          renderNativeControl: W,
          refresh: G,
          sources: Z,
          onRefreshForEveryone: Q,
          onCacheReferences: ee,
          publication: ea,
        } = e,
        er = (0, s.gh)(F.u),
        ei = (0, p.A)(),
        [ep, ef] = (0, d.useState)(!1),
        [ey, eE] = (0, d.useState)(!1),
        eD = Z?.dataButton,
        eP = (0, d.useRef)(!1),
        eM = G?.dataId ?? Z?.dataId,
        eO = (0, s._U)(null == eM ? null : eb.pg, eM ?? "")
      if (B[0] !== ea || B[1] !== G || B[2] !== Z || B[3] !== eO) {
        let e
        ;(B[7] !== eO ? ((e = eO ?? {}), (B[7] = eO), (B[8] = e)) : (e = B[8]),
          (x = Object.values(e)),
          (y = null == G && null == ea && null == Z),
          (I = x.filter(eb.jC)),
          (B[0] = ea),
          (B[1] = G),
          (B[2] = Z),
          (B[3] = eO),
          (B[4] = y),
          (B[5] = I),
          (B[6] = x))
      } else ((y = B[4]), (I = B[5]), (x = B[6]))
      let eq = I
      B[9] !== Z?.queryNames ? ((w = Z?.queryNames ?? []), (B[9] = Z?.queryNames), (B[10] = w)) : (w = B[10])
      let eU = w,
        eN = (function (e, t) {
          if (0 === t.length) return null
          let n = 0,
            a = 0,
            r = 0,
            o = 0
          for (let i of t) {
            let t = e?.[i]
            if (null == t) {
              o++
              continue
            }
            t.pendingReceipt || (null != t.execution && !t.restoring && null == t.execution.settledAt)
              ? r++
              : "ready" === t.state
                ? n++
                : "unavailable" === t.state ||
                    ("stopped" === t.state && null != t.toolFailure && "refreshRequired" !== t.toolFailure)
                  ? (n++, a++)
                  : o++
          }
          return { completed: n, total: t.length, failed: a, pending: r, deferred: o }
        })(eO, eU),
        eF = null != eN && eN.pending > 0 ? eN : null
      B[11] !== ep || B[12] !== eU || B[13] !== eO
        ? ((C =
            ep ||
            ((t = eO),
            (c = new Set(eU)),
            Object.entries(t ?? {}).some(([e, t]) =>
              c.has(e)
                ? !t.restoring && null != t.execution && null == t.execution.settledAt && !t.pendingReceipt
                : "refreshing" === (0, ec.nK)(t),
            ))),
          (B[11] = ep),
          (B[12] = eU),
          (B[13] = eO),
          (B[14] = C))
        : (C = B[14])
      let eL = C
      B[15] !== x ? ((S = x.filter(eS)), (B[15] = x), (B[16] = S)) : (S = B[16])
      let eV = S,
        eK = eL || eV.length > 0
      eL || null != eF ? (_ = "refreshing") : eV.some(eC) && (_ = "restoring")
      let ez = null != _,
        {
          lastRefresh: e$,
          shared: eB,
          visible: eH,
          displayedAt: eW,
        } = ((n = eO),
        (o = ea),
        (g = Object.values(n ?? {}).map((e) =>
          e.value?.type !== "json" ||
          null == e.value.value ||
          e.querySource?.sharedKeplerResult ||
          null == e.firstReceivedAt
            ? void 0
            : (e.succeededAt ?? e.firstReceivedAt),
        )),
        (m = eo()(g)),
        (h = ej((f = o?.resultTimes ?? []))),
        (b = null == (v = ej(f.filter(({ name: e }) => n?.[e]?.firstReceivedAt == null))).at ? m : el()([v.at, ...g])),
        { lastRefresh: m, shared: h, visible: v, displayedAt: b }),
        eG = (0, s._U)(eh.ik, ea?.writerId ?? null),
        eY =
          ((i = ei),
          null != (l = eB).fallbackAt
            ? i.formatMessage(
                {
                  id: "pages.dashboard.partialSourceTime",
                  defaultMessage:
                    "{origin, select, capture {Captured} other {Oldest known result}} on {date, date, medium} at {date, time, short}. Original query time unavailable for at least one saved source",
                },
                { origin: l.at === l.fallbackAt ? "capture" : "known", date: l.at },
              )
            : null == l.at
              ? null
              : eT(i, l.at)),
        eZ = null == e$ ? null : eT(ei, e$)
      B[17] !== ei || B[18] !== eG
        ? ((k = eG
            ? ei.formatMessage({ id: "pages.dashboard.publishedBy", defaultMessage: "By {name}" }, { name: eG })
            : ei.formatMessage({
                id: "pages.dashboard.sharedResultsAudience",
                defaultMessage: "Shared with everyone",
              })),
          (B[17] = ei),
          (B[18] = eG),
          (B[19] = k))
        : (k = B[19])
      let eQ = k
      B[20] !== ei
        ? ((A = ei.formatMessage({ id: "pages.dashboard.personalResultsLabel", defaultMessage: "For you" })),
          (B[20] = ei),
          (B[21] = A))
        : (A = B[21])
      let eJ = A
      B[22] !== eW || B[23] !== ei || B[24] !== ez || B[25] !== G || B[26] !== x
        ? ((j =
            null != eW || ez || null == G || x.some(ew)
              ? null
              : ei.formatMessage({ id: "pages.dashboard.noSnapshot", defaultMessage: "No snapshot" })),
          (B[22] = eW),
          (B[23] = ei),
          (B[24] = ez),
          (B[25] = G),
          (B[26] = x),
          (B[27] = j))
        : (j = B[27])
      let eX = j,
        e1 = Z?.hasQueries === !1 && null == G && null == Q && 0 === eq.length && null == eW && !ez,
        e0 = null != G ? "refresh" : (H ?? "sources")
      B[28] !== eD ||
      B[29] !== ei ||
      B[30] !== y ||
      B[31] !== e0 ||
      B[32] !== ez ||
      B[33] !== W ||
      B[34] !== Z ||
      B[35] !== e1
        ? ((T =
            W &&
            (0, a.jsx)("button", {
              type: "button",
              ref: eD,
              className: "invisible absolute end-4 top-0 size-0",
              "aria-label": ei.formatMessage(ed.YA),
              children:
                !y &&
                W({
                  kind: e0,
                  busy: ez,
                  onPress: () => {
                    e1 || Z?.open ? Z.toggleFromHeader(Z.dataButton) : eE(ex)
                  },
                }),
            })),
          (B[28] = eD),
          (B[29] = ei),
          (B[30] = y),
          (B[31] = e0),
          (B[32] = ez),
          (B[33] = W),
          (B[34] = Z),
          (B[35] = e1),
          (B[36] = T))
        : (T = B[36])
      let e2 = T
      if (e1) {
        let e, t, n, r, o
        if (e2) return e2
        B[37] !== ei ? ((e = ei.formatMessage(ed.YA)), (B[37] = ei), (B[38] = e)) : (e = B[38])
        let i = e
        return (
          B[39] !== Z
            ? ((t = (e) => Z.toggleFromHeader(Z.dataButton, { focusVisible: 0 === e.detail })),
              (B[39] = Z),
              (B[40] = t))
            : (t = B[40]),
          B[41] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(em.b5, { icon: { 16: eg.on4, 20: eg.NSE } })), (B[41] = n))
            : (n = B[41]),
          B[42] !== eD || B[43] !== i || B[44] !== Z.open || B[45] !== t
            ? ((r = (0, a.jsx)(Y.DW, {
                ref: eD,
                uniform: !0,
                selected: Z.open,
                "aria-label": i,
                "aria-expanded": Z.open,
                onClick: t,
                children: n,
              })),
              (B[42] = eD),
              (B[43] = i),
              (B[44] = Z.open),
              (B[45] = t),
              (B[46] = r))
            : (r = B[46]),
          B[47] !== i || B[48] !== Z.open || B[49] !== r
            ? ((o = (0, a.jsx)(J.m, { side: "bottom", content: i, disabled: Z.open, children: r })),
              (B[47] = i),
              (B[48] = Z.open),
              (B[49] = r),
              (B[50] = o))
            : (o = B[50]),
          o
        )
      }
      B[51] !== eW || B[52] !== eX
        ? ((R = null == eW ? eX : (0, a.jsx)(eR, { timestamp: eW })), (B[51] = eW), (B[52] = eX), (B[53] = R))
        : (R = B[53])
      let e3 = R,
        e4 = null != eH.fallbackAt && eW === eH.fallbackAt
      B[54] !== e3 || B[55] !== e4
        ? ((E = e4
            ? (0, a.jsx)(u.A, {
                id: "pages.dashboard.resultCaptureAge",
                defaultMessage: "Captured {age}",
                values: { age: e3 },
              })
            : e3),
          (B[54] = e3),
          (B[55] = e4),
          (B[56] = E))
        : (E = B[56])
      let e5 = E,
        e6 = eA(ei, eN)
      B[57] !== ei || B[58] !== eq.length
        ? ((P =
            eq.length > 0 &&
            ei.formatMessage(
              {
                id: "pages.dashboard.dataIssueCount",
                defaultMessage: "{count, plural, one {# source needs attention} other {# sources need attention}}",
              },
              { count: eq.length },
            )),
          (B[57] = ei),
          (B[58] = eq.length),
          (B[59] = P))
        : (P = B[59])
      let e7 = null != eY ? eQ : null,
        e8 = null != eZ ? eJ : null
      B[60] !== eZ || B[61] !== eX || B[62] !== eY || B[63] !== e6 || B[64] !== P || B[65] !== e7 || B[66] !== e8
        ? ((M = [e6, P, eX, eY, e7, eZ, e8].filter(Boolean)),
          (B[60] = eZ),
          (B[61] = eX),
          (B[62] = eY),
          (B[63] = e6),
          (B[64] = P),
          (B[65] = e7),
          (B[66] = e8),
          (B[67] = M))
        : (M = B[67])
      let e9 = M.join(". ")
      B[68] !== eK || B[69] !== ee || B[70] !== Q || B[71] !== G
        ? ((O =
            null == G
              ? null
              : (0, a.jsx)(eu.ms.Item, {
                  disabled: eK,
                  leftIconAsset: null == Q ? X.S : et.j,
                  subTextAllowWrap: !0,
                  SubText: ee
                    ? (0, a.jsx)(u.A, {
                        id: "pages.dashboard.refreshSharedLinks",
                        defaultMessage: "Shared links will show your results to readers with source access",
                      })
                    : void 0,
                  onSelect: () => void G.refreshForMe(void 0, ee).catch(eI),
                  children:
                    null == Q
                      ? (0, a.jsx)(u.A, { id: "pages.dashboard.refreshForMeAction", defaultMessage: "Refresh for me" })
                      : (0, a.jsx)(u.A, { id: "pages.dashboard.refreshOptions.forMe", defaultMessage: "For me" }),
                })),
          (B[68] = eK),
          (B[69] = ee),
          (B[70] = Q),
          (B[71] = G),
          (B[72] = O))
        : (O = B[72])
      let te = O
      B[73] !== Z
        ? ((q = (e) => {
            ;((eP.current = !0), Z?.openSourcesFromHeader(Z.dataButton, { focusVisible: e }))
          }),
          (B[73] = Z),
          (B[74] = q))
        : (q = B[74])
      let tt = q,
        tn = e2 ? ey : void 0,
        ta = e2 ? eE : void 0
      return (
        B[75] === Symbol.for("react.memo_cache_sentinel")
          ? ((U = (e) => {
              eP.current && (e.preventDefault(), (eP.current = !1))
            }),
            (B[75] = U))
          : (U = B[75]),
        B[76] !== eF ||
        B[77] !== eK ||
        B[78] !== eD ||
        B[79] !== e9 ||
        B[80] !== e5 ||
        B[81] !== eq.length ||
        B[82] !== y ||
        B[83] !== _ ||
        B[84] !== e0 ||
        B[85] !== e2 ||
        B[86] !== ez ||
        B[87] !== eN?.failed ||
        B[88] !== Z
          ? ((N =
              e2 ??
              (0, a.jsx)(es.wV, {
                ref: eD,
                kind: e0,
                loadingState: _,
                hasIssues: eq.length > 0 || (eN?.failed ?? 0) > 0,
                selected: Z?.open,
                "aria-description": e9 || void 0,
                "aria-busy": y || ez,
                disabled: y || (eK && null == Z),
                children: ez ? null != eF && (0, a.jsx)(ek, { progress: eF }) : e5,
              })),
            (B[76] = eF),
            (B[77] = eK),
            (B[78] = eD),
            (B[79] = e9),
            (B[80] = e5),
            (B[81] = eq.length),
            (B[82] = y),
            (B[83] = _),
            (B[84] = e0),
            (B[85] = e2),
            (B[86] = ez),
            (B[87] = eN?.failed),
            (B[88] = Z),
            (B[89] = N))
          : (N = B[89]),
        B[90] !== eQ || B[91] !== eY
          ? ((L = null != eY && (0, a.jsx)(eu.ms.Title, { description: eQ, wrap: !0, children: eY })),
            (B[90] = eQ),
            (B[91] = eY),
            (B[92] = L))
          : (L = B[92]),
        B[93] !== eZ || B[94] !== eJ
          ? ((V = null != eZ && (0, a.jsx)(eu.ms.Title, { description: eJ, wrap: !0, children: eZ })),
            (B[93] = eZ),
            (B[94] = eJ),
            (B[95] = V))
          : (V = B[95]),
        B[96] !== tt || B[97] !== eN || B[98] !== Z
          ? ((K = null != Z && (0, a.jsx)(e_, { progress: eN, onOpen: tt })),
            (B[96] = tt),
            (B[97] = eN),
            (B[98] = Z),
            (B[99] = K))
          : (K = B[99]),
        B[100] !== eK || B[101] !== ei || B[102] !== Q || B[103] !== te || B[104] !== er
          ? ((z =
              null == Q
                ? te
                : (0, a.jsxs)(eu.ms.FlyoutSubmenuItem, {
                    disabled: eK,
                    leftIconAsset: X.S,
                    label: (0, a.jsx)(u.A, { id: "pages.dashboard.refreshMenu", defaultMessage: "Refresh now" }),
                    children: [
                      te,
                      (0, a.jsx)(eu.ms.Item, {
                        disabled: eK,
                        leftIconAsset: en.Q,
                        onSelect: () => {
                          ;(ef(!0),
                            Q()
                              .catch((e) => {
                                ;(e instanceof Error && "AbortError" === e.name) ||
                                  er
                                    .get(D.Id)
                                    .danger(
                                      ei.formatMessage({
                                        id: "pages.dashboard.sharedRefreshFailed",
                                        defaultMessage: "Couldn't refresh the saved results for everyone",
                                      }),
                                      { errorAnalytics: { toastId: "pages.dashboard.sharedRefreshFailed" } },
                                    )
                              })
                              .finally(() => ef(!1)))
                        },
                        children: (0, a.jsx)(u.A, {
                          id: "pages.dashboard.refreshOptions.forEveryone",
                          defaultMessage: "For everyone",
                        }),
                      }),
                    ],
                  })),
            (B[100] = eK),
            (B[101] = ei),
            (B[102] = Q),
            (B[103] = te),
            (B[104] = er),
            (B[105] = z))
          : (z = B[105]),
        B[106] !== tn || B[107] !== ta || B[108] !== N || B[109] !== L || B[110] !== V || B[111] !== K || B[112] !== z
          ? (($ = (0, a.jsxs)(ev.OZ, {
              open: tn,
              onOpenChange: ta,
              align: "end",
              contentWidth: "menuWide",
              onCloseAutoFocus: U,
              triggerButton: N,
              children: [L, V, K, z],
            })),
            (B[106] = tn),
            (B[107] = ta),
            (B[108] = N),
            (B[109] = L),
            (B[110] = V),
            (B[111] = K),
            (B[112] = z),
            (B[113] = $))
          : ($ = B[113]),
        $
      )
    }
    function eI() {}
    function ex(e) {
      return !e
    }
    function ew(e) {
      return e.querySource?.sharedKeplerResult
    }
    function eC(e) {
      return "pending" === e.state
    }
    function eS(e) {
      return e.restoring
    }
    function e_(e) {
      let t,
        n,
        o,
        i,
        l,
        s = (0, r.c)(13),
        { progress: d, onOpen: c } = e,
        g = (0, p.A)()
      ;(s[0] !== g || s[1] !== d ? ((t = eA(g, d) ?? void 0), (s[0] = g), (s[1] = d), (s[2] = t)) : (t = s[2]),
        s[3] !== d
          ? ((n = null == d ? void 0 : (0, a.jsx)(ek, { progress: d, secondary: !0 })), (s[3] = d), (s[4] = n))
          : (n = s[4]))
      let m = (d?.failed ?? 0) > 0 ? ee.A : void 0
      return (
        s[5] !== c ? ((o = (e) => c(0 === e.detail)), (s[5] = c), (s[6] = o)) : (o = s[6]),
        s[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(u.A, { id: "pages.dashboard.dataSourcesAction", defaultMessage: "Data sources" })),
            (s[7] = i))
          : (i = s[7]),
        s[8] !== t || s[9] !== n || s[10] !== m || s[11] !== o
          ? ((l = (0, a.jsx)(eu.ms.Item, {
              "aria-description": t,
              leftIconAsset: ea.a,
              rightText: n,
              rightIconAsset: m,
              onClick: o,
              children: i,
            })),
            (s[8] = t),
            (s[9] = n),
            (s[10] = m),
            (s[11] = o),
            (s[12] = l))
          : (l = s[12]),
        l
      )
    }
    function ek(e) {
      let t,
        n,
        o,
        i = (0, r.c)(8),
        { progress: s, secondary: d } = e,
        c = void 0 !== d && d && "text-secondary"
      return (
        i[0] !== c ? ((t = (0, l.A)("whitespace-nowrap tabular-nums", c)), (i[0] = c), (i[1] = t)) : (t = i[1]),
        i[2] !== s.completed || i[3] !== s.total
          ? ((n = (0, a.jsx)(u.A, {
              id: "pages.dashboard.queryProgress",
              defaultMessage: "{completed, number}/{total, number}",
              values: { completed: s.completed, total: s.total },
            })),
            (i[2] = s.completed),
            (i[3] = s.total),
            (i[4] = n))
          : (n = i[4]),
        i[5] !== t || i[6] !== n
          ? ((o = (0, a.jsx)("span", { "aria-hidden": "true", className: t, children: n })),
            (i[5] = t),
            (i[6] = n),
            (i[7] = o))
          : (o = i[7]),
        o
      )
    }
    function eA(e, t) {
      return null == t
        ? null
        : e.formatMessage(
            {
              id: "pages.dashboard.queryProgressDescription",
              defaultMessage:
                "{completed} of {total} queries resolved; {failed, plural, =0 {no failures} one {# failed} other {# failed}}",
            },
            t,
          )
    }
    function ej(e) {
      return {
        at: el()(e.map((e) => e.asOf ?? e.capturedAt)),
        fallbackAt: el()(e.map((e) => (null == e.asOf ? e.capturedAt : void 0))),
      }
    }
    function eT(e, t) {
      return e.formatMessage(
        { id: "pages.dashboard.publishedDataUpdatedAt", defaultMessage: "Data updated on {date}" },
        { date: e.formatDate(t, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) },
      )
    }
    function eR(e) {
      let t,
        n,
        o,
        i = (0, r.c)(9),
        { timestamp: l } = e,
        s = (0, p.A)()
      i[0] !== l ? ((t = new Date(l).toISOString()), (i[0] = l), (i[1] = t)) : (t = i[1])
      let d = t
      i[2] !== s || i[3] !== d || i[4] !== l
        ? ((n = (e) => {
            let t = e.getTime() - l
            if (t < 6e4)
              return s.formatMessage({ id: "wham.formattedRelativeDateTime.justNow", defaultMessage: "just now" })
            let n = Math.floor(t / 864e5)
            if (n > 0) return s.formatRelativeTime(-n, "day", { style: "narrow" })
            let { unit: a, value: r } = (0, ep.w)(d, e, "elapsed")
            return s.formatRelativeTime(-r, a, { style: "narrow" })
          }),
          (i[2] = s),
          (i[3] = d),
          (i[4] = l),
          (i[5] = n))
        : (n = i[5])
      let c = (0, ef.wv)(n)
      return (
        i[6] !== d || i[7] !== c
          ? ((o = (0, a.jsx)("time", { className: "tabular-nums", dateTime: d, children: c })),
            (i[6] = d),
            (i[7] = c),
            (i[8] = o))
          : (o = i[8]),
        o
      )
    }
    var eE = n("meUz"),
      eD = n("uOFa"),
      eP = n("Oiqm"),
      eM = n("rPIX"),
      eO = n("uqiN"),
      eq = n("qZzS"),
      eU = n("JtEZ"),
      eN = n("PAZP"),
      eF = n("dN0a"),
      eL = n("eviP"),
      eV = n("KYao"),
      eK = n("qili")
    let ez = (0, s.i1)(W.GD, ({ accountId: e, pageId: t }, { get: n, scope: a }) => {
        if (!n(y.IN) || n(M.DO) !== e) return null
        let r = n(eO.Tb)
        if (r?.scope.node === a.node) {
          let a = n(eM.Px),
            o = a?.kind === "codex" ? a : a?.page
          return null == a || r.context !== a || a.disableSubmit || o?.accountId !== e || o.pageId !== t
            ? null
            : o.sourceId
        }
        return n(eV.M)
      }),
      e$ = (0, s.i1)(W.GD, (e, { get: t }) => null != t(ez, e))
    var eB = n("D6Db"),
      eH = n("zKw6"),
      eW = n.n(eH),
      eG = n("ZIaK"),
      eY = n("gbfI"),
      eZ = n("ASxG"),
      eQ = n("JBvZ"),
      eJ = n("XQr6"),
      eX = n("hyoK"),
      e1 = n("GaA7"),
      e0 = n("q77y"),
      e2 = n("nCdL"),
      e3 = n("acxW"),
      e4 = n("xSzB"),
      e5 = n("IvHC")
    let e6 = eZ.Ikc({ page_id: eZ.YjP(), committed_sequence: eZ.Whr().positive() }),
      e7 = eZ.Ikc({ page_id: eZ.YjP(), observed_sequence: eZ.Whr().nonnegative() }),
      e8 = (0, s.i1)(
        F.u,
        (e, { get: t }) => {
          let n,
            a = (0, eQ.bJ)(t, e?.threadId)
          if (null == a || null == e) return
          let { pageId: r, threadId: o } = e,
            i = { hostId: a, threadId: o },
            l = 0
          for (let e of t(eX.Bp, i).values()) {
            let a = e9(e)
            if (a?.page_id === r) l = Math.max(l, a.committed_sequence)
            else if ("inProgress" === e.status && te(e)) {
              let a = e7.safeParse(e.arguments).data
              if (a?.page_id !== r) continue
              let o = t(eX._2, i)
              "inProgress" === t(eX.OM, o) && t(eX.hm, o)?.includes(e.id) && (n = a.observed_sequence + 1)
            }
          }
          return { sequence: l, pendingSequence: n }
        },
        { autoDispose: !0, isEqual: x() },
      )
    function e9(e) {
      if (
        "completed" !== e.status ||
        !te(e) ||
        null != e.deferredOutputTurnId ||
        null == e.result ||
        null != e.error ||
        ("isError" in e.result && !0 === e.result.isError) ||
        (0, e3.Cb)({
          isCodexAppsServer: !0,
          result: { type: "success", structuredContent: e.result.structuredContent },
        })
      )
        return
      let t = (0, e4.O9)({ isCodexAppsServer: !0, toolResult: e.result }),
        n = e6.safeParse((0, e4.Md)(t)).data,
        a = e7.safeParse(e.arguments).data
      if (null != a && n?.page_id === a.page_id && n.committed_sequence === a.observed_sequence + 1) return n
    }
    function te(e) {
      return (
        "dashboards.edit_dashboard" ===
        (0, e5.B)(e.server, e.appContext?.actionName ?? e.tool, e.appContext?.connectorId)
      )
    }
    var tt = n("yRUQ")
    let tn = eZ
      .Ikc({
        page_id: eZ.YjP(),
        observed_sequence: eZ.euz(0),
        request_id: eZ.uRe(),
        files: eZ.YOg(eZ.YjP()).max(20),
        paths: eZ.YOg(eZ.YjP()).max(20),
      })
      .refine(({ files: e, paths: t }) => e.length === t.length && new Set(t).size === t.length)
    var ta = n("sTIw"),
      tr = n("G4E3"),
      to = n("E8Sp"),
      ti = n("jAnS"),
      tl = n("MX6A"),
      ts = n("bOqi"),
      td = n("NqzQ")
    n("G5p6")
    var tc = n("NIgv"),
      tu = n("g5sz"),
      tp = n("b2bO")
    let tg = (0, s.vU)(
      F.u,
      (e, { get: t, scope: a }) => {
        let r = t(eK.dashboardPageSession$, { pageId: e.pageId, intent: e.intent }),
          o = "ready" === r.status || "preview" === r.status,
          i = o ? r.content.source : null,
          l = o ? (r.content.files ?? {}) : {},
          s = o ? r.snapshotSettings : null,
          d = o ? r.queryReferences : void 0,
          c =
            null != e.authoringThreadId && "ready" === r.status && null != s && null == s.published
              ? r.creatorRevision
              : void 0,
          u = JSON.stringify([null != s, s?.enabled && null != s.published ? [s.generation, s.published] : null]),
          p =
            o &&
            (null == r.retainVisibleView || null != r.viewAssets) &&
            null != i &&
            tm(e.pageId, r.identity, i.fileId, l) === e.frameKey &&
            r.ownerSignal?.aborted !== !0
        return {
          queryKey: [
            "dashboard-page-attachments",
            e.lifetime,
            e.frameKey,
            e.intent,
            u,
            e.authoringThreadId,
            null != c && e.hasReceipt,
            c?.accountUserId,
            c?.workspaceId,
          ],
          enabled: p && (!e.pendingEdit || e.hasReceipt),
          placeholderData: (e) =>
            p &&
            !Array.from(e?.creatorSnapshots?.values() ?? []).some((e) => void 0 !== e.value) &&
            s?.enabled &&
            null != s.published &&
            (e?.pageSnapshot == null || e.snapshotSettings?.generation === s.generation)
              ? e
              : void 0,
          gcTime: 0,
          retry: !1,
          staleTime: 1 / 0,
          queryFn: async ({ signal: t, queryKey: u }) => {
            if (!p || !o || null == i) throw Error("The Dashboard attachment owner changed.")
            let g =
                null != c && null != e.authoringThreadId
                  ? (function ({ scope: e, threadId: t, pageId: a, sequence: r, admission: o }) {
                      let i = (0, eQ.bJ)(e.get, t)
                      if (null == i || o?.pageId !== a || o.signal.aborted) return
                      let l = { hostId: i, threadId: t },
                        s = (0, eJ.Vy)(e, l)
                      if (
                        s?.summary.hostId !== i ||
                        s.summary.conversationId !== t ||
                        null !== s.summary.forkedFromId ||
                        null != s.summary.parentThreadId ||
                        null != (0, eY.E)(s.summary.source) ||
                        s.sideConversation ||
                        s.ephemeral
                      )
                        return
                      let d = (0, eX.Mf)(e, l, (e) => {
                        let t = e9(e)
                        return t?.page_id === a && t.committed_sequence === r
                      })
                      if (null == d) return
                      let c =
                        1 === r
                          ? (function ({ threadId: e, pageId: t, hostId: a, row: r, edit: o }) {
                              let i = tn.safeParse(o.item.arguments).data,
                                l = i?.files[i.paths.indexOf("index.html")]
                              if (i?.page_id !== t || !l) return
                              let s = o.item.environmentId
                              if (!s || "managed" === s) {
                                let e = r.summary.environments
                                if ((e?.length ?? 0) > 1) return
                                s = e?.[0]?.environmentId ?? s
                              }
                              let d = s && "local" !== s ? s : void 0,
                                c = (0, eG.tI)(l) || (0, eG.zj)(l) ? eW().win32 : eW().posix
                              if (!c.isAbsolute(l) || "managed" === d || (null == d && (0, eE.ZJQ)(a))) return
                              let u = c.dirname(l)
                              return async (r, l, s, p) => {
                                let g = new Map(),
                                  m = AbortSignal.any([l, AbortSignal.timeout(1e4)])
                                try {
                                  if ((m.throwIfAborted(), !o.isCurrent())) return g
                                  let l = Object.entries(r).flatMap(([e, t]) => {
                                    let n = s.get(e)?.authoredQuery
                                    return "tool" !== t.type ||
                                      null == n ||
                                      n.seedSuperseded ||
                                      n.seedExpiresAt <= Date.now()
                                      ? []
                                      : [{ name: e, binding: t, authoredQuery: n }]
                                  })
                                  if (0 === l.length) return s
                                  let f = (e) => {
                                    if (null == p || m.aborted || !o.isCurrent()) return
                                    let t = new Map(s)
                                    for (let { name: n, authoredQuery: a } of e)
                                      t.set(n, { pending: !0, authoredQuery: a })
                                    p(t)
                                  }
                                  if ((f(l), l.length > 8)) {
                                    let e = {
                                        workspaceRoot: u,
                                        directoryPath: eW().posix.dirname((0, tt.VI)(l[0].name)),
                                      },
                                      t =
                                        null == d
                                          ? e1.appServices.workspaceFiles.listDirectory?.({ hostId: a, ...e })
                                          : e1.appServices.hostedThreadFiles?.readDirectory({ environmentId: d, ...e })
                                    if (null == t) return s
                                    let { entries: n } = await (0, eE._qC)((0, e0.P)(t, m), m),
                                      r = new Set(n.filter((e) => "file" === e.type && !e.isSymlink).map((e) => e.path))
                                    ;((l = l.filter(({ name: e }) => r.has((0, tt.VI)(e))).slice(0, 8)), f(l))
                                  }
                                  let { createWorkspaceHtmlResourceReader: h } = await (0, eE._qC)(
                                      Promise.all([
                                        n.e(652500),
                                        n.e(877652),
                                        n.e(490915),
                                        n.e(473403),
                                        n.e(115432),
                                      ]).then(() => n("tH54")),
                                      m,
                                    ),
                                    v = h({
                                      hostId: a,
                                      environmentId: d,
                                      resourceRoot: u,
                                      context: { conversationId: e },
                                      followSymlinks: !1,
                                      maxBytes: tt.W_,
                                    }),
                                    b = new Set(l)
                                  await (0, eE._qC)(
                                    Promise.allSettled(
                                      l.map((e) =>
                                        (async ({ name: e, binding: n, authoredQuery: a }) => {
                                          let r = (0, tt.VI)(e),
                                            l = c.join(u, r)
                                          if (i.paths.includes(r) || i.files.some((e) => c.normalize(e) === l)) return
                                          let d = new Uint8Array(await v(l, m)),
                                            p = await (0, tt.nn)(new Blob([d]), t, "creator")
                                          !(
                                            m.aborted ||
                                            !o.isCurrent() ||
                                            null == p ||
                                            p.name !== e ||
                                            p.fetchedAt > Date.now() ||
                                            a.seedSuperseded ||
                                            a.seedExpiresAt <= Date.now()
                                          ) &&
                                            (0, tt.RP)(p, i.request_id, n) &&
                                            ((0, e2.g)(p, p.value),
                                            s.set(e, {
                                              fetchedAt: p.fetchedAt,
                                              value: p.value,
                                              authoredQuery: a,
                                              displayUntil: a.seedExpiresAt,
                                            }))
                                        })(e).finally(() => {
                                          ;(b.delete(e), b.size > 0 && f(b))
                                        }),
                                      ),
                                    ),
                                    m,
                                  )
                                } catch {}
                                return (l.throwIfAborted(), o.isCurrent() ? s : g)
                              }
                            })({ threadId: t, pageId: a, hostId: i, row: s, edit: d })
                          : void 0
                      return async (e, n, a, i) => {
                        if ((n.throwIfAborted(), !d.isCurrent())) return new Map()
                        let l = (0, Q.fY)(o, { threadId: t, sequence: r, artifact: a, bindings: e })
                        return null == l ? new Map() : null == c ? l : c(e, AbortSignal.any([n, o.signal]), l, i)
                      }
                    })({
                      scope: a,
                      threadId: e.authoringThreadId,
                      pageId: e.pageId,
                      sequence: c.sequence,
                      admission: r.admission,
                    })
                  : void 0,
              { identity: m, ownerSignal: f, viewAssets: h } = r,
              v = (0, M.hI)(a, m.accountId, m.userId, void 0, m.requestUserId),
              b = AbortSignal.any([t, v.signal, ...(null == f ? [] : [f]), ...(null == h ? [] : [h.signal])]),
              y = () => {
                ;(null != r.admission && null != r.reopen && (0, Q.P1)(r.admission, r.reopen), e.invalidateRetention())
              },
              I =
                "preview" === r.status || null != r.reopen
                  ? void 0
                  : e.preload.begin(b, null != d || null != g || (s?.enabled === !0 && null != s.published))
            try {
              b.throwIfAborted()
              let t = await (0, ts.readDashboardAttachments)(
                {
                  expectedIdentity: { accountId: m.accountId, userId: m.requestUserId },
                  pageId: e.pageId,
                  fileId: i.fileId,
                  files: l,
                  frameKey: e.frameKey,
                  includeRendererRevision: e.includeRendererRevision,
                  snapshotSettings: s,
                  queryReferences: d,
                  preloaded: h?.preloaded,
                },
                b,
                (e) => {
                  ;(null == e && y(),
                    (null != g && Object.values(e?.bindings ?? {}).some((e) => "tool" === e.type)) ||
                      a.queryClient.setQueryData(u, e))
                },
                void 0,
                I?.progress,
              )
              if (
                (b.throwIfAborted(), e.preload.complete(), null != g && null != t.artifactVersion && null != t.bindings)
              ) {
                let e = await g(t.bindings, b, t.artifactVersion, (e) => {
                  a.queryClient.setQueryData(u, { ...t, creatorSnapshots: e })
                })
                if ((b.throwIfAborted(), e.size > 0)) return { ...t, creatorSnapshots: e }
              }
              return t
            } catch (e) {
              throw (b.aborted || null == r.reopen || y(), I?.cancel(), e)
            } finally {
              v.stop()
            }
          },
        }
      },
      { excludeFieldsFromKey: ["preload", "invalidateRetention"] },
    )
    function tm(e, t, n, a) {
      return JSON.stringify([
        e,
        t.accountId,
        t.userId,
        t.requestUserId,
        n,
        Object.entries(a).sort(([e], [t]) => e.localeCompare(t)),
      ])
    }
    let tf = (0, s.z8)("DashboardReview", { parent: W.GD, key: ({ id: e }) => e, retain: { max: 0 } }),
      th = (0, s.vP)(tf, eB.j),
      tv = new WeakMap()
    function tb() {
      let e = new Map()
      return {
        scopeValue: { id: crypto.randomUUID() },
        endVisit: () => {
          for (let [t, n] of e) ("saved" === n.state || "completed" === n.state) && e.delete(t)
        },
        requestedQueriesForSource: (0, G.x)((t) => (e = new Map())),
      }
    }
    function ty(e) {
      let t,
        n,
        o = (0, r.c)(13),
        i = (0, s.Ul)(M.DO),
        l = (0, s.Ul)(b.chatGptAuthenticatedUserId$),
        d = (0, s.Ul)(M.$M),
        c = (0, s.Ul)(M.jv),
        u = (0, s.Ul)(j.EE),
        p = e.canComment ? "comment" : "read"
      o[0] !== i ||
      o[1] !== c ||
      o[2] !== u ||
      o[3] !== e.canEdit ||
      o[4] !== e.pageId ||
      o[5] !== e.previewIntent ||
      o[6] !== p ||
      o[7] !== d ||
      o[8] !== l
        ? ((t = JSON.stringify([e.pageId, i, l, d, c, u, e.previewIntent ?? (e.canEdit ? "write" : p)])),
          (o[0] = i),
          (o[1] = c),
          (o[2] = u),
          (o[3] = e.canEdit),
          (o[4] = e.pageId),
          (o[5] = e.previewIntent),
          (o[6] = p),
          (o[7] = d),
          (o[8] = l),
          (o[9] = t))
        : (t = o[9])
      let g = t
      return (
        o[10] !== g || o[11] !== e
          ? ((n = (0, a.jsx)(A._E, { children: (0, a.jsx)(tI, { ...e }, g) })), (o[10] = g), (o[11] = e), (o[12] = n))
          : (n = o[12]),
        n
      )
    }
    function tI(e) {
      let t,
        n,
        o,
        i,
        l,
        c,
        u,
        p,
        g,
        m,
        f,
        v,
        b = (0, r.c)(47)
      b[0] !== e
        ? (({ browserTitle: t, visible: i, canEdit: l, renderPage: o, ...n } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = n),
          (b[3] = o),
          (b[4] = i),
          (b[5] = l))
        : ((t = b[1]), (n = b[2]), (o = b[3]), (i = b[4]), (l = b[5]))
      let y = void 0 === i || i,
        I = void 0 !== l && l,
        [x] = (0, d.useState)(tb),
        w = null != n.sessionOwner && null != window.electronBridge
      ;(b[6] !== w || b[7] !== x.endVisit || b[8] !== y
        ? ((c = () => (y && !w ? x.endVisit : void 0)), (b[6] = w), (b[7] = x.endVisit), (b[8] = y), (b[9] = c))
        : (c = b[9]),
        b[10] !== w || b[11] !== x || b[12] !== y
          ? ((u = [x, y, w]), (b[10] = w), (b[11] = x), (b[12] = y), (b[13] = u))
          : (u = b[13]),
        (0, d.useLayoutEffect)(c, u))
      let [C, S] = (0, d.useState)(null),
        [_, k] = (0, d.useState)(null),
        [A, j] = (0, d.useState)("automatic"),
        T = _?.openConnectorSetup
      ;(b[14] !== t ||
      b[15] !== I ||
      b[16] !== n ||
      b[17] !== o ||
      b[18] !== w ||
      b[19] !== A ||
      b[20] !== x ||
      b[21] !== y
        ? ((p =
            y || w
              ? (0, a.jsxs)(d.Activity, {
                  mode: y ? "visible" : "hidden",
                  children: [
                    (0, a.jsx)(O.O, { title: t }),
                    (0, a.jsx)(
                      tw,
                      {
                        visible: y,
                        retainTab: w,
                        tab: x,
                        ...n,
                        canEdit: I && null != o,
                        canComment: n.canComment && null != o && n.allowRequestEdits,
                        connectorSetup: I || null == o ? void 0 : { intent: A, setIntent: j },
                        onHeaderActionsChange: null == o ? void 0 : S,
                        onSourceControlChange: null == o ? void 0 : k,
                      },
                      n.pageId,
                    ),
                  ],
                })
              : null),
          (b[14] = t),
          (b[15] = I),
          (b[16] = n),
          (b[17] = o),
          (b[18] = w),
          (b[19] = A),
          (b[20] = x),
          (b[21] = y),
          (b[22] = p))
        : (p = b[22]),
        b[23] !== p || b[24] !== x.scopeValue
          ? ((g = (0, a.jsx)(s.Ui, { scope: tf, value: x.scopeValue, children: p })),
            (b[23] = p),
            (b[24] = x.scopeValue),
            (b[25] = g))
          : (g = b[25]))
      let R = g,
        E = n.host?.hideHeader ? n.host.renderDashboardDataControl : void 0,
        D = C?.dataMenuKind != null || C?.comments != null || C?.refresh != null || C?.publication != null || null != _
      b[26] !== D || b[27] !== C || b[28] !== E || b[29] !== T || b[30] !== _ || b[31] !== y
        ? ((m =
            D && (!E || (y && !C?.inert))
              ? (0, a.jsxs)("div", {
                  className: "flex items-center gap-1",
                  inert: C?.inert,
                  children: [
                    C?.comments != null && (0, a.jsx)(h.fI, { ...C.comments }),
                    null != T &&
                      (0, a.jsx)(Y.DW, { onClick: (e) => T(e.currentTarget), children: (0, a.jsx)(ta.d, {}) }),
                    (0, a.jsx)(ey, {
                      renderNativeControl: E,
                      kind: C?.dataMenuKind,
                      refresh: C?.refresh,
                      publication: C?.publication,
                      onRefreshForEveryone: C?.onRefreshForEveryone,
                      onCacheReferences: C?.onCacheReferences,
                      sources: _,
                    }),
                  ],
                })
              : null),
          (b[26] = D),
          (b[27] = C),
          (b[28] = E),
          (b[29] = T),
          (b[30] = _),
          (b[31] = y),
          (b[32] = m))
        : (m = b[32])
      let P = m
      b[33] !== I ||
      b[34] !== C?.editing ||
      b[35] !== C?.historyDisabled ||
      b[36] !== C?.inert ||
      b[37] !== n.pageId ||
      b[38] !== y
        ? ((f =
            y && (I || C?.editing != null)
              ? (0, a.jsxs)(tp.t, {
                  inert: C?.inert,
                  children: [C?.editing, I && (0, a.jsx)(tx, { pageId: n.pageId, disabled: C?.historyDisabled })],
                })
              : null),
          (b[33] = I),
          (b[34] = C?.editing),
          (b[35] = C?.historyDisabled),
          (b[36] = C?.inert),
          (b[37] = n.pageId),
          (b[38] = y),
          (b[39] = f))
        : (f = b[39])
      let M = f
      return (
        b[40] !== R || b[41] !== M || b[42] !== C?.inert || b[43] !== o || b[44] !== _?.toggleFromHeader || b[45] !== P
          ? ((v = o?.(R, M, P, C?.inert ? void 0 : _?.toggleFromHeader) ?? R),
            (b[40] = R),
            (b[41] = M),
            (b[42] = C?.inert),
            (b[43] = o),
            (b[44] = _?.toggleFromHeader),
            (b[45] = P),
            (b[46] = v))
          : (v = b[46]),
        v
      )
    }
    function tx(e) {
      let t,
        n,
        o = (0, r.c)(5),
        { pageId: i, disabled: l } = e
      o[0] !== i ? ((t = { pageId: i, intent: "write" }), (o[0] = i), (o[1] = t)) : (t = o[1])
      let d = (0, s._U)(eK.dashboardPageSession$, t),
        c = "ready" === d.status && null != d.saveEdit ? d.history : void 0
      return (
        o[2] !== l || o[3] !== c
          ? ((n = (0, a.jsx)(es.l3, { history: c, disabled: l })), (o[2] = l), (o[3] = c), (o[4] = n))
          : (n = o[4]),
        n
      )
    }
    function tw(e) {
      let t,
        n,
        o,
        i,
        l,
        c,
        u,
        p,
        g,
        m,
        f,
        h,
        v,
        b,
        I,
        x,
        w,
        C,
        S,
        _,
        k,
        A,
        j,
        T,
        R,
        E = (0, r.c)(83)
      E[0] !== e
        ? (({ tab: i, canEdit: t, sessionOwner: o, ...n } = e),
          (E[0] = e),
          (E[1] = t),
          (E[2] = n),
          (E[3] = o),
          (E[4] = i))
        : ((t = E[1]), (n = E[2]), (o = E[3]), (i = E[4]))
      let D = (0, s.gh)(W.GD),
        P = n.previewIntent ?? (t || n.canComment ? "write" : "read")
      E[5] !== n.pageId || E[6] !== P
        ? ((l = { pageId: n.pageId, intent: P }), (E[5] = n.pageId), (E[6] = P), (E[7] = l))
        : (l = E[7])
      let M = l,
        O = (0, s._U)(eK.dashboardPageSession$, M),
        [q] = (0, d.useState)(Q.w2),
        U = O.ownerKey,
        N = "unavailable" === O.status ? void 0 : O.retainVisibleView
      ;(E[8] !== o || E[9] !== N
        ? ((c = () => {
            let e = N?.()
            return (
              o?.updateNativeRetention(),
              () => {
                ;(e?.(), o?.updateNativeRetention())
              }
            )
          }),
          (u = [o, N]),
          (E[8] = o),
          (E[9] = N),
          (E[10] = c),
          (E[11] = u))
        : ((c = E[10]), (u = E[11])),
        (0, d.useLayoutEffect)(c, u))
      let F = "ready" === O.status ? O.ownerSignal : void 0
      ;(E[12] !== U || E[13] !== F || E[14] !== D || E[15] !== o
        ? ((p = () => {
            null == o ||
              null == U ||
              null == F ||
              F.aborted ||
              o.retainNativeDocument(eK.M6.resolve(D.node, D.chain, U), D.get(B.UO, U.pageId), y.K5, {
                pageId: U.pageId,
                intent: U.intent,
                ownerSignal: F,
              })
          }),
          (g = [U, F, D, o]),
          (E[12] = U),
          (E[13] = F),
          (E[14] = D),
          (E[15] = o),
          (E[16] = p),
          (E[17] = g))
        : ((p = E[16]), (g = E[17])),
        (0, d.useLayoutEffect)(p, g))
      let L = (0, s.Ul)(th),
        V = "unavailable" === O.status || ("ready" === O.status && null == O.content.source),
        K = V || ("ready" === O.status && null == O.saveEdit && O.discussion?.save == null)
      ;(E[18] !== K || E[19] !== L || E[20] !== i || E[21] !== V || E[22] !== q
        ? ((m = () => {
            ;(K && L.discardExcept(), V && (i.requestedQueriesForSource(null), q.clear()))
          }),
          (f = [K, i, L, V, q]),
          (E[18] = K),
          (E[19] = L),
          (E[20] = i),
          (E[21] = V),
          (E[22] = q),
          (E[23] = m),
          (E[24] = f))
        : ((m = E[23]), (f = E[24])),
        (0, d.useLayoutEffect)(m, f),
        E[25] !== n.pageId || E[26] !== D || E[27] !== o
          ? ((h =
              null != o && "local-thread" === D.value.routeKind
                ? { pageId: n.pageId, threadId: D.value.conversationId }
                : null),
            (E[25] = n.pageId),
            (E[26] = D),
            (E[27] = o),
            (E[28] = h))
          : (h = E[28]))
      let z = h,
        $ = (0, s._U)(e8, z),
        H = $?.sequence
      ;(E[29] !== H || E[30] !== O
        ? ((v = () => {
            "ready" === O.status && H && O.checkForNewRevision?.(H)
          }),
          (b = [H, O]),
          (E[29] = H),
          (E[30] = O),
          (E[31] = v),
          (E[32] = b))
        : ((v = E[31]), (b = E[32])),
        (0, d.useEffect)(v, b))
      let G = "ready" === O.status ? O.creatorRevision?.sequence : void 0,
        Y = null == G ? void 0 : z?.threadId
      if (
        ("ready" !== O.status && "preview" !== O.status) ||
        ("preview" === O.status &&
          null == O.reopen &&
          !O.hasDifferentCreator &&
          null != z &&
          (1 === O.sequence || O.sequence === H))
      ) {
        let e,
          r = "unavailable" === O.status ? "failed" : "loading"
        return (
          E[33] !== t || E[34] !== n || E[35] !== r
            ? ((e = (0, a.jsx)(tD, { ...n, canEdit: t, kind: r })), (E[33] = t), (E[34] = n), (E[35] = r), (E[36] = e))
            : (e = E[36]),
          e
        )
      }
      let { content: Z, identity: J } = O,
        X = Z.source
      if (null == X) {
        let e
        return (
          E[37] !== n ? ((e = (0, a.jsx)(tD, { ...n, kind: "empty" })), (E[37] = n), (E[38] = e)) : (e = E[38]),
          e
        )
      }
      E[39] !== Z.files ? ((I = Z.files ?? {}), (E[39] = Z.files), (E[40] = I)) : (I = E[40])
      let ee = I
      E[41] !== z?.threadId ||
      E[42] !== Y ||
      E[43] !== ee ||
      E[44] !== J ||
      E[45] !== U ||
      E[46] !== n ||
      E[47] !== O.personalRefresh ||
      E[48] !== O.queryReferences ||
      E[49] !== O.retiredPublication ||
      E[50] !== o ||
      E[51] !== X.fileId ||
      E[52] !== i ||
      E[53] !== q
        ? ((w = tm(n.pageId, J, X.fileId, ee)),
          (x = tC),
          (S = n),
          (_ = o),
          (k = i),
          (A = q),
          E[62] !== z?.threadId || E[63] !== U || E[64] !== O.retiredPublication
            ? ((j = JSON.stringify([U, z?.threadId, !0 === O.retiredPublication])),
              (E[62] = z?.threadId),
              (E[63] = U),
              (E[64] = O.retiredPublication),
              (E[65] = j))
            : (j = E[65]),
          (C = JSON.stringify([w, Y, O.personalRefresh?.visit === q ? O.personalRefresh.initial : O.queryReferences])),
          (E[41] = z?.threadId),
          (E[42] = Y),
          (E[43] = ee),
          (E[44] = J),
          (E[45] = U),
          (E[46] = n),
          (E[47] = O.personalRefresh),
          (E[48] = O.queryReferences),
          (E[49] = O.retiredPublication),
          (E[50] = o),
          (E[51] = X.fileId),
          (E[52] = i),
          (E[53] = q),
          (E[54] = x),
          (E[55] = w),
          (E[56] = C),
          (E[57] = S),
          (E[58] = _),
          (E[59] = k),
          (E[60] = A),
          (E[61] = j))
        : ((x = E[54]), (w = E[55]), (C = E[56]), (S = E[57]), (_ = E[58]), (k = E[59]), (A = E[60]), (j = E[61]))
      let et = null != G && G === H,
        en = null != G && G === $?.pendingSequence
      return (
        E[66] !== Y || E[67] !== w || E[68] !== O || E[69] !== X.fileId || E[70] !== C || E[71] !== et || E[72] !== en
          ? ((T = {
              key: C,
              frameKey: w,
              authoringThreadId: Y,
              receivedEdit: et,
              pendingEdit: en,
              fileId: X.fileId,
              session: O,
            }),
            (E[66] = Y),
            (E[67] = w),
            (E[68] = O),
            (E[69] = X.fileId),
            (E[70] = C),
            (E[71] = et),
            (E[72] = en),
            (E[73] = T))
          : (T = E[73]),
        E[74] !== x ||
        E[75] !== t ||
        E[76] !== S ||
        E[77] !== _ ||
        E[78] !== k ||
        E[79] !== A ||
        E[80] !== j ||
        E[81] !== T
          ? ((R = (0, d.createElement)(x, { ...S, sessionOwner: _, tab: k, visit: A, key: j, view: T, canEdit: t })),
            (E[74] = x),
            (E[75] = t),
            (E[76] = S),
            (E[77] = _),
            (E[78] = k),
            (E[79] = A),
            (E[80] = j),
            (E[81] = T),
            (E[82] = R))
          : (R = E[82]),
        R
      )
    }
    function tC(e) {
      var t, n
      let o,
        i,
        s,
        c,
        u,
        p,
        g,
        m,
        f,
        h,
        v = (0, r.c)(24)
      v[0] !== e ? (({ view: c, ...s } = e), (v[0] = e), (v[1] = s), (v[2] = c)) : ((s = v[1]), (c = v[2]))
      let b = (0, d.useRef)(null),
        [y, I] = (0, d.useState)(null)
      v[3] !== y || v[4] !== c
        ? ((u =
            null != y &&
            ((t = y),
            (n = c),
            (o = t.session),
            (i = n.session),
            t.fileId !== n.fileId &&
              "ready" === o.status &&
              "ready" === i.status &&
              null != o.admission &&
              o.admission === i.admission &&
              !o.admission.signal.aborted &&
              o.creatorRevision?.workspaceId === i.creatorRevision?.workspaceId &&
              o.creatorRevision?.accountUserId === i.creatorRevision?.accountUserId &&
              o.grantedIntent === i.grantedIntent &&
              x()(o.snapshotSettings, i.snapshotSettings) &&
              x()(o.content.files, i.content.files))
              ? y
              : null),
          (v[3] = y),
          (v[4] = c),
          (v[5] = u))
        : (u = v[5])
      let w = u
      ;(null != y && null == w && (y.key !== c.key ? I(null) : y.session !== c.session && I(c)),
        v[6] !== w || v[7] !== c ? ((p = null == w ? [c] : [w, c]), (v[6] = w), (v[7] = c), (v[8] = p)) : (p = v[8]))
      let C = p,
        S = y?.session.sequence ?? null
      v[9] !== y
        ? ((g = () => y?.session.status === "ready" && y.session.ownerSignal?.aborted !== !0), (v[9] = y), (v[10] = g))
        : (g = v[10])
      let k = !1 !== s.visible && !0 === s.reportViews
      return (
        v[11] !== s.pageId || v[12] !== S || v[13] !== g || v[14] !== k
          ? ((m = (0, a.jsx)(K, { pageId: s.pageId, sequence: S, ready: g, isVisible: k })),
            (v[11] = s.pageId),
            (v[12] = S),
            (v[13] = g),
            (v[14] = k),
            (v[15] = m))
          : (m = v[15]),
        v[16] !== w || v[17] !== s || v[18] !== c || v[19] !== C
          ? ((f = C.map((e) => {
              let t = null != w && e === c
              return (0, a.jsx)(
                "div",
                {
                  className: (0, l.A)(
                    "col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col",
                    t && "filter-[opacity(0)]",
                  ),
                  "aria-hidden": t || void 0,
                  inert: null != w,
                  children: (0, a.jsx)(tS, {
                    ...s,
                    actionFocusRef: b,
                    view: e,
                    incoming: t,
                    retiring: e === w,
                    onPainted: I,
                    host: t ? void 0 : s.host,
                    experience: t ? void 0 : s.experience,
                    onHeaderActionsChange: t && null != s.onHeaderActionsChange ? _() : s.onHeaderActionsChange,
                    onSourceControlChange: t ? void 0 : s.onSourceControlChange,
                  }),
                },
                e.key,
              )
            })),
            (v[16] = w),
            (v[17] = s),
            (v[18] = c),
            (v[19] = C),
            (v[20] = f))
          : (f = v[20]),
        v[21] !== m || v[22] !== f
          ? ((h = (0, a.jsxs)("div", {
              className: "grid size-full min-h-0 flex-1 grid-cols-1 grid-rows-1",
              children: [m, f],
            })),
            (v[21] = m),
            (v[22] = f),
            (v[23] = h))
          : (h = v[23]),
        h
      )
    }
    function tS(e) {
      let t,
        o,
        i,
        l,
        c,
        u,
        p,
        g,
        f,
        h,
        v,
        b,
        I,
        x,
        w,
        S,
        A,
        j,
        R,
        E,
        M,
        O,
        U,
        N,
        L,
        V,
        K,
        z,
        $,
        B,
        G,
        Y,
        J,
        X,
        ee,
        et,
        en,
        ea,
        er,
        eo,
        ei,
        el,
        es,
        ed,
        ec,
        eu,
        ep,
        eg,
        em,
        ef,
        eh,
        ev,
        ey,
        eI = (0, r.c)(251)
      eI[0] !== e
        ? (({
            tab: f,
            visit: v,
            retainTab: u,
            sessionOwner: g,
            actionFocusRef: t,
            view: h,
            incoming: i,
            retiring: p,
            onPainted: l,
            canEdit: o,
            ...c
          } = e),
          (eI[0] = e),
          (eI[1] = t),
          (eI[2] = o),
          (eI[3] = i),
          (eI[4] = l),
          (eI[5] = c),
          (eI[6] = u),
          (eI[7] = p),
          (eI[8] = g),
          (eI[9] = f),
          (eI[10] = h),
          (eI[11] = v))
        : ((t = eI[1]),
          (o = eI[2]),
          (i = eI[3]),
          (l = eI[4]),
          (c = eI[5]),
          (u = eI[6]),
          (p = eI[7]),
          (g = eI[8]),
          (f = eI[9]),
          (h = eI[10]),
          (v = eI[11]))
      let ex = (0, s.gh)(W.GD),
        ew = (0, s.gh)(F.u),
        { frameKey: eC, authoringThreadId: eS, fileId: e_, session: ek, receivedEdit: eA, pendingEdit: ej } = h,
        eT = g ?? f
      eI[12] !== eT ? ((b = tv.get(eT)), (eI[12] = eT), (eI[13] = b)) : (b = eI[13])
      let eR = b
      eI[14] !== eR || eI[15] !== ek.ownerSignal
        ? ((I =
            eR && eR.owner === ek.ownerSignal
              ? eR
              : {
                  owner: ek.ownerSignal,
                  task$: (0, s.vP)(F.u, () => null),
                  latest: 0,
                  enabled: !1,
                  activate(e) {
                    return (
                      (this.enabled = e),
                      () => {
                        this.enabled = !1
                      }
                    )
                  },
                }),
          (eI[14] = eR),
          (eI[15] = ek.ownerSignal),
          (eI[16] = I))
        : (I = eI[16])
      let eM = I,
        eO = (0, s.Ul)(eM.task$),
        eV = (0, s.Ul)(T.rM)
      ;(eI[17] !== eM || eI[18] !== eT || eI[19] !== p || eI[20] !== eV
        ? ((x = () => {
            if (!p) return (tv.set(eT, eM), eM.activate(eV))
          }),
          (w = [eT, eM, p, eV]),
          (eI[17] = eM),
          (eI[18] = eT),
          (eI[19] = p),
          (eI[20] = eV),
          (eI[21] = x),
          (eI[22] = w))
        : ((x = eI[21]), (w = eI[22])),
        (0, d.useLayoutEffect)(x, w))
      let { identity: eB, content: eH } = ek,
        { pageId: eW } = c,
        { accountId: eG } = eB,
        eY = (0, s.Ul)(th)
      eI[23] !== eG || eI[24] !== eW
        ? ((S = { accountId: eG, pageId: eW }), (eI[23] = eG), (eI[24] = eW), (eI[25] = S))
        : (S = eI[25])
      let eZ = (0, s._U)(e$, S),
        [eQ, eJ] = (0, d.useState)(eA)
      eA && !eQ && eJ(!0)
      let [eX] = (0, d.useState)(tR),
        [e1] = (0, d.useState)(tT)
      eI[26] !== e1 ? ((A = () => e1.abort()), (eI[26] = e1), (eI[27] = A)) : (A = eI[27])
      let e0 = A
      ;(eI[28] !== e0 || eI[29] !== u
        ? ((j = () => (u ? () => queueMicrotask(e0) : void 0)),
          (R = [u, e0]),
          (eI[28] = e0),
          (eI[29] = u),
          (eI[30] = j),
          (eI[31] = R))
        : ((j = eI[30]), (R = eI[31])),
        (0, d.useInsertionEffect)(j, R))
      let e2 = u ? void 0 : e0
      eI[32] !== e1 || eI[33] !== ek.admission
        ? ((E = ek.admission && AbortSignal.any([ek.admission.signal, e1.signal])),
          (eI[32] = e1),
          (eI[33] = ek.admission),
          (eI[34] = E))
        : (E = eI[34])
      let e3 = E,
        [e4, e5] = (0, d.useState)(null)
      eI[35] !== eH.files ||
      eI[36] !== e_ ||
      eI[37] !== eB ||
      eI[38] !== e2 ||
      eI[39] !== eW ||
      eI[40] !== ex ||
      eI[41] !== ek.admission ||
      eI[42] !== ek.initialResolver ||
      eI[43] !== f.requestedQueriesForSource ||
      eI[44] !== v
        ? ((M = () =>
            (function (e) {
              let t,
                n,
                { scope: a } = e,
                r = 0,
                o = null,
                i = e.initialResolver,
                l = () => {
                  ;(r++,
                    n?.(),
                    (n = void 0),
                    t?.abort(),
                    (t = void 0),
                    (i = e.initialResolver),
                    null != o &&
                      (o.controller[Symbol.dispose](), (0, eb.sQ)(a, o.dataId), (o = null), e.onChange(null)))
                },
                s = 0,
                d = () => (
                  s++,
                  () => {
                    0 == --s && l()
                  }
                )
              return {
                retain: d,
                initialResolver: () => i,
                complete() {
                  ;(n?.(), (n = void 0))
                },
                begin(s, c) {
                  if (s.aborted || null != o) return { progress: () => !1, cancel: () => {} }
                  l()
                  let u = r,
                    p = new AbortController()
                  t = p
                  let g = p.signal,
                    m = () =>
                      r === u &&
                      !g.aborted &&
                      "visible" === document.visibilityState &&
                      e.admission?.signal.aborted !== !0,
                    f = () => {
                      r === u && l()
                    },
                    h = () => {
                      "visible" !== document.visibilityState && f()
                    }
                  return (
                    s.addEventListener("abort", f, { once: !0 }),
                    document.addEventListener("visibilitychange", h),
                    (n = () => {
                      ;(s.removeEventListener("abort", f), document.removeEventListener("visibilitychange", h))
                    }),
                    p.signal.addEventListener(
                      "abort",
                      () => {
                        ;(n?.(), (n = void 0))
                      },
                      { once: !0 },
                    ),
                    !c && m() && (i = e.initialResolver ?? (0, tu.d)(a, { hostId: "local", signal: g, isCurrent: m })),
                    {
                      cancel: f,
                      progress(t, n) {
                        if (c || !m() || null != o || !Object.values(n).some((e) => "tool" === e.type)) return !1
                        if (!t.includes("data-view") || !t.includes("hidden")) return
                        let r = (0, tc.t)(t, n, { partial: !0 })
                        if (null == r || 0 === r.length) return
                        let l = new Map()
                        for (let t of Object.values(n))
                          if ("file" === t.type) {
                            let n = t.path.slice(2),
                              a = e.files[n]
                            if (null == a || "index.html" === n) return !1
                            l.set(n, a)
                          }
                        let s = JSON.stringify([
                            e.pageId,
                            e.fileId,
                            ...Array.from(l).sort(([e], [t]) => e.localeCompare(t)),
                          ]),
                          u = (0, eb.kP)(
                            t,
                            {
                              ...e.identity,
                              files: new Map(),
                              dashboardPageId: e.pageId,
                              dashboardAdmission: e.admission,
                              dashboardVisit: e.visit,
                              onDashboardConnectorRead: e.onDashboardConnectorRead,
                              dashboardArtifactKey: null,
                              dashboardPreload: !0,
                              dashboardInitialToolResolver: i,
                              getRequestedQueries: () => e.requestedQueriesForSource(s),
                            },
                            { scope: a, hostId: "local" },
                          ),
                          p = `dashboard-preload:${crypto.randomUUID()}`,
                          g = (0, eb.l0)(a, p, u, f)
                        return (
                          (o = { dataId: p, controller: g, retain: d }),
                          g.setEstimatedDashboardDemand(r),
                          g.setActive(!0),
                          e.onChange(o),
                          !1
                        )
                      },
                    }
                  )
                },
              }
            })({
              scope: ex,
              initialResolver: ek.initialResolver,
              pageId: eW,
              fileId: e_,
              files: eH.files ?? {},
              identity: eB,
              admission: ek.admission,
              visit: v,
              onDashboardConnectorRead: e2,
              requestedQueriesForSource: f.requestedQueriesForSource,
              onChange: e5,
            })),
          (eI[35] = eH.files),
          (eI[36] = e_),
          (eI[37] = eB),
          (eI[38] = e2),
          (eI[39] = eW),
          (eI[40] = ex),
          (eI[41] = ek.admission),
          (eI[42] = ek.initialResolver),
          (eI[43] = f.requestedQueriesForSource),
          (eI[44] = v),
          (eI[45] = M))
        : (M = eI[45])
      let [e6] = (0, d.useState)(M)
      ;(eI[46] !== e6
        ? ((O = () => e6.retain()), (U = [e6]), (eI[46] = e6), (eI[47] = O), (eI[48] = U))
        : ((O = eI[47]), (U = eI[48])),
        (0, d.useLayoutEffect)(O, U))
      let [e7, e8] = (0, d.useState)(null),
        e9 = c.previewIntent ?? (o || c.canComment ? "write" : "read"),
        te = null != window.electronBridge && !u
      eI[49] !== eS ||
      eI[50] !== eC ||
      eI[51] !== eQ ||
      eI[52] !== e0 ||
      eI[53] !== eX ||
      eI[54] !== eW ||
      eI[55] !== ej ||
      eI[56] !== e6 ||
      eI[57] !== e9 ||
      eI[58] !== te
        ? ((N = {
            pageId: eW,
            intent: e9,
            lifetime: eX,
            includeRendererRevision: te,
            frameKey: eC,
            authoringThreadId: eS,
            hasReceipt: eQ,
            pendingEdit: ej,
            preload: e6,
            invalidateRetention: e0,
          }),
          (eI[49] = eS),
          (eI[50] = eC),
          (eI[51] = eQ),
          (eI[52] = e0),
          (eI[53] = eX),
          (eI[54] = eW),
          (eI[55] = ej),
          (eI[56] = e6),
          (eI[57] = e9),
          (eI[58] = te),
          (eI[59] = N))
        : (N = eI[59])
      let {
        data: tt,
        isEnabled: tn,
        isError: ta,
        isPending: ts,
        isFetching: td,
        isPlaceholderData: tm,
        refetch: tf,
      } = (0, s._U)(tg, N)
      ;(eI[60] !== eC || eI[61] !== eY
        ? ((L = () => {
            eY.discardExcept(eC)
          }),
          (V = [eY, eC]),
          (eI[60] = eC),
          (eI[61] = eY),
          (eI[62] = L),
          (eI[63] = V))
        : ((L = eI[62]), (V = eI[63])),
        (0, d.useLayoutEffect)(L, V))
      let tb = ek.reopen?.attachments
      eI[64] !== ta || eI[65] !== tt || eI[66] !== tb || eI[67] !== e3?.aborted
        ? ((K =
            null != tb &&
            e3?.aborted !== !0 &&
            !ta &&
            (null == tt || (C()(tt.artifactVersion) && tt.html === tb.html))),
          (eI[64] = ta),
          (eI[65] = tt),
          (eI[66] = tb),
          (eI[67] = e3?.aborted),
          (eI[68] = K))
        : (K = eI[68])
      let ty = K,
        tI = ty ? tb : tt,
        tx = "ready" !== ek.status || ty ? void 0 : ek,
        tw = "write" === c.previewIntent || (o && (ty || ("preview" === ek.status && ek.pendingWrite))),
        tC = tx?.saveEdit,
        tS = tx?.creatorRevision?.sequence,
        tP = tI?.artifactVersion
      ;(eI[69] !== tP ||
      eI[70] !== tI ||
      eI[71] !== tm ||
      eI[72] !== tx ||
      eI[73] !== p ||
      eI[74] !== tS ||
      eI[75] !== ek.admission ||
      eI[76] !== v
        ? ((z = () => {
            p ||
              (tx?.admission == null ||
                null == tI ||
                tm ||
                (null != tP
                  ? v.observe(tx.admission, { sequence: tx.sequence, artifact: tP, bindings: tI.bindings ?? {} })
                  : void 0 === tP && v.clear()),
              ek.admission && null != tS && null != tP && !tm && (0, Q.Ai)(ek.admission, tP, tS))
          }),
          ($ = [ek.admission, tS, tP, tm, tx, tI, v, p]),
          (eI[69] = tP),
          (eI[70] = tI),
          (eI[71] = tm),
          (eI[72] = tx),
          (eI[73] = p),
          (eI[74] = tS),
          (eI[75] = ek.admission),
          (eI[76] = v),
          (eI[77] = z),
          (eI[78] = $))
        : ((z = eI[77]), ($ = eI[78])),
        (0, d.useLayoutEffect)(z, $),
        eI[79] !== tI || eI[80] !== td || eI[81] !== tm || eI[82] !== tx
          ? ((B = () => {
              if (tx?.admission != null && tI?.artifactVersion != null && !tm && !td) {
                let { creatorSnapshots: e, ...t } = tI
                ;(0, Q.B1)(tx.admission, { sequence: tx.sequence, content: tx.content, attachments: t })
              }
            }),
            (G = [tx, tI, tm, td]),
            (eI[79] = tI),
            (eI[80] = td),
            (eI[81] = tm),
            (eI[82] = tx),
            (eI[83] = B),
            (eI[84] = G))
          : ((B = eI[83]), (G = eI[84])),
        (0, d.useLayoutEffect)(B, G))
      let tM = tx?.publishSnapshot,
        tO = ek.snapshotSettings,
        tq = tx?.shareKeplerRuns,
        tU = tI?.keplerRuns,
        tN = tO?.revision,
        tF = tx?.sequence
      eI[85] !== ew ||
      eI[86] !== o ||
      eI[87] !== td ||
      eI[88] !== tm ||
      eI[89] !== tU ||
      eI[90] !== tF ||
      eI[91] !== tN ||
      eI[92] !== tq ||
      eI[93] !== v
        ? ((Y =
            td || tm || !o || null == tq || null == tU || null == tN || null == tF
              ? void 0
              : async (e) => {
                  try {
                    await tq({ runs: tU, updates: e, sequence: tF }, tN, v)
                  } catch (e) {
                    if (e instanceof Error && "AbortError" === e.name) return
                    ew.get(D.Id).warning(
                      ew
                        .get(P.g)
                        .formatMessage({
                          id: "pages.dashboard.sharedLinksUpdateFailed",
                          defaultMessage: "Refreshed for you, but couldn't update shared links",
                        }),
                    )
                  }
                }),
          (eI[85] = ew),
          (eI[86] = o),
          (eI[87] = td),
          (eI[88] = tm),
          (eI[89] = tU),
          (eI[90] = tF),
          (eI[91] = tN),
          (eI[92] = tq),
          (eI[93] = v),
          (eI[94] = Y))
        : (Y = eI[94])
      let tL = Y
      e: {
        let e, t, n, a
        if (
          td ||
          tm ||
          tI?.bindings == null ||
          !o ||
          null == tM ||
          null == tF ||
          !tO?.enabled ||
          tI.snapshotControlConflict ||
          (eI[95] !== tI.bindings || eI[96] !== tI.keplerRuns
            ? ((t =
                (0 === (e = Object.entries(tI.bindings).flatMap(tj)).length && null == tI.keplerRuns) ||
                e.length > 8 ||
                e.some(tA)),
              (eI[95] = tI.bindings),
              (eI[96] = tI.keplerRuns),
              (eI[97] = e),
              (eI[98] = t))
            : ((e = eI[97]), (t = eI[98])),
          t)
        ) {
          J = void 0
          break e
        }
        eI[99] !== e ? ((n = e.map(tk)), (eI[99] = e), (eI[100] = n)) : (n = eI[100])
        let r = n
        ;(eI[101] !== eH ||
        eI[102] !== tI.keplerRuns ||
        eI[103] !== tI.managedSnapshotFiles ||
        eI[104] !== tF ||
        eI[105] !== tM ||
        eI[106] !== r ||
        eI[107] !== tO
          ? ((a = (e, t, n) =>
              tM(
                eH,
                tO,
                tI.managedSnapshotFiles,
                e,
                t,
                r,
                n && tI.keplerRuns ? { runs: tI.keplerRuns, updates: n, sequence: tF } : void 0,
              )),
            (eI[101] = eH),
            (eI[102] = tI.keplerRuns),
            (eI[103] = tI.managedSnapshotFiles),
            (eI[104] = tF),
            (eI[105] = tM),
            (eI[106] = r),
            (eI[107] = tO),
            (eI[108] = a))
          : (a = eI[108]),
          (J = a))
      }
      let tV = J,
        tK =
          (ts && !ty) ||
          ((null == tI || i) && td) ||
          ek.ownerSignal?.aborted === !0 ||
          (null != e4 && tI?.artifactVersion == null),
        tz = ta || (!tK && null == tI) || "failed" === e7,
        t$ = !tK && "ready" === e7
      eI[109] !== tz || eI[110] !== l || eI[111] !== p || eI[112] !== h
        ? ((X = () => {
            p || l(tz ? null : h)
          }),
          (eI[109] = tz),
          (eI[110] = l),
          (eI[111] = p),
          (eI[112] = h),
          (eI[113] = X))
        : (X = eI[113])
      let tB = (0, d.useEffectEvent)(X)
      if (
        (eI[114] !== tz || eI[115] !== i || eI[116] !== t$ || eI[117] !== tB || eI[118] !== p
          ? ((ee = () => {
              if (!p && (tz || t$)) {
                if (i && !tz) return (0, H.G)(window, tB)
                tB()
              }
            }),
            (eI[114] = tz),
            (eI[115] = i),
            (eI[116] = t$),
            (eI[117] = tB),
            (eI[118] = p),
            (eI[119] = ee))
          : (ee = eI[119]),
        eI[120] !== tz || eI[121] !== i || eI[122] !== t$ || eI[123] !== p
          ? ((et = [tz, i, t$, p]), (eI[120] = tz), (eI[121] = i), (eI[122] = t$), (eI[123] = p), (eI[124] = et))
          : (et = eI[124]),
        (0, d.useLayoutEffect)(ee, et),
        tK || null == tI || ta)
      ) {
        let e,
          t,
          n = o && null != tC,
          r = tK ? "loading" : "failed"
        return (
          eI[125] !== tn || eI[126] !== ta || eI[127] !== tf
            ? ((e = tn && ta ? () => void tf() : void 0), (eI[125] = tn), (eI[126] = ta), (eI[127] = tf), (eI[128] = e))
            : (e = eI[128]),
          eI[129] !== c || eI[130] !== n || eI[131] !== r || eI[132] !== e
            ? ((t = (0, a.jsx)(tD, { ...c, canEdit: n, kind: r, onRetry: e })),
              (eI[129] = c),
              (eI[130] = n),
              (eI[131] = r),
              (eI[132] = e),
              (eI[133] = t))
            : (t = eI[133]),
          t
        )
      }
      let tH = tI.sourceKey,
        tW = u ? tp.g : tE
      eI[134] !== tI.artifactVersion ||
      eI[135] !== tI.rendererRevision ||
      eI[136] !== td ||
      eI[137] !== tm ||
      eI[138] !== e3?.aborted ||
      eI[139] !== ek.ownerKey
        ? ((en =
            void 0 !== tI.rendererRevision &&
            null != ek.ownerKey &&
            !e3?.aborted &&
            !tm &&
            (!td || C()(tI.artifactVersion) || C()(tI.rendererRevision))),
          (eI[134] = tI.artifactVersion),
          (eI[135] = tI.rendererRevision),
          (eI[136] = td),
          (eI[137] = tm),
          (eI[138] = e3?.aborted),
          (eI[139] = ek.ownerKey),
          (eI[140] = en))
        : (en = eI[140])
      let tG = en
      if (null == e7 || td) {
        let e = Object.values(tI.bindings ?? {})
        e.length > 0 && (ea = e.some(t_) ? "refresh" : "sources")
      }
      let tY = tx?.discussion
      if (!c.allowRequestEdits && tY?.save) {
        let e
        ;(eI[141] !== tY
          ? ((e = tY.threads.length ? { ...tY, save: void 0 } : void 0), (eI[141] = tY), (eI[142] = e))
          : (e = eI[142]),
          (tY = e))
      }
      let tZ = "ready" === e7 ? "rendered" : (e7 ?? "loading")
      eI[143] !== c.host || eI[144] !== c.pageId || eI[145] !== tZ
        ? ((er = (0, a.jsx)(q.J, { host: c.host, pageId: c.pageId, documentType: y.K5, status: tZ })),
          (eI[143] = c.host),
          (eI[144] = c.pageId),
          (eI[145] = tZ),
          (eI[146] = er))
        : (er = eI[146])
      let tQ = "ready" === e7
      eI[147] !== c.experience || eI[148] !== tQ
        ? ((eo = (0, a.jsx)(m.cf, { tracker: c.experience, ready: tQ })),
          (eI[147] = c.experience),
          (eI[148] = tQ),
          (eI[149] = eo))
        : (eo = eI[149])
      let tJ = ea,
        tX = c.showBlockActions,
        t1 = c.blockId,
        t0 = c.blockNavigationKey,
        t2 = tY,
        t3 = c.navigationTarget,
        t4 = c.onHeaderActionsChange,
        t5 = tI.html,
        t6 = eH.widgetState ?? null,
        t7 = tI.publication
      ;(eI[150] !== o || eI[151] !== eH || eI[152] !== tC
        ? ((ei = o && null != tC ? (e) => tC(eH, e) : void 0),
          (eI[150] = o),
          (eI[151] = eH),
          (eI[152] = tC),
          (eI[153] = ei))
        : (ei = eI[153]),
        eI[154] !== eG ||
        eI[155] !== o ||
        eI[156] !== eZ ||
        eI[157] !== e_ ||
        eI[158] !== eW ||
        eI[159] !== c.allowRequestEdits ||
        eI[160] !== c.title ||
        eI[161] !== tC ||
        eI[162] !== ex
          ? ((el =
              c.allowRequestEdits && o && null != tC && eZ
                ? {
                    createComments: (e) =>
                      (function ({ pageId: e, fileId: t, title: n, notes: a }) {
                        return a.map((a, r) =>
                          (0, eE.QCM)({
                            artifactKind: "dashboard",
                            pageId: e,
                            title: n?.trim() || "Dashboard",
                            annotationId: a.id,
                            label: a.targets.map((e) => e.label).join(", "),
                            line: r + 1,
                            body: a.body,
                            metadata: {
                              target: { type: "dashboard-selection", sourceFileId: t, targets: [...a.targets] },
                            },
                          }),
                        )
                      })({ pageId: eW, fileId: e_, title: c.title, notes: e }),
                    send: (e, t) =>
                      (async function (e, { accountId: t, pageId: n, fileId: a, comments: r, signal: o }) {
                        let i = { accountId: t, pageId: n },
                          l = e.get(ez, i)
                        if (null == l) return !1
                        let s = { pageId: n, intent: "write" },
                          d = e.get(eK.dashboardPageSession$, s)
                        if (
                          "ready" !== d.status ||
                          0 === r.length ||
                          r.some((e) => {
                            let t = e.localArtifactAnnotationMetadata?.target
                            return (
                              e.localArtifactAnnotationContext?.pageId !== n ||
                              "dashboard" !== e.localArtifactAnnotationContext.artifactKind ||
                              t?.type !== "dashboard-selection" ||
                              t.sourceFileId !== a ||
                              0 === t.targets.length ||
                              "" === (0, eD.rw)(e).trim()
                            )
                          })
                        )
                          return !1
                        let c = e.get(eL.q),
                          u = c?.getSession(e),
                          p = () => {
                            let n = e.get(eK.dashboardPageSession$, s)
                            return (
                              !o.aborted &&
                              (null == c ||
                                (u?.accountId === t && c.getSession(e)?.clientThreadId === u.clientThreadId)) &&
                              e.get(ez, i) === l &&
                              "ready" === n.status &&
                              n.identity.accountId === t &&
                              n.identity.userId === d.identity.userId &&
                              n.identity.requestUserId === d.identity.requestUserId &&
                              n.content.source?.fileId === a &&
                              null != n.saveEdit
                            )
                          }
                        if (!p() || (null != c && null != e.get(eU.$g) && !(await (0, eN.s7)(e, () => !p())))) return !1
                        let g = () => p() && (null == c || null == e.get(eU.$g))
                        if (!g()) return !1
                        ;(0, eF.gm)(e)
                        let m = !1
                        try {
                          await (0, eP.W)({
                            metrics: { scope: e, surface: "spaces" },
                            comments: r,
                            body: "",
                            isCurrent: g,
                            getDestination: () => (0, eq.X)(e, i, AbortSignal.any([o, AbortSignal.timeout(3e4)])),
                            onAccepted: () => {
                              m = !0
                            },
                          })
                        } catch (e) {
                          if (!m) throw e
                        }
                        return m
                      })(ex, { accountId: eG, pageId: eW, fileId: e_, comments: e, signal: t }),
                  }
                : void 0),
            (eI[154] = eG),
            (eI[155] = o),
            (eI[156] = eZ),
            (eI[157] = e_),
            (eI[158] = eW),
            (eI[159] = c.allowRequestEdits),
            (eI[160] = c.title),
            (eI[161] = tC),
            (eI[162] = ex),
            (eI[163] = el))
          : (el = eI[163]))
      let t8 = c.visible
      ;(eI[164] === Symbol.for("react.memo_cache_sentinel")
        ? ((es = { path: "index.html" }), (eI[164] = es))
        : (es = eI[164]),
        eI[165] !== o ||
        eI[166] !== eH.widgetState ||
        eI[167] !== tI.files ||
        eI[168] !== tI.rendererRevision ||
        eI[169] !== eC ||
        eI[170] !== eX ||
        eI[171] !== tw ||
        eI[172] !== u ||
        eI[173] !== e3 ||
        eI[174] !== tC ||
        eI[175] !== ek.ownerKey ||
        eI[176] !== g ||
        eI[177] !== tG
          ? ((ed =
              null != e3 && (u || tG)
                ? {
                    key: u
                      ? eX
                      : JSON.stringify(["dashboard", eC, ek.ownerKey, tw || (o && null != tC), eH.widgetState]),
                    surface: "panel",
                    tabOwner: u ? g : void 0,
                    sourceRevision: u ? tI.files : (tI.rendererRevision ?? void 0),
                    retainWhile: e3,
                  }
                : void 0),
            (eI[165] = o),
            (eI[166] = eH.widgetState),
            (eI[167] = tI.files),
            (eI[168] = tI.rendererRevision),
            (eI[169] = eC),
            (eI[170] = eX),
            (eI[171] = tw),
            (eI[172] = u),
            (eI[173] = e3),
            (eI[174] = tC),
            (eI[175] = ek.ownerKey),
            (eI[176] = g),
            (eI[177] = tG),
            (eI[178] = ed))
          : (ed = eI[178]),
        eI[179] !== ew ||
        eI[180] !== o ||
        eI[181] !== eO?.path ||
        eI[182] !== eW ||
        eI[183] !== c.title ||
        eI[184] !== eM ||
        eI[185] !== tC ||
        eI[186] !== eV
          ? ((ec =
              o && null != tC && eV
                ? {
                    activePath: eO?.path ?? null,
                    onRefresh: (e, t) =>
                      (function (e, t, a, r, o, i, l) {
                        let s = { pageId: t.id, intent: "write" },
                          d = () => {
                            let t = e.get(eK.dashboardPageSession$, s)
                            return "ready" !== t.status ||
                              null == t.saveEdit ||
                              t.ownerSignal !== o.owner ||
                              o.owner?.aborted
                              ? null
                              : t
                          },
                          c = d(),
                          u = a.slice(2),
                          p = c?.content.files ?? {}
                        if (!o.enabled || null == c || !Object.hasOwn(p, u)) return
                        let g = p[u],
                          m = e.get(o.task$)
                        if (r || null != m) {
                          r && m?.path === a && m.open(g)
                          return
                        }
                        let f = (e = g) => d()?.content.files?.[u] === e,
                          h = ++o.latest,
                          v = (e) => o.enabled && h === o.latest && f(e),
                          b = async (t) => {
                            if (e.get(o.task$) !== I) return
                            e.set(o.task$, null)
                            let n = null == t || "failed" === t
                            n && o.enabled && null != d() && i()
                            let a = c.checkForNewRevision
                            if (!(null == t || o.owner?.aborted) && null != a)
                              try {
                                ;(await a(), "completed" === t && v() && l(() => I.open()))
                              } catch {
                                !n && v() && i()
                              }
                          },
                          y = Promise.resolve()
                            .then(() => n("mfW8"))
                            .then(({ createChatGptWorkCloudThread: n }) =>
                              n({
                                scope: e,
                                projectId: void 0,
                                prompt: `Refresh the file ${u} in ${(0, tl.xR)(t.title?.replace(/[\r\n]+/gu, " ").trim() || t.id, (0, tr.$j)({ kind: "page", id: t.id }))}`,
                                isRequestCurrent: f,
                                onCompletion: (e) => void b(e),
                              }),
                            ),
                          I = {
                            path: a,
                            open: (t) => {
                              y.then((n) => {
                                let a = "threadId" in n ? n.threadId : n.clientThreadId
                                v(t) && (0, to.oo)(e, (0, ti.mv)(a))
                              }, _())
                            },
                          }
                        ;(e.set(o.task$, I), y.catch(() => b()))
                      })(
                        ew,
                        { id: eW, title: c.title },
                        e,
                        t,
                        eM,
                        () =>
                          ew
                            .get(D.Id)
                            .danger(
                              ew
                                .get(P.g)
                                .formatMessage({
                                  id: "dashboard.file.refresh.failure",
                                  defaultMessage: "Couldn\u2019t refresh the dashboard file",
                                }),
                              { errorAnalytics: { toastId: "dashboard.file.refresh.failure" } },
                            ),
                        (e) => {
                          let t = ew.get(P.g)
                          ew.get(D.Id).info(
                            t.formatMessage({
                              id: "dashboard.file.refresh.unchanged",
                              defaultMessage: "The task left this file unchanged",
                            }),
                            {
                              primaryAction: {
                                label: t.formatMessage({
                                  id: "dashboard.file.refresh.openTask",
                                  defaultMessage: "Open task",
                                }),
                                onClick: e,
                              },
                            },
                          )
                        },
                      ),
                  }
                : void 0),
            (eI[179] = ew),
            (eI[180] = o),
            (eI[181] = eO?.path),
            (eI[182] = eW),
            (eI[183] = c.title),
            (eI[184] = eM),
            (eI[185] = tC),
            (eI[186] = eV),
            (eI[187] = ec))
          : (ec = eI[187]),
        eI[188] !== tI.publication ||
        eI[189] !== c.connectorSetup ||
        eI[190] !== c.onSourceControlChange ||
        eI[191] !== ec
          ? ((eu = {
              connectorSetup: c.connectorSetup,
              onHeaderControlChange: c.onSourceControlChange,
              publication: tI.publication,
              fileRefresh: ec,
            }),
            (eI[188] = tI.publication),
            (eI[189] = c.connectorSetup),
            (eI[190] = c.onSourceControlChange),
            (eI[191] = ec),
            (eI[192] = eu))
          : (eu = eI[192]))
      let t9 = ek.admission,
        ne = null == tx ? null : tI.artifactVersion,
        nt = tI.previewArtifact ?? tI.artifactVersion ?? void 0,
        nn = tI.creatorSnapshots,
        na = tU?.requestIds,
        nr = e4 ?? void 0
      return (
        eI[193] !== e6 ? ((ep = e6.initialResolver()), (eI[193] = e6), (eI[194] = ep)) : (ep = eI[194]),
        eI[195] !== tH || eI[196] !== f
          ? ((eg = () => f.requestedQueriesForSource(tH)), (eI[195] = tH), (eI[196] = f), (eI[197] = eg))
          : (eg = eI[197]),
        eI[198] !== tI.creatorSnapshots ||
        eI[199] !== tI.files ||
        eI[200] !== tI.pageSnapshot ||
        eI[201] !== eB ||
        eI[202] !== e2 ||
        eI[203] !== eW ||
        eI[204] !== ek.admission ||
        eI[205] !== ne ||
        eI[206] !== nt ||
        eI[207] !== na ||
        eI[208] !== nr ||
        eI[209] !== ep ||
        eI[210] !== eg ||
        eI[211] !== v
          ? ((em = {
              ...eB,
              dashboardPageId: eW,
              dashboardAdmission: t9,
              dashboardVisit: v,
              dashboardArtifactKey: ne,
              dashboardPreviewKey: nt,
              dashboardCreatorSnapshots: nn,
              dashboardKeplerRuns: na,
              onDashboardConnectorRead: e2,
              dashboardPreloadOwner: nr,
              dashboardInitialToolResolver: ep,
              files: tI.files,
              pageSnapshot: tI.pageSnapshot,
              getRequestedQueries: eg,
            }),
            (eI[198] = tI.creatorSnapshots),
            (eI[199] = tI.files),
            (eI[200] = tI.pageSnapshot),
            (eI[201] = eB),
            (eI[202] = e2),
            (eI[203] = eW),
            (eI[204] = ek.admission),
            (eI[205] = ne),
            (eI[206] = nt),
            (eI[207] = na),
            (eI[208] = nr),
            (eI[209] = ep),
            (eI[210] = eg),
            (eI[211] = v),
            (eI[212] = em))
          : (em = eI[212]),
        eI[213] !== i ||
        eI[214] !== c.headerDensity ||
        eI[215] !== c.visible ||
        eI[216] !== p ||
        eI[217] !== ed ||
        eI[218] !== eu ||
        eI[219] !== em
          ? ((ef = {
              isActive: t8,
              attributes: es,
              sharedFrame: ed,
              allowInteractions: !0,
              embeddedInert: p,
              embeddedDashboardWaitForPaint: i,
              embeddedDashboardSources: eu,
              embeddedFiles: em,
              embeddedFillContainer: !0,
              embeddedPageHeaderDensity: c.headerDensity,
              embeddedMaxLength: k.AQ,
              embeddedAnnotationsEnabled: !1,
              onEmbeddedStatusChange: e8,
              onSendFollowUpMessage: null,
              onSendUntrustedFollowUpMessage: null,
              showEmbeddedInlineActions: !1,
            }),
            (eI[213] = i),
            (eI[214] = c.headerDensity),
            (eI[215] = c.visible),
            (eI[216] = p),
            (eI[217] = ed),
            (eI[218] = eu),
            (eI[219] = em),
            (eI[220] = ef))
          : (ef = eI[220]),
        eI[221] !== tW ||
        eI[222] !== t ||
        eI[223] !== tI.html ||
        eI[224] !== tI.publication ||
        eI[225] !== ea ||
        eI[226] !== tY ||
        eI[227] !== eC ||
        eI[228] !== tL ||
        eI[229] !== e2 ||
        eI[230] !== tV ||
        eI[231] !== tw ||
        eI[232] !== c.blockId ||
        eI[233] !== c.blockNavigationKey ||
        eI[234] !== c.navigationTarget ||
        eI[235] !== c.onHeaderActionsChange ||
        eI[236] !== c.showBlockActions ||
        eI[237] !== tH ||
        eI[238] !== eY ||
        eI[239] !== t6 ||
        eI[240] !== ei ||
        eI[241] !== el ||
        eI[242] !== ef
          ? ((eh = (0, a.jsx)(
              tW,
              {
                actionFocusRef: t,
                dataMenuKind: tJ,
                showBlockActions: tX,
                blockId: t1,
                blockNavigationKey: t0,
                onLocalInteraction: e2,
                reviewCache: eY,
                discussion: t2,
                navigationTarget: t3,
                onHeaderActionsChange: t4,
                html: t5,
                frameKey: eC,
                widgetState: t6,
                pendingWrite: tw,
                publication: t7,
                onPublishSnapshot: tV,
                onCacheReferences: tL,
                saveEdit: ei,
                annotationActions: el,
                rendererProps: ef,
              },
              tH,
            )),
            (eI[221] = tW),
            (eI[222] = t),
            (eI[223] = tI.html),
            (eI[224] = tI.publication),
            (eI[225] = ea),
            (eI[226] = tY),
            (eI[227] = eC),
            (eI[228] = tL),
            (eI[229] = e2),
            (eI[230] = tV),
            (eI[231] = tw),
            (eI[232] = c.blockId),
            (eI[233] = c.blockNavigationKey),
            (eI[234] = c.navigationTarget),
            (eI[235] = c.onHeaderActionsChange),
            (eI[236] = c.showBlockActions),
            (eI[237] = tH),
            (eI[238] = eY),
            (eI[239] = t6),
            (eI[240] = ei),
            (eI[241] = el),
            (eI[242] = ef),
            (eI[243] = eh))
          : (eh = eI[243]),
        eI[244] !== e4
          ? ((ev = null == e4 ? null : (0, a.jsx)(Z.z, { dataId: e4.dataId, isDashboard: !0 })),
            (eI[244] = e4),
            (eI[245] = ev))
          : (ev = eI[245]),
        eI[246] !== er || eI[247] !== eo || eI[248] !== eh || eI[249] !== ev
          ? ((ey = (0, a.jsxs)(a.Fragment, { children: [er, eo, eh, ev] })),
            (eI[246] = er),
            (eI[247] = eo),
            (eI[248] = eh),
            (eI[249] = ev),
            (eI[250] = ey))
          : (ey = eI[250]),
        ey
      )
    }
    function t_(e) {
      return "tool" === e.type
    }
    function tk(e) {
      let { name: t } = e
      return t
    }
    function tA(e) {
      let { args: t } = e
      return !(0, tt.jP)(t)
    }
    function tj(e) {
      let [t, n] = e
      return "tool" === n.type && null == n.keplerRequestId ? [{ name: t, args: n.arguments }] : []
    }
    function tT() {
      return new AbortController()
    }
    function tR() {
      return crypto.randomUUID()
    }
    function tE(e) {
      let t,
        n,
        o,
        i,
        l = (0, r.c)(11),
        { onLocalInteraction: s } = e,
        c = e.rendererProps.sharedFrame,
        [u, p] = (0, d.useState)(c)
      return (
        null != u &&
          null == u.sourceRevision &&
          c?.sourceRevision != null &&
          p({ ...u, sourceRevision: c.sourceRevision }),
        l[0] !== u || l[1] !== c || l[2] !== s
          ? ((t = () => {
              null != u &&
                (null == c ||
                  c.sourceRevision !== u.sourceRevision ||
                  c.key !== u.key ||
                  c.retainWhile !== u.retainWhile) &&
                s?.()
            }),
            (n = [u, c, s]),
            (l[0] = u),
            (l[1] = c),
            (l[2] = s),
            (l[3] = t),
            (l[4] = n))
          : ((t = l[3]), (n = l[4])),
        (0, d.useLayoutEffect)(t, n),
        l[5] !== u || l[6] !== e.rendererProps
          ? ((o = { ...e.rendererProps, sharedFrame: u }), (l[5] = u), (l[6] = e.rendererProps), (l[7] = o))
          : (o = l[7]),
        l[8] !== e || l[9] !== o
          ? ((i = (0, a.jsx)(tp.g, { ...e, rendererProps: o })), (l[8] = e), (l[9] = o), (l[10] = i))
          : (i = l[10]),
        i
      )
    }
    function tD(e) {
      let t,
        n,
        o,
        i,
        l,
        s,
        c = (0, r.c)(20),
        {
          onRetry: p,
          pageId: g,
          host: m,
          kind: f,
          allowRequestEdits: h,
          canEdit: v,
          sidePanel: b,
          panelTabId: I,
          onHeaderActionsChange: x,
        } = e
      switch (
        (c[0] !== h || c[1] !== v || c[2] !== f || c[3] !== x || c[4] !== I || c[5] !== b
          ? ((t = () => {
              if ("loading" === f && null != x)
                return (
                  x({
                    dataMenuKind: "refresh",
                    refresh: null,
                    editing: v && h ? (0, a.jsx)(es.CG, { sidePanel: b, panelTabId: I }) : null,
                  }),
                  () => x(null)
                )
            }),
            (n = [f, x, v, h, b, I]),
            (c[0] = h),
            (c[1] = v),
            (c[2] = f),
            (c[3] = x),
            (c[4] = I),
            (c[5] = b),
            (c[6] = t),
            (c[7] = n))
          : ((t = c[6]), (n = c[7])),
        (0, d.useLayoutEffect)(t, n),
        f)
      ) {
        case "loading":
          break
        case "empty": {
          let e
          ;(c[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, {
                id: "pages.dashboard.noReference",
                defaultMessage: "This dashboard has no visualization yet",
              })),
              (c[8] = e))
            : (e = c[8]),
            (o = e))
          break
        }
        case "failed": {
          let e
          ;(c[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, {
                id: "pages.dashboard.referenceUnavailable",
                defaultMessage: "This dashboard couldn't be loaded",
              })),
              (c[9] = e))
            : (e = c[9]),
            (o = e))
        }
      }
      let w = "empty" === f || ("failed" === f && null != p) ? "rendered" : f
      return (
        c[10] !== m || c[11] !== g || c[12] !== w
          ? ((i = (0, a.jsx)(q.J, { host: m, pageId: g, documentType: y.K5, status: w })),
            (c[10] = m),
            (c[11] = g),
            (c[12] = w),
            (c[13] = i))
          : (i = c[13]),
        c[14] !== p || c[15] !== o
          ? ((l =
              null == o
                ? td.U
                : (0, a.jsx)(E.A, {
                    layout: "page",
                    title: o,
                    actions:
                      p &&
                      (0, a.jsx)(R.$, {
                        color: "outline",
                        size: "detailAction",
                        onClick: p,
                        children: (0, a.jsx)(u.A, { id: "pages.document.retry", defaultMessage: "Retry" }),
                      }),
                  })),
            (c[14] = p),
            (c[15] = o),
            (c[16] = l))
          : (l = c[16]),
        c[17] !== i || c[18] !== l
          ? ((s = (0, a.jsxs)(a.Fragment, { children: [i, l] })), (c[17] = i), (c[18] = l), (c[19] = s))
          : (s = c[19]),
        s
      )
    }
    var tP = n("Kg41"),
      tM = n("lQ5c"),
      tO = n("cTGd")
    function tq(e) {
      let t,
        n,
        o,
        i = (0, r.c)(11),
        { pageId: l } = e,
        d = (0, s.gh)(W.GD),
        c = (0, p.A)(),
        u = (0, s._U)(tO.V, l)
      return (
        i[0] !== c || i[1] !== u
          ? ((t = u ? c.formatMessage(tM.cJ) : void 0), (i[0] = c), (i[1] = u), (i[2] = t))
          : (t = i[2]),
        i[3] !== c || i[4] !== l || i[5] !== d
          ? ((n = () => {
              ;(0, tP.Co)(d, {
                pageId: l,
                dashboard: !0,
                prompt: c.formatMessage({
                  id: "codex.pages.automations.scheduleSuggestion.startDashboardSchedulePrompt",
                  defaultMessage: "Help me create a new schedule that keeps this dashboard up to date.",
                }),
              })
            }),
            (i[3] = c),
            (i[4] = l),
            (i[5] = d),
            (i[6] = n))
          : (n = i[6]),
        i[7] !== l || i[8] !== t || i[9] !== n
          ? ((o = (0, a.jsx)(es.b5, { pageId: l, disabledReason: t, onClick: n })),
            (i[7] = l),
            (i[8] = t),
            (i[9] = n),
            (i[10] = o))
          : (o = i[10]),
        o
      )
    }
    var tU = n("cUfo"),
      tN = n("TrjD"),
      tF = n("Y8ST"),
      tL = n("ljkw"),
      tV = n("NnV7")
    let tK = new Set([
      "share-page-or-space",
      "pin-page",
      "unpin-page",
      "rename-page",
      "page-activity",
      "move-page",
      "copy-page-actions",
      "open-page-in-new-window",
      "archive-page",
    ])
    function tz(e) {
      let t,
        n,
        o,
        i,
        l,
        d,
        c = (0, r.c)(18)
      c[0] !== e
        ? (({ navigation: n, onToggleData: o, ...t } = e), (c[0] = e), (c[1] = t), (c[2] = n), (c[3] = o))
        : ((t = c[1]), (n = c[2]), (o = c[3]))
      let u = (0, s.gh)(F.u),
        g = (0, p.A)(),
        { pageId: m } = n,
        { isVisible: f, metadata: h } = t,
        v = (0, s._U)(f && h.access.can_write ? eK.h5 : null, m)
      return (
        c[4] !== h || c[5] !== n.title || c[6] !== v || c[7] !== u
          ? ((i =
              v &&
              ((e) => {
                let t = v(h.current_sequence, n.title)
                ;(0, tF._S)({ scope: u, onCloseAutoFocus: e, ...t })
              })),
            (c[4] = h),
            (c[5] = n.title),
            (c[6] = v),
            (c[7] = u),
            (c[8] = i))
          : (i = c[8]),
        c[9] !== g || c[10] !== n || c[11] !== o
          ? ((l = (e, t) =>
              (0, a.jsx)(tN.bd, {
                navigation: n,
                separateNavigation: !0,
                ariaLabel: (0, tV.S8)(g, n.title),
                menu: e,
                allowedActionIds: tK,
                triggerRef: t,
                fileActions:
                  null != o &&
                  (0, a.jsx)(tU.i, {
                    menu: e,
                    items: [
                      {
                        id: "dashboard-data",
                        message: ed.YA,
                        ...(0, tF.XB)({ 16: eg.on4, 20: eg.NSE }),
                        selectAfterClose: !0,
                        onSelect: () => o(t),
                      },
                    ],
                  }),
              })),
            (c[9] = g),
            (c[10] = n),
            (c[11] = o),
            (c[12] = l))
          : (l = c[12]),
        c[13] !== t || c[14] !== m || c[15] !== i || c[16] !== l
          ? ((d = (0, a.jsx)(tL.x, {
              ...t,
              pageId: m,
              editorView: null,
              getMarkdown: null,
              onRename: i,
              renderMenu: l,
            })),
            (c[13] = t),
            (c[14] = m),
            (c[15] = i),
            (c[16] = l),
            (c[17] = d))
          : (d = c[17]),
        d
      )
    }
    var t$ = n("MM0V"),
      tB = n("Bbed"),
      tH = n("zOE4"),
      tW = n("kLZZ"),
      tG = n("RTLj"),
      tY = n("RNul"),
      tZ = n("dClc"),
      tQ = n("YMIZ")
    function tJ(e) {
      let t,
        n,
        o,
        i,
        l,
        p,
        g,
        m,
        f = (0, r.c)(36),
        { pageId: h, connecting: v, isVisible: y } = e,
        I = (0, s.gh)(F.u),
        [x, w] = (0, d.useState)(null),
        [C, S] = (0, d.useState)(null),
        _ = (0, s._U)(B.UO, h),
        k = (0, s._U)(tQ.z, _),
        A = (0, s._U)(tQ.z, h) ?? k,
        j = (0, s.Ul)(B.DO),
        T = (0, s.Ul)(b.chatGptAuthenticatedUserId$),
        R = A?.accountId === j && A.userId === T ? A : null,
        E = R?.phase,
        P = R?.retrySave,
        M = null == P && ("preparing_template" === E || "uploading" === E || "saving" === E),
        O = M ? "pending" : E
      ;(null != P && (O = "retry"),
        f[0] !== j || f[1] !== O || f[2] !== h || f[3] !== T
          ? ((t = [h, j, T, O]), (f[0] = j), (f[1] = O), (f[2] = h), (f[3] = T), (f[4] = t))
          : (t = f[4]))
      let q = t.join(":"),
        U = (void 0 === y || y) && null != E && C !== q
      if (
        (f[5] !== q || f[6] !== h || f[7] !== M || f[8] !== I || f[9] !== U
          ? ((n = () => {
              if (U && !M)
                return I.get(D.Id).custom({
                  id: `artifact-import:${h}`,
                  duration: 0,
                  position: "top-center",
                  level: "warning",
                  onUserDismiss: () => S(q),
                  content: (e) => {
                    let { close: t } = e
                    return (0, a.jsx)("div", {
                      ref: (e) => {
                        w(null == e ? null : { element: e, close: t, notice: q })
                      },
                    })
                  },
                }).close
            }),
            (o = [q, h, M, I, U]),
            (f[5] = q),
            (f[6] = h),
            (f[7] = M),
            (f[8] = I),
            (f[9] = U),
            (f[10] = n),
            (f[11] = o))
          : ((n = f[10]), (o = f[11])),
        (0, d.useEffect)(n, o),
        null != P)
      ) {
        let e
        ;(f[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(u.A, {
              id: "artifactHandoff.pendingImageSave",
              defaultMessage: "Images haven't finished saving",
            })),
            (f[12] = e))
          : (e = f[12]),
          (i = e))
      } else if ("preparing_template" === E) {
        let e
        ;(f[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(u.A, {
              id: "pages.presentation.quickStart.addingTemplate",
              defaultMessage: "Adding template\u2026",
            })),
            (f[13] = e))
          : (e = f[13]),
          (i = e))
      } else if (M && void 0 !== v && v) {
        let e
        ;(f[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(u.A, { id: "artifactHandoff.connecting", defaultMessage: "Connecting\u2026" })),
            (f[14] = e))
          : (e = f[14]),
          (i = e))
      } else if (M) {
        let e
        ;(f[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(u.A, {
              id: "artifactHandoff.processingImages",
              defaultMessage: "Processing images\u2026",
            })),
            (f[15] = e))
          : (e = f[15]),
          (i = e))
      } else if ("partial_failure" === E) {
        let e
        ;(f[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(u.A, {
              id: "artifactHandoff.someImagesFailed",
              defaultMessage: "Some images couldn't upload",
            })),
            (f[16] = e))
          : (e = f[16]),
          (i = e))
      } else {
        let e
        ;(f[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(u.A, {
              id: "artifactHandoff.imageImportFailed",
              defaultMessage: "Images couldn't finish importing",
            })),
            (f[17] = e))
          : (e = f[17]),
          (i = e))
      }
      if (U && M) {
        let e, t, n
        return (
          f[18] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(tY.y, { className: "icon-sm" })), (f[18] = e))
            : (e = f[18]),
          f[19] !== q ? ((t = () => S(q)), (f[19] = q), (f[20] = t)) : (t = f[20]),
          f[21] !== i || f[22] !== t
            ? ((n = (0, a.jsx)("div", {
                className:
                  "pointer-events-none absolute inset-x-0 top-[var(--viewer-header-height)] z-20 flex justify-center p-2",
                role: "status",
                children: (0, a.jsx)(tZ.T, { level: "info", title: i, leading: e, onClose: t }),
              })),
              (f[21] = i),
              (f[22] = t),
              (f[23] = n))
            : (n = f[23]),
          n
        )
      }
      return U && x?.notice === q
        ? (f[24] !== q || f[25] !== x
            ? ((l = () => {
                ;(S(q), x.close())
              }),
              (f[24] = q),
              (f[25] = x),
              (f[26] = l))
            : (l = f[26]),
          f[27] !== P
            ? ((p =
                null == P
                  ? void 0
                  : {
                      label: (0, a.jsx)(u.A, { id: "artifactHandoff.retrySave", defaultMessage: "Retry save" }),
                      onClick: P,
                    }),
              (f[27] = P),
              (f[28] = p))
            : (p = f[28]),
          f[29] !== i || f[30] !== l || f[31] !== p
            ? ((g = (0, a.jsx)(tZ.T, { level: "warning", title: i, onClose: l, primaryAction: p })),
              (f[29] = i),
              (f[30] = l),
              (f[31] = p),
              (f[32] = g))
            : (g = f[32]),
          f[33] !== g || f[34] !== x.element
            ? ((m = (0, c.createPortal)(g, x.element)), (f[33] = g), (f[34] = x.element), (f[35] = m))
            : (m = f[35]),
          m)
        : null
    }
    var tX = n("TIbG"),
      t1 = n("YCKz"),
      t0 = n("d3zM"),
      t2 = n("Ob1U"),
      t3 = n("rpnz"),
      t4 = n("lznL"),
      t5 = n("mNPx"),
      t6 = n("NraH"),
      t7 = n("QJmH"),
      t8 = n("e1xH"),
      t9 = n("jVhH"),
      ne = n("ysNH"),
      nt = n("iRMi"),
      nn = n("wBBm"),
      na = n("YTYy"),
      nr = n("P3xD"),
      no = n("JPlo"),
      ni = n("xDud"),
      nl = n("Fwj5"),
      ns = n("Mt4K"),
      nd = n("ENpp"),
      nc = n("ZCWn"),
      nu = n("yoOF"),
      np = n("WpXe"),
      ng = n("xEzG"),
      nm = n("NlEr"),
      nf = n("xPhM"),
      nh = n("qPPq"),
      nv = n("nf3G"),
      nb = n("sMz9"),
      ny = n("soaw"),
      nI = n("bIvi"),
      nx = n("HSxl"),
      nw = n("yGJW")
    function nC(e) {
      let t,
        n,
        a,
        o = (0, r.c)(17),
        { analytics: i, controls: l, headerControlPresent: c } = e,
        u = (0, s.gh)(F.u),
        p = i?.pageId,
        g = i?.artifactKey,
        m = i?.artifactType,
        f = l.annotationAvailable,
        h = i?.isActive,
        v = (0, d.useRef)(null)
      o[0] !== u
        ? ((t = (e) => (0, nw.yy)(u, nt.CodexArtifactAnnotationEntrypointEvaluated, e)), (o[0] = u), (o[1] = t))
        : (t = o[1])
      let b = (0, d.useEffectEvent)(t)
      return (
        o[2] !== g || o[3] !== m || o[4] !== f || o[5] !== c || o[6] !== h || o[7] !== b || o[8] !== p
          ? ((n = () => {
              if (!h || null == g || null == m || null == f) return
              let e = v.current
              ;(e?.artifactKey !== g || e.artifactType !== m || e.eligible !== f || e.headerControlPresent !== c) &&
                ((v.current = { artifactKey: g, artifactType: m, eligible: f, headerControlPresent: c }),
                b({
                  artifactKind:
                    "slides" === m
                      ? nt.CodexArtifactKind.CODEX_ARTIFACT_KIND_PRESENTATION
                      : nt.CodexArtifactKind.CODEX_ARTIFACT_KIND_SPREADSHEET,
                  annotationSurface: nt.CodexArtifactAnnotationSurface.CODEX_ARTIFACT_ANNOTATION_SURFACE_SPACES,
                  eligible: f,
                  headerControlPresent: c,
                  pageId: p,
                }))
            }),
            (o[2] = g),
            (o[3] = m),
            (o[4] = f),
            (o[5] = c),
            (o[6] = h),
            (o[7] = b),
            (o[8] = p),
            (o[9] = n))
          : (n = o[9]),
        o[10] !== g || o[11] !== m || o[12] !== f || o[13] !== c || o[14] !== h || o[15] !== p
          ? ((a = [g, m, f, c, h, p]),
            (o[10] = g),
            (o[11] = m),
            (o[12] = f),
            (o[13] = c),
            (o[14] = h),
            (o[15] = p),
            (o[16] = a))
          : (a = o[16]),
        (0, d.useEffect)(n, a),
        null
      )
    }
    let nS = (0, s.bD)(F.u, (e) => [])
    var n_ = n("BYRk"),
      nk = n("cpdY"),
      nA = n("iPc8"),
      nj = n("U5jb")
    n("yi0u")
    var nT = n("NvrT"),
      nR = n("Kwur"),
      nE = n("zLIa"),
      nD = n("lM9l"),
      nP = n("KK9A"),
      nM = n("Ky5X"),
      nO = n("Um9I"),
      nq = n("ZhLA"),
      nU = n("dKO6"),
      nN = n("Ot7V")
    function nF(e) {
      let t,
        n,
        o,
        i = (0, r.c)(12),
        { pageId: l, compatibility: d, hasPendingChanges: c, isCurrent: u } = e,
        p = (0, s.gh)(F.u)
      i[0] !== u || i[1] !== l || i[2] !== p
        ? ((t = () => {
            let e = p.get(M.DO)
            if (null == e || !u(e)) return
            let t = (window.document.documentElement.dataset.routerBasename ?? "").replace(/\/$/, ""),
              n = new URL(`${t}/space/${encodeURIComponent(l)}`, window.location.origin)
            ;(n.searchParams.set("account_id", e),
              (0, nN.Rh)({
                href: n.href,
                initiator: "open_in_browser_bridge",
                openAsWebsite: !0,
                disposition: "new-tab",
              }))
          }),
          (i[0] = u),
          (i[1] = l),
          (i[2] = p),
          (i[3] = t))
        : (t = i[3])
      let g = t
      return (
        i[4] !== g || i[5] !== l ? ((n = void 0), (i[4] = g), (i[5] = l), (i[6] = n)) : (n = i[6]),
        i[7] !== d || i[8] !== c || i[9] !== l || i[10] !== n
          ? ((o = (0, a.jsx)(nU.R, { documentId: l, compatibility: d, hasPendingChanges: c, browserAction: n })),
            (i[7] = d),
            (i[8] = c),
            (i[9] = l),
            (i[10] = n),
            (i[11] = o))
          : (o = i[11]),
        o
      )
    }
    var nL = n("yI91"),
      nV = n("ripK"),
      nK = n("sbEV"),
      nz = n("TE8W"),
      n$ = n("TzLh"),
      nB = n("vHl2"),
      nH = n("X6Vn")
    function nW(e) {
      let t,
        n,
        a,
        o,
        i,
        l = (0, r.c)(22),
        { controller: c, editable: u, isCurrent: p, onPaint: g } = e,
        m = (0, nH.Rv)(),
        f = (0, s._U)(t1.hM, (0, d.useContext)(t1.HE)) && !m
      l[0] !== p
        ? ((t = (e, t) => {
            let n,
              a = (0, n$.L)(e, p, (e) => {
                ;(n?.(),
                  (n = (0, H.n)(window, () => {
                    e.isCurrent() && "visible" === document.visibilityState && (a(), t())
                  })))
              })
            return () => {
              ;(n?.(), a())
            }
          }),
          (l[0] = p),
          (l[1] = t))
        : (t = l[1])
      let h = (0, d.useEffectEvent)(t)
      return (
        l[2] !== c || l[3] !== h || l[4] !== g || l[5] !== f
          ? ((n = () => {
              if (f) return h(c, () => g("first_visible"))
            }),
            (l[2] = c),
            (l[3] = h),
            (l[4] = g),
            (l[5] = f),
            (l[6] = n))
          : (n = l[6]),
        l[7] !== c || l[8] !== g || l[9] !== f
          ? ((a = [c, g, f]), (l[7] = c), (l[8] = g), (l[9] = f), (l[10] = a))
          : (a = l[10]),
        (0, d.useLayoutEffect)(n, a),
        l[11] !== c || l[12] !== u || l[13] !== h || l[14] !== g || l[15] !== f
          ? ((o = () => {
              if (f && u) return h(c, () => g("editable"))
            }),
            (l[11] = c),
            (l[12] = u),
            (l[13] = h),
            (l[14] = g),
            (l[15] = f),
            (l[16] = o))
          : (o = l[16]),
        l[17] !== c || l[18] !== u || l[19] !== g || l[20] !== f
          ? ((i = [c, u, g, f]), (l[17] = c), (l[18] = u), (l[19] = g), (l[20] = f), (l[21] = i))
          : (i = l[21]),
        (0, d.useLayoutEffect)(o, i),
        null
      )
    }
    let nG = (0, a.jsx)(nD.A, { className: "size-3" }),
      nY = {
        fallback: (0, a.jsx)("div", {
          className: "absolute inset-x-0 top-[var(--page-header-clearance,0px)] bottom-0",
          children: (0, a.jsx)(tH.LoadingPage, { fillParent: !0 }),
        }),
        errorFallback: (0, a.jsx)("div", {
          className: "first:pt-[var(--page-header-clearance,0px)]",
          children: (0, a.jsx)(t$.l, {
            type: "error",
            content: (0, a.jsx)(u.A, {
              id: "pages.document.editorLoadError",
              defaultMessage: "The document editor could not load",
            }),
          }),
        }),
      },
      nZ = (0, tB._)(
        async () =>
          (
            await Promise.all([
              n.e(593475),
              n.e(577298),
              n.e(434345),
              n.e(529162),
              n.e(879792),
              n.e(68876),
              n.e(284412),
              n.e(694843),
              n.e(752175),
              n.e(637754),
              n.e(83317),
              n.e(249875),
              n.e(662232),
              n.e(515185),
            ]).then(() => n("WWBj"))
          ).SheetsEditor,
        {
          suspendToParent: !0,
          errorFallback: (e, t) =>
            (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsx)(m.gO, { kind: "load", recoveryUi: "screen" }),
                (0, a.jsx)(t9.r, {
                  target: e.loadErrorTarget,
                  reason: "editor_module_failed",
                  documentType: "granola_workbook",
                  error: t,
                }),
                null == e.renderLayout ? nY.errorFallback : e.renderLayout({ header: null, content: nY.errorFallback }),
              ],
            }),
        },
      ),
      nQ = (0, tB._)(
        async () =>
          (
            await Promise.all([
              n.e(854102),
              n.e(593475),
              n.e(652500),
              n.e(877652),
              n.e(577298),
              n.e(652320),
              n.e(434345),
              n.e(622962),
              n.e(597675),
              n.e(68876),
              n.e(284412),
              n.e(694843),
              n.e(752175),
              n.e(637754),
              n.e(83317),
              n.e(249875),
              n.e(80959),
              n.e(17252),
              n.e(155523),
            ]).then(() => n("XgKA"))
          ).PresentationEditor,
        {
          suspendToParent: !0,
          errorFallback: (e, t) =>
            (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsx)(t6.It, {
                  operation: "pages.bootstrap.load",
                  documentType: "granola_presentation",
                  getErrorContext: e.errorContext,
                  visible: e.errorVisible,
                  pagesErrorCode: "editor_module_failed",
                  error: t,
                  kind: "load",
                  recoveryUi: "screen",
                }),
                (0, a.jsx)(t9.r, {
                  target: e.loadErrorTarget,
                  reason: "editor_module_failed",
                  documentType: "granola_presentation",
                  error: t,
                }),
                null == e.renderLayout ? nY.errorFallback : e.renderLayout({ header: null, content: nY.errorFallback }),
              ],
            }),
        },
      )
    function nJ(e) {
      var t, n, o
      let i,
        l,
        c,
        f,
        h,
        v,
        b,
        y,
        I,
        x,
        w,
        C,
        S,
        _,
        k,
        A,
        j,
        T,
        E,
        D,
        P,
        M,
        O,
        q,
        U,
        N,
        L,
        V,
        K,
        z,
        B,
        H,
        W,
        G,
        Y,
        Z,
        Q,
        J,
        X,
        ee = (0, r.c)(335),
        {
          slideNavigation: et,
          activityPanel: en,
          inspectorPanel: ea,
          experience: er,
          loadErrorTarget: eo,
          renderHeaderObserver: ei,
          document: el,
          handoff: es,
          onCanvasFirstFrameRendered: ed,
          documentType: ec,
          renderArtifactHeader: eu,
          renderLayout: ep,
          commentsSidebarOpen: eg,
          onCommentsSidebarOpenChange: em,
          schedulesSidebarOpen: ef,
          onSchedulesSidebarOpenChange: eh,
          headerSpaceReserved: ev,
          topSafeAreaPx: eb,
          bottomSafeAreaPx: ey,
          isActive: eI,
          isVisible: ex,
          onBack: ew,
          onClose: eC,
          onAdditionalUserContextReady: eS,
          onPresentationContextReady: e_,
          sheetsComposer: ek,
          stackedSlideSelectionLabel: eA,
          reviewTools: ej,
          readOnly: eT,
          allowComments: eR,
          generation: eE,
          onCommentThreadsChange: eD,
          onCommentBodiesReady: eP,
          viewOnly: eM,
        } = e,
        eO = void 0 !== eT && eT,
        eq = void 0 !== eR && eR,
        eU = void 0 !== eM && eM,
        eN = (0, s.gh)(F.u)
      ee[0] !== eU ? ((i = (0, nO.kI)(eU)), (ee[0] = eU), (ee[1] = i)) : (i = ee[1])
      let eF = i,
        eL = (0, p.A)(),
        eV = (0, d.useContext)(g.$w)
      ee[2] !== eV ? ((l = (e) => (0, g.UO)(eV, e)), (ee[2] = eV), (ee[3] = l)) : (l = ee[3])
      let eK = l,
        ez = el?.engineControlsSource
      ee[4] !== ez ? ((c = (e) => ez?.subscribe(e) ?? n6), (ee[4] = ez), (ee[5] = c)) : (c = ee[5])
      let e$ = c
      ee[6] !== ez ? ((f = () => ez?.getEngineControls()), (ee[6] = ez), (ee[7] = f)) : (f = ee[7])
      let eB = f,
        eH = (0, d.useSyncExternalStore)(e$, eB, n5)
      ee[8] !== eH || ee[9] !== el
        ? ((h = null != eH && (0, t4.xO)(el?.status.error ?? null)), (ee[8] = eH), (ee[9] = el), (ee[10] = h))
        : (h = ee[10])
      let eW = h
      ee[11] !== el || ee[12] !== ec
        ? ((v = null == el || el.isCurrent()),
          (t = ec),
          (n = el),
          (o = v),
          (b =
            "granola_workbook" === t &&
            o &&
            n?.initialCrdtState != null &&
            "unreadable" !== n.status.schemaCompatibility
              ? `${n.editorId}:${n.generation}`
              : null),
          (ee[11] = el),
          (ee[12] = ec),
          (ee[13] = v),
          (ee[14] = b))
        : ((v = ee[13]), (b = ee[14]))
      let eG = b
      ee[15] !== eG ? ((y = () => ({ key: eG, origin: new nz.cn() })), (ee[15] = eG), (ee[16] = y)) : (y = ee[16])
      let [eY, eZ] = (0, d.useState)(y)
      eY.key !== eG && eZ({ key: eG, origin: new nz.cn() })
      let eQ = eY.origin
      ee[17] !== eq || ee[18] !== eF || ee[19] !== eO
        ? ((I = () => (!eO && eF.editing) || (eq && eF.collaboration)),
          (ee[17] = eq),
          (ee[18] = eF),
          (ee[19] = eO),
          (ee[20] = I))
        : (I = ee[20])
      let eJ = (0, nI.K)(I),
        eX = (0, d.useRef)(null)
      ee[21] !== es ? ((x = () => es?.onReady()), (ee[21] = es), (ee[22] = x)) : (x = ee[22])
      let e1 = (0, nI.K)(x)
      ee[23] !== el?.isCurrent || ee[24] !== es?.onRendererReady
        ? ((w = (e) => (0, n$.L)(e, el?.isCurrent ?? n4, es?.onRendererReady)),
          (ee[23] = el?.isCurrent),
          (ee[24] = es?.onRendererReady),
          (ee[25] = w))
        : (w = ee[25])
      let e0 = (0, nI.K)(w),
        e2 = el?.blankSlide?.paint
      ee[26] !== el || ee[27] !== es
        ? ((C = (e) => {
            el?.isCurrent() &&
              es?.onRendererStarted?.({ token: (0, n$.z)(e, el.isCurrent).token, isCurrent: el.isCurrent })
          }),
          (ee[26] = el),
          (ee[27] = es),
          (ee[28] = C))
        : (C = ee[28])
      let e3 = C,
        e4 = el?.onCanvasControllerReady
      ee[29] !== e0 || ee[30] !== e4 || ee[31] !== e1
        ? ((S = (e) => {
            let t = e4?.(e)
            e1()
            let n = e0(e)
            return () => {
              ;(n(), t?.())
            }
          }),
          (ee[29] = e0),
          (ee[30] = e4),
          (ee[31] = e1),
          (ee[32] = S))
        : (S = ee[32])
      let e5 = S,
        e6 = el?.onPresentationControllerReady,
        e7 = el?.onSnapshotControllerReady
      ee[33] !== eK || ee[34] !== e0 || ee[35] !== eP || ee[36] !== e6 || ee[37] !== e7
        ? ((_ = (e) => {
            let t = null != e6 ? e6(e, eK) : e7?.(e),
              n = e0(e),
              a = eP?.(() => (e.getSnapshot().commentThreads ?? []).flatMap(n0))
            return () => {
              ;(n(), a?.(), t?.())
            }
          }),
          (ee[33] = eK),
          (ee[34] = e0),
          (ee[35] = eP),
          (ee[36] = e6),
          (ee[37] = e7),
          (ee[38] = _))
        : (_ = ee[38])
      let e8 = _
      ee[39] !== el || ee[40] !== er
        ? ((k = (e) => {
            let t = er?.startRetry()
            ;(void 0 !== e && e && el?.retrySyncError != null ? el.retrySyncError() : el?.reconnect(),
              t?.requestCompleted())
          }),
          (ee[39] = el),
          (ee[40] = er),
          (ee[41] = k))
        : (k = ee[41])
      let e9 = k
      ee[42] !== e9 ? ((A = () => e9()), (ee[42] = e9), (ee[43] = A)) : (A = ee[43])
      let te = A
      "granola_workbook" === ec ? nZ.prefetch() : "granola_presentation" === ec && nQ.prefetch()
      let tt = el?.status.schemaCompatibility === "unreadable"
      ee[44] !== el ? ((j = null == el ? null : (0, t4.Gg)(el.status)), (ee[44] = el), (ee[45] = j)) : (j = ee[45])
      let tn = j,
        ta =
          null != el &&
          null != tn &&
          !eW &&
          !tt &&
          ("page_room_full" === tn || null == el.initialCrdtState || "error" === el.status.phase) &&
          "unsaved_changes_lost" !== tn
      ee[46] !== ta || ee[47] !== ez || ee[48] !== tn || ee[49] !== eW
        ? ((T = null),
          eW && null != ez ? (T = "terminal") : ta && (T = "page_room_full" === tn ? "room_full" : "sync_error"),
          (ee[46] = ta),
          (ee[47] = ez),
          (ee[48] = tn),
          (ee[49] = eW),
          (ee[50] = T))
        : (T = ee[50])
      let tr = "granola_workbook" === ec && v && !1 !== eI && !1 !== ex ? el?.connectionMetrics : null,
        to = el?.recordSheetSyncErrorVisible
      ee[51] !== to || ee[52] !== eN || ee[53] !== tr || ee[54] !== T
        ? ((E = (e) => {
            if (null != e && null != tr && null != T) return (0, nB.G)(eN, e, tr, T, to)
          }),
          (ee[51] = to),
          (ee[52] = eN),
          (ee[53] = tr),
          (ee[54] = T),
          (ee[55] = E))
        : (E = ee[55])
      let ti = E
      if (!v) {
        let e, t
        return (
          ee[56] !== ep
            ? ((e = null == ep ? nY.fallback : ep({ header: null, content: nY.fallback })), (ee[56] = ep), (ee[57] = e))
            : (e = ee[57]),
          ee[58] !== e ? ((t = (0, a.jsx)(a.Fragment, { children: e })), (ee[58] = e), (ee[59] = t)) : (t = ee[59]),
          t
        )
      }
      ee[60] !== eF.editing || ee[61] !== el || ee[62] !== eO
        ? ((D =
            null == el
              ? { editable: !1, expected: !1, reason: "excluded" }
              : (0, nz.pe)({
                  status: el.status,
                  hasContent: null != el.initialCrdtState,
                  readOnly: !0 === eO,
                  editingAllowed: eF.editing,
                })),
          (ee[60] = eF.editing),
          (ee[61] = el),
          (ee[62] = eO),
          (ee[63] = D))
        : (D = ee[63])
      let tl = D,
        ts = el?.initialCrdtState == null ? "screen" : "notice"
      if (
        (ee[64] !== el || ee[65] !== ec || ee[66] !== er || ee[67] !== ez || ee[68] !== ti || ee[69] !== eW
          ? ((P =
              eW &&
              null != ez &&
              null != el &&
              (0, a.jsx)(nq.p, {
                source: ez,
                experience: er,
                messageRef: "granola_workbook" === ec ? ti : void 0,
                children: !1,
              })),
            (ee[64] = el),
            (ee[65] = ec),
            (ee[66] = er),
            (ee[67] = ez),
            (ee[68] = ti),
            (ee[69] = eW),
            (ee[70] = P))
          : (P = ee[70]),
        ee[71] !== el || ee[72] !== ec || ee[73] !== tl || ee[74] !== er || ee[75] !== eI || ee[76] !== ex
          ? ((M =
              null != el &&
              el.status.recoveryCount > 0 &&
              (0, a.jsx)(t$.l, {
                type: "warning",
                content: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(t6.It, {
                      tracker: er,
                      kind: "sync",
                      recoveryUi: "notice",
                      operation: "pages.realtime.notice",
                      documentType: ec,
                      pageId: el.status.pageId,
                      visible: !1 !== eI && !1 !== ex && el.isCurrent(),
                      getErrorContext: el.getErrorContext,
                      getNativeRecoveryDiagnostics: () =>
                        el.recordRecoveryBannerAppearance?.("recovery_copy", tl.editable),
                      recoveryBanner: !0,
                      syncWarningBanner: !0,
                    }),
                    (0, a.jsx)(u.A, {
                      id: "pages.native.recoveryCopyKept",
                      defaultMessage:
                        "Some edits could not be synced. A recovery copy is kept in this tab; download it before closing.",
                    }),
                  ],
                }),
                customCtas: (0, a.jsx)(R.$, {
                  onClick: () => {
                    let e = el.getRecoverySnapshotsV1()
                    0 !== e.length &&
                      (0, nV.W)(
                        new Blob(
                          [
                            JSON.stringify({
                              format: "native-document-recovery-v1",
                              documentType: ec,
                              pageId: el.status.pageId,
                              snapshots: e.map(nX),
                            }),
                          ],
                          { type: "application/json" },
                        ),
                        "document-recovery.json",
                      )
                  },
                  children: (0, a.jsx)(u.A, {
                    id: "pages.native.downloadRecoveryCopy",
                    defaultMessage: "Download recovery copy",
                  }),
                }),
              })),
            (ee[71] = el),
            (ee[72] = ec),
            (ee[73] = tl),
            (ee[74] = er),
            (ee[75] = eI),
            (ee[76] = ex),
            (ee[77] = M))
          : (M = ee[77]),
        ee[78] !== el || ee[79] !== ec || ee[80] !== er
          ? ((O =
              el?.status.phase === "ready" &&
              "page_limit_exceeded" === el.status.error &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(m.vw, { tracker: er, kind: "sync" }),
                  (0, a.jsx)(t$.l, { type: "error", content: (0, a.jsx)(nK.v, { documentType: ec }) }),
                ],
              })),
            (ee[78] = el),
            (ee[79] = ec),
            (ee[80] = er),
            (ee[81] = O))
          : (O = ee[81]),
        ee[82] !== el || ee[83] !== er
          ? ((q =
              null != el &&
              el.status.unsavedChangesLost > 0 &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(m.vw, { tracker: er, kind: "unsaved_changes", recoveryUi: "notice" }),
                  (0, a.jsx)(t$.l, {
                    type: "warning",
                    content: (0, a.jsx)(u.A, {
                      id: "pages.native.unsavedChangesLost",
                      defaultMessage: "Some unsaved edits could not be kept after access changed",
                    }),
                  }),
                ],
              })),
            (ee[82] = el),
            (ee[83] = er),
            (ee[84] = q))
          : (q = ee[84]),
        ee[85] !== eF.collaboration ||
        ee[86] !== el ||
        ee[87] !== ec ||
        ee[88] !== tl ||
        ee[89] !== er ||
        ee[90] !== eI ||
        ee[91] !== ex ||
        ee[92] !== te
          ? ((U =
              eF.collaboration &&
              el?.engineControlsSource == null &&
              el?.status.error === "native_comment_conflict" &&
              (0, a.jsx)(t$.l, {
                type: "warning",
                content: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(t6.It, {
                      tracker: er,
                      kind: "sync",
                      recoveryUi: "notice",
                      operation: "pages.realtime.notice",
                      documentType: ec,
                      pageId: el.status.pageId,
                      pagesErrorCode: "native_comment_conflict",
                      visible: !1 !== eI && !1 !== ex && el.isCurrent(),
                      getErrorContext: el.getErrorContext,
                      getNativeRecoveryDiagnostics: () =>
                        el.recordRecoveryBannerAppearance?.("comment_conflict", tl.editable),
                      syncWarningBanner: !0,
                    }),
                    (0, a.jsx)(u.A, {
                      id: "pages.native.commentConflict",
                      defaultMessage:
                        "Comments changed before yours could save. Reload to review the latest comments and retry your draft.",
                    }),
                  ],
                }),
                customCtas: (0, a.jsx)(R.$, {
                  onClick: te,
                  children: (0, a.jsx)(u.A, { id: "pages.native.reloadComments", defaultMessage: "Reload comments" }),
                }),
              })),
            (ee[85] = eF.collaboration),
            (ee[86] = el),
            (ee[87] = ec),
            (ee[88] = tl),
            (ee[89] = er),
            (ee[90] = eI),
            (ee[91] = ex),
            (ee[92] = te),
            (ee[93] = U))
          : (U = ee[93]),
        ee[94] !== eF.collaboration ||
        ee[95] !== el ||
        ee[96] !== ec ||
        ee[97] !== tl ||
        ee[98] !== er ||
        ee[99] !== eL ||
        ee[100] !== eI ||
        ee[101] !== ex
          ? ((N =
              eF.collaboration &&
              el?.commentDrafts.map((e) =>
                (0, a.jsx)(
                  t$.l,
                  {
                    type: "warning",
                    content: (0, a.jsxs)("div", {
                      children: [
                        (0, a.jsx)(t6.It, {
                          tracker: er,
                          kind: "sync",
                          recoveryUi: "notice",
                          operation: "pages.realtime.notice",
                          documentType: ec,
                          pageId: el.status.pageId,
                          visible: !1 !== eI && !1 !== ex && el.isCurrent(),
                          getErrorContext: el.getErrorContext,
                          getNativeRecoveryDiagnostics: () =>
                            el.recordRecoveryBannerAppearance?.("comment_draft", tl.editable, e.id),
                          syncWarningBanner: !0,
                        }),
                        (0, a.jsx)("p", {
                          children: (0, a.jsx)(u.A, {
                            id: "pages.native.commentDraftKept",
                            defaultMessage:
                              "Draft kept in this tab. Check whether it already saved before retrying. If its original target is unavailable, copy the text into a new comment.",
                          }),
                        }),
                        (0, a.jsx)(nE.TM, {
                          "aria-label": eL.formatMessage({
                            id: "pages.native.commentDraftText",
                            defaultMessage: "Unsaved comment draft",
                          }),
                          readOnly: !0,
                          rows: 2,
                          value: e.submission.body,
                          variant: "compact",
                        }),
                        e.retryFailed &&
                          (0, a.jsx)("p", {
                            children: (0, a.jsx)(u.A, {
                              id: "pages.native.commentDraftRetryFailed",
                              defaultMessage:
                                "The comment could not be restored at its original location; copy this text into a new comment",
                            }),
                          }),
                      ],
                    }),
                    customCtas: (0, a.jsx)(R.$, {
                      disabled: !el.canRetryCommentDrafts || e.retrying,
                      loading: e.retrying,
                      onClick: () => void el.retryCommentDraft(e.id),
                      children: (0, a.jsx)(u.A, {
                        id: "pages.native.retryCommentDraft",
                        defaultMessage: "Retry comment",
                      }),
                    }),
                  },
                  e.id,
                ),
              )),
            (ee[94] = eF.collaboration),
            (ee[95] = el),
            (ee[96] = ec),
            (ee[97] = tl),
            (ee[98] = er),
            (ee[99] = eL),
            (ee[100] = eI),
            (ee[101] = ex),
            (ee[102] = N))
          : (N = ee[102]),
        ee[103] !== ts ||
        ee[104] !== el ||
        ee[105] !== ec ||
        ee[106] !== er ||
        ee[107] !== ew ||
        ee[108] !== te ||
        ee[109] !== e9 ||
        ee[110] !== ta ||
        ee[111] !== tn ||
        ee[112] !== ti
          ? ((L =
              ta &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(m.vw, { tracker: er, kind: "sync", recoveryUi: ts }),
                  "page_room_full" === tn
                    ? (0, a.jsx)(nM._, {
                        messageRef: "granola_workbook" === ec ? ti : void 0,
                        onRetry: te,
                        onBack: ew,
                        keepOpen: el.status.pendingCount > 0 || el.status.recoveryCount > 0,
                      })
                    : (0, a.jsx)(t$.l, {
                        type: "error",
                        content: (0, a.jsx)("span", {
                          ref: "granola_workbook" === ec ? ti : void 0,
                          children: (0, a.jsx)(u.A, {
                            id: "pages.native.connectionError",
                            defaultMessage: "The document could not sync",
                          }),
                        }),
                        customCtas: (0, a.jsx)(R.$, {
                          onClick: () => e9(!0),
                          children: (0, a.jsx)(u.A, { id: "pages.native.retry", defaultMessage: "Retry" }),
                        }),
                      }),
                ],
              })),
            (ee[103] = ts),
            (ee[104] = el),
            (ee[105] = ec),
            (ee[106] = er),
            (ee[107] = ew),
            (ee[108] = te),
            (ee[109] = e9),
            (ee[110] = ta),
            (ee[111] = tn),
            (ee[112] = ti),
            (ee[113] = L))
          : (L = ee[113]),
        ee[114] !== el ||
        ee[115] !== ec ||
        ee[116] !== eI ||
        ee[117] !== tt ||
        ee[118] !== ex ||
        ee[119] !== eo ||
        ee[120] !== tn
          ? ((V =
              null != el &&
              el.isCurrent() &&
              !1 !== eI &&
              !1 !== ex &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  tt && (0, a.jsx)(t9.r, { target: eo, reason: "client_schema_not_readable", documentType: ec }),
                  !tt &&
                    null != tn &&
                    (null == el.initialCrdtState || "error" === el.status.phase) &&
                    "unsaved_changes_lost" !== tn &&
                    "authentication_context_changed" !== tn &&
                    (0, a.jsx)(t9.r, {
                      target: eo,
                      reason: tn,
                      documentType: ec,
                      error: { code: tn, message: el.status.errorMessage, request_id: el.status.errorRequestId },
                    }),
                ],
              })),
            (ee[114] = el),
            (ee[115] = ec),
            (ee[116] = eI),
            (ee[117] = tt),
            (ee[118] = ex),
            (ee[119] = eo),
            (ee[120] = tn),
            (ee[121] = V))
          : (V = ee[121]),
        ee[122] !== P ||
          ee[123] !== M ||
          ee[124] !== O ||
          ee[125] !== q ||
          ee[126] !== U ||
          ee[127] !== N ||
          ee[128] !== L ||
          ee[129] !== V)
      ) {
        let e = (0, a.jsxs)(a.Fragment, { children: [P, M, O, q, U, N, L, V] })
        ;((K = (t) =>
          (0, a.jsx)("div", {
            className:
              "overlay" === t
                ? "shrink-0 pt-[var(--viewer-header-height)] empty:hidden"
                : "shrink-0 pt-[var(--page-header-clearance,0px)] empty:hidden",
            children: e,
          })),
          (ee[122] = P),
          (ee[123] = M),
          (ee[124] = O),
          (ee[125] = q),
          (ee[126] = U),
          (ee[127] = N),
          (ee[128] = L),
          (ee[129] = V),
          (ee[130] = K))
      } else K = ee[130]
      let td = K
      ee[131] !== ep || ee[132] !== td
        ? ((z = (e) => {
            let t = (0, a.jsxs)(a.Fragment, { children: [td(e.headerPlacement), e.content] })
            return null == ep ? t : (0, a.jsx)(nT.Z, { layout: { ...e, content: t }, renderLayout: ep })
          }),
          (ee[131] = ep),
          (ee[132] = td),
          (ee[133] = z))
        : (z = ee[133])
      let tc = z,
        tu = tt || (null != tn && el?.initialCrdtState == null) ? null : nY.fallback
      if (el?.initialCrdtState != null && !tt) {
        let e,
          t,
          n,
          r,
          o,
          i,
          l,
          s,
          d = tl.editable,
          c = eF.collaboration && (d || (eq && el.status.canComment))
        ee[134] !== el.realtime?.debugSource || ee[135] !== el.realtime?.debugSource.getDebugHandshakeMetadata
          ? ((e = el.realtime?.debugSource.getDebugHandshakeMetadata?.()),
            (ee[134] = el.realtime?.debugSource),
            (ee[135] = el.realtime?.debugSource.getDebugHandshakeMetadata),
            (ee[136] = e))
          : (e = ee[136])
        let u = el.realtime?.debugSource.debugSessionId ?? null
        ;(ee[137] !== el.realtime?.debugSource || ee[138] !== el.realtime?.debugSource.getDebugServerSessionId
          ? ((t = el.realtime?.debugSource.getDebugServerSessionId() ?? null),
            (ee[137] = el.realtime?.debugSource),
            (ee[138] = el.realtime?.debugSource.getDebugServerSessionId),
            (ee[139] = t))
          : (t = ee[139]),
          ee[140] !== el.editorId ||
          ee[141] !== el.generation ||
          ee[142] !== el.status.canonicalSequence ||
          ee[143] !== el.status.error ||
          ee[144] !== el.status.pageId ||
          ee[145] !== el.status.pendingCount ||
          ee[146] !== el.status.phase ||
          ee[147] !== el.status.saved ||
          ee[148] !== el.status.scope ||
          ee[149] !== el.status.unsavedChangesLost ||
          ee[150] !== e ||
          ee[151] !== u ||
          ee[152] !== t
            ? ((n = {
                ...e,
                pageId: el.status.pageId,
                editorId: el.editorId,
                generation: el.generation,
                clientSessionId: u,
                serverSessionId: t,
                canonicalOwner: "Spaces",
                transport: "Pages realtime",
                phase: el.status.phase,
                sessionPermission: el.status.scope,
                pendingCount: el.status.pendingCount,
                canonicalSequence: el.status.canonicalSequence,
                saved: el.status.saved,
                unsavedChangesLost: el.status.unsavedChangesLost,
                error: el.status.error,
              }),
              (ee[140] = el.editorId),
              (ee[141] = el.generation),
              (ee[142] = el.status.canonicalSequence),
              (ee[143] = el.status.error),
              (ee[144] = el.status.pageId),
              (ee[145] = el.status.pendingCount),
              (ee[146] = el.status.phase),
              (ee[147] = el.status.saved),
              (ee[148] = el.status.scope),
              (ee[149] = el.status.unsavedChangesLost),
              (ee[150] = e),
              (ee[151] = u),
              (ee[152] = t),
              (ee[153] = n))
            : (n = ee[153]),
          ee[154] !== eJ || ee[155] !== el || ee[156] !== eQ
            ? ((r = (e) => {
                eJ() && el.onCrdtUpdate(e, eQ.current)
              }),
              (ee[154] = eJ),
              (ee[155] = el),
              (ee[156] = eQ),
              (ee[157] = r))
            : (r = ee[157]),
          ee[158] !== d ||
          ee[159] !== el.externalCrdtUpdates ||
          ee[160] !== el.initialCrdtState ||
          ee[161] !== el.onCrdtDrain ||
          ee[162] !== el.status.title ||
          ee[163] !== eC ||
          ee[164] !== n ||
          ee[165] !== r ||
          ee[166] !== eU
            ? ((o = {
                className: "h-full min-h-0",
                title: el.status.title,
                diagnosticContext: n,
                initialCrdtState: el.initialCrdtState,
                externalCrdtUpdates: el.externalCrdtUpdates,
                isEditing: d,
                viewOnly: eU,
                onClose: eC,
                onCrdtUpdate: r,
                onCrdtDrain: el.onCrdtDrain,
                headerTitleContent: null,
              }),
              (ee[158] = d),
              (ee[159] = el.externalCrdtUpdates),
              (ee[160] = el.initialCrdtState),
              (ee[161] = el.onCrdtDrain),
              (ee[162] = el.status.title),
              (ee[163] = eC),
              (ee[164] = n),
              (ee[165] = r),
              (ee[166] = eU),
              (ee[167] = o))
            : (o = ee[167]))
        let p = o,
          g = el.status.viewer,
          m = el.onSnapshotControllerReady
        ee[168] !== c || ee[169] !== d || ee[170] !== ej || ee[171] !== g
          ? ((i =
              null != g && null != ej
                ? {
                    ...(d ? ej : void 0),
                    annotation: {
                      ...(d ? ej.annotation : void 0),
                      handleRef: ej.annotation.handleRef,
                      renderCommentComposer: ej.annotation.renderCommentComposer,
                      comments: ej.annotation.comments,
                      commentTarget: ej.annotation.commentTarget,
                      onCommentSubmitted: c ? ej.annotation.onCommentSubmitted : void 0,
                      canComment: c,
                      canAssignToChatGpt: d,
                      commentAssistantIcon: nG,
                      createCommentThreads: !0,
                      commentAuthor: { displayName: g.displayName, userId: g.accountUserId, providerId: "openai" },
                    },
                    batch: d ? ej.batch : null,
                  }
                : {
                    annotation: {
                      enabled: !1,
                      canComment: !1,
                      canAssignToChatGpt: !1,
                      commentAssistantIcon: nG,
                      handleRef: eX,
                      comments: ej?.annotation.comments,
                      commentTarget: ej?.annotation.commentTarget,
                    },
                    batch: null,
                  }),
            (ee[168] = c),
            (ee[169] = d),
            (ee[170] = ej),
            (ee[171] = g),
            (ee[172] = i))
          : (i = ee[172])
        let f = i
        ee[173] !== en
          ? ((l = null == en ? void 0 : [{ id: en.id, panels: [en] }]), (ee[173] = en), (ee[174] = l))
          : (l = ee[174])
        let h = l
        ee[175] !== d || ee[176] !== el.status.pageId || ee[177] !== eh || ee[178] !== ef
          ? ((s =
              null == ef
                ? void 0
                : (0, a.jsx)(nP.I, { pageId: el.status.pageId, canWrite: d, open: ef, onClose: () => eh?.(!1) })),
            (ee[175] = d),
            (ee[176] = el.status.pageId),
            (ee[177] = eh),
            (ee[178] = ef),
            (ee[179] = s))
          : (s = ee[179])
        let v = s
        switch (ec) {
          case "granola_whiteboard": {
            let e
            ;(ee[180] !== e5 ||
            ee[181] !== ey ||
            ee[182] !== eF.collaboration ||
            ee[183] !== el.canCompleteEdit ||
            ee[184] !== el.drawingPreferences ||
            ee[185] !== el.editorId ||
            ee[186] !== el.generation ||
            ee[187] !== el.onDrawingPreferencesChange ||
            ee[188] !== el.realtime ||
            ee[189] !== el.status.pageId ||
            ee[190] !== el.status.viewer ||
            ee[191] !== el.workerFactory ||
            ee[192] !== ex ||
            ee[193] !== eo ||
            ee[194] !== eS ||
            ee[195] !== ed ||
            ee[196] !== p ||
            ee[197] !== eu ||
            ee[198] !== ep ||
            ee[199] !== tc ||
            ee[200] !== e3
              ? ((e = null),
                (ee[180] = e5),
                (ee[181] = ey),
                (ee[182] = eF.collaboration),
                (ee[183] = el.canCompleteEdit),
                (ee[184] = el.drawingPreferences),
                (ee[185] = el.editorId),
                (ee[186] = el.generation),
                (ee[187] = el.onDrawingPreferencesChange),
                (ee[188] = el.realtime),
                (ee[189] = el.status.pageId),
                (ee[190] = el.status.viewer),
                (ee[191] = el.workerFactory),
                (ee[192] = ex),
                (ee[193] = eo),
                (ee[194] = eS),
                (ee[195] = ed),
                (ee[196] = p),
                (ee[197] = eu),
                (ee[198] = ep),
                (ee[199] = tc),
                (ee[200] = e3),
                (ee[201] = e))
              : (e = ee[201]),
              (tu = e))
            break
          }
          case "granola_workbook": {
            let e,
              t,
              n,
              r = es?.renderSheetContentObserver,
              o = null == ep ? void 0 : tc,
              i = d && ej?.annotation?.enabled === !0,
              l = eF.collaboration ? f : void 0,
              s = eF.collaboration ? el.realtime : null
            ee[202] !== eQ || ee[203] !== e3
              ? ((e = (e) => {
                  ;(eQ.bindWorker(() => e.flushCrdtUpdates()), e3(e))
                }),
                (ee[202] = eQ),
                (ee[203] = e3),
                (ee[204] = e))
              : (e = ee[204])
            let c = es?.onReady,
              u = es?.onError
            ;(ee[205] !== eK || ee[206] !== e0 || ee[207] !== m
              ? ((t = (e) => {
                  let t = m(
                      e,
                      {
                        deferCleanup: eK,
                        hasDraft: () => {
                          let t = e.getState().editor
                          return "grid" !== t.editorMode || null != t.entryIssue
                        },
                        subscribe: (t) => e.subscribe(t),
                      },
                      {
                        getThread: (t) => e.getState().overlays.allCommentThreads.find((e) => e.threadId === t),
                        editComment: (t, n, a) => e.editThreadComment(t, n, a),
                      },
                    ),
                    n = e0(e)
                  return () => {
                    ;(n(), t?.())
                  }
                }),
                (ee[205] = eK),
                (ee[206] = e0),
                (ee[207] = m),
                (ee[208] = t))
              : (t = ee[208]),
              ee[209] !== ey ||
              ee[210] !== eF.collaboration ||
              ee[211] !== eg ||
              ee[212] !== el.resolveImageHydrationAssets ||
              ee[213] !== el.status.pageId ||
              ee[214] !== el.uploadImage ||
              ee[215] !== el.workerFactory ||
              ee[216] !== ea ||
              ee[217] !== eo ||
              ee[218] !== eS ||
              ee[219] !== eP ||
              ee[220] !== eD ||
              ee[221] !== em ||
              ee[222] !== eh ||
              ee[223] !== h ||
              ee[224] !== p ||
              ee[225] !== eu ||
              ee[226] !== ei ||
              ee[227] !== v ||
              ee[228] !== ef ||
              ee[229] !== ek ||
              ee[230] !== r ||
              ee[231] !== o ||
              ee[232] !== i ||
              ee[233] !== l ||
              ee[234] !== s ||
              ee[235] !== e ||
              ee[236] !== c ||
              ee[237] !== u ||
              ee[238] !== t ||
              ee[239] !== eG
                ? ((n = (0, a.jsx)(
                    nZ,
                    {
                      renderContentObserver: r,
                      inspectorPanel: ea,
                      plugins: h,
                      sheetsComposer: ek,
                      ...p,
                      fileActionPageId: el.status.pageId,
                      loadErrorTarget: eo,
                      renderHeaderObserver: ei,
                      workerFactory: el.workerFactory,
                      headerTitleContent: !1,
                      renderArtifactHeader: eu,
                      renderLayout: o,
                      bottomScrollReservePx: ey,
                      commentThreadsEnabled: eF.collaboration,
                      commentsSidebarOpen: eg,
                      onCommentsSidebarOpenChange: em,
                      schedulesSidebarContent: v,
                      schedulesSidebarOpen: ef,
                      onSchedulesSidebarOpenChange: eh,
                      drawingAnnotationsEnabled: eF.collaboration,
                      onCommentThreadsChange: eD,
                      annotationsEnabled: i,
                      reviewTools: l,
                      realtime: s,
                      onAdditionalUserContextReady: eS,
                      onCommentBodiesReady: eP,
                      onWorkerStarted: e,
                      onFirstFrameRendered: c,
                      onImportError: u,
                      onControllerReady: t,
                      resolveImageHydrationAssets: el.resolveImageHydrationAssets,
                      uploadImage: el.uploadImage,
                    },
                    eG,
                  )),
                  (ee[209] = ey),
                  (ee[210] = eF.collaboration),
                  (ee[211] = eg),
                  (ee[212] = el.resolveImageHydrationAssets),
                  (ee[213] = el.status.pageId),
                  (ee[214] = el.uploadImage),
                  (ee[215] = el.workerFactory),
                  (ee[216] = ea),
                  (ee[217] = eo),
                  (ee[218] = eS),
                  (ee[219] = eP),
                  (ee[220] = eD),
                  (ee[221] = em),
                  (ee[222] = eh),
                  (ee[223] = h),
                  (ee[224] = p),
                  (ee[225] = eu),
                  (ee[226] = ei),
                  (ee[227] = v),
                  (ee[228] = ef),
                  (ee[229] = ek),
                  (ee[230] = r),
                  (ee[231] = o),
                  (ee[232] = i),
                  (ee[233] = l),
                  (ee[234] = s),
                  (ee[235] = e),
                  (ee[236] = c),
                  (ee[237] = u),
                  (ee[238] = t),
                  (ee[239] = eG),
                  (ee[240] = n))
                : (n = ee[240]),
              (tu = n))
            break
          }
          case "granola_presentation": {
            let e,
              t,
              n,
              r = !1 !== eI && !1 !== ex,
              o = `${el.editorId}:${el.generation}`,
              i =
                !eO &&
                eF.editing &&
                !d &&
                ("connecting" === el.status.phase || "syncing" === el.status.phase) &&
                "read" !== el.status.scope &&
                "comment" !== el.status.scope &&
                null == el.status.error &&
                ("unknown" === el.status.schemaCompatibility || "compatible" === el.status.schemaCompatibility),
              l = !1 !== eI && !1 !== ex,
              s = !1 === eI || !1 === ex || eU ? void 0 : el.status.pageId
            ee[241] !== el
              ? ((e =
                  "ready" === el.status.phase
                    ? () =>
                        (async function (e) {
                          let t = () => {
                            if (!e.isCurrent()) throw Error("Presentation is no longer available")
                          }
                          if ((t(), !(await e.flushEdits()))) throw Error("Could not save presentation for export")
                          t()
                          let n = await nR.Request.postResponse("/pages/{page_id}/exports/pdf", {
                            parameters: { path: { page_id: e.status.pageId } },
                            assertRequestCurrent: t,
                            retry: !1,
                          })
                          try {
                            t()
                            let e = new Uint8Array(await n.arrayBuffer())
                            return (t(), e)
                          } finally {
                            n.body?.locked || (await n.body?.cancel())
                          }
                        })(el)
                    : void 0),
                (ee[241] = el),
                (ee[242] = e))
              : (e = ee[242])
            let c = null != ep || ev ? 0 : void 0,
              u = null == ep ? void 0 : tc,
              m = d && null != g ? eE : void 0,
              b = d && ej?.annotation?.enabled === !0,
              y = eF.collaboration ? el.realtime : null
            ee[243] !== el.isCurrent || ee[244] !== eI || ee[245] !== ex || ee[246] !== e2
              ? ((t =
                  !1 !== eI && !1 !== ex && null != e2
                    ? (e, t) => (0, a.jsx)(nW, { controller: e, editable: t, isCurrent: el.isCurrent, onPaint: e2 })
                    : void 0),
                (ee[243] = el.isCurrent),
                (ee[244] = eI),
                (ee[245] = ex),
                (ee[246] = e2),
                (ee[247] = t))
              : (t = ee[247])
            let I = es?.onReady,
              x = es?.onError,
              w = eF.collaboration ? f : void 0
            ;(ee[248] !== e8 ||
            ee[249] !== ey ||
            ee[250] !== eF.collaboration ||
            ee[251] !== eg ||
            ee[252] !== el.drawingPreferences ||
            ee[253] !== el.getErrorContext ||
            ee[254] !== el.onDrawingPreferencesChange ||
            ee[255] !== el.resolveHtmlHydrationAssets ||
            ee[256] !== el.resolveImageHydrationAssets ||
            ee[257] !== el.status.pageId ||
            ee[258] !== el.uploadImage ||
            ee[259] !== el.workerFactory ||
            ee[260] !== ea ||
            ee[261] !== ex ||
            ee[262] !== eo ||
            ee[263] !== eS ||
            ee[264] !== eD ||
            ee[265] !== em ||
            ee[266] !== e_ ||
            ee[267] !== eh ||
            ee[268] !== h ||
            ee[269] !== p ||
            ee[270] !== eu ||
            ee[271] !== ei ||
            ee[272] !== e3 ||
            ee[273] !== v ||
            ee[274] !== ef ||
            ee[275] !== et ||
            ee[276] !== eA ||
            ee[277] !== r ||
            ee[278] !== o ||
            ee[279] !== i ||
            ee[280] !== l ||
            ee[281] !== s ||
            ee[282] !== e ||
            ee[283] !== c ||
            ee[284] !== u ||
            ee[285] !== m ||
            ee[286] !== b ||
            ee[287] !== y ||
            ee[288] !== t ||
            ee[289] !== I ||
            ee[290] !== x ||
            ee[291] !== w ||
            ee[292] !== eb
              ? ((n = (0, a.jsx)(
                  nQ,
                  {
                    navigationCommand: et,
                    inspectorPanel: ea,
                    plugins: h,
                    errorContext: el.getErrorContext,
                    errorVisible: r,
                    ...p,
                    fileActionPageId: el.status.pageId,
                    isVisible: ex,
                    topViewportInsetPx: eb,
                    bottomViewportInsetPx: ey,
                    showDisabledAddSlideButton: i,
                    loadErrorTarget: eo,
                    alignComposer: l,
                    creationPageId: s,
                    exportPdf: e,
                    fitTopInsetPx: c,
                    renderHeaderObserver: ei,
                    workerFactory: el.workerFactory,
                    initialDrawingPreferences: el.drawingPreferences,
                    onDrawingPreferencesChange: el.onDrawingPreferencesChange,
                    headerTitleContent: !1,
                    renderArtifactHeader: eu,
                    renderLayout: u,
                    commentThreadsEnabled: eF.collaboration,
                    commentsSidebarOpen: eg,
                    onCommentsSidebarOpenChange: em,
                    schedulesSidebarContent: v,
                    schedulesSidebarOpen: ef,
                    onSchedulesSidebarOpenChange: eh,
                    drawingAnnotationsEnabled: eF.collaboration,
                    onCommentThreadsChange: eD,
                    generation: m,
                    annotationsEnabled: b,
                    realtime: y,
                    onAdditionalUserContextReady: eS,
                    onWorkerStarted: e3,
                    renderContentObserver: t,
                    onFirstSlideRendered: I,
                    onPresentationContextReady: e_,
                    stackedSlideSelectionLabel: eA,
                    onImportError: x,
                    onControllerReady: e8,
                    resolveImageHydrationAssets: el.resolveImageHydrationAssets,
                    resolveHtmlHydrationAssets: el.resolveHtmlHydrationAssets,
                    uploadImage: el.uploadImage,
                    reviewTools: w,
                  },
                  o,
                )),
                (ee[248] = e8),
                (ee[249] = ey),
                (ee[250] = eF.collaboration),
                (ee[251] = eg),
                (ee[252] = el.drawingPreferences),
                (ee[253] = el.getErrorContext),
                (ee[254] = el.onDrawingPreferencesChange),
                (ee[255] = el.resolveHtmlHydrationAssets),
                (ee[256] = el.resolveImageHydrationAssets),
                (ee[257] = el.status.pageId),
                (ee[258] = el.uploadImage),
                (ee[259] = el.workerFactory),
                (ee[260] = ea),
                (ee[261] = ex),
                (ee[262] = eo),
                (ee[263] = eS),
                (ee[264] = eD),
                (ee[265] = em),
                (ee[266] = e_),
                (ee[267] = eh),
                (ee[268] = h),
                (ee[269] = p),
                (ee[270] = eu),
                (ee[271] = ei),
                (ee[272] = e3),
                (ee[273] = v),
                (ee[274] = ef),
                (ee[275] = et),
                (ee[276] = eA),
                (ee[277] = r),
                (ee[278] = o),
                (ee[279] = i),
                (ee[280] = l),
                (ee[281] = s),
                (ee[282] = e),
                (ee[283] = c),
                (ee[284] = u),
                (ee[285] = m),
                (ee[286] = b),
                (ee[287] = y),
                (ee[288] = t),
                (ee[289] = I),
                (ee[290] = x),
                (ee[291] = w),
                (ee[292] = eb),
                (ee[293] = n))
              : (n = ee[293]),
              (tu = n))
          }
        }
      }
      let tp =
          "granola_whiteboard" === ec
            ? "relative flex h-full min-h-0 flex-col bg-surface-secondary"
            : "relative flex h-full min-h-0 flex-col",
        tg = el?.editabilityMetrics,
        tm = !1 !== eI && !1 !== ex,
        tf = el?.realtimeBackend
      ;(ee[294] !== tl || ee[295] !== eQ || ee[296] !== tm || ee[297] !== tf
        ? ((B = { ...tl, recovery: eQ, visible: tm, realtimeBackend: tf }),
          (ee[294] = tl),
          (ee[295] = eQ),
          (ee[296] = tm),
          (ee[297] = tf),
          (ee[298] = B))
        : (B = ee[298]),
        ee[299] !== tg || ee[300] !== B
          ? ((H = (0, a.jsx)($, { metrics: tg, observation: B })), (ee[299] = tg), (ee[300] = B), (ee[301] = H))
          : (H = ee[301]))
      let th = el?.realtimeBackend,
        tv = el?.realtimeSessionId
      return (
        ee[302] !== ec || ee[303] !== er || ee[304] !== th || ee[305] !== tv
          ? ((W = (0, a.jsx)(m.Ll, { tracker: er, backend: th, realtimeSessionId: tv, documentType: ec })),
            (ee[302] = ec),
            (ee[303] = er),
            (ee[304] = th),
            (ee[305] = tv),
            (ee[306] = W))
          : (W = ee[306]),
        ee[307] !== er || ee[308] !== eI || ee[309] !== tt || ee[310] !== ex
          ? ((G = tt && !1 !== eI && !1 !== ex && (0, a.jsx)(m.vw, { tracker: er, kind: "unsupported" })),
            (ee[307] = er),
            (ee[308] = eI),
            (ee[309] = tt),
            (ee[310] = ex),
            (ee[311] = G))
          : (G = ee[311]),
        ee[312] !== el || ee[313] !== eI || ee[314] !== ex
          ? ((Y =
              null != el &&
              ("read-only" === el.status.schemaCompatibility || "unreadable" === el.status.schemaCompatibility) &&
              !1 !== eI &&
              !1 !== ex &&
              (0, a.jsx)(nF, {
                pageId: el.status.pageId,
                compatibility: el.status.schemaCompatibility,
                hasPendingChanges: el.status.pendingCount > 0 || el.commentDrafts.length > 0,
                isCurrent: () => el.isCurrent(),
              })),
            (ee[312] = el),
            (ee[313] = eI),
            (ee[314] = ex),
            (ee[315] = Y))
          : (Y = ee[315]),
        ee[316] !== tc
          ? ((Z = tc({ header: null, content: nY.fallback })), (ee[316] = tc), (ee[317] = Z))
          : (Z = ee[317]),
        ee[318] !== el?.initialCrdtState ||
        ee[319] !== tu ||
        ee[320] !== tt ||
        ee[321] !== ep ||
        ee[322] !== tc ||
        ee[323] !== td
          ? ((Q =
              el?.initialCrdtState == null || tt
                ? tc({ header: null, content: tu })
                : (0, a.jsxs)(a.Fragment, { children: [null == ep && td(), tu] })),
            (ee[318] = el?.initialCrdtState),
            (ee[319] = tu),
            (ee[320] = tt),
            (ee[321] = ep),
            (ee[322] = tc),
            (ee[323] = td),
            (ee[324] = Q))
          : (Q = ee[324]),
        ee[325] !== Z || ee[326] !== Q
          ? ((J = (0, a.jsx)(d.Suspense, { fallback: Z, children: Q })), (ee[325] = Z), (ee[326] = Q), (ee[327] = J))
          : (J = ee[327]),
        ee[328] !== tp || ee[329] !== H || ee[330] !== W || ee[331] !== G || ee[332] !== Y || ee[333] !== J
          ? ((X = (0, a.jsxs)("section", { className: tp, children: [H, W, G, Y, J] })),
            (ee[328] = tp),
            (ee[329] = H),
            (ee[330] = W),
            (ee[331] = G),
            (ee[332] = Y),
            (ee[333] = J),
            (ee[334] = X))
          : (X = ee[334]),
        X
      )
    }
    function nX(e) {
      return { ...e, stateUpdateV1: (0, nL.i)(e.stateUpdateV1), updates: e.updates.map(n1) }
    }
    function n1(e) {
      return { ...e, update: (0, nL.i)(e.update) }
    }
    function n0(e) {
      return e.comments.filter(n3).map(n2)
    }
    function n2(e) {
      return e.text
    }
    function n3(e) {
      return !e.isDeleted
    }
    function n4() {
      return !1
    }
    function n5() {}
    function n6() {}
    function n7(e) {
      let t,
        o,
        i,
        l,
        c,
        u,
        g,
        m,
        f,
        h,
        v,
        b,
        y,
        I,
        x,
        w,
        C,
        S,
        _,
        k,
        A,
        j,
        T,
        R,
        E,
        P,
        M,
        O,
        q,
        U,
        N,
        F,
        L,
        V,
        K,
        z,
        $,
        H,
        G,
        Y,
        Z,
        Q,
        J,
        X,
        ee,
        et,
        en,
        ea,
        er = (0, r.c)(206)
      er[0] !== e
        ? (({ pageId: i, sideBySideDotId: l, isActive: c, navigationTarget: o, ...t } = e),
          (er[0] = e),
          (er[1] = t),
          (er[2] = o),
          (er[3] = i),
          (er[4] = l),
          (er[5] = c))
        : ((t = er[1]), (o = er[2]), (i = er[3]), (l = er[4]), (c = er[5]))
      let eo = void 0 === c || c,
        ei = (0, s.gh)(W.GD),
        el = (0, p.A)()
      er[6] !== ei
        ? ((u = () => (null == (0, W.n1)(ei.value) ? "local" : ei.get(nv.threadHostId$))), (er[6] = ei), (er[7] = u))
        : (u = er[7])
      let es = u,
        ed = (0, s.Ul)(B.DO),
        ec = "granola_presentation" === t.documentType,
        eu = !0 !== t.readOnly && t.document?.status.canEdit === !0,
        ep = !eo
      er[8] !== ep ? ((g = { disableExposureLog: ep }), (er[8] = ep), (er[9] = g)) : (g = er[9])
      let eg = (0, s._U)(!!eu && nk.z7, g),
        em = ec ? nk.Lr : nk.bS,
        ef = !eo
      er[10] !== ef ? ((m = { disableExposureLog: ef }), (er[10] = ef), (er[11] = m)) : (m = er[11])
      let eh = (0, s._U)(!!eu && em, m)
      er[12] !== el || er[13] !== eg
        ? ((f = (0, nx.G)(el, eg)), (er[12] = el), (er[13] = eg), (er[14] = f))
        : (f = er[14])
      let ev = f
      er[15] !== ed || er[16] !== i
        ? ((h = { accountId: ed, pageId: i }), (er[15] = ed), (er[16] = i), (er[17] = h))
        : (h = er[17])
      let eb = h,
        ey = `page:${ed}:${i}`,
        eI = (0, ny.a)()
      er[18] !== ey || er[19] !== eo || er[20] !== eI
        ? ((v = (e) => eI() && eo && e === ey), (er[18] = ey), (er[19] = eo), (er[20] = eI), (er[21] = v))
        : (v = er[21])
      let ex = (0, nI.K)(v),
        ew = (0, s._U)(ns.I, ey),
        eC = (0, s._U)(nc.vM, ey),
        eS = (0, s._U)(nS, eb),
        e_ = (0, d.useRef)(null),
        ek = (0, d.useRef)(null),
        eA = "granola_presentation" === t.documentType ? "slides" : "spreadsheet",
        ej = (0, t3.sD)(i) ? void 0 : i
      ;(er[22] !== ei.value ? ((b = (0, W.wg)(ei.value)), (er[22] = ei.value), (er[23] = b)) : (b = er[23]),
        er[24] !== eA || er[25] !== ej || er[26] !== b
          ? ((y = {
              artifactType: eA,
              annotationSurface: nt.CodexArtifactAnnotationSurface.CODEX_ARTIFACT_ANNOTATION_SURFACE_SPACES,
              pageId: ej,
              threadId: b,
            }),
            (er[24] = eA),
            (er[25] = ej),
            (er[26] = b),
            (er[27] = y))
          : (y = er[27]))
      let eT = y
      er[28] !== ed || er[29] !== t.document || er[30] !== t.readOnly || er[31] !== eo || er[32] !== ei
        ? ((I = () => eo && !0 !== t.readOnly && t.document?.status.canEdit === !0 && ei.get(B.DO) === ed),
          (er[28] = ed),
          (er[29] = t.document),
          (er[30] = t.readOnly),
          (er[31] = eo),
          (er[32] = ei),
          (er[33] = I))
        : (I = er[33])
      let eR = (0, nI.K)(I)
      er[34] !== t.document || er[35] !== i
        ? ((x = (e, n) => ({
            pageId: i,
            title: t.document?.status.title ?? "",
            annotationId: e.annotationId,
            artifactKind: e.artifactKind,
            body: e.body,
            label: e.label,
            line: void 0 === n ? 1 : n,
            metadata: { target: e.target },
          })),
          (er[34] = t.document),
          (er[35] = i),
          (er[36] = x))
        : (x = er[36])
      let eD = x,
        eM = "granola_presentation" === t.documentType
      er[37] !== ed || er[38] !== eR || er[39] !== t.document || er[40] !== eb || er[41] !== i || er[42] !== ei
        ? ((w = async (e, a) => {
            let r = (0, nj.M)(ei)
            if (
              (await (0, no.XC)(e, "document_flush", async () => {
                if (!(await t.document?.flushEdits())) throw new nh.cS("unavailable")
              }),
              void 0 !== a && a)
            ) {
              if (null == ed || !eR()) throw new nh.cS("unavailable")
              let { submitPageArtifactTask: e } = await Promise.all([n.e(992177), n.e(516335)]).then(() => n("cYyA"))
              return {
                threadId: null,
                isCurrent: eR,
                submit: (n) =>
                  e({
                    scope: ei,
                    accountId: ed,
                    pageId: i,
                    title: t.document?.status.title ?? "",
                    documentType: "granola_presentation",
                    request: n,
                  }),
              }
            }
            if ((0, nj.M)(ei) !== r) throw new nh.cS("changed")
            return (0, eq.X)(ei, eb)
          }),
          (er[37] = ed),
          (er[38] = eR),
          (er[39] = t.document),
          (er[40] = eb),
          (er[41] = i),
          (er[42] = ei),
          (er[43] = w))
        : (w = er[43])
      let eO = w,
        eU = `page-artifact-annotations:${ed}:${i}`
      ;(er[44] !== eU ? ((C = { id: eU }), (er[44] = eU), (er[45] = C)) : (C = er[45]),
        er[46] !== ed ||
        er[47] !== eT ||
        er[48] !== ey ||
        er[49] !== eR ||
        er[50] !== t.documentType ||
        er[51] !== eO ||
        er[52] !== es ||
        er[53] !== el ||
        er[54] !== eb ||
        er[55] !== i ||
        er[56] !== ei
          ? ((S = (e) =>
              (0, eP.T)({
                scope: ei,
                progress: {
                  scope: ei,
                  artifactKey: ey,
                  hostId: es(),
                  progressKey: "granola_presentation" === t.documentType ? `${ed}:${i}` : void 0,
                },
                surface: "spaces",
                threadId: eT.threadId,
                getPending: () => ei.get(nS, eb),
                removePending: (e) => ei.set(nS, eb, (t) => t.filter((t) => !e.includes(t))),
                handleRef: ek,
                onAccepted: e,
                isCurrent: eR,
                intl: el,
                body: "",
                onBatchOutcome: (e) => {
                  let { threadId: t, ...n } = e
                  ;(0, na.mf)(ei, { ...eT, threadId: t ?? eT.threadId }, n)
                },
                getDestination: eO,
              })),
            (er[46] = ed),
            (er[47] = eT),
            (er[48] = ey),
            (er[49] = eR),
            (er[50] = t.documentType),
            (er[51] = eO),
            (er[52] = es),
            (er[53] = el),
            (er[54] = eb),
            (er[55] = i),
            (er[56] = ei),
            (er[57] = S))
          : (S = er[57]),
        er[58] !== el || er[59] !== ei
          ? ((_ = () => {
              ei.get(D.Id).danger(
                el.formatMessage({
                  id: "pages.presentation.annotations.sendFailed",
                  defaultMessage: "Annotations were kept. Check the chat and try sending again.",
                }),
                { errorAnalytics: { toastId: "pages.presentation.annotations.sendFailed" } },
              )
            }),
            (er[58] = el),
            (er[59] = ei),
            (er[60] = _))
          : (_ = er[60]),
        er[61] !== C || er[62] !== S || er[63] !== _
          ? ((k = { scope: C, mutationFn: S, onError: _ }), (er[61] = C), (er[62] = S), (er[63] = _), (er[64] = k))
          : (k = er[64]))
      let eN = (0, nn.n)(k),
        eF = t.document?.artifactComments
      ;(er[65] === Symbol.for("react.memo_cache_sentinel")
        ? ((A = () => e_.current?.() ?? []), (er[65] = A))
        : (A = er[65]),
        er[66] !== eR ||
        er[67] !== eh ||
        er[68] !== t.document ||
        er[69] !== t.documentType ||
        er[70] !== eo ||
        er[71] !== i ||
        er[72] !== eg ||
        er[73] !== eF
          ? ((j = {
              pageId: i,
              isActive: eo,
              document: t.document,
              controller: eF,
              showAssignmentControl: eg,
              sideChats: eh,
              documentType: t.documentType,
              annotationHandle: ek,
              canSubmit: eR,
              getCommentBodies: A,
            }),
            (er[66] = eR),
            (er[67] = eh),
            (er[68] = t.document),
            (er[69] = t.documentType),
            (er[70] = eo),
            (er[71] = i),
            (er[72] = eg),
            (er[73] = eF),
            (er[74] = j))
          : (j = er[74]))
      let {
        onCommentSubmitted: eL,
        onCommentThreadsChange: eV,
        pendingCommentThreadIds: eK,
        composer: ez,
        presentation: e$,
      } = (0, n_.V)(j)
      er[75] !== eR || er[76] !== eD || er[77] !== eb || er[78] !== ei
        ? ((T = (e) => {
            eR() &&
              ei.set(nS, eb, (t) => {
                let n = t.find((t) => t.localArtifactAnnotationContext?.annotationId === e.annotationId),
                  a = (0, eE.QCM)(eD(e, n?.position.line ?? (0, nr.k$)(t)))
                return null == n ? [...t, a] : t.map((e) => (e === n ? a : e))
              })
          }),
          (er[75] = eR),
          (er[76] = eD),
          (er[77] = eb),
          (er[78] = ei),
          (er[79] = T))
        : (T = er[79])
      let eB = T
      er[80] !== eR || er[81] !== eN
        ? ((R = (e) => {
            !eN.isPending && eR() && eN.mutate(e)
          }),
          (er[80] = eR),
          (er[81] = eN),
          (er[82] = R))
        : (R = er[82])
      let eH = R
      if ((0, t3.sD)(i)) {
        let e
        return (
          er[83] !== t || er[84] !== eo
            ? ((e = (0, a.jsx)(nJ, { ...t, isActive: eo })), (er[83] = t), (er[84] = eo), (er[85] = e))
            : (e = er[85]),
          e
        )
      }
      er[86] !== eb || er[87] !== ei
        ? ((E = (e) => (
            (e_.current = e),
            () => {
              e_.current === e && ((e_.current = null), ei.set(nA.q, eb, []))
            }
          )),
          (er[86] = eb),
          (er[87] = ei),
          (er[88] = E))
        : (E = er[88])
      let eW = `${ed}:${i}`,
        eG = !eo || !0 === t.readOnly || t.document?.status.canEdit !== !0
      ;(er[89] !== ed ||
      er[90] !== eT.threadId ||
      er[91] !== ey ||
      er[92] !== eR ||
      er[93] !== eO ||
      er[94] !== eD ||
      er[95] !== es ||
      er[96] !== eM ||
      er[97] !== el ||
      er[98] !== i ||
      er[99] !== ei
        ? ((P = (e) =>
            (0, nd.L)({
              scope: ei,
              surface: "spaces",
              threadId: eT.threadId,
              artifactKey: ey,
              request: e,
              progressKey: `${ed}:${i}`,
              hostId: eM ? "local" : es(),
              handleRef: ek,
              intl: el,
              isCurrent: eR,
              createComment: (e) => (0, eE.QCM)(eD(e)),
              getDestination: (e) => eO(e, eM),
            })),
          (er[89] = ed),
          (er[90] = eT.threadId),
          (er[91] = ey),
          (er[92] = eR),
          (er[93] = eO),
          (er[94] = eD),
          (er[95] = es),
          (er[96] = eM),
          (er[97] = el),
          (er[98] = i),
          (er[99] = ei),
          (er[100] = P))
        : (P = er[100]),
        er[101] !== eW || er[102] !== eG || er[103] !== P
          ? ((M = { progressKey: eW, disabled: eG, onSubmit: P }),
            (er[101] = eW),
            (er[102] = eG),
            (er[103] = P),
            (er[104] = M))
          : (M = er[104]),
        er[105] !== ed ||
        er[106] !== eT.pageId ||
        er[107] !== t.document ||
        er[108] !== t.documentType ||
        er[109] !== t.readOnly ||
        er[110] !== t.renderArtifactHeader ||
        er[111] !== eo ||
        er[112] !== i
          ? ((O = (e) =>
              (0, a.jsx)(nC, {
                analytics: {
                  pageId: eT.pageId,
                  artifactKey: `${ed}:${i}:${t.document?.generation}`,
                  artifactType: "granola_presentation" === t.documentType ? "slides" : "spreadsheet",
                  isActive: eo,
                },
                controls: e,
                headerControlPresent:
                  null != t.renderArtifactHeader
                    ? !0 !== t.readOnly && t.document?.status.scope !== "read" && t.document?.status.scope !== "comment"
                    : null != e.annotationControl,
              })),
            (er[105] = ed),
            (er[106] = eT.pageId),
            (er[107] = t.document),
            (er[108] = t.documentType),
            (er[109] = t.readOnly),
            (er[110] = t.renderArtifactHeader),
            (er[111] = eo),
            (er[112] = i),
            (er[113] = O))
          : (O = er[113]),
        er[114] !== el || er[115] !== eg
          ? ((q = eg ? el.formatMessage(nl.O) : void 0), (er[114] = el), (er[115] = eg), (er[116] = q))
          : (q = er[116]),
        er[117] !== eo || er[118] !== o
          ? ((U =
              eo && o?.threadId != null
                ? { threadId: o.threadId, messageId: o.messageId, requestId: o.requestId }
                : void 0),
            (er[117] = eo),
            (er[118] = o),
            (er[119] = U))
          : (U = er[119]),
        er[120] !== ez || er[121] !== l
          ? ((N = (e) =>
              (0, a.jsx)(nf.Z, {
                ...e,
                ...ez(),
                mode: "create",
                sideBySideDotId: l,
                onSubmit: (t) => (e.onSubmit(t), !0),
              })),
            (er[120] = ez),
            (er[121] = l),
            (er[122] = N))
          : (N = er[122]))
      let eY = eg ? "comment" : "ask"
      er[123] !== el ? ((F = () => el.formatMessage(np.F.askForChanges)), (er[123] = el), (er[124] = F)) : (F = er[124])
      let eZ = `${ed}:${i}`
      ;(er[125] !== eo || er[126] !== eg
        ? ((L = eg ? { pulsePending: eo } : void 0), (er[125] = eo), (er[126] = eg), (er[127] = L))
        : (L = er[127]),
        er[128] !== eS ? ((V = (0, nr.nL)(eS)), (er[128] = eS), (er[129] = V)) : (V = er[129]),
        er[130] !== eT || er[131] !== eo || er[132] !== ei
          ? ((K = () => {
              eo && (0, na.up)(ei, eT)
            }),
            (z = (e, t) => {
              eo && (0, na.hH)(ei, eT, { annotationModeEnabled: t.annotationMode, startSource: e })
            }),
            ($ = () => {
              eo && ((0, nu.O)(ei, { surface: "native_page" }), (0, na.yt)(ei, eT))
            }),
            (H = (e, t, n, a) => {
              eo &&
                (0, na.PU)(ei, eT, {
                  annotationModeEnabled: a.annotationMode,
                  annotationTargetKind: e.target.type,
                  submitMode: t,
                  submitSource: n,
                })
            }),
            (er[130] = eT),
            (er[131] = eo),
            (er[132] = ei),
            (er[133] = K),
            (er[134] = z),
            (er[135] = $),
            (er[136] = H))
          : ((K = er[133]), (z = er[134]), ($ = er[135]), (H = er[136])),
        er[137] !== eb || er[138] !== eB || er[139] !== ei || er[140] !== eH
          ? ((G = (e, t) => {
              ;(ei.get(nS, eb).some((t) => t.localArtifactAnnotationContext?.annotationId === e.annotationId) || eB(e),
                eH(t))
            }),
            (er[137] = eb),
            (er[138] = eB),
            (er[139] = ei),
            (er[140] = eH),
            (er[141] = G))
          : (G = er[141]),
        er[142] !== ey || er[143] !== t.document || er[144] !== el || er[145] !== ex || er[146] !== i || er[147] !== ei
          ? ((Y = () => {
              if (!ex(ey) || !t.document?.isCurrent()) return
              let e = crypto.randomUUID()
              ;((0, nm.VR)(
                ei,
                "slides",
                i,
                e,
                e,
              )({ stage: "mutation", outcome: "failed", reasonCode: "thread_creation_failed" }),
                ei
                  .get(D.Id)
                  .danger(
                    el.formatMessage({
                      id: "pages.presentation.comments.createFailed",
                      defaultMessage: "Couldn't create this comment.",
                    }),
                    {
                      primaryAction: {
                        label: el.formatMessage(nm.wD),
                        onClick: async () => {
                          await (0, nb.lW)((0, ng.a)(i, e))
                        },
                      },
                      errorAnalytics: { toastId: "pages.presentation.comments.createFailed" },
                    },
                  ))
            }),
            (er[142] = ey),
            (er[143] = t.document),
            (er[144] = el),
            (er[145] = ex),
            (er[146] = i),
            (er[147] = ei),
            (er[148] = Y))
          : (Y = er[148]),
        er[149] !== eb || er[150] !== ei
          ? ((Z = (e) => {
              ei.set(nS, eb, (t) => t.filter((t) => t.localArtifactAnnotationContext?.annotationId !== e))
            }),
            (er[149] = eb),
            (er[150] = ei),
            (er[151] = Z))
          : (Z = er[151]),
        er[152] !== eC ||
        er[153] !== ev ||
        er[154] !== eL ||
        er[155] !== eK ||
        er[156] !== e$ ||
        er[157] !== eB ||
        er[158] !== U ||
        er[159] !== N ||
        er[160] !== eY ||
        er[161] !== F ||
        er[162] !== eZ ||
        er[163] !== L ||
        er[164] !== V ||
        er[165] !== K ||
        er[166] !== z ||
        er[167] !== $ ||
        er[168] !== H ||
        er[169] !== G ||
        er[170] !== Y ||
        er[171] !== Z
          ? ((Q = {
              commentTarget: U,
              renderCommentComposer: N,
              comments: e$,
              activeRequests: eC,
              enabled: !0,
              modeIntent: eY,
              modeLabel: ev,
              enterModeOnContextualRequest: !0,
              getAskForEditLabel: F,
              artifactKey: eZ,
              pendingCommentThreadIds: eK,
              solidCommentTargetHighlights: L,
              defaultCreateSubmitMode: "saved",
              allowDirectSubmitOnEdit: !0,
              dictationControls: ni.m,
              initialPendingAnnotations: V,
              handleRef: ek,
              onAskForEditShown: K,
              onStart: z,
              onModeEnabled: $,
              onSubmitted: H,
              onSubmit: eB,
              onDirectSubmit: G,
              onCommentCreationFailed: Y,
              onCommentSubmitted: eL,
              onUpdate: eB,
              onDismiss: Z,
            }),
            (er[152] = eC),
            (er[153] = ev),
            (er[154] = eL),
            (er[155] = eK),
            (er[156] = e$),
            (er[157] = eB),
            (er[158] = U),
            (er[159] = N),
            (er[160] = eY),
            (er[161] = F),
            (er[162] = eZ),
            (er[163] = L),
            (er[164] = V),
            (er[165] = K),
            (er[166] = z),
            (er[167] = $),
            (er[168] = H),
            (er[169] = G),
            (er[170] = Y),
            (er[171] = Z),
            (er[172] = Q))
          : (Q = er[172]),
        er[173] !== eS || er[174] !== el || er[175] !== eg
          ? ((J = eg && 0 === eS.length ? el.formatMessage(nx.X.finish) : void 0),
            (er[173] = eS),
            (er[174] = el),
            (er[175] = eg),
            (er[176] = J))
          : (J = er[176]),
        er[177] !== el || er[178] !== eg
          ? ((X = eg ? el.formatMessage(nx.X.selectTarget) : void 0), (er[177] = el), (er[178] = eg), (er[179] = X))
          : (X = er[179]))
      let eQ = ew.size > 0 ? "working" : "idle",
        eJ = !eo || !0 === t.readOnly || t.document?.status.canEdit !== !0
      return (
        er[180] !== eT || er[181] !== eR || er[182] !== eb || er[183] !== ei
          ? ((ee = () => {
              if (!eR()) return !1
              let e = ei.get(nS, eb).length
              ;(e > 0 && (0, na.mf)(ei, eT, { annotationCount: e, outcome: "canceled" }), ei.set(nS, eb, []))
            }),
            (er[180] = eT),
            (er[181] = eR),
            (er[182] = eb),
            (er[183] = ei),
            (er[184] = ee))
          : (ee = er[184]),
        er[185] !== eS ||
        er[186] !== eH ||
        er[187] !== eN.isPending ||
        er[188] !== J ||
        er[189] !== X ||
        er[190] !== eQ ||
        er[191] !== eJ ||
        er[192] !== ee
          ? ((et = {
              cancelLabel: J,
              selectContentLabel: X,
              comments: eS,
              hostId: "local",
              phase: eQ,
              isSubmitting: eN.isPending,
              sendDisabled: eJ,
              onCancel: ee,
              onSend: eH,
            }),
            (er[185] = eS),
            (er[186] = eH),
            (er[187] = eN.isPending),
            (er[188] = J),
            (er[189] = X),
            (er[190] = eQ),
            (er[191] = eJ),
            (er[192] = ee),
            (er[193] = et))
          : (et = er[193]),
        er[194] !== q || er[195] !== Q || er[196] !== et
          ? ((en = { selectionCommentLabel: q, annotation: Q, batch: et }),
            (er[194] = q),
            (er[195] = Q),
            (er[196] = et),
            (er[197] = en))
          : (en = er[197]),
        er[198] !== t ||
        er[199] !== eo ||
        er[200] !== eV ||
        er[201] !== E ||
        er[202] !== M ||
        er[203] !== O ||
        er[204] !== en
          ? ((ea = (0, a.jsx)(nJ, {
              ...t,
              onCommentThreadsChange: eV,
              onCommentBodiesReady: E,
              isActive: eo,
              generation: M,
              renderHeaderObserver: O,
              reviewTools: en,
            })),
            (er[198] = t),
            (er[199] = eo),
            (er[200] = eV),
            (er[201] = E),
            (er[202] = M),
            (er[203] = O),
            (er[204] = en),
            (er[205] = ea))
          : (ea = er[205]),
        ea
      )
    }
    ;(0, tB._)(async () => () => null, {
      ...nY,
      errorFallback: (e, t) =>
        (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsx)(m.gO, { kind: "load", recoveryUi: "screen" }),
            (0, a.jsx)(t9.r, {
              target: e.loadErrorTarget,
              reason: "editor_module_failed",
              documentType: "granola_whiteboard",
              error: t,
            }),
            nY.errorFallback,
          ],
        }),
    })
    var n8 = n("PuDj"),
      n9 = n("H5Qk"),
      ae = n("VIWg"),
      at = n("GR4Q"),
      an = n("HFg1"),
      aa = n("Wj4L"),
      ar = n("zz9z"),
      ao = n("dpRk")
    function ai(e) {
      let t,
        n,
        o,
        i,
        l,
        c,
        u,
        g = (0, r.c)(40),
        {
          children: m,
          document: f,
          editorElement: h,
          metadata: v,
          pageId: b,
          readOnly: y,
          shortcutScope: I,
          onOpenBack: x,
          activityAction: w,
          onShare: C,
          fileMenu: S,
          isVisible: _,
        } = e,
        k = void 0 === I ? "page" : I,
        A = void 0 === _ || _,
        j = (0, p.A)(),
        T = (0, s.Ul)(B.DO),
        R = (0, s.Ul)(t8.pagesEnabled$),
        E = (0, s._U)(B.spacePageCreation$, b),
        [D, P] = (0, d.useState)(null),
        M = y ? null : f?.rename
      g[0] !== j || g[1] !== R
        ? ((t = (e) => {
            if (null != e)
              return (t, n) => {
                let r = e.file?.title || e.navigation.title || j.formatMessage((0, tV._Y)(e.navigation.documentType)),
                  o = j.formatMessage(
                    {
                      id: "pages.native.fileAndPageActions.byDocumentType",
                      defaultMessage:
                        "{documentType, select, granola_presentation {File and slide actions for {title}} granola_workbook {File and sheet actions for {title}} other {File and page actions for {title}}}",
                    },
                    { documentType: e.navigation.documentType ?? "page", title: r },
                  ),
                  i = (0, aa.g_)(e.navigation.documentType)
                if (i || (R && !e.navigation.inTitlebar))
                  return (0, a.jsx)(tN.bd, {
                    menu: t,
                    triggerRef: n,
                    ariaLabel: o,
                    navigation: i ? { ...e.navigation, title: r } : void 0,
                    groupPageActions: i,
                    headerItems: i ? e.headerItems : void 0,
                    onOpenSchedules: e.onOpenSchedules,
                    editorMenuItems: e.file?.editorMenuItems,
                    feedbackAction:
                      "granola_presentation" === e.navigation.documentType && (0, a.jsx)(at.W, { title: r }),
                    fileActions: e.file && (0, a.jsx)(ae.jT, { ...e.file, variant: "download-submenu" }),
                  })
                let l = "granola_whiteboard" === e.navigation.documentType ? "canvas" : "spreadsheet"
                return (0, a.jsx)(ar.V, {
                  ...e.navigation,
                  alwaysShowTitle: "canvas" === l,
                  menu: {
                    ariaLabel: o,
                    anchorExplorer: e.navigation.inTitlebar,
                    open: t.open,
                    onOpenChange: t.onOpenChange,
                    onCloseAutoFocus: t.onCloseAutoFocus,
                    triggerRef: n,
                    icon: (0, a.jsx)(em.b5, { icon: an.Q[l] }),
                    actions: (0, a.jsx)(tU.i, { menu: t, items: t.items }),
                  },
                })
              }
          }),
          (g[0] = j),
          (g[1] = R),
          (g[2] = t))
        : (t = g[2])
      let O = t,
        q = `${T}:${f?.editorId ?? b}`,
        U = S?.navigation.space?.root_page_id === b,
        N = v?.access.can_write !== !1,
        F = null != f && (null != f.initialCrdtState || "" !== f.status.title) ? f.status.title : void 0
      return (
        g[3] !== T || g[4] !== f || g[5] !== b || g[6] !== M
          ? ((n =
              null == M || null == f || null == T
                ? null
                : () => P({ accountId: T, pageId: b, title: f.status.title, rename: M })),
            (g[3] = T),
            (g[4] = f),
            (g[5] = b),
            (g[6] = M),
            (g[7] = n))
          : (n = g[7]),
        g[8] !== E
          ? ((o = [
              ...(E?.status === "error" && E.native?.retryable !== !1
                ? [
                    {
                      id: "retry-creation",
                      message: as.retry,
                      onSelect: () => {
                        E.retry().catch(al)
                      },
                    },
                  ]
                : []),
              ...(E?.status !== "error" || E.native?.outcomeUnknown || E.native?.discard == null
                ? []
                : [
                    {
                      id: "discard-draft",
                      message: as.discard,
                      onSelect: () => {
                        E.native?.discard?.()
                      },
                    },
                  ]),
            ]),
            (g[8] = E),
            (g[9] = o))
          : (o = g[9]),
        g[10] !== w || g[11] !== m || g[12] !== S || g[13] !== C || g[14] !== O
          ? ((i = (e) => {
              let t = (t, n, a, r) => {
                let o = void 0 === r ? w : r
                return e(t, O(n), a, o)
              }
              return null == m ? t(C, S) : m(t)
            }),
            (g[10] = w),
            (g[11] = m),
            (g[12] = S),
            (g[13] = C),
            (g[14] = O),
            (g[15] = i))
          : (i = g[15]),
        g[16] !== w ||
        g[17] !== h ||
        g[18] !== A ||
        g[19] !== v ||
        g[20] !== x ||
        g[21] !== C ||
        g[22] !== b ||
        g[23] !== k ||
        g[24] !== i ||
        g[25] !== q ||
        g[26] !== U ||
        g[27] !== N ||
        g[28] !== F ||
        g[29] !== n ||
        g[30] !== o
          ? ((l = (0, a.jsx)(
              tL.x,
              {
                isVisible: A,
                isSpaceHome: U,
                showUnavailableActions: N,
                editorElement: h,
                editorView: null,
                getMarkdown: null,
                metadata: v,
                onOpenBack: x,
                activityAction: w,
                onShare: C,
                pageId: b,
                title: F,
                shortcutScope: k,
                onRename: n,
                creationItems: o,
                children: i,
              },
              q,
            )),
            (g[16] = w),
            (g[17] = h),
            (g[18] = A),
            (g[19] = v),
            (g[20] = x),
            (g[21] = C),
            (g[22] = b),
            (g[23] = k),
            (g[24] = i),
            (g[25] = q),
            (g[26] = U),
            (g[27] = N),
            (g[28] = F),
            (g[29] = n),
            (g[30] = o),
            (g[31] = l))
          : (l = g[31]),
        g[32] !== T || g[33] !== A || g[34] !== b || g[35] !== D
          ? ((c =
              A && null != D && D.accountId === T && D.pageId === b
                ? (0, a.jsx)(ao.PageRenameDialog, {
                    accountId: D.accountId,
                    pageId: b,
                    title: D.title,
                    onRename: D.rename,
                    onSubmitted: () => P((e) => (e === D ? null : e)),
                    onClose: () => P(null),
                  })
                : null),
            (g[32] = T),
            (g[33] = A),
            (g[34] = b),
            (g[35] = D),
            (g[36] = c))
          : (c = g[36]),
        g[37] !== l || g[38] !== c
          ? ((u = (0, a.jsxs)(a.Fragment, { children: [l, c] })), (g[37] = l), (g[38] = c), (g[39] = u))
          : (u = g[39]),
        u
      )
    }
    function al() {}
    let as = (0, n9.YK)({
      retry: { id: "pages.native.retry", defaultMessage: "Retry" },
      discard: { id: "pages.native.discardDraft", defaultMessage: "Discard draft" },
    })
    var ad = n("ccdI")
    function ac(e) {
      let t,
        n,
        o,
        i,
        l = (0, r.c)(11),
        { controller: c, isCurrent: u, children: p } = e,
        g = (0, nH.Rv)(),
        m = (0, s._U)(t1.hM, (0, d.useContext)(t1.HE)) && !g,
        [f, h] = (0, d.useState)(null)
      if (
        (l[0] !== c || l[1] !== u || l[2] !== m
          ? ((t = () => {
              if (m)
                return (0, n$.L)(c, u, (e) => {
                  h((t) => ({ renderer: e, sequence: (t?.sequence ?? 0) + 1 }))
                })
            }),
            (n = [c, u, m]),
            (l[0] = c),
            (l[1] = u),
            (l[2] = m),
            (l[3] = t),
            (l[4] = n))
          : ((t = l[3]), (n = l[4])),
        (0, d.useLayoutEffect)(t, n),
        !m || null == f || !f.renderer.isCurrent())
      )
        return null
      let v = f.sequence
      return (
        l[5] !== p || l[6] !== f.renderer
          ? ((o = p(f.renderer)), (l[5] = p), (l[6] = f.renderer), (l[7] = o))
          : (o = l[7]),
        l[8] !== f.sequence || l[9] !== o
          ? ((i = (0, a.jsx)(d.Fragment, { children: o }, v)), (l[8] = f.sequence), (l[9] = o), (l[10] = i))
          : (i = l[10]),
        i
      )
    }
    var au = n("lngC"),
      ap = n("Bpau"),
      ag = n("m2t2"),
      am = n("xeem"),
      af = n("TGoC"),
      ah = n("oPCO"),
      av = n("qXqu"),
      ab = n("ajm9"),
      ay = n("cXiB"),
      aI = n("jZDY"),
      ax = n("BuCo"),
      aw = n("JHb3"),
      aC = n("OMIV"),
      aS = n("BSuj")
    function a_(e) {
      let t,
        n,
        o,
        i,
        l = (0, r.c)(13),
        { status: c, hasConnectedForEditing: u, visible: p } = e,
        g = void 0 === p || p,
        m =
          !(0, s._U)(aC.JW, "90574194") ||
          c.documentRevoked ||
          ("ready" === c.phase && "write" !== c.scope) ||
          "error" === c.phase ||
          "closed" === c.phase ||
          null != (0, t4.Gg)(c) ||
          c.unsavedChangesLost > 0 ||
          c.recoveryCount > 0,
        f = "disconnected"
      ;(m ? (f = "unavailable") : "ready" === c.phase && (f = "connected"),
        l[0] !== u || l[1] !== f || l[2] !== c.pageId || l[3] !== g
          ? ((t = { pageId: c.pageId, phase: f, visible: g, hasConnectedForEditing: u, reconnected: !1 }),
            (l[0] = u),
            (l[1] = f),
            (l[2] = c.pageId),
            (l[3] = g),
            (l[4] = t))
          : (t = l[4]))
      let [h, v] = (0, d.useState)(t)
      if (
        (h.pageId !== c.pageId || ("unavailable" === f && h.phase !== f)
          ? v({ pageId: c.pageId, phase: f, visible: g, hasConnectedForEditing: u, reconnected: !1 })
          : (h.phase !== f || h.visible !== g || h.hasConnectedForEditing !== u) &&
            v({
              ...h,
              phase: f,
              visible: g,
              hasConnectedForEditing: u,
              reconnected:
                g && h.visible && "connected" === f && "disconnected" === h.phase && u && h.hasConnectedForEditing,
            }),
        l[5] !== h.reconnected
          ? ((n = () => {
              if (!h.reconnected) return
              let e = setTimeout(() => {
                v(ak)
              }, 2e3)
              return () => clearTimeout(e)
            }),
            (l[5] = h.reconnected),
            (l[6] = n))
          : (n = l[6]),
        l[7] !== h.pageId || l[8] !== h.reconnected
          ? ((o = [h.pageId, h.reconnected]), (l[7] = h.pageId), (l[8] = h.reconnected), (l[9] = o))
          : (o = l[9]),
        (0, d.useEffect)(n, o),
        m || !g)
      )
        return null
      if ("disconnected" === f && u && !c.canEdit) {
        let e
        return (
          l[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(aS.k, { status: "editing-paused" })), (l[10] = e))
            : (e = l[10]),
          e
        )
      }
      return (
        l[11] !== h.reconnected
          ? ((i = h.reconnected ? (0, a.jsx)(aS.k, { status: "reconnected" }) : null),
            (l[11] = h.reconnected),
            (l[12] = i))
          : (i = l[12]),
        i
      )
    }
    function ak(e) {
      return { ...e, reconnected: !1 }
    }
    var aA = n("dTlo"),
      aj = n("uFKw"),
      aT = n("SPCP"),
      aR = n("Eg3N"),
      aE = n("UgXE"),
      aD = n("YYrt"),
      aP = n("zoJM"),
      aM = n("VEyj"),
      aO = n("NKNB")
    function aq(e) {
      let t,
        n,
        o,
        i,
        l,
        s,
        c,
        u,
        p,
        g,
        m = (0, r.c)(27),
        { children: f, isVisible: h, session: v } = e,
        [b, y] = (0, d.useState)(!1)
      m[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = () => new aU(y)), (m[0] = t)) : (t = m[0])
      let [I] = (0, d.useState)(t)
      if (
        (m[1] !== v || m[2] !== I
          ? ((n = () => v.observeNativeEditor(I)), (o = [v, I]), (m[1] = v), (m[2] = I), (m[3] = n), (m[4] = o))
          : ((n = m[3]), (o = m[4])),
        (0, d.useInsertionEffect)(n, o),
        m[5] !== h || m[6] !== v || m[7] !== I
          ? ((i = () => (
              I.setVisible(h),
              v.updateNativeRetention(),
              () => {
                ;(I.setVisible(!1), v.updateNativeRetention())
              }
            )),
            (l = [h, v, I]),
            (m[5] = h),
            (m[6] = v),
            (m[7] = I),
            (m[8] = i),
            (m[9] = l))
          : ((i = m[8]), (l = m[9])),
        (0, d.useLayoutEffect)(i, l),
        b)
      )
        return null
      m[10] !== v
        ? ((s = () => {
            queueMicrotask(() => v.updateNativeRetention())
          }),
          (m[10] = v),
          (m[11] = s))
        : (s = m[11])
      let x = s
      return (
        m[12] !== v.updateNativeRetention || m[13] !== I.registerDraft
          ? ((c = { registerDraft: I.registerDraft, updateRetention: v.updateNativeRetention }),
            (m[12] = v.updateNativeRetention),
            (m[13] = I.registerDraft),
            (m[14] = c))
          : (c = m[14]),
        m[15] !== x || m[16] !== I
          ? ((u = () => {
              ;(I.endComposition(), x())
            }),
            (m[15] = x),
            (m[16] = I),
            (m[17] = u))
          : (u = m[17]),
        m[18] !== f || m[19] !== u || m[20] !== x || m[21] !== I.observeInput || m[22] !== I.startComposition
          ? ((p = (0, a.jsx)(aM.Y, {
              mode: "visible",
              children: (0, a.jsx)("div", {
                className: "contents",
                onChangeCapture: I.observeInput,
                onInputCapture: I.observeInput,
                onCompositionStartCapture: I.startComposition,
                onBlurCapture: x,
                onSubmitCapture: x,
                onCompositionEndCapture: u,
                children: f,
              }),
            })),
            (m[18] = f),
            (m[19] = u),
            (m[20] = x),
            (m[21] = I.observeInput),
            (m[22] = I.startComposition),
            (m[23] = p))
          : (p = m[23]),
        m[24] !== c || m[25] !== p
          ? ((g = (0, a.jsx)(aO.P, { value: c, children: p })), (m[24] = c), (m[25] = p), (m[26] = g))
          : (g = m[26]),
        g
      )
    }
    class aU {
      setEvicted
      visible = !0
      container = null
      drafts = new Map()
      registeredDrafts = new Set()
      composing = null
      constructor(e) {
        this.setEvicted = e
      }
      setVisible(e) {
        ;(e && !this.visible && this.setEvicted(!1), (this.visible = e))
      }
      isProtected() {
        return this.visible || (null != this.composing && this.owns(this.composing)) || this.hasDrafts()
      }
      registerDraft = (e) => (
        this.registeredDrafts.add(e),
        () => {
          this.registeredDrafts.delete(e)
        }
      )
      startComposition = (e) => {
        ;((this.container = e.currentTarget), (this.composing = e.target instanceof HTMLElement ? e.target : null))
      }
      endComposition = () => {
        this.composing = null
      }
      observeInput = (e) => {
        let t = e.target
        if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement)) return
        let n = t.closest("[data-artifact-input-dirty]"),
          a = null != t.form && (t instanceof HTMLTextAreaElement || "text" === t.type)
        if (null == n && !a) return
        if (((this.container = e.currentTarget), this.hasDrafts(), null != n))
          return void this.drafts.set(n, () => "true" === n.dataset.artifactInputDirty)
        let r = t.closest("[data-comment-reply-composer]")?.closest("article")
        this.drafts.set(
          r ?? t,
          () => (r?.querySelector("[data-comment-reply-composer] textarea") ?? t).value.length > 0,
        )
      }
      evict() {
        ;(this.drafts.clear(),
          this.registeredDrafts.clear(),
          (this.composing = null),
          (this.container = null),
          this.setEvicted(!0))
      }
      owns(e) {
        return e.isConnected || this.container?.contains(e) === !0
      }
      hasDrafts() {
        if ([...this.registeredDrafts].some((e) => e())) return !0
        for (let [e, t] of this.drafts) (this.owns(e) && t()) || this.drafts.delete(e)
        return this.drafts.size > 0
      }
    }
    var aN = n("YV9G"),
      aF = n("ia0X"),
      aL = n("JyrC"),
      aV = n("zkqh"),
      aK = n("DU5t")
    let az = (0, tB._)(async () => (await n.e(349848).then(() => n("dYJm"))).PageVersionHistoryPanel, {
        fallback: (0, a.jsx)(tH.LoadingPage, { fillParent: !0 }),
      }),
      a$ = (0, tB._)(async () => (await n.e(683263).then(() => n("SWbO"))).GranolaDocumentPreview, {
        fallback: (0, a.jsx)("div", {
          className: "absolute inset-x-0 top-[var(--page-header-clearance,0px)] bottom-0",
          children: (0, a.jsx)(tH.LoadingPage, { fillParent: !0 }),
        }),
        errorFallback: (e, t) =>
          (0, a.jsxs)("div", {
            className: "pt-[var(--page-header-clearance,0px)]",
            children: [
              (0, a.jsx)(t9.r, {
                target: e.loadErrorTarget,
                reason: "editor_module_failed",
                documentType: "granola_document",
                error: t,
              }),
              (0, a.jsx)(m.gO, { kind: "load", recoveryUi: "screen" }),
              (0, a.jsx)(t$.l, {
                type: "error",
                content: (0, a.jsx)(u.A, {
                  id: "pages.docs.previewFailed",
                  defaultMessage: "This doc could not be opened",
                }),
                customCtas: (0, a.jsx)(R.$, {
                  onClick: () => window.location.reload(),
                  children: (0, a.jsx)(u.A, { id: "pages.native.retry", defaultMessage: "Retry" }),
                }),
              }),
            ],
          }),
      })
    function aB(e) {
      let t,
        n,
        i,
        d,
        c,
        p,
        g,
        m = (0, r.c)(92),
        f = (0, aI.I)(),
        { type: h } = e
      m[0] !== f || m[1] !== e.host?.viewOnlyArtifacts
        ? ((t = e.host?.viewOnlyArtifacts || (f && (0, o.Xb)())),
          (m[0] = f),
          (m[1] = e.host?.viewOnlyArtifacts),
          (m[2] = t))
        : (t = m[2])
      let b = t,
        I = e.viewOnly || b,
        x = (0, s.Ul)(t8.pagesEnabled$)
      m[3] !== x || m[4] !== h || m[5] !== I
        ? ((n = !I && x && (0, aa.B3)(h)), (m[3] = x), (m[4] = h), (m[5] = I), (m[6] = n))
        : (n = m[6])
      let w = (0, ay.P)(e, n)
      m[7] !== x || m[8] !== e || m[9] !== w
        ? ((i = { ...e, pagesEnabled: x, toolbarLocation: w }), (m[7] = x), (m[8] = e), (m[9] = w), (m[10] = i))
        : (i = m[10])
      let C = i,
        S = (0, s._U)(
          h === y.K5 && e.previewDashboard && null == e.metadata && !I ? eK.dashboardPreviewIntent$ : null,
          e.pageId,
        )
      if (e.metadata?.access.can_read === !1) {
        let t, n, r, o
        m[11] !== e.host || m[12] !== e.pageId
          ? ((t = (0, a.jsx)(q.J, { host: e.host, pageId: e.pageId, status: "rendered" })),
            (m[11] = e.host),
            (m[12] = e.pageId),
            (m[13] = t))
          : (t = m[13])
        let i = !1 !== e.isActive && !1 !== e.isVisible
        return (
          m[14] !== e.experience || m[15] !== i || m[16] !== h
            ? ((n = (0, a.jsx)(t6.HT, {
                operation: "pages.native.catalog.open",
                documentType: h,
                visible: i,
                pagesErrorCode: "page_read_forbidden",
                tracker: e.experience,
                kind: "access",
                recoveryUi: "screen",
              })),
              (m[14] = e.experience),
              (m[15] = i),
              (m[16] = h),
              (m[17] = n))
            : (n = m[17]),
          m[18] !== h
            ? ((r = (0, a.jsx)(u.A, {
                id: "codex.space.page.loadFailed.byDocumentType",
                values: { documentType: h },
                defaultMessage:
                  "{documentType, select, granola_presentation {This slide could not be opened} granola_workbook {This sheet could not be opened} other {This page could not be opened}}",
              })),
              (m[18] = h),
              (m[19] = r))
            : (r = m[19]),
          m[20] !== t || m[21] !== n || m[22] !== r
            ? ((o = (0, a.jsxs)("div", {
                className: "flex h-full items-center justify-center text-secondary",
                children: [t, n, r],
              })),
              (m[20] = t),
              (m[21] = n),
              (m[22] = r),
              (m[23] = o))
            : (o = m[23]),
          o
        )
      }
      if (I && "unsupported" === h) {
        let t,
          n,
          r,
          o = e.metadata?.document_type
        return (
          m[24] !== e.host || m[25] !== e.pageId || m[26] !== o
            ? ((t = (0, a.jsx)(q.J, { host: e.host, pageId: e.pageId, status: "rendered", documentType: o })),
              (m[24] = e.host),
              (m[25] = e.pageId),
              (m[26] = o),
              (m[27] = t))
            : (t = m[27]),
          m[28] !== e ? ((n = (0, a.jsx)(aH, { ...e, viewOnly: !0 })), (m[28] = e), (m[29] = n)) : (n = m[29]),
          m[30] !== t || m[31] !== n
            ? ((r = (0, a.jsxs)(a.Fragment, { children: [t, n] })), (m[30] = t), (m[31] = n), (m[32] = r))
            : (r = m[32]),
          r
        )
      }
      if (h === y.K5) {
        let t, n, r
        if (null == e.metadata && null == S) {
          let t
          return (
            m[33] !== e
              ? ((t = (0, a.jsx)(aN.I, { ...e, documentType: e.type })), (m[33] = e), (m[34] = t))
              : (t = m[34]),
            t
          )
        }
        let o = null == e.surface || "route" === e.surface,
          i = !e.host?.hideHeader && (!I || o)
        m[35] !== e.surface || m[36] !== i || m[37] !== w
          ? ((t = i && "toolbar" === w && (0, aD.SH)(e.surface)),
            (m[35] = e.surface),
            (m[36] = i),
            (m[37] = w),
            (m[38] = t))
          : (t = m[38])
        let s = t,
          d = e.metadata?.title ?? e.pagePreview?.title
        m[39] !== C ||
        m[40] !== s ||
        m[41] !== b ||
        m[42] !== e.host?.renderDashboardDataControl ||
        m[43] !== i ||
        m[44] !== d ||
        m[45] !== I
          ? ((n = (t, n, r, o) =>
              I
                ? (0, a.jsxs)("div", {
                    className: (0, l.A)(
                      "relative flex h-full min-h-0 flex-col",
                      b && "[--dashboard-content-inline-inset:--spacing(4)]",
                      s && "[--page-header-clearance:var(--viewer-header-height-compact)]",
                    ),
                    children: [
                      i &&
                        (0, a.jsx)(ap.K, {
                          controls: v.U,
                          title: d ?? "",
                          viewerActions: r,
                          placement: s ? "overlay" : void 0,
                          contentFade: s,
                        }),
                      !i &&
                        null != r &&
                        (e.host?.renderDashboardDataControl
                          ? r
                          : (0, a.jsx)("div", {
                              className: "flex shrink-0 justify-end px-4 pt-1 [--viewer-control-height:--spacing(11)]",
                              children: r,
                            })),
                      t,
                    ],
                  })
                : (0, a.jsx)(aY, {
                    ...C,
                    title: d ?? void 0,
                    contentFade: s,
                    renderActions: () => n,
                    persistentActions: r,
                    onToggleDashboardData: o,
                    children: t,
                  })),
            (m[39] = C),
            (m[40] = s),
            (m[41] = b),
            (m[42] = e.host?.renderDashboardDataControl),
            (m[43] = i),
            (m[44] = d),
            (m[45] = I),
            (m[46] = n))
          : (n = m[46])
        let c = n,
          u = "side-panel" === e.surface,
          p = "side-panel" === e.surface && null != e.panelTabId ? e.sessionOwner : void 0,
          g = "inline" !== e.surface,
          f = s ? "compact" : void 0,
          h = !1 !== e.isVisible && !1 !== e.isActive,
          y = "inline" !== e.surface,
          x = S ?? void 0,
          _ = !I && e.metadata?.access.can_write === !0,
          k = !I && e.metadata?.access.can_comment === !0,
          A = !b,
          j = i || (o && b) ? c : void 0,
          T = !1 !== e.isVisible && !1 !== e.isActive && o ? d : void 0
        return (
          m[47] !== e.blockId ||
          m[48] !== e.blockNavigationKey ||
          m[49] !== e.experience ||
          m[50] !== e.host ||
          m[51] !== e.navigationTarget ||
          m[52] !== e.pageId ||
          m[53] !== e.panelTabId ||
          m[54] !== y ||
          m[55] !== x ||
          m[56] !== _ ||
          m[57] !== k ||
          m[58] !== A ||
          m[59] !== j ||
          m[60] !== T ||
          m[61] !== u ||
          m[62] !== p ||
          m[63] !== g ||
          m[64] !== f ||
          m[65] !== h ||
          m[66] !== d
            ? ((r = (0, a.jsx)(ty, {
                pageId: e.pageId,
                blockId: e.blockId,
                blockNavigationKey: e.blockNavigationKey,
                panelTabId: e.panelTabId,
                sidePanel: u,
                sessionOwner: p,
                title: d,
                allowRequestEdits: g,
                headerDensity: f,
                visible: h,
                reportViews: y,
                previewIntent: x,
                canEdit: _,
                canComment: k,
                navigationTarget: e.navigationTarget,
                showBlockActions: A,
                renderPage: j,
                host: e.host,
                experience: e.experience,
                browserTitle: T,
              })),
              (m[47] = e.blockId),
              (m[48] = e.blockNavigationKey),
              (m[49] = e.experience),
              (m[50] = e.host),
              (m[51] = e.navigationTarget),
              (m[52] = e.pageId),
              (m[53] = e.panelTabId),
              (m[54] = y),
              (m[55] = x),
              (m[56] = _),
              (m[57] = k),
              (m[58] = A),
              (m[59] = j),
              (m[60] = T),
              (m[61] = u),
              (m[62] = p),
              (m[63] = g),
              (m[64] = f),
              (m[65] = h),
              (m[66] = d),
              (m[67] = r))
            : (r = m[67]),
          r
        )
      }
      if (aW(h)) {
        let t, n
        m[68] !== C || m[69] !== h || m[70] !== I
          ? ((t = (0, a.jsx)(aG, { ...C, type: h, viewOnly: I })), (m[68] = C), (m[69] = h), (m[70] = I), (m[71] = t))
          : (t = m[71])
        let r = t
        if (null == e.sessionOwner || !(0, aa.g_)(e.type)) return r
        let o = !1 !== e.isVisible
        return (
          m[72] !== r || m[73] !== e.sessionOwner || m[74] !== o
            ? ((n = (0, a.jsx)(aq, { session: e.sessionOwner, isVisible: o, children: r })),
              (m[72] = r),
              (m[73] = e.sessionOwner),
              (m[74] = o),
              (m[75] = n))
            : (n = m[75]),
          n
        )
      }
      return (
        m[76] !== e.metadata || m[77] !== e.onOpenBack || m[78] !== e.pageId || m[79] !== e.surface
          ? ((d = (t, n, r) =>
              null == e.onOpenBack
                ? void 0
                : (0, a.jsx)(ai, {
                    document: null,
                    editorElement: n,
                    metadata: e.metadata,
                    onShare: t,
                    activityAction: r,
                    pageId: e.pageId,
                    readOnly: !0,
                    shortcutScope: "inline" === e.surface ? "editor" : "page",
                    onOpenBack: e.onOpenBack,
                  })),
            (m[76] = e.metadata),
            (m[77] = e.onOpenBack),
            (m[78] = e.pageId),
            (m[79] = e.surface),
            (m[80] = d))
          : (d = m[80]),
        m[81] !== e.host || m[82] !== e.pageId
          ? ((c = (0, a.jsx)(q.J, { host: e.host, pageId: e.pageId, status: "rendered" })),
            (m[81] = e.host),
            (m[82] = e.pageId),
            (m[83] = c))
          : (c = m[83]),
        m[84] !== e ? ((p = (0, a.jsx)(aH, { ...e, viewOnly: !1 })), (m[84] = e), (m[85] = p)) : (p = m[85]),
        m[86] !== C || m[87] !== d || m[88] !== c || m[89] !== p || m[90] !== h
          ? ((g = (0, a.jsxs)(aY, { ...C, type: h, renderActions: d, children: [c, p] })),
            (m[86] = C),
            (m[87] = d),
            (m[88] = c),
            (m[89] = p),
            (m[90] = h),
            (m[91] = g))
          : (g = m[91]),
        g
      )
    }
    function aH(e) {
      let t,
        n,
        o,
        i,
        l = (0, r.c)(11),
        { surface: s, experience: d, viewOnly: c } = e,
        p = null == s || "route" === s
      l[0] !== d || l[1] !== c
        ? ((t = c
            ? (0, a.jsx)(m.gO, { kind: "unsupported", recoveryUi: "screen" })
            : (0, a.jsx)(m.vw, { tracker: d, kind: "unsupported", recoveryUi: "screen" })),
          (l[0] = d),
          (l[1] = c),
          (l[2] = t))
        : (t = l[2])
      let g = t
      l[3] !== c
        ? ((n = c
            ? (0, a.jsx)(u.A, {
                id: "pages.document.unsupportedViewer",
                defaultMessage: "This document type cannot be viewed here yet",
              })
            : (0, a.jsx)(u.A, {
                id: "pages.document.unsupportedEditor",
                defaultMessage: "This document type cannot be edited here yet",
              })),
          (l[3] = c),
          (l[4] = n))
        : (n = l[4])
      let f = n
      return (
        l[5] !== f || l[6] !== p
          ? ((o = p ? (0, a.jsx)(E.A, { layout: "page", title: f }) : (0, a.jsx)(t$.l, { content: f })),
            (l[5] = f),
            (l[6] = p),
            (l[7] = o))
          : (o = l[7]),
        l[8] !== g || l[9] !== o
          ? ((i = (0, a.jsxs)(a.Fragment, { children: [g, o] })), (l[8] = g), (l[9] = o), (l[10] = i))
          : (i = l[10]),
        i
      )
    }
    function aW(e) {
      return Object.hasOwn(i.fQ, e)
    }
    function aG(e) {
      let t,
        n,
        o,
        i,
        l,
        c,
        u,
        p,
        f,
        b,
        y,
        I,
        x,
        w,
        C,
        S,
        _,
        k,
        A,
        j = (0, r.c)(89),
        T = (0, s.gh)(ab.U0),
        R = (0, s._U)(B.UO, e.pageId),
        E = !1 !== e.isVisible,
        D = (0, d.useRef)(null),
        P = (0, d.useRef)(null),
        M = !e.viewOnly && "inline" !== e.surface && "side-panel" !== e.surface,
        U = (0, aa.g_)(e.type),
        N = (0, s.Ul)(M && U ? eF.Ph : null),
        F = (0, s.Ul)(M && !U ? eF.LT : 0),
        L = 118 * ("top" === N),
        V = "bottom" === N ? 118 : F,
        $ = e.viewOnly ? "read" : void 0
      j[0] !== R || j[1] !== e.type || j[2] !== $
        ? ((t = { pageId: R, documentType: e.type, intent: $ }), (j[0] = R), (j[1] = e.type), (j[2] = $), (j[3] = t))
        : (t = j[3])
      let H = (0, s.uO)(au.nativeDocument$, t),
        W = (0, s.Ul)(H),
        G = (0, d.useContext)(g.$w)
      ;(j[4] !== G || j[5] !== H || j[6] !== e.sessionOwner || j[7] !== e.type || j[8] !== T
        ? ((n = () => {
            if (null == G || null != e.sessionOwner || !(0, aa.g_)(e.type)) return
            let t = T.watch((e) => {
              let { get: t } = e
              t(H)
            })
            return () => {
              ;(0, g.UO)(G, t, "layout")
            }
          }),
          (o = [G, H, e.sessionOwner, e.type, T]),
          (j[4] = G),
          (j[5] = H),
          (j[6] = e.sessionOwner),
          (j[7] = e.type),
          (j[8] = T),
          (j[9] = n),
          (j[10] = o))
        : ((n = j[9]), (o = j[10])),
        (0, d.useLayoutEffect)(n, o))
      let Y = "side-panel" === e.surface ? e.panelTabId : void 0,
        Z =
          "inline" !== e.surface && ("side-panel" !== e.surface || null != e.panelTabId) && !1 !== e.isActive && E
            ? { scope: T, pageId: e.pageId, panelTabId: Y, isCurrent: W?.isCurrent }
            : null,
        Q = W?.isCurrent
      ;(j[11] !== H || j[12] !== R || j[13] !== Q || j[14] !== e.sessionOwner || j[15] !== e.type
        ? ((i = () => {
            Q?.() !== !1 && e.sessionOwner?.retainNativeDocument(H, R, e.type)
          }),
          (l = [H, R, Q, e.sessionOwner, e.type]),
          (j[11] = H),
          (j[12] = R),
          (j[13] = Q),
          (j[14] = e.sessionOwner),
          (j[15] = e.type),
          (j[16] = i),
          (j[17] = l))
        : ((i = j[16]), (l = j[17])),
        (0, d.useLayoutEffect)(i, l))
      let J = W?.retainVisibleView
      ;(j[18] !== E || j[19] !== e.isActive || j[20] !== J
        ? ((c = () => {
            if (E && !1 !== e.isActive) return J?.()
          }),
          (u = [E, e.isActive, J]),
          (j[18] = E),
          (j[19] = e.isActive),
          (j[20] = J),
          (j[21] = c),
          (j[22] = u))
        : ((c = j[21]), (u = j[22])),
        (0, d.useLayoutEffect)(c, u))
      let X = W?.initialCrdtState != null && "ready" === W.status.phase && !W.status.documentRevoked,
        ee =
          !0 === e.viewOnly ||
          e.metadata?.access.can_write === !1 ||
          (W?.status.phase === "ready" && ("read" === W.status.scope || "comment" === W.status.scope)) ||
          W?.status.schemaCompatibility === "read-only"
      j[23] !== W?.openTimings || j[24] !== Q || j[25] !== E || j[26] !== e.isActive
        ? ((p = E && !1 !== e.isActive && Q?.() !== !1 ? W?.openTimings : void 0),
          (j[23] = W?.openTimings),
          (j[24] = Q),
          (j[25] = E),
          (j[26] = e.isActive),
          (j[27] = p))
        : (p = j[27])
      let et = p
      ;(j[28] !== Q ||
      j[29] !== et ||
      j[30] !== Y ||
      j[31] !== e.pageId ||
      j[32] !== e.surface ||
      j[33] !== e.type ||
      j[34] !== T ||
      j[35] !== X
        ? ((b = () => {
            if ("granola_whiteboard" !== e.type) {
              if (null == e.surface || "route" === e.surface) {
                let t = aA.W.get(e.pageId)
                null != t &&
                  (t.observeDocumentType(e.type),
                  null != et && t.metrics.nativeTimings(et),
                  Q?.() && X && t.realtimeSynced())
              }
              return (0, aj.g)(T, Y, (t) => {
                ;(t.observeDocumentType(e.type), null != et && t.nativeTimings(et), Q?.() && X && t.finish("online"))
              })
            }
          }),
          (f = [T, e.pageId, e.type, e.surface, Y, et, Q, X]),
          (j[28] = Q),
          (j[29] = et),
          (j[30] = Y),
          (j[31] = e.pageId),
          (j[32] = e.surface),
          (j[33] = e.type),
          (j[34] = T),
          (j[35] = X),
          (j[36] = f),
          (j[37] = b))
        : ((f = j[36]), (b = j[37])),
        (0, d.useLayoutEffect)(b, f))
      let en = null == W ? null : `${e.type}:${W.editorId}:${W.generation}`,
        [ea, er] = (0, d.useState)(null),
        [eo, ei] = (0, d.useState)(null),
        [el, es] = (0, d.useState)(),
        ed = (0, d.useRef)(null)
      j[38] !== Y ||
      j[39] !== e.pageId ||
      j[40] !== e.sessionOwner ||
      j[41] !== e.surface ||
      j[42] !== e.type ||
      j[43] !== T
        ? ((y = (t) => {
            if (!t.isCurrent()) return
            ed.current = t.token
            let n = null
            if (
              (null == e.surface || "route" === e.surface ? (n = "route") : null != Y && (n = "panel"),
              ("route" === n ? null != (0, aF.qQ)(T, e.pageId, e.type) : null != e.sessionOwner) && null != n)
            )
              if (
                (av.L.count("codex_pages", "editor_worker_started", { document_type: e.type, editor_surface: n }),
                null != Y)
              ) {
                let n = T.get(aj.F, Y)
                n.getLoad(T.get(n.activation$))?.editorStarted(t.token, e.type)
              } else
                (null == e.surface || "route" === e.surface) &&
                  (0, aF.qo)(T, e.pageId, e.type)?.editorStarted(t.token, e.type)
          }),
          (j[38] = Y),
          (j[39] = e.pageId),
          (j[40] = e.sessionOwner),
          (j[41] = e.surface),
          (j[42] = e.type),
          (j[43] = T),
          (j[44] = y))
        : (y = j[44])
      let ec = (0, nI.K)(y)
      j[45] === Symbol.for("react.memo_cache_sentinel")
        ? ((I = (e) => {
            e.isCurrent() &&
              (null == ed.current || ed.current === e.token) &&
              ((ed.current = e.token),
              es((t) =>
                t?.token === e.token && t.paintIdentity === e.paintIdentity && t.isCurrent()
                  ? t
                  : {
                      token: e.token,
                      paintIdentity: e.paintIdentity,
                      isCurrent: () => ed.current === e.token && e.isCurrent(),
                    },
              ))
          }),
          (j[45] = I))
        : (I = j[45])
      let eu = (0, nI.K)(I),
        [ep, eg] = (0, d.useState)(null),
        [em, ef] = (0, d.useState)(null)
      j[46] !== W || j[47] !== en || j[48] !== e.handoff
        ? ((x = () => {
            if (W?.isCurrent() && null != en) {
              let e = performance.timeOrigin + performance.now()
              ;(ei(null),
                er((t) => (t?.key === en && t.isCurrent() ? t : { key: en, isCurrent: W.isCurrent, renderedAtMs: e })))
            }
            e.handoff?.onReady()
          }),
          (j[46] = W),
          (j[47] = en),
          (j[48] = e.handoff),
          (j[49] = x))
        : (x = j[49])
      let eh = {
        renderSheetContentObserver: (t, n) =>
          null != W && E && !1 !== e.isActive
            ? (0, a.jsx)(ac, { controller: t, isCurrent: W.isCurrent, children: (e) => eC(e, n) })
            : null,
        onRendererStarted: ec,
        onRendererReady: eu,
        onReady: x,
        onError: (t) => {
          ;(W?.isCurrent() &&
            ((0, t5.ZD)(T.get(nw.YV), "pages.native.editor.render", t, W.getErrorContext?.(t), {
              documentType: e.type,
            }),
            (0, ne.y)(Z, "editor_import_failed", e.type, t),
            ei(en),
            er(null),
            ef(null)),
            e.handoff?.onError(t))
        },
      }
      j[50] === Symbol.for("react.memo_cache_sentinel")
        ? ((w = (e) => (
            (P.current = e),
            () => {
              P.current === e && (P.current = null)
            }
          )),
          (j[50] = w))
        : (w = j[50])
      let ev = w
      j[51] !== e.host?.hideHeader || j[52] !== e.surface || j[53] !== e.type
        ? ((C =
            e.host?.hideHeader === !0 ||
            ((0, aD.SH)(e.surface) && ((0, aa.g_)(e.type) || "granola_whiteboard" === e.type))),
          (j[51] = e.host?.hideHeader),
          (j[52] = e.surface),
          (j[53] = e.type),
          (j[54] = C))
        : (C = j[54])
      let eb = C,
        ey = e.viewOnly && "granola_workbook" === e.type ? e.host?.sheetsComposer : void 0
      j[55] !== e.metadata || j[56] !== e.pageId
        ? ((S = null == e.metadata ? !(0, t3.sD)(e.pageId) : !e.metadata.access.can_write),
          (j[55] = e.metadata),
          (j[56] = e.pageId),
          (j[57] = S))
        : (S = j[57])
      let eI = S,
        ex = eI || W?.status.canEdit !== !0 || W?.status.scope === "read" || W?.status.scope === "comment"
      j[58] !== e.blockId || j[59] !== e.blockNavigationKey || j[60] !== e.type
        ? ((_ =
            "granola_presentation" === e.type && e.blockId
              ? { slideId: e.blockId, requestId: e.blockNavigationKey ?? e.blockId }
              : void 0),
          (j[58] = e.blockId),
          (j[59] = e.blockNavigationKey),
          (j[60] = e.type),
          (j[61] = _))
        : (_ = j[61])
      let ew = _,
        eC = (t, n) => {
          if (null == en || ea?.key !== en || !ea.isCurrent() || !E || !1 === e.isActive) return null
          let r = !ex && !e.viewOnly && (void 0 === n || n)
          return (0, a.jsxs)(a.Fragment, {
            children: [
              null != t && r && (0, a.jsx)(t2.rW, { pageId: e.pageId, isCurrent: t.isCurrent }),
              (0, a.jsx)(
                aE.x,
                {
                  pageId: null == e.surface || "route" === e.surface || null != Y ? e.pageId : null,
                  panelTabId: Y,
                  documentType: e.type,
                  renderer: t ?? el,
                  backgroundSuspensions: W?.backgroundSuspensions,
                  browserOnly: "granola_whiteboard" === e.type,
                  contentReady: "granola_whiteboard" !== e.type || ep === en,
                  loadAncestry: "granola_whiteboard" !== e.type,
                  fullEditor: !0,
                  synchronized: X,
                  previewSource: null,
                  contentRevision: W?.status.canonicalSequence ?? 0,
                  isCurrent: t?.isCurrent ?? ea.isCurrent,
                  uiReady: ee || r ? () => W?.isCurrent() === !0 && (t?.isCurrent() ?? ea.isCurrent()) : void 0,
                  nativeOpen: (0, aa.g_)(e.type)
                    ? {
                        timings: W?.openTimings,
                        contentSource: W?.previewContentSource ?? "realtime",
                        renderedAtMs: ea.renderedAtMs,
                        editable: r,
                        readOnly: ee,
                      }
                    : void 0,
                  onPaint: () => {
                    ;(ef(ea),
                      "granola_workbook" !== e.type ||
                        e.viewOnly ||
                        T.get(B.spacePageCreation$, e.pageId)?.metrics?.sheetPaint(r))
                  },
                },
                en,
              ),
            ],
          })
        },
        eS = (t) => {
          let n,
            r = void 0 === t ? {} : t
          n =
            "granola_document" === e.type
              ? (0, a.jsx)(a$, { document: W, handoff: eh, loadErrorTarget: Z })
              : !e.viewOnly && (0, aa.g_)(e.type)
                ? (0, a.jsx)(
                    n7,
                    {
                      slideNavigation: ew,
                      sideBySideDotId: e.sideBySideDotId,
                      experience: e.experience,
                      loadErrorTarget: Z,
                      handoff: eh,
                      pageId: e.pageId,
                      navigationTarget: e.navigationTarget,
                      document: W,
                      documentType: e.type,
                      onAdditionalUserContextReady: ev,
                      onPresentationContextReady: e.host?.observePresentationContext,
                      readOnly: eI,
                      allowComments: e.metadata?.access.can_write === !0 || e.metadata?.access.can_comment === !0,
                      ...r,
                      isActive: e.isActive,
                      isVisible: E,
                      topSafeAreaPx: L,
                      bottomSafeAreaPx: V,
                    },
                    R,
                  )
                : (0, a.jsx)(nJ, {
                    slideNavigation: ew,
                    experience: e.experience,
                    loadErrorTarget: Z,
                    handoff: eh,
                    onCanvasFirstFrameRendered: () => {
                      W?.isCurrent() && eg(en)
                    },
                    ...r,
                    document: W,
                    documentType: e.type,
                    isActive: e.isActive,
                    isVisible: E,
                    viewOnly: e.viewOnly,
                    sheetsComposer: ey,
                    onBack: e.onClose,
                    onClose: (0, aD.NY)(e, e.type),
                    onAdditionalUserContextReady: e.viewOnly ? void 0 : ev,
                    onPresentationContextReady: e.host?.observePresentationContext,
                    stackedSlideSelectionLabel: e.host?.stackedSlideSelectionLabel,
                    bottomSafeAreaPx: V,
                  })
          let o = "loading"
          return (
            W?.status.documentRevoked ||
            (null != en && eo === en) ||
            (null != W && null != (0, t4.Gg)(W.status) && null == W.initialCrdtState)
              ? (o = "failed")
              : ea?.key === en && ea?.isCurrent() && (o = "rendered"),
            (0, a.jsxs)(a.Fragment, {
              children: [
                E &&
                  !1 !== e.isActive &&
                  "inline" !== e.surface &&
                  "side-panel" !== e.surface &&
                  (0, a.jsx)(O.O, { title: W?.status.documentRevoked ? "" : (W?.status.title ?? e.metadata?.title) }),
                "granola_document" === e.type &&
                  (0, a.jsx)(m.Ll, {
                    tracker: e.experience,
                    backend: W?.realtimeBackend,
                    realtimeSessionId: W?.realtimeSessionId,
                    documentType: e.type,
                  }),
                (0, a.jsx)(q.J, { host: e.host, pageId: e.pageId, documentType: e.type, status: o }),
                "granola_presentation" === e.type &&
                  "inline" !== e.surface &&
                  E &&
                  !1 !== e.isActive &&
                  "loading" !== o &&
                  (0, a.jsx)(t0.v, { pageId: e.pageId, renderer: el, failed: "failed" === o }),
                "granola_presentation" === e.type &&
                  e.host?.onDocumentCollaboratorsChange != null &&
                  e.metadata?.access.can_read === !0 &&
                  "rendered" === o &&
                  W?.status.phase === "ready" &&
                  null != W.realtime &&
                  E &&
                  !1 !== e.isActive &&
                  (0, a.jsx)(aP.s, {
                    pageId: e.pageId,
                    session: W.realtime,
                    onChange: e.host.onDocumentCollaboratorsChange,
                  }),
                "granola_workbook" !== e.type && eC(),
                (0, a.jsx)(z, {
                  connectionMetrics: "inline" === e.surface ? null : W?.connectionMetrics,
                  isVisible: E && !1 !== e.isActive,
                }),
                n,
              ],
            })
          )
        }
      if (e.viewOnly) return eS()
      if (W?.status.documentRevoked) {
        let t
        return (
          j[62] !== eb || j[63] !== e.onClose || j[64] !== e.panelTabId || j[65] !== e.surface
            ? ((t =
                (eb || (null != e.onClose && (null == e.surface || "route" === e.surface))) &&
                (0, a.jsx)(h.dl, {
                  actions: !1,
                  placement: "overlay",
                  controls: v.U,
                  onClose: e.onClose,
                  tabId: e.panelTabId,
                  title: "",
                })),
              (j[62] = eb),
              (j[63] = e.onClose),
              (j[64] = e.panelTabId),
              (j[65] = e.surface),
              (j[66] = t))
            : (t = j[66]),
          (0, a.jsxs)(a.Fragment, { children: [t, eS()] })
        )
      }
      let e_ = W ?? null,
        ek = "inline" === e.surface ? "editor" : "page"
      return (
        j[67] !== W ||
        j[68] !== en ||
        j[69] !== eb ||
        j[70] !== E ||
        j[71] !== eI ||
        j[72] !== em ||
        j[73] !== e ||
        j[74] !== ex ||
        j[75] !== eS ||
        j[76] !== ea ||
        j[77] !== T ||
        j[78] !== X
          ? ((k = (t) =>
              (0, a.jsx)(aY, {
                ...e,
                editorElement: D,
                contentFade: "granola_document" === e.type || "granola_workbook" === e.type,
                hideHeader: eb,
                renameEnabled: !ex && W?.rename != null,
                editorReady: ea?.key === en && ea?.isCurrent() === !0,
                getCurrentUpdate: W?.getCurrentUpdate ?? null,
                companionReady: W?.initialCrdtState != null,
                connecting: null == W || "ready" !== W.status.phase,
                getAdditionalUserContext: () => P.current?.(),
                title: null != W && (null != W.initialCrdtState || "" !== W.status.title) ? W.status.title : void 0,
                hasWriteAccess: !eI && W?.status.scope !== "read" && W?.status.scope !== "comment",
                canSchedule: !ex && !e.viewOnly && (0, aa.g_)(e.type),
                renderActions: (e, n, a, r, o) => t(e, r, o, a),
                presence: W?.realtime,
                saveStatus:
                  W?.engineSaveStatusSource != null
                    ? (0, a.jsx)(aS.g, { session: W.engineSaveStatusSource })
                    : null != W &&
                      null != W.initialCrdtState &&
                      "granola_presentation" === e.type &&
                      !eI &&
                      (0, a.jsx)(a_, {
                        visible: E,
                        status: W.status,
                        hasConnectedForEditing: W.hasConnectedForEditing,
                      }),
                supplementalActions: !1,
                children: (t) =>
                  (0, a.jsxs)("div", {
                    className: "relative min-h-0 flex-1",
                    children: [
                      (0, a.jsx)(m.cf, {
                        tracker: e.experience,
                        retryReady: X,
                        ready: ea?.key === en && ea?.isCurrent() === !0 && E && !1 !== e.isActive,
                      }),
                      E &&
                        !1 !== e.isActive &&
                        (0, a.jsx)(t2.Fh, {
                          pageId: e.pageId,
                          ready:
                            "granola_workbook" !== e.type &&
                            W?.isCurrent() === !0 &&
                            W.status.canEdit &&
                            ea?.key === en &&
                            ea?.isCurrent() === !0,
                        }),
                      ea?.key === en &&
                        ea?.isCurrent() &&
                        E &&
                        !1 !== e.isActive &&
                        (0, a.jsx)(af.J, { pageId: e.pageId }),
                      (0, a.jsx)(K, {
                        pageId: W?.status.pageId ?? e.pageId,
                        sequence: W?.status.canonicalSequence ?? null,
                        ready: () =>
                          W?.isCurrent() === !0 &&
                          null != W.initialCrdtState &&
                          ea?.key === en &&
                          ea?.isCurrent() === !0 &&
                          em === ea,
                        isVisible: "inline" !== e.surface && E && !1 !== e.isActive,
                      }),
                      eS(t),
                    ],
                  }),
              })),
            (j[67] = W),
            (j[68] = en),
            (j[69] = eb),
            (j[70] = E),
            (j[71] = eI),
            (j[72] = em),
            (j[73] = e),
            (j[74] = ex),
            (j[75] = eS),
            (j[76] = ea),
            (j[77] = T),
            (j[78] = X),
            (j[79] = k))
          : (k = j[79]),
        j[80] !== E ||
        j[81] !== e.metadata ||
        j[82] !== e.onOpenBack ||
        j[83] !== e.pageId ||
        j[84] !== ex ||
        j[85] !== e_ ||
        j[86] !== ek ||
        j[87] !== k
          ? ((A = (0, a.jsx)(ai, {
              isVisible: E,
              document: e_,
              editorElement: D,
              metadata: e.metadata,
              pageId: e.pageId,
              readOnly: ex,
              shortcutScope: ek,
              onOpenBack: e.onOpenBack,
              children: k,
            })),
            (j[80] = E),
            (j[81] = e.metadata),
            (j[82] = e.onOpenBack),
            (j[83] = e.pageId),
            (j[84] = ex),
            (j[85] = e_),
            (j[86] = ek),
            (j[87] = k),
            (j[88] = A))
          : (A = j[88]),
        A
      )
    }
    function aY(e) {
      let t,
        n,
        o,
        i,
        u,
        g,
        m,
        h,
        I,
        x,
        w,
        C,
        S,
        _,
        k,
        A,
        j = (0, r.c)(65),
        {
          children: T,
          toolbarLocation: R,
          pagesEnabled: E,
          editorElement: D,
          editorReady: P,
          title: M,
          hasWriteAccess: O,
          canSchedule: q,
          renderActions: U,
          saveStatus: N,
          supplementalActions: F,
          persistentActions: L,
          onToggleDashboardData: V,
          renameEnabled: K,
          contentFade: z,
          hideHeader: $,
          presence: H,
          companionReady: G,
          connecting: Y,
          getAdditionalUserContext: Z,
          getCurrentUpdate: Q,
          ...J
        } = e,
        X = void 0 !== $ && $,
        ee = void 0 !== Y && Y,
        et = (0, s.gh)(W.GD),
        en = (0, p.A)(),
        ea = J.type === y.K5,
        er = (0, d.useDeferredValue)(!0, (!ea || !J.recoverWorkspace) && void 0),
        eo = (0, s.Ul)(!!ea && "inline" !== J.surface && y.IN),
        ei = !1 !== J.isVisible,
        { inTitlebar: el, nativeKind: es, nativeOverlay: ed, titlebar: ec } = (0, aD.bJ)(J.type, R),
        eu = (0, aD.NY)(J, J.type),
        ep =
          null != (0, d.useContext)(t1.jV) &&
          "presentation" === es &&
          !el &&
          (null == J.surface || "route" === J.surface),
        eg = null != es,
        em = (0, d.useRef)(null),
        ef = D ?? em,
        [eh, ev] = (0, d.useState)(null),
        [eb, ey] = (0, d.useState)(!1),
        [eI, ex] = (0, d.useState)(!1),
        [ew, eC] = (0, d.useState)(!1),
        [eS, e_] = (0, d.useState)(!1),
        ek = (0, d.useRef)(null),
        eA = (0, d.useRef)(null),
        ej = (0, d.useRef)(null),
        eT = (0, s.Ul)(B.DO),
        eR = (0, s.Ul)(b.chatGptAuthenticatedUserId$),
        { isDriveBacked: eE } = (0, s._U)(B.jU, J.pageId),
        eD = J.space?.backing_type === "drive" || (0, ah.U)(J.metadata) || !0 === eE,
        eP = eD || !1 === eE,
        eM = eo && J.metadata?.access.can_write === !0,
        eO = (0, s.Ul)((!!(void 0 !== q && q) || !!eM) && t8.eK)
      j[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { name: "automations.cloud" }), (j[0] = t)) : (t = j[0])
      let eq = (0, s._U)(eO ? f.G : null, t),
        eU =
          eq?.isCapable === !0 &&
          null != eT &&
          eP &&
          !(0, t3.sD)(J.pageId) &&
          J.metadata?.access.can_read === !0 &&
          ei &&
          !1 !== J.isActive &&
          "inline" !== J.surface,
        [eN, eF] = (0, d.useState)(null),
        eL =
          eN?.accountId === eT &&
          eN.userId === eR &&
          eN.pageId === J.pageId &&
          eN.documentType === J.type &&
          ("automations" !== eN.view || eU) &&
          ("comments" === eN.view || "inspector" === eN.view
            ? J.metadata?.access.can_read !== !1
            : J.metadata?.access.can_read === !0),
        eV = eL && "comments" === eN.view,
        ez = eL && "automations" === eN.view,
        e$ = !ea && J.metadata?.access.can_share === !0
      null == eN || eL ? eN?.view !== "views" || e$ || eF({ ...eN, view: "versions" }) : eF(null)
      let eB = (e) => {
          null != eT && eF({ accountId: eT, userId: eR, pageId: J.pageId, documentType: J.type, view: e })
        },
        eH = aW(J.type) ? J.type : "unsupported",
        eW = ea ? "dashboard" : eH,
        eG = eL && "comments" !== eN.view && "inspector" !== eN.view && "automations" !== eN.view ? eN.view : null,
        eY = (0, d.useRef)(null)
      j[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (e) => eF((t) => (t?.view === e ? null : t))), (j[1] = n))
        : (n = j[1])
      let eZ = n
      j[2] !== eG ? ((o = () => eZ(eG)), (j[2] = eG), (j[3] = o)) : (o = j[3])
      let eQ = o,
        eJ = ea
          ? {
              onSelect: () => {
                ;((0, c.flushSync)(() => eB("versions")), eY.current?.focus())
              },
            }
          : (0, tW.L)({
              open: null != eG,
              canViewHistory: e$,
              fallbackView: "versions",
              onOpen: eB,
              onClose: eg ? eQ : void 0,
            }),
        eX = (e, t) => (t ? eB(e) : eZ(e)),
        e1 = (e) => eX("comments", e),
        e0 = (e) => eX("automations", e),
        e2 = () => e0(!ez),
        e3 = null
      eU && eM
        ? (e3 = (0, a.jsx)(tq, { pageId: J.pageId }))
        : eU && (e3 = (0, a.jsx)(tX.V, { pageId: J.pageId, "aria-expanded": ez, onClick: e2 }))
      let e4 =
          !1 !== J.isActive && !J.viewOnly && J.navigationTarget?.openComments ? J.navigationTarget.requestId : void 0,
        [e5, e6] = (0, d.useState)()
      null != e4 && e4 !== e5 && null != eT && J.metadata?.access.can_read === !0 && eg && (e6(e4), e1(!0))
      let e7 = (0, d.useId)(),
        e8 = (0, s._U)(aR.B, J.panelTabId)
      j[4] === Symbol.for("react.memo_cache_sentinel") ? ((i = { name: "chatgpt.quick-chat" }), (j[4] = i)) : (i = j[4])
      let { isCapable: e9 } = (0, s._U)(f.G, i),
        te = (e) => {
          "side-panel" === J.surface || "inline" === J.surface ? J.onOpenPage(e) : (0, ag.J1)(et, e)
        },
        tt = ei && (!X || null == eh || eb),
        tn = ea && z,
        ta = !el && "side-panel" === J.surface,
        tr = eg && !ed,
        to = X
          ? !el && tr && null == eh
          : ta && tt && (tr || "granola_document" === J.type || "unsupported" === J.type),
        ti = {
          inTitlebar: el,
          explorer: J.explorer,
          documentType: "unsupported" === J.type ? J.metadata?.document_type : J.type,
          onOpenPage: te,
          pageId: J.pageId,
          space: J.space,
          title: M ?? J.metadata?.title,
        },
        tl = ea && ei && !1 !== J.isActive,
        ts = (0, s._U)(tl && null != J.metadata ? eK.XG : null, {
          pageId: J.pageId,
          intent: J.metadata?.access.can_write || J.metadata?.access.can_comment ? "write" : "read",
        })
      ;(j[5] !== tl || j[6] !== ts || j[7] !== F
        ? ((u = F), (j[5] = tl), (j[6] = ts), (j[7] = F), (j[8] = u))
        : (u = j[8]),
        j[9] !== X
          ? ((g = X
              ? (e) => (
                  (ej.current = e),
                  () => {
                    ej.current === e && (ej.current = null)
                  }
                )
              : void 0),
            (j[9] = X),
            (j[10] = g))
          : (g = j[10]),
        j[11] !== X
          ? ((m = X
              ? (e) => {
                  let t = ej.current
                  t?.isConnected && (e.preventDefault(), t.focus())
                }
              : void 0),
            (j[11] = X),
            (j[12] = m))
          : (m = j[12]),
        j[13] !== eI || j[14] !== g || j[15] !== m
          ? ((h = { open: eI, onOpenChange: ex, triggerRef: g, onCloseAutoFocus: m }),
            (j[13] = eI),
            (j[14] = g),
            (j[15] = m),
            (j[16] = h))
          : (h = j[16]),
        j[17] !== ew || j[18] !== X
          ? ((I = X ? { open: ew, onOpenChange: eC, triggerRef: eA } : void 0), (j[17] = ew), (j[18] = X), (j[19] = I))
          : (I = j[19]),
        j[20] !== eS || j[21] !== X
          ? ((x = X
              ? {
                  open: eS,
                  onOpenChange: e_,
                  triggerRef: ek,
                  onCloseAutoFocus: (e) => {
                    ek.current?.isConnected && (e.preventDefault(), ek.current.focus())
                  },
                }
              : void 0),
            (j[20] = eS),
            (j[21] = X),
            (j[22] = x))
          : (x = j[22]))
      let td = {
          facepileInShareButton: (eg && X) || (ea && "inline" !== J.surface),
          disabled: J.metadata?.access.can_read !== !0 || !eP || (eD && !(0, ah.U)(J.metadata)),
          canShare: J.metadata?.access.can_share === !0,
          isOwner: J.metadata?.access.can_delete === !0,
          pageId: J.pageId,
          presence: ts ?? H,
          session: null,
          dialog: h,
          accessRequestDialog: I,
          editAccessDialog: x,
        },
        tc = (0, aV.i)(ei && "inline" !== J.surface ? J.pageId : null),
        tu = es ?? ("granola_whiteboard" === J.type ? "canvas" : "presentation"),
        tp = O ?? J.metadata?.access.can_write === !0,
        tg = E && "spreadsheet" === tu && tp,
        tm = { ...ti, alwaysShowTitle: !0, inTitlebar: !1, hierarchyMenu: !0, renameEnabled: K },
        tf = (e, t, n) => {
          let { accessRequestReview: r, requestEditAccess: o, onShare: i, people: l, shareButton: s } = e
          return (0, a.jsx)(n8.s, {
            ...t,
            toolbarLocation: R,
            groupDownloadWithPanels: eg,
            contentFade: z,
            navigation: E && 1 ? (0, a.jsx)(ar.V, { ...tm, title: t?.title ?? ti.title }) : void 0,
            downloadInMenu: "canvas" !== tu,
            titleActionsInBreadcrumb: tg,
            kind: tu,
            canWrite: tp,
            placement: void 0,
            onClose: eu,
            tabId: J.panelTabId,
            title: t?.title ?? M ?? J.metadata?.title ?? "",
            actions:
              (null == t || !eb) &&
              ((e, a) =>
                U?.(
                  i,
                  ef,
                  eJ,
                  {
                    file: null == n ? void 0 : { ...n, editorMenuItems: e },
                    navigation: tg ? tm : ti,
                    headerItems: a,
                    onOpenSchedules: eU ? e2 : void 0,
                  },
                  null == t ? ey : void 0,
                )),
            controls: {
              ...v.U,
              ...t?.controls,
              navigationControl:
                tc && (null == t || !tt)
                  ? (0, a.jsxs)(a.Fragment, { children: [t?.controls.navigationControl, tc] })
                  : t?.controls.navigationControl,
              supplementalActions: (0, a.jsxs)(a.Fragment, {
                children: [
                  o,
                  t?.controls.supplementalActions,
                  r,
                  eg && null != i && "presentation" === tu && (0, a.jsx)(ad.t, { pageId: J.pageId }),
                ],
              }),
            },
            leadingActions: t?.leadingActions,
            saveStatus: N,
            scheduleControl: "canvas" !== tu || (eb && null != t) ? null : t?.controls.schedulesControl,
            headerActions: [...(t?.headerActions ?? []), { id: "realtime", content: eb ? null : F, hidePriority: 0 }],
            onShare: i,
            shareControl:
              null == i
                ? l
                : (0, a.jsx)(aw.M, { ref: td.dialog?.triggerRef, onClick: i, people: l, button: eg ? s : void 0 }),
          })
        },
        th = eg && void 0 !== P && P,
        tv = ei && null != eG,
        tb = {
          documentType: J.type,
          canViewEdits: !1,
          canViewHistory: e$,
          pageId: J.pageId,
          view: eG ?? "versions",
          versionRegionRef: eY,
          onViewChange: e$ ? eB : void 0,
          onClose: eQ,
          versions: (0, a.jsx)(az, {
            pageId: J.pageId,
            documentType: eW,
            canRestoreDashboard: ea && !1 !== J.isActive && !J.viewOnly && J.metadata?.access.can_write === !0,
            getCurrentUpdate: void 0 === Q ? null : Q,
            showHeader: !1,
            onClose: eQ,
          }),
        },
        ty =
          "function" == typeof T
            ? T({
                renderArtifactHeader: X
                  ? (e, t) =>
                      (0, a.jsx)("div", {
                        ref: !1 !== e.controls.initialLayoutReady ? ev : void 0,
                        style: ep ? { minHeight: "var(--viewer-header-height)" } : void 0,
                        className: (0, l.A)(
                          el && ed ? "h-[var(--app-shell-scroll-header-height,0px)]" : !ep && "contents",
                          "inline" === J.surface && eb && "invisible",
                        ),
                        children:
                          (!el || !tt) && (0, a.jsx)(aK.l, { ...td, renderDialog: !1, children: (n) => tf(n, e, t) }),
                      })
                  : void 0,
                renderLayout:
                  X && "inline" !== J.surface
                    ? (e) => {
                        let { header: t, headerPlacement: n, content: r } = e
                        return (0, a.jsxs)(a.Fragment, {
                          children: [
                            null != t &&
                              (0, a.jsx)(aL.Ix, {
                                surface: J.surface,
                                toolbarLocation: R,
                                overlay: "overlay" === n,
                                separator: !1,
                                children: (0, a.jsx)("div", {
                                  className: (0, l.A)("contents", eb && "invisible"),
                                  children: t,
                                }),
                              }),
                            (0, a.jsx)(t7.w, { explorer: J.explorer, renameEnabled: K, children: r }),
                          ],
                        })
                      }
                    : void 0,
                activityPanel:
                  th && tv
                    ? {
                        id: "space-activity",
                        title: en.formatMessage(tG.J.title, { documentType: J.type }),
                        placement: "floating",
                        visibleWhenReadOnly: !0,
                        snapshotScope: "shell",
                        render: () => (0, a.jsx)(am.O, { ...tb }),
                        open: !0,
                        onOpenChange: (e) => eX(eG, e),
                      }
                    : void 0,
                inspectorPanel:
                  eg && null != eT
                    ? { open: eL && "inspector" === eN.view, onOpenChange: (e) => eX("inspector", e) }
                    : void 0,
                commentsSidebarOpen: eV,
                onCommentsSidebarOpenChange: e1,
                schedulesSidebarOpen: eU ? ez : void 0,
                onSchedulesSidebarOpenChange: e0,
              })
            : T,
        tI = tt && !el && (tn || (ta && !to)) ? aD.K4 : "[--page-header-clearance:0px]",
        tx = to && "pt-[var(--viewer-header-height)]"
      ;(j[23] !== tI || j[24] !== tx
        ? ((w = (0, l.A)("relative flex min-h-0 min-w-0 flex-1 flex-col", tI, tx)),
          (j[23] = tI),
          (j[24] = tx),
          (j[25] = w))
        : (w = j[25]),
        j[26] !== eT ||
        j[27] !== eW ||
        j[28] !== G ||
        j[29] !== e7 ||
        j[30] !== ea ||
        j[31] !== eo ||
        j[32] !== Z ||
        j[33] !== e8 ||
        j[34] !== ei ||
        j[35] !== eP ||
        j[36] !== J.isActive ||
        j[37] !== J.metadata?.access.can_read ||
        j[38] !== J.metadata?.access.can_write ||
        j[39] !== J.metadata?.title ||
        j[40] !== J.pageId ||
        j[41] !== J.surface ||
        j[42] !== e9 ||
        j[43] !== M
          ? ((C =
              ei &&
              "unsupported" !== eW &&
              (!ea || (eo && !1 !== J.isActive)) &&
              "inline" !== J.surface &&
              ("side-panel" !== J.surface || (J.isActive && e8)) &&
              (0, a.jsx)(aT.h, {
                accountId: eT,
                disableSubmit: ea ? J.metadata?.access.can_write !== !0 : !G,
                documentType: eW,
                getAdditionalUserContext: Z,
                enabled: e9 && eP && J.metadata?.access.can_read === !0,
                pageId: J.pageId,
                sourceId: e7,
                title: M ?? J.metadata?.title,
              })),
            (j[26] = eT),
            (j[27] = eW),
            (j[28] = G),
            (j[29] = e7),
            (j[30] = ea),
            (j[31] = eo),
            (j[32] = Z),
            (j[33] = e8),
            (j[34] = ei),
            (j[35] = eP),
            (j[36] = J.isActive),
            (j[37] = J.metadata?.access.can_read),
            (j[38] = J.metadata?.access.can_write),
            (j[39] = J.metadata?.title),
            (j[40] = J.pageId),
            (j[41] = J.surface),
            (j[42] = e9),
            (j[43] = M),
            (j[44] = C))
          : (C = j[44]))
      let tw =
        ei &&
        er &&
        (0, a.jsx)(aK.l, {
          ...td,
          children: (e) => {
            if (X && "inline" !== J.surface)
              return tt
                ? (0, a.jsx)(aL.Ix, {
                    surface: J.surface,
                    toolbarLocation: R,
                    overlay: !0,
                    separator: !1,
                    children: (0, a.jsx)("div", { className: "contents", children: tf(e) }),
                  })
                : null
            let { controls: t, onShare: n, people: r, requestEditAccess: o } = e
            return "inline" === J.surface
              ? (0, a.jsx)(ax.a, {
                  pageId: J.pageId,
                  title: M ?? J.metadata?.title ?? "",
                  symbol: J.metadata?.symbol,
                  documentType: J.metadata?.document_type,
                  navigation: (0, a.jsx)(ar.V, {
                    explorer: J.explorer,
                    documentType: "unsupported" === J.type ? J.metadata?.document_type : J.type,
                    pageId: J.pageId,
                    title: M ?? J.metadata?.title,
                    onOpenPage: te,
                    space: J.space,
                  }),
                  people: r,
                  overflow: (0, a.jsxs)(a.Fragment, { children: [o, U?.(n, ef, eJ), L, t, F] }),
                  onSelect: J.onSelectInlineTitle,
                  onExpand: () => te(J.pageId),
                })
              : (0, a.jsx)(aL.bJ, {
                  toolbarLocation: R,
                  projectChat: tc,
                  requestEditAccess: o,
                  surface: J.surface,
                  tabId: J.panelTabId,
                  onClose: eu,
                  contentFade: z,
                  separator: !tn,
                  overlay: !!tn || void 0,
                  titleActions:
                    ea && J.metadata?.access.can_read
                      ? (0, a.jsx)(tz, {
                          onToggleData: V,
                          editorElement: ef,
                          isVisible: !1 !== J.isActive,
                          navigation: ti,
                          metadata: J.metadata,
                          onShare: n,
                          activityAction: eJ,
                        })
                      : void 0,
                  navigation: (0, a.jsx)(ar.V, { ...ti, hierarchyMenu: E, renameEnabled: K }),
                  actions: U?.(n, ef, eJ),
                  actionsGrouped: ea,
                  saveStatus: N,
                  people: r,
                  automations: e3,
                  supplementalActions: u,
                  persistentActions: L,
                  sharing: t,
                })
          },
        })
      ;(j[45] !== ee || j[46] !== ei || j[47] !== J.pageId
        ? ((S = (0, a.jsx)(tJ, { pageId: J.pageId, connecting: ee, isVisible: ei })),
          (j[45] = ee),
          (j[46] = ei),
          (j[47] = J.pageId),
          (j[48] = S))
        : (S = j[48]),
        j[49] !== ty || j[50] !== X || j[51] !== J.explorer || j[52] !== K
          ? ((_ = X ? ty : (0, a.jsx)(t7.w, { explorer: J.explorer, renameEnabled: K, children: ty })),
            (j[49] = ty),
            (j[50] = X),
            (j[51] = J.explorer),
            (j[52] = K),
            (j[53] = _))
          : (_ = j[53]),
        j[54] !== w || j[55] !== C || j[56] !== tw || j[57] !== S || j[58] !== _
          ? ((k = (0, a.jsxs)("div", { className: w, children: [C, tw, S, _] })),
            (j[54] = w),
            (j[55] = C),
            (j[56] = tw),
            (j[57] = S),
            (j[58] = _),
            (j[59] = k))
          : (k = j[59]))
      let tC = k,
        tS =
          !th &&
          ei &&
          J.metadata?.access.can_read &&
          (0, a.jsx)(
            am.D,
            { ...tb, headerOverlay: ed && "inline" !== J.surface, open: tv, overlay: eg },
            JSON.stringify([eT, eR, J.pageId, J.type]),
          )
      return (
        j[60] !== ef || j[61] !== tC || j[62] !== tS || j[63] !== ec
          ? ((A = (0, a.jsxs)("section", {
              ref: ef,
              className: "@container/page-activity relative flex h-full min-h-0 overflow-hidden",
              children: [ec, tC, tS],
            })),
            (j[60] = ef),
            (j[61] = tC),
            (j[62] = tS),
            (j[63] = ec),
            (j[64] = A))
          : (A = j[64]),
        A
      )
    }
  },
  CtBI(e, t, n) {
    n.d(t, { Bq: () => A, j_: () => k, Je: () => _, Kf: () => S })
    var a = n("YnZ3"),
      r = n("G4E3"),
      o = n("H5Qk"),
      i = n("TwV4"),
      l = n("CzGX"),
      s = n("WNpX"),
      d = n("mn9l"),
      c = n("mDXq"),
      u = n("ASxG"),
      p = n("HRo6"),
      g = n("hhGb")
    class m extends c.ud {
      proseMirrorNodeName() {
        return g.Nv
      }
      unistNodeName() {
        return "link"
      }
      unistToProseMirrorTest(e) {
        return (
          "link" === e.type &&
          !e.title &&
          null != (0, g.mj)(e.url) &&
          1 === e.children.length &&
          "text" === e.children[0].type &&
          !!e.children[0].value
        )
      }
      proseMirrorNodeSpec() {
        return {
          inline: !0,
          group: "inline",
          atom: !0,
          selectable: !1,
          attrs: {
            date: { validate: (e) => u.YjP().refine(g.NV).parse(e) },
            label: { validate: (e) => u.YjP().min(1).parse(e) },
          },
          leafText: (e) => String(e.attrs.label),
          toDOM: (e) =>
            (0, p._)({
              dataAttributes: { "data-page-date-mention": String(e.attrs.date) },
              text: String(e.attrs.label),
            }),
          parseDOM: [
            {
              tag: "span[data-page-date-mention]",
              getAttrs: (e) => {
                let t = e.getAttribute("data-page-date-mention") ?? "",
                  n = e.textContent
                return !!(n && (0, g.NV)(t)) && { date: t, label: n }
              },
            },
          ],
        }
      }
      unistNodeToProseMirrorNodes({ node: e, schema: t, attrs: n }) {
        return t.nodes[g.Nv].create({ ...n, date: (0, g.mj)(e.url), label: e.children[0].value })
      }
      proseMirrorNodeToUnistNodes(e) {
        return [
          { type: "link", url: (0, g.Hl)(String(e.attrs.date)), children: [{ type: "text", value: e.attrs.label }] },
        ]
      }
    }
    var f = n("aVzC"),
      h = n("vY5b"),
      v = n("fEVS")
    let b = "pageTaskMention"
    class y extends c.ud {
      proseMirrorNodeName() {
        return b
      }
      unistNodeName() {
        return "link"
      }
      unistToProseMirrorTest(e) {
        let t = "link" !== e.type || e.title ? null : (0, v.UR)(e.url)
        return t?.source === "page" && null == t.threadId
      }
      proseMirrorNodeSpec() {
        return {
          inline: !0,
          group: "inline",
          atom: !0,
          selectable: !0,
          attrs: {
            mainChat: { default: void 0, validate: (e) => v.Kq.shape.mainChat.parse(e) },
            source: { default: void 0, validate: (e) => v.Kq.shape.source.parse(e) },
            id: { validate: (e) => v.Kq.shape.id.parse(e) },
            owner: { validate: (e) => v.Kq.shape.owner.parse(e) },
            ownerName: { default: void 0, validate: (e) => v.Kq.shape.ownerName.parse(e) },
            orbit: { default: void 0, validate: (e) => v.Kq.shape.orbit.parse(e) },
          },
          leafText: (e) => (0, v.R9)(v.Kq.parse(e.attrs)),
          toDOM: (e) => [
            "span",
            { "data-page-task-mention": (0, v.P)(v.Kq.parse(e.attrs)), contenteditable: "false" },
            (0, v.R9)(v.Kq.parse(e.attrs)),
          ],
          parseDOM: [
            {
              tag: "span[data-page-task-mention]",
              getAttrs: (e) => {
                let t = (0, v.UR)(e.getAttribute("data-page-task-mention") ?? "")
                return t?.source === "page" && null == t.threadId && t
              },
            },
          ],
        }
      }
      unistNodeToProseMirrorNodes({ node: e, schema: t }) {
        let n = (0, v.UR)(e.url)
        return null == n ? null : t.nodes[b].create(n)
      }
      proseMirrorNodeToUnistNodes(e) {
        return [
          {
            type: "link",
            url: (0, v.P)(v.Kq.parse(e.attrs)),
            children: [{ type: "text", value: (0, v.R9)(v.Kq.parse(e.attrs)) }],
          },
        ]
      }
    }
    var I = n("bQfp"),
      x = n("jOAm")
    let w = new WeakMap(),
      C = new WeakMap()
    function S(e, t = !1) {
      return (t ? C : w).get(e)
    }
    function _(e, t = !1) {
      let n = t ? C : w,
        a = n.get(e)
      return (null == a && ((a = k(e, t)), n.set(e, a)), a)
    }
    function k(e, t = !1) {
      let n = [
          (0, f.L)((t) =>
            e((0, o.zR)({ id: "pages.personMention.assignedTo", defaultMessage: "Assigned to {name}" }), { name: t }),
          ),
          new y(),
          new m(),
          ...(0, h._3)(),
        ],
        i = ["text", ...n.map((e) => e.proseMirrorNodeName())]
      t && i.push(s.$m)
      let c = `(${i.join(" | ")})*`
      return new a.p(
        [
          ...n,
          ...(0, I.v3)(
            e,
            t ? { importPageDilDocument: l.l, pageMentionFromLink: h.Q1, pageMentionToLink: h.vh } : void 0,
          ),
        ],
        (e, n) => {
          let a = t ? ((0, d.aR)(e, n) ?? (0, s.bn)(e, n)) : n
          return "paragraph" === e
            ? (0, x.Wz)(e, { ...a, attrs: { ...a.attrs, sectionBreakLevel: { default: null } } })
            : (0, x.Wz)(e, "heading" === e ? { ...a, content: c } : a)
        },
        { maxEntries: 32, maxSourceCharacters: 2e6 },
        (e, n) => {
          let a = t ? (0, s.ai)(e, n) : n,
            o = a.toDOM
          return "link" !== e || null == o
            ? a
            : {
                ...a,
                toDOM(e, t) {
                  let n = o(e, t)
                  return Array.isArray(n) &&
                    "a" === n[0] &&
                    "string" == typeof e.attrs.href &&
                    e.attrs.title === e.attrs.href &&
                    (0, r.I0)(e.attrs.href)?.kind === "page"
                    ? ["a", n[1], ["span", { title: "" }, 0]]
                    : n
                },
              }
        },
      )
    }
    function A(e) {
      return [(0, i.T7)(e)]
    }
  },
  qZzS(e, t, n) {
    var a = n("rPIX"),
      r = n("grIB"),
      o = n("qPPq"),
      i = n("tSEg")
    function l(e) {
      let t = e.get(a.Px)
      return e.value.persistentWorkspace?.key === "/space" && t?.kind === "chatgpt" && null != t.page
        ? null
        : (0, i.n1)(e.value)
    }
    n.d(
      t,
      {},
      {
        X: async function (e, { accountId: t, pageId: n }, i) {
          i?.throwIfAborted()
          let s = l(e),
            d = (e) => !0,
            c = null == s
          if (c) {
            let r = e.get(a.Px),
              i = r?.kind === "codex" ? r : r?.page,
              l = (e) => (r?.kind === "codex" ? e(a.rp)?.clientThreadId : e(a.Mg)?.conversationId),
              c = l(e.get)
            if (
              null == i ||
              r?.disableSubmit ||
              i.pageId !== n ||
              i.accountId !== t ||
              (r?.kind === "codex" && e.get(a.rp)?.sourceId !== i.sourceId) ||
              null == c
            )
              throw new o.cS("unavailable")
            ;((s = `page:${i.sourceId}`),
              (d = (e) => {
                let o = e(a.Px),
                  s = o?.kind === "codex" ? o : o?.page
                return (
                  null != o &&
                  o.kind === r?.kind &&
                  !o.disableSubmit &&
                  s?.sourceId === i.sourceId &&
                  s.pageId === n &&
                  s.accountId === t &&
                  l(e) === c &&
                  e(a.kY)
                )
              }),
              (0, a.GR)(e))
          }
          if (null == s) throw new o.cS("unavailable")
          let u = s,
            p = e.get(r.B, u)
          if (null == p && (c || null != i)) {
            let t, n
            try {
              ;(await new Promise((a) => {
                let o = () => a()
                ;(i?.addEventListener("abort", o, { once: !0 }),
                  (n = () => i?.removeEventListener("abort", o)),
                  (t = e.watch(({ get: e }) => {
                    ;((p = p ?? e(r.B, u)), (i?.aborted || !d(e) || null != p) && a())
                  })))
              }),
                i?.throwIfAborted())
            } finally {
              ;(t?.(), n?.())
            }
          }
          let g = () => d(e.get) && e.get(r.B, u) === p
          if (null == p || !g()) throw new o.cS("unavailable")
          return { submit: p.submit, threadId: p.threadId, isCurrent: g }
        },
        e: l,
      },
    )
  },
  md7R(e, t, n) {
    var a = n("SZCv"),
      r = n.n(a),
      o = n("fo2r"),
      i = n("meUz"),
      l = n("hyoK"),
      s = n("SaGE"),
      d = n("Kktf"),
      c = n("rPIX"),
      u = n("OWtl"),
      p = n("tSEg"),
      g = n("nf3G"),
      m = n("V3rO")
    n("G5p6")
    var f = n("uqiN"),
      h = n("ksX9"),
      v = n("hlkZ")
    let b = (0, o.bD)(u.u, (e) => new Map()),
      y = ({ accountId: e, pageId: t }) => ["page-artifact-comment", e, t],
      I = (0, o.A4)(
        u.u,
        (e) => new Set(),
        (e, { scope: t, set: n }) => {
          let a = t.queryClient.getMutationCache(),
            r = () => {
              n(
                new Set(
                  a.findAll({ mutationKey: y(e), exact: !0, status: "pending" }).flatMap((e) => {
                    let t = e.meta?.commentThreadId
                    return "string" == typeof t ? [t] : []
                  }),
                ),
              )
            }
          return (r(), a.subscribe(r))
        },
        { isEqual: r() },
      ),
      x = (0, o.i1)(
        p.GD,
        ({ accountId: e, pageId: t }, { get: n, scope: a }) => {
          let r = new Set()
          if (null == e || n(v.DO) !== e) return r
          for (let a of n(I, { accountId: e, pageId: t })) r.add(a)
          let o = (e, a) => {
            for (let o of n(s.l, { pageId: t, hostId: a, threadId: (0, i.JXB)(e) })) r.add(o)
          }
          for (let [a, o] of n(b, { accountId: e, pageId: t })) {
            let e = n(m.ic, (0, i.L$F)(o.threadId) ? o.threadId : (0, i.JXB)(o.threadId))
            if (null == e) continue
            let c = { pageId: t, hostId: o.hostId, threadId: e }
            n(s.l, c).has(a) && (r.add(a), n(d.fl, e) || n(l.Ct, { hostId: o.hostId, threadId: e }))
          }
          let u = "chatgpt-thread" === a.value.routeKind ? a.value.conversationId : n(m.dY)
          null != u && o(u, n(g.threadHostId$))
          let p = n(c.Px),
            y = p?.kind === "codex" ? p : p?.page
          if (y?.pageId !== t || y.accountId !== e) return r
          if (p?.kind === "codex") {
            let t = n(c.rp)
            if (t?.sourceId !== y.sourceId || t.accountId !== e) return r
            for (let e of n(h.zU)) o(e, "local")
            let { selection: a } = n(f.BP, { accountId: e, sourceId: y.sourceId })
            null != a && o(a.conversationId, "local")
          } else {
            let e = n(c.Mg)
            null != e && o(e.conversationId, "local")
          }
          return r
        },
        { isEqual: r() },
      )
    n.d(t, {}, { U5: y, o5: x, xL: b })
  },
  BYRk(e, t, n) {
    n.d(t, { V: () => G })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("yi0u"),
      i = n("SZCv"),
      l = n.n(i),
      s = n("fo2r"),
      d = n("AApV"),
      c = n("NRR1"),
      u = n("xPhM"),
      p = n("iZMW"),
      g = n("SHeu"),
      m = n("tL3W"),
      f = n("on57"),
      h = n("Uokk"),
      v = n("eo4i"),
      b = n("w5Un")
    let y = new Set()
    function I(e) {
      let t,
        n,
        o,
        i,
        l,
        s,
        c,
        u,
        p,
        h,
        I,
        C,
        R,
        E,
        D,
        P,
        M,
        O,
        q,
        U,
        N,
        F,
        L,
        V,
        K = (0, r.c)(82),
        {
          ref: z,
          threads: $,
          selectedThreadId: B,
          target: H,
          embedded: W,
          labels: G,
          testId: Y,
          renderThread: Z,
          getSearchableText: Q,
          onClose: J,
          onDeselectThread: X,
          emptyDescription: ee,
          emptyAction: et,
        } = e,
        en = void 0 !== W && W,
        ea = (0, d.useContext)(g.d),
        er = ea ?? H,
        eo = (0, d.useRef)(null),
        ei = (0, d.useRef)(null),
        el = (0, d.useRef)(null),
        es = (0, d.useId)(),
        ed = er?.requestId
      K[0] !== ed ? ((t = { requestId: ed, query: "" }), (K[0] = ed), (K[1] = t)) : (t = K[1])
      let [ec, eu] = (0, d.useState)(t),
        ep = ec.requestId === er?.requestId ? ec.query : ""
      K[2] !== ep ? ((n = ep.trim()), (K[2] = ep), (K[3] = n)) : (n = K[3])
      let eg = "" !== n
      K[4] !== er?.requestId
        ? ((o = (e) => {
            ;(eu({ requestId: er?.requestId, query: e }), eo.current?.scrollTo({ top: 0, behavior: "instant" }))
          }),
          (K[4] = er?.requestId),
          (K[5] = o))
        : (o = K[5])
      let em = o
      K[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = { requestId: void 0, expanded: !1 }), (K[6] = i))
        : (i = K[6])
      let [ef, eh] = (0, d.useState)(i)
      K[7] !== ef.expanded || K[8] !== ef.requestId || K[9] !== er?.requestId || K[10] !== er?.threadId || K[11] !== $
        ? ((l =
            ef.requestId === er?.requestId
              ? ef.expanded
              : $.some((e) => e.threadId === er?.threadId && "resolved" === e.status)),
          (K[7] = ef.expanded),
          (K[8] = ef.requestId),
          (K[9] = er?.requestId),
          (K[10] = er?.threadId),
          (K[11] = $),
          (K[12] = l))
        : (l = K[12])
      let ev = l
      K[13] !== er?.requestId
        ? ((s = (e) => {
            eh({ requestId: er?.requestId, expanded: e })
          }),
          (K[13] = er?.requestId),
          (K[14] = s))
        : (s = K[14])
      let eb = s,
        [ey, eI] = (0, d.useState)(null)
      K[15] === Symbol.for("react.memo_cache_sentinel") ? ((c = new WeakSet()), (K[15] = c)) : (c = K[15])
      let ex = (0, d.useRef)(c),
        ew = (0, d.useRef)(S)
      ;(K[16] !== ea?.threadId || K[17] !== X || K[18] !== B
        ? ((u = () => {
            ew.current = (e, t) => {
              B !== t || ea?.threadId === t || ex.current.has(e) || X()
            }
          }),
          (K[16] = ea?.threadId),
          (K[17] = X),
          (K[18] = B),
          (K[19] = u))
        : (u = K[19]),
        K[20] !== ea || K[21] !== X || K[22] !== B
          ? ((p = [B, X, ea]), (K[20] = ea), (K[21] = X), (K[22] = B), (K[23] = p))
          : (p = K[23]),
        (0, d.useLayoutEffect)(u, p),
        K[24] !== B
          ? ((h = () => {
              if (null == B) return
              let e = !0,
                t = (t) => {
                  setTimeout(() => {
                    e && ew.current(t, B)
                  }, 0)
                }
              return (
                document.addEventListener("click", t, !0),
                () => {
                  ;((e = !1), document.removeEventListener("click", t, !0))
                }
              )
            }),
            (K[24] = B),
            (K[25] = h))
          : (h = K[25]))
      let eC = er?.requestId
      ;(K[26] !== ey || K[27] !== B || K[28] !== eC
        ? ((I = [B, ey, eC]), (K[26] = ey), (K[27] = B), (K[28] = eC), (K[29] = I))
        : (I = K[29]),
        (0, d.useEffect)(h, I),
        K[30] === Symbol.for("react.memo_cache_sentinel") ? ((C = new Map()), (K[30] = C)) : (C = K[30]))
      let eS = (0, d.useRef)(C)
      ;(K[31] !== em || K[32] !== ep || K[33] !== eb || K[34] !== $
        ? ((R = () => ({
            focusThread(e) {
              let t = $.find((t) => t.threadId === e)
              null != t && ("" !== ep && em(""), "resolved" === t.status && eb(!0), eI({ threadId: e }))
            },
          })),
          (K[31] = em),
          (K[32] = ep),
          (K[33] = eb),
          (K[34] = $),
          (K[35] = R))
        : (R = K[35]),
        (0, d.useImperativeHandle)(z, R),
        K[36] !== ey
          ? ((E = () => {
              if (null == ey) return
              let e = eo.current,
                t = eS.current.get(ey.threadId)
              if (null == e || null == t || (t.focus({ preventScroll: !0 }), 0 === e.offsetHeight)) return
              let n = e.getBoundingClientRect(),
                a = n.height / e.offsetHeight,
                r = parseFloat(getComputedStyle(e).scrollPaddingTop) || 0
              e.scrollTo({
                top: e.scrollTop + (t.getBoundingClientRect().top - n.top) / a - e.clientTop - r,
                behavior: "instant",
              })
            }),
            (D = [ey]),
            (K[36] = ey),
            (K[37] = E),
            (K[38] = D))
          : ((E = K[37]), (D = K[38])),
        (0, d.useLayoutEffect)(E, D))
      let e_ = $.filter(w).sort(x),
        ek = j(ep.trim()),
        eA = (e) => j(e).includes(ek),
        ej = { rows: [] },
        eT = { rows: [] },
        eR = 0,
        eE = -1
      for (let e of e_) {
        let t = "resolved" !== e.status || (eg && _(e)) ? ej : eT,
          n = eg ? new Set() : null
        if (null != n)
          for (let t of e.comments)
            !t.isDeleted && (eA(Q?.(t.text) ?? t.text) || eA(t.author.displayName)) && n.add(t.id)
        let a = null == n || n.size > 0
        ;(t.rows.push({ thread: e, matchingCommentIds: n ?? y, matched: a, previousThread: a ? t.lastMatch : void 0 }),
          a && ((t.lastMatch = e), e.threadId === B && (eE = eR), eR++))
      }
      let eD = er?.threadId,
        eP = er?.messageId,
        eM = er?.requestId,
        eO = null != ea
      ;(K[39] !== B || K[40] !== eO || K[41] !== eP || K[42] !== eM || K[43] !== eD
        ? ((P = () => {
            let e = eo.current,
              t = ei.current
            if (null == e || null == t) return
            let n = () => {
              if (eD !== B || null == eP || null == eM || (!eO && el.current === eM)) return !1
              let n = t.querySelector(`[data-comment-id="${CSS.escape(eP)}"]`)
              if (null == n) return !1
              if ((T(e, n.querySelector("[data-page-find-match][data-active]") ?? n), eO)) return !0
              let a = n.querySelector("[data-page-comment-message-id]") ?? n
              return (a.focus({ preventScroll: !0 }), a.ownerDocument.activeElement === a && (el.current = eM), !0)
            }
            n() || T(e, t.querySelector("[data-comment-reply-composer]:focus-within") ?? t)
            let a = () => {
                let n = t.querySelector("[data-comment-reply-composer]:focus-within")
                null != n && T(e, n)
              },
              r = new ResizeObserver(() => {
                ;(n(), a())
              })
            return (
              r.observe(t),
              r.observe(e),
              t.addEventListener("focusin", a),
              () => {
                ;(r.disconnect(), t.removeEventListener("focusin", a))
              }
            )
          }),
          (K[39] = B),
          (K[40] = eO),
          (K[41] = eP),
          (K[42] = eM),
          (K[43] = eD),
          (K[44] = P))
        : (P = K[44]),
        K[45] !== ev || K[46] !== B || K[47] !== eE || K[48] !== eO || K[49] !== eP || K[50] !== eM || K[51] !== eD
          ? ((M = [B, eE, ev, eD, eP, eM, eO]),
            (K[45] = ev),
            (K[46] = B),
            (K[47] = eE),
            (K[48] = eO),
            (K[49] = eP),
            (K[50] = eM),
            (K[51] = eD),
            (K[52] = M))
          : (M = K[52]),
        (0, d.useLayoutEffect)(P, M))
      let eq = m.Y
      ;(K[53] !== em || K[54] !== ep
        ? ((O = { query: ep, onChange: em }), (K[53] = em), (K[54] = ep), (K[55] = O))
        : (O = K[55]),
        K[56] !== G.close || K[57] !== G.heading || K[58] !== J || K[59] !== O
          ? ((q = (0, a.jsx)(b.$t, { title: G.heading, closeLabel: G.close, onHideComments: J, search: O })),
            (K[56] = G.close),
            (K[57] = G.heading),
            (K[58] = J),
            (K[59] = O),
            (K[60] = q))
          : (q = K[60]))
      let eU = eR > 0 ? "pt-2" : "pt-4"
      K[61] !== eU
        ? ((U = (0, f.A)("min-h-0 flex-1 overflow-y-auto px-2 pb-2", eU)), (K[61] = eU), (K[62] = U))
        : (U = K[62])
      let eN = [...ej.rows, ...eT.rows].flatMap((e) => {
        let { thread: t, matchingCommentIds: n, matched: r, previousThread: o } = e,
          i = o?.threadId,
          l = t.threadId === B,
          s = "resolved" === t.status
        return [
          e === eT.rows[0] &&
            (0, a.jsx)(
              "div",
              {
                hidden: eg,
                className: "mt-3 border-t border-default pt-2",
                children: (0, a.jsx)(v.U, {
                  "aria-controls": eT.rows
                    .map((e) => {
                      let { thread: t } = e
                      return `${es}-${t.threadId}`
                    })
                    .join(" "),
                  label: G.resolved,
                  expanded: ev,
                  onExpandedChange: eb,
                }),
              },
              "resolved-control",
            ),
          (0, a.jsxs)(
            "div",
            {
              id: `${es}-${t.threadId}`,
              ref: (e) => {
                null == e ? eS.current.delete(t.threadId) : eS.current.set(t.threadId, e)
              },
              tabIndex: -1,
              className: (0, f.A)(s && (null != i || !eg) && "mt-1.5"),
              hidden: !r || (s && !eg && !ev),
              children: [
                null != i && (0, a.jsx)(m.k, { adjacentToSelected: l || i === B }),
                r && _(t) && (null == o || k(o) !== k(t)) && (0, a.jsx)(A, { thread: t }),
                (0, a.jsx)("div", {
                  ref: l ? ei : void 0,
                  onClickCapture: (e) => {
                    l && ex.current.add(e.nativeEvent)
                  },
                  children: Z(t, { searchQuery: ep, matchingCommentIds: n }),
                }),
              ],
            },
            `thread-${t.threadId}`,
          ),
        ]
      })
      return (
        K[63] !== eN
          ? ((N = (0, a.jsx)("div", { className: "flex flex-col", children: eN })), (K[63] = eN), (K[64] = N))
          : (N = K[64]),
        K[65] !== et || K[66] !== ee || K[67] !== eR || K[68] !== eg
          ? ((F = 0 === eR && (0, a.jsx)(b.Wv, { searching: eg, emptyDescription: ee, action: et })),
            (K[65] = et),
            (K[66] = ee),
            (K[67] = eR),
            (K[68] = eg),
            (K[69] = F))
          : (F = K[69]),
        K[70] !== U || K[71] !== N || K[72] !== F
          ? ((L = (0, a.jsxs)("div", { ref: eo, "data-comments-sidebar-scroll": !0, className: U, children: [N, F] })),
            (K[70] = U),
            (K[71] = N),
            (K[72] = F),
            (K[73] = L))
          : (L = K[73]),
        K[74] !== eq || K[75] !== en || K[76] !== G || K[77] !== J || K[78] !== q || K[79] !== L || K[80] !== Y
          ? ((V = (0, a.jsx)(eq, { labels: G, embedded: en, testId: Y, onClose: J, header: q, children: L })),
            (K[74] = eq),
            (K[75] = en),
            (K[76] = G),
            (K[77] = J),
            (K[78] = q),
            (K[79] = L),
            (K[80] = Y),
            (K[81] = V))
          : (V = K[81]),
        V
      )
    }
    function x(e, t) {
      return k(e) - k(t) || Date.parse(t.comments[0]?.createdAt ?? "") - Date.parse(e.comments[0]?.createdAt ?? "")
    }
    function w(e) {
      return e.comments.some(C)
    }
    function C(e) {
      return !e.isDeleted
    }
    function S() {}
    function _(e) {
      return "artifactKind" in e && "presentation" === e.artifactKind
    }
    function k(e) {
      return _(e) && e.slideIndex >= 0 ? e.slideIndex : Number.MAX_SAFE_INTEGER
    }
    function A(e) {
      let t,
        n = (0, r.c)(4),
        { thread: o } = e,
        i = o.slideIndex + 1,
        l = o.slideLabel === `Slide ${i}` ? "" : o.slideLabel
      return (
        n[0] !== i || n[1] !== o.slideIndex || n[2] !== l
          ? ((t = (0, a.jsx)("h3", {
              className: "mx-2 mb-1 truncate text-sm font-medium text-secondary",
              children:
                o.slideIndex < 0
                  ? (0, a.jsx)(h.A, { id: "pages.native.comments.deletedSlides", defaultMessage: "Deleted slides" })
                  : (0, a.jsx)(h.A, {
                      id: "pages.native.comments.slideHeading",
                      defaultMessage: "Slide {number}{hasTitle, select, true { \xb7 {title}} other {}}",
                      values: { number: i, hasTitle: !!l, title: l },
                    }),
            })),
            (n[0] = i),
            (n[1] = o.slideIndex),
            (n[2] = l),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    function j(e) {
      return e.replace(/[\u2018\u2019]/g, "'").toLocaleLowerCase()
    }
    function T(e, t) {
      if (0 === e.clientHeight || 0 === t.offsetHeight) return
      let n = e.getBoundingClientRect(),
        a = t.getBoundingClientRect(),
        r = n.height / e.offsetHeight,
        o = getComputedStyle(e),
        i = n.top + (e.clientTop + parseFloat(o.paddingTop)) * r,
        l = n.top + (e.clientTop + e.clientHeight - parseFloat(o.paddingBottom)) * r,
        s = 0
      ;(a.top < i ? (s = a.top - i) : a.bottom > l && (s = Math.min(a.top - i, a.bottom - l)),
        0 !== s && e.scrollTo({ top: e.scrollTop + s / r, behavior: "instant" }))
    }
    var R = n("Bnhy"),
      E = n("qPPq"),
      D = n("uF6b"),
      P = n("hlkZ"),
      M = n("AAxy"),
      O = n("tSEg"),
      q = n("Rxyo"),
      U = n("md7R"),
      N = n("zOWn"),
      F = n("rTPf"),
      L = n("uAks")
    function V(e) {
      let t,
        n = (0, r.c)(3),
        { mention: o } = e,
        i = (0, s.Ul)(c.jv),
        l = (0, s._U)(F.ik, o.owner) ?? o.ownerName,
        d = l === o.owner ? void 0 : l,
        u = i === o.owner ? o.orbit?.threadId : void 0
      return (
        n[0] !== d || n[1] !== u
          ? ((t = (0, a.jsx)(L._, { ownerName: d, conversationId: u })), (n[0] = d), (n[1] = u), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function K(e) {
      let t,
        n = (0, r.c)(2),
        { mention: o } = e,
        i = (0, s.Ul)(c.jv) === o.owner ? o.orbit?.threadId : void 0
      return (
        n[0] !== i
          ? ((t = (0, a.jsx)(N.r, { className: "size-6", conversationId: i })), (n[0] = i), (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    var z = n("Tlno"),
      $ = n("zKju")
    let B = (e, t) => {
      if (!(0, z.$)(e.author)) return
      let n = (0, z.V)(t.threadId, t.comments)(e.id)
      return "string" == typeof n
        ? void 0
        : { name: (0, a.jsx)(V, { mention: n }), avatar: (0, a.jsx)(K, { mention: n }) }
    }
    var H = n("iPc8"),
      W = n("U5jb")
    function G(e) {
      let t,
        n,
        i,
        g,
        m,
        f,
        h,
        v,
        b,
        y,
        I,
        x,
        w,
        C,
        S,
        _,
        k = (0, r.c)(66),
        {
          pageId: A,
          isActive: j,
          document: T,
          controller: N,
          sideChats: F,
          showAssignmentControl: L,
          canSelectRecipient: V,
          documentType: K,
          saving: G,
          annotationHandle: Q,
          canSubmit: J,
          getCommentBodies: X,
        } = e,
        ee = void 0 !== G && G,
        et = (0, s.gh)(O.GD),
        en = (0, s.Ul)(P.DO)
      k[0] !== en || k[1] !== A ? ((t = { accountId: en, pageId: A }), (k[0] = en), (k[1] = A), (k[2] = t)) : (t = k[2])
      let ea = t,
        er = (0, s.Ul)(q.y),
        eo = (0, s._U)(P.jU, A)
      ;(k[3] !== T
        ? ((n = async () => {
            if (!(await T?.flushEdits())) throw new E.cS("unavailable")
          }),
          (k[3] = T),
          (k[4] = n))
        : (n = k[4]),
        k[5] !== en || k[6] !== T || k[7] !== X || k[8] !== et
          ? ((i = (e) => (T?.isCurrent() && et.get(P.DO) === en ? (0, D.nH)(X(), e) : [])),
            (k[5] = en),
            (k[6] = T),
            (k[7] = X),
            (k[8] = et),
            (k[9] = i))
          : (i = k[9]),
        k[10] !== A || k[11] !== n || k[12] !== i
          ? ((g = { pageId: A, flush: n, getLiveMentions: i }), (k[10] = A), (k[11] = n), (k[12] = i), (k[13] = g))
          : (g = k[13]))
      let ei = g
      k[14] !== j || k[15] !== ei || k[16] !== eo || k[17] !== et
        ? ((m = (e) => {
            null != eo.isDriveBacked && j && (0, D.c2)(et, ei, (0, o.iKr)(e))
          }),
          (k[14] = j),
          (k[15] = ei),
          (k[16] = eo),
          (k[17] = et),
          (k[18] = m))
        : (m = k[18])
      let el = m,
        es = (0, s._U)(U.o5, ea)
      k[19] === Symbol.for("react.memo_cache_sentinel") ? ((f = []), (k[19] = f)) : (f = k[19])
      let [ed, ec] = (0, d.useState)(f),
        eu = (0, s.Ul)(c.jv)
      k[20] !== ed || k[21] !== eu
        ? ((h = { sources: ed, viewer: eu }), (k[20] = ed), (k[21] = eu), (k[22] = h))
        : (h = k[22])
      let ep = (0, s._U)(M.f9, h)
      k[23] === Symbol.for("react.memo_cache_sentinel") ? ((v = new Map()), (k[23] = v)) : (v = k[23])
      let eg = (0, d.useRef)(v)
      k[24] !== ea || k[25] !== et || k[26] !== er
        ? ((b = (e) => {
            let t = (0, M.ft)(e.flatMap(Z))
            for (let [n, a] of (ec((e) => (l()(e, t) ? e : t)), et.set(H.q, ea, er ? (0, H.Z)(e) : []), eg.current))
              e.some((e) => e.threadId === a && "resolved" !== e.status) || n.abort()
          }),
          (k[24] = ea),
          (k[25] = et),
          (k[26] = er),
          (k[27] = b))
        : (b = k[27])
      let em = b
      k[28] !== Q ||
      k[29] !== J ||
      k[30] !== el ||
      k[31] !== N ||
      k[32] !== T ||
      k[33] !== K ||
      k[34] !== X ||
      k[35] !== A ||
      k[36] !== F
        ? ((y = {
            pageId: A,
            document: T,
            documentType: K,
            comments: N,
            sideChats: F,
            pendingCommentSubmissions: eg,
            annotationHandle: Q,
            canSubmit: J,
            checkMentionAccess: el,
            getCommentBodies: X,
          }),
          (k[28] = Q),
          (k[29] = J),
          (k[30] = el),
          (k[31] = N),
          (k[32] = T),
          (k[33] = K),
          (k[34] = X),
          (k[35] = A),
          (k[36] = F),
          (k[37] = y))
        : (y = k[37])
      let ef = (0, W.h)(y)
      k[38] !== V ||
      k[39] !== T ||
      k[40] !== K ||
      k[41] !== eo ||
      k[42] !== A ||
      k[43] !== L ||
      k[44] !== F ||
      k[45] !== eu
        ? ((I = (e) => ({
            pageId: A,
            authorAccountUserId: T?.status.viewer?.accountUserId,
            authorName: T?.status.viewer?.displayName,
            canMention: null != eo.isDriveBacked,
            enforceWorkLimit: "granola_workbook" !== K || F,
            showAssignmentControl: L,
            canSelectRecipient: V,
            sideChat: F,
            replySource: L
              ? (function (e, t) {
                  let n = e?.comments.findLast((e) => !e.isDeleted)
                  if (null == e || null == n) return
                  let a = null
                  if ((0, z.$)(n.author)) {
                    let r = (0, z.V)(e.threadId, e.comments)(n.id)
                    "chatgpt" === r
                      ? (a = "chatgpt")
                      : "unknown" !== r && null != r.orbit && r.owner === t && (a = r.orbit)
                  }
                  return { messageId: n.id, agent: a, getLinkedChat: (n) => (0, $.AZ)(e, t, n) }
                })(e, eu)
              : void 0,
          })),
          (k[38] = V),
          (k[39] = T),
          (k[40] = K),
          (k[41] = eo),
          (k[42] = A),
          (k[43] = L),
          (k[44] = F),
          (k[45] = eu),
          (k[46] = I))
        : (I = k[46])
      let eh = I
      ;(k[47] !== A || k[48] !== eu ? ((x = (0, p.b)(A, eu)), (k[47] = A), (k[48] = eu), (k[49] = x)) : (x = k[49]),
        k[50] !== L ? ((w = L ? (0, a.jsx)(R._, { layout: "reply" }) : void 0), (k[50] = L), (k[51] = w)) : (w = k[51]),
        k[52] !== eh || k[53] !== ee
          ? ((C = (e, t) => (0, a.jsx)(u.Z, { ...e, ...eh(t), disabled: ee || e.disabled })),
            (k[52] = eh),
            (k[53] = ee),
            (k[54] = C))
          : (C = k[54]),
        k[55] !== ep || k[56] !== x || k[57] !== w || k[58] !== C
          ? ((S = {
              ...x,
              getAuthorPresentation: B,
              findMentionLabels: ep,
              workingStatus: w,
              renderSidebar: Y,
              renderReplyComposer: C,
            }),
            (k[55] = ep),
            (k[56] = x),
            (k[57] = w),
            (k[58] = C),
            (k[59] = S))
          : (S = k[59]))
      let ev = S
      return (
        k[60] !== eh || k[61] !== ef || k[62] !== em || k[63] !== es || k[64] !== ev
          ? ((_ = {
              onCommentThreadsChange: em,
              onCommentSubmitted: ef,
              pendingCommentThreadIds: es,
              composer: eh,
              presentation: ev,
            }),
            (k[60] = eh),
            (k[61] = ef),
            (k[62] = em),
            (k[63] = es),
            (k[64] = ev),
            (k[65] = _))
          : (_ = k[65]),
        _
      )
    }
    function Y(e) {
      return (0, a.jsx)(I, { ...e })
    }
    function Z(e) {
      return e.comments.filter(J).map(Q)
    }
    function Q(e) {
      return e.text
    }
    function J(e) {
      return !e.isDeleted
    }
  },
  iPc8(e, t, n) {
    var a = n("b0HQ"),
      r = n("SZCv"),
      o = n.n(r),
      i = n("Hl6a"),
      l = n("OWtl")
    let s = (0, i.bD)(l.u, (e) => [], { isEqual: o() })
    n.d(
      t,
      {},
      {
        Z: function (e) {
          let t = new Map()
          for (let n of e)
            for (let e of n.comments) {
              let n = e.author
              if (e.isDeleted || (0, a.kC)(n) || "openai" !== n.providerId || !n.userId) continue
              let r = n.userId,
                o = r.split("__")[0]
              t.has(o) ||
                t.set(o, {
                  person: {
                    id: o,
                    account_user_id: r,
                    name: n.displayName === r || n.displayName === o ? null : n.displayName,
                    email: n.email ?? null,
                  },
                  lastActivityAtMs: null,
                })
              let i = t.get(o)
              if (null != i) {
                let t = [e.createdAt, e.editedAt].flatMap((e) =>
                  null != e && Number.isFinite(Date.parse(e)) ? [Date.parse(e)] : [],
                )
                t.length > 0 && (i.lastActivityAtMs = Math.max(i.lastActivityAtMs ?? -1 / 0, ...t))
              }
            }
          return [...t.values()]
        },
        q: s,
      },
    )
  },
  zKju(e, t, n) {
    var a = n("yi0u"),
      r = n("Geen"),
      o = n("mvYr"),
      i = n("fEVS")
    function l(e) {
      let t = e.match(r.a4)?.[0] ?? "",
        [n] = (0, i.FD)(e)
      return n?.from !== t.length || "comment" !== n.source || null != n.orbit || n.mainChat ? void 0 : n
    }
    function s(e, t) {
      let n = l(e)
      return n?.owner === t ? n : void 0
    }
    function d(e) {
      return "openai" === e.author.providerId && "chatgpt" !== e.author.userId ? e.author.userId : void 0
    }
    function c(e, t, n) {
      for (let a of e?.comments ?? []) {
        if (a.isDeleted || d(a) !== n) continue
        let e = s(a.text, t.owner)
        if (e?.id === t.id) return { comment: a, mention: e }
      }
    }
    n.d(
      t,
      {},
      {
        AZ: function (e, t, n = t) {
          if (null == e || null == t || null == n) return
          let a = e.comments.flatMap((e) => (e.isDeleted || d(e) !== n ? [] : [{ author: { id: t }, body: e.text }])),
            r = (0, o._)(a, t, (e) => {
              let n = s(a[e].body, t)
              return null == n ? [] : [n]
            })?.mention
          return r?.threadId == null ? void 0 : r
        },
        Ai: function ({
          controller: e,
          threadId: t,
          request: n,
          authorAccountUserId: r,
          chatId: o,
          backend: l,
          hostId: s,
        }) {
          let d = c(e?.getThread(t), n, r)
          if (null == e || null == d) return !1
          let { comment: u, mention: p } = d
          if (null != p.threadId) return p.threadId === o
          let g = (0, i.CA)(p, o, { backend: l, hostId: s }),
            m = u.text.slice(0, p.from) + g + u.text.slice(p.to)
          return (0, a.Uac)(m) && e.editComment(t, u.id, m)
        },
        Id: c,
        UW: function (e, t) {
          let n = l(e),
            a = l(t)
          return null == n || null == a || n.id !== a.id ? t : e.slice(0, n.to) + t.slice(a.to)
        },
        oj: function (e) {
          return null == l(e) ? e : e.replace(r.a4, "")
        },
        x5: function (e, t, n) {
          if (!e) return "discussion_missing"
          for (let a of e.comments) {
            let e = l(a.text)
            if (e?.id === t.id) {
              if (a.isDeleted) return "message_deleted"
              if (e.owner !== t.owner) return "owner_mismatch"
              if (d(a) !== n) return "author_mismatch"
            }
          }
          return "request_not_found"
        },
        zD: s,
      },
    )
  },
  U5jb(e, t, n) {
    n.d(t, { M: () => N, h: () => q })
    var a = n("niyd"),
      r = n("fo2r"),
      o = n("meUz"),
      i = n("VsZQ"),
      l = n("P3xD"),
      s = n("JPlo"),
      d = n("Oiqm"),
      c = n("rPIX"),
      u = n("q3HK"),
      p = n("SGsN"),
      g = n("POXM"),
      m = n("NRR1"),
      f = n("xEzG"),
      h = n("NlEr"),
      v = n("qPPq"),
      b = n("hlkZ"),
      y = n("fEVS"),
      I = n("b0Fz"),
      x = n("OWtl"),
      w = n("tSEg"),
      C = n("nf3G")
    n("G5p6")
    var S = n("sMz9"),
      _ = n("uqiN"),
      k = n("qZzS"),
      A = n("md7R"),
      j = n("i5ac"),
      T = n.n(j),
      R = n("xKli"),
      E = n("sJSq"),
      D = n("xQB9"),
      P = n("sQbj"),
      M = n("zKju")
    let O = (0, r.T1)(x.u, () => new Map())
    function q(e) {
      let t,
        c,
        x,
        _,
        j,
        q = (0, a.c)(35),
        {
          pageId: F,
          documentType: L,
          document: V,
          comments: K,
          sideChats: z,
          pendingCommentSubmissions: $,
          canSubmit: B,
          annotationHandle: H,
          checkMentionAccess: W,
          getCommentBodies: G,
        } = e,
        Y = (0, r.gh)(w.GD),
        Z = (0, i.A)(),
        Q = (0, r.Ul)(b.DO)
      q[0] !== Q || q[1] !== F ? ((t = { accountId: Q, pageId: F }), (q[0] = Q), (q[1] = F), (q[2] = t)) : (t = q[2])
      let J = t,
        X = `page:${Q}:${F}`
      q[3] !== Y
        ? ((c = () => (null == (0, w.n1)(Y.value) ? "local" : Y.get(C.threadHostId$))), (q[3] = Y), (q[4] = c))
        : (c = q[4])
      let ee = c
      if (
        q[5] !== Q ||
        q[6] !== H ||
        q[7] !== B ||
        q[8] !== K ||
        q[9] !== V ||
        q[10] !== L ||
        q[11] !== G ||
        q[12] !== ee ||
        q[13] !== Z ||
        q[14] !== J ||
        q[15] !== F ||
        q[16] !== $ ||
        q[17] !== Y
      ) {
        x = async (t) => {
          let { observation: a, payload: r, chatId: i, controller: c, dotMentions: u, sideChatRequest: g } = t
          if (u.length > 0) {
            if (null == V || null == Q) throw new v.cS("unavailable")
            await (async function ({
              scope: e,
              accountId: t,
              pageId: n,
              document: a,
              payload: r,
              mentions: i,
              report: l,
              signal: s,
              isCurrent: d,
            }) {
              let c = () => {
                if (s.aborted || !a.isCurrent() || !d()) throw new v.cS("changed")
              }
              if (s.aborted || !a.isCurrent()) throw new v.cS("changed")
              if (!(await a.flushEdits(s))) throw new v.cS("unavailable")
              ;(c(),
                await Promise.all(
                  T()(i, (e) => e.orbit?.threadId).map(async (i) => {
                    if (null == i.orbit) return
                    let { requestId: d, replyId: u } = (0, P.K)(r.threadId, i.id),
                      p = { threadId: i.orbit.threadId, expectedReplyId: u }
                    ;(l?.({ ...p, stage: "chat_handoff", outcome: "started" }),
                      await (0, D.S)({
                        scope: e,
                        accountId: t,
                        owner: i.owner,
                        threadId: i.orbit.threadId,
                        pageId: n,
                        requestId: d,
                        beforeSend: c,
                        prompt: (0, R.kv)({
                          prompt: (0, E.y)({
                            pageId: n,
                            pageTitle: a.status.title,
                            documentType: "dashboard" === r.artifactKind ? "dashboard" : `granola_${r.artifactKind}`,
                            artifactExecution: "pages-connector",
                          }),
                          addedFiles: [],
                          fileAttachments: [],
                          imageAttachments: [],
                          ideContext: null,
                          commentAttachments: [
                            (0, o.rsu)({
                              pageId: n,
                              title: a.status.title,
                              commentThreadId: r.threadId,
                              commentReplyId: u,
                              artifactKind: r.artifactKind,
                              body: r.body,
                              label: r.label,
                              line: 1,
                              metadata: { target: r.target },
                            }),
                          ],
                        }),
                      }).catch((e) => {
                        throw (l?.({ ...p, stage: "chat_handoff", ...(0, h.Gy)(e, s.aborted) }), e)
                      }),
                      l?.({ ...p, stage: "chat_handoff", outcome: "completed" }))
                  }),
                ))
            })({
              scope: Y,
              accountId: Q,
              pageId: F,
              document: V,
              payload: r,
              mentions: u,
              report:
                a &&
                ((e) => {
                  ;(("failed" === e.outcome || "canceled" === e.outcome) && (a.dotRejectionReported = !0), a.report(e))
                }),
              signal: c.signal,
              isCurrent: () => B() && !0 === G().includes(r.assignedToChatGpt ? `@ChatGPT ${r.body}` : r.body),
            })
            return
          }
          let f = () =>
            !c.signal.aborted && B() && (null == g ? N(Y) === i : V?.isCurrent() === !0 && Y.get(m.jv) === g.owner)
          if (!f()) throw new v.cS("changed")
          if (null != H && null == H.current) return
          let x = V?.status.title ?? "",
            C = null == g ? r.body : (0, y.$g)(r.body, g.id),
            S = (0, l.tv)(r.commentId, r.artifactKind)
          await (0, d.W)({
            metrics: { scope: Y, surface: "spaces", threadId: (0, w.wg)(Y.value) },
            isCurrent: () => f() && (null == H || null != H.current),
            body: C,
            comments: [
              (0, o.rsu)({
                pageId: F,
                title: x,
                commentThreadId: r.threadId,
                commentReplyId: S,
                artifactKind: r.artifactKind,
                body: C,
                label: r.label,
                line: 1,
                metadata: { target: r.target },
              }),
            ],
            getDestination: async (o) => {
              if (((t.diagnostics = o), null != g)) {
                let t = V?.status.viewer?.accountUserId
                if (null == V || null == Q || null == t) throw new v.cS("unavailable")
                await (0, s.XC)(o, "document_flush", async () => {
                  if (!(await V.flushEdits(c.signal))) throw new v.cS("unavailable")
                })
                let l = () => K?.getThread(r.threadId),
                  d = () => (0, M.Id)(l(), g, t),
                  u = Y.get(A.xL, J).get(r.threadId)?.unlinkedSideChat,
                  f = u?.owner === g.owner && null != (0, M.Id)(l(), u, t) ? u : void 0,
                  h = (0, M.AZ)(l(), g.owner, t) ?? f,
                  { nativeParent: y, linkTarget: w } =
                    null == h
                      ? Y.get(I.N, { pageId: N(Y) === i ? F : null, recipient: null })
                      : { nativeParent: null, linkTarget: h },
                  C = w.hostId ?? "local"
                return {
                  threadId: h?.threadId ?? null,
                  isCurrent: () => {
                    let e = null != d()
                    return (!e && a && (a.reason = (0, M.x5)(l(), g, t)), e)
                  },
                  submit: async (o) => {
                    let i,
                      l = () => V.isCurrent() && Y.get(b.DO) === Q && Y.get(m.jv) === g.owner && null != d(),
                      s = {
                        scope: Y,
                        documentType: L,
                        accountId: Q,
                        pageId: F,
                        mentionId: g.id,
                        title: x,
                        signal: c.signal,
                        request: {
                          ...o,
                          onAccepted: (n, s) => {
                            ;($.current.delete(c),
                              null != n &&
                                (e(r.threadId, C, n, { ...g, threadId: n, backend: w.backend, hostId: w.hostId }),
                                (i = (async (n) => {
                                  if (!l()) return
                                  let a = (0, M.Ai)({
                                      controller: K,
                                      threadId: r.threadId,
                                      request: g,
                                      authorAccountUserId: t,
                                      chatId: n,
                                      backend: w.backend,
                                      hostId: w.hostId,
                                    }),
                                    o = ("boolean" == typeof a ? a : await a) && (await V.flushEdits().catch(U)),
                                    i = d()?.mention.threadId
                                  o && i === n
                                    ? e(r.threadId, C, n)
                                    : l() &&
                                      Y.get(p.Id).warning(
                                        Z.formatMessage({
                                          id: "pages.presentation.comments.sideChatLinkFailed",
                                          defaultMessage:
                                            "ChatGPT received your comment, but the side chat link couldn\u2019t be saved.",
                                        }),
                                      )
                                })(n))),
                              a?.report({
                                expectedReplyId: S,
                                stage: "acceptance",
                                outcome: s ? "queued" : "accepted",
                                threadId: n ?? void 0,
                              }),
                              o.onAccepted(n, s))
                          },
                        },
                      }
                    if ("chatgpt" === w.backend) {
                      let { submitArtifactCommentWorkSideChat: e } = await Promise.all([
                        n.e(292738),
                        n.e(177162),
                        n.e(304076),
                        n.e(858474),
                      ]).then(() => n("r7V8"))
                      await e({ ...s, sideChatId: h?.threadId ?? void 0 })
                    } else {
                      let { submitCodexArtifactCommentSideChat: e } = await Promise.all([
                        n.e(992177),
                        n.e(545113),
                      ]).then(() => n("oAvK"))
                      await e({
                        ...s,
                        report: a?.report,
                        hostId: C,
                        conversationId: h?.threadId,
                        parentConversationId: y?.conversationId,
                      })
                    }
                    await i
                  },
                }
              }
              if (
                (await (0, s.XC)(o, "document_flush", async () => {
                  if (!(await V?.flushEdits())) throw new v.cS("unavailable")
                }),
                N(Y) !== i)
              )
                throw new v.cS("changed")
              let l = await (0, k.X)(Y, J)
              return {
                ...l,
                submit: (t) =>
                  l.submit({
                    ...t,
                    onAccepted: (n, o) => {
                      $.current.delete(c)
                      let s = n ?? l.threadId ?? i
                      ;(a?.report({
                        expectedReplyId: S,
                        stage: "acceptance",
                        outcome: o ? "queued" : "accepted",
                        threadId: s ?? void 0,
                      }),
                        null != s && e(r.threadId, ee(), s),
                        t.onAccepted(n, o))
                    },
                  }),
              }
            },
          })
        }
        let e = (e, t, n, a) => {
          Y.set(A.xL, J, (r) => new Map(r).set(e, { hostId: t, threadId: n, unlinkedSideChat: a }))
        }
        ;((q[5] = Q),
          (q[6] = H),
          (q[7] = B),
          (q[8] = K),
          (q[9] = V),
          (q[10] = L),
          (q[11] = G),
          (q[12] = ee),
          (q[13] = Z),
          (q[14] = J),
          (q[15] = F),
          (q[16] = $),
          (q[17] = Y),
          (q[18] = x))
      } else x = q[18]
      q[19] !== X || q[20] !== Z || q[21] !== J || q[22] !== F || q[23] !== $ || q[24] !== Y || q[25] !== x
        ? ((_ = (e) => {
            let { controller: t } = e,
              n = Y.get(O, void 0),
              a = n.get(X),
              r = (0, o.udX)()
            return (
              n.set(X, r.promise),
              Y.queryClient
                .getMutationCache()
                .build(Y.queryClient, {
                  mutationKey: (0, A.U5)(J),
                  meta: { commentThreadId: e.payload.threadId },
                  onMutate: () => a,
                  mutationFn: x,
                })
                .execute(e)
                .catch((n) => {
                  let a = e.observation
                  if (e.dotMentions.length > 0)
                    a &&
                      !a.dotRejectionReported &&
                      a.report({ stage: "chat_handoff", ...(0, h.Gy)(n, t.signal.aborted) })
                  else {
                    let r = e.diagnostics?.stage === "acceptance" || e.diagnostics?.accepted ? "unknown" : "failed"
                    a?.report({
                      stage: e.diagnostics?.failureStage ?? e.diagnostics?.stage ?? "chat_handoff",
                      outcome: t.signal.aborted ? "canceled" : r,
                      reasonCode:
                        a.reason ?? e.diagnostics?.refusalReason ?? (n instanceof v.cS ? n.reason : "unknown"),
                      threadId: e.diagnostics?.threadId ?? void 0,
                    })
                  }
                  if (t.signal.aborted) return
                  let r = Z.formatMessage({
                      id: "pages.presentation.comments.sendFailed",
                      defaultMessage: "Couldn't send this comment to chat. Check the chat before trying again.",
                    }),
                    o = { toastId: "pages.presentation.comments.sendFailed" }
                  if ("presentation" !== e.payload.artifactKind || !(0, u.aP)("feedback") || !Y.get(g.$L))
                    return void Y.get(p.Id).danger(r, { errorAnalytics: o })
                  let i = Z.formatMessage(
                      {
                        id: "pages.presentation.comments.failureDetails",
                        defaultMessage:
                          "I couldn\u2019t send a slide comment to chat.{lineBreak}{lineBreak}Time: {time}{lineBreak}Stage: {stage}{lineBreak}Page ID: {pageId}{lineBreak}Comment thread ID: {commentThreadId}",
                      },
                      {
                        lineBreak: "\n",
                        time: new Date().toISOString(),
                        stage: e.diagnostics?.failureStage ?? "unknown",
                        pageId: F,
                        commentThreadId: e.payload.threadId,
                      },
                    ),
                    l = Y.get(p.Id).danger(r, {
                      errorAnalytics: o,
                      duration: 0,
                      secondaryAction: a && {
                        label: Z.formatMessage(h.wD),
                        onClick: async () => {
                          await (0, S.lW)((0, f.a)(F, e.payload.threadId))
                        },
                      },
                      primaryAction: {
                        label: Z.formatMessage({
                          id: "pages.presentation.comments.reportError",
                          defaultMessage: "Report error",
                        }),
                        onClick: () => {
                          ;(0, u.d1)("feedback", "slides_comment_send_error", {
                            feedbackCategory: "bug",
                            feedbackDetails: i,
                            onFeedbackOpened: l.close,
                          })
                        },
                      },
                    })
                })
                .finally(() => {
                  ;($.current.delete(t), r.resolve(void 0), n.get(X) === r.promise && n.delete(X))
                })
            )
          }),
          (q[19] = X),
          (q[20] = Z),
          (q[21] = J),
          (q[22] = F),
          (q[23] = $),
          (q[24] = Y),
          (q[25] = x),
          (q[26] = _))
        : (_ = q[26])
      let et = _
      return (
        q[27] !== B || q[28] !== W || q[29] !== F || q[30] !== $ || q[31] !== Y || q[32] !== et || q[33] !== z
          ? ((j = (e) => {
              W(e.body)
              let t = Y.get(m.jv),
                n = (0, y.FD)(e.body).filter((e) => e.owner === t && null != e.orbit),
                a = n.length > 0 ? "dot" : "chatgpt",
                r = e.assignedToChatGpt || n.length > 0,
                o =
                  "presentation" === e.artifactKind
                    ? (0, h.VR)(Y, "slides", F, e.threadId, crypto.randomUUID(), r ? a : void 0)
                    : void 0
              if ((o?.({ stage: "submit", outcome: "completed" }), r && !B()))
                return void o?.({ stage: "source_validation", outcome: "failed", reasonCode: "request_not_current" })
              if (r) {
                let a = new AbortController()
                ;($.current.set(a, e.threadId),
                  et({
                    observation: o ? { report: o } : void 0,
                    payload: e,
                    chatId: N(Y),
                    controller: a,
                    dotMentions: n,
                    sideChatRequest: z && e.assignedToChatGpt ? (0, M.zD)(e.body, t) : void 0,
                  }))
              }
            }),
            (q[27] = B),
            (q[28] = W),
            (q[29] = F),
            (q[30] = $),
            (q[31] = Y),
            (q[32] = et),
            (q[33] = z),
            (q[34] = j))
          : (j = q[34]),
        j
      )
    }
    function U() {
      return !1
    }
    function N(e) {
      let t = (0, k.e)(e)
      if (null != t) return t
      let n = e.get(c.Px)
      if (n?.kind !== "codex") return e.get(c.Mg)?.conversationId ?? null
      let a = e.get(c.rp)
      return null == a
        ? null
        : (e.get(_.BP, { accountId: a.accountId, sourceId: a.sourceId }).selection?.conversationId ?? a.clientThreadId)
    }
  },
  TzLh(e, t, n) {
    let a = new WeakMap()
    function r(e, t) {
      let n = a.get(e)
      null == n && ((n = {}), a.set(e, n))
      let r = new WeakRef(e),
        o = e.renderedFrame
      return {
        token: n,
        paintIdentity: o ?? void 0,
        isCurrent: () => {
          let e = r.deref()
          return null != o && t() && e?.isActive === !0 && e.renderedFrame === o
        },
      }
    }
    n.d(
      t,
      {},
      {
        L: function (e, t, n) {
          if (null == n || !e.isActive) return () => {}
          let a = () => {
              let a = r(e, t)
              a.isCurrent() && n(a)
            },
            o = e.subscribeToRenderedFrame(a)
          return (a(), o)
        },
        z: r,
      },
    )
  },
  Bpau(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      o = n("uexu")
    n.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            n,
            i = (0, r.c)(12),
            { controls: l, title: s, layout: d, onClose: c, placement: u, contentFade: p, viewerActions: g } = e
          return (
            i[0] !== l.navigationControl || i[1] !== l.presentationController || i[2] !== l.zoomControl
              ? ((t = {
                  navigationControl: l.navigationControl,
                  zoomControl: l.zoomControl,
                  presentationController: l.presentationController,
                  editingControls: null,
                  annotationControl: null,
                  commentsControl: null,
                  supplementalActions: null,
                }),
                (i[0] = l.navigationControl),
                (i[1] = l.presentationController),
                (i[2] = l.zoomControl),
                (i[3] = t))
              : (t = i[3]),
            i[4] !== p || i[5] !== d || i[6] !== c || i[7] !== u || i[8] !== t || i[9] !== s || i[10] !== g
              ? ((n = (0, a.jsx)(o.dl, {
                  actions: null,
                  layout: d,
                  primaryAction: g,
                  title: s,
                  onClose: c,
                  placement: u,
                  contentFade: p,
                  controls: t,
                })),
                (i[4] = p),
                (i[5] = d),
                (i[6] = c),
                (i[7] = u),
                (i[8] = t),
                (i[9] = s),
                (i[10] = g),
                (i[11] = n))
              : (n = i[11]),
            n
          )
        },
      },
    )
  },
  tKju(e, t, n) {
    var a = n("SPnB"),
      r = n("SGsN"),
      o = n("svjy"),
      i = n("NRR1"),
      l = n("EU2T"),
      s = n("tINb"),
      d = n("Wj4L"),
      c = n("CtBI"),
      u = n("Um9I"),
      p = n("CqWC"),
      g = n("HUSl"),
      m = n("Z2k1"),
      f = n("hlkZ"),
      h = n("sMz9"),
      v = n("rvFo")
    async function b(e, t, n, a, r) {
      let o = e.get(f.DO)
      if (null == o) throw Error("page_menu_account_changed")
      let i = (0, f.hI)(e, o)
      try {
        let a = e.get(f.vp, t) ?? (await e.query.getOrFetch(f.QE, t))?.metadata,
          o = (r?.useInteractionAccess ? e.get(u.G2, t) : void 0) ?? a?.access
        if (i.signal.aborted) throw Error("page_menu_account_changed")
        if (null == a || "page" !== (0, d.th)(a) || !o?.can_read || ("write" === n && !o.can_write))
          throw Error("page_menu_document_unavailable")
      } finally {
        i.stop()
      }
      let l = (0, m.acquirePageRealtimeSession)({ scope: e, pageId: t, requestedScope: n })
      try {
        if (
          (await new Promise((e, t) => {
            let a = (n) => {
                ;(clearTimeout(s), i(), n ? e() : t(Error("page_menu_document_unavailable")))
              },
              o = () => {
                let e = l.session.getSnapshot()
                "error" === e.status || "closed" === e.status
                  ? (a(!1), "error" === e.status && r?.onTerminalError?.(l.session))
                  : e.hasCanonicalDocument && ("read" === n || "connected" === e.status) && a(!0)
              },
              i = l.session.subscribe(o),
              s = setTimeout(() => a(!1), 3e4)
            o()
          }),
          null == o || e.get(f.DO) !== o)
        )
          throw Error("page_menu_account_changed")
        await a(l.session)
      } finally {
        l.release()
      }
    }
    n.d(
      t,
      {},
      {
        copyPageMarkdown: async function (e, t) {
          let n = e.get(f.DO)
          try {
            await b(
              e,
              t,
              "read",
              async (t) => {
                let n = e.get(o.g),
                  a = (0, c.j_)((e) => n.formatMessage(e)),
                  r = (0, s.f3)(a.parse(""), (0, l.readPageDocument)(t.document).units, a)
                await (0, h.lW)(a.serialize(r))
              },
              {
                onTerminalError: (r) =>
                  (function (e, t, n, r) {
                    try {
                      let o = r.getSnapshot(),
                        l = e.get(a.chatGptAuthenticatedUserId$)
                      if (
                        "engine" !== r.realtimeBackend ||
                        "invalid-update" !== o.errorCode ||
                        !o.hasDocument ||
                        !o.hasCanonicalDocument ||
                        "durable" !== o.localSave.status ||
                        0 === o.pendingUpdates ||
                        o.remoteAccessLost ||
                        o.writeAccessDenied ||
                        r.isAccessRevoked ||
                        r.isSuspendedForViewOnly ||
                        null == l ||
                        null == o.viewerAccountUserId ||
                        o.viewerAccountUserId !== e.get(i.jv) ||
                        !(0, p.sh)(e, t, n, l, v.D.THIRTY_SECONDS)?.access.can_write ||
                        !r.getDocumentProjection().units.some((e) => e.markdown.length > 0)
                      )
                        return
                      let s = (0, g.P8)(e)
                      for (let e of ["eligible", "refused"])
                        s.count("codex_pages", "terminal_local_copy", {
                          event: e,
                          reason: "invalid-update",
                          behavior_version: "original",
                          rollout_arm: "unassigned",
                        })
                    } catch {}
                  })(e, t, n, r),
              },
            )
          } catch {
            e.get(f.DO) === n &&
              e
                .get(r.Id)
                .danger(
                  e
                    .get(o.g)
                    .formatMessage({
                      id: "codex.space.page.copyMarkdownError",
                      defaultMessage: "Could not copy page",
                      description: "Notification when loading a Page to copy its Markdown fails",
                    }),
                  { errorAnalytics: { toastId: "codex.space.page.copyMarkdownError" } },
                )
          }
        },
        withPageMenuSession: b,
      },
    )
  },
  dpRk(e, t, n) {
    n.d(t, { PageRenameDialog: () => S })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("fo2r"),
      i = n("AApV"),
      l = n("VsZQ"),
      s = n("Uokk"),
      d = n("ygO2"),
      c = n("fUne"),
      u = n("mUDD"),
      p = n("zLIa"),
      g = n("SGsN"),
      m = n("Um9I"),
      f = n("I0Cl"),
      h = n("rpnz"),
      v = n("Wj4L"),
      b = n("tKju"),
      y = n("Z2k1"),
      I = n("hlkZ"),
      x = n("eK1D"),
      w = n("fLSo"),
      C = n("OWtl")
    function S(e) {
      let t,
        S,
        j,
        T,
        R,
        E,
        D,
        P,
        M,
        O,
        q,
        U,
        N,
        F,
        L,
        V,
        K = (0, r.c)(50),
        {
          accountId: z,
          pageId: $,
          title: B,
          kind: H,
          onRename: W,
          onCloseAutoFocus: G,
          onSubmitted: Y,
          onClose: Z,
        } = e,
        Q = void 0 === H ? "page" : H,
        J = (0, o.gh)(C.u),
        X = (0, o._U)(m.jy, $),
        ee = (0, o._U)(I.m4, $),
        et = (0, l.A)()
      K[0] !== $ || K[1] !== J || K[2] !== B
        ? ((t = () => J.get(f.R, $)?.title ?? B), (K[0] = $), (K[1] = J), (K[2] = B), (K[3] = t))
        : (t = K[3])
      let [en, ea] = (0, i.useState)(t),
        er = (0, i.useRef)(!1)
      K[4] !== z ||
      K[5] !== et ||
      K[6] !== Q ||
      K[7] !== ee?.document_type ||
      K[8] !== en ||
      K[9] !== W ||
      K[10] !== Y ||
      K[11] !== $ ||
      K[12] !== J
        ? ((S = async () => {
            if (er.current || J.get(I.DO) !== z || "request_changes" === J.get(m.jy, $)) return
            if ((0, w.K)(en.trim()))
              return void J.get(g.Id).warning(
                (0, a.jsxs)(a.Fragment, {
                  children: [(0, a.jsx)(x.j, { limit: "title", pageId: $ }), (0, a.jsx)(x.A, {})],
                }),
              )
            er.current = !0
            let e = (0, I.hI)(J, z)
            Y()
            try {
              null != W
                ? await W(en.trim(), A)
                : await (async function ({
                    scope: e,
                    accountId: t,
                    pageId: a,
                    kind: r = "page",
                    title: o,
                    onPending: i,
                  }) {
                    let l,
                      s = (0, I.hI)(e, t)
                    try {
                      let t =
                        e.get(I.m4, a) ??
                        e.get(I.vp, a, { enabled: !1 }) ??
                        (await e.query.getOrFetch(I.QE, a))?.metadata
                      if (
                        s.signal.aborted ||
                        !t?.access.can_read ||
                        ("page" === r && (t.is_space_root || e.get(m.Gi, a)))
                      )
                        throw Error("page_rename_unavailable")
                      let d = (0, v.th)(t),
                        c = "page" === d ? (e.get(m.G2, a)?.can_write ?? t.access.can_write) : t.access.can_write
                      if ("unsupported" === d || !c) throw Error("page_rename_unavailable")
                      if ("page" !== d) {
                        let { renameNativePage: t } = await Promise.all([
                          n.e(61422),
                          n.e(548464),
                          n.e(666723),
                          n.e(139067),
                          n.e(430031),
                          n.e(333164),
                          n.e(466062),
                          n.e(1490),
                        ]).then(() => n("u5Sr"))
                        await t({ scope: e, pageId: a, documentType: d, title: o, onPending: i, signal: s.signal })
                        return
                      }
                      if ((0, h.sD)(e.get(I.TF, a))) {
                        let t = (0, y.acquirePageRealtimeSession)({ scope: e, pageId: a, requestedScope: "write" })
                        try {
                          if (!t.session.updateTitle(o)) throw Error("page_rename_unavailable")
                          ;(0, I.hv)(e, a, o)
                        } finally {
                          t.release()
                        }
                        return
                      }
                      ;((l = (0, f.O)(e, a, o, s.signal)),
                        await (0, b.withPageMenuSession)(
                          e,
                          a,
                          "write",
                          async function (t) {
                            let n = t.getSnapshot(),
                              r = t.getCanonicalSequence()
                            if (s.signal.aborted || (t.document.getText("title").toJSON() !== o && !t.updateTitle(o)))
                              throw Error("page_rename_unavailable")
                            if (
                              (await new Promise((e, a) => {
                                let d = !1,
                                  c = !1,
                                  u = (t) => {
                                    d ||
                                      ((d = !0),
                                      g(),
                                      s.signal.removeEventListener("abort", p),
                                      t ? e() : a(Error("page_rename_not_saved")))
                                  },
                                  p = () => {
                                    let e = t.getSnapshot()
                                    s.signal.aborted ||
                                    "closed" === e.status ||
                                    "error" === e.status ||
                                    e.writeAccessDenied ||
                                    (e.unsavedChangesDiscarded && !n.unsavedChangesDiscarded) ||
                                    e.recoveryDrafts.some((e) => !n.recoveryDrafts.includes(e))
                                      ? u(!1)
                                      : e.hasCanonicalDocument &&
                                          0 === e.pendingUpdates &&
                                          (c || t.getCanonicalSequence() > r)
                                        ? u(!0)
                                        : null != l && t.document.getText("title").toJSON() !== o && (l(), (l = void 0))
                                  },
                                  g = t.subscribe(p)
                                ;(s.signal.addEventListener("abort", p, { once: !0 }),
                                  t.flush().then(
                                    () => {
                                      ;((c = !0), p())
                                    },
                                    (e) => {
                                      d ||
                                        (e instanceof Error && "page_save_timeout" === e.message ? (i(), p()) : u(!1))
                                    },
                                  ),
                                  p())
                              }),
                              s.signal.aborted)
                            )
                              throw Error("page_menu_account_changed")
                            let d = t.document.getText("title").toJSON()
                            ;(0, I.hv)(e, a, d, t.getCanonicalSequence())
                          },
                          { useInteractionAccess: !0 },
                        ))
                    } finally {
                      ;(l?.(), s.stop())
                    }
                  })({ scope: J, accountId: z, pageId: $, kind: Q, title: en.trim(), onPending: k })
            } catch {
              if (!e.signal.aborted) {
                let e =
                  "space" === Q
                    ? et.formatMessage({ id: "codex.space.rename.error", defaultMessage: "Could not rename space" })
                    : et.formatMessage(
                        {
                          id: "codex.space.page.rename.error.byDocumentType",
                          defaultMessage:
                            "{documentType, select, granola_presentation {Could not rename slide} granola_workbook {Could not rename sheet} other {Could not rename page}}",
                        },
                        { documentType: ee?.document_type ?? "page" },
                      )
                J.get(g.Id).danger(e, { errorAnalytics: { toastId: "codex.space.page.rename.error" } })
              }
            }
            e.stop()
          }),
          (K[4] = z),
          (K[5] = et),
          (K[6] = Q),
          (K[7] = ee?.document_type),
          (K[8] = en),
          (K[9] = W),
          (K[10] = Y),
          (K[11] = $),
          (K[12] = J),
          (K[13] = S))
        : (S = K[13])
      let eo = S
      ;(K[14] !== G ? ((j = { onCloseAutoFocus: G }), (K[14] = G), (K[15] = j)) : (j = K[15]),
        K[16] !== Z
          ? ((T = (e) => {
              e || Z()
            }),
            (K[16] = Z),
            (K[17] = T))
          : (T = K[17]),
        K[18] !== eo
          ? ((R = (e) => {
              ;(e.preventDefault(), eo())
            }),
            (K[18] = eo),
            (K[19] = R))
          : (R = K[19]),
        K[20] !== Q || K[21] !== ee?.document_type
          ? ((E = (0, a.jsx)(u.OO, {
              children: (0, a.jsx)(u.c7, {
                title: (0, a.jsx)(c.L3, {
                  className: "contents",
                  children:
                    "space" === Q
                      ? (0, a.jsx)(s.A, { id: "codex.space.rename.title", defaultMessage: "Rename space" })
                      : (0, a.jsx)(s.A, {
                          id: "codex.space.page.rename.title.byDocumentType",
                          values: { documentType: ee?.document_type ?? "page" },
                          defaultMessage:
                            "{documentType, select, granola_presentation {Rename slide} granola_workbook {Rename sheet} other {Rename page}}",
                        }),
                }),
              }),
            })),
            (K[20] = Q),
            (K[21] = ee?.document_type),
            (K[22] = E))
          : (E = K[22]),
        K[23] !== et || K[24] !== Q || K[25] !== ee?.document_type
          ? ((D =
              "space" === Q
                ? et.formatMessage({ id: "codex.space.rename.label", defaultMessage: "Space name" })
                : et.formatMessage(
                    {
                      id: "codex.space.page.rename.label.byDocumentType",
                      defaultMessage:
                        "{documentType, select, granola_presentation {Slide title} granola_workbook {Sheet title} other {Page title}}",
                    },
                    { documentType: ee?.document_type ?? "page" },
                  )),
            (K[23] = et),
            (K[24] = Q),
            (K[25] = ee?.document_type),
            (K[26] = D))
          : (D = K[26]))
      let ei = "request_changes" === X
      ;(K[27] === Symbol.for("react.memo_cache_sentinel")
        ? ((P = (e) => ea(e.currentTarget.value)), (K[27] = P))
        : (P = K[27]),
        K[28] !== en || K[29] !== D || K[30] !== ei
          ? ((M = (0, a.jsx)(u.OO, {
              spacing: "large",
              children: (0, a.jsx)(p.pd, {
                autoFocus: !0,
                "aria-label": D,
                value: en,
                disabled: ei,
                onFocus: _,
                onChange: P,
              }),
            })),
            (K[28] = en),
            (K[29] = D),
            (K[30] = ei),
            (K[31] = M))
          : (M = K[31]),
        K[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (0, a.jsx)(s.A, { id: "codex.space.page.rename.cancel", defaultMessage: "Cancel" })), (K[32] = O))
          : (O = K[32]),
        K[33] !== Z
          ? ((q = (0, a.jsx)(d.$, { color: "secondary", type: "button", onClick: Z, children: O })),
            (K[33] = Z),
            (K[34] = q))
          : (q = K[34]))
      let el = "request_changes" === X
      return (
        K[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((U = (0, a.jsx)(s.A, { id: "codex.space.page.rename.save", defaultMessage: "Save" })), (K[35] = U))
          : (U = K[35]),
        K[36] !== el
          ? ((N = (0, a.jsx)(d.$, { type: "submit", disabled: el, children: U })), (K[36] = el), (K[37] = N))
          : (N = K[37]),
        K[38] !== q || K[39] !== N
          ? ((F = (0, a.jsx)(u.OO, { spacing: "large", children: (0, a.jsxs)(u.Es, { children: [q, N] }) })),
            (K[38] = q),
            (K[39] = N),
            (K[40] = F))
          : (F = K[40]),
        K[41] !== M || K[42] !== F || K[43] !== R || K[44] !== E
          ? ((L = (0, a.jsxs)(u.R4, { as: "form", onSubmit: R, children: [E, M, F] })),
            (K[41] = M),
            (K[42] = F),
            (K[43] = R),
            (K[44] = E),
            (K[45] = L))
          : (L = K[45]),
        K[46] !== L || K[47] !== j || K[48] !== T
          ? ((V = (0, a.jsx)(c.lG, { open: !0, size: "compact", contentProps: j, onOpenChange: T, children: L })),
            (K[46] = L),
            (K[47] = j),
            (K[48] = T),
            (K[49] = V))
          : (V = K[49]),
        V
      )
    }
    function _(e) {
      return e.currentTarget.select()
    }
    function k() {}
    function A() {}
  },
  ZhLA(e, t, n) {
    n.d(t, { p: () => x })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("Uokk"),
      i = n("HdXD"),
      l = n("MM0V"),
      s = n("ygO2"),
      d = n("uuN8"),
      c = n("wTzC"),
      u = n("fo2r"),
      p = n("AApV"),
      g = n("fUne"),
      m = n("mUDD"),
      f = n("NraH"),
      h = n("hTEq"),
      v = n("OWtl")
    function b(e) {
      let t,
        n,
        i,
        l = (0, r.c)(11),
        { source: d, session: c, notice: u, fromSyncNotice: g, visible: m, onReverted: f } = e,
        h = void 0 !== g && g,
        v = void 0 === m || m,
        b = (0, p.useSyncExternalStore)(d.subscribe, d.getEngineControls, y),
        [x, w] = (0, p.useState)(!1)
      return null == b
        ? null
        : (l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(s.$, {
                color: "danger",
                size: "recoveryAction",
                type: "button",
                onClick: () => w(!0),
                children: (0, a.jsx)(o.A, { id: "codex.space.page.revert.open", defaultMessage: "Revert" }),
              })),
              (l[0] = t))
            : (t = l[0]),
          l[1] !== x || l[2] !== b || l[3] !== h || l[4] !== u || l[5] !== f || l[6] !== c || l[7] !== v
            ? ((n =
                x &&
                (0, a.jsx)(I, {
                  controls: b,
                  fromSyncNotice: h,
                  session: c,
                  notice: u,
                  visible: v,
                  onClose: () => w(!1),
                  onReverted: f,
                })),
              (l[1] = x),
              (l[2] = b),
              (l[3] = h),
              (l[4] = u),
              (l[5] = f),
              (l[6] = c),
              (l[7] = v),
              (l[8] = n))
            : (n = l[8]),
          l[9] !== n ? ((i = (0, a.jsxs)(a.Fragment, { children: [t, n] })), (l[9] = n), (l[10] = i)) : (i = l[10]),
          i)
    }
    function y() {}
    function I(e) {
      let t,
        n,
        l,
        d,
        b,
        y,
        I,
        x,
        w,
        C,
        S,
        _,
        k,
        A,
        j = (0, r.c)(45),
        { controls: T, fromSyncNotice: R, session: E, notice: D, visible: P, onClose: M, onReverted: O } = e,
        q = (0, u.gh)(v.u),
        [U, N] = (0, p.useState)("idle"),
        F = "resetting" === U,
        [L, V] = (0, p.useState)()
      return (
        j[0] !== M || j[1] !== F
          ? ((t = (e) => {
              e || F || M()
            }),
            (j[0] = M),
            (j[1] = F),
            (j[2] = t))
          : (t = j[2]),
        j[3] !== D?.pagesErrorCode || j[4] !== D?.reason || j[5] !== E || j[6] !== P
          ? ((n =
              null == E
                ? P && (0, a.jsx)(i.gO, { kind: "unsaved_changes", recoveryUi: "dialog" })
                : (0, a.jsx)(f.It, {
                    session: E,
                    noticeReason: D?.reason,
                    pagesErrorCode: D?.pagesErrorCode,
                    visible: P,
                    operation: "pages.realtime.recovery",
                    kind: "unsaved_changes",
                    recoveryUi: "dialog",
                  })),
            (j[3] = D?.pagesErrorCode),
            (j[4] = D?.reason),
            (j[5] = E),
            (j[6] = P),
            (j[7] = n))
          : (n = j[7]),
        j[8] !== L || j[9] !== E || j[10] !== U || j[11] !== P
          ? ((l =
              "failed" === U &&
              (0, a.jsx)(f.O, {
                errorUiPresentation: "dialog",
                session: E,
                visible: null != E && P,
                operation: "pages.realtime.reset",
                errorUiType: c.CodexPagesErrorUiType.CODEX_PAGES_ERROR_UI_TYPE_RECOVERY,
                error: L,
              })),
            (j[8] = L),
            (j[9] = E),
            (j[10] = U),
            (j[11] = P),
            (j[12] = l))
          : (l = j[12]),
        j[13] !== T ||
        j[14] !== R ||
        j[15] !== M ||
        j[16] !== O ||
        j[17] !== F ||
        j[18] !== q ||
        j[19] !== E ||
        j[20] !== P
          ? ((d = (e) => {
              if ((e.preventDefault(), F)) return
              let t = E?.hasPendingEditorWrites ? "deferred_editor_write" : "other",
                n = (0, h.I)(R && P ? q : void 0, "revert", {
                  eligibility: null == E ? "unknown" : t,
                  realtime_backend: "engine",
                })
              ;(N("resetting"),
                T.discardLocalChanges().then(
                  () => {
                    ;(n("success"), O?.(), M())
                  },
                  (e) => {
                    ;(n("failure"), V(e), N("failed"))
                  },
                ))
            }),
            (j[13] = T),
            (j[14] = R),
            (j[15] = M),
            (j[16] = O),
            (j[17] = F),
            (j[18] = q),
            (j[19] = E),
            (j[20] = P),
            (j[21] = d))
          : (d = j[21]),
        j[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)(g.L3, {
              children: (0, a.jsx)(o.A, { id: "codex.space.page.revert.title", defaultMessage: "Revert changes?" }),
            })),
            (j[22] = b))
          : (b = j[22]),
        j[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, a.jsx)(m.OO, {
              children: (0, a.jsx)(m.c7, {
                title: b,
                subtitle: (0, a.jsx)(g.rr, {
                  children: (0, a.jsx)(o.A, {
                    id: "codex.space.page.revert.description",
                    defaultMessage:
                      "Copy anything you need before resetting. Local edits will be discarded and the last saved version will load when you're connected.",
                  }),
                }),
              }),
            })),
            (j[23] = y))
          : (y = j[23]),
        j[24] !== U
          ? ((I =
              "failed" === U &&
              (0, a.jsx)(m.OO, {
                children: (0, a.jsx)("p", {
                  className: "text-sm text-danger select-none",
                  role: "alert",
                  children: (0, a.jsx)(o.A, {
                    id: "codex.space.page.revert.failed",
                    defaultMessage: "Couldn't finish resetting this Page. Try again",
                  }),
                }),
              })),
            (j[24] = U),
            (j[25] = I))
          : (I = j[25]),
        j[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)(o.A, { id: "codex.space.page.revert.cancel", defaultMessage: "Cancel" })), (j[26] = x))
          : (x = j[26]),
        j[27] !== M || j[28] !== F
          ? ((w = (0, a.jsx)(s.$, { color: "secondary", disabled: F, onClick: M, type: "button", children: x })),
            (j[27] = M),
            (j[28] = F),
            (j[29] = w))
          : (w = j[29]),
        j[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, a.jsx)(o.A, { id: "codex.space.page.revert.submit", defaultMessage: "Revert changes" })),
            (j[30] = C))
          : (C = j[30]),
        j[31] !== F
          ? ((S = (0, a.jsx)(s.$, { color: "danger", disabled: F, loading: F, type: "submit", children: C })),
            (j[31] = F),
            (j[32] = S))
          : (S = j[32]),
        j[33] !== S || j[34] !== w
          ? ((_ = (0, a.jsx)(m.OO, { children: (0, a.jsxs)(m.Es, { children: [w, S] }) })),
            (j[33] = S),
            (j[34] = w),
            (j[35] = _))
          : (_ = j[35]),
        j[36] !== _ || j[37] !== d || j[38] !== I
          ? ((k = (0, a.jsxs)(m.R4, { as: "form", onSubmit: d, children: [y, I, _] })),
            (j[36] = _),
            (j[37] = d),
            (j[38] = I),
            (j[39] = k))
          : (k = j[39]),
        j[40] !== t || j[41] !== k || j[42] !== n || j[43] !== l
          ? ((A = (0, a.jsxs)(g.lG, { open: !0, onOpenChange: t, children: [n, l, k] })),
            (j[40] = t),
            (j[41] = k),
            (j[42] = n),
            (j[43] = l),
            (j[44] = A))
          : (A = j[44]),
        A
      )
    }
    function x(e) {
      let t,
        n,
        s,
        c,
        u,
        p,
        g,
        m,
        f,
        h,
        v,
        y = (0, r.c)(29),
        { source: I, experience: x, inline: S, onCopy: _, children: k, messageRef: A } = e,
        j = void 0 === S || S
      ;(y[0] !== x ? ((t = (0, a.jsx)(i.vw, { tracker: x, kind: "sync" })), (y[0] = x), (y[1] = t)) : (t = y[1]),
        y[2] !== x || y[3] !== j
          ? ((n = (0, a.jsx)(i.gO, { tracker: x, kind: "sync", recoveryUi: "notice", syncWarningBanner: j })),
            (y[2] = x),
            (y[3] = j),
            (y[4] = n))
          : (n = y[4]),
        y[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(o.A, {
              id: "codex.space.page.revert.notice",
              defaultMessage:
                "<strong>Can't sync your changes.</strong> Please copy your recent edits, then revert to the last saved version",
              values: { strong: C },
            })),
            (y[5] = s))
          : (s = y[5]),
        y[6] !== A
          ? ((c = (0, a.jsx)("span", { className: "flex flex-wrap gap-x-1", ref: A, children: s })),
            (y[6] = A),
            (y[7] = c))
          : (c = y[7]),
        y[8] !== t || y[9] !== n || y[10] !== c
          ? ((u = (0, a.jsxs)(a.Fragment, { children: [t, n, c] })), (y[8] = t), (y[9] = n), (y[10] = c), (y[11] = u))
          : (u = y[11]))
      let T = u
      if (!j) {
        let e
        return (
          y[12] !== T
            ? ((e = (0, a.jsx)("span", { role: "status", children: T })), (y[12] = T), (y[13] = e))
            : (e = y[13]),
          e
        )
      }
      return (
        y[14] !== T
          ? ((p = (0, a.jsx)("div", { role: "status", children: T })), (y[14] = T), (y[15] = p))
          : (p = y[15]),
        y[16] !== k || y[17] !== p
          ? ((g = (0, a.jsxs)("div", { className: "flex flex-col gap-2", children: [p, k] })),
            (y[16] = k),
            (y[17] = p),
            (y[18] = g))
          : (g = y[18]),
        y[19] !== _
          ? ((m = null != _ && (0, a.jsx)(d.i, { buttonText: !0, showIcon: !1, onCopy: _, renderButton: w })),
            (y[19] = _),
            (y[20] = m))
          : (m = y[20]),
        y[21] !== I ? ((f = (0, a.jsx)(b, { fromSyncNotice: !0, source: I })), (y[21] = I), (y[22] = f)) : (f = y[22]),
        y[23] !== f || y[24] !== m
          ? ((h = (0, a.jsxs)(a.Fragment, { children: [m, f] })), (y[23] = f), (y[24] = m), (y[25] = h))
          : (h = y[25]),
        y[26] !== h || y[27] !== g
          ? ((v = (0, a.jsx)(l.l, { variant: "callout", type: "warning", content: g, customCtas: h, wrapCtas: !0 })),
            (y[26] = h),
            (y[27] = g),
            (y[28] = v))
          : (v = y[28]),
        v
      )
    }
    function w(e) {
      return (0, a.jsx)(s.$, { ...e, color: "secondary", size: "recoveryAction" })
    }
    function C(e) {
      return (0, a.jsx)("strong", { children: e })
    }
  },
  rEpj(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl")
    let o = (0, a.T1)(r.u, (e) => new Set())
    n.d(
      t,
      {},
      {
        e: o,
        j: function (e, t) {
          for (let n of e) n.pageId === t.page_id && n.receive(t)
        },
      },
    )
  },
  HjmE(e, t, n) {
    n.d(t, {}, { E: "visualization-file", M: 5e6 })
  },
}
//# sourceMappingURL=509706.8856b8c286.js.map
