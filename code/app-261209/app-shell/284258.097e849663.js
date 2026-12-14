export const __rspack_esm_ids = [284258]
export const __webpack_modules__ = {
  JBg4(e, o, t) {
    t.d(o, { j: () => O, I: () => R })
    var a = t("AGyq"),
      d = t("H5Qk"),
      c = t("CTWI")
    function n(e) {
      return { title: e.formatMessage(i.title), description: e.formatMessage(i.description) }
    }
    let i = (0, d.YK)({
      title: { id: "codex.command.composer.captureAppshot", defaultMessage: "Capture appshot" },
      description: {
        id: "codex.commandDescription.composer.captureAppshot",
        defaultMessage: "Capture an appshot for the active composer",
      },
    })
    var r = t("XYHU")
    function s(e) {
      return {
        title: e.formatMessage({ id: "codex.command.openOrbit.dot", defaultMessage: "Open your dot" }),
        description: e.formatMessage({
          id: "codex.commandDescription.openOrbit.dot",
          defaultMessage: "Open your dot conversation",
        }),
      }
    }
    var m = t("mSIX")
    let l = (0, d.YK)({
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
        realtimeVoice: { description: l.realtimeVoiceDescription, title: l.realtimeVoiceTitle },
        "realtimeVoice.endCall": { description: l.endCallDescription, title: l.endCallTitle },
        "realtimeVoice.toggleMicrophoneMute": {
          description: l.toggleMicrophoneMuteDescription,
          title: l.toggleMicrophoneMuteTitle,
        },
        "realtimeVoice.toggleOutputMute": {
          description: l.toggleOutputMuteDescription,
          title: l.toggleOutputMuteTitle,
        },
      }
    function p(e) {
      return Object.hasOwn(u, e)
    }
    let g = (0, d.YK)({
        title: { id: "codex.command.importExternalAgent", defaultMessage: "Import from other AI apps" },
        description: {
          id: "codex.commandDescription.importExternalAgent",
          defaultMessage: "Import from other AI apps",
        },
      }),
      x = (0, d.YK)({
        title: { id: "codex.command.personalitySettings", defaultMessage: "Personality" },
        description: {
          id: "codex.commandDescription.personalitySettings",
          defaultMessage: "Adjust tone and response style",
        },
      }),
      f = (0, d.YK)({
        globalDictationHold: {
          id: "settings.keyboardShortcuts.dictation.holdInApp",
          defaultMessage: "Hold to dictate",
        },
        globalDictationSingleTap: {
          id: "settings.keyboardShortcuts.dictation.tapInApp",
          defaultMessage: "Tap to dictate",
        },
      }),
      T = (0, d.zR)({ id: "codex.command.showMiniOverlay", defaultMessage: "Show Mini" }),
      h = (0, d.YK)({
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
      M = { ...h, "codex.command.importExternalAgent": g.title, "codex.command.personalitySettings": x.title },
      D = (0, d.YK)({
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
        "codex.commandMenuTitle.toggleFileTreePanel": h["codex.commandMenuTitle.toggleFileTreePanel"],
        "codex.commandMenuTitle.toggleTraceRecording": {
          id: "codex.commandMenuTitle.toggleTraceRecording",
          defaultMessage: "Start Trace Recording",
        },
      }),
      C = {
        ...(0, d.YK)({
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
        "codex.commandDescription.personalitySettings": x.description,
      }
    function R(e, o, t = !1, d) {
      if (
        ("globalDictationHold" === e.id || "globalDictationSingleTap" === e.id) &&
        !(0, a.uL)(e, r.qH[d ?? (0, r.tR)()])
      )
        return o.formatMessage(f[e.id])
      if ("openOrbit" === e.id) return s(o).title
      if ("focusPageBlockControls" === e.id) return (0, m.F)(o).title
      if ("openAvatarOverlay" === e.id && t) return o.formatMessage(T)
      if ("composer.captureAppshot" === e.id) return n(o).title
      if ("titleIntlId" in e) {
        var c
        let t
        return A(M, e.titleIntlId)
          ? o.formatMessage(M[e.titleIntlId], { dot: "dot" })
          : null == (t = p((c = e.id)) ? u[c] : null)
            ? ""
            : o.formatMessage(t.title)
      }
      return o.formatMessage(D[e.electron.menuTitleIntlId])
    }
    function O(e, o, t, d = !1, i) {
      var r
      let l
      if ("openOrbit" === e.id) return s(o)
      if ("focusPageBlockControls" === e.id) return (0, m.F)(o)
      if ("composer.captureAppshot" === e.id) return n(o)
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
        ? A(C, e.descriptionIntlId)
          ? o.formatMessage(C[e.descriptionIntlId], { appName: c.C, dot: "dot" })
          : null == (l = p((r = e.id)) ? u[r] : null)
            ? ""
            : o.formatMessage(l.description)
        : ""
      return {
        title: "openAvatarOverlay" === e.id && d ? o.formatMessage(T) : (t?.title ?? R(e, o, !1, i)),
        description: t?.description ?? g,
      }
    }
    function A(e, o) {
      return Object.hasOwn(e, o)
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
  Slyv(e, o, t) {
    var a = t("nv9R"),
      d = t("mpID")
    t.d(
      o,
      {},
      {
        $: async function (e, { durationMs: o, ...t }) {
          let c,
            { signal: n } = t
          n?.throwIfAborted()
          let i = e.size <= 24e6
          if (i && null != o && o > 0 && o <= 14e5) return (0, d.Ks)(e, t)
          try {
            let o = new OfflineAudioContext(1, 1, 16e3)
            c = await o.decodeAudioData(await e.arrayBuffer())
          } catch (a) {
            if ((n?.throwIfAborted(), i && (null == o || o <= 0))) return (0, d.Ks)(e, t)
            throw a
          }
          n?.throwIfAborted()
          let { length: r, numberOfChannels: s, sampleRate: m } = c
          if (i && (1e3 * r) / m <= 14e5) return (0, d.Ks)(e, t)
          let l = Array.from({ length: s }, (e, o) => c.getChannelData(o)),
            u = Math.min(10 * m * 60, Math.floor((24e6 - 44) / (2 * s))),
            p = []
          for (let e = 0; e < r;) {
            let o = (function (e, o, t, a) {
                let d = e[0].length,
                  c = d - o
                if (c <= a) return d
                let n = o + Math.ceil(c / Math.ceil(c / a)),
                  i = Math.max(1, Math.round(0.02 * t)),
                  r = 1 / 0,
                  s = n
                for (let o = n; o - i >= n - t; o -= i) {
                  let t = 0
                  for (let a of e) for (let e = o - i; e < o; e++) t += a[e] * a[e]
                  if (t < r && ((r = t), (s = o - Math.floor(i / 2)), 0 === t)) break
                }
                return s
              })(l, e, m, u),
              c = (0, a.Du)(...l.map((t) => t.subarray(e, o))),
              i = new Blob([(0, a.Vr)(c.length, m, s), c], { type: "audio/wav" }),
              r = await (0, d.Ks)(i, t)
            n?.throwIfAborted()
            let g = r.text.trim()
            ;(g && p.push(g), (e = o))
          }
          return { text: p.join(" ") }
        },
      },
    )
  },
  ppOJ(e, o, t) {
    t.d(o, { qW: () => p, M6: () => u, Uk: () => x, bE: () => g })
    var a = t("zPtR"),
      d = t("mBJV"),
      c = t("iRMi"),
      n = t("D015"),
      i = t("kjQz"),
      r = t("VDGE"),
      s = t("WFY2")
    class m {
      context
      startedAt = performance.now()
      activationToRendererMs
      marks = new Set()
      resultReported = !1
      constructor(e) {
        this.context = e
        let o = e.desktopThreadStartup?.buttonActivatedAtMs
        ;(null != e.activationTiming
          ? (this.activationToRendererMs = Date.now() - e.activationTiming.startedAtMs)
          : null != o && (this.activationToRendererMs = this.startedAt - o),
          this.mark("renderer_start"))
      }
      reportOutcome(e) {
        if (this.resultReported || null == this.context.reportOutcome) return
        this.resultReported = !0
        let o = performance.now(),
          t = this.context.activationTiming?.monotonicStartedAtMs ?? this.context.getAcceptedAtMs?.(),
          a = null == t ? o - this.startedAt : performance.timeOrigin + o - t,
          d = "ui_ready" === e
        try {
          this.context.reportOutcome(e, d && a >= 0 ? a : void 0)
        } catch {}
      }
      mark(e) {
        if (this.marks.has(e)) return
        this.marks.add(e)
        let {
            activationTiming: o,
            attemptId: t,
            desktopThreadStartup: a,
            microphonePrediscoveryGate: d,
            productSurface: c,
            startGesture: n,
            surface: i,
          } = this.context,
          r = {
            version: 1,
            attemptId: t,
            startGesture: n,
            surface: i,
            microphonePrediscoveryGate: d,
            productSurface: c,
            stage: e,
            ...(null == a ? {} : { desktopThreadTrigger: a.trigger }),
            elapsedMs: performance.now() - this.startedAt + (this.activationToRendererMs ?? 0),
            activationToRendererMs: this.activationToRendererMs,
            gestureWaitMs: o?.gestureWaitMs,
            supportsDoubleTap: o?.supportsDoubleTap,
            bareModifier: o?.bareModifier,
          }
        try {
          ;(performance.clearMarks("codex.dictation.startup"),
            performance.mark("codex.dictation.startup", { detail: r }),
            s.v.info("dictation.startup", { safe: r }))
        } catch {}
      }
    }
    let l = {
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_UNSPECIFIED]:
        "CHATGPT_DICTATION_ERROR_CATEGORY_UNSPECIFIED",
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_PERMISSION]:
        "CHATGPT_DICTATION_ERROR_CATEGORY_PERMISSION",
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_AUTH]: "CHATGPT_DICTATION_ERROR_CATEGORY_AUTH",
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_SERVICE]:
        "CHATGPT_DICTATION_ERROR_CATEGORY_SERVICE",
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_MEDIA_RECORDER]:
        "CHATGPT_DICTATION_ERROR_CATEGORY_MEDIA_RECORDER",
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_NETWORK]:
        "CHATGPT_DICTATION_ERROR_CATEGORY_NETWORK",
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_TIMEOUT]:
        "CHATGPT_DICTATION_ERROR_CATEGORY_TIMEOUT",
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_VALIDATION]:
        "CHATGPT_DICTATION_ERROR_CATEGORY_VALIDATION",
      [c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_UNKNOWN]:
        "CHATGPT_DICTATION_ERROR_CATEGORY_UNKNOWN",
      [c.CodexDictationErrorCategory.UNRECOGNIZED]: "CHATGPT_DICTATION_ERROR_CATEGORY_UNKNOWN",
    }
    function u({
      dictationSessionId: e = crypto.randomUUID(),
      isRetry: o = !1,
      productSurface: t,
      startGesture: a,
      surface: d,
      activationTiming: c,
      reportStartupOutcome: n,
      getAcceptedAtMs: r,
      microphonePrediscoveryGate: s,
      desktopThreadStartup: l,
    }) {
      let p = crypto.randomUUID(),
        g = a ?? "unspecified"
      return {
        attemptId: p,
        composerSummaryLogged: !1,
        dictationSessionId: e,
        isRetry: o,
        productSurface: t,
        startupTimings: new m({
          attemptId: p,
          surface: d,
          startGesture: g,
          activationTiming: c,
          getAcceptedAtMs: r,
          reportOutcome: null == n ? void 0 : (e, o) => n(p, e, o),
          microphonePrediscoveryGate: s,
          productSurface: t,
          desktopThreadStartup: l,
        }),
        performance: i.y.start(
          "dictation",
          { telemetryOwner: "desktop_client", definitionVersion: 1, surface: d, startGesture: g, isRetry: o },
          {
            timeoutMs: 66e4,
            key: p,
            traceAttributes: { "dictation.surface": d, "dictation.start_gesture": g, "dictation.is_retry": o },
          },
        ),
        recordDurationMs: void 0,
        recordStartTs: void 0,
        startGesture: a,
        surface: d,
      }
    }
    function p(e) {
      let o = u({
        dictationSessionId: e.dictationSessionId,
        isRetry: !0,
        productSurface: e.productSurface,
        startGesture: e.startGesture,
        surface: e.surface,
      })
      return {
        ...e,
        attemptId: o.attemptId,
        composerSummaryLogged: !1,
        isRetry: o.isRetry,
        performance: o.performance,
        startupTimings: o.startupTimings,
      }
    }
    function g(e, o, t) {
      let a = t.trim().length
      if (0 === a) return
      let d = {
        chatgpt: c.CodexDictationProductSurface.CODEX_DICTATION_PRODUCT_SURFACE_CHATGPT,
        work: c.CodexDictationProductSurface.CODEX_DICTATION_PRODUCT_SURFACE_WORK,
        global: c.CodexDictationProductSurface.CODEX_DICTATION_PRODUCT_SURFACE_GLOBAL,
      }
      e.logProductEvent(c.CodexDictationTranscriptReceived, {
        dictationSessionId: o.dictationSessionId,
        attemptId: o.attemptId,
        isRetry: o.isRetry,
        productSurface:
          null == o.productSurface
            ? c.CodexDictationProductSurface.CODEX_DICTATION_PRODUCT_SURFACE_UNSPECIFIED
            : d[o.productSurface],
        transcriptLength: a,
        transcriptReceivedTs: (0, n.N3)(Date.now()),
      })
    }
    function x(e, o, t, n, i = "CHATGPT_DICTATION_RECORDING_SOURCE_MICROPHONE") {
      if (null != n && o.composerSummaryLogged) return
      switch (t.reason) {
        case "success":
          ;(o.startupTimings.mark("completed"), o.performance.end())
          break
        case "activation-failed":
          ;(o.startupTimings.reportOutcome("failed"),
            o.startupTimings.mark("failed"),
            o.performance.fail("activation_failed"))
          break
        case "recording-error":
          ;(o.startupTimings.reportOutcome("failed"),
            o.startupTimings.mark("failed"),
            o.performance.fail("recording_failed"))
          break
        case "transcription-error":
          ;(o.startupTimings.mark("failed"), o.performance.fail("transcription_failed"))
          break
        case "cancelled-recording":
        case "cancelled-transcription":
          ;(o.startupTimings.reportOutcome("cancelled"),
            o.startupTimings.mark("cancelled"),
            o.performance.abort("cancelled"))
      }
      if ("composer" === o.surface && !o.composerSummaryLogged) {
        o.composerSummaryLogged = !0
        let c = null == t.error ? void 0 : f(t.error),
          s = t.action
        null != t.recovery &&
          ((s = void 0),
          t.recovery.transcriptInserted
            ? (s = "insert")
            : "failed" === t.recovery.phase && t.recovery.retrySameAudioAvailable && (s = "show-retry"))
        let m = null == n && t.recovery?.phase === "failed" ? "transcription-error" : t.reason,
          u = {
            attemptId: o.attemptId,
            audioLost: t.audioLost,
            dictationSessionId: o.dictationSessionId,
            endAction:
              null == s
                ? void 0
                : {
                    send: "CHATGPT_DICTATION_END_ACTION_SEND_PROMPT",
                    insert: "CHATGPT_DICTATION_END_ACTION_INSERT_TRANSCRIPT",
                    cancel: "CHATGPT_DICTATION_END_ACTION_CANCEL",
                    "show-retry": "CHATGPT_DICTATION_END_ACTION_SHOW_RETRY",
                    "unrecoverable-error": "CHATGPT_DICTATION_END_ACTION_UNRECOVERABLE_ERROR",
                  }[s],
            endReason: {
              success: "CHATGPT_DICTATION_END_REASON_SUCCESS",
              "activation-failed": "CHATGPT_DICTATION_END_REASON_ACTIVATION_FAILED",
              "recording-error": "CHATGPT_DICTATION_END_REASON_RECORDING_ERROR",
              "transcription-error": "CHATGPT_DICTATION_END_REASON_TRANSCRIPTION_ERROR",
              "cancelled-recording": "CHATGPT_DICTATION_END_REASON_CANCELLED_RECORDING",
              "cancelled-transcription": "CHATGPT_DICTATION_END_REASON_CANCELLED_TRANSCRIPTION",
            }[m],
            error:
              null == c
                ? void 0
                : {
                    category: null == c.category ? void 0 : l[c.category],
                    httpStatus: (0, a.PZ)(c.httpStatus),
                    subcategory: c.subcategory,
                  },
            isRetry: o.isRetry,
            recordDurationMs: o.recordDurationMs,
            recordStartTs: o.recordStartTs,
            retrySameAudioAvailable: t.recovery?.retrySameAudioAvailable ?? t.retrySameAudioAvailable,
            startGesture:
              null == o.startGesture
                ? void 0
                : {
                    tap: "CHATGPT_DICTATION_START_GESTURE_TAP",
                    "press-and-hold": "CHATGPT_DICTATION_START_GESTURE_PRESS_AND_HOLD",
                  }[o.startGesture],
            transcriptLength: (0, a.PZ)(t.transcript?.length),
          }
        if (null != n) {
          let e = { category: "CHATGPT_DICTATION_ERROR_CATEGORY_UNSPECIFIED", httpStatus: 0, detail: "" }
          ;("activation-failed" === t.reason && "microphone" === t.startupFailure
            ? ((e.category = u.error?.category ?? e.category),
              (e.subcategory = u.error?.subcategory),
              "CHATGPT_DICTATION_ERROR_CATEGORY_PERMISSION" === e.category &&
                ((e.subcategory = "permission"), (e.detail = "Mic permission denied")))
            : t.error instanceof r.fk &&
              ((e.category = "CHATGPT_DICTATION_ERROR_CATEGORY_NETWORK"), (e.httpStatus = t.error.status)),
            "success" !== t.reason &&
              (u.endAction =
                "cancel" === t.action
                  ? "CHATGPT_DICTATION_END_ACTION_CANCEL"
                  : "CHATGPT_DICTATION_END_ACTION_UNSPECIFIED"),
            Object.assign(u, {
              product: "CHATGPT_DICTATION_PRODUCT_CHATGPT",
              recordingSource: i,
              endReason:
                "activation-failed" === t.reason && "capture" === t.startupFailure
                  ? "CHATGPT_DICTATION_END_REASON_UNSPECIFIED"
                  : u.endReason,
              error: e,
              retrySameAudioAvailable: t.retrySameAudioAvailable,
              recordStartTs: o.recordStartTs ?? 0,
              recordDurationMs: o.recordDurationMs ?? 0,
              recordStopTs: n.recordStopTs,
              captureFinalizationDurationMs: n.captureFinalizationDurationMs,
              audioSentTs: n.audioSentTs ?? 0,
              audioUploadDurationMs: 0,
              transcriptReceivedTs: n.transcriptReceivedTs ?? 0,
              stopToTranscriptDurationMs:
                "success" === t.reason && null != n.recordStopTs && null != n.transcriptReceivedTs
                  ? Math.max(0, n.transcriptReceivedTs - n.recordStopTs)
                  : void 0,
              transcriptLatencyMs: n.transcriptLatencyMs ?? 0,
              transcriptLength: (0, a.PZ)(n.transcriptLength ?? 0),
              dictationTranscriptionSource: "success" === t.reason ? (n.transcriptionSource ?? "whisper") : void 0,
              streamingAttempted: n.streamingAttempted ?? !1,
            }))
        }
        e.logProductEvent(d.rBI, u)
      }
      if (null != n) return
      let s = null == t.transcript ? void 0 : Date.now()
      e.logProductEvent(c.CodexDictationSessionSummary, {
        attemptId: o.attemptId,
        audioLost: t.audioLost,
        dictationSessionId: o.dictationSessionId,
        endAction: (function (e) {
          switch (e) {
            case "send":
              return c.CodexDictationEndAction.CODEX_DICTATION_END_ACTION_SEND_PROMPT
            case "insert":
              return c.CodexDictationEndAction.CODEX_DICTATION_END_ACTION_INSERT_TRANSCRIPT
            case "cancel":
              return c.CodexDictationEndAction.CODEX_DICTATION_END_ACTION_CANCEL
            case "show-retry":
              return c.CodexDictationEndAction.CODEX_DICTATION_END_ACTION_SHOW_RETRY
            case "unrecoverable-error":
              return c.CodexDictationEndAction.CODEX_DICTATION_END_ACTION_UNRECOVERABLE_ERROR
          }
        })(t.action),
        endReason: (function (e) {
          switch (e) {
            case "success":
              return c.CodexDictationEndReason.CODEX_DICTATION_END_REASON_SUCCESS
            case "activation-failed":
              return c.CodexDictationEndReason.CODEX_DICTATION_END_REASON_ACTIVATION_FAILED
            case "recording-error":
              return c.CodexDictationEndReason.CODEX_DICTATION_END_REASON_RECORDING_ERROR
            case "transcription-error":
              return c.CodexDictationEndReason.CODEX_DICTATION_END_REASON_TRANSCRIPTION_ERROR
            case "cancelled-recording":
            case "cancelled-transcription":
              return c.CodexDictationEndReason.CODEX_DICTATION_END_REASON_CANCELLED_RECORDING
          }
        })(t.reason),
        error: null == t.error ? void 0 : f(t.error),
        isRetry: o.isRetry,
        recordDurationMs: o.recordDurationMs,
        recordStartTs: o.recordStartTs,
        retrySameAudioAvailable: t.retrySameAudioAvailable,
        startGesture: (function (e) {
          switch (e) {
            case "tap":
              return c.CodexDictationStartGesture.CODEX_DICTATION_START_GESTURE_TAP
            case "press-and-hold":
              return c.CodexDictationStartGesture.CODEX_DICTATION_START_GESTURE_PRESS_AND_HOLD
            case void 0:
              return c.CodexDictationStartGesture.CODEX_DICTATION_START_GESTURE_UNSPECIFIED
          }
        })(o.startGesture),
        stopReason: (function (e) {
          switch (e) {
            case "user":
              return c.CodexDictationStopReason.CODEX_DICTATION_STOP_REASON_USER
            case "server-request":
              return c.CodexDictationStopReason.CODEX_DICTATION_STOP_REASON_SERVER_REQUEST
            case "max-duration":
              return c.CodexDictationStopReason.CODEX_DICTATION_STOP_REASON_MAX_DURATION
            case "no-audio":
              return c.CodexDictationStopReason.CODEX_DICTATION_STOP_REASON_NO_AUDIO
            case "too-short":
              return c.CodexDictationStopReason.CODEX_DICTATION_STOP_REASON_TOO_SHORT
            case void 0:
              return c.CodexDictationStopReason.CODEX_DICTATION_STOP_REASON_UNSPECIFIED
          }
        })(t.stopReason),
        surface:
          "composer" === o.surface
            ? c.CodexDictationSurface.CODEX_DICTATION_SURFACE_COMPOSER
            : c.CodexDictationSurface.CODEX_DICTATION_SURFACE_GLOBAL,
        transcriptLatencyMs: null == s || null == t.transcriptionStartedAtMs ? void 0 : s - t.transcriptionStartedAtMs,
        transcriptLength: t.transcript?.length,
        transcriptReceivedTs: s,
      })
    }
    function f(e) {
      if (e instanceof r.fk) {
        if (401 === e.status || 403 === e.status)
          return {
            category: c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_AUTH,
            httpStatus: e.status,
            subcategory: "transcription_auth_error",
          }
        if (408 === e.status || 504 === e.status)
          return {
            category: c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_TIMEOUT,
            httpStatus: e.status,
            subcategory: "transcription_timeout",
          }
        if (0 === e.status || "network" === e.errorKind || (null == e.responseStatus && null != e.errorCode)) {
          let o = "ERR_TIMED_OUT" === e.errorCode || "ETIMEDOUT" === e.errorCode
          return {
            category: o
              ? c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_TIMEOUT
              : c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_NETWORK,
            subcategory: o ? "transcription_timeout" : "transcription_network_error",
          }
        }
        return {
          category:
            e.status >= 500 || 429 === e.status
              ? c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_SERVICE
              : c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_VALIDATION,
          httpStatus: e.status,
          subcategory: "transcription_http_error",
        }
      }
      let o = e instanceof Error ? e.name : null
      return "NotAllowedError" === o || "SecurityError" === o
        ? {
            category: c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_PERMISSION,
            subcategory: "microphone_permission_denied",
          }
        : "NotFoundError" === o || "DevicesNotFoundError" === o
          ? {
              category: c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_MEDIA_RECORDER,
              subcategory: "microphone_not_found",
            }
          : "NotReadableError" === o || "TrackStartError" === o
            ? {
                category: c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_MEDIA_RECORDER,
                subcategory: "microphone_unavailable",
              }
            : "NotSupportedError" === o || "OverconstrainedError" === o || "ConstraintNotSatisfiedError" === o
              ? {
                  category: c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_MEDIA_RECORDER,
                  subcategory: "microphone_unsupported",
                }
              : {
                  category: c.CodexDictationErrorCategory.CODEX_DICTATION_ERROR_CATEGORY_UNKNOWN,
                  subcategory: "unknown_error",
                }
    }
  },
  mpID(e, o, t) {
    t.d(o, { qg: () => g, Ks: () => u, NO: () => p })
    var a = t("meUz"),
      d = t("ASxG"),
      c = t("otcb"),
      n = t("kK7d"),
      i = t("eShZ"),
      r = t("VDGE")
    async function s(e, o, t) {
      o?.throwIfAborted()
      for (let a = 0; ; a++) {
        o?.throwIfAborted()
        try {
          return await e()
        } catch (c) {
          o?.throwIfAborted()
          let e = t(c)
          if (2 === a || null == e) throw c
          let d = Math.max(500 * 2 ** a, (e.retryAtMs ?? 0) - Date.now())
          if (d > 1e4) throw c
          await new Promise((e, t) => {
            let a = () => {
                ;(clearTimeout(c),
                  t(o?.reason instanceof Error ? o.reason : new DOMException("Transcription cancelled", "AbortError")))
              },
              c = setTimeout(() => {
                ;(o?.removeEventListener("abort", a), e())
              }, d)
            o?.addEventListener("abort", a, { once: !0 })
          })
        }
      }
    }
    var m = t("SjxA")
    let l = d.Ikc({
      text: d.YjP(),
      asset_pointer: d
        .YjP()
        .optional()
        .catch(void 0),
      asset_ttl: d
        .YjP()
        .nullable()
        .optional()
        .catch(void 0),
      asset_format: d
        .YjP()
        .optional()
        .catch(void 0),
      conversation_detail_metadata: c.a8.optional().catch(void 0),
    })
    async function u(e, o = {}) {
      let t = new AbortController(),
        a = o.signal ? AbortSignal.any([o.signal, t.signal]) : t.signal,
        d = setTimeout(
          () => {
            t.abort(new i.FetchError("Transcription timed out", 0, "ERR_TIMED_OUT", null, "network"))
          },
          6e4 + Math.ceil(e.size / 100),
        )
      try {
        return await (0, m.$)(
          (async function (e, o) {
            var t, a
            let d = o.contentType ?? (e.type && e.type.trim().length > 0 ? e.type : "audio/webm"),
              c = d.split(/[/;]/)[1] ?? "webm",
              i = (o.filename ?? `codex.${c}`).replace(/"/g, ""),
              m = { language: o.language },
              l =
                "u" > typeof crypto && "randomUUID" in crypto
                  ? `----codex-transcribe-${crypto.randomUUID()}`
                  : `----codex-transcribe-${Math.random().toString(36).slice(2)}`,
              u = await (async function ({ blob: e, boundary: o, filename: t, contentType: a, fields: d }) {
                let c = new TextEncoder(),
                  n = [],
                  i = new Uint8Array(await e.arrayBuffer())
                for (let [e, r] of (n.push(
                  c.encode(`--${o}\r
`),
                ),
                n.push(
                  c.encode(`Content-Disposition: form-data; name="file"; filename="${t}"\r
`),
                ),
                n.push(
                  c.encode(`Content-Type: ${a}\r
\r
`),
                ),
                n.push(i),
                n.push(c.encode("\r\n")),
                Object.entries(d)))
                  r &&
                    (n.push(
                      c.encode(`--${o}\r
`),
                    ),
                    n.push(
                      c.encode(`Content-Disposition: form-data; name="${e}"\r
\r
`),
                    ),
                    n.push(
                      c.encode(`${r}\r
`),
                    ))
                return (
                  n.push(
                    c.encode(`--${o}--\r
`),
                  ),
                  (function (e) {
                    let o = 0
                    for (let t of e) o += t.byteLength
                    let t = new Uint8Array(o),
                      a = 0
                    for (let o of e) (t.set(o, a), (a += o.byteLength))
                    return t
                  })(n)
                )
              })({ blob: e, boundary: l, filename: i, contentType: d, fields: m })
            return (
              (t = () =>
                r._n
                  .getInstance()
                  .fetch("/transcribe", {
                    method: "POST",
                    body: u,
                    headers: { "Content-Type": `multipart/form-data; boundary=${l}`, ...(0, n.Jc)() },
                    signal: o.signal,
                    expectedIdentity: o.expectedIdentity,
                    retry: !1,
                  })
                  .then((e) => e.json())
                  .then(g)),
              (a = o.signal),
              s(t, a, x)
            )
          })(e, { ...o, signal: a }),
          a,
        )
      } finally {
        clearTimeout(d)
      }
    }
    async function p(e, o) {
      let { Request: a } = await Promise.resolve().then(() => t("Kwur"))
      return (async function (e, o, t) {
        let a = e.type.trim() ? e.type : "audio/webm",
          d = a.split(/[/;]/)[1] ?? "webm",
          c = (o.filename ?? `codex.${d}`).replace(/"/g, ""),
          n = new FormData()
        for (let [t, d] of (n.append("file", new File([e], c, { type: a })),
        Object.entries({
          language: o.language,
          dictation_session_id: o.dictationSessionId,
          attempt_id: o.attemptId,
          duration_ms: o.durationMs?.toString(),
          conversation_id: o.conversationContext?.conversationId,
          parent_message_id: o.conversationContext?.parentMessageId,
        })))
          d && n.append(t, d)
        o.signal.throwIfAborted()
        let i = performance.now()
        o.onRequestStart({ audioSentTs: performance.timeOrigin + i })
        let r = await s(() => t.request(n, o.signal), o.signal, t.retry),
          m = performance.now()
        return (
          o.onRequestSuccess({
            transcriptReceivedTs: performance.timeOrigin + m,
            transcriptLatencyMs: m - i,
            transcriptLength: t.getText(r).length,
          }),
          r
        )
      })(e, o, {
        request: (e, o) => a.safePost("/transcribe", { requestBody: e, signal: o, retry: !1 }).then(g),
        getText: (e) => e.text,
        retry: x,
      })
    }
    function g(e) {
      return l.parse(e)
    }
    function x(e) {
      if (
        e instanceof i.FetchError &&
        !1 !== (0, a.upr)(e.message) &&
        ("network" === e.errorKind || [0, 408, 500, 502, 503, 504].includes(e.status))
      )
        return { retryAtMs: e.retryAtMs }
    }
  },
}
//# sourceMappingURL=284258.097e849663.js.map
