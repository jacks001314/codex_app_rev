export const __rspack_esm_ids = [78564]
export const __webpack_modules__ = {
  zc7p() {},
  oN3O(e, o, t) {
    var a = t("fo2r"),
      n = t("OWtl"),
      d = t("WFY2")
    let c = (0, a.z8)("ChatPickerScope", { parent: n.u })
    t.d(
      o,
      {},
      {
        R: c,
        t: async function (e, o) {
          ;(await e.catch(() => (d.v.warning("Failed to select Page chat"), !1))) && o()
        },
      },
    )
  },
  klMk(e, o, t) {
    var a = t("alUj"),
      n = t("niyd"),
      d = t("on57"),
      c = t("vmPg"),
      i = t("fo2r"),
      s = t("Uokk"),
      r = t("YKiz"),
      l = t("ZZgR"),
      m = t("MrQ5"),
      u = t("bVeK"),
      p = t("oN3O")
    function g(e) {
      let o,
        t,
        c,
        i,
        s = (0, n.c)(12),
        { children: r, description: l, disabledReason: m } = e
      if (!m && !l) {
        let e
        return (s[0] !== r ? ((e = (0, a.jsx)(a.Fragment, { children: r })), (s[0] = r), (s[1] = e)) : (e = s[1]), e)
      }
      s[2] !== r
        ? ((o = (0, a.jsx)("span", { className: "truncate", children: r })), (s[2] = r), (s[3] = o))
        : (o = s[3])
      let u = null != m && "shrink-0"
      s[4] !== u ? ((t = (0, d.A)("truncate text-sm text-codex-description", u)), (s[4] = u), (s[5] = t)) : (t = s[5])
      let p = m ?? l
      return (
        s[6] !== t || s[7] !== p
          ? ((c = (0, a.jsx)("span", { className: t, children: p })), (s[6] = t), (s[7] = p), (s[8] = c))
          : (c = s[8]),
        s[9] !== o || s[10] !== c
          ? ((i = (0, a.jsxs)("span", { className: "flex min-w-0 items-center gap-1", children: [o, c] })),
            (s[9] = o),
            (s[10] = c),
            (s[11] = i))
          : (i = s[11]),
        i
      )
    }
    t.d(
      o,
      {},
      {
        Bf: function (e) {
          let o,
            t,
            d,
            c = (0, n.c)(8),
            { disabled: i, disabledReason: m, onClick: p } = e
          return (
            c[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((o = (0, a.jsx)(s.A, { ...r.x.newChat })), (c[0] = o))
              : (o = c[0]),
            c[1] !== m ? ((t = (0, a.jsx)(g, { disabledReason: m, children: o })), (c[1] = m), (c[2] = t)) : (t = c[2]),
            c[3] !== i || c[4] !== m || c[5] !== p || c[6] !== t
              ? ((d = (0, a.jsx)(l.G.Button, {
                  "aria-description": m,
                  LeftIcon: u.JSV,
                  disabled: i,
                  tooltipText: m,
                  onClick: p,
                  children: t,
                })),
                (c[3] = i),
                (c[4] = m),
                (c[5] = p),
                (c[6] = t),
                (c[7] = d))
              : (d = c[7]),
            d
          )
        },
        US: function (e) {
          let o,
            t,
            d,
            c,
            m,
            h,
            f,
            x,
            M = (0, n.c)(21)
          ;(M[0] !== e
            ? (({ children: c, description: o, disabledReason: t, ...d } = e),
              (M[0] = e),
              (M[1] = o),
              (M[2] = t),
              (M[3] = d),
              (M[4] = c))
            : ((o = M[1]), (t = M[2]), (d = M[3]), (c = M[4])),
            M[5] !== c ? ((m = c || (0, a.jsx)(s.A, { ...r.x.untitled })), (M[5] = c), (M[6] = m)) : (m = M[6]))
          let v = m,
            { showChatIcons: T } = (0, i.gh)(p.R).value,
            w = T ? u.OHc : void 0
          M[7] !== v || M[8] !== t
            ? ((h = null == t ? v : (0, a.jsxs)(a.Fragment, { children: [v, (0, a.jsx)("br", {}), t] })),
              (M[7] = v),
              (M[8] = t),
              (M[9] = h))
            : (h = M[9])
          let b = null == t ? "trigger-overflows" : "always"
          return (
            M[10] !== v || M[11] !== o || M[12] !== t
              ? ((f = (0, a.jsx)(g, { description: o, disabledReason: t, children: v })),
                (M[10] = v),
                (M[11] = o),
                (M[12] = t),
                (M[13] = f))
              : (f = M[13]),
            M[14] !== t || M[15] !== d || M[16] !== w || M[17] !== h || M[18] !== b || M[19] !== f
              ? ((x = (0, a.jsx)(l.G.Item, {
                  ...d,
                  "aria-description": t,
                  LeftIcon: w,
                  tooltipText: h,
                  tooltipOpenWhen: b,
                  children: f,
                })),
                (M[14] = t),
                (M[15] = d),
                (M[16] = w),
                (M[17] = h),
                (M[18] = b),
                (M[19] = f),
                (M[20] = x))
              : (x = M[20]),
            x
          )
        },
        k5: function (e) {
          let o,
            t,
            d = (0, n.c)(5),
            { kind: i, children: l } = e,
            u = r.x[i]
          return (
            d[0] !== u
              ? ((o = (0, a.jsx)(m.ms.SectionLabel, { children: (0, a.jsx)(s.A, { ...u }) })), (d[0] = u), (d[1] = o))
              : (o = d[1]),
            d[2] !== l || d[3] !== o
              ? ((t = (0, a.jsx)(c.uB.Group, { heading: o, children: l })), (d[2] = l), (d[3] = o), (d[4] = t))
              : (t = d[4]),
            t
          )
        },
      },
    )
  },
  YKiz(e, o, t) {
    let a = (0, t("H5Qk").YK)({
      options: { id: "floatingComposer.chatOptions", defaultMessage: "Chat options" },
      untitled: { id: "quickChat.mainConversation", defaultMessage: "Chat" },
      newChat: { id: "floatingComposer.newChat", defaultMessage: "New chat" },
      related: { id: "floatingComposer.chatPicker.related", defaultMessage: "Related chats" },
      recent: { id: "floatingComposer.chatPicker.recent", defaultMessage: "Recent" },
      sourcePending: { id: "spacesWorkspace.chat.sourcePending", defaultMessage: "Current chat is busy" },
      targetPending: { id: "spacesWorkspace.chat.targetPending", defaultMessage: "This chat is busy" },
      actionPending: { id: "spacesWorkspace.chat.actionPending", defaultMessage: "Chat action in progress" },
    })
    t.d(o, {}, { x: a })
  },
  mzLv(e, o, t) {
    ;(t("G5p6"),
      t.d(
        o,
        {},
        {
          Q: function (e) {
            return `chatgpt:${e}`
          },
          s: function (e, o) {
            return "local" === o ? e : `${e}:${o}`
          },
        },
      ))
  },
  JBg4(e, o, t) {
    t.d(o, { j: () => y, I: () => b })
    var a = t("AGyq"),
      n = t("H5Qk"),
      d = t("CTWI")
    function c(e) {
      return { title: e.formatMessage(i.title), description: e.formatMessage(i.description) }
    }
    let i = (0, n.YK)({
      title: { id: "codex.command.composer.captureAppshot", defaultMessage: "Capture appshot" },
      description: {
        id: "codex.commandDescription.composer.captureAppshot",
        defaultMessage: "Capture an appshot for the active composer",
      },
    })
    var s = t("XYHU")
    function r(e) {
      return {
        title: e.formatMessage({ id: "codex.command.openOrbit.dot", defaultMessage: "Open your dot" }),
        description: e.formatMessage({
          id: "codex.commandDescription.openOrbit.dot",
          defaultMessage: "Open your dot conversation",
        }),
      }
    }
    var l = t("mSIX")
    let m = (0, n.YK)({
        endCallDescription: {
          id: "codex.commandDescription.realtimeVoice.endCall",
          defaultMessage: "End the active Voice Chat",
        },
        endCallTitle: { id: "codex.command.realtimeVoice.endCall", defaultMessage: "End Voice Chat" },
        realtimeVoiceDescription: {
          id: "codex.commandDescription.realtimeVoice",
          defaultMessage: "Start a Voice Chat from anywhere on desktop",
        },
        realtimeVoiceTitle: { id: "codex.command.realtimeVoice", defaultMessage: "Voice Chat hotkey" },
        toggleMicrophoneMuteDescription: {
          id: "codex.commandDescription.realtimeVoice.toggleMicrophoneMute",
          defaultMessage: "Mute or unmute your microphone during a Voice Chat",
        },
        toggleMicrophoneMuteTitle: {
          id: "codex.command.realtimeVoice.toggleMicrophoneMute",
          defaultMessage: "Toggle Voice Chat microphone",
        },
        toggleOutputMuteDescription: {
          id: "codex.commandDescription.realtimeVoice.toggleOutputMute",
          defaultMessage: "Mute or unmute Voice Chat audio",
        },
        toggleOutputMuteTitle: {
          id: "codex.command.realtimeVoice.toggleOutputMute",
          defaultMessage: "Toggle Voice Chat audio",
        },
      }),
      u = {
        realtimeVoice: { description: m.realtimeVoiceDescription, title: m.realtimeVoiceTitle },
        "realtimeVoice.endCall": { description: m.endCallDescription, title: m.endCallTitle },
        "realtimeVoice.toggleMicrophoneMute": {
          description: m.toggleMicrophoneMuteDescription,
          title: m.toggleMicrophoneMuteTitle,
        },
        "realtimeVoice.toggleOutputMute": {
          description: m.toggleOutputMuteDescription,
          title: m.toggleOutputMuteTitle,
        },
      }
    function p(e) {
      return Object.hasOwn(u, e)
    }
    let g = (0, n.YK)({
        title: { id: "codex.command.importExternalAgent", defaultMessage: "Import from other AI apps" },
        description: {
          id: "codex.commandDescription.importExternalAgent",
          defaultMessage: "Import from other AI apps",
        },
      }),
      h = (0, n.YK)({
        title: { id: "codex.command.personalitySettings", defaultMessage: "Personality" },
        description: {
          id: "codex.commandDescription.personalitySettings",
          defaultMessage: "Adjust tone and response style",
        },
      }),
      f = (0, n.YK)({
        globalDictationHold: {
          id: "settings.keyboardShortcuts.dictation.holdInApp",
          defaultMessage: "Hold to dictate",
        },
        globalDictationSingleTap: {
          id: "settings.keyboardShortcuts.dictation.tapInApp",
          defaultMessage: "Tap to dictate",
        },
      }),
      x = (0, n.zR)({ id: "codex.command.showMiniOverlay", defaultMessage: "Show Mini" }),
      M = (0, n.YK)({
        "codex.command.importPrismToLocal": {
          id: "codex.command.importPrismToLocal",
          defaultMessage: "Import from Prism\u2026",
        },
        "codex.commandMenuTitle.toggleFileTreePanel": {
          id: "codex.commandMenuTitle.toggleFileTreePanel",
          defaultMessage: "Toggle navigation panel",
        },
        "codex.command.meetings.takeNotes": {
          id: "codex.command.meetings.takeNotes",
          defaultMessage: "Meetings: Take notes",
        },
        "codex.command.screenshotToCurrentChat": {
          id: "codex.command.screenshotToCurrentChat",
          defaultMessage: "Screenshot selection to current chat",
        },
        "codex.command.screenshotToNewChat": {
          id: "codex.command.screenshotToNewChat",
          defaultMessage: "Screenshot selection to new chat",
        },
        "codex.command.artifacts.selectTool": {
          id: "codex.command.artifacts.selectTool",
          defaultMessage: "Artifacts: Select",
        },
        "codex.command.artifacts.handTool": {
          id: "codex.command.artifacts.handTool",
          defaultMessage: "Artifacts: Pan",
        },
        "codex.command.canvas.prompt": { id: "codex.command.canvas.prompt", defaultMessage: "Canvas: Ask ChatGPT" },
        "codex.command.artifacts.rectangleTool": {
          id: "codex.command.artifacts.rectangleTool",
          defaultMessage: "Artifacts: Rectangle",
        },
        "codex.command.artifacts.circleTool": {
          id: "codex.command.artifacts.circleTool",
          defaultMessage: "Artifacts: Circle",
        },
        "codex.command.artifacts.arrowTool": {
          id: "codex.command.artifacts.arrowTool",
          defaultMessage: "Artifacts: Arrow",
        },
        "codex.command.artifacts.lineTool": {
          id: "codex.command.artifacts.lineTool",
          defaultMessage: "Artifacts: Line",
        },
        "codex.command.artifacts.textTool": {
          id: "codex.command.artifacts.textTool",
          defaultMessage: "Artifacts: Text",
        },
        "codex.command.artifacts.noteTool": {
          id: "codex.command.artifacts.noteTool",
          defaultMessage: "Artifacts: Note",
        },
        "codex.command.page.addComment": { id: "codex.command.page.addComment", defaultMessage: "Add Page comment" },
        "codex.command.page.formatNumberedList": {
          id: "codex.command.page.formatNumberedList",
          defaultMessage: "Numbered list",
        },
        "codex.command.page.formatBulletedList": {
          id: "codex.command.page.formatBulletedList",
          defaultMessage: "Bulleted list",
        },
        "codex.command.page.formatChecklist": { id: "codex.command.page.formatChecklist", defaultMessage: "Checklist" },
        "codex.command.newThread": { id: "codex.command.newThread", defaultMessage: "New chat" },
        "codex.command.newProjectlessTask": {
          id: "codex.command.newProjectlessTask",
          defaultMessage: "New standalone chat",
        },
        "codex.command.temporaryChat": { id: "codex.command.temporaryChat", defaultMessage: "New Temporary Chat" },
        "codex.command.openThreadInNewWindow": {
          id: "codex.command.openThreadInNewWindow",
          defaultMessage: "Open in new window",
        },
        "codex.command.archiveThread": { id: "codex.command.archiveThread", defaultMessage: "Archive chat" },
        "codex.command.deleteOrbit": { id: "codex.command.deleteOrbit", defaultMessage: "Delete {dot}" },
        "codex.command.toggleOmniDot": { id: "codex.command.toggleOmniDot", defaultMessage: "Toggle Omni Dot" },
        "codex.command.deleteChat": { id: "codex.command.deleteChat", defaultMessage: "Delete chat" },
        "codex.command.markThreadUnread": { id: "codex.command.markThreadUnread", defaultMessage: "Mark as unread" },
        "codex.command.toggleThreadPin": { id: "codex.command.toggleThreadPin", defaultMessage: "Toggle pin" },
        "codex.command.newPrivatePage": { id: "codex.command.newPrivatePage", defaultMessage: "New private page" },
        "codex.command.copyPageLink": { id: "codex.command.copyPageLink", defaultMessage: "Copy document link" },
        "codex.command.copyConversationMarkdown": {
          id: "codex.command.copyConversationMarkdown",
          defaultMessage: "Copy as Markdown",
        },
        "codex.command.copyLastCodeBlock": {
          id: "codex.command.copyLastCodeBlock",
          defaultMessage: "Copy last code block",
        },
        "codex.command.openSideChat": { id: "codex.command.openSideChat", defaultMessage: "Open side chat" },
        "codex.command.focusMainChat": { id: "codex.command.focusMainChat", defaultMessage: "Focus main chat" },
        "codex.command.toggleChatFocus": { id: "codex.command.toggleChatFocus", defaultMessage: "Switch chat focus" },
        "codex.command.focusSideChat": { id: "codex.command.focusSideChat", defaultMessage: "Focus side chat" },
        "codex.command.openControlWindow": {
          id: "codex.command.openControlWindow",
          defaultMessage: "Open control window",
        },
        "codex.command.toggleDebugModal": {
          id: "codex.command.toggleDebugModal",
          defaultMessage: "Toggle debug panel",
        },
        "codex.command.undoAppAction": { id: "codex.command.undoAppAction", defaultMessage: "Undo last action" },
        "codex.command.redoAppAction": { id: "codex.command.redoAppAction", defaultMessage: "Redo last action" },
        "codex.command.reopenClosedTab": {
          id: "codex.command.reopenClosedTab",
          defaultMessage: "Reopen closed panel tab",
        },
        "codex.command.composer.openModelPicker": {
          id: "codex.command.composer.openModelPicker",
          defaultMessage: "Select effort",
        },
        "codex.command.composer.openRecentModels": {
          id: "codex.command.composer.openRecentModels",
          defaultMessage: "Open recent models",
        },
        "codex.command.composer.openProjectPicker": {
          id: "codex.command.composer.openProjectPicker",
          defaultMessage: "Open project picker",
        },
        "codex.command.composer.openEnvironmentPicker": {
          id: "codex.command.composer.openEnvironmentPicker",
          defaultMessage: "Open environment picker",
        },
        "codex.command.composer.toggleDictation": {
          id: "codex.command.composer.toggleDictation",
          defaultMessage: "Toggle composer inline dictation",
        },
        "codex.command.composer.startVoiceMode": {
          id: "codex.command.composer.startVoiceMode",
          defaultMessage: "Toggle voice chat",
        },
        "codex.command.composer.submit": { id: "codex.command.composer.submit", defaultMessage: "Send message" },
        "codex.command.browser.toggleAnnotationMode": {
          id: "codex.command.browser.toggleAnnotationMode",
          defaultMessage: "Toggle annotation mode",
        },
        "codex.command.browser.bookmarkPage": {
          id: "codex.command.browser.bookmarkPage",
          defaultMessage: "Bookmark page",
        },
        "codex.command.page.editSheetLink": {
          id: "codex.command.page.editSheetLink",
          defaultMessage: "Add or edit sheet link",
        },
        "codex.command.presentation.editLink": {
          id: "codex.command.presentation.editLink",
          defaultMessage: "Add or edit slide link",
        },
        "codex.command.presentation.duplicateSelection": {
          id: "codex.command.presentation.duplicateSelection",
          defaultMessage: "Duplicate presentation selection",
        },
        "codex.command.artifact.sendAnnotations": {
          id: "codex.command.artifact.sendAnnotations",
          defaultMessage: "Send annotations",
        },
        "codex.command.composer.submitInBackground": {
          id: "codex.command.composer.submitInBackground",
          defaultMessage: "Send message in background",
        },
        "codex.command.composer.steer": { id: "codex.command.composer.steer", defaultMessage: "Steer prompt" },
        "codex.command.composer.queue": { id: "codex.command.composer.queue", defaultMessage: "Queue prompt" },
        "codex.command.composer.clear": { id: "codex.command.composer.clear", defaultMessage: "Clear prompt" },
        "codex.command.composer.addPhotos": { id: "codex.command.composer.addPhotos", defaultMessage: "Add photos" },
        "codex.command.composer.addFiles": {
          id: "codex.command.composer.addFiles",
          defaultMessage: "Attach files and folders",
        },
        "codex.command.composer.toggleFastMode": {
          id: "codex.command.composer.toggleFastMode",
          defaultMessage: "Cycle speed",
        },
        "codex.command.composer.increaseReasoningEffort": {
          id: "codex.command.composer.increaseReasoningEffort",
          defaultMessage: "Increase reasoning effort",
        },
        "codex.command.composer.decreaseReasoningEffort": {
          id: "codex.command.composer.decreaseReasoningEffort",
          defaultMessage: "Decrease reasoning effort",
        },
        "codex.command.composer.cycleReasoningEffort": {
          id: "codex.command.composer.cycleReasoningEffort",
          defaultMessage: "Cycle reasoning effort",
        },
        "codex.command.composer.togglePlanMode": {
          id: "codex.command.composer.togglePlanMode",
          defaultMessage: "Toggle plan mode",
        },
        "codex.command.composer.toggleWorktreeMode": {
          id: "codex.command.composer.toggleWorktreeMode",
          defaultMessage: "Toggle Local/Worktree",
        },
        "codex.command.composer.cycleHost": { id: "codex.command.composer.cycleHost", defaultMessage: "Cycle host" },
        "codex.command.approval.approve": { id: "codex.command.approval.approve", defaultMessage: "Approve request" },
        "codex.command.approval.decline": { id: "codex.command.approval.decline", defaultMessage: "Decline request" },
        "codex.command.git.commit": { id: "codex.command.git.commit", defaultMessage: "Commit or push" },
        "codex.command.git.createPullRequest": {
          id: "codex.command.git.createPullRequest",
          defaultMessage: "Create PR",
        },
        "codex.command.git.createDraftPullRequest": {
          id: "codex.command.git.createDraftPullRequest",
          defaultMessage: "Create draft PR",
        },
        "codex.command.git.createBranch": { id: "codex.command.git.createBranch", defaultMessage: "Create branch" },
        "codex.command.git.mergePullRequest": { id: "codex.command.git.mergePullRequest", defaultMessage: "Merge PR" },
        "codex.command.git.openPullRequest": {
          id: "codex.command.git.openPullRequest",
          defaultMessage: "Open PR on GitHub",
        },
        "codex.command.git.toggleBlame": { id: "codex.command.git.toggleBlame", defaultMessage: "Toggle Git blame" },
        "codex.command.forkThread": { id: "codex.command.forkThread", defaultMessage: "Branch chat" },
        "codex.command.showMiniOverlay": { id: "codex.command.showMiniOverlay", defaultMessage: "Show Mini" },
        "codex.command.searchChats": { id: "codex.command.searchChats", defaultMessage: "Switch chat\u2026" },
        "codex.command.searchChatsPrevious": {
          id: "codex.command.searchChatsPrevious",
          defaultMessage: "Switch chat (previous)\u2026",
        },
        "codex.command.togglePriorityFilter": {
          id: "codex.command.togglePriorityFilter",
          defaultMessage: "Toggle activity view",
        },
        "codex.command.nextThreadNeedingAttention": {
          id: "codex.command.nextThreadNeedingAttention",
          defaultMessage: "Next chat needing attention",
        },
        "codex.command.previousThread": { id: "codex.command.previousThread", defaultMessage: "Previous sidebar item" },
        "codex.command.previousTab": { id: "codex.command.previousTab", defaultMessage: "Previous tab" },
        "codex.command.previousRecentThread": {
          id: "codex.command.previousRecentThread",
          defaultMessage: "Previous recently viewed chat",
        },
        "codex.command.nextThread": { id: "codex.command.nextThread", defaultMessage: "Next sidebar item" },
        "codex.command.nextTab": { id: "codex.command.nextTab", defaultMessage: "Next tab" },
        "codex.command.nextRecentThread": {
          id: "codex.command.nextRecentThread",
          defaultMessage: "Next recently viewed chat",
        },
        "codex.command.recentThread1": { id: "codex.command.recentThread1", defaultMessage: "Go to recent chat 1" },
        "codex.command.recentThread2": { id: "codex.command.recentThread2", defaultMessage: "Go to recent chat 2" },
        "codex.command.recentThread3": { id: "codex.command.recentThread3", defaultMessage: "Go to recent chat 3" },
        "codex.command.recentThread4": { id: "codex.command.recentThread4", defaultMessage: "Go to recent chat 4" },
        "codex.command.recentThread5": { id: "codex.command.recentThread5", defaultMessage: "Go to recent chat 5" },
        "codex.command.recentThread6": { id: "codex.command.recentThread6", defaultMessage: "Go to recent chat 6" },
        "codex.command.switchToChat": { id: "codex.command.switchToChat", defaultMessage: "Switch to Chat" },
        "codex.command.switchToWork": { id: "codex.command.switchToWork", defaultMessage: "Switch to Work" },
        "codex.command.switchToCodex": { id: "codex.command.switchToCodex", defaultMessage: "Switch to Codex" },
        "codex.command.settings": { id: "codex.command.settings", defaultMessage: "Settings" },
        "codex.command.codexMicroSettings": {
          id: "codex.command.codexMicroSettings",
          defaultMessage: "Codex Micro setup",
        },
        "codex.command.mcpSettings": { id: "codex.command.mcpSettings", defaultMessage: "MCP" },
        "codex.command.keyboardShortcuts": {
          id: "codex.command.keyboardShortcuts",
          defaultMessage: "Open keyboard shortcut settings",
        },
        "codex.command.showKeyboardShortcuts": {
          id: "codex.command.showKeyboardShortcuts",
          defaultMessage: "Show keyboard shortcuts",
        },
        "codex.command.clearAllUnreads": { id: "codex.command.clearAllUnreads", defaultMessage: "Clear all unreads" },
        "codex.command.manageTasks": { id: "codex.command.manageTasks", defaultMessage: "Manage scheduled tasks" },
        "codex.command.forceReloadSkills": {
          id: "codex.command.forceReloadSkills",
          defaultMessage: "Force reload skills",
        },
        "codex.command.openSkills": { id: "codex.command.openSkills", defaultMessage: "Go to skills" },
        "codex.command.newProject": { id: "codex.command.newProject", defaultMessage: "New project" },
        "codex.command.openFolder": { id: "codex.command.openFolder", defaultMessage: "Open folder" },
        "codex.command.toggleSidebar": { id: "codex.command.toggleSidebar", defaultMessage: "Toggle sidebar" },
        "codex.command.togglePinnedSummary": {
          id: "codex.command.togglePinnedSummary",
          defaultMessage: "Toggle pinned summary",
        },
        "codex.command.toggleTerminal": { id: "codex.command.toggleTerminal", defaultMessage: "Open terminal" },
        "codex.command.newTab": { id: "codex.command.newTab", defaultMessage: "New tab" },
        "codex.command.closeOtherTabs": { id: "codex.command.closeOtherTabs", defaultMessage: "Close other tabs" },
        "codex.command.showWorkspaceTabView": { id: "codex.command.showWorkspaceTabView", defaultMessage: "Full view" },
        "codex.command.stepWorkspaceLayout": {
          id: "codex.command.stepWorkspaceLayout",
          defaultMessage: "Cycle workspace layout",
        },
        "codex.command.openReviewTab": { id: "codex.command.openReviewTab", defaultMessage: "Open Changes tab" },
        "codex.command.toggleReviewTab": { id: "codex.command.toggleReviewTab", defaultMessage: "Toggle Changes" },
        "codex.command.toggleReviewPanel": {
          id: "codex.command.toggleReviewPanel",
          defaultMessage: "Toggle Changes panel",
        },
        "codex.command.file.goToDefinition": {
          id: "codex.command.file.goToDefinition",
          defaultMessage: "Go to definition",
        },
        "codex.command.file.findReferences": { id: "codex.command.file.findReferences", defaultMessage: "Find usages" },
        "codex.command.file.navigateBack": {
          id: "codex.command.file.navigateBack",
          defaultMessage: "Go back in file navigation",
        },
        "codex.command.file.navigateForward": {
          id: "codex.command.file.navigateForward",
          defaultMessage: "Go forward in file navigation",
        },
        "codex.command.findInThread": { id: "codex.command.findInThread", defaultMessage: "Find" },
        "codex.command.goToLine": { id: "codex.command.goToLine", defaultMessage: "Go to line" },
        "codex.command.focusBrowserAddressBar": {
          id: "codex.command.focusBrowserAddressBar",
          defaultMessage: "Focus browser address bar",
        },
        "codex.command.navigateBrowserBack": {
          id: "codex.command.navigateBrowserBack",
          defaultMessage: "Browser back",
        },
        "codex.command.navigateBrowserForward": {
          id: "codex.command.navigateBrowserForward",
          defaultMessage: "Browser forward",
        },
        "codex.command.navigateBack": { id: "codex.command.navigateBack", defaultMessage: "Back" },
        "codex.command.navigateForward": { id: "codex.command.navigateForward", defaultMessage: "Forward" },
        "codex.command.logOut": { id: "codex.command.logOut", defaultMessage: "Log out" },
        "codex.command.feedback": { id: "codex.command.feedback", defaultMessage: "Feedback" },
        "codex.command.environmentAction1": {
          id: "codex.command.environmentAction1",
          defaultMessage: "Environment action 1",
        },
        "codex.command.environmentAction2": {
          id: "codex.command.environmentAction2",
          defaultMessage: "Environment action 2",
        },
        "codex.command.environmentAction3": {
          id: "codex.command.environmentAction3",
          defaultMessage: "Environment action 3",
        },
        "codex.command.environmentAction4": {
          id: "codex.command.environmentAction4",
          defaultMessage: "Environment action 4",
        },
        "codex.command.environmentAction5": {
          id: "codex.command.environmentAction5",
          defaultMessage: "Environment action 5",
        },
        "codex.command.environmentAction6": {
          id: "codex.command.environmentAction6",
          defaultMessage: "Environment action 6",
        },
        "codex.command.environmentAction7": {
          id: "codex.command.environmentAction7",
          defaultMessage: "Environment action 7",
        },
        "codex.command.environmentAction8": {
          id: "codex.command.environmentAction8",
          defaultMessage: "Environment action 8",
        },
        "codex.command.environmentAction9": {
          id: "codex.command.environmentAction9",
          defaultMessage: "Environment action 9",
        },
        "codex.command.globalDictationHold": {
          id: "codex.command.globalDictationHold",
          defaultMessage: "Global hold-to-dictate",
        },
        "codex.command.globalDictationSingleTap": {
          id: "codex.command.globalDictationSingleTap",
          defaultMessage: "Global tap-to-dictate",
        },
        "codex.command.spotlightSearch": { id: "codex.command.spotlightSearch", defaultMessage: "Spotlight search" },
        "codex.command.notchVoice": { id: "codex.command.notchVoice", defaultMessage: "Voice in Mini" },
        "codex.command.toggleNotch": { id: "codex.command.toggleNotch", defaultMessage: "Toggle Notch" },
        "codex.command.focusTab1": { id: "codex.command.focusTab1", defaultMessage: "Focus tab 1" },
        "codex.command.focusTab2": { id: "codex.command.focusTab2", defaultMessage: "Focus tab 2" },
        "codex.command.focusTab3": { id: "codex.command.focusTab3", defaultMessage: "Focus tab 3" },
        "codex.command.focusTab4": { id: "codex.command.focusTab4", defaultMessage: "Focus tab 4" },
        "codex.command.focusTab5": { id: "codex.command.focusTab5", defaultMessage: "Focus tab 5" },
        "codex.command.focusTab6": { id: "codex.command.focusTab6", defaultMessage: "Focus tab 6" },
        "codex.command.focusTab7": { id: "codex.command.focusTab7", defaultMessage: "Focus tab 7" },
        "codex.command.focusTab8": { id: "codex.command.focusTab8", defaultMessage: "Focus tab 8" },
        "codex.command.focusTab9": { id: "codex.command.focusTab9", defaultMessage: "Focus tab 9" },
        "codex.command.thread1": { id: "codex.command.thread1", defaultMessage: "Go to chat 1" },
        "codex.command.thread2": { id: "codex.command.thread2", defaultMessage: "Go to chat 2" },
        "codex.command.thread3": { id: "codex.command.thread3", defaultMessage: "Go to chat 3" },
        "codex.command.thread4": { id: "codex.command.thread4", defaultMessage: "Go to chat 4" },
        "codex.command.thread5": { id: "codex.command.thread5", defaultMessage: "Go to chat 5" },
        "codex.command.thread6": { id: "codex.command.thread6", defaultMessage: "Go to chat 6" },
        "codex.command.thread7": { id: "codex.command.thread7", defaultMessage: "Go to chat 7" },
        "codex.command.thread8": { id: "codex.command.thread8", defaultMessage: "Go to chat 8" },
        "codex.command.thread9": { id: "codex.command.thread9", defaultMessage: "Go to chat 9" },
      }),
      v = { ...M, "codex.command.importExternalAgent": g.title, "codex.command.personalitySettings": h.title },
      T = (0, n.YK)({
        "codex.commandMenuTitle.newThread": { id: "codex.commandMenuTitle.newThread", defaultMessage: "New Chat" },
        "codex.commandMenuTitle.newProjectlessTask": {
          id: "codex.commandMenuTitle.newProjectlessTask",
          defaultMessage: "New standalone chat",
        },
        "codex.commandMenuTitle.openThreadInNewWindow": {
          id: "codex.commandMenuTitle.openThreadInNewWindow",
          defaultMessage: "Open in New Window",
        },
        "codex.commandMenuTitle.archiveThread": {
          id: "codex.commandMenuTitle.archiveThread",
          defaultMessage: "Archive chat",
        },
        "codex.commandMenuTitle.toggleThreadPin": {
          id: "codex.commandMenuTitle.toggleThreadPin",
          defaultMessage: "Pin/unpin chat",
        },
        "codex.commandMenuTitle.previousThread": {
          id: "codex.commandMenuTitle.previousThread",
          defaultMessage: "Previous Sidebar Item",
        },
        "codex.commandMenuTitle.nextThread": {
          id: "codex.commandMenuTitle.nextThread",
          defaultMessage: "Next Sidebar Item",
        },
        "codex.commandMenuTitle.settings": { id: "codex.commandMenuTitle.settings", defaultMessage: "Settings\u2026" },
        "codex.commandMenuTitle.showKeyboardShortcuts": {
          id: "codex.commandMenuTitle.showKeyboardShortcuts",
          defaultMessage: "Keyboard Shortcuts",
        },
        "codex.commandMenuTitle.newProject": {
          id: "codex.commandMenuTitle.newProject",
          defaultMessage: "New Project\u2026",
        },
        "codex.commandMenuTitle.openFolder": {
          id: "codex.commandMenuTitle.openFolder",
          defaultMessage: "Open Folder\u2026",
        },
        "codex.commandMenuTitle.toggleSidebar": {
          id: "codex.commandMenuTitle.toggleSidebar",
          defaultMessage: "Toggle Sidebar",
        },
        "codex.commandMenuTitle.togglePinnedSummary": {
          id: "codex.commandMenuTitle.togglePinnedSummary",
          defaultMessage: "Toggle Pinned Summary",
        },
        "codex.commandMenuTitle.toggleTerminal": {
          id: "codex.commandMenuTitle.toggleTerminal",
          defaultMessage: "Open Terminal",
        },
        "codex.commandMenuTitle.newTab": { id: "codex.commandMenuTitle.newTab", defaultMessage: "New tab" },
        "codex.commandMenuTitle.toggleReviewPanel": {
          id: "codex.commandMenuTitle.toggleReviewPanel",
          defaultMessage: "Toggle Changes Panel",
        },
        "codex.commandMenuTitle.findInThread": { id: "codex.commandMenuTitle.findInThread", defaultMessage: "Find" },
        "codex.commandMenuTitle.focusBrowserAddressBar": {
          id: "codex.commandMenuTitle.focusBrowserAddressBar",
          defaultMessage: "Focus Browser Address Bar",
        },
        "codex.commandMenuTitle.navigateBack": { id: "codex.commandMenuTitle.navigateBack", defaultMessage: "Back" },
        "codex.commandMenuTitle.navigateForward": {
          id: "codex.commandMenuTitle.navigateForward",
          defaultMessage: "Forward",
        },
        "codex.commandMenuTitle.logOut": { id: "codex.commandMenuTitle.logOut", defaultMessage: "Log Out" },
        "codex.commandMenuTitle.thread1": { id: "codex.commandMenuTitle.thread1", defaultMessage: "Go to Chat 1" },
        "codex.commandMenuTitle.thread2": { id: "codex.commandMenuTitle.thread2", defaultMessage: "Go to Chat 2" },
        "codex.commandMenuTitle.thread3": { id: "codex.commandMenuTitle.thread3", defaultMessage: "Go to Chat 3" },
        "codex.commandMenuTitle.thread4": { id: "codex.commandMenuTitle.thread4", defaultMessage: "Go to Chat 4" },
        "codex.commandMenuTitle.thread5": { id: "codex.commandMenuTitle.thread5", defaultMessage: "Go to Chat 5" },
        "codex.commandMenuTitle.thread6": { id: "codex.commandMenuTitle.thread6", defaultMessage: "Go to Chat 6" },
        "codex.commandMenuTitle.thread7": { id: "codex.commandMenuTitle.thread7", defaultMessage: "Go to Chat 7" },
        "codex.commandMenuTitle.thread8": { id: "codex.commandMenuTitle.thread8", defaultMessage: "Go to Chat 8" },
        "codex.commandMenuTitle.thread9": { id: "codex.commandMenuTitle.thread9", defaultMessage: "Go to Chat 9" },
        "codex.commandMenuTitle.copyDeeplink": {
          id: "codex.commandMenuTitle.copyDeeplink",
          defaultMessage: "Copy deeplink",
        },
        "codex.commandMenuTitle.copyWorkingDirectory": {
          id: "codex.commandMenuTitle.copyWorkingDirectory",
          defaultMessage: "Copy working directory",
        },
        "codex.commandMenuTitle.closeTab": { id: "codex.commandMenuTitle.closeTab", defaultMessage: "Close Tab" },
        "codex.commandMenuTitle.closeWindow": { id: "codex.commandMenuTitle.closeWindow", defaultMessage: "Close" },
        "codex.commandMenuTitle.reloadBrowserPage": {
          id: "codex.commandMenuTitle.reloadBrowserPage",
          defaultMessage: "Reload Browser Page",
        },
        "codex.commandMenuTitle.hardReloadBrowserPage": {
          id: "codex.commandMenuTitle.hardReloadBrowserPage",
          defaultMessage: "Force Reload Browser Page",
        },
        "codex.commandMenuTitle.newWindow": { id: "codex.commandMenuTitle.newWindow", defaultMessage: "New Window" },
        "codex.commandMenuTitle.openCommandMenu": {
          id: "codex.commandMenuTitle.openCommandMenu",
          defaultMessage: "Open command menu",
        },
        "codex.commandMenuTitle.searchChats": {
          id: "codex.commandMenuTitle.searchChats",
          defaultMessage: "Search Chats\u2026",
        },
        "codex.commandMenuTitle.searchFiles": {
          id: "codex.commandMenuTitle.searchFiles",
          defaultMessage: "Search Files\u2026",
        },
        "codex.commandMenuTitle.renameThread": {
          id: "codex.commandMenuTitle.renameThread",
          defaultMessage: "Rename chat",
        },
        "codex.commandMenuTitle.toggleFileTreePanel": M["codex.commandMenuTitle.toggleFileTreePanel"],
        "codex.commandMenuTitle.toggleTraceRecording": {
          id: "codex.commandMenuTitle.toggleTraceRecording",
          defaultMessage: "Start Trace Recording",
        },
      }),
      w = {
        ...(0, n.YK)({
          "codex.commandDescription.importPrismToLocal": {
            id: "codex.commandDescription.importPrismToLocal",
            defaultMessage: "Edit and compile a local copy of your Prism project",
          },
          "codex.commandDescription.meetings.takeNotes": {
            id: "codex.commandDescription.meetings.takeNotes",
            defaultMessage: "Start taking notes with Meetings on this device",
          },
          "codex.commandDescription.screenshotToCurrentChat": {
            id: "codex.commandDescription.screenshotToCurrentChat",
            defaultMessage: "Select a screen area and attach its image to the current chat without sending",
          },
          "codex.commandDescription.screenshotToNewChat": {
            id: "codex.commandDescription.screenshotToNewChat",
            defaultMessage: "Select a screen area and attach its image to a new chat without sending",
          },
          "codex.commandDescription.artifacts.selectTool": {
            id: "codex.commandDescription.artifacts.selectTool",
            defaultMessage: "Select and move artifact elements",
          },
          "codex.commandDescription.artifacts.handTool": {
            id: "codex.commandDescription.artifacts.handTool",
            defaultMessage: "Pan the artifact viewport",
          },
          "codex.commandDescription.canvas.prompt": {
            id: "codex.commandDescription.canvas.prompt",
            defaultMessage: "Open a Canvas prompt at the pointer",
          },
          "codex.commandDescription.artifacts.rectangleTool": {
            id: "codex.commandDescription.artifacts.rectangleTool",
            defaultMessage: "Add rectangles to Canvas, Slides, or Sheets",
          },
          "codex.commandDescription.artifacts.circleTool": {
            id: "codex.commandDescription.artifacts.circleTool",
            defaultMessage: "Add circles and ovals to Canvas, Slides, or Sheets",
          },
          "codex.commandDescription.artifacts.arrowTool": {
            id: "codex.commandDescription.artifacts.arrowTool",
            defaultMessage: "Add arrows to Canvas, Slides, or Sheets",
          },
          "codex.commandDescription.artifacts.lineTool": {
            id: "codex.commandDescription.artifacts.lineTool",
            defaultMessage: "Add lines to Canvas, Slides, or Sheets",
          },
          "codex.commandDescription.artifacts.textTool": {
            id: "codex.commandDescription.artifacts.textTool",
            defaultMessage: "Add text to Canvas, Slides, or Sheets",
          },
          "codex.commandDescription.artifacts.noteTool": {
            id: "codex.commandDescription.artifacts.noteTool",
            defaultMessage: "Place sticky notes on the Canvas",
          },
          "codex.commandDescription.page.addComment": {
            id: "codex.commandDescription.page.addComment",
            defaultMessage: "Comment on selected Page content or the word at the cursor",
          },
          "codex.commandDescription.page.formatNumberedList": {
            id: "codex.commandDescription.page.formatNumberedList",
            defaultMessage: "Format the selected Page text as a numbered list",
          },
          "codex.commandDescription.page.formatBulletedList": {
            id: "codex.commandDescription.page.formatBulletedList",
            defaultMessage: "Format the selected Page text as a bulleted list",
          },
          "codex.commandDescription.page.formatChecklist": {
            id: "codex.commandDescription.page.formatChecklist",
            defaultMessage: "Toggle checklist formatting for the selected Page text",
          },
          "codex.commandDescription.newThread": {
            id: "codex.commandDescription.newThread",
            defaultMessage: "Start a new chat",
          },
          "codex.commandDescription.newProjectlessTask": {
            id: "codex.commandDescription.newProjectlessTask",
            defaultMessage: "Start a new chat outside of any project",
          },
          "codex.commandDescription.temporaryChat": {
            id: "codex.commandDescription.temporaryChat",
            defaultMessage: "Start a chat that won't appear in history",
          },
          "codex.commandDescription.openThreadInNewWindow": {
            id: "codex.commandDescription.openThreadInNewWindow",
            defaultMessage: "Open the current chat in a new window",
          },
          "codex.commandDescription.archiveThread": {
            id: "codex.commandDescription.archiveThread",
            defaultMessage: "Archive the current chat",
          },
          "codex.commandDescription.deleteOrbit": {
            id: "codex.commandDescription.deleteOrbit",
            defaultMessage: "Confirm deletion of your {dot}",
          },
          "codex.commandDescription.toggleOmniDot": {
            id: "codex.commandDescription.toggleOmniDot",
            defaultMessage: "Open or close your Dot sidebar",
          },
          "codex.commandDescription.deleteChat": {
            id: "codex.commandDescription.deleteChat",
            defaultMessage: "Confirm deletion of the current chat",
          },
          "codex.commandDescription.markThreadUnread": {
            id: "codex.commandDescription.markThreadUnread",
            defaultMessage: "Mark the current chat as unread",
          },
          "codex.commandDescription.toggleThreadPin": {
            id: "codex.commandDescription.toggleThreadPin",
            defaultMessage: "Pin or unpin the current chat",
          },
          "codex.commandDescription.newPrivatePage": {
            id: "codex.commandDescription.newPrivatePage",
            defaultMessage: "Create a new private page",
          },
          "codex.commandDescription.copyPageLink": {
            id: "codex.commandDescription.copyPageLink",
            defaultMessage: "Copy the current document\u2019s link to the clipboard",
          },
          "codex.commandDescription.copyConversationMarkdown": {
            id: "codex.commandDescription.copyConversationMarkdown",
            defaultMessage: "Copy the current chat as Markdown",
          },
          "codex.commandDescription.copyLastCodeBlock": {
            id: "codex.commandDescription.copyLastCodeBlock",
            defaultMessage: "Copy the last assistant code block in the current chat",
          },
          "codex.commandDescription.openSideChat": {
            id: "codex.commandDescription.openSideChat",
            defaultMessage: "Open the current chat in a side chat",
          },
          "codex.commandDescription.focusMainChat": {
            id: "codex.commandDescription.focusMainChat",
            defaultMessage: "Move keyboard focus to the main chat composer",
          },
          "codex.commandDescription.toggleChatFocus": {
            id: "codex.commandDescription.toggleChatFocus",
            defaultMessage: "Move keyboard focus between the main chat and an open side chat",
          },
          "codex.commandDescription.focusSideChat": {
            id: "codex.commandDescription.focusSideChat",
            defaultMessage: "Move keyboard focus to an open side chat composer",
          },
          "codex.commandDescription.openControlWindow": {
            id: "codex.commandDescription.openControlWindow",
            defaultMessage: "Open the voice chat control window",
          },
          "codex.commandDescription.toggleDebugModal": {
            id: "codex.commandDescription.toggleDebugModal",
            defaultMessage: "Show or hide the internal debug panel",
          },
          "codex.commandDescription.undoAppAction": {
            id: "codex.commandDescription.undoAppAction",
            defaultMessage: "Undo the most recent app action",
          },
          "codex.commandDescription.redoAppAction": {
            id: "codex.commandDescription.redoAppAction",
            defaultMessage: "Redo the most recently undone app action",
          },
          "codex.commandDescription.reopenClosedTab": {
            id: "codex.commandDescription.reopenClosedTab",
            defaultMessage: "Reopen the most recently closed panel tab",
          },
          "codex.commandDescription.composer.openModelPicker": {
            id: "codex.commandDescription.composer.openModelPicker",
            defaultMessage: "Open the composer controls for model effort",
          },
          "codex.commandDescription.composer.openRecentModels": {
            id: "codex.commandDescription.composer.openRecentModels",
            defaultMessage: "Open recently used model, effort, and speed combinations",
          },
          "codex.commandDescription.composer.openProjectPicker": {
            id: "codex.commandDescription.composer.openProjectPicker",
            defaultMessage: "Open the composer project picker",
          },
          "codex.commandDescription.composer.openEnvironmentPicker": {
            id: "codex.commandDescription.composer.openEnvironmentPicker",
            defaultMessage: "Open the composer environment picker",
          },
          "codex.commandDescription.composer.toggleDictation": {
            id: "codex.commandDescription.composer.toggleDictation",
            defaultMessage: "Start or stop dictation in the chat composer",
          },
          "codex.commandDescription.composer.startVoiceMode": {
            id: "codex.commandDescription.composer.startVoiceMode",
            defaultMessage: "Start or stop voice chat",
          },
          "codex.commandDescription.composer.submit": {
            id: "codex.commandDescription.composer.submit",
            defaultMessage: "Send the current composer message",
          },
          "codex.commandDescription.browser.toggleAnnotationMode": {
            id: "codex.commandDescription.browser.toggleAnnotationMode",
            defaultMessage: "Enter or leave annotation mode in the browser",
          },
          "codex.commandDescription.browser.bookmarkPage": {
            id: "codex.commandDescription.browser.bookmarkPage",
            defaultMessage: "Save or edit the current browser page in bookmarks",
          },
          "codex.commandDescription.page.editSheetLink": {
            id: "codex.commandDescription.page.editSheetLink",
            defaultMessage: "Add or edit a link in the active spreadsheet cell",
          },
          "codex.commandDescription.presentation.editLink": {
            id: "codex.commandDescription.presentation.editLink",
            defaultMessage: "Add or edit a link in the current slide selection",
          },
          "codex.commandDescription.presentation.duplicateSelection": {
            id: "codex.commandDescription.presentation.duplicateSelection",
            defaultMessage: "Make a copy of the selected objects on the current slide",
          },
          "codex.commandDescription.artifact.sendAnnotations": {
            id: "codex.commandDescription.artifact.sendAnnotations",
            defaultMessage: "Send pending annotations in the focused artifact",
          },
          "codex.commandDescription.composer.submitInBackground": {
            id: "codex.commandDescription.composer.submitInBackground",
            defaultMessage: "Send the current composer message without opening its chat",
          },
          "codex.commandDescription.composer.steer": {
            id: "codex.commandDescription.composer.steer",
            defaultMessage: "Submit the current composer prompt as a steering message",
          },
          "codex.commandDescription.composer.queue": {
            id: "codex.commandDescription.composer.queue",
            defaultMessage: "Submit the current composer prompt as a queued message",
          },
          "codex.commandDescription.composer.clear": {
            id: "codex.commandDescription.composer.clear",
            defaultMessage: "Clear the current composer prompt",
          },
          "codex.commandDescription.composer.addPhotos": {
            id: "codex.commandDescription.composer.addPhotos",
            defaultMessage: "Add photos to the active composer",
          },
          "codex.commandDescription.composer.addFiles": {
            id: "codex.commandDescription.composer.addFiles",
            defaultMessage: "Attach files and folders to the active composer",
          },
          "codex.commandDescription.composer.toggleFastMode": {
            id: "codex.commandDescription.composer.toggleFastMode",
            defaultMessage: "Cycle through available speeds: Standard, Fast, and Ultrafast",
          },
          "codex.commandDescription.composer.increaseReasoningEffort": {
            id: "codex.commandDescription.composer.increaseReasoningEffort",
            defaultMessage: "Increase the current composer reasoning effort",
          },
          "codex.commandDescription.composer.decreaseReasoningEffort": {
            id: "codex.commandDescription.composer.decreaseReasoningEffort",
            defaultMessage: "Decrease the current composer reasoning effort",
          },
          "codex.commandDescription.composer.cycleReasoningEffort": {
            id: "codex.commandDescription.composer.cycleReasoningEffort",
            defaultMessage: "Cycle through composer reasoning effort options",
          },
          "codex.commandDescription.composer.togglePlanMode": {
            id: "codex.commandDescription.composer.togglePlanMode",
            defaultMessage: "Turn plan mode on or off in the current composer",
          },
          "codex.commandDescription.composer.toggleWorktreeMode": {
            id: "codex.commandDescription.composer.toggleWorktreeMode",
            defaultMessage: "Switch the current composer between local and a new worktree",
          },
          "codex.commandDescription.composer.cycleHost": {
            id: "codex.commandDescription.composer.cycleHost",
            defaultMessage: "Cycle the new chat between this computer and available remote machines",
          },
          "codex.commandDescription.approval.approve": {
            id: "codex.commandDescription.approval.approve",
            defaultMessage: "Approve the active request",
          },
          "codex.commandDescription.approval.decline": {
            id: "codex.commandDescription.approval.decline",
            defaultMessage: "Decline the active request",
          },
          "codex.commandDescription.git.commit": {
            id: "codex.commandDescription.git.commit",
            defaultMessage: "Open commit or push options",
          },
          "codex.commandDescription.git.createPullRequest": {
            id: "codex.commandDescription.git.createPullRequest",
            defaultMessage: "Open pull request creation options",
          },
          "codex.commandDescription.git.createDraftPullRequest": {
            id: "codex.commandDescription.git.createDraftPullRequest",
            defaultMessage: "Open draft pull request creation options",
          },
          "codex.commandDescription.git.createBranch": {
            id: "codex.commandDescription.git.createBranch",
            defaultMessage: "Open branch creation options",
          },
          "codex.commandDescription.git.mergePullRequest": {
            id: "codex.commandDescription.git.mergePullRequest",
            defaultMessage: "Open pull request merge options",
          },
          "codex.commandDescription.git.openPullRequest": {
            id: "codex.commandDescription.git.openPullRequest",
            defaultMessage: "Open the pull request linked to the current chat",
          },
          "codex.commandDescription.git.toggleBlame": {
            id: "codex.commandDescription.git.toggleBlame",
            defaultMessage: "Show or hide Git authors and commits in files",
          },
          "codex.commandDescription.forkThread": {
            id: "codex.commandDescription.forkThread",
            defaultMessage: "Branch the current chat",
          },
          "codex.commandDescription.showMiniOverlay": {
            id: "codex.commandDescription.showMiniOverlay",
            defaultMessage: "Show Mini from anywhere",
          },
          "codex.commandDescription.nextThreadNeedingAttention": {
            id: "codex.commandDescription.nextThreadNeedingAttention",
            defaultMessage: "Switch to the next chat awaiting input or with unread activity",
          },
          "codex.commandDescription.previousThread": {
            id: "codex.commandDescription.previousThread",
            defaultMessage: "Switch to the previous sidebar item",
          },
          "codex.commandDescription.previousTab": {
            id: "codex.commandDescription.previousTab",
            defaultMessage: "Switch to the previous tab",
          },
          "codex.commandDescription.previousRecentThread": {
            id: "codex.commandDescription.previousRecentThread",
            defaultMessage: "Cycle to the previous recently viewed chat",
          },
          "codex.commandDescription.nextThread": {
            id: "codex.commandDescription.nextThread",
            defaultMessage: "Switch to the next sidebar item",
          },
          "codex.commandDescription.nextTab": {
            id: "codex.commandDescription.nextTab",
            defaultMessage: "Switch to the next tab",
          },
          "codex.commandDescription.nextRecentThread": {
            id: "codex.commandDescription.nextRecentThread",
            defaultMessage: "Cycle to the next recently viewed chat",
          },
          "codex.commandDescription.recentThreadSlot": {
            id: "codex.commandDescription.recentThreadSlot",
            defaultMessage: "Open the recently updated chat in this shortcut slot",
          },
          "codex.commandDescription.switchToChat": {
            id: "codex.commandDescription.switchToChat",
            defaultMessage: "Switch to Chat",
          },
          "codex.commandDescription.switchToWork": {
            id: "codex.commandDescription.switchToWork",
            defaultMessage: "Switch to Work",
          },
          "codex.commandDescription.switchToCodex": {
            id: "codex.commandDescription.switchToCodex",
            defaultMessage: "Switch to Codex",
          },
          "codex.commandDescription.settings": {
            id: "codex.commandDescription.settings",
            defaultMessage: "Open {appName} settings",
          },
          "codex.commandDescription.codexMicroSettings": {
            id: "codex.commandDescription.codexMicroSettings",
            defaultMessage: "Open Codex Micro setup",
          },
          "codex.commandDescription.mcpSettings": {
            id: "codex.commandDescription.mcpSettings",
            defaultMessage: "Configure MCP servers",
          },
          "codex.commandDescription.keyboardShortcuts": {
            id: "codex.commandDescription.keyboardShortcuts",
            defaultMessage: "Customize keyboard shortcuts",
          },
          "codex.commandDescription.showKeyboardShortcuts": {
            id: "codex.commandDescription.showKeyboardShortcuts",
            defaultMessage: "Open the keyboard shortcut reference",
          },
          "codex.commandDescription.clearAllUnreads": {
            id: "codex.commandDescription.clearAllUnreads",
            defaultMessage: "Mark all chats and scheduled task updates as read",
          },
          "codex.commandDescription.manageTasks": {
            id: "codex.commandDescription.manageTasks",
            defaultMessage: "Open the list of scheduled tasks",
          },
          "codex.commandDescription.forceReloadSkills": {
            id: "codex.commandDescription.forceReloadSkills",
            defaultMessage: "Refresh the skill catalog for the current context",
          },
          "codex.commandDescription.openSkills": {
            id: "codex.commandDescription.openSkills",
            defaultMessage: "Browse installed and recommended skills",
          },
          "codex.commandDescription.newProject": {
            id: "codex.commandDescription.newProject",
            defaultMessage: "Create a project",
          },
          "codex.commandDescription.openFolder": {
            id: "codex.commandDescription.openFolder",
            defaultMessage: "Add a local project to {appName}",
          },
          "codex.commandDescription.toggleSidebar": {
            id: "codex.commandDescription.toggleSidebar",
            defaultMessage: "Show or hide the sidebar",
          },
          "codex.commandDescription.togglePinnedSummary": {
            id: "codex.commandDescription.togglePinnedSummary",
            defaultMessage: "Show or hide the pinned summary",
          },
          "codex.commandDescription.toggleTerminal": {
            id: "codex.commandDescription.toggleTerminal",
            defaultMessage: "Open the terminal panel",
          },
          "codex.commandDescription.newTab": {
            id: "codex.commandDescription.newTab",
            defaultMessage: "Open a new tab",
          },
          "codex.commandDescription.closeOtherTabs": {
            id: "codex.commandDescription.closeOtherTabs",
            defaultMessage: "Close all tabs except the active tab",
          },
          "codex.commandDescription.showWorkspaceTabView": {
            id: "codex.commandDescription.showWorkspaceTabView",
            defaultMessage: "Enter or exit full view",
          },
          "codex.commandDescription.stepWorkspaceLayout": {
            id: "codex.commandDescription.stepWorkspaceLayout",
            defaultMessage: "Step from full view to split view, hide tabs, or show tabs beside Chat",
          },
          "codex.commandDescription.openReviewTab": {
            id: "codex.commandDescription.openReviewTab",
            defaultMessage: "Open the Changes tab",
          },
          "codex.commandDescription.toggleReviewTab": {
            id: "codex.commandDescription.toggleReviewTab",
            defaultMessage: "Show or hide Changes for the current Git-backed chat",
          },
          "codex.commandDescription.toggleReviewPanel": {
            id: "codex.commandDescription.toggleReviewPanel",
            defaultMessage: "Show or hide Changes for the current chat",
          },
          "codex.commandDescription.file.goToDefinition": {
            id: "codex.commandDescription.file.goToDefinition",
            defaultMessage: "Open the definition of the selected file symbol",
          },
          "codex.commandDescription.file.findReferences": {
            id: "codex.commandDescription.file.findReferences",
            defaultMessage: "Find usages of the selected file symbol",
          },
          "codex.commandDescription.file.navigateBack": {
            id: "codex.commandDescription.file.navigateBack",
            defaultMessage: "Return to the previous file location",
          },
          "codex.commandDescription.file.navigateForward": {
            id: "codex.commandDescription.file.navigateForward",
            defaultMessage: "Return to the next file location",
          },
          "codex.commandDescription.findInThread": {
            id: "codex.commandDescription.findInThread",
            defaultMessage: "Search the current chat",
          },
          "codex.commandDescription.goToLine": {
            id: "codex.commandDescription.goToLine",
            defaultMessage: "Go to a line in the current file",
          },
          "codex.commandDescription.focusBrowserAddressBar": {
            id: "codex.commandDescription.focusBrowserAddressBar",
            defaultMessage: "Focus the in-app browser address bar",
          },
          "codex.commandDescription.navigateBrowserBack": {
            id: "codex.commandDescription.navigateBrowserBack",
            defaultMessage: "Go back in browser history",
          },
          "codex.commandDescription.navigateBrowserForward": {
            id: "codex.commandDescription.navigateBrowserForward",
            defaultMessage: "Go forward in browser history",
          },
          "codex.commandDescription.navigateBack": {
            id: "codex.commandDescription.navigateBack",
            defaultMessage: "Go back in navigation history",
          },
          "codex.commandDescription.navigateForward": {
            id: "codex.commandDescription.navigateForward",
            defaultMessage: "Go forward in navigation history",
          },
          "codex.commandDescription.logOut": {
            id: "codex.commandDescription.logOut",
            defaultMessage: "Sign out of {appName}",
          },
          "codex.commandDescription.feedback": {
            id: "codex.commandDescription.feedback",
            defaultMessage: "Send product feedback to the ChatGPT team",
          },
          "codex.commandDescription.environmentActionSlot": {
            id: "codex.commandDescription.environmentActionSlot",
            defaultMessage: "Run the environment action in this shortcut slot",
          },
          "codex.commandDescription.spotlightSearch": {
            id: "codex.commandDescription.spotlightSearch",
            defaultMessage: "Open Spotlight search from anywhere on desktop",
          },
          "codex.commandDescription.notchVoice": {
            id: "codex.commandDescription.notchVoice",
            defaultMessage: "Start voice in Mini or show the ongoing call",
          },
          "codex.commandDescription.toggleNotch": {
            id: "codex.commandDescription.toggleNotch",
            defaultMessage: "Expand or collapse the notch from anywhere",
          },
          "codex.commandDescription.globalDictationHold": {
            id: "codex.commandDescription.globalDictationHold",
            defaultMessage: "Hold to dictate, release to finish. Double-tap for hands-free, tap to finish.",
          },
          "codex.commandDescription.globalDictationSingleTap": {
            id: "codex.commandDescription.globalDictationSingleTap",
            defaultMessage: "Press once to start, again to finish",
          },
          "codex.commandDescription.copyDeeplink": {
            id: "codex.commandDescription.copyDeeplink",
            defaultMessage: "Copy a deeplink to the current chat",
          },
          "codex.commandDescription.copyWorkingDirectory": {
            id: "codex.commandDescription.copyWorkingDirectory",
            defaultMessage: "Copy the current chat working directory",
          },
          "codex.commandDescription.closeTab": {
            id: "codex.commandDescription.closeTab",
            defaultMessage: "Close the active tab",
          },
          "codex.commandDescription.closeWindow": {
            id: "codex.commandDescription.closeWindow",
            defaultMessage: "Close the active window",
          },
          "codex.commandDescription.reloadBrowserPage": {
            id: "codex.commandDescription.reloadBrowserPage",
            defaultMessage: "Reload the active browser page",
          },
          "codex.commandDescription.hardReloadBrowserPage": {
            id: "codex.commandDescription.hardReloadBrowserPage",
            defaultMessage: "Force reload the active browser page",
          },
          "codex.commandDescription.newWindow": {
            id: "codex.commandDescription.newWindow",
            defaultMessage: "Open a new window",
          },
          "codex.commandDescription.openCommandMenu": {
            id: "codex.commandDescription.openCommandMenu",
            defaultMessage: "Open the command menu",
          },
          "codex.commandDescription.searchChats": {
            id: "codex.commandDescription.searchChats",
            defaultMessage: "Search and switch to a chat",
          },
          "codex.commandDescription.searchChatsPrevious": {
            id: "codex.commandDescription.searchChatsPrevious",
            defaultMessage: "Open the chat picker and cycle backward through chats",
          },
          "codex.commandDescription.togglePriorityFilter": {
            id: "codex.commandDescription.togglePriorityFilter",
            defaultMessage: "Turn the sidebar activity view on or off",
          },
          "codex.commandDescription.searchFiles": {
            id: "codex.commandDescription.searchFiles",
            defaultMessage: "Search files",
          },
          "codex.commandDescription.renameThread": {
            id: "codex.commandDescription.renameThread",
            defaultMessage: "Rename the current chat",
          },
          "codex.commandDescription.toggleFileTreePanel": {
            id: "codex.commandDescription.toggleFileTreePanel",
            defaultMessage: "Show or hide a page's navigation, or the code viewer's file tree",
          },
          "codex.commandDescription.toggleTraceRecording": {
            id: "codex.commandDescription.toggleTraceRecording",
            defaultMessage: "Start or stop trace recording",
          },
          "codex.commandDescription.focusTab": {
            id: "codex.commandDescription.focusTab",
            defaultMessage: "Focus the tab at this position in the chat tab strip",
          },
          "codex.commandDescription.threadSlot": {
            id: "codex.commandDescription.threadSlot",
            defaultMessage: "Open the visible chat in this shortcut slot",
          },
        }),
        "codex.commandDescription.importExternalAgent": g.description,
        "codex.commandDescription.personalitySettings": h.description,
      }
    function b(e, o, t = !1, n) {
      if (
        ("globalDictationHold" === e.id || "globalDictationSingleTap" === e.id) &&
        !(0, a.uL)(e, s.qH[n ?? (0, s.tR)()])
      )
        return o.formatMessage(f[e.id])
      if ("openOrbit" === e.id) return r(o).title
      if ("focusPageBlockControls" === e.id) return (0, l.F)(o).title
      if ("openAvatarOverlay" === e.id && t) return o.formatMessage(x)
      if ("composer.captureAppshot" === e.id) return c(o).title
      if ("titleIntlId" in e) {
        var d
        let t
        return D(v, e.titleIntlId)
          ? o.formatMessage(v[e.titleIntlId], { dot: "dot" })
          : null == (t = p((d = e.id)) ? u[d] : null)
            ? ""
            : o.formatMessage(t.title)
      }
      return o.formatMessage(T[e.electron.menuTitleIntlId])
    }
    function y(e, o, t, n = !1, i) {
      var s
      let m
      if ("openOrbit" === e.id) return r(o)
      if ("focusPageBlockControls" === e.id) return (0, l.F)(o)
      if ("composer.captureAppshot" === e.id) return c(o)
      if ("toggleSidePanel" === e.id)
        return {
          title:
            t?.title ??
            o.formatMessage({
              id: "codex.command.toggleWorkspaceTabs",
              defaultMessage: "Switch between Chat and tabs",
            }),
          description:
            t?.description ??
            o.formatMessage({
              id: "codex.commandDescription.toggleWorkspaceTabs",
              defaultMessage: "Switch between Chat and tabs in full view, or show or hide tabs in split view",
            }),
        }
      let g = (0, a.yF)(e)
        ? D(w, e.descriptionIntlId)
          ? o.formatMessage(w[e.descriptionIntlId], { appName: d.C, dot: "dot" })
          : null == (m = p((s = e.id)) ? u[s] : null)
            ? ""
            : o.formatMessage(m.description)
        : ""
      return {
        title: "openAvatarOverlay" === e.id && n ? o.formatMessage(x) : (t?.title ?? b(e, o, !1, i)),
        description: t?.description ?? g,
      }
    }
    function D(e, o) {
      return Object.hasOwn(e, o)
    }
  },
  vnLQ(e, o, t) {
    var a = t("niyd"),
      n = t("SZCv"),
      d = t.n(n),
      c = t("fo2r"),
      i = t("meUz"),
      s = t("Ehlj"),
      r = t("tgbB"),
      l = t("UlKW"),
      m = t("t162"),
      u = t("CfsC"),
      p = t("Biv6"),
      g = t("AqHb"),
      h = t("nIa3"),
      f = t("JQtI"),
      x = t("gdZA"),
      M = t("TYK1"),
      v = t("kx7U"),
      T = t("OWtl"),
      w = t("V3rO"),
      b = t("kfGJ"),
      y = t("r6TF"),
      D = t("d6Ff"),
      S = t("QGyr"),
      k = t("TWTg"),
      C = t("mzLv"),
      P = t("fmZS")
    let A = (0, c.un)(T.u, ({ get: e }) =>
        (e(v.u8) ?? [])
          .filter(({ hostId: o }) => "connected" === e(p.y2, o))
          .map(({ hostId: e }) => e)
          .sort((e, o) => e.localeCompare(o)),
      ),
      j = (0, c.un)(T.u, ({ get: e }) => [b.fI, ...e(A)].filter((o) => (0, s.JF)(e(u.B, o), "attachedThreadSearch"))),
      I = (0, c.un)(T.u, ({ get: e }) => new Set([b.fI, i.iwv, ...e(A)])),
      R = (0, c.un)(T.u, ({ get: e }) => ({
        conversationsMeta: (0, y.ZI)(e, e(y.Tv)).flatMap(({ summary: e }) => e ?? []),
        hostIds: e(I),
      })),
      F = []
    function _(e, o) {
      return (
        o.has(e.hostId ?? b.fI) &&
        !(0, l.Pd)(e.threadSource) &&
        (null == e.source || "string" == typeof e.source || !("subAgent" in e.source))
      )
    }
    function O(e, o, t) {
      let { conversationId: a } = o,
        n = o.hostId ?? b.fI,
        d = "durable" === (0, h.d)(n, o.mode),
        c = d && (0, f.N)(o.threadStartKind, o.threadSource)
      if (c && G(e, n, a)) return null
      let i = d ? e(x.$P, { hostId: n, threadId: a }) : null,
        s = (0, k.D)(e, o),
        r = o.cwd ?? "",
        l = null == s || o.title?.trim() ? s : ((0, m.uw)(s, 60) ?? ""),
        u = (s ?? r) || o.conversationId,
        p = (0, D.z3)(a)
      return {
        kind: "local",
        threadKey: p,
        conversationId: a,
        hostId: n,
        threadId: o.conversationId,
        title: i ?? l,
        searchTitle: i ?? u,
        cwd: r,
        workspaceKind: o.workspaceKind,
        branch: o.gitInfo?.branch ?? "",
        projectLabel: t.get(p)?.label,
        hasUnreadTurn: o.hasUnreadTurn,
        isAeonThread: c,
        updatedAt: o.recencyAt ?? o.updatedAt,
        searchPreview: null,
      }
    }
    function B(e) {
      switch (e.kind) {
        case "local":
          return (0, C.s)(e.threadKey, e.hostId)
        case "chatgpt":
          return (0, C.Q)(e.conversationId)
        case "dot":
          return `dot:${e.item.id}`
      }
    }
    function N(e) {
      let o = (0, i.JXB)(e.threadId)
      return {
        kind: "local",
        threadKey: (0, D.z3)(o),
        conversationId: o,
        hostId: e.hostId,
        attachedToThreadId: e.attachedToThreadId,
        threadId: e.threadId,
        title: e.title,
        searchTitle: e.title,
        cwd: e.cwd,
        branch: "",
        hasUnreadTurn: !1,
        isAeonThread: "durable" === (0, h.d)(e.hostId) && (0, f.N)(e.threadStartKind, e.threadSource),
        updatedAt: e.updatedAt,
        searchPreview: e.searchPreview,
      }
    }
    function E(e) {
      if ("local" === e.kind) return (0, P.Q7)(e.hostId, e.conversationId)
    }
    function G(e, o, t) {
      if ("durable" !== (0, g._)(o)) return !1
      let { data: a } = e(M.cloudAeonByThreadId$, (0, i.JXB)(t))
      return a?.active_root_thread_id != null && a.active_root_thread_id !== t
    }
    t.d(
      o,
      {},
      {
        EI: function ({ loadedChatSearchResults: e, chatGptResults: o, isChatSelectable: t, limit: a }) {
          return (0, r.lU)([...e, ...o], B)
            .filter(t)
            .sort((e, o) => o.updatedAt - e.updatedAt)
            .slice(0, a)
        },
        LU: B,
        MQ: function (e, o, t, a, n = !0) {
          let d = !n && "local" === e.kind
          if (void 0 !== e.matchContext && (!d || e.matchContext !== e.cwd))
            return e.matchContext === t || e.matchContext === a ? null : e.matchContext
          if (!o) return null
          let c = (0, r.C4)(o),
            i = "local" === e.kind ? c.scoreCanonical : c.score
          if (c.scoreTitle(e, t) > 0 || i(a) > 0) return null
          let s = d
            ? { ...e, cwd: "", searchTitle: null == e.title && e.searchTitle === e.cwd ? "" : e.searchTitle }
            : e
          return (0, r.gA)(s, c, o.toLowerCase())?.value ?? null
        },
        N6: function ({
          asyncResults: e,
          chatGptResults: o = [],
          isChatSelectable: t,
          loadedChatSearchResults: a,
          limit: n,
          query: d,
        }) {
          if (0 === d.trim().length || n <= 0) return []
          let c = (0, r.lU)([...a, ...o, ...e.filter((e) => !(0, l.Pd)(e.threadSource)).map(N)], B),
            i = (0, r.Wn)(d, n)
          for (let e of c) t?.(e) !== !1 && i.add(e)
          return i.results()
        },
        T0: function (e, o) {
          var t
          let n,
            i = (0, a.c)(3),
            s = (0, c.Ul)(void 0 === o || o ? R : void 0)
          i[0] !== e || i[1] !== s
            ? ((n =
                null == s
                  ? void 0
                  : ((t = { ...s, conversationsMeta: [...(e ?? []), ...s.conversationsMeta] }),
                    (0, c.un)(
                      T.u,
                      ({ get: e }) =>
                        (function (e, { conversationsMeta: o, hostIds: t }) {
                          let a = e(S.Br)
                          return o.filter((e) => _(e, t)).flatMap((o) => O(e, o, a) ?? [])
                        })(e, t),
                      { isEqual: d() },
                    ))),
              (i[0] = e),
              (i[1] = s),
              (i[2] = n))
            : (n = i[2])
          let r = n
          return (0, c.Ul)(r) ?? F
        },
        er: A,
        hM: function (e, o) {
          let t = (0, y.oB)(e, o),
            a = t?.summary
          return null != a && _(a, e(I)) ? O(e, a, e(S.Br)) : null
        },
        hv: function ({ loadedChatSearchResults: e, limit: o, pinnedThreadIds: t }) {
          if (o <= 0) return { pinnedResults: [], recentResults: [] }
          let a = (0, r.lU)(e, B),
            n = new Map()
          for (let e of a) {
            let o = (0, D.PK)(e.threadKey)
            if (null != o) {
              let t = n.get(o)
              null == t ? n.set(o, [e]) : t.push(e)
            }
          }
          let d = new Set(t),
            c = t.flatMap((e) => n.get(e) ?? []),
            i = a
              .filter((e) => {
                let o = (0, D.PK)(e.threadKey)
                return null == o || !d.has(o)
              })
              .sort((e, o) => o.updatedAt - e.updatedAt)
          return { pinnedResults: c.slice(0, o), recentResults: i.slice(0, Math.max(o - c.length, 0)) }
        },
        oB: function (e, o) {
          if ("chatgpt" === e.kind) return null
          if (void 0 !== e.matchContext || null != e.searchPreview || "local" !== e.kind) return e.searchPreview
          let t = o.trim()
          if (0 === t.length) return null
          let { score: a, scoreTitle: n } = (0, r.C4)(t)
          return n(e) > 0 || 0 === a(e.branch) ? null : { kind: "branchMatch", branch: e.branch }
        },
        qw: function ({
          currentThreadKey: e,
          loadedChatSearchResults: o,
          limit: t,
          recentThreadKeys: a,
          unreadThreadKeys: n,
          visibleThreadKeys: d,
        }) {
          if (t <= 0) return []
          let c = (0, r.lU)(o, B),
            s = new Map(),
            l = new Map()
          for (let e of c) {
            ;(s.set(e.threadKey, e), s.set(E(e), e))
            let o = l.get(e.threadKey)
            null == o ? l.set(e.threadKey, [e]) : o.push(e)
            let t = (0, w.Uw)(e.conversationId)
            ;(0, i.L$F)(t) && s.set((0, D.z3)(t), e)
          }
          let m = [],
            u = new Set()
          for (let o of (function* () {
            for (let e of n) {
              let o = s.get(e)?.threadKey
              if (null != o) for (let e of l.get(o) ?? []) yield { ...e, hasUnreadTurn: !0 }
            }
            for (let e of a) {
              let o = s.get(e)
              null != o && (yield o)
            }
            yield* c.sort((e, o) => o.updatedAt - e.updatedAt)
          })()) {
            let a = E(o)
            if (
              !(a === e || u.has(a)) &&
              (function (e) {
                if (null == d || d.has(e.threadKey)) return !0
                let o = (0, w.Uw)(e.conversationId)
                return (0, i.L$F)(o) && d.has((0, D.z3)(o))
              })(o) &&
              (u.add(a), m.push(o), m.length === t)
            )
              break
          }
          return m
        },
        rb: j,
        xH: function (e) {
          return (0, c.un)(
            T.u,
            ({ get: o }) =>
              e.filter((e) => !(0, f.N)(e.threadStartKind, e.threadSource) || !G(o, e.hostId, e.threadId)),
            { isEqual: d() },
          )
        },
      },
    )
  },
  pUz1(e, o, t) {
    t.d(o, { UnifiedSearchDialog: () => tK })
    var a = t("alUj"),
      n = t("niyd"),
      d = t("rQOT"),
      c = t("vmPg"),
      i = t("AApV")
    t("zFqg")
    var s = t("VsZQ"),
      r = t("HOLv"),
      l = t("zkPp")
    t("zc7p")
    var m = t("bIvi"),
      u = t("AGyq"),
      p = t("HFi9"),
      g = t.n(p),
      h = t("GJA8"),
      f = t.n(h),
      x = t("fo2r"),
      M = t("ho10"),
      v = t("Uokk"),
      T = t("H5Qk"),
      w = t("To5n"),
      b = t("ChYf"),
      y = t("Biv6"),
      D = t("gbrq"),
      S = t("OiCI"),
      k = t("SPnB"),
      C = t("OFP1"),
      P = t("sSHx"),
      A = t("QLtS"),
      j = t("kZDS"),
      I = t("Bbed"),
      R = t("JM0a"),
      F = t("tl2n"),
      _ = t("AXK1"),
      O = t("KhRo"),
      B = t("e1xH"),
      N = t("QBk8"),
      E = t("on57"),
      G = t("meUz"),
      L = t("Kwur"),
      U = t("bXN2"),
      K = t("Aoej"),
      W = t("CoxM"),
      q = t("V1hw"),
      V = t("DsBp"),
      z = t("Ypxw"),
      $ = t("ANKV"),
      H = t("zc1h"),
      Z = t("MXpf"),
      Y = t("xA4p"),
      J = t("iiZm"),
      Q = t("Ot7V"),
      X = t("bVeK"),
      ee = t("wZQ4"),
      eo = t("SGsN"),
      et = t("r21w"),
      ea = t("uNsz"),
      en = t("TCFx"),
      ed = t("VbPJ"),
      ec = t("jrp4"),
      ei = t("nlNF"),
      es = t("yGJW"),
      er = t("OWtl"),
      el = t("tSEg"),
      em = t("soaw"),
      eu = t("PVyj"),
      ep = t("BkbV"),
      eg = t("tUjg"),
      eh = t("idI8"),
      ef = t("BIx6"),
      ex = t("ZsYZ"),
      eM = t("hlkZ"),
      ev = t("r3cu"),
      eT = t("NnV7"),
      ew = t("Lowz"),
      eb = t("DUyD")
    let ey = (0, x.un)(er.u, ({ get: e }) => {
      let o = new Map(e(ef.Yc)?.map((e) => [e.pageId, e]))
      for (let { id: t, file: a, title: n, documentType: d } of e(ex.IF) ?? [])
        null != a || o.has(t) || o.set(t, { pageId: t, title: n, documentType: d })
      return [...o.values()]
    })
    function eD(e) {
      let o,
        t = (0, n.c)(8),
        { close: d, desktopSearch: c, mode: i, searchEventLogger: s } = e,
        r = void 0 !== c && c,
        l = (0, x.Ul)(i ?? $.YC),
        m = r || "images" !== l ? l : "root",
        u = (0, x.Ul)(B.pagesEnabled$),
        p = "images" === m || "library" === m,
        g = (0, x.Ul)(!!p && F.$7)
      return (
        t[0] !== d || t[1] !== r || t[2] !== p || t[3] !== g || t[4] !== m || t[5] !== u || t[6] !== s
          ? ((o = (p ? g : u) ? (0, a.jsx)(eS, { close: d, desktopSearch: r, mode: m, searchEventLogger: s }) : null),
            (t[0] = d),
            (t[1] = r),
            (t[2] = p),
            (t[3] = g),
            (t[4] = m),
            (t[5] = u),
            (t[6] = s),
            (t[7] = o))
          : (o = t[7]),
        o
      )
    }
    function eS(e) {
      let o,
        t,
        d,
        r,
        l,
        m,
        u,
        p,
        g,
        h,
        f,
        M,
        T,
        b = (0, n.c)(69),
        { close: y, desktopSearch: D, mode: S, searchEventLogger: C } = e,
        P = void 0 !== D && D,
        A = (0, x.gh)(el.GD),
        I = (0, s.A)(),
        R = (0, em.a)(),
        _ = (0, w.Zp)(),
        O = (0, w.zy)(),
        $ = (0, c.wo)(eR),
        et = "images" === S,
        ec = "library" === S,
        er = et || ec,
        ep = er ? S : "all",
        ev = "root" === S,
        eD = P && ev && 0 === $.length,
        [eS, eN] = (0, i.useState)(null),
        eE = eS?.query === $ ? eS.limit : 20
      ev && (eE = 5)
      let eG = (0, x.Ul)(eM.DO),
        eL = (0, x.Ul)(k.chatGptAuthenticatedUserId$)
      b[0] !== eG || b[1] !== eL
        ? ((o = { accountId: eG, userId: eL }), (b[0] = eG), (b[1] = eL), (b[2] = o))
        : (o = b[2])
      let eU = (0, x._U)(eu.aP, o),
        eK = (0, x.Ul)(0 === $.length ? ex.IF : null),
        eW = (0, x.Ul)(F.$7),
        eq = (0, x.Ul)(B.gG),
        eV = (0, x.Ul)(!er && eq && $.length > 0 ? ey : null),
        ez = (er ? eW : eq) && $.length > 0
      b[3] !== $ || b[4] !== C || b[5] !== ep || b[6] !== ez
        ? ((t = {
            enabled: ez,
            eventLogger: C,
            limit: 40,
            retainMatches: !0,
            search: $,
            searchFilter: ep,
            searchScope: "palette",
          }),
          (b[3] = $),
          (b[4] = C),
          (b[5] = ep),
          (b[6] = ez),
          (b[7] = t))
        : (t = b[7])
      let e$ = (0, U.P)(t),
        eH = e$.isSearching,
        eZ = (0, J.WE)($),
        eY = eV
          ?.map((e) => ({ page: e, score: eZ(e.title.trim() || I.formatMessage((0, eT._Y)(e.documentType))) }))
          .filter(eI)
          .sort(ej)
          .map(eA)
      if (0 === $.length)
        d = et
          ? []
          : eK
              ?.filter((e) => {
                let { file: o } = e
                return !ec || null != o
              })
              .slice(0, 20)
              .flatMap((e) => {
                let { id: o, file: t, title: a, documentType: n } = e
                if (null == t) return [{ kind: "page", page: { pageId: o, title: a, documentType: n } }]
                if ((0, ea.K$)(t)) {
                  if (ec) return []
                  let e = t.node.site_metadata?.live_url
                  return e && (0, G.q$v)(e) ? [{ kind: "site", file: t, href: e }] : []
                }
                return [{ kind: "file", file: t }]
              })
      else {
        let e
        d = []
        let o = new Set()
        for (let t of (b[8] !== e$.retainedSearchItems
          ? ((e = e$.retainedSearchItems ?? []), (b[8] = e$.retainedSearchItems), (b[9] = e))
          : (e = b[9]),
        e$.searchItems.concat(e)))
          if ("conversation" !== t.source_type && "dot_messages" !== t.source_type)
            if ("space_page" === t.payload.kind) {
              if (o.has(t.payload.page_id)) continue
              ;(o.add(t.payload.page_id),
                d.push({
                  kind: "page",
                  searchItem: t,
                  page: { pageId: t.payload.page_id, title: t.title, searchPayload: t.payload },
                }))
            } else {
              let e = (0, z.W)(t, $, "", eW)
              null != e && d.push({ kind: "search", result: e })
            }
        for (let e of eY ?? []) o.has(e.pageId) || d.push({ kind: "page", page: e })
      }
      eU.length > 0 && (d = d?.filter((e) => "page" !== e.kind || !eU.some((o) => o.pageIds.has(e.page.pageId))))
      let eJ = (0, c.wo)(eP),
        eQ = d && (0, Z.g)(d, [], eF, eE, eJ),
        eX = !!eQ?.length
      if ((0 === $.length && !eX) || ($.length > 0 && !er && !eq)) return null
      let e0 = "error" === e$.nextSpaceSourceStatus && e$.hasNextPage && (!eX || !ev),
        e1 = e$.contentSearchError || e0,
        e5 = (d?.length ?? 0) > eE,
        e2 = $.length > 0 && !ev && (e5 || (e$.hasNextPage && !e0)),
        e3 = eH || (!eX && e2)
      if (!eX && !e3 && !e1) {
        let e
        return ev
          ? null
          : (b[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(j.BN, {})), (b[10] = e))
              : (e = b[10]),
            e)
      }
      b[11] !== y ||
      b[12] !== $ ||
      b[13] !== C ||
      b[14] !== ep ||
      b[15] !== e$.localSearchItems ||
      b[16] !== e$.queryIdentity
        ? ((r = (e, o, t) => {
            ;(C?.logResultOpen({
              item: e,
              globalIndex: o,
              queryIdentity: e$.queryIdentity,
              isLocalResult: (void 0 !== t && t) || e$.localSearchItems.includes(e),
              search: $,
              searchFilter: ep,
              searchScope: "all",
            }),
              C?.closeSession("result-open"),
              y())
          }),
          (b[11] = y),
          (b[12] = $),
          (b[13] = C),
          (b[14] = ep),
          (b[15] = e$.localSearchItems),
          (b[16] = e$.queryIdentity),
          (b[17] = r))
        : (r = b[17])
      let e4 = r
      b[18] !== eG ||
      b[19] !== y ||
      b[20] !== e4 ||
      b[21] !== R ||
      b[22] !== O ||
      b[23] !== _ ||
      b[24] !== $.length ||
      b[25] !== A ||
      b[26] !== eL
        ? ((l = (e, o, t) => {
            let { page: n, searchItem: d } = e,
              c = A.get(k.chatGptAuthenticatedAccountId$),
              i = A.get(ei.x2)?.key,
              s = () =>
                A.get(eM.DO) === eG &&
                A.get(k.chatGptAuthenticatedAccountId$) === c &&
                A.get(k.chatGptAuthenticatedUserId$) === eL &&
                (0 === $.length ? A.get(B.pagesEnabled$) : A.get(B.gG)) &&
                R() &&
                A.get(ei.x2)?.key === i
            ;(0, eh.openGlobalSearchSpacePage)(
              A,
              _,
              O,
              n.searchPayload ?? { kind: "space_page", page_id: n.pageId },
              s,
              { target: t },
            )
              .then((e) => {
                e && (0 === $.length ? y() : e4(d ?? (0, ef.l5)(n), o, null == d))
              })
              .catch(() => {
                s() &&
                  A.get(eo.Id).danger((0, a.jsx)(v.A, { ...eg.h.pageOpenFailed }), {
                    errorAnalytics: { toastId: "codex.chatGptSearch.pageOpenFailed" },
                  })
              })
          }),
          (b[18] = eG),
          (b[19] = y),
          (b[20] = e4),
          (b[21] = R),
          (b[22] = O),
          (b[23] = _),
          (b[24] = $.length),
          (b[25] = A),
          (b[26] = eL),
          (b[27] = l))
        : (l = b[27])
      let e7 = l
      b[28] !== e4 || b[29] !== _ || b[30] !== A || b[31] !== e$.localSearchItems
        ? ((m = (e, o) => {
            let t = e.item.rawItem
            ;("space" !== t.source_type &&
              (0, W._h)(A, t, { includeFolders: !0, isLocalResult: e$.localSearchItems.includes(t) }),
              e4(t, o),
              null == e.href || ("library_item_id" in t.payload && null != (0, q.T)(t.payload))
                ? (0, K.g)(A, t, _).catch(() => {
                    A.get(eo.Id).danger(
                      (0, a.jsx)(v.A, {
                        id: "codex.chatGptSearch.previewFailed",
                        defaultMessage: "Unable to open file preview",
                      }),
                      { errorAnalytics: { toastId: "codex.chatGptSearch.previewFailed" } },
                    )
                  })
                : /^https?:\/\//i.test(e.href)
                  ? (0, Q.E0)({ href: e.href, initiator: "mcp_app_resource" })
                  : _(e.href))
          }),
          (b[28] = e4),
          (b[29] = _),
          (b[30] = A),
          (b[31] = e$.localSearchItems),
          (b[32] = m))
        : (m = b[32])
      let e6 = m,
        e8 = c.uB,
        e9 =
          et &&
          "[&>[cmdk-group-items]]:grid [&>[cmdk-group-items]]:grid-cols-2 sm:[&>[cmdk-group-items]]:grid-cols-4 [&>[cmdk-group-items]]:gap-3! [&>[cmdk-group-items]]:p-2 [&>[cmdk-group-items]>:not([data-search-image-tile])]:col-span-full"
      b[33] !== e9
        ? ((u = (0, E.A)("relative flex flex-col gap-1 select-none", e9)), (b[33] = e9), (b[34] = u))
        : (u = b[34])
      let oe = e3 && !eX,
        oo = e3 || void 0
      ;(b[35] !== eD || b[36] !== eX || b[37] !== et
        ? ((p =
            !eX || eD || et
              ? void 0
              : (0, a.jsx)(j.zZ, {
                  children: (0, a.jsx)(v.A, { id: "codex.space.commandMenu.heading", defaultMessage: "Space" }),
                })),
          (b[35] = eD),
          (b[36] = eX),
          (b[37] = et),
          (b[38] = p))
        : (p = b[38]),
        b[39] !== e3
          ? ((g = e3
              ? (0, a.jsx)("span", {
                  className: "sr-only",
                  role: "status",
                  children: (0, a.jsx)(v.A, {
                    id: "codex.space.page.commandMenu.loading",
                    defaultMessage: "Searching Space\u2026",
                  }),
                })
              : null),
            (b[39] = e3),
            (b[40] = g))
          : (g = b[40]),
        b[41] !== eX || b[42] !== et || b[43] !== e3
          ? ((h = et ? (0, a.jsx)(eB, { isLoading: e3, hasResults: eX }) : null),
            (b[41] = eX),
            (b[42] = et),
            (b[43] = e3),
            (b[44] = h))
          : (h = b[44]))
      let ot = eQ?.map((e, o) => {
        if ("page" === e.kind) {
          let { page: t } = e,
            n = t.pageId === e$.pageLink?.pageId ? e$.pageLink.options : void 0,
            d = e.searchItem?.update_time == null ? Date.parse(t.updatedAt ?? "") : 1e3 * e.searchItem.update_time
          return (0, a.jsx)(
            eO,
            {
              page: t,
              iconColor: eD ? "file-type" : void 0,
              children: (c) => {
                let { icon: i, title: s } = c
                return (0, a.jsx)(H.K, {
                  row: {
                    id: t.pageId,
                    value: n ? $ : eF(e),
                    "aria-label": s,
                    title: s,
                    titleTooltipContent: s,
                    updatedAt: P && !eD ? d : void 0,
                    leftAccessory: i,
                  },
                  onSelect: () => {
                    ;((0, es.yy)(A, N.CodexSpacesPageOpenRequested, {
                      referrer: N.CodexSpacesPageOpenReferrer.CODEX_SPACES_PAGE_OPEN_REFERRER_COMMAND_PALETTE,
                    }),
                      e7(e, o, n))
                  },
                })
              },
            },
            t.pageId,
          )
        }
        if ("file" === e.kind || "site" === e.kind) {
          let { file: o } = e,
            t = () => {
              if ((y(), "site" === e.kind)) (0, Q.E0)({ href: e.href, initiator: "sites_library" })
              else {
                let e = (0, eb.E9)({ kind: "library", libraryFileId: o.node.id })
                ;(0, ew.v)(A, o, e, { navigate: _ })
              }
              L.Request.safePost("/files/library/files/{library_file_id}/opened", {
                parameters: { path: { library_file_id: o.node.id } },
              }).catch(eC)
            }
          return "site" === e.kind
            ? (0, a.jsx)(e_, { file: o, onSelect: t }, o.node.id)
            : (0, a.jsx)(
                H.K,
                {
                  row: {
                    id: o.node.id,
                    value: eF(e),
                    title: o.node.name,
                    updatedAt: P && !eD ? Date.parse(o.node.updated_at ?? o.node.record_creation_time ?? "") : void 0,
                    leftAccessory: (0, a.jsx)(ed.p, {
                      fileName: o.node.name,
                      fileExtension: o.node.file_extension,
                      libraryArtifactType: o.node.library_artifact_type,
                      mimeType: o.node.mime_type ?? void 0,
                      provider: (0, en.oh)(o.node.id),
                      style: "message-inline",
                    }),
                  },
                  onSelect: t,
                },
                o.node.id,
              )
        }
        let { result: t } = e,
          { item: n } = t
        if (et && "library_file" === n.kind)
          return (0, a.jsx)(
            j.Mh,
            {
              value: eF(e),
              "aria-label": n.title,
              title: n.title,
              "data-search-image-tile": !0,
              className:
                "aspect-square min-h-0! justify-center overflow-hidden rounded-xl! border border-default bg-primary-soft-alpha p-0! opacity-100 data-[selected=true]:outline-2 data-[selected=true]:-outline-offset-2 data-[selected=true]:outline-border-strong data-[selected=true]:outline-solid",
              onMouseDown: ek,
              onSelect: () => e6(t, o),
              children: (0, a.jsx)(V.b, { className: "size-full", fallback: null, imageGrid: !0, item: n }),
            },
            eF(e),
          )
        let d = (0, a.jsx)(X.Z1A, {})
        return (
          "library_file" === n.kind
            ? (d = (0, a.jsx)(ed.p, {
                fileName: n.fileName,
                fileExtension: n.fileExtension,
                libraryArtifactType: n.libraryArtifactType,
                mimeType: n.mimeType ?? void 0,
                provider: n.libraryProvider,
                style: "message-inline",
              }))
            : "site" === n.kind
              ? (d = (0, a.jsx)(X.q_r, {}))
              : ("library_folder" === n.kind || "project" === n.kind) && (d = (0, a.jsx)(X.efV, {})),
          (0, a.jsx)(
            H.K,
            {
              row: {
                id: `${n.rawItem.source_key}:${n.rawItem.id}`,
                value: eF(e),
                title: n.title,
                titleTooltipContent: P ? n.title : void 0,
                updatedAt: P ? (n.updateTime ?? 0 / 0) * 1e3 : void 0,
                leftAccessory: d,
              },
              onSelect: () => e6(t, o),
            },
            `${n.rawItem.source_key}:${n.rawItem.id}`,
          )
        )
      })
      return (
        b[45] !== I ||
        b[46] !== $.length ||
        b[47] !== e0 ||
        b[48] !== e1 ||
        b[49] !== e$.loadNextPage ||
        b[50] !== e$.retryContentSearch
          ? ((f =
              $.length > 0 && e1
                ? (0, a.jsx)(H.K, {
                    onSelect: e0 ? e$.loadNextPage : e$.retryContentSearch,
                    row: {
                      id: "page:retry",
                      value: (0, Y._X)("page:retry"),
                      title: I.formatMessage({
                        id: "codex.space.page.commandMenu.error",
                        defaultMessage: "Could not search Space",
                      }),
                      description: I.formatMessage({
                        id: "codex.space.page.commandMenu.retry",
                        defaultMessage: "Retry",
                      }),
                    },
                  })
                : null),
            (b[45] = I),
            (b[46] = $.length),
            (b[47] = e0),
            (b[48] = e1),
            (b[49] = e$.loadNextPage),
            (b[50] = e$.retryContentSearch),
            (b[51] = f))
          : (f = b[51]),
        b[52] !== e2 || b[53] !== e5 || b[54] !== eE || b[55] !== $ || b[56] !== e$
          ? ((M = e2
              ? (0, a.jsx)(
                  ee.D,
                  {
                    hasNextPage: !0,
                    isFetchingNextPage: !e5 && e$.isFetchingNextPage,
                    loadingPlaceholder: null,
                    onLoadNextPage: () => {
                      e5 ? eN({ query: $, limit: eE + 5 }) : e$.loadNextPage()
                    },
                  },
                  `${$}:${eE}:${e$.pageCount}`,
                )
              : null),
            (b[52] = e2),
            (b[53] = e5),
            (b[54] = eE),
            (b[55] = $),
            (b[56] = e$),
            (b[57] = M))
          : (M = b[57]),
        b[58] !== u ||
        b[59] !== oe ||
        b[60] !== oo ||
        b[61] !== p ||
        b[62] !== g ||
        b[63] !== h ||
        b[64] !== ot ||
        b[65] !== f ||
        b[66] !== M ||
        b[67] !== e8.Group
          ? ((T = (0, a.jsxs)(e8.Group, {
              className: u,
              forceMount: oe,
              "data-command-menu-loading": oo,
              "data-command-menu-search-section": "pages",
              heading: p,
              children: [g, h, ot, f, M],
            })),
            (b[58] = u),
            (b[59] = oe),
            (b[60] = oo),
            (b[61] = p),
            (b[62] = g),
            (b[63] = h),
            (b[64] = ot),
            (b[65] = f),
            (b[66] = M),
            (b[67] = e8.Group),
            (b[68] = T))
          : (T = b[68]),
        T
      )
    }
    function ek(e) {
      return e.preventDefault()
    }
    function eC() {}
    function eP(e) {
      return e.value
    }
    function eA(e) {
      let { page: o } = e
      return o
    }
    function ej(e, o) {
      return o.score - e.score
    }
    function eI(e) {
      let { score: o } = e
      return o > 0
    }
    function eR(e) {
      return e.search.trim()
    }
    function eF(e) {
      if ("search" === e.kind) {
        let { source_key: o, id: t } = e.result.item.rawItem
        return (0, Y._X)(`space:${o}:${t}`)
      }
      let o = "page" === e.kind ? e.page.pageId : e.file.node.id
      return (0, Y._X)(`${e.kind}:${o}`)
    }
    function e_(e) {
      let o,
        t,
        d,
        c,
        i = (0, n.c)(10),
        { file: s, onSelect: r } = e,
        l = (0, x._U)(ec.g, s),
        m = s.node.id,
        u = `site:${s.node.id}`
      return (
        i[0] !== u ? ((o = (0, Y._X)(u)), (i[0] = u), (i[1] = o)) : (o = i[1]),
        i[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(X.q_r, {})), (i[2] = t)) : (t = i[2]),
        i[3] !== s.node.id || i[4] !== o || i[5] !== l
          ? ((d = { id: m, value: o, title: l, leftAccessory: t }),
            (i[3] = s.node.id),
            (i[4] = o),
            (i[5] = l),
            (i[6] = d))
          : (d = i[6]),
        i[7] !== r || i[8] !== d
          ? ((c = (0, a.jsx)(H.K, { row: d, onSelect: r })), (i[7] = r), (i[8] = d), (i[9] = c))
          : (c = i[9]),
        c
      )
    }
    function eO(e) {
      let o,
        t,
        d = (0, n.c)(13),
        { page: c, children: i, iconColor: r } = e,
        l = (0, s.A)(),
        m = (0, x._U)(ep.j, c.pageId),
        u = m?.document_type ?? c.documentType,
        p = m?.namespace
      d[0] !== u || d[1] !== l || d[2] !== m?.title || d[3] !== c.title
        ? ((o = (m?.title ?? c.title).trim() || l.formatMessage((0, eT._Y)(u))),
          (d[0] = u),
          (d[1] = l),
          (d[2] = m?.title),
          (d[3] = c.title),
          (d[4] = o))
        : (o = d[4])
      let g = m?.symbol
      return (
        d[5] !== i || d[6] !== u || d[7] !== r || d[8] !== c.pageId || d[9] !== p || d[10] !== o || d[11] !== g
          ? ((t = (0, a.jsx)(ev.s, {
              pageId: c.pageId,
              documentType: u,
              iconColor: r,
              namespace: p,
              title: o,
              symbol: g,
              children: i,
            })),
            (d[5] = i),
            (d[6] = u),
            (d[7] = r),
            (d[8] = c.pageId),
            (d[9] = p),
            (d[10] = o),
            (d[11] = g),
            (d[12] = t))
          : (t = d[12]),
        t
      )
    }
    function eB(e) {
      let o,
        t = (0, n.c)(1),
        { isLoading: d, hasResults: c } = e
      return !d || c
        ? null
        : (t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = (0, a.jsx)(a.Fragment, { children: Array.from({ length: 8 }, eN) })), (t[0] = o))
            : (o = t[0]),
          o)
    }
    function eN(e, o) {
      return (0, a.jsx)(
        et.a,
        { "aria-hidden": !0, "data-search-image-tile": !0, className: "aspect-square min-w-0 rounded-xl" },
        o,
      )
    }
    var eE = t("OY5W"),
      eG = t("GaA7"),
      eL = t("TpZC"),
      eU = t("pyyZ"),
      eK = t("fnPc"),
      eW = t("kfGJ"),
      eq = t("preB"),
      eV = t("pasN"),
      ez = t("hZax"),
      e$ = t("v2mk"),
      eH = t("Bc5r"),
      eZ = t("qIcE"),
      eY = t("S99C"),
      eJ = t("JBg4"),
      eQ = t("q3HK")
    function eX(e) {
      if ("F6" !== e.key || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent.isComposing)
        return !1
      let o = e.currentTarget.closest("[cmdk-root]:has([cmdk-input])"),
        t = o?.querySelector("[cmdk-input]"),
        a =
          e.currentTarget === t
            ? o?.querySelector(
                '[data-search-options] :is(input, button, select, textarea, a[href], [tabindex="0"]):not([disabled]):not([tabindex="-1"])',
              )
            : t
      return null != a && (e.preventDefault(), a.focus(), !0)
    }
    var e0 = t("RU3e"),
      e1 = t("XYHU"),
      e5 = t("tO3J"),
      e2 = t("n5iL"),
      e3 = t("EFj1")
    function e4(e) {
      let o,
        t,
        d,
        c,
        s = (0, n.c)(12),
        { commandIds: r, onRunCommand: l } = e,
        m = !0 === (0, x.Ul)(e0.$O),
        p = (0, x.Ul)(e2.nH),
        g = (0, x.Ul)(e1.IU),
        h = (0, x.Ul)(eY.Wi)
      s[0] !== h || s[1] !== r || s[2] !== p || s[3] !== g
        ? ((o = [...new Set([...u.dM, ...r, "settings", "keyboardShortcuts"])].flatMap((e) => {
            let o = (0, u.hF)(e)
            return null == o || (0, u.uL)(o) || !(0, u.mg)(o, h)
              ? []
              : (0, e2.Dq)(e, p, g).map((o) => {
                  let { accelerator: t } = o
                  return { commandId: e, accelerator: t }
                })
          })),
          (s[0] = h),
          (s[1] = r),
          (s[2] = p),
          (s[3] = g),
          (s[4] = o))
        : (o = s[4])
      let f = o
      return (
        s[5] !== f
          ? ((t = () => (eG.appServices.spotlight?.setShortcutAccelerators(f.map(e6)), e7)),
            (d = [f]),
            (s[5] = f),
            (s[6] = t),
            (s[7] = d))
          : ((t = s[6]), (d = s[7])),
        (0, i.useEffect)(t, d),
        s[8] !== m || s[9] !== l || s[10] !== f
          ? ((c = (0, a.jsx)(a.Fragment, {
              children: f.map((e) => {
                let { commandId: o, accelerator: t } = e
                return (0, a.jsx)(e8, { commandId: o, accelerator: t, isFocused: m, onRunCommand: l }, `${o}:${t}`)
              }),
            })),
            (s[8] = m),
            (s[9] = l),
            (s[10] = f),
            (s[11] = c))
          : (c = s[11]),
        c
      )
    }
    function e7() {
      eG.appServices.spotlight?.setShortcutAccelerators([])
    }
    function e6(e) {
      let { accelerator: o } = e
      return o
    }
    function e8(e) {
      let o,
        t,
        a,
        d,
        c,
        i,
        s,
        r = (0, n.c)(17),
        { accelerator: l, commandId: m, isFocused: p, onRunCommand: g } = e
      r[0] !== m ? ((o = u.dM.includes(m)), (r[0] = m), (r[1] = o)) : (o = r[1])
      let h = o
      r[2] !== m || r[3] !== g ? ((t = () => g(m)), (r[2] = m), (r[3] = g), (r[4] = t)) : (t = r[4])
      let f = p && !h
      return (
        r[5] !== f ? ((a = { enabled: f }), (r[5] = f), (r[6] = a)) : (a = r[6]),
        (0, e3.K)(m, t, a),
        r[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = /(?:^|\+)(?:CmdOrCtrl|Cmd|Command|Ctrl|Control|Alt|Option)\+/), (r[7] = d))
          : (d = r[7]),
        r[8] !== l ? ((c = d.test(l.split(" ")[0] ?? "")), (r[8] = l), (r[9] = c)) : (c = r[9]),
        r[10] !== m
          ? ((i = (e) => {
              e.isComposing || e.defaultPrevented || ((0, eQ.W7)(m, e) && e.preventDefault())
            }),
            (r[10] = m),
            (r[11] = i))
          : (i = r[11]),
        r[12] !== l || r[13] !== p || r[14] !== c || r[15] !== i
          ? ((s = { accelerator: l, enabled: p, allowWithinEditable: c, onKeyDown: i }),
            (r[12] = l),
            (r[13] = p),
            (r[14] = c),
            (r[15] = i),
            (r[16] = s))
          : (s = r[16]),
        (0, e5.EE)(s),
        null
      )
    }
    var e9 = t("MPVJ"),
      oe = t("Eb2S"),
      oo = t("B1bV"),
      ot = t("ZIeY"),
      oa = t("PQcP"),
      on = t("FBDK"),
      od = t("iAmw"),
      oc = t("l6n1"),
      oi = t("n4us"),
      os = t("K2kJ"),
      or = t("x0RC"),
      ol = t("EOPZ"),
      om = t("xeVr"),
      ou = t("CbgQ"),
      op = t("Q4WW"),
      og = t("GCk3"),
      oh = t("Yecv"),
      of = t("ItsE"),
      ox = t("Ed4G"),
      oM = t("U7xc"),
      ov = t("NFGs"),
      oT = t.n(ov),
      ow = t("nRNm"),
      ob = t("Xi11"),
      oy = t("DkCZ"),
      oD = t("qQgp"),
      oS = t("R7kA")
    let ok = {
      newTask: { asset: og.f },
      newProjectlessTask: { asset: og.f },
      openThreadInNewWindow: { asset: oM.v },
      archiveThread: { asset: e9.u },
      toggleThreadPin: { asset: om.F },
      openControlWindow: { asset: or.y },
      undoAppAction: { asset: ot.K },
      "git.openPullRequest": oD.A,
      openAvatarOverlay: { asset: od.$ },
      searchChats: { asset: os.Y },
      importExternalAgent: { asset: oe.Y },
      manageTasks: X.QC9,
      forceReloadSkills: { asset: oa.S },
      openSkills: { asset: op.S },
      openFolder: { asset: oc.Y },
      toggleSidebar: { asset: ou.s },
      togglePinnedSummary: { asset: oi.E },
      toggleTerminal: { asset: ox.K },
      newTab: { asset: of.I },
      stepWorkspaceLayout: { asset: ou.s },
      openReviewTab: { asset: oh.L },
      toggleSidePanel: { asset: ou.s },
      findInThread: { asset: os.Y },
      navigateBack: { asset: d.z },
      navigateForward: function (e) {
        let o,
          t,
          d = (0, n.c)(4),
          { className: c } = e
        return (
          d[0] !== c ? ((o = (0, E.A)(c, "-scale-x-100")), (d[0] = c), (d[1] = o)) : (o = d[1]),
          d[2] !== o ? ((t = (0, a.jsx)(ob.A, { className: o })), (d[2] = o), (d[3] = t)) : (t = d[3]),
          t
        )
      },
      previousThread: { asset: oo.l },
      nextThread: function (e) {
        let o,
          t,
          d = (0, n.c)(4),
          { className: c } = e
        return (
          d[0] !== c ? ((o = (0, E.A)(c, "rotate-180")), (d[0] = c), (d[1] = o)) : (o = d[1]),
          d[2] !== o ? ((t = (0, a.jsx)(oy.A, { className: o })), (d[2] = o), (d[3] = t)) : (t = d[3]),
          t
        )
      },
      logOut: { asset: ol.z },
      feedback: { asset: on.R },
    }
    function oC(e) {
      let o,
        t,
        d,
        i,
        s,
        l,
        m,
        u,
        p,
        g,
        h = (0, n.c)(35),
        {
          close: f,
          command: x,
          description: v,
          icon: T,
          onOpenChatSearch: w,
          onRunCommand: b,
          originElement: y,
          originPanel: D,
          searchKeywords: S,
          title: k,
        } = e,
        C = (0, c.wo)(oP)
      ;(h[0] !== S ? ((o = S ?? []), (h[0] = S), (h[1] = o)) : (o = h[1]),
        h[2] !== v || h[3] !== C || h[4] !== o || h[5] !== k
          ? ((d = (function (e, o, t) {
              if ("" === e) return
              let a = (0, J.WE)(e)
              if (a(o) > 0) return
              let n = 1 === t.length ? t[0] : oT()(t, a)
              return null != n && a(n) > 0 ? n : void 0
            })(C, k, (t = [v, ...o]))),
            (h[2] = v),
            (h[3] = C),
            (h[4] = o),
            (h[5] = k),
            (h[6] = t),
            (h[7] = d))
          : ((t = h[6]), (d = h[7])))
      let P = d,
        A = T ?? ok[x.id] ?? X.h2I
      if ("asset" in A) {
        let e
        ;(h[8] !== A.asset
          ? ((e = (0, a.jsx)(r.I, { className: "shrink-0", asset: A.asset, "aria-hidden": !1 })),
            (h[8] = A.asset),
            (h[9] = e))
          : (e = h[9]),
          (s = e))
      } else if (A === X.QC9) {
        let e
        ;(h[10] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(X.QC9, {})), (h[10] = e)) : (e = h[10]),
          (s = e))
      } else if (A === X.h2I) {
        let e
        ;(h[11] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(X.h2I, {})), (h[11] = e)) : (e = h[11]),
          (s = e))
      } else i = A
      return (
        h[12] !== P || h[13] !== C
          ? ((l = null == P ? void 0 : (0, a.jsx)(ow._, { text: P, query: C, shouldAdjustStart: !0 })),
            (h[12] = P),
            (h[13] = C),
            (h[14] = l))
          : (l = h[14]),
        h[15] !== x.id ? ((m = (0, a.jsx)(oS.M, { commandId: x.id })), (h[15] = x.id), (h[16] = m)) : (m = h[16]),
        h[17] !== i || h[18] !== x.id || h[19] !== t || h[20] !== s || h[21] !== l || h[22] !== m || h[23] !== k
          ? ((u = {
              id: x.id,
              value: k,
              keywords: t,
              title: k,
              secondaryContent: l,
              LeftIcon: i,
              leftAccessory: s,
              rightAccessory: m,
            }),
            (h[17] = i),
            (h[18] = x.id),
            (h[19] = t),
            (h[20] = s),
            (h[21] = l),
            (h[22] = m),
            (h[23] = k),
            (h[24] = u))
          : (u = h[24]),
        h[25] !== f || h[26] !== x.id || h[27] !== w || h[28] !== b || h[29] !== y || h[30] !== D
          ? ((p = () => {
              if (null != b) return void b(x.id)
              if ("canvas.prompt" === x.id || "toggleFileTreePanel" === x.id) {
                if (
                  ((0, M.flushSync)(f),
                  y instanceof HTMLElement &&
                    y.isConnected &&
                    (y.focus({ preventScroll: !0 }),
                    y.ownerDocument.activeElement === y && (0, eQ.d1)(x.id, "command_menu")))
                )
                  return
                ;(null != D || "toggleFileTreePanel" === x.id) &&
                  (0, eQ.d1)(x.id, "command_menu", { originPanel: D ?? void 0 })
                return
              }
              if ("previousThread" === x.id || "nextThread" === x.id) {
                ;((0, M.flushSync)(f), (0, eQ.d1)(x.id, "command_menu"))
                return
              }
              ;("searchChats" === x.id && w(), (0, eQ.d1)(x.id, "command_menu"), "searchChats" !== x.id && f())
            }),
            (h[25] = f),
            (h[26] = x.id),
            (h[27] = w),
            (h[28] = b),
            (h[29] = y),
            (h[30] = D),
            (h[31] = p))
          : (p = h[31]),
        h[32] !== u || h[33] !== p
          ? ((g = (0, a.jsx)(H.K, { row: u, onSelect: p })), (h[32] = u), (h[33] = p), (h[34] = g))
          : (g = h[34]),
        g
      )
    }
    function oP(e) {
      return e.search
    }
    var oA = t("JyQW"),
      oj = t("LZjH"),
      oI = t("SZCv"),
      oR = t.n(oI),
      oF = t("mkNg"),
      o_ = t("MgeM"),
      oO = t("n5oN"),
      oB = t("tYGo")
    let oN = (0, x.SZ)(
      er.u,
      () => oF.p.getOpenTabs(),
      ({ set: e }) =>
        oF.p.subscribe(() => {
          e(oF.p.getOpenTabs())
        }),
      { isEqual: oR() },
    )
    function oE(e) {
      let o,
        t,
        d,
        c,
        s,
        r = (0, n.c)(18),
        { request: l, session: m } = e,
        u = (0, w.zy)(),
        p = (0, w.Zp)(),
        g = l.query.trim(),
        [h, f] = (0, i.useState)(null),
        M = h?.query === g ? h.limit : 10,
        T = (0, x.Ul)(
          (0, x.un)(
            er.u,
            (e) => {
              let { get: o } = e
              return g
                ? o(oN).filter((e) =>
                    (0, oj.lR7)(
                      {
                        title: `${e.title}
${e.pageTitle}`,
                        url: e.url,
                      },
                      g,
                    ),
                  )
                : []
            },
            { isEqual: oR() },
          ),
        )
      return (
        r[0] !== M || r[1] !== T ? ((o = T.slice(0, M)), (r[0] = M), (r[1] = T), (r[2] = o)) : (o = r[2]),
        r[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(v.A, { id: "codex.commandMenu.browserTabs", defaultMessage: "Browser tabs" })), (r[3] = t))
          : (t = r[3]),
        r[4] !== u || r[5] !== p || r[6] !== m
          ? ((d = (e) => {
              ;(m.close(),
                (0, o_.uu)(e.conversationId, { active: !0, browserTabId: e.browserTabId, mode: "activate" }),
                `${u.pathname}${u.search}` !== e.ownerRoutePath && p(e.ownerRoutePath))
            }),
            (r[4] = u),
            (r[5] = p),
            (r[6] = m),
            (r[7] = d))
          : (d = r[7]),
        r[8] !== M || r[9] !== g || r[10] !== f || r[11] !== T.length
          ? ((c = T.length > M ? { load: () => f({ query: g, limit: M + 10 }) } : void 0),
            (r[8] = M),
            (r[9] = g),
            (r[10] = f),
            (r[11] = T.length),
            (r[12] = c))
          : (c = r[12]),
        r[13] !== g || r[14] !== o || r[15] !== d || r[16] !== c
          ? ((s = (0, a.jsx)(oB.Y, {
              id: "browser-tabs",
              snapshot: { items: o, selectionKey: g, heading: t, row: oG, open: d, more: c },
            })),
            (r[13] = g),
            (r[14] = o),
            (r[15] = d),
            (r[16] = c),
            (r[17] = s))
          : (s = r[17]),
        s
      )
    }
    function oG(e) {
      return {
        id: `${e.conversationId}\0${e.browserTabId}`,
        "aria-label": e.title || e.url,
        value: (0, Y._X)(`browser-tab:${JSON.stringify([e.conversationId, e.browserTabId])}`),
        title: e.title || e.url,
        description: e.url,
        titleTooltipContent: e.title || e.url,
        descriptionTooltipContent: e.url,
        leftAccessory: (0, a.jsx)(X.ZEl, {}),
        rightAccessory: (0, a.jsx)(oL, { ownerRoutePath: e.ownerRoutePath }),
      }
    }
    function oL(e) {
      let o,
        t,
        d = (0, n.c)(5),
        { ownerRoutePath: c } = e,
        i = (0, x._U)(oO.m, c)
      return i?.trim()
        ? (d[0] !== i
            ? ((o = (0, a.jsx)("span", {
                className: "block w-24 truncate text-end text-sm text-codex-description",
                children: i,
              })),
              (d[0] = i),
              (d[1] = o))
            : (o = d[1]),
          d[2] !== o || d[3] !== i
            ? ((t = (0, a.jsx)(oA.m, { content: i, enabledWhen: "target-overflows", children: o })),
              (d[2] = o),
              (d[3] = i),
              (d[4] = t))
            : (t = d[4]),
          t)
        : null
    }
    var oU = t("E8Sp"),
      oK = t("Itrj"),
      oW = t("imTH"),
      oq = t("liTb"),
      oV = t("uQ1J"),
      oz = t("Io1r"),
      o$ = t("vXFM"),
      oH = t("uZdX"),
      oZ = t("JzX8")
    let oY = (0, x.un)(er.u, ({ get: e }) =>
      e(oz.VK)
        ? { heading: oH.tt, profiles: e(o$.M1) }
        : { heading: oZ.n.orbitsTitle, profiles: e(oW.Tr)?.filter((e) => e.is_primary) },
    )
    function oJ(e) {
      let o,
        t,
        d,
        i,
        r = (0, n.c)(21),
        { close: l, onNavigate: m } = e,
        u = (0, x.gh)(er.u),
        { heading: p, profiles: g } = (0, x.Ul)(oY),
        h = (0, s.A)()
      if (!g?.length) return null
      r[0] !== p || r[1] !== h ? ((o = h.formatMessage(p)), (r[0] = p), (r[1] = h), (r[2] = o)) : (o = r[2])
      let f = o
      if (
        (r[3] !== f ? ((t = (0, a.jsx)(j.zZ, { children: f })), (r[3] = f), (r[4] = t)) : (t = r[4]),
        r[5] !== l || r[6] !== h || r[7] !== f || r[8] !== m || r[9] !== g || r[10] !== u)
      ) {
        let e
        ;(r[12] !== l || r[13] !== h || r[14] !== f || r[15] !== m || r[16] !== u
          ? ((e = (e) => {
              let { title: o, icon: t } = (0, oV.k)(e, h, "icon-leading"),
                n = (0, oq.xP)(e.id)
              return (0, a.jsx)(
                oK.y,
                {
                  value: n,
                  keywords: [o, f],
                  title: o,
                  leftAccessory: t,
                  onSelect: () => {
                    null != m ? m(n) : (l(), (0, oU.oo)(u, n))
                  },
                },
                e.id,
              )
            }),
            (r[12] = l),
            (r[13] = h),
            (r[14] = f),
            (r[15] = m),
            (r[16] = u),
            (r[17] = e))
          : (e = r[17]),
          (d = g.map(e)),
          (r[5] = l),
          (r[6] = h),
          (r[7] = f),
          (r[8] = m),
          (r[9] = g),
          (r[10] = u),
          (r[11] = d))
      } else d = r[11]
      return (
        r[18] !== t || r[19] !== d
          ? ((i = (0, a.jsx)(c.uB.Group, { className: "flex flex-col gap-1", heading: t, children: d })),
            (r[18] = t),
            (r[19] = d),
            (r[20] = i))
          : (i = r[20]),
        i
      )
    }
    var oQ = t("pbIy"),
      oX = t("VatZ"),
      o0 = t("IrSO"),
      o1 = t("mSaF"),
      o5 = t("GEsy"),
      o2 = t("BIlk"),
      o3 = t("bWRV"),
      o4 = t("Fk6e"),
      o7 = t("Nz3U"),
      o6 = t("gLoR"),
      o8 = t("V7ra")
    function o9(e) {
      let o,
        t,
        d,
        i,
        r,
        l,
        m,
        u,
        p,
        g,
        h,
        f = (0, n.c)(47)
      f[0] !== e
        ? (({ mode: o, scrollRef: d, ...t } = e), (f[0] = e), (f[1] = o), (f[2] = t), (f[3] = d))
        : ((o = f[1]), (t = f[2]), (d = f[3]))
      let M = (0, s.A)(),
        T = (0, o5.o)(t.search, 150),
        w = t.search !== T
      f[4] !== o || f[5] !== t.search || f[6] !== w
        ? ((i = { mode: o, search: t.search, debouncing: w }), (f[4] = o), (f[5] = t.search), (f[6] = w), (f[7] = i))
        : (i = f[7])
      let {
          members: b,
          showSearchResults: y,
          isLoading: D,
          isError: S,
          hasLoadedResults: k,
          isSearching: C,
          hasNextPage: P,
          isFetchingNextPage: A,
          isFetchNextPageError: I,
          fetchNextPage: R,
        } = (0, x._U)(eE.kL, i),
        F = "workspace" === o && !k,
        _ = (0, x._U)(o4.Iq, y && F && !S ? t.search : "")
      f[8] !== F || f[9] !== _ || f[10] !== b
        ? ((r = F ? _.flatMap(te) : b), (f[8] = F), (f[9] = _), (f[10] = b), (f[11] = r))
        : (r = f[11])
      let O = r,
        B = tt(t.search, O, D && !S, F),
        N = "workspace" === o && y,
        E = D || S || B.length > 0
      if (
        (f[12] !== t.search || f[13] !== t.searchEventLogger || f[14] !== N || f[15] !== E
          ? ((l = { enabled: N, pending: E, search: t.search, searchEventLogger: t.searchEventLogger }),
            (f[12] = t.search),
            (f[13] = t.searchEventLogger),
            (f[14] = N),
            (f[15] = E),
            (f[16] = l))
          : (l = f[16]),
        (0, o3.I)(l),
        !y)
      )
        return null
      f[17] !== t.search.length
        ? ((m = 0 === t.search.length && (0, a.jsx)(j.zZ, { children: (0, a.jsx)(v.A, { ...o6.RE }) })),
          (f[17] = t.search.length),
          (f[18] = m))
        : (m = f[18])
      let G = m
      if (C && 0 === B.length) {
        let e, o, t
        return (
          f[19] !== M
            ? ((e = M.formatMessage({
                id: "codex.commandMenu.peopleSearchLoading",
                defaultMessage: "Searching people\u2026",
              })),
              (f[19] = M),
              (f[20] = e))
            : (e = f[20]),
          f[21] !== e
            ? ((o = (0, a.jsx)(c.uB.Loading, { className: "sr-only", "data-command-menu-loading": "true", label: e })),
              (f[21] = e),
              (f[22] = o))
            : (o = f[22]),
          f[23] !== G || f[24] !== o
            ? ((t = (0, a.jsxs)(a.Fragment, { children: [G, o] })), (f[23] = G), (f[24] = o), (f[25] = t))
            : (t = f[25]),
          t
        )
      }
      if (!B.length && !P && !I) {
        let e, o
        return (
          f[26] !== S
            ? ((e = S
                ? (0, a.jsx)(c.uB.Empty, {
                    "data-command-menu-search-state": !0,
                    children: (0, a.jsx)(v.A, {
                      id: "codex.commandMenu.peopleSearchError",
                      defaultMessage: "Could not search people",
                    }),
                  })
                : (0, a.jsx)(j.BN, {
                    children: (0, a.jsx)(v.A, {
                      id: "codex.commandMenu.peopleSearchEmpty",
                      defaultMessage: "No people found",
                    }),
                  })),
              (f[26] = S),
              (f[27] = e))
            : (e = f[27]),
          f[28] !== G || f[29] !== e
            ? ((o = (0, a.jsxs)(a.Fragment, { children: [G, e] })), (f[28] = G), (f[29] = e), (f[30] = o))
            : (o = f[30]),
          o
        )
      }
      return (
        f[31] !== C || f[32] !== B || f[33] !== t
          ? ((u = (0, a.jsx)(tn, { ...t, tab: "people", loading: C, members: B })),
            (f[31] = C),
            (f[32] = B),
            (f[33] = t),
            (f[34] = u))
          : (u = f[34]),
        f[35] !== R || f[36] !== P || f[37] !== A || f[38] !== d
          ? ((p = (0, a.jsx)(ee.D, {
              hasNextPage: P,
              loadingPlaceholder: null,
              isFetchingNextPage: A,
              rootMargin: "0px 0px 520px 0px",
              rootRef: d,
              onLoadNextPage: R,
            })),
            (f[35] = R),
            (f[36] = P),
            (f[37] = A),
            (f[38] = d),
            (f[39] = p))
          : (p = f[39]),
        f[40] !== R || f[41] !== I
          ? ((g =
              I &&
              (0, a.jsx)(j.Mh, {
                onSelect: R,
                children: (0, a.jsx)(v.A, {
                  id: "profile.workspaceSearch.paginationRetry",
                  defaultMessage: "Couldn\u2019t load more profiles. Try again",
                }),
              })),
            (f[40] = R),
            (f[41] = I),
            (f[42] = g))
          : (g = f[42]),
        f[43] !== g || f[44] !== u || f[45] !== p
          ? ((h = (0, a.jsxs)(a.Fragment, { children: [u, p, g] })), (f[43] = g), (f[44] = u), (f[45] = p), (f[46] = h))
          : (h = f[46]),
        h
      )
    }
    function te(e) {
      let o = e.profile_url?.trim()
      return o ? [{ member: e, profileUrl: o }] : []
    }
    function to(e) {
      let o,
        t = (0, n.c)(6),
        d = (0, o2.t)(e.search, !0, e.searchEventLogger),
        { isLocalResult: c, isSearching: i } = d,
        s = tt(e.search, d.members, i && !d.isError, c, 5)
      if (0 === s.length) {
        let e
        return (
          t[0] !== i
            ? ((e = i ? (0, a.jsx)("span", { hidden: !0, "data-command-menu-loading": "true" }) : null),
              (t[0] = i),
              (t[1] = e))
            : (e = t[1]),
          e
        )
      }
      return (
        t[2] !== i || t[3] !== s || t[4] !== e
          ? ((o = (0, a.jsx)(tn, { ...e, tab: "all", loading: i, members: s })),
            (t[2] = i),
            (t[3] = s),
            (t[4] = e),
            (t[5] = o))
          : (o = t[5]),
        o
      )
    }
    function tt(e, o, t, a, d) {
      let i,
        s,
        r = (0, n.c)(8)
      r[0] !== d ? ((i = (e) => (null == d ? void 0 : e.value)), (r[0] = d), (r[1] = i)) : (i = r[1])
      let l = (0, c.wo)(i),
        m = (0, x.Ul)(o4.CD)
      return (
        r[2] !== a || r[3] !== d || r[4] !== o || r[5] !== e || r[6] !== l
          ? ((s = (t) => {
              let n = a ? o.map((e) => ({ ...e, isLocalResult: a })) : o
              if (!t?.length) return n
              let c = e.toLowerCase(),
                i = t.filter((e) => !e.isLocalResult && (0, o4.z)(e.member, c))
              return (0, Z.g)(n, i, ta, d, l)
            }),
            (r[2] = a),
            (r[3] = d),
            (r[4] = o),
            (r[5] = e),
            (r[6] = l),
            (r[7] = s))
          : (s = r[7]),
        (0, Z.p)(e && "@" !== e ? (m ?? "personal") : null, e, t && (null == m || a), s)
      )
    }
    function ta({ member: e, profileUrl: o }) {
      let t = "account_user_id" in e ? e.account_user_id : o
      return (0, Y._X)(`person:${t}`)
    }
    function tn(e) {
      let o,
        t,
        d,
        i,
        r = (0, n.c)(31),
        { close: l, loading: m, members: u, search: p, searchEventLogger: g, tab: h } = e,
        f = (0, x.gh)(el.GD),
        M = (0, s.A)(),
        T = (0, w.Zp)()
      r[0] !== u.length || r[1] !== p || r[2] !== g || r[3] !== h
        ? ((o = (e, o, t) => {
            g.logWorkspaceMemberResult({
              action: e,
              accountUserId: o,
              isLocalResult: t,
              resultCount: u.length,
              search: p,
              tab: h,
            })
          }),
          (r[0] = u.length),
          (r[1] = p),
          (r[2] = g),
          (r[3] = h),
          (r[4] = o))
        : (o = r[4])
      let b = o,
        y = m || void 0
      if (
        (r[5] !== p || r[6] !== h
          ? ((t = (0, a.jsx)(j.zZ, {
              children:
                "people" === h && 0 === p.length
                  ? (0, a.jsx)(v.A, { ...o6.RE })
                  : (0, a.jsx)(v.A, { id: "codex.commandMenu.peopleSearchGroup", defaultMessage: "People" }),
            })),
            (r[5] = p),
            (r[6] = h),
            (r[7] = t))
          : (t = r[7]),
        r[8] !== l ||
          r[9] !== M ||
          r[10] !== b ||
          r[11] !== u ||
          r[12] !== T ||
          r[13] !== f ||
          r[14] !== p ||
          r[15] !== g ||
          r[16] !== h)
      ) {
        let e
        ;(r[18] !== l ||
        r[19] !== M ||
        r[20] !== b ||
        r[21] !== T ||
        r[22] !== f ||
        r[23] !== p ||
        r[24] !== g ||
        r[25] !== h
          ? ((e = (e) => {
              let { member: o, profileUrl: t, isLocalResult: n } = e,
                d = void 0 !== n && n,
                c = "account_user_id" in o ? o.account_user_id : null,
                i = { id: c ?? t, value: ta({ member: o, profileUrl: t }), ...(0, o8.n)(o, M) }
              return (0, a.jsx)(
                j.Mh,
                {
                  onSelect: () => {
                    let e = (0, o1.y)(f, "all" === h ? "command_menu_all" : "command_menu_people")
                    ;("account_user_id" in o ? ((0, o4.B5)(f, o, d), b("open", o.account_user_id, d)) : (0, o0.H)(f, o),
                      g.closeSession("result-open"),
                      T(t, { state: e }),
                      l())
                  },
                  value: i.value,
                  children: (0, a.jsx)(o7.I, {
                    member: o,
                    row: i,
                    onResult: null == c ? void 0 : (e) => b(e, c, d),
                    query: p,
                  }),
                },
                i.id,
              )
            }),
            (r[18] = l),
            (r[19] = M),
            (r[20] = b),
            (r[21] = T),
            (r[22] = f),
            (r[23] = p),
            (r[24] = g),
            (r[25] = h),
            (r[26] = e))
          : (e = r[26]),
          (d = u.map(e)),
          (r[8] = l),
          (r[9] = M),
          (r[10] = b),
          (r[11] = u),
          (r[12] = T),
          (r[13] = f),
          (r[14] = p),
          (r[15] = g),
          (r[16] = h),
          (r[17] = d))
      } else d = r[17]
      return (
        r[27] !== y || r[28] !== t || r[29] !== d
          ? ((i = (0, a.jsx)(c.uB.Group, {
              className: "flex flex-col gap-1 select-none",
              "data-command-menu-loading": y,
              "data-command-menu-search-section": "people",
              heading: t,
              children: d,
            })),
            (r[27] = y),
            (r[28] = t),
            (r[29] = d),
            (r[30] = i))
          : (i = r[30]),
        i
      )
    }
    var td = t("ZOtJ"),
      tc = t("vF5L")
    let ti = (0, I._)(async () => (await t.e(302867).then(() => t("KHuR"))).InstantSearch, {
        errorFallback: ({ children: e, model: o }) => e(o),
      }),
      ts = (0, I._)(
        async () =>
          (await Promise.all([t.e(545487), t.e(109399)]).then(() => t("UTF2")))
            .VisibleSettingsUnifiedSearchSectionItems,
      ),
      tr = ["newTask", "openFolder"]
    function tl(e) {
      let o,
        t,
        d,
        r,
        l,
        p,
        h,
        T,
        I,
        N,
        E,
        G,
        L,
        U,
        K,
        W,
        q,
        V,
        z,
        H,
        Z,
        J,
        Q,
        X,
        ee = (0, n.c)(109),
        {
          close: eo,
          host: et,
          originElement: ea,
          search: en,
          searchEventLogger: ed,
          setSearch: ec,
          standaloneWindow: ei,
          children: es,
          focusInput: er,
          resultsListRef: em,
        } = e,
        eu = (0, x.gh)(el.GD),
        ep = et?.desktopSearch === !0
      ee[0] !== ep ? ((o = (0, Y.X)(ep)), (ee[0] = ep), (ee[1] = o)) : (o = ee[1])
      let eg = o,
        eh = (0, w.zy)(),
        ef = "space" === (0, eq.IT)(eh),
        ex = (0, s.A)()
      ee[2] !== ea ? ((t = () => (void 0 === ea ? (0, td.Jl)() : ea)), (ee[2] = ea), (ee[3] = t)) : (t = ee[3])
      let [eM] = (0, i.useState)(t)
      ee[4] !== eM || ee[5] !== eu
        ? ((d = () => {
            let e = eM
              ?.closest("[data-app-shell-tab-panel-controller]")
              ?.getAttribute("data-app-shell-tab-panel-controller")
            return "right" === e ? e : eu.get(D.SZ) && eu.get(D.yN) ? "right" : null
          }),
          (ee[4] = eM),
          (ee[5] = eu),
          (ee[6] = d))
        : (d = ee[6])
      let [ev] = (0, i.useState)(d),
        { selectedHostId: eT } = (0, eK.D8)(),
        ew = (0, eH.M0)(),
        eb = (0, O.N)((0, x.Ul)(oQ.vH)),
        ey = (0, x.Ul)(eV.lP)
      ee[7] === Symbol.for("react.memo_cache_sentinel") ? ((r = { name: "chatgpt" }), (ee[7] = r)) : (r = ee[7])
      let eS = (0, x._U)(b.G, r).isCapable
      ee[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = { parameter: "command_menu_people_tab" }), (ee[8] = l))
        : (l = ee[8])
      let ek = (0, x._U)(eS ? eE.Jb : null, l),
        eC = (0, x.Ul)(P.U)?.isCapable,
        eP = (0, x.Ul)(P.B)?.isCapable,
        eA = (0, x.Ul)(C.ph),
        ej = (0, x.Ul)(eY.Wi)
      ee[9] === Symbol.for("react.memo_cache_sentinel") ? ((p = tc.tu), (ee[9] = p)) : (p = ee[9])
      let eI = (0, x.Ul)(p),
        eR = "local-thread" === eu.value.routeKind ? eu.value : null,
        eF = (0, x._U)(y.qX, eR?.conversationId ?? null)
      ee[10] !== eF || ee[11] !== eR
        ? ((h = null == eR ? null : { hostId: eR.hostId ?? eF, threadId: eR.conversationId }),
          (ee[10] = eF),
          (ee[11] = eR),
          (ee[12] = h))
        : (h = ee[12])
      let e_ = (0, x._U)(_.K, h),
        eO = (0, x.Ul)(D.gU),
        eB = null != ei
      ee[13] !== ei ? ((T = ei ?? {}), (ee[13] = ei), (ee[14] = T)) : (T = ee[14])
      let { onSelectResult: eN, onNavigate: e0 } = T,
        e1 = ep && !eB && eS,
        e5 = (0, x.Ul)(!!ep && F.$7),
        e2 = (0, x.Ul)(!eB && B.gG),
        e3 = !eB && ("other" !== eu.value.routeKind || null != eu.value.persistentWorkspace),
        e7 = (0, x.Ul)(tc.m$),
        e6 = (0, x.Ul)($.YC),
        e8 = {
          canSearchSpace: e2,
          canUseChatGpt: eS,
          desktopSearch: ep,
          libraryAvailable: e5,
          showModeTabs: e1,
          showCodexTabs: !e1 || "codex" === ey,
        },
        e9 = (0, Y.IS)(e6, null != ek, e8),
        oe = (0, e$.E)(e9, "root", "actions"),
        oo = "chats" === e9,
        ot = "code" === e9,
        oa = ot || tk(e9),
        on = oe ? (e7.at(-1) ?? null) : null,
        od = (0, x.Ul)(e3 && ("root" === e9 || oa) ? R.H : null),
        oc = (0, x.Ul)(k.chatGptAuthenticatedAccountId$),
        oi = (0, x.Ul)(S.Sk),
        os = (0, x.Ul)(k.o8),
        or = JSON.stringify([e9, on?.id, oc, oi, os, od?.hostId, od?.roots]),
        ol = $.u,
        om = en.trim(),
        ou = "" === om,
        op = oo && ou,
        og = op ? ol : "",
        [oh, of] = (0, i.useState)(og),
        ox = (0, i.useRef)(oh)
      ee[15] !== eo || ee[16] !== em
        ? ((I = (e, o) => {
            eo(e, () => (0, Y.Yq)(em.current, ox.current, o))
          }),
          (ee[15] = eo),
          (ee[16] = em),
          (ee[17] = I))
        : (I = ee[17])
      let oM = (0, m.K)(I)
      ee[18] !== oM ? ((N = (e) => oM("chat", e)), (ee[18] = oM), (ee[19] = N)) : (N = ee[19])
      let ov = N,
        oT = (0, x.Ul)(eU.Yz),
        ow = (0, x.Ul)(A.k),
        ob = (0, ez.Zj)("1532120159")
      ee[20] === Symbol.for("react.memo_cache_sentinel")
        ? ((E = { name: "browser.in-app" }), (ee[20] = E))
        : (E = ee[20])
      let oy = (0, x._U)(b.G, E).isCapable,
        oD = (0, ez.Zj)("2717023667"),
        oS = (0, ez.Zj)("2171042036"),
        ok = "local" === (0, eW.Qz)(eT).kind
      ee[21] !== eS || ee[22] !== eA || ee[23] !== ej || ee[24] !== e3 || ee[25] !== eB || ee[26] !== ey
        ? ((G = (e) =>
            (!eB || !e.isWorkspaceScoped) &&
            ((e3 && "codex" === ey) || !e.modes?.some(tk)) &&
            tD(e.unifiedSearchFeature, { canUseChatGpt: eS, codexFeaturesAllowed: eA }) &&
            (0, u.bn)(e.requiredAccess, ej)),
          (ee[21] = eS),
          (ee[22] = eA),
          (ee[23] = ej),
          (ee[24] = e3),
          (ee[25] = eB),
          (ee[26] = ey),
          (ee[27] = G))
        : (G = ee[27])
      let oP = eb.filter(G),
        oA = oP.filter((e) => e.modes?.some((e) => e === e9 || (ot && tk(e))) ?? oe),
        oj = {
          root: ep ? tS.desktopSearchPlaceholder : tS.unifiedSearchPlaceholder,
          chats: tS.chatSearchPlaceholder,
          people: tS.peopleSearchPlaceholder,
          space: tS.spaceSearchPlaceholder,
          library: tS.librarySearchPlaceholder,
          actions: tS.actionSearchPlaceholder,
          code: tS.fileSearchPlaceholder,
          images: tS.imageSearchPlaceholder,
          files: tS.fileSearchPlaceholder,
          text: tS.fileSearchPlaceholder,
        },
        oI = null == on,
        oR = on?.searchPlaceholder ?? ex.formatMessage(oj[e9]),
        oF = (0, x.Ul)(B.pagesEnabled$),
        o_ = $.v3.filter((e) =>
          "people" === e
            ? !eB && null != ek
            : "space" === e
              ? !eB && oF && !0
              : !tk(e) ||
                (!eB &&
                  ("text" !== e || null != eG.appServices.workspaceSearch) &&
                  oP.some((o) => o.modes?.includes(e))),
        ),
        oO = (0, Y.TU)(o_, e8),
        oB = ep && tk(e9) ? "code" : e9
      ee[28] !== er || ee[29] !== eu || ee[30] !== en || ee[31] !== ed || ee[32] !== ec
        ? ((L = (e) => {
            ;(eu.set($.ek, null),
              eu.set(tc.m$, ty),
              eu.set($.YC, e),
              "images" === e && "" !== en.trim() && ed.openSession(),
              ec(en),
              er())
          }),
          (ee[28] = er),
          (ee[29] = eu),
          (ee[30] = en),
          (ee[31] = ed),
          (ee[32] = ec),
          (ee[33] = L))
        : (L = ee[33])
      let oN = L,
        oG =
          "root" === e9
            ? []
            : oA
                .filter(tb)
                .filter((e) => !ot || e.modes?.includes("text") || !oA.some(tw))
                .map(tT)
      {
        let e
        ;(ee[35] !== oy ||
        ee[36] !== eS ||
        ee[37] !== eP ||
        ee[38] !== eA ||
        ee[39] !== ej ||
        ee[40] !== oS ||
        ee[41] !== e_ ||
        ee[42] !== eO ||
        ee[43] !== eB ||
        ee[44] !== eC ||
        ee[45] !== oT ||
        ee[46] !== eI
          ? ((e = u.zQ.filter(
              (e) =>
                !(
                  !(0, u.Ix)(e) ||
                  (eB && "workspace" === e.unifiedSearchGroupKey && "openFolder" !== e.id) ||
                  !(0, u.mg)(e, ej) ||
                  !tD(e.unifiedSearchFeature, { canUseChatGpt: eS, codexFeaturesAllowed: eA }) ||
                  ("openAvatarOverlay" === e.id && !oT) ||
                  ("toggleSidebar" === e.id && !eO) ||
                  ("manageTasks" === e.id && !eC && !eP) ||
                  ("newTab" === e.id && !oy) ||
                  ("openControlWindow" === e.id && !oS) ||
                  ("archiveThread" === e.id && (e_ || (0, tc.ZJ)(eI, "deleteOrbit") > 0))
                ) &&
                ((0, eQ.Zu)(e.id) || (0, tc.ZJ)(eI, e.id) > 0),
            )),
            (ee[35] = oy),
            (ee[36] = eS),
            (ee[37] = eP),
            (ee[38] = eA),
            (ee[39] = ej),
            (ee[40] = oS),
            (ee[41] = e_),
            (ee[42] = eO),
            (ee[43] = eB),
            (ee[44] = eC),
            (ee[45] = oT),
            (ee[46] = eI),
            (ee[47] = e))
          : (e = ee[47]),
          (U = e))
      }
      let oL = U
      ee[48] !== ec
        ? ((K = () => {
            ec("")
          }),
          (ee[48] = ec),
          (ee[49] = K))
        : (K = ee[49])
      let oU = K,
        oK = (e) => {
          let o = e9
          return (
            ot && (o = e.modes?.includes("text") ? "text" : "files"),
            (0, a.jsx)(
              i.Fragment,
              {
                children: e.results?.(
                  { query: en, mode: o, combined: ot },
                  { close: () => oM(e.entityType ?? "command"), clearSearch: oU, setSearch: ec },
                ),
              },
              e.id,
            )
          )
        }
      ee[50] !== oU || ee[51] !== e7 || ee[52] !== eu
        ? ((W = () => {
            ;(eu.set(tc.m$, e7.slice(0, -1)), oU())
          }),
          (ee[50] = oU),
          (ee[51] = e7),
          (ee[52] = eu),
          (ee[53] = W))
        : (W = ee[53])
      let oW = W
      ee[54] !== ow ||
      ee[55] !== eS ||
      ee[56] !== oM ||
      ee[57] !== ex ||
      ee[58] !== ob ||
      ee[59] !== eM ||
      ee[60] !== ev ||
      ee[61] !== eI ||
      ee[62] !== ed ||
      ee[63] !== ei
        ? ((q = (e) => {
            let o = "openAvatarOverlay" === e.id && ow,
              t = (0, tc.iG)(eI, e.id),
              n = (0, eJ.j)(e, ex, t, ob),
              d = n.title
            "openAvatarOverlay" === e.id && ob
              ? (d = ow
                  ? ex.formatMessage({ id: "codex.command.hideMiniOverlay", defaultMessage: "Hide Mini" })
                  : ex.formatMessage({ id: "codex.command.showMiniOverlay", defaultMessage: "Show Mini" }))
              : "openAvatarOverlay" === e.id &&
                (d = o
                  ? ex.formatMessage(tS.tuckAwayPet)
                  : ex.formatMessage({ id: "codex.command.wakeMiniOverlay", defaultMessage: "Wake Mini" }))
            let c = o ? ex.formatMessage(tS.tuckAwayPetDescription) : n.description
            return (0, a.jsx)(
              oC,
              {
                command: e,
                close: () => oM("command"),
                description: c,
                icon: t?.icon,
                originElement: eM,
                originPanel: ev,
                onRunCommand:
                  "openAvatarOverlay" === e.id && null == ei
                    ? () => {
                        ;((0, eL.r)(eG.appServices?.avatarOverlay?.toggle({ open: !ow })), oM("command"))
                      }
                    : ei?.onRunCommand,
                onOpenChatSearch: () => {
                  eS && ed.openSession()
                },
                searchKeywords:
                  "openAvatarOverlay" === e.id
                    ? [n.title, ex.formatMessage(tS.tuckAwayPet), ex.formatMessage(tS.petSearchAlias)]
                    : void 0,
                title: d,
              },
              e.id,
            )
          }),
          (ee[54] = ow),
          (ee[55] = eS),
          (ee[56] = oM),
          (ee[57] = ex),
          (ee[58] = ob),
          (ee[59] = eM),
          (ee[60] = ev),
          (ee[61] = eI),
          (ee[62] = ed),
          (ee[63] = ei),
          (ee[64] = q))
        : (q = ee[64])
      let oq = q,
        oV = [],
        oz = oA.filter(tv),
        o$ = "people" === e9,
        oH = "images" === e9,
        oZ = (0, e$.E)(e9, "space", "library") || oH,
        oY = oz.length > 0 || !oe,
        o0 = "root" === e9 && null == on && !oY,
        o1 = o0 && ou,
        o5 = ep && o1,
        o2 = (0, Y.ks)(o1 ? "chats" : e9, en),
        o3 = o0 ? oA.filter((e) => !o1 && !e.modes?.some(tk)) : oA
      ee[65] !== ov ||
      ee[66] !== ep ||
      ee[67] !== ew ||
      ee[68] !== eN ||
      ee[69] !== o5 ||
      ee[70] !== op ||
      ee[71] !== o1
        ? ((V =
            o1 || op
              ? (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsx)(eZ.Br, {
                    compactRecents: o5,
                    desktopSearch: ep,
                    close: ov,
                    navigateToLocalConversation: ew,
                    onSelectResult: eN,
                  }),
                })
              : null),
          (ee[65] = ov),
          (ee[66] = ep),
          (ee[67] = ew),
          (ee[68] = eN),
          (ee[69] = o5),
          (ee[70] = op),
          (ee[71] = o1),
          (ee[72] = V))
        : (V = ee[72])
      let o4 = V,
        o7 =
          oY || null == o2
            ? null
            : (0, a.jsx)(
                eZ.UnifiedSearchChatContent,
                {
                  desktopSearch: ep,
                  close: ov,
                  navigateToLocalConversation: ew,
                  presentation: o1 ? "focused" : "quick",
                  searchPlan: o2,
                  search: en,
                  searchEventLogger: ed,
                  onSelectResult: eN,
                  onStartNewConversation: null == ei ? void 0 : () => ei.onRunCommand("newTask"),
                },
                "group-chat-search-results",
              ),
        o6 =
          (o0 || oZ) && null == ei
            ? (0, a.jsx)(a.Fragment, {
                children: (0, a.jsx)(eD, {
                  desktopSearch: ep,
                  mode: e9,
                  close: () => oM("page"),
                  searchEventLogger: ed,
                }),
              })
            : null,
        o8 = []
      if (ou && !oY)
        for (let e of tr) {
          let o = oL.find((o) => o.id === e)
          o && o8.push(o)
        }
      if (ee[73] !== oL || ee[74] !== oY || ee[75] !== ou || ee[76] !== oq || ee[77] !== o1) {
        let e, o
        ee[79] !== oY || ee[80] !== ou || ee[81] !== o1
          ? ((e = (e) => !oY && !o1 && (!ou || !tr.includes(e.id))),
            (ee[79] = oY),
            (ee[80] = ou),
            (ee[81] = o1),
            (ee[82] = e))
          : (e = ee[82])
        let t = oL.filter(e)
        ;(ee[83] !== oq ? ((o = (e) => e.map(oq)), (ee[83] = oq), (ee[84] = o)) : (o = ee[84]),
          (z = f()(g()(t, tM), o)),
          (ee[73] = oL),
          (ee[74] = oY),
          (ee[75] = ou),
          (ee[76] = oq),
          (ee[77] = o1),
          (ee[78] = z))
      } else z = ee[78]
      let te = z,
        tt = (0, Y.w0)(om, oL.some(tx))
      ee[85] !== oM ? ((H = () => oM("person")), (ee[85] = oM), (ee[86] = H)) : (H = ee[86])
      let ta = H
      if (oZ) null != o6 && oV.push(o6)
      else if (op && null == ei) null != o4 && oV.push(o4)
      else if (oo && null != o2 && null == ei)
        oV.push(
          (0, a.jsx)(
            eZ.ql,
            {
              desktopSearch: ep,
              close: ov,
              navigateToLocalConversation: ew,
              pageSize: o2.maxResults,
              scrollRef: em,
              search: om,
              searchEventLogger: ed,
            },
            "group-threads",
          ),
        )
      else if (oo && null != o2) {
        let e
        ;(ee[87] !== ei
          ? ((e = null == ei ? void 0 : () => ei.onRunCommand("newTask")), (ee[87] = ei), (ee[88] = e))
          : (e = ee[88]),
          oV.push(
            (0, a.jsx)(
              eZ.UnifiedSearchChatContent,
              {
                desktopSearch: ep,
                close: ov,
                navigateToLocalConversation: ew,
                presentation: "focused",
                searchPlan: o2,
                search: en,
                searchEventLogger: ed,
                onSelectResult: eN,
                onStartNewConversation: e,
              },
              "group-threads",
            ),
          ))
      } else if (oY) {
        let e = oa ? oA : oz
        oV.push(...e.map(oK))
      } else oV.push(...o3.filter(tf).map(oK))
      if (o8.length > 0) {
        let e, o
        ;(ee[89] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(j.zZ, {
              children: (0, a.jsx)(v.A, { id: "codex.commandMenu.suggestedGroup", defaultMessage: "Quick actions" }),
            })),
            (ee[89] = e))
          : (e = ee[89]),
          ee[90] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = { gap: "var(--spacing)" }), (ee[90] = o))
            : (o = ee[90]),
          oV.push(
            (0, a.jsx)(
              c.uB.Group,
              { heading: e, className: "flex flex-col", style: o, children: o8.map(oq) },
              "group-suggested",
            ),
          ))
      }
      ee[91] !== oM || ee[92] !== eA || ee[93] !== ok || ee[94] !== e0 || ee[95] !== eT || ee[96] !== o1
        ? ((Z =
            eA && !o1
              ? (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsx)(ts, {
                    close: () => oM("settings"),
                    isSelectedHostLocal: ok,
                    selectedHostId: eT,
                    onNavigate: e0,
                  }),
                })
              : null),
          (ee[91] = oM),
          (ee[92] = eA),
          (ee[93] = ok),
          (ee[94] = e0),
          (ee[95] = eT),
          (ee[96] = o1),
          (ee[97] = Z))
        : (Z = ee[97])
      let tn = Z
      if ((oY || null == tn || tt || oV.push(tn), !oY)) {
        let e,
          o = te[""]
        ;(ee[98] !== o
          ? ((e = (0, a.jsx)(c.uB.Group, { children: o }, "ungrouped-actions")), (ee[98] = o), (ee[99] = e))
          : (e = ee[99]),
          oV.push(e))
      }
      for (let e of u.tU) {
        if (oY) break
        let o = te[e],
          t = o3.filter((o) => o.groupKey === e).map(oK)
        ;(o?.length || 0 !== t.length) &&
          (oV.push(
            (0, a.jsxs)(
              c.uB.Group,
              {
                heading: (0, a.jsx)(j.zZ, { children: (0, a.jsx)(v.A, { ...tS[e] }) }),
                className: "flex flex-col",
                style: { gap: "var(--spacing)" },
                children: [t, o],
              },
              `group-${e}`,
            ),
          ),
          tt && "configure" === e && null != tn && oV.push(tn))
      }
      if ((oY || oV.push(...o3.filter(th).map(oK)), o$ && null != ek)) {
        let e
        ;(ee[100] !== ta || ee[101] !== ek || ee[102] !== em || ee[103] !== ed || ee[104] !== om
          ? ((e = (0, a.jsx)(
              o9,
              { mode: ek, scrollRef: em, close: ta, search: om, searchEventLogger: ed },
              "group-people-search",
            )),
            (ee[100] = ta),
            (ee[101] = ek),
            (ee[102] = em),
            (ee[103] = ed),
            (ee[104] = om),
            (ee[105] = e))
          : (e = ee[105]),
          oV.push(e))
      }
      let tl = o0
          ? {
              actions: oV,
              space: [o6],
              chats: [o4, o1 ? null : o7],
              files: oA.filter(tg).map(oK),
              text: oA.filter(tp).map(oK),
            }
          : null,
        tC = o1 && ef ? ["actions", "space", "chats", "files", "text"] : ["actions", "chats", "space", "files", "text"],
        tP = {
          defaultValue: og || void 0,
          selectionScope: or + og,
          value: oh,
          loop: op && !eB,
          shouldFilter: !o5 && oe,
          filter: eg,
          label: ex.formatMessage(oX.b.dialogTitle),
          onValueChange: (e) => {
            ;((ox.current = e), of(e))
          },
        }
      ;("text" === e9 || ot ? (J = 256) : o$ && "personal" === ek && (J = 100),
        oG.length > 0 &&
          (Q = ep
            ? ex.formatMessage({
                id: "codex.commandMenu.searchOptionsKeyboardHint",
                defaultMessage: "F6 focuses search options",
              })
            : ex.formatMessage({
                id: "codex.commandMenu.searchKeyboardHint",
                defaultMessage: "Tab switches search; F6 focuses search options",
              })))
      let tA = {
        autoFocus: null != ei,
        "aria-description": Q,
        maxLength: J,
        placeholder: oR,
        value: en,
        onValueChange: (e) => {
          ;((0, tc.ks)(eu, e9, e),
            (0, M.flushSync)(() => {
              ec(e)
            }))
          let o = (0, Y.ks)(e9, e)
          eS &&
            ((oH && "" !== e.trim()) || (o?.includeContentResults && (oo || (null == on && !oY)))) &&
            ed.openSession()
        },
        onKeyDown: (e) => {
          e.shiftKey && ("Home" === e.key || "End" === e.key)
            ? e.stopPropagation()
            : !eX(e) &&
              (ep ||
                !oI ||
                "Tab" !== e.key ||
                e.defaultPrevented ||
                e.altKey ||
                e.ctrlKey ||
                e.metaKey ||
                e.nativeEvent.isComposing ||
                (e.preventDefault(), oN(oO[(oO.indexOf(oB) + (e.shiftKey ? -1 : 1) + oO.length) % oO.length])))
        },
      }
      tP.onKeyDown =
        null != ei
          ? (e) => {
              "Escape" !== e.key || e.nativeEvent.isComposing || (e.preventDefault(), null != on ? oW() : oM())
            }
          : tu
      let tj = null
      oa && (0 === oA.length || od?.roots.length === 0)
        ? (tj = "choose-folder")
        : ((ot && !ou) || (oe && null == o2)) && (tj = "no-matches")
      let tI = oV
      ;(null != tl &&
        (tI = o5
          ? (0, a.jsxs)(a.Fragment, {
              children: [
                oV,
                (0, a.jsxs)("div", {
                  "data-desktop-search-recents": !0,
                  children: [
                    (0, a.jsx)(j.zZ, {
                      children: (0, a.jsx)(v.A, {
                        id: "codex.commandMenu.recentSearchesGroup",
                        defaultMessage: "Recent searches",
                      }),
                    }),
                    ef ? o6 : o4,
                    ef ? o4 : o6,
                  ],
                }),
              ],
            })
          : (0, a.jsxs)(a.Fragment, {
              children: [
                tC.map((e) =>
                  ep && !o1
                    ? (0, a.jsx)(i.Fragment, { children: tl[e] }, e)
                    : (0, a.jsx)("div", { children: tl[e] }, e),
                ),
                (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsx)("div", { children: (0, a.jsx)(oJ, { close: () => oM("dot"), onNavigate: e0 }) }),
                }),
                (0, a.jsx)("div", {
                  children:
                    null == ei && oy && oD
                      ? (0, a.jsx)(oE, {
                          request: { query: en, mode: e9 },
                          session: { close: () => oM("browser_tab") },
                        })
                      : null,
                }),
                !ep && null == ei && eS ? (0, a.jsx)(to, { close: ta, search: om, searchEventLogger: ed }) : null,
              ],
            })),
        ee[106] !== oL || ee[107] !== ei
          ? ((X = null == ei ? null : (0, a.jsx)(e4, { commandIds: oL.map(tm), onRunCommand: ei.onRunCommand })),
            (ee[106] = oL),
            (ee[107] = ei),
            (ee[108] = X))
          : (X = ee[108]))
      let tR = {
        desktopSearch: ep,
        showTabs: oI,
        commandProps: tP,
        shortcuts: X,
        controls: { inputProps: tA, controls: 0 === oG.length ? null : oG, mode: oB, modes: oO, onSelect: oN },
        results: tI,
        selectionKey: or,
        emptyState: tj,
        page: null == on ? null : { title: on.title, accessory: oz[0]?.pageAccessory, onBack: oW },
      }
      return et?.instantModel && o0
        ? (0, a.jsx)(ti, {
            model: tR,
            instantModel: et.instantModel,
            editedBeforeMount:
              et.openingEdit?.query === en && et.openingEdit.account === oc && et.openingEdit.user === os,
            close: ov,
            children: es,
          })
        : es(tR)
    }
    function tm(e) {
      let { id: o } = e
      return o
    }
    function tu(e) {
      e.target instanceof Node && !e.target.isConnected && e.stopPropagation()
    }
    function tp(e) {
      return e.modes?.includes("text")
    }
    function tg(e) {
      return e.modes?.includes("files")
    }
    function th(e) {
      return null == e.groupKey && (e.order ?? 0) >= 0
    }
    function tf(e) {
      return null == e.groupKey && (e.order ?? 0) < 0
    }
    function tx(e) {
      return "importExternalAgent" === e.id && "configure" === e.unifiedSearchGroupKey
    }
    function tM(e) {
      return e.unifiedSearchGroupKey ?? ""
    }
    function tv(e) {
      return e.exclusive
    }
    function tT(e) {
      return (0, a.jsx)(i.Fragment, { children: e.controls }, e.id)
    }
    function tw(e) {
      return e.modes?.includes("text")
    }
    function tb(e) {
      return null != e.controls
    }
    function ty(e) {
      return 0 === e.length ? e : []
    }
    function tD(e, { canUseChatGpt: o, codexFeaturesAllowed: t }) {
      switch (e) {
        case void 0:
          return !0
        case "chatgpt":
          return o
        case "codex":
          return t
      }
    }
    let tS = (0, T.YK)({
      thread: { id: "codex.commandGroup.thread", defaultMessage: "Chat" },
      navigation: { id: "codex.commandGroup.navigation", defaultMessage: "Navigation" },
      panels: { id: "codex.commandGroup.panels", defaultMessage: "Panels" },
      workspace: { id: "codex.commandGroup.workspace", defaultMessage: "Project" },
      configure: { id: "codex.commandGroup.configure", defaultMessage: "Configure" },
      app: { id: "codex.commandGroup.app", defaultMessage: "App" },
      skills: { id: "codex.commandGroup.skills", defaultMessage: "Skills" },
      imageSearchPlaceholder: { id: "codex.commandMenu.imageSearchPlaceholder", defaultMessage: "Search images" },
      librarySearchPlaceholder: { id: "codex.commandMenu.librarySearchPlaceholder", defaultMessage: "Search Library" },
      spaceSearchPlaceholder: { id: "codex.commandMenu.spaceSearchPlaceholder", defaultMessage: "Search Space" },
      chatSearchPlaceholder: { id: "codex.commandMenu.chatSearchPlaceholder", defaultMessage: "Search chats" },
      peopleSearchPlaceholder: { id: "codex.commandMenu.peopleSearchPlaceholder", defaultMessage: "Search people" },
      fileSearchPlaceholder: { id: "codex.commandMenu.fileSearchPlaceholder", defaultMessage: "Search files" },
      actionSearchPlaceholder: { id: "codex.commandMenu.actionSearchPlaceholder", defaultMessage: "Search actions" },
      desktopSearchPlaceholder: { id: "codex.commandMenu.desktopSearchPlaceholder", defaultMessage: "Search" },
      unifiedSearchPlaceholder: { id: "codex.commandMenu.unifiedSearchPlaceholder", defaultMessage: "Search ChatGPT" },
      tuckAwayPet: { id: "codex.command.hideMiniOverlay", defaultMessage: "Hide Mini" },
      tuckAwayPetDescription: { id: "codex.commandDescription.tuckAwayMiniOverlay", defaultMessage: "Tuck away Mini" },
      petSearchAlias: { id: "codex.commandMenu.miniPetSearchAlias", defaultMessage: "pet pets" },
    })
    function tk(e) {
      return (0, e$.E)(e, "files", "text")
    }
    var tC = t("BrP7"),
      tP = t("zLIa"),
      tA = t("i7fz"),
      tj = t("ea2v"),
      tI = t("ryOs"),
      tR = t("wQlV")
    function tF(e) {
      let o,
        t,
        d,
        i,
        r,
        l = (0, n.c)(25),
        {
          children: m,
          queryOverlay: u,
          footer: p,
          controls: g,
          desktopSearch: h,
          host: f,
          inputProps: M,
          mode: v,
          modes: T,
          onSelect: w,
          showTabs: b,
        } = e,
        y = (0, x.gh)(er.u)
      l[0] !== y
        ? ((o = (e) => {
            if (null != e) return () => (0, tj.Ji)(y, e)
          }),
          (l[0] = y),
          (l[1] = o))
        : (o = l[1])
      let D = o,
        S = (0, s.A)()
      l[2] !== g || l[3] !== h || l[4] !== S || l[5] !== v || l[6] !== T || l[7] !== w || l[8] !== b
        ? ((t =
            b &&
            (0, a.jsxs)("div", {
              "data-search-tabs": !0,
              className: h
                ? "flex h-9 min-w-0 shrink-0 items-center gap-2 overflow-x-auto ps-6 pe-3 select-none"
                : "flex min-w-0 shrink-0 items-center gap-2 overflow-x-auto border-t border-default py-1 pe-2 select-none",
              children: [
                (0, a.jsx)(tC.t, {
                  ariaLabel: S.formatMessage({ id: "codex.commandMenu.searchScopes", defaultMessage: "Search in" }),
                  className: "shrink-0",
                  onSelect: w,
                  selectedKey: v,
                  tabs: T.map(tO),
                  variant: h ? "searchFilter" : "search",
                }),
                null == g
                  ? null
                  : (0, a.jsx)("div", {
                      className: "ms-auto flex min-w-0 shrink-0 items-center justify-end gap-2",
                      "data-search-options": !0,
                      role: "toolbar",
                      tabIndex: -1,
                      "aria-label": S.formatMessage({
                        id: "codex.commandMenu.searchOptions",
                        defaultMessage: "Search options",
                      }),
                      onKeyDown: t_,
                      children: g,
                    }),
              ],
            })),
          (l[2] = g),
          (l[3] = h),
          (l[4] = S),
          (l[5] = v),
          (l[6] = T),
          (l[7] = w),
          (l[8] = b),
          (l[9] = t))
        : (t = l[9])
      let k = t
      ;(l[10] !== D || l[11] !== f || l[12] !== M || l[13] !== y
        ? ((d =
            null == f
              ? (0, a.jsx)(tP.pd, {
                  ref: D,
                  variant: "search",
                  focusRing: !1,
                  onInputCapture: (e) => (0, tj.gu)(y, e.currentTarget, e.nativeEvent, M.value ?? ""),
                  onKeyDownCapture: (e) => (0, tI.d)(y, e.currentTarget, e.nativeEvent),
                })
              : (0, a.jsx)(tB, { host: f })),
          (l[10] = D),
          (l[11] = f),
          (l[12] = M),
          (l[13] = y),
          (l[14] = d))
        : (d = l[14]),
        l[15] !== M || l[16] !== d
          ? ((i = (0, a.jsx)(c.uB.Input, { ...M, asChild: !0, children: d })), (l[15] = M), (l[16] = d), (l[17] = i))
          : (i = l[17]))
      let C = h && k,
        P = !h && k
      return (
        l[18] !== m || l[19] !== p || l[20] !== u || l[21] !== i || l[22] !== C || l[23] !== P
          ? ((r = (0, a.jsxs)(a.Fragment, { children: [i, u, C, m, p, P] })),
            (l[18] = m),
            (l[19] = p),
            (l[20] = u),
            (l[21] = i),
            (l[22] = C),
            (l[23] = P),
            (l[24] = r))
          : (r = l[24]),
        r
      )
    }
    function t_(e) {
      !e.defaultPrevented && !(0, tA.X)(e.nativeEvent) && (0, tR.L)(e) ? e.stopPropagation() : eX(e)
    }
    function tO(e) {
      return { key: e, name: (0, a.jsx)(v.A, { ...tE[e] }) }
    }
    function tB(e) {
      let o,
        t,
        d,
        c,
        s,
        r,
        l,
        u,
        p,
        g,
        h,
        f = (0, n.c)(19)
      if (f[0] !== e) {
        let { host: a, onChange: n, onKeyDown: i, value: s, ...r } = e
        ;((t = a), (d = n), (c = i), (o = r), (f[0] = e), (f[1] = o), (f[2] = t), (f[3] = d), (f[4] = c))
      } else ((o = f[1]), (t = f[2]), (d = f[3]), (c = f[4]))
      let [x] = (0, i.useState)(tN),
        v = (0, i.useRef)(null)
      f[5] !== d ? ((s = (e) => d?.(e)), (f[5] = d), (f[6] = s)) : (s = f[6])
      let T = (0, m.K)(s)
      f[7] !== c
        ? ((r = (e) => {
            if ((c?.(e), e.defaultPrevented || e.isPropagationStopped() || e.nativeEvent.isComposing || !(0, tR.L)(e)))
              return
            let o = new KeyboardEvent("keydown", e.nativeEvent)
            v.current?.dispatchEvent(o) === !1 && e.preventDefault()
          }),
          (f[7] = c),
          (f[8] = r))
        : (r = f[8])
      let w = (0, m.K)(r)
      f[9] !== o || f[10] !== T || f[11] !== w
        ? ((l = { ...o, onChange: T, onKeyDown: w }), (f[9] = o), (f[10] = T), (f[11] = w), (f[12] = l))
        : (l = f[12])
      let b = l,
        [y, D] = (0, i.useState)(b)
      return (
        oR()(y, b) || D(b),
        f[13] !== y ? ((u = () => y), (p = [y]), (f[13] = y), (f[14] = u), (f[15] = p)) : ((u = f[14]), (p = f[15])),
        (0, i.useImperativeHandle)(t.setInputProps, u, p),
        f[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, a.jsx)("span", { ref: v })), (f[16] = g))
          : (g = f[16]),
        f[17] !== x ? ((h = (0, M.createPortal)(g, x)), (f[17] = x), (f[18] = h)) : (h = f[18]),
        h
      )
    }
    function tN() {
      return document.createDocumentFragment()
    }
    let tE = (0, T.YK)({
      root: { id: "codex.commandMenu.scope.everywhere", defaultMessage: "All" },
      chats: { id: "codex.commandMenu.scope.chats", defaultMessage: "Chats" },
      people: { id: "codex.commandMenu.scope.people", defaultMessage: "People" },
      space: { id: "codex.commandMenu.scope.space", defaultMessage: "Space" },
      library: { id: "codex.chatGptSearch.filterLibrary", defaultMessage: "Library" },
      actions: { id: "codex.commandMenu.scope.actions", defaultMessage: "Actions" },
      code: { id: "codex.commandMenu.scope.code", defaultMessage: "Code" },
      images: { id: "codex.commandMenu.scope.images", defaultMessage: "Images" },
      files: { id: "codex.commandMenu.scope.files", defaultMessage: "Files" },
      text: { id: "codex.commandMenu.scope.text", defaultMessage: "Text" },
    })
    var tG = t("QQvF"),
      tL = t("RNul")
    function tU(e) {
      let o,
        t,
        d,
        i,
        s,
        r,
        l = (0, n.c)(15),
        { children: m, showDesktopSearchShimmer: u, emptyState: p, listRef: g } = e
      return (
        l[0] !== p
          ? ((o =
              "choose-folder" === p &&
              (0, a.jsx)("div", {
                "data-cmdk-empty": !0,
                "data-command-menu-search-state": !0,
                children: (0, a.jsx)(v.A, {
                  id: "codex.commandMenu.chooseSearchFolder",
                  defaultMessage: "Choose a folder to search files",
                }),
              })),
            (l[0] = p),
            (l[1] = o))
          : (o = l[1]),
        l[2] !== p ? ((t = "no-matches" === p && (0, a.jsx)(j.BN, {})), (l[2] = p), (l[3] = t)) : (t = l[3]),
        l[4] !== u
          ? ((d =
              u &&
              (0, a.jsx)("div", {
                "aria-hidden": !0,
                className: "hidden",
                "data-command-menu-search-shimmer": !0,
                children: (0, a.jsx)(tG.S, { compact: !0 }),
              })),
            (l[4] = u),
            (l[5] = d))
          : (d = l[5]),
        l[6] !== m || l[7] !== g || l[8] !== o || l[9] !== t || l[10] !== d
          ? ((i = (0, a.jsxs)(c.uB.List, { ref: g, children: [m, o, t, d] })),
            (l[6] = m),
            (l[7] = g),
            (l[8] = o),
            (l[9] = t),
            (l[10] = d),
            (l[11] = i))
          : (i = l[11]),
        l[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)("span", {
              "aria-hidden": !0,
              className: "pointer-events-none absolute end-4 top-4 hidden text-secondary",
              "data-command-menu-search-loading": !0,
              children: (0, a.jsx)(tL.y, { as: "span", className: "icon-sm" }),
            })),
            (l[12] = s))
          : (s = l[12]),
        l[13] !== i ? ((r = (0, a.jsxs)(a.Fragment, { children: [i, s] })), (l[13] = i), (l[14] = r)) : (r = l[14]),
        r
      )
    }
    function tK(e) {
      let o,
        t,
        u,
        p,
        g = (0, n.c)(14),
        h = (0, s.A)(),
        f = (0, i.useRef)(null),
        x = (0, i.useRef)(null)
      g[0] !== e
        ? ((o = (o) => {
            ;((x.current = o), e.inputRef(o))
          }),
          (g[0] = e),
          (g[1] = o))
        : (o = g[1])
      let M = (0, m.K)(o)
      return (
        g[2] !== e.host?.input
          ? ((t = () => (e.host?.input ?? x).current?.focus()), (g[2] = e.host?.input), (g[3] = t))
          : (t = g[3]),
        g[4] !== h || g[5] !== e.host || g[6] !== e.search || g[7] !== e.standaloneWindow || g[8] !== M
          ? ((u = (o) =>
              (0, a.jsxs)(c.uB, {
                ...o.commandProps,
                "data-command-menu-variant": null == e.standaloneWindow ? void 0 : "standalone",
                className: null == e.host || null != e.standaloneWindow ? void 0 : "contents!",
                children: [
                  o.shortcuts,
                  (0, a.jsxs)(tF, {
                    ...o.controls,
                    showTabs: o.showTabs,
                    desktopSearch: o.desktopSearch,
                    host: e.host,
                    inputProps: { ...o.controls.inputProps, ref: null == e.host ? M : void 0 },
                    children: [
                      null == o.page
                        ? null
                        : (0, a.jsx)(l.fy, {
                            ariaLabel: h.formatMessage({
                              id: "codex.commandMenu.backToCommands",
                              defaultMessage: "Back to commands",
                            }),
                            density: "row",
                            icon: (0, a.jsx)(r.I, { asset: d.z }),
                            isSelected: !1,
                            title: (0, a.jsx)("span", { title: o.page.title, children: o.page.title }),
                            rightText: o.page.accessory,
                            showDivider: !1,
                            onSelect: (e) => {
                              ;(e.stopPropagation(), o.page?.onBack())
                            },
                          }),
                      (0, a.jsx)(
                        tU,
                        {
                          listRef: f,
                          showDesktopSearchShimmer: o.desktopSearch && "" !== e.search.trim(),
                          emptyState: o.emptyState,
                          children: o.results,
                        },
                        o.selectionKey,
                      ),
                    ],
                  }),
                ],
              })),
            (g[4] = h),
            (g[5] = e.host),
            (g[6] = e.search),
            (g[7] = e.standaloneWindow),
            (g[8] = M),
            (g[9] = u))
          : (u = g[9]),
        g[10] !== e || g[11] !== t || g[12] !== u
          ? ((p = (0, a.jsx)(tl, { ...e, resultsListRef: f, focusInput: t, children: u })),
            (g[10] = e),
            (g[11] = t),
            (g[12] = u),
            (g[13] = p))
          : (p = g[13]),
        p
      )
    }
  },
  nRNm(e, o, t) {
    var a = t("alUj"),
      n = t("niyd"),
      d = t("AApV"),
      c = t("iiZm")
    t.d(
      o,
      {},
      {
        _: function (e) {
          let o,
            t,
            i,
            s,
            r,
            l,
            m = (0, n.c)(22),
            { text: u, query: p, shouldAdjustStart: g, fragments: h } = e,
            f = void 0 !== g && g
          m[0] !== p || m[1] !== h || m[2] !== u
            ? ((o = void 0 === h ? (0, c.d7)(u, p) : h), (m[0] = p), (m[1] = h), (m[2] = u), (m[3] = o))
            : (o = m[3])
          let x = o
          if (null == x || 0 === x.length) {
            let e
            return (
              m[4] !== u ? ((e = (0, a.jsx)(a.Fragment, { children: u })), (m[4] = u), (m[5] = e)) : (e = m[5]),
              e
            )
          }
          m[6] !== x[0].startOffset || m[7] !== f || m[8] !== u
            ? ((t = u.slice(0, x[0].startOffset)),
              (i = f ? Array.from(t.slice(-16)).slice(-8).join("") : t),
              (m[6] = x[0].startOffset),
              (m[7] = f),
              (m[8] = u),
              (m[9] = t),
              (m[10] = i))
            : ((t = m[9]), (i = m[10]))
          let M = i,
            v = M.length < t.length ? "\u2026" : ""
          return (
            m[11] !== x || m[12] !== M || m[13] !== u
              ? ((s = x.map((e, o) => {
                  let { startOffset: t, endOffset: n } = e
                  return (0, a.jsxs)(
                    d.Fragment,
                    {
                      children: [
                        0 === o ? M : u.slice(x[o - 1].endOffset, t),
                        (0, a.jsx)("span", { className: "text-default", children: u.slice(t, n) }),
                      ],
                    },
                    t,
                  )
                })),
                (m[11] = x),
                (m[12] = M),
                (m[13] = u),
                (m[14] = s))
              : (s = m[14]),
            m[15] !== x || m[16] !== u
              ? ((r = u.slice(x[x.length - 1].endOffset)), (m[15] = x), (m[16] = u), (m[17] = r))
              : (r = m[17]),
            m[18] !== v || m[19] !== s || m[20] !== r
              ? ((l = (0, a.jsxs)("span", { className: "text-codex-description", children: [v, s, r] })),
                (m[18] = v),
                (m[19] = s),
                (m[20] = r),
                (m[21] = l))
              : (l = m[21]),
            l
          )
        },
      },
    )
  },
  pYUv(e, o, t) {
    var a = t("zKw6"),
      n = t.n(a),
      d = t("meUz"),
      c = t("bnxy")
    t.d(
      o,
      {},
      {
        $e: function (e) {
          return e.filter((o, t) => {
            let a = n().posix.normalize((0, c.XH)(o))
            return e.every((e, o) => {
              if (o === t) return !0
              let d = n().posix.normalize((0, c.XH)(e))
              return d === a ? o > t : !a.startsWith("/" === d ? d : `${d}/`)
            })
          })
        },
        Bw: function ({
          codexHome: e,
          executionCwd: o,
          isWorktreeMode: t,
          projectRootPaths: a,
          workspaceBrowserRoot: n,
        }) {
          return null != o && (t || (0, d.n9x)(o, e ?? void 0))
            ? [o, ...(0, d.gYy)(a)]
            : a.length > 0
              ? a
              : null == n
                ? []
                : [n]
        },
        pK: function ({
          activeWorkspaceRootPaths: e,
          executionRootPaths: o,
          isProjectless: t,
          isWorktreeMode: a,
          readThreadToolAvailable: n,
        }) {
          if (n) return a ? o : t ? [] : [...e, ...o]
        },
      },
    )
  },
  JM0a(e, o, t) {
    t.d(o, { l: () => p, H: () => u })
    var a = t("fo2r"),
      n = t("ANKV"),
      d = t("WiNP"),
      c = t("aqTO"),
      i = t("tSEg"),
      s = t("nf3G"),
      r = t("pYUv")
    let l = (0, a.un)(i.GD, ({ get: e, scope: o }) => {
        let t = e(d.V8, {
          conversationId: "local-thread" === o.value.routeKind ? o.value.conversationId : null,
          hostId: e(s.threadHostId$),
        })?.data?.latestWorktree
        return null == t ? (0, r.$e)(e(c.Xi)) : [t.workspaceRoot]
      }),
      m = (0, a.vP)(i.GD, null),
      u = (0, a.un)(i.GD, ({ get: e }) => {
        let o = e(s.threadHostId$),
          t = e(l),
          a = e(m),
          d = a?.projectKey === JSON.stringify([o, t]) ? a.target : null,
          c = "root" !== e(n.YC) ? d : null
        return {
          selectedHostId: d?.hostId ?? o,
          hostId: c?.hostId ?? o,
          roots: null == c ? t : [c.root],
          directory: c?.root ?? null,
          projectRoots: null != c && c.hostId !== o ? [c.root] : t,
        }
      })
    function p(e, o) {
      e.set(m, null == o ? null : { projectKey: JSON.stringify([e.get(s.threadHostId$), e.get(l)]), target: o })
    }
  },
  mSIX(e, o, t) {
    let a = (0, t("H5Qk").zR)({
      id: "codex.space.page.controls.dragHint",
      defaultMessage: "Drag to move \xb7 Click for options",
    })
    t.d(
      o,
      {},
      {
        E: a,
        F: function (e) {
          return {
            title: e.formatMessage({
              id: "codex.command.focusPageBlockControls",
              defaultMessage: "Focus content controls",
            }),
            description: e.formatMessage({
              id: "codex.commandDescription.focusPageBlockControls",
              defaultMessage: "Move keyboard focus from the Page editor to the current content's controls",
            }),
          }
        },
      },
    )
  },
  idI8(e, o, t) {
    var a = t("E8Sp"),
      n = t("Wj4L"),
      d = t("BWJF"),
      c = t("mXik"),
      i = t("m2t2"),
      s = t("gc8z"),
      r = t("hlkZ")
    t.d(
      o,
      {},
      {
        openGlobalSearchSpacePage: async function (e, o, t, l, m, { onOpenPage: u, target: p = {} } = {}) {
          if (!m()) return !1
          let g = e.get(r.DO)
          if (null == g) return !1
          let h = e.get(r.m4, l.page_id)
          return (
            h?.access.can_read === !1 && (0, s.V)(e, l.page_id),
            !!(null == u && (0, i.Nk)(e, o, t, l.page_id, p)) ||
              (null != p.blockId || null != p.navigationTarget
                ? await (0, i.J1)(e, l.page_id, {
                    navigate: (t, n) => (0, a.VK)(e, o, t, n),
                    to: (0, d.E)(e, l.page_id, p),
                  })
                : (0, c.U)(e, o, t, g, l.page_id, {
                    onOpenPage: u,
                    pagePreview:
                      h?.access.can_read &&
                      null == h.deleted_at &&
                      null == h.site_project_id &&
                      !1 !== h.display_metadata_included &&
                      "page" === (0, n.th)(h) &&
                      null != h.title
                        ? { title: h.title, documentType: "page", textPageCard: { symbol: h.symbol } }
                        : void 0,
                  }),
              !0)
          )
        },
      },
    )
  },
  mXik(e, o, t) {
    var a = t("AApV"),
      n = t("E8Sp"),
      d = t("SPnB"),
      c = t("m2t2"),
      i = t("SEOK")
    t.d(
      o,
      {},
      {
        U: function (e, o, t, s, r, { rootPageId: l, personal: m = !1, pagePreview: u, onOpenPage: p } = {}) {
          if (null != p) return void (null == u ? p(r) : p(r, { pagePreview: u }))
          let g = e.get(d.chatGptAuthenticatedUserId$),
            h = null != u && null != s && null != g ? { ...u, accountId: s, userId: g, pageId: r } : void 0,
            f = (a, d) =>
              (0, n.VK)(
                e,
                o,
                a,
                "string" == typeof a
                  ? {
                      ...d,
                      ...(h?.textPageCard != null && { flushSync: !0 }),
                      state: {
                        ...d?.state,
                        pageListOrigin: { accountId: s, pageId: r, pathname: a, location: t },
                        ...(null != h && { pagePreview: h }),
                      },
                    }
                  : d,
              )
          if (null != l) (0, c.C_)(e, f, t, s, l, r)
          else if (m) (0, c.Kt)(e, f, s, r)
          else {
            let o = (0, c.mI)(e, r),
              n = {
                state: {
                  ...(0, i.$B)(t, s, r, o),
                  sidebarArea: "space",
                  spaceSidebarAccountId: s,
                  sidebarPrimaryContent: !0,
                },
              }
            ;(0, a.startTransition)(() => {
              ;(0, c.J1)(e, r, { to: o, navigate: f, ...n })
            })
          }
        },
      },
    )
  },
  iAmw(e, o, t) {
    let a = (0, t("xvF4").a)({
      name: "circle-person-light-16",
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
        '<path d="M8 4.1375c1.4 0 2.525 1.1375 2.525 2.525 0 1.4-1.125 2.525-2.525 2.525-1.4 0-2.525-1.125-2.525-2.525 0-1.3875 1.125-2.525 2.525-2.525zM8 5.1875c-0.8125 0-1.475 0.6625-1.475 1.475 0 0.825 0.6625 1.475 1.475 1.475 0.8125 0 1.475-0.65 1.475-1.475 0-0.8125-0.6625-1.475-1.475-1.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 11.1875c-1.175 0-2.2125 0.5875-2.85 1.4875 0.8375 0.5125 1.8125 0.8 2.85 0.8 1.0375 0 2.0125-0.2875 2.85-0.8-0.6375-0.9-1.675-1.4875-2.85-1.4875zM8 2.525c-3.025 0-5.475 2.45-5.475 5.475 0 1.6 0.6875 3.05 1.7875 4.05 0.825-1.15 2.1625-1.9125 3.6875-1.9125 1.525 0 2.8625 0.7625 3.6875 1.9125 1.1-1 1.7875-2.45 1.7875-4.05 0-3.025-2.45-5.475-5.475-5.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(o, {}, { $: a })
  },
  n4us(e, o, t) {
    let a = (0, t("xvF4").a)({
      name: "list-circle-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.365234, y: 2.139648, width: 13.160156, height: 11.728516 },
        visualBounds: { x: 1.365234, y: 2.139648, width: 13.160156, height: 11.728516 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.365234, y: 2.139648, width: 13.160156, height: 11.728516 },
        center: { x: 7.945312, y: 8.003906 },
        insets: { top: 2.139648, right: 1.47461, bottom: 2.131836, left: 1.365234 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.945312, y: 8.003906 }, foreground: { x: 7.945312, y: 8.003906 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M3.8875 8.8125c1.4 0 2.525 1.1375 2.525 2.525 0 1.4-1.125 2.525-2.525 2.525-1.3875 0-2.525-1.125-2.525-2.525 0-1.3875 1.1375-2.525 2.525-2.525zM3.8875 9.8625c-0.8125 0-1.475 0.6625-1.475 1.475 0 0.825 0.6625 1.475 1.475 1.475 0.8125 0 1.475-0.65 1.475-1.475 0-0.8125-0.6625-1.475-1.475-1.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M14 10.8125c0.2875 0 0.525 0.2375 0.525 0.525 0 0.3-0.2375 0.525-0.525 0.525h-5.3375c-0.2875 0-0.525-0.225-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h5.3375z" fill="currentColor"/> <path d="M3.8875 2.1375c1.4 0 2.525 1.1375 2.525 2.525 0 1.4-1.125 2.525-2.525 2.525-1.3875 0-2.525-1.125-2.525-2.525 0-1.3875 1.1375-2.525 2.525-2.525zM3.8875 3.1875c-0.8125 0-1.475 0.6625-1.475 1.475 0 0.8125 0.6625 1.475 1.475 1.475 0.8125 0 1.475-0.6625 1.475-1.475 0-0.8125-0.6625-1.475-1.475-1.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M14 4.1375c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-5.3375c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h5.3375z" fill="currentColor"/>',
      ],
    })
    t.d(o, {}, { E: a })
  },
}
//# sourceMappingURL=78564.a667c7b948.js.map
